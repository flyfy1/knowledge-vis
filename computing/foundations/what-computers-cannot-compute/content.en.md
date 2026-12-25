---
lang: en
title: What Computing Is, and What Can Never Be Computed · a hands-on essay
desc: Six rungs down, we have built a machine. Could a different design build a stronger one? Is there a question that is not merely slow but that no machine can ever answer? Starting from Turing's 1936 tape machine, this essay writes a few Turing machines by hand, then covers the universal machine and the stored program, a computer with a single instruction, the Church–Turing thesis, the diagonal argument, a complete proof that the halting problem has no solution, Rice's theorem and why no virus scanner can be perfect, the busy beaver and BB(5), settled in 2024, Gödel, and open puzzles such as the Collatz conjecture. Six hands-on models; every machine really runs on the page.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.steps: {v} steps
u.cells: {v} cells
u.n: {v}
u.ms: {v} ms
na: —
halt: halts
loop: runs on
unk: ?
g.est: Established
g.dem: Demonstrated
g.claim: Claimed
:::

# What Computing Is, and What Can Never Be Computed {#hero}

::: strings
kicker: Computing · First Principles · Rung 7 of 8
:::

Six rungs down, we have built a machine. Could a different design build a stronger one?<br>Is there a question that is not merely slow, but that no machine can ever answer? {.sub}

The phone in your pocket is faster than the supercomputers of thirty years ago, and a single data centre does more arithmetic in a second than every human who ever lived has done by hand. It is easy to assume that whatever we cannot compute today is only waiting for faster hardware. This essay is about something that runs against that intuition: **there are questions that no machine will ever answer, however fast, however much memory it has and whatever it is built from; and this can be proved, as firmly as a theorem in geometry.** Chapters 1 and 2 say what "computing" actually is: the tape, head and rule table Turing proposed in 1936, and a few such machines written by hand. Chapters 3 and 4 tell two surprising facts: one machine can imitate every machine, and every reasonable way of building a computer ends up computing exactly the same things. Chapter 5 shows that infinities come in different sizes, and chapter 6 uses that idea to prove, without skipping a step, that the halting problem has no solution. Chapter 7 draws out the consequences: why no virus scanner or bug finder can be perfect. Chapter 8 is about the busy beaver, a sequence that grows faster than anything computable and whose fifth term was settled only in 2024. Chapter 9 clears up common misunderstandings and brings in Gödel. Chapter 10 is the frontier, and chapter 11 gives three questions to ask whenever someone says their tool can prove code safe. {.lead}

