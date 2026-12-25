---
lang: en
title: How Machines That Can Fail Agree on One Answer · A Hands-On Essay
desc: Messages drop or stall, machines crash, and nobody can tell dead from slow. This essay explains what Two Generals and FLP prove impossible, why majorities always intersect, how Paxos and Raft elect leaders, replicate logs and decide when a command is committed; then linearizability vs eventual consistency, what CAP and PACELC actually say, and the hazard of clocks and leases. Six hands-on models, including a five-node Raft cluster you can crash, partition and drop packets on.
---

::: strings
nav.back: ← Knowledge Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.ms: {v} ms
u.n: {v} nodes
u.k: {v} entries
u.yes: Yes
u.no: No
u.none: None
u.safe: Safe
u.unsafe: Violated
ui.s: S{v}
ui.term: Term {v}
:::

# How Machines That Can Fail Agree on One Answer {#hero}

::: strings
kicker: Computing · Systems · A Hands-On Essay
:::

Messages get lost or delayed, machines crash, and nobody can tell dead from slow.<br>How does a group of machines agree on what comes next—and never take it back? {.sub}

A single machine keeping a ledger is simple: whatever it says goes. But one machine can break, its disk can fill up, its power can go out. So we put the same data on three or five machines. The trouble starts right there: for five machines to answer like one, they have to agree completely on what happened first and what happened next—connected only by a network that drops messages and suddenly slows down. **This essay asks one question: under those conditions, how do several machines agree on the same sequence of decisions, and never go back on a word once spoken?** Chapters 1–2 explain why it is hard and what is provably impossible. Chapter 3 covers quorums and Paxos: why a simple majority is enough. Chapters 4–5 take Raft apart with a five-machine model: how a leader is elected, how logs are replicated, and when an entry counts as committed. Chapters 6–7 clarify what "reading the latest value" means, what CAP actually forces you to choose when the network splits, and what PACELC says you pay even when it does not. Chapter 8 covers clocks and leases. Chapter 9 counts the cost of a commit and where real systems have gone wrong. Chapter 10 is the frontier, and Chapter 11 is a checklist for the next time a system makes a promise. {.lead}

This essay was written from the models' own knowledge without reopening the original papers; authors, years and venues are listed in <code>BRIEF.md</code> in this page's directory for checking. Each model is a scaled-down toy—five machines, integer milliseconds, timeouts and failure rates chosen for illustration—with numbers computed by the page's own code. Several adjacent topics live on other pages and are linked rather than repeated here: read/write quorums R + W > N in [[distributed-systems#step0|Distributed Systems]], lying nodes (Byzantine fault tolerance) and blockchain consensus in [[how-a-blockchain-agrees|How a Ledger Agrees With Nobody in Charge]], and sequential consistency in multicore memory in [[how-cores-share-memory#ch8|How Cores Share Memory, ch. 8]]. Implementations in specific software such as Kafka or etcd belong to the software teardown series. {.note}

## Dead Looks Like Slow {#ch1}

::: strings
toc: Why It Is Hard
:::

When one machine breaks, it knows; when one machine in a group breaks, the others only see that it stopped answering. Silence could mean it is dead, or merely slow, or that a message was dropped on the wire—and no outsider can tell the difference. Every distributed protocol has to make decisions inside that ambiguity. {.law}

