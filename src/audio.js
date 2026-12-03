export class GameAudio {
  constructor() {
    this.ctx = null;
    this.buffers = new Map();
    this.loading = new Map();
    this.ambientSource = null;
    this.ambientGain = null;
    this.settings = {
      enabled: true,
      volume: 40,
      shoot_volume: 40,
      reload_volume: 25,
      ambiance_volume: 40,
    };
  }

  init() {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.preloadAll();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.updateAmbient();
  }

  applySettings(soundSettings) {
    if (!soundSettings) return;
    Object.assign(this.settings, soundSettings);
    this.updateAmbient();
  }

  masterMult() {
    if (!this.settings.enabled) return 0;
    return Math.max(0, Math.min(1, (this.settings.volume ?? 40) / 100));
  }

  preloadAll() {
    const names = [
      'weapon_1', 'weapon_2', 'weapon_3', 'weapon_4', 'weapon_5', 'weapon_6', 'weapon_7',
      'hit_0', 'headshot_0', 'impact_0', 'reload_1', 'reload_2', 'jump_0', 'jump_1',
      'case_0', 'case_1', 'ambient_1',
    ];
    for (const name of names) {
      this.load(name).catch(() => {});
    }
  }

  async load(name) {
    if (!this.ctx) return null;
    if (this.buffers.has(name)) return this.buffers.get(name);
    if (this.loading.has(name)) return this.loading.get(name);
    const p = fetch(`/sound/${name}.mp3`)
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((buf) => (buf ? this.ctx.decodeAudioData(buf) : null))
      .then((decoded) => {
        if (decoded) this.buffers.set(name, decoded);
        return decoded;
      })
      .catch(() => null);
    this.loading.set(name, p);
    return p;
  }

  playBuffer(name, gainVal = 0.4, rate = 1, loop = false) {
    if (!this.ctx || !this.settings.enabled || gainVal <= 0.001) return null;
    const buf = this.buffers.get(name);
    if (!buf) {
      this.load(name).catch(() => {});
      return null;
    }
    try {
      const src = this.ctx.createBufferSource();
      src.buffer = buf;
      src.playbackRate.value = rate;
      src.loop = loop;
      const g = this.ctx.createGain();
      g.gain.value = Math.max(0, Math.min(1, gainVal * this.masterMult()));
      src.connect(g).connect(this.ctx.destination);
      src.start();
      return { src, gain: g };
    } catch {
      return null;
    }
  }

  updateAmbient() {
    if (!this.ctx) return;
    const vol = ((this.settings.ambiance_volume ?? 40) / 100) * this.masterMult() * 0.25;
    if (vol <= 0.001) {
      if (this.ambientGain) this.ambientGain.gain.value = 0;
      return;
    }
    if (this.ambientGain) {
      this.ambientGain.gain.value = vol;
      return;
    }
    this.load('ambient_1').then((buf) => {
      if (!buf || !this.ctx || this.ambientSource) return;
      try {
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const g = this.ctx.createGain();
        g.gain.value = vol;
        src.connect(g).connect(this.ctx.destination);
        src.start();
        this.ambientSource = src;
        this.ambientGain = g;
      } catch {}
    });
  }

  shot(weapon, distance = 0) {
    if (!this.ctx || !this.settings.enabled) return;
    const shootVol = (this.settings.shoot_volume ?? 40) / 100;
    const distScale = distance > 0 ? Math.max(0.05, 0.55 * (1 - Math.min(1, distance / 420))) : 1;
    const played = this.playBuffer(weapon.sound || 'weapon_2', shootVol * distScale, 0.96 + Math.random() * 0.08);
    if (!played) {
      this.tone(weapon.id === 'sniper' ? 95 : 160, 0.12, 'triangle', 0.14 * shootVol * distScale);
    }
    if (distance === 0 && weapon.ejectShell) {
      setTimeout(() => this.playBuffer(Math.random() < 0.5 ? 'case_0' : 'case_1', shootVol * 0.2), 140);
    }
  }

  hit(killed, headshot = false) {
    if (!this.ctx || !this.settings.enabled) return;
    const name = headshot ? 'headshot_0' : 'hit_0';
    if (!this.playBuffer(name, 0.45)) {
      this.tone(killed || headshot ? 980 : 650, killed ? 0.18 : 0.07, 'triangle', 0.13);
    }
  }

  impact() {
    this.playBuffer('impact_0', 0.25);
  }

  reload(stage = 1) {
    const reloadVol = (this.settings.reload_volume ?? 25) / 100;
    if (!this.playBuffer(stage === 2 ? 'reload_2' : 'reload_1', reloadVol)) {
      this.tone(stage === 2 ? 320 : 210, 0.08, 'square', 0.04 * reloadVol);
    }
  }

  jump() {
    this.playBuffer(Math.random() < 0.5 ? 'jump_0' : 'jump_1', 0.18);
  }

  click() {
    this.tone(650, 0.035, 'sine', 0.06);
  }

  tone(frequency, duration, type = 'sine', volume = 0.08) {
    if (!this.ctx || !this.settings.enabled || !this.masterMult()) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, frequency * 0.4), now + duration);
      gain.gain.setValueAtTime(volume * this.masterMult(), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {}
  }
}
