import { randomBytes } from 'node:crypto';
import {
  CONSTANTS,
  MAPS,
  MODES,
  CLASSES,
  WEAPONS,
  getMap,
  getClass,
  getWeapon,
  getWeaponByIndex,
  movePlayer,
  wallDistance,
  hitScanPlayer,
  directionFromAngles,
  eyeHeight,
  findPath,
  clamp,
  wrapAngle,
  angleDiff,
} from '../shared/game.js';
import * as store from './store.js';

export const rooms = new Map();

const BOT_NAMES = ['Ghost', 'Viper', 'Frost', 'Shadow', 'Blaze', 'Razor', 'Titan', 'Echo'];

const roomCode = () => randomBytes(3).toString('hex').toUpperCase();
const send = (ws, msg) => {
  if (ws && ws.readyState === 1 && ws.bufferedAmount < 65536) ws.send(JSON.stringify(msg));
};

export function broadcast(room, msg, exceptId = null) {
  const payload = JSON.stringify(msg);
  for (const p of room.players.values()) {
    if (!p.bot && p.id !== exceptId && p.ws?.readyState === 1 && p.ws.bufferedAmount < 65536) {
      p.ws.send(payload);
    }
  }
}

export function roomSummary(room) {
  return {
    id: room.id,
    name: room.name,
    mode: room.mode,
    modeIndex: MODES.findIndex((m) => m.id === room.mode),
    modeName: MODES.find((m) => m.id === room.mode)?.name || 'Free for All',
    map: room.map.id,
    mapIndex: room.map.index,
    mapName: room.map.name,
    region: room.region,
    host: room.host,
    private: room.private,
    bots: room.botsEnabled,
    players: room.players.size,
    humans: [...room.players.values()].filter((p) => !p.bot).length,
    maxPlayers: room.maxPlayers,
    scores: room.scores,
    endsIn: room.players.size ? Math.max(0, room.ends - Date.now()) : CONSTANTS.gameTime,
  };
}

function pickTeam(room) {
  if (room.mode !== 'tdm') return null;
  let red = 0;
  let blue = 0;
  for (const p of room.players.values()) {
    if (p.team === 0) red++;
    else if (p.team === 1) blue++;
  }
  return red <= blue ? 0 : 1;
}

function pickSpawn(room, team) {
  const spawns = room.map.spawns;
  const enemies = [...room.players.values()].filter(
    (p) => p.alive && (room.mode !== 'tdm' || p.team !== team),
  );
  let best = spawns[0];
  let bestDist = -1;
  for (const sp of spawns) {
    let nearest = Infinity;
    for (const e of enemies) {
      const d = Math.hypot(sp[0] - e.x, sp[1] - e.y, sp[2] - e.z);
      if (d < nearest) nearest = d;
    }
    const jitter = Math.random() * 8;
    if (nearest + jitter > bestDist) {
      bestDist = nearest + jitter;
      best = sp;
    }
  }
  return best;
}

export function resetPlayerForClass(p, classIdOrIdx) {
  const cls = getClass(classIdOrIdx);
  p.classId = cls.id;
  p.classIndex = cls.index;
  p.nextClass = cls.id;
  p.weaponSlot = 1;
  p.ammos = cls.loadout.map((wIdx) => getWeaponByIndex(wIdx).ammo);
  p.reloads = cls.loadout.map(() => 0);
  p.ammo = p.ammos[0];
  p.maxHealth = cls.health;
  p.health = cls.health;
  p.reloadingUntil = 0;
  p.aimVal = 1;
  p.crouchVal = 0;
  p.height = CONSTANTS.playerHeight;
  p.spread = getWeaponByIndex(cls.loadout[0]).spread;
  p.spreadPlus = 0;
  p.recoilPitchOffset = 0;
  p.recoilVel = 0;
}

