'use strict';
// Pins the page's models against published figures, simulation or a second calculation; the prose numbers ({=…} bindings)
// against literals; and the result sentences over the whole range of every control.
// Also: copy parity, no CJK in English, diagrams to scale, registry anchors, aliases and links.
// Run: node society/cooperation/when-crowds-are-wise/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js')), B = require(path.join(DIR, 'bindings.cjs'))(M);
const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const load = l => { const ctx = { window: {} }; vm.runInNewContext(read(`copy.${l}.js`), ctx); return ctx.window.ESSAY_COPY[l]; };
const Z = load('zh'), E = load('en'), PJ = JSON.parse(read('page.json')), ZMD = read('content.zh.md'), EMD = read('content.en.md');
let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info != null ? ': ' + info : ''}`); } };
const near = (name, got, want, tol) => ok(name, Math.abs(got - want) <= tol, `got ${got}, expected ${want} ± ${tol}`);
const eq = (key, want) => ok(key, B[key] === want, `${B[key]}, expected ${want}`);
const avg = a => a.reduce((x, y) => x + y, 0) / a.length;

/* ch1: Galton 1907, Wallis 2014 */
{
  const G = M.GALTON;
  ok('printed: 1207 − 1198 = 9', G.printed.median === 1207 && G.printed.weight === 1198 && G.printed.median - G.printed.weight === G.printed.miss);
  ok('papers: 1208 − 1197 = 11', G.cardsSay.median - G.cardsSay.weight === 11 && G.cardsSay.median === 1208);
  ok('10 cwt 2 qr 21 lb is the weight in the papers', M.lb(10, 2, 21) === G.cardsSay.weight); eq('ch1.lb', '1,197');
  ok('the middle of 787 cards is the 394th', (G.cards + 1) / 2 === G.cardsSay.rank); ok('19 centiles, rising', G.centiles.length === 19 && G.centiles.every((v, i) => !i || v > G.centiles[i - 1]));
  ok('quartiles and middle are the printed centiles', G.centiles[4] === G.q1 && G.centiles[14] === G.q3 && G.centiles[9] === 1207);
  near('Hooker 1907: mean of the ten centiles 5, 15, … 95', avg(G.centiles.filter((_, i) => i % 2 === 0)), 1196, 0.5); eq('ch3.m19', '1,197.2');
}

/* ch2: the identity */
{
  const w = M.split([80, 90, 130], 100); near('brief example, crowd', w.crowd, 0, 1e-9); near('brief example, each', w.each, 466.667, 0.001); near('brief example, spread', w.spread, 466.667, 0.001);
  const a = M.split(M.EXAMPLE.wide, 100), b = M.split(M.EXAMPLE.tight, 100); ok('figure 3 averages', a.avg === 110 && b.avg === 110 && a.crowd === 100 && b.crowd === 100); near('566.7', a.each, 566.667, 0.001); near('102.7', b.each, 102.667, 0.001);
  const c = [100, 100, 100, 200], s4 = M.split(c, 100); ok('the average can lose to most people: 125, three of four closer', s4.avg === 125 && c.filter(x => Math.abs(x - 100) < 25).length === 3 && s4.crowd < s4.each);
  const r = M.rng(3); let worst = 0; for (let i = 0; i < 5000; i++) { const g = Array.from({ length: 1 + Math.floor(r() * 40) }, () => r() * 900), T = r() * 900, s = M.split(g, T); worst = Math.max(worst, Math.abs(s.crowd - (s.each - s.spread))); } ok('identity on 5,000 random groups', worst < 1e-6, worst);
  let sum = true, member = true, off = true, closer = true, tie = true;
  for (let j = 0; j < M.JARS.length; j++) for (let k = 2; k <= 200; k += 3) { for (let g = 10; g <= 500; g += 7) {
    const v = M.beans(j, k, g), t = v.truth, s = v.shown; if (Math.abs(s.each - s.spread - s.crowd) > 1e-6) sum = false; if (v.raw.each < v.raw.crowd - 1e-9) member = false; if (v.all.some(x => x < 5 || x > M.CROWD.max)) off = false;
    if (v.closer !== v.all.filter(x => Math.abs(x - t) < v.miss - 1e-9).length || (v.mine < v.miss - 1e-9 && v.closer < 1)) closer = false; if (Math.abs(s.spread - v.raw.spread) > 0.11) tie = false; } }
  ok('ch2 the three numbers on the page add up at every setting', sum); ok('ch2 the average never loses to the typical member', member); ok('ch2 guesses stay on the line', off); ok('ch2 count of better guessers', closer); ok('ch2 shown spread is the real spread', tie);
  const g = M.others(0, 200).map(x => Math.log(x / M.JARS[0])); near('ch2 typical guess about 5% low', avg(g), Math.log(0.95), 0.08); near('e^±0.38', Math.exp(0.38), 1.46, 0.005); near('e^−0.38', Math.exp(-0.38), 0.68, 0.005);
}

/* ch3 */
{
  let stay = true, sorted = true; for (const o of ['few', 'many']) for (let k = 0; k <= 25; k++) {
    const v = M.cards(k, o), s = v.all.slice().sort((a, b) => a - b), m = s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2] + s[s.length / 2 - 1]) / 2; if (m !== v.median) sorted = false;
    const cut = Math.floor(s.length / 5), tr = avg(s.slice(cut, s.length - cut)); if (Math.abs(tr - v.trim) > 1e-9) sorted = false;
    const inside = q => q >= 1074 && q <= 1293; if (inside(v.median) !== (k < 19)) stay = false; if (M.trimLeaks(k) !== (k >= 5) || (k < 5 ? !inside(v.trim) : Math.abs(v.trim - 1197) < 80)) stay = false;
  }
  ok('ch3 median and trimmed mean by a second count', sorted); ok('ch3 median among real cards until half are wrong; trimmed until its fifth runs out', stay);
  const inn = q => q >= 1074 && q <= 1293, stays = []; for (const o of ['few', 'many']) for (let k = 1; k <= 4; k++) if (inn(M.cards(k, o).mean)) stays.push(o + k); ok('ch3 only one or two short cards leave the mean among the real ones, low down', stays.join() === 'few1,few2' && M.cards(1, 'few').mean < 1148.5 && M.cards(2, 'few').mean < 1109, stays.join());
  const z = M.cards(0, 'many'); ok('ch3 with no mistakes the mean is closest and trimming is worse', Math.abs(z.mean - 1197) < Math.abs(z.trim - 1197) && Math.abs(z.trim - 1197) < Math.abs(z.median - 1197));
}

/* ch4, ch6 */
{
  const g = M.gauss(M.rng(8)); for (const [k, r, b] of [[10, 0, 0], [10, 0.1, 0], [50, 0.3, 8]]) { let s = 0; for (let i = 0; i < 40000; i++) { const c = Math.sqrt(r) * g(); let e = 0; for (let j = 0; j < k; j++) e += b + 20 * (c + Math.sqrt(1 - r) * g()); s += (e / k) ** 2; } near(`ch4 simulated crowd ${k}, ${r}, ${b}`, M.shared(k, r, b).miss, Math.sqrt(s / 40000), 0.12); }
  let cap = true; for (let k = 1; k <= 500; k++) for (let r = 5; r <= 60; r += 5) { const v = M.shared(k, r / 100, 0); if (v.worth > v.cap + 1e-9 || Math.abs(20 / Math.sqrt(v.worth) - v.sd) > 1e-9 || v.miss < v.floor - 1e-9) cap = false; } ok('ch4 a crowd is never worth more than 1 ÷ likeness', cap);
  eq('ch4.w100', '9.2'); eq('ch4.cap', '10'); eq('ch6.half', '25'); eq('ch6.five', '10.6'); eq('ch6.hund', '6.6');
  ok('ch6 at 25% likeness an endless crowd equals the expert with half the error', Math.abs(M.shared(1, 0.25, 0).floor - 10) < 1e-9); near('centre dots', avg(M.Q), 0, 1e-9); near('dots have the right spread', Math.sqrt(avg(M.Q.map(x => x * x))), 1, 0.02);
}

/* ch5 */
{
  const deg = k => M.NETS[k].map(x => x.length); ok('ch5 degrees', deg('ring').every(d => d === 2) && deg('web').every(d => d === 4) && deg('star')[0] === 23 && deg('star').slice(1).every(d => d === 1)); ok('ch5 links go both ways', ['ring', 'web', 'star'].every(k => M.NETS[k].every((a, i) => a.every(j => M.NETS[k][j].includes(i)))));
  near('ch5 the other 23 are 6 too high', avg(M.FIRST), 106, 1e-9);
  // the limit by a second method: weight of a person = links ÷ (share not kept), normalised
  let lim = true, flat = true, word = true, better = true, away = 0; for (const k of ['ring', 'web', 'star']) for (const h of ['same', 'near']) for (let p = 40; p <= 160; p += 5) {
    const v0 = M.talk(k, h, p, 0), w = M.holds(v0.start, h), q = w.map((x, i) => M.NETS[k][i].length / (1 - x)), T = q.reduce((a, b) => a + b, 0), want = q.reduce((a, b, i) => a + b * v0.start[i], 0) / T; if (Math.abs(M.talk(k, h, p, 4000).avg - want) > 0.01) lim = false;
    for (let t = 1; t <= 40; t++) { const v = M.talk(k, h, p, t), s = M.talkSays(k, h, p, t), closer = Math.abs(v.avg - 100) < Math.abs(v.avg0 - 100); if (h === 'same' && k !== 'star' && s !== 'flat') flat = false; if (s === 'flat' && !(v.miss < v.miss0 && v.sd < v.sd0)) better = false; if ((s === 'toward' || s === 'starToward') && !closer || s === 'starAway' && closer) word = false; if (s === 'toward' && h !== 'near') word = false; if (k !== 'star' && s !== 'flat' && !closer) away++; }
  }
  ok('ch5 the long run by the weights formula', lim); ok('ch5 among equals who give way alike the average stays put', flat); ok('ch5 "flat" is said only when people improved', better); ok('ch5 toward and away are right at every setting', word); ok('ch5 without a centre the average never moves away', away === 0, away);
  for (const n of [9, 24]) { let row = Array(n).fill(1 / n); for (let t = 0; t < 400; t++) row = row.map((v, j) => 0.5 * v + (j ? 0.5 * row[0] / (n - 1) : 0.5 * (row.reduce((a, b) => a + b, 0) - row[0]))); near(`ch5 centre's weight traced back, ${n} people`, row[0], 0.5, 1e-9); }
  const q = M.talk('star', 'same', 160, 4000).avg; near('ch5 a centre ends with half the weight', q, (160 + avg(M.FIRST)) / 2, 0.01);
  near('ch5 the shares kept average one half', avg(M.holds(M.talk('ring', 'near', 160, 0).start, 'near')), 0.5, 1e-9);
}

