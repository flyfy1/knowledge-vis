---
lang: en
title: How a Blockchain Agrees · A Hands-on Essay
desc: How can a crowd of machines that do not trust each other, and that may join or leave at any moment, agree on who paid first? This essay starts from the hash chain: why changing one page of the ledger means redoing every page after it, how a Merkle proof shows in a few hundred bytes that a transaction is in a block, what proof-of-work miners actually compute and how the difficulty adjusts itself, why merchants wait for confirmations (Nakamoto's catch-up probability is gambler's ruin), why proof of stake and Byzantine fault tolerance need two thirds, why miners follow the rules and when they don't, and why programs on the ledger turn ordering into power. Eight hands-on models, ending with measured throughput, finality times and energy use. Mechanisms only, not investment advice.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.x: {v}×
u.s: {v} s
u.min: {v} min
u.h: {v} h
u.day: {v} days
u.tries: {v} tries
u.hashes: {v} hashes
u.bytes: {v} bytes
u.blocks: {v} blocks
u.br: {v} block rewards
u.n: {v}
u.yes: can
u.no: cannot
u.ok: matches
u.bad: does not match
u.never: never enough
u.rev: reverted
ui.blk: Block {v}
:::

# How a Blockchain Agrees {#hero}

::: strings
kicker: Computing · Systems · A hands-on essay
:::

A crowd of machines that do not trust one another and can join or leave at any time,<br>how do they agree on who paid first? {.sub}

A bank's books balance because there is only one ledger, and the bank keeps it. When you pay someone, the bank subtracts from your account and adds to theirs, and the bank decides which payment came first. Now remove the bank: copy the ledger into tens of thousands of copies on computers around the world that do not know one another, let anyone join or leave at any time, and assume some of them will lie. **This essay asks just one question: how can such a crowd of machines agree on the same ledger, in the same order?** Chapters 1–2 cover the ledger itself: how to make an altered ledger visible at a glance, and how to prove with a few hundred bytes that a transaction is recorded in it. Chapters 3–4 cover Bitcoin's answer: voting with computing power, and why merchants wait for several more blocks. Chapter 5 covers the other road: voting with staked money, and why two thirds is required. Chapter 6 covers incentives: why participants follow the rules, and when they do not. Chapter 7 covers programs on the ledger. Chapter 8 is the frontier: measured throughput, finality times and energy use. {.lead}

This essay was written by AI. Every model is a shrunken toy: a chain of five blocks, a tree of eight transactions, a vote among a few validators. The inputs are integers chosen for the models, not data from any real chain, and the numbers are computed by the code on the page. **This essay explains mechanisms only. It is not investment advice, and it does not judge whether any coin or token is worth holding or what it is worth.** The money side (whether bitcoin counts as money, how a stablecoin keeps its one-dollar peg, central bank digital currencies) is covered by [[what-makes-a-stablecoin-stable]]; here it appears only as links where needed. {.note}

## Writing Each Page's Fingerprint Into the Next {#ch1}

::: strings
toc: Hash chain
:::

Every page of the ledger carries the fingerprint of the page before it. Change any page and its own fingerprint changes, so the next page's recorded fingerprint no longer matches; to make it fit again, you must redo every page after it. So remembering the fingerprint of the last page is enough to check the whole ledger. {.law}

An old paper ledger has page numbers and a binding seal; tear out a page or swap one, and the auditor notices. A file on a computer, however, can change without a trace. To make an electronic ledger "impossible to change", the trick is not to lock it but to make any change instantly detectable. This is called **tamper-evidence**.

