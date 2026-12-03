import { BIOMES, MAPS as RAW_MAPS } from './maps.js';

export { BIOMES };

export const CONSTANTS = Object.freeze({
  maxPlayers: 8,
  gameTime: 300000,
  endTimer: 20000,
  playerHeight: 11,
  chestWidth: 2.6,
  chestScale: 1.3,
  armScale: 1.3,
  legScale: 1.3,
  headScale: 2,
  playerScale: 2.55,
  cameraHeight: 1.5,
  crateScale: 6,
  stackScale: 6,
  barrelScale: 4,
  vehicleScale: 20,
  ladderWidth: 3.2,
  ladderSpeed: 0.035,
  ladderDecel: 0.97,
  groundDecel: 0.99,
  airDecel: 0.9995,
  playerSpeed: 0.00042,
  airSpeed: 0.000045,
  gravity: 0.00015,
  jumpVel: 0.072,
  jumpPush: 0.1,
  climbHeight: 1.5,
  crouchDst: 2.5,
  crouchSlow: 0.4,
  crouchSpeed: 0.007,
  crouchJump: 0.25,
  crouchSpread: 0.4,
  aimSlow: 0.55,
  aimSpeed: 120,
  fov: 70,
  viewDist: 2000,
  worldUV: 60,
  regenDelay: 5000,
  regenVal: 10,
  deathDelay: 2800,
  maxNameLength: 14,
  chatMaxLength: 70,
  chatInterval: 800,
  spreadMove: 5,
  spreadFall: 15,
  spreadRecover: 0.985,
  spreadAdj: 0.00063,
  spreadMlt: 200,
  tracerMinDst: 60,
  tracerMaxDst: 400,
  tracerSpeed: 1.7,
});

export const MODES = [
  { id: 'ffa', name: 'Free for All', alias: 'ffa', teams: false, scoreLimit: 0 },
  { id: 'tdm', name: 'Team Deathmatch', alias: 'tdm', teams: true, scoreLimit: 50 },
];

export const REGIONS = [
  { id: 'EU', name: 'Europe', host: 'eu1.cubeshot.local' },
  { id: 'NA', name: 'North America', host: 'na1.cubeshot.local' },
];

