import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { WebSocket } from 'ws';
import { setTimeout as delay } from 'node:timers/promises';

const port = 31000 + Math.floor(Math.random() * 10000);
const base = `http://127.0.0.1:${port}`;
const temp = mkdtempSync(path.join(tmpdir(), 'cubeshot-api-'));
let server;
const sockets = [];
const httpConnections = [];

async function api(route, method = 'GET', body, token = '') {
  const res = await fetch(base + '/api' + route, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  return { status: res.status, body: await res.json() };
}

function connect(room, token) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(`ws://127.0.0.1:${port}/ws`);
    const events = [];
    sockets.push(ws);
    const timer = setTimeout(() => reject(new Error('WebSocket welcome timeout')), 5000);
    ws.on('open', () => ws.send(JSON.stringify({ type: 'join', token, room, classId: 'soldier' })));
    ws.on('message', (data) => {
      const e = JSON.parse(data);
      events.push(e);
      if (e.type === 'welcome') {
        clearTimeout(timer);
        resolve({ ws, welcome: e, events });
      }
    });
    ws.on('error', reject);
  });
}

function waitFor(socket, predicate) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      socket.off('message', handler);
      reject(new Error('Expected game message not received'));
    }, 5000);
    function handler(data) {
      const msg = JSON.parse(data);
      if (predicate(msg)) {
        clearTimeout(timer);
        socket.off('message', handler);
        resolve(msg);
      }
    }
    socket.on('message', handler);
  });
}

before(async () => {
  server = spawn(process.execPath, ['server/index.js', '--production'], {
    cwd: process.cwd(),
    env: { ...process.env, PORT: String(port), DATA_DIR: temp },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Server startup timeout')), 10000);
    server.stdout.on('data', (b) => {
      if (b.toString().includes(`localhost:${port}`)) {
        clearTimeout(timeout);
        resolve();
      }
    });
    server.on('error', reject);
  });
});

after(async () => {
  for (const s of sockets) s.terminate();
  await Promise.all(httpConnections.map((id) => api(`/connections/${id}`, 'DELETE')));
  server?.kill();
  await new Promise((resolve) => (server?.exitCode !== null ? resolve() : server?.once('exit', resolve)));
  rmSync(temp, { recursive: true, force: true });
});

test('CubeShot matchmaker endpoints and REST API serve config, rooms, and auth', async () => {
  assert.equal((await api('/health')).body.ok, true);
  const config = (await api('/config')).body;
  assert.equal(config.classes.length, 6);
  assert.equal(config.weapons.length, 7);
  assert.equal(config.maps.length, 2);

  const list = await fetch(base + '/list').then((r) => r.json());
  assert.ok(Array.isArray(list) && list.length >= 4);
  assert.ok(list.some((s) => s.region === 'EU'));
  assert.ok(list.some((s) => s.region === 'NA'));

  assert.ok((await api('/rooms')).body.every(r => r.bots === false));
  for (const [body, expected] of [[{}, false], [{ bots: true }, true], [{ bots: 'true' }, false]]) {
    assert.equal((await api('/rooms', 'POST', { ...body, private: true })).body.bots, expected);
  }
  const srv = await fetch(base + '/getServer?region=EU').then((r) => r.json());
  assert.equal(srv.region, 'EU');
  assert.ok(srv.id);

  const ping = await fetch(base + '/ping?region=EU').then((r) => r.json());
  assert.equal(ping.region, 'EU');
  assert.ok(typeof ping.time === 'number');

  assert.equal((await api('/profile')).status, 401);
  const a = (await api('/auth/guest', 'POST', { name: 'Alice' })).body;
  const room = await api('/rooms', 'POST', { name: 'Private test', mode: 'tdm', map: 'temple', private: true, bots: false }, a.token);
  assert.equal(room.status, 201);
  assert.equal(room.body.private, true);
  assert.ok(!(await api('/rooms')).body.some((r) => r.id === room.body.id));
  assert.equal((await api(`/rooms/${room.body.id}`)).body.map, 'temple');
  assert.equal((await api('/rooms/XXXXXX')).status, 404);
});

test('two authenticated clients share authoritative movement and chat', async () => {
  const a = (await api('/auth/guest', 'POST', { name: 'Player One' })).body;
  const b = (await api('/auth/guest', 'POST', { name: 'Player Two' })).body;
  const room = (await api('/rooms', 'POST', { mode: 'ffa', map: 'cubetown', bots: false }, a.token)).body;
  const one = await connect(room.id, a.token);
  const two = await connect(room.id, b.token);

  const shared = await waitFor(one.ws, (m) => m.type === 'state' && m.players.length === 2);
  const start = shared.players.find((p) => p.id === one.welcome.id);
  one.ws.send(JSON.stringify({ type: 'input', seq: 1, input: { x: 1, z: 0, yaw: 0, pitch: 0 } }));
  await waitFor(
    two.ws,
    (m) => m.type === 'state' && m.players.some((p) => p.id === start.id && Math.hypot(p.x - start.x, p.z - start.z) > 0.05),
  );
  one.ws.send(JSON.stringify({ type: 'chat', text: 'Hello from another client!' }));
  assert.equal((await waitFor(two.ws, (m) => m.type === 'chat')).text, 'Hello from another client!');
  one.ws.send(JSON.stringify({ type: 'ping', at: 1234 }));
  assert.equal((await waitFor(one.ws, (m) => m.type === 'pong')).at, 1234);
});

