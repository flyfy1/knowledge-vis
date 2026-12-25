---
lang: en
title: Why Some Countries Got Rich · A Hands-On Essay
desc: In 1950 South Korea was far poorer than Argentina; seventy years later the order was reversed. How does a country get rich? Starting from output per person and the rule of 70, through the production function, the Solow model and convergence, growth accounting and total factor productivity, Romer's ideas, the learning curve of solar power, the catch-up of East Asia and China and the middle-income trap, to how much AI could raise productivity: a task model, the J-curve and the earliest empirical evidence. Eleven models you can drag, nine diagrams, real data from Maddison, the Penn World Table and IRENA.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pp: {v} pts
u.yr: {v} yr
u.x: {v}×
u.usd: US${v}
u.usdw: US${v}/W
u.never: never
u.none: —
:::

# Why Some Countries Got Rich {#hero}

::: strings
kicker: Economics · Growth · A hands-on essay
:::

In 1950, output per person in South Korea was only one-eighth of Argentina's; seventy years later, the order had reversed.<br>How does a country get rich, and can AI make it faster? {.sub}

"Productivity" is a word that turns up in the news every day: why China's growth is slowing, whether AI has lifted US productivity, why solar panels have become so cheap. Behind these questions lies one set of ideas. This essay builds them up from scratch in twelve chapters and eleven models you can drag. It starts with how a small difference in growth rates compounds into a huge gap, then uses the production function and the Solow model to show why piling up machines cannot go far on its own. Next it splits real growth into capital, labour and the leftover "total factor productivity", and asks why ideas can keep growth going and why solar power keeps getting cheaper. It then looks at how East Asia and China caught up, what the middle-income trap is, and finally why estimates of AI's effect on productivity differ by more than tenfold, and where the evidence stands at the end of 2026. {.lead}

The models here are simplified toys, meant to make the mechanisms visible; they are not forecasts for any country, and every real data series is dated and sourced. Growth and industrial policy are contested topics; this essay sets out the models and the evidence and takes no side, and it is not investment advice. Prerequisites: how GDP is calculated and the basics of the Solow decomposition are in [[how-an-economy-is-measured]]; compounding is in [[compound-interest]]; the intuitive case for scarcity, incentives and "growth comes from ideas" is in [[scarcity-moves]]. {.note}

## Small differences in growth, large differences after seventy years {#ch1}

::: strings
toc: Output per person and the rule of 70
:::

A country's standard of living ultimately depends on how much each person produces on average. If output per person grows by g% a year, it doubles roughly every 70 ÷ g years. The gap between growing 2% and 7% a year is a factor of 4 after seventy years, and a factor of more than a hundred. {.law}

