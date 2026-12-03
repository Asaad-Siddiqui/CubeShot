import fs from 'node:fs';
import path from 'node:path';
import { randomBytes, randomUUID, scryptSync, timingSafeEqual, createHash } from 'node:crypto';

const directory = path.resolve(process.env.DATA_DIR || 'data');
fs.mkdirSync(directory, { recursive: true });
const filename = path.join(directory, 'players.json');
let data = { players: [], sessions: {} };
if (fs.existsSync(filename)) data = JSON.parse(fs.readFileSync(filename, 'utf8'));
let dirty = false;
export function save() {
  if (!dirty) return;
  fs.writeFileSync(filename + '.tmp', JSON.stringify(data, null, 2));
  fs.renameSync(filename + '.tmp', filename); dirty = false;
}
setInterval(save, 10000).unref();
export const cleanName = (value) => String(value || '').replace(/[^\p{L}\p{N}_ .-]/gu, '').trim().slice(0, 20);
const hashToken = (t) => createHash('sha256').update(t).digest('hex');
export function publicProfile(p) {
  return { id: p.id, name: p.name, registered: !!p.username, kills: p.kills, deaths: p.deaths, wins: p.wins, matches: p.matches, shots: p.shots, hits: p.hits, xp: p.xp, level: 1 + Math.floor(p.xp / 1000), createdAt: p.createdAt };
}
function issue(p) {
  const token = randomBytes(32).toString('hex');
  data.sessions[hashToken(token)] = { playerId: p.id, expires: Date.now() + 1000 * 60 * 60 * 24 * 30 };
  dirty = true; save(); return { token, profile: publicProfile(p) };
}
export function authenticate(token) {
  if (typeof token !== 'string' || token.length !== 64) return null;
  const s = data.sessions[hashToken(token)];
  return s && s.expires > Date.now() ? data.players.find(p => p.id === s.playerId) : null;
}
export function guest(name) {
  const p = { id: randomUUID(), name: cleanName(name) || `Guest${Math.floor(Math.random() * 9000 + 1000)}`, createdAt: Date.now(), kills: 0, deaths: 0, wins: 0, matches: 0, shots: 0, hits: 0, xp: 0 };
  data.players.push(p); dirty = true; return issue(p);
}
export function register(username, password, existing) {
  username = String(username || '').trim().toLowerCase();
  if (!/^[a-z0-9_]{3,20}$/.test(username)) throw new Error('Use 3–20 letters, numbers, or underscores for your username.');
  if (typeof password !== 'string' || password.length < 8 || password.length > 128) throw new Error('Your password needs 8–128 characters.');
  if (data.players.some(p => p.username === username)) throw new Error('That username is already taken.');
  const p = existing && !existing.username ? existing : authenticate(guest(username).token);
  p.username = username; p.name = cleanName(p.name) || username;
  p.salt = randomBytes(16).toString('hex'); p.password = scryptSync(password, p.salt, 64).toString('hex');
  dirty = true; return issue(p);
}
export function login(username, password) {
  const p = data.players.find(p => p.username === String(username || '').toLowerCase().trim());
  if (typeof password !== 'string' || password.length > 128) throw new Error('Incorrect username or password.');
  if (!p || !timingSafeEqual(Buffer.from(p.password, 'hex'), scryptSync(password, p.salt, 64))) throw new Error('Incorrect username or password.');
  return issue(p);
}
export function logout(token) { if (token) { delete data.sessions[hashToken(token)]; dirty = true; } }
export function rename(p, name) { p.name = cleanName(name) || p.name; dirty = true; return publicProfile(p); }
export function record(p, changes) { if (!p) return; for (const [k, v] of Object.entries(changes)) if (typeof p[k] === 'number') p[k] += v; dirty = true; }
export function leaderboard() { return data.players.filter(p => p.matches || p.kills).sort((a, b) => b.xp - a.xp).slice(0, 50).map(publicProfile); }
