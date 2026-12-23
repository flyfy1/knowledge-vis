---
lang: en
title: How One CPU Runs a Hundred Programs at Once · A Hands-on Essay
desc: A machine has a few cores, yet hundreds of programs each behave as if the CPU were theirs. Who decides which one runs next, and by what rule? From processes, threads and the timer interrupt that takes the CPU back, through first-come-first-served, shortest job first, round robin, the multilevel feedback queue, proportional share, priority inversion and multicore. Six toy schedulers you can run, then the costs, the frontier and a checklist for telling why a machine feels slow.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.ms: {v} ms
u.unit: {v} units
u.pct: {v}%
u.inf: never got a turn
u.none: —
u.keys: {v} of {n}
u.quanta: {v} quanta
:::

# How One CPU Runs a Hundred Programs at Once {#hero}

::: strings
kicker: Computing · Systems · A hands-on essay
:::

A machine has a few cores, yet hundreds of programs each behave as if the CPU were theirs.<br>Who decides which one runs next, and by what rule? {.sub}

Open Task Manager or <code>top</code> and an ordinary laptop lists three or four hundred processes and well over a thousand threads, on a CPU with eight or a dozen cores. At any instant each core executes one stream of instructions. Where is everyone else? They are queuing; the queue just moves too fast to see. Inside the operating system a piece of code called the **scheduler** makes the same decision hundreds or thousands of times a second: who goes on the CPU next, and for how long. This essay takes that decision apart. Chapter 1 covers what is being scheduled (processes and threads) and how the kernel takes the CPU back from a program that will not let go; chapters 2 to 4 are three generations of queueing rules: first-come-first-served, shortest job first and round robin, then the multilevel feedback queue for when nobody knows how long a job will run; chapter 5 changes the goal from fastest to fair shares; chapter 6 is the priority inversion that kept a Mars lander rebooting; chapter 7 turns one core into many; chapters 8 and 9 are the costs and the frontier; chapter 10 is a checklist for telling why a machine feels slow. {.lead}

