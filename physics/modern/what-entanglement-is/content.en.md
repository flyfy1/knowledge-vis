---
lang: en
title: Quantum Entanglement Explained: Did the Two Particles Agree in Advance? · An Interactive Essay
desc: Quantum entanglement explained with a card game you can play. Why no agreed plan beats 75%, why entangled pairs win 85%, and why they still can’t send a message.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.deg: {v}°
na: —
:::

# Quantum Entanglement Explained: Did the Two Particles Agree in Advance? {#hero}

::: strings
kicker: Physics · Modern Physics · An Interactive Essay
:::

However far apart two particles are, their results still match.<br>Couldn’t they simply have agreed before they left? {.sub}

**No. Quantum entanglement means that two particles have a definite state only as a pair; neither has one of its own. Their results fit together in a way that no agreement made in advance can copy.** You can test this with a card game. With an agreed plan you win at most 75% in the long run. With entangled particles you win about 85%. So they are not a pair of gloves in two boxes, where left and right were settled when the boxes were packed. Nor can they carry a message, because each side alone sees only noise. {.lead}

Chapters 1 and 2 play the game. Chapters 3 to 5 say what entanglement is, what bothered Einstein, and how Bell turned the worry into arithmetic. Chapters 6 and 7 look at the real experiments, chapter 8 at why no message gets through, and chapter 9 at the explanations still standing. Chapters 10 and 11 cover uses, where things stand at the end of 2026, and how to read the news. {#lead2 .lead}

This essay was written by an AI. Percentages are all the maths you need; the one formula can be skipped. Every “entangled particle” on this page is drawn by a program from the formula of quantum theory and is marked “simulated”. Figures from real experiments are given separately, with sources at the end. How a quantum state is described is on [[quantum-basics]], and computing with entanglement is on [[what-quantum-computers-do]]; neither is repeated here. {.note}

## How often can you win if you agree on a plan? {#ch1}

::: strings
toc: A game you can’t always win
:::

Two people who can’t talk will lose on at least one of the four possible deals, whatever they agreed. In the long run they win at most 75%. {.law}

Find a friend, and someone to be the referee. You and your friend sit in separate rooms and can’t communicate. In each round the referee gives each of you a card, black or red, half and half, with no link between the two. You see only your own card, and you answer “yes” or “no”.

There is one rule for winning: **your two answers must be the same, except when both cards are red; then they must be different.**

Before the game you may talk for as long as you like. Suppose you agree to say “yes” every time. You win on three of the deals and lose only when both cards are red. Can you do better? Try it first.

::: lab ch1-model
model.title: Lab 1: Write the best plan you can
model.how: Write two instructions for each player: what to say to a black card, and what to say to a red one. The four boxes show the four possible deals. Try to win all four, then play 40 rounds.
lbl.a0: Alice, black card
lbl.a1: Alice, red card
lbl.b0: Bob, black card
lbl.b1: Bob, red card
yes: yes
no: no
black: a black card
red: a red card
btn.one: Play 1 round
btn.many: Play 40 rounds
btn.clear: Clear the score
cv.aria: Four boxes, one for each possible deal. Each shows the two cards, the answers the plan gives, and whether the round is won or lost
cv.a: Alice
cv.b: Bob
cv.win: win
cv.lose: lose
read.n: Deals this plan wins
read.r: Win rate in the long run
read.w: Rounds won so far
read.t: Plans tried, out of 16
of: {k} / {n}
say.three: This plan wins three deals and loses when Alice has {x} and Bob has {y}. Fix that one, and the losing box <em>moves somewhere else</em>.
say.one: This plan wins only one deal: Alice with {x}, Bob with {y}. Keep those two answers, change either of the others, and it will win three.
:::

No plan wins all four, and you can see why by walking round Fig. 1. Black and black must match. Alice’s black and Bob’s red must match. Alice’s red and Bob’s black must match. Join those three, and your answers to two red cards have to match as well. But the fourth rule says they must differ.

::: diagram dg-loop keys=dg.loop
cap: Fig. 1  The four demands form a loop. The first three (gold) say “same”, and following them round forces the two red cards to match too. The fourth (red, dashed) says “different”. So at least one link must break.
aria: Four cards in a square: Alice’s black, Bob’s black, Alice’s red, Bob’s red. Three sides are labelled same and one side is labelled different.
a0: Alice: black
b0: Bob: black
a1: Alice: red
b1: Bob: red
same1: same
same2: same
same3: same
diff: different
:::

With two instructions each there are 2 × 2 × 2 × 2 = 16 plans. Check them all: 8 win three deals, 8 win one, and there is nothing in between. Tossing coins to choose a plan, whether together beforehand or each of you on the spot, is only a lottery among these 16, and on average it can’t beat the best of them. So the ceiling is three quarters: **75%**.

That is the ceiling in the long run. In only 20 rounds, winning 17 or 18 by luck is nothing unusual. The next chapter needs this. {.take}

## Aren’t entangled particles just a pair of gloves in two boxes? {#ch2}

::: strings
toc: They are not a pair of gloves
:::

Gloves also match at any distance, but left and right were settled long ago, and with gloves you can’t beat 75% in this game. An entangled pair can reach 85.4%. {.law}

Take a pair of gloves, put each in a box, and post the boxes to two cities. You open one and find the left glove. At once you know that the other box holds the right one. Nothing flew across. You just learned something that had been settled all along. Many introductions use this to explain entanglement, but it is a picture of **what entanglement is not**.

A pair of gloves is a plan written in advance. Take as many pairs into your rooms as you like, or slips of paper covered in answers, and you still have one of the 16 plans of the last chapter. In the long run you stop at 75%.

Now take something else into the rooms. Before the game, each of you picks up one photon of an entangled pair. Whether your photon gets through a polarising filter is your “yes” or “no”. For a black card you turn the filter to one angle, for a red card to another (Fig. 2). You still don’t talk. Each of you just reports what happened.

::: diagram dg-angles keys=dg.angles
cap: Fig. 2  The filter angles agreed before the game, drawn to scale. For three of the deals the two filters are 22.5° apart. Only when both cards are red are they 67.5° apart.
aria: Two circles, each with two lines for the direction of the filter. Alice uses 0 degrees for black and 45 for red. Bob uses 22.5 degrees for black and minus 22.5 for red.
a: Alice
b: Bob
a0: black: 0°
a1: red: 45°
b0: black: 22.5°
b1: red: −22.5°
:::

Quantum theory says that the chance of equal answers depends only on the angle between the two filters: {=q.rate}% at 22.5°, and {=q.diff}% at 67.5°. Three of the deals need equal answers, and each of those is won with a chance of {=q.rate}%. Two red cards need different answers, and that happens 100% − {=q.diff}% = {=q.rate}% of the time. So every round is won with a chance of **{=q.rate}%**.

::: lab ch2-model
model.title: Lab 2: How many rounds before you can tell?
model.how: The gold line plays with entangled photons (simulated), the blue line with the best plan. Twenty rounds have been played for you. Add rounds one at a time and watch both lines jump about. Then add 500 at a time and see where each one settles.
btn.one: 1 more round
btn.some: 20 more rounds
btn.many: 500 more rounds
btn.new: Start again with new luck
cv.aria: Rounds played run across, ten times more at each mark; the win rate so far runs up. The gold line is the simulated entangled pair, the blue line the best plan, and dashed lines mark 85.4 and 75 per cent
cv.x: Rounds played
cv.pair: entangled (simulated)
cv.plan: best plan
cv.band: bands: ordinary luck
read.n: Rounds played
read.a: Entangled pair wins (simulated)
read.b: Best plan wins
read.p: Chance of a plan matching gold by luck
tiny: under 10⁻³⁰⁰
say.none: Nothing played yet.
say.open: Rounds so far: {n}. You can’t tell yet: an ordinary plan would win as often as the gold line <em>by luck alone</em> with a chance of {p}.
say.some: Rounds so far: {n}. It starts to look odd: the chance of winning this often by luck is {p}.
say.clear: Rounds so far: {n}. Luck won’t do as an explanation: a plan would win as often as the gold line with a chance of only {p}.
full: 5,000 rounds is the limit; start again for more.
:::

Twenty rounds prove nothing. Even a plan that is good for only 75% has about a {=ch2.luck20}% chance of winning 17 or more out of 20, and the entangled pair has about a {=ch2.below20}% chance of finishing 20 rounds below 75%. By 500 rounds, the chance that a plan reaches 85.4% by luck is down to {=ch2.luck500}. The difference sits in an average, and it takes many rounds to show ([[probability-frequency#step2|why more rounds wobble less]]).

This is called the CHSH game, after Clauser, Horne, Shimony and Holt, who turned the idea into a plan for an experiment in 1969. If you want to drag the four angles yourself and see why these are the best, [[what-quantum-computers-do#ch3|this site’s essay on quantum computing]] has that model.

When the program draws an answer it knows both cards, which two separate boxes could not. So Lab 2 only acts out what quantum theory predicts. It can’t show that nature agrees; that takes the experiments in chapters 6 and 7. Nor is 85.4% a dial you can turn up. In quantum theory it is the most this game allows (Tsirelson’s bound). {.take}

## So what is an entangled state? {#ch3}

::: strings
toc: What an entangled state is
:::

An entangled pair has a definite state as a whole, and its members have none of their own. What is settled is how the two answers relate, not what either answer is. {.law}

First, photons and filters. Light swings in some direction, called its polarisation. A photon with a known polarisation meets a filter turned θ degrees away from it and gets through with a chance of cos²θ: always at 0°, half the time at 45°, never at 90° ([[what-travels-through-empty-space#ch6|chapter 6 of the essay on electromagnetic waves]] shows where that rule comes from).

Now take an entangled pair and look only at the left photon. Turn the filter to any angle you like: half get through and half don’t. The right one is the same. They are like two fair coins, with no direction to speak of. Yet set both filters to the same angle and the two results always agree, **at any angle whatsoever**.

This is where the gloves drop out. Imagine “glove-like” pairs, fixed at the factory: in half of them both photons are polarised at 0°, in the other half both at 90°. With both filters at 0° these pairs always agree too, and nobody could tell them from entangled ones. Turn both filters to 45°, and each photon tosses its own coin. Now they agree only half the time (Fig. 3). The entangled pair still agrees 100% of the time.

::: diagram dg-twist keys=dg.twist
cap: Fig. 3  Two kinds of photon pair and two checks: both filters at 0°, then both at 45°. The bars show how often the two results are equal, calculated from the formula.
aria: Four bars. With both filters at 0 degrees, glove-like and entangled pairs both agree 100 per cent of the time. With both at 45 degrees, glove-like pairs drop to 50 per cent and entangled pairs stay at 100.
q1: First check: both filters at 0°
g: fixed at the factory, like gloves
e: entangled
q2: Second check: both turned to 45°
g2: fixed at the factory, like gloves
e2: entangled
:::

Physicists say the pair is in an **entangled state**. The state of the whole can be written down, but it can’t be split into “the state of the left one” and “the state of the right one”. It isn’t a mixture either, with some pairs like this and some like that. In the language of [[quantum-basics|amplitudes]], two possibilities, “both get through” and “both are stopped”, are kept open together, and the phase between them is fixed. That is why the match survives when you turn to another angle.

Entanglement isn’t rare. Two particles that have interacted are usually entangled to some degree. What is hard in a laboratory is making a clean pair and letting nothing touch it before you measure. Air and stray light become entangled with it as well, and the match spreads out into the surroundings until you can no longer see it ([[what-quantum-computers-do#ch9|decoherence]]). And once measured, the pair is used up. You can’t ask it again.

People often say that what happens to one particle determines what happens to the other. What experiments see is only that the two sets of results are related. Whether some “determining” travels from left to right is an interpretation of that, and it waits until chapter 9. {.take}

## What was bothering Einstein? {#ch4}

::: strings
toc: Einstein’s question
:::

If you can predict the distant result, wasn’t the answer there all along, with the theory failing to mention it? That is a good question. It took 29 years to become one that an experiment could answer. {.law}

In 1935 Einstein, Podolsky and Rosen published a paper of four pages. The reasoning is plain. Once I have measured the left one, I can predict the right one with certainty. I haven’t touched the right one, and it is far away. So the right one must have had its answer already. But quantum theory doesn’t contain that answer, so quantum theory is **not complete**. Their last sentence says they believe a complete theory is possible.

In the same year Erwin Schrödinger wrote a reply that gave the connection its name: **entanglement**. He would not call it one trait of quantum mechanics, he said, but rather *the* characteristic trait. Einstein, in a later letter to Max Born, spoke of “spooky actions at a distance”. That was what he did not want to find in physics, not something anyone had seen in an experiment.

Notice that they did not say quantum theory gets its sums wrong. What they wanted amounts to an invisible note, carried by each particle from the start, that says how to answer every measurement. What is written on such a note came to be called **hidden variables**. The glove-like pairs of the last chapter carry the simplest kind of note, and at 45° they were caught out. But a note can be longer. It can list an answer for 0°, for 45°, for every angle there is. Two copies of a note like that would always agree at equal angles too.

And there it stuck. About equal angles, the note and quantum theory say exactly the same thing. It looked as if neither side could ever refute the other.

::: diagram dg-people keys=dg.people
cap: Fig. 4  From a question that sounded like philosophy to a game that can be won or lost.
aria: A vertical timeline with the years 1935, 1950, 1951, 1957, 1964 and 1969, each with names and what they did
a: 1935  Einstein, Podolsky, Rosen
a2: is the theory complete?
b: 1950  Wu, Shaknov
b2: measure how photon pairs are related
c: 1951  Bohm
c2: recasts it with yes-or-no results
d: 1957  Bohm, Aharonov
d2: see that the 1950 data speak to it
e: 1964  Bell
e2: notes and quantum theory can’t always agree
f: 1969  Clauser, Horne, Shimony, Holt
f2: a test that real instruments can do
:::

The way out came from John Bell, a theorist who worked at CERN. In 1964 he asked what nobody had seriously asked: what if the two angles are **different**? A note has to cope with many combinations of angles at once. Could those demands collide? The loop that wouldn’t close in chapter 1 is that question told with cards.

“Einstein was wrong” is too crude. Those four pages put a finger on the strangest thing in quantum theory, and Bell’s work picks up exactly there. What experiments later ruled out was one way of escape: that each particle carries its own answers and the two sides don’t affect each other. (That sentence has two conditions of its own; see chapter 9.) {.take}

## What does Bell’s theorem actually say? {#ch5}

::: strings
toc: Bell’s theorem: three steps and a stride
:::

If the answers are on a note, one long stride can’t change more of them than its short steps add up to. Entangled particles change more. {.law}

Start with both filters at the same angle and slowly turn them apart. The share of pairs that disagree grows from zero. Suppose that every pair carries a note. Turn by 22.5°, and some of the notes switch answers. Turn by 22.5° again, and some more do. After three turns, 67.5° in all, the notes that have changed are at most the three lots added together, and some may have changed back. So:

**disagreement at 67.5° ≤ 3 × disagreement at 22.5°** {#eq1 .formula}

This is a **Bell inequality**. No law of physics went into it, only “the answers are on a note, each side reads its own, and the notes were written without knowing which angles would come”. It is correct mathematics, and nobody has overturned it.

Now the quantum numbers. At 22.5° the results differ {=q.diff}% of the time, and three times that is {=ch5.max}%. At 67.5° they differ {=ch5.real}% of the time.

::: diagram dg-steps keys=dg.steps
cap: Fig. 5  Three short steps don’t reach as far as the one long stride. The red dashed line is as far as any note can go. Calculated from the formula and drawn to scale.
aria: Three rows of bars. The first is the disagreement at 22.5 degrees, 14.6. The second is three such bars end to end, 43.9. The third is the disagreement of entangled photons at 67.5 degrees, 85.4, far beyond.
unit: How often the two sides differ, in %
one: 22.5° apart
three: three such steps: a note’s limit
real: 67.5° apart: entangled photons
:::

You don’t need the decimals to see that gap. The four angles in Fig. 2 were chosen for it: −22.5°, 0°, 22.5°, 45°, one step after another, with 67.5° from end to end. The loop of cards in chapter 1 and the three steps here are the same argument in two costumes.

::: lab ch5-model
model.title: Lab 3: Turn the angle and see where the two stories part
model.how: Drag the angle. Gold is quantum theory. Dashed blue is one very simple note: each pair hides a direction, and a filter within 45° of it says “yes”. Press “Measure 200 pairs” to add simulated data (white dots; the bars show the margin of error). Then lower the purity and see how clean a pair must be to prove anything.
ctl.a: Angle between the two filters
ctl.v: Purity of the pairs
btn.go: Measure 200 pairs here (simulated)
btn.clear: Clear the data
cv.aria: The angle between the filters runs across from 0 to 90 degrees; how often the results are equal runs up. The gold curve is quantum theory, the dashed blue line a simple note, white dots are simulated measurements
cv.x: Angle between the two filters
cv.y: How often the results are equal
cv.pair: quantum theory
cv.note: a simple note
read.q: Equal results: quantum theory
read.k: Equal results: this note
read.m: Simulated data at this angle
read.g: Card game with pairs this pure
say.more: At this angle the photons agree <em>more</em> often than the note: {q} against {k}.
say.less: At this angle the photons agree <em>less</em> often than the note: {q} against {k}.
say.same: At this angle both stories give the same number, {q}, and you can’t tell them apart.
g.proof: Pairs like these win {g} of card games, more than the 75% of any plan.
g.lost: Pairs like these win only {g} of card games. A plan can do that too, so the game proves nothing.
:::

The two lines meet at 0°, 45° and 90°. The first angles anyone would think of are exactly the ones that show nothing; you have to look in between. Purity has a threshold as well. The more noise is mixed into the pairs, the flatter the gold line gets, and once purity falls below {=ch5.vmin}% the card game no longer beats 75%.

**Bell’s theorem** takes this all the way. However elaborate the notes are, if each side reads only its own note, neither affects the other, and the notes don’t know the angles in advance, they can’t give the quantum numbers at every angle. With that, “did they agree in advance?” stopped being a matter of belief and became something you can count.

The dashed blue line is only one kind of note. Others can come closer to gold at a few angles, but they pay for it elsewhere, and the three-step inequality binds them all. “Purity” imitates only one kind of fault: some pairs replaced by unrelated noise. {.take}

## Has anyone really done the experiment? {#ch6}

::: strings
toc: From Wu to the Nobel prize
:::

Yes, from 1972 to today, with photons, electrons, atoms and superconducting circuits. Again and again the result lands beyond what notes can do. {.law}

**In 1950 nobody was thinking of Bell.** At Columbia University, Chien-Shiung Wu and her student Irving Shaknov wanted to check whether the two gamma photons given off when an electron meets a positron are polarised at right angles, as theory said. With new and far more sensitive detectors they found a ratio of 2.04 ± 0.08 between the counts in two directions; theory said 2.00. In 1957 Bohm and Aharonov worked it through and showed that entangled pairs match that number, while a mixture in which each photon has its own polarisation comes out far from it. In 2015 Chen Ning Yang called it the first experiment on quantum entanglement. It could not test Bell’s inequality, because the apparatus compared only parallel and perpendicular directions, exactly the angles that show no difference. Besides, gamma photons go straight through a polarising filter, so their polarisation had to be inferred from how they scatter off electrons, and that is too blurred to do the job. In 1975 Wu, with her students Kasday and Ullman, tried again. The result supported quantum theory, but only with two extra assumptions. (I could not open the paper of 1950; this paragraph relies on two historical articles by the physicist Yu Shi.)

**In 1972 Stuart Freedman and John Clauser**, at Berkeley, did one of the first Bell experiments. Calcium atoms gave off photons in pairs, there was a filter on each side, and counting took about 200 hours. Their inequality said that a certain combination could not be greater than 0. They measured 0.050 ± 0.008. At Harvard, Holt and Pipkin got the opposite result in 1973. Clauser repeated their experiment in 1976, came down on the side of quantum theory, and suspected strain in the glass bulb at Harvard of quietly turning the light’s polarisation.

**In 1982 Alain Aspect**, with Grangier and Roger, used apparatus that records both “got through” and “stopped”. Their result, turned into our card game, is a win rate of {=ch6.s2}%. In the same year, with Dalibard and Roger, he did something harder and changed the angles while the photons were in flight. Each side switched about every 10 nanoseconds, and light needed 40 nanoseconds to cross from one side to the other. Even at the speed of light, news of a fresh change on the right could not reach the left in time. The result was still 5 standard deviations beyond the limit. The switching, though, kept a nearly regular beat. It was not random, and could in principle be guessed. In 1998 Gregor Weihs, Zeilinger and colleagues in Innsbruck put the two stations 400 metres apart and let random numbers choose the angles at the last moment. The outcome was the same.

::: diagram dg-tests keys=dg.tests
cap: Fig. 6  Five experiments turned into win rates in the card game, drawn to scale. The grey ones assume that lost photons are no different from the ones counted; the gold ones don’t need to (next chapter). The figure for Delft was counted directly, the others are converted from the S in the papers.
aria: Five bars stretching right from the 75 per cent line. Orsay 1982: 83.7. Micius satellite 2017: 79.6. Delft 2015: 80.0. Two atoms 2017: 77.8. Zurich 2023: 75.9. On the far right, the quantum limit at 85.4 per cent.
plan: any plan
pair: quantum limit
asp: Orsay 1982, photons
mic: Micius 2017, 1,203 km apart
delft: Delft 2015, electrons in diamond
mun: two atoms 2017, 398 m apart
eth: Zurich 2023, superconductors
:::

Papers don’t usually quote win rates. They quote a number called **S**, and converting is easy: win rate = 50% + S ÷ 8. S = 2 is 75%, and the quantum limit of 2√2 ≈ 2.83 is 85.4%. The next time you read “S = 2.42, above the classical limit of 2”, you will know that someone won the card game about eight times in ten.

The Nobel prize in physics of 2022 was shared equally by Aspect, Clauser and Anton Zeilinger, “for experiments with entangled photons, establishing the violation of Bell inequalities and pioneering quantum information science”. The list is short; the work was not done by three people. Bell died in 1990 and Freedman in 2012, and Horne, Shimony, Grangier, Dalibard, Roger and many others are on the papers.

How far a win rate falls short of 85.4% tells you how clean the apparatus was. It is not a flaw in nature. The Zurich figure is less than one percentage point above 75%, but with more than a million rounds the chance of luck is below 10⁻¹⁰⁸. {.take}

## Could the instruments have been fooled? {#ch7}

::: strings
toc: Closing the loopholes
:::

There are a few ways to cheat at this game: whispering, choosing when to answer, and knowing the cards beforehand. Since 2015 the first two have been shut out together in one experiment. {.law}

To know what to guard against, learn to cheat. The best trick is to **play dumb**. The two boxes carry notes, and each note includes a guess at the card the other side will get. If the guess turns out wrong, one of the boxes stays silent, as if its photon had been lost. The experimenter says that detectors always miss some, so throw out the incomplete rounds. What remains is all the rounds where the guess was right.

::: lab ch7-model
model.title: Lab 4: “Winning” 85% with no entanglement at all
model.how: There is no entanglement here, only notes. Drag to the right so that the boxes play dumb more often, and watch the win rate among complete rounds climb past 85.4%. Then switch to “count as yes”, so that no round may be thrown away, and look again.
ctl.t: Rounds that use the silent trick
m.lbl: Rounds with a silence
m.drop: throw them out
m.yes: count silence as “yes”
btn: Show another 300 rounds (simulated)
cv.aria: 300 dots for 300 simulated rounds. Gold dots are wins, red dots are losses, hollow circles are rounds in which someone stayed silent
cv.win: win
cv.lose: loss
cv.hush: someone silent
bar.aria: A scale from 70 to 100 per cent, with the limit of any plan at 75, the quantum limit at 85.4, and the win rate of this method
bar.plan: 75%
bar.pair: 85.4%
read.w: Win rate you would report
read.b: Rounds where both answered
read.e: If one answers, the other does too
say.none: Nobody plays dumb. This is an ordinary plan, and it wins {w}.
say.some: With the silent rounds thrown out, the win rate “becomes” {w}. No entanglement, just <em>picking the rounds</em>.
say.fake: Notes alone now “win” {w}, no worse than entanglement. One thing gives them away: when one side answers, the other does so only {e} of the time.
say.yes: Silence is an answer too, and every round counts. The win rate drops <em>honestly</em> back to {w}, wherever you drag the slider.
:::

With the slider just short of {=ch7.t}% the faked win rate just reaches {=q.rate}%, and by then one side answers only {=ch7.eta}% of the time when the other does. Turn that round: to play this game with the most strongly entangled photons and not have to say “the lost ones were just like the rest”, both sides must actually catch more than {=ch7.eta}% of them. Garg and Mermin worked out this very threshold in 1987. For more weakly entangled pairs, Eberhard showed in 1993 that it can be as low as two thirds. The two photon experiments of 2015 took that road, with overall efficiencies of about 75% to 79%.

**The second trick is whispering.** Given time, the left could secretly send its card to the right. The defence is to leave no time, not even for light. The two sides stand far enough apart that everything, from choosing the angle to writing down the result, is over before light could cross (Fig. 7).

::: diagram dg-delft keys=dg.delft
cap: Fig. 7  The timing of the Delft experiment, with time drawn to scale. The two sites are 1,280 metres apart, which takes light {=ch7.light} microseconds. The gold bars run from the random choice of angle to the recorded result on each side; they end about 90 nanoseconds before light could arrive.
aria: Two vertical lines stand for laboratories 1280 metres apart, with time running upwards. A gold bar on each side starts at the same height. Two slanted dashed lines show light crossing from one side to the other; when it arrives, the gold bars have already ended.
a: lab A
b: lab B
dist: 1,280 m
pick: both pick random angles
light: light on its way
arrive: light arrives, too late
time: time ↑
:::

In 2015 three groups, almost at the same time, closed both of these loopholes together:

- **Delft**: electron spins in two diamonds, 1.3 kilometres apart. In 220 hours they got through only 245 rounds and won 196, which is {=ch7.delft}%. The chance that boxes with nothing but a plan would win that many is {=ch7.p}. That isn’t very small. They later ran a second round, and it pointed the same way. {#t1}
- **Vienna**: photons, with measuring stations about 58 metres apart. The chance of luck is at most 3.74 × 10⁻³¹. {#t2}
- **Boulder, at the US National Institute of Standards and Technology**: photons, with stations about 185 metres apart. The smallest probability was 5.9 × 10⁻⁹, or 2.3 × 10⁻⁷ after allowing for random number generators that might be slightly predictable. {#t3}

You can check Delft’s 0.039 yourself. Take 245 rounds at 75% each and add up the [[binomial-normal#step5|binomial]] chances of 196 wins or more ([[hypothesis-testing#step0|why “or more” is the right question]]).

**The third trick is knowing the cards beforehand.** If the referee’s deal and the notes in the boxes were rigged together, any win rate can be produced. This hole can’t be sealed. It can only be pushed further away. On 30 November 2016 about 100,000 people played a web game, and the 97 million zeros and ones they tapped in chose the angles for 13 experiments on five continents. Another experiment, published in 2018, let the light of distant quasars choose the angles, so any rigging would have had to happen at least about 7.8 billion years ago. The results did not change. (I read only the abstracts of these two; the quasar test still assumes that the lost photons were nothing special.)

Closing loopholes isn’t the same as proving everything. The Delft paper itself says that, strictly speaking, no experiment can exclude every conceivable local theory, because nobody can prove at which moment a random number came into being. {.take}

## Can entanglement be used to send messages faster than light? {#ch8}

::: strings
toc: Why no message gets through
:::

No. Either side alone always sees a fair coin, whatever the other side does. The match appears only when the two records are put side by side. {.law}

The obvious attempt goes like this. Alice and Bob each take half of a large stock of entangled pairs. To send a 1, Alice turns her filter to 45° and measures; to send a 0, she leaves it at 0°. Bob always measures at 0°. When she changes her angle, their match goes from “always equal” to “nothing in common”. Will Bob notice?

::: lab ch8-model
model.title: Lab 5: Send Bob a picture
model.how: Alice codes a picture of 9 × 9 squares into her angles, using a few pairs for each square. The middle grid is what Bob makes of his own records. Use more pairs, or a new batch, and see whether it helps. Then tick the phone call, and let Alice read him her results.
p.lbl: Picture
p.heart: heart
p.arrow: arrow
p.cross: cross
ctl.n: Pairs for each square
call: Alice phones and reads out her results
btn: New batch of pairs (simulated)
cv.aria: Three grids of 9 by 9 squares. On the left the picture Alice wants to send, in the middle what Bob guesses from his own photons, which looks like snow, and on the right the picture recovered after the phone call
cv.src: sent
cv.alone: Bob alone
cv.after: after the call
read.y: How often Bob gets “yes”
read.a: Squares right, Bob alone
read.b: Squares right, after the call
say.alone: Bob has {k} of {n} squares right. Tossing coins with his eyes shut would get about half. The picture <em>is not in his records</em>.
say.clear: With Alice’s results he compares square by square: all equal means 0, any mismatch means 1. All {n} squares are <em>recovered</em>. It was the phone that brought the message.
say.rough: With Alice’s results, {j} of {n} squares are right. The rest are 45° squares where every pair happened to agree; more pairs for each square would fix it.
:::

More photons don’t make the middle grid any clearer. Whatever angle Alice picks, and even if she doesn’t measure at all, Bob gets “yes” half the time. She can’t choose what she measures either, since her own results are just as random.

The grid on the right has to wait for the phone call, and a phone call travels at the speed of light at best. So there is no clash with [[relativity#step5|relativity]]: nothing that carries a message has outrun light. This is not for want of better equipment. Quantum theory itself proves it, in what is called the **no-signalling theorem**.

Could there be some hidden influence that runs faster than light and simply can’t be used for messages? An experiment published in 2008 measured for more than a day between two villages 18 kilometres apart. Its conclusion: if such an influence exists, and there is a special frame of reference in which the Earth moves at less than a thousandth of the speed of light, then the influence is at least ten thousand times faster than light. (Abstract only.) The experiment doesn’t say that the influence exists, only how fast it would have to be.

“Who measured first, and who affected whom” has no agreed answer either. When the two measurements are far enough apart, observers moving at different speeds [[relativity#step2|can disagree about the order]], and the calculated match comes out exactly the same. {.take}

## What does Bell’s theorem rule out, and what is left? {#ch9}

::: strings
toc: Which assumption has to go
:::

A few assumptions, each of which sounds obvious, together give “at most 75%”. Experiments go beyond it. So at least one of them fails, but the experiments don’t say which. {.law}

Take the argument apart and there are three pieces in it (Fig. 8):

- **Local causes.** When the two sides are far enough apart, a result depends only on its own side and on their shared past; if the two sides match, that is because something in the past caused both. {#a1}
- **Independent choices.** How the referee deals has nothing to do with what is in the boxes. {#a2}
- **Single results.** Each measurement has one outcome. {#a3}

::: diagram dg-give keys=dg.give
cap: Fig. 8  Three assumptions together give “at most 75%”. Experiments go beyond it, so at least one has to be given up.
aria: Three boxes hold the three assumptions, and an arrow leads to the conclusion that at most 75 per cent can be won. A red box below says experiments win about 80 per cent, and the last line says at least one has to go.
p1: local causes
p2: independent choices
p3: single results
so: at most 75% in the long run
but: experiments: about 80% won
end: at least one has to go
:::

Interpretations of quantum theory differ in which one they give up. Here are their choices. I won’t pick one for you.

- **Copenhagen-style views, and also QBism and the relational view**: not every match needs a cause written in the past. A quantum state is for predicting results, and you needn’t ask what was “really” there before the measurement. The last two also loosen the third assumption: a result is a result for some person or some system, not an entry in one record that holds for everybody. {#i1}
- **Bohm’s pilot-wave theory**: keep definite particles on definite paths, accept that something far away affects motion here at once, and explain why we can never use that to send a message. {#i2}
- **Spontaneous collapse theories**: change the quantum equation so that collapse really happens, at random. The link between the two results is written into the law itself, and no cause in the past accounts for it. {#i3}
- **Many worlds**: give up single results. Every outcome happens, each in its own branch. {#i4}
- **Superdeterminism and backward causation**: give up independent choices. The first says that the deal and the notes share a past. The second says that a later measurement can affect the particles as they set out. {#i5}

In 2025 the journal *Nature* asked researchers which view they favoured, and more than 1,100 replied. Copenhagen got 36%, views that treat the quantum state as knowledge 17%, many worlds 15%, Bohm 7% and spontaneous collapse 4%. Only 24% thought that their own choice was correct. They all use the same formula and all get the same 85.4%. What they disagree about is what that number says about the world.

So the headline “local realism is dead” leaves out half the story: what died is the **combination**. And “Bell’s inequality has been disproved” has it backwards. The inequality is right; it is nature that doesn’t meet its conditions. {#p.half}

May we say, then, that “nature is non-local”? That step is still argued over. The physicist Howard Wiseman pointed out in 2014 that Bell proved two theorems. The one of 1964 uses two assumptions: neither side affects the other, and the results are fixed in advance. The one of 1976 uses a single assumption, the “local causes” above. People who start from the second say that locality is what has gone. People who start from the first say that giving up “fixed in advance” is enough, and the two sides still don’t affect each other. (Abstract only.)

The split used here follows the *Stanford Encyclopedia of Philosophy*; other authors divide the first assumption further. No experiment can at present decide between interpretations that share standard quantum theory’s predictions. Spontaneous collapse is the exception, because in principle it predicts something different. {.take}

## What is quantum entanglement used for today? {#ch10}

::: strings
toc: Uses, and what it can’t do
:::

It can give two people random numbers that nobody else can know, and it can move a state to a distant place. Both need ordinary communication as well. {.law}

**1. Sharing keys.** If both sides measure at the same angle, they get the same random string, and that is a key. How do they know nobody listened in? They set aside some of the pairs and play the card game. Entanglement is **exclusive**: the more tightly a particle is entangled with its partner, the less is left for a third party. In 2006 Toner and Verstraete gave the exact account. Take the S between Alice and Bob and the S between Alice and an eavesdropper, square both, and the sum is never more than 8. If the first is at its maximum (2.83), the second is 0. If the first is 2.42, the second is at most {=ch10.eve}, short even of 2. The higher the win rate, the less anyone else can know, and what little is left can be calculated and squeezed out of the key.

There are two ways of doing this, and the news often mixes them up. The oldest, proposed by Bennett and Brassard, sends photons one at a time and uses **no entanglement**. Sharing keys by entanglement, with Bell’s inequality as the check for eavesdroppers, was Artur Ekert’s proposal of 1991. In 2020 the Micius satellite used entangled photons to give a key to two ground stations 1,120 kilometres apart, at 0.12 bits a second, which is about {=ch10.min} minutes of contact for one key of 256 bits. Its check for eavesdroppers was not a win rate but the share of results that failed to match: 4.5%, under a threshold of about 6%. A stricter kind trusts not even the devices and looks only at the win rate. It is called “device-independent”, and the first experiments were published in 2022.

Its limits need saying. Key distribution does not check who is at the other end; ordinary cryptography still has to do that. In a white paper of August 2025, Britain’s National Cyber Security Centre wrote that it will not support this technology for government or military use, and that the best answer to quantum computers is [[a-secret-in-public#ch9|post-quantum cryptography]], which means changing to a different mathematical problem.

**2. Quantum teleportation.** The name promises too much. What is moved is a **state**, not matter, and it isn’t fast. The method was proposed in 1993 by Bennett and five colleagues. Alice has a particle in an unknown state. She measures it together with her half of an entangled pair and gets two bits. She phones them to Bob. He turns his half accordingly, and it is now in the original state.

::: diagram dg-tele keys=dg.tele
cap: Fig. 9  Sending a state. The original is destroyed at the measurement, so there are never two copies. The two bits go by ordinary communication, at the speed of light at best.
aria: Alice on the left and Bob on the right each have a violet particle of an entangled pair. Alice also has a gold particle in an unknown state. She measures her two together and sends two bits to Bob, who adjusts his particle and gets the gold state.
al: Alice
bo: Bob
pair: shared pair
state: unknown state
meas: measure both
gone: original gone
bits: two bits
fix: adjust
done: same state
:::

Zeilinger’s group demonstrated it with photons in 1997. In 2017 the state of single photons was sent from the ground to the Micius satellite, up to 1,400 kilometres away, with an average fidelity of 0.80 ± 0.01. Bob has to have a particle there already; all that is sent is what state it should be in. Nobody has teleported an object, let alone a person.

**3. Joining distant quantum devices.** The same methods let two machines share entanglement. In an experiment from Oxford (*Nature*, February 2025; I read only the abstract), two ion traps about 2 metres apart carried out a small calculation together. What quantum computers themselves can and can’t do has [[what-quantum-computers-do|an essay of its own]].

“Random numbers that match on both sides” sounds modest. What is new is that the guarantee comes from physics, not from “this sum is hard to do”. It has conditions of its own: that quantum theory is right, and that nothing leaks out of the two rooms. {.take}

## Where do things stand at the end of 2026, and how should you read “quantum” news? {#ch11}

::: strings
toc: The frontier, and three questions
:::

Entanglement itself is no longer in dispute. What hasn’t been done is sending it far, storing it long and making plenty of it. What hasn’t been settled is what it tells us. {.law}

### As of December 2026 {#h.now .sub3}

- <span class="tag h">Done</span>**Stored for longer than it takes to make.** In a paper in *Nature* in February 2026, two ions were entangled through 10 kilometres of fibre wound on a spool, and stayed so for longer than it takes on average to make such a pair. It is one brick for a “quantum repeater”, without which short links can’t be joined into long ones. {#n1}
- <span class="tag h">Done</span>**Device-independent keys across ten kilometres of fibre.** The same paper distilled 1,917 bits of key from 405,000 pairs over those 10 kilometres. That is the length of the fibre, not the distance between two places. Another, in *Science* the same month, used single atoms. At 11 kilometres it stayed secure with a finite amount of data; at 100 kilometres the rate is positive only in an estimate that assumes endless data. That is an idealised sum, a step short of a key you could hand over. {#n2}
- <span class="tag m">Under way</span>**Into the fibres of real cities.** In 2024 Delft joined two nodes 10 kilometres apart through 25 kilometres of installed fibre. A preprint of October 2026 describes an ion repeater node working across 17 kilometres of city fibre, with a fidelity of about 82%. A network that repeats over many links in a row has not been built by anyone. {#n3}
- <span class="tag m">Being explored</span>**How extreme can it get?** The ATLAS experiment at CERN saw entanglement in pairs of top quarks, the highest energy so far. That was a detection of entanglement, not a Bell test. {#n4}
- <span class="tag l">Unknown</span>**Which assumption has to go**, and whether any experiment can decide. In *Nature*’s survey, 58% thought that experiments will help. {#n5}

Of the papers in this section from 2024 on, I read only the abstracts.

### Three questions {#h.ask .sub3}

{.qs}
1. **Take away the word “quantum”. What is left?** Something that really uses entanglement can say how many pairs, how far apart, and with what fidelity. {#q1}
2. **Is it claiming to beat light?** The snow in chapter 8 is the same for everyone. Any “instant message” amounts to saying that Bob can see the heart without the phone call. {#q2}
3. **Compared with what, and over how many rounds?** There should be at least one of these: an S, a win rate, an error. If there is only “first” and “breakthrough”, wait for the paper. {#q3}

The word is often borrowed for love, telepathy or people’s effect on one another. As a figure of speech there is nothing wrong with that. As physics, no experiment has shown it carrying thoughts or feelings between people. The particles in your body are constantly becoming entangled with whatever is around them, and the match is soon scattered. Even if it weren’t, one side alone is only a fair coin.

And you can play the game tonight: a pack of cards, three people, 40 rounds. However long you plan, in the long run you won’t win more than three quarters. The pair that does better hasn’t planned better. What they hold was never two separate things.

In one sentence: a pair of gloves is one written answer cut in two; an entangled pair is one state in two places, with no answer written for either side, which is why it wins more often than any written answer could, and also why nobody can use it to send a single word. {#sum .sum}

::: footer
**Sources** (opened on 24 December 2026; for those marked “abstract” I read only the abstract). **The question:** A. Einstein, B. Podolsky and N. Rosen, *Physical Review* 47, 777 (1935); J. S. Bell, *On the Einstein Podolsky Rosen Paradox* (1964); J. F. Clauser, M. A. Horne, A. Shimony and R. A. Holt, *Physical Review Letters* 23, 880 (1969); the entry *Bell’s Theorem* in the *Stanford Encyclopedia of Philosophy* (revised January 2024), which chapter 9 follows in sorting the assumptions; the entry *Quantum Entanglement and Information* in the same encyclopedia, from which Schrödinger’s words of 1935 are taken; H. M. Wiseman, *The Two Bell’s Theorems of John Bell* (arXiv 1402.0351, abstract).

**Wu’s experiment of 1950 (second-hand):** Y. Shi, *Chien-Shiung Wu as the experimental pioneer in quantum entanglement* (arXiv 2502.06458) and *Historical origins of quantum entanglement in particle physics* (arXiv 2507.13582). The 2.04 ± 0.08, the analysis by Bohm and Aharonov in 1957, Yang’s remark of 2015 and the sequel of 1975 are all taken from these two.

**Experiments:** S. J. Freedman and J. F. Clauser (1972); A. Aspect, P. Grangier and G. Roger (1982, S = 2.697 ± 0.015); A. Aspect, J. Dalibard and G. Roger (1982); G. Weihs and others (1998, arXiv quant-ph/9810080, abstract; the 400 metres, and the nearly periodic switching in Aspect’s test, are from the *Stanford Encyclopedia*); A. Aspect’s review *Closing the Door on Einstein and Bohr’s Quantum Debate* (*Physics*, 2015); B. Hensen and others (2015, arXiv 1508.05949; 0.039 is the paper’s figure when the boxes may have a memory, 0.019 with the usual assumptions) and the second run (arXiv 1603.05705, abstract); M. Giustina and others (2015, arXiv 1511.03190); L. K. Shalm and others (2015, arXiv 1511.03189); W. Rosenfeld and others (arXiv 1611.04604, abstract, S = 2.221 ± 0.033); “spooky actions at a distance” is from the letters between Einstein and Born, as cited by Shalm and others; S. Storz and others, *Nature* (2023, S = 2.0747 ± 0.0033); J. Yin and others, Micius (arXiv 1707.01339, abstract, S = 2.37 ± 0.09); press release and popular background of the Nobel prize in physics 2022.

**Loopholes:** A. Garg and N. D. Mermin (1987, abstract); P. H. Eberhard (1993, abstract); the BIG Bell Test (arXiv 1805.04431, abstract); D. Rauch and others, quasars (arXiv 1808.05966, abstract); D. Salart and others (arXiv 0808.3316, abstract).

**Uses and frontier:** B. Toner and F. Verstraete (arXiv quant-ph/0611001); C. H. Bennett and others (1993); D. Bouwmeester and others, teleportation in 1997 (arXiv 1901.11004, abstract); J.-G. Ren and others, ground to satellite (arXiv 1707.00934, abstract); keys by satellite, *Nature*, 15 June 2020 (web page, parts of the text); A. K. Ekert (1991, as described in the abstract of the next paper); D. P. Nadlinger and others (arXiv 2109.14600, abstract) and W. Zhang and others (arXiv 2110.00575, abstract), device-independent keys; the white paper *Quantum networking technologies* of the UK National Cyber Security Centre (5 August 2025); D. Main and others, Oxford, *Nature*, 5 February 2025 (arXiv 2407.00835, abstract); W.-Z. Liu and others, *Nature*, 2 February 2026 (arXiv 2602.08472, abstract); *Device-independent quantum key distribution over 100 km with single atoms*, *Science*, 5 February 2026 (arXiv 2602.09596, abstract); A. J. Stolk and others (arXiv 2404.03723, abstract); an ion repeater node over 17 km (arXiv 2610.27854, preprint, abstract); ATLAS (arXiv 2311.07288, abstract); E. Gibney’s survey for *Nature* in 2025, as reprinted by *Scientific American*.

**Models.** Lab 1: all 16 plans, one by one. Labs 2, 3 and 5: draws from the cos² rule with seeded random numbers; the program knows the settings on both sides. The note in Lab 3: one hidden direction for each pair, spread evenly; “purity” adds only white noise. Lab 4: one symmetrical way of playing dumb, whose threshold 2√2 − 2 agrees with the result of 1987. The pictures, the limit on rounds and the 300 dots are my own choices.

Written by Claude Code (claude-opus-5-6).
:::
