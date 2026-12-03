import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { setTimeout as delay } from 'node:timers/promises';

const base = process.env.TEST_BASE_URL;
if (!base) throw new Error('Set TEST_BASE_URL to the deployed app URL.');
const results = path.resolve('test-results');
fs.mkdirSync(results, { recursive: true });
const response = await fetch(`${base}/assets/app.js`);
assert.equal(response.status, 200);
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');
assert.equal(hash(Buffer.from(await response.arrayBuffer())), hash(fs.readFileSync('dist/assets/app.js')));

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || (fs.existsSync(chromium.executablePath())
    ? chromium.executablePath() : 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'),
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-webgl',
    '--disable-background-timer-throttling', '--disable-renderer-backgrounding'],
});
const errors = [];
let pollingRequests = 0;
let stateFrames = 0;
try {
  const roomResponse = await fetch(`${base}/api/rooms`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Deployment check', mode: 'ffa', map: 'cubetown', private: true, bots: false }),
  });
  assert.equal(roomResponse.status, 201);
  const room = await roomResponse.json();
  const pages = [];
  for (let index = 0; index < 2; index++) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await context.addInitScript(() => localStorage.setItem('cubeshot.settings',
      JSON.stringify({ resolution: { value: 40 } })));
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => {
      if (request.method() === 'POST' && request.url().includes('/api/connections')) pollingRequests++;
    });
    page.on('websocket', socket => socket.on('framereceived', event => {
      try { if (JSON.parse(String(event.payload)).type === 'state') stateFrames++; } catch {}
    }));
    await page.goto(`${base}/?room=${room.id}`, { waitUntil: 'domcontentloaded' });
    await page.locator(`[data-join="${room.id}"]`).click();
    await page.waitForFunction(id => window.CubeShot.snapshot().lobbyRoom === id, room.id);
    await page.locator('#username').fill(`DeployCheck${index + 1}`);
    await page.locator('#click-to-play').click();
    await page.waitForFunction(() => window.CubeShot.snapshot().connected && window.CubeShot.snapshot().playing);
    pages.push(page);
  }
  const [one, two] = pages;
  await one.bringToFront();
  await one.waitForFunction(() => window.CubeShot.snapshot().players.length === 2);
  const start = await one.evaluate(() => window.CubeShot.snapshot().self);
  await one.keyboard.down('w');
  await one.waitForFunction(({ x, z }) => {
    const player = window.CubeShot.snapshot().self;
    return Math.hypot(player.x - x, player.z - z) > 1.5;
  }, start);
  await one.keyboard.up('w');
  await two.waitForFunction(({ id, x, z }) => {
    const player = window.CubeShot.snapshot().players.find(p => p.id === id);
    return player && Math.hypot(player.x - x, player.z - z) > 1;
  }, start);
  await one.keyboard.press('Enter');
  await one.locator('#chat-input').fill('Deployment multiplayer check');
  await one.keyboard.press('Enter');
  await two.waitForFunction(() => document.querySelector('#chat-messages').textContent.includes('Deployment multiplayer check'));
  const ammo = await one.evaluate(() => window.CubeShot.snapshot().self.ammo);
  await one.mouse.down();
  await one.waitForFunction(ammo => window.CubeShot.snapshot().self.ammo < ammo, ammo);
  await one.mouse.up();
  await one.screenshot({ path: path.join(results, 'deployment-gameplay.png') });
  assert.ok(await one.evaluate(() => window.CubeShot.snapshot().renderer.triangles > 500));
  assert.equal(await one.evaluate(() => window.CubeShot.snapshot().transport), 'websocket');
  assert.equal(pollingRequests, 0);
  if (process.env.TEST_CONNECTION_SOAK) {
    const duration = Number(process.env.TEST_CONNECTION_SOAK);
    const startFrames = stateFrames;
    console.log(`Checking two live WebSocket players for ${duration} seconds...`);
    const until = performance.now() + duration * 1000;
    const ping = [];
    // Measure the duration in the test runner; background-tab timer throttling
    // must not decide when the automated observation period finishes.
    while (performance.now() < until) {
      await delay(1000);
      const snapshots = await Promise.all(pages.map(page => page.evaluate(() => {
        const state = window.CubeShot.snapshot();
        return { connected: state.connected, transport: state.transport, id: state.self?.id,
          pingMs: state.pingMs, fps: state.renderer.fps };
      })));
      for (const state of snapshots) {
        assert.equal(state.connected, true, JSON.stringify(state));
        assert.equal(state.transport, 'websocket');
        ping.push(state.pingMs);
      }
      assert.equal(snapshots[0].id, start.id);
    }
    assert.ok(stateFrames - startFrames > duration * 20, 'Both players must keep receiving frequent snapshots');
    assert.equal(pollingRequests, 0);
    ping.sort((a, b) => a - b);
    console.log(JSON.stringify({ durationSeconds: duration, stateFrames: stateFrames - startFrames,
      browserPingMs: { min: ping[0], median: ping[Math.floor(ping.length / 2)], p95: ping[Math.floor(ping.length * 0.95)], max: ping.at(-1) }, pollingRequests }));
  }
  assert.deepEqual(errors, []);
  console.log(`PASS: ${base} serves the current build; two browsers use WebSockets in the same match, share movement and chat, render the arena, and fire weapons.`);
} catch (error) {
  console.error('Live check diagnostics:', JSON.stringify({ stateFrames, pollingRequests, errors }));
  throw error;
} finally {
  await browser.close();
}
