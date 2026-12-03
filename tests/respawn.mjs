import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';

const dataDir = fs.mkdtempSync(path.join(tmpdir(), 'cubeshot-respawn-'));
const port = 32000 + Math.floor(Math.random() * 10000);
const base = `http://localhost:${port}`;
const server = fork('tests/fixtures/respawn-server.mjs', ['--production'], {
  env: { ...process.env, PORT: String(port), DATA_DIR: dataDir },
  stdio: ['ignore', 'pipe', 'pipe', 'ipc'],
});
let browser;
let requestId = 0;
const errors = [];
const requests = new Map();
server.on('message', (message) => requests.get(message.requestId)?.(message));
function command(type, playerId) {
  const id = ++requestId;
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      requests.delete(id);
      reject(new Error(`Test server command timed out: ${type}`));
    }, 5000);
    requests.set(id, (message) => {
      clearTimeout(timer);
      requests.delete(id);
      if (message.error) reject(new Error(message.error));
      else resolve(message.player);
    });
    server.send({ requestId: id, type, playerId });
  });
}

try {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Server startup timeout')), 10000);
    server.stdout.on('data', (chunk) => {
      if (chunk.toString().includes(`localhost:${port}`)) { clearTimeout(timer); resolve(); }
    });
    server.on('error', (error) => { clearTimeout(timer); reject(error); });
    server.once('exit', (code) => { clearTimeout(timer); reject(new Error(`Server exited: ${code}`)); });
    server.stderr.on('data', (chunk) => errors.push(chunk.toString()));
  });
  const executablePath = process.env.CHROME_PATH ||
    (fs.existsSync(chromium.executablePath()) ? chromium.executablePath() :
      process.platform === 'win32' ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' : undefined);
  browser = await chromium.launch({
    executablePath, headless: true,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-webgl'],
  });

  for (const mobile of [false, true]) {
    const context = await browser.newContext({
      viewport: mobile ? { width: 390, height: 844 } : { width: 800, height: 600 },
      isMobile: mobile, hasTouch: mobile,
    });
    await context.addInitScript(() => localStorage.setItem('cubeshot.settings',
      JSON.stringify({ resolution: { value: 30 } })));
    const page = await context.newPage();
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(process.env.TEST_HTTP_TRANSPORT ? `${base}/?transport=http` : base, { waitUntil: 'domcontentloaded' });
    await page.locator('#click-to-play').click();
    await page.waitForFunction(() => window.CubeShot?.snapshot().self?.alive);
    const original = await page.evaluate(() => window.CubeShot.snapshot());
    const dead = await command('eliminate', original.self.id);
    assert.equal(dead.alive, false);
    await page.waitForFunction(() => {
      const state = window.CubeShot.snapshot();
      return state.playing && !state.self.alive && !document.querySelector('#respawn-banner').classList.contains('hidden');
    });
    assert.match(await page.locator('#respawn-banner').textContent(), /Lobby in [1-3]/);
    assert.equal(await page.locator('#menu-ui').isVisible(), false, 'lobby waits for the cooldown');
    await page.waitForFunction(() => window.CubeShot.snapshot().respawnLobby, null, { timeout: 7000 });
    assert.equal(await page.locator('#menu-ui').isVisible(), true);
    assert.match(await page.locator('#click-to-play').textContent(), /Click to respawn/);
    assert.equal(await page.locator('#hud').isVisible(), false);
    assert.equal(await page.locator('#pause-screen').isVisible(), false);
    assert.equal(await page.locator('#touch-controls').isVisible(), false);
    assert.equal(await page.evaluate(() => document.pointerLockElement === null), true);
    assert.equal(await page.locator('#blood').evaluate((el) => getComputedStyle(el).opacity), '0');

    // Real snapshots continue while waiting; cooldown completion must not spawn us.
    await page.waitForFunction(() => window.CubeShot.snapshot().self.respawnIn === 0);
    assert.equal((await command('inspect', original.self.id)).alive, false);
    await page.locator('#btn-settings').click();
    await page.locator('#modal-close').click();
    await page.locator('#btn-classes').click();
    await page.locator('[data-class="gunner"]').click();
    await page.locator('#modal-close').click();
    assert.equal((await command('inspect', original.self.id)).alive, false);

    const play = page.locator('#click-to-play');
    if (mobile) await play.tap();
    else await play.click();
    await page.waitForFunction(() => {
      const state = window.CubeShot.snapshot();
      return state.playing && state.self.alive && !state.respawnLobby;
    });
    const spawned = await page.evaluate(() => window.CubeShot.snapshot());
    assert.equal(spawned.self.id, original.self.id);
    assert.equal(spawned.room, original.room);
    assert.equal(spawned.self.score, 175);
    assert.equal(spawned.self.deaths, 1);
    assert.equal(spawned.self.classId, 'gunner');
    assert.equal(spawned.self.health, 150);
    assert.equal(await page.locator('#menu-ui').isVisible(), false);
    assert.equal(await page.locator('#hud').isVisible(), true);
    assert.equal(await page.locator('#respawn-banner').isVisible(), false);
    assert.equal(await page.locator('#touch-controls').isVisible(), mobile);
    assert.equal(await page.locator('#blood').evaluate((el) => getComputedStyle(el).opacity), '0');

    // A later death and a round change must still wait for another explicit click.
    await command('eliminate', original.self.id);
    await page.waitForFunction(() => window.CubeShot.snapshot().respawnLobby, null, { timeout: 7000 });
    const rotated = await command('rotate', original.self.id);
    await page.waitForFunction((map) => window.CubeShot.snapshot().map === map, rotated.map);
    assert.equal(rotated.alive, false);
    assert.equal(await page.locator('#endboard').isVisible(), false);
    assert.equal(await page.locator('#menu-ui').isVisible(), true);
    if (mobile) await play.tap();
    else { await play.focus(); await page.keyboard.press('Enter'); }
    await page.waitForFunction(() => window.CubeShot.snapshot().playing && window.CubeShot.snapshot().self.alive);
    await context.close();
  }
  assert.deepEqual(errors, []);
  console.log('PASS: Desktop and touch death cooldowns return to lobby, wait for a click, preserve room/score/class, clear blood, and stay manual across deaths and round changes.');
} finally {
  await browser?.close();
  server.kill();
  await new Promise((resolve) => server.exitCode !== null ? resolve() : server.once('exit', resolve));
  fs.rmSync(dataDir, { recursive: true, force: true });
}
