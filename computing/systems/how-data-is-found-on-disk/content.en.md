---
lang: en
title: How Database Indexes Work: B-Trees vs LSM Trees · An Interactive Essay
desc: How a database index finds one row in 100 million by reading three or four pages: B-trees, composite indexes, LSM trees, Bloom filters, and which to use.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.b: B+ tree
u.l: LSM tree
u.pair: B+ tree {b} · LSM {l}
u.pages: {v} pages
u.pct: {v}%
u.x: {v}×
u.none: none
:::

# How Database Indexes Work: B-Trees vs LSM Trees {#hero}

::: strings
kicker: Computing · Systems · An interactive essay
:::

Why does finding one row in a hundred million take only three or four page reads?<br>And if B-trees are that good, why do some engines write layers of logs instead? {.sub}

A database index finds a row quickly not by comparing less but by **moving less**. A disk hands over at least one whole page at a time, and a page holds hundreds of index entries. Arrange the index as a tree in which every node fills one page (a B-tree) and a hundred million rows need only three or four levels. The top levels stay in memory, so a lookup often reads just a page or two from disk. The price appears on writes: changing one small row means reading and writing back a whole page. Hence the other design, the LSM tree: collect new data in memory, then write it out in sorted batches. Writes get cheap, and the bills for reading and for space change. This essay asks one question throughout: **when data is much bigger than memory, how should it be laid out so that fewer pages have to move?** {.lead}