export const WEAPONS = [
  {
    index: 0,
    id: 'sniper',
    name: 'Sniper Rifle',
    src: 'weapon_1',
    icon: 'icon_1',
    sound: 'weapon_1',
    semi: true,
    transp: false,
    type: 0,
    scope: true,
    swapTime: 400,
    speedMult: 0.9,
    ammo: 3,
    reload: 900,
    dmg: 100,
    dmgDrop: 0.2,
    range: 800,
    spreadMoveBonus: 0,
    scale: 1.3,
    leftHoldY: -0.8,
    rightHoldY: -0.8,
    leftHoldZ: 2.1,
    rightHoldZ: 0,
    xOff: 0.7,
    yOff: -0.6,
    zOff: -2.4,
    xOrg: 0,
    yOrg: -0.33,
    zOrg: -1.2,
    muzzleOffset: 5.5,
    muzzleY: 0,
    muzzleScale: 1.4,
    rate: 900,
    spread: 260,
    minSpread: 0,
    zoom: 2.7,
    rotKick: 1,
    recoil: 0.005,
    recoilZ: 0.02,
    recoilRecover: 0.993,
    recoilRecoverAim: 0.975,
    recoilPitch: 1.5,
    kickBack: 3,
    ejectShell: true,
    automatic: false,
  },
  {
    index: 1,
    id: 'pistol',
    name: 'Pistol',
    src: 'weapon_3',
    icon: 'icon_3',
    sound: 'weapon_3',
    semi: true,
    transp: true,
    type: 1,
    scope: false,
    swapTime: 200,
    speedMult: 1.05,
    ammo: 10,
    reload: 700,
    dmg: 20,
    dmgDrop: 0,
    range: 500,
    spreadMoveBonus: 10,
    scale: 1.2,
    leftHoldY: -0.1,
    rightHoldY: 0.21,
    leftHoldZ: -0.5,
    rightHoldZ: -0.5,
    xOff: 0.7,
    yOff: -2.1,
    zOff: -4.5,
    xOrg: 0,
    yOrg: -1.09,
    zOrg: -4.25,
    muzzleOffset: 1.5,
    muzzleY: 0.6,
    muzzleScale: 0.95,
    rate: 150,
    spread: 90,
    minSpread: 0,
    zoom: 1.4,
    rotKick: 0.3,
    recoil: 0.006,
    recoilZ: 0.01,
    recoilRecover: 0.992,
    recoilRecoverAim: 0.94,
    recoilPitch: 2.5,
    kickBack: 6,
    ejectShell: true,
    automatic: false,
  },
  {
    index: 2,
    id: 'assault',
    name: 'Assault Rifle',
    src: 'weapon_2',
    icon: 'icon_2',
    sound: 'weapon_2',
    semi: false,
    transp: true,
    type: 0,
    scope: false,
    swapTime: 300,
    speedMult: 1,
    ammo: 30,
    reload: 900,
    dmg: 22,
    dmgDrop: 1,
    range: 700,
    spreadMoveBonus: 10,
    scale: 1,
    yDirOff: 0.007,
    leftHoldY: 0.07,
    rightHoldY: 0,
    rightHoldX: 0.2,
    leftHoldZ: 1,
    rightHoldZ: -0.7,
    xOff: 0.95,
    yOff: -1.4,
    zOff: -3.5,
    xOrg: 0,
    yOrg: -0.94,
    zOrg: -2.1,
    muzzleOffset: 4.5,
    muzzleY: 0.5,
    muzzleScale: 1,
    rate: 110,
    spread: 60,
    minSpread: 5,
    zoom: 1.5,
    rotKick: 0.3,
    recoil: 0.002,
    recoilZ: 0.01,
    recoilRecover: 0.99,
    recoilRecoverAim: 0.975,
    recoilPitch: 0.8,
    kickBack: 5,
    ejectShell: true,
    automatic: true,
  },
  {
    index: 3,
    id: 'smg',
    name: 'Submachine Gun',
    src: 'weapon_4',
    icon: 'icon_4',
    sound: 'weapon_4',
    semi: false,
    transp: true,
    type: 0,
    scope: false,
    swapTime: 300,
    speedMult: 1,
    ammo: 24,
    reload: 900,
    dmg: 16,
    dmgDrop: 1,
    range: 500,
    spreadMoveBonus: 12,
    scale: 1.6,
    yDirOff: 0.003,
    leftHoldY: -0.35,
    rightHoldY: -0.45,
    leftHoldZ: 1.2,
    rightHoldZ: -0.2,
    xOff: 0.95,
    yOff: -0.95,
    zOff: -3,
    xOrg: 0,
    yOrg: -0.63,
    zOrg: -2.2,
    muzzleOffset: 2.4,
    muzzleY: 0.1,
    muzzleScale: 1,
    rate: 80,
    spread: 150,
    minSpread: 15,
    zoom: 1.4,
    rotKick: 0,
    recoil: 0.0019,
    recoilZ: 0.008,
    recoilRecover: 0.99,
    recoilRecoverAim: 0.975,
    recoilPitch: 0,
    kickBack: 4,
    ejectShell: true,
    automatic: true,
  },
  {
    index: 4,
    id: 'lmg',
    name: 'Light Machine Gun',
    src: 'weapon_7',
    icon: 'icon_7',
    sound: 'weapon_7',
    semi: false,
    transp: true,
    type: 0,
    scope: false,
    swapTime: 800,
    speedMult: 0.79,
    ammo: 100,
    reload: 1800,
    dmg: 22,
    dmgDrop: 1,
    range: 700,
    spreadMoveBonus: 10,
    scale: 1.9,
    leftHoldY: -0.85,
    leftHoldX: 0.4,
    rightHoldY: -0.75,
    leftHoldZ: 1.1,
    rightHoldZ: -0.2,
    xOff: 0.95,
    yOff: -0.95,
    zOff: -3,
    xOrg: 0,
    yOrg: -0.3,
    zOrg: -2,
    muzzleOffset: 3.9,
    muzzleY: 0,
    muzzleScale: 1,
    rate: 120,
    spread: 250,
    minSpread: 25,
    zoom: 1.2,
    rotKick: 0,
    recoil: 0.0025,
    recoilZ: 0.015,
    recoilRecover: 0.994,
    recoilRecoverAim: 0.975,
    recoilPitch: 0.6,
    kickBack: 3.5,
    ejectShell: true,
    automatic: true,
  },
  {
    index: 5,
    id: 'shotgun',
    name: 'Shotgun',
    src: 'weapon_6',
    icon: 'icon_6',
    sound: 'weapon_6',
    semi: true,
    transp: false,
    type: 0,
    scope: false,
    swapTime: 300,
    speedMult: 1,
    ammo: 2,
    pellets: 5,
    reload: 900,
    dmg: 50,
    dmgDrop: 0,
    range: 200,
    spreadMoveBonus: 30,
    scale: 2,
    leftHoldY: -0.4,
    rightHoldY: -0.5,
    rightHoldX: 0,
    leftHoldZ: 2.2,
    rightHoldZ: 0.3,
    xOff: 0.95,
    yOff: -0.95,
    zOff: -2,
    xOrg: 0,
    yOrg: -0.4,
    zOrg: -1.5,
    muzzleOffset: 5,
    muzzleY: 0,
    muzzleScale: 1.2,
    rate: 400,
    shotgunSpread: 80,
    spread: 120,
    minSpread: 20,
    zoom: 1.25,
    rotKick: 0,
    recoil: 0.008,
    recoilZ: 0.015,
    recoilRecover: 0.994,
    recoilRecoverAim: 0.975,
    recoilPitch: 0.5,
    kickBack: 4,
    ejectShell: false,
    automatic: false,
  },
  {
    index: 6,
    id: 'revolver',
    name: 'Revolver',
    src: 'weapon_5',
    icon: 'icon_5',
    sound: 'weapon_5',
    semi: true,
    transp: true,
    type: 1,
    scope: false,
    swapTime: 200,
    speedMult: 1.05,
    ammo: 6,
    reload: 900,
    dmg: 61,
    dmgDrop: 0.85,
    range: 700,
    spreadMoveBonus: 10,
    scale: 1.7,
    yDirOff: 0.007,
    leftHoldY: -0.05,
    rightHoldY: 0.05,
    leftHoldZ: -0.75,
    rightHoldZ: -0.75,
    xOff: 0.7,
    yOff: -2.1,
    zOff: -4.1,
    xOrg: 0,
    yOrg: -1.26,
    zOrg: -4.25,
    muzzleOffset: 2.3,
    muzzleY: 0.6,
    muzzleScale: 0.95,
    rate: 300,
    spread: 90,
    minSpread: 0,
    zoom: 1.4,
    rotKick: 0.3,
    recoil: 0.009,
    recoilZ: 0.02,
    recoilRecover: 0.992,
    recoilRecoverAim: 0.94,
    recoilPitch: 2.5,
    kickBack: 6,
    ejectShell: true,
    automatic: false,
  },
];

