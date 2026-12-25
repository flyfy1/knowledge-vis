---
lang: en
title: Why Does Jam Set? Pectin, Sugar, Acid, and Why Pineapple Ruins Jello
desc: Jam sets because pectin links into a net that traps water. What sugar and lemon do, the setting temperature, why jam stays runny, and why jello melts.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.c: {v} °C
u.m: {v} m
u.part: {v} parts
u.min: {v} min
u.h: {v} h
:::

# Why Does Jam Set? {#hero}

::: strings
kicker: Food · Cooking · a long read with things to try
:::

A pot of red syrup cools down and stands up by itself.<br>What is holding the water? {.sub}

**Pectin** is. It is a long thread from the cell walls of fruit. Boiling sets it loose in the juice; on cooling, the threads catch on one another and make a net, and the water is stuck in the gaps. Left alone, though, the threads keep apart: each is wrapped in water, and all carry the same electric charge. **Sugar pulls the water away, and acid hides the charge**, and then they can touch. That is why ordinary jam needs all three, pectin, sugar and acid. Jello made with gelatin relies on a different thread. Gelatin is a protein, which is why it melts in the mouth and why fresh pineapple ruins it. {.lead}

No chemistry needed; every term is explained before it is used. **This page explains how jam works. It is not a way to make or preserve anything**: there is no recipe, and it does not say whether home-made jam is safe or how long it keeps. For that, use a recipe tested by a food safety body. The essay was written by an AI, and its figures were checked against sources; where only an abstract was read, the text says so. The models are simplified, and numbers I chose myself are marked. {.note}

## Where does the water in jam go? {#ch1}

::: strings
toc: Where does the water go?
:::

Nowhere. Setting does not remove the water, it stops the water moving: a few long threads link into a net and trap it. {.law}

Turn a spoonful of jam onto a plate and it keeps its shape. It looks solid, yet it holds a lot of water. A University of Nebraska guide for jam makers says that what is dissolved in a finished jelly, mostly sugar, comes to about 65% of the weight. So about a third is water. The pectin that holds it all up is only 0.5% to 1.5%.

How can less than a fiftieth of the stuff control the rest? Because it is long, thin and joined up. A net that holds a lot of liquid like this is called a **gel**. The places where threads catch on each other are the **knots**.

::: diagram dg-net keys=dg.net
cap: Figure 1. Left: every thread drifts on its own, and the pot flows. Right: as many threads, now joined in a net. No water has been lost, but it can't flow. A sketch: threads drawn too thick, numbers not to scale.
aria: Two panels. On the left six separate wavy threads float among dots of water. On the right six threads cross each other, with red dots at the crossings and just as much water
hot: Hot: loose threads
cold: Cool: one net
thread: long thread (pectin)
knot: knot: where threads catch
water: water
:::

So how many links make a net? You might expect jam to get stiffer bit by bit, a little with each link. This small model does something else.

::: lab ch1-model
model.title: From loose threads to a net
model.how: The slider sets the chance that each possible link is there. There is a bar at the top and one at the bottom. Gold lines belong to a piece that joins the two bars; grey lines are loose. Go slowly from 40% to 60%, then try other batches.
ctl.p: Chance of a link
btn.new: New batch
cv.aria: A grid of short lines between a top bar and a bottom bar. The piece that joins the two bars is gold, the rest is grey
read.big: Biggest piece holds
read.top: Joined top to bottom?
yes: yes
no: no
say.none: No links at all, only separate points.
say.loose: Each link has a {p}% chance, and the biggest piece holds {b}% of the points, but <em>nothing yet reaches from top to bottom</em>. Lift the top bar and the bottom one stays behind. This batch joins up at about {f}%.
say.holds: Each link has a {p}% chance, and <em>one piece now joins top and bottom</em>. The biggest piece holds {b}% of the points. This batch joined up at about {f}%.
:::

