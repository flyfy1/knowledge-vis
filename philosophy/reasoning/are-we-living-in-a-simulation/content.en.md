---
lang: en
title: Are We Living in a Simulation? What the Argument Really Says · A Hands-on Essay
desc: Are we living in a simulation? Nobody knows, and there is no evidence. What Bostrom’s argument claims, its critics, the tests, and the brain in a vat.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.copies: {v}
u.times: {v} ×
u.wake: {v} ×
u.ops: {v}
u.deg: {v}°
u.m: {v} m
u.sec: {v} s
u.min: {v} min
u.hour: {v} hours
u.day: {v} days
u.yr: {v} years
:::

# Are We Living in a Simulation? What the Argument Really Says {#hero}

::: strings
kicker: Philosophy · Reasoning and Argument · A hands-on essay
:::

The most famous argument on the subject<br>never says that you are simulated. {.sub}

**Nobody knows, and no observation suggests that we are.** The “simulation argument” that everyone quotes comes from a 2003 paper by the philosopher Nick Bostrom. Its conclusion is a three-way choice. Either civilizations like ours almost never reach the point where they could build such simulations, or those that do almost never build them, or we are almost certainly in one. At least one of the three is true. The argument doesn’t say which. {.lead}

Chapters 1 to 3 take the argument apart: its sum, its five assumptions, and the best objection to each. Chapter 4 is about Sleeping Beauty, chapter 5 about computing power, and chapter 6 about the proposed tests and the “mathematical proof” of 2025. Chapters 7 and 8 turn to a butterfly, Descartes and the brain in a vat. Chapter 9 asks what would be different if it were true. Very little, it turns out. {#lead2 .lead}

An AI wrote this essay. The labs on this page work out the numbers you put in; they can’t tell whether you are simulated. Where I read only an abstract or a second-hand report, the text says so. {.note}

## Is “we live in a simulation” the conclusion? {#ch1}

::: strings
toc: A conclusion, or a three-way choice?
:::

The simulation argument says that at least one of three statements is true. “We are in a simulation” is only one of them. {.law}

Your mailbox is empty. Either nobody wrote to you today, or the mail hasn’t come yet, or someone at home has already picked it up. You can be quite sure that at least one of these is right and have no idea which. The simulation argument has the same shape.

First, a word. A **simulation** here means a computer that works out the minds of everyone in a stretch of history, finely enough that they really feel things and don’t know they are in a computer. When a civilization replays its own past this way, Bostrom calls it an **ancestor simulation**. A civilization with the technology to do that he calls **posthuman**.

He says that at least one of these is true:

1. **Almost nobody gets there.** Nearly all civilizations like ours stop before that stage. They may die out, or they may simply never get that far. {#t1}
2. **Almost nobody does it.** Of those that get there, hardly any run many ancestor simulations, because they don’t care to or don’t allow it. {#t2}
3. **We are almost certainly in one.** If the first two are false, simulated minds far outnumber the others, and we can’t tell which kind we are. {#t3}

::: diagram dg-three keys=dg.three
cap: Fig. 1  Three ways out, at least one of them real. The argument stops here. It doesn’t say which.
aria: From “civilizations like ours”, three paths: almost none get there; those that do almost never run many; they run many, so we are almost certainly inside one.
start: Civilizations like ours
a: (1) Almost none get there
a2: so no simulations are built
b: (2) They could, but don’t
b2: hardly any run many
c: (3) They do, and many
c2: so we are almost surely inside
:::

The paper words (3) in two ways. The abstract says that we are almost certainly in a simulation. The body says that almost all minds like ours are simulated. Getting from the second to the first takes one more step, and chapter 3 is about that step.

There are also two names to keep apart. The **simulation argument** is the three-way choice. The **simulation hypothesis**, often called simulation theory, is statement (3) alone. Replying to a critic in 2005, Bostrom was plain about it: he does not accept (3), only that one of the three holds. The 2003 paper suggests spreading your confidence roughly evenly over the three, given how little we know. In the questions and answers he updated in 2025, he gives (3) a substantial probability and declines to name a number.

An argument can be perfectly valid and still leave you with a false conclusion, because a premise is false; see [[how-arguments-work#ch2]]. The next chapter goes through this one’s premises. {.take}

## What comes out when you put numbers in? {#ch2}

::: strings
toc: Putting numbers in
:::

If there are enough simulated minds, they are nearly all the minds there are. Whether there are enough depends on the numbers you choose. {.law}

A book has one manuscript and a thousand printed copies. Pick one up at random and it is almost surely a printed one. The sum behind the argument is no deeper than that.

Suppose {=ch2.f} of civilizations end up running ancestor simulations, and those that do run 1,000 each. Averaged over every civilization, that is 10 simulated histories for each real one. Simulated minds are then 10 out of 11, about {=ch2.s1}. In general:

**simulated share = f × N ÷ (f × N + 1)** {#form .formula}

Here f is the share of civilizations that run simulations: the share that get there, times the share of those that want to. N is how many they run on average.

::: diagram dg-copies keys=dg.copies
cap: Fig. 2  One real history and its many simulations. Each dot is a mind. With enough copies, almost every dot is violet. A sketch, not to scale.
aria: One row of gold dots for the people of the real history, above seven rows of violet dots for people in simulated histories.
real: the real history: 1
sim: simulated histories: N
more: … and so on, down the page
:::

::: lab ch2-model
model.title: Lab 1: You get back what you put in
model.how: At the opening settings all three statements are false. Drag the number of simulations to the right and see which one comes true first. Then drag “Share of those that want to” below 1%. “Almost none” here means under 1% and “almost certainly” means 99% or more; those two limits are this page’s choice.
ctl.p: Share that get there
ctl.i: Share of those that want to
ctl.n: Simulations each, on average
cv.aria: The hundred small squares are a hundred minds, violet for the simulated ones. The curve below shows the share against f times N, with a dot at your setting
cv.minds: Out of every 100 minds
cv.sim: simulated
cv.real: not simulated
cv.x: f × N (powers of ten)
cv.y: simulated share
read.f: f (the two shares multiplied)
read.s: Share of minds that are simulated
read.p1: (1) almost none get there
read.p2: (2) almost none want to
read.p3: (3) almost all are simulated
say.yes: true
say.no: false
say.and: and
say.in: You put in {p}, {i} and {n}, and the sum hands back <em>{s}</em>. That is your own input in another form. Nothing has been measured.
say.some: By this page’s limits, true here: {l}.
say.none: By this page’s limits all three are false, because you haven’t asked for enough simulations.
:::

Two things show up quickly. First, the middle of the curve is steep. As f × N goes from 0.1 to 10, the share jumps from 9% to 91%. Change f from {=ch2.f} to 0.1% and the share falls from {=ch2.s1} to {=ch2.s2}. Nobody knows whether f is one in a hundred or one in a hundred million, so **the percentage only repeats the guess that went in**. Read any headline such as “80% chance that we live in a simulation” with that in mind.

Second, with few simulations all three statements can be false. The argument needs a large number of them. By this page’s limits, there is no escape once N reaches about {=ch2.enough}.

### The original sum had a hole {#h.size .sub3}

It treats every civilization as having about the same number of people before it matures. What if they are very unequal? In 2011 Bostrom himself, with Marcin Kulczycki, published a paper showing that the original reasoning fails in that case, and how to mend it.

::: lab ch2b-model keys=ch2.b
model.title: Lab 2: Some civilizations are bigger
model.how: Drag “Population of the others” to the right. The others never run simulations, but far more people live in them. Then press “The 2011 example”.
ctl.f: Share that run simulations
ctl.n: Simulations each, on average
ctl.r: Population of the others, relative
btn.ex: The 2011 example
btn.clear: Start again
cv.aria: Two bars. The upper one is the share by the original sum, the lower one is the share when population is counted
cv.a: the original sum
cv.b: counting people
cv.sim: simulated
cv.run: real, in civilizations that simulate
cv.other: real, in the others
read.a: Original sum
read.b: Corrected
say.same: The two sums agree: about <em>{a}</em>.
say.less: The corrected share is lower: <em>{b}</em>, not {a}. The extra real people live in civilizations that never run simulations.
say.flip: The majority has become a minority: <em>{b}</em>, not {a}.
say.ex: This is the paper’s own example: 99 civilizations run simulations, and the one that doesn’t has an enormous population.
:::

With f at {=ch2.f} and N at 1,000, it is enough for the other civilizations to have ten times as many people: the share falls from {=ch2.s1} to {=ch2.s3}. The paper’s example goes further. There, 99% of civilizations get there and all of those run simulations, yet 99% of all people live unsimulated lives. All three statements are false.

The authors offer two repairs. One adds an assumption: that populations don’t differ too wildly, with a factor of a million in their worked example. The other uses what we know of our own place in history. Either restores the three-way choice, at the price of one more premise.

### Five assumptions, and the best objection to each {#h.parts .sub3}

::: diagram dg-parts keys=dg.parts
cap: Fig. 3  The argument stands on five assumptions. The gold ones are about the world, the cyan one was added in 2011, and the violet one is about what to believe.
aria: Five rows: a computer can feel; there is enough computing power; someone runs many; populations are not too unequal; the majority speaks for me.
a: 1  A computer can feel
a2: minds don’t depend on the material
b: 2  There is enough computing power
b2: and nobody inside notices a flaw
c: 3  Someone runs many of them
c2: they want to, may, and can afford it
d: 4  Populations are not too unequal
d2: added in 2011
e: 5  The majority speaks for “me”
e2: can a share become a belief?
:::

- **1. A computer can feel.** The paper takes this as given and admits it is not beyond dispute. The most direct objection comes from the philosopher Peter Godfrey-Smith (2024): feeling may need a living body. He puts the chance that human-like conscious simulations are possible at only about one in ten. On whether machines can be conscious, see [[what-consciousness-is#ch11]]. {#g1}
- **2. There is enough computing power.** The paper counts minds, not the whole world. The astrophysicist Franco Vazza argued in 2025 that even a coarse Earth is out of reach. Chapter 5 looks at both. {#g2}
- **3. Someone runs many of them.** The physicist Lisa Randall said in 2016 that she doesn’t see why a higher species would want to simulate us. The physicist Sean Carroll points to another snag. Simulations inside simulations have less and less power to work with, so most minds would live on the lowest level, where no simulations can be built. That sits badly with the idea that civilizations like ours can build them. {#g3}
- **4. Populations are not too unequal.** That was Lab 2. {#g4}
- **5. The majority speaks for “me”.** The longest-running dispute of all, and the subject of the next chapter. {#g5}

None of the five has been proved, and none has been refuted. If the first is false, (3) falls, and the three-way choice loses its point: nobody runs ancestor simulations because they can’t be made. {.take}

## If most minds are simulated, am I probably one? {#ch3}

::: strings
toc: From “most” to “me”
:::

Getting from “most are” to “I probably am” takes a principle, and it only works if you know nothing else about yourself. {.law}

Stop a stranger in a city where nine people in ten carry a certain gene that nobody can detect in themselves. Ask whether they have it. “Ninety percent likely,” they should say, and that seems natural. Bostrom’s step is the same, and he calls it the **bland principle of indifference**. If all I know is that a share x of minds are simulated, my confidence that I am one should be x.

The first critic of that step was the philosopher Brian Weatherson, in the same journal in the same year. He was ready to accept everything before it, even that most human-like minds are simulated. He balked at the last jump. One of his reasons is that evidence may be more than how things feel. Someone whose eyes see a tree, and someone in a simulation who seems to see a tree, may have different evidence even if it feels the same. In that case my evidence isn’t shared by everyone.

Bostrom answered in 2005 that his principle only covers the case where you have no other clue. If everyone in simulations wore a black trench coat and you didn’t, you should certainly change your mind. The trouble is that we have no such clue.

There is a more thorough objection. In a 2024 paper the philosopher of physics Emily Adlam argues that reason never dictates a probability for “which of these many people am I?” (I read only the abstract). If she is right, the third step breaks. [[where-is-everybody#ch8]] runs into the same kind of question, what I can conclude from finding myself here, when it asks about aliens.

### Your doubt is the ceiling {#h.cap .sub3}

Suppose you do accept the step. Every number in the sum still starts with “if there really are such simulations”. What if they are impossible? In 2020 the astronomer David Kipping put that in. Give “possible” and “impossible” an even chance each, and “I am in a simulation” can approach one half but never pass it. If we ever started making such simulations ourselves, he adds, the result would swing sharply.

::: lab ch3-model
model.title: Lab 3: No number of copies can outrun your doubt
model.how: Drag the number of simulations all the way to the right and see where the violet line levels off. Then change the chance that there are none at all, and make f uncertain.
ctl.b: Your chance that none exist at all
ctl.a: If they do, f could be as low as
ctl.n: Simulations each, on average
cv.aria: The number of simulations runs across and the average share runs up. The dashed gold line is one hundred minus your doubt; the violet line nears it and never crosses
cv.x: N (powers of ten)
cv.y: average share
cv.top: your ceiling
read.top: Ceiling
read.all: Average share
say.zero: You said they can’t exist, so the answer is 0. More copies change nothing.
say.sure: You left no doubt at all, so the answer is close to 100%: <em>{v}</em>. The certainty is yours, not the sum’s.
say.cap: Your numbers give {v}, right up against the ceiling of <em>{t}</em>. The ceiling is just 100% minus your {b}.
say.below: Your numbers give <em>{v}</em>, below the ceiling of {t}. There are too few copies, or f may be very small.
:::

The lab opens with an even chance each and f at 100%. Go as far right as you like and it stops at 50%, the same limit that Kipping reached with a more detailed calculation. When f is uncertain, the lab treats every power of ten as equally likely. That is this page’s choice, and another choice would give another number. It also gives no extra weight to worlds with more people in them, which some philosophers think it should.

The numbers that famous people have named come about the same way. **They are opinions, not measurements:**

- Elon Musk said at a conference in 2016 that there’s a “one in billions” chance we’re in base reality. {#o1}
- Neil deGrasse Tyson, moderating a debate that year, said 50-50. Lisa Randall, on the same stage, said “effectively zero”, and that the argument is “not based on well-defined probabilities”. {#o2}
- The philosopher David Chalmers said of his 2022 book, “I speculate that there is at least a 25% chance”, though he wouldn’t call it “likely”. {#o3}
- The philosopher Eric Schwitzgebel said in 2024 about one in a thousand to one in a hundred. {#o4}

So the answers run from almost zero to almost one. These people are looking at the same argument, and the difference is entirely in what they put into it. When opinions spread that far, the evidence hasn’t spoken yet. {.take}

## What should Sleeping Beauty believe? {#ch4}

::: strings
toc: The Sleeping Beauty problem
:::

Heads is half of the tosses and only a third of the wakings. Both numbers are right. The dispute is about which one her confidence should follow. {.law}

How strange does probability get when the question is “which of these am I?” There’s a famous puzzle about just that, with no computers in it.

On Sunday, Sleeping Beauty goes to sleep and someone tosses a fair coin. If it lands **heads**, she is woken once, on Monday. If it lands **tails**, she is woken on Monday, made to forget it, and woken again on Tuesday. Whenever she wakes, she can’t tell which day it is or whether she has been awake before. She knew all these rules in advance. Now she wakes. How confident should she be that the coin landed heads?

::: diagram dg-days keys=dg.days
cap: Fig. 4  Two ways the coin can land, three wakings. The three solid boxes feel exactly the same from inside.
aria: Two rows and two columns. Heads: awake on Monday, asleep on Tuesday. Tails: awake on Monday and on Tuesday.
mon: Monday
tue: Tuesday
h: Heads
t: Tails
wake: awake
sleep: asleep
:::

- **One third.** The philosopher Adam Elga defended this in 2000. Repeat the experiment many times and only a third of all wakings follow heads. {#b1}
- **One half.** David Lewis replied in 2001. The coin is fair, so before going to sleep she said one half. She always knew she would wake, so waking tells her nothing new about the coin. Why change? {#b2}

::: lab ch4-model
model.title: Lab 4: A thousand Sleeping Beauties
model.how: Compare the two bars. The coins are the same and the counting is different. Then drag “Wakings after tails” to the right and see which bar moves.
ctl.k: Wakings after tails
btn.again: Another thousand
cv.aria: At the top, the first sixteen tosses with their wakings. Below, two bars: heads as a share of tosses, and heads as a share of wakings
cv.first: First {n} tosses; each dot is a waking
cv.h: heads
cv.t: tails
cv.runs: count each toss once: heads
cv.wakes: count each waking once: heads
read.h: Tosses that landed heads
read.w: Wakings in all
read.a: Heads, by toss
read.b: Heads, by waking
say.both: Of {r} tosses, {h} landed heads: {a}. Of {w} wakings, {h} followed heads: <em>{b}</em>. Neither count is wrong, and counting doesn’t end the dispute.
say.one: With one waking either way, the two counts are the same, <em>{a}</em>, and there is nothing left to argue about.
:::

The dashed marks are the long-run shares by calculation. The random seeds are fixed, and the button moves on to the next one.

Why doesn’t counting settle it? Because both sides accept both shares. If she bets at every waking, she should price the bet at one third. If the whole experiment counts as one bet, one half. The question is which of these a degree of belief should follow, and after more than twenty years and a long line of papers there is no agreed answer. [[bayes-updating#step1]] shows how a probability changes with new evidence. Her trouble is that nobody can say for sure whether waking up is new evidence.

What has this to do with simulations? **This is my own reading.** Elga and Lewis agree on one point: within the same tails world, Monday and Tuesday deserve equal shares. Bostrom’s principle of indifference looks like that step, since it divides belief inside one world. The real split is between worlds: does a world with more wakings become more believable for that reason? If so, worlds crowded with minds would gain too, and “there are many simulations” would look more likely. The lab in chapter 3 gives such worlds no bonus, and that is only this page’s choice. {.take}

## How much computing would a world take? {#ch5}

::: strings
toc: How much computing it takes
:::

For the minds alone, the paper says, a computer the size of a planet needs less than a blink. The whole universe is beyond anyone. The dispute is about which of the two is needed. {.law}

A video game never draws the room behind you. It waits until you turn around. Bostrom’s estimate uses the same trick. There’s no need to work out every atom, only enough that nobody inside notices a flaw. What’s under a microscope can be filled in when somebody looks. If something did slip, the memory of it could be edited, or the scene run again.

That leaves the minds. His figures are about 100 billion people so far, 50 years each, and 10¹⁴ to 10¹⁷ operations a second for a brain.

::: diagram dg-scale keys=dg.scale
cap: Fig. 5  Four sizes. Each grid line is ten billion times the last. The brain and the planet computer are estimates the paper cites, not measurements.
aria: Four bars from short to long. One brain for a second, 10 to the 17. Everyone’s whole life, 10 to the 37. A planet-sized computer for a second, 10 to the 42. The physical limit for a kilogram of matter, 5 times 10 to the 50.
a: one brain, one second (high)
b: every human life so far (high)
c: planet-sized computer, one second
d: physical limit of 1 kg, one second
:::

::: lab ch5-model
model.title: Lab 5: How long would every human mind take?
model.how: The gold stretch runs from the low brain estimate to the high one. Switch to today’s fastest computer. Then switch back and give the planet only a billionth of its time.
mach.lbl: Machine
mach.planet: Planet-sized (imagined)
mach.top: Fastest in 2026
ctl.r: Operations per brain per second
ctl.u: Share of the machine used
cv.aria: Time in powers of ten, with marks at one second, one year and the age of the universe. The gold stretch is the time needed for all the minds, and the dot is your setting
cv.s: 1 s
cv.y: 1 year
cv.age: age of universe
cv.range: time needed
cv.x: powers of ten →
read.o: Operations in all
read.t: One run takes
read.y: Runs per year
say.blink: Under a second: <em>{t}</em>.
say.life: It takes <em>{t}</em>.
say.long: Longer than a human life: <em>{t}</em>.
say.only: That covers the minds only, not the world around them.
:::

Multiply the figures in the paper’s footnote, with its 30 million seconds to a year, and you get {=ch5.lo} to {=ch5.hi} operations. The footnote itself gives 10³³ to 10³⁶, about fifteen times less, which looks like a small slip. **It doesn’t hurt the paper’s conclusion.** The paper calls the figure rough and says that being off by several powers of ten wouldn’t matter much, and a planet doing 10⁴² a second still has plenty to spare. Today’s machines are nowhere near. The fastest supercomputer in November 2026 does about 2.2 × 10¹⁸ operations a second, and even on the low estimate would need some {=ch5.top} years.

Vazza did a different sum. He asked what it takes to compute the physics itself:

- The whole visible universe: impossible. {#v1}
- The Earth down to the smallest scale: just storing the data takes about as much energy as pulling the whole Milky Way apart. {#v2}
- A coarser Earth, only fine enough to match the most energetic neutrinos we have seen: it can be stored but not run. One simulated second would take more than ten million years. {#v3}

He is also clear about two ways out. If the outer universe has entirely different laws of physics, nothing can be said. And if only one person’s mind were computed, his limits wouldn’t apply (chapter 9 says why there’s no reason to think that). In April 2026 Edge and Brown replied in the same journal that Bostrom never needed the full physics, only experiences that hang together.

So the two sides weren’t solving the same problem. Vazza rules out one way of building a simulation, not the hypothesis. And nobody has really worked out how much computing “good enough that no one notices” would take. On how one computer can imitate another, step by step, see [[what-computers-cannot-compute#ch3]]. {.take}

## Is there any evidence, or a way to test it? {#ch6}

::: strings
toc: Evidence and tests
:::

As of late 2026 there is no evidence. Each proposed test looks for **one way of building** a simulation, so finding nothing only counts against that one. {.law}

Your keys vanish, then turn up in the drawer you just searched. A glitch in the program? Memory and attention make mistakes like that all the time, and nothing more is needed. Bostrom himself is very skeptical of reported glitches: with so many people, some will misperceive or misremember, and just as many reports would come in if the world were real.

What makes a claim testable is the subject of [[how-science-decides#ch1]]. These are the serious proposals.

### Is space made of a grid? {#h.grid .sub3}

When physicists compute how quarks behave, they chop space into a grid. In 2012 Silas Beane, Zohreh Davoudi and Martin Savage asked what we would see **if** the universe were computed that way, by the simple early methods. Their answer was direction. Moving along the grid and moving diagonally would no longer be quite the same, and the most energetic cosmic rays might arrive in a pattern with the symmetry of a cube.

::: lab ch6-model
model.title: Lab 6: Would a grid give itself away?
model.how: The grid starts out coarse and the gold line is clearly not a circle. Drag “How fine the wave is” to the left and see how soon it becomes one. Then switch to the improved method.
grid.lbl: Method
grid.crude: Simple
grid.fine: Improved
ctl.x: How fine the wave is (momentum × spacing)
ctl.a: Direction
cv.aria: The distance from the center in each direction is the energy in that direction. The dashed circle is a world with no grid, the gold line a world with one
cv.aria2: How fine the wave is runs across, and the difference in energy between the side and the diagonal runs up, both in powers of ten. The improved method’s line is far lower
cv.none: no grid
cv.with: grid
cv.x: momentum × spacing
cv.y: side against diagonal
cv.crude: simple
cv.fine: improved
read.e: Energy this way (no grid = 100%)
read.d: Side and diagonal differ by
read.b: Spacing, for a 10¹¹ GeV particle
say.big: Side and diagonal differ by <em>{d}</em>. The direction shows.
say.small: They differ by only <em>{d}</em>. It would take a very precise measurement to see.
say.hid: They differ by only <em>{d}</em>. The grid is still there, but very well hidden.
:::

This is a simplified model in a plane, and its “improved” method is this page’s own example. The paper works in three dimensions with more complicated particles, but the idea is the same. From the highest cosmic-ray energies it concludes that any grid must be finer than about 10⁻²⁷ meters. It doesn’t claim to have found anything. And it points out that slightly better methods would hide most of the traces, so only the very earliest simulations are likely to use such crude ones.

::: diagram dg-ifs keys=dg.ifs
cap: Fig. 6  Four “ifs” stand before a pattern in the sky. If there’s no pattern, you don’t know which one was wrong.
aria: Five steps down: if we are in a simulation; if space is computed on a grid; if the grid is coarse; if the method is simple; then directions might show a pattern.
a: If we are in a simulation
b: if space is computed on a grid
c: if that grid is coarse enough
d: if the method is a simple one
e: directions might show a pattern
:::

Two observations bear on this, neither made for the purpose. In 2024 the Pierre Auger Observatory looked at the directions of very energetic cosmic rays over 19 years. It found one side of the sky richer than the other, and no other significant pattern (abstract). China’s LHAASO observatory used an extremely bright gamma-ray burst of 2022 and saw no sign that the speed of light depends on energy (abstract).

### Other claims {#h.other .sub3}

- <span class="tag v">proposal</span>**Double-slit experiments.** In 2017 Tom Campbell and colleagues proposed several, to see whether the world is drawn only when someone looks. They are proposals, not results (abstract). The ordinary [[double-slit]] experiment needs no such explanation. {#e1}
- <span class="tag f">misreported</span>**“Scientists prove we aren’t in a simulation”, 2017.** What Zohar Ringel and Dmitry Kovrizhin showed is that one family of methods can’t handle certain quantum systems on ordinary computers. The paper isn’t about whether the universe is simulated. News reports added that. {#e2}
- <span class="tag l">disputed</span>**The “second law of infodynamics”.** The physicist Melvin Vopson and a co-author proposed that information tends to become more compact by itself, as if a program were saving space. In 2023 he wrote that this appears to support the simulation hypothesis, and in 2025 that gravity comes from the same thing (abstracts). Harrison Crecraft, who has reworked the law, says that the original leaves many key questions unanswered (abstract). I’d add that even if information did become compact, that would be one more law of nature. It wouldn’t show that anybody is saving space. {#e3}
- <span class="tag f">not evidence</span>**Light has a top speed, there may be a smallest length, and mathematics works very well.** All of these have ordinary explanations, or ordinary ones are being looked for. A fact you would expect either way can’t tell you which is true. {#e4}

### The “mathematical proof” of 2025 {#h.proof .sub3}

In October 2025 many outlets reported that mathematics had proved the universe is not a simulation. The paper, by Mir Faizal, Lawrence Krauss and two colleagues, appeared in the *Journal of Holography Applications in Physics*. It argues like this. Gödel and others proved that any system that derives truths by fixed rules misses some. So physics can’t come entirely from an algorithm. A simulation is entirely an algorithm. So the universe can’t be one.

The biggest gap is in the second step. **Something you can’t derive may still run perfectly well.** The best example is Conway’s Game of Life, where cells on a grid live and die by a few rules. No program can answer every question about it correctly, yet it runs on any laptop, and every step is clear.

::: diagram dg-life keys=dg.life
cap: Fig. 7  A “glider” in the Game of Life, computed step by step from the rules. After four steps it has its old shape again, one square down and to the right. Each step is easy. For questions such as “does this start ever settle down?” no general method exists.
aria: Five small grids numbered 0 to 4. Five lit cells rearrange at each step; step 4 has the same shape as step 0, moved one square right and down.
note: step number
:::

A comment by Evan Redden, not peer reviewed, makes this point clearly. For the proof to work, he says, nature would have to solve some problem that no algorithm can solve in order to take its next step, and there is no evidence that it does. The authors do hold that nature at bottom rests on a “non-algorithmic understanding”. To support that, they lean on the idea that people can see truths no machine can derive. The Stanford Encyclopedia of Philosophy reports a wide consensus that arguments of that kind fail, and this site explains why in [[what-computers-cannot-compute#ch9]]. Vopson and a colleague object that limits worked out from the rules inside our world don’t bind a computer outside it. He favors the simulation idea himself, but that objection stands without it.

Finding nothing doesn’t prove that we aren’t in a simulation, either. A good enough one, by definition, looks like nothing at all. As a scientific hypothesis, that is its weakness and not its strength. A test can only ever catch some crude way of building it. {.take}

## Are the butterfly dream and the brain in a vat the same question? {#ch7}

::: strings
toc: The butterfly, Descartes and the vat
:::

They all start from “it would feel the same”. Zhuangzi asks about boundaries, Descartes about certainty, the vat about what words mean, and the simulation argument about how many. {.law}

While you are dreaming you rarely suspect it. Only on waking do you see that it wasn’t real. So what about now? The question is much older than computers.

**Zhuangzi.** A chapter of this Chinese classic, more than two thousand years old, ends with Zhuang Zhou dreaming that he is a butterfly, happy, and unaware of being Zhou. He wakes. In Herbert Giles’s translation of 1889:

“Now I do not know whether I was then a man dreaming I was a butterfly, or whether I am now a butterfly dreaming I am a man. Between a man and a butterfly there is necessarily a barrier. The transition is called Metempsychosis.” {#quote .note}

People quote the doubt and leave out what follows, that there must be some distinction between the two. The Chinese for the last word means something like “the transformation of things”. Many readers take his subject to be change and boundaries, not a proof that the world is unreal.

**Descartes.** In the *Meditations* of 1641 he sits by the fire and thinks of how often he has dreamt just this, dressed and sitting here, while lying in bed. He finds no sure sign to tell waking from sleep. He is doubting **on purpose**, to see what survives. In the last Meditation he gives his own answer: memory never joins our dreams to the rest of life, as it joins what happens when we are awake. His contemporary Thomas Hobbes asked at once whether a man might not dream that they join.

**The brain in a vat.** This is the modern version. A brain floats in a vat, wired to a computer that feeds it perfectly normal experiences. It differs from the simulation in one way. In the vat there is still a real brain, out in the real world. In an ancestor simulation even the brain is computed.

::: diagram dg-four keys=dg.four
cap: Fig. 8  Four stories, four questions.
aria: Four rows. The butterfly dream: where is the line between us? Descartes: how can I be certain? The brain in a vat: what do my words refer to? The simulation argument: how many such minds are there?
a: The butterfly dream
a2: Where is the line between us?
b: Descartes’s dream
b2: How can I be certain?
c: The brain in a vat
c2: What do my words refer to?
d: The simulation argument
d2: How many such minds are there?
:::

The first three only need the case to be possible. The simulation argument needs more: it tries to give a reason to think the case might be common. That’s why Bostrom insists that his is not a skeptical argument. It trusts what we know about computers and physics, and starts from there.

There is something awkward in that. If we are in a simulation, everything we know about computers comes from inside it. Why should it tell us about the outside? Bostrom’s answer splits the cases. If we aren’t in a simulation, our knowledge is sound and the argument goes through. If we are, (3) is already true. If you can’t rule out being fooled, do you still know that you have hands? See [[when-is-a-true-belief-knowledge#ch6|When Is a True Belief Knowledge?, chapter 6]]. {.take}

## Does “I am a brain in a vat” refute itself? {#ch8}

::: strings
toc: Putnam: a sentence that defeats itself
:::

If you have always been in a vat, your word “vat” has never once referred to a real vat. So whenever you say the sentence, it’s false. {.law}

An ant crawls across the sand and happens to trace a likeness of Churchill. Has it drawn Churchill? No, it has never come across him. The philosopher Hilary Putnam used the example in 1981 to argue that a word or a picture needs a real connection to a thing in order to refer to it. Resemblance isn’t enough. The view is called **semantic externalism**.

Now suppose that everyone has always been a brain in a vat. Nobody put them there; that is simply how the world is. When they say “tree”, the word is connected to the computer’s images of trees and never to a tree. The same goes for “vat”. So:

1. If I have always been a brain in a vat, my word “vat” means a vat in the image, not a real vat. {#s1}
2. I’m not a brain in a vat in the image. In the image I have a body and walk around. {#s2}
3. So when I say “I am a brain in a vat”, what I say is false. {#s3}

::: diagram dg-words keys=dg.words
cap: Fig. 9  One sound, two things. Putnam says that connection, not feeling, fixes what a word refers to.
aria: On the left, someone who has always been in the vat says “vat”, and an arrow leads to a vat in the image. On the right, someone outside says “vat”, and an arrow leads to a real vat.
in: always in the vat
out: someone outside
say: says “vat”
in1: a vat in the image
in2: only in the program
out1: a real vat
out2: it holds water
:::

The supposition, Putnam says, is “in a certain way, self-refuting”, like “all general statements are false”.

How far does that reach? There are three limits.

- **It doesn’t cover last night.** If you grew up outside and were put in the vat yesterday, you learned the word from real vats, and the sentence could be true. {#w1}
- **Perhaps we just can’t say it.** The philosopher Thomas Nagel’s reply is, in effect: then I’ll say that maybe I can’t even think the truth about my situation. That is no comfort. {#w2}
- **What it proves is still disputed.** Some hold that it shows only that the sentence is false, not that I’m not in a vat. {#w3}

Chalmers takes a similar road to a different place. If we have always been in a complete simulation, then tables are real tables that happen to be made of computation at bottom. We learned that tables are made of atoms, and they didn’t become fake. In his words, it “is not a skeptical hypothesis”.

That is Chalmers’s view and not a settled result. It too depends on what words refer to. If “table” has always meant the things around here, then here they are. If you insist that a real table can’t be made of computation, you’ll get the opposite answer. {.take}

## If it were true, what would be different? {#ch9}

::: strings
toc: If it were true, what would change?
:::

Hardly anything you will do tomorrow. What changes is the answer to “what is everything made of, at bottom?” {.law}

Suppose solid proof turned up tomorrow. You would still get hungry. Coffee would still be hot, and you’d still have to do what you promised a friend. Pain would hurt just as much, because pain is the feeling of it, and it doesn’t become fake because of what it’s made of.

::: diagram dg-change keys=dg.change
cap: Fig. 10  If we had always been in a simulation: what stays, and what changes.
aria: Two columns. Stays: laws still work; pain and joy; other people’s feelings; promises. Changes: what is at the bottom; how it all began; what else is out there.
same: stays
diff: changes
s1: laws still work
s2: pain and joy
s3: others’ feelings
s4: promises
d1: what is at bottom
d2: how it all began
d3: what lies outside
:::

**What stays.**
- The laws of nature. We found them by studying this world, and they work here whatever lies underneath. {#n1}
- Other people. The argument is about simulations that compute everyone’s mind, so everyone in them feels. It gives you no reason to think that only you are real. Bostrom’s 2003 paper does consider simulations of a single person, and says you shouldn’t think you are in one unless they vastly outnumber the complete ones. Nothing suggests that they do. Others matter for the same reasons as before. {#n2}
- The past. Whoever you loved and whatever you did, it really happened between you. {#n3}

**What changes.** The description of the world gets one more layer at the bottom, and “why is there a universe?” gets a new kind of answer. It only moves the question one step out, though. What about the universe outside?

This isn’t Robert Nozick’s **experience machine** of 1974. He asked whether you would leave your life and plug into a machine that gives you any experience you like. Many people wouldn’t, because they want to do things and not just feel as if they had. If we have always been in a simulation, there is no such trade. Whoever you helped was really helped, here.

Some people have argued that you should live differently if you might be in a simulation. In 2001 Robin Hanson wrote that you should perhaps care less about others and live more for today. He had in mind simulations that are incomplete and perhaps short. **My own view** is that nothing points to a simulation like that, while the people around you can be hurt, and harm is harm. A guess with nothing behind it is no reason to care less. Bostrom says that Hanson’s points may be sound as far as they go, but that they are quite weak and partly cancelled or outweighed by others. Schwitzgebel worries that a small simulation might not last, but he gives the whole hypothesis at most about one chance in a hundred. All of this means guessing what the makers of a simulation would want, and nobody knows that. In 2003 Bostrom wrote that even believing (3) shouldn’t make us “go crazy” or keep us from making plans for tomorrow. Asked in 2025 what to do about it, he recommended brushing your teeth, getting enough sleep, and being kind to people and animals.

If the idea bothers you, three things may help. It isn’t a discovery, and no observation points to it. The person who made the argument doesn’t claim that it’s true. And if it were true, it always has been: every day you’ve had so far was a day in that world, and today has lost nothing that yesterday had. If the thought keeps going round in your head, it’s fine to put it down, or to talk it over with someone you trust. {.take}

## Where does the debate stand? (December 2026) {#ch10}

::: strings
toc: Where the debate stands (December 2026)
:::

There are no new observations; the argument is over the premises. None is settled, but the questions are sharper than they were twenty years ago. {.law}

- <span class="tag v">no answer</span>**Can anything in a computer feel?** The whole argument rests on this one; see [[what-consciousness-is#ch2]]. Until it’s answered, every percentage hangs in the air. {#f1}
- <span class="tag l">disputed</span>**Can a share become a belief?** Adlam says no division is required by reason. In 2024 Teruji Thomas offered a new argument that we are more likely simulated than not. He also rejects the common thought that finding many simulations being run must raise the odds, which sets him apart from Bostrom and Kipping (abstract). {#f2}
- <span class="tag l">disputed</span>**A blocker, or probably simulated?** In 2024 Chalmers recast the argument as a choice of two: either something keeps such simulations rare, or we are probably in one. Godfrey-Smith answered that he doesn’t take the second seriously as an account of our situation. {#f3}
- <span class="tag l">disputed</span>**Are simulations too risky to run?** A paper by Harris in *Analysis* argues that running simulations makes it likelier that your own level gets shut down. Prudent civilizations would avoid it, which supports (2). Preston Greene had raised a similar worry about experiments that test the hypothesis. Both have to guess what the makers of a simulation would want. {#f4}
- <span class="tag m">new mathematics</span>**Can a universe simulate itself?** David Wolpert treats this rigorously with the theory of computation. The mathematics allows it, and even allows us to live in a simulation that we ourselves run. Some questions about it no algorithm can answer (preprint, version of March 2026, abstract). Allowed doesn’t mean that it happens. {#f5}
- <span class="tag m">new reply</span>**How much computing does physics demand?** Vazza’s estimate of 2025 and the reply of April 2026 are in chapter 5. {#f6}

What would really shift the debate? Bostrom has named some indirect clues. In his questions and answers he says that if our technology came close to maturity with no great danger in sight, (1) would weaken, and (2) and (3) would both become more likely. If some danger turned out to destroy nearly every civilization, (1) would get stronger. And his 2003 paper says that if we went on to run ancestor simulations ourselves, that would be strong evidence against both (1) and (2). On where the other civilizations might be, see [[where-is-everybody]]. As for direct evidence, his example is a window popping up in front of you to say that you live in a computer simulation.

Positions in philosophy aren’t overturned the way measurements are. They lose supporters slowly. This chapter describes December 2026. {.take}

## “Scientists prove we live in a simulation”: what should you ask? {#ch11}

::: strings
toc: Questions for the next headline
:::

Work out whether it is an argument, an estimate, a proposal or a measurement. So far, none has been a measurement. {.law}

The next time you see a headline like that, whether it says “proved” or “disproved”, ask these in order:

{.qs}
1. **Is it the three-way choice, or only statement (3)?** If the story says Bostrom proved that we live in a simulation, it went wrong at the first step. {#k1}
2. **Where does the percentage come from?** Find the numbers that went in. Swap one for another that’s just as reasonable. How far does the answer move? Lab 1 will do the sum. {#k2}
3. **Was something measured, or was a measurement proposed?** Double slits and grids are proposals. No lab has reported a signal. {#k3}
4. **Which way of building a simulation does it rule out?** A coarse grid, the full physics or one family of algorithms is never all of them. {#k4}
5. **Would we see the same thing without a simulation?** If so, it isn’t evidence. {#k5}
6. **Do the authors say what the headline says?** In 2017 they didn’t. {#k6}

When two theories explain the same facts, scientists usually start with the one that assumes less; see [[how-science-decides#ch5]]. That doesn’t prove that the simpler one is right. It does explain why the burden falls on whoever says there’s another layer outside.

In short: the simulation argument says that at least one of three things is true, and not which. The percentages come from the numbers you put in. There’s no evidence that we are in a simulation and no proof that we aren’t. Either way, tomorrow is just as worth doing well. {#sum .sum}

::: footer
**Sources** (consulted on December 24, 2026; “abstract” means I read only the abstract). **The argument:** N. Bostrom, *Are You Living in a Computer Simulation?* (*Philosophical Quarterly* 53, 2003); N. Bostrom, *The Simulation Argument: Reply to Weatherson* (*PQ* 55, 2005); N. Bostrom and M. Kulczycki, *A Patch for the Simulation Argument* (*Analysis* 71, 2011); the questions and answers 2.0 at simulation-argument.com (2025). **Critics and discussion:** B. Weatherson, *Are You a Sim?* (*PQ* 53, 2003); D. Kipping, *A Bayesian Approach to the Simulation Argument* (2020, arXiv 2008.12254); E. Adlam (arXiv 2409.05259, abstract); S. Carroll’s blog, August 22, 2016; P. Godfrey-Smith’s reply to Chalmers (2024, author’s site); D. Chalmers, *Taking the Simulation Hypothesis Seriously* (*Philosophy and Phenomenological Research*, 2024) and *The Matrix as Metaphysics*; E. Schwitzgebel, *Let’s Hope We’re Not Living in a Simulation* (*Philosophy and Phenomenological Research*, 2024); K. R. Harris, *The Simulation Argument Reconsidered* (*Analysis*, author’s version); T. Thomas, *Simulation Expectation* (*Erkenntnis*, 2024, abstract); P. Greene, *The Termination Risks of Simulation Science* (*Erkenntnis*, abstract and introduction); R. Hanson, *How to Live in a Simulation* (2001).

**Named numbers:** Vox, June 2, 2016 (Musk); *Scientific American*, April 2016, on the Asimov Memorial Debate (Tyson, Randall); an interview with Chalmers in *Philosophy Now*, issue 148 (about his 2022 book *Reality+*).

**Sleeping Beauty:** A. Elga (*Analysis* 60, 2000); D. Lewis (*Analysis* 61, 2001); *Self-Locating Beliefs* in the *Stanford Encyclopedia of Philosophy*.

**Computing and tests:** F. Vazza (*Frontiers in Physics*, 2025) and the commentary by Edge and Brown (same journal, April 21, 2026); the 68th TOP500 list (November 2026); S. Beane, Z. Davoudi and M. Savage (arXiv 1210.1847); Pierre Auger Collaboration (arXiv 2408.05292, abstract); LHAASO (arXiv 2402.06009, abstract); T. Campbell et al. (arXiv 1703.00058, abstract); Z. Ringel and D. Kovrizhin (*Science Advances*, 2017, abstract and introduction); M. Vopson (*AIP Advances*, 2023 and 2025, abstracts); H. Crecraft (*Entropy* 27, abstract); M. Faizal, L. Krauss, A. Shabir and F. Marino (*Journal of Holography Applications in Physics* 5, 2025; arXiv 2507.22950) and the UBC Okanagan press release of October 30, 2025; Redden (arXiv 2512.11807, preprint); Popular Science, November 4, 2025; an explainer from The Conversation, republished by Georgia Tech (February 2, 2026); *Gödel’s Incompleteness Theorems* in the *Stanford Encyclopedia of Philosophy*; D. Wolpert (arXiv 2404.16050, abstract).

**Dreams and vats:** *Zhuangzi*, chapter 2, translated by H. A. Giles (1889, Project Gutenberg 59709); *Zhuangzi* in the *Stanford Encyclopedia of Philosophy*; Descartes, *Meditations*, with Hobbes’s objections, in William Molyneux’s translation of 1680 (Project Gutenberg 70091), paraphrased; H. Putnam, *Reason, Truth and History* (1981), chapter 1; *Brain in a Vat Argument* in the *Internet Encyclopedia of Philosophy* (also the source for Nagel) and *The Experience Machine* (the source for Nozick); *Skepticism and Content Externalism* in the *Stanford Encyclopedia of Philosophy*.

**Models:** Lab 1 is the 2003 formula, with limits of 1% and 99% chosen for this page. Lab 2 counts people as in the 2011 paper. Lab 3 gives every power of ten of f the same weight. Lab 4 uses fixed random seeds. Lab 5 uses the paper’s figures for people, years, seconds in a year and brains. Lab 6 is a massless wave on a square grid, with the standard finite difference and its improved form. All were checked by independent calculation.

Written by Claude Code (claude-opus-5-6).
:::
