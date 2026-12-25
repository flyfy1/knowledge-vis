---
lang: en
title: What a Tonne of Carbon Should Cost · A Hands-on Essay
desc: The harm from emissions falls on other people and on decades to come, so how does it become one price today? Starting from external cost: carbon taxes against cap and trade, the marginal abatement cost curve, the social cost of carbon and the discount rate that decides it, the fat tail of climate sensitivity, carbon leakage and border adjustment; six hands-on models, ending at the frontier of carbon prices, coverage and measured emission cuts around the world.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.usd: US${v}
u.usdt: US${v}/t
u.mt: {v} Mt
u.gt: {v} Gt
u.big: US${v} billion
u.small: US${v} million
u.x: {v}×
u.deg: {v} °C
u.yr: {v} yr
u.tiny: {v} × 10⁻¹² °C
:::

# What a Tonne of Carbon Should Cost {#hero}

::: strings
kicker: Economics · Public Finance · A hands-on long essay
:::

Burn a tonne of coal and the gain goes to whoever burns it, while the cost is spread across the world, and most of it lands decades later.<br>How does that bill become a single price today? {.sub}

Carbon taxes, carbon markets, the social cost of carbon, border carbon adjustment: behind these headlines is one question. **Emissions impose costs on other people and on future decades. How do you turn that into a price today, and who collects it?** Chapter 1 covers the most basic answer: tax the damage, and put the external cost back into the price. Chapter 2 compares two instruments, a carbon tax that fixes the price and cap-and-trade that fixes the quantity. Chapter 3 asks why cuts should start with the cheapest options. Chapters 4 and 5 are the hardest: how much damage does one tonne of CO₂ actually do, and why does the answer depend almost entirely on the discount rate and on the small-probability catastrophe? Chapter 6 covers what happens when only some countries price carbon. Chapter 7 is the frontier: carbon prices, coverage and measured emission cuts around the world. Chapter 8 gives you three questions for reading any carbon price figure. {.lead}

This essay was written by AI. Each model is a scaled-down toy: the numbers are computed by the code on the page, not taken from any country's real data, but the structures come from textbooks and the original literature (Pigou 1920, Weitzman 1974 and 2009, Nordhaus's DICE, the Ramsey rule for discounting). How high carbon should be priced is a political question on which people genuinely disagree, so this essay lays out the models and evidence each side uses and does not settle the question for you. {.note}

## Putting the external cost back into the price {#ch1}

::: strings
toc: Putting the external cost back into the price
:::

When emissions harm other people, the market emits too much. A charge set at each tonne's damage makes buyers and sellers cut back until the benefit of one more tonne just equals its damage, and nobody has to decide which firm cuts how much. {.law}

A cement plant that burns one more tonne of coal keeps the extra money in its own accounts, while the extra CO₂ warms the climate a little for everyone. When it counts its costs, it counts coal, electricity and wages. It does not count the sliver of warming that lands on rice paddies in Bangladesh, on European summers or on a city fifty years from now. This is not a matter of anyone being wicked; the ledger simply has no column for it. Economists call a cost that falls on third parties an **external cost**. This site's lesson on [[externalities#step1|externalities]] illustrated it with a polluting factory. Here we apply it to carbon and keep asking the key question: how large is the damage per tonne? Most of the carbon dioxide from cement does not even come from the coal; see [[why-concrete-hardens#ch10|Why Does Concrete Harden?, chapter 10]].

