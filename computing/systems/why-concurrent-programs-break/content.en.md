---
lang: en
title: Why Concurrent Programs Break: Race Conditions, Locks and Deadlock · A Hands-on Essay
desc: Why code that works in one thread fails in two: race conditions, mutexes, condition variables, deadlock, the ABA problem and async/await, with six labs to run.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.A: Thread A
u.B: Thread B
u.never: never
u.none: you never will
u.yes: holds
u.no: fails
u.pct: {v}%
u.ticks: step {v}
u.step: {i} / {n}
op.read: reads x, now holds {r}
op.add: adds 1 to its own copy, now {r}
op.write: writes its {r} back to x
op.checkY: checks: plan {x} is live, my plan {m} is newer, so I will write
op.checkN: checks: plan {x} is live, my plan {m} is not newer, so I give up
op.putY: writes plan {m}
op.putN: writes nothing
op.lock1: takes lock 1
op.lock2: takes lock 2
op.unlock1: releases lock 1
op.unlock2: releases lock 2
op.work: holds both locks and does the work
:::

# Why Concurrent Programs Break: Race Conditions, Locks and Deadlock {#hero}

::: strings
kicker: Computing · Systems · A hands-on essay
:::

The same code is always right with one thread and occasionally wrong with two.<br>Where does the error come from, what does a lock really promise, and what trouble does the lock bring with it? {.sub}

The short answer: **concurrent programs break because the steps of different threads can be interleaved in any order, and the author only thought about a few of those orders.** A lock forbids some of them: of all the pieces of code guarded by one lock, only one runs at a time. It does not promise that you locked the right thing, that nobody will wait, or that two locks will not jam each other. Chapter 1 counts every interleaving of two threads, one by one. Chapter 2 builds a lock out of ordinary reads and writes. Chapter 3 is about waiting for something to happen, chapter 4 about threads that wait for each other for ever. Chapter 5 tries to do without locks; chapter 6 asks what it means for a concurrent object to be correct. Chapter 7 takes another road, sending messages instead of sharing memory, and shows why async/await code still has races. Chapters 8 and 9 cover the costs and the frontier, and chapter 10 is a checklist to use before you write concurrent code. {.lead}