/* ch7: Prelec, Seung and McCoy 2017 */
{
  const p = M.popular(7 / 12, 20 / 21, 2 / 3, false); near('yes voter predicts 6/7', p.gy, 6 / 7, 1e-12); near('no voter predicts 5/7', p.gn, 5 / 7, 1e-12); near('average prediction 17/21', p.predicted, 17 / 21, 1e-12); ok('Philadelphia: majority yes, surprise no', p.majority === 'yes' && p.surprise === 'no'); near('belief 2/3', p.postY, 2 / 3, 1e-12); near('belief 5/6', 1 - p.postN, 5 / 6, 1e-12);
  const c = M.popular(1 / 3, 2 / 3, 1 / 6, true); near('Columbia predicts 5/12', c.predicted, 5 / 12, 1e-12); ok('Columbia: both yes', c.majority === 'yes' && c.surprise === 'yes');
  let right = true, said = true; for (const y of [true, false]) for (let q = 20; q <= 80; q++) for (let a = 10; a <= 95; a++) for (let b = 5; b <= a - 5; b++) { const v = M.popular(q / 100, a / 100, b / 100, y), s = M.popularSays(v, y), T = y ? 'yes' : 'no'; if (v.split && v.surprise !== T) right = false; if (s === 'save' && v.majority === T || s === 'both' && v.majority !== T || s === 'same' && v.split) said = false; }
  ok('ch7 whenever votes differ the surprising answer is the true one', right); ok('ch7 sentences', said);
  // the average prediction by drawing people one at a time
  const r = M.rng(12), a = 0.95, b = 0.67, pr = 0.58; let votes = 0, pred = 0; const N = 200000; for (let i = 0; i < N; i++) { const yes = r() < b, post = yes ? pr * a / (pr * a + (1 - pr) * b) : pr * (1 - a) / (pr * (1 - a) + (1 - pr) * (1 - b)); votes += post > 0.5; pred += post * a + (1 - post) * b; } const v = M.popular(pr, a, b, false); near('ch7 votes drawn', v.actual, votes / N, 0.004); near('ch7 predictions drawn', v.predicted, pred / N, 0.002);
}

