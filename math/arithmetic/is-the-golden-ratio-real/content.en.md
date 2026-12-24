---
lang: en
title: Golden Ratio and Fibonacci Sequence in Nature: What Is True, What Is Myth · A Hands-on Essay
desc: The golden ratio, about 1.618: how to calculate it, how the Fibonacci sequence leads to it, and what holds up in sunflowers, shells, temples and faces.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.deg: {v}°
u.pct: {v}%
u.x: {v} ×
:::

# Golden Ratio and Fibonacci Sequence in Nature: What Is True, What Is Myth {#hero}

::: strings
kicker: Mathematics · Numbers & Operations · A hands-on essay
:::

Sunflowers really have it.<br>Do the nautilus and the Parthenon? {.sub}

**The golden ratio is a real and rather special number, about {=phi6}.** Cut a line so that the whole is to the longer part as the longer part is to the shorter, and that ratio is it. Divide each number in the Fibonacci sequence by the one before, and the answers close in on it. In mathematics all of this can be proved. In nature it depends on the case: sunflower heads and the leaves of many plants are truly connected with it, and we roughly know why, while the nautilus shell, once measured, is not. In art, architecture, faces and design, most of the popular claims date from the nineteenth century or later, or fail as soon as someone measures, though a few people did use it on purpose. Chapters 1 to 4 cover the mathematics, 5 to 7 nature, 8 to 10 the things people make, and Chapter 11 gives you a way to check a claim yourself. {.lead}

