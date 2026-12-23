// Picks representative questions: for every kind of question, the ones that need the most room.
import { LEVELS } from '/js/curriculum.js';
import { makeLevel } from '/js/gen.js';
const size = (i) => JSON.stringify([i.q, i.long, i.art, i.opts && i.opts.map((o) => [o.s, o.art]), i.big, i.line, i.line2, i.sub, i.items, i.tiles, i.pairs, i.bins, i.words, i.page, i.pages]).length + (i.n || 0) * 3 + (i.size || 0) * 9;
export function reps(per) {
  const M = new Map(); for (const l of Object.values(LEVELS)) for (const it of makeLevel(l, 0)) { const k = `${it.t}:${it.g || l.id}:${it.lang || 'en'}`; if (!M.has(k)) M.set(k, []); M.get(k).push({ k, it, tone: l.unit.world.colour, s: size(it) }); }
  const out = []; for (const a of M.values()) { a.sort((x, y) => y.s - x.s); const seen = new Set(); [...a.slice(0, per), ...(per > 1 ? [0.25, 0.5, 0.75, 0.95].map((f) => a[Math.floor(f * a.length)]) : [])].forEach((r) => { if (!seen.has(r)) { seen.add(r); out.push(r); } }); } return out;
}