function spawnPlayer(room, p) {
  if (p.nextClass && p.nextClass !== p.classId) {
    resetPlayerForClass(p, p.nextClass);
  } else {
    const cls = getClass(p.classId);
    p.ammos = cls.loadout.map((wIdx) => getWeaponByIndex(wIdx).ammo);
    p.ammo = p.ammos[(p.weaponSlot || 1) - 1] ?? p.ammos[0];
    p.maxHealth = cls.health;
    p.health = cls.health;
    p.reloadingUntil = 0;
    p.crouchVal = 0;
    p.aimVal = 1;
    p.height = CONSTANTS.playerHeight;
  }
  const sp = pickSpawn(room, p.team);
  p.x = sp[0];
  p.y = sp[1];
  p.z = sp[2];
  p.vx = 0;
  p.vy = 0;
  p.vz = 0;
  // Forward is (-sin(yaw), -cos(yaw)); face inward toward map center (0, 0)
  p.yaw = Math.atan2(sp[0], sp[2]);
  p.pitch = 0;
  p.grounded = true;
  p.onLadder = false;
  p.alive = true;
  p.respawnAt = 0;
  p.input = { x: 0, z: 0, yaw: p.yaw, pitch: p.pitch, jump: false, crouch: false, aim: false };
  p.hitTimer = 0;
  p.regenTickAt = Date.now() + 500;
  p.spawnShield = Date.now() + 1800;
}

function balanceBots(room) {
  if (!room.botsEnabled || room.ended) return;
  const humans = [...room.players.values()].filter((p) => !p.bot);
  const targetTotal = humans.length === 0 ? 0 : Math.min(room.maxPlayers, 6);
  const current = [...room.players.values()];
  const bots = current.filter((p) => p.bot);

  if (current.length < targetTotal) {
    const needed = targetTotal - current.length;
    for (let i = 0; i < needed; i++) {
      const botId = `bot_${room.nextSid++}`;
      const cls = CLASSES[Math.floor(Math.random() * CLASSES.length)];
      const bot = {
        id: botId,
        sid: room.nextSid,
        name: BOT_NAMES[(room.nextSid + i) % BOT_NAMES.length],
        bot: true,
        team: pickTeam(room),
        score: 0,
        kills: 0,
        deaths: 0,
        streak: 0,
        highest: 0,
        lastKill: 0,
        lastShot: 0,
        seq: 0,
        input: { x: 0, z: 0, yaw: 0, pitch: 0, jump: false, crouch: false, aim: false },
        aiNextPathAt: 0,
        aiPath: [],
        aiStrafeDir: Math.random() < 0.5 ? -1 : 1,
        aiFlipAt: Date.now() + 1500,
      };
      resetPlayerForClass(bot, cls.id);
      spawnPlayer(room, bot);
      room.players.set(botId, bot);
    }
  } else if (current.length > targetTotal && bots.length > 0) {
    let toRemove = current.length - targetTotal;
    for (const bot of bots) {
      if (toRemove <= 0) break;
      room.players.delete(bot.id);
      toRemove--;
    }
  }

  // Rebalance teams in TDM
  if (room.mode === 'tdm') {
    const team0 = [...room.players.values()].filter((p) => p.team === 0);
    const team1 = [...room.players.values()].filter((p) => p.team === 1);
    while (Math.abs(team0.length - team1.length) > 1) {
      const larger = team0.length > team1.length ? team0 : team1;
      const targetTeam = team0.length > team1.length ? 1 : 0;
      const movable = larger.find((p) => p.bot) || larger[larger.length - 1];
      if (!movable) break;
      larger.splice(larger.indexOf(movable), 1);
      movable.team = targetTeam;
      (targetTeam === 0 ? team0 : team1).push(movable);
    }
  }
}