**This essay was written by an AI.** Its six models are toys that really run on the page. I chose the row sizes, memory sizes and workload mixes to make the effects visible; they are not measurements of any product. I checked a source for every historical, hardware and product figure while writing; the footer lists them and says where one was quoted at second hand. It helps to know how binary search halves a range at each step ([[binary-search]]) and what "grows with size" means ([[sorting#step4|Big O notation]]). For the insides of particular products, see [[how-postgresql-runs-a-query]] and [[how-sqlite-fits-a-database-in-one-file]]; for the machinery that survives a power cut, see [[how-a-database-keeps-its-promises]]. {.note}

## Binary Search Is Already Fast. Why Is It Slow on Disk? {#ch1}

::: strings
toc: Count pages, not comparisons
:::

When data lives on disk, nearly all the time goes into moving pages. Judge an algorithm by how many pages it reads, not by how many comparisons it makes. {.law}

A paper phone book is sorted by name. To find someone, you open it in the middle, take a look, and halve again. The slow part is turning the pages; reading what is on them takes a moment. A file on disk is the same, only more so.

Disks do not deliver single rows. Operating systems and databases cut files into fixed-size **pages**, commonly 4 KB, 8 KB or 16 KB, and read and write whole pages. If you want one 100-byte row, the entire page around it comes into memory. In return, once a page is in memory, looking up anything else on it costs almost nothing.

::: diagram dg-page keys=dg.page
cap: Figure 1. Ask for one row, get a whole page. Schematic, not to scale: an 8 KB page holds about eighty rows of 100 bytes.
aria: Schematic: a row of pages on disk, one of them enlarged to show eight rows, only one of which is wanted
disk: A file on disk, cut into pages
page: the page
size: e.g. 8 KB
row: your row
law: One row wanted, one whole page moved
:::

How long does moving a page take? A hard disk first moves its head into place, then waits for the platter to turn. For one 7,200 rpm desktop drive from 2009, the manual gives an average seek of 8.5 milliseconds and an average rotational wait of 4.16 milliseconds, so more than ten milliseconds in all ([[what-a-drive-is-made-of#ch2|platters and heads]] has the details). A solid-state drive has no moving parts. Two consumer SSDs from 2021 and 2022 are rated at 13,000 and 22,000 random reads per second when asked one at a time, which works out to about 77 and 45 microseconds each. Either way, that is orders of magnitude slower than one comparison in memory.

Now a concrete calculation. Take a hundred million rows of 100 bytes, sorted by ID and packed into 8 KB pages, 81 rows to a page, {=p.file} pages in total. Finding row 73,000,000 by binary search takes {=p.comp} comparisons. That is the gift of logarithmic growth: twice the rows, one more comparison (a [[exponents-logarithms#step2|logarithm]] counts how many times you can halve). But on which pages do those {=p.comp} comparisons land?

::: diagram dg-probe keys=dg.probe
cap: Figure 2. Every comparison in one binary search over a hundred million rows, numbered in order. This is computed, not schematic. All the early ones jump to a new page; only the last few fall on a page already fetched.
aria: Twenty-seven numbered squares; most of the early ones are red, meaning a new page must be read, and the last few are green, meaning the page is already in memory
fresh: jumps to a new page: one disk read
same: page already here: no read needed
:::

On {=p.pages} pages. Binary search starts with strides that are too long: first to the middle of the file, then to the three-quarter mark, each jump landing on a page far from the last. Of each page it fetches it uses one row and wastes the other 80. Only when the remaining range is smaller than a page do the last few comparisons become free. On the hard disk above, {=p.pages} random reads take about {=p.hdd} seconds; at 77 microseconds each, {=p.ssd} milliseconds. That sounds tolerable, until you remember that one web page may need dozens of such lookups and one server may handle thousands of requests a second.

So the question becomes: **for every page we fetch, how do we put all the hundreds of values on it to work?**

This model only counts pages. It ignores the discount for reading in order: going straight through a file, a hard disk does not have to seek again and again, so each page is much cheaper. Chapter 4 will need that. {.take}

## What Is a B-Tree, and Why Is It Only Three or Four Levels Deep? {#ch2}

::: strings
toc: B-trees: one page per node
:::

Let each disk read choose among hundreds of branches instead of two, and the tree becomes astonishingly short: a hundred million rows, three or four levels. {.law}

Think of a thick dictionary with thumb notches. You find the notch for S, then the guide words at the top of the page, then the word itself. Each step picks one option out of many.

Apply that to a file, one step at a time. The data is already sorted and spread over many pages. Step one: copy out the **first key** of each page together with the page's location. An entry takes a dozen or so bytes, so the copy is a far smaller file. To find a key, look in the small file to learn which page it is on, then read that page. Step two: the small file itself has many pages, so do the same to it. Repeat until the top is a single page.

That is a **B+ tree**. The top page is the root and the bottom level is the leaves. The data itself, or a pointer to it, sits only in the leaves; the levels above hold only signposts. Rudolf Bayer and Edward McCreight proposed the B-tree in a 1970 report, published as a paper in 1972. The variant that keeps all data in the leaves and links the leaves into a chain is called a B+ tree, and it is usually what "B-tree index" means in a database today.

::: diagram dg-tree keys=dg.tree
cap: Figure 3. A tiny B+ tree. Gold marks the search for 47: not less than 45, so go right; less than 60, so take the first branch; then find it in the leaf. Real nodes hold hundreds of keys; only two or three are drawn here (schematic). The short lines between leaves are the chain: once you have a starting point you can keep reading to the right.
aria: A three-level tree: 45 in the root, two nodes in the middle and six leaves of three keys each, linked in a chain; the path to 47 is highlighted in gold
root: root: one page
leaf: leaves: the data, in order, chained
:::

The number of children a node has is its **fan-out**. Why can it be in the hundreds? Do the sum. An index entry is an 8-byte key plus an 8-byte pointer, 16 bytes. An 8 KB page is typically about 70% full (the next chapter shows where that figure comes from) and so holds {=h.per} entries. Then:

- Leaves: a hundred million entries divided by {=h.per} is {=h.leaves} pages. {#l1}
- One level up: each leaf page needs one signpost, and {=h.leaves} divided by {=h.per} is {=h.l2} pages. {#l2}
- Another level up: {=h.l3} pages. Then the root, 1 page. {#l3}

That makes {=h.h} levels, so finding any row means reading {=h.h} index pages. If the pages were completely full it would be {=h.full} levels. With a hundred times more rows, ten billion, it is still {=h.big} levels. In Big O terms the height is a logarithm whose base is the fan-out: the base has gone from 2 to several hundred.

One thing is often misunderstood. A B+ tree does not make fewer comparisons. Binary search among the {=h.per} entries on a page takes 8 or 9 of them, and over all the levels the total is again about 27, just like plain binary search. The tree only **repackages** those comparisons, so that every eight or so happen on the same page.

The bigger bargain is at the top. Apart from its leaves the whole tree is only {=h.inner} pages, {=h.innerMB} MB, while the full index is {=h.gb} GB. A few megabytes of memory hold every signpost, so what a lookup really reads from disk is often one leaf, plus the page of the table that holds the row.

::: lab ch2-model
model.title: How tall is a B+ tree? An exact calculation
model.how: Drag the number of rows and see how rarely a level is added. Then lengthen the key and watch the fan-out shrink. Finally drag the memory: blue levels fit in memory, gold ones must be read from disk.
cv.aria: Pages in each level from root to leaves, as horizontal bars on a logarithmic scale; blue levels fit in memory
ctl.n: Rows
ctl.k: Key length
ctl.f: How full pages are
ctl.r: Memory for the index
ctl.p: Page size
read.h: Levels
read.d: Index pages read from disk per lookup
read.per: Entries per page (fan-out)
read.size: Index size
read.bin: Binary search over the same entries would read
lv.root: root
lv.leaf: leaves
lv.mid: level {i}
say.disk: An index on {n} rows has *{h}* levels. {ram} of memory holds the top {c}. Index pages still read from disk per lookup: *{d}*.
say.all: An index on {n} rows has *{h}* levels, and {ram} of memory holds all of it: searching the index needs no disk read at all.
say.none: An index on {n} rows has *{h}* levels. With no memory at all, index pages read from disk per lookup: *{d}*.
:::

A little dragging shows two things. The tree gains a level only when the rows multiply by several hundred. Long keys hurt, though: go from 8 bytes to 100 and a page holds only {=h.widePer} entries, so the same hundred million rows need {=h.wide} levels. That is why index keys should be short; a long string as a key costs extra levels and extra space.

There are ordered structures in memory that are not B-trees. Redis sorted sets use a skip list ([[how-redis-answers-in-microseconds#ch5|the skiplist]]), which uses pointers to leap over stretches of data, each leap possibly landing in a different part of memory. That is fine when everything is in memory. On disk, each leap could be another read.

The model treats every entry as the same size and ignores page headers, key compression and the one page of the table itself. It counts a level as cached only if all of it fits; real caches keep individual pages, so part of a level helps too. Products differ as well: SQLite, for example, stores tables as B+ trees, but its indexes keep full keys in the upper levels too ([[how-sqlite-fits-a-database-in-one-file#ch4|the two kinds of tree in SQLite]]). {.take}

## What Is a Page Split, and How Full Are B-Tree Pages? {#ch3}

::: strings
toc: Inserts and page splits
:::

A full page splits in two and passes the dividing key up a level. The tree grows from the root, so every leaf is always equally deep. {.law}

A bookshelf section is full, and a new book belongs in the middle of it. You do not shift every later book along by one. You add a section, move the back half into it, and add a line to the directory. A B+ tree does exactly that.

::: diagram dg-split keys=dg.split
cap: Figure 4. Inserting 25 when a page holds at most 4 keys. It does not fit, so the page splits in two, and 25, the first key of the right-hand page, is copied up as a signpost. The positions are computed by this page's own model.
aria: A page holding 10, 20, 30 and 40 becomes, after inserting 25, two pages holding 10, 20 and 25, 30, 40, with the key 25 in the level above
before: a full page
ins: insert 25
full: no room: split
up: goes up a level
after: Two half-full pages, with room to spare
:::

The level above gains a signpost and may itself be full. Then it splits the same way and passes a key further up. If that happens all the way to the root, the root splits too and a new page is created above it. Only then does the tree get taller, and every leaf gets deeper at once. So the tree needs no separate balancing step: no branch can ever be longer than the others.

Splitting also decides how full pages are. Two freshly split pages are half full; they fill up slowly, then split again. So how full are they on average? Take a guess before you try it.

::: lab ch3-model
model.title: Insert keys into a real B+ tree
model.how: Drag the number of keys and watch leaves fill, split and the tree grow. Then change the order in which keys arrive and compare how full the leaves are. The last tile applies the same rules to a tree with 100 keys per page after 20,000 inserts.
cv.aria: A tree whose leaves are drawn as vertical boxes; the coloured part is used space and the gold leaf received the latest key
ctl.o: Keys arrive
o.random: in random order
o.asc: in ascending order
ctl.e: When appending, start a new page instead of halving
ctl.n: Keys inserted
ctl.c: Keys per page
read.leaves: Leaves
read.h: Levels
read.s: Splits
read.f: Average leaf fill
read.big: Average fill, big tree
say.random: {n} keys in random order used {l} leaves, on average *{f}%* full. Later keys can still fall into the gaps each split leaves.
say.asc: {n} keys in ascending order used {l} leaves, on average *{f}%* full. New keys always land at the far right, so nobody ever fills the half-empty pages behind.
say.edge: When appending at the right end, the old page stays full and a new one starts: {l} leaves, on average *{f}%* full.
say.edgeRandom: With keys in random order the append shortcut rarely applies: *{f}%* full on average, about the same as halving.
:::

In the big tree, random inserts leave pages {=s.rand}% full. That is no accident. Andrew Yao analysed randomly grown B-trees in 1978 and found that for large nodes the average fill approaches ln 2, about 69%. This is the "70% full" of the previous chapter. Ascending inserts do worse, at {=s.asc}%: the left half of every split never sees another key.

Auto-increment IDs and timestamps arrive in exactly that order, so real engines treat it as a special case: when appending at the right end, they keep the old page as full as they can. Switch that option on and the fill becomes {=s.edge}%. The documentation of MySQL's InnoDB says pages end up about 15/16 full after sequential inserts and between 1/2 and 15/16 full after random ones. PostgreSQL by default fills B-tree leaves to 90% when it builds an index or appends at the right end, leaving a little slack.

Order matters for more than fill. With ascending keys, the page being changed is always the rightmost leaf, and it stays in memory. Random keys, such as randomly generated unique IDs, land on a different leaf each time; once the index is bigger than memory, almost every insert must first read a page from disk. Chapter 5 starts there.

This is also where the chain of leaves pays off. "Rows with IDs from 1,000 to 2,000" takes one trip from the root to 1,000, then a walk along the chain. That is a **range scan**, and it works because neighbouring keys are stored next to each other.

Only one person at a time changes this tree. What happens when many insert at once and someone reads in the middle of a split is another question; see [[how-postgresql-runs-a-query#ch7|how PostgreSQL's B-tree splits under concurrency]]. The model has no deletes either; real engines merge pages that become too empty, or leave them to be filled again. {.take}

## Why Is My Query Slow Even With an Index? Composite and Covering Indexes {#ch4}

::: strings
toc: Composite and covering indexes
:::

An index is another sorted copy. It is fast only for entries that sit **next to each other** in its order. Everything else must be filtered entry by entry or fetched from the table row by row. {.law}

A phone book is sorted by surname, then first name. To find everyone called Smith, open it at one place and read on. To find everyone whose first name is John, the book is no help: they are scattered under every surname, and you would have to read it cover to cover.

A **composite index**, an index on several columns, is sorted the same way: by the first column, then by the second where the first is equal. Hence the rule people memorise as the **leftmost prefix**. Columns with an equality condition narrow the search as long as they run unbroken from the left. The next column can help too if it has a range condition (greater than, less than). Every column after that can only be checked entry by entry.

There is a second bill. An index leaf usually holds just the key and an "address" for finding the row. Having found the address, the engine must still go to the table and read the row. That is a **table lookup** (PostgreSQL calls it a heap fetch). What the address looks like varies. PostgreSQL records the page and the position on it. In InnoDB, and in ordinary SQLite tables, the table is itself a tree sorted by primary key (or row number); the index records that key, and the lookup walks down the second tree from its root. A thousand entries that are neighbours in the index are often spread over hundreds of pages in the table.

::: diagram dg-fetch keys=dg.fetch
cap: Figure 5. Fetching rows from the table. On the left, five neighbouring entries in a "city · age" index; on the right, where their rows live. The table is stored in insertion order, which has nothing to do with the index order. Schematic, not to scale.
aria: Five adjacent index entries on the left, with arrows to five scattered pages of the table on the right
idx: index (city · age)
tab: table (as inserted)
near: together: a page or two
far: scattered: almost a page per row
:::

Below is a table of 100,000 people with 100 cities and ages from 18 to 77, all uniformly random (real data is never this even). A page holds 81 rows, so the whole table is {=c.pages} pages. Every query wants the names.

::: lab ch4-model
model.title: Which stretch of the index does a query scan?
model.how: Pick an index, then a query. The long strip is all 100,000 entries in index order: the gold background is the stretch that must be scanned, and red lines are entries that really match. The squares below are the pages of the table; blue ones must be fetched.
cv.aria: Top strip shows the scanned stretch of the index and the matching entries; the squares below are all pages of the table with the fetched ones highlighted
ctl.i: Index
i.none: No index
i.ca: (city, age)
i.ac: (age, city)
i.cov: (city, age) with the name
ctl.q: Condition
q.city: city = 42
q.both: city = 42 and age = 30
q.range: city 40 to 49 and age = 30
q.age: age = 30
read.m: Matching rows
read.s: Index entries scanned
read.ip: Index pages read
read.tp: Table pages read
read.t: Pages read in total
cv.idx: index order
cv.noidx: no index: read the whole table
cv.tab: the {n} pages of the table
say.none: With no index, all *{t}* pages of the table are read from start to end to find {m} rows. At least it is a sequential read, much cheaper per page than random ones.
say.cover: Every column needed is in the index, so the table is never touched: *{t}* index pages give the names of {m} rows.
say.filter: {s} entries scanned, only {m} match: the condition does not form one unbroken stretch, so the rest is wasted. With the table lookups that makes *{t}* pages.
say.exact: The {m} matching entries sit side by side, so the index costs only {ip} pages. Fetching the rows costs {tp} more, *{t}* pages in all.
:::

Some combinations are worth comparing yourself:

- **Both equalities used.** City 42 and age 30 matches only {=c.bothM} people. Their entries are adjacent, and index plus table comes to {=c.bothAll} pages against {=c.pages} for the whole table. This is what indexes do best. {#q1}
- **The range comes first.** For cities 40 to 49 and age 30, the (city, age) index scans {=c.rangeS} entries to pick out {=c.rangeM}. The (age, city) index scans exactly {=c.rangeAc}. Hence the usual advice: columns with equality first, the column with a range after them. {#q2}
- **The first column is skipped.** Ask only for age 30 and the {=c.ageM} matches lie in 100 small groups across the (city, age) index. The engine has to scan all {=c.ageIp} index pages and then fetch {=c.ageT} table pages. {#q3}
- **Too many rows match.** City 42 has {=c.cityM} people, only 1% of the table, yet fetching them touches {=c.cityT} pages, more than half the table, and in random order. PostgreSQL by default prices a random page read at 4 times a sequential one. At that rate, reading the whole table in order is cheaper. When the query planner ignores your index here, it is not being stupid. {#q4}

The cure for the last case is a **covering index**: put the columns the query needs (here, the name) into the index leaves as well, and the table is never visited. The same city 42 now costs {=c.cityCov} pages.

But an index is never free. Each one is a copy that must be kept sorted at all times: with five indexes on a table, inserting one row means changing the table and five trees, each on a different page. A covering index stores the column twice and has wider entries, so fewer fit on a page. Build the few indexes that serve real queries, not one for every column.

The model stores its table in insertion order, with addresses that point straight at a page, as PostgreSQL does. In InnoDB, a condition that selects one stretch of the primary key finds its rows already side by side. The model also fetches each table page only once (an engine can sort the pointers by position before fetching) and has no "skip scan": when the first column has very few distinct values, MySQL, SQLite and PostgreSQL 18 may search once per value and skip the stretches in between. Also, in PostgreSQL a covering index sometimes still visits the table, to check that a row is visible to the current transaction. {.take}

## What Is an LSM Tree? Save Up Writes, Then Write in Bulk {#ch5}

::: strings
toc: LSM trees
:::

A B-tree reads and writes a whole page to change one row. An LSM tree saves changes into a batch, sorts it and writes it once, turning many random writes into a few sequential ones. {.law}

An office that walks to the archive with every slip of paper, to file it in the right cabinet, makes hundreds of trips a day. The alternative: keep slips on the desk, and when the pile is big enough, sort it and carry it over in one go.

A B-tree works the first way. To change a 64-byte row, it reads the 4 KB page that holds it into memory, changes it, and later writes the whole page back: 64 times as much written as changed. If the changed rows are scattered at random and the index is much bigger than memory, almost every change pays that price.

The **log-structured merge-tree**, or LSM tree, works the second way. Patrick O'Neil and three co-authors proposed it in a paper published in 1996. Their motive was a history table that only ever grows, by a thousand rows a second. It works like this:

- A write changes only a sorted table in memory, the **memtable**. To survive a power cut, it is also appended to a log (the write-ahead log, see [[how-a-database-keeps-its-promises#ch6]]). {#w1}
- When the memtable is full, it is written out in key order, in one go, as a new file. Once written, a file is **never changed**. {#w2}
- As files pile up, a background job **merges** them: it reads several sorted files side by side, as merge sort does, and always writes out the smallest key ([[sorting#step2|merging]]). If a key appears more than once, only the newest version is kept. This step is called compaction. {#w3}
- A delete is a write too: a marker saying "this key is gone", known as a tombstone. The data really disappears only when the merge reaches it. {#w4}
- A lookup goes from new to old: first the memtable, then the newest file, then level by level downwards, stopping at the first hit. {#w5}

::: diagram dg-lsm keys=dg.lsm
cap: Figure 6. The life of a write in an LSM tree. Each level down is several times larger; when one is full it is merged into the next. Schematic, not to scale.
aria: At the top, in memory, writes enter the memtable; below, on disk, three levels of increasing width, with arrows for flushing and merging
mem: memory
write: write
table: memtable
disk: disk
flush: full: write it all out
l1: level 1
l2: level 2
l3: level 3: most of the data
merge: merge
note: Lookups go top down: newest first
:::

Now let two engines do the same work. In the bench below each side holds 40,000 rows of 64 bytes, loaded in random order, and each has 64 pages (256 KB) of memory. The B+ tree uses all of it to cache recently used pages. The LSM tree uses 16 pages for its memtable, some for its filters and for a small directory of each page's first key, and the rest to cache data pages. Each level is roughly 4 times the one above. Then both run 20,000 operations, writes and reads mixed as you choose. I picked the row size, memory and mix so that the data is clearly bigger than memory.

::: lab ch5-model
model.title: The same operations, two engines
model.how: Drag the share of writes and see which curve is lower; the curves show pages read and written so far. Notice the steps in the LSM line: those are merges, and they stand out more as writes increase. Then try "append new rows": the result flips.
cv.aria: Two curves of cumulative pages read and written against operations performed, one for the B+ tree and one for the LSM tree
ctl.w: Share of writes
ctl.k: Writes
k.over: overwrite random old rows
k.new: append new rows, ascending IDs
ctl.p: Merge policy
p.level: Leveled
p.tier: Tiered
ctl.b: Use Bloom filters
cv.x: operations performed
cv.y: pages read and written so far
read.io: Pages read and written
read.w: Of which written
read.j: Jumps
read.space: Space used (1 = tightly packed)
read.scan: Data pages touched to read 100 rows in order
read.runs: Sorted files in the LSM tree
say.lsm: The B+ tree read and wrote *{b}* pages, the LSM tree *{l}*, about 1/{x} as many.
say.near: The B+ tree read and wrote {b} pages, the LSM tree {l}, less than a fifth apart: for this workload either will do.
say.btree: The B+ tree read and wrote only *{b}* pages; the LSM tree needed {l}, {x} times as many.
:::

Drag writes to 100%. The B+ tree reads and writes {=e.bAll} pages, the LSM tree {=e.lAll}: a factor of {=e.x}. The jumps differ far more, {=e.bJ} against {=e.lJ} (up to 16 consecutive pages count as one jump), because an LSM tree reads and writes long stretches. On a hard disk, the jumps are where the time goes.

Drag writes to 0 and the two are nearly equal, {=e.rdB} pages against {=e.rdL}: each lookup has to read about one page of data either way.

Now go back to 100% and switch to "append new rows". The B+ tree needs only {=e.apB} pages, while the LSM tree needs {=e.apL}. New keys always land on the rightmost leaf, which is written once when it fills up, so here the B-tree is itself writing sequentially, while this simplified LSM tree keeps dutifully merging. **So "use an LSM tree for heavy writes" is only half right: what matters is heavy writes that land all over the place.**

Append only, never change old data, tidy up in the background: the idea is everywhere. A Kafka partition is an append-only log ([[how-kafka-stores-a-stream#ch1]]), and inside a solid-state drive nothing is ever overwritten in place ([[what-a-drive-is-made-of#ch6|the flash translation layer]]).

The model leaves out the write-ahead log, which both engines write, and the buffers a merge needs. In the model a merge takes no time; in a real system it competes with your queries for the disk, and chapter 9 describes the consequences. Real engines have a shortcut: when a file overlaps no keys in the next level, as with ascending keys, RocksDB's leveled compaction can move it down without rewriting it, so it does better at appending than this model. {.take}

## What Is a Bloom Filter? Knowing a Key Is Not There Without Looking {#ch6}

::: strings
toc: Bloom filters
:::

About 10 bits per key are enough to rule out roughly 99% of wasted trips before touching the disk. A filter may say "maybe" by mistake, but it never misses a key that is there. {.law}

Reading is the LSM tree's weak side. A key could be in any of the files, and in the worst case you search them one by one. Most of them do not have it, so most of that work is wasted. What we want is a doorkeeper at each file who can say at once: "Not here, don't bother."

Burton Bloom's 1970 paper was about precisely this. His example was hyphenating English automatically: of 500,000 words, nine in ten could be split by simple rules, and only 50,000 needed a dictionary on disk. He worked out that a small table of bits in memory, about {=f.bpw} bits for each dictionary word, would save 84% of the disk reads.

The recipe is short. Take a row of bits, all 0. To add a key, run it through several different hash functions ([[hashing]] turns any key into a number that looks random) to get several positions, and set those bits to 1. To ask whether a key is there, compute the same positions and look:

- If **any** of them is 0, the key was never added, because adding it would have set that bit. {#b1}
- If all are 1, the key was **perhaps** added; or other keys happened to set those bits. That is a false positive. It costs one wasted disk read, and nothing worse. {#b2}

::: diagram dg-bloom keys=dg.bloom
cap: Figure 7. 24 bits, with 3 hash positions per key. A, B and C have been added. X has not, and all three of its positions hold a 0 (thick red arrows); a single 0 would already prove it absent. The positions are computed by this page's own model.
aria: A row of twenty-four bits; three keys above each point with three arrows to bits set to 1; the key X below has an arrow to a bit that is 0
in: Add: set 3 positions to 1
out: Ask for X: hits a 0, so not here
:::

The false-positive rate can be calculated. Say there are b bits per key and k hashes. Adding all n keys throws k×n darts at b×n bits, so each bit is hit k/b times on average. If the darts are random, the chance that a given bit is never hit is about e^(−k/b) (e is about 2.718. Throw N darts, each with a 1/N chance of hitting, and the chance that none hits is (1 − 1/N) to the power N, which approaches 1/e as N grows; here the average number of hits is k/b, hence e to the power −k/b). With b = 10 and k = 7 that is {=f.z10}, so a fraction {=f.o10} of the bits are 1. For an absent key to slip through, all 7 of its positions must happen to be 1: {=f.o10} to the 7th power, about {=f.p10}%.

How many hashes are best? With too few, only a bit or two is checked and luck is easy. With too many, the bits soon all turn to 1 and luck is easy again. The best choice leaves exactly half the bits at 1, and then k = b × ln 2, about 7 for 10 bits per key.

::: lab ch6-model
model.title: Build a real filter and count its mistakes
model.how: Choose bits per key and the number of hashes. The page really inserts 2,000 keys, then asks about 20,000 keys that were never added and counts the false positives. Push the number of hashes to either extreme and watch the error rate rise on both sides.
cv.aria: False-positive rate against the number of hashes on a logarithmic scale, with a dot at the measured rate
ctl.m: Bits per key
ctl.k: Hashes
ctl.r: Files searched per lookup
btn.seed: Try other keys
cv.x: number of hashes k
cv.y: false-positive rate (log scale)
read.fp: Measured false-positive rate
read.th: Rate from the formula
read.best: Best number of hashes
read.ones: Share of bits set to 1
read.waste: Wasted reads per lookup of an absent key
say.best: {m} bits per key and {k} hashes is the best choice: *{fp}* false positives in 20,000 questions, and not one of the 2,000 stored keys was missed.
say.few: {k} hashes is too few (the best is {b}): so few positions are checked that they are easily all 1 by chance. *{fp}* false positives.
say.many: {k} hashes is too many (the best is {b}): the table of bits is too full. *{fp}* false positives.
:::

Ten bits per key and about 1% false positives is a common choice, and the one the RocksDB tuning guide describes. Every extra bit multiplies the error rate by roughly 0.62; at 16 bits it is down to {=f.p16}%. Notice that the length of the keys does not matter. For a hundred million keys the filter is {=f.mb} MB whether each key is 8 bytes or 200.

Suppose a lookup has 5 files to search. Without filters, asking for a key that does not exist wastes 5 page reads; with them, {=f.waste} on average. Back in the bench of chapter 5, at 50% writes, switching the filters off raises the LSM tree's page reads from {=e.withB} to {=e.noB}.

A filter only answers "is this key here?". It cannot help with ranges: "anything between 1,000 and 2,000?" is not a key you can hash, so to read a stretch of rows an LSM tree still has to look into every file. Nor can a plain Bloom filter forget a key, since another key may be using the same bit. For files that never change, that happens not to matter. {.take}

## Read, Write and Space Amplification: Why Not All Three? {#ch7}

::: strings
toc: Read, write, space: pick two
:::

Merge eagerly and reads are fast and space is small, but you write a lot. Merge lazily and you write little, but reads are slower and space is larger. No layout is best at all three. {.law}

In a kitchen you can wash each bowl as soon as it is used. The sink is always clean, but you are always washing up. Or you can wash everything in the evening: less work, but during the day you hunt for a clean bowl, and you need to own more of them.

Storage engines have names for the three bills:

- **Write amplification**: how many times over the data you changed is written to disk. In chapter 5 it was about {=e.bAmp} for the B+ tree and about {=e.lAmp} for the LSM tree. {#a1}
- **Read amplification**: how many pages are read to answer one query. {#a2}
- **Space amplification**: how much disk is used compared with the data itself. That B+ tree used {=e.space} times, because its pages are only about 70% full. An LSM tree's extra space is old versions not yet merged away. {#a3}

In 2016 Athanassoulis and colleagues turned this into a conjecture, the RUM conjecture (read, update, memory): push any two of the overheads down as far as you can and the third gets worse. It summarises a great many known structures; it is not a proven theorem.

An LSM tree has a dial for this inside it: how many files may each level hold?

::: diagram dg-policy keys=dg.policy
cap: Figure 8. Two ways to merge when each level is 4 times the one above. Left: one sorted file per level, and anything new is merged into it at once. Right: a level collects up to 3 files, and the next arrival sends them all down together. The numbers in the middle are levels; widths are schematic, not to scale.
aria: Two three-level pictures side by side: on the left one thick bar per level, on the right three thin bars per level
level: Leveled
tier: Tiered
one: 1 file per level
many: up to 3 per level
:::

Let each level be T times the size of the one above. Take T = 4 and count how often a batch of data is rewritten on one level:

- **Leveled**: batch 1 arrives, write 1 batch. Batch 2 arrives and is merged with it, write 2. Batch 3, write 3. Batch 4 no longer fits, so everything is merged into the next level and counts there. Four batches arrived and 1 + 2 + 3 = 6 were written, 1.5 per batch. In general, (T − 1) / 2. {#c1}
- **Tiered**: the first 3 batches are simply put down, write 3. When batch 4 arrives, all four are merged into the next level. That is 3/4 per batch, or (T − 1) / T. {#c2}

Multiply by the number of levels and you have the write amplification. Reading goes the other way: a leveled tree has 1 file per level, a tiered one up to T − 1.

::: lab ch7-model
model.title: Where to set the dial: merge policy and size ratio
model.how: Bottom left would be best: few rewrites and few files to search. No point gets there. Drag the size ratio T and watch your point move along its curve (the kinks appear because the number of levels is whole), then change the policy and see it jump to the other one.
cv.aria: Write amplification on the horizontal axis against the largest number of files to search on the vertical axis, both logarithmic; one curve for leveled, one for tiered, and a dot for the current choice
ctl.p: Merge policy
p.level: Leveled
p.tier: Tiered
ctl.t: Size ratio T between levels
ctl.r: Data size ÷ memtable size
cv.x: times each row is rewritten
cv.y: files to search, worst case
read.l: Levels
read.w: Write amplification
read.runs: Files to search, worst case
read.waste: Wasted reads for an absent key, with filters
read.space: Space amplification, worst case (levels full)
say.level: Leveled, T = {t}: each row is rewritten about *{w}* times. In return at most *{r}* files are searched, and with full levels space is at most {s} times the data.
say.tier: Tiered, T = {t}: each row is rewritten only about *{w}* times, but up to *{r}* files are searched, and with full levels space can reach {s} times the data.
say.same: At T = 2 the two policies are identical: each level holds 1 file, and the next arrival sends it down.
:::

With data 1,000 times the memtable and T = 10, exactly {=d.lR} levels are full. Leveling rewrites each row about {=d.lW} times, searches at most {=d.lR} files and uses at most {=d.lS} times the space. Tiering rewrites only {=d.tW} times but may search {=d.tR} files and, at worst, use nearly {=d.tS} times the space. At T = 2 they coincide: {=d.2W} rewrites and {=d.2R} files for both.

Why nearly {=d.tS} times for tiering? The bottom level holds 9 files of equal size. At worst they are 9 versions of the same keys, only the newest of any use, and the levels above hold nothing but further changes to them. This is my own calculation of an extreme case, not a measurement. The 2018 paper on Dostoevsky gives the same rule: worst-case space amplification grows in proportion to T with tiering, while leveling adds only about one part in T. Real engines do not let it go that far: by default, RocksDB's tiered compaction merges everything into one file once its estimate of the extra space passes 200% of the data. The rewrite formulas come from the 2017 paper on Monkey. The {=d.lS} for leveling is also the worst case that Facebook engineers published the same year, on the condition that the last level is full.

Filters change the game here. When you look up a single key, they reject nearly all of those {=d.tR} files, so tiered reads are not as bad as they look. When you read a range, filters do not help and every one of the {=d.tR} must be visited.

For data also about 1,000 times larger and T = 10, RocksDB's tuning guide estimates leveled compaction at 1 + 2 + 10 + 10 + 10 = 33 times, not {=d.lW}. The assumptions differ. The formula here lets each level fill from empty and then merges all of it down, so an arriving batch meets a level that is half full on average: about 4.5 rewrites per level. RocksDB moves a small part down at a time into a level that is always nearly full, so 1 part drags about 10 along: about 10 per level. Its first 1 and 2 are the write into level 0 and the merge into level 1. Both are estimates. The formula assumes that no row is replaced by a newer version before it reaches the bottom, and RocksDB's own documentation calls 10 per level the worst case, usually lower in practice. The space figure has a condition too: while the last level is only starting to fill, even leveling can exceed 2 times, which is why RocksDB can size the upper levels from what the last one really holds. To compare engines, measure. {.take}

## What Is a Buffer Pool? Which Pages Deserve to Stay in Memory {#ch8}

::: strings
toc: The buffer pool
:::

The best disk read is the one you skip. Engines keep used pages in memory; the upper levels of the tree are almost always there, and the real contest is over the leaves. {.law}

A cook does not walk to the storeroom for every pinch of salt. What is used often stays within reach, what is used rarely gets fetched, and when the counter is full, whatever has been untouched longest is put away.

A database sets aside a block of memory for pages, the **buffer pool**. To read a page, it checks the pool first and goes to disk only if the page is missing, then keeps it. When the pool is full something has to go: usually the page unused for longest (LRU), or an approximation of that. The algorithms themselves are explained elsewhere: [[how-virtual-memory-works#ch8|which page to evict]] in operating systems, [[how-cpu-caches-work#ch4|replacement]] in CPU caches, and [[how-postgresql-runs-a-query#ch6|the clock sweep]] in PostgreSQL.

::: diagram dg-pool keys=dg.pool
cap: Figure 9. Eight pages in a buffer pool. The root and a few upper nodes are always there; leaves take turns in the rest. A changed page is called dirty and must be written back before it leaves. Schematic, not to scale.
aria: Eight page frames in memory at the top, the first four holding upper nodes and the rest leaves, one of them red because it was changed; many pages on disk below, with arrows for writing back and reading in
mem: memory: the buffer pool
top: upper nodes: always here
dirty: a changed page
out: write back
in: read
disk: disk: the whole index
:::

The bench of chapter 5 shows the division of labour. Its B+ tree has {=e.inner} upper pages and {=e.leaves} leaves; the pool holds 64 pages. Over 20,000 random lookups the upper pages are found in the pool {=e.innerHit}% of the time: every lookup passes through them, so they are always "just used". Leaves are found {=e.leafHit}% of the time, roughly the share of all leaves that fits in the pool. When access is random no leaf is hotter than another, and no eviction rule, however clever, can conjure up hits.

Real access is rarely so even. Recent orders and popular products are looked up again and again, and a few thousand pages may absorb most requests. So "how much memory do I need?" is not answered by "enough for the whole database" but by **enough for all the upper pages plus the leaves that are touched often**. That frequently touched part is called the working set.

The pool saves writes as well. A page changed a hundred times while it stays in the pool needs to be written back only once. The engine dares to delay because the changes are already in the log.

A common surprise is the occasional full table scan. It reads hundreds of thousands of pages one after another, uses each once, and pushes out the pages that were really needed. Engines defend themselves in different ways. PostgreSQL makes a large scan recycle a small ring of frames instead of taking over the pool. InnoDB inserts newly read pages towards the back of the queue (by default 3/8 of the way from the end), so those not used again soon drop out.

These hit rates come from a uniformly random toy workload and cannot predict your database's. The operating system caches file pages too, so the two layers overlap. That is why PostgreSQL's documentation suggests starting at 25% of memory on a dedicated server, and says more than 40% is unlikely to work better. {.take}

## Where Do These Rules Break? SSDs, Hash Indexes and Column Stores {#ch9}

::: strings
toc: Costs and limits
:::

"Move fewer pages" always holds, but what a page costs changes with hardware, and "find one row" is not the only question. Change either and the best layout changes too. {.law}

When the supermarket is an hour's drive away, you buy a week's food in one trip. Move in upstairs from it and you pop down for one thing at a time. The food is the same; the cost of a trip changed, and so did the sensible habit.

**What did SSDs change?** The LSM tree's selling point was sequential writing. The WiscKey paper of 2016 puts random access on hard disks at over 100 times slower than sequential, so writing data several times over to keep it sequential was a good trade. On an SSD the gap is much smaller, and there is a new dimension: parallelism. The 2022 drive from chapter 1 does 22,000 reads a second when asked one at a time; with hundreds of requests queued at once it is rated at 1.2 million, over 50 times more. On an SSD, sending dozens of random reads at the same moment can matter more than saving a few.

SSDs also make write amplification costlier in another way. Flash survives a limited number of erasures, and the drive writes extra data itself when it tidies up ([[why-nvme-is-fast#ch6|write amplification and garbage collection]]). The engine's write amplification and the drive's multiply.

**What happened when someone switched?** Facebook gradually moved the MySQL databases holding its social data from InnoDB (a B+ tree) to an engine built on RocksDB (an LSM tree). Their 2017 paper reports that B-tree pages in production were only 1/2 to 2/3 full. After the switch, storage was about half that of InnoDB even with InnoDB's compression on, data written to storage was 10% to 15% as much, and reads went up by 10% to 20%. That is exactly the trade of chapter 7: read a little more, write far less, take far less space. It was their own workload, and space happened to be their bottleneck.

**The LSM tree's bad temper: merges compete for the disk.** The steps in chapter 5's curve mean, in a real system, that now and then a batch of requests is suddenly slow. If writes keep outrunning merges, files pile up until the engine has no choice but to make writers wait. The SILK paper of 2019 set out to fix this by scheduling merges for quiet moments; in its tests the latency of the slowest 1% of requests fell by up to two orders of magnitude. Averages will not show you this problem.

**Why didn't hash indexes win?** A hash table computes a location in one step, less than walking three or four levels, so it ought to be better. But it destroys order: 1000 and 1001 end up in unrelated places. It can answer "equals" but not "greater than", "between" or "sorted by this column", and it cannot use just the leftmost columns of a composite key. And where it should have won, the B-tree loses little: with the upper levels in memory, a lookup is one disk read away as well. PostgreSQL has hash indexes, and its documentation states that they support only the equals operator.

**Column stores change the question.** So far we have always been finding one row. But "what was last year's average order value?" reads hundreds of millions of rows and one column of each. An index is no help; the layout has to change, with the values of one column stored together.

::: diagram dg-column keys=dg.column
cap: Figure 10. The same table of six rows and four columns, stored two ways. To average the blue column, row storage has to move the whole table, while column storage moves a quarter of it. Schematic.
aria: Above, storage by row, with a blue cell every fourth place; below, storage by column, with the six blue cells side by side
row: stored by row
rown: the column is spread over every page
col: stored by column
coln: one stretch, and it compresses better
:::

If a table has 100 columns of similar size and you read one, you move about one percent of the data, and since values in a column resemble each other they compress well too. The C-Store paper of 2005 laid out this path. Today ClickHouse, BigQuery and Amazon Redshift all document that they store data by column. The reverse also holds: to fetch one complete row, a column store must collect a small piece from 100 places.

Every ratio quoted here comes from the workload and hardware of its own paper and would change with another. Take away the direction and the reason, not the percentages. {.take}

## What Comes Next? Learned Indexes, Vector Indexes and Object Storage (December 2026) {#ch10}

::: strings
toc: The frontier
:::

Each frontier changes one word of the same question: let a model guess the position, replace "equal" with "similar", or replace "disk" with "storage at the far end of a network". {.law}

Someone who uses the same dictionary every day opens it at roughly the right place without the thumb notches, then turns a page or two: that is a model guessing the position. And if you want a song that sounds like this one, sorting by title, however neat, is no help.

Each item below is dated and falls into one of three groups: in use, demonstrated in a paper, or claimed by an interested party.

### Established {#h.est .sub3}

- <span class="tag h">Established</span> **Vector indexes (HNSW).** Turn a text or an image into a list of numbers (see [[embeddings]]) and ask "which are most similar?". No sort order puts everything similar side by side, so a B-tree is no use. HNSW, proposed by Malkov and Yashunin in 2016, links the points into a graph with layers: the top is sparse and each step covers a lot of ground, the next is denser, so the search homes in from coarse to fine. The layering resembles a skip list. The price is that answers are approximate and some true neighbours are missed; pgvector, an extension for PostgreSQL, says in its own documentation that approximate indexes trade some recall for speed. {#e1}

::: diagram dg-hnsw keys=dg.hnsw
cap: Figure 11. One search in HNSW: long strides at the top, short steps below. Schematic; the real graph lives in a space of many dimensions and each point has more neighbours.
aria: Three layers of points: three at the top, five in the middle and nine at the bottom, with a gold path descending from the top to the target
top: top layer: few points, long strides
mid: middle layer
bot: bottom layer: every point
goal: closer with every layer
:::

- <span class="tag h">Established</span> **Skip scan.** Chapter 4 said that skipping the first column means scanning the whole index. When that column has very few distinct values, the engine can search once per value instead. The idea is not new, and the MySQL and SQLite manuals both describe it; PostgreSQL added it to B-tree indexes only in version 18, in 2025. That relaxes the leftmost-prefix rule but does not repeal it: with many values, the whole index still has to be scanned. {#e2}

### Demonstrated {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **Learned indexes.** In late 2017 Kraska and colleagues observed that an index is a function that guesses a position from a key, so a small model could be fitted to it, followed by a short search near the guess. On read-only data in memory they beat highly optimised B-trees by up to 70% in speed and used an order of magnitude less memory. In 2020 researchers at Google put the idea into the disk-based Bigtable and cut the average latency of single-row lookups by 36%, mainly because the index became small enough to stay in memory, which saves the disk read for the index. The paper does not say it became the default. {#d1}
- <span class="tag m">Demonstrated</span> **But the gain depends on where it goes.** A June 2025 study compared eight learned indexes on one LSM platform and concluded, among other things, that giving them a lot of memory improves lookups only slightly. That fits the arithmetic of chapter 2: the upper levels are small and easy to keep in memory anyway, so there is only so much to save. {#d2}

### Claimed {#h.claim .sub3}

- <span class="tag l">Claimed</span> **LSM trees built directly on object storage.** Cloud object storage is cheap and durable, but Amazon's documentation puts the latency for small objects at roughly 100 to 200 milliseconds, more than a thousand times slower than an SSD, and a stored object cannot be edited in place. LSM files are never edited anyway, so they suit it well. The open-source SlateDB works this way (version 0.18.1 came out in November 2026). Its own documentation names the price, higher latency and API cost, and offsets it with batching and layers of cache. It does not yet promise a stable API. {#c1f}
- <span class="tag l">Claimed</span> **Vectors in object storage too.** On 2 December 2025 Amazon announced general availability of S3 Vectors, with up to 2 billion vectors per index and latency of around 100 milliseconds or less for frequent queries and under a second for infrequent ones. These are the vendor's own figures; I found no independent test I could cite. {#c2f}

None of this overturns the arithmetic so far. However good the guess, a page of data still has to be fetched, and the farther away the storage, the more each trip costs and the more it pays to make fewer. This chapter is a snapshot of December 2026. The figures from papers and vendors depend on their own data and hardware, and should be checked again in a year or two. {.take}

## Should I Add an Index? B-Tree or LSM Tree? {#ch11}

::: strings
toc: How to decide
:::

First work out how many pages have to move. Then decide on the layout. {.law}

Before moving house you count the boxes and the trips, then decide between a friend's car and a hired van. Choosing indexes and engines goes in the same order.

**A query is slow. Should I add an index?**

- **How many rows does it return?** An index pays when that is a small part of the table. In chapter 4, 1% of the rows already touched more than half the pages. If it returns many rows, consider a covering index, or accept that a full scan is right. {#k1}
- **Can the condition form one stretch of the index?** Put equality columns on the left, and the range or sort column after them. If you have (a, b), you usually do not need a separate index on (a). {#k2}
- **Ask the database.** <code>EXPLAIN</code> shows its plan; in PostgreSQL and MySQL, <code>EXPLAIN ANALYZE</code> really runs the query and reports actual row counts. Compare rows scanned with rows returned: the bigger the gap, the worse the fit of the index. {#k3}
- **Can writes afford it?** Every extra index is another tree to change on each insert. Drop the ones no query uses. {#k4}
- **Keep keys short, and ascending if possible.** Long keys reduce the fan-out; random keys send each insert to a different page. {#k5}

**Choosing a storage engine:**

::: diagram dg-choose keys=dg.choose
cap: Figure 12. Ask from the top; the first yes is the answer, and if there is none, use a B-tree. This is a starting point, not a verdict: real systems often combine several.
aria: Three questions from top to bottom, each with its choice on the right: column store, hash table, LSM tree; if none applies, a B-tree at the bottom
q1: Totals of a few columns?
a1: column store
q2: Exact key, all in memory?
a2: hash table
q3: Many scattered writes?
a3: LSM tree
q4: None of these
a4: B-tree
yes: yes
:::

- **Start with a B-tree.** For mostly reading, range queries, steady latency, or writes that arrive in ascending order, it does well, and its tools are the most mature. {#k6}
- **Consider an LSM tree when these come together:** many writes, landing all over the place, data much bigger than memory, space or flash wear expensive, and occasional merge hiccups acceptable. {#k7}
- **Mostly totals over a few columns?** Use column storage. {#k8}
- **Only lookups by exact key, never ranges, and it all fits in memory?** A hash table is enough. {#k9}
- **Before going live, test with your own data, larger than memory, for long enough.** Stop too soon and compaction has not begun; use too little data and everything is in memory and you have measured nothing. Watch both the average and the slowest 1%. {#k10}

These are starting points, not laws. This essay counted only pages moved. It left out processor time, locks and concurrency, replication and backups, and which tools your team already knows, and any of those can matter more than a page or two. {.take}

In one sentence: an index makes full use of every page it moves. **A B-tree arranges pages so that you arrive in a few steps; an LSM tree saves up writes so that every trip to disk is worthwhile; filters and the buffer pool let you skip the trip altogether.** When you meet a new storage system, ask how many pages it moves for one read and for one write, and how much extra space it takes. You will be able to guess what it is good at. {#sum .sum}

Read next: [[how-sqlite-fits-a-database-in-one-file#ch4|how SQLite's pages grow into a tree]], [[how-postgresql-runs-a-query#ch2|how a query planner estimates cost]], [[how-a-database-keeps-its-promises]] and [[what-a-drive-is-made-of]]. {#links}

::: footer
**Sources.** B-trees: Bayer & McCreight, “Organization and Maintenance of Large Ordered Indices” (the 1970 report was read; the 1972 paper in Acta Informatica is titled “…Large Ordered Indexes”; only its citation was checked); Comer, “The Ubiquitous B-Tree”, Computing Surveys 1979 (Yao's 69% is quoted from here; for the 1978 paper, “On random 2–3 trees”, only the citation was checked). LSM trees: O'Neil, Cheng, Gawlick & O'Neil, “The Log-Structured Merge-Tree”, Acta Informatica 1996. Bloom filters: Bloom, CACM 13(7), 1970. Trade-offs: Athanassoulis et al., “Designing Access Methods: The RUM Conjecture”, EDBT 2016; Dayan, Athanassoulis & Idreos, “Monkey”, SIGMOD 2017; Dayan & Idreos, “Dostoevsky”, SIGMOD 2018; the RocksDB Tuning Guide and its Compaction, Universal Compaction and Trivial Move pages.

**Practice and limits.** Dong et al., “Optimizing Space Amplification in RocksDB”, CIDR 2017; Lu et al., “WiscKey”, FAST 2016; Balmau et al., “SILK”, USENIX ATC 2019; Stonebraker et al., “C-Store”, VLDB 2005; the PostgreSQL 18, MySQL 8.4 and SQLite manuals; the ClickHouse, BigQuery and Amazon Redshift documentation; hardware figures from the data sheets of the Seagate Barracuda 7200.12, Samsung 870 EVO (2021) and 990 PRO (2022). Frontier: Kraska et al. 2018 (arXiv 1712.01208); Abu-Libdeh et al. 2020 (arXiv 2012.12501); Liu et al. 2025 (arXiv 2506.08671); Malkov & Yashunin (arXiv 1603.09320); the pgvector and SlateDB documentation; AWS documentation and announcements.

**Models.** The six models and Figures 2, 4 and 7 are computed by <code>models.js</code> on this page. The model numbers in the text are bound to it and checked by tests that use separate methods. They are toys, not the source code of any database. Written by Claude (AI).
:::
