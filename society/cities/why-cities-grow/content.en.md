---
lang: en
title: Why Do Cities Grow, and Why Do Traffic Jams Happen for No Reason? · A hands-on essay
desc: Why do cities keep growing when they are expensive and crowded? Zipf's law, induced demand, congestion pricing and phantom traffic jams, explained.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.people: {v} people
u.all: all
u.none: none
u.nolimit: no end point
u.min: {v} min
u.cars: {v} cars
u.nojam: no jam
u.g10: $10bn
u.g100: $100bn
u.g1000: $1tn
:::

# Why Do Cities Grow, and Why Do Traffic Jams Happen for No Reason? {#hero}

::: strings
kicker: Society · Cities · A hands-on essay
:::

Big cities are expensive and crowded.<br>Why do people and firms keep squeezing in? {.sub}

**Because being close together pays: more people share the cost of the same things, workers and jobs fit each other better, and skills and news travel faster.** These gains can be measured, and they are smaller than most people guess. In rich countries, doubling the density goes with productivity about 3% to 5% higher; follow the same person from place to place and only 1% to 2% is left. The other side of the bargain is high rents and slow roads, and a city stops growing roughly where the two sides balance. The most maddening kind of traffic jam has no crash and no red light in front of it. It appears because, when cars are close enough together, one light tap on the brakes grows as it passes backward. This essay takes both subjects together because they are one question: **when people crowd together, when do they help each other, and when do they get in each other's way?** {.lead}

No background is needed. The essay was written by an AI. Figures come from the sources listed at the end, with their year and definition; where I read only a paper's abstract, the text says so; and where a model or a setting is my own, it says that too. What any country should do about housing or population is for the people there to decide. This page covers mechanisms, evidence and disagreement. It passes no verdict on current policy anywhere and is not advice on buying property or investing. {.note}

## How big does a place have to be to count as a city? {#ch1}

::: strings
toc: What counts as a city
:::

Cities have no natural edge. Draw the line differently and the same city's population can change threefold, so before comparing, ask who drew it. {.law}

Which is the largest city in the world? A United Nations report in 2018 said Tokyo. The new one, from November 2025, says Jakarta, with 42 million people. Jakarta did not shoot up in seven years. The way of drawing the line changed.

The old way was to take **whatever each country reported**. Some use administrative boundaries, some use metropolitan areas, and the threshold for "urban" runs from 200 people in Denmark to 50,000 in Japan. The new way is called the **Degree of Urbanization**. Divide the Earth into squares of one square kilometre. Neighbouring squares with at least 1,500 people each, and at least 50,000 between them, make one city, however many local governments they cross.

::: diagram dg-defs keys=dg.defs
cap: Fig. 1. The same place in the same year (2025) under two definitions, in millions of people, drawn to scale. Blue is the UN's 2018 projection for 2025, using each country's own definition. Source: UN, World Urbanization Prospects 2025, table 2.2.
aria: Paired bars for five cities, new definition against old: Jakarta 42 and 12, Dhaka 37 and 25, Tokyo 33 and 37, Shanghai 30 and 30, Seoul 22 and 10
a: one grid for everybody
b: each country's own definition
jkt: Jakarta
dha: Dhaka
tyo: Tokyo
sha: Shanghai
sel: Seoul
:::

The totals for the whole world shift in the same way. In 2025, by the new method, 45% of people live in cities, 36% in towns and 19% in the countryside; in 1950 the share in cities was 20%. Add up the countries' own definitions instead and 58% are "urban". **Neither 45% nor 58% is wrong, but they cannot be compared**, and nobody should say the share "fell from 58% to 45%".

So every figure in this essay comes with its definition. The US "metropolitan areas" used later start from an urban area of at least 50,000 people and add the whole counties tied to it by commuting (boundaries of July 2023). They are far larger than the area a city hall governs.

The shared grid is not the truth either. The threshold of 1,500 was chosen by people, and two cities that grow into each other are counted as one. It has a single advantage: every country is measured with the same ruler. {.take}

## Why do people crowd together at all? {#ch2}

::: strings
toc: Why people crowd together
:::

Where there are many people, three things become possible that a few cannot manage: sharing, matching and learning. {.law}

