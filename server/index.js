import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { WebSocketServer } from 'ws';
import { registerHttpTransport } from './http-transport.js';
import { MAPS, MODES, CLASSES, WEAPONS, REGIONS, DEFAULT_SETTINGS } from '../shared/game.js';
import {
  rooms,
  createRoom,
  listPublicRooms,
  findMatchmakingRoom,
  joinRoom,
  leaveRoom,
  handleMessage,
  roomSummary,
} from './arena.js';
import * as store from './store.js';

const PORT = Number(process.env.PORT || 3000);
const production = process.argv.includes('--production') || process.env.NODE_ENV === 'production';

// Seed realistic EU and NA public lobbies across CubeTown & Temple (FFA & TDM)
function seedPublicRooms() {
  if (rooms.size > 0) return;
  const presets = [
    { id: 'EU1FFA', name: 'EU-1', mode: 'ffa', map: 'cubetown', region: 'EU' },
    { id: 'EU2FFA', name: 'EU-2', mode: 'ffa', map: 'temple', region: 'EU' },
    { id: 'EU3TDM', name: 'EU-3', mode: 'tdm', map: 'cubetown', region: 'EU' },
    { id: 'EU4TDM', name: 'EU-4', mode: 'tdm', map: 'temple', region: 'EU' },
    { id: 'NA1FFA', name: 'NA-1', mode: 'ffa', map: 'cubetown', region: 'NA' },
    { id: 'NA2FFA', name: 'NA-2', mode: 'ffa', map: 'temple', region: 'NA' },
    { id: 'NA3TDM', name: 'NA-3', mode: 'tdm', map: 'cubetown', region: 'NA' },
    { id: 'NA4TDM', name: 'NA-4', mode: 'tdm', map: 'temple', region: 'NA' },
  ];
  for (const cfg of presets) {
    createRoom({ ...cfg, persistent: true, bots: false, privateRoom: false });
  }
}
seedPublicRooms();

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PATCH,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.use(express.json({ limit: '64kb' }));
app.use((err, _req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400) return res.status(400).json({ error: 'Invalid JSON body.' });
  next(err);
});

const bearerToken = (req) => {
  const h = req.headers.authorization || '';
  return h.startsWith('Bearer ') ? h.slice(7).trim() : '';
};
const requireBody = (req, res, next) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Expected JSON object.' });
  }
  next();
};
const auth = (req, res, next) => {
  const p = store.authenticate(bearerToken(req));
  if (!p) return res.status(401).json({ error: 'Authentication required.' });
  req.profile = p;
  req.token = bearerToken(req);
  next();
};

const totalPlayersOnline = () => {
  let count = 0;
  for (const r of rooms.values()) count += [...r.players.values()].filter((p) => !p.bot).length;
  return count;
};

// CubeShot-compatible matchmaker endpoints
app.get('/list', (req, res) => {
  const hostHeader = req.headers.host || `127.0.0.1:${PORT}`;
  const list = listPublicRooms().map((r) => ({
    host: hostHeader,
    id: r.id,
    mapIndex: r.mapIndex,
    maxPlayers: r.maxPlayers,
    modeIndex: r.modeIndex,
    players: r.players,
    region: r.region,
    map: r.map,
    mode: r.mode,
  }));
  res.json(list);
});

app.get('/getServer', (req, res) => {
  const hostHeader = req.headers.host || `127.0.0.1:${PORT}`;
  const hostOnly = hostHeader.split(':')[0];
  const reqId = typeof req.query.id === 'string' ? req.query.id.trim().toUpperCase() : '';
  const reqRegion = typeof req.query.region === 'string' ? req.query.region.trim().toUpperCase() : '';
  const reqMode = typeof req.query.mode === 'string' ? req.query.mode.trim().toLowerCase() : '';
  const reqMap = typeof req.query.map === 'string' ? req.query.map.trim().toLowerCase() : '';

  let room = reqId ? rooms.get(reqId) : null;
  if (reqId && !room) return res.status(404).json({ error: 'Room not found.' });
  if (!room) {
    room = findMatchmakingRoom({
      mode: reqMode || undefined,
      map: reqMap || undefined,
      region: reqRegion || undefined,
    });
  }
  const s = roomSummary(room);
  res.json({
    host: hostOnly,
    port: PORT,
    region: s.region,
    players: s.players,
    maxPlayers: s.maxPlayers,
    id: s.id,
    mapIndex: s.mapIndex,
    modeIndex: s.modeIndex,
    map: s.map,
    mode: s.mode,
  });
});

app.get('/ping', (req, res) => {
  const region = typeof req.query.region === 'string' ? req.query.region.toUpperCase() : 'EU';
  res.json({ time: Date.now(), region });
});

app.get('/streams', (_req, res) => {
  res.json([]);
});

// REST API
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, players: totalPlayersOnline(), rooms: rooms.size, uptime: Math.round(process.uptime()) });
});