What a person can eat and use is ultimately produced by someone. Add up everything a country produces in a year (that is GDP; how it is added up is in [[how-an-economy-is-measured#ch1|How an Economy Is Measured, ch. 1]]) and divide by the number of people, and you have **output per person**. It is not all of well-being, and it says nothing about how fairly income is shared, but over the long run it moves closely with life expectancy, nutrition and education: no country with very low output per person has given most of its people the life that rich countries live today.

Output per person changes through compounding. An extra 2% a year sounds small, but each year's 2% is calculated on a base that has already grown. A handy estimate is the **rule of 70**: at a growth rate of g%, doubling takes about 70 ÷ g years. It comes from ln 2 ≈ 0.693: under continuous growth the doubling time is exactly 69.3 ÷ g. The "rule of 72" common in finance is the same idea; 72 divides more easily, and it is a little more accurate at interest rates around 8% (see [[compound-interest]]). When talking about economic growth, rates are usually between 1% and 10%, and 70 is good enough.

::: diagram dg-double keys=dg.double
cap: Figure 1. Over the same seventy years, different growth rates mean different numbers of doublings (schematic; the vertical axis is logarithmic: each step up is a doubling).
aria: Diagram: three lines for growth of 1%, 2% and 7% a year, doubling 1, 2 and 7 times over seventy years
g1: 1%: doubles once = 2×
g2: 2%: doubles twice = 4×
g7: 7%: ~7 doublings, over 100×
x0: Year 0
x1: Year 70
:::

::: lab ch1-model
model.title: Seventy years of output per person
model.how: Pick an economy and look at its output per person from 1950 to 2022 (logarithmic scale: the same height means the same multiple). The pale lines are other economies; the blue line is the United States. Then drag the growth rate below to see how far the 70 rule is from the exact calculation.
ctl.c: Economy
c.jp: Japan
c.kr: South Korea
c.tw: Taiwan
c.cn: Mainland China
c.ar: Argentina
c.br: Brazil
c.in: India
c.ng: Nigeria
ctl.g: Annual growth rate
cv.aria: Logarithmic chart of GDP per person for each economy, 1950 to 2022, with the selected economy highlighted
cv.y: GDP per person (2011 international dollars, log scale)
cv.us: United States
read.v0: 1950
read.v1: 2022
read.g: Average annual growth
read.dbl: Rule of 70: doubling takes
read.exact: Exact: doubling takes
read.x70: Multiple of the start after 70 years
say: <em>{name}</em>: output per person grew on average {g} a year over 1950–2022; by the rule of 70 that is a doubling roughly every {dbl} years, and over the 72 years it rose from {v0} to {v1}.
:::

(Why a logarithmic scale draws "the same multiple" as "the same height" is explained in [[concept:exp-log]].) The chart's most striking comparisons are two pairs. In 1950, output per person in South Korea and Taiwan was only {=ch1.kr50}% and {=ch1.tw50}% of the US level; by 2022 it was {=ch1.kr22}% and {=ch1.tw22}%. Argentina was at {=ch1.ar50}% of the US in 1950 and by 2022 had fallen to {=ch1.ar22}%. The difference comes from growth rates: over 1950–2022, output per person in South Korea grew by {=ch1.krG}% a year on average, Argentina by {=ch1.arG}%, and the United States by {=ch1.usG}%.

Now the growth rates themselves. By the rule of 70, growth of 2% a year doubles output in {=ch1.d2} years, and after seventy years it is {=ch1.x2} times the start. Growth of 7% doubles it in {=ch1.d7} years, and after seventy years it is {=ch1.x7} times the start. The rule of 70 is accurate when g is not large: at 7% the exact doubling time is {=ch1.e7} years, and at 10% the rule of 70 says 7 years where the exact figure is {=ch1.e10} years.

So "why some countries are rich" comes down almost to "why some countries have kept output per person growing fast for decades". The rest of this essay follows the branches of that question: where growth comes from, why some countries stopped, and whether AI could speed it up.

The data come from the Maddison Project Database, 2023 version, in 2011 international dollars (purchasing power parity). Early figures are historians' reconstructions and may be off by several tenths; the series for Mainland China uses a scholars' alternative estimate, which shows much lower growth than the official statistics. Comparisons across countries use purchasing power parity rather than exchange rates; the reason is in [[how-an-economy-is-measured#ch5|How an Economy Is Measured, ch. 5]]. {.take}

## Production function: each new machine adds less than the last {#ch2}

::: strings
toc: The production function and diminishing returns
:::

Output per person y can be written as a function of the capital per worker k: y = A·k<sup>α</sup>, with α usually around one-third. Because α is less than 1, more capital means less extra output for each additional unit of capital. This is called diminishing returns. {.law}

Picture a farmer with only a hoe. Give him a tractor and output may rise several times over; add a second tractor and the extra output is much smaller; by the tenth, he cannot drive them all and the extra one does almost nothing. Factories and offices work the same way: the more machines, buildings and computers each worker has, the higher the output, but each added unit adds less than the one before.

Economists describe this with a simple formula called the **Cobb–Douglas production function**: total output Y = A·K<sup>α</sup>·L<sup>1−α</sup>, where K is capital, L is labour, and A is "technology", meaning how much the same capital and labour can produce. Dividing both sides by L gives the per-person form y = A·k<sup>α</sup>. The α has a measurable meaning here: in a competitive market it is roughly the share of income that goes to capital, with labour receiving 1 − α. In national accounts, α is roughly between 0.3 and 0.45.

::: diagram dg-prodfn keys=dg.prodfn
cap: Figure 2. Each equal-width step to the right is one more unit of capital; the rise each step brings (vertical) gets smaller and smaller. Schematic, drawn with y = k<sup>1/3</sup>.
aria: Diagram: a curve that is steep at first and then flattens, with three equal-width steps to the right whose vertical rises get smaller
y: Output per person y
k: Capital per person k
d1: First unit
d2: Second unit
d3: Third unit
:::

::: lab ch2-model
model.title: How much one more unit of capital adds
model.how: Drag capital per person k, the capital share α and the level of technology A. The gold curve is the production function; the red line is the return to one more unit of capital at this point (the marginal product). Drag k to the right and watch the line flatten.
ctl.k: Capital per person k
ctl.a: Capital share α
ctl.A: Technology level A
cv.aria: Production-function curve, marking output and the tangent slope (marginal product) at the current capital per person
cv.x: Capital per person k →
cv.y: Output per person y
read.y: Output per person y
read.mpk: Marginal product of capital
read.dbl: Doubling k again adds
say.low: Capital is still scarce: each extra unit adds {mpk} of output, a high return.
say.high: Capital is already plentiful: each extra unit adds only {mpk}, and doubling k would raise y by {dbl}.
:::

When α = 1/3, doubling capital per person raises output per person by only {=ch2.dbl3}%; when α = 1/2, by {=ch2.dbl5}%. This figure does not depend on the level of k: however much capital a country already has, doubling it buys the same percentage, while the absolute amount needed to double keeps growing.

This already shows one thing: if growth comes only from piling up capital, output per person grows more and more slowly. It does not say how slowly, or where it stops. Answering that means modelling where capital comes from and how it wears out, which is the Solow model in the next chapter.

Real production involves more than capital and labour: there is land, energy, organisation, and labour that is skilled and unskilled. Bundling all of that into one A and one α is a way to see the single mechanism of diminishing returns to capital. {.take}

## The Solow model: saving, depreciation and the steady state {#ch3}

::: strings
toc: The Solow model and the steady state
:::

New capital each year comes from saving s·y, and capital is used up at (n + δ)·k, through depreciation and dilution as population grows. Where the two are equal is the steady state: there, capital and output per person stop growing. Raising the saving rate lifts the steady state, but it cannot keep growth going forever. {.law}

Each year a country's output is partly consumed and partly saved to become new machines and buildings. Let the saving rate be s; new capital per person is then s·y. At the same time, old machines wear out at a rate δ each year, and population grows at n a year, so new arrivals also need equipping if capital per person is not to be diluted. The change in capital per person is therefore:

::: html ch3-eq
eq: Δk = s · A·k<sup>α</sup> − (n + δ) · k
aria: The Solow model's capital accumulation equation
:::

The first term is a curve that is steep at first and then flattens (the production function multiplied by s); the second is a straight line. When capital is scarce, the curve sits above the line and k rises; when capital is plentiful, the line catches up and k stops. The point where the two cross, k*, is the **steady state**: the stable fixed point of the differential equation, from which the system is pulled back whichever side it starts on (see [[ode-phase-portraits]]). Robert Solow wrote down this model in 1956 and won the 1987 Nobel Prize in Economics for his work on growth theory.

::: diagram dg-solow keys=dg.solow
cap: Figure 3. The Solow diagram (schematic). The gold line is saving per person, s·f(k); the grey line is the investment needed to keep capital per person from falling, (n + δ)·k. To the left of the crossing k grows, to the right it falls, so the economy always moves towards the crossing.
aria: Diagram: an upward-bending curve that flattens, crossing a straight line; the crossing is marked as the steady state k star
sf: Saving s·f(k)
nd: Loss (n + δ)·k
ks: Steady state k*
up: k rises
dn: k falls
:::

::: lab ch3-model
model.title: The Solow model
model.how: Drag the saving rate s, population growth n, depreciation δ, the capital share α and technology A. The upper chart is the Solow diagram, and the crossing is the steady state; the lower chart shows the path of output per person over a hundred years, starting from capital per person k = 1. First raise the saving rate and see where the steady state moves and how long the path takes to get there.
ctl.s: Saving rate s
ctl.n: Population growth n
ctl.d: Depreciation rate δ
ctl.a: Capital share α
ctl.A: Technology level A
cv.aria: Solow diagram: the saving curve, the wear-out line and their crossing
cv2.aria: Path of output per person over a hundred years, starting from k equal to 1, and the steady-state level
cv.sf: s·f(k)
cv.nd: (n+δ)·k
cv.f: f(k)
cv.x: Capital per person k →
cv2.x: Year →
cv2.y: Output per person
read.k: Steady-state capital per person k*
read.y: Steady-state output per person y*
read.c: Steady-state consumption per person
read.hl: Gap halves in
say.below: The saving rate {s} is below the capital share {a}: saving a bit more would still raise steady-state consumption.
say.gold: The saving rate is about equal to the capital share {a}: this is the "golden rule" saving rate, which maximises steady-state consumption.
say.above: The saving rate {s} is above the capital share {a}: steady-state output is higher, but keeping so much capital in place leaves less to consume.
:::

The default parameters are s = 25%, n = 1%, δ = 5%, α = 1/3 and A = 1. The steady-state capital per person is {=ch3.k}, output per person is {=ch3.y}, of which {=ch3.c} is consumed. Starting from k = 1, the economy grows fast at first and slows as it nears the steady state; the gap to the steady state halves roughly every {=ch3.hl} years.

The steady state can be solved directly: k* = (s·A / (n + δ))<sup>1/(1−α)</sup>. It shows three things. A higher saving rate and better technology raise the steady state; faster population growth and depreciation lower it. And a less obvious point: **a higher saving rate is not always better**. Steady-state consumption (1 − s)·y* is largest when s = α; this is the "golden rule" saving rate. Saving beyond it means more output must go to maintaining a larger stock of capital, and people end up with less to consume.

The most important point is this: in the steady state, output per person **stops growing**. Whether the saving rate is 10% or 50%, if A is constant the economy eventually settles at some level. The saving rate determines how high it settles, not whether growth can continue forever.

The model is a closed economy with no government and no foreign capital; saving automatically becomes investment, everyone is employed, and s, n and δ are constants. Its value lies not in describing any particular country but in pushing "diminishing returns to capital" to its logical end. {.take}

## Convergence, and why capital alone cannot go far {#ch4}

::: strings
toc: Convergence and the limits of capital
:::

The further an economy is from its steady state, the higher the return to capital and the faster it grows. So poorer countries with the same conditions tend to grow faster than richer ones; this is called convergence. Over the long run, the only source of sustained growth in output per person is technological progress, A. Raising the saving rate buys only a period of faster growth, after which the growth rate returns to its old level. {.law}

Now add technological progress: let technology raise each worker's "effective labour" by g a year (in chapter 2's notation y = A·k<sup>α</sup>, that is the same as A growing at (1 − α)·g a year). Then capital per person and output per person both grow at rate g in the steady state, and the ratio of capital to output stays constant. The Solow model therefore delivers a blunt conclusion: **the long-run growth rate of output per person equals the rate of technological progress**, and does not depend on the saving rate.

This chapter's model runs two experiments. In the first, two economies with identical parameters start in different places: one begins at its steady state, the other with only a small fraction of the steady-state capital. The poor one grows very fast at first, then its growth rate falls steadily as it approaches the rich one. In the second, an economy that is in its steady state suddenly raises its saving rate from 20% to a higher level: its growth rate jumps and then gradually falls back to g.

::: lab ch4-model
model.title: Convergence, and the one-off effect of a higher saving rate
model.how: Two experiments with identical parameters (n = 1%, δ = 5%, α = 1/3). Upper chart: a poor country starts at a fraction of its steady-state capital, and a rich country sits at its steady state; drag the starting point and the technology growth rate g to see how the two growth-rate curves merge. Lower chart: in year 10, raise the saving rate from 20% to the value you choose, and see the pulse in the growth rate.
ctl.frac: Poor country's start (as a share of steady-state capital)
ctl.g: Technological progress rate g
ctl.s1: New saving rate
cv.aria: Path of annual growth rates of output per person in a poor and a rich country over sixty years
cv2.aria: Path of the annual growth rate of output per person over eighty years after the saving rate is raised in year 10
cv.poor: Poor country
cv.rich: Rich country
cv.x: Year →
cv.y: Growth rate per person (%)
cv2.mark: Saving rate raised
read.p1: Poor country's growth in year 1
read.p30: Poor country's growth in year 30
read.hl: Gap halves in
read.peak: Peak growth after the saving rise
read.lvl: Long-run output per person higher by
say: The poor country grows {p1} in year 1, slows to {p30} by year 30, and ends up, like the rich one, at {g}. Raising the saving rate to {s1} lifts the growth rate only to a peak of {peak}, and leaves a <em>one-off</em> step up of {lvl} in long-run output per person.
:::

The default is g = 1.5%, with the poor country starting at 10% of its steady-state capital. In year 1 it grows output per person by {=ch4.p1}%; by year 10 by {=ch4.p10}%; by year 30 by {=ch4.p30}%; and it ends up, like the rich country, at 1.5%. The gap to the steady state halves roughly every {=ch4.hl} years. In year 10 the saving rate is raised from 20% to 30%: the growth rate peaks at only {=ch4.peak}%, and about {=ch4.back} years later half of the extra speed is gone. In the long run, output per person is {=ch4.lvl}% higher than on the original path, but the growth rate returns to 1.5%.

Is there convergence in reality? It depends how you compare. Across all countries in the world, poor countries have not generally grown faster than rich ones: Nigeria was at {=ch4.ng50}% of the US level in 1950 and at {=ch4.ng22}% in 2022. But if you compare only economies with similar saving rates, population growth and education, such as US states or OECD countries, the poorer ones do grow faster, and the gap closes by about 2% a year. Cross-country regressions are easily misled by sample selection: looking only at today's rich countries, you might conclude that "all the poor countries have caught up", which is survivorship bias (see [[concept:survivorship-bias]]); and correlation is not causation (see [[concept:regression-correlation]]). This is called **conditional convergence**: economies converge to their own steady states, and the steady state is set by conditions such as saving, education and institutions. Work by Barro, Sala-i-Martin, and Mankiw, Romer and Weil (1992) made this result a textbook staple.

This is a warning about "growth through investment": economies with very high investment rates grow very fast while their capital is still scarce; once capital has built up, the same investment buys less and less growth. Chapter 8 looks at this with real data.

The model's speed of convergence is too fast: the speed estimated from real data (about 2% a year) is slower than the model gives with α = 1/3. That is why economists often count human capital as part of a broader "capital" and let α be larger. {.take}

## Growth accounting: splitting growth into capital, labour and a residual {#ch5}

::: strings
toc: Growth accounting and total factor productivity
:::

Output growth = α × capital growth + (1 − α) × labour growth + total factor productivity (TFP) growth. The first two terms can be measured directly; TFP is the residual left over. It contains technological progress, but also management, resource allocation, and everything else that has not been measured well. {.law}

The Solow model says long-run growth comes from technological progress. So in a real country's growth, how much comes from piling up capital, how much from adding people, and how much from "getting cleverer"? In 1957 Solow gave the method: take logs of the production function and differentiate, and output growth splits into three parts. The derivation and the split for five post-war US periods are already covered in [[how-an-economy-is-measured#ch8|How an Economy Is Measured, ch. 8]], so it is not repeated here; instead, the same method is applied to three East Asian economies.

::: diagram dg-acct keys=dg.acct
cap: Figure 4. Growth accounting (schematic). One bar is one year's output growth; from the bottom up it shows the contributions of capital, the number of workers, and human capital, with the remainder being TFP.
aria: Diagram: a stacked bar in four segments: contribution of capital, contribution of labour, contribution of human capital, and the TFP residual
gy: Output growth gY
kk: Capital α·gK
lab: Labour (1−α)·gL
hc: Human capital (1−α)·gh
tfp: TFP residual
:::

::: lab ch5-model
model.title: Growth in China, South Korea and Japan, split up
model.how: Pick an economy. Each bar is one period's average annual output growth, split into capital, labour numbers, human capital and the TFP residual; the white tick is the TFP growth calculated by the Penn World Table itself, for comparison. Click a period to see its numbers; drag α or switch off human capital to see how the residual changes.
ctl.c: Economy
c.CN: Mainland China
c.KR: South Korea
c.JP: Japan
ctl.p: Period
ctl.auto: Use each period's actual capital share
ctl.a: Capital share α
ctl.hc: Count human capital separately
cv.aria: Stacked bar chart, by period, of output growth for the selected economy: capital, labour, human capital and the TFP residual
cv.cap: Capital
cv.lab: Labour numbers
cv.hc: Human capital
cv.tfp: TFP residual
cv.pwt: Penn World Table TFP
read.gy: Output growth per year
read.cap: Capital contribution
read.lab: Labour + human capital
read.tfp: TFP residual
read.pwt: Penn World Table TFP
say: <em>{name} {per}</em>: output grew {gy} a year; capital contributed {cap}, labour and human capital {lab}, and the TFP residual {tfp}, which is {sh} of growth.
:::

The data are the actual GDP, capital stock, employment, human-capital index and labour income shares from the Penn World Table version 11.0 (released October 2025). α is set to the complement of the average labour share in each period. In Mainland China, output grew by {=ch5.cn3gy}% a year over 2000–2010: capital contributed {=ch5.cn3cap} points and the TFP residual was {=ch5.cn3tfp} points. Over 2010–2019 output growth fell to {=ch5.cn4gy}%; capital still contributed {=ch5.cn4cap} points, and the TFP residual fell to {=ch5.cn4tfp} points. Over 2019–2023 the figures were {=ch5.cn5gy}%, {=ch5.cn5cap} and {=ch5.cn5tfp}. After 2010 the contribution of labour numbers turned negative.

This tool has been used for a famous debate about East Asian growth. In the 1990s, Alwyn Young (1995) redid the growth accounting for Hong Kong, Singapore, South Korea and Taiwan with careful data and found that their post-war rapid growth came mostly from capital accumulation, rising labour participation and education; TFP growth was not outstanding compared with many OECD and Latin American countries. In 1994 Paul Krugman wrote in *Foreign Affairs* that the "Asian miracle" was a myth: growth built on inputs would slow, as it did in the Soviet Union. The other side replied that during catch-up, new technology arrives embodied in new machines, so separating capital from technology itself understates technology's role. Both readings still have supporters today.

**TFP is not measured; it is subtracted**, so it is sensitive to assumptions. Drag α and you will see that when capital grows fast, a small change in α changes the residual a lot. The Penn World Table's own TFP (white line) uses shares that vary year by year, so it does not fully match the period-average residual here. For Japan after 1991 and South Korea after 2010, both methods put TFP near zero, and even the sign can differ. In such cases the only safe statement is "TFP growth has essentially stopped"; nothing more precise can be said.

Employment here means the number of people employed, not hours worked. [[how-an-economy-is-measured#ch8|How an Economy Is Measured, ch. 8]] uses hours worked, so the US figures from the same method differ in scope from those here. The Penn World Table's Chinese data rely on official statistics, and some scholars argue that both official GDP and the capital stock overstate growth; on their estimates, the TFP residual would be smaller. {.take}

## Ideas do not run out {#ch6}

::: strings
toc: Ideas and endogenous growth
:::

A machine can be used by only one person at a time; an idea can be used by everyone at once without wearing out. This is called non-rivalry. Because ideas can be shared, the more people and researchers there are, the faster technology advances; but if new ideas get harder and harder to find, ever more researchers are needed just to keep growth at the same rate. {.law}

The Solow model treats technological progress A as something that simply falls from the sky. Where does it come from? Paul Romer's 1990 paper gave an answer: technology is **ideas**, ideas are deliberately sought by people, and ideas differ fundamentally from machines. If you are using a hoe, I cannot use it at the same time; but if you use a formula, a design drawing or a production method, I can use it too, and a hundred million people using it at once does not diminish it. Economists call this **non-rivalry**.

::: diagram dg-rival keys=dg.rival
cap: Figure 5. Rival and non-rival goods (schematic). A machine has to be shared out; an idea can be copied to any number of people without anything being used up.
aria: Diagram: on the left, one machine connected to one worker; on the right, one idea connected to many workers at once
rv: Machine: rival
nr: Idea: non-rival
one: One person at a time
all: Everyone at once
:::

Non-rivalry has two implications. First, **increasing returns to scale**: double workers, machines and ideas, and output more than doubles, because an idea does not need to be copied twice. This is one reason large markets and large countries have an advantage. Second, **producing ideas needs incentives**: once an idea is public, others can use it for free, so the inventor cannot recover the cost, which is why patents, trade secrets and publicly funded research are institutions society has designed to produce ideas (why markets fail here is in [[scarcity-moves#c6|Scarcity Moves, ch. 6]]; the intuitive case for "growth comes from ideas" and a small model are in [[scarcity-moves#c7|ch. 7 of the same essay]]). For this, Romer shared the 2018 Nobel Prize in Economics with William Nordhaus, who studies the economics of climate change.

But ideas have a snag: the easy ones get found first. Charles Jones (1995) built this into a model: the rate of technological progress depends on the number of researchers R and on accumulated knowledge A, and each increment of A makes the next discovery harder or easier, governed by a parameter φ. When φ is less than 1, keeping a constant growth rate requires more and more researchers.

::: lab ch6-model
model.title: The number of researchers and technological progress
model.how: The rate of technological progress = θ · R<sup>λ</sup> · A<sup>φ−1</sup>, with the starting point set to 2% a year. Drag the growth rate of researchers, the degree to which researchers stand on the shoulders of giants (φ), and the returns to research effort λ (λ below 1 means researchers duplicate each other's work; the smaller λ, the more duplication), and watch where the rate of technological progress goes over two hundred years. The dashed line is the growth rate the economy approaches in the long run: λ·n<sub>R</sub>/(1 − φ).
ctl.nR: Annual growth in the number of researchers
ctl.phi: Help from existing knowledge φ
ctl.lam: Returns to research effort λ
cv.aria: Path of the rate of technological progress over two hundred years, and the long-run growth rate
cv.x: Year →
cv.y: Rate of technological progress (%)
cv.lr: Long run
read.g50: Year 50
read.g200: Year 200
read.lr: Long-run growth rate
read.R: Researchers in year 100, times the start
say.zero: No growth in researchers: ideas get harder to find, and the rate of technological progress falls from 2% and reaches only {g200} by year 200, heading to zero in the long run.
say.grow: Researchers grow {nR} a year: the rate of technological progress heads towards {lr}; by year 100 there are {R} times as many researchers as at the start, but each one produces less.
:::

With the default parameters (λ = 0.75, φ = 0.5): if the number of researchers stays constant, the rate of technological progress falls from 2% to {=ch6.g100zero}% by year 100 and to {=ch6.g200zero}% by year 200. If researchers grow by 1% a year, the long-run growth rate is {=ch6.lr1}%; at 3% a year, it is {=ch6.lr3}%, but by year 100 there are {=ch6.R3} times as many researchers as at the start.

Which of these is closer to reality? Bloom, Jones, Van Reenen and Webb (2020), in "Are Ideas Getting Harder to Find?" (*American Economic Review*), give a widely cited example: keeping Moore's law going (chip density doubling roughly every two years) now takes more than {=f.moore} times as many researchers as in the early 1970s. They see the same pattern in agriculture, medicine and the economy as a whole: growth rates have hardly changed while the number of researchers has risen sharply. This is why AI interests economists: if AI can replace some researchers or make them more productive, it affects not only the level of productivity but the speed of technological progress itself (chapter 11).

In the model, θ, λ and φ are constants, and the number of researchers grows at a fixed speed. Real research spending is limited by government budgets, education and population; and a country can also use other countries' ideas (chapter 8). {.take}

## Learning curves: why solar power got cheap {#ch7}

::: strings
toc: Learning curves and solar power
:::

For many products, each doubling of cumulative output cuts unit cost by a fixed proportion; this is Wright's law, or the learning curve. Over the past fifty years cumulative solar installations have doubled more than twenty times, and the price has fallen to less than a thousandth of its original level, falling by about a quarter with each doubling on average. {.law}

In 1936 the aeronautical engineer Theodore Wright found that each doubling of cumulative aircraft production in a factory cut the labour hours needed to build one aircraft by about 20%. Similar patterns have since been seen in ships, cars, chemicals, chips and batteries. The cause is not a single invention but hundreds or thousands of small improvements (for how individual firms use learning curves and data to pull ahead, see [[why-a-few-firms-win#ch8|chapter 8 of "Why Do a Few Companies End Up Owning Whole Markets?"]]; for the cost curve of chips, see [[concept:die-yield-cost]]): workers get more skilled, processes become more stable, materials are used more sparingly, equipment gets bigger, and supply chains get denser. The larger the output, the faster these improvements accumulate.

Written as a formula: unit cost c = c<sub>0</sub> · X<sup>−b</sup>, where X is cumulative output. On a "log–log" chart (both axes scaled by multiples) this is a straight line with slope −b. Each doubling of cumulative output multiplies cost by 2<sup>−b</sup>, and the proportion by which it falls, 1 − 2<sup>−b</sup>, is called the **learning rate**.

::: diagram dg-wright keys=dg.wright
cap: Figure 6. Wright's law (schematic). When both axes are logarithmic, the learning curve is a straight line: each doubling of cumulative output (one step to the right) multiplies the price by the same factor (one equal step down).
aria: Diagram: on log–log axes, a straight line sloping down to the right; each step to the right corresponds to an equal step down
x: Cumulative output (log)
y: Unit price (log)
st: Cumulative output doubles
dn: Price × (1 − learning rate)
:::

::: lab ch7-model
model.title: Solar module price against cumulative installed capacity
model.how: Each point is one year: the horizontal axis is global cumulative installed capacity and the vertical axis is the module price (2025 US dollars per watt), both on logarithmic scales. Drag the start and end years of the fitting window to see how the learning rate changes over time.
ctl.y0: First year of fit
ctl.y1: Last year of fit
cv.aria: On log–log axes, a scatter of solar module prices against cumulative capacity, 1975 to 2025, with the fitted line
cv.x: Cumulative installed capacity (megawatts, log) →
cv.y: Module price (2025 US dollars per watt, log)
read.lr: Learning rate (price fall per doubling)
read.b: Slope b
read.r2: Goodness of fit R²
read.dbl: Number of doublings of capacity
read.drop: Price falls to
say: {y0}–{y1}: cumulative capacity doubled {dbl} times, and the price fell to 1/{drop} of its level; the fitted learning rate is <em>{lr}</em> (R² = {r2}).
:::

Fitting all 51 years (1975–2025), the learning rate is {=ch7.lrAll}%, with R² of {=ch7.r2All}. Cumulative capacity rose from {=ch7.cap0} megawatts to about {=ch7.cap1} terawatts (1 terawatt = 1 million megawatts), doubling {=ch7.dblAll} times; the price fell from US${=ch7.p0} per watt to US${=ch7.p1}, a fall to 1/{=ch7.dropAll} of the original. But the learning rate is not constant: over 1975–2003 alone it is {=ch7.lr1}%, and over 2010–2025 it is {=ch7.lr3}%. The price fall in the later period was especially fast, driven by process improvements (larger wafers, thinner slices, PERC and TOPCon cells), and also by cyclical factors, such as rapid expansion of Chinese capacity that pushed prices below cost.

Batteries follow a similar curve. BloombergNEF's survey, published on 9 December 2025, shows that the average price of lithium-ion battery packs was US${=f.bnef} per kilowatt-hour, down 8% from 2024; energy-storage packs fell to US${=f.bnefStat}, and the average in the Chinese market was US${=f.bnefCn}.

The learning curve links "where growth comes from" to "why prices fall": the larger an industry grows, the cheaper it becomes; the cheaper it is, the more it sells, and that makes the industry larger still. This is also why policies that subsidise early markets are controversial in economics: supporters say they buy learning, while critics say that learning spills over to other countries and that subsidies are not necessarily the cheapest route.

The curve shows correlation, not causation: falling prices also increase installations, so the direction "installation causes price falls" cannot be read from this chart. The price series is spliced together from four sources (Nemet for 1975–2003, Farmer and Lafond for 2004–2009, IRENA from 2010 on). From 2010 the benchmark is a European market price, and before 2013 it refers to thin-film modules. It is a selling price, not a cost. {.take}

## Catching up: East Asia, China and the middle-income trap {#ch8}

::: strings
toc: Catching up, institutions and the middle-income trap
:::

A country that starts behind can borrow technology already used by advanced countries, so in principle it can grow faster. But few actually catch up: by the World Bank's count, the median income per person in middle-income countries has never risen above a tenth of the US level since 1970. Why some caught up and others did not has three main explanations: institutions, geography and human capital. Most economists think institutions matter a great deal, but how much they weigh and how they work are still open to evidence and debate. {.law}

The convergence in chapter 4 is only "conditional": what are the conditions? Daron Acemoglu, Simon Johnson and James Robinson used colonial history as a natural experiment: colonisers set up different institutions in different places; some protected property and constrained rulers, others existed only to extract resources. Centuries later, the former places are mostly rich and the latter mostly are not. They received the 2024 Nobel Prize in Economics for their research on how institutions form and shape prosperity. Institutions decide whether a person who invests, learns or invents can keep the return (the intuitive version is in [[scarcity-moves#c10|Scarcity Moves, ch. 10]]). Evidence of this kind comes from cross-country comparisons, and causality is hard to pin down: colonial history is the tool they use to separate "institutions cause prosperity" from "prosperity brings better institutions", and critics have questioned that tool itself (Albouy in 2012, for example, pointed out that many of the settler-mortality figures are imputed, and that the results weaken once they are corrected). Two other readings also have evidence behind them: the geography school (for example Gallup, Sachs and Mellinger 1999) stresses that climate, disease and distance from the sea affect productivity directly; Glaeser and co-authors (2004) argue that many countries accumulated human capital first and that good institutions followed. Most studies agree that institutions matter; the disagreement is over whether they are the "fundamental cause", how they interact with geography and education, and which institutions matter most at which stage. This essay sets out the evidence and does not pick a side.

::: lab ch8-model
model.title: Catching up with the United States
model.how: The vertical axis is output per person as a percentage of the US level (Maddison data, purchasing power parity). The shaded band is 10% to 40% of the US level, roughly where the World Bank's "middle income" category sits. Pick an economy and see whether it breaks out of the band, stays inside it, or falls back.
ctl.c: Economy
c.jp: Japan
c.kr: South Korea
c.tw: Taiwan
c.cn: Mainland China
c.my: Malaysia
c.th: Thailand
c.mx: Mexico
c.br: Brazil
c.ar: Argentina
cv.aria: For the selected economies, 1950 to 2022, output per person as a percentage of the US level
cv.x: Year →
cv.y: % of US level
cv.band: Middle-income band
read.r50: 1950
read.r78: 1978
read.r22: 2022
read.g: Average growth, 1978–2022
say: <em>{name}</em>: in 1950 it was {r50} of the US level, in 1978 {r78}, and in 2022 {r22}; output per person grew on average {g} a year over 1978–2022, against {gus} for the United States.
:::

The chart shows three kinds of path. Japan, South Korea and Taiwan are the few that broke out: South Korea rose from {=ch8.kr50}% of the US level in 1950 to {=ch8.kr22}% in 2022, and Taiwan reached {=ch8.tw22}%. Mexico and Brazil stayed in the band for half a century: Brazil was at {=ch8.br78}% in 1978 and {=ch8.br22}% in 2022. Argentina fell from above the band. Mainland China rose from {=ch8.cn78}% in 1978 to {=ch8.cn22}% in 2022, and is now in the middle of the band.

The World Bank's *World Development Report 2024: The Middle-Income Trap*, published on 1 August 2024, gives this phenomenon a number: since 1990 only {=f.wbEscaped} middle-income economies have risen to high income, and more than a third of those did so by joining the European Union or discovering oil; at the end of 2023, {=f.wbStuck} middle-income countries were still in the middle. The report says that since 1970 the median income per person of middle-income countries has never exceeded a tenth of the US level. Its prescription is the "3i": in the low-income stage growth relies mainly on investment, in the middle-income stage it must add infusion of foreign technology and its absorption, and beyond that it must rely on the country's own innovation.

::: diagram dg-trap keys=dg.trap
cap: Figure 7. The World Bank's "3i" framework from the *World Development Report 2024* (schematic): as income rises, the centre of growth moves from investment to the adoption of technology and then to innovation; at each step institutions must change with it.
aria: Diagram: three steps labelled investment, investment plus adoption, and investment plus adoption plus innovation, corresponding to low income, middle income, and near high income
s1: Investment
s2: Investment + adoption
s3: Invest + adopt + innovate
l1: Low income
l2: Middle income
l3: Near high income
:::

Apply the tools of the earlier chapters to China. First, **the investment rate is very high**: according to IMF data, gross capital formation was about {=f.imfInv}% of GDP in 2025. In the chapter 5 split, capital still contributes more than four points of growth a year over 2010–2019 and more than three over 2019–2023, but the same capital yields less output: according to the Penn World Table, the capital stock as a multiple of GDP rose from {=ch8.ky00} in 2000 to {=ch8.ky23} in 2023, while in the US it was roughly flat ({=ch8.kyUs00} and {=ch8.kyUs23}). This is exactly the diminishing return to capital from chapters 2 and 4. Second, **population**: according to the UN's *World Population Prospects 2024*, China's population aged 15–64 peaked at about 1.0 billion ({=f.wapPeak} × 10<sup>8</sup>) in {=f.wapYear}, and was about 983 million ({=f.wap23} × 10<sup>8</sup>) in 2023 (the National Bureau of Statistics counts ages 16–59, so its peak came earlier). The contribution of labour numbers turned negative after 2010 in chapter 5. A shrinking working-age population and a growing elderly population also add pressure on pensions; the arithmetic of that is in [[can-a-country-go-bankrupt#ch6|chapter 6 of "Can a Country Go Bankrupt?"]] (pay-as-you-go pensions and the dependency ratio) and [[can-a-country-go-bankrupt#ch7|chapter 7]] (the retirement-age lever). Third, **TFP growth has slowed**: the residual in chapter 5 fell from more than four points a year in the 2000s to just over one point over 2019–2023.

Economists read China's slowdown in several ways, and these readings are not mutually exclusive. One sees it mainly as **normal convergence**: as output per person approaches the frontier, there is less technology to borrow and growth naturally slows, as it did in Japan and South Korea. One stresses **resource allocation**: an IMF working paper of August 2025 ("Industrial Policy in China: Quantification and Impact on Misallocation") estimated that misallocation caused by industrial policy lowers total factor productivity by about {=f.imfMis}%, and that capital could be steered more towards efficient firms, leaving room for TFP to rise. A third stresses **demand and structure**: a high share of investment and exports with a low share of consumption, and property-sector adjustment dragging on investment. Which weighs most depends on which data and models you trust; this essay does not conclude for any of them.

Maddison's ratios are based on 2011 purchasing power parity; with a different base year, the ratios would shift by several points. The "median never above a tenth of the US" at the top of this chapter is on the World Bank's own basis and cannot be compared directly with the PPP ratios in the chart. The "middle-income band" is drawn for the purposes of the chart, while the World Bank's formal definition uses dollar thresholds for gross national income per person. Capital-to-GDP multiples use each country's own prices, so levels should be compared across countries with care; changes over time are more reliable. For a case from history where institutions turned one shock into opposite outcomes, see [[what-the-black-death-changed#ch8|The Black Death, chapter 8]]. {.take}

## How much AI could raise productivity: the task model {#ch9}

::: strings
toc: AI and productivity: the task model
:::

The effect of a technology on the productivity of the whole economy is roughly the share of production it affects, multiplied by the cost it saves on that share. This is Hulten's theorem. Using this calculation, Acemoglu (2024) estimates that existing AI raises TFP by about 0.66% over ten years; other estimates are more than ten times higher, and the difference comes mainly from different assumptions about these two numbers. {.law}

Will AI raise productivity? Rather than asking "how smart is AI?", economists more often ask a question that can be calculated: **how many work tasks can it take over, and how much does it save on each task once it does?** A job consists of many tasks. Customer service involves looking things up, writing replies, calming people down and processing refunds; AI may be good at the first two and bad at the last two. How the relative prices of things change when thinking becomes cheap is covered in [[scarcity-moves#c11|Scarcity Moves, ch. 11]] and [[scarcity-moves#c13|ch. 13]]. This way of splitting jobs into tasks is a model that Acemoglu and Restrepo have developed over the past decade (the intuitive account of how jobs and wages are affected is in [[scarcity-moves#c12|Scarcity Moves, ch. 12]]).

At the macro level, adding these up gives a simple result: if the technology only makes some tasks cheaper, the overall TFP gain is about "the share of GDP those tasks account for × the average proportion of cost saved". This is a version of Hulten's (1978) theorem.

::: diagram dg-tasks keys=dg.tasks
cap: Figure 8. Acemoglu's (2024) calculation, step by step, narrowing "all tasks" down to the effect on TFP. The numbers are taken from his paper (NBER working paper 32487, May 2024).
aria: Diagram: four bars getting narrower in turn: all tasks at 100 percent, the 20 percent affected by AI, the 4.6 percent that can be handed to AI profitably, multiplied by the 14.4 percent cost saving, giving 0.66
a: All tasks 100%
b: Affected by AI 20%
c: Handed to AI profitably 4.6%
d: × cost saving 14.4%
e: = TFP +0.66%
:::

::: lab ch9-model
model.title: AI's task arithmetic
model.how: Multiply four numbers: the share of tasks affected by AI, the share of those handed to AI profitably, the labour cost saved on those tasks, and labour's share of their cost. Choose "Acemoglu baseline" to reproduce his numbers, then change them yourself. Tick "distinguish easy and hard tasks" to convert part of the tasks into hard ones, which save only 7% of labour cost.
ctl.preset: Preset
p.base: Acemoglu baseline
p.free: Free choice
ctl.exp: Tasks affected
ctl.prof: Of which handed to AI profitably
ctl.lcs: Labour cost saved
ctl.ls: Labour share
ctl.hard: Distinguish easy and hard tasks (72.6% are easy)
cv.aria: Stepwise bar chart from all tasks to the rise in TFP
cv.all: All tasks
cv.exp: Affected
cv.imp: Handed to AI
cv.tfp: TFP rise
read.imp: Tasks handed to AI, as share of GDP
read.save: Average cost saved
read.tfp: TFP rise over ten years
read.yr: Per year, equivalent to
read.gdp: Output per person rise once capital catches up
say: Over ten years TFP rises by <em>{tfp}</em> in total, or {yr} a year; if capital catches up in proportion, as in the Solow model (α = 1/3), output per person rises by {gdp}.
:::

Using the paper's numbers: tasks affected by AI, weighted by wages, account for {=ch9.exp}% (from Eloundou et al., 2023). Of these, the share that can be handed to AI "profitably" is {=ch9.prof}% (from Svanberg et al.'s estimates for computer-vision tasks), together making {=ch9.imp}% of tasks. The labour cost of these tasks falls by {=ch9.lcs}% on average (the average of two experimental studies); multiplied by labour's share of {=ch9.ls}, total cost falls by {=ch9.save}%. Multiplying through: over ten years TFP rises by {=ch9.tfp}%, or about {=ch9.yr}% a year. Tick "distinguish easy and hard tasks": Acemoglu notes that the existing experiments all come from tasks that are easy to learn, and he sets the saving on the 27.4% of hard tasks at 7%; the result falls to {=ch9.tfpHard}%.

Converting TFP into output depends on whether capital keeps up. In the Solow model of chapter 4, a rise of x% in TFP raises the steady-state output per person by about x/(1 − α)%; with α = 1/3, that is {=ch9.gdp}%. Acemoglu's own framework gives a ten-year GDP increase of {=f.aceLo}% to {=f.aceHi}%, which brackets this figure.

The strength of this method is its transparency: every disagreement comes down to four numbers. Those who think AI's effect will be much larger mainly disagree on two points. One is the **share**: the 23% "profitable share" comes from computer vision, and deploying language models may cost much less; as models get stronger, more tasks will be affected. The other is **time**: Hulten's theorem counts only existing tasks becoming cheaper; it does not count new products or new tasks, nor AI speeding up research itself (chapter 6). The next chapter looks at what the actual data say, and chapter 11 puts the estimates side by side.

Hulten's theorem holds under competitive markets and "small changes"; if AI brings large price falls or changes the structure of industries, the first-order approximation may understate or overstate the effect. The "ten years" here is simply the time frame of the paper. For why wide use of computers and AI is still hard to see in the statistics, see [[why-inventions-spread-slowly#ch11|The Technology Adoption Curve, chapter 11]]. {.take}

## The J-curve and the earliest evidence {#ch10}

::: strings
toc: The J-curve and early evidence
:::

When a general-purpose technology first arrives, firms spend a great deal of time and money reorganising processes, training staff and reworking data. These investments do not show up in the statistics, so measured productivity can fall before it rises, like the letter J. Experiments show large speed-ups on single tasks; in whole-economy data, the signal is still weak. {.law}

In 1987 Solow made a famous remark: "You can see the computer age everywhere but in the productivity statistics." US productivity did not accelerate clearly until the second half of the 1990s. Electricity followed the same pattern: when factories switched from steam to electric motors, at first they simply replaced the big steam engine with a big electric motor, and productivity barely changed. The benefits came only decades later, when factories were redesigned around electric power.

Brynjolfsson, Rock and Syverson (2021) call this the **productivity J-curve**. A firm adopting a new general-purpose technology needs complementary "intangible capital": new processes, software, data, training and organisational methods. Building these takes effort and money, but they are not counted as output the way machines are, so measured productivity is understated during the investment phase and overstated once the intangible capital starts producing. They estimate that, once the intangible capital related to computer hardware and software is included, the US TFP level at the end of 2017 was {=f.brs}% higher than the official figure.

::: diagram dg-jcurve keys=dg.jcurve
cap: Figure 9. The productivity J-curve (schematic): true productivity (dashed) keeps rising, while measured productivity (solid) first falls because of unseen intangible investment, and then catches up.
aria: Diagram: a dashed line rising steadily, and a solid line that first drops below the baseline, then rises and approaches the dashed line
base: Original level
truth: True
meas: Measured
dip: Investment phase
pay: Payoff phase
:::

::: lab ch10-model
model.title: Why measured productivity falls first
model.how: From year 1, the firm puts part of its resources into intangible capital that the statistics do not see (processes, data, training), raising the amount each year up to a ceiling; once the intangible capital is built, real output rises by a chosen percentage. Drag the three parameters and watch measured productivity (gold line) fall first and then rise.
ctl.i: Intangible investment as a share of output (ceiling)
ctl.pay: Real gain once built
ctl.ramp: Years to reach the ceiling
cv.aria: Measured and true productivity indices over thirty years
cv.x: Year →
cv.y: Productivity index (start = 100)
cv.m: Measured
cv.t: True
read.low: Lowest measured point
read.lowT: Lowest point in year
read.cross: Back to the start in year
read.end: Year 30 measured / true
say.ok: Measured productivity first falls to {low} (year {lowT}) and only returns to the start in year {cross}; by year 30 measured productivity is {end} while true productivity is {truth}; the gap is the intangible investment that has never been counted.
say.never: Measured productivity first falls to {low} (year {lowT}) and never returns to the start over thirty years: the intangible investment is too large, or its payoff too small.
:::

The default is an intangible investment ceiling of 6% of output, reached over five years, with real output 15% higher once built. Measured productivity falls to {=ch10.low} in year {=ch10.lowT}, returns to the start in year {=ch10.cross}, and reads {=ch10.end} in year 30, while the true figure is {=ch10.truth}.

So what is the actual evidence on generative AI at the end of 2026? It can be looked at in three layers.

**Experiments on single tasks show large speed-ups.** In Noy and Zhang (2023, *Science*), professionals writing business documents took {=f.noyT}% less time with ChatGPT, and their quality scores rose by {=f.noyQ}%. In Peng et al. (2023), programmers using GitHub Copilot finished a coding task {=f.peng}% faster. Brynjolfsson, Li and Raymond's study of more than five thousand customer-support agents (NBER working paper 2023, published in the *Quarterly Journal of Economics* in 2025) found that an AI assistant raised the number of issues resolved per hour by {=f.brynA}% on average, by {=f.brynN}% for novice and low-skilled workers, and barely changed it for experienced workers (these two figures are from the 2023 working paper; the abstract of the 2025 published version gives 15% on average). The 27% that Acemoglu uses in chapter 9 is the average of Noy and Zhang's 40% and this study's 14%.

**In more realistic settings, the results are mixed.** In a randomised controlled trial published by METR in July 2025, 16 experienced open-source developers working in large codebases they already knew were {=f.metr}% slower when allowed to use AI tools, even though they had expected to be {=f.metrE}% faster beforehand and still believed afterwards that they had been {=f.metrB}% faster. The researchers stress that this is a measurement at one point in time, in one setting. Humlum and Vestergaard, using surveys and administrative data for 25,000 Danish workers over 2023–2024, found that using chatbots saved only about {=f.humlum}% of working hours on average (this figure comes from the early 2025 working-paper version; the abstract of the revised NBER version no longer gives a time-savings percentage), with precise null effects on earnings and recorded hours, ruling out effects larger than 2% two years on.

**Whole-economy data still show a weak signal.** In a survey by Bick, Blandin and Deming of the St. Louis Fed (February 2025), workers who used generative AI saved {=f.bickU}% of their working hours, which averaged across all workers is {=f.bickA}%. From this they estimate that overall labour productivity rose by about {=f.bickP}% (a level, not an annual growth rate). An August 2026 update from the St. Louis Fed shows the share of all working hours saved by AI rising from {=f.fred24}% in 2024 to {=f.fred26}% in mid-2026. US nonfarm business labour productivity grew at an annualised rate of {=f.usQ3}% in the third quarter of 2026 (preliminary, revised on 8 December), and {=f.usYoY}% year on year. Single-quarter figures are very volatile, and there is currently no way to attribute them to AI.

The J-curve model assumes all firms start at the same time and invest in the same way; in a real economy, adoption is staggered, and aggregation smooths out the J. It also assumes intangible capital always pays off in the end; in reality some investments are lost. {.take}

## Where the frontier is (November 2026) {#ch11}

::: strings
toc: Where the frontier is
:::

By the end of 2026, growth theory can explain why capital accumulation runs into limits and why ideas can keep growth going; China's growth continues to slow, hovering around 5%; AI's speed-ups on single tasks have been demonstrated repeatedly, but for the effect on productivity across the whole economy, estimates range from a few tenths of a point to nearly two points a year, a spread of more than tenfold. {.law}

Below, what can be checked is separated into three categories: what has already happened and can be verified, the data and academic consensus; results demonstrated in experiments or data; and the estimates and claims of institutions and companies.

### Established: data and consensus {#h.est .sub3}

- <span class="tag h">Established</span> **Nobel Prizes on growth theory.** On 13 October 2025 the Royal Swedish Academy of Sciences awarded half of the economics prize to Joel Mokyr ("for having identified the prerequisites for sustained growth through technological progress") and the other half to Philippe Aghion and Peter Howitt ("for the theory of sustained growth through creative destruction"). The 2024 prize went to Acemoglu, Johnson and Robinson for their work on institutions; the 2018 prize to Romer for endogenous growth theory. {#e1}
- <span class="tag h">Established</span> **China's growth.** National Bureau of Statistics, *Statistical Communiqué on the 2025 National Economic and Social Development*, 28 February 2026: GDP in 2025 was about ¥140 trillion (¥{=f.cnGdpYuan} × 10<sup>8</sup>); growth was {=f.cnG25}%, with year-on-year growth in the four quarters of {=f.cnQ1}%, {=f.cnQ2}%, {=f.cnQ3}% and {=f.cnQ4}%; GDP per person was ¥{=f.cnPcY} (about US${=f.cnPcU} at the average exchange rate for the year); and the population at year-end fell by about 3.39 million ({=f.cnPop} × 10<sup>4</sup>). Published 19 October 2026: third-quarter growth was {=f.cnQ326}% year on year, and {=f.cn9m}% for the first three quarters; the 2026 target is 4.5%–5%. {#e2}
- <span class="tag h">Established</span> **The scale of the middle-income trap.** World Bank, *World Development Report 2024* (1 August 2024): since 1990 only {=f.wbEscaped} middle-income economies have risen to high income, and at the end of 2023 {=f.wbStuck} middle-income countries remained. {#e3}
- <span class="tag h">Established</span> **Solar and battery prices.** IRENA and other sources, compiled by Our World in Data (updated 23 October 2026): the module price in 2025 was US${=ch7.p1} per watt (2025 dollars), against US${=ch7.p0} in 1975. BloombergNEF: the 2025 average price of lithium-ion battery packs was US${=f.bnef} per kilowatt-hour. {#e4}

### Demonstrated: experiments, data and model-based calculations {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **AI speed-ups on single tasks:** writing took {=f.noyT}% less time (Noy and Zhang, 2023), customer-support agents resolved {=f.brynA}% more issues per hour, and {=f.brynN}% more for novices (Brynjolfsson et al., 2025); experienced developers in familiar codebases were {=f.metr}% slower (METR, July 2025). The effect depends strongly on the task and the person. {#d1}
- <span class="tag m">Demonstrated</span> **Learning curves:** the solar learning rate fitted in chapter 7 on 1975–2025 data is {=ch7.lrAll}%, but it varies between {=ch7.lr1}% and {=ch7.lr3}% across periods. {#d2}
- <span class="tag m">Demonstrated</span> **China's growth split:** using Penn World Table version 11.0, the TFP residual of chapter 5 fell from {=ch5.cn3tfp} points a year in 2000–2010 to {=ch5.cn5tfp} points in 2019–2023 (the result depends on official data and on how α is chosen). {#d3}

### Estimates and what different parties claim {#h.claim .sub3}

::: lab ch11-model
model.title: Each estimate of AI's productivity effect, on one scale
model.how: The estimates use different units. Acemoglu's is the cumulative rise in TFP over ten years; Aghion and Bunel's is how many extra points a year productivity grows; Goldman Sachs and Anthropic's are how many extra points a year labour productivity grows. Here all are converted to "extra percentage points a year". Tick the conversion, and TFP-based estimates are converted to labour productivity by dividing by (1 − α).
ctl.conv: Convert TFP to labour productivity
ctl.a: Capital share α
cv.aria: Range bars for the four estimates on a scale of extra percentage points per year
e.acemoglu: Acemoglu (2024)
e.aghion: Aghion and Bunel (2024)
e.goldman: Goldman Sachs (2023)
e.anthropic: Anthropic (2025)
cv.x: Extra percentage points a year →
say.tfp: Without conversion, Acemoglu's estimate is about {ace} a year of extra TFP growth; Aghion and Bunel's range is {agLo} to {agHi}; Goldman Sachs and Anthropic are on a labour-productivity basis and cannot be compared directly.
say.lp: Converted to labour productivity at α = {a}: Acemoglu roughly {ace} a year; Aghion and Bunel {agLo} to {agHi}; Goldman Sachs {gs}; Anthropic {an}. Anthropic's figure is {ratio} the upper end of Acemoglu's.
:::

- <span class="tag l">Estimate</span> <strong>Acemoglu (May 2024, NBER working paper 32487; published in *Economic Policy* in 2025):</strong> TFP rises by no more than {=ch9.tfp}% over ten years, and less than {=ch9.tfpHard}% once easy and hard tasks are distinguished; GDP rises by {=f.aceLo}% to {=f.aceHi}%. The published abstract gives the same 0.66% and 0.53%; the GDP range is from the NBER working paper (May 2024). The 0.71% still quoted in some summaries is from the April 2024 draft; later versions give 0.66%. {#c1}
- <span class="tag l">Estimate</span> **Aghion and Bunel (June 2024):** using Acemoglu's framework with a different set of inputs, AI raises productivity growth by {=f.agLo} to {=f.agHi} extra percentage points a year, with a median of {=f.agMid}; by analogy with past technology waves, the figure is 0.8 to 1.3 points a year. {#c2}
- <span class="tag l">Estimate</span> **Goldman Sachs (March 2023):** after broad adoption over a decade, US labour productivity growth would be about {=f.gs} points a year higher, and global GDP about 7% higher. {#c3}
- <span class="tag l">Claimed by a party</span> **Anthropic (November 2025):** from 100,000 Claude conversations, it estimates single-task speed-ups of about 80%; extrapolated, under the assumption that existing models are adopted over ten years, this would raise US labour productivity growth by about {=f.an}% a year, roughly twice the average annual pace since 2019. The authors say this is not a forecast and does not count the time people spend checking results outside the conversations. Anthropic is an AI company with a stake in the conclusion; this essay was also written by Claude, Anthropic's model, so readers should weigh this together with the other estimates. {#c4}
- <span class="tag l">Debate</span> **Will AI speed up the production of ideas?** If AI can substitute for researchers (the R in the chapter 6 model), it affects the long-run growth rate itself, not only a one-off rise in level; papers by Aghion, Jones and others discuss this possibility, and whether it could be held back by "the hardest parts to automate". There is no direct macro evidence yet. {#c5}

The estimates differ widely, not mainly because of arithmetic errors, but because four inputs differ: how many tasks are affected, how fast they are adopted, how much each saves, and whether new tasks appear. The model in chapter 9 can take any one estimate's assumptions as input. {.take}

## When someone says "productivity is about to take off", ask five questions first {#ch12}

::: strings
toc: Five questions to ask first
:::

Whether a country can keep getting richer, or whether a technology can raise productivity, cannot be judged from a single growth figure. Put that figure through the five questions below, and you can roughly see where it comes from and how long it can last. {.law}

{.qs}
- **Is growth from piling up inputs, or from TFP?** Growth in capital and labour meets diminishing returns and demographic limits; only TFP can last over the long run (chapters 2–5). {#q1}
- **How far is one from the frontier?** The further behind, the more one can grow by borrowing technology and accumulating capital; the closer to the frontier, the more growth must come from one's own innovation (chapters 4 and 8). {#q2}
- **Is the claim about levels or growth rates?** A one-off 1% rise and an extra point of growth every year differ tenfold after ten years; AI estimates often mix these up (chapters 9 and 11). {#q3}
- **Is the evidence from single tasks or from the whole economy?** Speed-ups in experiments must be multiplied by the share affected, and must wait for organisational adjustment; the J-curve means the first few years of data may look worse (chapter 10). {#q4}
- **Are the data reliable?** TFP is subtracted, so it is very sensitive to α and to the statistics for GDP and the capital stock; different databases can give very different numbers for the same country (chapters 1 and 5). {#q5}

Back to the opening question. Rich countries are rich because, over a long period, they kept raising what each person can produce: first through capital, and ultimately through ideas; most economists would add institutions that make people willing to invest, learn and invent, though how much they weigh against geography and education is still debated. Whether AI makes this faster depends on how many tasks it can take over, how quickly organisations absorb it, and whether it can speed up the production of ideas themselves. By the end of 2026, the first has many experiments behind it; the last two will have to wait for the data. {#sum .sum}

::: footer
**Sources.** GDP per person: Bolt and van Zanden, Maddison Project Database 2023, read through Our World in Data. Growth accounting: Feenstra, Inklaar and Timmer, Penn World Table 11.0 (7 October 2025), read through FRED (rgdpna, rnna, emp, hc, labsh, rtfpna). Solar: Our World in Data, "Solar photovoltaic module prices vs. cumulative capacity" (updated 23 October 2026; Nemet 2009, Farmer and Lafond 2016, IRENA 2025/2026). Batteries: BloombergNEF press release, 9 December 2025. China: National Bureau of Statistics, *Statistical Communiqué on the 2025 National Economic and Social Development* (28 February 2026) and third-quarter 2026 data release (19 October 2026, as reported in the news); IMF 2025 Article IV consultation with China (18 February 2026) and IMF Working Paper WP/25/155 (August 2025); UN, *World Population Prospects 2024*, read through Our World in Data. World Bank, *World Development Report 2024*. AI: Acemoglu (2024), NBER WP 32487; Aghion and Bunel (2024), "AI and Growth: Where Do We Stand?"; Goldman Sachs Research (March 2023); Anthropic, "Estimating AI productivity gains from Claude conversations" (November 2025); Noy and Zhang (2023), *Science* 381; Peng et al. (2023); Brynjolfsson, Li and Raymond (2025), *QJE* 140(2); METR (10 July 2025); Humlum and Vestergaard (2025), NBER WP 33777; Bick, Blandin and Deming (2025), St. Louis Fed; FRED blog (August 2026); Brynjolfsson, Rock and Syverson (2021), *AEJ: Macroeconomics* 13(1); US Bureau of Labor Statistics productivity release (5 November 2026). Theory: Solow (1956, 1957); Mankiw, Romer and Weil (1992); Romer (1990); Jones (1995); Bloom, Jones, Van Reenen and Webb (2020), *AER* 110(4); Young (1995), *QJE* 110(3); Krugman (1994); Acemoglu, Johnson and Robinson (2001), *AER* 91(5); Albouy (2012), *AER* 102(6); Gallup, Sachs and Mellinger (1999); Glaeser et al. (2004), *Journal of Economic Growth* 9(3); Wright (1936); Hulten (1978); Nobel Prize official site. Item-by-item sources, and what has not been checked, are in BRIEF.md linked from this page's contents.

**Models.** Chapter 1 is compounding and the Maddison data; chapters 2–4 are a discrete Solow model on the Cobb–Douglas production function; chapter 5 is growth accounting; chapter 6 is Jones (1995) semi-endogenous growth; chapter 7 is a log–log least-squares fit on real data; chapter 8 is the ratio to the US from the Maddison data; chapter 9 is Acemoglu's (2024) Hulten-theorem calculation; chapter 10 is a J-curve toy with intangible capital; chapter 11 converts each estimate to a common unit. Everything lives in models.js and data.js; every number on the page is recomputed from the models by tests/models.cjs. This essay was written by an AI (Claude) and is not investment advice.
:::