While the pieces are separate, they grow and nothing much changes. Then a few big ones meet, and suddenly you could lift the whole sheet. This sudden joining is called **percolation**. [[how-small-choices-become-big-patterns#ch6|How things spread through a crowd]] can be worked out as the same kind of problem.

On an endless square grid the tipping point has been proved: exactly 50% (Harris proved one half of that in 1960, Kesten the other in 1980; I read only the abstract of a later paper). This grid has only 20 by 21 points, so each batch joins a little early or a little late.

Real pectin is not on a grid and is not flat, and its tipping point is not 50%. The model shows one thing only: a net arrives suddenly. If the cooling pot looks like soup and a few minutes later stands up, nothing new need have happened in those minutes. {#limit .take}

## What is pectin, and which fruits have the most? {#ch2}

::: strings
toc: What is pectin, and which fruits have it?
:::

Pectin is a long thread from plant cell walls. The thread wears small caps, and threads with many caps set in quite a different way from threads with few. {.law}

Cook an apple for long enough and it falls to mush. Pectin was one of the things holding it up, and now it is in the juice.

Pectin is a long chain of small units, built on the same idea as [[what-plastic-is#ch1|the chains in plastic]], but each unit is an acidic sugar. Every unit has a spot that can carry a negative charge. On some units that spot is covered by a small **methyl ester** group and carries none. I'll call it a cap.

{.ex}
- **High-methoxyl pectin:** more than half of the spots are capped. This is ordinary pectin, the kind behind ordinary jam. It needs sugar, and it needs acid. {#k1}
- **Low-methoxyl pectin:** fewer than half are capped, so much of the charge shows. It is bridged by **calcium**, which carries two positive charges and holds a thread on each side. It can do without sugar. {#k2}

::: diagram dg-kinds keys=dg.kinds
cap: Figure 2. Two kinds of pectin, two ways to join. Top: high-methoxyl threads lie together, held by caps that huddle and by weak hydrogen bonds. Bottom: low-methoxyl threads show their charge, and calcium sits between them. A sketch, not to scale.
aria: Top half, two straight threads with violet dots and blue dashed lines between them. Bottom half, two wavy threads marked with minus signs, with green dots marked 2+ between them
hm: High-methoxyl
hat: cap (methyl ester): shuns water
hb: hydrogen bond: weak, but many
lm: Low-methoxyl
ca: calcium: holds both sides
neg: charge left showing
:::

The caps shun water and huddle together as oil drops do; see [[why-oil-and-water-dont-mix#ch2|why oil and water part]]. A hydrogen bond is a weak pull between molecules; see [[why-atoms-stick-together#ch7|the forces between molecules]].

**Which fruits are high in pectin?** The Exploratorium's cooking column in San Francisco sorts them like this: citrus, tart cooking apples, cranberries and quince are high; apricots, peaches, rhubarb and strawberries are in the middle; late blackberries, cherries and nectarines are low. It adds that barely ripe fruit has more than overripe fruit. The peel and pulp left after juicing hold a lot too, and that is what pectin is made from.

::: diagram dg-peel keys=dg.peel
cap: Figure 3. How much of the dried material is pectin. The figures are ranges from a 2022 review; varieties and methods differ a good deal. Drawn to scale.
aria: Bar chart. Citrus peel 20 to 30 percent, apple pomace 10 to 15 percent, sunflower heads and sugar beet pulp 10 to 20 percent
head: share of dry weight
citrus: citrus peel
apple: apple pomace
other: sunflower heads, beet pulp
x: %
:::

**People used it long before they knew of it.** In Ming-dynasty China, Li Shizhen wrote about hawthorn fruit in his *Compendium of Materia Medica*: people in Fujian "take the ripe ones, remove skin and stone, pound them with sugar and honey, and make hawthorn cake" (my translation). It is still sold today as *shanzhagao*. Hawthorn is sour and rich in high-methoxyl pectin (a 2024 study measured two varieties; I read the abstract). People added the sugar, and the three were complete. In the sixteenth century the Portuguese boiled quince with sugar into a firm paste called *marmelada*, from which English has its word marmalade. The French chemist Vauquelin first isolated the substance in 1790. Braconnot named it in 1825, from a Greek word for something that congeals.

Two kinds is a simplification. Real pectin also has side branches, and its caps may be bunched or spread out, so two high-methoxyl pectins can behave quite differently. {.take}

## Why does jam need so much sugar? {#ch3}

::: strings
toc: Why so much sugar?
:::

Sugar draws water to itself. With less water around them, the pectin threads can touch. Sugar is not only there for taste, it is part of the structure. {.law}

Halve the sugar in a jam and you often get soup. It is tempting to think that the syrup is just not thick enough. In fact the threads never joined.

Pectin likes water, and every thread wears a coat of it. Sugar likes water more, and there is far more sugar. The more sugar there is, the less water is left for the pectin, until it suits the threads better to lie against each other than to stay wrapped. How much is enough? The sources differ:

::: diagram dg-sugar keys=dg.sugar
cap: Figure 4. How much of the weight must be dissolved, mostly as sugar, for a gel. The first three bars are all high-methoxyl pectin, from different sources. A pale bar means the source gives no upper limit; it is drawn to 80%. The bar for the experiment is the range it tested, not a limit. To scale.
aria: Bars on an axis from 0 to 100 percent. A review says 55 to 75. The University of Nebraska says weak at 63 to 64, best at 65 to 68, hard above 70. A 2018 experiment tested 56 to 65. Low-methoxyl pectin with calcium starts from 0
hm: High-methoxyl: needs sugar
rev: Review, 2023: 55–75
neb: Nebraska, 2006: 63–64 weak, 65–68 best
lab: Experiment, 2018: tested 56–65, all gelled
lm: Low-methoxyl: needs calcium
any: with calcium: any amount, even none
x: dissolved solids, % of weight
:::

All of them put the need above half; they disagree about where the line is. One reason is that they used different pectins at different acidity. Another is that there is no single test for "it has set". Time matters too. The 2018 experiment kept pectin in syrup at 20 °C and pH 3.1: from 56% to 65% sugar it slowly built a net, and the less sugar, the slower. The 56% sample was followed for almost six days. Samples at 55% and below were measured as liquids, before any net. There was only 0.2% pectin, less than in jam. In the United States a jelly must by definition have at least 65%, right at the start of the best stretch.

Low-sugar jam goes another way: low-methoxyl pectin and a little calcium. In a 2026 study, pectin of that kind, taken from pickled-cabbage waste, was used with calcium chloride to make quince jam with a target of only 45% solids. It measured as a soft gel. So did a batch with no added pectin, which was even a little firmer, because quince brings plenty of its own. *Bingfen*, a clear summer jelly from Sichuan, seems to work the same way: pectin is rubbed out of the seeds of *Nicandra physalodes* and limewater is added, which brings calcium; no sugar is needed. (The seeds and limewater are from a 2023 food magazine article; the calcium bridges are my inference from chapter 2.)

**Sugar does a second job.** Water held by sugar is out of reach for microbes too. The measure of how much water is still available is called **water activity**; pure water is 1. [[why-fermented-tofu-tastes-good#ch4|Fermented tofu lowers it with salt]]; jam does it with sugar. My model from chapter 5 gives {=ch3.aw55} for a syrup of 55% sugar and {=ch3.aw65} for 65%. A Clemson University table lists the two at 0.91 and 0.85, so they agree.

::: diagram dg-aw keys=dg.aw
cap: Figure 5. The water activity scale from 1 to 0.5. On the left, roughly where groups of microbes stop growing; on the right, where a few foods lie. The left side and the jam are from a Clemson table; the two syrups are calculated here. To scale.
aria: A vertical scale. On the left, most harmful and spoilage bacteria at 0.91, most yeasts at 0.85, most molds at 0.80, the hardiest few at 0.60. On the right, pure water at 1, syrups of 55 and 65 percent sugar, and jam from 0.75 to 0.80
x: water activity
one: 1.0
bac: most bacteria
yeast: most yeasts
mold: most molds
last: hardiest few
pure: pure water
s55: syrup, 55%
s65: syrup, 65%
jam: jam
:::

"Most" is not all. Below the 0.91 mark there is still *Staphylococcus aureus*, a cause of food poisoning, which the same table puts at 0.85. Now look at the lowest mark on the left. Even at 0.60 a few yeasts and molds can grow. Sugar raises the doorstep; it does not lock the door. That is how opened jam can go moldy.

This figure explains why sugary food is slow to spoil. **It can't tell you whether a particular jar is fit to eat.** Water activity can't be measured at home, and it is only one condition: acid, heating and sealing are not on the scale. The same goes for low-sugar jam: Oregon State University's extension service <a href="https://extension.oregonstate.edu/food/preservation/jams-jellies-problems-solutions">warns</a> against following a high-sugar recipe for it, and says to use a pectin made for low sugar. For preserving, use a recipe tested by a food safety body, such as <a href="https://nchfp.uga.edu/papers/guide/GUIDE07_HomeCan_rev0715.pdf">the USDA guide to jams and jellies</a>. {.take}

## Why do you add lemon juice to jam? {#ch4}

::: strings
toc: Why add lemon juice?
:::

Pectin threads carry negative charge and push each other away. Acid hides the charge, so they can come close. Low-methoxyl pectin is the opposite: it needs its charge to hold calcium. {.law}

Recipes for jam from very sweet fruit often ask for lemon juice. It is not there only for the taste.

In water that is not very sour, the uncapped spots on pectin carry a negative charge. Like charges repel, so the threads avoid each other. Acid brings many positive hydrogen ions, which settle on those spots and cancel the charge. Acidity is given as **pH**: lower means more sour, and [[ph-scale#step1|each step of 1 is a factor of ten]].

With too little acid the threads keep pushing apart. Too much is bad as well: the threads grip too hard, the net shrinks and water seeps out, which is called **weeping**. The Nebraska guide puts the best range at 3.1 to 3.3. Below 3.0 the gel is often hard and weeps. The upper limit depends on the pectin: 3.4 for the slow-setting kind, 3.6 for the fast one.

::: diagram dg-ph keys=dg.ph
cap: Figure 6. The acidity window. High-methoxyl pectin has a narrow one. The red line is the limit for slow-setting pectin, the violet line for fast-setting. Low-methoxyl pectin has much more room; elsewhere the same review says 2 to 6. To scale.
aria: An axis of pH from 2 to 7. High-methoxyl pectin: a review says 2.5 to 3.5; Nebraska says best at 3.1 to 3.3, with limits at 3.4 and 3.6. Low-methoxyl pectin: a review says 3 to 7
hm: High-methoxyl: needs acid
rev: Review, 2023: 2.5–3.5
neb: Nebraska, 2006: best at 3.1–3.3
lim: limits 3.4 and 3.6
lm: Low-methoxyl: calcium, not acid
lmr: Review, 2022: 3–7
sour: ← more sour
mild: less sour →
x: pH
foot: Separate sources, not one experiment.
:::

Now put sugar and acid together. Nothing in the next table is calculated, and nobody cooked these cells. The sources say one thing about sugar and another about acid, and I put the two side by side. Where both are off, **the worse one decides, which is my own rule**.

::: lab ch4-model
model.title: Sugar, acid, pectin: what the sources say
model.how: Choose a pectin, a sugar level and a pH; the white frame marks your cell. Stay on high-methoxyl and change only the sugar. Then put sugar at 30 and see whether acid can rescue it. Then switch to low-methoxyl. Where both are off, the worse one decides: that is this page's own rule, not a measurement.
set.k: Pectin
set.hm: high-methoxyl
set.lmno: low, no calcium
set.lmca: low, with calcium
set.s: Sugar (%)
set.h: pH
cv.aria: A table of six columns for sugar and four rows for pH. Colour and symbol in each cell show whether the sources say it sets, sets weakly, sets hard or does not set, or disagree
cv.x: sugar (%)
cv.good: said to set
cv.weak: weak
cv.hard: hard
cv.split: sources differ
cv.no: does not set
read.r: This cell
read.why: What decides it
res.good: said to set
res.weak: weak
res.hard: hard, or weeps
res.split: sources differ
res.no: does not set
why.good: sugar and acid both fit
why.sugar: sugar
why.acid: acidity
why.both: sugar and acidity
why.calcium: no calcium
why.lm: calcium is enough
why.open: one review, two ranges
say.good: Sugar {s}%, pH {h}: <em>sugar and acid are both inside the window</em>, which is where ordinary jam lies. A real pot also needs enough pectin that has not been boiled to bits.
say.weak: Sugar {s}%, pH {h}: the sources say it sets <em>soft</em>. A point or two of sugar is missing; below pH 3 it may weep as well.
say.hard: Sugar {s}%, pH {h}: the sources say it turns out <em>hard, or weeps</em>. The reason: {w}.
say.split: Sugar {s}%, pH {h}: <em>the sources differ</em>. The reason: {w}. Some put this inside the window and some don't; it depends on which high-methoxyl pectin you have.
say.no: Sugar {s}%, pH {h}: by the sources, <em>it does not set</em>. The reason: {w}. Getting the other one right does not make up for it.
say.calcium: Low-methoxyl pectin without calcium: the sources call calcium necessary, and <em>sugar or acid can't replace it</em>. There are exceptions; see chapter 10.
say.lm: With the right dose of calcium, the sources say it <em>sets at every sugar level here</em>, {s}% included. Low-sugar jam works this way.
say.open: Low-methoxyl pectin with calcium, pH {h}: <em>the sources differ</em>. The same review gives pH 3 to 7 in one place and 2 to 6 in another.
:::

Remember the columns on the left. With high-methoxyl pectin at 30% sugar, no amount of lemon helps. Sugar and acid do different jobs, and acid can't make up for missing sugar.

The table leaves out time and the amount of pectin: with too little, perfect conditions still give you thick soup. For low-methoxyl pectin I found only that it sets, not how firmly; a 2017 study (abstract only) found it strongest at pH 3.5. {.take}

## How do you know when jam is done? {#ch5}

::: strings
toc: How do you know it is done?
:::

By temperature. The stronger the syrup, the hotter it boils, so a thermometer in the pot is really telling you how much water is left. {.law}

A pot of water stops at 100 °C however high the flame. A pot of syrup creeps upward, because the water keeps leaving and the sugar stays. That is also why boiling sugar burns so badly: it is hotter than boiling water, and it is thick and sticky, so it does not run off the skin. American extension services have an old rule: at 8 °F above the boiling point of water, which is 4.4 °C, you have reached the **jellying point**. At sea level that is 220 °F, or about 104.4 °C.

Why does sugar raise the boiling point? Boiling means that water molecules burst out of the liquid in bulk. Sugar takes up room and holds on to water, so escape is harder and needs more heat. It is the other end of the effect by which [[why-salt-melts-ice#ch3|salt keeps water from freezing]].

The simplest sum only counts molecules: each mole of sugar (342 g) in a kilogram of water adds 0.512 °C. For a 65% syrup that gives {=ch5.law65} °C, far short of 4.4. Is the rule wrong?

::: lab ch5-model
model.title: Boil the water away
model.how: The pot holds 100 parts of sugar. Drag left and the water boils away; the white dot moves along the gold line. The blue squares were measured more than a century ago. The dashed grey line only counts molecules. Then raise the altitude: the temperature changes, but does the sugar?
ctl.w: Water left
ctl.a: Altitude
cv.aria: Sugar share from 40 to 75 percent against degrees above the boiling point of water. The gold line gets steeper and steeper, the blue squares lie close to it, the dashed grey line is much lower, and a dashed green line marks 4.4 degrees
cv.model: with sugar holding water
cv.law: only counting molecules
cv.table: measured
cv.rule: the 4.4 °C rule
cv.x: sugar, % of weight
cv.y: °C above boiling water
read.t: The pot is at
read.r: Plain water boils here at
read.u: Jellying point (+4.4 °C)
read.s: Sugar, share of weight
say.thin: {s}% sugar, {t} °C, only {d} °C above plain water. <em>Still syrup</em>, with plenty of water.
say.near: {s}% sugar, {t} °C, {d} °C above plain water. <em>Getting close</em>. Some sources say it sets by now, others call it weak or not set.
say.jam: {s}% sugar, {t} °C, {d} °C above plain water: the stretch where the sources say <em>jam sets best</em>, given enough pectin and acid. Counting molecules would predict only {i} °C.
say.over: {s}% sugar, {t} °C, {d} °C above plain water: <em>past the best stretch</em>. Above 70% it turns hard, and the sugar may turn to grit.
:::

**The rule is fine. The simple sum is not.** It works only for thin syrup. In thick syrup each sugar molecule also holds some of the water near it, so even less is free to escape. Count that in, and a 65% syrup boils {=ch5.real65} °C above water. Run it backward, and 4.4 °C means {=ch5.share}% sugar in my model, or 64% to 65% if you join the points of the old table below. Both are inside the 65% to 68% where jam sets best, or right at its lower edge. The rule for a thermometer and the rule for measured sugar describe the same pot.

The blue squares are Gerlach's measurements, printed in Browne's *Handbook of Sugar Analysis* in 1912: 103.0 °C for 60% sugar, 106.5 °C for 70%, 112.0 °C for 80%. My calculation does not use them. From 10% to 80% the two stay within 1 °C of each other. The largest gap is at 70%, where mine is 0.9 °C too low.

Notice how steep the gold line gets. From 60% to 65% sugar the rise goes from {=ch5.real60} to {=ch5.real65} °C; from 65% to 70% it goes on to {=ch5.real70} °C. The later it is, the more the temperature jumps for the same bit of water. Half a degree either way on the thermometer takes the sugar in the model from {=ch5.lo}% to {=ch5.hi}%, roughly from soft to the top of the best range. The model itself is off by a few tenths to 0.9 °C around here, so treat these numbers as rough. The US home canning guide has another test: put a little on a cold plate and see whether it gels. That looks at the net itself, not at the sugar.

**In the mountains, change the temperature and not the sugar.** High up, the air presses less, [[why-cooking-times-vary#ch7|water boils below 100 °C]], and syrup boils sooner too. In Lhasa, at 3,650 m, plain water boils at about {=ch5.lhasaW} °C and a 65% syrup at about {=ch5.lhasa} °C; at sea level the same syrup boils at {=ch5.sea} °C. Wait for 104 °C in Lhasa and you will have gone far too far.

::: diagram dg-alt keys=dg.alt
cap: Figure 7. The jellying point falls with altitude. Green dots: the table in the US home canning guide, printed in whole degrees Fahrenheit. Both lines are calculated here. Table and line agree within half a degree Celsius. To scale.
aria: Altitude from 0 to 2,400 metres against temperature from 90 to 105 degrees. Two parallel lines slope down; nine green dots lie on the upper one, the jellying point, and the lower one is the boiling point of plain water
y: °C
x: altitude, metres
usda: US guide's table
rule: water + 4.4 °C
water: plain water boils
:::

The model knows only table sugar. Real fruit brings glucose and fructose, and long boiling with acid splits table sugar into those two. They are smaller, so the same weight has more molecules and boils a little hotter. At the same temperature, then, real jam should hold slightly less sugar; that is reasoning, not a measurement. The constant I use for water activity was fitted up to about 67% sugar, and its source does not say that it holds for boiling syrup. Using it near 100 °C and in stronger syrup is my extension. {.take}

## Why is my jam not setting? {#ch6}

::: strings
toc: Why is my jam not setting?
:::

Something is missing: thread, sugar, acid or time. Too much cooking can do it as well, because the threads break. {.law}

Same recipe, good last time, syrup this time. Oregon State University's extension service lists the usual causes. By the reasoning so far, they fall into four groups.

{.ex}
- **Too few threads, or broken ones.** The fruit was low in pectin or overripe; too much water was used to draw out the juice; the fruit or the jam was cooked too long. In hot, sour juice pectin slowly breaks into short pieces, and short pieces don't make a net. {#f1}
- **Not enough sugar.** The pot never reached the jellying point, so there is too much water; or somebody halved the sugar in a recipe for high-methoxyl pectin. {#f2}
- **Not enough acid.** Very sweet, very ripe fruit. {#f3}
- **Not enough time.** The net forms slowly. Oregon State says that some fruits take up to two weeks to set completely, and that moving the jars too soon can spoil the set. A very large batch is trouble too: the water leaves slowly, so it cooks for longer. {#f4}

So "boil it again" is only half right. If the sugar is short, more boiling drives off water and helps. If the threads are already broken, it makes things worse: you end up with a strong, sweet syrup at just the right temperature that will not set. In terms of [[#ch1|the model in chapter 1]], the conditions for a knot are all there, but the threads are too short to reach each other.

A few other faults have their own signs:

{.ex}
- **Water on the surface:** too much acid, or storage that is warm or keeps changing temperature; the net has shrunk. {#g1}
- **Too stiff:** overcooked, with too little water left; or too much pectin. {#g2}
- **Gritty:** too much sugar, and [[dissolution-saturation#step2|what can't stay dissolved turns to crystals]]. In grape juice the crystals may be something else, tartrate. {#g3}

This chapter is for understanding what happened. To rescue a batch, follow a remake recipe from an extension service, not a guess.

The causes come from practical guidance, not from controlled experiments one by one. Sorting them into four groups is my doing. {.take}

## Why does jello melt in your mouth, and jam doesn't? {#ch7}

::: strings
toc: Why does jello melt in your mouth?
:::

The knots are not equally strong. Those in gelatin let go at about 30 °C, cooler than your tongue. Those in agar hold to over 80 °C. {.law}

A word about names. In the US, *jelly* is a clear spread made from juice, like jam without the fruit; in Britain it is the wobbly dessert that Americans call *jello*. On this page, jello means the dessert made with **gelatin**. Ready-made cups of jelly, above all in Asia, often use carrageenan from seaweed with konjac or other gums (a 2024 review). Carrageenan changes between liquid and gel at roughly 35 to 60 °C (a 2025 review), mostly warmer than your mouth, so it breaks up there instead of melting.

**Gelatin** is a protein made from the collagen in bones and skin, the same stuff that makes [[why-cooking-times-vary#ch4|the juices of a stew]] set in the fridge. Collagen is a rope of three strands. Cooking frees the strands; on cooling, stretches of them try to twist back together, and those twists are the knots. They are weak and let go with a little warmth. A 2020 review gathered measurements: gelatin from pigs and cattle sets somewhere between 20 and 27 °C and melts between 28 and 34 °C. Your mouth is at about 37 °C, so it has to melt, and the flavour comes out all at once.

**Agar** comes from seaweed. According to the UN's Food and Agriculture Organization it sets between 32 and 43 °C, but does not melt until 85 °C or more. That is a gap of 40 to 50 degrees. So whether agar at 60 °C is soup or jelly depends on which side it came from.

::: lab ch7-model
model.title: Three gels that remember where they came from
model.how: Three cups start as hot liquid at 95 °C. Press "fridge", then "mouth", then "hot soup". Now press "boiling" and go straight back to "hot soup". What has changed for the agar?
ctl.t: Temperature
btn.cold: fridge 3 °C
btn.mouth: mouth 37 °C
btn.soup: hot soup 60 °C
btn.hot: boiling 100 °C
cv.aria: Three bands from 0 to 100 degrees. On each, a blue stretch shows where it sets, a red stretch where it melts, and a vertical line marks the temperature now
cv.set: cooling: sets here
cv.melt: warming: melts here
cv.x: °C
read.mammal: pig or beef gelatin
read.fish: cold-water fish gelatin
read.agar: agar
st.liquid: liquid
st.gel: gel
st.maybe: depends on the batch
say.none: {t} °C: <em>all three are liquid</em>. Drag down; agar will set first.
say.all: {t} °C: <em>all three have set</em>. They look alike until you warm them.
say.agar: {t} °C: both gelatins have melted and <em>the agar still stands</em>. It will not melt until 85 °C or more.
say.mixed: {t} °C: some have set and some have not, or they are inside the range of measurements. <em>Go a little further</em> and see which changes first.
:::

Setting at one temperature and melting at another is called **hysteresis**. [[why-chocolate-turns-white#ch4|Tempering chocolate]] also means going round a loop of temperatures, but chocolate is held by fat crystals and not by a net full of water.

So on a day above 30 °C a gelatin dessert left outside will not stand, while an agar one will. Gelatin from cold-water fish is more delicate still, and melts somewhere between 11 and 21 °C.

**And jam?** Here my sources contradict each other. On high-methoxyl pectin, reviews from 2010 and 2025 say that once it has set, heating does **not** undo it; one from 2023 says that heating **does**, and one from 2026 repeats that sentence almost word for word, so the two count as one voice. For low-methoxyl pectin, the 2010 review says the gel melts, and the 2026 one says it depends on how much calcium there is. None of the four gives a melting temperature, so pectin is not in the model. What anyone can see is that jam in the mouth spreads and gets diluted; it does not turn to liquid at once as gelatin does.

The model has no clock. Real gelatin sets slowly and needs its time in the fridge. The temperatures also shift with strength, sugar and acid: those in the review were measured at 6.67% to 10% gelatin, stronger than an ordinary dessert. {.take}

## Why can't you put pineapple in jello? {#ch8}

::: strings
toc: Why can't you put pineapple in jello?
:::

Fresh pineapple has an enzyme that cuts protein. Gelatin is a protein, so its net is cut to pieces and the water runs out. Canned pineapple has been heated, and its enzyme no longer works. {.law}

Packets of gelatin often warn you against fresh pineapple. Put some in, and the next day you still have soup. Jelly set with carrageenan or konjac has no protein to cut, so by the same reasoning it should not mind.

An [[enzymes#step0|enzyme]] is a protein with which living cells do one particular job. The one in pineapple is **bromelain**. It works like scissors on the chains of proteins. ([[why-onions-make-you-cry#ch1|What stings your eyes in a cut onion]] is made by plant enzymes too.) *Scientific American* lists others that cause the same trouble: kiwi, mango, ginger root, papaya, figs and guava.

Some people say that kiwi does it because it is sour. Canned pineapple shows that it isn't: it is sour too, and jello sets with it. The scissors matter, not the acid.

::: diagram dg-cut keys=dg.cut
cap: Figure 8. The scissors cut only protein, and heat ruins them. Fresh pineapple in gelatin: the net is cut. Canned pineapple: the scissors are broken. Agar is not a protein and can't be cut. A sketch.
aria: Three rows. Fresh pineapple with gelatin: red scissors, two threads in pieces. Canned pineapple with gelatin: grey scissors, threads whole. Fresh pineapple with agar: red scissors, threads whole
a1: fresh pineapple
a2: in gelatin
ar: net cut: soup
b1: canned
b2: in gelatin
br: scissors broken: sets
c1: fresh pineapple
c2: in agar
cr: nothing to cut: sets
:::

::: lab ch8-model
model.title: Scissors in a pineapple
model.how: This is the net from chapter 1, with three links in four in place. Drag the time after mixing and see when it falls. Then heat the pineapple first: set a temperature and how long. Last, swap the gelatin for agar.
set.g: Gel
set.gelatine: gelatin
set.plant: agar
ctl.T: Pineapple first heated to
ctl.m: Heated for
ctl.h: Time since mixing
cv.aria: A grid of short lines between a top bar and a bottom bar. The piece joining the bars is gold, and grey when it is cut off
read.a: Enzyme still working
read.p: Links left
read.f: The net falls after
never: never
long: over two days
say.start: Just mixed, with {a}% of the enzyme working and <em>nothing cut yet</em>. Move the time on.
say.hold: After {h} h, with {a}% of the enzyme working, {p}% of the links are left and <em>the net still stands</em>. It falls after: {f}.
say.fall: After {h} h only {p}% of the links are left. Top and bottom <em>have come apart: soup</em>.
say.dead: After heating, only {a}% of the enzyme works. {h} h later, {p}% of the links are still there: <em>like canned pineapple, it sets</em>.
say.plant: Agar is not a protein. With {a}% of the enzyme working, it <em>still can't be cut</em>.
:::

Without heating, the net in the model falls after about {=ch8.fall} hours, when more than half of the links are still in place. As in chapter 1, the change is sudden, only this time it runs backward.

How fast heat ruins the scissors comes from measurements at Kasetsart University in Thailand in 2010 (I read the abstract). Enzyme from pineapple flesh lost nothing in an hour at 40 °C, kept about 83% at 50 °C, and was almost all gone after 8 minutes at 80 °C. A little more heat ruins it much faster; see [[activation-energy#step2|how temperature changes the speed of a reaction]] and [[enzymes#step2|why enzymes can't stand heat]]. I drew the curve from the 50 °C figure and the paper's activation energy, and it comes out right at both 40 and 80 °C. In between it is less certain: the paper gives 313 ± 57 kJ/mol, and across that range 8 minutes at 60 °C would leave anything from a fifth to two thirds of the enzyme.

The speed of cutting is my own setting: with all the enzyme working, a tenth of the links go each hour. In a real bowl it depends on how much pineapple there is and how cold it is. The model also cools the pineapple at once after heating. It shows an idea; it is not a heating standard for canning. {.take}

## Agar, starch, egg, tofu: how are they different? {#ch9}

::: strings
toc: Agar, starch, egg, tofu
:::

In each, a small amount of something fine joins into a net that holds water. They differ in two ways: what the net is made of, and whether the knots form on cooling or on heating. {.law}

Custard, starch pudding, tofu, aspic: side by side they look like one family. Warm them, and they split into two. Some turn to soup, and some only get firmer.

::: diagram dg-ways keys=dg.ways
cap: Figure 9. Six things that set. Blue edge: loose when hot, joined on cooling. Gold edge: must be heated first. The second line says what happens on heating again; for starch and tofu that is common kitchen experience, not a measurement I found.
aria: A table of six rows, jam, gelatin, agar, starch, egg and tofu, each saying what the thread is, how it joins and what heating again does
jam: jam
jam1: pectin; sugar and acid; on cooling
jam2: reheated: disputed (chapter 7)
gel: gelatin
gel1: protein; joins on cooling
gel2: reheated: melts at about 30 °C
agar: agar
agar1: from seaweed; joins on cooling
agar2: reheated: melts above 85 °C
starch: starch
starch1: swells when hot, firms as it cools
starch2: reheated: softens somewhat
egg: egg
egg1: protein; unfolds and tangles in heat
egg2: reheated: never turns liquid again
tofu: tofu
tofu1: boiled soy milk, then salts or acid
tofu2: reheated: does not melt
:::

{.ex}
- **Starch:** cornstarch pudding, thick sauces, and the pale Chinese jelly (*liangfen*) made from pea or mung bean starch. The grains soak up water and swell when heated, which thickens the liquid, and it firms as it cools. The crumb of bread [[how-bread-rises#ch8|gets its shape this way too]]. {#w1}
- **Egg:** its proteins start as small folded balls that [[why-cooking-times-vary#ch3|open in the heat and tangle]]. That is why an overcooked custard gets firmer and never goes back to liquid egg. {#w2}
- **Tofu:** a 2024 review describes two steps. Soy milk is heated, which opens up the proteins. Then a coagulant is added, and magnesium or calcium from it helps them gather. Calcium again, rather as in low-methoxyl pectin, but with protein for thread. Silken tofu can be set without salts: glucono-delta-lactone slowly turns sour in water, and the acid gathers the proteins. [[how-cheese-is-made#ch2|Milk turning into cheese]] has two routes as well: with rennet, calcium makes the bridges; with acid, the calcium dissolves away. {#w3}
- **One name, several nets:** in Chinese, *liangfen* can mean the starch jelly above, or a black jelly made with a gum from the herb *Mesona* (grass jelly), often cooked with starch. Bingfen, from [[#ch3|chapter 3]], is pectin with calcium. They look alike, but the nets differ, so they won't behave alike when heated or when a recipe is changed. {#w4}

So for something that melts in the mouth, use gelatin. For something that stands up on a hot day, agar. For a gel you can eat hot, egg or starch. You can also use the list to guess what pineapple will do: gelatin, egg and tofu are protein and may be cut; pectin, agar and starch are not. Apart from gelatin this is reasoning; I found no tests.

Not everything that sets is a net full of water. Chocolate is held by crystals, and mayonnaise by [[why-oil-and-water-dont-mix#ch5|oil drops packed tightly together]]. {.take}

## What is still being worked out, as of December 2026? {#ch10}

::: strings
toc: What is still being worked out?
:::

Reviews still say opposite things about what happens when the most ordinary pectin gel is heated again. {.law}

This chapter uses only papers I opened; how much of each I read is in the notes at the end.

{.ex}
- **How long is a pectin knot?** Low-methoxyl pectin has long had a picture, the "egg-box": calcium sits in the hollows between two threads like eggs in a carton. How long an uncapped stretch must be to count as a box is still disputed; a 2023 review lists answers from 6 units to 20. High-methoxyl pectin has no calcium to mark the spot. The same review says only that hydrogen bonds and huddling caps hold it, and that many things affect it. {#n1}
- **Can a high-methoxyl gel be melted?** As chapter 7 said, some reviews say yes and some say no. I followed the reference that the 2026 review gives, and it leads to a paper about gels of an artificial protein, not pectin. What is missing here is not another review but a measurement that states the pectin, the sugar, the acid and the temperature. {#n2}
- **Does low-methoxyl pectin always need calcium?** A 2026 study took low-methoxyl apple pectin, with 30% to 40% of its spots capped, and added p-coumaric acid, which is common in plants. At pH 3 it gelled with no sugar, no calcium and no heating, held mainly by hydrogen bonds. Sorting pectin by its caps into "needs sugar and acid" and "needs calcium" has no place for it. So far this is a laboratory result; the authors say that tests in real foods come next. {#n3}
- **How do you keep jam with less sugar?** In the quince study from chapter 3 the jam gelled, but the authors themselves say that with so little sugar it may not keep as long. Less sugar means less to hold microbes back, and that has to be solved separately. {#n4}
- **Can anything but gelatin melt in the mouth?** A 2025 review compared carrageenan, pectin, starch and many blends. Some come close, and none does it fully. In 2026 one experiment made a gel from an apple polysaccharide, not ordinary pectin, that with calcium melted at about 33 °C, though so far only as very soft laboratory samples. {#n5}

These are the papers I could open in December 2026, not everything that is going on. {.take}

## How to think about the next batch {#ch11}

::: strings
toc: How to think about the next batch
:::

If it won't set, add nothing yet. Ask about four things in order: thread, sugar, acid, time. {.law}

{.qs}
- **Is there enough thread?** Is this fruit high in pectin? Was it overripe? Has it already boiled for a long time? {#s1}
- **Has enough water gone?** How far above the local boiling point of water is the pot? In the mountains, 104 °C is the wrong target. {#s2}
- **Is it sour enough?** Sweet, ripe fruit is most likely to fall short here. {#s3}
- **Has it had time?** Is it quite cold, and has it been left alone? {#s4}

And before all of these, read which pectin the packet contains. High-methoxyl pectin can't spare the sugar, and low-methoxyl can't spare the calcium. Their recipes can't be swapped.

**Three cases. Think first, then read on.** {#try}

{.ex}
- Someone wants less sugar, so they halve it in an ordinary jam recipe and squeeze in two extra lemons. What happens?<br>→ Most likely it won't set. Acid and sugar do different jobs: in the table in chapter 4, for high-methoxyl pectin, the columns on the left are crosses in every row. Less sugar takes low-methoxyl pectin and a recipe made for it. {#q1}
- A jam is perfect at 104 °C by the sea. In a village above 2,000 m the same jam, also boiled to 104 °C, is too hard to spoon. Why?<br>→ Up there water boils well below 100 °C, and the jellying point is several degrees lower too. By 104 °C far too much water has gone. {#q2}
- A vegetarian friend makes pineapple jelly with agar and fresh pineapple, and it sets. Luck?<br>→ No. The scissors in pineapple cut only protein, and agar isn't one. {#q3}

If you want to make jam to keep, use a recipe tested by a food safety body: the US Department of Agriculture's *Complete Guide to Home Canning* is free online, and <a href="https://nchfp.uga.edu/papers/guide/GUIDE07_HomeCan_rev0715.pdf">guide 7 is about jams and jellies</a>. There, the amounts of sugar and acid are not only a matter of taste, so don't change them yourself. {.take}

In one sentence: jam does not dry out; with help from sugar and acid, a very small amount of long thread makes a net, and the water can't get out. {#sum .sum}

::: footer
**Sources.** Opened: University of Nebraska–Lincoln Extension G1604, "Fruit Jellies" (Smith, January 2006; windows for pectin, sugar and acid); "Pectin Hydrogels" (Gels 2023, 9:732, first half read); "Current Advancements in Pectin" (Foods 2022, PMC9455162, first half read); Saha and Bhattacharya 2010 (review of food hydrocolloids, PMC3551143); "Review on Gelling and Foaming Agents in Food" (2026, PMC13633557, the parts on pectin and the tables); "κ-Carrageenan and Its Synergistic Blends" (Gels 2025, 11:976, relevant sections); "A review on polysaccharide-based jelly" (2024, PMC11231651); Mesona gum and starch (2022, PMC9691455, first half); Giacomazza et al. 2018 (sugar and the speed of high-methoxyl gelling, PMC5998181); p-coumaric acid and low-methoxyl apple pectin (2026, PMC13217479, main parts); an apple polysaccharide gel (2026, Foods, PMC13025593, parts); Derkach et al. 2020 (setting and melting of gelatin, Polymers 12:3051); FAO, *A guide to the seaweed industry*, agar chapter; Cebeci Aydın et al. 2026 (pickled-cabbage pectin and low-sugar quince jam, Polymers 18:2200); review of tofu coagulants (2024, PMC11545762); Zuorro 2021 (water activity of sugar solutions, PMC8540113); Clemson University, "Available Moisture in Foods" (Baker, 2019); USDA *Complete Guide to Home Canning*, guide 7 (2015 revision); Oregon State University Extension, "Jams and jellies: Problems and solutions" and "Remaking soft spreads"; Browne, *A Handbook of Sugar Analysis* (1912, p. 651, Gerlach's boiling points); Exploratorium, "Inquisitive Cooks"; McGill Office for Science and Society and *Scientific American* on pineapple and gelatin; Schmidt 2019 (history of quince marmalade, Manuscript Cookbooks Survey); *Compendium of Materia Medica* (Bencao Gangmu), fruits part 2 (Chinese Wikisource); foodNEXT, article on bingfen, 20 July 2023 (in Chinese). Abstract only: low-methoxyl pectin and pH (2017, 10.1016/j.foodhyd.2016.12.011); pectin of two hawthorns (2024); Jutamongkon and Charoenrein 2010 (heat and bromelain); Bollobás and Riordan 2006 (percolation threshold).

**Models.** Chapters 1 and 8: a grid of 20 by 21 points, each link independent. Chapter 4: sources matched cell by cell, nothing calculated; "the worse one decides" is this page's rule. Chapter 5: water activity from the Norrish equation (sucrose constant 6.777), boiling point from the Antoine equation, air pressure from the standard atmosphere. Chapter 7: temperature ranges as reported. Chapter 8: loss of enzyme from 83% left at 50 °C and an activation energy of 313 kJ/mol. Any setting without a stated source is this page's own.

Written by Claude Code (claude-opus-5-6); the same model wrote the Chinese and the English edition.
:::
