import { chromium } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const base = 'https://cubeshot-clone.embarko.app';
const out = path.resolve('video-resources');
for (const dir of ['screenshots', 'raw', 'clips', 'audio']) fs.mkdirSync(path.join(out, dir), { recursive: true });
const manifest = { source: base, capturedAt: new Date().toISOString(), width: 1920, height: 1080,
  capture: 'Actual browser interaction with the live app; automated camera and gameplay input in private bot rooms.',
  shots: [], screenshots: [], errors: [] };
const save = () => fs.writeFileSync(path.join(out, 'capture-manifest.json'), JSON.stringify(manifest, null, 2));
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || (fs.existsSync(chromium.executablePath()) ? chromium.executablePath() : 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'),
  headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-webgl', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding'],
});
let context, page, epoch, current, audioStart;
const hold = async ms => { await delay(ms); };
const stamp = () => (performance.now() - epoch) / 1000;
async function shot(name, action) {
  console.log('Recording:', name);
  current = { name, start: stamp() };
  await action();
  current.end = stamp(); current.duration = current.end - current.start;
  manifest.shots.push(current); save();
}
async function screenshot(name, locator) {
  const relative = `screenshots/${name}.png`;
  await (locator || page).screenshot({ path: path.join(out, relative), ...(locator ? {} : { fullPage: false }), animations: 'disabled' });
  manifest.screenshots.push({ name, file: relative, at: stamp() }); save();
}
async function closeModal() { if (await page.locator('#modal-close').isVisible()) await page.locator('#modal-close').click(); }
async function join() {
  await page.locator('#click-to-play').click();
  await page.waitForFunction(() => window.CubeShot.snapshot().connected && window.CubeShot.snapshot().playing);
  await hold(1600);
  await page.evaluate(() => document.querySelector('#game').requestPointerLock?.()?.catch?.(() => {}));
}
async function gameplay(seconds, { scoped = false } = {}) {
  const deadline = performance.now() + seconds * 1000;
  let frame = 0;
  while (performance.now() < deadline) {
    const state = await page.evaluate(() => window.CubeShot.snapshot());
    if (state.respawnLobby) {
      await page.locator('#click-to-play').click();
      await hold(500);
      continue;
    }
    if (!state.self?.alive) { await hold(300); continue; }
    if (state.paused) {
      await page.locator('#btn-resume').click(); await hold(200);
    }
    await page.evaluate(({ frame, scoped }) => {
      const state = window.CubeShot.snapshot(), self = state.self;
      const enemies = state.players.filter(p => p.alive && p.id !== self.id && (self.team == null || p.team !== self.team));
      enemies.sort((a, b) => Math.hypot(a.x-self.x,a.z-self.z)-Math.hypot(b.x-self.x,b.z-self.z));
      const target = enemies[0];
      let yaw = self.yaw + 0.025, pitch = 0;
      if (target) {
        const dx=target.x-self.x,dz=target.z-self.z;
        yaw=Math.atan2(-dx,-dz);
        pitch=Math.atan2((target.y+8)-(self.y+9.5),Math.hypot(dx,dz));
      }
      const sensitivity=0.0022 * (scoped ? 0.55 : 1);
      const difference=Math.atan2(Math.sin(yaw-self.yaw),Math.cos(yaw-self.yaw));
      document.dispatchEvent(new MouseEvent('mousemove',{movementX:-difference/sensitivity,movementY:(self.pitch-pitch)/sensitivity}));
    }, { frame, scoped });
    if (frame % 14 === 0) { await page.keyboard.down('w'); await page.keyboard.up('a'); await page.keyboard.up('d'); }
    if (frame % 14 === 7) { await page.keyboard.up('w'); await page.keyboard.down(frame % 28 < 14 ? 'a' : 'd'); }
    if (frame % 20 === 5) await page.keyboard.press('Space');
    if (scoped) await page.mouse.down({ button: 'right' });
    if (state.self.ammo <= 0) await page.keyboard.press('KeyR');
    else { await page.mouse.down(); await hold(160); await page.mouse.up(); }
    if (frame % 18 === 10) await screenshot(`gameplay-action-${String(manifest.screenshots.filter(s=>s.name.startsWith('gameplay-action')).length+1).padStart(2,'0')}`);
    await hold(120); frame++;
  }
  for (const key of ['w','a','d','Space']) await page.keyboard.up(key);
  await page.mouse.up(); await page.mouse.up({ button: 'right' });
}
try {
  context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1,
    recordVideo: { dir: path.join(out, 'raw'), size: { width: 1920, height: 1080 } } });
  await context.addInitScript(() => {
    localStorage.setItem('cubeshot.settings', JSON.stringify({ resolution: { value: 85 }, shadows: { enabled: false }, sound: { enabled: true, volume: 65 } }));
    // Tap the existing audio output for editing; gameplay and its mix are unchanged.
    const AC = window.AudioContext;
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function(destination, ...args) {
      const result = connect.call(this, destination, ...args);
      if (destination === this.context.destination && this.context.captureDestination) connect.call(this, this.context.captureDestination);
      return result;
    };
    window.AudioContext = class extends AC {
      constructor(...args) {
        super(...args);
        this.captureDestination = this.createMediaStreamDestination();
        const recorder = new MediaRecorder(this.captureDestination.stream, { mimeType: 'audio/webm;codecs=opus' });
        window.captureAudioChunks = [];
        recorder.ondataavailable = event => { if(event.data.size) window.captureAudioChunks.push(event.data); };
        window.captureAudioRecorder = recorder;
        window.captureAudioStarted = Date.now();
        recorder.start(1000);
      }
    };
  });
  page = await context.newPage(); epoch = performance.now();
  page.on('pageerror', error => {manifest.errors.push(error.message); save();});
  await page.goto(base, {waitUntil:'networkidle'});
  await page.waitForFunction(() => window.CubeShot && window.CubeShot.snapshot().renderer.triangles > 500);
  await page.evaluate(() => document.fonts.ready);
  await hold(2500);
  await page.locator('#username').fill('ArenaCreator');
  await page.mouse.move(1800,1000);
  await shot('01-main-menu', async () => { await screenshot('01-main-menu'); await hold(6500); });
  await shot('02-class-selection', async () => {
    await page.locator('#btn-classes').click(); await hold(900);
    await screenshot('02-classes-overview');
    for (const id of ['soldier','hitman','fighter','gunner','shotty','pirate']) {
      await page.locator(`[data-class="${id}"]`).click(); await hold(1300);
      await screenshot(`class-${id}`);
    }
    await page.locator('[data-class="gunner"]').click(); await hold(1000); await closeModal();
  });
  await shot('03-global-leaderboard', async () => {
    await page.locator('#btn-account').click();
    await page.locator('h3', {hasText:'Global Leaderboard'}).waitFor(); await hold(1600);
    await screenshot('03-account-and-global-leaderboard');
    await screenshot('03-global-leaderboard-detail', page.locator('.cs-panel').filter({has:page.locator('h3', {hasText:'Global Leaderboard'})}));
    await hold(6000); await closeModal();
  });
  await shot('04-settings', async () => {
    await page.locator('#btn-settings').click(); await hold(700);
    await page.locator('group-entry .title', {hasText:'Graphics'}).click(); await hold(900);
    await screenshot('04-graphics-settings'); await hold(4000); await closeModal();
  });
  await shot('05-create-custom-room-with-bots', async () => {
    await page.locator('#btn-servers').click(); await hold(1200);
    await screenshot('05-server-browser'); await hold(1800);
    await page.locator('[data-server-section="create"]').click(); await hold(1000);
    await page.locator('#create-room-form [name="mode"]').selectOption('ffa'); await hold(700);
    await page.locator('#create-room-form [name="map"]').selectOption('cubetown'); await hold(700);
    await page.locator('#create-room-form [name="region"]').selectOption('EU'); await hold(700);
    await page.locator('#create-room-form [name="bots"]').check(); await hold(900);
    await page.locator('#create-room-form [name="private"]').check(); await hold(900);
    await screenshot('06-custom-room-bots-enabled'); await hold(2200);
    await page.locator('#create-room-form button[type="submit"]').click(); await hold(1600);
    await screenshot('07-custom-room-ready'); await hold(1800);
    await join();
    await page.waitForFunction(() => window.CubeShot.snapshot().players.filter(p=>p.bot).length >= 4);
    manifest.botRoom = await page.evaluate(() => ({ id:window.CubeShot.snapshot().room, bots:window.CubeShot.snapshot().players.filter(p=>p.bot).length }));
    audioStart = stamp() - (Date.now() - await page.evaluate(() => window.captureAudioStarted)) / 1000;
    await hold(1500);
  });
  await shot('06-match-scoreboard-with-bots', async () => {
    await page.keyboard.down('Tab'); await hold(1000);
    await screenshot('08-match-leaderboard-bots'); await hold(5000); await page.keyboard.up('Tab');
  });
  await shot('07-cubetown-combat', async () => { await gameplay(24000/1000); });
  await shot('08-cubetown-movement-and-reload', async () => {
    if (await page.locator('#click-to-play').isVisible()) { try {await join();} catch {} }
    await page.keyboard.press('KeyR'); await hold(1800); await gameplay(16);
  });
  // A second real bot room gives the editor a visibly different arena cut.
  await page.evaluate(() => document.exitPointerLock?.());
  if (!(await page.locator('#pause-screen').isVisible())) await page.keyboard.press('Escape');
  if (await page.locator('#btn-leave').isVisible()) await page.locator('#btn-leave').click();
  else { await page.keyboard.press('Escape'); await page.locator('#btn-leave').click(); }
  await hold(1000);
  await page.locator('#btn-servers').click();
  await page.locator('[data-server-section="create"]').click();
  await page.locator('#create-room-form [name="map"]').selectOption('temple');
  await page.locator('#create-room-form [name="mode"]').selectOption('tdm');
  await page.locator('#create-room-form [name="bots"]').check();
  await page.locator('#create-room-form [name="private"]').check();
  await page.locator('#create-room-form button[type="submit"]').click();
  await join();
  await shot('09-temple-team-combat', async () => { await screenshot('09-temple-gameplay'); await gameplay(22); });
  await shot('10-temple-team-scoreboard', async () => {
    await page.keyboard.down('Tab'); await hold(800); await screenshot('10-team-leaderboard'); await hold(4500); await page.keyboard.up('Tab');
  });
  if (await page.evaluate(() => !!window.captureAudioRecorder)) {
    const bytes = await page.evaluate(async () => {
      const recorder=window.captureAudioRecorder;
      await new Promise(resolve => { recorder.onstop=resolve;recorder.stop(); });
      const blob=new Blob(window.captureAudioChunks,{type:'audio/webm'});
      return Array.from(new Uint8Array(await blob.arrayBuffer()));
    });
    fs.writeFileSync(path.join(out,'raw','game-audio.webm'), Buffer.from(bytes));
    manifest.audio = {file:'raw/game-audio.webm',start:audioStart};
  }
  manifest.finalState = await page.evaluate(() => window.CubeShot.snapshot());
  const video=page.video();
  await context.close(); context=null;
  await video.saveAs(path.join(out,'raw','full-browser-session.webm'));
  manifest.video='raw/full-browser-session.webm'; save();
  console.log('Capture complete:',out);
} catch(error) {
  console.error(error);
  if(page) await page.screenshot({path:path.join(out,'capture-failure.png')}).catch(()=>{});
  manifest.failure=String(error);save();
  throw error;
} finally {
  await context?.close(); await browser.close();
}
