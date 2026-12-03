import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';

const remote = process.env.TEST_BASE_URL;
const port = 34000 + Math.floor(Math.random() * 10000);
const base = remote || `http://localhost:${port}`;
const dataDir = remote ? null : fs.mkdtempSync(path.join(tmpdir(), 'cubeshot-connection-'));
let server;
let browser;
try {
  if (!remote) {
    server = spawn(process.execPath, ['server/index.js', '--production'], {
      env: { ...process.env, PORT: String(port), DATA_DIR: dataDir }, stdio: ['ignore', 'pipe', 'pipe'],
    });
    await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Server startup timeout')), 10000);
      server.stdout.on('data', data => {
        if (data.toString().includes(`localhost:${port}`)) { clearTimeout(timeout); resolve(); }
      });
      server.once('error', reject);
    });
  }
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || (fs.existsSync(chromium.executablePath())
      ? chromium.executablePath() : 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'),
    headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-webgl'],
  });
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  await context.addInitScript(() => localStorage.setItem('cubeshot.settings', JSON.stringify({ resolution: { value: 30 } })));
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const room = await fetch(`${base}/api/rooms`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Connection regression', private: true, bots: false }),
  }).then(response => response.json());
  await page.goto(`${base}/?room=${room.id}&transport=http`, { waitUntil: 'domcontentloaded' });
  await page.locator(`[data-join="${room.id}"]`).click();
  await page.locator('#click-to-play').click();
  await page.waitForFunction(() => window.CubeShot.snapshot().connected && window.CubeShot.snapshot().self);
  const original = await page.evaluate(() => window.CubeShot.snapshot().self);
  const connectionIds = new Set();
  const batches = [];
  let failures = 0;
  let loseChatResponse = true;
  await page.route('**/api/connections/*', async route => {
    const request = route.request();
    if (request.method() !== 'POST') return route.continue();
    connectionIds.add(new URL(request.url()).pathname);
    const body = request.postDataJSON();
    if (body.messages.some(message => message.type === 'chat') && loseChatResponse) {
      loseChatResponse = false;
      batches.push(body);
      await route.fetch(); // Server processed it, but the response never reaches the player.
      return route.abort('connectionreset');
    }
    if (!loseChatResponse && failures < 4) {
      failures++;
      batches.push(body);
      if (failures === 2) return route.abort('internetdisconnected');
      if (failures === 4) {
        // Exceed the client's request timeout and then let the stale request go.
        await new Promise(resolve => setTimeout(resolve, 9000));
        return route.continue().catch(() => {});
      }
      return route.fulfill({ status: failures === 1 ? 503 : 429,
        headers: { 'Content-Type': 'application/json', 'Retry-After': '1' }, body: '{"error":"Temporary outage"}' });
    }
    return route.continue();
  });
  await page.keyboard.press('Enter');
  await page.locator('#chat-input').fill('Retry without disconnect');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.querySelector('#chat-messages').textContent.includes('Retry without disconnect'), null, { timeout: 30000 });
  assert.equal(failures, 4);
  assert.ok(batches.every(batch => JSON.stringify(batch) === JSON.stringify(batches[0])), 'Retries must preserve the original batch');
  assert.equal(connectionIds.size, 1, 'Must retain the same connection');
  let current = await page.evaluate(() => window.CubeShot.snapshot());
  assert.equal(current.connected, true);
  assert.equal(current.self.id, original.id);
  assert.equal(current.self.sid, original.sid);
  assert.equal(current.room, room.id);
  assert.equal(await page.locator('#chat-messages message-entry').filter({ hasText: 'Retry without disconnect' }).count(), 1);
  const start = current.self;
  await page.keyboard.down('w');
  await page.waitForFunction(({ x, z }) => {
    const p = window.CubeShot.snapshot().self;
    return p && Math.hypot(p.x - x, p.z - z) > 1.5;
  }, start);
  await page.keyboard.up('w');
  await page.unroute('**/api/connections/*');
  if (process.env.TEST_CONNECTION_SOAK) {
    const duration = Number(process.env.TEST_CONNECTION_SOAK);
    console.log(`Keeping the live match connected for ${duration} seconds...`);
    await page.waitForFunction(({ until, playerId }) => {
      const state = window.CubeShot.snapshot();
      if (!state.connected || state.self?.id !== playerId) throw new Error('Match disconnected during sustained play');
      return Date.now() >= until;
    }, { until: Date.now() + duration * 1000, playerId: original.id }, { timeout: (duration + 10) * 1000, polling: 500 });
  }
  let terminalRequests = 0;
  await page.route('**/api/connections/*', route => {
    if (route.request().method() !== 'POST') return route.continue();
    terminalRequests++;
    return route.fulfill({ status: 410, contentType: 'application/json', body: '{"error":"Connection expired"}' });
  });
  await page.waitForFunction(() => !window.CubeShot.snapshot().connected);
  assert.equal(terminalRequests, 1, 'Expired sessions must close instead of retrying forever');
  assert.deepEqual(errors, []);
  console.log('PASS: Lost responses, stalled requests, network errors, HTTP 503 and HTTP 429 recover in the same match without duplicate chat; movement resumes.');
} finally {
  await browser?.close();
  if (server) {
    server.kill();
    await new Promise(resolve => server.exitCode !== null ? resolve() : server.once('exit', resolve));
  }
  if (dataDir) fs.rmSync(dataDir, { recursive: true, force: true });
}
