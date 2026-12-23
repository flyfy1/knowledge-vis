'use strict';
// atlas-index.js format v3 + lazy question list (specs/atlas-search-index.md, "Index format v3").
// Builds the main atlas into a temp dir (or reads ATLAS_INDEX_DIR, a finished --out dir), then:
//  - the up-front index holds no question titles (`Q` moved to details/question-list.js on 2026-12-02);
//  - index + every details chunk, merged the way atlas/app.js does (question list first or last),
//    equal the complete graph in data.js + questions.js of the same build;
//  - format v5 (2026-12-23): no concept title is in the index; details/titles.<zh|en>.<region>.js hold them, and
//    the index + the largest region title file (the most a first visit loads) stay under the 160,000-byte limit;
//  - a title file works before or after app.js (it fills its region's titles and lists its chunk id in titleParts).
// Nothing in the repository is written.
const assert = require('node:assert/strict'), fs = require('node:fs'), os = require('node:os'), path = require('node:path'),
  vm = require('node:vm'), { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '../..');
let checks = 0; const ok = (v, m) => { assert.ok(v, m); checks++; };
const given = process.env.ATLAS_INDEX_DIR;
const dir = given ? path.resolve(given) : fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-index-format-'));
const plain = x => JSON.parse(JSON.stringify(x));
try {
  if (!given) {
    const r = spawnSync(process.execPath, [path.join(root, 'scripts/build-atlas-data.cjs'), '--out', dir], { cwd: root, encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr + r.stdout);
  }
  const full = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(dir, 'data.js'), 'utf8'), full);
  vm.runInNewContext(fs.readFileSync(path.join(dir, 'questions.js'), 'utf8'), full);
  const want = plain(full.window.ATLAS);

  const indexJS = fs.readFileSync(path.join(dir, 'atlas-index.js'), 'utf8');
  const bytes = Buffer.byteLength(indexJS, 'utf8');
  const regions = [...new Set(want.nodes.map(n => n.group))], titleBytes = {};
  for (const l of ['zh', 'en']) for (const g of regions) titleBytes[`${l}.${g}`] = fs.statSync(path.join(dir, 'details', `titles.${l}.${g}.js`)).size;
  const largest = Math.max(...Object.values(titleBytes)), upfront = bytes + largest;
  ok(upfront <= 160000, `atlas-index.js ${bytes} + largest region title file ${largest} = ${upfront} bytes within the 160,000-byte limit`);
  ok(fs.readdirSync(path.join(dir, 'details')).filter(f => f.startsWith('titles.')).length === 2 * regions.length, 'one title file per language and region, no leftovers');
  for (const n of want.nodes) ok(!indexJS.includes('|' + n.title.zh) && !indexJS.includes('|' + n.title.en), `title not in the index: ${n.id}`);
  ok(!/\bconst Q\b/.test(indexJS), 'no Q constant up front');
  for (const q of want.questions) ok(!indexJS.includes(q.question.zh) && !indexJS.includes(q.question.en), `question title not up front: ${q.id}`);

  // Run the index and the chunks with a minimal addDetails that merges like atlas/app.js.
  const load = (questionListFirst) => {
    const box = { window: {} };
    vm.runInNewContext(indexJS, box);
    const A = box.window.ATLAS;
    ok(A.partial === true && Array.isArray(A.questions) && A.questions.length === 0, 'index starts with an empty question list');
    for (const l of ['zh', 'en']) for (const g of regions) ok(new RegExp(`^details/titles\\.${l}\\.${g}\\.js\\?v=[0-9a-f]{10}$`).test(A.chunks[`titles.${l}.${g}`]), `titles.${l}.${g} is a hashed chunk`);
    ok(A.nodes.every(n => n.title.zh === '' && n.title.en === ''), 'titles start empty');
    // A title file run before app.js defines addDetails still fills its region's titles, only those, and records its id.
    if (questionListFirst) {
      vm.runInNewContext(fs.readFileSync(path.join(dir, A.chunks['titles.zh.waves'].split('?')[0]), 'utf8'), box);
      ok(A.titleParts.length === 1 && A.titleParts[0] === 'titles.zh.waves' && A.nodes.every(n => (n.title.zh !== '') === (n.group === 'waves')), 'zh titles of one region before addDetails');
    }
    ok(typeof A.chunks['question-list'] === 'string' && /^details\/question-list\.js\?v=[0-9a-f]{10}$/.test(A.chunks['question-list']), 'question list is a hashed chunk');
    const byId = new Map(A.nodes.map(n => [n.id, n])), edgeById = new Map(A.edges.map(e => [e.id, e])), trailById = new Map(A.trails.map(t => [t.id, t]));
    const qById = new Map(), pending = new Map(); let listLoaded = false;
    A.addDetails = (id, p) => {
      if (p.questionList) { A.questions = p.questionList; listLoaded = true; for (const q of A.questions) { qById.set(q.id, q); if (pending.has(q.id)) Object.assign(q, pending.get(q.id)); } }
      for (const [k, v] of Object.entries(p.nodes || {})) if (byId.has(k)) Object.assign(byId.get(k), v);
      for (const [k, v] of Object.entries(p.edges || {})) if (edgeById.has(k)) Object.assign(edgeById.get(k), v);
      for (const [k, v] of Object.entries(p.questions || {})) if (qById.has(k)) Object.assign(qById.get(k), v); else if (!listLoaded) pending.set(k, v);
      for (const [k, v] of Object.entries(p.trails || {})) if (trailById.has(k)) Object.assign(trailById.get(k), v);
    };
    const ids = Object.keys(A.chunks).filter(k => k !== 'question-list');
    const order = questionListFirst ? ['question-list', ...ids] : [...ids, 'question-list'];
    for (const id of order) {
      const file = path.join(dir, A.chunks[id].split('?')[0]);
      ok(fs.existsSync(file), `chunk file exists: ${id}`);
      vm.runInNewContext(fs.readFileSync(file, 'utf8'), box);
    }
    return plain(A);
  };
  for (const first of [true, false]) {
    const got = load(first);
    // `order` (a build-time sort key) is not shipped to the atlas page.
    assert.deepStrictEqual(got.nodes, want.nodes.map(({ order, ...n }) => n)); checks++;
    assert.deepStrictEqual(got.edges, want.edges); checks++;
    assert.deepStrictEqual(got.trails, want.trails.map(t => t.stationTasks ? { ...t, tasks: t.stationTasks.map(x => x.node) } : t)); checks++;
    assert.deepStrictEqual(got.questions, want.questions); checks++;
  }
  console.log(JSON.stringify({ pass: true, checks, indexBytes: bytes, titleBytes, upfront, questions: want.questions.length, scope: 'index format v5 (titles per language and region) + lazy question list; repository untouched' }));
} finally {
  if (!given) fs.rmSync(dir, { recursive: true, force: true });
}