First, state the goal clearly. What we want is a **machine that does not fail**: you send it a command ("subtract 30 from balance", "set config to B"), it runs it, replies, and remembers it forever. The recipe is **state machine replication**: every machine starts from the same initial state and executes the **same commands** in the **same order**, so every machine ends up in the same state at every step. As long as a majority is alive, the group as a whole can keep answering. Lamport wrote this down in 1978, and Fred Schneider surveyed it systematically in 1990; smart contracts on a blockchain are the same idea (see [[how-a-blockchain-agrees#ch7|How a Ledger Agrees With Nobody in Charge, ch. 7]]).

::: diagram dg-rsm keys=dg.rsm
cap: Fig. 1  State machine replication. The consensus module has one job: make sure log entry 1, entry 2, entry 3… is the same command on every machine. The state machines execute the log in order, so their states match. Schematic.
aria: Diagram: three machines, each stacked with consensus module, log, and state machine; a client sends commands to one of them, the logs hold matching commands in order, and the states match
client: Client
cons: Consensus
log: Log
sm: State machine
same: Same log, same state
:::

So the whole problem reduces to one question: **how do several machines agree on "what is entry i of the log"?** That is **consensus**. Formally, it requires three things: every non-faulty machine eventually decides (**termination**); all decisions are the same (**agreement**); and the decided value was actually proposed by some machine, not invented out of thin air (**validity**). The first two belong to two different classes of properties: "something bad never happens" is **safety**, and "something good eventually happens" is **liveness**. We will see again and again that real protocols guard safety unconditionally and guarantee liveness only when conditions allow.

The difficulty lies in how failure looks. When a single computer loses power, the whole thing stops. When several machines are wired together, you get **partial failure**: A is running, B is dead, and the switch between A and C is dropping half its packets. A waits two seconds for B's reply and gets nothing. A cannot tell which of four things happened:

- B is dead; {#f1}
- B is alive, but busy or paused in a long garbage-collection stop-the-world; {#f2}
- A's request was dropped on the way; {#f3}
- B's reply was dropped, or is still in flight. {#f4}

All four look identical to A: no answer. The only tool available is a **timeout**—wait long enough and presume it dead. But a timeout is only a guess. Guess wrong, and the machine you presumed dead may wake up a second later, carrying on with the authority it still thinks it holds.

Faults also come in kinds. Under a **crash fault**, a machine either runs faithfully or stops talking (perhaps restarting later). Under a **Byzantine fault**, a machine may be compromised or suffer a bizarre bug and say different things to different peers. Tolerating crash faults takes a simple majority (Chapter 3); tolerating lies takes more than two-thirds, n ≥ 3f + 1, see [[how-a-blockchain-agrees#ch5|Proof of Stake and Byzantine Fault Tolerance]]. Datacenter databases and coordination services almost always assume crash faults only, and so does this essay.

### Two Generals: Confirmation Always Lacks One Last Message {#h.gen .sub3}

An older puzzle than consensus shows why "confirmation" has no finish line on an unreliable network. Two armies camp on opposite sides of a valley. They win only if they attack together, and can communicate only by sending messengers across the valley, where messengers may be captured. General A sends: "Attack at dawn." Can he attack? No—he does not know if the message arrived. General B replies: "Got it." Can B attack? No—B does not know if the reply arrived. A replies: "Got your got-it"…

::: diagram dg-generals keys=dg.generals
cap: Fig. 2  The Two Generals problem. Any message can be lost, so whoever sends the last message never knows whether it arrived; drop that last message, and the receiver is in the same position as if it had been lost. No finite number of round trips can make both sides certain. Schematic.
aria: Diagram: two generals on left and right separated by a valley, with arrows back and forth representing messengers and a question mark on the last message
a: General A
b: General B
m1: Attack at dawn
m2: Got it
m3: Got your got-it
q: Did the last one arrive?
:::

The proof takes one sentence. Suppose a protocol exists that leaves both generals certain after exchanging finitely many messages. Look at its last message: the sender does not depend on whether it arrives (he sends it and receives nothing more), while the receiver, if it is lost, is in the exact same state as if it had never been sent. So removing the last message must still leave the protocol succeeding; strip off messages one by one from the end, and both sides would be certain after sending zero messages—clearly impossible. Versions of this puzzle circulated by 1975, and Jim Gray gave it the name "Two Generals" in 1978.

This is not a game of conflicting interests: both generals want the same thing, and nobody is trying to cheat—the difficulty comes purely from the channel (unlike two players with opposing interests in [[prisoners-dilemma#step3|The Prisoner's Dilemma]]). Real systems do not chase "simultaneous certainty on both sides"; instead they make decisions **retryable and queryable**: if the last acknowledgment is lost, resend until the peer answers.

Real networks also duplicate, reorder, and occasionally deliver a stale packet minutes later. Every protocol in this essay assumes messages are not tampered with and that a machine remembers what it flushed to disk across a reboot; both assumptions take real engineering to uphold—disks can corrupt silently, and <code>fsync</code> can fail to report an error. For why two people who keep confirming messages never get far enough, see [[what-is-common-knowledge#ch5|What Is Common Knowledge?, chapter 5]]. {.take}

## A Wall: FLP Impossibility {#ch2}

::: strings
toc: FLP Impossibility
:::

In a network where messages can be delayed arbitrarily long, if even one machine may crash, no deterministic algorithm can guarantee reaching consensus in finite time. That is the 1985 FLP theorem. Practical protocols therefore keep safety unconditional and guarantee termination only when the network eventually behaves on time. {.law}

First separate three network models. In a **synchronous** network, message delay and processing time have a known upper bound: wait past the bound with no reply, and the peer is definitely dead, making consensus easy. In an **asynchronous** network there is no bound at all: every message eventually arrives, but it may arrive arbitrarily late, so you can never conclude "it is dead." Real networks sit in between: most of the time latency is a few milliseconds, occasionally spiking to seconds from congestion, garbage collection, or a switch reboot. In 1988, Dwork, Lynch and Stockmeyer named this **partial synchrony**: a bound exists, either unknown or holding only after some unknown time.

In 1985, Fischer, Lynch and Paterson proved in *Journal of the ACM* the result known by their initials as **FLP**: in an asynchronous network, even if at most one machine may crash (simply stop, without lying), no deterministic protocol can guarantee that all non-faulty machines decide in finite steps in every execution. It does not say "consensus cannot work"; it says "you cannot **guarantee** it finishes": there is always some message schedule that keeps the protocol undecided forever.

::: diagram dg-flp keys=dg.flp
cap: Fig. 3  The intuition behind FLP. In some states the system is "bivalent": depending on the order of the next messages, the final decision could still be 0 or 1. The proof shows that from any such state, the network can hold back the one message that would settle it and steer into another bivalent state; a silent machine is indistinguishable from a delayed message. Schematic.
aria: Diagram: a downward tree from a top node labeled "Still undecided: 0 or 1 both possible", branching left to "Decided 0" and right to "Decided 1", with a thick path continuing down through another undecided state
top: Undecided: 0 or 1 still possible
d0: Decided 0
d1: Decided 1
hold: Network delays the key message
again: Another undecided state
:::

The proof goes like this. Call a state "bivalent" if from it, some schedules decide 0 and others decide 1. First show that an initial state can be bivalent: take two starting configurations differing in one machine's input that force 0 and 1 respectively; if that one machine crashes at the start, nobody can tell which configuration they are in. Next show that from any bivalent state, an adversary can schedule messages to reach another bivalent state: sooner or later the protocol would let some machine's step "lock in" the answer, so the network holds that machine's message back; the others cannot wait forever because it might be dead, and by moving without it they land in another undecided state—repeating forever.

FLP is a wall, and real protocols go around it in three ways:

- **Timeouts and failure detectors.** Accept that the network is timely most of the time and use timeouts to guess who died. When a guess is wrong, the protocol must never decide wrongly—it only slows down and tries again. In 1996, Chandra and Toueg formalized these "unreliable failure detectors" and proved that as long as a detector eventually stops making permanent mistakes, consensus terminates. Paxos and Raft take this path: **safety holds no matter how bad the network gets; liveness returns once the network is timely again.** {#r1}
- **Randomization.** FLP rules out **deterministic** protocols. In 1983, Ben-Or gave a protocol where machines "flip coins", terminating with probability 1, though with no upper bound on steps. Raft uses randomized election timeouts to break symmetry (Chapter 4), borrowing the same idea. {#r2}
- **Changing the problem.** Drop the requirement that everyone agree on the exact same sequence and ask only that replicas eventually converge (eventual consistency in Chapter 6), which needs no consensus at all. {#r3}

FLP is about the worst case, not typical speed: a real Raft cluster commits in a few milliseconds most of the time. What FLP tells you is that any asynchronous protocol claiming "guaranteed termination, always consistent, crash-tolerant" is hiding a timing assumption somewhere; the question to ask is where it is and what breaks when it fails (Chapter 11). {.take}

## Why Majorities Suffice: Intersection and Paxos {#ch3}

::: strings
toc: Quorums & Paxos
:::

Any two majorities share at least one member. So as long as every decision needs a majority's nod, any later decision must ask at least one machine that saw the previous decision. Paxos's two phases simply make that machine speak up about what it saw. {.law}

Recall an idea from [[distributed-systems#step0|Distributed Systems]]: store data on N replicas, wait for W acknowledgments on write, ask R replicas on read; as long as R + W > N, the read and write sets overlap in at least one replica, so the read sees the latest write. Consensus uses the same principle, just symmetrically: every decision requires a **quorum**, and any two quorums must intersect. The standard quorum is a **majority**: ⌊n/2⌋ + 1 out of n machines. Two majorities add up to more than n, so by the pigeonhole principle at least one machine belongs to both.

That intersection is the foundation of everything. Suppose the first decision sets "log entry 7 is x", and a majority of machines wrote down x. Later, whoever tries to propose another value for entry 7 must gather another majority, which must include at least one machine holding x. As long as the protocol forces that machine to report what it remembers—and forces the proposer to adopt it—x can never be overwritten.

::: lab ch3-model
model.title: Quorum Arithmetic: Overlap, Fault Tolerance, and Availability
model.how: Drag the cluster size and quorum size to see the minimum overlap between two quorums; then drag each machine's probability of being down right now to see the chance of forming a quorum. The bars on the right show majority quorums for 1 to 9 nodes.
ctl.n: Cluster size
ctl.q: Quorum size
ctl.p: Per-node down probability
cv.aria: Left: a row of dots representing machines with two boxes enclosing quorums and their overlap highlighted; right: bar chart on a log scale of the probability that a majority quorum is unavailable for 1 to 9 nodes
cv.ov: Overlap
cv.qa: Quorum 1
cv.qb: Quorum 2
cv.down: Unavailable (majority)
cv.n: Nodes
read.ov: Minimum overlap
read.tol: Max simultaneous crashes
read.av: Quorum available
read.down: Unavailable (stalled)
say.ok: {n} nodes, quorum {q}: any two quorums overlap by at least {ov}, tolerating up to {tol} simultaneous crashes. When each node is down with probability {p}, the cluster stalls with probability {down}.
say.even: {n} nodes, quorum {q}: an even cluster with a majority quorum tolerates only {tol} crashes—the same as {n1} nodes—yet has one extra machine that can fail, so its stall probability is {down}, worse than {down1} for {n1} nodes.
say.split: Danger: {n} nodes with quorum {q} leaves two quorums able to be completely disjoint. If the network splits in two, both sides can decide independently and contradict each other—split brain.
:::

The default is 5 machines with quorum 3: any two quorums overlap by at least 1, tolerating up to 2 simultaneous crashes. If each machine is down at any moment with probability {=ch3.p}, independently, the probability of failing to reach a majority comes straight from the binomial distribution (see [[binomial-normal#step3|From Binomial to Normal]]): {=ch3.d1} for 1 machine, {=ch3.d3} for 3, {=ch3.d4} for 4, {=ch3.d5} for 5, and {=ch3.d7} for 7.

Two familiar rules of thumb follow immediately. **Even cluster sizes are a bad deal**: a majority of 4 is 3, which tolerates only 1 crash—the same as 3 machines—while adding another machine that can fail, making unavailability higher. That is why clusters are almost always 3, 5, or 7 nodes. **Five nodes are much steadier than three**: unavailability drops from {=ch3.d3} to {=ch3.d5}, about 1/{=ch3.r35} as often. Beyond 5, the reliability gain shrinks while every commit has to wait for more machines (Chapter 9).

Lower the quorum below a majority and two quorums no longer have to intersect: cut the network in half, and both sides can decide on their own. That is **split brain**. Conversely, quorums do not all have to be the same size: it is enough if the "leader election" quorum and the "log write" quorum always intersect, which is what Flexible Paxos (2016) exploits (Chapter 10).

### Paxos: Ask "What Have You Seen?" Before Proposing {#h.paxos .sub3}

Intersection guarantees that a newcomer can always reach someone who saw an older decision; the remaining question is how to use that fact. Leslie Lamport's **Paxos** is the most famous answer. His paper *The Part-Time Parliament* framed it as a fictional Greek island's legislature and was not published in *ACM Transactions on Computer Systems* until 1998; because readers found it hard going, Lamport wrote *Paxos Made Simple* in 2001. Oki and Liskov independently described Viewstamped Replication in 1988, a closely related protocol.

Single-decree Paxos decides **one** value. Participants act as **proposers** and **acceptors** (one machine can play both roles). Every proposal carries a globally unique, totally ordered **proposal number**. A round has two phases:

::: diagram dg-paxos keys=dg.paxos
cap: Fig. 4  The two phases of single-decree Paxos. Phase 1: the proposer asks a majority of acceptors with number n; they promise not to accept smaller numbers and report the highest-numbered value they have accepted. Phase 2: the proposer must propose that highest-numbered reported value (or choose its own only if none reported one); once a majority accepts, the value is chosen. Schematic.
aria: Sequence diagram: time flows downward, proposer on the left, three acceptors on the right; first arrows labeled "1a Prepare n" and "1b Promise; accepted (m, w)", second arrows labeled "2a Accept (n, v)" and "2b Accepted"
p: Proposer
a: Acceptors
prep: 1a Prepare n
prom: 1b Promise; saw (m, w)
acc: 2a Accept (n, v)
ok: 2b Accepted
rule: v = highest-numbered reported value
chosen: Majority accepted: chosen
:::

1. **Prepare** (Phase 1). A proposer picks a number n and sends to a majority of acceptors: "I am preparing to propose with number n; promise not to accept anything numbered less than n, and tell me the highest-numbered proposal you have already accepted (if any)." Each acceptor that has not seen a larger number promises and replies with its highest accepted proposal. {#px1}
2. **Accept** (Phase 2). Once the proposer collects promises from a majority, it inspects the replies: if any acceptor reported an accepted value, the proposer **must** propose the value with the highest number among them; only if none reported any value may it pick its own. It then sends "Accept (n, v)". Acceptors accept unless they have since promised to a number greater than n. Once a majority accepts, v is **chosen**. {#px2}

Why can two different values never be chosen? Suppose proposal n gets v chosen—so a majority accepted (n, v). Any later proposer with n′ > n must gather promises from a majority in Phase 1, which intersects the earlier majority in at least one acceptor that accepted (n, v); a careful induction on proposal numbers shows the highest-numbered value it sees in Phase 1 can only be v. So it is forced to propose v. Safety passes from majority to majority like a baton.

Liveness, however, is not guaranteed. Two proposers can **duel** on proposal numbers: A finishes Phase 1, B finishes Phase 1 with a higher number and causes acceptors to reject A's Phase 2, A picks an even higher number… That is FLP showing up inside Paxos. Real systems elect one **leader** proposer and let only the leader propose, avoiding duels. Better yet, once a leader runs Phase 1 once, it can run only Phase 2 for a whole stream of log slots, costing one round trip per entry—**Multi-Paxos**. The paper only sketched Multi-Paxos, leaving leader election, log gaps, and membership changes to implementers; in 2007 Google engineers wrote in *Paxos Made Live* that turning the sketch into reliable production code was far harder than the paper made it look.

The model assumes machines fail independently. Real failures are often correlated—a shared rack power outage, the same bug, the same bad config push—which shrinks the benefit of 5 nodes, so replicas belong in separate racks and availability zones. This section also skipped how learners find out a value was chosen, and how proposal numbers stay unique across reboots. {.take}

## Raft Part 1: Terms and Leader Election {#ch4}

::: strings
toc: Raft: Leader Election
:::

Raft divides time into numbered terms, with at most one leader per term. When a follower hears no heartbeat for a while, it increments its term and runs for leader; each machine votes once per term, and only for a candidate whose log is at least as up to date as its own. Timeouts are randomized, so one machine usually wakes up first and wins in a single round. {.law}

In 2014, Diego Ongaro and John Ousterhout at Stanford published *In Search of an Understandable Consensus Algorithm* at USENIX ATC, introducing **Raft**. It provides the same guarantees as Multi-Paxos, but its primary goal was **understandability**: splitting consensus into leader election, log replication, and safety, and keeping the number of states small. The paper even ran a classroom study in which students learned both algorithms and scored better on Raft. Here we stick to the paper's algorithm.

### Three Roles and a Term Number {#h.roles .sub3}

At any moment, each machine is in one of three roles: a **follower** only responds to others; a **candidate** asks for votes; a **leader** accepts client commands and replicates the log. In steady state there is one leader and every other machine is a follower.

::: diagram dg-roles keys=dg.roles
cap: Fig. 5  The three roles of a Raft node and transitions between them. Every message carries the sender's term; whenever a node sees a higher term, it immediately updates its term and steps down to follower. Schematic.
aria: State transition diagram with three boxes: Follower, Candidate, Leader; Follower times out to Candidate, Candidate wins majority votes to Leader, Candidate times out again to restart election, Candidate or Leader seeing a higher term returns to Follower
f: Follower
c: Candidate
l: Leader
t1: Timeout, term + 1, run
t2: Wins majority votes
t3: Timeout, retry
t4: Sees higher term
t5: Sees current leader
start: Start
:::

Time is sliced into **terms**, numbered 1, 2, 3… Each term starts with an election. If a leader is elected, it serves for the rest of that term; if the vote splits, the term ends without a leader and a new term begins soon after. Term numbers act as a **logical clock** (Chapter 8): every message carries the sender's term, any machine seeing a higher term updates its own and steps down to follower, and any request with a lower term is rejected. An old leader returning from a network partition discovers it is stale on its very first message.

### Rules of the Election {#h.vote .sub3}

The leader sends periodic **heartbeats** (empty AppendEntries messages, say every 50 ms) to all followers. Whenever a follower hears a heartbeat, it resets its **election timer**. If the timer expires without a heartbeat, the follower concludes the leader is gone: it increments its term, becomes a candidate, votes for itself, and sends **RequestVote** to every peer.

Machines receiving RequestVote follow two rules:

1. **At most one vote per term**, first-come-first-served, written to disk before replying so a crash and reboot cannot make a machine vote twice in the same term. {#v1}
2. **Vote only for a candidate whose log is at least as up to date as your own.** Comparing the last log entry: higher term wins; if terms tie, longer log wins. This rule is the key to safety—the next chapter shows it guarantees every new leader already holds every committed entry. {#v2}

A candidate that collects a majority of votes (including its own) becomes leader and immediately sends heartbeats to announce itself. If it hears from a leader of the same or higher term first, it steps down to follower; if its timer expires again with no winner, it increments its term and starts a fresh election. Because each machine casts at most one vote per term and winning requires a majority, Chapter 3's intersection argument gives **Election Safety** immediately: at most one leader per term.

### Why Timeouts Are Randomized {#h.split .sub3}

If every follower had the same timer length, then when the leader died, all of them would time out together, start elections together, vote for themselves, and nobody would win a majority—a **split vote**. In the next term they would time out together again, forever. That is FLP's "indecision" in action. Raft breaks the symmetry with randomness: every time a node resets its timer, it picks a duration uniformly at random from an interval such as 150 to 300 ms. Usually one node wakes up noticeably earlier, its RequestVote arrives before anyone else wakes up, the others vote for it and reset their timers, and the election finishes in one round.

::: lab ch4-model
model.title: How Much Randomness Election Timeouts Need
model.how: Drag the random window width and one-way message delay, and switch cluster size. The curve is the formula for the chance that, after a leader crashes with all followers' timers reset together, a second follower wakes up before the first one's RequestVote arrives. The dots are actual runs in Chapter 5's Raft simulator.
ctl.r: Random window width (timeout = 150 ms + random)
ctl.d: One-way message delay
btn.n3: 3 nodes
btn.n5: 5 nodes
btn.n7: 7 nodes
cv.aria: Line chart: horizontal axis is random window width, vertical axis is probability of a contested first round; gold curve is the formula, cyan dots are Raft simulator measurements, vertical line marks the current setting
cv.x: Random window width (ms)
cv.y: Contested first round
cv.f: Formula
cv.s: Simulator
read.f: Formula: contested round
read.s: Simulator: contested round
read.x: Simulator: 1st term failed
read.t: Simulator: crash to new leader
say.none: Window width 0: every follower's timer fires at the exact same instant, tying every round. Out of {trials} runs, the simulator never elected a leader—FLP's endless indecision.
say.low: Window is only {r} ms, barely a few message delays: there is a {f} chance of two candidates in round 1, and the simulator takes {t} on average to elect a new leader.
say.ok: Window {r} ms: the chance of a contested first round is {f}, but contested does not mean split—only {x} failed to elect in term 1; mean time from crash to new leader is {t}.
:::

The formula is simple. Suppose m followers remain after the leader dies, reset by the same heartbeat, with timers uniform in [T, T + R]; the first candidate's RequestVote takes d ms to arrive. As long as the second-earliest timer fires more than d after the first, nobody contests it. The probability that the smallest two of m uniform draws are separated by more than d is exactly (1 − d/R)^m, so the chance of a contested round is 1 − (1 − d/R)^m. For 5 nodes (m = 4), R = 150 ms, d = 10 ms, that is {=ch4.f150}; shrink R to 25 ms and it jumps to {=ch4.f25}; widen R to 300 ms and it drops to {=ch4.f300}.

Contested does not mean split: the first node to wake up often grabs enough votes anyway. Running {=ch4.trials} trials in Chapter 5's Raft simulator at the same setting (R = 150 ms, d = 10 ms): two or more candidates appear in {=ch4.s150c} of first rounds, term 1 fails to elect a leader in only {=ch4.s150x}, and mean time from leader crash to new leader is {=ch4.t150} ms (roughly 150 ms of which is waiting for the first timer). At R = 25 ms the mean rises to {=ch4.t25} ms; at R = 5 ms it climbs to {=ch4.t5} ms; at R = 300 ms split votes nearly vanish, but waiting for the first timer stretches the mean to {=ch4.t300} ms. Because the simulator ticks in integer milliseconds, its measured contested rate sits slightly below the continuous formula.

The Raft paper gives a rule of thumb: **broadcastTime ≪ electionTimeout ≪ MTBF**. The election timeout must be an order of magnitude larger than a round trip plus disk flush—otherwise a brief hiccup triggers spurious elections—and far smaller than the months between hardware failures. The paper recommends 150 to 300 ms.

The simulator uses fixed message delays with no disk-flush time or jitter; in real clusters, false elections are most often triggered by long pauses on the leader (garbage collection, VM migration). An isolated node keeps timing out and bumping its term, forcing a healthy leader to step down when it reconnects; Ongaro's dissertation added "pre-vote" to prevent that, an engineering detail left to the etcd teardown. {.take}

## Raft Part 2: Log Replication and the Commit Rule {#ch5}

::: strings
toc: Raft: Logs & Commits
:::

The leader appends commands to its own log and replicates them to followers; an entry is committed—safe to execute and reply to the client—only once it is on a majority of machines and belongs to the leader's current term. Entries from older terms cannot be committed by counting replicas alone; they commit indirectly alongside a current-term entry. {.law}

### A Command's Journey {#h.trip .sub3}

A client sends a command (say `x = 3`) to the leader. The leader appends it to its own log with the current term, then sends it in the next **AppendEntries** to each follower. Along with the new entries, AppendEntries carries two numbers: the **index** and **term** of the entry immediately preceding the new ones. Each follower checks whether its own log has an entry at that index with that term: if yes, it appends the new entries and replies "ok"; if no (missing, or written in a different term), it replies "mismatch". On a mismatch, the leader steps its starting index for that follower back until they agree, and from that point forward the follower's log is overwritten by the leader's.

This "check the previous entry" step gives Raft the **Log Matching Property**: if two logs contain an entry with the same index and term, then the logs are identical in all entries up through that index. The proof is by induction: at most one leader exists per term, and it writes at most one entry at each index; and a follower accepts a new entry only after verifying the previous one matches. So Raft never needs to compare whole logs—only the tail.

For each follower, the leader tracks `nextIndex` (what to send next) and `matchIndex` (the highest index known to match). Once an index is stored on a majority of machines (counting the leader itself), the leader advances its **commitIndex** to that index, executes the command, replies to the client, and includes the new `commitIndex` in subsequent heartbeats so followers execute it too. In the happy path, committing a command takes **one round trip** between leader and followers, plus one disk flush each.

### Figure 8: Never Commit Old-Term Entries by Counting Replicas {#h.fig8 .sub3}

That second half of the rule—"and belongs to the leader's current term"—looks redundant at first: if an entry is already on a majority of machines, how could it not be safe? Figure 8 of the Raft paper demonstrates why using five machines S1–S5; the diagram below and the "Step Figure 8" button in the lab re-enact the exact same scenario.

::: diagram dg-fig8 keys=dg.fig8
cap: Fig. 6  Figure 8 of the Raft paper, with each box labeled by the term that wrote it. (a) S1 is elected in term 2 and replicates index 2 only to S2. (b) S5 is elected in term 3 and writes a different value at index 2. (c) S1 is elected in term 4 and replicates the term-2 entry to S3, so it is now on a majority. (d) If that counted as committed, S1 crashing next lets S5 still win election and overwrite it with the term-3 entry. Schematic.
aria: Diagram: four panels a to d, each showing five rows S1 to S5 with term-numbered log boxes; in panel c the term-2 entry sits on S1, S2, S3, and in panel d it is overwritten by term 3
a: (a)
b: (b)
c: (c)
d: (d)
s1: S1
s2: S2
s3: S3
s4: S4
s5: S5
lead: Leader
dead: Crashed
over: Overwritten
maj: On a majority
:::

The trap is in (c). The term-2 entry sits on S1, S2, and S3—a majority—yet it is not safe: S5's last entry was written in term 3, which is more up to date than the last entries on S2, S3, and S4 (term 2 or 1), so S5 can still win a majority of votes. Raft's rule is: a leader commits entries **from its own term** by counting replicas; once a current-term entry is committed, Log Matching commits all preceding entries (including old-term ones) along with it. In the scenario, if S1 after (c) replicates a term-4 entry to a majority, then S2 and S3's last entry becomes term 4, S5 can never win an election again, and the term-2 entry is genuinely safe.

### Five Guarantees {#h.five .sub3}

The Raft paper summarizes safety in five properties, every one of which can be checked live in the lab below:

- **Election Safety**: at most one leader can be elected in a given term (one vote per term plus majority intersection). {#s1}
- **Leader Append-Only**: a leader never overwrites or deletes entries in its own log; it only appends. {#s2}
- **Log Matching**: if two logs share an index and term, they are identical up to that index. {#s3}
- **Leader Completeness**: if an entry is committed in a given term, it will be present in the logs of the leaders for all higher terms. The proof uses two intersections: the majority that committed it and the majority that elected the later leader must share a machine; that machine only votes for candidates at least as up to date as itself, which must therefore hold the entry. Figure 8 shows why this argument requires "commit only by current term". {#s4}
- **State Machine Safety**: if a server has applied a log entry at a given index, no other server will ever apply a different command for the same index. {#s5}

::: lab ch5-model
model.title: Five-Node Raft: Crash, Partition, and Drop Packets
model.how: The cluster elects a leader (gold) on its own. Click "Write" to submit a command to the leader and watch message dots travel between nodes while log cells turn solid (solid = committed). Click node buttons to crash or restart them; click "Partition" to isolate S1 and S2 from the other three; drag packet loss. The bottom row replays Figure 8 step by step—toggle "Commit old-term by count" to watch the safety checks fail.
btn.crash: Crash {s}
btn.restart: Restart {s}
btn.w: Write
btn.part: Partition: S1 S2 | S3 S4 S5
btn.heal: Heal network
btn.pause: Pause
btn.play: Resume
btn.reset: Reset
btn.f8: Step Figure 8
btn.unsafe: Commit old-term by count
ctl.drop: Packet loss
cv.aria: Five circles arranged in a ring representing S1 to S5; gold is leader, violet is candidate, grey X is crashed; moving dots are in-flight messages; outer ring shows remaining election timer; a red dashed line marks a partition
cv.ae: Append/HB
cv.rv: Vote
cv.rep: Reply
logs.cap: Logs: each cell shows command and term; solid fill means committed on that node
logs.idx: idx
read.lead: Current leader
read.term: Highest term
read.com: Committed (leader)
read.safe: Five safety checks
log.title: Recent events
say.run: Term {term}, leader is {lead}, {com} committed. Try crashing the leader to see how fast the remaining nodes elect a replacement.
say.noleader: No leader right now: {why}writes are refused until someone gathers a majority of votes.
say.part: Network partitioned: S1 and S2 have only 2 nodes and cannot reach a majority; S3, S4, and S5 can elect a leader and keep committing. If the old leader is on the minority side, its writes never commit and are wiped when healed.
say.minority: minority side cannot elect,
say.down: too many nodes crashed,
say.elect: election in progress,
f8.s1: Figure 8 step 0: S5 wins term 1, replicates and commits entry a across all nodes; then S1 wins term 2. Auto timers are off; elections are scripted.
f8.s2: (a) Network lets S1 reach only S2; S1 accepts command b (term 2) and replicates it only to S2.
f8.s3: (b) S1 crashes. S5 wins term 3 with votes from S3 and S4, accepts command c (term 3), and is isolated before replicating it.
f8.s4: (c) S5 crashes, S1 restarts: its term-3 bid loses (S3 and S4 already voted in term 3), so it wins term 4. It replicates term-2 b to S3, putting b on S1, S2, and S3. {rule}Then S1 accepts d (term 4) and is isolated before sending it.
f8.s5: (d) S1 crashes, S5 restarts: term 4 is already spent, so S5 wins term 5 because its last entry (term 3) beats S2, S3, and S4. It overwrites index 2 with c, then accepts and commits e. {result}
f8.ok: Under the safe rule, b is from an older term, so commitIndex stays at 1 and b is never applied.
f8.bad: Under the unsafe rule, b is on a majority and gets marked committed: S1, S2, and S3 apply b at index 2.
f8.safe: All safety checks pass: b was never committed, so overwriting it is harmless.
f8.broken: Safety violation: index 2 applied b on S1, S2, S3 and c on S4, S5—two different commands at the same index.
f8.done: Figure 8 complete. Click Reset to return to free-running mode.
ev.cand: {s} starts election, term {term}
ev.leader: {s} elected leader, term {term}
ev.crash: {s} crashed
ev.restart: {s} restarted
ev.commit: Entry {i} committed (term {term})
ev.part: Network partitioned
ev.heal: Network healed
ev.write: {s} accepted {cmd} at index {i}
ev.violation: Safety violation: {kind}
v.election: Two leaders in one term
v.completeness: New leader missing committed entry
v.overwrite: Committed entry overwritten
v.statemachine: Different commands applied at same index
v.ok: All passed
:::

Play with the simulator a few times and you will see: after a leader crashes, the remaining four nodes elect a new leader in about 150 to 300 ms; when the crashed node restarts, it catches up from the new leader, and any uncommitted entries that conflict with the new leader are overwritten—which is legal. During a partition, an old leader on the S1–S2 side still accepts writes, but cannot form a majority, so those entries stay dashed forever; the other side quickly elects a leader and keeps committing. Once healed, the old leader steps down on seeing a higher term and its uncommitted entries are wiped. That is how Raft prevents split brain: **both sides can have a machine that thinks it leads, but only the majority side can commit.**

Push packet loss above 30% and elections slow down with occasional split rounds, yet the safety checks still pass. To be sure this is not luck, the page's test suite runs the simulator across {=ch5.runs} random seeds for 7 seconds each—randomly crashing, restarting, partitioning, healing, dropping 10% to 20% of messages, reordering deliveries, and writing continuously. All five properties are checked at every step; total violations: {=ch5.viol}. Moreover, a final command written 2.5 seconds after healing and restarting every node is committed on all nodes within 600 ms in every single run (liveness checked only after the network heals, just as Chapter 2 promised). Flip the commit rule to the broken "by replica count" and step through Figure 8, and the safety checks immediately catch {=ch5.uviol} distinct violations. Notably, re-running those same {=ch5.runs} random chaos seeds with the broken rule triggers a violation only {=ch5.urand} times: the Figure 8 bug needs crashes and elections in a very specific order. Distributed bugs are like that—invisible in ordinary testing, catastrophic when they hit. That is why the Raft paper came with a formal specification and proof.

A couple of client-side details remain: if a leader crashes after committing but before replying, the client retries and could execute the command twice, so commands need unique IDs deduplicated by the state machine; read requests are covered in Chapter 8. Membership changes cannot let old and new configurations form separate majorities at once; the paper uses "joint consensus", while later implementations often change one node at a time. Those belong to the etcd teardown.

The simulator's disks never corrupt and take zero time to flush; after a crash, the state machine stays intact and `commitIndex` is relearned from the leader. Real implementations also add snapshots, log compaction, and batching multiple commands into one replication and flush. {.take}

## Did I Read the Latest Value? Linearizability and Eventual Consistency {#ch6}

::: strings
toc: Consistency Models
:::

The most common precise meaning of "strong consistency" is linearizability: every operation appears to take effect atomically at a single instant between its start and its response, on a single copy of the data, respecting real time. Weaker models relax pieces of that promise in exchange for lower latency or availability during partitions. {.law}

Consensus gives us one log that every machine agrees on, yet clients care about what values they read: "I just wrote x = 1 and immediately read—could I still see 0?" To talk about that, we need a yardstick for what a system **looks like** from the outside.

### Linearizability: As If There Were Only One Copy {#h.lin .sub3}

In 1990, Maurice Herlihy and Jeannette Wing defined **linearizability** in *ACM Transactions on Programming Languages and Systems*. Draw each operation as an interval on a timeline, from when the client sends the request to when it receives the response. A history is linearizable if and only if we can pick one point inside each interval—its **linearization point**—such that ordering all operations by those points produces a valid single-machine execution (every read returns the value of the most recent write before it). Because each point lies inside its interval, **any operation that starts after another finishes must come after it**: real-time order is preserved.

::: lab ch6-model
model.title: Is This History Linearizable?
model.how: Three clients read and write one register (initially 0); each operation spans an interval. Pick a preset history, then click the read buttons to change what they returned. The checker searches every ordering to see whether any valid single-machine execution respects real time (linearizable), or at least each client's own order (sequentially consistent).
btn.ok: History 1: overlapping reads
btn.stale: History 2: stale read after write
btn.inv: History 3: new value, then old value
reads.label: Change returned read values:
read.btn: {c} read → {v}
cv.aria: Timeline: three rows for three clients, each operation drawn as a horizontal bar labeled with value written or read; when linearizable, a dot marks each linearization point and numbers show the order
cv.w: Write {v}
cv.r: Read→{v}
cv.c: Client {c}
cv.t: Time
read.lin: Linearizable
read.seq: Sequentially consistent
read.cnt: Valid linearizations
read.ord: One valid order
say.lin: Linearizable: there are {n} valid orderings that respect real time; the dots mark one set of linearization points.
say.seqonly: Not linearizable: {why}If we only require each client's own operations to stay in order, a valid ordering still exists, so it is sequentially consistent.
say.none: Not even sequentially consistent: no ordering can explain all the values read.
why.stale: the write finished before the read even began, yet the read returned the old value 0.
why.inv: client B already read the new value 1, yet client C—starting afterward—read the old value 0.
why.gen: every valid single-machine ordering conflicts with real-time order.
:::

In History 1, client A's write overlaps client B's first read, so B can legally read 0 or 1—the write's linearization point can sit before or after B's read; the checker finds {=ch6.okc} valid orderings. In History 2, the write finishes before the read starts, yet the read returns 0, which linearizability forbids; drop real time and place the read before the write, however, and it becomes a valid history—that is **sequential consistency**, defined by Lamport in 1979: some global order exists that preserves each client's own program order. Multicore CPU memory models use this yardstick (see [[how-cores-share-memory#ch8|How Cores Share Memory, ch. 8]]). History 3 is the sneakiest: B already observed the new value, and then C observes the old value, as if time ran backward. That happens when a deposed leader that does not yet know it lost answers reads directly: B asked the new leader, and C asked the old one.

Linearizability is **composable**: if every object is linearizable on its own, the whole system is linearizable (proven by Herlihy and Wing). "Distributed locks" and "unique usernames" depend on it: if two people claim the same username, the second must see the first. In Raft, you achieve it either by routing reads through the log or by confirming you are still leader before answering (Chapter 8). What linearizability means for concurrent code belongs to the computing-fundamentals essay on locks and concurrency.

### Can We Skip Waiting in Line? Eventual Consistency and CRDTs {#h.eventual .sub3}

Linearizability forces every write through consensus—at least one round trip, tens of milliseconds across cities—and leaves the minority side unable to write during a partition (next chapter). Many applications do not need something that strong. Shopping carts, like counts, online presence, and collaborative document editing can accept writes locally and sync later. **Eventual consistency** promises only that if new writes stop, all replicas **eventually** converge to the same value. It says nothing about how long that takes or what you read in between. Amazon's 2007 Dynamo paper popularized the pattern, and around 2008 Werner Vogels wrote *Eventually Consistent* to explain it.

The hard part of eventual consistency is **merging**: when two replicas accept independent writes while disconnected and later reconnect, what happens? The simplest rule is **last-writer-wins** (LWW): attach a timestamp to every write and keep whichever timestamp is larger. Next chapter's lab shows what it silently drops; Chapter 8 shows what it drops wrongly when clocks drift.

A cleaner approach is to design data so **merges never conflict**. In 2011, Marc Shapiro and colleagues systematized these structures as **CRDTs** (Conflict-free Replicated Data Types). The simplest example is a counter: instead of storing one number, each replica stores a slot for "how many increments happened here"; merging takes the max of each slot, and reading sums the slots. Merge is commutative, associative, and idempotent, so regardless of message order or duplicates, all replicas converge to the exact same sum without losing a single increment. Sets, ordered lists (for collaborative editing), and maps all have CRDTs. The catch: CRDTs fit only operations that commute. An invariant like "balance cannot drop below 0" still needs an order—which means consensus.

Between the two extremes sit **causal consistency**, **read-your-writes**, and **monotonic reads**, each patching one of the most confusing surprises of eventual consistency.

The checker uses brute-force search: five operations have at most 120 permutations. Real traces have thousands of operations, and testing linearizability in general is NP-complete; tools like Jepsen (Chapter 9) rely on pruning and decomposition to finish in reasonable time. The lab also has only one register with reads and writes; queues, sets, and compare-and-swap each have their own sequential specification. For the same definition applied to lock-free queues and counters inside one machine, see [[why-concurrent-programs-break#ch6|Why Concurrent Programs Break, chapter 6]]. {.take}

## When a Partition Hits: What CAP Actually Says, and PACELC {#ch7}

::: strings
toc: CAP & PACELC
:::

When a network splits in two, a system has only one choice: either let the cut-off side refuse requests (keeping linearizability) or let both sides keep answering (keeping availability, giving up consistency). That is CAP. When the network is healthy, there is still a trade-off: wait for distant replicas to stay consistent, or reply locally for low latency. That is the other half, PACELC. {.law}

In 2000, Eric Brewer conjectured in a PODC keynote that a shared-data system can have at most two of Consistency (C), Availability (A), and Partition tolerance (P). In 2002, Seth Gilbert and Nancy Lynch formalized and proved it. It promptly became one of the most cited—and most misread—results in computing.

### What It Actually Says {#h.capexact .sub3}

In Gilbert and Lynch's proof, the three letters have narrow meanings:

- **C** is linearizability (previous chapter), not the "constraints satisfied" C of database transactions. {#cap1}
- **A** means every request sent to a **non-failing** node must eventually receive a (non-error) response—every single one, with no time bound. {#cap2}
- **P** means the network may drop arbitrarily many messages between nodes. {#cap3}

The theorem says: in a network that can partition, no system can satisfy both C and A. The proof is almost immediate: drop all messages between two nodes; one client writes on the left, another reads on the right; to satisfy A, the right node must answer; to satisfy C, it must return the value just written, which it cannot possibly have received.

So "pick two of three" is misleading. Partitions are not an optional feature you can decline: switches fail, fiber gets cut, and process pauses look just like partitions. The real choice only appears **when a partition happens**: **C or A**. When there is no partition, a system can be both consistent and available. Brewer's own 2012 retrospective noted that "two of three" oversimplified the story.

::: diagram dg-cap keys=dg.cap
cap: Fig. 7  The two choices during a partition. Left: the majority side keeps working while the minority side refuses writes (and reads needing fresh data)—choosing C. Right: both sides keep accepting writes and diverge, requiring a merge on heal—choosing A. Schematic.
aria: Diagram: two side-by-side panels, each splitting five nodes into two and three with a red dashed line; left panel puts an X on the minority side, right panel puts checkmarks on both sides with different values
cp: Choose C: minority refuses
ap: Choose A: both answer
minor: 2: no majority
major: 3 nodes: keeps committing
left: Left value
right: Right value
merge: Must merge on heal
:::

::: lab ch7-model
model.title: One Partition, Two Systems
model.how: The network splits for 1.2 seconds—S1 and S2 on the left, S3, S4, and S5 on the right—while a client on each side writes every 100 ms. "Choose C" is Chapter 5's Raft cluster; "Choose A" accepts writes on both sides and merges by last-writer-wins on a read-modify-write counter. Under "Choose A", drag the right side's clock skew.
btn.cp: Choose C: Raft
btn.ap: Choose A: Last-writer-wins
ctl.skew: Right-side clock skew
cv.aria: Two timelines for left and right clients; each write is a square—green if kept, grey if refused on the spot, red if accepted and later lost
cv.l: Left (S1 S2)
cv.r: Right (S3 S4 S5)
cv.t: Time (ms)
cv.kept: Kept
cv.ref: Refused
cv.lost: Accepted then lost
read.acc: Accepted on the spot
read.kept: Kept after heal
read.lost: Accepted then lost
read.crdt: With a CRDT counter
say.cp: Choose C: all {la} writes on the left are accepted by deposed leader S1, but it lacks a majority, commits none, and loses all of them on heal (clients only time out and never get "ok"). On the right, {rr} writes are refused while electing a new leader, then all {ra} commit. Zero acknowledged writes are lost.
say.ap: Choose A: all {tot} writes on both sides succeed immediately. Because the counter is read-modify-write (read n, write n + 1), both sides count from 0 to {lww}; on heal, last-writer-wins keeps one side's {lww} and silently drops the other side's {lost} increments. A per-side CRDT counter merges to {crdt}.
say.apwrong: Choose A, with the right side's clock {skew} ms slow: the right side actually wrote last, yet carries a smaller timestamp, so last-writer-wins keeps the left side's value. All {lost} writes on one side are still lost—just the wrong side.
:::

"Choose C" in the lab is Chapter 5's Raft cluster unchanged: S1 leads before the cut and lands on the two-node side. All {=ch7.aT} writes on the left reach S1, yet none commit; on the right, {=ch7.bR} writes are refused while a new leader is elected, and the remaining {=ch7.bA} all commit. Once healed, S1 sees a higher term, steps down, and its uncommitted entries are overwritten. **Not a single acknowledged write is lost**, at the cost of making the left side unwritable for 1.2 seconds.

Under "Choose A", both sides accept all {=ch7.tot} writes immediately. But when the operation is read-modify-write, merging breaks down: each side increments its own counter to {=ch7.lww}, last-writer-wins keeps only one, and {=ch7.lww} increments vanish with no error ever returned. Chapter 6's CRDT counter merges them to {=ch7.crdt}. Choosing A is not a bug—it just requires the application to know how to merge.

### PACELC: When There Is No Partition {#h.pacelc .sub3}

CAP only describes the moment the network breaks, yet most of the time the network is intact. Around 2010, Daniel Abadi at Yale pointed out there is an everyday trade-off too, and published **PACELC** in *IEEE Computer* in 2012: if there is a **P**artition, choose between **A**vailability and **C**onsistency; **E**lse (no partition), choose between **L**atency and **C**onsistency.

::: diagram dg-cost keys=dg.cost
cap: Fig. 8  The critical path of a Raft write. One round trip from client to leader; the leader flushes its log while replicating to followers; commit completes once a majority (including the leader) has flushed and replied. Commit latency equals the ⌊n/2⌋-th fastest follower's round trip plus disk flush. Schematic, not to scale.
aria: Sequence diagram from left to right: client, leader, near follower, far follower; arrows show request, replication, ack, and reply, with disk flush marks at leader and followers
c: Client
l: Leader
f1: Follower (near)
f2: Far peer
req: Request
rep: Replicate
ack: Ack
done: Commit, reply
disk: Flush
wait: Wait for majority, not slowest
:::

Take a geo-replicated Raft cluster: the leader sits in one city, one follower is in the same city (2 ms round trip), and three are in other cities (70, 90, and 150 ms round trips—toy integers chosen for the model). A majority of 5 is 3, so the leader waits for 2 followers: commit latency is the second-fastest round trip, {=ch7.geo} ms; if the local follower goes down, it becomes {=ch7.geo2} ms. If you want linearizability, every write pays that latency; if you want low latency, you have to reply locally and sync later. In Abadi's taxonomy, Raft and Paxos systems are mostly **PC/EC** (consistent during partitions and consistent normally), while Dynamo-style stores default to **PA/EL** (available during partitions, low latency normally). Many systems let each request choose—which is exactly what the R and W knobs in [[distributed-systems#step0|Distributed Systems]] are for.

The "Choose A" lab only looks at the last write on each side; real eventually consistent systems either keep conflicting versions for the application (Dynamo uses vector clocks, Chapter 8) or use CRDTs. In "Choose C", clients on the left never got an "ok" and can retry, though retries will keep failing until the partition heals. Note also that CAP's "availability" requires every request to be answered, which is stricter than operational "high availability". {.take}

## No Shared "Now": Clocks, Logical Clocks, and Leases {#ch8}

::: strings
toc: Clocks & Leases
:::

Every machine's clock runs at a slightly different speed, so timestamps from different machines cannot reliably order events. The only thing you can compare reliably is causality: sending always precedes receiving. Logical clocks track causality alone; anything built on physical time (leases, last-writer-wins) must state how much clock drift and process pause it assumes. {.law}

### Physical Clocks Cannot Be Trusted {#h.phys .sub3}

A computer's clock is a quartz crystal whose frequency drifts with temperature and age—easily several seconds a day. Protocols like NTP sync against time servers, yet syncing itself crosses the network, leaving millisecond-level uncertainty inside a datacenter and more over the public internet. Worse are **jumps**: if a clock drifts too far, NTP may step it backward, and different systems handle leap seconds differently. So "smaller timestamp happened first" is false across machines. In Chapter 7's last-writer-wins lab, slowing the right clock by 60 ms made a genuinely later write lose to an earlier one.

### Logical Clocks: Tracking Causality Only {#h.lamport .sub3}

In 1978, Lamport pointed out in *Communications of the ACM* that we do not need to know "what time it is"—only which event **could have influenced** which. He defined the **happens-before** relation: on the same machine, earlier events happen before later ones; sending a message happens before receiving it; plus transitivity. Two events with neither happening before the other are **concurrent**.

A **Lamport clock** is the simplest way to capture this: each machine keeps a counter, increments it on every local event, attaches it to every outgoing message, and on receiving a message sets its counter to `max(local, message) + 1`. Then if a happens before b, a's timestamp is strictly less than b's.

::: diagram dg-lamport keys=dg.lamport
cap: Fig. 9  Lamport clocks across three processes, with each event's timestamp shown. P1's message jumps P2's counter to 2; P2's message jumps P3 from 1 to 5. P1's last event has timestamp 2 and P3's first has 1, yet they are causally unrelated: larger timestamp does not mean later. Numbers computed by the page's model.
aria: Diagram: three horizontal timelines P1, P2, P3 with dots labeled with Lamport timestamps and diagonal message arrows from P1 to P2 and from P2 to P3
p1: P1
p2: P2
p3: P3
conc: Concurrent: 2 vs 1 implies no order
:::

The numbers in the diagram come from the page's own model on this run: when P3 receives P2's message, its counter jumps from {=ch8.l3a} to {=ch8.l3b}. The converse, however, fails: P1's last event has timestamp {=ch8.l1} and P3's first has 1, yet neither caused the other—they are concurrent. To tell from timestamps whether two events are concurrent, you need **vector clocks** (independently proposed by Fidge and Mattern in 1988): each machine keeps a whole vector of counters, one per machine, merging by taking element-wise maxima. Comparing two vectors: if one is ≤ the other in every slot, it happened before; if each is larger in some slot, they are concurrent. Dynamo-style stores use vector clocks to flag conflicting versions for the application—and it is no coincidence they look just like the per-replica CRDT counter. Raft's term number is also a logical clock: a returning old leader does not need a wall clock to know it is stale; a higher term tells it immediately.

### Leases: Turning "I Still Lead" Into a Bounded Promise {#h.lease .sub3}

Chapter 6 noted that a leader answering reads directly can serve stale data if it has been isolated and replaced without knowing it. The safe fix is to run reads through the log, or send a heartbeat round before answering to confirm a majority still recognizes you (called ReadIndex in Ongaro's dissertation). Both cost a round trip. A **lease** avoids that round trip—introduced for cache coherence by Gray and Cheriton in 1989: each time a majority acknowledges a heartbeat, the leader holds a lease of duration L during which followers promise not to vote for anyone else. While the lease holds, the leader can answer reads locally because no new leader can exist.

That stakes safety on time. The leader counts L on its own clock; followers count election timeout E on theirs. If the leader's clock runs slow, it thinks the lease is still valid after real time has expired; if followers' clocks run fast, they start elections early. Even more common is a **process pause**: the leader checks "lease still valid", then freezes for 50 ms in garbage collection or VM migration, wakes up, and sends its reply—by which time a new leader may already have been elected and written a new value.

::: lab ch8-model
model.title: Is This Lease Safe?
model.how: At real time 0 the old leader sends a heartbeat acknowledged by a majority, starting a lease measured on its own clock; followers receive it 10 ms later and wait 150 ms (election timeout) on their own clocks before starting an election, which takes one round trip. Drag lease length, max clock drift, and post-check pause to see if the old leader's latest reply can overlap the earliest new leader.
ctl.l: Lease length (leader's clock)
ctl.rho: Max clock drift
ctl.pause: Pause after lease check
cv.aria: Two timelines: top is the old leader with a gold lease bar and grey pause bar; bottom is followers with a cyan election timeout bar and vote round trip, plus a vertical line for earliest new leader; overlap is highlighted in red
cv.old: Old leader
cv.new: New leader
cv.lease: Lease
cv.pause: Pause
cv.timeout: Election timeout
cv.vote: RequestVote
cv.over: Two leaders answering
cv.t: Real time (ms)
read.end: Lease ends in real time at
read.ans: Old leader replies at latest
read.new: Earliest new leader at
read.gap: Overlap
say.safe: Safe: the old leader replies by {ans} at latest, while a new leader cannot appear before {nw}, leaving a {gap} margin.
say.stale: Stale reads possible: the old leader can still reply at {ans}, while a new leader may already exist by {nw}—an overlap of {gap} during which writes by the new leader are invisible to the old one.
:::

At the defaults—150 ms lease, 1% max clock drift, no pause—the lease ends at {=ch8.end} ms in real time and a new leader cannot appear before {=ch8.nw} ms, which is safe. Add a 50 ms pause and the old leader can still reply at {=ch8.ans} ms, overlapping the new leader by {=ch8.gap} ms and potentially returning stale data. With 1% drift and zero pause, the longest safe lease is about {=ch8.safe} ms. Clock drift itself is a small effect; the real killer is unbounded pauses.

Writes have a safeguard: **fencing tokens**. Every time a new leader is elected (or a lock is granted), issue a monotonically increasing number—Raft's term number is ready-made—and have storage remember the highest token seen and reject writes with smaller tokens. Then an old leader waking from a pause cannot corrupt storage even if it tries. Reads have no such safeguard, which is why many systems default to ReadIndex and enable lease reads only when the operator explicitly accepts the clock assumptions.

Google's Spanner (2012 OSDI) pushes this idea to the limit. Its TrueTime API returns not a point timestamp, but an interval guaranteed to contain real time, kept to a few milliseconds by GPS receivers and atomic clocks in datacenters. When committing a transaction, Spanner intentionally waits until the lower bound of TrueTime passes the commit timestamp before replying (**commit wait**), trading a few milliseconds of latency for a global commit order that respects real time. It turns clock uncertainty into a **measured, bounded** quantity.

The model assumes a fixed 10 ms one-way delay, a single round trip for election, and leases starting when the heartbeat is sent. Both "max clock drift" and "max pause" are operational assumptions; any VM pause or clock step that exceeds them breaks lease safety. {.take}

## Costs and Boundaries: What a Commit Costs, and Where Things Break {#ch9}

::: strings
toc: Costs & Boundaries
:::

Consensus is paid for in round trips and disk flushes: every commit waits for a majority to reply and persist. That is why consensus is best reserved for small, critical state—metadata, configuration, and locks. The protocols themselves are proven sound; failures usually come from assumptions and implementation outside the protocol. {.law}

### The Bill for One Commit {#h.bill .sub3}

Following Chapter 5, the steady-state critical path of one command is: one round trip from client to leader, plus **the ⌊n/2⌋-th fastest follower's round trip + one disk flush** (the leader's own flush runs in parallel with sending). Inside one datacenter, round trips are fractions of a millisecond and synchronous disk flushes (<code>fsync</code>) dominate: enterprise SSDs with power-loss protection finish in fractions of a millisecond, while consumer SSDs or cloud network disks can take several milliseconds (see [[storage-over-a-network#ch5|Storage Over a Network, ch. 5]]). Across cities, network round-trip time ({=ch7.geo} ms in Chapter 7's model) dwarfs everything else.

Real implementations therefore **batch** (replicating and flushing many commands together) and **pipeline** (sending the next batch before the previous one is acknowledged). Even then, a single consensus group's throughput is capped by one leader machine, so large-scale systems shard data into many partitions, each with its own consensus group—the same idea as [[how-redis-answers-in-microseconds#ch9|Redis Cluster's hash slots]], just with consensus inside each shard. Replica count is part of the bill too: five replicas survive one more crash than three, at two-thirds more storage. Cold data can save space with erasure coding (see [[storage-over-a-network#ch9|Storage Over a Network, ch. 9]]), whereas consensus groups stick to full replication because every write needs a quick majority.

### Consensus Is Not Transactions, Nor Cheat-Proofing {#h.notx .sub3}

**Cross-shard transactions** need atomic commit: either every shard commits or none does. Classic two-phase commit (2PC) blocks if the coordinator crashes, so systems commonly make both the coordinator and each participant a consensus group. Two-phase commit belongs to the essay on database transactions; here the distinction is simple: **consensus makes one group agree on one thing; atomic commit makes multiple things succeed or fail together, often layered on top of consensus.**

**Lying machines** are a different problem. If even one machine sends conflicting messages to different peers (say a candidate lying about its log), Raft's safety breaks. Tolerating that requires Byzantine fault tolerance: the threshold rises past two-thirds, with much heavier communication. Blockchains do that when participants are mutually untrusted and open—see [[how-a-blockchain-agrees#ch5|Proof of Stake and Byzantine Fault Tolerance]] and [[how-a-blockchain-agrees#ch4|Nakamoto's Catch-Up Probability]].

### How Real Systems Use It {#h.real .sub3}

Several well-documented systems: Google's Chubby lock service (2006 paper) runs on Paxos and anchors leader election for many internal services; Apache ZooKeeper (2010 paper) uses a similar protocol, Zab, and long served as coordination for Hadoop and Kafka; etcd and Consul use Raft, with Kubernetes storing all cluster state in etcd; Kafka from 4.0 onward replaced ZooKeeper with its own Raft-based metadata log; and databases like Spanner, CockroachDB, and TiKV shard data into many ranges, each running its own Paxos or Raft group. Specific implementations belong to the software teardown articles on Kafka, Kubernetes, and etcd.

### Where Things Have Gone Wrong {#h.bugs .sub3}

Since 2013, Kyle Kingsbury has used a tool called Jepsen to inject faults into databases and coordination services claiming "strong consistency"—cutting networks, pausing processes, skewing clocks, recording every operation's start and end, and checking linearizability with an engine like Chapter 6's. His public reports repeatedly found the same classes of bugs: acknowledged writes lost during partitions, stale reads served by deposed leaders, and documented guarantees differing from default settings. Most bugs lived outside the core protocol: `fsync` disabled by default, lease reads enabled for speed, membership-change edge cases, and duplicate execution on retries.

A 2014 OSDI study by Yuan et al. of real failures in open-source distributed systems likewise found that a large share of catastrophic bugs came from error-handling code—branches that never run in normal operation and only execute during faults. In Chapter 5, the broken commit rule slipping past 40 random chaos runs makes the same point.

Numbers in this chapter are orders of magnitude, not benchmarks. Jepsen findings apply to the versions tested at the time; since this essay did not reopen individual reports, it does not name specific products for specific bugs. {.take}

## Where the Frontier Is (December 2026) {#ch10}

::: strings
toc: The Frontier
:::

The core principles of consensus were largely settled between 1978 and 2014: logical clocks, FLP, Paxos, and Raft. Subsequent work has focused on three directions: waiting for fewer machines (leaderless and flexible quorums), using better clocks to skip round trips, and using mathematical proofs and systematic fault injection to make implementations match the paper. Each item below carries its year, recalled from model knowledge without reopening papers. {.law}

### Well Established {#h.est .sub3}

- Using Paxos or Raft for metadata and configuration is standard across large systems: Chubby, ZooKeeper, etcd, Consul, and Kafka's metadata log from Chapter 9 all follow this pattern. Since the 2014 Raft paper, most new systems have chosen Raft. {#e1}
- Sharding data into many ranges with a consensus group per shard is the standard architecture for distributed SQL databases: Spanner (2012 paper), CockroachDB, and TiDB/TiKV all work this way. {#e2}
- Linearizability checking under fault injection has become routine database testing, driven by Jepsen reports since 2013. {#e3}

### Built or Demonstrated {#h.demo .sub3}

- **Leaderless consensus.** EPaxos (Moraru et al., SOSP 2013) lets any replica commit commands directly, adding an ordering round only when commands conflict, so geo-distributed clients can talk to the nearest node. {#d1}
- **Flexible quorums.** Flexible Paxos (Howard, Malkhi, Spiegelman, 2016) proved that only election quorums and replication quorums need to intersect (Chapter 3), letting steady-state replication wait for fewer nodes by shifting the cost to rarer leader changes. {#d2}
- **Hybrid Logical Clocks.** HLC (Kulkarni et al., 2014) combines physical time with a Lamport counter in one timestamp, staying close to wall time while preserving causal order; databases without atomic clocks such as CockroachDB use it to approximate Spanner. {#d3}
- **Verified implementations.** In 2015–2016, UW's Verdi proved a Raft implementation's safety in Coq, and Microsoft Research's IronFleet (SOSP 2015) proved a Paxos-style replicated library; Amazon engineers reported in *CACM* (2015) how TLA+ caught subtle protocol bugs at design time. {#d4}

### Claims and Open Questions {#h.claim .sub3}

- Vendors often claim "both strongly consistent and highly available" or even "satisfies CAP." By Chapter 7's definitions that is impossible during a partition; such claims either mean a narrower "available" (majority side only) or assume partitions rarely happen. {#c1}
- Some researchers argue most applications need only causal consistency plus a small set of ordered operations, staying available during partitions. Collaborative editing does this today; for general business logic it remains debated, because it is hard to tell which operations commute. {#c2}
- Byzantine fault tolerance remains rare inside datacenters: machines share one operator, so defending against lies is seen as not worth the cost—though others argue software bugs and silent hardware corruption make crash-only assumptions increasingly fragile. {#c3}

## A Checklist for Next Time {#ch11}

::: strings
toc: Checklist
:::

Whenever a system, product doc, or interview mentions "strong consistency", "high availability", or "distributed locks", these eight questions quickly reveal what it actually promises. {.law}

1. **What faults does it tolerate?** Crash faults only (Paxos, Raft, most databases), or lying/Byzantine nodes too? Crash-only systems can fail silently on disk corruption or bizarre bugs. {#q1}
2. **How many nodes, and what is the quorum?** 3 survives 1, 5 survives 2; even counts add no fault tolerance. If the quorum is below a majority, ask how split brain is prevented. {#q2}
3. **Which "consistency" is it?** Linearizable, sequential, causal, or eventual? Do reads go through consensus, or can a deposed leader answer directly? Is the default configuration the strong one? {#q3}
4. **Which side stops during a partition?** Does the minority side refuse requests, or accept them and merge later? If it merges, by what rule—last-writer-wins silently drops updates (Chapter 7), and CRDTs fit only commuting operations. {#q4}
5. **Where does it depend on time?** Leases, lock expirations, last-writer-wins timestamps, and TTLs all rely on clocks. Who guarantees the bounds on clock drift and process pauses? Are writes protected by fencing tokens? {#q5}
6. **How many round trips and disk flushes per commit?** Across regions, where are the nearest majority replicas? Is `fsync` truly synchronous, or turned off for benchmark numbers? {#q6}
7. **What does "ok" mean?** When a client receives success, how many disks hold the data? Can a retry after a timeout execute the command twice? {#q7}
8. **How has it been tested?** Has it been checked for linearizability under partitions, process pauses, and clock jumps? Does it have a formal spec or independent audit? {#q8}

A system that can answer all eight clearly usually earns its "strong consistency" label; wherever the answers get vague is usually where it will break in its first real outage.

::: footer
**Sources (listed from model knowledge without reopening papers; full list in <code>BRIEF.md</code>).** Lamport, CACM 1978 (logical clocks) and 1979 (sequential consistency); Gray 1978 (Two Generals); Ben-Or, PODC 1983; Fischer, Lynch, Paterson, J. ACM 1985 (FLP); Dwork, Lynch, Stockmeyer, J. ACM 1988; Oki, Liskov, PODC 1988; Gray, Cheriton, SOSP 1989 (leases); Schneider, ACM Computing Surveys 1990; Herlihy, Wing, TOPLAS 1990; Chandra, Toueg, J. ACM 1996; Lamport, TOCS 1998 and Paxos Made Simple 2001; Brewer, PODC 2000 and IEEE Computer 2012; Gilbert, Lynch, SIGACT News 2002; Burrows, OSDI 2006 (Chubby); Chandra et al., PODC 2007 (Paxos Made Live); DeCandia et al., SOSP 2007 (Dynamo); Hunt et al., USENIX ATC 2010 (ZooKeeper); Shapiro et al. 2011 (CRDTs); Abadi, IEEE Computer 2012 (PACELC); Corbett et al., OSDI 2012 (Spanner); Moraru et al., SOSP 2013 (EPaxos); Ongaro, Ousterhout, USENIX ATC 2014 (Raft) and Ongaro PhD thesis 2014; Kulkarni et al. 2014 (HLC); Yuan et al., OSDI 2014; Hawblitzel et al., SOSP 2015 (IronFleet); Wilcox et al., PLDI 2015 (Verdi); Newcombe et al., CACM 2015; Howard, Malkhi, Spiegelman 2016 (Flexible Paxos); Jepsen reports (2013 onward).

**Models.** Ch. 3: independent crashes, exact binomial sum. Ch. 4: formula 1 − (1 − d/R)^m plus repeated elections on Ch. 5's simulator. Ch. 5: integer-millisecond Raft simulator following Figure 2 of the Raft paper—50 ms heartbeats, 150–300 ms election timeouts, 8–20 ms one-way delay (per-message random, so reordering occurs), optional packet loss; Figure 8 triggers elections by script. Ch. 6: single register, exhaustive search over orderings. Ch. 7: the same Raft simulator against a last-writer-wins store. Ch. 8: Lamport's two clock rules; lease overlap from real-time comparison. Drafted in Chinese by Claude and completed/translated by Antigravity (Gemini 4 Hydrogen).
:::
