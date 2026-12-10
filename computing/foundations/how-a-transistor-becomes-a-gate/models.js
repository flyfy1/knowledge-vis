/* How a transistor becomes a logic gate: the page's models.
   One toy CMOS process (P, every value TUNED for teaching, not taken from a real process) and six models built on it:
   - ch2  passTransient: one transistor connecting a 2 fF node to a rail; square-law MOSFET with channel-length
          modulation, no subthreshold current and no body effect; Euler integration in 0.01 ps steps.
   - ch3  vtc / inverterStats: the static transfer curve of a CMOS inverter, found by bisection on In = Ip at every
          input voltage; switching threshold, gain, unity-gain points and noise margins.
   - ch4  relay: a chain of stages (that inverter, or a linear stage of gain a) with bounded noise added after each
          stage, random or worst-case; tolerableNoise computes the largest per-stage noise the chain survives forever.
   - ch5  switch-level networks: pull-up and pull-down networks as series/parallel trees of switches; each input row
          evaluates to 0, 1, Z (floating), X (short), H (weak 1) or L (weak 0).
   - ch6  ring: an odd ring of inverters simulated in time with the same transistors; period, power drawn from VDD.
   - ch7  charge: a capacitor charged through a resistor or through the PMOS; energy from the supply, stored, heat.
   Units: volts, microamps, femtofarads, picoseconds, kilo-ohms. dV/dt [V/ps] = 1e-3 · I [µA] / C [fF];
   energy C·V² comes out in fJ; fJ per ps is mW.
   UMD: window.GateModels in the browser, module.exports in node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.GateModels = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ───────── the toy process (TUNED) ───────── */
  const P = {
    VDD: 1.0,     // supply, V
    VTN: 0.30,    // NMOS threshold, V
    VTP: 0.30,    // PMOS threshold magnitude, V
    KN: 200,      // NMOS of unit width: k = µn·Cox·W/L, µA/V²
    MU: 2,        // electrons are this much more mobile than holes, so a PMOS of equal width has KN/MU
    LAMBDA: 0.25, // channel-length modulation, 1/V (gives the inverter a finite gain)
    WP: 2,        // the unit inverter's PMOS is this many times wider than its NMOS
    CIN: 1.0,     // input capacitance of one unit inverter (both gates), fF
    CPAR: 0.6,    // an inverter's own output capacitance (drains, a short wire), fF
    CNODE: 2.0    // the node in the ch2 and ch7 labs, fF
  };

  /* ───────── helpers ───────── */
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function fmt(x, d) {
    d = d || 0;
    if (!isFinite(x)) return String(x);
    const s = Math.abs(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
    return (x < 0 && Number(s.replace(/,/g, '')) !== 0 ? '−' : '') + s;
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function bisect(f, a, b, it) { // f(a) and f(b) of opposite sign
    let fa = f(a);
    for (let i = 0; i < (it || 60); i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; }
    return (a + b) / 2;
  }

  /* ───────── one transistor: square law with channel-length modulation ─────────
     ids(vov, vds, k, lam): current for a device with overdrive vov = vgs − Vt (≤ 0: off, no current at all) and
     vds ≥ 0. Linear region below vds = vov, saturation above. A PMOS uses the same function with magnitudes. */
  function ids(vov, vds, k, lam) {
    if (vov <= 0 || vds <= 0) return 0;
    const m = 1 + lam * vds;
    return vds < vov ? k * (vov * vds - vds * vds / 2) * m : k / 2 * vov * vov * m;
  }
  const kN = (w, p) => (p || P).KN * w;
  const kP = (w, p) => (p || P).KN / (p || P).MU * w;
  // current from terminal a to terminal b through an NMOS / PMOS with gate g (either terminal can be the source)
  function nCurrent(g, a, b, k, p) {
    p = p || P; if (a >= b) return ids(g - b - p.VTN, a - b, k, p.LAMBDA); return -ids(g - a - p.VTN, b - a, k, p.LAMBDA);
  }
  function pCurrent(g, a, b, k, p) {
    p = p || P; if (a >= b) return ids(a - g - p.VTP, a - b, k, p.LAMBDA); return -ids(b - g - p.VTP, b - a, k, p.LAMBDA);
  }
  const satCurrent = (vgs, k, p) => k / 2 * Math.pow(Math.max(0, vgs - (p || P).VTN), 2); // λ left out

  /* ───────── ch2: one transistor drives a node to a rail ─────────
     dev 'n' | 'p'; task 'up' (node starts at 0, transistor to VDD) | 'down' (starts at VDD, to ground).
     Unit sizes: NMOS width 1, PMOS width WP, so both have the same k. */
  function passTransient(o) {
    const p = o.p || P, dev = o.dev || 'n', task = o.task || 'up', vg = o.vg != null ? o.vg : (dev === 'n' ? p.VDD : 0);
    const C = o.C || p.CNODE, T = o.T || 200, dt = o.dt || 0.01;
    const k = dev === 'n' ? kN(1, p) : kP(p.WP, p), rail = task === 'up' ? p.VDD : 0;
    let v = task === 'up' ? 0 : p.VDD;
    const ts = [0], vs = [v], every = Math.max(1, Math.round(0.5 / dt));
    let t90 = null; const target = task === 'up' ? 0.9 * p.VDD : 0.1 * p.VDD;
    const steps = Math.round(T / dt);
    for (let i = 1; i <= steps; i++) {
      const I = dev === 'n' ? nCurrent(vg, rail, v, k, p) : pCurrent(vg, rail, v, k, p); // into the node
      v = clamp(v + 1e-3 * I / C * dt, 0, p.VDD);
      if (t90 == null && (task === 'up' ? v >= target : v <= target)) t90 = i * dt;
      if (i % every === 0) { ts.push(i * dt); vs.push(v); }
    }
    return { t: ts, v: vs, final: v, t90, limit: passLimit(dev, task, vg, p), ion: dev === 'n' ? nCurrent(vg, p.VDD, 0, k, p) : pCurrent(vg, p.VDD, 0, k, p) };
  }
  // where the node ends up, from the switch's own turn-off condition (closed form)
  function passLimit(dev, task, vg, p) {
    p = p || P; const V = p.VDD;
    if (dev === 'n') {
      if (vg <= p.VTN) return task === 'up' ? 0 : V;      // off from the start
      return task === 'up' ? Math.min(V, vg - p.VTN) : 0; // stops when vgs = Vt, i.e. node = vg − Vt
    }
    if (vg >= V - p.VTP) return task === 'up' ? 0 : V;
    return task === 'up' ? V : Math.max(0, vg + p.VTP);
  }

  /* ───────── ch3: the inverter's transfer curve ───────── */
  function invParams(o) { o = o || {}; const p = Object.assign({}, P, o.p || {}); if (o.VDD != null) p.VDD = o.VDD; if (o.WP != null) p.WP = o.WP; if (o.LAMBDA != null) p.LAMBDA = o.LAMBDA; return p; }
  // net current into the output node for a given output voltage (negative when the NMOS pulls harder)
  function invNet(vin, vout, p) { return pCurrent(vin, p.VDD, vout, kP(p.WP, p), p) - nCurrent(vin, vout, 0, kN(1, p), p); }
  function vtc(vin, p) {
    p = p || P;
    // the net current falls as vout rises, so the root is unique when either device is on
    if (invNet(vin, 0, p) <= 0) return 0;
    if (invNet(vin, p.VDD, p) >= 0) return p.VDD;
    return bisect(v => invNet(vin, v, p), 0, p.VDD, 60);
  }
  function invCurrent(vin, p) { p = p || P; return nCurrent(vin, vtc(vin, p), 0, kN(1, p), p); }
  function inverterStats(o) {
    const p = invParams(o), V = p.VDD;
    const VM = bisect(x => vtc(x, p) - x, 0, V, 60);
    const h = 1e-5, slope = x => (vtc(Math.min(V, x + h), p) - vtc(Math.max(0, x - h), p)) / (Math.min(V, x + h) - Math.max(0, x - h));
    const gain = -slope(VM);
    // unity-gain points: the first and last input where the slope is −1 (scan, then bisect)
    const N = 400; let VIL = null, VIH = null, prev = slope(0) + 1;
    for (let i = 1; i <= N; i++) {
      const x = V * i / N, s = slope(x) + 1;
      if (VIL == null && prev > 0 && s <= 0) VIL = bisect(y => slope(y) + 1, V * (i - 1) / N, x, 40);
      if (VIL != null && prev <= 0 && s > 0) VIH = bisect(y => slope(y) + 1, V * (i - 1) / N, x, 40);
      prev = s;
    }
    const VOH = vtc(0, p), VOL = vtc(V, p);
    let Ipk = 0, xpk = 0; for (let i = 0; i <= 400; i++) { const x = V * i / 400, I = invCurrent(x, p); if (I > Ipk) { Ipk = I; xpk = x; } }
    return { p, VM, gain, VIL, VIH, VOH, VOL, NML: VIL - VOL, NMH: VOH - VIH, Ipeak: Ipk, xPeak: xpk, I0: invCurrent(0, p), IV: invCurrent(V, p) };
  }
  // closed form of the switching threshold for λ = 0: both devices saturated, kn/2 (VM − Vtn)² = kp/2 (V − VM − |Vtp|)²
  function vmClosedForm(p) { const r = Math.sqrt(kP(p.WP, p) / kN(1, p)); return (p.VTN + r * (p.VDD - p.VTP)) / (1 + r); }
  function vtcTable(p, n) { p = p || P; n = n || 400; const a = new Float64Array(n + 1); for (let i = 0; i <= n; i++) a[i] = vtc(p.VDD * i / n, p); return { p, n, a, f: x => { const u = clamp(x / p.VDD, 0, 1) * n, i = Math.min(n - 1, Math.floor(u)); return a[i] + (a[i + 1] - a[i]) * (u - i); } }; }

  /* ───────── ch4: noise relay ─────────
     Every stage inverts; to compare with the input we read stage n's output as "logic value" = output for even n and
     VDD − output for odd n. Noise: 'random' adds a uniform value in [−noise, +noise]; 'worst' always pushes by
     noise toward the wrong side (the most damaging bounded noise). Values are clipped to the rails. */
  let INV_TABLE = null;
  function stageFn(mode, a, p) {
    p = p || P; const V = p.VDD, h = V / 2;
    if (mode === 'lin') return x => clamp(h - a * (x - h), 0, V);
    if (!INV_TABLE || INV_TABLE.p !== p) INV_TABLE = vtcTable(p, 800);
    return INV_TABLE.f;
  }
  function relay(o) {
    const p = o.p || P, V = p.VDD, g = stageFn(o.mode || 'inv', o.a == null ? 0.9 : o.a, p);
    const N = o.N || 1000, S = o.signals || 64, nz = o.noise || 0, worst = o.kind === 'worst', r = rng(o.seed || 7);
    const keep = o.keep || 0, every = Math.max(1, Math.ceil(N / 400));
    const traces = []; let wrong = 0, firstErr = null;
    for (let s = 0; s < S; s++) {
      const bit = s % 2; let v = bit ? V : 0; const tr = keep > s ? [[0, bit ? V : 0]] : null; let gone = false;
      for (let n = 1; n <= N; n++) {
        const want = (bit ^ (n & 1)) ? V : 0; // the correct (inverted) level at stage n
        v = g(v);
        v += worst ? (want > 0 ? -nz : nz) : (2 * r() - 1) * nz;
        v = clamp(v, 0, V);
        const logic = n & 1 ? V - v : v;
        if (!gone && ((v > V / 2) !== (want > 0) || v === V / 2)) { gone = true; if (firstErr == null || n < firstErr) firstErr = n; }
        if (tr && (n % every === 0 || n === N)) tr.push([n, logic]);
      }
      const end = N & 1 ? V - v : v;
      if ((end > V / 2) !== (bit === 1) || end === V / 2) wrong++;
      if (tr) traces.push(tr);
    }
    return { wrong, signals: S, firstErr, traces };
  }
  // the largest per-stage noise the chain survives forever: some band [0,a] ∪ [V−a,V] must map into itself under any
  // noise ≤ n, i.e. n ≤ g(a) − (V − a) and n ≤ a − g(V − a); maximise over a.
  function tolerableNoise(mode, a, p) {
    p = p || P; const V = p.VDD, g = stageFn(mode, a, p); let best = -Infinity, at = 0;
    for (let i = 0; i <= 5000; i++) { const x = V / 2 * i / 5000, n = Math.min(g(x) - (V - x), x - g(V - x)); if (n > best) { best = n; at = x; } }
    return { noise: Math.max(0, best), band: at };
  }

  /* ───────── ch5: switch-level networks ─────────
     A network is a tree: {k:'s'|'p', c:[…]} (series / parallel) or a leaf input name 'A' | 'B' | 'C'.
     NMOS conducts when its input is 1, PMOS when it is 0. Output of one input row:
     pull-up on and pull-down off → 1 (H if the pull-up is NMOS: it only reaches VDD − Vt, chapter 2);
     pull-down on and pull-up off → 0 (L if the pull-down is PMOS); both on → X (a short from VDD to ground);
     neither → Z (the output floats). */
  const S = (...c) => ({ k: 's', c }), Pa = (...c) => ({ k: 'p', c });
  const NETS = {
    a: 'A', b: 'B',
    abS: S('A', 'B'), abP: Pa('A', 'B'),
    abcS: S('A', 'B', 'C'), abcP: Pa('A', 'B', 'C'),
    aBCp: S('A', Pa('B', 'C')),   // A·(B+C)
    aBCs: Pa('A', S('B', 'C'))    // A + B·C
  };
  const NET_KEYS = Object.keys(NETS);
  function conducts(net, on) { // on: input name → this switch is closed
    if (typeof net === 'string') return on(net);
    return net.k === 's' ? net.c.every(x => conducts(x, on)) : net.c.some(x => conducts(x, on));
  }
  function inputsOf(net, acc) { acc = acc || new Set(); if (typeof net === 'string') acc.add(net); else net.c.forEach(x => inputsOf(x, acc)); return acc; }
  function countSwitches(net) { return typeof net === 'string' ? 1 : net.c.reduce((s, x) => s + countSwitches(x), 0); }
  function dual(net) { return typeof net === 'string' ? net : { k: net.k === 's' ? 'p' : 's', c: net.c.map(dual) }; }
  function evalGate(g, x) { // g: {pu, pd, puType 'p'|'n', pdType 'n'|'p'}; x: {A,B,C} of 0/1
    const onFor = type => name => type === 'n' ? x[name] === 1 : x[name] === 0;
    const up = conducts(g.pu, onFor(g.puType || 'p')), dn = conducts(g.pd, onFor(g.pdType || 'n'));
    if (up && dn) return 'X';
    if (!up && !dn) return 'Z';
    if (up) return (g.puType || 'p') === 'p' ? '1' : 'H';
    return (g.pdType || 'n') === 'n' ? '0' : 'L';
  }
  function gateInputs(g) { return [...new Set([...inputsOf(g.pu), ...inputsOf(g.pd)])].sort(); }
  function truthTable(g) {
    const ins = gateInputs(g), rows = [];
    for (let m = 0; m < (1 << ins.length); m++) {
      const x = {}; ins.forEach((n, i) => { x[n] = (m >> (ins.length - 1 - i)) & 1; });
      rows.push({ x, out: evalGate(g, x) });
    }
    return { ins, rows };
  }
  const NAMED = { // name → function of the inputs, for recognising a correct gate
    INV: x => 1 - x.A, NAND2: x => 1 - (x.A & x.B), NOR2: x => 1 - (x.A | x.B), NAND3: x => 1 - (x.A & x.B & x.C),
    NOR3: x => 1 - (x.A | x.B | x.C), AOI21: x => 1 - (x.A | (x.B & x.C)), OAI21: x => 1 - (x.A & (x.B | x.C)),
    BUF: x => x.A, AND2: x => x.A & x.B, OR2: x => x.A | x.B
  };
  const NAMED_INPUTS = { INV: 1, BUF: 1, NAND2: 2, NOR2: 2, AND2: 2, OR2: 2, NAND3: 3, NOR3: 3, AOI21: 3, OAI21: 3 };
  function describe(g) {
    const tt = truthTable(g); let X = 0, Z = 0, weak = 0;
    tt.rows.forEach(r => { if (r.out === 'X') X++; else if (r.out === 'Z') Z++; else if (r.out === 'H' || r.out === 'L') weak++; });
    let name = null;
    // match the function (weak levels read as their logic value), with the gate's inputs renamed A, B, C in order
    const pos = r => { const y = { A: 0, B: 0, C: 0 }; tt.ins.forEach((n, i) => { y['ABC'[i]] = r.x[n]; }); return y; };
    if (!X && !Z) for (const [nm, f] of Object.entries(NAMED)) { if (NAMED_INPUTS[nm] !== tt.ins.length) continue; if (tt.rows.every(r => String(f(pos(r))) === (r.out === 'H' ? '1' : r.out === 'L' ? '0' : r.out))) { name = nm; break; } }
    return { tt, X, Z, weak, name, transistors: countSwitches(g.pu) + countSwitches(g.pd), complementary: !X && !Z && !weak };
  }
  const PRESETS = {
    inv: { pu: 'a', pd: 'a', puType: 'p', pdType: 'n' },
    nand2: { pu: 'abP', pd: 'abS', puType: 'p', pdType: 'n' },
    nor2: { pu: 'abS', pd: 'abP', puType: 'p', pdType: 'n' },
    nand3: { pu: 'abcP', pd: 'abcS', puType: 'p', pdType: 'n' },
    aoi21: { pu: 'aBCp', pd: 'aBCs', puType: 'p', pdType: 'n' },
    short: { pu: 'abP', pd: 'abP', puType: 'p', pdType: 'n' },
    float: { pu: 'abS', pd: 'abS', puType: 'p', pdType: 'n' },
    and2: { pu: 'abS', pd: 'abP', puType: 'n', pdType: 'p' } // a direct AND: NMOS above, PMOS below; weak levels
  };
  const gateOf = s => ({ pu: NETS[s.pu], pd: NETS[s.pd], puType: s.puType, pdType: s.pdType });
  // a layout for drawing: series stacks vertically, parallel side by side
  function layoutNet(net) {
    if (typeof net === 'string') return { leaf: net, w: 1, h: 1 };
    const kids = net.c.map(layoutNet);
    return net.k === 's' ? { k: 's', kids, w: Math.max(...kids.map(q => q.w)), h: kids.reduce((s, q) => s + q.h, 0) }
      : { k: 'p', kids, w: kids.reduce((s, q) => s + q.w, 0), h: Math.max(...kids.map(q => q.h)) };
  }

  /* ───────── ch6: a ring oscillator, simulated ─────────
     N (odd) unit inverters in a loop; each output also drives F − 1 extra unit-inverter inputs (dummy loads outside
     the ring), so its load is CPAR + F·CIN. Same square-law transistors as above. Heun integration; the step is
     1/250 of the first-order stage delay. Returns the measured period over the last full cycles and the energy drawn
     from VDD over them. */
  function ringParams(o) { const p = Object.assign({}, P, (o && o.p) || {}); if (o && o.VDD != null) p.VDD = o.VDD; return p; }
  function stageCap(F, p) { p = p || P; return p.CPAR + F * p.CIN; }
  function tpFirstOrder(F, p) { p = p || P; const C = stageCap(F, p); return C * (p.VDD / 2) / (1e-3 * satCurrent(p.VDD, kN(1, p), p)); }
  function ring(o) {
    const p = ringParams(o), N = o.N || 11, F = o.F || 1, V = p.VDD, C = stageCap(F, p), kn = kN(1, p), kp = kP(p.WP, p);
    const tp0 = tpFirstOrder(F, p), dt = tp0 / 250, cycles = o.cycles || 6;
    const v = new Float64Array(N); for (let i = 0; i < N; i++) v[i] = i % 2 ? V : 0; v[0] = V * 0.6; // kick it off the balance point
    const deriv = (x, out) => {
      let ip = 0;
      for (let i = 0; i < N; i++) {
        const vin = x[(i + N - 1) % N], up = pCurrent(vin, V, x[i], kp, p), dn = nCurrent(vin, x[i], 0, kn, p);
        out[i] = 1e-3 * (up - dn) / C; ip += up;
      }
      return ip; // µA drawn from VDD at this instant
    };
    const k1 = new Float64Array(N), k2 = new Float64Array(N), tmp = new Float64Array(N);
    const Tmax = 2 * N * tp0 * (cycles + 3) * 3; let t = 0, prev = v[0];
    const rises = [], qAt = []; let q = 0; // q: charge drawn from VDD, µA·ps
    const wave = []; let recording = false, step = 0;
    const every = Math.max(1, Math.ceil(2 * N * tp0 * 2 * 4 / (dt * 3000))); // ~3000 samples over about two periods
    while (t < Tmax) {
      const i1 = deriv(v, k1); for (let i = 0; i < N; i++) tmp[i] = v[i] + k1[i] * dt;
      const i2 = deriv(tmp, k2); for (let i = 0; i < N; i++) v[i] = v[i] + (k1[i] + k2[i]) * dt / 2;
      q += (i1 + i2) / 2 * dt; t += dt;
      if (prev < V / 2 && v[0] >= V / 2) { const tc = t - dt * (v[0] - V / 2) / (v[0] - prev); rises.push(tc); qAt.push(q); if (rises.length > cycles + 2) break; }
      if (rises.length === cycles + 1) recording = true;
      if (recording && wave.length < 4000 && (step++ % every === 0)) wave.push([t, v[0], v[1], v[2]]);
      prev = v[0];
    }
    const a = 2, b = rises.length - 1; // skip the first start-up cycles
    const T = (rises[b] - rises[a]) / (b - a), f = 1 / T; // per ps
    const E = (qAt[b] - qAt[a]) / (b - a) * V * 1e-3; // fJ drawn per period (µA·ps·V = 1e-18 J = 1e-3 fJ)
    return { N, F, V, C, T, f, tp: T / (2 * N), tp0, Ecycle: E, Psim: E / T, Pcv2f: N * C * V * V * f, Esw: C * V * V / 2, wave: wave.map(r => [r[0] - wave[0][0], r[1], r[2], r[3]]) };
  }

  /* ───────── ch7: charging a capacitor ─────────
     kind 'R' (a resistor of R kΩ) or 'pmos' (the PMOS of width w, gate at 0). Charge from 0 to VDD until the
     node is within 1e-6 V; then, if discharge, empty it through an NMOS. Energies in fJ. */
  function charge(o) {
    const p = Object.assign({}, P, (o && o.p) || {}); if (o.VDD != null) p.VDD = o.VDD;
    const V = p.VDD, C = o.C || p.CNODE, kind = o.kind || 'R', R = o.R || 10, w = o.w || p.WP;
    const cur = x => kind === 'R' ? (V - x) / R * 1e3 : pCurrent(0, V, x, kP(w, p), p);
    const tau = kind === 'R' ? R * C : C * V / (1e-3 * satCurrent(V, kP(w, p) , p) ) ; // a time scale for the step
    const dt = tau / 400; let x = 0, t = 0, Es = 0, heat = 0, t90 = null; const tr = [[0, 0]];
    while (V - x > 1e-6 && t < tau * 400) {
      const I1 = cur(x), x1 = x + 1e-3 * I1 / C * dt, I2 = cur(x1), I = (I1 + I2) / 2;
      const xn = x + 1e-3 * I / C * dt;
      Es += V * I * dt * 1e-3; // fJ
      heat += I * ((V - x) + (V - xn)) / 2 * dt * 1e-3;
      x = xn; t += dt; if (t90 == null && x >= 0.9 * V) t90 = t;
      if (tr.length < 2000 && (tr.length < 2 || t - tr[tr.length - 1][0] >= tau / 40)) tr.push([t, x]);
    }
    const stored = C * x * x / 2;
    return { V, C, kind, R, w, t90, tEnd: t, Es, stored, heat, heatDis: o.discharge ? stored : 0, trace: tr };
  }

  /* ───────── ch10: what voltage buys, first order (square law) ───────── */
  function vfPoint(V, F, p) { p = Object.assign({}, p || P, { VDD: V }); const tp = tpFirstOrder(F || 1, p); return { V, tp, fRel: 1 / tp, eRel: V * V }; }

  // the dynamic-power formula with switched capacitance aC (F), voltage V (V), frequency f (Hz): watts
  const dynPower = (aC, V, f) => aC * V * V * f;

  /* ───────── a frontier-scale comparison: Landauer's bound at 300 K ───────── */
  const kB = 1.380649e-23;
  const landauer = Tk => kB * (Tk || 300) * Math.LN2; // J

  return { P, rng, fmt, clamp, bisect, ids, kN, kP, nCurrent, pCurrent, satCurrent, passTransient, passLimit,
    invParams, vtc, invCurrent, inverterStats, vmClosedForm, vtcTable, stageFn, relay, tolerableNoise,
    NETS, NET_KEYS, conducts, countSwitches, dual, evalGate, truthTable, describe, NAMED, PRESETS, gateOf, layoutNet, inputsOf,
    stageCap, tpFirstOrder, ring, charge, vfPoint, dynPower, landauer };
});
