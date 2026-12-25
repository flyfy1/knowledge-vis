'use strict';
// Written relations (specs/links.md): the checks refuse what a reader should never see, the build carries the sentences to the
// right end, and a reason that starts "第 8 章" names its page.
const assert = require('node:assert/strict'), fs = require('node:fs'), os = require('node:os'), path = require('node:path'), vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const L = require('../scripts/lib/links.cjs'), CS = require('../search/concept-search.js');
let checks = 0; const ok = (v, m) => { assert.ok(v, m); checks++; };

const real = L.loadLinks(root);
assert.deepEqual(real.errors, []); assert.deepEqual(real.pending, [], 'every sentence has its English');
ok(real.links.length >= 40, 'the pilot is there');

// Faults, one at a time.
const good = () => ({ edge: 'a:b', show: 'first', say: { from: { zh: '那里讲。', en: 'There.' }, to: { zh: '这里用。', en: 'Here.' } } });
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kg-links-test-'));
fs.mkdirSync(path.join(dir, 'atlas/graph/links'), { recursive: true });
const load = links => { fs.writeFileSync(path.join(dir, 'atlas/graph/links/x.json'), JSON.stringify({ links })); return L.loadLinks(dir); };
ok(load([good()]).links.length === 1, 'a complete relation loads');
for (const [what, spoil] of [
  ['unknown show', l => { l.show = 'next'; }], ['no sentence for one end', l => { delete l.say.to; }],
  ['Chinese in the English', l => { l.say.to.en = 'Here 这里.'; }], ['too long', l => { l.say.to.zh = '长'.repeat(61); }],
  ['a bare chapter number', l => { l.say.from.zh = '第 8 章讲这件事。'; }], ['markup', l => { l.say.from.en = '<b>There</b>'; }],
]) { const l = good(); spoil(l); const r = load([l]); ok(r.errors.length > 0 && !r.links.length, what); }
ok(load([good(), good()]).errors.length === 1, 'the same relation twice');
const half = good(); delete half.say.to.en; const waits = load([half]);
ok(!waits.errors.length && !waits.links.length && waits.pending.length === 1, 'without English: left out and reported, no error');
fs.rmSync(dir, { recursive: true });

// The word a reader sees depends on the end.
const byIdEarly = id => { const b = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, 'atlas/data.js'), 'utf8'), b); return b.window.ATLAS.edges.find(e => e.id === id).show; };
ok(L.wordKey({ from: 'a', to: 'b', type: 'connection', show: 'first' }, 'b') === 'first.to' && L.wordKey({ from: 'a', to: 'b', type: 'foundation' }, 'a') === 'first.from', 'word by end');
ok(L.wordKey({ from: 'a', to: 'b', type: 'application', show: 'uses' }, 'a') === 'used.to', 'uses is the reverse of used');
ok(byIdEarly('float-sink:net-force') === 'uses', 'a checked direction reaches the atlas');
ok(L.wordKey({ from: 'a', to: 'b', type: 'connection' }, 'a') === 'related', 'an unwritten connection claims nothing more');

// The built atlas.
const box = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(root, 'atlas/data.js'), 'utf8'), box);
const A = box.window.ATLAS, byId = new Map(A.edges.map(e => [e.id, e]));
for (const l of real.links) if (!l.ed) { const e = byId.get(l.edge); assert.ok(e && e.show === l.show && e.say.to.zh === l.say.to.zh, l.edge); } checks++;
const page = s => /^\.\.\//.test(s || '');
ok(A.edges.filter(e => page(e.source) && (/^第 ?\d/.test(e.reason.zh) || /^Chapter \d/.test(e.reason.en))).length === 0, 'no reason starts with a chapter of an unnamed page');

// A concept or a relation lands on the step where it is explained, never at the top of a page that has steps.
const top = [...new Set([...A.nodes, ...A.edges].map(x => x.source).filter(s => /^\.\.\/[^#]+$/.test(s || '')))].filter(s => /id="(?:step|ch)\d+"/.test(fs.readFileSync(path.join(root, 'atlas', s, 'index.html'), 'utf8')));
assert.deepEqual(top, [], 'these link to the top of a page with steps; give them the step'); checks++;

// Search order in the atlas: the concept itself before those that use it.
const list = A.nodes.map(n => ({ id: n.id, record: CS.prepare({ titles: [n.title.zh, n.title.en], aliases: [...(n.aliases?.zh || []), ...(n.aliases?.en || [])], texts: [n.description.zh, n.description.en] }) }));
for (const [q, id] of [['傅里叶变换', 'fourier'], ['Fourier transform', 'fourier'], ['熵', 'information-entropy'], ['entropy', 'information-entropy']])
  assert.equal(CS.rank(list, q)[0].id, id, q), checks++;
console.log(`PASS links: ${checks} checks, ${real.links.length} written relations`);
