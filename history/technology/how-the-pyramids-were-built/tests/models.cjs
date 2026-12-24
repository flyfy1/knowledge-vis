'use strict';
// Checks the models, the numbers in the prose, copy parity and registry names for "How Were the Pyramids Built?". Run: node history/technology/how-the-pyramids-were-built/tests/models.cjs
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M), PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
const load = l => { const w = {}; new Function('window', fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'))(w); return w.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0; const ok = (m, c, x = '') => { n++; if (!c) { fails++; console.error('FAIL ' + m, x); } }, near = (m, a, b, tol) => ok(m, Math.abs(a - b) <= tol, `${a} vs ${b} ± ${tol}`);

/* the solid */
near('volume: Lehner 2.59 million cubic metres', M.VOL / 1e6, 2.59, 0.01); near('height, ministry 146.5 m', M.HIGH, 146.5, 0.2); near('slope 14:11', M.RISE, 14 / 11, 1e-9); near('half the height holds 7/8', M.below(M.HIGH / 2), 0.875, 1e-12);
near('brief: 5.75 Mt and 147 m give 2.07e12 J', 5.75e9 * M.g * 147 / 4 / 1e12, 2.07, 0.01); near('Smil: 6.75 Mt and 146.6 m give 2.4e12 J', M.lift(6.75e9) / 1e12, 2.4, 0.05); near('heightAt undoes below', M.below(M.heightAt(0.3)), 0.3, 1e-9);
{ let w = 0, all = 0, N = 20000; for (let i = 0; i < N; i++) { const z = (i + .5) / N, a = (1 - z) ** 2; all += z * a; if (z < .5) w += z * a; } near('lifting below half height, summed layer by layer', M.liftBelow(M.HIGH / 2), w / all, 1e-4); near('lifting: all of it', M.liftBelow(M.HIGH), 1, 1e-9); }
/* the sledge: figures stated in Fall and others 2014 */
{ const drop = k => 1 - Math.min(...M.SAND[k].map(p => p[1])) / M.SAND[k][0][1]; near('standard sand: 40% less', drop('iso'), 0.40, 0.04); near('Iranian sand: 26% less', drop('iran'), 0.26, 0.02); near('Nemours sand: 10% less', drop('nem'), 0.10, 0.02);
  for (const k of ['iran', 'nem']) ok(`${k}: wettest is worse than dry`, M.mu(k, 1) > M.mu(k, 0)); near('interpolation meets the points', M.mu('iso', 0.055), 0.31, 1e-12); near('interpolation between points', M.mu('iso', 0.007), 0.495, 1e-9); }
near('Dowson: 172 men at 800 N against 600 kN', 172 * 800 / 6e5, 0.23, 0.002); ok('Rosell Roig: 2.27 t at 7 degrees, 300 N each, 23 to 25 pullers at friction 0.2', [23, 24, 25].includes(M.haul({ t: 2.27, m: 0.2, slope: 7 }).crew), M.haul({ t: 2.27, m: 0.2, slope: 7 }).crew);
{ const h = M.haul({ t: 1, m: 0.3, slope: 6 }); near('friction work over lifting work', h.drag / h.climb, M.overhead(0.3, 6), 1e-9); }
/* ramps: slicing against closed forms */
near('Brier: a slope of 8% is about a mile long', M.straight({ h: M.HIGH, slope: 4.574, w: 8, lean: 0 }).len / 1609, 1.14, 0.02);
{ const h = 100, k = Math.tan(M.rad(6)), w = 8, L = h / k, bk = h / M.RISE, tri = w * (h * L / 2 - h * bk / 2); near('straight ramp, upright sides: a triangle less a triangle', M.straight({ h, slope: 6, w, lean: 0 }).vol / tri, 1, 1e-4);
  // sides leaning out: monte carlo in the bounding box
  const r = M.rng(9), lean = 0.5, W = w + 2 * lean * h; let hit = 0, N = 200000; for (let i = 0; i < N; i++) { const x = r() * L, z = r() * h, y = (r() - .5) * W, top = h - x * k, face = Math.max(0, h - x * M.RISE); if (z < top && z > face && Math.abs(y) < w / 2 + lean * (top - z)) hit++; } near('straight ramp, leaning sides, by random points', M.straight({ h, slope: 6, w, lean }).vol / (hit / N * L * h * W), 1, 0.03); }
{ const a = M.ramps({ h: 140, slope: 5, w: 8, lean: 1 }); near('every lane climbs at the same slope, so all are as long', a.wrapped.len / a.straight.len, 1, 0.01); ok('wrapped turns corners, straight does not', a.wrapped.turns > 8 && a.straight.turns === 0); ok('left-out courses add nothing', a.edge.vol === 0 && a.edge.later > 0); ok('internal: outside part stops at 43 m', Math.abs(a.inside.vol - M.straight({ h: 43, slope: 5, w: 8, lean: 1 }).vol) < 1); }
{ const w = M.wrapped({ h: 20, slope: 6, w: 5 }), k = Math.tan(M.rad(6)); near('wrapped ramp in its first lap: width times a triangle', w.vol / (5 * 20 * 20 / k / 2), 1, 0.02); }
near('text: about half the stone below 30 m', M.below(30), 0.5, 0.01);
/* traffic */
near('NOVA rate: about 340 a day', M.traffic({}).perDay, 340, 30); near('brief: one every 1.9 minutes', M.traffic({}).every, 1.9, 0.02); { const t = M.traffic({ days: 250, gap: 1.5 }); ok('250 days, one ramp: too much', t.busy > 1 && t.full > 20); near('years with ramps full scale with load', t.full, 20 * t.busy, 1e-6); }
{ let w = 0, N = 300; for (let s = 1; s <= N; s++) w += M.traffic({ lanes: 1, gap: 1, seed: s }).wait; const p = 1 / M.traffic({}).every, th = p * (1 + 1 / 12) / 2 / (1 - p); near('average wait against queueing theory (M/G/1)', w / N, th, 0.06); }
/* north */
near('3.6 arcminutes along a side', M.sideways(3.6), 0.241, 0.001); near('one sight: 5 mm at 5 m', M.oneSight(5, 5), 4.86, 0.01); near('four times the sights, half the error', M.north({ mm: 5, L: 5, n: 20, bias: 0 }).rand * 2, M.north({ mm: 5, L: 5, n: 5, bias: 0 }).rand, 1e-9);
{ let s = 0, N = 2000; for (let i = 1; i <= N; i++) s += (M.north({ mm: 5, L: 5, n: 9, bias: 2, seed: i }).mean - 2) ** 2; near('spread of the average', Math.sqrt(s / N), M.oneSight(5, 5) / 3, 0.06); } near('platform round trip 920 m', M.SIDES, 920, 2);
near('Khufu: mean of four sides', (2.9 + 3.4 + 3.7 + 4.6) / 4, -M.SURVEY.khufu, 0.06); near('Meidum: mean of four sides', (35.4 + 20.6 + 23.6 + 18.1) / 4, -M.SURVEY.meidum, 0.06); near('Menkaure: mean of three sides', (16.8 + 12.4 + 13.0) / 3, M.SURVEY.menkaure, 0.06);
near('west longer than east: 2.9 inches in cm', 2.9 * 2.54, 7, 0.5); near('south longer than north: 2.2 inches in cm', 2.2 * 2.54, 6, 0.5);
/* people */
near('Smil: 5.3 million days of lifting', 2.4e12 / 450e3 / 1e6, 5.3, 0.05); near('Lehner: 1,200 cutters for 340 a day', 340 / 0.283, 1200, 5); near('Lehner: 1,800 left for setting', 340 * 5.3, 1800, 5);
{ const p = M.people({ days: 365, help: 0, kj: 1300 }); ok('faster hauling, no support: 5,000 or fewer', p.all > 4300 && p.all < 5200, p.all); const s = M.spread({}, 0.4), z = M.spread({}, 0); ok('no doubt, no spread', z.hi - z.lo < 1e-6); ok('range inside best and worst', s.best < s.lo && s.lo < s.mid && s.mid < s.hi && s.hi < s.worst); ok('more doubt, wider', M.spread({}, 0.8).hi / M.spread({}, 0.8).lo > s.hi / s.lo); near('ends steady under another seed', M.spread({}, 0.4, 7).hi / s.hi, 1, 0.05); }
/* numbers printed in the prose */
const want = {"ch1.vol":{"zh":"259 万","en":"2.59 million"},"ch1.lo":{"zh":"571 万","en":"5.7 million"},"ch1.hi":{"zh":"674 万","en":"6.7 million"},"ch1.each":"1.1","ch1.day":"315","ch1.every":"1.9","ch1.e300":"1.6","ch1.e120":"38","ch5.dry":"45","ch5.wet":"26","ch5.up":"34","ch5.over":"2.9","ch6.long":"1,700","ch6.steep":"83","ch6.loose":"4.8","ch7.half":"87.5","ch7.lift":"69","ch7.top":"0.8","ch7.h10":"30","ch7.p10":"21","ch8.off":"24","ch8.one":"4.9","ch8.four":"1.2","ch10.up":"2.3","ch10.ramp":"6.9","ch10.flat":"9.9","ch10.liftmen":"900","ch10.site":"10,000","ch10.lo":"15,000","ch10.hi":"31,000","ch10.kj":"1,300"};
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, JSON.stringify(B[k]) === JSON.stringify(v), `${JSON.stringify(B[k])} vs ${JSON.stringify(v)}`);
ok('every bound number is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).map(k => `"${k}":${JSON.stringify(B[k])}`).join());
for (const [i, v] of [49, 30, 15, 6, 0.8].entries()) near(`figure 7 text: stone in fifth ${i + 1}`, (M.below(M.HIGH * (i + 1) / 5) - M.below(M.HIGH * i / 5)) * 100, v, 0.55);
for (const [i, v] of [18, 34, 30, 15, 3].entries()) near(`figure 7 text: lifting in fifth ${i + 1}`, (M.liftBelow(M.HIGH * (i + 1) / 5) - M.liftBelow(M.HIGH * i / 5)) * 100, v, 0.55);

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]), zk.filter(k => !ek.includes(k)).concat(ek.filter(k => !zk.includes(k))).join());
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs')), raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8'); ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null); ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout, status left to the registrar', PJ.layout === 'essay' && (PJ.status == null || PJ.status === 'live'));
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8')), me = 'how-the-pyramids-were-built';
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7); for (const [l, c] of [['zh', Z], ['en', E]]) { ok(`registry title is the page title (${l})`, c['doc.title'].startsWith(REG.title[l])); ok(`registry description is the page description (${l})`, c['doc.desc'] === REG.desc[l]); }
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map(); for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== me) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq)); ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join()); ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === me); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live'), c.relatedPages.filter(p => !SR.pages[p]).join()); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
