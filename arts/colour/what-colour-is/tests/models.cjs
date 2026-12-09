'use strict';
// Pins the page's models against published values, closed forms and independent recomputation, and the prose numbers
// ({=…} bindings) against them. Also: copy parity, no hand-typed Chinese in index.html outside pre-fill, every literal
// key app.js uses exists, registry shape, forbidden aliases, must-link refs.
// Run: node arts/colour/what-colour-is/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');

/* the observer tables */
{
  near('CIE ȳ peaks at 1 at 555 nm', M.CMF[M.GRID.indexOf(555)].y, 1, 0);
  // published CIE 1931 chromaticities of single wavelengths (CIE 015 tables)
  for (const [l, x, y] of [[450, 0.1566, 0.0177], [500, 0.0082, 0.5384], [520, 0.0743, 0.8338], [580, 0.5125, 0.4866], [620, 0.6915, 0.3083]]) {
    const p = M.locusXY(l); near(`locus x at ${l}`, p[0], x, 6e-4); near(`locus y at ${l}`, p[1], y, 6e-4);
  }
  near('equal-energy white x ≈ 1/3', M.E_XY[0], 1 / 3, 1e-3); near('equal-energy white y ≈ 1/3', M.E_XY[1], 1 / 3, 1e-3);
  const pk = M.conePeaks();
  ok('cone peaks in the expected bands (L 560–575, M 535–550, S 435–450)', pk[0] >= 560 && pk[0] <= 575 && pk[1] >= 535 && pk[1] <= 550 && pk[2] >= 435 && pk[2] <= 450, pk.join());
  ok('cone tables non-negative and peak-normalised', M.LMSBAR.every(r => r.every(v => v >= 0)) && [0, 1, 2].every(k => Math.abs(Math.max(...M.LMSBAR.map(r => r[k])) - 1) < 0.01));
  // Grassmann: the response to a sum is the sum of responses
  const a = M.GRID.map(M.band(470, 20)), b = M.GRID.map(M.band(600, 30)), s = a.map((v, i) => 2 * v + 0.5 * b[i]);
  const la = M.toLMS(a), lb = M.toLMS(b), ls = M.toLMS(s);
  ok('cone responses are linear (Grassmann)', [0, 1, 2].every(k => Math.abs(ls[k] - 2 * la[k] - 0.5 * lb[k]) < 1e-9));
}

/* 3×3 algebra */
{
  const A = [[2, 1, 0.5], [0.3, 3, 1], [1, -1, 4]], I = M.mmul(A, M.inv3(A));
  ok('inv3 gives the identity', I.every((r, i) => r.every((v, k) => Math.abs(v - (i === k ? 1 : 0)) < 1e-12)));
  ok('CAT02 rows sum to 1', M.XYZ2LMS.every(r => Math.abs(r[0] + r[1] + r[2] - 1) < 1e-4));
}

/* ch1 */
{
  const m = M.GRID.map(M.mono(580)), w = M.matchWeights(m);
  const mix = M.addSpec([w[0], M.band(M.PRIM.r, M.PRIM.sig)], [w[1], M.band(M.PRIM.g, M.PRIM.sig)], [w[2], M.band(M.PRIM.b, M.PRIM.sig)]);
  const lm = M.toLMS(m), lx = M.toLMS(mix);
  ok('ch1 the twin has the same three numbers', [0, 1, 2].every(k => Math.abs(lm[k] - lx[k]) < 1e-9 * Math.max(1, lm[k])));
  ok('ch1 the twin has almost no light at 580 nm', mix[M.GRID.indexOf(580)] < 1e-3, mix[M.GRID.indexOf(580)]);
  ok('ch1 a 500 nm light needs negative red', M.matchWeights(M.GRID.map(M.mono(500)))[0] < -0.05);
  const w2 = M.matchWeights(m, null, [1, 2]), l2 = M.toLMS(M.addSpec([w2[1], M.band(M.PRIM.g, M.PRIM.sig)], [w2[2], M.band(M.PRIM.b, M.PRIM.sig)]));
  ok('ch1 dichromat: two lights match M and S', Math.abs(l2[1] - lm[1]) < 1e-9 && Math.abs(l2[2] - lm[2]) < 1e-9);
  ok('ch1 flat spectrum reads 100, 100, 100', M.lms100(() => 1).every(v => Math.abs(v - 100) < 1e-9));
  near('ch1 female rate = 0.02² + 0.06²', M.femaleRate(), 0.004, 1e-12);
  near('ch1 pooled square = 0.08²', M.pooledSquare(), 0.0064, 1e-12);
  ok('ch1 bindings', B['ch1.pL'] === '570' && B['ch1.pM'] === '545' && B['ch1.pS'] === '445' && B['ch1.L580'] === '8.4' && B['ch1.M580'] === '6.9'
    && B['ch1.wR'] === '0.58' && B['ch1.wG'] === '0.37' && B['ch1.wB'] === '−0.002' && B['ch1.female'] === '0.40' && B['ch1.pooled'] === '0.64',
    JSON.stringify(['pL', 'pM', 'pS', 'L580', 'M580', 'wR', 'wG', 'wB', 'female', 'pooled'].map(k => B['ch1.' + k])));
  ok('ch1 prose states the 8% / 0.5% figures and the phone-page pigment peaks', zh.includes('8% 的男性和 0.5% 的女性') && zh.includes('约 563、534、420 纳米'));
}

