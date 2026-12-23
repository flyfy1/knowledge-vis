---
lang: en
title: Wealth Inequality and the Gini Coefficient: Why the Rich Get Richer · A Hands-on Essay
desc: What the Gini coefficient means, how to calculate it and its value by country, then how luck, returns, pay, marriage, inheritance and tax move inequality.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.yrs: {v} years
u.gen: {v} generations
u.gen1: {v} generation
u.of100: {v} of 100
u.nolimit: no limit
u.never: never fades
w.inc: income per person
w.con: consumption per person
c.NAM: Namibia
c.COL: Colombia
c.ZAF: South Africa
c.BRA: Brazil
c.TUR: Türkiye
c.MEX: Mexico
c.USA: United States
c.MYS: Malaysia
c.PHL: Philippines
c.VNM: Vietnam
c.CHN: China
c.IDN: Indonesia
c.ITA: Italy
c.NGA: Nigeria
c.AUS: Australia
c.DEU: Germany
c.ESP: Spain
c.THA: Thailand
c.RUS: Russia
c.KOR: South Korea
c.GBR: Britain
c.JPN: Japan
c.FRA: France
c.CAN: Canada
c.DNK: Denmark
c.SWE: Sweden
c.NOR: Norway
c.NLD: Netherlands
c.CZE: Czechia
c.SVN: Slovenia
c.SVK: Slovakia
c.IND: India
:::

# Wealth Inequality and the Gini Coefficient: Why the Rich Get Richer {#hero}

::: strings
kicker: Society · Inequality · A hands-on essay
:::

Give everyone the same start and the same fair rules.<br>Why does the money still end up with a few? {.sub}

**The Gini coefficient is a number from 0 to 1 that measures how unevenly income or wealth is shared: 0 means everyone has the same, and the closer it gets to 1, the more a few people hold.** In one sentence, it tells you how far apart two people picked at random are on average. In the World Bank's latest figures the United States scores 41.8 (0.418 written as a percentage), Sweden 29.3 and China 36.0, though those three do not all measure the same thing. This essay first shows you how to work one out, then how to read the figures for different countries, and then turns to the harder question of what pulls people apart. There are several answers. Luck builds up, wealth earns a return, pay differs, people marry people like themselves, and parents pass their position on. Taxes, transfers and plain spending pull the other way. The rich do not always get richer: the top 1% of American households held 39% of all wealth in 2016 and 35% in 2022. {.lead}

You need no economics, only arithmetic. The essay was written by an AI. Figures for real countries come from the sources listed at the end, each with its year and definition; wherever a model or its settings are my own invention, the text says so on the spot. Whether inequality should be reduced, and by how much, is a question of values on which people differ. You will find mechanisms, evidence and what each choice costs, but no verdict, and nothing here is financial advice. {.note}

## What Does the Gini Coefficient Mean? {#ch1}

::: strings
toc: What does it mean?
:::

Pick two people at random and see how far apart they are; divide that average gap by the average income, then by 2, and you have the Gini coefficient. {.law}

