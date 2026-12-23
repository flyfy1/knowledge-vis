---
lang: en
title: Who Pays a Tariff · A Hands-on Essay
desc: A tariff is paid to customs by the importer, but that is not who ends up bearing it. Nine hands-on models, from elasticity and tariff incidence to comparative advantage, S − I = CA, exchange-rate offsets, retaliation, trade diversion and export controls, ending with the evidence on who paid the 2018–19 and 2025 US tariffs, as of November 2026. Models and evidence only; no position on any policy.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pt: {v} pts
u.gdp: {v}% of GDP
u.yuan: ¥{v}
u.area: {v} × ¥10k
u.qty: {v} × 10k units
u.x: {v}×
u.yr: Year {v}
u.mo: Month {v}
u.inf: infinite
:::

# Who Pays a Tariff {#hero}

::: strings
kicker: Economics · Trade · A hands-on essay
:::

The tariff bill goes to the importer.<br>But whose pocket the money finally comes out of is not written on the bill. {.sub}

A washing machine imported from abroad carries a 20% tariff. The company that brings it in pays it, and customs has that clearly on record. But the company raises its price, shops follow, and the foreign factory may cut its price to keep the order. In the end, how much of that 20% lands on you, how much on the shop, and how much on the foreign factory? This essay asks only one question: **who pays a tariff, really?** The answer comes in three parts. Chapters 1–3 look at how the burden is shared within one market, using elasticity and supply and demand diagrams. Chapters 4–6 widen the view to the whole country: why countries trade, what a deficit is, and how exchange rates and retaliation cancel part of a tariff's effect. Chapter 7 covers another trade weapon, export controls. Chapters 8–9 show how economists measure "who paid" from data, and what the evidence looked like in November 2026. {.lead}