/* ch2 */
{
  for (const [a, b, s] of [[620, 540, 0.5], [450, 630, 0.5], [480, 580, 0.3]]) {
    const r = M.mix2(a, b, s), cross = (r.b[0] - r.a[0]) * (r.xy[1] - r.a[1]) - (r.b[1] - r.a[1]) * (r.xy[0] - r.a[0]);
    ok(`ch2 mix of ${a} and ${b} lies on their segment`, Math.abs(cross) < 1e-12 && r.along > 0 && r.along < 1);
  }
  for (const l of [470, 500, 560, 600]) near(`ch2 dominant wavelength of a ${l} nm light`, M.dominant(M.xy(M.toXYZ(M.mono(l)))).l, l, 1.5);
  const mg = M.dominant(M.mix2(450, 630, 0.5).xy);
  ok('ch2 magenta has no dominant wavelength (purple line), complementary in the green', mg.purple && mg.l > 545 && mg.l < 565, JSON.stringify(mg));
  const c = M.complementOf(480), s = M.whiteShare(480, Math.round(c)), p = M.mix2(480, Math.round(c), s).xy;
  ok('ch2 480 nm and its complement mix to (near) white', Math.hypot(p[0] - M.E_XY[0], p[1] - M.E_XY[1]) < 0.004, p.join());
  // the locus area by an independent grid count inside the hull
  const H = M.HULL, inside = q => { let ins = false; for (let i = 0, j = H.length - 1; i < H.length; j = i++) { const a = H[i], b = H[j]; if (((a[1] > q[1]) !== (b[1] > q[1])) && (q[0] < (b[0] - a[0]) * (q[1] - a[1]) / (b[1] - a[1]) + a[0])) ins = !ins; } return ins; };
  let cnt = 0; const st = 0.002; for (let x = st / 2; x < 0.8; x += st) for (let y = st / 2; y < 0.9; y += st) if (inside([x, y])) cnt++;
  near('ch2 locus area: polygon vs grid count', M.locusArea(), cnt * st * st, 0.002);
  ok('ch2 bindings', B['ch2.yel'] === '572' && B['ch2.yelP'] === '98' && B['ch2.mgx'] === '0.321' && B['ch2.mgy'] === '0.100' && B['ch2.mgComp'] === '557' && B['ch2.c480'] === '580' && B['ch2.wShare'] === '56',
    JSON.stringify(['yel', 'yelP', 'mgx', 'mgy', 'mgComp', 'c480', 'wShare'].map(k => B['ch2.' + k])));
}

