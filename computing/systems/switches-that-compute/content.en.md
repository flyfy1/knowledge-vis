---
lang: en
---

::: strings
meta.desc: A computer is built from just one kind of part: a switch that is either on or off. Starting from that switch, we build logic gates, an adder, memory, a clock, and a tiny machine that multiplies by following a program. Each step uses only what was built in the step before.
doc.title: How a Pile of Switches Learned to Do Arithmetic
nav.back: ← Knowledge index
nav.lang: Language
:::

::: prose hero
Computing and intelligence · a long essay you can play with {#hero.kicker .kicker tag=div i18n=text}
:::

# How a Pile of Switches Learned to Do Arithmetic {#hero.title}

::: prose hero-2
From a single switch to a machine that multiplies by following a program,<br>without adding a single new part along the way {#hero.sub .sub}

Take a computer apart and keep going down until only one kind of part is left: a switch that is either conducting or not. A phone chip today holds more than ten billion of them (Apple's A14 from 2020 has about 11.8 billion), and the first commercial microprocessor, Intel's 4004 of 1971, had about 2,300. Nothing else is there. There is no special part that “understands” math. {#hero.lead .lead}

So the question is simple: **using nothing but on and off, how can anything add numbers, remember things, or work through a list of instructions one step at a time?** The eleven chapters below are one continuous build. Each chapter's parts are made only from things the reader has already put together, and later chapters keep pulling earlier parts back out and reusing them. {#hero.question .lead}
:::

::: prose hero-3
The row of lamps above is counting. It is the counter we build in Chapter 7, running gate by gate in a simulation right now. {#hero.lampsCap .heroCap i18n=text}

This page was written by an AI. From Chapter 2 on, circuits are simulated gate by gate, starting from the NAND gate, by code on the page; the numbers come from the simulation, not from a lookup table. There are two exceptions, each flagged where it happens: the machine in Chapter 9 models its memory, registers and instruction decoder by behavior only, and Chapter 10 computes floating-point results with exact integer arithmetic instead of gates. The other simplifications: most gates are given the same delay, and voltages are only 0 or 1. The end of each chapter says what was simplified. {#hero.note .note}
:::

::: strings
hero.lampsCapStill: The row of lamps above is the counter we build in Chapter 7. Your system has reduced motion turned on, so it is holding still here.
toc.title: Contents
ch1.title: Switches Control Switches
ch2.title: One Gate Is Enough
ch3.title: Representing Numbers with Switches
ch4.title: Addition
ch5.title: Subtraction and Overflow
ch6.title: Remembering One Bit
ch7.title: The Clock and the Counter
ch8.title: Selecting
ch9.title: Following Instructions
ch10.title: Why 0.1 + 0.2 Is Not 0.3
ch11.title: What Separates a Real Processor from Ours
:::

::: prose ch1
The output of one switch can press another switch. Two switches in series give AND, two in parallel give OR, and a switch fitted the other way round (normally closed) gives NOT. {#ch1.law .law}

A bank vault often needs two people, each turning their own key, before the door opens. The two locks are **in series** on one line: if either key is missing, nothing gets through. A car's dome light works the other way: it turns on when any door opens. Several door switches are **in parallel**, and whichever one connects is enough. {#ch1.p1}

The key step is letting a switch be pressed by electricity instead of a hand. A relay works like this: when current flows through its coil, an electromagnet pulls the contacts together. So the output of one circuit (whether a wire is live) can directly press the next switch. There are two ways to wire a switch. A **normally open** switch is off until pressed; a **normally closed** switch is on until pressed, and then it turns off. Today's chips use transistors in place of relays, with no moving contacts, but they do the same job. {#ch1.p2}
:::

::: prose ch1-2
### Two switches and a lamp {#ch1.model.title}

First choose series or parallel, then decide whether each switch is normally open or normally closed. Press A and press B, and try all four combinations. The table on the right records each row you have tried. {#ch1.model.how .how}
:::

::: strings
ch1.svgLabel: Circuit diagram of two switches and a lamp
ch1.wiring: Wiring
ch1.series: Series
ch1.parallel: Parallel
ch1.pressA: Press A
ch1.pressB: Press B
ch1.r.lamp: Lamp now
ch1.r.seen: Combinations tried
ch1.r.name: This table is called
:::

::: prose ch1-3
What you just did was write out the whole behavior of a circuit as a **truth table**: each of the two inputs is either pressed or not, which makes four rows, and each row records an output. A small circuit that can produce a table like this is called a **logic gate**. With just one normally closed switch, pressing it turns the lamp off and releasing it turns the lamp on. That is a **NOT gate**, which flips its input. In 1937 Claude Shannon, in his master's thesis at MIT, showed that relay circuits like these are the same thing as Boolean algebra (an algebra with only two values, true and false), so circuits could be designed with algebra. A truth table can also test a piece of reasoning; see <a href="../../../philosophy/reasoning/how-arguments-work/#ch3">Logical Fallacies and Valid vs Sound Arguments, chapter 3</a>. {#ch1.p3}

In the model, “power on” and “power off” are clean 0 and 1. Real wires carry continuous voltages. A circuit reads anything above one threshold as 1 and anything below another as 0, and the signal has to cross the gap between them quickly. Chapter 6 runs into a case where it cannot cross. {#ch1.limit .take}
:::

::: strings
ch1.t1.no: A: normally open
ch1.t1.nc: A: normally closed
ch1.t2.no: B: normally open
ch1.t2.nc: B: normally closed
ch1.th.a: A pressed?
ch1.th.b: B pressed?
ch1.th.lamp: Lamp
ch1.lampOn: On
ch1.lampOff: Off
ch1.seen: {n} / 4
ch1.unnamed: Not finished yet
ch1.svg.power: Power
ch1.svg.lamp: Lamp
ch1.svg.no: Normally open
ch1.svg.nc: Normally closed
ch1.say.partial: You have tried {n} combinations. Try all four and the circuit's full behavior is written in the table: what output it gives for every input.
ch1.say.done: You have tried all four combinations. This table is called <em>{name}</em>: {desc}
ch1.say.partial.one: You have tried {n} combination. Try all four and the circuit's full behavior is written in the table: what output it gives for every input.
:::

::: prose ch2
With NAND gates alone, you can build every other gate. From here on, the whole machine uses only this one kind of part. {#ch2.law .law}

If a set of building bricks came in only one shape, you could still build a castle or a spaceship from it, just using more bricks. Logic gates have a brick like this: it is the circuit from the last chapter with two normally closed switches in parallel. It is the **NAND gate**. Its output is 0 when both inputs are 1, and 1 otherwise. {#ch2.p1}

Now you will build the other gates yourself, using only NAND gates. Each gate has two inputs, which you can connect to A, to B, or to the output of an earlier gate. The last gate you connect is the output of the whole circuit. {#ch2.p2}
:::

::: prose ch2-2
### NAND gates only {#ch2.model.title}

Choose a target, then pick the wiring for each gate's two inputs. The table below compares your circuit with the target one row at a time. Press A and B to watch signals travel between the gates. If you cannot find a solution, you can look at the answer. {#ch2.model.how .how}
:::

::: strings
ch2.target: Target
ch2.svgLabel: Circuit the reader wired from NAND gates
ch2.clear: Clear all
ch2.solve: Show answer
ch2.r.used: NAND gates used
ch2.r.match: Rows that match the target
:::

::: prose ch2-3
The minimum numbers of gates for the four targets are: NOT, 1 gate (both inputs tied together); AND, 2 gates (a NAND followed by another inversion); OR, 3 gates (invert each input first, then NAND them); XOR, 4 gates. XOR outputs 1 when its two inputs differ, and it is the star of the adder in Chapter 4. (A neural network can learn XOR by itself, provided it has a layer in the middle: <a href="../../ml/what-a-neural-network-is/#ch3">What Is a Neural Network?, chapter 3</a>.) I did not estimate these minimums: the page's test program tried every smaller wiring, and none of them works. For a method that turns any table into a circuit and then shrinks it, see <a href="../../foundations/from-truth-tables-to-an-alu/#ch2">How an ALU Works, chapter 2</a>. {#ch2.p3}

Real chips do not use only NAND gates. Design tools mix dozens of gate types, because implementing one type directly is often cheaper than assembling it from another. But each gate is only a few transistors, and the principle is the same as here. In our relay model, one NAND gate is two switches. In today's common CMOS chips, a two-input NAND gate is four transistors. {#ch2.limit .take}
:::

::: strings
ch2.tgt.NOT: NOT
ch2.tgt.AND: AND
ch2.tgt.OR: OR
ch2.tgt.XOR: XOR
ch2.slot: NAND gate G{n}
ch2.in1: Input 1 of G{n}
ch2.in2: Input 2 of G{n}
ch2.unused: None
ch2.optGate: Output of G{n}
ch2.inA: A = {v}
ch2.inB: B = {v}
ch2.th.target: Target {name}
ch2.th.mine: Your circuit
ch2.used: {n}
ch2.match: {k} / 4
ch2.svg.out: Output
ch2.say.empty: No gates are wired yet. Start by choosing lines for both inputs of G1.
ch2.say.mismatch: {k} rows still differ from the target. The table marks them in red.
ch2.say.match: <em>{name}</em> is built, using {n} NAND gates. {extra}
ch2.say.min: This is already the minimum number.
ch2.say.notmin: You can do better: the minimum is only {m} gates.
ch2.say.match.one: <em>{name}</em> is built, using {n} NAND gate. {extra}
:::

::: prose ch3
n switches have 2ⁿ possible patterns in total. Give each position a weight of 1, 2, 4, 8, and so on, and each pattern corresponds to a number. {#ch3.law .law}

When we write 307, we mean 3 hundreds, 0 tens, and 7 ones. The same digit is worth ten times more in each position to its left. This is place value, carrying at ten. A switch has only two states, so the carry is at two instead: reading from right to left, each position is worth 1, 2, 4, 8, 16, 32, 64, 128. Each switch that is on adds its weight. {#ch3.p1}

Each extra switch doubles the number of patterns: 1 switch gives 2, 2 switches give 4, and 8 switches give 256. So 8 switches can represent 0 to 255. To guess a number between 0 and 255, you can ask only “yes or no” questions, and eight questions are always enough. It is the same idea. {#ch3.p2}
:::

::: prose ch3-2
### Eight switches {#ch3.model.title}

Click a switch to flip it, or count up one step at a time with “+1”. Notice how many switches flip along with each +1, then try counting up from 255. {#ch3.model.how .how}
:::

::: strings
ch3.inc: +1
ch3.dec: −1
ch3.clear: Turn all off
ch3.r.val: Number shown
ch3.r.flips: Switches flipped in the last step
ch3.r.seen: Switch pattern (high bit on the left)
:::

::: prose ch3-3
Keep two things in mind for the next chapter. First, on +1 the carry moves one place at a time to the left, and the farther it travels, the more switches flip. Second, the number of switches is fixed, so a number out of range has nowhere to go and wraps around. {#ch3.p3}

The 8 bits here are for clarity. Today's computers usually represent an integer with 32 or 64 bits. The principle is the same, but the range is far larger. {#ch3.limit .take}

Related on this site: <a href="../../../math/arithmetic/place-value/">Place Value &amp; the Counting Frame · Ten Makes One</a> · <a href="../../../computing/algorithms/binary-search/">Binary Search · Halve the Candidates</a> {#ch3.see .see}
:::

::: strings
ch3.bitAria: Switch, weight {w}
ch3.flips: {n}
ch3.say.start: Starting with all switches off. Press “+1” and watch how the switches change.
ch3.say.inc: On +1, the {k} connected 1s at the far right all turn into 0s, and the 0 to their left turns into 1. That is carrying at two: the carry travels {k} places to the left.
ch3.say.inc0: The rightmost bit is 0, so +1 only has to change it to 1. No carry.
ch3.say.wrap: Add 1 to 255 and all eight switches flip to 0. The answer, 256, needs a ninth switch, and we have only eight. The extra bit is simply lost, and the count wraps around to 0.
ch3.say.dec: −1 is the reverse of +1: the 0s connected at the far right turn into 1s, and the first 1 turns into 0.
ch3.say.toggle: You flipped one switch directly, and the value changed by {w}, which is exactly that position's weight.
:::

::: prose ch4
Addition repeats one small operation in every column: add two bits plus an incoming carry, output a sum bit, and output a carry. {#ch4.law .law}

When you add 37 + 48 by hand, you start from the ones column: 7 + 8 = 15, write down 5, carry 1; then the tens column, 3 + 4, plus the 1 that was carried. Every column does the same thing: add that column's two digits and the carry coming in from the right, keep one digit, and send the extra carry to the left. Binary is simpler still, because each column holds only 0 or 1. {#ch4.p1}

Adding two bits has four cases: 0 + 0 = 0, 0 + 1 = 1, 1 + 0 = 1, 1 + 1 = 10 (write 0, carry 1). Look at the bit you write down: it is 1 when the two bits differ, which is the **XOR** from Chapter 2. Look at the carry: it is 1 only when both bits are 1, which is **AND**. One XOR plus one AND is called a **half adder**, and it uses 6 NAND gates. {#ch4.p2}

A half adder can add only two bits, and it does not account for the carry coming in from the right. Use two half adders: first add the two bits, then add the result to the carry. If either half adder produces a carry, send one carry to the left, combining the two with an OR gate. This is a **full adder**, and it uses 15 NAND gates. Line up eight full adders, connect each one's carry output to the carry input of the one on its left, and you have an 8-bit adder: 120 NAND gates, all of the kind from Chapter 2. {#ch4.p3}
:::

::: prose ch4-2
### Carries travel one column at a time {#ch4.model.title}

Drag the two addends, or click one of the examples below. Each row in the chart is one output wire of the adder. The horizontal axis is time, measured in units of “the time one gate takes to flip.” The adder starts at 0 + 0, and at time 0 it switches to your two numbers. Watch when each wire last flips (the red dot). {#ch4.model.how .how}
:::

::: strings
ch4.a: A
ch4.b: B
ch4.replay: Replay
ch4.cvLabel: How each output wire of the 8-bit adder changes over time
ch4.leg.one: This wire is 1
ch4.leg.zero: This wire is 0
ch4.leg.last: Last flip
ch4.r.sum: Sum
ch4.r.chain: Longest carry chain
ch4.r.settle: Time when the answer settles
:::

::: prose ch4-3
### Try all 65,536 additions {#ch4.sweep.title}

This chart starts calculating when you see it. Every pair of numbers from 0 to 255 is sent through the same adder, and the chart records how long the longest carry chain is and when the answer settles. The bigger the dot, the more additions land there. {#ch4.sweep.how .how}
:::

::: strings
ch4.sweepLabel: Longest carry chain and settling time for all additions
ch4.r.swept: Additions checked (65,536 pairs in total)
ch4.r.worst: Slowest case
ch4.r.worstN: Additions as slow as the slowest
:::

::: prose ch4-4
This is called a **ripple-carry adder**: the carry moves like a wave, one column at a time, from right to left. In our construction, each column the carry passes through costs 4 gates. The longest signal path through the whole circuit is called the **critical path**, and it determines how fast this adder can ever run. Remember the number 32: it comes back in Chapter 7, when we ask how fast the clock can tick. {#ch4.p4}

The model assumes every gate flip takes exactly one unit of time, while real gates vary. Our full adder is built honestly from “two half adders plus an OR gate,” sharing no gates. A more economical design needs only 9 NAND gates, and the carry passes through only 2 gates per column. Real chips also use “carry lookahead” to work out carries in advance; see Chapter 11, and for how it is done, <a href="../../foundations/from-truth-tables-to-an-alu/#ch5">How an ALU Works, chapter 5</a>. {#ch4.limit .take}
:::

::: strings
ch4.cv.t: Time (gate delays) →
ch4.cv.cout: Carry out
ch4.sum: {dec}
ch4.sumOver: {dec} (9th bit overflows)
ch4.chain: {k} columns
ch4.settle: {t} gate delays
ch4.say.chain0: {a} + {b}: no column has two 1s, so no carry is produced. Each column works on its own, and everything settles by gate delay {t}.
ch4.say.chain: {a} + {b}: the longest carry starts in the column that produces it and travels through {k} columns. Each extra column adds a few gates of waiting, and the answer finally settles at gate delay <em>{t}</em>. Until then, the numbers on the output wires are wrong.
ch4.sw.x: Longest carry chain (columns) →
ch4.sw.y: ↑ gate delays to settle
ch4.swept: {n}
ch4.worst: {t} gate delays
ch4.worstN: {n} pairs
ch4.say.sweeping: Calculating… {n} pairs done so far.
ch4.say.swept: All done. The dots line up on a diagonal: each extra column in the carry chain adds about 4 gate delays of waiting. The slowest additions are the ones where the carry runs through all 8 columns, which take <em>{t}</em> gate delays. Only <em>{n}</em> of the 65,536 pairs do this. But the adder must always allow time for the slowest case, because it cannot know in advance whether this time is one of them.
:::

::: prose ch5
Subtracting a number is the same as adding its “bitwise inverse plus 1.” The same adder becomes a subtractor with one extra control wire. {#ch5.law .law}

On a clock face, going back 3 hours from 5 o'clock and going forward 9 hours land the hands in the same place, because the face has only 12 positions and a full lap returns you to where you started. Eight switches also have only 256 patterns, and adding 1 to 255 returns to 0 (you saw this in Chapter 3). So “subtract 3” can be replaced by “add 253”: on a circle of 256 positions, both land on the same spot. {#ch5.p1}

Where does 253 come from? 256 − 3. Flip all eight bits of 3 to get 255 − 3 = 252, then add 1 to get 253. Flipping a bit is exactly what XOR does: XOR with 1 flips a bit, and XOR with 0 leaves it alone. So put an XOR gate in front of each B input, with its other end connected to a “subtract” control wire. The same wire also feeds the carry input of the rightmost column, supplying the “plus 1.” The 8 XOR gates add 32 NAND gates, and an overflow detector with 4 NAND gates is added on top, making the complete adder-subtractor 156 NAND gates. {#ch5.p2}
:::

::: prose ch5-2
### The same adder, on a circle of 256 {#ch5.model.title}

Drag A and B, and switch between “add” and “subtract.” The 256 positions on the circle are every possible pattern of the 8 switches. See which position the result lands on, and what that same position means under the two readings. {#ch5.model.how .how}
:::

::: strings
ch5.a: A
ch5.b: B
ch5.mode: Operation
ch5.add: Add
ch5.sub: Subtract
ch5.cvLabel: Circle of 256 bit patterns, marking the positions of A and the result
ch5.leg.a: Position of A
ch5.leg.r: Position of result
ch5.r.u: Result read as a number from 0 to 255
ch5.r.s: Result read as a number from −128 to 127
ch5.r.v: Does the signed reading overflow
:::

::: prose ch5-3
Reading 128 through 255 on the left half of the circle as −128 through −1 is called **two's complement**. Any number whose top bit is 1 is negative. The advantage is that the adder never needs to know which reading you are using. The bit pattern produced by 5 − 7 is 1111 1110. Read as unsigned, it is 254; read as signed, it is −2. Both are correct, depending on how you read it. The drawback is that the space is limited: 100 + 100 gives −56 in the signed reading, because 200 is beyond 127. An ordinary number line is infinitely long, but here the numbers have to live on a circle. {#ch5.p3}

Overflow detection only tells you that something went wrong. It does not fix anything automatically. How a program handles overflow is up to the person who writes it. Many languages do nothing by default and let the value wrap around quietly. {#ch5.limit .take}

Related on this site: <a href="../../../math/arithmetic/negative-numbers/">Negative Numbers · The World Below Zero</a> {#ch5.see .see}
:::

::: strings
ch5.row.a: A
ch5.row.bx: B as fed into the adder
ch5.row.r: Result
ch5.cv.top: 0
ch5.say.sub: Computing {a} − {b}: each bit of B is flipped to {bx}, and the carry input adds 1. The bit pattern of the result can be read as <em>{u}</em>, or as <em>{s}</em>. {tail}
ch5.say.add: Computing {a} + {b}: the bit pattern of the result can be read as <em>{u}</em>, or as <em>{s}</em>. {tail}
ch5.tail.ok: The signed reading does not cross the gap between 127 and −128.
ch5.tail.over: The signed reading crosses the gap between 127 and −128: two positive numbers added to a negative one, or two negative numbers added to a positive one. This is overflow, and the circuit reports it with an XOR gate.
:::

::: prose ch6
Connect a gate's output back to its own input, and the circuit can remember something that has already happened. {#ch6.law .law}

Every circuit so far has no memory: when the inputs change, the outputs follow, and nothing is left behind to show what happened before. An elevator call button is different. You press it, let go, and the light stays on until the elevator comes. It remembers that someone pressed it. {#ch6.p1}

The trick is to make a loop. Take two NAND gates and connect each one's output to the other's input. If the top gate outputs 1, it makes the bottom gate output 0, and that 0 keeps the top at 1. The two states hold each other up, and they stay that way without any outside force. The other case (top 0, bottom 1) is equally stable. Two stable states are exactly enough to store one bit. Add two NOT gates at the entrances: **S** (set) pushes it to 1, and **R** (reset) pushes it to 0. That is 4 NAND gates in total. {#ch6.p2}
:::

::: prose ch6-2
### Two cross-coupled NAND gates {#ch6.model.title}

Press S and release it, and check whether Q is still 1; then press R. Then try “press both, then release both,” under both the “identical gates” and the “real gates” settings. Each tick in the chart is one unit of time; here each gate takes 2 ticks to flip. {#ch6.model.how .how}
:::

::: strings
ch6.svgLabel: Latch made from two NAND gates chained head to tail
ch6.cvLabel: Waveforms of S, R, Q, and Q-bar
ch6.s: Hold S
ch6.r: Hold R
ch6.both: Press both, then release both
ch6.mode: Gates
ch6.ideal: Identical
ch6.real: Real (varying speeds)
ch6.step: Advance 1 tick
ch6.r.q: Q (the remembered bit)
ch6.r.qn: <span class="ovl">Q</span> (should be the opposite of Q)
ch6.r.since: Since the last change
:::

::: prose ch6-3
This circuit is called an **SR latch**, and it is the starting point of all memory. When two inputs are released at the same time, you see a race: both gates try to win, and the result depends on which one is a little faster. In the “real” setting, I gave each gate a small random variation in speed, so it always settles to one side, but the time it takes is unpredictable. I ran 2,000 simulations: nearly half settled within 4 ticks, but about 1 in every 100 took more than 25 ticks, and there is no upper bound that guarantees it will ever stop. Engineers call this state of hovering between two values **metastability**. The remedy is not to eliminate it, but to keep the circuit away from forbidden inputs, or to wait a little longer before reading the result. {#ch6.p3}

Real metastability is an analog voltage stuck between 0 and 1. Here we can only show its shadow, with 0 and 1 flipping back and forth. The random speed variation is my simplification: on each tick, a gate that should flip has a one-in-five chance of being one tick late. {#ch6.limit .take}
:::

::: strings
ch6.since: {n} ticks
ch6.cv.t: Time (ticks) →
ch6.say.hold: S and R are both released, and the circuit remembers <em>{q}</em>. No input is pushing it; the two gates hold each other up.
ch6.say.set: S is held: Q is pushed to 1. After S is released, it keeps remembering 1.
ch6.say.reset: R is held: Q is pushed to 0. After R is released, it keeps remembering 0.
ch6.say.both: S and R are held together: Q and <span class="ovl">Q</span> are both pushed to 1. They should be opposites, but now the circuit is storing something that is not a valid bit. This input combination is forbidden.
ch6.say.osc: S and R are released on the same tick. Both gates need to return to “I am 1, you are 0,” but they are equally fast, so they flip to 0 together, then back to 1 together, and have flipped back and forth {n} times already. With identical gates, this would go on forever.
ch6.say.resolved: After S and R were released together, the circuit flipped back and forth a few times and settled at tick {t} with Q = <em>{q}</em>. Which side it lands on depends on which gate happened to be a little faster this time.
ch6.since.one: {n} tick
ch6.say.osc.one: S and R are released on the same tick. Both gates need to return to “I am 1, you are 0,” but they are equally fast, so they flip to 0 together, then back to 1 together, and have flipped back and forth {n} time already. With identical gates, this would go on forever.
:::

::: prose ch7
If every storage element takes in a new value only at the instant the clock rises, the state can advance one beat at a time. How fast the clock can tick is set by the longest signal path. {#ch7.law .law}

In a dragon-boat race, the drummer beats once and everyone paddles once. No one waits for the person in front to finish, and no one gets ahead of the drumbeat. The **clock** in a computer is that drum: one wire steadily switches between 0 and 1, and every storage element records its new value only at the moment the clock rises from 0 to 1. {#ch7.p1}

First, modify the latch from the last chapter: replace the two NOT gates at the entrance with two NAND gates, so that they let the data line D in only when an “enable” line is 1, sending D through one path and its inverse through the other. This is a D latch, and it still uses 4 NAND gates. When the enable line is 1, it copies D; when it is 0, it holds. Chain two D latches head to tail, one listening while the clock is 0 and the other listening while it is 1. Then there is always one gate closed in between, and data can pass through only at the instant the clock rises. This is called a **D flip-flop**. Lining up eight flip-flops gives a **register**, which stores an 8-bit number. {#ch7.p2}

Now connect the register's output to the adder from Chapter 4, fix the other addend at 1, and feed the adder's sum back into the register's input. Each time the drum beats, the register takes in “itself + 1”: that is a **counter**. It has 185 NAND gates in total: 120 for the adder, 64 for the eight flip-flops, and one that inverts the clock for them to share. The row of lamps at the top of the page is this counter. {#ch7.p3}
:::

::: prose ch7-2
### Register + adder + clock {#ch7.model.title}

The top row is the clock, and the eight rows below are the register's eight bits (b0 is the lowest bit). Drag “Clock period” to make the drum beat faster and check whether the count is still correct. “Jump to 120” saves you a long wait and shows what happens when it counts past 126 and 127. {#ch7.model.how .how}
:::

::: strings
ch7.cvLabel: Waveforms of the clock and each bit of the counter
ch7.period: Clock period
ch7.speed: Simulation speed
ch7.step: Run one cycle
ch7.load: Jump to 120
ch7.reset: Reset to 0
ch7.r.val: Number in the register
ch7.r.edges: Clock rising edges
ch7.r.wrong: Times it was not exactly +1
:::

::: prose ch7-3
This counter always counts correctly when the clock period is at least 36 gate delays: the test runs every period from 36 to 60 through four full laps (1,024 counts). Shrink the period to 34, and after it counts to 126 it jumps to 255. Oddly, 126 + 1 does not need a carry at all. The problem is that the adder is reworking its answer from the previous 125 + 1: the carry left over from last time has not fully cleared, so a false carry runs left through the string of 1s in 0111 1110. The output flickers between 127 and 125, 123, 119, 111, 95, 63 and 255, and only settles on 127 at gate delay 30. The clock happens to rise while it is showing 255 and has not yet fallen back to 127, and the register accepts that halfway value as real. So one beat must wait not only for the real carry, but for all these false signals to die down. In this counter the adder's slowest rework is from 253 + 1 to 254 + 1 (and the one right after it), which takes 31 gate delays; with the second addend fixed at 1, it never meets the 32-delay additions of Chapter 4. The 5 delays between 31 and 36 are spent in the flip-flops: a new value has to pass through a flip-flop before the adder can see it, and the finished sum needs a few ticks to be caught firmly by the next flip-flop. Even at 36 and 38, the top bit b7 still flashes once just after a few clock edges (a spike one tick wide in the waveform), because the first latch of the flip-flop was still changing at that instant and only the small speed difference between its two gates lets it fall back to the right side. From 40 up, even that flash is gone. This is why a chip's **clock speed** has an upper limit: one beat must cover the longest path between two storage elements, with some margin to spare. {#ch7.p4}

In the model all gates are equally fast except in one place, and the clock is perfectly regular. The exception: of the two cross-coupled gates in each D latch, I made one a tick slower, because two real gates are never exactly alike. If they were identical, a latch caught mid-change by the clock would flip back and forth forever, as in Chapter 6. In real chips, wires differ in length and the clock reaches different places at different times, so designers check every path under the worst temperature and voltage. {#ch7.limit .take}
:::

::: strings
ch7.periodOut: {p} gate delays
ch7.speedOut: {v} ticks/s
ch7.val: {dec}
ch7.cv.t: Time →
ch7.say.ok: The clock period is {p} gate delays. Each time the clock rises, the adder has already worked out “current value + 1,” so the register takes in the right value every time.
ch7.say.okFast: The clock period is {p} gate delays, only a little longer than the 32 the adder needs in the worst case. So far every count is correct. Try shortening it a bit more, or press “Jump to 120” to watch what happens as it counts past 126 and 127.
ch7.say.wrong: The clock period is {p} gate delays, which is too fast. The register went from <em>{from}</em> to <em>{to}</em> instead of {next}: the adder's output had not settled when the drum beat, so the register took in a value that flashed by midway.
ch7.say.risky: The clock period is {p} gate delays, which is now no longer than the 32 the adder needs in the worst case. Nothing has gone wrong yet, only because the especially slow additions have not come up yet.
:::

::: prose ch8
A control wire decides which answer gets through. The circuit computes every answer, then picks one to send out. {#ch8.law .law}

A railway switch does not decide how fast a train goes, only which track it takes. Circuits have switches too, called **multiplexers**: two data lines and one control line. When the control line is 0, the first data line passes through; when it is 1, the second does. It uses 4 NAND gates: a NOT gate inverts the control line, two NAND gates each handle one path, and a final NAND gate merges the two paths. {#ch8.p1}

Put the multiplexer together with the earlier parts: the adder-subtractor from Chapter 5 (without its overflow detector), eight AND gates, eight OR gates, and two levels of selectors after each bit. Two control lines give four combinations, which select A + B, A − B, A AND B, or A OR B. This unit is called an **arithmetic logic unit** (ALU). It sends out two more wires: **Z**, whether the result is all 0s, and **C**, whether the leftmost column produced a carry. The whole ALU has 281 NAND gates. {#ch8.p2}
:::

::: prose ch8-2
### An 8-bit arithmetic logic unit {#ch8.model.title}

Choose an operation, and see which row of the table is selected and sent out. The other rows are also being computed all the time, but they are not chosen. Then choose “subtract,” drag A and B to be equal, and then make A larger or smaller than B to see how Z and C change. {#ch8.model.how .how}
:::

::: strings
ch8.a: A
ch8.b: B
ch8.op: Control lines select
ch8.r.res: Result
ch8.r.z: Z: result is all 0s
ch8.r.c: C: carry from the top bit
:::

::: prose ch8-3
This last step matters. A computer has no dedicated “comparator.” Comparison is subtraction, and then you look at the Z and C wires. The machine in the next chapter uses Z to decide whether to jump back and do the work again. {#ch8.p3}

A real ALU also does shifts, XORs, multiplication, and more, and has more flags (such as sign and overflow). The principle is the same: compute everything, then let a selector pick one. For an ALU with eight operations and three flags, see <a href="../../foundations/from-truth-tables-to-an-alu/#ch7">How an ALU Works, chapter 7</a>. {#ch8.limit .take}
:::

::: strings
ch8.op.0: Add
ch8.op.1: Subtract
ch8.op.2: AND
ch8.op.3: OR
ch8.row.a: A
ch8.row.b: B
ch8.row.arith: Output of the adder-subtractor
ch8.row.and: A AND B (bit by bit)
ch8.row.or: A OR B (bit by bit)
ch8.row.res: Result sent out
ch8.say.sub: Computing A − B. {cmp}
ch8.cmp.eq: A and B are equal, so the difference is 0, and <em>Z = 1</em>. Comparing two numbers for equality means subtracting and then checking Z.
ch8.cmp.gt: A is larger than B, so the difference is not 0, and Z = 0. No borrow was taken from a higher bit, so <em>C = 1</em>. C tells you that A ≥ B.
ch8.cmp.lt: A is smaller than B: Z = 0, and <em>C = 0</em>, which means a borrow happened. Comparing sizes is also done by subtracting and then reading the flags.
ch8.say.add: Computing A + B. {c}
ch8.add.c1: The sum is greater than 255, so C = 1: the 9th bit was lost.
ch8.add.c0: The sum does not exceed 255, so C = 0.
ch8.say.logic: Computing bitwise “{op}”: each column works on its own, with no carry. The adder-subtractor row is still being computed too, but the selector does not let it out.
:::

::: prose ch9
An instruction is also just a number stored in memory. The machine repeats three steps: fetch a number from an address, read it as an instruction, and carry it out. {#ch9.law .law}

A knitter follows a pattern one row at a time; a player piano strikes one key for each hole in the paper roll. The paper roll is the program, and the machine only needs to know where it is reading right now. Our machine has a 4-bit **program counter**, which records the address of the next instruction; after each instruction is fetched, it adds 1. This +1 uses the adder from Chapter 4, just four columns wide. There really was a loom that wove patterns from punched cards; for whether it was a computer, see [[how-knitting-and-weaving-work#ch9|Knitting vs Weaving, chapter 9]]. {#ch9.p1}

Memory has 16 cells, each 8 bits. One instruction occupies one cell: the top 4 bits say what to do, and the bottom 4 bits give an address. The machine also has an 8-bit register called A, which holds the number being worked on. All arithmetic goes through the ALU from the previous chapter. Seven instructions: {#ch9.p2}
:::

::: strings
ch9.op.load: <code>LOAD a</code>: put the number at address a into A (through the ALU, which also sets Z)
ch9.op.store: <code>STORE a</code>: write A to address a
ch9.op.add: <code>ADD a</code>: A ← A + the number at address a
ch9.op.sub: <code>SUB a</code>: A ← A − the number at address a
ch9.op.jmp: <code>JMP a</code>: the next instruction is fetched from address a
ch9.op.jz: <code>JZ a</code>: if the last result was 0 (Z = 1), go to address a; otherwise continue to the next one
ch9.op.halt: <code>HALT</code>: stop (opcode 0000, so empty memory is all HALTs)
:::

::: prose ch9-2
### A machine with sixteen bytes {#ch9.model.title}

The default program computes x × y: it adds x into address 14, y times. The “countdown” program subtracts 1 from y in address 13 over and over, stopping at 0. Press “Step” to run one instruction, or “Run.” Changing x or y writes them into addresses 12 and 13 and starts over. Click any memory cell to rewrite it below, including the program itself. {#ch9.model.how .how}
:::

::: strings
ch9.x: x (address 12)
ch9.y: y (address 13)
ch9.step: Step
ch9.reset: Start over
ch9.preset.mul: Program: multiply
ch9.preset.cd: Program: countdown
ch9.ed.op: Instruction
ch9.ed.addr: Address
ch9.ed.write: Write instruction
ch9.ed.raw: Or enter a raw number from 0–255
ch9.ed.writeRaw: Write this number
ch9.r.pc: Program counter (where the next one is)
ch9.r.ir: Instruction just fetched
ch9.r.a: Register A
ch9.r.z: Z flag
ch9.r.steps: Instructions run
ch9.r.out: Number at address 14
ch9.speed: Run speed
:::

::: prose ch9-3
The default 6 × 7 runs 59 instructions in total and gives 42. Swap to 7 × 6, the answer is the same, but it takes only 51 instructions: the loop runs 8 instructions per lap, and the number of laps is y, so the total is 8y + 3, regardless of x. Try 20 × 13: the answer is 4, because 260 does not fit in 8 switches and wraps around, the same circle from Chapter 5. {#ch9.p3}

Notice that the program and the data in memory look exactly alike: they are all 8-bit numbers. The <code>LOAD 13</code> at address 0, read as a number, is 29. Conversely, if x happens to be 29, then the value at address 12, read as an instruction, is <code>LOAD 13</code>. Storing instructions as data is called the **stored-program** design. It is usually credited to von Neumann, because the 1945 EDVAC report, which bore only his name, was the first to write it down; Eckert and Mauchly had already been designing such a machine before that, and the credit is still disputed. It means switching to a different program only requires writing a few numbers into memory, with no rewiring. It also lets a program rewrite itself, which is both its power and the source of many security holes. {#ch9.p4}

In this machine, only the ALU and the program counter's +1 are simulated gate by gate. Everything else is simulated by its behavior: memory, register A, the program counter and the Z flag are just numbers kept by the code, not flip-flops from Chapter 7, and they do not follow any clock timing; the decoder that “understands” instructions and the selector that rewrites the program counter on a jump are behavioral too. If the 16-byte memory were built from the D latches of Chapter 7, it would take 128 latches and 512 NAND gates, plus selector circuits to find the right cell by address. Nothing in that is new in principle. {#ch9.limit .take}
:::

::: strings
ch9.speedOut: {v} instructions/s
ch9.data: data
ch9.cellAria: Address {a}: {text}
ch9.ed.title: Rewrite address {a} (currently {byte})
ch9.say.start: Ready. The program counter points to address 0.
ch9.say.LOAD: Fetch <em>LOAD {addr}</em> from address {at}: put the {x} from address {addr} into A. {z}
ch9.say.STORE: Fetch <em>STORE {addr}</em> from address {at}: write the {acc} in A to address {addr}.
ch9.say.ADD: Fetch <em>ADD {addr}</em> from address {at}: A plus the {x} at address {addr} gives {acc}. {z}
ch9.say.SUB: Fetch <em>SUB {addr}</em> from address {at}: A minus the {x} at address {addr} gives {acc}. {z}
ch9.say.JMP: Fetch <em>JMP {addr}</em> from address {at}: the program counter is set to {addr}, so it jumps back.
ch9.say.JZ1: Fetch <em>JZ {addr}</em> from address {at}: Z = 1, the last result was 0, so it jumps to address {addr}.
ch9.say.JZ0: Fetch <em>JZ {addr}</em> from address {at}: Z = 0, so it does not jump and continues to the next cell.
ch9.say.HALT: Fetch <em>HALT</em> from address {at}: stop. A total of {n} instructions were run.
ch9.say.unknown: Fetch {byte} from address {at}: the top 4 bits are not any of the seven instructions, so the machine stopped.
ch9.say.limit: {n} instructions have run without a halt, so I paused it for you. The program may be stuck in a loop it cannot get out of.
ch9.z1: The result is 0, so Z = 1.
ch9.z0: Z = 0.
ch9.say.HALT.one: Fetch <em>HALT</em> from address {at}: stop. A total of {n} instruction was run.
:::

::: prose ch10
A finite number of switches can represent only a finite set of numbers. Every other number is rounded to the nearest one that can be represented, and the error hides in that step. {#ch10.law .law}

Written in decimal, 1/3 is 0.333…, which never ends; the amount you are off depends on where you stop. In binary, 1/10 also never ends: 0.000110011001100…, with 0011 repeating forever. So when a computer stores 0.1, what it stores is the closest number to 0.1 that the switches can hold, which is a little above or below 0.1. {#ch10.p1}

The common format for storing decimals is called **floating-point**, and like scientific notation, it has three parts: one sign bit, an exponent (where the decimal point goes), and a **mantissa** (the significant digits). The default double in most programming languages uses 64 switches: 1 sign bit, 11 exponent bits, and 52 mantissa bits. The model below fixes the exponent at 11 bits, but you can change the number of mantissa bits. {#ch10.p2}
:::

::: prose ch10-2
### Storing 0.1 and 0.2 in limited switches {#ch10.model.title}

Drag the number of mantissa bits to see what a and b are stored as, and whether the machine's a + b is the same as the number nearest the true answer. The chart below works it out for every value from 2 to 52 bits. You can also try other decimals. {#ch10.model.how .how}
:::

::: strings
ch10.aLabel: First decimal a
ch10.bLabel: Second decimal b
ch10.m: Mantissa bits
ch10.cvLabel: Whether a + b equals the nearest representable number, for different mantissa lengths
ch10.leg.eq: Same
ch10.leg.ne: Different (height = cells off)
ch10.r.eq: Does the machine's a + b equal the nearest number
ch10.r.count: Widths from 2 to 52 bits that come out equal
:::

::: prose ch10-3
At 52 bits, 0.1 is actually stored as 0.1000000000000000055511151231257827021181583404541015625. Drag the slider and you will notice a pattern that seems to make no sense: for the pair 0.1 + 0.2, between 2 and 52 bits, the two sides are equal when the number of mantissa bits is odd and not equal when it is even; they are equal at 23 bits (the mantissa length of a float) and not equal at 52. The odd–even pattern belongs to this pair only: with 0.1 + 0.4 the two sides are equal at every width, and with 0.3 + 0.6 at none. Whether they match depends on where the rounding cuts into the repeating 0011, and there is no general rule to memorize. The only thing worth remembering is this: **do not test decimals for exact equality**. {#ch10.p3}

The floating-point adder itself is built from the parts we already have: shifts to align the decimal point, an adder for the mantissas, and some AND and OR gates for rounding. Here we do not simulate it gate by gate; we only compute the result it should produce, using exact integer arithmetic. {#ch10.limit .take}

Related on this site: <a href="../how-a-cpu-does-math/#ch1">How a CPU Does Math: Real Numbers, and Many at Once</a> (how a float's bits are laid out, the rounding modes, subnormals, FMA, and the 8-bit floats AI uses) {#ch10.see .see}
:::

::: strings
ch10.mOut: {m} bits
ch10.row.a: a = {v} stored as
ch10.row.b: b = {v} stored as
ch10.row.sum: Machine's a + b
ch10.row.c: Nearest representable number to the true sum {c}
ch10.exact: which is exactly
ch10.bitsCap: sign · exponent · mantissa
ch10.cv.x: Mantissa bits →
ch10.cv.y: ↑ cells off
ch10.count: {n} / 51
ch10.bad: Please enter 0 or a positive decimal, such as 0.1.
ch10.say.eq: With {m} mantissa bits, the machine's a + b is exactly the number nearest {c}, so the “equal” check comes out true.
ch10.say.ne: With {m} mantissa bits, the machine's a + b is <em>{k}</em> cells {dir} the representable number nearest {c}. a and b were each rounded when stored, and the sum was rounded again; the three errors did not cancel.
ch10.dir.up: above
ch10.dir.down: below
ch10.say.ne52: With 52 mantissa bits, this is a double. The machine computes 0.3000000000000000444…, and the double nearest 0.3 is 0.2999999999999999888…, one cell away. This is why many languages print 0.30000000000000004.
:::

::: prose ch11
A real chip has no new principle, only far more of the same switches, plus ways to shorten the longest path and bring data closer to where it is computed. {#ch11.law .law}

Looking back, here is everything we built. Each number below is a count of the gates in circuits the page's code actually constructed. The memory and registers in the last row were built from Chapter 7's latches and flip-flops just to be counted; the machine in Chapter 9 does not run them gate by gate. {#ch11.p1}
:::

::: prose ch11-2
This little machine is about {m} NAND gates. At 4 transistors per CMOS NAND gate, that is about {t} transistors, the same order of magnitude as the 2,300 in Intel's 4004 from 1971. Apple's M1 chip from 2020 has 16 billion transistors, roughly {r} times this little machine. Most of the extra switches go to a few things, and you have already seen the seed of each one: {#ch11.p2}

- **Pipelining.** Chapter 7 said that one tick must cover the longest path between two stores. So insert extra registers in the middle of a long path and cut it into stages: each stage is shorter, so the drum can beat faster. An instruction takes several ticks to pass through, but several instructions are in different stages at once. {#ch11.scale.pipe}
- **Carry lookahead.** The 32 gate delays in Chapter 4 come from carries moving one column at a time. Spend some more gates to compute, directly from each column's inputs, in advance whether each column will receive a carry. The longest path then shrinks from “proportional to the number of bits” to “proportional to the logarithm of the number of bits.” {#ch11.scale.carry}
- **Cache.** Large memory is far from the computing units, and a read takes many beats to arrive (a read from main memory takes roughly 60 to 100 nanoseconds, which on a chip ticking billions of times a second is hundreds of clock cycles; this is only an order of magnitude). So a small, very fast memory sits nearby and keeps the data used most recently. It is still built from latch-like circuits, just placed close by. {#ch11.scale.cache}
- **Many copies.** Several cores, wider registers (64 bits), and units that process a group of numbers at once. All of these simply arrange many copies of the same parts. {#ch11.scale.many}

So the answer to “how can a computer do arithmetic” is complete: switches make gates, gates make adders and latches, latches with a clock make registers, and registers, the ALU, and memory make a machine that does what its instructions say. Each layer is just the next layer's parts wired together in a new way. {#ch11.p3}
:::

### Four things to take away {#ch11.use.title}

::: prose ch11-3
- **Integers have a fixed width.** A number out of range does not raise an error; it wraps around (Chapters 3 and 5). Many older systems store the count of seconds since January 1, 1970 in a signed 32-bit integer. It can count only up to 2³¹ − 1 seconds, which is {date}. Before using a number, ask: how many bits is this stored in? {#ch11.use.1}
- **Decimals are approximations.** When comparing two decimals, ask whether their difference is small enough, not whether they are equal. For values like money, which must be exact to the cent, store them as integers counting cents (Chapter 10). {#ch11.use.2}
- **Speed is set by the longest chain.** In any system, no matter how fast the average case is, time must be allowed for the worst case (Chapters 4 and 7). To make it faster, find the longest path and cut it short. {#ch11.use.3}
- **There is no magic.** The next time you see “the computer does something,” ask how it breaks down: which switches are on and off at the end? There is always an answer. It just has a lot of layers. {#ch11.use.4}

In one sentence: a switch can press another switch; pressing *AND, OR, and NOT* together builds *addition*; an output wired back to its input gives *memory*; add the drum of a *clock* and a *counter* that points to the next instruction, and switches can work through a *program* one step at a time. {#ch11.sum .sum tag=div}
:::

### Related pages on this site {#ch11.links.title}

::: prose ch11-4
{.links}
- <a href="../../../math/arithmetic/place-value/">Place Value &amp; the Counting Frame</a>: carrying at ten in decimal is the same thing as carrying at two in Chapter 3. {#ch11.links.1}
- <a href="../../../math/arithmetic/negative-numbers/">Negative Numbers</a>: negatives on an infinitely long number line, compared with the 256-position circle in Chapter 5. {#ch11.links.2}
- <a href="../../../probability/stochastic/entropy/">Entropy</a>: why a yes-or-no switch became the unit of information, the bit. {#ch11.links.3}
- <a href="../../../computing/algorithms/hashing/">Hashing</a>: compressing any input into a fixed number of bits, once again running into the fact that a switch count is finite. {#ch11.links.4}
:::

::: strings
ch11.l.nand: NAND gate (two normally closed switches in parallel)
ch11.l.xor: XOR gate
ch11.l.fa: Full adder
ch11.l.adder: 8-bit adder
ch11.l.addsub: 8-bit adder-subtractor (with overflow detection)
ch11.l.latch: SR latch / D latch
ch11.l.dff: D flip-flop (with one inverted clock)
ch11.l.counter: 8-bit counter
ch11.l.alu: 8-bit arithmetic logic unit
ch11.l.machine: The whole 16-byte toy machine (ALU, program-counter adder, memory, 21 register bits; instruction decoder and memory address selection not included)
ch11.l.unit: {n} NAND gates
ch11.date: {hms} UTC on {monEn} {d}, {y}
ch11.l.unit.one: {n} NAND gate
:::

::: prose footer
How a Pile of Switches Learned to Do Arithmetic · <a href="../../../">knowledge.integ.life</a><br>Simulated gate by gate: the universality of the NAND gate, the ripple-carry adder, the two's-complement adder-subtractor, the SR latch, the master-slave D flip-flop, the multiplexer and ALU, and the toy machine's ALU and program-counter adder. Chapter 1 is a switch-level model; the toy machine's memory, registers and instruction decoder are behavioral; IEEE 754-style floating-point rounding (round to nearest, ties to even) is computed with exact integer arithmetic. Most gate delays are one unit (in Chapter 6 each gate takes 2 ticks; in Chapter 7 one gate in each latch is one tick slower), a simplification for teaching. For the sources of the real-world figures (Intel 4004, Apple M1 and A14, Shannon's 1937 thesis, transistors per CMOS NAND gate, main-memory latency, the stored-program credit), see BRIEF.md in this page's directory. {#footer .wrap tag=div}
:::

::: strings
ui.play: Play
ui.pause: Pause
ui.yes: Yes
ui.no: No
gate.AND: AND
gate.OR: OR
gate.NAND: NAND
gate.NOR: NOR
gate.XOR: XOR
gate.NOT: NOT
gate.A_NOT_B: A AND NOT B
gate.B_NOT_A: B AND NOT A
gate.A_OR_NOT_B: A OR NOT B
gate.B_OR_NOT_A: B OR NOT A
gate.desc.AND: The lamp is on only when both are pressed. That is the bank vault's two keys.
gate.desc.OR: The lamp is on when either one is pressed. That is the car's dome light.
gate.desc.NAND: The lamp is off only when both are pressed, and on at all other times. It is the opposite of AND. You will need it in the next chapter, so remember this wiring: two normally closed switches in parallel.
gate.desc.NOR: The lamp is on only when neither is pressed. It is the opposite of OR.
gate.desc.A_NOT_B: The lamp is on only when A is pressed and B is not.
gate.desc.B_NOT_A: The lamp is on only when B is pressed and A is not.
gate.desc.A_OR_NOT_B: The lamp is off only when B is pressed and A is not.
gate.desc.B_OR_NOT_A: The lamp is off only when A is pressed and B is not.
:::
