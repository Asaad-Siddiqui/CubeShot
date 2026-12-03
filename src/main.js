import './style.css';
import './hud.css';
import { GameTransport } from './game-transport.js';
import {
  CONSTANTS,
  DEFAULT_SETTINGS,
  MAPS,
  MODES,
  getClass,
  getWeapon,
  getWeaponByIndex,
  movePlayer,
  clamp,
  wrapAngle,
} from '../shared/game.js';
import { GameAudio } from './audio.js';
import { GameRenderer } from './renderer.js';
import {
  shellMarkup,
  classesModalMarkup,
  serverNavigationMarkup,
  serverPanelMarkup,
  settingsModalMarkup,
  accountModalMarkup,
  guideModalMarkup,
  aboutModalMarkup,
  faqModalMarkup,
  legalModalMarkup,
  scoreboardMarkup,
  endboardMarkup,
  keyCodeLabel,
  esc,
} from './ui.js';

const $ = (id) => document.getElementById(id);

function loadSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem('cubeshot.settings') || '{}');
    return {
      ...structuredClone(DEFAULT_SETTINGS),
      ...raw,
      sound: { ...DEFAULT_SETTINGS.sound, ...(raw.sound || {}) },
      stats: { ...DEFAULT_SETTINGS.stats, ...(raw.stats || {}) },
      sensitivity: { ...DEFAULT_SETTINGS.sensitivity, ...(raw.sensitivity || {}) },
      invert: { ...DEFAULT_SETTINGS.invert, ...(raw.invert || {}) },
      resolution: { ...DEFAULT_SETTINGS.resolution, ...(raw.resolution || {}) },
      camera: { ...DEFAULT_SETTINGS.camera, ...(raw.camera || {}) },
      shadows: { ...DEFAULT_SETTINGS.shadows, ...(raw.shadows || {}) },
      crosshair: { ...DEFAULT_SETTINGS.crosshair, ...(raw.crosshair || {}) },
      particles: { ...DEFAULT_SETTINGS.particles, ...(raw.particles || {}) },
      weapons: { ...DEFAULT_SETTINGS.weapons, ...(raw.weapons || {}) },
      keybind: { ...DEFAULT_SETTINGS.keybind, ...(raw.keybind || {}) },
    };
  } catch {
    return structuredClone(DEFAULT_SETTINGS);
  }
}

const state = {
  token: localStorage.getItem('cubeshot.token') || '',
  profile: null,
  classId: localStorage.getItem('cubeshot.class') || 'soldier',
  mapId: 'cubetown',
  mode: 'ffa',
  region: 'EU',
  settings: loadSettings(),
  playing: false,
  paused: false,
  connected: false,
  chatOpen: false,
  modal: null,
  room: null,
  rooms: [],
  serverFilter: 'all',
  serverSection: 'browse',
  lobbyRoom: null,
  self: null,
  players: [],
  scores: [0, 0],
  endsAt: Date.now() + CONSTANTS.gameTime,
  roundEnd: null,
  respawnLobby: false,
  respawnRequested: false,
  respawnReadyAt: 0,
  seq: 0,
  pending: [],
  pingMs: 12,
  rewardTimer: null,
  hitmarkerTimer: null,
  capturingKey: null,
};

document.body.dataset.menu = 'true';
$('app').innerHTML = shellMarkup(state);

const audio = new GameAudio();
const view = new GameRenderer($('game'));
const isTouchDevice = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  $('toasts').appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

