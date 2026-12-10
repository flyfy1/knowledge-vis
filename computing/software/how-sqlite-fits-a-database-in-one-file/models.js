/* Pure deterministic models for "How SQLite Fits a Whole Database in One File".
   UMD module: window.SqliteModels in the browser, require('./models.js') in Node. No dependencies.
   The file-format code follows sqlite.org/fileformat2.html and is checked byte for byte against the
   sqlite3 binary by tools/crosscheck.cjs (append-order inserts; see BRIEF.md for what is not modelled). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SqliteModels = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const CONST = {
    HEADER_BYTES: 100,          // database header, fileformat2 §1.3
    MAGIC: 'SQLite format 3\u0000',
    MIN_PAGE: 512, MAX_PAGE: 65536, DEFAULT_PAGE: 4096,
    LEAF_HDR: 8, INTERIOR_HDR: 12,
    MAX_FRAC: 64, MIN_FRAC: 32, LEAF_FRAC: 32,   // header bytes 21..23, fixed values
    SCHEMA_FORMAT: 4,
    UTF8: 1,
    VERSION_NUMBER: 3054000,    // the sqlite3 used for the crosscheck (3.54.0, macOS build)
    APPLE_RESERVED: 12,         // reserved bytes per page written by that build (header byte 20)
    WAL_HDR: 32, WAL_FRAME_HDR: 24,
    WAL_MAGIC_LE: 0x377f0682, WAL_MAGIC_BE: 0x377f0683, WAL_VERSION: 3007000,
    WAL_AUTOCHECKPOINT: 1000,   // default wal_autocheckpoint, in pages
    FLAG: { INTERIOR_INDEX: 0x02, INTERIOR_TABLE: 0x05, LEAF_INDEX: 0x0a, LEAF_TABLE: 0x0d }
  };

  /* ── formatting ── */
  function fmt(x, d, locale) {
    if (!isFinite(x)) return '∞';
    const dec = d == null ? 0 : d;
    return Number(x).toLocaleString(locale === 'zh' ? 'zh-CN' : 'en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  const hex2 = b => (b < 16 ? '0' : '') + b.toString(16);
  const hexStr = bytes => Array.from(bytes, hex2).join(' ');
  function utf8(str) {
    if (typeof TextEncoder !== 'undefined') return Array.from(new TextEncoder().encode(String(str)));
    return Array.from(Buffer.from(String(str), 'utf8'));
  }

  function utf8Decode(arr) {
    if (typeof TextDecoder !== 'undefined') return new TextDecoder().decode(new Uint8Array(arr));
    return Buffer.from(arr).toString('utf8');
  }

  /* ── varint (fileformat2 §1.6): big-endian, 7 bits per byte, the 9th byte carries 8 bits ── */
  function varint(v) {
    let n = BigInt(v);
    if (n < 0n) n += 1n << 64n;
    if (n > 0x00ffffffffffffffn) {           // needs 9 bytes
      const out = new Array(9);
      out[8] = Number(n & 0xffn); n >>= 8n;
      for (let i = 7; i >= 0; i--) { out[i] = Number(n & 0x7fn) | 0x80; n >>= 7n; }
      return out;
    }
    const tmp = [];
    do { tmp.push(Number(n & 0x7fn)); n >>= 7n; } while (n > 0n);
    tmp.reverse();
    for (let i = 0; i < tmp.length - 1; i++) tmp[i] |= 0x80;
    return tmp;
  }
  function readVarint(bytes, off) {
    let v = 0n;
    for (let i = 0; i < 8; i++) {
      const b = bytes[off + i];
      v = (v << 7n) | BigInt(b & 0x7f);
      if (!(b & 0x80)) return { value: Number(v), len: i + 1 };
    }
    v = (v << 8n) | BigInt(bytes[off + 8]);
    return { value: Number(v), len: 9 };
  }

  /* ── record format (fileformat2 §2.1): serial types ── */
  const INT_SIZES = [[1, 1], [2, 2], [3, 3], [4, 4], [5, 6], [6, 8]];
  function serialType(v) {
    if (v === null || v === undefined) return { type: 0, size: 0, kind: 'null' };
    if (typeof v === 'number' && Number.isInteger(v)) {
      if (v === 0) return { type: 8, size: 0, kind: 'zero' };
      if (v === 1) return { type: 9, size: 0, kind: 'one' };
      for (const [t, sz] of INT_SIZES) {
        const lim = 2 ** (8 * sz - 1);
        if (v >= -lim && v < lim) return { type: t, size: sz, kind: 'int' };
      }
    }
    if (typeof v === 'number') return { type: 7, size: 8, kind: 'real' };
    if (v instanceof Uint8Array) return { type: 12 + 2 * v.length, size: v.length, kind: 'blob' };
    const n = utf8(v).length;
    return { type: 13 + 2 * n, size: n, kind: 'text' };
  }
  function serialBody(v, st) {
    if (st.size === 0) return [];
    if (st.kind === 'int') {
      let n = BigInt(v); if (n < 0n) n += 1n << BigInt(8 * st.size);
      const out = [];
      for (let i = st.size - 1; i >= 0; i--) out.push(Number((n >> BigInt(8 * i)) & 0xffn));
      return out;
    }
    if (st.kind === 'real') { const dv = new DataView(new ArrayBuffer(8)); dv.setFloat64(0, v); return Array.from(new Uint8Array(dv.buffer)); }
    if (st.kind === 'blob') return Array.from(v);
    return utf8(v);
  }
  // header size counts itself; it is a varint, so iterate until stable
  function encodeRecord(values) {
    const sts = values.map(serialType);
    const typeBytes = [].concat(...sts.map(s => varint(s.type)));
    let hs = typeBytes.length + 1;
    while (varint(hs).length + typeBytes.length !== hs) hs = varint(hs).length + typeBytes.length;
    const header = varint(hs).concat(typeBytes);
    const body = [].concat(...values.map((v, i) => serialBody(v, sts[i])));
    return { bytes: header.concat(body), headerLen: header.length, serialTypes: sts.map(s => s.type), parts: sts };
  }
  function decodeRecord(bytes) {
    const h = readVarint(bytes, 0); let p = h.len; const types = [];
    while (p < h.value) { const t = readVarint(bytes, p); types.push(t.value); p += t.len; }
    let q = h.value; const out = [];
    for (const t of types) {
      if (t === 0) out.push(null);
      else if (t === 8) out.push(0); else if (t === 9) out.push(1);
      else if (t >= 1 && t <= 6) {
        const sz = [0, 1, 2, 3, 4, 6, 8][t]; let n = 0n;
        for (let i = 0; i < sz; i++) n = (n << 8n) | BigInt(bytes[q + i]);
        if (n >= 1n << BigInt(8 * sz - 1)) n -= 1n << BigInt(8 * sz);
        out.push(Number(n)); q += sz;
      } else if (t === 7) { const dv = new DataView(new Uint8Array(bytes.slice(q, q + 8)).buffer); out.push(dv.getFloat64(0)); q += 8; }
      else if (t >= 12) {
        const n = t % 2 === 0 ? (t - 12) / 2 : (t - 13) / 2; const sl = bytes.slice(q, q + n);
        out.push(t % 2 ? utf8Decode(sl) : new Uint8Array(sl)); q += n;
      }
    }
    return { types, values: out };
  }

  /* ── payload spill (fileformat2 §1.6 "cell payload overflow") ── */
  function localPayload(P, U, isTable) {
    const X = isTable ? U - 35 : Math.floor((U - 12) * 64 / 255) - 23;
    if (P <= X) return { local: P, X, M: null, overflow: false };
    const M = Math.floor((U - 12) * 32 / 255) - 23;
    const K = M + ((P - M) % (U - 4));
    return { local: K <= X ? K : M, X, M, overflow: true };
  }

  /* ── table-leaf cell: varint payload size, varint rowid, payload[, first overflow page] ── */
  function tableLeafCell(rowid, record, U, nextPage) {
    const P = record.length, lp = localPayload(P, U, true);
    const head = varint(P).concat(varint(rowid));
    const cell = head.concat(record.slice(0, lp.local));
    const overflow = [];
    if (lp.overflow) {
      let rest = record.slice(lp.local), pg = nextPage;
      const first = pg;
      while (rest.length) { const chunk = rest.slice(0, U - 4); rest = rest.slice(U - 4); overflow.push({ pgno: pg, data: chunk, next: rest.length ? pg + 1 : 0 }); pg++; }
      cell.push((first >>> 24) & 255, (first >>> 16) & 255, (first >>> 8) & 255, first & 255);
    }
    return { bytes: cell, rowid, payload: P, local: lp.local, headLen: head.length, overflow };
  }

  /* ── page images ── */
  function put16(a, o, v) { a[o] = (v >> 8) & 255; a[o + 1] = v & 255; }
  function put32(a, o, v) { a[o] = (v >>> 24) & 255; a[o + 1] = (v >>> 16) & 255; a[o + 2] = (v >>> 8) & 255; a[o + 3] = v & 255; }
  function get16(a, o) { return (a[o] << 8) | a[o + 1]; }
  function get32(a, o) { return ((a[o] << 24) >>> 0) + (a[o + 1] << 16) + (a[o + 2] << 8) + a[o + 3]; }
  // Cells are placed from the end of the usable area downwards, in insertion order (allocateSpace).
  function pageImage(o) {
    const pg = new Array(o.pageSize).fill(0);
    const hOff = o.pgno === 1 ? CONST.HEADER_BYTES : 0;
    const interior = o.flag === CONST.FLAG.INTERIOR_TABLE || o.flag === CONST.FLAG.INTERIOR_INDEX;
    const hl = interior ? CONST.INTERIOR_HDR : CONST.LEAF_HDR;
    let top = o.usable;
    const ptrs = [];
    for (const c of o.cells) { top -= c.length; for (let i = 0; i < c.length; i++) pg[top + i] = c[i]; ptrs.push(top); }
    pg[hOff] = o.flag;
    put16(pg, hOff + 1, 0);
    put16(pg, hOff + 3, o.cells.length);
    put16(pg, hOff + 5, o.cells.length ? (top === 65536 ? 0 : top) : (o.usable === 65536 ? 0 : o.usable));
    pg[hOff + 7] = 0;
    if (interior) put32(pg, hOff + 8, o.right);
    ptrs.forEach((p, i) => put16(pg, hOff + hl + 2 * i, p));
    return pg;
  }
  function freeSpace(cells, pgno, usable, interior) {
    const used = (pgno === 1 ? CONST.HEADER_BYTES : 0) + (interior ? CONST.INTERIOR_HDR : CONST.LEAF_HDR);
    return usable - used - cells.reduce((s, c) => s + c.length + 2, 0);
  }

  /* ── one table, rows appended in rowid order ──
     Root leaf overflows -> balance_deeper (root's cells move to a new child, root becomes interior),
     then balance_quick (the new cell alone goes to a new right-most leaf; divider = last rowid of the
     left leaf). Appending to the right-most leaf of a non-page-1 parent always takes balance_quick, so
     sequential inserts leave the left leaves full (btree.c: balance, balance_deeper, balance_quick).
     Only one interior level is modelled; the lab caps rows so the root interior never overflows. */
  function buildTable(rows, o) {
    const pageSize = o.pageSize || 512, reserved = o.reserved == null ? CONST.APPLE_RESERVED : o.reserved;
    const U = pageSize - reserved;
    const ROOT = 2;
    const leaves = [{ pgno: ROOT, cells: [], rows: [] }];
    let root = null;                    // { cells:[{left,key}], right }
    let nextPg = 3;
    const overflowPages = [];
    const events = [];
    rows.forEach((r, i) => {
      const rowid = i + 1;
      const rec = encodeRecord([null].concat(r));          // INTEGER PRIMARY KEY is stored as NULL
      const cell = tableLeafCell(rowid, rec.bytes, U, nextPg);
      if (cell.overflow.length) { overflowPages.push(...cell.overflow); nextPg += cell.overflow.length; }
      const leaf = leaves[leaves.length - 1];
      const fits = freeSpace(leaf.cells.map(c => c.bytes), leaf.pgno, U, false) >= cell.bytes.length + 2;
      if (fits) { leaf.cells.push(cell); leaf.rows.push(rowid); return; }
      if (!root) {                                         // balance_deeper: root -> child
        const child = { pgno: nextPg++, cells: leaf.cells, rows: leaf.rows };
        leaves[0] = child; root = { cells: [], right: child.pgno };
        events.push({ rowid, kind: 'deeper', child: child.pgno });
      }
      const left = leaves[leaves.length - 1];
      const fresh = { pgno: nextPg++, cells: [cell], rows: [rowid] };
      root.cells.push({ left: left.pgno, key: left.rows[left.rows.length - 1] });
      root.right = fresh.pgno;
      leaves.push(fresh);
      events.push({ rowid, kind: 'quick', page: fresh.pgno });
      const rootCells = root.cells.map(c => [(c.left >>> 24) & 255, (c.left >>> 16) & 255, (c.left >>> 8) & 255, c.left & 255].concat(varint(c.key)));
      if (freeSpace(rootCells, ROOT, U, true) < 0) throw new Error('root interior overflow: not modelled');
    });
    return { pageSize, reserved, usable: U, root, leaves, overflowPages, events, pageCount: nextPg - 1, rows };
  }

  function schemaRecord(sql, rootpage, name) {
    return encodeRecord(['table', name, name, rootpage, sql]);
  }

  /* ── the whole file: header + sqlite_schema on page 1 + the table ── */
  function buildDbFile(rows, o) {
    o = o || {};
    const sql = o.sql || 'CREATE TABLE t(id INTEGER PRIMARY KEY, name TEXT, qty INTEGER)';
    const T = buildTable(rows, o);
    const { pageSize, usable: U } = T;
    const pages = {};
    const schemaCell = tableLeafCell(1, schemaRecord(sql, 2, o.name || 't').bytes, U, 0).bytes;
    pages[1] = pageImage({ pgno: 1, pageSize, usable: U, flag: CONST.FLAG.LEAF_TABLE, cells: [schemaCell] });
    if (!T.root) pages[2] = pageImage({ pgno: 2, pageSize, usable: U, flag: CONST.FLAG.LEAF_TABLE, cells: T.leaves[0].cells.map(c => c.bytes) });
    else {
      const rc = T.root.cells.map(c => [(c.left >>> 24) & 255, (c.left >>> 16) & 255, (c.left >>> 8) & 255, c.left & 255].concat(varint(c.key)));
      pages[2] = pageImage({ pgno: 2, pageSize, usable: U, flag: CONST.FLAG.INTERIOR_TABLE, cells: rc, right: T.root.right });
      for (const lf of T.leaves) pages[lf.pgno] = pageImage({ pgno: lf.pgno, pageSize, usable: U, flag: CONST.FLAG.LEAF_TABLE, cells: lf.cells.map(c => c.bytes) });
    }
    for (const ov of T.overflowPages) {
      const pg = new Array(pageSize).fill(0); put32(pg, 0, ov.next); ov.data.forEach((b, i) => { pg[4 + i] = b; }); pages[ov.pgno] = pg;
    }
    const n = T.pageCount;
    const h = pages[1];
    utf8(CONST.MAGIC).forEach((b, i) => { h[i] = b; });
    put16(h, 16, pageSize === 65536 ? 1 : pageSize);
    h[18] = o.wal ? 2 : 1; h[19] = o.wal ? 2 : 1;
    h[20] = T.reserved; h[21] = CONST.MAX_FRAC; h[22] = CONST.MIN_FRAC; h[23] = CONST.LEAF_FRAC;
    const changes = o.changeCounter == null ? 2 : o.changeCounter;
    put32(h, 24, changes); put32(h, 28, n);
    put32(h, 32, 0); put32(h, 36, 0);
    put32(h, 40, 1); put32(h, 44, CONST.SCHEMA_FORMAT);
    put32(h, 56, CONST.UTF8);
    put32(h, 92, changes); put32(h, 96, o.versionNumber || CONST.VERSION_NUMBER);
    const file = [];
    for (let p = 1; p <= n; p++) file.push(...(pages[p] || new Array(pageSize).fill(0)));
    return { bytes: file, pages, table: T, pageCount: n };
  }

  const HEADER_FIELDS = [
    [0, 16, 'magic'], [16, 2, 'pageSize'], [18, 1, 'writeVer'], [19, 1, 'readVer'], [20, 1, 'reserved'],
    [21, 3, 'fractions'], [24, 4, 'changeCounter'], [28, 4, 'pageCount'], [32, 4, 'freelistTrunk'],
    [36, 4, 'freelistCount'], [40, 4, 'schemaCookie'], [44, 4, 'schemaFormat'], [48, 4, 'cacheSize'],
    [52, 4, 'autovacRoot'], [56, 4, 'encoding'], [60, 4, 'userVersion'], [64, 4, 'incrVacuum'],
    [68, 4, 'appId'], [72, 20, 'expansion'], [92, 4, 'versionValidFor'], [96, 4, 'versionNumber']
  ];
  function parseHeader(bytes) {
    const out = {};
    for (const [o, n, k] of HEADER_FIELDS) out[k] = n === 1 ? bytes[o] : n === 2 ? get16(bytes, o) : n === 4 ? get32(bytes, o) : bytes.slice(o, o + n);
    return out;
  }
  function parsePage(bytes, pgno) {
    const h = pgno === 1 ? 100 : 0, flag = bytes[h];
    const interior = flag === 2 || flag === 5;
    const n = get16(bytes, h + 3), hl = interior ? 12 : 8;
    const ptrs = []; for (let i = 0; i < n; i++) ptrs.push(get16(bytes, h + hl + 2 * i));
    return { flag, nCells: n, contentStart: get16(bytes, h + 5) || 65536, right: interior ? get32(bytes, h + 8) : null, ptrs, hdrOff: h, hdrLen: hl };
  }

  /* Byte regions of a page image, for the inspector's colouring. */
  function pageRegions(T, pgno, pageSize, usable) {
    const reg = [];
    if (pgno === 1) reg.push({ from: 0, to: 100, kind: 'fileHeader' });
    const isRoot = pgno === 2, interior = isRoot && !!T.root;
    const h = pgno === 1 ? 100 : 0, hl = interior ? 12 : 8;
    let cells = 1;
    if (pgno !== 1) {
      const lf = T.leaves.find(l => l.pgno === pgno);
      cells = interior ? T.root.cells.length : lf ? lf.cells.length : 0;
      if (!interior && !lf) return [{ from: 0, to: 4, kind: 'ovNext' }, { from: 4, to: usable, kind: 'ovData' }, { from: usable, to: pageSize, kind: 'reserved' }];
    }
    reg.push({ from: h, to: h + hl, kind: 'pageHeader' });
    reg.push({ from: h + hl, to: h + hl + 2 * cells, kind: 'ptrs' });
    return reg;
  }

  /* Describe one page image byte by byte: regions and cells, read back from the bytes themselves. */
  function describePage(db, pgno) {
    const pageSize = db.table.pageSize, U = db.table.usable;
    const bytes = db.pages[pgno];
    const isOv = db.table.overflowPages.some(o => o.pgno === pgno);
    const out = { pgno, kind: null, regions: [], cells: [], free: null };
    if (isOv) {
      out.kind = 'ov';
      out.regions = [{ from: 0, to: 4, kind: 'ph' }, { from: 4, to: U, kind: 'ov' }, { from: U, to: pageSize, kind: 'res' }];
      return out;
    }
    const P = parsePage(bytes, pgno);
    const interior = P.flag === CONST.FLAG.INTERIOR_TABLE;
    out.kind = pgno === 1 ? 'schema' : interior ? 'root' : 'leaf';
    out.flag = P.flag;
    if (pgno === 1) out.regions.push({ from: 0, to: 100, kind: 'fh' });
    out.regions.push({ from: P.hdrOff, to: P.hdrOff + P.hdrLen, kind: 'ph' });
    out.regions.push({ from: P.hdrOff + P.hdrLen, to: P.hdrOff + P.hdrLen + 2 * P.nCells, kind: 'ptr' });
    P.ptrs.forEach((off, i) => {
      let len, info;
      if (interior) {
        const k = readVarint(bytes, off + 4);
        len = 4 + k.len; info = { type: 'int', left: get32(bytes, off), key: k.value, keyLen: k.len };
      } else {
        const ps = readVarint(bytes, off), rid = readVarint(bytes, off + ps.len);
        const lp = localPayload(ps.value, U, true);
        const start = off + ps.len + rid.len;
        len = ps.len + rid.len + lp.local + (lp.overflow ? 4 : 0);
        let payload = bytes.slice(start, start + lp.local), ovFirst = null;
        if (lp.overflow) {
          ovFirst = get32(bytes, start + lp.local);
          let pg = ovFirst;
          while (pg && payload.length < ps.value) { const ob = db.pages[pg]; payload = payload.concat(ob.slice(4, Math.min(U, 4 + ps.value - payload.length))); pg = get32(ob, 0); }
        }
        const rec = decodeRecord(payload);
        info = { type: 'leaf', payload: ps.value, psLen: ps.len, rowid: rid.value, ridLen: rid.len, local: lp.local, overflow: lp.overflow, ovFirst, headerLen: readVarint(payload, 0).value, types: rec.types, values: rec.values };
      }
      out.cells.push(Object.assign({ index: i, from: off, to: off + len }, info));
      out.regions.push({ from: off, to: off + len, kind: 'cell', cell: i });
    });
    out.regions.push({ from: U, to: pageSize, kind: 'res' });
    out.free = P.contentStart - (P.hdrOff + P.hdrLen + 2 * P.nCells);
    return out;
  }

  /* ── L1: inspector state for n appended demo rows ── */
  const FRUITS = ['apple', 'banana', 'cherry', 'durian', 'elderberry', 'fig', 'grape', 'honeydew', 'kiwi', 'lemon', 'mango', 'nectarine', 'orange', 'papaya', 'quince', 'raspberry', 'strawberry', 'tangerine', 'ugli', 'vanilla', 'watermelon', 'yuzu'];
  function demoRows(n, opt) {
    opt = opt || {};
    const out = [];
    for (let i = 1; i <= n; i++) {
      if (opt.longAt && i === opt.longAt) { out.push(['note:' + 'x'.repeat(opt.longLen || 700), i]); continue; }
      out.push(['item-' + i, i * 7]);
    }
    return out;
  }
  function inspect(n, o) {
    const rows = demoRows(n, o);
    const db = buildDbFile(rows, o);
    const T = db.table;
    const last = T.leaves.length ? T.leaves[T.leaves.length - 1] : null;
    const lastCell = last && last.cells.length ? last.cells[last.cells.length - 1] : null;
    const leafFree = T.leaves.map(l => freeSpace(l.cells.map(c => c.bytes), l.pgno, T.usable, false));
    return {
      db, T, rows,
      fileBytes: db.bytes.length, pageCount: db.pageCount,
      depth: T.root ? 2 : 1,
      leafCounts: T.leaves.map(l => l.cells.length),
      leafFree,
      lastCell,
      splitAt: (T.events.find(e => e.kind === 'deeper') || {}).rowid || null
    };
  }
  // the first append that splits the root leaf
  function firstSplitRow(o) {
    for (let n = 1; n < 2000; n++) if (buildTable(demoRows(n), o).root) return n;
    return null;
  }

  /* ── L2: how tall is the tree (append packing; leaf count exact, interior levels modelled) ── */
  function treeHeight(o) {
    const pageSize = o.pageSize, U = pageSize - (o.reserved || 0), N = Math.max(1, Math.round(o.rows)), P = o.payload;
    const lp = localPayload(P, U, true);
    const ovPerRow = lp.overflow ? Math.ceil((P - lp.local) / (U - 4)) : 0;
    const room = U - CONST.LEAF_HDR;
    // greedy append packing, band by band of rowid varint length (1 byte below 128, 2 below 16384, ...)
    let leaves = 1, free = room, done = 0, band = 1, leafCell = 0;
    while (done < N) {
      const hi = Math.min(N, band >= 9 ? N : 2 ** (7 * band) - 1);
      let count = hi - done;
      if (count > 0) {
        const s = varint(P).length + band + lp.local + (lp.overflow ? 4 : 0) + 2;
        leafCell = s - 2;
        const k = Math.min(count, Math.floor(free / s)); count -= k; free -= k * s;
        if (count > 0) {
          const cap = Math.max(1, Math.floor(room / s));
          const full = Math.ceil(count / cap);
          leaves += full; free = room - (count - (full - 1) * cap) * s;
        }
        done = hi;
      }
      band++;
    }
    const intCell = 4 + varint(N).length;
    const fanout = Math.floor((U - CONST.INTERIOR_HDR) / (intCell + 2)) + 1;
    const leafCap = Math.max(1, Math.floor(room / (leafCell + 2)));
    let level = leaves, height = 1, interior = 0;
    const levels = [leaves];
    while (level > 1) { level = Math.ceil(level / fanout); interior += level; height++; levels.unshift(level); }
    const pages = 1 + leaves + interior + ovPerRow * N;
    return { leafCell, leafCap, leaves, fanout, height, interior, levels, ovPerRow, ovPages: ovPerRow * N, pages, fileBytes: pages * pageSize, lookupReads: height + ovPerRow, scanReads: leaves + interior + ovPerRow * N, overflow: lp.overflow };
  }

  /* ── L3: VDBE programs captured from `sqlite3` 3.54.0 EXPLAIN on the 40-row demo table ──
     Columns: addr, opcode, p1, p2, p3, p4, p5, comment (verbatim from the binary). */
  const PROGRAMS = {
    point: { sql: 'SELECT name FROM t WHERE id=7', code: [
      [0, 'Init', 0, 7, 0, '', 0, 'Start at 7'], [1, 'OpenRead', 0, 2, 0, '2', 0, 'root=2 iDb=0; t'],
      [2, 'Integer', 7, 1, 0, '', 0, 'r[1]=7'], [3, 'SeekRowid', 0, 6, 1, '', 0, 'intkey=r[1]'],
      [4, 'Column', 0, 1, 2, '', 0, 'r[2]= cursor 0 column 1'], [5, 'ResultRow', 2, 1, 0, '', 0, 'output=r[2]'],
      [6, 'Halt', 0, 0, 0, '', 0, ''], [7, 'Transaction', 0, 0, 1, '0', 1, 'usesStmtJournal=0'], [8, 'Goto', 0, 1, 0, '', 0, '']] },
    scan: { sql: 'SELECT name, qty FROM t WHERE qty > 200', code: [
      [0, 'Init', 0, 10, 0, '', 0, 'Start at 10'], [1, 'OpenRead', 0, 2, 0, '3', 0, 'root=2 iDb=0; t'],
      [2, 'Rewind', 0, 9, 0, '', 0, ''], [3, 'Column', 0, 2, 1, '', 0, 'r[1]= cursor 0 column 2'],
      [4, 'Le', 2, 8, 1, 'BINARY-8', 84, 'if r[1]<=r[2] goto 8'], [5, 'Column', 0, 1, 3, '', 0, 'r[3]= cursor 0 column 1'],
      [6, 'Column', 0, 2, 4, '', 0, 'r[4]= cursor 0 column 2'], [7, 'ResultRow', 3, 2, 0, '', 0, 'output=r[3..4]'],
      [8, 'Next', 0, 3, 0, '', 1, ''], [9, 'Halt', 0, 0, 0, '', 0, ''], [10, 'Transaction', 0, 0, 1, '0', 1, 'usesStmtJournal=0'],
      [11, 'Integer', 200, 2, 0, '', 0, 'r[2]=200'], [12, 'Goto', 0, 1, 0, '', 0, '']] },
    index: { sql: 'SELECT name FROM t WHERE qty=70', code: [
      [0, 'Init', 0, 11, 0, '', 0, 'Start at 11'], [1, 'OpenRead', 0, 2, 0, '3', 0, 'root=2 iDb=0; t'],
      [2, 'OpenRead', 1, 5, 0, 'k(2,,)', 2, 'root=5 iDb=0; t_qty'], [3, 'Integer', 70, 1, 0, '', 0, 'r[1]=70'],
      [4, 'SeekGE', 1, 10, 1, '1', 0, 'key=r[1]'], [5, 'IdxGT', 1, 10, 1, '1', 0, 'key=r[1]'],
      [6, 'DeferredSeek', 1, 0, 0, '', 0, 'Move 0 to 1.rowid if needed'], [7, 'Column', 0, 1, 2, '', 0, 'r[2]= cursor 0 column 1'],
      [8, 'ResultRow', 2, 1, 0, '', 0, 'output=r[2]'], [9, 'Next', 1, 5, 1, '', 0, ''], [10, 'Halt', 0, 0, 0, '', 0, ''],
      [11, 'Transaction', 0, 0, 2, '0', 1, 'usesStmtJournal=0'], [12, 'Goto', 0, 1, 0, '', 0, '']] },
    insert: { sql: "INSERT INTO t(name,qty) VALUES('kiwi',5)", code: [
      [0, 'Init', 0, 9, 0, '', 0, 'Start at 9'], [1, 'OpenWrite', 0, 2, 0, '3', 0, 'root=2 iDb=0; t'],
      [2, 'SoftNull', 2, 0, 0, '', 0, 'r[2]=NULL'], [3, 'String8', 0, 3, 0, 'kiwi', 0, "r[3]='kiwi'"],
      [4, 'Integer', 5, 4, 0, '', 0, 'r[4]=5'], [5, 'NewRowid', 0, 1, 0, '', 0, 'r[1]=rowid'],
      [6, 'MakeRecord', 2, 3, 5, 'DBD', 0, 'r[5]=mkrec(r[2..4])'], [7, 'Insert', 0, 5, 1, 't', 57, 'intkey=r[1] data=r[5]'],
      [8, 'Halt', 0, 0, 0, '', 0, ''], [9, 'Transaction', 0, 1, 1, '0', 1, 'usesStmtJournal=0'], [10, 'Goto', 0, 1, 0, '', 0, '']] }
  };

  /* A tiny interpreter for exactly these opcodes, over the demo table built by buildTable().
     Page reads count each distinct (cursor move) page visit: a seek from the root costs `depth` pages. */
  function vdbeRun(progKey, nRows) {
    const prog = PROGRAMS[progKey].code;
    const rows = demoRows(nRows == null ? 40 : nRows);
    const T = buildTable(rows, { pageSize: 512, reserved: CONST.APPLE_RESERVED });
    const depth = T.root ? 2 : 1;
    const leafOf = rowid => T.leaves.find(l => l.rows.includes(rowid));
    const index = rows.map((r, i) => ({ key: r[1], rowid: i + 1 })).sort((a, b) => a.key - b.key || a.rowid - b.rowid);
    const reg = {}; const cur = {}; const out = []; const trace = [];
    let pc = 0, steps = 0, pageReads = 0, lastPage = {};
    const touch = (c, pg, seek) => { if (seek) { pageReads += depth; lastPage[c] = pg; } else if (lastPage[c] !== pg) { pageReads++; lastPage[c] = pg; } };
    let newRow = null;
    const show = v => v === null ? 'NULL' : Array.isArray(v) ? "x'" + hexStr(v) + "'" : typeof v === 'string' ? "'" + v + "'" : String(v);
    const snap = (addr, op, next) => ({
      addr, op, next, step: steps, pageReads, outN: out.length,
      regs: Object.keys(reg).sort((a, b) => a - b).map(k => 'r[' + k + ']=' + show(reg[k])).join('  '),
      out: out.map(r => r.map(show).join('|')).join('  ')
    });
    while (steps < 2000) {
      const [addr, op, p1, p2, p3, p4] = prog[pc]; steps++;
      let next = pc + 1; let note = '';
      switch (op) {
        case 'Init': next = p2; break;
        case 'Transaction': note = p2 ? 'write' : 'read'; break;
        case 'Goto': next = p2; break;
        case 'OpenRead': case 'OpenWrite': cur[p1] = { root: p2, rowid: null, index: p2 !== 2 }; break;
        case 'Integer': reg[p2] = p1; break;
        case 'String8': reg[p2] = p4; break;
        case 'SoftNull': reg[p1] = null; break;
        case 'SeekRowid': {
          const id = reg[p3];
          if (id >= 1 && id <= rows.length) { cur[p1].rowid = id; touch(p1, leafOf(id).pgno, true); } else { touch(p1, 0, true); next = p2; }
          break;
        }
        case 'Rewind': if (!rows.length) next = p2; else { cur[p1].rowid = 1; touch(p1, leafOf(1).pgno, true); } break;
        case 'Next': {
          const c = cur[p1];
          if (c.index) { c.pos++; if (c.pos < index.length) { next = p2; } }
          else if (c.rowid < rows.length) { c.rowid++; touch(p1, leafOf(c.rowid).pgno, false); next = p2; }
          break;
        }
        case 'Column': {
          const c = cur[p1];
          if (c.deferred) { c.rowid = c.deferred; c.deferred = null; touch(p1, leafOf(c.rowid).pgno, true); }
          const row = [c.rowid].concat(rows[c.rowid - 1]);
          reg[p3] = row[p2]; break;
        }
        case 'Le': if (reg[p3] <= reg[p1]) next = p2; break;
        case 'ResultRow': { const r = []; for (let i = 0; i < p2; i++) r.push(reg[p1 + i]); out.push(r); break; }
        case 'SeekGE': {
          const c = cur[p1]; c.pos = index.findIndex(e => e.key >= reg[p3]); pageReads += 1; // index fits one leaf here
          if (c.pos < 0) { c.pos = index.length; next = p2; }
          break;
        }
        case 'IdxGT': { const c = cur[p1]; if (c.pos >= index.length || index[c.pos].key > reg[p3]) next = p2; break; }
        case 'DeferredSeek': cur[0].deferred = index[cur[p1].pos].rowid; break;
        case 'NewRowid': reg[p2] = rows.length + 1; touch(p1, T.leaves[T.leaves.length - 1].pgno, true); break;
        case 'MakeRecord': { const vals = []; for (let i = 0; i < p2; i++) vals.push(reg[p1 + i]); reg[p3] = encodeRecord(vals).bytes; break; }
        case 'Insert': newRow = { rowid: reg[p3], record: reg[p2] }; break;
        case 'Halt': trace.push(snap(addr, op, null)); return { steps, pageReads, out, trace, regs: reg, newRow, depth, nOps: prog.length };
        default: throw new Error('opcode not modelled: ' + op);
      }
      trace.push(snap(addr, op, prog[next] ? prog[next][0] : null));
      pc = next;
    }
    throw new Error('runaway');
  }
  function vdbeTrace(progKey) { return vdbeRun(progKey).trace; }

  /* ── L4: crash anywhere (atomiccommit.html, wal.html) ──
     A commit that changes pages A and B. Each step is a write (to the OS cache) or an fsync
     (everything written to that file before it is durable). At a power cut every un-synced write
     may or may not have reached the platter, in any combination: we enumerate all of them.
     `lies`: the drive acknowledges fsync without persisting (howtocorrupt.html §3.1). */
  function commitSteps(mode, sync) {
    if (mode === 'journal') return [
      { id: 'jw', file: 'j', kind: 'write', what: 'journalPages' },
      { id: 'js1', file: 'j', kind: 'sync' },
      { id: 'jh', file: 'j', kind: 'write', what: 'journalCount' },
      { id: 'js2', file: 'j', kind: 'sync' },
      { id: 'dA', file: 'd', kind: 'write', what: 'A' },
      { id: 'dB', file: 'd', kind: 'write', what: 'B' },
      { id: 'ds', file: 'd', kind: 'sync' },
      { id: 'jdel', file: 'j', kind: 'delete', commit: true }
    ];
    const s = [
      { id: 'fA', file: 'w', kind: 'write', what: 'frameA' },
      { id: 'fB', file: 'w', kind: 'write', what: 'frameBcommit' }
    ];
    if (sync === 'full') s.push({ id: 'ws', file: 'w', kind: 'sync', commit: true });
    else { s[1].commit = true; s.push({ id: 'ws', file: 'w', kind: 'sync', ckpt: true }); } // NORMAL syncs the WAL before a checkpoint
    s.push(
      { id: 'cA', file: 'd', kind: 'write', what: 'A', ckpt: true },
      { id: 'cB', file: 'd', kind: 'write', what: 'B', ckpt: true },
      { id: 'cs', file: 'd', kind: 'sync', ckpt: true },
      { id: 'wr', file: 'w', kind: 'write', what: 'walReset', ckpt: true }
    );
    return s;
  }
  // state after recovery, given which writes are durable
  function recover(mode, durable) {
    const has = id => durable.has(id);
    let A = has('dA') || has('cA') ? 'new' : 'old', B = has('dB') || has('cB') ? 'new' : 'old';
    if (mode === 'journal') {
      const hot = has('jw') && has('jh') && !has('jdel');       // journal with a non-zero page count
      if (hot) { A = 'old'; B = 'old'; }                        // roll back: copy originals over
    } else {
      const walValid = !has('wr');                              // reset rewrites the header salt
      const fa = walValid && has('fA'), fb = walValid && fa && has('fB'); // checksum chain: B is valid only after A
      if (fb) { A = 'new'; B = 'new'; }                          // commit frame valid: readers see the WAL copy
    }
    return A === B ? A : 'torn';
  }
  function crashAt(mode, cut, o) {
    o = o || {};
    const steps = commitSteps(mode, o.sync || 'full');
    const done = steps.slice(0, cut);
    const durable = new Set(), pending = [];
    let deleted = false;
    for (const s of done) {
      if (s.kind === 'write') pending.push(s);
      else if (s.kind === 'sync' && !o.lies) { for (let i = pending.length - 1; i >= 0; i--) if (pending[i].file === s.file) { durable.add(pending[i].id); pending.splice(i, 1); } }
      else if (s.kind === 'delete') deleted = true;
    }
    const acked = done.some(s => s.commit);
    const outcomes = { old: 0, new: 0, torn: 0 };
    const total = 1 << pending.length;
    const deletes = deleted ? [false, true] : [false];  // an unlink may not survive the cut either
    let worst = null;
    for (const del of deletes) for (let m = 0; m < total; m++) {
      const d = new Set(durable);
      pending.forEach((p, i) => { if (m & (1 << i)) d.add(p.id); });
      if (del) d.add('jdel');
      const r = recover(mode, d);
      outcomes[r]++;
      const bad = r === 'torn' || (acked && r === 'old');
      if (bad && !worst) worst = { result: r, durable: [...d] };
    }
    const cases = total * deletes.length;
    return { steps, cut, pendingIds: pending.map(p => p.id), durableIds: [...durable], acked, outcomes, cases, lostCommit: acked ? outcomes.old : 0, worst };
  }
  function crashSweep(mode, o) {
    const steps = commitSteps(mode, (o || {}).sync || 'full');
    const res = [];
    for (let k = 0; k <= steps.length; k++) res.push(crashAt(mode, k, o));
    return res;
  }

  /* ── WAL checksum (wal.html "Checksum algorithm"), checked against a real -wal file ── */
  function walChecksum(bytes, start, end, s0, s1, bigEndian) {
    s0 >>>= 0; s1 >>>= 0;
    const rd = i => bigEndian ? get32(bytes, i) : ((bytes[i + 3] << 24) >>> 0) + (bytes[i + 2] << 16) + (bytes[i + 1] << 8) + bytes[i];
    for (let i = start; i < end; i += 8) {
      s0 = (s0 + rd(i) + s1) >>> 0;
      s1 = (s1 + rd(i + 4) + s0) >>> 0;
    }
    return [s0, s1];
  }
  function parseWal(bytes) {
    const magic = get32(bytes, 0), be = (magic & 1) === 1;
    const hdr = { magic, version: get32(bytes, 4), pageSize: get32(bytes, 8), ckptSeq: get32(bytes, 12), salt1: get32(bytes, 16), salt2: get32(bytes, 20), ck1: get32(bytes, 24), ck2: get32(bytes, 28) };
    let [s0, s1] = walChecksum(bytes, 0, 24, 0, 0, be);
    hdr.headerOk = s0 === hdr.ck1 && s1 === hdr.ck2;
    const frames = []; const fs = 24 + hdr.pageSize;
    for (let off = 32; off + fs <= bytes.length; off += fs) {
      const f = { pgno: get32(bytes, off), dbSize: get32(bytes, off + 4), salt1: get32(bytes, off + 8), salt2: get32(bytes, off + 12), ck1: get32(bytes, off + 16), ck2: get32(bytes, off + 20) };
      [s0, s1] = walChecksum(bytes, off, off + 8, s0, s1, be);
      [s0, s1] = walChecksum(bytes, off + 24, off + fs, s0, s1, be);
      f.ok = f.salt1 === hdr.salt1 && f.salt2 === hdr.salt2 && s0 === f.ck1 && s1 === f.ck2;
      frames.push(f);
      if (!f.ok) break;
    }
    let lastCommit = -1; frames.forEach((f, i) => { if (f.ok && f.dbSize) lastCommit = i; });
    return { hdr, frames, validFrames: lastCommit + 1, bigEndianChecksum: be };
  }

  /* ── L5: one long reader against a steady writer ──
     Time in ticks; the writer commits `pagesPerCommit` pages each tick. Journal mode: a reader holds
     SHARED; the writer can build its change under RESERVED but needs EXCLUSIVE to write the database,
     so each commit waits until busy_timeout and then fails with SQLITE_BUSY (lockingv3.html).
     WAL mode: readers never block the writer; an automatic PASSIVE checkpoint runs after a commit
     once the WAL holds >= autockpt frames, copies frames only up to the oldest reader's end mark,
     and the WAL restarts from frame 0 only when everything is copied and no reader uses it. */
  function readerSim(o) {
    const ticks = o.ticks || 200, ppc = o.pagesPerCommit || 20, auto = o.autockpt || CONST.WAL_AUTOCHECKPOINT;
    const r0 = o.readerFrom == null ? 20 : o.readerFrom, r1 = o.readerTo == null ? 160 : o.readerTo;
    const pageSize = o.pageSize || CONST.DEFAULT_PAGE;
    const readerOn = t => o.longReader && t >= r0 && t < r1;
    const series = [];
    if (o.mode === 'journal') {
      let ok = 0, busy = 0;
      for (let t = 0; t < ticks; t++) {
        const blocked = readerOn(t);
        if (blocked) busy++; else ok++;
        series.push({ t, committed: ok, busy, blocked });
      }
      return { mode: 'journal', series, commits: ok, busy, maxWalFrames: 0, walFileBytes: 0 };
    }
    let mx = 0, backfill = 0, hw = 0, readerMark = null, ckpts = 0, restarts = 0;
    for (let t = 0; t < ticks; t++) {
      if (readerOn(t) && readerMark === null) readerMark = mx;
      if (!readerOn(t)) readerMark = null;
      // writer: restart the log if everything was copied back and nobody reads from it
      if (mx > 0 && backfill === mx && readerMark === null) { mx = 0; backfill = 0; restarts++; }
      mx += ppc; hw = Math.max(hw, mx);
      if (mx >= auto) {                       // auto-checkpoint after the commit
        const limit = readerMark === null ? mx : Math.min(mx, readerMark);
        if (limit > backfill) backfill = limit;
        ckpts++;
      }
      series.push({ t, mx, backfill, readerMark });
    }
    return { mode: 'wal', series, commits: ticks, busy: 0, maxWalFrames: hw, walFileBytes: CONST.WAL_HDR + hw * (CONST.WAL_FRAME_HDR + pageSize), checkpoints: ckpts, restarts };
  }

  /* ── lock compatibility (lockingv3.html §2): may a second connection take `want` while one holds `held`? ── */
  const LOCKS = ['UNLOCKED', 'SHARED', 'RESERVED', 'PENDING', 'EXCLUSIVE'];
  function lockCompatible(held, want) {
    if (held === 'UNLOCKED' || want === 'UNLOCKED') return true;
    if (held === 'EXCLUSIVE' || want === 'EXCLUSIVE') return false;
    if (want === 'SHARED') return held === 'SHARED' || held === 'RESERVED';
    if (want === 'RESERVED' || want === 'PENDING') return held === 'SHARED';
    return false;
  }

  return {
    CONST, fmt, hex2, hexStr, utf8,
    varint, readVarint, serialType, encodeRecord, decodeRecord, localPayload, tableLeafCell,
    pageImage, freeSpace, buildTable, buildDbFile, parseHeader, parsePage, pageRegions, describePage,
    demoRows, inspect, firstSplitRow, treeHeight,
    PROGRAMS, vdbeRun, vdbeTrace,
    commitSteps, recover, crashAt, crashSweep,
    walChecksum, parseWal, readerSim, LOCKS, lockCompatible
  };
}));