export function createRoom({
  id,
  name,
  mode = 'ffa',
  map = 'cubetown',
  region = 'EU',
  host = '127.0.0.1',
  bots = false,
  privateRoom = false,
  persistent = false,
} = {}) {
  const modeObj = MODES.find((m) => m.id === mode || m.alias === mode) || MODES[0];
  const mapObj = getMap(map);
  const code = (id || roomCode()).toUpperCase();
  const room = {
    id: code,
    name: store.cleanName(name) || `${mapObj.name} #${code.slice(0, 3)}`,
    mode: modeObj.id,
    map: mapObj,
    region: region === 'NA' ? 'NA' : 'EU',
    host,
    private: !!privateRoom,
    persistent: !!persistent,
    botsEnabled: bots === true,
    maxPlayers: CONSTANTS.maxPlayers,
    players: new Map(),
    scores: [0, 0],
    firstBloodDone: false,
    nextSid: 1,
    ends: Date.now() + CONSTANTS.gameTime,
    ended: false,
    restartAt: 0,
    lastTick: Date.now(),
    emptySince: Date.now(),
    timer: null,
  };
  room.timer = setInterval(() => tickRoom(room), 1000 / 30);
  room.timer.unref?.();
  rooms.set(room.id, room);
  return room;
}

export function listPublicRooms() {
  return [...rooms.values()].filter((r) => !r.private).map(roomSummary);
}

export function findMatchmakingRoom({ mode = 'ffa', map, region } = {}) {
  const candidates = [...rooms.values()].filter(
    (r) =>
      !r.private && !r.botsEnabled &&
      !r.ended &&
      r.players.size < r.maxPlayers &&
      (!mode || r.mode === mode) &&
      (!map || r.map.id === map) &&
      (!region || r.region === region),
  );
  candidates.sort((a, b) => {
    const ah = [...a.players.values()].filter((p) => !p.bot).length;
    const bh = [...b.players.values()].filter((p) => !p.bot).length;
    return bh - ah || a.players.size - b.players.size;
  });
  return candidates[0] || createRoom({ mode, map: map || MAPS[0].id, region: region || 'EU' });
}

export function joinRoom(room, ws, profile, classId = 'soldier') {
  if (!room.players.size) {
    room.ends = Date.now() + CONSTANTS.gameTime;
    room.lastTick = Date.now();
    room.ended = false;
    room.firstBloodDone = false;
    room.scores = [0, 0];
  }
  if (room.ended) throw new Error('The next round is starting soon. Try again in a moment.');
  const existing = profile && room.players.get(profile.id);
  if (existing) {
    const previousSocket = existing.ws;
    existing.ws = ws;
    // Transfer ownership before closing a synchronous HTTP connection, so its
    // close handler cannot remove the player now owned by the new connection.
    if (previousSocket !== ws) previousSocket?.close();
    sendWelcome(room, existing);
    return existing;
  }
  if (room.players.size >= room.maxPlayers) {
    const bot = [...room.players.values()].find((p) => p.bot);
    if (bot) room.players.delete(bot.id);
    else throw new Error('This room is full.');
  }
  const sid = room.nextSid++;
  const id = profile?.id || `guest_${sid}_${randomBytes(3).toString('hex')}`;
  const player = {
    id,
    sid,
    name: store.cleanName(profile?.name) || `Guest_${sid}`,
    profile: profile || null,
    ws,
    bot: false,
    team: pickTeam(room),
    score: 0,
    kills: 0,
    deaths: 0,
    streak: 0,
    highest: 0,
    lastKill: 0,
    lastShot: 0,
    lastChatAt: 0,
    seq: 0,
    input: { x: 0, z: 0, yaw: 0, pitch: 0, jump: false, crouch: false, aim: false },
  };
  resetPlayerForClass(player, classId);
  spawnPlayer(room, player);
  room.players.set(player.id, player);
  balanceBots(room);

  sendWelcome(room, player);
  return player;
}

function sendWelcome(room, player) {
  send(player.ws, {
    type: 'welcome',
    id: player.id,
    sid: player.sid,
    team: player.team,
    room: roomSummary(room),
    map: room.map.id,
    mode: room.mode,
    player: serializePlayer(player, true),
    players: [...room.players.values()].map((p) => serializePlayer(p, p.id === player.id)),
  });
}

