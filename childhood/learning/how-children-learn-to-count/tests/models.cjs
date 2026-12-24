'use strict';
// Model and copy tests for "How Do Children Learn to Count?". Run: node childhood/learning/how-children-learn-to-count/tests/models.cjs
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

/* ch1: recount each puppet with tally marks instead of the page's judge(); start and direction never change the total */
const HOW = { left: ['none', 0], mid: ['none', 0], back: ['none', 0], skip: ['each', -1], twice: ['each', 1], luck: ['each', 0], words: ['order', 0], drop: ['order', 1] };
ok('ch1 every kind of count is shown', M.PUPPET.length === 8 && M.PUPPET.every(([m]) => HOW[m]));
for (const [mode, [rule, off]] of Object.entries(HOW)) for (let k = 5; k <= 9; k++) {
  const s = M.count(mode, k), q = M.judge(s, k), touched = s.map(x => x.o).sort((a, b) => a - b).join(), all = Array.from({ length: k }, (_, i) => i).join(), said = s.map(x => x.w).join(), song = s.map((_, i) => i + 1).join();
  ok(`ch1 ${mode} ${k} rule`, q.rule === (touched !== all ? 'each' : said !== song ? 'order' : 'none') && q.rule === rule, q.rule);
  ok(`ch1 ${mode} ${k} total`, q.total - k === off, String(q.total - k));
}

/* ch2: the published time per item, one item at a time */
for (let k = 1; k <= 9; k++) { let lo = 0, hi = 0; for (let i = 2; i <= k; i++) { lo += i <= 4 ? 50 : 250; hi += i <= 4 ? 80 : 350; } ok(`ch2 time ${k}`, M.extra(k)[0] === lo && M.extra(k)[1] === hi); }
for (let k = 1; k <= 9; k++) for (const g of [false, true]) for (let s = 1; s <= 40; s++) {
  const P = M.scatter(k, s, g); let near0 = 9; P.forEach((p, i) => P.slice(i + 1).forEach(q => { near0 = Math.min(near0, Math.hypot(p[0] - q[0], p[1] - q[1])); }));
  if (P.length !== k || near0 < 0.09 || P.some(([x, y]) => x < 0.04 || x > 0.96 || y < 0.04 || y > 0.96)) ok(`ch2 layout ${k} ${g} ${s}`, false, `${P.length} ${near0}`);
}
for (const k of [8, 10, 12, 16, 20, 32]) { const P = M.cloud(k, 5); ok(`ch3 cloud ${k}`, P.length === k && P.every(p => Math.hypot(...p) <= 0.93)); }

/* ch3: look two hundred thousand times instead of using the formula; and the two values worked out in the brief */
{
  const g = R => { let s = -6; for (let i = 0; i < 12; i++) s += R(); return s; };
  for (const [a, b] of [...Object.values(M.PAIRS), [7, 8], [7, 14]]) for (const w of [0.1, 0.22, 0.3, 0.6]) { const R = M.rng(a * 100 + b), N = 200000; let hit = 0; for (let i = 0; i < N; i++) if (b * (1 + w * g(R)) > a * (1 + w * g(R))) hit++; near(`ch3 counted ${a}/${b} w ${w}`, M.pRight(a, b, w), hit / N, 0.006); }
  near('ch3 8 v 16 at 0.3', M.pRight(8, 16, 0.3), 0.93, 0.005); near('ch3 8 v 10 at 0.3', M.pRight(8, 10, 0.3), 0.70, 0.005);
  for (let w = 0.05; w <= 0.6; w += 0.05) near('ch3 only the ratio matters', M.pRight(8, 16, w), M.pRight(16, 32, w), 1e-12);
}

