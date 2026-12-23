---
lang: en
title: What a Database Transaction Actually Guarantees · A Hands-On Essay
desc: Two people transfer money at the same moment, the power fails halfway through, and the books still balance: why? And each time you lower the isolation level, which kind of error gets in? This essay is not about one database but about the theory every database has to meet: what each letter of ACID promises; dirty reads, non-repeatable reads, phantoms, lost updates and write skew; serializability and the conflict graph; two-phase locking and deadlock; multiversioning, snapshot isolation and serializable snapshot isolation; write-ahead logging and ARIES-style crash recovery; why durability rests on fsync and a disk that does not lie; why two-phase commit across machines can block; and how to choose an isolation level for your own code. Six hands-on models (a two-transaction engine, a conflict graph, a version chain, an on-call rota, a crash-and-recover log and a two-phase commit) compute every number in the text.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.none: none
u.step: after step {v}
u.nocrash: no crash
u.runs: {bad} of {runs} go wrong
u.pts: {bad} / {n}
u.t: time {v}
u.sep: , 
:::

# What a Database Transaction Actually Guarantees {#hero}

::: strings
kicker: Computing · Systems · A hands-on essay
:::

Two people transfer money at the same moment and the power fails halfway: why do the books still balance?<br>And each time the "isolation level" drops a notch, which kind of error gets in? {.sub}

Bank ledgers, shop inventories, hospital rotas, the budgeting app on your phone: underneath each of them a database keeps a few promises on your behalf. A transfer never takes money from one account without adding it to the other. Two customers racing for the last item in stock do not both get it. Once the screen says "saved", pulling the plug does not undo it. These promises have a single name, the **transaction**. This essay follows one question: **what exactly does a transaction guarantee, what does it not, and how does a database keep its word?** The eleven chapters cover the four letters of ACID, the five named concurrency errors, the definition of serializability, two-phase locking, multiversioning and snapshots, write-ahead logging and recovery, what durability depends on, two-phase commit across machines, costs and limits, the frontier, and how to choose an isolation level for your own code. {.lead}

