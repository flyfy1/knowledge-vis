---
lang: en
title: How Kafka Turns a Stream into a Log · A Hands-on Essay
desc: Where does a message go after send(): which machine, which file, which byte? Following Apache Kafka 4.x, this essay takes the path apart: a partition as an append-only log, segment files and the sparse index, the bytes of a v2 record batch and the murmur2 partitioner, sequential writes, the page cache and sendfile, ISR, high watermark and leader epochs, which acks and min.insync.replicas settings lose data under which failures, consumer groups and rebalancing, the idempotent producer and transactions, retention and log compaction, and KRaft, tiered storage and share groups. Six hands-on models run the same algorithms in the page.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.b: {v} B
u.kib: {v} KiB
u.mbs: {v} MB/s
u.min: {v} min
u.gb: {v} GB
u.n: {v}
u.batches: {v} batches
u.steps: {v} comparisons
u.files: {v} files
u.tick: tick {v}
u.none: none
u.pairs: {v} pairs
:::

# How Kafka Turns a Stream into a Log {#hero}

::: strings
kicker: Computing · How software works · A hands-on long essay
:::

You call <code>send()</code> on one message. Which machine does it land on, which file, which byte?<br>How does a disk that only ever writes at the end swallow hundreds of thousands of messages a second, and what does "no loss, no duplicates" actually promise? {.sub}

Food-delivery orders, every tap in a mobile app, changes to bank ledgers, metrics from a monitoring fleet: at a great many companies these first flow into the same kind of system, Apache Kafka. Its core is one idea: **store a stream of messages as a log that can only be appended to at the end and read by position**. This essay follows a single message through it: which log, which file and which byte it is written to (chapters 1 to 3); why a disk that only writes at the end can be this fast (chapter 4); what keeps the message alive when a machine dies, and which settings lose it anyway (chapters 5 and 6); how consumers share the work and remember where they are (chapter 7); and how "no duplicates" and "a log that does not grow forever" are achieved (chapters 8 and 9). The last two chapters are a ledger: which popular claims hold up and where the frontier is, and three questions to ask first when something goes wrong. {.lead}

This essay was written by an AI (Claude) **from memory** of Apache Kafka 4.x (the line that, from 4.0 in March 2025, runs only on KRaft and no longer on ZooKeeper): its design documentation, its KIPs (Kafka Improvement Proposals) and the layout of its source. Every default, file name and class name is listed in this page's <code>BRIEF.md</code>. On 2026-12-10 a second AI reviewer read the whole essay and corrected a few places, but also from memory alone, with no source opened, and later 4.x releases may have changed a default or two. The six labs are toys: they reimplement the documented algorithms (varints, CRC32C, the murmur2 hash, segment rolling, the sparse index, the high watermark, sequence-number checks, compaction) in the page, at reduced scale, with time measured in "ticks". It helps to know roughly what a file, a disk and a network are. For the page cache and system calls see [[how-the-os-talks-to-hardware#ch10|every layer one read() crosses]]; for majority replication see [[distributed-systems#step0|replicas and quorums]]. Raft consensus belongs to the fundamentals series essay on how machines agree; here it gets one sentence. {.note}

## The Log Is the Database: Topics, Partitions and Offsets {#ch1}

::: strings
toc: Log, partitions, offsets
:::

Kafka has one core data structure: a log you can only append to and read by position. A topic is a few such logs, an offset is a page number, and each reader remembers which page it is on. {.law}

Around 2010, engineers at LinkedIn had a very concrete problem. The site generated enormous volumes of "activity data" (who viewed which page, who clicked which ad, who searched for what), and all of it had to reach search, recommendations, monitoring and an offline Hadoop cluster at once. Every new source and every new consumer meant another pipeline: N sources times M destinations, a number that grows by multiplication. Jay Kreps, Neha Narkhede and Jun Rao put one system in the middle instead. Every source just writes into it; every consumer just reads from it. In 2011 they presented the paper "Kafka: a Distributed Messaging System for Log Processing" at the NetDB workshop, open-sourced the system the same year, and it graduated from the Apache incubator the year after. The name, by Kreps's own account, came from it being "a system optimized for writing", and he liked Kafka's work.

