'use strict';
// Model, binding, fixture, copy and registry tests for "How SQLite Fits a Whole Database in One File".
// Run: node computing/software/how-sqlite-fits-a-database-in-one-file/tests/models.cjs
// Needs no sqlite3: real files written by sqlite3 3.54.0 are checked in under tests/fixtures/
// (tools/crosscheck.cjs regenerates such files from the live binary when it is installed).
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..');
const ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const B = require(path.join(DIR, 'bindings.cjs'))(M);
const FX = f => [...fs.readFileSync(path.join(__dirname, 'fixtures', f))];

let n = 0, fails = 0;
const ok = (name, cond, info) => { n++; if (!cond) { fails++; console.error('FAIL ' + name + (info != null ? ': ' + info : '')); } };
const eq = (name, got, want) => ok(name, got === want, `got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`);
const fmt = x => M.fmt(x, 0, 'en');
const firstDiff = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) if (a[i] !== b[i]) return i; return -1; };

/* 1. varints and serial types, from the definitions in fileformat2 §1.6 and §2.1 */
{
  for (const v of [0, 1, 127, 128, 137, 16383, 16384, 2097151, 2 ** 31, 2 ** 40, Number.MAX_SAFE_INTEGER]) {
    const enc = M.varint(v), dec = M.readVarint(enc, 0);
    ok(`varint round trip ${v}`, dec.value === v && dec.len === enc.length);
    const expectLen = v < 2 ** 56 ? Math.max(1, Math.ceil(Math.log2(v + 1) / 7)) : 9;
    eq(`varint length ${v}`, enc.length, expectLen);
  }
  eq('varint 137 by hand: 1*128 + 9', M.hexStr(M.varint(137)), [0x80 | 1, 9].map(M.hex2).join(' '));
  eq('-1 is a 9-byte varint', M.varint(-1).length, 9);
  for (const [v, t] of [[null, 0], [0, 8], [1, 9], [2, 1], [-128, 1], [128, 2], [-1, 1], [8388607, 3], [8388608, 4], [2 ** 31, 5], [2 ** 47, 6], [1.5, 7]]) eq(`serial type of ${v}`, M.serialType(v).type, t);
  eq('text serial type = 13 + 2n', M.serialType('apple').type, 13 + 2 * 5);
  eq('binding f.appleType', B['f.appleType'], String(13 + 2 * 'apple'.length));
  const rec = M.encodeRecord([null, 'apple', 3]);
  eq('apple record bytes', M.hexStr(rec.bytes), '04 00 17 01 61 70 70 6c 65 03');
  const d = M.decodeRecord(rec.bytes);
  eq('record decodes back', JSON.stringify(d.values), JSON.stringify([null, 'apple', 3]));
  eq('binding f.v137', B['f.v137'], '81 09');
  eq('binding f.cherryByte (-1 as one byte)', B['f.cherryByte'], ((-1) & 0xff).toString(16));
  const kiwi = [4, 0, 13 + 2 * 4, 1].concat([...Buffer.from('kiwi')], [5]);
  eq('binding v.insRec equals the hand-built kiwi record', B['v.insRec'], M.hexStr(kiwi));
}

/* 2. overflow thresholds, recomputed from the formula */
{
  const U = 512 - 12;
  eq('X = U - 35 at U=500', B['t.X500'], String(U - 35));
  eq('M = floor((U-12)*32/255) - 23 at U=500', B['t.M500'], String(Math.floor((U - 12) * 32 / 255) - 23));
  eq('X at 4096', B['t.X4096'], fmt(4096 - 35));
  const lp = M.localPayload(711, U, true);
  const M0 = Math.floor((U - 12) * 32 / 255) - 23, K = M0 + ((711 - M0) % (U - 4));
  eq('local payload of a 711-byte record', lp.local, K <= U - 35 ? K : M0);
}

