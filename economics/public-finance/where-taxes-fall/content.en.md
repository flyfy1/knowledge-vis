---
lang: en
title: Where Taxes and Price Caps Really Fall · A Hands-on Essay
desc: A tax written on the seller can end up paid by the buyer; hold a price down and the goods can vanish. Starting from the wedge between supply and demand: how elasticities split a tax, why the loss grows with the square of the rate, the revenue hump and the Laffer curve, marginal against average income-tax rates and the bonus cliff, the VAT credit chain, subsidies, price caps and rent control in the short and long run, land taxes and capitalisation, and who really bears payroll and corporate taxes, with ten hands-on models and the evidence as of 2026.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.yuan: ¥{v}
u.pp: {v} percentage points
u.yr: year {v}
u.x: {v}
:::

# Where Taxes and Price Caps Really Fall {#hero}

::: strings
kicker: Economics · Public Finance · A hands-on essay
:::

The law says who pays a tax, not who bears it; holding a price down does not mean everyone buys more cheaply.<br>Where a tax or a price cap lands depends on which side of the deal is less able to walk away. {.sub}

Why does a tax written on the seller end up paid by the buyer? Why does personal income tax separate a "marginal" rate from an "average" rate, and why can earning one more yuan of year-end bonus leave you with over two thousand less? Who really pays a VAT that is credited all along the chain? Why is it harder to rent a flat once the rent is capped? One picture sits behind all these questions: **a wedge is driven between the supply line and the demand line, and elasticity decides which side it lands on**. Chapters 1–4 finish the arithmetic of the wedge: who bears it, how big the loss is, and how high the rate must go before the tax collected starts to fall. Chapters 5–6 look at real tax systems: the progression and cliffs of personal income tax, and the credit chain of VAT. Chapter 7 turns the wedge round into a subsidy. Chapters 8–9 are price caps, and what the same cap looks like after ten years. Chapter 10 covers taxing what cannot move, and answers who ends up bearing the corporate income tax (the payroll tax is in chapter 2). Chapter 11 is the frontier, and chapter 12 gives four questions to ask when you read tax news. {.lead}

This essay was written by an AI. Each model is a small toy: its numbers come from the code on this page; the market parameters were chosen to make the mechanisms visible, not estimated from any real market; only the personal income tax rate table and the VAT rates come from current law. The last paragraph of each chapter says what the model leaves out. Tax and price caps are politically contested topics: this essay presents models and measured evidence only. **It does not recommend any tax rate, and it does not judge where any country sits on the curve.** {.note}

## The wedge: a tax sits between buyer and seller {#ch1}

::: strings
toc: The wedge
:::

Without a tax, what the buyer pays is what the seller receives. Put a per-unit tax on the deal and it drives a gap between the two prices as wide as the tax; the quantity traded falls back from the crossing point to wherever the wedge just fits. {.law}

