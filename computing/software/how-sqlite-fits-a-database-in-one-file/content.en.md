---
lang: en
title: How SQLite Fits a Whole Database in One File · A Hands-on Essay
desc: After one INSERT, which bytes of the .db file actually change, and why does a power cut not corrupt it? Following SQLite's file-format documents and the real output of a local sqlite3 3.54.0, this essay takes a database file apart from its first byte to its last: the 100-byte header and pages, cells, varints and serial types, the page split on rowid-order appends, the bytecode EXPLAIN prints, the rollback journal and its fsyncs, WAL frames, checksums and the checkpoint a long reader holds back, the five file locks and the single writer, and why SQLite can claim to be reliable. Five hands-on models run the same format in the page and are checked byte for byte against real sqlite3 output.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.b: {v} bytes
u.kb: {v} KB
u.mb: {v} MB
u.gb: {v} GB
u.pages: {v} pages
u.rows: {v} rows
u.steps: {v} steps
u.frames: {v} frames
u.lvl: {v} levels
:::

# How SQLite Fits a Whole Database in One File {#hero}

::: strings
kicker: Computing · How software works · A hands-on long essay
:::

After one INSERT, which bytes of the .db file actually change,<br>and if the power fails halfway through, why does it not break? {.sub}

The contacts and text messages on your phone, your browser's history and bookmarks, the local message store of many chat apps: underneath, most of them are the same thing, a C library called SQLite and the single ordinary file it manages. There is no database server, no port, no background process. A program links the library in, opens a file, and has a database with SQL, transactions and crash safety. This essay follows one question: **after one INSERT, which bytes of that file change, and what keeps it intact if the power fails halfway?** The eleven chapters cover the layers, the header and pages, how a row is encoded, how pages grow into a tree, bytecode and the planner, the rollback journal, WAL, file locks, a reliability ledger, the frontier, and three questions to ask when something goes wrong. {.lead}

