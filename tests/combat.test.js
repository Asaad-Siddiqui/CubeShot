import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const temp = mkdtempSync(path.join(tmpdir(), 'cubeshot-combat-'));
process.env.DATA_DIR = temp;
const { createRoom, joinRoom, leaveRoom, handleMessage, rooms, tickRoom, findMatchmakingRoom } = await import('../server/arena.js');
const store = await import('../server/store.js');

const socket = () => ({
  readyState: 1,
  bufferedAmount: 0,
  events: [],
  send(s) { this.events.push(JSON.parse(s)); },
  close() {},
});

function setup(mode = 'ffa') {
  const room = createRoom({ mode, map: 'cubetown', bots: false, privateRoom: true });
  const wsA = socket();
  const wsB = socket();
  const a = joinRoom(room, wsA, store.authenticate(store.guest('Alpha').token), 'soldier');
  const b = joinRoom(room, wsB, store.authenticate(store.guest('Bravo').token), 'soldier');
  // Clear line of sight around spawn[0] (-237, 0, -124)
  Object.assign(a, { x: -237, y: 0, z: -124, yaw: 0, pitch: 0, spread: 0, spawnShield: 0 });
  Object.assign(b, { x: -237, y: 0, z: -145, yaw: Math.PI, pitch: 0, spawnShield: 0 });
  return { room, a, b, wsA, wsB };
}

after(() => {
  for (const r of rooms.values()) clearInterval(r.timer);
  rooms.clear();
  store.save();
  rmSync(temp, { recursive: true, force: true });
});

test('server applies weapon damage, eliminations, score rewards, and persistent XP', () => {
  const { room, a, b, wsA } = setup();
  // Soldier AR deals 22 dmg -> 5 body shots eliminate 100 HP target
  for (let i = 0; i < 5; i++) {
    a.lastShot = 0;
    a.spread = 0;
    handleMessage(room, a, { type: 'shoot' });
  }
  assert.equal(b.alive, false);
  assert.equal(b.health, 0);
  assert.equal(b.deaths, 1);
  assert.equal(a.kills, 1);
  assert.equal(a.ammo, 25);
  assert.equal(a.profile.kills, 1);
  assert.deepEqual(wsA.events.find(e => e.type === 'shot').surfaceHits, []);
  assert.ok(a.profile.xp >= 100);
  assert.ok(wsA.events.some((e) => e.type === 'hit' && e.killed));
  assert.ok(wsA.events.some((e) => e.type === 'reward'));
  clearInterval(room.timer);
  rooms.delete(room.id);
});

test('team rules prevent friendly fire in TDM and solid walls block shots', () => {
  const { room, a, b, wsA } = setup('tdm');
  b.team = a.team;
  handleMessage(room, a, { type: 'shoot' });
  assert.equal(b.health, 100);

  // Place both sides of a solid CUBE wall in CubeTown
  b.team = 1 - a.team;
  const cube = room.map.colliders.find((c) => c.kind === 'CUBE' && c.h > 10 && c.w > 10 && c.l > 5);
  Object.assign(a, { x: cube.x, y: cube.y - cube.h, z: cube.z + cube.l + 8, yaw: 0, pitch: 0, lastShot: 0 });
  Object.assign(b, { x: cube.x, y: cube.y - cube.h, z: cube.z - cube.l - 8 });
  handleMessage(room, a, { type: 'shoot' });
  assert.equal(b.health, 100);
  const shot = wsA.events.filter(e => e.type === 'shot').at(-1);
  assert.deepEqual(shot.surfaceHits, [shot.impact]);
  clearInterval(room.timer);
  rooms.delete(room.id);
});

test('server enforces weapon cadence, separate slot magazines, and reload locks', () => {
  const { room, a } = setup();
  handleMessage(room, a, { type: 'shoot' });
  const afterFirst = a.ammo;
  assert.equal(afterFirst, 29);
  handleMessage(room, a, { type: 'shoot' });
  assert.equal(a.ammo, 29, 'rapid duplicate shot within cadence ignored');

  handleMessage(room, a, { type: 'weapon', slot: 2 });
  assert.equal(a.ammo, 10); // Pistol has 10 rounds
  a.lastShot = 0;
  handleMessage(room, a, { type: 'shoot' });
  assert.equal(a.ammo, 9);

  handleMessage(room, a, { type: 'weapon', slot: 1 });
  assert.equal(a.ammo, 29);
  handleMessage(room, a, { type: 'reload' });
  assert.ok(a.reloadingUntil > Date.now());
  a.lastShot = 0;
  handleMessage(room, a, { type: 'shoot' });
  assert.equal(a.ammo, 29, 'cannot shoot while reloading');
  clearInterval(room.timer);
  rooms.delete(room.id);
});

test('class switches queue until respawn and input seq prevents stale replay', () => {
  const { room, a } = setup();
  handleMessage(room, a, { type: 'class', classId: 'gunner' });
  assert.equal(a.classId, 'soldier');
  assert.equal(a.nextClass, 'gunner');

  handleMessage(room, a, { type: 'input', seq: 2, input: { x: 1, yaw: 0, pitch: 0 } });
  handleMessage(room, a, { type: 'input', seq: 1, input: { x: -1 } });
  assert.equal(a.input.x, 1);
  clearInterval(room.timer);
  rooms.delete(room.id);
});