test('HTTP-only clients share the same match, movement, chat, and connection cleanup', async () => {
  const a = (await api('/auth/guest', 'POST', { name: 'HTTP One' })).body;
  const b = (await api('/auth/guest', 'POST', { name: 'HTTP Two' })).body;
  const room = (await api('/rooms', 'POST', { mode: 'ffa', map: 'cubetown', private: true }, a.token)).body;
  const one = (await api('/connections', 'POST')).body.id;
  const two = (await api('/connections', 'POST')).body.id;
  httpConnections.push(one, two);
  const exchange = async (id, messages = []) => (await api(`/connections/${id}`, 'POST', { messages })).body.messages;
  const pollFor = async (id, predicate) => {
    for (let attempt = 0; attempt < 100; attempt++) {
      const found = (await exchange(id)).find(predicate);
      if (found) return found;
      await delay(25);
    }
    throw new Error('Expected HTTP game event not received');
  };
  const welcome = (await exchange(one, [{ type: 'join', token: a.token, room: room.id }])).find((m) => m.type === 'welcome');
  assert.ok(welcome.player.alive);
  await exchange(two, [{ type: 'join', token: b.token, room: room.id }]);
  const shared = await pollFor(one, (m) => m.type === 'state' && m.players.length === 2);
  const start = shared.players.find((p) => p.id === welcome.id);
  await exchange(one, [{ type: 'input', seq: 1, input: { x: 1, z: 0, yaw: 0, pitch: 0 } }]);
  await pollFor(two, (m) => m.type === 'state' && m.players.some((p) => p.id === start.id && Math.hypot(p.x - start.x, p.z - start.z) > 0.05));
  await exchange(one, [{ type: 'chat', text: 'Multiplayer over HTTP' }]);
  assert.equal((await pollFor(two, (m) => m.type === 'chat')).text, 'Multiplayer over HTTP');
  assert.equal((await exchange(one, [{ type: 'ping', at: 123 }])).find((m) => m.type === 'pong').at, 123);
  assert.equal((await api(`/connections/${one}`, 'POST', { messages: [null] })).status, 400);
  assert.equal((await api(`/connections/${one}`, 'POST', { messages: Array.from({ length: 65 }, () => ({ type: 'ping' })) })).status, 400);
  assert.equal((await api(`/connections/${two}`, 'DELETE')).status, 200);
  await pollFor(one, (m) => m.type === 'state' && m.players.length === 1);
  assert.equal((await api(`/connections/${two}`, 'POST', { messages: [] })).status, 410);
});

test('retrying an HTTP batch returns its original response and never fires a second shot', async () => {
  const profile = (await api('/auth/guest', 'POST', { name: 'Retry player' })).body;
  const room = (await api('/rooms', 'POST', { mode: 'ffa', private: true, bots: false })).body;
  const id = (await api('/connections', 'POST')).body.id;
  httpConnections.push(id);
  const batch = (requestId, messages) => api(`/connections/${id}`, 'POST', { requestId, messages });
  const join = [{ type: 'join', token: profile.token, room: room.id }];
  const first = await batch(1, join);
  const welcome = first.body.messages.find(message => message.type === 'welcome');
  assert.deepEqual(await batch(1, join), first, 'Lost welcome can be recovered from the cached response');
  const shot = [{ type: 'shoot', yaw: 0, pitch: -1.5 }];
  const fired = await batch(2, shot);
  await delay(600); // Longer than weapon cadence, so replay would consume another bullet.
  assert.deepEqual(await batch(2, shot), fired);
  const state = (await batch(3, [])).body.messages.find(message => message.type === 'state');
  assert.equal(state.self.ammo, welcome.player.ammo - 1);
  assert.equal((await batch(1, join)).status, 409);
  assert.equal((await batch(5, [])).status, 409);
  assert.equal((await batch(-1, [])).status, 400);
  assert.equal((await batch(4, [])).status, 200);
});

test('switching an existing HTTP player to WebSockets retains the player and authoritative snapshots', async () => {
  const profile = (await api('/auth/guest', 'POST', { name: 'Transport switch' })).body;
  const room = (await api('/rooms', 'POST', { private: true, bots: false })).body;
  const id = (await api('/connections', 'POST')).body.id;
  httpConnections.push(id);
  const joined = (await api(`/connections/${id}`, 'POST', {
    messages: [{ type: 'join', token: profile.token, room: room.id }],
  })).body.messages.find(message => message.type === 'welcome');
  const client = await connect(room.id, profile.token);
  assert.equal(client.welcome.id, joined.id);
  assert.equal(client.welcome.sid, joined.sid);
  const state = await waitFor(client.ws, message => message.type === 'state');
  assert.ok(state.players.some(player => player.id === joined.id));
  assert.equal(state.self.id, joined.id);
  assert.equal((await api(`/connections/${id}`, 'POST', { messages: [] })).status, 410);
});
