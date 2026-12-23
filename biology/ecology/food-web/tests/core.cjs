'use strict';
// Food-web core checks. Author: Claude Code (claude-opus-5-5), 2026-11-09. Moved here with the page on 2026-12-23 (claude-opus-5-6).
// Pins every numeric claim the page makes; run with `node tests/core.cjs`.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const dir = path.resolve(__dirname, '..');
const M = require(path.join(dir, 'model.js'));
const STRINGS = require(path.join(dir, 'i18n.js')).STR;
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b}`);
let checks = 0; const ok = (c, m) => { assert.ok(c, m); checks++; };
const Z = STRINGS.zh, E = STRINGS.en;

// ---- step 0: the web and its chains ----
const chains = M.chains();
ok(chains.length === 10, '10 food chains');
ok(chains.every(c => M.byId(c[0]).producer && M.eatersOf(c[c.length - 1]).length === 0), 'chains run producer → top');
ok(chains.every(c => c.slice(1).every((id, i) => M.foodsOf(id).includes(c[i]))), 'each link is a real feeding link');
const covered = new Set(chains.flatMap(c => c.slice(1).map((id, i) => c[i] + '>' + id)));
ok(covered.size === M.edges().length && M.edges().length === 13, 'chains cover all 13 arrows');
ok(Math.min(...chains.map(c => c.length)) === 4 && Math.max(...chains.map(c => c.length)) === 6, 'chain lengths 4..6');
ok(M.eatersOf('heron').length === 0, 'nothing eats herons (s0hint)');
ok(M.SPECIES.filter(s => s.producer).length === 2 && M.SPECIES.length === 9, '2 producers, 7 consumers (tagline)');
ok(Z.tagline.includes('9 种') && E.tagline.includes('9 kinds'), 'tagline count');
ok(chains.filter(c => c.includes('algae')).length === 8, 'algae in 8 chains');
// quiz: frogs have two foods, so they do not starve when the snails go
ok(M.foodsOf('frog').join() === 'larva,snail' && !M.starved(['snail']).includes('frog'), 'quiz: nymphs are left for the frogs');

// ---- step 1: trophic levels ----
ok(M.levels('zoo').distinct.join() === '2', 'zooplankton always level 2 (s1hint)');
ok(M.levels('heron').distinct.join() === '4,5,6', 'herons on levels 4, 5, 6');
ok(M.levels('heron').chains.length === 10, 'herons in all 10 chains');
ok(M.levels('frog').distinct.length > 1 && M.levels('pike').distinct.length > 1, 'frogs and pike multi-level');
ok(M.foodsOf('heron').includes('fish') && M.foodsOf('pike').includes('fish') && M.foodsOf('heron').includes('pike'), 's1e: herons eat small fish and pike that eat small fish');
for (const id of M.IDS) { const l = M.levels(id); ok(l.chains.length <= 10, 'at most 10 rows for ' + id); }

// ---- step 2: energy ----
ok(M.longestChain().join() === 'algae,zoo,larva,fish,pike,heron', 'longest chain as named in s2e');
near(M.energyAt(0.1, 6), 0.1, 1e-12, '10%: level 6 gets 0.1 kJ');
near(M.algaePerTop(0.1, 6), 100000, 1e-6, '10%: 100 000 kJ algae per kJ heron');
near(M.energyAt(0.05, 6), 0.003125, 1e-12, '5%: level 6');
near(M.energyAt(0.2, 6), 3.2, 1e-12, '20%: level 6');
for (let e = 5; e <= 20; e++) for (let k = 2; k <= 6; k++) near(M.energyAt(e / 100, k) / M.energyAt(e / 100, k - 1), e / 100, 1e-12, 'same ratio each level');
// at 20%, levels ≥ 4 are < 1% of the plain-scale axis (s2hint: they hug the floor)
ok(M.energyAt(0.2, 4) / (M.E1 * 1.18) < 0.01, 'level 4 bar hugs the floor at 20%');

// ---- step 3: biomagnification ----
near(M.toxFactor(0.9, 0.1), 9, 1e-12, 'default factor 9');
near(M.toxAt(0.9, 0.1, 5), 0.002 * 6561, 1e-12, 'heron 13.1 mg/kg');
ok(M.toxAt(0.9, 0.1, 5) > M.LIMIT && M.toxAt(0.9, 0.1, 3) < M.LIMIT && M.toxAt(0.9, 0.1, 4) > M.LIMIT, 'default: pike and herons over the line');
near(M.toxFactor(0.1, 0.1), 1, 1e-12, 's3hint: retention = efficiency → equal bars');
ok(M.toxFactor(0.05, 0.1) < 1, 'below efficiency → thins out');
ok(M.toxFactor(0.9, 0.05) > M.toxFactor(0.9, 0.1), 'lower efficiency → faster build-up');
// ratio of 1/eff kg food per kg body (s3e: 10 kg at 10%)
near(1 / 0.1, 10, 1e-12, '10 kg food per kg body at 10%');

// ---- step 4: trophic cascade ----
const base = M.equilibrium(4);
ok(base.every(v => v > 0), 'intact chain has all four');
const sims = {};
for (const cut of [-1, 1, 2, 3]) {
  const s = M.simulate(cut), last = s.samples[s.samples.length - 1].pct, pred = M.predicted(cut);
  pred.forEach((v, i) => near(last[i], v, 0.5, `sim end vs prediction cut ${cut} species ${i}`));
  sims[cut] = last; checks++;
  ok(s.samples.every(q => q.pct.every(v => v >= 0 && isFinite(v))), 'no negative numbers');
  // before the cut everything sits at 100%
  ok(s.samples.filter(q => q.t < M.SIM.T_CUT).every(q => q.pct.every(v => Math.abs(v - 100) < 1e-9)), 'flat before the cut');
}
// no fishing: equilibrium holds
sims[-1].forEach(v => near(v, 100, 1e-6, 'no fishing stays at 100%'));
// pike out: fish up, zoo down, algae up (×4), water greener
near(M.predicted(3)[0], 400, 1e-6, 'algae ×4'); near(M.predicted(3)[1], 25, 1e-6, 'zoo 25%'); near(M.predicted(3)[2], 700, 1e-6, 'fish 700%');
ok(M.predicted(3)[0] > 110, 'water greener');
// small fish out: zoo up, algae down, pike gone
ok(M.predicted(2)[1] > 102 && M.predicted(2)[0] < 90 && M.predicted(2)[3] === 0, 's4hint: zoo up, algae down, pike gone');
// zooplankton out: algae up to K
near(M.predicted(1)[0], 100 * M.LV.K / base[0], 1e-9, 'algae to ceiling');
// order of the first response after the pike go: fish rises before zoo falls before algae rises
{
  const s = M.simulate(3).samples, first = (k, test) => s.find(q => q.t > M.SIM.T_CUT && test(q.pct[k])).t;
  const tf = first(2, v => v > 110), tz = first(1, v => v < 90), ta = first(0, v => v > 110);
  ok(tf < tz && tz < ta, `cascade order fish ${tf} < zoo ${tz} < algae ${ta}`);
}
ok(Math.abs(M.SIM.T_CUT - 20) < 1e-12 && Z.s4e.includes('时刻 20') && E.s4e.includes('time 20'), 'cut time in text');

// ---- step 5: starvation ----
ok(M.starved(['zoo']).sort().join() === 'fish,larva', 'full web: zoo out → nymphs and fish starve (s5hint)');
ok(M.starved(['zoo'], 'one').length === 5, 'one food each: zoo out → 5 starve (s5hint)');
ok(M.starved(['weed']).length === 0 && M.starved(['algae']).length === 3, 'algae loss starves 3 in the full web');
const tot = w => M.singleRemovalTable(w).reduce((s, r) => s + r.lost.length, 0);
ok(tot('full') === 5 && tot('one') === 15, `single-removal totals ${tot('full')} / ${tot('one')}`);
ok(M.singleRemovalTable('one').every((r, i) => r.lost.length >= M.singleRemovalTable('full')[i].lost.length), 'one-food web never better');
ok(['frog', 'pike', 'heron'].every(id => M.foodsOf(id).length > 1), 's5hint: frogs, pike, herons have other food');
ok(M.starved(['algae', 'weed']).length === 7, 'no producers → every consumer starves');

// ---- bilingual parity ----
const zk = Object.keys(Z).sort(), ek = Object.keys(E).sort();
assert.deepEqual(zk, ek, 'zh/en key sets match'); checks++;
const ph = s => (s.match(/\{[a-zA-Z0-9]+\}/g) || []).sort().join();
for (const k of zk) { assert.equal(ph(Z[k]), ph(E[k]), 'placeholders for ' + k); checks++; }
const NEUTRAL = new Set(['arrow', 'sp_pike', 'ss_pike']);
for (const k of zk) ok(NEUTRAL.has(k) || Z[k] !== E[k], 'zh text differs from en for ' + k);
for (const l of ['zh', 'en']) ok(STRINGS[l].foot.includes('claude-opus-5-5'), 'footer names the model');
for (const l of ['zh', 'en']) for (const v of Object.values(STRINGS[l])) ok(!/左图|右图|left (chart|panel|picture)|right (chart|panel|picture)/i.test(v), 'no left/right figure references');

// ---- every key referenced in HTML/app exists ----
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8'), app = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
for (const m of html.matchAll(/data-i18n(?:-html|-aria)?="([^"]+)"/g)) ok(Z[m[1]] !== undefined, 'missing key ' + m[1]);
for (const m of app.matchAll(/\bt\('([A-Za-z0-9_]+)'[,)]/g)) ok(Z[m[1]] !== undefined, 'app key ' + m[1]);
for (const id of M.IDS) ok(Z['sp_' + id] && Z['ss_' + id] && E['sp_' + id] && E['ss_' + id], 'species names ' + id);
for (const id of ['eff2', 'keep3', 'eff3', 'walk0', 'stop0', 'scaleLin', 'scaleLog', 'cutNone', 'cutPike', 'cutFish', 'cutZoo', 'replay4', 'webFull', 'webOne', 'restore5', 'checkQuiz', 'chips0', 'chips1', 'chips5', 'chips7', 'back7', 'replay7', 'c1in3']) ok(html.includes(`id="${id}"`), 'control ' + id);

// ---- deep links land on existing step anchors ----
const hrefs = [...html.matchAll(/href="([^"]+#step\d+)"/g)].map(m => m[1]);
for (const l of ['zh', 'en']) for (const v of Object.values(STRINGS[l])) for (const m of v.matchAll(/href="([^"]+#step\d+)"/g)) hrefs.push(m[1]);
for (const h of new Set(hrefs)) {
  const [rel, anchor] = h.split('#'), target = path.join(dir, rel, 'index.html');
  ok(fs.existsSync(target), 'link target ' + h);
  ok(fs.readFileSync(target, 'utf8').includes(`id="${anchor}"`), 'anchor ' + h);
}
for (let i = 0; i <= 8; i++) ok(html.includes(`id="step${i}"`) && html.includes(`href="#step${i}"`), 'step ' + i);

// ---- worked examples added at this address ----
ok(M.chains().filter(c => c.includes('snail')).length === 4, 'four chains through the snails'); near(M.energyAt(0.1, 4), 10, 1e-9, 'level 4 at 10%'); near(120 / 800, 0.15, 1e-12, 'efficiency');
ok(M.levels('larva').distinct.join() === '3' && M.levels('snail').distinct.join() === '2' && M.levels('pike').min === 4 && M.levels('heron').min === 4, 'table of levels');
ok(M.edges().length === 13 && Z.tagline.includes('13 支') && E.tagline.includes('13 arrows'), 'arrows in the tagline');

// ---- restored on 2026-12-24: levels supported, poison start value, the whole web over time ----
ok([5, 7, 8, 10, 14, 15, 20].map(e => M.supported(e / 100, 6)).join() === '3,3,4,4,4,5,5', 'levels supported at 5 kJ (s2hint: 3, 4, 5)');
for (let e = 15; e <= 20; e++) ok(M.supported(e / 100, 6) === 5, 'five levels from 15 % up');
ok(M.C1_CHOICES[2] === M.C1 && html.includes('id="c1in3"') && html.includes('max="' + (M.C1_CHOICES.length - 1) + '" step="1" value="2"'), 'slider starts at the old value');
for (const c1 of M.C1_CHOICES) for (let k = 2; k <= 5; k++) near(M.toxAt(0.9, 0.1, k, c1) / M.toxAt(0.9, 0.1, k - 1, c1), 9, 1e-9, 'start value leaves the ratio alone');
ok(M.toxAt(0.9, 0.1, 4, 0.0005) < M.LIMIT && M.toxAt(0.9, 0.1, 5, 0.0005) > M.LIMIT, 's3hint: at 0.0005 only the herons are over the line');

const at = id => M.IDS.indexOf(id), last = s => s[s.length - 1].pct, WEB = {};
// the interaction table uses exactly the 13 arrows, diets add up to 1, and nothing but producers grows without food
for (const a of M.IDS) for (const b of M.IDS) if (a !== b) { const link = M.edges().some(e => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a)); ok((M.NETM.A[at(a)][at(b)] !== 0) === link, 'table follows the arrows ' + a + ' ' + b); }
for (const s of M.SPECIES) { const r = M.NETM.r[at(s.id)]; ok(s.producer ? r > 0 : r < 0, 'growth without food ' + s.id); if (!s.producer) { near(Object.values(M.NET.diet[s.id]).reduce((p, q) => p + q, 0), 1, 1e-12, 'diet shares ' + s.id); ok(Object.keys(M.NET.diet[s.id]).sort().join() === s.eats.slice().sort().join(), 'diet = foods ' + s.id); } }
// the complete web is a balance and comes back to it after a push
last(M.simulateWeb(null)).forEach(v => near(v, 100, 1e-6, 'complete web stays put'));
last(M.simulateWeb(null, M.IDS.map((_, i) => (i % 2 ? 1.2 : 0.8)))).forEach(v => near(v, 100, 0.01, 'complete web returns to balance'));
for (const id of M.IDS) {
  const s = M.simulateWeb(id), e = WEB[id] = last(s), alive = M.IDS.filter((_, i) => e[i] > 0), want = M.netBalance(alive);
  want.forEach((v, i) => near(e[i], v, 1.1, 'end of the run against the solved balance ' + id + ' ' + M.IDS[i]));
  ok(s.every(q => q.pct.every(v => (v === 0 || v >= 100 * M.NET.GONE) && v < 200)), 'never between 0 and 1 %, inside the axis ' + id);
  ok(s.filter(q => q.t < M.NET.T_CUT).every(q => q.pct.every(v => Math.abs(v - 100) < 1e-6)), 'flat before the removal ' + id);
  ok(M.starved([id]).every(x => e[at(x)] === 0), 'whoever has no food left dies out here too ' + id);
}
// the numbers and the order named in the hint
const R = (cut, id) => Math.round(WEB[cut][at(id)]);
ok(R('pike', 'algae') === 94 && Math.round(M.predicted(3)[0]) === 400 && R('pike', 'fish') > 102 && R('pike', 'larva') < 98 && R('pike', 'zoo') === 109 && Math.round(M.predicted(3)[1]) < 100, 'pike: chain algae 400 % and zooplankton down, web algae 94 % and zooplankton 109 %');
ok(R('snail', 'frog') === 33 && R('snail', 'larva') === 132 && R('snail', 'zoo') < 98 && R('snail', 'algae') > 102, 'snails: frogs 33 %, nymphs 132 %, zooplankton down, algae up');
ok(M.NET.diet.frog.snail === 0.5, 'frogs lose half their food');
ok(M.IDS.filter(id => id !== 'zoo' && WEB.zoo[at(id)] === 0).join() === 'larva,fish,pike' && WEB.zoo[at('frog')] > 0 && !M.starved(['zoo']).includes('pike'), 'zooplankton: nymphs, small fish and pike vanish although frogs are left');
{ const s = M.simulateWeb('zoo'), t0 = id => s.find(q => q.pct[at(id)] === 0).t; ok(t0('larva') < t0('fish') && t0('fish') < t0('pike'), 'nymphs, then small fish, then pike'); }
for (const l of ['zh', 'en']) { ok(['400%', '109%', '94%', '33%', '132%'].every(q => STRINGS[l].x2p3.includes(q)), 'hint numbers ' + l); ok(STRINGS[l].s3hint.includes('0.0005'), 'start value in the hint ' + l); }
ok(M.NET.T_CUT === 20 && M.NET.GONE === 0.01 && Z.x2p2.includes('时刻 20') && E.x2p2.includes('time 20') && Z.x2p2.includes('1%') && E.x2p2.includes('1%'), 'cut time and threshold in the text');
ok(M.levels('fish').distinct.join() === '3,4' && M.levels('frog').distinct.join() === '3,4', 'small fish and frogs on levels 3 and 4 (table)');

console.log(`PASS food-web core: ${checks} checks · ${zk.length} bilingual keys · ${new Set(hrefs).size} deep links · chains ${chains.length} · starvations ${tot('full')}/${tot('one')}`);
