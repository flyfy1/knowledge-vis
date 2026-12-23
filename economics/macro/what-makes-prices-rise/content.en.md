---
lang: en
title: What Makes Prices Rise, and Fall · An Essay You Can Play With
desc: Where inflation and deflation come from: why printing money sometimes moves prices and sometimes does not, demand-pull and cost-push, the Phillips curve and expectations, wage–price spirals, deficits and seigniorage, debt deflation, low inflation in Japan and China, hyperinflation, and the evidence that decomposes the 2021–2026 inflations. Six models to drag and three charts of real data.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
common.replay: Replay
u.pct: {v}%
u.pp: {v} pts
u.ptyr: {v} pt·yr
u.years: {v} yr
u.months: {v} mo
u.none: —
:::

# What Makes Prices Rise, and Fall {#hero}

::: strings
kicker: Economics · Macro · An essay you can play with
:::

Same printing press, so why do prices sometimes not move at all, and sometimes rise 9% in a year?<br>Same discount, so why does cheaper make people afraid? {.sub}

From 2008 to 2014 the US monetary base rose to about {=hero.base} times its old level, and prices barely moved. From 2019 to 2022 M2 (cash plus deposits) grew by less than half, yet prices were up {=hero.cpi2206}% from a year earlier in June 2022. From 2023 to 2025 China's consumer prices hardly rose while factory-gate prices fell for {=hero.neg} months in a row. Then by October 2026 factory-gate prices were up {=hero.ppi}% from a year earlier, while consumer prices rose only {=hero.cpi}%. This essay asks just one question: **what pushes the general price level up or down?** The eleven chapters below add one step at a time: first money and how fast it changes hands, then demand and supply shocks, people's expectations, wages and prices chasing each other, the government's books, then deflation and hyperinflation, and finally how economists take apart the last two inflation waves. {.lead}