export const CLASSES = [
  {
    index: 0,
    id: 'soldier',
    name: 'Soldier',
    icon: 'icon_0',
    health: 100,
    speed: 1.05,
    loadout: [2, 1],
    colors: [10975328, 4098834, 2302755, 2631720, 7098434, 16691200],
  },
  {
    index: 1,
    id: 'hitman',
    name: 'Hitman',
    icon: 'icon_1',
    health: 60,
    speed: 1,
    loadout: [0, 1],
    colors: [10975328, 4144959, 7237231, 4144959, 6582155, 2500134],
  },
  {
    index: 2,
    id: 'fighter',
    name: 'Fighter',
    icon: 'icon_2',
    health: 80,
    speed: 1.22,
    loadout: [3],
    colors: [10975328, 10855845, 9013641, 2631720, 4597513, 9013641],
  },
  {
    index: 3,
    id: 'gunner',
    name: 'Gunner',
    icon: 'icon_3',
    health: 150,
    speed: 1,
    loadout: [4],
    colors: [10975328, 7108481, 8949912, 7108481, 8949912, 8949912],
  },
  {
    index: 4,
    id: 'shotty',
    name: 'Shotty',
    icon: 'icon_4',
    health: 100,
    speed: 1,
    loadout: [5, 1],
    colors: [10975328, 2531951, 2302755, 2631720, 11338295, 2786398],
  },
  {
    index: 5,
    id: 'pirate',
    name: 'Pirate',
    icon: 'icon_5',
    health: 100,
    speed: 1,
    loadout: [6],
    colors: [10975328, 6513507, 1381653, 2631720, 8750469, 1381653],
  },
];

export const DEFAULT_SETTINGS = {
  sound: { enabled: true, volume: 40, shoot_volume: 40, reload_volume: 25, ambiance_volume: 40 },
  stats: { fps: true, ping: true },
  sensitivity: { value: 100 },
  invert: { y: false },
  resolution: { value: 100 },
  camera: { fov: 70 },
  shadows: { enabled: false, resolution: 1 },
  antialias: { enabled: true },
  crosshair: { enabled: true, color: 'white' },
  particles: { enabled: false },
  weapons: { enabled: true },
  keybind: {
    jump: 32,
    crouch: 16,
    swap_d: 81,
    swap_u: 69,
    reload: 82,
    spray: 70,
    chat: 13,
    forward: 87,
    backward: 83,
    left: 65,
    right: 68,
    shoot: 1,
    aim: 3,
    menu: 27,
  },
};

