// Checks every question in every level and variant. Fails loudly on anything wrong.
import fs from 'node:fs';
import { WORLDS, LEVELS } from '../web/js/curriculum.js';
import { makeLevel, seconds, RUDE } from '../web/js/gen.js';
import { emojiFile, pieces, clipId } from '../web/js/util.js';
const errs = new Map(); let n = 0; const emojis = new Set(), kinds = {};
const bad = (l, it, why) => { const k = it.g + ': ' + why; if (!errs.has(k)) errs.set(k, []); errs.get(k).push(l.id + ' ' + JSON.stringify(it).slice(0, 420)); };
const val = (o) => JSON.stringify([o.s, o.e, o.art]);
const W = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const num = (s) => { s = s.toLowerCase(); if (s === 'one hundred') return 100; if (W.includes(s)) return W.indexOf(s); const [t, o] = s.split('-'); const T = ['twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'].indexOf(t); return T < 0 ? NaN : (T + 2) * 10 + (o ? W.indexOf(o) : 0); };
const eat = (x) => { if (!x || typeof x !== 'object') return; if (typeof x.e === 'string' && !x.e.startsWith('#')) emojis.add(x.e); if (typeof x.u === 'string') emojis.add(x.u); if (typeof x.from === 'string') emojis.add(x.from); if (typeof x.to === 'string') emojis.add(x.to); Object.values(x).forEach(eat); };
// Usage: node tools/test-content.mjs [world id]. Worlds are independent, so they can run side by side.
const only = process.argv[2];
for (const l of Object.values(LEVELS)) if (!only || l.unit.world.id === only) for (let v = 0; v < 3; v++) {
  const its = makeLevel(l, v); if (!its.length) errs.set('empty ' + l.id, []);
  const same = JSON.stringify(its) === JSON.stringify(makeLevel(l, v)); if (!same) errs.set('not repeatable ' + l.id, []);
  if (l.mix && its.reduce((a, i) => a + seconds(i), 0) < 100) errs.set('short mix ' + l.id + ' ' + its.length, []);
  for (const it of its) {
    n++; eat(it); kinds[it.t] = (kinds[it.t] || 0) + 1; if (!(seconds(it) > 0)) bad(l, it, 'no time');
    if (/undefined|NaN|null/.test(JSON.stringify([it.say, it.after, it.q, it.long].filter((x) => x !== undefined)))) bad(l, it, 'undefined text');
    if (it.t !== 'card' && !(it.say || []).length) bad(l, it, 'silent question');
    if (it.t === 'pick') {
      if (it.opts.length < 2) bad(l, it, 'fewer than 2 choices');
      if (!it.opts[it.a]) bad(l, it, 'no right answer');
      if (new Set(it.opts.map(val)).size !== it.opts.length) bad(l, it, 'two identical choices');
      const pics = it.opts.map((o) => o.e).filter(Boolean); if (it.g !== 'opposite' && new Set(pics).size !== pics.length) bad(l, it, 'same picture twice');
      if (it.opts.some((o) => o.s !== undefined && /^-/.test(o.s))) bad(l, it, 'negative number');
      const a = it.opts[it.a];
      if (it.after && /(plus|minus|times) .* is /.test(it.after[0][1])) { const m = it.after[0][1].replace('.', '').match(/^(\S+(?: hundred)?) (plus|minus|times) (\S+) is (.+)$/); if (!m) bad(l, it, 'cannot read sum'); else { const x = num(m[1]), y = num(m[3]), z = num(m[4]); const t = m[2] === 'plus' ? x + y : m[2] === 'minus' ? x - y : x * y; if (t !== z) bad(l, it, 'wrong sum'); if (/^\d+$/.test(a.s) && it.g !== 'missadd' && +a.s !== z) bad(l, it, 'marked answer differs'); if (it.g === 'missadd' && ![x, y].includes(+a.s)) bad(l, it, 'hidden number wrong'); } }
      if (it.art && it.art.k === 'seq' && it.art.xs.every((x) => x === null || typeof x === 'number')) { const xs = it.art.xs.map((x) => (x === null ? +a.s : x)); const d = xs[1] - xs[0]; if (!xs.every((x, i) => !i || x - xs[i - 1] === d)) bad(l, it, 'broken sequence'); }
      if (it.art && it.art.k === 'clock' && a.s && a.s !== `${it.art.h}:${it.art.m ? '30' : '00'}`) bad(l, it, 'clock');
      if (it.art && it.art.k === 'coins' && a.s && a.s !== '₹' + it.art.xs.reduce((p, c) => p + c, 0)) bad(l, it, 'money');
      if (it.art && it.art.k === 'gap') for (const o of it.opts) if (!RUDE.test(it.art.ps.join('')) && RUDE.test(it.art.ps.map((x, i) => (i === it.art.b ? o.s : x)).join(''))) bad(l, it, 'rude word');
      if (it.g === 'howmany' && +a.s !== it.art.n) bad(l, it, 'count');
      if (it.g === 'subpic' && +a.s !== it.art.n - it.art.x) bad(l, it, 'subtraction picture');
    }
    if (it.t === 'type') { if (!(it.ans >= 0 && it.ans <= 100)) bad(l, it, 'typed answer out of range'); }
    if (it.t === 'order') { const t = it.tiles.map((x) => x.s ?? x.e); const left = t.slice(); for (const x of it.ans) { const i = left.indexOf(x); if (i < 0) bad(l, it, 'tile missing'); else left.splice(i, 1); } if (it.ans.length > 11) bad(l, it, 'too many tiles'); if (t.length > 1 && t.join('|') === it.ans.join('|')) bad(l, it, 'already solved'); }
    if (it.t === 'match' || it.t === 'memory') { const A = it.pairs.map((p) => val(p[0])), B = it.pairs.map((p) => val(p[1])); if (new Set(A).size !== A.length || new Set(B).size !== B.length) bad(l, it, 'pairs repeat'); if (it.pairs.length < 3) bad(l, it, 'too few pairs'); }
    if (it.t === 'sort') { const b = it.items.map((x) => x.bin); if (!b.includes(0) || !b.includes(1)) bad(l, it, 'one-sided sort'); if (new Set(it.items.map(val)).size !== it.items.length) bad(l, it, 'sort repeats'); }
    if (it.t === 'jump' && !(it.ans >= 0 && it.ans <= it.max)) bad(l, it, 'jump off line');
    if (it.t === 'pop') { if (it.yes.some((x) => it.no.includes(x))) bad(l, it, 'balloon both right and wrong'); const m = it.q.match(/make (\d+)/); if (m) for (const s of it.yes.concat(it.no)) if ((eval(s) === +m[1]) !== it.yes.includes(s)) bad(l, it, 'balloon sum'); }
    if (it.t === 'build' && it.n > 99) bad(l, it, 'build');
  }
}
// each word splits into pieces that rebuild it exactly
for (const lang of ['hi', 'te']) { const D = await import(`../web/js/data-${lang}.js`); for (const x of Object.values(D.SETS).flat()) { if (pieces(x.w, lang).join('') !== x.w) errs.set(`split ${x.w}`, []); if (!x.e || !x.g) errs.set('incomplete word ' + x.w, []); } }
console.log(only || 'all', n, 'questions checked', only ? '' : kinds); fs.writeFileSync(`tools/emojis-${only || 'all'}.json`, JSON.stringify([...emojis]));
console.log(emojis.size, 'pictures');
if (fs.existsSync('web/img/e')) { const miss = [...emojis].filter((e) => !fs.existsSync(`web/img/e/${emojiFile(e)}.svg`)); if (miss.length) console.log('pictures missing:', miss.length, miss.slice(0, 40).join(' ')); }
if (errs.size) { for (const [k, x] of errs) console.log('✗', k, x.length, '\n   ', x.slice(0, 1).join('\n    ')); process.exit(1); }
console.log('✓ all questions valid');
