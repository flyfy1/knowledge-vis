'use strict';
// Pins the page's models against published values, closed forms, independent derivations and Monte Carlo, and the
// prose numbers ({=…} bindings) against independent recomputation. Also: page/registry shape, must-links, aliases,
// copy parity, every literal copy key app.js uses exists.
// Run: node computing/systems/how-a-blockchain-agrees/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm'), crypto = require('crypto');
const DIR = path.join(__dirname, '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
const sha = s => crypto.createHash('sha256').update(s, 'utf8').digest('hex');

/* ch1: SHA-256 and the hash chain */
{
  ok('sha256("") FIPS vector', M.sha256('') === 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
  ok('sha256("abc") FIPS vector', M.sha256('abc') === 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  ok('sha256 448-bit vector', M.sha256('abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq') === '248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1');
  const r = M.rng(1);
  for (let i = 0; i < 300; i++) { const len = Math.floor(r() * 200); let s = ''; for (let j = 0; j < len; j++) s += String.fromCharCode(32 + Math.floor(r() * 95)); if (i % 7 === 0) s += '→链'; ok(`sha256 = node crypto (len ${len})`, M.sha256(s) === sha(s)); }
  // avalanche: the bit difference of related inputs averages 128 of 256
  let tot = 0; for (let i = 0; i < 400; i++) tot += M.bitDiff(M.sha256('A→B ' + i), M.sha256('A→B ' + (i + 1)));
  near('avalanche averages ~128 bits', tot / 400, 128, 2.5);
  ok('binding ch1.flip is the A→B 5 / A→B 6 difference', B['ch1.flip'] === String(M.bitDiff(sha('A→B 5'), sha('A→B 6'))));
  ok('binding ch1.bits', B['ch1.bits'] === String(sha('x').length * 4));
  ok('ch1.exp = 16^3', B['ch1.exp'] === '4,096');
  const C = M.CHAIN, ch = M.buildChain(C.data, C.k);
  ok('chain: every block meets the target and links', M.checkChain(ch, C.k).every(x => x.ok));
  ok('chain: each nonce is the first that works', ch.every(b => { for (let k = 0; k < b.nonce; k++) if (sha(M.header(b.i, b.prev, b.data, k)).startsWith('000')) return false; return sha(M.header(b.i, b.prev, b.data, b.nonce)).startsWith('000'); }));
  ok('chain: tries = nonce + 1', ch.every(b => b.tries === b.nonce + 1));
  ok('binding ch1.tries', B['ch1.tries'] === M.fmt(ch.reduce((s, b) => s + b.nonce + 1, 0), 0));
  const ed = ch.map(b => Object.assign({}, b)); ed[C.edit.i].data = C.edit.data;
  const chk = M.checkChain(ed, C.k);
  ok('edit of block 2 breaks its own proof of work and block 3\'s link, nothing earlier', !chk[1].powOk && !chk[2].linkOk && chk[0].ok && chk[1].linkOk);
  const rm = M.remineFrom(ed, C.edit.i, C.k);
  ok('re-mining from the edit restores the chain', M.checkChain(rm.blocks, C.k).every(x => x.ok) && rm.blocks[1].data === C.edit.data);
  ok('re-mining tries = sum of the new nonces + 1', rm.tries === rm.blocks.slice(1).reduce((s, b) => s + b.nonce + 1, 0));
  ok('binding ch1.re', B['ch1.re'] === M.fmt(rm.tries, 0));
  const ch4 = M.buildChain(C.data, 4), ed4 = ch4.map(b => Object.assign({}, b)); ed4[1].data = C.edit.data;
  ok('binding ch1.re4 (difficulty 4)', B['ch1.re4'] === M.fmt(M.remineFrom(ed4, 1, 4).tries, 0));
  ok('difficulty 4 costs more than difficulty 3', M.remineFrom(ed4, 1, 4).tries > rm.tries * 4);
  ok('prose: B→C 2 is block 2 and is edited to B→C 20', C.data[1] === 'B→C 2' && C.edit.data === 'B→C 20' && /“B→C 2”改成“B→C 20”/.test(zh));
}

/* ch2: Merkle proofs */
{
  for (let cnt = 1; cnt <= 33; cnt++) {
    const txs = M.txList(cnt), root = M.merkleRoot(txs), lv = M.merkleLevels(txs);
    let all = true; for (let i = 0; i < cnt; i++) all = all && M.merkleVerify(txs[i], M.merkleProof(txs, i), root);
    ok(`merkle ${cnt}: every proof verifies`, all);
    ok(`merkle ${cnt}: proof length = ceil(log2 n)`, M.merkleProof(txs, cnt - 1).length === M.proofLen(cnt) && lv.length - 1 === M.proofLen(cnt));
    if (cnt > 1) ok(`merkle ${cnt}: a tampered leaf fails`, !M.merkleVerify(txs[0] + '!', M.merkleProof(txs, 0), root));
  }
  // independent root: hash of concatenated child hex, duplicate the last on odd levels
  const indep = txs => { let l = txs.map(sha); while (l.length > 1) { const nx = []; for (let i = 0; i < l.length; i += 2) nx.push(sha(l[i] + (l[i + 1] || l[i]))); l = nx; } return l[0]; };
  ok('merkle root = independent construction (8, 13, 16)', [8, 13, 16].every(k => M.merkleRoot(M.txList(k)) === indep(M.txList(k))));
  ok('proof for tx5 of 8 uses tx4, (tx6,tx7), (tx0..tx3) as in figure 2', (() => { const p = M.merkleProof(M.txList(8), 5); return p.map(s => s.level + ':' + s.index + s.side).join(',') === '0:4L,1:3R,2:0L'; })());
  ok('binding ch2 proof lengths', B['ch2.n8'] === '3' && B['ch2.p4k'] === '12' && B['ch2.b4k'] === '384' && B['ch2.p1m'] === '20' && B['ch2.b1m'] === '640');
  ok('ch2 headers a year', B['ch2.yr'] === '52,560' && B['ch2.mb'] === M.fmt(52560 * 80 / 1e6, 1));
}

/* ch3: proof of work */
{
  near('P(block within 10 min) = 1 − 1/e', M.pWithin(600, 600), 1 - Math.exp(-1), 1e-12);
  ok('binding ch3.w10/w1/h60', B['ch3.w10'] === '63' && B['ch3.w1'] === '9.5' && B['ch3.h60'] === '0.25');
  ok('binding ch3.n60 = 52,560 e^-6', B['ch3.n60'] === M.fmt(52560 * Math.exp(-6), 0));
  // exponential gaps by simulation: share of gaps over an hour
  { const r = M.rng(4); let over = 0, N = 400000; for (let i = 0; i < N; i++) if (-Math.log(1 - r()) * 600 > 3600) over++; near('simulated share of hour-long gaps', over / N, Math.exp(-6), 0.0004); }
  ok('fork rates', B['ch3.f600'] === '1.7' && B['ch3.f60'] === '15' && B['ch3.f12'] === '57');
  const E2 = M.retargetExpected({ jump: 2 }), E8 = M.retargetExpected({ jump: 8 }), Eq = M.retargetExpected({ jump: 0.125 });
  ok('expected retarget ×2: 300 s, then back to 600', E2[0].mean === 300 && E2[1].mean === 600);
  ok('expected retarget ×8: 75 s, clamped to 300 s, then 600', E8[0].mean === 75 && E8[1].mean === 300 && E8[2].mean === 600);
  ok('expected retarget ×1/8: 4800 s, clamped to 1200 s, then 600', Eq[0].mean === 4800 && Eq[1].mean === 1200 && Eq[2].mean === 600);
  for (const j of [0.25, 0.5, 2, 4, 8]) {
    const R = M.retargetRun({ jump: j }), Ex = M.retargetExpected({ jump: j });
    ok(`seeded run ×${j} stays within 7% of the expectation every period`, R.every((p, k) => Math.abs(p.mean / Ex[k].mean - 1) < 0.07), R.map(p => p.mean.toFixed(0)).join(','));
  }
  const R2 = M.retargetRun({ jump: 2 }), R8 = M.retargetRun({ jump: 8 });
  ok('binding ch3.m1/d1 from the seeded ×2 run', B['ch3.m1'] === M.fmt(R2[0].mean / 60, 1) && B['ch3.d1'] === M.fmt(R2[0].mean * 2016 / 86400, 1));
  ok('ch3.d1 is about half of 14 days', Math.abs(R2[0].mean * 2016 / 86400 - 7) < 0.5);
  ok('binding ch3.x8a/x8b from the seeded ×8 run', B['ch3.x8a'] === M.fmt(R8[0].mean, 0) && B['ch3.x8b'] === M.fmt(R8[1].mean, 0));
  ok('two weeks = 2016 × 10 min', 2016 * 600 === 14 * 86400);
  ok('lab default seed is the binding seed (7)', /let T = 600, seed = 7/.test(fs.readFileSync(path.join(DIR, 'app.js'), 'utf8')));
}

/* ch4: the double-spend race */
{
  // Nakamoto 2008 §11, as printed
  const T1 = [1.0, 0.2045873, 0.0509779, 0.0131722, 0.0034552, 0.0009137, 0.0002428, 0.0000647, 0.0000173, 0.0000046, 0.0000012];
  T1.forEach((v, z) => near(`Nakamoto table q=0.1 z=${z}`, M.nakamoto(0.1, z), v, 5e-8));
  const T3 = { 0: 1, 5: 0.1773523, 10: 0.0416605, 15: 0.0101008, 20: 0.0024804, 25: 0.0006132, 30: 0.0001522, 35: 0.0000379, 40: 0.0000095, 45: 0.0000024, 50: 0.0000006 };
  for (const z in T3) near(`Nakamoto table q=0.3 z=${z}`, M.nakamoto(0.3, +z), T3[z], 5e-8);
  const ZT = { 0.10: 5, 0.15: 8, 0.20: 11, 0.25: 15, 0.30: 24, 0.35: 41, 0.40: 89, 0.45: 340 };
  for (const q in ZT) ok(`Nakamoto P<0.1% table q=${q}`, M.zFor(+q, 0.001) === ZT[q], M.zFor(+q, 0.001));
  // gambler's ruin: closed form vs simulated walk
  { const r = M.rng(8); let win = 0, N = 100000; for (let i = 0; i < N; i++) { let d = 3; while (d > 0 && d < 80) d += r() < 0.3 ? -1 : 1; if (d <= 0) win++; } near('catch-up from 3 behind at q=0.3 = (3/7)^3', win / N, M.catchUp(0.3, 3), 0.004); }
  // exact formula vs direct negative-binomial sum
  const direct = (q, z) => { const p = 1 - q; let s = 0; for (let k = 0; k < 4000; k++) { const nb = M.binom(k + z - 1, k) * Math.pow(p, z) * Math.pow(q, k); if (!isFinite(nb)) break; s += nb * M.catchUp(q, z - k); } return s; };
  for (const q of [0.05, 0.1, 0.2, 0.3, 0.4]) for (const z of [1, 2, 3, 5, 8]) near(`exact = negative-binomial sum (q ${q}, z ${z})`, M.exactRace(q, z), direct(q, z), 1e-9);
  ok('exact P(z=1) = 2q', [0.1, 0.2, 0.3].every(q => Math.abs(M.exactRace(q, 1) - 2 * q) < 1e-12));
  near('Monte Carlo agrees with the exact value (q .1, z 5)', M.raceMC(0.1, 5, 200000, 31), M.exactRace(0.1, 5), 0.0004);
  near('Monte Carlo agrees with the exact value (q .3, z 5)', M.raceMC(0.3, 5, 100000, 32), M.exactRace(0.3, 5), 0.006);
  ok('Monte Carlo is far from Nakamoto at q .3 z 10', Math.abs(M.raceMC(0.3, 10, 100000, 33) - M.nakamoto(0.3, 10)) > 0.015);
  // asymptotically P(z) ∝ (4pq)^z / √z, so the ratio is 4pq·√(z/(z+1))
  for (const q of [0.1, 0.3]) near(`exact ratio P(z+1)/P(z) → 4pq (q ${q}, z 60)`, M.exactRace(q, 61) / M.exactRace(q, 60), 4 * q * (1 - q) * Math.sqrt(60 / 61), 0.002);
  for (const q of [0.05, 0.1, 0.25, 0.4]) for (const z of [1, 3, 6, 10]) near(`stable exact form = printed form (q ${q}, z ${z})`, M.exactRace(q, z), M.exactRacePrinted(q, z), 1e-12);
  // the positive-term Nakamoto sum equals the printed form where the printed one is accurate
  const printed = (q, z) => { const p = 1 - q, lam = z * q / p; let s = 1; for (let k = 0; k <= z; k++) s -= M.poissonPmf(k, lam) * (1 - Math.pow(q / p, z - k)); return s; };
  for (const q of [0.1, 0.3, 0.45]) for (const z of [0, 1, 5, 10]) near(`Nakamoto positive form = printed (q ${q}, z ${z})`, M.nakamoto(q, z), printed(q, z), 1e-12);
  ok('tiny risks stay positive and ordered (q .05, z 0..20)', (() => { let prev = 2; for (let z = 0; z <= 20; z++) { const v = M.exactRace(0.05, z), w = M.nakamoto(0.05, z); if (!(v > 0 && w > 0 && v < prev)) return false; prev = v; } return true; })());
  // large z: no underflow, zFor lands exactly on the 0.1 % crossing for both forms
  for (const q of [0.45, 0.46, 0.47, 0.48, 0.49]) for (const f of [M.nakamoto, M.exactRace]) {
    const z = M.zFor(q, 0.001, f);
    ok(`zFor crossing is exact (q ${q}, ${f.name}, z ${z})`, isFinite(z) && f(q, z) > 0 && f(q, z) < 0.001 && f(q, z - 1) >= 0.001, `${f(q, z)} / ${f(q, z - 1)}`);
  }
  ok('zFor at q ≥ 1/2 is Infinity', M.zFor(0.5, 0.001) === Infinity && M.zFor(0.5, 0.001, M.exactRace) === Infinity);
  ok('q ≥ 1/2: always caught', M.nakamoto(0.5, 30) === 1 && M.exactRace(0.5, 30) === 1);
  ok('bindings ch4', B['ch4.p1'] === '20.5' && B['ch4.p5'] === '0.091' && B['ch4.p6'] === '0.024' && B['ch4.q5'] === '17.7' && B['ch4.q10'] === '4.2'
    && B['ch4.z10'] === '5' && B['ch4.z30'] === '24' && B['ch4.z40'] === '89' && B['ch4.z45'] === '340');
  ok('bindings ch4 exact', B['ch4.e5'] === M.fmt(M.exactRace(0.1, 5) * 100, 2) && B['ch4.ez10'] === '6' && B['ch4.ez30'] === '32');
  near('prose "about twice" the approximation', M.exactRace(0.1, 5) / M.nakamoto(0.1, 5), 2, 0.1);
}

/* ch5: quorums, checked by brute force */
{
  // brute force for small n: is there a way for two conflicting values to each reach q votes with b liars?
  const brute = (nn, q, b) => { const hon = nn - b; for (let g1 = 0; g1 <= hon; g1++) if (g1 + b >= q && hon - g1 + b >= q) return true; return false; };
  for (let nn = 3; nn <= 16; nn++) for (let b = 0; b <= nn; b++) for (const q of [M.majority(nn), M.twoThirds(nn)]) {
    const r = M.bft(nn, q, b);
    ok(`bft n=${nn} q=${q} b=${b}: safe ⇔ no conflicting pair`, r.safe === !brute(nn, q, b));
    ok(`bft n=${nn} q=${q} b=${b}: worst-case split shows the conflict`, r.both === !r.safe);
    ok(`bft n=${nn} q=${q} b=${b}: live ⇔ honest reach q`, r.live === (nn - b >= q));
  }
  for (let nn = 4; nn <= 100; nn++) { const f = M.maxFaulty(nn), q = M.twoThirds(nn); ok(`n=${nn}: two-thirds quorum is safe and live with f = ${f}`, M.bft(nn, q, f).safe && M.bft(nn, q, f).live && 3 * f + 1 <= nn && 3 * (f + 1) + 1 > nn); }
  ok('bindings ch5', B['ch5.maj7'] === '4' && B['ch5.ov7m'] === '1' && B['ch5.q7'] === '5' && B['ch5.ov7'] === '3' && B['ch5.f7'] === '2' && B['ch5.f100'] === '33');
  ok('prose: n=7, majority, one liar breaks safety', !M.bft(7, 4, 1).safe);
  ok('prose: n=7, 2/3, three liars break safety and liveness', !M.bft(7, 5, 3).safe && !M.bft(7, 5, 3).live && M.bft(7, 5, 2).safe && M.bft(7, 5, 2).live);
  ok('figure 5: n=4, q=3 overlap 2', M.bft(4, 3, 1).overlap === 2 && M.bft(4, 3, 1).safe);
}

/* ch6: selfish mining and attack cost */
{
  for (const [a, g] of [[0.2, 0], [0.3, 0], [0.35, 0], [0.4, 0], [0.45, 0], [0.25, 0.5], [0.3, 0.5], [0.3, 1]]) near(`selfish revenue formula = simulation (α ${a}, γ ${g})`, M.selfishSim(a, g, 600000, 41), M.selfishRevenue(a, g), 0.004);
  for (const g of [0, 0.25, 0.5, 0.75]) { const th = M.selfishThreshold(g); near(`R(threshold) = threshold (γ ${g})`, M.selfishRevenue(th, g), th, 1e-9); ok(`below threshold R < α, above R > α (γ ${g})`, M.selfishRevenue(th - 0.02, g) < th - 0.02 && M.selfishRevenue(th + 0.02, g) > th + 0.02); }
  ok('thresholds 1/3 and 1/4 (Eyal–Sirer)', Math.abs(M.selfishThreshold(0) - 1 / 3) < 1e-12 && Math.abs(M.selfishThreshold(0.5) - 0.25) < 1e-12);
  ok('bindings ch6 selfish', B['ch6.th0'] === '33.3' && B['ch6.th5'] === '25.0' && B['ch6.r30'] === '27.3' && B['ch6.r40'] === '48.4' && B['ch6.r30h'] === '32.7');
  // attack time: DP vs Monte Carlo
  const r = M.rng(9);
  const mc = (ratio, z, N) => { const u = ratio / (1 + ratio); let tot = 0; for (let i = 0; i < N; i++) { let h = 0, a = 0, s = 0; while (!(h >= z && a > h)) { if (r() < u) a++; else h++; s++; } tot += s; } return tot / N / (1 + ratio); };
  for (const [s, z] of [[0.6, 6], [0.75, 1], [0.55, 3], [0.9, 10], [0.6, 0]]) { const ra = M.ratioOf(s), dp = M.attackTime(ra, z); near(`attack time DP = Monte Carlo (share ${s}, z ${z})`, mc(ra, z, 60000), dp, dp * 0.02 + 0.02); }
  ok('a strong attacker needs about z honest intervals', Math.abs(M.attackTime(M.ratioOf(0.9), 100) - 100) < 0.5);
  ok('cost is not monotone in share at z = 6 (a cheapest size exists)', M.attackCost(M.ratioOf(0.6), 6) < M.attackCost(M.ratioOf(0.55), 6) && M.attackCost(M.ratioOf(0.6), 6) < M.attackCost(M.ratioOf(0.75), 6));
  ok('cost grows with confirmations', [1, 6, 30, 60, 100].map(z => M.attackCost(M.ratioOf(0.6), z)).every((v, i, a) => !i || v > a[i - 1]));
  ok('bindings ch6 attack', B['ch6.t6'] === M.fmt(M.attackTime(1.5, 6) * 600 / 3600, 1) && B['ch6.c6'] === M.fmt(1.5 * M.attackTime(1.5, 6), 1) && B['ch6.c60'] === M.fmt(1.5 * M.attackTime(1.5, 60), 1));
}

/* ch7: the swap pool */
{
  const A = M.AMM;
  const cp = (x, y, dx) => { const i = dx * (1 - A.fee); return y - x * y / (x + i); };
  near('quote = constant-product output', M.quote(A), cp(1000, 1000, 100), 1e-9);
  const alone = M.runOrder(['U']), sand = M.runOrder(['F', 'U', 'S']), after = M.runOrder(['U', 'F', 'S']), rev = M.runOrder(['F', 'U', 'S'], { tol: 0.02 });
  ok('x·y never falls (fees stay in the pool)', [alone, sand, after, rev].every(r => r.st.x * r.st.y >= 1000 * 1000 - 1e-6));
  ok('tokens are conserved', [alone, sand, after, rev].every(r => Math.abs(r.st.x + r.st.uA + r.st.fA - (1000 + 100 + A.front)) < 1e-9 && Math.abs(r.st.y + r.st.uB + r.st.fB - 1000) < 1e-9));
  const f1 = cp(1000, 1000, 50), u1 = cp(1050, 1000 - f1, 100);
  near('sandwich: U gets the independently computed amount', sand.st.uB, u1, 1e-9);
  ok('sandwich succeeds at 10% tolerance and F gains', sand.log.every(l => l.ok) && sand.fGain > 0);
  ok('at 2% tolerance U reverts, the state is as if U never ran, F pays fees', !rev.log[1].ok && rev.st.uA === 100 && rev.st.uB === 0 && rev.fGain < 0);
  ok('U before F: U gets the quote', Math.abs(after.st.uB - M.quote(A)) < 1e-9 && after.fGain < 0);
  ok('same order ⇒ same state fingerprint; different order ⇒ different', M.runOrder(['F', 'U', 'S']).stateHash === sand.stateHash && sand.stateHash !== after.stateHash);
  ok('bindings ch7', B['ch7.q'] === M.fmt(M.quote(A), 2) && B['ch7.ub'] === M.fmt(u1, 2) && B['ch7.fg'] === M.fmt(sand.fGain, 2) && B['ch7.fl'] === M.fmt(-rev.fGain, 2));
  ok('prose states 50 A for F and 100 A for U', A.front === 50 && A.user === 100 && /F 的 50 个 A/.test(zh));
}

/* page shape, links, aliases, copy */
{
  const page = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json registered (status live)', page.status === 'live');
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('REGISTRY desc.zh = front-matter desc', zh.match(/^desc: (.*)$/m)[1] === reg.desc.zh);
  ok('8 concepts, anchors ch1..ch8', reg.concepts.length === 8 && reg.concepts.every((c, i) => c.anchor === '#ch' + (i + 1)));
  const must = ['hashing', 'a-secret-in-public#ch4', 'bayes-updating', 'how-git-stores-history#ch2', 'how-git-stores-history#ch3', 'how-git-stores-history#ch4',
    'a-secret-in-public#ch5', 'a-secret-in-public#ch6', 'a-secret-in-public#ch7', 'a-secret-in-public#ch8', 'distributed-systems', 'random-walks#ch6',
    'poisson-process', 'random-walks#ch2', 'game-theory', 'prisoners-dilemma', 'scarcity-moves#c5', 'mechanism-design',
    'what-makes-a-stablecoin-stable#ch3', 'what-makes-a-stablecoin-stable#ch1', 'what-makes-a-stablecoin-stable#ch2', 'what-makes-a-stablecoin-stable#ch4',
    'what-makes-a-stablecoin-stable#ch8', 'how-a-computer-boots#ch8', 'how-a-computer-boots#ch10', 'externalities', 'switches-that-compute#ch9'];
  // exact slug#anchor for deep links; a bare slug (page without the anchor in the list) may carry any anchor
  const refs = [...zh.matchAll(/\[\[([^\]|]+)/g)].map(m => m[1]);
  for (const m of must) {
    const hit = m.includes('#') ? refs.includes(m) : refs.some(r => r === m || r.startsWith(m + '#'));
    ok(`must-link present: ${m}`, hit);
  }
  ok('no bare "（第 N 章）" pointing at another page in ch1 git/boot sentences', !/父提交的哈希（第 4 章）|签名链（第 8 章）/.test(zh));
  ok('bayes-updating (probability) is linked', /\[\[bayes-updating/.test(zh));
  const aliases = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en]);
  const sq = s => s.normalize('NFKC').toLowerCase().replace(/[\s\-·'’]/g, '');
  for (const bad of ['稳定币', '比特币是不是货币', '比特币是货币吗', 'git merkle tree', 'git 默克尔树', '结算最终性', 'settlement finality', '数字签名', 'digital signature', '哈希函数', 'hash function', 'quorum', '量子计算对比特币的威胁'])
    ok(`alias not taken: ${bad}`, !aliases.some(a => sq(a) === sq(bad)));
  for (const own of ['区块链', '区块链是什么', '挖矿是在算什么', '工作量证明', '权益证明', '默克尔证明', '双花', '51% 攻击', '智能合约', '拜占庭容错', 'blockchain', 'what is bitcoin mining', 'proof of work', 'proof of stake', 'Merkle proof', 'double spend', '51% attack', 'smart contract', 'Byzantine fault tolerance'])
    ok(`owned alias present: ${own}`, aliases.some(a => sq(a) === sq(own)));
  ok('copy parity zh/en', Object.keys(Z).sort().join('|') === Object.keys(E).sort().join('|'));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  const lit = [...app.matchAll(/\bt\('([a-z0-9]+(?:\.[A-Za-z0-9]+)+)'/g)].map(m => m[1]);
  const missing = [...new Set(lit)].filter(k => !(k in Z));
  ok('every literal key app.js uses exists', missing.length === 0, missing.join(', '));
  ok('no price or forecast words in the essay', !/价格会|会涨|会跌|值得买|值得投资|目标价/.test(zh));
}

console.log(`${n - fails}/${n} model checks passed`);
if (fails) process.exit(1);
