// A WebSocket-shaped transport that also works through HTTP-only hosting proxies.
export class HttpTransport extends EventTarget {
  readyState = 0;
  pending = [];
  id = null;
  timer = null;
  inFlight = false;
  controller = new AbortController();
  requestId = 0;
  pollInterval = 250;
  lastExchangeAt = -Infinity;

  constructor(url) {
    super();
    const endpoint = new URL(url);
    endpoint.protocol = endpoint.protocol === 'wss:' ? 'https:' : 'http:';
    this.base = endpoint.origin + '/api/connections';
    this.onPageHide = () => this.close();
    window.addEventListener('pagehide', this.onPageHide);
    this.open();
  }

  async open() {
    try {
      const { id } = await this.request(this.base, { method: 'POST' });
      this.id = id;
      if (this.readyState === 3) { this.removeConnection(); return; }
      this.readyState = 1;
      this.dispatchEvent(new Event('open'));
      this.schedule(0);
    } catch {
      this.close();
    }
  }

  async request(url, options) {
    const started = Date.now();
    let attempts = 0;
    while (this.readyState !== 3) {
      try {
        const response = await fetch(url, {
          ...options, cache: 'no-store',
          signal: AbortSignal.any([this.controller.signal, AbortSignal.timeout(Math.max(1, Math.min(8000, 30000 - (Date.now() - started))))]),
        });
        if (!response.ok) {
          const error = new Error(`Game connection request failed (${response.status})`);
          error.retryable = [408, 425, 429].includes(response.status) || response.status >= 500;
          if (response.status === 429) this.pollInterval = Math.min(1000, this.pollInterval * 2);
          const retryAfter = response.headers.get('Retry-After');
          if (retryAfter) {
            const seconds = Number(retryAfter);
            error.retryAfter = Number.isFinite(seconds) ? seconds * 1000 : Date.parse(retryAfter) - Date.now();
          }
          throw error;
        }
        return await response.json();
      } catch (error) {
        const remaining = 30000 - (Date.now() - started);
        if (this.readyState === 3 || error.retryable === false || remaining <= 0) throw error;
        const backoff = Math.min(2000, 250 * 2 ** attempts++);
        const delay = Math.min(remaining, Math.max(backoff, error.retryAfter || 0));
        await new Promise(resolve => {
          const done = () => {
            clearTimeout(timer);
            this.controller.signal.removeEventListener('abort', done);
            resolve();
          };
          const timer = setTimeout(done, delay);
          this.controller.signal.addEventListener('abort', done, { once: true });
        });
      }
    }
    throw new Error('Game connection closed');
  }

  send(payload) {
    if (this.readyState !== 1) throw new Error('Game connection is not open');
    const message = JSON.parse(payload);
    if (message.type === 'input' || message.type === 'ping') {
      const oldInput = this.pending.findIndex((m) => m.type === message.type);
      if (oldInput !== -1) this.pending.splice(oldInput, 1);
    }
    this.pending.push(message);
    if (this.pending.length > 128) {
      // A slow request must not disconnect the player as frame input accumulates.
      const disposable = this.pending.findIndex((m) => ['shoot', 'ping', 'input'].includes(m.type));
      this.pending.splice(Math.max(0, disposable), 1);
    }
    if (!this.inFlight) this.schedule(0);
  }

  schedule(delay) {
    clearTimeout(this.timer);
    const pacedDelay = Math.max(delay, this.lastExchangeAt + this.pollInterval - Date.now());
    if (this.readyState === 1 && !this.inFlight) this.timer = setTimeout(() => this.exchange(), pacedDelay);
  }

  async exchange() {
    if (this.readyState !== 1 || this.inFlight) return;
    this.inFlight = true;
    this.lastExchangeAt = Date.now();
    try {
      // Retain this exact batch across retries. The server caches its response so
      // a lost response cannot repeat a shot, chat message, or respawn request.
      const { messages } = await this.request(`${this.base}/${this.id}`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requestId: ++this.requestId, messages: this.pending.splice(0, 64) }),
      });
      for (const message of messages) {
        if (this.readyState !== 1) break;
        this.dispatchEvent(new MessageEvent('message', { data: JSON.stringify(message) }));
      }
    } catch {
      this.close();
    } finally {
      this.inFlight = false;
      this.schedule(this.pending.length ? 0 : 33);
    }
  }

  removeConnection() {
    if (this.id) fetch(`${this.base}/${this.id}`, { method: 'DELETE', keepalive: true }).catch(() => {});
  }

  close() {
    if (this.readyState === 3) return;
    this.readyState = 3;
    clearTimeout(this.timer);
    this.controller.abort();
    this.pending.length = 0;
    window.removeEventListener('pagehide', this.onPageHide);
    this.removeConnection();
    // Native WebSocket close events are asynchronous, including intentional leaves.
    queueMicrotask(() => this.dispatchEvent(new Event('close')));
  }
}