This essay was written by an AI. Its six models are **tiny toy programs**: two or three threads and a handful of steps, small enough to walk through every possibility. So the counts, and the claims that something can or cannot happen, come from exhaustive search and not from random trials. Probabilities are different: who gets interrupted when follows rules I made up, **not measurements of a real machine**, and the text says so each time. It helps to know what a thread is ([[how-an-os-shares-a-cpu#ch1|processes and threads]]: several streams of execution in one program, sharing one memory). The hardware layer underneath, meaning how caches stay consistent, how atomic instructions work and why spinlocks slow down, belongs to [[how-cores-share-memory]]; only its conclusions are used here. {.note}

## Why are race conditions so hard to reproduce? {#ch1}

::: strings
toc: Why are race conditions so hard to reproduce?
:::

The steps of two threads can be interleaved in any order. The number of orders explodes with the number of steps, and the ones that fail almost never come up in ordinary runs, so “all tests pass” tells you little. {.law}

Two people share a paper ledger that says “balance 100”. Both come to record a deposit of 50. Both glance at the 100, both work out 150 in their heads, and one after the other they write 150. Neither made a mistake in arithmetic, and 50 has vanished.

In a program, `x = x + 1` is also three steps: read x, add 1, write it back. If two threads do it together, the later write can bury the earlier one. That is a **lost update**. When threads touch the same memory with no synchronisation and at least one of them writes, it is called a **data race**; when the result depends on who goes first, a **race condition**. How this plays out in hardware is told in [[how-cores-share-memory#ch5|two threads each add a million]]. Here there is one question: **how many orders are there?**

Thread A has n steps, so does B, and each thread keeps its own order. To line up all 2n steps you only have to choose which n places belong to A, so there are C(2n, n) ways. With 3 steps each that is {=ch1.free3}, with 9 steps each {=ch1.free9}, and with 15 steps each {=ch1.free15}. The grid below draws them. One step to the right is a step by A, one step up is a step by B, and every path from the bottom left to the top right is one interleaving.

::: lab ch1-model
model.title: Count every interleaving
model.how: Pick a program. Each dot means “A has done this many steps, B that many”. The redder it is, the more of the paths through it end badly; a hollow dot cannot be reached. Play the scheduler yourself with the two buttons, which let A or B take one step (the gold line is your path), or ask for a path that fails. Then move the “chance of switching” slider to see how likely one ordinary run is to go wrong; that chance is my own assumption, not a measurement.
ctl.scen: Program
scen.counter: Counter, no lock
scen.lock: Counter, with a lock
scen.stale: Check, then write
scen.cross: Two locks, opposite order
ctl.k: Additions per thread
ctl.p: Chance of switching after a step
btn.a: Step A
btn.b: Step B
btn.fail: Show a path that fails
btn.reset: Start over
cv.aria: Grid: the horizontal axis is the number of steps thread A has completed, the vertical axis thread B; dot colour shows what share of the interleavings through that point fail; the gold line is the current path
cv.x: steps by A →
cv.y: steps by B ↑
read.total: possible interleavings
read.bad: of which fail
read.prob: chance that one run fails
read.runs: runs for a 95% chance of seeing it
say.start: {bad} of the {total} interleavings fail. Use the buttons to arrange one yourself.
say.mid: Part way. {who}
say.block: {t} wants a lock the other thread holds and cannot move now.
say.free: Either thread can go next.
say.ok: This order works: {end}.
say.bad: *This order fails*: {end}.
say.jam: *Jammed*: each thread holds one lock and waits for the one in the other's hands. Nobody can move.
end.counter: x = {x}, and it should be {w}
end.lock: x = {x}, and it should be {w}
end.stale: plan {x} is live at the end, and it should be the newest, plan {w}
end.cross: both threads finished
:::

With the default counter and one addition each, {=ch1.c1bad} of the {=ch1.c1total} interleavings are wrong. Only two are right: A finishes before B starts, or the reverse. With two additions each, {=ch1.c2bad} of {=ch1.c2total} fail. Errors seem to be everywhere, so why do the tests keep passing?

Because the **number** of interleavings is not the **chance** of each one. A real machine does not toss a coin after every step. The operating system lets one thread run for a long stretch before it hands the CPU to another. The model assumes a one-in-a-million chance of switching after each step (a figure **chosen to make the point**, not measured). Then one run fails with a probability of {=ch1.ppm} in a million, and you need about {=ch1.runs} runs for a 95% chance of seeing a single failure. You run it a thousand times on your laptop and it is always right. On the same assumption, in production it runs a hundred million times a day and fails about two hundred times.

Now switch to “Check, then write” for a subtler kind. Each thread holds a numbered plan, A plan 1 and B plan 2, and the rule is “write only if mine is newer than the one in force”. **The check and the write are each indivisible**, so there is no data race. Yet {=ch1.s.bad} of the {=ch1.s.total} interleavings let the old plan overwrite the new one. A checks, finds that its plan is newer, and stalls; B checks and writes plan 2; A wakes up and, acting on what it learned, writes plan 1. The answer was true when A looked and stale when A wrote. This family is called **check-then-act**.

It is not a textbook curiosity. Late on 19 October 2025, Pacific time, DynamoDB, the database service in Amazon's us-east-1 region, became largely unreachable, and that phase lasted until 2:40 the next morning. According to AWS's own account, the root cause was a latent race condition. DNS is the internet's address book, turning names into addresses. Several independent programs apply numbered DNS plans (which name has which addresses), and each checks **once, before it starts**, that its plan is newer than the last one applied. That day one of them was unusually slow. By the time it reached the main endpoint its check was long out of date, and its old plan overwrote the new one. At almost the same moment, the program that had just applied the newest plan was cleaning up, and it deleted that old plan for being too old. The main endpoint was left with no addresses at all, the automation could not repair it, and in the end people had to do so by hand.

::: diagram dg-dns keys=dg.dns
cap: Figure 1. The race in the October 2025 outage, simplified from AWS's post-event summary. Too much time passed between the check and the write, and the answer went stale. Schematic; time is not to scale.
aria: Diagram: two timelines. The slow program checks first and writes its old plan much later; the fast program writes a newer plan in between and then deletes the old plan while cleaning up, leaving the record empty
slow: Slow program (old plan)
fast: Fast program (new plan)
chk: check: I'm newer
put: writes old plan
fput: writes new plan
clean: deletes old plan
gap: the answer goes stale in this gap
end: main endpoint has no addresses
:::

An older example had graver results: the Therac-25 radiation therapy machine. Between 1985 and 1987 it was involved in six known accidents with massive overdoses, causing deaths and serious injuries. Nancy Leveson and Clark Turner's investigation found that concurrent tasks in its software communicated through shared variables, that testing and setting those variables were not one indivisible action, and that the resulting race conditions played an important part in the accidents. One of them appeared only if the operator finished editing the entry within about 8 seconds. They also insist that races were not the single cause. Leaving so much of the safety to software, without independent hardware interlocks, was part of it too.

The model has only two threads. There is some support for that simplification: in 2008 Shan Lu and colleagues studied 105 real concurrency bugs in MySQL, Apache, Mozilla and OpenOffice, and 101 of them needed no more than two threads to show themselves. What the model leaves out is that real CPUs and compilers also reorder steps within a single thread, so even C(2n, n) is an undercount (see [[how-cores-share-memory#ch8|sequential consistency and the store buffer]]). {.take}

## How does a mutex let only one thread in? {#ch2}

::: strings
toc: How does a mutex let only one thread in?
:::

A lock turns a piece of code into a room that holds one. To build one correctly, “never two inside” is not enough: if someone wants in, someone must get in, and a thread that is nowhere near the door must not hold others up. {.law}

A train has one toilet and a sign on its door that turns red when it is occupied. Everyone follows the rule “look at the sign, enter only if it is green, then turn it red”, and it still goes wrong, because two people can see green at the same moment. Between looking and turning there is a gap. It is the check-then-act of chapter 1.

The code that only one thread may be in at a time is a **critical section**, and the thing that enforces it is a **mutex**, short for mutual exclusion. You lock before entering and unlock on leaving. Go back to the lab in chapter 1 and choose “Counter, with a lock”. A hole opens in the middle of the grid, exactly where both threads would be in the room, and it can no longer be reached. With 5 steps each there would be {=ch1.free5} interleavings; {=ch1.l1total} remain, and both are right. **A lock does not make the program cleverer. It closes the bad roads.**

::: diagram dg-gate keys=dg.gate
cap: Figure 2. The two ways through a lock. If it is free, one atomic instruction takes it and the kernel never hears about it. If it is held, the thread sleeps in the kernel until the holder wakes it. Schematic.
aria: Diagram: a thread tries to take the lock with an atomic instruction; on success it enters the critical section, on failure it sleeps in the kernel, is woken at unlock and tries again
try: try the lock
try2: one instruction
in: critical section
in2: one at a time
sleep: asleep in kernel
sleep2: uses no CPU
ok: free: got it
busy: held
wake: unlock wakes it, try again
:::

How is the door itself made? Today with an **atomic instruction**: the hardware guarantees that nobody can slip between looking at the sign and turning it ([[how-cores-share-memory#ch6|atomic instructions]]). A thread that does not get the lock can wait in two ways. It can stand at the door and keep looking, which is called **spinning**; that suits very short waits, but many spinners get in each other's way ([[how-cores-share-memory#ch10|how locks scale]]). Or it can go to sleep and give up the CPU, at the price of an extra system call to wake it. Linux's futex joins the two. While nobody competes, locking is a single atomic instruction in the user program and the kernel does not even know the lock exists; only a thread that must really wait goes into the kernel to sleep.

Can you build a lock without atomic instructions, from plain reads and writes? That question is where concurrent programming began. In 1965, in his lecture notes *Cooperating Sequential Processes*, Dijkstra set the problem out and credited the first correct solution to the Dutch mathematician Dekker. His requirements come down to three: **at most one inside at a time**; **if some want in, they must not all be stuck at the door for ever**; and **a thread that has stopped well outside must not keep the others out**. In 1981 Gary Peterson gave a far simpler version in a two-page note. Each thread has a flag, and there is one shared sign saying whose turn it is. To enter, raise your flag, then set the sign to **the other thread**, then wait until either the other's flag is down or the sign points to you.

::: lab ch2-model
model.title: Four lines of lock, and one line wrong
model.how: Pick a version. The program searches every state the two threads can reach and tests the three requirements. If one of them fails, the shortest route to the failure is listed below; drag the slider to walk through it.
ctl.v: Version
v.flags: Flags only
v.turn: Turn only
v.peterson: Peterson: flag, then turn
v.swapped: Turn first, then flag
v.buffer: Peterson, writes arrive late
v.fence: Late writes, plus a fence
ctl.i: Step
read.mutex: Never both inside
read.prog: Never both stuck at the door
read.alone: Outsiders don't block
read.states: reachable states
log.aria: Steps of the counterexample
op.setFlag: raises its flag
op.setTurn: sets the sign to “the other first”
op.seeFlag1: looks: the other flag is up
op.seeFlag0: looks: the other flag is down, *goes in*
op.turnMine: reads the sign: my turn, *goes in*
op.turnOther: reads the sign: the other first, keeps waiting
op.leave: comes out
op.clearFlag: comes out and lowers its flag
op.flushF1: its raised flag is at last visible to the other
op.flushF0: its lowered flag is at last visible to the other
op.flushT: its write to the sign is at last visible to the other
say.fine: All {n} reachable states searched. All three requirements hold.
say.both: *Both threads are inside at once*. It takes only {k} steps, and {b} such states can be reached.
say.stuck: Both flags are up and each waits for the other to lower its own: *nobody can ever get in*.
say.alone: The sign points to the other thread, which is outside and has no plans to come. The one that wants in *waits for ever*.
:::

The default, Peterson's algorithm, has just {=ch2.states} reachable states, and in none of them are both threads inside. Why? Suppose A is already inside, with its flag up all the while. Then B can enter only if the sign points to B. B itself wrote “A first”, so only A can have turned the sign to B, and it must have done so after B wrote. But then, when A went to look after writing the sign, B's flag was already up and the sign pointed to B, so A could not have entered. That contradicts the assumption, so the two are never inside together. Waiting is bounded as well: once your flag is up and your sign is written, the other thread can get in at most {=ch2.bypass} more time.

Try the other versions. **Flags only**: both raise a flag, both wait, jammed. **Turn only**: never two inside, but they must alternate, and if the other never comes you never get in. **Turn first, then flag**: the same two lines in the other order let both in, in as few as {=ch2.swapSteps} steps. The last pair matters most. The program is untouched, but **a write takes a while to become visible to the other thread**, which is what the store buffer in x86 and other real CPUs does. Now there are {=ch2.bufBoth} reachable states with both inside. Add a **fence**, which makes a thread wait until its own writes have taken effect before it looks at the other, and the lock is right again ([[how-cores-share-memory#ch9|fences, acquire and release]]).

The practical lesson: Peterson's algorithm is for understanding the problem. **Do not write your own lock; use the one your language or system provides.** It contains the atomic instruction and the fences it needs. Locking also comes with a promise that is easy to forget: whatever one thread wrote before unlocking, the next thread is sure to see after locking. If you lock only the writes and not the reads, you lose it.

The search proves something about these small two-thread programs, not about yours. In the model a thread that goes in always comes out. A real one may throw an exception inside and forget to unlock, and everyone behind it waits for ever, which is why many modern languages release a lock when its scope ends. And if the holder loses the CPU to some other task, you get priority inversion: see [[how-an-os-shares-a-cpu#ch6|the reboots on Mars]]. {.take}

## Why do you wait on a condition variable in a while loop? {#ch3}

::: strings
toc: Why wait on a condition variable in a while loop?
:::

A lock keeps threads from entering together; a condition variable lets a thread wait until something is true. Being woken only means that things **may** have changed, so a woken thread has to check again. {.law}

A bakery shelf holds one loaf. The baker puts bread on it and waits when it is full; customers take bread and wait when it is empty. A lock guards the shelf, so only one person can touch it at a time.

The crudest way to wait is to unlock, look, lock, over and over, burning CPU. It is worse to wait while holding the lock: the customer clutches the lock and waits for bread, the baker cannot get in, and the bread never comes. What is needed is an action that does two things **at once**: release the lock and go to sleep. That is the “wait” of a **condition variable**. Whoever changes the situation sends a signal; the sleeper wakes, **takes the lock again**, and carries on.

::: diagram dg-cv keys=dg.cv
cap: Figure 3. One wait on a condition variable. “Unlock and fall asleep” is a single indivisible step. A woken thread has to queue for the lock again, and until it gets it, others can go in first. Schematic.
aria: Diagram: a thread holding the lock finds the condition false, releases the lock and sleeps; another thread changes the state and signals; the sleeper joins the queue for the lock, competing with newcomers, then takes the lock and checks the condition again
hold: holds lock, checks
wait: asleep on the condition
queue: awake, waiting for lock
other: a newcomer
go: gets on with its work
no: false: unlock and sleep
sig: signalled
get: got it
again: checks again
race: may get in first
yes: true
:::

The trouble lies in the gap between waking up and having the lock again. In the late 1970s the designers of Mesa, a language at Xerox, made a deliberate choice: a signal is only a **hint**, with no promise that the condition still holds on waking. Lampson and Redell's 1980 paper gives the pattern that has been standard ever since: a `while` loop that waits as long as the condition is false, not an `if` that looks once. Today's POSIX standard goes a step further and allows **spurious wakeups**: a wait may return although nobody signalled.

::: lab ch3-model
model.title: The shelf: look again after waking, or not?
model.how: Bakers (P) put loaves on the shelf, customers (C) take them. Each step is one thread taking the lock and running until it releases it. Choose what a woken thread does and who gets woken. The program searches every possibility for two bad endings: someone takes from an empty shelf (or overfills it), and everyone is asleep.
ctl.chk: After waking
chk.if: just go on (if)
chk.while: check again (while)
ctl.sig: Wake whom
sig.one: one condition variable, wake one
sig.two: two condition variables, wake one across
sig.all: wake everyone
ctl.np: Bakers
ctl.nc: Customers
ctl.cap: Shelf holds
ctl.spur: Allow spurious wakeups
ctl.i: Step
read.err: empty or overfull shelf
read.sleep: everyone asleep
read.states: reachable states
r.no: cannot happen
r.yes: can happen
log.aria: Steps of the counterexample
op.sleepP: shelf full, unlocks and sleeps
op.sleepC: shelf empty, unlocks and sleeps
op.resleepP: awake, looks again: still full, back to sleep
op.resleepC: awake, looks again: still empty, back to sleep
op.errorP: assumes there is room and adds without looking: *shelf overfull*
op.errorC: assumes there is bread and takes without looking: *nothing there*
op.doP: puts a loaf on the shelf{w}
op.doC: takes a loaf{w}
op.spurious: wakes up although nobody called
wake: , wakes {w}
shelf: loaves on the shelf: {b}
say.fine: All {n} reachable states searched. Neither bad ending can be reached.
say.error: *Someone acted on old news*. Shortest route, {k} steps: the shelf was as described when the sleeper was woken, and had changed by the time it got the lock.
say.asleep: *Everyone is asleep*, with nobody left awake to wake the others. Shortest route, {k} steps: one signal went to the wrong thread.
say.asleepSpur: A state with everyone asleep can be reached (shortest route, {k} steps). From there only a lucky spurious wakeup gets things moving.
:::

The default is one baker, two customers, and `if`. It takes only {=ch3.errSteps} steps to fail. Customer C1 finds the shelf empty and goes to sleep. The baker puts a loaf on it and wakes C1. Before C1 has the lock again, customer C2 comes in and takes the loaf. C1 carries on, reaches out, and there is nothing there. C2 did nothing wrong; it just arrived at a good moment.

Change `if` to `while` and that error goes, but another appears: **everyone is asleep**. There is one condition variable, so baker and customers sleep in the same place. A customer who has taken the loaf signals, meaning to wake the baker, and wakes the other customer instead, who sees that the shelf is still empty and goes back to sleep. Nobody is awake any more. Keep the `while` and add either of two fixes, and the lab finds no bad state: use two condition variables, “there is room” and “there is bread”, each with its own sleepers; or simply wake everyone, which costs more effort but never misses the right one.

One more small trap. Go down to one customer and back to `if`. Both bad endings vanish, and `if` looks correct. Tick “Allow spurious wakeups” and it is wrong again. **Happening to work on your machine and being correct by the rules are different things.**

The same job can be done with the **semaphore**, which Dijkstra described in those 1965 notes: a counter that never goes below zero. The operation P takes one away, waiting if there is none to take; V adds one. The empty places on the shelf are one semaphore and the loaves another. The difference from a condition variable is that **a semaphore remembers**. If V comes before P, it is not lost. A signal on a condition variable with nobody waiting is simply wasted, which is why the condition itself has to live in a variable guarded by the lock.

The model treats “everything done while holding the lock” as one step. That is safe, because the lock keeps others out in between. It does not model fairness in who gets the lock: when neither bad ending exists, it still does not follow that every customer eventually gets bread. {.take}

## What causes a deadlock, and how do you prevent it? {#ch4}

::: strings
toc: What causes a deadlock, and how to prevent it?
:::

A deadlock needs four conditions at the same time; break any one of them and it cannot happen. The usual way is to put all locks in an order and have everyone take them from smallest to largest. {.law}

Two cars meet head-on on a one-lane bridge. Each holds half of it and waits for the other to back up. Neither has broken a traffic rule, and neither can move.

Go back to the lab in chapter 1 and choose “Two locks, opposite order”. Thread A takes lock 1 and then lock 2; B takes lock 2 and then lock 1. Money transfers are a common origin: one goes from account X to Y, another from Y to X, and each locks the paying account first. Of the {=ch4.x.total} possible interleavings, {=ch4.x.jam} jam. Once A has its first lock and B has its first, nothing they do afterwards helps.

::: diagram dg-progress keys=dg.progress
cap: Figure 4. Two locks taken in opposite order. A's progress runs to the right, B's upwards, and a path can only go right or up. The two shaded blocks are forbidden, since both threads would hold the same lock. A path that enters the red square has walls ahead and above, so deadlock is certain. Coffman and colleagues used this kind of picture in 1971 and credited it to Dijkstra. Schematic.
aria: Diagram: a progress plane with two overlapping forbidden blocks forming a cross; the notch at the lower left is marked as a red deadlock trap; one safe path goes around it and another path enters it and stops
x: A's progress →
y: B's progress ↑
r1: A: lock 1
r2: A: lock 2
b1: 2: B wants lock 2
b2: 1: B wants lock 1
trap: trap
wall1: both on lock 1
wall2: both on lock 2
safe: a way around
:::

In 1971 Coffman, Elphick and Shoshani summed up four conditions that always hold when there is a deadlock: {#cond}

- **Mutual exclusion**: a thing can be used by only one at a time. {#c1}
- **Hold and wait**: you hold some things while waiting for others. {#c2}
- **No preemption**: nothing can be taken from its holder by force. {#c3}
- **Circular wait**: A waits for B, B waits for C, and so on, and the last waits for A. {#c4}

Draw “who waits for whom” as arrows and circular wait is a **cycle** in a graph, which standard graph algorithms can find ([[graph-algorithms|graph algorithms]]). Databases often do exactly that: they let deadlocks happen, look for cycles now and then, and roll one transaction back ([[how-a-database-keeps-its-promises#ch4|two-phase locking and deadlock]]). Locks in ordinary programs usually have no rollback to fall back on, so prevention is more common.

The most famous example began as an examination problem in Dijkstra's course in the autumn of 1965. Tony Hoare later gave it its name: the **dining philosophers**. Five philosophers sit around a table with one fork between each pair, and eating takes both the left fork and the right one. Everyone picks up the left first, then the right. If all five reach out together, each has a fork in the left hand and every right-hand fork is in a neighbour's hand: a cycle of length 5.

::: diagram dg-philo keys=dg.philo
cap: Figure 5. Five philosophers and five forks. Left: everyone takes the left fork first, and the arrows (“waits for a fork held by”) close into a ring. Right: the last philosopher takes the lower number, fork 0, first, and the ring is cut. Schematic.
aria: Diagram: on the left five circles in a ring joined head to tail by arrows; on the right the same five circles with one arrow missing
ring: left, then right
cut: lower number first
loop: a ring: deadlock
open: cut: someone eats
:::

::: lab ch4-model
model.title: Dining philosophers: how long until they jam?
model.how: At each step one philosopher, picked at random, acts. One without forks reaches for the first with the “chance of being hungry”; one holding a fork tries for the second; one who is eating puts both down; if the fork is taken, the step is wasted. Everyone is equally likely to be picked, and that rule is my own invention. The curve is the probability of having jammed by a given step, worked out exactly as a Markov chain, not sampled.
ctl.mode: House rule
m.naive: Left first, then right
m.order: Lower number first
m.waiter: At most N − 1 may reach
ctl.n: Philosophers
ctl.h: Chance of being hungry
cv.aria: Line chart: the horizontal axis is the number of steps on a logarithmic scale, the vertical axis the probability of having deadlocked by then
cv.x: steps (log scale)
cv.y: chance of having jammed
read.half: even odds of a jam by
read.p: jammed after 1,000 steps
read.states: reachable states
read.dead: of which jammed
say.naive: {n} philosophers, {h}% chance of being hungry: by {half} there are even odds that *the whole table has jammed*. Turn the hunger down and that day comes much later, but it comes.
say.order: Lower number first: of {s} reachable states, *not one is jammed*. Deadlock has not become rare, it has become impossible.
say.waiter: A limit on who may reach: of {s} reachable states, *not one is jammed*. Someone can always get both forks.
:::

This is a **Markov chain**: the next step depends only on who holds what now ([[markov-chains]]), so the probabilities can be carried forward exactly. By default there are five philosophers, all impatient to eat. The table has only {=ch4.states} reachable states, and just {=ch4.dead} of them is jammed, yet under the made-up rule above, after {=ch4.half} steps there are even odds of having fallen in. It is a pit with a way in and no way out, and given enough time you will be in it.

Now lower the chance of being hungry from 100% to 5%. Not a word of the program has changed, and the time to even odds goes from {=ch4.half} steps to about {=ch4.halfLow}. That is the nastiest thing about deadlock: **under a light test load you almost never see it, and in production, the busier you are, the likelier it gets.**

Switch to “Lower number first”. Only the last philosopher changes a habit, taking fork 0 before fork {=ch4.last}, and deadlock is gone for good. The reason is short. Suppose there were a cycle, in which everyone holds a fork and waits for one with a higher number. Go around the cycle and the numbers keep rising, yet you must end up where you started: a contradiction. The argument does not care how many locks or threads there are, so **ordering the locks** is the cheapest cure. For the transfer, lock the lower account number first. That breaks the fourth condition. To break the second, take everything you need in one go or nothing at all. To break the third, if you cannot get the second lock, put the first one down and try again later; but watch out for two threads that put down and pick up in step, always moving and never getting anywhere, which is called **livelock**.

In real programs the order is often well hidden: you hold a lock and call somebody else's function, and it takes another. Hence one more working rule: **do not call code you don't know while holding a lock**. A “step” in the model is not a unit of time, and the curve cannot be converted into seconds. It only shows whether deadlock will come and how load moves the date. {.take}

## Can you do without locks? CAS and the ABA problem {#ch5}

::: strings
toc: Can you do without locks? CAS and ABA
:::

You can prepare the result first and then use one atomic instruction: “swap it in if nobody has touched this”. One stalled thread can no longer stop everybody, but “the value is the same” does not mean “nobody touched it”. {.law}

Locks have a basic weakness. If the holder stops, because it is switched out, reading from disk or has crashed, everyone waits. Can we do without the door?

An old method for shared documents is to note the version when you open one, and on saving to say “replace it with mine if it is still that version”; if not, you start again. CPUs have an instruction that means the same, **compare-and-swap**, or CAS ([[how-cores-share-memory#ch6|atomic instructions]]). You give it an address, an old value and a new one. If the address still holds the old value, it puts in the new one and reports success; otherwise it does nothing and reports failure; and nobody can get in between. Programs use it in a loop: read the old value, compute the new one, CAS, and on failure start over. Write the counter that way and the errors of chapter 1 are gone, with no lock.

If you failed, somebody else succeeded. So whoever stalls, **some thread is always making progress**, and that property is called **lock-free**. It does not promise that you make progress; you might keep failing. The stronger property, that every thread finishes in a finite number of its own steps, is called **wait-free**, and it is harder to achieve.

Swapping a number is easy. A data structure needs more care. A stack is a pile of plates, stored as a linked list: `top` points to the uppermost node A, A points to B, and B to C. To pop A, read that `top` is A, read that the one after A is B, then CAS: “if `top` is still A, make it B”. It looks watertight.

::: diagram dg-aba keys=dg.aba
cap: Figure 6. ABA. Thread 1 notes “top is A, next is B” and stalls. When it returns, the top is indeed A again, but B was freed long ago. CAS compares only A, succeeds, and points the top at memory that no longer belongs to the stack. Schematic.
aria: Diagram: the stack at four moments. First A, B, C; then only C, with A and B freed; then A is back on top of C; finally thread 1's compare-and-swap points the top at the freed B
s1: ① What thread 1 saw
s2: ② Thread 2 pops A and B
s3: ③ A's address is used again
s4: ④ Thread 1's CAS
note1: noted: top is A, next is B
note2: A and B have been freed
note3: top is A again, but C is below it
note4: top is A? Yes. Make it B.
gone: freed
:::

::: lab ch5-model
model.title: Thread 1 takes a nap
model.how: The stack is A → B → C. Thread 1 wants to pop one node. Thread 2 pops two and frees them, then asks for a new node and pushes it. I assume the allocator hands back the first address that was freed. The steps below show the interleaving in which thread 1 stalls just before its CAS; drag the slider to watch the stack. The readouts count every interleaving.
ctl.mode: Method
m.plain: Compare the address only
m.tag: Address plus version
m.hazard: Announce “I'm reading it”
ctl.i: Step
read.total: all interleavings
read.bad: stack corrupted
read.uaf: read freed memory
log.aria: Steps of the demonstration
top: top
freed: freed:
nofreed: no freed nodes
op.readTop: reads top: {v}
op.announce: announces: I am reading {v}
op.recheckOk: looks at top again: still {v}, safe
op.recheckNo: looks at top again: no longer {v}, start over
op.readNext: reads the node after {v}: {w}
op.readFreed: reads the node after {v}: *{v} has already been freed*
op.casOk: CAS: is top still {v}? Yes, make it {w}
op.casNo: CAS: is top still the {v} I saw? *No*, start over
op.casFree: CAS succeeds; pops {v} and frees it
op.casKeep: CAS succeeds; pops {v}, but someone is reading it, so *it is not freed yet*
op.allocOld: asks for a node and gets the address of {v} back; points it at {w}
op.allocNew: asks for a node and gets a fresh one, {v}; points it at {w}
op.pushOk: CAS succeeds; {v} is pushed
op.pushNo: CAS fails, start over
who: Thread {t}
say.plain: *The CAS succeeded and the stack is broken*: top points to B, which thread 2 took and freed long ago. {bad} of the {total} interleavings break this way.
say.tag: The version has changed, so the CAS fails, thread 1 goes round again and gets the right answer. The stack no longer breaks, but {uaf} interleavings still read freed memory.
say.hazard: Thread 2 sees the announcement and does not free A, so the new node has to use another address. Of {total} interleavings, {bad} break the stack and {uaf} read freed memory.
:::

In the default demonstration thread 1 stalls just before its CAS. Thread 2 pops A, pops B, frees both, then asks for a node to push, and the allocator happens to give it A's address again. Thread 1 wakes up. Is `top` A? Yes. Make it B. The CAS succeeds, but B is no longer ours. The value went from A to something else and back to A, and nothing shows that it moved: this is the **ABA problem**. According to Maged Michael, it was first reported in the documentation of CAS on the IBM System/370. Of {=ch5.total} interleavings only {=ch5.bad} break this way, so here is another bug that is hard to reproduce.

**Give `top` a version number** that goes up on every success, have CAS compare address and version together, and the stack stays whole (provided the number is large enough never to wrap around to an old value). One readout remains, though. In {=ch5.uaf} interleavings thread 1 reads a node that **has already been freed**. Without a lock, nobody knows who is looking at a piece of memory right now, so nobody knows when it is safe to free it. This is the **memory reclamation** problem, and it is often harder than the algorithm itself. Michael's **hazard pointers** (2004) are one answer: announce publicly what you are about to read, then **look at `top` once more** and read on only if it has not changed; and check the announcements before freeing. Switch to the third method and both readouts drop to zero. That second look cannot be skipped, and the announcement must be visible to others before you take it, which on real CPUs usually needs a fence like the one in chapter 2. Leave out either and freed memory gets read again. In the lab every step takes effect at once; it does not model writes that arrive late. A garbage-collected language solves most of this for you, since a node somebody still refers to is not reclaimed; but if the program itself reuses the same node, ABA comes back.

Lock-free does not mean faster. All the threads still fight over one address, its cache line shuttles between cores ([[how-cores-share-memory#ch7|how long a line takes to move]]), and with enough of them most of the work is retries. The gain is that **nobody can hold up everybody by stopping**. In everyday code, use an existing lock-free queue or atomic counter and do not invent one. The model has only two threads and three nodes, and the allocator's behaviour is a hand-picked worst case. It shows that this can break, not how often it does. {.take}

## When is a concurrent object correct? Linearizability {#ch6}

::: strings
toc: When is a concurrent object correct? Linearizability
:::

Every operation should look as if it happened all at once, at some instant between its start and its end. If you can pick such an instant for each operation so that the whole becomes a sensible single-threaded story, the object behaved correctly. {.law}

With one thread it is easy to judge a queue: first in, first out. What if two threads use it together? One puts in x while the other, at almost the same time, puts in y. Which comes first? Either will do. But if x was **completely in** before the other thread began to add y, and y still ends up ahead of x, something is wrong.

In 1990 Maurice Herlihy and Jeannette Wing turned this intuition into a definition, **linearizability**. Each operation is a stretch of time from call to return. Mark a point within each stretch, meaning “it took effect here”, and list the operations in the order of their points. If some choice of points gives a list that makes sense for a single thread, the history is linearizable. Two things are preserved: operations look instantaneous, and one that finished before another started comes first.

::: lab ch6-model
model.title: Pick the instant each operation took effect
model.how: The four histories of a first-in, first-out queue come from Herlihy and Wing's paper. A bar is one operation from call to return; a bar with no right end had not returned when the record stops, and may count as done or as not done yet. Drag each slider to place the dot inside its bar so that the order of “put” and “got” makes sense. Meanwhile a checker tries every possible order.
ctl.h: History
h.h1: H1
h.h2: H2
h.h3: H3
h.h4: H4
cv.aria: Timeline: one row per thread; bars show when each enqueue or dequeue began and ended; dots show the instants the reader has chosen
cv.e: put {v}
cv.d: got {v}
cv.t: time →
ctl.pt: {p}: {o}
read.you: your order
read.verdict: does it make sense?
read.legal: orders that make sense
r.ok: yes
r.bad: no
say.ok: Your points work: in this order an ordinary single-threaded queue would give the same answers. The history *is linearizable*.
say.no: In your order, when “got {v}” comes up, {v} is not at the front of the queue. *Try other points*; there is an order that works.
say.never: In your order, when “got {v}” comes up, {v} is not at the front of the queue. The checker tried all {n} orders and *none of them works*: this history is not linearizable.
:::

In H1 the two “puts” overlap, so you may choose which came first; but x was taken out first, so x must take effect first. Drag the first dot to the left and it works. H2 is only slightly different: putting x was completely over before putting y began, and yet y came out. No points will do. H3 looks odd, since x is taken before “put x” has returned, but nothing is wrong: the put may take effect before it returns. In H4 y is put in once and taken out twice, which cannot be.

This definition gives us a ruler for the earlier chapters. In a queue guarded by a lock, an operation takes effect inside the critical section. In a lock-free stack a successful push or pop does so at the instant its CAS succeeds, its **linearization point**. The broken stack of chapter 5 would hand the same node to two threads, which is the same fault as H4. When documentation calls a container **thread-safe**, it usually means this: **each basic operation** is linearizable. Counting the elements or walking through them is often an exception, so read the documentation.

And it means no more than this. Ask “is the key there?”, then “put it in”, and two correct operations add up to the check-then-act of chapter 1. That is why such containers offer combined operations, such as “put if absent”. Herlihy and Wing proved that a system made of linearizable objects is itself linearizable; but that does not make your intention **across several operations** into one unit. For that you need a bigger lock, or a database transaction ([[how-a-database-keeps-its-promises#ch3|serializability]]).

The same definition is used to judge data spread over several machines: see [[how-machines-agree#ch6|are you reading the latest value?]]. Checking one history can reveal an error but cannot prove a program right on all histories. The number of orders also explodes with the number of operations; every order can be tried here only because there are at most 5. {.take}

## Is message passing safer than shared memory? Channels, actors and async/await {#ch7}

::: strings
toc: Is message passing safer? Channels, actors, async
:::

Give every piece of data one owner, and have others send it messages. Data races disappear. Race conditions and deadlocks do not: they move into the order of the messages, and into every await. {.law}

In a restaurant the waiters do not go into the kitchen and stir the pans. They pin orders to the hatch and the cook works through them one at a time. Only the cook touches the stove, so it needs no lock. The Go language has a slogan for this: “Do not communicate by sharing memory; instead, share memory by communicating.”

::: diagram dg-models keys=dg.models
cap: Figure 7. Four ways to keep shared data in order. Each decides who may touch the data and when; they differ in where the waiting takes place. Schematic.
aria: Diagram with four panels. Lock: two threads reach the data through a lock. Channel: one thread hands the data to another. Actor: messages queue in a mailbox and the owner handles them one by one. Event loop: one thread runs pieces of several tasks in turn
lock: Lock
lockn: wait at the lock
chan: Channel
chann: wait for the receiver
actor: Actor
actorn: wait in the mailbox
loop: Event loop
loopn: wait at an await
data: data
box: mailbox
:::

There are several versions of this road. **Channels**: in *Communicating Sequential Processes* (CSP), in 1978, Tony Hoare proposed treating input and output as basic actions of programming. Go's channels are close relatives: on an unbuffered channel a hand-over happens only when both sender and receiver are ready. **Actors**: the name comes from a 1973 paper by Carl Hewitt and colleagues. In the form common today, each actor has private state and a mailbox and handles one message at a time. Erlang's processes are close to this, and communicate by asynchronous signals. Some languages enforce “one owner” for you; in others it is only a convention. In Go, if you send a pointer and then go on changing what it points to, you still have a data race.

An **event loop** goes further: one thread runs one short piece, finishes it, and takes the next. Redis mostly works this way ([[how-redis-answers-in-microseconds#ch1|Redis's event loop]]), as does each Nginx worker ([[how-nginx-handles-ten-thousand-connections#ch1|ten thousand connections]]), with the operating system reporting which connection has news ([[how-the-os-talks-to-hardware#ch11|epoll and io_uring]]). JavaScript in browsers and Node.js runs like this too ([[how-v8-runs-javascript#ch9|the event loop and microtasks]]). **async/await** lets you write “wait, then go on” as if it were ordinary code. A function that can stop in the middle and later resume from the same place is a **coroutine**, and `await` marks where it may stop.

With just one thread, can there still be a race condition? Yes. Here is code that sells the last ticket:

`if (tickets > 0) { await pay(); tickets = tickets - 1 }`

Two customers' tasks run on one thread. The first sees that 1 ticket is left and stops at the `await` for the payment. The second comes in and also sees 1. Both pay, and the count becomes −1. Go back once more to the lab in chapter 1 and choose “Check, then write”. Read the two threads as two coroutines and “switching” as `await`, and it is the same grid: every step is indivisible, and still {=ch1.s.bad} of the {=ch1.s.total} orders fail. The ticket code fails more easily: whenever both customers check before the other's ticket is taken off, one too many is sold, which happens in {=ch7.t.bad} of {=ch7.t.total} orders. Take out the `await` in the middle, so that check and write become one piece, and there is no place left to switch. **In a single-threaded event loop, the code between two awaits is locked for free; every await you write is one more place where that lock may be let go.**

Deadlock moves house too. If two tasks each send to the other on an unbuffered channel before receiving, neither finds the other ready to receive. That is the cycle of chapter 4 with channels in place of locks. Actor X waiting for a reply from Y while Y waits for one from X is the same thing. In 2019 Tengfei Tu and colleagues studied 171 concurrency bugs in six Go projects, among them Docker, Kubernetes and gRPC. Of the bugs in which something was stuck, about 58% came from misused message passing, more than from misused shared memory.

Why do it then? Because it makes the **design** clearer: each piece of data has one owner, and to change it you go to the owner. The price is that mailboxes grow, and someone has to decide what happens when they are full; that a busy owner becomes the bottleneck; and that one long computation without an `await` makes everyone on the event loop wait. The study counts bugs that were found and fixed, in six projects. It shows that passing messages is not automatically safe, not that it is more dangerous. {.take}

## How much does a lock cost, and why is one big lock often right? {#ch8}

::: strings
toc: What does a lock cost, and why one big lock?
:::

The work done under a lock has to be done one at a time, and it sets a ceiling that more cores cannot lift. But the finer you split a lock, the more ways there are to get it wrong, so start with one big lock, measure, and split afterwards. {.law}

A supermarket has 16 customers filling their baskets and a single checkout. However fast they shop, they pay one by one.

Suppose each job spends 5% of its time holding the same lock. By Amdahl's law ([[why-compute-waits-for-memory#ch5|scaling to many cores]]), 16 cores can be at most {=ch8.a5n16} times as fast and 64 cores at most {=ch8.a5n64} times, and no number of cores reaches 20 times. Cut the locked share to 1%, and 64 cores can be {=ch8.a1n64} times as fast. Both shares are examples, and the formula assumes that waiting for the lock costs nothing in itself, so reality can only be worse. This is why **holding the lock for less time** often helps more than a faster lock. Work the result out first and go in only to change it, and never read a disk, make a network request or write a log while holding it.

Waiting for a lock can itself be shockingly expensive. In the late 1970s Blasgen, Gray and colleagues at IBM saw something in the System R database that they named a **lock convoy**, after the line of cars stuck behind a slow one on a two-lane road. By their account, setting and clearing a lock takes about 10 instructions if nobody is waiting. If somebody is, it takes 50 plus two process switches, several thousand in all. If the holder of a popular lock happens to lose the CPU, a long queue forms at once. And because the lock is handed over first come, first served, every hand-over has to wake a sleeping process. The queue keeps itself going, and the machine spends most of its time switching.

::: diagram dg-convoy keys=dg.convoy
cap: Figure 8. A lock convoy. Top: nobody competes, and each thread takes the lock briefly and moves on. Bottom: once a queue has formed, the lock is always handed to a thread that is still asleep, and sits idle until it wakes. Schematic, not to scale.
aria: Diagram: in the top row the lock is held briefly with long free gaps; in the bottom row there is a waking delay between every two holds and the queue does not clear
free: No competition
jam: A convoy has formed
hold: holding the lock
wake: waiting for the next to wake
queue: the queue does not clear by itself
time: time →
:::

Their cure was not to name a successor on releasing the lock, but to wake the waiters and let whoever gets there first have it. A thread that is already running can then go straight on, and the queue soon clears. The price is that first come is no longer first served. It is a common trade: **more fairness, more switching**.

Splitting one big lock into many small ones lets unrelated operations go on together; a lock for each bucket of a hash table is an example. But every extra lock is one more place where the order of chapter 4 has to be kept, and an operation that spans two buckets shows its half-finished state to others again. Split too finely and several locks end up on one cache line, slow even when nobody competes ([[how-cpu-caches-work#ch9|false sharing]]).

So there is no shame in starting with one big lock. With only one lock there is no ring of locks waiting for each other (unless a thread that holds it tries to take it again and locks itself out), and there is only one place to check. When measurement shows that it really is the bottleneck, try things in this order: move work out of the lock; let each thread keep its own tally and merge at the end; partition the data; and only then consider finer locks or lock-free structures. In the study of 105 real bugs, 73% of those that were not deadlocks were fixed without adding or changing locks, some by changing the order of things or the design. A lock is not the only repair.

The speed-ups in this chapter come from a formula, not a measurement. A real program is also limited by memory bandwidth, caches and scheduling, and only a measurement under your own load counts. {.take}

## Where is the frontier? (December 2026) {#ch9}

::: strings
toc: Where is the frontier? (December 2026)
:::

People are bad at imagining every interleaving, so recent work tries not to depend on imagination: let the compiler reject some errors, let the syntax govern when tasks begin and end, and let machines search the interleavings. {.law}

<span class="g g1">established</span> means written into official documentation or released; <span class="g g2">demonstrated</span> means built, with a public account of its use; <span class="g g3">claimed</span> means a team's description of its own system, which I have not checked independently. {#p.key}

- <span class="g g1">established</span> **Data races ruled out at compile time.** Rust marks types in two ways: whether they may be sent to another thread (Send) and whether several threads may refer to them at once (Sync). A program that breaks the rules does not compile. Its official documentation is careful about the claim: safe Rust guarantees the absence of **data races**, but does not prevent general **race conditions**, and a deadlock counts as “safe”. The “Check, then write” of chapter 1 compiles without complaint. {#f1}
- <span class="g g1">established</span> **Structured concurrency.** The rule: tasks started inside a block must all have ended before the block is left, and if one fails, the rest are cancelled. Python has had `TaskGroup` since 3.11. Java has incubated and previewed the idea since JDK 19, and according to OpenJDK's JEP 543 it becomes a permanent feature in JDK 28; as I write, that proposal is marked “Integrated” and JDK 28 has not been released; it is scheduled for March 2027. It cures leaked tasks and lost errors, not data races. {#f2}
- <span class="g g1">established</span> **Removing a global lock.** CPython has long had a global interpreter lock that lets only one thread run Python code at a time: one big lock indeed. Since 3.13 there has been an official build that can turn it off. The 3.14 release notes put the cost to single-threaded code at roughly 5% to 10%. The documentation recommends explicit locks over relying on the internal locks of built-in types. {#f3}
- <span class="g g1">established</span> **A clock that tests can control.** `testing/synctest` in Go 1.25 (2025) runs a concurrent test in an isolated “bubble” where time is fake and jumps forward only when every goroutine (Go's lightweight thread) in it is blocked, so testing timeouts and retries no longer depends on luck. Go has long shipped a race detector, whose documentation gives a warning: it finds only races that actually happen at run time, and cannot see code that did not run. {#f4}
- <span class="g g2">demonstrated</span> **Letting a machine search the interleavings.** Microsoft's CHESS (2008) takes over thread scheduling and tries different interleavings systematically, starting with those that switch least, because many bugs show up after a few switches in particular places. When it finds one, it can replay it exactly. “Show a path that fails” in chapter 1 uses the same idea: each of the three programs that can fail needs just one or two switches. {#f5}
- <span class="g g3">claimed</span> **Model first, then code.** Engineers at Amazon report that they have described critical protocols since 2011 in TLA+, a mathematical language for stating what states a system has and how they may change, and had a model checker, a program that searches those states automatically, look for a path that breaks the requirements. In part of DynamoDB's design it found a bug that could lose data, whose shortest trace had 35 high-level steps. It is the same kind of method as the search in chapter 2, on a far larger scale. That work modelled replication and fault tolerance. The 2025 outage was in DNS management, and AWS's account does not say whether that part had been modelled. Either way, **model checking covers only what is written into the model.** {#f6}
- <span class="g g3">claimed</span> **Deterministic simulation.** In a 2021 paper the FoundationDB team say that they built the simulator before the database. Network, disks, many machines and failures are all simulated in a single process from a seed, and when something breaks, the same seed replays it step for step. That removes “cannot reproduce” at the root, at the price of writing the whole system this way from the first day. {#f7}

Each of these covers one stretch: the compiler takes data races, structured concurrency the lives of tasks, search and simulation the order of events. None of them decides for you **which steps have to count as one**. That is still design. {.take}

## What should you check before writing concurrent code? {#ch10}

::: strings
toc: A checklist before you write concurrent code
:::

First try not to share. If you have to, say which steps must stay together, and only then choose a tool. {.law}

{.qs}
- **Does this data have to be shared?** A copy for each thread merged at the end, or data that never changes once built, needs no lock (chapters 7 and 8). {#q1}
- **Which steps have to count as one?** Write it in a sentence, such as “the balance must not change between checking it and taking the money”. If you cannot write that sentence, you will not put the lock in the right place either. Stop and look at every “check, then do” (chapter 1). {#q2}
- **Does every access go through the same lock?** Include the places that only read. Next to the variable's declaration, write a comment saying which lock guards it (chapter 2). {#q3}
- **Will anyone ever hold two locks?** Then fix an order and write it down. While holding a lock, do not call code you don't know, do not do I/O, and do not `await` something whose duration you cannot state (chapters 4 and 8). {#q4}
- **Do you check again after waking?** Always wait for a condition in a `while` loop; if you are unsure whom to wake, wake everyone. Better still, use a ready-made blocking queue (chapter 3). {#q5}
- **Are you using ready-made parts?** Take locks, queues, concurrent containers and atomic counters from the standard library. “Thread-safe” in the documentation covers single operations; for several together, look for a combined version (chapters 5 and 6). {#q6}
- **When it fails, how will you catch it?** Run the tests with a race detector on and the load turned up. Put a limit on waiting for a lock, and when it runs out print every thread's stack: threads waiting for each other are a deadlock. If a bug disappears when you add a line of logging, suspect the order of events; don't celebrate (chapters 1 and 9). {#q7}

In one sentence: a concurrent bug is not a run of bad luck but a bad road that is open, and sooner or later somebody will take it. Close the road or prove that it does not exist; don't bet on nobody walking there. {#sum .sum}

Further reading: [[how-cores-share-memory]] (the layer beneath locks and atomic instructions), [[how-an-os-shares-a-cpu]] (who decides when to switch), [[how-a-database-keeps-its-promises]] (the same problem, answered with transactions), [[how-machines-agree]] (several machines with no shared memory at all). {#links}

::: footer
**Sources.** Each was opened while writing. AWS, summary of the Amazon DynamoDB service disruption in N. Virginia (us-east-1), October 2025, <a href="https://aws.amazon.com/message/101925/">aws.amazon.com/message/101925</a>; N. Leveson and C. Turner, “An Investigation of the Therac-25 Accidents”, IEEE Computer, July 1993; S. Lu et al., “Learning from Mistakes”, ASPLOS 2008; E. W. Dijkstra, EWD123 “Cooperating Sequential Processes”, EWD310 (the dining philosophers) and EWD1000 (the examination problem); G. L. Peterson, “Myths About the Mutual Exclusion Problem”, Information Processing Letters, 1981; the futex(2) manual page; B. Lampson and D. Redell, “Experience with Processes and Monitors in Mesa”, CACM, 1980; pthread_cond_wait in POSIX.1-2024; R. and A. Arpaci-Dusseau, Operating Systems: Three Easy Pieces, the chapter on condition variables; E. Coffman, M. Elphick and A. Shoshani, “System Deadlocks”, Computing Surveys, 1971; M. Michael, “Hazard Pointers”, IEEE TPDS, 2004; M. Michael and M. Scott, non-blocking queues, 1996; M. Herlihy and J. Wing, “Linearizability”, ACM TOPLAS, 1990; C. A. R. Hoare, “Communicating Sequential Processes”, CACM, 1978; C. Hewitt et al., the ACTOR formalism, IJCAI 1973; A. Gerrand, “Share Memory By Communicating”, the Go blog, 2010; the Go language specification; the Erlang reference manual; T. Tu et al., “Understanding Real-World Concurrency Bugs in Go”, ASPLOS 2019; M. Blasgen et al., “The Convoy Phenomenon”, IBM Research Report RJ2516, 1977 (revised 1979); the Rustonomicon; OpenJDK JEP 543; the Python 3.14 documentation; the Go 1.25 release notes and race detector documentation; M. Musuvathi et al., CHESS, OSDI 2008; C. Newcombe et al., “Use of Formal Methods at Amazon Web Services”, 2014; J. Zhou et al., FoundationDB, SIGMOD 2021.

**Models.** Chapter 1: two loop-free threads, with every interleaving counted by dynamic programming; the chance of switching, and the probabilities computed from it, are my own illustration, not measurements. Chapter 2: exhaustive state search of the entry protocols; “writes arrive late” is a first-in, first-out write buffer for each thread. Chapter 3: a bounded buffer under Mesa rules, exhaustive state search. Chapter 4: the philosophers as a Markov chain, iterated exactly; the rule for who acts is my own. Chapter 5: a Treiber-style stack, every interleaving counted; the allocator returning the old address is an assumed worst case. Chapter 6: exhaustive search of all orders that respect real time. Chapter 8: Amdahl's formula. The code is in the page's models.js, and tests derive the numbers in the text from the models. This essay was written by Claude, an AI made by Anthropic.
:::
