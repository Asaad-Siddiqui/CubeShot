import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';

const results = path.resolve('test-results');
fs.mkdirSync(results, { recursive: true });
const dataDir = fs.mkdtempSync(path.join(tmpdir(), 'cubeshot-browser-'));
const port = 32000 + Math.floor(Math.random() * 10000);
const base = `http://localhost:${port}`;
const appUrl = process.env.TEST_HTTP_TRANSPORT ? `${base}/?transport=http` : base;
const server = spawn(process.execPath, ['server/index.js', '--production'], {
  cwd: process.cwd(),
  env: { ...process.env, PORT: String(port), DATA_DIR: dataDir },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let browser;
const errors = [];

try {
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

  const executablePath =
    process.env.CHROME_PATH ||
    (fs.existsSync(chromium.executablePath())
      ? chromium.executablePath()
      : process.platform === 'win32'
        ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
        : undefined);
  browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-webgl'],
  });

  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addInitScript(() => {
    if (!localStorage.getItem('cubeshot.settings')) {
      localStorage.setItem('cubeshot.settings', JSON.stringify({ resolution: { value: 40 } }));
    }
  });
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => {
    if (r.status() >= 400 && r.url().startsWith(base) && !r.url().endsWith('/api/profile')) {
      errors.push(`HTTP ${r.status()} ${r.url()}`);
    }
  });

  await page.goto(appUrl, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.CubeShot && document.querySelector('#btn-classes'));
  await page.evaluate(() => document.fonts.ready);

  assert.equal(await page.locator('#menu-map-name').textContent(), 'CubeTown');
  assert.ok((await page.evaluate(() => window.CubeShot.snapshot().renderer.triangles)) > 500);
  await page.screenshot({ path: path.join(results, 'lobby.png'), animations: 'disabled' });

  // Classes modal
  await page.locator('#btn-classes').click();
  await page.locator('[data-class="hitman"]').click();
  await page.locator('#modal-close').click();
  assert.equal(await page.evaluate(() => localStorage.getItem('cubeshot.class')), 'hitman');

  // Settings modal
  await page.locator('#btn-settings').click();
  await page.locator('group-entry .title', { hasText: 'Graphics' }).click();
  await page.locator('[data-setting="shadows.enabled"]').uncheck();
  await page.locator('[data-number="camera.fov"]').fill('85');
  await page.locator('[data-number="camera.fov"]').dispatchEvent('change');
  await page.screenshot({ path: path.join(results, 'settings.png'), animations: 'disabled' });
  await page.locator('#modal-close').click();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.CubeShot);
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('cubeshot.settings')).camera.fov), 85);

  // Account modal
  await page.locator('#btn-account').click();
  await page.locator('#register-form').waitFor();
  await page.locator('#register-form [name="username"]').fill('browserqa_' + Math.floor(Math.random() * 100000));
  await page.locator('#register-form [name="password"]').fill('test password for browser');
  await page.locator('#register-form button[type="submit"]').click();
  await page.locator('#btn-logout').waitFor();
  await page.locator('#modal-close').click();
  await page.locator('#username').fill('BrowserOne');

  // Private room join & HUD/movement/shooting verification
  const token = await page.evaluate(() => localStorage.getItem('cubeshot.token'));
  const room = await fetch(base + '/api/rooms', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ bots: false, mode: 'ffa', map: 'cubetown', private: true }),
  }).then((r) => r.json());

  await page.locator('#btn-servers').click();
  await page.locator('[data-server-section="create"]').click();
  assert.equal(await page.locator('[name="bots"]').isChecked(), false);
  await page.locator('[data-server-section="code"]').click();
  assert.equal(await page.locator('.room-nav').getAttribute('data-section'), 'code');
  await page.locator('#join-room-form [name="code"]').waitFor();
  await page.locator('#join-room-form [name="code"]').fill(room.id);
  await page.locator('#join-room-form button[type="submit"]').click();
  await page.waitForFunction(id => window.CubeShot.snapshot().lobbyRoom === id, room.id);
  assert.equal(await page.evaluate(() => window.CubeShot.snapshot().playing), false);
  await page.locator('#click-to-play').click();
  await page.waitForFunction(() => window.CubeShot.snapshot().connected && window.CubeShot.snapshot().playing);
  assert.equal(await page.evaluate(() => window.CubeShot.snapshot().renderer.cameraRoll), 0);

  const start = await page.evaluate(() => window.CubeShot.snapshot().self);
  await page.keyboard.down('w');
  await page.waitForFunction(({ x, z }) => {
    const p = window.CubeShot.snapshot().self;
    return Math.hypot(p.x - x, p.z - z) > 1.5;
  }, { x: start.x, z: start.z });
  await page.keyboard.up('w');

  await page.keyboard.down('Space');
  await page.waitForFunction(() => window.CubeShot.snapshot().self.y > 0.3);
  await page.keyboard.up('Space');
  await page.waitForFunction(() => window.CubeShot.snapshot().self.grounded);

  // A downward shot should stamp the terrain with particles disabled.
  await page.evaluate(() => document.dispatchEvent(new MouseEvent('mousemove', { movementY: 1500 })));
  const ammoBefore = await page.evaluate(() => window.CubeShot.snapshot().self.ammo);
  await page.mouse.down();
  await page.waitForFunction((ammo) => window.CubeShot.snapshot().self.ammo < ammo, ammoBefore);
  await page.mouse.up();
  await page.waitForFunction(() => window.CubeShot.snapshot().renderer.surfaceMarks > 0);

  await page.keyboard.press('KeyR');
  await page.waitForFunction(() => window.CubeShot.snapshot().self.reloadingUntil > Date.now());
  await page.waitForFunction(() => window.CubeShot.snapshot().self.reloadingUntil === 0, null, { timeout: 6000 });
  assert.equal(await page.evaluate(() => window.CubeShot.snapshot().self.ammo), 3);

  await page.keyboard.press('Digit2');
  await page.waitForFunction(() => window.CubeShot.snapshot().self.weaponSlot === 2 && document.querySelector('#hud-ammo').textContent === '10');
  await page.keyboard.press('Digit1');

  await page.keyboard.down('Tab');
  await page.locator('#scoreboard[data-open="true"]').waitFor();
  await page.screenshot({ path: path.join(results, 'gameplay.png'), animations: 'disabled' });
  await page.keyboard.up('Tab');

  // Second browser multiplayer verification & XSS chat escaping
  const secondCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  // Two WebGL contexts share the CPU in SwiftShader. Exercise the same UI at lower render resolution.
  await secondCtx.addInitScript(() => localStorage.setItem('cubeshot.settings',
    JSON.stringify({ resolution: { value: 40 } })));
  const second = await secondCtx.newPage();
  second.on('pageerror', (e) => errors.push(e.message));
  await second.goto(`${base}/?room=${room.id}${process.env.TEST_HTTP_TRANSPORT ? '&transport=http' : ''}`, { waitUntil: 'domcontentloaded' });
  await second.locator(`[data-join="${room.id}"]`).click();
  await second.waitForFunction(id => window.CubeShot.snapshot().lobbyRoom === id, room.id);
  await second.locator('#click-to-play').click();
  await second.waitForFunction(() => window.CubeShot.snapshot().connected);
  await page.bringToFront();
  await page.waitForFunction(() => window.CubeShot.snapshot().players.length === 2);

  await page.keyboard.press('Enter');
  await page.locator('#chat-input').fill('Hi squad! <b>plain text</b>');
  await page.keyboard.press('Enter');
  await second.waitForFunction(() => document.querySelector('#chat-messages').textContent.includes('Hi squad! <b>plain text</b>'));
  assert.equal(await second.locator('#chat-messages b').count(), 0);

  await secondCtx.close();
  await page.bringToFront();
  await page.evaluate(() => document.exitPointerLock?.());
  if (!(await page.locator('#pause-screen').isVisible())) await page.keyboard.press('Escape');
  await page.locator('[data-pause-modal="servers"]').click();
  await page.locator('[data-join="EU1FFA"]').click();
  await page.waitForFunction(() => window.CubeShot.snapshot().lobbyRoom === 'EU1FFA');
  assert.equal(await page.locator('#endboard').isVisible(), false);
  assert.equal(await page.evaluate(() => window.CubeShot.snapshot().playing), false);
  await page.locator('#click-to-play').click();
  await page.waitForFunction(() => window.CubeShot.snapshot().room === 'EU1FFA');
  assert.equal(await page.evaluate(() => window.CubeShot.snapshot().players.some(p => p.bot)), false);
  await context.close();

  // Mobile layout check
  const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
  const mobile = await mobileCtx.newPage();
  mobile.on('pageerror', (e) => errors.push(e.message));
  await mobile.goto(appUrl, { waitUntil: 'domcontentloaded' });
  await mobile.waitForFunction(() => window.CubeShot);
  await mobile.evaluate(() => document.fonts.ready);
  await mobile.emulateMedia({ reducedMotion: 'reduce' });
  await mobile.locator('#btn-settings').click();
  assert.equal(await mobile.locator('.settings-fold').first().evaluate(el => getComputedStyle(el).transitionDuration), '0s');
  await mobile.locator('#modal-close').click();
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await mobile.screenshot({ path: path.join(results, 'mobile.png'), animations: 'disabled' });

  assert.deepEqual(errors, []);
  console.log('PASS: CubeShot.io UI, CubeTown 3D + OBJ/textures, classes, settings, accounts, multiplayer, chat escaping, and mobile layout.');
} catch (error) {
  const page = browser?.contexts().flatMap((context) => context.pages())[0];
  if (page) {
    const snapshot = await page.evaluate(() => window.CubeShot?.snapshot()).catch(() => null);
    console.error('Browser state on failure:', JSON.stringify(snapshot));
    await page.screenshot({ path: path.join(results, 'browser-failure.png') }).catch(() => {});
  }
  throw error;
} finally {
  await browser?.close();
  server.kill();
  await new Promise((resolve) => (server.exitCode !== null ? resolve() : server.once('exit', resolve)));
  fs.rmSync(dataDir, { recursive: true, force: true });
}