/* ch8 */
eq('ch8.rep', '16'); eq('ch8.mkt', '71'); eq('ch8.sur', '58');

/* diagrams to scale */
{
  const dots = [...read('figures/dg-ox.html').matchAll(/<circle cx="([0-9.]+)" cy="([0-9.]+)"/g)].map(m => [1060 + (m[1] - 46) / 302 * 250, (226 - m[2]) / 1.76]); ok('dg-ox dots', dots.length === 19 && dots.every(([x, y], i) => Math.abs(x - M.GALTON.centiles[i]) < 0.1 && Math.abs(y - 5 - 5 * i) < 0.05));
  const w = f => [...read(`figures/dg-${f}.html`).matchAll(/<rect[^>]*? width="([0-9.]+)"/g)].map(m => Number(m[1]) / 280).filter((_, i) => i % 2); const same = (f, want) => { const g = w(f); ok('dg-' + f + ' bars', g.length === want.length && want.every((v, i) => Math.abs(v - g[i]) < 0.002), g.join()); };
  same('expert', [1, 0.529, 0.330, 0.316, 0.5]); same('surp', [0.952, 0.667, 0.810, 0.667]); same('market', [0.707, 0.575, 0.5]);
}

/* copy, keys, registry, aliases, links */
{
  const ke = Object.keys(E).sort(), cjk = /[㐀-鿿＀-￯]/;
  ok('copy keys zh = en', Object.keys(Z).sort().join() === ke.join()); ok('no CJK in English copy', !ke.some(k => cjk.test(E[k])), ke.filter(k => cjk.test(E[k])).slice(0, 5).join());
  const ph = s => [...s.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().filter((v, i, a) => v !== a[i - 1]).join(); ok('same placeholders in both languages', ke.every(k => ph(Z[k]) === ph(E[k])), ke.filter(k => ph(Z[k]) !== ph(E[k])).join());
  const app = read('app.js'); ok('no Chinese in app.js or models.js', !cjk.test(app) && !cjk.test(read('models.js')));
  ok('the guess is not sent or stored', !/fetch\(|XMLHttpRequest|sendBeacon|sessionStorage|gtag|dataLayer/.test(app) && (app.match(/localStorage/g) || []).length === 2 && !/<input[^>]*type="(text|number)"/.test(read('index.html')));
  const missing = [...new Set([...app.matchAll(/'((?:ch\d+|u)\.[a-z0-9.]+)'/gi)].map(m => m[1]))].filter(k => !k.endsWith('.') && Z[k] == null); ok('every literal key app.js uses exists', !missing.length, missing.join());
  for (const [pre, keys] of Object.entries(PJ.dynamicKeys)) for (const k of keys) ok(`dynamic key ${pre}.${k}`, Z[pre + '.' + k] != null);
  const reg = JSON.parse(read('REGISTRY.json')), idx = read('index.html'), SR = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  ok('every registry anchor is a chapter', reg.concepts.every(c => idx.includes(`id="${c.anchor.slice(1)}"`))); ok('at most six concepts plus the frontier', reg.concepts.length <= 7 && reg.concepts.some(c => c.anchor === '#ch10'));
  const all = reg.concepts.flatMap(c => [...c.aliases.zh, ...c.aliases.en].map(a => a.toLowerCase())); ok('no duplicate alias', new Set(all).size === all.length);
  const clash = []; for (const [id, c] of Object.entries(SR.concepts)) if (!reg.concepts.some(x => x.id === id)) for (const a of [...((c.aliases || {}).zh || []), ...((c.aliases || {}).en || [])]) if (all.includes(a.toLowerCase())) clash.push(a + '←' + id); ok('no alias collides with a live concept', !clash.length, clash.join());
  const live = s => SR.pages[s] || Object.values(SR.pages).some(p => p.slug === s);
  for (const [l, T] of [['zh', ZMD], ['en', EMD]]) {
    const s = [...new Set([...T.matchAll(/\[\[([a-z0-9-]+)(?:#[^|\]]*)?\|/g)].map(m => m[1]))]; ok(`every page link is live (${l})`, s.every(live), s.filter(x => !live(x)).join());
    const held = ['how-cancer-starts', 'why-teeth-decay', 'what-blood-pressure-means', 'why-food-goes-bad', 'how-kidneys-clean-blood', 'how-digestion-works']; ok(`no link to a held page (${l})`, !held.some(h => T.includes(h)));
  }
  ok('same links in both languages', [ZMD, EMD].map(T => [...T.matchAll(/\[\[([^|\]]+)\|/g)].map(m => m[1]).sort().join()).reduce((a, b) => a === b));
  ok('related pages are live', reg.concepts.flatMap(c => c.relatedPages).every(live), reg.concepts.flatMap(c => c.relatedPages).filter(s => !live(s)).join());
  ok('English description about 150 characters', reg.desc.en.length >= 130 && reg.desc.en.length <= 165, reg.desc.en.length);
}
console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
