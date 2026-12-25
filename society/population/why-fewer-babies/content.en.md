---
lang: en
title: Why Populations Shrink and Age: Fertility, Momentum, and Ageing · A Hands-On Essay
desc: If fertility falls today, why does a population take decades to start shrinking, and why is it so hard to turn back? Starting from the population pyramid and the total fertility rate: why 2.1 is the replacement level, how postponing births pushes the numbers down for a while, how population momentum lets the people already born set the next thirty years, the stages of the demographic transition and why fertility falls, why East Asia has fallen to around one child per woman or below, how much pro-natal policies achieve, how ageing changes the arithmetic of pensions, and why the UN and IHME projections differ. Six hands-on models, ending with the 2026 frontier and five questions for reading population news.
---

::: strings
nav.back: ← Knowledge Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.mn: {v}M
u.yr: {v} yr
u.age: age {v}
u.ch: {v} children
u.x: {v}×
u.permil: {v}‰
u.yy: Year {v}
u.pyr: {v} yr/yr
:::

# Why Populations Shrink and Age {#hero}

::: strings
kicker: Society · Population · A Hands-On Essay
:::

If fertility falls today,<br>why does a population take decades to start shrinking, and why is it so hard to turn back? {.sub}

A country's annual births can halve in a dozen years, yet its total population often keeps growing for another twenty or thirty years before turning; once the population actually begins to shrink, even if people suddenly wanted more children, it would still keep shrinking for decades. This essay uses eleven chapters to answer one question: **how are a population's size and age structure pushed along by births, deaths, and migration, and why does it change so slowly and turn around so hard.** Chapter 1 teaches you to read a population pyramid and gives you a machine that projects a population year by year by age. Chapter 2 explains the total fertility rate and where the "2.1" replacement level comes from. Chapter 3 looks at how postponing births makes a period figure look low even when each woman has just as many children over her life. Chapter 4 covers population momentum. Chapter 5 traces the stages of the demographic transition and why fertility falls with income and education. Chapter 6 looks at why East Asia has fallen to the lowest levels in the world. Chapter 7 measures how much pro-natal policies actually achieve. Chapter 8 shows how ageing changes dependency ratios and pension arithmetic. Chapter 9 explains why forecasts from different agencies disagree. Chapter 10 is the frontier, and Chapter 11 gives you five questions to ask when reading any piece of population news. {.lead}

This essay was written by AI. Every model is a scaled-down toy: the "country" on this page is a synthetic population computed by the model itself, not any real country; real-world numbers are rounded approximations written from the author's existing knowledge without opening each primary source during drafting, dated, and awaiting verification. Having children is deeply personal, and population policy is often contested; this essay covers only mechanisms and evidence—**it does not argue how many people a country ought to have, nor how many children anyone ought to have.** Pension balance equations, demographic dividends, and survival curves are handled by other essays on this site and are only touched on briefly here with links. {.note}

## How to Read a Population Pyramid {#ch1}

::: strings
toc: Population pyramids
:::

A population pyramid is a country's archive of decades of births and deaths: each bar is the people born in the same year who are still alive today. A narrow base means fewer recent births; a wide top means people are living longer. Today's shape already writes most of the script for the next few decades. {.law}

Line up everyone in a country by age—men on the left, women on the right, age 0 at the bottom, stacked one year at a time—and you get a population pyramid. It is called a pyramid because for most of human history it literally had that shape: lots of children, with some dying at every step up, growing narrower toward a pointed top.

Today many countries' "pyramids" no longer look like pyramids. Take China: the chart carries several unmistakable scars. The cohorts born in 1959–1961 are visibly indented—the gap left by fewer births and higher deaths during the famine. Immediately above them, starting in 1962, is a wide bulge where more than twenty million babies were born each year, peaking near thirty million. At the very bottom, the bars narrow sharply again: births in 2023 were about nine million, less than a third of the peak years. Those bars move up one row every year: today's bulge in its fifties is tomorrow's retiring cohort in its sixties. **A pyramid is not a still photograph; it is a column on the march.**

::: diagram dg-pyramid keys=dg.pyramid
cap: Fig. 1 Three classic shapes of a population pyramid: a "pyramid" with high births and early deaths; a "bell" near replacement fertility where cohorts are roughly equal; and an "urn" with falling births and a narrowing base. Schematic, not to scale.
aria: Schematic: three population pyramids side by side—the first wide at the bottom and pointed at the top, the second nearly uniform in width and tapering at the top, the third narrower at the bottom than in the middle
a: Expanding
b: Stationary
c: Contracting
ta: High births, young
tb: Replaces itself
tc: Narrowing base
m: Male
f: Female
:::

The method demographers use to project future populations is simply marching that column forward one year at a time, called the **cohort-component method**. It has only three rules. First, everyone at each age grows one year older next year, minus a fraction who die according to that age's mortality rate. Second, women aged 15–49 give birth to new 0-year-olds according to each age's fertility rate, split roughly 105 boys to 100 girls. Third, add immigrants and subtract emigrants. Forecasts by the UN and national statistical offices all share this skeleton; they differ in what they assume for future fertility, mortality, and migration.

