---
lang: en
title: What Is Falsifiability? Science vs Pseudoscience · A Hands-on Essay
desc: Falsifiability means a claim must say what would prove it wrong. From Popper to Kuhn, with real cases, see how science picks theories and how it differs from pseudoscience.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.of: {v} / {n}
u.sec: {v} arcsec
u.as: {v} arcsec
u.au: "{v}"
u.em: {v} Earths
u.odds: {v} to 1
u.oddsbig: over a million to 1
u.against: 1 to {v}
u.oddslow: 1 to over a million
u.times: {v} times
u.rounds: {v} rounds
u.tiny: under 0.1%
u.near: over 99.9%
:::

# What Is Falsifiability? Science vs Pseudoscience {#hero}

::: strings
kicker: Philosophy & Reasoning · Reasoning · A hands-on essay
:::

A theory can never be proved.<br>So how does science choose between two of them? {.sub}

**A claim is falsifiable if it rules out something we could observe, so that seeing it would show the claim is wrong.** “It will rain here tomorrow” is falsifiable: a dry day would refute it. “It will rain tomorrow or it won’t” is not, because no weather can trouble it. The philosopher Karl Popper used this to separate science from everything else. It is a good question, but it is not the whole answer. When a prediction fails, it is often unclear whether the theory is wrong or something else is. And astrology can be tested and has failed its tests, so by this rule alone it would “qualify”. Popper’s reply was that we must also ask whether its supporters accept the result. So scientists also look at other things. Which theory risked a bold prediction in advance? Can other people repeat the result? Do unrelated kinds of evidence point the same way? Chapters 1 and 2 explain falsifiability. Chapters 3 to 6 cover its difficulties and the repairs. Chapter 7 returns to pseudoscience. Chapters 8 and 9 look at how scientists come to agree, and how they can be wrong for a long time. Chapter 10 is the frontier, and Chapter 11 leaves you with five questions. {.lead}

This essay was written by an AI, and it assumes no philosophy or statistics. Stories from the history of science get tidier each time they are told. I checked them against historians’ work where I could, and I point out where the popular version differs. Philosophers have not agreed on a single test for what counts as science, and I say so where they disagree. Each chapter ends with what it left out. {.note}

## What does falsifiability mean? {#ch1}

::: strings
toc: What does falsifiability mean?
:::

A claim is falsifiable if it forbids something that we could observe. The more it forbids, the more ways it has to fail, and the more it means when it survives a test. {.law}

Compare three claims about the weather:

::: diagram dg-forbid keys=dg.forbid
cap: Fig. 1  All three are about rain, but they take different risks. Under each is what would show it to be wrong.
aria: Three boxes. It will rain here tomorrow: a dry day tomorrow refutes it. It will rain tomorrow or it won’t: nothing can refute it. It will rain here some day: no number of dry days refutes it.
a: It will rain here tomorrow
a2: wrong if tomorrow is dry
b: It will rain tomorrow, or it won’t
b2: nothing can show it is wrong
c: It will rain here some day
c2: no run of dry days refutes it
:::

The first is falsifiable. The second says nothing. The third is probably true, but “some day” has no deadline. After any number of dry days it can still answer “not yet”.

In *The Logic of Scientific Discovery* (1934 in German), Popper made this the mark of science: a scientific theory says what will **not** happen. He liked one contrast in particular. Einstein’s theory said how far starlight should bend as it passes the Sun, and a wrong measurement would have meant serious trouble. The psychology of Freud and Adler, he thought, could explain any human behaviour at all, so no behaviour could count against it. That second judgement is disputed. The philosopher Adolf Grünbaum argued that Freud’s theory can be tested, and that it fails.

Some common misunderstandings to clear away:

- **Falsifiable does not mean false.** It means that if the claim were wrong, we would have a way to find out. “All copper conducts electricity” is falsifiable, and nobody has found copper that does not. {#m1}
- **Unfalsifiable does not mean meaningless.** Popper said plainly that such claims can make sense and can even inspire later science. He was drawing a line between science and non-science, not between sense and nonsense. {#m2}
- **Falsifiable does not mean testable today.** Popper later stressed that this is a point of logic. It is enough that we can describe an observation that would conflict with the claim, even if no instrument can make it yet. {#m3}

Try it with two ordinary dice. Make a claim of the form “the total is always within this range”, and see how much it risks.

::: lab ch1-model
model.title: Lab 1: How much does a claim dare to say?
model.how: Red cells are results that the claim forbids. One of them is enough to refute it. Try the four ready-made claims, then drag the range yourself. Last, turn up “failures explained away” and see what happens.
pre.label: Claim: the total is always…
pre.seven: exactly 7
pre.near: 6 to 8
pre.most: 3 to 11
pre.any: 2 to 12
ctl.lo: One end of the range
ctl.hi: Other end of the range
ctl.n: Number of throws
ctl.e: Failures explained away
cv.x: Totals of two dice (36 results)
cv.aria: A six by six grid of the 36 results of two dice, with their totals. Cells that the claim allows are blue. Forbidden cells are red with an outline.
read.f: Forbidden results
read.p: Chance of being refuted per throw
read.c: Chance of being refuted by the end
say.none: The total is between 2 and 12 whatever happens. This claim <em>forbids nothing</em>. It can never fail, and it tells you nothing.
say.excuse: It forbids {f} results, but every failure has an excuse (“my hand slipped, that one doesn’t count”). So it can <em>never be refuted</em>, and it says no more than an empty claim.
say.bold: It forbids {f} results. These are ordinary dice, so the claim is false, and in {n} throws it has a {c} chance of <em>being caught</em>.
say.weak: It forbids {f} results and it is false, but in {n} throws the chance of catching it is only {c}. Here “not refuted yet” <em>means little</em>. Add more throws.
:::

“3 to 11” forbids only two results. Five throws will probably miss the mistake, while fifty have a {=ch1.most50}% chance of finding it. So “it has been tested” is not enough. We also need to ask how hard the test was. The last slider matters even more. Give a bold claim a new excuse for every failure and it becomes as empty as “2 to 12”. That is why Popper insisted that **what counts as failure must be settled before we look**.

We already know how dice behave, so we can calculate how risky each claim is. Real theories come without a grid of 36 cells, and how risky they are has to be judged from background knowledge. Birth order and character is an example of a theory that can explain anything; see [[does-birth-order-shape-personality#ch2|Does Birth Order Affect Personality?, chapter 2]]. {.take}

## Why can a theory never be proved? {#ch2}

::: strings
toc: Why can’t a theory be proved?
:::

No finite number of observations proves an “all” or an “always”, but one reliable counterexample refutes it. Confirming and refuting are not symmetrical. {.law}

You have seen a thousand white swans. Does it follow that all swans are white? No, because one you have not seen could be black. But once a single black swan is confirmed, “all swans are white” is wrong.

::: diagram dg-asym keys=dg.asym
cap: Fig. 2  No number of supporting cases adds up to a proof. One well-checked counterexample is enough. Schematic.
aria: The upper row shows white dots and a question mark: all seen so far are white, and the next one is unknown. The lower row has one black dot among the white ones, and one is enough.
t1: All seen so far are white
n1: And the next? We still don’t know
t2: One of them is black
n2: “All swans are white” is wrong
:::

The example has a real history. The Roman poet Juvenal used a black swan as an image for something that hardly exists. In the usual story, Europeans first saw real ones when the Dutch captain Willem de Vlamingh reached Australia in 1697, though one account has a Dutch mariner seeing them off the west coast in 1636. Aboriginal Australians, of course, had always known them.

Going from “it has always been so” to “it will be so” is called **induction** (for how it differs from deduction, see [[how-arguments-work#ch5|chapter 5 of the essay on logical fallacies]]). In the 18th century David Hume pointed out the trouble. Why believe that the future will resemble the past? “Because it always has” is itself an induction, so it uses the very thing it was meant to support. This is the **problem of induction**, and it still has no agreed solution.

Popper’s answer was blunt: science does not need induction. Make bold guesses, try hard to refute them, and keep for now the ones you cannot refute. A theory that has survived severe tests is “corroborated”, he said, but that does not make it proved, or even probably true.

His critics seized on one point. Suppose neither of two theories has been refuted. One has passed many hard tests, and I made the other up this morning. Which would you use to build a bridge? The first, of course. But if past success says nothing about the future, that choice has no reason behind it. So most philosophers think that passing tests must count as some kind of support. Chapter 4 puts numbers on how much.

“Proof” here means proof as in mathematics, with no room left. When people say “it has been proved” in ordinary life, they often mean that the evidence is so strong that doubt is no longer reasonable. That is a fair use of the word. That the Earth goes round the Sun is proved in that sense. Whether seeing a white swan really supports “all swans are white” is harder to answer than it looks; see [[what-is-the-raven-paradox#ch1|What Is the Raven Paradox?, chapter 1]]. {.take}

## If a prediction fails, is the theory wrong? {#ch3}

::: strings
toc: If a prediction fails, is the theory wrong?
:::

A theory needs other assumptions before it can predict anything. A failed prediction shows that something in the whole package is wrong. It does not say what. {.law}

You weigh your suitcase and the scale is five kilos off your estimate. You do not announce that mechanics is wrong. You check the scale, and whether someone has a foot on it. Science works the same way.

::: diagram dg-bundle keys=dg.bundle
cap: Fig. 3  What gets tested is always a package. When the prediction fails, logic says only that something in it is wrong. Schematic.
aria: Four boxes, the theory, accurate instruments, nothing left out, and correct sums, lead together to a prediction, which does not match what is seen. Below is the question: which one is wrong?
a: The theory
b: Instruments are right
c: Nothing left out
d: Sums are right
p: Prediction
x: does not match
q: Which one is wrong?
:::

The physicist Pierre Duhem made this clear early in the 20th century: a physicist can never test one hypothesis on its own. The best illustration is a pair of planets, with the same kind of failure and opposite endings.

### Neptune: the rescue that worked {#h.nep .sub3}

In the early 19th century Uranus kept straying from the path that Newton’s gravity gave it. Some wondered whether gravity changes at great distances. Urbain Le Verrier and John Couch Adams each assumed instead that an unseen planet farther out was pulling on it. On the night of 23 September 1846, Johann Galle in Berlin searched where Le Verrier told him to. Within an hour he had found it, less than one degree from the predicted place.

The story usually stops there. But both men had the orbit wrong. They had used a rule of thumb to guess the distance, and it put the planet much too far out.

::: diagram dg-nep keys=dg.nep
cap: Fig. 4  Neptune’s average distance from the Sun, with Earth’s distance as 1, drawn to scale. The direction was right and the orbit was not. Data: Krajnović 2016, Table 2.
aria: Three bars. Predicted by Le Verrier 36.15, predicted by Adams 37.25, actual 30.11.
le: Le Verrier
ad: Adams
re: Actual
:::

Then how was it found? In those years the predicted orbit happened to run close to the real one, so from Earth the two lay in nearly the same direction. An American mathematician promptly called the discovery “a happy accident”. Later analysis says it was not just luck: the way Uranus was being pulled really did contain information about the direction.

### Mercury: the same move, and it failed {#h.mer .sub3}

Mercury’s orbit is an ellipse, and the point nearest the Sun slowly turns. After allowing for the pull of the other planets, a small part was left unexplained. Le Verrier put it at 38 seconds of arc per century in 1859, and Simon Newcomb corrected this to 43 in 1882. A second of arc (arcsec for short) is 1/3600 of a degree. Forty-three of them is about the width of a 2.5 cm coin seen from 120 metres away.

Le Verrier thought first of a ring of small bodies inside Mercury’s orbit. Then someone reported seeing a planet, and it was given the name Vulcan. Astronomers looked for it for decades, including during eclipses, and found nothing. The other way out was to change Newton’s formula. In 1894 Asaph Hall suggested that if gravity weakened not with the power 2 of distance but with the power 2.00000016, Mercury would come out right. But then the motion of the Moon no longer fitted. In 1915 Einstein’s general relativity gave 43 seconds of arc, and it contained **no number that could be adjusted to suit Mercury**.

Try the three ways out yourself.

::: lab ch3-model
model.title: Lab 2: How do you explain Mercury’s extra 43 seconds of arc?
model.how: Start with “unseen planet”. Drag its place and mass until Mercury’s gold bar matches the blue one, or click “Fit Mercury for me”. Then check Venus and Earth. The thin upright lines show the error of each observation. Do the same with “change the law”. Last, choose general relativity, which has no slider.
kind.label: Explain it with
kind.planet: Unseen planet
kind.law: Change the law
kind.gr: General relativity
fit: Fit Mercury for me
ctl.s: Its distance from the Sun (Earth = 1)
ctl.m: Its mass
ctl.d: Gravity weakens as distance to the power
cv.y: Extra turn per century (seconds of arc)
cv.obs: observed
cv.pred: this explanation
cv.aria: Two bars each for Mercury, Venus and Earth. Blue is the observed extra turning, with a thin upright line for its error, and gold is what the chosen explanation gives.
pl.mercury: Mercury
pl.venus: Venus
pl.earth: Earth
read.mercury: Mercury, calculated
read.venus: Venus, calculated
read.earth: Earth, calculated
read.fit: Planets it gets right (within twice the error)
say.planetmiss: Mercury comes out at {v}, not yet 43.1 arcsec. Keep adjusting the mass.
say.planetfit: Mercury fits. Venus gets {ve}, which its very wide error cannot rule out. But Earth gets only {ea}, and is observed at {me}. Try another distance. <em>Earth always falls short.</em>
say.lawmiss: Mercury comes out at {v}, not yet 43.1 arcsec. Keep adjusting the power.
say.lawfit: Mercury fits, at Hall’s value. Venus gets {ve}, which is high but still within twice the error. But Earth becomes {ea}, and is observed at {me}. <em>Mercury is mended and Earth is broken.</em>
say.gr: Mercury {v}, Venus {ve}, Earth {ea}. <em>All three are within the error, with no knob to turn.</em> The formula contains only the mass of the Sun, the speed of light and the orbit itself.
:::

Put the unseen planet at 0.15 and it needs about {=ch3.m15} Earth masses to make Mercury right. Earth then gets only {=ch3.e15} arcsec, against an observed 5.0 with an error of 1.2, which is much too little. Hall’s idea gives Earth {=ch3.elaw}, about double. Venus is no help. Its orbit is almost a perfect circle, so its nearest point is hard to locate. The error is 4.8 arcsec, and both {=ch3.v15} and {=ch3.vlaw} are still possible. This is not how the two ideas were rejected at the time, because the lab uses values that were only available in 1956. What finished them was that eclipse photographs showed no such bodies, and that the Moon would not fit.

So the rule is not “one failure and out”. Le Verrier was reasonable both times, because each rescue made **a new prediction that could be checked separately**: look there, and something should be there. Once it was, and once it was not. The rescue to worry about is the one that plugs the hole and never tells you where to look.

This was Popper’s own view too. He is often said to have held that one counterexample is enough, but that is only the logical half. In *The Logic of Scientific Discovery* he wrote that a few stray observations against a theory will hardly make us reject it. It counts as refuted only when we find an effect that contradicts it and **can be reproduced**. He also accepted that changing the auxiliary assumptions is a normal part of science. What he objected to was a change **whose only use is to let the theory escape failure**. The trouble is that the two kinds can be hard to tell apart, and his critics press exactly that point.

The observed values in the lab come from a 1956 paper by R. L. Duncombe: the turning that was measured, minus what Newton’s gravity explains. They were found separately from relativity’s answer, so the match was not built in. I could not open the paper itself. The numbers are quoted from a table in a 2011 physics paper, which does not say what kind of error it gives. Counting “within twice the error” as right is my choice. Read as it stands, the unseen planet misses Earth by about three times the error. On a wider reading it misses by about twice the error, which is still too low but less decisive. Radar later fixed Mercury’s value to about one part in a thousand, and in a 2013 analysis what relativity left over was under 0.01 arcsec for all three planets. I allowed only one unseen planet, on a circular orbit. With as many bodies as you like, spread out as you like, you could always get closer. For how Mercury’s extra turn is worked out, see [[how-gravity-bends-time#ch9|General Relativity Explained, chapter 9]]. When galaxies were found to turn too fast, some also chose to change the law of gravity; see [[what-dark-matter-is#ch10|What Is Dark Matter?, chapter 10]]. For another case of one result with two explanations, why babies look a few seconds longer, see [[why-babies-love-peekaboo#ch6|Why Do Babies Like Peekaboo?, chapter 6]]. {.take}

## Why is a risky prediction worth more? {#ch4}

::: strings
toc: Why is a risky prediction worth more?
:::

The narrower a theory’s prediction, the more it gains when it is right. A theory that fits any result gains almost nothing. {.law}

Two people guess your birthday. One says “some day this year”. The other says “the twelfth of June”. Both are right. Which one impresses you?

The total eclipse of 29 May 1919 was a test of that kind. Einstein’s theory said that starlight grazing the Sun should bend by 1.75 seconds of arc, the width of a coin three kilometres away. Newton’s mechanics, if light is treated as small particles with weight, gave half as much. And it was possible that light would not bend at all.

Britain sent two teams, one to Sobral in Brazil and one to the island of Príncipe off West Africa. They ended up with three sets of photographs:

::: diagram dg-plates keys=dg.plates
cap: Fig. 5  The three results of 1919, to scale. The bars show the error (one standard deviation). The third set was out of focus, and the 1920 report gave it no error and little weight. The hollow dot below is the same set of plates, measured again with a modern machine in 1979.
aria: The axis shows bending from 0 to 2.5 seconds of arc, with two vertical lines at 0.87 and 1.75. Sobral small lens 1.98, Príncipe 1.61, Sobral large lens 0.93, and the same plates measured in 1979 1.55.
a: Sobral, 4-inch lens
b: Príncipe
c: Sobral, large lens (blurred)
d: same plates, 1979
half: half
full: Einstein
unit: seconds of arc
:::

The third set gave 0.93, nearer to the “Newtonian” half. The report made almost no use of it, and said why. The Sun had heated the mirror and the star images were out of focus. And if the scale of the pictures was assumed not to have changed, the same plates gave 1.52 instead.

Whether that was right has been argued over ever since. In 1980 the philosophers John Earman and Clark Glymour objected that this set and the Príncipe set were of about equal quality, and that they saw no decisive reason to dismiss only one. The story then spread that Arthur Eddington favoured Einstein and threw out the data that disagreed. The physicist Daniel Kennefick, who studies this history, went through the archives. The decision was mainly made by Frank Dyson at Greenwich, who had been sceptical of relativity. In 1979 the same plates were measured again and gave 1.55 ± 0.34, which agrees with Einstein’s value. In 2020 Gerard Gilmore and Gudrun Tausch-Pebody recalculated everything. They concluded that Earman and Glymour had mixed up two kinds of error, and that even with this set included, with its large error, the average stays near 1.9.

But it is not right to say that “1919 proved Einstein” either. Kennefick’s own view is that the data were enough to show that the half value did not fit, and not enough to overthrow Newton’s gravity by themselves. An eclipse in 1922 gave a matching result, and radio telescopes later did far better. One test opened the question. **Test after test** settled it.

Now let us put numbers on how much a narrow claim is worth. I add a third theory that says only “it bends a bit, anywhere from 0 up to some limit”.

::: lab ch4-model
model.title: Lab 3: How much is being specific worth?
model.how: Click through the four real sets of plates and see which curve is highest at the red line. That theory scores best. Then raise the vague theory’s limit. The more results it allows, the less it stakes on each one.
pre.label: Which measurement?
pre.sobral: Sobral, 4-inch
pre.principe: Príncipe
pre.astro: The blurred set
pre.astro79: Same set, 1979
ctl.x: Measured bending
ctl.e: Error (standard deviation)
ctl.w: Limit of the vague theory
cv.x: Measured bending (seconds of arc)
cv.full: exactly 1.75
cv.half: exactly 0.87
cv.vague: any amount
cv.meas: measured
cv.aria: Three curves show what each theory expects to be measured. The gold curve peaks at 1.75 and the blue one at 0.87. The dashed violet curve is low and flat. The red vertical line is the measurement.
read.v: “Exactly 1.75” against “any amount”
read.h: “Exactly 1.75” against “exactly 0.87”
read.s: Share for “exactly 1.75” if all three start equal
say.full: “Any amount” has not been refuted either, but the scores differ. “Exactly 1.75” leads it by <em>{v}</em>, because the vague theory spread its stake over every result.
say.half: This measurement favours <em>“exactly 0.87”</em>, which now has {p}. Before you conclude anything, ask whether the error is really that small. Raise it to 0.5 and look again.
say.vague: Both specific theories are too far from the measurement, so <em>the vague one wins</em>, with {p}. That is what taking a risk means: if you are wrong, you lose.
:::

With the Sobral result and a limit of 5 seconds of arc, “exactly 1.75” is ahead by {=ch4.v5} to 1. With a limit of 20 it is ahead by {=ch4.v20} to 1. This number is a **likelihood ratio**: take the chance that each theory gave to this result, and divide one by the other. For how to combine it with how confident you were before, see [[bayes-updating#step2|Bayesian updating]].

Now look at the blurred set again. If you believe that its error is small, it all but “refutes” Einstein. But when an instrument misbehaves, the true error is much more than the scatter between measurements. This is the last chapter’s question once more: is the theory wrong, or the instrument?

People who score theories this way are called Bayesians. The strength of the approach is that it can say *how much* the evidence supports something, which is the piece missing from Popper. Its difficulties are where the starting confidence comes from, and how to list every rival when the theory is something as large as general relativity. For comparing ideas that are hard to test, see [[where-is-everybody#ch9|The Fermi Paradox Explained, chapter 9]]. {.take}

For why light bends at all, see [[gravitational-lensing#step0|gravitational lensing]]. The error of 0.15 arcsec for the blurred set covers only the scatter between plates. It is an upper limit that I converted from a letter in which Eddington guessed a “probable error” below 0.1 arcsec. It leaves out the error from the faulty instrument, which matters more and for which the report gave no figure. {#h.src .take}

## Is a simpler theory more likely to be true? {#ch5}

::: strings
toc: Is a simpler theory more likely true?
:::

The more numbers you can adjust, the easier it is to fit the data you have, and the less a good fit means. The real exam is data the theory has not seen. {.law}

You may have heard this story. To match observations, Ptolemy’s Earth-centred system piled circles upon circles until Copernicus swept them away with something simple. The second half of it does not hold up. According to the Stanford Encyclopedia of Philosophy, Copernicus used small circles to replace a device of Ptolemy’s called the equant, and that made his system **more complex** than Ptolemy’s. Its advantage was elsewhere. Planets sometimes seem to go backwards, and he needed no separate reason for that. The Earth’s own motion was enough.

So we have to say which kind of simple we mean. One kind can be counted: how many **numbers a theory is free to adjust**.

In 1766 Johann Titius noticed a pattern in the distances of the planets, and Johann Bode later made it famous: 0.4 plus a multiple of 0.3, with the multiple doubling at each step outwards. Six planets were known. The pattern works only if you leave an empty place between Mars and Jupiter. Let us compare it with some curves. Each gets only those six planets to fit, and then has to face the later discoveries.

::: lab ch5-model
model.title: Lab 4: Fit the past, then meet the future
model.how: Choose a curve. It fits the six planets known in 1766 (blue dots) as closely as it can. Guess which one will do best on the later discoveries, then tick “reveal”.
rule.label: Rule
rule.r1: Straight line
rule.r2: 1 bend
rule.r3: 2 bends
rule.r4: 3 bends
rule.r5: 4 bends
rule.bode: Titius–Bode
show: Reveal the three found later
cv.x: Place from the Sun (5 left empty)
cv.y: Distance from the Sun (Earth = 1)
cv.curve: the rule
cv.known: known in 1766
cv.later: found later
cv.aria: The horizontal axis is the place of the planet, 1 to 9. The vertical axis is distance from the Sun, on a scale where equal steps multiply. Blue dots are the six known planets, gold is the chosen rule, and red dots are Ceres, Uranus and Neptune, found later.
hide: hidden
read.k: Numbers to adjust
read.p: Worst miss on the six it knew
read.ceres: Miss on Ceres (1801)
read.uranus: Miss on Uranus (1781)
read.neptune: Miss on Neptune (1846)
say.wait: It has {k} numbers to adjust, and its worst miss on the six known planets is {p} (1.00 would be exact). How will it do on planets it has not seen?
say.poly: Worst miss on the known planets {p}, on Uranus {u}, on Neptune {n}. <em>How well it fits on the left does not tell you about the right.</em>
say.five: Six numbers for six planets. <em>It could hardly fail to fit</em>, so the perfect fit tells us nothing. At Neptune it is off by {n}.
say.bode: Off by only {u} at Uranus, and Ceres turned up in the empty place. Astronomers were impressed. Then at Neptune it is off by {n}. <em>Two good hits can still be coincidence.</em>
:::

The curve with four bends matches every known planet exactly and misses Neptune by a factor of {=ch5.n5}. With three bends it is worse, a factor of {=ch5.n4}. In machine learning this is called [[overfitting#step1|overfitting]]. Titius’s rule is more interesting. Uranus, found in 1781, and Ceres, found in 1801, both agreed with it. That is why Le Verrier and Adams used it to guess Neptune’s distance, and why they guessed too far.

More adjustable numbers are not always worse, and the lab has an exception. The point is this: **a fit that you bought by adding knobs does not count as evidence.** Statisticians have ways to charge a penalty for each knob, or they hold back part of the data as an exam.

Philosophers do not agree on why simpler should be better. Popper said that a simple theory forbids more, so it is easier to falsify. Bayesians say that it has not spread its stake. Others think that simplicity deserves trust only in particular problems, because of what we know about them. Nobody has shown that the world itself is simple. For theories that were beautiful, close to the data and wrong, see [[is-math-invented-or-discovered#ch10|Is Math Invented or Discovered?, chapter 10]]. {.take}

## What is a paradigm shift? {#ch6}

::: strings
toc: What is a paradigm shift?
:::

Scientists normally solve puzzles within a shared way of working. When puzzles that won’t yield pile up and a better alternative appears, the whole way of working is replaced. {.law}

Popper’s emphasis was on bold guesses and severe tests. But in the historical record, scientists spend most of their time doing something other than trying to refute their basic theories. Mercury did not fit, and astronomers went on using Newton’s mechanics for more than half a century. Situations like this are what Thomas Kuhn described in *The Structure of Scientific Revolutions* (1962).

::: diagram dg-cycle keys=dg.cycle
cap: Fig. 6  The cycle that Kuhn described. Most anomalies are solved in the end and never cause a crisis. Schematic.
aria: Four boxes in a ring. Normal science: solving puzzles by the model. Anomaly: some puzzles won’t yield. Crisis: the whole approach is doubted. Revolution: a new paradigm. Then back to normal science.
a: Normal science
a2: solve by the model
b: Anomaly
b2: a stubborn puzzle
c: Crisis
c2: approach in doubt
d: Revolution
d2: a new paradigm
:::

A **paradigm** is, first of all, an accepted model: some fine piece of work that shows later scientists what a good question and a good answer look like. In ordinary times scientists solve puzzles by that model. If a puzzle won’t come out, they blame themselves and not the model. That sounds conservative, but it is useful. Without that patience nobody would have found Neptune. A **paradigm shift** is when the whole model is replaced, and questions, methods and standards change together. When an advertisement promises one today, it usually means a new product.

How is the change decided? Kuhn listed five standards that scientists share: accuracy, consistency, breadth of scope, simplicity, and fruitfulness in opening up new research. All five are reasonable. But they can pull in different directions, and no formula says how much each one weighs. Two reasonable scientists can look at the same evidence and, for a while, choose differently.

Many readers concluded that science is just one group’s beliefs replacing another’s. Kuhn himself rejected that reading. He said that paradigms are hard to translate into one another line by line, not that they cannot be compared. He also thought that science really does get better at solving problems. His critics reply that he made revolutions too sudden, and that many large changes came in small steps.

Imre Lakatos tried to join the two pictures. What we should judge, he said, is not a single theory but a **research programme**. It has a hard core that its followers will not give up, and a protective belt of assumptions that can be changed. Changing the belt after a failed prediction is no sin. What matters is what happens next. If the changes lead to new predictions and some are confirmed, the programme is **progressing**. If they only deal with trouble that has already appeared, it is **degenerating**. Neptune is the first kind. Vulcan, sought for decades and never found, slid towards the second.

Lakatos has a difficulty too. A degenerating programme may recover later. So his standard works well for looking back, but it cannot tell you on which day to give up. And most science is not revolution. It is measuring something to one more decimal place. For two rival theories that agreed beforehand what would count against them and then ran the test together, see [[what-consciousness-is#ch8|What Is Consciousness?, chapter 8]]. {.take}

## Science vs pseudoscience: where is the line? {#ch7}

::: strings
toc: Science vs pseudoscience: where is the line?
:::

No single test cuts science cleanly from pseudoscience. It is safer to look at a group of features, and then at how each specific claim did when it was tested. {.law}

Pseudoscience is not “science that is still young”, and it is not “science that turned out wrong”. Science is full of theories that turned out wrong. The word usually means something that **claims the reliability of science without doing what earns it**. It does not change when tests fail, does not mention the evidence against it, and does not mind when nobody else can repeat its results.

Popper’s test runs into trouble on both sides here. On one side it lets too much in. Astrology says that the sky at your birth shapes your character. That can be tested, and it has been. In a double-blind experiment published in *Nature* in 1985, astrologers were given a person’s birth chart and had to pick that person’s results from three personality profiles. They did no better than guessing. (A reanalysis in 2009 put them slightly above chance, and agreed that this was not enough to confirm astrology.) Taken literally, astrology is falsifiable. Does that make it a science?

Popper knew this objection. He answered that there is also a rule of conduct: when a claim is falsified, you must accept it. A doctrine whose supporters refuse loses its scientific standing. That is a reasonable answer, but it means that we are no longer judging only the claim. We are also judging how people treat it.

On the other side the test shuts too much out. “There is life elsewhere in the universe” has the same form as “it will rain here some day” in Chapter 1. No number of empty planets refutes it, and yet it is a serious scientific question. In 1976 Popper himself wrote that Darwinism is “not a testable scientific theory”. In a lecture the next year he took it back, and said that natural selection can be tested, though not easily.

Kuhn looked at another side. When an astrologer’s prediction failed, it left no puzzle for research to work on. The philosopher Paul Thagard added time and colleagues: a field is pseudoscience if it has made little progress for a long time *and* its practitioners do not try to solve its problems or compare it with rival theories. In 1983 Larry Laudan said that the search for a line should simply stop, and that we should ask whether each claim has evidence. Since then many philosophers, Thagard among them, have used lists of features, and do not require every item to be present.

Oddly, after nearly a century of argument about the test, philosophers hardly disagree about the cases. Astrology, homeopathy and dowsing for water are on everyone’s list. “Health” is similar: it has no perfect definition, and doctors can still recognise most sick people.

::: diagram dg-tests keys=dg.tests
cap: Fig. 7  Rather than label a whole field, ask about one claim at a time: can it be tested, was it tested, and what happened?
aria: A table with four rows. Birth charts show character: failed. Homeopathy cures illness: no reliable evidence. Artesunate cuts malaria deaths: passed. String theory describes nature: no direct test yet.
h1: Claim
h2: Tested, and?
a: Birth charts show character
a2: failed
b: Homeopathy cures illness
b2: no reliable evidence
c: Artesunate cuts malaria deaths
c2: passed
d: String theory describes nature
d2: no direct test yet
:::

Here are two examples about medicine. **Homeopathy** holds that a substance that causes symptoms can cure the same symptoms when it is extremely diluted. In 2015 Australia’s National Health and Medical Research Council looked at 57 systematic reviews covering 176 studies. It concluded that there is no health condition for which there is reliable evidence that homeopathy works. Its supporters object that the review set the bar for “reliable” too high.

**Artemisinin** started in traditional medicine. Tu Youyou’s team screened a large number of herbs, took a clue from ancient medical books, and extracted the active ingredient. Artesunate, a drug made from it, was accepted because it passed tests, not because the herb was old. A randomised trial published in 2005 took in 1,461 people with severe malaria in four Asian countries. Of those given artesunate, 15% died, against 22% of those given quinine. In 2010 a larger trial among African children pointed the same way, with 8.5% against 10.9%. Chapter 2 of [[how-we-know-what-causes-what#ch2|How Do We Know What Causes What?]] explains why choosing at random matters so much. These results are about one drug and one disease. They cannot be stretched to cover the whole of traditional medicine, either for it or against it.

When a claim makes you suspicious, look for these signs:

- It will not say in advance what result would count against it. {#s1}
- There is always a reason for a failure, and that reason cannot be checked. {#s2}
- It works only for believers, and stops working when someone else tries. {#s3}
- It reports the successes and not how many attempts there were. {#s4}
- In decades, neither the claim nor the methods have changed because of evidence. {#s5}

One sign alone settles nothing, and serious research is sometimes guilty of one. Several together are a warning.

Not being science does not make something worthless. Ethics, mathematics and literature do not rest on experiments, and they do not pretend to. The list is only for claims that say they have scientific evidence. Why people come to believe things that do not hold up is not covered here. [[why-we-believe-wrong-things#ch1|Another essay, on confirmation bias and the Dunning–Kruger effect]], is about that. For what is at stake when more than a hundred researchers call a theory of consciousness pseudoscience, see [[what-consciousness-is#ch7|What Is Consciousness?, chapter 7]]. For how to use a word that has no sharp edge, see [[why-achilles-catches-the-tortoise#ch6|Zeno’s Paradox and Other Famous Paradoxes, chapter 6]]. {.take}

## Does scientific consensus count as evidence? {#ch8}

::: strings
toc: Does scientific consensus count as evidence?
:::

Consensus is not a vote. It carries weight because many people checked in different ways, and because anyone is allowed to overturn it. If they only copied one another, numbers add nothing. {.law}

Nobody can check every result in person. You will not measure Mercury yourself, and neither will I. So most of the time the real question is this: if so many experts agree, what does that tell us?

Suppose you hear that the bridge ahead is down. A hundred people who each saw it, and one witness plus ninety-nine people who heard it from that witness, make the same number and carry very different weight ([[bayes-updating#step3|the same evidence must not be counted twice]], and [[why-markets-go-mad#ch5|here is what happens when people judge by following others]]). The more solid kinds of scientific agreement usually have these:

- **Repetition.** Another team does the same thing and gets it again. {#c1}
- **Different routes.** Instruments that work on quite different principles give the same answer. They are unlikely to share the same mistake by chance. {#c2}
- **Pooling.** All the studies are looked at together, failures included, not just the loudest one. {#c3}
- **People trying to overturn it.** Overturning an accepted result makes a career. If nobody has managed, that is information too. {#c4}

So is it best if news travels as fast as possible? The philosopher Kevin Zollman got a surprising answer from a model. A group of scientists is comparing two methods. The old one works half the time. The new one is in fact slightly better, but nobody knows that. Each person tries only the method they currently favour. In every round, those who favour the new one run 1,000 trials and tell the people they are connected to, and everyone updates by Bayes’ rule. They consider only two possibilities: the new method is better by this small amount, or worse by the same amount.

::: lab ch8-model
model.title: Lab 5: Does faster news lead to the right answer?
model.how: The upper chart shows 10,000 groups simulated in advance for every setting. Look at the default first, then raise the new method’s advantage. Below, you can watch one group. Click a few times until you see one that gives up the better method.
ctl.n: People in the group
ctl.e: Chance the new method works (old: 50%)
cv.x: People in the group
cv.y: Groups that end up right
cv.aria: The horizontal axis is group size, 3 to 11, and the vertical axis is the share of groups that end up right. The blue line is for people who talk only to two neighbours, and the gold line is for groups where everyone hears everything.
net.ring: Two neighbours only
net.all: Everyone hears all
read.rr: Two neighbours only: right
read.ra: Everyone hears all: right
read.tr: Two neighbours only: average time
read.ta: Everyone hears all: average time
say.hard: When the methods are almost impossible to tell apart, sharing everything is <em>much faster and more often wrong</em>: {gap} percentage points fewer groups get it right. One run of bad luck reaches everybody at once, they all give up together, and nobody is left trying.
say.easy: When the difference is larger, or the group is small, both ways are <em>about equally reliable</em>, and sharing everything is faster. So “less communication is better” is not a general law.
say.same: With only 3 people, your two neighbours are everybody, so the two ways are really the same. The tiny difference is noise in the simulation.
one.label: Watch one group
one.go: Start a new group
cv.round: Round
cv.bel: Confidence in the new method
one.aria: Dots in a ring stand for scientists. Green ones favour the new method and red ones have given it up. The curves beside them show each person’s confidence round by round.
one.idle: Not started yet. Green will mean favouring the new method, and red will mean having given it up.
one.run: Running trials…
one.right: Round {r}: all {n} are sure that the new method is better. <em>They got it right.</em>
one.wrong: Round {r}: all {n} have given up the new method. <em>They got it wrong</em>, and since nobody is trying it any more, they will never find out.
:::

With 10 people and a new method that is better by only 0.1 percentage points, {=ch8.all}% of the groups that share everything end up right, after {=ch8.tall} rounds on average. With two neighbours only, it is {=ch8.ring}%, after {=ch8.tring} rounds. But make the advantage 1 percentage point, and the gap shrinks to {=ch8.gap01} points. In 2017 three other philosophers re-examined the model and made just that point: less communication helps only when there are not many scientists, each experiment is small and the difference is tiny. Other models have found that if variety is protected in some other way, for example if people are slower to change their minds, the well-connected groups do better.

What I take from this is not “scientists should talk less”. It is that **before opinion settles, somebody needs to keep trying the unpopular option.**

Everyone in the model is honest, publishes no wrong data and does not compete for grants. It shows that this can happen, not how often it happens in real fields. Consensus can be wrong, and the next chapter is a case. But to use “consensus has been wrong before” against a consensus today, you still need the kind of evidence that overturned that one. {.take}

## Why can scientists be wrong for so long? {#ch9}

::: strings
toc: Why can scientists be wrong for so long?
:::

Continental drift waited half a century to be accepted. More evidence was not the only thing missing: how scientists judged evidence also mattered. In the end, a risky prediction that came true settled it. {.law}

On a map, the east coast of South America and the west coast of Africa look like two pieces of a jigsaw. In 1912 the German meteorologist Alfred Wegener proposed that the continents had once been joined and had drifted apart. He pointed to matching fossils, matching rocks and traces of ancient climates on both sides. Many geologists rejected the idea, above all in the United States.

The usual explanation is that Wegener could not say what moved the continents, and that everyone accepted the idea once a mechanism was found. Naomi Oreskes, who has studied this history, says flatly that this explanation is false. Mechanisms were proposed at the time. One of them, Arthur Holmes’s currents in the mantle, is quite close to what we think now. It is true that the forces Wegener suggested were much too weak, and the physicist Harold Jeffreys was right to say so. But that did not rule out every other mechanism.

Then why did Americans in particular resist? Oreskes’s answer is that it clashed with how they did science. They were used to setting out several hypotheses and comparing them slowly, and to them Wegener seemed to have started from his conclusion. Drift also did not fit an assumption they used to measure the Earth’s crust. To explain the matching fossils, some proposed narrow strips of land between the continents that had since sunk. Oreskes notes that there was no evidence for them apart from the fossils they were meant to explain. That is the kind of rescue Chapter 3 warned about.

Wegener made real mistakes too. From old measurements of longitude he claimed that Greenland was drifting by 20 or 30 metres a year. In 1927 and 1936 a Danish survey measured one spot twice with better instruments, and got practically the same result. We now know that plates move only centimetres a year. So not everyone who doubted him was being stubborn.

::: diagram dg-time keys=dg.time
cap: Fig. 8  From proposal to acceptance took about half a century. Spacing is to scale by year.
aria: A timeline. 1912, Wegener proposes drift. 1931, Holmes proposes mantle currents. 1950s, new evidence from magnetism in rocks. 1963, magnetic stripes are predicted. 1966, the stripes are confirmed. About 1968, plate tectonics takes shape.
a: Wegener proposes drift
b: Holmes: mantle currents
c: magnetism in rocks
d: stripes predicted
e: stripes confirmed
f: plate tectonics
:::

The turn came from the sea floor. In the early 1960s it was suggested that new sea floor keeps forming at ridges in mid-ocean and is pushed out to both sides. Meanwhile it had been found that the Earth’s magnetic field has flipped many times. Put the two together and you get a very risky prediction. Lava records the magnetic field as it cools. So the sea floor on both sides of a ridge should carry stripes of opposite magnetism, and **left should mirror right**.

::: diagram dg-stripes keys=dg.stripes
cap: Fig. 9  The prediction: stripes on the two sides of the ridge are mirror images, and get older outwards. Schematic, with widths not taken from real data.
aria: A vertical line in the middle is the ridge. Light and dark stripes are arranged symmetrically on both sides. Arrows point outwards from the ridge, labelled older outwards.
r: ridge on the sea floor
o: older outwards
n: field as today
v: field reversed
:::

Lawrence Morley in Canada, and Frederick Vine and Drummond Matthews in Britain, each thought of it. Morley’s paper was rejected at first. In 1966 a ship’s magnetic record came out symmetrical on the two sides of a ridge, even hundreds of kilometres away from it. Within a few years most geologists had changed their minds, and [[plate-tectonics#step0|plate tectonics]] became the foundation of the earth sciences.

If the sea floor had some other origin, there would be no reason for left to match right. The prediction had nothing to do with jigsaws or fossils, and yet it pointed to the same answer. That persuades more than another box of fossils would.

You can read this story as “science corrects itself in the end”, or as “science kept a right idea waiting for fifty years”. Both readings have support. Oreskes’s warning is that scientists judge by habits of method as well as by evidence. We cannot tell today which unpopular idea will be the next continental drift. Most unpopular ideas will not be. {.take}

## What has changed since the replication crisis? {#ch10}

::: strings
toc: After the replication crisis: the frontier (December 2026)
:::

Being published does not make a result solid. Many shrink when they are done again, and science is changing its own rules. Meanwhile some theories cannot be tested for now, and machines have begun to write papers. {.law}

In 2015, a team of 270 researchers repeated 100 psychology studies. Of the originals, 97% had “significant” results. Of the repeats, 36% did, and on average the effects were half as large.

::: diagram dg-repl keys=dg.repl
cap: Fig. 10  How much is left after repeating, to scale. Top: share of “significant” results in the 100 psychology studies of 2015. Bottom: share of 164 papers in the social and behavioural sciences, reported in 2026, that replicated by significance and direction.
aria: Three bars. Psychology in 2015, originals 97% significant, repeats 36%. Social and behavioural sciences in 2026, 49% replicated.
a: Psychology, original
b: Psychology, repeated
c: Social and behavioural, repeated
:::

That does not mean that the other 64% are false. A repeat can also miss a real effect, and it involves different places and people. Others criticised how the 2015 results were counted, and the authors replied. The sources of the problem are clearer: samples that are too small, significant results being published while the rest are not, and methods chosen after looking at the data. For how each step produces false results, see [[how-we-know-what-causes-what#ch6|statistical power and the replication crisis]]. For what “significant” means, see [[hypothesis-testing#step2|hypothesis testing]].

### Already in use {#h.done .sub3}

- **Preregistration**: write down the hypothesis and the analysis in public before seeing the data. This is just what Chapter 1 asked for, settling in advance what counts as failure. {#d1}
- **Repeating on a large scale**: the SCORE project in the United States reported in April 2026 that, of 164 papers in the social and behavioural sciences, 49% replicated with new data. The effects were on average less than half as large as in the originals. {#d2}

### Still disputed {#h.open .sub3}

- **How much does preregistration improve replication?** One paper reported that rigorous methods work very well. It was retracted in 2024, because it had described its own preregistration inaccurately ([[how-we-know-what-causes-what#ch7|details]]). So we do not have that number yet. {#o1}
- **Is a physical theory that cannot be tested still science?** The structures in string theory are far too small for today’s instruments. In 2014 the physicists George Ellis and Joe Silk wrote in *Nature* against relaxing the demand for testability. The physicist Sean Carroll thinks that falsifiability is too blunt a tool. The philosopher Richard Dawid argues that indirect support is possible where direct experiments are not. This has not been settled. {#o2}
- **Can AI do science?** In March 2026 *Nature* published a system that proposes ideas, writes code, runs experiments and writes papers by itself. Of three papers submitted, one scored above the average acceptance threshold in review at a workshop, and was then withdrawn as agreed beforehand. That workshop accepted about 70% of submissions. The authors list its weaknesses: naive ideas, wrong citations, and experiments that are only ever run on a computer. My own guess is that once hypotheses are cheap, tests will be what is scarce. {#o3}

Philosophers have not stopped at Popper either. Many now use Bayesian methods to say how far the evidence supports something. Others doubt that this can be stretched to theories with no direct tests.

The replication figures come mainly from psychology, economics and the social sciences. They cannot simply be carried over to physics or chemistry. For which famous results about behaviour have held up and which have not, see Chapter 7 of [[why-we-choose-badly#ch7|Why We Choose Badly]]. {.take}

## What five questions should you ask about a new claim? {#ch11}

::: strings
toc: Five questions to take away
:::

You do not have to run the experiment yourself. Most of the time, five questions are enough. {.law}

Suppose you see this in the news (I made it up): “A glass of cherry juice before bed improves sleep quality by 40%, study finds.”

{.qs}
- **What result would show that it is wrong?** How was “sleep quality” measured, and was that settled beforehand? If longer sleep counts as a success, and shorter but “deeper” sleep does too, this is the claim of “2 to 12” with dice. {#q1}
- **Was it predicted, or found afterwards?** Testing one hypothesis is not the same as measuring twenty things and reporting the best one. {#q2}
- **What else could explain it?** Did the juice drinkers also drink less alcohol? Was there a comparison group? Mercury reminds us that a fit does not make an explanation right. {#q3}
- **Has anyone repeated it? In a different way?** One study is a lead. Several independent ones are evidence. {#q4}
- **What do knowledgeable critics say?** Look at reviews and at most of the field, not only at the person in the news. Where experts disagree, find out what exactly they disagree about. {#q5}

If none of the five has an answer, you need not decide that the claim is false. “We don’t know yet” will do. If a glass does no harm, try it if you like. If it tells you to stop taking your medicine, wait for much stronger evidence. **How much evidence you should ask for depends on what it costs to be wrong.**

Back to the question at the start. If theories cannot be proved, how does science choose? By a whole way of working. Make a theory say what would trouble it. See whether it dares to say so in advance. See whether others can repeat it, and whether unrelated evidence leads to the same place. Then trust the best one for now, and leave the door open for a better one. No step is foolproof. It is more reliable than the alternatives because it has places where mistakes can be found. {#p.sum .sum}

The five questions check claims about facts. Questions about what we *should* do also depend on what you value. Whether an argument’s skeleton holds together is the subject of [[how-arguments-work#ch6|another essay in this series, on logical fallacies]]. {.take}

::: footer
**Sources.** Popper, pseudoscience and demarcation, Kuhn, Lakatos, the problem of induction, underdetermination, simplicity, reproducibility, Copernicus: the entries in the *Stanford Encyclopedia of Philosophy*. Black swans: Wikipedia, “Willem de Vlamingh” and “Black swan theory”. Neptune: D. Krajnović (2016, arXiv 1610.06424); *Physics Today*, December 2011; Wikipedia, “Discovery of Neptune”. Mercury and Vulcan: W. Sheehan and A. Misch, *The Antiquarian Astronomer* 10 (2016). Observed values in Lab 2: R. L. Duncombe, *Astronomical Journal* 61 (1956), p. 174, as quoted in J. D. Wells (2011, arXiv 1106.1568), Table 2; precision of radar: C. Will (arXiv gr-qc/0510072). Precession left over beyond relativity: E. V. Pitjeva and N. P. Pitjev (2013, arXiv 1306.3043), Table 4; orbits: NASA Jet Propulsion Laboratory, approximate elements of the planets (public data). The 1919 eclipse: F. Dyson, A. Eddington and C. Davidson, *Philosophical Transactions of the Royal Society A* 220 (1920); D. Kennefick (*Physics Today*, March 2009; arXiv 0709.0685); G. Gilmore and G. Tausch-Pebody (2020, arXiv 2010.13744), who quote and dispute J. Earman and C. Glymour (1980). Popper on stray counterexamples: *The Logic of Scientific Discovery*, p. 66, as quoted in Wikipedia’s article on the book. Titius–Bode law: Wikipedia. Astrology experiment: S. Carlson, *Nature* 318 (1985), p. 419; S. Ertel, *Journal of Scientific Exploration* 23 (2009). Homeopathy: statement of the National Health and Medical Research Council, Australia (March 2015). Artemisinin: Nobel Prize press release (2015); the SEAQUAMAT trial, *Lancet* 366 (2005), p. 717, read as an abstract; the AQUAMAT trial (2010). Networks of scientists: K. Zollman, *Philosophy of Science* 74 (2007); S. Rosenstock, J. Bruner and C. O’Connor, *Philosophy of Science* 84 (2017); *Stanford Encyclopedia of Philosophy*, “Agent-Based Modeling in the Philosophy of Science”. Continental drift: N. Oreskes (2002); *Polar Record* (1939); a European Geosciences Union blog; W. Pitman and J. Heirtzler, *Science* (1966, abstract); *Eos*; the Linda Hall Library. Frontier: *Nature* 651 (2026) and Sakana AI’s account of it; G. Ellis and J. Silk, *Nature* (2014); *Quanta* (2015). Replication figures agree with [[how-we-know-what-causes-what|How Do We Know What Causes What?]] on this site. The list with links is in BRIEF.md in the page’s source folder.

**Models.** Lab 1 counts 36 results. Lab 2 uses the precession formula of general relativity, a gravity with a power slightly above 2, and the long-term average pull of one small planet on a circular orbit. Lab 3 is a likelihood ratio with normally distributed errors. Lab 4 fits polynomials to the logarithm of distance by least squares. Lab 5 follows the settings of Zollman and of Rosenstock and others, with 10,000 groups for each cell. The tests recompute them with different algorithms and compare them with published values.

Written by Claude Code (claude-opus-5-6) and checked against the sources above while writing. No human expert has reviewed it.
:::
