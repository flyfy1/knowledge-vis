/* What makes a story suspenseful: the page's models. Sources are listed in BRIEF.md; settings of our own are marked OWN.
   Beliefs are single numbers, the chance of one yes-or-no question. Following Ely, Frankel, Kamenica 2015 with u(x) = √x,
   the suspense of a scene is the standard deviation of the belief after it, and its surprise is how far the belief moved.
   The paper adds the squares over both outcomes, which makes every value √2 times larger; here one outcome is counted, as
   in the paper's own section V. None of this measures a reader.
   - ch2  one scene, two ways it can go.
   - ch5  five ways of paying out the same news over T scenes, exact, with one telling drawn.
   - ch6  a spoiler that may be wrong: what it uses up and what it leaves.
   - ch7  a cat under a cake cover: what the reader believes and what the guests believe.
   - ch8  where to cut a long story.
   UMD: window.SuspenseModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SuspenseModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── helpers ───────── */
  function fmt(x, d) {
    if (!isFinite(x)) return '—';
    d = d == null ? 0 : d;
    let s = Math.abs(x).toFixed(d);
    if (Number(s) === 0) s = (0).toFixed(d);
    return (x < 0 && Number(s) !== 0 ? '−' : '') + s;
  }
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  const budget = p => p * (1 - p); // variance still to come if the answer is ever told
  const sdOf = outs => { const m = outs.reduce((s, o) => s + o.q * o.p, 0); return Math.sqrt(Math.max(0, outs.reduce((s, o) => s + o.q * (o.p - m) * (o.p - m), 0))); };
  const jumpOf = (outs, p) => outs.reduce((s, o) => s + o.q * Math.abs(o.p - p), 0);

  /* ───────── ch2: one scene ───────── */
  function fork(p, up, down) { // belief now, and how far good or bad news would move it
    const h = Math.min(1, p + up), l = Math.max(0, p - down), a = h - p, b = p - l, q = a + b > 1e-12 ? b / (a + b) : 0.5;
    return { h, l, a, b, q, suspense: Math.sqrt(a * b), jump: a + b > 1e-12 ? 2 * a * b / (a + b) : 0 };
  }

  /* ───────── ch5: five ways to pay out the news ───────── */
  const CLUE = 0.7; // OWN: a clue points the right way seven times in ten
  const GRID = 200; // beliefs in steps of half a percent for the surprise-seeking plan
  function clue(p, a) { // one yes-or-no clue that is right with chance a
    const u = p * a + (1 - p) * (1 - a), d = 1 - u;
    return [{ q: u, p: u ? p * a / u : p }, { q: d, p: d ? p * (1 - a) / d : p }];
  }
  const reveal = p => [{ q: p, p: 1 }, { q: 1 - p, p: 0 }];
  // Surprise-seeking plan: W[k][i] = most surprise still to be had with k scenes left at belief i/GRID (the paper's recursion).
  const W = [new Float64Array(GRID + 1)], PLAN = [null];
  function plan(k) {
    while (W.length <= k) {
      const prev = W[W.length - 1], now = new Float64Array(GRID + 1), pick = [];
      for (let i = 0; i <= GRID; i++) {
        let best = prev[i], at = [i, i];
        for (let l = 0; l < i; l++) for (let h = i + 1; h <= GRID; h++) {
          const v = ((h - i) * ((i - l) / GRID + prev[l]) + (i - l) * ((h - i) / GRID + prev[h])) / (h - l);
          if (v > best + 1e-10) { best = v; at = [l, h]; }
        }
        now[i] = best; pick.push(at);
      }
      W.push(now); PLAN.push(pick);
    }
    return { W: W[k], pick: PLAN[k] };
  }
  const radius = (t, T, p0) => Math.sqrt((p0 - 0.5) * (p0 - 0.5) + t / T * budget(p0));
  function step(kind, t, T, p, p0) { // beliefs that scene t+1 of T can lead to
    if (p <= 1e-9 || p >= 1 - 1e-9) return [{ q: 1, p }];
    if (kind === 'first') return t === 0 ? reveal(p) : [{ q: 1, p }];
    if (kind === 'last') return t === T - 1 ? reveal(p) : [{ q: 1, p }];
    if (kind === 'clues') return t === T - 1 ? reveal(p) : clue(p, CLUE);
    if (kind === 'even') { const r = radius(t + 1, T, p0), h = 0.5 + r, l = 0.5 - r, q = (p - l) / (h - l); return [{ q, p: Math.min(1, h) }, { q: 1 - q, p: Math.max(0, l) }]; }
    const i = Math.round(p * GRID), [l, h] = plan(T - t).pick[i]; // 'jolts'
    return l === h ? [{ q: 1, p }] : [{ q: (i - l) / (h - l), p: h / GRID }, { q: (h - i) / (h - l), p: l / GRID }];
  }
  function totals(kind, T, p0) { // exact averages over every way the telling can go
    let now = new Map([[p0, 1]]), suspense = 0, surprise = 0, used = 0; const by = [];
    for (let t = 0; t < T; t++) {
      const next = new Map(); let s = 0, j = 0;
      for (const [p, w] of now) { const o = step(kind, t, T, p, p0), sd = sdOf(o); s += w * sd; j += w * jumpOf(o, p); used += w * sd * sd; for (const x of o) if (x.q > 0) { const k = Math.round(x.p * 1e9) / 1e9; next.set(k, (next.get(k) || 0) + w * x.q); } }
      suspense += s; surprise += j; by.push({ s, j }); now = next;
    }
    return { suspense, surprise, used, by, end: now };
  }
  function tell(kind, T, p0, seed) { // one telling: the belief after each scene, and what it could have been instead
    const r = rng(seed), path = [{ p: p0 }]; let p = p0;
    for (let t = 0; t < T; t++) {
      const o = step(kind, t, T, p, p0), sd = sdOf(o); let u = r(), k = 0; while (k < o.length - 1 && u >= o[k].q) { u -= o[k].q; k++; }
      path.push({ p: o[k].p, other: o.length > 1 ? o[1 - k].p : null, suspense: sd, surprise: Math.abs(o[k].p - p) }); p = o[k].p;
    }
    return path;
  }

  /* ───────── ch6: a spoiler that may be wrong ───────── */
  const SPOIL = { scenes: 8, how: 0.5 }; // OWN: eight scenes left; the second question, how, starts at evens
  function leak(p, r) { // a friend names the answer and is right with chance r
    const o = clue(p, r), left = o.reduce((s, x) => s + x.q * budget(x.p), 0), all = budget(p);
    const room = o.reduce((s, x) => s + x.q * Math.sqrt(SPOIL.scenes * budget(x.p)), 0), full = Math.sqrt(SPOIL.scenes * all);
    return { yes: o[0].p, no: o[1].p, all, left, spent: all - left, share: left / all, room, full, keep: room / full };
  }

  /* ───────── ch7: a cat under a cake cover ───────── */
  const CAT = { minutes: 15, hunch: 0.02 }; // OWN: fifteen minutes to the cake; before being told, the reader gives trouble 2%
  function cat(notice, told) { // notice: chance each minute that a guest sees the cat; told: the minute the reader learns of it
    const N = CAT.minutes, b = []; let suspense = 0, gap = 0;
    for (let t = 0; t <= N; t++) b.push(t >= told && told < N ? Math.pow(1 - notice, N - t) : CAT.hunch);
    const per = []; // told: each minute either somebody notices, and trouble is off, or nobody does, and it is likelier
    for (let t = 0; t < N; t++) { const s = t >= told ? b[t] * Math.sqrt(notice / (1 - notice)) : 0; per.push(s); suspense += s; gap += b[t] - CAT.hunch; }
    if (told >= N) { per[N - 1] = Math.sqrt(budget(CAT.hunch)); suspense = per[N - 1]; b[N] = 1; }
    return { belief: b, per, suspense, gap: gap / N, jolt: 1 - b[N - 1], tell: told < N ? b[told] - CAT.hunch : 0 };
  }
  function bestNotice(told) { let best = 0, at = 0; for (let k = 0; k <= 300; k++) { const s = cat(k / 1000, told).suspense; if (s > best) { best = s; at = k / 1000; } } return at; }

  /* ───────── ch8: where to cut ───────── */
  // OWN: twenty-four scenes. The number is how reliable the news of a scene is: 0.5 says nothing, higher says more. The last
  // scene settles it; the other twenty-three are shuffled for each story. Stories all but settled early are skipped.
  const SERIAL = [0.8, 0.77, 0.75, 0.74, 0.66, 0.65, 0.64, 0.63, 0.62, 0.57, 0.56, 0.56, 0.56, 0.55, 0.55, 0.55, 0.55, 0.54, 0.54, 0.54, 0.54, 0.53, 0.53];
  const SCENES = SERIAL.length + 1, OPEN = 0.07;
  function serial(seed) { // a story and, before each scene, the swing it could bring (swing[t] is felt when t scenes are over)
    for (let k = 0; k < 400; k++) {
      const r = rng(seed * 1009 + k), a = SERIAL.slice(), p = [0.5], swing = [];
      for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
      a.push(1);
      a.forEach((x, t) => { const o = x === 1 ? reveal(p[t]) : clue(p[t], x); swing.push(sdOf(o)); p.push(r() < o[0].q ? o[0].p : o[1].p); });
      if (p.slice(0, SCENES).every(x => budget(x) >= OPEN)) return { p, swing };
    }
    return null;
  }
  function cuts(story, parts, shift) { // equal lengths, then each cut moved by at most `shift` scenes to the largest swing (never back to the cut before it)
    const n = SCENES, even = [], moved = [];
    for (let k = 1; k < parts; k++) {
      const c = Math.round(k * n / parts); even.push(c); let b = c;
      for (let j = Math.max(1, c - shift, (moved[moved.length - 1] || 0) + 1); j <= Math.min(n - 1, c + shift); j++) if (story.swing[j] > story.swing[b] + 1e-12) b = j;
      moved.push(b);
    }
    const mean = a => a.reduce((s, c) => s + story.swing[c], 0) / a.length, all = story.swing.slice(1).reduce((s, v) => s + v, 0) / (n - 1);
    return { even, moved, atEven: mean(even), atMoved: mean(moved), all };
  }

  /* published numbers drawn on the diagrams */
  // Leavitt and Christenfeld 2011: mean enjoyment out of 10, spoiler shown before the story against no spoiler
  const LC = { twist: [6.20, 5.79], mystery: [7.29, 6.60], literary: [5.50, 5.03] };

  return { fmt, rng, budget, sdOf, jumpOf, fork, CLUE, GRID, clue, plan, radius, step, totals, tell, SPOIL, leak, CAT, cat, bestNotice, SERIAL, SCENES, serial, cuts, LC };
});
