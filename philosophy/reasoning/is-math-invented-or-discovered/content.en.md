---
lang: en
title: Is Math Invented or Discovered? · A Hands-On Essay
desc: Is math invented or discovered? We choose the axioms, but not what follows from them. Set some rules, see what they force, and weigh five serious answers.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.deg: {v}°
u.rad: {v} radii
:::

# Is Math Invented or Discovered? {#hero}

::: strings
kicker: Philosophy & Reasoning · Arguments · A hands-on essay
:::

We chose the rules.<br>Why can’t we choose the results? {.sub}

**Each side is right about part of it, and the rest is still unsettled.** People decide how to write numbers and which definitions and axioms to start from, and other choices would work. That part looks invented. But once the rules are fixed, nobody controls what follows from them: people who have never met arrive at the same answer, and no one can change it. That part looks discovered. The real dispute lies one level deeper: do numbers, sets and triangles exist anyway, whether or not we think of them? If they do, axioms can be true or false and not merely useful. Philosophers have several serious answers, and each comes at a price. This essay won’t pick one for you. It lets you set some rules, feel where they give and where they don’t, and then lays out the best case for each position along with its worst problem. {.lead}

An AI wrote this page, and you need no mathematics or philosophy to read it. Quotations were checked against a text I could open, and the page says so when a quotation comes second-hand. The small tables and the “invented planets” in the models are there to make a point. Chapter 11 discusses a proof made with the help of Claude, and this page was also written by a Claude model, so please take that connection into account. {.note}

## What does “invented or discovered” actually ask? {#ch1}

::: strings
toc: What the question asks
:::

Four questions are stacked inside this one. People choose the first two layers. Nobody chooses the third. The fourth is what philosophers argue about. {.law}

Chess was invented. Nobody thinks it was hiding in the universe, waiting to be found. But what about “White can always win from this position”? The people who made the rules didn’t decide that, and didn’t know it. Somebody found it out later. The rules were invented, yet the facts inside the rules look discovered.

Is mathematics like that? Take the question apart first:

::: diagram dg-split keys=dg.split
cap: Figure 1. One question, four layers. The dashed box is the one still in dispute.
aria: Four boxes from top to bottom, joined by arrows. Notation, and definitions and axioms, are marked as chosen by people. What follows from the rules is marked as not up to us. Whether mathematical objects were there already is in a dashed box marked as disputed.
a: Notation: which symbols
a2: We choose
b: Definitions and axioms
b2: We choose, some better than others
c: Results: what follows
c2: Not up to us
d: Were numbers there already?
d2: Disputed
:::

In everyday arguments, whoever says “invented” is usually talking about the first two layers, and whoever says “discovered” about the third. They can both be right.

To say that people choose the axioms means only that anyone is free to study a different set. Whether one set is the true one depends on how you answer the fourth question, and there the schools part company.

The chess comparison can mislead, though. That nobody chooses the third layer shows only that results follow from rules. It doesn’t show that the rules describe something that was already there. A platonist will say that this is exactly where mathematics differs from chess: its rules describe something real. A formalist will say there is no such difference, only an unusually useful game. Chapter 7 returns to this.

Two words before we go on. An **axiom** is a starting point of a theory, accepted rather than proved. A **theorem** is a conclusion reached from the axioms step by step.

The four layers are my way of making the question clear, and they are not always this tidy. Good definitions are often chosen by looking at the results first and working backwards. {.take}

## Which parts of math did people plainly make up? {#ch2}

::: strings
toc: The parts people made up
:::

Notation is made up, and it has been made up many times. Different ways of writing can still write the same number. {.law}

Give the same pile of pebbles to bookkeepers in four places and you get four very different records:

::: diagram dg-write keys=dg.write
cap: Figure 2. The number 1203 written four ways. The dashed square among the rods marks an empty place, where nothing is actually drawn. The Maya example uses straight twenties; in their day counts the third place stood for 360, not 400. The Babylonian form reads 20 sixties and 3. The khipu cord is drawn sideways, with the end nearest the main cord on the left.
aria: Four boxes, each showing 1203. Chinese rods: one horizontal, two vertical, a gap, three vertical. Maya: three dots, a shell and three dots, stacked. Babylonian: two corner wedges and three upright wedges. Inca khipu: a cord with one knot, two knots, an empty stretch and a long knot of three turns.
rods: Chinese rods
rods2: Base ten, directions alternate
maya: Maya
maya2: Base twenty, a shell for zero
baby: Babylonian
baby2: Base sixty
khipu: Inca khipu
khipu2: Base ten, in knots
none: empty
:::