async function api(route, method = 'GET', body) {
  const headers = { 'Content-Type': 'application/json' };
  if (state.token) headers.Authorization = `Bearer ${state.token}`;
  const res = await fetch('/api' + route, {
    method,
    headers,
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

async function ensureSession() {
  if (state.token) {
    try {
      state.profile = await api('/profile');
      if (state.profile?.name && $('username') && !$('username').value) {
        $('username').value = state.profile.name;
      }
      return state.profile;
    } catch {
      state.token = '';
      localStorage.removeItem('cubeshot.token');
    }
  }
  const res = await api('/auth/guest', 'POST', { name: $('username')?.value || '' });
  state.token = res.token;
  state.profile = res.profile;
  localStorage.setItem('cubeshot.token', state.token);
  if ($('username') && !$('username').value) $('username').value = state.profile.name;
  return state.profile;
}

function saveSettings() {
  localStorage.setItem('cubeshot.settings', JSON.stringify(state.settings));
  applySettings();
}

function applySettings() {
  audio.applySettings(state.settings.sound);
  view.applySettings(state.settings);
  const s = state.settings;
  if ($('btn-sound')) {
    $('btn-sound').innerHTML = `<i class="fa-solid ${s.sound.enabled ? 'fa-volume-high' : 'fa-volume-xmark'}"></i>`;
  }
  if ($('hud-stats')) {
    $('hud-stats').dataset.visible = String(s.stats.fps || s.stats.ping);
    $('stat-fps').dataset.visible = String(!!s.stats.fps);
    $('stat-ping').dataset.visible = String(!!s.stats.ping);
  }
  if ($('crosshair')) {
    $('crosshair').style.display = s.crosshair.enabled ? 'block' : 'none';
  }
}

function setByPath(obj, dotPath, val) {
  const parts = dotPath.split('.');
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) cur = cur[parts[i]];
  cur[parts[parts.length - 1]] = val;
}

function openModal(kind) {
  state.modal = kind;
  $('modal').dataset.kind = kind;
  if (state.playing && document.pointerLockElement) document.exitPointerLock?.();
  $('modal').inert = false;
  $('modal').classList.remove('hidden');
  $('modal-header-extra').innerHTML = '';

  if (kind === 'classes') {
    $('modal-title').textContent = 'Classes';
    $('modal-content').innerHTML = classesModalMarkup(state);
  } else if (kind === 'servers') {
    $('modal-title').textContent = 'Servers';
    state.serverSection = 'browse';
    $('modal-content').innerHTML = serverNavigationMarkup(state.serverSection);
    renderServers();
    api('/rooms').then(list => {
      state.rooms = list;
      if (state.modal === 'servers' && state.serverSection === 'browse') renderServers();
    }).catch(err => toast(err.message));
  } else if (kind === 'settings') {
    $('modal-title').textContent = 'Settings';
    $('modal-header-extra').innerHTML = `<button type="button" id="btn-reset-settings"><i class="fa-solid fa-arrow-rotate-left"></i><span>Reset</span></button>`;
    $('modal-content').innerHTML = settingsModalMarkup(state.settings);
  } else if (kind === 'account') {
    $('modal-title').textContent = 'Account';
    $('modal-content').innerHTML = accountModalMarkup(state.profile, []);
    Promise.all([ensureSession(), api('/leaderboard').catch(() => [])]).then(([prof, leaders]) => {
      if (state.modal === 'account') {
        $('modal-content').innerHTML = accountModalMarkup(prof, leaders);
      }
    });
  } else if (kind === 'guide') {
    $('modal-title').textContent = 'How to Play';
    $('modal-content').innerHTML = guideModalMarkup();
  } else if (kind === 'about') {
    $('modal-title').textContent = 'About Game';
    $('modal-content').innerHTML = aboutModalMarkup();
  } else if (kind === 'faq') {
    $('modal-title').textContent = 'FAQ';
    $('modal-content').innerHTML = faqModalMarkup();
  } else if (kind === 'terms') {
    $('modal-title').textContent = 'Terms of Service';
    $('modal-content').innerHTML = legalModalMarkup('terms');
  } else if (kind === 'privacy') {
    $('modal-title').textContent = 'Privacy Policy';
    $('modal-content').innerHTML = legalModalMarkup('privacy');
  }
}

function closeModal() {
  state.modal = null;
  state.capturingKey = null;
  $('modal').inert = true;
  $('modal').classList.add('hidden');
}

function renderServers() {
  const content = $('modal-content');
  const nav = content.querySelector('.room-nav');
  nav.dataset.section = state.serverSection;
  for (const button of nav.children) {
    button.setAttribute('aria-pressed', String(button.dataset.serverSection === state.serverSection));
  }
  content.querySelector('.room-panel')?.remove();
  content.insertAdjacentHTML('beforeend', serverPanelMarkup(state.rooms, state.serverFilter, state.serverSection));
}

function showLobbyRoom(room) {
  state.lobbyRoom = room;
  state.mapId = room.map;
  state.mode = room.mode;
  state.region = room.region;
  view.setMap(room.map);
  $('menu-map-name').textContent = room.mapName;
  $('menu-mode-name').textContent = room.modeName;
  $('menu-room-name').textContent = room.id + (room.bots ? ' · Bots' : '');
  const url = new URL(location.href);
  url.searchParams.delete('room');
  url.hash = room.id;
  history.replaceState(null, '', url);
}

let selectionRequest = 0;
async function selectLobby(code) {
  const request = ++selectionRequest;
  const modal = state.modal;
  try {
    const room = await api('/rooms/' + encodeURIComponent(code));
    if (request !== selectionRequest || state.modal !== modal) return;
    leaveMatch();
    closeModal();
    showLobbyRoom(room);
  } catch (err) {
    if (request === selectionRequest) toast(err.message);
  }
}

// Networking
let ws = null;
let joinRequest = 0;
let lastPingSentAt = 0;

function sendWs(obj) {
  if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(obj));
}

async function joinMatch({ roomId = state.lobbyRoom?.id, mode, map, region } = {}) {
  if (state.connected && state.self && !state.self.alive) {
    if (!state.respawnLobby || state.respawnRequested) return;
    if (state.roundEnd) { toast('The next round is starting soon'); return; }
    audio.init();
    closeModal();
    state.respawnRequested = true;
    $('click-to-play').querySelector('.text').textContent = 'Spawning...';
    $('click-to-play').setAttribute('aria-disabled', 'true');
    sendWs({ type: 'respawn', classId: state.classId });
    if (!isTouchDevice) requestGamePointerLock();
    return;
  }
  const request = ++joinRequest;
  audio.init();
  try { await ensureSession(); } catch (err) { toast(err.message); return; }
  if (request !== joinRequest) return;
  const desiredName = $('username')?.value?.trim();
  if (desiredName && desiredName !== state.profile?.name) {
    try {
      state.profile = await api('/profile', 'PATCH', { name: desiredName });
    } catch {}
  }

  if (request !== joinRequest) return;
  closeModal();
  if (ws) {
    try { ws.close(); } catch {}
    ws = null;
  }

  const proto = location.protocol === 'https:' ? 'wss' : 'ws';
  const httpOnly = new URLSearchParams(location.search).get('transport') === 'http';
  const socket = ws = new GameTransport(`${proto}://${location.host}/ws`, { httpOnly });
  socket.addEventListener('open', () => {
    if (ws !== socket) return;
    sendWs({
      type: 'join',
      token: state.token,
      name: desiredName || state.profile?.name || '',
      classId: state.classId,
      room: roomId || undefined,
      mode: mode || state.mode,
      map: map || state.mapId,
      region: region || state.region,
    });
  });

  socket.addEventListener('message', (ev) => {
    if (ws !== socket) return;
    let msg;
    try { msg = JSON.parse(ev.data); } catch { return; }
    handleServerMessage(msg);
  });

  socket.addEventListener('close', () => {
    if (ws !== socket) return;
    leaveMatch();
    toast('Disconnected from room');
  });
}

let damageFlash;

function clearDamageFlash() {
  damageFlash?.cancel();
  damageFlash = null;
}

function requestGamePointerLock() {
  // Joining over a slow connection can outlast the browser's user gesture.
  // In that case the next canvas click requests capture again.
  try { $('game').requestPointerLock?.()?.catch?.(() => {}); } catch {}
}

function clearPlayerInput() {
  activeKeys.clear();
  pendingShot = semiConsumed = false;
  Object.assign(input, { x: 0, z: 0, jump: false, crouch: false, aim: false });
  Object.assign(touch, { x: 0, z: 0, fire: false, jump: false });
  joyId = lookId = null;
  $('joystick-knob').style.transform = '';
}

function showMatch() {
  state.playing = true;
  state.paused = false;
  state.respawnLobby = false;
  state.respawnRequested = false;
  state.respawnReadyAt = 0;
  state.pending = [];
  predictionTime = 0;
  clearPlayerInput();
  clearDamageFlash();
  view.resetMatchEffects();
  closeModal();
  input.yaw = state.self.yaw || 0;
  input.pitch = state.self.pitch || 0;
  document.body.dataset.menu = 'false';
  $('menu-ui').classList.add('hidden');
  $('hud').classList.remove('hidden');
  $('pause-screen').classList.add('hidden');
  $('endboard').classList.add('hidden');
  $('click-to-play').querySelector('.text').textContent = 'Click to play';
  $('click-to-play').removeAttribute('aria-disabled');
  if (isTouchDevice) $('touch-controls').classList.remove('hidden');
  renderWeaponSlots();
  updateHud();
  if (!isTouchDevice && !document.pointerLockElement) requestGamePointerLock();
}

function showRespawnLobby() {
  state.playing = false;
  state.paused = false;
  state.respawnLobby = true;
  state.respawnRequested = false;
  state.pending = [];
  state.chatOpen = false;
  clearPlayerInput();
  clearDamageFlash();
  view.resetMatchEffects();
  closeModal();
  document.activeElement?.blur();
  if (document.pointerLockElement) document.exitPointerLock?.();
  document.body.dataset.menu = 'true';
  $('menu-ui').classList.remove('hidden');
  for (const id of ['hud', 'pause-screen', 'touch-controls', 'endboard', 'respawn-banner', 'rewards']) {
    $(id).classList.add('hidden');
  }
  $('scoreboard').dataset.open = 'false';
  $('chat-box').classList.remove('chat-open');
  $('chat-input').value = '';
  $('click-to-play').querySelector('.text').textContent = 'Click to respawn';
  $('click-to-play').removeAttribute('aria-disabled');
}

function handleServerMessage(msg) {
  if (msg.type === 'error') {
    if (state.respawnRequested) {
      state.respawnRequested = false;
      $('click-to-play').querySelector('.text').textContent = 'Click to respawn';
      $('click-to-play').removeAttribute('aria-disabled');
    }
    toast(msg.error || 'Connection error');
    return;
  }
  if (msg.type === 'welcome') {
    clearDamageFlash();
    state.connected = true;
    state.room = msg.room;
    state.mapId = msg.map;
    state.mode = msg.mode;
    state.self = msg.player;
    state.players = msg.players || [];
    state.endsAt = Date.now() + (msg.room?.endsIn || CONSTANTS.gameTime);
    state.roundEnd = null;
    state.pending = [];
    state.resetPrediction = false;
    showLobbyRoom(msg.room);
    view.setMap(msg.map);
    showMatch();
    if (!state.self.alive) {
      state.respawnReadyAt = Date.now() + (state.self.respawnIn ?? Math.max(0, state.self.respawnAt - Date.now()));
      if (Date.now() >= state.respawnReadyAt) showRespawnLobby();
    }
    return;
  }

  if (msg.type === 'state') {
    state.players = msg.players || [];
    state.scores = msg.scores || [0, 0];
    state.endsAt = Date.now() + (msg.endsIn || 0);
    if (msg.self) {
      const s = msg.self;
      if (state.self?.alive && !s.alive) clearPlayerInput();
      if (!s.alive && s.respawnAt) {
        state.respawnReadyAt = Date.now() + (s.respawnIn ?? Math.max(0, s.respawnAt - (msg.at || Date.now())));
      }
      if (!s.alive || !state.self?.alive || s.deaths !== state.self.deaths) clearDamageFlash();
      if (!state.self) state.self = s;
      const previous = { x: state.self.x, y: state.self.y, z: state.self.z };
      // A delayed authoritative position is naturally behind local prediction.
      // Distance from that old position must not clear unacknowledged movement.
      const continuous = state.self.alive && s.alive && !state.roundEnd &&
        s.deaths === state.self.deaths && s.classId === state.self.classId && !state.resetPrediction;
      state.resetPrediction = false;
      const keepYaw = s.yaw;
      const keepPitch = s.pitch;
      Object.assign(state.self, s);
      // Preserve responsive local look while alive and unlocked/active
      if (continuous && !state.paused) {
        state.self.yaw = input.yaw;
        state.self.pitch = input.pitch;
      } else {
        input.yaw = keepYaw;
        input.pitch = keepPitch;
      }
      state.pending = state.pending.filter((m) => m.seq > (s.seq || 0));
      if (!continuous) state.pending = [];
      for (const m of state.pending) {
        movePlayer(state.self, m.input, m.duration, view.map);
      }
      if (continuous) {
        movePlayer(state.self, input, predictionTime, view.map);
        view.cameraCorrection.x += previous.x - state.self.x;
        view.cameraCorrection.y += previous.y - state.self.y;
        view.cameraCorrection.z += previous.z - state.self.z;
      } else {
        predictionTime = 0;
        view.cameraCorrection.set(0, 0, 0);
      }
    }
    view.syncPlayers(state.players, state.self);
    if (state.respawnLobby && state.respawnRequested && state.self?.alive) showMatch();
    return;
  }

  if (msg.type === 'shot') {
    const wpn = getWeaponByIndex(msg.weaponIndex);
    if (state.self && msg.playerId !== state.self.id) {
      const dist = Math.hypot(msg.origin.x - state.self.x, msg.origin.z - state.self.z);
      audio.shot(wpn, dist);
      view.addTracer(msg.origin, msg.impact);
    } else if (msg.impact) {
      view.addTracer({ x: state.self.x, y: state.self.y + 8.5, z: state.self.z }, msg.impact);
    }
    for (const hit of msg.surfaceHits || []) view.addSurfaceImpact(msg.origin, hit);
    return;
  }

  if (msg.type === 'hit') {
    audio.hit(msg.killed, msg.headshot);
    $('hitmarker').dataset.active = 'true';
    clearTimeout(state.hitmarkerTimer);
    state.hitmarkerTimer = setTimeout(() => { $('hitmarker').dataset.active = 'false'; }, 140);
    spawnDamageNumber(msg.damage, msg.headshot, msg.x, msg.y, msg.z);
    return;
  }

  if (msg.type === 'damaged') {
    audio.impact();
    clearDamageFlash();
    if (state.playing && state.self?.alive && !state.roundEnd && msg.health > 0) {
      const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
      damageFlash = $('blood').animate(
        [{ opacity: reducedMotion ? 0.18 : 0.48 }, { opacity: 0 }],
        { duration: reducedMotion ? 140 : 320, easing: 'ease-out' },
      );
    }
    return;
  }

  if (msg.type === 'reward') {
    const el = $('rewards');
    el.classList.remove('hidden');
    el.innerHTML = `<strong class="total">+${msg.total}</strong>` +
      msg.items.map((it) => `<reward-label><strong>+${it.score}</strong><span>${esc(it.label)}</span></reward-label>`).join('');
    clearTimeout(state.rewardTimer);
    state.rewardTimer = setTimeout(() => el.classList.add('hidden'), 1800);
    return;
  }

  if (msg.type === 'kill') {
    addKillFeedItem(msg);
    return;
  }

  if (msg.type === 'chat') {
    appendChat(msg.name, msg.text);
    return;
  }

  if (msg.type === 'roundEnd') {
    clearDamageFlash();
    state.roundEnd = { ...msg, endsAt: Date.now() + (msg.restartIn || 20000) };
    if (document.pointerLockElement) document.exitPointerLock?.();
    $('endboard').classList.toggle('hidden', !state.playing);
    $('endboard').innerHTML = endboardMarkup(state.roundEnd, Math.ceil((msg.restartIn || 20000) / 1000));
    return;
  }

  if (msg.type === 'roundStart') {
    clearDamageFlash();
    state.roundEnd = null;
    state.mapId = msg.map;
    state.pending = [];
    state.resetPrediction = true;
    view.resetMatchEffects();
    showLobbyRoom(msg.room);
    $('endboard').classList.add('hidden');
    $('menu-map-name').textContent = view.map.name;
    return;
  }

  if (msg.type === 'pong') {
    state.pingMs = Math.max(1, Math.round(performance.now() - msg.at));
  }
}

function spawnDamageNumber(dmg, headshot, wx, wy, wz) {
  const vec = new THREE_VecProxy(wx, wy + 2, wz, view.camera);
  if (!vec) return;
  const el = document.createElement('damage-value');
  el.dataset.headshot = String(!!headshot);
  el.textContent = `-${dmg}`;
  el.style.left = `${vec.x}px`;
  el.style.top = `${vec.y}px`;
  $('damage-layer').appendChild(el);
  setTimeout(() => el.remove(), 600);
}

function THREE_VecProxy(x, y, z, cam) {
  // Lightweight perspective projection matching camera
  const v = { x, y, z };
  const m = view.camera;
  const p = { x: v.x, y: v.y, z: v.z };
  // Use THREE Vector3 via Three renderer's camera helper
  const dx = p.x - m.position.x;
  const dy = p.y - m.position.y;
  const dz = p.z - m.position.z;
  const forward = {
    x: -Math.sin(m.rotation.y) * Math.cos(m.rotation.x),
    y: Math.sin(m.rotation.x),
    z: -Math.cos(m.rotation.y) * Math.cos(m.rotation.x),
  };
  if (dx * forward.x + dy * forward.y + dz * forward.z <= 0) return null;
  return { x: window.innerWidth * 0.5 + (Math.random() - 0.5) * 40, y: window.innerHeight * 0.44 };
}

function addKillFeedItem(msg) {
  const wpn = getWeaponByIndex(msg.weaponIndex);
  const item = document.createElement('feed-item');
  item.innerHTML = `
    <span style="color:#fff">${esc(msg.killer)}</span>
    <img src="/textures/weapons/${wpn.icon}.png" alt="${esc(wpn.name)}" />
    <span style="color:#ff5b5b">${esc(msg.victim)}</span>
  `;
  const list = $('killfeed');
  list.prepend(item);
  while (list.children.length > 5) list.lastChild.remove();
  setTimeout(() => item.remove(), 5000);
}

function appendChat(name, text) {
  const row = document.createElement('message-entry');
  const u = document.createElement('span');
  u.className = 'username';
  u.textContent = `${name}: `;
  const t = document.createElement('span');
  t.className = 'text';
  t.textContent = text;
  row.append(u, t);
  const list = $('chat-messages');
  list.appendChild(row);
  while (list.children.length > 30) list.firstChild.remove();
  list.scrollTop = list.scrollHeight;
}

function renderWeaponSlots() {
  if (!state.self) return;
  const cls = getClass(state.self.classId);
  const slots = $('hud-weapons');
  if (slots.dataset.classId === cls.id) {
    for (const slot of slots.children) slot.dataset.active = String(Number(slot.dataset.slot) === (state.self.weaponSlot || 1));
    return;
  }
  slots.dataset.classId = cls.id;
  slots.innerHTML = cls.loadout
    .map((wIdx, i) => {
      const wpn = getWeaponByIndex(wIdx);
      const active = (state.self.weaponSlot || 1) === i + 1;
      return `<player-weapon data-active="${active}" data-slot="${i + 1}"><img src="/textures/weapons/${wpn.icon}.png" alt="${esc(wpn.name)}" /></player-weapon>`;
    })
    .join('');
}

function updateHud() {
  if (!state.self) return;
  const s = state.self;
  const wpn = getWeapon(s);

  const remSec = Math.max(0, Math.floor((state.endsAt - Date.now()) / 1000));
  const mm = String(Math.floor(remSec / 60)).padStart(2, '0');
  const ss = String(remSec % 60).padStart(2, '0');
  $('hud-time').textContent = `${mm}:${ss}`;
  $('hud-fps').textContent = `${view.fps} FPS`;
  $('hud-ping').textContent = `${state.pingMs} ms`;
  $('hud-kills').textContent = String(s.kills || 0);

  if (state.mode === 'tdm') {
    $('tdm-banner').classList.remove('hidden');
    $('tdm-red').textContent = `RED ${state.scores[0] || 0}`;
    $('tdm-blue').textContent = `${state.scores[1] || 0} BLUE`;
  } else {
    $('tdm-banner').classList.add('hidden');
  }

  const hp = Math.max(0, Math.round(s.health || 0));
  const hpPct = Math.round((hp / Math.max(1, s.maxHealth || 100)) * 100);
  $('hud-health-bar').style.setProperty('--value', `${hpPct}%`);
  $('hud-health-bar').dataset.low = String(hp <= 30);
  $('hud-health').textContent = String(hp);

  const reloading = (s.reloadingUntil || 0) > Date.now();
  $('hud-ammo').textContent = reloading ? 'RLD' : String(s.ammo ?? 0);
  $('hud-max-ammo').textContent = `/ ${wpn.ammo}`;

  const aimingScoped = !!wpn.scope && (s.aimVal ?? 1) < 0.25 && s.alive;
  $('scope').dataset.active = String(aimingScoped);
  $('crosshair').style.display = state.settings.crosshair.enabled && !aimingScoped && s.alive ? 'block' : 'none';
  const spreadPx = clamp(Math.round((s.spread || 10) * 0.12), 4, 34);
  $('crosshair').style.setProperty('--gap', `${spreadPx}px`);

  $('respawn-banner').classList.toggle('hidden', !!s.alive || !!state.roundEnd || !state.playing);
  if (!s.alive) {
    const seconds = Math.max(0, Math.ceil((state.respawnReadyAt - Date.now()) / 1000));
    $('respawn-banner').textContent = `Lobby in ${seconds}...`;
  }

  if (state.roundEnd) {
    const left = Math.max(0, Math.ceil((state.roundEnd.endsAt - Date.now()) / 1000));
    $('endboard').innerHTML = endboardMarkup(state.roundEnd, left);
  }
}

function leaveMatch() {
  ++joinRequest;
  sendWs({ type: 'leave' });
  try { ws?.close(); } catch {}
  ws = null;
  state.connected = false;
  state.playing = false;
  state.paused = false;
  state.roundEnd = null;
  state.respawnLobby = false;
  state.respawnRequested = false;
  state.respawnReadyAt = 0;
  state.self = null;
  state.room = null;
  state.players = [];
  state.pending = [];
  state.chatOpen = false;
  clearPlayerInput();
  view.syncPlayers([], null);
  view.resetMatchEffects();
  $('endboard').classList.add('hidden');
  $('scoreboard').dataset.open = 'false';
  $('rewards').classList.add('hidden');
  clearDamageFlash();
  $('chat-box').classList.remove('chat-open');
  $('chat-input').value = '';
  for (const id of ['killfeed', 'chat-messages', 'damage-layer']) $(id).replaceChildren();
  if (document.pointerLockElement) document.exitPointerLock?.();
  document.body.dataset.menu = 'true';
  $('menu-ui').classList.remove('hidden');
  $('hud').classList.add('hidden');
  $('pause-screen').classList.add('hidden');
  $('touch-controls').classList.add('hidden');
  $('respawn-banner').classList.add('hidden');
  $('click-to-play').querySelector('.text').textContent = 'Click to play';
  $('click-to-play').removeAttribute('aria-disabled');
}

function resumeMatch() {
  if (!state.playing || !state.self?.alive) return;
  closeModal();
  state.paused = false;
  $('pause-screen').classList.add('hidden');
  if (!isTouchDevice) requestGamePointerLock();
}

function switchWeapon(slot) {
  if (!state.self || !state.playing) return;
  const cls = getClass(state.self.classId);
  const clamped = clamp(slot, 1, cls.loadout.length);
  if (clamped !== state.self.weaponSlot) {
    state.self.weaponSlot = clamped;
    state.self.ammo = state.self.ammos?.[clamped - 1] ?? getWeapon(state.self).ammo;
    state.self.reloadingUntil = 0;
    state.self.aimVal = 1;
    sendWs({ type: 'weapon', slot: clamped });
    renderWeaponSlots();
    updateHud();
  }
}

function tryFire() {
  if (!state.self || !state.self.alive || state.paused || state.modal || state.chatOpen || state.roundEnd) return;
  const wpn = getWeapon(state.self);
  const now = performance.now();
  if ((state.self.reloadingUntil || 0) > Date.now()) return;
  if (state.lastLocalShot && now - state.lastLocalShot < wpn.rate - 15) return;
  if ((state.self.ammo ?? 0) <= 0) {
    startLocalReload();
    return;
  }
  state.lastLocalShot = now;
  state.self.ammo -= 1;
  state.self.recoilVel = (state.self.recoilVel || 0) + (wpn.recoil || 0.004) * (1 - 0.3 * (state.self.crouchVal || 0));
  audio.shot(wpn, 0);
  view.triggerMuzzleFlash();
  sendWs({ type: 'shoot', yaw: input.yaw, pitch: input.pitch });
  updateHud();
}

function startLocalReload() {
  if (!state.self || !state.self.alive || (state.self.reloadingUntil || 0) > Date.now()) return;
  const wpn = getWeapon(state.self);
  // A snapshot may still show a full magazine while the last shot is in flight.
  // Preserve the reload command after that shot; the server checks actual ammo.
  sendWs({ type: 'reload' });
  if ((state.self.ammo ?? 0) >= wpn.ammo) return;
  // The next authoritative snapshot starts the reload indicator. An older poll
  // response can otherwise briefly cancel an optimistic reload before it begins.
  audio.reload(1);
  setTimeout(() => audio.reload(2), Math.floor(wpn.reload * 0.5));
  updateHud();
}

// Input state
const activeKeys = new Set();
const input = { x: 0, z: 0, yaw: 0, pitch: 0, jump: false, crouch: false, aim: false };
const touch = { x: 0, z: 0, fire: false, jump: false };
let pendingShot = false;
let semiConsumed = false;
let locked = false;

// UI Click / Input Event Delegation
document.addEventListener('click', async (e) => {
  const target = e.target;
  if (target === $('modal')) { closeModal(); return; }
  if (target.closest('#modal-close')) { closeModal(); return; }
  if (target.closest('#btn-sound')) {
    state.settings.sound.enabled = !state.settings.sound.enabled;
    saveSettings();
    return;
  }
  if (target.closest('#btn-settings')) { openModal('settings'); return; }
  if (target.closest('#btn-classes')) { openModal('classes'); return; }
  if (target.closest('#btn-account')) { openModal('account'); return; }
  if (target.closest('#btn-servers') || target.closest('#map-info')) { openModal('servers'); return; }
  if (target.closest('#btn-guide')) { openModal('guide'); return; }
  if (target.closest('#btn-resume')) { resumeMatch(); return; }
  if (target.closest('#btn-leave')) { leaveMatch(); return; }
  if (target.closest('#btn-reset-settings')) {
    state.settings = structuredClone(DEFAULT_SETTINGS);
    saveSettings();
    openModal('settings');
    toast('Settings restored to defaults');
    return;
  }
  if (target.closest('#btn-logout')) {
    await api('/auth/logout', 'POST');
    state.token = '';
    localStorage.removeItem('cubeshot.token');
    state.profile = null;
    await ensureSession();
    openModal('account');
    return;
  }

  const topModal = target.closest('[data-modal]');
  if (topModal) { openModal(topModal.dataset.modal); return; }

  const pauseModal = target.closest('[data-pause-modal]');
  if (pauseModal) { openModal(pauseModal.dataset.pauseModal); return; }

  if (target.closest('#click-to-play')) {
    joinMatch({});
    return;
  }

  const classCard = target.closest('[data-class]');
  if (classCard) {
    state.classId = classCard.dataset.class;
    localStorage.setItem('cubeshot.class', state.classId);
    if (state.connected) {
      sendWs({ type: 'class', classId: state.classId });
      toast(`Class queued for next respawn: ${getClass(state.classId).name}`);
    }
    $('modal-content').innerHTML = classesModalMarkup(state);
    return;
  }

  const section = target.closest('[data-server-section]');
  if (section) {
    if (state.serverSection === section.dataset.serverSection) return;
    state.serverSection = section.dataset.serverSection;
    renderServers();
    document.querySelector(`[data-server-section="${state.serverSection}"]`).focus();
    return;
  }
  const modeFilter = target.closest('[data-filter-mode]');
  if (modeFilter) {
    if (state.serverFilter === modeFilter.dataset.filterMode) return;
    state.serverFilter = modeFilter.dataset.filterMode;
    renderServers();
    document.querySelector(`[data-filter-mode="${state.serverFilter}"]`).focus();
    return;
  }

  const joinBtn = target.closest('[data-join]');
  if (joinBtn) {
    await selectLobby(joinBtn.dataset.join);
    return;
  }

  const acc = target.closest('[data-accordion]');
  if (acc) {
    const grp = acc.closest('group-entry');
    const open = grp.dataset.open !== 'true';
    grp.dataset.open = String(open);
    acc.setAttribute('aria-expanded', String(open));
    grp.querySelector('.settings-fold').inert = !open;
    return;
  }

  const kb = target.closest('[data-keybind]');
  if (kb) {
    state.capturingKey = kb.dataset.keybind;
    kb.value = 'PRESS KEY...';
  }
});

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.setting) {
    setByPath(state.settings, t.dataset.setting, !!t.checked);
    saveSettings();
  }
  if (t.dataset.number) {
    const min = Number(t.min), max = Number(t.max);
    const val = clamp(Number(t.value) || min, min, max);
    t.value = val;
    const paired = document.querySelector(`[data-range="${t.dataset.number}"]`);
    if (paired) paired.value = val;
    setByPath(state.settings, t.dataset.number, val);
    saveSettings();
  }
});