function compileMap(raw, index) {
  const colliders = [];
  let minX = -250;
  let maxX = 250;
  let minZ = -250;
  let maxZ = 250;

  for (const o of raw.objs) {
    const [px, py, pz] = o.p;
    const [sx, sy, sz] = o.s;
    if (o.kind === 'CUBE') {
      if (!o.col) {
        colliders.push({
          kind: 'CUBE',
          tex: o.tex,
          x: px,
          y: py + sy / 2,
          z: pz,
          w: sx / 2,
          h: sy / 2,
          l: sz / 2,
        });
      }
    } else if (o.kind === 'PLANE') {
      if (!o.col) {
        colliders.push({
          kind: 'PLANE',
          tex: o.tex,
          x: px,
          y: py,
          z: pz,
          w: sx / 2,
          h: 0,
          l: sz / 2,
        });
      }
      if (o.ter || (sx > 200 && sz > 200)) {
        minX = Math.min(minX, px - sx / 2);
        maxX = Math.max(maxX, px + sx / 2);
        minZ = Math.min(minZ, pz - sz / 2);
        maxZ = Math.max(maxZ, pz + sz / 2);
      }
    } else if (o.kind === 'LADDER') {
      const dir = (o.d || 0) * Math.PI / 2;
      const w = (dir === 0 || Math.abs(dir - Math.PI) < 0.01) ? 0.5 : CONSTANTS.ladderWidth;
      const l = (dir === 0 || Math.abs(dir - Math.PI) < 0.01) ? CONSTANTS.ladderWidth : 0.5;
      colliders.push({
        kind: 'LADDER',
        ladder: true,
        dir,
        x: px + 0.5 * Math.cos(dir),
        y: py,
        z: pz + 0.5 * Math.sin(dir),
        w,
        h: sy,
        l,
      });
    } else {
      if (!o.col) {
        colliders.push({
          kind: o.kind,
          tex: o.tex,
          x: px,
          y: py + sy / 2,
          z: pz,
          w: sx / 2,
          h: sy / 2,
          l: sz / 2,
        });
      }
    }
  }

  return {
    ...raw,
    index,
    colliders,
    bounds: { minX, maxX, minZ, maxZ },
    point: raw.spawns[0] ? [raw.spawns[0][0], raw.spawns[0][2]] : [0, 0],
  };
}

export const MAPS = RAW_MAPS.map(compileMap);

export const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
export const wrapAngle = (a) => {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
};
export const angleDiff = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(a - b));
export const round3 = (n) => Math.round(n * 1000) / 1000;
export const decelStop = (v, minAbs) => (Math.abs(v) < minAbs ? 0 : v);

export const getMap = (idOrIndex) => {
  if (typeof idOrIndex === 'number') return MAPS[idOrIndex] || MAPS[0];
  const key = String(idOrIndex || '').toLowerCase();
  return MAPS.find((m) => m.id === key || m.name.toLowerCase() === key) || MAPS[0];
};

export const getClass = (idOrIndex) => {
  if (typeof idOrIndex === 'number') return CLASSES[idOrIndex] || CLASSES[0];
  const key = String(idOrIndex || '').toLowerCase();
  return CLASSES.find((c) => c.id === key || c.name.toLowerCase() === key) || CLASSES[0];
};

export const getWeaponByIndex = (idx) => WEAPONS[idx] || WEAPONS[2];

export const getWeapon = (player) => {
  const cls = getClass(player?.classId ?? player?.classIndex ?? 0);
  const slotIdx = clamp((player?.weaponSlot ?? 1) - 1, 0, cls.loadout.length - 1);
  return getWeaponByIndex(cls.loadout[slotIdx]);
};

export const getWeaponStats = (player) => {
  const w = getWeapon(player);
  return {
    ...w,
    weapon: w.name,
    damage: w.dmg,
    headshot: Math.round(w.dmg * 1.5),
    cadence: w.rate / 1000,
    reloadTime: w.reload / 1000,
    magazine: w.ammo,
    pellets: w.pellets || 1,
    range: w.range,
  };
};

export const directionFromAngles = (yaw, pitch) => {
  const cp = Math.cos(pitch);
  return {
    x: Math.sin(yaw + Math.PI) * cp,
    y: Math.sin(pitch),
    z: Math.cos(yaw + Math.PI) * cp,
  };
};

