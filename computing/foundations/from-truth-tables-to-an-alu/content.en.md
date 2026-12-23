---
lang: en
title: How an ALU Works: From a Truth Table to an Arithmetic Unit · a hands-on essay
desc: How does an ALU work? Turn any truth table into logic gates, shrink it with a Karnaugh map, speed up the carry, and build an 8-bit ALU you can test.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.gates: {v} gates
u.delay: {v} gate delays
u.of: {v} / {n}
u.bits: {v} bits
na: —
:::

# How an ALU Works: From a Truth Table to an Arithmetic Unit {#hero}

::: strings
kicker: Computing & AI · Computing from First Principles · Rung 3 of 8
:::

You have three kinds of gate: AND, OR and NOT.<br>If I hand you any table at all, can you always build the circuit that obeys it? {.sub}

Yes, and there is a recipe that takes no cleverness: **for every row of the table whose output is 1, build one AND; then join all the ANDs with an OR.** An arithmetic logic unit (ALU) is a circuit of exactly this kind. Two numbers and a code for the operation go in; a result and a few flags come out; nothing inside it thinks. Building it is easy. Building it small and fast is the hard part. Chapter 1 is arithmetic with only 0 and 1. Chapter 2 is the universal recipe, chapter 3 shrinks the large circuits it produces, and chapter 4 covers circuits that choose a path. Chapter 5 frees addition from waiting for the carry column by column, and chapter 6 uses the adder to subtract, compare, shift and multiply. Chapter 7 assembles an 8-bit ALU. Chapter 8 says how real chips differ, chapter 9 is the frontier, and chapter 10 turns the same method on everyday rules and on the `if` statements in your code. {.lead}

