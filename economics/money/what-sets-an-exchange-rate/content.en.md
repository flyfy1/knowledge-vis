---
lang: en
title: What Sets an Exchange Rate · A Hands-On Essay
desc: Why does the renminbi rise and fall, and why is the dollar so strong? Starting from "an exchange rate is a price", the essay runs through the Big Mac index and purchasing-power parity, the real exchange rate, interest parity and forwards, exchange-rate overshooting, the carry trade and its crashes, the impossible trinity, defending a peg with reserves, foreign-currency debt and the renminbi's central parity, and reaches why the dollar dominates and the evidence on "de-dollarisation" at the end of 2026. Twelve models you can drag, nine static diagrams, and every frontier fact dated and sourced.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pp: {v} percentage points
u.month: Month {v}
u.months: {v} months
u.days: {v} days
u.none: —
u.bn: {v} hundred million USD
:::

# What Sets an Exchange Rate {#hero}

::: strings
kicker: Economics · Money · A hands-on essay
:::

Why did the renminbi one moment break 7 and then climb back again?<br>Why has the dollar stayed the dollar? {.sub}

There are three kinds of talk in exchange-rate news. One says "the central bank is steering it", one says "the market sets it", and one says "the United States is manipulating it". This essay puts them back on the same chart: **an exchange rate is a price. Who is buying and selling, why they are doing it, and who can step in and change supply and demand together decide where it comes to rest.** Below are thirteen chapters and twelve models you can drag. The first few chapters cover the long-run anchor (purchasing-power parity) and the short-run pulls (interest-rate differences, overshooting, the carry trade). The middle chapters cover what a country can and cannot do to its exchange rate, and why depreciation turns into a crisis when you owe debt in foreign currency. The last chapters cover why the dollar dominates, and the evidence on "de-dollarisation" at the end of 2026. {.lead}

The models are simplified toys, used only to make the mechanisms clear. Wherever a parameter was chosen to make a chart look good, the model says so next to it. Real figures are dated and sourced, and collected at the end of the page and in the BRIEF.md in this page's directory. Exchange-rate policy and the dollar's status are politically contested, so this essay sets out models and evidence and takes no side. **This page does not forecast exchange rates, and it is not investment or currency-exchange advice.** For how interest rates move asset prices, see [[why-one-rate-moves-everything]]; for where money itself comes from, see [[where-money-comes-from]]; for the other half of the trade-deficit and tariff story, see the long read [[who-pays-a-tariff|"Who Pays a Tariff"]]. {.note}

## Exchange rates are a price {#ch1}

::: strings
toc: Exchange rates are a price
:::

An exchange rate is one currency's price in another currency. Like any price, it is set by how much buyers and sellers want to trade; if the central bank wants it to stop somewhere, it has to step in as a buyer or seller itself. {.law}

Start with the quoting direction, which is the most common source of misreading in exchange-rate news. "US$1 = 6.66 yuan" means one dollar buys 6.66 renminbi. When this number **falls**, you need fewer yuan to buy a dollar, which is **renminbi appreciation** and dollar depreciation; a rise means the reverse. So "the renminbi breaks 7" means it takes more than 7 yuan to buy a dollar: the renminbi has weakened. The yen is quoted the same way (how many yen one dollar buys), while the euro and the pound are quoted the other way round, as dollars per euro or per pound.