**This essay was written by an AI, from the author's own knowledge under an "output first" brief, without rereading each original paper; where the author was unsure, the text is cautious or silent.** The six models are toys that run on the page: a two-transaction engine, a conflict graph, a version chain, an on-call rota, a logged execution and a two-phase commit. None of them is any real database's source code, but every number in each chapter is enumerated or computed by them and pinned by tests. It helps to know already that two threads doing "read, add one, write back" can lose an update ([[how-cores-share-memory#ch5|two threads each add a million]]), and which layers a write passes through on its way to disk ([[how-the-os-talks-to-hardware#ch10|every layer a read() passes through]]). The subject here is the theory every engine must meet, not any one implementation: for PostgreSQL see [[how-postgresql-runs-a-query]], and for SQLite see this site's companion essay "How SQLite Fits a Whole Database in One File". The general theory of locks and deadlock, file-system journals, and how several machines reach consensus each belong to other essays in this series. {.note}

## A World Without Transactions: What Each Letter of ACID Promises {#ch1}

::: strings
toc: The four letters of ACID
:::

A transaction bundles several operations into one unit: either all of them take effect or it is as if none happened; run concurrently, transactions look as if they ran one after another; once a commit is confirmed, a power cut does not lose it. {.law}

Start with a world without transactions. Alice sends Bob 100 dollars, and the program takes two steps: subtract 100 from Alice's balance, add 100 to Bob's. The first write lands, the second has not yet, and the machine loses power. After the restart, 100 dollars have vanished. Now a different accident: a warehouse has one unit of some product left and two customers order it almost simultaneously. Both requests first read "stock: 1", both decide that is enough, both set the stock to 0, and both tell their customer "order placed". Two units sold, one in the warehouse.

These are different kinds of failure. The first is a half-finished state left by a **crash**; the second is an interleaving caused by **concurrency**. Databases hand both problems to the same abstraction:

::: html ch1-code
code.aria: A transfer written as one transaction
code: "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE name = 'Alice';\nUPDATE accounts SET balance = balance + 100 WHERE name = 'Bob';\nCOMMIT;   -- or ROLLBACK;"
:::

Every read and write between <code>BEGIN</code> and <code>COMMIT</code> forms one **transaction**. In 1983 Härder and Reuter, in a paper about recovery, abbreviated the properties of transactions as the four letters **ACID** (Jim Gray's 1981 "The Transaction Concept" had already laid out most of them). The four letters are usually said in one breath, but they cover quite different things, and different parts of the system provide them.

::: diagram dg-acid keys=dg.acid
cap: Figure 1. What each letter of ACID promises and what mainly delivers it. C is the odd one out: most of it is the application's own rules. Schematic, not to scale.
aria: Diagram: four rows for A atomicity, C consistency, I isolation and D durability, each with what it promises and how it is achieved
a: Atomicity: all or none
ah: from undo information in the log
aw: database
c: Consistency: rules hold
ch: constraints, plus your own code
cw: app + DB
i: Isolation: one at a time
ih: locks, snapshots or conflict checks
iw: DB, by level
d: Durability: it stays
dh: write-ahead log, flushes, an honest disk
dw: DB + hardware
:::

- **A, atomicity**: a transaction's changes either all take effect or are all undone. It does not mean "cannot be interrupted" (that is isolation's job); it means "can be abandoned cleanly". When a transfer fails halfway, the database can undo the half already done, using the old values it recorded in its log (chapter 6). {#a1}
- **C, consistency**: if the data satisfies your rules before the transaction, it still does afterwards. Only a small part of those rules is visible to the database: unique primary keys, foreign keys that point somewhere, <code>CHECK (balance &gt;= 0)</code>. Rules such as "the total is unchanged by a transfer" or "at least one doctor stays on call" are unknown to the database; only your code knows them. So C is a joint effort of the application and the database, and some people argue it should not stand in the same row as the other three letters at all. {#c1}
- **I, isolation**: many transactions run at once, and each behaves as if it had the database to itself. The strongest form is called **serializability**: the result equals running them one after another in some order (chapter 3). But almost every database offers several weaker "isolation levels", and the default is often not the strongest. Half of this essay is about that. {#i1}
- **D, durability**: once the database says "committed", the result survives power cuts, crashes and restarts. It depends on the log reaching the disk first (chapter 6), and on the operating system and the disk telling the truth when they say "written" (chapter 7). {#d1}

Back to the two accidents. The half-finished transfer is what atomicity and durability exist to prevent; two customers taking the last item is what isolation exists to prevent. If the rule "stock may not go below 0" is written as a constraint, the database guards it for you; if it lives only in an <code>if</code> in your code, then isolation has to make sure that the number this <code>if</code> looked at was not changed by someone else between the check and the write.

This chapter's model is only a definition. Each of the following chapters takes one letter apart: how it is implemented in a machine, and where it is quietly discounted. Across several machines, atomicity needs an extra protocol (chapter 8). {.take}

## Concurrency Errors Have Names {#ch2}

::: strings
toc: Five concurrency anomalies
:::

The errors two interleaved transactions can make fall into a few named "anomalies"; each isolation level is a promise to block some of them. {.law}

Two transactions can interleave in more ways than you would guess. If each has three steps and nobody waits for a lock, the two sequences can be merged, each keeping its own order, in {=a.lostInter} ways; with four steps each, {=a.skewInter}. A test suite meets only a handful of them, which is why concurrency bugs are hard to reproduce. Database theory first classifies and names the errors, then states which classes each isolation level blocks. Here are the five most often discussed, each with a minimal two-transaction example:

- **Dirty read**: T1 changes x from 10 to 50 but has not committed; T2 reads 50 and acts on it. Then T1 rolls back. The value 50 never "existed", but T2 has already made a decision based on it. {#an1}
- **Non-repeatable read**: T1 reads x as 10; T2 sets x to 20 and commits; T1, still in the same transaction, reads x again and gets 20. Two reads of the same row in one transaction, two answers. {#an2}
- **Phantom**: T1 counts "how many people are in department A" and gets 2; T2 inserts a new employee in department A and commits; T1 counts again and gets 3. No row was modified; the **set** matching the condition changed, and a "phantom" appeared. {#an3}
- **Lost update**: T1 and T2 both read x as 10, both add one in a local variable, both write back 11. Two increments, one survives. It is the same problem as two threads running <code>x++</code> at once ([[how-cores-share-memory#ch5|the lost update]]), except that here each step is separated by a network and a disk, so the window is much wider. {#an4}
- **Write skew**: a hospital requires at least one doctor on call. Alice and Bob are both on call and both want the night off. Each of their transactions counts "how many are on call", gets 2, and sets **itself** off call. The two transactions write different rows, neither overwrites the other, yet together they leave nobody on call. {#an5}

The last one is the most important to remember. The first four can all be caught at a point where two transactions touched the same row. Write skew touches different rows: each transaction read something the other was about to change, decided based on what it read, and by the time it wrote, that fact was no longer true. It has many variants. Two people book the same meeting room for the same slot; each first checks "is there a booking for this slot?", each finds none, each inserts a booking. They checked a condition and inserted two new rows. The bench below calls this "double booking"; it is write skew combined with a phantom.

::: lab ch2-model
model.title: The two-transaction bench: six scenarios, six isolation levels
model.how: Pick a scenario and an isolation level, then press "T1 step" and "T2 step" to build an interleaving yourself; a greyed-out button means that transaction is waiting for a lock. "Next interleaving" replays, in turn, every execution the engine allows at this level. The bottom-right tile is the exhaustive result for this cell: how many of all possible executions go wrong.
ctl.sc: Scenario
sc.dirty: dirty read
sc.nrr: non-repeatable read
sc.phantom: phantom
sc.lost: lost update
sc.skew: write skew
sc.booking: double booking
ctl.lv: Isolation level
lv.ru: Read uncommitted
lv.rc: Read committed
lv.rr: Repeatable read (locks)
lv.si: Snapshot isolation
lv.ser: Serializable (2PL)
lv.ssi: Serializable (SSI)
btn.t1: T1 step
btn.t2: T2 step
btn.next: Next interleaving
btn.reset: Reset
tbl.aria: The steps the two transactions have executed
col.n: Step
col.t1: T1
col.t2: T2
pg.dirty: T1: set x to 50, then roll back. T2: read x, commit. Initially x = 10.
pg.nrr: T1: read x, read x again, commit. T2: set x to 20, commit. Initially x = 10.
pg.phantom: T1: count the rows whose value is A, count again, commit. T2: insert a row A, commit. Initially two rows A.
pg.lost: T1 and T2 each: read x, write back x + 1, commit. Initially x = 10.
pg.skew: T1 (Alice) and T2 (Bob) each: read x and y (who is on call); if x + y ≥ 2, set their own to 0; commit. Initially x = y = 1.
pg.booking: T1 and T2 each: count the bookings for this slot; if 0, insert their own booking (b1 or b2); commit. Initially no bookings.
op.r: read {k} = {v}
op.w: write {k} = {v}
op.count: count rows A = {v}
op.c: commit
op.a: roll back
op.wait: wait for lock: {k}
op.deadlock: deadlock, chosen as victim and rolled back
op.fcw: commit fails: another transaction already committed the same row (first committer wins), rolled back
op.ssi: commit fails: dangerous read-write dependencies (SSI), rolled back
op.edge: records read-write antidependency T{a} → T{b}
read.state: Final committed values
read.fate: Outcome
read.verdict: This run
read.count: All executions in this cell
fate.c: committed
fate.a: rolled back
fate.run: unfinished
v.ok: correct
v.bad: {name}
v.run: running
why.dirty: T2 read and committed a value T1 never committed and has rolled back.
why.nrr: T1 read x twice and got two different values.
why.phantom: T1 counted the same condition twice and got different numbers of rows.
why.lost: both transactions committed an increment, yet x went up by only 1.
why.skew: both doctors went off call and nobody is left.
why.booking: the same slot now has two bookings.
say.idle: Not started. Press the two buttons to build an order, or press "Next interleaving".
say.run: Running. Once T1 and T2 have both finished, the verdict appears here.
say.okDone: Correct this time: the final values and every value each transaction read are exactly those of some one-after-the-other serial execution.
say.bad: Wrong this time: {why} No serial order produces this result.
:::

Start with "lost update" under "read committed" and press "Next interleaving" a few times. Read committed promises only that what you read was committed by somebody; it says nothing about whether others may change it after you read it. Of {=a.rcLostRuns} possible executions, {=a.rcLostBad} lose an increment. Then switch to "dirty read" under "read uncommitted": of {=a.ruDirtyRuns} executions, {=a.ruDirtyBad} let T2 read a value that was never committed.

Pair the six scenarios with the six levels and you get {=a.cells} cells. In each cell the bench's engine enumerates every possible execution (including waits for locks and deadlock rollbacks), and {=a.allowed} cells go wrong at least once. The full table is figure 10 in chapter 9. It is the same table as in Berenson and colleagues' 1995 paper "A Critique of ANSI SQL Isolation Levels": read uncommitted blocks nothing, read committed blocks only dirty reads, lock-based repeatable read blocks everything except phantoms, snapshot isolation blocks everything except write skew, and both serializable levels block everything.

The bench's engine is only one way to implement these levels: read uncommitted, read committed, repeatable read and serializable (2PL) use locks, while snapshot isolation and SSI use versions. Real databases differ, and the same level name can behave differently from one product to another (chapter 9). "Blocks" in the table means that every enumerated execution in that cell came out right; the price is that some executions wait for locks and some are rolled back, which is the subject of chapters 4 and 5. {.take}

## The Correct Definition: Serializability and the Conflict Graph {#ch3}

::: strings
toc: Serializability and the conflict graph
:::

A concurrent execution of transactions is correct exactly when its result equals running those transactions one after another in some order; to check, draw the conflict graph and look for a cycle. {.law}

The five anomalies in chapter 2 are a list of diseases, and the list can never be complete: add one more transaction or one more row and new ways of going wrong appear. Theory needs a positive definition, not a blacklist. That definition is **serializability**: however the transactions actually interleave, the effect must equal some serial order. "Some" order, not a particular one: Alice's transfer may come before Bob's or after it, as long as we never see the effect of two half-done transfers.

How do you tell whether an interleaved schedule is serializable? Textbooks mostly use a slightly stronger version that is easy to check, called **conflict serializability**. Two operations **conflict** when they belong to different transactions, touch the same data item, and at least one of them writes. The order of conflicting operations affects the result; the order of non-conflicting ones (two reads, or operations on different rows) does not, and they can be swapped freely. So if a schedule can be turned into a serial one by swapping adjacent non-conflicting operations, the two are equivalent.

There is an elegant way to check this. Draw a node for each transaction. Whenever an operation of Ti conflicts with an operation of Tj and comes first, draw an edge Ti → Tj, meaning "in any equivalent serial order, Ti must come before Tj". This is the **conflict graph** (also called the precedence graph). **If the graph has no cycle, the schedule is conflict serializable**, and a topological sort of the graph gives an equivalent serial order. If it has a cycle, then going round the cycle each transaction must precede the next until you arrive back where you started, which is impossible. Finding cycles and sorting topologically are standard [[graph-algorithms|graph algorithms]].

::: diagram dg-cgraph keys=dg.cgraph
cap: Figure 2. The conflict graph of the bench's "three-way cycle" schedule: T1 reads x before T2 writes it, T2 reads y before T3 writes it, T3 reads z before T1 writes it. The letter on each edge is the item in conflict. The three edges close a loop, and no serial order can satisfy all of them.
aria: Diagram: three circles T1, T2 and T3; red arrows from T1 to T2 labelled x, from T2 to T3 labelled y, and from T3 to T1 labelled z, forming a cycle
cyc: cycle: T1 → T2 → T3 → T1, not serializable
:::

::: lab ch3-model
model.title: The conflict graph: can this schedule be made serial?
model.how: Pick a schedule. Click an operation to select it, then use "Move left" and "Move right" to swap it with a neighbouring operation of another transaction (a transaction's own steps keep their order). Each edge in the graph is a pair of conflicting operations; red marks a cycle. Two of the tiles come from different places, one from the graph and one from brute force over every serial order, and they should always agree.
ctl.pre: Schedule
pre.ok: acyclic
pre.lost: lost update
pre.three: three-way cycle
pre.blind: blind writes
ops.aria: The operations of the schedule, in time order
btn.left: ← Move left
btn.right: Move right →
cv.aria: Conflict graph: one circle per transaction, conflicts as directed arrows, cycles in red
read.edges: Conflict edges
read.cycle: Cycle
read.order: Equivalent serial order
read.brute: Brute-force check
brute: {k} of {n} serial orders equivalent
say.dag: No cycle. Run the transactions one after another in the topological order {order}, and every conflicting pair comes in the same order as in this schedule, so it is conflict serializable.
say.cycle: Cycle {cyc}: going round it, each transaction must come before the next and you end up back at the start. None of the {n} serial orders checked by brute force is equivalent.
:::

Pick "lost update": r1(x) r2(x) w1(x) w2(x). Since r1(x) comes before w2(x), T1 → T2; since r2(x) comes before w1(x), T2 → T1. Two edges in opposite directions: the shortest possible cycle, which is what chapter 2's lost update looks like on the graph. Now select r2(x) and move it right past w1(x). The T2 → T1 edge disappears, the graph becomes acyclic, and the schedule is equivalent to T1 followed by T2.

The "blind writes" schedule deserves a second look: r1(x) w2(x) w1(x) w3(x). The graph has a cycle between T1 and T2, so it is not conflict serializable. But the last write to x is T3's, and the value T2 wrote was never read by anyone, so the result is in fact the same as running T1, T2, T3 serially. This broader notion is called **view serializability**. Deciding it is NP-complete, so in practice databases use conflict serializability, accepting that they will reject some schedules that were actually harmless.

The conflict graph is an after-the-fact tool: give it a history that has already happened and it says whether that history was correct. A running database cannot wait until everything is done to draw the graph; it needs rules that make sure a cycle never forms in the first place. The next two chapters describe two such rules, one based on locks and one on versions. One more point: the "data items" here are single rows. A conditional query ("every employee in department A") concerns a set, and handling phantoms requires treating the condition itself as something that can conflict, which chapter 4 will use. {.take}

## Doing It with Locks: Two-Phase Locking and Deadlock {#ch4}

::: strings
toc: Two-phase locking and deadlock
:::

If every transaction first only acquires locks and then only releases them, no cycle can appear in the conflict graph; to keep others from reading uncommitted data, real systems hold write locks until commit. The price is waiting and deadlock. {.law}

The most direct approach is locking. Before reading a row, take a **shared lock** (many readers can hold it at once); before writing, take an **exclusive lock** (compatible with no other lock). Locking alone is not enough, though: if T1 releases its lock on x the moment it has read x, T2 can slip in before T1 writes x, and the lost update happens anyway. The rule that Eswaran, Gray, Lorie and Traiger published in 1976 is **two-phase locking (2PL)**: each transaction has two phases; in the first it only acquires locks and never releases one, in the second it only releases and never acquires. The moment it holds the most locks is called its **lock point**.

Why is that enough? If the conflict graph has an edge Ti → Tj, Ti held some lock first and released it before Tj could acquire it, so Ti's lock point must come before Tj's. Every edge points from an earlier lock point to a later one; following edges, time only moves forward and can never return to the start. So the graph has no cycle, and ordering the transactions by their lock points gives an equivalent serial order.

::: diagram dg-twopl keys=dg.twopl
cap: Figure 3. How many locks one transaction holds over time. Basic two-phase locking acquires locks one by one, passes its lock point, then releases them one by one; strict two-phase locking keeps its write locks (usually all its locks) until the moment of commit and releases them together. Schematic, not to scale.
aria: Diagram: time on the horizontal axis, locks held on the vertical; a dashed blue line steps up then steps down; a solid gold line steps up, stays level until commit, then drops to zero; a red vertical line marks the lock point
y: locks held
x: time
point: lock point
grow: growing
shrink: shrinking
commit: commit
lstrict: strict two-phase locking
lbasic: basic two-phase locking
:::

Basic two-phase locking still has a gap. If T1 releases its write lock on x during its shrinking phase, T2 reads x, and then T1 rolls back, T2 has read dirty data and must roll back too, possibly triggering a chain of further rollbacks (cascading aborts). So nearly every real system uses **strict two-phase locking**: write locks are held until the transaction ends. The "Serializable (2PL)" level in the chapter 2 bench is implemented that way.

Go back to the bench and pick "write skew" with "Serializable (2PL)". Alice and Bob each read x and y and each hold two shared locks. Alice wants to set x to 0, which needs an exclusive lock on x, but Bob holds a shared lock on x, so Alice waits for Bob; Bob wants to change y and waits for Alice. Each waits for the other, and neither can proceed. This is a **deadlock**. The lock manager notices that the waiting relation has become a cycle (Alice waits for Bob, Bob waits for Alice) and has no choice but to pick a victim and roll it back so the other can continue. Of the {=l.rrSkewRuns} possible executions in this cell, {=l.rrSkewAborts} end in a deadlock rollback; in the rest, either one of them waits for the other to commit and then reads the new value, or the two happen to run one after the other. None goes wrong, but the application must be ready for "the database rolled back your transaction; try again".

The four necessary conditions for deadlock and why acquiring locks in a fixed order prevents it are general concurrency questions, covered in [[why-concurrent-programs-break#ch4|Why Concurrent Programs Break, chapter 4]]. Databases commonly look for cycles in the "waits-for" graph periodically, or put a timeout on lock waits; either way, the resolution is to roll some transaction back.

Now phantoms. The "Repeatable read (locks)" level also holds read locks until commit, so it blocks non-repeatable reads and lost updates; but it locks only rows that exist. Pick "phantom": T1 counts two rows A and locks those two rows; T2 inserts a third row, which did not exist before, so there was no lock to stop it. "Double booking" is worse: when the two people count, there are no bookings at all, nothing gets locked, and {=l.rrBookBad} of {=l.rrBookRuns} executions end with two bookings. To block phantoms, locks must cover the **condition** and not only rows: T1 locks the predicate "rows whose value is A", and any write that would move a row into or out of that set conflicts with it. This is a **predicate lock**, introduced in the same 1976 paper. Real systems usually approximate it with range locks on an index (locking a range of keys and the gaps between them). The bench's "Serializable (2PL)" level has predicate locks, which is why phantoms and double bookings disappear there.

Two-phase locking is correct and easy to reason about, but readers wait for writers and writers wait for readers, and one long report query can hold up the writes to a whole table. On hot rows, waits and deadlock rollbacks grow with the number of concurrent transactions: in the "lost update" cell, {=l.serLostAborts} of {=l.serLostRuns} executions end in a deadlock rollback, because both transactions take a shared lock first and then try to upgrade it to an exclusive one. The next chapter takes another road: readers that never wait at all. {.take}

## Readers That Never Wait: Multiversioning, Snapshot Isolation and Write Skew {#ch5}

::: strings
toc: Versions, snapshots and SSI
:::

Multiversion concurrency control lets each transaction read a snapshot taken when it started, so reads do not wait for writes nor writes for reads; snapshot isolation blocks dirty reads, non-repeatable reads and lost updates, but not write skew, and needs a layer of dependency tracking on top to become serializable. {.law}

If a write does not overwrite the old value but appends a new, timestamped version, a reader can keep seeing the data as of the moment it started, without waiting for anyone. This is **multiversion concurrency control (MVCC)**, an idea dating from the late 1970s; today almost every mainstream relational database uses it in some form. Each transaction gets a **snapshot** when it starts: versions committed before it started are visible, versions committed later or not yet committed are not. As with commits in Git, old versions are never modified; new ones simply point to a later state ([[how-git-stores-history#ch4|the immutable commit history]]).

::: diagram dg-versions keys=dg.versions
cap: Figure 4. A version chain for row x. Each version records the time it was committed. A reader whose snapshot was taken at time 2 keeps seeing 120; a new reader sees the latest, 140. Only a version that is older than every snapshot still in use, and already superseded, can be reclaimed. Schematic.
aria: Diagram: five boxes from left to right are versions of x equal to 100, 110, 120, 130 and 140, labelled with commit times 0 to 4; a gold arrow points at the version from time 2, labelled old snapshot; a green arrow points at the latest version; a red bracket under the two oldest versions is labelled reclaimable
old: snapshot at time 2 reads here
new: new readers
gc: no one can see these: reclaimable
rule: visible: newest version ≤ snapshot time
:::

::: lab ch5-model
model.title: The version chain: a reader that never closes
model.how: x is changed once per tick, and each change leaves a new version. Drag "Now" forward, and drag "Reader's snapshot" to choose when one reader started; untick the box when that reader has finished.
ctl.now: Now
ctl.snap: Reader's snapshot
ctl.open: Reader still open
cv.aria: The versions of row x in commit order, marking the version the reader sees, the latest version and reclaimable old versions
leg.sees: version the reader sees
leg.latest: latest version
leg.free: reclaimable
read.sees: x as the reader sees it
read.latest: Latest x
read.kept: Versions that must stay
read.free: Versions that can go
say.open: The reader took its snapshot at time {s}, so it keeps seeing x = {v}, though the latest is already {now}. For its sake, {kept} versions from that one onward must stay; only {free} older ones can be reclaimed.
say.closed: The reader has finished, and nobody needs the old pictures: apart from the latest, all {free} other versions can be reclaimed.
:::

The default setting: now is time 12, and a reader started at time 3 and has not finished. It sees x as {=s.vcSees}, while the latest value is already {=s.vcLatest}; for its sake {=s.vcKept} versions cannot be reclaimed, and only {=s.vcFree} older ones can. That is the cost of multiversioning: one long transaction that someone forgot to close makes old versions pile up, taking space and slowing scans. PostgreSQL keeps old versions in the table itself and cleans them up with VACUUM, and one extreme consequence is transaction ID wraparound ([[how-postgresql-runs-a-query#ch5|VACUUM and XID wraparound]]); its exact visibility rules are in [[how-postgresql-runs-a-query#ch4|PostgreSQL's MVCC snapshots]]. Other engines keep old versions in a separate undo area, which moves the problem somewhere else but does not remove it.

On top of multiversioning, the most common isolation level is **snapshot isolation (SI)**, first formally defined in the 1995 critique by Berenson and colleagues. Each transaction reads from its own snapshot; at commit, if some row it wrote was changed and committed by another transaction after it started, it fails and rolls back. This rule is called **first committer wins**. Back on the chapter 2 bench, choose "Snapshot isolation": dirty reads, non-repeatable reads and phantoms disappear, because the snapshot does not change; lost updates disappear too, since in {=s.siLostAborts} of {=s.siLostRuns} executions the later committer is stopped by first-committer-wins and rolled back. But in the "write skew" cell, {=s.siSkewBad} of {=s.siSkewRuns} executions go wrong; only the two in which Alice and Bob run strictly one after the other are safe. The reason is simple: first-committer-wins checks only whether two transactions wrote the same row, and Alice writes x while Bob writes y, so the rule cannot see the conflict.

::: lab ch5-oncall keys=ch5w
model.title: Doctors on call: two requests for the same night off
model.how: Alice and Bob are both on call, and the rule is that at least one must stay. Both run the same transaction: count who is on call (x says whether Alice is, y whether Bob is), and only if there are at least two, set themselves off call. Drag "Bob starts later by" (Alice's transaction has four steps, so with a delay of 3 she has just committed), switch the method, and see how many are left on call. The engine is the one from the chapter 2 bench.
ctl.lv: Method
lv.si: Snapshot isolation
lv.sifu: Snapshot + lock on read
lv.ssi: SSI
lv.ser: Two-phase locking
ctl.off: Bob starts later by
cv.aria: Two swim lanes show each step of Alice and Bob in execution order; lock waits, rollbacks and read-write antidependencies are coloured
cv.r: r {k}={v}
cv.w: w {k}={v}
cv.c: commit
cv.a: abort
cv.wait: wait
read.a: Alice
read.b: Bob
read.on: On call at the end
read.edges: Read-write antidependencies
fate.off: off call
fate.stay: stays on call
fate.a: rolled back, must retry
fate.run: unfinished
say.serial: When Bob starts, Alice has already committed; in his snapshot she is off call, so he stays. That is a serial execution, and nothing goes wrong.
say.skew: Both snapshots say "two on call", so each sets themself off call. They wrote different rows, first-committer-wins sees no conflict, and both commit: nobody is on call. That is write skew.
say.blocked: Reading locked the rows, so the later one has to wait, and when the wait ends it sees the value the first one committed, and stays (under two-phase locking it is sometimes a deadlock and one is rolled back). The price is waiting.
say.ssi: SSI recorded two read-write antidependencies in opposite directions and rolled one transaction back (in this simplified model, the one that reaches commit first and finds itself in a dangerous structure). When the application retries it, it reads the new value and stays on call.
say.safe: The outcome is correct: at least one doctor is on call.
:::

There are three families of fixes. The first makes the conflict visible: lock the rows you depend on at the moment you read them (<code>SELECT … FOR UPDATE</code> in SQL). The later transaction then either waits until the first has committed and sees the new value, or, in some engines, gets a conflict error straight away and must retry; either way the two doctors cannot both leave. This only works when what you depend on is a set of rows that already exist. In "double booking" the check is on an empty set, so there is no row to lock; you must create a row that stands for "this slot" and lock that, which is called **materializing the conflict**. The second family is constraints: a unique constraint makes the second booking's insert fail. The third is to use a level that really is serializable.

**Serializable snapshot isolation (SSI)**, proposed by Cahill, Röhm and Fekete in 2008, is that third road. It keeps snapshot reads, so readers never wait, and closes the write-skew hole. It rests on a result Fekete and colleagues proved in 2005: under snapshot isolation, the cycle in the dependency graph of any non-serializable execution must contain **two consecutive read-write antidependency edges** between concurrent transactions. A read-write antidependency T1 → T2 means: T1 read some data, T2 wrote a new version of it, and T1's snapshot cannot see that version, so in any equivalent serial order T1 must come before T2. Write skew is exactly two such edges: Alice read y, which Bob changes, and Bob read x, which Alice changes.

::: diagram dg-dangerous keys=dg.dangerous
cap: Figure 5. The "dangerous structure" SSI looks for: a transaction (T2 in the middle) with one incoming and one outgoing read-write antidependency, both ends concurrent with it. Write skew is the special case where T1 and T3 are the same transaction. SSI rolls one back as soon as it sees this structure, even if the cycle never actually closes, so it rejects some executions that were harmless.
aria: Diagram: three circles T1, T2 and T3 in a row, with red arrows labelled rw from T1 to T2 and from T2 to T3; T2 is labelled the dangerous pivot; a grey dashed arrow loops from T3 back to T1
in: read what T2 writes
pivot: pivot: one in, one out
out: wrote what T2 read
note: dashed: any dependency closing the cycle
skew: write skew: T1 and T3 are the same
:::

An SSI implementation does not draw the full dependency graph (that would be too expensive); it keeps two flags per transaction: "is there a read-write antidependency into me?" and "is there one out of me?". A read leaves a marker that blocks nobody; a write checks who read the old version of that row. If both flags are set when a transaction tries to commit, it is rolled back. In the on-call lab, choose "SSI" and set Bob's start anywhere from 0 to 2: one of them is always rolled back. In chapter 2's "write skew" cell none of the {=s.siSkewRuns} executions goes wrong, and {=s.ssiSkewAborts} of them pay for that with one rollback. That price is the essence of SSI: it is optimistic, letting everyone run and rolling back when it sees danger, so the application must be able to retry. PostgreSQL has used SSI for its serializable level since version 9.1 (2011).

The SSI on the bench is simplified: it checks only at commit and tracks edges between two transactions only. A real implementation must handle many transactions and long read-only transactions (there is an anomaly in which even a read-only transaction takes part, and it needs special care), and must bound the memory used by read markers; when memory runs short it merges them into coarser ones, which means more false positives and more rollbacks. {.take}

## Write-Ahead Logging and Crash Recovery {#ch6}

::: strings
toc: Write-ahead logging and recovery
:::

Before a data page is changed on disk, the log record describing the change must be on disk; before the client is told "committed", the commit record must be on disk. After a crash, redo all of history from the log, then undo the transactions that never committed. {.law}

Now a different kind of problem: losing power. A database keeps a **buffer pool** in memory, caching data pages from disk, and every read and write happens there first. The simplest design would be "at commit, write every changed page back; never write a page that holds uncommitted changes", but that is slow (one commit means many random writes) and impractical (when the buffer pool is full, some page has to go, even one with uncommitted changes on it). Real systems choose the opposite pair: **steal** (dirty pages with uncommitted changes may be written to disk) and **no-force** (data pages need not be written at commit). That is fast; the price is that at the moment of a power cut the disk may hold changes from uncommitted transactions and may lack changes from committed ones.

The remedy is the **write-ahead log (WAL)**. Every change appends a log record: which transaction, which page, the value before (for undo) and the value after (for redo). Each record has an increasing number called its LSN, and each data page records the LSN of the last record that changed it, its pageLSN. The log is append-only and written sequentially, much more cheaply than random page writes. The whole discipline of WAL is two rules:

::: diagram dg-wal keys=dg.wal
cap: Figure 6. The two rules of write-ahead logging. The top half is memory, holding the data pages in the buffer pool and the log buffer; the bottom half is disk, holding the data file and the log file. Either downward arrow may happen at any time, but in a constrained order. Schematic.
aria: Diagram: in memory, pages A, B and C in the buffer pool on the left and the log buffer on the right; below a dashed line, on disk, the data file on the left and the log file on the right; two lines of text below state the two rules
mem: memory
pool: buffer pool
lbuf: log buffer
disk: disk
data: data file
log: log file
r1: ① a page's log records reach disk before it
r2: ② commit record on disk before "committed"
:::

The first rule makes stealing safe: even if an uncommitted change reaches the disk, the log describing it (with the old value) is already there, so recovery can undo it. The second rule makes no-force safe: even if a committed change has not reached the data file, the log holds its new value, so recovery can redo it.

::: lab ch6-model
model.title: The power-cut bench: pull the plug after any step
model.how: Below is a fixed execution: T1 transfers money (A minus 30, B plus 30) and commits; T3 adds 1 to B and commits; T2 adds 5 to C twice but never commits; the buffer pool writes uncommitted pages to disk early. Drag "Power cut" to see what is left on disk and what recovery makes of it. Then switch off one of the two rules, or make the disk lie.
ctl.cut: Power cut
ctl.wal: Log before page (rule ①)
ctl.force: Log on disk before commit (rule ②)
ctl.lies: Disk lies about flushes
ctl.twice: Lose power again mid-recovery
cv.aria: Left column, the events and where the power was cut; middle, the log records on disk with lost ones in red; bottom, the values of pages A, B and C on disk at the cut, after recovery and as they should be
cv.ev: Events
cv.log: Log on disk
cv.pg: Pages
cv.disk: On disk at the cut
cv.rec: After recovery
cv.exp: should be
cv.lost: lost
cv.cut: power cut
ev.begin: T{t} begins
ev.upd: T{t} changes {p}: {d}
ev.flush: page {p} written to disk
ev.commit: T{t} commits
read.acked: Told "committed"
read.after: After recovery A / B / C
read.exp: Should be A / B / C
read.sweep: Crash points that go wrong
say.ok: Recovery is correct: the values are exactly those of the transactions confirmed as committed. Analysis found the uncommitted {losers}, redo replayed history ({redo} records), and undo removed their changes, writing {clrs} compensation records.
say.lostCommit: Wrong: a change the client was told had committed is gone ({pages}). Durability is broken.
say.keptLoser: Wrong: an uncommitted change is on disk, but the log has no record with which to undo it ({pages}). Atomicity is broken.
say.both: Wrong ({pages}): confirmed changes are lost and uncommitted changes remain.
:::

With both rules on, drag the power cut from 0 to the end: all {=w.points} crash points recover correctly. That is what WAL promises. Now turn rule ① off. Only one crash point goes wrong ({=w.badNoWal} of {=w.points}): the moment after "page C written to disk" and before T1 commits. C has reached the disk carrying T2's uncommitted +5, while the log record describing it is still in memory; after the crash nobody knows C was ever 50. That only one point fails is exactly why this kind of error is so hard to find in testing. Turn rule ② off instead: every crash point after T1's commit can lose a confirmed transfer, {=w.badNoForce} of {=w.points}.

For the details of recovery, most mainstream designs today follow **ARIES**, published by Mohan and colleagues in 1992. It makes three passes:

::: diagram dg-aries keys=dg.aries
cap: Figure 7. The three passes of ARIES recovery. Analysis reads forward from the latest checkpoint to the end of the log to learn which transactions did not commit and which pages may be dirty; redo reads forward from the oldest relevant record and replays every change, including those of uncommitted transactions; undo reads backward from the end and removes only the uncommitted transactions. Schematic, not to scale.
aria: Diagram: a horizontal log with a purple vertical line for the checkpoint and a red line at the right end for the crash; below it three arrows: purple from the checkpoint rightwards to the end for analysis, gold from further left rightwards for redo, cyan from the end leftwards to the oldest uncommitted record for undo
ckpt: checkpoint
crash: crash
p1: ① analysis: losers, dirty pages
p2: ② redo: replay all of history
p3: ③ undo: losers only, log compensations
note: redo skips a page whose pageLSN ≥ the record's LSN
:::

1. **Analysis**: read the log forward from the most recent **checkpoint** record. A checkpoint is a list the database writes periodically of "which transactions were running and which pages were dirty", so that recovery need not start from the beginning of the log. At the end of this pass we know which transactions have a commit record (winners) and which do not (losers). {#ar1}
2. **Redo**: from the earliest point that may be needed, replay every change in the log, **losers' changes included**. This is called **repeating history**: first bring the database back to exactly the state it was in at the crash, then deal with the losers. If a page's pageLSN is already at least the record's LSN, the change is already on disk and is skipped, so redo gives the same result however many times it runs. {#ar2}
3. **Undo**: working backwards, use the old values in the log to remove each loser's changes. Each undo step appends a **compensation log record (CLR)** saying "this step has been undone; the next to undo is that one". {#ar3}

Compensation records solve the problem of "power fails again in the middle of recovery". Tick "Lose power again mid-recovery". In the second recovery, the compensation records written by the first are redone too, and undo carries on from where the compensation records point. It neither undoes a step twice nor skips one. Whichever undo step the second crash hits, the end result is the same. The bench's tests check this at every crash point and every "crash during recovery" position.

In this model each page holds a single number and a page write is atomic, so it does not show the problem of a page that is only half written (a torn page). Real databases must deal with it. PostgreSQL logs a full image of each page the first time the page is changed after a checkpoint ([[how-postgresql-runs-a-query#ch9|WAL and full-page writes]]). SQLite's default mode takes a different road: it saves the old pages in a rollback journal before changing them in place; see "How SQLite Fits a Whole Database in One File". File-system journals are another application of the same idea, covered by this series' essay "Where a File Really Lives". {.take}

## What "Durable" Really Rests On {#ch7}

::: strings
toc: What durability rests on
:::

Durability is not something a database can give on its own: it needs the operating system to actually hand the data to the disk, and the disk to tell the truth when it says "written". If any layer in between lies, every rule above stops working. {.law}

Both rules in chapter 6 say "on disk", and "on disk" has several layers. When a program calls <code>write()</code>, the data only reaches the operating system's page cache, and <code>write()</code> returns; lose power and that data is gone. To get it to the disk you call <code>fsync()</code> (or a similar system call): the operating system hands the dirty pages to the disk and asks the disk to flush its own volatile cache to the medium, and only then returns (the layers are described in [[how-the-os-talks-to-hardware#ch10|every layer a read() passes through]]).

::: diagram dg-layers keys=dg.layers
cap: Figure 8. Where "it is saved" can be announced. <code>write()</code> returning only means the data reached the kernel. An honest disk confirms a flush after the data has reached the medium (or a cache protected against power loss); a lying disk confirms while the data is still in volatile cache. Schematic.
aria: Diagram: four layers from top to bottom, application, operating-system page cache, the disk's volatile cache and the storage medium; on the right, write returns at the page cache, a lying disk confirms at its cache, an honest disk confirms at the medium
app: database process
cache: OS page cache
dcache: disk's volatile cache
media: flash or platter
w: write() returns here
lie: lying disk: "flushed" here
ok: honest fsync returns here
note: the database sees only the top layer's answer
:::

The trouble lies between the bottom two layers. For good benchmark numbers, a disk first puts writes in its own DRAM cache. That is fine as long as it honestly carries out the "flush your cache" command, and enterprise SSDs with power-loss protection capacitors can even finish writing their cache after the power goes. But some disks, some RAID controllers and some virtualization layers answer "flushed" while the data is still in volatile cache. A study presented at the FAST conference in 2013, which cut power to SSDs over and over, saw data loss or corruption in most of the dozen or so drives it tested. Operating systems have similar traps: on macOS, <code>fsync()</code> does not ask the disk to flush its cache; you need the separate <code>F_FULLFSYNC</code>.

Go back to chapter 6's power-cut bench, turn both rules on, and tick "Disk lies about flushes". The disk in the model does only one bad thing: at power loss, the last log flush it confirmed was never actually written. That alone makes {=w.badLies} of the {=w.points} crash points recover wrongly: some lose confirmed commits, some leave half-done changes that cannot be undone. Every rule a database follows assumes "flushed" is true; once that assumption fails, the rules guarantee nothing.

There is also a cost. One <code>fsync()</code> on a spinning disk waits for the platter to come round and takes milliseconds; on a consumer SSD it is often tens of microseconds to milliseconds. If every commit flushed the log separately, commits per second would be capped by flush latency. Nearly every database uses **group commit**: the log records of dozens of commits that arrive together are gathered, flushed with a single <code>fsync()</code>, and all acknowledged at once. Many databases also offer something like "asynchronous commit": acknowledge success before the log is on disk, so a power cut may lose the last few milliseconds of commits but never leaves the database in a half-done state. That is a priced trade of durability for latency, and as long as you know what you chose, it is not a mistake.

In 2018 a subtler problem came to light: on Linux, after an <code>fsync()</code> reports an error, the failed pages may already have been marked "clean", so an application that retries <code>fsync()</code> gets "success" even though the data is gone. PostgreSQL responded by shutting down on a flush error and recovering from the log. The full story belongs to the file-system essay. {#fsg}

So the complete statement of "durable" is: provided this machine's disk has not failed, does not lie, and the operating system reports errors honestly, committed transactions are not lost. To survive the loss of a whole disk or machine, the log must be copied to other machines and success reported only after enough replicas confirm, which is the territory of replication and consensus ([[distributed-systems|replicas and quorums]]). The model shows only one kind of lie, dropping the last flush; real disks may persist writes out of order or lose earlier ones, with even more varied consequences. {.take}

## Transactions Across Machines: Two-Phase Commit {#ch8}

::: strings
toc: Two-phase commit
:::

To make changes on several machines commit together or not at all, first ask each "can you guarantee to commit?", and order the commit only if all agree; the price is that once a machine has voted yes, it must hold its locks and wait until it learns the outcome. {.law}

Once data is spread across machines, atomicity becomes a new problem. Orders live on one machine and inventory on another, and "place the order and decrement the stock" must take effect on both or on neither. Each machine has its own WAL and can guarantee atomicity locally, but neither knows whether the other succeeded or failed.

The classic answer is **two-phase commit (2PC)**, set down systematically by Jim Gray in his 1978 notes and later standardized in specifications such as X/Open XA. One machine, the **coordinator**, gives the orders; the others are **participants**:

::: diagram dg-tpc keys=dg.tpc
cap: Figure 9. The message sequence of two-phase commit. In phase one the coordinator asks "can you commit?", and each participant writes its changes and a "prepared" record to its own log before voting yes; in phase two the coordinator writes the decision to its own log, then tells everyone. The red span is a participant's "window of doubt" after voting yes and before hearing the decision: during it, the participant cannot decide on its own. Schematic.
aria: Diagram: three vertical lines C, P1 and P2; blue arrows from C to both participants labelled prepare; gold arrows back from the participants to C labelled vote; a purple box at C for writing the log; green arrows from C to the participants labelled decision; red spans on the participant lines mark the window of doubt
prep: ① can you commit?
vote: ② yes (logged)
log: decision logged
dec: ③ commit!
doubt: red: voted yes, outcome unknown
:::

1. **Prepare phase**: the coordinator sends "prepare" to every participant. Each participant writes all the transaction's changes and a "prepared" record to its log, flushes it, and votes yes. Voting yes is a promise: however many times it crashes later, if the coordinator says commit, it will be able to commit. It may also vote no. {#tp1}
2. **Commit phase**: if every vote is yes, the coordinator writes "commit" to its own log and flushes it; that moment is the commit point of the whole distributed transaction. If any vote is no or a participant times out, it decides to roll back. Then it sends the decision to every participant. {#tp2}

::: lab ch8-model
model.title: Two-phase commit: where the coordinator falls
model.how: The coordinator C wants P1 and P2 to commit together. Drag "Coordinator crashes" (the far right means no crash). Tick "P2 votes no"; untick "Participants ask each other" to see the worst case; tick "Coordinator restarts" to see how it finishes.
ctl.crash: Coordinator crashes
ctl.no: P2 votes no
ctl.coop: Participants ask each other
ctl.rec: Coordinator restarts and reads its log
cv.aria: Three vertical lines for coordinator C and participants P1 and P2; arrows are messages in order, a cross marks where the coordinator crashed; each participant's final state is labelled
ev.prepare: C sends "prepare"
ev.vote1: P1 votes
ev.vote2: P2 votes
ev.decide: C logs the decision
ev.tell1: C tells P1
ev.tell2: C tells P2
ev.end: C logs end
st.working: never voted, aborts itself
st.prepared: prepared, waiting, locks held
st.committed: committed
st.aborted: rolled back
read.p1: P1
read.p2: P2
read.out: Overall result
read.locks: Machines stuck holding locks
out.commit: all commit
out.abort: all roll back
out.pending: undecided
say.none: No crash; both {o}.
say.early: The coordinator fell before anyone voted yes. A participant that has not voted hears nothing more and can safely roll back by itself: the coordinator cannot have decided to commit without its vote.
say.blocked: Both participants voted yes and neither knows the outcome: the coordinator may already have decided to commit, or may not have decided yet. Neither can decide alone, so both must hold their locks and wait for it to come back. This is the blocking problem of two-phase commit.
say.settled: One participant already knows the outcome (or voted no itself), so the other can ask it and finish: {o}.
say.recovered: The coordinator restarts and reads its log: {d}, then tells the participants still waiting. Overall: {o}.
at: before "{e}"
dec.commit: the log holds "commit", so it carries that out
dec.none: the log holds no decision, so it presumes abort
:::

Drag the crash point across all {=t.points} positions. If the coordinator falls before both have voted, there is no problem: the one that has not voted rolls back on its own, and the one that has can ask it and learn the same. If the coordinator falls after it has sent every decision, there is no problem either. The trouble is in between: both have voted yes and neither has received the decision, which happens at {=t.block} positions. Now the two participants know exactly the same thing, and neither knows whether the coordinator has written "commit". If one of them rolled back on its own while the coordinator had in fact decided to commit and simply not sent the message yet, one side would commit and the other roll back. So they can only wait, and while they wait the data they have locked is unavailable to everyone. Tick "Coordinator restarts": it reads its log, resends "commit" if it finds it, and rolls back if it finds no decision at all ("presumed abort", safe because nobody can have received a commit).

This is the fundamental weakness of two-phase commit: it **blocks** when the coordinator fails. It guarantees atomicity but stakes availability on a single machine. The remedy is to make the decision itself independent of any one machine: replicate the coordinator's log over a group of machines that agree using a consensus protocol (Gray and Lamport's Paxos Commit of 2006 follows this idea). Today's distributed databases usually make each shard a group replicated by consensus, run two-phase commit between those groups, and keep the coordinator's state in a replicated log as well. How consensus itself works belongs to this series' essay "How Machines That May Fail Give One Answer". Blockchains answer "everyone agrees on one ledger" in another way; see [[how-a-blockchain-agrees#ch4|double spends and confirmations]].

The model has only two participants, lets only the coordinator crash, and never loses or reorders messages. In real systems participants crash too (on restart, a participant that finds its own "prepared" record goes back to waiting for the decision), networks partition, and how long to wait before timing out is a trade-off of its own. Many systems avoid two-phase commit across services altogether and use patterns such as "write a pending message inside the local transaction, then deliver it reliably later", trading atomicity for "it will all happen eventually". {.take}

## Costs and Limits {#ch9}

::: strings
toc: Costs and limits
:::

An isolation level's name does not say clearly what it blocks; the cost of strong isolation depends on the workload; most databases do not default to serializable; and testing has found, more than once, a gap between "claims to be serializable" and "is serializable". {.law}

**Why the SQL standard's four levels are unclear.** ANSI SQL-92 defines four levels with three "phenomena" (dirty read, non-repeatable read, phantom): read uncommitted, read committed, repeatable read and serializable, each forbidding one more phenomenon. The 1995 critique by Berenson, Bernstein, Gray, Melton and the two O'Neils pointed out several problems. First, the text of the three phenomena can be read strictly or loosely, and under the strict reading forbidding them is not enough to guarantee serializability. Second, the standard leaves out the "dirty write" (two uncommitted transactions changing the same row), which every level ought to forbid. Third, snapshot isolation, an implementation in wide use, does not fit into the four levels at all: under the strict reading it shows none of the three listed phenomena, yet it allows write skew, so it is stronger than repeatable read in some respects and weaker in others. Around 2000, Adya and colleagues proposed definitions independent of implementation: draw the history as a dependency graph and define each level by which kinds of cycle it may contain. Most serious writing and testing tools on isolation today use those definitions.

::: diagram dg-matrix keys=dg.matrix
cap: Figure 10. The full result of chapter 2's bench. Each cell covers every enumerated execution at that level for that scenario: a red × means at least one execution went wrong, a green dot means none did. The table is computed by the page's model and agrees with the conclusions of Berenson et al. (1995); real databases' levels of the same name may behave differently.
aria: Table diagram: six rows are isolation levels, six columns are scenario numbers; a red cross means the anomaly can occur and a green dot means it cannot
ru: Read uncommitted
rc: Read committed
rr: Repeatable read (locks)
si: Snapshot isolation
ser: Serializable (2PL)
ssi: Serializable (SSI)
s1: 1 dirty read
s2: 2 non-repeatable read
s3: 3 phantom
s4: 4 lost update
s5: 5 write skew
s6: 6 double booking
key: × can occur   · cannot occur
:::

**One name, different things.** Because the standard is unclear, databases give different things under the same name. What is called "repeatable read" is snapshot isolation in some implementations and in others a mix of snapshot reads with "read the latest value when updating", and whether it blocks lost updates or write skew varies by engine. What is called "serializable" has, in some versions of some databases, actually been snapshot isolation, as Berenson's paper and much later literature point out. Defaults differ too: many mainstream databases default to read committed, some to repeatable read, and only a minority, mostly newer distributed databases, to serializable. When it matters, read the documentation for the version you use, and better still, open two sessions and act out chapter 2's six scenarios by hand.

**The cost of strong isolation depends on the workload.** "Stronger isolation is slower" is a common saying, but it depends on the load. If transactions rarely touch the same data, serializable is hardly slower than snapshot isolation: no conflicts means no waiting, and SSI adds only a little bookkeeping. If many transactions fight over the same row (a global counter, the stock of a best-selling product), every correct level must make them queue. Under two-phase locking that shows up as waits and deadlocks, under SSI as rollbacks and retries, and throughput is set by the conflict itself rather than by the level's name. When a weak level is "faster" under such a load, it is often because it quietly does wrong what should have queued.

**The gap found by testing.** Since the 2010s, Kyle Kingsbury's Jepsen project has tested many databases under injected faults, and the Elle checker published in 2020 can automatically find dependency cycles that violate Adya's definitions in a recorded history. These tests have found histories violating the claimed level in more than one system that claimed serializability or snapshot isolation, mature open-source databases among them; most were fixed after being reported. The lesson is not "some database cannot be trusted"; it is that an isolation level is code that needs verifying, not an adjective.

**The cost of multiversioning.** Snapshot isolation and SSI let readers avoid waiting for writers, but old versions must be stored and cleaned up, and long transactions stall the cleanup (chapter 5). **The cost of two-phase locking** is waiting and deadlock; long transactions hold everyone else up. **The cost of durability** is at least one flush's latency per commit; group commit spreads it out but cannot remove it (chapter 7). **The cost of distributed transactions** is at least two extra network round trips, plus chapter 8's blocking.

This chapter summarizes; it does not measure. Throughput comparisons depend heavily on hardware, workload and implementation; this essay ran no benchmarks and cites no specific figures. {.take}

## Where the Frontier Is (December 2026) {#ch10}

::: strings
toc: The frontier
:::

The frontier question is no longer "can serializability be achieved?" but "can it be achieved cheaply across many machines and data centres?" Each item below is written from the author's memory and was not rechecked item by item. {.law}

### Established {#h.est .sub3}

- <span class="tag h">Established</span> **SSI in a mainstream database**: the method of Cahill et al. (2008) was implemented as PostgreSQL's serializable level in version 9.1 (2011); Ports and Grittner described the engineering at VLDB in 2012, including optimizations for read-only transactions and graceful degradation when memory is limited. {#e1}
- <span class="tag h">Established</span> **External consistency from synchronized clocks**: Google's Spanner, published at OSDI in 2012, assigns timestamps to transactions using clocks with a bounded error (TrueTime) and waits out the uncertainty before committing. The result is "external consistency", stronger than serializability: if T1 commits before T2 starts, T1's timestamp is smaller. The price is waiting a few milliseconds of clock uncertainty on each commit. {#e2}
- <span class="tag h">Established</span> **Snapshot isolation over distributed storage**: Google's Percolator (2010) implemented snapshot isolation on a distributed key-value store using a timestamp service plus two-phase commit, and several later open-source distributed databases adopted the design. {#e3}

### Demonstrated {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **Deterministic databases**: Calvin, by Thomson et al. (2012), first fixes the order of a batch of transactions through a replicated log, after which every replica executes them deterministically in that order. It needs no two-phase commit and replicas cannot diverge; the price is that transactions must declare their read and write sets in advance. Research in this line continues; industrial adoption is limited. {#d1}
- <span class="tag m">Demonstrated</span> **Checking isolation automatically**: checkers like Elle (2020) turn "does this database really meet the level it claims?" into a question that can be answered automatically. Randomized fault injection, deterministic simulation testing (for which FoundationDB is known), and modelling protocols in formal languages such as TLA+ are becoming routine in distributed database development. {#d2}

### Claimed {#h.claim .sub3}

- <span class="tag l">Claimed</span> **"Serializable should be the default" against "read committed is what's practical"**: some distributed SQL databases sell serializable-by-default; others added or emphasized read committed around 2023–2024, arguing that applications migrated from single-node databases depend on it and that retries are expensive in cross-region deployments. Each side has its own benchmarks, and this essay does not judge between them. {#c1f}
- <span class="tag l">Claimed</span> **"Global transactions without trade-offs"**: some new cloud services claim both strong isolation and low latency in multi-region deployments. Until independent tests (Jepsen-style analyses, for example) are published, these remain vendor claims; chapter 8's round trips and chapter 7's flush latency are physical floors that no design gets around. {#c2f}

## How to Judge It Next Time {#ch11}

::: strings
toc: Choosing an isolation level
:::

Next time you write business logic that touches a database, ask five questions first. {.law}

- **Which rule spanning several rows does this logic depend on?** Write it down: "balance may not go negative", "at least one doctor on call", "one booking per slot", "never sell more than the stock". If the rule involves only one row, the database's row-level guarantees mostly suffice; if it involves several rows, or "a row of some kind does not exist", you are in the territory of chapter 2's write skew and double booking. {#q1}
- **Is there a "read, compute in the program, write back"?** That is the classic shape of a lost update (chapter 2). The best fix is not to compute in the program: write a single atomic <code>UPDATE … SET stock = stock - 1 WHERE id = ? AND stock &gt; 0</code> and check how many rows it affected. Next best, lock as you read (<code>SELECT … FOR UPDATE</code>), or add a version column and check on write-back that the version has not changed (optimistic locking). {#q2}
- **Is there a "check a condition, then write some other row based on the result"?** That is write skew. If a constraint can express the rule, use one (unique constraints, check constraints, and in some databases exclusion constraints that prevent overlapping ranges). If not, either materialize the conflict as a row and lock it (chapter 5), or run this transaction at the serializable level. {#q3}
- **In the database you use, what does this level's name actually mean?** Read the documentation for your version, then open two sessions and act out the chapter 2 scenario that matches your logic (chapter 9). Do not assume "repeatable read" is the same thing in two databases. {#q4}
- **Can the work be retried if it fails?** Under serializable, with locks or with SSI, a transaction rolled back by the database is a normal outcome, not a fault: a deadlock rolls one back, SSI rolls one back, first-committer-wins rolls one back. So write a retry loop; keep transactions short, never waiting for user input or calling outside services inside one; and put side effects the database cannot undo, such as sending email or charging a third-party payment, after the commit, and make them safe to repeat. {#q5}

Two more questions about durability: does your commit return only after the log is on disk (is an "asynchronous commit" kind of switch turned on)? Does the disk holding the log have power-loss protection, or might it lie about flushes (chapter 7)? And for atomicity across services, first ask whether you can do without it (chapter 8). {#q6}

In one sentence: a transaction promises **all or nothing, execution as if in a queue, and no loss once committed**. The first rests on old values in the log, the second on locks or snapshots plus conflict detection, the third on writing the log first, really flushing it, and a disk that does not lie. Each notch down in isolation level lets in one named kind of error, and you need to know whether your code can run into it. {#sum .sum}

Further reading: [[how-postgresql-runs-a-query]] (the same theory in a real database: tuple headers, snapshots, VACUUM, WAL), [[how-cores-share-memory]] (the same lost update, at the level of CPU caches and atomic instructions), [[how-redis-answers-in-microseconds#ch7|Redis persistence]] (another append-only log: the AOF and how often it is flushed), [[distributed-systems]] (trading consistency against availability with many replicas), [[what-a-drive-is-made-of]] (what is really inside a disk, and why it might "lie"). {#links}

::: footer
**Sources.** Cited from the author's memory; the originals were not reopened while writing: Härder & Reuter 1983 (naming ACID); Gray 1981, "The Transaction Concept"; Eswaran, Gray, Lorie & Traiger 1976 (two-phase locking and predicate locks); Gray 1978 (two-phase commit); Berenson, Bernstein, Gray, Melton, O'Neil & O'Neil 1995, "A Critique of ANSI SQL Isolation Levels"; Adya's 1999 PhD thesis and Adya, Liskov & O'Neil 2000 (implementation-independent isolation definitions); Fekete et al. 2005, "Making Snapshot Isolation Serializable"; Cahill, Röhm & Fekete 2008 (SSI); Ports & Grittner 2012 (SSI in PostgreSQL); Mohan et al. 1992 (ARIES); Gray & Lamport 2006 (Paxos Commit); Kingsbury & Alvaro 2020 (Elle); Kleppmann, "Designing Data-Intensive Applications", chapter 7 (which shaped how this essay is organized). The checking status of each is in <code>BRIEF.md</code>.

**Models.** All six models are in <code>models.js</code>. The two-transaction engine implements six levels (four with locks, two with versions), and <code>tests/models.cjs</code> enumerates every execution in every cell and checks the anomaly table; the conflict graph is checked against brute force over every serial order; the power-cut model checks the recovered values at every crash point and every "crash during recovery" position. They are toys, not any database's source code. Written by Claude (an AI).
:::
