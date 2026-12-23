// Voice clips are bundled MP3s; sound effects are made on the fly. If a clip is ever missing the device voice is tried.
import { clipId } from './util.js';
import { set } from './store.js';
let ctx = null, bus = null, now = null, token = 0; const cache = new Map();
export function wake() {
  const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
  if (!ctx) { ctx = new A(); bus = ctx.createDynamicsCompressor(); bus.connect(ctx.destination); }
  if (ctx.state !== 'running') ctx.resume().catch(() => {});
}
async function load(lang, text) {
  const id = clipId(lang, text); if (cache.has(id)) return cache.get(id);
  const p = fetch(`audio/${id}.mp3`).then((r) => { if (!r.ok) throw new Error('no clip'); return r.arrayBuffer(); }).then((b) => new Promise((ok, no) => ctx.decodeAudioData(b, ok, no))).catch(() => { cache.delete(id); return null; });
  cache.set(id, p); if (cache.size > 90) cache.delete(cache.keys().next().value); return p;
}
export const warm = (list) => { if (ctx) (list || []).forEach(([l, t]) => t && load(l, t)); };
export function hush() { token++; if (now) { try { now.stop(); } catch (e) { /* already ended */ } now = null; } if (window.speechSynthesis) speechSynthesis.cancel(); document.body.classList.remove('talking'); }
function device(lang, text) {
  return new Promise((done) => { const S = window.speechSynthesis; if (!S) return done(); const u = new SpeechSynthesisUtterance(text); u.lang = { en: 'en-IN', hi: 'hi-IN', te: 'te-IN' }[lang]; u.rate = 0.85; const t = setTimeout(done, 6000); u.onend = u.onerror = () => { clearTimeout(t); done(); }; S.speak(u); });
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// Says each [language, text] in turn. Resolves true if it was not interrupted.
export async function say(list, each) {
  hush(); const me = token; list = (list || []).filter((x) => x && x[1]);
  if (!set.sound || !ctx) { if (each) list.forEach((_, i) => each(i)); await wait(list.length ? 500 : 0); return me === token; }
  document.body.classList.add('talking'); warm(list);
  for (let i = 0; i < list.length; i++) {
    if (me !== token) return false; const buf = await load(...list[i]); if (me !== token) return false; if (each) each(i);
    if (!buf) await device(...list[i]);
    else await new Promise((done) => { const s = ctx.createBufferSource(); s.buffer = buf; s.connect(bus); const t = setTimeout(done, buf.duration * 1000 + 700); s.onended = () => { clearTimeout(t); done(); }; now = s; s.start(); });
    if (me !== token) return false; await wait(120);
  }
  if (me === token) document.body.classList.remove('talking'); return me === token;
}
function note(f, at, len, type = 'sine', vol = 0.16, to) {
  if (!ctx || !set.sound || ctx.state !== 'running') return; const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(bus); o.start(t); o.stop(t + len + 0.02);
}
const SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319];
export const sfx = {
  tap: () => note(420, 0, 0.07, 'triangle', 0.1), pop: () => note(700, 0, 0.09, 'square', 0.05, 180),
  right: (k = 0) => { const s = Math.min(k, 4); note(SCALE[s], 0, 0.18, 'triangle'); note(SCALE[s + 2], 0.1, 0.3, 'triangle'); },
  oops: () => note(260, 0, 0.22, 'sine', 0.12, 190), snap: () => { note(330, 0, 0.05, 'square', 0.05); note(660, 0.04, 0.09, 'triangle', 0.12); },
  win: () => [0, 2, 3, 5, 3, 5, 7].forEach((n, i) => note(SCALE[n], i * 0.13, 0.32, 'triangle', 0.15)), gift: () => [0, 1, 2, 3, 4, 5, 6, 7].forEach((n, i) => note(SCALE[n] * 1.5, i * 0.05, 0.25, 'sine', 0.09)),
  key: (i) => { note([262, 330, 392, 523, 659, 784][i], 0, 0.45, 'triangle', 0.2); note([524, 660, 784, 1046, 1318, 1568][i], 0, 0.3, 'sine', 0.06); }, hop: () => note(300, 0, 0.12, 'sine', 0.14, 620),
};