export const eyeHeight = (player) => (player.height ?? CONSTANTS.playerHeight) - CONSTANTS.cameraHeight;

export const boxCollidesPlayer = (x, y, z, height, scale, c) =>
  x - scale < c.x + c.w &&
  x + scale > c.x - c.w &&
  z - scale < c.z + c.l &&
  z + scale > c.z - c.l &&
  y <= c.y + c.h &&
  y + height >= c.y - c.h;

export const collides = (map, x, y, z, crouchVal = 0) => {
  const height = CONSTANTS.playerHeight - CONSTANTS.crouchDst * crouchVal;
  const scale = CONSTANTS.playerScale;
  for (const c of map.colliders) {
    if (c.ladder) continue;
    if (c.h === 0) continue; // flat floor plane shouldn't count as solid obstacle wall
    if (
      x - scale < c.x + c.w &&
      x + scale > c.x - c.w &&
      z - scale < c.z + c.l &&
      z + scale > c.z - c.l &&
      y + 0.05 < c.y + c.h &&
      y + height > c.y - c.h
    ) {
      return true;
    }
  }
  return false;
};

// CubeShot 8-way move direction angles relative to camera yaw
// Forward (W) = -PI/2 offset so cos(-PI/2 - yaw) = -sin(yaw) = sin(yaw + PI), sin(-PI/2 - yaw) = -cos(yaw) = cos(yaw + PI)!
export function getMoveAngle(mx, mz) {
  if (!mx && !mz) return null;
  // mx: +1 right, -1 left; mz: +1 forward, -1 backward
  // Using math consistent with CubeShot zo[]: forward (mz=1, mx=0) => angle = -PI/2
  return Math.atan2(-mz, mx);
}