Exchange rates are moved by three clocks running at different speeds. **Measured in days, interest differentials**: when interest rates in the two countries change, money flows within hours toward the higher-yielding side, and forward prices are rewritten on the spot (chapters 4 to 6; the derivation is in [[why-one-rate-moves-everything#ch9|Why One Central-Bank Rate Moves the Price of Everything, chapter 9]]). **Measured in years, flows of money and trade**: surpluses, deficits, and who holds the extra foreign currency (this chapter; for saving, investment and the current account, and for the part of a tariff that the exchange rate offsets, see the long read [[who-pays-a-tariff#ch5|"Who Pays a Tariff", chapter 5]] and [[who-pays-a-tariff#ch6|chapter 6]]). **Measured in decades, prices in the two countries**: the same goods should cost about the same in both, and a gap takes years to close by half (chapters 2 and 3; for the introduction see [[where-money-comes-from#ch9|Where Money Comes From, chapter 9]]; for why rich countries look expensive, see [[how-an-economy-is-measured#ch5|How an Economy Is Measured, chapter 5]]).

Who is buying and selling dollars? In the onshore and offshore Chinese FX markets, the ones selling dollars and buying back renminbi are mainly exporters who receive dollar payments (*settling export proceeds*), foreign investors who bring dollars in to buy stocks and bonds, and foreign companies investing in China. The ones buying dollars are importers who must pay in dollars (*buying FX*), people studying or travelling abroad, and Chinese companies and individuals investing overseas. The central bank and a few large state-owned banks can act on either side. The exchange rate is the price at which these trades happen to match at a given moment.

::: diagram dg-flows keys=dg.flows
cap: Figure 1. Who sells dollars and who buys them in the onshore and offshore FX market (schematic). The left side swaps dollars for renminbi, the right side swaps renminbi for dollars, and the price at which they meet in the middle is the exchange rate. The central bank can stand on either side: buying dollars raises reserves; selling dollars lowers them.
aria: Diagram: exporters converting and foreign capital inflow on the left sell dollars; importers buying FX and capital outflow on the right buy dollars; in the middle the FX market and the exchange rate; below, the central bank, which can act on either side
sell: Sell dollars, receive renminbi
buy: Buy dollars, pay renminbi
s1: Exporters convert
s2: Foreign investors buy
b1: Importers buy FX
b2: Travel, study, invest abroad
mk: FX market
rate: Exchange rate: yuan per dollar
cb: Buy dollars → reserves up; sell → down
:::

::: lab ch1-model
model.title: Supply and demand in one FX market
model.how: The horizontal axis is the dollars traded in one month; the vertical axis is the exchange rate (how many yuan one dollar buys). The cyan line is the supply of dollars, the gold line is the demand for dollars, and where they cross is the month's exchange rate. Drag "share of export proceeds converted" to see how the rate changes when exporters sell fewer dollars; drag capital outflow; then let the central bank buy or sell dollars and watch reserves and the rate move together. Exports of 300 and imports of 220 (in billions of dollars a month) are fixed, illustrative numbers.
model.aria: Supply and demand curves for dollars; where they cross gives the exchange rate; readouts are the rate, the current-account balance, net private capital outflow and the change in reserves
leg.s: Dollar supply (exporter conversions + foreign inflows)
leg.d: Dollar demand (FX purchases + capital outflow + central bank purchases)
ctl.k: Share of export proceeds converted
ctl.f: Capital outflow (billions of dollars a month)
ctl.g: Central bank purchases of dollars (negative means selling)
read.s: Exchange rate (yuan per dollar)
read.ca: Current-account surplus (exports − imports)
read.priv: Net private capital outflow (including dollars not converted)
read.res: Change in reserves (= central bank purchases)
cv.x: Dollars traded (billions a month) →
cv.y: Yuan per dollar
say.base: Exporters convert {k}% of their dollar receipts, and the rate settles at *{s}*. The surplus of {ca} all turns into private holdings of foreign assets (including the {kept} not converted), and reserves do not change.
say.buy: The central bank buys {g} a month, and the rate settles at *{s}*, {dev} weaker than if it did nothing. Of the surplus of {ca}, {g} becomes the country's FX reserves, and private holders keep only {priv}.
say.sell: The central bank sells {g} a month, and the rate settles at *{s}*, {dev} stronger than if it did nothing. The cost is reserves falling by {g} a month, and private holdings of foreign assets rising by {priv}, more than the surplus.
:::

With the default settings, exporters convert 80% of their receipts, and the rate settles at {=ch1.sBase}. Drag the conversion share to 100% and the renminbi rises to {=ch1.sAll}; drag it to 60% and the renminbi falls to {=ch1.sLow}. **The same trade surplus can produce very different exchange rates**: exporters who keep their dollars in accounts or overseas are, in effect, not selling dollars, so the renminbi cannot strengthen. Now set conversion back to 100% and have the central bank buy 60 billion dollars a month: the rate returns to {=ch1.sBuy}, while reserves grow by 60 billion a month. This is how the central bank "changes the price by buying and selling". It does not need to order anyone around; it only needs to be willing to hold the other currency.

The readouts obey one identity that always holds: **current-account surplus = net private capital outflow + increase in reserves**. A country that sells more to the rest of the world than it buys must hold the extra foreign currency: either private holders keep it (exporters' dollar deposits, overseas investment), or the central bank does (FX reserves). This is the accounting identity of the balance of payments. Its other face is saving minus investment equals the current account (S − I = CA), which this site covers in the long read [[who-pays-a-tariff#ch5|"Who Pays a Tariff", chapter 5]], so it is not repeated here. The identity does not say which is cause and which is effect: a surplus can push the exchange rate, and the exchange rate can in turn change the surplus.

The model's supply and demand curves are straight lines with fixed slopes, and it covers only one month. It does not answer a key question: why would exporters want to sell and investors want to come? That depends on two things: how much the same goods cost in each country (the next two chapters), and which currency's deposits pay more interest (chapters 4 to 6). {.take}

## A hamburger as a long-run anchor: the Big Mac index {#ch2}

::: strings
toc: A hamburger as a long-run anchor: the Big Mac index
:::

In the long run, the same goods should cost about the same in two countries; this is called purchasing-power parity. In real data it is a very rough anchor: the exchange rate broadly follows it, but within any one country the gap is often tens of percent, and poor countries are systematically cheaper. {.law}

The logic of purchasing-power parity (PPP), and the evidence that a gap takes years to close by half, was explained with a hamburger in [[where-money-comes-from#ch9|Where Money Comes From, chapter 9]]. This chapter switches to real data. Since 1986 *The Economist* has collected the price of the McDonald's Big Mac in each country twice a year, and publishes it on GitHub. In the July 2026 round a Big Mac cost US$6.22 in the United States and 26.5 yuan in China. If PPP held, one dollar should buy 26.5 ÷ 6.22 ≈ {=ch2.cnPpp} yuan; this is called the **implied PPP exchange rate**. The market rate at the time was {=ch2.cnEx}. At the market rate, a Chinese Big Mac costs only {=ch2.cnUsd} dollars, {=ch2.cnRaw}% cheaper than in the United States. *The Economist* calls this "the renminbi is undervalued by {=ch2.cnRaw}%".

::: diagram dg-ppp keys=dg.ppp
cap: Figure 2. How the Big Mac index is computed (China and the United States, July 2026). Dividing the two countries' prices gives the exchange rate at which a hamburger costs the same; the gap between that and the market rate is what the index calls undervaluation or overvaluation.
aria: Diagram: US price 6.22 dollars, China 26.5 yuan; dividing gives the implied exchange rate; comparing it with the market rate gives the percentage under- or overvaluation
us: US price
cn: China's price
imp: Implied PPP exchange rate
mkt: Market exchange rate
gap: Cheaper at market rate
:::

::: lab ch2-model
model.title: Big Macs in 53 economies, July 2026
model.how: Each dot is a country or territory (excluding the United States itself), marked with a three-letter code. First view: the horizontal axis is the implied PPP exchange rate, the vertical axis the market exchange rate, both on logarithmic scales; a point on the grey diagonal means the exchange rate makes the burger cost the same. Second view: the horizontal axis is GDP per person, the vertical axis is the burger's price in dollars at the market rate, and the gold line is a straight-line fit to these points. Pick an economy to read its figures.
model.aria: Big Mac price scatter: implied PPP exchange rate against market rate, or GDP per person against dollar price
ctl.view: View
view.ppp: Implied vs market exchange rate
view.gdp: GDP per person vs dollar price
ctl.c: Economy
c.CHN: China
c.JPN: Japan
c.CHE: Switzerland
c.IND: India
c.EUZ: Euro area
c.GBR: United Kingdom
read.local: Local price
read.ppp: Implied PPP exchange rate (1 dollar buys)
read.ex: Market exchange rate (1 dollar buys)
read.raw: At the market rate: dearer than the US (+) or cheaper (−)
read.adj: Adjusted for income per person
cv.ppp: Implied PPP exchange rate (log) →
cv.ex: Market exchange rate (log)
cv.gdp: GDP per person (dollars) →
cv.usd: Big Mac price in dollars
cv.k: {v}k
say.under: The Big Mac in {c} is *{usd} dollars* at the market rate, {raw}% cheaper than the US price of 6.22 dollars. Adjusted for income per person, the gap is {adj}%: {why}
say.over: The Big Mac in {c} is *{usd} dollars* at the market rate, {raw}% dearer than in the US. Adjusted for income per person it is {adj}%: {why}
why.rich: It is poorer than the United States, so it should be somewhat cheaper to begin with; adjusted, the gap is smaller.
why.poor: It is even dearer than the fitted line predicts; adjusted, the gap is larger instead.
why.cheap: Even after adjustment it is clearly cheaper.
:::

Take the first view first. Almost all 53 points sit close to the diagonal: regressing the logarithm of the implied rate on the logarithm of the market rate gives a slope of {=ch2.logSlope} and an R² of {=ch2.logR2}. So **on the scale of "one dollar buys 0.3 or 90,000", PPP is very accurate**: an Argentine Big Mac costs 8,700 pesos, and its exchange rate is a little over a thousand pesos to the dollar, so price levels and exchange rates move together. But look closer: {=ch2.under} of the 53 economies have a Big Mac cheaper than in the United States, with the gap running from Switzerland, which is {=ch2.cheRaw}% dearer, to India, which is {=ch2.indRaw}% cheaper.

Why are most places' burgers cheaper than in the United States, and cheaper the poorer they are? The price of a Big Mac includes beef and flour, which can be traded across borders, and rent and shop wages, which cannot. Poor countries have low wages, so their untradeable parts are cheap, and their burgers are cheaper even when the exchange rate is "right". This is the **Balassa–Samuelson effect** (Balassa 1964, Samuelson 1964; for how it affects comparisons of GDP across countries, see [[how-an-economy-is-measured#ch5|How an Economy Is Measured, chapter 5]]). Switch to the second view: among the {=ch2.nRich} economies with GDP per person above US$40,000, the median dollar price of a burger is {=ch2.richMed} dollars; among the {=ch2.nPoor} with less than US$15,000, the median is {=ch2.poorMed} dollars.

But the fitted line is not steep, and the points are scattered: each extra US$10,000 of GDP per person adds on average only {=ch2.slope10k} dollars to the price of a burger, and R² is only {=ch2.r2}. In other words, **income per person explains only a small part of the differences in burger prices across countries**. The rest comes from taxes, competition, tastes, McDonald's local pricing strategy, and the exchange-rate misalignment itself. Adjusted by this line, the renminbi's undervaluation shrinks from {=ch2.cnRaw}% to {=ch2.cnAdj}% (*The Economist*'s own adjusted version uses a slightly different sample and method, and gives 23.8%). Even after adjustment Japan remains {=ch2.jpnAdj}% cheaper, which is the same phenomenon as the "real depreciation" of the yen over many years, covered in the next chapter.

The Big Mac index is a teaching tool, not a forecaster of exchange rates: one good, one company's pricing, one moment. A more formal comparison uses the World Bank's International Comparison Program (ICP), with prices of thousands of goods; it reaches the same direction (poor countries have low price levels), though the numbers differ. The fit in this page is an ordinary least-squares regression on this one data set, not *The Economist*'s official adjusted figure. {.take}

## Real exchange rates: a currency can get cheaper with its nominal rate unchanged {#ch3}

::: strings
toc: Real exchange rates: a currency can get cheaper with its nominal rate unchanged
:::

Whether a currency is "expensive" internationally has to be judged by the exchange rate and the two countries' prices together. The nominal exchange rate can stand still, but if domestic prices rise more slowly than abroad, the currency is in effect getting cheaper. {.law}

The Big Mac comparison in the last chapter was really computing the **real exchange rate**: the ratio of two countries' prices, expressed in one currency. Written as a formula, the real exchange rate of the renminbi against the dollar is:

q = P<sub>China</sub> ÷ (S × P<sub>US</sub>),  where S: yuan per dollar {#eq .eq tag=div}

When q rises, Chinese goods have become dearer in dollar terms (a real appreciation), making exports harder and imports easier; when q falls, the reverse. The nominal rate S is only one term in it. If S stays unchanged for three years, but US prices rise 3% a year while Chinese prices do not rise, q falls.

::: diagram dg-real keys=dg.real
cap: Figure 3. The three parts of the real exchange rate (schematic). Change the nominal exchange rate, domestic prices or foreign prices, and the relative price of the same basket of goods in the two countries changes. Trading partners look at that last ratio.
aria: Diagram: three inputs, the nominal exchange rate S, Chinese prices and US prices, combine into the real exchange rate; arrows show which way each one makes the renminbi appreciate or depreciate in real terms
s: Nominal exchange rate S
pcn: China's prices
pus: US prices
q: Real exchange rate q
up: Rises → renminbi really appreciates
dn: Rises → renminbi really depreciates
:::

::: lab ch3-model
model.title: Nominal unchanged, real moving
model.how: Set the renminbi's nominal appreciation against the dollar, each country's inflation per year and the number of years, and see how far the renminbi's real exchange rate moves. The gold line is the real exchange rate (start = 100); the cyan dashed line is the nominal rate. The readout "nominal appreciation needed to keep the real rate unchanged" is the nominal rise that makes the two lines end at the same point.
model.aria: Line chart of the renminbi's real and nominal exchange rates over the years
ctl.a: Renminbi nominal appreciation (over the whole period)
ctl.cn: China's inflation per year
ctl.us: US inflation per year
ctl.n: Years
leg.q: Real exchange rate (start 100)
leg.s: Nominal exchange rate (start 100)
read.q: Change in the renminbi's real exchange rate
read.be: Nominal appreciation needed to keep the real rate unchanged
cv.x: Year →
cv.y: Start = 100
say.down: After {n} years, the renminbi has *really depreciated {q}%*: the nominal rate moved {a}%, but China's prices rose {d} percentage points a year less than US prices, and that offset it.
say.up: After {n} years, the renminbi has *really appreciated {q}%*.
say.flat: The nominal change exactly offset the inflation gap between the two countries, so the real exchange rate barely moved.
:::

With the default settings, the nominal rate is unchanged for three years, China's inflation is 0% and the US's is 3%, and the renminbi really depreciates {=ch3.qDef}%. To keep the real rate unchanged, the renminbi would have to appreciate nominally by {=ch3.beDef}%. This example is not invented: from 2023 to 2025, China's consumer price inflation was mostly near zero, clearly below the US, and even though the renminbi barely moved in nominal terms, its real effective exchange rate kept falling (the China Foreign Exchange Trade System and the Bank for International Settlements both publish real effective exchange rates monthly).

The yen is a more extreme case. From 2021 to 2024 the yen fell sharply against the dollar in nominal terms, and Japanese inflation stayed below US inflation for a long time. Together these pushed the yen's real effective exchange rate, compiled by the Bank for International Settlements, to its lowest level since 1970 in 2024 (BIS data, as reported by several media in 2024). This is why Japan's burger is still {=ch2.jpnAdj}% cheaper even after the adjustment in the previous chapter.

**The real effective exchange rate** is a weighted average over a basket of trading partners, and it reflects competitiveness better than looking at the dollar alone. But it is sensitive to the choice of price index (consumer prices, producer prices or unit labour costs), and figures from different institutions can differ by several percentage points. {.take}

## Interest parity: the forward rate is calculated {#ch4}

::: strings
toc: Interest parity: the forward rate is calculated
:::

A one-year forward rate is not guessed; it is calculated from the interest-rate gap between two countries: the currency with the higher interest rate has the cheaper forward price. But a forward rate does not predict the spot rate one year later. {.law}

An exporter who will receive dollars in half a year, and wants to lock in today the price at which they will be converted into renminbi, will go to a bank for a **forward contract**. How does the bank arrive at the forward rate it quotes? The bank can borrow dollars today, convert them at once into renminbi and deposit those; in half a year it repays the dollar loan with the dollars it receives. The bank's position then carries no exchange-rate risk, so the forward price it can quote is determined by the interest rates on the two currencies:

F = S × (1 + i<sub>RMB</sub> × τ) ÷ (1 + i<sub>USD</sub> × τ),  where τ: term (years) {#eq .eq tag=div}

This is **covered interest parity** (CIP). Why it holds, why its sibling, uncovered interest parity (UIP), often fails in the data, and why CIP itself has deviated since 2008, are covered with a full derivation and a model in [[why-one-rate-moves-everything#ch9|Why One Central-Bank Rate Moves the Price of Everything, chapter 9]]. This chapter uses it for one purpose only: to see why the dollar-renminbi forward at the end of 2026 is "cheaper" than the spot rate.

::: diagram dg-cip keys=dg.cip
cap: Figure 4. Two routes for the same renminbi (schematic). Top: deposit renminbi for a year. Bottom: convert today into dollars, deposit the dollars for a year, and lock in with a forward contract the price at which they convert back into renminbi a year later. Both routes are riskless and must end with the same amount, which pins down the forward rate.
aria: Diagram: today's renminbi goes by two routes to renminbi a year later: one a renminbi deposit, the other converting into dollars, depositing them, and converting back at a forward rate
now: Today: renminbi
later: One year later: renminbi
p1: Deposit renminbi at rate i_RMB
p2a: Convert at spot S into dollars
p2b: Deposit dollars at rate i_USD
p2c: Convert back at forward F
eq: Same end point ⇒ F is set by the interest gap
:::

::: lab ch4-model
model.title: The dollar-renminbi forward quote
model.how: Drag the spot rate and the interest rates on the two currencies, choose a term, and watch the forward rate and the "forward points". The gold line is the forward rate for each term; the grey dashed line is the spot. Defaults are of the order of November 2026: spot about 6.66, the Federal Reserve's policy range 3.75%–4.00% at its midpoint 3.875%, and the People's Bank of China's 7-day reverse repo rate 1.40%. Actual forward quotes use interbank market rates and differ slightly.
model.aria: Curve of the dollar-renminbi forward rate against term, with the spot rate
ctl.s: Spot (yuan per dollar)
ctl.u: Dollar interest rate
ctl.c: Renminbi interest rate
ctl.t: Term
t.1: 1 month
t.3: 3 months
t.6: 6 months
t.12: 1 year
read.f: Forward rate
read.pts: Forward points (1 point = 0.0001)
read.prem: Forward versus spot, annualised
read.h: Annualised return from a dollar deposit with the exchange rate locked
cv.x: Term (months) →
cv.y: Yuan per dollar
say.disc: The dollar rate is {d} percentage points above the renminbi rate, so over {t} the dollar is cheaper forward: *{f}*, {pts} points below spot. A dollar deposit with the rate locked earns {h}% a year, exactly the renminbi rate: the forward price takes the interest gap.
say.prem: The renminbi rate is {d} percentage points above the dollar rate, so the forward dollar is dearer: *{f}*, {pts} points above spot. A locked dollar deposit earns {h}% a year, again exactly the renminbi rate.
say.zero: The two rates are equal, so the forward equals spot; locking the rate neither gains nor loses.
:::

At the default values, the one-year forward is {=ch4.f12}, {=ch4.pts12} points below the spot of 6.66, an annualised discount of about {=ch4.prem12}%. This forward discount on the dollar gives different answers to two kinds of people. For an exporter holding dollar receipts, the forward conversion price is worse than today's, so many exporters prefer to hold the dollars and earn dollar interest. For an individual who wants to "deposit in dollars and collect the interest gap", the return after locking the rate is {=ch4.hedged}%, the same as a renminbi deposit; the extra interest is taken by the forward price. To keep the {=ch4.diff} percentage points, you must leave the rate unlocked and bear the risk that the dollar falls over the year.

So can someone who does not lock the rate, on average, earn that interest gap? If UIP held, a high-interest currency would on average depreciate by the gap, and nothing would be earned. The usual answer from the data is that on average some of it is earned, but the distribution of returns is very lopsided. This is the carry trade of chapter 6. Before that, look at what happens to the spot rate at the moment the interest gap changes: the overshooting of the next chapter.

The formula uses simple interest, ignores bid–ask spreads, and leaves out the "cross-currency basis" that has been common since 2008 (when dollar funding is tight, the return on a locked dollar deposit can run slightly above or below what CIP gives). The policy rates are only of the right order of magnitude; they are not inputs taken from banks' actual quotes. {.take}

## Overshooting: why the exchange rate jumps past its mark first {#ch5}

::: strings
toc: Overshooting: why the exchange rate jumps past its mark first
:::

Prices adjust slowly, and exchange rates adjust quickly. When a monetary-policy change lands, the exchange rate can first jump past its long-run end point and then drift back: short-run swings are bigger than long-run changes, and that does not necessarily mean the market is irrational. {.law}

Suppose the central bank suddenly and permanently raises the money stock by 5%. In the long run, prices and the exchange rate both rise by 5% too (the PPP logic of chapter 2, and the link between money and prices covered in [[where-money-comes-from#ch4|Where Money Comes From, chapter 4]]). But prices do not rise 5% the next day: menus must be reprinted and contracts resigned, and it takes several quarters for prices to catch up. While prices have not moved, the extra money can only push interest rates down, so that people are willing to hold it. Once the domestic rate falls below the foreign one, by the UIP of chapter 4 the domestic currency must **appreciate** later, to compensate for the interest it pays less.

Put the two together and there is a conclusion: the domestic currency must depreciate 5% in the long run and appreciate steadily on the way there, so it must **first depreciate by more than 5%**. This is Dornbusch's (1976) **exchange-rate overshooting**. In formulas, if prices approach their long-run level at speed θ per year, and money demand's sensitivity to the interest rate is λ:

Interest rate falls at once = Δm ÷ λ<br>Exchange rate depreciates at once = Δm × (1 + 1/(λθ)),  long-run depreciation = Δm {#eq .eq tag=div}

::: lab ch5-model
model.title: After a monetary expansion, the exchange rate and prices move at different speeds
model.how: In year 0 the central bank permanently raises the money stock by Δm. The gold line is the exchange rate (domestic depreciation as positive, start 0), the cyan line is prices, and the grey dashed lines mark their long-run end points. Drag the speed of price adjustment θ: the larger θ, the faster prices catch up and the smaller the overshoot; at a very large θ the exchange rate jumps to its end point in one step. λ is the sensitivity of money demand to the interest rate. The parameters are illustrative orders of magnitude.
model.aria: Paths of the exchange rate and prices over time after a monetary expansion; the exchange rate passes its long-run level before falling back
ctl.m: Increase in money stock Δm
ctl.l: Sensitivity of money demand to the interest rate λ (years)
ctl.t: Speed of price adjustment θ (per year)
leg.s: Exchange rate (domestic depreciation, %)
leg.p: Prices (%)
leg.bar: Long-run end point
read.jump: Exchange rate depreciates at once
read.long: Long-run depreciation
read.i: Change in the domestic interest rate at once
read.half: Years for the overshoot to fall back by half
cv.x: Year →
cv.y: % relative to start
say.over: Money stock up {m}%, the exchange rate *depreciates {j}% at once*, which is {o} percentage points more than the long-run {m}%; the domestic interest rate falls {i} percentage points, and afterwards the exchange rate drifts back up each year as the interest gap closes; the overshoot takes {h} years to fall back by half.
say.fast: Prices adjust very fast (θ = {t}), the exchange rate depreciates {j}% at once, almost jumping to the long-run end point of {m}%; the overshoot is very small.
:::

The default settings are a 5% increase in the money stock, λ = 2 years and θ = 0.5 a year. The exchange rate depreciates {=ch5.jumpDef}% at once, twice the long-run 5% depreciation; the domestic interest rate falls {=ch5.iDef} percentage points; and half of the overshoot falls back in {=ch5.halfDef} years. Drag θ to 5 a year, and the immediate depreciation is only {=ch5.jumpFast}%. This is the same logic as the "domestic currency depreciates at once by Δ × H under floating rates" in the impossible-trinity model of chapter 7: the longer the interest gap is expected to last, the further the exchange rate must jump first.

Overshooting explains a puzzle: short-run swings in exchange rates are much larger than the swings in the two countries' prices and interest rates (Rogoff's 2002 survey). But the empirical evidence is not clean. Eichenbaum and Evans (1995) found that after a US monetary tightening the dollar often took a year or two to reach its peak, rather than jumping straight to it; this is called "delayed overshooting", and later studies link it to what people expect about how long the policy will last. Expectations are the key here: if people believe the central bank will hold to its inflation target, the long-run end point of prices is more certain, and the exchange rate jumps less (on how inflation expectations are anchored, see the long read on inflation and inflation expectations in this series, [[what-makes-prices-rise#ch4|What Makes Prices Rise, and Fall]]). For how the domestic rate itself is set, see the rate corridor in [[why-one-rate-moves-everything#ch5|Why One Central-Bank Rate Moves the Price of Everything, chapter 5]] and the Taylor rule in [[why-one-rate-moves-everything#ch6|chapter 6]].

The model is a fully foreseen linear version: a one-off, permanent monetary shock, foreign rates unchanged, no risk premium, and output fixed. {.take}

## Carry trade: picking up coins in front of a steamroller {#ch6}

::: strings
toc: Carry trade: picking up coins in front of a steamroller
:::

Borrow the low-interest currency and buy the high-interest one: most months you collect a small interest gap, but one reverse move can wipe out several years of it. With leverage, the "average return" and "what most people actually get" drift far apart. {.law}

Summer 2024 is a textbook example. At that time the Federal Reserve's policy rate was 5.25%–5.50% while the Bank of Japan was at almost zero, a gap of about {=ch6.ykCarry} percentage points. Borrow yen, convert into dollar assets, and you earned that gap each year doing nothing, while the yen kept falling, so the loans became cheaper to repay the longer you held them. In early July 2024, one dollar at one point bought about {=ch6.ykHi} yen. On 31 July the Bank of Japan raised its rate to 0.25%, and on 2 August the US jobs data came in weaker than expected. Those who had borrowed yen began to close their positions together: they had to buy back yen to repay, the yen rose, and the rise forced more people to close. On 5 August the Nikkei 225 fell {=ch6.nikkei}% in one day, and the dollar fell intraday to about {=ch6.ykLo} yen. From the peak, the dollar had fallen about {=ch6.ykMove}% against the yen. The Bank for International Settlements (BIS) later estimated that, before the episode, yen-funded carry positions were about 40 trillion yen (about 250 billion dollars), and said this figure was very likely an underestimate.

What did that {=ch6.ykMove}% mean for a carry trade run with 5× leverage? It cost {=ch6.ykLoss5}% of the capital. Leverage scales the carry too: at 5×, the {=ch6.ykCarry}-point rate gap earns about {=ch6.ykCarry5}% of capital a year, so winning back the {=ch6.ykLoss5}% takes {=ch6.ykYears} years (the same holds without leverage: a {=ch6.ykMove}% currency loss equals {=ch6.ykYears} years of the rate gap), and the loss took about a month.

::: diagram dg-carry keys=dg.carry
cap: Figure 5. The shape of carry-trade returns (schematic). Most months it climbs a small step (the interest gap); once in a while a reverse move drops it by a large amount. The average is positive, but the distribution is skewed: there are many profitable months, yet the largest losses are the biggest of all.
aria: Diagram: a wealth curve that climbs slowly in steps, with two sudden large drops in the middle
up: Small step each month: the interest gap
crash: Occasionally: the funding currency surges
:::

::: lab ch6-model
model.title: Ten years of carry: 2,000 possible histories
model.how: Borrow the low-interest currency, buy the high-interest one, and settle monthly for ten years. Each month the exchange rate moves randomly (8% a year), and each year there is some chance of a "crash", in which the funding currency suddenly appreciates. The upper chart shows the distribution of wealth after ten years across 2,000 paths (start 1, logarithmic horizontal axis); the red cell marks the paths that were forced to close and lost all their capital. The lower chart shows one of those paths. All parameters are illustrative orders of magnitude, not estimates.
model.aria: Ten-year end-value distribution for 2,000 simulated carry-trade paths, and one sample path
ctl.d: Interest gap (per year)
ctl.l: Leverage
ctl.p: Probability of a crash each year
ctl.c: Size of a crash
read.med: Annualised return on the median path
read.mean: Annualised return on average wealth
read.lose: Paths that lose money after ten years
read.wipe: Paths forced to close at zero
read.be: Gap needed to break even (probability × size)
cv.x: Wealth after ten years (start 1, log) →
cv.y: Number of paths
cv.t: One path: years →
cv.wiped: Wiped out
say.safe: A gap of {d}% is larger than the {be}% needed to break even, with {l}× leverage: average wealth grows {mean}% a year and the median path *{med}%* a year, but {lose}% of paths still lose money after ten years.
say.skew: With {l}× leverage, average wealth grows {mean}% a year, which looks fine. But the median path grows only *{med}%* a year, {lose}% of paths lose money, and {wipe}% are forced to close. The average is pulled up by a few lucky paths.
say.ruin: A gap of {d}% is not enough to pay for the crash risk (break-even needs {be}%): both the average and the median are losing, the median path grows *{med}%* a year, and {wipe}% of paths are forced to close.
:::

The default settings are a gap of 4%, 3× leverage, and a 10% yearly chance of a 15% crash. The average loss per year from crashes is 10% × 15% = {=ch6.beDef}%, less than the gap, so on average the trade does make money: average wealth grows {=ch6.meanDef}% a year. But the median path grows only {=ch6.medDef}% a year, and {=ch6.loseDef}% of paths lose money after ten years. Drag the leverage to 5×: average growth rises to {=ch6.mean5}%, but the median becomes {=ch6.med5}%, {=ch6.lose5}% of paths lose money, and {=ch6.wipe5}% are forced to close. **Leverage makes the average look better and the typical outcome worse**: volatility and crashes are magnified by leverage, and a 50% loss needs a doubling to get back to even.

This fits the data. Brunnermeier, Nagel and Pedersen (2008) found that carry-trade returns have a pronounced negative skew: high-interest currencies "go down in an elevator and up the stairs", and crashes tend to come when risk appetite across markets suddenly falls and traders are forced to deleverage. This is also why the UIP of chapter 4 fails on average (carry earns a positive average return; the derivation and data for this "forward premium puzzle" are in [[why-one-rate-moves-everything#ch9|chapter 9 of "Why One Central-Bank Rate Moves the Price of Everything"]]), yet this does not mean there is free money: that average return can be read as compensation for bearing crash risk. Which part is compensation and which part is an anomaly is still debated among economists (Lustig and Verdelhan 2007; the "peso problem" explanation of Burnside et al. 2011).

The model draws crashes independently at random; in reality crashes cluster, and they happen when all risky assets fall together. Margin rules, changes in funding rates and transaction costs are left out. **This is not a forecast for any currency pair, and not trading advice.** {.take}

## The impossible trinity {#ch7}

::: strings
toc: The impossible trinity
:::

A fixed exchange rate, free movement of capital and an independent monetary policy: a country can have at most two of the three at once. Which two it picks decides who bears an external shock: the interest rate, the exchange rate, or the capital that is kept out. {.law}

Why can't all three be had together? Suppose the US raises rates and the home country does not follow: money flows toward the US. If capital can move freely, the home currency depreciates, and the exchange rate cannot be held fixed; to hold it, you must raise rates in step, and monetary policy is no longer independent; to keep both, you must block the money trying to leave at the border, that is, impose capital controls. This reasoning is called the **impossible trinity**, or trilemma (Mundell 1963, Fleming 1962; later organised into the present form by Obstfeld, Taylor and others).

::: diagram dg-tri keys=dg.tri
cap: Figure 6. The impossible trinity. The three corners are the three goals; each edge is a regime that "picks two", and the corner opposite an edge is what it gives up. The point in the middle is a managed float with partial capital controls: each goal gets a bit, and none is complete.
aria: Diagram: a triangle whose three corners are fixed exchange rate, free capital flows and independent monetary policy; its edges are labelled Hong Kong, the free-float economies, and China in the past; the middle marks today's renminbi
a: Fixed exchange rate
b: Free capital flows
c: Independent monetary policy
ab: Peg (Hong Kong)
bc: Free float (US, euro area, Japan)
ac: Controls (China, 1994–2005)
mid: Managed float + partial controls (today's renminbi)
:::

::: lab ch7-model
model.title: Choose two, and see who absorbs the shock
model.how: Pick a regime, then give the foreign country a single rate rise: drag the size of the rise and "how many years the gap lasts". The readouts show how much the domestic rate, the domestic exchange rate and the interest gap held back by capital controls each change. The "managed float" option is illustrative: it assumes half the shock falls on the interest rate and half on the exchange rate, with the rest of the gap held back by partial controls.
model.aria: The impossible trinity, with the edge for the chosen regime and the corner given up highlighted
ctl.r: Regime
r.peg: Fixed exchange rate + free capital
r.float: Floating exchange rate + free capital
r.ctrl: Fixed exchange rate + capital controls
r.mid: Managed float + partial controls
ctl.d: Size of foreign rate rise
ctl.h: Years the gap lasts
read.rate: Change in domestic rate
read.fx: Domestic currency depreciates at once
read.gap: Interest gap held back by controls (per year)
read.lost: What is given up
lost.policy: An independent monetary policy
lost.fixed: A stable exchange rate
lost.open: Free movement of capital
lost.part: Some of each
say.peg: Exchange rate pegged, capital free: when foreign rates rise by {d}, the domestic rate can only *rise by {d} too*, or money will break the peg. Hong Kong works this way: the linked exchange rate pins the Hong Kong dollar between 7.75 and 7.85 to one US dollar, and the Hong Kong Monetary Authority's base rate follows the Federal Reserve.
say.float: Exchange rate floating, capital free: the domestic rate can stay put, and the domestic currency *depreciates about {fx}% at once*, then gradually recovers at {d} a year, so that holders of the domestic currency earn the same return as abroad over {h} years. The shock is absorbed by the exchange rate.
say.ctrl: Exchange rate pegged, interest rate unchanged: foreign interest is {d} higher than at home, so money wants to leave, and the only way to stop it is to *block it with capital controls*. The leakier the controls, the more the central bank must sell reserves to fill the gap (next chapter).
say.mid: Half and half: the domestic rate rises by {r}, the domestic currency depreciates about {fx}%, and the remaining {g} of the gap is held back by partial controls. This is close to what the renminbi does today: a bit of everything, and none of it complete.
:::

The default settings are a foreign rate rise of 2 points, lasting 2 years. Under a floating rate, the domestic currency depreciates about {=ch7.fxFloat}% at once (2 × 2); under a fixed rate with free capital, the domestic rate must rise by 2 points too. 2022 gives a clean comparison: the Federal Reserve raised rates by 4.25 points over the year while the People's Bank of China was cutting, so the two policy rates moved in opposite directions. The renminbi weakened against the dollar from around 6.3 at the start of the year to near 7 by year-end, and foreign institutions cut their holdings of interbank renminbi bonds by about 610 billion yuan over the year (holdings held mainly through Northbound Bond Connect and direct access to the interbank market; People's Bank of China Shanghai head office data, January 2023). China kept its monetary policy independent, let the exchange rate absorb part of the shock, and used capital-account management to block another part. In the same year Hong Kong, with its linked rate, saw its base rate raised step by step along with the Federal Reserve.

How a country's own rate is set (reserves, the rate corridor, the Taylor rule, and quantitative easing once rates reach zero) is covered in [[why-one-rate-moves-everything#ch5|Why One Central-Bank Rate Moves the Price of Everything, chapter 5]], [[why-one-rate-moves-everything#ch6|chapter 6]] and [[why-one-rate-moves-everything#ch10|chapter 10]]; here we care only about whether it can differ from foreign rates. After a tariff the exchange rate often offsets part of its effect, and which two corners of the triangle a country has chosen decides how much; see [[who-pays-a-tariff#ch6|"Who Pays a Tariff", chapter 6]].

The triangle is also contested. Rey (2013) argues that in a "global financial cycle" driven by US interest rates and global risk appetite, even a country with a floating exchange rate and free capital finds it hard to set its rates fully independently: the trilemma is in effect a "dilemma", in which an independent monetary policy requires managing capital flows. Other studies (for example Obstfeld, Ostry and Qureshi 2019) find that floating exchange rates still cushion external shocks noticeably. Both views have data behind them; the disagreement is about how much cushioning counts as independence.

In the model the exchange rate is determined by UIP alone: there is no overshooting from sticky prices and no risk premium. The half-and-half split under "managed float" is set for illustration, not as an estimate of the People's Bank of China's behaviour. For how countries on gold faced this choice in the 1930s, see [[what-caused-the-great-depression#ch7|What Caused the Great Depression?, chapter 7]]. For how the gold standard worked before 1914, see [[how-money-changed-shape#ch9|The History of Money, chapter 9]]. {.take}

## Using reserves to defend a fixed exchange rate {#ch8}

::: strings
toc: Using reserves to defend a fixed exchange rate
:::

Defending a fixed rate that the market expects to fall, with FX reserves, does not drain the reserves bit by bit: the attack comes all at once, while a good amount is still left. Defending a currency that the market expects to strengthen has no such hard limit. {.law}

Suppose a country pegs its exchange rate at 100 local-currency units to one dollar, while the central bank keeps releasing some new local currency each month to the government or banks (in the model, "domestic credit", rising by μ a month). Under the peg, the total stock of local currency is fixed by the exchange rate, so the extra local currency gets swapped into dollars, and the central bank's reserves fall by μ each month. The naive calculation: reserves start at R<sub>0</sub> and fall by μ a month, so they last R<sub>0</sub>/μ months.

Krugman (1979) pointed out that the attack comes earlier. Investors ask: if reserves ran out today and the rate were floated, where would it be? This "shadow exchange rate" moves day by day as credit grows. As long as the shadow rate is still stronger than the pegged price, nobody attacks, because once floated the local currency would appreciate; once the two are equal, everyone swaps local currency into dollars on the same day, since a day later it would start to depreciate. Flood and Garber (1984) wrote it in a linear version:

Attack date T = R<sub>0</sub>/μ − α<br>Reserves swapped out on that day = α × μ {#eq .eq tag=div}

α measures how sensitive people are to expected depreciation: the more they expect the currency to fall, the less of it they want to hold. The larger α is, the earlier the attack comes and the more reserves are drained on the final day.

::: diagram dg-peg keys=dg.peg
cap: Figure 7. The central bank's ledger under a peg (schematic). On the liability side is the local currency in circulation; on the asset side, domestic credit and FX reserves. With the exchange rate pegged, the total stock of local currency is fixed; each extra unit of domestic credit means one unit less of reserves.
aria: Diagram: the central bank's balance sheet, with assets of domestic credit and FX reserves and liabilities of local currency; an increase in domestic credit reduces reserves by the same amount
assets: Assets
liab: Liabilities
d: Domestic credit D (+ μ a month)
r: FX reserves R (− μ a month)
m: Money M = D + R
fix: Peg ⇒ M unchanged
:::

::: lab ch8-model
model.title: When reserves are nearly used up, the attack comes
model.how: On the upper chart the gold line is the central bank's reserves, and the grey dashed line is the naive calculation of reserves running down steadily. On the lower chart the cyan line is the shadow exchange rate (where it would be if the peg were floated), and the grey line is the peg at 100. The moment the two lines cross is the attack day. Press "replay" to run time forward. The peg level and the starting stock of local currency are both 100, in illustrative units.
model.aria: FX reserves fall over time and are wiped out in one go on the attack day; the shadow rate rises and crosses the peg rate
ctl.mu: Domestic credit growth per month μ
ctl.a: Sensitivity to expected depreciation α (months)
ctl.r: Starting reserves R₀
btn.play: Replay
leg.r: Reserves
leg.naive: Naive calculation
leg.sh: Shadow exchange rate
leg.peg: Pegged rate
read.naive: Naive calculation: reserves last until
read.t: The actual attack happens at
read.run: Reserves swapped out on the attack day
cv.t: Month →
cv.r: Reserves
cv.s: Exchange rate
say.early: Reserves fall by {mu} a month, so the naive calculation says they last {naive} months; but the shadow rate reaches the peg line in *month {t}*, and on that day the remaining {run} ({share}% of starting reserves) is swapped out all at once. The exchange rate does not jump that day; the reserves do.
say.now: As soon as expectations form, the shadow rate is already weaker than the peg: the attack comes *immediately*, and all {run} of reserves are swapped out at once.
say.none: With α at 0, people do not hold less local currency because of expected depreciation, so reserves run down slowly until they are exhausted in month {naive}, with no sudden run.
:::

At the default settings, with reserves of 40 and a monthly drain of 2, the naive calculation lasts {=ch8.naiveDef} months; but the attack comes in month {=ch8.tDef}, and the {=ch8.runDef} still left that day ({=ch8.shareDef}% of starting reserves) is swapped out in one go. Drag μ to 4: the naive calculation is left with only {=ch8.naive4} months, the attack comes in month {=ch8.t4}, and the reserves drained on the last day are {=ch8.share4}% of the total. Drag α to 0 and the attack disappears: reserves run down slowly until month {=ch8.naiveDef}.

The attack is the same kind of game as a bank run. Everyone knows that if others swap, anyone who waits a step longer loses out, so "everybody swaps" is itself an equilibrium (the run in [[where-money-comes-from#ch3|Where Money Comes From, chapter 3]], the Diamond–Dybvig model in [[why-banks-run#ch4|Why Banks Run, chapter 4]], and the coordination game in [[game-theory]]). A "currency board" that backs its local currency with 100% dollar reserves, and a stablecoin that backs each unit with dollar assets, are identical in their bookkeeping (see the long read on stablecoins, [[what-makes-a-stablecoin-stable#ch4|Stablecoins, CBDCs and New Kinds of Money, chapter 4]]). As long as reserves are full and redemption is always possible, a run is pointless; once reserves fall short, the run comes before they run out.

This is the first-generation currency-crisis model. It makes a counter-intuitive point: **a currency can collapse while its reserves still look ample, and that does not necessarily mean the market has gone mad**. The second-generation models (Obstfeld 1994) add one more layer: defending the exchange rate has a cost (high interest rates hurt employment), and once the market believes the government is unwilling to pay that cost, the attack itself makes the failure come true. Britain's exit from the European Exchange Rate Mechanism on 16 September 1992 and Thailand's abandonment of its peg on 2 July 1997 are often set against each other as examples of the two mechanisms.

China faced a real test in 2015 and 2016. Its FX reserves fell from about US$ {=f.res14} trillion in June 2014 to about US$ {=f.res17} trillion in January 2017, a drop of about US$1 trillion in two and a half years, while the renminbi moved from about 6.1 to near 7 against the dollar. The renminbi did not collapse. It relied on two things the model leaves out: letting the exchange rate weaken part of the way (rather than defending one point to the end), and tightening the management of capital outflows at the end of 2016, which pushed the model's α down. At the end of October 2026, China's FX reserves were US$ {=f.res26} trillion (State Administration of Foreign Exchange).

When the pressure runs the other way, things are completely different. To stop the local currency appreciating, the central bank must **sell local currency and buy foreign currency**. Since it can issue its own currency, there is no running out of reserves; the cost is a balance sheet that keeps growing, and the inflation pressure from the extra local currency. The Swiss National Bank set a floor of 1.20 francs per euro in 2011 and abandoned it suddenly on 15 January 2015; the franc appreciated sharply that day. The reason was not that it had run out of money, but that holding more and more euros had become more and more costly.

The model is linear: there is no interest-rate defence and no capital control, the attackers act as one, and credit growth is certain. In reality an attack can also be triggered by panic unrelated to fundamentals (second-generation models), or amplified by banks' and firms' foreign-currency liabilities (third-generation models, next chapter). {.take}

## Foreign-currency debt: how depreciation turns into a crisis {#ch9}

::: strings
toc: Foreign-currency debt: how depreciation turns into a crisis
:::

If your income is in local currency and your debt is in dollars, a fall in the local currency makes the debt bigger in local terms. The more foreign-currency debt a firm, bank or government owes, the less depreciation looks like a good thing for exports and the more like a collapse of the balance sheet. {.law}

Textbooks say that depreciation makes exports cheaper and imports dearer, and can help an economy climb out of recession. This roughly holds when all debts are written in local currency. But many emerging-market firms and banks borrow in dollars: dollar interest rates are low and maturities long, and sometimes that is the only money available. Eichengreen and Hausmann (1999) called a country's inability to borrow long-term abroad in its own currency **original sin**. In that case, if the local currency falls 30%, a US$1 million debt is 30% bigger in local terms, while the firm's income from domestic customers has not risen at all.

Krugman (1999) and Céspedes, Chang and Velasco (2004) put this into currency-crisis models, later called the "third generation". Depreciation shrinks firms' net worth; banks lend less, firms invest less, and the contraction makes the local currency weaker still. The attack in the previous chapter was about "not enough reserves"; the crisis in this one is that depreciation itself hurts, so governments want even more to defend the rate, and the harm is greater when they cannot. In the 1997 Asian financial crisis, the baht fell from about 25 to the dollar to more than 50 by January 1998, and Thai and Indonesian firms that had borrowed in dollars were widely left with liabilities exceeding their assets. That is the situation this model describes.

::: lab ch9-model
model.title: A balance sheet that owes dollars
model.how: A firm (or the whole private sector of a country) has assets of 100 and liabilities of 60, all in local currency. Drag the share of dollar debt in liabilities and the share of dollar income (exporters have dollar income, which can hedge part of it), then drag the size of the local currency's depreciation, and watch net worth change. Gold is assets, red is liabilities, and the difference between them is net worth. The parameters are illustrative.
model.aria: Bar chart comparing assets, liabilities and net worth before and after a depreciation of the local currency
ctl.phi: Share of dollar debt in liabilities
ctl.psi: Share of dollar assets (or dollar income) in assets
ctl.d: Depreciation of the local currency against the dollar
leg.a: Assets
leg.l: Liabilities
leg.nw: Net worth
cv.before: Before depreciation
cv.after: After depreciation
read.nw: Change in net worth
read.lev: Liabilities ÷ assets
read.star: Depreciation that wipes out net worth
say.hit: The local currency depreciates {d}%: dollar debt grows in local terms, net worth *shrinks {nw}%*, and the leverage ratio rises from 60% to {lev}%. At {star}% depreciation, net worth is zero.
say.hedged: Dollar assets exceed dollar debt: the local currency depreciates {d}%, and net worth instead *rises {nw}%*. Exporters and people holding foreign-currency assets benefit from the depreciation.
say.none: With no depreciation, the balance sheet does not change.
:::

The default settings are half of liabilities in dollar debt, 10% of assets in dollar assets, and a 30% depreciation of the local currency. Net worth shrinks by {=ch9.nwDef}%, and the leverage ratio rises from 60% to {=ch9.levDef}%; at a depreciation of {=ch9.starDef}%, net worth falls to zero. Drag the depreciation to 100% (the order of magnitude of the baht in 1997–98), and net worth shrinks by {=ch9.nw100}%. Then drag the share of dollar assets to 50%, so the dollar parts of assets and liabilities nearly match, and the damage from depreciation is much smaller. This is why regulators care less about "how much dollar debt there is" than about **currency mismatch**: dollar debt minus dollar assets and dollar income.

Governments face the same logic. A government that borrows in its own currency can, in effect, "digest" its debt through its central bank and inflation; a government that borrows in foreign currency cannot print dollars. Whom a country owes, and in what currency, is the subject of the long read [[can-a-country-go-bankrupt#ch4|"Can a Country Go Bankrupt?", chapter 4]]; what a sovereign default looks like when it really happens is in [[can-a-country-go-bankrupt#ch5|chapter 5 of the same essay]]. This chapter adds only the exchange-rate link: foreign-currency debt makes "the exchange rate cannot be held" and "the debt cannot be repaid" into one and the same problem.

The model is a single static balance sheet, with no interest rates, maturities or bank reactions, and no macroeconomic effects of depreciation other than the rise in exporters' income. {.take}

## The renminbi's central parity, band and controls {#ch10}

::: strings
toc: The renminbi's central parity, band and controls
:::

Each day the renminbi starts from a central parity (fixing) published by the China Foreign Exchange Trade System, and onshore trading is allowed only within 2% of it. If the parity follows the market, the pressure shows up as exchange-rate volatility; if the parity pushes against the market, the pressure shows up as purchases and sales by the central bank and the big state banks. {.law}

Every trading day at 9:15 a.m., the China Foreign Exchange Trade System publishes the **central parity** of the renminbi against the dollar. On the day, onshore spot trades may move only within 2% either side of the parity (this band was widened from 1% to 2% on 17 March 2014). How the parity is set has gone through three big changes. On 11 August 2015, the central bank announced that the parity would reference the previous day's closing price; that day the parity moved from 6.1162 to 6.2298, a one-off renminbi depreciation of about {=ch10.dev2015}%, which shook global markets. In December 2015, the parity began also to reference a basket of currencies (the CFETS renminbi exchange rate index). In May 2017 a "counter-cyclical factor" was added, to offset one-way herding in the market.

::: diagram dg-fix keys=dg.fix
cap: Figure 8. The renminbi central parity and its trading band (schematic). The previous day's close, changes in the currency basket and the counter-cyclical factor combine into that day's parity; spot can trade only within 2% of the parity. The numerical value of the counter-cyclical factor is not published, so the market can only infer its direction from the gap between the parity and model estimates.
aria: Diagram: yesterday's close, a basket of currencies and a counter-cyclical factor combine into the parity; a 2% band either side of the parity forms the allowed range for spot
close: Yesterday's close
basket: Change in the currency basket
ccf: Counter-cyclical factor
fix: Parity for the day (published at 9:15)
band: Spot only within ±2% of parity
:::

::: lab ch10-model
model.title: Does the parity follow the market?
model.how: The exchange rate the market wants moves at a fixed speed each day (a negative number means the renminbi wants to appreciate). Parity = yesterday's close, pulled back part of the way toward yesterday's parity. The share pulled back is "how far the parity pushes against the market": 0 means it follows yesterday's close entirely (the approach of the August 2015 reform), and near 1 means the parity barely moves. Spot trades within 2% of the parity. After 60 trading days, look at how far the rate the market wants differs from the actual rate: that gap has to be absorbed by someone buying and selling continuously. The parameters are illustrative.
model.aria: Lines over 60 trading days: the rate the market wants, the spot close, the parity and the ±2% band
ctl.t: Market pressure (per day)
ctl.k: How far the parity pushes against the market
leg.w: Rate the market wants
leg.c: Spot close
leg.f: Parity
leg.b: ±2% band
read.fix: Parity on day 60
read.close: Spot on day 60
read.edge: Days spot sits on the edge of the band
read.gap: Pressure held back
cv.x: Trading day →
cv.y: Yuan per dollar
say.free: The parity lags the market by less than 2%, and spot stays inside the band, so the market goes wherever it wants: after 60 days it is at *{c}*, with the parity at {f}.
say.pinned: The parity pushes very hard against the market: spot sits on the edge of the band for {e} days. After 60 days the market wants {w}, but the rate only reaches *{c}*, a gap of {g}%. That pressure has to be absorbed by continuous buying and selling by the state banks or the central bank.
say.flat: With no market pressure, the parity, spot and the rate the market wants coincide.
:::

The default setting is that the market wants the renminbi to appreciate by 0.2% a day, with a parity push-back of 0.8. The parity lags spot by about 1%, but has not reached the 2% edge, so spot still follows the market. Drag the push-back to 0.95, and spot sits on the edge of the band for {=ch10.edge95} days; after 60 days the actual rate differs from the rate the market wants by {=ch10.gap95}%. The strength of the push-back and the pressure have a simple relation: in a steady trend, the parity lags spot by roughly "daily pressure × strength ÷ (1 − strength)"; once this lag exceeds 2%, the band starts to bind.

The November 2026 readings can be read with this model. The parity on 25 November was {=f.fix}, the strongest renminbi parity since July 2022, but {=f.fixPips} points (about {=f.fixPct}%) weaker than the Reuters estimate of {=f.fixEst}; on the same day spot was reported near {=f.spot}, stronger than the parity. In other words, the central bank, while allowing the renminbi to appreciate, used the parity to slow the pace of appreciation. In 2023 and 2024 the direction was the opposite: the market then wanted the renminbi to weaken, the parity stayed stronger than the estimate for long stretches, and spot repeatedly came close to the weak edge of the band (according to Reuters and other media reports at the time).

The other two tools are **reserves** and **capital-account management**. Individuals have an annual convenience quota for buying FX of US$50,000 (in force since 2007), and anything above it must be reviewed against genuine uses; overseas investors buying Chinese stocks and bonds must go through designated channels such as Stock Connect, Bond Connect and QFII. The renminbi also has an offshore version traded in markets such as Hong Kong, labelled CNH. It is not subject to the 2% band, and it often trades at a small spread to onshore CNY. That spread is a window onto how tight capital controls are and what the market expects.

The model reduces the parity rule to a single parameter, with no currency basket and no direct central-bank trading in the spot market; the real counter-cyclical factor is not published and can only be inferred from the gap between the parity and market estimates. {.take}

## Why the dollar is the dollar {#ch11}

::: strings
toc: Why the dollar is the dollar
:::

A currency becomes the world's money because many people use it at the same time: they quote prices in it, borrow in it and hold reserves in it, and each does so because everyone else does. The situation is hard to break, but it is not unbreakable. {.law}

First, some orders of magnitude. In April 2025, the global FX market turned over US$ {=f.bisDaily} trillion a day, and {=f.bisUsd}% of trades had the dollar on one side (the BIS's triennial survey; each trade involves two currencies, so the shares across currencies add up to 200%). In the second quarter of 2026, the dollar's share of allocated global FX reserves was {=f.coferUsd}% (IMF). The US economy accounts for roughly a quarter of world GDP, and the dollar's share in these quantities is far above that.

The dollar's position comes from several things that reinforce one another:

{.plain}
1. **Trade is priced in it.** Gopinath (2015) estimates that the share of global imports invoiced in dollars is roughly 4.7 times the US share of world imports. The later "dominant currency paradigm" (Gopinath et al., *AER* 2020) shows that when most trade is priced in dollars, the dollar's exchange rate directly affects trade volumes and prices between non-US countries. {#l1}
2. **The world borrows in it.** Firms that quote and receive dollars want to borrow dollars, and banks that borrow dollars must lend in dollars. This makes dollar interest rates and the dollar exchange rate the switches for global financial conditions (the "global financial cycle" of chapter 7). {#l2}
3. **It has the largest and deepest market for safe assets.** US Treasuries can be sold in large quantities at very small spreads at any time. In a crisis people rush to buy them, so the dollar often **appreciates** on bad news around the world, even when the bad news comes from the United States itself (as in 2008 and in March 2020). {#l3}
4. **The Federal Reserve lends dollars in a crisis.** The Fed has standing swap lines with the European Central Bank, the Bank of Japan, the Bank of England, the Swiss National Bank and the Bank of Canada (standing since 2013). In March 2020 it temporarily extended them to nine more central banks, and it set up a repo facility (FIMA) through which other central banks can exchange US Treasuries for dollars. These arrangements let holders of dollar assets believe that they will be able to get dollars when they need them. {#l4}

::: diagram dg-swap keys=dg.swap
cap: Figure 9. The Federal Reserve's dollar swap network (schematic). Solid lines are the five standing swap lines in place since 2013; dashed lines are the nine lines opened temporarily in March 2020 and later expired, plus the FIMA repo facility, which lets other central banks exchange US Treasuries for dollars. In a crisis, dollars flow from the centre to these central banks, which then lend them to domestic banks.
aria: Diagram: the Federal Reserve at the centre, five standing swap central banks connected by solid lines, other central banks connected by dashed lines, the FIMA repo facility shown separately
fed: Federal Reserve
std: Standing swap lines (5 banks)
tmp: 2020 temporary lines (9 banks)
fima: FIMA repo: US Treasuries for dollars
ecb: European Central Bank
boj: Bank of Japan
boe: Bank of England
snb: Swiss National Bank
boc: Bank of Canada
:::

These advantages depend on one another in a way economists call **strategic complementarity**: the more others use a currency, the more useful it is to me. The model below reduces this to the simplest coordination game. Each firm chooses whether to invoice in dollars or in another currency, and the benefit of dollars depends on the dollar's own advantages and on how many others use it (Gopinath and Stein 2021 have a fuller version, linking invoicing with borrowing).

::: lab ch11-model
model.title: Others use it, so I do too: how a currency holds the lead
model.how: The horizontal axis is the share of firms invoicing in dollars today; the vertical axis is the share next period. The gold line is "after seeing today's share, how many people will choose the dollar next period"; points on the grey diagonal are the steady states that stay put. The cyan staircase starts from the starting point and moves period by period toward an equilibrium. Drag "the dollar's own advantage" (a negative number means the rival currency is more attractive on its own, for example because of policy support), and "how much it matters to me whether others use it". The parameters are illustrative.
model.aria: Reaction curve of the coordination game, the 45-degree line, the equilibria and the cobweb path from the starting point
ctl.a: The dollar's own advantage (minus the rival's push)
ctl.b: How much it matters to me whether others use it
ctl.s: Starting point: share invoicing in dollars today
read.final: Share using the dollar after 40 periods
read.eq: Stable equilibria
read.tip: To remove the high equilibrium, push the advantage below
cv.x: Share invoicing in dollars today →
cv.y: Next period
say.high: Starting at {s0}, the world settles at the equilibrium of *{fin} using the dollar*. Even with the dollar's own advantage at only {a}, the fact that everyone uses it is enough to keep it there; to make this equilibrium vanish, the advantage has to be pushed below {tip}.
say.low: Starting at {s0}, the dollar's share slides all the way down to *{fin}*. Either the dollar's own advantage is too small ({a}), or the starting point is already below the unstable threshold: once past the tipping point, the switch accelerates itself.
say.unique: Network effects are not strong enough ({b}), so there is a single equilibrium: the share using the dollar settles at *{fin}*, set entirely by the currency's own advantage, with history playing no part.
:::

At the default settings, the dollar's own advantage is zero (level with its rival), the network-effect strength is 4, and the starting share is 90%: the world settles at the equilibrium of {=ch11.finDef}% using the dollar. Drag the advantage to −0.8, that is, the rival currency is already **better** on its own, and the dollar's share only falls to {=ch11.finM08}%. To drag it to {=ch11.tip}, where the high equilibrium disappears, the share slides all the way down to {=ch11.finM11}%. This is "path dependence": a currency that already holds the lead does not need to be better than its rival to keep its position; the rival has to be much better. Once the tipping point is passed, however, the switch is fast.

History has in fact seen such a switch. Eichengreen and Flandreau (2009), using the composition of central banks' reserves, found that the dollar had overtaken sterling as the leading reserve currency by the mid-1920s, about twenty years earlier than the usual view, which dates it to after the Second World War, and that sterling and the dollar coexisted for a long time. In other words, "there can be only one world currency" is not a law; sharing the position among several currencies is possible.

The dollar's position also has costs and controversies. The "exorbitant privilege" refers to the US's ability to borrow from the world at lower interest rates (Gourinchas and Rey 2007); the "Triffin dilemma" says that the more safe dollar assets the world needs, the more the US must owe to foreigners. Within the US, some argue that a strong dollar hurts manufacturing exports. Which view matters more depends on value judgments; this page sets out only each side's mechanism.

The model has a single "share", with no reserves, borrowing or depth of financial markets, and no direct effect of political factors (sanctions, frozen assets) on the "advantage". Real switches take decades, while one period in the model has no corresponding length of time. {.take}

## The frontier: the dollar, the renminbi and “de-dollarisation” at the end of 2026 {#ch12}

::: strings
toc: The frontier: the dollar, the renminbi and “de-dollarisation” at the end of 2026
:::

The dollar's share is falling slowly, and the share it gives up flows mainly to the euro and to "other currencies"; the renminbi gets only a small slice. Among the claims about "de-dollarisation", some are measurements, some are announcements and some are claims by one party, and they need to be kept apart. {.law}

The label before each fact below: <span class="tag e">Established</span> is an economic conclusion or an accounting identity; <span class="tag d">Demonstrated</span> is a dated, sourced fact that has been measured or has happened; <span class="tag c">Claimed by one party</span> is a statement or announcement by a party to the matter, with no checkable data yet. The check date is 25 November 2026; links are at the end of the page and in BRIEF.md. {#legend}

"How much the dollar accounts for" depends on which ruler you measure with. The figure below puts the four most commonly cited measures side by side:

::: lab ch12-lab
model.title: Currency shares measured on four rulers
model.how: Each group of bars is a currency, and each bar is a measure: reserves (IMF, Q2 2026), cross-border payments (Swift, June 2026, excluding payments within the euro area), trade finance (Swift, June 2026), FX turnover (BIS, April 2025). FX turnover involves two currencies per trade, so the raw shares add up to 200%; switch on "rescale to 100%" to divide by two for comparison with the other measures. A missing bar means the source gives no figure.
model.aria: Grouped bar chart of the shares of the dollar, euro, yen and renminbi in reserves, payments, trade finance and FX turnover
ctl.half: FX turnover shares rescaled to 100%
m.cofer: Reserves
m.swift: Cross-border payments
m.tf: Trade finance
m.bis: FX turnover
cur.usd: US dollar
cur.eur: Euro
cur.jpy: Yen
cur.cny: Renminbi
cv.y: Share %
say.main: The renminbi's share on the four rulers is {c1}%, {c2}%, {c3}% and {c4}%, and the dollar's is {u1}%, {u2}%, {u3}% and {u4}%. The renminbi's share in trade finance and FX turnover is clearly higher than its share in reserves and payments.
:::

### The dollar {#h.usd .sub3}

{.plain}
- <span class="tag d">Demonstrated</span>**The dollar weakened in 2025.** The dollar index (DXY) fell about {=f.dxyLo}%–{=f.dxyHi}% over the year, its biggest annual fall since {=f.dxySince} (year-end reports by Bloomberg, 31 December 2025, NPR, 4 January 2026, and others; the figure differs slightly with the closing time and the dollar index used). {#u1}
- <span class="tag d">Demonstrated</span>**Reserve shares keep drifting down.** In the second quarter of 2026 the dollar was {=f.coferUsd}% of allocated global FX reserves, against {=f.coferUsdPrev}% the quarter before. The euro rose to {=f.coferEur}%, which the IMF says came mainly from "active buying". Total global reserves were US$ {=f.coferTotal} trillion. The IMF says exchange-rate movements had a limited effect this quarter, and that the change in shares mainly reflects adjustments to asset allocation (IMF COFER data brief, 30 September 2026). {#u2}
- <span class="tag d">Demonstrated</span>**Turnover share has risen instead.** In April 2025 the dollar was on one side of {=f.bisUsd}% of FX trades, against {=f.bisUsd22}% in 2022. Daily turnover was US$ {=f.bisDaily} trillion, against US$ {=f.bisDaily22} trillion in 2022 (BIS triennial survey, published 30 September 2025). {#u3}
- <span class="tag d">Demonstrated</span>**Interest rates: the Fed hiked in September and held in October.** On 16 September 2026 the Federal Reserve raised rates by 25 basis points to {=f.fedLo}%–{=f.fedHi}%, and on 28 October it held them there (two voters wanted another 25-basis-point rise; FOMC statement); the next meeting is on 8–9 December. The Bank of Japan held at {=f.boj}% on 30 October; in November 2026 the People's Bank of China's 7-day reverse repo rate was {=f.pboc}%. Interest-rate gaps are the inputs of chapters 4 to 6, and their direction determines the direction of carry trades and forward quotes. {#u4}

### The renminbi {#h.cny .sub3}

{.plain}
- <span class="tag d">Demonstrated</span>**The renminbi strengthened in 2026.** On 25 November the parity was {=f.fix}, the strongest since July 2022; spot was reported at about {=f.spot}. The parity is {=f.fixPips} points weaker than the Reuters estimate, which shows the central bank slowing the appreciation (chapter 10). {#c1}
- <span class="tag d">Demonstrated</span>**Reserve share edged up.** The renminbi was {=f.coferCny}% of global reserves, against {=f.coferCnyPrev}% the quarter before (IMF, Q2 2026). {#c2}
- <span class="tag d">Demonstrated</span>**Sixth in payments.** According to Trade Treasury Payments' account of Swift's June 2026 report, excluding payments within the euro area, the renminbi was {=f.swiftCny}% of global cross-border payments value, ranking sixth (behind the Canadian dollar), against about {=f.swiftCny20}% in 2020; in trade finance it was {=f.tfCny}%. The basis matters: Swift also publishes a measure that includes payments within the euro area, in which the euro's share is much larger and every currency's share and rank change. Swift counts only messages sent through its network, so it excludes payments that travel only through China's Cross-border Interbank Payment System (CIPS). {#c3}
- <span class="tag d">Demonstrated</span>**Turnover share up to {=f.bisCny}%.** It was {=f.bisCny22}% in 2022, and the renminbi still ranks fifth in the BIS survey (BIS 2025). {#c4}
- <span class="tag d">Demonstrated</span>**The scale of CIPS.** In 2025 CIPS processed 8.4419 million transactions worth about {=f.cips} trillion yuan (People's Bank of China, overview of payment system operations in 2025). It is on a different basis from Swift, so the two cannot be compared directly. {#c5}

### The claims about “de-dollarisation” {#h.dd .sub3}

{.plain}
- <span class="tag c">Claimed by one party</span>**BRICS payment arrangements.** The declaration of the 18th BRICS summit, held in New Delhi on 12–13 September 2026, says leaders "acknowledge the work done to study the cross-border interoperability of payment and messaging channels", says there is "no one-size-fits-all approach", and encourages the BRICS Payments Task Force to "facilitate practical solutions for cross-border payments". The declaration does not propose replacing the dollar or creating a common currency. India's central bank proposed linking members' central bank digital currencies (Reuters, 19 January 2026), and its governor, Sanjay Malhotra, said the matter was "still at discussion stage". "BRICS Pay", promoted by the BRICS business council, is described in Al Jazeera's report of 16 September 2026 as "currently in pilot and phased rollout stages", and its head is quoted as saying "We don't speak about de-dollarisation". No public transaction data exist yet. {#d1}
- <span class="tag d">Demonstrated</span>**Central banks are buying gold.** The People's Bank of China has added gold to its reserves for 24 consecutive months to October 2026 (PBOC monthly data). Buying gold is one way of diversifying reserves, but it reflects a view of the risk of holding one particular foreign-currency asset; it does not mean that trade and finance have stopped using the dollar. {#d2}
- <span class="tag e">Established</span>**A reminder about mechanism.** In the coordination game of chapter 11, a dominant currency's share looks stable until it crosses a tipping point, and changes quickly after it. So "the share falls only a little each year" neither proves that a switch will not happen, nor that it is accelerating. What tells the two apart is whether invoicing, borrowing and reserves are all changing at the same time. {#d3}

### What to watch next {#h.next .sub3}

To judge whether the dollar's position is changing in kind, a few quantities can be watched: whether the shares of "other currencies" and the euro keep rising in IMF reserve data; whether the dollar's share of turnover falls back in the BIS survey due in 2028; whether trade between non-US countries is increasingly invoiced in local currencies (central banks' invoicing statistics); and whether the dollar still appreciates in crises, and whether Federal Reserve swap lines remain the final source of dollars. These are dated, checkable quantities; this page makes no forecast. {#next}

The numbers in this chapter will go out of date. They are kept together in the FRONTIER data block of models.js so that they can be updated. Different institutions use different bases, so figures from different sources cannot be added or subtracted directly. {.take}

## Reading an exchange-rate headline {#ch13}

::: strings
toc: Reading an exchange-rate headline
:::

An exchange rate is a price. The answer to "who sets it" is: in the long run, the two countries' prices; in the short run, interest-rate gaps and capital flows; and the central bank can shift it within whatever cost it is willing to pay. {.law}

The next time you read "the renminbi surges", "the yen breaks through some level" or "the end of dollar hegemony", you can work through these five questions in turn. Each corresponds to an earlier chapter.

{.plain .qs}
1. **Which way is the quote going?** A fall in "dollars to renminbi" is a renminbi appreciation; percentage moves must be computed in the same direction (chapter 1). {#q1}
2. **How far is it from the long-run anchor?** Look at the Big Mac or the more formal purchasing-power parity, and remember that poor countries' goods are cheap to begin with. Gaps of tens of percent are common, and reversion takes years (chapters 2 and 3). {#q2}
3. **Which way are interest-rate gaps moving?** Gaps set the direction of forward prices and carry trades; the more crowded the carry positions, the sharper the reversal when it comes (chapters 4 to 6). {#q3}
4. **Which two corners of the impossible trinity has this country chosen?** Where the rate is fixed, the pressure shows up in interest rates or reserves; where capital is controlled, it shows up in offshore spreads and in how tight the controls are; where a country owes foreign-currency debt, depreciation itself is the crisis (chapters 7 to 10). {#q4}
5. **Which ruler is being used?** Reserves, payments, trade finance and FX turnover can give very different shares; a party's announcement and checkable data must be kept apart (chapters 11 and 12). {#q5}

The quantities really worth watching in this field are these:

::: html ch13-html
:::

An exchange rate is first of all a *price*: who is buying and selling, and why, decides where it comes to rest. The long-run anchor is *the two countries' prices*, a rough one, in which poor countries' goods are systematically cheap. The short-run pull is *interest-rate gaps*, which set forward prices but cannot predict the spot rate, and carry trades, which earn money in calm times and crash when crowded. A country can fix its exchange rate, open its capital account and set its own interest rate, but not all three at once; when it defends a peg, reserves can be run down in one go with a good amount still left. The dollar's dominance comes from many people using it at once. It is a very stable arrangement, though history shows it can be changed. {#sum .sum tag=div}

::: strings
merit.h1: Measure
merit.h2: What it measures
merit.h3: Where it is on this page
merit.r1.1: Real exchange rate q
merit.r1.2: Relative price of the same basket of goods in the two countries; competitiveness
merit.r1.3: Chapters 2, 3
merit.r2.1: Interest gap i − i*
merit.r2.2: Source of forward prices, the cost of locking a rate and carry-trade returns
merit.r2.3: Chapters 4, 5, 6
merit.r3.1: Forward points and the cross-currency basis
merit.r3.2: Whether CIP holds; whether dollar funding is tight
merit.r3.3: Chapter 4
merit.r4.1: FX reserves and the current account
merit.r4.2: Who holds the foreign currency from the surplus; whether the central bank is intervening
merit.r4.3: Chapters 1, 8
merit.r5.1: Gap between the parity and market estimates; the CNY–CNH spread
merit.r5.2: Whether the central bank pushes against the market; how tight capital controls are
merit.r5.3: Chapter 10
merit.r6.1: Currency shares in reserves, payments and turnover
merit.r6.2: A currency's position as world money
merit.r6.3: Chapters 11, 12
:::

::: footer
**Sources for the models**: chapter 1, the balance-of-payments identity (any international economics textbook, for example Krugman, Obstfeld and Melitz, *International Economics*); chapter 2, Cassel (1918) on purchasing-power parity, Balassa (1964), Samuelson (1964), Rogoff (1996), and *The Economist*'s Big Mac index data (github.com/TheEconomist/big-mac-data, July 2026 round); chapter 3, the definition of the real exchange rate and BIS effective exchange rate data; chapter 4, Keynes (1923) on interest parity, Du, Tepper and Verdelhan (2018); chapter 6, Fama (1984), Brunnermeier, Nagel and Pedersen (2008), Lustig and Verdelhan (2007), Burnside et al. (2011), BIS Bulletin No 90 (2024-08-27); chapter 5, Dornbusch (1976), Rogoff (2002), Eichenbaum and Evans (1995); chapter 7, Mundell (1963), Fleming (1962), Obstfeld and Taylor (2004), Rey (2013), Obstfeld, Ostry and Qureshi (2019); chapter 8, Krugman (1979), Flood and Garber (1984), Obstfeld (1994); chapter 9, Krugman (1999), Eichengreen and Hausmann (1999), Céspedes, Chang and Velasco (2004); chapter 10, the People's Bank of China and China Foreign Exchange Trade System announcements on how the central parity is formed (11 August 2015, 11 December 2015, May 2017); chapter 11, Gopinath (2015), Gopinath et al. (*AER* 2020), Gopinath and Stein (2021), Eichengreen and Flandreau (2009), Gourinchas and Rey (2007).

**Sources for the facts in chapter 12 and in the text** (checked 2026-11-25): IMF COFER data brief, 30 September 2026; Swift Global Currency Tracker, June 2026 (as reported by Trade Treasury Payments); BIS Triennial Survey, 30 September 2025; year-end reports by Bloomberg, 31 December 2025, and NPR, 4 January 2026; Federal Reserve FOMC statements, 16 September and 28 October 2026 (rechecked 2 December 2026); Bank of Japan decision, 30 October 2026 (as reported in the media); People's Bank of China open-market operations (as reported by MNI); the parity of 25 November 2026 (as reported by Reuters and Newsquawk); State Administration of Foreign Exchange, FX reserve data for October 2026; People's Bank of China, overview of payment system operations in 2025 (CIPS 2025 data); the New Delhi BRICS summit declaration and Al Jazeera's report of 16 September 2026; Reuters, 19 January 2026, on India's proposal to link CBDCs; People's Bank of China Shanghai head office data (January 2023) on foreign holdings of interbank bonds; BIS Bulletin No 90. Full links are in BRIEF.md in this page's directory.

This page was written by Claude (Anthropic). The models are simplified illustrations. It is not investment, currency-exchange or any other commercial advice.
:::
