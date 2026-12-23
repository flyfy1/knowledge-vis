/* Why languages change: the page's models.
   - ch2  rule engine. Germanic: a word is its list of Proto-Indo-European stops; Grimm's law is three rules (each moves
          a whole series one step), applied in the chain order or the reverse order; Verner's law is a fourth rule.
          Beijing: a syllable is {on, coda, ping, front}, read off Baxter's Middle Chinese transcription; four rules.
   - ch3  the same rules run backwards: for each of 63 candidate ancestors (9 initials × 7 endings) ask whether some tone
          class and vowel type make all chosen modern varieties come out as observed; list the candidates that survive.
   - ch4  a Moran process: N speakers, one of two variants each. In every small step a random speaker re-learns the word
          by copying a speaker drawn with weight r for users of the new form (1 for the old). One round = N steps.
          Large-N limit: dx/dt = s·x(1 − x)/(1 + s·x), s = r − 1.
   - ch5  the same process in many separate communities; exact chance of taking over (1 − r^−i)/(1 − r^−N), i/N at r = 1.
   - ch8  a row of L villages and W words. Each change hits a random word in a random village and spreads both ways,
          crossing each border with probability p. Exact expected sharing between two villages in closed form.
   - ch9  core-word replacement: two languages keep a share r1, r2 of the list per 1,000 years; expected sharing
          (r1·r2)^T; Swadesh's clock reads t = ln c / (2 ln 0.86).
   Parameters are the page's own illustrations unless BRIEF.md names a source.
   UMD: window.ChangeModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ChangeModels = factory();
})(typeof self !== 'undefined' ? self : this, () => {
  'use strict';
  const fmt = (x, d = 0) => {
    if (!isFinite(x)) return '—';
    let s = Math.abs(x).toFixed(d); const neg = x < 0 && Number(s) !== 0;
    const [a, b] = s.split('.'); s = a.replace(/\B(?=(\d{3})+$)/g, ',') + (b ? '.' + b : '');
    return (neg ? '−' : '') + s;
  };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function rng(seed) { let a = (seed * 2654435761) >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

  /* ── ch2, Germanic ── */
  const GRIMM = [
    { p: 'f', t: 'þ', k: 'h' },          // 1 voiceless stops → fricatives
    { b: 'p', d: 't', g: 'k' },          // 2 voiced stops → voiceless
    { 'bʰ': 'b', 'dʰ': 'd', 'gʰ': 'g' }, // 3 breathy stops → plain voiced
  ];
  const VERNER = { f: 'b', 'þ': 'd', h: 'g' };
  // opt: {on: [bool, bool, bool], verner: bool, reverse: bool}
  function germanic(segs, opt) {
    const o = Object.assign({ on: [true, true, true], verner: false, reverse: false }, opt);
    const order = o.reverse ? [2, 1, 0] : [0, 1, 2];
    return segs.map((s, i) => {
      const [, c, flag] = s.match(/^([a-z]ʰ?)(.*)$/);
      let x = c;
      if (flag !== '/s') for (const r of order) if (o.on[r] && GRIMM[r][x]) x = GRIMM[r][x];
      if (o.verner && flag === '+' && i > 0 && VERNER[x]) x = VERNER[x];
      return x;
    });
  }

  /* ── ch2, Chinese ── */
  const VOICED = { b: 'p', d: 't', g: 'k' };
  const PAL = { k: 'tɕ', 'kʰ': 'tɕʰ', s: 'ɕ' };
  function parseMC(mc) { // the three facts the rules need, from the transcription
    const m = mc.replace(/[XH]$/, '').match(/^(ph|th|kh|[ptkbdgs])(.*?)(ng|[ptkmn])?$/);
    return { on: m[1].replace('h', 'ʰ'), front: /^[jie]/.test(m[2]), coda: m[3] === 'ng' ? 'ŋ' : (m[3] || '') };
  }
  const RULES = {
    devoice: s => { if (VOICED[s.on]) s.on = VOICED[s.on] + (s.ping ? 'ʰ' : ''); },
    pal: s => { if (s.front && PAL[s.on]) s.on = PAL[s.on]; },
    stops: s => { if (/^[ptk]$/.test(s.coda)) s.coda = ''; },
    m: s => { if (s.coda === 'm') s.coda = 'n'; },
  };
  const ORDER = ['devoice', 'pal', 'stops', 'm'];
  function beijing(syl, opt) {
    const o = Object.assign({ devoice: true, pal: true, stops: true, m: true, reverse: false }, opt);
    const s = Object.assign({}, syl);
    for (const r of (o.reverse ? ['pal', 'devoice', 'stops', 'm'] : ORDER)) if (o[r]) RULES[r](s);
    return s;
  }
  function guangzhou(syl) { const s = Object.assign({}, syl); RULES.devoice(s); return s; }
  function shanghai(syl) { // keeps voicing; velars palatalise too; only "checked or not" is used from the ending
    const s = Object.assign({}, syl), P = Object.assign({ g: 'dʑ' }, PAL);
    if (s.front && P[s.on]) s.on = P[s.on];
    s.coda = /^[ptk]$/.test(s.coda) ? 'ʔ' : ''; return s;
  }
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const PY = { b: 'p', p: 'pʰ', d: 't', t: 'tʰ', g: 'k', k: 'kʰ', j: 'tɕ', q: 'tɕʰ', x: 'ɕ', s: 's' };
  function parsePinyin(py) { const m = plain(py).match(/^([bpdtgkjqxs])(.*?)(ng|n)?$/); return { on: PY[m[1]], coda: m[3] === 'ng' ? 'ŋ' : (m[3] || '') }; }
  function parseJyutping(jy) { const m = jy.match(/^([bpdtgks])(.*?)(ng|[ptkmn])?\d$/); return { on: PY[m[1]], coda: m[3] === 'ng' ? 'ŋ' : (m[3] || '') }; }
  function parseShanghai(sh) { const m = sh.match(/^(tɕʰ|tɕ|dʑ|ɕ|[ptk]ʰ|[ptkbdgs])/); return { on: m[1], coda: /ʔ$/.test(sh) ? 'ʔ' : '' }; }

  /* ── ch3: run the rules backwards ── */
  const ONS = ['p', 'pʰ', 'b', 't', 'tʰ', 'd', 'k', 'kʰ', 'g'], CODAS = ['', 'm', 'n', 'ŋ', 'p', 't', 'k'];
  const DAUGHTERS = { bj: [beijing, w => parsePinyin(w.py)], gz: [guangzhou, w => parseJyutping(w.jy)], sh: [shanghai, w => parseShanghai(w.sh)] };
  function candidates(word, langs) {
    const obs = langs.map(l => [DAUGHTERS[l][0], DAUGHTERS[l][1](word)]), out = [];
    for (const on of ONS) for (const coda of CODAS) {
      const checked = /^[ptk]$/.test(coda);
      let ok = false;
      for (const ping of checked ? [false] : [true, false]) for (const front of [true, false])
        if (obs.every(([f, o]) => { const y = f({ on, coda, ping, front }); return y.on === o.on && y.coda === o.coda; })) ok = true;
      if (ok) out.push({ on, coda });
    }
    return out;
  }

  /* ── ch4, ch5: the Moran process ── */
  const SP = { N: 400, i0: 20, r: 1.1, T: 150 };
  function spread(p) { // one community, state kept once per round
    const o = Object.assign({}, SP, p), R = rng(o.seed || 1), a = new Uint8Array(o.N);
    // spread the starters evenly over the drawing (who sits where has no effect: anyone can copy anyone)
    for (let k = 0; k < o.i0; k++) a[Math.floor((k + 0.5) * o.N / o.i0)] = 1;
    let i = o.i0; const share = [i / o.N], states = [a.slice()];
    for (let t = 0; t < o.T; t++) {
      for (let n = 0; n < o.N && i > 0 && i < o.N; n++) {
        const who = Math.floor(R() * o.N), nw = R() * (o.r * i + o.N - i) < o.r * i ? 1 : 0;
        i += nw - a[who]; a[who] = nw;
      }
      share.push(i / o.N); states.push(a.slice());
    }
    return { share, states };
  }
  // time for the large-N curve to go from share a to share b (closed form)
  const roundsBetween = (a, b, r) => { const s = r - 1, L = x => Math.log(x / (1 - x)); return (L(b) - L(a)) / s + Math.log((1 - a) / (1 - b)); };
  function curve(x0, r, T) { // share after t rounds, by inverting the closed form
    const out = []; for (let t = 0; t <= T; t++) {
      if (r === 1) { out.push(x0); continue; }
      let lo = x0, hi = 1 - 1e-12; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; roundsBetween(x0, m, r) < t ? lo = m : hi = m; } out.push((lo + hi) / 2);
    } return out;
  }
  const fixProb = (i, N, r) => (Math.abs(r - 1) < 1e-9 ? i / N : (1 - Math.pow(r, -i)) / (1 - Math.pow(r, -N)));
  const DR = { N: 60, i0: 3, r: 1, runs: 200, show: 24, T: 200 };
  function drift(p) {
    const o = Object.assign({}, DR, p), R = rng(o.seed || 1); let won = 0; const paths = [];
    for (let k = 0; k < o.runs; k++) {
      let i = o.i0;
      if (k < o.show) { // drawn: keep real time
        const path = [i / o.N];
        for (let t = 0; t < o.T; t++) { for (let n = 0; n < o.N && i > 0 && i < o.N; n++) { const up = R() * (o.r * i + o.N - i) < o.r * i, was = R() * o.N < i; i += (up ? 1 : 0) - (was ? 1 : 0); } path.push(i / o.N); }
        paths.push(path);
      }
      const q = o.r / (1 + o.r); while (i > 0 && i < o.N) i += R() < q ? 1 : -1; // only the changes matter for who wins
      if (i === o.N) won++;
    }
    return { won, runs: o.runs, paths, exact: fixProb(o.i0, o.N, o.r) };
  }

  /* ── ch8: a chain of villages ── */
  const CHN = { L: 12, W: 100, M: 500, p: 0.85, wall: false, wallF: 0.15, thr: 70 };
  const cross = (o, b) => o.p * (o.wall && b === o.L / 2 - 1 ? o.wallF : 1); // b = border between villages b and b + 1
  function chain(p) {
    const o = Object.assign({}, CHN, p), R = rng(o.seed || 1), form = [];
    for (let v = 0; v < o.L; v++) form.push(new Int32Array(o.W));
    for (let m = 1; m <= o.M; m++) {
      const w = Math.floor(R() * o.W), v = Math.floor(R() * o.L); form[v][w] = m;
      for (let j = v; j < o.L - 1 && R() < cross(o, j); j++) form[j + 1][w] = m;
      for (let j = v - 1; j >= 0 && R() < cross(o, j); j--) form[j][w] = m;
    }
    const S = form.map(a => form.map(b => { let n = 0; for (let w = 0; w < o.W; w++) if (a[w] === b[w]) n++; return n / o.W; }));
    return groups(S, o);
  }
  function chainExact(p) { // expected sharing: the last change to touch either village must have touched both
    const o = Object.assign({}, CHN, p), S = [];
    const reach = (v, x) => { let q = 1; for (let b = Math.min(v, x); b < Math.max(v, x); b++) q *= cross(o, b); return q; };
    for (let i = 0; i < o.L; i++) { S.push([]); for (let j = 0; j < o.L; j++) {
      if (i === j) { S[i].push(1); continue; }
      const lo = Math.min(i, j), hi = Math.max(i, j); let both = 0, any = 0;
      for (let v = 0; v < o.L; v++) { const a = reach(v, lo), b = reach(v, hi), ab = v <= lo ? b : v >= hi ? a : a * b; both += ab / o.L; any += (a + b - ab) / o.L; }
      const none = Math.pow(1 - any / o.W, o.M); S[i].push(none + (1 - none) * both / any);
    } }
    return groups(S, o);
  }
  function groups(S, o) {
    const L = o.L, thr = o.thr / 100 - 1e-9; let near = 0; for (let v = 0; v < L - 1; v++) near += S[v][v + 1];
    // linked: two villages belong together if a run of pairs, each at or above the line, connects them
    const id = S.map((_, i) => i), find = x => (id[x] === x ? x : (id[x] = find(id[x])));
    for (let i = 0; i < L; i++) for (let j = 0; j < i; j++) if (S[i][j] >= thr) id[find(i)] = find(j);
    const linked = new Set(S.map((_, i) => find(i))).size;
    // strict: walk along the row, start a new group as soon as someone in the group falls below the line
    const cuts = [0]; for (let v = 1; v < L; v++) { let ok = true; for (let u = cuts[cuts.length - 1]; u < v; u++) if (S[u][v] < thr) ok = false; if (!ok) cuts.push(v); }
    return { S, near: near / (L - 1), ends: S[0][L - 1], linked, strict: cuts.length, cuts };
  }

  /* ── ch9: word-replacement clock ── */
  const R86 = 0.86, GL = { r1: 0.86, r2: 0.86, T: 3, W: 100 };
  const share = p => { const o = Object.assign({}, GL, p); return Math.pow(o.r1 * o.r2, o.T); };
  const clock = c => Math.log(c) / (2 * Math.log(R86)); // thousands of years for two languages
  const clock1 = c => Math.log(c) / Math.log(R86);      // one language against its own ancestor
  function lists(p) { // which words each language still has
    const o = Object.assign({}, GL, p), R = rng(o.seed || 1), a = [], b = [];
    for (let w = 0; w < o.W; w++) { a.push(R() < Math.pow(o.r1, o.T)); b.push(R() < Math.pow(o.r2, o.T)); }
    const both = a.filter((x, i) => x && b[i]).length;
    return { a, b, both, est: both ? clock(both / o.W) : Infinity };
  }
  function binomRange(n, p, tail) { // central range: smallest k with cdf >= tail, and with cdf >= 1 − tail
    let c = Math.pow(1 - p, n), cum = c, lo = null, hi = null;
    for (let k = 0; k <= n; k++) { if (k) { c *= (n - k + 1) / k * p / (1 - p); cum += c; } if (lo == null && cum >= tail) lo = k; if (hi == null && cum >= 1 - tail) { hi = k; break; } }
    return [lo, hi == null ? n : hi];
  }

  return { fmt, clamp, rng, GRIMM, germanic, parseMC, beijing, guangzhou, shanghai, parsePinyin, parseJyutping, parseShanghai, candidates, ONS, CODAS, SP, spread, roundsBetween, curve, fixProb, DR, drift, CHN, chain, chainExact, R86, GL, share, clock, clock1, lists, binomRange };
});