/* ch3 */
{
  const lw = M.toLMS(M.lightSpec(1, 1, 1));
  ok('ch3 the three lights at full make the equal-energy white ratios', [0, 1, 2].every(k => Math.abs(lw[k] / M.E_LMS[k] - lw[0] / M.E_LMS[0]) < 1e-9));
  const t1 = M.transmit(0.7, 0, 0.4), t2 = M.transmit(0.3, 0.5, 0.2), t3 = M.transmit(1, 0.5, 0.6);
  ok('ch3 Beer–Lambert: stacked layers multiply', t3.every((v, i) => Math.abs(v - t1[i] * t2[i]) < 1e-12));
  const W = M.relY(M.lightSpec(1, 1, 1)), rel = (r, g, b) => M.relY(M.lightSpec(r, g, b)) / W;
  near('ch3 luminance adds: R + G + B = 1', rel(1, 0, 0) + rel(0, 1, 0) + rel(0, 0, 1), 1, 1e-12);
  ok('ch3 C + Y is green, C + M + Y nearly black', Math.abs(M.dominant(M.xy(M.toXYZ(M.filtered(1, 0, 1)))).l - 529) < 3 && M.relY(M.filtered(1, 1, 1)) < 0.03);
  ok('ch3 bindings', B['ch3.rgDom'] === '574' && B['ch3.rg'] === '93' && B['ch3.r'] === '32' && B['ch3.g'] === '61' && B['ch3.b'] === '7' && B['ch3.cY'] === '32' && B['ch3.mY'] === '20' && B['ch3.yY'] === '87' && B['ch3.cyDom'] === '529' && B['ch3.cyY'] === '22' && B['ch3.cmyY'] === '1.6',
    JSON.stringify(['rgDom', 'rg', 'r', 'g', 'b', 'cY', 'mY', 'yY', 'cyDom', 'cyY', 'cmyY'].map(k => B['ch3.' + k])));
}

/* ch4 */
{
  const IEC = [[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]];
  ok('ch4 sRGB matrix from primaries + D65 equals IEC 61966-2-1', M.SRGB_M.every((r, i) => r.every((v, k) => Math.abs(v - IEC[i][k]) < 1e-4)), JSON.stringify(M.SRGB_M));
  const Wx = M.mul(M.SRGB_M, [1, 1, 1]); near('ch4 R = G = B = 1 gives D65 x', Wx[0] / (Wx[0] + Wx[1] + Wx[2]), 0.3127, 1e-9); near('ch4 white has Y = 1', Wx[1], 1, 1e-12);
  const tri = T => M.polyArea(T) / M.locusArea();
  near('ch4 sRGB share = shoelace area / locus area (fully inside)', M.gamutShare(M.GAMUTS.srgb), tri(M.GAMUTS.srgb), 1e-9);
  near('ch4 sRGB triangle area', M.polyArea(M.GAMUTS.srgb), 0.11205, 1e-5);
  near('ch4 P3 contains sRGB', M.overlapShare(M.GAMUTS.p3, M.GAMUTS.srgb), 1, 1e-9);
  const uv = M.toUV(M.D65); near('ch4 D65 u′', uv[0], 0.1978, 2e-4); near('ch4 D65 v′', uv[1], 0.4683, 2e-4);
  for (const [l, p] of [[630, [0.708, 0.292]], [532, [0.170, 0.797]], [467, [0.131, 0.046]]]) { const q = M.locusXY(l); ok(`ch4 Rec. 2020 primary at ${l} nm on the locus`, Math.abs(q[0] - p[0]) < 0.002 && Math.abs(q[1] - p[1]) < 0.002, q.join()); }
  ok('ch4 bindings', B['ch4.srgb'] === '33.6' && B['ch4.p3'] === '45.6' && B['ch4.r2020'] === '63.6' && B['ch4.srgbUV'] === '33.3' && B['ch4.p3UV'] === '41.8' && B['ch4.r2020UV'] === '57.3' && B['ch4.ink'] === '38' && B['ch4.inkOut'] === '16' && B['ch4.row'].zh === '0.2126、0.7152、0.0722',
    JSON.stringify(['srgb', 'p3', 'r2020', 'srgbUV', 'p3UV', 'r2020UV', 'ink', 'inkOut', 'row'].map(k => B['ch4.' + k])));
}