function stepPhysics(player, input, dtMs, map) {
  const cls = getClass(player.classId);
  const wpn = getWeapon(player);
  const scale = CONSTANTS.playerScale;

  if (Number.isFinite(input.yaw)) player.yaw = round3(wrapAngle(input.yaw));
  if (Number.isFinite(input.pitch)) player.pitch = round3(clamp(input.pitch, -Math.PI / 2 + 0.01, Math.PI / 2 - 0.01));

  player.recoilPitchOffset = player.recoilPitchOffset || 0;
  player.recoilVel = player.recoilVel || 0;
  if (player.recoilVel) {
    player.recoilPitchOffset += player.recoilVel * dtMs;
    player.recoilVel *= Math.pow(wpn.recoilRecoverAim || 0.975, dtMs);
    if (Math.abs(player.recoilVel) < 1e-6) player.recoilVel = 0;
  }
  if (player.recoilPitchOffset) {
    player.recoilPitchOffset *= Math.pow(wpn.recoilRecover || 0.99, dtMs);
    if (Math.abs(player.recoilPitchOffset) < 1e-5) player.recoilPitchOffset = 0;
  }

  player.aimVal = player.aimVal ?? 1;
  player.crouchVal = player.crouchVal ?? 0;
  const canAim = (player.reloadingUntil || 0) <= Date.now();
  if (wpn.zoom) {
    if (input.aim && player.aimVal > 0 && canAim) {
      player.aimVal = Math.max(0, player.aimVal - dtMs / CONSTANTS.aimSpeed);
    } else if ((!canAim || !input.aim) && player.aimVal < 1) {
      player.aimVal = Math.min(1, player.aimVal + dtMs / CONSTANTS.aimSpeed);
    }
  }

  if (input.crouch && player.crouchVal < 1 && !player.onLadder) {
    player.crouchVal = Math.min(1, player.crouchVal + CONSTANTS.crouchSpeed * dtMs);
    if (!player.grounded) player.y += CONSTANTS.crouchSpeed * dtMs;
  } else if (!input.crouch && player.crouchVal > 0) {
    player.crouchVal = Math.max(0, player.crouchVal - CONSTANTS.crouchSpeed * dtMs);
    if (!player.grounded) player.y -= CONSTANTS.crouchSpeed * dtMs;
  }
  player.crouchVal = round3(player.crouchVal);
  player.height = CONSTANTS.playerHeight - CONSTANTS.crouchDst * player.crouchVal;

  const prevX = player.x;
  const prevY = player.y;
  const prevZ = player.z;

  const onGroundOrLadder = player.grounded || player.onLadder;
  const accel =
    dtMs *
    (onGroundOrLadder ? CONSTANTS.playerSpeed * cls.speed : CONSTANTS.airSpeed) *
    (player.aimVal ? 1 : CONSTANTS.aimSlow) *
    (player.crouchVal ? CONSTANTS.crouchSlow : 1) *
    (wpn.speedMult || 1);
  const decel = player.onLadder
    ? CONSTANTS.ladderDecel
    : player.grounded
      ? CONSTANTS.groundDecel
      : CONSTANTS.airDecel;

  if (player.grounded) {
    if (player.didJump && !input.jump) player.didJump = false;
    if (!player.didJump && input.jump) {
      player.didJump = true;
      player.vy = (player.vy || 0) + (CONSTANTS.jumpVel - CONSTANTS.crouchJump * player.crouchVal * CONSTANTS.jumpVel) * (wpn.speedMult || 1);
      const horiz = Math.hypot(player.vx || 0, player.vz || 0);
      player.vx = (player.vx || 0) - CONSTANTS.jumpPush * horiz * Math.sin(player.yaw);
      player.vz = (player.vz || 0) - CONSTANTS.jumpPush * horiz * Math.cos(player.yaw);
    }
  }
  if (!onGroundOrLadder) {
    player.vy = (player.vy || 0) - CONSTANTS.gravity * dtMs;
  }

  let mx = Number(input.x) || 0;
  let mz = Number(input.z) || 0;
  if (!Number.isFinite(mx)) mx = 0;
  if (!Number.isFinite(mz)) mz = 0;
  const mag = Math.hypot(mx, mz);
  if (mag > 1) {
    mx /= mag;
    mz /= mag;
  }
  const moveAngle = getMoveAngle(mx, mz);

  player.vx = player.vx || 0;
  player.vz = player.vz || 0;
  player.vy = player.vy || 0;

  if (moveAngle !== null) {
    // Wait: forward (mz=1, mx=0) with yaw=0 moves toward -Z:
    // dir = (sin(yaw + PI), cos(yaw + PI)) = (-sin(yaw), -cos(yaw)).
    // Right (mx=1, mz=0) with yaw=0 moves toward +X: (cos(yaw), -sin(yaw)).
    const worldX = -mz * Math.sin(player.yaw) + mx * Math.cos(player.yaw);
    const worldZ = -mz * Math.cos(player.yaw) - mx * Math.sin(player.yaw);
    player.vx += accel * worldX;
    player.vz += accel * worldZ;
  }

  if (player.vx) {
    player.x += player.vx * dtMs;
    player.vx = decelStop(player.vx * Math.pow(decel, dtMs), 0.0001);
  }
  if (player.vy) {
    player.y += player.vy * dtMs;
    player.vy = decelStop(player.vy * Math.pow(decel, dtMs), 0.0001);
  }
  if (player.vz) {
    player.z += player.vz * dtMs;
    player.vz = decelStop(player.vz * Math.pow(decel, dtMs), 0.0001);
  }

  const canStep = player.grounded && !player.didJump;
  player.grounded = false;
  player.onLadder = false;

  for (const c of map.colliders) {
    if (!boxCollidesPlayer(player.x, player.y, player.z, player.height, scale, c)) continue;
    if (c.ladder) {
      if (player.y < c.y + c.h && player.crouchVal === 0) {
        player.vy = 0;
        player.onLadder = true;
        if (moveAngle !== null) {
          const ladderDir = mz > 0 ? 1 : mz < 0 ? -0.5 : 0;
          if (ladderDir !== 0) {
            player.y += CONSTANTS.ladderSpeed * (wpn.speedMult || 1) * dtMs * ladderDir;
            player.y = clamp(player.y, c.y, c.y + c.h);
          }
        }
      }
      continue;
    }

    const top = c.y + c.h;
    const bottom = c.y - c.h;
    if (player.y < top && top - player.y <= CONSTANTS.climbHeight && prevY < top && canStep) {
      player.y = top;
      player.grounded = true;
    } else if (prevY >= top) {
      player.y = top;
      player.vy = 0;
      player.grounded = true;
    } else if (prevX - scale >= c.x + c.w) {
      player.x = c.x + c.w + scale;
      player.vx = 0;
    } else if (prevX + scale <= c.x - c.w) {
      player.x = c.x - c.w - scale;
      player.vx = 0;
    } else if (prevZ - scale >= c.z + c.l) {
      player.z = c.z + c.l + scale;
      player.vz = 0;
    } else if (prevZ + scale <= c.z - c.l) {
      player.z = c.z - c.l - scale;
      player.vz = 0;
    } else if (prevY + player.height <= bottom) {
      player.y = bottom - player.height;
      player.vy = 0;
    } else {
      // Fallback resolve along shallowest horizontal overlap
      const dx1 = (c.x + c.w + scale) - player.x;
      const dx2 = player.x - (c.x - c.w - scale);
      const dz1 = (c.z + c.l + scale) - player.z;
      const dz2 = player.z - (c.z - c.l - scale);
      const minD = Math.min(dx1, dx2, dz1, dz2);
      if (minD === dx1) { player.x = c.x + c.w + scale; player.vx = 0; }
      else if (minD === dx2) { player.x = c.x - c.w - scale; player.vx = 0; }
      else if (minD === dz1) { player.z = c.z + c.l + scale; player.vz = 0; }
      else { player.z = c.z - c.l - scale; player.vz = 0; }
    }
  }

  // Fallback floor safety if player falls below terrain void
  if (player.y < -60) {
    player.y = 0;
    player.vy = 0;
    player.grounded = true;
  }

  // Spread update matching CubeShot
  const movedDist = Math.hypot(player.x - prevX, player.y - prevY, player.z - prevZ);
  player.spreadPlus = (player.spreadPlus || 0) + CONSTANTS.spreadMove * movedDist + CONSTANTS.spreadFall * Math.abs(prevY - player.y);
  player.spreadPlus *= Math.pow(CONSTANTS.spreadRecover, dtMs);
  player.spread = Math.max(
    wpn.minSpread || 0,
    (wpn.spread - CONSTANTS.crouchSpread * wpn.spread * player.crouchVal + CONSTANTS.spreadMlt * Math.abs(player.recoilPitchOffset) + player.spreadPlus) *
      (player.aimVal ?? 1),
  );
}