/* ch4: the invented child's rule, written out a second way (toys added one at a time, each with chance 0.6, up to a pile of ten) */
{
  const cell = (lv, q, g) => { if (lv === 5 || q <= lv) return g === q ? 0.9 : 0.1 / 9; if (g <= lv) return 0.1 / lv; let left = 0.9; for (let k = lv + 1; k < g; k++) left *= 0.6; return g === 10 ? left : left * 0.4; };
  for (const lv of M.LEVELS) for (let q = 1; q <= 6; q++) { let s = 0; for (let g = 1; g <= 10; g++) { s += M.share(lv, q, g); near(`ch4 rule ${lv} ${q} ${g}`, M.share(lv, q, g), cell(lv, q, g), 1e-12); } near(`ch4 answers add to one ${lv} ${q}`, s, 1, 1e-12); }
  for (const [lv, q] of [[1, 3], [3, 5], [5, 6]]) { const c = Array(11).fill(0), N = 100000; for (let i = 0; i < N; i++) c[M.answer(lv, q, (i + 0.5) / N)]++; c.forEach((x, g) => near(`ch4 sampling ${lv} ${q} ${g}`, x / N, M.share(lv, q, g), 2e-4)); }
  // multiply the odds step by step, answer by answer
  const H = [[3, 2], [2, 2], [5, 4], [1, 1]]; let p = Array(5).fill(1); for (const [q, g] of H) { p = p.map((x, i) => x * cell(i + 1, q, g)); const z = p.reduce((a, b) => a + b); p = p.map(x => x / z); }
  M.odds(H).forEach((x, i) => near(`ch4 odds ${i + 1}`, x, p[i], 1e-9)); ok('ch4 no answers, equal odds', M.odds([]).every(x => Math.abs(x - 0.2) < 1e-12));
  // does asking work? with one to six asked twice, the best match is usually the true group; it is not always, as the page says
  let hit = 0, N = 0; const R = M.rng(8); for (const lv of M.LEVELS) for (let i = 0; i < 400; i++) { const h = []; for (let q = 1; q <= 6; q++) for (let k = 0; k < 2; k++) h.push([q, M.answer(lv, q, R())]); const o = M.odds(h); N++; if (o.indexOf(Math.max(...o)) + 1 === lv) hit++; } ok('ch4 twelve requests mostly find the group', hit / N > 0.8 && hit < N, String(hit / N));
  // ages, typed again from the printed tables (years;months, both experiments; and decimal years) and joined here
  const mo = s => { const [y, m] = s.split(';').map(Number); return 12 * y + m; }, US = { 1: [[13, '2;5', '4;0'], [18, '2;6', '3;11']], 2: [[15, '2;7', '3;10'], [15, '2;4', '3;8']], 3: [[19, '2;9', '4;5'], [20, '2;10', '4;2']], 4: [[3, '3;4', '3;9'], [1, '3;10', '3;10']], 5: [[19, '3;6', '4;4'], [20, '3;2', '4;1']], 6: [[69, '2;5', '4;5'], [74, '2;4', '4;2']] };
  const CN = { 1: [2, 3.41, 3.45], 2: [7, 2.81, 3.62], 3: [5, 3.40, 3.54], 4: [2, 4.03, 4.14], 5: [22, 2.99, 5.75], 6: [38, 2.81, 5.75] };
  for (let k = 1; k <= 6; k++) { const u = US[k]; ok(`ch4 ages us ${k}`, M.AGES[k].us.join() === [u[0][0] + u[1][0], Math.min(mo(u[0][1]), mo(u[1][1])), Math.max(mo(u[0][2]), mo(u[1][2]))].join()); ok(`ch4 ages cn ${k}`, M.AGES[k].cn.join() === [CN[k][0], Math.round(CN[k][1] * 12), Math.round(CN[k][2] * 12)].join()); }
  for (const s of ['us', 'cn']) { ok(`ch4 heads add up ${s}`, M.LEVELS.reduce((a, k) => a + M.AGES[k][s][0], 0) === M.AGES[6][s][0]); ok(`ch4 no line past the oldest child ${s}`, M.LEVELS.every(k => M.AGES[k][s][1] >= M.AGES[6][s][1] && M.AGES[k][s][2] <= M.AGES[6][s][2])); }
  ok('ch4 ages overlap: every group has children of 40 to 45 months', M.LEVELS.every(k => M.ages(k)[1] <= 40 && M.ages(k)[2] >= 45));
}