document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset.range) {
    const val = Number(t.value);
    const paired = document.querySelector(`[data-number="${t.dataset.range}"]`);
    if (paired) paired.value = val;
    setByPath(state.settings, t.dataset.range, val);
    saveSettings();
  }
});

document.addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form));
  try {
    if (form.id === 'register-form' || form.id === 'login-form') {
      const endpoint = form.id === 'register-form' ? '/auth/register' : '/auth/login';
      const res = await api(endpoint, 'POST', data);
      state.token = res.token;
      state.profile = res.profile;
      localStorage.setItem('cubeshot.token', state.token);
      $('username').value = state.profile.name;
      toast('Signed in!');
      openModal('account');
    } else if (form.id === 'create-room-form') {
      await ensureSession();
      const room = await api('/rooms', 'POST', {
        mode: data.mode,
        map: data.map,
        region: data.region,
        bots: form.elements.bots.checked,
        private: form.elements.private.checked,
      });
      toast(`Room created: ${room.id}`);
      leaveMatch();
      closeModal();
      showLobbyRoom(room);
    } else if (form.id === 'join-room-form') {
      await selectLobby(data.code.trim().toUpperCase());
    }
  } catch (err) {
    toast(err.message);
  }
});

document.addEventListener('pointerlockchange', () => {
  locked = document.pointerLockElement === $('game');
  if (locked) {
    state.paused = false;
    $('pause-screen').classList.add('hidden');
  } else if (state.playing && state.self?.alive && !state.chatOpen && !state.roundEnd && !state.modal) {
    state.paused = true;
    activeKeys.clear();
    pendingShot = false;
    input.aim = false;
    $('pause-screen').classList.remove('hidden');
  }
});

