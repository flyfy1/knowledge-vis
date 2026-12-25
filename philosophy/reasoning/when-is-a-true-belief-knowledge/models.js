/* When is a true belief knowledge? Small exact models for five labs. No DOM, no text. */
(function (root, make) { if (typeof module === 'object' && module.exports) module.exports = make(); else root.BeliefModels = make(); })(typeof self !== 'undefined' ? self : this, function () {
'use strict';
const fmt = (x, d) => Number(x).toFixed(d);
const group = x => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

/* Lab 1: the three conditions. The key is true, believed, reason, as three digits. */
const threeKey = (t, b, r) => 'k' + (t ? 1 : 0) + (b ? 1 : 0) + (r ? 1 : 0);
const threeOk = (t, b, r) => Boolean(t && b && r);

/* Lab 2: a clock with a twelve-hour face, read to the whole minute. Times are minutes: stop 0..719, look 0..1439. */
const FACE = 720, DAY = 1440;
function clock(stop, look, going) {
  const shows = going ? look % FACE : stop % FACE, d = Math.abs(shows - look % FACE);
  return { shows, right: d === 0, off: Math.min(d, FACE - d), hits: going ? DAY : DAY / FACE };
}
const rng = seed => { let s = seed % 2147483647 || 1; return () => (s = (s * 48271) % 2147483647) / 2147483647; };
function glances(stop, n, seed) { const r = rng(seed); let k = 0; for (let i = 0; i < n; i++) if (Math.floor(r() * DAY) % FACE === stop % FACE) k++; return k; }
const hhmm = (m, face) => { const x = face ? (Math.floor(m / 60) % 12 || 12) : Math.floor(m / 60); return (face ? String(x) : String(x).padStart(2, '0')) + ':' + String(m % 60).padStart(2, '0'); };

/* Lab 3: one field of 20 buildings inside a county of 400. Only this field has fakes. The building looked at is always a real one. */
const FIELD = 20, COUNTY = 400;
function barns(fakes) { return { real: FIELD - fakes, one: 1, field: (FIELD - fakes) / FIELD, county: (COUNTY - fakes) / COUNTY }; }
function layout(fakes, seed) {                       // which places hold fakes; place 7 is the one looked at and never a fake
  const r = rng(seed), p = []; for (let i = 0; i < FIELD; i++) if (i !== 7) p.push(i);
  for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  return new Set(p.slice(0, fakes));
}

/* Lab 4: worlds on six rings round the actual one. A world is two facts: is the claim true there (t), is it believed there in the same way (b).
   Each story lists the exceptions on each ring: fb = false but believed, fn = false and not believed, tn = true but not believed. The rest are true and believed. */
const RINGS = 6, SIZE = [4, 7, 10, 13, 16, 19];
const STORIES = {
  cup:    { usual: 'yes',  rings: [{}, { fn: 1 }, { fn: 3, tn: 1 }, { fn: 5 }, { fn: 6, tn: 1 }, { fn: 7, fb: 1 }] },
  mirage: { usual: 'no',   rings: [{ fb: 2 }, { fb: 3 }, { fb: 4, fn: 1 }, { fb: 5, fn: 2 }, { fb: 6, fn: 3 }, { fb: 6, fn: 5 }] },
  barn:   { usual: 'no',   rings: [{ fb: 1 }, { fb: 2 }, { fb: 4 }, { fb: 5, fn: 1 }, { fb: 6, fn: 2 }, { fb: 6, fn: 4 }] },
  rock:   { usual: 'no',   rings: [{ fn: 1 }, { fb: 2 }, { fb: 3, fn: 1 }, { fb: 4, fn: 2 }, { fb: 5, fn: 2 }, { fb: 6, fn: 4 }] },
  demon:  { usual: 'yes',  rings: [{}, {}, {}, {}, {}, { fb: 1 }] },
  party:  { usual: 'yes',  rings: [{}, { fb: 1 }, { fb: 2 }, { fb: 2, fn: 1 }, { fb: 3, fn: 1 }, { fb: 3, fn: 3 }] }
};
function worlds(story) {
  const out = [{ ring: 0, i: 0, t: true, b: true }];
  STORIES[story].rings.forEach((x, k) => {
    const n = SIZE[k], kinds = [].concat(Array(x.fb || 0).fill([false, true]), Array(x.fn || 0).fill([false, false]), Array(x.tn || 0).fill([true, false])), at = {};
    kinds.forEach((q, j) => { at[(Math.floor(j * n / kinds.length) + k) % n] = q; });
    for (let i = 0; i < n; i++) { const q = at[i] || [true, true]; out.push({ ring: k + 1, i, t: q[0], b: q[1] }); }
  });
  return out;
}
/* sensitive: in the nearest worlds where the claim is false, it is not believed. safe: in every world within reach where it is believed, it is true. */
function judge(ws, reach) {
  const no = ws.filter(w => !w.t), near = no.length ? Math.min(...no.map(w => w.ring)) : null;
  const wrong = ws.filter(w => w.ring <= reach && w.b && !w.t).length;
  return { near, sensitive: no.filter(w => w.ring === near).every(w => !w.b), safe: wrong === 0, wrong, inside: ws.filter(w => w.ring <= reach).length };
}

/* Lab 5: what each condition says about each case. y = knows, n = does not know, d = disputed or unclear. The textbook verdict comes first. */
const CASES = ['sight', 'clock', 'coins', 'dog', 'barn', 'norman', 'demon', 'party', 'visitor'];
const TEXTBOOK = 'ynnnnnyyy';
const PATCHES = { jtb: 'yyyyynyyy', lemma: 'ydnyynyyy', cause: 'ynnnyddyy', rely: 'yyyyyydyy', sens: 'ynnndynny', safe: 'ynnnnyydy', skill: 'ynnnydddd' };
/* Cells that follow a source this page read (list in BRIEF.md). Every other cell was worked out here from the wording of the rule, and the page marks it. */
const SOURCED = { jtb: ['clock', 'coins', 'dog', 'barn', 'norman'], lemma: ['clock', 'coins', 'dog', 'barn'], cause: ['barn'], rely: ['barn', 'norman'], sens: ['barn', 'demon'], safe: ['barn', 'demon', 'party'], skill: ['coins', 'barn', 'visitor'] };
const CELLS = CASES.length * Object.keys(PATCHES).length, sourced = Object.values(SOURCED).reduce((a, r) => a + r.length, 0);
function column(patch) {
  const rows = CASES.map((id, i) => { const says = PATCHES[patch][i], book = TEXTBOOK[i]; return { id, says, book, own: !SOURCED[patch].includes(id), mark: says === 'd' ? 'open' : says === book ? 'ok' : 'clash' }; });
  return { rows, ok: rows.filter(r => r.mark === 'ok').length, clash: rows.filter(r => r.mark === 'clash').length, open: rows.filter(r => r.mark === 'open').length };
}

/* Counts printed in the studies (sources in BRIEF.md). */
const W2001 = { west: [17, 49], east: [13, 10], south: [14, 9] };            // really knows, only believes
const only = k => W2001[k][1] / (W2001[k][0] + W2001[k][1]);
const HALL = { squirrel: [71.27, 60.01, 23.18], barn: [63.17, 50.36, 20.37], diamond: [34.84, 17.90, 10.43], all: [56.59, 42.71, 17.94] };
const SIZES = [23, 245, 2230, 4826];
return { fmt, group, threeKey, threeOk, FACE, DAY, clock, glances, hhmm, FIELD, COUNTY, barns, layout, RINGS, SIZE, STORIES, worlds, judge, CASES, TEXTBOOK, PATCHES, SOURCED, CELLS, sourced, column, W2001, only, HALL, SIZES };
});