/* ch6: write the lists out by hand and count the different words in them */
{
  const EN = 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TY = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
  const list = [...EN, ...TY.flatMap(t => [t, ...EN.slice(0, 9).map(u => t + ' ' + u)]), 'one hundred'];
  ok('ch6 a hundred names', list.length === 100 && list.every((s, i) => s === M.english(i + 1).join(' ')));
  for (const N of [1, 9, 10, 11, 13, 19, 20, 21, 45, 90, 99, 100]) ok(`ch6 English ${N}`, M.pieces(N, 'en') === new Set(list.slice(0, N).join(' ').split(' ')).size);
  for (let N = 1; N <= 100; N++) { const c = M.chinese(N), v = N === 100 ? 100 : c.reduce((s, d) => (d === 10 ? (s || 1) * 10 : s + d), 0); if (v !== N) ok(`ch6 Chinese ${N}`, false, c.join()); }
  ok('ch6 Chinese totals', M.pieces(9, 'zh') === 9 && M.pieces(10, 'zh') === 10 && M.pieces(99, 'zh') === 10 && M.pieces(100, 'zh') === 11);
  ok('ch6 English pieces', [...new Set(list.slice(0, 99).join(' ').split(' ').flatMap(M.split))].sort().join() === 'eight,eleven,fif,five,four,nine,one,seven,six,teen,ten,thir,three,twelve,twen,two,ty'.split(',').sort().join());
  let more = true; for (let N = 1; N <= 100; N++) for (const l of [false, true]) if (M.pieces(N, 'en', l) < M.pieces(N, 'zh')) more = false; ok('ch6 English never needs fewer', more);
  for (let N = 1; N <= 100; N++) for (const l of [false, true]) if (M.pieces(N, 'en', l) > M.pieces(N, 'zh') && N < 11) ok('ch6 "from there on" only after ten', false, String(N));
}

/* ch8: act the additions out, slipping at random */
for (const [a, b, s] of [[3, 5, 0.03], [5, 3, 0.03], [9, 9, 0.1], [1, 1, 0.2]]) {
  const S = M.steps(a, b); ok(`ch8 steps ${a}+${b}`, M.total(S.all) === 2 * (a + b) && M.total(S.once) === a + b && M.total(S.on) === b);
  for (const k of ['all', 'once', 'on']) { const R = M.rng(a * 10 + b), N = 100000; let good = 0; for (let i = 0; i < N; i++) { let fine = true; for (let j = 0; j < M.total(S[k]); j++) if (R() < s) fine = false; if (fine) good++; } near(`ch8 acted ${k} ${a}+${b}`, M.clean(S[k], s), good / N, 0.006); }
}

/* prose numbers and the hand-written claims next to them */
const want = { 'ch1.all': '80', 'ch1.not': '35', 'ch3.p816': '93%', 'ch3.p1632': '93%', 'ch3.p810': '70%', 'ch4.a1lo': '2.4', 'ch4.a1hi': '4.0', 'ch4.a5lo': '3.0', 'ch4.a5hi': '5.8', 'ch6.zh': '10', 'ch6.en': '27', 'ch6.loose': '17', 'ch8.all': '61%', 'ch8.on': '86%', 'ch8.swap': '91%', 'ch9.p78': '67%', 'ch9.p714': '98%' };
for (const [k, v] of Object.entries(want)) ok(`prose ${k}`, B[k] === v, `${B[k]} vs ${v}`);
ok('every binding is pinned', Object.keys(B).every(k => want[k] != null));
ok('ch1 the figure: 19 of 42 and 16 of 38', ['us', 'cn'].map(s => M.RECITE[s].slice(0, 4).reduce((a, b) => a + b) + '/' + M.RECITE[s].reduce((a, b) => a + b)).join() === '19/42,16/38' && [Z, E].every(C => /42.*19|19.*42/.test(C['dg.recite.a']) && /38.*16|16.*38/.test(C['dg.recite.b'])));
ok('ch1 and ch4 share one head count for the Chinese study', M.LEVELS.every((k, i) => M.AGES[k].cn[0] === M.RECITE.cn[i]));
for (const C of [Z, E]) { ok('no link to a held page', !/how-cancer-starts|why-teeth-decay|what-blood-pressure-means|why-food-goes-bad|how-kidneys-clean-blood|how-digestion-works/.test(JSON.stringify(C))); }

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
  ok('page.json: essay layout, not registered yet', PJ.layout === 'essay' && PJ.status === undefined);
  const REG = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8')), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('at most 6 concepts plus the frontier', REG.concepts.length <= 7);
  for (const [l, C] of [['zh', Z], ['en', E]]) { ok(`${l} title matches the page`, Object.values(C).includes(REG.title[l])); ok(`${l} desc matches the page`, C['doc.desc'] === REG.desc[l]); }
  const SLUG = 'how-children-learn-to-count', sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·’'–—]/g, ''), taken = new Map();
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