export function movePlayer(player, input, dtSec, map) {
  if (!player.alive) return;
  let remainingMs = Math.min(Math.max((Number(dtSec) || 0) * 1000, 0), 100);
  const maxStep = 1000 / 30;
  while (remainingMs > 0.001) {
    const step = Math.min(remainingMs, maxStep);
    stepPhysics(player, input || {}, step, map);
    remainingMs -= step;
  }
}

export function rayBox(origin, direction, min, max) {
  let tmin = -Infinity;
  let tmax = Infinity;
  for (const axis of ['x', 'y', 'z']) {
    if (Math.abs(direction[axis]) < 1e-8) {
      if (origin[axis] < min[axis] || origin[axis] > max[axis]) return Infinity;
    } else {
      let t1 = (min[axis] - origin[axis]) / direction[axis];
      let t2 = (max[axis] - origin[axis]) / direction[axis];
      if (t1 > t2) [t1, t2] = [t2, t1];
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return Infinity;
    }
  }
  if (tmax < 0) return Infinity;
  return tmin >= 0 ? tmin : tmax;
}

export function wallDistance(map, origin, direction, maxDist = 2000) {
  let best = maxDist;
  for (const c of map.colliders) {
    if (c.ladder) continue;
    if (c.h === 0) {
      // Horizontal plane intersection if ray points downwards/upwards
      if (Math.abs(direction.y) < 1e-8) continue;
      const t = (c.y - origin.y) / direction.y;
      if (t > 0 && t < best) {
        const hx = origin.x + direction.x * t;
        const hz = origin.z + direction.z * t;
        if (hx >= c.x - c.w && hx <= c.x + c.w && hz >= c.z - c.l && hz <= c.z + c.l) {
          best = t;
        }
      }
      continue;
    }
    const hit = rayBox(
      origin,
      direction,
      { x: c.x - c.w, y: c.y - c.h, z: c.z - c.l },
      { x: c.x + c.w, y: c.y + c.h, z: c.z + c.l },
    );
    if (hit < best) best = hit;
  }
  return best;
}

export function hitScanPlayer(origin, direction, maxDist, target) {
  const s = CONSTANTS.playerScale;
  const h = target.height ?? (CONSTANTS.playerHeight - CONSTANTS.crouchDst * (target.crouchVal || 0));
  const dist = rayBox(
    origin,
    direction,
    { x: target.x - s, y: target.y, z: target.z - s },
    { x: target.x + s, y: target.y + h, z: target.z + s },
  );
  if (!Number.isFinite(dist) || dist > maxDist) return null;
  const hitY = origin.y + direction.y * dist;
  // Head box is top ~2.6 units of player model
  const headshot = hitY >= target.y + h - 2.6;
  return { distance: dist, headshot, hitY };
}