First, some people must be free not to farm. Only when farming left a surplus could part of the population leave the fields ([[why-farming-began#ch8|chapter 8 of Why Farming Began]] explains why that step was hard to undo). But people who do not farm could live scattered about. Why live in one place? Economists sort the reasons into three.

::: diagram dg-three keys=dg.three
cap: Fig. 2. Three gains from being close together (schematic).
aria: Three small pictures: six people sharing one thing in the middle; three people on the left each joined to the one of five jobs that suits them; six people all linked to one another
s: Sharing
s1: a children's hospital, a metro
s2: only enough people can fund it
m: Matching
m1: three people, five jobs
m2: more choice, better fit
l: Learning
l1: how others work, who is hiring
l2: news travels fast up close
:::

**Sharing** is the easy one. A small town cannot support a children's heart surgeon; a city of several million can. **Learning** needs nearness: a beginner watching an old hand at work, or colleagues over lunch saying which method does not work. **Matching** is the one people overlook, so let us work it out.

Arrange all skills around a circle and stand at one point on it. The jobs in your town fall at random places on the circle, and the nearer one is to you, the better it suits you. You take the nearest.

::: lab ch2-model
model.title: With more jobs, how close is the best one?
model.how: Drag the first slider to the right to add jobs, and watch how far the gold one is from you (the white dot). Then press "Another town" to see how much luck matters in a small place.
ctl.n: Jobs in town
ctl.tol: Gap you can accept
btn.new: Another town
cv.aria: A circle; the white dot is you, grey dots are jobs, the gold dot is the nearest job and the blue arc is what you would accept
cv.aria2: A curve: the more jobs, the smaller the average gap, falling ever more slowly
cv.you: white: you
cv.best: gold: nearest job
cv.tol: blue: acceptable
cv.x: jobs in town
cv.d: average gap
cv.now: now
read.d: Average gap (share of the circle)
read.p: Chance of an acceptable job
read.g: Change in gap if jobs double (points)
read.now: Gap in this town
say.thin: With only {n} jobs the nearest is {d} of the circle away on average, and the chance of one within {tol} is just <em>{p}</em>. Mostly, people make do.
say.mid: With {n} jobs the average gap is {d} of the circle, and <em>{p}</em> of people find a job within {tol}.
say.thick: With {n} jobs nearly everybody finds a fit (<em>{p}</em>), and the average gap is only {d}. More jobs can hardly improve the match.
:::

With 10 jobs, the chance of one within 2% of the circle is {=ch2.p10}%; with 100 it is {=ch2.p100}%. Employers gain as well, since the person they need is easier to find. A couple who both want to work gain even more from a big city, because they need two matches in the same place.

Notice something else. Going from 10 jobs to 20 closes the gap a good deal; going from 500 to 1,000 hardly shows. **Matching alone gives smaller and smaller returns.**

People also attract people. There are many restaurants, so people come; people come, so there are many restaurants. This is the same loop as a [[why-a-few-firms-win#ch5|network effect]], and it helps explain why a city, once it has grown up somewhere, seldom moves.

The circle of skills and the random jobs are my own setting, meant to show one thing only, that choice grows. In real cities nobody has cleanly separated the three gains. The survey by Combes and Gobillon says that when the total effect is estimated, there is no telling which of them it mostly comes from. {.take}

## Why do people in big cities earn more? {#ch3}

::: strings
toc: Why big cities pay more
:::

A large part of the big-city wage gap comes from who lives there. What remains when the same person is followed is modest, but it builds up with years of work. {.law}

The gap in average pay between two cities mixes two things. One is that **the city makes people earn more**. The other is that **people who earn more move to the city**, known as sorting. Averages cannot tell them apart (the same trouble as in [[how-we-know-what-causes-what#ch1|How We Know What Causes What]]).

The way round it is to follow the same person. When somebody moves from a small city to a large one, how much does the pay change? Their own ability then cancels out of the comparison.

::: diagram dg-prem keys=dg.prem
cap: Fig. 3. How much higher wages or productivity are when density doubles, drawn to scale. Converted from elasticities: an elasticity of 0.04 means that when density is multiplied by 2, the outcome is multiplied by 2 to the power 0.04. Elasticities from the survey by Combes and Gobillon (2014 working paper).
aria: Four bars: people not followed, 2.8% to 5.0%; same person followed, about 1.4%; Spain on arrival, 1.7%; Spain after seven years, 3.5%
raw: controlling for local conditions only
fix: following the same person (typical)
sp: Spain: on arrival
sp7: Spain: after seven years of work
:::

The survey's typical result is this. Without following individuals, doubling the density goes with productivity {=ch3.lo}% to {=ch3.hi}% higher. Follow the same person and often less than half of that is left, around {=ch3.fix}%.

A Spanish study adds an interesting twist. On arrival in a bigger city the gain is only about {=ch3.sp}% per doubling; after seven years of work, the average, it is {=ch3.sp7}%. De la Roca and Puga explain that experience gained in a big city is worth more, and that **people keep it when they leave** (I read only the abstract of their paper; the two elasticities are quoted from the survey). They also find that people who go to big cities are **not more able to begin with**; much of the difference is built up later. So how much of "different people" was brought along, and how much the city taught, is still argued over.

The United States looks rather different. Card, Rothstein and Yi followed people who moved, using linked records of employers and workers from 2010 to 2018 (2023 working paper). About half of the higher pay in larger commuting zones, they find, is there because the people were higher earners to begin with. Big-city experience does pay more, but counting it hardly changes the gaps between places. They also reckon that housing and prices roughly cancel the extra pay. They measure size by population, not density, so their numbers cannot be set directly beside fig. 3.

A gain of {=ch3.fix}% sounds tiny. But densities can differ tenfold between cities. At the same elasticity, ten times the density means {=ch3.ten}%, or {=ch3.ten7}% once seven years of experience are counted.

Those are figures for rich countries. In the same survey, the elasticity for 87 Chinese prefecture-level cities is 0.10 to 0.12, about three times that of rich countries, and estimates for India are similar. But these studies could not follow the same person, so they must not be compared with the 0.02 obtained by doing so.

Following movers has a hole in it as well: people often move because a good offer came first. Cause could also run backward, with high pay drawing the people. Researchers have used populations of long ago and geology to infer the effect of density, and the survey says the elasticity usually falls by only 10% to 20%. That is reassuring, but it is no experiment with coin tosses. {.take}

## If a city doubles, does its output more than double? {#ch4}

::: strings
toc: Does output more than double
:::

Plot cities by size and their total output falls on a beautiful line; plot output per person instead and most of the beauty is gone. {.law}

In 2007 the physicists Bettencourt and West and their colleagues proposed that cities, like living things, follow scaling laws. Multiply the population by 2 and "social" outputs such as wages and patents are multiplied by roughly 2 to the power 1.2, more than double; "infrastructure" such as cables and road surface by roughly 2 to the power 0.8, less than double (approximate values from the abstract; in the paper's own table, total wages in the US in 2002 come to 1.12, and GDP to 1.15 in China in 2002 and 1.26 in the EU in 1999 to 2003). One exponent, β, would sum up a city.

See for yourself. Below are the population and gross domestic product of 387 US metropolitan areas in 2024, one dot for each.

::: lab ch4-model
model.title: 387 metropolitan areas, drawn two ways
model.how: Start with "Total output", where the dots nearly form a line. Switch to "Per person" and see what the same data look like. Then drag the slider to keep only the larger areas, and see whether the slope holds still.
ctl.m: Vertical axis
opt.total: Total output
opt.person: Per person
ctl.min: Count areas with at least
cv.aria: Scatter plot: population of each metropolitan area across, output or output per person up; the gold line is the fit and the dashed line is strict proportion
cv.x: population (millions, log scale)
cv.fit: fit
cv.one: same per person
read.n: Metropolitan areas
read.b: Exponent β
read.r: Differences explained by population
read.d: Extra per person when population doubles
say.total: {n} metropolitan areas, β = <em>{b}</em>. Population explains {r} of the differences in total output, which looks almost perfect. Do not believe it yet: switch to "Per person".
say.person: The same data. Of the differences in output per person, population explains only <em>{q}</em>. Doubling the population goes with {d} more per person on average, but places of the same size differ by more than that.
:::

Using all 387 areas I get β = {=ch4.b} (95% interval {=ch4.cilo} to {=ch4.cihi}): doubling the population goes with {=ch4.pc}% more output per person on average. Shalizi got 1.12 (1.10 to 1.15) for US metropolitan areas in 2006, which is close. That is more than in chapter 3, because nothing has been taken out for differences between people, or for prices: high big-city rents are themselves counted in output.

In the plot of totals, population "explains" {=ch4.r2}% of the differences; in the plot per person, only {=ch4.r2pc}%. The statistician Cosma Shalizi made this point with those 2006 data, where he found 96% and 24%. **Totals are large mostly because there are many people**, and no law is needed for that. Across the 387 areas, output per person runs from about ${=ch4.lo},000 to about ${=ch4.hi},000. The highest is Midland, Texas, where about 70% of output comes from mining, oil and gas.

A second criticism is about boundaries. Arcaute and colleagues drew thousands of different city boundaries for England and Wales. Most indicators turned out to be simply proportional to population, and where they were not, the exponent swung widely with the boundary. A third comes from Leitão and colleagues: whether β is above 1 depends on what you assume about the errors.

The safer statement is that output per person is on average higher in larger cities, which is seen in many countries. That a single exponent holds everywhere is more than the evidence supports.

Drag the slider: keep only areas above 500,000 people and β becomes {=ch4.b500}; keep the 19 above 3 million and it is {=ch4.b3m}, but with so few areas the 95% interval is {=ch4.b3lo} to {=ch4.b3hi}, too wide to say whether it is above 1 at all. The areas are built from whole counties, and GDP is counted where it is produced. These fits are my own, not a replication of the original paper. {.take}

## Why is there one giant city and so many small ones? {#ch5}

::: strings
toc: One giant, many small
:::

City sizes often come close to "the second is half the first, the third is a third". If growth has nothing to do with size, and there is a floor, that shape appears by itself. {.law}

New York, the largest metropolitan area in the United States, has {=ch5.ny} million people. By the rule above, the second should have {=ch5.half} million and the third {=ch5.third} million. In fact Los Angeles has {=ch5.la} and Chicago {=ch5.chi}. Not exact, but you can see the family likeness. This is **Zipf's law**, the same shape as [[why-a-few-words-do-most-of-the-work#ch1|a few words filling most of a text]].

Take logarithms of both rank and population and it should be a straight line with slope −1. Using the 135 largest US metropolitan areas in 1991, the economist Xavier Gabaix got 1.005, almost perfect. I redid it with 2024 data. The same method on the top 135 gives {=ch5.raw135}; a version that is more accurate in small samples, taking half off each rank, gives {=ch5.z135}. And the answer depends on how far down the list you go:

::: diagram dg-rank keys=dg.rank
cap: Fig. 4. Rank and population of 387 US metropolitan areas in 2024, both on log scales, drawn from the data; beyond rank 60 every sixth dot is shown. The three lines are fits to different numbers of areas.
aria: Log-log plot: the dots bend; the fitted slope is 1.42 for the top 50, 1.11 for the top 135 and 0.90 for all 387
y: rank
x: population (millions)
a: top 50 only
b: top 135
c: all 387
:::

The dots bend; they are not straight. The top 50 give {=ch5.z50}, all of them {=ch5.z387}. The margins are wide too: the standard error is about {=ch5.e50} for the top 50, so its distance from 1 is not firmly established, {=ch5.e135} for the top 135 and {=ch5.e387} for all. The economist Jan Eeckhout took every place in the US census of 2000, with no cut-off, and found the whole looks more like a lognormal distribution than a power law (abstract). Soo compared 73 countries: with the commonest method, a slope of exactly 1 can be rejected in 53 of them, and the average is 1.11. Gabaix himself says that in most countries one city does not fit, the capital, which is far too large. Another comparison finds Brazil close to the United States, and China and India quite different (abstract). **Zipf's law is a common approximation, not a law of nature.**

Why should even an approximation appear? The simplest explanation is a surprise: **it needs no plan, and big cities need no advantage.** Suppose every town grows or shrinks a little at random each round, by a percentage that has nothing to do with its present size. And suppose there is a floor, a size below which towns shrink no further.

::: lab ch5-model
model.title: A thousand equal towns, sorted by luck
model.how: Drag the rounds back to 0, then slowly to the right, and watch an upright line lean over. Then drag the floor down to none and see what happens. "Run it again" gives another history.
ctl.t: Rounds so far
ctl.f: Floor (share of average size)
btn.new: Run it again
cv.aria: Log-log plot of rank against size for a thousand towns; the dashed line has slope −1 and the red upright line is the floor
cv.x: size (average = 1×, log scale)
cv.town: towns (rank going down)
cv.one: Zipf's line
cv.floor: floor
read.z: Slope of the top 300
read.lim: End point by the formula
read.top: Largest town
read.r2: First ÷ second
say.start: At the start a thousand towns are identical and there are no ranks to speak of. Drag to the right.
say.early: Round {t}. Luck has already sorted them; the slope of the top 300 is <em>{z}</em> and still changing.
say.floor: Round {t}. The slope is <em>{z}</em> and will go on wobbling. With a floor at {f} of the average, the formula (endlessly many towns, tiny steps) gives {lim}.
say.free: No floor. At round {t} the slope is <em>{z}</em>, and it will go on falling until nearly everybody lives in one city.
:::

This is Gabaix's argument of 1999. He proved that the lower the floor, the closer the final slope is to 1; the formula is 1 ÷ (1 − floor). For a floor at 20% of the average it gives {=ch5.lim}. A sample of a thousand towns wobbles: over 20 different histories I got slopes from {=ch5.lo} to {=ch5.hi}, {=ch5.mean} on average. That is below the formula for two reasons. The formula assumes tiny steps, while my towns grow or shrink by about 20% a round; for steps of that size, endlessly many towns would end at {=ch5.step}, not {=ch5.lim}. The small remainder comes from having a limited number of towns: the few largest swell and shrink and drag the average size about with them. The way the slope is measured is not at fault: given samples whose true slope is 1.25, it returns 1.25.

This differs from the [[how-small-choices-become-big-patterns#ch4|"rich get richer" network]]. There the large grow faster; here they do not, only their ups and downs are larger in absolute terms. Without a floor it is much more like [[why-the-rich-get-richer#ch5|fair bets that end with one person holding the money]]: ups and downs from pure luck pull further and further apart.

That luck can make this shape does not mean real cities are luck. More than one mechanism gives the same line, a point made in [[why-a-few-words-do-most-of-the-work#ch5|the rival explanations of Zipf's law]]. Japan's history is a reminder that location matters: Davis and Weinstein found that cities bombed in the Second World War mostly returned to their former relative size (abstract). {.take}

## With so many gains, why don't we all live in one city? {#ch6}

::: strings
toc: Why not one giant city
:::

There is only so much land near the centre and only so much time in a day. As a city grows, rent and travel eat up more, until they have eaten the extra pay. {.law}

Whatever a city offers, land collects rent on it. Everybody wants to live close in, so close-in land is dear, by just enough to cancel the travel it saves. That curve, cheaper as you go out, can be played with in [[why-housing-costs-so-much#ch1|chapter 1 of Why Housing Costs So Much]]: a city of 4 million households there has a radius of 20.6 km and a price in the centre of 7.9 years' income, and a larger city has a dearer centre. Who lives next to whom also sorts itself out, as [[how-small-choices-become-big-patterns#ch1|Schelling's grid]] shows. Whether newcomers bring more homes or only higher prices depends on how easily homes can be added, as [[why-housing-costs-so-much#ch2|chapter 2 there]] shows.

So which is larger, the extra pay or the extra cost? Combes, Duranton and Gobillon used French land prices to estimate the "cost of cities": with 1% more people, keeping the same standard of living costs about 0.04% more (2012 version). The version published in 2019 has it rise from about 0.03 in a city of 100,000 to about 0.08 at the size of Paris (abstract). The gains in chapter 3 had elasticities of 0.02 to 0.05. Those gains are measured against density and these costs against population, so the comparison is only rough, but the authors too say that **the two are about the same size.** That clears up a common puzzle. Big cities pay more and yet do not swallow everybody, because life after the move may not be much better. Think back to the circle in chapter 2: past a certain number of jobs the match hardly improves, while land goes on getting dearer.

The other thing in short supply is time.

::: diagram dg-reach keys=dg.reach
cap: Fig. 5. How far half an hour takes you, drawn to scale. Walking at 5 km/h is Marchetti's figure; the other two average speeds are my own examples, waiting and walking included.
aria: Three circles around one centre, with radii of 2.5 km, 7.5 km and 15 km
walk: on foot, 5 km/h
tram: tram, 15 km/h on average
fast: metro or car, 30 km/h on average
:::

In 1994 the physicist Cesare Marchetti wrote that people spend about an hour a day travelling, whatever the period. He credited the finding to the transport researcher Yacov Zahavi. When people walked, an hour there and back meant a radius of 2.5 km, and the walls of ancient cities such as Rome and Persepolis never went beyond it. As vehicles became faster, cities grew with them, and the time spent travelling did not fall. This is called **Marchetti's constant**.

How good is the evidence? **Averaged over a large population, it is fairly steady.** Britain's travel survey shows distance per person rising from the early 1970s to the early 2000s while time stayed much the same (it covered Great Britain until 1988 and England after that); in England in 2024 it was 362 hours per person a year, or {=ch6.day} minutes a day. **Look closer and it is not steady.** Mokhtarian and Chen went through more than two dozen studies and concluded that travel time is not constant "except, perhaps, at the most aggregate level"; one comparison of twelve countries ran from 39 to 90 minutes.

For the journey to work alone, the US one-way average rose from 25.0 minutes in 2006 to 27.6 in 2019 and was 26.4 in 2022. The China Academy of Urban Planning and Design's 2025 commuting report says that in 2024 an average of 77% of commuters in major cities took 45 minutes or less each way (quoted from the People's Daily Overseas Edition; I did not find the report itself).

These three sets of numbers measure different things: all travel in England, the average trip to work in the US, and a share under a threshold in China. They cannot be compared. The safer statement is that there is a rough limit to the time people will spend travelling, and that when roads got faster, most people traded the gain for a home farther out, not for more free time. {.take}

## Why are roads still jammed after we build more? {#ch7}

::: strings
toc: Why new roads fill up
:::

Make a road faster and more people drive, until most of the time saved is used up. Sometimes one more road even makes everybody slower. {.law}

A road is jammed, so it is widened. On opening day it flows. A few years later it is jammed again. Did the planners get their sums wrong?

Duranton and Turner compared interstate highways in US metropolitan areas in 1983, 1993 and 2003. Their preferred estimate is that **1% more lane-kilometres brings 1.03% more kilometres driven.** Almost one for one: the new space fills up. Where do the extra cars come from? Residents drive more, there is more freight, and people move in. Little is diverted from other roads. This is **induced demand**. They also found no evidence that public transport reduces driving: when somebody switches to the bus, somebody else takes the empty space on the road.

A study of the 545 largest European cities also finds that, in the long run, more lanes bring more traffic and do not solve congestion, and that the effect is considerably smaller in cities that charge for road use. On one point it disagrees with the American study: where public transport expanded, congestion fell (abstract).

Two cautions. First, filled is not wasted: every extra trip is one somebody thought worth making. What can be said is that new roads **rarely end rush-hour congestion on their own**. Second, "about 1" is an average for large US metropolitan areas over twenty years. A plain regression in the same paper gives 0.86, and for other kinds of road it is also somewhat below 1.

There is a stranger case. In 1968 the German mathematician Dietrich Braess drew a road network with four points.

::: diagram dg-braess keys=dg.braess
cap: Fig. 6. Braess's network. x is the traffic on a road; the formulas give the time it takes (schematic, not to scale; formulas from the original paper).
aria: Four points A, B, C and Z: A to B and C to Z take 10x, A to C and B to Z take 50 plus x, and the new link from B to C takes 10 plus x
r: narrow: slows quickly as cars join
c: wide: long, but copes with traffic
g: the new short cut
:::

Without the link in the middle, 6 units of traffic split evenly and everybody needs {=ch7.a}. Open the short cut and each driver finds it quicker. Everybody takes it, the two narrow roads fill, and everybody ends up needing {=ch7.b}. Nobody made a mistake, and nobody gains by switching back alone. It is the same trap as the [[prisoners-dilemma|prisoner's dilemma]].

::: lab ch7-model
model.title: Open a short cut: faster or slower?
model.how: At 6, switch the short cut on and off and see which line the red dot jumps to. Then drag the traffic and find where the short cut helps, where it hurts and where nobody uses it.
ctl.link: Short cut in the middle
opt.off: Closed
opt.on: Open
ctl.d: Total traffic
cv.aria: Two curves of travel time per driver against traffic, with and without the short cut; the shaded range is where the short cut makes everybody slower
cv.x: total traffic
cv.off: time without the short cut
cv.on: time with it
cv.now: now
read.off: Time without it
read.on: Time with it
read.mid: Traffic on the short cut
read.best: Best average under one planner
say.off: The short cut is closed. Traffic of {d} splits evenly and everybody needs {a}. Try opening it.
say.worse: Traffic {d}: with the short cut everybody needs <em>{b}</em>, without it only {a}. One more road, and everybody is {x} slower.
say.better: Traffic {d}: the roads are still empty, and the short cut brings everybody from {a} down to <em>{b}</em>, saving {x}.
say.idle: Traffic {d}: both sides are so full that almost nobody uses the short cut. With it or without it, nothing changes.
:::

The slider finds the limits. Between {=ch7.lo} and {=ch7.hi} the short cut hurts; below that it helps; above it nobody uses it. So Braess's paradox does not say "roads are useless". It says that **everybody taking their own quickest route need not add up to the quickest for all**.

The calculation assumes that every driver knows the time on every road and that total traffic stays fixed. Which real roads are cases of it has to be checked one by one. There are popular stories of a city speeding up after closing a road; I have not verified them and do not use them here. {.take}

## Do congestion charges work? {#ch8}

::: strings
toc: Do congestion charges work
:::

Traffic drops when the charge begins. Whether the drop lasts differs from city to city, and whether the road flows freely depends as well on what else is taking up its space. {.law}

Drive onto a nearly full road at rush hour and you pay for your own lost time. You do not pay for making every car behind you a little slower. A cost that lands on others is an [[externalities#step3|external cost]], and a congestion charge writes it into the price.

This road puts widening and charging side by side.

::: lab ch8-model
model.title: One road: add lanes, or charge
model.how: This road has just gone from 2 lanes to 3: compare "Actual time" with "Time you would have expected". Go back to 2 lanes and drag the charge up. Finally change how easily people change their minds, and see which conclusion survives.
ctl.lanes: Lanes
opt.l2: 2
opt.l3: 3
opt.l4: 4
ctl.toll: Charge (money)
ctl.e: How easily people change their minds
cv.aria: Two curves: the number of cars that want the road falls as the cost of a trip rises, and the cost of a trip rises with the number of cars; they cross at the outcome
cv.x: cars per hour (up: cost per trip)
cv.want: demand
cv.road: cost now
cv.old: before
cv.now: now
read.v: Cars per hour
read.t: Actual time
read.p: Time you would have expected
read.c: Cost per trip (time in money plus charge)
say.base: A trip takes {b} minutes. Add a lane or a charge and see how that changes.
say.lanes: If nobody changed their mind, the new lanes would bring the trip down to {p} minutes. But traffic changes by {v} and it really takes <em>{t}</em>: {lost} of the time saved has been used up.
say.toll: Traffic changes by {v}, and the trip goes from {b} minutes to <em>{t}</em>. The road is the same; the cars that stayed away are those that needed it least.
say.both: More lanes and a charge: traffic changes by {v}, and a trip takes <em>{t}</em> minutes.
:::

The red dot sits where two lines cross, just as in [[supply-demand|supply and demand]]: the dearer the trip, the fewer cars want it, and the more cars, the dearer the trip. With my settings, going from 2 lanes to 3 ought to cut the trip from {=ch8.b} minutes to {=ch8.p}. It comes to {=ch8.t3}, and {=ch8.lost}% of the saving is gone. A charge of 2 removes {=ch8.dv}% of the cars and brings the time down to {=ch8.t2} minutes. Now drag "change their minds" to 0 and both results flip: the new lane keeps its whole benefit and the charge does nothing at all. **Induced demand and a charge that works are two sides of the same trait.**

Measured results from four cities:

- **Singapore, 1975.** Entering the centre in the morning peak required a paid licence. During the restricted hours, cars entering fell by 73% and all vehicles by 44%, against a target of 25% to 30%. The evening peak fell by only 6%. Speeds were not measured beforehand: by comparing morning with evening, the authors inferred that traffic inside became about 22% faster and the ring road outside about 20% slower (evaluation by Watson and Holland). In 1998 Singapore switched to electronic charging. I found no evaluation of it by the authorities themselves, and second-hand figures run from a further 15% to 24% less traffic on different definitions, so none is given here. {#sg}
- **Stockholm, 2006.** A seven-month trial cut vehicles crossing the boundary by about 21%. When it ended the traffic came back, though not quite all of it. The charge returned in 2007 and the traffic fell again; in 2013 it was still 22% below 2005. Over eight years there was no sign of the effect wearing off. {#st}
- **Gothenburg, 2013.** The same country, the opposite trend. In charged hours, vehicles crossing the boundary were down about {=ch8.g1}% in the first year and about {=ch8.g2}% in the second (after allowing for national traffic growth). The researchers find drivers' response to the price weakening there, while in Stockholm it grew (Börjesson and Kristoffersson, 2017 working paper). {#gb}
- **London, 2003.** See the figure below, which carries an important warning. {#ld}

::: diagram dg-london keys=dg.london
cap: Fig. 7. The central London charging zone compared with 2002, before the charge; drawn to scale. "Congestion" is the extra time a trip takes compared with free-flowing roads. The first row is an approximate figure for the first years. Source: Transport for London, sixth annual impacts monitoring report (2008).
aria: Top: congestion was 30%, 21% and 8% below the level before the charge, and level with it by 2007. Bottom: in 2007, vehicles with four or more wheels entering the zone were down 21%
t: congestion below the 2002 level
u: fewer vehicles (4+ wheels) entering
:::

Traffic stayed a fifth lower, and yet by 2007 congestion was back where it started. Transport for London's explanation is that work on water and gas mains and rebuilt junctions had taken road space, and that without the charge it would have been worse. That is plausible, but nobody can directly observe the London that had no charge.

New York began charging in January 2025. Officials report 11% fewer vehicles entering in the first year. Independent researchers estimate that speeds inside rose by about 11%, with little effect on air quality or spending (abstract); the officials' own figure for weekday speeds inside is only 4% above 2024. The two are worked out differently.

The evidence that charges reduce the number of vehicles entering is quite consistent. That congestion stays lower as well is less certain, as London shows. Whether to have one is another question: who can afford it, where the money goes, and what other ways there are to travel. Supporters and opponents care about different things, and this page does not choose for you. In the model, the 20 minutes, the lane capacity and the value of time are my own; only the formula for how a filling road slows down is a standard one (the BPR formula). {.take}

## Why do traffic jams happen for no reason? {#ch9}

::: strings
toc: Jams for no reason
:::

When cars are too close together, each driver behind amplifies one light tap on the brakes, until it is a clump of stopped cars sliding backward along the road. There is nothing at the front. {.law}

You crawl along a motorway for twenty minutes, then it clears, and you never see a crash or any roadworks. That is a **phantom traffic jam**. In 2008 Yuki Sugiyama and colleagues in Japan made one. They put 22 cars on a circle 230 metres round and asked the drivers to keep to about 30 km/h and follow the car in front. There were no lights, no exits and no hills. After about three minutes, several cars were standing still.

::: diagram dg-wave keys=dg.wave
cap: Fig. 8. The circle rolled out flat, seen every 6 seconds; all cars drive to the right. The gold car is always the same one. Computed with this page's model, whose driver settings were tuned to the experiments; positions to scale.
aria: Five rows of small cars, six seconds apart from top to bottom; the red clump of stopped cars is farther left in each row while the gold car moves right
top: cars go right →  the jam goes left ←
r: almost stopped
c: moving
g: keep your eye on this one
:::

The key is that **a jam is a place, not a group of cars.** Cars leave at its front one by one while others run into its back, so the red clump moves backward. In the experiment it did so at about 20 km/h; measurements on real motorways give 15 to 20. By the time you reach it, the first tap on the brakes may be kilometres away and long past.

Why does a light tap grow? The driver behind sees the car in front slow down and reacts a moment later. By then the gap has shrunk, so they must brake harder than the car in front did, and the next one harder still. If gaps are wide the error is absorbed. If they are tight it grows all the way back.

::: lab ch9-model
model.title: 22 cars, one circle, one tap on the brakes
model.how: The car with the white outline taps its brakes at the start, and after that nobody makes a mistake. Watch the circle, then the chart below it: across is the place on the circle, down is time, and colour is the speed there. Take the cars down to 20, then back up to 22. The driver settings were tuned to these two experiments, so the likeness is not a prediction.
ctl.track: Length of the circle
opt.t230: 230 m (2008)
opt.t314: 314 m (2013)
ctl.n: Number of cars
ctl.a: How fast they pull away
btn.pause: Pause
btn.play: Play
clock: second {s} (10× speed)
cv.aria: Cars on a circle; blue cars are moving, gold ones are very slow and red ones have almost stopped
cv.aria2: Space-time chart: position on the circle across, time downward, colour for speed, a white line for the outlined car; in a jam a red band slants down to the left
cv.x: position on the circle (m); down: time (s)
cv.free: moving
cv.slow: very slow
cv.stop: almost stopped
cv.one: the outlined car
read.g: Growth of a small disturbance per second
read.m: Average speed in the last minute
read.s: Slowest / fastest (km/h)
read.w: Speed of the jam
read.f: Cars passing per hour
say.jam: {n} cars on {l} m. Evenly spaced they could all do {e} km/h; after one light tap the average is only <em>{m}</em>. The jam moves backward at about {w} km/h.
say.slowly: {n} cars on {l} m. A small disturbance grows by {g}% a second, so the flow is unstable, but in 7 minutes it has not become a full stop.
say.calm: {n} cars on {l} m. A small disturbance shrinks by {g}% a second. The gaps soaked up the tap, and everybody carries on at about {m} km/h.
:::

The model is the **intelligent driver model** (Treiber and colleagues, 2000). Each driver looks at three things only: their own speed, the gap to the car in front, and how fast that gap is closing. The drivers in it never lose concentration and make no random mistakes, and still they jam.

**How well does it match the experiments?** I tuned its six parameters to them, so the likeness is no prediction. There were two targets: the number of cars at which jams begin on the 314-metre circle (in the 2013 experiment, 25 cars flowed and 28 or more jammed) and the backward speed of the jam (about 20). The model becomes unstable from 27 cars, and its jam moves back at {=ch9.w} km/h. I also looked at other results while choosing, and they come close: the fastest cars outside the jam do about {=ch9.fast} (experiment: about 40), and about {=ch9.n} cars are stopped at once (the jam in the experiment was made of five). The first car stops at {=ch9.at} seconds (experiment: about three minutes), though that depends on how hard I made the first tap. One thing does not fit: evenly spaced, the model's cars manage only {=ch9.even} km/h, while the drivers were asked for about 30. 

**Now test it on things it was not tuned to.** First, given the original paper's motorway settings, the same program has the jam moving back at about 13 to 14 km/h; the paper says about 15. Second, take the average speeds plotted in the 2013 experiment (I read them off the chart). With 28 cars the measured speed was about 22 to 27 km/h and the model gives {=ch9.v28}; with 34 cars it was about 15 to 17 and the model gives {=ch9.v34}. Both are close. With 25 cars, before any jam, it was about 29 while the model does {=ch9.v25}, which is too fast. With 40 cars the real traffic was slow but even, while the model still stops and starts. Third, change each of the five driver settings by 10% either way. In all ten cases 22 cars still jam, the jam moves back at 19 to 22 km/h, and on the 314-metre circle trouble starts at 26 to 29 cars. Change them by 20% and two of the ten no longer jam. So trust "dense traffic grows a wave that moves backward by itself", and do not trust the exact number of cars at which it starts.

The number worth remembering is the flow. With 20 cars, {=ch9.f20} pass each hour. With 22 the jam appears and only {=ch9.f22} do. **In the model, let in two more cars and a third fewer get through.** The drop in the 2013 experiment was smaller: read off the chart, from around 40 cars a minute to around 30, about a quarter. The road in chapter 8 only slows down as it fills. It cannot show a sudden drop like this, because its formula has no individual cars in it. Some motorway slip roads have traffic lights that release one or two cars at a time, and the purpose is to keep the flow on the main road from breaking down (US Federal Highway Administration).

What can a driver do? Drag "pull away" and you will see that a slightly quicker start keeps the jam from forming. More practical is to leave a gap: empty space is the buffer that absorbs the wave, just as [[why-projects-run-late#ch5|work passed from hand to hand needs slack]]. One car leaving a gap helps the whole road only a little, and somebody may pull into it.

The circle has one lane, no overtaking and few cars. On real motorways congestion normally forms upstream of a bottleneck such as a slip road, a hill or a narrowing (Schönhof and Helbing, on the A5 in Germany). How often real jams have no trigger at all is disputed; some have been traced back to one small lane change. So "for no reason" often means only that you never saw where it began. {.take}

## Do cities shrink, and what about working from home? (2026) {#ch10}

::: strings
toc: Do cities shrink
:::

Cities shrink far more slowly than they grow, because people leave and houses do not. Working from home has moved people from the centre to the suburbs; so far it has not broken big cities up. {.law}

Between 2015 and 2025, more than 3,000 cities lost population, out of more than 12,000 (the UN's shared definition). Most of them have fewer than 250,000 people. In some, the whole country is shrinking (see [[why-fewer-babies|Why Fewer Babies]]); in others, the work went away.

::: diagram dg-detroit keys=dg.detroit
cap: Fig. 9. Population of the city of Detroit in millions, 1950 to 2025, drawn to scale. This is the area the city government runs, not the metropolitan area. Source: US Census Bureau, censuses and annual estimates.
aria: A line falling from 1.85 million in 1950 to 0.64 million in 2020, then slightly up to 0.65 million in 2025
y: city of Detroit, population (millions)
:::

The city of Detroit went from 1.85 million people in 1950 to 0.65 million in 2025, a loss of {=ch10.drop}%. In 1950 the car industry helped it support 330,000 manufacturing jobs; later both factories and residents moved to the suburbs and the South (a history article from Ohio State University). Once again it matters where the line is drawn: in 2024 the Detroit metropolitan area, suburbs included, still had about {=ch10.metro} people. It took seventy years. Why so slow? Glaeser and Gyourko's answer is that **houses last**. People leave, the houses stay, prices fall below what it would cost to build them, and cheap homes keep some people there (abstract). So a growing city adds houses, while a shrinking one loses value first. For what a sudden loss of people does to wages, see [[what-the-black-death-changed#ch6|What the Black Death Changed]].

**What has working from home changed?** In the monthly survey by Barrero, Bloom and Davis, about 28% of paid working days in the United States were worked from home in November 2026. It has not gone back to where it was before the pandemic.

If people need not turn up every day, do the gains of chapter 2 survive? Using data on spending, commuting, moving and housing, Ramani, Alcedo and Bloom found a **doughnut**: the centre thins and the ring around it fills out. Of US households leaving the centres of big cities, three in five moved only to the suburbs of the same city (2024, abstract). The likely reason, they say, is hybrid work: people still go in a few days a week and cannot live too far away.

### Fairly secure {#h.est .sub3}

- Productivity rises with density, and part of the rise is left after allowing for differences between people. {#e1}
- In the big metropolitan areas of rich countries, adding major roads rarely ends rush-hour congestion for long. {#e2}
- When cars are close enough together, stop-and-go waves appear without any bottleneck. {#e3}

### Some evidence, still argued over {#h.demo .sub3}

- Which of the three gains matters most. {#d1}
- Whether one scaling exponent holds everywhere (chapter 4). {#d2}
- Whether working from home slowly weakens learning. Beginners get fewer chances to watch old hands, and that would take many years to show in the numbers. {#d3}

### Claimed too strongly {#h.claim .sub3}

- "Big cities will grow without limit." The costs in chapter 6 grow too. {#c1}
- "Remote work will end the city." So far the data do not show it. {#c2}
- "Building roads is pointless." More people get to go somewhere, and that has value. What it leaves unsolved is rush hour. {#c3}

The working-from-home figure is from one research team's online survey, covering people aged 20 to 64 above a minimum income. Other surveys give other numbers. {.take}

## How to read news about a city: six questions {#ch11}

::: strings
toc: Six questions for city news
:::

First ask where the line was drawn, then what it is compared with, and last whether people will change what they do. {.law}

Next time you read "world's largest city", "city loses residents" or "new road to ease congestion", run through these six.

{.qs}
- **Who drew the boundary?** The city hall's territory, the metropolitan area and the shared grid are three different things. (Chapter 1) {#q1}
- **Total or per person?** Where there are more people there is more of everything. Look again per person. (Chapter 4) {#q2}
- **Did the city change people, or did different people come?** Were the same people followed? (Chapter 3) {#q3}
- **Is the extra pay counted after rent and travel?** High wages are not the same as an easy life. (Chapter 6) {#q4}
- **Is this opening day, or some years later?** People change their minds, so measure once they have. (Chapters 7 and 8) {#q5}
- **Fewer cars, or faster ones?** In London the two parted company. (Chapter 8) {#q6}

Try it on a headline: "Congestion charge fails: five years on, London is as jammed as ever." Were there fewer cars? Yes, by a fifth. Then why the jams? Officials say roadworks took the space. What would have happened without the charge? Nobody saw that directly, but when Stockholm switched its charge off for some months, the cars came back quickly. Three questions later, the same fact means something else.

Back to the start: big cities are expensive and crowded, so why do people keep coming? Because expensive and crowded is what a place becomes when many people want to be there. Sharing, matching and learning pull them in, land and time push them out, and the city settles where the two are level. A road works the same way. One more car is one trip for its driver and a little less space for everybody else. Once that space has run out, a light tap on the brakes is enough. {#sum .sum}

::: footer
**Data.** UN, World Urbanization Prospects 2025: Summary of Results and key messages (November 2025); US Census Bureau metropolitan population estimates (vintage 2025, figures for July 2024) and Bureau of Economic Analysis GDP by county (CAGDP2, 2024), added up by metropolitan area for this page; the city of Detroit in Census Bureau censuses (Gibson 1998) and annual estimates; two Census Bureau reports on travel time to work and its definition of a metropolitan area; National Travel Survey 2024, England; China's 2025 commuting monitoring report, quoted from People's Daily Overseas Edition; WFH Research, December 2026 update.

**Papers and reports read in full or in the relevant parts.** Combes and Gobillon, survey of agglomeration (2014 working paper); Combes, Duranton and Gobillon 2012 (French land prices, working paper); Card, Rothstein and Yi (2023 working paper); Bettencourt et al. 2007 (PNAS); Shalizi 2011; Arcaute et al. 2013 (working paper); Leitão et al. 2016; Gabaix 1999 (QJE); Soo 2004 (working paper); Marchetti 1994; Mokhtarian and Chen 2004; Duranton and Turner 2011 (AER); Braess 1968 (in English translation); Watson and Holland on Singapore (conference paper); Eliasson 2014 (Stockholm); Börjesson and Kristoffersson 2017 (Gothenburg, working paper); Transport for London, sixth annual monitoring report, 2008; Sugiyama et al. 2008; Tadaki et al. 2013; Treiber et al. 2000; Schönhof and Helbing (the A5 motorway, preprint).

**Abstract, extract or official summary only.** De la Roca and Puga 2017; Combes, Duranton and Gobillon 2019; Eeckhout 2004; Chauvin et al. 2017; Davis and Weinstein 2002; García-López et al. 2020; Glaeser and Gyourko 2005; NBER working paper 33584 on New York's charge; "How working from home reshapes cities" (PNAS 2024); the New York governor's release of January 2026. The Federal Highway Administration on ramp signals; two second-hand figures for Singapore's electronic charge (US Department of Transportation and Environmental Defense Fund). Detroit's history is from Origins, Ohio State University. Every address is in BRIEF.md in this page's directory.

**Models.** The circle in chapter 2 and the road in chapter 8 use this page's own numbers. Chapter 4 and fig. 4 are this page's fits to public data. Chapter 5 is Gabaix's random growth with a floor; the number of towns and the size of the swings are ours. Chapter 7 is Braess's own example, with a traffic slider added. The equations of chapter 9 are from the literature, with parameters tuned here to two experiments. The code is in models.js, and tests/models.cjs checks each number by a separate method. This essay was written by an AI (Claude).
:::