/* 3. whole files against real files written by sqlite3 3.54.0 */
{
  const fruit = FX('fruit.db');
  const mine = M.buildDbFile([['apple', 3], ['banana', 12], ['cherry', -1]]).bytes;
  eq('fruit.db byte for byte', firstDiff(fruit, mine), -1);
  eq('binding f.fileBytes', B['f.fileBytes'], fmt(fruit.length));
  const h = M.parseHeader(fruit);
  eq('magic', Buffer.from(h.magic).toString('latin1'), 'SQLite format 3\u0000');
  eq('reserved bytes on this build', h.reserved, 12);
  eq('binding h.reserved', B['h.reserved'], String(h.reserved));
  eq('binding h.usable512', B['h.usable512'], String(h.pageSize - h.reserved));
  eq('binding f.version', B['f.version'], String(h.versionNumber));
  eq('change counter after CREATE + INSERT', h.changeCounter, 2);
  // the apple cell is the last 12 bytes of page 2's usable area
  const p2 = fruit.slice(512, 1024), P = M.parsePage(p2, 2);
  eq('apple cell bytes in the real file', M.hexStr(p2.slice(P.ptrs[0], P.ptrs[0] + 12)), '0a 01 04 00 17 01 61 70 70 6c 65 03');
  eq('payload length = record length', M.readVarint(p2, P.ptrs[0]).value, M.encodeRecord([null, 'apple', 3]).bytes.length);
  eq('apple cell ends at the usable size', P.ptrs[0] + 12, 500);

  for (const [file, rows] of [['rows31.db', 31], ['rows40.db', 40]]) {
    const real = FX(file), m = M.buildDbFile(M.demoRows(rows)).bytes;
    eq(`${file} byte for byte`, firstDiff(real, m), -1);
  }
  const r40 = FX('rows40.db');
  const root = M.parsePage(r40.slice(512, 1024), 2), p3 = M.parsePage(r40.slice(1024, 1536), 3), p4 = M.parsePage(r40.slice(1536, 2048), 4);
  eq('root is a table interior page', root.flag, 0x05);
  eq('root right-most child', root.right, 4);
  eq('binding t.leafA = cells on page 3 of the real file', B['t.leafA'], String(p3.nCells));
  eq('page 4 holds rows 31..40', p4.nCells, 10);
  eq('binding t.freeA = gap on page 3 of the real file', B['t.freeA'], String(p3.contentStart - (8 + 2 * p3.nCells)));
  // first split: page 2 holds k cells while 8 + sum(cell + 2) <= 500
  let used = 8, k = 0;
  while (true) { const c = M.tableLeafCell(k + 1, M.encodeRecord([null].concat(M.demoRows(k + 1)[k])).bytes, 500, 0).bytes.length; if (used + c + 2 > 500) break; used += c + 2; k++; }
  eq('binding t.split = first row that does not fit', B['t.split'], String(k + 1));
  eq('rows31.db has 4 pages (split happened)', FX('rows31.db').length / 512 + 0, 4);
  let used0 = 8, k0 = 0;
  while (true) { const c = M.tableLeafCell(k0 + 1, M.encodeRecord([null].concat(M.demoRows(k0 + 1)[k0])).bytes, 512, 0).bytes.length; if (used0 + c + 2 > 512) break; used0 += c + 2; k0++; }
  eq('binding t.split0 (no reserved bytes)', B['t.split0'], String(k0 + 1));
}

/* 4. tree height: an independent row-by-row packing of a million rows */
{
  const U = 4096, P = 100;
  let leaves = 1, free = U - 8;
  for (let r = 1; r <= 1e6; r++) { const s = M.varint(P).length + M.varint(r).length + P + 2; if (s > free) { leaves++; free = U - 8; } free -= s; }
  eq('binding t.leaves1m (row-by-row packing)', B['t.leaves1m'], fmt(leaves));
  const fan = Math.floor((U - 12) / (4 + M.varint(1e6).length + 2)) + 1;
  eq('binding t.fan1m', B['t.fan1m'], String(fan));
  let lv = leaves, h = 1; while (lv > 1) { lv = Math.ceil(lv / fan); h++; }
  eq('binding t.h1m', B['t.h1m'], String(h));
  eq('binding t.cap1m (rows per leaf at 3-byte rowids)', B['t.cap1m'], String(Math.floor((U - 8) / (1 + 3 + P + 2))));
  const big = M.treeHeight({ pageSize: 4096, reserved: 0, rows: 1e9, payload: 100 });
  eq('binding t.h1b', B['t.h1b'], String(big.height));
  ok('a billion rows is one level more than a million', big.height === h + 1);
  const ov = M.treeHeight({ pageSize: 4096, reserved: 0, rows: 1000, payload: 5000 });
  ok('5000-byte rows spill to overflow pages', ov.overflow && ov.ovPerRow === 1 && ov.lookupReads === ov.height + 1);
}