export function leaveRoom(room, playerId) {
  const p = room.players.get(playerId);
  if (!p) return;
  room.players.delete(playerId);
  balanceBots(room);
  const humans = [...room.players.values()].filter((x) => !x.bot).length;
  if (humans === 0) {
    for (const [id, pl] of room.players) if (pl.bot) room.players.delete(id);
    room.emptySince = Date.now();
  }
}

function serializePlayer(p, isSelf = false) {
  const base = {
    id: p.id,
    sid: p.sid,
    name: p.name,
    team: p.team,
    bot: !!p.bot,
    classId: p.classId,
    classIndex: p.classIndex,
    nextClass: p.nextClass,
    weaponSlot: p.weaponSlot,
    x: Number(p.x.toFixed(2)),
    y: Number(p.y.toFixed(2)),
    z: Number(p.z.toFixed(2)),
    yaw: Number(p.yaw.toFixed(3)),
    pitch: Number(p.pitch.toFixed(3)),
    crouchVal: Number((p.crouchVal || 0).toFixed(2)),
    aimVal: Number((p.aimVal ?? 1).toFixed(2)),
    alive: p.alive,
    health: Math.round(p.health),
    maxHealth: p.maxHealth,
    score: p.score,
    kills: p.kills,
    deaths: p.deaths,
    highest: p.highest,
  };
  if (isSelf) {
    base.ammo = p.ammo;
    base.ammos = p.ammos;
    base.reloadingUntil = p.reloadingUntil;
    base.seq = p.seq;
    base.vx = p.vx || 0;
    base.vy = p.vy || 0;
    base.vz = p.vz || 0;
    base.grounded = !!p.grounded;
    base.didJump = !!p.didJump;
    base.onLadder = !!p.onLadder;
    base.respawnAt = p.respawnAt;
    base.respawnIn = p.alive ? 0 : Math.max(0, p.respawnAt - Date.now());
  }
  return base;
}

function finishRound(room) {
  if (room.ended) return;
  room.ended = true;
  room.restartAt = Date.now() + CONSTANTS.endTimer;
  const sorted = [...room.players.values()].sort((a, b) => b.score - a.score || b.kills - a.kills);
  let winningTeam = null;
  if (room.mode === 'tdm') {
    winningTeam = room.scores[0] >= room.scores[1] ? 0 : 1;
  }
  const winnerId = room.mode === 'tdm' ? null : sorted[0]?.id || null;

  for (const p of room.players.values()) {
    const won = room.mode === 'tdm' ? p.team === winningTeam : p.id === winnerId;
    if (p.profile && !p.bot) {
      store.record(p.profile, { matches: 1, wins: won ? 1 : 0 });
    }
    if (!p.bot && p.ws) {
      send(p.ws, {
        type: 'roundEnd',
        mode: room.mode,
        winningTeam,
        winnerId,
        won,
        scores: room.scores,
        restartIn: CONSTANTS.endTimer,
        standings: sorted.map((s) => ({
          id: s.id,
          sid: s.sid,
          name: s.name,
          team: s.team,
          classIndex: s.classIndex,
          classId: s.classId,
          score: s.score,
          kills: s.kills,
          deaths: s.deaths,
          bot: !!s.bot,
        })),
      });
    }
  }
  store.save();
}