This is the third of eight essays in Computing from First Principles. The rung below ([[how-a-transistor-becomes-a-gate]]) gave us two things: gates that always deliver a clean 0 or 1, and the fact that a signal waits a little at every gate it passes. The rung below that ([[how-everything-becomes-bits]]) showed that numbers can be written as strings of bits. It helps to know how to count in binary ([[switches-that-compute#ch3|Counting in Binary]]); [[switches-that-compute]] walks the whole way in eleven chapters and is the short version of the lower rungs. This essay was written by an AI. The chip facts in chapter 4, the company claims in chapter 9 and the main dates were checked against sources on 23 December 2026; the rest of the background comes from the writer's own knowledge. The circuits are real: every gate count and every delay is read off a network of gates that the page builds. There is one counting rule: a two-input AND, OR or XOR, or a NOT, is 1 gate and 1 unit of delay. The short version counts NAND gates only, so the same circuit has a larger number there; chapter 7 reconciles the two. {.note}

## What Is Boolean Algebra? Arithmetic with Two Numbers {#ch1}

::: strings
toc: Arithmetic with two numbers
:::

Boolean algebra is arithmetic in which the only numbers are 0 and 1. Because each letter has just two possible values, any rule can be proved by trying every case. The most useful rule is De Morgan's: to negate an AND, negate each part and turn the AND into an OR. {.law}

A friend says, "That place isn't both cheap and good." They mean that it is not cheap **or** that it is not good, at least one of the two. They have not said that it is expensive and awful. Negate a whole "both … and …" and the "and" inside becomes an "or". A good many mistakes in contracts, regulations and programs are this one step taken wrongly.

Write it as a formula. Let 1 mean true and 0 mean false; `AB` means "A and B", `A + B` means "A or B", and `A′` means "not A". [[switches-that-compute#ch1|Chapter 1 of the short version]] shows how switches do all three: in series for AND, in parallel for OR, wired the other way round for NOT. The friend's remark is (AB)′ = A′ + B′. It has a mirror-image twin, (A + B)′ = A′B′: "it is not raining or windy" means "it is not raining, and it is not windy". Together they are **De Morgan's laws**, after the nineteenth-century British mathematician Augustus De Morgan.

::: diagram dg-demorgan keys=dg.demorgan
cap: Figure 1: Two circuits for one of De Morgan's laws. The upper one ANDs, then inverts; the lower one inverts each input, then ORs. The table on the right tries all four inputs. The two columns agree everywhere, and that is the complete proof.
aria: Schematic: two equivalent circuits on the left and a four-row truth table on the right whose two output columns are identical
and: AND
or: OR
not: NOT
t1: (AB)′
t2: A′+B′
eq: all four rows agree
:::

Ordinary algebra does not allow this kind of proof. You cannot show that (x + y)² = x² + 2xy + y² by trying every number, because there are infinitely many. Here each letter is 0 or 1, so two letters give four cases, and after four checks you are done. With n letters there are 2ⁿ cases, and the list of them is called a truth table. The confidence that comes from trying everything runs through this whole essay: the finished ALU is checked the same way.

A few more rules will be useful later, and you can check each of them yourself:

- **Repeating changes nothing**: A + A = A and AA = A. Saying "I'm coming" twice does not make you come twice. {#i1}
- **One or the other**: A + A′ = 1 and AA′ = 0. {#i2}
- **Absorption**: A + AB = A. "Members may enter, and so may members with a ticket": the second half adds nothing. {#i3}
- **Merging**: AB + AB′ = A. If B may be either, there is no need to look at B. Chapter 3 rests entirely on this one. {#i4}

De Morgan's law also has a direct use in circuits. The rung below explained that a single CMOS stage can only make gates that end in a NOT ([[how-a-transistor-becomes-a-gate#ch5|pull-up and pull-down networks]]). De Morgan tells us that a NAND can be read as "invert each input, then OR", so a row of NANDs feeding one more NAND is exactly "AND, then OR". That is also why [[switches-that-compute#ch2|NAND gates alone can build everything]].

Boolean algebra says what the answer is, not when it arrives. Real gates take time, and when two paths differ in speed an output may flash the wrong value before it settles. Two sides of an equation end at the same answer; they need not look the same on the way there. {.take}

## How Do You Turn a Truth Table into a Logic Circuit? {#ch2}

::: strings
toc: Any table becomes a circuit
:::

For every row whose output is 1, write an AND that is true for that row alone; then OR them all together. The recipe works for any table whatsoever, so AND, OR and NOT are enough to build every circuit that has no memory. {.law}

Three judges vote, and an act passes if at least two say yes. How do you build a circuit with three buttons and one lamp? Leave circuits aside for a moment. List all eight cases and write a 1 wherever the lamp should light: 011, 101, 110 and 111, four rows in all.

Now give each of those rows a password. The password for 011 is "A is 0, and B is 1, and C is 1", written A′BC. It is true for that row and for no other. Four rows, four passwords, and the lamp lights when any of them matches: A′BC + AB′C + ABC′ + ABC. That is the answer, and it took no inspiration at all.

::: diagram dg-sop keys=dg.sop
cap: Figure 2: The recipe's circuit for the three judges. On the left is the truth table; each row with output 1 goes to an AND that recognises only that row, and the four ANDs meet in one OR.
aria: Schematic: an eight-row truth table with four rows equal to 1, each connected to an AND term, all meeting in one OR
out: lamp
and: one AND per row
or: OR
:::

This form is called a **sum of products** (AND behaves like times, OR like plus). Its strength is that it does not care where the table came from. The 1s may follow a voting rule or a series of coin tosses; the recipe works either way. There are {=c2.f3} possible tables with three inputs and {=c2.f4} with four, and every one of them has a circuit. A table of all 0s is easier still: wire the output to 0.

::: lab ch2-model
model.title: Fill in a table, get two circuits
model.how: Click the cells to switch an output between 0 and 1, or choose a ready-made example. The left circuit is what the recipe gives; the right one is simplified. Each horizontal line is an AND, a dot marks an input it looks at, and the vertical bar on the right ORs the lines together.
ctl.n: Inputs
opt.n3: 3
opt.n4: 4
ctl.pre: Examples
pre.maj: Three judges
pre.xor: Odd number of 1s
pre.rule: Members' rule
pre.but: All but 111
pre.seg: Top bar of a hex digit
ctl.cells: Outputs of the truth table
cv.aria: Two circuits side by side: the recipe's on the left, the simplified one on the right
cv.sop: Recipe
cv.min: Simplified
cv.or: OR
read.ones: Rows with output 1
read.sop: The recipe needs
read.min: Simplified, it needs
read.expr: Simplified formula
say.const: The output of this table never changes, so it needs no gates at all.
say.same: The recipe uses {a}, and simplifying saves none of them: no two of these 1s are neighbours, so there is nothing to merge.
say.save: The recipe uses {a}; simplified, <em>{b}</em> are enough, a saving of {p}%. The two circuits give the same answer for every row.
:::

The lab opens on the three judges. The recipe needs {=c2.majS} gates. (Counted in two-input gates, a three-input AND takes 2, so the four rows take 8; ORing the four rows together takes 3; and inverting A, B and C once each takes 3.) Simplified, {=c2.majM} will do, and the formula becomes AB + AC + BC, "any two of them agree". Switch to "Odd number of 1s" and both sides need {=c2.xor}: nothing can be saved. Why some tables shrink and others refuse is the subject of the next chapter.

This matters far more than a few gates. In 1937 Claude Shannon, aged 21, pointed out in his master's thesis that relay circuits and Boolean algebra are the same thing. From then on, designing a circuit no longer had to depend on deft hands and experience. You could first write down what you wanted, then turn it mechanically into how to do it.

The recipe's weakness is size. Every extra input doubles the table. Adding two 32-bit numbers has 64 inputs, so its table has 2⁶⁴ rows, about {=c2.rows}, which nobody can write out. The recipe guarantees that a circuit exists, not that it is a bargain. For a function with a pattern, such as addition, we should use the pattern instead of the table. That is chapter 5.

The circuits in this model have no memory: the output depends only on the inputs of this moment. Such circuits are called **combinational logic**. Remembering what happened a moment ago takes more than a truth table; an output has to be fed back into an input, which is the next rung. The same table can also test an “if … then” argument; see [[how-arguments-work#ch3|Logical Fallacies and Valid vs Sound Arguments, chapter 3]]. {.take}

## How Do You Simplify Logic? Karnaugh Maps, Explained {#ch3}

::: strings
toc: Karnaugh maps: circle the neighbours
:::

If two rows differ in one input and both give 1, that input need not be looked at, and two ANDs become one. A Karnaugh map folds the truth table into a grid where rows that differ in one input sit side by side, so simplifying becomes "cover all the 1s with the fewest, largest groups". {.law}

A notice at a school gate reads: "Pupils in uniform with a badge may enter. Pupils in uniform without a badge may also enter." By the second sentence you are smiling, because the badge need never have been mentioned. This is the merging rule from chapter 1, AB + AB′ = A. Simplifying a circuit means finding every such redundancy in the rules and deleting it.

The trouble is that the eye cannot see them. A truth table runs 000, 001, 010, 011 and so on; 011 and 111 differ in one place, yet they are four rows apart. In 1953 Maurice Karnaugh of Bell Labs improved a way of drawing it: fold the table for four inputs into a 4 × 4 grid, with rows and columns in the order 00, 01, 11, 10. Each step in that order changes a single bit, so **cells that touch always differ in exactly one input**. The last column and the first differ in one bit too, so the map joins up left to right, and top to bottom as well. The four corners are in fact neighbours.

::: diagram dg-kmap keys=dg.kmap
cap: Figure 3: A Karnaugh map for four inputs. The small numbers are row numbers of the truth table. The four gold corners form one group: A and C may be anything as long as B = 0 and D = 0. The two cyan cells form another. Note the order 00, 01, 11, 10 on both sides.
aria: Schematic: a four by four grid with rows and columns ordered 00, 01, 11, 10, the four corners marked as one group
g1: corners: B′D′
g2: pair: A′BD
:::

There are only three rules. A group contains nothing but 1s. It is a rectangle of 1, 2, 4, 8 or 16 cells, and may wrap round the edges. Every 1 must be covered, and covering one twice does no harm (A + A = A). Bigger is better: a group of 2 removes one input, a group of 4 removes two, a group of 8 removes three.

::: lab ch3-model
model.title: Draw the groups yourself, then compare with the best
model.how: Click some cells to select them, then press "Make a group". The aim is to cover every 1 with as few gates as possible. Cells marked × never occur, so they may count as 0 or 1. If a group is not allowed, the page says why.
ctl.pre: Puzzle
pre.corners: Four corners
pre.trap: The trap
pre.five: Digits from 5 up
pre.check: Chessboard
btn.add: Make a group
btn.clear: Clear selection
btn.reset: Start again
btn.solve: Show the best
grid.aria: A four by four Karnaugh map
cell.aria: A B C D equal to {r}, value {v}
list.aria: Groups made so far
del: Delete {t}
read.cov: 1s covered
read.mine: Your circuit
read.best: The best
read.expr: Your formula
say.start: {n} of the 1s are still uncovered. Select some cells and press "Make a group".
say.none: No cells are selected yet.
say.zero: This selection contains a 0. Include it, and the circuit would light up when it should not.
say.shape: These {n} cells cannot form a group. A group is a rectangle of 1, 2, 4, 8 or 16 cells (wrapping allowed), so that some of the inputs are free to be anything.
say.dup: You already have this group.
say.more: Group made: {t}. <em>{n}</em> of the 1s are still uncovered.
say.over: Everything is covered with {a}, but the best needs only <em>{b}</em>. Is one of the groups unnecessary, or could one be larger?
say.done: Everything is covered with <em>{a}</em>, and no sum of products does it with fewer.
:::

"The trap" is worth trying. There is a conspicuous group of 4 in the middle, and everyone circles it first. But each of the four 1s around it can only be covered by a group of 2, and those four small groups together happen to cover the middle as well. Start with the big group and you end with {=c3.trapBig} gates; the best is {=c3.trap}. Taking what looks best at every step does not always give the best whole.

"Digits from 5 up" shows another way to save. Four bits are used to write 0 to 9, so 10 to 15 never occur. Nobody minds what the circuit says for those six cells; they are called **don't-cares**. Treat them strictly as 0 and you need {=c3.fiveNo} gates. Let them be anything and you need {=c3.five}. Knowing what will never happen is information you can exchange for money. The price is that if it does happen after all, the circuit gives an answer nobody thought about.

How much does simplifying save? I had the page work through all {=c2.f3} tables of three inputs. The recipe averages {=c3.avgS} gates, the simplified circuits {=c3.avgM}. For {=c3.same} of the tables not one gate can be saved. The most stubborn are "odd number of 1s" and its opposite, at {=c3.worst} gates each. On a Karnaugh map they are a chessboard: no two 1s touch.

This also exposes the edge of the method. If XOR gates are allowed (written ⊕, 1 exactly when the two inputs differ), "an odd number of 1s among three inputs" takes just 2 gates: A ⊕ B ⊕ C. A Karnaugh map finds the best circuit of two layers, ANDs then OR, and not the best circuit of any shape. Once more layers are allowed, no method is known that finds the smallest circuit and stays practical in general.

Beyond five or six inputs a Karnaugh map can no longer be drawn usefully, and a program takes over. In the 1950s Quine and McCluskey gave a procedure a computer can follow, and this page uses it. But covering all the 1s with the cheapest groups is itself a hard problem. With many inputs, any method that guarantees the best answer becomes too slow to use ([[the-best-under-constraints#ch7|Why whole numbers are hard]] describes the same kind of difficulty), so real tools settle for a good answer instead. {.take}

## What Are Decoders and Multiplexers? {#ch4}

::: strings
toc: Decoders: circuits that choose
:::

A decoder turns a number into "only this line is on". A multiplexer uses a number to let one answer out of many through. Put a decoder in front of a row of stored 0s and 1s and you have a lookup table: to change what it does, you change the stored bits and redesign nothing. {.law}

Behind a hotel reception desk there is a wall of pigeonholes. A guest gives a room number and the clerk reaches into that one. If room numbers have three binary digits, there are eight holes, and whichever number is given, exactly one is opened.

The circuit that does this is a **decoder**: three lines in, eight lines out, and only one of them is 1 at a time. It is the first half of the recipe in chapter 2, one AND per row, except that all eight rows are built whether they are needed or not. For the second half, give each row a rewritable 0 or 1 and OR the results together. Now you have a true **lookup table**: the room number goes in, and whatever is stored in that hole comes out.

::: diagram dg-decoder keys=dg.decoder
cap: Figure 4: A lookup table with two inputs. The number A B comes in, the decoder lights one row only (here 10), and the bit stored there is sent out. The stored bits are 0, 1, 1, 0, so this is an XOR gate. Change them to 0, 0, 0, 1 and it is an AND gate, without moving a wire.
aria: Schematic: one of a decoder's four output lines is lit and selects one of four cells holding 0, 1, 1, 0
in: number
dec: decoder
mem: stored
out: output
:::

The four cells in the figure hold 0, 1, 1, 0, which makes the table an XOR gate. Store 0, 0, 0, 1 and it becomes an AND. **Changing the data changes the circuit**, an idea that will come back several times. The chips called FPGAs take it to the extreme. They contain from a few thousand to several million small lookup tables, a common kind having 6 inputs and holding {=c4.lut6} bits. Write different 0s and 1s into those cells and into the switches between the wires, and the same chip becomes a different circuit.

A **multiplexer** is a close relative. Instead of holding fixed bits, its cells are connected to signals from other circuits, and the number decides which one gets through. [[switches-that-compute#ch8|Chapter 8 of the short version]] compares it to a set of railway points. The ALU in chapter 7 depends on it: every operation is computed at once, and the code lets one answer out.

Lookup is quick, and rigid. Every extra input doubles the number of cells. Doing 8-bit addition with one table (two 8-bit numbers and a carry in, 9 bits out) would take {=c4.tab} stored bits, while a circuit that adds column by column takes {=c4.add} gates. A function without a pattern suits a table, a function with a pattern suits calculation, and those in between often use a little of each.

A table also has to be filled in correctly. The famous division bug in Intel's Pentium processor in 1994 came from a lookup table in the division circuit in which a few entries had been left out. Nearly every division was fine; in rare cases the quotient went wrong part of the way along its digits. Intel took a charge of 475 million dollars to cover replacing chips and writing off stock.

Figure 4 draws storage as ready-made cells. How a cell remembers a bit belongs to the next rung, on how circuits remember; for now, think of a row of switches set by hand. {.take}

## Why Is a Ripple-Carry Adder Slow, and How Does Carry-Lookahead Fix It? {#ch5}

::: strings
toc: Working out the carry early
:::

The answer in the leftmost column depends on whether a carry starts at the far right. A plain adder passes the carry along column by column, so twice the bits take twice the time. If each stretch of columns first works out whether it makes a carry and whether it lets one through, and the stretches are then merged in pairs, the time grows only with the logarithm of the number of bits. {.law}

To add 99999 + 1 you must carry from the units all the way to the front. To add 12345 + 54321 every column can be done on its own. Adding is easy. Waiting for the carry is not.

The parts of an adder are not repeated here. Each column takes two input bits and the carry from its right, and produces one sum bit and a new carry; a row of these is a ripple-carry adder ([[switches-that-compute#ch4|Adders and the Carry Chain]]). That essay uses only NAND gates and waits 4 gates per column; here AND, OR and XOR are allowed, and a column takes 2. The parts are different and the trouble is the same: the worst case is {=c5.r8} gate delays for 8 bits, {=c5.r32} for 32 and {=c5.r64} for 64.

The way out is to ask a different question. Do not ask whether a carry is coming into this column. Ask first what the column would do with one, which requires waiting for nobody:

- Both bits are 1: a carry goes out, whatever comes in. The column **generates**, G = AB. {#k1}
- Exactly one bit is 1: whatever comes in goes out. The column **propagates**, P = A ⊕ B. {#k2}
- Both bits are 0: an incoming carry stops here. The column **kills** it, marked K in the figure. {#k3}

::: diagram dg-gpk keys=dg.gpk
cap: Figure 5: The attitude of each of eight columns. A G column makes a carry of its own, a P column passes one on, a K column stops it. The carry made in the rightmost column travels through three Ps and is stopped by the next K. Each verdict needs only the two bits of its own column, so all eight can be reached at once.
aria: Schematic: two eight-bit numbers being added, each column labelled G, P or K, with arrows showing carries passing through runs of P
gen: G: makes
prop: P: passes
kill: K: stops
path: the carry's journey
:::

The clever part is that two columns can be merged into one "wide column" described by the same two letters. Put a left stretch and a right stretch together. The whole makes a carry if the left makes one, or if the right makes one and the left passes it: G = G(left) + P(left)·G(right). The whole passes a carry if both parts do: P = P(left)·P(right). The result is again a G and a P, so it can be merged with its neighbour in turn. One column becomes 2, 2 become 4, 4 become 8: three rounds cover 8 bits, and six rounds cover 64.

One step is left before the answer. Every column now knows G and P for the whole stretch from itself to the far right, so the carry it sends left is G + P·(the carry fed in at the far right), with no neighbour to wait for. XOR the carry arriving from the right with the column's own P, and that is its sum bit.

::: diagram dg-tree keys=dg.tree
cap: Figure 6: The carry tree for 8 bits. Each dot is the G and P of a stretch, and each layer down doubles the number of columns a dot covers. After three layers every column knows the attitude of the whole stretch from itself to the far right. Gold lines show what the leftmost column depends on.
aria: Schematic: a lattice of eight columns and four rows of dots, with diagonal lines merging dots one, two and four columns apart
l0: self
l1: 2 wide
l2: 4 wide
l3: 8 wide
:::

This is **carry-lookahead**. The fully filled tree in the figure was published by Kogge and Stone in 1973. The race below gives both adders the same sum and simulates them gate by gate and moment by moment, recording when the answer in each column last changed.

::: lab ch5-model
model.title: The carry race
model.how: Choose the number of bits, then where the carry starts and how many columns it must pass through. Gold bars show when each column settles in the ripple-carry adder, cyan bars in the lookahead adder. The lowest bit is on the right. Try to find the sum that is slowest for gold.
ctl.n: Bits
ctl.start: The carry starts at
ctl.len: Columns it passes
btn.rand: Random sum
cv.aria: The moment each column of the answer settles, for two kinds of adder
cv.x: lowest bit on the right
cv.y: settles at (gate delays)
leg.r: ripple carry
leg.f: carry-lookahead
start.cin: carry-in
start.col: column {v}
read.r: Ripple, this sum
read.f: Lookahead, this sum
read.w: Worst case (ripple / lookahead)
read.g: Gates (ripple / lookahead)
say.easy: The longest carry passes through only {k} columns. The ripple adder settles after {r} gate delays, the lookahead adder after {f}.
say.mid: The carry passes through {k} columns. The ripple adder needs <em>{r}</em> gate delays, the lookahead adder only {f}.
say.worst: You found it: every column passes the carry on, and it travels from the far right to the very end. The ripple adder needs <em>{r}</em> gate delays, exactly its worst case; the lookahead adder needs {f}.
:::

What the ripple adder dreads is a sum in which every column propagates and a 1 is fed in at the far right. Every link of the chain then waits for the one before it. The lookahead adder has no special fear of that sum, because it never walks along the chain. The worst cases compare like this:

- 8 bits: {=c5.r8} against {=c5.f8} gate delays. {#n1}
- 32 bits: {=c5.r32} against {=c5.f32}. {#n2}
- 64 bits: {=c5.r64} against {=c5.f64}. {#n3}

Each doubling of the bits doubles the ripple adder's wait and adds 2 gates to the lookahead adder's. In [[sorting#step4|big O notation]], one is O(n) and the other O(log n).

You may object that most sums have short carry chains, so why not move on as soon as the answer is ready? Such circuits can be built, but the adder must then be able to announce "done", and whatever follows must be ready at any moment. An ordinary processor moves to a fixed beat and allows for the worst case every time ([[how-a-cpu-runs-a-program#ch5|the slowest instruction sets the clock]]), so the worst case is the one that counts.

Speed is not free. A 64-bit ripple adder takes {=c5.gr64} gates and this tree {=c5.gf64}, about four times as many. The model also gives every gate a delay of 1 and ignores both the wires and the slowdown when one gate feeds many others ([[how-a-transistor-becomes-a-gate#ch6|fan-out]]). Real designs trade gates, fan-out and wiring against one another; chapter 8 returns to this. {.take}

## How Do Computers Subtract, Compare, Shift and Multiply? {#ch6}

::: strings
toc: Subtract, compare, shift, multiply
:::

Once there is an adder, most other operations ride along. Subtracting is adding the inverted number plus 1, comparing is subtracting and looking at the carry, shifting is wiring the lines one place over, and multiplying is shifting and adding several times. {.law}

At school you worked out 13 × 11 on paper: write 13 × 1, write 13 × 1 again one place to the left, then add. Long multiplication in binary is easier still, because each digit is 0 or 1. Times 1 means copy it out; times 0 means write nothing. The whole multiplication table shrinks to one line: 1 × 1 = 1.

The cheap ones first.

**Subtraction.** A − B equals A plus "B with every bit inverted, plus 1"; the reason is in [[switches-that-compute#ch5|Two's Complement and Overflow]]. Put an XOR gate in front of each bit of B, let one "subtract" line control both the inverting and the extra 1, and the adder can subtract.

**Comparison.** Compute A − B, throw the result away and keep the by-products. If the result is all 0s, the two are equal. Reading both as numbers without a sign, a carry of 1 out of the leftmost column means there was enough to subtract from, so A ≥ B; a carry of 0 means there was not, so A < B. The reason is that inverting an 8-bit B gives 255 − B, and with the extra 1 the circuit is really computing A − B + 256. As long as A − B is not negative, the total reaches 256 and a carry drops out on the left.

**Shifting.** Move every bit one place left and fill in a 0 on the right, and the number doubles. Move every bit one place right, and it is halved, dropping the remainder. A fixed shift by one place takes no gates at all, only wires connected one place over. To shift by any amount, use layers of multiplexers: the first decides whether to shift by 1, the second by 2, the third by 4. Three layers give every shift from 0 to 7.

**Multiplication** combines shifting and adding. Start at the lowest bit of B. If it is 1, add A to the running total; if it is 0, skip. Then shift A one place left and look at the next bit.

::: diagram dg-pp keys=dg.pp
cap: Figure 7: Long multiplication in binary: {=c6.a} × {=c6.b} = {=c6.p}. Each 1 in B copies out A, moved left by the right number of places; the 0 in B leaves its row empty.
aria: Schematic: 1101 times 1011 set out as long multiplication in binary, four staggered rows adding up to the product
a: A
b: B
z: this bit is 0
p: product
:::

::: lab ch6-model
model.title: Shift, add, and finish in eight steps
model.how: Drag A and B, then go one step at a time. Each step looks at one bit of B: if it is 1, the shifted A is added to the total (gold); if it is 0, the step is skipped. The bottom row is the total so far.
btn.step: One step
btn.all: Finish
btn.reset: Start over
cv.aria: Eight steps of shifting and adding, one partial product per row
cv.sum: Total
read.step: Steps taken
read.acc: Total so far
read.adds: Additions actually done
read.prod: A × B
say.zero: Not started. B in binary is {b}, which contains {k} ones, so only {k} of the steps will add anything.
say.add: Step {i}: this bit of B is 1. {a} shifted left by {s} is {p}; added to the total, that makes <em>{acc}</em>.
say.skip: Step {i}: this bit of B is 0, so nothing is added and the total stays at <em>{acc}</em>.
say.done: All eight steps are done. The total is <em>{acc}</em>, exactly {a} × {b}.
:::

The lab opens on 13 × 11. In binary 11 is 1011, with three 1s, so there are only three additions: 13 + 26 + 104 = 143. Why is it right to split it up? Because 11 = 1 + 2 + 8, and this is [[area-model|the distributive law]]: cut a rectangle into strips, then put it back together.

Done this way, a multiplication takes eight steps and needs one adder and a place to keep the total. You can also refuse to wait: make all eight partial products at once and stack seven layers of adders to finish in one go. The 8 × 8 array this page builds takes {=c6.mg} gates, and its longest path runs through {=c6.md} of them. Eight 8-bit ripple adders would use as many gates. **Time and area can be exchanged for each other**, and circuit designers make that trade more often than any other.

Division runs multiplication backwards: shift one place, try a subtraction, and put it back if there was not enough. Each step waits for the verdict of the step before, so the work cannot be laid out side by side as partial products can. That is why division has always been much slower than multiplication in real processors.

An 8-bit number times an 8-bit number may need 16 bits, and the total in this model has 16. The Tiny's data is only 8 bits wide and it has no multiply instruction; rung 5 multiplies with a short program instead. For numbers with a fractional part, see [[how-a-cpu-does-math#ch1|The three fields of a float]]. {.take}

## What Is Inside an ALU? Building One for the Tiny {#ch7}

::: strings
toc: What is inside an ALU
:::

An ALU works out all the answers, uses a multiplexer to let one of them through according to a code, and reports three things on the side: whether the result is 0, whether its top bit is 1, and whether there was a carry. It has no idea what it is computing. The meaning belongs to whoever reads it. {.law}

In a vending machine every drink is already waiting in its own track, and the number you press decides only which track opens. An ALU is the same. You asked for AND, and the adder added anyway; its answer simply was not let out.

From this rung to rung 6 we build one toy computer, called **the Tiny**: 8-bit data, 8-bit addresses, and one main register, the accumulator. This chapter builds its ALU. It takes two 8-bit inputs, A and B, and a 3-bit operation code, eight operations in all:

- `000` ADD: A + B {#o0}
- `001` SUB: A − B {#o1}
- `010` AND: A and B, bit by bit {#o2}
- `011` OR: A or B, bit by bit {#o3}
- `100` XOR: A and B differ, bit by bit {#o4}
- `101` SHL: A moved one place left, 0 filled in on the right {#o5}
- `110` SHR: A moved one place right, 0 filled in on the left {#o6}
- `111` PASS: B, unchanged {#o7}

The last looks useless and is in fact important. When a number is moved from memory into the accumulator it can go through the ALU too, so that moving and computing share one road, and the flags can be brought up to date on the way.

::: diagram dg-alu keys=dg.alu
cap: Figure 8: The Tiny's ALU. A and B reach all the parts at once, the multiplexer lets one answer out according to the 3-bit code, and three flags come out beside the result. Schematic, not to scale.
aria: Schematic: inputs A and B feed four parts, add and subtract, logic, shift and pass, then a multiplexer gives the result and the flags Z, N and C
add: add / subtract
logic: AND OR XOR
shift: shift
pass: pass B
mux: mux
op: op code
res: result
flags: flags
:::

The rules for the three flags have to be completely unambiguous, because the rungs above rely on them:

- **Z (zero)**: 1 when all eight bits of the result are 0. {#f1}
- **N (negative)**: equal to the top bit of the result. {#f2}
- **C (carry)**: for ADD, the carry out of the leftmost column. For SUB, 1 means there was enough to subtract from and 0 means a borrow. For SHL and SHR, the bit that was pushed out. For the other four operations, always 0. {#f3}

::: lab ch7-model
model.title: The Tiny's 8-bit ALU
model.how: Choose an operation and drag A and B. Every row of the table is computed all the time; the gold row is the one let through. Begin with the subtraction shown and see what its three flags claim.
ctl.op: Operation
op.0: ADD
op.1: SUB
op.2: AND
op.3: OR
op.4: XOR
op.5: SHL
op.6: SHR
op.7: PASS
row.arith: Adder / subtractor
row.shl: Shift left
row.shr: Shift right
row.pass: Pass B
row.res: Result sent out
th.name: Part
th.bits: Eight bits
th.val: Read as 0–255
read.r: Result
read.s: Read with a sign
read.z: Z zero
read.n: N negative
read.c: C carry
say.eq: A and B are equal: the difference is 0 and <em>Z = 1</em>.
say.ge: C = 1, enough to subtract from: without signs, A > B ({a} > {b}). {sg}
say.lt: C = 0, not enough to subtract from: without signs, A < B ({a} < {b}). {sg}
say.sgok: Read with signs it is {sa} − ({sb}) = {sr}, which fits, so N tells the truth.
say.sgbad: Read with signs it is {sa} − ({sb}). The true difference, {sd}, does not fit in 8 bits, and <em>N shows the wrong sign</em>.
say.addc: The sum is {sum}, more than 255, so <em>C = 1</em> and only {r} is left in the result.
say.add: The sum is {sum}. It fits, so C = 0.
say.logic: Each bit is worked out on its own. There is no carry, and C is fixed at 0. The adder is computing as well; its answer just is not let out.
say.shl: One place left: the top bit, <em>{c}</em>, is pushed into C, and a 0 comes in on the right. When C = 0 the result is exactly twice A.
say.shr: One place right: the bottom bit, <em>{c}</em>, is pushed into C. It is the remainder after dividing by 2.
say.pass: B goes out unchanged. This is how a number in memory reaches the accumulator, and Z and N report whether it is 0 and whether its top bit is 1.
:::

The opening example is a trap. In 100 − 156, read without signs, C = 0 says there was not enough to subtract from, which is right. But read with a sign, the bit pattern of 156 is −100, and 100 − (−100) = 200 is beyond the 127 that 8 bits can hold. The top bit of the result becomes 1, and N announces "negative". So **N alone cannot compare signed numbers**. I tried all 65,536 pairs, and it is wrong for {=c7.trap} of them, exactly a quarter. Real processors add an overflow flag, V, and judge by N and V together. The Tiny has no V. Its "less than" is defined only for numbers without a sign, and it looks at C.

The Tiny can still compare signed numbers with the parts it has: flip the top bit of both (XOR each with 128), then subtract and look at C. Flipping the top bit amounts to adding 128 to each number, which slides −128 to 127 onto 0 to 255 and keeps the order. Of the 65,536 pairs, this test gets {=c7.bias} wrong. To learn only whether a single number is negative, just look at N.

The codes were not handed out at random either. Their lowest bit is wired straight in as the "subtract" line. AND is `010` and XOR is `100`, both ending in 0, so for them B is not inverted; and every column of the adder already computes "generate", AB, and "propagate", A ⊕ B. Those are exactly the answers the AND and XOR rows need, so they are borrowed, saving 16 gates. **Numbering the operations is part of designing the circuit.**

The bill holds a surprise too. The version with a ripple-carry adder has {=c7.gr} gates and a longest path of {=c7.dr} gate delays. Only {=c7.add} of those gates do the adding and subtracting, while the multiplexer takes {=c7.mux}: choosing an answer costs more than computing one. With carry-lookahead the gate count rises to {=c7.gf} and the longest path falls to {=c7.df}.

If you came here from [[switches-that-compute#ch8|chapter 8 of the short version]], you may remember that its 8-bit ALU has {=c7.stc} gates. This one does more, so why does it have fewer? Because the two essays are not counting the same thing. That one counts only NAND gates: an XOR takes 4 of them, an OR 3, an AND 2 and a NOT 1. Here each of those counts as 1. The same 8-bit ripple adder is {=c4.add} gates here and {=c7.addNand} there. Swap every gate of this ALU for its NAND version and you get {=c7.nand}, more than {=c7.stc}, and the difference pays for extra work: that ALU has four operations and two flags, this one eight operations and three flags. (This is a gate-for-gate swap with no further simplifying; a real NAND design could save some.)

How was this ALU accepted? The way chapter 1 proved De Morgan's law: by trying everything. Eight operations with 65,536 pairs each make {=c7.all} cases, and in every one the result and flags from the network of gates were compared, bit by bit, with those worked out from the definition. For a 32-bit ALU that is hopeless. It has 2⁶⁴ pairs, and at a billion a second they would take more than five hundred years. That is the problem formal verification, in chapter 8, exists to solve.

The ALU itself remembers nothing. Its flags change as soon as its inputs do. Who stores them, and which instructions should update them, is left to rung 5. There we will also see that "jump if zero" depends on that single line, Z, and that with it a machine can make decisions. {.take}

## How Do Real ALUs Differ from This Model? {#ch8}

::: strings
toc: How real ALUs differ
:::

The principles are all real; the scale and the division of labour are different. Nobody designs a chip by drawing Karnaugh maps today. People write down what they want, a synthesis tool decides how to build it, and another tool proves that the two are the same. {.law}

An architect draws rooms, not the position of every brick. Chip designers write a kind of text too, in a hardware description language, and what it says is simply `a + b`.

**Synthesis tools.** They turn the text into gates: first into a large network of ANDs and inverters, which is improved by many small local rewrites, and then into the standard cells the factory offers ([[how-a-transistor-becomes-a-gate#ch8|standard cells]]). The goal is not the fewest gates but the least area and power that still meets the deadline. For the same line, `a + b`, a relaxed deadline gets you a small slow adder and a tight one gets you a tree.

**Adders.** Real processors mostly use prefix trees, though seldom the fully filled one of chapter 5, which needs too many wires. Compromises are the rule: fewer dots and a layer or two more, or one dot feeding many others, or a carry computed only every few columns with small adders filling the gaps.

**Multipliers.** The array of chapter 6 adds its partial products layer by layer, and every layer waits for carries. A faster way is to postpone the carries: squeeze every three rows into two, keep each carry one place to the left, and do a single real addition when two rows remain. This is a Wallace tree (1964). It takes only {=c8.w32} layers to bring 32 partial products down to two rows. Booth encoding is common as well, and cuts the number of partial products by about half.

**More than one.** A modern processor core has several integer ALUs working at once, separate units for multiplying, shifting and fractions ([[how-a-cpu-does-math]]), and others that handle a whole row of numbers at a time. How an ALU is connected to registers and memory is shown in [[how-a-cpu-runs-a-program#ch4|the single-cycle datapath]].

**Verification.** Since every input cannot be tried, the tools take another road. They turn "are these two circuits equal?" into a question of logic, "is there any input for which their outputs differ?", and set a solver to look for one. If it can prove there is none, the circuits are equal. This works smoothly for adders and logic. Large multipliers are still a hard nut.

One more difference is easy to miss. Here every gate is equally fast and wires cost nothing. On a real chip one long wire can be slower than several gates, so the circuit with the fewest layers is not always the fastest, and where things are placed matters as much as how they are connected. {.take}

## The Frontier: Can AI Design Better Circuits? (December 2026) {#ch9}

::: strings
toc: The frontier (December 2026)
:::

Software has been simplifying circuits for decades. What is new is that machine learning has joined in. On small blocks such as adders and multipliers it has found results better than the designs in common use, but whole chips are still in the hands of traditional tools and people. {.law}

The three items under "Demonstrated" were checked against the companies' or the contest's own pages on 23 December 2026; the rest comes from the writer's own knowledge. Where a company is speaking about itself, the text says so.

### Established {#h.est .sub3}

- Commercial synthesis tools are everyday equipment in the chip industry. An open-source set (Yosys, with ABC from Berkeley) also covers the whole way from text to gates, and is used in teaching, for FPGAs and for some small chips. {#e1}
- Finding the smallest "AND then OR" circuit is a hard problem in theory. With any number of layers it is harder still, and even good lower bounds are beyond us. Shannon proved in 1949 that when there are many inputs, almost all functions need enormous circuits; yet nobody has been able to point to one particular everyday function and prove that it does. {#e2}

### Demonstrated {#h.demo .sub3}

- Prefix trees designed by reinforcement learning. Researchers at NVIDIA published PrefixRL in 2021: a program adds and removes dots in a prefix tree one at a time, and found adders smaller than the usual designs at the same speed. The company says its Hopper graphics processor contains nearly 13,000 instances of circuits designed by AI. {#d1}
- Circuits learned straight from truth tables. Google DeepMind used "circuit neural networks" whose nodes act as gates and whose connections act as wires, to learn small circuits that match a given truth table, and won the programming contest of the International Workshop on Logic and Synthesis (IWLS) in 2023. The contest sets 100 truth tables and asks for the circuits with the fewest gates, the same kind of problem as in chapters 2 and 3. {#d2}
- Circuits rewritten by language models. When DeepMind introduced AlphaEvolve in 2025, it said the system had proposed a rewrite of an arithmetic circuit used in matrix multiplication, removing some unnecessary bits, and that after verification the change went into an upcoming TPU. {#d3}

### Plans and claims {#h.claim .sub3}

- "Describe it in plain words and AI delivers the chip." Language models can already write a fair amount of decent hardware description code. They also write code that looks right and is wrong. How much labour they save is, for now, mostly each company's own account. {#c1}

These efforts have something in common: **the machine proposes, and mathematics accepts.** The program that suggests circuits need not be reliable, as long as every candidate can be strictly proved to match the truth table. That is also why this field suits AI better than many others: whether an answer is right does not depend on anyone's impression.

What remains unsolved: getting close to the optimum with millions of gates; proving large multipliers correct automatically; optimising how gates are connected together with where they are placed. {#open}

This chapter describes only what the writer knew in December 2026. Contest rankings and company figures will go out of date. {.take}

## How Do You Check a Rule, or an if Statement, for Gaps? {#ch10}

::: strings
toc: Checking a rule for gaps
:::

Any rule made of a few yes-or-no conditions can be written as a truth table. Writing the table catches the cases that were forgotten, simplifying removes the words that do nothing, and De Morgan's law keeps you from negating it wrongly. It works for entry requirements, for contracts and for the `if` in your code. {.law}

The rule for an event reads: "Members may enter unless they are on the blacklist; non-members with an invitation code who are not on the blacklist may also enter." Even on a second reading it is a little tangled. Take three steps:

{.qs}
- **Make the table.** There are three conditions: A is a member, B has a code, C is on the blacklist. That makes eight rows; go through them asking "may this person enter?" The virtue of going row by row is that there is no escape: you must decide what happens to a member with a code who is on the blacklist. {#q1}
- **Simplify.** The lab in chapter 2 has this example, under the name "Members' rule". The table has three 1s and simplifies to {=c10.rule}: "(a member or someone with a code) and not on the blacklist". The word "non-members" in the original did nothing; without it the meaning is exactly the same. {#q2}
- **Look for gaps.** Is there a row nobody deals with, or one where two rules disagree? "Members who spend 99 or more get free delivery; non-members who spend less than 99 pay 10." Two conditions make four cases, and only two are mentioned. What about a non-member who spends 99? A member who spends less? {#q3}

An `if` in code is the same thing. The correct negation of `isMember && !isBanned` is `!isMember || isBanned`: invert each part, and turn "and" into "or". Inverting the parts and forgetting to change the connective is one of the commonest slips. With more than four conditions, instead of nesting one `if` inside another, consider putting an actual table in the code, one line per case, where anybody can see which line is missing. That is the lookup table of chapter 4.

Before you rewrite someone else's condition, run the old and new versions on every combination and compare. Three conditions have eight combinations and ten have only 1,024, which a computer finishes in a blink. In programming, "try them all" is often more reliable than "think it through carefully".

Two cautions. First, a truth table assumes that every condition is either true or false. Life often answers "unknown", and you must decide beforehand which side that falls on. Second, in many languages `&&` reads from left to right and skips the right side when the left is false. Swap the two halves of `user != null && user.age > 18` and the logic is equal, but the program may crash. {#p-care}

In one paragraph: any table of "these inputs, that output" can become a circuit; the recipe guarantees it. Making it small means finding the inputs that need not be looked at. Making it fast means turning a long line of waiting into a tree. An ALU is a few such circuits side by side, with a multiplexer to choose between them. {#sum .sum}

What this rung hands up is a circuit that can calculate: give it two numbers and a code, and it returns a result and three flags. But it has no memory, and when the inputs go, so does the answer. The next rung, on how circuits remember and take steps, makes a circuit hold on to things and move to a beat; the one above it joins ALU, storage and control into the complete Tiny. Related essays: [[switches-that-compute]] (the short version of the lower rungs), [[how-a-cpu-does-math]] (numbers with a fractional part), [[how-a-cpu-runs-a-program]] (a real processor) and [[what-computers-cannot-compute]] (what no circuit, however large, can work out). {#links}

::: footer
**Sources (titles and years checked; the papers were not read in full).** C. E. Shannon, A Symbolic Analysis of Relay and Switching Circuits, 1938 (master's thesis 1937); The Synthesis of Two-Terminal Switching Circuits, Bell System Technical Journal, 1949. M. Karnaugh, The Map Method for Synthesis of Combinational Logic Circuits, 1953. E. J. McCluskey, Minimization of Boolean Functions, Bell System Technical Journal, 1956. P. M. Kogge and H. S. Stone, A Parallel Algorithm for the Efficient Solution of a General Class of Recurrence Equations, IEEE Transactions on Computers, 1973. C. S. Wallace, A Suggestion for a Fast Multiplier, 1964. Textbooks: D. Harris and S. Harris, Digital Design and Computer Architecture; N. Weste and D. Harris, CMOS VLSI Design (the two textbooks were not opened). Chapter 4: Intel's fiscal 1994 annual filing on the 475 million dollar charge (checked through quotations of it); K. Shirriff's analysis of the Pentium divider on the chip itself (righto.com, 2024); AMD's product brief for the Versal Premium VP1902 (about 8.46 million 6-input lookup tables).

**Frontier (chapter 9).** R. Roy et al., PrefixRL: Optimization of Parallel Prefix Circuits using Deep Reinforcement Learning, DAC 2021 (arXiv 2205.07000), and NVIDIA's technical blog, Designing Arithmetic Circuits with Deep Reinforcement Learning (2022); Google DeepMind, MuZero, AlphaZero, and AlphaDev: Optimizing computer systems (12 June 2023); the IWLS 2023 contest description (iwls.org); Google DeepMind, AlphaEvolve (14 May 2025). These were opened on 23 December 2026.

**Models.** Every circuit is a network of AND, OR, NOT and XOR gates, each counted as 1 gate and 1 unit of delay, ignoring fan-out and wires. Simplification is Quine–McCluskey followed by an exact search, and gives a sum of products with the fewest gates possible. The ALU's codes and flag rules are kept in the specification of the Tiny shared by this series. This essay was written by Claude, an AI made by Anthropic.
:::