/* 5. bytecode: the interpreter follows the captured programs */
{
  const p = M.vdbeRun('point'), s = M.vdbeRun('scan'), x = M.vdbeRun('index'), w = M.vdbeRun('insert');
  eq('point: every listed instruction runs once', p.steps, M.PROGRAMS.point.code.length);
  eq('point result', p.out[0][0], 'item-7');
  eq('point pages = tree depth', p.pageReads, 2);
  const want = M.demoRows(40).filter(r => r[1] > 200);
  eq('scan output = rows with qty > 200', JSON.stringify(s.out), JSON.stringify(want));
  // scan steps: 3 prologue (Init, Transaction+Integer, Goto) + OpenRead + Rewind + per row (Column, Le, Next) + 3 per match + Halt
  const scanSteps = 4 + 1 + 1 + 40 * 3 + want.length * 3 + 1;
  eq('scan step count by hand', s.steps, scanSteps);
  eq('binding v.scanSteps', B['v.scanSteps'], String(scanSteps));
  eq('binding v.scanRows', B['v.scanRows'], String(want.length));
  eq('scan pages: root + 2 leaves', s.pageReads, 3);
  eq('index result', x.out[0][0], 'item-10');
  eq('index pages: 1 index leaf + 2 table pages', x.pageReads, 3);
  eq('insert assigns rowid 41', w.newRow.rowid, 41);
  eq('bindings v.pointSteps/v.idxSteps', [B['v.pointSteps'], B['v.idxSteps']].join(), [p.steps, x.steps].join());
}

/* 6. crash anywhere: honest disks never tear; lying disks do */
{
  for (const [mode, sync] of [['journal', 'full'], ['wal', 'full'], ['wal', 'normal']]) {
    const sw = M.crashSweep(mode, { sync });
    ok(`${mode}/${sync}: no torn state at any cut`, sw.every(r => r.outcomes.torn === 0));
    ok(`${mode}/${sync}: cases = 2^pending (x2 after an unlink)`, sw.every(r => r.cases === (1 << r.pendingIds.length) * (r.steps.slice(0, r.cut).some(s => s.kind === 'delete') ? 2 : 1)));
    eq(`${mode}/${sync}: before any step only the old version`, sw[0].outcomes.old, 1);
  }
  eq('binding j.tornHonest', B['j.tornHonest'], '0');
  const lies = M.crashSweep('journal', { lies: true });
  ok('journal with a lying disk tears once database pages are written', lies.slice(0, 5).every(r => r.outcomes.torn === 0) && lies[5].outcomes.torn > 0);
  eq('binding j.tornLies', B['j.tornLies'], String(Math.max(...lies.map(r => r.outcomes.torn))));
  const fullAfter = M.crashSweep('wal', { sync: 'full' }).filter(r => r.acked);
  ok('WAL FULL: once acknowledged, always the new version', fullAfter.every(r => r.outcomes.old === 0 && r.outcomes.torn === 0));
  const normal = M.crashSweep('wal', { sync: 'normal' });
  ok('WAL NORMAL: an acknowledged commit can be lost before the checkpoint sync', normal.some(r => r.acked && r.lostCommit > 0));
}

/* 7. WAL: a real -wal file and the reader simulation */
{
  const w = M.parseWal(FX('two-commits.db-wal'));
  ok('fixture WAL header checksum', w.hdr.headerOk);
  eq('fixture WAL magic (little-endian checksums)', w.hdr.magic, M.CONST.WAL_MAGIC_LE);
  eq('fixture WAL valid frames', w.validFrames, 2);
  ok('every frame carries the header salts', w.frames.every(f => f.salt1 === w.hdr.salt1 && f.salt2 === w.hdr.salt2));
  const bad = FX('two-commits.db-wal'); bad[32 + 24 + 100] ^= 1;
  eq('flipping one byte of frame 1 invalidates both frames', M.parseWal(bad).validFrames, 0);
  eq('fixture db header bytes 18/19 = 2 in WAL mode', M.parseHeader(FX('two-commits.db')).writeVer, 2);
  eq('binding w.frame4096', B['w.frame4096'], fmt(24 + 4096));
  eq('binding w.autoMiB', B['w.autoMiB'], M.fmt((32 + 1000 * 4120) / 1048576, 1, 'en'));
  // reader from t=20 to t=160, 20 pages per tick: the log never rewinds while the reader holds it,
  // and one more commit lands before the checkpoint after the reader ends
  const pinned = 20 * (20 + (160 - 20) + 1);
  eq('binding w.pinFrames', B['w.pinFrames'], fmt(pinned));
  eq('binding w.pinMB', B['w.pinMB'], M.fmt((32 + pinned * 4120) / 1e6, 1, 'en'));
  const idle = M.readerSim({ mode: 'wal', longReader: false });
  eq('without a long reader the WAL tops out at the autocheckpoint', idle.maxWalFrames, 1000);
  eq('binding l.busy = reader duration in rollback mode', B['l.busy'], String(160 - 20));
}

/* 8. locks */
{
  ok('many SHARED at once', M.lockCompatible('SHARED', 'SHARED'));
  ok('SHARED next to RESERVED', M.lockCompatible('RESERVED', 'SHARED'));
  ok('only one RESERVED', !M.lockCompatible('RESERVED', 'RESERVED'));
  ok('PENDING admits no new SHARED', !M.lockCompatible('PENDING', 'SHARED'));
  ok('EXCLUSIVE excludes all', M.LOCKS.every(l => l === 'UNLOCKED' || !M.lockCompatible('EXCLUSIVE', l)));
}

