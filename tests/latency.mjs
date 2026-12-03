import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';

const port = 35000 + Math.floor(Math.random() * 10000);
const base = `http://localhost:${port}`;
const dataDir = fs.mkdtempSync(path.join(tmpdir(), 'cubeshot-latency-'));
const server = spawn(process.execPath, ['server/index.js', '--production'], {
  env: { ...process.env, PORT: String(port), DATA_DIR: dataDir }, stdio: ['ignore', 'pipe', 'pipe'],
});
let browser;
try {
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Server startup timeout')), 10000);
    server.stdout.on('data', data => {
      if (data.toString().includes(`localhost:${port}`)) { clearTimeout(timeout); resolve(); }
    });
    server.once('error', reject);
  });
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || (fs.existsSync(chromium.executablePath())
      ? chromium.executablePath() : 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'),
    headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-webgl'],
  });
  for (const blocked of [false, true]) {
    const context = await browser.newContext({ viewport: { width: 800, height: 600 } });
    await context.addInitScript(() => localStorage.setItem('cubeshot.settings', JSON.stringify({ resolution: { value: 30 } })));
    const timers = new Set();
    await context.routeWebSocket('**/ws', socket => {
      if (blocked) { socket.close({ code: 1008, reason: 'WebSocket unavailable' }); return; }
      const upstream = socket.connectToServer();
      const forward = (target, message) => {
        const timer = setTimeout(() => {
          timers.delete(timer);
          try { target.send(message); } catch {}
        }, 450);
        timers.add(timer);
      };
      socket.onMessage(message => forward(upstream, message));
      upstream.onMessage(message => forward(socket, message));
    });
    const page = await context.newPage();
    let polls = 0;
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => {
      if (request.method() === 'POST' && /\/api\/connections\/[^/]+$/.test(request.url())) polls++;
    });
    const room = await fetch(`${base}/api/rooms`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ private: true, bots: false }),
    }).then(response => response.json());
    await page.goto(`${base}/?room=${room.id}`, { waitUntil: 'domcontentloaded' });
    await page.locator(`[data-join="${room.id}"]`).click();
    await page.locator('#click-to-play').click();
    await page.waitForFunction(() => window.CubeShot.snapshot().connected && window.CubeShot.snapshot().self?.alive);
    assert.equal(await page.evaluate(() => window.CubeShot.snapshot().transport), blocked ? 'http' : 'websocket');
    const initial = await page.evaluate(() => window.CubeShot.snapshot().self);
    await page.evaluate(() => {
      window.movementSamples = [];
      window.recordMovement = true;
      const sample = now => {
        if (!window.recordMovement) return;
        const state = window.CubeShot.snapshot();
        const camera = state.renderer.cameraPosition;
        window.movementSamples.push({ at: now, ...camera, connected: state.connected });
        requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    });
    await page.keyboard.down('w');
    await page.waitForFunction(({ x, z }) => {
      const p = window.CubeShot.snapshot().self;
      return Math.hypot(p.x - x, p.z - z) > 8;
    }, initial);
    await page.waitForFunction(() => window.movementSamples.length > 1 &&
      performance.now() - window.movementSamples[0].at >= 5000);
    await page.keyboard.up('w');
    const measuredAt = Date.now();
    await page.waitForFunction(until => Date.now() >= until, measuredAt + 1500);
    const samples = await page.evaluate(() => { window.recordMovement = false; return window.movementSamples; });
    let maxCameraSpeed = 0;
    for (let index = 1; index < samples.length; index++) {
      const a = samples[index - 1], b = samples[index];
      const dt = (b.at - a.at) / 1000;
      if (dt > 0.005) maxCameraSpeed = Math.max(maxCameraSpeed, Math.hypot(b.x - a.x, b.z - a.z) / dt);
      assert.equal(b.connected, true);
    }
    assert.ok(maxCameraSpeed < 150, `Camera jumped at ${maxCameraSpeed.toFixed(1)} units/sec`);
    const elapsed = (samples.at(-1).at - samples[0].at) / 1000;
    if (blocked) assert.ok(polls <= Math.ceil(elapsed * 4) + 5, `HTTP fallback sent ${polls} polls in ${elapsed.toFixed(1)}s`);
    else {
      assert.equal(polls, 0, 'WebSocket gameplay must not send HTTP polling requests');
      assert.ok(await page.evaluate(() => window.CubeShot.snapshot().pingMs >= 850), 'Test must exercise about 900ms round-trip latency');
    }
    assert.deepEqual(errors, []);
    console.log(`PASS: ${blocked ? 'Blocked WebSocket falls back to paced HTTP' : '900ms WebSocket latency'}; max camera speed ${maxCameraSpeed.toFixed(1)} units/sec, ${polls} HTTP polls.`);
    await context.close();
    for (const timer of timers) clearTimeout(timer);
  }
} finally {
  await browser?.close();
  server.kill();
  await new Promise(resolve => server.exitCode !== null ? resolve() : server.once('exit', resolve));
  fs.rmSync(dataDir, { recursive: true, force: true });
}