/* ch5 */
{
  near('ch5 sRGB decode(128/255)', M.srgbDecode(128 / 255), 0.21586, 1e-5);
  ok('ch5 sRGB encode ∘ decode = identity', [0, 0.01, 0.04045, 0.2, 0.5, 0.9, 1].every(v => Math.abs(M.srgbEncode(M.srgbDecode(v)) - v) < 1e-6));
  near('ch5 L*(1) = 100', M.Lstar(1), 100, 1e-9);
  near('ch5 L* continuous at the knee', M.Lstar(216 / 24389 + 1e-12) - M.Lstar(216 / 24389 - 1e-12), 0, 1e-6);
  near('ch5 L*(0.18)', M.Lstar(0.18), 49.5, 0.05);
  near('ch5 8-bit linear: first step is the worst, 903.3/255', M.banding(8, 1).worst, 24389 / 27 / 255, 1e-9);
  ok('ch5 bindings', B['ch5.L18'] === '49.5' && B['ch5.Y50'] === '18.4' && B['ch5.lin8'] === '3.5' && B['ch5.enc8'] === '0.5' && B['ch5.lin10'] === '0.9' && B['ch5.lin12'] === '0.22' && B['ch5.dkLin'] === '3' && B['ch5.dkEnc'] === '28' && B['ch5.c128'] === '21.6' && B['ch5.avg'] === '21' && B['ch5.c50'] === '188',
    JSON.stringify(['L18', 'Y50', 'lin8', 'enc8', 'lin10', 'lin12', 'dkLin', 'dkEnc', 'c128', 'avg', 'c50'].map(k => B['ch5.' + k])));
}

/* ch6 */
{
  // Wien's law: peak of the 5000 K spectrum at 2.898e6/5000 nm
  let best = 0, bl = 0; for (let l = 300; l <= 900; l += 0.5) { const v = M.planck(l, 5000); if (v > best) { best = v; bl = l; } }
  near('ch6 Wien peak at 5000 K', bl, 2.8978e6 / 5000, 1);
  near('ch6 McCamy CCT of D65', M.mccamy(M.D65), 6504, 5);
  near('ch6 McCamy recovers the blackbody temperature at 4000 K', M.mccamy(M.bbXY(4000)), 4000, 40);
  const id = M.inferSurface(M.DRESS.body, M.REF_T, 1);
  ok('ch6 von Kries with the reference light changes nothing', id.lin.every((v, i) => Math.abs(v - M.DRESS.body[i]) < 1e-9));
  const d0 = M.dressAt(0), d1 = M.dressAt(1);
  ok('ch6 assume shade: white and gold', d0.nb === 'white' && d0.nl === 'gold' && Math.abs(d0.body.lab[2]) < 8, JSON.stringify(d0.body.lab));
  ok('ch6 assume a bright warm lamp: blue and black', d1.nb === 'blue' && d1.nl === 'black' && d1.body.lab[2] < -30, JSON.stringify(d1.body.lab));
  ok('ch6 discounting a bluer light makes the cloth yellower', d0.body.lab[2] > M.dressAt(0.5).body.lab[2] && M.dressAt(0.5).body.lab[2] > d1.body.lab[2]);
  ok('ch6 guess endpoints', Math.abs(M.guess(0).T - 12000) < 1e-6 && Math.abs(M.guess(1).T - 3000) < 1e-6 && Math.abs(M.guess(1).k - 2.2) < 1e-9);
  ok('ch6 bindings', B['ch6.bbx'] === '0.3135' && B['ch6.bby'] === '0.3236' && B['ch6.cct'] === '6,505' && B['ch6.n0b'].zh === '白色' && B['ch6.n0l'].zh === '金色' && B['ch6.n1b'].zh === '蓝色' && B['ch6.n1l'].zh === '黑色',
    JSON.stringify(['bbx', 'bby', 'cct', 'n0b', 'n0l', 'n1b', 'n1l'].map(k => B['ch6.' + k])));
  ok('ch6 dress survey figures as stated', zh.includes('57% 看成蓝黑，30% 看成白金，11% 看成蓝棕'));
}

