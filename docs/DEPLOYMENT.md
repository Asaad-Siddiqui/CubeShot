# Live deployment and multiplayer performance

The existing app is `cubeshot-clone` at https://cubeshot-clone.embarko.app. Its stable app ID is recorded in `embarko.json`. Deploy the source folder with the saved Embarko credentials; the host runs the build and start scripts. Player records use the host-provided `DATA_DIR`.

## Transport choice

The current deployment accepts WebSocket upgrades at `/ws`. This was verified directly even though Embarko's general prerequisites currently list WebSockets as unsupported. The client tests availability at runtime: `GameTransport` first opens a WebSocket and falls back to `HttpTransport` if that initial connection fails or takes over four seconds.

The previous HTTP-only implementation sent movement polls as quickly as each request could finish. The live host returned HTTP 429 with `Too many requests to this app. Try again shortly.` Serial request/response exchanges also delayed input behind earlier responses. WebSockets avoid both the repeated HTTP requests and that dependency. The HTTP fallback is paced to at most four requests per second and slows further on rate limits.

## Movement correction

An authoritative position received late is normally behind the locally predicted position. Replay unacknowledged input before deciding how to correct that difference. Preserve prediction across ordinary late snapshots; reset it for death, respawn, class changes, and new rounds. Camera correction eases toward the authoritative result with a bounded correction speed. Resetting a camera offset because it exceeds a small distance causes visible snaps.

## Verification

- `npm run test:latency` simulates 900ms WebSocket round trips, checks camera movement, and blocks WebSockets to verify automatic, paced HTTP fallback.
- `npm run test:connection` forces dropped responses, stalled requests, rate limits, and temporary server errors through the HTTP fallback.
- `TEST_BASE_URL=https://cubeshot-clone.embarko.app node tests/deployment.mjs` checks the deployed bundle and two-player WebSocket gameplay. Set `TEST_CONNECTION_SOAK=90` for a longer session with browser ping measurements and incoming snapshot counts.
- The read-only `window.CubeShot.snapshot()` exposes the selected `transport`, `pingMs`, player state, and camera position. Browser ping includes that browser's network path and main-thread scheduling; measurements from a different machine can differ.