**This essay was written by an AI.** The file format follows sqlite.org's fileformat2.html, atomiccommit.html, wal.html, lockingv3.html and related pages; code is cited by source file and function only, not line by line at a release tag. Every byte-level example was produced by the **sqlite3 3.54.0** that ships with macOS on the build machine (built 2026-04-09), and tools/crosscheck.cjs checks the page's models byte for byte against it. It helps to know that disks read and write in blocks ([[what-a-drive-is-made-of#ch1|block devices and sectors]]) and which layers an <code>fsync()</code> passes through ([[how-the-os-talks-to-hardware#ch10|every layer a read() crosses]]). General B-tree, transaction and write-ahead-logging theory belongs to the computing fundamentals series and gets two or three sentences here; PostgreSQL's approach is in [[how-postgresql-runs-a-query]]. {.note}

## One Library, One File, No Server {#ch1}

::: strings
toc: One library, one file
:::

SQLite is not a database you connect to; it is code linked into your program. The whole database is one ordinary file, and all concurrency control rests on the operating system's file locks. {.law}

Start with the most ordinary case. In a terminal you type:

::: html ch1-code
code.aria: Using sqlite3 in a terminal to create a table, insert three rows and query one
code: "$ sqlite3 shop.db\nsqlite> CREATE TABLE t(id INTEGER PRIMARY KEY, name TEXT, qty INTEGER);\nsqlite> INSERT INTO t(name, qty) VALUES ('apple', 3), ('banana', 12), ('cherry', -1);\nsqlite> SELECT * FROM t WHERE id = 2;\n2|banana|12\nsqlite> .quit\n$ ls -l shop.db\n-rw-r--r--  1 you  staff  8192  shop.db"
:::

That is all. No service to start, no user name or password, no port. <code>shop.db</code> is an 8,192-byte file (the default page is {=h.defPage} bytes, and this one has two pages). You can copy it to a USB stick or commit it to Git and open it unchanged on a machine with a different operating system and byte order: since version 3.0.0 in 2004 the file format has stayed backwards compatible.

PostgreSQL runs resident server processes; a client sends SQL over the network and the server parses, plans and executes it and sends the result back ([[how-postgresql-runs-a-query#ch1|PostgreSQL's query pipeline]]). SQLite turns that whole pipeline into function calls: <code>sqlite3_prepare_v2()</code> compiles the SQL, <code>sqlite3_step()</code> fetches one row at a time, and the code runs in your own process on your own thread. Reading a page is a <code>read()</code>, not a network round trip.

::: diagram dg-arch keys=dg.arch
cap: Figure 1. SQLite's layers (after sqlite.org's arch.html). The upper part compiles SQL text into a bytecode program, the lower part runs it; each layer knows only the interface of the one below. Schematic, not to scale.
aria: Diagram: from top to bottom, the interface, tokenizer, parser, code generator, bytecode virtual machine, B-tree, pager and OS interface (VFS), with a database file at the bottom
l1: Interface sqlite3_prepare / step
l2: Tokenizer tokenize.c
l3: Parser parse.y (Lemon)
l4: Code generator select.c · where.c
l5: Bytecode engine vdbe.c
l6: B-tree btree.c
l7: Pager pager.c · wal.c
l8: OS interface os_unix.c (VFS)
f: shop.db
g1: compile
g2: execute
g3: storage
:::

Figure 1 is the layer diagram from sqlite.org's arch.html. Reading down: the **tokenizer** cuts SQL text into tokens; the **parser** (generated by Lemon) assembles the tokens into a syntax tree; the **code generator** (select.c, insert.c, where.c and others) turns the tree into a bytecode program, and its hardest part is the query planning in where.c; the **virtual machine** (the VDBE, Virtual DataBase Engine) runs the bytecode one instruction at a time; when the bytecode needs data it calls the **B-tree layer** to find a row in some table or index; the B-tree thinks in pages, which come from the **pager**, the page cache that also owns transactions, journals and crash recovery; and at the bottom the **VFS** translates "read page n" into the operating system's pread(), fcntl() locks and <code>fsync()</code>.

The layering means each layer can be swapped on its own: SQLite in a browser is the same library with a different VFS (chapter 10), and the test suite plugs in a VFS that "loses power" on the Nth write (chapter 9).

D. Richard Hipp wrote it around 2000, wanting a database that needed no administrator and no server. The code went into the public domain from the start, which is one reason it could be built into nearly every operating system. sqlite.org estimates that more than a trillion SQLite databases are in use. That figure cannot be checked independently, but nobody doubts it is the most widely deployed database engine.

The cost is in the same picture. Without a server there is no brain coordinating all clients: when several processes share one file, the only way to coordinate is the operating system's file locks, and that leads directly to "one writer at a time" (chapter 8). Without a network layer there is no built-in remote access or replication, which is the gap that Litestream, LiteFS and Turso try to fill (chapter 10). {.take}

## A 100-Byte Header and a File of Equal Pages {#ch2}

::: strings
toc: Header and pages
:::

The database file is cut into pages of equal size, numbered from 1. The first {=h.hdr} bytes of page 1 are the file header; every other page is a node of some B-tree, an overflow page or a free page. {.law}

Open any SQLite file and the first 16 bytes are always the same ASCII string, <code>SQLite format 3</code> followed by a zero byte. That is its magic number, and it is how the <code>file</code> command recognises the format. The next 84 bytes are the rest of the header. Here is the start of a hex dump of a three-row database built on this machine with the smallest page size:

::: html ch2-hex
hex.aria: Hex dump of the first 100 bytes of a three-row database written by the local sqlite3 3.54.0
hex: "00000000: 5351 4c69 7465 2066 6f72 6d61 7420 3300  SQLite format 3.\n00000010: 0200 0101 0c40 2020 0000 0002 0000 0002  .....@  ........\n00000020: 0000 0000 0000 0000 0000 0001 0000 0004  ................\n00000030: 0000 0000 0000 0000 0000 0001 0000 0000  ................\n00000040: 0000 0000 0000 0000 0000 0000 0000 0000  ................\n00000050: 0000 0000 0000 0000 0000 0000 0000 0002  ................\n00000060: 002e 99b0                                ...."
:::

::: diagram dg-header keys=dg.header
cap: Figure 2. The header fields read most often (offsets in bytes; multi-byte integers are big-endian). The full table is in section 1.3 of fileformat2.html. Widths are proportional to byte counts.
aria: Diagram: the 100-byte header laid out by offset, marking the magic string, page size, read and write versions, reserved bytes, change counter, page count, freelist, schema cookie, text encoding and version number
magic: 0–15 magic "SQLite format 3\0"
psize: 16–17 page size
ver: 18–19 write/read version (1 journal, 2 WAL)
res: 20 reserved bytes per page
cc: 24–27 file change counter
np: 28–31 page count
fl: 32–39 freelist trunk / free pages
sc: 40–43 schema cookie
enc: 56–59 text encoding (1 = UTF-8)
vv: 92–99 version-valid-for / library version
:::

Field by field: <code>02 00</code> at offset 16 is the page size, 512 (the minimum; the default is {=h.defPage} and the maximum {=h.maxPage}, which does not fit in two bytes and is stored as 1). <code>01 01</code> at offsets 18 and 19 are the write and read versions; 1 means the classic rollback-journal mode, and in WAL mode both become 2. <code>0c</code> at offset 20 is the number of bytes reserved at the end of each page: **the macOS build of sqlite3 on this machine reserves {=h.reserved} bytes per page**, where the standard build from sqlite.org defaults to 0. The reserved area is for extensions, such as a per-page nonce for encryption or a checksum. The thing to remember is that the bytes really available on a page, which the documentation calls the usable size U, are the page size minus the reserved bytes. A 512-byte page on this machine has {=h.usable512} usable bytes, and every "how many rows fit" calculation below uses U.

<code>00 00 00 02</code> at offset 24 is the **file change counter**: in rollback-journal mode it goes up by one for every committed write transaction (here, one CREATE and one INSERT), and other processes use it to tell whether their cached pages are stale. Offset 28 is the total page count (2); offsets 32 and 36 are the head of the freelist and the number of free pages (pages freed by deletes wait there to be reused); the schema cookie at offset 40 goes up with every schema change, and compiled statements use it to notice that they must recompile. Offset 96 records the version of the library that last wrote the file: <code>0x002e99b0</code> is {=f.version}, that is, 3.54.0.

Pages follow the header. **Page 1** is special: its first 100 bytes are taken by the header, and the rest is the root of a table called sqlite_schema (formerly sqlite_master; both names still work). Each row of that table describes one table or index: its type, its name, the page number of its B-tree root, and the original text of the <code>CREATE</code> statement that made it. So the first thing a connection does is read page 1 and find every table's entry page. In the three-row database, sqlite_schema has a single row saying that table t is rooted at page 2, and page 2 holds the three rows. The whole file is {=f.fileBytes} bytes, exactly two pages.

::: diagram dg-page keys=dg.page
cap: Figure 3. The layout of one B-tree page. The header and pointer array grow forward from the start; cell content grows backward from the end of the usable area; the page is full when they meet. Drawn for a 512-byte page with a 12-byte reserved area, widths to scale.
aria: Diagram: a page from left to right holds an 8-byte header, the cell pointer array, unallocated space, the cell content area and a 12-byte reserved area at the end; arrows show the pointer array growing right and cell content growing left
hdr: header 8 B
ptr: pointers →
free: unallocated
cells: ← cell content
res: reserved
n1: 2 bytes per pointer, in key order
n2: cells placed back to front as they arrive
:::

Every B-tree page has the same layout (Figure 3). It starts with an 8-byte page header (12 bytes for interior nodes, where the extra 4 bytes hold the right-most child's page number). The first byte is the page type: 0x0d for a table leaf, 0x05 for a table interior page, and 0x0a and 0x02 for index leaf and interior pages. Then come the offset of the first freeblock, the number of cells, the start of the cell content area and the count of fragmented bytes (the hole left by a deleted cell is a freeblock, chained into a list inside the page for reuse; scraps under 4 bytes cannot join the list and are only counted as fragments). After the header comes the **cell pointer array**, one 2-byte offset per cell, **in key order**. The data itself, the cells, is stacked from the end of the usable area towards the front. The pointer array grows forward, the cells grow backward, and when the gap between them is used up the page is full.

So inserting a row means finding a gap, writing the new cell there and shifting a few 2-byte pointers, without moving any other cell; a lookup is a [[binary-search|binary search]] over the pointer array.

::: lab ch2-model
model.title: Page inspector: append rows to a table and see where every byte goes
model.how: Drag "rows" to append rows in rowid order (each row is item-n and 7n) and pick a page to see its bytes in hex. Click any byte of a cell to have it taken apart below. Tick "long text" to make an overflow page appear.
ctl.rows: Rows
ctl.page: Page
ctl.long: Make row 5 a 700-character text
cv.aria: The 512 bytes of the current page as a 32-row by 16-column hex grid, coloured by region
lg.fh: file header
lg.ph: page header
lg.ptr: pointer array
lg.cell: cell
lg.sel: selected cell
lg.res: reserved
lg.ov: overflow page
read.file: File size
read.pages: Pages
read.depth: Height of table t
read.here: Cells on this page
read.free: Free bytes here
dec.title: Selected cell
dec.none: Click any byte of a cell and it is taken apart here.
dec.psize: payload length (varint)
dec.rowid: rowid (varint)
dec.hsize: record header length
dec.types: serial types
dec.vals: values
dec.left: left child page (4 bytes)
dec.key: divider rowid (varint)
dec.ov: first overflow page (4 bytes)
dec.local: {a} of {b} payload bytes stored on this page
ptype.schema: Page 1: file header + sqlite_schema leaf
ptype.leaf: Leaf page of table t
ptype.root: Root of table t (interior page)
ptype.ov: Overflow page
say.leaf: All {n} rows still fit in the single leaf on page 2, which has <em>{free}</em> left; the tree has one level. Add rows and watch for the moment it no longer fits.
say.split: When row {split} did not fit, the root moved its contents to a new page and became an interior page; later rows all go into the right-most leaf. There are now <em>{leaves}</em> leaves holding {counts} rows.
say.ov: Row 5's long text is over the inline limit for one page, so the leaf keeps only its first {local} bytes and the rest hangs off a chain of <em>{ovp}</em> overflow page(s).
:::

Drag the rows to 3 and pick page 2: three cells huddle at the end of the page and the pointer array has three entries. Add rows slowly and watch the gap shrink. The default of {=t.split} rows is a turning point that chapter 4 comes back to.

The page size is essentially fixed once the database exists (changing it takes a <code>VACUUM</code> that rewrites the file). Small pages make the tree taller; large pages mean that changing one byte rewrites a whole page. The default of {=h.defPage} bytes matches common memory pages and file-system blocks, so one page write is one block write ([[what-a-drive-is-made-of#ch1|block devices, sectors and LBAs]]). The model draws only one table's pages, not the freelist, pointer-map pages or the lock-byte page. {.take}

## How One Row Becomes a Dozen Bytes {#ch3}

::: strings
toc: Cells, varints, records
:::

On a page, a row is a cell: two variable-length integers (the payload length and the rowid) followed by a record. The record first lists a type code for each column, then packs the column values one after another without wasting a byte. {.law}

Go back to the <code>apple / banana / cherry</code> database from chapter 2. The last 12 bytes of page 2's usable area are the cell for the first row, <code>apple, 3</code>. This is exactly what the local sqlite3 wrote:

::: html ch3-cell
cell.aria: The bytes of the apple row's cell, grouped by field
cell: "0a                payload length = 10 (varint; excludes the two varints)\n01                rowid = 1 (varint)\n04                record header length = 4 (counts itself)\n00                column 1, id: serial type 0 = NULL\n17                column 2, name: serial type 23 = 5-byte text\n01                column 3, qty: serial type 1 = 1-byte integer\n61 70 70 6c 65    'apple'\n03                3"
:::

::: diagram dg-cell keys=dg.cell
cap: Figure 4. One cell on a table leaf: two varints followed by a record. Record = header (its length plus one type code per column) + body (the column values in order). Byte widths to scale.
aria: Diagram: the 12 bytes of the apple row in a line, grouped into payload length, rowid, record header and record body, with three serial types inside the header
plen: length
rid: rowid
rh: header
rb: body
t1: NULL
t2: text 5
t3: int 1B
:::

Three design decisions in these 12 bytes are worth stopping for.

**First, varints.** Nearly every length and integer key is a variable-length integer: each byte carries 7 bits of data, its high bit says "more follows", the order is big-endian, and the maximum is 9 bytes (the 9th byte uses all 8 bits, so 9 bytes hold any 64-bit integer). Values 0 to 127 take one byte. The 62-character <code>CREATE TABLE</code> statement in sqlite_schema has type code 137, which as a varint is <code>{=f.v137}</code>: the low 7 bits of <code>0x81</code> are 1 and its high bit says "not done", <code>0x09</code> is 9, and 1×128 + 9 = 137. Most rowids and string lengths are below 128 and take a single byte.

**Second, serial types.** The record header holds one type code per column, which gives both the type and the length: 0 is NULL; 1 to 6 are big-endian signed integers of 1, 2, 3, 4, 6 and 8 bytes; 7 is an 8-byte float; 8 and 9 are the constants 0 and 1 (no bytes stored at all); an even N ≥ 12 is a BLOB of (N−12)/2 bytes, and an odd N ≥ 13 is text of (N−13)/2 bytes. So <code>apple</code> has type code 13 + 2×5 = {=f.appleType} (<code>0x17</code>); 3 and 12 take one byte each, and the −1 of <code>cherry</code> is the single byte <code>{=f.cherryByte}</code>. Every value is stored at its own size, not the size the column declares.

**Third, the <code>id</code> column stores NULL.** An <code>INTEGER PRIMARY KEY</code> column is the rowid itself, and the rowid is already stored as the cell's key, so the record keeps only a NULL placeholder. That is why looking up such a key in SQLite is a direct key search in the table's B-tree, with no separate index involved.

Serial types give SQLite a character all its own: **dynamic typing**. The type travels with the value, and a column's declared type is only a "type affinity", a preference. Insert <code>'12'</code> into <code>qty INTEGER</code> and it is converted to the integer 12 by that affinity; insert <code>'abc'</code>, which cannot be converted, and it is stored as text (type code 19) without an error. PostgreSQL would reject the second. This has drawn a lot of criticism over the years; since 3.37.0 (2021), writing STRICT on a table gives the strict type checking of a traditional database.

Back in the page inspector, tick "make row 5 a 700-character text". A page has only 500 usable bytes, so SQLite splits the row: an initial slice stays in the leaf's cell, the cell ends with 4 extra bytes holding the page number of the first **overflow page**, and the rest is spread over overflow pages, each beginning with 4 bytes that point to the next (0 on the last). There is a formula for how much stays (section 1.6 of fileformat2): with usable size U and payload length P, a table leaf's inline limit is X = U − 35. If P ≤ X the whole payload stays inline; otherwise at least M = ⌊(U−12)×32/255⌋ − 23 bytes stay, chosen so that the spilled part fills whole overflow pages where possible. On this machine's 512-byte pages X = {=t.X500} and M = {=t.M500}; on a 4096-byte page with no reserved area X = {=t.X4096}. Large text and images usually start an overflow chain, and reading such a row means walking the chain page by page.

The model encodes only integers, text and NULL. Floats (type code 7), BLOBs and, since 3.45.0, JSONB are stored by the same rules but are not in the inspector. The full comparison rules of dynamic typing (affinity and conversions during comparison) are in sqlite.org's datatype3.html; this chapter stops at the storage layer. {.take}

## How Pages Grow into a Tree {#ch4}

::: strings
toc: Page splits and height
:::

Each ordinary table is a B+ tree keyed by rowid (data only in the leaves; a table declared WITHOUT ROWID is the exception, stored by its primary key in the same kind of B-tree as an index) and each index is a B-tree keyed by the indexed columns. When rows are appended in rowid order, a full leaf is left exactly as it is and the new row starts a page of its own, so a table written in order has almost every page full. {.law}

The page inspector stops at {=t.split} rows by default because that row made the tree one level taller. Each page on this machine has 500 usable bytes; once page 2 (the root of t) held {=t.leafA} rows, row {=t.split} had nowhere to go (with no reserved area it would be row {=t.split0}). Inserting from 0 to 120 rows with the local sqlite3 and comparing the whole file at every step, the model and the real file agree on every byte, including the row at which the split happens.

The split takes two steps (dispatched by balance() in btree.c). First, **the root cannot move**: its page number is written in sqlite_schema, and a new root would mean editing the schema. So balance_deeper() copies the root's entire contents to a new page (page 3), and the root becomes an interior page with a single "right-most child = page 3". The tree grows a level from the bottom up. Second, page 3 is now a full leaf plus one cell that does not fit. A textbook would split it down the middle; SQLite first checks a special case: **the new cell belongs at the very end of the right-most leaf**, which is what an append in rowid order looks like. Then balance_quick() creates just one new leaf (page 4) for that cell and adds a divider key to the parent. The old leaf does not change by a single byte.

::: diagram dg-tree keys=dg.tree
cap: Figure 5. The tree the local sqlite3 wrote after row 31. The root (page 2) is an interior page with one cell, "left child = page 3, keys ≤ 30"; the right-most pointer in its header names page 4. Page 3 holds rows 1–30, untouched; page 4 holds only row 31.
aria: Diagram: the root interior page 2 at the top, pointing left to page 3 (rowids 1 to 30, full) and right to page 4 (rowid 31, nearly empty)
root: Page 2 · interior
rootc: [left 3 · key 30] + right-most 4
l3: Page 3 · leaf
l3s: rowids 1–30, full
l4: Page 4 · leaf
l4s: rowid 31
q1: key ≤ 30 left
q2: key > 30 right
:::

Drag the inspector to 40 rows and look at page 2: the header's first byte is now <code>05</code> (a table interior page), the only cell is the left child <code>00 00 00 03</code> plus the varint <code>1e</code> (30), and the 4 extra header bytes are the right-most child. Page 3 still holds the same {=t.leafA} rows with a gap of only {=t.freeA} bytes, and page 4 holds rows 31 to 40, matching what SQLite's own dbstat virtual table reports.

This fast path explains a rule of thumb: **a table written in auto-increment order wastes almost nothing**, because each leaf is full before the next one starts. With random keys such as UUIDs, a new row lands in a full leaf in the middle of the tree and takes the general path, balance_nonroot(), which takes the cells of up to three neighbouring siblings and redistributes them over several pages. Every page is left with a clear gap after such a split, so the same rows take more pages. The model implements only the append path; balance_nonroot() is described by its effect only.

An interior cell holds only "left child page + key", so one interior page can point to hundreds of children. That is what makes a table a **B+ tree**: data lives only in the leaves, interior pages are signposts, the fan-out is large and the tree is short. An **index** is keyed by "indexed values + rowid" and is a plain B-tree whose interior cells carry the full key (0x02 pages). Finding a row through an index means finding the rowid in the index tree and then finding the row in the table tree (the next chapter's bytecode shows both steps). For how fan-out sets the height in general, see [[how-data-is-found-on-disk#ch2|How Database Indexes Work, chapter 2]]. PostgreSQL's B-tree adds right links and high keys for concurrency ([[how-postgresql-runs-a-query#ch7|nbtree's concurrent splits]]); SQLite needs neither, because it has only one writer (chapter 8).

::: lab ch4-model
model.title: How tall is the tree: rows, page size and row size
model.how: Drag "rows" (log scale, 10 to a billion) and "bytes per row", pick a page size, and watch the height and the pages read per lookup. Push a row past 4,000 bytes to see overflow pages make one row expensive.
ctl.rows: Rows
ctl.pay: Bytes per row
ctl.psize: Page size
cv.aria: Each level of the tree as a bar whose width follows the log of its page count, labelled with the count, plus the path of one lookup
cv.leaf: leaves
cv.int: interior
cv.root: root
cv.path: one lookup by rowid
read.h: Height
read.leaves: Leaf pages
read.fan: Interior fan-out
read.look: Pages per lookup
read.size: File size
say.fit: {rows} rows of {pay} bytes: a leaf holds {cap} rows, an interior page points to {fan} children, the tree is <em>{h}</em> levels tall, and a lookup by rowid reads {look} pages.
say.spill: At {pay} bytes a row is over the inline limit of a {psize}-byte page, so every row adds <em>{ov}</em> overflow page(s); the tree is still {h} levels, but reading one row takes {look} pages.
:::

The default is a very common size: a million rows of 100 bytes on 4096-byte pages. A leaf holds {=t.cap1m} rows, so there are {=t.leaves1m} leaves; an interior cell is about 7 bytes, giving a fan-out of {=t.fan1m}; the tree is only {=t.h1m} levels tall and the file is about {=t.mb1m} MB. At a billion rows the tree is still only {=t.h1b} levels (the file about {=t.gb1b} GB): a lookup by rowid reads at most {=t.h1b} pages, and the top two levels are almost certainly in the cache. The crosscheck built a real database of 200,000 rows of 40-byte BLOBs on this machine: {=t.cc200k} leaf pages, and the interior page count and the height (3) match the model.

The model assumes rows of equal size written in rowid order and never deleted. Random inserts leave the leaves only partly full and the leaf count noticeably higher, though the height usually stays the same because the fan-out is so large. It also leaves out index trees: every index is another tree sorted by its key, and every insert writes to it as well. {.take}

## SQL Is Compiled to Bytecode, and the Planner Picks the Route {#ch5}

::: strings
toc: Bytecode and the planner
:::

SQLite does not interpret SQL directly. Each statement is first compiled into a bytecode program for a register-based virtual machine, and the query planner decides at compile time which index to use and in what order to walk; EXPLAIN prints that program as it is. {.law}

Put EXPLAIN in front of any SQL and sqlite3 prints the compiled program instead of running it. Ask the 40-row table from chapter 4 for <code>SELECT name FROM t WHERE id=7</code> and this machine prints nine instructions:

::: html ch5-code
code.aria: EXPLAIN output for SELECT name FROM t WHERE id=7
code: "addr  opcode       p1  p2  p3  p4  comment\n0     Init         0   7   0       Start at 7\n1     OpenRead     0   2   0   2   root=2 iDb=0; t\n2     Integer      7   1   0       r[1]=7\n3     SeekRowid    0   6   1       intkey=r[1]\n4     Column       0   1   2       r[2]= cursor 0 column 1\n5     ResultRow    2   1   0       output=r[2]\n6     Halt         0   0   0\n7     Transaction  0   0   1   0   usesStmtJournal=0\n8     Goto         0   1   0"
:::

It reads much like assembly. Each instruction has an opcode and up to five operands, P1 to P5. The program starts at 0: Init jumps to 7, Transaction opens a read transaction (the 1 in P3 is the schema cookie recorded at compile time; if the file's cookie has changed when this runs, the schema was altered and the statement recompiles), and Goto goes back to 1. OpenRead 0 2 opens cursor 0 on page 2, the root of t; Integer 7 1 puts the constant 7 in register 1; SeekRowid looks up register 1's value in cursor 0's B-tree and jumps to 6 if it is not there; Column 0 1 2 copies column 1 (name) of the cursor's current row into register 2; ResultRow hands it to the caller, which is when <code>sqlite3_step()</code> returns SQLITE_ROW; the next call to step resumes at 6, Halt, and the program ends.

This is a **register machine**: the operands spell out which registers to read and write. V8's Ignition has most instructions read and write an implicit accumulator ([[how-v8-runs-javascript#ch5|Ignition's accumulator bytecode]]), which makes instructions shorter; an SQLite instruction has to name a cursor, a column, a destination register and a jump target at once, and spelling them out is simpler.

Compiling first pays off because compilation happens once: a prepared statement can be bound to new parameters and run again and again. More important, **every clever decision is made at compile time**: which index, which join order, whether to sort into a temporary table, all frozen into jumps and cursor operations. The virtual machine that runs it is a deliberately dumb big switch (<code>sqlite3VdbeExec()</code> in vdbe.c), and dumb means fast and testable.

::: lab ch5-model
model.title: Bytecode stepper: real programs printed by EXPLAIN on this machine, run against chapter 4's tree
model.how: Pick a statement, press "step" to run one instruction at a time or "run" to finish, and watch the highlighted instruction, the registers, the output, the step count and the pages read. All four programs are what the local sqlite3 printed for the 40-row table t (the "by index" one after creating the index t_qty).
ctl.prog: Statement
ctl.p.point: By rowid
ctl.p.scan: Full scan
ctl.p.index: By index
ctl.p.insert: Insert
ctl.step: Step
ctl.run: Run
ctl.reset: Reset
list.aria: Bytecode listing with the current instruction highlighted
read.steps: Executed
read.pages: Pages read
read.rows: Rows output
read.regs: Registers
read.out: Output
say.idle: The program has not started. Press "step" once and see where the first instruction, Init, jumps.
say.run: Instruction {pc}: <em>{op}</em>. {note}
say.done: Finished: {steps} instructions executed, <em>{pages}</em> pages read, {rows} row(s) output.
note.Init: Jump to the end of the program to open the transaction.
note.Transaction: Open the transaction and check the schema cookie.
note.Goto: Jump back into the body of the program.
note.OpenRead: Open a read-only cursor on the root page.
note.OpenWrite: Open a writable cursor on the root page.
note.Integer: Put a constant in a register.
note.String8: Put a string constant in a register.
note.SoftNull: Put a NULL for the id column (an INTEGER PRIMARY KEY is not stored in the record).
note.SeekRowid: Descend from the root by rowid, reading one page per level.
note.Column: Read one column of the current row; the record header says at which byte it starts.
note.ResultRow: Hand over one row; sqlite3_step() returns SQLITE_ROW here.
note.Halt: The program ends.
note.Rewind: Move the cursor to the first row of the left-most leaf.
note.Next: Move to the next row, stepping to the next leaf when this one is done.
note.Le: Compare, and skip the output if the WHERE clause fails.
note.SeekGE: Find the first index entry ≥ the key.
note.IdxGT: The index entry is past the key, so the loop ends.
note.DeferredSeek: Note the rowid from the index entry; look it up in the table only when a column is needed.
note.NewRowid: Take the largest rowid plus one as the new row's rowid.
note.MakeRecord: Encode three registers as one record (chapter 3's format).
note.Insert: Insert the record into the table's B-tree (splitting as in chapter 4 if needed).
:::

Compare the four programs in the stepper. **By rowid** takes only {=v.pointSteps} steps and reads {=v.pointPages} pages (the root and one leaf). The **full scan** <code>SELECT name, qty FROM t WHERE qty &gt; 200</code> has no index to use: it does a Rewind to the first row and loops through Column, Le and Next over all 40 rows, executing {=v.scanSteps} instructions and outputting {=v.scanRows} rows. It reads only {=v.scanPages} pages because 40 rows fit in two leaves, but its instruction count grows with the row count. The **by index** program opens a second cursor (OpenRead 1 5, page 5 being the root of index t_qty); SeekGE finds the first entry with qty = 70, DeferredSeek notes its rowid, and only when Column needs the name does it look in the table tree: {=v.idxSteps} steps, {=v.idxPages} pages. The **insert** program uses MakeRecord to encode NULL, <code>'kiwi'</code> and 5 as <code>{=v.insRec}</code>, exactly chapter 3's format worked by hand, and Insert hands it to the B-tree.

**Where does the planner decide?** While generating this program. For the same <code>SELECT name, qty FROM t WHERE qty &gt; 200</code>, the planner has only one option before the index exists, a full scan; once t_qty exists, the plan this machine prints changes at once:

::: html ch5-plans keys=ch5.p
code.aria: EXPLAIN QUERY PLAN output for the same queries before and after creating the index, and after ANALYZE
code: "-- no index\nEXPLAIN QUERY PLAN SELECT name, qty FROM t WHERE qty > 200;\n`--SCAN t\n\n-- after CREATE INDEX t_qty ON t(qty)\nEXPLAIN QUERY PLAN SELECT name, qty FROM t WHERE qty > 200;\n`--SEARCH t USING INDEX t_qty (qty>?)\nEXPLAIN QUERY PLAN SELECT name FROM t WHERE name = 'item-3';\n`--SCAN t\n\n-- after ANALYZE, sqlite_stat1 has one row\nSELECT * FROM sqlite_stat1;\nt|t_qty|40 1"
:::

The heart of the planner is where.c. It estimates a cost for each table and each usable index (in rows and pages to read) and looks for the cheapest of all join orders. With many tables the orders grow factorially, so the Next Generation Query Planner (NGQP), in use since 3.8.0 (2013), treats the problem as a shortest path through a graph and keeps only the best few candidate paths at each step. Without statistics it can only guess, with fixed rules of thumb, how many rows a condition removes; after ANALYZE, sqlite_stat1 records how many rows each index key matches on average (the <code>40 1</code> above: 40 entries, an average of 1 row per qty value), and the estimates improve. The official advice is for applications to run <code>PRAGMA optimize</code> from time to time. The exact cost formulas and default ratios have been retuned between versions and are not repeated here.

The idea is the same as PostgreSQL's planner ([[how-postgresql-runs-a-query#ch1|PostgreSQL's query pipeline]]), with fewer statistics and a lighter planner.

The stepper implements only the twenty or so opcodes these four programs use; the full list in opcode.html runs to well over a hundred. "Pages read" counts the distinct pages a cursor visits and ignores whether they were cached; in real execution the upper levels are almost always in the cache. {.take}

## The Rollback Journal: Save the Old Pages, Then Touch the Database {#ch6}

::: strings
toc: Rollback journal
:::

In the classic mode, before changing the database SQLite saves the pages it will change, as they are, into a -journal file beside it and forces them to disk; if that file is still there after a crash, the old pages are copied back. The moment it is deleted is the commit. {.law}

Now back to the opening question. An <code>INSERT INTO t VALUES (...)</code> ends up changing two pages: the table's leaf, and page 1, whose change counter goes up by one. If the power fails after the first page is written and before the second, the file is half new and half old: the leaf has the new row and the header says nothing happened, or worse, a single page was only partly written (a "torn page"). A database has to guarantee all or nothing; that is **atomic commit**.

SQLite's classic answer, drawn step by step in atomiccommit.html and implemented in pager.c, is the **rollback journal**:

::: diagram dg-journal keys=dg.journal
cap: Figure 6. The order of disk operations for one commit in rollback-journal mode (journal_mode=DELETE, synchronous=FULL). Grey boxes are writes that only reached the OS cache, gold boxes are fsyncs; the moment the journal is deleted is the commit point. Schematic, not to scale.
aria: Diagram: time runs top to bottom; write the original pages to the journal, fsync the journal, write the page count into the journal header, fsync the journal again, write the database pages, fsync the database, and finally delete the journal, which is the commit
s1: write originals to journal
s2: fsync journal
s3: write page count
s4: fsync journal
s5: write database pages
s6: fsync database
s7: delete journal = commit
fj: shop.db-journal
fd: shop.db
:::

1. Having taken the write lock (chapter 8), write the **original contents of every page about to change**, with its page number, into <code>shop.db-journal</code>. The journal begins with the 8-byte magic <code>d9 d5 05 f9 20 a1 63 d7</code>, and its header records the database size before the transaction, a random nonce (used for each page's checksum) and the number of pages in the journal. {#s1}
2. **fsync the journal.** Under <code>synchronous=FULL</code> (the default here), pager.c first flushes the journal contents, **then** writes the page count into the journal header and flushes again. Why twice? As the source comments put it: only once the original pages are known to be on disk may the header claim "I am a valid journal"; otherwise recovery after a crash could "restore" the database from a broken journal, which is worse than no recovery at all. {#s2}
3. Write the new contents into the database file. {#s3}
4. **fsync the database file.** {#s4}
5. **Delete the journal file.** That is the commit point. {#s5}

After a crash, whoever opens the database next first looks for a "hot journal": a journal file that exists, has a non-zero page count in its header, and is not covered by another process's write lock. If there is one, someone was interrupted halfway through a change, so the original pages in the journal are copied back into the database one by one, the database is fsynced and the journal deleted, and the database is back to where it was before the transaction began. If there is no journal, either the transaction never started changing the database or it finished committing, and the database file is correct as it stands.

::: lab ch6-model
model.title: Lose power anywhere: enumerate every combination that might have reached the disk
model.how: Pick a journal mode and drag "power cut". Every write before it that was not fsynced may or may not have reached the disk: the model enumerates all combinations, runs recovery on each, and counts whether the result is the old version, the new one, or a torn mix of both. Then tick "drive lies about fsync".
ctl.mode: Journal
ctl.m.journal: Rollback
ctl.m.wal: WAL
ctl.sync: synchronous
ctl.s.full: FULL
ctl.s.normal: NORMAL
ctl.cut: Power cut
ctl.lies: Drive lies about fsync
cv.aria: Top: the steps of this commit, with the power cut marked by a red line. Bottom: how many possible results recover to the old version, the new version, or a torn state
cv.old: old version
cv.new: new version
cv.torn: torn
cv.cut: power cut
cv.ack: commit reported
cv.ckpt: checkpoint
step.jw: write originals to journal
step.js1: fsync journal
step.jh: write journal page count
step.js2: fsync journal
step.dA: write database page A
step.dB: write database page B
step.ds: fsync database
step.jdel: delete journal
step.fA: append frame A
step.fB: append frame B (commit)
step.ws: fsync WAL
step.cA: checkpoint writes A
step.cB: checkpoint writes B
step.cs: fsync database
step.wr: reset WAL
read.cases: Possible disk states
read.old: Recover to old
read.new: Recover to new
read.torn: Torn
say.before: Power fails before step {k}: all {cases} possible states recover to a <em>complete</em> old or new version. The application has not been told the commit succeeded, so going back to the old version is allowed.
say.after: The application has been told the commit succeeded. Of {cases} possible states, {new} recover to the new version and <em>{lost}</em> go back to the old one: atomicity holds, but this commit may be lost after the power cut.
say.torn: Of {cases} possible disk states, <em>{torn}</em> recover to a mix of old and new: one page new, the other old. That is a corrupt database.
say.safe: The power fails after this step, and all {cases} possible states recover to the new version.
:::

Drag the power cut from left to right. In rollback-journal mode, wherever it falls, every possible disk state recovers to one of two outcomes, the complete old version or the complete new one: **the torn count is always {=j.tornHonest}**. The dangerous moment is between "write database page A" and "write database page B": page A may already be on disk and B not yet, but the journal is complete and flushed, and recovery copies A's old value back.

Drag to the last position and one detail appears: deleting a file is a directory change, which may not have reached the disk when the power fails either. If the journal "comes back", a transaction already reported as successful is rolled back. Nothing is corrupt, but the commit is lost. That is a conservative assumption of the model; whether it happens depends on the file system. <code>synchronous=EXTRA</code> syncs the containing directory once more after the journal is deleted.

Now tick "drive lies about fsync". Some consumer drives and virtualisation layers report a write as done when it has only reached their own cache, so every write may land in any order and any combination. Drag again: once "write database page A" has run, torn results appear (up to {=j.tornLies} at one position), because the database pages reached the disk before the journal did and recovery finds no journal. howtocorrupt.html lists this among the ways to corrupt an SQLite database: **every guarantee rests on fsync telling the truth**, and no software can make up for it.

With two pages and a few dozen combinations the model can enumerate everything; a real transaction may change thousands of pages, but the argument is the same: before the commit point, every changed page has an original already safe on disk. The model treats a page as the unit of atomic writes and does not simulate a half-written page; SQLite's journal carries a checksum per page to recognise journal records that were not completely written. PostgreSQL logs the new contents (redo) and uses full-page writes against torn pages ([[how-postgresql-runs-a-query#ch9|full-page writes]]); SQLite's rollback journal logs the old contents (undo). Both are instances of the general idea of logging before touching data, which belongs to the fundamentals series' essay on transactions. {.take}

## WAL: Append Only, and Readers See a Snapshot {#ch7}

::: strings
toc: WAL and checkpoints
:::

WAL mode turns it around: the database file stays put, new pages are appended to the end of a -wal file, and a commit frame with a valid checksum is the commit. Each reader sees a snapshot up to the frame where it began, so readers and the writer do not block each other. The price is that new pages must eventually be copied back by a checkpoint, and a reader that never finishes makes the WAL keep growing. {.law}

In rollback mode the writer must hold the whole file to itself while it commits, and all readers stop (chapter 8). Version 3.7.0 in 2010 introduced **write-ahead log mode** (WAL). It is switched on with one <code>PRAGMA journal_mode=WAL;</code>, and from then on two more files sit beside the database: <code>shop.db-wal</code> and <code>shop.db-shm</code>.

::: diagram dg-wal keys=dg.wal
cap: Figure 7. The structure of a WAL file (after wal.html): a 32-byte header followed by frames, each a 24-byte frame header plus a whole page. A commit frame has a non-zero "database size after commit". The wal-index in the -shm file records which frame holds the newest copy of each page, and each reader's "read up to this frame" mark. Schematic, not to scale.
aria: Diagram: after the WAL header come frames 1 to 5, of which frames 3 and 5 are commit frames; below, the wal-index marks how far each of two readers reads, and the checkpoint can copy only up to the earlier of the two marks
hdr: header 32 B
fh: frame header 24 B
pg: one page
c: commit
r1: reader 1: up to frame 3
r2: reader 2: up to frame 5
ck: checkpoint stops here
idx: -shm: wal-index (page → newest frame)
:::

The **WAL file** begins with a 32-byte header: the magic <code>0x377f0682</code> or <code>0x377f0683</code> (whose low bit says whether checksums read words big- or little-endian), the version 3007000, the page size, a checkpoint sequence number, two random "salts" and the header's own checksum. Then come **frames**: a 24-byte frame header (the page number, the "database size in pages after commit" that only commit frames fill in, copies of the two salts and two 32-bit checksums) followed by a whole page. A 4096-byte page makes a {=w.frame4096}-byte frame. Writing a transaction means appending the changed pages as frames, filling in the size on the last one, and (under <code>synchronous=FULL</code>) fsyncing the WAL once. Only once, and as a sequential write.

**The commit point** is defined by recovery. When the database is opened and a WAL exists, SQLite reads it from the start: each frame's salts must match the header and its checksum must check out. The checksum is **cumulative**, computed all the way from the header (taking two 32-bit words x and y at a time: s0 += x + s1, s1 += y + s0), so if any frame in the middle is incomplete or out of order, every frame after it fails too. The valid content ends at the last commit frame that passes; an unfinished transaction is ignored as a whole. A real WAL file produced on this machine by two INSERTs (in tests/fixtures/) was checked frame by frame with this algorithm, and both frames' checksums match the ones in the file; its magic is 0x377f0682, meaning words are read little-endian.

Go back to the power-cut lab in chapter 6 and switch to **WAL**. A power cut before the WAL is fsynced can leave the old or the new version (the application has not been told it succeeded); after that, everything recovers to the new version, even in the middle of a checkpoint, because the frames are still in the WAL. Switch synchronous to **NORMAL** (a common choice in WAL mode: no fsync at commit, only before checkpoints): a power cut after a commit can lose the latest transactions, but **the torn count stays at zero**, "consistent but not necessarily durable", which is exactly how wal.html describes it. Tick "drive lies about fsync" and WAL cannot help either: committed data can be lost, and once a checkpoint starts copying pages back it can be torn as well.

**How do readers avoid waiting for the writer?** When a read transaction starts it records in the wal-index, in the -shm file, the frame it can see up to: its read mark. To read a page it first looks up the wal-index hash table for a copy of that page in the WAL no later than its mark; if there is one it reads that frame, otherwise it reads the database file. The writer only appends at the end and never touches what a reader needs. That is the snapshot: its granularity is the whole database and its unit the frame number; PostgreSQL does something similar with per-row versions ([[how-postgresql-runs-a-query#ch4|MVCC snapshots]]). The -shm file is shared between processes by memory mapping (the same page sharing is described in [[how-virtual-memory-works#ch9|fork and copy-on-write]]), which is why WAL cannot be used on a network file system: separate machines cannot share that memory.

A **checkpoint** copies the new pages from the WAL back into the database file. By default, after every commit that leaves {=w.auto} pages or more in the WAL, a passive (PASSIVE) checkpoint runs automatically. Once everything is copied and the database fsynced, the next writer can "rewind" the WAL to its beginning (with a new pair of salts, which invalidates all old frames). The file itself does not shrink; with default settings it typically stays at about {=w.autoMiB} MiB.

But a checkpoint has one iron rule: **while some reader may still read the old version of a page from the database file, the new version must not be copied over it**. So it copies only up to the oldest reader's mark, and the WAL can rewind only once everything is copied and no reader is using it. One read transaction that never ends (a background job that opened a transaction and forgot it, a cursor spending ten minutes walking a large table) is enough to make the WAL grow and grow.

::: lab ch7-model
model.title: One reader that never lets go: the writer keeps committing, so what happens to the WAL?
model.how: The writer commits 20 pages per time unit. Drag how long the long read transaction lasts and switch between WAL and rollback: in WAL watch the gold line (frames in the WAL) and the green line (frames copied back); in rollback count the commits that cannot get the lock.
ctl.mode: Journal
ctl.m.wal: WAL
ctl.m.journal: Rollback
ctl.long: Long read transaction
ctl.len: Reader lasts
cv.aria: Time runs left to right; in WAL mode the chart shows frames in the WAL and frames copied back, with the reader's span shaded; in rollback mode it shows cumulative successful commits and SQLITE_BUSY failures
cv.t: time
cv.mx: frames in WAL
cv.bf: copied back
cv.rd: reader
cv.ok: commits
cv.busy: SQLITE_BUSY
read.commits: Commits
read.busy: SQLITE_BUSY
read.max: Most WAL frames
read.size: WAL file size
say.walIdle: No long reader: a checkpoint every 1,000 pages, the WAL rewinds, and the file holds steady at <em>{size}</em>.
say.walPinned: While the reader is open the checkpoint can copy only up to its read mark, the WAL cannot rewind, and it grows to <em>{frames}</em> frames, {size}.
say.jrnIdle: In rollback mode with no long reader the writer gets the exclusive lock every time, and all {commits} commits succeed.
say.jrnBusy: While the reader holds a shared lock the writer cannot get the exclusive lock it needs to commit: <em>{busy}</em> commits time out with SQLITE_BUSY.
:::

With the defaults, a read transaction lasting 140 time units grows the WAL to {=w.pinFrames} frames, about {=w.pinMB} MB, over three times the usual size; once the reader ends, the next checkpoint copies everything. This is called **checkpoint starvation**, and wal.html has a section on it. The remedies: do not leave read transactions open; run <code>PRAGMA wal_checkpoint(TRUNCATE)</code> by hand when idle; or set <code>journal_size_limit</code> to cut the WAL back after a rewind.

Switch to rollback and the same reader has a completely different effect: the writer cannot commit at all while the reader is there, and {=l.busy} of {=l.ticks} commits get SQLITE_BUSY. With one reader that will not let go, one mode makes the file fat and the other makes the writer stall.

The model makes time integer steps with a fixed number of pages per commit, and assumes the checkpoint always runs right after a commit and copies every frame it may; real checkpoints also come in more aggressive FULL, RESTART and TRUNCATE modes. One very large transaction also makes the WAL grow with it. {.take}

## Five Locks and a Single Writer {#ch8}

::: strings
toc: File locks, one writer
:::

In rollback mode each connection holds one of five lock levels; any number of shared locks may coexist, but there is at most one reserved lock, that is, at most one writer. In WAL mode readers drop out of this contest, but there is still only one writer. {.law}

With no server to queue requests, all coordination rests on the operating system's file locks (byte-range fcntl() locks on Unix, in os_unix.c). lockingv3.html defines five states:

::: diagram dg-locks keys=dg.locks
cap: Figure 8. A connection's lock states in rollback mode. Readers stop at SHARED; a would-be writer first climbs to RESERVED, while others can still read; before actually writing the database file it passes through PENDING (which keeps new readers out) to EXCLUSIVE. Schematic, not to scale.
aria: Diagram: five lock states stacked from top to bottom, UNLOCKED, SHARED, RESERVED, PENDING and EXCLUSIVE, with arrows for the upgrade path and a note on what each level lets others do
u: UNLOCKED
s: SHARED
r: RESERVED
p: PENDING
e: EXCLUSIVE
us: neither reading nor writing
ss: reading, many at once
rs: about to write, only one
ps: waiting for readers to leave
es: writing the database file
n1: others can still read
n2: no new readers
:::

- **UNLOCKED**: no transaction open. {#k1}
- **SHARED**: reading. Any number of connections can hold it at once. {#k2}
- **RESERVED**: planning to write. The holder can start changing pages in its own cache and writing the rollback journal but has not touched the database file; other connections can still take SHARED locks and read. Only one RESERVED lock can exist at a time, and that is where "one writer" comes from. {#k3}
- **PENDING**: about to commit, waiting for current readers to finish. It allows no new SHARED locks, so a writer cannot be starved by a stream of new readers. {#k4}
- **EXCLUSIVE**: sole access; the database file can be written. {#k5}

These locks sit on fixed bytes of the file: the "lock-byte page" that starts at offset 1 GiB (<code>0x40000000</code>) never holds data and exists only to be locked with fcntl(). Even a database of a few KB locks bytes at 1 GiB; byte-range locks do not need the file to be that long.

Look back at the rollback mode in chapter 7's lab: the long reader holds SHARED throughout. The writer can get RESERVED and change pages in its cache, but committing means climbing to EXCLUSIVE, which has to wait for the reader to let go. How long it waits is set by <code>busy_timeout</code>, which defaults to 0, an immediate SQLITE_BUSY; with a timeout set, SQLite sleeps and retries, and when time runs out it still returns SQLITE_BUSY. That is where those {=l.busy} failures come from.

The classic deadlock shape: two connections both open transactions with the default <code>BEGIN</code> (DEFERRED), both read first (each holding SHARED), then both want to write. The first climbs to RESERVED and must wait for the second to drop SHARED before it can commit; the second wants RESERVED and must wait for the first. SQLite spots this and makes the second return SQLITE_BUSY **at once**, without waiting out the timeout. So a transaction that is known to write should start with <code>BEGIN IMMEDIATE</code>, which takes RESERVED at the start and fails, if it must, before anything has been read.

WAL mode uses a different set of locks (on the wal-index in -shm, for read marks, the writer and checkpoints). Readers no longer hold anything that blocks the writer, and the writer does not block readers. But **there is still only one writer**: a WAL has only one end, and two writers cannot append to it at once. SQLite's concurrency model fits in a phrase: **many readers, one writer**.

That sounds conservative, but on a phone app, a desktop program or a website on a single server, writes are usually a stream of small transactions one after another, and a single writer is plenty (how fast depends on fsync speed and the synchronous setting). The wall comes with many processes doing long write transactions at once, or with a database on a network file system whose locks cannot be trusted.

Figure 8 shows only states and compatibility, not a famous trap of POSIX locks: when any file descriptor for a file is close()d within a process, **all** of that process's fcntl() locks on the file are released. SQLite works around this internally by keeping a single lock record per file, but if the application itself open()s and close()s the database file, the locks can silently disappear (chapter 9). {.take}

## Why It Can Claim to Be Reliable: a Ledger {#ch9}

::: strings
toc: A reliability ledger
:::

SQLite's reliability comes from three things: a test suite hundreds of times larger than the library, fault injection that simulates power loss and running out of memory, and a candid list of the ways to break it. The guarantees are conditional, and the conditions are on that list. {.law}

sqlite.org's testing.html describes the testing. A few points stand out:

- **The test code is hundreds of times larger than the library** (the exact ratio changes with each version; only the order of magnitude is given here). There are several independent harnesses: the open-source TCL tests, the proprietary TH3 (which can run on embedded devices), SQL logic tests that compare results with PostgreSQL, MySQL and others, and the project's own fuzzer, dbsqlfuzz. {#t1}
- **100% branch coverage and MC/DC coverage.** MC/DC (modified condition/decision coverage) is what the avionics standard DO-178B/C requires at its highest safety level: every condition in every decision must be shown to affect the outcome independently. SQLite states that TH3 reaches 100% on release builds. {#t2}
- **Fault injection.** The Nth malloc() fails, the Nth I/O fails; a VFS that simulates power loss "pulls the plug" after any write and scrambles the order in which unsynced writes reach the disk, and the test checks that the database can only be in its before or after state. That is chapter 6's power-cut lab, on a much larger scale. {#t3}
- **Fuzzing.** Mutated SQL and mutated database files are fed to it continuously (including OSS-Fuzz and the project's own dbsqlfuzz). {#t4}

Put that next to chapters 6 to 8 and the ledger reads:

### What holds {#h.held .sub3}

- <span class="tag h">Holds</span> **Atomic commit**: provided fsync tells the truth and file locks work, a transaction is all or nothing. In the power-cut lab, every combination enumerated under the rollback journal and under WAL (FULL or NORMAL) has zero torn results, in line with the argument in atomiccommit.html and the test suite's crash simulation. {#h1}
- <span class="tag h">Holds</span> **A stable file format**: backwards compatible since 3.0.0 in 2004. The bytes a 2026 binary wrote for this essay match, byte for byte, the layout fileformat2 describes. {#h2}

### What is conditional {#h.cond .sub3}

- <span class="tag m">Conditional</span> **Durability** depends on <code>synchronous</code>. WAL with NORMAL is consistent but may lose the latest commits; in rollback mode, whether deleting the journal is durable depends on the file system. {#c1}
- <span class="tag m">Conditional</span> **Concurrency**: many readers, one writer; an unfinished read transaction makes the WAL grow in WAL mode and locks the writer out in rollback mode. {#c2}
- <span class="tag m">Conditional</span> **"100% test coverage"** covers SQLite's own code, not your file system, your drive, or how your application uses it. {#c3}

### What breaks {#h.broken .sub3}

howtocorrupt.html is an unusually frank document listing how SQLite databases get corrupted in the real world. Nearly every item matches a chapter of this essay:

- <span class="tag l">Breaks</span> **A drive or virtualisation layer that lies about fsync** (the switch in chapter 6): every guarantee is gone. {#b1}
- <span class="tag l">Breaks</span> **File locks that do not work**: a database on a network file system with unreliable locks, or an application that open()s and close()s the database file itself, so that the POSIX rule releases all of the process's locks (chapter 8). Two writers each believe they have the file to themselves, and the file is corrupted. {#b2}
- <span class="tag l">Breaks</span> **A hot journal separated from its database**: after a crash someone copies only the .db file and not the -journal, or deletes or renames the journal. Recovery cannot find the original pages and a half-finished transaction stays in the file for good (chapter 6). Likewise, in WAL mode, backing up the .db without the -wal loses commits that were not yet checkpointed. {#b3}
- <span class="tag l">Breaks</span> **Backing up with a plain file copy during a transaction**: the copy may hold a mix of old and new pages. Use <code>VACUUM INTO</code> or the online backup API. {#b4}
- <span class="tag l">Breaks</span> **Other code writing into the file**: for instance, code that keeps writing to a file descriptor after closing it, when that number has since been reused for the database file. {#b5}

The "holds" part is supported, under stated conditions, by the argument, by the tests and by this page's models; none of the "breaks" items is a bug in SQLite's own code, and every one is a broken precondition. A library that works only through a file and file locks can promise nothing beyond that boundary. {.take}

## Where the Frontier Is (December 2026) {#ch10}

::: strings
toc: The frontier
:::

SQLite's format and core barely move; the change is all around them: running in browsers, serving as the main database on servers, loosening the single writer, and copying one file to many machines. {.law}

### Established {#h.est .sub3}

- <span class="tag h">Established</span> **SQLite in the browser**: since 3.40.0 (November 2022) sqlite.org publishes an official WebAssembly build with a VFS on the browser's Origin Private File System (OPFS), so a web page can keep a real SQLite database persistently on the device. This is chapter 1's "swap the VFS". {#e1}
- <span class="tag h">Established</span> **JSONB**: 3.45.0 (January 2024) added a binary storage format for JSON, which in a record is still a BLOB stored under chapter 3's serial-type rules. {#e2}
- <span class="tag h">Established</span> **STRICT tables**: optional strict type checking since 3.37.0 (2021), an answer to years of criticism of dynamic typing (chapter 3). {#e3}

### Demonstrated {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **Loosening the single writer**: SQLite's own repository has long carried two branches not merged into the trunk. begin-concurrent lets several write transactions proceed optimistically and checks for conflicts page by page at commit; wal2 alternates between two WAL files so a checkpoint is not held back indefinitely by a long reader (chapter 7's problem). As of this writing neither is a feature of the released library. There is also an experimental HC-tree backend aimed at higher write concurrency. {#d1}
- <span class="tag m">Demonstrated</span> **Replication and streaming backup**: Litestream (from 2021) streams new WAL frames to object storage in the background for disaster recovery; LiteFS (Fly.io, 2022) intercepts writes through a FUSE file system and replicates transactions to read-only replicas. Both rely on chapter 7's fact that the frames in a WAL are an ordered record of changes. {#d2}
- <span class="tag m">Demonstrated</span> **A storage engine for cloud services**: Cloudflare's D1 and Durable Objects storage, and several "edge database" products, put SQLite on the server with one database file per tenant or per object. Ruby on Rails 8 (2024) treats SQLite as a first-class choice for production. {#d3}

### Claimed {#h.claim .sub3}

- <span class="tag l">Claimed</span> **Rewrites**: the company Turso first forked SQLite as libSQL in 2022, then began a from-scratch rewrite in Rust of an engine compatible with SQLite's file format (first called Limbo, later renamed Turso), claiming concurrent writes and asynchronous I/O. As of this writing these are vendor statements; their compatibility and reliability have not been publicly tested at anything like the scale of SQLite's own test suite. {#c1f}
- <span class="tag l">Claimed</span> **"SQLite is enough for most websites"**: a popular claim in recent years. The fact behind it is that a single writer in WAL mode has enough throughput for many small and medium sites; whether it is "enough" depends on how long and how many the write transactions are (chapter 8), and is not a general conclusion. {#c2f}

The dates and version numbers in this chapter were written from memory and not rechecked against each release note; for exact dates see sqlite.org's changes.html and each project's release pages. {.take}

## Three Questions to Ask When Something Goes Wrong {#ch11}

::: strings
toc: Three questions
:::

When you see <code>database is locked</code>, a file that keeps growing, or wrong data after a power cut, ask three questions first. {.law}

{.qs}
- **What journal mode and synchronous level is it using?** <code>PRAGMA journal_mode;</code> and <code>PRAGMA synchronous;</code> decide what you can count on after a power cut (chapters 6 and 7): the rollback journal with FULL, or WAL with FULL, means "committed means kept"; WAL with NORMAL means "never corrupt, but may lose the last few". For backups, take the -wal too, or use <code>VACUUM INTO</code> or the backup API; never copy a file that is being written (chapter 9). {#q1}
- **Is a read or write transaction left open somewhere?** SQLITE_BUSY and an ever-growing WAL nearly always share one cause: a transaction that was never committed, or a statement that was never <code>reset</code> (chapters 7 and 8). Start transactions that will write with <code>BEGIN IMMEDIATE</code>, give connections a <code>busy_timeout</code>, and have background jobs commit in batches. {#q2}
- **Where does the file live, and who else touches it?** On network file systems, sync folders and volumes shared between containers, file locks and fsync may not be reliable (chapters 8 and 9). Let only SQLite open the file; if several machines need it, that is a job for a server database or for a replication tool such as Litestream (chapter 10). {#q3}

In one sentence: SQLite fits a database in one file with **pages of equal size, compact cells and varints inside them, B+ trees sorted by rowid, bytecode whose decisions are made at compile time, journals that save the old pages or append the new ones before touching the database, and file locks that allow one writer at a time**; nearly every production incident can be traced to one layer of this picture. {#sum .sum}

Further reading: [[how-postgresql-runs-a-query]] (how a server database does the same jobs: multiversion concurrency, a redo log, full-page writes), [[how-the-os-talks-to-hardware]] (where fsync and the page cache actually sit), [[what-a-drive-is-made-of]] (why a drive may "lie" about finishing a write), [[hashing]] (the wal-index finds frames by page number with a hash table), [[how-redis-answers-in-microseconds#ch7|Redis persistence]] (another append-only log: the AOF). {#links}

::: footer
**Sources.** sqlite.org's fileformat2.html, atomiccommit.html, wal.html, lockingv3.html, howtocorrupt.html, testing.html, arch.html, opcode.html and queryplanner-ng.html. Code is cited by file and function only (<code>balance_deeper</code> / <code>balance_quick</code> / <code>balance_nonroot</code> in btree.c, pager.c, wal.c, vdbe.c, where.c, os_unix.c), not checked line by line at a release tag. Bytes, EXPLAIN output and defaults come from the sqlite3 3.54.0 that ships with macOS on the build machine (built 2026-04-09, 12 reserved bytes per page). Unchecked items are listed in <code>BRIEF.md</code>.

**Models and crosscheck.** The five models are reimplemented in <code>models.js</code>; tools/crosscheck.cjs runs the local sqlite3 and compares whole files byte for byte from 0 to 120 rows (overflow pages included), the leaf count and height of a 200,000-row table, the four EXPLAIN listings and their query results, and verifies the checksums of a real WAL file. Written by Claude (AI).
:::
