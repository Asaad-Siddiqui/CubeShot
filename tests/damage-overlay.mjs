import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';

const dataDir = fs.mkdtempSync(path.join(tmpdir(), 'cubeshot-damage-'));
const port = 32000 + Math.floor(Math.random() * 10000);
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
    server.stdout.on('data', (chunk) => {
      if (chunk.toString().includes(`localhost:${port}`)) {
        clearTimeout(timeout);
        resolve();
      }
    });
    server.on('error', (error) => { clearTimeout(timeout); reject(error); });
    server.once('exit', (code) => { clearTimeout(timeout); reject(new Error(`Server exited: ${code}`)); });
  });

  const executablePath = process.env.CHROME_PATH ||
    (fs.existsSync(chromium.executablePath()) ? chromium.executablePath() :
      process.platform === 'win32' ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' : undefined);
  browser = await chromium.launch({
    executablePath,
    headless: true,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-webgl'],
  });
  const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(() => {
    localStorage.setItem('cubeshot.settings', JSON.stringify({ resolution: { value: 30 } }));
    // Freeze real snapshots only while delivering deterministic regression cases.
    window.WebSocket = class extends WebSocket {
      constructor(...args) {
        super(...args);
        window.__damageSocket = this;
        this.addEventListener('message', (event) => {
          if (event.isTrusted && window.__damageFreeze) {
            event.stopImmediatePropagation();
          } else if (event.isTrusted) {
            const message = JSON.parse(event.data);
            if (message.type === 'welcome') window.__damageWelcome = message;
          }
        });
      }
    };
  });
  await page.goto(`http://localhost:${port}`, { waitUntil: 'domcontentloaded' });
  await page.locator('#click-to-play').click();
  await page.waitForFunction(() => window.CubeShot?.snapshot().playing);

  await page.evaluate(() => {
    window.__damageFreeze = true;
    const initial = window.CubeShot.snapshot().self;
    const blood = document.querySelector('#blood');
    const send = (message) => window.__damageSocket.dispatchEvent(
      new MessageEvent('message', { data: JSON.stringify(message) }),
    );
    window.__damageCases = {
      send,
      hit: (health) => send({ type: 'damaged', health }),
      snapshot: (health, alive, deaths) => send({
        type: 'state', players: [], scores: [0, 0], endsIn: 60000,
        self: { ...initial, health, alive, deaths },
      }),
      clear: () => blood.getAnimations().length === 0 && getComputedStyle(blood).opacity === '0',
    };
  });

  for (const reducedMotion of ['no-preference', 'reduce']) {
    await page.emulateMedia({ reducedMotion });
    const flash = await page.evaluate(() => {
      const test = window.__damageCases, blood = document.querySelector('#blood');
      test.snapshot(25, true, 0);
      test.hit(25);
      const first = blood.getAnimations()[0];
      test.hit(23);
      const animations = blood.getAnimations();
      return {
        count: animations.length,
        previousCancelled: first?.playState === 'idle',
        peak: animations[0]?.effect.getKeyframes()[0].opacity,
        duration: animations[0]?.effect.getTiming().duration,
      };
    });
    assert.equal(flash.count, 1, 'Repeated hits must replace the flash rather than stack');
    assert.equal(flash.previousCancelled, true);
    assert.equal(Number(flash.peak), reducedMotion === 'reduce' ? 0.18 : 0.48);
    assert.equal(flash.duration, reducedMotion === 'reduce' ? 140 : 320);
    await page.waitForFunction(() => window.__damageCases.clear());
    assert.equal(await page.evaluate(() => window.CubeShot.snapshot().self.health), 25,
      'The overlay must fade even while health remains low');

    const transitions = await page.evaluate(() => {
      const test = window.__damageCases;
      test.hit(12); test.hit(0);
      const lethal = test.clear();
      test.snapshot(0, false, 1); test.hit(10);
      const dead = test.clear();
      test.snapshot(100, true, 1);
      const respawn = test.clear();
      test.hit(40); test.snapshot(0, false, 2);
      const deathSnapshot = test.clear();
      test.snapshot(100, true, 2);
      return { lethal, dead, respawn, deathSnapshot, reset: test.clear() };
    });
    assert.ok(Object.values(transitions).every(Boolean), JSON.stringify(transitions));
  }

  const rounds = await page.evaluate(() => {
    const test = window.__damageCases;
    test.hit(30);
    test.send({ type: 'roundEnd', standings: [], won: false, restartIn: 20000 });
    const roundEnd = test.clear();
    test.hit(20);
    const lateHitIgnored = test.clear();
    test.send({ type: 'roundStart', map: window.__damageWelcome.map, room: window.__damageWelcome.room });
    const roundStart = test.clear();
    test.hit(30);
    const activeBeforeLeave = document.querySelector('#blood').getAnimations().length === 1;
    window.__damageSocket.close();
    return { roundEnd, lateHitIgnored, roundStart, activeBeforeLeave };
  });
  assert.ok(Object.values(rounds).every(Boolean), JSON.stringify(rounds));
  await page.waitForFunction(() => !window.CubeShot.snapshot().playing && window.__damageCases.clear());
  assert.deepEqual(errors, []);
  console.log('PASS: Damage flash fades at low health, never stacks, clears on lethal hit/death/respawn/round changes/disconnect, and respects reduced motion.');
} finally {
  await browser?.close();
  server.kill();
  await new Promise((resolve) => server.exitCode !== null ? resolve() : server.once('exit', resolve));
  fs.rmSync(dataDir, { recursive: true, force: true });
}