// Coarse A* pathfinder on CubeShot world coordinates for responsive AI bots
const navCache = new Map();
function buildNav(map) {
  const cached = navCache.get(map.id);
  if (cached) return cached;
  const cell = 16;
  const pad = 3;
  const { minX, maxX, minZ, maxZ } = map.bounds;
  const cols = Math.max(8, Math.ceil((maxX - minX) / cell));
  const rows = Math.max(8, Math.ceil((maxZ - minZ) / cell));
  const blocked = new Uint8Array(cols * rows);
  for (let gx = 0; gx < cols; gx++) {
    for (let gz = 0; gz < rows; gz++) {
      const wx = minX + (gx + 0.5) * cell;
      const wz = minZ + (gz + 0.5) * cell;
      for (const c of map.colliders) {
        if (c.ladder || c.h === 0) continue;
        // Obstacles strictly blocking chest/waist height above ground y=1..9
        if (c.y - c.h <= 9 && c.y + c.h >= 2.2) {
          if (wx + pad > c.x - c.w && wx - pad < c.x + c.w && wz + pad > c.z - c.l && wz - pad < c.z + c.l) {
            blocked[gz * cols + gx] = 1;
            break;
          }
        }
      }
    }
  }
  const nav = { cell, minX, minZ, cols, rows, blocked };
  navCache.set(map.id, nav);
  return nav;
}

export function findPath(map, from, to) {
  const nav = buildNav(map);
  const toGrid = (wx, wz) => [
    clamp(Math.floor((wx - nav.minX) / nav.cell), 0, nav.cols - 1),
    clamp(Math.floor((wz - nav.minZ) / nav.cell), 0, nav.rows - 1),
  ];
  const toWorld = (gx, gz) => ({
    x: nav.minX + (gx + 0.5) * nav.cell,
    z: nav.minZ + (gz + 0.5) * nav.cell,
  });

  const nearestOpen = (gx, gz) => {
    if (!nav.blocked[gz * nav.cols + gx]) return [gx, gz];
    for (let r = 1; r <= 4; r++) {
      for (let dx = -r; dx <= r; dx++) {
        for (let dz = -r; dz <= r; dz++) {
          const nx = gx + dx;
          const nz = gz + dz;
          if (nx >= 0 && nx < nav.cols && nz >= 0 && nz < nav.rows && !nav.blocked[nz * nav.cols + nx]) {
            return [nx, nz];
          }
        }
      }
    }
    return [gx, gz];
  };

  const [sx, sz] = nearestOpen(...toGrid(from.x, from.z));
  const [tx, tz] = nearestOpen(...toGrid(to.x, to.z));
  const total = nav.cols * nav.rows;
  const gScore = new Float32Array(total).fill(Infinity);
  const parent = new Int32Array(total).fill(-1);
  const closed = new Uint8Array(total);
  const startIdx = sz * nav.cols + sx;
  const goalIdx = tz * nav.cols + tx;
  gScore[startIdx] = 0;

  const open = [{ idx: startIdx, f: Math.hypot(tx - sx, tz - sz) }];
  let ops = 0;
  while (open.length && ops++ < 2500) {
    let bestI = 0;
    for (let i = 1; i < open.length; i++) if (open[i].f < open[bestI].f) bestI = i;
    const current = open.splice(bestI, 1)[0].idx;
    if (current === goalIdx) {
      const pts = [];
      let cur = current;
      while (cur !== -1) {
        const cx = cur % nav.cols;
        const cz = (cur - cx) / nav.cols;
        pts.push(toWorld(cx, cz));
        cur = parent[cur];
      }
      pts.reverse();
      return pts;
    }
    closed[current] = 1;
    const cx = current % nav.cols;
    const cz = (current - cx) / nav.cols;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        if (!dx && !dz) continue;
        const nx = cx + dx;
        const nz = cz + dz;
        if (nx < 0 || nx >= nav.cols || nz < 0 || nz >= nav.rows) continue;
        const nIdx = nz * nav.cols + nx;
        if (closed[nIdx] || nav.blocked[nIdx]) continue;
        if (dx && dz && (nav.blocked[cz * nav.cols + nx] || nav.blocked[nz * nav.cols + cx])) continue;
        const tentG = gScore[current] + (dx && dz ? 1.414 : 1);
        if (tentG < gScore[nIdx]) {
          parent[nIdx] = current;
          gScore[nIdx] = tentG;
          open.push({ idx: nIdx, f: tentG + Math.hypot(tx - nx, tz - nz) });
        }
      }
    }
  }
  return [{ x: to.x, z: to.z }];
}