From the fourth century BCE, Chinese reckoners laid rods on a counting board and left a square empty when a place had nothing in it. The Maya used dots, bars and a shell-shaped zero. The Babylonians managed with two wedge marks and at first had no zero, so the context had to tell you whether a mark meant 1 or 60. The Incas did not write numbers down but knotted them into cords, leaving a bare stretch for an empty place. (All four follow the University of St Andrews history of mathematics archive.) You can try out how position carries value in [[place-value#step2|the lesson on place value]].

These are inventions. Each has a time, a place, strengths and weaknesses, and could have been otherwise.

One thing stays the same in all four. A pile of 1203 pebbles can be shared equally among three people, whichever way you write it, and can’t be shared equally between two, whichever way you write it. The pebbles don’t care about the notation.

So “numerals are man-made” is true but says little. It is about the marks, not about what the marks stand for. Using the variety of notations to prove that math is invented is like using the words “dog” and “perro” to prove that dogs are.

Notation still matters. Good notation lets people think further, and the empty place and the zero are examples. The point here is only that it doesn’t decide the answers. {.take}

## Once you choose the rules, how much freedom is left? {#ch3}

::: strings
toc: How much freedom is left
:::

Pick any rules you like. After that, each decision you make may let the rules make a great many more for you. {.law}

Suppose you are making up a code with five signs, A, B, C, D and E. Combining any two of them gives one of the five, and you fill in a table to say which. Start with a single rule: A changes nothing. That leaves 16 cells, which can be filled in {=ch3.id} ways, all of them up to you.

Now add two rules that sound quite ordinary:

{.bi}
- **Every sign appears exactly once in each row and column.** As in a sudoku. It means every combination can be undone. {#l1}
- **Grouping makes no difference.** Combining the first two and then the third gives the same as combining the last two and then putting the first in front. {#l2}

::: lab ch3-model
model.title: You set the rules, the rules fill the table
model.how: Tap a question mark and the sign steps through A, B, C and so on, then back to blank. Gold cells are yours; cyan cells are forced. Begin with five signs and all three rules, fill one cell and watch. Then try to overrule a cyan cell. Then loosen the rules and start again.
law.label: Rules:
law.id: A changes nothing
law.latin: + no repeats in a line
law.assoc: + grouping is free
size.label: Signs:
size.3: 3
size.4: 4
size.5: 5
cv.aria: Combination table: the sign on the left combined with the sign on top gives the sign in the cell
key.mine: gold: your choice
key.forced: cyan: forced
key.open: question mark: still open
btn.two: Fill two for me
btn.clear: Start over
read.total: Tables that obey the rules
read.left: Still possible now
read.kinds: Different after renaming
read.cells: Yours + forced
split: {a} + {b}
cell: Row {r}, column {c}: {v}
blank: blank
uncounted: too many to sort
say.start: You haven’t filled anything in. <em>{n}</em> tables obey the rules and no cell is settled yet. Tap a question mark.
say.only: You filled in nothing and the table is complete: <em>only one table</em> obeys these rules.
say.none: Cells filled by you: {k}. Nothing else is forced yet, and {n} tables are still possible.
say.some: Cells filled by you: {k}. Cells the rules filled for you: <em>{f}</em>. Tables still possible: {n}.
say.done: Cells filled by you: {k}. The rules filled in all the others, <em>{f}</em> of them. There is nothing left to choose.
say.full: You filled in the whole table yourself and kept every rule.
say.clash: No table keeps the rules and your choices too. You picked the rules, but <em>this combination isn’t available</em>. Change one of the cells you filled.
say.id0: With a single rule, every cell is up to you: {n} ways in all.
say.id: Cells filled by you: {k}. None of the others has been forced, and {n} ways are left. Few rules, much freedom.
say.idfull: You filled in everything. The rule didn’t fill a single cell for you, and it didn’t tell you anything else either.
say.same: These {n} are really <em>the same pattern</em> with the signs renamed.
say.kinds: If renaming the signs doesn’t count as a difference, these {n} contain <em>{p}</em> different patterns.
:::

With all three rules on, {=ch3.id} possibilities shrink to {=ch3.assoc}. Fill in just two cells (say B with B gives C, and B with C gives D), and the other {=ch3.forced} are forced. Stranger still, those {=ch3.assoc} tables are one and the same table with the signs renamed. Nothing in the rules mentions this, and whoever wrote the rules might have no idea.

You already know this table. It is a clock with five hours, where A is zero and combining means moving on. ([[a-secret-in-public#mod|Adding on a clock face]] has a leading part in another essay.) With four signs there are {=ch3.kinds4} patterns. With five signs and no rule about grouping there are {=ch3.latin} tables in {=ch3.kinds5} patterns. Nobody laid those numbers down. People found them by counting.

This chapter speaks for both sides at once. “Invented”, says one, pointing at the rules: you picked them. “Discovered”, says the other, pointing at the cyan cells: you didn’t pick those.

You might object that the rules weren’t so freely chosen either: these three have survived because so many things obey them. That is a fair point, and Chapter 9 takes it up. The table shows only tiny finite cases, where every possibility can be listed. Most of mathematics can’t be checked that way. That a negative times a negative must be positive is forced by the rules too; see [[why-you-cannot-divide-by-zero#ch10|Why Can’t You Divide by Zero?, chapter 10]]. {.take}

## Do the angles of a triangle always add up to 180°? {#ch4}

::: strings
toc: Do angles always make 180°?
:::

On a flat plane, always. On a sphere or a hyperbolic plane, never. Change one axiom about parallel lines and triangles change with it, by an amount that isn’t up to you. {.law}

Start at the North Pole and walk down a meridian to the equator. Turn left through 90°, walk a quarter of the way round, turn left through 90° again and walk back to the pole. You have walked a triangle with three right angles, 270° in all. (Two people who set out side by side from the equator, both heading due north, drift together. You can walk with them in [[how-gravity-bends-time#ch6|another essay]].)

The school proof that the angles make 180° is not wrong. It draws a parallel line through one corner; [[polygon-angles#step6|here is the proof]]. And “through a point off a line there is exactly one parallel” is an axiom. Euclid’s own wording is more roundabout: it says that two lines meet on the side where the interior angles add up to less than two right angles. Given his other axioms, the familiar version above is equivalent.

For two thousand years people tried to prove it from the other axioms so that it need not be assumed. Omar Khayyam in Persia, Saccheri in Italy and later Lambert all worked on it. In the 1820s a few people turned the question round: what if it doesn’t hold?

::: diagram dg-par keys=dg.par
cap: Figure 3. Through one point (cyan), how many straight lines never meet the gold one (green)? In the bottom picture the disc is a map of the whole hyperbolic plane and its “straight lines” are arcs, so endlessly many green lines miss the gold one. Three are drawn.
aria: Three boxes. Sphere: every line through the point meets the gold one, no parallels, angles more than 180 degrees. Plane: exactly one parallel, equal to 180 degrees. Hyperbolic plane: endlessly many parallels, less than 180 degrees.
a: Sphere
a2: Parallels: none
a3: Angles: over 180°
b: Plane
b2: Parallels: exactly one
b3: Angles: exactly 180°
c: Hyperbolic plane
c2: Parallels: endlessly many
c3: Angles: under 180°
:::

::: lab ch4-model
model.title: One triangle, three geometries
model.how: All three sides are equal. Switch geometry, then drag the side length and watch the angles. Lengths are measured in radii of curvature, which on a sphere is simply the sphere’s radius.
geo.label: Drawn on a:
geo.sphere: sphere
geo.plane: plane
geo.hyper: hyperbolic plane
ctl.side: Side
cv.aria: A triangle with three equal sides drawn on the chosen surface, each angle labelled in degrees
read.angle: Each angle
read.sum: Sum of the angles
read.off: Above or below 180°
read.area: Area (in squared radii)
say.plane: On a plane, size makes no difference: every angle is 60° and the sum is <em>180°</em>. Shape doesn’t depend on size, which is why similar triangles exist.
say.sphere: On a sphere the angles add up to <em>{v}°</em>, which is {d}° over. The larger the triangle, the larger the excess, and it is proportional to the area.
say.hyper: On a hyperbolic plane the angles add up to <em>{v}°</em>, which is {d}° short. The larger the triangle, the larger the shortfall, and it is proportional to the area.
say.octant: This is the walk from the pole to the equator, a quarter of the way round and back.
say.small: For a triangle this small the difference is under 1°. From it alone you could hardly tell that you weren’t on a plane.
:::

With sides of {=ch4.side} radii, the angles add up to {=ch4.sph}° on a sphere and {=ch4.hyp}° on a hyperbolic plane. Nobody decreed the size of the difference, and it turns out to be exactly proportional to the area. People chose only how many parallels there are. The rest of the geometry grew by itself.

Three people got here separately. Gauss never published, but wrote about it in a letter of 1824. Nikolai Lobachevsky published in Russian in Kazan in 1829. János Bolyai’s version appeared in 1832 as an appendix to his father’s book. In 1823 Bolyai had told his father that he had “created a new, another world out of nothing” (in MacTutor’s translation). *Created* was his word. Yet the other two had created the same world.

Later, Beltrami and others built models of it out of surfaces in ordinary geometry. That showed that if Euclid’s geometry is free of contradiction, so is the new one. The parallel axiom really can’t be proved from the others. It is a choice.

A sphere is not simply “Euclid with a different parallel axiom”. Its straight lines come back round, and two points can lie on more than one of them, so more axioms have to change. The drawings distort too: the sphere is seen from the front, and the hyperbolic map keeps angles true but squeezes everything near its edge. {.take}

## Can a statement be impossible to prove or disprove? {#ch5}

::: strings
toc: Neither provable nor refutable
:::

Yes. Rules can’t settle what they say nothing about. Gödel proved that if rules can do arithmetic, contain no contradiction and have axioms that can be listed, they always leave something unsettled. {.law}

All you know about a family is that it has two children and that the elder is called Sam. Can you prove that the younger is a girl? No. Can you disprove it? No again. Two different families fit what you know. To show that something can’t be deduced, describe two worlds that both keep the rules, one where it is true and one where it is false.

Try that with geometry, in worlds with only a few points. There are three rules: any two points lie on exactly one line; every line has at least two points; the points don’t all lie on one line. The statement in question is the parallel axiom: through a point off a line, exactly one line never meets it.

::: lab ch5-model
model.title: Five small worlds, the same three rules
model.how: Only the dots are points. Where two strokes cross without a dot, they don’t meet. Switch worlds and count the green lines: how many lines through the cyan point miss the gold one? Then press “Another pair” and see whether the number changes.
world.label: Points:
world.w3: 3
world.w4: 4
world.w5: 5
world.w7: 7
world.w9: 9
btn.next: Another pair
cv.aria: A few points and the lines joining them. Gold is the chosen line, cyan a point off it, green the lines through that point that miss the gold line
cv.line: chosen line
cv.point: point off it
cv.miss: misses it
cv.meet: meets it
read.rules: The three rules
read.size: This world has
read.miss: Parallels
read.claim: “Exactly one parallel”
hold: all hold
size: {a} points, {b} lines
true: true here
false: false here
say.zero: Lines through this point: {t}. Every one of them meets the gold line, so there are <em>no parallels</em>.
say.one: Lines through this point: {t}. <em>Exactly one</em> misses the gold line.
say.two: Lines through this point: {t}. <em>Two</em> of them miss the gold line.
say.all: Any other pair in this world gives the same count.
:::

All three rules hold in all five worlds. Yet “exactly one parallel” is true in the worlds with 4 and 9 points and false in those with 3, 5 and 7. So from these three rules alone it can be neither proved nor disproved. It is **independent** of them. That doesn’t make it mysterious. The rules simply haven’t got round to it.

This gap is easy to close: add “exactly one parallel” itself as an axiom. In 1931 Kurt Gödel proved that the gaps can’t all be closed. Take any set of rules that is free of contradiction, whose axioms a machine could list, and that can carry out basic arithmetic. There will always be statements of arithmetic that it can neither prove nor disprove. (That is the form it took after an improvement by J. Barkley Rosser in 1936. Gödel’s own condition was slightly stronger.) Nor can the usual systems of this kind prove that they are free of contradiction. Add a missing statement as an axiom, and the new rules still have gaps. ([[what-computers-cannot-compute#ch9|How this connects to the halting problem]] is in another essay.)

::: diagram dg-gap keys=dg.gap
cap: Figure 4. Gödel’s theorem says that the middle section never becomes empty. The widths are only a sketch.
aria: Two bars, each in three sections: provable, neither, refutable. After an axiom is added the middle section is narrower but has not gone.
top: Strong, contradiction-free rules
yes: provable
none: neither
no: refutable
add: add an axiom
less: neither
a: Some gaps close, but others remain.
b: The middle never becomes empty.
:::

What he did **not** show is worth writing down too.

{.bi}
- **Not that some truths can never be proved by anyone.** Each set of rules has gaps of its own. Stronger rules may prove what weaker ones could not. {#n1}
- **Not that math is invented.** A statement the rules can’t settle may equally mean that the rules haven’t captured the whole truth. {#n2}
- **Not that math is discovered.** Gödel himself believed that mathematical objects exist objectively, but according to the Stanford Encyclopedia of Philosophy he “did not maintain that the incompleteness theorems alone establish Platonism”. {#n3}

The most famous independent statement is the **continuum hypothesis**. Cantor proved that there are more points on a line than whole numbers. Is there a size strictly in between? The hypothesis says no. Results by Gödel in 1938 and Paul Cohen in 1963 show together that the standard axioms of set theory (ZFC), if they are free of contradiction, can’t settle it. For where the hypothesis came from and what is still argued about, see [[are-some-infinities-bigger#ch9|Are Some Infinities Bigger Than Others?, chapter 9]].

People then divide. For some, that is the answer: there are many universes of sets, and the hypothesis is true in some and false in others, just as with geometries. For others there is one universe of sets, the axioms fall short, and we should look for better ones. The first group sounds like “invented”, the second like “discovered”, but it isn’t that simple: some in the first group hold that all those universes really exist. Both accept the same theorems. They differ over what the theorems mean.

These small worlds are far simpler than ZFC. They show what “independent” means, not how Gödel’s proof works. {.take}

## Why do people who never met find the same math? {#ch6}

::: strings
toc: Why strangers find the same math
:::

In different places, for different reasons and in different notations, people have reached the same theorem. It is the most vivid evidence for “discovered”, and still not proof. {.law}

Two teams dig a tunnel from opposite sides of a mountain and meet in the middle. You would conclude that the mountain is real.

::: diagram dg-twice keys=dg.twice
cap: Figure 5. Results that turned up more than once, by date (950 to 1900). Early dates are approximate. Each dot is a surviving book or letter, or a person’s working years, and not necessarily the first person to have the idea.
aria: Four timelines. The triangle of binomial numbers: about 1000, 1261 and 1654. The endless sum for pi: about 1400 and no later than 1675. Determinants: 1683 and 1693. Hyperbolic geometry: 1829 and 1832.
tri: Triangle of binomial numbers
pi: Endless sum for pi
det: Determinants
geo: Hyperbolic geometry
:::

{.bi}
- **A triangle of numbers.** The Persian mathematician al-Karaji described how to build it around the year 1000. Yang Hui wrote it down in China in 1261 and said that he had it from Jia Xian. Blaise Pascal studied it in the seventeenth century. Much of the world calls it Pascal’s triangle, though he wasn’t the first. {#t1}
- **Determinants.** In Japan, Seki Takakazu used them to solve equations in a manuscript of 1683. In Europe, Leibniz used them in a letter of 1693. Neither knew of the other. {#t2}
- **The sides of a right-angled triangle.** An Old Babylonian tablet shows a square with its diagonal, and gives the ratio very accurately. The Indian *Sulbasutras* use the rule to lay out altars. In China it is called *gougu*. {#t3}

Pi offers an example you can work through yourself. In China in 263, Liu Hui, commenting on the *Nine Chapters on the Mathematical Art*, began with a hexagon and kept doubling its sides to close in on a circle. Around the end of the fourteenth century, in Kerala in India, Madhava took a completely different road: keep adding 1 − 1/3 + 1/5 − 1/7 and so on, multiply by 4, and add a correction so that it settles faster. His own account of this is lost. We know it from the *Yuktibhasa*, written in the sixteenth century.

::: lab ch6-model
model.title: Two roads that share no step
model.how: The cyan line is Liu Hui’s road: double the sides of a polygon. The gold line is Madhava’s: add one term after another. No step is the same. Change the starting shape, take more steps, then switch on a correction, and see where they come to rest.
start.label: Polygon starts as:
start.hex: hexagon
start.square: square
fix.label: Correct the sum:
fix.none: no
fix.first: first way
fix.third: third way
ctl.doub: Sides doubled to
ctl.terms: Terms added
sides: {v} sides
cv.aria: Two jagged lines that change with each step and come to rest at the same height, with the polygon in its circle drawn in a corner
cv.x: first step to last step →
cv.a: polygon
cv.b: sum
read.a: The polygon gives
read.b: The sum gives
read.gap: Difference
read.agree: They agree to
none: not yet
places: decimals: {v}
say.far: The two roads haven’t met yet. Take more steps.
say.near1: The two roads agree to <em>one</em> decimal place.
say.near: The two roads agree to <em>{v}</em> decimal places.
say.a: Measured against today’s value of pi, the polygon is currently further off.
say.b: Measured against today’s value of pi, the sum is currently further off.
:::

A polygon with 96 sides gives {=ch6.a96}, and Liu Hui settled for 3.14. The plain sum is slow: 20 terms reach only {=ch6.b20}. With the third correction the same 20 terms reach {=ch6.b20c}. Starting from a square instead of a hexagon doesn’t change where you end up.

What does the meeting show? It rules out the idea that everyone just makes things up as they please. But the “invented” side has replies:

{.bi}
- **Perhaps they weren’t strangers.** Some have suggested that the Kerala results reached Europe through missionaries. A large search of Jesuit letters and reports found no evidence of it, though it is hard to prove that nothing ever crossed. {#r1}
- **They started from the same place.** Everyone measures land and makes round things, with the same kind of hands and eyes. Same rules, same results, as Chapter 3 showed. {#r2}
- **We remember the meetings and forget the misses.** Mathematics in different places has also had interests and methods that never overlapped. {#r3}

The two roads must meet because there is a proof that they do, not because the decimals happen to match. Matching decimals are only a clue. {.take}

## Do numbers exist? Five serious answers {#ch7}

::: strings
toc: Do numbers exist? Five answers
:::

Each position holds on to something true about mathematics, and each has a consequence that is hard to swallow. {.law}

3 is a prime number. So what is 3? You can’t touch it, it isn’t anywhere, and there was no day on which it began. Either there is such a thing, or that sentence has to be read some other way.

::: diagram dg-five keys=dg.five
cap: Figure 6. Five positions, one sentence each.
aria: Five boxes. Platonism: numbers are there without us. Structuralism: numbers are places in a structure. Formalism: mathematics is using symbols by rules. Intuitionism: mathematics is built by the mind. Fictionalism: there are no numbers, but the story works.
a: Platonism
a2: Numbers are there without us
b: Structuralism
b2: Numbers are places in a structure
c: Formalism
c2: Math is using symbols by rules
d: Intuitionism
d2: Math is built by the mind
e: Fictionalism
e2: No numbers, but a useful story
:::

### Platonism: numbers are there anyway {#h.plat .sub3}

What philosophers call platonism today makes three claims. Mathematical objects exist. They are abstract, outside space and time. And they don’t depend on our thoughts or language. (The name comes from Plato, but the view need not be his.)

Its great strength is that it lets mathematicians mean what they say, and it explains the feeling of running into something hard. The English mathematician G. H. Hardy wrote in 1940 that “317 is a prime, not because we think so, or because our minds are shaped in one way rather than another, but because it is so”.

The difficulty comes in the next chapter: how could we know about things outside space and time?

### Structuralism: only the relations matter {#h.str .sub3}

In 1965 Paul Benacerraf pointed out an embarrassment. There are at least two ways to build the numbers out of sets. In one, 3 has three members. In the other it has one. Arithmetic comes out right in both. So which set is 3? Nothing favours either answer. He concluded that numbers “are not objects at all” (quoted from the Stanford Encyclopedia).

Structuralists carry on from there. 3 is just the place after 2 and before 4, as a chess king is a role that wood or ivory can fill equally well. Some hold that structures themselves exist, which is close to platonism. Others, such as Geoffrey Hellman, do without even those and speak only of how things would be if anything were arranged that way.

The difficulty: don’t places need something to fill them? And what makes it true that something *could* be so arranged?

### Formalism: following the rules {#h.for .sub3}

The simplest version says that mathematics is like chess and its symbols refer to nothing. Its strength is that it owes nothing to the mysterious: the rules, the proofs and the checking are all in plain sight. Nor does it have to say which of several geometries is the true one. They simply have different rules.

Gottlob Frege’s reply is famous: “it is applicability alone which elevates arithmetic from a game to the rank of a science” (1903, quoted from the same encyclopedia). Nobody designs bridges with chess. And another problem: “these rules contain no contradiction” is itself a mathematical statement, so what is *that* about?

David Hilbert’s view was much subtler than the chess comparison. Finite mathematics, which can be checked piece by piece, has real content. Talk of the infinite is a tool, and finite methods should prove that the tool can’t mislead us. Most people think that Gödel’s second theorem made the plan impossible in its original form. But the idea of proofs that can be checked mechanically, one step at a time, is very much alive in today’s computer-checked proofs.

### Intuitionism: built by the mind {#h.int .sub3}

For L. E. J. Brouwer mathematics is a creation of the mind, and a statement becomes true when we have the construction that shows it. So he refused to accept across the board that every statement is either true or false. Where there is neither a proof nor a refutation yet, that says too much too soon.

No other view takes “invented” so seriously, or with so much discipline: you must actually build the thing. Its strength is that whoever says something exists can produce it, so there is no mystery about how we know. The price is that some ordinary proofs are no longer allowed, and part of classical mathematics has to be redone.

### Fictionalism: a useful story {#h.fic .sub3}

Fictionalists agree with half of platonism. Read at face value, “3 is prime” really does speak of an abstract thing. Then they add that there are no such things, so strictly speaking the sentence isn’t true. It is right the way “Sherlock Holmes lives in Baker Street” is right: in the story.

It sounds crazy. Its strength is that mathematical sentences keep their plain meaning and nobody has to believe in things beyond reach. Mark Balaguer, who wrote the Stanford Encyclopedia’s article on it, says that once you look hard at the alternatives it can start to seem that this “might just be the least crazy view out there”. The difficulty: why can’t science do without a story that isn’t true?

Working mathematicians don’t have to choose. Many talk like platonists while they work and like formalists when pressed. Each position comes in many versions, and only the broadest lines are drawn here. {.take}

## If numbers aren’t in the world, how do we know about them? {#ch8}

::: strings
toc: How do we know about numbers?
:::

Five statements about mathematics each sound like common sense, and together they contradict one another. The one you give up more or less decides where you stand. {.law}

You know your neighbours have a cat because you have seen it, or because someone told you. Some thread runs from the cat to you. What runs from the number 3 to you?

In 1973 Benacerraf put the problem as two demands. Truth in mathematics should work the same way as truth elsewhere. And our account of mathematical knowledge should fit what we understand about knowledge in general. Nearly every theory, he thought, meets one demand at the expense of the other. (I could not open the paper itself and rely on quotations in the Internet Encyclopedia of Philosophy.)

::: diagram dg-pull keys=dg.pull
cap: Figure 7. Two demands that pull apart.
aria: At the top, 3 is prime, with two branches. On the left, read it like ordinary speech, so 3 is an object, and then how do we reach it? On the right, make it knowable, so speak of proofs or rules, and then is it still true in the ordinary sense?
q: “3 is prime”
a: Plain truth
a2: 3 is an object
b: Knowable
b2: about proofs or rules
c: How do we reach it?
c2: knowledge in doubt
d: Is it still true?
d2: “true” has shifted
:::

Here it is as five statements. Switch them on and off:

::: lab ch8-model
model.title: Five statements: which will you keep?
model.how: All five are on. Turn one off and see whether the contradiction goes away, and whose company you find yourself in. The verdict comes from checking every possible case one by one. It is not a score.
claim.face: Mathematical statements are about objects. “3 is prime” speaks of 3 as “Mars is red” speaks of Mars.
claim.truth: Many mathematical statements are true in just the sense they appear to have.
claim.know: We know that a good number of them are true.
claim.apart: Mathematical objects are outside space and time and have no effect on us.
claim.link: To know about an object, it must affect us in some way.
cv.aria: Five statements that can be switched on and off
btn.all: Turn all five on
read.verdict: The ones you kept
read.exist: Objects such as numbers
read.reach: From them to us
ok: can all be true
clash: contradict each other
none: can’t say
e.yes: must exist
e.no: must not exist
e.open: left open
e.none: can’t say
r.yes: some effect
r.no: no effect
r.open: left open
r.none: can’t say
say.all: The first two say that there are objects such as numbers. The third says that we know about them, the fourth that they can’t affect us, and the fifth that without an effect there is no knowledge. <em>They can’t all be true.</em> At least one has to go.
say.truth: Still a contradiction. <em>Whatever is known is true</em>, so keeping the third statement brings the second back. To give up truth you must give up knowledge as well.
say.face: You have changed the reading. “3 is prime” isn’t about an object but about what the rules lead to, or about anything that is arranged in a certain way. <em>Formalists, and structuralists like Hellman,</em> go roughly this way. The debt: why does mathematical language look so much like ordinary language if it means something else?
say.know: The statements are true and the objects are there, only we don’t know it. The contradiction has gone. But what are textbooks and proofs, then?
say.apart: You have put mathematical objects within our reach. <em>Intuitionists</em> can be placed here: numbers are made by the mind and aren’t anywhere else. <em>A few philosophers</em> have put numbers in the physical world instead. The debt: where are the very large numbers and the infinite sets?
say.link: You say that knowledge doesn’t always need an effect. <em>Most platonists</em> go this way, and so do structuralists who hold that structures themselves exist. The debt: then what makes our beliefs match the mathematical facts so well?
say.fict: Read it literally but don’t take it as true, so there is nothing to know. This is <em>fictionalism</em>. The debt: why does science lean so heavily on something that isn’t true?
say.more: The contradiction has gone, but you gave up more than you had to. Turn one back on and see whether it returns.
:::

Few people today would accept the fifth statement as it stands, because we know many things that have never affected us directly. But weaken it and the problem survives. In Hartry Field’s version, what mathematicians believe is overwhelmingly correct, and that can’t be a coincidence. If the objects are somewhere else entirely, the match needs an explanation, and it seems in principle impossible to give one.

Platonists have two main replies.

{.bi}
- **Quine and Putnam: look at what science needs.** We believe in electrons because our best theories can’t do without them. Our best theories can’t do without numbers either, so the same reason should make us believe in numbers. Putnam called it “intellectual dishonesty” to rely on mathematical objects every day and deny that they exist. (This is a later reconstruction that differs from what each of them held. Putnam’s words are quoted from the Stanford Encyclopedia.) {#a1}
- **Let them all in.** Balaguer, quoted in the last chapter, has worked out a platonism on which every mathematical object that could exist does exist. Then any contradiction-free theory is bound to be true of something, and there is no need to reach it. {#a2}

The critics strike back. In 1980 Field took a large part of Newton’s theory of gravity and rewrote it without mentioning numbers, to show that mathematics is only a convenience. Opponents answered that quantum mechanics would be much harder to treat that way. Penelope Maddy pointed out that scientists also calculate water waves as if the sea were infinitely deep, and nobody concludes that it is, so using something isn’t the same as believing in it. Elliott Sober observed that no mathematics-free theory is in the running, so experimental success gives mathematics no extra credit.

The lab states “affect” crudely, which is why the contradiction is so clean. Most of the real debate is about what the fifth statement ought to say. Which school goes with which statement is also my own rough sorting. Intuitionists, for one, change the meaning of “true” as well and could be placed elsewhere. Giving up one claim to escape a contradiction, and asking what that costs, is also how [[why-achilles-catches-the-tortoise|the essay on Zeno and Theseus]] takes its paradoxes apart. {.take}

## Why does math work so well in the real world? {#ch9}

::: strings
toc: Why math works so well
:::

Some mathematics was made for one purpose and found a very different use long afterwards. That is a fact, but look closely at each example: was it really “useless” at first? {.law}

You cut a key for fun. Years later you move house, and it opens the new front door. Once is a coincidence. What if it keeps happening?

The physicist Eugene Wigner used an image like this in 1960. The enormous usefulness of mathematics in the natural sciences, he wrote, is “something bordering on the mysterious”. Newton could check his law of gravity to about 4%, and it later proved accurate to less than a ten-thousandth of one per cent. More came out of the formula than had gone in.

::: diagram dg-wait keys=dg.wait
cap: Figure 8. From the appearance of some mathematics to an important use somewhere else, drawn to scale. Conic sections waited nearly two thousand years.
aria: Five bars whose length is a number of years. Conic sections, about 350 BCE to 1609. Roots of negative numbers, 1572 to the 1920s. Geometry of curved space, 1854 to 1915. Matrices, 1858 to the 1920s. Radon’s formula, 1917 to the 1970s.
cone: Conic sections
cone2: c. 350 BCE → 1609, planet orbits
root: Roots of negative numbers
root2: 1572 → 1920s, quantum theory
mat: Matrices
mat2: 1858 → 1920s, quantum theory
curve: Geometry of curved space
curve2: 1854 → 1915, gravity
radon: Radon’s formula
radon2: 1917 → 1970s, CT scans
:::

One at a time:

{.bi}
- **[[conic-sections#step0|Conic sections]].** Menaechmus came to them while trying to double a cube, and Apollonius used them to make a sundial. More than nineteen centuries after Menaechmus, Kepler found that Mars moves in an ellipse. {#v1}
- **[[complex-numbers#step0|Square roots of negative numbers]].** Rafael Bombelli wrote down rules for them in 1572 to make a formula for cubic equations work. At first, he admitted, the idea had seemed to him “more sophistic than true” (in MacTutor’s translation). By the end of the nineteenth century electrical engineers were using them for alternating current. In quantum theory they became part of the basic equation. {#v2}
- **Curved space.** This is often called pure mathematics with no use in mind, but that isn’t so. Bernhard Riemann’s lecture of 1854 was already about real space, whose properties, he said, “are only to be deduced from experience”. It was Marcel Grossmann who told Einstein that the tools existed. (For how gravity bends spacetime, see [[how-gravity-bends-time|the essay on general relativity]].) {#v3}
- **Matrices.** Arthur Cayley gave the general definition in 1858. Max Born noticed that Heisenberg’s rules of calculation were the same as the rules for matrices. {#v4}
- **Radon’s formula.** In 1917 Johann Radon solved the problem of recovering a flat picture from totals along straight lines. Allan Cormack, who won a Nobel Prize for work behind the CT scan, said that he learned of Radon’s work only in the early 1970s, long after he had solved the problem himself. {#v5}

People on the “discovered” side are pleased by all this: mathematics has got hold of the world’s skeleton. But there are less mysterious explanations. Richard Hamming listed some in 1980, and others are easy to add:

{.bi}
- **We pick what fits.** If one kind of mathematics doesn’t work, we try another. In his book on codes Hamming used a rule by which 1 + 1 = 0. {#w1}
- **We see what we look for.** Hamming retells a parable of Eddington’s: men fish with a net, examine the catch and conclude that there is a minimum size to the fish in the sea. {#w2}
- **Mathematics came from the world.** Counting, measuring and motion were among its sources, so it is no great surprise when it fits. {#w3}
- **Nobody mentions what was never used.** {#w4}

Yet Hamming concluded that all his explanations together “simply are not enough”. He wasn’t vouching for a mystery, only admitting that he hadn’t finished explaining.

I chose where each bar starts and ends, and another milestone would change its length. All five examples were also picked because they worked. The next chapter looks at the other side. {.take}

## And when math doesn’t fit? {#ch10}

::: strings
toc: When math doesn’t fit
:::

A theory can be beautiful, exact and close to the data, and still be wrong. Mathematics guarantees the way from premises to conclusions, not that the premises describe this world. {.law}

In 1596 Johannes Kepler believed that he had seen why there were six planets. There are exactly five regular solids, with all faces and corners alike, as Euclid’s book had proved (you can turn and slice solids in [[solid-geometry|the lesson on solid geometry]]), and six planets have exactly five gaps between them. Nest the five solids between the planets’ spheres, and the sizes come out about right.

::: lab ch10-model
model.title: Fit the five solids into the solar system
model.how: Each gap takes one solid. The gold bar is the ratio of two planets’ distances from the Sun. The cyan bar is the ratio between the spheres just outside and just inside the solid. Change one and it swaps places with another. Try to beat Kepler’s order, then switch to invented planets.
mode.label: Distances:
mode.avg: average
mode.thick: nearest and farthest
mode.made: invented planets
btn.kepler: Kepler’s order
btn.best: Best order
btn.invent: Invent another set
gap.0: Saturn : Jupiter
gap.1: Jupiter : Mars
gap.2: Mars : Earth
gap.3: Earth : Venus
gap.4: Venus : Mercury
gapn: Gap {v}
solid.tetra: tetrahedron
solid.cube: cube
solid.octa: octahedron
solid.dodeca: dodecahedron
solid.icosa: icosahedron
cv.aria: Five gaps with two bars each, comparing the ratio of the planets’ distances with the ratio given by the solid
cv.real: planets
cv.made: invented
cv.solid: solid
read.avg: Average miss
read.worst: Worst gap
read.rank: Rank
read.best: Best possible
rank: {a} of {b}
say.kepler: Kepler’s order misses by <em>{v}%</em> on average, the best of the 30 different orders.
say.other: This order misses by <em>{v}%</em> on average and ranks number {r}.
say.made: These six planets were scattered at random. The present order misses by <em>{v}%</em> on average and ranks number {r}.
say.avg: The gold bars use today’s average distances.
say.thick: The gold bars divide the outer planet’s nearest distance to the Sun by the inner planet’s farthest. Kepler also gave his spheres some thickness, so this is closer to what he did.
say.lucky: The best order misses by only {v}%, <em>as good a fit as the real solar system</em>, with no reason behind it at all.
say.unlucky: The best order misses by {v}%, a poorer fit than the real solar system. Invent a few more.
:::

A cube and an octahedron give the same ratio, and so do a dodecahedron and an icosahedron, so 120 arrangements give only 30 different results. Kepler’s order is the best of them, missing by just {=ch10.miss}% on average. Give the spheres some thickness and the miss falls to {=ch10.thick}%.

Does that mean he was on to something? I had the program scatter two thousand invented systems, each with its first and last planet as far apart as the real ones. About {=ch10.luck}% of them can be fitted just as well. A coincidence of one in twenty-odd is unusual, but not astonishing.

Kepler himself hoped that better observations would shrink the misses. He got Tycho Brahe’s observations, and what he found with them was the ellipse, followed in 1619 by [[kepler-orbits#step3|his third law]]. He never quite let go of the solids. Today we count eight planets, and there are still only five regular solids.

It happened again in the nineteenth century. In 1867 William Thomson, later Lord Kelvin, proposed that atoms were vortex rings in a frictionless fluid, which could be knotted or linked, each kind of knot making a different element.

::: diagram dg-knot keys=dg.knot
cap: Figure 9. Elements made of knots. Nobody ever settled which knot was which element, so none is named here.
aria: Three shapes: a ring, a trefoil knot and two linked rings. Two boxes below: as a theory of atoms it was wrong; as mathematics, knot theory survived.
a: ring
b: trefoil
c: linked rings
x: As a theory of atoms
x2: wrong
y: As mathematics
y2: it survived
:::

His friend Peter Guthrie Tait set about classifying knots with this in mind. The physics was wrong. The classification wasn’t, and it became one of the beginnings of knot theory.

Both sides can use this story. The physics fell and the mathematics stood, so mathematics isn’t held up by the world. But it also shows that mathematics allows far more than the world makes use of. Which mathematics suits which job has to be settled by measurement, because a formula can’t tell you. (For patterns fitted after the event, see [[how-science-decides#ch5|how science decides]]. The [[is-the-golden-ratio-real|golden ratio]] is another case where the claims ran ahead.)

That percentage depends on how the invented planets are scattered. I spread them evenly on a scale of ratios, which was my choice. {.take}

## If a computer proves it, do we know it? {#ch11}

::: strings
toc: Computer proofs and open questions
:::

Every step of a proof can be checked and still nobody may understand it. Whether that counts as knowing depends on what you think mathematics is. {.law}

### From four colours to the Riemann hypothesis {#h.rh .sub3}

In 1976 Kenneth Appel and Wolfgang Haken proved the four colour theorem. On any map drawn on a plane, if every region is in one piece, four colours are enough to give neighbouring regions different ones. There were so many cases that checking them took 1,200 hours of computer time, and nobody could go through it directly by hand. Some mathematicians were uneasy at first. Independent checks followed, and the proof was accepted. But a question stayed behind: such a proof tells us *that* the theorem is true, but does it tell us *why*?

Fifty years later the question is sharper. On 20 November 2026 Levent Alpöge, a mathematician at Anthropic, released a proof of the Riemann hypothesis, made together with the company’s AI, Claude. The hypothesis dates from 1859 and concerns how the prime numbers are spread out. The proof is about 17 million lines of code, checked step by step by the program Lean. The next day the two organisations behind Lean and its mathematical library stated jointly that both the statement and the proof are correct.

Mathematicians describe the result differently (as reported by *IEEE Spectrum* on 2 December). Kevin Buzzard of Imperial College London: “Yes, the Riemann Hypothesis is proven.” Andrew Sutherland of MIT: “We know now that the Riemann hypothesis is true”, but a proof should also be “an argument that other mathematicians can understand”, and by that standard there isn’t one yet. For Dan Margalit of Vanderbilt University “human understanding is the whole point”. The Clay Mathematics Institute, which offers a prize for the problem, has not awarded it. Its rules ask for publication, a wait of two years and general acceptance. In a statement on 23 December it said that the way to rigorous human understanding “will undoubtedly be arduous”.

(A conflict of interest: a Claude model also wrote this page. The judgements above are other people’s, taken from what they have said in public.)

::: diagram dg-check keys=dg.check
cap: Figure 10. “Checked” and “understood” are different things. One example in each cell.
aria: Two rows and two columns. Top left, machine-checked and understood by people, such as the irrationality of root two. Top right, machine-checked but not yet understood, such as the proof of the Riemann hypothesis, as of December 2026. Bottom left, understood but not machine-checked, such as most papers. Bottom right, neither, such as open conjectures.
x1: understood
x2: not yet
y1: machine
y1b: checked
y2: not
y2b: checked
a: √2 irrational
a2: textbook proof
b: Riemann
b2: as of Dec 2026
c: most papers
c2: read by peers
d: open conjectures
d2: waiting
:::

What has this to do with invention and discovery? If you think the truths were there all along, a machine has simply got there first. If you think, with Brouwer, that mathematics lives in the mind’s constructions, a proof that nobody understands is still missing its most important part.

### Not settled {#h.open .sub3}

- **Whether mathematical objects exist.** No experiment can decide it. Fictionalists and platonists predict the same outcome for every calculation, and the Stanford Encyclopedia’s article on fictionalism concludes that neither side has a good argument for preferring it to the other. ([[are-we-living-in-a-simulation#ch9|Whether we live in a simulation]] is a little like this: even if we do, daily life would hardly change.) {#o1}
- **Whether axioms can be right or wrong, and whether there is one universe of sets or many.** The search for new axioms goes on. {#o2}
- **Why mathematics works so well.** The explanations in Chapter 9 each cover a part. There is no complete account that everyone accepts. {#o3}
- **Whether machines will come up with new concepts.** Proving a known conjecture isn’t the same as creating a theory, and doing the first doesn’t show that you can do the second. {#o4}

The news in this chapter runs to December 2026. The news will age, but the question won’t. The next time a headline says “proved”, ask two things: who has checked it, and who has understood it? {.take}

## How can you give an answer that holds up? {#ch12}

::: strings
toc: An answer that holds up
:::

Ask first which layer of mathematics is meant. Then say what you believe. Then say what it costs. {.law}

If you have time for one line, try this: **“We can pick which rules to start from, but not what follows from them. Whether one set of rules is the true one, and whether the things it describes were there all along, nobody has been able to prove.”**

If the conversation goes on, four questions help:

{.qs}
- **Is it still there in another notation?** If so, don’t use the notation as evidence. {#q1}
- **Is it still there under another axiom?** If not, it is true “given these rules”, so state the rules as well. The triangle’s 180° is like that. {#q2}
- **Would strangers arrive here too?** If so, it wasn’t made up on a whim. But ask whether they had the same starting point. {#q3}
- **What does my position owe?** If you say discovered, explain how we reach it. If you say invented, explain why it won’t budge and why it works. {#q4}

With a child, make up a small game with three rules, play it a few times and ask: “This trick for always winning: did we make that up?”

Now put the opening question to yourself again. In Chapter 3 the rules were yours and the cyan cells were not. You can call that pressure “running into something that was already there”, or you can call it “being held to your own word”. Under either name, the table fills in the same way. {#p.sum .sum}

This page has no final answer and hasn’t pretended to have one. If you now see more clearly where you stand and what that costs you, it has done what it set out to do. {.take}

::: footer
**Philosophy.** Stanford Encyclopedia of Philosophy (SEP): <a href="https://plato.stanford.edu/entries/platonism-mathematics/" rel="noopener">Platonism</a>, <a href="https://plato.stanford.edu/entries/structuralism-mathematics/" rel="noopener">Structuralism</a>, <a href="https://plato.stanford.edu/entries/formalism-mathematics/" rel="noopener">Formalism</a>, <a href="https://plato.stanford.edu/entries/intuitionism/" rel="noopener">Intuitionism</a>, <a href="https://plato.stanford.edu/entries/fictionalism-mathematics/" rel="noopener">Fictionalism</a>, <a href="https://plato.stanford.edu/entries/mathphil-indis/" rel="noopener">Indispensability arguments</a>, <a href="https://plato.stanford.edu/entries/philosophy-mathematics/" rel="noopener">Philosophy of mathematics</a>. Internet Encyclopedia of Philosophy: <a href="https://iep.utm.edu/benacerraf-problem-of-mathematical-truth-and-knowledge/" rel="noopener">The Benacerraf problem</a>. Benacerraf 1965 and 1973, Frege 1903, Putnam 1979 and Field 1980 are cited through these articles; I did not read the originals.

**Original texts.** E. P. Wigner, “The Unreasonable Effectiveness of Mathematics in the Natural Sciences”, 1960; R. W. Hamming, “The Unreasonable Effectiveness of Mathematics”, *American Mathematical Monthly*, 1980; G. H. Hardy, *A Mathematician’s Apology*, 1940; B. Riemann’s lecture of 1854, translated by W. K. Clifford; W. Thomson, “On Vortex Atoms”, 1867; A. M. Cormack’s <a href="https://www.nobelprize.org/uploads/2018/06/cormack-lecture.pdf" rel="noopener">Nobel lecture</a>, 1979.

**Axioms and independence.** SEP: <a href="https://plato.stanford.edu/entries/goedel-incompleteness/" rel="noopener">Gödel’s incompleteness theorems</a>, <a href="https://plato.stanford.edu/entries/continuum-hypothesis/" rel="noopener">The continuum hypothesis</a>, <a href="https://plato.stanford.edu/entries/geometry-19th/" rel="noopener">Nineteenth-century geometry</a>; D. E. Joyce, <a href="https://mathcs.clarku.edu/~djoyce/elements/bookI/post5.html" rel="noopener">Euclid’s fifth postulate</a>.

**History.** University of St Andrews, <a href="https://mathshistory.st-andrews.ac.uk/" rel="noopener">MacTutor</a>: non-Euclidean geometry, Bolyai, Lobachevsky, Beltrami, Khayyam, Saccheri, Liu Hui, Madhava, Yang Hui, al-Karaji, Pascal, Seki, the Sulbasutras, Babylonian mathematics, Chinese numerals, Maya and Inca mathematics, Menaechmus, Apollonius, Bombelli, matrices and determinants, Kepler, knots and physics, general relativity, the four colour theorem. On whether the Kerala results reached Europe: I. Pearce’s project on MacTutor, and <a href="https://science.thewire.in/?p=279705" rel="noopener">The Wire Science</a> on the work of G. G. Joseph. Also on Seki, the <a href="https://www.ndl.go.jp/math/e/s1/2.html" rel="noopener">National Diet Library of Japan</a>; on Maya numerals, S. G. Morley, <a href="https://www.gutenberg.org/ebooks/43491" rel="noopener">*An Introduction to the Study of the Maya Hieroglyphs*</a>, 1915. Planetary distances: <a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" rel="noopener">NASA planetary fact sheet</a>.

**Computer proofs.** MacTutor, <a href="https://mathshistory.st-andrews.ac.uk/HistTopics/The_four_colour_theorem/" rel="noopener">The four colour theorem</a>. <a href="https://leanprover-community.github.io/blog/posts/riemann-hypothesis/" rel="noopener">Joint statement</a> by the Lean FRO and the Mathlib Initiative, 21 November 2026; <a href="https://spectrum.ieee.org/riemann-ai-proof" rel="noopener">*IEEE Spectrum*</a>, 2 December 2026 (the remarks by Buzzard, Sutherland and Margalit); <a href="https://www.claymath.org/news/millennium-prize-problems-update-2/" rel="noopener">Clay Mathematics Institute statement</a>, 23 December 2026, and its <a href="https://www.claymath.org/millennium-problems/rules/" rel="noopener">prize rules</a>.

**Models.** Chapter 3: every table that obeys the rules, listed one by one. Chapter 4: spherical and hyperbolic trigonometry. Chapter 5: five finite geometries, every pair checked. Chapter 6: doubling sides and an alternating sum, in ordinary double precision. Chapter 8: every combination of true and false. Chapter 10: NASA’s distances, 30 orders and two thousand invented systems with fixed random seeds. Tests recompute each kind of result by a different method. The full list with links is in BRIEF.md in the page’s source folder.

Written by Claude Code (claude-opus-5-6), checked against the sources above while writing. No human expert has reviewed it.
:::
