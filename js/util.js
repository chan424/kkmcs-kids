// Small shared helpers. Pure: also runs in Node for tests and voice generation.
export function rng(seed) {
  let h = 1779033703 ^ String(seed).length;
  for (const c of String(seed)) { h = Math.imul(h ^ c.codePointAt(0), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  const f = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f(); f();
  const r = {
    f, int: (lo, hi) => lo + Math.floor(f() * (hi - lo + 1)),
    pick: (xs) => xs[Math.floor(f() * xs.length)],
    shuffle: (xs) => { const a2 = xs.slice(); for (let i = a2.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a2[i], a2[j]] = [a2[j], a2[i]]; } return a2; },
    some: (xs, n) => r.shuffle(xs).slice(0, n),
  };
  return r;
}
const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
const TENS = ', ,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
export function words(n) {
  if (n < 20) return ONES[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  if (n === 100) return 'one hundred';
  return String(n);
}
// Split a word into the pieces a child taps to build it: letters, or whole aksharas for Hindi and Telugu.
const HI = /[\u0904-\u0939\u0958-\u0961](?:\u093C)?(?:\u094D[\u0915-\u0939]\u093C?)*[\u093E-\u094C\u0962\u0963]*[\u0900-\u0903]*\u094D?/g;
const TE = /[\u0C05-\u0C39\u0C58-\u0C61](?:\u0C4D[\u0C15-\u0C39])*[\u0C3E-\u0C4C\u0C55-\u0C56]*[\u0C00-\u0C03]*(?:\u0C4D\u200C?)?/g;
export function pieces(w, lang) {
  if (lang === 'hi') return w.match(HI) || [w];
  if (lang === 'te') return w.match(TE) || [w];
  return [...w];
}
// FNV-1a: names voice clips by what they say.
export function clipId(lang, text) {
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (const c of lang + '|' + text) { const k = c.codePointAt(0); h1 = Math.imul(h1 ^ k, 0x01000193) >>> 0; h2 = Math.imul(h2 ^ (k + 7), 0x811c9dc5 | 1) >>> 0; }
  return h1.toString(36) + h2.toString(36);
}
export function emojiFile(e) {
  return [...e].map((c) => c.codePointAt(0).toString(16)).filter((c) => c !== 'fe0f').join('_');
}
// "word|picture|meaning" lists
export const W = (s) => s.trim().split(/\s*[\n;]\s*/).map((l) => { const [w, e, g] = l.split('|').map((x) => x.trim()); return { w, e, g }; });
