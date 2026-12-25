'use strict';
// Checks the page's models against published values and separate calculations written here, then the prose numbers,
// the figures drawn to scale, the wording rules, copy parity and REGISTRY.json.
// Run: node health/evidence/why-people-are-taller-than-before/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, c, info) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);
const text = l => Object.values(l).join('\n');
/* a seeded crowd, for checks that do not use the closed formulas */
function crowd(seed, N) { let s = seed; const u = () => { s = (s * 1664525 + 1013904223) % 4294967296; return (s + 0.5) / 4294967296; }; return Array.from({ length: N }, () => Math.sqrt(-2 * Math.log(u())) * Math.cos(2 * Math.PI * u())); }
const mean = a => a.reduce((p, q) => p + q, 0) / a.length, varr = a => { const m = mean(a); return a.reduce((p, q) => p + (q - m) ** 2, 0) / a.length; };

/* bell curve: textbook values */
for (const [z, p] of [[0, 0.5], [1, 0.841345], [1.959964, 0.975], [2, 0.977250], [3, 0.998650], [4, 0.9999683], [-1.5, 0.066807]]) near(`Phi(${z})`, M.Phi(z), p, 1e-6);

/* ch1: numbers printed in the 2016 paper */
{
  near('women, South Korea, gain', M.century('kor', 'w', 1996).gain, 20.2, 0.05); near('men, Iran, gain', M.century('irn', 'm', 1996).gain, 16.5, 0.05);
  near('men, South Korea, gain', M.century('kor', 'm', 1996).gain, 15.2, 0.05);
  // the paper's words: Finland level for two to three decades; Uganda some 5 cm (4 to 5) below its peak at most; India plateaued 5 to 10 cm below Japan and South Korea
  ok('Uganda, men, about 4 cm below the peak', Math.abs(Math.max(...M.DATA.uga.m.map(q => q[0])) - M.century('uga', 'm', 1996).m - 4) < 0.3);
  for (const s of ['m', 'w']) for (const c of ['jpn', 'kor']) { const g = M.century(c, s, 1996).m - M.century('ind', s, 1996).m; ok('India 5 to 10 cm below ' + c + ' ' + s, g > 5 && g < 10.1, g); }
  near('Indian men, about 3 cm', M.century('ind', 'm', 1996).gain, 3, 0.2);
  let bad = 0; const seen = new Set(), F = { fast: 'on the rise', slow: 'rising slowly', flat: 'much the same', dip: 'slightly less', down: 'falling' };
  for (const c in M.DATA) for (const s of ['m', 'w']) { if (M.DATA[c][s].length !== 11) bad++; for (let y = 1896; y <= 1996; y += 10) {
    const r = M.century(c, s, y); seen.add(r.kind); if (!(r.lo < r.m && r.m < r.hi)) bad++;
    if (y > 1896) { const back = Math.min(10, y - 1896), diff = (r.m - M.century(c, s, y - back).m) * 10 / back; if (['fast', 'slow'].includes(r.kind) !== diff > 0.25) bad++; if (['dip', 'down'].includes(r.kind) !== diff < -0.25) bad++; if (!E['ch1.say.' + r.kind].includes(F[r.kind])) bad++; }
  } }
  ok('data complete, inside its intervals, and the sentence fits at every setting', bad === 0, bad); ok('all six sentences reached', seen.size === 6, [...seen].join());
  const peak = (c, s) => { let b = 1896; for (let y = 1896; y <= 1996; y += 10) if (M.century(c, s, y).m > M.century(c, s, b).m) b = y; return b; };
  ok('shapes named in the text', peak('uga', 'm') < 1970 && peak('jpn', 'm') < 1985 && peak('kor', 'w') === 1996 && ['m', 'w'].every(s => Math.abs(M.century('fin', s, 1996).m - M.century('fin', s, 1976).m) < 0.4 && ['flat', 'dip'].includes(M.century('fin', s, 1996).kind)), [peak('uga', 'm'), peak('jpn', 'm'), peak('kor', 'w')].join());
}
/* ch2: nothing inside either cohort depends on the slider; again with a simulated crowd */
{
  let bad = 0; const seen = new Set(), keep = w => JSON.stringify((r => [r.h1, r.h2, r.sd1, r.sd2, r.m1, r.m2])(M.split(0, w)));
  for (const w of [false, true]) for (let g = -4; g <= 14; g++) { const r = M.split(g, w); seen.add(r.kind); if (JSON.stringify([r.h1, r.h2, r.sd1, r.sd2, r.m1, r.m2]) !== keep(w)) bad++; if (r.g + r.env !== 10) bad++; if ((r.kind === 'against') !== (g < 0) || (r.kind === 'over') !== (r.env < 0)) bad++; }
  ok('inside view identical at every setting', bad === 0, bad); ok('all five sentences', seen.size === 5);
  near('80 %', M.split(3, false).h2, 0.8, 1e-12); near('more alike: 39.2 / (39.2 + 9.8 / 4)', M.split(3, true).h2, 39.2 / (39.2 + 2.45), 1e-9);
  const a = crowd(7, 60000), G = a.slice(0, 30000).map(z => z * Math.sqrt(39.2)), V = a.slice(30000).map(z => z * Math.sqrt(9.8));
  const h = (dg, de) => { const g2 = G.map(x => x + dg), t = g2.map((x, i) => x + V[i] + de); return varr(g2) / varr(t); };
  near('simulated: gap all environment', h(0, 10), 0.8, 0.01); near('simulated: gap all genes gives the same number', h(10, 0), h(0, 10), 1e-9);
}
/* ch3 */
{
  const c = M.crowd(8.3, 7); near('2.3 % above 185', 100 * c.hi0, 2.3, 0.05); near('20.8 % after 8.3 cm', 100 * c.hi, 20.8, 0.05);
  const z = crowd(11, 200000).map(x => 179.3 + 7 * x); near('simulated share above 185', z.filter(x => x > 185).length / z.length, c.hi, 0.004);
  near('spread of averages of 100', M.meanError(7, 100), 0.7, 1e-12); near('of 10,000', M.meanError(7, 10000), 0.07, 1e-12);
  let bad = 0; for (const s of [6, 7, 8]) for (let u = 0.1; u <= 12; u += 0.1) { const r = M.crowd(u, s); if (!(r.hi > r.hi0 && r.lo < r.lo0 && r.times > 1)) bad++; } ok('more above, fewer below, at every setting', bad === 0);
}
/* ch5: the cut-off reproduces the lead, checked with a simulated crowd */
{
  const r = M.selection(13, 4, 0.8), z = crowd(5, 200000).map(x => 7 * x), kept = z.filter(x => x > 7 * r.cut);
  near('lead needed', r.S, 13 / 4 / 0.8, 1e-9); near('parents\' lead, simulated', mean(kept), r.S, 0.06); near('share without children, simulated', 1 - kept.length / z.length, r.none, 0.005);
  let bad = 0; const seen = new Set(); for (let g = 1; g <= 20; g++) for (let k = 2; k <= 10; k++) { const q = M.selection(g, k, 0.8); seen.add(q.kind); if (g > 1 && q.none <= M.selection(g - 1, k, 0.8).none) bad++; if (k > 2 && q.none >= M.selection(g, k - 1, 0.8).none) bad++; }
  ok('taller or quicker needs harsher', bad === 0, bad); ok('all three sentences', seen.size === 3); 
  // the real lead: men whose number of children rises on a straight line through 2.15 at 167.64 cm and 2.39 at 185.42 cm, weighted one by one
  { const b = 0.24 / 17.78, men = crowd(9, 200000).map(x => 176.53 + 7 * x), kids = men.map(h => 2.27 + b * (h - 176.53)), lead = men.reduce((p, h, i) => p + h * kids[i], 0) / kids.reduce((p, q) => p + q, 0) - mean(men);
    near('fathers\' lead, simulated', lead, M.fathersLead(), 0.01); ok('under one centimetre in four generations, even if mothers had the same lead', 4 * 0.8 * lead < 1 && 4 * 0.8 * lead > 0.5, 4 * 0.8 * lead); ok('a tenth of the lead needed, or less', lead < r.S / 10); }
}
/* ch7: the two formulas, by hand; error shrinks, the offset does not */
{
  const r = M.bone(45, 1); near('a', r.a.m, 168.43, 1e-9); near('b', r.b.m, 170.14, 1e-9); near('one skeleton', r.a.w, 1.96 * 3.49, 1e-9); near('100 skeletons', M.bone(45, 100).a.w, 0.684, 0.001); near('one formula for every region', +B['ch7.one'], 43.56 + 2.72 * 45, 0.05);
  let bad = 0; const seen = new Set(); for (let F = 38; F <= 50; F += 0.5) for (const k of M.COUNTS) { const q = M.bone(F, k); seen.add(q.kind); if (Math.abs(q.apart - M.bone(F, 1).apart) > 1e-9) bad++; if (q.kind === 'many' && q.a.hi >= q.b.lo) bad++; if (q.kind === 'some' && q.a.hi < q.b.lo) bad++; if (!(q.apart > 1.6 && q.apart < 1.8)) bad++; } ok('offset does not depend on the number; sentence fits', bad === 0, bad); ok('all three', seen.size === 3);
}
/* ch8: a simulated army */
{
  for (const [line, p] of [[160, 0], [165, 0], [160, 0.6], [155, 0.3], [0, 0.5]]) {
    const z = crowd(3, 400000).map(x => 167 + 6.8 * x); let W = 0, S = 0, out = 0, all = 0;
    for (const x of z) { const w = Math.exp(-p * (x - 167) / 6.8); all += w; if (x >= line) { W += w; S += w * x; } else out += w; }
    const r = M.army(line, p); near(`simulated records, minimum ${line}, pull ${p}`, S / W, r.mean, 0.08); near(`turned away, ${line}, ${p}`, out / all, r.away, 0.005);
  }
  near('63 inches', 63 * 2.54, 160, 0.1); let bad = 0; const seen = new Set();
  for (const l of [0, 155, 160, 165]) for (let p = 0; p <= 10; p++) { const r = M.army(l, p / 10); seen.add(r.kind); if (r.kind === 'over' && r.err <= 0) bad++; if (r.kind === 'under' && r.err >= 0) bad++; if (p && r.mean >= M.army(l, (p - 1) / 10).mean) bad++; if (r.kind === 'luck' && (!l || !p)) bad++; } ok('sentence fits; the recorded average falls as tall men stay away', bad === 0, bad); ok('all four', seen.size === 4, [...seen].join());
}
/* figures to scale; prose numbers */
{
  const fig = f => fs.readFileSync(path.join(DIR, 'figures', f), 'utf8'), list = (f, re, g) => [...fig(f).matchAll(re)].map(g);
  const chi = list('dg-chi.html', /width="([\d.]+)"[^>]*class="chi"/g, m => m[1] / 1.1 / 8); ok('dg-chi bars', chi.length === 6 && M.CHI.every((c, i) => Math.abs(chi[i] - c[1]) < 0.02), chi.join());
  const sp = list('dg-mean.html', /width="([\d.]+)"[^>]*class="sp"/g, m => m[1] / 20); ok('dg-mean bars are two spreads', sp.length === 3 && [1, 100, 10000].every((k, i) => Math.abs(sp[i] - 2 * M.meanError(7, k)) < 0.01), sp.join());
  const b3 = list('dg-three.html', /width="([\d.]+)"[^>]*class="b3"/g, m => 160 + m[1] / 16); ok('dg-three bars', [171.8, 175.7, 169.7].every((v, i) => Math.abs(b3[i] - v) < 0.02), b3.join()); near('171.8 is the lab\'s own number', M.century('chn', 'm', 1996).m, 171.8, 0.05);
  const du = list('dg-dutch.html', /cy="([\d.]+)"[^>]*class="pt"/g, m => 188 - (m[1] - 30) / 7); ok('dg-dutch points', [175.6, 183.9, 182.9, 165.4, 170.7, 169.3].every((v, i) => Math.abs(du[i] - v) < 0.02), du.join());
  const lv = list('dg-level.html', /<path d="M([^"]+)"[^>]*class="lv"/g, m => m[1].split('L').map(p => 185 - (p.split(' ')[1] - 40) / 6)), want = [['fin', 'm'], ['jpn', 'm'], ['kor', 'w']]; ok('dg-level lines', lv.length === 3 && lv.every(q => q.length === 6) && want.every(([c, s], i) => M.DATA[c][s].slice(5).every((d, j) => Math.abs(lv[i][j] - d[0]) < 0.02)));
  for (const [k, v] of Object.entries(B)) ok('binding ' + k, /^−?[\d.,]+$/.test(v), v);
  ok('South Korean women: two metres in two centuries', 162.3 + 2 * 20.2 > 200);
}
/* wording rules, copy parity, links, REGISTRY */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort(); ok('same keys', JSON.stringify(kz) === JSON.stringify(ke), kz.filter(k => !ke.includes(k)).concat(ke.filter(k => !kz.includes(k))).join());
  const vars = s => (s.match(/\{\w+\}/g) || []).sort().join(); for (const k of kz) if (E[k] != null) ok('same placeholders ' + k, vars(Z[k]) === vars(E[k]), k);
  ok('no doctor has read it, said in both', /no doctor has reviewed it/.test(text(E)) && /没有医生审阅过/.test(text(Z))); ok('taller is not better, said in both', /Taller is not better/.test(text(E)) && /高不等于好/.test(text(Z)));
  const html = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8'); ok('nothing asks for a reader\'s own height', !/type="(number|text)"/.test(html));
  const src = ['zh', 'en'].map(l => fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8')).join('\n'); ok('no link to held pages', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(src));
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), P = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('slugs agree', R.slug === P.slug && R.path === P.path); for (const c of R.concepts) ok('anchor exists ' + c.id, html.includes(`id="${c.anchor.slice(1)}"`)); for (const [l, T] of [['zh', Z], ['en', E]]) { ok('REGISTRY desc = front matter, ' + l, R.desc[l] === T['doc.desc'], T['doc.desc']); ok('REGISTRY title is the heading, ' + l, Object.values(T).includes(R.title[l])); }
  ok('English description at most 160 characters', R.desc.en.length <= 160, R.desc.en.length);
}
console.log(`${n - fails}/${n} model checks passed`);
process.exit(fails ? 1 : 0);