document.addEventListener('mousemove', (e) => {
  if (!locked || !state.playing || state.paused || state.chatOpen || state.modal) return;
  const sens = (state.settings.sensitivity.value / 100) * 0.0022 * (input.aim ? 0.55 : 1);
  input.yaw = wrapAngle(input.yaw - e.movementX * sens);
  input.pitch = clamp(input.pitch - e.movementY * sens * (state.settings.invert.y ? -1 : 1), -1.52, 1.52);
});

document.addEventListener('mousedown', (e) => {
  if (!state.playing || state.paused || state.modal || state.chatOpen) return;
  if (!locked && !isTouchDevice && e.target === $('game')) {
    requestGamePointerLock();
    return;
  }
  if (e.button === 0) {
    pendingShot = true;
    semiConsumed = false;
    tryFire();
    semiConsumed = true;
  } else if (e.button === 2) {
    input.aim = true;
  }
});

document.addEventListener('mouseup', (e) => {
  if (e.button === 0) {
    pendingShot = false;
    semiConsumed = false;
  }
  if (e.button === 2) input.aim = false;
});

document.addEventListener('contextmenu', (e) => {
  if (state.playing) e.preventDefault();
});

document.addEventListener('wheel', (e) => {
  if (!state.playing || state.paused || !state.self) return;
  const cls = getClass(state.self.classId);
  if (cls.loadout.length <= 1) return;
  const next = state.self.weaponSlot === 1 ? 2 : 1;
  switchWeapon(next);
}, { passive: true });

