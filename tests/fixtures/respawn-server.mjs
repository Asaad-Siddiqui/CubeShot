// Test-only IPC controls; the production server exposes no elimination endpoint.
import '../../server/index.js';
import { rooms, joinRoom, leaveRoom, handleMessage, tickRoom } from '../../server/arena.js';

process.on('message', ({ requestId, type, playerId }) => {
  try {
    const room = [...rooms.values()].find((r) => r.players.has(playerId));
    if (!room) throw new Error('Test player not found');
    const player = room.players.get(playerId);
    if (type === 'eliminate') {
      const attacker = joinRoom(room, null, null, 'soldier');
      Object.assign(attacker, { x: -237, y: 0, z: -124, yaw: 0, pitch: 0, spread: 0, lastShot: 0 });
      Object.assign(player, { x: -237, y: 0, z: -145, health: 1, spawnShield: 0, score: 175 });
      handleMessage(room, attacker, { type: 'shoot' });
      leaveRoom(room, attacker.id);
      if (player.alive) throw new Error('Test elimination missed');
    } else if (type === 'rotate') {
      room.ends = Date.now() - 1;
      tickRoom(room);
      room.restartAt = Date.now() - 1;
      tickRoom(room);
    }
    process.send({ requestId, player: {
      alive: player.alive, deaths: player.deaths, score: player.score,
      respawnAt: player.respawnAt, classId: player.classId, map: room.map.id,
    } });
  } catch (error) {
    process.send({ requestId, error: error.message });
  }
});
