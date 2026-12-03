import { HttpTransport } from './http-transport.js';

// Prefer a persistent connection so input and snapshots never wait on an HTTP
// round trip. Fall back only if the initial WebSocket connection cannot open.
export class GameTransport extends EventTarget {
  readyState = 0;
  transportName = 'connecting';
  socket = null;
  timer = null;

  constructor(url, { httpOnly = false } = {}) {
    super();
    this.url = url;
    if (httpOnly) this.useHttp();
    else {
      try {
        const socket = new WebSocket(url);
        this.attach(socket, 'websocket');
        this.timer = setTimeout(() => this.useHttp(socket), 4000);
      } catch {
        this.useHttp();
      }
    }
  }

  attach(socket, name) {
    this.socket = socket;
    socket.addEventListener('open', () => {
      if (this.socket !== socket || this.readyState === 3) return;
      clearTimeout(this.timer);
      this.readyState = 1;
      this.transportName = name;
      this.dispatchEvent(new Event('open'));
    });
    socket.addEventListener('message', event => {
      if (this.socket === socket && this.readyState === 1) {
        this.dispatchEvent(new MessageEvent('message', { data: event.data }));
      }
    });
    socket.addEventListener('error', () => {
      if (this.socket === socket && this.readyState === 0 && name === 'websocket') this.useHttp(socket);
    });
    socket.addEventListener('close', () => {
      if (this.socket !== socket || this.readyState === 3) return;
      if (this.readyState === 0 && name === 'websocket') this.useHttp(socket);
      else this.close();
    });
  }

  useHttp(previous = this.socket) {
    if (this.readyState !== 0 || this.socket !== previous) return;
    clearTimeout(this.timer);
    this.socket = null;
    previous?.close();
    this.attach(new HttpTransport(this.url), 'http');
  }

  send(payload) {
    if (this.readyState !== 1) throw new Error('Game connection is not open');
    this.socket.send(payload);
  }

  close() {
    if (this.readyState === 3) return;
    this.readyState = 3;
    clearTimeout(this.timer);
    this.socket?.close();
    queueMicrotask(() => this.dispatchEvent(new Event('close')));
  }
}
