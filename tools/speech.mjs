// Lists every line the app can speak, as JSON: [clip id, language, text]
import fs from 'node:fs';
import { WORLDS } from '../web/js/curriculum.js';
import { makeLevel, VARIANTS } from '../web/js/gen.js';
import { words, clipId } from '../web/js/util.js';
import { PRAISE, RETRY, SHOW, UI } from '../web/js/phrases.js';
const S = new Map(), cap = (s) => s[0].toUpperCase() + s.slice(1);
const add = (lang, t) => { if (!t) return; const id = clipId(lang, t); const o = S.get(id); if (o && o[2] !== t) throw new Error('clip name clash: ' + t + ' / ' + o[2]); S.set(id, [id, lang, t]); };
const opt = (x) => { if (!x) return; if (x.sayT) add(...x.sayT); else if (x.say) add('en', cap(x.say)); };
for (const w of WORLDS) for (const un of w.units) for (const l of un.levels) for (let v = 0; v < VARIANTS; v++) for (const it of makeLevel(l, v)) {
  for (const k of ['say', 'after']) (it[k] || []).forEach((x) => add(...x));
  for (const k of ['opts', 'tiles', 'bins', 'items', 'words']) (it[k] || []).forEach(opt); (it.pairs || []).flat().forEach(opt);
  if (it.t === 'tale') it.lines.forEach((x) => add(it.lang, x));
}
for (const D of [PRAISE, RETRY]) for (const k in D) D[k].forEach((t) => add(k, t));
for (const k in SHOW) add(k, SHOW[k]); UI.forEach((t) => add('en', t));
for (let n = 0; n <= 100; n++) add('en', cap(words(n)) + '.');
for (const v of [1, 2, 5, 10]) add('en', `${cap(words(v))} ${v === 1 ? 'rupee' : 'rupees'}.`);
fs.writeFileSync('tools/speech.json', JSON.stringify([...S.values()])); console.log(S.size, 'spoken lines');