function handleShoot(room, p, msg = {}) {
  if (!p.alive || room.ended) return;
  const now = Date.now();
  const wpn = getWeapon(p);
  const slotIdx = clamp((p.weaponSlot || 1) - 1, 0, p.ammos.length - 1);

  if (p.reloadingUntil && now >= p.reloadingUntil) {
    p.ammos[slotIdx] = wpn.ammo;
    p.ammo = wpn.ammo;
    p.reloadingUntil = 0;
  }
  if (p.reloadingUntil && now < p.reloadingUntil) return;
  if (p.lastShot && now - p.lastShot < wpn.rate - 20) return;

  if (p.ammos[slotIdx] <= 0) {
    startReload(room, p);
    return;
  }

  p.lastShot = now;
  p.ammos[slotIdx] -= 1;
  p.ammo = p.ammos[slotIdx];
  p.spawnShield = 0;
  if (p.profile && !p.bot) store.record(p.profile, { shots: 1 });

  const origin = { x: p.x, y: p.y + eyeHeight(p), z: p.z };
  const baseYaw = Number.isFinite(msg.yaw) ? wrapAngle(msg.yaw) : p.yaw;
  const basePitch = Number.isFinite(msg.pitch) ? clamp(msg.pitch, -1.56, 1.56) : p.pitch;
  const spreadRad = CONSTANTS.spreadAdj * ((p.spread || 0) + (wpn.shotgunSpread || 0));
  const pellets = wpn.pellets || 1;
  const hitSummary = new Map();
  let lastImpact = null;
  const surfaceHits = [];

  for (let i = 0; i < pellets; i++) {
    const syaw = baseYaw + (Math.random() * 2 - 1) * spreadRad;
    const spitch = clamp(basePitch + (Math.random() * 2 - 1) * spreadRad, -1.56, 1.56);
    const dir = directionFromAngles(syaw, spitch);
    const wallDist = wallDistance(room.map, origin, dir, wpn.range);
    let closestTarget = null;
    let closestHit = null;
    let bestDist = wallDist;

    for (const other of room.players.values()) {
      if (!other.alive || other.id === p.id) continue;
      if (room.mode === 'tdm' && other.team === p.team) continue;
      if (other.spawnShield && other.spawnShield > now) continue;
      const hit = hitScanPlayer(origin, dir, bestDist, other);
      if (hit && hit.distance < bestDist) {
        bestDist = hit.distance;
        closestTarget = other;
        closestHit = hit;
      }
    }

    lastImpact = {
      x: Number((origin.x + dir.x * bestDist).toFixed(2)),
      y: Number((origin.y + dir.y * bestDist).toFixed(2)),
      z: Number((origin.z + dir.z * bestDist).toFixed(2)),
    };

    if (!closestTarget && wallDist < wpn.range) surfaceHits.push(lastImpact);

    if (closestTarget && closestHit) {
      const drop = wpn.dmgDrop ? Math.floor((closestHit.distance / wpn.range) * wpn.dmgDrop * 12) : 0;
      const baseDmg = Math.max(4, wpn.dmg - drop);
      const dmg = Math.round(closestHit.headshot ? baseDmg * 1.5 : baseDmg);
      const prev = hitSummary.get(closestTarget.id) || { target: closestTarget, dmg: 0, headshot: false, dist: closestHit.distance, hitY: closestHit.hitY };
      prev.dmg += dmg;
      prev.headshot = prev.headshot || closestHit.headshot;
      hitSummary.set(closestTarget.id, prev);
    }
  }

  broadcast(
    room,
    {
      type: 'shot',
      playerId: p.id,
      sid: p.sid,
      weaponIndex: wpn.index,
      origin: { x: Number(origin.x.toFixed(2)), y: Number(origin.y.toFixed(2)), z: Number(origin.z.toFixed(2)) },
      impact: lastImpact,
      surfaceHits,
    },
    p.bot ? null : null,
  );

  for (const { target, dmg, headshot, dist } of hitSummary.values()) {
    if (!target.alive) continue;
    target.health = Math.max(0, target.health - dmg);
    target.hitTimer = CONSTANTS.regenDelay;
    if (p.profile && !p.bot) store.record(p.profile, { hits: 1 });
    const killed = target.health <= 0;

    if (!p.bot && p.ws) {
      send(p.ws, {
        type: 'hit',
        targetId: target.id,
        targetSid: target.sid,
        damage: dmg,
        headshot,
        killed,
        x: target.x,
        y: target.y + eyeHeight(target),
        z: target.z,
      });
    }
    if (!target.bot && target.ws) {
      send(target.ws, {
        type: 'damaged',
        health: target.health,
        fromX: Math.round(p.x),
        fromZ: Math.round(p.z),
      });
    }

    if (killed) {
      target.alive = false;
      target.health = 0;
      target.deaths += 1;
      target.streak = 0;
      target.respawnAt = now + CONSTANTS.deathDelay;
      if (target.profile && !target.bot) store.record(target.profile, { deaths: 1 });

      p.kills += 1;
      if (now - p.lastKill <= 4500) p.streak += 1;
      else p.streak = 1;
      p.lastKill = now;

      const rewards = [];
      let totalScore = 100;
      rewards.push({ label: 'Elimination', score: 100 });
      if (headshot) { totalScore += 50; rewards.push({ label: 'Headshot', score: 50 }); }
      if (dist > 160) { totalScore += 25; rewards.push({ label: 'Longshot', score: 25 }); }
      if (!room.firstBloodDone) { room.firstBloodDone = true; totalScore += 50; rewards.push({ label: 'First Blood', score: 50 }); }
      if (p.streak === 2) { totalScore += 50; rewards.push({ label: 'Double Kill', score: 50 }); }
      else if (p.streak >= 3) { totalScore += 100; rewards.push({ label: `${p.streak}x Multi Kill`, score: 100 }); }

      p.score += totalScore;
      if (p.score > p.highest) p.highest = p.score;
      if (p.profile && !p.bot) store.record(p.profile, { kills: 1, xp: totalScore });

      if (room.mode === 'tdm' && (p.team === 0 || p.team === 1)) {
        room.scores[p.team] += 1;
      }

      if (!p.bot && p.ws) {
        send(p.ws, { type: 'reward', total: totalScore, items: rewards });
      }
      broadcast(room, {
        type: 'kill',
        killer: p.name,
        killerId: p.id,
        killerTeam: p.team,
        victim: target.name,
        victimId: target.id,
        victimTeam: target.team,
        weaponIndex: wpn.index,
        weaponName: wpn.name,
        headshot,
        streak: p.streak,
      });

      const modeCfg = MODES.find((m) => m.id === room.mode);
      if (room.mode === 'tdm' && modeCfg?.scoreLimit && room.scores[p.team] >= modeCfg.scoreLimit) {
        finishRound(room);
      }
    }
  }
}

