---
lang: en
title: How Does Carbon Dating Work, and How Accurate Is It? · An Interactive Essay
desc: Carbon dating measures how much carbon-14 is left since something died. How far back it goes, how accurate it is, and why it cannot date dinosaurs or rocks.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.y: {v} yr
u.n: {v}
u.mg: {v} mg
u.g: {v} g
u.bp: {v} BP
u.bc: {v} BC
u.ad: AD {v}
u.bcs: {v} BC
u.ads: AD {v}
u.bcr: {a}–{b} BC
u.adr: AD {a}–{b}
u.mix: {a} BC–AD {b}
:::

# How Does Carbon Dating Work, and How Accurate Is It? {#hero}

::: strings
kicker: History · Evidence and dating · An interactive essay
:::

A piece of wood with no writing on it and no rings to count.<br>How can it tell you how long it has been dead? {.sub}

**Living things keep swapping carbon with the air and their food, and a tiny part of that carbon is carbon-14, which decays. Death stops the swapping, and about every 5,700 years half of the carbon-14 is gone. Count what is left and you know how long ago the thing died.** It works on things that were once alive: wood, charcoal, bone, seeds, cloth, shell, from a few hundred to about 50,000 years old. It cannot date dinosaurs, and it cannot directly date stone or metal. Is it accurate? A laboratory can often measure a “radiocarbon age” to within twenty or thirty years either way, but that age is not yet a calendar date. It has to be converted with a curve built from tree rings, and the honest answer afterwards is one stretch of years, or several, often a century or two wide in all. Chapters 1 to 3 explain the principle, 4 to 6 the conversion, 7 and 8 how it goes wrong, 9 where it stops, 10 how modern people have upset the clock, and 11 how to read one line of a report. {.lead}

This essay was written by an AI. Numbers in the models are worked out live by the page’s code; the others were checked against the sources at the end. Four marks appear in the text: <span class="tag ob">Measured</span> is a measurement, <span class="tag mo">Calculated</span> comes from a model or a conversion, <span class="tag di">Disputed</span> means experts do not agree, and <span class="tag as">Abstract only</span> means I could read only the paper’s abstract. The calibration curve is the international curve of 2020, IntCal20. The conversion is done by this page’s own code and is for learning only. {.note}

## What does carbon dating actually measure? {#ch1}

::: strings
toc: Death stops the clock
:::

It measures how long ago something stopped swapping carbon, that is, how long it has been dead. It does not say when the thing was made into something, used or buried. {.law}

Picture a sink with the tap running and a small leak at the bottom. The level holds steady, because as much runs in as leaks out. Turn off the tap and the level starts to drop. If you know how fast it leaks, one look at the level tells you when the tap was closed.

A living tree is a sink with the tap on. It takes carbon dioxide from the air; animals eat plants, people eat both, and the carbon in every body keeps being replaced. Roughly one carbon atom in a trillion in the air is carbon-14, and it is much the same inside living things. The carbon-14 is always decaying, and new carbon-14 is always coming in. Death closes the tap.

::: diagram dg-swap keys=dg.swap
cap: Figure 1. In life carbon goes in and out and the share of carbon-14 stays the same. After death nothing comes in and only decay is left. The number of dots is a sketch, not to scale.
aria: On the left a living tree with one arrow for carbon in and one for carbon out, and eight gold dots in its crown. On the right a fallen log in which only four of eight dots are still filled.
live: Alive
dead: Dead
in: in
out: out
same: share holds steady
less: share only falls
key: carbon-14
:::

So the first question is not “how accurate?” but “what died?” A wooden table gives the years in which those rings grew, not the year the carpenter worked. Wood at the centre of a big tree stopped its clock while the tree was still alive. The outermost ring, or a single grain of wheat, comes much closer to the year when people used it.

Stone was never alive and never took carbon from the air, so it has no such clock. The same goes for iron and pottery, unless they hold something that once lived, such as charcoal or a crust of burnt food. Then it is that scrap which gets dated.

::: diagram dg-can keys=dg.can
cap: Figure 2. What can and cannot be dated. Everything on the right has exceptions, and what gets dated in them is always organic matter trapped inside.
aria: Left column, can be dated: wood and charcoal, bone and teeth, seeds and grain, cloth, paper and skin, shell, peat. Right column, cannot: stone, never alive; metal and pottery, unless they hold organic matter; dinosaurs, too old.
yes: Yes: it once lived
no: No, not directly
y1: Wood, charcoal
y2: Bone, teeth
y3: Seeds, grain
y4: Cloth, paper, skin
y5: Shell
y6: Peat
n1: Stone
w1: never alive
n2: Metal, pottery
w2: unless carbon inside
n3: Dinosaurs
w3: far too old
:::

