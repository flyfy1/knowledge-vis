'use strict';
// Model tests for "How Kafka Turns a Stream into a Log": independent checks of every model and of every number
// the prose states (re-derived here, not copied), copy parity, language hygiene and REGISTRY.json collisions.
// Run: node computing/software/how-kafka-stores-a-stream/tests/models.cjs
const path = require('path'), fs = require('fs'), vm = require('vm');
const DIR = path.join(__dirname, '..'), ROOT = path.join(DIR, '..', '..', '..');
const M = require(path.join(DIR, 'models.js'));
const BRAW = require(path.join(DIR, 'bindings.cjs'))(M);
const READ = new Set();
const B = new Proxy(BRAW, { get(t, k) { READ.add(k); return t[k]; } });

let n = 0, fails = 0;
function check(name, got, want) { n++; if (got !== want) { fails++; console.error(`FAIL ${name}: got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); } }
function ok(name, cond, info) { n++; if (!cond) { fails++; console.error(`FAIL ${name}${info ? ': ' + info : ''}`); } }
const en = (x, d) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const bytes = s => Array.from(Buffer.from(s, 'utf8'));

/* ── 1. primitives against outside reference values ── */
check('CRC32C check value of "123456789" (RFC 3720 / iSCSI)', M.crc32c(bytes('123456789')), 0xE3069283);
check('CRC32C of empty input', M.crc32c([]), 0);
// murmur2 vectors from Kafka's UtilsTest (taken from memory; an independent implementation could not match by chance)
for (const [s, want] of [['21', -973932308], ['foobar', -790332482], ['a-little-bit-long-string', -985981536],
  ['a-little-bit-longer-string', -1486304829], ['lkjh234lh9fiuh90y23oiuhsafujhadof229phr9h19h89h8', -58897971]]) check('murmur2 ' + s, M.murmur2(bytes(s)), want);
check('murmur2 abc', M.murmur2([97, 98, 99]), 479470107);
// zigzag varints (protobuf rules)
check('zigzag 0,-1,1,-2,2', [0, -1, 1, -2, 2].map(M.zigzag).join(), '0,1,2,3,4');
check('varint(-1) is one byte 0x01', M.varint(-1).join(), '1');
check('varint(300) = d8 04', M.varint(300).map(M.hex2).join(' '), 'd8 04');
let rt = true; for (let v = -70000; v <= 70000; v += 37) { const e = M.varint(v); const d = M.readVarint(e, 0); if (d.value !== v || d.next !== e.length) rt = false; }
ok('varint round trip -70000..70000', rt);

/* ── 2. ch3: the v2 batch ── */
{
  const fieldsSum = M.HEADER_FIELDS.reduce((s, f) => s + f[1], 0);
  check('header = sum of 13 fields = 61', [M.HEADER_FIELDS.length, fieldsSum, M.CONST.RECORD_BATCH_OVERHEAD].join(), '13,61,61');
  // record 0 by hand: attr 1 + tsDelta 1 + offsetDelta 1 + keyLen 1 + key 7 + valueLen(100 -> zigzag 200 -> 2 bytes) + 100 + headers 1
  const body = 1 + 1 + 1 + 1 + 7 + 2 + 100 + 1, rec0 = M.varint(body).length + body;
  const b10 = M.encodeBatch({ count: 10, valueLen: 100 });
  check('record 0 = 116 bytes (derived by hand)', b10.recordBytes[0], rec0);
  // records i = 1..9 have the same sizes (deltas < 64 fit one byte)
  const total = 61 + 10 * rec0;
  check('batch of 10 = 61 + 10 x record', b10.size, total);
  const d = M.decodeBatch(b10.bytes);
  check('decoded: magic, count, batchLength', [d.magic, d.count, d.batchLength].join(), [2, 10, total - 12].join());
  ok('decoded CRC32C verifies', d.crcOk);
  check('decoded record 3', [d.records[3].offsetDelta, d.records[3].tsDelta, d.records[3].key, d.records[3].value.length].join(), '3,3,user-42,100');
  ok('decoder consumed exactly the batch', d.end === b10.size);
  const tampered = b10.bytes.slice(); tampered[100] ^= 1;
  ok('flipping a record bit breaks the CRC', !M.decodeBatch(tampered).crcOk);
  const moved = b10.bytes.slice(); moved[7] = 99; moved[15] = 7;
  ok('rewriting baseOffset and leader epoch keeps the CRC valid', M.decodeBatch(moved).crcOk);
  const nullKey = M.decodeBatch(M.encodeBatch({ key: null, count: 2, valueLen: 5 }).bytes);
  check('null key decodes as null', nullKey.records[1].key, null);
  const v1 = 10 * (12 + 22 + 7 + 100);
  check('old v1 size of the same 10', b10.v1Size, v1);
  const b1 = M.encodeBatch({ count: 1, valueLen: 100 });
  check('single-record batch 177 vs v1 141', [b1.size, b1.v1Size].join(), [61 + rec0, 12 + 22 + 7 + 100].join());
  ok('v2 loses on a single record, wins on 10', b1.size > b1.v1Size && b10.size < b10.v1Size);
  check('binding ch3.hdr', B['ch3.hdr'], String(fieldsSum));
  check('binding ch3.rec0', B['ch3.rec0'], String(rec0));
  check('binding ch3.b10', B['ch3.b10'], en(total, 0));
  check('binding ch3.v10', B['ch3.v10'], en(v1, 0));
  check('binding ch3.b1 / v1', [B['ch3.b1'], B['ch3.v1']].join(), [61 + rec0, 141].join());
  check('binding ch3.ovh10', B['ch3.ovh10'], en((total - 10 * 107) / 10, 1));
  check('binding ch3.v1ovh', B['ch3.v1ovh'], '34');
  check('binding ch3.save10', B['ch3.save10'], en((1 - total / v1) * 100, 0));
  check('binding ch3.crc matches decoded CRC', B['ch3.crc'], '0x' + d.crc.toString(16).toUpperCase().padStart(8, '0'));
  // partitioner, re-derived with a plain loop
  const part = (k, p) => (M.murmur2(bytes(k)) & 0x7fffffff) % p;
  check('binding ch3.p42', B['ch3.p42'], String(part('user-42', 6)));
  const movedFrac = (p, q) => { let m = 0; for (let i = 0; i < 1000; i++) if (part('user-' + i, p) !== part('user-' + i, q)) m++; return m / 1000; };
  check('binding ch3.move7', B['ch3.move7'], en(movedFrac(6, 7) * 100, 0));
  check('binding ch3.move12', B['ch3.move12'], en(movedFrac(6, 12) * 100, 0));
  ok('6->12 moves about half the keys (h mod 12 keeps h mod 6 half the time)', Math.abs(movedFrac(6, 12) - 0.5) < 0.05);
  check('binding ch3.batchKiB', B['ch3.batchKiB'], '16');
}

/* ── 3. ch2: segments and the sparse index ── */
{
  const log = M.buildLog({ valueLen: 100, segBytes: 65536, interval: 4096 });
  const per = Math.floor(65536 / log.batchSize);
  check('batches per toy segment = floor(64 KiB / batch)', log.segs[0].batches.length, per);
  check('segment count = ceil(200 batches / per)', log.segs.length, Math.ceil(200 / per));
  ok('every segment within segment.bytes', log.segs.every(s => s.size <= 65536));
  let allGood = true, maxSteps = 0;
  for (let target = 0; target < 2000; target++) {
    const L = M.lookup(log, target);
    if (!L.hit || L.hit.base > target || L.hit.last < target || L.startPos > L.hit.pos) allGood = false;
    if (L.seg.base > target) allGood = false;
    maxSteps = Math.max(maxSteps, L.steps);
  }
  ok('lookup finds the right batch for all 2,000 offsets', allGood);
  ok('binary search depth bounded by log2', maxSteps <= Math.ceil(Math.log2(log.segs[0].index.length + 1)));
  const L = M.lookup(log, 1234), seg = log.segs.find(s => s.base <= 1234 && s === L.seg);
  const target = seg.batches.find(b => b.base <= 1234 && b.last >= 1234);
  const fullScan = seg.batches.indexOf(target) + 1;
  check('binding ch2.file', B['ch2.file'], String(seg.base).padStart(20, '0') + '.log');
  check('binding ch2.full', B['ch2.full'], String(fullScan));
  check('binding ch2.segs / entries / steps / scanned', [B['ch2.segs'], B['ch2.entries'], B['ch2.steps'], B['ch2.scanned']].join(), [log.segs.length, seg.index.length, L.steps, L.scanned].join());
  ok('index saves work on the default lookup', L.scanned < fullScan);
  check('binding ch2.batch', B['ch2.batch'], en(61 + 10 * 116, 0));
  const entries = 2 ** 30 / 2 ** 12;
  check('binding ch2.realEntries', B['ch2.realEntries'], en(entries, 0));
  check('binding ch2.realIdxMiB', B['ch2.realIdxMiB'], String(entries * 8 / 2 ** 20));
  check('binding ch2.realSteps', B['ch2.realSteps'], String(Math.floor(Math.log2(entries)) + 1));
  ok('a full segment\'s index fits the 10 MiB preallocation', entries * 8 <= M.CONST.INDEX_MAX_BYTES);
  check('binding ch2.segGiB / intervalKiB / idxMaxMiB / retDays', [B['ch2.segGiB'], B['ch2.intervalKiB'], B['ch2.idxMaxMiB'], B['ch2.retDays']].join(),
    [2 ** 30 / 2 ** 30, 4096 / 1024, 10485760 / 2 ** 20, 168 / 24].join());
}

/* ── 4. ch4: copies ── */
{
  check('binding ch4.ratio = 600 MB/s / 100 KB/s', B['ch4.ratio'], en(600 * 1000 / 100, 0));
  check('binding ch4.tlsCopy = 5 consumers x 100 MB/s x 2 CPU copies', B['ch4.tlsCopy'], en(5 * 100 * 2, 0));
  check('binding ch4.sendCopy', B['ch4.sendCopy'], '0');
  check('binding ch4.coldLagGB = 60 min x 60 s x 100 MB / 1024', B['ch4.coldLagGB'], en(60 * 60 * 100 / 1024, 1));
  check('binding ch4.coldDisk', B['ch4.coldDisk'], '100');
  ok('read+write and TLS both cost 2 CPU copies, sendfile none', M.PATHS.rw.cpuCopies === 2 && M.PATHS.tls.cpuCopies === 2 && M.PATHS.send.cpuCopies === 0);
  const warm = M.fetchPath({ mode: 'send', consumers: 5, mbps: 100, lagMin: 5, cacheGB: 32 });
  ok('5 minutes at 100 MB/s (29.3 GB) still fits a 32 GB cache', !warm.cold && warm.diskReadMBps === 0);
}

/* ── 5. ch6: replication ── */
{
  const crash = []; for (let t = 2; t <= 16; t++) crash.push(t);
  const T = M.replTable(crash);
  check('table size = 3 acks x 3 minIsr x 2 x 3 lagging x 15', T.length, 3 * 3 * 2 * 3 * 15);
  let subset = true, cleanOffline = true;
  for (const acks of ['0', '1', 'all']) for (const minIsr of [1, 2, 3]) for (const unclean of [false, true]) for (const lagging of [0, 1, 2]) for (const crashAt of crash) {
    const s = M.replSim({ acks, minIsr, unclean, lagging, crashAt });
    if (!s.lost.every(o => s.acked.includes(o))) subset = false;
    if (s.offline && s.lost.length) cleanOffline = false;
    if (acks === 'all' && !unclean && s.lost.length) cleanOffline = false;
  }
  ok('lost records are always acknowledged ones', subset);
  ok('acks=all with clean election never loses; offline never loses', cleanOffline);
  const cnt = f => T.filter(f).length;
  check('binding ch6.cases', B['ch6.cases'], '45');
  check('binding ch6.all', B['ch6.all'], en(T.length, 0));
  check('binding ch6.a1loss', B['ch6.a1loss'], String(cnt(r => r.acks === '1' && r.minIsr === 1 && !r.unclean && r.lost > 0)));
  check('binding ch6.a1lossU', B['ch6.a1lossU'], String(cnt(r => r.acks === '1' && r.minIsr === 1 && r.unclean && r.lost > 0)));
  check('binding ch6.aAll1U', B['ch6.aAll1U'], String(cnt(r => r.acks === 'all' && r.minIsr === 1 && r.unclean && r.lost > 0)));
  check('binding ch6.aAll1off', B['ch6.aAll1off'], String(cnt(r => r.acks === 'all' && r.minIsr === 1 && !r.unclean && r.offline)));
  check('binding ch6.aAll2loss = 0', B['ch6.aAll2loss'], '0');
  check('binding ch6.aAll2rej', B['ch6.aAll2rej'], String(cnt(r => r.acks === 'all' && r.minIsr === 2 && !r.unclean && r.rejected > 0)));
  check('binding ch6.aAll3rej', B['ch6.aAll3rej'], String(cnt(r => r.acks === 'all' && r.minIsr === 3 && !r.unclean && r.rejected > 0)));
  // hand-derived: both stalled from tick 4, dropped at tick 7 (7 - 3 > 3); acks=1 loses only in cases with a live leader
  check('acks=1 losses = 45 minus the offline cases (both stalled, crash >= 7)', Number(B['ch6.a1loss']), 45 - (16 - 7 + 1));
  check('acks=all, minIsr=3: refusals once one follower is dropped (2 lagging states x crash >= 7)', Number(B['ch6.aAll3rej']), 2 * (16 - 7 + 1));
  const d1 = M.replSim({ acks: '1', minIsr: 1, unclean: false, lagging: 0, crashAt: 10 });
  check('default lab: acks=1 crash at 10 loses offset 9 only', d1.lost.join(), '9');
  check('binding ch6.d1lost', B['ch6.d1lost'], '1');
  const dU = M.replSim({ acks: 'all', minIsr: 1, unclean: true, lagging: 2, crashAt: 16 });
  // B stalled at tick 4 after fetching what the leader had at tick 3 (offsets 0,1): LEO 2; acked 0..15; lost 2..15
  check('worst case: new leader B has LEO 2', dU.newLeo, 2);
  check('worst case: lost = 16 - 2', dU.lost.length, 16 - 2);
  check('worst case is the maximum loss over the whole table', dU.lost.length, Math.max(...T.map(r => r.lost)));
  check('binding ch6.dUtick / dUlost / dUleo', [B['ch6.dUtick'], B['ch6.dUlost'], B['ch6.dUleo']].join(), '16,14,2');
  const slow = M.replSim({ acks: 'all', minIsr: 1, unclean: false, lagging: 1, crashAt: 7 });
  ok('C stalls: offsets 2..5 (ticks 3..6) acknowledged only after C is dropped at tick 7', slow.ticks[5].hw === 2 && slow.ticks[6].isr.join() === 'A,B' && slow.acked.includes(5));
}

/* ── 6. ch8: idempotence ── */
{
  let allClean = true;
  for (const fault of ['ack', 'req']) for (const inflight of [1, 5]) for (let j = 1; j <= 5; j++) {
    if (!M.idemSim({ idem: true, fault, which: j, inflight }).clean) allClean = false;
    const off = M.idemSim({ idem: false, fault, which: j, inflight });
    if (fault === 'ack') check(`no idem, lost reply j=${j} inflight ${inflight}: one duplicate, no reordering`, [off.dups, off.inversions].join(), '1,0');
    if (fault === 'req') check(`no idem, lost request j=${j} inflight ${inflight}: inversions`, off.inversions, inflight === 5 ? 5 - j : 0);
  }
  ok('idempotence leaves 1 2 3 4 5 in every case', allClean);
  check('binding ch8.dupLog', B['ch8.dupLog'], '1 2 3 4 5 2');
  check('binding ch8.reoLog', B['ch8.reoLog'], '1 3 4 5 2');
  check('binding ch8.reoInv', B['ch8.reoInv'], String(5 - 2));
  check('binding ch8.window', B['ch8.window'], '5');
  check('binding ch7.offParts', B['ch7.offParts'], '50');
}

/* ── 7. ch9: compaction against a brute-force reference ── */
{
  const ref = (act, tomb, hor) => {
    const recs = M.stream({ tombstone: tomb });
    return recs.filter(r => {
      if (r.off >= act) return true;
      const later = recs.some(q => q.key === r.key && q.off > r.off && q.off < act);
      if (later) return false;
      return !(r.value === null && hor);
    }).map(r => r.off).join();
  };
  let same = true;
  for (let act = 6; act <= 23; act++) for (const tomb of [false, true]) for (const hor of [false, true])
    if (M.compact({ activeFrom: act, tombstone: tomb, horizonPassed: hor }).keptOffsets.join() !== ref(act, tomb, hor)) same = false;
  ok('compaction equals the brute-force reference for every lab setting', same);
  const c = M.compact({ activeFrom: 18 });
  const keys = new Set(M.STREAM_KEYS.slice(0, 18));
  check('binding ch9.keys', B['ch9.keys'], String(keys.size));
  check('binding ch9.kept = keys + active', B['ch9.kept'], String(keys.size + (24 - 18)));
  check('binding ch9.saved (all records 40 B)', B['ch9.saved'], en((1 - (keys.size + 6) / 24) * 100, 0));
  check('binding ch9.n', B['ch9.n'], '24');
  ok('A at 16 kept although A reappears in the active segment', c.keptOffsets.includes(16) && M.STREAM_KEYS[16] === 'A' && M.STREAM_KEYS[19] === 'A');
  ok('tombstone at 18 is in the active segment by default (no effect)', M.compact({ activeFrom: 18, tombstone: true }).keptOffsets.join() === c.keptOffsets.join());
  check('binding ch9.dirty / delH', [B['ch9.dirty'], B['ch9.delH']].join(), '50,24');
}

/* ── 8. copy, parity, language, registry ── */
{
  const load = l => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(DIR, `copy.${l}.js`), 'utf8'), ctx); return ctx.window.ESSAY_COPY[l]; };
  const Z = load('zh'), E = load('en');
  const kz = Object.keys(Z).sort(), ke = Object.keys(E).sort();
  check('zh and en have the same keys', kz.join('|'), ke.join('|'));
  const CJK = /[　-〿㐀-鿿＀-￯]/;
  const leak = ke.filter(k => CJK.test(E[k]));
  ok('no CJK in English copy', !leak.length, leak.slice(0, 5).join(', '));
  const unfilled = kz.filter(k => /\{=/.test(Z[k]) || /\{=/.test(E[k]));
  ok('every {=binding} filled', !unfilled.length, unfilled.join(', '));
  const app = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  const used = [...app.matchAll(/\bt\('([\w.]+)'/g)].map(m => m[1]).filter(k => !k.endsWith('.'));
  const missing = used.filter(k => Z[k] == null);
  ok('every literal key app.js uses exists', !missing.length, missing.join(', '));
  const reg = JSON.parse(fs.readFileSync(path.join(DIR, 'REGISTRY.json'), 'utf8'));
  ok('at most 6 concepts + frontier', reg.concepts.length <= 7);
  ok('all ids product-prefixed', reg.concepts.every(c => c.id.startsWith('kafka-')));
  ok('at most 8 aliases per language', reg.concepts.every(c => c.aliases.zh.length <= 8 && c.aliases.en.length <= 8));
  const norm = s => String(s).toLowerCase().replace(/\s+/g, ' ').trim();
  const site = JSON.parse(fs.readFileSync(path.join(ROOT, 'site-registry.json'), 'utf8'));
  const taken = new Map();
  const SLUG = path.basename(DIR);
  for (const [id, c] of Object.entries(site.concepts)) { if (c.page === SLUG) continue; taken.set(id, id); for (const l of ['zh', 'en']) for (const a of ((c.aliases || {})[l] || [])) taken.set(norm(a), id); }
  const walk = d => { for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    if (f.name.startsWith('.') || f.name === 'node_modules') continue;
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name === 'REGISTRY.json' && path.dirname(p) !== DIR) { try { for (const c of JSON.parse(fs.readFileSync(p, 'utf8')).concepts || []) { taken.set(c.id, c.id); for (const l of ['zh', 'en']) for (const a of ((c.aliases || {})[l] || [])) taken.set(norm(a), c.id); } } catch (e) { /* not JSON */ } }
  } };
  walk(ROOT);
  const atlas = fs.readFileSync(path.join(ROOT, 'atlas', 'data.js'), 'utf8');
  const atlasCtx = { window: {} }; vm.runInNewContext(atlas, atlasCtx);
  const otherNode = id => atlasCtx.window.ATLAS.nodes.some(nd => nd.id === id && !String(nd.source).startsWith('../' + path.relative(ROOT, DIR) + '/'));
  const clashes = [];
  const seen = new Set();
  for (const c of reg.concepts) {
    if (taken.has(c.id) || otherNode(c.id)) clashes.push('id ' + c.id);
    if ((site.concepts[c.id] || {}).page !== SLUG) clashes.push('id not registered to this page: ' + c.id);
    for (const l of ['zh', 'en']) for (const a of c.aliases[l]) { const k = norm(a); if (taken.has(k)) clashes.push(`${a} (${taken.get(k)})`); if (seen.has(l + k)) clashes.push('dup ' + a); seen.add(l + k); }
  }
  ok('no id or alias collides with the registry, atlas or other drafts', !clashes.length, clashes.join(', '));
  const zhMd = fs.readFileSync(path.join(DIR, 'content.zh.md'), 'utf8');
  const enMd = fs.readFileSync(path.join(DIR, 'content.en.md'), 'utf8');
  const hero = md => (md.match(/^# (.+?) \{#hero\}/m) || [])[1];
  const desc = md => (md.match(/^desc: (.+)$/m) || [])[1];
  check('REGISTRY zh title = hero', reg.title.zh, hero(zhMd));
  check('REGISTRY en title = hero', reg.title.en, hero(enMd));
  check('REGISTRY zh desc = front matter', reg.desc.zh, desc(zhMd));
  check('REGISTRY en desc = front matter', reg.desc.en, desc(enMd));
  const pj = JSON.parse(fs.readFileSync(path.join(DIR, 'page.json'), 'utf8'));
  ok('page.json status is live (registered)', pj.status === 'live');
  ok('provenance names Claude, not another author', /Claude/.test(pj.provenanceNote.en) && !/Antigravity/.test(JSON.stringify(pj)));
}

const unchecked = Object.keys(BRAW).filter(k => !READ.has(k));
ok('every prose binding is checked by a test', !unchecked.length, unchecked.join(', '));

console.log(`${n - fails}/${n} checks passed`);
if (fails) process.exit(1);