The tool is the **cryptographic hash function**. It squeezes an input of any length into a fixed-length "fingerprint". SHA-256, the one bitcoin uses, outputs {=ch1.bits} bits, written as 64 hexadecimal digits. An ordinary hash only has to spread things evenly across buckets (see [[hashing#step0|Hashing · Squeezing Any Input Into a Fixed Fingerprint]]); a cryptographic hash has three further requirements: you cannot work backwards from the fingerprint to the input; you cannot find two inputs with the same fingerprint; and changing one letter of the input makes the fingerprint completely different. Change "A→B 5" to "A→B 6", and the two SHA-256 fingerprints computed by the page below differ in {=ch1.flip} bits, close to exactly half. Finding two inputs with the same fingerprint by a "birthday" collision search takes about 2¹²⁸ tries, which is the usual meaning of 128-bit security (see [[a-secret-in-public#ch7|Agreeing on a Secret in Plain Sight, Chapter 7]]).

::: diagram dg-block keys=dg.block
cap: Figure 1. Blocks and the chain. Each block's header records the hash of the previous block, the Merkle root of this block's transactions (Chapter 2), a timestamp, a difficulty target and a nonce; the header's hash is in turn written into the next block. Change one transaction in any block and the chain stops matching from there on. Schematic, not to scale.
aria: Schematic: two blocks stacked one above the other; each header holds the previous block's hash, a Merkle root, a timestamp, a difficulty target and a nonce; an arrow runs from the upper block's hash to the "previous-block hash" field of the lower one
prev: previous-block hash
root: Merkle root
time: timestamp
target: difficulty target
nonce: nonce
txs: transactions
hash: this block's hash
:::

A **block** is one page of the ledger: a set of transactions plus a small header. The most important field in the header is the "previous-block hash". So blocks link into a **hash chain**: the fingerprint of block 5 depends on the fingerprint of block 4, which depends on block 3, and so on back to the first block. Holding the hash of the latest block, 32 bytes, is enough to check the entire history before it.

Blockchains did not invent this. Git stores every file under its hash (see [[how-git-stores-history#ch2|How Git Stores All History, Chapter 2]]), and each commit records its parent's hash ([[how-git-stores-history#ch4|that essay's Chapter 4]]), so changing an old commit changes the hash of every commit after it. When a computer boots, the TPM "extends" the hash of each boot stage into a register: the new value is the old value and the new hash concatenated and hashed again, another hash chain that only grows forward (see [[how-a-computer-boots#ch10|How a Computer Boots, Chapter 10]]). Secure boot is a chain of signatures, each stage checking the next ([[how-a-computer-boots#ch8|that essay's Chapter 8]]).

::: lab ch1-model
model.title: A chain of five blocks: how much must be redone after one edit
model.how: Change a transaction in any block and watch it and the next block turn red. Then press "re-mine from the change" to see how many tries it takes to rebuild every block after it. Difficulty means "how many leading zeros the hash must have", and can be switched.
blk.aria: Transactions in block {i}
blk.nonce: nonce
blk.prev: recorded previous-block hash
blk.hash: this block's hash
btn.k2: Difficulty: 2 zeros
btn.k3: Difficulty: 3 zeros
btn.k4: Difficulty: 4 zeros
btn.mine: Re-mine from the change
btn.reset: Restore original
read.bad: Blocks that do not match
read.tries: Tries in the last re-mine
read.all: Tries the whole chain took originally
say.ok: All five blocks check out: each block's hash starts with {k} zeros, and the previous-block hash each block records matches the real hash of the block before it.
say.bad: Block {i} was changed: its hash no longer starts with {k} zeros, and the "previous-block hash" recorded by block {j} no longer matches. To make anyone accept this chain, block {i} and every block after it must be mined again.
say.last: The last block was changed: its hash no longer starts with {k} zeros. No block follows it, so only this block needs re-mining.
say.mined: Re-mined: from block {i} to the last block, {n} nonces were tried in total. The earlier the change, the more blocks must be re-mined.
:::

The default difficulty requires the hash to start with 3 hexadecimal zeros. Each nonce tried has roughly a 1/{=ch1.exp} chance of succeeding, so mining one block takes {=ch1.exp} tries on average. This five-block chain took {=ch1.tries} tries in total when it was built. Change "B→C 2" to "B→C 20" in block 2: block 2's hash no longer starts with 000, and block 3's recorded previous-block hash no longer matches. Re-mining blocks 2 through 5 took {=ch1.re} tries on this page; with difficulty set to 4 zeros, the same edit takes {=ch1.re4} tries.

Note that a hash chain only makes a change **visible**; it does not make the change **impossible**. Someone who alters the ledger can simply recompute every later block, and the "mining" of Chapter 3 exists to make that recomputation expensive. The hash chain also cannot answer another question: a page says "A pays B 5", so what proves A wrote it? That is the job of **digital signatures**. Each account is in effect a public key; A signs the transaction with a private key, and anyone can verify it with the public key (the principle is in [[a-secret-in-public#ch4|Agreeing on a Secret in Plain Sight, Chapter 4]]). Bitcoin and Ethereum sign with the elliptic curve secp256k1, whose keys are much shorter (see [[a-secret-in-public#ch5|that essay's Chapter 5]]). Website certificates are vouched for by a chain of signatures from higher authorities (see [[a-secret-in-public#ch6|that essay's Chapter 6]]); a blockchain has no higher authority. A signature only proves "A wrote this"; it cannot prove that A did not also write a second slip paying the same money to C. Both slips can carry valid signatures, so **which came first** is the thing everyone must agree on.

The model's hash is real SHA-256, but its header is just a string "index|previous hash|transactions|nonce". Bitcoin's header is an 80-byte binary format, hashed twice with SHA-256. Difficulty here is written as "leading zeros"; real difficulty is a 256-bit target value that can be adjusted continuously (Chapter 3). {.take}

## Proving a Transaction Is in the Ledger With One Path {#ch2}

::: strings
toc: Merkle proofs
:::

Pair up the transactions in a block, hash each pair, and repeat layer by layer until one root remains; only that root goes into the block header. To prove that a transaction is in the block, you supply only the sibling hashes along the path from it to the root. Their number is the base-2 logarithm of the number of transactions: a thousand transactions need 10, and a million need only 20. {.law}

A phone wallet does not download the whole chain. It wants to know one thing: "Did the payment someone made to me really go into a particular block?" If the header recorded only one hash of all the transactions concatenated, the wallet would have to download a whole block of thousands of transactions and hash them itself.

::: diagram dg-merkle keys=dg.merkle
cap: Figure 2. A Merkle tree of eight transactions. To prove tx5 is in the block, you supply three sibling hashes (gold): the hash of tx4, the hash of tx6 and tx7 together, and the hash of the four transactions on the left. The verifier starts from tx5, hashes it with each sibling layer by layer, and the final value must match the root in the header. Schematic.
aria: Schematic: eight leaves, tx0 to tx7, are merged pairwise into four, then two, then one root; the path from tx5 to the root is drawn in cyan, and the three sibling nodes that must be supplied are marked in gold
root: Merkle root (written into the header)
leaf: transaction hash
path: path to verify
sib: sibling hash to supply
:::

A **Merkle tree** (Ralph Merkle, 1979) takes a different approach: hash each transaction, pair the hashes and hash them together, layer by layer, until one Merkle root is left, which goes into the header. To prove tx5 is in the block, you give the "sibling" at each layer along its path to the root. The verifier starts from tx5, combines it with the sibling and hashes, moves up one layer, and repeats. If the value reached at the top equals the root in the header, tx5 is definitely in there; to forge it, you would need to find a hash collision. This chain of sibling hashes is called a **Merkle proof**.

Git's tree objects are also Merkle trees: a directory's hash is determined by the hashes of the files and subdirectories under it, so unchanged subdirectories can be shared between two versions (see [[how-git-stores-history#ch3|How Git Stores All History, Chapter 3]]). Blockchains use the same structure for something else: letting someone who holds only the header check a transaction.

::: lab ch2-model
model.title: Pick a transaction and see how long its proof is
model.how: Drag the slider to pick a transaction. Cyan marks its path to the root; gold marks the sibling hashes the proof must supply. Switch the number of transactions, then press "tamper with this transaction" to see where verification fails.
ctl.i: Transaction to prove
btn.n8: 8 transactions
btn.n13: 13 transactions (odd)
btn.n16: 16 transactions
btn.tamper: Tamper with this transaction
cv.aria: A Merkle tree: the leaves are transactions, a cyan path runs from the selected transaction to the root, and gold marks the sibling hashes the proof needs
cv.dup: copy
read.len: Proof length
read.bytes: Proof size
read.ok: Root computed vs. root in the header
read.root: Root in the header (first 8 digits)
say.ok: Transaction {tx}'s proof has {n} sibling hashes, {b} in total. Hashing up from it {n} times gives a root that matches the one in the header.
say.bad: The transaction was changed by one character: hashing up from it produces a root of {got}…, which does not match the {root}… in the header, so verification fails. To fool a verifier, the forger would also have to change the root in the header, and that changes this block's hash (Chapter 1).
:::

A proof for eight transactions is {=ch2.n8} hashes. A Bitcoin block typically holds several thousand transactions: at about four thousand, a proof is {=ch2.p4k} hashes, each 32 bytes, {=ch2.b4k} bytes in all; even a block with a million transactions needs only {=ch2.p1m} hashes, {=ch2.b1m} bytes. When the number of transactions is odd, the last hash is paired with itself (choose "13 transactions" to see this).

This is the **simplified payment verification** (SPV) that Nakamoto describes in Section 8 of his paper. A light wallet downloads only the headers, {=ch2.hdr} bytes each. At one block per 10 minutes, that is {=ch2.yr} blocks a year, and about {=ch2.mb} MB of headers in total, which fits on a phone. It can then ask any full node for a Merkle proof to check its own transaction. It has to trust only one thing: that the chain of headers is the one everyone agrees on. That is the subject of the next two chapters.

The model uses one SHA-256 pass; Bitcoin uses two, and it concatenates 32-byte binary hashes, not hexadecimal text. "Copy the last hash when the count is odd" is Bitcoin's approach, and it once led to a real flaw (CVE-2012-2459: two different transaction lists could produce the same root), patched with an extra check. Ethereum uses a different structure (a Merkle Patricia trie) that can prove "this account's balance right now", not just "this transaction exists". {.take}

## Voting With Electricity: Proof of Work and Difficulty {#ch3}

::: strings
toc: Proof of work
:::

Who writes the next page cannot be decided by headcount, because people online can be forged without limit. Bitcoin votes with computing power instead: whoever first finds a nonce that makes the block header's hash small enough writes the next page. Difficulty adjustment happens automatically every 2016 blocks, keeping the average gap between blocks near 10 minutes. {.law}

In a network anyone can join, "majority rules" has a hole: one person can open ten thousand accounts and pose as ten thousand people. This is a **Sybil attack**. Nakamoto's remedy is to make a vote cost something that cannot be faked: computation.

The rule of **proof of work** is that the block header's SHA-256 value, read as a 256-bit number, must be below a **target**. A hash cannot be inverted, so you can only try nonce after nonce, and each try has the same tiny chance of success, regardless of how many came before. That is "mining": no mathematical puzzle is being solved, only a huge lottery is being drawn. The toy difficulty of Chapter 1, "3 leading zeros", takes {=ch1.exp} tries on average; Bitcoin's difficulty today implies that the network as a whole tries about 10²¹ hashes per second (Chapter 8). Once a solution is found, anyone can verify it with a single hash.

::: diagram dg-fork keys=dg.fork
cap: Figure 3. A fork. Two miners found block 101 almost at the same time, and the network briefly splits in two. Whichever side extends its chain with block 102 first accumulates more work; every node switches to it, and the other block 101 becomes an orphan, its transactions returned to the queue of unconfirmed ones. Schematic.
aria: Schematic: after block 100, two competing block 101s appear; the upper branch goes on to blocks 102 and 103, while the lower branch has only its block 101, marked as an orphan
win: chain with more accumulated work
orph: orphan block (abandoned)
gap: two blocks found almost simultaneously
:::

Because every try is independent, blocks arrive as a **Poisson process** (see [[poisson-process#step2|The Poisson Process · The Pattern in Random Arrivals]]): the gaps follow an exponential distribution with a mean of 10 minutes, but their lengths are very uneven. The chance that the next block appears within 10 minutes is only {=ch3.w10}%, and within 1 minute {=ch3.w1}%. The chance of no block for a full hour is e⁻⁶, about {=ch3.h60}%, and in a year of {=ch3.yr} blocks you would meet about {=ch3.n60} such gaps.

Sometimes two miners find a block almost simultaneously, and the network briefly **forks**. The rule is that every node follows the heaviest chain, the one with the most accumulated work (usually the longest chain). Whichever side gets the next block wins, and the other side's blocks are abandoned. It takes seconds for a block to reach the whole network, and during that time the chance that someone else finds a block is roughly the propagation time divided by the block interval: with a 10-second propagation and a 10-minute interval, about {=ch3.f600}%. Cut the interval to 1 minute and it becomes {=ch3.f60}%; cut it to 12 seconds, and it reaches {=ch3.f12}%, so most of the computing power is wasted on blocks that will be abandoned. That is why the block interval cannot be shortened freely: the shorter it is, the more computing power is wasted on forks, and the race to catch up (Chapter 4) is more easily decided by network delay.

::: lab ch3-model
model.title: Computing power suddenly doubles: how fast do blocks come?
model.how: Drag "computing power as a multiple of the original" and watch each point (one block's interval) and each period's average change. Every 2016 blocks, the difficulty is readjusted according to how long that period actually took, by at most 4× in either direction. Switch the target interval and drag the propagation delay to see the fork rate.
ctl.j: Computing power as a multiple of the original
ctl.d: Time for a block to reach the whole network
btn.t600: Target: 10 minutes
btn.t60: Target: 1 minute
btn.t12: Target: 12 seconds
btn.run: Rerun with new random numbers
cv.aria: The horizontal axis is block number, split into six periods of 2016 blocks each; dots are sampled block intervals, the thick line is each period's average interval, and the dashed line is the target interval
cv.x: Block number (2016 blocks per period)
cv.y: Block interval
cv.tgt: Target
read.m1: Average interval, period 1
read.days: Time taken by the first 2016 blocks
read.m3: Average interval, period 3
read.fork: Fork rate
say.up: Computing power is now {j}×, but difficulty has not caught up: in period 1 a block comes every {m1} on average, and 2016 blocks took only {d}. At the end of the period, difficulty is adjusted to the actual time taken. {note}
say.down: Computing power has fallen to {j}×: in period 1 a block comes every {m1} on average, and 2016 blocks dragged on for {d}. At the end of the period, difficulty is lowered to the actual time taken. {note}
say.same: Computing power is unchanged: every period's average interval stays near the target and only wobbles randomly; difficulty is nudged slightly each period.
note.one: It was back near the target by period 2.
note.clamp: But it can change by at most 4× at once, which is not enough, so it did not return to the target until period 3.
:::

The default is computing power doubling: difficulty has not changed yet, so in period 1 a block comes every {=ch3.m1} minutes on average, and 2016 blocks (which should take two weeks) took only {=ch3.d1} days. At the period's end, difficulty doubles, and from period 2 the interval returns to about 10 minutes. Push it to 8×: period 1 averages only {=ch3.x8a} seconds, but difficulty can rise at most 4× at once, so period 2 is still about {=ch3.x8b} seconds, and only period 3 returns to the target. In Bitcoin's source code, the period is two weeks (2016 blocks × 10 minutes), and the limits are exactly 4×. Nakamoto's paper, in Section 4, describes difficulty as set by a moving average aimed at a steady number of blocks per hour, and raised when blocks come too fast.

The reward (newly issued coins plus fees) is what makes miners spend electricity; Chapter 6 returns to it. For now, keep two things in mind. First, proof of work ties voting power to resources actually spent, so votes cannot be faked. Second, the accumulated work on a chain is the cost of rewriting it.

The model assumes computing power is constant within each period and block intervals follow an exponential distribution exactly. Real computing power keeps changing, and timestamps in the header allow some error. Bitcoin's adjustment also has an "off-by-one" quirk: it measures time using 2015 intervals across 2016 blocks, which this model does not simulate. The fork-rate formula is only a first-order approximation and ignores network topology and dedicated links between large pools. {.take}

## Wait for Confirmations: The Odds of Catching Up {#ch4}

::: strings
toc: Double spends and confirmations
:::

If a merchant waits for z more blocks, a would-be cheat must secretly build a longer chain from a point z blocks back and catch up. As long as his computing power is under half the network's, the chance of catching up falls exponentially with z. This is the gambler's ruin problem, which Nakamoto worked out in his 2008 paper. {.law}

You buy a cup of coffee with bitcoin. The payment transaction goes into a block, and the café hands over the coffee. Meanwhile, on your own mining rig you quietly mine another chain, one without this payment; in it, a transaction sends the same coins back to another address of yours. If your chain ends up longer than the public one, the whole network switches to your chain, and the café's money vanishes. This is a **double spend**.

::: diagram dg-race keys=dg.race
cap: Figure 4. The race of a double spend. The payment is in block 1 of the public chain; the merchant waits until block z before handing over the goods, while the attacker mines his own chain secretly from the same point. By the time the goods change hands he is some blocks behind; from then on each new block is his (probability q) or an honest miner's (probability p). If he catches up, he can publish and rewrite history. Schematic, z = 3.
aria: Schematic: a public chain runs from the block holding the payment, with three more blocks after it; the merchant hands over the goods after the third block. Below it, the attacker's private chain starts from the same point and has only two blocks; an arrow shows he is still chasing
pub: public chain
priv: attacker's chain (pays himself)
pay: payment
ship: merchant hands over goods
q: his block, chance q
:::

Simplify the race to a step-by-step walk: each new block is the attacker's with probability q (his share of total computing power) and an honest miner's with probability p = 1 − q. The number of blocks by which the attacker trails performs a **random walk** (see [[random-walks#ch2|Random Walks and Brownian Motion, Chapter 2]]), moving up or down one step at a time. When q < p, starting d blocks behind, the chance of eventually catching up is (q/p)ᵈ. This is the **gambler's ruin** result: the probability that a gambler who starts with a deficit, and is at a disadvantage each round, eventually gets back to even (see [[random-walks#ch6|that essay's Chapter 6]]).

When the merchant hands over the goods, the attacker may already have secretly mined a few blocks, and that number is random. Nakamoto approximated it as a Poisson distribution with mean z·q/p, multiplied the catch-up probability for each case, and summed: this is the law of total probability, adding up outcomes weighted by their chances (see [[bayes-updating#step0|Bayes · Check the Base Rate Before the Evidence]]). With q = 10%: waiting for just 1 confirmation, the chance of being double-spent is {=ch4.p1}%; waiting for 5 drops it to {=ch4.p5}%, and 6 gives {=ch4.p6}%. But with q = 30%, waiting for 5 confirmations still leaves {=ch4.q5}% risk, and 10 leaves {=ch4.q10}%. To push the risk below 0.1%, q = 10% needs {=ch4.z10} blocks, 30% needs {=ch4.z30}, 40% needs {=ch4.z40}, and 45% needs {=ch4.z45}. These numbers match the table printed in the paper.

::: lab ch4-model
model.title: How much computing power the attacker has, and how long the merchant must wait
model.how: Drag the attacker's share of computing power and the number of confirmations the merchant waits for. The curve is the chance of a double spend as confirmations increase (the vertical axis is logarithmic): gold is Nakamoto's approximation, cyan the exact value. Press "simulate" to have the attacker actually run 20,000 races.
ctl.q: Attacker's share of total computing power
ctl.z: Confirmations the merchant waits for
btn.mc: Simulate 20,000 races
cv.aria: Horizontal axis: confirmations; vertical axis: chance of a double spend (log scale). The gold curve is Nakamoto's Poisson approximation, the cyan curve is the exact negative-binomial value, and the vertical line marks the current number of confirmations
cv.x: Confirmations z
cv.y: Chance of double spend
cv.nk: Nakamoto approximation
cv.ex: Exact value
read.nk: Nakamoto approximation
read.ex: Exact value
read.mc: Simulation result
read.need: Blocks needed for risk below 0.1% (approximate / exact)
read.mcNone: Press the button
say.low: With {z} confirmations, the chance of a double spend is about {p}. Each extra block multiplies the risk by roughly {r}.
say.half: At half the computing power, the attacker will eventually catch up, however many blocks you wait. Confirmations then protect no one; this is the "51% attack".
:::

Drag the share and you will see that on the logarithmic vertical axis the curve is nearly a straight line: the risk falls **exponentially** with confirmations, each extra block multiplying it by a roughly fixed factor. By the exact formula, for large z this factor approaches 4pq, and as q nears one half it approaches 1, so an attacker with 45% needs hundreds of blocks to be held off. In 2017 Grunspan and Pérez-Marco pointed out that the number of blocks the attacker mines during the merchant's wait is strictly negative-binomial, not Poisson. With the exact formula, q = 10% and 5 blocks give a risk of {=ch4.e5}%, roughly twice Nakamoto's approximation; to push it below 0.1% at q = 10% requires {=ch4.ez10} blocks, and {=ch4.ez30} blocks at 30%. Press "simulate" and the share of races the attacker wins lands near the exact value, not the approximation.

This is what it means for **finality** on a proof-of-work chain to be probabilistic: a transaction is never 100% certain; it only becomes harder and harder to overturn over time. The common rule of "wait for 6 confirmations", about an hour, is a compromise that works for not-too-large q, not a rule of the protocol. Compare real-time gross settlement between banks, where finality comes from law: once money arrives, it cannot be withdrawn (see [[what-makes-a-stablecoin-stable#ch2|Stablecoins, CBDCs and New Kinds of Money, Chapter 2]]).

The model assumes the attacker starts mining only at the moment of payment, with a fixed share of computing power and no network delay. A real attacker can mine several blocks in advance and wait for the right moment (the "withholding" of Chapter 6), and can keep chasing after the goods are handed over, so with q near one half the risk is higher than the table shows. Counting a race as won when the attacker catches up is the paper's convention; in reality, nodes usually keep the first chain they saw when two chains have the same length. {.take}

## Voting With Staked Money: Proof of Stake and Byzantine Fault Tolerance {#ch5}

::: strings
toc: Proof of stake and BFT
:::

If the participants are a registered list of people who have staked money, they can really vote: any decision needs more than two thirds of the votes. Two such majorities overlap by at least one third; as long as bad actors are fewer than a third, the overlap must contain an honest participant, who will not vote for two contradictory decisions. So among n participants, at most (n − 1)/3 can be bad. {.law}

Proof of work does not need to know who the participants are, but the price is continuous electricity use, and its finality is only probabilistic. The other road: first have participants register and lock up a sum of money, then vote within that list. The staked money is the source of voting power, which is why this is called **proof of stake**. Once the list is fixed, the problem becomes an old one in distributed systems.

When one piece of data is stored as several replicas, reads and writes must each reach a quorum; if R + W > N, any read and any write must touch at least one common replica (see [[distributed-systems#step0|Distributed Systems · How Replicas Behave Like One Value]]). Those replicas can only **crash**, not lie. In 1982 Lamport, Shostak and Pease named the lying node the "Byzantine general", who may tell different things to different people. They proved that, with only messages between them, n generals tolerating f traitors need n ≥ 3f + 1.

::: diagram dg-quorum keys=dg.quorum
cap: Figure 5. Four validators, tolerating at most one bad actor. Any decision needs 3 votes. Two sets of 3 share at least 2 members, and the bad actor can occupy at most one of them, so the other is honest and will not vote for two contradictory decisions. Schematic.
aria: Schematic: four circles stand for four validators, one marked as bad; two ellipses each enclose three validators, and together they enclose two, one of which is honest
v: validator
bad: bad actor
qa: 3 votes for A
qb: 3 votes for B
ov: overlap: at least one honest
:::

The principle is overlap. Let each decision need q votes. Two sets that each gather q votes share at least 2q − n members. The bad actors can vote on both sides; honest participants cannot. So as long as 2q − n exceeds the number of bad actors b, two contradictory decisions cannot both pass; this is **safety**. On the other hand, the bad actors can simply refuse to vote, so the remaining n − b honest participants must be able to gather q votes for a decision to be made at all; this is **liveness**. Both conditions hold together only when n ≥ 3b + 1, with q set to "more than two thirds".

::: lab ch5-model
model.title: One round of voting: can bad actors get two contradictory decisions to pass?
model.how: Drag the number of validators and the number of bad actors, and switch the passing threshold. The worst case: the network splits the honest participants in two, so half see proposal A and half see B, and the bad actors say "agree" to both sides. See whether A and B can both pass.
ctl.n: Number of validators
ctl.b: Of which bad actors
btn.maj: Threshold: simple majority
btn.two: Threshold: more than two thirds
cv.aria: A row of dots represents validators: cyan votes for A, gold votes for B, and purple marks bad actors who vote on both sides; below are two bars for the votes A and B each received, and the threshold line
cv.a: Votes for A
cv.b: Votes for B
cv.q: Threshold
read.q: Needed to pass
read.ov: Two majorities overlap by at least
read.a: Votes for A
read.bv: Votes for B
read.safe: Safety / liveness
say.safe: Safe: A gets {a} votes and B gets {bv}, with the threshold at {q}, so at most one can pass. Two majorities overlap by at least {ov}; the number of bad actors is only {b}, so the overlap always contains an honest one. And honest participants can still gather {q} votes on their own, so bad actors refusing to vote cannot block a decision.
say.conflict: Unsafe: A gets {a} votes and B gets {bv}, with the threshold at {q}, and both contradictory decisions pass. Two majorities guarantee only an overlap of {ov}; the number of bad actors is {b}, and the overlap can consist entirely of them.
say.stuck: Stuck: two contradictory decisions cannot both pass, but if the bad actors refuse to vote, the {h} honest participants cannot reach {q} votes, so nothing can be decided.
say.both: Neither safe nor live: the number of bad actors is {b}, already one third or more; they can make both A and B pass, or refuse to vote so that nothing passes.
:::

With 7 validators and a simple-majority threshold ({=ch5.maj7} votes), two majorities overlap by only {=ch5.ov7m}; a single bad actor can get two contradictory decisions to pass. A majority is enough for replicas that can only crash, but not for nodes that can lie. Raise the threshold to more than two thirds ({=ch5.q7} votes), and the overlap becomes {=ch5.ov7} members, which withstands {=ch5.f7} bad actors; at 3 bad actors, both safety and liveness fail. 100 validators tolerate at most {=ch5.f100}.

In 1999 Castro and Liskov's PBFT made this practical: a primary node first proposes, then the other nodes vote in two rounds, "prepare" and "commit", each needing 2f + 1 votes (with n = 3f + 1, that is more than two thirds). The price is that everyone communicates with everyone: with n validators, one round needs about n² messages, so classic BFT systems have only dozens of nodes. In 1985 Fischer, Lynch and Paterson also proved that in a fully asynchronous network (messages can be delayed arbitrarily), once even one node may crash, no deterministic protocol can guarantee agreement. Real protocols therefore always guarantee safety, and guarantee liveness only once the network eventually becomes timely.

On 15 September 2022 Ethereum switched from proof of work to proof of stake. Under its consensus specification, each validator must stake at least 32 ETH (the Pectra upgrade of 7 May 2025 raised the cap for a single validator to 2048 ETH). Time is cut into 12-second **slots**, with 32 slots to an **epoch**. Votes are weighted by the stake behind them: a checkpoint that receives votes from more than two thirds of the staked money is "justified", and when the next one is also justified, the earlier one is **finalized**, about two epochs, or 13 to 15 minutes. To let hundreds of thousands of validators vote, it aggregates signatures, and in each slot only part of the validators vote. The most important rule is **slashing**: if someone votes for two contradictory checkpoints, once the evidence is submitted, part of his stake is slashed. So for two contradictory results to both be finalized, at least a third of the stake must be exposed to slashing once the evidence is in. This is called **accountable safety**.

The model has a single round of voting, treats "the network splits honest participants in two" as the worst case, and does not simulate slots, message delay or view changes. Proof of stake also has one problem that proof of work does not: once a validator withdraws his stake, his old signatures are no longer subject to slashing and can be used to forge an old stretch of history, so a new node must sync from a recent trusted checkpoint ("weak subjectivity"). {.take}

## Why Miners Follow the Rules: Incentives and the Cost of Attack {#ch6}

::: strings
toc: Incentives and the 51% attack
:::

Following the rules pays, because rewards go only to blocks that finally stay on the chain. But this depends on no one controlling too much computing power. A pool with more than about a third (less, when network conditions are unfavorable) does better by withholding the blocks it mines than by publishing them honestly. Above half, it can rewrite history, and the cost of doing so is only the rent for that much computing power. {.law}

The earlier chapters assumed "honest miners" who mine faithfully and publish whatever they find. But miners are not saints; they are businesses spending on electricity. The rules have to be held up by incentives: a block carries newly issued coins and transaction fees, and a miner receives them only if that block ends up on the chain everyone accepts. So building on the existing chain, rather than starting a rival one, is usually the best choice for a miner. In game-theory terms, everyone following the rules is an **equilibrium**: if everyone else follows the rules, following them too is the best response (see [[game-theory|Game Theory · Look at the Other Choice First]]). That people respond to incentives is the first lesson of economics (see [[scarcity-moves#c5|Scarcity Moves, Chapter 5]]). Unlike the prisoner's dilemma (see [[prisoners-dilemma#step3|The Prisoner’s Dilemma & Evolutionary Games · How Cooperation Survives]]), the "cooperation" here does not need retaliation to sustain it; the reward itself is the carrot.

::: diagram dg-selfish keys=dg.selfish
cap: Figure 6. Withholding. A selfish pool mines two blocks and keeps them hidden. An honest miner finds a block and publishes it; the pool then releases its two blocks at once, so its chain is longer and the honest miner's block is discarded. Did the pool lose anything? No: the discarded block belonged to someone else. Schematic.
aria: Schematic: the top row shows two blocks mined privately by the selfish pool, the bottom row one block published by an honest miner; after the pool publishes its two blocks, the honest miner's block is marked with a cross
s1: pool's private blocks
h: honest miner's block
lost: discarded
pub: both out
:::

In 2013 Eyal and Sirer discovered a loophole called **selfish mining**. A pool keeps the blocks it mines hidden. When it is one block ahead and others publish, it immediately publishes its own block to tie, betting on what fraction of the network sees its block first (this fraction is written γ). When it is two blocks ahead and others publish, it releases both of its blocks, making the others' blocks worthless. The pool itself loses some blocks, but others lose more, and its **share** of the final chain exceeds its share of computing power. The threshold they derived is (1 − γ)/(3 − 2γ): at γ = 0 it is {=ch6.th0}%, and at γ = one half it is {=ch6.th5}%.

::: lab ch6-model
model.title: How much a pool that withholds blocks can earn
model.how: Drag the pool's share of computing power α and γ, the fraction of the network that sides with it in a tie. The gold curve is the pool's share of the final chain (the Eyal–Sirer formula); the grey diagonal is what honest mining would earn. When gold is above the diagonal, withholding pays more. Press "simulate" to run 200,000 blocks one by one as a check.
ctl.a: Pool's share of computing power α
ctl.g: Share of the network that sides with the pool in a tie, γ
btn.sim: Simulate 200,000 blocks
cv.aria: Horizontal axis: the pool's share of computing power; vertical axis: its share of the final chain. The grey diagonal is honest mining; the gold curve is selfish mining; the vertical line marks the current share and the threshold
cv.x: Pool's share of computing power α
cv.y: Share of the chain
cv.honest: honest mining
cv.selfish: withholding
cv.th: Threshold
read.r: Withholding pool's share
read.th: Threshold
read.gain: Gain over honest mining
read.mc: Simulation result
read.mcNone: Press the button
say.below: The pool has {a}, below the threshold {th}: withholding gets it only {r} of the blocks, less than honest mining. Following the rules is right.
say.above: The pool has {a}, above the threshold {th}: withholding gets it {r} of the blocks, more than honest mining. Other miners will be drawn to join it, and it will grow.
:::

With γ = 0, a 30% pool that withholds gets only {=ch6.r30}%, less than honest mining; a 40% pool gets {=ch6.r40}%. With γ = one half, a 30% pool gets {=ch6.r30h}%, already more than honest mining. So "Bitcoin is safe against attackers below half" holds only approximately, in incentive terms: the threshold is not half, but a third or even lower.

Above half, you have a **51% attack**: the curve in Chapter 4 flattens, and waiting longer does not help. Budish asked a more direct question in his 2018 paper: how much does such an attack cost? In free competition, an honest miner's expense per block roughly equals the block reward. An attacker who rents enough machines to match a multiple a of honest hash power pays a times one block reward for each block interval. The calculator below uses this basis to compute the expected cost of a double-spend attack.

::: lab ch6-cost keys=ch6.x
model.title: How much a 51% attack costs
model.how: Drag the attacker's share of total computing power and the number of confirmations the merchant waits for. The curve is the expected cost of the attack, in block rewards, as confirmations increase.
ctl.s: Attacker's share of total computing power
ctl.z: Confirmations the merchant waits for
cv.aria: Horizontal axis: confirmations; vertical axis: expected cost of the attack, in block rewards; the curve rises with confirmations, and the vertical line marks the current number
cv.x: Confirmations z
cv.y: Expected cost (block rewards)
read.t: Attack lasts on average
read.c: Expected cost
read.v: Transaction value worth attacking at this level
say.v: Attacker has {s}, merchant waits {z} blocks: on average it takes {t} to win, with about {c} spent along the way. A transaction worth more than this figure is not adequately protected by proof of work at this number of confirmations.
:::

An attacker with 60% against a merchant waiting for 6 blocks wins the race on average after {=ch6.t6} hours, having spent about {=ch6.c6} block rewards; if the merchant waits 60 blocks, the cost rises to {=ch6.c60}. Drag the share and you will see the cost is not simply higher the bigger the attacker: the more computing power, the faster the win, so there is a cheapest attack size. Budish's conclusion: the security of proof of work is a **flow** expense, paid every block, and the value of a single transaction it can protect is roughly proportional to that expense. To protect a larger value, one must keep paying more block rewards. Proponents of proof of stake argue that it turns this expense into a **stock**: an attack on finality risks slashing a third of the stake, and that stake need not be paid again every block. That argument has its own conditions (slashing must actually be enforceable, and the stake's value must not evaporate together in an attack), and this essay does not rule on them.

Rewards also include fees. Block space is limited, transactions queue by the bids attached to them, and miners pack the highest bidders: this is an auction (see [[mechanism-design|Mechanism Design & Auctions · How Bids Change Outcomes]]). Since 2021 Ethereum has used EIP-1559: each block has a base fee that adjusts automatically with congestion, and this part is burned rather than paid to the block producer, so only the extra tip goes to him. The aim is that bidders need not guess, and that the block producer cannot raise fees by stuffing his own transactions in. Mining's electricity use is itself an **externality**: the miner pays the electricity bill, while the costs of the emissions fall on others (see [[externalities#step3|Externalities & the Tragedy of the Commons · Who Pays the Bill]]). Measured figures are in Chapter 8.

The selfish-mining formula assumes one selfish pool and everyone else honest, summarizes the competition over block propagation in a single γ, and does not account for difficulty adjustment (withholding slows block production across the network, so after the difficulty drops, the pool's absolute revenue rises). The attack-cost calculator counts only the rent for computing power. It does not include the attacker's rewards on its own chain, the possibility that it cannot rent that much hardware, or what happens to the value of the whole system after an attack is discovered. These are conditions Budish's paper discusses. {.take}

## Programs on the Ledger {#ch7}

::: strings
toc: Smart contracts
:::

A smart contract is a program stored on the ledger. If every node executes the same transactions in the same order, they reach the same state, so participants need not trust one another, only agree on the order. That is exactly why whoever decides the order holds real power. {.law}

Bitcoin transactions already contain a small script: "present a signature that verifies against this public key, and you may spend this money". Ethereum takes it to the limit: the ledger can hold programs of any kind, called **smart contracts**. This is the same idea as the stored-program computer: the program is data kept in memory, fetched and executed one instruction at a time by the CPU (see [[switches-that-compute#ch9|How a Pile of Switches Learned to Do Arithmetic, Chapter 9]]). On a blockchain, the memory is the ledger shared by the whole world, and the CPU is every node.

::: diagram dg-replay keys=dg.replay
cap: Figure 7. Same transactions, same result. Three nodes that do not know one another start from the same state, execute the same transactions in the order given in the block, and each computes a fingerprint of the new state. The results are identical, so comparing fingerprints shows that everyone agrees. Change the order and the result may differ. Schematic.
aria: Schematic: on the left, a line of transactions in order, with arrows entering three nodes; each node contains the same state machine, and the three nodes on the right output the same state fingerprint
txs: in the order in the block
node: node
sm: same program
out: same state fingerprint
:::

A contract is a **state machine**: from the current state and one transaction, it deterministically produces the next state. "Deterministic" is the key: the program may not use random numbers, read the current time or access the network, or different nodes would compute different results. Each operation costs a "fuel fee" (gas); the simplest transfer costs 21,000 gas. Gas serves two purposes: it makes whoever uses the network's computation pay, and it stops infinite loops when the fuel runs out. Whether an arbitrary program will halt cannot be predicted in advance, so instead each transaction is capped at a maximum amount of gas. A transaction either executes completely or, on error, is entirely **reverted**; it never stops halfway.

Below is a contract with only a few rules: an "automated market maker" exchange pool holding two tokens, A and B, whose rule is that the product of their quantities stays constant (after a 0.3% fee). Here A and B are just units of account, unrelated to the price of any real token.

::: lab ch7-model
model.title: Same three transactions, different order
model.how: Three transactions. User U wants to swap 100 A for B, with a protection setting that reverts the trade if the result is below a floor. The front-runner F first swaps some A for B; after U's trade, S swaps all the B received back to A. Switch the order the block producer arranges, and drag F's amount and U's tolerance.
btn.u: U only
btn.fus: F, U, S
btn.ufs: U, F, S
ctl.f: A that F swaps in first
ctl.tol: How much less than the quote U will accept
cv.log: Execution log
read.ub: B that U receives
read.fg: Net A gained by F
read.pool: A / B in the pool
read.hash: Fingerprint of the final state (first 8 digits)
log.U: U: {n} A → {out} B
log.Urev: U: would receive only {out} B, below the floor of {min} B; whole transaction reverted
log.F: F: {n} A → {out} B
log.S: S: {n} B → {out} A
log.none: (no transactions)
say.alone: U alone: 100 A gets {ub} B. This is the quote U sees.
say.sand: The block producer places F ahead of U and S after: U gets only {ub} B, {loss} less than the quote, and F nets {fg} A by swapping in and out. U's transaction did not fail; it was simply placed in a worse position.
say.rev: U's protection kicks in: sandwiched, U would receive only {out} B, below the floor, so the whole transaction is reverted and the state returns to what it was before U executed. F still paid {fl} A in fees.
say.after: F placed after U: U gets {ub} B at the quoted price; F swapped in and out and paid only fees, losing {fl} A.
:::

With U alone, 100 A gets {=ch7.q} B. The block producer places F's 50 A before U and S after: U gets only {=ch7.ub} B, and F nets {=ch7.fg} A. None of the three transactions changed; only their order did. Every node computes the same final state, but for U the result is noticeably worse. Drag U's protection from 10% down to 2%, and U's transaction is reverted in the middle, with F still ending up paying {=ch7.fl} A in fees.

This kind of gain from arranging the order is called **MEV** (maximal extractable value). It shows why this essay's question matters: consensus guarantees that everyone agrees on one transaction ordering, not that the ordering is fair. Whoever arranges the order holds power. One Ethereum response is to split "block production" into "builders" who pack the transactions and "proposers" who sign the block (proposer–builder separation), so that the rights to ordering are at least auctioned openly; this comes up again in Chapter 8.

The model has only three transactions and one pool, with fixed fees, no gas and no competing front-runners. In the real MEV market, competition among front-runners hands most of the gain to block producers. "Revert if less than the quote" is a parameter every real swap contract has; it is usually called slippage protection. {.take}

## Where the Frontier Is (December 2026): Throughput, Finality and Energy {#ch8}

::: strings
toc: The frontier
:::

The principles of consensus were laid down between the 1980s and 2008. The frontier today is engineering trade-offs: how many transactions per second, how long until a transaction cannot be reversed, how much electricity it takes, and who holds the power over ordering. Each item below carries its date and source. {.law}

::: diagram dg-final keys=dg.final
cap: Figure 8. How long a transaction takes to count. Bitcoin, using the common "6 confirmations", takes about 60 minutes, and even then certainty only grows probabilistically (Chapter 4). Ethereum finalizes after about two epochs: 12.8 minutes on the 12-second slot schedule, which ethereum.org rounds to "about 15 minutes". The BFT protocol of Chapter 5 finalizes in one round of voting, and faster with fewer nodes. The numbers come from the specifications and papers cited in Chapters 4 and 5; bar lengths are in minutes.
aria: Bar chart: Bitcoin with 6 confirmations takes about 60 minutes; Ethereum finality takes about 12.8 to 15 minutes
btc: Bitcoin (6 confirmations)
eth: Ethereum (two epochs)
m60: about 60 minutes
m13: about 13–15 minutes
prob: probabilistic
det: deterministic
:::

### Established {#h.est .sub3}

- Throughput (measured): on 1 December 2026 the Bitcoin chain carried about 516,000 transactions in a day; over the past year it averaged about 580,000 a day, or about 6.7 per second (from blockchain.com's public data API, read on 2 December 2026). The same day, the Ethereum mainnet carried about 2.13 million transactions, about 25 per second (from Blockscout's statistics API). Ethereum's gas limit per block is 60 million gas (latest block, 2 December 2026). {#e1}
- Ethereum completed the "Merge" on 15 September 2022, switching from proof of work to proof of stake. According to Decrypt's report of 15 September 2022, the CCRI, commissioned by ConsenSys, estimated at the time that energy use would fall by about 99.99%; ethereum.org says about 99.95%. A Cambridge University report of 10 July 2026 estimates that after the Merge, Ethereum uses about 7.87 GWh of electricity a year, against a continuous power of about 2.4 GW before (equivalent to about 21 TWh a year). {#e2}
- Bitcoin's electricity use: the Cambridge Centre for Alternative Finance's report of 28 April 2025 estimated about 138 TWh a year, roughly 0.5% of global electricity use. A survey of 49 mining companies (about 48% of network activity) found that sustainable energy made up 52.4% (renewables 42.6%, nuclear 9.8%), natural gas 38.2%, and coal 8.9%. {#e3}
- Bitcoin halves the new coins per block every 210,000 blocks. After block 840,000 (20 April 2024), each block issues 3.125 new coins, halved four times from the original 50 (derived from the halving interval in the source code). Counting from the height on 2 December 2026, the next halving falls at block 1,050,000, around April 2028. {#e4}
- The largest losses in recent years happened at the wallet and contract layer, not at the consensus layer. The US FBI's announcement of 26 February 2025 attributed the theft of about US$1.5 billion from the Bybit exchange (around 21 February 2025) to North Korea's "TraderTraitor". {#e5}

### Built or demonstrated {#h.demo .sub3}

- Ethereum activated the Pectra upgrade on 7 May 2025, raising the stake cap for a single validator from 32 ETH to 2048 ETH. On 3 December 2025 it activated the Fusaka upgrade, which introduces PeerDAS, letting nodes download only samples of data and giving rollups more data space (Ethereum Foundation blog). {#d1}
- Layer-2 networks execute batches of transactions outside the main chain and post only data and proofs back to it. ETHBEAT (formerly L2BEAT) showed on 2 December 2026 that over the past day all layer-2 networks together handled about 3,560 user operations per second, of which rollups about 2,950 and the main chain about 25. Its measure is "user operations", which is not exactly the same as a transaction count. {#d2}
- On 2 December 2026, Ethereum had about 744,000 active validators, with about 44.2 million ETH staked (counted from public beacon node data). The Bitcoin network's total hash rate is about 967 EH/s (mempool.space), that is, about 10²¹ hashes per second. According to CoinDesk's report of 7 April 2025, it first passed 1 ZH/s in early April 2025. {#d3}

### Claims and plans from particular parties {#h.claim .sub3}

- The latest energy figures are not yet stable. According to an industry media report of 25 July 2026, a Cambridge researcher gave a preliminary estimate at a conference of about 190 TWh a year for December 2025, with 59.4% from low-carbon sources. The live figure on the Cambridge Bitcoin Electricity Consumption Index (CBECI) could not be read this time. {#c1}
- Ethereum's next upgrade, Glamsterdam, plans to write proposer–builder separation into the protocol (EIP-7732). The Ethereum Foundation's announcement of 17 September 2026 schedules the fork on the Sepolia test network for 6 October 2026; the mainnet date is not yet set. EIP-7782, which would cut the slot from 12 seconds to 6, is still a draft. The "lean consensus" roadmap envisions finality in 3 slots of 4 seconds each, and is exploratory research for now. ethereum.org says single-slot finality is not expected for several years. {#c2}
- The threat quantum computing poses to signatures: Shor's algorithm can compute an elliptic-curve private key from its public key (see [[a-secret-in-public#ch8|Agreeing on a Secret in Plain Sight, Chapter 8]] and [[what-quantum-computers-do#ch7|What Quantum Computers Can Actually Do, Chapter 7]]). Bitcoin's BIP-360 proposal (now named P2MR, in version 0.12.1 of 24 July 2026) proposes an output type more resistant to quantum attack. It remains a draft with no activation plan. Hashes are less affected by Grover's algorithm, so proof of work is not the main concern. {#c3}
- Money on the other side: how stablecoins keep their peg through reserves and redemption (see [[what-makes-a-stablecoin-stable#ch4|Stablecoins, CBDCs and New Kinds of Money, Chapter 4]]); whether bitcoin can serve as a unit of account ([[what-makes-a-stablecoin-stable#ch3|that essay's Chapter 3]]); the tiers of money ([[what-makes-a-stablecoin-stable#ch1|that essay's Chapter 1]]); and the design of central bank digital currencies such as the digital yuan and digital euro ([[what-makes-a-stablecoin-stable#ch8|that essay's Chapter 8]]) are all covered in that essay. This essay takes no view on which design will win. {#c4}

::: footer
**Sources.** S. Nakamoto, Bitcoin: A Peer-to-Peer Electronic Cash System (2008): Section 4 on proof of work, Section 8 on simplified payment verification, Section 11 on catch-up probability and the results table (https://bitcoin.org/bitcoin.pdf, read 2 December 2026). Bitcoin Core source code src/kernel/chainparams.cpp (two-week target, 10-minute spacing, 210,000-block halving) and src/pow.cpp (4× limits). L. Lamport, R. Shostak, M. Pease, The Byzantine Generals Problem, ACM TOPLAS 4(3), 382–401, 1982. M. Fischer, N. Lynch, M. Paterson, Impossibility of Distributed Consensus with One Faulty Process, J. ACM 32(2), 374–382, 1985. M. Castro, B. Liskov, Practical Byzantine Fault Tolerance, OSDI 1999. R. Merkle, Secrecy, Authentication, and Public Key Systems (PhD thesis, Stanford, 1979). I. Eyal, E. G. Sirer, Majority is not Enough: Bitcoin Mining is Vulnerable, Financial Cryptography 2014 (arXiv 1311.0243). C. Grunspan, R. Pérez-Marco, Double spend races, IJTAF 21(8), 2018 (arXiv 1702.02867). E. Budish, The Economic Limits of Bitcoin and the Blockchain, NBER w24717, 2018; published version Trust at Scale, QJE 140, 2025. V. Buterin, V. Griffith, Casper the Friendly Finality Gadget (arXiv 1710.09437, 2017); V. Buterin et al., Combining GHOST and Casper (arXiv 2003.03052, 2020). Ethereum consensus specifications (github.com/ethereum/consensus-specs: beacon-chain.md for phase0 and electra); ethereum.org pages on proof of stake, the Merge, Pectra, single-slot finality and Glamsterdam; Ethereum Foundation blog (Pectra announcement 23 April 2025, Fusaka announcement 6 November 2025); EIP-1559, EIP-7251, EIP-7732, EIP-7782. Cambridge University Judge Business School: Bitcoin mining report of 28 April 2025 and Ethereum climate footprint report of 10 July 2026; The Energy Mag report of 25 July 2026; Decrypt report of 15 September 2022 on the CCRI report. FBI IC3 advisory I-022625-PSA (26 February 2025). BIP-360 (github.com/bitcoin/bips). Measured figures: blockchain.com, Blockscout, mempool.space, ETHBEAT and public Ethereum nodes, all read on 2 December 2026.

**Models.** Chapter 1: real SHA-256 (FIPS 180-4); the header is "index|previous hash|transactions|nonce"; difficulty is the number of leading hexadecimal zeros of the hash; nonces are tried one by one from 0. Chapter 2: a Merkle tree with single SHA-256, copying the last hash on odd levels. Chapter 3: exponentially distributed block intervals (fixed-seed pseudo-random numbers); difficulty readjusted every 2016 blocks by actual time, with 4× limits; fork rate 1 − e^(−d/T). Chapter 4: Nakamoto's Poisson approximation and the exact negative-binomial formula of Grunspan and Pérez-Marco, plus a block-by-block Monte Carlo race (declared lost if 60 blocks behind). Chapter 5: one round of voting, the worst case in which honest participants are split evenly and bad actors vote on both sides. Chapter 6: Eyal–Sirer's selfish-mining revenue formula (equation 8) and a block-by-block simulation; attack cost counts one block reward per block interval for honest computing power, and the expected race time is computed exactly by dynamic programming. Chapter 7: a constant-product exchange pool with a 0.3% fee and a pool of 1,000 A and 1,000 B. This essay was written by Claude (Anthropic's AI).
:::