test('human respawns require a click after cooldown and preserve score and class choice', () => {
  const { room, a, b, wsB } = setup();
  clearInterval(room.timer);
  handleMessage(room, b, { type: 'respawn' });
  assert.equal(b.spawnShield, 0, 'respawn requests while alive cannot reset the player');
  b.score = 125;
  for (let i = 0; i < 5; i++) {
    a.lastShot = 0;
    a.spread = 0;
    handleMessage(room, a, { type: 'shoot' });
  }
  assert.equal(b.alive, false);
  handleMessage(room, b, { type: 'respawn', classId: 'gunner' });
  assert.equal(b.alive, false, 'early clicks cannot skip the cooldown');
  b.respawnAt = Date.now() - 1;
  tickRoom(room);
  tickRoom(room);
  assert.equal(b.alive, false, 'cooldown completion must not automatically spawn humans');
  assert.equal(wsB.events.at(-1).self.respawnIn, 0);
  room.ended = true;
  handleMessage(room, b, { type: 'respawn', classId: 'gunner' });
  assert.equal(b.alive, false, 'round results cannot be bypassed');
  room.ended = false;
  b.input = { x: 1, z: 1, jump: true, aim: true };
  handleMessage(room, b, { type: 'respawn', classId: 'gunner' });
  assert.equal(b.alive, true);
  assert.equal(b.classId, 'gunner');
  assert.equal(b.health, 150);
  assert.equal(b.score, 125);
  assert.equal(b.deaths, 1);
  assert.equal(b.respawnAt, 0);
  assert.equal(b.input.x, 0);
  assert.equal(b.input.jump, false);
  const shield = b.spawnShield;
  handleMessage(room, b, { type: 'respawn' });
  assert.equal(b.spawnShield, shield, 'duplicate clicks do not spawn twice');
  rooms.delete(room.id);
});

test('manual respawns survive round rotation and bots continue to respawn automatically', async () => {
  const { room, a, b, wsA } = setup('tdm');
  a.team = 0;
  b.team = 1;
  handleMessage(room, b, { type: 'class', classId: 'gunner' });
  for (let i = 0; i < 5; i++) {
    a.lastShot = 0;
    a.spread = 0;
    handleMessage(room, a, { type: 'shoot' });
  }
  assert.equal(b.alive, false);
  b.respawnAt = Date.now() - 1;
  await delay(80);
  assert.equal(b.alive, false);

  room.ends = Date.now() - 1;
  await delay(80);
  assert.equal(room.ended, true);
  assert.ok(wsA.events.some((e) => e.type === 'roundEnd'));

  const prevMap = room.map.id;
  room.restartAt = Date.now() - 1;
  await delay(80);
  assert.equal(room.ended, false);
  assert.notEqual(room.map.id, prevMap);
  assert.equal(a.kills, 0);
  assert.equal(a.alive, true);
  assert.equal(b.alive, false, 'round rotation must not spawn players waiting in the lobby');
  handleMessage(room, b, { type: 'respawn' });
  assert.equal(b.alive, true);
  assert.equal(b.classId, 'gunner');
  assert.equal(b.health, 150);
  clearInterval(room.timer);
  rooms.delete(room.id);

  const practice = createRoom({ bots: true });
  joinRoom(practice, socket(), null);
  const bot = [...practice.players.values()].find((p) => p.bot);
  Object.assign(bot, { alive: false, health: 0, respawnAt: Date.now() - 1 });
  tickRoom(practice);
  assert.equal(bot.alive, true);
  clearInterval(practice.timer);
  rooms.delete(practice.id);
});

test('AI replacement balances TDM teams and cleans up when humans leave', () => {
  const room = createRoom({ bots: true, mode: 'tdm' });
  const humans = [];
  const checkBalanced = () => {
    const red = [...room.players.values()].filter((p) => p.team === 0).length;
    assert.ok(Math.abs(red - (room.players.size - red)) <= 1);
    assert.ok(room.players.size <= 8);
  };
  for (let i = 0; i < 8; i++) {
    humans.push(joinRoom(room, socket(), store.authenticate(store.guest(`P${i}`).token), 'soldier'));
    checkBalanced();
  }
  assert.throws(() => joinRoom(room, socket(), store.authenticate(store.guest('P9').token), 'soldier'), /full/);
  for (const h of humans) {
    leaveRoom(room, h.id);
    checkBalanced();
  }
  assert.equal(room.players.size, 0);
  clearInterval(room.timer);
  rooms.delete(room.id);
});

test('bots spawn and navigate actively across the arena on room ticks', async () => {
  const room = createRoom({ bots: true, mode: 'ffa', map: 'cubetown' });
  const human = joinRoom(room, socket(), store.authenticate(store.guest('Human').token), 'soldier');
  const bots = [...room.players.values()].filter((p) => p.bot);
  assert.equal(bots.length, 5);
  const starts = bots.map((b) => ({ id: b.id, x: b.x, z: b.z }));
  await delay(180);
  assert.ok(starts.some((s) => Math.hypot(room.players.get(s.id).x - s.x, room.players.get(s.id).z - s.z) > 0.1));
  leaveRoom(room, human.id);
  clearInterval(room.timer);
  rooms.delete(room.id);
});

test('empty servers start a fresh round and matchmaking only selects human rooms', () => {
  const practice = createRoom({ bots: true, region: 'NA', map: 'temple' });
  const room = createRoom({ region: 'NA', map: 'temple', persistent: true });
  room.ends = Date.now() - 1000;
  const ws = socket();
  const player = joinRoom(room, ws, null);
  tickRoom(room);
  assert.equal(findMatchmakingRoom({ region: 'NA', map: 'temple' }).id, room.id);
  assert.equal(room.players.size, 1);
  assert.equal(room.ended, false);
  assert.ok(room.ends > Date.now());
  assert.ok(!ws.events.some(e => e.type === 'roundEnd'));
  leaveRoom(room, player.id);
  for (const r of [practice, room]) {
    clearInterval(r.timer);
    rooms.delete(r.id);
  }
});