/* ch7 */
{
  ok('ch7 zero thickness reflects nothing', M.filmR(550, 0) === 0 || M.filmR(550, 0) < 1e-15);
  const r = 0.33 / 2.33;
  near('ch7 first maximum = 4r²/(1+r²)²', M.filmR(550, M.firstMax(550)), 4 * r * r / Math.pow(1 + r * r, 2), 1e-12);
  // independent closed form for a symmetric non-absorbing film: R = 2r²(1 − cos δ) / (1 + r⁴ − 2r² cos δ)
  for (const [l, d] of [[450, 137], [600, 410], [520, 88]]) { const dl = 4 * Math.PI * 1.33 * d / l; near(`ch7 Airy closed form λ=${l} d=${d}`, M.filmR(l, d), 2 * r * r * (1 - Math.cos(dl)) / (1 + r ** 4 - 2 * r * r * Math.cos(dl)), 1e-12); }
  near('ch7 periodic in thickness by λ/(2n)', M.filmR(550, 77 + 550 / 2.66), M.filmR(550, 77), 1e-12);
  near('ch7 second-order peak of a 300 nm film: 2nd/1.5', M.filmPeak(300, 1.33, 0), 2 * 1.33 * 300 / 1.5, 1);
  const ct = Math.sqrt(1 - Math.pow(Math.sin(Math.PI / 6) / 1.33, 2));
  near('ch7 tilted 30°: 2nd·cosθt/1.5', M.filmPeak(300, 1.33, 30), 2 * 1.33 * 300 * ct / 1.5, 1.5);
  ok('ch7 the 200 nm film is a purple-line colour', M.dominant(M.xy(M.filmXYZ(200))).purple);
  ok('ch7 bindings', B['ch7.d550'] === '103' && B['ch7.Rmax'] === '7.7' && B['ch7.pk0'] === '532' && B['ch7.pk30'] === '493' && B['ch8.dxy'] === '0.0005',
    JSON.stringify(['ch7.d550', 'ch7.Rmax', 'ch7.pk0', 'ch7.pk30', 'ch8.dxy'].map(k => B[k])));
}

/* inputs as the prose and the footer state them */
{
  ok('inputs: three narrow lights 620/540/450 nm, width 6', M.PRIM.r === 620 && M.PRIM.g === 540 && M.PRIM.b === 450 && M.PRIM.sig === 6);
  ok('inputs: ch3 lights 610/545/465, width 14', M.LIGHTS.r.join() === '610,14' && M.LIGHTS.g.join() === '545,14' && M.LIGHTS.b.join() === '465,14');
  ok('inputs: ch3 inks peak 1.6 at 625/540/445', M.INKS.c[0] === 625 && M.INKS.m[0] === 540 && M.INKS.y[0] === 445 && [M.INKS.c, M.INKS.m, M.INKS.y].every(k => k[2] === 1.6));
  ok('inputs: ch6 guess 12,000 → 3,000 K, 0.5 → 2.2×, reference 6,504 K', M.GUESS.T0 === 12000 && M.GUESS.T1 === 3000 && M.GUESS.k0 === 0.5 && M.GUESS.k1 === 2.2 && M.REF_T === 6504);
  ok('inputs: CVD 2% / 6%', M.CVD.protan === 0.02 && M.CVD.deutan === 0.06);
  ok('prose states the model inputs', zh.includes('620、540、450 纳米、宽 6 纳米') && zh.includes('610、545、465 纳米，宽 14 纳米') && zh.includes('峰值 1.6') && zh.includes('一张 300 纳米的膜') && zh.includes('折射率 1.33'));
  // the twin is matched in cone space but drawn through XYZ: the two swatches must agree on screen
  const w = M.matchWeights(M.mono(580)), mono = M.toXYZ(M.mono(580)), twin = M.toXYZ(M.addSpec([w[0], M.band(620, 6)], [w[1], M.band(540, 6)], [w[2], M.band(450, 6)]));
  const e = 0.75 / (mono[1] / M.E_XYZ[1]), a = M.toDisplay(mono, e), b = M.toDisplay(twin, e);
  ok('ch1 mono-580 and twin swatches agree within 8 RGB units', a.every((v, i) => Math.abs(v - b[i]) <= 8), a.join() + ' vs ' + b.join());
  // ch7: thin films whose visible maximum sits on the scan edge
  ok('ch7 a 50 nm film peaks below 400 nm (edge of the scan)', M.filmPeak(50) === 400 && M.filmR(380, 50) > M.filmR(400, 50));
}

