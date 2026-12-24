---
lang: en
title: The Fermi Paradox Explained: The Drake Equation and Where Everybody Is · a hands-on essay
desc: The Fermi paradox explained simply: so many stars, so why no neighbours? Five models you can run on the Drake equation, the great filter and how little we have searched.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.yr: {v} years
u.wan: {v} million years
u.yi: {v} billion years
u.ly: {v} ly
u.c: {v}% of light speed
u.peryr: {v} a year
u.one: 1/{v}
u.odds: {v} to 1
u.m: {v} million
u.b: {v} billion
u.trips: {v}
u.under: less than one{v}
:::

# The Fermi Paradox Explained: The Drake Equation and Where Everybody Is {#hero}

::: strings
kicker: Earth and space · Astronomy · a hands-on essay
:::

There are so many stars.<br>Why have we not heard from a single neighbour? {.sub}

**Nobody knows. The Milky Way holds more than a hundred billion stars, planets are common, and there has been time enough for one civilization to cross the whole galaxy at a stroll. Yet we have never seen a trace that experts accept. That is the "Fermi paradox". It need not be a real contradiction. We have no idea how hard it is for life to begin, so there may simply be nobody else; and we have searched very little: for radio signals alone, one count from 2018 puts it at about six parts in a billion billion of what there is to search. "There is nobody" and "we have hardly looked" both still fit.** Chapter 1 is about who asked the question. Chapters 2 to 4 use the Drake equation to lay out, piece by piece, what we do not know. Chapters 5 and 6 work out whether they could have got here and how much we have listened to. Chapters 7 to 9 look at the great filter, the dark forest and other answers, and what each one costs. Chapter 10 is the state of the search at the end of 2026, and Chapter 11 is about reading the next "alien signal" headline. {.lead}

This essay was written by an AI. The numbers from the models are computed by the page itself, and the others were checked against the sources listed at the end. Three labels say where a number comes from: <span class="tag ob">Measured</span> means it was observed, <span class="tag mo">Estimated</span> means it was stretched from limited data, and <span class="tag di">Unknown</span> means there is not even an agreed range. Where I read only a paper's abstract, the text says so on the spot: <span class="ab">abstract only</span>. {.note}

## What did Fermi actually ask? {#ch1}

::: strings
toc: A question over lunch
:::

Fermi asked one question at a lunch table. Other people, more than twenty years later, turned it into "therefore they do not exist". {.law}

You invite the whole town to dinner. The hour comes and nobody is at the door. Where is everybody? Perhaps no invitation arrived. Perhaps it is too far. Perhaps you have the wrong day. An empty doorway alone cannot tell you which.

One summer around 1950, the physicist Enrico Fermi was walking to lunch with colleagues at Los Alamos. They talked about a cartoon of flying saucers in a magazine, then about whether anything could outrun light. At the table the conversation had long moved on when Fermi suddenly said, more or less, "Where is everybody?" The others laughed. They knew at once that he meant extraterrestrials.

Nobody wrote it down at the time. In 1984 Eric Jones wrote to the three companions who were still alive, Emil Konopinski, Edward Teller and Herbert York, and the next year he printed their replies in a report. By then the lunch was more than thirty years past. Fermi had died in 1954 and never published a word about it.

The three letters agree on the gist and differ on the details:

- **The words.** Konopinski remembered "But where is everybody?", York "Don't you ever wonder where everybody is?", and Teller "Where is everybody?" {#f1}
- **The year.** York thought it was very probably 1951. Jones tracked down the cartoon, in the New Yorker of 20 May 1950. Once Konopinski had seen it, he was certain that it was the summer of 1950. {#f2}
- **What came next.** York remembered Fermi running through a chain of probabilities: planets like the Earth, life, humans, how long high technology lasts. He concluded that we should have been visited long ago and many times over. If we had not been, perhaps travel between stars is impossible, or not worth it, or technological civilizations do not last. But York said he was much hazier about these last reasons and that they should probably be discounted. Teller did not think much came of the talk, except perhaps a remark that our nearest neighbours may be very far away and that we live out in the sticks of the galaxy. {#f3}

The argument proper is other people's work. In 1975 Michael Hart wrote that if there were civilizations elsewhere, they would in time have spread across the galaxy; they are not here on Earth now, therefore they do not exist. He reckoned that ships at a tenth of light speed that never paused would cross most of the galaxy in 650,000 years, and that a pause as long as each voyage would only double that. The same year David Viewing reasoned along similar lines but concluded that others might exist, and that we should look for their probes as well as their signals. In 1980 Frank Tipler went a step further: nobody need travel at all, since machines that copy themselves would do the job, crossing the galaxy in under 300 million years. He also listed Fermi among those who had concluded that extraterrestrials do not exist. The name "Fermi paradox", according to Robert Gray, first appeared in print in 1977. (I did not open Viewing's paper and rely on Gray's 2015 account of it.)

::: diagram dg-time keys=dg.time
cap: Fig. 1  From a remark to a "paradox". Yellow is Fermi's lunch, blue marks tools, red marks the arguments, and green is the search for what was actually said.
aria: A timeline. Around 1950 Fermi's lunch; 1961 the Drake equation; 1975 Hart's argument; 1977 the words Fermi paradox appear in print; 1980 Tipler's self-copying machines; 1985 Jones collects the recollections; 2018 the Drake equation is redone with ranges.
y1: c. 1950
e1: Fermi asks over lunch
y2: 1961
e2: The Drake equation
y3: 1975
e3: Hart: not here, so not real
y4: 1977
e4: The name appears in print
y5: 1980
e5: Tipler: self-copying probes
y6: 1985
e6: Jones prints three memories
y7: 2018
e7: Drake redone with ranges
:::

Gray thinks Fermi doubted interstellar travel, not the existence of extraterrestrials, and that the name honours the wrong person. That is Gray's reading. What is certain is narrower: "so there are no aliens" is not a conclusion Fermi left behind. The same question can be asked about visitors from the future; see [[is-time-travel-possible#ch5|Is Time Travel Possible?, chapter 5]]. {.take}

## What does the Drake equation work out? {#ch2}

::: strings
toc: The Drake equation: seven numbers
:::

The Drake equation breaks one question nobody can answer into seven smaller ones. Its use is to show which of them we know least about. {.law}

How many people in your city are repairing a piano right now? Break it up: how many take up the trade each year, what share stay, and how many years each one works. Multiply. If you do not know one of the numbers, you can see at once which one.

In November 1961 Frank Drake was to run a small meeting at Green Bank, West Virginia, about looking for signals from other civilizations. He turned the agenda into seven items and multiplied them:

**N = R<sub>★</sub> × f<sub>p</sub> × n<sub>e</sub> × f<sub>l</sub> × f<sub>i</sub> × f<sub>c</sub> × L** {#p.f1}

N is the number of civilizations in the Milky Way that we could detect at this moment. On the right, in order: how many suitable stars are born each year; what share have planets; how many planets per system could support life; on what share of those life really starts; on what share of living planets intelligence evolves; what share of those build technology that can be detected; and how many years such technology lasts on average.

Try it on a calculator: 3 × 1 × 0.2 × 0.1 × 0.01 × 0.1 × 10,000 = {=ch2.eg}. The first three numbers have something behind them. I made up the last four.

::: lab ch2-model
model.title: Multiply your own numbers
model.how: Start with "1961-style optimism". Then drag only "life" to the left and watch the total fall. Green is measured, yellow is estimated, red is what nobody knows.
ctl.r: Stars born each year
ctl.p: Share with planets
ctl.e: Planets fit for life per system
ctl.l: Life really starts
ctl.i: Intelligence evolves
ctl.c: Detectable technology is built
ctl.y: How long that technology lasts
btn.a: 1961-style optimism
btn.b: Back to the first numbers
cv.aria: Seven horizontal bars from top to bottom, each showing how the running total changes when one more factor is multiplied in; the scale is logarithmic
cv.r: Stars
cv.p: Planets
cv.e: Fit
cv.l: Life
cv.i: Minds
cv.c: Technology
cv.y: Lifetime
cv.x: Running total
read.n: N, from these guesses
read.z: If N were exactly this, the chance of nobody at all
say.none: Fewer than one on average. <em>With these numbers it would be no surprise if there were nobody else, and there is no paradox to explain.</em>
say.few: On average {n}, scattered among more than a hundred billion stars. <em>Even if they are there, they may never meet.</em>
say.many: On average {n}. <em>With these numbers, "where is everybody?" becomes a real question.</em>
:::

Drake's own later suggestion was an N of about 10,000: one new civilization a year, each lasting ten thousand years. The SETI Institute's page says that of the seven only the birth rate of stars was known in 1961, that the rest were guesses, and that estimates since then have run from one to several million. So do not ask what the Drake equation gives. Ask which guesses went in.

The radio astronomer Jill Tarter, quoted in the paper that fills Chapter 4, called it "a wonderful way to organize our ignorance". That is exact. The equation multiplies. It cannot tell you whether the numbers were right.

It also assumes that the factors do not influence one another and that civilizations stay at home. If one of them can settle many systems, this product is too low. That is the subject of Chapter 5. {.take}

## Which of the seven numbers have been measured? {#ch3}

::: strings
toc: What is measured, what is guessed
:::

Astronomers have measured the first two. The third is still an extrapolation. The last four have never been measured at all. {.law}

In 1961 nobody knew of a single planet outside the Solar System. On 24 December 2026 NASA's Exoplanet Archive listed [[how-the-solar-system-formed#ch10|{=ch3.count} of them]]. This is how the left end of the equation has been filling in.

**Stars, measured** <span class="tag ob">Measured</span> A 2015 estimate says the Milky Way turns 1.65 Suns' worth of gas into stars each year, give or take 0.19. A different method in 2022 gave 2.0, give or take 0.7. The equation wants a count, not a mass. If a newborn star averages half the Sun's mass (my round number, not the papers'), that makes three or four stars a year. [[how-stars-live-and-die#ch3|The heaviest stars burn out within millions of years]], so the number of suitable ones is somewhat smaller.

**Planets, measured** <span class="tag ob">Measured</span> A 2012 survey that used gravity as a lens concluded that stars with planets are the rule, not the exception. This factor is close to 1. [[how-the-solar-system-formed#ch4|The way planets grow from dust]] suggests that no miracle is needed.

**Planets fit for life, estimated** <span class="tag mo">Estimated</span> Here it gets blurry. Several teams used data from the same telescope, Kepler, and even for Sun-like stars alone their answers differ several times over:

::: diagram dg-eta keys=dg.eta
cap: Fig. 2  How many planets of about the Earth's size and at a suitable temperature there are per star. Yellow is for Sun-like stars. Red is for red dwarfs, a different kind of star, so do not mix it with the three above. Bars are the error ranges given in the papers, dots the central values, and the arrow means "no more than". The sizes counted differ too (in Earth radii): Bryson 0.5 to 1.5, with two dots for two extreme ways of extrapolating; Kunimoto 0.75 to 1.5, and only G-type stars like the Sun; Bergsten 0.7 to 1.5; Dressing 1 to 1.5. The limits of "suitable temperature" are not quite the same either, so read this for the general picture and do not subtract one bar from another.
aria: Four horizontal bars. Bryson and others 2020, Sun-like stars, central values 0.37 to 0.60, range 0.16 to 1.5; Kunimoto and Matthews 2020, Sun-like stars, no more than 0.18; Bergsten and others 2022, Sun-like stars, central value 0.09, range 0.07 to 0.13; Dressing and Charbonneau 2015, red dwarfs, central value 0.16, range 0.09 to 0.33.
a: Bryson+ 2020 (Sun-like)
b: Kunimoto, Matthews 2020 (Sun-like)
c: Bergsten+ 2022 (Sun-like)
d: Dressing, Charbonneau 2015 (red)
x: Planets per star
:::

Why such a spread? Around a Sun-like star, a planet like that crosses in front only about once a year and dims the star by a tiny amount, so Kepler saw almost none of them directly. Every team has to extrapolate from planets that are bigger or closer in, and different ways of doing so give different results. Red dwarfs are small and dim. A planet at a suitable temperature goes round one in a few weeks, which makes it easier to find. And "suitable temperature" means only that liquid water could exist on the surface. It does not say there is water, let alone air. (I read the parts of the Bergsten and Kunimoto papers that give these numbers. For the other papers in this chapter, I read the <span class="ab">abstract only</span>.)

**Life, intelligence, technology, lifetime: unknown** <span class="tag di">Unknown</span> For each of these four we have one example, ourselves. [[how-evolution-works#ch7|Complex organs can evolve by small steps]], which shows that intelligence is possible, not that it is common. The lifetime is worse still: our own technology has not finished yet.

::: diagram dg-factors keys=dg.factors
cap: Fig. 3  How much room is left in each number. Every division across is a factor of a thousand. The ranges come from Table 1 of the 2018 paper by Sandberg and others. In their model the bar for life runs on to the left for dozens more divisions, far off the page.
aria: Seven horizontal bars. Stars a factor of a hundred, planets ten, suitable planets ten, all short; life runs off the page; intelligence a factor of a thousand; technology a hundred; lifetime from a hundred years to ten billion, a factor of a hundred million.
r: Stars
p: Planets
e: Fit planets
l: Life
i: Minds
c: Technology
y: Lifetime
off: ← off the page
x: One step left: a thousand times fewer
:::

The paper gives stars a factor of a hundred, much wider than the measurements above, to allow for different readings of "suitable". Shrink that bar and the final answer hardly moves. The longest bar decides.

The part of this chapter that will go out of date is the third number. More planets will sharpen the first three and will not touch the last four. {.take}

## What changes when you count what you don't know? {#ch4}

::: strings
toc: Counting what we don't know
:::

Multiply several uncertain numbers and you get a wide spread of possibilities, not a number. Take the average as the answer and an empty sky looks far stranger than it is. {.law}

A friend has moved and says the new place is "between one and a thousand kilometres away". If you settle on "five hundred, then", you will wonder how they manage to come round for dinner every night. The friend did nothing odd. You replaced "I don't know" with a number.

In 2018 Anders Sandberg, Eric Drexler and Toby Ord gave a cleaner example. Take nine factors, each somewhere between 0 and 0.2 with every value equally likely, and multiply them by a hundred billion stars:

- **Use the middle value, 0.1, for each** and you get 100 civilizations. The chance of there being none is then a decimal with more than forty zeros after the point. {#s1}
- **Draw each one at random from its range**, many times over, and about one draw in five comes out empty. {#s2}

The factors are the same. The only difference is whether the uncertainty was kept to the end. Drawing again and again like this is called [[monte-carlo#step3|the Monte Carlo method]]. Now try it with ranges of your own.

::: lab ch4-model
model.title: Give every guess a range
model.how: Begin with the lowest value for "life starts". Drag it slowly left, from one in a hundred down to 10 to the minus 30. Compare the average with the median: one falls about fifteenfold, the other by fourteen powers of ten. Red is the part where N is below 1. Stars, planets, fit planets and technology stay fixed at the ranges in the paper's Table 1.
ctl.kind: Whose range for "life starts"
kind.own: Mine
kind.paper: The paper's
ctl.l0: Life starts: lowest
ctl.l1: Life starts: highest
ctl.i0: Intelligence evolves: lowest
ctl.i1: Intelligence evolves: highest
ctl.y0: Technology lasts: shortest
ctl.y1: Technology lasts: longest
cv.aria: A histogram with the number of civilizations N across, on a logarithmic scale, and how likely each value is upwards; the part with N below 1 is red and the rest is blue
cv.x: N (civilizations in the Milky Way)
cv.one: 1
cv.lo: below 1
cv.hi: 1 or more
read.p: Chance that N is below 1
read.m: Average of N
read.d: Median of N (half above, half below)
read.z: Chance of nobody else if you trust the average
say.empty: The chance that N is below 1 is {p}%. <em>With these ranges an empty galaxy is the likeliest outcome, and needs no explaining.</em>
say.half: The chance that N is below 1 is {p}%. <em>With these ranges neither answer would be a surprise, and a quiet sky cannot tell them apart.</em>
say.some: The chance that N is below 1 is {p}%. <em>An empty galaxy is not the likeliest outcome, but it is far from a contradiction.</em>
say.full: The chance that N is below 1 is only {p}%. <em>You are fairly hopeful about every factor, and here "where is everybody?" really does grate.</em>
:::

Now switch to the paper's own setting. There the uncertainty about life starting covers dozens of powers of ten, because nobody knows how hard it is to get the first molecule that copies itself. The authors found an average of 27 million civilizations but a median of only 0.32, and a 52% chance that N is below 1. This page, using the same table, gets an average of {=ch4.mean}, a median of {=ch4.med} and {=ch4.p}%. The average is that large only because a few wildly hopeful combinations hold it up. From the same spread, the average suggests a busy galaxy and the median an empty one. Neither is "the answer".

The authors are clear that this describes the state of our knowledge and is not a new measurement. Nor did they prove that we are alone.

**The objections deserve a look too.** First, how much weight each carries. The paper by Sandberg and colleagues has circulated as a preprint, and I found no published version. Of the two objections below, one is a blog post and the other is also a preprint. In 2020 James Fodor went through the paper on his blog. A width of fifty powers of ten has no decent basis, he argued, and with a narrower range the conclusion changes. Let life run from one in ten million up to 1 and leave the rest alone: the chance that N is below 1 in the Milky Way is still one half (this page gets {=ch4.f7}%), but the chance that we are alone in the whole observable universe drops from 38% to less than one in ten thousand. With the full set of ranges he prefers, the chance that N is below 1 in the Milky Way is about 6%. He is right about one thing: the width given to "life" does most of the work. No data can settle how wide it should be. {#p.obj}

In March 2026 Max Baak and Hella Snoek objected from another side: the paper leaves out the fact that we exist. By their reckoning, putting it in lowers the chance that we are alone in the observable universe from 26% to 2.4%, and in the Milky Way from 48% to 32%. Whether that is a fair move is itself disputed, and Chapter 8 comes back to it. (When these two critics reran the paper's model they both started from about 26%, below the paper's own 38%. This page's own rerun agrees with the paper.) {#p.obj2}

"N below 1" is the paper's definition. It means fewer than one on average, which is not quite the same as none. Every range here treats one zero more and one zero fewer as equally likely, and the factors do not influence one another. Draw them differently and the numbers move. There is more on [[bayes-updating#step4|how a starting belief shapes the conclusion]] elsewhere on this site. {.take}

## How long would it take to cross the galaxy slowly? {#ch5}

::: strings
toc: How long to cross the galaxy?
:::

The galaxy is big, but it is older than it is big. Anyone moving from star to star needs far less time than the Earth has existed. {.law}

In a village, each generation moves ten kilometres farther out. Nobody ever makes a long journey, yet a few thousand years later the descendants are on the far side of the continent. How fast they spread often depends on how long they stay at each stop.

This is what the argument of Hart and Tipler rests on. The disc of the galaxy is about 100,000 light-years across. The average speed of a hop is the distance divided by (travel time + waiting time). Take hops of 10 light-years at 1% of light speed: 1,000 years on the way and 1,000 years of waiting make 0.5% of light speed on average, and the whole crossing takes {=ch5.def} million years.

::: lab ch5-model
model.title: Walk a frontier across the galaxy
model.how: It starts on the left; yellow has been reached. Lengthen the waits, then slow the ships right down, then tick "stars move too".
ctl.v: Speed of the ships
ctl.d: Length of each hop
ctl.w: Wait at each stop
ctl.t: Time since the start
ctl.m: Stars move too, and carry people along
cv.aria: The disc of the galaxy from above, with a curved frontier moving right from the left edge; stars already reached are yellow and the rest are grey
read.e: Average speed of the frontier
read.x: Time to cross 100,000 ly
read.k: Crossings in the Earth's lifetime
read.s: Reached so far
say.quick: Crossing takes a small part of the Earth's age. <em>If anyone set out long ago and never stopped, they should have been here by now. That is Hart's argument.</em>
say.slow: Crossing takes a time comparable with the Earth's age. <em>There is still time enough, but nobody can say they are overdue.</em>
say.never: Longer than the Earth has existed. <em>At this pace it is no surprise that nobody has arrived.</em>
say.carry: The ships are so slow that the stars themselves now lead. <em>According to the paper, this way takes about 300 million years at most, however slow the ships.</em>
:::

Slow the ships to a ten-thousandth of light speed, not quite twice as fast as Voyager 1, and ships alone need {=ch5.slow} billion years. But stars move too, and neighbours change. In 2019 Jonathan Carroll-Nellenback and colleagues put that into the sum. The fastest stars go at about 100 km a second, and simply being carried by them is enough for the frontier to cross in 300 million years. Filling in the gaps left behind takes slow ships something like a billion.

So "too far" is not an answer by itself. Yet the same paper does not accept Hart's conclusion either:

- If settlements have a lifetime and die out, the galaxy can settle into a state where some of it is lived in and some is empty, with large regions left alone for a long time. {#c1}
- If somebody had lived on the Earth for ten thousand years four billion years ago, the rocks would almost certainly show nothing. "They never came" really means "we have seen no sign that they came". {#c2}

Published estimates run from under a million years to more than the age of the galaxy. Most of the difference lies in the waiting: why would they go, and having gone, why would they not stop? Those are questions about motives, and physics cannot answer them. Hart compared them with humans spreading over the Earth. But that is one stretch in the history of one species on one planet, and many of the places people reached already had people living in them. It is not a law, and it cannot tell us what others would do.

This model has a smooth, steady frontier and a flat, even galaxy, and nobody dies out or has second thoughts. It can show that there was time enough. It cannot show that anyone would come. {.take}

## How much have we actually listened to? {#ch6}

::: strings
toc: How much have we heard?
:::

Before asking why it is quiet, ask how much we have listened to. By one count from 2018, we have searched the equivalent of one hot tub out of all the Earth's oceans. {.law}

Dip a glass into the sea. There is no fish in it. Would you say there are no fish in the sea?

A radio signal has to be matched in many ways at once: direction, distance, frequency, width, strength, when it is on, how it repeats. In 2018 Jason Wright and colleagues multiplied eight such dimensions together and found that all searches so far had covered 6 × 10⁻¹⁸ of the space. Scaled to the Earth's oceans, that is about 8,000 litres. It would fill a cube {=ch6.cube} metres on a side. Pile the oceans into a cube and its side would be about {=ch6.sea} km. The fraction depends on where you draw the boundaries, as the authors say, and other choices give other numbers. All of them are tiny.

It also matters how loud they are. Turn the question round. If somebody out there had the equipment we had in 2024, from how far away could they detect the Earth?

::: diagram dg-reach keys=dg.reach
cap: Fig. 4  How far off the Earth could be noticed with our own 2024 technology. Numbers from Table 2 of Sheikh and others, 2025; each division across is a factor of a thousand. Only planetary radar, beamed at the sky, carries across much of the galaxy, and it is on now and then and points one way.
aria: Seven horizontal bars from short to long. Artificial objects on another world's surface, less than a billionth of a light-year; city lights 0.036 light-years; a Voyager-type signal about 1; mobile phone networks 4; nitrogen dioxide in the air 5.7; the Deep Space Network 65; planetary radar 12,000 light-years.
a: Objects on another world
b: City lights, 0.036 ly
c: Voyager-type signal, 0.97
d: Mobile networks, 4.0
e: NO₂ in the air, 5.7
f: Deep Space Network, 65
g: Planetary radar, 12,000 ly
x: Light-years
:::

[[what-travels-through-empty-space#ch9|A signal thins out with distance, and both antennas have to point the right way]]. What leaks out of our daily lives is far weaker. By the figures above, mobile networks fade out at 4 light-years, in a galaxy 100,000 light-years wide.

Last comes timing. The galaxy is some ten billion years old. If a civilization's signals last ten thousand years, two civilizations will most likely miss each other, like two fireflies that each glow for a second with a whole night in between.

::: lab ch6-model
model.title: Time, distance and whether anyone looked
model.how: First see how many are "passing us now", then drag the last slider, how much we have checked. Signals from yellow dots reach us; blue ones are sending but too far away; grey ones stopped long ago. The picture is one random scatter for these numbers, with at most 400 dots of each kind.
ctl.m: Civilizations in ten billion years
ctl.l: How long each one sends
ctl.d: How far a signal can be heard
ctl.p: Share of passing signals we have checked
cv.aria: The disc of the galaxy from above, with us a little more than halfway out from the centre, a circle for the distance from which signals reach us, and dots for all the civilizations there have been
cv.us: Us
read.n: Sending right now
read.u: Passing us right now
read.s: Chance that at least one is passing
read.q: Chance of having heard nothing so far
say.loud: With these numbers, the chance of having heard nothing so far is under 5%. <em>Now the silence does count as evidence: either luck was very odd, or at least one slider is wrong.</em>
say.some: With these numbers, silence is a little surprising, but nothing strange.
say.missed: Signals are probably passing over our heads right now, and we have probably not noticed. <em>The silence shows how little we have checked.</em>
say.apart: Most likely no signal reaches us. <em>The galaxy may have had many civilizations and they can still miss one another.</em>
:::

The sum behind this is [[poisson-process#step2|the Poisson distribution for counting random events]]: if μ signals pass on average, the chance of none is e to the power of minus μ.

What have the searches found? In 2020 the Breakthrough Listen project published a search of 1,327 nearby stars with no candidate signal. In 2023 machine learning picked eight interesting signals out of data on 820 stars. The authors looked again at the five stars involved, saw nothing like them, and drew no conclusion. "BLC1", picked up in 2019 from the direction of Proxima Centauri, was traced in 2021 to interference on the ground. The project's ten-year review of October 2026 is mostly about equipment, and its abstract announces no confirmed signal.

Others look for waste heat instead of signals. A civilization that used all the starlight of a galaxy would glow in the infrared. In 2015 a survey of about 100,000 galaxies found none that turns more than 85% of its starlight into waste heat. Fifty have enough infrared to allow for half, though ordinary dust can do that too. In 2024 a search through five million stars came up with seven candidates that might be partly enclosed. According to a preprint of December 2026, six of them have turned out to be spoiled by galaxies in the background, and one is left unexplained. (For these two paragraphs, apart from the 2023 paper, I read the <span class="ab">abstract only</span>.)

The model scatters civilizations evenly and assumes they appear at the same rate throughout ten billion years. Real stars crowd in some places and thin out in others, and later ages may be kinder to life. {.take}

## Is the great filter behind us or ahead of us? {#ch7}

::: strings
toc: The great filter: behind or ahead?
:::

Somewhere between lifeless rock and crossing the stars there must be a very hard step. If it is behind us, we were lucky. If it is ahead, we should worry. This is an argument, not a discovery. {.law}

A hundred people sign up for a marathon and nobody is at the finish. Either it is hard to get through the starting gate, or there is a big hole along the way. You are at kilometre ten and nobody else is in sight. Is the hole behind you or in front?

From 1996 on, the economist Robin Hanson worked this idea out under the name "the great filter". He listed nine steps. Since we see nobody who has finished, he argued, at least one of them must be very improbable:

::: diagram dg-filter keys=dg.filter
cap: Fig. 5  Hanson's nine steps. The seven green ones have been climbed on the Earth, but "climbed once" does not mean easy. The eighth is where we stand. Nobody has been seen to take the ninth.
aria: Nine stairs from bottom to top: the right star system, a molecule that copies itself, simple single cells, complex single cells, sexual reproduction, many-celled life, tool-using brains, us today, spreading to the stars. Beside the first seven it says that if the filter is here the hard part is over; beside the last, that if it is here the hard part is still to come.
s1: The right star system
s2: Self-copying molecules
s3: Simple single cells
s4: Complex single cells
s5: Sexual reproduction
s6: Many-celled life
s7: Tool-using brains
s8: Us today
s9: Spreading to the stars
back: If it is here,
back2: the worst is over
front: If it is here,
front2: it lies ahead
:::

One consequence runs against intuition. Finding life on Mars that began on its own would be bad news. It would mean the early steps are easy, so the hard one is more likely to lie ahead. In 2008 Nick Bostrom wrote that he hoped the Mars probes would find nothing.

Every link in this chain has its critics:

- **The premise.** It needs expansion that never stops once begun, and that we would be sure to see. The last two chapters showed that neither has been established. {#g1}
- **The weight.** Sandberg and colleagues argue that a quiet sky mainly lowers the estimate for "life starts", because that factor is the least certain. It says next to nothing about whether we will die out. They add that this could change if the uncertainty about the early steps shrank to less than seven powers of ten. {#g2}
- **Whether there are hard steps.** The idea of several independent hard steps comes from a 1983 model by Brandon Carter. In 2025 Daniel Mills and colleagues offered another picture: intelligence may have taken four billion years because it had to wait for conditions on the Earth to become right, with no step especially hard. <span class="ab">abstract only</span> {#g3}

Biologists have not settled [[how-evolution-works#ch10|how complex cells arose]]. So not one of the nine steps has an agreed number for how hard it is.

The great filter is a way of laying out a question. It does not predict that humanity will die out, and it has not measured the odds of any step. When somebody uses it to announce that we are finished, they have gone past what it can say. {.take}

## What can you learn from one example? {#ch8}

::: strings
toc: What can one example tell us?
:::

We were bound to find ourselves on a planet with life. So "the Earth has life" says very little about whether life is common. "The Earth had life early" says something, but not much. {.law}

Ask only lottery winners, and every one of them will say "I won". You cannot learn from them how hard winning is. You can ask something else: how many tickets did you buy first?

We are in the same position. However rare life may be, anyone able to ask the question is standing on a planet that has it. This is an **observation selection effect**, a relative of [[numbers-lie#c3|seeing only the planes that came back]].

What about how early it was? The Earth formed about 4.6 billion years ago. The least disputed fossils are about 3.465 billion years old. A genetic study in 2024 inferred that the common ancestor of everything alive today lived about 4.2 billion years ago, with a range from 4.09 to 4.33 <span class="ab">abstract only</span>. [[bayes-updating#step2|How much weight that evidence carries]] can be worked out like this:

- **If life is easy**, it appears almost as soon as it can. Early is what you would expect. {#b1}
- **If life is hard**, most planets never have it. But on those where somebody can ask, life must have started before a deadline, and any moment before the deadline is about as likely as any other. Suppose it appeared {=ch8.a} million years after the planet became habitable, and could have appeared as late as {=ch8.b} billion years and still left time for someone to evolve and ask. Then the chance of its being this early by luck is 1 in {=ch8.r}. {#b2}

Compare the two, and the early start multiplies the odds of "easy" by only {=ch8.r}.

::: lab ch8-model
model.title: Weigh a single example
model.how: First drag only your starting belief, and see whether an early start could persuade a doubter. Then try the second and third readings and compare their results.
ctl.a: Life appeared this long after conditions allowed
ctl.b: Latest start that still leaves time for someone to ask
ctl.p: Your belief beforehand that life is easy
ctl.m: What counts as evidence
m.cond: Only that it was early
m.exist: Also that we exist
m.second: Early, plus a second start elsewhere
cv.aria: Two rows of dots show when life appeared. In the easy row they crowd to the left; in the hard row they are spread evenly. A vertical line marks the Earth. Two bars below show belief that life is easy, before and after the evidence
cv.easy: Easy: all at the very start
cv.hard: Hard, but someone asks: any time
cv.now: Earth
cv.t: After conditions allowed (billion years)
cv.before: Before
cv.after: After
read.l: Weight of the evidence
read.b: Belief in "easy" before
read.q: Belief in "easy" after
say.weak: The evidence weighs almost nothing: {a}% becomes {b}%. <em>Whatever you thought before, you still think.</em>
say.mid: {a}% becomes {b}%. <em>That is some weight, but not enough to win over a firm doubter.</em>
say.strong: {a}% becomes {b}%. That is a lot of weight, <em>and all of it hangs on the date of the first life. Move the date later and it shrinks.</em>
say.exist: {a}% becomes {b}%. This step is disputed. Carter: we would find ourselves existing however hard life was, so it does not count. Whitmire: judge from before life began, and it does. <em>The jump is this big because the page sets "hard" at one in a million.</em>
say.second: {a}% becomes {b}%. <em>One separate start somewhere else is worth more than any number of fossils on the Earth.</em>
:::

The starting numbers come from the "optimistic" case in a 2012 paper by David Spiegel and Edwin Turner, which gives exactly {=ch8.r}. Their other cases run from {=ch8.r3} to {=ch8.r2}; the {=ch8.r2} assumes that life appeared within ten million years, for which, they stress, there is no direct evidence. Their conclusion is that the answer mostly reflects what you believed at the start, and that a very low chance still fits. Someone who gave it 1% beforehand ends up at only {=ch8.post}%.

In 2020 David Kipping compared the two in a way that does not depend on the starting belief, and found odds of at least 2.8 to 1 in favour of "quick". In 2025, using the common ancestor at 4.2 billion years, he got 13 to 1. He adds that this means quick in conditions like those of the early Earth, and how common such conditions are remains unknown. The dates move as well: layered structures in Greenland, reported in 2016 as life from 3.7 billion years ago, were reinterpreted by another team in 2018 as deformed rock. (Apart from Spiegel's paper and Kipping's of 2020, I read the papers in this paragraph as <span class="ab">abstract only</span>.)

**What if there is more than one hard step?** Carter had a second argument in 1983. How long intelligence takes to evolve and how long the Sun shines have nothing to do with each other, so there is no reason for them to be nearly equal. Yet we turned up late in the Earth's habitable life. He inferred that intelligence normally needs far longer than the Sun lasts, and that we are among the few who made it. The model can be worked out. Say a planet stays habitable for {=ch8.t} billion years (my round number), and hard steps have to be taken one after another, each so hard that it usually never happens. On the worlds that make it, a single hard step is taken on average after {=ch8.t1} billion years; with four, the last comes on average after {=ch8.t4} billion. The Earth took about 4.5 billion. That fits "a few hard steps", but it also fits the picture in the last chapter, where Mills and colleagues have life waiting for the right conditions. More hard steps also make an early start worth less, because the later steps need time too and squeeze the first one towards the beginning. If life is only the first of four hard steps, and all four must be taken within the {=ch8.t} billion years, its chance of turning up by luck in the first {=ch8.a} million is about 1 in {=ch8.r4}, so the weight drops from {=ch8.r} to about {=ch8.r4}. {#p.hard}

**Whether "the Earth has life" is evidence at all is also disputed.** Carter says no. Whether life is easy or hard, what we see is a planet with life. The probability is 1 either way, so nothing changes. Most people reason like this. In 2023 Daniel Whitmire objected that anything already known has probability 1 in hindsight. If a coin has landed heads three times, the fact that it has already happened does not stop you from suspecting the coin. You should go back to before the event. From there, a living Earth was more likely if life is easy, so our existence favours "easy". He also relies on a premise: how long life takes to start and how long a planet stays habitable are unrelated, so one should be much shorter than the other. In a 2025 preprint he puts the weight at more than ten, which takes someone who is evenly split to over 90%. Baak and Snoek's 2026 sum builds on him, and they say themselves that whether the premise applies here is still under discussion. Someone answering for Carter could say that when the coin lands tails, the person who tossed it is still there; when life does not start, nobody is there to write it down. (I did not open Carter's paper and rely on Whitmire's account. The last reply is mine, in the spirit of Carter's argument.) {#p.whit}

The model gives each "hard" planet a one-in-a-million chance of life and makes life certain on "easy" ones. Both settings are mine. The third reading needs the second start to be independent. Mars and the Earth have thrown rocks at each other, so life found on Mars would first have to be shown not to be a relative. {.take}

## What do the dark forest, the zoo and other Fermi paradox solutions cost? {#ch9}

::: strings
toc: The dark forest, the zoo and others
:::

Every answer explains the silence. To choose between them, ask what else each one predicts, and how many strangers it needs to behave alike. {.law}

Your child does not pick up the phone. The battery may be flat, or they may be in class, or angry with you. Each one explains "no answer". What you need is a trace that only one of them would leave.

::: diagram dg-where keys=dg.where
cap: Fig. 6  Each answer breaks the chain at a different link. Several can be true together; you need not pick one. "We are early" is about time and is not drawn.
aria: Five links from top to bottom: life begins, intelligence and technology appear, technology lasts, it travels or sends signals, and we notice. Beside them the matching answers: life is too hard, intelligence is too hard, it does not last, it stays home or keeps quiet, we have hardly looked.
a: Life begins
a2: life is too hard
b: Minds, technology
b2: minds are too hard
c: Technology lasts
c2: it dies young
d: It travels or sends
d2: stays home; is silent
e: We notice
e2: we have hardly looked
:::

{.qs}
- **Life or intelligence is too hard.** *What would support it:* many suitable planets checked, and no sign of life. *What would count against it:* one separate start on Mars, Europa or anywhere else. *The cost:* you accept a very small number that no theory can yet derive. {#a1}
- **Technology dies young.** *For:* ruins found, and nobody still sending. *Against:* one old civilization still at work. *The cost:* it must hold for almost everyone, and a single exception breaks it. {#a2}
- **They cannot travel far, or do not want to.** *For:* proof that the engineering cannot be done. *Against:* we do it ourselves, or find somebody's probe in the Solar System. *The cost:* it explains why nobody has come, not why there are no signals. {#a3}
- **We are early.** The others have not appeared yet, or have only just set out and word has not reached us. *For:* finding that planets fit for life were scarce when the universe was younger. *Against:* a civilization far older than ours. *The cost:* you have to say why we come near the front. By a figure Crawford cites, rocky planets in the galaxy are about 7 billion years old on average, more than two billion years older than the Earth. In 1975 Hart thought that too much of a coincidence. In 2021 Hanson and colleagues argued that we are indeed early: any later, and expanding civilizations would already have taken the room <span class="ab">abstract only</span>. {#a7}
- **The zoo.** John Ball proposed in 1973 that they know about us and leave us alone on purpose. *For:* they slip up. *Against:* hard to imagine, since the better they hide the more it looks like nobody is there. That is its weakest point. *The cost:* many civilizations must keep the same rule with no exceptions, ever. In 2026 Ian Crawford argued that only two explanations are left: somebody is hiding on purpose, or civilizations have always been very rare. He added that if there were many, there is no reason why all of them should obey the same rule, so he suspects that some step towards life or intelligence is very hard. (I did not open Ball's paper; Crawford describes it.) {#a4}
- **The dark forest.** This comes from a novel by Liu Cixin. Nobody can tell whether a stranger means harm, so everyone hides, and speaking up is dangerous. It is an idea in a story, not a research result, though a 2015 article in the Journal of the British Interplanetary Society discussed it as a possibility <span class="ab">abstract only</span>. *For:* somebody speaks up and comes to harm. *Against:* a civilization that signals openly. *The cost:* everybody must be afraid, and everybody must be able to hide. But the Earth's air has carried signs of life for billions of years, visible to a good enough telescope far away, so it is late to start hiding. That last point is my own reasoning. {#a5}
- **We have hardly looked.** *For:* deeper searches find something. *Against:* a good part of the ocean in Chapter 6 is searched and still empty. *The cost:* almost none, which makes it an easy excuse. Say in advance how much searching would change your mind. {#a6}

Some people add that we live in a simulation, and that is why the outside is empty. Bostrom's "simulation argument" of 2003 says only that at least one of three things is true: almost no civilization gets that far; those that do have no interest in running simulations; or we are almost certainly in one. In 2003 he thought it sensible to split one's belief about evenly among the three. It is a philosophical argument. No observation supports it, and the tests proposed so far reach only particular ways of building a simulation. For what the argument really says, see [[are-we-living-in-a-simulation#ch1|Are We Living in a Simulation?, chapter 1]].

[[how-science-decides#ch4|A claim that says what would prove it wrong is worth more]]. By that measure, "we have hardly looked" and "life is too hard" can be checked step by step, and the zoo is the hardest to check. Hard to check does not mean wrong. It means we have no way to know.

I have not ranked them, and the list is not complete. The "for" and "against" are my own arrangement of the arguments in the literature, not any paper's verdict, and none of these answers is accepted by most experts. {.take}

## How far has the search got by the end of 2026? {#ch10}

::: strings
toc: The search at the end of 2026
:::

By the end of 2026 no claim to have found life beyond the Earth had been accepted. A few leads are worth following, and each has an explanation that needs no life. {.law}

There is a burnt smell in the kitchen. It may be your rice. It may be the neighbour's toast. The smell is real; where it comes from is another question. So it is with looking for a **biosignature**: something that life makes and that is hard to make any other way.

The best-known example is K2-18 b, a planet around another star, larger than the Earth and smaller than Neptune.

::: diagram dg-k2 keys=dg.k2
cap: Fig. 7  Is there dimethyl sulfide (DMS) on K2-18 b? On the Earth it is made mainly by life in the sea. Red marks reports of a hint, blue marks disagreement or another explanation, and green marks the detection of methane and carbon dioxide. The larger the σ, the stronger the evidence.
aria: A timeline. September 2023, methane at five sigma and carbon dioxide at three, with only a very faint hint of DMS; January 2025, another group reanalyses the data, confirms methane and finds no reliable evidence for DMS; April 2025, the original team, using another instrument, reports DMS or DMDS at three sigma; the same month, two papers say a flat line or other molecules also fit; May 2025, combined data are judged insufficient; July 2025, four new observations, no strong evidence; March 2026, a model explains the data without DMS; September 2026, the original team still sees hints of complex molecules and cannot identify them.
y1: 2023.09
e1: Methane 5σ, CO₂ 3σ
y2: 2025.01
e2: Reanalysis: no DMS
y3: 2025.04
e3: First team: DMS/DMDS, 3σ
y4: 2025.04
e4: Two papers: need not be DMS
y5: 2025.05
e5: All data: not enough
y6: 2025.07
e6: Four more looks: not strong
y7: 2026.03
e7: Works without DMS
y8: 2026.09
e8: First team: weak, unidentified
:::

In the 2023 paper the hint of DMS was weak, anywhere from below 1σ to 2.4σ depending on how the detectors were lined up with each other. In January 2025 another group reanalysed the same data and confirmed only the methane: they found no reliable evidence for carbon dioxide or DMS. In April 2025 the same team looked with a different instrument and reported DMS or a close relative, dimethyl disulfide (DMDS), at 3σ. They could not tell which of the two it was, and said that more observations were needed. This 3σ does not mean "only three chances in a thousand of being wrong". It compares two models, and says how much better the one with these molecules does than the one without: odds of roughly 20 to 1 up to 70 to 1. The critical papers say that too few molecules had been compared: with a different set, or another way of processing the data, the advantage goes away. In May 2025 the original team answered with a comparison of 661 molecules. They found that only DMS did well in every data set, though in the near infrared that depends on how the detectors are lined up with each other.

The authors of the July 2025 paper include the leader of the original team. After four more observations they say that methane and carbon dioxide both hold up, and that there is no strong evidence for DMS, only weak hints in some of the analyses. By their chemical models, DMS may also form without life in a thick hydrogen atmosphere rich in heavier elements.

What does the original team say now? In September 2026 they applied one method to ten planets. They report hints of complex molecules only on K2-18 b and two other temperate planets, and think instrument noise is unlikely. But several molecules would fit on each planet, and they cannot say which it is. They write that the evidence is still low and that more observations are needed.

Elsewhere:

- **TRAPPIST-1 e.** A rocky planet close to the Earth in size and temperature. The first Webb results, in September 2025, said that spots on the star interfere too much. They rule out an atmosphere made mostly of hydrogen, but cannot tell whether the planet has any other kind. In December 2025 a plan was published that uses a neighbouring planet to correct for the star. The first three observations were done, and flares were still getting in the way. {#n1}
- **Mars.** In September 2025 the Perseverance team reported in Nature a mudstone in which organic carbon and two iron minerals occur together, much as microbes leave them on the Earth, though they can also form without life. The paper concludes that the core has to be studied with more sensitive instruments back home. But the budget that the US Congress agreed in January 2026 closed the Mars Sample Return programme office. A smaller sum went to studying future Mars missions, with sample return as only one possible goal. {#n2}
- **Traces of technology.** As above: no confirmed radio signal, and one possibly enclosed star left to explain. {#n3}

(Of the K2-18 b papers, I read the relevant parts of three: the original team's of April 2025, and those of July 2025 and September 2026. For the other papers in this chapter, I read the <span class="ab">abstract only</span>. The news about sample return is from the Planetary Society.)

A preprint of December 2026 looked back at eleven claims to have found life or alien technology, made between 1906 and 2024, from the canals of Mars to K2-18 b. None had ruled out a source without life, and none had gained independent support. Three had been refuted, five could still be tested, and three could not be tested at present. The author's advice: before announcing anything, say what observation would make you take it back.

**Firm:** planets are plentiful; our searches are shallow; there is no accepted signal. **Disputed:** whether the hint on K2-18 b is real, and if so which molecule it is; how early the first fossils are; how wide the ranges in the Drake equation should be. **Unknown:** how hard it is for life to start from nothing; how long technology lasts. {#p.sort}

This chapter was written in December 2026 and will date first. News about a single planet can turn round within months, so look at the date before the headline. {.take}

## What should you ask about an "alien signal" headline? {#ch11}

::: strings
toc: Reading an "alien signal" headline
:::

You need neither believe it nor laugh. Ask five questions, and most stories will show their own weight. {.law}

Suppose you see this (I made it up): "Astronomers pick up mysterious signal from 40 light-years away; experts do not rule out an alien civilization."

{.qs}
- **What exactly was measured?** A stretch of frequency, a line in a spectrum, a picture? "Not ruled out" is true of almost anything. {#q1}
- **What could explain it without aliens?** Interference, spots on the star, a galaxy in the background, chemistry nobody thought of. This is where BLC1 and most of the "enclosed stars" fell. {#q2}
- **How many times did they try?** Check a hundred million frequencies and one odd one is no surprise. [[bayes-updating#step1|What is rare to begin with needs stronger evidence]]. {#q3}
- **Is it still there when others look?** With another telescope and another team. Something seen once and never again can only be filed away. {#q4}
- **Did they say beforehand what would prove them wrong?** If not, the argument may never end. [[how-science-decides#ch11|The same questions work for other science news]]. {#q5}

The same yardstick fits lights and images that nobody can identify. "We don't know what it is" stops there. It is not evidence of aliens, and it is not evidence that the person who saw it is lying.

Back to the start. So many stars, and why not one neighbour? Because three things are still unclear: how rare life is, how long technology lasts, and how much we have really searched. The first two could leave the galaxy empty. The third could make it only look empty. Fermi's question was a good one because it forces us to admit which of our guesses we had been treating as facts. The Drake equation cannot answer it for you. It can tell you what to measure next. {#p.sum .sum}

To this day we know of one place with life. That does not show that we are alone, and it does not show that we have company. {.take}

::: footer
**Sources.** Fermi's lunch: E. M. Jones (1985), Los Alamos report LA-10311-MS; M. Hart (1975) and F. Tipler (1980), *QJRAS* 16 and 21; R. H. Gray (2015, arXiv 1605.09187), through whom Viewing is quoted. Drake equation: SETI Institute; A. Sandberg, E. Drexler and T. Ord (2018, arXiv 1806.02404, a preprint); objections: J. Fodor's blog (14 December 2020), M. Baak and H. Snoek (2603.02372, a preprint). Star formation: T. Licquia and J. Newman (1407.1078); D. Elia and others (2211.05573). Planets: A. Cassan and others (1202.0903); C. Dressing and D. Charbonneau (1501.01623); S. Bryson and others (2010.14812); M. Kunimoto and J. Matthews (2004.05296); G. Bergsten and others (2209.04047); NASA Exoplanet Archive (24 December 2026). Crossing the galaxy: J. Carroll-Nellenback and others (1902.04450). Searches: J. Wright and others (1809.07252); S. Sheikh and others (2502.02614); D. Price and others (1906.07750); P. Ma and others (2301.12670); S. Smith and others (2111.08007) and S. Sheikh and others (2111.06350); ten years of Breakthrough Listen (2610.07482); R. Griffith and others (1504.03418); Dyson sphere candidates: 2405.02927, 2405.14921, 2607.03619, 2607.09460, 2612.25796. Great filter: R. Hanson's web page (1998 version); N. Bostrom, *MIT Technology Review*, 2008; D. Mills and others (2408.10293). One example: D. Spiegel and E. Turner (1107.3835); D. Kipping (2005.09008, 2504.05993); E. Moody and others, *Nature Ecology & Evolution*, 2024; A. Nutman and others 2016 and A. Allwood and others 2018, *Nature*; D. Whitmire, *International Journal of Astrobiology* 22 (2023) and 2503.18217; M. Baak and H. Snoek (2603.02372). Other answers: I. Crawford (2606.00463); R. Hanson and others (2102.01522); C. Yu, *JBIS* 68 (2015); N. Bostrom, *Philosophical Quarterly* 53 (2003). Biosignatures: 2309.05566, 2501.18477, 2504.12267, 2504.15916, 2504.21788, 2505.10539, 2505.13407, 2507.12622, 2603.19803, 2609.05264; TRAPPIST-1 e: 2509.05414, 2509.05407, 2512.07695; J. Hurowitz and others, *Nature*, 2025; the Planetary Society (15 January 2026); J. Haqq-Misra (2612.31440). Numbers beginning with 26 are mostly preprints not yet peer reviewed.

**Models.** Lab 1 multiplies seven numbers. Lab 2 treats each range as even on a logarithmic scale and combines them by convolution on a grid, with no random error; "the paper's" uses its log-normal rate. Lab 3 divides the length of a hop by travel plus waiting time; with the box ticked the speed never falls below 100 km a second. Lab 4 scatters civilizations evenly in a disc 50,000 light-years in radius and 1,000 thick, puts the Sun 26,000 light-years from the centre, takes ten billion years, and uses the Poisson distribution. Lab 5 is a likelihood ratio whose size is the deadline divided by the actual starting time; the times for several hard steps are exact averages on condition that all are taken before the deadline. The tests recompute the results by random sampling and compare them with figures in the papers.

Written by Claude Code (claude-opus-5-6) and checked against the sources above while writing. A separate Claude session reviewed it independently, checked the main sources again and recomputed the models. No astronomer has reviewed it.
:::