document.addEventListener('keydown', (e) => {
  if (state.capturingKey) {
    e.preventDefault();
    state.settings.keybind[state.capturingKey] = e.keyCode;
    const inp = document.querySelector(`[data-keybind="${state.capturingKey}"]`);
    if (inp) inp.value = keyCodeLabel(e.keyCode);
    state.capturingKey = null;
    saveSettings();
    return;
  }

  const typing = document.activeElement?.tagName === 'INPUT' && document.activeElement !== $('chat-input');
  if (['Enter', ' '].includes(e.key) && document.activeElement === $('click-to-play')) {
    e.preventDefault();
    joinMatch({});
    return;
  }
  if (e.key === 'Escape') {
    if (e.target instanceof HTMLSelectElement && e.target.matches(':open')) return;
    if (state.modal) { closeModal(); return; }
    if (state.chatOpen) {
      state.chatOpen = false;
      $('chat-box').classList.remove('chat-open');
      $('chat-input').blur();
      return;
    }
    if (state.playing && state.self?.alive && !state.paused) {
      state.paused = true;
      $('pause-screen').classList.remove('hidden');
      document.exitPointerLock?.();
    }
    return;
  }

  if (e.key === 'Enter' && !state.modal) {
    if (document.activeElement === $('username')) {
      joinMatch({});
      return;
    }
    e.preventDefault();
    if (document.activeElement === $('chat-input') || state.chatOpen) {
      const text = $('chat-input').value.trim();
      if (text) {
        if (state.connected) sendWs({ type: 'chat', text });
        else appendChat(state.profile?.name || 'Guest', text);
      }
      $('chat-input').value = '';
      state.chatOpen = false;
      $('chat-box').classList.remove('chat-open');
      $('chat-input').blur();
      if (state.playing && !isTouchDevice) requestGamePointerLock();
    } else {
      state.chatOpen = true;
      activeKeys.clear();
      $('chat-box').classList.add('chat-open');
      $('chat-input').focus();
    }
    return;
  }

  if (typing || state.chatOpen || state.modal) return;
  if (['Tab', 'Space'].includes(e.code) && state.playing) e.preventDefault();
  if (e.code === 'Tab' && state.playing) {
    $('scoreboard').dataset.open = 'true';
    $('scoreboard').innerHTML = scoreboardMarkup(state, state.players);
    return;
  }

  activeKeys.add(e.keyCode);
  const kb = state.settings.keybind;
  if (state.playing) {
    if (e.keyCode === kb.reload) startLocalReload();
    if (e.keyCode === kb.swap_u || e.keyCode === kb.swap_d) {
      const cls = getClass(state.self?.classId);
      if (cls.loadout.length > 1) switchWeapon(state.self?.weaponSlot === 1 ? 2 : 1);
    }
    if (e.code === 'Digit1') switchWeapon(1);
    if (e.code === 'Digit2') switchWeapon(2);
  }
});

