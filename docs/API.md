# CubeShot.io Clone — API & WebSocket Reference

## CubeShot-Compatible Matchmaker Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/list` | Lists public servers (`host`, `id`, `mapIndex`, `maxPlayers`, `modeIndex`, `players`, `region`, `map`, `mode`). |
| `GET` | `/getServer` | Selects an open room by optional `?id=`, `?region=` (`EU`/`NA`), `?mode=` (`ffa`/`tdm`), or `?map=` (`cubetown`/`temple`). |
| `GET` | `/ping` | Returns `{ time, region }` server latency timestamp. |
| `GET` | `/streams` | Returns live streams metadata list. |

## REST API

- `GET /api/health` — Returns `{ ok, players, rooms, uptime }`.
- `GET /api/config` — Returns maps (`CubeTown`, `Temple`), modes (`ffa`, `tdm`), regions (`EU`, `NA`), 6 classes (`Soldier`, `Hitman`, `Fighter`, `Gunner`, `Shotty`, `Pirate`), 7 weapons, and default settings.
- `POST /api/auth/guest` — Creates a guest profile + 30-day session token (`{ name? }`).
- `POST /api/auth/register` — Upgrades guest session or registers new account (`{ username, password }`).
- `POST /api/auth/login` — Signs in with `{ username, password }`.
- `POST /api/auth/logout` — Revokes current Bearer token.
- `GET /api/profile` — Returns authenticated profile stats.
- `PATCH /api/profile` — Renames display name (`{ name }`).
- `GET /api/leaderboard` — Returns top 50 players sorted by XP.
- `GET /api/rooms` — Lists public rooms.
- `POST /api/matchmake` — Finds or spawns a matching room (`{ mode, map, region }`).
- `POST /api/rooms` — Creates a custom or private room (`{ name, mode, map, region, bots, private }`). Bots default to off. Pass `"bots": true` to enable them for this room. Quick play selects human-only rooms.
- `GET /api/rooms/:code` — Looks up a specific room summary by code.

## WebSocket Protocol (`/ws`)

All deployments first try WebSockets for continuous input and snapshots. If the initial connection fails or does not open within four seconds, the client uses the same messages over HTTP. `?transport=http` forces the fallback. HTTP polls are paced to at most four per second and slow further after rate limits; sending input does not bypass that pacing. Read-only browser diagnostics expose the selected transport and measured ping through `window.CubeShot.snapshot()`.

- `POST /api/connections` — Opens a connection and returns `{ id }`. Treat the random connection ID as a private session handle.
- `POST /api/connections/:id` — Sends `{ requestId, messages: [...] }` (up to 64) and receives `{ messages: [...] }`. Start `requestId` at 1 and increment it for each new batch. Retry a failed batch with the same ID and messages: the server returns its cached response without applying actions twice. Legacy clients can omit the ID. Continue polling while connected; an empty batch retrieves queued events. Older state snapshots are replaced with the newest; combat/chat events retain their order. The queue holds at most 256 events; if polling stalls, older effects are discarded while preserving current state and match lifecycle events where possible.
- `DELETE /api/connections/:id` — Disconnects and leaves the match. Connections also expire after two minutes without a poll, allowing for background tab timer throttling. The HTTP client times out stalled requests after eight seconds and retries network failures and HTTP 408/425/429/5xx responses for up to 30 seconds while retaining its existing connection. Expired sessions and other terminal errors still close the connection.

Client messages:
- `join`: `{ type: 'join', token, name, classId, room?, mode?, map?, region? }`
- `input`: `{ type: 'input', seq, input: { x, z, yaw, pitch, jump, crouch, aim } }`
- `shoot`: `{ type: 'shoot', yaw, pitch }`
- `reload`: `{ type: 'reload' }`
- `weapon`: `{ type: 'weapon', slot }`
- `class`: `{ type: 'class', classId }` (applies on respawn)
- `respawn`: `{ type: 'respawn', classId? }` (human players only; accepted after the death cooldown while the round is active)
- `chat`: `{ type: 'chat', text }`
- `ping`: `{ type: 'ping', at }`
- `leave`: `{ type: 'leave' }`

Server events:
- `welcome`, `state`, `shot`, `hit`, `damaged`, `reward`, `kill`, `chat`, `roundEnd`, `roundStart`, `pong`, `error`.

After elimination, self snapshots include `respawnAt` (server timestamp) and `respawnIn` (remaining milliseconds). When the cooldown finishes, the client shows the lobby and waits for Click to respawn. The player remains dead and connected to the same room until a `respawn` request, preserving their score and team. A later `state` confirms the spawn with `self.alive: true`. Bots respawn automatically. Round rotation does not automatically spawn a human waiting in the lobby.