function startReload(room, p) {
  if (!p.alive || p.reloadingUntil) return;
  const wpn = getWeapon(p);
  const slotIdx = clamp((p.weaponSlot || 1) - 1, 0, p.ammos.length - 1);
  if (p.ammos[slotIdx] >= wpn.ammo) return;
  p.reloadingUntil = Date.now() + wpn.reload;
}

export function handleMessage(room, p, msg) {
  if (!msg || typeof msg !== 'object') return;
  if (msg.type === 'respawn') {
    if (p.bot || p.alive || !p.respawnAt) return;
    if (room.ended || Date.now() < p.respawnAt) {
      send(p.ws, { type: 'error', error: room.ended ? 'The next round is starting soon' : 'Respawn cooldown is still active' });
      return;
    }
    if (msg.classId) p.nextClass = getClass(msg.classId).id;
    spawnPlayer(room, p);
    return;
  }
  if (msg.type === 'input') {
    const seq = Number(msg.seq) || 0;
    if (seq < p.seq) return;
    p.seq = seq;
    if (msg.input && typeof msg.input === 'object') {
      p.input = {
        x: clamp(Number(msg.input.x) || 0, -1, 1),
        z: clamp(Number(msg.input.z) || 0, -1, 1),
        yaw: Number.isFinite(msg.input.yaw) ? wrapAngle(msg.input.yaw) : p.yaw,
        pitch: Number.isFinite(msg.input.pitch) ? clamp(msg.input.pitch, -1.56, 1.56) : p.pitch,
        jump: !!msg.input.jump,
        crouch: !!msg.input.crouch,
        aim: !!msg.input.aim,
      };
      if (Number.isFinite(p.input.yaw)) p.yaw = p.input.yaw;
      if (Number.isFinite(p.input.pitch)) p.pitch = p.input.pitch;
    }
    return;
  }
  if (msg.type === 'shoot') {
    handleShoot(room, p, msg);
    return;
  }
  if (msg.type === 'reload') {
    startReload(room, p);
    return;
  }
  if (msg.type === 'weapon') {
    const cls = getClass(p.classId);
    const slot = clamp(Number(msg.slot) || 1, 1, cls.loadout.length);
    if (slot !== p.weaponSlot) {
      p.weaponSlot = slot;
      p.reloadingUntil = 0;
      p.aimVal = 1;
      p.ammo = p.ammos[slot - 1] ?? 0;
    }
    return;
  }
  if (msg.type === 'class') {
    const cls = getClass(msg.classId ?? msg.classIndex);
    p.nextClass = cls.id;
    return;
  }
  if (msg.type === 'chat') {
    const now = Date.now();
    if (now - (p.lastChatAt || 0) < CONSTANTS.chatInterval) return;
    const text = String(msg.text || '').trim().slice(0, CONSTANTS.chatMaxLength);
    if (!text) return;
    p.lastChatAt = now;
    broadcast(room, { type: 'chat', name: p.name, team: p.team, text });
    return;
  }
  if (msg.type === 'ping') {
    send(p.ws, { type: 'pong', at: msg.at });
  }
}