document.addEventListener('keyup', (e) => {
  activeKeys.delete(e.keyCode);
  if (e.code === 'Tab' && $('scoreboard')) $('scoreboard').dataset.open = 'false';
});

// Touch controls
let joyId = null;
let lookId = null;
let joyOrigin = null;
let lookAt = null;
$('joystick').addEventListener('pointerdown', (e) => {
  joyId = e.pointerId;
  joyOrigin = { x: e.clientX, y: e.clientY };
  e.target.setPointerCapture?.(e.pointerId);
});
$('joystick').addEventListener('pointermove', (e) => {
  if (e.pointerId !== joyId) return;
  touch.x = clamp((e.clientX - joyOrigin.x) / 45, -1, 1);
  touch.z = clamp((joyOrigin.y - e.clientY) / 45, -1, 1);
  $('joystick-knob').style.transform = `translate(${touch.x * 28}px, ${-touch.z * 28}px)`;
});
const resetJoy = () => {
  joyId = null;
  touch.x = 0;
  touch.z = 0;
  $('joystick-knob').style.transform = '';
};
$('joystick').addEventListener('pointerup', resetJoy);
$('joystick').addEventListener('pointercancel', resetJoy);

$('touch-look').addEventListener('pointerdown', (e) => {
  lookId = e.pointerId;
  lookAt = { x: e.clientX, y: e.clientY };
  e.target.setPointerCapture?.(e.pointerId);
});
$('touch-look').addEventListener('pointermove', (e) => {
  if (e.pointerId !== lookId) return;
  input.yaw = wrapAngle(input.yaw - (e.clientX - lookAt.x) * 0.005);
  input.pitch = clamp(input.pitch - (e.clientY - lookAt.y) * 0.005, -1.5, 1.5);
  lookAt = { x: e.clientX, y: e.clientY };
});
$('touch-look').addEventListener('pointerup', () => { lookId = null; });
$('touch-look').addEventListener('pointercancel', () => { lookId = null; });

