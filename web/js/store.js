// Everything stays on this device. Nothing is ever sent anywhere.
import { WORLDS, LEVELS } from './curriculum.js';
const KEY = 'kkmcs1';
let db = { v: 1, kids: [], cur: null, set: { breakMin: 20, sound: true, open: false } };
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1 && Array.isArray(s.kids)) db = { ...db, ...s, set: { ...db.set, ...s.set } }; } catch (e) { /* first run or unreadable data */ }
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* storage full or blocked: keep playing */ } };
export const set = db.set;
export const kids = () => db.kids;
export const kid = () => db.kids.find((k) => k.id === db.cur) || null;
export const choose = (id) => { db.cur = id; save(); };
export function addKid(name, av, cls) { const k = { id: Date.now().toString(36), name: name.trim().slice(0, 14), av, cls, done: {}, days: {}, skill: {}, review: [], seen: {} }; db.kids.push(k); db.cur = k.id; save(); return k; }
export function removeKid(id) { db.kids = db.kids.filter((k) => k.id !== id); if (db.cur === id) db.cur = null; save(); }
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const isDone = (l) => !!(kid() && kid().done[l.id]);
export const stars = (l) => (kid().done[l.id] ? kid().done[l.id].s : 0);
export const plays = (l) => (kid().done[l.id] ? kid().done[l.id].n : 0);
export const isOpen = (l) => l.k === 0 || set.open || isDone(l) || isDone(l.unit.levels[l.k - 1]);
export const doneIn = (levels) => levels.filter(isDone).length;
export const prize = (u) => u.levels.find((l) => l.treasure) || u.levels[u.levels.length - 1];
export const won = (u) => isDone(prize(u));
export const totalStars = (k = kid()) => Object.values(k.done).reduce((a, d) => a + d.s, 0);
export const totalSecs = (k = kid()) => Object.values(k.days).reduce((a, b) => a + b, 0);
export function finish(level, s) { const k = kid(), d = k.done[level.id]; k.done[level.id] = { s: Math.max(s, d ? d.s : 0), n: (d ? d.n : 0) + 1 }; k.last = level.id; save(); }
export const tick = (sec) => { const k = kid(); if (!k) return; const d = today(); k.days[d] = (k.days[d] || 0) + sec; };
// Next thing to play: carry on in the unit last played, else the first unfinished unit for this class.
export function nextLevel() {
  const k = kid(), last = LEVELS[k.last];
  if (last) { const n = last.unit.levels.find((l) => !isDone(l)); if (n) return n; const i = last.unit.world.units.indexOf(last.unit); for (const u of last.unit.world.units.slice(i + 1)) { const m = u.levels.find((l) => !isDone(l)); if (m) return m; } }
  for (const w of WORLDS) for (const u of w.units) if (u.stage === k.cls || k.cls === 'C1') { if (k.cls === 'C1' && u.stage !== 'C1') continue; const n = u.levels.find((l) => !isDone(l)); if (n) return n; }
  return Object.values(LEVELS).find((l) => !isDone(l)) || LEVELS['m1.1'];
}
// Memory boxes: a missed question comes back after 1, 3, then 7 days, and leaves once remembered three times.
const DAY = 864e5, GAP = [0, 1, 3, 7];
const ident = (it) => JSON.stringify([it.t, it.q, it.art, it.say, it.long]);
export function mark(it, firstTry) {
  const k = kid(); if (!k || !it.g) return; const s = (k.skill[it.g] ||= [0, 0]); s[1]++; if (firstTry) s[0]++;
  if (!['pick', 'type', 'order'].includes(it.t)) return;
  const id = ident(it), at = k.review.findIndex((r) => ident(r.it) === id);
  if (!firstTry) { const clean = { ...it }; delete clean.again; if (at >= 0) k.review.splice(at, 1); k.review.push({ it: clean, box: 1, due: Date.now() + DAY * 0.4 }); if (k.review.length > 80) k.review.shift(); }
  else if (at >= 0 && k.review[at].due <= Date.now()) { const r = k.review[at]; if (++r.box > 3) k.review.splice(at, 1); else r.due = Date.now() + GAP[r.box] * DAY; }
}
export const due = () => kid().review.filter((r) => r.due <= Date.now()).map((r) => r.it);