/* 9. copy, bindings and registry */
{
  const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
  const Z = load('zh'), E = load('en');
  eq('zh and en have the same keys', JSON.stringify(Object.keys(Z).sort()), JSON.stringify(Object.keys(E).sort()));
  const cjk = Object.entries(E).filter(([k, v]) => /[㐀-鿿]/.test(String(v)));
  eq('no CJK in English copy', cjk.map(e => e[0]).join(','), '');
  const zh = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
  for (const k of Object.keys(B)) ok(`binding ${k} used in the Chinese text`, zh.includes(`{=${k}}`));
  ok('content.zh.md is 26,000–32,000 characters', zh.length >= 26000 && zh.length <= 32000, zh.length);
  const R = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  for (const l of ['zh', 'en']) {
    const md = fs.readFileSync(path.join(DIR, `content.${l}.md`), 'utf8');
    eq(`REGISTRY title = ${l} hero`, R.title[l], (md.match(/^# (.+?) \{#hero\}$/m) || [])[1]);
    eq(`REGISTRY desc = ${l} front matter`, R.desc[l], (md.match(/^desc: (.+)$/m) || [])[1]);
  }
  // hand-typed byte listings in the copy must equal the real files and captured programs
  const fruitB = FX('fruit.db');
  for (const [l, C] of [['zh', Z], ['en', E]]) {
    const hexBytes = C['ch2.hex'].split('\n').map(line => line.slice(10, 50).replace(/\s+/g, '')).join('');
    eq(`${l} ch2.hex = first 100 bytes of fruit.db`, hexBytes, Buffer.from(fruitB.slice(0, 100)).toString('hex'));
    const cellBytes = C['ch3.cell'].split('\n').map(line => line.slice(0, 18).trim()).join(' ').replace(/\s+/g, ' ').trim();
    const p2 = fruitB.slice(512, 1024), off = M.parsePage(p2, 2).ptrs[0];
    eq(`${l} ch3.cell = the apple cell in fruit.db`, cellBytes, M.hexStr(p2.slice(off, off + 12)));
    const listed = C['ch5.code'].split('\n').slice(1).map(line => line.trim().split(/\s+/).slice(0, 2).join(' '));
    eq(`${l} ch5.code = PROGRAMS.point`, listed.join('|'), M.PROGRAMS.point.code.map(r => r[0] + ' ' + r[1]).join('|'));
  }
  ok('at most 6 concepts + 1 frontier', R.concepts.length <= 7);
  ok('every concept id is product-prefixed', R.concepts.every(c => c.id.startsWith('sqlite-')));
  const reg = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  const taken = new Map();
  for (const [id, c] of Object.entries(reg.concepts)) {
    if (id.startsWith('sqlite-')) continue;
    for (const l of ['zh', 'en']) for (const a of ((c.aliases || {})[l] || [])) taken.set(a.toLowerCase(), id);
    for (const l of ['zh', 'en']) if (c.title && c.title[l]) taken.set(c.title[l].toLowerCase(), id);
  }
  // atlas/data.js aliases too
  const atlasSrc = fs.readFileSync(path.join(ROOT, 'atlas', 'data.js'), 'utf8');
  for (const m of atlasSrc.matchAll(/\{"id":"([^"]+)"[^\n]*?"aliases":\{"zh":\[([^\]]*)\],"en":\[([^\]]*)\]/g)) {
    if (m[1].startsWith('sqlite-')) continue;
    for (const a of JSON.parse('[' + [m[2], m[3]].filter(Boolean).join(',') + ']')) taken.set(String(a).toLowerCase(), m[1]);
  }
  for (const c of R.concepts) {
    ok(`${c.id}: id is new`, !(c.id in reg.concepts) || reg.concepts[c.id].page === R.slug);
    for (const l of ['zh', 'en']) {
      ok(`${c.id}: ≤ 8 ${l} aliases`, c.aliases[l].length <= 8);
      for (const a of c.aliases[l]) ok(`${c.id}: alias "${a}" not taken`, !taken.has(a.toLowerCase()), taken.get(a.toLowerCase()));
    }
  }
  for (const id of ['pg-nbtree-lehman-yao', 'pg-wal-full-page-writes', 'pg-mvcc-snapshot', 'pg-query-pipeline', 'v8-ignition-bytecode', 'io-stack', 'binary-search', 'block-device-lba-sectors', 'fork-copy-on-write', 'hashing'])
    ok(`must-link concept ${id} exists`, id in reg.concepts);
}

console.log(`models: ${n - fails}/${n} passed`);
process.exit(fails ? 1 : 0);