An AI (Anthropic's Claude) wrote this page. Every model is one that is really used in a textbook or paper, shrunk to something you can drag on a phone; where a parameter is set to make a mechanism visible, the model says so next to it. The historical data in the charts come from the St. Louis Fed's FRED database, the World Bank and China's National Bureau of Statistics, retrieved 25 November 2026; sources are at the foot of the page. What causes inflation is one of the most contested questions in macroeconomics: wherever there is disagreement, I set the views and their sources side by side and do not pick one for you. **This page explains mechanisms only. It is not investment advice and it does not forecast prices.** How inflation is measured (how the CPI is built, what core inflation is) is not repeated here; see [[how-an-economy-is-measured#ch3|How an Economy Is Measured, ch. 3]]. How a central bank sets rates and how they pass through is in [[why-one-rate-moves-everything]]. {.note}

## More money, but not necessarily higher prices {#ch1}

::: strings
toc: More money, but not necessarily higher prices
:::

The quantity of money times the number of times it changes hands in a year equals prices times what is bought. When money grows, whether prices rise depends on whether the speed at which it changes hands slows down to offset it. {.law}

[[concept:quantity-theory-inflation|Where Money Comes From, ch. 4]] already explained this identity with a small machine: M × V = P × Y, where M is the quantity of money, V is how many times a dollar changes hands in a year, P is the price level, and Y is the real amount bought. Its conclusion: over the long run, if money grows faster than goods, prices rise; over the short run, the speed of circulation changes and can pull money and prices apart. This chapter does not rebuild that machine. Instead it puts real US data since 1960 into the equation, to see how much the speed of circulation changed and why.

::: diagram dg-mv keys=dg.mv
cap: Figure 1. Both sides of the quantity equation (schematic). The left side is the money spent in a year; the right side is the value of what that money buys at prices, and both sides equal nominal GDP. In this chapter's model M is M2, P is the GDP deflator, and V is computed as nominal GDP ÷ M2, so the identity holds in the data by construction.
aria: Schematic: money quantity M times velocity V equals price level P times real output Y; a note below says that money created by quantitative easing mostly stays in interest-bearing reserves
top: Money spent in a year
m: Money stock M
m2: M2: cash plus deposits
v: Velocity V
v2: times a year
times: ×
eq: = nominal GDP =
p: Price level P
p2: GDP deflator
y: Real output Y
y2: at constant prices
n1: Quantitative easing mostly creates bank reserves
n2: Reserves pay interest, so no rush to spend them
n3: More money, but it did not chase goods
:::

::: lab ch1-model
model.title: Putting real data into M × V = P × Y
model.how: Pick a period, or drag the start and end years. The top chart shows how much each variable changed per year on average over the period: gold is M2, purple is velocity, cyan is real GDP, the solid red is actual prices (the GDP deflator), and the dashed red box is "how much prices should have risen if velocity had stayed constant". The bottom chart is M2 velocity since 1960, with the period you chose shaded in gold.
model.aria: Average annual change in M2, velocity, real GDP and prices over the chosen period, and prices if velocity had stayed constant
model.aria2: US M2 velocity, 1960–2025
leg.m: M2
leg.v: Velocity
leg.y: Real GDP
leg.p: Prices (actual)
leg.cf: Prices (if velocity constant)
ctl.pre: Period
pre.qe: 2008–14 quantitative easing
pre.surge: 2019–21 pandemic
pre.rebound: 2021–23 rebound
pre.seventies: 1970–80
pre.all: 1960–2025
ctl.y0: Start year
ctl.y1: End year
read.m: M2 per year
read.v: Velocity per year
read.y: Real GDP per year
read.p: Prices per year (actual)
read.cf: Prices per year (if velocity constant)
cv.m: M2
cv.v: Velocity
cv.y: Output
cv.p: Prices
cv.cf: If V fixed
cv.ybar: Average annual change (%)
cv.vline: M2 velocity (times per year)
say.fall: {a}–{b}: M2 {m}% a year, velocity {v}% a year (from {v0} to {v1} times), and prices {p}% a year. If velocity had stayed constant, the same money would have pushed prices {cf}% a year: a large part of the extra money was held back.
say.rise: {a}–{b}: M2 {m}% a year, velocity {v}% a year (from {v0} to {v1} times), and prices {p}% a year, more than the money stock alone would suggest ({cf}%): money that had been held back was spent.
say.flat: {a}–{b}: velocity barely changed ({v0} to {v1} times), and prices {p}% a year, close to "money growth minus output growth" ({cf}%). This is the case where the quantity theory works best.
say.bad: The end year must come after the start year.
:::

The default period, 2008–2014: M2 grew {=ch1.qeM}% a year and real GDP {=ch1.qeY}% a year. If velocity had stayed constant, prices would have risen about {=ch1.qeCf}% a year. In fact they rose only {=ch1.qeP}%, because velocity fell {=ch1.qeV}% a year, from {=ch1.qeV0} to {=ch1.qeV1} times. The monetary base grew even faster: on an annual-average basis, 2014 was {=hero.base} times 2007. But from October 2008 the Fed paid interest on the reserves banks hold at the central bank. Reserves work like a short-term Treasury bill, and banks have no reason to rush to spend them (how reserves are created is in [[concept:loans-create-deposits|Where Money Comes From, ch. 2]]; how the central bank uses them to set rates is in [[why-one-rate-moves-everything#ch5|Why One Central-Bank Rate Moves the Price of Everything, ch. 5]]).

Next, the "2019–21 pandemic" period: M2 grew {=ch1.svM}% a year, velocity fell {=ch1.svV}% a year, and prices rose only {=ch1.svP}% a year. Money was handed out, but people could not spend it during lockdowns, so deposits piled up in accounts. Then the "2021–23 rebound": M2 barely grew ({=ch1.rbM}% a year), but velocity recovered at {=ch1.rbV}% a year, and prices rose {=ch1.rbP}% a year. If you looked only at the quantity of money, prices in this period should have fallen. The deposits that built up during the pandemic were spent in 2021–2023. The money stock grew in 2020–2021 and prices rose in 2021–2023, with the change in velocity in between.

Across all of 1960–2025: M2 grew to {=ch1.allF} times its old level, velocity changed by {=ch1.allV}% a year, prices rose {=ch1.allP}% a year, and "if velocity had stayed constant" gives {=ch1.allCf}%. On a scale of six decades the quantity theory is not far off; on a scale of a few years it can fail completely. Economists call the reciprocal of velocity **money demand**: how much of their income people want to hold in the form of money. The lower the interest rate and the more uncertain the outlook, the more people want to hold money, and the slower it changes hands. This is why central banks today no longer watch the quantity of money; they watch interest rates and people's expectations of inflation (Chapter 4).

The model uses annual averages, and P is the GDP deflator, not the CPI (the difference is in [[how-an-economy-is-measured#ch2|How an Economy Is Measured, ch. 2]]). Velocity is backed out from the data, not measured on its own, so this equation can only split changes into parts; it cannot prove on its own which one drove which. The 2026 data cover only three quarters, so they are left out. {.take}

## Two kinds of inflation: prices up, and buying more or less {#ch2}

::: strings
toc: Two kinds of inflation: demand-pull and cost-push
:::

Prices can rise in two ways: people want to buy more than can be made, so prices and output rise together; or the cost of making things jumps, so prices rise while output falls. Telling which one it is decides how much it costs to bring it under control. {.law}

First, one distinction. Pork getting dearer and computers getting cheaper are changes in **relative prices**; they tell people to eat less pork and buy more computers ([[concept:supply-demand|supply and demand equilibrium]]). Inflation means that **almost everything** gets dearer together, which means money itself is worth less. One good getting dearer is not inflation; everything getting dearer together is the subject of this essay.

Take the logarithm of the equation in Chapter 1 and you get an "aggregate demand" line: with nominal spending M × V given, the higher the price level, the less you can buy. Add an "aggregate supply" line: firms price according to expected costs, and when output runs above its normal level, overtime, raw materials and equipment all get tighter, so prices rise by more. The crossing of the two lines sets that year's price level and output. In the second year, firms build this year's actual price rise into next year's expectations, and the aggregate supply line moves with it.

::: diagram dg-adas keys=dg.adas
cap: Figure 2. Two kinds of shock on the aggregate demand–aggregate supply diagram (schematic, not to scale). Top: a demand shock shifts the aggregate demand line right, and prices and output both rise. Bottom: a cost shock shifts the aggregate supply line up, so prices rise and output falls. This is stagflation.
aria: Schematic with two panels. The top shows the aggregate demand line shifting right, with prices and output both rising. The bottom shows the aggregate supply line shifting up, with prices rising and output falling
py: Price level
yx: Output →
dt: Demand shock: more money being spent
st: Cost shock: energy gets dearer
ad: Total demand
as: Total supply
as2: New supply
dres: Prices ↑  Output ↑
sres: Prices ↑  Output ↓
:::

::: lab ch2-model
model.title: Aggregate demand and supply, year by year
model.how: Pick a kind of shock and watch inflation (red) and the output gap (cyan: how far actual output is above its normal level, in percent) over 10 years. The grey dashed line is the 2% normal inflation rate. Drag "how steep the supply curve is" (how many extra percentage points of price rise come from each 1% of output above normal), then "how much of the output gap demand policy offsets": 0 means do nothing, 100% means adjust total demand every year with interest rates or fiscal policy so that output is exactly at its normal level.
model.aria: Inflation and the output gap over 10 years in the aggregate demand–aggregate supply model
leg.pi: Inflation
leg.y: Output gap
leg.base: Normal inflation 2%
ctl.kind: Shock
kind.demand: Demand up 6%
kind.supply: Energy cost +6%
kind.both: Both
kind.china: Weak demand, capacity expansion
ctl.alpha: How steep the supply curve is
ctl.pol: How much of the gap demand policy offsets
read.pi1: Inflation in year 1
read.y1: Output gap in year 1
read.pT: Prices vs normal path in year 10
read.ySum: Cumulative output gap over 10 years
cv.x: Year →
cv.y: ↑ %
say.demand: Demand shock: inflation {pi1}% in year 1, output gap {y1}%. Prices and output rise together.
say.supply: Cost shock: inflation {pi1}% in year 1, output gap {y1}%. Prices rise while output falls. This is stagflation.
say.both: Both at once: inflation {pi1}% in year 1, output gap {y1}%. Demand pushes output up and costs pull it down, so output looks normal while inflation is the two forces added together.
say.china: Demand growth slows by 1 point a year, and new capacity keeps costs falling a little each year: inflation {pi1}% in year 1, 1 point below normal, with an output gap of only {y1}%. Prices run below normal year after year, and ten years on they are {pT}% below the normal path.
pol.none: No demand policy: the cumulative output gap over 10 years is {ys} point-years, and prices in year 10 are {pT}% versus the normal path.
pol.part: Demand policy offsets part of the gap: the cumulative output gap over 10 years is {ys} point-years, and prices in year 10 are {pT}% versus the normal path.
pol.full: Demand policy holds output at normal every year: the output gap stays at zero, and prices in year 10 are {pT}% versus the normal path. Against a demand shock, stable output and stable prices are the same goal; against a cost shock, holding output steady means leaving prices at a higher level.
:::

The default energy shock (costs up 6% in year 1, then half of it fading each year) with no policy response gives inflation of {=ch2.sPi1}% and an output gap of {=ch2.sY1}% in year 1: prices rise and output falls. Output then stays below normal, firms add less to their prices, and inflation falls below normal by year {=ch2.sLowT}, to {=ch2.sLow}%. Over 10 years the cumulative output gap comes to {=ch2.sYs} point-years. Set demand policy to 100%: the output gap is always zero, but inflation in year 1 rises to {=ch2.fPi1}%, and prices in year 10 are {=ch2.fPT}% above the normal path. That part of the cost-driven price rise has been locked in permanently.

Change it to "demand up 6%": inflation {=ch2.dPi1}% in year 1 and an output gap of +{=ch2.dY1}%, both moving the same way. Set demand policy to 100% and the demand shock is fully offset, with inflation staying at 2%. This is the conclusion of the three-equation model in [[why-one-rate-moves-everything#ch7|Why One Central-Bank Rate Moves the Price of Everything, ch. 7]] (the "divine coincidence"): a demand shock can be offset by interest rates, while a supply shock forces a trade-off between inflation and output. That chapter covers the equations central banks use; this one uses the two simplest lines to show one thing: **prices and output moving together signals demand; moving in opposite directions signals supply**. Chapter 10 shows economists using exactly this sign test to decompose the 2021–2022 inflation.

"Both" is what 2021–2022 looked like: inflation of {=ch2.bPi1}% in year 1, with an output gap of {=ch2.bY1}%. The economy looks neither hot nor cold, yet inflation is two forces stacked on top of each other. "Weak demand, capacity expansion" is the China case covered in Chapter 8; remember this button for now.

In this model, firms forecast this year's prices from last year's (adaptive expectations), and there are no wages, interest rates or exchange rates. The size and decay of the shocks are set to make the mechanism visible. In reality, demand policy takes one to two or three years to reach prices ([[concept:monetary-transmission|Where Money Comes From, ch. 8]]), and "normal" means potential output, whose estimation is in [[concept:business-cycle-sahm-potential|How an Economy Is Measured, ch. 7]]. The exchange rate is also left out: a weaker home currency makes imports dearer, which for a small open economy is itself a cost shock. Why a country cannot at the same time fix its exchange rate, set its own interest rate and allow free capital flows is in [[what-sets-an-exchange-rate#ch7|What Sets an Exchange Rate, ch. 7, "the impossible trinity"]]. The point here is only that the same inflation number can sit on top of two very different economies. {.take}

## The Phillips curve: a line that moves and flattens {#ch3}

::: strings
toc: The Phillips curve: it moves, and it flattens
:::

Low unemployment with high inflation was very clear in the 1960s. But once people start to expect inflation, the whole curve shifts up, and more inflation no longer buys less unemployment. {.law}

In 1958 Phillips (A. W. Phillips) found that in Britain, over almost a century, wages rose faster in years of low unemployment. In 1960 Samuelson and Solow drew it up as a menu for the US: a little more inflation buys a little less unemployment. Below are US unemployment and CPI inflation for every year from 1960 to 2025, coloured by era.

::: lab ch3-data keys=ch3.d
title: US 1960–2025: unemployment and inflation
how: Each dot is a year (annual-average unemployment rate, and annual-average CPI inflation). Pick an era to see the shape its dots form. The reading is the least-squares slope within that decade: how many points of extra inflation go with each 1 point of higher unemployment.
aria: Scatter plot of US unemployment and CPI inflation from 1960 to 2025, coloured by era
ctl: Era
e60: 1960–69
e70: 1970–83
e84: 1984–2019
e20: 2020–25
read.slope: Slope: change in inflation per 1-point rise in unemployment
read.n: Years
cv.x: Unemployment rate (%) →
cv.y: ↑ CPI inflation (%)
say.e60: 1960s: the dots line up almost in a downward sloping line, with slope {s}. This is the "menu" Samuelson and Solow saw.
say.e70: 1970–1983: the dots scatter up and to the right, with a slope of only {s}. Unemployment and inflation rose together, and the "menu" disappeared.
say.e84: 1984–2019: unemployment ranged from under 4% to nearly 10%, while inflation stayed mostly between 0 and 5%. The slope is only {s}: the curve is almost flat.
say.e20: 2020–2025: in 2022 unemployment was 3.6% and inflation 8%. The slope is {s}, steep again. With only 6 points the reading is very unstable.
:::

The slope in the 1960s was {=ch3.s60}: each 1 point lower unemployment went with a bit over one point more inflation. From 1970 to 1983 the slope was only {=ch3.s70}; from 1984 to 2019 it was {=ch3.s84}, almost flat; and from 2020 to 2025 it was {=ch3.s20} again. Same country, same kind of data: four eras, four different curves.

In 1967 and 1968, Phelps (Edmund Phelps) and Friedman (Milton Friedman) each offered an explanation: workers and firms care about **real** wages. If everyone expects prices to rise 4% a year, wage bargaining will start by adding 4%. So the true relationship is "inflation = expected inflation − β × (unemployment − natural rate of unemployment) + shocks", where the natural rate of unemployment is written u*. Every time expectations change, the whole curve moves up or down (Figure 3). The forward-looking Phillips curve in central banks' internal models is in [[concept:new-keynesian-model|the New Keynesian model in Why One Central-Bank Rate Moves the Price of Everything, ch. 7]]; this chapter looks only at what the data say.

::: diagram dg-pc keys=dg.pc
cap: Figure 3. The Phillips curve with expectations (schematic, not to scale). Each downward-sloping curve corresponds to one level of expected inflation. Holding unemployment below u* for long enough pushes expectations up, and the economy jumps from a lower curve to a higher one. In the long run unemployment returns to u*, and all that is left is higher inflation.
aria: Schematic: three downward-sloping short-run Phillips curves, for expected inflation of 2%, 4% and 6%, with a vertical line marking the natural rate of unemployment u*
py: Inflation
ux: Unemployment rate →
lr: Long run: u*
c2: Expected 2%
c4: Expected 4%
c6: Expected 6%
hot: Pushing unemployment down
note: The height of the curve is set by expectations
note2: The slope β sets how much you get per step
:::

The model below is exactly this equation, with one extra dial θ for how expectations form: this year's expected inflation = θ × 2% (the central bank's target) + (1 − θ) × last year's actual inflation. θ = 0 means people look only at last year (adaptive expectations); θ = 1 means people fully trust the 2% target (expectations are anchored).

::: lab ch3-model
model.title: The expectations-augmented Phillips curve, 20 years
model.how: Two modes. In the "push unemployment down" mode the government holds unemployment several points below the natural rate (5%). In the "push inflation down" mode, inflation starts at 10%, people also expect 10%, and the central bank pushes unemployment above 5% until inflation falls below 3%. Drag θ (how far expectations are anchored to the 2% target) and how far unemployment departs from its natural rate. Under "push unemployment down" you can tick two oil shocks (adding 3 points in years 3 and 9). The red line is inflation, the purple dashed line is expected inflation, the cyan line is unemployment, and the green dashed line is the 2% target.
model.aria: Inflation, expected inflation and unemployment over 20 years in the expectations-augmented Phillips curve model
leg.pi: Inflation
leg.pe: Expected inflation
leg.u: Unemployment
ctl.mode: Policy
mode.hot: Push unemployment down
mode.cool: Push inflation down
ctl.oil: Two oil shocks
ctl.theta: θ how far expectations are anchored to the target
ctl.gap: Unemployment gap from 5%
read.hot1: Inflation in year 10
read.hot2: Inflation in year 20
read.hot3: Long run settles at
read.cool1: Years to get below 3%
read.cool2: Unemployment paid for
read.cool3: Sacrifice ratio (point-years per point of disinflation)
read.none: Never stops
cv.x: Year →
cv.y: ↑ %
say.accel: θ = 0: unemployment is {gap} points below its natural rate, inflation rises {step} points more each year, reaching {p10}% in year 10 and {pT}% in year 20, and it never stops. This is the "accelerationist" view: buying unemployment with inflation only buys ever faster inflation.
say.accelOil: θ = 0: each oil shock is written into next year's expectations and never comes back down, so inflation in year 20 is {pT}%. This is the 1970s.
say.settle: θ = {th}: unemployment is {gap} points low, inflation reaches {p10}% in year 10 and settles at {ss}% in the long run. The more firmly expectations are anchored, the less inflation the same overheating pushes up.
say.settleOil: θ = {th}: the oil shock makes inflation jump, and it mostly falls back the next year, so year 20 is {pT}%. The shock was not written into expectations.
say.coolAdaptive: θ = 0: unemployment is {gap} points high, and inflation falls below 3% after {n} years, at a total cost of {py} point-years of unemployment, or {ratio} point-years per point of inflation cut. Pushing unemployment higher shortens the time, but the total cost barely changes.
say.coolCredible: θ = {th}: people partly believe the new target, so inflation falls below 3% in {n} years, at a cost of only {py} point-years of unemployment, a sacrifice ratio of {ratio}. Credibility makes disinflation much cheaper.
say.never: Inflation does not fall below 3% within 20 years.
:::

The default is the 1960s situation: θ = 0 and unemployment 1 point below its natural rate. Inflation is {=ch3.hot10}% in year 10 and {=ch3.hot20}% in year 20, rising 0.5 points a year without end. Drag θ to 0.6 and inflation settles at {=ch3.hot06}% in the long run; drag it to 1 and it settles at {=ch3.hot1}%. That is the 1960s "menu" coming back: only when expectations are anchored does trading inflation for unemployment actually get you something. Tick the oil shocks with θ = 0, and each shock is written into next year's expectations, so inflation in year 20 is {=ch3.oil0}%. With θ = 0.8, the shocks fade back to around {=ch3.oil8}% within a year or two.

So there are at least two readings of the Phillips curve "flattening", and they have very different implications for central banks. <span class="tag m">Demonstrated</span> One reading is that **the curve itself has flattened**. Hazell, Herreño, Nakamura and Steinsson (2022, *Quarterly Journal of Economics*), using data across US states, estimate a very small slope that was already small by the early 1980s; inflation was stable from 1990 to 2020 mainly because long-run expectations were anchored. The other reading is that **the flat look in the data is because the central bank is acting**: the central bank raises rates when unemployment is low, suppressing inflation, which flattens the scatter (McLeay and Tenreyro 2019). <span class="tag l">Claimed by one side</span> Benigno and Eggertsson (2023) argue the curve is bent: once the labour market is tight enough that vacancies exceed the unemployed, the curve steepens sharply. That could explain why inflation came so fast in 2021–2022. The 2020–2025 scatter has only six points, and all three views currently fit it.

The model fixes u* at 5% and β at 0.5 to make the mechanism visible. In reality the natural rate of unemployment cannot be seen, only estimated (the US Congressional Budget Office's 2026 estimate is about {=ch3.nrou}%); how the labour market is measured is in [[concept:labour-u3-u6-beveridge-okun|How an Economy Is Measured, ch. 6]]. The scatter uses annual averages, and the 2025 CPI is missing October (the federal government shutdown meant the Bureau of Labor Statistics published no October figure), so the average is over 11 months. {.take}

## Expectations: anchored and loose {#ch4}

::: strings
toc: Expectations: anchored and loose
:::

What people think prices will do next year becomes real through wage negotiations and pricing. A central bank's most important asset is making sure people do not have to think about it. {.law}

At the supermarket you do not calculate "how much did prices rise this year", but when you sign a rent, negotiate a wage, or a shop sets next year's price list, everyone is quietly making a forecast. The θ in the last chapter is the part of that forecast that trusts the central bank's target. It is not innate. In the 1970s Americans saw inflation spiral out of control again and again, and θ was low. After the 1990s, with inflation staying around 2% for more than twenty years, θ slowly rose. In the language of [[concept:bayes|Bayesian updating]], people learn the central bank's credibility from its track record, and the longer the record, the harder one or two surprises are to change their minds.

::: lab ch4-data keys=ch4.d
title: Actual inflation and the inflation people expect, 1978–2025
how: Drag the year to read values. The red line is annual-average CPI inflation; the gold line is the one-year-ahead inflation expectation of households from the University of Michigan survey; the cyan line is the 10-year-ahead inflation expectation estimated by the Cleveland Fed from bond yields, inflation and survey data (starting in 1982). All are annual averages.
aria: US CPI inflation, household one-year inflation expectations and 10-year inflation expectations from 1978 to 2025
ctl.y: Year
leg.cpi: CPI inflation
leg.mich: Household expectations (next year)
leg.e10: 10-year expectations (Cleveland Fed)
read.cpi: CPI inflation
read.mich: Household expectations, next year
read.e10: 10-year expectations
cv.x: Year →
cv.y: ↑ %
say.early: {y}: CPI inflation {c}%, households expect {m}% next year. There is no 10-year expectation estimate yet.
say.all: {y}: CPI inflation {c}%, households expect {m}% next year, and 10-year expectations are {e}%.
:::

In 1980 CPI inflation averaged {=ch4.cpi80}%, and households expected {=ch4.m80}% the following year: people had got used to high inflation. In 1982 the Cleveland Fed's 10-year expectation was still {=ch4.e82}%. By 2022 CPI inflation averaged {=ch4.cpi22}%, and households' one-year expectation had risen to {=ch4.m22}%, but the 10-year expectation was only {=ch4.e22}%: people judged this episode to be temporary. This is "anchoring": short-term expectations jump with petrol and food prices, while long-term expectations barely move.

Back to the model in Chapter 3, switch to "push inflation down". With θ = 0, raising unemployment by 1 point takes {=ch4.c0n} years to bring inflation from 10% down below 3%, at a total cost of {=ch4.c0py} point-years of unemployment; raising it by 2 points halves the time, but the total cost is still {=ch4.c2py} point-years. Under adaptive expectations the cost depends only on how many points you need to cut, not on how fast you cut them. With θ = 0.6, the same 1-point increase in unemployment needs only {=ch4.c6n} years, at an extra cost of {=ch4.c6py} point-years.

In October 1979 the Fed under Paul Volcker began tightening sharply. CPI inflation fell from {=ch4.cpi80}% in 1980 to {=ch4.cpi83}% in 1983, at the price of average unemployment of {=ch4.u82}% in 1982, the highest since the war until then. <span class="tag m">Demonstrated</span> Research at the time generally holds that this disinflation cost more than the model's high-θ case would suggest, because the Fed had made and abandoned promises several times before, and people did not believe it at first. Before 1979 the Fed's interest rates responded too weakly to inflation, violating the Taylor principle (Clarida, Galí and Gertler 2000; see [[why-one-rate-moves-everything#ch7|Why One Central-Bank Rate Moves the Price of Everything, ch. 7]]). That is one mainstream view of the 1970s; <span class="tag l">Claimed by one side</span> other researchers put more weight on the two oil crises and on the institutions of the time, including fiscal policy and wage indexation.

What makes 2021–2023 so different from the 1970s is the cyan line: long-run expectations did not follow prices up. The bond market also carries an expectation: the gap between ordinary Treasury yields and inflation-protected Treasury yields is called the "breakeven inflation rate". How to read it, and why it mixes in risk premia, is in [[what-the-yield-curve-says#ch12|What the Yield Curve Says, ch. 12]]. <span class="tag l">Claimed by one side</span> The BIS annual report of June 2026 warns that the memory of the last inflation wave is still alive, and that in a world with more frequent supply shocks, expectations may come loose faster than in the past. In 2025 households' one-year expectation averaged {=ch4.m25}%, above CPI's {=ch4.cpi25}%. One reading is that tariff news made people worry about prices; another is that the survey's partisan split has widened. The 10-year expectation was {=ch4.e25}%.

Surveys and model estimates are only approximations of "expectations": household surveys often run above actual inflation and are strongly affected by petrol station prices, and the 10-year expectation is a model estimate, not a direct observation. The charts show annual averages, so the monthly peaks of 1980 and 2022 do not appear. {.take}

## Wages and prices chasing each other: when the spiral starts {#ch5}

::: strings
toc: Wages and prices chasing each other
:::

When energy gets dearer, the country as a whole becomes a little poorer. If everyone tries to push the loss onto someone else, wages and prices chase each other; and however fast they chase, real wages cannot be restored. {.law}

Petrol goes up, so drivers ask for higher freight charges; workers ask for higher wages; firms write the higher wages into prices, so prices rise again, and workers ask for more wages again… This is the "wage–price spiral". It sounds like a story between a worker and a boss, but underneath it is simple arithmetic: imported energy has become dearer, so the same labour buys fewer goods, and that loss has to be borne by someone.

::: diagram dg-sp keys=dg.sp
cap: Figure 4. The wage–price spiral (schematic). Higher energy prices lower real wages; workers ask for pay rises to make up the difference, and firms add the higher wages into prices. Two things can stop the loop: expectations anchored to the target, or people accepting a temporary fall in real wages until energy prices come back down.
aria: Schematic: energy prices rise, prices rise, real wages fall, workers demand pay rises, costs rise again, feeding back into higher prices in a loop
e: Energy prices rise
p: Prices rise
w: Real wages fall
dem: Workers demand to recover it
cost: Firms' costs rise again
b1: Brake one: expectations anchored at 2%
b2: Brake two: accept a temporary loss
:::

The model below follows the "conflict" view of Lorenzoni and Werning (2023): firms set prices as cost plus a fixed markup, and part of cost is energy; energy becomes 50% dearer relative to other goods (and a part of that is kept each year after). Each year workers ask for a pay rise equal to expected inflation plus a share of the real-wage loss they want to recover.

::: lab ch5-model
model.title: Wages and prices after an energy shock
model.how: The relative price of energy rises 50% in year 1. Drag "how much of the loss workers try to recover" (0 means they accept the loss, 1 means they want all of it back), θ (how far expectations are anchored at 2%, the same dial as in Chapter 3), "share of the energy shock kept each year" (1 means permanent), and "energy's share of costs". The red line is inflation, the gold dashed line is wage growth, and the cyan line is how far real wages sit below their pre-shock level.
model.aria: Inflation, wage growth and real wages over 15 years after an energy shock
leg.pi: Inflation
leg.w: Wage growth
leg.om: Real wages (vs before the shock)
ctl.a: How much workers try to recover
ctl.theta: θ expectations anchored to target
ctl.rho: Share of energy shock kept each year
ctl.s: Energy share of costs
read.pi1: Inflation in year 1
read.pi8: Inflation in year 8
read.om1: Real wages in year 1
read.om8: Real wages in year 8
cv.x: Year →
cv.y: ↑ %
say.fade: Inflation {p1}% in year 1, back to {p8}% by year 8: the shock passed and the spiral never got going. Real wages were {o1}% in year 1 and {o8}% in year 8; they simply track energy prices.
say.stuck: Inflation {p1}% in year 1 and still {p8}% in year 8: workers keep chasing, and inflation stays at a higher level. But real wages are still {o8}% in year 8, and they have not been won back.
say.spiral: Inflation keeps climbing: {p1}% in year 1 and {p8}% in year 8. The spiral is running, and real wages are still {o8}% in year 8; not one point of the loss has been recovered.
:::

With the default settings (workers want to recover half, θ = 0.6, 70% of the shock is kept each year, energy is 10% of costs), inflation is {=ch5.p1}% in year 1 and returns to {=ch5.p8}% by year 8. Make the shock permanent (keep 1), have workers try to recover all of it, and set θ = 0: inflation in year 8 is {=ch5.spiral8}% and still accelerating. Set θ back to 0.6 with the same settings, and inflation settles at {=ch5.stuck8}%.

The most important finding is on the cyan line: whatever workers try to recover, real wages come out the same, {=ch5.om1}% in year 1. In this model real wages are set only by the relative price of energy; firms add to prices as much as workers add to pay. However fast the spiral turns, it only converts the loss into inflation; nobody ends up bearing less of it. What actually brings real wages back is energy prices falling (lowering the share of the shock kept each year).

In reality, spirals that really get going are rare. <span class="tag m">Demonstrated</span> IMF researchers (Alvarez et al., IMF Working Paper 22/221, 2022; published in *Economica* 2024) collected 79 episodes since the 1960s in advanced economies in which inflation and wages accelerated together. Twenty-two of them resembled 2021 (inflation rising, real wages falling, labour markets tightening). After those episodes inflation usually fell back and nominal wage growth rose, and a lasting spiral was rare. Most of them came in the 1970s, when wages were widely indexed to price indices. <span class="tag m">Demonstrated</span> Bernanke and Blanchard's decomposition of 2021–2023 (Chapter 10) also finds that a phase of wages catching up with prices existed, but its size was limited and it came mainly later.

The model has no unemployment: the tightness of the labour market (the β term in Chapter 3) is not in it, so it captures only the "distributional conflict" channel. Firms' markups are held fixed; the debate around 2022 about "profit-driven inflation" (firms using the moment to widen markups) is covered in Chapter 10. {.take}

## The government's books: spending and printing {#ch6}

::: strings
toc: The government's books: spending and printing
:::

Government affects prices in two ways: by spending directly, which raises total demand, and by paying with newly printed money. The first is common in rich countries; the second, once it runs to its limit, becomes hyperinflation. {.law}

The first route goes back to the model in Chapter 2. If the government hands cash to every household, nominal spending M × V rises, which is a demand shock. <span class="tag m">Demonstrated</span> Jordà, Liu, Nechio and Rivera-Reyes (FRBSF Economic Letter 2022-07, March 2022) compared advanced countries with different levels of fiscal support during the pandemic, and estimate that US fiscal support may have raised inflation by about {=ch6.jorda} percentage points by the end of 2021. This is a model-based estimate, and the authors also note that global supply-chain problems pushed prices up in every country at the same time. How much output one extra dollar of government spending generates is in [[can-a-country-go-bankrupt#ch8|Can a Country Go Bankrupt?, ch. 8, "fiscal multipliers"]].

The second route is **seigniorage**: the government has the central bank print money to buy its own debt, which amounts to a tax on everyone holding the home currency. If prices rise 10%, the cash in your pocket buys 10% less, and the purchasing power that disappears goes to whoever printed the money. The base of this tax is the money people are willing to hold, and the tax rate is the inflation rate. The higher the rate, the less people want to hold money, so the base shrinks, and that is why the tax has a ceiling.

::: lab ch6-model
model.title: Filling a deficit by printing money: the ceiling on seigniorage
model.how: Top chart: the gold line is how much the government can raise each year from printing money (as a share of GDP) at a given steady monthly inflation rate; the red dashed line is the deficit you need to fill; the green dot is the inflation rate that settles, and the hollow circle is the other, unstable crossing. Bottom chart: starting from stable prices, people gradually adjust their expectations, and the path of monthly inflation shows how it moves; the red line is 50% a month (the threshold for hyperinflation). Drag the deficit, "how much money people normally hold as a share of GDP", and "how much people cut back on money for each 1 point of extra inflation".
model.aria: Steady-state seigniorage as a function of monthly inflation, and the deficit to be filled
model.aria2: Monthly inflation path over 120 months while printing money fills a deficit
leg.curve: Seigniorage available
leg.d: Deficit to fill
leg.path: Monthly inflation
ctl.d: Deficit filled by printing (% of GDP)
ctl.k: Money held normally (% of GDP)
ctl.alpha: How sensitive people are (α)
read.max: Most seigniorage can raise
read.ss: Settled annual inflation
read.hyper: Monthly inflation above 50%
read.m: Money people hold at the end (% of GDP)
cv.x: Monthly inflation (%) →
cv.y: ↑ seigniorage per year (% GDP)
cv2.x: Month →
cv2.y: ↑ monthly inflation (%)
say.zero: No deficit filled by printing, so inflation is zero.
say.low: Filling a deficit of {d}% of GDP by printing: monthly inflation settles at about {mo}%, roughly {ss}% a year. Seigniorage can raise at most {max}% of GDP, so the ceiling is still far away.
say.near: A deficit of {d}% is already close to the seigniorage ceiling of {max}%: monthly inflation settles at about {mo}%, roughly {ss}% a year. Any more, and there is no stable inflation rate.
say.hyper: A deficit of {d}% is above the seigniorage ceiling of {max}%: no matter how high inflation goes, it cannot raise enough. In month {n} monthly inflation passes 50%. This is hyperinflation.
say.slow: A deficit of {d}% has just gone above the ceiling of {max}%: inflation keeps climbing, only slowly. Within ten years it has not reached 50% a month, but it will not stop.
:::

With the default settings (people normally hold money worth 10% of GDP, α = 5), seigniorage can raise at most {=ch6.max}% of GDP, and it can only be collected at monthly inflation of about 20% (prices rising more than tenfold a year). Filling a deficit of 4% of GDP by printing gives monthly inflation settling at about {=ch6.mo4}%, roughly {=ch6.ss4}% a year; filling 2% gives about {=ch6.ss2}% a year. Push the deficit to 10%, above the ceiling, and monthly inflation passes 50% in month {=ch6.h10}; push it to 15%, and it takes only {=ch6.h15} months.

There is a counter-intuitive point here: each deficit corresponds to two steady-state inflation rates, one high and one low (the two crossings of the gold and red lines). When expectations adjust gradually from past inflation (adaptively), the lower one is stable and the higher one is not. This is the starting point of Sargent and Wallace's (1981) "unpleasant monetarist arithmetic": if fiscal deficits must eventually be filled by printing money, a central bank that tightens today only pushes inflation into the future. This situation is called "fiscal dominance"; how it links with interest rates and government debt is in [[why-one-rate-moves-everything#ch11|Why One Central-Bank Rate Moves the Price of Everything, ch. 11]]. Why a government's home-currency debt rarely leads to default but can still produce inflation, and whether it owes in its own or in foreign currency, is in [[can-a-country-go-bankrupt#ch4|Can a Country Go Bankrupt?, ch. 4]].

The model uses Cagan's (1956) money demand: for each 1 point of inflation (per month), people's real money holdings fall by a proportion α; expectations move 10% of the way toward actual inflation each month. Economic growth, bank deposits and currency substitution are not in it. The default 10% and α = 5 are of the right order of magnitude to make the mechanism visible; Cagan's estimates of α for several historical hyperinflations lie roughly between 2 and 9 (per month). {.take}

## Why deflation is dangerous: debt deflation {#ch7}

::: strings
toc: Why deflation is dangerous: debt deflation
:::

Falling prices are good news for people holding cash and bad news for people who owe money: the debt figure stays the same, while incomes and collateral prices shrink. The more people are in debt, the more likely this is to speed itself up. {.law}

You borrow 1 million to buy a house, and your salary is 100,000 a year. Prices fall 5% a year, and your wage probably falls too, but you still owe the bank 1 million, and the interest rate is still the number in the contract. Within a few years the same debt eats a bigger share of your wage. [[concept:inflation-winners-losers|Where Money Comes From, ch. 5]] explained that unexpected inflation moves wealth from savers to borrowers; unexpected deflation moves it the other way.

In 1933 the economist Irving Fisher wrote "The Debt-Deflation Theory of Great Depressions", describing the loop: people and firms with too much debt are forced to sell assets to repay, the selling pushes prices down, lower prices make the real debt heavier, and so more people are forced to sell (Figure 5). He had a line for it: the more debtors pay, the more they owe. This is a [[concept:feedback|positive feedback]] loop: the output (falling prices) feeds back into the input (more selling).

::: diagram dg-fi keys=dg.fi
cap: Figure 5. Fisher's debt-deflation loop (schematic). Forced selling pushes prices down; falling prices make each dollar of debt heavier, which forces more selling. Once nominal interest rates reach zero, the further prices fall, the higher the real interest rate, and the harder it is for a central bank to push rates lower.
aria: Schematic: too much debt, selling assets to repay, prices fall, real debt becomes heavier, and back to more selling, in a loop
debt: Too much debt
sell: Sell assets to repay
fall: Prices and incomes fall
real: Each dollar of debt heavier
n1: Real interest rate = nominal rate − inflation
n2: Nominal rates cannot go below zero
n3: Brake: lender of last resort and fiscal backstop
:::

::: lab ch7-model
model.title: A fixed-number debt, at different prices
model.how: A borrower (a household or a firm) starts with debt equal to several times annual income, at a fixed contract rate; each year they repay a share of income, and real income does not grow. Drag the annual price change (negative means deflation), the interest rate, the starting debt and the repayment share. Tick "Fisher's feedback" and for every 10 points that debt is above its starting level, prices fall an extra 1 point that year (forced selling). The red line is debt as a share of annual income; the grey dashed line is the same case with prices rising 2% a year.
model.aria: Debt as a share of income over 10 years, compared with a case of 2% inflation each year
leg.b: Debt / annual income
leg.ref: Reference: 2% inflation a year
ctl.pi: Annual price change
ctl.i: Contract rate
ctl.b0: Starting debt (times annual income)
ctl.sigma: Share of income used to repay each year
ctl.fisher: Fisher's feedback (forced selling pushes prices down)
read.b4: Debt / income in year 4
read.bT: Debt / income in year 10
read.ref: Reference: year 10 with 2% inflation
read.rr: Real interest rate
read.paid: Paid off
cv.x: Year →
cv.y: ↑ debt / annual income (%)
say.shrink: Repaying part of income each year, debt falls from {b0}% of income to {bT}% in year 10 (with 2% inflation it would be {ref}%). Real interest rate {rr}%.
say.grow: Even though they repay every year, debt rises from {b0}% of income to {bT}% in year 10: prices are falling, the real interest rate is as high as {rr}%, and repayments cannot keep up with interest. The same contract would fall to {ref}% with 2% inflation.
say.spiral: Fisher's loop is running: the heavier the debt, the more forced selling, and prices fell {piT}% in year 10 alone, pushing debt up to {bT}% of income (with 2% inflation it would be {ref}%).
say.paid: Paid off before year 10.
:::

The default is the pace of US prices in 1929–1933: CPI fell {=ch7.cpi}% cumulatively over four years, or {=ch7.pa}% a year. With a contract rate of 5%, a repayment of 10% of income a year and starting debt equal to one year's income, debt rises to {=ch7.b4}% of income by year 4 and {=ch7.b10}% by year 10, and the real interest rate is {=ch7.rr}%. For the same contract with prices rising 2% a year, only {=ch7.ref}% would remain in year 10. With Fisher's feedback on, debt reaches {=ch7.f10}% in year 10.

The real 1929–1933 episode was worse than the model: US nominal GDP fell {=ch7.ngdp}%, and real GDP fell {=ch7.rgdp}%. A debt whose nominal value does not change became {=ch7.burden} times as heavy in real terms when measured against prices; measured against national income, the debt-to-income ratio rose to {=ch7.dti} times its old level.

Deflation has two more costs. First, nominal interest rates cannot fall much below zero ([[concept:zero-lower-bound-qe|Why One Central-Bank Rate Moves the Price of Everything, ch. 10]]). If prices fall 2% a year, even a zero rate means a 2% real interest rate, so the central bank has its foot flat on the accelerator. Second, wages are hard to cut, so firms cut jobs instead. <span class="tag l">Claimed by one side</span> The popular argument that "people wait for things to get cheaper, so they stop buying" finds little direct support in research: apart from durable goods, prices falling a point or two a year rarely makes people postpone everyday spending such as food or haircuts. As for borrowers: adjustable-rate mortgages reset lower when deflation sets in, fixed-rate ones do not; how this affects monthly payments is in [[concept:floating-rate-reset|the floating-rate reset in Where Does Your Mortgage Payment Actually Go?]]; why inflation makes a fixed-rate old mortgage lighter is in [[concept:inflation-opportunity-cost-loan|inflation and opportunity cost in the same essay]].

The model assumes real income does not grow and that borrowers repay a fixed share of income every year; the strength of Fisher's feedback (1 point per 10 points) is set for illustration. It has no banks. In reality, borrowers defaulting hurt banks and shrink lending, which was a more important link in the 2008 and 1930s crises, as the Japanese example in Chapter 8 shows. For how bank failures shrank the money of the 1930s, see [[what-caused-the-great-depression#ch3|What Caused the Great Depression?, chapter 3]]. {.take}

## Japan and China: two long periods of low inflation {#ch8}

::: strings
toc: Japan and China: two periods of low inflation
:::

Long-lasting low inflation can come from weak demand, from cheaper supply, or from both. The test is the same as in Chapter 2: do prices and output move together or in opposite directions? {.law}

::: lab ch8-data keys=ch8.d
title: Consumer prices in three countries, 1990–2025
how: Drag the year to read values. The red line is US CPI; the cyan line is Japan; the gold line is China (for Japan and China, the World Bank's annual consumer price inflation).
aria: Annual consumer price inflation in the US, Japan and China, 1990 to 2025
ctl.y: Year
leg.us: United States
leg.jp: Japan
leg.cn: China
read.us: US
read.jp: Japan
read.cn: China
cv.x: Year →
cv.y: ↑ consumer price inflation (%)
say: {y}: US {u}%, Japan {j}%, China {c}%.
:::

**Japan.** From 1995 to 2012, Japanese consumer prices changed by an average of {=ch8.jpAvg}% a year, and {=ch8.jpNeg} of those 18 years were negative. After the bubbles in shares and land burst around 1990, firms and banks were carrying large bad debts and for years used their cash to pay down debt rather than to invest. <span class="tag l">Claimed by one side</span> There are at least four explanations for Japan, set side by side here: Richard Koo's "balance-sheet recession" (firms busy repaying debt will not borrow no matter how low rates are); population ageing, which slows demand and potential growth together; the Bank of Japan acting too slowly and withdrawing easing too early in the late 1990s and 2000s, which let deflation expectations take root (the criticism made by Krugman 1998, Bernanke 2000 and others); and long-running weak demand, which trained firms into a habit of not raising prices. The Bank of Japan set a 2% target in January 2013 and began large-scale bond purchases in April. Consumer prices did not rise steadily above 2% until 2022 (World Bank data show {=ch8.jp22}%, {=ch8.jp23}%, {=ch8.jp24}% and {=ch8.jp25}% for 2022–2025), triggered by imported energy and a weaker yen, that is, a cost shock.

**China.** According to the National Bureau of Statistics, consumer prices rose {=ch8.cn23}%, {=ch8.cn24}% and {=ch8.cn25}% in 2023, 2024 and 2025; producer prices at the factory gate (PPI) fell {=ch8.ppi23}%, {=ch8.ppi24}% and {=ch8.ppi25}%, and from October 2022 to February 2026 PPI was negative year on year for {=hero.neg} months in a row. Like Japan, the property downturn has squeezed household and local-government balance sheets. Unlike Japan, real output has kept growing in recent years, so output did not fall along with prices. Back in the model from Chapter 2, with "weak demand, capacity expansion": inflation is {=ch8.chPi1}% in year 1, 1 point below normal, while output barely falls; ten years on, prices are {=ch8.chPT}% below the normal path. Set demand policy to 100%, so the output gap is zero, and prices are still {=ch8.chFull}% lower: the part of the price fall caused by capacity expansion cannot be removed by a demand stimulus. <span class="tag l">Claimed by one side</span> "Overcapacity" and "involution-style competition" are the terms used in Chinese official documents and by several researchers; the NBS price releases themselves do not assign causes. Some researchers think the root is mainly on the demand side, such as the low share of income going to households and the loss of wealth from falling house prices.

In 2026 there was a ready-made natural experiment. From March, the Iran war disrupted shipping through the Strait of Hormuz, and Brent crude briefly reached about ${=ch8.brent} a barrel (intraday, 30 April 2026). China's PPI turned positive year on year in March 2026 (up {=ch8.turn}%), ending 41 months of decline; by October it was up {=hero.ppi}%. Consumer prices rose only {=hero.cpi}%, and core CPI rose {=ch8.core}% (Figure 6).

::: diagram dg-cn keys=dg.cn
cap: Figure 6. Year-on-year price rises at each stage of China's price chain, October 2026 (National Bureau of Statistics, published November 2026; bar lengths are drawn to scale, at 5.5 units per percentage point). Upstream, mining prices rose nearly 30%; the further downstream, the less prices rose, and by the time they reach consumers they barely moved. The cost push was absorbed along the way.
aria: Horizontal bar chart of October 2026 year-on-year changes in China's mining, raw materials, processing and consumer-goods factory-gate prices, plus CPI and core CPI
top: Year on year, October 2026
mining: Mining
miningv: +{=c.mining}%
raw: Raw materials
rawv: +{=c.raw}%
proc: Processing
procv: +{=c.proc}%
cons: Consumer goods
consv: {=c.cons}%
cpi: CPI
cpiv: +{=c.cpi}%
core: Core CPI
corev: +{=c.core}%
n1: Upstream costs that downstream could not pass on
n2: With weak demand, cost push is absorbed by profits
:::

Factory-gate prices for mining rose {=c.mining}%, raw materials {=c.raw}%, processing {=c.proc}%, and consumer goods {=c.cons}%. A large cost shock almost vanished by the time it reached consumers. This shows that whether a cost shock becomes inflation depends on whether downstream demand can absorb it. When demand is strong (the US in 2021–2022), firms can add costs to prices; when demand is weak, middle-stage profits absorb the costs.

The two countries' data are on different bases: the Japanese and Chinese curves use the World Bank's annual series, which may differ in the last decimal from the figures published by national statistics offices (for China in 2025, the World Bank figure is {=ch8.cnWb}%, against the NBS figure of 0.0%). This chapter does not draw a conclusion about any one explanation; it shows only that a "low inflation" outcome can be produced by different combinations of causes. {.take}

## Hyperinflation: when printing money becomes the only tax {#ch9}

::: strings
toc: Hyperinflation: printing money becomes the only tax
:::

Hyperinflation is not ordinary inflation multiplied by ten. It happens when the government loses every other source of revenue and can only print money; the faster people get rid of their money, the more the government has to print. {.law}

Economist Cagan (1956) defined hyperinflation as monthly inflation above 50%, roughly equal to a price rise of 130 times in a year. Some famous examples:

- Germany, 1922–1923. War reparations and fiscal deficits were covered by printing money, and in the autumn of 1923 prices rose by the day, even by the hour. In November 1923 the Rentenmark was introduced, with 1 Rentenmark worth 1 trillion paper marks, and fiscal tightening came with it; inflation stopped almost at once. {#e1}
- Hungary, 1945–1946. Widely considered the highest ever recorded: prices in July 1946 roughly doubled every 15 hours. {#e2}
- Zimbabwe, 2007–2008. According to the estimate by Hanke and Kwok (2009), prices roughly doubled every 24.7 hours in mid-November 2008. In 2009 the government abandoned the local currency for foreign currencies such as the US dollar, and inflation ended. {#e3}

The exact peak months and figures differ between compilations, so only orders of magnitude are given here.

::: diagram dg-hy keys=dg.hy
cap: Figure 7. The hyperinflation loop (schematic). Deficits are filled by printing money; rising prices make people spend their money as fast as they can, so the same money changes hands faster and buys less, and the same deficit needs more printing. What usually ends it is two things done together: balancing the budget, and adopting a new, credible monetary anchor.
aria: Schematic: fiscal deficit, central bank prints money, prices rise, people spend their money as fast as possible, the same deficit needs more printing, and back to printing in a loop
def: Fiscal deficit, no way to borrow
print: Central bank prints money to buy bonds
up: Prices rise
flee: People spend their money as fast as they can
more: The same deficit needs more printing
end1: End: balance the budget
end2: Adopt a new, credible monetary anchor
:::

Back to the seigniorage model in Chapter 6. Push the deficit past the ceiling (by default {=ch6.max}% of GDP), and no matter how high inflation goes, it cannot raise enough. The "money people hold at the end" readout shrinks throughout: the higher the inflation, the less people want to hold the home currency, and the tax base disappears. This is velocity from Chapter 1 in its extreme form: people spend their wages as soon as they get them, so money changes hands very fast.

This also explains why hyperinflation can end "suddenly". Sargent (1982, "The Ends of Four Big Inflations") studied hyperinflations in Austria, Hungary, Poland and Germany in the 1920s and found that each ended abruptly when fiscal reform and a new monetary regime arrived together, without years of high unemployment. In the language of Chapter 3, θ suddenly became very high: people believed not a promise but the fact that the government no longer needed to print money.

The model has only one variable (how much money people are willing to hold); there is no currency substitution, no wage indexation and no politics. In reality, hyperinflations almost always come with war, regime change or a large external-debt crisis; the model can show only the arithmetic among them. For how the paper money of Song, Yuan and Ming China lost its value step by step, see [[how-money-changed-shape#ch7|The History of Money, chapter 7]]. {.take}

## The frontier: decomposing the 2021–2026 inflations {#ch10}

::: strings
toc: The frontier
:::

Several serious decompositions of the 2021–2023 inflation now exist. Their broad conclusion: first a price shock, then the labour market; the 2026 energy shock is another test. Where the analysts disagree is mainly over how much came from demand and fiscal policy. {.law}

Each claim below is dated and sourced (sources are listed in the footer). <span class="tag h">Established</span> means several independent studies using different data agree, or the facts have happened and can be checked against data. <span class="tag m">Demonstrated</span> means one or two serious studies support it, but the method is still disputed. <span class="tag l">Claimed by one side</span> means a single party's position, or studies that contradict each other. {#legend}

### 2021–2023 {#h.y21 .sub3}

- <span class="tag h">Established</span> US CPI inflation peaked at {=hero.cpi2206}% year on year in June 2022, the highest since 1981. In the euro area, the UK and elsewhere, inflation peaked in the second half of 2022. This wave covered almost every advanced economy; it was not one country's problem. {#e1}
- <span class="tag m">Demonstrated</span> Bernanke and Blanchard (Brookings working paper 2023; *American Economic Journal: Macroeconomics* 2025, vol. 17, no. 3): most of the rise in inflation came from shocks that pushed up prices given wages, namely large rises in energy and food prices, and prices in sectors where shifts in demand met supply bottlenecks. Overheating in the labour market contributed little at first, but its effects lasted longer. Fiscal stimulus worked mainly by raising demand for scarce goods. The ratio of job vacancies to unemployed people rose from below 1.0 in April 2021 to about 2.0 a year later (BLS job openings survey, JOLTS, current revised data). {#e2}
- <span class="tag m">Demonstrated</span> Shapiro (FRBSF Economic Letter 2022-15, June 2022; working paper revised 2024) uses the sign test from Chapter 2: he splits more than a hundred PCE categories into "demand-driven" and "supply-driven" according to whether prices and quantities moved in the same or opposite directions. On his estimates, of the {=ch10.gap} points by which PCE inflation was above its pre-pandemic level at the time, supply-driven factors accounted for a little more than half, demand-driven factors about 30%, and the rest could not be classified. Of the {=ch10.coreGap} points by which core PCE was above, the two were about 45% each. {#e3}
- <span class="tag m">Demonstrated</span> Fiscal policy: Jordà et al. (2022) estimate that US fiscal support raised inflation by about {=ch6.jorda} points at the end of 2021 (Chapter 6). {#e4}
- <span class="tag l">Claimed by one side</span> The shape of the Phillips curve: Benigno and Eggertsson (2023) argue that the curve steepens once the labour market is tight enough, which makes both "soft landing" and "disinflation needs a lot of unemployment" forecasts plausible. Hazell et al. (2022), with a flat curve plus anchored expectations, explain better why inflation fell back while unemployment barely rose (Chapter 3). {#e5}
- <span class="tag l">Claimed by one side</span> "Profit-driven inflation": some studies and commentators argue that in 2021–2022 firms used the opportunity to widen markups, while others argue that higher markups are normal when demand is strong. The model in Chapter 5 holds markups fixed precisely because this question has no consensus yet. {#e6}

### 2025–2026 {#h.y25 .sub3}

- <span class="tag m">Demonstrated</span> Tariffs: a tariff is a one-off shift in the price level, not ongoing inflation, unless it gets written into expectations. Fed staff estimate that by February 2026 tariffs had raised US core goods PCE prices by about {=ch10.fedGoods}%, and core PCE overall by about {=ch10.fedCore}% (FEDS Notes, 8 April 2026). Who pays a tariff, and how pass-through is measured, is in [[who-pays-a-tariff#ch9|Who Pays a Tariff, ch. 9]]. {#e7}
- <span class="tag h">Established</span> Energy: shipping through the Strait of Hormuz was disrupted from March 2026, and Brent briefly reached about ${=ch8.brent} on 30 April 2026 (intraday). China's PPI turned positive in March, and by October it was up {=hero.ppi}% year on year, with CPI up {=hero.cpi}% (National Bureau of Statistics). US CPI in September 2026 was {=ch10.us}% year on year, with core CPI at {=ch10.usCore}% (Bureau of Labor Statistics); no 12-month change was published for October, because the 2025 government shutdown meant October 2025 prices were never collected. {#e8}
- <span class="tag h">Established</span> Policy response: the Fed raised rates by 0.25 percentage points on 16 September 2026 (to a target range of 3.75%–4%), its first increase since 2023, and held on 28 October (FOMC statements); the ECB (September), the Bank of England (November) and the Bank of Japan (June and September) also raised rates in 2026, while the People's Bank of China did not (see [[why-one-rate-moves-everything#ch12|Why One Central-Bank Rate Moves the Price of Everything, ch. 12]]). {#e9}
- <span class="tag l">Claimed by one side</span> BIS Annual Economic Report, June 2026: a rise in energy prices has once again pushed inflation above central-bank targets, echoing the aftermath of the pandemic; in a world with more frequent supply shocks, monetary policy must watch inflation expectations closely. Whether this shock gets written into expectations as in the 1970s depends on the cyan line in Chapter 4; as of November 2026 the Cleveland Fed's 10-year expectation estimate was {=ch10.e10}%. {#e10}

The lesson from the two inflation waves is the combination of Chapters 2 to 4: first ask whether it is demand or supply (do prices and output move together or in opposite directions?), then ask whether expectations have moved with it. Economists' disagreements mostly fall on the "how much is demand and fiscal policy" question. That in turn determines how costly it is to bring inflation down, and so it ends up being political. {.take}

## Reading price news: five questions to ask {#ch11}

::: strings
toc: Wrap-up: five questions to ask
:::

Behind the words "prices went up" there can be five or six different economies. The next time you read a story about inflation or deflation, ask these five questions in order. {.law}

{.qs}
1. **Is one thing dearer, or is everything getting dearer together?** A single good's price rise is a relative price and may not be inflation; look at core inflation and how widely prices are rising (Chapter 2; for measurement, [[how-an-economy-is-measured#ch3|How an Economy Is Measured, ch. 3]]). {#q1}
2. **Is output rising or falling with prices?** Moving together is demand; moving in opposite directions is supply. Fighting inflation from a supply shock costs output; fighting one from a demand shock need not (Chapter 2). {#q2}
3. **Have long-run expectations moved?** Short-term expectations jumping with oil prices is normal; when the 10-year expectation also starts rising, that is the danger of the 1970s (Chapters 3 and 4). {#q3}
4. **Are wages chasing prices, or pushing them?** Wages chasing an energy shock will not bring real wages back; they only prolong inflation. When expectations are anchored, it usually stops by itself (Chapter 5). {#q4}
5. **Who is paying for the deficit, and who owes the debt?** If the government fills deficits by printing money, inflation will eventually come. When prices fall, look at how heavy the debt is and whether nominal interest rates are already at zero (Chapters 6, 7 and 9). {#q5}

These five questions will not tell you how much prices will rise next year, but they can help you tell which kind of inflation a news story is describing, and who will end up paying for it. {#end}

::: footer
**Data**: FRED, Federal Reserve Bank of St. Louis, retrieved 25 November 2026: M2SL, GDP, GDPC1, BOGMBASE, CPIAUCSL, CPIAUCNS, GDPA, GDPCA, UNRATE, MICH (University of Michigan), EXPINF10YR (Federal Reserve Bank of Cleveland); World Bank consumer price inflation FPCPITOTLZGJPN and FPCPITOTLZGCHN (via FRED); National Bureau of Statistics of China full-year 2025 and October 2026 CPI and PPI releases (9 January 2026 and 9 November 2026).

**Literature**: Phillips (1958); Samuelson & Solow (1960); Phelps (1967); Friedman (1968); Fisher (1933), *Econometrica*; Cagan (1956); Sargent & Wallace (1981); Sargent (1982); Clarida, Galí & Gertler (2000); McLeay & Tenreyro (2019); Hazell, Herreño, Nakamura & Steinsson (2022), *QJE*; Benigno & Eggertsson (2023); Lorenzoni & Werning (2023); Alvarez et al. (2022), IMF WP/22/221, *Economica* 2024; Bernanke & Blanchard (2025), *AEJ: Macro* 17(3); Shapiro (2022), FRBSF Economic Letter 2022-15; Jordà, Liu, Nechio & Rivera-Reyes (2022), FRBSF Economic Letter 2022-07; Hanke & Kwok (2009), *Cato Journal*; Minton, Ray & Somale (2026-04-08), FEDS Notes; BIS Annual Economic Report 2026.

**Models**: quantity-equation decomposition with real data; a log-linear aggregate demand–aggregate supply model (adaptive expectations); the expectations-augmented Phillips curve; a wage–price conflict model (after Lorenzoni–Werning); seigniorage and adaptive-expectations dynamics under Cagan money demand; debt-deflation arithmetic on fixed nominal debt. All models are simplified teaching models.

This essay was written by an AI (Claude). It covers models and evidence only; it takes no position on any policy and is not investment advice.
:::
