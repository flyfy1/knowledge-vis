---
lang: en
title: Can a Country Go Bankrupt? · A Hands-On Essay
desc: The United States owes about 40 trillion dollars, Japan's debt is twice its GDP, and pensions are said to be running out of money. Can a country go bankrupt the way a company does? Starting from the difference between a household's books and a state's books, through deficits and debt, the r − g debt equation, domestic-currency and foreign-currency debt, the defaults of Greece, Argentina and Sri Lanka, pay-as-you-go pensions and retirement-age reform, and fiscal multipliers, to the debt readings for the United States, Japan and China at the end of 2026. Seven models you can drag, nine diagrams.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pp: {v} pts
u.year: Year {v}
u.none: No default
u.nostead: No ceiling
u.x: {v}×
u.per100: {v} / 100
u.ratio: {v} : 1
:::

# Can a Country Go Bankrupt? {#hero}

::: strings
kicker: Economics · Public finance · A hands-on essay
:::

The United States owes about 40 trillion dollars, Japan's debt is twice its annual GDP,<br>and pensions are said to be running out of money. Can a country go bankrupt the way a company does? {.sub}

There is a short answer and a useful one. The short answer is "yes and no": some countries have defaulted, and more than once; others owe far more and have never been in trouble. The useful answer explains **where the difference lies**. This essay takes that apart with ten chapters and seven models you can drag. It starts by separating a household's books from a state's, then uses one equation to see how the debt ratio moves, asks whose money the debt was borrowed in, and what a real default looks like. It then applies the same arithmetic to pensions and retirement age, asks whether spending more money can pay the debt down, and finally looks at where the United States, Japan and China stand at the end of 2026. {.lead}

The models in this essay are simplified toys, used only to make the mechanisms clear. They are not forecasts for any country. Real figures are dated and sourced. Public finance is politically contested, so this essay presents models and evidence without taking any side, and it is not investment advice. Background you will need: how money is created is in [[where-money-comes-from]]; how a rate passes through to bond prices is in [[interest-rates-bonds]] and [[why-one-rate-moves-everything]]; how GDP is calculated is in [[how-an-economy-is-measured]]. {.note}

## A household's books and a state's books {#ch1}

::: strings
toc: Household books and state books
:::

A household borrows and must repay in full; a state usually borrows new money to repay old debt. So "how much is owed" says little on its own. What matters is whether the debt is growing faster than the income it is measured against. {.law}

A family takes out a loan of one million to buy a home, and the bank requires repayment within thirty years, because the family will age and retire, and its income will eventually stop. The bank has to collect while the family can still earn. A government differs from this family in three ways. First, it has no retirement day and can go on existing indefinitely. Second, its income is tax, and tax grows along with the whole economy. Third, some governments can issue their own currency, and their debt is written in that currency.

So when a government's debt comes due, it usually does not "pay it off" out of tax revenue. It issues new debt and uses the proceeds to repay the old, which is called **rolling over** the debt. As long as someone is willing to buy the new debt, the old debt can always be repaid on time. The question then changes from "can it pay everything back?" to two other questions: **is the debt growing relative to the government's income?** and **might a day come when no one will lend to it?** Each later chapter of this essay answers one of these two.

::: diagram dg-ledger keys=dg.ledger
cap: Figure 1. Four differences between household and government borrowing (schematic). Each row sets a household against a government.
aria: Schematic: household and government side by side, comparing sources of income, term, what happens at maturity, and what happens when they cannot pay
hh: Household
gov: Government
r1: Income
r1a: Wages, stop at retirement
r1b: Tax, grows with GDP
r2: Term
r2a: Decades, repaid in full
r2b: No end date
r3: At maturity
r3a: Repay from income
r3b: Roll over (new debt)
r4: When it cannot pay
r4a: Bankruptcy liquidation
r4b: Default, inflation, cuts
:::