Why does the market get this wrong? [[scarcity-moves#c4|Prices carry information]]: they tell buyers how scarce a good is and tell sellers whether producing more is worth it. When part of the cost stays out of the price, that information is wrong, and [[scarcity-moves#c6|the market fails]]: it still clears, but it clears at the wrong quantity. In 1920 the English economist Arthur Pigou proposed the most direct fix: levy a charge on each unit of output equal to the marginal damage it causes others. Once the price is right, [[scarcity-moves#c5|incentives]] are right too.

::: diagram dg-wedge keys=dg.wedge
cap: Figure 1 The gap between private and social cost is the external damage. A tax on damage lifts the supply curve to the social cost. Schematic, not to scale.
aria: Schematic: a demand curve slopes down, the private cost curve slopes up, and the social cost curve sits parallel above it. The market settles where demand meets private cost, the optimum where demand meets social cost, and the gap between them is over-emission
dem: Demand (benefit of one more tonne)
priv: Private cost
soc: Social cost
gap: Damage
mkt: Market settles here
opt: Optimum
tri: Net loss from over-emission
axq: Emissions
axp: Price
:::

The model below is the simplest market: a product whose every tonne produced emits one tonne of CO₂. Demand slopes down, producers' costs slope up, and where the two lines cross is the [[supply-demand#step0|market equilibrium]]. You set two numbers: how much damage each tonne of emissions does to others, and how much carbon tax the government charges per tonne.

::: lab ch1-model
model.title: Tax on damage: emissions, prices and losses
model.how: First drag "external damage per tonne" to see how much the market over-emits (the red triangle is welfare lost for nothing). Then drag "carbon tax" to see how emissions, the buyer's price and tax revenue change. When the tax equals the damage, the red triangle disappears.
ctl.d: External damage per tonne
ctl.t: Carbon tax
cv.aria: Market chart: emissions on the horizontal axis, price on the vertical. Demand, private cost, the cost line after the tax and the social cost line, with the red triangle as the remaining welfare loss
cv.x: Emissions (million tonnes)
cv.y: US$/t
cv.dem: Demand
cv.sup: Private cost
cv.tax: After tax
cv.soc: Social cost
read.q: Emissions
read.cut: Cut below the no-tax level
read.buy: Buyer pays more
read.sell: Seller receives less
read.rev: Tax revenue
read.loss: Welfare loss remaining
say.none: No tax: the market emits {q}, above the {s} at which the benefit equals the full cost. The loss is {l}.
say.under: Tax below the damage: emissions fall to {q}, leaving a loss of {l}. Each step the tax rate moves closer to the damage, the remaining loss shrinks with the square of the gap.
say.exact: Tax equal to the damage: emissions stop at {s} and the loss falls to zero. The price increase falls on buyers ({b}) and sellers ({k}).
say.over: Tax above the damage: emissions fall to {q}, below the optimal {s}, and a loss of {l} appears. This time the extra cuts cost more than the damage they avoid.
say.zero: Zero external damage: the market already sits at the optimum, so a tax only causes a loss ({l}).
:::

In the default setting, the damage is US${=ch1.d} per tonne. Without a tax the market emits {=ch1.qm} million tonnes, while the optimal level, where the benefit of one more tonne equals its full cost, is {=ch1.qs} million tonnes. The extra {=ch1.over} million tonnes each yield less benefit than their damage, and together they lose US${=ch1.loss0} million. Set the tax at US${=ch1.d}: emissions fall exactly to {=ch1.qs} million tonnes, and tax revenue is US${=ch1.rev} million. Of that US${=ch1.d}, the buyer's price rises by US${=ch1.buy} and the seller's receipt falls by US${=ch1.sell}. In this model the demand curve is twice as steep as the supply curve, so buyers, who cannot easily do without the good, bear more. How the tax burden splits depends only on the elasticities on the two sides, not on whom the tax is collected from; this is the conclusion of chapter 2 of [[where-taxes-fall#ch2]].

Set the tax at half the damage, US${=ch1.half}, and the remaining loss is not half but a quarter, US${=ch1.loss15} million. Welfare loss grows with the square of how far the price is off (the same article's [[where-taxes-fall#ch4|chapter 4]]), so the first dollar of carbon price is worth the most, and each extra dollar gains less as the price nears the damage. This quadratic rule will reappear in chapter 2.

A Pigouvian tax also raises money. How that money is used is a separate decision. It can be returned to households as rebates (before Canada's federal fuel charge was cancelled in 2025, most of its revenue went back to households this way), used to cut other taxes, or spent on subsidies. The use does not change this chapter's efficiency conclusion, but it determines who gains and who loses from the policy, and political success or failure often turns on exactly that.

This model assumes the damage per tonne is a known constant, that there is only one market, and that emissions can be cut only by producing less. Real firms can also switch fuels and change processes to emit less at the same output, which chapter 3 takes up. How much damage a tonne does is answered only in chapter 4. {.take}

## Fix the price or fix the quantity {#ch2}

::: strings
toc: Fix the price or fix the quantity
:::

If the abatement cost is known perfectly, a carbon tax and cap-and-trade are the same thing. When costs are uncertain, the two instruments make errors of different sizes, and which error is smaller depends on whether the damage curve or the cost curve is steeper. {.law}

A carbon tax "fixes the price and lets the quantity find its own level": the charge per tonne is certain, and how much is cut in the end depends on firms' costs. Cap-and-trade works the other way, "fixes the quantity and lets the price find its own level". The government first sets the total number of tonnes allowed this year, then hands out or auctions the matching emissions permits. Firms that can cut cheaply cut more and sell their spare permits to firms for which cutting is expensive. The market price of a permit is the carbon price.

::: diagram dg-pq keys=dg.pq
cap: Figure 2 A carbon tax fixes the price, and the amount cut varies with costs. Cap-and-trade fixes the amount cut, and the carbon price varies with costs. Schematic, not to scale.
aria: Schematic: on the left, the carbon tax, with a flat fixed price line crossing two cost curves at different cut amounts. On the right, cap-and-trade, with a vertical fixed-quantity line crossing the two cost curves at different prices
lt: Carbon tax: price fixed
rt: Cap: quantity fixed
cl: Lower costs
ch: Higher costs
qv: Cut amount varies
pv: Carbon price varies
ax: Abatement
ay: Price
:::

How permits are issued is itself a [[mechanism-design|mechanism design]] question. Giving them away free to existing emitters amounts to handing them an asset. Auctioning them means choosing auction rules so that bids reveal true abatement costs, and this site's [[auction-basics#step1|auctions]] lesson covers how to get honest bids. But in a world where costs are known, the two instruments end in the same place: the government calculates the optimal cut, then either sets the tax at the price matching that quantity or sets the cap at that quantity. The result is the same.

The problem is that the government does not know true abatement costs when it sets policy. In 1974 Martin Weitzman published "Prices versus Quantities", and the answer was strikingly clean. The carbon tax's error lets the cut move with cost shocks: the steeper the **damage curve**, the more costly the miss. The quantity cap's error makes the cut unresponsive to shocks: the steeper the **cost curve**, the less adjustment is needed ex post, so the error is cheap. The ratio of the two errors is exactly (B/C)², where B and C are the slopes of the damage line and the cost line. Whichever line is steeper, use the instrument that pins down that side.

::: lab ch2-model
model.title: When costs are uncertain: which of the carbon tax and the cap makes the smaller error
model.how: The damage-slope ÷ cost-slope ratio decides which line is steeper. The actual cost deviation from expectation is the shock the government does not know about when it sets policy. See how far each instrument sits from the ex post optimum (the gold dot). The red and cyan areas are each instrument's loss.
ctl.B: Damage slope ÷ cost slope
ctl.th: Actual cost deviation from expectation
cv.aria: Abatement market chart: abatement on the horizontal axis, US dollars per tonne on the vertical. A downward-sloping marginal damage line, expected and actual marginal abatement cost lines, the carbon tax as a horizontal line, the cap as a vertical line, and the loss triangles for the two instruments
cv.x: Abatement
cv.y: US$/t
cv.mb: Damage avoided
cv.mce: Expected cost
cv.mc: Actual cost
cv.tax: Carbon tax
cv.cap: Cap
cv.opt: Ex post optimum
read.opt: Optimal abatement ex post
read.qtax: Abatement under the tax
read.pcap: Carbon price under the cap
read.ltax: Loss under the tax
read.lcap: Loss under the cap
read.lhyb: Cap with price floor and ceiling
read.exp: Average loss over many shocks (tax / quantity)
say.tax: Damage line flatter than cost line: the carbon tax makes the smaller error ({lt} vs {lc}). On average the tax wins too: {et} vs {ec}.
say.cap: Damage line steeper than cost line: the cap makes the smaller error ({lc} vs {lt}). On average the cap wins too: {ec} vs {et}.
say.tie: Both lines equally steep: the two instruments make equal average errors ({et}).
say.zero: Actual cost exactly as expected: both instruments land on the optimum, with no loss.
:::

In the default setting, the damage line's slope is only a quarter of the cost line's, and actual costs come in US${=ch2.th} above expectation. Under the carbon tax, firms cut {=ch2.qtax}, a little less than the ex post optimum of {=ch2.qopt}. The cap forces firms to cut the full {=ch2.qcap}, and the permit price spikes to US${=ch2.pcap}. Their losses are {=ch2.ltax} for the tax and {=ch2.lcap} for the cap. Treating the shock as a random draw each year (standard deviation US${=ch2.sigma}), the average losses are still {=ch2.etax} for the tax against {=ch2.ecap} for the cap. Raise the slope ratio to 4 and the conclusion flips: average {=ch2.etax4} for the tax against {=ch2.ecap4} for the cap, so the cap wins. Weitzman's formula says the tax loses less on average by σ²(C − B)/(2C²), where B and C are the slopes of the two lines. Its sign depends only on which of B and C is larger, and as in chapter 1, losses are quadratic in the deviation.

Which case is carbon? One year's emissions are a small part of the stock accumulated in the atmosphere, so one tonne more or less this year barely changes the marginal damage: the damage line is very flat. By Weitzman's logic that favours the carbon tax, a conclusion reached in the models of Pizer (2002) and Newell and Pizer (2003). The other side has a point too. If the climate has tipping points, where damage rises steeply past a temperature threshold, the damage line is steep and fixing the quantity matters more. National pledges are already written in tonnes, which a cap matches directly. And a cap can hand out permits free to the industries hit hardest, which is politically easier to pass.

In practice the answer is often a hybrid: add a price floor and ceiling to a cap-and-trade system, or a reserve that releases or absorbs permits according to the price. The third reading in the model is this hybrid, with the price allowed to move only within US${=ch2.collar} above and below the carbon-tax level. In the default setting its loss ({=ch2.lhyb}) lies between the two, and so does its average ({=ch2.ehyb}). Cap-and-trade systems that let permits be banked for later use also come to look more like a price over the long run.

The model is single-period and linear, the shock hits only costs, and firms know the shock while the government does not. Real carbon markets span many years, permits can be stored and borrowed, and uncertainty about damages is as large as uncertainty about costs. These change the numbers in the formula, but the question of which line is steeper stays the same. {.take}

## Cut the cheapest first {#ch3}

::: strings
toc: Cut the cheapest first
:::

A uniform carbon price makes every emitter cut until cutting one more tonne costs what the carbon price is. For the same total cut, this spreads the cost at its lowest; splitting the cut equally among sectors costs far more. {.law}

Two factories: A can cut a tonne for US$10, B for US$100. To cut two tonnes in total, having A cut both costs US$20, while each cutting one costs US$110. Nobody needs to know A's and B's costs. At a carbon price of US$50 a tonne, A finds cutting cheaper than paying, and B finds paying cheaper than cutting, so the cutting falls automatically where it is cheapest. This is the **equimarginal principle**: a single price equalises every party's marginal abatement cost, and equal marginal costs are exactly the condition for the lowest total cost.

::: diagram dg-equi keys=dg.equi
cap: Figure 3 At the same carbon price, the firm with cheaper cuts cuts more and the firm with dearer cuts cuts less. Both marginal abatement costs equal the carbon price. Schematic, not to scale.
aria: Schematic: two firms' marginal abatement cost lines, one flat and one steep. The same horizontal carbon-price line crosses them at different amounts of abatement
a: A: cheap to cut
b: B: dear to cut
p: Same carbon price
qa: A cuts more
qb: B cuts less
ax: Abatement
ay: Cost of one more tonne cut
:::

Line up all the world's abatement options in order of cost per tonne, cheapest first, and draw each option as a step: its width is how much it can cut per year, and its height is what it costs per tonne. This is the **marginal abatement cost curve**. Its shape is the same as the merit order in electricity markets. As chapter 2 of [[how-electricity-is-priced#ch2]] explains, generators are ranked by marginal cost, and the last unit called sets the price. Here, the carbon price determines how far up the steps we go.

::: lab ch3-model
model.title: One abatement cost curve: what the carbon price buys
model.how: Drag the carbon price and watch which steps get used (lit up). The readouts compare two routes' annual costs: starting from the cheapest option, and spreading the same cut equally across every option. Then drag "doublings of cumulative deployment": technologies with learning effects get cheaper, and the order of the steps shifts.
ctl.p: Carbon price
ctl.n: Doublings of cumulative deployment
cv.aria: Marginal abatement cost curve: eight steps ordered from lowest to highest cost per tonne, with width equal to annual abatement, and a horizontal line for the carbon price
cv.x: Annual abatement (Gt CO₂ a year)
cv.y: US$/t
cv.p: Carbon price
read.a: Abatement used
read.cheap: Annual cost, cheapest first
read.unif: Annual cost, equal split
read.ratio: Equal split costs more than the cheapest-first route
read.last: Last step used
say.some: Carbon price {p}: {a} of abatement is used. Cheapest first, it costs {c} a year; spreading the same amount equally across every option would cost {u}.
say.free: Carbon price {p}: only options with negative cost are used. They save money, yet nobody has done them. The text of chapter 3 discusses this.
say.all: Carbon price {p}: all eight options are used, the two routes make no difference, and the total cost is {c}.
m.eff: Energy efficiency (buildings, motors)
m.meth: Oil and gas methane leak control
m.solar: Wind and solar replacing coal power
m.forest: Reducing deforestation
m.ev: Electric vehicles
m.ind: Industrial electrification and hydrogen
m.ccs: Carbon capture and storage
m.dac: Direct air capture
:::

The eight steps on this curve are illustrative numbers devised for this essay, not any agency's data. At the default carbon price of US${=ch3.p}, the curve uses {=ch3.a} Gt of abatement a year, costing US${=ch3.cost} billion a year on the cheapest-first route. If each of the eight options were asked to cut the same proportion to reach the same {=ch3.a} Gt, the cost would be US${=ch3.unif} billion, {=ch3.ratio} times as much. The gap comes from the expensive steps on the right: an equal split forces every option to take its share, however dear it is.

The shape of the curve is not fixed. For things mass-produced in factories, such as [[how-a-solar-cell-works#ch7|solar panels]] and batteries, each doubling of cumulative output cuts the cost by a fixed share. This is [[why-some-countries-got-rich#ch7|Wright's law]], the learning curve. The model makes wind and solar 20% cheaper with each doubling of deployment (only the clean part of the cost falls, not the fuel bill it displaces). After two doublings its cost per tonne falls from US${=ch3.solar0} to US${=ch3.solar2}, and it moves forward in the order of steps. So at the same US${=ch3.p} carbon price, the abatement you can get rises to {=ch3.a2} Gt. The extra actually comes from electric vehicles: wind and solar were already below the carbon price, while EVs, which also learn, drop below it only once deployment doubles. The carbon price therefore works in two ways: it buys cuts today, and by expanding deployment it lowers tomorrow's costs. What clean power is worth on a grid, however, depends not only on its own generation cost but also on when it generates. That is a question of levelised cost and capture prices, covered in [[how-electricity-is-priced#ch10|chapter 10]] of the electricity essay.

The leftmost step has negative cost: energy efficiency saves US${=ch3.eff} per tonne. If it truly saves money, why has nobody done it? This is a long-running debate. One side argues there is an efficiency gap: lack of information, misaligned incentives between landlords and tenants, and difficulty borrowing stop money-saving steps from happening, so standards and subsidies are needed alongside a carbon price. The other side argues that the apparent negative cost leaves out hidden costs (the hassle of changing equipment, risk, comfort), so the true cost is not negative. The model follows the bookkeeping figures and does not adjudicate between them.

Real abatement options interact: as wind and solar grow on the grid, the effect of electric vehicles grows too, and industrial hydrogen needs cheap clean power first. The model treats each option as a separate block, with its cost fixed within each step, and ignores how many years each one takes to roll out. {.take}

## The social cost of carbon, and why the discount rate decides it {#ch4}

::: strings
toc: The social cost of carbon and the discount rate
:::

The social cost of one tonne of CO₂ is the sum, discounted to today, of the losses it causes in every year for centuries to come. The physics is uncertain enough; the economics is more so. A three-point difference in the discount rate changes the answer by more than tenfold. {.law}

In chapter 1's model, "damage per tonne" was a number you could drag to any value. To calculate it for real, you have to follow one tonne of CO₂ through a long chain. Once in the atmosphere, part is absorbed by the oceans and plants within a few years, and part lingers for centuries or millennia (this site's [[carbon-cycle#step2|carbon cycle]] lesson). The fraction that stays aloft makes it harder for heat radiated from the ground to escape, upsetting the [[why-the-planet-warms#ch1|balance between incoming sunlight and outgoing infrared]]. CO₂'s effect grows with the logarithm of its concentration and does not saturate (see [[why-the-planet-warms#ch4]]). The trapped heat must first fill the oceans before temperatures catch up ([[why-the-planet-warms#ch7|chapter 7]]), and the eventual warming is amplified by [[why-the-planet-warms#ch5|feedbacks]]. These are the earth-science parts.

::: diagram dg-chain keys=dg.chain
cap: Figure 4 From one extra tonne to a dollar figure: the first three steps are earth science, the last two are economics. Each step has its own uncertainty, and the models in chapters 4 and 5 link the chain together.
aria: Schematic: five boxes in a column, one tonne emitted, extra concentration in the atmosphere, extra radiative forcing, warming, annual losses. Then discounting turns them into one dollar figure today
s1: One extra tonne of CO₂
s2: More CO₂ stays aloft
s3: Radiative forcing
s4: Warming
s5: Annual losses
s6: Discounted to today
n1: Carbon cycle
n2: Logarithmic forcing
n3: Sensitivity and ocean lag
n4: Damage function
n5: Discount rate
g1: Earth science
g2: Economics
:::

Next comes the economics. Each year, the extra warming reduces world output a little. The model uses the most common quadratic damage function: at warming of T degrees, output losses equal a·T², with a set so that the loss is 3% at 3 °C by default. Finally, each future year's losses are discounted to today at the discount rate and added up, and this sum is the **social cost of carbon**. The model links all five steps, using the climate constants from the IPCC's Sixth Assessment Report, the same as in the warming essay above.

::: lab ch4-model
model.title: Computing the social cost of one tonne of carbon
model.how: Three sliders control three points on the chain: the discount rate, climate sensitivity, and the share of output lost at 3 °C. The bars are each future year's loss discounted to today, and the total area of the bars is the social cost. Three buttons set the discount rate to three common values.
ctl.r: Discount rate
ctl.S: Climate sensitivity (CO₂ doubling)
ctl.a: Output loss at 3 °C
btn.stern: 1.4%: Stern Review
btn.epa: 2%: US EPA 2023
btn.nord: 4.4%: Nordhaus DICE
cv.aria: Bar chart: years after emission on the horizontal axis, each year's loss discounted to today in US dollars on the vertical. A dashed line marks 2100
cv.x: Years after emission
cv.y: Discounted to today (US$)
cv.y2100: 2100
read.scc: Social cost of this tonne
read.late: From after 2100
read.warm: Warming it causes 50 years on
read.raw: Undiscounted sum
say.low: Discount rate {r}: this tonne is worth {s} today, and {l} of that comes from after 2100. The lower the discount rate, the more distant losses count.
say.high: Discount rate {r}: this tonne is worth only {s} today, and losses after 2100 amount to just {l}. Distant losses are almost wiped out by discounting.
:::

In the default setting (climate sensitivity 3 °C, a loss of 3% of output at 3 °C, discount rate 2%), the social cost of this tonne is US${=ch4.s20}, of which {=ch4.late20} comes from after 2100. Without changing any physics, cutting the discount rate to 1.4% makes it US${=ch4.s14}. Raising it to 4.4% leaves only US${=ch4.s44}, a difference of {=ch4.ratio} times. By comparison, raising sensitivity from 3 °C to 4.5 °C lifts the social cost from US${=ch4.s20} to US${=ch4.sS45}, and doubling the damage coefficient merely doubles it (US${=ch4.sA6}). Uncertainty in the physics changes the answer by up to about twofold; the discount rate changes it by an order of magnitude.

Why is the discount rate so decisive? Because this tonne's damage lasts an extraordinarily long time. In the model, fifty years on it still warms the planet by about {=ch4.warm50} trillionths of a degree Celsius, and it barely falls for centuries. Discounted at 1.4%, US$100 a century from now is worth US${=ch4.pv14} today; at 4.4%, it is worth only US${=ch4.pv44}. Most of the losses fall in the distant future, and the weight given to that future is determined entirely by the discount rate.

::: diagram dg-ramsey keys=dg.ramsey
cap: Figure 5 The Ramsey rule splits the discount rate into two parts: pure time preference ρ, plus a "future people are richer" term η·g. The two sets of numbers come from the Stern Review (2006) and the DICE-2016R parameters. On the right is what US$100 a century from now is worth today at each discount rate (computed by the model).
aria: Schematic: two stacked bars for the Stern and Nordhaus discount rates. The lower segment is pure time preference and the upper segment the growth term. Beside them is the present value of US$100 a century from now
t1: Stern
t2: Nordhaus
rho: ρ pure time preference
eg: η·g richer future
r1: 0.1% + 1.3% = 1.4%
r2: 1.5% + 2.9% = 4.4%
v1: PV US${=ch4.pv14}
v2: PV US${=ch4.pv44}
h: US$100 a century from now
:::

Economists split the discount rate with the **Ramsey rule**: r = ρ + η·g. g is the growth rate of consumption per person. η measures how much less an extra dollar matters to someone who is richer, so the term η·g says that future people will be richer than we are, and the same loss hurts them less. ρ is the **pure time preference**: discounting someone's welfare merely because they are born later. The 2006 Stern Review set ρ almost to zero (0.1%, which reflects only the possibility of human extinction), η at 1 and g at about 1.3%, giving 1.4%. Nordhaus, in DICE-2016R, used ρ = 1.5% and η = 1.45, and with about 2% growth got about 4.4%.

The two camps argue about two different things. Nordhaus's side says the discount rate should match the return people demand in markets. If the same money invested elsewhere earns 4% a year, using 1.4% to evaluate climate investment would make people give up better investments, leaving future generations poorer. This is the logic of [[where-money-comes-from#ch6|interest as the price of time]], and the same arithmetic as the [[why-one-rate-moves-everything#ch1|discounting]] chapter of this site. Stern's side says ρ is an ethical choice, not something markets reveal. If you stand behind a [[veil-of-ignorance|veil of ignorance]], not knowing which generation you will be born into, there is no reason to discount someone merely for being born later. Both sides accept that the closer the growth rate g gets to the discount rate r, the less distant losses are discounted. Losses grow along with world output, so what really sets the discounting pressure is r − g, the same gap that tells whether government debt can be rolled over ([[why-one-rate-moves-everything#ch11|r − g]]). The US Environmental Protection Agency's 2023 estimate took another approach: a 2% rate for the near term, declining over time, on the grounds that uncertainty about future interest rates lowers the effective discount rate in the distant future.

This model's damage function has a single quadratic term. The baseline warming path is fixed (starting from 1.3 °C today and approaching 1.3 + 1.7 × sensitivity ÷ 3 degrees), economic growth is constant at 1.5%, and only 300 years are computed. The full models (DICE, and the GIVE model used by the US EPA) compute losses by sector and region, and some link growth and the discount rate endogenously. Their figures differ from this toy. For comparison: starting from the same 2%, the US EPA's 2023 estimate is about US$190 (with a different damage function and warming path, and a rate that declines over time), while this toy gives only US${=ch4.s20}. The toy reproduces the order-of-magnitude spread that the discount rate creates, not the published levels; it shows only the relative weight of each dial. {.take}

## How to price the small-probability catastrophe {#ch5}

::: strings
toc: Pricing the small-probability catastrophe
:::

Uncertainty about climate sensitivity drags a long tail toward high temperatures. The steeper the loss curve at high warming, the more the expected loss is determined by that tail, and it can even hinge on where the tail is cut off, an assumption nobody sees. {.law}

Chapter 4's model treated climate sensitivity as a known number. It is not. The eventual warming from doubling CO₂ is amplified by feedbacks: without feedbacks it is about 1.2 °C, and a feedback factor f magnifies this to 1.2 ÷ (1 − f). The point is that even a small uncertainty in f spreads the result asymmetrically toward high values. f from 0.6 to 0.7 takes sensitivity from 3 to 4 degrees; from 0.7 to 0.8, it jumps to 6 degrees. [[why-the-planet-warms#ch6|Chapter 6]] of the warming essay uses this logic to explain why the sensitivity range is so wide, and why it is skewed toward the high side.

::: diagram dg-tail keys=dg.tail
cap: Figure 6 The uncertainty in the feedback factor is symmetric (top). After the step 1.2 ÷ (1 − f), the distribution of climate sensitivity has a long right tail (bottom). Schematic, not to scale.
aria: Schematic: a symmetric bell curve at top represents the feedback factor. An arrow passes it through 1.2 divided by 1 minus f. Below, the result is a curve peaking on the left, with a long tail stretching to the right, representing climate sensitivity
l: Feedback factor f: symmetric
r: Sensitivity: right tail
op: 1.2 ÷ (1 − f)
pk: Most likely value
tl: Long tail
:::

A long tail on its own is not frightening. What is frightening is that it meets a steeper and steeper loss curve. The rule for an expected value is simple: multiply each possible outcome by its probability and add them up (this site's [[expected-value#step1|expected value]] lesson). But when high-temperature losses are large enough to wipe out a large share of output, the tiny probability at each point along the tail, multiplied by a huge loss, dominates the sum. This is the same problem as [[random-walks#ch5|fat tails]] in finance: when a distribution's tails are fatter than a bell curve's, the mean and variance are driven by a handful of extreme cases.

::: lab ch5-model
model.title: How the tail of sensitivity determines expected losses
model.how: Drag the "width of uncertainty" to see how the tail of the distribution lengthens. Drag "where the tail is cut off" to see how much that unseen assumption can change the reading. Buttons switch between two loss functions: a gentle quadratic, and the steep high-temperature form proposed by Weitzman.
ctl.w: Width of uncertainty (1 = the feedback range in AR6)
ctl.cap: Where the tail is cut off (sensitivity cap)
btn.quad: Quadratic loss
btn.steep: Steep rise at high temperature (Weitzman)
cv.aria: Curve chart: climate sensitivity on the horizontal axis, probability density on the left vertical axis, loss as a share of output on the right. The distribution curve, the loss curve, and a vertical line at the cap
cv.x: Climate sensitivity (°C)
cv.pdf: Probability
cv.dmg: Loss
cv.cap: Cap
read.med: Median
read.p45: Probability above 4.5 °C
read.ed: Expected loss (share of output)
read.dmed: Loss at the median
read.tail: Share of expected loss from above 4.5 °C
read.ce: Certain loss a risk-averse person would pay
say.mild: Expected loss {e} is close to the {m} at the median: the tail does not dominate.
say.tail: Expected loss {e} is {x} the {m} at the median, and {t} of it comes from the tail above 4.5 °C.
say.dismal: A risk-averse person would pay a certain loss of {c} to avoid this gamble, and as the cap is raised the number keeps climbing. The conclusion is driven by an unseen assumption.
:::

The default setting uses the feedback range from the Sixth Assessment Report. The median sensitivity that results is {=ch5.med} °C, the probability of sensitivity above 4.5 °C is {=ch5.p45}, and above 6 °C it is {=ch5.p6}. With a gentle quadratic loss and a cap of 10 °C, the expected loss is {=ch5.edQ} of output, against {=ch5.dmQ} at the median: close. Switch to Weitzman's steep loss function and the expected loss jumps to {=ch5.edS}, more than three times the loss at the median ({=ch5.dmS}), and {=ch5.tailS} of it comes from the tail above 4.5 °C.

Now add a risk-averse person. As worked out in [[when-buyers-cant-see-quality#ch1]], someone who dislikes risk will pay more in certain money than the average loss to get rid of a gamble with ups and downs; the excess is the risk premium. Here, with a coefficient of relative risk aversion of 2, facing the climate gamble with its steep losses, they would pay {=ch5.ce10} of output to avoid it. Raising the cap from 10 °C to 20 °C makes that figure {=ch5.ce20}. Raise the cap further and it approaches 100%.

This is the core of Weitzman's "dismal theorem" of 2009: when the probability of catastrophe falls too slowly and losses have no upper bound, the expected-utility calculation can be determined by an arbitrary cut-off, and standard cost-benefit analysis loses its meaning. He therefore argued that climate policy is more like buying insurance against catastrophe than fine-tuning a carbon price. Nordhaus (2011) replied that the conclusion depends on a very special combination of assumptions: the utility function, the probability distribution and the damage function must all take extreme shapes. Under most reasonable specifications, the tail raises the carbon price, but does not make it infinite. The core of the disagreement is how little we know about the world above 6 °C. Anyone would find it hard to write down credible probabilities and losses for that region.

Note also that the distribution here uses only the range of the feedback factor, which is wider than the IPCC's final judgement. The report combined historical observations, palaeoclimate evidence and process understanding, and put the "very likely" range of sensitivity at 2 to 5 °C, with a best estimate of 3 °C. This model gives {=ch5.p6} probability above 6 °C, a fatter tail than the report's judgement. Narrow the width to 0.5 and you can see how close the expected loss and the median loss come once the tail thins. The model computes only the equilibrium after a doubling of CO₂, not the time needed to reach it, and it has no tipping-point mechanisms. For how to weigh “but what if it’s true?”, see [[is-pascals-wager-a-good-bet#ch9|Pascal’s Wager Explained, chapter 9]]. {.take}

## When only some countries price: leakage and border adjustment {#ch6}

::: strings
toc: Leakage and border adjustment
:::

When only some countries price carbon, some production moves to places without a price, and emissions there rise. A border adjustment charges carbon on imports and can plug the leak, at the cost of turning climate policy into trade policy. {.law}

Climate is a global public good: the benefits of cutting emissions are shared by all countries, while the costs fall on the country that cuts. Each country acting alone finds it cheapest to let others cut. This is the [[prisoners-dilemma#step3|prisoner's dilemma]], and [[game-theory#step0|game theory]] predicts that everyone ends up at the bad outcome where none cuts. This is why international climate agreements are hard. In reality, carbon prices therefore usually appear as "some countries first", and the question becomes: do the pricing countries lose out, and do global emissions actually fall?

::: diagram dg-leak keys=dg.leak
cap: Figure 7 Carbon leakage: after the home country prices carbon, home factories cut output, and part of production moves to an unpriced foreign country, where emissions rise. A border adjustment charges the carbon price on imports. Schematic, not to scale.
aria: Schematic: the priced home country on the left, the unpriced foreign country on the right, with the border between them. Steel flows from abroad into the home country, and an import carbon charge is levied at the border. Home emissions fall while foreign emissions rise, and that rise is called leakage
h: Home: carbon priced
f: Foreign: unpriced
b: Border
im: Imports
adj: Border adjustment: import carbon charge
dh: Home emissions ↓
df: Foreign ↑ = leakage
:::

The model has one homogeneous product (think steel) and two regions trading freely. Each tonne of home steel emits {=ch6.eH} tonnes of CO₂; a tonne made abroad emits {=ch6.eF} tonnes, because foreign electricity and processes are more coal-intensive. Without pricing, the home country uses 80 million tonnes of steel a year, producing 50 million and importing 30 million. Now the home country starts charging its own factories for carbon.

::: lab ch6-model
model.title: Carbon priced in one country: where did the emissions go
model.how: Drag the home carbon price and how flexibly foreign output can expand, and see how emissions change at home, abroad and globally. Switch on the border adjustment to have imported steel pay carbon at the foreign emissions intensity, then see the leakage rate and the home steel price.
ctl.tau: Home carbon price
ctl.bF: Flexibility of foreign expansion
ctl.eF: Foreign emissions per tonne of steel
ctl.cbam: Border adjustment
cv.aria: Bar chart: changes in emissions at home, abroad and globally, and steel prices at home and abroad
cv.home: Home emissions
cv.for: Foreign emissions
cv.world: Global
cv.y: Change in emissions (million tonnes)
read.dh: Change in home emissions
read.df: Change in foreign emissions
read.dw: Change in global emissions
read.rate: Leakage rate
read.ph: Home steel price
read.m: Home imports
say.leak: For every tonne cut at home, foreign emissions rise by {r} tonnes, and global emissions fall by a net {w}.
say.neg: With a border adjustment, foreign emissions fall too ({f}). Home buyers must pay for the carbon embedded in imported steel, so they buy less foreign steel, and the change in home emissions is {h}. Global emissions fall by a net {w}, and the home steel price rises to {p}.
say.none: With a zero carbon price, nothing changes.
:::

At the default carbon price of US${=ch6.tau}, home emissions fall by {=ch6.dh} million tonnes, foreign emissions rise by {=ch6.df} million tonnes, the leakage rate is {=ch6.rate}, and global emissions fall by only {=ch6.dw} million tonnes. In this model the leakage rate has a simple formula: the ratio of foreign to home emissions intensity, multiplied by the share that the foreign supply slope makes up of the foreign supply slope plus the two regions' demand slopes combined. The easier it is for foreign output to expand, or the dirtier foreign production is, the more leakage there is. Drag foreign flexibility up to 0.3 and the leakage rate rises to {=ch6.rate3}.

Turn on the border adjustment: imported steel pays a carbon charge at the foreign emissions intensity. Home emissions fall by only {=ch6.dhC} million tonnes, because home factories are no longer at a price disadvantage. Foreign emissions fall by {=ch6.dfC} million tonnes, and global emissions fall by {=ch6.dwC} million tonnes in total, more than without the adjustment. The cost lands on home buyers: the steel price rises from US$600 to US${=ch6.phC}, against US${=ch6.ph} without the adjustment. Economically, a border adjustment is an import tariff levied on carbon content. Who finally bears it depends on the supply and demand elasticities on both sides, the same question as the tariff incidence in chapter 2 of [[who-pays-a-tariff#ch2]]. How it adds to or subtracts from each side's welfare can be reckoned with the ledger in [[who-pays-a-tariff#ch3|chapter 3]] of that essay.

Another common approach is to give permits free to industries that could easily move abroad, allocated by output. This preserves home output, but it weakens the price signal passed down to downstream buyers, who then have no reason to buy less steel. The EU's approach is a transition between the two: the border adjustment phases in while free allocation is reduced year by year (see chapter 7).

This model has a homogeneous product, zero transport cost and two regions, and the effect of carbon passes entirely through prices. Its leakage rate is therefore higher than most studies find. Real steel products differ, transport costs money, and moving a factory takes many years. The model also ignores the possibility that foreign countries start pricing carbon themselves to avoid the border adjustment, and that is one of the EU's stated reasons for proposing this mechanism. {.take}

## The frontier (December 2026): carbon prices, coverage and effects {#ch7}

::: strings
toc: Frontier: coverage, prices, effects
:::

Roughly three tenths of the world's emissions are now directly priced, at an average price below the social-cost estimates listed below. Ex post evaluations mostly find emission cuts, from a few percentage points to a fifth. And views on how high carbon should be priced still differ by several times. {.law}

Each item below is dated and sourced. They fall into three groups: facts that are established, effects that have been measured or demonstrated, and the estimates and claims of particular parties.

### Established {#h.est .sub3}

- World Bank, *State and Trends of Carbon Pricing 2026* (released 19 May 2026): 87 carbon taxes and emissions trading systems are in operation worldwide, covering just over 29% of global greenhouse gas emissions. In 2025 they raised more than US${=ch7.rev} billion of revenue for governments. The average price was close to US$21 a tonne. {#e1}
- The EU Emissions Trading System covers about 40% of EU emissions. On 4 April 2025 the European Commission reported that, by the end of 2024, emissions from the sectors under the system were about 50% below 2005 levels. European Environment Agency data: the average allowance price was about €83.6 per tonne in 2023 and about €64.8 in 2024. {#e2}
- The EU's second trading system (ETS2), covering road transport and building heating, was originally due to start in 2027. An agreement reached in December 2025, together with the 2040 emissions target, delayed it to 1 January 2028. {#e3}
- The EU Carbon Border Adjustment Mechanism (CBAM) was a reporting-only transition from October 2023 to the end of 2025, and entered its definitive phase on 1 January 2026, covering cement, iron and steel, aluminium, fertilisers, electricity and hydrogen. Importers can buy and surrender certificates only from February 2027, for their 2026 imports. The simplification regulation adopted in October 2025, (EU) 2025/2083, exempts importers bringing in less than 50 tonnes a year. Free allocation for the affected sectors is phased out between 2026 and 2034. {#e4}
- China's national emissions trading scheme launched in July 2021, initially covering about 2,200 coal- and gas-fired power companies and roughly {=ch7.cn0} billion tonnes of CO₂. Allowances were all given away free, allocated by a benchmark per unit of power generated, so it is an intensity control rather than an absolute cap. In March 2025 the Ministry of Ecology and Environment announced the addition of steel, cement and electrolytic aluminium: about 1,500 more firms and roughly {=ch7.cn1} billion tonnes a year, raising coverage from about 40% to more than 60% of national CO₂ emissions. The price set a closing record of CNY 105.66 per tonne on 13 November 2024 and fell to CNY 67.51 on 3 June 2025. The International Carbon Action Partnership gives an average 2025 price of about CNY 70.78. {#e5}
- Canada's federal fuel charge on consumers was reduced to zero from 1 April 2025 (Department of Finance Canada notice). The pricing system for large emitters remains in place. {#e6}

### Measured effects {#h.demo .sub3}

- Döbbeling-Hildebrandt and colleagues, a meta-analysis published in *Nature Communications* in 2024, pooled 80 ex post evaluations of 21 carbon pricing schemes. They found emission reductions in at least 17 of the schemes, of between 5% and 21%, or 4% to 15% after correcting for publication bias. {#d1}
- Bayer and Aklin (PNAS, 2020) estimate that EU emissions trading cut EU CO₂ emissions over 2008–2016 by about 3.8% (relative to total emissions in that period) compared with no trading, a cumulative total of more than {=ch7.ets} billion tonnes, even though carbon prices in those years were mostly low. {#d2}
- Murray and Rivers (Energy Policy, 2015), summarising studies of British Columbia's 2008 carbon tax, estimate emission cuts of 5% to 15%. Andersson (AEJ: Economic Policy, 2019) uses a [[how-we-know-what-causes-what#ch7|synthetic control method]] to estimate that Sweden's carbon tax, together with its fuel VAT, cut transport emissions by nearly 11%, with the carbon tax alone playing a smaller part. {#d3}
- Ex post evidence of leakage is thinner than model predictions. Naegele and Zaklan (JEEM, 2019) find no evidence of leakage from EU carbon trading in manufacturing trade data. Dechezleprêtre, Nachtigall and Venmans (JEEM, 2022) find that EU carbon trading cut emissions by about 10% at regulated firms over 2005–2012, with no significant fall in profits or employment. But these studies cover periods of low carbon prices and generous free allocation, so they speak to "so far". {#d4}

### Estimates and claims of particular parties {#h.claim .sub3}

- Social cost of carbon: the US Environmental Protection Agency's November 2023 report estimated the social cost of one tonne of CO₂ emitted in 2020 at about US$190 (2020 dollars, with a 2% near-term discount rate). Rennert and colleagues (*Nature*, 2022) estimate US$185, with a range of US$44 to US$413. The US Interagency Working Group's interim value in 2021 was US$51 (3% discount rate). Barrage and Nordhaus (PNAS, 2024) get US$66 (2019 dollars) using DICE-2023. The four estimates use different damage functions, climate modules and discount rates. The chapter 4 toy model shows that the discount rate alone can produce a gap of this size. {#c1}
- On 20 January 2025, US Executive Order 14154 dissolved the Interagency Working Group and withdrew its estimates. A July 2025 report by the US Department of Energy's climate working group argued that warming is less damaging economically than commonly believed and that social-cost estimates are highly sensitive to their assumptions. As of January 2026, the Harvard Environmental and Energy Law Program's tracker still listed this indicator as "slated for rollback", with no formal replacement value. {#c2}
- Border carbon adjustment: the EU argues that it prevents leakage, protects producers who already pay a carbon price within the EU, and encourages trading partners to price carbon themselves. The climate ministers of Brazil, South Africa, India and China (the "BASIC" group) said in a joint statement in Wuhan in July 2024 that such border carbon taxes are "discriminatory". The BRICS environment ministers, in a joint statement in New Delhi on 18 August 2026, called them "unilateral, punitive, discriminatory and protectionist". Whether they comply with World Trade Organization rules has not been ruled on. {#c3}
- Nordhaus (American Economic Review, 2015) proposed "climate clubs": a group of countries agrees on a common carbon price and levies a uniform small tariff on all imports from non-members. This turns the prisoner's dilemma of chapter 6 into a club worth joining, through trade costs. It is a model exercise; no club has been run to this design. {#c4}

Chapter 4's model is useful here. Faced with any figure for the social cost of carbon, first ask what discount rate it uses. The World Bank report's average price of about US$21 a tonne is below every social-cost estimate listed above. Two readings are argued by different people. By the squared-loss rule of chapter 1, if the damage really were that high, a price so far below it leaves a large loss. Conversely, if the true damage is closer to the lower estimates, or if subsidies, standards and regulation work alongside the explicit carbon price, the gap between the visible carbon price and the damage is smaller than it looks. How large the damage is in itself is the focus of the disagreement.

## Closing: three questions to ask of any carbon price {#ch8}

::: strings
toc: Closing: three questions
:::

{.qs}
- **Is it a price or a quantity?** A carbon tax sets a charge per tonne. An emissions trading scheme sets a total number of tonnes, and its price moves with costs (chapter 2). Then ask whether permits are auctioned or given away, and how much the free share weakens the price signal (chapter 6). {#q1}
- **What discount rate lies behind it?** On the same climate science, changing the discount rate from 4.4% to 1.4% can change the social cost of one tonne of carbon by more than tenfold (chapter 4). Ask also how it treats the tail above 6 °C (chapter 5). {#q2}
- **Who is covered, and who is not?** Pricing only in some countries and some sectors means part of the cut emissions reappear elsewhere. A border adjustment can plug some of the leak, but it moves the bill onto home buyers and exporting countries (chapter 6). {#q3}

In one sentence: a carbon price moves a bill that falls on others and on the future back into today's prices. How to move it, by tax or by quantity, has clear economics. How much to move, that is, how many dollars a tonne, depends on how we weigh future people and small-probability catastrophes, and that is half science, half a judgement of values. {#sum .sum}

::: footer
**Sources.** A. C. Pigou, The Economics of Welfare (Macmillan, 1920). M. L. Weitzman, "Prices vs. Quantities", Review of Economic Studies 41(4), 1974; "On Modeling and Interpreting the Economics of Catastrophic Climate Change", Review of Economics and Statistics 91(1), 2009; "GHG Targets as Insurance Against Catastrophic Climate Damages", Journal of Public Economic Theory 14(2), 2012 (steep loss function). W. D. Nordhaus, DICE-2016R documentation; "The Economics of Tail Events with an Application to Climate Change", Review of Environmental Economics and Policy 5(2), 2011; "Climate Clubs", American Economic Review 105(4), 2015. L. Barrage and W. Nordhaus, PNAS 121, 2024. N. Stern, The Economics of Climate Change: The Stern Review, 2006. K. Rennert et al., Nature 610, 2022. US Environmental Protection Agency, Report on the Social Cost of Greenhouse Gases, November 2023. W. A. Pizer, Journal of Public Economics 85, 2002. F. Joos et al., Atmospheric Chemistry and Physics 13, 2013 (CO₂ impulse response). R. J. Millar et al., Atmospheric Chemistry and Physics 17, 2017 (two-box temperature response, FaIR). G. H. Roe and M. B. Baker, Science 318, 2007. IPCC Sixth Assessment Report, Working Groups I and III. World Bank, State and Trends of Carbon Pricing 2026. European Commission and European Environment Agency announcements on the EU ETS and CBAM; China's Ministry of Ecology and Environment and the International Carbon Action Partnership on the national carbon market. Chapter 7 gives the specific source for each item. {#sources}

**Models.** Chapter 1: linear demand P = 120 − Q and private cost 30 + 0.5Q, each unit of output emitting one tonne; loss = (damage − tax)² ÷ 3. Chapter 2: Weitzman's linear–quadratic model, with abatement costs subject to a normally distributed shock; expected optimal abatement 50, carbon tax 50, price band ±10 for the hybrid instrument; expected loss integrated numerically over the shocks. Chapter 3: an eight-step illustrative curve, cost = clean share × (1 − learning rate)^(number of doublings) − fuel savings. Chapter 4: the Joos et al. (2013) CO₂ impulse response; the AR6 forcing of 3.93 W/m² for a doubling of CO₂ (linearised at today's concentration of 425.6 ppm); a two-box temperature response (4.1 and 239 years); a quadratic damage function; world output of US$110 trillion growing 1.5% a year, discounted annually over 300 years. Chapter 5: the feedback factor drawn from a normal distribution matching AR6's net feedback range; sensitivity = 1.22 ÷ (1 − f), with values above the cap recorded at the cap; coefficient of relative risk aversion 2. Chapter 6: two regions with linear supply and demand, a homogeneous product and zero transport cost; equilibrium found by bisection; the border adjustment does not refund exports. Everything is in models.js, and every number on the page is recomputed from the model by tests/models.cjs. {#models}

**Author.** This essay was written by AI (Claude). It presents each side's models and evidence. It does not stand for any claim about a particular carbon price level or policy instrument, and it is not investment advice. {#ai}
:::