This chapter is a three-sentence summary of another essay on this site; the hands-on model is in [[supply-demand#step1|Supply & Demand, step 1: taxes and subsidies]]. First: the tax makes the buyer's price higher than the seller's, and the difference is the tax per unit. Second: when the price moves, buyers buy less and sellers sell less, so the quantity traded falls. Third: the government collects "tax × quantity", the rectangle; and the trades that both sides wanted but the tax prevented take their gains with them, to no one. That triangle is called **deadweight loss** ([[supply-demand#step3|step 3]] shows how surplus and areas are computed).

::: diagram dg-wedge keys=dg.wedge
cap: Figure 1. The wedge: a tax separates the price buyers pay from the price sellers receive. The gold rectangle is tax revenue; the red triangle is the value of trades that no longer happen. Schematic, not to scale.
aria: Diagram: a downward demand line and an upward supply line cross; to the left of the crossing a wedge stands between the two lines; the rectangle beside the wedge is tax revenue, and the small triangle between the wedge and the crossing is deadweight loss
p: Price
q: Quantity
d: Demand
s: Supply
pb: Buyer pays
ps: Seller gets
p0: Base price
rev: Revenue
dwl: Deadweight loss
:::

This lesson stops at "a tax creates a wedge". The three questions it leaves open are the subject of the first four chapters here: how is the wedge split between the two sides (chapter 2)? How fast does the triangle grow as the rate rises (chapter 3)? If the rate keeps climbing, can the rectangle shrink (chapter 4)? Every model below starts from the same point: with no tax the price is ¥100 and 100 units trade, both lines are straight, and elasticities are measured at that point. {.take}

## Who is named on the tax bill does not matter {#ch2}

::: strings
toc: Who is named on the bill
:::

How a tax is shared between buyer and seller depends only on the two elasticities: the buyer's share = supply elasticity ÷ (supply elasticity + demand elasticity). Whichever side is less able to walk away pays more. The law says who is the taxpayer; that changes only which price the tag shows. {.law}

Suppose demand elasticity is 0.5 (a 1% rise in price cuts purchases by 0.5%), supply elasticity is 1.5 (a 1% fall in price cuts sales by 1.5%), and the tax is ¥10 per unit. At the new trading point the buyer pays ¥{=ch2.pb} and the seller keeps ¥{=ch2.ps}. The buyer bears {=ch2.buy}% of the ¥10 and the seller bears {=ch2.sell}%. Quantity falls from 100 to {=ch2.q}, the government collects ¥{=ch2.rev}, and the deadweight loss is ¥{=ch2.dwl}.

Why this split? The tax separates the two prices, but there is only one quantity: what buyers want at their price must equal what sellers want at theirs. On the side with the smaller elasticity, a big price move changes the quantity only a little; to bring the two quantities back into line, the price has to move more on that side. In a formula: the buyer's price rise = tax × supply elasticity ÷ (supply elasticity + demand elasticity). What elasticity is and how it is measured: [[supply-demand#step2|Supply & Demand, step 2: elasticity]]. How to estimate it from trade data is covered in [[who-pays-a-tariff#elasticity|chapter 1 of "Who Pays a Tariff"]].

::: lab ch2-model
model.title: A per-unit tax: how much each side pays
model.how: Drag the two elasticities and the tax (drag below zero for a subsidy). Then switch who the tax is written on: watch whether what the buyer actually pays and what the seller actually keeps change.
ctl.ed: Demand elasticity
ctl.es: Supply elasticity
ctl.t: Tax per unit
ctl.pay: Tax written on
pay.seller: seller
pay.buyer: buyer
cv.aria: Supply and demand chart: the gold line is demand, the teal line is supply; between the two vertical prices is the tax. The gold area is the part the buyer bears, the teal area is the part the seller bears, and the red triangle is the deadweight loss.
cv.p: Price
cv.q: Quantity
cv.d: Demand
cv.s: Supply
cv.pb: Buyer pays
cv.ps: Seller gets
read.tag: Price tag shows
read.pb: Buyer actually pays
read.ps: Seller actually keeps
read.buy: Buyer's share of the tax
read.rev: Government revenue
read.dwl: Deadweight loss
say.tax: The tax is written on the {payer}; the price tag shows {tag}. The buyer actually pays <em>{pb}</em> and the seller keeps {ps}. The buyer bears {buy}; that share depends only on the two elasticities.
say.sub: This is a subsidy: the buyer pays {pb} and the seller receives {ps}. Of the subsidy, the seller keeps <em>{sell}</em>; the government spends {cost}.
say.zero: With no tax, what the buyer pays is what the seller receives: ¥100.
:::

::: diagram dg-legal keys=dg.legal
cap: Figure 2. The same ¥10 tax, written on the seller or on the buyer (default elasticities 0.5 and 1.5). The price tags differ; what the buyer pays, what the seller keeps and what the government collects are identical.
aria: Diagram: in the top half the tax is written on the seller; the buyer pays ¥{=ch2.pb} to the seller, and the seller hands ¥10 to the government. In the bottom half the tax is written on the buyer; the price tag is ¥{=ch2.ps}, and the buyer pays a further ¥10 to the government.
onSeller: Tax written on the seller
onBuyer: Tax written on the buyer
buyer: Buyer
seller: Seller
gov: Government
same: Buyer ¥{=ch2.pb}, seller ¥{=ch2.ps}
:::

Moving the tax from the seller to the buyer changes the price tag from ¥{=ch2.tagS} to ¥{=ch2.tagB}, and the buyer pays a further ¥10 at the till. The buyer still pays ¥{=ch2.pb} in total, and the seller still keeps ¥{=ch2.ps}. This is called **the separation of statutory and economic incidence**, and it is one of the most counter-intuitive yet most robust results in the field. Conversely, raise the demand elasticity to 2 (buyers can switch to other goods easily) and the buyer pays only ¥{=ch2.pbE}, bearing {=ch2.buyE}%.

**A payroll tax is the same model.** Social insurance contributions are often split into an employer half and an employee half, as if each side paid half. But in the labour market the worker is the seller and the employer is the buyer; most workers have to turn up whatever the wage, so labour supply is inelastic. Set labour demand elasticity at 0.5 and labour supply elasticity at 0.1, with ¥10 of tax per ¥100 of wages: the employer's total labour cost rises only to ¥{=ch2.prEmp}, the worker's take-home wage falls to ¥{=ch2.prWk}, and the worker bears {=ch2.prShare}%. Whether the law writes the ¥10 as an employer or an employee contribution, the result is the same. In the real world this conclusion must be discounted; chapter 11 gives a Swedish counter-example.

The model assumes straight lines, competitive markets and a tax that is small relative to the price. When sellers have market power, pass-through can exceed 100% (the monopolist's markup rule is in [[why-a-few-firms-win#ch1|Why Do a Few Companies End Up Owning Whole Markets?, chapter 1]]). A tariff is the same wedge placed at a border; [[who-pays-a-tariff#ch2|chapter 2 of "Who Pays a Tariff"]] covers it, so it is not repeated here. "Who the law names does not matter" also assumes that both sides can see the tax and work it out. If customers look only at the posted price and miss a tax added at the till, then in the short run who is named does make a difference. {.take}

## Loss grows with the square of the rate {#ch3}

::: strings
toc: Loss grows with the square of the rate
:::

The deadweight-loss triangle has a base and a height that both scale with the tax, so its area scales with the tax squared: double the tax and the loss quadruples. It follows that collecting a little from many places beats collecting a lot from one, and that taxing the less elastic side beats taxing the more elastic side. {.law}

Carrying on from the chapter-2 numbers: at ¥10 per unit the loss is ¥{=ch2.dwl}. Raise the tax to ¥20 and the loss is ¥{=ch3.dwl20}, exactly four times as much, while revenue only rises from ¥{=ch2.rev} to ¥{=ch3.rev20}, less than double. Cut the tax to ¥5 and the loss falls to ¥{=ch3.dwl5}. In economics this triangle is often called the **Harberger triangle**. The approximate formula is: loss ≈ ½ × tax² × [supply elasticity × demand elasticity ÷ (supply elasticity + demand elasticity)] × quantity ÷ price. Both elasticities sit inside the bracket: if either side's elasticity is zero, the bracket is zero and there is no loss. How the loss from a tariff enters a country's accounts (who gains, who loses, what simply disappears) is in [[who-pays-a-tariff#ch3|chapter 3 of "Who Pays a Tariff"]].

::: diagram dg-square keys=dg.square
cap: Figure 3. The square law: double the tax and both the base (the quantity lost) and the height (the tax) double, so the area quadruples. Schematic.
aria: Diagram: on the left a small red triangle whose base and height are one unit of tax; on the right a large red triangle whose base and height are two units, split by dashed lines into four triangles the size of the one on the left
tt: Tax = t
x1: Loss × 1
t2: Tax = 2t
x4: Loss × 4
head: Double the tax, quadruple the loss
:::

The square law gives a design principle directly. Suppose the government wants ¥1,000 in total from two goods: good A has demand elasticity 0.3 (a necessity buyers cannot do without), good B has demand elasticity 2 (easily substituted), and both have supply elasticity 1. Taxing both at the same rate per unit, the rate that raises ¥1,000 is ¥{=ch3.uniT} per unit, with a total loss of ¥{=ch3.uniD}. Simply splitting the ¥1,000 evenly (¥500 from each) gives a total loss of ¥{=ch3.halfD}. To minimise the total loss, take {=ch3.best}% of the money from A: A's tax is ¥{=ch3.tA} per unit, B's is ¥{=ch3.tB}, and the total loss falls to ¥{=ch3.bestD}.

::: lab ch3-model
model.title: ¥1,000 of tax: where to collect it for the least loss
model.how: Drag "share collected from good A" and watch how the two taxes and the total loss change. The gold dot is the split with the least loss; the white dot is the split where both goods carry the same tax.
ctl.s: Share collected from good A
cv.aria: Curve: the horizontal axis is the share collected from good A, the vertical axis is total deadweight loss; the curve is lowest at about three-quarters.
cv.x: Share collected from good A
cv.y: Total loss (¥)
cv.best: Lowest
cv.uni: Same tax
read.tA: Good A tax per unit
read.tB: Good B tax per unit
read.d: Total loss
read.best: Lowest possible loss
say.best: This is close to the minimum: A's tax is about {r} times B's, which is the inverse of the ratio of their sensitivities to tax.
say.off: Total loss <em>{d}</em>, {x} above the minimum. Shifting more of the money onto the less elastic good A {dir}.
say.dirMore: would save more
say.dirLess: has overshot, so move back a little
:::

At the best split, A's tax is {=ch3.tRatio} times B's, which equals the ratio of the two goods' sensitivity of quantity to tax, {=ch3.ratio}. This is the **Ramsey rule** (Frank Ramsey, 1927): if you care only about efficiency, each good's tax should be inversely proportional to its elasticity. The derivation is an exercise in finding a minimum with a [[derivative|derivative]]: at the optimum, collecting one more yuan from A and one more from B must add the same loss; otherwise moving money between them would save loss.

The Ramsey rule is a result about efficiency, not a recommendation. It says to tax necessities more, but necessities take up a larger share of poor households' spending, so the rule conflicts directly with fairness; real tax systems often set low rates on food, which is a trade-off between the two. "Who should bear more" is a value judgement; this site's [[veil-of-ignorance|The Veil of Ignorance]] describes one way to think about it, and how tax rates are actually voted on can be approached through the [[concept:median-voter|median voter]] model. Also, this has only two goods and no cross-elasticities; real Ramsey rates must allow for substitution between goods. {.take}

## The revenue hump {#ch4}

::: strings
toc: The revenue hump
:::

Revenue = tax rate × tax base. As the rate rises, the base falls: at first the rate wins and revenue rises; past some point the base wins and revenue falls. This rise-then-fall curve is the Laffer curve. Its existence is not disputed; the dispute is over where the peak lies. {.law}

Start with one good. With the default elasticities, once the tax reaches ¥{=ch4.tMax} per unit, quantity falls to zero and so does revenue. Somewhere in between, revenue peaks: halfway, at ¥{=ch4.tPeak} per unit, revenue is ¥{=ch4.rPeak}. More telling is the loss. It starts at zero and grows with the square, catching up with revenue at ¥{=ch4.tCross} per unit (two-thirds of the way), and beyond that it is larger than revenue.

::: lab ch4-model
model.title: Revenue and loss on one axis
model.how: Drag the tax per unit. The gold line is revenue, the red line is deadweight loss. The readout "cost of one more yuan of revenue" is how many extra yuan of loss each extra yuan of tax brings.
ctl.t: Tax per unit
cv.aria: Curve: the horizontal axis is the tax per unit; the gold line is revenue, rising then falling in a hump; the red line is deadweight loss, curving upward and overtaking revenue at two-thirds.
cv.x: Tax per unit (¥)
cv.y: ¥
cv.r: Revenue
cv.d: Loss
cv.peak: Peak
read.r: Revenue
read.d: Deadweight loss
read.m: Cost of one more yuan of revenue
say.low: Still on the upslope of the hump: a higher tax still raises revenue, and each extra yuan collected costs <em>{m}</em> yuan of extra loss.
say.high: Already past the peak at {peak}: more tax now lowers revenue ({r}), while the loss ({d}) keeps rising.
say.cross: Past the peak, and the loss {d} already exceeds the revenue {r}.
:::

The "cost of one more yuan of revenue" is an important number in public finance, called the **marginal excess burden**. At ¥10 per unit it is ¥{=ch4.m10}; at ¥50 per unit revenue is ¥{=ch4.r50} and loss is ¥{=ch4.d50}, and the marginal excess burden is ¥{=ch4.m50}; at ¥100 it is already ¥{=ch4.m100}. The nearer the peak, the more expensive each extra yuan collected; at the peak it becomes infinite.

The income-tax hump is the same idea, but the base is now declared taxable income. Faced with a higher marginal rate, people may work less, take pay in a different form, defer it, or hide income; these responses are summarised in one number, the **elasticity of taxable income**. The survey by Saez, Slemrod and Giertz (2012) gives a simple formula: the revenue-maximising rate for the top bracket = 1 ÷ (1 + a × elasticity), where a is the thickness of the top of the income distribution (a Pareto parameter). For top US earners, a is about {=ch4.a}.

::: lab ch4-laffer keys=ch4.lf
model.title: The hump of the top-bracket rate
model.how: Drag the elasticity of taxable income, the thickness a of the top of the distribution, and the top-bracket rate. The curve is the revenue from this bracket (peak = 100).
ctl.e: Elasticity of taxable income
ctl.a: Top thickness a
ctl.tau: Top-bracket rate
cv.aria: Curve: the horizontal axis is the top-bracket rate and the vertical axis is revenue from that bracket, rising then falling in a hump; the gold dot is the peak.
cv.x: Top-bracket rate
cv.y: Revenue (peak = 100)
cv.star: Peak
read.star: Revenue-maximising rate
read.r: Revenue from this bracket
read.lost: Mechanical gain offset by behaviour
read.meb: Marginal excess burden
say.below: Rate {tau} is to the left of the peak at {star}: a little more tax still brings in revenue, but {lost} of each extra yuan is cancelled by people's responses.
say.above: Rate {tau} is already to the right of the peak at {star}: more tax here reduces the revenue from this bracket.
:::

The formula makes the conclusion depend entirely on the elasticity. Saez et al. consider the most reliable long-run estimates for the US to lie between {=ch4.eLo} and {=ch4.eHi}. With a = {=ch4.a}: elasticity {=ch4.eLo} gives a peak rate of {=ch4.s12}%, 0.25 gives {=ch4.s25}%, and {=ch4.eHi} gives {=ch4.s40}%; if the elasticity is {=ch4.eEx}, the peak is at {=ch4.s50}%. Their own example: at elasticity {=ch4.eEx} and a tax rate of {=ch4.tauEx}%, each extra yuan of top-bracket tax has {=ch4.lost}% cancelled by behavioural responses, and the marginal excess burden is about {=ch4.meb}%. These numbers match those in their paper.

The elasticity is not a natural constant. It depends on the tax system itself: the more ways there are to avoid tax, the larger the elasticity; close the loopholes and it gets smaller. So this essay does not say which side of the hump any country is on. "Revenue-maximising" is not the same as "best": at the peak the marginal excess burden is infinite. What the hump model says is this: if a policy claims that "cutting tax will increase revenue", it is claiming to sit on the right-hand side of the peak, and it needs evidence on the elasticity to back that up. Whether the money raised is enough to cover spending, and how any gap turns into deficits and debt, is covered in [[can-a-country-go-bankrupt#ch2|chapter 2 of "Can a Country Go Bankrupt?"]]. {.take}

## Marginal and average tax rates, and the cliff {#ch5}

::: strings
toc: Marginal vs average rates, the cliff
:::

A progressive income tax does not charge all your income at the top rate once you cross a threshold; each slice is taxed at its own rate. The marginal rate decides how much you keep from one more yuan earned; the average rate decides the total you pay. What makes someone earn more and take home less is not progression but rules that jump all at once. {.law}

China's comprehensive income (wages, service fees and similar) is taxed annually. First deduct the basic allowance of ¥60,000 a year, then apply a seven-bracket progressive scale: 3%, 10%, 20%, 25%, 30%, 35% and 45%. A person with pre-tax comprehensive income of ¥{=ch5.inc} a year, ignoring social insurance and special additional deductions, has taxable income of ¥{=ch5.ti}, which falls in the 30% bracket. He pays ¥{=ch5.tax} in tax, which is {=ch5.avg}% of his total income ({=ch5.avgTi}% of taxable income). His marginal rate is {=ch5.marg}%: each extra ¥100 earned yields ¥30 in tax. But his average rate is only {=ch5.avg}%, far below {=ch5.marg}%, because the lower slices of his income were already taxed at lower rates.

::: diagram dg-bracket keys=dg.bracket
cap: Figure 4. Progressive rates: the teal steps are the rate on each slice of income (the marginal rate); the gold curve is total tax divided by income (the average rate). The average rate always sits below the marginal rate, and it is a smooth line with no steps. The horizontal axis is taxable income; only the first four brackets are drawn.
aria: Diagram: teal steps rise from 3% to 10%, 20% and 25%; the gold curve rises smoothly from 3% and stays below the steps
marg: Marginal rate (steps)
avg: Average rate (curve)
k144: ¥144,000
k300: ¥300,000
x: Taxable income (¥)
:::

Tax tables often state the tax through a "quick-deduction" number: taxable income × bracket rate − quick-deduction number. It is a shortcut that precomputes the overpayment on the lower slices, and it gives exactly the same result as adding up slice by slice (the page's tests check each bracket). Progressive taxation itself does not cause "earn more, take home less": the average rate is the running average of the marginal rate. In the language of [[integral|integrals]], the tax is the area under the marginal-rate curve.

**Cliffs come from a different rule: whole-amount jumps.** People respond at the margin ([[scarcity-moves#c5|Scarcity Moves, chapter 5: Incentives]]), and a cliff is an extreme case at the margin. A year-end bonus can be taxed on its own as a one-off annual bonus: divide the bonus by 12, look up the rate in the monthly table, then apply that rate to the whole bonus and subtract a quick-deduction number (Ministry of Finance and State Taxation Administration Announcement 2023 No. 30, in force until 31 December 2027). The problem is "apply that rate to the whole bonus". A bonus of ¥36,000 divided by 12 is ¥3,000, the rate is 3%, and the tax is ¥{=ch5.b0}. Add ¥1 and make it ¥36,001: divided by 12 it just passes ¥3,000, so the whole bonus jumps into the 10% bracket and the tax is ¥{=ch5.b1}. For one extra yuan of bonus you pay ¥{=ch5.j1} more in tax. You must raise the bonus to ¥{=ch5.e1} before take-home pay gets back to the level at ¥36,000. The cliff at a bonus of ¥144,000 is steeper: one extra yuan costs ¥{=ch5.j2} more in tax, and you need ¥{=ch5.e2} to break even.

::: lab ch5-model
model.title: One year's income, a year-end bonus and a benefit that gets cut off
model.how: Drag annual income and watch the marginal rate (steps) and the average rate (curve). Tick "benefit cut off above ¥95,000" to see the implied marginal rate by that line. Below, drag the year-end bonus to find the cliffs.
ctl.inc: Annual comprehensive income
ctl.ben: Benefit of ¥6,000 cut off above ¥95,000 (hypothetical)
ctl.bonus: One-off year-end bonus
cv.aria: Curve: the horizontal axis is annual income, the teal steps are the marginal rate, the gold curve is the average rate, and the white dot is the current income
cv.x: Annual income (× ¥10,000)
cv.y: Tax rate
cv.marg: Marginal
cv.avg: Average
read.tax: Annual personal income tax
read.avg: Average rate
read.marg: Marginal rate
read.imp: Implied rate on the next ¥1,000 earned
read.btax: Tax on the bonus
read.btake: Bonus take-home
say.ok: Earn ¥1,000 more and you keep {keep}; the implied rate {imp} is simply this bracket's marginal rate.
say.cliff: At the line where the benefit is cut off, earning ¥1,000 more loses the ¥6,000 benefit, and the implied rate is <em>{imp}</em>.
say2.ok: A bonus of ¥{b}, taxed at {r}.
say2.dead: A bonus of ¥{b} falls in the "dead zone": take-home is {take}, which is <em>{loss}</em> less than a bonus sitting exactly on the threshold.
:::

The benefit cut-off is another kind of cliff, common in low-income policy. Suppose a household may claim a ¥6,000 benefit if annual income is ¥95,000 or less, and nothing above that. At ¥95,000, earning another ¥1,000 loses the whole benefit; add the tax due on that ¥1,000 and the implied marginal rate is {=ch5.cliff}%. Real benefits are mostly phased out gradually rather than cut off at one point, precisely to turn the cliff into a slope. The cost of a slope is that everyone on it faces an extra implied tax rate.

The personal-income-tax figures in this chapter use only the ¥60,000 basic allowance and leave out social insurance, special additional deductions and other income, so the tax shown is not anyone's real tax bill. The benefit is hypothetical. Whether people change their behaviour at a cliff can be measured: if many people bunch just below or at the cliff, someone is adjusting their income. These "bunching" estimates are one way to measure the elasticity of taxable income. For how far taxes and benefits together narrow income gaps, see [[why-the-rich-get-richer#ch9|Wealth Inequality and the Gini Coefficient, chapter 9]]. {.take}

## VAT: the same wedge in different places {#ch6}

::: strings
toc: VAT and the credit chain
:::

VAT is charged at every stage, but each stage pays only on the value it adds: the tax collected on sale minus the tax paid on purchase. If the chain stays unbroken, the total tax equals the final price × the rate, just as if it had been charged once at retail. Break the chain and tax stacks on tax. {.law}

Take the shortest chain. A farm sells wheat for ¥30; a mill grinds it into flour and adds ¥30 of value; a bakery bakes bread and adds ¥40; the final price before tax is ¥100. The rate is 13%. The farm collects ¥{=ch6.s1} on its sale and hands it all to the government. The mill collects ¥{=ch6.t2} on its flour sale, credits the ¥{=ch6.s1} it paid on wheat, and pays ¥{=ch6.s2}. The bakery collects ¥{=ch6.vat} on bread, credits ¥{=ch6.t2}, and pays ¥{=ch6.s3}. The three pay ¥{=ch6.vat} between them, and the consumer pays ¥{=ch6.final}. Each firm pays exactly "its own added value × 13%". This chain is the production-side table of GDP: adding up value added at each stage gives the value of the final product ([[how-an-economy-is-measured#ch1|How an Economy Is Measured, chapter 1]]).

::: diagram dg-vat keys=dg.vat
cap: Figure 5. The VAT credit chain: each firm charges tax on its price and deducts the tax it paid when buying; it pays the difference. The three together pay ¥{=ch6.vat}, which is 13% of the ¥100 final price.
aria: Diagram: three boxes from top to bottom are farm, mill and bakery, each marked with its price and output tax; an arrow from each points to the government, paying ¥{=ch6.s1}, ¥{=ch6.s2} and ¥{=ch6.s3}
farm: Farm
mill: Mill
bake: Bakery
sales: Price + output VAT
pays: Paid to government
sum: Total ¥{=ch6.vat} = 100 × 13%
:::

Why not simply charge a 13% sales tax at retail? The revenue is the same, but then only the last stage pays, and the incentive to cheat sits at a single point: a retailer who under-reports a sale drops the tax on it entirely. VAT spreads the tax across every stage. To claim a deduction, a buyer must obtain an invoice from its supplier, so suppliers and buyers check each other. That is the main reason more than a hundred countries use VAT; it is not because it lowers anyone's tax.

::: lab ch6-model
model.title: Three firms, five ways of taxing
model.how: Pick a method and see what each stage pays and what the consumer finally pays. All figures assume a pre-tax price of ¥100 and a 13% rate.
mode.label: Method
mode.vat: VAT
mode.retail: Retail sales tax
mode.turnover: Turnover tax, full price
mode.exMid: Mill exempt
mode.exLast: Bakery exempt
cv.aria: Bar chart: the tax each stage pays to the government, and the final price paid by the consumer
cv.stage: Tax paid at each stage
cv.farm: Farm
cv.mill: Mill
cv.bake: Bakery
read.tot: Government collects in total
read.final: Consumer pays
read.eff: Equal to this share of final value
say.vat: Each firm taxes only its own added value; together they come to exactly 100 × 13%.
say.retail: Only the bakery pays tax, and the total is again {tot}; but every incentive to evade sits at the last stage.
say.turnover: Every stage is taxed at 13% on the full price, so the previous stage's tax becomes a cost that is taxed again. Total <em>{tot}</em>, and the longer the chain, the more it stacks.
say.exMid: The mill is exempt but cannot credit the ¥{s1} it paid on wheat; that tax becomes its cost and enters the flour price, and the bakery taxes it again at 13%. Total <em>{tot}</em>, more than without the exemption.
say.exLast: Exempting the last stage: the ¥{t2} already paid stays in the price, and the final ¥40 of value is untaxed. Total {tot}.
:::

Changing to a turnover tax, which taxes every stage on the full price, makes the tax snowball: the total is ¥{=ch6.turn}. Before China's 2016 nationwide reform that moved services from business tax into VAT, service firms paid exactly this kind of tax, a turnover tax on the full price. The snowball also distorts how firms are organised. If the mill and the bakery merged into one firm, one transaction would disappear and the turnover tax would fall to ¥{=ch6.merge}; firms then have a reason to merge for tax reasons, not for efficiency.

**Exemption does not necessarily cut tax.** Exempting the middle stage, the mill, means it charges no tax on its flour; but the ¥{=ch6.s1} it paid on wheat cannot be credited, so it becomes a cost and the flour price carries that ¥{=ch6.s1}; the bakery then charges 13% on a price that already includes that tax. The total is ¥{=ch6.exMid}, and the consumer pays ¥{=ch6.exMidP}, more than without the exemption. Conversely, exempting the last stage, the bakery, gives a total of ¥{=ch6.exLast} and a consumer price of ¥{=ch6.exLastP}. This is why an exemption in the middle of a chain does harm and only an exemption at the end is a real tax cut. It is also why many small firms that are exempt from VAT choose to pay it anyway: their customers want invoices to claim credit.

The model assumes the whole tax is passed into prices (the extreme case of zero buyer elasticity from chapter 2). Real pass-through depends on elasticities; chapter 11 has a measurement of Germany's 2020 VAT cut. The model also leaves out the simplified small-taxpayer calculation, imports and export refunds. Exports are zero-rated so that VAT falls only on domestic consumption. {.take}

## A subsidy is a wedge in reverse {#ch7}

::: strings
toc: A subsidy is a wedge in reverse
:::

A subsidy is a negative tax: the seller receives more than the buyer pays. It is shared by elasticity as well. Whichever side is less elastic takes the bigger share. And it has a deadweight loss, because it pushes quantity past the point the two sides would have chosen on their own. {.law}

Turn the tax in the chapter-2 model to −¥10: that is a subsidy of ¥10 per unit. Set demand elasticity at 0.8 and supply elasticity at 0.2 (for example, in the short run no more houses can be built and no more land can be planted). After the subsidy, the buyer pays ¥{=ch7.pb}, only ¥{=ch7.cut} cheaper; the seller receives ¥{=ch7.ps}, so {=ch7.sell}% of the subsidy lands in the seller's pocket. The government spends ¥{=ch7.cost}, and buyers and sellers together gain ¥{=ch7.dwl} less than that. That shortfall is the deadweight loss of the subsidy.

::: lab ch7-model
model.title: A ¥10 subsidy per unit: who gets it
model.how: Drag the two elasticities. The subsidy is fixed at ¥10 per unit.
ctl.ed: Demand elasticity
ctl.es: Supply elasticity
read.pb: Buyer pays
read.ps: Seller receives
read.sell: Seller's share
read.cost: Government spends
read.dwl: Deadweight loss
say.sell: Supply is less elastic than demand, so <em>{sell}</em> of the subsidy goes to sellers.
say.buy: Demand is less elastic than supply, so buyers take <em>{buy}</em> of the subsidy.
:::

This explains many puzzling things. When supply cannot keep up, subsidies to buyers of homes or cars may end up mostly as higher prices. Whether the money goes to buyers or to sellers does not change the outcome; it is the same point as "who is named on the bill does not matter" in chapter 2. But a subsidy can also come with no loss, when the benefit spills onto others (vaccines, research): the market was producing too little to begin with, and the subsidy pushes quantity back to the level that is best for society. For the other side of the coin, taxing harms, see [[externalities#step3|Externalities, step 3]].

The model's subsidy is paid per unit, both lines are straight, and it ignores the cost of raising the money. Each yuan the government spends must be raised elsewhere, and in the language of chapter 4 that carries its own marginal excess burden. Real subsidies have eligibility conditions and caps, and their pass-through has to be measured. {.take}

## Price caps: shortages, queues, quality {#ch8}

::: strings
toc: Price caps: shortages, queues, quality
:::

Hold a price below the market-clearing level and buyers want more than sellers offer; the gap is the shortage. The goods do not become cheaper. People who do not get one queue, use connections, or accept lower quality, and those costs on top of the capped price can exceed the original market price. {.law}

Suppose rent in a city was 100 (an index), and the law caps it at 85. With demand elasticity 0.5, the number of households wanting to rent rises from 100 to {=ch8.d}. In the short run the stock of flats barely changes: supply elasticity is only 0.1, so the number of flats offered for rent falls from 100 to {=ch8.q}. The shortage is {=ch8.short} flats.

::: diagram dg-cap keys=dg.cap
cap: Figure 6. A price ceiling below the market-clearing price: at the ceiling, quantity demanded exceeds quantity supplied, and the purple band between them is the shortage. The purple dashed line is the "shadow price": the price people would pay for the flats that exist. Schematic.
aria: Diagram: demand and supply lines cross; a red horizontal line below the crossing is the ceiling; on that line a purple band lies between the demand and supply lines; from the supply quantity up to the demand line gives a price above the original
p: Rent
q: Quantity
short: Shortage
ceil: Ceiling
p0: Base rent
shadow: Shadow
d: Demand
s: Supply
:::

Who gets these {=ch8.q} flats? Price no longer allocates them, so something else must: first come, first served (queues), connections, landlords picking tenants, or fees that get around the cap, such as deposits and "agency fees". One number measures how expensive all this is: with only {=ch8.q} flats, the rent on the demand curve for the last flat is called the **shadow price**. Here it is {=ch8.sh}, above the 100 there would be without a cap. The cap cuts the "book" rent by {=ch8.gap} per flat, but the marginal tenant would pay {=ch8.sh} in total to get one. The difference does not go to landlords; it is spent on queuing and searching. Why a price is information, and what suppressing it loses, is covered in [[scarcity-moves#c4|Scarcity Moves, chapter 4: Price Is a Piece of Information]].

::: lab ch8-model
model.title: A rent ceiling, in the short run
model.how: Drag the ceiling and the short-run supply elasticity. Purple is the shortage; the purple dashed line is the shadow price.
ctl.cap: Rent ceiling
ctl.es: Short-run supply elasticity
cv.aria: Supply and demand chart: the gold line is demand, the teal line is short-run supply, the red horizontal line is the ceiling, purple is the shortage, and the purple dashed line is the shadow price
cv.x: Quantity (households / flats)
cv.y: Rent
cv.cap: Ceiling
cv.sh: Shadow price
read.d: Wanting to rent
read.q: Flats offered for rent
read.short: Shortage
read.sh: Shadow price
say.short: The ceiling {cap} is below 100: a shortage of <em>{short}</em> flats, and the marginal tenant would pay up to {sh} for one.
say.none: The ceiling is not below 100, so it has no effect: the market still clears at 100.
:::

In the short run the main effect of a cap is a **transfer**. A tenant who gets a flat pays {=ch8.gap} less rent each year, and that money moves from landlords to tenants. For those already living there this is a real gain, which is why such policies are popular. Quality is the other channel: landlords cannot raise rents, so they maintain less and "raise the price" by cutting quality. This chapter looks only at the first year; the next chapter looks at ten years on.

The model has every flat the same and every tenant the same, and it gives the shortage to whoever would pay most. Real allocation is often not like this, and the shadow price is only an upper estimate of queue and search costs. The model also has no black market, sublets or deposits that get round the cap. Wages can be capped too: for what happened when England tried it in 1351, see [[what-the-black-death-changed#ch7|The Black Death, chapter 7]]. {.take}

## Ten years later {#ch9}

::: strings
toc: Ten years later
:::

In the short run the supply elasticity is small; in the long run it is much larger. Landlords sell their flats to owner-occupiers, change their use, or stop building rental stock. The same cap produces a bigger shortage and a higher shadow price after ten years, and its benefits concentrate more and more on the tenants who got a flat early. {.law}

Let supply adjust slowly: each year, the number of rental flats moves 30% of the way toward the "long-run number that landlords would offer at the capped rent". With long-run supply elasticity 1, that target is {=ch9.target} flats. After the first year {=ch9.q1} flats remain; after ten years {=ch9.q10} remain, the shortage has grown to {=ch9.short10} flats, and the shadow price has risen to {=ch9.sh10}, heading toward {=ch9.shInf}.

::: lab ch9-model
model.title: The same ceiling, twenty years
model.how: Drag the speed of adjustment, the long-run supply elasticity and the year. The teal line is the number of rental flats, the gold dashed line is the number of households wanting one, and the gap between them is the shortage; the purple line is the shadow price (right axis).
ctl.lam: Share of the gap closed each year
ctl.esL: Long-run supply elasticity
ctl.y: Year to show
cv.aria: Curve: the horizontal axis is years; the teal line is the number of rental flats falling year by year, the gold dashed line is demand, held constant, and the purple line is the shadow price rising year by year
cv.x: Year
cv.q: Rental flats
cv.d: Wanting to rent
cv.sh: Shadow price
read.q: Rental flats
read.short: Shortage
read.sh: Shadow price
read.tr: Total saved by tenants who got a flat (rent points × flats)
say.go: {y}: {q} rental flats, a shortage of <em>{short}</em>, and a shadow price of {sh}.
:::

One model, two outputs: **who gains now** (tenants who get a flat save rent each year) and **what it becomes later** (fewer flats, harder to rent). Supporters and opponents of rent control often look at only one of them. Chapter 11 measures San Francisco's 1994 expansion of rent control, and both outputs are measured. A minimum wage is a "price floor" with the mirror-image logic (above the market level, more people want to work and fewer employers want to hire). But in the labour market employers often have bargaining power, and the conclusion is more complicated; [[where-wages-come-from#ch2|Where Wages Come From, and What AI Changes, chapter 2]] on this site discusses wages in detail.

The model holds demand constant and flats never become obsolete. It has no exemptions, such as "only the existing stock, not new building", which are a common design. Real controls often exempt new construction; this softens the long-run fall in supply but pushes landlords toward demolition and rebuilding, or toward converting flats to owner-occupied homes. {.take}

## Taxing what cannot move: land {#ch10}

::: strings
toc: Taxing what cannot move
:::

For something whose supply is fixed, the tax falls entirely on the owner, with no deadweight loss: land is the example. The tax is also **capitalised**: future taxes are deducted from the land price all at once, on the day the tax is announced, and the owner on that day bears them. {.law}

In the chapter-2 model, set the supply elasticity to 0: the seller bears {=ch10.sell0}%, quantity does not change, and the triangle vanishes. The total amount of land does not shrink when it is taxed. So since Henry George (1879), economists have favoured land taxes: they are almost the only tax that distorts no decision.

::: diagram dg-land keys=dg.land
cap: Figure 7. With fixed supply, the tax pushes down the price buyers are willing to pay; quantity does not change; the tax falls entirely on the seller (the landowner), with no deadweight loss. Schematic.
aria: Diagram: a vertical teal supply line, a gold demand line and a dashed line shifted down; the green rectangle between two horizontal dashed lines is tax revenue, and there is no triangle
p: Price
q: Land
pb: Buyer pays
ps: Owner
rev: Revenue
s: Supply (fixed)
d: Demand
nodwl: No triangle
:::

How the price moves is worked out by [[why-one-rate-moves-everything#ch1|discounting]]. A plot yields ¥3 of rent a year, and at a 3% interest rate it is worth ¥100. Now add a 1% annual tax on its value. The return from holding the plot becomes "rent minus tax", and the price falls to ¥{=ch10.p}, a drop of {=ch10.drop}%. The tax paid each year is ¥{=ch10.tax}. Discounting all future years' taxes back to today at 3% sums to ¥{=ch10.pv}, which equals the fall in price. A new buyer who pays ¥{=ch10.p} and pays the tax each year is as well off as the old owner who paid ¥100 and paid no tax. The owner on the announcement day bears all the future taxes at once.

::: lab ch10-model
model.title: One year's land tax, and what it is worth today
model.how: Drag the interest rate, the tax rate and the land's share of the house price.
ctl.r: Interest rate
ctl.tau: Annual tax rate (on value)
ctl.share: Land's share of the house price
read.p: Land price after tax
read.drop: Land price falls by
read.pv: Present value of all future taxes
read.house: House price falls by (building unchanged)
say.one: A tax of {tau} a year, at an interest rate of {r}, is worth <em>{drop}</em> of the land price paid up front today; the lower the interest rate, the bigger the capitalisation.
:::

If land is 60% of the house price and the building itself is unaffected, the house price falls {=ch10.house}%. This model is often used to answer "how much will house prices fall if a property tax is introduced?" But it computes a comparative static: holding everything else fixed, what is the present value of the tax? Real prices depend at once on interest rates, supply, expectations and how the money is spent. If the tax revenue pays for schools and metro lines, land in the area may become more valuable. So this essay makes no house-price forecast. Buildings can be built or not, so taxing them distorts; a "pure land tax" that taxes only land is rare in practice, because the difficulty is separating land value from house value.

**Who bears the corporate income tax** uses the same question: who cannot walk away. In a closed economy the tax falls on capital owners. In an open economy, where capital can move across borders, capital leaves high-tax places, and the workers and landowners who stay bear part of it through lower wages and land prices. The more mobile the capital, the more the workers bear. Chapter 11 has two measurements.

The model's rent is constant, the interest rate is fixed, the tax is permanent, and the buildings are unaffected. Real taxes may be expected to change or carry exemptions, and land prices are pushed by other factors at the same time. The size of capitalisation is very sensitive to the interest rate: the lower the rate, the more the land price falls for the same tax rate. {.take}

## Where the frontier is (December 2026) {#ch11}

::: strings
toc: Where the frontier is
:::

Most of the theory was settled more than half a century ago. The frontier is measurement: what the real pass-through is and whether it is symmetric, how large the elasticity of taxable income really is, what the long-run effect of rent control is, and several institutional questions that are being implemented or remain open. {.law}

Each item below gives a date and a source, in three groups: established facts or law; measured, or already under way; and a party's claim, or still undecided.

### Established {#h.est .sub3}

- Theory: the tax burden is shared according to elasticities, statutory incidence does not determine economic incidence, and deadweight loss grows roughly with the square of the rate. These are standard results in public-finance textbooks (Harberger's work around 1964; Ramsey's optimal commodity tax of 1927). {#e1}
- The **Value-Added Tax Law of the People's Republic of China** was adopted by the 13th session of the Standing Committee of the 14th National People's Congress on 25 December 2024 and took effect on 1 January 2026, repealing the Provisional Regulations on VAT. Article 10 keeps the 13%, 9% and 6% rates and the zero rate for exports. Article 11 sets the levy rate for simplified calculation at {=ch11.levy}%. Article 9 defines a small-scale taxpayer as one with annual taxable VAT sales of no more than ¥{=ch11.vatSmall} million (full text of the law on the State Taxation Administration Jiangsu Provincial Taxation Bureau website, consulted 2 Dec 2026). {#e2}
- Shanghai's pilot property tax on some personal housing (since 2011) continues. The Shanghai Municipal Finance Bureau, the Shanghai Taxation Bureau of the State Taxation Administration and the Shanghai Municipal Housing Administration Bureau issued Notice No. 1 of 2026 (26 January 2026), which extends the validity of the 2020 notice on this pilot to 27 January 2031 (original on the Shanghai government website, consulted 2 Dec 2026). Chongqing's pilot likewise dates from 2011. This is a local property-tax pilot, not the real-estate tax reform pilot authorised in 2021. {#e4}
- Separate tax treatment of the year-end bonus runs to 31 December 2027 (Ministry of Finance and State Taxation Administration Announcement 2023 No. 30, 18 August 2023; gov.cn, consulted 2 Dec 2026). The cliff in chapter 5 exists until that date. {#e3}

### Measured, or already under way {#h.demo .sub3}

- **VAT pass-through is asymmetric.** Benzarti, Carloni, Harju and Kosonen (*Journal of Political Economy* 128(12), 2020) find that prices respond to VAT increases about {=ch11.asym} times as much as to decreases. EU VAT changes from 1996 to 2015 show a similar asymmetry (NBER Working Paper w23849, abstract). The model in chapter 2 is symmetric, so this evidence shows that it is incomplete for real markets. {#d1}
- **Germany's temporary VAT cut in the second half of 2020.** From 1 July to 31 December 2020 the standard rate fell from 19% to 16%, and the reduced rate from 7% to 5%. Fuest, Neumeier and Stöhlker (*International Tax and Public Finance* 32(1), 2025), using daily prices for more than {=ch11.fnsN} German supermarket products with Austria as a control, estimate that prices fell about {=ch11.fnsDrop}% on average, meaning roughly {=ch11.fnsPass}% of the cut reached consumers; pass-through was higher for private labels than for independent brands (journal abstract, consulted 2 Dec 2026). Their 2020 working-paper draft had said the cut was passed through almost entirely; the published estimate is lower. As a benchmark, full pass-through implies a price fall of {=ch11.pass7}% for 7% to 5%, and {=ch11.pass19}% for 19% to 16%. Montag, Sagimuldina and Schnitzer (arXiv 2008.08511) find that the same cut was passed on at filling stations "fast and substantial but incomplete for all fuel types". {#d2}
- **San Francisco's 1994 expansion of rent control.** Diamond, McQuade and Qian (*American Economic Review* 109(9), 2019): tenants brought under control became nearly {=ch11.dmqStay}% more likely to stay in place; landlords brought under control cut their rental supply by {=ch11.dmqSup}%; and they estimate this raised citywide rents by {=ch11.dmqRent}% (NBER w24181, abstract). Both outputs of the model in chapters 8 and 9, the transfer now and the fall in supply later, are measured. {#d3}
- **The elasticity of taxable income.** Saez, Slemrod and Giertz (*Journal of Economic Literature* 50(1), 2012) survey US research and conclude that the most reliable long-run estimates lie between {=ch4.eLo} and {=ch4.eHi}. They stress that the elasticity depends on how broad the tax base is and on avoidance routes, and is not a fixed parameter. {#d4}
- **Who bears the corporate income tax.** Fuest, Peichl and Siegloch (*American Economic Review* 108(2), 2018) use about {=ch11.fpsN} changes in municipal business tax rates (a local tax on firm profits) over {=ch11.fpsY} years in German municipalities. They estimate that workers bear about half of the total tax burden, with low-skilled, young and female employees bearing more. Suárez Serrato and Zidar (*American Economic Review* 106(9), 2016), using changes in corporate taxes across US states, estimate that firm owners bear about {=ch11.sszO}%, workers {=ch11.sszW}% and landowners {=ch11.sszL}% (NBER w20289, abstract; in 2023 the authors replied in the same journal to a comment that pointed out errors in the model, and their corrected estimates are similar to the original results). {#d5}
- **A counter-example for payroll taxes.** Sweden cut the employer social-insurance contribution for workers aged {=ch11.sssAge} and under from {=ch11.sssFrom}% to {=ch11.sssTo}%. Saez, Schoefer and Seim (*American Economic Review* 109(5), 2019) find that the net wages of the young workers who benefited did not change relative to slightly older workers, while youth employment rose by {=ch11.sssEmp} percentage points. Firms with many young employees used the savings to expand and gave raises to all staff, regardless of age. In the chapter-2 model, most of this cut should have turned into higher wages for the young. It did not, and the authors explain this by wages being set at firm level, so that firms and workers share the windfall. {#d6}
- **The global minimum tax (Pillar Two).** A {=ch11.p2min}% global minimum effective tax rate has already been legislated in many jurisdictions. On 5 January 2026 the OECD Inclusive Framework published a "Side-by-Side" package: multinational groups whose parent sits in a qualifying jurisdiction (as of January 2026, only the United States) are exempt from the income inclusion rule and the undertaxed payments rule for fiscal years from 1 January 2026, but domestic minimum top-up taxes still apply (per Baker McKenzie and EY summaries of 6 January 2026; the OECD's own text could not be opened to check). {#d7}

### A claim, or still undecided {#h.claim .sub3}

- **The real-estate tax reform pilot.** On 23 October 2021 the NPC Standing Committee authorised the State Council to run a real-estate tax reform pilot in selected areas, for "a pilot period of five years, counted from the date the State Council issues the pilot measures" (text of the decision, China Daily, 23 October 2021, consulted 2 Dec 2026). The widely repeated claim that the authorisation expires in October 2026 confuses the start date with the decision date. As of 2 December 2026 no public State Council document issuing the pilot measures has been found. The 21st Century Business Herald (27 July 2026) also says the national pilot "has not yet materialised". When it will start, or whether it will, cannot be verified from official sources at present. {#c1}
- **"Tax cuts increase revenue."** This claim amounts to saying that the rate sits on the right-hand side of chapter 4's hump. It may hold for some taxes and rate ranges, for example where avoidance routes are plentiful and rates are high. But it needs specific evidence on elasticities. Different researchers give different answers to the same reform, and this essay draws no conclusion about any particular reform. {#c2}
- **The net effect of rent control.** The San Francisco study above measures both the gains to current tenants and the rise in citywide rents. Supporters look at the first; opponents look at the second. How the two add up depends on how much weight you give "people already living here" against "people who would like to move in later". That is a value judgement, and the model cannot supply the answer. {#c3}

## Four questions for any story about tax or price caps {#ch12}

::: strings
toc: Wrap-up: four questions
:::

{.qs}
- **Who cannot walk away from the deal?** Do not look at who the law says pays the tax; look at the two elasticities. The less elastic side bears more. The answer can differ between the short run and the long run (chapters 2 and 9). {#q1}
- **Where is the tax levied, on the margin or on the whole amount?** Progression by itself does not make people earn more and take home less; whole-amount jumps and all-or-nothing benefits do (chapter 5). An exemption in the middle of a chain can even raise tax (chapter 6). {#q2}
- **Is the loss sized by the square law, and how far is the rate from the peak?** A small tax causes a small loss; a big tax causes a big loss. Anyone claiming that a tax cut raises revenue is claiming to be on the right of the peak, and you should ask for the evidence (chapters 3 and 4). {#q3}
- **Once a price is held down, what does the allocating?** Queues, connections, lower quality, or "only for those already inside"? Look at who gains now and what happens later (chapters 8 and 9). {#q4}

In one sentence: taxes and price caps both drive a wedge between supply and demand. Elasticity decides which side the wedge lands on; the loss is set by the square of the wedge's width; and a suppressed price does not disappear, it is collected some other way. {#sum .sum}

::: footer
**Sources.** F. P. Ramsey, A Contribution to the Theory of Taxation, Economic Journal 37, 1927. A. C. Harberger, The Measurement of Waste, American Economic Review 54(3), 1964. H. George, Progress and Poverty, 1879. E. Saez, J. Slemrod, S. Giertz, The Elasticity of Taxable Income with Respect to Marginal Tax Rates: A Critical Review, Journal of Economic Literature 50(1), 2012. Y. Benzarti, D. Carloni, J. Harju, T. Kosonen, What Goes Up May Not Come Down: Asymmetric Incidence of Value-Added Taxes, Journal of Political Economy 128(12), 2020. C. Fuest, F. Neumeier, D. Stöhlker, The Pass-Through of Temporary VAT Rate Cuts: Evidence from German Supermarket Retail, International Tax and Public Finance 32(1), 2025 (first circulated as ifo Working Paper 341, 2020). M. Montag, A. Sagimuldina, M. Schnitzer, arXiv 2008.08511, 2020. R. Diamond, T. McQuade, F. Qian, The Effects of Rent Control Expansion on Tenants, Landlords, and Inequality, American Economic Review 109(9), 2019. C. Fuest, A. Peichl, S. Siegloch, Do Higher Corporate Taxes Reduce Wages?, American Economic Review 108(2), 2018. J. C. Suárez Serrato, O. Zidar, Who Benefits from State Corporate Tax Cuts?, American Economic Review 106(9), 2016; Reply, American Economic Review 113(12), 2023. E. Saez, B. Schoefer, D. Seim, Payroll Taxes, Firm Behavior, and Rent Sharing, American Economic Review 109(5), 2019.

Value-Added Tax Law of the People's Republic of China (adopted 25 December 2024). Individual Income Tax Law of the People's Republic of China (2018 amendment), comprehensive-income rate table. Ministry of Finance and State Taxation Administration Announcement 2023 No. 30, and the monthly-converted rate table in its annex. NPC Standing Committee decision authorising the State Council to run real-estate tax reform pilots in selected areas (23 October 2021). Shanghai Notice No. 1 of 2026 (26 January 2026). 21st Century Business Herald, 27 July 2026. Law-firm summaries of the OECD Pillar Two "Side-by-Side" package (Baker McKenzie and EY, 6 January 2026).

**Models.** Chapters 2, 7 and 10: linear demand and supply, starting price 100 and quantity 100, elasticities measured at the starting point, exact solution for a per-unit tax. Chapter 3: splitting a fixed amount of tax across two goods, with a grid search for the split that minimises total loss. Chapter 4: tax and loss under the same linear model; the income-tax section uses Saez et al.'s constant-elasticity Pareto-top model, R ∝ τ(1 − τ)^(a·e). Chapter 5: the 2018 personal income tax law's annual comprehensive-income rate table (with only the ¥60,000 basic allowance deducted) and the monthly table for the year-end bonus; the benefit is hypothetical. Chapter 6: three firms with value added of 30, 30 and 40, a 13% rate, and full pass-through. Chapters 8–9: linear demand, short-run supply elasticity 0.1, and the number of rental flats moving a fixed share of the way each year toward its long-run level. Chapter 10: discounting a perpetual rent. The market parameters were chosen for the models and do not come from real markets. This essay was written by Claude (Anthropic's AI), and a separate Claude instance has checked its content once (model numbers recomputed, sources spot-checked, 2 December 2026).
:::