Things from one pit can differ widely in age: an heirloom, a beam reused from an older house, grain dragged in later by mice. Radiocarbon gives the age of the sample. How the sample is tied to the event you care about has to be judged from the layers in the ground; see [[how-rocks-form#ch7|how layers are put in order]]. {.take}

## Where does carbon-14 come from? {#ch2}

::: strings
toc: Where it comes from
:::

Cosmic rays keep making carbon-14 high in the air. It turns into carbon dioxide, mixes in, and enters everything that lives. {.law}

Carbon-14 is short-lived and the Earth is very old, so it should all have gone long ago. It is still here because something keeps topping it up.

Cosmic rays strike the upper air and knock out neutrons. A neutron hits a nitrogen atom and turns it into carbon-14 (why the extra neutrons make a nucleus unstable is explained in [[atomic-structure]]). The carbon-14 soon joins with oxygen to make carbon dioxide, mixes with the ordinary kind, is taken up by plants and eaten by animals, and most of it ends up dissolved in the sea ([[carbon-cycle#step0|how carbon moves between its stores]]).

::: diagram dg-make keys=dg.make
cap: Figure 3. The life of carbon-14: made high up, turned into carbon dioxide, taken into plants, animals and the sea. After death its atoms turn back into nitrogen one by one.
aria: At the top is the upper air: a cosmic ray knocks out a neutron, the neutron hits nitrogen and makes carbon-14. The carbon-14 becomes carbon dioxide, which goes down into plants and on to animals, with another branch into the sea.
ray: cosmic ray
n: neutron
n14: nitrogen
c14: carbon-14
co2: carbon dioxide
plant: plants
eat: animals, people
sea: the sea
sea2: holds most of the Earth’s carbon
:::

No one person thought all this up. In 1939 Serge Korff in New York and others sent counters to high altitude and found the neutrons that cosmic rays knock loose. Willard Libby, later in Chicago, reasoned that every living thing should then carry a little carbon-14, which would dwindle after death. How could that be shown? With Ernest Anderson and others he compared two kinds of methane: gas from the Baltimore sewage works, made from things that had been alive a short time before, and gas from petroleum, made from things dead for millions of years. Aristid Grosse helped to enrich the samples until the carbon-14 could be detected. Their paper of 1947 reported carbon-14 in the sewage gas and none in the petroleum gas <span class="tag ob">Measured</span>.

Anderson’s doctoral work went on to measure wood from around the world and found nearly the same amount in all of it. When James Arnold joined, they turned to things whose age was already known: wood from tombs of Egypt’s First Dynasty, a deck board from the boat of the pharaoh Sesostris III, a redwood whose rings could be counted. The results roughly matched. Libby received the Nobel Prize in Chemistry in 1960, and his lecture names these people one after another.

The lecture has a good story in it. The archaeologists and geologists advising them pointed out that recorded history goes back only about 5,000 years. Libby called this the first shock that he and Arnold had: further back, nobody could tell them whether their answers were right.

“Nearly the same everywhere” and “nearly the same at all times” are the foundations of the method. The first holds well enough in air but not in water (chapter 7). The second does not hold (chapter 4). {.take}

## What is the half-life of carbon-14, and how is it counted? {#ch3}

::: strings
toc: Counting what is left
:::

Carbon-14 falls by half about every 5,700 years. Yet the “radiocarbon age” in a report is worked out with 5,568. That is a convention, not an oversight. {.law}

Heat, cold and depth of burial make no difference to a half-life. When any one atom decays is pure chance, but a great many atoms together are very regular; see [[how-a-reactor-stays-critical#ch1|radioactive decay and half-life]]. Half left means one half-life has passed, a quarter left means two, and working back from the share to the years takes a logarithm ([[exponents-logarithms#step2|exponents and logarithms]]).

How is it counted? The first way was to wait for decays and count the clicks. The trouble is how rare they are. A milligram of carbon from something freshly dead holds about {=ch3.atoms} atoms of carbon-14, and only about {=ch3.day} of them decay in a day. Libby’s bare counter clicked hundreds of times a minute from stray radiation alone. Eight inches of iron, and a ring of extra counters to cancel out cosmic rays, brought that down to a few a minute. Accelerator mass spectrometers later took another road: do not wait for decay, sort the carbon atoms by weight and count them one at a time. The sample shrank from grams to about a milligram, or even less.

You can try both ways here.

::: lab ch3-model
model.title: How much is left, and how well can it be counted?
model.how: Drag the true number of years and watch the bright dots go out. Then switch from “count atoms” to “count decays” with the sample still at 1 milligram, and see how large the error becomes; then use a bigger sample. Finally, go past 50,000 years.
how.lbl: Method
how.atoms: Count atoms
how.decay: Count decays, 7 days
ctl.t: True years since death
ctl.mg: Carbon in the sample
btn.again: Measure again
cv.aria: At the top a thousand carbon-14 atoms, bright if still there; below, the curve of the share left against years, with a green band for the range of years the measurement gives
cv.dots: Left of 1,000 atoms: {n}
cv.x: Years since death
cv.y: Share left
read.left: Truly left
read.seen: Counted this time
read.libby: Radiocarbon age (5,568)
read.now: Worked out with 5,700
over: over {v}
say.fresh: Almost nothing has gone. Recent things are hard to date, because a few centuries remove only a few per cent.
say.fine: Counted: {n}. The error is <em>±{e} years</em>. Changing the half-life moves the answer by {d} years: that is the whole difference between the two conventions.
say.few: Counted: only {n}, so the error is as large as <em>±{e} years</em>. The fewer you count, the more a few extra or missing by chance will matter.
say.beyond: What is left cannot be told apart from the machine’s own background. An honest laboratory reports only <em>“older than”</em>.
:::

Where does the error come from? Mostly from chance. If you count N atoms, luck alone moves the number by about √N. Count ten thousand and the error is about 1%, which is some 80 years of age.

Now for that convention. The half-life Libby published was 5,568 ± 30 years, an average of the measurements of the time. In 1962 an international conference in Cambridge judged 5,730 ± 40 to be better <span class="tag as">Abstract only</span>. Recent evaluations of nuclear data use 5,700 ± 30 <span class="tag as">Abstract only</span>, and that is what this page uses for “true years”. By then, though, a large stock of ages worked out with the old number had been published, and switching would have made old and new impossible to compare. So reports kept 5,568, and the standard rules of 1977 say the same.

Does that make every answer {=ch3.pct}% wrong? No. The calibration curve in the next chapter was measured with the same old ruler. The sample and the tree rings are both measured with a ruler that is short by the same amount, so the fault cancels when they are compared. A “radiocarbon age” is really a way of stating how much is left. It is not the number of years that have passed.

It is written **BP**, meaning years before 1950, not years before today. The starting point is nailed to 1950, so a report of 3,000 BP will still say 3,000 BP a century from now.

One more correction is made, for **fractionation**. Plants are a little choosy when they take in carbon dioxide: slightly less of the heavier carbon gets in, and some plants are choosier than others. Maize is less choosy than wheat, so without a correction maize would look more than two hundred years younger than wheat harvested in the same year. Luckily carbon-13 is heavier too, and it does not decay. Measure how much carbon-13 was turned away and you know how much carbon-14 was. Every result is then converted to the level of average wood.

So the “radiocarbon age” in a report rests on three conventions together: a half-life of 5,568 years, counting back from 1950, and a correction for fractionation. It is one ruler that everybody shares, and it is not yet a calendar date. Getting from the ruler to the calendar takes the curve in the next chapter.

The machine in this model uses the page’s own settings: it catches 1 carbon-14 atom in 100, its error never drops below 0.2%, and its background equals 0.2% of a living sample. Real machines have their own figures, but they behave the same way. {.take}

## Why do carbon dates need calibrating? {#ch4}

::: strings
toc: Why calibrate
:::

The carbon-14 in the air has never been constant. How much is left has to be compared with how much there was that year, and tree rings have kept the record. {.law}

You can see how long a candle is now and you know how fast it burns. You still cannot say how long it has been lit unless you know how long it was to begin with. Carbon-14 is the same. Libby assumed that the starting amount had always been equal.

In 1958 Hessel de Vries, in the Netherlands, measured tree rings of known age and was the first to show convincingly that it had changed, by up to 1% over the last 400 years. One per cent is about 80 years. Further back the gap grows much larger.

There are three reasons. When the Sun is active, its magnetic field turns away part of the cosmic rays and less carbon-14 is made. The Earth’s own magnetic field grows stronger and weaker and shields us more or less. And when the ocean and the air trade carbon faster or slower, the share left in the air shifts.

::: diagram dg-offset keys=dg.offset
cap: Figure 4. True years minus radiocarbon age, drawn from IntCal20 (both counted back from 1950). Something 10,000 years old looks about {=ch4.o10} years too young; something 20,000 years old looks {=ch4.o20} too young.
aria: A wavy, rising curve. The horizontal axis is true years from 0 to 50,000; the vertical axis is how many years the radiocarbon age falls short, climbing from 0 to more than 5,000 and then dropping back.
y: Years by which it looks too young
x: True years before 1950
:::

How do we know how much there was? A tree adds one ring a year. Each ring takes in only that year’s carbon, then stops its clock. So every ring is a sample with the year written on it. No tree lives ten thousand years, but rings are wide in good years and narrow in bad ones, and trees in one region are narrow in the same years. Match those patterns end to end, from living trees to old roof beams to trunks dug out of bogs, and you can walk a long way back.

::: diagram dg-rings keys=dg.rings
cap: Figure 5. Three pieces of wood joined by their pattern of wide and narrow rings. Real work uses many trees and checks the match with statistics; it never rests on one or two pieces.
aria: Three pieces of wood with rings drawn on them, stepped like a staircase. Where they overlap the pattern of rings is the same, joined by dashed lines.
a: living tree
b: old roof beam
c: trunk from a bog
now: today
then: earlier
:::

There was a quarrel along the way. C. W. Ferguson in Arizona pieced together more than seven thousand years of bristlecone pine rings. Hans Suess used them to measure the first long calibration curve and drew it with many small bends, saying he had done so with “cosmic schwung”, or cosmic verve. A good many people did not believe the bends were real. In 1975 R. M. Clark reworked the data and concluded that they were not justified statistically. Later, with more precise instruments, laboratories found the same bends in German and Irish oak. The bends were real. The doubts were fair too, because the errors at the time really were too large.

Today the whole world shares one family of curves, revised every few years. The latest is IntCal20, from 2020. It rests on tree rings back to about 13,900 years ago, and beyond that on cave deposits, lake mud and corals back to 55,000 years, getting coarser as it goes. The southern hemisphere and the sea have curves of their own.

Calibration is not a finishing touch. Without it, something ten thousand years old comes out more than a thousand years wrong. So the first thing to ask of any ancient date is whether it has been calibrated. {.take}

## Why does one carbon date give several date ranges? {#ch5}

::: strings
toc: One answer, two ranges
:::

The calibration curve bends. One radiocarbon age can match several different calendar years, and that single measurement cannot tell you which. {.law}

You tell a friend, “It was 20 degrees when I arrived.” “What time was that?” they ask. The day had two moments at 20 degrees, one in the morning and one in the evening. Nothing is wrong with the thermometer. The question itself has two answers.

The conversion works like this. For every possible year, ask how reasonable this measurement would be if the sample really came from that year. Lay all the years side by side and mark the most reasonable ones until together they hold 95%. This is Bayes’ theorem at work; see [[bayes-updating#step1|how new evidence updates a belief]]. The marked years may form one stretch, or several.

The best-known case is Ötzi, the Iceman found in an Alpine glacier in 1991. His tissue, his bone and the grass found with him were all measured, and together they gave 4,550 ± 27 BP <span class="tag ob">Measured</span> <span class="tag as">Abstract only</span>. An error of 27 years is very good. Yet after conversion the 95% ranges are {=ch5.otzi} <span class="tag mo">Calculated</span>. Measuring him a hundred more times would not merge them into one, because during those centuries the curve wanders back and forth across that same height.

::: lab ch5-model
model.title: Turn a radiocarbon age into calendar years
model.how: The red hill on the left is the measured age, the blue line is the calibration curve, and the gold hills below show how credible each year is. Start with “Ötzi”, then compare “steep part” and “flat part”, both with the same error of ±27. You can also type in a number you have seen in the news.
lev.lbl: Mark
lev.95: 95%
lev.68: 68%
ctl.typed: Radiocarbon age (BP, 0 to 50,000)
ctl.m: Or drag
ctl.s: Error
btn.otzi: Ötzi the Iceman
btn.steep: Steep part
btn.flat: Flat part
btn.late: Too recent
cv.aria: Calibration plot: radiocarbon age with the red measured distribution on the left axis, the calibration curve in blue, and the credibility of each calendar year in gold at the bottom
cv.x: Calendar year
cv.y: Radiocarbon age (BP)
cv.meas: measured
cv.curve: curve
cv.post: credible years
read.plain: Just taken from 1950 (wrong)
read.n: Number of ranges
read.wide: Total width
read.list: Years marked
say.one: Only one range, {w} years wide. The curve is steep enough here for one age to match roughly one date.
say.wide: There is only one range, but it is <em>{w} years</em> wide, far more than the error of ±{s}. The curve is too flat here.
say.many: One measurement, and <em>{n} ranges</em> are all possible, {w} years in total. Do not pick the one you like best.
say.coarse: <em>{w} years</em> wide in total. This far back the curve’s own error is larger than your ±{s}, so measuring more precisely does not help.
say.young: Too recent. The curve ends in 1950 and is especially bendy over the last three centuries. Anything from after 1955 needs a different curve; see chapter 10.
say.old: This has reached the end of the curve. The true date may be older still, so read it only as a minimum.
:::

The stretch archaeologists dread most is the **Hallstatt plateau**, from about 800 to 400 BC. In those centuries the carbon-14 in the air happened to fall at nearly the rate at which it decays, so things more than three hundred years apart all come out near 2,450 BP. With the same ±27, the steep part gives {=ch5.steep} years in total and the flat part {=ch5.flat}. In Greece that span runs from around Homer to Socrates. In China it covers the Spring and Autumn period and part of the Warring States.

::: diagram dg-flat keys=dg.flat
cap: Figure 6. The same width of measurement falling on a steep part and on a flat part. The curve is the real shape of IntCal20 from 1000 to 300 BC; the bands are ±40 years and the bars at the bottom are the calendar years they match.
aria: A curve that drops steeply and then levels off. A green band meets the steep part and gives a short bar at the bottom; a red band meets the flat part and gives a long one.
y: Radiocarbon age (BP)
x: Year BC
steep: Steep: one age,
steep2: a few decades
flat: Flat: centuries
:::

How should that **95%** be read? It says: if nothing went wrong with the measurement, if the curve is right, and if every year was equally likely beforehand, then there is a 95% chance that the true year lies inside these ranges. It can speak of the chance of a year because it uses Bayes’ theorem and the assumption of equal chances beforehand. The confidence interval in step 4 of [[statistical-inference|statistical inference]] is different: its 95% says how often a method succeeds in the long run, not how likely one particular interval is to be right. There are three things it does not say. It does not say that the middle is likelier than the ends; look at the shape of the hills. It does not say that outside is impossible; about one time in twenty the truth is out there. And it knows nothing about a badly chosen or contaminated sample. Note too that ±27 is one standard deviation, which covers only about 68%; see [[what-standard-deviation-means#ch6|the 68–95–99.7 rule]]. The 95% above does not come from doubling ±27; it is marked out on the hills after the conversion.

Some news stories print only the tallest range, or a single year in the middle, which makes the date look sharper than the evidence. This model uses the published IntCal20 table. It was checked against twenty-two dates in three papers that used the professional program OxCal, six of them on the Hallstatt plateau, and the outer ends agree to within 5 years. For real work, use OxCal or CALIB. {.take}

## Why are several samples better than one? The Shang and Zhou dates {#ch6}

::: strings
toc: Putting dates in order
:::

One sample gives several ranges. Several samples whose order is known limit one another, and the ranges shrink. The extra precision comes from the order, so if the order is wrong the answer is wrong too. {.law}

Take three undated photographs: a child crawling, a child walking, a child with a school bag. For each one you can only guess roughly. But you know their order, and that narrows every guess.

Layers in the ground give that kind of order. The strongest kind is tree rings: in one piece of wood, ring 30 is exactly 29 years later than ring 1, no more and no less. Sliding a whole set of ring measurements along the curve until it fits is called **wiggle matching**. Here the bends in the curve stop being a nuisance and start to help.

::: lab ch6-model
model.title: Several samples: guess each alone, or all together?
model.how: Green dots are the true years, set by the model; gold bars are the 95% ranges. Start with “each alone”, then “order known”, then “same piece of wood”. After that, move to the flat part of the curve and see which method still works.
mode.lbl: What is known
mode.single: Each alone
mode.order: Order known
mode.rings: Same piece of wood
era.lbl: Starting in
era.shang: 1250 BC
era.flat: 700 BC (plateau)
ctl.k: Samples
ctl.gap: Years between them
ctl.s: Error
btn.again: New measurements
cv.aria: One row per sample, showing how credible each calendar year is, the 95% range and the true year
cv.x: Calendar year
cv.true: true year
cv.range: 95% range
read.alone: Each alone, mean width
read.now: Now, mean width
read.hit: Ranges holding the true year
say.single: The samples share no information, and it takes <em>{a} years</em> on average to cover each of them.
say.order: One added sentence, “a later one is not earlier than the one before it”, cuts the mean width from {a} to <em>{b} years</em>.
say.rings: The gaps are exactly {g} years, so all of them slide together. The mean width goes from {a} to <em>{b} years</em>.
say.miss: This time {x} fell outside: a 95% range is bound to miss now and then.
say.push: This time {x} fell outside, and that is not all luck. The method expects samples to be spread out, so when they are this close together it pushes them apart.
:::

The best-known use in China is the **Xia–Shang–Zhou Chronology Project**. The continuous, dependable year count in Sima Qian’s *Records of the Grand Historian* starts in 841 BC. Before that the old books disagree. For one event alone, King Wu of Zhou’s conquest of the Shang, at least 44 dates have been proposed, from 1130 to 1018 BC. In the late 1990s some 200 specialists spent five years setting radiocarbon, records of events in the sky and inscriptions on bronzes side by side, and in 2000 they announced their choice: **1046 BC**.

What did radiocarbon contribute? At Fengxi in Shaanxi there is a run of layers, one on top of another, from before the conquest into the early Western Zhou. Treated in the way shown above, they put the conquest between about 1060 and 1000 BC. That ruled out quite a few of the proposals. But choosing the single year 1046 out of those sixty rested on readings of the sky records and the inscriptions, not on carbon-14.

The result has met serious criticism, and it has been defended. In 2002 the project’s leading scientist, Li Xueqin, said that bringing together natural sciences and humanities that had never been in contact was something nobody had done before. The same year Yun Kuen Lee published a long review of the debates the project had set off and of its methods, asking whether archaeological dates and the dates in old books can be matched directly <span class="tag as">Abstract only</span>. After the full report appeared in 2022, Edward Shaughnessy, who studies Western Zhou inscriptions, wrote that several bronzes published since 2003 do not fit the project’s list of Western Zhou reigns, and that the report admits some of the evidence does not agree yet leaves the list unchanged <span class="tag di">Disputed</span>. He has a chronology of his own and says that he cannot count as impartial. His target is mainly the reign dates; he praises the excavations and the radiocarbon work that the project drove forward.

New material came later. The Peking University team that had dated the Fengxi samples, Liu Kexin and others, dated the oracle bones of Yinxu, which carry writing and can be put in order by the king they belong to. Their paper of 2020 has King Wu Ding ruling from about 1254 to 1197 BC and the Shang ending around 1041 BC, with an uncertainty the authors put at about ten years, and up to twenty for a single boundary <span class="tag mo">Calculated</span>. The authors say this matches 1046. The material is new but the team is not, and the result cannot tell apart proposals that lie only a few years from one another, so it does not prove 1046.

One last case takes the idea to its limit. At L’Anse aux Meadows in Newfoundland, Canada, there are the remains of a Norse settlement. In AD 993 the carbon-14 in the air jumped suddenly, and trees all over the world recorded it. In 2021 Margot Kuitems and others found that jump in three pieces of wood cut with metal tools, then counted outwards to the bark. For all three the best-fitting year of felling is **AD 1021** <span class="tag ob">Measured</span>. Taken one at a time, a neighbouring year cannot be fully ruled out, but all three point to the same one.

The price should be plain. In this model I set the order myself, so it is always right. Real layers get mixed by burrows and later pits. There is another catch when only the order is known. With eight samples only 5 years from one to the next, the 95% ranges hold the true year only about seven times in ten. The cause is what the method assumes beforehand. It takes the samples to be scattered over a long stretch of time, so eight of them squeezed into 35 years look almost impossible to it, and it pushes them apart. If the true years are drawn at random from that same assumption, the ranges are right 95% of the time again. Professional programs usually add another assumption, that the group shares a start and an end, and then a tight cluster no longer looks strange. {.take}

## Why do fish-eaters look older than they are? {#ch7}

::: strings
toc: Fish and fish-eaters
:::

The carbon in the sea, and in some lakes, is old to begin with. People and animals that live on food from the water look centuries old the day they die. {.law}

Two people die on the same day. One lived on wheat and mutton, the other on sea fish. Date their bones, and the fish-eater seems to have died centuries earlier.

The reason lies in the water. Deep water last touched the air a long time ago, more than a thousand years ago in the deep North Pacific ([[how-ocean-currents-work|how ocean currents move]]). It wells up and mixes with the water above, so the carbon in surface water looks several hundred years old on average: about 400 years in subtropical seas, more than 1,000 near the poles. This is the **reservoir effect**. Rivers and lakes can show it too. The carbon in limestone has no carbon-14 at all, and once dissolved in hard water it can make fish and shells look hundreds or even thousands of years too old <span class="tag as">Abstract only</span>.

::: diagram dg-water keys=dg.water
cap: Figure 7. How old the carbon of different places looks (radiocarbon years). For the deep North Pacific alone, the figure is the time since the water last touched the air. Lakes vary the most, and each has to be measured for itself.
aria: Air is 0; a hard-water lake is from 0 to thousands; surface sea water is about 400 to more than 1,000; deep North Pacific water last touched the air about 1,200 to 1,500 years ago.
air: air and land
lake: hard lake
lake2: 0 to thousands
lake3: limestone has
lake4: no carbon-14
top: surface sea
top2: about 400; polar 1,000+
deep: deep North Pacific
deep2: 1,200–1,500 yr since air
up: old water wells up
:::

Repton in England is a good example. The Anglo-Saxon Chronicle says a Viking army spent the winter of 873 to 874 there. By the church, excavators found a mass burial of at least 264 people, with coins that point to about 872 to 875. Yet some of the bones dated directly to the seventh and eighth centuries, a hundred years or more before the Vikings came. Some scholars concluded that the bones had been gathered from older graves.

In 2018 Catrine Jarman and others used the carbon and nitrogen in the bones to estimate how much seafood each person had eaten. In one grave, holding five silver pennies struck no earlier than about 872, the person had eaten about 15% seafood. Once the old carbon from the sea was taken out, the date moved from AD 670–770 to AD 690–939, and 873 falls inside. The newly dated bones from the mass burial, corrected in the same way, all fit the Viking army too.

::: lab ch7-model
model.title: Someone died in AD 873. How much fish had they eaten?
model.how: The year of death is fixed at 873 (dashed line). Drag the share of food from the water and watch the red range slide to the left. Green is the answer once the diet is taken into account. Try “lake fish”.
ctl.part: Body carbon that came from water
ctl.old: How old the water’s carbon looks
btn.land: Land food only
btn.some: 32% seafood
btn.sea: All seafood
btn.lake: 30% lake fish
cv.aria: Two rows of calendar years: in red, converted as if all food came from land; in green, after allowing for food from the water. The dashed line is the true year, 873
cv.x: Calendar year
cv.raw: As if land food only
cv.fixed: Corrected
cv.true: True: 873
read.shift: Looks older by
read.raw: Uncorrected, 95%
read.fixed: Corrected, 95%
say.none: With food from land only, the two answers are the same.
say.in: It looks {s} years too old, but the red ranges still hold 873. An error like this is easy to miss.
say.out: It looks <em>{s} years</em> too old, and the red ranges no longer hold 873. The measurement is fine. The mistake is treating carbon from water as if it came from the air.
:::

A diet with 15% seafood adds about {=ch7.s15} years; 32% adds about {=ch7.s32} <span class="tag mo">Calculated</span>.

The correction has errors of its own. The diet is an estimate, and so is the age of the local water. The model treats both as known exactly, so its green ranges are narrower than a real report’s would be. When you see dated bones from people who lived by a river, a lake or the sea, look first for a note on diet. {.take}

## How much does contamination matter, and was the Shroud of Turin dated correctly? {#ch8}

::: strings
toc: Contamination, the Shroud
:::

The older the sample, the less carbon-14 it has left, and the more harm the same bit of new carbon does. What costs a few decades at a few thousand years costs more than ten thousand at 50,000. {.law}

Add a drop of ink to a glass of ink and nothing shows. Add it to a tank of clean water and the whole tank changes colour. An old sample is the tank.

A sample 50,000 years old with only 1% of modern carbon mixed in measures about {=ch8.old}. A sample 5,000 years old with the same 1% comes out only about {=ch8.mid} years too young. The other way round, 1% of “dead” carbon with no carbon-14 left, from coal, petroleum glue or limestone, makes a new thing look about {=ch8.dead} years old <span class="tag mo">Calculated</span>.

::: lab ch8-model
model.title: Mix in a little foreign carbon. How far does the age move?
model.how: The dashed line is a clean sample; the gold line is what you measure when it is contaminated. Look first at the default, 50,000 years plus 1%, then make the sample younger. Switch to dead carbon and the error turns the other way.
kind.lbl: What gets in
kind.modern: Modern carbon
kind.bomb: Bomb-era carbon
kind.dead: Dead carbon
ctl.t: The sample’s true radiocarbon age
ctl.part: Share of foreign carbon
btn.old: 50,000 yr + 1%
btn.mid: 5,000 yr + 1%
btn.dead: New + 1% dead
cv.aria: Horizontal axis: true radiocarbon age. Vertical axis: measured age. The dashed diagonal is a clean sample, the gold line a contaminated one, and a red bar shows the difference
cv.x: True age (BP)
cv.y: Measured age (BP)
cv.clean: clean
cv.dirty: contaminated
read.real: True
read.seen: Measured
read.off: Difference
post: later than 1950
say.tiny: Only {o} years off, about the size of a normal measuring error.
say.pull: The true age is {a} and it measures {b}, which is <em>{o} years</em> off. Look at the gold line: however old the sample, it can climb no higher.
say.dead: Dead carbon makes it look older, by {o} years. The shift is the same whatever the sample’s age.
say.post: So much bomb-era carbon makes the sample look later than 1950, and that gives it away at once.
:::

That is why cleaning matters so much in the laboratory. Chemists wash out carbon that has seeped in from the soil with acid and alkali, take only the collagen from bone, and run samples known to have no carbon-14 through the same steps to see how much they add themselves.

### The Shroud of Turin: what was measured, what is argued {#shroud .sub3}

The Shroud of Turin is a linen cloth that bears the image of a man. Many people believe it once wrapped the body of Jesus. What it means to them as a matter of faith is not something carbon-14 can address. Carbon-14 answers one question only: when was the flax for this cloth harvested?

**What was measured.** In April 1988 one strip was cut from a single place near the edge and shared among three laboratories. Each cleaned and measured its own piece, along with three other textiles of known age, on which their results agreed well.

::: diagram dg-shroud keys=dg.shroud
cap: Figure 8. Top: the results of the three laboratories (BP; bars are ± one standard deviation). Bottom: the 95% ranges given in the paper, with two years for comparison. The figures come from the 1989 paper.
aria: Arizona 646 ± 31, Oxford 750 ± 30, Zurich 676 ± 24. On the time axis below, the ranges are AD 1262 to 1312 and 1353 to 1384; the traditional date is around AD 30; the first public display was in the 1350s.
lab: Three laboratories, 1988
ar: Arizona
ox: Oxford
zu: Zurich
cal: converted, 95%
trad: tradition
show: first shown, 1350s
x: Year AD
:::

Combined, they gave 691 ± 31 BP, and the paper’s conclusion was AD **1260 to 1390**, “with at least 95% confidence”. Its method converted the two ends of the error separately, unlike chapter 5. With today’s curve and the method of chapter 5, 691 ± 31 BP comes to {=ch8.shroud} <span class="tag mo">Calculated</span>, still in the Middle Ages. The first recorded public display of the cloth was at Lirey in France, in the 1350s.

**What is argued.** Oxford’s figure is higher than the other two. The paper itself says that the three differ by slightly more than their errors explain, and it widened the combined error for that reason. In 2017 the raw data were released after a legal request. In 2019 Tristan Casabianca and others analysed them again, found them not uniform enough, and argued that the procedure should be reconsidered <span class="tag as">Abstract only</span>. Others have suggested that the strip came from a later repair. In 2022 Liberato De Caro and others tried a new method, using X-rays to see how far a single linen thread had aged. They found it compatible with 2,000 years, on condition that for thirteen undocumented centuries the cloth was kept at 20 to 22.5 °C and 55 to 75% humidity <span class="tag as">Abstract only</span>.

In April 2026 Rachel Freer-Waters and Timothy Jull reported on two small pieces that Arizona had never used up, about 14 and 10 millimetres long. Jull was also an author of the 1989 paper, so he is not an outsider. They did not date the cloth again; they looked at it under microscopes. It is linen, its weave matches descriptions of the main cloth, and they saw no sign of mending and no contamination that would disturb the date. The paper itself says that the spot seen with an electron microscope was only about 2 × 1.5 millimetres and may not represent the whole of either piece. It adds that so dense a linen in herringbone twill is rare even for the date that was measured, and deserves more study. The British Society for the Turin Shroud answered by pointing to two things: there was no new dating, and the sample was very small <span class="tag di">Disputed</span>.

**A calculation.** Could it be contamination? If the flax had grown in AD 30, its radiocarbon age should be about {=ch8.t30} BP. For it to measure 691, {=ch8.first}% of the carbon in the samples would have to be new carbon from 1950. If the carbon came from the fire of 1532, it would have to be {=ch8.fire}% <span class="tag mo">Calculated</span>. In other words, most of the carbon would have to be foreign, survive the cleaning, and escape the notice of three laboratories. This sum does not exclude every possible explanation, but it does show that “a bit of soot” falls far short.

On the measurements alone, all three laboratories land in the Middle Ages. What they disagree about is decades, not a thousand years. The criticism that only one spot was sampled is fair, and only samples from other places could answer it. {.take}

## Can carbon dating be used on dinosaurs or rocks? How far back does it go? {#ch9}

::: strings
toc: Not dinosaurs; 50,000 at most
:::

About 50,000 years is the limit. Beyond that, the carbon-14 left is too little to tell from what the laboratory itself adds. Dinosaurs are more than a thousand times older. {.law}

A crowd plays a game: everyone tosses a coin, and tails means you leave. Half go in each round. Of a thousand people, about one is left after ten rounds. Fifty thousand years is nearly nine rounds, and only {=ch9.f50}% of the carbon-14 of a living thing remains, no more than a small trace of contamination. A better machine does not help. The hard part is keeping the sample clean.

Dinosaurs disappeared 66 million years ago ([[what-killed-the-dinosaurs|what killed the dinosaurs]]), which is about {=ch9.halv} rounds. How hopeless is that? If the whole Earth had been made of pure carbon-14, a single atom would be left after about {=ch9.last} rounds, less than a million years <span class="tag mo">Calculated</span>.

But people have found carbon-14 in dinosaur bones, haven’t they? They have, and the reason has been looked into. In 2019 Evan Saitta and others dug up horned-dinosaur bone under clean conditions and tested it together with the mudstone around it. The organic carbon in the bone did contain carbon-14. But the bone was also full of living microbes, and the genes and amino acids showed that most of this organic matter was recent <span class="tag ob">Measured</span>. Bone is porous, and water and bacteria have been moving through it for tens of millions of years. What gets measured is the age of the lodgers, not of the landlord.

And rocks? They never lived, so they have no such clock. Then where do the dates of the dinosaurs come from? From other clocks. Each has its own starting point, so before using one, ask: **what event sets it going?**

::: diagram dg-clocks keys=dg.clocks
cap: Figure 9. Roughly how far some common clocks reach. Each step to the right is a hundred times longer. All the ends are approximate and depend on material and place.
aria: Five bars on a logarithmic time axis: tree rings to about 14,000 years; radiocarbon from a few hundred to 50,000; luminescence from decades to a few hundred thousand; uranium series from hundreds to about 600,000; potassium–argon and uranium–lead in rock from about 100,000 years to billions. The end of the dinosaurs is marked at 66 million.
ring: Tree rings: when this ring grew
carbon: Carbon-14: when it died
osl: Luminescence: when sand last saw light
useries: Uranium series: when a stalagmite grew
rock: Argon, uranium–lead: when rock set
a: 100 yr
b: 10,000
c: 1 million
d: 100 million
dino: dinosaurs end
:::

- **Tree rings** count years and can be exact to the year, but they need wood that joins up without a gap. {#k1}
- **Uranium series**: uranium inside a stalagmite or coral slowly turns into thorium, so the more thorium there is for each bit of uranium, the older it is. It dates when that layer of carbonate grew, back to about 600,000 years in good conditions. {#k2}
- **Luminescence**: buried sand grains slowly store energy from the radiation around them, and sunlight sets them back to zero. It dates the last time the sand saw light, or the last time a pot was heated, back to a few hundred thousand years <span class="tag as">Abstract only</span>. {#k3}
- **Potassium–argon and uranium–lead** date when volcanic rock and its minerals set; see [[how-rocks-form#ch8|how rocks are dated]]. Dinosaurs are dated by the volcanic layers above and below them; see [[how-rocks-form#ch9|where the 66 million comes from]]. {#k4}

The strongest case is when several clocks agree. Liangzhu, in Zhejiang, was a great city of 5,000 years ago, covering some 300 hectares. Radiocarbon puts the Liangzhu culture at about 5,300 to 4,300 years ago <span class="tag as">Abstract only</span>. Why did it end? In 2021 Zhang Haiwei and others used uranium series on stalagmites from two caves in the middle and lower Yangtze region and found two unusually wet spells, one about 4,423 to 4,404 years ago and one about 4,345 to 4,324, each give or take 30 to 40 years. At some sites in the region flood mud also covers the Liangzhu layer. The paper cites dates for two such layers: an earlier one of about 4,510 ± 100 years ago, dated by radiocarbon and luminescence, and a later one of about 4,365 ± 80. Each fits one of the wet spells. Clocks with different starting points arrive at the same place. Whether floods destroyed Liangzhu is another question; a matching date is only the first step.

Clocks can also clash. In 2018 one team used uranium series on a crust of carbonate over cave paintings in Spain and got more than 64,000 years, when the only people in Europe were Neanderthals. That same year others questioned whether the crust could stand for the age of the paint, and the authors replied <span class="tag di">Disputed</span> <span class="tag as">Abstract only</span>. If the pigment holds no organic matter, carbon-14 cannot help. Even if it does, that age lies beyond its reach. {.take}

## How did nuclear tests and fossil fuels change carbon-14? {#ch10}

::: strings
toc: Bombs, coal, new curves
:::

In the twentieth century people first thinned the air’s carbon-14 with coal, then nearly doubled it with nuclear bombs. The first makes new things look old. The second has put a date stamp on everyone born since 1955. {.law}

Coal and oil are the remains of life from millions of years ago, and their carbon-14 is long gone. Burning them mixes dead carbon into the air. This is the **Suess effect**, named after the same Hans Suess, who reported it in 1955. By 1950 it had thinned the air’s carbon-14 by about 2%, so that a new leaf looked {=ch10.coal} years old. That is why the “modern” standard cannot be a real leaf from 1950. Laboratories tie it to wood from 1890, when much less coal had been burned.

Then came the bombs. Tests in the atmosphere in the 1950s and early 1960s released floods of neutrons, which turned nitrogen into carbon-14 just as cosmic rays do. In the northern hemisphere the level peaked between 1963 and 1965, more than 80% above normal. It has been falling ever since, not because it decayed but because it mixed into the sea and into plants.

::: diagram dg-bomb keys=dg.bomb
cap: Figure 10. Carbon-14 in the air compared with the level before industry. Blue dots are values given in a review of 2020; the line between them is a sketch.
aria: The curve sinks slowly from 0 in 1850 to about minus 2% in 1950, shoots up to about plus 84% in 1964 to 1965, then falls back to about plus 1.5% in 2015.
y: Compared with before industry
peak: 1964–65: +84%
coal: coal: −2%
now: 2015: +1.5%
:::

That spike is useful. Tooth enamel does not replace its carbon once it has formed, so it keeps the air of the years when the tooth grew. In 2005 Kirsty Spalding and others in Sweden used this to work out people’s years of birth, with an average error of about 1.6 years <span class="tag ob">Measured</span>, and proposed it as a help in identifying the dead. The same circle of researchers asked whether heart muscle cells last a lifetime. They are replaced, but slowly: about 1% a year at the age of 25 and 0.45% at 75 <span class="tag as">Abstract only</span>. It can expose fakes as well, because linen or oil paint from the 1960s has far too much carbon-14 to hide.

The stamp is wearing off. By 2015 the air was only about 1.5% above its level before industry, and at the Jungfraujoch in Switzerland the yearly mean has been below the standard since 2020 <span class="tag ob">Measured</span>. If fossil fuels go on being burned in large amounts, a projection from 2020 has it more than 23% below by the end of the century. New clothes would then measure like something {=ch10.high} years old <span class="tag mo">Calculated</span>. By carbon-14 alone, a new T-shirt could not be told from a Roman tunic.

**Where the frontier is.** In AD 774 to 775 the carbon-14 in the air leapt within a year, probably because of an extreme solar storm, and in 993 there was a smaller leap. Spikes like these, called Miyake events after Fusa Miyake, whose team first reported them, make dating to the exact year possible, as in chapter 6, and laboratories are now measuring tree rings year by year to find more. In September 2026 some of the experts who build the curves published a paper on how to make the next IntCal, which they plan to release within a year <span class="tag as">Abstract only</span>. An old puzzle is waiting for a finer curve as well: the year of the great eruption of Thera in the Aegean. Radiocarbon and part of the archaeological evidence have long disagreed. Tree rings measured year by year have brought them somewhat closer, but nothing is settled <span class="tag di">Disputed</span>.

The line at 1955 used to be sharp, and it will blur more and more. For samples taken now, writing down the date of collection matters more than it ever did. For how this stamp gives fake paintings away, see [[how-fake-paintings-are-caught#ch4|How Are Fake Paintings Caught?, chapter 4]]. {.take}

## How do you read a date like “1200 ± 40 BC”? {#ch11}

::: strings
toc: Reading one line
:::

That line is most likely a mistake. The ± belongs to a radiocarbon age, and “BC” belongs to the converted calendar. The two should not be written together. {.law}

A museum label says: “Bronze Age charcoal, 1200 ± 40 BC.” What could it mean?

Most likely someone took 3150 ± 40 BP, subtracted 1950, got 1200 and copied the ±40 across. The proper conversion is {=ch11.list}. So the year on the label **lies entirely outside the 95% ranges**, about a century or more too late. Go back to the model in chapter 5, enter 3150 and 40, and see for yourself.

The other possibility is that it was converted and then written as if it were symmetrical. In that case the real range is probably lopsided, perhaps in several pieces, and that information has been lost.

::: diagram dg-line keys=dg.line
cap: Figure 11. A complete report has at least these five parts. Compare it with the label above: how many are missing?
aria: Five rows: the laboratory number, the radiocarbon age with its error, the carbon-13 value, the converted dates, and the curve and program used.
a1: XYZ-12345, wheat grain
a2: which laboratory, what was dated
b1: 3150 ± 40 BP
b2: radiocarbon age, ± one std. deviation
c1: δ13C −23‰
c2: corrects for the plant’s preferences
d1: 1503–1375, 1350–1302 BC
d2: converted to calendar years, 95.4%
e1: IntCal20, OxCal 4.4
e2: which curve, which program
:::

So when you meet a carbon date, ask in this order:

- **What was dated?** The heart of a tree or a seed, human bone or charcoal? How is it tied to the event in question? (Chapter 1) {#q1}
- **Is it BP or BC? Was it calibrated, and with which curve?** If nothing is said, assume it was not. (Chapter 4) {#q2}
- **Is it 68% or 95%? How many ranges?** If only one is given, ask what happened to the others. (Chapter 5) {#q3}
- **Did it eat fish?** Ask this of people, dogs, pigs, water birds and shells. (Chapter 7) {#q4}
- **How old is it?** Beyond 30,000 years, ask first how it was cleaned. (Chapter 8) {#q5}
- **Is there only one sample?** One date is a lead. A series in a known order that hangs together is evidence. (Chapter 6) {#q6}

If two date ranges overlap, that does not show that two things happened at the same time, only that their order cannot be told. If something nearby has a year written on it, use that first. Gravestones of 1338 and 1339 by Lake Issyk-Kul pin an outbreak of plague to a year, which carbon-14 cannot do; see [[what-the-black-death-changed|what the Black Death changed]].

To judge whether two measurements really differ, combine their errors: ±30 and ±40 together make ±50; see [[what-standard-deviation-means#ch9|how two errors add up]].

Other fields have hoped for a clock like this one. Some linguists once assumed that words are replaced at a steady rate and used it to work out when languages split. The rate turned out not to be steady; see [[how-languages-change#ch9|can a language split be dated?]] Carbon-14 also had a false assumption in its foundations. It survived because tree rings could say, year by year, how wrong it was.

**Still open in 2026:** how to fill in the curve beyond 20,000 years; how many more spikes there are like the one of 774; when Thera erupted; how old the water of each lake and coast looked in the past; and how later people will date our own time, now that coal and oil have thinned the air. {#open}

The next time someone tells you that a thing was “carbon dated to 3,000 years”, you could start by asking: which piece of it? {#sum .sum}

::: footer
**Sources.** Method and conventions: W. Libby, Nobel lecture (1960); E. Anderson, W. Libby, S. Weinhouse, A. Reid, A. Kirshenbaum and A. Grosse, Physical Review (1947, abstract); M. Stuiver and H. Polach (1977); Oxford Radiocarbon Accelerator Unit; NOSAMS, Woods Hole; H. Godwin, Nature (1962, abstract); W. Kutschera (2019, abstract). Calibration: P. Reimer and others, IntCal20 (2020); T. Heaton and others, Marine20 (2020) and a review in Science (2021); P. Reimer, a history of calibration (2022); A. de Jong and others, Nature (1979, abstract); T. Heaton and others (2026, abstract). Ötzi: G. Bonani and others (1994, abstract); W. Rom and others (1999, abstract). China: Liu Kexin and others (2020); Yun Kuen Lee (2002, abstract); E. Shaughnessy (2023, also the source of Li Xueqin’s words); Liu Bin and others (2017, abstract); Zhang Haiwei and others, Science Advances (2021). Vikings: M. Kuitems and others, Nature (2021); C. Jarman and others (2018). Fresh water: M. Keith and G. Anderson (1963, abstract); B. Philippsen (2013, abstract). Contamination: R. Taylor and J. Southon (2012). Shroud: P. Damon and others, Nature (1989); R. Freer-Waters and A. Jull (2010, abstract); T. Casabianca and others (2019, abstract); L. De Caro and others (2022, abstract); R. Freer-Waters and A. Jull, npj Heritage Science (2026); British Society for the Turin Shroud, post of 22 April 2026, in the Spring 2026 digest at shroud.com. Dinosaur bone: E. Saitta and others, eLife (2019). Other clocks: E. Rhodes (2011, abstract); A. Murray and others (2021, abstract); T. Pollard and others (2025); D. Hoffmann and others, and L. Slimak and others (2018, abstracts). Bombs and fossil fuels: Q. Hua and others (2022); H. Graven and others (2020); yearly means at the Jungfraujoch: T. Laemmel and others, EGUsphere preprint (2026, Table 2, ICOS data); K. Spalding and others, Nature (2005); O. Bergmann and others, Science (2009, abstract). The full list with links is in BRIEF.md in this page’s source folder.

**Calibration curve.** The models and Figures 4 and 6 use IntCal20 (Reimer and others, 2020, Radiocarbon 62, 725–757, <a class="xlink" href="https://doi.org/10.1017/RDC.2020.41" rel="noopener">doi.org/10.1017/RDC.2020.41</a>) under the <a class="xlink" href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">Creative Commons Attribution 4.0 licence (CC BY 4.0)</a>. Changes made here: all 9,501 rows are kept with their values unaltered; the two columns of carbon-14 excess are left out, and rows are joined by straight lines. On screen, ranges less than 5 years apart are joined and pieces below 0.5% are not listed.

**Models.** Chapter 3: the machine’s efficiency, the 7 days, the background and the smallest error are this page’s own settings. Chapter 6: the true years are set by this page, the measurements are drawn at random, and the order is always right. Chapter 7: the diet and the age of the water are treated as known. Chapter 8: bomb-era carbon is taken as 1.5 times the normal level.

Written by Claude Code (claude-opus-5-6). No radiocarbon specialist or archaeologist has reviewed it yet.
:::