This essay was written by an AI. The six labs are **small toy schedulers**: a few jobs, one CPU, a clock that ticks in milliseconds, with rules implemented from the textbook and the original papers; every number in the text is computed by the code on this page. Parameters such as job lengths and switching costs are **tuned to make a point**, not measured. It helps to know what a system call and an interrupt are ([[how-the-os-talks-to-hardware#ch2|system calls]], [[how-the-os-talks-to-hardware#ch5|interrupts]]) and that each process has its own virtual addresses ([[how-virtual-memory-works#ch1|why virtual addresses]]); how a CPU executes instructions one by one is in [[how-a-cpu-runs-a-program]]. Those two essays cover them fully; this one only uses the results. **This is not a tour of any one operating system's scheduler**: Linux appears only as an example, and a planned essay on this site will take the Linux scheduler apart on its own. Every fact in the frontier chapter carries a date and a label: <span class="g g1">established</span> means merged into a mainline or written into a standard, <span class="g g2">demonstrated</span> means built and in use but still changing, and <span class="g g3">claimed</span> means a team's statement about its own system. {.note}

## Processes, Threads, and Taking the CPU Back {#ch1}

::: strings
toc: Processes, threads, and taking the CPU back
:::

A process is a running program: an address space, a set of registers, a table of open files. A CPU holds one set of registers at a time, so "running at once" really means the kernel uses a timer interrupt to take the CPU back again and again, saving one set and loading another. {.law}

Start with what gets scheduled. Double-click a program and the operating system reads its code from disk and creates a **process** for it. A process owns three things. The first is an **address space**: its code, global variables, heap and stack, all in a set of virtual addresses that belong to it alone and that no other process can see ([[how-virtual-memory-works#ch1|why virtual addresses]]). The second is a set of **registers**: the program counter pointing at the next instruction, the stack pointer pointing at the top of the stack, and one to a few dozen general registers holding values halfway through a calculation (plus the floating-point and vector registers). The third is its open files, network connections and other resources, which the kernel tracks in a numbered table. The kernel keeps a record for each process holding all of this; textbooks call it the **process control block**.

Where do processes come from? Once the kernel has taken the machine over from the firmware ([[how-a-computer-boots#ch11|the kernel hand-off and waking the other cores]]), it builds the first user process by hand; every process after that is born from another. In the Unix family, a process calls <code>fork</code> to make a near-identical copy of itself, and the child calls <code>exec</code> to replace its code with a new program's. The copy is cheap because parent and child first share the same physical pages, and a page is copied only for whoever writes to it ([[how-virtual-memory-works#ch9|fork and copy-on-write]]). So all processes form a tree: type a command in a terminal and the shell spawns a child to run it. How terminals, sessions, process groups and signals keep one branch of that tree in order is covered from the terminal's side in this site's essay on tmux, and is not repeated here.

::: diagram dg-proc keys=dg.proc
cap: A process with two threads. The address space (code, heap, globals) and the open files belong to the whole process; each thread has its own registers and its own stack. Schematic, not to scale.
aria: Diagram: a large box for the process; on the left its address space (code, heap, two stacks), on the right each thread's registers, at the bottom the shared table of open files
title: One process
as: Address space
code: Code and globals
heap: Heap
stack1: Thread 1's stack
stack2: Thread 2's stack
t1: Thread 1
t2: Thread 2
regs: PC, stack pointer…
files: Open files and connections
filess: 0 stdin, 1 stdout…
f1: Threads share memory and files, not registers
f2: The scheduler picks threads, not whole processes
:::

**Threads** are several flows of execution inside one process. They share the address space and the open files, and each has its own registers and its own stack. A browser process can have one thread drawing the page, one receiving network data and one decoding video, all reading and writing the same memory, so they pass data without copying it; the price is that two of them may change the same variable at once, which is another subject (this site's essay on cores sharing memory shows how an update gets lost: [[how-cores-share-memory#ch5|the lost update]]). For the scheduler, the thread is the unit that queues: a modern kernel schedules threads, and a process with ten threads holds ten places in line. Below, "job" or "program" means one schedulable flow of execution.

At any moment each flow is in one of three states. **Running**: it holds a core. **Ready**: it lacks nothing but a core. **Blocked**: it is waiting for something, a disk read, a network packet, a keystroke, and giving it the CPU would achieve nothing. The scheduler only chooses among the ready. Of the hundreds of processes on your laptop, almost all spend almost all their time blocked: the editor waits for a key, the chat app for the network, background services for a timer. The ones actually ready and competing for the CPU are often just a handful.

::: diagram dg-states keys=dg.states
cap: The three states of a flow of execution. The scheduler picks only from "ready"; the timer interrupt puts the running one back into ready; one that waits for I/O becomes blocked and returns to ready when the I/O completes. Schematic.
aria: State diagram: boxes for ready, running and blocked, with arrows labelled picked, slice used up, waits for I/O, I/O done
ready: Ready
run: Running
block: Blocked
pick: Picked by the scheduler
tick: Slice used up
wait: Waits for I/O
wake: I/O done
f1: Ready: needs a core. Blocked: can't use one.
f2: Most processes are blocked most of the time.
:::

Here is the problem. Once a program is running, the CPU is executing **its** instructions and the kernel's code is not running at all. If the program never hands the CPU back, say it is stuck in an infinite loop, how does the kernel regain control? Early personal-computer systems answered "by good manners": every so often a program called into the system, or gave up the CPU while waiting for input, and the kernel used that moment to switch. This is **cooperative multitasking**. Windows 3.x and the classic Mac OS worked this way, and one badly written program could freeze the whole machine.

Modern systems answer with a hardware timer. At boot the kernel sets it to raise a **timer interrupt** every few milliseconds (every 1 to 4 ms on a typical Linux build). When the interrupt arrives, whoever's instructions the CPU is executing, it switches to kernel mode and jumps to a handler the kernel registered in advance (how an interrupt reaches that handler is in [[how-the-os-talks-to-hardware#ch5|the path of an interrupt]]; why a user program cannot switch it off is in [[how-the-os-talks-to-hardware#ch1|privilege levels]]). The handler checks: how long has the current one run, and is anyone else waiting? If it is time, it switches. This is **preemptive multitasking**. The program does not have to cooperate and cannot refuse.

::: lab ch1-model
model.title: A program that will not give up the CPU
model.how: Three programs share one CPU for {=ch1.horizon} ms. The **editor** gets a keystroke every 10 ms and needs 1 ms of CPU to answer each (green ticks mark the keystrokes). The **build** computes for {=ch1.burst} ms at a stretch, then waits 5 ms for the disk. Tick **infinite loop** and at 20 ms a program appears that never gives the CPU back. Switch between "cooperative" and "timer interrupt", drag the timer interval, and watch the longest time a keystroke waits for an answer.
model.aria: Gantt chart: rows for the editor, the build and the looping program; time runs left to right and coloured blocks show who holds the CPU
ctl.mode: How to switch
ctl.coop: Cooperative
ctl.timer: Timer interrupt
ctl.loop: An infinite loop appears at 20 ms
ctl.q: Timer interval
leg.editor: Editor
leg.build: Build
leg.loop: Infinite loop
leg.key: Keystroke arrives
row.editor: Editor
row.build: Build
row.loop: Loop
cv.x: Time (ms)
read.worst: Longest wait for a keystroke
read.mean: Average wait
read.left: Keystrokes never answered
read.sw: Switches
say.coop: Cooperative, no loop: the build computes 30 ms at a stretch before letting go, and one keystroke waited *{worst}* for an answer. People notice delays above about 100 ms.
say.coopLoop: Cooperative, with the loop: once it got the CPU it never came off, taking {share} of the time; {left} keystrokes *never get an answer*. The machine looks frozen, but nobody can take the CPU back.
say.timer: A timer interrupt every {q} ms: however greedy the build is, it runs at most one interval before going to the back of the queue, and a keystroke waits at most *{worst}*.
say.timerLoop: A timer interrupt every {q} ms, with the loop: the loop still takes {share} of the time but can no longer hog the CPU, and a keystroke waits at most *{worst}*. Shorten the interval and waits shrink while the switches multiply.
:::

The defaults show three things. Cooperative and with no loop, the editor's worst wait is {=ch1.coopWorst} ms, because the build does not let go before the end of a {=ch1.burst} ms stretch of computing. Add the loop: it appears at 20 ms, gets the CPU at {=ch1.loopStart} ms once the build's stretch ends, and never gives it back: of {=ch1.keys} keystrokes, {=ch1.coopLoopLeft} are never answered, and the loop takes {=ch1.coopLoopShare} of the time. Switch to a timer interrupt every 4 ms, with the same loop, and the editor's worst wait is {=ch1.t4Worst} ms. Drag the interval to 1 ms and the worst wait drops to {=ch1.t1Worst} ms (at 10 ms it is {=ch1.t10Worst} ms), but the number of switches rises from {=ch1.t10Sw} at a 10 ms interval to {=ch1.t1Sw}. Switching is not free.

That switch is called a **context switch**. Once the timer interrupt hands the CPU to the kernel, the kernel does the following: it saves the interrupted thread's registers into its record; the scheduler picks the next one from the ready queue; it loads that one's registers into the CPU; if the next one belongs to a different process, it also switches the page tables to that process's ([[how-virtual-memory-works#ch10|context switches, PCID and KPTI]] covers what this means for the TLB); finally it returns from the interrupt, and the CPU resumes at the instruction where the next one last stopped. To the program that was switched out, nothing happened; it was merely "slow for a moment".

::: diagram dg-switch keys=dg.switch
cap: One context switch, top to bottom. Saving, choosing and restoring are the direct cost, usually microseconds; after the switch the new program's data is not in the cache and its translations are not in the TLB, so it runs slowly at first, which is the indirect cost and depends on the program. Schematic, not to scale.
aria: Diagram: six boxes top to bottom: A runs in user mode, timer interrupt, save A's registers, scheduler picks B, restore B's registers and switch page tables, B runs in user mode; the right side marks the direct and the indirect cost
a: A runs in user mode
irq: Timer interrupt, enter kernel
save: Save A's registers
pick: Scheduler picks B
load: Restore B, switch page tables
b: B runs in user mode
direct: Direct
directs: µs
indirect: Indirect
indirects: cold cache
f1: The program never notices; it just runs slower.
:::

There are two kinds of cost. The **direct cost** is the steps above: entering and leaving the kernel, saving and loading a few dozen registers, running the scheduler's code. On today's servers it is usually one to a few microseconds, and published measurements vary widely with hardware, kernel version and method. The **indirect cost** is harder to pin down: the incoming program's data is not in the cache and its address translations are not in the TLB, so for a while it waits on memory a lot (why caches come in levels and what a miss costs is in [[how-cpu-caches-work#ch1|why caches]]). For a program with a large working set this warm-up loss can be an order of magnitude bigger than the direct cost. So the scheduler always trades "switch more often, so everyone waits less" against "switch less often, so the CPU does more real work". Chapter 3 puts a model on that trade.

This model has one core, one kind of keystroke and one build, and its timer is as punctual as a metronome. A real kernel can stop the tick on demand (an idle core need not wake every millisecond), and the interrupt itself takes time. Switches also happen without the timer: a program gives up the CPU whenever it waits for I/O, which the model already has (the build's 5 ms disk waits). {.take}

## First Come, First Served, and an Optimum That Needs to See the Future {#ch2}

::: strings
toc: First come first served and shortest job first
:::

A scheduler is measured with two yardsticks: turnaround time (arrival to completion) and response time (arrival to first run). For turnaround alone, jobs that arrive together are best run shortest first, but that requires knowing in advance how long each one is. {.law}

Before choosing rules, define "good". This chapter and the next follow the setting of chapter 7 of the textbook *Operating Systems: Three Easy Pieces* by the Arpaci-Dusseaus (often called OSTEP): jobs arrive one by one, each needs some units of CPU, no I/O for now, one CPU. **Turnaround time** is how long a job takes from arrival to completion; it suits batch work such as a compile or a report, where what you care about is when it is done. **Response time** is from arrival to the first time it is scheduled; it suits interaction, where after a keystroke you care how fast something happens on screen, not when the program will exit.

::: diagram dg-metrics keys=dg.metrics
cap: Two ways to measure the same job. Response time runs from arrival to the first run; turnaround time runs from arrival to completion and includes the time others cut in (grey). Schematic.
aria: Timeline diagram: a job arrives, runs for the first time, is interrupted by another job, then completes; two arrows below mark response time and turnaround time
other: Others run
arr: Arrives
first: First run
done: Done
resp: Response time
turn: Turnaround time
f1: Batch work: turnaround, when it is finished.
f2: Interaction: response, how fast it first reacts.
:::

The most natural rule is **first come, first served** (FIFO): whoever arrives first runs first, to completion, then the next. Three jobs A, B and C of 10 units each arrive together and run in that order, finishing at 10, 20 and 30: mean turnaround {=ch2.equalFifo}. Fine so far. But make A a long job of 100 units, with B and C still 10, and mean turnaround becomes {=ch2.convoyFifo}: both short jobs wait for the long one. This is the **convoy effect**, like a supermarket with one checkout where you hold a single bottle of water behind someone with an overflowing trolley.

Turn it around and run the short ones first. In the order B, C, A, mean turnaround is {=ch2.convoySjf}, less than half. This is **shortest job first** (SJF). When all jobs arrive together it is the order that minimises mean turnaround, for a simple reason: in any order where a longer job sits immediately before a shorter one, swapping the two makes the short one finish earlier by more than the long one finishes later, so the mean can only fall; keep swapping and you reach shortest-to-longest. If that does not convince you, check by brute force: five jobs of lengths 7, 3, 12, 1 and 5 have {=ch2.bfCount} possible orders; computing every one, the best is {=ch2.bfOrder}, mean turnaround {=ch2.bfBest}, and the worst is {=ch2.bfWorst}. This page's tests do exactly that.

::: lab ch2-model
model.title: The scheduler bench
model.how: Choose a set of jobs and a scheduling rule, then read the Gantt chart (one row per job; the green bar marks its arrival) and the two averages. The first four sets are the examples from OSTEP chapter 7; in the last, B is "interactive": after each unit of CPU it does 4 units of I/O. RR and MLFQ use the time slice below. **Guess before you look at the readouts.**
model.aria: Gantt chart: one row per job, time left to right, coloured blocks where that job holds the CPU
ctl.work: Jobs
w.equal: Three equal
w.convoy: One long, two short
w.late: Short ones late
w.rr: Three short
w.io: With I/O
ctl.pol: Rule
ctl.q: Time slice
cv.x: Time (units)
read.turn: Mean turnaround
read.resp: Mean response
read.util: CPU busy
read.sw: Switches
say.equal: Three jobs of 10 units, all arriving together. {pol}: turnaround {per}, mean *{turn}*, mean response {resp}.
say.convoy: A needs 100 units, B and C 10 each. {pol}: turnaround {per}, mean *{turn}*. Between FIFO and SJF the whole difference is the short jobs' time in line.
say.late: A arrives first, B and C 10 units later. {pol}: turnaround {per}, mean *{turn}*. SJF cannot switch mid-job and fails the late short jobs; STCF, which can preempt, does not.
say.rr: Three jobs of 5 units. {pol}: mean turnaround *{turn}*, mean response *{resp}*. RR gives the best response and the worst turnaround.
say.io: B waits 4 units of I/O after every unit of CPU. {pol}: turnaround {per}, CPU busy *{util}*. While B waits for I/O, is the CPU idle or running A?
:::

Shortest job first has two flaws. The first is the assumption that jobs arrive together. Let A arrive at time 0 and B and C 10 units later: at time 0 SJF sees only A and runs it; it cannot switch mid-job, so B and C wait for A to finish, and mean turnaround is {=ch2.lateSjf}. The fix is to allow preemption: whenever a job arrives, compare the time each job **has left** and run the one with least. This is **shortest time-to-completion first** (STCF, also called SRTF). Choose "short ones late" and STCF on the bench: B pushes A off the moment it arrives, and mean turnaround returns to {=ch2.lateStcf}.

The second flaw goes deeper: how is the scheduler to know how long a job will run? In the batch era, users estimated the run time when they submitted a job, and a job that overran its estimate was killed; in an interactive system nobody can tell you how long a browser tab will compute next. SJF and STCF are **optima that need to see the future**. Their value is as a bound: on one CPU, no rule gives the same jobs a better mean turnaround than STCF, and when all jobs arrive together the same holds for SJF. (When arrivals are staggered, SJF without preemption is no longer a bound: on the bench's "short ones late", RR and MLFQ both beat it.) The multilevel feedback queue in chapter 4 tries to get close to them without seeing the future.

The last set of jobs adds one thing: I/O. After every unit of CPU, B waits 4 units for the disk or the network. Under FIFO, A runs all 50 of its units before B starts, and while B waits for I/O the CPU can only sit idle: the CPU is busy {=ch2.ioFifoUtil} of the time and B's turnaround is {=ch2.ioFifoB}. Under STCF, each time B comes back from I/O it is the job with least left, so it runs its one unit at once and goes back to waiting, and A runs meanwhile. The CPU is busy {=ch2.ioStcfUtil} of the time and B's turnaround is {=ch2.ioStcfB}. This is one of the most important intuitions in scheduling: **favour the jobs that wait for I/O; they use only a little CPU, and running them first keeps the disk and the CPU busy at the same time**.

Job lengths here are whole numbers, switching costs nothing and there is no cache, so that OSTEP's answers can be reproduced exactly. Real job lengths are unknown and switching has a cost, which chapter 3 adds back. {.take}

## Round Robin: How Long Should a Time Slice Be? {#ch3}

::: strings
toc: Round robin: how long a time slice should be
:::

Take turns, a short slice each: response time drops to at most one round, at the cost of dragging every job out to the end. The shorter the slice, the faster the response, but switching overhead eats a growing share of the CPU. {.law}

SJF and STCF are good for turnaround and poor for response: a newly arrived job that is not the shortest may wait a long time before it first runs. Interactive systems need a different rule: **round robin** (RR). Every ready job sits in a ring; each runs for one **time slice**, goes to the back of the queue when time is up, and the next one starts.

On the chapter 2 bench, choose "three short" and RR with a slice of 1: A, B and C take turns one unit at a time, their first runs are at 0, 1 and 2, and mean response time is {=ch3.rrResp}; but because they keep alternating they all finish near the end, and mean turnaround is {=ch3.rrTurn}. Under SJF mean response is {=ch3.sjfResp} and mean turnaround only {=ch3.sjfTurn}. No rule wins on both yardsticks. RR is "fair": it splits the CPU evenly among the ready jobs, and fairness is exactly what hurts turnaround, because it stretches every job out to the end.

How long should a slice be? For response time alone, the shorter the better: with n jobs in line, a newcomer waits at most n − 1 slices. But every switch has a cost. The model below adds chapter 1's two costs back: each switch first spends 5 µs saving and restoring (the direct cost), and the incoming job then progresses at half speed for a while because its caches and TLB are cold (the indirect cost). Both numbers are **tuned parameters**, not measurements from any machine. The CPU has a few batch jobs that always want to compute, and one interactive job that wakes every 50 ms and needs 1 ms of CPU to respond.

::: lab ch3-model
model.title: How long a slice
model.how: The horizontal axis is the slice length (log scale). The red line is the share of the CPU lost to switching and warming up; the blue line is the interactive job's average time from waking to finishing its response. Drag the slice and watch the two points; then drag the number of batch jobs and the "warm-up" time (how long a job runs at half speed after a switch) and watch the curves move.
model.aria: Line chart: slice length on the horizontal axis, the lost share on the left axis and the interactive job's average response time on the right axis
ctl.q: Time slice
ctl.n: Batch jobs
ctl.warm: Warm-up after a switch
leg.lost: CPU lost to switching and warm-up
leg.lat: Interactive job's average response
cv.x: Time slice (ms, log scale)
cv.yl: Lost share
cv.yr: Response (ms)
read.lost: CPU lost to switching
read.lat: Interactive response, mean
read.max: Interactive response, worst
read.sw: Switches per second
say.small: A very short slice: {lost} of the CPU goes on switching and warming up, and the interactive response averages {lat}. Go shorter and the response gets no faster (the best is around {best}) while the waste keeps growing.
say.mid: The response here is the fastest or close to it: *{lat}* on average, with {lost} lost. With these parameters the fastest response comes at a slice of about {best}; whether it is worth that waste is a trade-off.
say.big: A longer slice: almost nothing lost ({lost}), but the interactive job queues behind {n} batch jobs that each run a full slice, and its response averages *{lat}*, much slower than at the best (around {best}).
:::

With the default parameters each switch loses about {=ch3.perSwitch} µs in all (5 µs of direct cost plus the work not done during warm-up). With a 1 ms slice, {=ch3.lost1} of the CPU is lost to switching; at 10 ms only {=ch3.lost10}, but the interactive job's average response grows from {=ch3.lat1} ms to {=ch3.lat10} ms; at 100 ms it is {=ch3.lat100} ms, which anyone would notice. Go the other way to 0.1 ms and the loss climbs to {=ch3.lost01} while the response time, {=ch3.lat01} ms, is no better: the interactive job's 1 ms of work is chopped into many small pieces, each starting with a cold cache. With these parameters the fastest response comes from a {=ch3.bestQ} ms slice (an average of {=ch3.bestLat} ms), but at that point {=ch3.bestLost} of the CPU is lost. "Shorter is better" holds only when switching is free.

That is why slices usually sit between a few and a few tens of milliseconds: long enough to be two or three orders of magnitude above the full cost of a switch, so that the loss falls below one per cent, and short enough to stay under the delay people notice (roughly tens of milliseconds to a hundred), so interactive work does not feel sluggish. The exact figures vary by system. Linux chooses its timer frequency when the kernel is built, commonly 250 or 1000 ticks a second, and CFS, its scheduler from 2007 to 2023, did not use a fixed slice at all: it worked out how long each job might run from how many were queued (chapter 5).

RR has one more property to set beside the I/O example of chapter 2. Interactive jobs spend most of their time blocked; when they wake they join the back of the queue and wait at most one round. But if the queue holds many batch jobs, "one round" is long. Chapter 2 concluded "favour the jobs that wait for I/O", while RR treats everyone alike. The next chapter resolves that tension.

The warm-up in the model is a straight step: half speed at first, full speed after. Real cache losses depend on the program's working set and on how much of the cache others have evicted, and can be larger or almost nothing. The model also leaves out the cost of the timer interrupt itself. People pay a price for switching tasks too, for different reasons; see [[what-switching-tasks-costs#ch2|Is Multitasking a Myth?, chapter 2]]. {.take}

## Not Knowing How Long a Job Is: the Multilevel Feedback Queue {#ch4}

::: strings
toc: The multilevel feedback queue: guessing the future from the past
:::

When you cannot know how long a job will run, look at how it has used the CPU: one that uses its whole slice is probably long and moves down; one that always gives the CPU up early is probably waiting for I/O or a person and stays up. Then add two patches: lift everyone back to the top now and then, and charge by cumulative use. {.law}

In 1962 Fernando Corbató and colleagues at MIT built CTSS, one of the first time-sharing systems, which let dozens of users work on one mainframe at once through terminals. They faced the tension of the last two chapters: they wanted to favour short and interactive jobs as SJF does without knowing which jobs were short. Their solution came to be called the **multilevel feedback queue** (MLFQ). Corbató received the Turing Award in 1990, with time-sharing among the main reasons. Many of today's general-purpose operating systems use some descendant of the idea.

Here are the rules as OSTEP's chapter 8 sets them out. There are several queues, each with a priority.

- **Rules 1 and 2**: higher priority runs first; within a priority, take turns. {#r1}
- **Rule 3**: a new job enters at the highest priority. {#r2}
- **Rule 4**: when a job has used up its allotment at a level, it moves down one level. Lower levels get longer slices, because the jobs down there are long and switching them less often pays. {#r3}
- **Rule 5**: every period S, move all jobs back to the top. {#r4}

::: diagram dg-mlfq keys=dg.mlfq
cap: A three-level multilevel feedback queue, as in the lab below: the top level has a 10 ms slice, then 20 and 40 ms below it. New jobs enter at the top; a job that uses up its allotment drops a level; every S ms all jobs are lifted back to the top. Schematic.
aria: Diagram: three queues stacked vertically, labelled Q2, Q1 and Q0 with their slices; arrows show new jobs entering at the top, jobs dropping after using their allotment, and the periodic boost back to the top
q2: Q2 · highest priority
q2s: slice 10 ms
q1: Q1
q1s: slice 20 ms
q0: Q0 · lowest priority
q0s: slice 40 ms
new: New job
down: Allotment used, drop
boost: Boost
boosts: every S
f1: Long jobs sink; jobs that yield often stay up.
f2: The boost: sunken jobs do not starve forever.
:::

Rules 1 to 4 together guess the future from the past. A new job's length is unknown, so assume it is short and put it at the top; if it really is short it finishes there, much as under SJF; if it uses its whole slice it is probably long, so it drops a level, and again, until it sinks to the bottom and runs slowly with long slices. An interactive job uses a little CPU each time before waiting for the user again, never exhausts its allotment, stays at the top, and cuts in ahead of the long jobs whenever it wakes. Chapter 2's "favour the jobs that wait for I/O" happens by itself.

The earliest version had two holes; rule 5 and the present wording of rule 4 are the two patches added later. The first hole is **starvation**: if interactive jobs keep taking turns at the top, the long jobs at the bottom never run. The second is **gaming**: the original rule 4 said "drop a level when the slice is used up; a job that gives up the CPU before its slice ends keeps its level". A program that does some pointless I/O just before each slice runs out can stay at the top for ever and take nearly all of the CPU. Rule 5's periodic boost patches starvation; changing rule 4 to "charge cumulative use, however many times the job gave the CPU up" patches gaming.

::: lab ch4-model
model.title: The multilevel feedback queue
model.how: The three rows are the three queues (higher priority on top); a block shows who is running at that moment and at which level. Gold is the long job A, blue and green are the others. Choose a set of jobs, switch the rule for dropping a level (**old rule**: a job that yields before its slice ends keeps its level; **cumulative**: a job drops when its allotment is used up, however often it yielded), and drag the boost interval (0 means no boost). 400 ms are simulated.
model.aria: Gantt chart: three rows for the three priority queues, time left to right, coloured blocks show which job runs at which level
ctl.work: Jobs
w.starve: Long job + two interactive
w.game: Long job + a cheat
w.mix: Long job + editor
ctl.rule: Drop rule
r.old: Old rule
r.strict: Cumulative
ctl.boost: Boost interval
off: No boost
leg.a: Long job A
leg.other: Other jobs
cv.x: Time (ms)
read.a: CPU share of A
read.other: CPU share of the others
read.gap: A's longest run without a turn
read.wait: Others' average wait after waking
say.starve: Two interactive jobs take turns from 100 ms on. After 100 ms, A ran for only *{aAfter}* ms in all, and went {gap} at a stretch without a turn. With no boost and the old rule it *starves*.
say.starveOk: Two interactive jobs take turns from 100 ms on, and A still ran for *{aAfter}* ms after that, going {gap} at most without a turn. It does not starve: either the periodic boost pulls it back up, or cumulative charging makes the interactive jobs drop too.
say.gameFixed: The cheat runs 9 ms, then does 1 ms of I/O. This time it gets only *{g}* of the CPU and A gets {a}: cumulative charging drops it once its allotment is used, or the boost lifts A back to the top as well.
say.game: The cheat runs 9 ms, then does 1 ms of I/O, just before its 10 ms slice runs out. It gets *{g}* of the CPU and A only {a}. Now try cumulative charging.
say.mix: The editor needs 1 ms of CPU every 10 ms. After waking it waits only *{wait}* on average, {max} at most, and A gets {a}. This is what a multilevel feedback queue is for: interactive work hardly waits, and the long job takes everything left.
:::

Start with starvation. Choose "long job + two interactive", the old rule, no boost: from 100 ms the two interactive jobs take turns on the CPU, 5 ms at a time, never use up an allotment and stay at the top; A, which has already sunk to the bottom, runs for {=ch4.starveA} ms in all after 100 ms. Drag the boost interval to 50 ms and A is lifted to the top every 50 ms, takes turns with the interactive jobs, gets {=ch4.boostA} ms after 100 ms, and its longest run without a turn is {=ch4.boostGap} ms. The boost interval is a parameter to tune: too long and long jobs starve for a while; too short and interactive jobs are constantly disturbed by long jobs pulled back up. OSTEP calls such parameters "voodoo constants": no theory gives their value, only experience.

Now gaming. Choose "long job + a cheat": under the old rule the cheat takes {=ch4.gameOld} of the CPU. That figure is over the whole 400 ms, and the cheat only arrives at {=ch4.gameAt} ms; from its arrival on it holds 9 ms of every 10, which is {=ch4.gameOldAfter}, and A runs only during the cheat's 1 ms of I/O. OSTEP describes a cheat that uses 99% of each slice before yielding and so has the CPU almost to itself; this one uses 9 ms of each 10 ms slice, so nine tenths is its ceiling, and the mechanism is the same. With cumulative charging it drops a level once it has used 10 ms and sinks to take turns with A; each turn it runs only 9 ms before its I/O while A runs a full slice, so its share falls to {=ch4.gameNew}. Finally choose "long job + editor": the editor waits only {=ch4.mixWait} ms on average after waking, and A gets {=ch4.mixA} of the CPU.

Set this model beside the chapter 2 bench and you can see what MLFQ is doing. On the bench, choose "one long, two short" and MLFQ (slice set to 10): its mean turnaround lands between FIFO and SJF, worse than SJF because it has to let each job run for a while before it knows which is long, but it never needs anyone to declare a job's length in advance.

The jobs in the lab are tidy: the interactive rhythm is fixed and so is the cheat's trick. Real systems have many more variants: some give interactive jobs credit for time spent asleep, some let users or administrators adjust priority by hand (the Unix <code>nice</code> value), some give the foreground window extra help. What they share is guessing the future from the past, and what they share as a weakness is guessing wrong. {.take}

## Fair Shares: Lotteries, Strides and Virtual Runtime {#ch5}

::: strings
toc: Fair shares: lotteries, strides and virtual runtime
:::

Change the goal: not the fastest average, but everyone getting their due share. Drawing lots is fair "on average", with an error that moves with the square root of the number of draws; keep an account for each job that grows with its use and always run the job whose account is smallest, and the error is far smaller: in the example below it always stays under one slice. {.law}

The earlier chapters aimed at turnaround or response time. Many situations want something else: two users sharing a server should each get half the CPU; a video call should get more than a background backup; a container platform hands out CPU to each container by "shares" (container CPU shares and throttling are in [[how-containers-isolate-a-process#ch6|cgroup CPU throttling]]). This is **proportional-share scheduling**.

In 1994 Carl Waldspurger and William Weihl of MIT published **lottery scheduling**: give each job some tickets and hold a draw every time slice; whoever holds the winning ticket runs. If A has 3 tickets, B 2 and C 1, A wins each draw with probability one half. It is strikingly simple: no history to keep, a new job just needs tickets printed, and jobs can even pass tickets to one another (a client lending its tickets to the server working for it, say). The price is randomness: over short periods the shares can drift a long way.

The following year the two proposed **stride scheduling**, which removes the randomness. Each job has a "stride", a large constant divided by its tickets, so more tickets means a shorter stride; each also has a "pass", starting at 0. At every decision the job with the smallest pass runs one slice, then adds its stride to its pass. A job with many tickets takes small steps, its pass grows slowly, and it is picked more often; in the long run each job is picked in exact proportion to its tickets.

::: diagram dg-pass keys=dg.pass
cap: Stride scheduling with tickets 3 : 2 : 1. Each tick is one slice that job ran, and the spacing is its stride: more tickets, shorter steps, more runs over the same stretch of pass. Linux's CFS uses the same idea and calls the pass virtual runtime. Schematic.
aria: Diagram: three rows of ticks, densest for A and sparsest for C, showing that A runs most often over the same stretch of pass
head: Tickets 3 : 2 : 1; each tick is one slice run
axis: Pass (virtual runtime) →
f1: Run the smallest pass for one slice; add one stride.
f2: Stride = constant ÷ tickets: more, smaller steps.
f3: Where a newcomer's pass starts needs great care.
:::

::: lab ch5-model
model.title: Draw lots, or keep accounts
model.how: Three jobs A, B and C with tickets 3 : 2 : 1 run for 600 slices. Each curve is how many slices a job actually got minus how many its share entitles it to; the closer to the middle line, the fairer. Switch between lottery and stride; in lottery mode, change the random seed and look again. Then try "a new job D (3 tickets) arrives at slice {=ch5.join}", with its pass starting at 0 or at the current minimum.
model.aria: Line chart: slice number on the horizontal axis, actual minus entitled slices on the vertical axis, one line per job
ctl.pol: Rule
p.lottery: Lottery
p.stride: Stride
ctl.join: New job
j.none: None
j.zero: Starts at 0
j.min: Starts at minimum
ctl.seed: Random seed
cv.x: Slice
cv.y: Actual − entitled (slices)
read.max: Largest error
read.wins: Slices each got
read.streak: D's unbroken run on arrival
say.lottery: Lottery: the largest error is *{max}* slices. Change the seed and the curves change; the error grows over time but shrinks relative to the total.
say.stride: Stride: the largest error is only *{max}* slices, and the curves hug the middle line. With no randomness, every moment's shares are as close to the entitlement as they can be.
say.zero: New job D starts with a pass of 0 while the others have been running for a long time: D runs *{streak}* slices in a row until it catches up. Nobody else gets a single slice meanwhile.
:::

Under stride scheduling the largest error at any point in 600 slices is only {=ch5.strideMax} slices. The lottery's error is much larger and keeps growing: averaged over 200 random seeds, the largest error is about {=ch5.lotAbs100} slices after 100 slices and about {=ch5.lotAbs10k} after ten thousand. Relative to the total it shrinks: {=ch5.lotRel100} at 100 slices, {=ch5.lotRel1k} at a thousand, {=ch5.lotRel10k} at ten thousand. Each hundredfold increase in draws cuts the relative error to roughly a tenth, which is to say it shrinks with the square root of the number of draws. That is the law of sampling: the more coins you toss, the closer the fraction of heads gets to one half, while the gap between the counts of heads and tails keeps widening.

The **Completely Fair Scheduler** (CFS) that Linux adopted in 2007 uses the stride idea, with the pass replaced by a weighted **virtual runtime**: how long a job really ran, scaled by its weight, is added to its account, and the scheduler always picks the smallest account; the weights come from the <code>nice</code> value. It has no fixed slice either: it divides a stretch of time among however many jobs are queued, less each when there are more, but never so little that switching eats the CPU (chapter 3's trade-off). Which data structures it uses and what its parameters are is left to the planned essay on the Linux scheduler.

The last option in the lab is where proportional share most often goes wrong in practice: **where a newcomer's account starts**. If a newly created or newly woken job starts its pass at 0 while the others have been running for a long time, it holds the CPU until it catches up; in the model D runs {=ch5.zeroStreak} slices in a row. The same happens to a job that wakes after a long sleep. CFS starts new and newly woken jobs near the current minimum virtual runtime.

In 2023 Linux 6.6 replaced CFS with **EEVDF** (Earliest Eligible Virtual Deadline First), an algorithm from a mid-1990s paper by Ion Stoica and colleagues. It still keeps accounts in virtual time but computes two more quantities: how far each job is behind (entitled minus received), and a "virtual deadline" worked out from the slice length the job asks for. Among the jobs that have not received more than they are entitled to, it picks the one with the earliest deadline. A job that wants short slices and quick responses can then be picked sooner, without getting a larger share for it. The exact arithmetic, and how Linux applies it to weights and container groups, will be taken apart in the planned essay on the Linux scheduler; here it is only the idea.

In the model slices are fixed, jobs are always ready and tickets never change. In real systems jobs sleep and wake, weights nest through container groups, and all of it has to work with many cores (chapter 7); "fair" has to be redefined in those settings. {.take}

## Priority Inversion: Reboots on Mars {#ch6}

::: strings
toc: Priority inversion: reboots on Mars
:::

When a low-priority task holds a lock that a high-priority task needs, any medium-priority task can step in and make the high-priority one wait for as long as it likes. Priority inheritance lends the waiter's priority to the lock holder, cutting the wait back to the rest of the critical section. {.law}

On 4 July 1997 NASA's Mars Pathfinder landed on Mars and released the small rover Sojourner. A few days later the lander began resetting itself, again and again, losing some data each time. Engineers on the ground reproduced the problem on a spare unit in the lab. According to the account given afterwards by Glenn Reeves, who led the flight software at the Jet Propulsion Laboratory, the cause was roughly this: in the lander's real-time operating system (Wind River's VxWorks), a high-priority task that managed the information bus and a low-priority task that gathered weather data shared a lock protecting the bus; sometimes the low-priority task had just taken the lock when several medium-priority communication tasks preempted it; the high-priority task could not get the lock, missed its deadline, and a watchdog concluded the system had failed and reset the whole machine. The fix was to turn on **priority inheritance**, an option the lock already had but which was off by default, and the patch was uploaded from Earth. Retellings differ on the exact task names and timings; this keeps only the structure everyone agrees on.

This is **priority inversion**: a high-priority task is in effect waiting for a lower one. With only two tasks it is bounded: the high-priority task waits at most until the low one finishes its critical section. The trouble comes from a third task. The medium-priority task does not need the lock, but it outranks the low-priority holder, so it takes the CPU; the low task cannot run, so the lock is not released; the high task waits for the medium one to finish. However long the medium task runs, the high task waits that long too, **with no upper bound**.

::: diagram dg-inherit keys=dg.inherit
cap: Priority inheritance. The lock the high-priority task H needs is held by the low-priority task L; while H waits, L borrows H's priority, so the medium-priority task M cannot cut in, L finishes its critical section quickly and releases the lock, and H gets it. Schematic.
aria: Diagram: tasks H, M and L and one lock; L holds the lock, H wants it, and a green arrow shows H lending its priority to L
h: H: high priority
hs: needs the bus lock
m: M: medium priority
ms: busy, never uses it
l: L: low priority
ls: holds the lock now
lock: Lock
wants: H waits for it
gives: lends
f1: No lending: M outranks L, so H waits with L for M.
f2: Lending: L rises to H's level and M cannot cut in.
:::

::: lab ch6-model
model.title: One lock, three tasks
model.how: One CPU, fixed priorities H > M > L; the highest-priority ready task runs. L arrives at 0 ms, runs 1 ms, takes the lock and holds it for a {=ch6.cs} ms critical section (gold outline). H arrives at 2 ms, runs 1 ms and then needs the same lock. M arrives at 3 ms and never touches the lock. Drag M's length, then tick "priority inheritance", and watch how long H waits for the lock (red shading).
model.aria: Gantt chart: rows for H, M and L, time left to right; gold outlines mark the critical section, red shading the time H waits for the lock, and "↑H" marks L running with H's borrowed priority
ctl.inh: Priority inheritance
ctl.m: How long M runs
leg.cs: Holding the lock
cv.x: Time (ms)
read.block: H waited for the lock
read.resp: H from arrival to finish
read.m: M finished at
say.raw: No inheritance: H waited *{blk}* for the lock, {m} ms of it for an M that has nothing to do with the lock. Make M longer and H waits longer, without limit.
say.inh: With inheritance: H waited only *{blk}* for the lock, exactly the rest of L's critical section, and that stays the same however long M is. M is pushed later, but it ranks below H anyway.
:::

By default M runs for 10 ms. Without inheritance, H starts waiting for the lock at 3 ms and waits {=ch6.raw10} ms in all, taking {=ch6.rawResp} ms from arrival to finish; drag M to 40 ms and H's wait becomes {=ch6.raw40} ms. Tick priority inheritance and H waits only {=ch6.inh} ms, the remainder of L's critical section, finishing {=ch6.inhResp} ms after it arrived, regardless of M's length.

The systematic analysis comes from Lui Sha, Ragunathan Rajkumar and John Lehoczky at Carnegie Mellon in a 1990 paper. They discussed two protocols. **Priority inheritance**: while a higher-priority task waits for it, the lock holder temporarily rises to that priority and drops back on release. It is simple, but a high-priority task that needs several locks in turn can be blocked once by each of several low-priority holders, in a chain. **Priority ceiling**: each lock is marked in advance with the highest priority of any task that may use it, and a task may take a lock only if its priority is above the ceilings of all locks others currently hold. This guarantees a high-priority task is blocked at most once and also rules out deadlock, at the price of knowing in advance who uses which lock, which real-time systems usually do.

General-purpose operating systems meet the same problem, though the result is usually an occasional stall rather than a reboot. Linux has offered priority-inheriting versions of its user-space locks since around 2006, and the real-time patches rely on them heavily. In application code a common variant is a background thread holding a lock while doing low-priority work, and the UI thread waiting for that lock, so the interface stutters; some systems let the waiting UI thread "donate" its priority to the holder. Mutexes themselves, deadlock and the other concurrency problems are covered in [[why-concurrent-programs-break]]; this chapter covers only the scheduling side.

The model has one lock, three tasks and whole milliseconds. Real inversions often hide behind a lock inside a library function, a driver or a memory allocator, where it is hard to see which three tasks are involved. {.take}

## Multicore: One Queue per Core {#ch7}

::: strings
toc: Multicore: one queue per core
:::

When many cores share one ready queue, the queue's lock becomes a bottleneck and jobs hop between cores, losing their warm caches. So modern kernels give each core its own queue, then work to keep the load even. {.law}

The first six chapters had one CPU, including the bench of chapter 2 and the multilevel feedback queue of chapter 4. With several cores, the most direct approach keeps one global ready queue and any core that goes idle takes the job at its head. It is simple, with two problems. First, every core changes the same queue, so one lock must protect it; the more cores, the more time spent fighting over that lock, and the cache line holding the queue shuttles between cores (how costly it is for many cores to fight over one cache line is in [[how-cores-share-memory#ch7|the contended cache line]]). Second, a job that ran on core 0 this time may be picked up by core 5 next time, and everything it built up in core 0's private caches is wasted and must be warmed up again: chapter 1's indirect cost, worse on many cores.

::: diagram dg-cores keys=dg.cores
cap: One ready queue per core. A job normally stays on the core it last ran on, where its cache is warm; when some queues are full and some cores idle, load balancing moves jobs across, or an idle core "steals" one from a busy core. Schematic.
aria: Diagram: four CPU boxes with columns of ready jobs of different lengths beneath them, the rightmost CPU with none; a green arrow shows the idle core stealing a job from the busiest one
idle: idle
cache: warm cache
steal: An idle core steals one from a busy core
f1: A job stays on its core: warm cache, no lock fights.
f2: The cost: queues drift apart and need evening out.
:::

So today's general-purpose kernels give each core its own ready queue and keep a job on its core by default; this is **cache affinity**. The price is uneven load: one core has four jobs queued while its neighbour sits idle. So the kernel periodically **balances the load**: it compares queue lengths and moves jobs from busy cores to idle ones. Each move is a trade: moved, the job runs sooner on a cold cache; left alone, its cache stays warm but it waits longer. On servers with several processor sockets there is one more layer: on another socket's core, not only is the cache cold but the job's memory becomes "far" memory and every access travels further (see [[how-a-computer-is-wired#ch4|NUMA and near and far memory]]). So balancing usually works in layers: first among cores that share a cache, then within a socket, and only then across sockets.

Another approach is **work stealing**: nobody assigns work centrally; each core minds its own queue and, when it runs dry, picks another core at random and steals from the far end of its queue, the end its owner is not working from. It comes from the runtime of the parallel language Cilk (Blumofe and Leiserson, 1990s), and today the Go language, some of Rust's async runtimes and many thread pools use it. Its strength is near-zero coordination while everyone is busy: only an idle core disturbs anyone else.

Multicore also brings a problem one core never had: however many cores there are, one thread runs on only one of them at a time. A machine has 16 cores and the system monitor says the CPU is 6% used, yet some program is still slow; quite possibly only one of its threads is working, and it has a core to itself at full load. Whether a program can use more cores depends on whether it splits into parallel parts, and Amdahl's law gives the ceiling ([[why-compute-waits-for-memory#ch5|multicore scaling and Amdahl]]). The scheduler cannot help a program with one thread.

Hybrid chips add another dimension: fast, power-hungry big cores and slow, frugal small cores on the same die. The scheduler has to judge whether a job deserves a big core, which means knowing how busy it is and how sensitive to latency, and both can only be guessed from its past. That is part of the frontier in chapter 9.

This chapter has no lab, because nearly everything interesting about multicore scheduling lies in the costs of caches and memory, which a toy model cannot show honestly. Real kernels often use all the approaches above at once, with parameters tuned by measurement. {.take}

## Costs and Limits: No Rule Wins Everything {#ch8}

::: strings
toc: Costs and limits: no rule wins everything
:::

Throughput, response time and fairness pull against one another: favouring short jobs starves long ones, taking fair turns stretches everyone's finish, and switching often wastes the CPU. And the closer the CPU is to full, the faster queues grow under any rule. {.law}

Put the earlier chapters side by side and each one trades one thing for another.

- **SJF and STCF buy the shortest mean turnaround** at the price of knowing job lengths in advance, and as long as short jobs keep coming, long ones can starve. In chapter 2's "one long, two short" example A finishes at unit {=ch8.convoyFifoA} under FIFO and is pushed to unit {=ch8.convoySjfA} under SJF; that small extra wait buys B and C a much shorter one. {#t1}
- **RR buys the shortest response time** at the price of turnaround: in chapter 3's three-short-jobs example RR's mean response is {=ch3.rrResp} and SJF's {=ch3.sjfResp}; for mean turnaround it is the other way round, RR {=ch3.rrTurn} and SJF {=ch3.sjfTurn}. {#t2}
- **Short slices buy quick interaction** at the price of switching and warm-up: in the chapter 3 model a 1 ms slice loses {=ch3.lost1} and a 0.1 ms slice {=ch3.lost01}. {#t3}
- **MLFQ needs no foresight** at the price of a pile of parameters set by experience (how many levels, how long each, how often to boost), and of being open to programs built to exploit it. {#t4}
- **Proportional share guarantees shares**, but a share is not a latency: a job with half the CPU can still wait a whole scheduling period on some wake-up. {#t5}

So the schedulers of general-purpose operating systems are compromises: some proportional-share accounting at the bottom so that nobody starves, heuristics on top to favour interaction and I/O, and a separate lane for real-time tasks with fixed priorities that can preempt everything. Each layer makes the behaviour harder to predict.

One limit has nothing to do with the rules: **load**. Treat the CPU as a queue: jobs arrive at random, each needing a random amount of CPU. The simplest single-server queue in the textbooks (arrivals as a Poisson process, see [[concept:poisson-process]]; exponentially distributed service times) gives a clean result: a job's average wait in line is one service time multiplied by ρ/(1 − ρ), where ρ is the CPU's utilisation. At 50% utilisation the average wait is {=ch8.w50} service time; at 90% it is {=ch8.w90}; at 95% it is {=ch8.w95}. Utilisation less than doubles, yet the wait grows many times over. Real systems do not meet the model's assumptions exactly, but the shape is right: a scheduler decides who waits first and who waits later, and cannot make the waiting disappear. Once a machine's CPU runs near full for long, someone waits a long time under any rule. (Between how many are queuing, how fast they arrive and how long each waits there is also a relation that needs no assumption about distributions, called Little's law; see [[why-compute-waits-for-memory#ch4|Little's law]].)

The last limit is **tail latency**. On servers what matters is often not the average response but the slowest 1% or 0.1%. In their 2013 article "The Tail at Scale", Jeffrey Dean and Luiz André Barroso of Google pointed out that if a request must ask a hundred machines at once, any one of them being briefly slow makes the whole request slow; a stall that is rare on one machine becomes common across a fan-out of a hundred. Scheduling is one source of such stalls: a request lands behind a batch job, or meets a migration between cores, or its container uses up this period's quota and is throttled ([[how-containers-isolate-a-process#ch6|cgroup CPU throttling and stalls]]). What averages hide, the tail shows.

The queueing formula in this chapter assumes particular random distributions for arrivals and service and a single server; it illustrates the shape and is not meant to predict any machine's numbers. {.take}

## Where the Frontier Is (December 2026) {#ch9}

::: strings
toc: Where the frontier is
:::

Recent change has come in three directions: accounting rules with better reasons behind them (EEVDF), schedulers that can be replaced without rebuilding the kernel (sched_ext), and cores of different speeds. Each item below carries a date and a label; the dates are from memory and were not checked one by one against the original release records. {.law}

### Established {#h.est .sub3}

- **EEVDF becomes Linux's default scheduler**: Linux 6.6, released in 2023, replaced CFS's logic for choosing the next job with EEVDF, while the accounting stays in virtual runtime (chapter 5). {#e1}
- **sched_ext is merged into mainline Linux**: Linux 6.12, released in 2024, added sched_ext, which lets an eBPF program implement a scheduling policy that can be loaded and unloaded while the system runs; if the program misbehaves the kernel falls back to the default scheduler automatically. {#e2}
- **Deadline scheduling**: since around 2014 (version 3.14) Linux has offered <code>SCHED_DEADLINE</code>, which describes a task by how much CPU it needs per period and by when it must finish, schedules by earliest deadline first, and checks on admission whether total demand exceeds what the CPU can supply. {#e3}
- **Pressure information**: since around 2018 (version 4.20) Linux has offered files such as <code>/proc/pressure/cpu</code> that report directly how much of the time at least one task was waiting because it could not get a CPU, a more direct measure than the load average (chapter 10). {#e4}

### Demonstrated {#h.demo .sub3}

- **Schedulers written with sched_ext**: several open-source sched_ext schedulers exist, some aimed at smooth interaction on gaming handhelds and desktops, others at load balancing on large servers; large internet companies report trying them on their own fleets. They are still changing quickly. {#d1}
- **Hybrid-core scheduling**: phone chips combined fast and slow cores early on; since the 2020s desktop and laptop processors commonly do too, and some chips also report each thread's behaviour to the operating system to help the scheduler choose a kind of core. The effect depends on the operating system's version and policy, and published evaluations disagree. {#d2}

### Claimed {#h.claim .sub3}

- **User-space scheduling frameworks**: a 2021 paper from Google introduced ghOSt, which hands scheduling decisions to a user-space program, and states that it makes policies for particular workloads easier to customise at a cost close to the kernel scheduler's. This is the authors' evaluation of their own system. {#c1}
- **Microsecond-scale scheduling**: a group of research systems (Shinjuku and Shenango, both 2019, for example) claim that preempting or reassigning cores at microsecond granularity markedly cuts tail latency under high load. They target particular data-centre services and are far from general-purpose operating systems. {#c2}

The version numbers and years in this chapter are from memory; only the coarsest conclusions are given, and no performance figure from any paper is quoted. {.take}

## When a Machine Feels Slow, Ask Three Things {#ch10}

::: strings
toc: When a machine feels slow, ask three things
:::

"Slow" has three very different causes: the CPU really is short, the program is waiting for I/O, or the CPU has room but the program does not get a turn. Each is checked differently and fixed differently. {.law}

::: diagram dg-diag keys=dg.diag
cap: Three directions for "slow". Each column lists what to look for; commands are given for Linux, and other systems have equivalent tools. Schematic.
aria: Diagram: a question at the top, "why is it slow", branching into three columns, CPU short, waiting for I/O and no turn, each with four symptoms
q0: Why is the program slow?
cpu: CPU short
cpus1: long run queue
cpus2: more than cores
cpus3: user time full
cpus4: pressure high
io: Waiting on I/O
ios1: many blocked
ios2: CPU idle
ios3: high iowait
ios4: disk queue long
lat: No turn
lats1: CPU not full
lats2: one core full
lats3: throttled
lats4: outranked
f1: Find the column first, then pick rules or hardware.
:::

{.qs}
- **First count who is queuing.** On Linux, the <code>r</code> column of <code>vmstat 1</code> is the number of running and ready threads; if it stays above the number of cores, the CPU really is short (chapter 8's ρ near 1). The load average helps too, but Linux's load average also counts uninterruptible sleep on the disk, so a high value is not necessarily a CPU problem. {#q1}
- **Then see what they are waiting for.** The <code>b</code> column of <code>vmstat</code> is threads blocked on I/O, and <code>wa</code> in <code>top</code> is the share of time the CPU was idle while I/O was outstanding. If these are high and the CPU is not busy, the bottleneck is the disk or the network, and changing the scheduling rule will not help (chapter 2: scheduling can keep the CPU and the I/O busy together, not make the I/O faster). {#q2}
- **Look per thread, not per machine.** <code>top -H</code> or a similar tool lists CPU use by thread. One thread at full load on one core shows as about 6% on a 16-core machine, yet it is enough to make that program slow (chapter 7). {#q3}
- **Ask directly whether anyone is waiting for the CPU.** The <code>some</code> line of <code>/proc/pressure/cpu</code> is the share of time some task was waiting because it could not get a CPU. It is closer than utilisation to what "slow" feels like (chapter 9). {#q4}
- **In a container, check throttling first.** A container's <code>cpu.stat</code> records how often and how long it was throttled. Low CPU utilisation with spiky latency often means the quota ran out within a period and the container was paused until the next one (chapter 8, [[how-containers-isolate-a-process#ch6|cgroup CPU throttling]]). {#q5}
- **Look at priorities and locks.** If a high-priority task is fast one moment and slow the next, ask whether it is waiting for a lock held by a low-priority task (chapter 6). Lowering background work with <code>nice</code> can make the foreground smoother, but backfires if the background holds locks the foreground needs. {#q6}
- **When you need every switch, trace the scheduler.** Tools such as <code>perf sched</code> record every context switch and wake-up and work out how long each thread waited between waking and actually running: the real version of chapter 4's "wait after waking" readout. {#q7}

In one line: a scheduler decides who waits first, who waits later and for how long; it does not create CPU and it does not speed up the disk. Find out what is being waited for, then decide whether to change the rules, the priorities or the hardware. {#sum .sum}

Further reading: [[how-the-os-talks-to-hardware]] (system calls, interrupts and the other half of the I/O story), [[how-virtual-memory-works]] (how the address space changes when the process does), [[how-cores-share-memory]] (what happens when cores share data), [[how-containers-isolate-a-process]] (how containers hand out CPU to processes). {#links}

::: footer
**Sources.** R. H. Arpaci-Dusseau and A. C. Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*, chapter 4 (processes), chapter 6 (limited direct execution: the timer interrupt and the context switch), chapter 7 (scheduling: FIFO, SJF, STCF, RR and the examples of chapters 2 and 3 here), chapter 8 (the multilevel feedback queue and its five rules), chapter 9 (proportional share: lottery, stride, CFS), chapter 10 (multiprocessor scheduling), chapter 26 (threads). F. J. Corbató et al., CTSS, 1962. C. A. Waldspurger and W. E. Weihl, lottery scheduling, OSDI 1994; stride scheduling, MIT technical report, 1995. I. Stoica et al., EEVDF, mid-1990s. L. Sha, R. Rajkumar and J. P. Lehoczky, "Priority Inheritance Protocols", IEEE Transactions on Computers, 1990. G. Reeves's account of the Mars Pathfinder resets (December 1997). R. D. Blumofe and C. E. Leiserson, work-stealing scheduling, 1990s. J. Dean and L. A. Barroso, "The Tail at Scale", Communications of the ACM, 2013. Linux version numbers, years and defaults were written from memory and not checked one by one.

**Models.** Chapter 1: one CPU and a millisecond clock; under cooperative switching a program changes only when it blocks, under the timer each interval checks whether anyone is waiting. Chapter 2: FIFO, SJF, STCF, RR and a three-level MLFQ, reproducing the examples of OSTEP chapter 7; SJF's optimality is checked by trying every order. Chapter 3: round robin plus a fixed cost per switch and half-speed warm-up after it, both tuned parameters. Chapter 4: OSTEP chapter 8's rules, three levels with 10, 20 and 40 ms slices, job rhythms tuned. Chapter 5: lottery (a pseudo-random generator with a fixed seed) and stride scheduling, tickets 3 : 2 : 1. Chapter 6: fixed priorities and one lock, with and without priority inheritance. Chapter 8: the single-server queue formula ρ/(1 − ρ). This essay was written by Claude, Anthropic's AI, and has not yet been reviewed by a person.
:::