The only prerequisites are the supply and demand curves in [[supply-demand]] and the comparative advantage between two people in [[scarcity-moves#c3|Scarcity Moves, chapter 3]]. Tariffs are a politically contested subject. This essay covers only how the models work and how the data are measured; each model's last paragraph says what it leaves out. It does not judge which country's policy is right, and it is not investment advice. The essay was written by an AI. {.note}

## Elasticity: who cannot walk away from the deal {#elasticity}

::: strings
toc: Elasticity: who can't walk away
:::

Elasticity is "the percentage change in quantity for a 1% change in price". It says how easily one side can walk away: the easier it is to walk away, the harder it is to push the price onto that side. {.law}

Petrol goes up 20%, and almost as many cars pull in: people still have to drive to work. One brand of crisps goes up 20%, and another brand sits right beside it, so its sales fall sharply. The difference is whether buyers have another way to go.

The definition of elasticity and how to compute point elasticity are derived, with a model, in [[supply-demand#step2]]; how a tax drives a wedge between buyer and seller and leaves a deadweight loss is in [[supply-demand#step1]]. This essay does not repeat them and takes only two points it needs later. First, when elasticity is below 1 (**inelastic**), a price rise makes buyers spend more; above 1 (**elastic**), they spend less. The model below shows this, and chapter 7 uses it. Second, sellers have elasticity too: when the price drops a little, some sellers can quickly move their goods elsewhere, while others (a field of crops, a built factory) have to stay where they are.

::: diagram dg-curves keys=dg.curves
cap: Figure 1. The same 20% price rise: the steep demand line (inelastic) loses only a little quantity, the flat demand line (elastic) loses a lot. Schematic, not to scale.
aria: Schematic: two demand curves, one steep and one flat; the same price rise corresponds to different falls in quantity
steep: Inelastic: can't easily walk away
flat: Elastic: easy to switch
p: Price
q: Quantity
up: 20% price rise
small: Sells a little less
big: Sells much less
:::

::: lab e1-model
model.title: Drag elasticity and see how much is sold after a price rise, and how much is spent
model.how: Drag "demand elasticity" and "price change". The gold line is the demand curve; the grey line is the reference where elasticity is exactly 1. The readouts below give the change in quantity and in total spending. Note that when elasticity crosses 1, the sign of the change in total spending flips.
ctl.e: Demand elasticity
ctl.dp: Price change
read.dq: Change in quantity
read.spend: Change in buyers' total spending
read.arc: Elasticity measured from two points
cv.x: Quantity (before the price rise = 100) →
cv.y: ↑ Price (before the price rise = 100)
cv.ref: Reference: elasticity = 1
cv.aria: Curve chart: demand curve and the two points before and after the price rise
say.inelastic: Elasticity {e} is below 1: the price changes by {dp}, the quantity only by {dq}, and buyers actually spend {spend} more. Buyers can't easily do without this.
say.elastic: Elasticity {e} is above 1: the price changes by {dp}, the quantity by {dq}, and buyers' total spending changes by {spend}. Buyers can easily switch to something else.
say.unit: Elasticity close to 1: the change in quantity roughly cancels the change in price, and total spending barely moves ({spend}).
say.zero: The price has not changed. Drag "price change" to see.
:::

At elasticity 0.4, a 20% price rise cuts sales by only {=e1.dq04}, yet buyers' total spending rises by {=e1.sp04}. At elasticity 1.5, the same 20% rise cuts sales by {=e1.dq15}, and total spending falls by {=e1.sp15}. Whether elasticity is above or below 1 decides whether revenue rises or falls after a price rise. This comes back in chapter 7: a country that controls a raw material may sell less after restricting exports, yet earn more.

Every later chapter uses just one idea: **a tax separates buyer and seller, and the side with the smaller elasticity, which cannot walk away, bears more.** The demand curve here has constant elasticity, the same at every price, so that one number can carry the argument. Real demand curves have different elasticities at different prices, and they are smaller in the short run than in the long run, because switching to something else takes time. {.take}

## A tariff is a wedge {#ch2}

::: strings
toc: A tariff is a wedge
:::

A tariff drives a wedge between the price the buyer pays and the price the seller receives. How the wedge is split depends only on the two sides' elasticities: the buyer's share is ε<sub>supply</sub> ÷ (ε<sub>supply</sub> + ε<sub>demand</sub>), whichever side the tax is collected from. {.law}

Start with who pays. A foreign factory sells washing machines to a domestic importer, which pays the tariff at customs on the goods' value and then sells to shops, which sell to you. The name on the tax bill is the importer's. But the importer can raise its price and pass part of the cost to shops and to you; the foreign factory, afraid of losing the order, can cut its price and absorb part of it itself. The difference between "who pays by law" and "who really bears it in the economy" is called **tax incidence** in economics.

::: diagram dg-wedge keys=dg.wedge
cap: Figure 2. The tariff money passes through only one hand, but the burden can land on any link in the chain. Schematic.
aria: Schematic: four links, foreign factory, importer, shop and consumer; the importer pays the tariff to customs, and the burden can shift up or down the chain
f: Foreign factory
i: Importer
r: Shop
c: Consumer
gov: Customs
pay: Pays the tariff
legal: By law: the importer pays
econ: In the economy: who can walk away
back: Cut the factory price (foreign side bears it)
fwd: Raise the shelf price (domestic buyer bears it)
:::

Simplify the chain to one market: domestic demand for this import, and foreign supply to the home country. After a tariff at rate τ, the buyer's price P<sub>buyer</sub> and the seller's receipt P<sub>seller</sub> differ by a factor of (1 + τ). With both curves of constant elasticity, the problem has an exact solution. In logs, the buyer's share of the wedge ln(1 + τ) is exactly ε<sub>supply</sub> ÷ (ε<sub>supply</sub> + ε<sub>demand</sub>), and the rest is the seller's price cut.

::: lab i2-model
model.title: One tariff: how the wedge is split
model.how: Drag the tariff rate, the home demand elasticity and the foreign supply elasticity. The gold line is demand; the cyan line is foreign supply; the two horizontal lines are the price the buyer pays and the price the seller receives. The gold rectangle in the middle is tariff revenue, and the red triangle is trade that is lost. Tick "foreign supply perfectly elastic" to see the small-country case.
ctl.tau: Tariff rate
ctl.ed: Home demand elasticity ε<sub>demand</sub>
ctl.es: Foreign supply elasticity ε<sub>supply</sub>
ctl.inf: Foreign supply perfectly elastic (small country)
read.pb: Change in buyer's price
read.ps: Change in seller's receipt
read.share: Buyer's share of the wedge
read.q: Change in imports
read.rev: Tariff revenue
read.dwl: Deadweight loss
read.u: (of the original trade value)
cv.x: Imports (before tariff = 100) →
cv.y: ↑ Price (before tariff = 100)
cv.d: Home demand
cv.s: Foreign supply
cv.pb: Buyer's price
cv.ps: Seller's price
cv.aria: Supply and demand chart: home demand curve, foreign supply curve, the two price lines after the tariff, the tariff revenue rectangle and the deadweight-loss triangle
say.small: Foreign supply perfectly elastic: foreign sellers would rather not sell than cut their price, so the buyer's price rises the full {pb}, and <em>the buyer at home pays the whole tariff</em>.
say.buyer: The buyer bears {share} of the wedge: the buyer's price rises {pb} and the seller's receipt falls {ps}. Foreign sellers can walk away more easily than domestic buyers.
say.seller: The seller bears {share2} of the wedge: the seller's receipt falls {ps} and the buyer's price rises only {pb}. Foreign sellers can't easily walk away, and buyers at home can switch more easily.
say.even: Equal elasticities on both sides, so the wedge is split roughly in half: the buyer's price rises {pb} and the seller's receipt falls {ps}.
say.zero: No tariff: buyers and sellers pay the same price.
:::

The default numbers are a 25% tariff, home demand elasticity 1.5 and foreign supply elasticity 3. The buyer bears two-thirds of the wedge: the buyer's price rises {=i2.pb}, and the foreign seller's receipt falls {=i2.ps}. Measured by the extra money paid per item, the buyer's share is {=i2.dollar}, a little higher than the log share. Swap the two elasticities, to demand 1.5 and supply 0.5, and the shares flip: the buyer bears only {=i2.swap}. With perfectly elastic foreign supply, the buyer's price rises the full 25%. This is the "small country" case: a country buys so little that foreign sellers can sell at the old price to someone else, whatever it does.

The red triangle in the diagram is the **deadweight loss** from [[supply-demand#step1]]: the gains from the trades that no longer happen go to no one. It grows roughly with the square of the tariff rate, so raising the tariff from 10% to 20% makes this loss about {=i2.dwlx} times as large. In the default case it is {=i2.dwl} of the original trade value, much smaller than the tariff revenue of {=i2.rev}. A tariff is first a **transfer**, from buyers and foreign sellers to the government; the deadweight loss is only what leaks away in the process.

This model has one market, no domestic producers, and no split of the price between importers and shops. Chapter 3 adds domestic producers, and chapter 8 asks how much is left on the shelf. It also assumes the wedge is split at once according to elasticities. Real price adjustment takes months, and the data in chapter 9 show that when it is slow, it can take more than half a year. {.take}

## The national ledger: who gains, who loses, who vanishes {#ch3}

::: strings
toc: The national ledger
:::

A tariff hurts domestic buyers, helps domestic producers and gives the government revenue. Add the three up: for a small country the net is always a loss. A large country can push down the foreign price, so it has an "optimal tariff" that gains it on net, but that gain is exactly the foreign loss. {.law}

Chapter 2 had only buyers and foreign sellers. Now add a domestic factory that also makes washing machines. The tariff makes imports dearer, so domestic factories can raise their prices and sell more; they are the gainers. Domestic buyers pay more and buy less; they are the losers. The government collects the tariff. Whether a country as a whole gains or loses, you have to add the three accounts together.

::: diagram dg-ledger keys=dg.ledger
cap: Figure 3. The textbook tariff welfare diagram. Domestic buyers lose a+b+c+d; domestic producers gain a; tariff revenue is c+e, of which e is paid by foreign sellers through a lower price (the terms-of-trade gain); b and d are two deadweight losses. A small country has no e. Schematic, not to scale.
aria: Schematic: domestic demand and supply curves, the world price and the price after the tariff, with five areas a, b, c, d and e marked
d: Domestic demand
s: Domestic supply
pw: World price
pt: Domestic price after tariff
ps: Foreign seller's receipt
a: a Producers gain
b: b Production loss
c: c Revenue (home buyers)
dd: d Consumption loss
e: e Revenue (foreign sellers)
imp: Imports
:::

Suppose the world price is 100 yuan, domestic demand is 1 million units a year, domestic producers supply 400,000 units and imports are 600,000. Domestic demand and supply both have elasticity 1 at this point, and the foreign supply elasticity to the home country is 10 by default. The model below solves each area exactly (the curves are straight lines).

::: lab l3-model
model.title: The national ledger of one tariff
model.how: Drag the tariff per unit and the foreign supply elasticity. The left chart is the home market; the colours of the areas match Figure 3. The right chart is the country's net gain or loss as the tariff changes. The gold dot is the tariff you chose, and the cyan dot is the "optimal tariff" that maximises the net gain. Drag foreign supply elasticity to the far right (infinite) and see where the hill goes.
ctl.t: Tariff per unit
ctl.ex: Foreign supply elasticity
read.cs: Domestic buyers
read.ps: Domestic producers
read.rev: Tariff revenue
read.tot: Of which paid by foreign sellers
read.net: Country's net gain or loss
read.opt: Optimal tariff
read.foreign: Foreign sellers' loss
read.world: World total
cv.x: Quantity (10k units) →
cv.y: ↑ Price (yuan)
cv.x2: Tariff per unit (yuan) →
cv.y2: ↑ Country's net gain or loss (10k yuan)
cv.d: Demand
cv.s: Domestic supply
cv.aria: Left: home market supply and demand with welfare areas; right: the country's net gain or loss as the tariff changes
say.small: Foreign supply perfectly elastic, so foreign sellers do not cut a yuan. Any tariff leaves the country worse off; its net result is now {net}: buyers' loss is greater than the gains of producers and the government. The optimal tariff is 0.
say.gain: Tariff {t} is below the optimal tariff {opt}: foreign sellers cut their price and pay {tot}, more than the two deadweight losses of {dwl}, so the country nets {net}. But the world total is {world}: what the country gains is less than what foreign sellers lose.
say.loss: Tariff {t} is above the optimal tariff {opt}: the deadweight losses of {dwl} already exceed the {tot} paid by foreign sellers, so the country's net result is {net}.
say.block: Tariff {t} is so high that imports stop completely. The government collects not a cent, the domestic price rises to the level with no imports, and the country's net result is {net}.
say.zero: No tariff. Drag "tariff per unit".
:::

In the default case the tariff is 20 yuan per unit. The domestic price rises to {=l3.P} yuan, the foreign sellers' receipt falls to {=l3.Ps} yuan, and imports fall from 60 to {=l3.M} (quantities in 10k units, as on the chart). Domestic buyers lose {=l3.cs}, producers gain {=l3.ps}, and the government collects {=l3.rev}, of which {=l3.tot} is paid by foreign sellers through lower prices. Taken together, the country's net loss is {=l3.net}. Move the tariff to around {=l3.opt} yuan and the country's net gain is greatest, at {=l3.optNet}. The lower the foreign supply elasticity, the higher the optimal tariff: at elasticity 4 it is {=l3.opt4} yuan. With infinite foreign supply elasticity, a 20-yuan tariff makes the country's net loss {=l3.netInf}, and the curve falls from zero all the way down.

This hill is the **optimal tariff theory**: a country that buys enough can use a tariff to push down the foreign seller's price, which in effect is a tax on foreigners. It is a proper result in trade theory, not a fallacy, and for the side that supports tariffs it is the strongest economic argument. But three things must be kept in view. First, every yuan the home country gains on the right-hand chart corresponds to a larger foreign loss, so the world total is always negative (the "world total" reading). Second, chapter 9 shows that in the 2018–19 US tariff data, foreign sellers cut prices only a little, and the 2025 estimates differ widely. Third, the model assumes the other side does not retaliate; chapter 6 looks at what happens if it reasons the same way.

The area a, which domestic producers gain, is one side of the distribution problem that chapter 4 discusses. The tariff protects industries that compete with imports, and the money comes from domestic buyers. The model is one market, with straight-line demand and supply and a foreign supply elasticity that does not change over time. It also leaves out the tariff's effect on upstream and downstream industries: if the import is a component, the losers are the domestic factories that use it. {.take}

## Comparative advantage: why a country that is better at everything still trades {#ch4}

::: strings
toc: Comparative advantage
:::

Two countries that differ in their relative costs of two goods can each specialise in what is relatively cheaper for them and trade, and both gain. How the gain is split depends on where the trade price falls between each country's own relative prices. {.law}

[[scarcity-moves#c3|Scarcity Moves, chapter 3]] showed how two people gain from dividing work: one may be faster at both tasks, yet the division still helps both. The same logic holds between countries. Ricardo's example from 1817 is still in textbooks: England needs 100 person-years of labour to make one unit of cloth and 120 to make one unit of wine; Portugal needs only 90 and 80. Portugal needs less labour for both.

::: diagram dg-ricardo keys=dg.ricardo
cap: Figure 4. Ricardo's numbers (*On the Principles of Political Economy and Taxation*, 1817, chapter 7). Portugal needs less labour for both goods (absolute advantage), but it is relatively better at wine; England is relatively less disadvantaged in cloth (comparative advantage).
aria: Schematic: a table of the labour each country needs for one unit of cloth and one unit of wine, with arrows showing each country's specialisation
h: Person-years needed per unit
cloth: Cloth
wine: Wine
en: England
pt: Portugal
ratio: One unit of cloth = how many units of wine
spec: Specialise
:::

Why the division still pays comes down to [[scarcity-moves#c1|opportunity cost]], which [[scarcity-moves#c3|Scarcity Moves, chapter 3]] already showed with two people; here is just the arithmetic. Each unit of cloth costs England 100/120 ≈ 0.83 units of wine and Portugal 90/80 ≈ 1.13 units. As long as one unit of cloth trades for between 0.83 and 1.13 units of wine in the world, England specialises in cloth, Portugal in wine, and both are better off. This chapter adds only what that one leaves out: **where the trade price falls decides how the gain is split**, and who gains and loses inside a country.

::: lab r4-model
model.title: Ricardo's two countries: how the trade price divides the gains
model.how: First leave it alone and see the price the market settles on. Then drag "units of wine for one unit of cloth" to see how the gains shift between the two countries. Next drag "Portugal's person-years for cloth" to the point where the two countries' relative costs are equal, and see what the gains become.
ctl.p: Units of wine for one unit of cloth
ctl.pc: Portugal's person-years for one unit of cloth
ctl.auto: Use the market-clearing price
read.ge: England's real income
read.gp: Portugal's real income
read.pe: Market-clearing price
read.band: Each country's own relative price
cv.x: Cloth (units) →
cv.y: ↑ Wine (units)
cv.ppf: Own production frontier
cv.cons: Consumption after trade
cv.en: England
cv.pt: Portugal
cv.aria: Two production-possibility charts: each country's production frontier, the trade line and the consumption point after trade
say.both: At price {p}, between the two countries' own relative prices {lo} and {hi}: England specialises in cloth and Portugal in wine. England's real income is {ge} higher and Portugal's {gp} higher.
say.edgeE: At price {p}, equal to or below England's own relative price {lo}: it is no better for England to make cloth and trade for wine than to make its own wine, so it gains nothing ({ge}), and almost all the gain goes to Portugal ({gp}).
say.edgeP: At price {p}, equal to or above Portugal's own relative price {hi}: almost all the gain goes to England ({ge}), and Portugal gains nothing ({gp}).
say.same: The two countries have the same relative cost of cloth and wine ({lo}): whichever is cheaper in labour, trade brings no gain. Comparative advantage needs "different relative costs", not "who is stronger".
:::

Here each country spends half its income on cloth and half on wine, and "real income" is the standard of living measured on that taste. The market-clearing price is {=r4.pe} units of wine per unit of cloth: England's real income is {=r4.gE} higher, and Portugal's {=r4.gP} higher. Move the price towards England's own relative price of 0.83 and the gains shift to Portugal; at 0.85, England gains only {=r4.gE85}. Move it towards 1.13 and the gains shift to England. This is the same thing as "the part foreign sellers pay" in chapter 3: whichever way the trade price leans, that side gets the gain, and a large country that pushes down import prices with a tariff is changing how this gain is split. (At 66.7 person-years for Portuguese cloth, relative costs are equal and the gain disappears.)

The model describes countries as a whole, not every person in them. A wine-maker in England has to switch to making cloth after the country opens to trade, and switching is not free. Research estimates that from 1999 to 2011, import competition from China reduced US employment by 2.0 to 2.4 million jobs, concentrated in some manufacturing regions (Acemoglu, Autor, Dorn, Hanson and Price, 2016). Trade makes the pie bigger, but it does not guarantee that each person's slice grows. Area a in chapter 3 is the part of the pie that the tariff hands back to domestic producers facing import competition. {.take}

The model has labour as the only input, two countries, two goods and no freight costs. It also does not deal with economies of scale: much two-way trade in similar products (Germany and Japan both selling cars to each other) is explained by scale economies. {#limit2 .take}

## A deficit is not "losing money": S − I = CA {#ch5}

::: strings
toc: A deficit is not "losing money"
:::

A country's current-account balance is, by definition, its saving minus its investment. A deficit means the country spends more than it earns and borrows from abroad or sells assets. If saving and investment stay the same, a tariff can change whom the country runs a deficit with, but it cannot change how big the deficit is. {.law}

A household earns 300,000 a year and spends 330,000; the extra 30,000 is borrowed or taken from savings. To the greengrocer and the car dealer, this family is "in deficit". But no one says the family lost 30,000 in trading with the market: it obtained goods and paid for them by going into debt or drawing down savings. A country is the same.

[[how-an-economy-is-measured#ch1|How an Economy Is Measured, chapter 1]] introduced the expenditure approach to GDP: Y = C + I + G + NX. Move one term across: Y − C − G is national saving S, so S − I = NX. Add the income received from abroad (investment income and the like), and NX becomes the **current account** CA, giving S − I = CA. This is an accounting identity and holds at all times. If a country's saving is less than its domestic investment, the gap must be filled from abroad, showing up as a current-account deficit and a capital inflow.

::: diagram dg-flows keys=dg.flows
cap: Figure 5. Saving, investment and the current account. Domestic saving first meets domestic investment; any shortfall is filled by foreign saving, which buys domestic assets, and the other side of that money flow is the current-account deficit. Schematic.
aria: Schematic: domestic saving and foreign saving flow into domestic investment; the home country sells assets to foreigners, and foreigners sell goods to the home country
home: Home
abroad: Abroad
s: Domestic saving
i: Domestic investment
fs: Foreign saving
goods: Goods and services →
assets: ← Shares, bonds, factories
gap: Gap = current-account deficit
:::

::: lab b5-model
model.title: Saving, investment and one tariff shock
model.how: Drag private saving, investment and the government deficit (all as percentages of GDP) and watch how the current account moves with them. Then drag "initial fall in imports" and press Play: the trade balance first improves, then exchange-rate appreciation pulls it back to where saving minus investment sits.
ctl.sp: Private saving
ctl.inv: Investment
ctl.def: Government deficit
ctl.m: Initial fall in imports caused by the tariff
play: Play three years
reset: Back to start
read.ca: Current account (= saving − investment)
read.s: National saving
read.nx: Trade balance now
read.appr: Real appreciation so far
read.full: Total appreciation needed
cv.x: Years →
cv.y: ↑ % of GDP
cv.target: Saving − investment
cv.nx: Trade balance
cv.aria: Line chart: after a tariff shock the trade balance returns over time to the level of saving minus investment
say.deficit: Saving is {gap} below investment, so a current-account deficit of {ca} arises, and foreign funds fill the gap. {shock}
say.surplus: Saving is {gap} above investment, so a current-account surplus of {ca} arises: this country is lending to foreigners and buying foreign assets. {shock}
say.balanced: Saving equals investment exactly, so the current account balances. {shock}
say.shock0: Drag "initial fall in imports" to see what happens after the shock.
say.shock1: In year {yr} after the shock: the trade balance is {nx}, still {left} short of the {ca} that saving minus investment requires; the exchange rate has already appreciated by {appr}.
say.shock2: Three years on, the shock is almost offset by the exchange rate: the trade balance is back at {nx}, and the currency has appreciated by {appr}. Saving and investment have not changed, so the deficit has not changed.
:::

The default numbers reproduce the 2025 US current-account deficit of 3.6% of GDP (BEA, published 2026-03-25); the split of private saving, investment and the government deficit is illustrative. If a tariff initially cuts imports by 1% of GDP while saving and investment stay the same, the identity requires something else to give back that 1%. The most common channel is the exchange rate: fewer imports means less demand for foreign currency, the home currency appreciates, and exports get dearer while imports get cheaper. The IMF estimates that a 10% real depreciation improves the trade balance by about 1.2% of GDP on average over three years (IMF blog, 2019-08-21). Run that coefficient backwards, and offsetting a 1% of GDP shock takes a real appreciation of about {=b5.appr}.

When the government deficit rises while private saving and investment stay the same, the current-account deficit grows point for point: this is the idea of **twin deficits**. Be careful, though. The identity says the three must match, not which one drives which. Saving, investment, the exchange rate and the interest rate are determined together, and a tariff may itself change saving or investment; some studies argue that a permanent tariff leads people to adjust their saving, and so alters the deficit. So the one sentence this chapter can state firmly is: **a policy that changes imports without changing saving and investment cannot change the total deficit.**

::: diagram dg-triangle keys=dg.triangle
cap: Figure 6. Three countries can each run bilateral imbalances while the total balances: A runs a deficit with B, B with C, and C with A. Bilateral gaps mainly reflect who sits where in the supply chain, not who is "getting the better of" whom. Schematic.
aria: Schematic: three countries form a triangle, goods flow one way around it, and every pair of countries is out of balance
a: A: buys consumer goods
b: B: assembles exports
c: C: sells raw materials
ab: Consumer goods
bc: Raw materials
ca: Machines and services
note: Each country's overall books can balance
:::

Whether a deficit is good or bad, the model gives no answer. A country with many investment opportunities that draws in foreign money can run a deficit for a long time, as the United States did when it built railways in the 19th century. A country that borrows abroad to fund consumption may find the deficit becomes a crisis when the money suddenly leaves. The question is what the borrowed money was spent on and whether the borrowing is sustainable, not the size of the deficit alone. In the model the exchange rate is the only adjustment channel, with a time constant of one year; real adjustment also runs through interest rates, incomes and asset prices. {.take}

## Three offsets: exchange rates, retaliation and diversion {#ch6}

::: strings
toc: Three offsets: exchange rates, retaliation, diversion
:::

After one country imposes a tariff, depreciation of the taxed country's currency offsets part of the price rise, the other side's retaliatory tariffs hurt the home exporters, and buyers switch their purchases to third countries. Each of these pushes the real effect of a tariff far from its headline rate. {.law}

An American retailer used to import 70% of its towels from country A and 30% from country B. B's towels are 10% dearer, so the retailer buys less of them. Now a 25% tariff is placed on A's towels, and only on A. What does the retailer do? It buys more from B. If A's currency also depreciates, A's factories can cut their dollar price, since their income in local currency is unchanged, and so offset part of the tariff.

::: diagram dg-reroute keys=dg.reroute
cap: Figure 7. With a tariff on A alone, imports shift from A to B (trade diversion). Some goods may simply be repacked in B and shipped on (transshipment), which breaks the rules of origin. Schematic.
aria: Schematic: before the tariff, imports come mainly from A; after it, part is bought from B, and a dashed line shows goods routed through B
before: Before tariff
after: After tariff
a: Country A
b: Country B
us: Home
tariff: Tariff on A
divert: Diversion: B makes it itself
trans: Transshipment: B repacks (illegal)
:::

The model below has buyers split their purchases between the two countries according to CES (constant elasticity of substitution) preferences: the larger the substitution elasticity σ, the more alike the two countries' goods are, and the easier it is for buyers to switch. This is the same idea as chapter 2: being able to get goods from B means buyers' demand elasticity has risen.

::: lab d6-model
model.title: A tariff on one country only: diversion and exchange rates
model.how: Drag the tariff on A, the share of the tariff offset by A's currency depreciation, and the substitution elasticity. The bars show home imports from A and B (before tax). Watch three things: how much the bilateral deficit with A shrinks, how much the deficit with B grows, and how much the average price buyers pay rises.
ctl.tau: Tariff on A
ctl.psi: Share of the tariff offset by A's currency depreciation
ctl.sigma: Substitution elasticity σ between the two countries' goods
read.sc: A's share of imports
read.dp: Change in buyers' average import price
read.toC: Imports from A (before tax)
read.toV: Imports from B
read.total: Total imports (before tax)
cv.a: A
cv.b: B
cv.before: Before tariff
cv.after: After tariff
cv.rev: Tariff revenue
cv.aria: Bar chart: home imports from A and B before and after the tariff, and tariff revenue
say.main: Imports from A {toC} and from B {toV}: A's share falls from 70% to {sc}. Buyers pay on average {dp} more, less than the {tau} tariff, because part of the purchases move to B. {psi}
say.psi0: A's currency has not depreciated, so A's factories keep their dollar price.
say.psi1: A's currency depreciation offsets {psi} of the tariff: its dollar price falls by {cut}, so buyers pay less extra. The cost falls on A itself, which now pays more in its own currency for imports.
say.zero: No tariff: the two countries' shares are unchanged.
:::

The default is a 25% tariff, no exchange-rate offset and a substitution elasticity of 4. Imports from A (before tax) fall by {=d6.dC}, imports from B rise by {=d6.dV}, and buyers' average import price rises by {=d6.dP}. Total imports (before tax) fall by {=d6.dT}, numerically equal to the tariff revenue. That is not a rule but a result of the model's set-up: it assumes buyers' total spending on these imports, tariff included, stays the same (a total import demand elasticity of 1), so the government's share can only come out of what is paid to foreigners. With more elastic total demand, total imports fall by more than the revenue: at elasticity 1.5 they fall by {=d6.dT15}. And as chapter 5 shows, as long as saving and investment are unchanged, the fall in total imports will also be slowly eroded by the exchange rate. The bilateral deficits can change a great deal while the total deficit does not. In the 2018–19 data, US imports from China fell and imports from other countries rose; on average, "bystander" countries increased their exports of the taxed products both to the US and to the rest of the world, with Vietnam, Thailand, Korea and Mexico among the largest gainers (Fajgelbaum, Goldberg, Kennedy, Khandelwal and Taglioni, 2024).

Now **retaliation**. Chapter 3 said a large country that imposes the optimal tariff unilaterally gains on net. But the other side is also large, and it can work out the same sums. Mirror chapter 3's ledger: two countries each import one good from the other, and each can choose free trade or the optimal tariff.

::: lab t6-model keys=ch6.t
model.title: Both countries want the optimal tariff
model.how: Drag the foreign supply elasticity (the same for both). Each cell of the table gives each country's net gain or loss (10k yuan); rows are A's choice and columns are B's. Look for this: whatever the other side does, is taxing better for oneself? And how does the cell where both tax compare with the one where neither does?
ctl.ex: Foreign supply elasticity (same for both)
col.free: B: free trade
col.tax: B: optimal tariff
row.free: A: free trade
row.tax: A: optimal tariff
cell: A {a}<br>B {b}
read.t: Each country's optimal tariff
cap.table: Net gain or loss for each country (10k yuan): rows are A's choice, columns are B's choice
say.pd: Whatever the other side picks, taxing gains you {gain}, so both countries tax. The result is a net {both} for each, worse than neither taxing (0). This is a <em>prisoner's dilemma</em>.
say.inf: With infinite foreign supply elasticity the optimal tariff is 0. Nobody has a reason to tax, and the dilemma disappears.
:::

With foreign supply elasticity 10, each country's optimal tariff is {=t6.t} yuan. A country that taxes alone gains {=t6.win} net, and the other side loses {=t6.lose}. If both tax, each loses {=t6.both}. This is the classic structure of a trade war: each side, reckoning alone, has reason to tax, and when both do, both are hurt. One role of agreements such as the WTO is to let both sides commit not to tax, and so escape the dilemma. For a sense of scale, chapter 9 cites a 2026 estimate that if every country retaliated against the 2025 US tariffs in the same way, US real income would fall by {=f.fkRetal} (Fajgelbaum and Khandelwal, 2026).

The diversion model has only two suppliers, a constant substitution elasticity and no capacity limit in country B, and a total import demand elasticity fixed at 1; the offset share is what you set, not what the model derives. The retaliation model has two perfectly symmetric countries. In reality, retaliation often targets politically sensitive industries of the other side (in 2018 China put tariffs on US soybeans), and the distribution of losses matters more than the total. For how large the retaliation was when the US raised tariffs in the Great Depression, see [[what-caused-the-great-depression#ch9|What Caused the Great Depression?, chapter 9]]. {.take}

## Export controls: chokepoints {#ch7}

::: strings
toc: Export controls: chokepoints
:::

When the supply of something is concentrated in one or two countries and others cannot make it quickly, restricting exports can impose heavy costs on the other side. But the higher the price, the faster substitutes appear, so the weapon grows blunter the longer it is used. {.law}

A tariff taxes imports; export controls stop goods leaving. The economics of the two is the same supply and demand diagram, only in a different place: export controls make the supply facing foreign buyers suddenly smaller. Whether they work again comes down to elasticity: whether foreign buyers can find other suppliers in the short run, and how fast other countries can build capacity.

Rare earths are one example. Rare-earth magnets are used in electric-vehicle motors, wind turbines, hard disks and missiles. According to the International Energy Agency (IEA), in 2024 China mined 60% of the world's rare earths used for magnets, refined 91%, and produced about 95% of permanent magnets. Separation, refining and magnet-making, beyond mining, are harder to catch up with than digging ore.

::: diagram dg-rare keys=dg.rare
cap: Figure 8. The supply chain for magnet rare earths and China's share of each stage (IEA, 2024 data). The further downstream, the more concentrated: mining can be done elsewhere, but separation, refining and magnet-making know-how and capacity are mainly in China.
aria: Bar chart: China's share at three stages of magnet rare earths, mining, refining and permanent magnets, at 60%, 91% and about 95%
mine: Mining
refine: Separation and refining
magnet: Permanent magnets
cn: China
rest: Other countries
use: EV motors, wind turbines, electronics
:::

Semiconductors are another case, with the chokepoints held by the United States and its allies. The most advanced chips need extreme-ultraviolet (EUV) lithography machines, which only the Dutch firm ASML can make; see [[why-chips-are-hard#ch6|Why Chips Are Getting Harder to Make, chapter 6]]. Chip-design software, some manufacturing equipment and high-bandwidth memory are also highly concentrated. From October 2022 the United States restricted exports of advanced computing chips and chipmaking equipment to China, and it has revised the rules several times.

::: diagram dg-chips keys=dg.chips
cap: Figure 9. Several chokepoints in the advanced-chip supply chain (schematic, no shares marked). Each link is made by only a few firms; if any link is restricted, the ones after it stop.
aria: Schematic: chip-design software, lithography and other equipment, advanced foundry, high-bandwidth memory and advanced packaging form a chain, each marked with where the concentration lies
eda: Design software
tool: Chipmaking tools
fab: Advanced foundry
hbm: HBM memory
pkg: Advanced packaging
chip: AI chips
w1: A few US firms
w2: EUV: ASML only
w3: Only a few firms
w4: A few firms
:::

The model below is a toy. One country accounts for 90% of world exports of a raw material, and it decides to cut its supplies to other countries by 30%. Other countries' demand, and supply from elsewhere, have almost no elasticity in the short run, but both grow over the long run (new mines, new refineries, recycling, and designs that drop the material).

::: lab k7-model
model.title: Ten years after an export restriction
model.how: Drag the controlling country's share, the cut in supply and "how many years substitution takes", then press Play to see how the price, the controlling country's share of other countries' markets and its export revenue change over time.
ctl.s: Controlling country's original share
ctl.cut: Cut in supply
ctl.T: Years for substitution (time constant)
play: Play ten years
reset: Back to start
read.p1: Price in month 1
read.p: Price now
read.share: Controlling country's share now
read.rev: Controlling country's export revenue now
read.u: (before the restriction = 1)
cv.x: Years →
cv.y: ↑ Price (before the restriction = 1, log scale)
cv.y2: Share
cv.p: Price
cv.share: Controlling country's share
cv.aria: Line chart: after an export restriction, the price and the controlling country's share change over time
say.early: {yr}: the price is {p} times its level before the restriction, and the controlling country's export revenue is {rev} times the original. Short-run buyers cannot do without it, so selling less earns more.
say.mid: {yr}: the price has fallen back to {p} times, the controlling country's share has dropped to {share}, and its export revenue is {rev} times the original. Substitution is under way.
say.late: {yr}: the price is still {p} times the original, but the controlling country's share has fallen to {share} and its export revenue to {rev}, below where it was before the restriction. The weapon is going blunt.
say.none: No cut in supply, so the price is unchanged.
:::

In the default case, in month 1 the price rises to {=k7.p1} times its former level, and the controlling country's export revenue is {=k7.rev1} times the original. This is the other side of chapter 1's point: when demand is inelastic, a higher price brings in more money. As substitution appears, the price falls back to {=k7.p2} times in year 2, and to {=k7.p8} times in year 8. The controlling country's share falls from 90% to {=k7.sh8}, and its export revenue to {=k7.rev8} times the original. Stretch "how many years substitution takes", and the short-run shock hurts more and lasts longer. All these numbers only show the shape; they do not correspond to the price in any real market.

Export controls are often aimed not at making money but at slowing some industry on the other side, so "revenue" is not their only ledger. Supporters argue that the time gained before substitution arrives is itself the benefit. Critics argue that it pushes the other side to build its own capacity faster, and in the long run weakens the controlling party. The model shows both views can hold, depending on how many years substitution takes. That number differs for each product and is hard to know in advance. {.take}

The model treats "other countries" as one market, with no black market and no transshipment, and no change in the price in the controlling country's own market. The shape of the exponential curve for how elasticity rises over time is an assumption. {#limit2 .take}

## Measuring "who pays" {#ch8}

::: strings
toc: Measuring who pays
:::

To see how much of a tariff is passed on to prices, you cannot just look at how much the taxed good rose; you must compare it with untaxed goods and look only at the extra rise. And "how much the import price rose at the border" and "how much the shelf price rose" are two different numbers. {.law}

Suppose a good carries a 25% tariff, and a year later its import price has risen {=p8.ex}. Does that mean pass-through exceeds 100%? Not necessarily. That year everything may have been rising, untaxed goods included. To strip out "prices would have risen anyway", compare with untaxed goods. This comparison is called **difference-in-differences**: the change in the taxed goods minus the change in the untaxed goods.

::: diagram dg-did keys=dg.did
cap: Figure 10. Difference-in-differences. Part of the change in the taxed goods' prices is a rise common to all goods; subtract the change in untaxed goods, and what remains is the effect of the tariff. Schematic.
aria: Schematic: two price lines, taxed goods and untaxed goods; the gap between the two lines after the tariff is the tariff effect
pre: Before tariff
post: After tariff
tr: Taxed goods
ct: Untaxed goods
common: Rise common to all
effect: Tariff effect
:::

**Pass-through** is "price change ÷ change in cost caused by the tariff". There are two levels that are easily confused. **Border pass-through** looks at the import price including the tariff. If foreign sellers do not cut their prices, the price including the tariff rises by the full tariff, a pass-through of 100%, and the burden lies entirely at home (the small-country case of chapter 2). **Retail pass-through** looks at the shelf price. For a retail item, the import cost may be only two or three tenths of the price, the rest being transport, storage, shop rent and labour. If the import cost rises 25%, the shelf price needs to rise only 25% × the import cost's share to count as full pass-through to consumers.

::: lab p8-model
model.title: Estimating pass-through from a simulated dataset
model.how: This is a dataset generated randomly from a seed, not real data: half the goods are untaxed, and the other half carry a 10% or 25% tariff. Set the "true" border pass-through, the common rise in all prices and the share of import cost in the retail price, and see whether the two estimation methods recover it. Press "Resample" for a new set of random numbers.
ctl.beta: True border pass-through
ctl.g: Common rise in all prices
ctl.theta: Share of import cost in retail price
ctl.absorb: Share absorbed by shop profit
ctl.n: Number of goods
resample: Resample
read.naive: Taxed goods only (before vs after)
read.did: Difference-in-differences (border)
read.retail: Difference-in-differences (retail)
read.full: Benchmark for "full pass-through" at retail
cv.x: Tariff ln(1 + τ) →
cv.y: ↑ Log change in price
cv.border: Border price
cv.retail: Retail price
cv.aria: Scatter chart: each good's tariff and price change, with two regression lines
say.main: Looking only at taxed goods counts the common rise as part of the tariff effect, giving {naive}. Difference-in-differences gives {did} (standard error {se}), close to the {beta} you set. The slope at retail is {retail}, {verdict}
say.full: Close to the "full pass-through" benchmark of {full}: consumers paid the whole cost increase.
say.part: Below the "full pass-through" benchmark of {full}: part of the cost was absorbed by shop profits.
say.over: Above the benchmark of {full}: shops raised prices by more than costs rose.
:::

In the default case, the true border pass-through is 100%, the common rise is 3%, and import cost makes up 30% of the retail price. Looking only at taxed goods, the estimated pass-through is {=p8.naive}, the extra being the common rise; difference-in-differences gives {=p8.did}. The retail-level slope is only {=p8.retail}, which looks like "only 30% passed through", but it actually matches the "full pass-through" benchmark for a 30% cost share. **The same set of prices can be described as "30% passed through" or as "fully passed through", depending on the definition.** Chapter 9 shows that part of the disagreement among the 2025 tariff studies comes from exactly this.

Real studies face more problems than this one. Tariffs are not assigned at random (the government may pick goods that were already rising in price), product quality and variety change, exchange rates move at the same time, and foreign sellers may adjust the prices of taxed and untaxed goods together, so that the "untaxed" control group is affected too. {.take}

## Where the frontier is: the evidence as of November 2026 {#ch9}

::: strings
toc: Where the frontier is
:::

Several independent studies agree that most to nearly all of the 2018–19 US tariffs were borne by the US importing side (border pass-through estimates range from 80% to full). The 2025 evidence is still accumulating: border pass-through estimates mostly lie at 80 to 90% or more, while some studies argue that foreign sellers absorbed nearly half. {.law}

Each item below gives its date and source (the links are in the footer and in BRIEF.md). <span class="tag h">Established</span> means several independent studies using different data reach the same conclusion. <span class="tag m">Demonstrated</span> means one or two serious studies support it, but the time span is short and the methods are still debated. <span class="tag l">Claimed by one side</span> means only one party's account, or studies that contradict one another.

### The 2018–19 tariffs {#h.y18 .sub3}

- <span class="tag h">Established</span> Foreign sellers barely cut their prices: the import price including the tariff rose by almost the full tariff. By the end of 2018, the tariffs were costing US consumers and importers an extra US${=f.arwTax} billion a month in tax, plus a deadweight loss of US${=f.arwDwl} billion a month (Amiti, Redding and Weinstein, *Journal of Economic Perspectives*, 2019). {#e1}
- <span class="tag h">Established</span> The US buyers' loss in 2018 was about US${=f.fgLoss} billion (GDP share {=f.fgLossGdp}). After subtracting tariff revenue and domestic producers' gains, the net loss was about US${=f.fgNet} billion ({=f.fgNetGdp} of GDP) (Fajgelbaum, Goldberg, Kennedy and Khandelwal, *Quarterly Journal of Economics*, 2020). This is chapter 3: the transfer is large, and the net loss far smaller. {#e2}
- <span class="tag h">Established</span> Pass-through at the border was nearly complete, while retail prices rose far less, which suggests that retailers' profits absorbed part of the tariff (Cavallo, Gopinath, Neiman and Tang, *AER: Insights*, 2021). {#e3}
- <span class="tag m">Demonstrated</span> Washing machines: the 2018 safeguard tariffs raised washing-machine prices by about {=f.washers}, and untaxed dryers also rose by a similar amount, since the two are often bought together (Flaaen, Hortaçsu and Tintelnot, *American Economic Review*, 2020). {#e4}

### Tariffs since 2025 {#h.y25 .sub3}

- <span class="tag m">Demonstrated</span> The US average effective tariff rate rose from {=f.fk24} in 2024 to {=f.fk25} in December 2025 (measured on duties actually collected, including MFN duties, the Section 201, 232 and 301 tariffs and the IEEPA tariffs still in force at the time), the highest in eighty years; {=f.fkFree} of imports remained duty-free. In the baseline estimate, {=f.fkPt} of the tariff passed through to the tax-inclusive import price paid by US importers. The net welfare effect lies between {=f.fkLo} and {=f.fkHi} of GDP. Whether it is positive or negative depends on whether foreign sellers cut their prices (the terms of trade), and the data are still inconclusive on this point (Fajgelbaum and Khandelwal, *Brookings Papers on Economic Activity*, March 2026). {#e5}
- <span class="tag m">Demonstrated</span> Measured on the tax-inclusive import price, the pass-through rate was {=f.gn18} for the 2018–19 tariffs and {=f.gn25} for 2025. In September 2025 the statutory trade-weighted average tariff rate across all authorities (IEEPA, Section 232, Section 301 and others) was {=f.gnStat}, but only {=f.gnApp} was actually collected (Gopinath and Neiman, NBER Working Paper 34620, 2026). {#e6}
- <span class="tag m">Demonstrated</span> Consumer prices: by February 2026, tariffs had pushed up core goods PCE prices by about {=f.fedGoods}, and core PCE overall by about {=f.fedCore}. About seven months after the tariff changes, the rise in relative prices was consistent with "full pass-through, dollar for dollar" (Federal Reserve FEDS Notes, 2026-04-08). {#e7}
- <span class="tag m">Demonstrated</span> Online prices at five large retailers (data through 1 October 2025): seven months on, retail prices had risen by about {=f.clv} of the applied tariff rate (in the specification that removes pre-tariff trends; about a fifth in the baseline). Setting the full pass-through benchmark by taking import cost as roughly half the retail price, the authors estimate that consumers had by then borne about {=f.clvCons} of the tariff's border cost, with the rest absorbed mostly by US firms (Cavallo, Llamas and Vazquez, version of 30 January 2026). This differs from the Federal Reserve's conclusion in the previous item (consistent with full pass-through after about seven months): the two studies differ in sample, period and the assumed import-cost share, and the model in chapter 8 shows how much that share assumption changes the conclusion. Which is closer to reality is not yet settled. {#e8}
- <span class="tag l">Claimed by one side</span> Foreign sellers absorbed 40–50% of the 2025 tariffs (the preferred estimate: {=f.freund} cents of every dollar of tariff), while the main supplying countries absorbed {=f.frLo}–{=f.frHi} (Freund, CEPR Discussion Paper 21798, 2026). This is the opposite of the finding of Fajgelbaum–Khandelwal and Gopinath–Neiman that foreign sellers cut prices only a little; the author argues the difference comes from how large and small suppliers are treated. Which side is right is not yet settled. {#e9}
- <span class="tag m">Demonstrated</span> Trade diversion: China's share of US imports fell from {=f.cn17} in December 2017 to {=f.cn25} in December 2025 (Fajgelbaum and Khandelwal, 2026). In the same year China's full-year goods trade surplus hit a record, about US${=f.cnSur} trillion, against US${=f.cnSur24} trillion in 2024 (China Customs, 2026-01-14). The bilateral share changed dramatically while China's total surplus did not shrink, which is the pattern of chapters 5 and 6. {#e10}
- <span class="tag h">Established</span> The US current-account deficit in 2025 was US${=f.bea} trillion, or {=f.beaGdp} of GDP, against {=f.bea24} in 2024 (BEA, 2026-03-25). The deficit shrank slightly, but this cannot be attributed directly to tariffs: saving, investment and the dollar exchange rate all changed over the same period. {#e11}

### Law and policy (as of November 2026) {#h.law .sub3}

- <span class="tag h">Established</span> On 20 February 2026 the US Supreme Court ruled 6–3 in *Learning Resources v. Trump* that the International Emergency Economic Powers Act (IEEPA) does not authorise the president to impose tariffs. The government then turned to temporary tariffs under Section 122 of the Trade Act of 1974 (statutory limit of 150 days) and to other authorities such as Sections 232 and 301. How IEEPA tariffs already collected will be refunded is for later proceedings. {#e12}
- <span class="tag l">Claimed by one side</span> Citing Yale Budget Lab figures in an article dated 23 November 2026 by a law firm, the US average effective tariff rate rose from 2.7% in January 2025 to a peak of 22.9%, and fell back to 11.2% in November 2026. I could not read the Budget Lab's original page directly, so treat this number only as an order of magnitude. {#e13}
- <span class="tag h">Established</span> Rare earths: from 4 April 2025, China's Ministry of Commerce and General Administration of Customs put export licensing on seven medium and heavy rare earths: samarium, gadolinium, terbium, dysprosium, lutetium, scandium and yttrium. The wider controls announced on 9 October 2025 were suspended for one year after the China–US meeting in Busan at the end of October 2025; on 9 November 2026 the suspension was extended to 10 January 2027. The April round of licensing was not suspended. {#e14}
- <span class="tag m">Demonstrated</span> The IEA's 2026 report says that, with new US projects and output growth in Malaysia, the share of the largest refining supplier fell from over 90% in 2023 to about {=f.iea25} in 2025. This is an early sign of the blunting of the weapon described in chapter 7, but it is still far from changing the picture. {#e15}
- <span class="tag l">Claimed by one side</span> Chips: from January 2026 the US Department of Commerce moved to case-by-case licensing for exports of chips such as the H200 to China, with conditions including quantity caps. In late November 2026 Nvidia said it had stopped shipping H200s to China, while the US Treasury Secretary said no further restrictions were needed. The accounts differ, and policy is still changing. {#e16}

This chapter reaches no verdict on the merit of any policy. The evidence can answer "where does the burden fall" but not "is it worth it". Supporters of tariffs and export controls often put industrial security, bargaining leverage or national security first, and whether those aims are met, and at what price, lies outside the scope of these price studies. {.take}

## Closing: five questions to ask when you read tariff news {#ch10}

::: strings
toc: Closing: five questions
:::

Who hands the tariff money to customs and who bears its cost are two different questions. The next time you read tariff news, ask these five in order. {.law}

{.qs}
1. **Does the other side have somewhere else to sell?** The easier it is for foreign sellers to sell to others, the less they cut prices, and the more of the burden falls on domestic buyers (chapters 1–2). {#q1}
2. **Which price is being talked about?** The border import price including the tariff, the wholesale price and the shelf price are three different pass-through figures. A small rise on the shelf does not mean consumers didn't pay (chapter 8). {#q2}
3. **Is the ledger complete?** Buyers' losses, domestic producers' gains and government revenue must be added together. A large country must also count the share paid by foreign sellers, and the loss of its own exports after the other side retaliates (chapters 3 and 6). {#q3}
4. **Did saving or investment change?** If not, the total deficit is unlikely to shrink because of a tariff; what changes is whom the country runs its deficit with (chapters 5–6). {#q4}
5. **How long until substitution?** The effects of both export controls and tariffs change over time. Short-run elasticity is small and the shock large; long-run elasticity is large and the shock is absorbed (chapters 1 and 7). {#q5}

These five questions will not tell you whether a given tariff should be imposed, but they can help you tell which part of a news story is about which fact. {#end}

::: footer
Sources: D. Ricardo, *On the Principles of Political Economy and Taxation* (1817), chapter 7; Amiti, Redding and Weinstein (2019), *Journal of Economic Perspectives* 33(4); Fajgelbaum, Goldberg, Kennedy and Khandelwal (2020), *Quarterly Journal of Economics* 135(1); Cavallo, Gopinath, Neiman and Tang (2021), *AER: Insights* 3(1); Flaaen, Hortaçsu and Tintelnot (2020), *American Economic Review* 110(7); Acemoglu, Autor, Dorn, Hanson and Price (2016), *Journal of Labor Economics* 34(S1); Fajgelbaum and Khandelwal (2026), *Brookings Papers on Economic Activity* (March 2026 conference draft); Gopinath and Neiman (2026), NBER w34620; Fajgelbaum, Goldberg, Kennedy, Khandelwal and Taglioni (2024), *AER: Insights* 6(2); Minton, Ray and Somale (2026-04-08), FEDS Notes; Cavallo, Llamas and Vazquez (2026-01-30), *Tracking the Short-Run Price Impact of U.S. Tariffs*; Freund (2026), CEPR DP21798; BEA international transactions quarterly release (2026-03-25); China Customs full-year import and export data for 2025 (2026-01-14); IEA rare-earth report and 2026 Global Critical Minerals Outlook; IMF blog "Taming the Currency Hype" (2019-08-21); China Ministry of Commerce and General Administration of Customs, Announcement No. 18 of 2025. The links and verification status of each item are in BRIEF.md, in this page's folder.

Models: constant-elasticity demand and supply tariff incidence (exact solution); linear partial-equilibrium welfare analysis of a tariff and the optimal tariff; Ricardo's two-country, two-good model (Cobb–Douglas preferences); the national accounts identity S − I = CA and exchange-rate adjustment using the IMF coefficient; a CES (Armington) model of purchases from two suppliers; a symmetric two-country tariff game; an export restriction with elasticity rising over time; a seeded simulated panel and difference-in-differences. All models are simplified teaching models.

This essay was written by an AI (Claude). It records only models and evidence, expresses no position on any policy, and is not investment advice.
:::
