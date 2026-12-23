---
lang: en
title: Why the Economy Suddenly Produces Less · A Long Essay You Can Play With
desc: Factories, workers and technology are all still there, so why do orders vanish together, and why do they come back on their own a year or two later? Starting from the paradox of thrift, we go through the accelerator, the multiplier–accelerator oscillation, the inventory bullwhip effect, four kinds of shock, balance-sheet recessions, automatic stabilisers and policy lags, and the hit rates of leading indicators, and arrive at the recessions since 2020 that were feared and never came, and the one that came and went very quickly. Seven models you can drag, eight diagrams.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
:::

# Why the Economy Suddenly Produces Less {#hero}

::: strings
kicker: Economics · Macro · A long essay you can play with
:::

Factories, workers and technology are all still there,<br>so why do orders vanish together, and why do they come back on their own a year or two later? {.sub}

In a recession, no machine has broken and no one has forgotten how to work. What disappears is **orders**: everyone buys less at the same time, so everyone sells less, hires less and earns less, and then buys still less. This essay takes that apart in ten chapters and seven models you can drag. It starts with why "everyone saving at once" lowers income, then shows why investment swings harder than sales and how the two together make the economy swing on its own, and how inventories turn a small drop in sales into a large cut in factory output. Then it looks at where shocks come from, how debt makes a recession last longer, who is stepping on the brakes, and whether recessions can be predicted at all. {.lead}