This essay was written by an AI. The model numbers are worked out live by the code on this page, with settings I chose and point out as we go. For the history, measurements and experiments I opened sources while writing; they are listed at the end. The pictures are all drawn for this page, with no photographs. School mathematics is enough: you need to solve a quadratic equation and to know that [[similarity-scaling#step0|similar triangles]] have sides in proportion. {.note}

## What is the golden ratio, and how do you calculate it? {#ch1}

::: strings
toc: How to calculate the golden ratio
:::

Make one cut so that whole ÷ longer part equals longer part ÷ shorter part. Only one ratio satisfies this: (1 + √5) ÷ 2, about {=phi}. {.law}

Take a stick 100 centimetres long and cut it in two. If you cut in the middle, the whole is 2 times one part, but the two parts are in the ratio 1, so the ratios differ. Slide the cut to one side and the first ratio falls while the second rises, so somewhere they meet. That cut is at about {=ch1.long} centimetres, leaving {=ch1.short}. Check it: 100 ÷ 61.8 ≈ {=ch1.c1}, and 61.8 ÷ 38.2 ≈ {=ch1.c2}.

::: diagram dg-cut keys=dg.cut
cap: Figure 1. The golden cut, drawn to scale. Gold is the longer part, blue the shorter.
aria: A line divided into a longer gold part and a shorter blue part, with the whole length marked below. Text shows that whole over longer equals longer over shorter, about 1.618.
long: longer 61.8
short: shorter 38.2
all: whole 100
r1: whole ÷ longer = 100 ÷ 61.8 ≈ 1.618
r2: longer ÷ shorter = 61.8 ÷ 38.2 ≈ 1.618
:::

The exact value takes one equation. Let the shorter part be 1 and the longer part x, so the whole is x + 1. The definition says:

**(x + 1) ÷ x = x ÷ 1**

Multiply both sides by x to get x + 1 = x², or x² − x − 1 = 0. Now complete the square, which gives the same (x − h)² shape as the [[parabola#step2|vertex form of a parabola]]:

- Move the 1 to the right: x² − x = 1 {#a1}
- Add 1/4 to both sides, which makes the left a perfect square: (x − 1/2)² = 5/4 {#a2}
- Take square roots: x − 1/2 = √5/2 or −√5/2 {#a3}
- So x = (1 + √5)/2 or (1 − √5)/2 {#a4}

Since √5 is about {=ch1.root5}, the two answers are about {=phi} and {=ch1.other}. A length cannot be negative, so we keep the first. The usual golden ratio symbol is the Greek letter phi, φ, a choice credited to the American mathematician Mark Barr in the early twentieth century.

Two small facts will be useful all the way through. First, x² = x + 1 says at once that φ² = φ + 1: squaring it is the same as adding one. Second, divide that by φ and you get φ = 1 + 1/φ, so 1/φ = φ − 1 ≈ {=inv}. This is the other number you often see, 0.618: the longer part is 61.8% of the whole. The numbers 1.618 and 0.618 describe the same cut.

To test an object, divide the long side by the short side and see how far you are from {=phi}. Always carry the measurement error along. Suppose a frame measures 16.2 centimetres by 10.0, and ruler and edges together leave each side uncertain by 1 millimetre. The smallest possible ratio is 16.1 ÷ 10.1 ≈ {=ch1.lo} and the largest is 16.3 ÷ 9.9 ≈ {=ch1.hi}. All you can say is “between {=ch1.lo} and {=ch1.hi}”. That range contains φ, but it also contains 1.6, and this ruler cannot tell them apart. Chapter 8 depends on this point.

The oldest book we have with this definition is Euclid's *Elements*, Book VI, Definition 3, where it is called “extreme and mean ratio”. The name “golden section” is much younger. The historian of mathematics David Fowler traced it in print to a book by Martin Ohm in 1835, and others have since pointed to a German physics dictionary of 1789. Whichever came first, the ancient Greeks did not use it.

A ratio has no size of its own, and it says nothing about beauty. This chapter shows only that the number exists. {.take}

## Why is the golden ratio irrational, and how irrational is it? {#ch2}

::: strings
toc: Why it is irrational
:::

It cannot be written as one whole number over another, and fractions have an unusually hard time getting close to it. That is what makes it special, and it has nothing to do with beauty. {.law}

Start with a version you can do by hand. Take a sheet of paper in the shape of a golden rectangle and cut off the largest square you can. The strip left over is again a golden rectangle, turned by 90°. The reason is φ − 1 = 1/φ from the last chapter: cut 1 × 1 from a sheet φ long and 1 wide, and what remains is 1 long and φ − 1 wide, with ratio 1 ÷ (φ − 1) = φ. So you can keep cutting squares for ever and never finish.

::: diagram dg-peel keys=dg.peel
cap: Figure 2. Cut off the largest square, again and again. Top: a golden rectangle leaves the same shape every time; only the first 9 cuts are drawn. Bottom: an 8 × 5 rectangle gives 5 × 5, 3 × 3, 2 × 2 and two 1 × 1 squares, and nothing is left.
aria: The upper golden rectangle is filled by ever smaller squares spiralling inwards, with something always left over. The lower 8 by 5 rectangle is filled exactly by five squares.
a: golden rectangle: never finished
b: 8 × 5: finished in five squares
end: whole-number sides always finish
:::

If both sides were whole numbers, every cut would leave whole numbers again, and smaller ones. Whole numbers cannot shrink for ever, so the cutting would have to end. For the golden rectangle it never ends, so its sides cannot be two whole numbers. As a strict proof it takes only a few lines:

- Suppose φ = p/q, where p and q are positive whole numbers in lowest terms, so no smaller q will do. {#v1}
- Since φ = 1/(φ − 1), we can substitute: φ = 1 ÷ (p/q − 1) = q/(p − q). {#v2}
- Because φ is between 1 and 2, p is between q and 2q, so p − q is a positive whole number smaller than q. {#v3}
- We have now written φ as a fraction with a smaller bottom number, which contradicts “no smaller q will do”. So the assumption was wrong. {#v4}

The proof that [[real-number-line#step1|√2 is not a fraction]] follows the same route: assume lowest terms, then find that the fraction can still be reduced.

There are plenty of irrational numbers, so what is special about φ? Take φ = 1 + 1/φ and keep replacing the φ on the right with the whole expression:

**φ = 1 + 1/(1 + 1/(1 + 1/(1 + …)))**

This is a continued fraction. Stop at any level and you get an ordinary fraction: 1, 2, 3/2, 5/3, 8/5, 13/8 and so on. When a large number appears in a continued fraction, stopping just before it gives a fraction that is both simple and very accurate. ([[why-notes-sound-good-together#ch7|The essay on musical notes]] uses this to explain why an octave has twelve notes.) The one for π contains 292, which is why 355/113 is so astonishingly good, off by only about {=ch2.piErr} ten-millionths. The one for φ is all 1s, and 1 is the smallest number that can appear, so there is never a bargain of that kind. With a bottom number of similar size, 233/144 is off by about {=ch2.phiErr} ten-millionths.

::: diagram dg-hug keys=dg.hug
cap: Figure 3. How good is the best-value fraction with a bottom number up to 1,000? Each bar shows the smallest value of “bottom number² × error”; a shorter bar means a better fraction exists. That fraction is written underneath. Bar lengths are to scale.
aria: Five bars. The golden ratio has the longest, about 0.38; root 2 about 0.34; root 3 about 0.27; e about 0.14; pi is almost invisible at about 0.0034.
phi: φ
r2: √2
r3: √3
e: e
pi: π
note: longer bar: no handy fraction exists
:::

This is why φ is often called “the most irrational number”. The exact statement comes from Hurwitz's theorem of 1891. Every irrational number has infinitely many fractions p/q with an error below 1/(√5·q²), and for φ that sentence becomes false if √5 is replaced by anything larger. Strictly speaking, φ shares the title with every number whose continued fraction is all 1s from some point on; it is the simplest of them. Keep hold of this property, staying clear of all simple fractions, because the sunflower in Chapter 5 relies on it.

“Irrational” here means only “not a ratio of whole numbers”; there is nothing mysterious in it. Figure 3 looks only at bottom numbers up to 1,000, while Hurwitz's theorem covers them all. {.take}

## Fibonacci sequence and golden ratio: why does one lead to the other? {#ch3}

::: strings
toc: The Fibonacci pattern
:::

There is a single rule: each number is the sum of the two before it. Keep adding like that and the ratio of neighbours heads for φ, whichever two positive numbers you start from. {.law}

A rhythm lasts 5 beats, and you may fill it with short notes of one beat and long notes of two. How many ways are there? Either the last note is short, after any way of filling 4 beats, or it is long, after any way of filling 3. So the ways for 5 equal the ways for 4 plus the ways for 3. Counting up from one beat gives 1, 2, 3, 5, 8.

::: diagram dg-beats keys=dg.beats
cap: Figure 4. Every way to fill 1 to 5 beats with one-beat notes (blue) and two-beat notes (gold). The number of beats is on the left and the number of ways on the right.
aria: Five groups of strips built from short and long blocks, with 1, 2, 3, 5 and 8 arrangements.
note: 1, 2, 3, 5, 8: each is the sum of the last two
:::

Scholars of Indian verse were counting this long ago. Virahanka, around the year 700, and Hemachandra, around 1150, set it out clearly. In 1202 Leonardo of Pisa, later known as Fibonacci, brought it into European mathematics in his *Liber Abaci* with an idealised puzzle about breeding rabbits. The name “Fibonacci sequence” came from the nineteenth-century mathematician Édouard Lucas.

Where does φ come from? Call the ratio of two neighbours x. The next number is the sum of the two, so the next ratio is (later + earlier) ÷ later = 1 + 1/x. If the ratios settle on some number, that number must satisfy x = 1 + 1/x. This is the equation from the last chapter, and its only positive solution is φ.

And why must they settle? Follow the error. Subtract φ = 1 + 1/φ:

**new error = (1 + 1/x) − (1 + 1/φ) = 1/x − 1/φ = −(x − φ) ÷ (x·φ)**

So at each step the error changes sign and is divided by x·φ. From the second ratio on, x is always greater than 1, so each step divides the error by at least φ. Once x is near φ, each step divides it by about {=ch3.phi2}. That is the zigzag in the lab below, jumping from one side of the gold line to the other and landing closer every time.

::: lab ch3-model
model.title: Pick two numbers and keep adding
model.how: Press “Fibonacci” first and watch the zigzag close in on the dashed gold line. Then try “29 and 4”, which starts much further off. After that, drag the first two sliders anywhere and see if any positive pair can escape.
ctl.a: First number
ctl.b: Second number
ctl.n: How many terms
btn.fib: Fibonacci: 1 and 1
btn.luc: Lucas: 1 and 3
btn.odd: 29 and 4
cv.aria: Line chart. The horizontal axis counts the ratios and the vertical axis shows each ratio of neighbours, which jumps above and below the dashed golden ratio line and quickly closes in. Red dots are off the chart.
cv.x: which ratio →
read.last: Last ratio
read.err: Distance from φ
read.shrink: Last step cut the error
say.line: Term {n} over the term before it: {a} ÷ {b} ≈ <em>{r}</em>.
:::

Starting from 1 and 1, the 12th term over the 11th is 144 ÷ 89 ≈ {=ch3.r12}, only about {=ch3.e12} hundred-thousandths from φ. Starting from 29 and 4, the second ratio is {=ch3.odd2}, yet the ninth is already {=ch3.odd10}. So φ belongs to the rule “add the last two” and not only to 1, 1, 2, 3, 5, 8. If two neighbouring numbers have a ratio near 1.618, that does not yet make them Fibonacci numbers. And finding a 3, a 5 or an 8 does not yet mean the golden ratio is there, because Fibonacci numbers are crowded among the small whole numbers: five of the first eight are Fibonacci numbers.

In the Fibonacci sequence the amount added also changes each time: it is always the term before. The [[patterns-sequences#step4|staircase of dots]] is a gentler example of a pattern whose steps keep growing. For adding up the terms of a sequence, and for arithmetic and geometric sequences, see [[sequences-series|Sequences and Series]].

In the rabbit puzzle no rabbit dies and every pair breeds once a month without fail, so it is an exercise in arithmetic and not in biology. If negative starting numbers are allowed, one special starting ratio does escape. {.take}

## Why is there a golden ratio in the pentagon? {#ch4}

::: strings
toc: The pentagon
:::

In a regular pentagon, diagonal ÷ side is exactly φ. This is no approximation, and one pair of similar triangles is enough to prove it. {.law}

Tie a loose knot in a strip of paper, press it flat, and you get a pentagon. Draw all its diagonals and you get a five-pointed star.

Let the side be 1 and the diagonal d. The angles of a pentagon add up to 540° ([[polygon-angles#step2|here is why]]), so each angle of a regular one is 108°. In Figure 5, triangle ABC has two sides equal to 1 with 108° between them, so the other two angles are each (180° − 108°) ÷ 2 = 36°.

::: diagram dg-penta keys=dg.penta
cap: Figure 5. A regular pentagon, drawn with its true angles. The gold line AC is a diagonal of length d, and it crosses diagonal BE at P.
aria: Regular pentagon ABCDE with diagonals AC and BE crossing at P. Triangle ABP is blue and triangle BCP is green.
k1: blue ABP: similar to the big triangle ABC
k2: green BCP: CP = CB = 1
:::

- **First, the blue triangle ABP.** Its angle at A is 36°. Its angle at B lies between BA and BE, and by symmetry that is 36° too. So its angles match those of the big triangle ABC, and the two are similar. {#g1}
- **Next, the green triangle BCP.** Its angle at B is 108° − 36° = 72° and its angle at C is 36°, which leaves 72° at P. Two angles of 72° make it isosceles, so CP = CB = 1. {#g2}
- **Therefore AP = d − 1.** {#g3}
- **Now write the proportion.** The big triangle has base d and equal sides 1. The small one has base AB = 1 and equal sides AP = d − 1. So d ÷ 1 = 1 ÷ (d − 1). {#g4}

Multiply across: d(d − 1) = 1, or d² = d + 1. This is the equation from Chapter 1 again, so d = φ. As a bonus, P divides the diagonal AC into 1 and φ − 1, which is a golden cut as well. Trigonometry gives an independent check: the diagonal is 2 × cos 36° ≈ {=ch4.cos}, which agrees.

This is what Euclid needed the ratio for: with it you can construct a regular pentagon with ruler and compass. Wherever a shape has fivefold symmetry, φ turns up. It is in the regular dodecahedron and icosahedron, and in Penrose tilings. The first quasicrystals to be found had the symmetry of the icosahedron and were explained by comparison with Penrose tilings; the discovery of quasicrystals won the 2011 Nobel Prize in Chemistry. All of these follow from geometry. For how a Penrose tiling is laid, see [[which-shapes-tile-a-floor#ch7|What Is a Tessellation?, chapter 7]].

This also clears something up. Five-petalled flowers, starfish and the star inside a sliced apple have rough fivefold symmetry, so you can measure a rough φ in them. It comes from the five, and is not a separate law. Nor are real petals ever exactly equal. {.take}

## Is the Fibonacci sequence really in nature? Start by counting sunflowers {#ch5}

::: strings
toc: In nature: sunflowers
:::

Yes, and people have counted. The numbers of left-turning and right-turning spirals on a sunflower head are mostly neighbouring Fibonacci numbers, though not on every head. {.law}

Look at the outer part of a ripe sunflower head and you will see two sets of curves, one winding to the left and one to the right. Count them, and you will often get 34 and 55, or 55 and 89.

I say “mostly” because someone checked. In 2012 a public science project in honour of Alan Turing collected 657 sunflowers, and the paper came out in 2016. In the most reliable part of the data the researchers had 768 spiral counts, and 565 of them, or {=ch5.pct}%, were Fibonacci numbers. Adding a few related sequences that also grow by summing the last two terms (such as the Lucas numbers 1, 3, 4, 7, 11…) brings it to about {=ch5.any}%. The remaining {=ch5.none}% or so did not fit, though nearly half of those ({=ch5.off1} counts) were off by just one. The yellow ray florets round the edge are much looser: another study counted 1,002 heads and found numbers centred on 21, but by no means always 21.

What about other plants? In 1994 Roger Jean brought together many people's counts, covering 650 species and 12,500 specimens. Among plants with leaves or scales arranged in spirals, about 92% showed neighbouring Fibonacci numbers, about 6% showed twice those numbers, and about 1.5% showed Lucas numbers. These shares cover spiral arrangements only. Many plants grow their leaves in opposite pairs or in rings and are not counted here.

Why should this happen? Begin with a simple recipe that Helmut Vogel proposed in 1979. Put seed number n at a distance √n from the centre, and turn by the same angle from each seed to the next. The √n gives every seed the same area. Only one question is left: how far should each turn be?

::: diagram dg-angle keys=dg.angle
cap: Figure 6. The golden angle. The gold sector is 137.5°, and the points on the circle are the directions of the first 8 seeds, drawn with true angles.
aria: Eight directions numbered 1 to 8 on a circle, each 137.5 degrees on from the last, with each new one landing in one of the larger gaps.
note: each new direction lands in a large gap
:::

If each turn is 1/3 of a circle, the fourth seed points the same way as the first, and the seeds form 3 straight lines with empty space between them. A turn of 2/5 gives 5 lines. Any simple fraction gives spokes. So we want an angle that stays as far as possible from every simple fraction, and that is just what φ did in Chapter 2. Divide the full circle by the golden cut, and the smaller part is 360° × (1 − 1/φ) ≈ {=ch5.golden3}°, called the **golden angle**.

::: lab ch5-model
model.title: How far should each seed turn?
model.how: Look at the head made with the golden angle. Then press “1/3 turn” and “137°” to see what half a degree does. Finally drag the angle slowly and look for other good ones. Blue and red lines join neighbouring seeds into two sets of spirals.
ctl.turn: Turn per seed
ctl.n: Number of seeds
ctl.lines: Draw the two sets of spirals
btn.gold: Golden angle
btn.third: 1/3 turn
btn.near: 137°
btn.luc: 99.5°
cv.aria: Seed head from above. Gold dots are seeds; blue and red lines join neighbouring seeds into two sets of spirals.
pair: {a} and {b}
none: none
read.fam: Clearest two sets of spirals
read.gap: Tightest gap
read.best: Same, at the golden angle
read.frac: Simple fraction nearby
say.gold: The two sets have <em>{a} and {b}</em> spirals, neighbouring Fibonacci numbers. Change the number of seeds and they move on to the next pair.
say.spoke: The seeds have lined up in about <em>{q}</em> spokes, crowded along each spoke with empty space between.
say.loose: Close, but the small error adds up seed after seed, and gaps have opened near the edge. The tightest gap is only {g}.
say.fib: The two sets have {a} and {b} spirals, still neighbouring Fibonacci numbers, with a tightest gap of {g}.
say.cousin: This angle is not bad either, with a gap of {g}, but its spirals number {a} and {b}, which are not neighbouring Fibonacci numbers.
:::

The “gap” is the distance between the two closest seeds beyond number 51, in the length unit of the recipe. With 500 seeds it is {=ch5.gap} at the golden angle, only {=ch5.g137} at 137°, and {=ch5.g120} at a third of a turn. Half a degree matters that much because by seed 500 the error has been added 500 times.

Still, the golden angle is not the only winner. At 99.5° the gap also rounds to {=ch5.g995}. That angle gives spirals in Lucas numbers, and some Lucas numbers were counted in real sunflowers too. There is a whole family of angles that spread seeds evenly, all of them related to φ, and the golden angle is slightly the best. Nor is it the tightest packing possible in a plane: with the same area per seed, a honeycomb pattern has a gap of {=ch5.hex}.

Vogel's recipe has the angle written into it. It shows that turning by the golden angle would produce Fibonacci numbers, but not why a plant should turn by that angle. The number of seeds, and measuring the gap from seed 51 outwards, are my settings. {.take}

## How does a plant find 137.5° without doing arithmetic? {#ch6}

::: strings
toc: How a plant finds the angle
:::

It never looks for an angle. Each new bud simply appears where the older buds leave the most room, and at the right rate of growth the angle settles near 137.5° by itself. {.law}

When people board a bus, they tend to sit a little away from everyone else. Nobody directs them, yet the seats fill quite evenly. Buds at the tip of a stem do something similar. In 1868 Wilhelm Hofmeister proposed that each new leaf bud forms in the largest space left by the existing ones.

In 1992 Stéphane Douady and Yves Couder ran an experiment with no plant in it. They let drops of magnetic fluid fall one at a time onto the centre of a dish. The drops repelled each other while a magnetic field pulled them outwards, and each new drop slid by itself towards the emptiest direction. When the drops fell slowly, the last one was already far away and the new one had only that one to avoid, so they went left and right, 180° apart. When they fell faster, each drop had several to avoid and the angle changed, to about 150° and then about 139°, with 5 and 8 spirals across the dish.

The model below follows their computer version. It has one main control: how far the old buds move outwards for each new one.

::: lab ch6-model
model.title: Let each bud find its own place
model.how: Press “Grow again” and watch the angle in the second picture approach the dashed gold line. Then change how far the buds move. Last, try another start and see whether the outcome changes. The red dot is the newest bud and the grey circle is the edge of the growing tip.
ctl.g: Move per bud (right = less)
ctl.start: Start
opt.slow: slowing down
opt.other: another start
opt.sudden: slow at once
btn.play: Grow again
btn.stop: Skip to the end
btn.step: Add one bud
cv1.aria: Growing tip seen from above. The grey circle is its edge and the dots are buds that appear one by one and move outwards, the newest in red.
cv2.aria: Angle between each new bud and the one before, plotted against bud number, with a dashed line at 137.5 degrees.
cv2.x: bud number →
pair: {a} and {b}
wild: unsettled
read.angle: Angle between buds
read.off: From the golden angle
read.fam: Spirals at the edge
read.bud: Buds so far
say.run: Bud {k}. It lands in the emptiest direction at that moment. The number 137.5 is nowhere in this rule.
say.flat: The old buds move away so fast that a new one has only the last to avoid: left, right, <em>{a}°</em>. The leaves of many plants are arranged like this.
say.mid: Settled at <em>{a}°</em>. Each bud is avoiding the last two and is not yet crowded enough to need the golden angle.
say.gold: Settled at <em>{a}°</em>, very near the golden angle, and nothing told it that number.
say.cousin: Settled around <em>{a}°</em>. A different start has led to the Lucas-number branch.
say.wild: Crowded from the very start, the angle jumps about and never settles. The beginning matters.
:::

How can we tell that the model is right? Compare it with published numbers that were not used to adjust it. In Douady and Couder's experiment with drops, a move of 1 gave 180°, about 0.7 gave about 150°, and about 0.1 gave about 139°. Their computer simulation at 0.01 settled at 137.47° with 13 and 21 spirals. At those four values the code behind this lab gives {=ch6.a1}°, {=ch6.a7}°, {=ch6.a01}° and {=ch6.a001}°, the last of them also with 13 and 21 spirals. That is within about two degrees of the drops and within a tenth of a degree of their simulation.

One run needs a closer look. Going from 0.3 down to 0.01, they got 99.49° with 11 and 18 spirals. Their explanation is that at 0.3 an empty dish settles by itself on the branch with 1 and 3 spirals, and then stays on it as the move shrinks. In this code an empty start at 0.3 settles on the main branch instead, at {=ch6.bare}°, and falls onto the other one only below about 0.21. But place the first 12 buds on that branch by hand, and at 0.3 it holds steady at {=ch6.hold}°; lower the move to 0.01 and it ends at {=ch6.luc3}° with 11 and 18 spirals, just as theirs did.

So the rule agrees and both branches are there. What differs is which one an empty start falls into. Adding small random errors to each bud's position does not explain it, the paper gives no further detail, and I do not know the cause. In the lab, “another start” begins at 0.2 and reaches {=ch6.luc}°. Which branch you end up on depends on the start.

In a real plant the “repulsion” comes mainly from a hormone called auxin. Experiments published in 2003 found that existing buds draw in the auxin around them, so a new one can form only far enough away, where auxin builds up again. Computer models written from this mechanism reproduce the angles seen in seedlings of thale cress, *Arabidopsis*.

Real angles are not tidy. On *Arabidopsis* stems most are near 137°, but angles around 50°, 80°, 220° and 274° are often measured too. Most of these are not a separate pattern: when two buds form almost together, or their order along the stem is swapped, what you measure is a multiple of 137°. Flower heads have a way of their own. A 2021 study of gerbera found that the early buds appear round the edge in bursts, almost together, each burst filling the larger gaps, and in 45 of 56 heads ({=ch6.gerb}%) their number was a Fibonacci number. They are not added one at a time, as they are at the tip of a stem. Simple local rules also create large patterns among people, as [[how-small-choices-become-big-patterns#ch1|How Small Choices Become Big Patterns]] shows.

In the model, repulsion weakens with the cube of distance, new buds land only on one circle, and buds have no size, all as in the paper. The total of 120 buds and the exact form of the three starts are my settings. It shows that one local rule is enough, not that every plant works this way. {.take}

## Is the nautilus shell a golden spiral? {#ch7}

::: strings
toc: The nautilus shell
:::

It is a beautiful logarithmic spiral, but not a golden one. A golden spiral grows about {=ch7.gturn} times with every full turn, and a nautilus only about 3 times. {.law}

It is easy to see why the idea appeals. In a nautilus shell cut in half, every turn is an enlarged copy of the last, always the same shape. Nest squares inside golden rectangles and you can draw a spiral that also keeps growing without changing shape. The two share a property and look alike, so it is natural to take them for the same curve. The mistake seems to be a recent one: a study of its history found the earliest clear statements in the 1980s.

Why does the shell have this shape? A mollusc cannot stretch its old shell as it grows; it can only add new shell at the opening. If each addition is always in the same proportion to the opening, the shape stays the same and the result has to be a **logarithmic spiral**: every equal turn multiplies the size by the same factor. Nothing in that argument says what the factor is. It could be 1.1, or it could be 3.

The factor has to be measured. In 1838 Henry Moseley measured a nautilus along a radius and found each gap between turns to be a third of the next one out, so it grows about 3 times per turn. More recently Christopher Bartlett measured 80 shells at the Smithsonian, using the rectangle that just encloses each shell. Of these, 65 belonged to the genus *Nautilus*. Their length ÷ height averaged 1.310, and every one lay between 1.261 and 1.348, nowhere near 1.618. For a logarithmic spiral touching all four sides of the rectangle, length ÷ height equals the growth in a quarter turn (measuring through the centre gives the same), so a full turn is 1.31 to the fourth power, about {=ch7.turn} times. Two measurements about 180 years apart tell the same story.

::: diagram dg-shell keys=dg.shell
cap: Figure 7. Two exact logarithmic spirals. Left: 1.31 times per quarter turn, the nautilus average. Right: the golden spiral, 1.618 times per quarter turn. Dots mark each full turn.
aria: The blue spiral on the left has closely spaced turns, and the gold one on the right opens much faster.
a: like a nautilus
a2: about 2.9 × per turn
b: golden spiral
b2: about 6.9 × per turn
:::

::: lab ch7-model
model.title: Wind your own spiral
model.how: Drag the slider and see how the ratio of the red line (length) to the violet line (height) sets the growth per turn. Then compare the three buttons. The gold curve is a golden spiral and does not move.
ctl.q: Growth per quarter turn
btn.shell: Nautilus average
btn.half: φ per half turn
btn.gold: Golden spiral
cv.aria: The blue spiral follows the slider and the thin gold one is a golden spiral. The dashed red line is length and the dashed violet line is height.
cv.you: blue: yours
cv.gold: gold: golden spiral
read.lh: Length ÷ height
read.half: Growth per half turn
read.turn: Growth per full turn
read.err: Length ÷ height, off φ by
say.gold: This is the golden spiral: length ÷ height is 1.62 and each turn grows <em>{t}</em> times. The opening would be enormous.
say.half: Growth of φ per half turn, <em>{t}</em> times per full turn. This gives “golden” a different definition.
say.shell: Real nautilus shells are about here, growing <em>{t}</em> times per turn.
say.any: This is a perfect logarithmic spiral too, growing <em>{t}</em> times per turn. Keeping its shape does not require φ.
:::

The value 1.31 is {=ch7.err}% below φ. With a single shell you might blame the measuring, but not when all 65 are this far off.

The strongest defence changes the definition to “grows by φ every **half** turn”. Then length ÷ height should be {=ch7.quarter} and each full turn φ² ≈ {=ch7.half} times, only about {=ch7.err2}% from the average. That is a much better match, and it falls inside the range of single shells, so some of them do fit. But the question has changed. The usual golden spiral grows by φ per quarter turn. If that fails and we may switch to a half turn, we could next try a full turn, or a third of one, and if definitions can be chosen after measuring, one of them will always come close. Close relatives differ as well: the other 15 of the 80 shells were crusty nautiluses, with an average length ÷ height of 1.356, or about {=ch7.crust} times per turn.

So when you next see a photograph with a gold spiral laid over it, whether of a shell or anything else, ask how many times it grows per turn. A handsome curl is not evidence.

A real shell is not a line in a plane, and its growth factor varies with age and with where you measure. Length ÷ height equals the growth per quarter turn only for an exact logarithmic spiral. {.take}

## Is the golden ratio in the Parthenon and the pyramids? {#ch8}

::: strings
toc: The Parthenon and pyramids
:::

By its published dimensions the Parthenon uses 9:4, not φ. The Great Pyramid really does come very close, but a simple whole-number slope explains it. {.law}

**First, the Parthenon.** The best argument in favour is the well-known picture: a photograph of the front with a golden rectangle that frames it neatly. But claims like this came late. Roger Herz-Fischler, who has studied their history, traces almost all statements about the golden number in nature and in made objects to one man, the German scholar Adolf Zeising. When his book came out in 1854, the temple was already more than two thousand years old. Now take the dimensions. The base is 69.5 metres long and 30.9 wide, and the height usually given is 13.72. Length ÷ width ≈ {=ch8.plan} and width ÷ height ≈ {=ch8.front}. Both are 9/4, not 1.618.

::: diagram dg-parth keys=dg.parth
cap: Figure 8. The front of the Parthenon. The blue frame is the published width and height, to scale. The gold frame is a golden rectangle of the same width, also to scale. The dashed gable peaks at about 18 m. The columns are only sketched.
aria: Sketch of a temple front with eight columns. The blue rectangle is 30.9 metres wide and 13.7 high. The gable peaks at about 18 metres. The dashed gold rectangle has the same width and is 19.1 metres high, over a metre above the peak.
gold: a golden rectangle needs 19.1 m
real: published size: 30.9 m × 13.7 m
gable: dashed gable: peak at about 18 m
:::

A golden rectangle 30.9 metres wide would have to be {=ch8.need} metres high. The figure of 13.72 leaves out the triangular gable. What if we add it? A guidebook quoted by the mathematician George Markowsky gives 59 feet from the platform under the columns to the peak, about {=ch8.apex} metres, so width ÷ height ≈ {=ch8.apr}, which still falls short. Counting some of the steps below would supply the missing height, but the steps are wider than the building above, so they stick out of the frame. Markowsky pointed out in 1992 that in these pictures some of the temple always lies outside the golden rectangle. Where to measure from is up to whoever draws the frame. Photographs also have [[how-perspective-works|perspective]], which makes near parts look larger.

**Next, the Great Pyramid.** Here the evidence is much stronger than for the Parthenon. It was built 280 cubits high with a base of 440. By Pythagoras, the slope from the middle of one side to the top is √(280² + 220²) ≈ {=ch8.slant} cubits. Divide by half the base, 220, and you get {=ch8.pr}. Since φ is {=ch8.phi4}, that is only {=ch8.perr}% off. For how it was built, see [[how-the-pyramids-were-built#ch1|How Were the Pyramids Built?, chapter 1]].

::: diagram dg-pyr keys=dg.pyr
cap: Figure 9. Cross-section of the Great Pyramid in cubits, to scale.
aria: A triangular section with height 280, half base 220 and slope 356.1.
a: slope ÷ half base = 356.1 ÷ 220 ≈ 1.6186
b: perimeter ÷ twice height = 1760 ÷ 560 ≈ 3.1429
:::

Yet in the same pyramid the perimeter of the base divided by twice the height is 1760 ÷ 560 ≈ {=ch8.pi}. Since π is {=ch8.pi0}, that is only {=ch8.pierr}% off as well. Did it hide both φ and π? There is a simpler explanation. The Egyptians set a slope by how many palms it moved sideways for each cubit of height. This one goes 5½ palms sideways for a cubit (7 palms) up, or 11 across for 14 up. That one whole-number slope fixes both “coincidences”, because 14/11, √φ and 4/π happen to be almost equal. The stones cannot tell us which the designer had in mind, and some Egyptologists think it was 2π. What we do know is that two surviving Egyptian mathematical papyri teach this way of working out slopes. As for the extreme and mean ratio, Markowsky, citing the historian of mathematics Richard Gillings, concludes that the Egyptians do not appear to have known of it.

**Then, paintings.** Leonardo's *Vitruvian Man* is a favourite example, but the text he wrote on it gives only whole-number proportions, such as four palms to a foot and four cubits to a man. He probably drew it before he met Luca Pacioli and illustrated *Divina proportione*. As for the shape of canvases, a count published in 1999 found an average side ratio of 1.34 for 565 paintings by well-known artists. Gustav Fechner had earlier counted about 20,000: upright ones averaged 5:4 and wide ones 4:3.

Now find out for yourself how easy it is to produce a golden rectangle.

::: lab ch8-model
model.title: Fit a rectangle to an invented temple
model.how: Every dimension of this temple is a random number. Choose a width and two edges with the first three sliders and read the ratio. Then press “Find one that fits” and let the computer search for you. After that, change the target ratio or the temple. The short marks on the left are the heights you can choose.
ctl.w: Which width
ctl.low: One edge
ctl.high: The other edge
ctl.line: Line thickness (of full width)
ctl.target: Ratio to look for
opt.gold: φ
opt.r2: √2
opt.three: 3:2
opt.r3: √3
opt.two: 2:1
btn.find: Find one that fits
btn.new: Another temple
cv.aria: Front of a randomly generated temple with an adjustable rectangle on top, which turns gold when it fits
read.ratio: Long ÷ short
read.slack: Error from line thickness
read.count: Rectangles that fit
read.all: Rectangles possible
say.flat: Both edges are on the same line.
say.hit: <em>It fits.</em> The ratio is {r} ± {s}, and the target {g} is inside that range. But this temple's dimensions are random numbers.
say.miss: The ratio is {r} ± {s}, and the target {g} is outside that range. Elsewhere on this temple, <em>{n}</em> rectangles do fit.
:::

This temple offers 6 widths and 10 horizontal lines, which makes {=ch8.boxes} possible rectangles. I take the error at its worst: the line is 0.5% of the full width thick, and each side may be off by one thickness, which blurs the ratio by a few per cent. By that standard I had the code invent 1,000 temples. In {=ch8.any}% of them at least one “golden rectangle” turned up, with an average of {=ch8.mean} per temple. For √3 the average was {=ch8.m3}, for 2:1 it was {=ch8.mtwo}, and for √2 it was {=ch8.m2}. There is nothing outstanding about φ; other numbers turn up just as readily.

The percentages depend heavily on the recipe. With lines only 0.1% thick, the share of temples with a golden rectangle drops to {=ch8.thin}%. If each temple offers only 3 widths and 5 lines, it drops to {=ch8.few}%. I also tried removing the gable, making the front taller or flatter, and placing the lines entirely at random. The share went up and down, but no recipe made φ clearly easier to find than its neighbours 3:2 and √3.

This is the same trap as “[[numbers-lie#c4|try twenty things and one will work]]”. What counts is how many you tried in all, not just the one that hit.

The look of the temple, the random range of each dimension and the way error is counted are all my choices, and another recipe would change the percentages. The model cannot prove that a particular real building does not use φ. It shows only that when there are many edges to choose from, “I found a golden rectangle” is hardly evidence. The designer's drawings or writings would be, or agreeing beforehand where to measure. {.take}

## Are golden rectangles really more beautiful? And golden ratio faces? {#ch9}

::: strings
toc: Is it more beautiful?
:::

After a hundred and fifty years of experiments, the results disagree. If there is a preference, it is weak and broad, and it shifts with the method. There is no reliable evidence that a face is more beautiful the closer it is to the golden ratio. {.law}

This claim has a respectable origin. In 1876 Gustav Fechner spread ten white rectangles, equal in area but different in shape, on a black table and asked people which they liked best. Of 347 responses, 35.0% went to the golden rectangle, more than to any other, and nobody called it the ugliest. Supporters can add that, counting from the squarest to the longest, it was seventh of the ten and not in the middle, so people were not simply choosing the middle one.

::: diagram dg-fech keys=dg.fech
cap: Figure 10. Fechner's result: the share of 347 responses for each shape, to scale. Figures as given in Green's 1995 review; “the other seven” is what is left of 100%.
aria: Four bars. 1.5 to 1 has 20.6%, the golden rectangle 35.0%, 1.77 to 1 has 20.0%, and the other seven together 24.4%.
p15: 1.5 : 1
gold: golden rectangle
p177: 1.77 : 1
rest: the other seven
:::

But the same chart can be read another way. The shapes on either side took a fifth each, and the three together took three quarters. People liked “not too square and not too long”, which need not mean the number 1.618. When Fechner used ellipses, the favourite was 1.5:1.

And since then? Here are some of the studies, on both sides:

- **Höge, 1997,** ran three experiments that stayed as close to the original as its sketchy report allowed. The golden rectangle did not win in any of them. The paper is called “The Golden Section Hypothesis — Its Last Funeral”. {#s1}
- **McManus, 1980,** began by doubting all the earlier results, and after three experiments of his own granted that there was “moderately good evidence” for Fechner's effect. As a group his subjects did show a peak, but a broad one, from about 1.5 to 2. Individuals differed greatly, with two main tendencies: one towards squares and one towards shapes near the golden section. {#s2}
- **Boselie, 1992,** had 30 people compare six pairs of rectangles, one golden and one 1.5:1. In 106 of the 180 choices they took the 1.5:1. {#s5}
- **Green, 1995,** reviewed more than a century of work and concluded that the effects may well be real but that, if so, they are fragile. He also noted that several times, after someone had declared the effect dead, a more careful experiment brought it back. {#s3}
- **De Bartolo and colleagues, 2022,** had 256 online volunteers choose one of two versions. The golden version won 53% of the time overall, where guessing would give 50%. It was a little above half for people, sculptures and paintings, and 48%, no preference, for plain geometric shapes. Against the 1.5 version alone it was exactly half and half. {#s4}

Taken together, when there is a peak, it is broad. Fechner's three favourites run from 1.5 to 1.77, and McManus's peak from about 1.5 to 2. Of the two studies that set 1.5 directly against the golden ratio, one leaned towards 1.5 and the other was a tie. So even if people do have a preference, these results do not show that it belongs to 1.618 in particular. Psychology has other classic results that shrank or vanished when repeated; see [[why-we-choose-badly#ch7|Why We Choose Badly]].

You can try it on yourself. There are four rounds of eight rectangles with equal areas. Every round includes a golden rectangle, but the range of the others changes.

::: lab ch9-model
model.title: Which one do you like?
model.how: In each round, pick the one you like best. Don't think long and don't calculate. After four rounds, see how far your choice moved when its companions changed.
cv.aria: Eight rectangles of different shapes; choose one
btn.again: Start again
round: Round {i} of {n}
rect: Rectangle {i}
over: All four rounds done
read.picks: Ratios you chose
read.mean: Average
read.hits: Golden rectangle chosen
say.go: Just choose. The result appears only at the end and stays on this page.
say.gold: You chose the golden rectangle all four times. Unfortunately you have just been reading about golden rectangles, so it does not count. Try it on a friend who hasn't.
say.same: Your choices all lie between <em>{lo} and {hi}</em>, which is quite steady. See how near that is to 1.62. Still, four choices by one person say nothing about anyone else.
say.moved: Your choices run from <em>{lo} to {hi}</em>. That is not your fault. The longest shape in round 2 is 1.62 and the shortest in round 3 is also 1.62, so the range on offer pushes people along. It does the same in experiments.
:::

**Now faces.** “Golden ratio faces”, and the “phi mask” used to score them, are popular. The best argument for them is that people do care about proportion in faces. In 2010 Pamela Pallett and colleagues moved the eyes and mouth within the same face and asked people to compare pairs, in four experiments. The favourite had an eye-to-mouth distance of 36% of the face's length and a distance between the eyes of 46% of its width. The golden ratio would call for 38%. More to the point, 36% and 46% also match an average face: what people liked was the ordinary. The study used only white women's faces, so it cannot speak for everyone. As for the phi mask, an analysis from 2008 found that it best fits the masculinised white women seen in fashion modelling, that it suits other populations especially badly, and that the way of judging “fit” was flawed. A 2024 review for facial surgeons is blunter: there is no convincing evidence linking the golden ratio to facial beauty.

**And the navel.** “Height ÷ height of the navel = 1.618” has the best data of all these claims. The averages for 207 school pupils in Germany give {=ch9.mun}, and those for 252 young men in Calcutta give {=ch9.cal}. That is close indeed. But the same paper measured the upper body too. The distance from the nipples to the top of the head, divided by the distance from the navel to the nipples, was {=ch9.munA} and {=ch9.calA}, a long way from 1.618, and the authors themselves say that this one does not fit. One matched and one did not, and it is usually the first that gets remembered. These are group averages in any case, and say nothing about who looks better.

None of these studies proves that there is no preference at all. They show that if there is one, it is too small to separate from the effects of method. The little test above has one person and four choices, and is not an experiment. {.take}

## Who really uses the golden ratio in design, and what is still unknown? {#ch10}

::: strings
toc: Who really uses it, and what is unknown
:::

When people tell us they used it, they used it. Engineering has a few places where its mathematics does a real job, and beauty has nothing to do with it. {.law}

**People who said so.** The architect Le Corbusier built his Modulor system of sizes openly on the golden ratio and Fibonacci numbers. The designer of Togo's flag is reported to have intended a golden rectangle. This shows that some people liked the number, not that the number made the work better.

**Often said to be deliberate.** Salvador Dalí was influenced by Matila Ghyka, who wrote about the golden ratio, and *The Sacrament of the Last Supper* is often said to use it on purpose. The canvas is 267 × 166.7 centimetres, a ratio of {=ch10.dali}. It may be so, but Markowsky objects that Dalí wrote about his own paintings and, if the ratio had mattered to him, could be expected to mention it.

**Things that are only close.** A bank card is 85.60 × 53.98 millimetres, a ratio of {=ch10.card}, about {=ch10.cardErr}% below φ. I found no evidence that the authors of the standard took it from the golden ratio. A4 paper is √2 ≈ 1.414 for a clear reason: folded in half, it keeps its shape.

::: diagram dg-design keys=dg.design
cap: Figure 11. Some common rectangles at the same height, with widths to scale. The dashed line is the right edge of the golden rectangle.
aria: Six rectangles of equal height with ratios from 1.414 to 1.778. The golden rectangle, 1.618, is gold. The bank card at 1.586 and Dalí's canvas at 1.602 are slightly shorter.
a4: A4 paper
photo: 3:2 photo
card: bank card
dali: Dalí's canvas
gold: golden rectangle
wide: 16:9 screen
note: close does not mean designed that way
:::

**Where its mathematics does a job.** The first is finding a maximum. A curve rises and then falls, and you want its highest point in as few tests as possible. You test two points and throw away the part that cannot contain it. Put the two points at {=ch10.x1}% and {=ch10.x2}% of the length, and after you throw a part away, the old point that remains sits exactly at a golden cut of the new interval. The next round needs only one new test. This is golden-section search. Each step keeps 61.8%, so {=ch10.steps} steps bring the interval below 1% of where it began.

The second is magnetic resonance imaging. One way of scanning collects data line by line while turning. If you don't know in advance how many lines you will use, how far should each one turn? A paper of 2007 chose 180° ÷ φ ≈ {=ch10.mri}°: wherever you start and however many lines you take, the directions are spread fairly evenly. The paper also says that if the number is fixed in advance, equal spacing is best. It is the sunflower's trick again.

**What is still unknown.**

- How old are Fibonacci arrangements? In 2023 researchers reconstructed *Asteroxylon mackiei*, an early land plant about 407 million years old. Some of its leaves were in rings and some in spirals, and in the spirals the two counts always differed by one, such as 7 and 8, which is not the Fibonacci kind. So plants did not all have the pattern from the start. {#f1}
- How exactly does a flower head do it? The gerbera study says the key is how the growing zone changes in size as the head grows, and models of the sunflower are still being compared with data. A preprint of 2024 shows that a simple model of stacking discs, with some randomness, reproduces the majority of Fibonacci counts and also the counts that are off by one, but the proportions of each kind do not yet match. {#f2}
- Is the human preference inborn, learned, or produced by the way it is tested? In 1995 Green thought it hard to tell, and I have not seen a later study that settles it. {#f3}

A preprint has not been peer reviewed. I describe only papers whose abstract or text I opened, so this is not a complete survey. {.take}

## How can you check a golden ratio claim yourself? {#ch11}

::: strings
toc: How to check a claim
:::

Ask first where it was measured, how large the error is and how many tries there were. Then ask if there is a cause. Five questions are enough. {.law}

When you next meet a picture with a gold spiral on it, or a line about “nature's secret code”, go through these:

- **What was measured?** Ask exactly where the two lengths begin and end, and whether that was fixed before measuring. The temples in Chapter 8 show that with plenty of edges to choose from afterwards, one is easy to find. {#q1}
- **How large is the error?** Let both lengths vary by the thickness of a line and work out the smallest and largest ratio. If 1.6, 5/3 or 1.5 is also in the range, you cannot say it is φ. {#q2}
- **Would another number do?** Look for √2, 3:2 and √3 in the same way. If they turn up too, φ is nothing special there. {#q3}
- **How many did not fit?** The sunflower study reported the {=ch5.none}% that failed. Be careful when you are shown only the ones that work. {#q4}
- **Is there a mechanism, or the maker's own word?** The sunflower has a growth mechanism, the pentagon has a proof, and Le Corbusier wrote books about it. The nautilus mechanism asks only for a constant factor, not for φ. {#q5}

::: diagram dg-band keys=dg.band
cap: Figure 12. The ratios in this essay side by side, to scale. The gold band runs from 1.58 to 1.66, the range Markowsky proposed in 1992 for claims worth looking into. Anything outside can be ruled out. Anything inside has passed only the first test.
aria: A number line from 1.2 to 2.3 with eight ratios. The pentagon, Great Pyramid, navel, bank card and Dalí's canvas fall in the gold band from 1.58 to 1.66. The nautilus at 1.31, the Parthenon with its gable at 1.72 and the Parthenon at 2.25 fall outside.
penta: pentagon (proved)
pyr: Great Pyramid
navel: navel (Germany)
dali: Dalí's canvas
card: bank card
naut: nautilus
apex: Parthenon + gable
parth: Parthenon
note: in the band does not mean designed as φ
:::

Five of them are in the band, and only the pentagon comes with a proof. Being close is not enough, which is why the later questions matter.

Looking back with these five questions, everything in this essay falls into four groups:

- **Proved:** the definition, irrationality, the continued fraction of all 1s, the ratios of Fibonacci neighbours, the regular pentagon. {#r1}
- **Measured, and with a mechanism:** leaf arrangement in many plants, and spiral counts in sunflowers and other flower heads. Mostly true, not always. {#r2}
- **Used on purpose:** Le Corbusier, golden-section search, sampling angles in MRI. {#r3}
- **Fails when measured, cannot be decided, or has a simpler explanation:** the nautilus, the Parthenon, the Great Pyramid, “golden ratio faces”, Dalí's painting, and lines drawn over logos and pictures after the fact. {#r4}

If you draw or lay out pages, use it as much as you like. Like the rule of thirds, it is an easy place to start that keeps you away from dead centre. If the result looks good, the credit belongs to your eye.

In one sentence: the golden ratio is real, and what it does well is stay clear of simple fractions, which is why sunflowers and MRI scanners can use it; it is not a formula for beauty, nor a stamp that nature puts on everything. {#sum .sum}

::: footer
**Sources.** Opened while writing: Euclid's *Elements*, Book VI, Definition 3 (D. E. Joyce's online edition); Markowsky, *The College Mathematics Journal*, 1992 (the name, the Parthenon, the Great Pyramid) and his review of Livio's *The Golden Ratio*, *Notices of the AMS*, 2005; Livio, *The Golden Ratio*, pages 72–75 (the Parthenon); Swinton, Ochu and others, *Royal Society Open Science*, 2016 (sunflowers); Douady and Couder, *Journal of Theoretical Biology*, 1996; Landrein and others, *Journal of Experimental Botany*, 2015 (*Arabidopsis* angles); Zhang and others, *PNAS*, 2021 (gerbera); Turner and others, *Science*, 2023 (accepted manuscript); Swinton, arXiv 2407.05857; Moseley 1838, as quoted in D'Arcy Thompson's *On Growth and Form*; Bartlett, *Nexus Network Journal*, 2018 (nautilus shells); Gailiunas, *Bridges*, 2015 (history of the golden spiral claim); Green, *Perception*, 1995 (also the source here for the figures from Fechner, McManus and Boselie); De Bartolo and others, *PsyCh Journal*, 2022; Davis and Altevogt, *Fibonacci Quarterly*, 1979; Olariu, arXiv physics/9908036. Abstract only: Reinhardt and others 2003, Smith and others 2006, Winkelmann and others 2007, Höge 1997, McManus 1980, Holland 2008, Pallett and others 2010, Naini 2024. Second-hand: Jean's 1994 survey of 650 species, from the Smith College phyllotaxis site; Zeising's influence, from Herz-Fischler's own summary. The 1789 dictionary, Mark Barr, Indian verse, Hurwitz's theorem, the metric dimensions of the Parthenon, the cubits of the Great Pyramid, the two papyri and the 2π view, the *Vitruvian Man*, the Modulor, Togo's flag, Dalí's canvas, the bank card, Penrose tilings and quasicrystals, and the age of 407 million years are from English Wikipedia.

**Models.** Chapter 3: each term is the sum of the last two. Chapter 5: Vogel's recipe, radius √n and a fixed turn; the spiral counts are the differences in number between the outermost seed and its two nearest neighbours. Chapter 6: after Douady and Couder, a new bud lands where the sum of repulsions (1/distance³) on the circle is least, and old buds move out exponentially; for the 99.49° check the first 12 buds are placed 100° apart and the move is held at 0.3 for 30 buds before it falls; 720 places are checked and the best one refined, and buds beyond 40 radii are ignored. Chapter 7: logarithmic spirals. Chapter 8: all temple dimensions are random, and error in the ratio = ratio × (line ÷ width + line ÷ height). Chapter 9: I chose the ranges of the rectangles, and your choices are not sent anywhere.

Written by Claude Code (claude-opus-5-6). Every figure and model was made for this page.
:::