function stepBot(room, bot, dtSec, now) {
  if (!bot.alive) return;
  let target = null;
  let bestDist = Infinity;
  for (const other of room.players.values()) {
    if (!other.alive || other.id === bot.id) continue;
    if (room.mode === 'tdm' && other.team === bot.team) continue;
    const d = Math.hypot(other.x - bot.x, other.z - bot.z);
    if (d < bestDist) {
      bestDist = d;
      target = other;
    }
  }
  if (!target) {
    bot.input = { x: 0, z: 0.4, yaw: bot.yaw + 0.02, pitch: 0, jump: false, crouch: false, aim: false };
    return;
  }

  if (now > bot.aiFlipAt) {
    bot.aiStrafeDir = Math.random() < 0.5 ? -1 : 1;
    bot.aiFlipAt = now + 1200 + Math.random() * 1400;
  }

  const eye = { x: bot.x, y: bot.y + eyeHeight(bot), z: bot.z };
  const dx = target.x - eye.x;
  const dy = target.y + eyeHeight(target) - eye.y;
  const dz = target.z - eye.z;
  const dist3d = Math.hypot(dx, dy, dz) || 1;
  const dirToEnemy = { x: dx / dist3d, y: dy / dist3d, z: dz / dist3d };
  const blockedByWall = wallDistance(room.map, eye, dirToEnemy, dist3d) < dist3d - 2;

  let moveTarget = { x: target.x, z: target.z };
  if (blockedByWall || dist3d > 60) {
    if (now > bot.aiNextPathAt || !bot.aiPath.length) {
      bot.aiPath = findPath(room.map, bot, target);
      bot.aiNextPathAt = now + 700;
    }
    while (bot.aiPath.length > 1 && Math.hypot(bot.aiPath[0].x - bot.x, bot.aiPath[0].z - bot.z) < 14) {
      bot.aiPath.shift();
    }
    if (bot.aiPath.length) moveTarget = bot.aiPath[0];
  }

  const desiredYaw = Math.atan2(-(target.x - bot.x), -(target.z - bot.z));
  const moveYaw = Math.atan2(-(moveTarget.x - bot.x), -(moveTarget.z - bot.z));
  const aimYaw = blockedByWall ? moveYaw : desiredYaw;
  const yawDelta = angleDiff(bot.yaw, aimYaw);
  bot.yaw = wrapAngle(bot.yaw + clamp(yawDelta, -4 * dtSec, 4 * dtSec));
  const desiredPitch = blockedByWall ? 0 : clamp(Math.asin(clamp(dy / dist3d, -0.95, 0.95)), -1.2, 1.2);
  bot.pitch += clamp(desiredPitch - bot.pitch, -3 * dtSec, 3 * dtSec);

  // Convert desired world move direction into local WASD axes
  const wx = moveTarget.x - bot.x;
  const wz = moveTarget.z - bot.z;
  const wd = Math.hypot(wx, wz) || 1;
  const ux = wx / wd;
  const uz = wz / wd;
  // forward = (-sin(yaw), -cos(yaw)), right = (cos(yaw), -sin(yaw))
  let localZ = ux * -Math.sin(bot.yaw) + uz * -Math.cos(bot.yaw);
  let localX = ux * Math.cos(bot.yaw) + uz * -Math.sin(bot.yaw);

  if (!blockedByWall && dist3d < 45) {
    localZ = dist3d < 22 ? -0.4 : 0.1;
    localX = bot.aiStrafeDir * 0.85;
  }

  bot.input = {
    x: clamp(localX, -1, 1),
    z: clamp(localZ, -1, 1),
    yaw: bot.yaw,
    pitch: bot.pitch,
    jump: Math.random() < 0.015,
    crouch: false,
    aim: !blockedByWall && dist3d > 50,
  };

  if (!blockedByWall && Math.abs(yawDelta) < 0.25 && dist3d < 260) {
    handleShoot(room, bot, {
      yaw: bot.yaw + (Math.random() - 0.5) * 0.06,
      pitch: bot.pitch + (Math.random() - 0.5) * 0.04,
    });
  }
}

