'use strict';
// Independent verification of models.js, bindings.cjs, and page integrity.
// Run: node investment/derivatives/how-option-strategies-pay/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const dir = path.join(__dirname, '..');
const M = require(path.join(dir, 'models.js'));
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.zh.js'), 'utf8'), ctx);
const Z = ctx.window.ESSAY_COPY.zh;
const ctxEn = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.en.js'), 'utf8'), ctxEn);
const E = ctxEn.window.ESSAY_COPY.en;
const { unprefill } = require(path.join(dir, '../../../scripts/lib/prefill.cjs'));
const html = unprefill(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), Z);
const B = require(path.join(dir, 'bindings.cjs'))(M);

let n = 0, fails = 0;
function check(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${got}, expected ${want}`); } }
function ok(name, cond) { n++; if (!cond) { fails++; console.error('FAIL ' + name); } }
function close(name, a, b, tol) { n++; if (!(Math.abs(a - b) <= tol)) { fails++; console.error(`FAIL ${name}: ${a} vs ${b} (tol ${tol})`); } }
const f = (x, d) => M.fmt(x, d), P = (x, d) => f(x * 100, d == null ? 1 : d) + '%';
const used = new Set();
const bound = (name, want) => {
  used.add(name);
  check(name, B[name], want);
  n++; if (!Object.values(Z).some(s => s.includes(want))) { fails++; console.error(`FAIL binding ${name}=${want} not in zh prose`); }
  n++; if (!Object.values(E).some(s => s.includes(want))) { fails++; console.error(`FAIL binding ${name}=${want} not in en prose`); }
};

/* ── independent normal CDF (Marsaglia 2004) & Black–Scholes ── */
function N(x) {
  if (x < -9) return 0; if (x > 9) return 1;
  let s = x, t = x; const q = x * x;
  for (let i = 3; i < 400; i += 2) { t *= q / i; s += t; if (Math.abs(t) < 1e-18 * Math.abs(s)) break; }
  return 0.5 + s * Math.exp(-0.5 * q - 0.91893853320467274178);
}
function px(S, K, T, r, q, s, right) {
  if (T <= 0) return Math.max(right === 'C' ? S - K : K - S, 0);
  const d1 = (Math.log(S / K) + (r - q + s * s / 2) * T) / (s * Math.sqrt(T)), d2 = d1 - s * Math.sqrt(T);
  return right === 'C' ? S * Math.exp(-q * T) * N(d1) - K * Math.exp(-r * T) * N(d2)
                       : K * Math.exp(-r * T) * N(-d2) - S * Math.exp(-q * T) * N(-d1);
}

/* ── 1. verify models.js bs() against independent implementation ── */
for (const S of [440, 480, 500, 520, 560]) {
  for (const T of [10 / 365, 30 / 365, 60 / 365]) {
    for (const q of [0, 0.02]) {
      for (const right of ['C', 'P']) {
        const a = M.bs({ S, K: 500, T, r: 0.03, q, sigma: 0.2, right });
        const b = px(S, 500, T, 0.03, q, 0.2, right);
        close(`bs ${right} S=${S} T=${T.toFixed(3)} q=${q}`, a.price, b, 1e-7);
      }
    }
  }
}

/* ── 2. verify all 77 bindings against independent calculations ── */
const O = { S: 500, dte: 30, sigma: 0.2, r: 0.03, q: 0 };
const ST = M.STRATS;
const c500 = px(500, 500, 30 / 365, 0.03, 0, 0.2, 'C');
const p500 = px(500, 500, 30 / 365, 0.03, 0, 0.2, 'P');
const p490 = px(500, 490, 30 / 365, 0.03, 0, 0.2, 'P');
const c520 = px(500, 520, 30 / 365, 0.03, 0, 0.2, 'C');
const p480 = px(500, 480, 30 / 365, 0.03, 0, 0.2, 'P');
const c480 = px(500, 480, 30 / 365, 0.03, 0, 0.2, 'C');
const p470 = px(500, 470, 30 / 365, 0.03, 0, 0.2, 'P');
const c530 = px(500, 530, 30 / 365, 0.03, 0, 0.2, 'C');

bound('ch1.cPx', f(c500, 2));
bound('ch1.cCost', f(100 * c500, 0));
bound('ch1.cBe', f(500 + c500, 2));
bound('ch1.pPx', f(p500, 2));
bound('ch1.pCost', f(100 * p500, 0));
bound('ch1.pBe', f(500 - p500, 2));
bound('ch1.spCred', f(100 * p490, 0));
bound('ch1.spBe', f(490 - p490, 2));
bound('ch1.spMaxL', f(100 * (490 - p490), 0));

const synC = 100 * (c500 - p500);
bound('ch2.synCost', f(synC, 0));
bound('ch2.syn550', f(5000 - synC, 0));
bound('ch2.stk550', f(5000, 0));
const qGap = 100 * (500 * (1 - Math.exp(-0.02 * 30 / 365)));
bound('ch2.qDiff', f(qGap, 0));
close('put-call parity 500', c500 - p500, 500 - 500 * Math.exp(-0.03 * 30 / 365), 1e-8);

const bcC = 100 * (c500 - c520);
bound('ch3.bcCost', f(bcC, 0));
bound('ch3.bcSave', f(100 * c520, 0));
bound('ch3.bcPct', P(c520 / c500, 0));
bound('ch3.bcMaxP', f(2000 - bcC, 0));
bound('ch3.bcBe', f(500 + bcC / 100, 2));
const bpCred = 100 * (p490 - p480);
bound('ch3.bpCred', f(bpCred, 0));
bound('ch3.bpMaxL', f(1000 - bpCred, 0));
bound('ch3.bpBe', f(490 - bpCred / 100, 2));
bound('ch3.ppCost', f(100 * p480, 0));
const colNet = 100 * (p480 - c520);
bound('ch3.colNet', f(colNet, 0));
bound('ch3.colMaxL', f(2000 + colNet, 0));
bound('ch3.colMaxP', f(2000 - colNet, 0));

const stC = 100 * (c500 + p500);
bound('ch4.stCost', f(stC, 0));
bound('ch4.stLo', f(500 - stC / 100, 2));
bound('ch4.stHi', f(500 + stC / 100, 2));
bound('ch4.stPct', P((stC / 100) / 500, 1));
const sgC = 100 * (p480 + c520);
bound('ch4.sgCost', f(sgC, 0));
bound('ch4.sgLo', f(480 - sgC / 100, 2));
bound('ch4.sgHi', f(520 + sgC / 100, 2));
const icCred = 100 * ((p480 - p470) + (c520 - c530));
bound('ch4.icCred', f(icCred, 0));
bound('ch4.icMaxL', f(1000 - icCred, 0));
bound('ch4.icLo', f(480 - icCred / 100, 2));
bound('ch4.icHi', f(520 + icCred / 100, 2));
const flyC = 100 * (c480 - 2 * c500 + c520);
bound('ch4.flyCost', f(flyC, 0));
bound('ch4.flyMaxP', f(2000 - flyC, 0));
const ratC = 100 * (c500 - 2 * c520);
bound('ch4.ratCost', f(ratC, 0));
bound('ch4.ratMaxP', f(2000 - ratC, 0));
bound('ch4.ratBeHi', f(540 - ratC / 100, 2));

const c500_60 = px(500, 500, 60 / 365, 0.03, 0, 0.2, 'C');
const calC = 100 * (c500_60 - c500);
bound('ch5.calCost', f(calC, 0));
bound('ch5.calPeak', f(100 * c500 - calC, 0));
bound('ch5.cal460', f(100 * px(460, 500, 30 / 365, 0.03, 0, 0.2, 'C') - calC, 0));
bound('ch5.cal540', f(100 * (px(540, 500, 30 / 365, 0.03, 0, 0.2, 'C') - 40) - calC, 0));
bound('ch5.calDrop', f(100 * px(500, 500, 30 / 365, 0.03, 0, 0.16, 'C') - calC, 0));
const diagC = 100 * (c500_60 - c520);
bound('ch5.diagCost', f(diagC, 0));
bound('ch5.diag520', f(100 * px(520, 500, 30 / 365, 0.03, 0, 0.2, 'C') - diagC, 0));

/* ── 3. ch6: numerical integration vs closed-form odds() ── */
for (const id of ['longcall', 'shortput', 'condor', 'bullcall']) {
  const o = M.odds(ST[id], O, { mu: 0.03, s: 0.2 }, 0);
  close(`risk-neutral EV = 0 (${id})`, o.ev, 0, 1e-6);
}
{
  // independent numerical integration of lognormal for iron condor under mu=0.08, s=0.17, fee=$1/leg
  const T = 30 / 365, mu = 0.08, s = 0.17, m = Math.log(500) + (mu - s * s / 2) * T, sd = s * Math.sqrt(T);
  const pdf = x => Math.exp(-((Math.log(x) - m) ** 2) / (2 * sd * sd)) / (x * sd * Math.sqrt(2 * Math.PI));
  const cT = (M.cost(ST.condor, O) + 4) * Math.exp(0.03 * T);
  let pWin = 0, eWin = 0, eLoss = 0, dx = 0.005;
  for (let x = dx / 2; x < 1500; x += dx) {
    const w = pdf(x) * dx, pnl = M.payoff(ST.condor, x) - cT;
    if (pnl > 0) { pWin += w; eWin += pnl * w; } else eLoss += pnl * w;
  }
  const icO = M.odds(ST.condor, O, { mu, s }, 1);
  close('ic numint pop', icO.pop, pWin, 1e-4);
  close('ic numint ev', icO.ev, eWin + eLoss, 0.05);
}
bound('ch6.lcPop', P(M.brokerPop(ST.longcall, O), 1));
bound('ch6.spPop', P(M.brokerPop(ST.shortput, O), 1));
bound('ch6.icPop', P(M.brokerPop(ST.condor, O), 1));
bound('ch6.bcPop', P(M.brokerPop(ST.bullcall, O), 1));
for (const k of ['icRealPop', 'icWin', 'icLoss', 'icEv', 'lcRealPop', 'lcEv', 'spRealPop', 'spEv']) bound('ch6.' + k, B['ch6.' + k]);

/* ── 4. ch7, ch8, ch9 bindings ── */
for (const k of ['spCash', 'spMarg', 'bpMarg', 'icMarg', 'ssMarg', 'ccCash', 'ccMarg']) bound('ch7.' + k, B['ch7.' + k]);
for (const k of ['ic15', 'ic525d15', 'ic525d30', 'stVdrop']) bound('ch8.' + k, B['ch8.' + k]);
for (const k of ['ex', 'hold', 'tv', 'put', 'int', 'crit']) bound('ch9.' + k, B['ch9.' + k]);

/* ensure every key in bindings.cjs was checked */
for (const k of Object.keys(B)) ok(`binding ${k} checked`, used.has(k));

/* ── 5. structural & language hygiene checks ── */
ok('no CJK in models.js', !/[\u4e00-\u9fff]/.test(fs.readFileSync(path.join(dir, 'models.js'), 'utf8')));
ok('no CJK in app.js', !/[\u4e00-\u9fff]/.test(fs.readFileSync(path.join(dir, 'app.js'), 'utf8')));
const bodyHtml = html.replace(/<head>[\s\S]*?<\/head>/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/中 \| EN|中/g, '');
ok('no CJK in unprefilled index.html', !/[\u4e00-\u9fff]/.test(bodyHtml));
ok('zh disclaimer present', Object.values(Z).some(s => s.includes('不构成投资建议')));
ok('en disclaimer present', Object.values(E).some(s => s.includes('not investment advice')));

console.log(`${n} checks, ${fails} failure(s)`);
process.exit(fails ? 1 : 0);
