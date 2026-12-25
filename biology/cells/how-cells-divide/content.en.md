---
lang: en
title: What Is Mitosis? Stages, the Cell Cycle and Why Cells Divide
desc: The stages of mitosis in order, the phases of the cell cycle, why cells divide instead of growing, and how 46 chromosomes are shared without losing one.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.umh: {v} µm/h
u.day: day {v}
u.sec: {v} s
u.min: {v} min
u.hour: {v} h
u.nm: {v} nm
u.week: week {v}
lt: under 0.1%
:::

# How Cells Divide {#hero}

::: strings
kicker: Biology · The cell · A long read you can play with
:::

**An AI wrote this page, and no doctor has reviewed it.** It explains; it does not advise. For anything about pregnancy or tests, ask your doctor or midwife. {#nodoc .note}

A cell must split 46 chromosomes into two identical sets.<br>How does it know when to divide, and whether it got it right? {.sub}

Copy first, then share. The cell copies every chromosome and ties the two copies together with rings of protein. Fine threads reach out from both ends and grab; a wrong grip is let go and tried again. Only when the last pair is held from both sides are the rings cut, and one copy goes each way. **This is mitosis. It works not because any part is especially precise, but because the order is fixed: tie, wait for everyone, and only then cut.** About {=ch1.sec} of your cells are replaced this way every second. {.lead}

Chapters 1 and 2 ask why cells divide and why copying comes first. Chapters 3 to 5 are the heart of the essay: how each side is made to get exactly one of each. The names of the stages wait until chapter 6, when each name will stand for something you already understand. Chapters 7 and 8 cover the final cut and who gives the order. Chapter 9 looks at the other kind of division, the one that makes eggs and sperm, and why it goes wrong more often. Chapter 10 does the sums for a whole body, and chapter 11 has the frontier and a way to read a microscope picture. The figures were checked against sources and dated; where only an abstract was read, the text says so. The models are small toys, and numbers I chose are named beside them. The stages of meiosis are drawn in [[meiosis|a separate lesson]] and not repeated here. {.note}

## Why do cells divide instead of growing larger? {#ch1}

::: strings
toc: Why divide at all
:::

Food comes in through the surface but is used throughout the volume. The bigger a cell gets, the less surface serves each bit of it, until it can grow no more. Split it in two, and there is enough surface again. {.law}

Drop one big lump of sugar into a cup and it takes ages to dissolve. Crush it first and it is gone in moments. There is no more sugar than before, only more of it exposed.

Cells are in the same position. Double the radius of a ball and its surface grows 4 times but its volume 8 times, so each bit of volume has half the surface it had (surface ÷ volume = 3 ÷ radius). The same [[why-bridges-stand#ch5|rule of squares and cubes]] is why a bridge cannot simply be scaled up.

Distances inside grow too. Molecules mostly get around a cell by jostling at random, and going twice as far takes about four times as long ([[random-walks#ch2|why distance grows only as the square root of time]]). A protein crosses an *E. coli* bacterium, 1 micrometre wide, in about 0.01 seconds, and a human cancer cell 20 micrometres wide in about 10 seconds. One centimetre would take it about two weeks (*Cell Biology by the Numbers*, web edition; the time is roughly the distance squared ÷ 6 times the diffusion constant, and the box below uses the same rule).

Below, one cell only grows. Another splits in two whenever it reaches a set size. Which builds up more living matter?

::: lab ch1-model
model.title: Grow, or divide?
model.how: The gold line is a cell that keeps growing and never divides. The dashed blue line is the same cell, except that it splits at a size you set; the chart adds up all its descendants. Look at day 14 first, then slowly raise the size at which it splits. Both take in and use up food at the same rates.
ctl.day: Look at
ctl.m: Splits at (× newborn size)
ctl.a: Food taken in per unit of surface
cv.aria: Line chart: days across, volume as a multiple of a newborn cell up, in steps of ten times; gold for the cell that never divides, dashed blue for the line that divides
cv.x: Days
cv.y: Volume (× newborn, log scale)
cv.one: Only grows
cv.many: Line that divides
read.one: Undivided cell, volume
read.many: Dividing line, total volume
read.cells: Dividing line, number of cells
read.sv: Undivided cell: square µm of surface for each cubic µm
read.cross: Time for a protein to cross it
say.ahead: By day {d} the undivided cell has reached <em>{s}</em> times its newborn size and is slowing down; it can never pass <em>{max}</em>. The dividing line adds up to <em>{t}</em> times, because every split wins the surface back.
say.even: By day {d} there is little between them: <em>{s}</em> times for the undivided cell, <em>{t}</em> times for the dividing line. The gain takes a few rounds to show.
say.before: By day {d} no cell has yet reached {m} times its newborn size, so the two lines are one and the same, at <em>{s}</em> times. The first split comes on day <em>{f}</em>.
say.never: At this setting a cell can never grow past <em>{max}</em> times its newborn size, so it never reaches {m}. It stalls before it can divide. Either split sooner or eat more.
:::

At the default setting the undivided cell stops at {=ch1.max} times its newborn size. Nothing is wrong with it. Its surface simply cannot feed anything bigger.

Real cells meet a third limit: they have only so many copies of their genes. When yeast and mammalian cells are made to grow too large, they cannot make RNA and protein fast enough to match. Their insides become "diluted", and signalling and division suffer (Neurohr et al. 2019, abstract).

Living things have other ways out. Nerve cells are long and thin and carry goods with tiny motors; cells lining the gut fold their surface. So "a big cell must divide" is wrong, and "a round cell that changes nothing else gains less and less by growing" is right. For you, division has plainer uses: it builds a person out of one fertilised egg, and it fills the gaps that old cells leave every day. I chose the rates of eating and spending so that one round takes about a day. {.take}

## What are the phases of the cell cycle, and why copy first? {#ch2}

::: strings
toc: Copy, then share: the cell cycle
:::

Share first and each side is missing half, with no original left to copy from. So there is only one possible order: copy the whole set, then divide it. {.law}

Two people are leaving to open their own restaurants, and there is one recipe book. If they tear it in half and copy later, neither will ever have it all. Photocopy the whole book first, and each can take one.

::: diagram dg-order keys=dg.order
cap: Figure 1. The same four chromosomes (pink from the mother, blue from the father; different lengths are different chromosomes), shared before copying or after (schematic). Copied first, each becomes two joined copies, and each side ends up with what the cell began with.
aria: Diagram: at the top, sharing before copying leaves two cells with only two chromosomes each; below, copying first turns each of the four chromosomes into a pair, and both new cells get all four
a: Share, then copy: both sides lack some
a2: nothing left to copy the missing ones from
b: Copy, then share: both sides complete
b2: each is doubled, then one goes each way
:::

How the copying works is in [[dna-replication#step1|DNA replication]]: the double strand opens, and each old strand is a template. There is a lot to copy. One human set is about 3.055 billion letters long (the first complete sequence, 2022, abstract). Two sets, at 0.34 nanometres a letter, make about {=ch2.dna} metres of thread, all inside one cell nucleus.

Put growing, copying, checking and dividing in a circle, and you have the **cell cycle**.

::: diagram dg-cycle keys=dg.cycle
cap: Figure 2. One round of about 20 hours in a human cancer cell line (HeLa); widths are roughly to scale. This is a laboratory example. Mammalian cells mostly take 10 to 30 hours, and most of the difference is in G1.
aria: Diagram: a bar divided from left to right into G1, S, G2 and a very narrow M, with an arrow from M back to the start, and a red side road from G1 to G0
g1: grow
s: copy the DNA
g2: check, get ready
m: divide, about 1 hour
back: and round again
g0: G0: off the cycle, not dividing
:::

The HeLa cells in the figure came from a person. In 1951 Henrietta Lacks, a Black American woman, was being treated for cervical cancer at the Johns Hopkins Hospital. Cells from her tumour were taken and grown without her being told or asked. She died that October, aged 31. Her cells are still dividing in laboratories all over the world, yet her family did not learn of them until 1975.

- **G1 phase**: grow, and decide whether to divide again. {#c.g1}
- **S phase**: copy the DNA. S stands for synthesis. {#c.s}
- **G2 phase**: make sure the copying is finished and get the tools ready. {#c.g2}
- **M phase**: separate the two sets, then cut the cell in two. The three phases before it are together called **interphase**. {#c.m}

Interphase is not a rest. Little seems to happen under the microscope, yet this is when the cell does its growing and copying, and it fills more than nine tenths of a round. Many cells leave G1 by another road, called **G0**. They stop and do their ordinary job (why cells with the same DNA do different jobs is in [[how-genes-become-traits#ch2|how genes become traits]]); some can come back, and some never do (chapter 10).

Bacteria take a different road. *E. coli* has one loop of DNA, no nucleus, and none of the spindle we are about to meet. Copying the loop takes at least 40 minutes, yet in the best conditions the cell [[how-bacteria-beat-antibiotics#ch1|divides about every 20 minutes]]. How? The next round of copying starts before the last one is finished, so a newborn cell already carries half-made DNA for its grandchildren. Copying still comes before sharing. The rounds just overlap. {.take}

## How are chromosomes shared equally between two cells? {#ch3}

::: strings
toc: One of each to both sides
:::

The hard part is not making two piles. It is that each side must get exactly one of every kind. The cell's answer is to keep the two copies tied together until both ends are pulling, and only then let go. {.law}

You have washed 46 pairs of socks, and two people must each get one from every pair, with no mistakes. Mix all 92 in a basket and you will be sorting past midnight. The clever way is to clip each pair together before washing. The two people stand face to face, each takes hold of one sock of every pair, and at the end all the clips open at once.

A cell has no eyes and cannot count. If it threw the two copies of each pair to random sides, all 46 pairs would come out one each way about once in {=ch3.odds} trillion tries. It uses four moves instead:

::: diagram dg-four keys=dg.four
cap: Figure 3. Four problems, four answers (schematic, one chromosome shown).
aria: Diagram: four rows from top to bottom; two winding threads held by small rings, a loose thread packed into short rods, a pair of rods pulled from left and right, and two rods moving apart
a: 1 Tie
a2: rings go on during copying
b: 2 Pack
b2: long thread, short rod
c: 3 Pull both ways
c2: left and right, held tight
d: 4 Cut
d2: rings go, copies part
:::

**Tie.** As the DNA is copied, ring-shaped proteins called **cohesin** fasten the two copies together. While they are still joined, each copy is called a **sister chromatid**. Several parts of the ring were found in yeast in 1997 (Michaelis, Ciosk and Nasmyth, abstract).

**Pack.** Pull on two metres of loose thread and you get a knot. A protein called **condensin** folds it into loops and coils the loops into short, thick rods. Those are the X-shaped **chromosomes** of the textbooks. The rest of the time they are unpacked and have no visible shape, and after division they unpack again.

**Pull both ways.** Each chromatid has a handle at its waist, called a **kinetochore**. The two handles sit back to back, so they face opposite ways.

**Cut.** A dedicated enzyme slices the rings, and the copies are pulled apart at once. In a 1999 experiment the rings were swapped for ones that could not be cut, and the sisters could not separate (yeast, Uhlmann et al., abstract). Human cells add a step. Most rings along the arms come off early, in prophase, without being cut; the ones cut at the end are the few left at the waist (Waizenegger et al. 2000, abstract).

How do the copies then move? The poles do not reel them in like fish on a line. Mostly the threads come apart piece by piece at the handle, and the handle rides on the shrinking end; in many cells the far end is taken apart too (Asbury 2017, abstract of a review).

Why does this come out right? Because **tightness is itself the signal**. Two copies that are tied together and pulled in opposite directions go taut. If both are held from the same side there is no such pull. Experiments in yeast suggest that the handles then let go and try again until things are taut (Tanaka et al. 2002, abstract). More direct evidence comes from the sperm-forming cells of praying mantises (that division is meiosis, but the check works on the same idea). In 1995 two researchers used a fine needle to pull tight a chromosome that was badly attached. Without the pull there was a delay of 5 to 6 hours; with it, the chromosomes parted after 56 minutes on average (Li and Nicklas, abstract). A cell need not count. If every pair is taut, each side has one of each.

People saw these moves long before anyone knew the parts. In 1882 the German anatomist Walther Flemming stained cells, drew what he saw and worked out the order. He noticed that each chromosome splits along its length, and guessed correctly that the halves go to different cells. The word mitosis comes from his name for the threads, after the Greek for thread. {.take}

## How does the spindle find every chromosome? {#ch4}

::: strings
toc: How threads find chromosomes
:::

Nobody shows the threads the way. They shoot out in every direction, shrink back if they miss, and stop only when they hit something. Blind reaching alone is too slow; it needs help. {.law}

Looking for your keys in a power cut, you sweep a hand about, find nothing and try another direction. If the keys glowed a little, or hung on a big bell, you would find them much sooner.

The cell's hands are **microtubules**, thin hollow tubes built from small blocks of protein. Many of them reach out from two ends, and together they make a shape like a spindle for thread, which is why it is called the **spindle**. In 1984 Mitchison and Kirschner found, in the test tube, that microtubules grow for a while and then suddenly shrink (abstract). In 1986 they suggested that this restless growing and shrinking might be a search. A few years later people watched, in living cells, a single microtubule touch a handle and catch the chromosome.

Is blind searching fast enough? In animal cells it often takes just 10 to 20 minutes from the moment the nucleus opens until everything is caught.

::: lab ch4-model
model.title: Find 46 chromosomes in the dark
model.how: The circle is where the chromosomes are. The two bright spots are the poles, each sending out 250 threads. Dots are chromosomes: red has no thread, violet is held from one side, green from both. Start with no help and see how long the last one takes, then switch the helpers on one at a time. The green band marks 10 to 20 minutes. I chose how fast the threads grow and shrink; those speeds were not measured.
ctl.t: Time passed
ctl.n: Number of chromosomes
ctl.r: Radius of each handle
ctl.bias: Threads near chromosomes do not shrink
ctl.move: Chromosomes keep moving about
btn.seed: Another arrangement
cv.ball: One moment of the model: chromosomes scattered in a circle, with lines from two poles to those already caught
cv.aria: Line chart: minutes across, share of handles caught up; the shaded band is 10 to 20 minutes
cv.x: Minutes
cv.y: Share caught
read.got: Handles caught
read.half: Half caught, on average after
read.last: Last one caught, on average after
read.ratio: Last ÷ half
say.hours: Half the handles are caught after {h} on average, but the last one takes <em>{l}</em>. No dividing cell can wait that long. Blind search is not enough.
say.slow: The last handle is caught after <em>{l}</em> on average. That is getting close, but still slower than the usual 10 to 20 minutes.
say.right: The last handle is caught after <em>{l}</em> on average, inside the 10 to 20 minutes that cells usually take.
say.fast: The last handle is caught after only <em>{l}</em> on average, faster than most cells. Real cells spend some of the extra time putting wrong grips right.
:::

With no help at all, catching the last one takes {=ch4.slow} hours on average. Proper research points the same way: a calculation in 2005 found that without some bias the search is too slow for realistic numbers of chromosomes (Wollman et al., abstract). Cells have at least three kinds of help. A signal around the chromosomes keeps threads there from shrinking. The chromosomes move, so hidden ones come into view. And the handles grow short threads of their own, which makes the target bigger.

A 2009 simulation put these together and caught two thirds in about 6 minutes and nine tenths in 13 (Paul et al.). With both helpers on and a radius of 200 nanometres, the small model here gives {=ch4.six} and {=ch4.thirteen}. I chose the speeds of the threads, and other speeds would give other numbers, so the match is not evidence. Catching the very last one takes the small model {=ch4.last} minutes on average, which is also slower than the 10 to 20 of real cells.

Look at the last box, too. Whatever you set, the last handle takes far longer than half of them. **The fewer that are left, the longer the wait.** That is the problem of the next chapter.

Being caught is not the same as being caught correctly. There are four ways it can go, and only one works.

::: diagram dg-att keys=dg.att
cap: Figure 4. Four grips (schematic). In two of the three wrong ones nothing is taut, so they are easily noticed and released. The last is already taut and is the hardest to notice.
aria: Diagram: four panels, each with a pole on the left and right and a pair of chromatids between; in the first each side holds one, in the second only the left holds one, in the third the left holds both, in the fourth the right also holds the left one
ok: Right
ok2: one each, taut
one: One side missing
one2: not taut
same: Both from one side
same2: not taut
mix: One held both ways
mix2: taut, hard to spot
:::

Limits: the speeds of the threads are my choice. Real threads bend, chromosomes get in each other's way, and the model ignores wrong grips. Human eggs do not have the two poles that ordinary cells have; their spindle grows from around the chromosomes, and it takes about 16 hours (Holubcová et al. 2015, abstract). That matters in chapter 9. {.take}

## How does a cell know to wait for the last chromosome? {#ch5}

::: strings
toc: The checkpoint: waiting for the last
:::

Every handle that is still empty keeps shouting "wait". As long as one of them shouts, nothing is cut anywhere in the cell. When it goes quiet, the cell acts. {.law}

How should a tour bus leave? It could go at eight sharp, whoever is missing. Or the driver could keep the door open as long as one seat is empty. The first rule sometimes leaves people behind. The second never does, but it costs time.

Cells use the second rule, called the **spindle checkpoint**. An empty handle keeps making a "brake" that spreads through the cell and stops the scissors that would cut the rings.

The evidence comes from watching cells divide and from meddling with a laser. Rieder and colleagues filmed 126 cultured cells of a small marsupial, the rat kangaroo; the cells are flat, with few, large chromosomes, so they are easy to see. A single empty handle was enough to keep the sisters together, and once the last was attached they parted **23 minutes** later on average (from 9 to 48 minutes in single cells), however long the wait had been (1994, abstract). The next year they destroyed that empty handle with a laser. One chromosome was still not properly attached, yet the sisters parted about 20 minutes later (1995, abstract). The shouting had come from the empty handle itself. Hoyt and colleagues found some of the parts in yeast in 1991 (abstract).

::: lab ch5-model
model.title: Wait for everyone, or leave on time?
model.how: When each handle is caught is a matter of luck; you set the average. The chart shows, for 400 cells, when the last handle was caught. Try "wait for the last" first, then "cut on time". Then raise the average time, as if the cell were having a bad day.
ctl.mode.lbl: Rule
ctl.mode.wait: Wait for the last
ctl.mode.timer: Cut on time
ctl.tau: Average time to catch one
ctl.n: Number of handles
ctl.timer: Timer (for "cut on time")
cv.aria: Histogram: minutes across, number of cells up; violet for when the last handle was caught, green outlines for the cut 23 minutes later, red for cells not yet ready when the timer goes
cv.x: Minutes
cv.y: Cells (of 400)
cv.last: Last one caught
cv.cut: Cut 23 min later
cv.bad: Cut too early
read.last: Last one caught, average
read.ratio: Compared with a single one
read.cut: Rings cut, average
read.early: Cells cut too early
say.wait: One handle takes {tau} minutes on average; the slowest of {n} takes <em>{l}</em>. Add 23 minutes, and the rings are cut at about minute <em>{d}</em>. No cell cuts too early, because the rule is to wait.
say.most: With the timer at {c} minutes, <em>{e}</em> of cells cut too early. Most cells still have at least one handle empty.
say.some: With the timer at {c} minutes, <em>{e}</em> of cells cut too early. Getting that down to one in a thousand needs about {need} minutes, and on a day when catching is slower, that is not enough either.
say.rare: With the timer at {c} minutes, fewer than one cell in a thousand cuts too early. The price is that every cell waits the full {c} minutes, whether it needs to or not.
:::

The slowest of 92 handles takes {=ch5.h} times as long as one does on average. That number is exact: 1 + ½ + ⅓ + … up to 1/92 (for waits that depend only on chance, see [[poisson-process|the Poisson process]]).

Why not simply set a longer timer? At the default setting, {=ch5.need} minutes would bring mistakes down to one in a thousand, about the same as the average of {=ch5.cut} minutes for waiting. What a timer cannot do is adapt. If catching becomes twice as slow one day, the same timer makes {=ch5.slow} of cells cut too early, while a cell that waits just waits a little longer.

Limits: keep the two times apart. The first is the wait until the last one attaches, which in Rieder's cells could take up to 3 hours. The average of 23 minutes comes after that and does not depend on it. I have combined 23 minutes from a marsupial's cells with a human's 92 handles, only to show the principle. Real checkpoints also leak. Does the shouting come from an empty handle, or from one that is not taut? Experiments support both, and this essay does not decide; but a chromosome like the last one in Figure 4, attached and taut, is hard for it to notice. And if the wait drags on, the ties between the copies weaken (Worrall et al. 2018, abstract). {.take}

## What are the stages of mitosis in order? {#ch6}

::: strings
toc: The stages: names and lengths
:::

Prophase, prometaphase, metaphase, anaphase and telophase are names given to one continuous movement. Each one asks: which problem is being solved right now? {.law}

The names are easy now, because you already know what each step is busy with.

::: diagram dg-st keys=dg.st
cap: Figure 5. The five stages of mitosis, in order from top to bottom (schematic, with three chromosomes; a human cell has 46). The violet ring is the nuclear envelope, and the blue and gold dots are the poles.
aria: Diagram: five rows from top to bottom; short rods appear in the nucleus, the envelope breaks up and threads enter, chromosomes line up in the middle, sisters move to the poles, two nuclei form
a: Prophase
a2: pack: rods appear in the nucleus
b: Prometaphase
b2: search: envelope opens
c: Metaphase
c2: wait: lined up and taut
d: Anaphase
d2: cut: copies move apart
e: Telophase
e2: finish: two new nuclei
:::

Some textbooks fold prometaphase into prophase and count four stages; others count the splitting of the cell as well. The numbers differ, and the events are the same.

How do you count the chromosomes? By their waists, the centromeres. Before division a human cell has 46, each with two copies. When the copies part in anaphase each counts as one, so for a while the cell holds 92. After the cut each new cell has 46 again. For the count in meiosis, and a table comparing the two, see [[meiosis#step4|that lesson]].

How long does each step take? Flemming had no film, only dead cells on glass. But a still picture can serve as a clock: the longer a stage lasts, the more often you catch a cell in it. A textbook exercise has you look at 100 cells, find the share that is dividing and multiply by 24 hours. There is a small trap in that. Try it.

::: lab ch6-model
model.title: Reading time from a snapshot
model.how: Each dot is a cell; the gold double dots are dividing. You set how long division really takes, and the boxes show what "share × length of a round" gives back. Then switch to a tissue that only fills its gaps, and see whether the same sum works.
ctl.mode.lbl: These cells
ctl.mode.grow: Are doubling
ctl.mode.keep: Only fill gaps
ctl.d: True length of division
ctl.T: Length of one round
btn.seed: Take another picture
cv.aria: A field of 1,000 cells; those dividing are gold double dots, the rest are blue-grey single dots
read.count: Dividing in this picture
read.exp: Share expected
read.naive: Time worked out, on average
read.run: Time from this picture
say.grow: The truth is {d} h, but "share × length of a round" gives <em>{n}</em> h on average, about {low}% too low. In a doubling population there are always more newborn cells than cells about to divide. This picture has {c} dividing, which gives {run} h: with so few to count, luck adds an error of its own.
say.keep: When the total stays the same, every age is equally common, and the sum gives <em>{n}</em> h on average, just the true {d} h. This picture has {c} dividing, which gives {run} h. The difference is luck.
:::

If a round lasts 24 hours and the last hour is division, then in a doubling population the share dividing is not 1/24 = 4.2% but {=ch6.share}. The exact rule is 2 to the power d/T, minus 1. The young outnumber the old for the reason [[exponents-logarithms#step0|doubling]] always gives: at the end of each round, one old cell becomes two new ones.

Real M phases are short and strikingly steady. G1 may be long or short, yet the length of division hardly follows it (Araujo et al. 2016, read in part).

Limits: the model gives every cell the same length of round and has none resting in G0. In a real onion root tip, more cells divide the closer you look to the tip, so moving the camera changes the share. {.take}

## How do animal, plant and bacterial cells split in two? {#ch7}

::: strings
toc: The final cut
:::

Animal cells squeeze from the outside in. Plant cells build a wall from the inside out. Bacteria use a ring of a different protein. One problem, three solutions. {.law}

Tie a string round the middle of a balloon and pull, and you have two. You cannot do that to a brick room. To make two rooms of it, you must build a wall inside.

::: diagram dg-cut keys=dg.cut
cap: Figure 6. Three ways to cut (schematic, not to scale; the bacterium is really far smaller than the other two).
aria: Diagram: on the left an animal cell pinched by a ring, in the middle a plant cell with a new wall growing outwards from its centre, on the right a rod-shaped bacterium with a dashed ring round its middle
a: Animal
a2: a ring tightens
a3: from outside in
p: Plant
p2: a new wall
p3: from inside out
b: Bacterium
b2: a protein ring
b3: no spindle
:::

- **Animal cells** have a belt of actin threads just under the membrane. It tightens like the string of a drawstring bag until the waist is cut through. {#k.a}
- **Plant cells** have a stiff wall outside and cannot be squeezed. Small bubbles of building material travel along microtubules to the middle, merge into a sheet and spread outwards until they meet the old wall. {#k.p}
- **Bacteria** form a ring of a protein called FtsZ at the middle, seen with the electron microscope in 1991 (Bi and Lutkenhaus, abstract). It is a distant relative of the protein our microtubules are made of. In bacteria it cuts; in us, its relative pulls. {#k.b}

The cut must fall between the two sets of chromosomes, or all the work before it is wasted. In animals and plants alike it falls in the plane where the chromosomes lined up in metaphase.

Splitting the nucleus and splitting the cell are two separate jobs, and the second does not always follow the first. If it does not, one cell ends up with two nuclei. This chapter covers only the cut, not how a cell's other parts are shared; for what those parts are, see [[cell-structure#step1|cell structure]]. {.take}

## Who tells a cell to start dividing? {#ch8}

::: strings
toc: Who gives the order: cyclins
:::

A pair of partners gives the order. One is a switch that is always there. The other is a key that builds up slowly and is destroyed after use. Destroying the key is what brings the cell back to the start. {.law}

Think of an old automatic flushing tank. Water rises slowly to a mark, the tank empties in one rush, and the filling begins again. Nobody watches a clock, yet the rhythm is steady.

::: diagram dg-cyc keys=dg.cyc
cap: Figure 7. The switch is always there; the key builds up and is destroyed, round after round (schematic, for the cyclin that runs division).
aria: Diagram: time runs across; a gold saw-tooth line climbs slowly and drops suddenly, a dashed blue line stays level, and violet bands mark division
cyc: cyclin: builds up slowly
cdk: switch (CDK): always there
gone: destroyed at once
m: division
t: time →
:::

The switch is a **cyclin-dependent kinase**, or CDK. It is an [[enzymes#step1|enzyme]] that attaches phosphate to other proteins, turning them on or off. Without its key it does nothing. The key is a **cyclin**. When there is enough of it, many proteins are changed at once: chromosomes pack, and the envelope of the nucleus opens.

When the brake of chapter 5 is released, the same machinery does two things. It frees the scissors that cut the rings, and it has the key destroyed. So the moment the sisters part, the cell is already on its way back, and does not start a second division straight away.

Many people pieced this together, from three unglamorous creatures.

- **Baker's yeast.** From 1970 Leland Hartwell and colleagues picked out mutants that got stuck at one particular step, and through them found more than a hundred genes that run the cycle. He and Weinert later gave the name **checkpoint** to controls that forbid one step until the last is finished (1989, abstract). {#w.h}
- **Fission yeast.** Paul Nurse used mutants to find the gene for the key switch. In 1987 Lee and Nurse put human genes into yeast whose switch was broken, and one of them let the yeast divide again (abstract). The same part can still be swapped between yeast and people. {#w.n}
- **Sea urchin eggs.** Evans, Rosenthal, Tim Hunt and two colleagues noticed a protein that was destroyed at every division and then made again. They proposed the name cyclin (1983, abstract). {#w.t}

Hartwell, Hunt and Nurse received the 2001 Nobel Prize in Physiology or Medicine.

Textbooks often speak of three checkpoints: at the end of G1 (should I divide, is the DNA sound?), at the end of G2 (is the copying finished?) and in metaphase (is everything attached?). They are not three guards at three gates but a web of linked rules. If genes that decide whether to divide are damaged, a cell may keep dividing without being asked. That is one part of how cancer develops, and this essay leaves it there. For how those genes fail, and why one damaged copy is enough for some and others need two, see [[how-cancer-starts#ch2|How Does Cancer Start?, chapter 2]]. {.take}

## Why does meiosis go wrong, and why does the mother's age matter? {#ch9}

::: strings
toc: Meiosis and the mother's age
:::

To make eggs and sperm, the two partners of each pair must first be separated. What joins them is rings, and the places where they swapped pieces. In an egg those rings are fitted before the mother herself is born, and must last for decades. {.law}

Most divisions in the body aim for identical cells. Only eggs and sperm need half: 23 chromosomes in the egg and 23 in the sperm make 46 again. This is **meiosis**: copy once, divide twice. The first division parts the partners of each pair, the second parts the sisters. The stages are drawn in [[meiosis#step1|the lesson on meiosis]].

Here we ask one thing. The two that part in the first division, one from the mother and one from the father, are not joined to begin with. How can they be "tied, then pulled both ways"? They first swap a piece.

::: diagram dg-link keys=dg.link
cap: Figure 8. One pair of chromosomes, pink from the mother and blue from the father, each with two copies (schematic). On the left they have swapped a piece and are joined at the green circle, so the pull from both sides makes them taut. On the right the link has gone; each wanders alone, and both may go the same way.
aria: Diagram: on the left a pair of chromosomes crossing near the bottom, pulled from left and right; on the right a pair with no crossing, both pulled to the left
a: Linked
a2: taut, one each way
a3: the swap is the knot
b: Link lost
b2: both may go one way
:::

So swapping earns its keep twice. It [[meiosis#step3|mixes genes into new combinations]], and it ties the knot that division needs. In 1931 Harriet Creighton and Barbara McClintock showed in maize that when genes swap, the chromosomes really do exchange a piece (as described in a 2005 review).

"Each pair is very reliable" is not the same as "the whole division is right". Suppose each pair comes loose just 1% of the time, and the two of a loose pair go the same way half the time. Over 23 pairs, about {=ch9.w} of divisions then get at least one pair wrong. The 1% is my assumption, to show the principle; it is not human data. The lesson on meiosis lets you try out [[meiosis#step2|how many ways there are to share the pairs]] and [[meiosis#step7|what one mistake does]] to the eggs or sperm; what the shuffling means for children is in [[how-evolution-works#ch2|where new differences come from]].

Why does one too few or too many matter? In 1902 the German biologist Theodor Boveri watched sea urchin eggs that had been fertilised by two sperm at once. Their chromosomes were scattered unevenly among the cells, and most did not become normal embryos. He concluded that chromosomes differ in what they carry, and that a full set is needed. That year and the next, the American student Walter Sutton followed the chromosomes of a grasshopper and pointed out that the way they pair and part would explain Mendel's rules of inheritance.

Nettie Stevens showed that which chromosome you get can itself matter. Counting the chromosomes of mealworm beetles in 1905, she found two kinds of sperm, one of them with a single, much smaller chromosome, and male offspring always had that small one. Sex was tied to which chromosome was passed on. Edmund Wilson came to a similar result in other insects the same year.

### Why do these mistakes rise with the mother's age? {#h.age .sub3}

Sperm are made fresh from puberty onwards. Eggs are not. Before a girl is born, her future eggs have already copied their DNA, paired up, swapped pieces and fitted their rings. Then they stop halfway, for between ten-odd years and several decades, and go on only just before the egg is released.

- **Seen in people:** eggs of women aged 40 and over have less of the ring protein than those of women around 20 (Tsutsumi et al. 2014, abstract), and a protein that protects the rings is often missing from older women's eggs (Mihalas et al. 2024, abstract). {#a.h}
- **Seen in mice:** once fitted, the rings are not replaced for months (Burkhardt et al. 2016, abstract); older mice have fewer rings, looser links and more mistakes (Lister et al. 2010, abstract). {#a.m}
- **Young is not zero:** across eggs from ages 9 to 43, mistakes follow a U-shaped curve, higher in the teens and again from the mid-thirties, for different reasons. Even so, about 94% of chromosomes went the right way (Gruhn et al. 2019, read in full). {#a.u}

So the evidence for "ageing rings" is strong, but they are not the whole story. The slow, unsteady spindle of the human egg plays a part too.

Most fertilised eggs with the wrong number of chromosomes do not develop as far as birth. An extra chromosome 21 is the best-known exception, and it is what causes **Down syndrome** (Down's syndrome in Britain). People who have Down syndrome have their own personalities, tastes and talents. They have some degree of learning disability (called intellectual disability in the United States), and some need more medical care than others.

A study in the United States enrolled 907 newborns who have Down syndrome. Where the origin could be traced, the extra chromosome came from the making of the egg in 93.2% of cases, from the making of the sperm in 4.1%, and from after fertilisation in 2.7% (2007, abstract).

The paper that reported the extra chromosome in 1959 was signed by Lejeune, Gautier and Turpin. Marthe Gautier later said that she had grown the cells and been the first to see one too many; Lejeune's side disagrees, and the credit is still disputed.

::: html age-table keys=dg.age
h1: Mother's age at birth
h2: Per 10,000 live births: have Down syndrome
h3: Do not have it
r20: 20
r25: 25
r30: 30
r35: 35
r40: 40
r45: 45
w20: {=age.w20}
w25: {=age.w25}
w30: {=age.w30}
w35: {=age.w35}
w40: {=age.w40}
w45: {=age.w45}
n20: {=age.n20}
n25: {=age.n25}
n30: {=age.n30}
n35: {=age.n35}
n40: {=age.n40}
n45: {=age.n45}
:::

The table comes from a formula fitted to the national register for England and Wales (1989 to 1998), as if there had been no antenatal screening and no pregnancies ended because of it (Morris et al. 2002; the abstract gives the formula). It will therefore not match the numbers seen in hospitals today.

Both of these are true: the chance at 40 is about {=age.ratio} times the chance at 25, and at every age in the table the great majority of babies are born without Down syndrome, about {=age.p40} at 40 and about {=age.p45} at 45.

These are averages for large groups, not the answer for any one person. It can happen at any age, and it is nobody's fault. If this matters to you, ask your doctor or midwife. {.take}

## Why don't we grow, if hundreds of billions of cells are replaced a day? {#ch10}

::: strings
toc: The body's sums, and how often a cell can divide
:::

Not every division has to leave one cell to divide and one to go. As long as each leaves one dividing cell on average, a tissue neither grows nor shrinks. {.law}

A shop that hires one person for each one who leaves stays the same size. If it sometimes hires two and sometimes none, equally often, it stays about the same size too. What changes is who all the staff were introduced by.

An adult replaces about 330 billion cells a day, nearly nine tenths of them blood cells (Sender and Milo 2021, abstract), out of some 30 trillion. Red blood cells have no nucleus and cannot divide; they come from cells dividing in the bone marrow.

In 2007 researchers marked some cells in the tail skin of mice and followed them for a year. The outcome of each division was like a throw of dice. Sometimes both daughters stayed on to divide, sometimes both went off to be skin, sometimes one did each (Clayton et al., abstract).

::: lab ch10-model
model.title: The same total, different families
model.how: Start with 400 dividing cells, each the founder of a family with its own colour. Every week each cell has a small chance of leaving two dividing cells and a small chance of leaving none. Keep the two equal and watch for two years. Then tip the balance by one or two percent.
ctl.w: Look at
ctl.r: Chance per week of leaving two (or none)
ctl.e: Tip the balance: more (+) or fewer (−)
btn.seed: Other luck
cv.strip: Coloured band: each colour is a surviving family, its width the family's share
cv.aria: Line chart: weeks across; gold is the total of dividing cells, blue the number of surviving families, the dotted white line the number of families in theory
cv.x: Weeks
cv.y: Number
cv.total: Total cells
cv.fam: Families left
read.total: Dividing cells
read.fam: Families left
read.size: Average family
read.exp: In theory: total · families
say.start: At the start there are 400 families of one cell each. Move the time on and watch the colours thin out.
say.even: By week {w} the total should still be 400 on average ({t} in this run), but {g} families have died out. The <em>{a}</em> that are left have <em>{s}</em> cells each on average. None was stronger. It was luck.
say.up: The tip is tiny, yet by week {w} the total should be <em>{m}</em> on average ({t} in this run). Left alone, it would go on multiplying.
say.down: The tip is tiny, yet by week {w} the total should be down to <em>{m}</em> on average ({t} in this run). Left alone, the tissue would keep thinning.
:::

At the default setting only about {=ch10.alive} of families are left after a year, with {=ch10.size} cells each on average, while the total has hardly changed. Tip the balance by just a few percent and in time the total runs away. So the body must be correcting itself all the time: next to a wound more cells stay on to divide, and when the gap is filled they stop.

Not every kind of cell is replaced. About 1% of heart muscle cells are renewed each year at 25 and about 0.45% at 75, fewer than half in a lifetime (Bergmann et al. 2009, abstract). Nerve cells in the occipital cortex, at the back of the brain, are as old as their owner (Spalding et al. 2005, abstract). So it is not true that "every cell in the body is replaced every seven years". Blood cells go quickly, and some nerve cells never do.

### How many times can a human cell divide? {#h.limit .sub3}

Ordinary human cells in a dish stop after dividing about 40 to 60 times. This is the **Hayflick limit**. Chromosomes have protective caps at their ends, called **telomeres**, which get a little shorter with every copying. When they are short enough, the cell stops dividing. In the 1930s Hermann Muller and Barbara McClintock each saw that broken chromosome ends stick to one another while natural ends do not, and from that came the idea of a cap.

In 1998 two kinds of human cell were given **telomerase**, the enzyme that rebuilds the caps, and divided at least 20 times more than usual. In a dish, then, shortening caps really are a cause of stopping (Bodnar et al., abstract). That is a result about cells in a dish. It does not show that a person would live longer. How telomeres relate to ageing is in [[why-we-age#ch5|chapter 5 of the essay on why we age]]. {.take}

## What is still unknown, and how do you spot each stage under a microscope? {#ch11}

::: strings
toc: The frontier, and reading a picture
:::

Most of the parts are known. The open questions are how they work together, and whether they do the same in a body as in a dish. {.law}

### What is known and what is not, December 2026 {#h.now .sub3}

- **Settled:** copying before sharing; rings and scissors; empty handles that call a halt; cyclins that build up and are destroyed. These have been checked in many living things, from yeast to people. {#n.a}
- **How does a cell know it is big enough?** One strong answer is dilution. As human cells grow, a braking protein called Rb does not increase with them; its concentration falls, and the cell is let through (Zatulovskiy et al. 2020, abstract). Whether that holds everywhere is not settled. {#n.b}
- **Cells remember a division that took too long.** In experiments published in 2024, when a division was stretched to about three times its normal length, the daughter cells stopped dividing, as if they carried a stopwatch (Meitinger et al., abstract). A part that adjusts this stopwatch was reported in January 2026 (Kito et al., abstract). {#n.c}
- **A dish can be unfair to cells.** Lining cells taken out of their tissue share out chromosomes less accurately, and do better again in three-dimensional culture (Knouse et al. 2018, abstract). So error rates measured in a dish cannot simply be read as rates in the body. {#n.d}
- **Inheritance affects meiosis too.** A study published in 2026 analysed 139,416 embryos from IVF. Those with a chromosome too many or too few also had fewer swaps, and a common variant near SMC1B, a gene for part of the ring, was linked to how many mistakes there were (Carioscia et al., abstract; one author works for a genetic testing company). This is an average over a very large group and cannot predict anything for one person. {#n.e}

### Given a slide of a root tip, ask four questions in order {#h.look .sub3}

Onion root tips grow fast and their cells sit in neat rows, so schools use them a lot. Do not memorise pictures. Ask:

1. Is there a whole, round nucleus? If so, and there are no rods in it, this is interphase. If rods have appeared and the nucleus is still round, prophase. {#q.a}
2. The nucleus has gone; where are the rods? Scattered means prometaphase, in one line means metaphase. {#q.b}
3. Are there two groups of rods? Anaphase. {#q.c}
4. Are there two new nuclei, with a wall starting between them? Telophase. {#q.d}

::: diagram dg-field keys=dg.field
cap: Figure 9. Six cells in mixed order (schematic drawings in the style of a root tip, not photographs). Try the four questions on them.
aria: Diagram: six box-shaped cells labelled A to F, with chromosomes in different states, in mixed order
:::

Name them yourself before reading on. From earliest to latest they are C interphase, F prophase, B prometaphase, D metaphase, A anaphase and E telophase. On a real slide most cells look like C, because interphase fills most of a round. If you see unusually many dividing, you have found the part that is growing fastest. Not being sure is normal, because there is no line in nature between one stage and the next. {.take}

In one sentence: a cell relies neither on sharp eyes nor on counting, but on an order that cannot be jumped. Copy, tie, wait, and only then cut, with each step held back until the one before it says it is done. {#sum .sum}

::: footer
**Sources.** Every source is listed in BRIEF.md in this page's own directory, with its address, year and how much of it was read. The main ones: OpenStax, *Biology 2e*, sections 4.2, 10.2, 10.3 and 10.5; Milo and Phillips, *Cell Biology by the Numbers*, web edition (diffusion, lengths of phases, copying in *E. coli*); search and capture: Mitchison and Kirschner 1984, Kirschner and Mitchison 1986 (through the review by Heald and Khodjakov 2015, full text), Wollman et al. 2005 (abstract), Paul et al. 2009 (full text); the checkpoint: Rieder et al. 1994 and 1995, Hoyt et al. 1991, Li and Nicklas 1995 (the cells used, from their paper of 1997), Lara-Gonzalez et al. 2021 (abstracts); rings and movement: Michaelis et al. 1997, Uhlmann et al. 1999, Waizenegger et al. 2000, Gibcus et al. 2018, Asbury 2017 (abstracts); cyclins: Evans et al. 1983, Lee and Nurse 1987, Hartwell et al. 1970, Hartwell and Weinert 1989 (abstracts), and the press release of the 2001 Nobel Prize; the mother's age: Morris et al. 2002 (abstract), Freeman et al. 2007 (abstract), Gruhn et al. 2019 (full text) and the egg studies named in the text; wording follows the Down's Syndrome Association (UK). History: Scitable by Nature Education (Flemming, Sutton, Stevens), Laubichler and Davidson 2008 (Boveri, abstract), Wikipedia (Henrietta Lacks), Coe and Kass 2005, and the press release of the 2009 Nobel Prize; for the dispute between Gautier and Lejeune, a *Nature* news report of 2014 and *Scientific American*.

**Models.** Chapter 1: a ball that takes in food through its surface and spends it in its volume, solved exactly; the rates are mine. Chapter 4: 250 threads from each of two poles, with the geometry of Paul et al. 2009 and speeds of my own; with both helpers on and larger handles it comes close to their figures for 6 and 13 minutes, which is not evidence, and it is slower than theirs for the very last one. Chapter 5: independent random waits, plus the 23 minutes Rieder measured. Chapter 6: the share of each age in a population that doubles or stays level. Chapter 9 has no lab, only a sum: independent pairs, with the two of a loose pair moving alone; the 1% is my assumption and has nothing to do with the table of ages. Chapter 10: each dividing cell gains or loses one at random, with no mutations. All random numbers have fixed seeds.

Written with Claude Code (claude-opus-5-6), which wrote both the Chinese and the English edition. No doctor has reviewed it. All pictures are drawings made for this page; no photographs are used. It explains; it does not diagnose, predict or advise.
:::