/* copy, markup, registry */
{
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  ok('copy keys zh = en', kz.join() === ke.join());
  const pj = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json is registered (status live)', pj.status === 'live');
  if (!(pj.languages && pj.languages.en === 'stub')) {
    const cjk = /[㐀-鿿＀-￯]/; const bad = ke.filter(k => cjk.test(E[k]));
    ok('no CJK in English copy', bad.length === 0, bad.slice(0, 5).join());
  }
  const { unprefill } = require(path.join(ROOT, 'scripts', 'lib', 'prefill.cjs'));
  const raw = fs.readFileSync(path.join(DIR, 'index.html'), 'utf8');
  const html = unprefill(raw, Z);
  const leftover = (html.replace(/<!--[\s\S]*?-->/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').match(/[一-鿿]+/g) || []).filter(s => s !== '中');
  ok('no hand-typed Chinese in index.html', leftover.length === 0, leftover.slice(0, 5).join(' '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  ok('no Chinese in app.js / models.js', !/[一-鿿]/.test(app) && !/[一-鿿]/.test(fs.readFileSync(path.join(DIR, 'models.js'), 'utf8')));
  const used = [...app.matchAll(/t\('([a-z0-9.]+)'[,)]/gi)].map(m => m[1]).filter(k => k.includes('.') && !k.endsWith('.'));
  const missing = [...new Set(used)].filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', missing.length === 0, missing.join());
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('every registry anchor is a chapter', reg.concepts.every(c => /^#ch\d+$/.test(c.anchor) && raw.includes(`id="${c.anchor.slice(1)}"`)));
  ok('at most 8 concepts (+ frontier)', reg.concepts.length <= 9);
  ok('frontier has an application edge from a teaching concept', (reg.proposedEdges || []).some(e => /^[a-z-]+>colour-frontier:application$/.test(e)));
  // aliases owned by live pages (brief + collision pass, 2026-12-02)
  const forbid = ['三原色原理', '色域', 'colour gamut', 'color gamut', 'colorimetry', 'color management', '颜色管理', '视锥细胞', '色度图', '主波长', '饱和度', 'cie 1931',
    '光的混合和颜料的混合', '色彩空间转换矩阵', '伽马 lut', 'srgb 和线性', '色度抽样', '共轭为什么有颜色', '分子为什么有颜色', 'color space', '同色异谱', '黑体辐射'];
  ok('no forbidden aliases', reg.concepts.every(c => ![...c.aliases.zh, ...c.aliases.en].some(a => forbid.includes(a.toLowerCase()))));
  const refs = JSON.parse(fs.readFileSync(path.join(DIR, 'refs.json'), 'utf8')).refs.map(r => r.to + (r.anchor ? '#' + r.anchor : ''));
  const must = ['eye-vision#step2', 'fourier#step5', 'inside-a-phone#screen', 'why-the-sky-is-blue#ch2', 'why-the-sky-is-blue#ch3', 'why-the-sky-is-blue#ch4', 'why-the-sky-is-blue#ch7',
    'how-pixels-reach-a-screen#ch1', 'how-pixels-reach-a-screen#ch5', 'how-pixels-reach-a-screen#ch6', 'how-pixels-reach-a-screen#ch7', 'how-pixels-reach-a-screen#ch10',
    'blackbody-radiation#step5', 'interference#step1', 'frozen-bubble#step0', 'why-atoms-stick-together#ch3', 'how-soy-sauce-gets-its-flavor#ch5', 'eigenvectors#step1',
    'linear-transform#step0', 'how-threejs-draws-a-scene#ch7', 'how-threejs-draws-a-scene#ch9', 'signal-detection#step3', 'genetics-probability#step1'];
  const miss = must.filter(m => !refs.includes(m));
  ok('every must-link (brief §4 C18) is a [[ref]]', miss.length === 0, miss.join());
  ok('seven labs in the page, as the desc says', (raw.match(/<figure class="lab"/g) || []).length === 7 && zh.includes('七个可以动手的模型'));
  ok('at least six diagrams', (raw.match(/<figure class="dia"/g) || []).length >= 6);
}

console.log(`${n - fails}/${n} model checks passed`);
if (fails) process.exit(1);
