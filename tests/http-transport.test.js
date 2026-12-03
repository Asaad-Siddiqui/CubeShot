import { test } from 'node:test';
import assert from 'node:assert/strict';
import { registerHttpTransport } from '../server/http-transport.js';

test('a backlog of combat events stays bounded without disconnecting the player', () => {
  const routes = new Map();
  let socket;
  registerHttpTransport({
    post(route, handler) { routes.set(`POST ${route}`, handler); },
    delete(route, handler) { routes.set(`DELETE ${route}`, handler); },
  }, connection => { socket = connection; });
  const response = () => ({
    code: 200, body: null,
    set() { return this; },
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; return this; },
  });
  const created = response();
  routes.get('POST /api/connections')({}, created);
  const send = message => socket.send(JSON.stringify(message));
  send({ type: 'welcome', id: 'player-one' });
  for (let index = 0; index < 400; index++) {
    send({ type: 'shot', index });
    send({ type: 'state', self: { health: index } });
  }
  assert.equal(socket.readyState, 1);
  assert.equal(socket.queue.length, 256);
  const polled = response();
  routes.get('POST /api/connections/:id')({ params: { id: created.body.id }, body: { messages: [], requestId: 1 } }, polled);
  assert.equal(polled.code, 200);
  assert.ok(polled.body.messages.some(message => message.type === 'welcome'));
  assert.equal(polled.body.messages.find(message => message.type === 'state').self.health, 399);
  assert.equal(polled.body.messages.filter(message => message.type === 'state').length, 1);
  assert.ok(polled.body.messages.some(message => message.type === 'shot' && message.index === 399));
  routes.get('DELETE /api/connections/:id')({ params: { id: created.body.id } }, response());
  assert.equal(socket.readyState, 3);
});