Five people work on the same street and earn 2, 4, 6, 8 and 30 dollars a day (I made the numbers up to keep the sums easy). The average is 10 dollars, yet four of the five earn less than that, and the average hides it (for why this is so common, see [[numbers-lie#c8|Every Number Was True, and the Conclusion Was Still Wrong, chapter 8]]). We want a number that says how uneven the split is.

The Italian statistician Corrado Gini proposed a direct one in 1912: **look at the gaps between people**. Pick one of the five and note their income, put them back, pick again, and take the difference. Do this for every possible pair of picks and average the results.

::: diagram dg-pairs keys=dg.pairs
cap: Fig. 1. The gaps between the five incomes, 5 × 5 = 25 boxes in all. On the diagonal each person is compared with themselves, so the gap is 0. Stronger colour means a bigger gap.
aria: A table of five rows and five columns, both labelled 2, 4, 6, 8, 30, with the difference in each box; the last row and column have the largest differences
top: Each box = gap between two incomes
s1: The 25 boxes add up to 240, average 9.6
s2: 9.6 ÷ (2 × 10) = 0.48
:::

The 25 gaps add up to {=ch1.sum}. Divided by 25, the average gap is {=ch1.gap} dollars. The average income is 10 dollars, so the average gap is 96% of the average income. Halve that and you get {=ch1.g}, the Gini coefficient of this street. Why halve it? So that the largest possible value is 1: in a big crowd where one person has all the money, the average gap comes close to twice the average income.

It works backwards too. If you hear that a country has an income Gini of 0.4, double it to get 0.8: **two people picked at random differ, on average, by 80% of the average income.**

The Gini measures relative gaps. Double all five incomes and the gaps double, but so does the average, and the Gini stays where it was. Give each of the five an extra 10 dollars and the gaps stay the same while the average rises, so the Gini falls. It therefore says nothing about how rich people are. A place where everyone is very poor can have a low Gini.

Nor does it say where the gaps came from or whether they are fair. A Gini of 0.48 might come from inheritance, or from one person doing several times the work. Age matters as well: people earn less when young and more in mid-career, so a group with identical lifetime earnings still looks unequal in any single year. {.take}

## How Do You Calculate the Gini Coefficient? {#ch2}

::: strings
toc: How to calculate it (try it yourself)
:::

Line people up from poorest to richest and plot how much the poorest so many have between them; the further the curve sags, the higher the Gini. {.law}

The method in chapter 1 compares every pair of people, which is slow work for a country of hundreds of millions. The usual way is to draw a line called the **Lorenz curve**, after the American economist Max Lorenz, who introduced it in 1905. Here it is for the same five people, one step at a time.

1. **Line them up.** From smallest to largest: 2, 4, 6, 8, 30. The total is 50. {#s1}
2. **Add as you go.** The poorest person has 2; the poorest two have 6; three have 12; four have 20; all five have 50. {#s2}
3. **Turn that into percentages.** Divide by 50: the poorest 20% of people have 4% of the income, 40% have 12%, 60% have 24%, 80% have 40%, and 100% have 100%. {#s3}
4. **Plot and join the points.** The percentage of people goes along the bottom and the percentage of income up the side. {#s4}

::: diagram dg-lorenz keys=dg.lorenz
cap: Fig. 2. The Lorenz curve of the five people, to scale. The dashed line is what you would see if everyone had the same. Gold is area A, between the two lines; blue is area B, under the curve.
aria: Square chart with a dashed diagonal from bottom left to top right and a gold line sagging below it through 20% of people with 4% of income, 40% with 12%, 60% with 24%, 80% with 40%, ending at 100%
eq: Dashed: everyone has the same
x: Share of people, poorest first
y: Share of total income
f: Gini = A ÷ (A + B)
:::

If everyone had the same, the poorest 20% would have 20% and the line would be the diagonal. The more uneven the split, the further the curve sags. **The Gini coefficient is area A, between the two lines, divided by A + B, the whole triangle under the diagonal.**

5. **Find the area.** B is made of five strips, each 0.2 wide and as high as the average of its two ends. Together: 0.2 × (0.02 + 0.08 + 0.18 + 0.32 + 0.70) = {=ch2.area}. The whole triangle is 1/2, so A = 0.5 − {=ch2.area} = {=ch2.A}, and the Gini is {=ch2.A} ÷ 0.5 = {=ch1.g}. {#s5}

That matches the answer from comparing pairs, and not by coincidence: the two formulas are mathematically equal. As a formula:

Gini coefficient = 1 − 2 × area under the curve {#f1 .f}

In a spreadsheet, put the incomes in A1 to A5 from smallest to largest and the line below gives the answer. If you have some other number of people, n, change the ranges, change the first 5 to n, and change 6/5 to (n+1)/n.

=2\*SUMPRODUCT(ROW(A1:A5),A1:A5)/(5\*SUM(A1:A5))-6/5 {#f2 .f}

::: lab ch2-model
model.title: Work out a Gini coefficient yourself
model.how: Type in the income or wealth of five people and the curve and result will follow. Start with "One takes all", then go back to the example and compare "Double all" with "Add 10 each".
ctl.p1: Person 1
ctl.p2: Person 2
ctl.p3: Person 3
ctl.p4: Person 4
ctl.p5: Person 5
btn.ex: The street
btn.eq: All equal
btn.one: One takes all
btn.x2: Double all
btn.add: Add 10 each
cv.aria: Lorenz curve with the share of people along the bottom, poorest first, and the share of the total up the side; the dashed line is equality and the gold line is your five numbers
cv.x: Share of people, poorest first
cv.eq: everyone equal
cv.lor: your five numbers
read.g: Gini coefficient
read.mean: Average per person
read.gap: Average gap between two
read.top: Largest share
say.line: The 25 gaps add up to {sum}, so the average gap is {gap}. {gap} ÷ {two} (twice the average of {mean}) = <em>{g}</em>.
say.eq: Everyone has the same, the curve lies on the dashed line, and the Gini is <em>0</em>.
say.one: One person has almost everything, and the Gini is <em>{g}</em> rather than 1: with only 5 people the maximum is 1 − 1/5 = 0.8.
say.zero: All five numbers are 0, so there is nothing to share. Enter at least one number above 0.
:::

Press "One takes all" and you get {=ch2.one}, not 1. With n people the maximum is 1 − 1/n, which approaches 1 as the crowd grows. So the Gini of a small group cannot be set directly beside that of a large country. Some software corrects for this by multiplying by n/(n − 1), which amounts to comparing only two different people and never a person with themselves: the street goes from 0.48 to 0.60, and one person taking all gives exactly 1. Both versions are in use and they hardly differ for a large population, so if your answer does not match your software, check which one it uses.

**Wealth can be negative.** Someone who owes more than they own has net wealth below zero. The curve then dips under the zero line at first, and the Gini can even exceed 1. That is rare for income and common for wealth. The calculator here does not take negative numbers and treats them as 0. {.take}

## What Is the Gini Coefficient by Country? {#ch3}

::: strings
toc: Gini by country
:::

Check what was measured before you look at the size of the number: income or consumption, before or after tax, per household or per person, each changes the answer. {.law}

These are the latest figures for 32 countries from the World Bank's Poverty and Inequality Platform, retrieved on 23 December 2026 and sorted from high to low. The World Bank writes them from 0 to 100, so 41.8 means 0.418. The small print under each name says whether income or consumption was measured; figures of the two kinds should not be ranked against each other.

::: html countries
:::

**Do not read this as a league table.** Some countries ask about income and others about consumption. Rich households save part of their income, and families having a bad year borrow to get by, so consumption is usually more even than income. One Philippine survey for 2023 has both: 39.3 by income and 35.2 by consumption. India's 23.0 is for consumption and Sweden's 29.3 is for income; the pair does not show that India is more equal than Sweden.

**There are two common answers for China.** The China Statistical Yearbook 2025 gives 0.465 for both 2023 and 2024, based on disposable income per person. The World Bank gives 0.360 for 2022, based on consumption. Neither is a mistake; they measure different things, one income and the other consumption. The World Bank also converts city and country prices separately, and because the countryside is cheaper, that makes the gap between the two look smaller. You cannot subtract one from the other or say that China "fell from 0.465 to 0.360". Singapore is not in this World Bank series.

::: lab ch3-model
model.title: Put two countries on one chart
model.how: Choose two countries. The data are the World Bank's shares for each tenth of the population, and both the curves and "worked out here" come from those ten numbers. Watch whether the two countries measure the same thing.
ctl.a: First country
ctl.b: Second country
cv.aria: Two Lorenz curves, gold for the first country and blue for the second, with a dashed line for equality
cv.x: Share of people, poorest first
cv.eq: everyone equal
read.g: World Bank Gini
read.m: Worked out here
read.t: Richest 10% have
read.b: Poorer half have
say.same: {a} ({ya}) {ga}, {b} ({yb}) {gb}; both measure {ta}. The richest tenth have <em>{ra} times</em> and <em>{rb} times</em> as much as the poorest tenth.
say.mix: {a} ({ya}) {ga} measures {ta}; {b} ({yb}) {gb} measures {tb}. <em>The definitions differ, so the two cannot be ranked directly.</em>
say.one: {a} ({ya}) {ga} measures {ta}. The richest tenth have <em>{ra} times</em> as much as the poorest tenth.
:::

The value worked out here is always a little below the published one: {=ch3.usMine} against {=ch3.us} for the United States. With only ten group totals to go on, I have to treat everyone inside a group as equal, and the gaps within each group are lost.

**One country, measured differently, gives a different number.** The United States publishes the most versions, so it makes a good example.

::: diagram dg-us keys=dg.us
cap: Fig. 3. Nine Gini coefficients for one country, the United States, to scale. Red is wealth, gold is income before tax, blue is income after tax or the World Bank's income per person. Years: Survey of Consumer Finances 2022, Census Bureau 2025, World Bank and OECD 2024.
aria: Nine bars: wealth 0.83, Survey of Consumer Finances income 0.61, OECD market income 0.508, Census household income 0.490, adjusted for household size 0.468, after tax 0.448, after tax and adjusted 0.420, World Bank 0.418, OECD disposable income 0.398
scfWealth: Wealth, households (SCF)
scfInc: Income, households (SCF)
mrkt: Before tax and transfers (OECD)
census: Pre-tax, households (Census)
censusEq: Same, adjusted for size
post: After tax, households (Census)
postEq: After tax, adjusted for size
wb: Income per person (World Bank)
oecd: Disposable income (OECD)
:::

Counting households looks more unequal than counting people, partly because some households are one person and others have two earners. The Survey of Consumer Finances (SCF) deliberately visits more wealthy families, so it sees the top more clearly and its income figure is higher. "What is the US Gini coefficient?" therefore has no single answer. Ask whose, which year, and what kind of income.

**Is 0.4 a warning line?** Chinese news reports often say so. China's own National Bureau of Statistics puts it plainly in an explainer: no international organisation or textbook has set a right standard for the Gini coefficient. It goes on to say that many people regard 0.3 to 0.4 as reasonable and 0.4 to 0.5 as too wide a gap. So 0.4 is a widely repeated rule of thumb, not an agreed standard.

**The same Gini can describe very different places.** In the society on the left, half the people have nothing and the other half share equally. On the right, 99 people out of 100 share 49% equally and the last one has 51%. Both score 0.50.

::: diagram dg-same keys=dg.same
cap: Fig. 4. Two imaginary societies, both with a Gini of 0.50, to scale. On the left the trouble is at the bottom, on the right at the top.
aria: Two Lorenz charts: on the left the line runs along the bottom to the halfway point and then rises straight; on the right it rises gently until 99% of people hold 49% and then jumps to 100%
a1: Half have nothing,
a2: the rest share evenly
b1: 1% have 51%,
b2: the rest share evenly
:::

So one number is not enough; look at what each end has as well. Household surveys also share a weakness. The very rich are few, hard to sample and not always willing to answer, so the top tends to be missed. [[how-an-economy-is-measured#ch5|How an Economy Is Measured, chapter 5]] covers the other half of the story: average income can rise without the median following. {.take}

## Is Wealth Inequality the Same as Income Inequality? {#ch4}

::: strings
toc: Income and wealth
:::

Income is the tap and wealth is the bathtub: a small difference in the tap, left running for decades, makes a large difference in the tub. {.law}

Two colleagues are paid the same. One spends it all each month and the other puts a little aside. Their payslips are equal; twenty years later their bank balances are far apart. **Income** is money that flows in over a period. **Wealth**, also called net worth, is what you own at one moment minus what you owe.

::: diagram dg-bath keys=dg.bath
cap: Fig. 5. Income flows in, spending flows out, and what is left builds up as wealth, which itself brings in income. A sketch, not to scale.
aria: Sketch of a bathtub filled by two streams, pay and returns on wealth, holding wealth, with a drain for spending and tax
in: Pay
ret: Returns on wealth
w: Wealth
w2: what you own minus what you owe
out: Spending and tax
:::

The Federal Reserve's Survey of Consumer Finances asks the same families about both. In 2022 the Gini for American households was 0.61 for income and 0.83 for wealth, and the top 1% of households held 35% of all wealth (Kuhn and Ríos-Rull, 2025). For the whole world, the World Inequality Report 2026 estimates that the richest 10% own about three-quarters of all wealth and the poorer half only 2%.

Why is wealth more concentrated? First, it builds up, and savings earn returns of their own. Second, it can be zero or negative, and many people have no savings. Third, age. Suppose everyone saves the same amount every year for 45 years, with no interest, so that all lives are identical. Photograph them all on one day: people who have just started work have almost nothing and those about to retire have the most, and the Gini of that snapshot is {=ch4.saver} (a deliberately bare example of my own). Nobody is luckier than anyone else, and the picture is unequal all the same.

**A country with even incomes need not have even wealth.** In the World Inequality Database's estimates for 2021, the top 1% of people received 13% of pre-tax income in Britain and 10% in Sweden. For wealth, the top 1% held 21% in Britain and 28% in Sweden. The sociologists Nora Waitkus and Fabian Pfeffer compared 15 rich countries and found that wealth inequality and income inequality follow different patterns. Waitkus offers a likely reason for Sweden: with generous public pensions, education and health care, ordinary people have less need to build up savings. Pension rights are usually left out of wealth, so on paper ordinary families own little.

Wealth is harder to measure than income. The figures for Sweden and Britain are estimates that combine tax records, surveys and national accounts, not a direct count. When you see a ranking by wealth, first ask whether public pensions are included. {.take}

## Can Luck Alone Make the Rich Richer? {#ch5}

::: strings
toc: What luck alone can do
:::

When wins and losses are proportional to the money at stake, even a fair coin drives wealth towards a few; that shows luck is enough to concentrate wealth, not that real gaps come from luck. {.law}

You have 100 dollars and a fair coin: heads you gain 20%, tails you lose 20%. Win then lose: 100 → 120 → 96. Lose then win: 100 → 80 → 96. One win and one loss ought to cancel out, yet you are 4 dollars down, because the 20% you lose comes off a bigger number than the 20% you gain is added to.

::: diagram dg-bet keys=dg.bet
cap: Fig. 6. Two tosses of a fair coin. All four outcomes are equally likely and the average is still 100, but three of the four end below 100.
aria: Tree diagram: 100 splits into 120 and 80, then into 144, 96, 96 and 64
mean: Average: (144 + 96 + 96 + 64) ÷ 4 = 100
typ: Most common result: 96
:::

After many tosses, a handful of people on long winning streaks hold the average up while most slide down. Put this into a crowd of people trading with one another and you have the **yard-sale model** studied by physicists and economists. Each round everyone is paired at random, the stake is a fraction of the **poorer** person's wealth, and a fair coin decides who wins. Nobody is cleverer and nobody cheats.

[[scarcity-moves#c9|Scarcity Moves, chapter 9]] uses this model and lets you watch it run. Here we ask two further questions: why it does not stop, and how much sharing it takes to hold it back. The number of people, the stake and the levy are my own choices, not estimates from any real economy.

::: lab ch5-model
model.title: 100 people, equal starts, a fair coin
model.how: The top chart lines up the 100 people from poorest to richest; the bottom one follows the Gini. Drag "Rounds" to move through time, then raise the levy from 0 to 1%, which is shared out equally. Press "New luck" and see which results stay the same. The model shows what luck can do, not where real gaps come from.
ctl.t: Rounds of trading
ctl.s: Stake (share of the poorer one's wealth)
ctl.c: Levy each round, shared equally
btn.new: New luck
cv.aria: Bar chart of the wealth of 100 people from least to most, the richest 10 in gold, with a dashed line at the average
cv.aria2: Line chart of the Gini coefficient against rounds of trading
cv.x: 100 people, poorest to richest
cv.x2: Rounds of trading
cv.top: richest 10
cv.rest: other 90
cv.avg: average
cv.g: Gini coefficient
read.g: Gini coefficient
read.top: Richest 10 have
read.bot: Poorer 50 have
read.bel: Below their start
say.start: No trades yet: everyone has 1 share.
say.free: After {t} rounds of fair trades the richest 10 hold <em>{top}</em>, the poorer 50 hold {bot} between them, and the richest person has {max} times the average.
say.levy: With {c} collected and shared out each round, the Gini after {t} rounds is <em>{g}</em> and the richest 10 hold {top}. Gaps remain, but they no longer run all the way.
:::

At the default settings, after 300 rounds the Gini is {=ch5.g}, the richest 10 hold {=ch5.top}%, the poorer 50 hold less than 1% between them, and {=ch5.below} people are below where they started. Over 20 different runs of luck the winners change every time, yet the Gini always lands between {=ch5.lo} and {=ch5.hi}. Carry on to 1,000 rounds and the richest 10 hold {=ch5.top1000}% on average. Boghosian, Johnson and Marcq proved that, in the limit where each stake is very small, this kind of trade without redistribution ends with all the wealth gathered at the very top.

Why does it not stop? Because the stake is set by the poorer side. For the poorer person it is 20% of all they have; for the richer one it is small change. The rich can afford to lose many times over, while a few losses in a row are hard for the poor to recover from. A levy of just 1% a round, shared equally, brings the average Gini over the 20 runs from {=ch5.mean} down to {=ch5.chi1}; a levy of 5% brings it to {=ch5.chi5}.

**A model that can produce inequality does not show that real inequality is luck.** Here there is no work, skill, saving, enterprise or inheritance, and total wealth never grows; it only changes hands. Real trades usually leave both sides better off and are not bets. The model shows one thing: a gap on its own does not prove that someone worked harder, and it does not prove that someone did wrong. To learn how much each cause matters you need data, which is what the next chapters are about. {.take}

## Returns on Capital: What Does "r > g" Mean? {#ch6}

::: strings
toc: Returns and r > g
:::

When wealth earns more than the economy grows, gaps get an amplifier; how far they stretch depends also on how much the rich spend, pay in tax and divide among children, and on how much luck there is. {.law}

A sum of money earns 5% a year and a family's pay rises 2% a year. If none of the money is spent, it pulls further and further ahead of the pay (for why it grows by multiplying, see [[compound-interest#step0|Compound Interest and Discounting]]). Economists write **r** for the average rate of return on wealth and **g** for the growth rate of the economy. Thomas Piketty's Capital in the Twenty-First Century, published in English in 2014, made "r > g" famous.

Facts first. Jordà and colleagues assembled the returns on shares, housing, bonds and short-term government bills in 16 advanced economies from 1870 to 2015. Over the long run, they found, the weighted average return on wealth was about twice the growth rate. Apart from wartime, r above g is the normal state of affairs.

Why, then, does one family not own everything? Because r is counted before anyone spends the money or divides it up.

::: diagram dg-forces keys=dg.forces
cap: Fig. 7. Forces that pull wealth apart and forces that pull it together. A sketch; it does not show how strong each one is.
aria: Two columns of boxes. Red, pulling apart: return on capital, luck in returns, higher returns for the rich, more saving by the rich. Green, pulling together: growth in pay, spending, splitting among children, taxes and transfers
apart: Pull apart
tog: Pull together
r: Return on capital r
luck: Luck in returns
scale: Rich earn more
save: Rich save more
g: Growth in pay g
spend: Spending it
split: Split among heirs
tax: Tax, transfers
f: Inequality = where the tug-of-war settles
:::

The model below turns the tug-of-war into one line. It is a simplified model of my choosing, and the values for returns, growth, spending and luck are my own settings, not estimates for any country. Each person's wealth earns r a year, a share c of it is spent or paid in tax, and returns carry some luck, σ (sigma). Everyone also saves the same amount from their pay. Average wealth grows by g a year. The amount by which someone is ahead of the average then shrinks each year by the fraction:

pull towards the average = g + c − r {#f1 .f}

::: lab ch6-model
model.title: Where the tug-of-war ends: the share of the richest 1%
model.how: The return r runs along the bottom. The gold line is the long-run share of the richest 1%, the red dot is your setting, and in the pink zone there is no resting point. Push r slowly from 5% to 6%, then go back and change the luck σ.
ctl.r: Return on wealth r
ctl.g: Growth rate g
ctl.c: Spent or taxed each year c
ctl.s: Luck in returns σ
cv.aria: Curve with the return on wealth along the bottom and the long-run share of the richest 1% up the side; it is flat at first, then climbs steeply and enters a pink zone where r reaches g plus c
cv.x: Return on wealth r
cv.top: long-run top 1% share
cv.g: growth rate g
cv.now: your setting
read.k: Pull to average, a year
read.top: Richest 1% hold
read.g: Gini coefficient
read.h: A lead halves in
say.rg: r is {gap} percentage points above g, yet the gap does not widen for ever, because {c} is spent or taxed each year. In the long run the richest 1% hold <em>{top}</em>, and a lead takes {h} years on average to halve.
say.gr: r is no higher than g. Luck still creates gaps: in the long run the richest 1% hold <em>{top}</em>.
say.run: r − g is {gap} percentage points, which matches or exceeds the {c} spent or taxed each year. Nothing pulls back any more, and <em>in this model the gap keeps widening</em>.
:::

At the default settings r is 5% and g is 2%, so r is well above g, and still the gap settles: the richest 1% end up with {=ch6.top}%. The real threshold is whether r minus g exceeds c. The curve steepens as it gets closer: raise r by half a point, to 5.5%, and the share jumps from {=ch6.top}% to {=ch6.top55}%. Go back and cut σ from 20% to 10%, and the share falls to {=ch6.topS}%. In this model there are no very rich people without luck; the rate of return only magnifies it.

The top end of the model follows a **power law**: each step up the ladder cuts the number of people by a fixed proportion, and there is no "typical rich person". The physicists Bouchaud and Mézard solved an equation of the same kind in 2000. Hubs in networks have long tails like this too, there because whoever has more links finds it easier to gain new ones; see [[how-small-choices-become-big-patterns#ch4|How Small Choices Become Big Patterns, chapter 4]]. Whether real data follow a strict power law at the top is argued over in both fields.

**Do the rich really earn higher returns?** Norway has a wealth tax, so its tax records show what each person owns. Using data for 2005 to 2015, Fagereng and colleagues found that between the 10th and the 90th percentile of net worth, the average return rises by 18 percentage points before tax and 10 after. Part of that large gap comes from people near the bottom, who carry heavy debts and pay interest on them. The part that stays with the same person year after year is worth about 3.5 points.

**How much can "r > g" explain?** Two serious objections, and a clarification from Piketty himself:

- Acemoglu and Robinson (2015) argue that "general laws of capitalism" ignore politics and institutions. In regressions across many countries they find no evidence that a larger r − g raises the income share of the top 1%. That is a share of income, not of wealth. {#o1}
- Rognlie (2015) looked at seven large developed economies and found that, after depreciation, the long-run rise in capital's share of income came entirely from housing, not from factories and machines. For why housing is expensive, see [[why-housing-costs-so-much#ch2|Why Housing Costs So Much, chapter 2]]. {#o2}
- Piketty himself wrote in 2015 that he does not see r > g as the only or even the primary tool for explaining changes in income and wealth in the twentieth century, when institutional change and political shocks played a large part; nor does he think it useful for explaining gaps in pay. {#o3}

The model is meant only to make the mechanism visible. It gives everyone the same average return, fresh luck every year and the same pay; that last assumption is especially unreal, and the next chapter takes it up. One more thing is easily missed. At the default settings a lead takes {=ch6.half} years on average to halve, so "the long run" is long enough for the rules to change several times. {.take}

## How Much Do Pay and Marrying Someone Similar Matter? {#ch7}

::: strings
toc: Pay and marriage
:::

Most families live on pay, so how pay is divided settles most of the gap in incomes; how two people form a household then stretches or shrinks it a little. {.law}

A singer's recording can sell to ten million people; a barber can cut a dozen or so heads a day. When technology lets the best serve more customers, income gathers at the top, which is called the **superstar effect**. For most people other forces matter more: supply and demand for skills, industry and region, bargaining power. [[where-wages-come-from#ch4|Where Wages Come From, chapter 4]] covers the race between education and technology, and its chapter 2 what happens when there is only one employer, so I will not repeat them.

**It also matters which firm you work for.** Using large-scale US records that match workers to employers from 1978 to 2013, Song and colleagues found that one-third of the rise in earnings inequality happened inside firms and two-thirds between firms. Good firms did not mostly become more generous; highly paid people increasingly joined high-paying firms and worked alongside one another.

People also gather at home. When a doctor marries a doctor, two high salaries enter one household, and elsewhere two low ones do. Economists call it **assortative mating**. How far can it stretch the gaps between families? The model below is my own: ten equally large pay groups, the same distribution for both partners, and a size of pay gap that I chose. It works out every combination exactly.

::: lab ch7-model
model.title: Who marries whom, and what it does to family incomes
model.how: The middle is random matching. To the right, more and more people marry within their own pay group; to the left, more high earners marry low earners. The dashed line is the Gini for individuals. Then drag the pay gap and see which slider matters more.
ctl.s: Matching
ctl.sd: Size of pay gaps
cv.aria: Curve running from opposites through random to alike along the bottom, with the Gini up the side; the gold household line rises to the right and meets the dashed line for individuals at the far end
cv.l: opposites
cv.m: random
cv.r: alike
cv.hh: households (per person)
cv.own: individuals
cv.now: your setting
read.own: Gini, individuals
read.g: Gini, households
read.top: Top 10% of households have
read.d: Against random matching
say.rand: Random matching: high and low pay often end up together, and the household Gini is <em>{g}</em>, below the {own} for individuals.
say.like: {p} of people marry within their own group and the rest at random: the household Gini rises from {g0} under random matching to <em>{g}</em>.
say.full: Everyone marries within their own group: gaps between households are as large as between individuals, <em>{g}</em>.
say.opp: {p} of couples pair highest with lowest and the rest are random: the household Gini falls from {g0} under random matching to <em>{g}</em>.
:::

With the default pay gaps, the Gini for individuals is {=ch7.own}. Random matching brings it down to {=ch7.rand} for households: simply forming couples evens out part of the gap. Only when everyone marries their equal does it return to {=ch7.own}. That sets a limit on what matching can do.

The real effect is much smaller, because reality is far from everyone marrying their equal. Eika, Mogstad and Zafar estimate that in 2013 the Gini of US household income was almost 5% higher than it would have been had couples matched at random by education. They also find that changes in such matching over time did little to widen the gap: people with little schooling became more likely to marry each other, college graduates became less so, and the two offset one another.

The model assumes identical distributions for both partners, everyone married and everyone working. In reality there are single people and couples where only one works, and marriage itself changes how much each partner works. It can only show the direction and the limit. {.take}

## How Much of Their Position Do Parents Pass On? {#ch8}

::: strings
toc: Inheritance and mobility
:::

Parents hand down more than money; an inheritance can narrow the wealth gap for a while, and the family you are born into still changes your chances. {.law}

Start with inheritance, where the answer may surprise you. One heir already has 10,000 dollars and another 100,000. The first inherits 10,000 and the second 50,000.

::: diagram dg-heirs keys=dg.heirs
cap: Fig. 8. An example I made up, in thousands of dollars, to scale. After the inheritance the ratio shrinks from 10 times to 7.5 times, while the difference grows from 90,000 to 130,000 dollars.
aria: Bar chart: before, 10 and 100, a ratio of 10; after, 20 and 150, a ratio of 7.5
before: Before inheriting
p: Had less
q: Had more
r1: 10 times
after: With the inheritance (gold)
p2: Had less
q2: Had more
r2: 7.5 times
:::

The Gini looks at relative gaps, so it falls; in dollars, the gap has grown. Real data show both at once. Elinder, Erixson and Waldenström followed the heirs of people who died in Sweden between 2002 and 2004. When the inheritance arrived, the Gini of wealth among the heirs dropped from 0.804 to 0.748, while the absolute gap widened. Once changes in the heirs' behaviour are counted, the drop is 4% to 5% instead of the initial 7%, possibly, the authors say, because heirs who had less spent more of it. Black and colleagues, with 19 years of Norwegian data, find that gifts and inheritances are a small part of what most people receive over the years, except for those with very wealthy parents. Both studies are Nordic, and other countries may differ.

Other things are handed down too: schools, neighbourhoods, contacts, parents' time. To see the overall result, compare where parents and children rank within their own generations. Using tax records for about ten million Americans born between 1980 and 1982, Chetty and colleagues sorted parents and children into fifths by family income.

::: lab ch8-model
model.title: Start in one fifth: where is the family a generation later?
model.how: Choose the parents' fifth and see where the children land. "1 generation" is real data; for later ones I apply the same table again and again. "How much parents matter" is 1 for the measured US, 0 for a lottery, and above 1 for an imagined stickier society.
ctl.from: Parents in
ctl.n: Generations later
ctl.k: How much parents matter
f0: Lowest
f1: 2nd
f2: Middle
f3: 4th
f4: Top
cv.aria: Five bars showing the chance that descendants land in each fifth from lowest to top, with a dashed line at the 20% of equal chances
cv.own: same fifth as the start
cv.oth: other fifths
cv.even: equal chances: 20%
read.top: Reach the top fifth
read.bot: Land in the lowest
read.fade: Start stops mattering in
say.us: Family starting in the "{f}" fifth, generations later: {n}. The chance of being in the top fifth is <em>{top}</em>, and in the lowest <em>{bot}</em>. If the start had no effect, both would be 20%.
say.lot: As in a lottery, the parents' fifth makes no difference: each is 20%.
say.loose: Parents matter less than measured in the US. Generations later: {n}. Top fifth <em>{top}</em>, lowest {bot}.
say.stick: Parents matter more than measured in the US. Generations later: {n}. Top fifth <em>{top}</em>, lowest {bot}; the start takes {fade} generations to all but vanish.
:::

A child of parents in the lowest fifth has a {=ch8.up}% chance of reaching the top fifth; a child of parents in the top fifth has a {=ch8.stay}% chance of staying there. Figures quoted in the same study put the chance of going from lowest to top at 11.7% in Denmark and 13.4% in Canada. The ranks are taken within each country, though, so this does not mean that poor Danish children earn more than American ones.

Using the table over and over makes a [[markov-chains#step3|Markov chain]], in which the next generation depends only on the present one. On that reckoning the effect of the start all but vanishes in {=ch8.fade} generations in the US. **That is too hopeful.** Braun and Stuhler, using records of several generations in Germany, find that occupation and education persist more strongly than two generations would suggest, because some advantages do not show in one generation's figures.

**Moving up the ranks is not the same as earning more than your parents.** There are always five fifths, so when some go up others come down. Ask instead whether children's real incomes exceed their parents'. Another study by Chetty and colleagues estimates that about 90% of Americans born in 1940 out-earned their parents, against about 50% of those born in the 1980s. The main reason was that the gains from growth were shared less evenly, more than that growth slowed.

The chances in the table are averages for groups, not the fate of any child, and they do not give causes: children of high-income parents also tend to have different schools, health and neighbours (see [[how-we-know-what-causes-what#ch1|How Do We Know What Causes What?, chapter 1]]). Because of rounding, the columns of the original table do not add up to exactly 100%, and I have rescaled them. For whether an examination let poor men rise centuries ago, and how historians argue about it, see [[how-the-keju-selected-officials#ch9|How the Keju Worked, chapter 9]]. {.take}

## How Much Do Taxes and Transfers Reduce Inequality? {#ch9}

::: strings
toc: Taxes and transfers
:::

Tax everyone at the same rate, hand it back in equal amounts, and the Gini falls by that same rate; the hard part lies outside the sum, because people change what they do and every method costs something else. {.law}

Back to the five people on the street: 2, 4, 6, 8, 30. Each pays 25%, which raises 12.5 dollars, and each gets 2.5 back. The poorest goes from 2 to 4 and the richest from 30 to 25. The Gini goes from {=ch1.g} to {=ch9.after}, exactly 75% of what it was. This is a precise rule: tax everyone at rate t, share the money equally, and the Gini is multiplied by (1 − t). The reason is simple. The gap between any two people shrinks to (1 − t) of its size, and the average does not change.

So **a tax need not take a higher rate from the rich to narrow the gap; much depends on where the money goes**. In practice countries do both.

::: diagram dg-tax keys=dg.tax
cap: Fig. 9. Gini for people aged 18 to 65 before (gold) and after (blue) taxes and public transfers, adjusted for household size, to scale. OECD data for 2024; Japan 2021.
aria: Dot chart of seven countries: United States 0.47 to 0.39, Britain 0.45 to 0.34, France 0.44 to 0.31, Germany 0.41 to 0.31, Japan 0.40 to 0.33, Sweden 0.37 to 0.28, South Korea 0.35 to 0.30
a: After
b: Before
:::

There is a reason for showing only ages 18 to 65. The OECD's "market income" leaves out public pensions, so older people living on a pension have almost no income "before". Include every age and France goes from 0.53 to 0.31 instead of 0.44 to 0.31. The tax system looks almost magical, when a large part of it is people paying in while young and drawing out when old.

The comparison has another trap. "Before" is not a world without taxes and benefits. Without unemployment pay and pensions, people would save more and retire later, and the "before" figure would change too.

**What does each approach move, and what does it cost?** The order below is not a ranking, and economists often disagree about the sizes.

- **Tax high incomes more.** This narrows after-tax gaps directly. The higher the rate, the more people under-report, shift income or work less, and beyond some point revenue falls; see [[where-taxes-fall#ch4|Where Taxes Fall, chapter 4]]. {#t1}
- **Pay money to low-income families.** This acts fastest at the bottom. If payments stop as earnings rise, that works like a hidden tax on earning more; see [[where-taxes-fall#ch5|chapter 5 of the same essay]]. Paying everyone avoids the cliff but costs more. {#t2}
- **Tax wealth or inheritance.** This reaches the most concentrated part directly. Homes and unlisted companies are hard to value, money and people can move away, and it touches the wish to leave something to one's children, which many people hold dear. The Swedish study above also found that an inheritance tax on its own counteracts the equalising effect of inheritances, and that sharing out the revenue can reverse this. {#t3}
- **Act before the money is earned.** Education, competition and building more homes can change gaps before tax. The effects are slow and uncertain. {#t4}
- **Leave it alone.** This saves administrative cost and leaves the incentives to work and invest as they are. The price is accepting today's gaps and whatever they may do to the chances of the next generation; researchers do not agree on how large that effect is. {#t5}

How much to give up for how much is a choice about values. The philosopher John Rawls proposed a famous test: if you did not know which person you would be born as, which society would you choose? You can try it in [[veil-of-ignorance#step1|The Veil of Ignorance]].

"Multiply the Gini by (1 − t)" assumes that nobody changes their behaviour because of the tax and that collecting it is free. It is a ruler, not a forecast. The OECD figures also leave out consumption taxes and free schooling and health care. {.take}

## Is Inequality Rising? What Experts Still Dispute (2026) {#ch10}

::: strings
toc: What experts dispute
:::

Two careful teams can take the same country and the same tax records and leave opposite impressions, because a large slice of income never appears on a tax return and has to be allocated by assumption. {.law}

What share of national income goes to the top 1% of Americans? Piketty, Saez and Zucman form one team, Auten and Splinter the other. Both start from tax returns and both try to assign the whole of national income to individuals.

::: diagram dg-top1 keys=dg.top1
cap: Fig. 10. Share of US national income going to the top 1% in 1960 (pale) and 2019 (solid), as estimated by two teams. To scale, rounded, from a review by the Tax Policy Center, and consistent with the data tables Auten and Splinter publish.
aria: Two sets of bars. Before tax: the first team goes from 13% to 19%, the second from 10% to 14%. After taxes and transfers: the first from 9% to 15%, the second from 8% to 9%
pre: Before tax
psz: Piketty et al.
as: Auten, Splinter
post: After taxes and transfers
psz2: Piketty et al.
as2: Auten, Splinter
:::

Before tax, both teams see a rise and differ over its size. After taxes and transfers, one says the share went from 9% to 15% and the other says it barely moved. Where do they part? Mainly here:

- **Who receives business income that is not on tax returns?** Some of it is legal deductions and some is under-reporting. In a comment dated August 2026, Piketty's team says the largest difference before tax is the depreciation that partnerships deduct beyond the real wear on their assets: they assign it to the partners, and they criticise Auten and Splinter for assigning most of it to sole proprietors, who are less rich. Auten and Splinter replied in September 2026 that the extra depreciation only postpones tax and is not exempt for good, and that tax data tracing it to the final owners add just 0.16 percentage points to the top 1% share, not the 1.2 claimed. They allocate under-reported income using tax audits, which also puts less of it at the top. {#q1}
- **Who receives what the government spends?** Who benefits from defence, roads and schools? Piketty's team divides it in proportion to after-tax income, while Auten and Splinter share half of it equally per head. The authors of the review think some items have no single right answer. {#q2}

Making every change in the comment by Piketty's team would raise Auten and Splinter's after-tax figure for 2019 by 5.2 percentage points; by Auten and Splinter's own reply, it would move by between −0.4 and +0.3. Both papers are drafts posted on their authors' websites, and the argument is not over.

Clarke and Kopczuk put it more generally in a 2025 paper: no measure of income is truly comprehensive, and trying to make one so requires controversial choices.

### Fairly secure {#h.est .sub3}

- Where a survey measures both, wealth is far more concentrated than income: 0.83 against 0.61 in the US in 2022. {#e1}
- Inequality goes both ways. Using only years the World Bank marks as comparable, Brazil's income Gini fell from 63.2 in 1989 to 52.9 in 2011, China's consumption Gini fell from 39.7 in 2013 to 36.0 in 2022, and the US income Gini rose from 34.7 in 1980 to 40.6 in 2001. {#e2}
- Asset prices change the wealth gap. Kuhn, Schularick and Steins, who studied American households from 1949 to 2016, found that middle-class wealth is mainly housing and the wealth of the rich mainly business equity. When house prices rise faster the gap narrows; when share prices do, it widens. {#e3}

### Supported, but still argued over {#h.demo .sub3}

- How much the after-tax share of the top 1% in the US has really risen (the dispute above). {#d1}
- Whether r − g explains changes in inequality within a country (chapter 6). {#d2}
- How much of the high returns of the rich comes from taking risks, and how much from skill and scale. The Norwegian study finds some of each. {#d3}

### Claimed too strongly {#h.claim .sub3}

- "Inequality is an iron law of capitalism." Countries have moved in different directions, and single countries have gone both up and down. {#c1}
- "Wealth is all hard work" or "wealth is all luck". The model in chapter 5 shows that luck is enough to create gaps. It does not show that nothing else is at work. {#c2}

The choice of starting year changes the story as well. Take one curve that falls and then rises: told from its peak, it says the gap has narrowed; told from its low point, it says the gap has widened. {.take}

## "The Top 1% Own 35%": Six Questions to Ask {#ch11}

::: strings
toc: Six questions to ask
:::

A figure about inequality means something once you know what was measured, for whom and when; it becomes useful once you know what it is being compared with. {.law}

Next time a Gini coefficient or "the top 1% own so much" turns up in the news, run through these six questions.

{.qs}
- **Income, consumption or wealth?** For the same American households, 0.61 for income and 0.83 for wealth. (Chapters 3 and 4) {#q1}
- **Before or after tax, and are public pensions counted?** For all ages in France, 0.53 before and 0.31 after. (Chapter 9) {#q2}
- **Per household, per person, or adjusted for household size?** The US Census Bureau's pre-tax figure is 0.490 per household and 0.468 adjusted. (Chapter 3) {#q3}
- **Where do the data come from, and how much of the top is missing?** Household surveys tend to miss the very rich; tax data see them but not the money nobody declared. (Chapters 3 and 10) {#q4}
- **Relative gaps or absolute ones?** An inheritance can shrink the ratio and widen the difference at the same time. (Chapter 8) {#q5}
- **Are they the same people?** This year's top 1% are not all the people who were there ten years ago. A rising share does not mean that every rich person got richer, and a steady share does not mean that nobody moved. (Chapter 8) {#q6}

Try it on the title of this chapter. The top 1% in the US own 35%: of wealth, not income; households, not individuals; in 2022; from a survey that deliberately visits more wealthy families; and down from 39% in 2016, which the authors put down mainly to rising house prices, which made middle-class homes worth more. With those details in place, the number is fit to argue about.

And the question we began with: equal starts, fair rules, so why does money still gather? Because wins and losses are often proportional, so luck builds up. Because wealth brings returns of its own. Because highly paid people often work and live together. And because parents pass their advantages on. Those forces are always there, and so are the ones on the other side: spending, dividing estates, growing pay, taxes and transfers. Where inequality settles is the outcome of that tug-of-war, and some of the pull on the rope comes from rules that people make together. {#sum .sum}

::: footer
**Data.** World Bank Poverty and Inequality Platform (Gini coefficients and decile shares for 32 countries, retrieved 23 December 2026); National Bureau of Statistics of China, China Statistical Yearbook 2025, table 1-4, and its explainer on the Gini coefficient; US Census Bureau, P60-289, Income in the United States: 2025, tables 5 and 9; OECD Income Distribution Database; World Inequality Database (downloaded through Our World in Data); World Inequality Report 2026, summary.

**Papers read in full or in the relevant parts.** Kuhn and Ríos-Rull 2025; Fagereng, Guiso, Malacrino and Pistaferri 2020 (Econometrica); Chetty, Hendren, Kline and Saez 2014 (QJE); Elinder, Erixson and Waldenström 2018 (Journal of Public Economics); Eika, Mogstad and Zafar (New York Fed Staff Report 682, revised 2017; published in JPE, 2019); Auten and Splinter 2024 (JPE); the comment by Piketty, Saez and Zucman of August 2026 and the reply by Auten and Splinter of September 2026; Acemoglu and Robinson 2015 (Journal of Economic Perspectives); Rognlie 2015 (Brookings Papers); Clarke and Kopczuk 2025; Piketty 2015 (AER); Jordà et al. 2019 (QJE; read as a conference draft and working paper); Bouchaud and Mézard 2000; the wealth-model paper by Boghosian and colleagues; Pfeffer and Waitkus 2021 (working-paper version); the Tax Policy Center's review of the US inequality debate.

**Read only as an abstract or as a summary by the authors or their institution.** Chetty et al. 2017 (The Fading American Dream); Black et al. 2022; Song et al. 2019 (QJE); Kuhn, Schularick and Steins 2020 (JPE); Braun and Stuhler 2018. Gini's book of 1912 is cited from the account by Ceriani and Verme (2012). For Lorenz's paper of 1905 and Rosen's of 1981, which introduced the superstar effect, only the references were checked. Rawls follows the Stanford Encyclopedia of Philosophy entry on the original position. Web addresses are listed one by one in BRIEF.md in this page's directory.

**Models.** The yard-sale model of chapter 5 comes from the literature; the number of people, stake and levy are this page's choices. Chapter 6 uses the same equation as Bouchaud and Mézard with settings chosen here. The marriage model of chapter 7 is this page's own. In chapter 8 the first generation is measured data; repeating the table and the "how much parents matter" slider are added here. The code is in models.js, and tests/models.cjs checks the numbers by separate methods. This essay was written by an AI (Claude).
:::
