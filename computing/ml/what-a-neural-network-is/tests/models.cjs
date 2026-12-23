'use strict';
// Pins the models, the shipped digit weights and the prose numbers. Run: node computing/ml/what-a-neural-network-is/tests/models.cjs
// --retrain also re-runs train.cjs (about 40 s) and compares its output with weights.js byte for byte.
const path = require('path'), fs = require('fs'), os = require('os'), vm = require('vm');
const DIR = path.join(__dirname, '..'), M = require(path.join(DIR, 'models.js')), W = require(path.join(DIR, 'weights.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const c = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), c); return c.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), json = f => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8'));
let n = 0, bad = 0;
const ok = (name, c, info) => { n++; if (!c) { bad++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const near = (name, a, b, tol) => ok(name, Math.abs(a - b) <= tol, `got ${a}, expected ${b} ± ${tol}`);

/* ch2: one neuron */
const P = M.percRun(M.NEURON, M.MELONS);
ok('melons: starts at 15, ends at 20', M.score(M.NEURON, M.MELONS) === 15 && P.done && M.score(P.P, M.MELONS) === 20);
ok('ch2 bindings', B['ch2.start'] === '15' && B['ch2.n'] === String(P.n) && B['ch2.b'] === (-P.P.b).toFixed(0));
near('bias prints without rounding', -P.P.b, Number(B['ch2.b']), 1e-9);
{ const r = M.rng(9); let best = 0; for (let i = 0; i < 100000; i++) best = Math.max(best, M.score({ w1: r.n(), w2: r.n(), b: r.n() * 10 }, M.XORPTS)); ok('no line gets 4 of 4 corners', best === 3, best); }
ok('perceptron rule never settles on XOR', !M.percRun({ w1: 1, w2: 1, b: -5 }, M.XORPTS, 20000).done);

/* ch3: XOR */
for (const [a, b, t] of M.XOR) ok(`hand-set XOR ${a}${b}`, M.xorHand(a, b).y === t);
{ const r = M.rng(4), p = Array.from({ length: 9 }, () => r.n());
  for (const g of [true, false]) { const d = M.xorGrad(p, g); p.forEach((v, i) => { const q = p.slice(), h = 1e-5; q[i] = v + h; const a = M.xorLoss(q, g); q[i] = v - h; near(`xor gradient ${g} ${i}`, d[i], (a - M.xorLoss(q, g)) / 2 / h, 1e-8); }); } }
near('without a gate the loss stops at ln 2', M.xorTrain({ gate: false }).loss, Math.LN2, 1e-4);
ok('no gate never solves XOR', M.xorRate(60, false) === 0);
ok('default start solves XOR', M.xorTrain({ seed: 6 }).right === 4);
{ let strict = 0; for (let s = 1; s <= 200; s++) { const R = M.xorTrain({ seed: s, every: 4000 }); if (M.XOR.every(([a, b, t]) => { const y = M.xorFwd(R.p, a, b, true).y; return Math.abs(y - .5) > .02 && (y > .5) === !!t; })) strict++; } ok('success count, margin rule of the page', String(strict) === B['ch3.rate'], strict); }
near('stacking without a gate', 2 * (3 * 7 + 1) + 5, 6 * 7 + 7, 0);

/* ch4: curve fitting */
{ const f = x => M.relu(x) - 2 * M.relu(x - 1) + M.relu(x - 2); ok('three folds make a tent', f(-1) === 0 && f(1) === 1 && f(.5) === .5 && f(2) === 0 && f(5) === 0); }
{ const e = M.FIT.widths.map(N => M.fitNet(N, M.targetArr('wave')).run(M.FIT.steps)); ok('error falls 1 → 8 units', e[0].rmse() > e[1].rmse() && e[1].rmse() > e[2].rmse() && e[2].rmse() > e[3].rmse()); ok('8 → 32 gains under 0.02', e[3].rmse() - e[5].rmse() < .02); ok('folds ≤ units', e.every((s, i) => s.folds().length <= M.FIT.widths[i]));
  const s = M.fitNet(8, M.targetArr('wave')).run(3000).run(3000); near('same result in pieces', s.rmse(), e[3].rmse(), 1e-12); }
{ let m = 0; for (let i = 0; i < 1e5; i++) { const x = i / 1e5, mid = (Math.floor(x * 100) + .5) / 100; m = Math.max(m, Math.abs(2 * x - 2 * mid)); } near('staircase bound is reached by slope 2', m, M.stair(2, 1, 100), 1e-4); }

/* ch5: softmax */
{ const z = M.SOFT.z, p = M.softmax(z); near('sums to 1', p.reduce((a, b) => a + b), 1, 1e-12); near('+10 changes nothing', M.softmax(z.map(v => v + 10))[0], p[0], 1e-12); near('ratio e^1.5', p[0] / p[1], Math.exp(1.5), 1e-9);
  for (const T of [1, .5, 3]) M.softGrad(z, T, 3).forEach((g, i) => { const h = 1e-5, a = z.slice(), b = z.slice(); a[i] += h; b[i] -= h; near(`loss slope T=${T} ${i}`, g, (M.xent(M.softmax(a, T), 3) - M.xent(M.softmax(b, T), 3)) / 2 / h, 1e-7); }); }

/* ch1, 6, 7: the shipped digit network */
{ const D = M.DIG, R = W.report, p = M.unpack(W.digits), T = M.digitSet(D.test, D.seedTest), e = M.evalNet(p, D.hidden, T);
  ok('4,978 numbers', p.length === 4978 && B['d.params'] === '4,978' && M.layerParams(196, 24) + M.layerParams(24, 10) === 4978);
  near('test accuracy as reported', e.acc, R.main.test, 1e-4); ok('mistakes as reported', e.wrong === R.main.wrong, e.wrong);
  ok('more examples, better on new pictures', R.sizes.every((s, i) => !i || s[2] > R.sizes[i - 1][2]));
  ok('hidden layer removes more than half the errors', 1 - R.main.test < (1 - R.linear) / 2);
  ok('frozen features are far worse', R.frozen < R.main.test - .3);
  const o = M.netFwd(p, D.hidden, M.render(M.NOTDIGIT)).p; ok('crossed box gets a confident digit', String(M.argmax(o)) === B['ch7.oddd'] && Math.max(...o) > .5);
  ok('every plain glyph is read correctly', M.GLYPHS.every((g, d) => g.every(s => M.argmax(M.netFwd(p, D.hidden, M.render(s)).p) === d)));
  // a short run on 200 digits
  const S = M.digitSet(200, 5), a = M.evalNet(M.newNet(24, 3), 24, S).loss, b = M.evalNet(M.trainNet(S, { steps: 300 }), 24, S).loss; ok('training lowers the loss', b < a / 2); }

/* copy and registry */
ok('same keys in both languages', Object.keys(Z).sort().join() === Object.keys(E).sort().join());
ok('no Chinese in English', !Object.values(E).some(s => /[\u4e00-\u9fff]/.test(s)));
{ const G = json('REGISTRY.json'); ok('7 concepts (6 + frontier), anchors exist', G.concepts.length === 7 && G.concepts.every(c => Z['toc.' + c.anchor.slice(1)])); ok('registered as live', json('page.json').status === 'live'); ok('description about 150 characters', G.desc.en.length >= 130 && G.desc.en.length <= 165); }
if (process.argv.includes('--retrain')) {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'nn-')), 'w.js');
  require('child_process').execFileSync('node', [path.join(DIR, 'train.cjs'), '--out', f]); ok('retraining gives identical weights', fs.readFileSync(f, 'utf8') === fs.readFileSync(path.join(DIR, 'weights.js'), 'utf8')); fs.rmSync(path.dirname(f), { recursive: true });
}
console.log(`${n - bad}/${n} model checks passed`); process.exit(bad ? 1 : 0);
