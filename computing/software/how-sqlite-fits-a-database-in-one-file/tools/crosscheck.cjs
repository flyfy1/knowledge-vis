'use strict';
// Cross-check models.js against the real sqlite3 binary on this machine.
// Run: node computing/software/how-sqlite-fits-a-database-in-one-file/tools/crosscheck.cjs
// Needs `sqlite3` on PATH (macOS ships one). Works in a private temp dir that it removes at the end.
const path = require('path'), fs = require('fs'), os = require('os');
const { execFileSync } = require('child_process');
const M = require(path.join(__dirname, '..', 'models.js'));

let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error('FAIL ' + name + (info ? ': ' + info : '')); } };
const sq = (db, sql) => execFileSync('sqlite3', [db], { input: sql, encoding: 'utf8' });
let version;
try { version = execFileSync('sqlite3', ['--version'], { encoding: 'utf8' }).trim(); }
catch (e) { console.log('crosscheck: sqlite3 not found, skipped'); process.exit(0); }
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sqlite-essay-'));
const lit = s => "'" + String(s).replace(/'/g, "''") + "'";

function makeDb(name, rows, pageSize) {
  const db = path.join(tmp, name);
  const ins = rows.map(r => `INSERT INTO t(name,qty) VALUES(${lit(r[0])},${r[1]});`).join('\n');
  sq(db, `PRAGMA page_size=${pageSize || 512};\nCREATE TABLE t(id INTEGER PRIMARY KEY, name TEXT, qty INTEGER);\nBEGIN;\n${ins}\nCOMMIT;\n`);
  return db;
}
function firstDiff(a, b) { const L = Math.max(a.length, b.length); for (let i = 0; i < L; i++) if (a[i] !== b[i]) return i; return -1; }

try {
  const realHdr = M.parseHeader(fs.readFileSync(makeDb('probe.db', [['x', 1]])));
  const reserved = realHdr.reserved, vnum = realHdr.versionNumber;
  console.log(`binary: ${version}; reserved bytes per page = ${reserved}; SQLITE_VERSION_NUMBER = ${vnum}`);

  // 1. whole files, byte for byte, for every row count from 0 to 120 (one split at 31, more after)
  let firstSplit = null;
  for (let k = 0; k <= 120; k++) {
    const real = fs.readFileSync(makeDb(`n${k}.db`, M.demoRows(k)));
    const mine = M.buildDbFile(M.demoRows(k), { reserved, versionNumber: vnum, changeCounter: k ? 2 : 1 }).bytes;
    const d = firstDiff(real, mine);
    ok(`file bytes, ${k} rows`, d < 0, `first difference at byte ${d} (real ${real[d]}, model ${mine[d]})`);
    if (firstSplit === null && real.length > 1024) firstSplit = k;
  }
  ok('first split row matches the model', firstSplit === M.firstSplitRow({ pageSize: 512, reserved }), `real ${firstSplit}`);

  // 2. a row that spills to overflow pages, and rows after it
  for (const [at, len, total] of [[5, 700, 8], [3, 1200, 40], [20, 466, 25], [20, 470, 25]]) {
    const rows = M.demoRows(total, { longAt: at, longLen: len });
    const real = fs.readFileSync(makeDb(`ov${at}-${len}.db`, rows));
    const mine = M.buildDbFile(rows, { reserved, versionNumber: vnum }).bytes;
    const d = firstDiff(real, mine);
    ok(`overflow file bytes (row ${at}, ${len} chars, ${total} rows)`, d < 0, `first difference at byte ${d}`);
  }

  // 3. the three-fruit example in the essay
  {
    const rows = [['apple', 3], ['banana', 12], ['cherry', -1]];
    const real = fs.readFileSync(makeDb('fruit.db', rows));
    ok('fruit example bytes', firstDiff(real, M.buildDbFile(rows, { reserved, versionNumber: vnum }).bytes) < 0);
  }

  // 4. leaf counts and depth for big tables at 4096-byte pages (dbstat), against treeHeight()
  for (const N of [1000, 20000, 200000]) {
    const db = path.join(tmp, `big${N}.db`);
    sq(db, `PRAGMA page_size=4096; CREATE TABLE t(id INTEGER PRIMARY KEY, v BLOB);
      WITH RECURSIVE c(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM c WHERE i<${N}) INSERT INTO t(v) SELECT zeroblob(40) FROM c;`);
    const stat = sq(db, "SELECT pagetype, count(*) FROM dbstat WHERE name='t' GROUP BY pagetype;").trim().split('\n').map(l => l.split('|'));
    const leaves = +((stat.find(s => s[0] === 'leaf') || [])[1] || 0);
    const internal = +((stat.find(s => s[0] === 'internal') || [])[1] || 0);
    const depth = +sq(db, "SELECT max(length(path) - length(replace(path,'/',''))) FROM dbstat WHERE name='t';").trim();
    // record = header(3) + blob(40); payload = 43
    const h = M.treeHeight({ pageSize: 4096, reserved, rows: N, payload: 43 });
    ok(`leaf pages for ${N} rows`, h.leaves === leaves, `model ${h.leaves}, real ${leaves}`);
    ok(`tree height for ${N} rows`, h.height === depth, `model ${h.height}, real ${depth}`);
    ok(`interior pages for ${N} rows are within the model's bound`, internal >= h.interior && internal <= 2 * h.interior + 1, `model ${h.interior}, real ${internal}`);
    console.log(`  ${N} rows @4096: leaves ${leaves}/${h.leaves}, interior ${internal}/${h.interior}, height ${depth}/${h.height}`);
  }

  // 5. EXPLAIN listings in models.js are what this binary prints
  {
    const db = makeDb('ex.db', M.demoRows(40));
    const plain = [['point', 'SELECT name FROM t WHERE id=7'], ['scan', 'SELECT name, qty FROM t WHERE qty > 200'], ['insert', "INSERT INTO t(name,qty) VALUES('kiwi',5)"]];
    const withIndex = [['index', 'SELECT name FROM t WHERE qty=70']];
    const listing = sql => sq(db, '.explain off\n.mode list\n.separator |\nEXPLAIN ' + sql + ';').trim().split('\n').map(l => l.split('|'));
    const caps = {};
    for (const [key, sql] of plain) caps[key] = listing(sql);
    sq(db, 'CREATE INDEX t_qty ON t(qty);');
    for (const [key, sql] of withIndex) caps[key] = listing(sql);
    // with the index in place the same range query switches to it (no ANALYZE needed)
    const plan = sq(db, 'EXPLAIN QUERY PLAN SELECT name, qty FROM t WHERE qty > 200;');
    ok('range query uses the index once it exists', /USING INDEX t_qty \(qty>\?\)/.test(plan), plan);
    ok('insert into an indexed table adds IdxInsert', /IdxInsert/.test(listing("INSERT INTO t(name,qty) VALUES('kiwi',5)").map(l => l[1]).join(' ')));
    for (const [key] of plain.concat(withIndex)) {
      const lines = caps[key];
      const ops = lines.map(l => l[1]).join(' ');
      ok(`EXPLAIN ${key} opcodes`, ops === M.PROGRAMS[key].code.map(c => c[1]).join(' '), ops);
      const regs = lines.map(l => [l[2], l[3], l[4]].join(',')).join(' ');
      ok(`EXPLAIN ${key} operands`, regs === M.PROGRAMS[key].code.map(c => [c[2], c[3], c[4]].join(',')).join(' '), regs);
    }
    const r = M.vdbeRun('scan');
    const real = sq(db, 'SELECT name, qty FROM t WHERE qty > 200;').trim().split('\n').map(l => l.split('|'));
    ok('scan result rows match', JSON.stringify(r.out.map(x => [x[0], String(x[1])])) === JSON.stringify(real));
    ok('point result matches', M.vdbeRun('point').out[0][0] === sq(db, 'SELECT name FROM t WHERE id=7;').trim());
    ok('index result matches', M.vdbeRun('index').out[0][0] === sq(db, 'SELECT name FROM t WHERE qty=70;').trim());
  }

  // 6. a fresh WAL file: header magic, version, salts and the checksum chain
  {
    const db = makeDb('w.db', M.demoRows(3));
    sq(db, 'PRAGMA journal_mode=WAL;');
    const copy = path.join(tmp, 'copy.wal');
    sq(db, `PRAGMA wal_autocheckpoint=0;\nINSERT INTO t(name,qty) VALUES('kiwi',5);\nINSERT INTO t(name,qty) VALUES('lime',6);\n.shell cp "${db}-wal" "${copy}"\n`);
    const w = M.parseWal(fs.readFileSync(copy));
    ok('WAL header checksum', w.hdr.headerOk);
    ok('WAL version', w.hdr.version === M.CONST.WAL_VERSION);
    ok('WAL frames valid', w.validFrames === 2 && w.frames.every(f => f.ok), JSON.stringify(w.frames));
    ok('WAL file size', fs.statSync(copy).size === M.CONST.WAL_HDR + 2 * (M.CONST.WAL_FRAME_HDR + 512));
    const hdr = M.parseHeader(fs.readFileSync(db));
    ok('WAL mode sets header bytes 18/19 to 2', hdr.writeVer === 2 && hdr.readVer === 2);
  }

  // 7. defaults the essay states
  {
    const d = sq(':memory:', 'PRAGMA page_size; PRAGMA synchronous; PRAGMA wal_autocheckpoint;').trim().split('\n');
    ok('default page size 4096', d[0] === String(M.CONST.DEFAULT_PAGE), d[0]);
    ok('default wal_autocheckpoint 1000', d[2] === String(M.CONST.WAL_AUTOCHECKPOINT), d[2]);
    console.log(`  defaults: page_size ${d[0]}, synchronous ${d[1]}, wal_autocheckpoint ${d[2]}`);
  }
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(`crosscheck: ${n - fails}/${n} passed against ${version.split(' ')[0]}`);
process.exit(fails ? 1 : 0);