The models here are textbook mechanisms shrunk to toy size, used only to see the logic clearly. They are not forecasts for any economy, and not investment advice. Stimulus policy is contested, so this essay only lays out models and evidence. Background: how money moves between people is in [[scarcity-moves#c8|Scarcity Moves, chapter 8]]; who declares a recession, the Sahm rule and potential output are in [[how-an-economy-is-measured#ch7|How an Economy Is Measured, chapter 7]], and how unemployment rises as output falls (Okun's law) is in [[how-an-economy-is-measured#ch6|chapter 6]] of the same essay; how central banks use interest rates to brake is in [[why-one-rate-moves-everything#ch6|Why One Central-Bank Rate Moves the Price of Everything, chapter 6]]. {.note}

## Saving is a virtue for one person; if everyone does it, it is a recession {#ch1}

::: strings
toc: Paradox of thrift
:::

Your spending is someone else's income. If everyone saves more at the same time, shops sell less, everyone's income falls together, and in the end no more is saved at all. If investment also follows income, even less is saved. {.law}

[[scarcity-moves#c8|Scarcity Moves, chapter 8]] lays out the skeleton of this: a closed small town with fixed investment in which everyone wants to save more. Income falls, and the total actually saved returns to where it started. This chapter takes that town one step further and looks at two things it did not: **what happens in the first year**, and **what happens if investment is not fixed**.

::: diagram dg-flow keys=dg.flow
cap: Figure 1. Leakages and injections in the income loop (schematic). Households save part of their income (a leakage), and firms' investment puts money back in (an injection). Only when leakage equals injection does income stop changing.
aria: Schematic of the consumption and income loop between households and firms; saving flows from households to banks and markets, and investment flows from banks and markets to firms
hh: Households
firm: Firms
fin: Banks & markets
spend: Spending C
inc: Income Y
save: Saving S (leakage)
inv: Investment I (injection)
:::

The model is short. Each period, households spend a fraction c of last period's income, plus a fixed amount C₀. Firms spend I on machines. This period's income is the sum of these outlays: Y = C₀ + c·Y₋₁ + I. Once it settles, Y = (C₀ + I)/(1 − c), and saving exactly equals investment.

::: lab ch1-model
model.title: One economy, everyone saves a little more at once
model.how: Start: for every ¥100 earned, ¥20 is saved, so income is ¥100. Drag the saving share to the right to see how the gold income line moves, and how the teal saving line jumps first and then falls back. Then tick "investment follows income".
ctl.s: From period 1, saving per ¥100 earned
ctl.b: Investment follows income (b = 0.05)
cv.aria: Paths over time of income, saving and investment
lg.y: Income Y
lg.s: Saving S (drawn ×5)
lg.i: Investment I (drawn ×5)
cv.y: Index (starting income = 100)
cv.x: Period →
u.per100: ¥{v}
read.y: Income: before → final
read.sp: Actually saved in period 1
read.s: Saving: before → final
say.fix: In period 1 people really do save more: saving jumps to {sp}. But money not spent is money shops do not take in, so income keeps falling to {y}, and saving returns to {s}, exactly equal to the fixed investment.
say.ind: With investment following income, income falls to {y}. Firms see business worsen and buy fewer machines, so saving ends at only {s}, below where it started. This is the paradox in the strict sense: trying to save more, and saving less.
:::

By default, the saving share rises from 20% to 25%. In period 1, saving jumps from 10 to 15, but income falls from 100 all the way to 80, and saving goes back to 10. Tick "investment follows income" (firms add investment equal to 5% of income) and income falls to 75, so final saving is only 8.75, less than before the change.

This is called the **paradox of thrift**, an example of the fallacy of composition: what holds for one person does not necessarily hold for everyone together. It rests on one important assumption: **interest rates do not move**. In another version of the textbook model, when everyone saves more, more money is available to borrow, rates fall, firms invest more as a result, and saving and investment become equal again at a higher level, with income not necessarily falling. So the paradox is strongest when rates have already hit zero and cannot fall further (see [[why-one-rate-moves-everything#ch10|Why One Central-Bank Rate Moves the Price of Everything, chapter 10]]), and weaker while rates can still move. {.take}

## The accelerator: investment follows changes in sales {#ch2}

::: strings
toc: The accelerator
:::

Firms buy machines not by how much they sold, but by how much more they sold than last year. So if sales grow even a little more slowly, machine orders really do fall. {.law}

A bakery sells 1,000,000 loaves a year and needs two ovens; one tenth of them wear out each year and must be replaced. If it expects to sell 1,100,000 next year, it must buy more ovens; if it expects 1,000,000 again, replacing the worn ones is enough. That is, oven orders = replacement + **the increase in sales** times a ratio. The level of sales determines replacement; the **change** in sales determines additions.

::: diagram dg-acc keys=dg.acc
cap: Figure 2. The three steps of the accelerator (schematic). v is the machines needed per unit of sales (the capital–output ratio); δ is the share scrapped each year.
aria: Schematic: the increase in sales determines the machines needed; machine orders equal replacement plus the addition
b1: Increase in sales over last year
b2: Machines needed: v times sales
b3: Machine orders = replacement + addition
:::

::: lab ch2-model
model.title: Sales still growing, machine orders falling
model.how: Sales grow 10% a year for three years first, then from year four switch to the growth rate you choose. Drag the growth rate to see how the gold machine-order growth changes; then drag v to see that the more machines each unit of sales needs, the harder orders swing.
ctl.g: Sales growth from year four
ctl.v: Capital–output ratio v
cv.aria: Year-by-year comparison of sales growth and machine-order growth
lg.s: Sales growth
lg.i: Machine-order growth
cv.y: Annual growth (%)
cv.x: Year →
read.sg: Sales growth
read.before: Machine orders in year 3
read.after: Machine orders in year 4
read.chg: Change in machine orders
say.paradox: Sales still grow {g}%, yet machine orders change {ch}%. Orders depend on how much more was sold; when the increase shrinks, orders fall.
say.plain: Machine orders change {ch}%. Only if sales growth stays the same do orders keep growing steadily.
:::

By default, v = 2 and δ = 10%. When sales growth falls from 10% to 5%, sales still grow, but machine orders fall 17.5%; at 2%, orders fall 34%; when sales stop growing, orders fall 45%. This is the **accelerator principle**, which J. M. Clark illustrated in 1917 with railway equipment orders. It explains a very stable fact in the data: investment fluctuates far more than consumption.

The limits of the model: real firms do not mechanically buy machines based on this year's sales. They look at expectations, interest rates and their cash, and they can also postpone. The accelerator only captures one direction: investment is sensitive to change. {.take}

## Two together: the economy oscillates on its own {#ch3}

::: strings
toc: Multiplier–accelerator
:::

Consumption follows income (the multiplier), and investment follows changes in consumption (the accelerator). Chain the two feedbacks together and you get a second-order system: after one push, output overshoots, falls back, and overshoots again, swinging like a spring. {.law}

Putting the first two chapters together: this year's consumption C = c·Y₋₁; investment I = v·(C − C₋₁); output Y = C + I + G. Substituting gives the equation Samuelson (1939) wrote down:

::: html ch3-eq
eq: Y<sub>t</sub> = c(1 + v)·Y<sub>t−1</sub> − c·v·Y<sub>t−2</sub> + G
aria: Multiplier–accelerator equation
:::

Today's output depends on the previous two periods: this is a second-order difference equation. Its behaviour is fully determined by the two roots of the characteristic equation λ² − c(1 + v)λ + cv = 0. Real roots: output moves monotonically. Complex roots: output oscillates. If the modulus of the roots is below 1 the oscillations shrink, and above 1 they grow. For 0 < c < 1, stability is exactly the condition c·v < 1. This is the same question as whether a control system is stable (see [[laplace#step4|poles and stability]] and [[step-response|the second-order step response]]; for plotting two variables on one plane and watching the path circle, see [[ode-phase-portraits#step2|phase portraits]]).

::: diagram dg-plane keys=dg.plane
cap: Figure 3. The four regions of the (c, v) plane, divided by the characteristic roots. Below the solid cyan line c = 4v/(1+v)², the roots are complex (oscillation); above the dashed red line c·v = 1 the system is unstable. The curves are drawn from the formulas, and the axes are to scale.
aria: Coordinate plot: the horizontal axis is the accelerator v, the vertical axis is the propensity to consume c; two curves divide the plane into four regions: monotonic convergence, damped oscillation, growing swings and monotonic divergence
mono: Monotonic convergence
damped: Damped oscillation
explosive: Growing swings
runaway: Monotonic runaway
pt: Default point
:::

::: lab ch3-model
model.title: What happens to output when government spending rises by a tenth
model.how: Click or drag in the plane above, or use the two sliders, to choose a (c, v). Below is the output path after government spending rises permanently by 10%; the dashed line is the new steady state. Then tick "random small shocks" to see how a system that would otherwise settle keeps swinging.
ctl.c: Propensity to consume c
ctl.v: Accelerator v
ctl.n: Add a small random shock each period
pl.aria: c and v plane; colours show the four regions; the gold dot is the current choice
lg.mono: Monotonic convergence
lg.damped: Damped oscillation
lg.explosive: Growing swings
lg.runaway: Monotonic runaway
cv.aria: Output path over time after a rise in government spending
cv.y: Output (original steady state = 100)
cv.x: Quarter →
u.q: {v} quarters
read.reg: Region
read.mod: Root modulus
read.per: One cycle
read.peak: Peak output
say.mono: The roots are real, with modulus {mod}: output settles smoothly at the new steady state without overshooting.
say.damped: The roots are complex, with modulus {mod}: output overshoots and falls back. One cycle takes about {per} quarters, and each swing is smaller than the last.
say.explosive: The root modulus {mod} is greater than 1: each swing is bigger than the last. Real economies do not swing like this forever, but it shows that a system with too much feedback becomes unstable.
say.runaway: The roots are real, with modulus {mod} greater than 1: output runs further and further in one direction and never turns back.
:::

By default, c = 0.8 and v = 1.1. The root modulus is about 0.94, one cycle takes about 13.6 quarters (just over three years), and when government spending rises 10%, output first jumps to 116.6, then falls back toward the new steady state near 110, swinging several times before it settles.

A corollary, from Frisch (1933): a **damped oscillator that would stop on its own**, if it is pushed by small random shocks each period, keeps swinging irregularly, with a rhythm set by the system's own roots. Tick "random small shocks" to see it. So a cycle does not need a cause that "goes off" on a timer: the shocks are random, and the oscillation comes from the economy's internal transmission. {.take}

## Inventories: why a 10% drop in retail sales can cut factory output 30% {#ch4}

::: strings
toc: Inventories and the bullwhip effect
:::

Each merchant sets its stock target by how much it has sold recently. When sales fall, it not only orders less to replace what was sold, but also has to work off the extra stock. So its orders to upstream fall more than sales, and the drop grows as it passes up the chain. {.law}

A supermarket normally sells 100 crates of soft drinks a week and keeps enough stock for two weeks, that is, 200 crates. From one week it sells only 90. It now wants to hold 180 crates, but its warehouse still holds goods bought against 100 a week, so for several weeks it orders even less than 90. The wholesaler sees its orders drop by more than a tenth and reacts the same way; the factory sees an even bigger drop in the wholesaler's orders.

::: diagram dg-chain keys=dg.chain
cap: Figure 4. A three-tier supply chain (schematic). Orders travel upstream and goods travel downstream, and each delivery arrives L weeks late. The numbers under the boxes are the largest drops in each tier's orders under the default settings of the model below.
aria: Schematic: four boxes for customers, retailers, wholesalers and factories; orders flow left to right and goods flow right to left, with the largest order drop at each tier marked
orders: Orders → (upstream)
cust: Customers
ret: Retailers
whs: Wholesalers
fac: Factory
d0: −10%
d1: −15.2%
d2: −22.4%
d3: −32.5%
goods: ← Goods (arrive L weeks later)
:::

::: lab ch4-model
model.title: The beer game: a three-tier supply chain
model.how: From week 4, customers buy the share you choose less. Drag "weeks of stock to hold" and "how fast forecasts follow" to see how far the gold factory output falls and how high it overshoots afterwards. Then tick "also count goods on order". Each tier has a 2-week delivery lag.
ctl.drop: Customers buy less
ctl.k: Weeks of stock to hold
ctl.a: How fast forecasts follow, α
ctl.t: Weeks to bring stock back to target
ctl.w: Also count goods on order (ordered, not yet arrived)
cv.aria: Customer demand and orders from retailers, wholesalers and factories over time
lg.d: Customer demand
lg.r: Retailer orders
lg.w: Wholesaler orders
lg.f: Factory output
cv.y: Cases per week
cv.x: Week →
u.wk: {v} weeks
read.r: Largest fall in retailer orders
read.w: Largest fall in wholesaler orders
read.f: Largest fall in factory output
read.over: Factory output's largest overshoot above new demand
say: Customers buy only {d}% less, but factory output falls by up to {f}%, magnifying the shock {x} times. No one made a mistake: each tier just adjusted its stock to the orders it saw.
:::

With the default settings (two weeks of stock, α = 0.2, four weeks to restore stock, a two-week delivery lag), customers buying 10% less makes retailer orders fall by up to 15.2%, wholesaler orders by 22.4%, and factory output by 32.5%: a magnification of more than threefold. Afterwards factory output even overshoots the new demand level before falling back. Ticking "also count goods on order" cuts the factory's largest fall to 26.5%, but does not remove it: the main source of amplification is that the stock target itself falls with sales.

This is the **bullwhip effect**. Its economic version is Metzler's (1941) **inventory accelerator**: inventory investment follows changes in sales, just as machine investment does in chapter 2. Forrester (1961) simulated the same supply chain with system dynamics. Sterman (1989), in a "beer game" experiment, found that people commonly underweight or even ignore goods already ordered but not yet arrived, which makes the oscillation larger. Blinder and Maccini's (1991) survey notes that in postwar US recessions, a large part of the output drop shows up in the accounts as a fall in inventory investment. {.take}

## Where shocks come from {#ch5}

::: strings
toc: Four kinds of shock
:::

The earlier chapters describe how the economy **transmits and amplifies** a push. The push itself comes from outside: demand suddenly falls, supply suddenly becomes expensive, finance suddenly stops lending, or policy suddenly tightens. {.law}

One simple way to tell shocks apart is to see **whether prices and output move in the same direction**. In a demand shock, people buy less, and output and prices both fall. In a supply shock (say, oil suddenly becomes expensive), output falls and prices rise. This corresponds to the concept of "demand and supply shocks", covered in [[what-makes-prices-rise#ch2|chapter 2 of What Makes Prices Rise, and Fall]]; here it is applied only to output.

::: diagram dg-shocks keys=dg.shk
cap: Figure 5. Several US recessions and the main triggers usually cited in textbooks (schematic). The dates are the peak and trough months dated by the NBER. Each recession had more than one cause, so these groupings are common descriptions only.
aria: Table schematic: five kinds of shock (demand, supply, financial, policy and mixed), each with an example US recession and its NBER dates
h1: Shock
h2: Example and NBER dates
dem: Demand
deme: 2001: tech bubble bursts
demd: 2001-03 → 2001-11
sup: Supply
supe: 1973: oil embargo, price spike
supd: 1973-11 → 1975-03
fin: Financial
fine: 2008: mortgage and bank crisis
find: 2007-12 → 2009-06
pol: Policy
pole: 1981: rate hikes against inflation
pold: 1981-07 → 1982-11
mix: Mixed
mixe: 2020: pandemic halts both sides
mixd: 2020-02 → 2020-04
:::

The kind of shock determines the remedy. A recession from too little demand can be eased by cutting rates or by government spending more to fill the gap. A recession from a supply shock comes with inflation, so cutting rates makes inflation worse, and raising rates deepens the recession. That was the dilemma of the 1970s. How a central bank chooses between the two is covered by the New Keynesian model in [[why-one-rate-moves-everything#ch7|Why One Central-Bank Rate Moves the Price of Everything, chapter 7]]; how hard the choice is depends largely on whether inflation expectations are anchored, see [[what-makes-prices-rise#ch4|What Makes Prices Rise, and Fall, chapter 4]].

This chapter has no interactive model: the "source" of a shock is a historical judgement, not a mechanism you can drag. The oscillator in chapter 3 answers a different question: given the same shock, how does the economy turn it into a cycle? {.take}

## Credit: borrow a lot in good times, repay together in bad {#ch6}

::: strings
toc: Balance-sheet recessions
:::

When house prices fall, households that borrowed heavily to buy homes find their debt exceeds what they could borrow against. Whatever the interest rate, they must first pay down debt. When everyone repays at once, that is the paradox of thrift from chapter 1, only bigger and longer. {.law}

A household's house is worth ¥1,000,000, its mortgage is ¥800,000, and banks lend up to 80% of a house's value. House prices fall 20%: the house is now worth ¥800,000, the borrowing limit falls to ¥640,000, and the family owes ¥160,000 more than the limit. Banks stop rolling over loans, the family is frightened, and each year it takes more of its income to pay down debt. For that family this is responsible; for the whole economy it is a large amount of spending disappearing at once.

::: diagram dg-bs keys=dg.bs
cap: Figure 6. A household's balance sheet before and after house prices fall 20% (drawn to scale). House prices fell, but the debt did not fall with them; the 16 above the limit must be repaid.
aria: Two bar balance sheets: before the fall, house 100, debt 80, equity 20; after the fall, house 80, debt 80, equity 0, limit 64, excess 16
before: Before the fall
after: After the fall
house: House
h100: 100
h80: 80
debt: Debt
d80: 80
eq20: Equity 20
lim: Limit 64
ex: Excess 16
eq0: Equity 0
a: Assets
l: Liabilities
:::

::: lab ch6-model
model.title: An economy paying down debt together
model.how: Drag the house-price fall to see how much debt is above the limit. Drag "share of the excess repaid each quarter" to see how deep and how long the gold output drop is. Finally, drag the share of repayments the government borrows back and spends: for every ¥1 households repay, the government borrows and spends this share.
ctl.drop: House-price fall
ctl.phi: Share of the excess repaid each quarter
ctl.g: Share borrowed back and spent by government
cv.aria: Output and household debt paths after a fall in house prices
lg.y: Output (start = 100)
lg.d: Household debt
cv.y: Index
cv.x: Quarter →
u.q: {v} quarters
read.ex: Debt above the limit
read.tr: Lowest output
read.below: Quarters with output below 99
read.cum: Cumulative output lost (as a share of one quarter's output)
say.cut: The debt above the limit is {ex}. Once all of it is repaid, the economy has lost {cum}% in cumulative output (as a share of one quarter's output). Repaying fast makes the hole deeper (lowest {tr}); repaying slowly makes it shallower but longer. The total loss is unchanged.
say.none: House prices do not fall below the limit, so households are not forced to repay, and output does not change.
:::

With the default settings (propensity to consume 0.8, house prices down 20%, a quarter of the excess repaid each quarter), the excess debt is 16 and output falls as low as 92.5. If it is all repaid at once, the low is 84.0. But however fast repayment is, **the total output lost is the same**: 16 × a multiplier of 5 = 80% of one quarter's output. This is a conclusion the model lets you calculate: the speed of repayment changes the shape of the hole, not its area. If the government borrows back and spends half of what households repay, the cumulative loss halves to 40%.

This kind of recession is called a **balance-sheet recession**. The term comes from Richard Koo's analysis of 1990s Japan, and Eggertsson and Krugman (2012) wrote forced deleveraging into a formal model. On the evidence, Mian, Rao and Sufi (2013) estimated with US county data that household consumption's elasticity with respect to housing net worth is between 0.6 and 0.8. As their 2011 working paper summarises it, car sales in high-debt counties fell by more than 40% during the recession, while in low-debt counties durable spending did not start to fall until the fourth quarter of 2008. The limits of the model: there is no feedback in which falling house prices and output drag each other down, and no interest rate; the feedback in which falling prices make debts heavier in real terms (Fisher's debt deflation) is in [[what-makes-prices-rise#ch7|What Makes Prices Rise, and Fall, chapter 7]]. The claim that "even at zero rates no one borrows" is the position of Koo's school, and how much rate cuts can help is still disputed. For how banks amplify a crisis from the other side, see [[why-banks-run#ch2|Why Banks Run, chapter 2]] (leverage), [[why-banks-run#ch6|chapter 6]], and [[where-money-comes-from#ch3|Where Money Comes From, chapter 3]]; for how fire sales pass one firm's trouble to the whole market, and how calm years build up leverage, see [[how-a-crisis-spreads#ch3|Why the Whole Market Runs Short of Cash When One Firm Fails, chapter 3]] and [[how-a-crisis-spreads#ch8|chapter 8]]. For the worst case, see [[what-caused-the-great-depression#ch4|What Caused the Great Depression?, chapter 4]]. {.take}

## Who is on the brakes, and how well they time it {#ch7}

::: strings
toc: Automatic stabilisers and policy lags
:::

When incomes fall, taxes automatically come in lower and jobless benefits automatically go up. These **automatic stabilisers** take effect without a meeting and make recessions shallower. Stimulus that needs a decision often arrives late. If it arrives too late, it adds fuel after the economy has already recovered and makes the swings bigger. {.law}

A worker is laid off and his income falls from ¥10,000 to zero, but he no longer pays income tax and receives jobless benefits, so his spending does not fall to zero. For the whole economy, taxes and transfers act as a shock absorber: for every ¥1 that output falls, household disposable income falls by less than ¥1. If the share of an income change absorbed by taxes and transfers is τ, the multiplier changes from 1/(1 − c) to 1/(1 − c(1 − τ)). How the multiplier is measured and how large it really is is covered in [[can-a-country-go-bankrupt#ch8|Can a Country Go Bankrupt?, chapter 8]]; here we use only its formula.

::: diagram dg-lags keys=dg.lag
cap: Figure 7. Discretionary policy has to pass through three lags; automatic stabilisers skip them (schematic).
aria: Schematic: on the left, five steps from the shock to its effect on output; on the right, automatic stabilisers go straight from the first step to the last
h1: Discretionary policy
h2: Auto stabilisers
s1: ① Shock hits
s2: ② Noticed (recognition lag)
s3: ③ Decide (decision lag)
s4: ④ Spend (implementation)
s5: ⑤ Output affected
a1: Skips ②③④
a2: Income falls
a3: Taxes fall
a4: Jobless benefits
a5: Rise automatically
a6: Same quarter
:::

::: lab ch7-model
model.title: One shock, three kinds of brake
model.how: The economy is as in chapter 3 (c = 0.8, v = 0.5), with autonomous demand 2 lower for eight quarters. First drag the tax-and-transfer share τ from 0 to 0.4 to see the hole get shallower. Then drag τ back to 0, switch on discretionary policy (strength k), and drag its lag from 1 quarter to 8 quarters.
ctl.tau: Tax and transfer share τ
ctl.k: Discretionary policy strength k
ctl.lag: Policy arrives late
cv.aria: Output path after the shock; the dashed line is the case with no brakes at all
lg.base: No brakes
lg.now: Current settings
cv.y: Output (original steady state = 100)
cv.x: Quarter →
u.q: {v} quarters
read.mult: Static multiplier
read.depth: Deepest fall
read.over: Largest overshoot afterwards
read.rms: Volatility (RMS)
say.none: No brakes at all: output falls by up to {d0}%, volatility {r0}.
say.better: Falls by up to {d}% (no brakes: {d0}%), volatility {r} (was {r0}). The brakes work.
say.worse: Policy arrives too late: volatility {r} is larger than the {r0} with no policy at all. It adds fuel only once the economy has already recovered, pushing the next swing higher.
:::

By default there are no brakes: output falls by up to 10.1%, and the static multiplier is 5. Drag τ to 0.4 and the multiplier falls to 1.92, so the deepest fall is only 4.05%. Put τ back to 0 and turn on discretionary policy with strength k = 0.2. Arriving one quarter late, it limits the deepest fall to 6.66% and volatility falls from 3.89 to 2.39. Arriving eight quarters late, the deepest fall is unchanged (10.1%), and afterwards output overshoots by 9.36%; volatility rises to 6.48, larger than with no policy at all.

This is the problem Milton Friedman called "long and variable lags". In control theory it is an **oscillation caused by delayed feedback** (the same structure appears in [[inverted-pendulum#step2|feedback control]] and [[tcp-congestion|TCP congestion control]]). Empirically, Dolls, Fuest and Peichl (2012), using microsimulation, estimate that for proportional income shocks, automatic stabilisers absorb about 38% in the EU and about 32% in the US; for unemployment shocks, about 47% and 34% respectively. The limits of the model: the policy rule here is extremely simple, and real stimulus has different multipliers depending on how much slack there is in the economy and whether rates are at zero. These disputes are in [[can-a-country-go-bankrupt#ch8|Can a Country Go Bankrupt?, chapter 8]]. {.take}

## Can cycles be predicted? {#ch8}

::: strings
toc: Leading indicators and the forecasting record
:::

How good a recession signal is cannot be judged by how many recessions it caught alone. You must also look at how many false alarms it gave. Recessions are rare, so even an accurate signal's chance of a real recession when it lights up can be far lower than you think. {.law}

A doctor who tests for a rare disease with a 95%-accurate test finds that most people who test positive are actually healthy; this is [[numbers-lie#c6|base-rate neglect]]. A recession signal is the same thing: a recession is unlikely to begin in any given year, and the chance that a recession really follows when the signal lights up has to be worked out with [[bayes-updating|Bayes' formula]].

::: diagram dg-conf keys=dg.conf
cap: Figure 8. The four outcomes of a recession signal (schematic). The chance that a recession really follows a lit signal = hits ÷ (hits + false alarms).
aria: Two-by-two table: the four combinations of signal and actual recession: hit, false alarm, miss, quiet
c1: Recession happened
c2: No recession
r1: Signal on
r2: Signal off
tp: Hit
tps: Caught it
fp: False alarm
fps: Cried wolf
fn: Miss
fns: Missed it
tn: Quiet
tns: All clear
f: P(recession | signal on) = hits ÷ signals
:::

::: lab ch8-model
model.title: A hundred years of signal records
model.how: The first preset uses the Sahm rule's record since 1960; the second is a hypothetical "one year ahead" leading indicator with an 80% hit rate and a 15% false-alarm rate. Drag the three sliders and see how many of a hundred years are gold (hits) and red (false alarms).
ctl.preset: Preset
pre.sahm: Sahm rule record
pre.lead: Hypothetical one-year-ahead indicator
ctl.p: Chance a recession starts in a given year
ctl.h: Hit rate (signal on during a recession)
ctl.f: False-alarm rate (signal on with no recession)
cv.aria: A hundred year-squares; colours show hits, false alarms, misses and quiet years
lg.tp: Hit
lg.fp: False alarm
lg.fn: Miss
lg.tn: Quiet
read.ppv: Recession given signal on
read.tp: Hits per hundred years
read.fp: False alarms per hundred years
read.fn: Misses per hundred years
say: Over every hundred years, about {tp} signals are real and {fp} are false alarms. The chance that a recession really follows a lit signal is about {ppv}%.
:::

The Sahm rule's record (see [[how-an-economy-is-measured#ch7|How an Economy Is Measured, chapter 7]]: all nine recessions since 1960 were caught, and there were two false alarms), converted into annual rates: the chance a recession starts in a given year is about 13.6%, the hit rate is 100%, the false-alarm rate is about 3.5%, and the chance of a real recession after a lit signal is about 82%. But the Sahm rule is a **coincident** indicator: by the time it lights up, a recession has usually already begun. Using the hypothetical one-year-ahead indicator (80% hits, 15% false alarms), the chance of a real recession after a lit signal is only about 46%. The earlier you want to know, the more false alarms you get.

What is the evidence for a "regular cycle"? Granger (1966) found that, once the trend is removed, the spectra of almost all economic variables have the same shape: energy concentrated at low frequencies, falling smoothly, with **no** spike at any fixed period. This fits the picture in chapter 3: a damped oscillator with random shocks has a typical rhythm but no punctual period. The **Kitchin cycle** (3–5 years, often linked to inventories) and the **Juglar cycle** (7–11 years, often linked to equipment investment) are empirical descriptions of the mechanisms in chapters 4 and 2, not clocks. The **Kondratiev long wave** (about 50–60 years) can only be tested with two or three hundred years of data, which holds at most four or five cycles; spectral studies disagree and there is no scholarly consensus, so it should be read as a claim by one side, not an established regularity. {.take}

## Where the frontier is: since 2020, recessions that were due but did not come, and one that came and went quickly {#ch9}

::: strings
toc: Where the frontier is
:::

Since 2020, the US has had the shortest recession on record, and has had a recession that almost everyone predicted but that never came. Both show that the shape of a shock determines the shape of a recession, and that forecasts of recessions have a poor record. {.law}

The facts below are dated and sourced, and grouped in three kinds. **Established** means official records and mature statistical conclusions. **Demonstrated** means published, checkable forecasts and readings. **Claimed by one side** means contested or untested assertions. Links and access dates (25 November 2026) are in BRIEF.md.

::: lab ch9-data
data.title: US postwar recessions and expansions (NBER, months)
data.how: Each pair of bars is one cycle: teal is how many months the expansion before the recession lasted, and red is how many months the recession itself lasted. This is data, not a model.
cv.aria: Bar chart of the lengths of the 13 US recessions since 1945 and of the expansions before them
lg.c: Recession (peak to trough)
lg.e: Preceding expansion (trough to peak)
cv.y: Months
:::

### Established {#h.est .sub3}

- <span class="tag h">Established</span>NBER's US business-cycle chronology: the recession from February to April 2020 lasted two months, the shortest since the war. From 1945 to 2020, recessions averaged 10.3 months and expansions averaged 64.2 months. As of 25 November 2026, the latest peak NBER has dated is still February 2020, and no new recession has been declared since. {#e1}
- <span class="tag h">Established</span>Postwar US expansions do not die of old age: Rudebusch (2016, FRBSF Economic Letter) found, using survival analysis, that the chance a postwar expansion ends barely rises with its age. For an expansion that has lasted 50 months, the chance it ends next month is about 2%, and within the next year about 23%. {#e2}
- <span class="tag h">Established</span>"Two consecutive quarters of negative growth" is not the definition of a recession: the US had negative-growth quarters in the first half of 2022 and in the first quarter of 2025, and NBER declared no recession in either case (for what happened in 2022, see [[how-an-economy-is-measured#ch7|How an Economy Is Measured, chapter 7]]). {#e3}

### Demonstrated {#h.demo .sub3}

- <span class="tag m">Demonstrated</span>On 17 October 2022, Bloomberg Economics' model put the probability of a US recession within a year at 100% (the previous reading was 65%). From summer 2022, the Conference Board's Leading Economic Index signalled a recession every month until its February 2024 release, when it withdrew the signal. No recession came in that period. {#e4}
- <span class="tag m">Demonstrated</span>In the first quarter of 2025, US real GDP fell at an annual rate of 0.5% (the BEA's third estimate, June 2025; later revised to −0.6%), mainly because firms rushed imports ahead of tariffs: imports alone subtracted 4.66 percentage points. This was a negative figure in the accounts, not orders vanishing. {#e5}
- <span class="tag m">Demonstrated</span>The supply-chain shock of 2021–2023: the New York Fed's Global Supply Chain Pressure Index reached about 4.3 standard deviations above its historical average at the end of 2021 (the index is recomputed each month as new data arrive, and different vintages put the peak between 4.2 and 4.3; in March 2022 the New York Fed noted that the then-current vintage peaked in December and the previous one in November), and then fell. Research on the bullwhip effect in this period using industry data is still in progress; for example, a 2025 preprint reports that the pandemic significantly amplified the bullwhip effect across US industries (not peer-reviewed). {#e6}
- <span class="tag m">Demonstrated</span>Forecasters' record: An, Jalles and Loungani (2018, IMF working paper), using forecasts from 63 countries for 1992–2014, found that forecasters systematically failed to capture the size and timing of recessions and booms. The Philadelphia Fed's Survey of Professional Forecasters for Q4, released 16 November 2026, gives an 11.5% probability of negative growth in Q4 2026 (the previous survey gave 20.0%) and 17.4% for Q1 2027. In the 2001 Q1 survey this number was 32%, and that March a recession began. {#e7}
- <span class="tag m">Demonstrated</span>Nowcasting turns the forecasting problem into one of "where are we now"; the method and the November 2026 readings are in [[how-an-economy-is-measured#ch10|How an Economy Is Measured, chapter 10]]. The record of the inverted yield curve as a recession signal is analysed in [[what-the-yield-curve-says#ch9|What the Yield Curve Says, chapter 9]]. {#e8}

### Claimed by one side {#h.claim .sub3}

- <span class="tag l">Claimed</span>Kondratiev long waves (roughly one cycle every 50–60 years): the data are too short, spectral analyses contradict each other, and there is no scholarly consensus. When someone derives specific years from a "Kondratiev wave", treat it as a claim, not a law. {#e9}
- <span class="tag l">Claimed</span>"Rate cuts do nothing against balance-sheet recessions; only fiscal policy works": this is the position of Koo's school, supported by Japanese and post-2008 cases, and met with contrary evidence too. The model in chapter 6 deliberately leaves out interest rates, so it cannot settle this question. {#e10}

The facts in this chapter will go out of date. They are gathered in the FACTS data block in models.js, and BRIEF.md lists the source of each. This essay makes no forecast for any economy. {.take}

## Five questions to ask when you hear "recession risk is rising" {#ch10}

::: strings
toc: Five questions
:::

A news item saying "recession risk is rising" is worth putting to each of this essay's five models. {.law}

{.qs}
1. **What kind of shock is it?** Demand down, supply expensive, credit cut off, or policy tightening? Do prices and output move in the same direction or in opposite ones (chapter 5)? {#q1}
2. **Will it be amplified?** Investment and inventories are very sensitive to change (chapters 2 and 4). Sales only growing a little more slowly may mean orders are already falling. {#q2}
3. **Who is in debt?** If households or firms owe more than their assets can support, everyone will repay together and the recession will last longer (chapter 6). {#q3}
4. **Where are the brakes, and will they arrive late?** Automatic stabilisers take effect in the same quarter. Policy that needs a decision has lags, and if it comes too late it can make the swings bigger (chapter 7). {#q4}
5. **What is this signal's record?** How many recessions has it caught, how many false alarms has it given, and how common are recessions to begin with (chapter 8)? {#q5}

These five questions cannot tell you whether a recession will come. They help you judge which part of a claim is mechanism and which part is guesswork. {#sum .sum}

::: footer
Model sources: the paradox of thrift (Keynes 1936; the textbook income–expenditure model); the accelerator principle (Clark 1917); the multiplier–accelerator (Samuelson 1939) and impulse propagation (Frisch 1933); the inventory accelerator (Metzler 1941), supply-chain dynamics (Forrester 1961) and the beer game (Sterman 1989); balance-sheet recessions (Koo 2003; Eggertsson & Krugman 2012; Mian, Rao & Sufi 2013); automatic stabilisers (Dolls, Fuest & Peichl 2012); the Bayesian analysis of signals. The sources and access dates for every fact are in BRIEF.md, in this page's folder. {#sources}

This essay was written by an AI (Claude Code, claude-opus-5-5) and was independently reviewed by another AI agent on 2 December 2026 (model numbers and selected sources). The models are simplified toys, not forecasts, and not investment advice. {#ai}
:::
