# CubeShot.io Arena Clone

1:1 multiplayer browser FPS built with Three.js, WebSockets, Express, and authentic CubeShot.io assets, classes, weapons, maps, physics, and UI.

## Features
- **Exact UI & HUD**: Svelte-style CubeShot menu (`Classes`, `Account`, `Servers`, `Settings`, `How to Play`, `About Game`, `FAQ`), pulsing `Click to play`, `#ROOMID` / `?room=` invite support, top-left round clock & FPS/Ping readout, killfeed with flipped weapon silhouettes, health bar & blood vignette, ammo counter with bullet icon, sniper scope reticle, hitmarkers, floating damage numbers, medal/XP rewards, `TAB` scoreboard, and `VICTORY` / `DEFEAT` Endboard podium.
- **Authentic Classes & Weapons**:
  - **Soldier** (100 HP, 1.05x speed): Assault Rifle / Pistol
  - **Hitman** (60 HP, 1.0x speed): Sniper Rifle / Pistol
  - **Fighter** (80 HP, 1.22x speed): Submachine Gun
  - **Gunner** (150 HP, 1.0x speed): Light Machine Gun
  - **Shotty** (100 HP, 1.0x speed): Shotgun / Pistol
  - **Pirate** (100 HP, 1.0x speed): Revolver
- **Maps & Modes**: `CubeTown` and `Temple` built with original geometry, ladders, OBJ props (`crate_0`, `barrel_0`, `stack_0`, `vehicle_0`), OBJ weapon viewmodels (`weapon_1..7.obj` + textures), and authentic Web Audio MP3 SFX across **Free for All (FFA)** and **Team Deathmatch (TDM)** with EU/NA server lobbies, private rooms, and optional AI bots.

## Commands
- `npm run build` — Build frontend bundle & copy `public/` into `dist/`.
- `npm start` — Run server in production mode on port 3000 (override with `PORT`).
- `npm test` — Run Node unit & API integration tests.
- `npm run test:e2e` — Run headless Chromium Playwright E2E suite.
- `npm run test:respawn` — Verify the death countdown, lobby, and click-to-respawn flow on desktop and touch.
- `npm run test:damage` — Verify damage-overlay cleanup across hits, death, respawn, and round changes.
- `npm run test:connection` — Verify recovery from failed HTTP requests without leaving the match or repeating actions.
- `npm run test:latency` — Verify movement with 900ms simulated latency and automatic fallback when WebSockets are blocked.

After death, wait for the respawn cooldown to finish. The lobby then appears; click **Click to respawn** to rejoin the same room with your current score. You can change class while waiting in the lobby. Bots respawn automatically.

Gameplay tries WebSockets first on every host, allowing movement and state updates to travel independently without HTTP polling delays or request limits. If the initial connection fails or takes over four seconds, it falls back to HTTP polling capped at four requests per second, slowing further on rate limits. Append `?transport=http` to force the fallback for testing. Set `TEST_HTTP_TRANSPORT=1` when running the browser or respawn suite to verify that path. Deploy source files with `package.json` at the archive root; Embarko runs the existing build/start scripts. Runtime player data stays under `DATA_DIR` and must not be included in deployment archives.