app.get('/api/config', (_req, res) => {
  res.json({
    maps: MAPS.map((m) => ({ id: m.id, name: m.name, biome: m.biome, index: m.index })),
    modes: MODES,
    regions: REGIONS,
    classes: CLASSES.map((c) => ({
      id: c.id,
      index: c.index,
      name: c.name,
      icon: c.icon,
      health: c.health,
      speed: c.speed,
      loadout: c.loadout,
      weapons: c.loadout.map((idx) => WEAPONS[idx].name),
      colors: c.colors,
    })),
    weapons: WEAPONS,
    settings: DEFAULT_SETTINGS,
  });
});

app.post('/api/auth/guest', requireBody, (req, res) => {
  try {
    res.json(store.guest(req.body.name));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/auth/register', requireBody, (req, res) => {
  try {
    const existing = store.authenticate(bearerToken(req));
    res.json(store.register(req.body.username, req.body.password, existing));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.post('/api/auth/login', requireBody, (req, res) => {
  try {
    res.json(store.login(req.body.username, req.body.password));
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
});

app.post('/api/auth/logout', (req, res) => {
  store.logout(bearerToken(req));
  res.json({ ok: true });
});

app.get('/api/profile', auth, (req, res) => {
  res.json(store.publicProfile(req.profile));
});

app.patch('/api/profile', auth, requireBody, (req, res) => {
  res.json(store.rename(req.profile, req.body.name));
});

app.get('/api/leaderboard', (_req, res) => {
  res.json(store.leaderboard());
});

app.get('/api/rooms', (_req, res) => {
  res.json(listPublicRooms());
});

app.post('/api/matchmake', requireBody, (req, res) => {
  const room = findMatchmakingRoom({
    mode: req.body.mode,
    map: req.body.map,
    region: req.body.region,
  });
  res.json(roomSummary(room));
});

app.post('/api/rooms', requireBody, (req, res) => {
  const room = createRoom({
    name: req.body.name,
    mode: req.body.mode,
    map: req.body.map,
    region: req.body.region,
    bots: req.body.bots === true,
    privateRoom: !!req.body.private,
  });
  res.status(201).json(roomSummary(room));
});

app.get('/api/rooms/:code', (req, res) => {
  const room = rooms.get(String(req.params.code || '').toUpperCase());
  if (!room) return res.status(404).json({ error: 'Room not found.' });
  res.json(roomSummary(room));
});

registerHttpTransport(app, connectSocket);

// Static frontend + runtime dev bundler
const publicDir = path.resolve('public');
const distDir = path.resolve('dist');
const staticRoot = production && fs.existsSync(distDir) ? distDir : publicDir;

if (!production) {
  const esbuild = await import('esbuild');
  const ctx = await esbuild.context({
    entryPoints: ['src/main.js'],
    bundle: true,
    format: 'esm',
    outdir: path.join(staticRoot, '_dev'),
    external: ['/assets/*', '/textures/*', '/models/*', '/sound/*', '/img/*'],
  });
  await ctx.rebuild();
  app.use('/src', express.static('src'));
  app.use('/shared', express.static('shared'));
}

app.use(express.static(staticRoot));
app.get('/{*splat}', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path === '/ws' || req.path.includes('.')) return next();
  res.sendFile(path.join(staticRoot, 'index.html'));
});

const server = http.createServer(app);
const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', connectSocket);

function connectSocket(ws) {
  let currentRoom = null;
  let currentPlayer = null;
  ws.on('message', (raw) => {
    let msg;
    try {
      msg = JSON.parse(raw.toString());
    } catch {
      return;
    }
    if (!msg || typeof msg !== 'object' || Array.isArray(msg)) return;
    if (msg.type === 'join') {
      try {

        const profile = msg.token ? store.authenticate(msg.token) : null;
        if (msg.name && profile) store.rename(profile, msg.name);
        const guestFallback = !profile ? store.authenticate(store.guest(msg.name || 'Guest').token) : profile;
        const requestedId = String(msg.room || '').trim().toUpperCase();
        const room = requestedId
          ? rooms.get(requestedId)
          : findMatchmakingRoom({ mode: msg.mode, map: msg.map, region: msg.region });
        if (!room) throw new Error('Room not found.');
        const player = joinRoom(room, ws, guestFallback, msg.classId || 'soldier');
        if (currentPlayer?.ws === ws && currentPlayer !== player) leaveRoom(currentRoom, currentPlayer.id);
        currentRoom = room;
        currentPlayer = player;
      } catch (err) {
        ws.send(JSON.stringify({ type: 'error', error: err.message }));
      }
      return;
    }
    if (msg.type === 'leave') {
      if (currentRoom && currentPlayer?.ws === ws) {
        leaveRoom(currentRoom, currentPlayer.id);
        currentRoom = null;
        currentPlayer = null;
      }
      return;
    }
    if (currentRoom && currentPlayer?.ws === ws) {
      handleMessage(currentRoom, currentPlayer, msg);
    }
  });
  ws.on('close', () => {
    if (currentRoom && currentPlayer?.ws === ws) {
      leaveRoom(currentRoom, currentPlayer.id);
      currentRoom = null;
      currentPlayer = null;
    }
  });
}

server.listen(PORT, '0.0.0.0', () => {
  console.log(`CubeShot server listening on http://localhost:${PORT}`);
});
