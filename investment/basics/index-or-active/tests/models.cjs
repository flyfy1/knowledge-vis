'use strict';
// Independent model verification & prose-binding check for investment/basics/index-or-active.
// Run: node investment/basics/index-or-active/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const dir = path.join(__dirname, '..');
const M = require(path.join(dir, 'models.js'));
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(dir, 'copy.zh.js'), 'utf8'), ctx);
const Z = ctx.window.ESSAY_COPY.zh;
const { unprefill } = require(path.join(dir, '../../../scripts/lib/prefill.cjs'));
const html = unprefill(fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), Z);
const B = require(path.join(dir, 'bindings.cjs'))(M);

let n = 0, fails = 0;
function check(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${got}, expected ${want}`); } }
function ok(name, cond) { n++; if (!cond) { fails++; console.error('FAIL ' + name); } }
function close(name, a, b, tol) { n++; if (!(Math.abs(a - b) <= tol)) { fails++; console.error(`FAIL ${name}: ${a} vs ${b} (tol ${tol})`); } }

const f = (x, d) => M.fmt(x, d), P = (x, d) => f(x, d == null ? 1 : d) + '%';
const signed = (x, d) => (x > 0 ? '+' : '') + f(x, d == null ? 2 : d) + '%';
const used = new Set();
const bound = (name, want) => {
  used.add(name);
  check(name, B[name], want);
  n++;
  if (!Object.values(Z).some(s => s.includes(want))) {
    fails++; console.error(`FAIL binding ${name}=${want} not found in prose`);
  }
};

/* ── Independent normal CDF (Marsaglia 2004) ── */
function N(x) {
  if (x < -9) return 0; if (x > 9) return 1;
  let s = x, t = x; const q = x * x;
  for (let i = 3; i < 400; i += 2) { t *= q / i; s += t; if (Math.abs(t) < 1e-18 * Math.abs(s)) break; }
  return 0.5 + s * Math.exp(-0.5 * q - 0.91893853320467274178);
}

/* ── 1. Cross-check shared FACTS with what-a-stock-is-worth ── */
const stockModels = require(path.join(dir, '../what-a-stock-is-worth/models.js'));
if (stockModels.FACTS && stockModels.FACTS.spiva) {
  check('SPIVA large-cap matches sibling', M.FACTS.spiva.large.join(','), stockModels.FACTS.spiva.large.join(','));
  check('SPIVA surv20 matches sibling', M.FACTS.spiva.surv20, stockModels.FACTS.spiva.surv20);
  check('Top10 weight matches sibling', M.FACTS.top10.w25, stockModels.FACTS.top10.w25);
}

/* ── 2. Ch2 & Ch9: Sharpe arithmetic ── */
{
  const gProUS = -(50 * (-0.1) + 10 * (-1.5)) / 40;
  const nProUS = gProUS - 1, nPUS = -0.15, nActUS = (40 * nProUS + 10 * (-2.0)) / 50;
  bound('ch2.p', '50%'); bound('ch2.pro', '40%'); bound('ch2.ret', '10%');
  bound('ch2.gPro', signed(gProUS, 2)); bound('ch2.nPro', signed(nProUS, 2));
  bound('ch2.nP', signed(nPUS, 2)); bound('ch2.nAct', signed(nActUS, 2));
  close('Sharpe sum zero US', M.sharpe(M.SHARPE_DEFAULT).sum, 0, 1e-12);

  const gProAS = -(30 * (-0.1) + 45 * (-2)) / 25;
  const nProAS = gProAS - 1.5, nPAS = -0.30, nActAS = (25 * nProAS + 45 * (-3.0)) / 70;
  bound('ch9.gPro', signed(gProAS, 2)); bound('ch9.nPro', signed(nProAS, 2));
  bound('ch9.nP', signed(nPAS, 2)); bound('ch9.nAct', signed(nActAS, 2));
  close('Sharpe sum zero A-share', M.sharpe(M.SHARPE_ASHARE).sum, 0, 1e-12);
}

/* ── 3. Ch3: SPIVA & fee drag ── */
{
  bound('ch3.sp1', '78.78%'); bound('ch3.sp5', '88.96%');
  bound('ch3.sp10', '85.59%'); bound('ch3.sp20', '92.89%');
  bound('ch3.surv', '34.61%'); bound('ch3.n20', '760');
  bound('ch3.sp500', '11.00%'); bound('ch3.ew', '8.86%');

  const w0 = Math.pow(1.07, 30), w1 = Math.pow(1.06, 30);
  const lost = (1 - w1 / w0) * 100, gainLost = (w0 - w1) / (w0 - 1) * 100;
  let qy = null; for (let t = 1; t <= 80; t++) if (1 - Math.pow(1.06 / 1.07, t) >= 0.25) { qy = t; break; }
  bound('ch3.w0', f(w0, 2)); bound('ch3.w1', f(w1, 2));
  bound('ch3.lost', P(lost, 1)); bound('ch3.gainLost', P(gainLost, 1)); bound('ch3.qyear', f(qy, 0));
}

/* ── 4. Ch4: Skewness & Bessembinder ── */
{
  const s = 0.40, T = 20, m = Math.log(1.10) - s * s / 2, sL = s * Math.sqrt(T);
  const medAnn = (Math.exp(m) - 1) * 100;
  const below = N((T * Math.log(1.03) - m * T) / sL) * 100;
  const sp10 = M.skewPortfolios(M.SKEW_DEFAULT, 4000, 7);
  bound('ch4.idx', '10.0%'); bound('ch4.med', P(medAnn, 1));
  bound('ch4.below', P(below, 1)); bound('ch4.net4', P(M.skew(M.SKEW_DEFAULT).netTop4, 1));
  bound('ch4.under10', P(sp10.under, 1)); bound('ch4.med10', P(sp10.med, 1));
  bound('ch4.besBelow', P(4 / 7 * 100, 1)); bound('ch4.besTop', '4%');
}

/* ── 5. Ch5: 1000 coin-flipping managers ── */
{
  const pBeat = N(-1 / 5) * 100, st5ex = 1000 * Math.pow(N(-1 / 5), 5);
  bound('ch5.pBeat', P(pBeat, 1)); bound('ch5.st5ex', f(st5ex, 1));
  const mk = M.monkeys(M.MONKEY_DEFAULT), mkS = M.monkeys({ ...M.MONKEY_DEFAULT, close: true });
  bound('ch5.st5', f(mk.streak5, 0)); bound('ch5.rep', P(mk.rep, 1)); bound('ch5.stay', f(mk.stay, 0));
  bound('ch5.trailAll', P(mk.trailAll, 1)); bound('ch5.meanAll', signed(mk.meanAll, 2));
  bound('ch5.alive', P(mkS.alive, 1)); bound('ch5.trailAlive', P(mkS.trailAlive, 1));
  bound('ch5.meanAlive', signed(mkS.meanAlive, 2));
  ok('survivors inflate mean', mkS.meanAlive > mk.meanAll);
}

/* ── 6. Ch6: t-stat & luck vs skill ── */
{
  const need = Math.pow(2 * 6 / 2, 2), t20 = 2 * Math.sqrt(20) / 6;
  const pow = N(t20 - 2) * 100, fp = N(-2) * 100;
  const lucky = (0.98 * fp) / (0.98 * fp + 0.02 * pow) * 100;
  bound('ch6.need', f(need, 0)); bound('ch6.t20', f(t20, 2));
  bound('ch6.pow', P(pow, 1)); bound('ch6.fp', P(fp, 1)); bound('ch6.lucky', P(lucky, 1));
}

/* ── 7. Ch7 & Ch10 ── */
{
  bound('ch7.band', '15'); bound('ch7.lo', '99.85'); bound('ch7.hi', '100.15');
  bound('ch7.mkt', '100.25'); bound('ch7.excess', '10');
  bound('ch10.top10', '40.7%'); bound('ch10.peak2000', '27%');
}

/* ── 8. Every binding accounted for, no CJK in models.js/app.js/unprefilled index.html ── */
for (const k of Object.keys(B)) ok('binding used: ' + k, used.has(k));
for (const fn of ['models.js', 'app.js']) {
  const txt = fs.readFileSync(path.join(dir, fn), 'utf8');
  ok(`no CJK in ${fn}`, !/[\u4e00-\u9fff]/.test(txt));
}
const stripped = html.replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta[^>]*>/g, '').replace(/<details class="page-provenance"[\s\S]*?<\/details>/, '').replace(/<button[^>]*>中<\/button>/g, '');
ok('no leftover CJK in unprefilled index.html', !/[\u4e00-\u9fff]/.test(stripped));
ok('disclaimer present in zh', Z['hero.note'] && Z['hero.note'].includes('不构成投资建议'));
ok('all 11 chapters in zh', [1,2,3,4,5,6,7,8,9,10,11].every(i => Z[`ch${i}.title`]));

console.log(`${n} checks, ${fails} failure(s)`);
process.exit(fails ? 1 : 0);
