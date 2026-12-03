import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  BIOMES,
  CONSTANTS,
  CLASSES,
  WEAPONS,
  getMap,
  getClass,
  getWeapon,
  eyeHeight,
} from '../shared/game.js';

export class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.gunScene = new THREE.Scene();

    this.baseFov = CONSTANTS.fov;
    this.camera = new THREE.PerspectiveCamera(this.baseFov, window.innerWidth / window.innerHeight, 0.1, CONSTANTS.viewDist);
    this.gunCamera = new THREE.PerspectiveCamera(this.baseFov, window.innerWidth / window.innerHeight, 0.05, 80);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = false;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.texLoader = new THREE.TextureLoader();
    this.objLoader = new OBJLoader();
    this.textures = new Map();
    this.objGeometries = new Map();
    this.objWaiters = new Map();

    this.worldGroup = new THREE.Group();
    this.scene.add(this.worldGroup);

    this.avatars = new Map();
    this.tracers = [];
    this.particles = [];
    this.cameraCorrection = new THREE.Vector3();
    this.surfaceRay = new THREE.Raycaster();
    this.impactMarks = this.createImpactMarks();
    this.scene.add(this.impactMarks);
    this.map = null;
    this.time = 0;
    this.recoilKick = 0;
    this.viewBob = 0;
    this.menuAngle = -0.5;
    this.fps = 60;
    this.fpsAccum = 0;
    this.fpsFrames = 0;

    // First-person weapon rig inside gunScene
    this.fpRig = new THREE.Group();
    this.fpWeaponGroup = new THREE.Group();
    this.fpRig.add(this.fpWeaponGroup);
    this.gunScene.add(this.fpRig);
    this.fpCurrentWeaponKey = '';
    this.fpWeaponHolder = null;
    this.fpArmGroup = null;
    this.fpMuzzleSprite = null;

    this.gunAmbient = new THREE.AmbientLight(0xffffff, 1.15);
    this.gunLight = new THREE.DirectionalLight(0xffffff, 1.1);
    this.gunLight.position.set(1, 2, 1.5);
    this.gunScene.add(this.gunAmbient, this.gunLight);

    this.ambientLight = null;
    this.sunLight = null;

    this.particleTex = this.loadTexture('particles/0', false);
    this.glowTex = this.loadTexture('particles/1', false);
    this.muzzleTex = this.loadTexture('particles/2', false);

    this.preloadAssets();
    this.setMap(getMap(0));

    window.addEventListener('resize', () => this.resize());
  }

  preloadAssets() {
    for (const kind of ['crate_0', 'barrel_0', 'stack_0', 'vehicle_0']) {
      this.getObjGeometry(kind);
    }
    for (const w of WEAPONS) {
      this.getObjGeometry(`weapons/${w.src}`);
      this.loadTexture(`weapons/${w.src}`, false);
    }
  }

  loadTexture(name, repeat = true, repX = 1, repY = 1) {
    const cacheKey = `${name}:${repeat ? `${repX.toFixed(2)}x${repY.toFixed(2)}` : 'norep'}`;
    if (this.textures.has(cacheKey)) return this.textures.get(cacheKey);
    const ext = name.startsWith('weapons/') ? 'webp' : 'png';
    const tex = this.texLoader.load(`/textures/${name}.${ext}`);
    tex.magFilter = THREE.NearestFilter;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    if (repeat) tex.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    tex.colorSpace = THREE.SRGBColorSpace;
    if (repeat) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repX, repY);
    }
    this.textures.set(cacheKey, tex);
    return tex;
  }

  getObjGeometry(src, cb) {
    if (this.objGeometries.has(src)) {
      const geo = this.objGeometries.get(src);
      if (cb) cb(geo);
      return geo;
    }
    if (!this.objWaiters.has(src)) {
      this.objWaiters.set(src, cb ? [cb] : []);
      this.objLoader.load(
        `/models/${src}.obj`,
        (group) => {
          const merged = [];
          group.traverse((child) => {
            if (child.isMesh && child.geometry) {
              child.geometry.computeVertexNormals();
              merged.push(child.geometry);
            }
          });
          const geo = merged[0] || new THREE.BoxGeometry(1, 1, 1);
          this.objGeometries.set(src, geo);
          const list = this.objWaiters.get(src) || [];
          this.objWaiters.delete(src);
          for (const fn of list) fn(geo);
        },
        undefined,
        () => {},
      );
    } else if (cb) {
      this.objWaiters.get(src).push(cb);
    }
    return null;
  }

  resize(resMult = this.resMult || 1) {
    this.resMult = resMult;
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.gunCamera.aspect = w / h;
    this.gunCamera.updateProjectionMatrix();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * resMult);
    this.renderer.setSize(w, h);
  }

  applySettings(settings) {
    if (!settings) return;
    if (settings.camera?.fov) {
      this.baseFov = Number(settings.camera.fov) || 70;
      this.camera.fov = this.baseFov;
      this.camera.updateProjectionMatrix();
    }
    if (settings.resolution?.value) {
      this.resize(Math.max(0.3, Math.min(2, Number(settings.resolution.value) / 100)));
    }
    if (settings.shadows) {
      this.renderer.shadowMap.enabled = !!settings.shadows.enabled;
      this.renderer.shadowMap.needsUpdate = true;
    }
    this.particlesEnabled = !!settings.particles?.enabled;
    this.showWeapons = settings.weapons?.enabled !== false;
  }

  setMap(mapOrId) {
    const map = typeof mapOrId === 'string' || typeof mapOrId === 'number' ? getMap(mapOrId) : mapOrId;
    if (this.map && this.map.id === map.id) return;
    this.map = map;

    // Clear previous world meshes
    while (this.worldGroup.children.length) {
      const ch = this.worldGroup.children.pop();
      this.worldGroup.remove(ch);
    }
    if (this.ambientLight) this.scene.remove(this.ambientLight);
    if (this.sunLight) this.scene.remove(this.sunLight);

    const biome = BIOMES[map.biome] || BIOMES[0];
    const skyColor = map.sky ?? biome.sky;
    const fogColor = map.fog ?? biome.fog;
    const fogFar = map.fogFar ?? biome.re ?? 900;
    const ambientCol = map.ambient ?? biome.ambient;
    const sunCol = map.lightColor ?? biome.Kt ?? 0xffffff;

    this.scene.background = new THREE.Color(skyColor);
    this.scene.fog = new THREE.Fog(fogColor, 1, fogFar);

    this.ambientLight = new THREE.AmbientLight(ambientCol, 0.95);
    this.sunLight = new THREE.DirectionalLight(sunCol, 1.0);
    const phi = -0.3 * Math.PI;
    const theta = 2 * Math.PI * -0.25;
    this.sunLight.position.set(
      300 * Math.cos(theta),
      300 * Math.sin(theta) * Math.sin(phi),
      300 * Math.sin(theta) * Math.cos(phi),
    );
    this.sunLight.castShadow = true;
    const sc = map.shadScale || 300;
    this.sunLight.shadow.camera.left = -sc;
    this.sunLight.shadow.camera.right = sc;
    this.sunLight.shadow.camera.top = sc;
    this.sunLight.shadow.camera.bottom = -sc;
    this.sunLight.shadow.camera.far = 650;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.bias = 0.001;
    this.scene.add(this.ambientLight, this.sunLight);

    // Sun billboard matching CubeShot init
    const sunMat = new THREE.SpriteMaterial({
      map: this.loadTexture('sun_0', false),
      transparent: true,
      fog: false,
      depthWrite: false,
    });
    const sunSprite = new THREE.Sprite(sunMat);
    sunSprite.position.set(0, 800, -1400);
    sunSprite.scale.set(220, 220, 1);
    this.worldGroup.add(sunSprite);

    const textureFiles = new Set(['wall', 'floor', 'sandwall', 'brick', 'lines', 'roof', 'crate', 'barrel', 'stack', 'vehicle']);
    let hasTerrain = null;
    const cubeBuckets = new Map();
    const propBuckets = new Map();

    for (const o of map.objs) {
      if (o.v) {
        if (o.ter) hasTerrain = o;
        continue;
      }
      const [px, py, pz] = o.p;
      const [sx, sy, sz] = o.s;
      const texKey = String(o.tex || '').toLowerCase();

      if (o.kind === 'CUBE') {
        const dark = o.da ?? 1;
        const geo = new THREE.BoxGeometry(sx, sy, sz);
        if (o.r) geo.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...o.r)));
        geo.translate(px, py + sy / 2, pz);
        const uv = geo.attributes.uv;
        const pos = geo.attributes.position;
        const norm = geo.attributes.normal;
        for (let i = 0; i < uv.count; i++) {
          const nx = norm.getX(i), ny = norm.getY(i), nz = norm.getZ(i);
          const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
          let u, v;
          if (Math.abs(ny) >= Math.max(Math.abs(nx), Math.abs(nz))) {
            u = x;
            v = -z * Math.sign(ny);
          } else if (Math.abs(nx) > Math.abs(nz)) {
            u = -z * Math.sign(nx);
            v = y;
          } else {
            u = x * Math.sign(nz);
            v = y;
          }
          uv.setXY(i, u / CONSTANTS.worldUV, v / CONSTANTS.worldUV);
        }
        uv.needsUpdate = true;

        const tint = new THREE.Color(texKey === 'default' ? biome.terrain : 0xffffff).multiplyScalar(dark);
        const colors = new Float32Array(pos.count * 3);
        for (let i = 0; i < pos.count; i++) {
          colors[i * 3] = tint.r;
          colors[i * 3 + 1] = tint.g;
          colors[i * 3 + 2] = tint.b;
        }
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const bucketKey = texKey !== 'default' && textureFiles.has(texKey) ? texKey : 'default';
        if (!cubeBuckets.has(bucketKey)) cubeBuckets.set(bucketKey, []);
        cubeBuckets.get(bucketKey).push(geo);
      } else if (o.kind === 'PLANE') {
        const geo = new THREE.PlaneGeometry(sx, sz);
        geo.rotateX(-Math.PI / 2);
        const uv = geo.attributes.uv;
        for (let i = 0; i < uv.count; i++) {
          uv.setXY(i, uv.getX(i) * (sx / CONSTANTS.worldUV), uv.getY(i) * (sz / CONSTANTS.worldUV));
        }
        const dark = o.da ?? 1;
        const tint = new THREE.Color(texKey === 'default' ? biome.terrain : 0xffffff).multiplyScalar(dark);
        const mat =
          texKey !== 'default' && textureFiles.has(texKey)
            ? new THREE.MeshLambertMaterial({ map: this.loadTexture(`${texKey}_0`, true, 1, 1), color: tint, side: THREE.DoubleSide })
            : new THREE.MeshLambertMaterial({ color: tint, side: THREE.DoubleSide });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(px, py, pz);
        mesh.receiveShadow = true;
        this.worldGroup.add(mesh);
        if (o.ter) hasTerrain = o;
      } else if (o.kind === 'LADDER') {
        const dir = (o.d || 0) * (Math.PI / 2);
        const railGeo = new THREE.BoxGeometry(1, sy + 2, 1);
        const railMat = new THREE.MeshLambertMaterial({ map: this.loadTexture('floor_0', true, 1, sy / 20) });
        const lx = px + 0.5 * Math.cos(dir);
        const lz = pz + 0.5 * Math.sin(dir);
        for (const side of [-CONSTANTS.ladderWidth, CONSTANTS.ladderWidth]) {
          const rail = new THREE.Mesh(railGeo, railMat);
          rail.position.set(lx + side * Math.sin(dir), py + sy / 2, lz + side * Math.cos(dir));
          this.worldGroup.add(rail);
        }
        const rungs = Math.max(2, Math.floor(sy / 6));
        const rungGeo = new THREE.BoxGeometry(CONSTANTS.ladderWidth * 2, 0.8, 0.6);
        for (let i = 0; i < rungs; i++) {
          const rung = new THREE.Mesh(rungGeo, railMat);
          rung.position.set(lx, py + 6 * (i + 0.8), lz);
          // Rails are spaced along (sin(dir), cos(dir)); each rung must span that same axis.
          rung.rotation.y = dir - Math.PI / 2;
          this.worldGroup.add(rung);
        }
      } else {
        const kind = o.kind.toLowerCase();
        if (!propBuckets.has(kind)) propBuckets.set(kind, []);
        propBuckets.get(kind).push(o);
      }
    }

    for (const [kind, objects] of propBuckets) {
      this.getObjGeometry(`${kind}_0`, (geometry) => {
        if (this.map !== map) return;
        const material = new THREE.MeshLambertMaterial({ map: this.loadTexture(`${kind}_0`, false) });
        const mesh = new THREE.InstancedMesh(geometry, material, objects.length);
        const transform = new THREE.Object3D();
        transform.scale.setScalar(CONSTANTS[`${kind}Scale`] || 6);
        objects.forEach((o, i) => {
          transform.position.set(o.p[0], o.p[1] + o.s[1] / 2, o.p[2]);
          transform.rotation.y = o.r?.[1] || 0;
          transform.updateMatrix();
          mesh.setMatrixAt(i, transform.matrix);
        });
        mesh.castShadow = mesh.receiveShadow = true;
        this.worldGroup.add(mesh);
      });
    }

    for (const [bucketKey, geos] of cubeBuckets) {
      if (!geos.length) continue;
      const merged = mergeGeometries(geos, false);
      for (const g of geos) g.dispose();
      const mat =
        bucketKey !== 'default'
          ? new THREE.MeshLambertMaterial({ map: this.loadTexture(`${bucketKey}_0`, true, 1, 1), vertexColors: true })
          : new THREE.MeshLambertMaterial({ vertexColors: true });
      const mesh = new THREE.Mesh(merged, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.worldGroup.add(mesh);
    }

    // Exterior ground terrain extending past arena walls
    const tw = (hasTerrain?.s?.[0] || 750) * 3;
    const td = (hasTerrain?.s?.[2] || 920) * 3;
    const outerGeo = new THREE.PlaneGeometry(tw, td);
    outerGeo.rotateX(-Math.PI / 2);
    const outerMesh = new THREE.Mesh(
      outerGeo,
      new THREE.MeshLambertMaterial({ color: biome.terrain }),
    );
    outerMesh.position.set(0, hasTerrain?.p[1] ?? 0, 0);
    outerMesh.receiveShadow = true;
    this.worldGroup.add(outerMesh);
  }

  buildPlayerAvatar(player) {
    const cls = getClass(player.classId);
    const colors = cls.colors;
    const root = new THREE.Group();

    const lowerBody = new THREE.Group();
    lowerBody.position.set(0, 4.2, 0);
    root.add(lowerBody);

    // Torso (2.6 x 4.8 x 1.3) + Head (2x2x2 at y=5.8) using class colors
    const torso = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 4.8, 1.3),
      new THREE.MeshLambertMaterial({ color: colors[1] }),
    );
    torso.position.set(0, 2.4, 0);
    torso.castShadow = true;
    lowerBody.add(torso);

    const vest = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 2.6, 1.4),
      new THREE.MeshLambertMaterial({ color: colors[2] }),
    );
    vest.position.set(0, 3.1, 0);
    lowerBody.add(vest);

    const upperBody = new THREE.Group();
    lowerBody.add(upperBody);

    const head = new THREE.Mesh(
      new THREE.BoxGeometry(2, 2, 2),
      new THREE.MeshLambertMaterial({ color: colors[0] }),
    );
    head.position.set(0, 5.8, 0);
    head.castShadow = true;
    upperBody.add(head);

    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.85, 2.1),
      new THREE.MeshLambertMaterial({ color: colors[4] }),
    );
    cap.position.set(0, 6.45, 0);
    upperBody.add(cap);

    // Legs (L / R)
    const legGeo = new THREE.BoxGeometry(1.08, 4.2, 1.08);
    const legMat = new THREE.MeshLambertMaterial({ color: colors[2] });
    const leftLeg = new THREE.Mesh(legGeo, legMat);
    leftLeg.position.set(-0.65, 2.1, 0);
    leftLeg.castShadow = true;
    const rightLeg = new THREE.Mesh(legGeo, legMat);
    rightLeg.position.set(0.65, 2.1, 0);
    rightLeg.castShadow = true;
    root.add(leftLeg, rightLeg);

    // Third-person weapon
    const weaponHolder = new THREE.Group();
    upperBody.add(weaponHolder);
    const wpn = getWeapon(player);
    const armMat = new THREE.MeshLambertMaterial({ color: colors[1] });
    const rArm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 3.2), armMat);
    rArm.position.set(1.6, 3.8, -1.6);
    const lArm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 3.2), armMat);
    lArm.position.set(-1.3, 3.7, -1.8);
    weaponHolder.add(rArm, lArm);

    const gunMat = new THREE.MeshLambertMaterial({
      map: this.loadTexture(`weapons/${wpn.src}`, false),
      transparent: !!wpn.transp,
      alphaTest: 0.5,
    });
    const gunMesh = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 4), gunMat);
    gunMesh.position.set(0.8, 3.6, -2.9);
    gunMesh.rotation.y = Math.PI / 2;
    gunMesh.scale.setScalar(wpn.scale);
    weaponHolder.add(gunMesh);
    this.getObjGeometry(`weapons/${wpn.src}`, (geo) => {
      gunMesh.geometry = geo;
    });

    // Nametag sprite
    const tagCanvas = document.createElement('canvas');
    tagCanvas.width = 512;
    tagCanvas.height = 128;
    const tagTex = new THREE.CanvasTexture(tagCanvas);
    const tagSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tagTex, transparent: true, depthTest: false }));
    tagSprite.position.set(0, 14, 0);
    tagSprite.scale.set(16, 4, 1);
    root.add(tagSprite);

    this.scene.add(root);
    return {
      root,
      lowerBody,
      upperBody,
      leftLeg,
      rightLeg,
      weaponMesh: gunMesh,
      weaponId: wpn.id,
      classId: player.classId,
      tagCanvas,
      tagTex,
      tagSprite,
      lastTagKey: '',
      stepPhase: 0,
      lastX: player.x,
      lastZ: player.z,
    };
  }

  updateNametag(av, self, p) {
    const key = `${p.name}:${Math.round(p.health)}/${p.maxHealth}:${p.team}:${self?.team}`;
    if (av.lastTagKey === key) return;
    av.lastTagKey = key;
    const ctx = av.tagCanvas.getContext('2d');
    ctx.clearRect(0, 0, 512, 128);
    ctx.font = 'bold 42px "Motion Control", sans-serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#000';
    ctx.strokeText(p.name, 256, 52);
    ctx.fillStyle = '#fff';
    ctx.fillText(p.name, 256, 52);

    // Health bar
    const bw = 180;
    const bx = 256 - bw / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(bx, 68, bw, 18);
    const ally = self && self.team != null && self.team === p.team;
    ctx.fillStyle = ally ? '#00ff00' : '#ff2d2d';
    const pct = Math.max(0, Math.min(1, p.health / Math.max(1, p.maxHealth)));
    ctx.fillRect(bx, 68, bw * pct, 18);
    av.tagTex.needsUpdate = true;
  }

  syncPlayers(players, self) {
    const activeIds = new Set();
    for (const p of players) {
      if (self && p.id === self.id) continue;
      if (!p.alive) continue;
      activeIds.add(p.id);

      let av = this.avatars.get(p.id);
      const wpn = getWeapon(p);
      if (av && (av.classId !== p.classId || av.weaponId !== wpn.id)) {
        this.scene.remove(av.root);
        av = null;
      }
      if (!av) {
        av = this.buildPlayerAvatar(p);
        av.root.position.set(p.x, p.y, p.z);
        av.root.rotation.y = p.yaw;
        this.avatars.set(p.id, av);
      }

      const distMoved = Math.hypot(p.x - av.lastX, p.z - av.lastZ);
      av.lastX = p.x;
      av.lastZ = p.z;
      av.stepPhase += distMoved * 0.25;
      const swing = Math.sin(av.stepPhase) * 0.45;
      av.leftLeg.rotation.x = swing;
      av.rightLeg.rotation.x = -swing;

      const crouch = p.crouchVal || 0;
      av.lowerBody.position.y = 4.2 - 2.5 * crouch;
      av.target = p;
      av.upperBody.rotation.x = p.pitch * 0.5;
      av.tagSprite.position.y = 13.5 - 2.5 * crouch;
      this.updateNametag(av, self, p);
    }

    for (const [id, av] of this.avatars) {
      if (!activeIds.has(id)) {
        this.scene.remove(av.root);
        this.avatars.delete(id);
      }
    }
  }

  ensureFirstPersonWeapon(self) {
    if (!self) return;
    const cls = getClass(self.classId);
    const wpn = getWeapon(self);
    const key = `${cls.id}:${wpn.src}`;
    if (key === this.fpCurrentWeaponKey) return;
    this.fpCurrentWeaponKey = key;

    while (this.fpWeaponGroup.children.length) {
      this.fpWeaponGroup.remove(this.fpWeaponGroup.children[0]);
    }

    // Gun model
    const mat = new THREE.MeshLambertMaterial({
      map: this.loadTexture(`weapons/${wpn.src}`, false),
      transparent: !!wpn.transp,
      alphaTest: 0.5,
      emissive: wpn.transp ? new THREE.Color(0x222222) : new THREE.Color(0x000000),
    });
    const gunMesh = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 3.6), mat);
    gunMesh.rotation.y = Math.PI / 2;
    gunMesh.scale.setScalar(wpn.scale);
    this.fpWeaponGroup.add(gunMesh);
    this.fpWeaponHolder = gunMesh;

    this.getObjGeometry(`weapons/${wpn.src}`, (geo) => {
      gunMesh.geometry = geo;
    });

    // Stylized blocky first-person arms in class colors
    const armCol = cls.colors[1];
    const handCol = cls.colors[0];
    const arms = new THREE.Group();
    const rForearm = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.48, 2.2),
      new THREE.MeshLambertMaterial({ color: armCol }),
    );
    rForearm.position.set(0.35 + (wpn.rightHoldX || 0), -0.5 + wpn.rightHoldY, 1.3 - (wpn.rightHoldZ || 0));
    rForearm.rotation.set(0.18, -0.25, 0);
    const rGlove = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.45, 0.55),
      new THREE.MeshLambertMaterial({ color: handCol }),
    );
    rGlove.position.set(0.2 + (wpn.rightHoldX || 0), -0.3 + wpn.rightHoldY, 0.25 - (wpn.rightHoldZ || 0));

    const lForearm = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.48, 2.2),
      new THREE.MeshLambertMaterial({ color: armCol }),
    );
    lForearm.position.set(-0.55 + (wpn.leftHoldX || 0), -0.5 + wpn.leftHoldY, 0.7 - (wpn.leftHoldZ || 0) * 0.5);
    lForearm.rotation.set(0.2, 0.42, 0);
    const lGlove = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.45, 0.55),
      new THREE.MeshLambertMaterial({ color: handCol }),
    );
    lGlove.position.set(-0.2 + (wpn.leftHoldX || 0), -0.35 + wpn.leftHoldY, -0.35 - (wpn.leftHoldZ || 0) * 0.4);

    arms.add(rForearm, rGlove, lForearm, lGlove);
    this.fpWeaponGroup.add(arms);

    // Muzzle flash sprite
    this.fpMuzzleSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.muzzleTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    );
    this.fpMuzzleSprite.visible = false;
    this.fpMuzzleSprite.position.set(0, wpn.muzzleY || 0, -(wpn.muzzleOffset || 4));
    this.fpMuzzleSprite.scale.setScalar((wpn.muzzleScale || 1) * 2.2);
    this.fpWeaponGroup.add(this.fpMuzzleSprite);
    this.fpMuzzleUntil = 0;
  }

  triggerMuzzleFlash() {
    this.recoilKick = 1;
    if (this.fpMuzzleSprite) {
      this.fpMuzzleSprite.visible = true;
      this.fpMuzzleSprite.material.rotation = Math.random() * Math.PI * 2;
      this.fpMuzzleUntil = performance.now() + 45;
    }
  }

  addTracer(from, to) {
    if (!from || !to) return;
    const dist = Math.hypot(to.x - from.x, to.y - from.y, to.z - from.z);
    if (dist < 4) return;
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffdb, transparent: true, opacity: 0.85, fog: false });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, Math.min(dist, 28)), mat);
    mesh.position.set(from.x, from.y, from.z);
    mesh.lookAt(to.x, to.y, to.z);
    const dir = new THREE.Vector3(to.x - from.x, to.y - from.y, to.z - from.z).normalize();
    this.scene.add(mesh);
    this.tracers.push({
      mesh,
      dir,
      speed: CONSTANTS.tracerSpeed * 1000,
      remaining: Math.min(dist, CONSTANTS.tracerMaxDst),
      until: performance.now() + 180,
    });
  }

  createImpactMarks() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 32;
    const ctx = canvas.getContext('2d');
    const chip = [[16,2],[21,6],[27,8],[26,15],[30,20],[23,24],[17,29],[12,26],[6,25],[7,19],[2,14],[8,10],[10,5]];
    for (const [scale, color] of [[1,'#aa927c'],[0.76,'#5a4a40'],[0.52,'#292320']]) {
      ctx.fillStyle = color;
      ctx.beginPath();
      chip.forEach(([x,y], i) => ctx[i ? 'lineTo' : 'moveTo'](16+(x-16)*scale, 16+(y-16)*scale));
      ctx.closePath();
      ctx.fill();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshBasicMaterial({ map: texture, alphaTest: 0.45,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const marks = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.25, 1.25), material, 256);
    marks.count = 0;
    marks.frustumCulled = false;
    marks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.nextMark = 0;
    return marks;
  }

  resetMatchEffects() {
    this.impactMarks.count = this.nextMark = 0;
    this.cameraCorrection.set(0, 0, 0);
  }

  addSurfaceImpact(origin, endpoint) {
    const from = new THREE.Vector3().copy(origin);
    const direction = new THREE.Vector3().copy(endpoint).sub(from);
    const distance = direction.length();
    if (!distance) return;
    // The server uses collision boxes. Project the last part of the ray onto the visible mesh.
    this.surfaceRay.set(from, direction.normalize());
    this.surfaceRay.near = Math.max(0, distance - 6);
    this.surfaceRay.far = distance + 6;
    const hit = this.surfaceRay.intersectObjects(this.worldGroup.children.filter(o => o.isMesh), false)[0];
    if (!hit?.face) return;
    const matrix = hit.object.matrixWorld.clone();
    if (hit.instanceId != null) {
      const instance = new THREE.Matrix4();
      hit.object.getMatrixAt(hit.instanceId, instance);
      matrix.multiply(instance);
    }
    const normal = hit.face.normal.clone().applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(matrix));
    if (normal.dot(direction) > 0) normal.negate();
    const stamp = new THREE.Object3D();
    stamp.position.copy(hit.point).addScaledVector(normal, 0.015);
    stamp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
    stamp.rotateZ(Math.random() * Math.PI * 2);
    stamp.updateMatrix();
    const marks = this.impactMarks;
    marks.setMatrixAt(this.nextMark, stamp.matrix);
    this.nextMark = (this.nextMark + 1) % marks.instanceMatrix.count;
    marks.count = Math.min(marks.count + 1, marks.instanceMatrix.count);
    marks.instanceMatrix.needsUpdate = true;
    this.addImpact(stamp.position);
  }

  addImpact(pos) {
    if (!this.particlesEnabled || !pos) return;
    const spr = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: this.glowTex, transparent: true, opacity: 0.9, depthWrite: false }),
    );
    spr.position.set(pos.x, pos.y, pos.z);
    spr.scale.setScalar(2.4);
    this.scene.add(spr);
    this.particles.push({ mesh: spr, until: performance.now() + 450 });
  }

  render(dt, self, input, playing) {
    const now = performance.now();
    this.time += dt;
    this.fpsAccum += dt;
    this.fpsFrames += 1;
    if (this.fpsAccum >= 0.5) {
      this.fps = Math.round(this.fpsFrames / this.fpsAccum);
      this.fpsAccum = 0;
      this.fpsFrames = 0;
    }

    const blend = 1 - Math.exp(-dt * 28);
    for (const av of this.avatars.values()) {
      const p = av.target;
      const pos = av.root.position;
      pos.x += (p.x - pos.x) * blend;
      pos.y += (p.y - pos.y) * blend;
      pos.z += (p.z - pos.z) * blend;
      const angle = p.yaw - av.root.rotation.y;
      av.root.rotation.y += Math.atan2(Math.sin(angle), Math.cos(angle)) * blend;
    }
    // Update tracers & particles
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const t = this.tracers[i];
      const step = t.speed * dt;
      t.mesh.position.addScaledVector(t.dir, step);
      t.remaining -= step;
      if (now >= t.until || t.remaining <= 0) {
        this.scene.remove(t.mesh);
        t.mesh.geometry.dispose();
        t.mesh.material.dispose();
        this.tracers.splice(i, 1);
      }
    }
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      if (now >= pt.until) {
        this.scene.remove(pt.mesh);
        pt.mesh.material.dispose();
        this.particles.splice(i, 1);
      }
    }

    if (playing && self) {
      const aimFactor = 1 - (self.aimVal ?? 1);
      const wpn = getWeapon(self);
      const targetZoom = 1 + ((wpn.zoom || 1) - 1) * aimFactor;
      this.camera.fov = this.baseFov / targetZoom;
      this.camera.updateProjectionMatrix();

      this.camera.position.set(self.x, self.y + eyeHeight(self), self.z);
      // Ease ordinary prediction corrections; never drop the offset suddenly
      // merely because a late snapshot required a larger correction.
      const correctionLength = this.cameraCorrection.length();
      const correctionStep = Math.min(correctionLength * (1 - Math.exp(-dt * 12)), 35 * dt);
      if (correctionLength > 0) this.cameraCorrection.multiplyScalar(1 - correctionStep / correctionLength);
      this.camera.position.add(this.cameraCorrection);
      this.camera.up.set(0, 1, 0);
      this.camera.rotation.set(
        input.pitch + (self.recoilPitchOffset || 0),
        input.yaw,
        0,
        'YXZ',
      );

      // Viewmodel positioning matching CubeShot weapon yOff/ge/xOff -> yOrg/zOrg/xOrg lerp
      const showFp = self.alive && this.showWeapons && !(wpn.scope && aimFactor > 0.75);
      this.fpWeaponGroup.visible = showFp;
      if (showFp) {
        this.ensureFirstPersonWeapon(self);
        const speedHoriz = Math.hypot(self.vx || 0, self.vz || 0);
        this.viewBob += dt * (speedHoriz > 0.02 ? 9 : 1.8);
        const bobX = Math.sin(this.viewBob) * 0.05 * (self.aimVal ?? 1);
        const bobY = Math.abs(Math.cos(this.viewBob)) * 0.05 * (self.aimVal ?? 1);
        this.recoilKick = Math.max(0, this.recoilKick - dt * 7);
        const reloadDip = self.reloadingUntil > Date.now() ? -0.9 : 0;

        this.fpWeaponGroup.position.set(
          wpn.xOff - (wpn.xOff - (wpn.xOrg || 0)) * aimFactor + bobX,
          wpn.yOff - (wpn.yOff - wpn.yOrg) * aimFactor + bobY + reloadDip,
          wpn.zOff - (wpn.zOff - wpn.zOrg) * aimFactor + this.recoilKick * 0.35,
        );
        this.fpWeaponGroup.rotation.set(
          this.recoilKick * 0.08 + (reloadDip * 0.35),
          0,
          reloadDip * 0.25,
        );
        if (this.fpMuzzleSprite && now > this.fpMuzzleUntil) {
          this.fpMuzzleSprite.visible = false;
        }
      }
    } else {
      // CubeShot rotating menu flyover camera (menuCamDist: 200, menuCamSpeed: 0.1)
      this.menuAngle += dt * 0.1;
      const dist = 200;
      const cx = Math.cos(this.menuAngle) * dist;
      const cz = Math.sin(this.menuAngle) * dist;
      this.camera.fov = this.baseFov;
      this.camera.updateProjectionMatrix();
      this.camera.position.set(cx, 95, cz);
      this.camera.lookAt(0, 12, 0);
      this.fpWeaponGroup.visible = false;
    }

    this.renderer.autoClear = true;
    this.renderer.render(this.scene, this.camera);
    if (playing && self?.alive && this.fpWeaponGroup.visible) {
      this.renderer.autoClear = false;
      this.renderer.clearDepth();
      this.renderer.render(this.gunScene, this.gunCamera);
    }
  }
}
