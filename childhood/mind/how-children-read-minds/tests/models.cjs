'use strict';
// Model and copy tests for "Theory of Mind: When Do Children Understand What Others Think?".
// Run: node childhood/mind/how-children-read-minds/tests/models.cjs
// Each model is compared with published figures or with a calculation done another way, never with itself.
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const PJ = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
let n = 0, fails = 0;
const ok = (name, c, extra) => { n++; if (!c) { fails++; console.error('FAIL ' + name + (extra ? ': ' + extra : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');

/* ch1: write down everything that happens, then work out each belief afterwards from the history alone */
function fromHistory(ev) {
  const moves = []; let mimi = 'in', bo = 'in', ball = 0;
  for (const [k, v] of ev) { if (k === 'mimi') mimi = v; else if (k === 'bo') bo = v; else { ball = 1 - ball; moves.push({ to: ball, mimi, bo }); } }
  const last = seen => { const a = moves.filter(seen); return a.length ? a[a.length - 1].to : 0; };
  return { ball, m: last(e => e.mimi !== 'out'), b: last(e => e.bo === 'in'), bm: last(e => e.bo === 'in' && e.mimi === 'in'), mb: last(e => e.mimi !== 'out' && e.bo === 'in') };
}
{
  const R = M.rng(5), seen = new Set();
  for (let i = 0; i < 4000; i++) {
    let s = M.scene(); const ev = [];
    for (let k = 0; k < 12; k++) { const u = R(); if (u < 0.45) { s = M.move(s); ev.push(['move']); } else if (u < 0.75) { const w = ['in', 'out', 'window'][Math.floor(R() * 3)]; s = M.place(s, 'mimi', w); ev.push(['mimi', w]); } else { const w = R() < 0.5 ? 'in' : 'out'; s = M.place(s, 'bo', w); ev.push(['bo', w]); } }
    const h = fromHistory(ev); if (['ball', 'm', 'b', 'bm', 'mb'].some(k => h[k] !== s[k])) { ok('ch1 history ' + i, false, JSON.stringify([ev, h, s])); break; }
    seen.add([s.m !== s.ball, s.b !== s.ball, s.bm !== s.m, s.mb !== s.b].join());
  }
  ok('ch1 history replay agrees', true); ok('ch1 many different situations occur', seen.size >= 8, String(seen.size));
  const c = M.classic(); ok('ch1 classic story', c.ball === 1 && c.m === 0 && c.b === 1 && c.bm === 0);
}

/* ch2: percentages the paper itself prints, at 44 months and elsewhere */
[['plain', 50], ['trick', 66], ['hands', 66], ['gone', 68], ['au', 69], ['jp', 40]].forEach(([k, v]) => near(`ch2 published ${k} at 44`, M.right(44, k) * 100, v, 0.8));
near('ch2 at 56 months', M.right(56) * 100, 74.6, 0.6); near('ch2 odds per year', Math.exp(12 * M.LINE.b), 2.94, 0.02);
for (const k of Object.keys(M.ODDS)) for (const all of [false, true]) { let lo = 0, hi = 120; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (M.right(m, k, all) < 0.5) lo = m; else hi = m; } near(`ch2 half ${k} ${all}`, M.half(k, all), lo, 1e-6); }

/* ch3: count drawn children instead of adding up patterns */
const fits = (p, ord) => { const a = ord.map(i => p[i]).join(''); return /^1*0*$/.test(a); };
for (const [slip, other] of [[0, 0], [0, 100], [4, 30], [10, 60], [30, 0]]) {
  const K = M.children({ slip, other }, 200000, 17), s = M.stairs({ slip, other }), share = o => K.filter(p => fits(p, o)).length / K.length;
  near(`ch3 west ${slip} ${other}`, s.west, share([0, 1, 2, 3, 4]), 0.005); near(`ch3 china ${slip} ${other}`, s.china, share([0, 2, 1, 3, 4]), 0.005); near(`ch3 four ${slip} ${other}`, s.four, share([0, 2, 3, 4]), 0.005);
}
{ let k = 0; for (let b = 0; b < 32; b++) if (fits([0, 1, 2, 3, 4].map(i => b >> i & 1), [0, 1, 2, 3, 4])) k++; near('ch3 coin tossing', M.GUESS, k / 32, 1e-12); }
near('ch3 only step two tells the routes apart', M.stairs({ slip: 0, other: 100 }).west, 5 / 6, 1e-12);

/* ch5: draw the two unknowns at random over their whole range (weighted by the prior) and average the likelihood; late rounds are included */
function drawn(o, rounds, N) {
  const R = M.rng(23); let c = 0, p = 0;
  for (let i = 0; i < N; i++) {
    const e = 0.6 * R() ** 2, g = R(), moved = (1 - e) * g + e / 2, we = 10 * (1 - e) ** 9 * 1.2 * Math.sqrt(e / 0.6), wg = 5 * (1 - g) ** 4; // density of the prior over the density of the draw
    c += we * (1 - e / 2) ** ((o.seen + o.lucky) * rounds) * (e / 2) ** (o.wrong * rounds); p += we * wg * (1 - e / 2) ** (o.seen * rounds) * moved ** (o.lucky * rounds) * (1 - moved) ** (o.wrong * rounds);
  }
  return Math.log10(p / c);
}
for (const [o, r] of [[M.EPOCH, 1], [M.EPOCH, 3], [M.EPOCH, 6], [M.EPOCH, 12], [{ seen: 20, lucky: 12, wrong: 1 }, 13], [{ seen: 20, lucky: 3, wrong: 1 }, 2], [{ seen: 20, lucky: 0, wrong: 2 }, 1]]) near(`ch5 drawn ${JSON.stringify(o)} ${r}`, M.weigh(o, r).lo, drawn(o, r, 3000000), 0.03);
{ const w = M.weigh(M.EPOCH, 0); near('ch5 no evidence', w.lo, 0, 1e-4); near('ch5 surprise for copy, Beta mean 1/11 halved', w.oldC, 1 / 22, 2e-4); near('ch5 surprise for seeing', 1 - w.oldP, (10 / 11) * (1 / 6) + 1 / 22, 5e-4); }
ok('ch5 the simple idea leads first', [1, 2, 3, 4, 5].every(r => M.weigh(M.EPOCH, r).lo < 0) && [6, 7, 8, 20, 40].every(r => M.weigh(M.EPOCH, r).lo > 0));
ok('ch5 without mistakes the copy idea never loses', [0, 3, 6, 12].every(l => M.overtakes({ seen: 20, lucky: l, wrong: 0 }, 40) === null)); ok('ch5 no mistakes and nothing unseen: level', Math.abs(M.weigh({ seen: 20, lucky: 0, wrong: 0 }, 40).lo) < M.AHEAD);

/* ch7: count drawn pairs whose link comes from a shared cause, and two exact cases */
near('Phi(1.96)', M.Phi(1.96), 0.9750021, 1e-6); near('Phi(-3.5)', M.Phi(-3.5), 0.000232629, 1e-8);
for (const s of [10, 50, 64, 90]) near(`ch7 no link ${s}`, M.whoLied(0, s), 0.5, 1e-6);
{ const R = M.rng(8), g = () => { let q = -6; for (let i = 0; i < 12; i++) q += R(); return q; }, r = M.ifYesNo(0.17, 64), cut = M.PhiInv(0.36), N = 400000; let sy = 0, sx = 0, sxy = 0, sxx = 0; for (let i = 0; i < N; i++) { const x = g(), y = r * x + Math.sqrt(1 - r * r) * g() > cut ? 1 : 0; sx += x; sy += y; sxy += x * y; sxx += x * x; } const mx = sx / N, my = sy / N; near('ch7 yes/no correlation comes back', (sxy / N - mx * my) / Math.sqrt((sxx / N - mx * mx) * my * (1 - my)), 0.17, 0.006); }
near('ch7 perfect link', M.whoLied(0.99999, 50), 1, 0.003);
for (const [r, s] of [[0.13, 64], [0.17, 64], [0.5, 30], [0.9, 80]]) {
  const R = M.rng(99), z = () => { let q = -6; for (let i = 0; i < 12; i++) q += R(); return q; }, yes = [], no = []; const cut = M.PhiInv(1 - s / 100);
  for (let i = 0; i < 400000; i++) { const g = z(), x = Math.sqrt(r) * g + Math.sqrt(1 - r) * z(), y = Math.sqrt(r) * g + Math.sqrt(1 - r) * z(); (y > cut ? yes : no).push(x); }
  const k = Math.min(yes.length, no.length); let w = 0; for (let i = 0; i < k; i++) if (yes[i] > no[i]) w++; near(`ch7 counted ${r} ${s}`, M.whoLied(r, s), w / k, 0.007);
  const Q = M.rng(4); let h = 0; for (let i = 0; i < 60000; i++) { const p = M.pair(r, s, Q); if (p.liar > p.honest) h++; } near(`ch7 pairs dealt ${r} ${s}`, h / 60000, M.whoLied(r, s), 0.009);
}

/* published counts behind the charts and the percentages written by hand next to them */
{
  const F = M.FIG, P = F.peek; ok('ch6 percentages', Math.round(P.peeked / P.all * 100) === 82 && Math.round(P.denied / P.peeked * 100) === M.LIE.share && Math.round(P.named / P.denied * 100) === 72 && P.all - P.peeked === 27);
  ok('ch6 younger children', F.young.reduce((s, r) => s + r[1], 0) === 21 && F.young.reduce((s, r) => s + r[2], 0) === 52); ok('ch2 chance with four boxes', F.box.chance === 25);
}

/* prose numbers and the hand-written claims next to them */
const want = { 'ch2.half': '44', 'ch2.halfall': '39', 'ch2.p56': '75%', 'ch3.slip': '7%', 'ch3.wrong': '83%', 'ch5.n': '6', 'ch5.n12': '13', 'ch5.n3': '2', 'ch5.sc': '4.5%', 'ch5.ss': '20%', 'ch7.p': '58%', 'ch7.p2': '60%', 'ch7.sq': '3%' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every binding is pinned', Object.keys(B).every(k => want[k] != null), Object.keys(B).filter(k => want[k] == null).join());

/* copy parity, HTML hygiene, registry */
{
  const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
  ok('zh/en copy keys match', zk.length === ek.length && zk.every((k, i) => k === ek[i]));
  ok('no CJK in English', ek.every(k => !/[\u4e00-\u9fff]/.test(String(E[k]))));
  const { unprefill } = require(path.join(ROOT, 'scripts/lib/prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const left = (unprefill(raw, Z).replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[\u4e00-\u9fff]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed CJK in index.html', left.length === 0, left.join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in scripts', !/[\u4e00-\u9fff]/.test(app + fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/\bt\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => !k.endsWith('.')), miss = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key exists', miss.length === 0, miss.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  ok('page.json: essay layout', PJ.layout === 'essay');
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  for (const [l, C] of [['zh', Z], ['en', E]]) { ok(`${l} title matches the page`, Object.values(C).includes(REG.title[l])); ok(`${l} desc matches the page`, C['doc.desc'] === REG.desc[l]); }
  const SLUG = 'how-children-read-minds', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
  for (const [id, c] of Object.entries(SR.concepts)) if (c.page !== SLUG) for (const l of ['zh', 'en']) for (const a of [...((c.aliases || {})[l] || []), c.title[l] || '']) taken.set(sq(a), id);
  const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'atlas/data.js'), 'utf8'), ctx);
  const own = new Set(REG.concepts.map(c => c.id));
  for (const x of (ctx.window.ATLAS.nodes || [])) if (!own.has(x.id)) for (const l of ['zh', 'en']) for (const a of [...((x.aliases || {})[l] || []), (x.title || {})[l] || '']) if (a) taken.set(sq(a), x.id);
  const all = REG.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(sq));
  ok('no duplicate alias', new Set(all).size === all.length, all.filter((a, i) => all.indexOf(a) !== i).join());
  ok('no alias collides with a live concept', all.every(a => !taken.has(a)), all.filter(a => taken.has(a)).map(a => a + '<-' + taken.get(a)).join());
  for (const c of REG.concepts) { ok(`${c.id} is new`, !SR.concepts[c.id] || SR.concepts[c.id].page === SLUG); ok(`${c.anchor} exists`, raw.includes(`id="${c.anchor.slice(1)}"`)); ok(`${c.id} related pages live`, c.relatedPages.every(p => SR.pages[p] && SR.pages[p].status === 'live')); }
}
if (fails) { console.error(`${fails} of ${n} checks failed`); process.exit(1); }
console.log(`${n}/${n} model checks passed`);
