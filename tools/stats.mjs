import { WORLDS, TOTAL } from '../web/js/curriculum.js';
import { makeLevel, seconds } from '../web/js/gen.js';
let T = 0, Q = 0; const sp = new Set(); let ch = 0;
for (const w of WORLDS) { let t = 0, n = 0, q = 0; for (const un of w.units) for (const l of un.levels) { n++; const its = makeLevel(l, 0); t += 25 + its.reduce((a, i) => a + seconds(i), 0); q += its.length; }
  T += t; Q += q; console.log(w.title, w.units.length, 'units', n, 'levels', q, 'activities', (t / 3600).toFixed(1), 'h'); }
console.log('TOTAL', TOTAL, 'levels', Q, 'activities', (T / 3600).toFixed(1), 'h, average', (T / TOTAL / 60).toFixed(1), 'min per level');
import { PRAISE, RETRY, SHOW, UI } from '../web/js/phrases.js';
export function allSpeech() {
  const S = new Map(); const add = (lang, t) => { if (t) S.set(lang + '|' + t, [lang, t]); };
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const o = (x) => { if (x && x.sayT) add(...x.sayT); else if (x && x.say) add('en', cap(x.say)); };
  for (const w of WORLDS) for (const un of w.units) for (const l of un.levels) for (let v = 0; v < 3; v++) for (const it of makeLevel(l, v)) {
    (it.say || []).forEach((x) => add(...x)); (it.after || []).forEach((x) => add(...x));
    (it.opts || []).forEach(o); (it.tiles || []).forEach(o); (it.bins || []).forEach(o); (it.items || []).forEach(o); (it.pairs || []).flat().forEach(o); (it.words || []).forEach(o);
    if (it.t === 'tale') it.lines.forEach((x) => add(it.lang, x));
  }
  for (const D of [PRAISE, RETRY]) for (const k in D) D[k].forEach((t) => add(k, t));
  for (const k in SHOW) add(k, SHOW[k]); UI.forEach((t) => add('en', t));
  for (let n = 0; n <= 100; n++) add('en', cap((await0(n))) + '.');
  return S;
}
import { words as await0 } from '../web/js/util.js';
const S = allSpeech(); const by = {}; let chars = 0; for (const [l, t] of S.values()) { by[l] = (by[l] || 0) + 1; chars += t.length; } console.log('voice lines', S.size, by, 'chars', chars);