This is the seventh of eight essays in the series "Computing from First Principles". The earlier rungs built, from bits (*How Everything Becomes Zeros and Ones*) and transistors and logic gates (*How a Transistor Becomes a Logic Gate*) upwards, a machine that runs programs; this one turns round and asks whether what such a machine can do has an edge. You need no programming experience, only the idea that a program is a list of instructions carried out in order; the proof in chapter 6 asks for some patience, but every step is written out. A few topics are covered in more depth elsewhere on the site and only touched on here: the stored program and the fetch–execute cycle in [[switches-that-compute#ch9|chapter 9 of *How a Pile of Switches Learned to Do Arithmetic*]]; building every logic circuit from NAND gates alone in [[switches-that-compute#ch2|chapter 2 of the same essay]]; what quantum computers can and cannot speed up in [[what-quantum-computers-do#ch8|chapter 8 of *What Quantum Computers Can Actually Do*]]; how "slow" is measured in [[concept:big-o-notation]]. This essay was written by an AI. Every model is a real machine: the Turing machines, the one-instruction computer and the forty-odd thousand small machines on this page all run step by step in your browser, and every step count and tally in the text is computed by the page's own code. Real-world dates and records were written from the author's knowledge and not re-checked one by one; the sources are listed at the foot of the page. The last paragraph of each chapter says what the model leaves out. {.note}

## 1936: what does "computing mechanically" mean? {#ch1}

::: strings
toc: What "mechanical" means
:::

"Following rules mechanically" can be defined exactly: an unbounded tape divided into cells, a head that looks at one cell at a time, and a finite table of rules. Each step does three things: write a symbol in the current cell, move one cell left or right, and switch to a new state. That is a Turing machine. {.law}

In the early twentieth century mathematicians wanted to put their subject on unshakeable foundations. The German mathematician David Hilbert set out a series of problems, and one of them was stated precisely in 1928 by Hilbert and Wilhelm Ackermann as the *Entscheidungsproblem*, the "decision problem": is there a mechanical method which, given any mathematical statement written in formal logic, answers after finitely many steps whether that statement can be derived from the axioms? If there were, mathematics could in principle be handed over to a machine.

Answering "no" is much harder than answering "yes". To say yes you only need to exhibit a method; to say no you first have to pin down what all the possible mechanical methods are, and then show that none of them works. And in the early 1930s nobody could say exactly what a "mechanical method" was. Is an abacus one? A recipe? A clerk with pencil and paper following a manual to the letter?

In 1936 two people answered almost at once. In the United States Alonzo Church defined the "computable functions" using a symbolic system called the λ-calculus. In Cambridge a young researcher in his early twenties, Alan Turing, took a plainer route: he asked what a person is actually doing when they compute something on paper. His paper was called *On Computable Numbers, with an Application to the Entscheidungsproblem*.

Turing's reasoning went roughly like this. Someone computing uses paper and a pencil. The paper can be thought of as a row of squares, one symbol to a square (a two-dimensional sheet can be unrolled into one long row). At any moment the person can take in only a small patch; what they hold in mind about "where I've got to" comes in only finitely many varieties; and each action is simple: look, change a symbol, shift attention a little, and decide in their head what to do next. Turing pushed all of this to the minimum: look at one square at a time, change one square, move one square, and call the thing in their head a **state**, of which there are finitely many. Paper is available in any quantity.

::: diagram dg-tm keys=dg.tm
cap: Figure 1. The three parts of a Turing machine. The tape runs on without end in both directions and the head sees one cell at a time; each row of the rule table says what to write, which way to move and which state to enter, for a given state and symbol read.
aria: Diagram: a tape divided into cells holding 1 0 1 1, a triangular head pointing at one cell, and beside it a rule table headed state, read, write, move, next state
tape: Tape (unbounded both ways)
head: Read/write head, current state R
rules: Rule table
c1: State
c2: Read
c3: Write
c4: Move
c5: Next
note: The rule table is finite; the tape is not
:::

So a **Turing machine** consists of just three things: a tape, a head and a rule table. Each row of the table reads "in state q, reading symbol s: write s′, move one cell left or right, go to state q′". The machine starts in a start state and looks up and carries out one row after another; if it enters a special state called "halt", it stops, and whatever is left on the tape is the answer.

There is a crucial asymmetry here: the rule table is finite and the tape is not. The size of the table is fixed before the machine starts and does not grow with the problem; the tape is used as needed. This sets it against something from earlier in this series. The state machine of rung 4 (flip-flops plus combinational logic, whose next state depends only on the current state and the input) is exactly what is left of a Turing machine when you take the tape away: a finite rule table. With only finitely many states a state machine cannot remember things of arbitrary size. It cannot, for example, check that brackets nested to any depth are balanced, because it would have to count how many are still open, and that count can exceed its number of states. Give it a tape it can read and write back and forth, and the limit disappears.

Why something so primitive? Because Turing was not after a useful machine but a **definition**, and the simpler a definition is, the easier it is to prove what it cannot do. Yet this definition is surprisingly strong. In the next chapter we will see that adding one, adding two numbers and checking brackets, tasks that seem to require "understanding" numbers and brackets, all break down into "look at a cell, write a cell, move a cell". Chapter 4 shows that every other definition of mechanical computation anyone has proposed turned out to be exactly as strong.

A side note: Turing called his device an "automatic machine" (a-machine); the name "Turing machine" was coined by Church in his review of the paper. The paper's date is given both as 1936 and 1937, because it appeared in two parts.

The tape in Figure 1 is a metaphor, not a blueprint: nobody has ever built an infinite tape. The model deliberately leaves out everything irrelevant to whether something can be computed: speed, energy and how fast memory can be reached are not in it. It answers one question only: is there a finite, mechanical method for this task at all? Turing later asked how to tell whether a machine can think; see [[what-the-turing-test-shows#ch1|Has Any AI Passed the Turing Test?, chapter 1]]. {.take}

## Writing a few Turing machines {#ch2}

::: strings
toc: Writing a few machines
:::

In a Turing machine, "understanding" a problem means having a rule table. Adding one to a binary number, adding two numbers and checking that brackets match each break down into a finite set of rules of the form look, write, move; once the table is written, the machine has no need to know what it is computing. {.law}

Start with the simplest: adding one to a binary number. How do you do it? Look at the rightmost digit; if it is 0, make it 1 and you are done; if it is 1, make it 0, carry to the left and repeat. A Turing machine does the same, except that it first has to walk to the right end. So it has two states, "walk right" and "carry". In "walk right", it writes back a 0 or a 1 unchanged and keeps going right; on reaching a blank it has overshot, so it steps back one cell and switches to "carry". In "carry", reading a 1 it writes 0 and keeps going left; reading a 0 or a blank it writes 1 and halts. Five rules in all.

Put 1011 (eleven) on the tape with the head on the leftmost 1. The machine walks right four steps to the blank, steps back, turns the two 1s into 0s and the 0 into a 1: {=ch2.incSteps} steps in all, leaving {=ch2.incOut}, which is twelve. Notice that it never "knows" this is a number. It is only looking things up in a table.

::: lab ch2-model
model.title: A Turing machine, one cell at a time
model.how: Pick a machine at the top, then press "Step" to watch the head consult the table; "Run" lets it go by itself and "To the end" jumps to the result. The first three machines take an input you can edit (add-one accepts only 0 and 1, addition a string of 1s such as 111+11, brackets only round brackets). The highlighted row in the table is the rule the next step will use.
ctl.preset: Machine
p.inc: Binary +1
p.add: Addition (tally)
p.paren: Bracket check
p.bb2: 2-state beaver
p.bb3: 3-state beaver (steps)
p.bb3s: 3-state beaver (most 1s)
p.bb4: 4-state beaver
p.loop: One that never halts
ctl.input: Input on the tape
btn.step: Step
btn.run: Run
btn.pause: Pause
btn.reset: Reset
btn.end: To the end
tbl.cap: Rule table
tbl.state: State
tbl.read: Read
tbl.write: Write
tbl.move: Move
tbl.next: Next
mv.L: left
mv.R: right
mv.N: nowhere
st.H: Halt
blank: blank
tape.aria: The tape; the cell under the head has a gold border
read.state: State
read.steps: Steps taken
read.cells: Tape cells used
read.ones: 1s on the tape
desc.inc: Two states: walk right to the end, then carry leftwards.
desc.add: Turn the plus sign into a 1, then erase the rightmost 1: 111+11 becomes 11111.
desc.paren: Find the first closing bracket and cross it out, go back and cross out its opening partner; if no opening bracket is left at the end, write Y, otherwise N.
desc.bb: Of all machines with this many states that start on a blank tape and eventually halt, this one runs longest or leaves the most 1s (see chapter 8).
desc.loop: Two states that shuttle left and right, leaving a few more 1s on every sweep, and never halt.
say.ready: The machine is in state <em>{s}</em>, with "{r}" under the head. Press "Step".
say.step: Step {n}: in state {s} it reads "{r}", writes "{w}", moves {m} and enters {q}.
say.halt: Halted after {n} steps, leaving <em>{out}</em> on the tape.
say.stuck: There is no rule for state {s} reading "{r}", so the machine is stuck (the input contains a symbol it does not know).
say.cap: {n} steps and still running. This machine never halts; the page stopped it at {n} steps.
:::

Now addition. In the plainest notation, three is written as three 1s and two as two 1s, separated by a plus sign: 111+11. To get 11111 the machine only has to turn the plus into a 1 and erase the rightmost 1. Three states, five rules, {=ch2.addSteps} steps. This "count the strokes" notation is called unary; it wastes tape but needs the fewest rules. Adding in binary is perfectly possible too; the table is just longer, because the machine has to shuttle between the two numbers, handling one digit at a time and remembering the carry.

The third machine answers a yes-or-no question: are these brackets balanced? Its method is to go right to the first closing bracket and cross it out (write X), then go left to the nearest opening bracket not yet crossed out and cross that out too, then go right for the next closing bracket. If on its way left it runs into a blank, some closing bracket has no partner; when all the closing brackets are gone, it sweeps back once more to see whether any opening bracket is left over. The default input (()()) takes {=ch2.parenSteps} steps and ends with a Y written at the start of the tape. Try (() or ())( and it writes N.

Chapter 1 said a finite-state machine cannot do this, because brackets can nest to any depth. A Turing machine can, because it keeps "how many are still open" on the tape (the Xs and the remaining brackets are its memory) rather than in its finite set of states.

The later machines in the menu are a different kind. They take no input: they start on an all-blank tape, write and move according to their rules, and eventually halt (or not). The "2-state beaver" has two states and four rules; it halts after {=ch2.bb2Steps} steps, leaving {=ch2.bb2Ones} 1s. The "3-state beaver (steps)" runs {=ch2.bb3Steps} steps and leaves {=ch2.bb3Ones} 1s; another three-state machine runs only {=ch2.bb3sSteps} steps but leaves {=ch2.bb3sOnes} 1s. The "4-state beaver" runs {=ch2.bb4Steps} steps and leaves {=ch2.bb4Ones} 1s. These are the stars of chapter 8; for now just notice how quickly the step count climbs with each extra state. The last machine never halts: it shuttles left and right, each sweep a little wider than the one before.

Watching the head creep from cell to cell, it is easy to think this thing is hopelessly dim. It is certainly slow: binary addition takes one clock cycle in a real CPU and hundreds of steps of shuttling here. But speed is not the point. The only question is whether something can be done at all, and on that question a few hundred steps and a few hundred million are the same. {#p-slow}

Each of these tables is written by hand for one job. None of them does anything general: the add-one machine cannot add, the adding machine cannot check brackets. The next chapter asks whether one machine can do everything. {.take}

## The rule table can go on the tape too: the universal machine {#ch3}

::: strings
toc: Rules on the tape
:::

A rule table is itself a finite string of symbols, so it can be written on a tape. There is one fixed Turing machine that reads another machine's rule table and input and imitates that machine step by step. It is called the universal Turing machine, and it is the mathematical prototype of the stored-program computer. {.law}

Every machine in the last chapter does one thing. If every task needed a new machine, that would be a poor bargain. The most important step in Turing's 1936 paper is the proof that it does not have to be so: you can build one machine that does everything, provided you write on its tape what it is to do.

Here is how. Any Turing machine's rule table is a finite table whose rows each hold five items: state, symbol read, symbol written, move, next state. Number the states and symbols and each row becomes a string, say with the number of 1s standing for a number and 0s as separators; the whole table becomes one long string of 0s and 1s. This is exactly the point of the first essay in the series, *How Everything Becomes Zeros and Ones*: once you agree how to write and how to read, anything can be written as bits, rule tables included.

::: diagram dg-utm keys=dg.utm
cap: Figure 2. The universal machine's tape holds two things: another machine M's rule table, encoded as a string, and the input M was meant to work on. The universal machine's own table is fixed. It repeats three moves: find in M's table the row that applies now, carry it out on the simulated tape, and record M's new state.
aria: Diagram: a tape in three sections, the encoded rule table, the simulated state and the simulated tape; above, a head marked U moving between the sections
u: Universal machine U (fixed rules)
s1: M's rule table
s2: M's state
s3: M's tape
a1: ① look up the rule
a2: ② carry it out
a3: ③ record the new state
:::

Now imagine a machine U whose tape holds first the rule table of a machine M (the encoded string) and then M's input. U's own table is fixed, and its job is this: see what state M is in and what symbol is under M's head, find the matching row in M's table, carry out that row on the "simulated tape", record M's new state, and go back to the start. U takes many steps to imitate one step of M, but every step is faithful. When M halts, U halts, and what is left is M's answer.

Turing proved that such a U exists and actually wrote out its rule table (his original version had a few small errors that others later corrected). It is hard to overstate what this means: **from here on, the machine and the program are separate things.** The hardware need be built only once, as U; what it does depends on what you write on its tape. Everything we now call software rests on that separation.

You may already recognise this as the stored-program computer. [[switches-that-compute#ch9|Chapter 9 of *How a Pile of Switches Learned to Do Arithmetic*]] explains how a modern computer keeps program and data in the same memory and the CPU repeats fetch, decode, execute; rung 5 of this series builds such a small machine from scratch. The CPU is a U, memory is the tape, and machine code is the rule table written on it. Who influenced whom is argued over: John von Neumann's 1945 report is usually taken as the design source of the stored-program computer, and he knew Turing's work, but historians differ on how much it shaped his thinking. What is certain is that mathematically the two are the same thing.

"Programs are data" has a far-reaching consequence that the following chapters rely on: **a program can read other programs, and it can read itself.** A compiler reads your program and translates it into another program; a virus scanner reads a program to decide whether it is malicious; a debugger runs another program and pauses it to look inside. All are descendants of U. The proof in chapter 6 works by having a program read its own rule table, and so produce a contradiction.

Finally, a universal machine can be very small. Turing's own U was rather long-winded, and later people found universal Turing machines with only a handful of states and symbols; how small the smallest one can be is still being studied. Small is not the same as practical: the smaller the universal machine, the slower it imitates others and the more contorted the encoding it needs. But it shows that universality itself needs no elaborate hardware.

This chapter has no hands-on model: a real universal machine's table runs to dozens or hundreds of rows, and watching it simulate another machine step by step shows little more than a head racing between three parts of the tape. In a sense the simulator of the last chapter already is a universal machine: one fixed program (the page's code) that reads any rule table and does what it says. {.take}

## However you build it, it is equally strong: the Church–Turing thesis {#ch4}

::: strings
toc: Every design is equally strong
:::

Turing machines, the λ-calculus, an ordinary computer with enough memory, a computer with one instruction and the Game of Life look nothing alike, yet each can imitate the others, so they compute exactly the same things. The claim that "whatever can be computed mechanically, a Turing machine can compute" is called the Church–Turing thesis. It has never been overturned, but it is a thesis, not a proven theorem. {.law}

The two definitions of 1936, one a tape and a head, the other the rewriting of symbolic functions, seem to have nothing in common. In an appendix to his paper Turing showed they are equivalent: whatever the λ-calculus can compute, a Turing machine can, and the other way round. In the same years Kurt Gödel and Stephen Kleene's "recursive functions" and Emil Post's "production systems" gave two more seemingly different definitions, and they too turned out to be equivalent.

In the nearly ninety years since, this has happened again and again. Every way of computing anyone has proposed, however different it looks, provided it can use unlimited storage, has proved exactly as strong as a Turing machine, no more and no less. Systems like this are called **Turing complete**: they can imitate any Turing machine (given enough storage).

A few examples show how low the bar is:

- **The computer in front of you.** Its instruction set is far richer than a Turing machine's, but it computes no more: a Turing machine can imitate it (very slowly), and it can imitate a Turing machine (you saw that in the last chapter). The one difference is that its memory is finite, which chapter 9 comes back to. {#e1}
- **A computer with one instruction.** The model below is one: its only instruction, SUBLEQ, means "subtract, and jump if the result is less than or equal to zero". With that alone you can write addition, multiplication, loops and tests. {#e2}
- **The Game of Life.** A grid game invented by the British mathematician John Conway in 1970: each cell is alive or dead, and its next state depends only on how many of its eight neighbours are alive. It has no instructions and no program, only one rule, yet people have built logic gates, memory and finally whole computers out of its patterns. {#e3}
- **The one-dimensional cellular automaton "Rule 110".** A row of cells, each of whose next state depends only on itself and its two neighbours; a table of eight cases is the entire rule. It has been proved Turing complete (by Matthew Cook, published in 2004). {#e4}
- There are plenty of "accidental" Turing-complete systems: C++ templates, recursive extensions of some database query languages, even the rules of certain card games have been shown able to imitate a Turing machine. Turing completeness is often not designed in; it creeps in by accident. {#e5}

::: lab ch4-model
model.title: A computer with a single instruction
model.how: Pick a program, set the inputs with A and B, and press "Step" to see what each instruction does. Each instruction occupies three memory cells a b c and means: subtract the number in cell a from the number in cell b; if the result is less than or equal to 0, jump to cell c, otherwise carry on with the next instruction. A jump to a negative address halts.
ctl.prog: Program
p.add: Add: B ← A + B
p.mul: Multiply: P ← A × B
p.loop: Infinite loop
ctl.a: A
ctl.b: B
btn.step: Step
btn.run: Run to the end
btn.reset: Reset
mem.aria: Memory, one integer per cell; the instruction being executed has a gold border
read.ip: Next instruction at
read.steps: Instructions executed
read.out: Result
say.ready: The instruction pointer is at cell 0. Press "Step".
say.step: Executing the instruction {a} {b} {c} at cell {ip}: cell {b} = {old} − {va} = <em>{res}</em>; {j}
jump.yes: that is at most 0, so jump to cell {c}.
jump.no: that is above 0, so go on to the next instruction (cell {n}).
say.halt: Halted after {n} instructions; the result is <em>{out}</em>.
say.cap: {n} instructions executed and still running: this program jumps back to cell 0 for ever.
:::

The addition program is three instructions: use a scratch cell Z, which starts at 0, to form −A; subtract −A from B, so that B becomes A + B; then clear Z and halt. Multiplication uses a loop: each time round, add A to P and subtract one from B, and stop when B reaches 0. The default 6 × 7 takes {=ch4.mulSteps} instructions and gives {=ch4.mulOut}. Drag B up and the count grows in step: five more instructions for each extra time round. The "infinite loop" program is a single instruction: subtract Z from itself (giving 0), so "at most 0" holds and it jumps back to cell 0, for ever.

This machine's memory is finite and its numbers are assumed never to overflow; but give it unboundedly many cells, each holding an integer of any size, and it can imitate any Turing machine. Real CPUs have hundreds of instructions not because fewer would compute less but because more run faster: one multiply instruction finishes in a cycle, where SUBLEQ needs dozens. Like the fact that [[switches-that-compute#ch2|NAND gates alone can build every circuit]], this is a fact about what is enough, not about what is convenient. The small machine designed in rung 5 of this series meets the same question: how few instructions will do?

::: diagram dg-eq keys=dg.eq
cap: Figure 3. Ways of computing that look nothing alike can all imitate one another. An arrow means "can imitate step by step": whatever one side computes the other can too, though perhaps much more slowly. Schematic; not every known equivalence is shown.
aria: Diagram: a Turing machine in the centre, surrounded by the λ-calculus, a computer with enough memory, a one-instruction computer, the Game of Life and Rule 110, each joined to the centre by a two-way arrow
tm: Turing machine
lam: λ-calculus (Church)
pc: A computer
pc2: (enough memory)
sub: One instruction
life: Game of Life
r110: Rule 110
foot: Each link: they imitate each other
:::

So many equivalences invite a bold claim. The **Church–Turing thesis** says: whatever a person can work out step by step by following finite, explicit rules, with no flashes of insight, a Turing machine can compute. In other words the vague, intuitive idea "mechanically computable" and the precise mathematical idea "computable by a Turing machine" are the same thing.

Notice especially that it is a **thesis**, not a theorem. Theorems are proved; "mechanically computable" has no precise definition, so the claim cannot be proved, only supported or refuted. Two kinds of evidence support it: Turing's analysis of a person computing on paper, almost every step of which is hard to fault; and nearly ninety years in which every reasonable model of computation proposed has turned out to be no stronger than a Turing machine. To refute it, someone would have to produce a method that everyone agrees is "mechanical" and that computes something no Turing machine can. Nobody has.

People sometimes stretch the thesis further, to "no machine that can be built in the physical world is stronger than a Turing machine". That is a different claim, the physical Church–Turing thesis; it concerns physics, not only mathematics, and it is more contested. Quantum computers do not break it: whatever a quantum computer can compute, an ordinary computer can simulate, perhaps far more slowly; they change how fast, not whether. The proposed machines that would "finish infinitely many steps in finite time", often called hypercomputers, all rely on physical assumptions for which there is no evidence at present.

So when this essay says later that "no machine can compute" something, it means no Turing machine can; and if you accept the Church–Turing thesis, then no mechanical, rule-following process can either. That "if" is worth remembering. {.take}

## Infinities come in sizes: the diagonal argument {#ch5}

::: strings
toc: Infinities come in sizes
:::

All programs can be put in a list: first, second, third… But the rules that answer yes or no for every natural number cannot: however you list them, flipping the k-th rule's answer on the k-th number gives a rule that is not in the list. So there are more functions than programs, and most functions cannot be computed by any program at all. {.law}

Before looking for a particular thing that cannot be computed, a counting argument shows that uncomputable things are not rare exceptions but the overwhelming majority. It needs a nineteenth-century tool: the **diagonal argument** of the German mathematician Georg Cantor.

Start with what sounds like an easy question. Given two infinite collections, how do you tell which is bigger? You cannot count them. Cantor's answer was to pair them off: if the two can be matched one to one with nothing left over, they are the same size. By that standard there are as many even numbers as natural numbers (pair n with 2n), and as many integers as natural numbers (list them as 0, 1, −1, 2, −2, …). Anything that can be paired off with the natural numbers is called **countable**: it can be put in a list, first, second, third, missing nothing.

Programs are countable. Every program is a finite piece of text written with finitely many symbols (so is a Turing machine's rule table, which in the last chapter but one we wrote as a string of 0s and 1s). List all the texts of length 1 in alphabetical order, then all those of length 2, then length 3… Every finite text turns up somewhere in that list. So all possible programs, together with all the misspelt, unrunnable gibberish, can be put in a single list.

Now take a different kind of object: a rule that answers "yes" or "no" for each natural number 0, 1, 2, 3, … Examples are "is it even?", "is it prime?", "does the program with this number halt?" Each such rule can be written as an infinitely long row of 0s and 1s: the first entry is the answer for 0, the second for 1, and so on.

Cantor's argument says these rows cannot be put in a list. Suppose someone claims to have listed them all: row 1, row 2, row 3, … none missing. Build a new row: its first entry is the opposite of row 1's first entry; its second, the opposite of row 2's second; its k-th, the opposite of row k's k-th. This row differs from row 1 in place 1, from row 2 in place 2, from row k in place k. So it is none of the rows in the list. But the list was supposed to contain every row: contradiction. So no such list exists, and infinite rows of 0s and 1s are **more numerous** than the natural numbers. They are **uncountable**.

::: lab ch5-model
model.title: The diagonal: the row you can never catch
model.how: Each row of the table is one "program's" answers for inputs 1 to k (1 = yes, 0 = no). Tap any cell to flip it. The bottom row is built by flipping the diagonal. Try to edit the table so that some row matches the bottom row exactly: every change you make changes the bottom row too.
ctl.k: Table size k
btn.shuffle: Random fill
btn.catch: Copy the flipped row into row 1
row: Row {i}
drow: Flipped row
col: Input
grid.aria: A table of 0s and 1s, diagonal cells with a gold border; tap a cell to flip it
read.match: Rows identical to the flipped row
read.possible: Rows of length k that exist
read.listed: Rows the table lists
say: The flipped row differs from row 1 in column 1, from row 2 in column 2 … from row {k} in column {k}, so it is not in the table. The table lists {k} rows; there are {all} possible rows of length {k}.
say.caught: You copied the flipped row into row 1, but the moment row 1's first entry changed, the flipped row's first entry flipped too: it got away again.
:::

However you fill it in, the bottom row differs from every row in at least one cell, and its difference from row k falls exactly on the diagonal cell k. Press "Copy the flipped row into row 1" to try to catch it, and it changes in the first cell. A finite table also has a blunter reading: k rows can list at most k different rows, while there are 2 to the power k possible rows of length k: {=ch5.all6} for k = 6 and {=ch5.all8} for k = 8. The number of rows grows in a straight line, the number of possible rows exponentially. The diagonal argument pushes that gap to infinity: countably many programs can never cover uncountably many yes-or-no rules.

Put the two facts side by side and the conclusion follows. There are only countably many programs and uncountably many rules that answer yes or no for each natural number, so **most such rules cannot be computed by any program**. The argument does not need to know which rules are uncomputable; it only counts. There are too few programs to go round.

Cantor first used the diagonal argument in 1891 to show that there are more real numbers than natural numbers (he had proved the same fact differently in 1874). It went on to become one of the most powerful tools in logic and computing: Gödel's incompleteness theorem and Turing's halting problem are diagonal arguments at heart. In the next chapter we use it to construct one specific, named problem that cannot be computed.

The counting argument leaves something to be desired: it says uncomputable rules abound but does not point to a single one. Most of them cannot even be stated, since they have no finite description (otherwise the description itself would be in the list). What we really care about are problems that a finite sentence can state but no program can solve. The next chapter gives the first. There is also a proof without the diagonal that the decimals can’t be listed; see [[are-some-infinities-bigger#ch5|Are Some Infinities Bigger Than Others?, chapter 5]]. {.take}

## A specific thing no one can compute: the halting problem {#ch6}

::: strings
toc: The halting problem
:::

There is no program that, for every program and every input, correctly answers in finite time "will it halt?". Proof: if such a decider H existed, you could use it to build a program D that, when given itself, does the opposite of whatever H predicts; whether H says "halts" or "runs for ever" about D, it is wrong. {.law}

Anyone who has written programs has met the frozen program. Is it busy with a very long computation, or stuck in an infinite loop that will never end? It would be wonderful to have a tool that, handed a program and its input, always answered "it will halt" or "it will never halt". This is the **halting problem**: given a program P and an input x, decide whether P, run on x, eventually stops.

Notice how much is being asked: a **correct** answer, in **finite** time, for **every** program and **every** input. Answering for some programs does not count; nor does "run it and see", because if it never halts you never get an answer, and you never know how much longer to wait.

Here is the proof. It has only a few steps, but each needs to be seen clearly.

**Step 1: the assumption.** Suppose such a program exists, and call it H. H takes two things: the code of a program P, and an input x. H always halts, and answers "halts" (if P eventually halts on x) or "runs for ever" (if P runs on x for ever). H never makes a mistake and never gets stuck.

**Step 2: programs can read programs.** As chapter 3 said, programs are data. So giving a program its own code as input is perfectly legitimate: the code of P is just a string of symbols and can serve as the input x. So H(P, P) makes sense: it answers "does P halt when it reads its own code?"

**Step 3: build a contrary program D.** Using H as a part, write a new program D. D takes the code of a program P as input and then:

1. Calls H(P, P) to ask "does P halt when it reads itself?". H always gives an answer. {#s1}
2. If H says "halts", D enters an infinite loop and never halts. {#s2}
3. If H says "runs for ever", D halts at once. {#s3}

If H exists, D clearly exists too: it is just H plus one test and one infinite loop, a few lines longer than H.

**Step 4: feed D to itself.** D is a program, so it has code. Ask: when D reads its own code, does it halt? That is, what does D(D) do? The first thing D(D) does is call H(D, D). H can give only one of two answers:

- If H(D, D) answers "halts", then by D's rules D enters its infinite loop, so D(D) **does not halt**. H was wrong. {#c1}
- If H(D, D) answers "runs for ever", then by D's rules D halts at once, so D(D) **halts**. H was wrong again. {#c2}

**Step 5: the conclusion.** Whatever H answers, it is wrong about D(D). But in step 1 we assumed H is never wrong. Contradiction. So the assumption of step 1 is false: no such H exists.

::: diagram dg-halt keys=dg.halt
cap: Figure 4. The structure of program D. It hands its input program P to the imagined decider H, asks whether P halts on itself, then does the opposite. Feed D in as P and both branches lead to a contradiction.
aria: Flow chart: input program P goes into decider H, which decides whether P halts on P; if H says halts, an infinite loop follows; if H says runs for ever, the program halts
in: Input: the code of a program P
h: Ask H: does P halt on its own code?
yes: H says "halts"
no: H says "runs for ever"
loop: then loop for ever
stop: then halt at once
q: Feed D its own code: does D(D) halt?
:::

This proof has the same structure as the diagonal of the last chapter. List all programs as rows and all inputs (that is, all program texts) as columns, and in row i, column j, write whether program i halts on input j. What D does is flip every cell along the diagonal: D halts on input i exactly when program i does not halt on input i. So D differs from every row on the diagonal, and D is not in the table. Yet if H existed, D would be a program and would have to be in the table. The model below actually computes one corner of that table.

::: lab ch6-model
model.title: The halting table and its diagonal
model.how: Choose a small Turing machine for each row (the input is a run of that many 1s on the tape). The page really runs each one, and uses the two methods of chapter 8 to prove that the cells marked as running for ever really never halt. Look at the bottom row: it flips every cell on the diagonal. Whatever machine you choose for a row, the bottom row differs from that row on the diagonal.
row: Row {i}
col: {j} ones
m.always: Walks over 1s, halts at blank
m.never: Walks right for ever
m.zero: Halts on empty input only
m.nonzero: Halts if there is a 1
m.even: Halts on an even count
m.odd: Halts on an odd count
m.three: Halts on multiples of 3
m.bb2: 2-state beaver
m.small: Halts on fewer than 2
drow: D: diagonal flipped
read.match: Rows identical to D
read.where: Where D differs from row i
read.diff: always in column i
say: D halts on input i exactly when the machine in row i does not. None of the {k} rows can be D. If a halting decider H existed, D would be a machine and would have to appear as some row in the complete list of all machines, yet it differs from every row.
:::

Every cell is something the page actually ran, putting the machine on j ones: cells that halted say so; for cells that never halt the page found proof (the whole configuration repeated, or the machine kept repeating itself shifted along blank tape), so it is certain they run for ever. These machines were chosen because each of them can be settled that way. The table is only a small corner of the infinite table of all machines, but D's construction works the same way on the complete table.

A few points are worth making plainly, because they are often misunderstood.

First, the proof does not say that no one can ever tell whether a program halts. For a particular program it may be easy: a program with no loops obviously halts, and <code>while(true){}</code> obviously does not. The proof says that no **single** program gets the answer right for **every** program. Any claimed decider will answer wrongly, or fail to answer, on some program (for instance the D built from it).

Second, the problem is lopsided. If P does halt on x, run it and sooner or later you will see it halt and can confirm "halts". The hard half is the other one: a program that has run a hundred million steps without halting might halt on the next step or never. So the halting problem is "semi-decidable": "yes" can be confirmed, "no" cannot.

Third, what Turing proved in 1936 was an equivalent problem (that no machine can decide whether an arbitrary machine will go on printing digits for ever); the name "halting problem" and today's phrasing came later, usually credited to Martin Davis's textbook of the 1950s. Church proved a similar result with the λ-calculus the same year. Both thereby answered Hilbert's decision problem: no such mechanical method exists.

Because the proof works by contradiction and self-reference, some people find it a word game, as if the trouble came from D being too "devious". But D is not devious: it is built from H with a few extra lines that anyone could write. What is devious is the demand to be right about every program. The next chapter shows that once the halting problem is undecidable, a long list of seemingly unrelated and very practical problems becomes undecidable with it. For how a sentence about itself goes round in a circle, see [[why-achilles-catches-the-tortoise#ch8|Zeno’s Paradox and Other Famous Paradoxes, chapter 8]]. {.take}

## Consequences: why there is no perfect virus scanner {#ch7}

::: strings
toc: Why no perfect virus scanner
:::

Any problem whose solution would also solve the halting problem is undecidable as well. Rice's theorem takes this to the limit: every non-trivial question about a program's **behaviour** (one that is true of some programs and false of others) has no general decision procedure. Real tools must give up one of three things: always giving an answer, never missing a problem, never raising a false alarm. {.law}

The halting problem itself looks a little academic: who cares whether some arbitrary program halts? But it is a key. Once it is known to be undecidable, a method called **reduction** passes undecidability on to other problems: if a decider for problem A would let you build a decider for the halting problem, then A cannot have a decider either, or the halting problem would be solved.

An example. Problem A: "will this program print hello on the screen?" Suppose a decider Hello answers it. Now you are given any program P and input x, and you want to know whether P halts on x. Build a new program Q: Q first runs P(x) (printing nothing), and if P(x) finishes, Q prints hello. Then Q prints hello exactly when P halts on x. Hand Q to Hello, and its answer is the answer to the halting problem. But the halting problem has no decider, so Hello cannot exist either.

::: diagram dg-rice keys=dg.rice
cap: Figure 5. Reduction: rewriting any halting question as a "does it print hello?" question. If a Hello decider existed, the whole of the left-hand construction would be a halting decider, which chapter 6 proved impossible.
aria: Diagram: program P and input x go into a box that first runs P(x) and then prints hello, forming a new program Q; Q is handed to the Hello decider, whose answer says whether P(x) halts
p: Any program P and input x
q: New program Q:
q1: ① run P(x), printing nothing
q2: ② if ① finishes, print hello
d: Imagined Hello decider
a: "Will Q print hello?"
r: = "Does P(x) halt?"
:::

The same trick works for almost any question about what a program does: "will it access the network?", "will it delete files?", "can it index past the end of an array?", "do these two programs give the same output on every input?", "does this program compute squares?" The American logician Henry Rice proved it once and for all in 1953: **for any property of what a program computes (its behaviour, its input-to-output relation), as long as some programs have it and some do not, there is no general decision procedure.** This is **Rice's theorem**.

Two kinds of question need to be kept apart. "Does the word while appear in the code?" or "is the code longer than a thousand lines?" are about what the code **looks like**; one reading settles them, and they are entirely decidable. Rice's theorem is about what a program **does** when run. Those are the questions we actually care about, and every one of them is undecidable.

This explains a string of everyday facts.

**There is no perfect virus scanner.** "Will this program do something malicious?" is a question about behaviour. In the 1980s the American computer scientist Fred Cohen used a reduction of this kind to argue that no algorithm can identify every virus exactly. Real scanners muddle through with three methods: matching the "fingerprints" of known viruses (new ones get through), scoring suspicious features (false alarms), and running a program for a while in an isolated sandbox to see what it does (too short a run reveals nothing, and malware can deliberately wait before acting). All are useful; all trade "missing some" against "wrongly accusing some".

**There is no perfect bug finder.** "Will this program crash on some input?" is also a question about behaviour. Static analysis tools (which look for problems by reading code rather than running it) therefore fall into two camps. One aims **never to miss**: when it says "no problem", there is none, at the price of frequent false alarms that a person must clear one by one; some analysers used in aviation and nuclear power are built this way. The other aims **never to raise a false alarm**: nearly every problem it reports is real, at the price of missing some; many bug finders run over large companies' codebases lean this way, because if too many reports are false, programmers stop reading them.

::: diagram dg-tri keys=dg.tri
cap: Figure 6. A tool that checks what programs do can satisfy at most two of these three wishes at once. Rice's theorem says all three together are impossible.
aria: Diagram: a triangle whose corners read always answers, never misses, never a false alarm; each side is labelled with the kind of real tool that sits there
t1: Always answers
t2: Never misses
t3: Never a false alarm
e1: Cautious analysers:
e1b: many false alarms
e2: Bug finders:
e2b: miss some
e3: Proof tools:
e3b: sometimes "don't know"
:::

**Compilers make only "safe" optimisations.** A compiler would love to swap your code for faster equivalent code, but "are these two pieces of code equivalent?" is undecidable. So compilers use only rewrites they can prove preserve meaning and leave anything doubtful alone. Many places where an optimisation looks "obvious" are left untouched for exactly this reason.

**"Not responding" is only a guess.** When the operating system says a program is not responding, it does not know whether the program has died or is busy; it has only counted: no reply for a few seconds, so presumably stuck. This is the "count to N, then condemn" strategy of the chapter 8 model, and it sometimes condemns the innocent.

**How people get round it.** Undecidability is about every program. Narrow the scope and many questions become decidable. Some programming languages deliberately forbid arbitrary loops and recursion and allow only the kind where each call's argument gets smaller, so every program is guaranteed to halt; some proof assistants (tools for writing mathematical proofs a machine can check) work this way. Type systems are a restriction too: they reject some perfectly good programs in return for guarantees about every program that passes. Smart contracts on blockchains charge for every step of computation (gas) and force a stop when the money runs out, turning "will it halt?" into "is there enough money?". None of these solves the halting problem; each swaps it for a question that can be answered.

Rice's theorem says "there is no general decision procedure", not "these questions are all hard". For the great majority of real programs, good tools give correct answers, and they keep improving. The theorem only guarantees that there will always be some programs on which any given tool fails, answers wrongly or says it does not know. {.take}

## The busy beaver: faster than anything computable {#ch8}

::: strings
toc: The busy beaver
:::

Among all Turing machines with n states that start on a blank tape and eventually halt, the number of steps taken by the longest-running one is called BB(n). If BB(n) could be computed, you could decide halting for every n-state machine: one that has run BB(n) steps without halting never will. So BB(n) is uncomputable, and it grows faster than every computable function. {.law}

The halting problem says no program can decide halting for all programs. But what about small machines? There are only a few hundred two-state Turing machines and a few tens of thousands with three states; surely you can just check them one by one? In 1962 the Hungarian-American mathematician Tibor Radó turned that thought into a definite sequence with a game he called the "busy beaver".

The rules: two symbols only (0 and 1, with blank meaning 0), n states, starting on a tape of all 0s. Among all such machines that eventually halt, find the one that runs longest; the number of steps it takes is BB(n) (also written S(n) in the literature). In another version you look for the machine that leaves the most 1s on the tape when it halts, and write the count as Σ(n). The "beavers" in chapter 2 are the champions at their sizes.

Why count only machines that eventually halt? Because one that never halts takes infinitely many steps and the comparison is meaningless. And that is exactly where the difficulty lies: to know BB(n) you must know, for every n-state machine, whether it halts.

The model below really runs every two- and three-state machine. To avoid repeats the page uses a standard shortcut (called "tree normal form"): it decides a rule only when the machine actually uses it, since rules a machine never reaches make no difference. That merges the two-state machines into {=ch8.total2} classes and the three-state machines into {=ch8.total3}, the machines in each class behaving identically. The page runs each one for at most {=ch8.cap} steps.

::: lab ch8-model
model.title: Write your own halting detector
model.how: Choose the size of machine (2 or 3 states), choose a strategy, and drag the budget N. The page applies your strategy to every machine and counts how many it gets right, gets wrong and says "don't know" about. Right means: "halts" for machines that halt, "runs for ever" for machines that never do.
ctl.n: Machine size
n2: 2 states
n3: 3 states
ctl.s: Your strategy
s.count: Count to N; not halted means "never"
s.cycle: Only trust an exactly repeated configuration
s.both: Also catch "repeats while shifting"
ctl.N: Budget N (steps)
read.right: Right
read.wrong: Wrong
read.dunno: "Don't know"
read.total: Machines in all
say.count: {late} machines halt only after step {N}, and you called them all "never": <em>{wrong} wrong</em>. Only at N = {safe} do the errors vanish, and {safe} is exactly the number of steps the longest-running machine takes to halt.
say.countok: A budget of {N} steps is at least the longest run ({safe} steps), so you got every machine of this size right. But you only know {safe} is enough because someone has already worked out every single machine.
say.cycle: You are never wrong, but for <em>{dunno} machines</em> you cannot say. {late} of them halt after step {N}; the rest never halt but never repeat exactly, so you found no proof.
say.both: With shift detection added you are still never wrong, and <em>{dunno} machines</em> remain unanswered. Among them are machines that shuttle back and forth, each sweep longer than the last (like the last machine in chapter 2), which neither check can catch.
champ.title: The champion at each size, run in your browser
ctl.champ: States
read.steps: Steps before halting
read.ones: 1s left on the tape
read.cells: Tape used
read.time: Time taken
say.champ: The {n}-state champion halts after <em>{s} steps</em>.
:::

Drag the controls and two things appear.

First, "count to N, and call anything still running 'never'" wrongly condemns some machines whenever N is too small: they simply halt late. Push N to {=ch8.safe2} for two states, or {=ch8.safe3} for three, and the errors vanish; those two numbers are exactly the step counts of the longest-running two- and three-state machines that halt: BB(2) = {=ch8.safe2}, BB(3) = {=ch8.safe3}. With three states and N = {=ch8.n20}, only {=ch8.wrong20} machines are called wrongly, and they are exactly the two (mirror-image) champions.

Second, the two strategies that say "never" only with proof are never wrong, but always leave some machines unanswered. Even with a budget of {=ch8.cap} steps and both checks, {=ch8.unk3} three-state machines and {=ch8.unk2} two-state machines neither halt nor get caught repeating. All of them in fact run for ever (we know this because BB(2) and BB(3) were proved long ago: anything still running after 6 or 21 steps will never halt), but proving it needs cleverer arguments. When Shen Lin and Radó settled BB(3) in 1965, they first used a computer to eliminate the great majority of machines, then analysed a small set of stubborn holdouts by hand, one at a time.

That is how BB(n) relates to the halting problem. If you knew BB(n), you would have a perfect halting detector for n-state machines: run for BB(n) steps, and if it has not halted it never will. Turned round: since the halting problem has no solution, BB(n) cannot be a computable function, or else for any machine you could count its states, compute BB(n), run that many steps, and so decide whether it halts.

Something stronger can be proved: BB(n) grows faster than every computable function. Take any function f you can compute, be it n², 2ⁿ or a tower of twos n storeys high: from some n onwards, BB(n) is larger than f(n). The rough reason is that if some computable f kept BB beneath it for ever, you could use f in place of BB and decide halting again.

::: diagram dg-bb keys=dg.bb
cap: Figure 7. The known busy-beaver values. Sizes 1 to 4 were settled by Radó, Lin and Allen Brady between 1962 and 1983; the 5-state champion was found in 1989, but the proof that no other 5-state machine runs longer came only in 2024. The steps and 1s in the table were counted by the page running each champion itself.
aria: Table: 1 to 5 states, with the most steps, the most 1s and the year each was settled; a sixth row holds only a "greater than" and an enormous lower bound
h1: States
h2: Most steps BB(n)
h3: Most 1s
h4: Settled
s1: {=ch8.s1}
s2: {=ch8.s2}
s3: {=ch8.s3}
s4: {=ch8.s4}
s5: {=ch8.s5}
o1: {=ch8.o1}
o2: {=ch8.o2}
o3: {=ch8.o3}
o4: {=ch8.o4}
o5: {=ch8.o5}
y5: 2024
s6: beyond towers of powers
y6: unknown
:::

Look at the numbers: 1, 6, 21, 107, then a sudden leap to {=ch8.s5}. The fifth champion was found by Heiner Marxen and Jürgen Buntrock in Germany in 1989, but confirming that it really is the champion means proving that every other 5-state machine either halts within {=ch8.s5} steps or never halts. There are trillions of 5-state machines, and even after merging those that behave alike, well over a hundred million classes remain; most fall quickly, but a stubborn residue remains, some behaving like counters, some like an elaborate arithmetic process. It took more than thirty years. In 2024 an online collaboration called bbchallenge announced a complete proof, formalised throughout in the proof assistant Coq so that a machine checked every step. The contributors included professional mathematicians and many amateurs.

You can run the BB(5) champion yourself in the model above: it shuttles back and forth over more than ten thousand cells for over forty-seven million steps and leaves {=ch8.o5} 1s, which takes a fraction of a second in a modern browser. Running it is easy; the hard part was proving nothing runs longer.

And BB(6)? The known lower bound is too large to write with ordinary exponents, and there is a six-state machine (nicknamed Antihydra by the hobbyists who found it) whose halting is equivalent to a number-theory question resembling the Collatz conjecture (the model in chapter 9), to which nobody knows the answer. So merely settling BB(6) would require first solving a problem on which mathematicians currently have no purchase.

The "repeats while shifting" detector in the model is a simplified one written for this page; bbchallenge used more than a dozen stronger deciders (for counters, bouncers, finite-automaton proofs and more), each with a rigorous proof of correctness. The three-state machines this page answers "don't know" about can all be proved to run for ever with those stronger methods. {.take}

## Misunderstandings, and Gödel {#ch9}

::: strings
toc: Misunderstandings, and Gödel
:::

Uncomputable does not mean slow, and it does not mean "not yet known how"; it rules out a single program that answers correctly for every input, and says nothing against answering a particular question or a particular program. Gödel's incompleteness theorem and the halting problem are two faces of the same fact: if a formal system could prove every true statement "this machine never halts", the halting problem would be solved. {.law}

**Misunderstanding one: uncomputable just means no fast algorithm has been found yet.** No. "Too slow" and "impossible" are different. Many problems have algorithms that, in the worst case, take a very long time: finding the shortest round trip through a few dozen cities can be written down as an algorithm but might run until the end of the universe; problems like that are the subject of the next essay, *Why Some Problems Are Just Hard* (rung 8 of this series). The halting problem is different: unlimited time does not help, because "unlimited time" is not an answer. For a program that never halts, no amount of waiting ever confirms that it never halts.

::: diagram dg-nest keys=dg.nest
cap: Figure 8. "Cannot be computed" and "takes too long to compute" are two different boundaries. The outer box holds all yes-or-no problems, the middle those with an algorithm, the inner those we can compute in practice. This essay is about the outer line; the next is about the inner one. Schematic, not to scale: by the count of chapter 5, the outer region is far too large to draw.
aria: Diagram: three nested rounded rectangles; the outermost is all yes-or-no problems, the middle the computable ones, the innermost those feasible in practice; each layer carries an example
all: All yes-or-no problems
comp: Computable: an algorithm that always halts
easy: Feasible in practice
ex1: Sorting, searching, shortest paths
ex2: Shortest tour of a few dozen cities?
ex3: Halting, and everything Rice covers
:::

**Misunderstanding two: undecidable means no particular instance can be answered.** No. The halting problem being undecidable means there is no method that works for **all** programs. A given program can often be proved to halt or not; mathematicians prove particular statements every day. It also pays to separate "undecidable" from "unsolved". A particular yes-or-no question (say, "is the Collatz conjecture true?") has an answer, yes or no, that nobody may yet know; "undecidable" is about a whole family of questions having no uniform algorithm.

::: lab ch9-model
model.title: Collatz: a four-line program nobody can prove always halts
model.how: Drag the starting number n (or type a larger one in the box) and watch it change: halve it if it is even, multiply by 3 and add 1 if it is odd, until it reaches 1. The vertical axis is logarithmic. "Longest under 10,000" jumps to the start below ten thousand that takes the most steps.
ctl.n: Start n
ctl.big: Or type a number
btn.rec: Longest under 10,000
read.steps: Steps to reach 1
read.peak: Highest value reached
read.ratio: Peak over start
axis.x: Steps
axis.y: Value (log scale)
say: Starting from {n}, it reaches 1 after <em>{s} steps</em>, peaking at {p} on the way.
say.big: Please type a whole number from 1 to 10¹⁵.
:::

Drag the start and the sequence rises and falls like a hailstone: from 27 it takes {=ch9.s27} steps to reach 1, peaking at {=ch9.p27}; below ten thousand the longest run starts at {=ch9.recN} and takes {=ch9.recS} steps. The **Collatz conjecture** says that whichever positive whole number you start from, you eventually reach 1. The German mathematician Lothar Collatz posed it around 1937; it has been neither proved nor refuted. Computers have checked an enormous range of starting values (reports from around 2020 reach roughly 2 to the power 68, about 3 × 10²⁰), and all reached 1; in 2019 Terence Tao proved that "almost all" starting values fall very low, but that is still far from the full conjecture.

Written as a program it is four lines: "while n is not 1: halve it if even, otherwise multiply by 3 and add 1". Asking "does this program halt on every input?" is asking the Collatz conjecture. It need not be undecidable (it is one particular question), but it shows how short a program can be while its halting remains very hard to settle. In 1972 the British mathematician John Conway proved that, for the general form of rules like Collatz's (multiply and add, depending on the remainder), the halting question is undecidable.

**Misunderstanding three: human minds can do what machines cannot, so minds are not machines.** The British physicist Roger Penrose and others have argued along these lines from Gödel's theorem: a person can "see" the truth of statements a formal system cannot prove, so human thought is not computable. Most logicians and computer scientists do not accept the argument, mainly because "seeing" it presupposes knowing that the system is consistent, and people are no surer of that than machines are. The halting problem applies to people just as much: nobody can tell, for every program, whether it halts.

**Misunderstanding four: quantum computers can solve the halting problem.** They cannot. Whatever a quantum computer computes, an ordinary computer can simulate, perhaps much more slowly; quantum hardware changes how fast some problems can be solved (see [[what-quantum-computers-do#ch8|chapter 8 of *What Quantum Computers Can Actually Do*]]), not what can be computed at all.

**Misunderstanding five: real computers have finite memory, so the halting problem does not apply to them.** Literally, this is right. A machine with m bits of storage has only 2 to the power m possible states; if it runs longer than that without halting it must have repeated a state, and so it will never halt. So in principle halting is decidable for a machine with finite memory; that is the idea behind the "exact repeat" detector in chapter 8. But how big is 2 to the power m? A machine with just 1 KB of memory has 2 to the power 8,192 states, roughly 10 to the power {=ch9.e1k}; the observable universe holds about 10 to the power 80 atoms. Decidable in principle, useless in practice. That is why a Turing machine with its unbounded tape is actually the more accurate description of a real computer: the difficulties of the real world are undecidability projected onto "large but finite".

**Gödel.** Five years before Turing, in 1931, the Austrian logician Kurt Gödel proved his famous **incompleteness theorem**: any formal system that is strong enough (able to express addition and multiplication of whole numbers), consistent, and whose axioms can be listed mechanically, contains statements it can neither prove nor disprove. This is closely tied to the halting problem.

The halting problem gives a weaker version of incompleteness in three sentences. Suppose a formal system proves only true statements and can prove every true statement of the form "machine M never halts". Then to decide whether any machine M halts, do two things at once: run M, and check every possible proof in the system in order, looking for one of "M never halts". If M halts, the first will find out; if M never halts, then by assumption the second will eventually find a proof. That decides the halting problem, a contradiction. So **there are always true statements "M never halts" that the system cannot prove.**

Carry this to the busy beaver and you get a startling conclusion: for large enough n, the value of BB(n) cannot be settled within the standard axioms of today's mathematics (ZFC set theory), provided those axioms are consistent. The reason is that one can build a machine that halts exactly when ZFC derives a contradiction; ZFC cannot prove its own consistency (Gödel's second incompleteness theorem), so it cannot prove that this machine never halts, and so it cannot fix the busy-beaver value at that size. Such machines are currently known with a few hundred states (see the next chapter).

Gödel's theorem does not say "some mathematical truths can never be known", nor "every system is inconsistent". It says that no fixed, mechanically checkable set of rules proves every true statement. You can add new axioms, but then new unprovable statements appear. The three-sentence proof in this chapter gives only the weaker version (it needs the system to prove only true things); Gödel's own version needs only consistency, and its proof is more delicate. Some have used these theorems to argue that the world cannot be a simulation; see [[are-we-living-in-a-simulation#ch6|Are We Living in a Simulation?, chapter 6]]. For what it means that a statement can be neither proved nor refuted, see [[is-math-invented-or-discovered#ch5|Is Math Invented or Discovered?, chapter 5]]. {.take}

## The frontier: what is known and what is not (December 2026) {#ch10}

::: strings
toc: Frontier (December 2026)
:::

The boundary of the computable was drawn in 1936 and has not moved since; what keeps changing is how far we can go near it. The halting problem for small machines is being settled one machine at a time, formal proof has moved from the lab into industry, and "which particular numbers cannot be determined" now has concrete figures. {.law}

Each entry below is dated and graded: <span class="gr gr1">Established</span> means a published proof that is widely accepted; <span class="gr gr2">Demonstrated</span> means public results or systems, but limited in scope or still developing; <span class="gr gr3">Claimed</span> means a report by a team or community that this essay has not checked independently. The entries were written from the author's own knowledge without re-opening the sources, so dates and figures may be slightly off.

### Busy beavers {#h.bb .sub3}

- <span class="gr gr1">Established</span> BB(5) = {=ch8.s5} and Σ(5) = {=ch8.o5}. The champion machine was found by Marxen and Buntrock in 1989; the bbchallenge collaboration announced in 2024 a proof that nothing runs longer, formalised in Coq, and the accompanying paper appeared in 2025. {#f1}
- <span class="gr gr1">Established</span> BB(2) = 6 is due to Radó (1962), BB(3) = 21 to Lin and Radó (1965), and BB(4) = 107 to Brady (published around 1983). {#f2}
- <span class="gr gr3">Claimed</span> By 2022 the lower bound on BB(6) already exceeded a tower of tens fifteen or so storeys tall; in 2025 hobbyists reported a far larger bound that needs a tower of towers to write. The six-state machine Antihydra, found in 2024, halts exactly if an unsolved Collatz-like problem comes out a certain way. {#f3}
- <span class="gr gr3">Claimed</span> There is a Turing machine with a few hundred states whose halting cannot be decided in ZFC (provided ZFC is consistent). The first such machine, given by Adam Yedidia and Scott Aaronson in 2016, had nearly eight thousand states; others have kept shrinking it, and reports in the 2020s brought it down to some seven hundred. {#f4}

### "Proof" in real software {#h.fv .sub3}

- <span class="gr gr1">Established</span> Formal verification can prove that particular large programs meet their specifications: in 2009 the functional correctness of the seL4 microkernel was covered by a machine-checked proof, and the main compilation passes of the CompCert C compiler are proved not to change a program's meaning. None of this contradicts Rice's theorem: these are proofs about one specific program, and the proofs are written by people (with tool support). {#f5}
- <span class="gr gr2">Demonstrated</span> Large cloud providers use automated reasoning to check access-control policies, network configurations and protocol designs; such tools restrict the question to a decidable fragment (a finite configuration space, say), or admit "don't know" when they time out. {#f6}
- <span class="gr gr2">Demonstrated</span> The mathematics library of the Lean proof assistant holds hundreds of thousands of formalised theorems; since 2024 several AI systems have written proofs in Lean that a machine can check, including solutions to some competition problems. Because the proof assistant checks the AI's proofs, the AI itself need not be trusted. {#f7}
- <span class="gr gr3">Claimed</span> Some companies say their AI can "find every security flaw automatically" or "guarantee that code is safe". By Rice's theorem, any such system either covers only some programs or properties, or misses things, raises false alarms or fails to answer; claims like these are best read with the three questions of chapter 11. {#f8}

### Particular open problems {#h.open .sub3}

- <span class="gr gr2">Demonstrated</span> The Collatz conjecture has been checked by computer up to roughly 2 to the power 68 (reports from around 2020); in 2019 Terence Tao proved that the orbits of "almost all" starting values dip below any slowly growing bound. The full conjecture remains open. {#f9}
- <span class="gr gr1">Established</span> Hilbert's tenth problem (does an arbitrary polynomial equation with integer coefficients have a whole-number solution?) was proved undecidable in 1970 (Yuri Matiyasevich, building on work by Martin Davis, Hilary Putnam and Julia Robinson). It is the best-known example of an undecidable problem that looks nothing to do with computers. Whether a given set of tiles can cover the plane has no general algorithm either; see [[which-shapes-tile-a-floor#ch10|What Is a Tessellation?, chapter 10]]. {#f10}

The frontier list is a list of facts, with no model. Computability theory has much more that this essay does not touch: undecidable problems have degrees of difficulty among themselves (Turing degrees), there are machines that may consult an oracle, and there is computation that only has to guess right in the limit. All of it rests on the cornerstones laid here. {.take}

## Usable: when someone says code can be proved correct automatically {#ch11}

::: strings
toc: Usable: three questions
:::

When someone says a tool can automatically tell whether code has bugs, whether software is secure, or whether a model's output will be wrong, ask three questions. Which programs does it cover? What does it do when it is unsure? Is the property it proves the one you actually care about? {.law}

Rice's theorem sounds like bad news, but it makes an excellent yardstick. Every tool that claims to judge what programs do has to give way somewhere. Find out where, and you know how far to trust it.

**Question one: which programs does it cover?** Deciding for every program is impossible, so a reliable tool must limit its scope: one language, one kind of code, configurations below some size, or only certain kinds of error (null pointers, out-of-bounds indexing). The more clearly the scope is stated, the more the tool can be trusted. A tool that claims to find "any flaw in any code" is either exaggerating or quietly giving up somewhere. {#q1}

**Question two: what does it do when it is unsure?** Go back to the triangle of chapter 7: always answers, never misses, never a false alarm, at most two at once. Ask which kind it is. Does it err towards reporting too much (then be ready to spend time clearing false alarms), towards reporting too little (then "no problems found" does not mean there are none), or does it honestly say "don't know" (then find out how often)? A tool that never says "don't know" and claims never to be wrong is, like the "count to N, then call it never" strategy of chapter 8, making mistakes somewhere you cannot see. {#q2}

**Question three: is the property it proves the one you care about?** Even the strongest formal verification proves that "the program meets its specification". If the specification is wrong, or leaves out what you care about (it proves the program never crashes, but says nothing about whether it leaks data), the most rigorous proof will not help. Ask: what exactly has been proved, and under what assumptions (that the hardware, the compiler and the operating system are all correct, for instance)? {#q3}

The same three questions apply to AI. An AI code reviewer is, underneath, a program that reads programs, and it cannot escape Rice's theorem: it can be very useful and catch a great many real problems, but it is not, and cannot be, a decider that is right about all code. Treat it as an experienced colleague who sometimes misses things and sometimes accuses wrongly, not as an oracle.

Finally, do not swing to the other extreme. "Undecidable" is no reason not to check. Most real programs are nothing like as devious as the D on the diagonal, and good tools do very well on them. The halting problem draws a theoretical boundary: no tool can be perfect, but tools can keep getting better. {#p-end}

We now know the absolute boundary of what computers can and cannot do. But inside that boundary there is another kind of "cannot": problems with algorithms whose answers can certainly be computed, but where the number of steps explodes as the problem grows, so fast that no machine can wait. That is the subject of the last essay in this series, *Why Some Problems Are Just Hard* (rung 8): P, NP, and why checking an answer and finding one may be worlds apart. {#p-next}

::: footer
**Sources.** D. Hilbert & W. Ackermann, Grundzüge der theoretischen Logik, 1928. K. Gödel, Über formal unentscheidbare Sätze der Principia Mathematica und verwandter Systeme I, 1931. A. Church, An Unsolvable Problem of Elementary Number Theory, American Journal of Mathematics, 1936. A. M. Turing, On Computable Numbers, with an Application to the Entscheidungsproblem, Proceedings of the London Mathematical Society, 1936–37. G. Cantor, Über eine elementare Frage der Mannigfaltigkeitslehre, 1891. H. G. Rice, Classes of Recursively Enumerable Sets and Their Decision Problems, Transactions of the AMS, 1953. T. Radó, On Non-Computable Functions, Bell System Technical Journal, 1962. S. Lin & T. Radó, Computer Studies of Turing Machine Problems, Journal of the ACM, 1965. A. H. Brady, The Determination of the Value of Rado's Noncomputable Function Σ(k) for Four-State Turing Machines, Mathematics of Computation, 1983. H. Marxen & J. Buntrock, Attacking the Busy Beaver 5, Bulletin of the EATCS, 1990. The bbchallenge Collaboration, Determination of the fifth Busy Beaver value (announced 2024, paper 2025). A. Yedidia & S. Aaronson, A Relatively Small Turing Machine Whose Behavior Is Independent of Set Theory, 2016. F. Cohen, Computer Viruses: Theory and Experiments, 1984/1987. J. H. Conway, Unpredictable Iterations, 1972. M. Cook, Universality in Elementary Cellular Automata, Complex Systems, 2004. Y. Matiyasevich, 1970 (Hilbert's tenth problem). T. Tao, Almost all orbits of the Collatz map attain almost bounded values, 2019. G. Klein et al., seL4: Formal Verification of an OS Kernel, SOSP 2009. X. Leroy, the CompCert project. How each real-world fact was checked is recorded in BRIEF.md in this page's folder.

**Models.** Chapter 2: a Turing machine that executes its rule table step by step on a sparse tape; the step into the halt state counts as a step (the busy-beaver convention). Chapter 4: the SUBLEQ one-instruction computer; a jump to a negative address halts. Chapter 5: an editable 0/1 table and its flipped diagonal. Chapter 6: a set of small two- and three-state Turing machines run on inputs of j ones, with two detectors that prove non-halting. Chapter 8: every two- and three-state, two-symbol Turing machine enumerated in tree normal form, each run for at most 200 steps, with detectors for an exactly repeated configuration and for a translated repeat (the machine repeating itself on fresh tape); the champions run directly on a tape of more than sixty thousand cells. Chapter 9: the Collatz map. This essay was written by Claude (Anthropic's AI) and has not yet been reviewed by a person.
:::
