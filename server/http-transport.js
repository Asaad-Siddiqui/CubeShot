import { EventEmitter } from 'node:events';
import { randomBytes } from 'node:crypto';

// Same game protocol as /ws, carried by ordinary HTTP for hosts without upgrades.
export function registerHttpTransport(app, connect) {
  const connections = new Map();
  // Hidden browser tabs can throttle timers to one poll per minute.
  const idleTimeout = 120000;

  app.post('/api/connections', (_req, res) => {
    if (connections.size >= 128) return res.status(503).json({ error: 'Server is busy. Try again shortly.' });
    const id = randomBytes(24).toString('hex');
    const socket = new EventEmitter();
    Object.assign(socket, { readyState: 1, bufferedAmount: 0, lastSeen: Date.now(), queue: [] });
    socket.send = (payload) => {
      if (socket.readyState !== 1) return;
      const message = JSON.parse(payload);
      if (message.type === 'state') {
        // Only the latest snapshot matters; retain combat and chat events in order.
        const previous = socket.queue.findIndex((event) => event.type === 'state');
        if (previous !== -1) socket.queue.splice(previous, 1);
      }
      if (socket.queue.length >= 256) {
        // A stalled poll or background tab can accumulate old combat effects.
        // Bound memory without removing the player; state carries current health,
        // ammo, and respawn status once requests resume.
        const disposable = socket.queue.findIndex((event) => !['welcome', 'state', 'roundStart', 'roundEnd', 'error'].includes(event.type));
        socket.queue.splice(Math.max(0, disposable), 1);
      }
      socket.queue.push(message);
    };
    socket.close = () => {
      if (socket.readyState === 3) return;
      socket.readyState = 3;
      socket.queue.length = 0;
      connections.delete(id);
      socket.emit('close');
    };
    connections.set(id, socket);
    connect(socket);
    res.set('Cache-Control', 'no-store').status(201).json({ id });
  });

  app.post('/api/connections/:id', (req, res) => {
    res.set('Cache-Control', 'no-store');
    const socket = connections.get(req.params.id);
    if (!socket) return res.status(410).json({ error: 'Connection expired. Join again.' });
    const messages = req.body?.messages;
    if (!Array.isArray(messages) || messages.length > 64 || messages.some((m) => !m || typeof m !== 'object' || Array.isArray(m))) {
      return res.status(400).json({ error: 'Expected up to 64 game messages.' });
    }
    const requestId = req.body.requestId;
    if (requestId !== undefined && (!Number.isSafeInteger(requestId) || requestId < 1)) {
      return res.status(400).json({ error: 'Expected a positive requestId.' });
    }
    socket.lastSeen = Date.now();
    if (requestId !== undefined && socket.lastRequestId === requestId) {
      return res.json(socket.lastResponse);
    }
    if (requestId !== undefined && requestId !== (socket.lastRequestId || 0) + 1) {
      return res.status(409).json({ error: 'Game messages arrived out of order.' });
    }
    for (const message of messages) {
      if (socket.readyState !== 1) break;
      socket.emit('message', JSON.stringify(message));
    }
    if (socket.readyState !== 1) return res.status(410).json({ error: 'Connection closed. Join again.' });
    const response = { messages: socket.queue.splice(0) };
    if (requestId !== undefined) {
      socket.lastRequestId = requestId;
      socket.lastResponse = response;
    }
    res.json(response);
  });

  app.delete('/api/connections/:id', (req, res) => {
    connections.get(req.params.id)?.close();
    res.set('Cache-Control', 'no-store').json({ ok: true });
  });

  const cleanup = setInterval(() => {
    const cutoff = Date.now() - idleTimeout;
    for (const socket of connections.values()) if (socket.lastSeen < cutoff) socket.close();
  }, 5000);
  cleanup.unref();
}
