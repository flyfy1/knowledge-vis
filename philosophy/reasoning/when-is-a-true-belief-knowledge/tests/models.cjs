'use strict';
// Recomputes each lab another way and pins every prose number.
// Run: node philosophy/reasoning/when-is-a-true-belief-knowledge/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), read = f => fs.readFileSync(path.join(DIR, f), 'utf8'), PJ = JSON.parse(read('page.json')), REG = JSON.parse(read('REGISTRY.json'));
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `${a} vs ${b}`);
let sd = 29; const rnd = () => (sd = (sd * 48271) % 2147483647) / 2147483647;

/* ch1: eight cases; only one passes */
{
  const seen = new Set(); let pass = 0; for (let k = 0; k < 8; k++) { const s = k.toString(2).padStart(3, '0'), v = [...s].map(x => x === '1'); seen.add(M.threeKey(...v)); if (M.threeKey(...v) !== 'k' + s || M.threeOk(...v) !== (s === '111')) fails++; pass += M.threeOk(...v); for (const L of [Z, E]) ok('case named ' + s, L['ch1.name.k' + s] && L['ch1.say.k' + s]); }
  ok('eight different cases, one passes', seen.size === 8 && pass === 1);
  const mark = 'k011'; ok('a reasonable mistake is false, believed, with a reason', M.threeKey(false, true, true) === mark && /有理由/.test(Z['ch1.name.k011']));
}

/* ch2: walk a clock through a whole day, for every stopping minute */
{
  let bad = 0; for (let stop = 0; stop < 720; stop++) { let right = 0; for (let h = 0; h < 24; h++) for (let q = 0; q < 60; q++) if ((h % 12) * 60 + q === stop) right++; if (right !== 2 || M.clock(stop, 0, false).hits !== 2) bad++; } ok('right exactly twice a day for all 720 stopping minutes', bad === 0, bad); near('two of 1,440 is 1/720', 2 / 1440, 1 / 720, 1e-15);
  bad = 0; for (let i = 0; i < 20000; i++) { const s = Math.floor(rnd() * 720), l = Math.floor(rnd() * 1440), r = M.clock(s, l, false); let d = 0; while ((s + d) % 720 !== l % 720 && (s - d + 720) % 720 !== l % 720) d++; if (r.off !== d || r.right !== (d === 0) || r.shows !== s) bad++; const g = M.clock(s, l, true); if (!g.right || g.off !== 0) bad++; } ok('how far out, by stepping both ways', bad === 0, bad);
  const runs = Array.from({ length: 40 }, (_, i) => M.glances(190, 100000, 7919 * (i + 1))); near('100,000 glances: mean of 40 runs', runs.reduce((a, b) => a + b) / 40, 100000 / 720, 6); ok('glances vary', new Set(runs).size > 10);
  ok('clock faces read', M.hhmm(190, true) === '3:10' && M.hhmm(5, true) === '12:05' && M.hhmm(910, false) === '15:10' && M.hhmm(5, false) === '00:05');
}

/* ch5: count the buildings one by one */
{
  let bad = 0; for (let f = 0; f <= 19; f++) for (let s = 1; s <= 50; s++) { const fake = M.layout(f, s * 7919); if (fake.size !== f || fake.has(7)) bad++; let real = 0; for (let i = 0; i < 20; i++) if (!fake.has(i)) real++; const b = M.barns(f); if (Math.abs(b.field - real / 20) > 1e-12 || Math.abs(b.county - (380 + real) / 400) > 1e-12 || b.real !== real || b.one !== 1) bad++; } ok('1,000 fields counted building by building', bad === 0, bad);
}

/* ch6: the two tests written again from their wording, by asking about each world */
{
  let bad = 0; const parts = {}; for (const k of Object.keys(M.STORIES)) { const ws = M.worlds(k); if (ws.length !== 70 || !(ws[0].t && ws[0].b)) bad++;
    M.STORIES[k].rings.forEach((x, i) => { const c = (t, b) => ws.filter(w => w.ring === i + 1 && w.t === t && w.b === b).length; if (c(false, true) !== (x.fb || 0) || c(false, false) !== (x.fn || 0) || c(true, false) !== (x.tn || 0)) bad++; });
    let first = null; for (let r = 1; r <= 6 && !first; r++) { const f = ws.filter(w => w.ring === r && !w.t); if (f.length) first = [r, f.some(w => w.b)]; }
    const sens = new Set(); let was = true; for (let r = 1; r <= 6; r++) { let safe = true; for (const w of ws) if (w.ring <= r && w.b && !w.t) safe = false; const j = M.judge(ws, r); if (j.safe !== safe || j.near !== first[0] || j.sensitive !== !first[1]) bad++; if (safe && !was) bad++; was = safe; sens.add(j.sensitive); parts[k + r] = (j.sensitive ? 's' : '-') + (j.safe ? 'S' : '-'); } if (sens.size !== 1) bad++; }
  ok('both tests by a second reading; only safety moves; it never comes back', bad === 0, bad);
  const want = { cup3: 'sS', cup6: 's-', mirage1: '--', barn1: '--', rock1: 'sS', rock3: 's-', demon3: '-S', demon6: '--', party1: '-S', party3: '--' }; for (const k in want) ok('picture ' + k, parts[k] === want[k], parts[k]);
}