$('touch-fire').addEventListener('pointerdown', (e) => { e.preventDefault(); touch.fire = true; tryFire(); });
$('touch-fire').addEventListener('pointerup', () => { touch.fire = false; });
$('touch-jump').addEventListener('pointerdown', (e) => { e.preventDefault(); touch.jump = true; });
$('touch-jump').addEventListener('pointerup', () => { touch.jump = false; });
$('touch-reload').addEventListener('pointerdown', () => startLocalReload());

// Main frame loop
let lastTime = performance.now();
let predictionTime = 0;
let sendElapsed = 0;
let lastHudDraw = 0;

function tick(now) {
  requestAnimationFrame(tick);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;

  if (state.playing && state.self && !state.self.alive && state.self.respawnAt && Date.now() >= state.respawnReadyAt) {
    showRespawnLobby();
  }

  if (state.playing && state.self) {
    const active = state.self.alive && !state.paused && !state.modal && !state.chatOpen && !state.roundEnd;
    const kb = state.settings.keybind;
    input.x = active
      ? Number(activeKeys.has(kb.right) || activeKeys.has(39)) - Number(activeKeys.has(kb.left) || activeKeys.has(37)) + touch.x
      : 0;
    input.z = active
      ? Number(activeKeys.has(kb.forward) || activeKeys.has(38)) - Number(activeKeys.has(kb.backward) || activeKeys.has(40)) + touch.z
      : 0;
    input.jump = active && (activeKeys.has(kb.jump) || touch.jump);
    input.crouch = active && activeKeys.has(kb.crouch);

    if (active && (pendingShot || touch.fire)) {
      const wpn = getWeapon(state.self);
      if (wpn.automatic || !semiConsumed || touch.fire) {
        tryFire();
      }
    }

    if (state.self.alive && !state.roundEnd) {
      state.self.yaw = input.yaw;
      state.self.pitch = input.pitch;
      movePlayer(state.self, input, dt, view.map);
      predictionTime += dt;
    }

    sendElapsed += dt;
    if (sendElapsed >= 1 / 30 && state.connected) {
      sendElapsed %= 1 / 30;
      const pkt = { type: 'input', seq: ++state.seq, input: { ...input } };
      state.pending.push({ ...pkt, duration: predictionTime });
      predictionTime = 0;
      if (state.pending.length > 90) state.pending.shift();
      sendWs(pkt);
    }

    if (now - lastPingSentAt > 2000 && state.connected) {
      lastPingSentAt = now;
      sendWs({ type: 'ping', at: now });
    }

    if (now - lastHudDraw > 70) {
      lastHudDraw = now;
      updateHud();
    }
  }

  view.render(dt, state.self, input, state.playing);
}

