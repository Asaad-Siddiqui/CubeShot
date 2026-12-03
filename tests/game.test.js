import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  MAPS,
  CLASSES,
  WEAPONS,
  MODES,
  CONSTANTS,
  getMap,
  getClass,
  getWeapon,
  movePlayer,
  collides,
  rayBox,
  wallDistance,
  directionFromAngles,
  findPath,
} from '../shared/game.js';

test('CubeTown and Temple maps have valid spawns and authentic object counts', () => {
  assert.equal(MAPS.length, 2);
  assert.equal(getMap('cubetown').name, 'CubeTown');
  assert.equal(getMap('temple').name, 'Temple');
  assert.equal(getMap('cubetown').spawns.length, 8);
  assert.equal(getMap('temple').spawns.length, 9);
  for (const map of MAPS) {
    for (const [x, y, z] of map.spawns) {
      assert.equal(collides(map, x, y, z), false, `${map.id} spawn ${x},${y},${z}`);
    }
  }
});

test('movement follows CubeShot acceleration, collision pushout, and class speed multipliers', () => {
  const map = getMap('cubetown');
  const sp = map.spawns[0];
  const makePlayer = (classId = 'soldier') => ({
    x: sp[0],
    y: sp[1],
    z: sp[2],
    vx: 0,
    vy: 0,
    vz: 0,
    yaw: 0,
    pitch: 0,
    grounded: true,
    alive: true,
    classId,
    weaponSlot: 1,
    height: CONSTANTS.playerHeight,
  });

  const a = makePlayer('soldier');
  const b = makePlayer('fighter'); // speed 1.22 vs 1.05
  for (let i = 0; i < 5; i++) {
    movePlayer(a, { z: 1 }, 1 / 30, map);
    movePlayer(b, { z: 1 }, 1 / 30, map);
  }
  assert.ok(b.z < a.z, 'Fighter should move faster forward than Soldier');
  assert.equal(collides(map, a.x, a.y, a.z), false);

  // Wall collision pushout against a CUBE obstacle
  const wallCube = map.colliders.find((c) => c.kind === 'CUBE' && c.h > 4 && c.y - c.h <= sp[1]);
  assert.ok(wallCube);
  const wPlayer = makePlayer('soldier');
  wPlayer.x = wallCube.x - wallCube.w - CONSTANTS.playerScale - 0.5;
  wPlayer.y = wallCube.y - wallCube.h;
  wPlayer.z = wallCube.z;
  for (let i = 0; i < 40; i++) movePlayer(wPlayer, { x: 1, yaw: 0 }, 1 / 30, map);
  assert.ok(wPlayer.x <= wallCube.x - wallCube.w - CONSTANTS.playerScale + 0.05);
});

test('jump rises under gravity, returns to ground, and resists NaN input poisoning', () => {
  const map = getMap('temple');
  const sp = map.spawns[0];
  const p = {
    x: sp[0],
    y: sp[1],
    z: sp[2],
    vx: 0,
    vy: 0,
    vz: 0,
    yaw: 0,
    pitch: 0,
    grounded: true,
    alive: true,
    classId: 'soldier',
    weaponSlot: 1,
    height: CONSTANTS.playerHeight,
  };
  movePlayer(p, { jump: true }, 1 / 30, map);
  assert.ok(p.y > sp[1]);
  for (let i = 0; i < 90; i++) movePlayer(p, { x: NaN, z: Infinity, yaw: NaN }, 1 / 30, map);
  assert.equal(p.grounded, true);
  assert.ok(Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z));
});

test('ray casting handles box intersections and CubeShot camera orientation', () => {
  const min = { x: -2, y: 0, z: -10 };
  const max = { x: 2, y: 12, z: -6 };
  const dir = directionFromAngles(0, 0);
  assert.ok(Math.abs(dir.z + 1) < 1e-6);
  assert.equal(rayBox({ x: 0, y: 5, z: 0 }, dir, min, max), 6);
  assert.equal(rayBox({ x: 5, y: 5, z: 0 }, dir, min, max), Infinity);
  const up = directionFromAngles(0, Math.PI / 4);
  assert.ok(up.y > 0.6 && up.z < -0.6);
  assert.ok(wallDistance(getMap('cubetown'), { x: 0, y: 5, z: 0 }, dir, 800) <= 800);
});

test('bots find unobstructed paths between spawns on both maps', () => {
  for (const map of MAPS) {
    const a = map.spawns[0];
    const b = map.spawns[1];
    const path = findPath(map, { x: a[0], z: a[2] }, { x: b[0], z: b[2] });
    assert.ok(path.length > 2, `${map.id} path should have multiple nodes`);
  }
});

test('authentic 6 classes, 7 weapons, and 2 modes match CubeShot.io specs', () => {
  assert.equal(CLASSES.length, 6);
  assert.equal(WEAPONS.length, 7);
  assert.equal(MODES.length, 2);
  assert.equal(getClass('hitman').health, 60);
  assert.equal(getClass('gunner').health, 150);
  assert.equal(getWeapon({ classId: 'hitman', weaponSlot: 1 }).name, 'Sniper Rifle');
  assert.equal(getWeapon({ classId: 'hitman', weaponSlot: 2 }).name, 'Pistol');
  assert.equal(getWeapon({ classId: 'soldier', weaponSlot: 1 }).name, 'Assault Rifle');
  assert.equal(getWeapon({ classId: 'shotty', weaponSlot: 1 }).pellets, 5);
});