Below is one such machine. It projects a synthetic country starting from a long-standing regime of "3 children per woman and life expectancy at birth of 65 years," with a total population of 100 million. From year 0 onward, fertility jumps to the rate you set, and life expectancy moves smoothly over 40 years to the level you set. The mortality schedule is a simplified curve (with the [[how-long-will-the-money-last#ch6|Gompertz law]] in old age from the survival-curves essay), and childbearing is centred around age 29.

::: lab ch1-model
model.title: Projecting a population year by year by age
model.how: Drag total fertility from year 0, eventual life expectancy, and annual net migration (per 1,000), then drag "View year" to watch the pyramid on the left reshape itself; on the right is total population over time, with the grey outline showing year 0.
ctl.tfr: Total fertility rate
ctl.e0: Life expectancy
ctl.mig: Net migration
ctl.year: View year
cv.aria: Left: population pyramid for the selected year, males on the left and females on the right, grey outline for year 0; Right: total population curve over 100 years marking the peak
cv.m: Male
cv.f: Female
cv.age: Age
cv.pop: Total population (M)
cv.yr: Year
cv.peak: Peak
cv.now: Selected year
read.peak: Peak population
read.tpeak: Peak reached in
read.pop: Population in year
read.s65: Share aged 65+
read.med: Median age
read.b: Births (vs. year 0)
say.grow: Year {y}: population {pop}, still above year 0. Fertility fell long ago, but the people having children now belong to the larger past cohorts. Aged 65+ is {s65}.
say.fall: Year {y}: population {pop}, after peaking at {peak} in {tp} and declining since. Median age {med}; aged 65+ is <em>{s65}</em>.
say.flat: Year {y}: population {pop}, with no peak reached by this year—total population is still rising. Aged 65+ is {s65}.
:::

The starting country is very young: its median age is only {=ch1.med0} years, children under 15 make up {=ch1.s014}%, and people aged 65 and over are just {=ch1.s65}%. In year 0, fertility drops from 3 to 1.2—a sixty percent cut—yet total population does not turn around. Instead it keeps growing for {=ch1.tpeak} years, peaking at {=ch1.peak} million before declining. After that it shrinks faster and faster, leaving only {=ch1.y100} million by year 100. Births drop immediately: in the year fertility falls, births drop to {=ch1.b1}% of year 0, bounce slightly as the wide cohorts pass through peak childbearing ages, and fall to {=ch1.b40}% of year 0 by year 40. By year 50, the median age rises to {=ch1.med50} years, and the 65+ share reaches {=ch1.s65_50}%.

There is no special "inertia" rule programmed into this machine, and nothing artificially delays the decline for thirty years. The lag comes entirely from the pyramid itself: in year 0, the country has a huge wave of people entering childbearing age, so even at low fertility per woman, sheer numbers keep total births high for a while, while rising life expectancy slows down deaths. Only after that wide cohort moves past childbearing age do births truly collapse, and only later still do deaths outnumber births so total population begins to fall. Chapter 4 unpacks this mechanism in detail.

Drag net migration up to 5 per 1,000 and the peak is pushed later and higher; drag it negative and the peak arrives sooner. Migration is the only force that can alter a country's age structure within just a few years, because migrants are mostly young adults in their twenties and thirties. Chapter 9 comes back to it.

In this machine fertility jumps instantaneously in year 0, whereas real declines take ten or twenty years; the age schedules of fertility and mortality are fixed, women live 5 years longer than men, migrants adopt local fertility immediately, and fertility does not feed back from population size. It proves just one thing: **much of the next few decades of population change is already locked into today's age structure.** {.take}

## Total Fertility Rate and 2.1 {#ch2}

::: strings
toc: TFR and 2.1
:::

The total fertility rate asks: if a woman lived through her entire life bearing children at this year's age-specific birth rates, how many children would she have? For one generation to exactly replace itself in a low-mortality country, that number is about 2.1—the extra 0.1 makes up for slightly more boys being born than girls and the small share of girls who do not reach childbearing age. {.law}

News stories routinely mix three numbers: births, birth rate, and fertility rate. **Births** is how many babies were born in a year; the **crude birth rate** divides births by total population, usually per 1,000 people. Both are shaped by the age structure: a country full of young adults can have lots of births even if each woman has few children. To measure childbearing behaviour without age-structure distortion, demographers use the **total fertility rate** (TFR).

The arithmetic is simple: add up this year's birth rate for 15-year-old women, 16-year-old women, and so on up to age 49. For instance, if 100 women aged 30 had 10 babies this year, the age-30 fertility rate is 0.1; summing those 35 single-year rates gives the TFR. It describes a hypothetical woman who experiences today's age-specific rates at every age of her life. It is not the lifetime total of any real cohort of women—a distinction that becomes crucial in Chapter 3.

::: diagram dg-tfr keys=dg.tfr
cap: Fig. 2 Total fertility rate adds up the birth rates at every age: each bar is the average number of children born this year per woman of that age, and the sum of all bars is the TFR. Schematic, not to scale.
aria: Schematic: a row of bars from age 15 to 49, tallest in the middle and low at both ends, with text at top right noting that summing all bars equals the total fertility rate
x: Mother's age →
y: Births per woman per year at this age
sum1: Sum all bars
sum2: = TFR
a15: 15
a30: 30
a49: 49
:::

Why is replacement 2.1 rather than 2? Because whether a generation replaces itself depends on **daughters**. Out of every 100 babies, only about 49 are girls (the biological sex ratio at birth is roughly 105 boys per 100 girls), and a small fraction of girls die before reaching childbearing age. Combining both gives the **net reproduction rate** (NRR): the average number of daughters born per woman who survive to childbearing age. When NRR = 1, the population neither grows nor shrinks in the long run; below 1, each generation is smaller than the one before.

::: diagram dg-replace keys=dg.replace
cap: Fig. 3 Why 2.1: 100 women have 210 children, of whom about 102 are girls and about 100 survive to childbearing age, replacing the original 100 women. Approximation for low-mortality countries, schematic.
aria: Schematic: four boxes linked in a loop—100 women, have 210 children, about 102 are girls, about 100 survive to age 29, arrow returning to start
w: 100 women
k: 210 children
g: ~102 girls
s: ~100 reach age 29
srb: 5% more boys than girls
die: Few die young
:::

::: lab ch2-model
model.title: How much of a generation replaces itself
model.how: Drag the total fertility rate, life expectancy at birth, and sex ratio at birth (boys per 100 girls) to watch the bars: 100 women, their daughters, granddaughters, and great-granddaughters. Read off the replacement level under that mortality and sex ratio.
ctl.tfr: Total fertility rate
ctl.e0: Life expectancy
ctl.srb: Sex ratio at birth
cv.aria: Four bars showing 100 women, their daughters, granddaughters, and great-granddaughters, with a horizontal line marking 100
cv.gen0: This gen
cv.gen1: Daughters
cv.gen2: Granddaughters
cv.gen3: Great-granddaughters
cv.line: Replace self
read.nrr: Net reproduction rate
read.rep: Replacement level
read.s30: Girls reaching 29
read.cent: Population in 100 yrs
read.half: Time to halve
say.down: Every 100 women leave only {d1} daughters reaching childbearing age, and <em>{d2}</em> granddaughters. At this mortality and sex ratio, replacement is {rep}.
say.up: Every 100 women leave {d1} daughters reaching childbearing age and <em>{d2}</em> granddaughters, so each generation grows. Replacement is {rep}.
:::

The default settings resemble China today: TFR 1.0, life expectancy 80, sex ratio 105. The net reproduction rate is only {=ch2.r0}: every 100 women leave about {=ch2.d1} daughters who survive to motherhood, and only {=ch2.d2} granddaughters. At this mortality, replacement is {=ch2.rep}—indeed right around 2.1. Drag TFR down to 0.72, roughly South Korea in 2023, and the NRR is {=ch2.r0k}: one generation shrinks to about a third, and after two generations 100 women have only {=ch2.d2k} granddaughters; if held there, the population halves roughly every {=ch2.halfk} years.

Drag life expectancy down to 35—typical of many countries before the mid-twentieth century—and replacement rises to {=ch2.rep35}: a woman then had to bear more than three children just to leave one daughter alive to motherhood. That is why in eras when families had five or six children, populations did not explode as fast as naive arithmetic suggests. Drag the sex ratio to 115, seen in some countries at the height of sex-selective abortion (China's was around 1.2 in the 2000s and about 1.11 in the 2020 census), and replacement rises to {=ch2.repsrb}: extra boys do not bear children, so the same TFR yields fewer daughters.

An NRR below 1 means each generation shrinks in the long run, **not that total population is already falling today**. In Chapter 1, after fertility dropped to 1.2, total population still grew for thirty years. How long "the long run" takes depends on age structure, which is Chapter 4.

This calculation assumes age-specific fertility and mortality stay constant forever with no migration. Real TFRs move every year and countries experience migration; NRR is a conditional statement—"if things stayed like this"—not a forecast. {.take}

## Postponing Births Makes the Numbers Look Temporarily Low {#ch3}

::: strings
toc: Tempo effect
:::

If people simply have their children a few years later, the same number of births gets spread over more calendar years, pushing period TFR down even if no woman has fewer children over her lifetime. This is the tempo effect; once postponement stops, the number bounces partly back. {.law}

Imagine a country where women used to have children at an average age of 26, and then more go to college, graduate school, and work for several years before marrying, pushing the mean age at childbearing back by a few months each year until it reaches 29 twenty years later. Suppose every woman still has 1.8 children over her lifetime—not one fewer. What is the measured TFR each year during those twenty years?

Not 1.8, but lower. Think of an extreme case: if everyone in a given year decided "we'll wait until next year," births that year would be zero and period TFR would be zero, even though nobody cut their lifetime family size. Slower postponement does the same thing, just spread out. Period TFR takes a cross-section of all ages in a single year; when people are postponing, fewer births land inside that year, so the cross-section drops.

Demographers split this into two parts: **quantum** (how many children a woman has over her life) and **tempo** (at what ages she has them). Bongaarts and Feeney (1998) gave a simple adjustment: if the mean age at childbearing rises by r years per calendar year, the tempo-adjusted TFR is roughly "observed TFR ÷ (1 − r)."

::: diagram dg-lexis keys=dg.lexis
cap: Fig. 4 A Lexis diagram: calendar year on the horizontal axis, age on the vertical. Each birth cohort of women traces a diagonal line, while one year's period count is a vertical slice. Postponing births shifts the childbearing segment upward along the diagonals, so any vertical slice catches fewer births. Schematic, not to scale.
aria: Schematic: a grid with year on the horizontal axis and age on the vertical, several diagonal lines representing birth cohorts with thick segments for childbearing years shifted higher on later cohorts, and one vertical line for a single calendar year
x: Calendar year →
y: Age
coh: Diagonal: one cohort
per: Vertical: one year's count
early: Earlier cohorts
late: Later cohorts
:::

The model below does not use that formula to compute period TFR. Instead, it places every birth of every cohort of women in time and shifts them later; each year's period TFR simply sums the births that land in that year. Then it applies the Bongaarts–Feeney formula to see how well it recovers each woman's lifetime total.

::: lab ch3-model
model.title: Same lifetime births, lower period rate
model.how: Drag how fast the mean age at childbearing rises each year, how many years postponement lasts, and lifetime births per woman. Gold is period TFR, the dashed line is completed fertility per cohort, and the cyan dotted line is the Bongaarts–Feeney adjusted rate.
ctl.r: Yearly shift
ctl.d: Duration
ctl.cf: Lifetime births
cv.aria: Line chart over years: gold shows period TFR dipping during postponement and recovering afterward; grey dashed line shows completed cohort fertility; cyan dotted line shows the adjusted rate
cv.x: Year (postponement starts at year 0)
cv.y: Births per woman
cv.period: Period TFR
cv.cohort: Lifetime births
cv.bf: Adjusted
read.low: Period TFR during shift
read.cf: Lifetime births
read.bf: Adjusted (mid-shift)
read.age: Mean age at birth
read.lost: Births shifted out
say.main: During the {d} of postponement, period TFR drops to <em>{low}</em> even though each woman still has {cf} children; adjusted rate is {bf}. Mean age shifts from {a0} to {a1}.
say.none: No postponement: period TFR equals lifetime births per woman, {cf}.
:::

With the defaults, each woman has {=ch3.cf} children over her life, and mean age at childbearing rises by 0.15 years per year for 20 years, from around 26 to 29. Throughout those 20 years, measured period TFR is only {=ch3.low}, which is 1.8 × (1 − 0.15)—yet every single cohort in the model still averages {=ch3.cf} births. Applying Bongaarts–Feeney at year 10 gives {=ch3.bf}, nearly recovering the true quantum. Once postponement stops, period TFR immediately returns to {=ch3.cf}.

There is a subtler consequence too: over those 20 years, fewer babies are born each year—adding up to {=ch3.lostyr} full years' worth of births. Those births were postponed rather than cancelled, yet the calendar marched on and the cohorts born during those years are genuinely smaller. Postponement itself trims population size: even with 1.8 children each, a society bearing them at 30 instead of 26 spaces generations further apart, growing slower and shrinking slower.

Tempo effects are common in the real world. In the 1990s, Italy and Spain saw period TFR fall near 1.2, and tempo adjustment added several tenths of a child; in East Asia over the past two decades, mean age at childbearing has risen rapidly—first-time mothers in South Korea now average around 33. Still, the adjustment is no panacea: it assumes all ages shift equally, whereas real postponement often means some women end up having no children or fewer; when postponement stops, period TFR usually rebounds less than the formula suggests because quantum has fallen too. **Tempo explains part of low fertility, not all of it.**

In this model, postponement starts and stops abruptly at a constant speed, shifts every age equally, and leaves lifetime births untouched. Real postponement varies by age and cohort, and later childbearing lowers biological fecundity, so "just waiting" and "having fewer" often happen together. {.take}

## Momentum: People Already Born Set the Next Thirty Years {#ch4}

::: strings
toc: Population momentum
:::

Even if a country with many past births sets fertility to exact replacement tomorrow, its population will still grow for decades because so many people are just entering childbearing age. The reverse holds too: a country with long-standing low fertility will keep shrinking for decades even if it returns to replacement. This is population momentum. {.law}

China's TFR fell below 2.1 in the early 1990s, yet its total population kept rising until around 2021, recording its first drop in decades in 2022—a gap of about thirty years. Japan's TFR fell below replacement in the mid-1970s, yet its population did not peak until around 2008, an even longer lag. Rising life expectancy explains part of both delays, but the bigger piece is age structure: a recently high-fertility country has many young adults and few elderly, so births exceed deaths by a wide margin until those large young cohorts age through childbearing and into old age.

::: diagram dg-momentum keys=dg.momentum
cap: Fig. 5 Where momentum comes from: once fertility drops to replacement, the wide past cohorts are still moving up; as they reach childbearing age, high numbers offset low fertility per woman; decades later the pyramid becomes a uniform "column" taller than the original pyramid. Schematic, not to scale.
aria: Schematic: on the left a wide-based pyramid; in the middle the same population decades later with the bulge shifted to the middle; on the right a tall uniform rectangle larger in area than the original pyramid
a: Just hit 2.1
b: Bulge at childbearing
c: Final: flat
arr: Decades
:::

Demographer Nathan Keyfitz (1971) first worked this out cleanly: if a steadily growing population drops its fertility to replacement overnight, how much larger is its final stationary size than its starting size? His approximation needs only a few numbers: initial birth rate, life expectancy, initial growth rate, mean age at childbearing, and net reproduction rate. The model below does not use his formula—it runs the Chapter 1 age-by-age machine directly and compares the result against his approximation.

::: lab ch4-model
model.title: How far population still moves after hitting replacement
model.how: Drag "Initial fertility" and life expectancy. The country starts as a stable population at that fertility rate; in year 0 fertility jumps to exact replacement. Watch where the gold line settles: above 100 is positive momentum, below 100 is negative momentum.
ctl.tfr0: Initial fertility
ctl.e0: Life expectancy
cv.aria: Curve of population over years starting at 100 and settling at a new level, with a dashed line at 100
cv.x: Years (replacement starts at year 0)
cv.y: Population (start = 100)
cv.start: Start
cv.end: Final level
read.rep: Replacement level
read.m: Final / start
read.kf: Keyfitz approximation
read.t90: 90% of change in
read.u15: Under-15 share at start
say.pos: Starting at {tfr0} children per woman: after dropping to replacement ({rep}), population still grows to <em>{m}</em> of its start, taking {t90} to cover 90% of the climb.
say.neg: Starting at {tfr0} children per woman: even if fertility returns to replacement ({rep}), population still shrinks to <em>{m}</em> of its start, taking {t90} to cover 90% of the drop.
say.zero: Starting near replacement: population barely moves.
:::

The default country starts at 3 children per woman and life expectancy 75, with {=ch4.u15}% of its people under 15. In year 0, fertility drops to replacement ({=ch4.rep}) for that mortality, so every generation thereafter just replaces itself—yet total population still grows by roughly a third, settling at {=ch4.m} times its starting size and taking {=ch4.t90} years to complete 90% of the rise. Keyfitz's formula estimates {=ch4.kf}×, within ten percent of the simulation; the small gap comes from the formula's approximation and discrete single-year steps.

Drag initial fertility down to 1.3 and momentum flips sign: a country with long-standing low fertility has few young people and many middle-aged adults, so even if every woman bore {=ch4.rep} children starting tomorrow, population would still fall to {=ch4.mneg} times its starting size—losing more than a third. That is the second half of our opening question: **why populations are so hard to turn back up.** Not only is getting fertility back to 2.1 difficult (Chapter 7 shows no long-low-fertility country has managed it), even if it happened, the narrowed base would take decades to refill.

Momentum means the same thing for policy in both directions: effects arrive slowly. When a high-fertility country adopts family planning, population keeps rising for decades; when a low-fertility country boosts births, even instant success takes twenty years to expand the workforce—and in the meantime, those extra children have to be supported. Researchers estimated that roughly half of developing-world population growth projected from the 1990s came from momentum rather than "high desired fertility" (Bongaarts, 1994).

In this model, fertility jumps to replacement in a single year with constant mortality and zero migration; real transitions are gradual and coincide with rising life expectancy, so real momentum combines with both. Both Keyfitz's formula and this model assume a stable starting population; real pyramids with bulges and notches like China's or Japan's must be projected year by year. For how surnames end when families have few children, see [[why-so-many-people-share-a-surname#ch3|Why Do So Many People Share a Surname?, chapter 3]]. {.take}

## The Demographic Transition: Mortality Falls First, Fertility Follows {#ch5}

::: strings
toc: Demographic transition
:::

Almost every country has walked the same road: first mortality falls and population surges; decades later fertility follows and growth slows. Fertility falls for several mutually reinforcing reasons: children are far more likely to survive, raising a child costs more, women's time becomes more valuable, contraception becomes accessible, and norms about family size shift. {.law}

Two centuries ago, women almost everywhere bore five or six children, yet populations grew slowly because roughly half of all children died before adulthood. Plugging life expectancy 30 into Chapter 2's model gives a replacement level of {=ch5.rep30}: a woman had to bear nearly four children just to keep the population flat. Then—first in northwestern Europe, later worldwide—better nutrition, clean water, vaccines, and antibiotics pushed mortality down while fertility stayed high. Setting Chapter 2's model to life expectancy 70 and 6 children per woman yields annual growth of {=ch5.g70}%, doubling population roughly every {=ch5.dbl70} years. Several African and Middle Eastern countries grew at that pace in the second half of the twentieth century.

Decades later, fertility began to fall. Demographers call this sequence the **demographic transition**, typically divided into four stages: high births and high deaths (slow growth); falling deaths and high births (rapid growth); falling births (slowing growth); and low births with low deaths (slow growth again). Many countries today have entered a "fifth stage" absent from the original theory: sustained sub-replacement fertility and population decline.

::: diagram dg-transition keys=dg.transition
cap: Fig. 6 The demographic transition: mortality (red) falls first and birth rates (gold) follow later; the gap between the two lines is population growth, whose width and duration determine how many times the population multiplies. On the right is the fifth stage some countries have entered, where births fall below deaths. Schematic, not to scale.
aria: Schematic: time on the horizontal axis, a red line and a gold line starting high, the red line dropping first and the gold line dropping later with shaded growth between them, and finally the gold line falling below the red line
x: Time →
y: Births / deaths per 1,000 per year
b: Birth rate
d: Death rate
gap: Growth
s1: I
s2: II
s3: III
s4: IV
s5: V
:::

This path differs from biological populations. Bacteria or deer slow down as resources run out—the "carrying capacity" of [[logistic-growth#step2|logistic growth]], covered in [[population-ecology|population ecology]]. Human fertility falls as people **grow richer**: food is plentiful and incomes rise, yet people have fewer children. Economists and demographers point to several overlapping explanations.

**More children survive.** When child mortality is high, bearing extra children acts as insurance; once children reliably survive, parents need fewer births to reach their desired family size. Mortality decline almost always precedes fertility decline, though the lag ranges from a decade to several decades.

**Each child costs more, and investing in each pays off more.** Economist Gary Becker called this the "quantity–quality trade-off": as returns to education rise, parents prefer fewer children and spend more on each. Urbanisation turns children from farm helpers into students who require years of schooling. Housing is another major bill: in a city, one more child often means one more bedroom—see [[why-housing-costs-so-much#ch5|Chapter 5 of "Why Housing Costs So Much"]].

**Women's time becomes more valuable.** The largest cost of raising a child is often not money but time—chiefly the mother's time. The higher a woman's education and wages, the more income she foregoes by stepping out of work, the **opportunity cost**. Administrative data from Denmark show that after a first child, mothers' earnings remain roughly 20% lower than fathers' over the long run (Kleven, Landais, and Søgaard, 2019), while fathers' earnings barely budge.

**Contraception gets easier, and desired family size itself changes.** Modern contraception brings actual births closer to desired births. Yet cross-country comparisons show that most variation in fertility across countries reflects differences in *desired* family size (Pritchett, 1994), so handing out contraceptives alone rarely drives fertility down unless desires shift too. Desires are shaped by peers and media: regions in Brazil receiving soap operas depicting small families saw faster fertility declines (La Ferrara, Chong, and Duryea, 2012). In Iran, TFR fell from around 6 in the late 1980s to around 2 by 2000 even when per-capita income was modest.

::: diagram dg-costs keys=dg.costs
cap: Fig. 7 Why fertility follows mortality downward: several forces act together and reinforce one another. Schematic, not to scale.
aria: Schematic: centre box reading "Desired births → actual births" with five boxes pointing to it: fewer child deaths, higher returns to education, dearer women's time, easier contraception, and changing norms and peers
c: Desired → actual births
a1: Fewer child deaths
a2: Costlier education
a3: Dearer female time
a4: Easier contraception
a5: Norms & peers: ideal size shifts
:::

For most of the twentieth century, all these forces pointed the same way: richer countries with more educated, employed women had fewer children. Today, among rich countries, that cross-country correlation has flipped. In the 1980s, rich countries with high female employment had lower fertility; by the 2000s, Nordic countries and France—with high female employment—had *higher* fertility than southern Europe and East Asia (called a "new era in the economics of fertility" by Doepke, Hannusch, Kindermann, and Tertilt, 2023). Their explanation: when childcare is accessible, fathers share housework, and workplaces accommodate parents, mothers' opportunity cost falls and work and children are no longer mutually exclusive. Even that explanation faces a puzzle after the sharp post-2010 Nordic fertility drop, which Chapter 7 examines.

All these explanations describe averages. In real life, some people want children and lack a partner, some cannot due to health or age, and some never want children. Surveys in low-fertility countries consistently find a "fertility gap": people's stated ideal family size (often near two) exceeds actual births, for reasons that vary across societies. Births and ages also explain most of today’s change in the size of the world’s religions; see [[how-religions-spread#ch9|Major World Religions, chapter 9]]. {.take}

## Why East Asia Fell to the Lowest in the World {#ch6}

::: strings
toc: East Asia's ultra-low fertility
:::

Several East Asian societies have pushed fertility to the lowest levels ever recorded: South Korea around 0.7 to 0.8, Taiwan below 0.9, mainland China around 1, Singapore below 1, and Japan around 1.2. They share fierce educational competition, expensive housing, long working hours, childcare and housework falling mainly on women, and childbearing occurring almost exclusively within marriage. {.law}

Demographers call a TFR below 1.3 "lowest-low fertility." It first appeared in southern and eastern Europe in the 1990s (Kohler, Billari, and Ortega, 2002), when some thought it was merely a temporary tempo dip. East Asia later pushed the record below 1 and kept it there for years.

::: diagram dg-eastasia keys=dg.eastasia
cap: Fig. 8 Total fertility rates across selected societies, approximate values around 2023 (rounded from memory, awaiting verification). Dashed line marks the 2.1 replacement level for low-mortality countries.
aria: Bar chart: TFR for South Korea, Taiwan, Singapore, mainland China, Japan, Italy, the United States, and France, ranging from about 0.7 to 1.7, with a dashed line at 2.1
kr: South Korea
tw: Taiwan
sg: Singapore
cn: China
jp: Japan
it: Italy
us: US
fr: France
rep: Replacement 2.1
:::

Breaking down East Asia's low fertility usually yields one striking finding first: **the drop is driven mainly by fewer people marrying, not married couples having far fewer children.** Japanese surveys show that couples married for ten-plus years averaged around 2 children for decades (slipping toward 1.9 recently), while the share never marrying or marrying late climbed steadily. In East Asia, births outside marriage account for only a few percent of all births, compared with roughly half in France and the Nordic countries. Where marriage is practically a prerequisite for childbearing, falling marriage rates pull fertility straight down.

Why are people marrying later or not at all? Researchers point to several overlapping factors, though they weight them differently.

**An educational arms race.** In South Korea, Taiwan, and major Chinese cities, which school a child enters heavily shapes future earnings, pushing parents to pour vast money and hours into tutoring. In Chapter 5's terms, the required "quality" per child is so high that "quantity" gets squeezed to one—or zero.

**Housing and working hours.** In Seoul, Shanghai, and Taipei, housing prices stand far above young adults' incomes, and owning a home is widely treated as a precondition for marriage. Long workdays and long commutes leave little time for raising children.

**Division of housework and childcare.** Australian demographer Peter McDonald (2000) proposed what is often called **gender equity theory**: when women gain equal access to education and jobs outside the home, yet still shoulder most housework and childcare inside it, many delay or forgo childbearing. East Asian women match or exceed men in education, while men's time spent on housework ranks near the bottom among rich economies.

**Can low fertility lock itself in?** Lutz, Skirbekk, and Testa (2006) proposed a "low-fertility trap" hypothesis: smaller cohorts grow up to become smaller cohorts of potential parents; seeing only one-child or childless families around them shrinks people's "ideal family size"; and rising aspirations outpace real income growth, prompting further delay. Each of the three mechanisms has some supporting evidence, but whether they truly lock fertility in remains unresolved.

Mainland China has an additional chapter of history: **family planning policy**. Two questions are easy to conflate: how fertility fell, and how much of that fall came from the policy. China's TFR dropped from near 6 in 1970 to under 3 by 1978—*before* the one-child policy, introduced in 1979 and applied nationwide from 1980—largely under the 1970s "later, longer, fewer" campaign and expanded family-planning services. After 1980, the one-child rule was enforced strictly in cities, while many rural areas allowed a second child if the first was a girl. Scholars disagree on the policy's exact share: official statements once claimed "400 million births averted," while demographers (such as Wang, Cai, and Gu, 2013) noted that Thailand and Iran fell from 5–6 to around 2 without similar mandates, implying a much smaller counterfactual gap; other studies argue strict 1980s–1990s enforcement pushed fertility noticeably below peer countries. Both sides agree the policy left behind a skewed sex ratio at birth and a generation of only children.

When the universal two-child policy took effect in 2016, annual births rose to about 17.86 million—over a million more than in 2015—and then declined year after year. Three-child permission arrived in 2021; births were roughly 9.02 million in 2023 and 9.54 million in 2024 (a Year of the Dragon, which some families favour). That brief bump followed by continued decline looks just like Chapter 3's pattern of timing moving before quantum: families who had wanted a second child but were blocked concentrated their births into the first year or two.

Every factor listed here has supporting studies—and counterexamples: housing and tutoring pressures differ between Taiwan and South Korea, yet both have similarly ultra-low fertility; married couples in Japan have more children than in South Korea. Which factor matters most likely varies by society. This chapter lines up the leading explanations rather than ranking them. For whether only children really have different personalities, see [[does-birth-order-shape-personality#ch8|Does Birth Order Affect Personality?, chapter 8]]. {.take}

## How Much Pro-Natal Policies Achieve {#ch7}

::: strings
toc: Pro-natal policies
:::

Policies can move fertility, but in already low-fertility countries they do not move it much: a well-designed, sustained package is estimated to raise TFR by roughly 0.1 to 0.2. One-off cash bonuses usually shift *when* people have babies before changing *how many* they have—and the latter effect is much smaller. {.law}

The easiest mistake in evaluating a pro-natal policy is looking at the first year or two after launch: births jump, and commentators declare success. Chapter 3's model already showed why period TFR spikes when births are brought forward even if lifetime births barely budge. Measuring true impact requires tracking how many children a cohort has over its entire life, which takes over a decade.

The model below is the same birth-shifting engine from Chapter 3, run in reverse. A policy starts in year 0 and lasts for several years: it pulls some later births earlier (up to an advance you set, ramping in over 3 years and fading over 3 years after the policy ends) while also adding extra births per woman during the policy window (also set by you). Real-world data give no consensus split between those two knobs, so they are your assumptions, not the model's prediction.

::: lab ch7-model
model.title: A policy: first earlier births, then slightly more births
model.how: Drag how many "extra births" the policy adds to period TFR while active, how many years it pulls births forward, and how long it lasts. Gold is period TFR; the grey dashed line is the 1.3 baseline without policy. Watch the spike, plateau, post-policy dip, and lifetime gain per cohort.
ctl.q: Extra births
ctl.a: Pull forward
ctl.d: Duration
cv.aria: Line chart over years: gold shows period TFR spiking at launch, settling to a plateau, dipping below baseline when the policy ends, and returning to baseline; grey dashed line shows baseline
cv.x: Year (policy starts at year 0)
cv.y: Period TFR
cv.base: Without policy
cv.on: Policy active
read.hi: Peak
read.plat: Plateau
read.lo: Post-policy trough
read.best: Max lifetime gain
read.ratio: Peak jump / lifetime gain
say.main: At launch, period TFR spikes to <em>{hi}</em>, settles to {plat}, and dips to {lo} after the policy ends. Yet the cohorts benefiting most only gain {best} children over their lives—the initial jump is {ratio} that gain.
say.none: No policy effect: TFR stays flat at 1.3.
:::

At the defaults, baseline lifetime fertility is 1.3, and the policy pulls births forward by up to 0.4 years while adding 0.05 to TFR for 8 years. Immediately upon launch, period TFR jumps to {=ch7.hi}—a gain of {=ch7.up}—before settling down to {=ch7.plat} three years later. When the policy ends, the births already pulled forward leave a hole, dropping period TFR to {=ch7.lo}, below the no-policy baseline. The cohorts who benefit most end up with only {=ch7.best} extra children over their lifetimes—even less than the 0.05 annual boost, because only part of their childbearing years overlap the policy. The initial spike is {=ch7.ratio} times the actual lifetime gain.

That is why researchers evaluating pro-natal policies watch three things: whether the jump occurs only in the first year or two; whether rates dip when the policy expires or weakens; and how many children a cohort ends up having overall. Judged by that standard, the real-world evidence looks like this.

### Held up {#h.held .sub3}

- <span class="tag h">Held up</span> **Cash shifts timing and adds a small quantum gain.** Quebec introduced newborn cash grants in 1988—up to about C$8,000 for a third child—and studies estimate fertility rose roughly 10% on average, and over 20% among families eligible for the top tier (Milligan, 2005). Spain paid €2,500 per birth starting in 2007, raising births by roughly 6% (partly via fewer abortions); when cancelled in 2010, births fell accordingly (González, 2013 and follow-up work). {#l1}
- <span class="tag h">Held up</span> **Parental leave and childcare speed up subsequent births.** When Austria extended paid parental leave from one year to two in 1990, affected mothers became noticeably more likely to have another child within the next few years (Lalive and Zweimüller, 2009); Norwegian municipalities expanding childcare slots faster also recorded higher completed fertility (Rindfuss et al., 2010). Long-run effect sizes vary substantially across studies. {#l2}

### Smaller or conditional {#h.cond .sub3}

- <span class="tag m">Conditional</span> **France and the Nordics.** France long combined generous family allowances, family-splitting taxation, and widespread childcare, keeping TFR near 2 around 2010—among Europe's highest; the Nordic dual-earner model kept Sweden and Norway near 1.9. Yet after 2010, Nordic fertility dropped to 1.3–1.5 (steepest in Finland) without major policy rollbacks, and France slid toward 1.6. Good policies likely keep rates higher than they would otherwise be, without making them immune to decline. {#l3}
- <span class="tag m">Conditional</span> **Hungary.** From the 2010s, Hungary raised family-policy spending sharply (to roughly 5% of GDP by government accounting, including tax breaks, birth-linked loan forgiveness, and housing subsidies). TFR rose from about 1.23 in 2011 to roughly 1.6 in 2021, before easing back to around 1.4 in 2024. Researchers still debate how much came from more marriages and earlier births versus larger completed families. {#l4}
- <span class="tag m">Conditional</span> **Russia's "Maternity Capital."** Launched in 2007, this programme gave a substantial voucher for housing or education upon a second birth. Second-order births climbed markedly; studies find some genuine quantum increase alongside a large timing shift. {#l5}

### Did not show expected effect {#h.fail .sub3}

- <span class="tag l">Not seen</span> **South Korea.** Since 2006, South Korea has rolled out successive five-year plans spending hundreds of trillions of won cumulatively (counts vary by definition), yet TFR fell from around 1.1 in the mid-2000s to roughly 0.72 in 2023. That does not mean the spending had zero effect—without it, fertility might have fallen even lower—but it shows subsidies have limited reach when education, housing, work, and marriage norms all push the other way. {#l6}
- <span class="tag l">Not seen</span> **Singapore and Japan.** Singapore introduced its "Baby Bonus" in 2001 and Japan launched multiple "Angel Plans" from the 1990s; neither country has returned above 1.5 since. {#l7}

Most reviews of this literature reach a modest conclusion (for example, Gauthier, 2007): cash, leave, and childcare all show small positive effects, with childcare and leave outlasting one-off cash; a comprehensive package may lift TFR by roughly 0.1 to 0.2 in the long run; and no low-fertility country has returned to replacement through policy alone.

Every such evaluation faces the same hurdle: we never observe the counterfactual without the policy. Policies are usually launched when fertility is already low or falling, alongside shifting business cycles, housing markets, and marriage norms. Separating "earlier" from "more" in the model highlights why real data struggle to untangle them. {.take}

## Getting Older: Dependency Ratios and Pensions {#ch8}

::: strings
toc: Ageing and pensions
:::

Fewer births raise the share of older people, and longer lives extend the years they draw pensions. In a pay-as-you-go pension funded by current workers, a society must either raise contribution rates, cut benefits, or raise the retirement age; demography puts that trade-off on the table before politics decides. {.law}

"Ageing" is usually tracked with two numbers. One is the share of people aged 65 and over: passing 7% marks an "ageing society," 14% an "aged society," and 20% a "super-aged society." Japan is near 30%, Italy around 24%, South Korea crossed 20% in late 2024, and mainland China stood just above 15% in 2024. The other is the **old-age dependency ratio**: retirees divided by working-age adults. It maps straight onto the pension ledger: how many workers stand behind each retiree.

::: diagram dg-dependency keys=dg.dependency
cap: Fig. 9 Reading dependency from a pyramid: slicing the population into children, working-age adults, and retirees; old-age dependency ratio = retirees ÷ working-age adults. Moving the retirement-age line up changes both groups. Schematic, not to scale.
aria: Schematic: a population pyramid sliced by two horizontal lines into children at the bottom, working age in the middle, and retirees at the top; right side shows the dependency ratio formula and up-down arrows beside the retirement-age line
kid: Children
work: Working (20–R)
ret: Retirees
line: Retirement age
f: Old-age dependency = retirees ÷ working-age adults
:::

A pay-as-you-go pension has no giant pot of saved money: contributions collected from today's workers pay today's retirees in the same year. Balancing the books is a single multiplication—contribution rate = replacement rate × old-age dependency ratio—derived along with retirement-age levers in [[can-a-country-go-bankrupt#ch6|Chapter 6]] and [[can-a-country-go-bankrupt#ch7|Chapter 7]] of "Can a Country Go Bankrupt?". This chapter takes the step omitted there: computing the dependency ratio directly from the population pyramid and watching it climb over decades. The model below is the same Chapter 1 machine, starting from the same young country.

::: lab ch8-model
model.title: Computing workers per retiree from the pyramid
model.how: Drag fertility, eventual life expectancy, and retirement age. Gold is the old-age dependency ratio at your chosen retirement age; the grey dashed line is retiring at 65. Readouts convert that into the required contribution rate assuming a 50% replacement rate (pensions equal half of wages).
ctl.tfr: Total fertility rate
ctl.e0: Life expectancy
ctl.r: Retirement age
cv.aria: Curves over years: gold shows old-age dependency ratio at the chosen retirement age and grey dashed shows retirement at 65, both rising over time
cv.x: Year
cv.y: Retirees per 100 working-age adults
cv.mine: Chosen retirement age
cv.r65: Retiring at 65
read.w0: Year 0: workers per retiree
read.w50: Year 50: workers per retiree
read.c0: Year 0 contribution rate
read.c50: Year 50 contribution rate
read.rneed: Retirement age needed in yr 50 to match yr 0
say.main: Retiring at {r}: in year 0 there are {w0} working-age adults per retiree, dropping to <em>{w50}</em> by year 50; paying half-wage pensions lifts the contribution rate from {c0} to {c50}.
:::

With the defaults—fertility 1.2, life expectancy rising to 82, and retirement at 65—year 0 has {=ch8.o0} people aged 65+ per 100 adults aged 20–64, or {=ch8.w0} workers per retiree. By year 50 that climbs to {=ch8.o50} per 100, leaving only {=ch8.w50} workers per retiree. At a 50% replacement rate, the required contribution rate jumps from {=ch8.c0}% to {=ch8.c50}%. Raising retirement age to 67 brings year 50 down to {=ch8.o67} per 100; keeping year 50 at year 0's ratio would require raising retirement all the way to age {=ch8.rneed}.

This echoes Chapter 7's lesson: no single lever is enough on its own. Raising retirement age helps, but takes a big jump; boosting fertility takes twenty years to reach the workforce (Chapter 4); migration can top up working-age numbers (Chapter 9); and raising productivity so each worker produces more sits outside the headcount equation altogether—see [[why-some-countries-got-rich#ch8|Chapter 8 of "Why Some Countries Got Rich"]]. Starting in 2025, China is phasing in higher statutory retirement ages over 15 years: men from 60 to 63, and women from 50 and 55 to 55 and 58.

Some researchers also note that "65 = old" is a fixed line, whereas 65-year-olds today are far healthier and live longer than 65-year-olds fifty years ago. Sanderson and Scherbov (2005) proposed measuring old age not by "years lived" but by "years remaining"—for example, counting people with fewer than 15 years of remaining life expectancy as old. By that yardstick, ageing looks substantially slower. Both measures are right and answer different questions: statutory pensions pay by calendar age (the first measure), while health and work capacity align closer to the second.

The model counts heads without tracking labour-force participation, wage levels, or benefit formulas; replacement is fixed at 50% with no prefunded reserves or general tax subsidies. Real pension systems blend several tiers; for how longevity risk itself is pooled, see [[how-long-will-the-money-last#ch7|Chapter 7 of "How Long Will the Money Last?"]]. {.take}

## Why Forecasts Keep Being Revised {#ch9}

::: strings
toc: Why forecasts differ
:::

The most reliable part of any population forecast is how people already alive will grow older; the least reliable part is how many people not yet born will arrive. Major agencies' world population forecasts diverge on one core assumption: whether already very low fertility rates will bounce back slightly. {.law}

The 40-year-olds of twenty years from now are already 20 today; aside from mortality and migration, their numbers are nearly known. Forecasts of elderly populations and retirees are therefore quite accurate. By contrast, the 0–19-year-olds of twenty years from now have not been born yet—their numbers depend entirely on fertility assumptions, and forty years out they become parents themselves. The longer the horizon, the heavier that assumption weighs.

Test it in Chapter 1's machine: from the exact same starting country and life expectancy, a TFR of 1.3 versus 1.6 yields {=ch9.y13} million versus {=ch9.y16} million by year 75—roughly thirty percent more people. A gap of 0.3 children looks modest within one generation, yet over two or three generations it amounts to a quarter of a country.

::: diagram dg-forecast keys=dg.forecast
cap: Fig. 10 Two world population forecasts: the UN World Population Prospects 2024 medium variant peaks around 10.3 billion in the mid-2080s before edging down; the IHME 2020 Lancet reference scenario peaks near 9.7 billion around 2064 and declines to about 8.8 billion by 2100. Approximations from memory, awaiting verification.
aria: Schematic: 2020 to 2100 on the horizontal axis, two curves starting near 8 billion—the UN curve rising to about 10.3 billion and flattening, the IHME curve peaking near 9.7 billion around 2064 and falling to about 8.8 billion
x: Year
y: World population (B)
t80: 8
t90: 9
t100: 10
un: UN 2024
ihme: IHME 2020
y20: 2020
y60: 2060
y00: 2100
:::

Where do the two differ? The UN extrapolates statistically from each country's own history and other countries' experience; earlier editions assumed low-fertility countries would gradually rebound toward 1.7, and recent revisions trimmed that rebound, pulling the global peak down from "still rising past 11 billion in 2100" to about 10.3 billion in the 2024 revision. IHME ties fertility to female educational attainment and met need for contraception, projecting that as education spreads, fertility falls lower and barely rebounds—giving an earlier, lower peak. Vienna's Wittgenstein Centre also models education and lands in between or toward the lower side.

How have forecasts fared historically? Decades-old UN projections of *world* population proved remarkably close in hindsight because country-level errors partly cancelled out; for individual countries—especially in East Asia—past forecasts repeatedly overestimated fertility. South Korea's statistical agency has revised its projections downward multiple times over the past decade—not from bad arithmetic, but because East Asia broke the old rule of thumb that fertility floors near 1.3.

Migration is the third variable and the hardest to predict because it depends on policy and conditions abroad. In Chapter 1's machine, setting net immigration to 5 per 1,000 per year keeps the TFR-1.2 country at {=ch9.mig} million in year 100—nearly unchanged from its start. In 2000, the UN published a "Replacement Migration" report calculating how many immigrants countries would need to keep total population or dependency ratios constant: keeping total population flat already required huge inflows, and keeping dependency ratios flat required numbers unrealistic for most countries.

Every population projection is a conditional statement: "if fertility, mortality, and migration follow these assumptions, population will look like this." It is never a guarantee. When reading a forecast, check its fertility assumption first, and see how far apart its high and low variants sit. {.take}

## Where the Frontier Stands (December 2026) {#ch10}

::: strings
toc: The frontier
:::

Recent data mostly point one way: low-fertility countries have fallen further, high-fertility countries are also declining, and only a handful show small upticks. Research at the frontier centres on three questions: whether ultra-low fertility will rebound, how much policy can shift it, and whether productivity and migration can offset the cost of ageing. {.law}

Below we separate established data and rules, results from plugging real readings into this essay's toy models, and active judgements or debates. Following this round's writing rule, the numbers in this chapter are drawn from the author's existing knowledge without opening primary files during drafting; items marked "to verify" especially need checking. National definitions vary, so rounded figures indicate direction and scale only.

### Established: data and rules {#h.est .sub3}

- <span class="tag h">Established</span> **South Korea's TFR fell to about 0.72 in 2023 and ticked up slightly to about 0.75 in 2024.** That was the first uptick in nine years, with roughly 240,000 births in 2024, linked to a post-pandemic rebound in marriages. Monthly birth counts in 2025 continued rising (<span class="tag r">to verify</span>), though still far below 1. {#e1}
- <span class="tag h">Established</span> **Japan recorded roughly 690,000 births among Japanese nationals in 2024—its first time under 700,000—with a TFR around 1.15,** both record lows. {#e2}
- <span class="tag h">Established</span> **Mainland China's population has declined continuously since 2022.** Annual births were about 17.86 million in 2016, 9.02 million in 2023, and 9.54 million in 2024. Statutory retirement ages began rising gradually in 2025; in July 2025, China announced a childcare subsidy of RMB 3,600 per year per child under age 3 (<span class="tag r">to verify</span>). {#e3}
- <span class="tag h">Established</span> **Global TFR is roughly 2.2 to 2.3** and still falling; the UN *World Population Prospects* 2024 revision puts world population at about 8.2 billion in 2024, peaking near 10.3 billion in the mid-2080s. US TFR was around 1.6 in 2024, near its lowest on record. {#e4}

### Demonstrated: putting readings into our models {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **What 0.72 means.** In Chapter 2's model, TFR 0.72 and life expectancy 83 give an NRR of {=ch10.r0k}—each generation is roughly one-third the size of the last; held there, population halves roughly every {=ch10.halfk} years. This is arithmetic of "if unchanged," not a forecast. {#d1}
- <span class="tag m">Demonstrated</span> **Population still shrinks even at 2.1.** In Chapter 4's model, a country long at 1.3 children per woman that jumps immediately to replacement still ends up at {=ch10.mneg} times its starting population. {#d2}
- <span class="tag m">Demonstrated</span> **The post-policy birth bump.** China's 2016 birth peak and subsequent slide match the shape of Chapter 7's "brought-forward" surge; this is a match in shape only, not an estimate of causal share. {#d3}

### Claims and debates {#h.claim .sub3}

- <span class="tag l">Claimed</span> **Whether fertility will rebound.** IHME's 2024 analysis in *The Lancet* projects global TFR falling to roughly 1.8 by 2050 and 1.6 by 2100, with nearly every country below replacement by century's end (<span class="tag r">to verify</span>). The UN methodology assumes a modest rebound in low-fertility countries. Which view holds depends on the next decade of data in East Asia and Europe. {#c1}
- <span class="tag l">Claimed</span> **New drivers of low fertility.** Some researchers link the post-2010 drop to fewer young adults dating, cohabiting, and marrying—with some pointing to smartphones and social media—while others emphasise housing, student debt, and economic uncertainty. These hypotheses are still being tested and rest mostly on correlational evidence. {#c2}
- <span class="tag l">Claimed</span> **How much of ageing's cost can be offset.** Optimists argue automation and AI can make up for fewer workers and healthier seniors can work longer; sceptics note that pension and healthcare spending rise with the number of elderly while productivity growth remains uncertain. This is the same debate covered in [[why-some-countries-got-rich#ch8|population and growth]]. {#c3}

Numbers in this chapter are the latest rounded figures available from memory at writing (December 10, 2026); "Demonstrated" simply feeds those readings into this essay's toy models and is not a forecast. {.take}

## Five Questions to Ask When Reading Population News {#ch11}

::: strings
toc: Five questions
:::

Whether a population figure is good or bad news depends on whether it is a period or lifetime measure, how far below 2.1 it sits and for how long, what today's pyramid looks like, and what a forecast assumes. {.law}

{.qs}
- **Is this a "this year" number or a "lifetime" number?** TFR is a period measure that postponement temporarily depresses; to know how many children a cohort actually had, check completed fertility (Chapters 2 and 3). {#q1}
- **Is it births, the birth rate, or the fertility rate?** Falling births can reflect fewer children per woman—or simply fewer women of childbearing age; the two mean very different things (Chapter 2). {#q2}
- **How far below 2.1, and for how long?** Check the net reproduction rate: at 0.7 each generation shrinks by two-thirds; at 1.7 each shrinks by about a fifth (Chapter 2). {#q3}
- **What does today's pyramid look like?** Young pyramids keep growing for decades via momentum, while older pyramids keep shrinking; "starting to decline" or "still growing" was often locked in decades earlier (Chapters 1 and 4). {#q4}
- **How many years of policy impact are shown?** A spike in the first year or two is mostly shifted timing; look for whether rates dip after the policy ends and how many children cohorts end up having overall (Chapter 7). {#q5}

Returning to the opening question: when fertility falls today, population takes decades to start shrinking because the people having children and growing old were born in past cohorts whose sizes are already written into the pyramid; once population actually begins to shrink, even returning to 2.1 takes decades to refill the narrowed base—and no long-low-fertility society has yet returned to 2.1 at all. Why fertility falls comes down to mortality, education, women's time, housing, and norms; how low it goes depends on how those forces stack up inside a given society. {#sum .sum}

::: footer
**Sources (listed from the author's existing knowledge without opening each file during drafting, awaiting verification).** Theory and methods: Keyfitz (1971), *Demography* 8(1), population momentum; Bongaarts & Feeney (1998), *Population and Development Review* 24(2), quantum and tempo of fertility; Bongaarts (1994), *Science*, population policy options in the developing world; Notestein (1945) & Thompson (1929), demographic transition; Becker (1960) & Becker & Lewis (1973), quantity and quality of children; Pritchett (1994), *Population and Development Review* 20(1), desired fertility and population policy; Kohler, Billari & Ortega (2002), *Population and Development Review* 28(4), lowest-low fertility; McDonald (2000), *Population and Development Review* 26(3), gender equity and fertility; Lutz, Skirbekk & Testa (2006), *Vienna Yearbook of Population Research*, the low-fertility trap; Kleven, Landais & Søgaard (2019), *American Economic Journal: Applied Economics* 11(4), children and gender inequality; La Ferrara, Chong & Duryea (2012), *American Economic Journal: Applied Economics* 4(4), soap operas and fertility; Doepke, Hannusch, Kindermann & Tertilt (2023), *Handbook of the Economics of the Family*, the new economics of fertility; Sanderson & Scherbov (2005), *Nature*, measuring ageing by remaining life expectancy. Policy evaluations: Milligan (2005), *Review of Economics and Statistics* 87(3), Quebec; González (2013), *American Economic Journal: Economic Policy* 5(3), Spain; Lalive & Zweimüller (2009), *Quarterly Journal of Economics* 124(3), Austria; Rindfuss et al. (2010), *Population and Development Review* 36(4), Norwegian childcare; Gauthier (2007), *Population Research and Policy Review* 26, review of family policies; Wang, Cai & Gu (2013), *Population and Development Review* 38(s1), China's one-child policy. Projections: UN *World Population Prospects* 2024 Revision; Vollset et al. (2020), *The Lancet* 396, IHME global population forecast; GBD 2021 Fertility and Forecasting Collaborators (2024), *The Lancet*, fertility forecasts; UN *Replacement Migration* (2000). Data: annual birth statistics from Statistics Korea, Japan's Ministry of Health, Labour and Welfare, China's National Bureau of Statistics, INSEE (France), and the US CDC, all rounded approximations from memory. {#sources}

**Models.** Chapters 1, 4, 8, and 9 use a cohort-component projection tracking single-year age groups for both sexes, with a simplified Siler mortality curve (Gompertz in old age) bisected to match target life expectancy, fertility centred around age 29, and starting populations computed as the model's own stable population. Chapter 2 computes the net reproduction rate and Euler–Lotka root. Chapters 3 and 7 shift cohort births in time and apply the Bongaarts–Feeney adjustment. All models live in `models.js`, and every model number in the prose is recomputed by `tests/models.cjs`. Written by AI; does not constitute fertility, retirement, or policy advice. {#models}
:::