At the end of 2013 Kreps wrote a long blog post, "The Log: What every software engineer should know about real-time data's unifying abstraction". His argument was that the log is not a database's side product but the foundation of many systems. [[how-postgresql-runs-a-query#ch9|PostgreSQL's write-ahead log]] appends every change to the WAL before touching data pages; [[how-redis-answers-in-microseconds#ch7|Redis's AOF]] appends every write command to a file; [[how-a-blockchain-agrees#ch1|a blockchain's hash chain]] is append-only too, though what it is after is "impossible to alter", while Kafka is after "everyone sees the same order". As long as everyone replays the same log in the same order, everyone ends up in the same state.

In Kafka, three words need to be kept apart:

- **Topic**: the name of a category of messages, such as <code>orders</code>. It is only a logical grouping and stores nothing by itself. {#i1}
- **Partition**: a topic is split into partitions, and each partition is a real log that can live on a different machine. The partition count is set when the topic is created (it can be raised later, never lowered). {#i2}
- **Offset**: a message's sequence number within its partition. It starts at 0, goes up by one per message and is never reused. An offset only means something inside its partition: message 7 of <code>orders</code> partition P0 has nothing to do with message 7 of P1. {#i3}

::: diagram dg-log keys=dg.log
cap: Figure 1. A topic is a few append-only logs. Each cell is a message and the number in it is its offset; a new message can only go where the dashed cell is. Two consumer groups each remember where they are, independently. Schematic, not to scale.
aria: Diagram: topic orders has three partitions P0, P1 and P2, each a row of cells numbered from 0 with a dashed cell at the end waiting for the next write; under P0 two markers show where two consumer groups are reading
t: Topic orders: three partitions, three logs
ga: Group A has read up to offset 6
gb: Group B is still at offset 2
w: The next message can only go here
n: Offsets mean nothing across partitions: no global order
:::

This structure produces Kafka's two most misunderstood properties. First, **order only holds within a partition**. Inside one partition, a smaller offset was always written first and is always read first; but whether P0's offset 5 came before P1's offset 3 is something Kafka does not promise. If all of one user's events must stay in order, they must go to the same partition, which is the partitioner's job in chapter 3. Second, **reading does not delete anything**. A traditional message queue is like a mailbox: once a letter is taken, it is gone. Kafka is more like a public ledger: messages stay on disk according to the retention policy (7 days by default, chapter 9), and every reader carries its own bookmark. Recommendations can be on page 6 while the offline report is still on page 2, and an audit job can reread from page 0 tomorrow.

The bookmarks live in Kafka too: where a consumer group has read up to is written as an ordinary message into an internal topic (chapter 7). So "replay" is almost free in Kafka: move the bookmark back. That is also why it is called a streaming platform and not just a message queue: the same data can be pushed to online services in real time and recomputed wholesale for history.

Why split into partitions instead of making each topic one log? Because a log can only be appended to in one place: one disk on one machine, one network card, one leader replica. Split it twelve ways and writes spread over twelve places, and readers can run twelve consumers in parallel (chapter 7). The price is giving up a global order. That trade runs through the whole essay: nearly all of Kafka's speed and scalability comes from cutting one big problem into many small logs that know nothing about each other.

This chapter has no lab, because the structure itself is the answer. From chapter 2 on we open this "log" and look at what it is on disk. {.take}

## A Partition on Disk: Segment Files and the Sparse Index {#ch2}

::: strings
toc: Segments and sparse index
:::

On disk, a partition is a directory holding a run of segment files named after their first offset. Finding a message takes three steps: find the segment, binary-search the sparse index, then scan a few batches. {.law}

In a broker's data directory (a broker is a Kafka server process), partition 0 of <code>orders</code> is a folder called <code>orders-0</code>. Open it and you see groups of files with the same name and different extensions: <code>00000000000000000000.log</code>, <code>00000000000000000000.index</code>, <code>00000000000000000000.timeindex</code>, then the next group, such as <code>00000000000000530000.log</code>. The file name is a 20-digit zero-padded number: the **offset of the first message in that file**, called the base offset. Each group is a segment. Besides these, the directory holds <code>leader-epoch-checkpoint</code>, which records the history of leaders (chapter 5), <code>.snapshot</code> files with producer state (chapter 8), and <code>.txnindex</code> files for transactions (chapter 8).

A <code>.log</code> file holds one **record batch** after another (chapter 3 takes its bytes apart), in nearly the same format as they arrived over the network. Only the last segment is "active" and receives new data at its end. When it reaches <code>segment.bytes</code> (default {=ch2.segGiB} GiB) or has existed longer than <code>segment.ms</code> (default 7 days), Kafka closes it and opens a new segment named after the next offset. A closed segment is read-only from then on.

Why cut a partition into segments? Because deletion and compaction work segment by segment. When the retention period (<code>retention.ms</code>, default {=ch2.retDays} days) is up, Kafka does not erase old messages one by one inside a file; it deletes the oldest segment file whole. One <code>unlink</code>, nothing else touched. It also means retention is "at least", not "exactly": as long as one message in a segment is still within retention, the whole segment stays.

::: diagram dg-seg keys=dg.seg
cap: Figure 2. Top: the segment files in a partition directory, each named after its first message's offset (the numbers come from the lab's default settings below). Bottom: each sparse-index entry maps an offset to a byte position in the file, and only some batches get one.
aria: Diagram: the partition directory orders-0 lists four .log files named with 20-digit offsets, the last being the active segment; below, four index entries on the left point with arrows to byte positions in the .log file on the right
pair: Each .log has a .index and .timeindex of the same name
act: The gold one is the active segment, the only one growing
idx: Sparse index (.index)
lg: Batches in .log
s1: ① Segment: the last one whose base offset ≤ target
s2: ② Index: the last entry ≤ target gives a byte position
s3: ③ Read batch headers from there until the target
:::

Now suppose a consumer asks: "Give me <code>orders-0</code> from offset 1234." The broker does three things:

- **Find the segment.** The broker keeps all segments in memory in a skip list sorted by base offset (Java's <code>ConcurrentSkipListMap</code>) and takes "the last segment whose base offset is ≤ 1234". One lookup gives the file. {#f1}
- **Search the sparse index.** The <code>.index</code> does not record every message; it adds an entry only after roughly <code>index.interval.bytes</code> (default {=ch2.intervalKiB} KiB) of data has been written. Each entry is 8 bytes: a 4-byte offset relative to the segment's base offset and a 4-byte position in the file. A [[binary-search|binary search]] over this small sorted table finds "the last entry with offset ≤ 1234", which says at which byte of the <code>.log</code> to start reading. {#f2}
- **Scan forward.** From that byte position the broker reads batch headers one after another (the fixed-size header is enough to know which offsets a batch covers and how long it is), skipping what it does not need, until it reaches the batch that contains 1234. {#f3}

::: lab ch2-model
model.title: One partition's segments and sparse index (reduced scale: 2,000 messages, 10 per batch)
model.how: Drag "message size", "segment size" and "index interval" to see how the log is cut into segments and how many index entries each gets; then drag "offset to find" to see what each of the three steps costs. Gold is the segment found, cyan lines are index entries, green is the batches scanned at the end.
ctl.val: Message size
ctl.seg: Segment size
ctl.int: Index interval
ctl.off: Offset to find
cv.aria: Horizontal bars represent the partition's segment files; the target segment is enlarged to show where its index entries are and which batches the scan passes
cv.segs: Segment files (by base offset)
cv.zoom: Target segment enlarged: lines are index entries, green is the scan
lg.idx: Index entry
lg.scan: Scanned
lg.hit: Target batch
read.segs: Segment files
read.file: File with the target
read.steps: Index entries / comparisons
read.scan: Batches scanned
say.idx: The file name leads to <em>{file}</em>; {steps} comparisons in its {n} index entries land on byte {pos}; reading <em>{scan}</em> batch headers from there reaches offset {off}. Without the index the scan from the segment start would be {full} batches.
say.head: Offset {off} sits at the start of <em>{file}</em>, before the first index entry, so the read starts at byte 0 and scans <em>{scan}</em> batches. That is the cost of a sparse index: between two entries, only a scan will do.
:::

With the default settings, a batch of 10 messages with 100-byte bodies takes {=ch2.batch} bytes; a 64 KiB toy segment holds few batches, and the 2,000 messages become {=ch2.segs} segments. To find offset 1234 the broker goes to <code>{=ch2.file}</code>, makes {=ch2.steps} comparisons among its {=ch2.entries} index entries, then reads {=ch2.scanned} batch headers. Without the index it would scan {=ch2.full} batches from the start of the segment.

At real scale: a {=ch2.segGiB} GiB segment with an entry every {=ch2.intervalKiB} KiB has at most {=ch2.realEntries} entries, a {=ch2.realIdxMiB} MiB index file, at most {=ch2.realSteps} comparisons in the binary search, then a scan across roughly one index interval of data (4 KiB plus at most one batch). The index file is preallocated to <code>segment.index.bytes</code> (default {=ch2.idxMaxMiB} MiB) and memory-mapped with <code>mmap</code>, so a lookup reads an array in memory; when the segment closes, the unused preallocated space is trimmed. A source comment describes one more refinement: most readers chase the newest data, so the binary search first looks in a small "warm" section at the end of the index, which keeps those few pages resident in the page cache instead of dragging the whole index in for the occasional old read.

The <code>.timeindex</code> is a second table built the same way: 12-byte entries mapping a timestamp to an offset. It answers "give me everything since three o'clock yesterday afternoon" (<code>offsetsForTimes</code>) and decides whether a whole segment has expired. It only records timestamps that never go backwards within a partition, so producers that write out-of-order timestamps cannot scramble the index; lookups just land a little early.

This is not the same thing as a database index. A B-tree index must support inserts and deletes anywhere, so it splits and merges pages (another teardown in progress, on SQLite, shows how that is done inside a single file). Kafka's index is only ever appended to and offsets are naturally sorted, so a fixed-width array and a binary search are enough, and at one entry per 4 KiB the whole index can stay in memory cheaply. The price is just as clear: it finds by offset or by time, **never by key**. "All of user 42's orders" is not a question Kafka can answer; that is the job of a database downstream.

Limits of the model: every batch here has exactly 10 messages of the same size, segments roll by size only, and time-based rolling, the time index and page-cache hits are not modelled. A real index entry stores one of the batch's offsets and the byte position where the batch starts; the details are in <code>LogSegment.append</code> and <code>OffsetIndex.lookup</code>. For the layers between a <code>read()</code> system call and the disk, see [[how-the-os-talks-to-hardware#ch10|every layer one read() crosses]]. {.take}

## The Producer: Partitioner, Batching and the Bytes of a Batch {#ch3}

::: strings
toc: Partitioner, batching, bytes
:::

A producer never sends one message at a time. It picks a partition by hashing the key, gathers records per partition into batches in memory, and each batch shares one 61-byte header while each record stores only its difference from that header. {.law}

You write <code>producer.send(new ProducerRecord("orders", "user-42", json))</code> and the call returns almost at once, because it has not sent anything. It has done three things: serialized the key and value to bytes; **picked a partition**; and put the record into an in-memory buffer called the <code>RecordAccumulator</code>, appended to the batch currently being filled for that partition. The network request is made by a separate background thread, the <code>Sender</code>, which keeps checking which batches are "ready to go" and packs batches for several partitions led by the same broker into one <code>ProduceRequest</code>.

**Picking a partition.** For a message with a key, the default partitioner computes <code>murmur2(key bytes)</code>, clears the sign bit and takes the result modulo the partition count. The same key always lands in the same partition, so one user's events are naturally in order. The murmur2 in this page is rewritten after Kafka's <code>Utils.murmur2</code> (seed <code>0x9747b28c</code>) and checked against the six input/output pairs in Kafka's unit tests (test vectors taken from memory; all of them match, see <code>BRIEF.md</code>): <code>user-42</code> lands in P{=ch3.p42} of 6. The modulo has a consequence that is often missed: **adding partitions moves keys**. Going from 6 partitions to 7, {=ch3.move7}% of the 1,000 keys <code>user-0</code> to <code>user-999</code> change partition; doubling to 12 still moves {=ch3.move12}%. After the move, one user's old and new events sit in two different logs, and "ordered by key" breaks at that moment. So a topic that relies on key order should get enough partitions from the start. Why a hash spreads keys evenly, and why changing the modulus then reshuffles almost everything, see [[hashing|hashing]].

Messages without a key need no fixed home. The old approach sent them round-robin to every partition, so no partition's batch ever filled up. From version 2.4 a "sticky" partitioner took over (KIP-480): keep filling one partition until a batch is full, then move to the next. From 3.3 it also looks at how backed up each broker is (KIP-794) and sends less to the slow one.

**Batching.** When is a batch "ready to go"? When it is full (<code>batch.size</code>, default {=ch3.batchKiB} KiB) or when it has waited <code>linger.ms</code>. Before 4.0, <code>linger.ms</code> defaulted to 0; from 4.0 it is 5 milliseconds (KIP-1030): a few milliseconds of waiting buy fuller batches and fewer requests. Compression (gzip, snappy, lz4, zstd) is also applied per batch, and dozens of similar JSON records compressed together shrink far more than each compressed alone. A broker normally stores the compressed batch as it came and consumers decompress it, with no re-encoding in between.

What does a batch look like? Since version 0.11 (2017, together with KIP-98), Kafka has used the "magic = 2" Record Batch v2 format. The header is a fixed set of 13 fields, {=ch3.hdr} bytes in all:

::: diagram dg-batch keys=dg.batch
cap: Figure 3. The Record Batch v2 header, to scale (1 byte = 14 pixels): 13 fields, 61 bytes in all, followed by variable-length records. The gold part is covered by the CRC32C.
aria: Diagram: the 13 header field names listed top to bottom with their byte counts, bar lengths proportional to bytes; attributes and every field after it, plus the records, are marked as covered by the CRC32C
t: The 13 header fields, 61 bytes (number = bytes)
crc: CRC32C covers attributes to the end of the batch
free: Outside the checksum: broker may rewrite these
sum: Record lengths, deltas and key/value sizes are varints
:::

A few design choices are worth a pause. <code>baseOffset</code> is filled in by the broker when it appends the batch; the producer sends 0. <code>partitionLeaderEpoch</code> is also filled in by the broker (chapter 5). Because those two fields can be rewritten, the CRC32C deliberately starts at <code>attributes</code>, so the broker can change them without recomputing the checksum. <code>producerId</code>, <code>producerEpoch</code> and <code>baseSequence</code> are the idempotent producer's identity card and serial number (chapter 8).

The records inside a batch are fiercely economical: apart from a one-byte <code>attributes</code> field that is currently unused, the length, the timestamp's difference from the header's, the offset's difference from the header's, the key length, the value length and the header count are all zigzag varints (as in Protocol Buffers: small numbers take one byte, and so does <code>-1</code>, which means "no key"). The v1 format before it gave every message a fixed 34-byte overhead (12 bytes of offset and length, plus 22 bytes of CRC, magic, attributes, an 8-byte timestamp and two 4-byte lengths).

::: lab ch3-model
model.title: The bytes of one batch (encoded in the DefaultRecordBatch layout, CRC32C computed live)
model.how: Choose a key and drag "value length" and "records per batch" to see every byte of the header and the first record; then drag "partitions" to see which partition the key lands in and how many keys move when one partition is added. Drag "records per batch" down to 1 to see when the new format costs more than the old.
ctl.key: Key
key.null: No key
key.short: user-42
key.long: order-2026-12-10-000123
ctl.val: Value length
ctl.n: Records per batch
ctl.p: Partitions
hex.aria: The 61 header bytes and the first record's bytes in hexadecimal, coloured by field
lg.h: Header
lg.k: CRC32C
lg.r: Record varints
lg.y: Key
lg.v: Value (first bytes only)
read.size: Batch bytes (old format)
read.ovh: Overhead per record new / old
read.crc: CRC32C
read.part: Partition · moved by +1 partition
sticky: sticky
say.small: With only {n} records the 61-byte header is not spread thin: the batch is <em>{size}</em>, more than the old format's {v1}. The smaller the batch, the worse the new format looks.
say.big: {n} records share one header, so each carries only <em>{ovh}</em> of overhead against {v1o} before; the batch is {size}, <em>{save}</em> smaller than the old format. That is why Kafka insists on batching.
:::

The default batch: 10 records, key <code>user-42</code>, 100-byte values. The first record takes {=ch3.rec0} bytes (107 bytes of key and value plus a 9-byte record header: the one-byte <code>attributes</code> and 8 bytes of varints), the whole batch {=ch3.b10} bytes, and its CRC32C is <code>{=ch3.crc}</code>. The same 10 records in the old format would take {=ch3.v10} bytes, so the new one saves {=ch3.save10}%. Overhead per record drops from {=ch3.v1ovh} bytes to {=ch3.ovh10}. But drag "records per batch" to 1 and the new format needs {=ch3.b1} bytes against the old format's {=ch3.v1}: **v2 was designed for batching**, and a one-record batch costs more. This is why the default <code>linger.ms</code> went up: the fuller a batch, the thinner the header's cost.

We did not compare these bytes with a real broker's output from <code>kafka-dump-log</code> (there is no Kafka on the build machine). Three things that can be checked independently were checked: the CRC32C gives <code>0xE3069283</code> for the standard check string <code>123456789</code>; the varints and zigzag follow the Protocol Buffers rules and a separately written decoder in the page reads them back; murmur2 matches the vectors from Kafka's tests. The field order and the 61-byte total were written from memory of <code>DefaultRecordBatch</code> and are listed for checking.

Limits of the model: all records in the lab's batch share one key, carry no headers, are uncompressed, and have timestamps one millisecond apart. Real batches are shaped by <code>batch.size</code>, <code>linger.ms</code>, the memory buffer (<code>buffer.memory</code>) and network back-pressure together, and how many records arrive in a few milliseconds depends on your write rate. {.take}

## Why It Is Fast: Sequential Writes, the Page Cache and sendfile {#ch4}

::: strings
toc: Sequential writes, zero copy
:::

Kafka is not fast because it has faster disks. It is fast because it only does what disks do best, writing sequentially at the end; it leaves caching to the operating system; and it leaves sending to the kernel. {.law}

Kafka's design documentation has a section titled "Don't fear the filesystem!". It gives a pair of numbers: on a RAID-5 array of six 7200 rpm SATA disks, sequential writes run about {=ch4.ratio} times faster than random ones, roughly 600 MB/s against 100 KB/s. A spinning disk spends nearly all its time moving the head, and as long as you keep writing at the end, the head hardly moves. The documentation admits these are numbers from old hardware; on solid-state drives the penalty for random writes is far smaller, but appending sequentially is still the cheapest way to write: nothing is modified in place and flash blocks are not erased and rewritten over and over.

**The page cache.** Kafka runs on the JVM, yet it deliberately **does not cache messages in its own heap**. There are two reasons. Java objects take much more room than raw bytes, and a heap of tens of gigabytes means longer garbage-collection pauses. And the operating system already keeps recently read and written file pages in memory (the page cache), so a second cache would store everything twice. So when a broker writes a message it simply <code>write()</code>s to the end of a file: the data lands in the page cache and the kernel writes it back to disk in the background. When it reads, freshly written data is mostly still in the page cache and the disk is never touched. When a broker restarts, a JVM cache would be lost, while the page cache stays warm. For every layer between the page cache, system calls and the disk, see [[how-the-os-talks-to-hardware#ch10|every layer one read() crosses]]. Compare Redis: it holds all its data in process memory and takes snapshots by [[how-redis-answers-in-microseconds#ch7|fork and copy-on-write]]. Kafka is the other way round: the data lives in files, and memory is just a cache of the files.

**No fsync.** Here is a fact that is often overlooked: by default Kafka **does not** call <code>fsync</code> after each message to force it to disk (<code>log.flush.interval.messages</code> has no limit by default and flushing is left to the operating system). Its promise of durability comes from replicas: when a message is acknowledged, it sits in the page cache of several machines, not necessarily on any disk (chapter 6). PostgreSQL, by contrast, waits for the WAL <code>fsync</code> before a commit returns ([[how-postgresql-runs-a-query#ch9|WAL and full-page writes]]). These are two different bets: one on a single machine's disk, the other on several machines not losing power at the same moment.

**Zero copy.** When a consumer fetches data, the naive way is to <code>read()</code> the file into a user-space buffer and <code>write()</code> it to the socket. The design documentation counts that path out: disk to page cache (DMA), page cache to user buffer (CPU), user buffer to socket buffer (CPU), socket buffer to network card (DMA). Four copies and two system calls. Kafka uses Java's <code>FileChannel.transferTo</code>, which on Linux is <code>sendfile</code>: the data no longer detours through user space, which saves the two CPU copies in and out of user space and one system call. If the network card supports scatter-gather, the kernel hands it only the location of the cached pages and the CPU moves no bytes at all; if it does not, one copy into the socket buffer remains inside the kernel. This works only because the batches Kafka stores on disk and the batches it sends over the network are **the same format** (chapter 3), so the broker never has to unpack, rewrite and re-encode them. Nginx uses the same trick for static files, see [[how-nginx-handles-ten-thousand-connections#ch9|Nginx's sendfile]]; for why saving one copy is worth so much at the hardware level, see [[coherent-interconnects#ch1|copy or share]].

::: diagram dg-copy keys=dg.copy
cap: Figure 4. Sending page-cache data to one consumer. Left: read() plus write(), the CPU copies twice. Right: sendfile (with a scatter-gather network card), the CPU copies nothing. Schematic, not to scale.
aria: Diagram: the left column has five boxes from disk, page cache, user-space buffer and socket buffer to network card, with two arrows labelled CPU; the right column goes from disk to page cache straight to the network card, both arrows labelled DMA
l: read() + write()
r: sendfile
disk: Disk
pc: Page cache
ub: User-space buffer
sb: Socket buffer
nic: Network card
rn: Page cache straight to NIC
rn2: 2 system calls become 1
f: When the data is already cached, the disk read disappears
:::

Zero copy has two preconditions, though, and in practice they often fail. First, **TLS turns zero copy off**. Kafka encrypts inside the JVM, so the broker must read the plaintext into user space, encrypt it and write it out: both CPU copies come back, plus a pass of encryption. Second, **the data has to be in the page cache**. A consumer that has fallen far behind wants data from tens of minutes or hours ago, long since pushed out of the cache, so it must really read the disk; worse, the old pages it pulls in push out the new pages everyone else is reading.

::: lab ch4-model
model.title: Who moves the bytes sent to consumers (counting copies as the design doc does)
model.how: Switch the "send path" and drag "consumers" and "write rate" to see how many bytes the CPU copies per second; then drag the "lagging consumer" to the right and watch the data it wants outgrow the "page cache" and start coming from disk.
ctl.mode: Send path
mode.rw: read+write
mode.send: sendfile
mode.tls: TLS
ctl.c: Consumers
ctl.mb: Write rate
ctl.lag: One consumer behind by
ctl.cache: Page cache size
cv.aria: Bar chart comparing, for the current settings, CPU copying, encryption, disk reads and network output per second
cv.cpu: CPU copies
cv.enc: Encryption
cv.disk: Disk reads
cv.net: Network out
read.cpu: CPU copying
read.disk: Disk reads
read.ctx: Context switches per fetch
read.lagmb: Data the laggard wants
say.hot: Everything the consumers want is still in the page cache, so disk reads are zero; on this send path the CPU copies <em>{cpu}</em> and the network card sends {net}.
say.cold: The lagging consumer wants <em>{lag}</em> of data, more than the {cache} page cache, so it reads <em>{disk}</em> from disk and pushes the pages others are reading out of the cache.
say.tls: With TLS the broker must read plaintext into the JVM, encrypt it and write it out: the CPU copies <em>{cpu}</em> and encrypts {enc} per second, and the zero-copy advantage is gone.
:::

The default is 5 consumers and 100 MB/s written. With <code>sendfile</code> the CPU copies {=ch4.sendCopy} MB/s; switch to TLS and it copies {=ch4.tlsCopy} MB/s, plus half as much again in encryption: each byte is copied twice but encrypted once. A consumer 60 minutes behind wants about {=ch4.coldLagGB} GB of data, more than any ordinary machine's page cache can hold, so it reads {=ch4.coldDisk} MB/s from disk. The old operations saying, "don't let one slow consumer drag down the cluster", is about exactly this.

Limits of the model: this is counting, not benchmarking. It assumes a copy costs in proportion to its bytes, ignores whether the network card does scatter-gather DMA and optimizations such as kernel TLS (kTLS), and does not model page-cache replacement (once the laggard's data outgrows the cache, all of it counts as read from disk). Large batches also let TCP send fuller segments with fewer acknowledgements; for congestion windows see [[tcp-congestion#step4|TCP congestion control]]. Databases use the same append-then-tidy idea; see [[how-data-is-found-on-disk#ch5|How Database Indexes Work, chapter 5]]. {.take}

## Replicas: The ISR, the High Watermark and Leader Epochs {#ch5}

::: strings
toc: ISR, high watermark, epochs
:::

Each partition has one leader that handles reads and writes; the other replicas fetch from it like ordinary consumers. The replicas that keep up form the ISR, the position every ISR member already has is the high watermark, and consumers can read only up to it. {.law}

A machine's page cache vanishes when the power goes, so Kafka's durability rests on **replicas**: each partition usually has three copies (<code>replication.factor = 3</code>) on three brokers. One copy is the leader, and producers and (by default) consumers talk only to it. The other two are followers, and what they do is almost exactly what a consumer does: they keep sending <code>Fetch</code> requests to the leader, "give me what comes after offset N", and append what they get to their own logs.

This "followers pull" design has a neat by-product: the leader needs no separate acknowledgement to know how far a follower has got. It can tell from where the follower's next fetch starts. The end of each replica's log is its **LEO** (log end offset, the offset of the next message to be written). The leader tracks every follower's LEO and maintains two things:

- **The ISR** (in-sync replicas): the replicas, the leader included, that have caught up with the leader's end within a recent window. A follower that has not caught up for longer than <code>replica.lag.time.max.ms</code> (30 seconds by default since 2.5, 10 seconds before) is dropped from the ISR, and added back once it catches up. Early Kafka also judged by "how many messages behind", which was dropped: when traffic spikes, a healthy replica can briefly fall many messages behind. {#r1}
- **The high watermark** (HW): the position every ISR member already has, that is, the smallest LEO in the ISR. Only messages below the high watermark count as "committed", and consumers can only read up to it. Followers learn the high watermark from the leader's responses, one round later than the leader. {#r2}

::: diagram dg-isr keys=dg.isr
cap: Figure 5. Three replicas' logs. Leader A has written up to offset 9, B to 8, C to 5; all three are in the ISR, so the high watermark is at 6 and consumers can read only up to offset 5 for now. If C does not catch up, it will be dropped from the ISR after a while and the high watermark will jump to 9.
aria: Diagram: three rows of cells for replicas A, B and C, with 10, 9 and 6 cells filled; a green dashed vertical line at cell 6 is labelled high watermark
a: A (leader)
b: B (follower)
c: C (follower, behind)
hw: HW = smallest LEO in the ISR
leo: Dashed cells: offsets this replica does not have yet
rule: Consumers read below the HW; once C is dropped, it jumps to B
:::

This is not quite a majority quorum. [[distributed-systems#step0|Majority replication]] needs 2f+1 copies to survive f failures, because a write waits for a majority only. Kafka's ISR can survive f failures with f+1 copies, because it waits for "every copy in the ISR", and the ISR itself shrinks and grows. The price: when the ISR shrinks, so does the number of copies a message needs before it is acknowledged, and that is exactly the risk chapter 6 measures. For how much more space three copies take than erasure coding, see [[storage-over-a-network#ch9|replication vs erasure coding]].

**Where to truncate after a leader change?** When a leader dies, the controller picks a new leader from the ISR. The other replicas must cut away the part of their logs the new leader does not have, then fetch from it. Before 0.11, a restarted follower truncated to the high watermark it remembered; but a follower's high watermark trails the leader's by a round, and that produced two kinds of accident: cutting away messages that had in fact been committed, or two replicas holding different messages at the same offset and never agreeing again. KIP-101 fixed this with the **leader epoch**: every leader change increments the epoch, each replica records "epoch → that term's first offset" in its <code>leader-epoch-checkpoint</code> file, and every batch header carries its epoch (the <code>partitionLeaderEpoch</code> from chapter 3). A returning follower no longer looks at the high watermark; it asks the new leader "where did epoch X end on your side?" and truncates there.

::: diagram dg-epoch keys=dg.epoch
cap: Figure 6. Leader-epoch truncation (the case KIP-101 describes). B was leader in epoch 0 and wrote offset 2, then crashed before it was replicated; A became leader for epoch 1 and wrote different messages at offsets 2 and 3. When B returns it truncates by epoch, not by the high watermark it remembers.
aria: Diagram: A's log has offsets 0 and 1 in epoch 0 and offsets 2 and 3 in epoch 1; B's log has offsets 0 and 1 in epoch 0 and offset 2 also in epoch 0, outlined in red dashes to show it will be cut away
a: A: current leader (epoch 1)
b: B: former leader, just back
q: B asks A: where did epoch 0 end for you?
r: A answers: offset 2 (epoch 1 starts there)
t: B cuts offset 2 onward, then fetches 2 and 3 from A
old: Truncating to the HW could cut too much or keep a conflict
:::

Who picks the new leader and who records ISR changes? In 4.x, the KRaft controllers: a few dedicated nodes that use Raft consensus to maintain a "metadata log", in which partition leaders, ISRs and epochs are all records. Raft's elections and log replication belong to the fundamentals series essay on how machines agree; here it is enough to know that metadata changes are a log too, which is where Kafka takes "everything is a log" all the way (chapter 10).

This chapter's structure (a leader, followers that fetch, an ISR that shrinks and grows, a high watermark, truncation by epoch) is the replication model that runs in the next chapter's lab. {.take}

## acks and min.insync.replicas: Which Settings Lose Data Under Which Failures {#ch6}

::: strings
toc: acks and data loss
:::

"Acknowledged" only means that, at that moment, every replica in the ISR has the message in memory. It does not mean on disk, and it does not necessarily mean three copies. Whether data is lost depends on acks, on how small the ISR may shrink, and on whether an unclean leader election is allowed. {.law}

The producer's <code>acks</code> setting decides when a send counts as successful:

- <code>acks=0</code>: success as soon as it is sent, without waiting for any reply. You do not even know whether the leader received it. {#a0}
- <code>acks=1</code>: the leader replies once the message is in its own log. If the leader dies before a follower fetches it, the message is gone. {#a1}
- <code>acks=all</code> (<code>-1</code>): reply only when **every replica in the ISR** has it, that is, once the high watermark passes it. Note: the current ISR, not all replicas. {#a2}

Since 3.0 the producer defaults to <code>acks=all</code> with idempotence on (KIP-679). But the broker's <code>min.insync.replicas</code> defaults to 1: the ISR can shrink all the way to the leader alone and <code>acks=all</code> will still acknowledge, at which point it is no different from <code>acks=1</code>. Set <code>min.insync.replicas</code> to 2 and, when the ISR has fewer than 2 members, the leader refuses <code>acks=all</code> writes (<code>NOT_ENOUGH_REPLICAS</code>): it would rather be unavailable than acknowledge with a single copy. The last gate is <code>unclean.leader.election.enable</code> (off by default since 0.11): when every ISR member is gone, may a replica outside the ISR, one that is missing data, become leader? Turn it on and the partition is available again at once, but the "acknowledged" messages it lacks are gone for good; leave it off and the partition stays unavailable until an ISR member comes back.

These switches did not come from nowhere. In 2013 Kyle Kingsbury tested Kafka 0.8 in his Jepsen series: under a network partition the ISR shrank to the leader alone, the leader then died, a lagging replica was elected, and a large share of acknowledged writes was lost. Kafka later added <code>min.insync.replicas</code> and made unclean election something you can switch off, and later off by default.

::: lab ch6-model
model.title: A three-replica partition whose leader crashes at the moment you choose (the replication model from chapter 5)
model.how: Choose acks, min.insync.replicas and the follower state, decide whether unclean election is allowed, then drag the crash moment. The producer writes one message per tick; a follower that keeps up fetches every tick and trails by one; a stalled follower stops fetching from tick 4 and is dropped from the ISR 3 ticks later. Watch who holds which messages, where the high watermark is, and which acknowledged messages are gone after the leader change (red outline).
ctl.lag: Followers
lag.0: Both keep up
lag.1: C stalls
lag.2: B and C stall
ctl.unclean: Allow unclean election
ctl.crash: Crash at
cv.aria: Three rows of cells show the logs of replicas A, B and C at the crash, marking the high watermark, the ISR, acknowledged messages and the acknowledged messages lost after the leader change
cv.hw: HW
cv.isr: in ISR
cv.out: out of ISR
cv.acked: Cyan fill: the producer got an acknowledgement
cv.lost: Red outline: acknowledged, then lost in the leader change
cv.new: new leader
cv.dead: crashed
read.ack: Acknowledged
read.rej: Refused or failed
read.lead: New leader
read.lost: Acknowledged and lost
who.A: A
who.B: B
who.C: C
who.none: none (offline)
say.safe: The new leader is {lead}, holding everything before offset {leo}; of {acked} acknowledged messages, <em>none was lost</em>. {rej}
say.lost: The new leader is {lead}, whose log ends at offset {leo}; <em>{lost}</em> of the messages the producer thought were safe went down with the old leader.
say.offline: The only ISR member left is A, which has crashed, and unclean election is off: the partition is <em>offline</em>, and nobody can read or write until A returns. No data lost; availability lost.
say.rej: Another {n} writes were refused or failed because the ISR was too small; the producer gets an error and retries.
:::

The default (<code>acks=1</code>, all three replicas keeping up, crash at tick 10) loses {=ch6.d1lost} message: the last one, which existed only on the leader before the followers had fetched it. Run every combination the lab offers (for each <code>acks</code> × <code>min.insync.replicas</code> × election setting, 3 follower states × 15 crash moments, {=ch6.cases} cases, {=ch6.all} in all) and the result is:

- <code>acks=1</code>, unclean election off: acknowledged messages lost in {=ch6.a1loss} of {=ch6.cases} cases, and the rest end offline. With unclean election on: every one of the {=ch6.a1lossU} cases loses acknowledged messages. {#t1}
- <code>acks=all</code>, <code>min.insync.replicas=1</code>: never lost with clean election, but the {=ch6.aAll1off} cases where both followers had stalled before the crash end offline; turn unclean election on and those {=ch6.aAll1U} become data loss. The worst: crash at tick {=ch6.dUtick}, the new leader B has only {=ch6.dUleo} messages, and {=ch6.dUlost} acknowledged messages are gone. {#t2}
- <code>acks=all</code>, <code>min.insync.replicas=2</code>: data lost in {=ch6.aAll2loss} cases, with either election setting. The price: when both followers stall, the ISR is down to 1 copy and writes are refused in {=ch6.aAll2rej} cases (with clean election, those cases also end offline after the crash). <code>min.insync.replicas=3</code> is stricter still: one stalled follower is enough to refuse writes, in {=ch6.aAll3rej} cases. {#t3}

That is where the usual advice comes from: "three replicas, <code>min.insync.replicas=2</code>, <code>acks=all</code>, unclean election off". Losing one broker costs neither data nor writes; losing two stops writes rather than losing data. Two things are not in the model but matter in practice. First, <code>acks=all</code> waits for the ISR replicas to have the message in their **page cache**; if three brokers lose power together (same rack, same power feed), data not yet flushed can still be lost, so replicas should be spread across racks or availability zones (<code>broker.rack</code>). Second, <code>acks=all</code> latency is set by the slowest replica in the ISR: choose "C stalls" with <code>acks=all</code> in the lab and the messages written at ticks 3 to 6 are acknowledged only at tick 7, when C is dropped from the ISR.

Limits of the model: one message per tick, followers trail by exactly one tick, and "3 ticks" stands for <code>replica.lag.time.max.ms</code>; the new leader is taken from the ISR in replica order. It does not model failures of the controller itself, the brief window in which an old leader cut off by a network partition keeps accepting writes, or the crashed A's truncation when it returns (by the epoch rule of chapter 5, its extra tail is cut away). {.take}

## Consumer Groups: Committing Offsets and Rebalancing {#ch7}

::: strings
toc: Consumer groups, rebalance
:::

Within a group, each partition belongs to one consumer at a time, so the partition count is the group's ceiling on parallelism; and consumption progress is not kept by the consumers but written back, as ordinary messages, into one of Kafka's own topics. {.law}

A recommendation service runs 3 instances to read the 6 partitions of <code>orders</code>. They share one <code>group.id</code> and so form a **consumer group**: Kafka gives the 6 partitions to the 3 members, 2 each. With 6 instances, 1 each; with 8, two sit idle, because a partition is never given to two members of a group at once, or order within the partition could not be kept. Another service (say, a data-warehouse sync) with a different <code>group.id</code> reads the same 6 partitions again from its own position, without affecting the recommendation service at all.

::: diagram dg-group keys=dg.group
cap: Figure 7. One consumer group: 6 partitions shared among 3 consumers, 2 each; progress is written to the internal topic __consumer_offsets. Schematic, not to scale.
aria: Diagram: six partitions P0 to P5 on the left each have an arrow to one of the consumers c1, c2 and c3 on the right, two partitions per consumer; a bar at the bottom labelled __consumer_offsets receives a dashed arrow for committed progress
t: One group, 6 partitions, 3 members
co: each group's progress
one: In a group, a partition has one member at a time
:::

**Where is progress kept?** After processing a batch, a consumer **commits** an offset: it writes "group G, topic T, partition P is at N" as a message into the internal topic <code>__consumer_offsets</code>. That topic has {=ch7.offParts} partitions by default (<code>offsets.topic.num.partitions</code>); a hash of the <code>group.id</code> decides which partition holds a group's progress, and the broker leading that partition is the group's **group coordinator**. <code>__consumer_offsets</code> is a compacted topic (chapter 9) that keeps only the latest progress for each (group, topic, partition). So the "bookmarks" of chapter 1 are a log as well.

When you commit decides what you get. Commit first, then process: crash halfway and on restart you read from after the commit, so what was in between is **skipped** (at most once). Process first, then commit: crash before the commit and on restart you process again what was already processed (at least once). The default auto-commit commits "the position the last <code>poll</code> returned" every 5 seconds, which is the second kind. A consumer's **lag**, the partition's end offset minus the group's committed offset, is the number Kafka operators look at most.

**Rebalancing.** When a member joins, leaves or crashes, or the topic gains partitions, the group must reassign partitions: a **rebalance**. The old protocol (now called classic) works like this: every member sends <code>JoinGroup</code> to the coordinator, the coordinator picks one member as the "group leader", the leader computes the assignment **on the client**, and <code>SyncGroup</code> delivers it to everyone. The earliest "eager" version made every member give up all its partitions first and the whole group stop to wait for the new plan: one member restarts and dozens of members pause together for seconds to tens of seconds. The cooperative rebalancing of 2.4 (KIP-429) gives up only the partitions that actually have to move, at the cost of two rounds; static membership (KIP-345, <code>group.instance.id</code>) keeps a briefly restarting member from triggering a rebalance at all.

The most common rebalance incident in practice is not a crashed member but a slow one: if more than <code>max.poll.interval.ms</code> (5 minutes by default) passes between two <code>poll</code> calls, the member is treated as failed and leaves the group (in the classic protocol it is the client's own background heartbeat thread that notices the timeout and leaves), and its partitions go to someone else; when it finishes and tries to commit, the partitions are no longer its own, and that batch is read again by someone else. The heartbeat timeout, <code>session.timeout.ms</code>, has defaulted to 45 seconds since 3.0.

KIP-848 brings a new group protocol, generally available for consumers from 4.0 (<code>group.protocol=consumer</code>): assignment is computed by the **coordinator on the broker**, and members only report their state through heartbeats and receive their own target assignment. There is no group-wide synchronization barrier; each member gives up and takes over partitions at its own pace. One member's change no longer stops the whole group.

Limits: this chapter has no lab, and the details of the assignment strategies (range, round-robin, sticky) and of KIP-848's state machine are left out. Only the constraint they share is told here: one partition, one owner, and progress as a message written to a log. {.take}

## Idempotence and Transactions: What "Exactly Once" Means {#ch8}

::: strings
toc: Idempotence, transactions
:::

A network can only give you "at least once" or "at most once". Kafka's "exactly once" is built from producer ids and sequence numbers that remove duplicates, and from transactions that tie several writes and an offset commit into one unit, and it reaches only as far as Kafka's own boundary. {.law}

**It starts with retries.** A producer sends a batch, the broker writes it to the log, and the reply is lost on the network. The producer waits for the timeout and can only send again: it has no way to know whether the first attempt was written. Now the same batch is in the log twice. There is a subtler problem too: <code>max.in.flight.requests.per.connection</code> defaults to {=ch8.window}, so a producer can have 5 requests on the wire at once. If the request for batch 2 is lost while batches 3 to 5 are written, the retried batch 2 lands at the end, and **the order is broken**. Before idempotence, anyone who needed order had to set in-flight requests to 1 and give up throughput.

**The idempotent producer** (KIP-98, version 0.11, on by default since 3.0) does something simple. At start-up the producer obtains a producer id (PID) and an epoch from a broker; from then on every batch to every partition carries a **sequence number** that starts at 0 and increases (the <code>producerId</code>, <code>producerEpoch</code> and <code>baseSequence</code> header fields from chapter 3). For each (PID, partition) the broker remembers the sequence numbers of the last {=ch8.window} batches:

- The sequence is exactly "the last one + 1": write it. {#s1}
- The sequence is one seen recently: this is a resend, so do not write it, and answer success. {#s2}
- The sequence skips ahead: an earlier batch has not arrived, so refuse it (<code>OUT_OF_ORDER_SEQUENCE_NUMBER</code>) and the producer resends in order. {#s3}

Why {=ch8.window} batches? Because the broker remembers only the last {=ch8.window}, so with idempotence on, in-flight requests cannot exceed {=ch8.window}. This producer state is written from time to time (when a segment rolls and when the broker shuts down cleanly, for instance) to the <code>.snapshot</code> files in the partition directory (chapter 2), so a restarted broker does not have to rebuild it by scanning the log from the start.

::: lab ch8-model
model.title: Do retries cause duplicates and reordering? (5 batches, the broker's sequence rules)
model.how: Choose a fault (a "lost reply": the broker wrote the batch but the producer never heard; or a "lost request": the broker never received it), drag "faulty batch", and choose 1 or 5 requests in flight. First look at the log with idempotence off, then turn it on.
ctl.idem: Idempotence (sequence checks)
ctl.fault: Fault
fault.ack: Lost reply
fault.req: Lost request
ctl.inf: In flight
ctl.which: Faulty batch
cv.aria: The top row shows the requests the broker receives in order and what it does with each; the bottom row shows the order of batches that end up in the partition log, with duplicates and reordering in red and gold
cv.recv: Requests the broker receives
cv.log: What ends up in the log
cv.dup: duplicate, dropped
cv.gap: gap, refused
cv.lost: lost
read.log: Batches in the log
read.dup: Duplicated batches
read.inv: Out-of-order pairs
say.dup: Batch {j} was written twice: the producer never got the reply and sent it again, and the broker could not tell. The log is <em>{log}</em>.
say.reo: Batch {j}'s request was lost, the batches after it were written first, and the retried batch {j} landed behind them: the log is <em>{log}</em>, with <em>{inv}</em> pairs out of order.
say.clean: The log is <em>{log}</em>: no duplicates, no reordering. {why}
why.idem: The broker recognized the resend or the gap by its sequence number and dropped or refused it.
why.one: With one request in flight, the lost batch is retried before the next is sent.
why.none: With this combination a retry does no harm anyway.
:::

With idempotence off and 5 requests in flight: when batch 2's reply is lost the log becomes <code>{=ch8.dupLog}</code>; when batch 2's request is lost it becomes <code>{=ch8.reoLog}</code>, with {=ch8.reoInv} pairs out of order. Turn idempotence on and both faults leave the log at <code>1 2 3 4 5</code>. One more detail shows up here: with one request in flight a lost request no longer causes reordering, but a lost reply still causes a duplicate. Limiting in-flight requests rescues order, not uniqueness.

**Transactions** (also from KIP-98) solve a bigger problem. A stream processor reads a batch from <code>orders</code>, writes results into two partitions of <code>payments</code>, then commits its own progress on <code>orders</code>. The three must all happen or none of them, otherwise a crash and restart charges someone twice or drops an order.

::: diagram dg-txn keys=dg.txn
cap: Figure 8. A transaction in six steps. The transaction coordinator is the leader of one partition of the internal topic __transaction_state; commits and aborts are written into every partition involved as "control records".
aria: Diagram: six numbered steps listed vertically, from registering the transactional id, registering partitions, writing data, writing prepare-commit and writing commit markers, to a read-committed consumer reading up to the LSO
s1: Register transactional.id, get a PID, fence old one
s2: Tell the coordinator which partitions will be written
s3: Write data batches as usual (marked transactional)
s4: Commit: the coordinator records PREPARE_COMMIT
s5: A COMMIT control record goes into each partition
s6: read_committed consumers read only up to the LSO
f: The offset commit is itself a message in __consumer_offsets
:::

Steps 1 and 6 are the key. A <code>transactional.id</code> is a name the user chooses that stays the same across restarts; when a new instance registers with it, the coordinator bumps the epoch, and the old instance (say a "zombie" cut off by the network that still thinks it is alive) is refused when it writes with the old epoch. On the reading side, a consumer with <code>isolation.level=read_committed</code> reads only up to the **LSO** (last stable offset, the position before the earliest transaction still open), and uses the <code>.txnindex</code> files in the partition directory to skip data from aborted transactions.

"Exactly once" here means precisely this: **within Kafka's own read-process-write loop, each input affects the outputs and the progress exactly once**. When Confluent announced it in 2017 it caused quite a debate, and the debate was about exactly this boundary. If your processing sends an email, calls a payment API or writes a row to an outside database along the way, those side effects are not undone when the transaction aborts. Outside systems still need the downstream side to deduplicate by key, or the write to the outside system turned into a write to Kafka that another component applies idempotently.

Limits of the model: the lab has one producer, one partition and 5 batches, the fault strikes once, and the broker always remembers the last 5 batches. It does not model PID expiry, producer epoch bumps, transaction timeouts or coordinator failures. The corner cases of the transaction protocol (such as transactions left hanging) were still being hardened through 3.x and 4.x by proposals such as KIP-890. {.take}

## Retention and Log Compaction: How the Log Stays Finite {#ch9}

::: strings
toc: Retention and compaction
:::

A log does not grow forever. Either whole segments are deleted by age and size, or it is compacted by key: each key keeps only its last value, the surviving messages keep their offsets, and the removed ones leave holes. {.law}

Chapter 2 described the first way: with <code>cleanup.policy=delete</code> (the default), a closed segment is deleted whole once it passes retention. That suits "events": clicks, log lines, order events that nobody cares about after a week.

Another kind of data is "changes of state": user 42's address changed three times and only the latest matters; but if this user has not moved in three years, their record must not vanish just because 7 days have passed. <code>cleanup.policy=compact</code> is designed for this. A background **cleaner thread** periodically picks the "dirty" part of a log (segments written since the last compaction), scans it to build a table of "key → last offset seen", then rewrites the closed segments, keeping only each key's last value.

Some rules worth remembering:

- **The active segment is never compacted.** The segment still being appended to is always left as it is, so compaction always trails the newest data. {#k1}
- **Offsets are not renumbered.** Removed messages leave holes and kept messages keep their original offsets. A consumer reading forward by offset simply skips the holes. {#k2}
- **Tombstones.** A message whose value is <code>null</code> is a tombstone, meaning "delete this key". After compaction the tombstone itself is kept for <code>delete.retention.ms</code> (default {=ch9.delH} hours) so that consumers who are behind still see "it was deleted"; only then does it disappear. {#k3}
- **When to compact.** The cleaner picks a partition only when its dirty part exceeds <code>min.cleanable.dirty.ratio</code> (default {=ch9.dirty}%) of the log, so a little new data does not cause the whole log to be rewritten again and again. {#k4}

::: lab ch9-model
model.title: Compacting a keyed partition (24 messages, 6 keys, done the way LogCleaner does it)
model.how: Drag "active segment start" to decide which messages are still in the active segment and cannot be touched; turn on "delete F" to make offset 18 a tombstone; then turn on "tombstone past retention". The top row is before compaction and the bottom row after: each cell shows a key and its value, and empty places are holes.
ctl.act: Active segment start
ctl.tomb: Delete F (tombstone at offset 18)
ctl.hor: Tombstone past retention
cv.aria: The top row shows the 24 messages before compaction and the bottom row the messages kept after it, at their original offsets with holes where messages were removed; the active segment is outlined in gold
cv.before: Before compaction
cv.after: After compaction
cv.active: Active segment
read.kept: Messages kept
read.rm: Messages removed
read.saved: Space saved
say.plain: The compactable range holds {keys} keys, each keeping only its last value; the active segment's {act} messages stay as they are. <em>{kept}</em> messages are kept, saving <em>{saved}</em>.
say.tomb: F's old value is gone, but the tombstone itself stays, so that consumers who are behind learn "F was deleted". <em>{kept}</em> messages are kept.
say.gone: The tombstone is past retention and is cleaned away too: F has vanished from this log entirely. <em>{kept}</em> messages are kept.
say.wait: The tombstone is at offset 18, still in the active segment where the cleaner cannot see it, so F's old value is still there. Drag the active segment start past 19 and look again. <em>{kept}</em> messages are kept.
:::

With the default settings the active segment starts at offset 18; the 18 messages before it hold {=ch9.keys} keys, each keeping only its last value; with the active segment's 6 messages, {=ch9.kept} of {=ch9.n} messages are kept and {=ch9.saved}% of the space is saved. Look at key A: offsets 19 and 22 in the active segment write A again, yet the A at offset 16 is kept, because it is the last A **within the compactable range**; the later ones are still in the active segment and invisible to the cleaner. The A at offset 16 will be cleaned away only in the next compaction after the active segment closes. Likewise, with the default settings turning on "delete F" changes nothing: the tombstone is at offset 18, the first message of the active segment.

Compaction lets Kafka serve as the change log of a "table": <code>__consumer_offsets</code> (chapter 7), transaction state, the backing store of Kafka Streams state, and change data captured from databases (CDC) are all compacted topics. A new consumer that reads from offset 0 to the end can rebuild the latest state of every key. The two policies can also be combined (<code>compact,delete</code>): compact by key and also delete what is past retention.

This shares a name and roughly a purpose with compaction in LSM trees (merging away old versions), but an LSM tree maintains sorted, layered files so it can look things up by key, while Kafka compacts only to keep the log short and offers no lookup by key (the fundamentals series essay on indexes covers LSM trees). It also resembles Redis's AOF rewrite, except that Redis writes its current in-memory state out as a new file, while Kafka picks what to keep out of the old log.

Limits of the model: the real cleaner builds a fixed-size in-memory table keyed by a hash of the key (not the key itself) and compacts only some segments at a time when the table is full; in 4.x a tombstone's expiry is counted from when it was first compacted, which the lab replaces with a switch. The byte sizes are assumed (40 bytes per message, 20 per tombstone). {.take}

## Which Claims Hold Up, and Where the Frontier Is (December 2026) {#ch10}

::: strings
toc: Ledger and frontier
:::

The most widely repeated claims about Kafka are true only when their conditions hold. At the frontier, Kafka is pushing "everything is a log" down into metadata and storage, while new designs that write straight to object storage challenge it. {.law}

### A ledger of popular claims {#h.led .sub3}

- <span class="tag h">Holds up</span> **"Sequential writes are far faster than random writes."** The design doc's spinning-disk figures (about 600 MB/s against 100 KB/s) illustrate the principle; on solid-state drives the gap is much smaller, but append-only, never-in-place writing is still the cheapest (chapter 4). {#l1}
- <span class="tag m">Conditional</span> **"Kafka does millions of messages a second."** Kreps's 2014 benchmark on three ordinary machines reached about 2 million messages a second from three producers combined, with 100-byte messages, full batching and asynchronous replication; in the same post the single-producer figure with synchronous replication was much lower. Bigger messages, <code>acks=all</code> and TLS all bring the number down (chapters 3, 4, 6). {#l2}
- <span class="tag m">Conditional</span> **"Kafka does not lose messages."** It takes <code>acks=all</code>, <code>min.insync.replicas ≥ 2</code>, unclean election off, and replicas that do not lose power together, because acknowledged data may not be on disk yet (chapters 4, 6). {#l3}
- <span class="tag m">Conditional</span> **"Zero copy makes Kafka fast."** Only on plaintext connections, and only for consumers reading data that is in the page cache (chapter 4). {#l4}
- <span class="tag m">Conditional</span> **"Kafka supports exactly once."** Only within Kafka's own read-process-write loop; outside side effects are not covered (chapter 8). {#l5}
- <span class="tag l">Was fixed</span> **The data loss Jepsen found in 2013.** The finding stands: the defaults of the time really did lose acknowledged writes. <code>min.insync.replicas</code> and unclean election off by default were added to close exactly that hole (chapter 6). {#l6}

### Established {#h.est .sub3}

- **KRaft replaces ZooKeeper.** KIP-500 proposed in 2019 to replace the external ZooKeeper with Kafka's own Raft-based metadata log; version 3.3 (2022) declared it production-ready for new clusters; version 4.0 (March 2025) removed ZooKeeper mode entirely. Controller elections, ISR changes and topic configuration are now records in the metadata log, which brokers fetch like consumers. Raft itself is covered by the fundamentals series essay on how machines agree, and its implementation in etcd by another teardown (not yet live). {#e1}
- **The new consumer group protocol.** KIP-848 is generally available for consumers in 4.0; assignment is computed on the broker and the whole group no longer pauses (chapter 7). {#e2}
- **Tiered storage.** KIP-405 lets closed old segments move to object storage (such as S3) while local disks keep only recent data; it appeared as early access in 3.6 (2023) and was marked production-ready in 3.9 (2024). {#e3}

### Demonstrated {#h.demo .sub3}

- **Share groups (queues).** KIP-932 adds queue-style consumption to Kafka: messages from one partition can be handed to several consumers, acknowledged one by one and redelivered on failure, free of the "one owner per partition" rule. It shipped as early access in 4.0 and as a preview in 4.1. Whether it has since been marked production-ready is not something this essay will assert from memory; check the release notes of the version you run. {#d1}
- **"Diskless" Kafka.** WarpStream (launched 2023, acquired by Confluent in 2024), AutoMQ and other systems that speak the Kafka protocol write data straight into object storage; the brokers store nothing themselves, and the object store's own replication takes the place of ISR replication. They run in production, but latency is usually higher than with local disks (a write to object storage takes tens to hundreds of milliseconds). {#d2}

### Proposals, plans and vendor claims {#h.claim .sub3}

- **KIP-1150 (Diskless Topics).** Proposed in 2025 by engineers at Aiven to build "write straight to object storage" into Apache Kafka itself. As far as memory goes at the time of writing, it and its companion sub-proposals are still moving through the community and are not in any released version; this item changes quickly, so trust the KIP page. {#c1}
- **Cost and performance claims.** Every "diskless" design claims large savings in cross-zone traffic and storage, and C++ reimplementations compatible with Kafka, such as Redpanda, claim lower tail latency. These numbers come from the vendors' own benchmarks, with different workloads, replication settings and treatment of object-storage fees; read the conditions first. {#c2}

The versions and dates in this chapter were written from memory in December 2026 and were not checked against release notes one by one; the status of KIPs changes fastest, and all of them are listed in <code>BRIEF.md</code> for checking. {.take}

## Wrapping Up: Three Questions to Ask When Kafka Misbehaves {#ch11}

::: strings
toc: Three questions to ask
:::

You don't need to memorize every setting. When messages are slow, missing or duplicated, follow one message's path and ask three questions. {.law}

{.qs}
- **Is a consumer behind, and is the data it wants still in the page cache?** Look first at each group's lag (the partition's end offset minus the committed offset). If lag keeps growing, check whether slow processing is triggering rebalances (chapter 7); if lag is large, the consumer is probably reading cold data, and its disk reads and cache pollution slow down everyone else on the same broker (chapter 4). {#q1}
- **Who acknowledged the message that went "missing"?** Check the producer's <code>acks</code>, the topic's <code>min.insync.replicas</code>, whether unclean election was on, and whether the ISR shrank to 1 at the time (chapter 6); then check whether the consumer commits before processing, in which case the message was skipped rather than lost (chapter 7). {#q2}
- **Which side do the duplicates or reordering come from?** On the producer side: is idempotence on, and are in-flight requests above 5 (chapter 8)? Did the topic gain partitions so that keys moved (chapter 3)? On the consumer side: rereading from an old commit after a rebalance or a crash, and duplicates from this side can only be removed downstream by key. {#q3}

In one sentence: Kafka stores a stream of messages as an append-only log, and it **trades partitions for parallelism, batching and sequential writes for throughput, the page cache and sendfile for reads, the ISR and high watermark for durability, and sequence numbers and transactions for "no duplicates"**; nearly every production surprise can be found in one of the boxes along that path. {#sum .sum}

Further reading: [[how-the-os-talks-to-hardware]] (the page cache and system calls), [[distributed-systems]] (replicas and quorums), [[how-postgresql-runs-a-query]] (another kind of log: the WAL), [[how-redis-answers-in-microseconds]] (another kind of persistence: snapshots and the AOF), [[how-nginx-handles-ten-thousand-connections]] (another system that uses sendfile). {#links}

::: footer
**Sources.** Mechanisms and defaults written from memory of Apache Kafka 4.x (4.0, released March 2025, supports KRaft only): the official documentation's Design and Implementation chapters, the configuration reference, and these KIPs: KIP-98 (idempotence and transactions), KIP-101 (leader epoch), KIP-345 (static membership), KIP-405 (tiered storage), KIP-429 (cooperative rebalancing), KIP-480 and KIP-794 (sticky partitioners), KIP-500 and KIP-595 (KRaft), KIP-679 (producer defaults acks=all and idempotence), KIP-848 (new group protocol), KIP-932 (share groups), KIP-1030 (linger.ms default), KIP-1150 (diskless topics, a proposal). Source classes: <code>UnifiedLog</code>, <code>LogSegment</code>, <code>OffsetIndex</code>, <code>TimeIndex</code>, <code>DefaultRecordBatch</code>, <code>DefaultRecord</code>, <code>RecordAccumulator</code>, <code>Sender</code>, <code>Utils.murmur2</code>, <code>LogCleaner</code>. Papers and posts: Kreps, Narkhede and Rao, "Kafka: a Distributed Messaging System for Log Processing", NetDB 2011; Kreps, "The Log", 2013; Kreps's 2014 benchmark post; Kingsbury, Jepsen: Kafka, 2013. Item-by-item sources, and which items were checked and which are from memory, are in this page's <code>BRIEF.md</code>.

**Models.** The six labs are implemented without dependencies in <code>models.js</code>, and <code>tests/models.cjs</code> derives and pins every number in the text from the models. What can be checked independently was checked: the CRC32C standard check value, the varint encode/decode round trip, and murmur2 against Kafka's unit-test vectors. The bytes were not compared one by one with a real broker's <code>kafka-dump-log</code> output. This essay was written by Claude (an AI). On 2026-12-10 a second AI reviewer read and revised it from memory, with no source opened; checking it against the official documentation and the source code is still to be done.
:::