export function tickRoom(room) {
  const now = Date.now();
  if (!room.players.size) {
    if (!room.persistent && now - room.emptySince >= 10 * 60 * 1000) {
      clearInterval(room.timer);
      rooms.delete(room.id);
    }
    return;
  }
  const dtSec = clamp((now - room.lastTick) / 1000, 0.001, 0.1);
  room.lastTick = now;

  if (room.ended) {
    if (now >= room.restartAt) {
      const nextIdx = (room.map.index + 1) % MAPS.length;
      room.map = MAPS[nextIdx];
      room.scores = [0, 0];
      room.firstBloodDone = false;
      room.ended = false;
      room.ends = now + CONSTANTS.gameTime;
      for (const p of room.players.values()) {
        p.score = 0;
        p.kills = 0;
        p.deaths = 0;
        p.streak = 0;
        // Players waiting in the lobby still need to click to enter the next round.
        if (p.bot || p.alive) spawnPlayer(room, p);
      }
      balanceBots(room);
      broadcast(room, { type: 'roundStart', room: roomSummary(room), map: room.map.id });
    }
    return;
  }

  const humans = [...room.players.values()].filter((p) => !p.bot).length;
  if (humans > 0 && now >= room.ends) {
    finishRound(room);
    return;
  }

  for (const p of room.players.values()) {
    if (!p.alive) {
      if (p.bot && p.respawnAt && now >= p.respawnAt) spawnPlayer(room, p);
      continue;
    }

    if (p.reloadingUntil && now >= p.reloadingUntil) {
      const wpn = getWeapon(p);
      const slotIdx = clamp((p.weaponSlot || 1) - 1, 0, p.ammos.length - 1);
      p.ammos[slotIdx] = wpn.ammo;
      p.ammo = wpn.ammo;
      p.reloadingUntil = 0;
    }

    if (p.hitTimer > 0) p.hitTimer = Math.max(0, p.hitTimer - dtSec * 1000);
    if (p.health < p.maxHealth && p.hitTimer <= 0 && now >= (p.regenTickAt || 0)) {
      p.regenTickAt = now + 500;
      p.health = Math.min(p.maxHealth, p.health + CONSTANTS.regenVal);
    }

    if (p.bot) stepBot(room, p, dtSec, now);
    movePlayer(p, p.input, dtSec, room.map);
  }

  if (humans > 0) {
    const publicPlayers = [...room.players.values()].map((p) => serializePlayer(p, false));
    for (const p of room.players.values()) {
      if (!p.bot && p.ws) {
        send(p.ws, {
          type: 'state',
          at: now,
          endsIn: Math.max(0, room.ends - now),
          scores: room.scores,
          self: serializePlayer(p, true),
          players: publicPlayers,
        });
      }
    }
  }
}
