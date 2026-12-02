/* What colour is: the page's models as pure functions (UMD: page + node tests).
   No visible text here; every label lives in content.<lang>.md.
   Spectra live on GRID (380–730 nm, 5 nm). The eye is the tabulated CIE 1931 2° standard observer (CVRL ciexyz31.csv);
   cone responses use the tabulated Stockman & Sharpe (2000) 2° cone fundamentals (CVRL linss2_10e_5.csv), normalised so
   the equal-energy spectrum reads 100/100/100. Adaptation uses the CAT02 matrix. Between table rows values are linearly
   interpolated, which puts the gamut shares about 0.1–0.2 points above the 1 nm table's (e.g. Rec. 2020 63.6 vs 63.4 %).
   Every other input (primaries of the toy lights, ink absorption bands, the dress pixels) is a round number chosen for
   the model, not measured data (see BRIEF.md). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ColourModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function fmt(x, d) {
    d = d == null ? 0 : d;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toFixed(d), parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (x < 0 && Number(s) !== 0 ? '−' : '') + parts.join('.');
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ───────── spectra and the standard observer ───────── */
  const L0 = 380, L1 = 730, DL = 5;
  const GRID = []; for (let l = L0; l <= L1; l += DL) GRID.push(l);
  /* CIE 1931 2° colour-matching functions, 380–730 nm every 5 nm (CIE 015; as tabulated by CVRL, cvrl.org, ciexyz31.csv) */
  const XB = [.001368,.002236,.004243,.00765,.01431,.02319,.04351,.07763,.13438,.21477,.2839,.3285,.34828,.34806,.3362,.3187,.2908,.2511,.19536,.1421,.09564,.05795,.03201,.0147,.0049,.0024,.0093,.0291,.06327,.1096,.1655,.22575,.2904,.3597,.43345,.51205,.5945,.6784,.7621,.8425,.9163,.9786,1.0263,1.0567,1.0622,1.0456,1.0026,.9384,.85445,.7514,.6424,.5419,.4479,.3608,.2835,.2187,.1649,.1212,.0874,.0636,.04677,.0329,.0227,.01584,.011359,.0081109,.0057903,.0041095,.0028993,.0020492,.00144];
  const YB = [.000039,.000064,.00012,.000217,.000396,.00064,.00121,.00218,.004,.0073,.0116,.01684,.023,.0298,.038,.048,.06,.0739,.09098,.1126,.13902,.1693,.20802,.2586,.323,.4073,.503,.6082,.71,.7932,.862,.91485,.954,.9803,.99495,1,.995,.9786,.952,.9154,.87,.8163,.757,.6949,.631,.5668,.503,.4412,.381,.321,.265,.217,.175,.1382,.107,.0816,.061,.04458,.032,.0232,.017,.01192,.00821,.005723,.004102,.002929,.002091,.001484,.001047,.00074,.00052];
  const ZB = [.00645,.01055,.02005,.03621,.06785,.1102,.2074,.3713,.6456,1.0391,1.3856,1.623,1.7471,1.7826,1.7721,1.7441,1.6692,1.5281,1.2876,1.0419,.81295,.6162,.46518,.3533,.272,.2123,.1582,.1117,.07825,.05725,.04216,.02984,.0203,.0134,.00875,.00575,.0039,.00275,.0021,.0018,.00165,.0014,.0011,.001,.0008,.0006,.00034,.00024,.00019,.0001,.00005,.00003,.00002,.00001,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
  /* Stockman & Sharpe (2000) 2° cone fundamentals, linear energy, each peak-normalised to 1 (CVRL linss2_10e_5.csv;
     the table starts at 390 nm, so 380 and 385 are 0; S is not tabulated above 615 nm and is 0 there) */
  const LB = [0,0,.000415,.0010519,.0024084,.0048334,.0087213,.013384,.018448,.022932,.028188,.034105,.040256,.044938,.049864,.055342,.064716,.080689,.099475,.1188,.14014,.16395,.19156,.23293,.28896,.35972,.44368,.53649,.62856,.70472,.77063,.82571,.88101,.91907,.9402,.96573,.98145,.99449,.99999,.99231,.96943,.9556,.92767,.88597,.83398,.7751,.70571,.63077,.55422,.47994,.40071,.32786,.26578,.21328,.16514,.12475,.093008,.06851,.049866,.035823,.025379,.01772,.01217,.0084717,.0058975,.0040913,.0028045,.0019206,.0013269,.00091778,.00063937];
  const MB = [0,0,.00036835,.00095866,.0022699,.0047001,.0087937,.014528,.021665,.029571,.039457,.05182,.064778,.075881,.087052,.098193,.11627,.14454,.17589,.2054,.23575,.26806,.30363,.35706,.42776,.51559,.61552,.71915,.81661,.88555,.93569,.96886,.99522,.99719,.97719,.95658,.91775,.87321,.81351,.74029,.65327,.5726,.4926,.41125,.33443,.26487,.20527,.15624,.11664,.085587,.062112,.044488,.031428,.021804,.015448,.010712,.0073025,.0049718,.0034367,.0023762,.0016373,.0011213,.00076105,.00052546,.00036532,.00025342,.0001744,.00012061,.000084172,.000058935,.000041605];
  const SB = [0,0,.0095473,.023825,.05665,.12245,.23301,.38136,.54362,.67447,.80256,.90357,.99102,.99152,.95539,.86024,.7867,.73827,.64636,.51641,.39033,.29032,.21187,.16053,.12284,.088897,.060821,.042812,.029203,.019391,.012601,.0080945,.005089,.0031689,.001959,.0012028,.00074017,.00045598,.0002818,.00017504,.00010945,.000068999,.000043902,.000028223,.000018346,.000012067,.0000080349,.0000054184,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
  /* linear interpolation in the 5 nm tables, for any wavelength in 380–730 */
  const lerpT = (T, l) => { const u = (l - L0) / DL; if (u <= 0) return T[0]; if (u >= T.length - 1) return T[T.length - 1]; const i = Math.floor(u), f = u - i; return T[i] * (1 - f) + T[i + 1] * f; };
  const cmf = l => ({ x: lerpT(XB, l), y: lerpT(YB, l), z: lerpT(ZB, l) });
  const CMF = GRID.map((l, i) => ({ x: XB[i], y: YB[i], z: ZB[i] }));
  const mul = (A, v) => A.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
  const lmsBar = l => [lerpT(LB, l), lerpT(MB, l), lerpT(SB, l)];
  const LMSBAR = GRID.map((l, i) => [LB[i], MB[i], SB[i]]);
  const sample = spec => typeof spec === 'function' ? GRID.map(spec) : spec;
  function toXYZ(spec) {
    const s = sample(spec); let X = 0, Y = 0, Z = 0;
    for (let i = 0; i < GRID.length; i++) { X += s[i] * CMF[i].x; Y += s[i] * CMF[i].y; Z += s[i] * CMF[i].z; }
    return [X * DL, Y * DL, Z * DL];
  }
  function toLMS(spec) {
    const s = sample(spec); let L = 0, Mm = 0, S = 0;
    for (let i = 0; i < GRID.length; i++) { L += s[i] * LMSBAR[i][0]; Mm += s[i] * LMSBAR[i][1]; S += s[i] * LMSBAR[i][2]; }
    return [L * DL, Mm * DL, S * DL];
  }
  /* For adaptation (ch6 and the swatches) the page uses the CAT02 matrix of CIECAM02 (CIE 159:2004): a "sharpened"
     cone-like space in which dividing by the illuminant (von Kries) predicts matches best. Rows sum to 1, so the
     equal-energy white has equal signals. */
  const XYZ2LMS = [[0.7328, 0.4296, -0.1624], [-0.7036, 1.6975, 0.0061], [0.0030, 0.0136, 0.9834]];
  const LMS2XYZ = inv3(XYZ2LMS);
  const xyzToLms = v => mul(XYZ2LMS, v);
  /* reference white for the three numbers: the equal-energy spectrum of height 1 reads L = M = S = 100 */
  const E_XYZ = toXYZ(() => 1);
  const E_LMS = toLMS(() => 1);
  const lms100 = spec => { const v = toLMS(spec); return v.map((q, i) => 100 * q / E_LMS[i]); };
  const xy = v => { const s = v[0] + v[1] + v[2]; return s > 0 ? [v[0] / s, v[1] / s] : [1 / 3, 1 / 3]; };
  const LOCUS = []; for (let l = 380; l <= 700; l += 1) { const c = cmf(l), s = c.x + c.y + c.z; LOCUS.push({ l, x: c.x / s, y: c.y / s }); }
  const locusXY = l => { const c = cmf(l), s = c.x + c.y + c.z; return [c.x / s, c.y / s]; };
  /* peak wavelength of a sensitivity curve (1 nm scan) */
  function peak(f) { let best = 380, bv = -Infinity; for (let l = 380; l <= 730; l++) { const v = f(l); if (v > bv) { bv = v; best = l; } } return best; }
  const conePeaks = () => [0, 1, 2].map(i => peak(l => lmsBar(l)[i]));

  /* narrow band (Gaussian) of unit peak; a "monochromatic" light is σ = 4 nm */
  const band = (mu, sig) => l => Math.exp(-0.5 * Math.pow((l - mu) / sig, 2));
  const addSpec = (...ps) => GRID.map(l => ps.reduce((a, [w, f]) => a + w * f(l), 0));

  /* 3×3 helpers */
  function det3(A) { return A[0][0] * (A[1][1] * A[2][2] - A[1][2] * A[2][1]) - A[0][1] * (A[1][0] * A[2][2] - A[1][2] * A[2][0]) + A[0][2] * (A[1][0] * A[2][1] - A[1][1] * A[2][0]); }
  function inv3(A) {
    const d = det3(A); if (Math.abs(d) < 1e-14) return null;
    const c = (r, k) => { const m = [0, 1, 2].filter(i => i !== r), n = [0, 1, 2].filter(i => i !== k); return A[m[0]][n[0]] * A[m[1]][n[1]] - A[m[0]][n[1]] * A[m[1]][n[0]]; };
    const R = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) R[k][r] = ((r + k) % 2 ? -1 : 1) * c(r, k) / d;
    return R;
  }
  function mmul(A, B) { return A.map(r => [0, 1, 2].map(k => r[0] * B[0][k] + r[1] * B[1][k] + r[2] * B[2][k])); }

  /* ───────── ch1: three cones, three numbers ───────── */
  const PAINT = { from: 400, to: 700, step: 20 };           // 16 bins the reader paints, 0–1 each
  const PAINT_N = (PAINT.to - PAINT.from) / PAINT.step + 1;
  function paintSpec(bins) { return GRID.map(l => { const k = Math.round((l - PAINT.from) / PAINT.step); return k >= 0 && k < bins.length && Math.abs(l - (PAINT.from + k * PAINT.step)) <= PAINT.step / 2 ? bins[k] : 0; }); }
  const PRIM = { b: 450, g: 540, r: 620, sig: 6 };          // three narrow lights used to match any spectrum
  /* weights w (each light at unit peak) whose LMS equals the target's: a 3×3 linear system */
  function matchWeights(target, prim, channels) {
    const P = prim || PRIM, ch = channels || [0, 1, 2];
    const cols = [P.r, P.g, P.b].map(mu => toLMS(band(mu, P.sig)));
    const tl = toLMS(target);
    if (ch.length === 3) { const A = [0, 1, 2].map(i => cols.map(c => c[i])); return mul(inv3(A), tl); }
    // two channels (a dichromat): two lights suffice; use the green and blue lights
    const [i, j] = ch, a = cols[1], b = cols[2], d = a[i] * b[j] - a[j] * b[i];
    return [0, (tl[i] * b[j] - tl[j] * b[i]) / d, (a[i] * tl[j] - a[j] * tl[i]) / d];
  }
  const mono = (l, sig) => band(l, sig || 4);
  const MAGENTA = () => addSpec([1, band(450, 12)], [1, band(630, 12)]);
  /* colour-vision genetics: X-linked recessive; per-locus male rates q; women need two affected X at the same locus */
  const CVD = { protan: 0.02, deutan: 0.06 };
  const femaleRate = r => Object.values(r || CVD).reduce((a, q) => a + q * q, 0);
  const pooledSquare = r => { const s = Object.values(r || CVD).reduce((a, q) => a + q, 0); return s * s; };

  /* dominant wavelength / complementary wavelength relative to a white point (xy) */
  function rayHit(o, ang, a, b) {
    const rx = Math.cos(ang), ry = Math.sin(ang), sx = b[0] - a[0], sy = b[1] - a[1];
    const den = rx * sy - ry * sx; if (Math.abs(den) < 1e-12) return null;
    const qx = a[0] - o[0], qy = a[1] - o[1];
    const t = (qx * sy - qy * sx) / den, u = (qx * ry - qy * rx) / den;
    return t > 0 && u >= 0 && u <= 1 ? { t, u } : null;
  }
  const E_XY = xy(E_XYZ);
  function dominant(p, white) {
    const w = white || E_XY, dx = p[0] - w[0], dy = p[1] - w[1], d = Math.hypot(dx, dy);
    if (d < 1e-6) return { l: NaN, purity: 0, purple: false };
    const ang = Math.atan2(dy, dx), hit = ang2 => { let best = null; for (let i = 0; i < LOCUS.length - 1; i++) { const a = LOCUS[i], b = LOCUS[i + 1], h = rayHit(w, ang2, [a.x, a.y], [b.x, b.y]); if (h && (!best || h.t < best.t)) best = { t: h.t, l: a.l + (b.l - a.l) * h.u }; } return best; };
    const f = hit(ang);
    if (f) return { l: f.l, purity: clamp(d / f.t, 0, 1), purple: false };
    const comp = hit(ang + Math.PI), A = LOCUS[0], B = LOCUS[LOCUS.length - 1], edge = rayHit(w, ang, [A.x, A.y], [B.x, B.y]);
    return { l: comp ? comp.l : NaN, purity: edge ? clamp(d / edge.t, 0, 1) : 0, purple: true };
  }

  /* ───────── ch2: mixing is a straight line in the diagram ───────── */
  /* mix of two monochromatic lights, power share s of the first; returns xy and the share of the segment travelled */
  function mix2(l1, l2, s) {
    const a = toXYZ(mono(l1)), b = toXYZ(mono(l2)), n1 = a[0] + a[1] + a[2], n2 = b[0] + b[1] + b[2];
    // equal-peak bands have equal power, so weight s and 1 − s by power
    const v = [0, 1, 2].map(i => s * a[i] + (1 - s) * b[i]);
    const p = xy(v), pa = xy(a), pb = xy(b);
    const along = Math.hypot(p[0] - pa[0], p[1] - pa[1]) / Math.hypot(pb[0] - pa[0], pb[1] - pa[1]);
    return { xy: p, a: pa, b: pb, along, lever: (1 - s) * n2 / (s * n1 + (1 - s) * n2), Y: v[1] };
  }
  /* complementary wavelength of l: the light on the far side of white, so that some mix of the two looks white */
  function complementOf(l, white) {
    const w = white || E_XY, p = locusXY(l), d = dominant([2 * w[0] - p[0], 2 * w[1] - p[1]], w);
    return d.purple ? NaN : d.l;
  }
  /* power share s of light l1 so that its mix with l2 lands on white (NaN when l2 is not the complement) */
  /* power share s of light l1 whose mix with l2 lands nearest the white point (projection onto the segment, bisection) */
  function whiteShare(l1, l2) {
    const a = locusXY(l1), b = locusXY(l2), dot = p => (p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1]), target = dot(E_XY);
    let lo = 0, hi = 1; // s = 1 sits at a (dot 0), s = 0 at b
    for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dot(mix2(l1, l2, m).xy) > target) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  function polyArea(P) { let a = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return Math.abs(a) / 2; }
  const LOCUS_POLY = LOCUS.map(p => [p.x, p.y]);
  /* the region of all real colours: convex hull of the locus (closing it with the purple line). The red end of the
     tabulated locus wobbles by 1e-4 around one point, so the hull, not the raw polygon, is the clipper. */
  const HULL = (() => {
    const P = LOCUS_POLY.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
    for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  })();
  const locusArea = () => polyArea(HULL);

  /* ───────── ch3: additive lights, subtractive filters ───────── */
  const LIGHTS = { r: [610, 14], g: [545, 14], b: [465, 14] };
  /* gains so that all three at full make the equal-energy white's cone ratios (largest gain 1) */
  const LIGHT_GAIN = (() => {
    const cols = ['r', 'g', 'b'].map(k => toLMS(band(...LIGHTS[k]))), A = [0, 1, 2].map(i => cols.map(c => c[i]));
    const w = mul(inv3(A), E_LMS), m = Math.max(...w); return w.map(v => v / m);
  })();
  const lightSpec = (r, gg, b) => addSpec([r * LIGHT_GAIN[0], band(...LIGHTS.r)], [gg * LIGHT_GAIN[1], band(...LIGHTS.g)], [b * LIGHT_GAIN[2], band(...LIGHTS.b)]);
  /* inks: absorbance bands (decadic) of unit concentration; chosen shapes, not real dyes */
  const INKS = { c: [625, 50, 1.6], m: [540, 38, 1.6], y: [445, 34, 1.6] };
  const absorb = (k, l) => { const [mu, s, a] = INKS[k]; return a * Math.exp(-0.5 * Math.pow((l - mu) / s, 2)); };
  const transmit = (c, m, y) => GRID.map(l => Math.pow(10, -(c * absorb('c', l) + m * absorb('m', l) + y * absorb('y', l))));
  /* white light through the filters: equal-energy white, so luminance is Y relative to the bare white */
  const filtered = (c, m, y) => transmit(c, m, y);
  const relY = spec => toXYZ(spec)[1] / E_XYZ[1];

  /* ───────── display: XYZ ↔ RGB from primaries and a white point ───────── */
  const D65 = [0.3127, 0.3290];
  const GAMUTS = {
    srgb: [[0.640, 0.330], [0.300, 0.600], [0.150, 0.060]],
    p3: [[0.680, 0.320], [0.265, 0.690], [0.150, 0.060]],
    rec2020: [[0.708, 0.292], [0.170, 0.797], [0.131, 0.046]]
  };
  const xyY = (p, Y) => [p[0] / p[1] * Y, Y, (1 - p[0] - p[1]) / p[1] * Y];
  /* RGB → XYZ: columns are the primaries' XYZ, scaled so that R = G = B = 1 gives the white with Y = 1 */
  function rgbToXyzMatrix(prims, white) {
    const W = xyY(white || D65, 1);
    const P = [0, 1, 2].map(i => prims.map(p => xyY(p, 1)[i]));
    const Pi = inv3(P); if (!Pi) return null;
    const S = mul(Pi, W);
    return P.map(r => r.map((v, k) => v * S[k]));
  }
  const SRGB_M = rgbToXyzMatrix(GAMUTS.srgb);
  const SRGB_MI = inv3(SRGB_M);
  /* convex polygon clip (Sutherland–Hodgman), polygons counter-clockwise or not: normalises orientation */
  const ccw = P => { let a = 0; for (let i = 0; i < P.length; i++) { const p = P[i], q = P[(i + 1) % P.length]; a += p[0] * q[1] - q[0] * p[1]; } return a >= 0 ? P : P.slice().reverse(); };
  function clip(subject, clipper) {
    let out = ccw(subject); const C = ccw(clipper);
    for (let i = 0; i < C.length && out.length; i++) {
      const A = C[i], B = C[(i + 1) % C.length], inp = out; out = [];
      const side = p => (B[0] - A[0]) * (p[1] - A[1]) - (B[1] - A[1]) * (p[0] - A[0]);
      for (let k = 0; k < inp.length; k++) {
        const P = inp[k], Q = inp[(k + 1) % inp.length], sp = side(P), sq = side(Q);
        if (sp >= 0) out.push(P);
        if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]); }
      }
    }
    return out;
  }
  const inTri = (p, T) => { const s = (a, b) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); const d = [s(T[0], T[1]), s(T[1], T[2]), s(T[2], T[0])]; return d.every(v => v >= -1e-12) || d.every(v => v <= 1e-12); };
  /* share of the spectral locus (in xy) a triangle covers: the triangle clipped to the locus, over the locus area */
  const gamutShare = T => polyArea(clip(T, HULL)) / locusArea();
  const overlapShare = (T, ref) => polyArea(clip(T, ref)) / polyArea(ref);
  /* the same share in the CIE 1976 u′v′ diagram, which spaces colours more evenly; straight lines stay straight there */
  const toUV = p => { const d = -2 * p[0] + 12 * p[1] + 3; return [4 * p[0] / d, 9 * p[1] / d]; };
  const HULL_UV = HULL.map(toUV);
  const gamutShareUV = T => { const U = T.map(toUV); return polyArea(clip(U, HULL_UV)) / polyArea(HULL_UV); };
  /* the subtractive gamut of the toy inks: chromaticities of the eight 0/1 corners, hull of the six chromatic ones */
  function inkCorners() {
    const out = {};
    for (const [k, c] of Object.entries({ c: [1, 0, 0], m: [0, 1, 0], y: [0, 0, 1], cm: [1, 1, 0], my: [0, 1, 1], cy: [1, 0, 1] })) out[k] = xy(toXYZ(filtered(...c)));
    return out;
  }

  /* ───────── ch5: transfer functions and lightness ───────── */
  const srgbDecode = v => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  const srgbEncode = Y => Y <= 0.0031308 ? 12.92 * Y : 1.055 * Math.pow(Y, 1 / 2.4) - 0.055;
  const Lstar = Y => Y > 216 / 24389 ? 116 * Math.cbrt(Y) - 16 : Y * 24389 / 27;
  const LstarInv = L => L > 8 ? Math.pow((L + 16) / 116, 3) : L * 27 / 24389;
  /* decode for an encoding: 'srgb' or a pure power γ (γ = 1 is linear) */
  const decode = (v, enc) => enc === 'srgb' ? srgbDecode(v) : Math.pow(v, enc);
  /* largest lightness jump between two adjacent codes, and where it happens */
  function banding(bits, enc) {
    const n = Math.pow(2, bits) - 1; let worst = 0, at = 0;
    for (let k = 0; k < n; k++) { const d = Lstar(decode((k + 1) / n, enc)) - Lstar(decode(k / n, enc)); if (d > worst) { worst = d; at = k; } }
    return { worst, at, n };
  }
  /* how many codes are spent on the darkest share of lightness (L* below Lc) */
  function codesBelow(bits, enc, Lc) { const n = Math.pow(2, bits) - 1; let c = 0; for (let k = 0; k <= n; k++) if (Lstar(decode(k / n, enc)) < Lc) c++; return c; }

  /* ───────── ch6: colour temperature and constancy ───────── */
  const H = 6.62607015e-34, CL = 2.99792458e8, KB = 1.380649e-23;
  const planck = (l, T) => { const m = l * 1e-9; return 1 / (Math.pow(m, 5) * (Math.exp(H * CL / (m * KB * T)) - 1)); };
  /* blackbody spectrum normalised to Y = 1 */
  function bbSpec(T) { const s = GRID.map(l => planck(l, T)), Y = toXYZ(s)[1]; return s.map(v => v / Y); }
  const bbXYZ = T => toXYZ(bbSpec(T));
  const bbXY = T => xy(bbXYZ(T));
  /* McCamy's approximation of correlated colour temperature from xy (for the test) */
  const mccamy = p => { const n = (p[0] - 0.3320) / (0.1858 - p[1]); return 449 * n * n * n + 3525 * n * n + 6823.3 * n + 5520.33; };
  /* the dress: two image colours (linear sRGB, chosen to resemble the photo's light-blue body and brown-gold lace) */
  const DRESS = { body: [0.48, 0.52, 0.78], lace: [0.20, 0.15, 0.08] };
  const linToXyz = v => mul(SRGB_M, v);
  /* von Kries: divide the cone signals by those of the light you believe falls on the cloth (luminance k × the blackbody
     at T), then re-express under the reference white D65 (≈ 6504 K blackbody for the adaptation). Returns linear sRGB of the
     inferred surface and its CIELAB against D65. */
  const REF_T = 6504;
  function inferSurface(imgLin, T, k) {
    const ill = xyzToLms(bbXYZ(T)).map(v => v * k), ref = xyzToLms(bbXYZ(REF_T));
    const lms = xyzToLms(linToXyz(imgLin));
    const sLms = lms.map((v, i) => v / ill[i] * ref[i]);
    const XYZ = mul(LMS2XYZ, sLms);
    return { XYZ, lin: mul(SRGB_MI, XYZ), lab: lab(XYZ) };
  }
  /* one slider for the two guesses that travel together (Lafer-Sousa et al. 2015): p = 0 is dim bluish shade, p = 1 is a
     bright warm lamp. Colour temperature moves evenly in mireds (10⁶/T), assumed brightness evenly in log. */
  const GUESS = { T0: 12000, T1: 3000, k0: 0.5, k1: 2.2 };
  function guess(p) {
    const mir = 1e6 / GUESS.T0 + p * (1e6 / GUESS.T1 - 1e6 / GUESS.T0);
    return { T: 1e6 / mir, k: Math.exp(Math.log(GUESS.k0) + p * (Math.log(GUESS.k1) - Math.log(GUESS.k0))) };
  }
  function dressAt(p) { const g = guess(p), b = inferSurface(DRESS.body, g.T, g.k), l = inferSurface(DRESS.lace, g.T, g.k); return { T: g.T, k: g.k, body: b, lace: l, nb: nameOf(b.lab), nl: nameOf(l.lab) }; }
  const D65_XYZ = xyY(D65, 1);
  function lab(XYZ, white) {
    const W = white || D65_XYZ, f = t => t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116;
    const fx = f(XYZ[0] / W[0]), fy = f(XYZ[1] / W[1]), fz = f(XYZ[2] / W[2]);
    return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
  }
  /* coarse colour name for the live sentence: white, black, blue, gold/brown or grey */
  function nameOf(L) {
    const [Ls, a, b] = L, C = Math.hypot(a, b);
    if (Ls < 35) return 'black';
    if (b < -12 && b < -Math.abs(a)) return 'blue';
    if (b > 15 && b > Math.abs(a) * 0.8) return Ls > 55 ? 'gold' : 'brown';
    if (Ls > 75 && C < 16) return 'white';
    return 'grey';
  }

  /* ───────── ch7: thin-film interference ───────── */
  /* reflectance of a film (index n) in air at angle θ (degrees, in air), thickness d (nm); Airy sum of all reflections,
     s and p averaged. Air→film has r < 0 (phase flip), film→air r > 0: thickness 0 reflects nothing. */
  function filmR(lnm, d, n, th) {
    n = n || 1.33; th = (th || 0) * Math.PI / 180;
    const ci = Math.cos(th), st = Math.sin(th) / n, ct = Math.sqrt(1 - st * st);
    const rs = (ci - n * ct) / (ci + n * ct), rp = (n * ci - ct) / (n * ci + ct);
    const dl = 4 * Math.PI * n * d * ct / lnm, cd = Math.cos(dl);
    const R = r => { const r1 = r, r2 = -r; const num = r1 * r1 + r2 * r2 + 2 * r1 * r2 * cd, den = 1 + r1 * r1 * r2 * r2 + 2 * r1 * r2 * cd; return num / den; };
    return (R(rs) + R(rp)) / 2;
  }
  const filmSpec = (d, n, th) => GRID.map(l => filmR(l, d, n, th));
  /* thickness of the first-order maximum at wavelength λ (normal incidence): λ / (4n) */
  const firstMax = (l, n) => l / (4 * (n || 1.33));
  const filmXYZ = (d, n, th) => toXYZ(filmSpec(d, n, th));
  /* the visible wavelength (400–700 nm) the film reflects best */
  function filmPeak(d, n, th) { let best = 400, bv = -1; for (let l = 400; l <= 700; l++) { const v = filmR(l, d, n, th); if (v > bv) { bv = v; best = l; } } return best; }

  /* ───────── display helper: XYZ (equal-energy white = 1) → displayable sRGB 0–255, adapted E → D65 by von Kries ───────── */
  const E_TO_D65 = (() => { const a = xyzToLms(E_XYZ.map(v => v / E_XYZ[1])), b = xyzToLms(D65_XYZ); return mmul(LMS2XYZ, mmul([[b[0] / a[0], 0, 0], [0, b[1] / a[1], 0], [0, 0, b[2] / a[2]]], XYZ2LMS)); })();
  function toDisplay(XYZ, exposure) {
    const s = (exposure == null ? 1 : exposure) / E_XYZ[1];
    let v = mul(SRGB_MI, mul(E_TO_D65, XYZ.map(q => q * s)));
    const Y = 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
    const mn = Math.min(...v); if (mn < 0) { const k = Y / (Y - mn); v = v.map(q => Y + (q - Y) * k); }
    const mx = Math.max(...v); if (mx > 1) v = v.map(q => q / mx);
    return v.map(q => Math.round(255 * srgbEncode(clamp(q, 0, 1))));
  }
  const linToDisplay = v => { const mx = Math.max(1, ...v); return v.map(q => Math.round(255 * srgbEncode(clamp(q / mx, 0, 1)))); };
  const spectral = l => toDisplay(toXYZ(mono(l, 6)).map(v => v / Math.max(0.05, toXYZ(mono(l, 6))[1] / E_XYZ[1]) * 0.6));

  return {
    fmt, clamp, GRID, DL, cmf, CMF, lmsBar, LMSBAR, toXYZ, toLMS, XYZ2LMS, LMS2XYZ, xyzToLms, lms100, E_XYZ, E_LMS, E_XY, xy, LOCUS, LOCUS_POLY, HULL, locusXY,
    peak, conePeaks, band, mono, addSpec, det3, inv3, mmul, mul,
    PAINT, PAINT_N, paintSpec, PRIM, matchWeights, MAGENTA, CVD, femaleRate, pooledSquare, dominant,
    mix2, complementOf, whiteShare, polyArea, locusArea,
    LIGHTS, LIGHT_GAIN, lightSpec, INKS, absorb, transmit, filtered, relY,
    D65, D65_XYZ, GAMUTS, xyY, rgbToXyzMatrix, SRGB_M, SRGB_MI, clip, inTri, gamutShare, overlapShare, toUV, gamutShareUV, inkCorners,
    srgbDecode, srgbEncode, Lstar, LstarInv, decode, banding, codesBelow,
    planck, bbSpec, bbXYZ, bbXY, mccamy, DRESS, REF_T, inferSurface, GUESS, guess, dressAt, lab, nameOf,
    filmR, filmSpec, firstMax, filmXYZ, filmPeak,
    toDisplay, linToDisplay, spectral
  };
});