/* ch9: count the table from the raw strings; no rule survives; every clash and every doubt has its reason, and nothing else has */
{
  const need = []; for (const p of Object.keys(M.PATCHES)) { const s = M.PATCHES[p]; ok('nine cells ' + p, s.length === 9 && M.TEXTBOOK.length === 9 && M.CASES.length === 9); let c = 0, o = 0; [...s].forEach((x, i) => { if (x === 'd') o++; else if (x !== M.TEXTBOOK[i]) c++; if (x === 'd' || x !== M.TEXTBOOK[i]) need.push(`ch9.why.${p}-${M.CASES[i]}`); }); const q = M.column(p); ok('counted ' + p, q.clash === c && q.open === o && q.ok === 9 - c - o); ok('no rule survives: ' + p, c >= 1); ok('everyday seeing is knowing: ' + p, s[0] === 'y'); }
  /* the page marks each cell that no source states; the count is made from the rows, not from the constant */
  let own = 0, all = 0; for (const p of Object.keys(M.PATCHES)) { ok('sourced cells exist: ' + p, M.SOURCED[p].every(c => M.CASES.includes(c))); for (const r of M.column(p).rows) { all++; if (r.own) own++; } } ok('63 cells, 43 worked out here', all === 63 && own === 43 && all - own === M.sourced, `${all} ${own}`);
  /* one yardstick per rule: methods taken broadly make every seeing or clock reading reliable; two cases of being told the way get the same answer under skill */
  const cell = (p, c) => M.PATCHES[p][M.CASES.indexOf(c)]; ok('reliability reads all eyes and clocks alike', ['clock', 'dog', 'barn', 'sight'].every(c => cell('rely', c) === 'y')); ok('Judy and the passer-by alike', M.PATCHES && Object.keys(M.PATCHES).filter(p => p !== 'sens' && p !== 'safe').every(p => cell(p, 'party') === cell(p, 'visitor')));
  /* conditions that contain the truth can't say "knows" of a false belief; the lab-4 stories and the table must agree */
  for (const [s, c] of [['cup', 'sight'], ['barn', 'barn'], ['demon', 'demon'], ['party', 'party']]) { const j = M.judge(M.worlds(s), 3); if (cell('sens', c) !== 'd') ok('table and lab 4, sensitivity: ' + s, (cell('sens', c) === 'y') === j.sensitive); if (cell('safe', c) !== 'd') ok('table and lab 4, safety: ' + s, (cell('safe', c) === 'y') === j.safe); }
  ok('a reason for each clash and doubt', need.sort().join() === Object.keys(Z).filter(k => k.startsWith('ch9.why.')).sort().join());
}

/* prose, studies, wording rules and registry */
{
  const want = { 'ch2.expect': '139', 'ch8.west': '74', 'ch8.east': '43', 'ch8.south': '39', 'ch8.all1': '57', 'ch8.all2': '43', 'ch8.all3': '18', 'ch8.barn': '50', 'ch9.sourced': '20', 'ch9.own': '43' };
  ok('no unpinned number', Object.keys(B).sort().join() === Object.keys(want).sort().join()); for (const k in want) ok('prose ' + k, B[k] === want[k], B[k]);
  ok('group sizes of 2001', M.W2001.west[0] + M.W2001.west[1] === 66 && M.W2001.east[0] + M.W2001.east[1] === 23 && M.W2001.south[0] + M.W2001.south[1] === 23);
  for (const [k, a, b, c] of [['squirrel', 1126 / 1580, 923 / 1538], ['barn', 957 / 1515, 768 / 1525], ['diamond', 531 / 1524, 276 / 1542]]) { near('2024 counts, plain ' + k, M.HALL[k][0], 100 * a, 0.02); near('2024 counts, lucky ' + k, M.HALL[k][1], 100 * b, 0.02); }
  for (const L of [Z, E]) { const a = L['dg.hall.aria']; ok('percentages in the figure description', ['squirrel', 'barn', 'diamond'].every(k => M.HALL[k].every(v => a.includes(M.fmt(v, 0) + '%')))); ok('sizes in the figure description', M.SIZES.every(v => L['dg.sizes.aria'].includes(M.group(v)))); }
  ok('same keys in both languages', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
  const slots = s => (String(s).match(/\{[a-z]\}/g) || []).sort().join(); ok('same slots in both languages', Object.keys(Z).every(k => slots(Z[k]) === slots(E[k])), Object.keys(Z).filter(k => slots(Z[k]) !== slots(E[k])).join());
  const app = read('app.js'); ok('only the language is stored; nothing is sent', (app.match(/setItem/g) || []).length === 1 && !/sessionStorage|fetch\(|sendBeacon|XMLHttp|dataLayer|gtag|integGtm|document\.cookie|location\.hash|indexedDB|new Image|WebSocket/.test(app));
  ok('no advice to the reader in a result', Object.keys(E).filter(k => /\.(say|v)\./.test(k)).every(k => !/you should|you must|you ought/i.test(E[k]) && !/你应该|你必须/.test(Z[k])));
  const SITE = JSON.parse(fs.readFileSync(path.join(DIR, '../../../site-registry.json'), 'utf8')).pages, refs = JSON.parse(read('refs.json')).refs, dead = refs.filter(r => !SITE[r.to] || SITE[r.to].status !== 'live' || !SITE[r.to].anchors.includes(r.anchor)); ok('every linked page is live and has the section', refs.length > 0 && dead.length === 0, dead.map(r => r.to + '#' + r.anchor).join());
  ok('status is absent (draft) or live (registered)', !('status' in PJ) || PJ.status === 'live', PJ.status); for (const [l, L] of [['zh', Z], ['en', E]]) { ok(l + ' registry title is the heading', L['doc.title'].startsWith(REG.title[l]), L['doc.title']); ok(l + ' registry description', L['doc.desc'] === REG.desc[l]); }
  ok('six concepts, anchors in the page', REG.concepts.length === 6 && REG.concepts.every(c => /^#ch([1-9]|1[01])$/.test(c.anchor)));
}
console.log(`${n - fails}/${n} model checks passed`); process.exit(fails ? 1 : 0);