Since debt is compared with income, the most common denominator is **GDP**, the value of everything a country produces in a year (how it is calculated is explained in [[how-an-economy-is-measured#ch1|How an Economy Is Measured, ch. 1]]). Tax revenue is roughly a fixed share of GDP, so "debt as a share of GDP" is roughly "how many years of tax revenue the debt equals" times a constant. To give a sense of scale: on 23 November 2026, the total federal debt of the United States was {=f.usTotal} trillion dollars, of which the part held by the public (including foreigners and the Federal Reserve) was {=f.usPublic} trillion dollars, roughly one year of US GDP.

The comparison has limits. States can also "go bankrupt", and chapter 5 gives three examples. But a national default is not a liquidation: no court can auction off a country's assets. It takes the form of a restructuring after default, or other, less visible means. {.take}

## Deficits are the tap, debt is the bathtub {#ch2}

::: strings
toc: Deficits and debt
:::

The deficit is the part of a year's spending that exceeds that year's revenue; it is a flow. Debt is the running total of past deficits; it is a stock. The deficit less interest is the primary deficit, and it is the part the government can decide for itself in a given year. {.law}

Suppose you put two thousand dollars a month more on a credit card than your salary covers. That two thousand is your monthly "deficit", and the balance you owe is your "debt". The more you owe, the more interest you pay each month, and the interest itself becomes part of your spending. Even if you cut your living costs to match your salary from next month, the interest on the bill keeps you overspending.

A government's accounts work the same way. Split the deficit into two parts: **interest**, which depends on how much was borrowed in the past and at what rate; and the **primary deficit** (the primary balance, with a negative sign), which is spending excluding interest minus revenue. Only this second part is directly caused by this year's tax rates and spending decisions. The next chapter shows that the path of the debt ratio depends on how large each of these two parts is.

Take the US federal government's fiscal 2026 (1 October 2025 to 30 September 2026) as an example. Revenue that year was {=f.rec} trillion dollars, spending was {=f.out} trillion, and the deficit was {=f.def} trillion. Net interest payments were {=f.int} trillion; excluding them, the primary deficit was {=f.prim} trillion. In other words, for every 100 dollars of tax the government collected, {=f.intPer100} dollars went to interest.

::: diagram dg-budget keys=dg.budget
cap: Figure 2. US federal government receipts and outlays in fiscal 2026 (trillions of dollars, drawn to scale). Deficit = net interest + primary deficit. Data: US Treasury, Monthly Treasury Statement, Table 9, as of 30 September 2026.
aria: Bar chart: receipts, outlays (split into net interest and other spending), and deficit (split into net interest and primary deficit)
rec: Receipts
out: Outlays
def: Deficit
int: Net interest
oth: Other spending
prim: Primary deficit
:::

Interest is not something the government can change this year: it is left over from past debt and past rates. The primary deficit is this year's choice. So when people argue about whether the government should tighten, economists usually look at the primary balance, not the total deficit.

These figures cover only the federal government, not state and local governments. The Monthly Treasury Statement is on a cash basis, and "net interest" has already netted out interest between government accounts and other interest income. Other definitions (for example the Congressional Budget Office's) differ by tens of billions of dollars. For how revenue that lags behind spending could bring down a dynasty, see [[why-dynasties-cycle#ch2|Why Did Chinese Dynasties Rise and Fall?, chapter 2]]. {.take}

## r − g: one equation governs the debt ratio {#ch3}

::: strings
toc: r − g: the debt equation
:::

Next year's debt ratio = this year's ratio × (1 + interest rate) ÷ (1 + nominal growth rate) − primary surplus. When the interest rate is below the growth rate, even with a deficit every year the ratio settles at a finite level; when the interest rate is above the growth rate, without a large enough surplus the ratio keeps climbing. {.law}

The same equation, seen from the bond market (where r comes from), is told in [[why-one-rate-moves-everything#ch11|Why One Central-Bank Rate Moves the Price of Everything, ch. 11]]. This chapter takes one more step: how large a primary surplus is needed to hold the ratio steady.

Suppose you owe 100,000 yuan at 3% interest a year and never repay principal, and interest accrues on the unpaid balance; meanwhile your salary grows 5% a year. After ten years you owe more (the arithmetic of interest on interest is in [[compound-interest]]), yet the debt as a share of your salary has fallen, because the denominator is growing faster than the numerator. This is the most important comparison in public debt: the average interest rate on the debt, r, against the nominal growth rate of GDP, g (which includes inflation; nominal versus real is explained in [[how-an-economy-is-measured#ch2|How an Economy Is Measured, ch. 2]]). Which one is larger?

Write it as an equation. Let d be debt as a share of GDP and pb the primary balance as a share of GDP (negative when there is a deficit). Then next year:

::: html ch3-eq
eq: d<sub>next year</sub> = d · (1 + r) ÷ (1 + g) − pb<br>approximately: Δd ≈ (r − g) · d − pb
aria: Debt dynamics equation
:::

The first term is the net effect of two forces: interest makes the debt larger, growth makes the denominator larger. The second term is what the government itself adds or subtracts this year. If r and g differ even a little, multiplied by a large d the first term can outweigh the second.

::: diagram dg-rg keys=dg.rg
cap: Figure 3. The change in the debt ratio in one year, split into two parts (schematic). Interest enlarges the numerator and growth enlarges the denominator; the gap between them, times the existing debt, is one part, and the primary balance adds or subtracts directly.
aria: Schematic: this year's debt ratio is multiplied by 1 plus r, divided by 1 plus g, and reduced by the primary balance, giving next year's ratio
now: This year's d
x1: × (1 + r)
x1s: Interest makes debt grow
x2: ÷ (1 + g)
x2s: Growth enlarges the base
x3: − pb
x3s: Surplus pays some down
next: Next year's d
:::

::: lab ch3-model
model.title: Fifty years of the debt ratio
model.how: Drag the interest rate r, the nominal growth rate g, the primary balance (a negative number is a deficit) and the starting ratio, and watch the gold line. The dashed line is the level the ratio approaches eventually, if there is one. Start by dragging r above g to see what happens.
ctl.r: Interest rate r
ctl.g: Growth rate g
ctl.pb: Primary balance
ctl.d0: Starting ratio
cv.aria: Path of government debt as a share of GDP over fifty years
cv.x: Year →
cv.y: Debt / GDP (%)
cv.ss: Steady state
read.d10: Year 10
read.d30: Year 30
read.ss: Eventually approaches
read.stab: Primary balance needed to hold today's ratio
say.conv: r is {gap} points below g: a primary deficit of {pbAbs}% a year does not push the ratio up without limit; it approaches <em>{ss}%</em>, slower and slower as it nears that level. Year 30: {d30}%.
say.explode: r is {gap} points above g: holding today's ratio steady needs a primary surplus of {stab}% of GDP a year; the current primary balance is {pb}%, short by a margin. The ratio has no ceiling; by year 30 it is at <em>{d30}%</em> and climbing ever faster.
say.shrink: The primary balance of {pb}% is above the {stab}% needed to hold the ratio, so the ratio falls all the way; year 30: <em>{d30}%</em>.
say.drift: r equals g, so interest and growth cancel out, and the primary deficit of {pbAbs}% a year is added to the debt directly, year after year: year 30: <em>{d30}%</em>.
say.flat: The primary balance is exactly the {stab}% needed to hold the ratio, so the ratio stays put at <em>{d30}%</em>.
:::

The default is r = 2%, g = 4%, a primary deficit of 3% of GDP a year, and a starting ratio of 100%. The ratio rises, but more and more slowly: year 30 is {=ch3.d30}%, after which it approaches {=ch3.ss}% without ever exceeding it. That ceiling comes from the equation itself: when d is large enough, the "automatic reduction" (g − r)·d, which comes from r being below g, exactly cancels the deficit each year. As long as r < g, any fixed-size deficit has a finite endpoint.

Now drag r up to 5% and leave everything else alone: year 30 is {=ch3.d30r5}%, and there is no ceiling. Set r and g both to 4%, and after 30 years the result is {=ch3.d30eq}%, the same as the model in [[why-one-rate-moves-everything#ch11|Why One Central-Bank Rate Moves the Price of Everything, ch. 11]] gives for the same inputs. That chapter also covers something this one leaves out: when rates change, the government's average rate catches up only gradually, as old debt matures and is rolled over in batches.

The reading "primary balance needed to hold today's ratio" is pb* = d·(r − g)/(1 + g). With the default parameters it is {=ch3.stab}%: a negative number, meaning the government could run a primary deficit of {=ch3.stabAbs}% of GDP each year and the ratio would not change. This is what economists mean when they say "r − g determines everything": when r < g, a moderate deficit can be sustained for a long time; when r > g, a surplus is needed, and the more debt there is, the larger the surplus required.

The equation is an accounting identity and cannot itself go wrong; what can go wrong are the assumptions. In the model, r, g and the primary balance are constants unrelated to one another. In reality the three pull on each other: g falls in a recession just as the deficit widens (where recessions come from is in [[why-recessions-happen]], and who declares one is in [[how-an-economy-is-measured#ch7|How an Economy Is Measured, ch. 7]]), and higher debt may lead investors to demand a higher r (Laubach (2009), using US data, estimates that each 1-point rise in the expected debt ratio raises long-term rates by about 3–4 basis points; the part of a long-term rate that pays for that risk is the term premium, see [[why-one-rate-moves-everything#ch4|Why One Central-Bank Rate Moves the Price of Everything, ch. 4]]). The equation does not say at what level of debt markets stop lending; that is the subject of the next chapter. {.take}

## Whose money, and in what currency {#ch4}

::: strings
toc: Domestic-currency and foreign-currency debt
:::

A government that borrows in a currency it can issue can always pay its debt at face value, though the price may be inflation; a government that borrows in someone else's currency, once its hard currency runs out, can only default. The difference is not how much is owed, but who can create the money when cash runs short. {.law}

Imagine two people who each owe a thousand meal tickets. The first owes tickets issued by his own canteen, which he runs. The second owes tickets issued by someone else's canteen. If, when the debt falls due, no one is willing to lend to them, the first can print another thousand tickets and repay, though each ticket now buys less food. The second can only pay with the tickets he has saved, and once they run out, he simply cannot pay.

Apply the story to sovereign debt: money is an IOU everyone accepts, and a central bank can create reserves out of nothing (see [[where-money-comes-from#ch2|Where Money Comes From, ch. 2]]). If no one will buy a country's domestic-currency government bonds, its central bank can buy them itself, and the government can pay on time. If the debt is written in dollars, that country's central bank cannot create dollars, and it can only use its foreign-exchange reserves.

So "who holds the government debt and in what currency" matters more than "how much is owed". Government debt in the United States and Japan is almost entirely issued in their own currencies. In September 2026, foreign investors held {=f.usForeign} trillion dollars of US Treasuries, about {=f.usForeignPct}% of the part held by the public; the three largest holders were Japan ({=f.usJapan} trillion), the United Kingdom ({=f.usUK} trillion) and mainland China ({=f.usChina} trillion). Japanese government bonds are held mostly at home: in June 2026, of the {=f.jgbTotal} trillion yen of Japanese government bonds, the Bank of Japan (the central bank) held {=f.jgbBojPct}% (why a central bank comes to buy so much government debt is covered in [[why-one-rate-moves-everything#ch10|Why One Central-Bank Rate Moves the Price of Everything, ch. 10]]), and foreign investors held only {=f.jgbForeignPct}% (or {=f.jgbTbForeignPct}% if short-term treasury bills are included).

::: diagram dg-hold keys=dg.hold
cap: Figure 4. Who holds government debt (drawn to scale). Top: US government debt held by the public, September 2026; bottom: Japanese government bonds (excluding short-term treasury bills), June 2026. Data: US Treasury TIC table 5 and the Treasury's "Debt to the Penny"; Japan's Ministry of Finance, based on the Bank of Japan's flow of funds statistics (preliminary, 17 September 2026).
aria: Two horizontal proportion bars: for US Treasuries, the split between foreign and domestic holders; for Japanese government bonds, the split between the Bank of Japan, other domestic investors and foreign investors
us: US
jp: Japan
fo: Foreign
dom: Domestic (incl. Fed)
boj: Bank of Japan
oth: Other dom.
fo2: Foreign
:::

::: lab ch4-model
model.title: A decade in which no one rolls over the debt
model.how: A government owes 80% of GDP, and a fifth of it falls due each year. From year 1, private investors refuse to roll over part of it. Drag the foreign-currency share and the refusal share, then switch off "the central bank can buy domestic bonds" and see whether the country defaults first or inflates first.
ctl.fx: Foreign-currency share of debt
ctl.stop: Share refused rollover
ctl.buf: FX reserves (% of GDP)
ctl.cb: Central bank can buy domestic bonds
cv.aria: Over ten years, the price level and FX reserves; the year of default is marked
cv.p: Price level (year 0 = 1)
cv.cash: FX reserves
cv.def: Default
cv.x: Year →
read.def: Default
read.infl: Cumulative price rise over ten years
read.ratio: Debt / GDP in the final year
read.cash: FX reserves left
say.default: In year <em>{year}</em>, the hard-currency debt falling due exceeds the FX reserves left, and the government cannot pay: default. Before then, prices had risen {infl} cumulatively.
say.inflate: No default in ten years, because the central bank took on the domestic bonds no one would buy; the cost was a cumulative price rise of <em>{infl}</em> (about {avg} a year). The debt ratio fell from 80% to {ratio}%: inflation "repaid" part of the domestic debt.
say.mild: No default in ten years. Prices rose {infl} cumulatively and the debt ratio is {ratio}%. The refused rollovers are not large enough to empty the FX reserves.
say.buffer: No default in ten years: the rollovers refused were covered from FX reserves, which are left at {cash} of GDP. No money was printed, so there was no extra inflation.
say.calm: Investors kept rolling over as usual, and nothing happened: no default and no extra inflation.
:::

Start with the two extremes, with the other parameters at their defaults (30% of the debt falling due each year is refused rollover, and FX reserves are 15% of GDP). With 0% of the debt in foreign currency, there is no default in ten years, because the central bank buys all the bonds no one wants; the cost is a cumulative price rise of {=ch4.infl0}%, about {=ch4.avg0}% a year, and the debt ratio falls from 80% to {=ch4.ratio0}%. With 100% in foreign currency, there is no inflation, but the reserves run out in year {=ch4.def100} and the government defaults. Split half and half: both happen; prices rise first, but in year {=ch4.def50} it still defaults, because the domestic currency it prints cannot buy dollars.

Next, switch off "the central bank can buy domestic bonds" and set the foreign-currency share back to 0%: all the debt is written in the domestic currency, yet the outcome is the same as if it were all foreign currency, with default in year {=ch4.defEuro}. This is the situation of eurozone members: Greece's debt is denominated in euros, but the euro is not printed by the Greek central bank alone; the next chapter shows the result. Economists call a country's inability to borrow abroad in its own currency "original sin" (Eichengreen and Hausmann, 1999), and the case of a eurozone member is one where a country borrows in a currency it cannot issue. How foreign-currency debt turns a depreciation into a debt crisis is in [[what-sets-an-exchange-rate#ch9|What Sets an Exchange Rate, chapter 9]].

So the model's conclusion, that "a country that issues its own currency is not forced to default," holds under three conditions: the debt is written in the domestic currency, the central bank is willing to buy it, and society accepts the inflation that follows (how inflation moves wealth away from creditors is in [[where-money-comes-from#ch5|Where Money Comes From, ch. 5]]). That does not mean domestic-currency debt never defaults. Russia defaulted on its rouble-denominated short-term government debt in August 1998; that was a policy choice, not an inability to print roubles. Reinhart and Rogoff have compiled 68 documented domestic-debt defaults. Nor does it mean that markets cannot discipline a currency issuer: in September 2022, after the UK announced a large tax-cut plan, long-dated gilt prices plunged, and from 28 September the Bank of England temporarily bought long-dated gilts to stabilise the market (how pension funds' hedges amplified the fall is in [[how-a-crisis-spreads#ch6|Why the Whole Market Runs Short of Cash When One Firm Fails, ch. 6]]). The constraint facing a currency issuer is not "unable to pay" but interest rates, inflation and the exchange rate.

This is a toy: the velocity of money is constant (the quantity theory, see [[where-money-comes-from#ch4|Where Money Comes From, ch. 4]]), there is no interest, real output is unchanged (in real crises output falls sharply), the exchange-rate depreciation follows a fixed formula tied to the size of refused rollovers, and the refusal lasts a full ten years. It shows one thing only: printing money dilutes domestic-currency debt, but cannot dilute foreign-currency debt. How prices move when a government prints money to cover a deficit, and why in the extreme it becomes hyperinflation, is in [[what-makes-prices-rise#ch6|What Makes Prices Rise, and Fall, ch. 6]] and [[what-makes-prices-rise#ch9|ch. 9]]. {.take}

## What a default looks like: Greece, Argentina, Sri Lanka {#ch5}

::: strings
toc: Three defaults
:::

A national default is not a liquidation: no one can seize a country. It is a negotiation in which creditors end up with much less value than they lent, and the country pays with years of recession, inflation, or exclusion from markets. {.law}

A friend owes you 10,000 yuan and cannot repay, and proposes a deal: 1,500 in cash now, a 3,150 IOU repayable in twenty years that pays only 3% interest a year, and the remaining 5,350 is written off. On paper you have "only" lost a little over half. But 20 years of future money is worth little today; if you could have earned 15% elsewhere and discount at that rate, the IOU is worth less than 800, so of the 10,000 you really get back only about 2,300 (the logic of discounting is explained in [[interest-rates-bonds]]). A sovereign restructuring after default works roughly like this.

::: diagram dg-cases keys=dg.cases
cap: Figure 5. Timelines of three sovereign defaults (schematic, not to scale). Argentina and Sri Lanka mainly owed dollar debt; Greece owed euro debt, but Greece cannot issue euros itself.
aria: Timelines: Argentina's default in 2001 and restructurings in 2005 and 2020; Greece's 2010 bailout and 2012 private-sector involvement; Sri Lanka's 2022 suspension of payments, 2023 IMF loan and 2024 bond restructuring
ar: Argentina
gr: Greece
lk: Sri Lanka
ar1: 2001.12 default
ar2: 2005 exchange
ar3: 2020.5 default again
ar4: 2020 restructuring
gr1: 2010.5 first bailout
gr2: 2012.3 private-sector haircut
lk1: 2022.4 suspends external debt payments
lk2: 2023.3 IMF loan
lk3: 2024.12 bond restructuring
:::

**Greece, 2012.** In the March 2012 private sector involvement (PSI), Greece had about 356 billion euros of government debt outstanding, of which about 206 billion euros of privately held bonds were eligible for exchange. For every 100 euros of face value of old debt: {=f.grCut} euros were written off outright, {=f.grEfsf} euros were swapped into short-term notes issued by the European Financial Stability Facility (EFSF), and the remaining {=f.grNew} euros were swapped into new Greek government bonds maturing gradually between 2023 and 2042, with very low coupons. The Greek parliament also passed a law adding collective action clauses, retroactively, to old bonds governed by Greek law: if a majority of creditors agreed, the minority had to accept. About 97% of the eligible bonds were exchanged.

::: lab ch5-model
model.title: How much was lost when old bonds became new ones
model.how: Each 100 of old face value is split into three parts: the part written off, the part swapped into short-term cash notes, and the part swapped into long-term new bonds. Drag the new bond's coupon, its maturity and the discount rate, and see how far "the face value was cut by" differs from "the real value lost".
ctl.cut: Face value written off
ctl.cash: Short-term cash notes
ctl.cpn: New bond coupon
ctl.mat: New bond maturity (years)
ctl.y: Discount rate
cv.aria: For 100 of old face value: the part written off, the cash notes, the present value of the new bonds, and the value lost to discounting on the new bonds
cv.cut: Written off
cv.cash: Cash notes
cv.pv: New bond present value
cv.lost: Lost to discounting
read.value: Value now per 100 of face
read.mkt: Loss at market value
read.sz: Haircut against the old bond's present value
read.face: New bond face value
say: The face value was cut by only {cut}, but the new bonds do not repay principal for {mat} years and pay a coupon of only {cpn}; discounted at {y} they are worth {pv}. With the cash notes, each 100 of face value is now worth <em>{value}</em>, a loss of <em>{mkt}</em> at market value.
:::

The default settings copy Greece's structure, with the new bonds simplified to a single 20-year bond with a 3% coupon, discounted at the 15% yield the market required after the exchange. Per 100 of face value they are now worth only {=ch5.value}, a market-value loss of {=ch5.market}%. The Reserve Bank of Australia, estimating at the time from post-exchange market prices, put the private creditors' present-value loss at about {=f.grNpv}%. A different method (the "haircut" of Sturzenegger and Zettelmeyer) compares the new and old bonds at the same discount rate: the model gives {=ch5.sz}%, while Zettelmeyer, Trebesch and Gulati (2013) estimated {=f.grZtgLow}%–{=f.grZtgHigh}% for this exchange. Lower the discount rate to 5%, and the market-value loss falls to only {=ch5.m5}%: how much a restructuring costs depends to a large extent on how pessimistic you are about the future.

**Argentina, 2001 and 2020.** In December 2001 Argentina stopped paying on about 82 billion dollars of bonds, then the largest sovereign default in history. A 2005 exchange restored payments on about 76% of them; holdout creditors who refused to swap fought in New York courts for more than a decade. On 22 May 2020, Argentina missed an interest payment of about 500 million dollars, defaulting again, and then restructured about 66 billion dollars of foreign-currency debt with private creditors. In both episodes the debt was in dollars and governed by foreign law, the case on the right-hand side of the previous chapter's model.

**Sri Lanka, 2022.** On 12 April 2022, Sri Lanka announced a suspension of most external debt payments. Its external debt exceeded 50 billion dollars, its FX reserves were nearly exhausted, and the country faced shortages of fuel and medicine. It was the first default since independence. In March 2023 the International Monetary Fund approved a loan programme of about 3 billion dollars; the restructuring of its international bonds was completed in December 2024. By August 2025, Sri Lanka's finance ministry said it had reached terms with more than 98% of its external creditors.

The three examples share a common feature: each defaulted on money that the country itself could not print. That is also what "a country going bankrupt" really looks like: no auction, no closing of doors, only a forced renegotiation of the price, and the hardship ordinary people endured in the years before and during the talks.

The model covers one bond and one discount rate. It ignores the GDP-linked warrants in the Greek exchange, the different coupons and step-ups on the various new bonds, and the loss of output that a default itself causes to the country; research on that last point reaches very different conclusions. For a king weighed down by interest before 1789, see [[what-caused-the-french-revolution#ch2|What Caused the French Revolution?, chapter 2]]. {.take}

## Pensions: one multiplication {#ch6}

::: strings
toc: Pay-as-you-go pensions
:::

A pay-as-you-go pension has no pool that can be "spent down": contributions from today's workers are paid out immediately to today's retirees. To balance the books, only one multiplication is needed: contribution rate = replacement rate × dependency ratio. {.law}

In a household, three working children supporting one elderly parent each need to set aside only a small share of their wages; if one child must support two parents, that child has to set aside a much larger share. The "pay-as-you-go" part of social pension insurance scales this up to the whole country: workers paying in this year fund the retirees paid out this year. It is also longevity insurance: no one knows how long they will live, and a pension paid monthly until death spreads the risk of "living too long for one's savings" across everyone (see [[risk-pooling]]; how an individual pools the same risk with an annuity is in [[how-long-will-the-money-last#ch7|chapter 7 of How Long Will the Money Last?]]).

Written as an equation: contribution rate τ × average wage w × number of contributors = average pension b × number of retirees. Dividing both sides gives

::: html ch6-eq
eq: τ = (b ÷ w) × (number of retirees ÷ number of contributors)
aria: Balance condition for a pay-as-you-go pension
:::

b ÷ w, the pension as a share of the working wage, is called the **replacement rate**; the number of retirees ÷ the number of contributors is called the **system dependency ratio**. With a replacement rate of 40% and two people supporting one retiree (a dependency ratio of 0.5), the required contribution rate is 20%.

::: diagram dg-payg keys=dg.payg
cap: Figure 6. Pay-as-you-go: this period's contributions are paid out this period (schematic). The balance condition is "contribution rate × wage × number of contributors = pension × number of retirees".
aria: Schematic: working contributors pay a contribution rate times their wage, which enters this period's account and is paid out as pensions to retirees
w: Working contributors
wsub: Pay τ × wage
pool: This period's account
poolsub: What comes in goes out
r: Retirees
rsub: Receive b
eq: τ × w × contributors = b × retirees
:::

So in a pay-as-you-go system, the question "will the pension run out?" is better asked as "which of the three numbers has to change?" If the dependency ratio rises, either the contribution rate goes up, or the replacement rate comes down, or people work a few more years and change the ratio, or the state tops it up from elsewhere (which brings us back to the debt equation in chapter 3). In China, the statutory contribution rate for urban employee basic pension insurance is {=f.cnEmp}% for employers (from May 2019) plus {=f.cnInd}% for individuals. It is a mixed system of "social pooling plus individual accounts", not a pure pay-as-you-go scheme, but the arithmetic of the pooled part is this same multiplication.

::: lab ch6-model
model.title: The dependency ratio in an illustrative population
model.how: Below is an illustrative population: after a peak in births, the number of births falls over a long period. Drag the year and watch the age structure grow older; then drag the retirement age and the replacement rate, and read off the contribution rate needed to balance the books. This is not a forecast for any real country.
ctl.year: Year
ctl.ret: Retirement age
ctl.repl: Replacement rate
cv.aria: Age distribution of the illustrative population, with working contributors and retirees in different colours
cv.young: Under 20
cv.work: Working (80% contribute)
cv.ret: Retired
cv.age: Age
read.ratio: Contributors : retirees
read.dep: System dependency ratio
read.tau: Contribution rate needed
say: In {year}, {ratio} contributors support 1 retiree; with a replacement rate of {repl}, balancing the books needs a contribution rate of <em>{tau}</em>.
:::

The default is 2025, retirement at 60, and a replacement rate of 45%: the contribution rate needed is {=ch6.t2025}%. Keep the rules the same and move to 2050, when the birth-peak generation has all retired, and it needs {=ch6.t2050}%. Raising the retirement age to 63 in the same year gives {=ch6.t2050r63}%; raising it to 65 gives {=ch6.t2050r65}%. Each extra year of retirement age does two things at once: it removes a batch of retirees and adds a batch of contributors, so its effect on the dependency ratio is bigger than it looks.

The population is invented: births peak in 1962–1975 and then fall for a long time after 1990, survival follows a fixed mortality curve (life expectancy at birth of about {=ch6.le} years), there is no migration, and life expectancy does not rise over time. Real life expectancy is rising, which would make ageing faster than shown here. The model also assumes everyone retires at the same age, that a fixed 80% of the working-age population contributes (real employment and participation rates move with the economy; how they are measured is in [[how-an-economy-is-measured#ch6|How an Economy Is Measured, ch. 6]]), and that the replacement rate does not change over time. Its purpose is to show how each number in the multiplication moves, not to estimate the real contribution rate of any country. {.take}

## Raising the retirement age: which lever? {#ch7}

::: strings
toc: Raising the retirement age
:::

Delaying retirement changes both the numerator and the denominator of the dependency ratio: fewer people draw pensions, and more people pay in. It can offset part of the rise in contribution rates caused by ageing; in this illustrative population it cannot offset all of it. {.law}

On 13 September 2024, the Standing Committee of the National People's Congress adopted a decision on gradually raising the statutory retirement age. From 1 January 2025, over 15 years, the statutory retirement age for male workers will rise from 60 to 63, and for female workers from 50 and 55 to 55 and 58 respectively. The pace is set by birth month: male workers and women originally retiring at 55 have their age raised by one month every four months, and women originally retiring at 50 by one month every two months. From 1 January 2030, the minimum contribution years needed to receive a monthly pension rise by six months a year, from 15 years to 20 years. Workers may, under certain conditions, retire early or late by up to 3 years, but not earlier than the original statutory age.

For background: at the end of 2025, people aged 60 and over made up {=f.cn60}% of China's population, and those aged 65 and over made up {=f.cn65}% (National Bureau of Statistics).

::: diagram dg-sched keys=dg.sched
cap: Figure 7. Three paths under the gradual raising of the statutory retirement age, plotted by the year each cohort reaches its original retirement age; the change is complete within 15 years. Data: decision of the Standing Committee of the National People's Congress, 13 September 2024.
aria: Line chart: male workers from 60 to 63, female cadres from 55 to 58, female workers from 50 to 55, from 2025 to 2040
x0: 2025
x1: 2040
men: Male workers 60 → 63
wc: Female workers (orig. 55) 55 → 58
ww: Female workers (orig. 50) 50 → 55
:::

Place this male-worker path into the illustrative population of chapter 6 (the model has one sex and one retirement age, so only one path fits), and compare the contribution rates needed over fifty years under three rules.

::: lab ch7-model
model.title: Retire at 60, delay by three years, or keep delaying
model.how: The grey line retires everyone at 60; the cyan line follows the 2025 plan, raising the age to 63 over 15 years; the gold line keeps raising the age at the same pace after 2040, up to a cap you set. Drag the cap and the replacement rate and see how far the three lines split apart by 2050.
ctl.tgt: Cap on continued delays
ctl.repl: Replacement rate
cv.aria: From 2025 to 2075, the contribution rate needed to balance the books under three retirement rules
cv.none: Retire at 60
cv.grad: 60 → 63 (2025–2040)
cv.more: Keep raising to the cap
cv.x: Year →
cv.y: Contribution rate needed (%)
read.n: In 2050: retire at 60
read.g: In 2050: raised to 63
read.c: In 2050: keep raising
read.share: Share of the rise offset by raising to 63
say: From 2025 to 2050, if everyone retires at 60, the contribution rate needed rises from {n0} to <em>{n}</em>; raising the age to 63 gives {g}, offsetting {share} of that rise; continuing to raise it to age {tgt} gives {c}.
:::

With a replacement rate of 45%, retiring at 60 means the contribution rate needed rises from {=ch7.n2025}% in 2025 to {=ch7.n2050}% in 2050. Following the plan to 63 gives {=ch7.g2050}% in 2050, offsetting {=ch7.share}% of that rise. In this illustrative population, a three-year delay is a fairly thick lever, but even after pulling it the line still rises: the remainder must be borne by a higher contribution rate, a lower replacement rate, fiscal subsidies, or later retirement. The model shows how thick each lever is, not which one to pull; that is a value judgment about who works a few more years, who receives a little less, and who pays a little more in tax.

The model leaves out several things: people who delay retirement may not find work, or may not be healthy enough to keep working; raising the minimum contribution years changes who is eligible for a pension; raising the birth rate takes twenty years to affect the contributing population; and wage growth, in a system where pensions track wages, does not change this multiplication. {.take}

## Fiscal multipliers: how much more the economy grows when government spends {#ch8}

::: strings
toc: Fiscal multiplier
:::

Each dollar the government spends becomes someone else's income, part of which is spent again, and so on round after round; each round leaks some out (through taxes, savings, or imports), and the total is the multiplier. If the multiplier is large enough, the debt ratio can even fall in the year the government borrows to spend; but how large the multiplier is, the evidence does not settle. {.law}

Suppose the government spends 100 yuan to repair a road. The workers receive wages, pay tax, and spend most of the rest on food; the vegetable seller has more income, pays tax and spends part of it, perhaps at the barber, or on an imported phone. The first round is the idea that "your spending is someone else's income" ([[scarcity-moves#c8|Scarcity Moves, ch. 8]]). At each turn some part leaks out: taxes paid to the government, money saved, money that flows abroad.

::: diagram dg-rounds keys=dg.rounds
cap: Figure 8. The government spends 100, and in each round 46 is spent again at home (marginal propensity to consume 0.8, tax rate 30%, imports 10% of income); the rounds shrink (drawn to scale).
aria: Shrinking bar chart: round 0 is 100, and each later round is 0.46 times the previous one, with the running total marked alongside
r0: Round 0
r1: Round 1
r2: Round 2
r3: Round 3
r4: Round 4
sum: Cumulative → 185
:::

::: lab ch8-model
model.title: One borrowed outlay, passed round after round
model.how: The government borrows to spend an amount equal to 1% of GDP. Drag the propensity to consume, the tax rate and the import share, and see how much is left each round and the running total. "Central bank offset" is the share of the stimulus cancelled when the central bank raises rates. At the bottom right, read whether this year's debt ratio rises or falls.
ctl.c: Propensity to consume
ctl.t: Tax rate
ctl.m: Imports as a share of income
ctl.th: Central bank offset
ctl.n: Rounds shown
cv.aria: Bar chart of new income in each round, and a line for the cumulative multiplier
cv.inc: New income each round
cv.cum: Cumulative multiplier
cv.lim: Limit
cv.x: Round →
read.kn: Multiplier for the first n rounds
read.k: Multiplier (all rounds)
read.debt: New debt in the first year (% of GDP)
read.dr: Change in the debt ratio in the first year
say.down: Multiplier <em>{k}</em>: the extra output brings back tax of {tax}% of GDP, new debt is only {debt}%, and because GDP has grown the debt ratio actually <em>falls by {dr}</em>. As long as the multiplier is above {be}, the ratio falls in the year of borrowed spending.
say.up: Multiplier <em>{k}</em>: the tax brought back is only {tax}% of GDP, new debt is {debt}%, and the debt ratio <em>rises by {dr}</em>. Starting from debt equal to GDP, the multiplier must exceed {be} for the ratio to fall in that year.
:::

With the default parameters (propensity to consume 0.8, tax rate 30%, imports 10% of income, no central bank offset), each round {=ch8.a} of the amount is spent again, and the multiplier is 1 ÷ (1 − {=ch8.a}) ≈ {=ch8.k}. The extra output brings back tax of {=ch8.tax}% of GDP, so of the 1% borrowed, only {=ch8.debt}% becomes new debt; GDP grows by {=ch8.k}%, and the debt ratio goes from 100% to {=ch8.ratio}%. The threshold for the ratio to fall is simple: with a starting debt ratio of d and tax rate t, the multiplier must exceed 1 ÷ (t + d), which here is {=ch8.be}.

The multiplier given by this textbook model is larger than empirical studies usually estimate. Ramey (2019), surveying the past decade of research, finds that the average estimate of the government purchases multiplier in most studies lies between {=f.rameyLow} and {=f.rameyHigh}. Why lower? The "central bank offset" in the model is one reason: when the economy does not need more demand, the central bank raises rates and cancels part of the stimulus (see [[why-one-rate-moves-everything#ch7|Why One Central-Bank Rate Moves the Price of Everything, ch. 7]]). Set the offset to 0.5 and the multiplier falls to {=ch8.k50}, and the change in the debt ratio becomes {=ch8.dr50} points. Whether the multiplier is larger in a recession, or when rates are already at zero, remains disputed: Auerbach and Gorodnichenko (2012) found it larger in recessions, while Ramey and Zubairy (2018), using a longer US dataset, found no stable difference.

Now apply the chapter 3 equation once more: the fall in the debt ratio happens only in the year of spending. When the spending stops, the extra output disappears too, leaving only the {=ch8.debt}% of new debt, and the ratio ends up higher than before. Borrowing to stimulate can "pay for itself" only if the stimulus raises output for good (for example by avoiding permanent damage to the workforce from long-term unemployment; how a shortfall in demand makes an economy produce less is in [[why-recessions-happen#ch1|Why the Economy Suddenly Produces Less, ch. 1]]). DeLong and Summers (2012) set out the conditions for this case, and how widely it holds is still disputed.

The model is static: it has no interest rates or expectations, no capacity constraints, no Ricardian equivalence (households saving more because they expect future taxes), and the multiplier does not change with economic conditions. {.take}

## Where the frontier is (November 2026) {#ch9}

::: strings
toc: Where the frontier is
:::

By the end of 2026, the United States was paying more in interest each year than on defence; Japan's debt ratio was falling because its rates were well below its growth rate; China was converting hidden local-government debt into explicit debt. All three borrow in their own currencies, so the real questions come down to r − g and whether the political system can produce a primary surplus. {.law}

Below, the facts that can be checked are separated into three kinds: what has happened and can be verified in published data; what results when those data are put into this essay's models; and the forecasts of institutions and the claims of various parties.

### Established: published data {#h.est .sub3}

- <span class="tag h">Established</span> **US interest now exceeds defence.** In fiscal 2026, US federal net interest was {=f.int} trillion dollars and defence spending {=f.def2} trillion; in fiscal 2025 they were {=f.int25} trillion and {=f.def25} trillion (US Treasury, Monthly Treasury Statement, Table 9, checked 25 November 2026). On 31 October 2026 the average interest rate on marketable Treasury debt was {=f.usAvg}%. On 16 May 2025 Moody's downgraded the US rating from Aaa to Aa1; none of the three major rating agencies now gives the United States its top rating. {#e1}
- <span class="tag h">Established</span> **Japan: high gross debt, much lower net debt, and lower rates.** An IMF article (Anand and Khan, 1 September 2026) puts Japan's public debt at about {=f.jpGross}% of GDP, the highest among advanced economies; net of the cash and deposits the government holds, net debt is about {=f.jpNetN}%, and net of loans and bonds held, about {=f.jpNetB}%. In 2025 the effective interest rate on the debt (interest paid ÷ debt) was only {=f.jpR}%, against nominal GDP growth of {=f.jpG}%. {#e2}
- <span class="tag h">Established</span> **China: turning hidden debt into explicit debt.** On 8 November 2024, the Ministry of Finance announced that hidden debt of local governments at the end of 2023 stood at {=f.cnH23} trillion yuan, and introduced a package: an increase of {=f.cnSwap} trillion yuan in local-government debt quota to swap hidden debt (2 trillion a year over 2024–2026), and 800 billion yuan a year from new special-purpose bonds over 2024–2028, a total of {=f.cnSpecial} trillion yuan for paying down debt. The State Council's report on the management of government debt in 2025, published on 31 August 2026, says that national government debt at the end of 2025 was {=f.cnTotal} trillion yuan, of which central government bonds were {=f.cnCentral} trillion and local government statutory debt {=f.cnLocal} trillion; hidden debt had fallen to {=f.cnHidden} trillion; and the liabilities ratio including hidden debt was {=f.cnRatio}%. {#e3}

::: diagram dg-cn keys=dg.cn
cap: Figure 9. Several measures of China's government debt (percent of GDP, drawn to scale). The first two are the official end-2025 figures (State Council report, published 31 August 2026); the third is the IMF's "augmented" measure, which also counts the debt of local-government financing vehicles (Article IV consultation, 18 February 2026).
aria: Three horizontal bars: statutory liabilities ratio 68.5%, including hidden debt 73.2%, IMF augmented measure 126.6%
a: Statutory debt
b: Including hidden debt
c: IMF augmented measure
:::

### Demonstrated: putting the data into the chapter 3 model {#h.demo .sub3}

Putting the readings above into the chapter 3 equation answers the question: "What happens if this set of r and g stays the same?"

::: lab ch9-model
model.title: The chapter 3 equation with real readings
model.how: Choose an economy; the readings are its most recent debt ratio, average interest rate and nominal growth rate. Drag "rates rise" to see how the primary balance needed to hold the ratio changes, and what happens over 30 years at the assumed primary balance.
ctl.who: Economy
who.us: United States, Q2 2026
who.jp: Japan, 2025
ctl.dr: Rates rise
cv.aria: Path of the debt ratio over the next 30 years, given the chosen readings and rate change
cv.x: Year →
cv.y: Debt / GDP (%)
read.rg: r − g
read.stab: Primary balance needed to hold the ratio
read.pb: Assumed primary balance
read.d30: After 30 years
say.us: United States: r − g = {rg}; the primary balance needed to hold {d0}% is {stab}; at the 2.6% primary deficit of the Congressional Budget Office's 2026 projection, the ratio is <em>{d30}%</em> after 30 years.
say.jp: Japan: r − g = {rg}; the primary balance needed to hold {d0}% is {stab}; assuming a balanced primary budget (illustrative only), the ratio is <em>{d30}%</em> after 30 years.
:::

- <span class="tag m">Demonstrated</span> **United States.** Using the readings for Q2 2026 (debt held by the public of about {=f.usD}% of GDP, average rate {=f.usR}%, nominal growth {=f.usG}%, taken from [[why-one-rate-moves-everything#ch11|chapter 11 of the essay mentioned above]]), the primary balance needed to hold the ratio steady is {=ch9.usStab}%, meaning a primary deficit of about {=ch9.usStabAbs}% could be sustained. The 2026 primary deficit was about {=f.cboPd}%, somewhat above that limit, so the ratio drifts upward: about {=ch9.usD30}% after 30 years. But part of this period's g is inflation; each 1-point rise in the rate (other things equal) raises the primary balance needed to hold the ratio by about {=ch9.usPer1} percentage points. {#d1}
- <span class="tag m">Demonstrated</span> **Japan.** With r = {=f.jpR}% and g = {=f.jpG}%, the primary balance needed to hold the ratio at {=f.jpGross}% is {=ch9.jpStab}%, meaning a primary deficit of about {=ch9.jpStabAbs}% of GDP could be sustained without the ratio rising. This is the arithmetic behind Japan's "high debt and no trouble": the debt is not less heavy, but r is nearly 4 points below g. If r rose to equal g, the primary balance needed would be zero; if r were 1 point above g, a primary surplus of about {=ch9.jpStabPlus1}% would be needed. {#d2}

### Forecasts and claims {#h.claim .sub3}

- <span class="tag l">Forecast</span> **US Congressional Budget Office** (February 2026): under current law, federal debt held by the public is projected to rise from about {=f.cbo26}% of GDP at the end of fiscal 2026 to {=f.cbo36}% in 2036. In two higher-rate scenarios it published on 8 October 2026, the 2036 figures are 124.4% and 133.1%. {#c1}
- <span class="tag l">Forecast</span> **International Monetary Fund**, *Fiscal Monitor* (April 2026): global public debt was just under 94% of GDP in 2025 and is projected to reach 100% by 2029; the same report notes that Japan's 10-year government bond yield reached 2% and its 30-year yield 3.4% in December 2025 and stayed above those levels afterwards, so cheap old debt is rolled over at higher rates as it matures. The IMF's estimate of China's augmented-measure debt rises from {=f.cnImf25}% in 2025 to {=f.cnImf30}% in 2030, and it recommends restructuring unsustainable local-government financing vehicle debt through a bankruptcy framework. {#c2}
- <span class="tag l">Contested</span> **Will r − g stay negative?** Blanchard (2019, presidential address to the American Economic Association) notes that for most of US history r < g, so the fiscal cost of moderate public debt may be low; critics stress that both r and g are uncertain, and that the more debt there is, the higher r may go. Japan's case is cited on both sides: one side says it shows high debt can be sustained for a long time; the other says it depends on extremely low rates, and Japan's long-term rates are already rising (see the previous item). {#c3}
- <span class="tag l">Contested</span> **Fiscal dominance.** If markets begin to believe that the government will lighten its debt through inflation, it becomes harder for the central bank to control inflation. Sargent and Wallace (1981) first wrote this case down; economists disagree on whether it is a realistic risk in the major economies. {#c4}

The data in this chapter are the most recent available as of 25 November 2026; sources are listed at the foot of the page. The model projections show only the direction of change "if the readings stayed the same", not a forecast. {.take}

## Before you hear "this country is going bankrupt", ask five questions {#ch10}

::: strings
toc: Five questions to ask
:::

How much a country owes, on its own, does not tell you whether it will run into trouble. Put it into the five questions below and you can roughly judge where the risk lies and who will pay the cost. {.law}

{.qs}
- **What currency is the debt in?** Domestic currency, foreign currency, or a currency the country cannot issue, as the eurozone members do. Only the last two can default for lack of money (chapters 4 and 5). {#q1}
- **Is r above or below g, and how long can that last?** When r < g, with a moderate deficit the ratio settles at a finite level; when r > g, the primary surplus needed grows along with the debt (chapter 3). {#q2}
- **How far is the primary balance from "holding the ratio steady"?** Compute pb* = d·(r − g)/(1 + g) and compare it with the actual primary balance; the gap is the money that politics must find (chapters 2, 3 and 9). Who pays it is settled by votes in the end; how elections turn individual preferences into one decision is in [[same-votes-different-winner#ch3|Same Ballots, Different Winner, ch. 3 (the median voter)]], and who really bears a tax is in [[where-taxes-fall]]. {#q3}
- **Who holds it, and when does it fall due?** Foreign investors, domestic banks, the domestic central bank. The more concentrated the maturities, the more vulnerable to a single failed rollover (chapter 4); everyone fearing that others will not roll over, and so refusing first, is the same game as a bank run ([[where-money-comes-from#ch3|Where Money Comes From, ch. 3]]). {#q4}
- **If there is no default, who pays?** Inflation, higher taxes, spending cuts, higher contribution rates, lower replacement rates, a later retirement age: each one is a cost borne by some group of people. Pensions work the same way: a pay-as-you-go system never "runs out", but one of the three numbers (contribution rate, replacement rate, retirement age) must move (chapters 6 and 7). {#q5}

Back to the opening question: a country that borrows in its own currency and has its own central bank is unlikely to go bankrupt the way a company does, but it can quietly pass the cost to some people through inflation, higher taxes and spending cuts. A country that borrows in foreign currency, or in a currency it cannot itself issue, can go bankrupt, and has done so repeatedly. {#sum .sum}

::: footer
**Sources.** United States: Treasury, Monthly Treasury Statement, Table 9 (fiscal 2026, to 30 September 2026, read via api.fiscaldata.treasury.gov); "Debt to the Penny" (30 September and 23 November 2026); average interest rate on marketable debt (31 October 2026); TIC table 5 (September 2026); Congressional Budget Office, *The Budget and Economic Outlook*, February 2026, and its 8 October 2026 rate scenarios; Q2 2026 readings from FRED, as sourced in [[why-one-rate-moves-everything]]; news coverage of Moody's rating change of 16 May 2025. Japan: Anand and Khan, "Japan's Debt Beyond the Headlines," IMF *Finance & Development*, September 2026; Japan Ministry of Finance, holders of government bonds (based on the Bank of Japan flow-of-funds statistics, preliminary, 17 September 2026). China: Decision of the Standing Committee of the National People's Congress on gradually raising the statutory retirement age (13 September 2024, gov.cn); Ministry of Finance press conference (8 November 2024); State Council report on government debt management in 2025 (31 August 2026, as reported by CNA); National Bureau of Statistics, *Statistical Communiqué on the 2025 National Economic and Social Development*; General Office of the State Council, Document No. 13 (2019); State Council, Document No. 38 (2005) (individual accounts at 8% of the contribution wage); IMF Article IV press release on China (18 February 2026). Defaults: Reserve Bank of Australia, *Statement on Monetary Policy* (May 2012), Box B; Zettelmeyer, Trebesch and Gulati (2013), *Economic Policy* 28(75); US Congressional Research Service on Argentina's debt; S&P commentary on Argentina's 2020 restructuring; IMF Working Paper WP/25/175, the IMF press release of 20 March 2023 (Sri Lanka's Extended Fund Facility) and the Sri Lankan finance ministry's announcements; Bank of England announcement of 28 September 2022; Reinhart and Rogoff (2011), *Economic Journal* 121(552). Multipliers: Ramey (2019), *Journal of Economic Perspectives* 33(2); Auerbach and Gorodnichenko (2012); Ramey and Zubairy (2018); DeLong and Summers (2012). Debt and interest rates: Laubach (2009), *Journal of the European Economic Association* 7(4); International Monetary Fund, *Fiscal Monitor*, April 2026. Item-by-item sources, and points not yet verified, are listed in the BRIEF.md in this page's directory.

**Model.** Chapters 3 and 9 use the debt dynamics equation d′ = d(1 + r)/(1 + g) − pb; chapter 4 is a quantity-of-money model with constant velocity plus a hard-currency buffer; chapter 5 computes the market loss from the present value of bonds, and the Sturzenegger–Zettelmeyer haircut; chapters 6 and 7 are the pay-as-you-go balance condition on an illustrative population (a long decline after a birth peak, Gompertz mortality, no migration); chapter 8 is a Keynesian multiplier with taxes and import leakage. Everything is in models.js, and every number on the page is recomputed from the model by tests/models.cjs. This essay was written by AI (Claude) and is not investment advice.
:::