async function refreshHealth() {
  try {
    const h = await api('/health');
    if ($('online-status')) {
      $('online-status').textContent = `${h.players} Online · ${h.rooms} Servers`;
    }
  } catch {
    if ($('online-status')) $('online-status').textContent = 'Offline';
  }
}

applySettings();
ensureSession().catch(() => {});
refreshHealth();
setInterval(refreshHealth, 12000);
requestAnimationFrame(tick);

// Support CubeShot #ROOMID hash or ?room=ROOMID invite links
const inviteCode = new URLSearchParams(location.search).get('room') || location.hash.replace(/^#/, '');
if (inviteCode && /^[A-Z0-9]{4,8}$/i.test(inviteCode)) {
  const cleanCode = inviteCode.toUpperCase();
  $('modal').inert = false;
  $('modal').classList.remove('hidden');
  state.modal = 'invite';
  $('modal-title').textContent = 'Server Invite';
  $('modal-content').innerHTML = `
    <div style="text-align:center;padding:24px;display:flex;flex-direction:column;gap:16px;align-items:center;">
      <div style="font-size:34px;">Join Room ${esc(cleanCode)}</div>
      <button type="button" class="cs-btn primary" data-join="${esc(cleanCode)}">Join Lobby</button>
    </div>
  `;
}

// Read-only diagnostics snapshot for Playwright E2E and verification
window.CubeShot = Object.freeze({
  snapshot: () => ({
    playing: state.playing,
    connected: state.connected,
    transport: ws?.transportName || null,
    pingMs: state.pingMs,
    paused: state.paused,
    respawnLobby: state.respawnLobby,
    room: state.room?.id || null,
    lobbyRoom: state.lobbyRoom?.id || null,
    map: state.mapId,
    mode: state.mode,
    classId: state.classId,
    self: state.self ? { ...state.self } : null,
    players: state.players.map((p) => ({ ...p })),
    renderer: {
      calls: view.renderer.info.render.calls,
      triangles: view.renderer.info.render.triangles,
      surfaceMarks: view.impactMarks.count,
      cameraRoll: Number(view.camera.rotation.z.toFixed(6)),
      cameraPosition: { x: view.camera.position.x, y: view.camera.position.y, z: view.camera.position.z },
    },
  }),
});
