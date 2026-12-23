---
lang: en
title: What a Stock Is Worth · A Hands-on Essay
desc: The same company, its business barely changed, can see its share price swing thirty percent in a year. Starting from “a share is a claim on future cash”, the essay works through discounting, the Gordon growth model, P/E and Shiller's CAPE, the equity risk premium, CAPM and factors, efficient markets and excess volatility, why most active funds trail the index, bubbles, and the market concentration and AI-investment debate of November 2026. Ten models you can push, eight diagrams; mechanisms and evidence only, not investment advice.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pt: {v} pts
u.yr: {v} yr
u.x: {v}×
u.money: ¥{v}
u.mo: {v} mo
u.none: no finite price
u.never: never enough
:::

# What a Stock Is Worth {#hero}

::: strings
kicker: Investment · Basics · A hands-on essay
:::

A company's business barely changes over a year,<br>yet its share price can rise thirty percent and then fall thirty percent. What is the price paying for? {.sub}

A seller of seasoning has about the same sales and about the same profit this year as last, yet its share price can go from ¥40 to ¥52 and back to ¥38 within a year. If the share price were "what the company is worth", and the company hardly changed, why would the price move so much? This essay asks one question: **what is a share price paying for?** The answer comes in four parts. Chapters 1–4 cover the skeleton of the price: a share is a claim on future cash, the price is that cash discounted back to today, and the P/E ratio is the same idea written another way. Chapters 5–7 ask where the discount rate comes from: the risk-free rate plus the compensation for bearing risk, and which kinds of risk are actually paid for. Chapters 8–10 show how the market builds all this into the price, why most professional stock pickers fail to beat an index that picks nothing, and when a price can drift away from the cash behind it. Chapter 11 is the state of play in November 2026. {.lead}

Background reading: [[compound-interest]] (discounting), [[risk-return]] and [[diversification]] (risk, return and correlation). For how an interest rate reaches every asset, see [[why-one-rate-moves-everything]]. Every model is a real idea from a textbook or an original paper, only at small scale; the last paragraph of each chapter says what the model leaves out. **This essay explains the principles and the evidence behind valuation. It does not judge whether to buy or sell any company, industry or market, and it is not investment advice.** The essay was written by an AI. {.note}

## What a share is: a claim on future cash {#ch1}

::: strings
toc: What a share is
:::

A share is a claim on a company's residual cash: what is left after revenue has paid for costs, interest and tax. The company either pays that out to shareholders or keeps it to reinvest on their behalf. The value of a share can ultimately come only from that cash. {.law}

Suppose a noodle shop's owner wants ten people to each put in money for a tenth of the shop. How much should you pay? You would not ask what the tables and chairs are worth. You would ask how much the shop will leave over each year, how much of that you would get as your tenth, and for how many years. The tables and chairs matter in one case only: when the shop closes and its assets are sold to pay people out.

A listed company works the same way, only bigger and with more owners. Figure 1 shows the order in which ¥1 of revenue reaches shareholders. Employees, suppliers, lenders and the government all come before shareholders, and their claims are fixed in advance. Shareholders get what is **left over**, which is why they are called the residual claimants. What is left has three destinations: a **dividend**, a **buyback** (the company buys back its own shares and cancels them, so each remaining share gets a bigger slice, much like paying cash out), or **retention**, reinvesting the money in the hope of more residual cash later.

::: diagram dg-claim keys=dg.claim
cap: Figure 1. The order in which ¥1 of revenue reaches shareholders: first employees and suppliers, then lenders' interest, then tax. What is left belongs to shareholders, who receive it as dividends, buybacks or retained earnings. Schematic, not to scale.
aria: Diagram: revenue is reduced in turn by operating costs, interest and tax; the remaining net profit is split into dividends, buybacks and retained reinvestment, and shareholders receive all of the residual
rev: Revenue
cost: Employees, suppliers (operating costs)
int: Lenders (interest)
tax: Government (tax)
ni: What is left: net profit, for shareholders
div: Dividends
buy: Buybacks
ret: Retained
loop: Retained → growth
first: Paid first
last: Paid last
:::

This point shapes everything that follows. Buying a share is not buying a number that might rise; it is buying a stream of cash that arrives in the future, in amounts nobody knows in advance. A share price can change for two reasons: people's estimate of that cash has changed, or people's view of what future money is worth today has changed. The seasoning company's business did not change, so the move was most likely the second kind. [[stocks-bonds]] explains who gets paid first, shareholders or bondholders. This essay goes on to ask what the last claim, the one paid out last, is worth today.

Figure 1 shows only one year. Shareholders get a residual every year, and the later years are more uncertain. Turning them into a price today takes the tool in the next chapter. {.take}

## Discounting: what a dollar tomorrow is worth today {#ch2}

::: strings
toc: Discounting: a dollar tomorrow
:::

A payment received in the future is worth its amount divided by (1 + r) raised to the number of years. The value of a share is the sum of all the cash it will pay shareholders in the years ahead, each discounted; and most of that value comes from the distant future. {.law}

¥100 put into an account paying 8% a year becomes ¥108 after one year. Going the other way, ¥108 received in a year is worth ¥100 today, and ¥100 received in two years is worth 100 ÷ 1.08² ≈ ¥85.7 today. This is called **discounting**, and r is the **discount rate**. Compounding and discounting are the same idea seen from two ends: [[compound-interest]] derives it in full, and [[why-one-rate-moves-everything#ch1|chapter 1 of the essay on one central-bank rate]] applies it to bonds.

A share does not pay a single sum but a stream: D<sub>1</sub> in year 1, then growing at g each year. Adding up each year's cash discounted back to today gives the **present value** of the share:

P = D<sub>1</sub>/(1+r) + D<sub>1</sub>(1+g)/(1+r)<sup>2</sup> + D<sub>1</sub>(1+g)<sup>2</sup>/(1+r)<sup>3</sup> + … {.formula #f1}

This is the **dividend discount model**. John Burr Williams wrote it down in 1938. If you replace "dividends" with "free cash flow the company could distribute", you get the **discounted cash flow (DCF)** method. Both have the same skeleton: future money, discounted by how far away it is, then added up.

::: lab ch2-model
model.title: A stream of cash, discounted back to today
model.how: Drag the discount rate r and the growth rate g. The grey bars are the cash shareholders get each year; the gold bars are those amounts discounted back to today. The cyan line is the cumulative share of the total present value, from year 1 up to year n. See how many years it takes the line to reach 50%.
ctl.r: Discount rate r
ctl.g: Growth rate g
read.p: Total present value (¥4 in year 1)
read.s10: Share from the first 10 years
read.s30: Share from the first 30 years
read.half: Half the value arrives by year
cv.x: Year →
cv.y: ↑ Cash each year (¥)
cv.y2: Cumulative share →
cv.cash: That year's cash
cv.pv: Discounted to today
cv.cum: Cumulative share
cv.aria: Bar chart: the cash shareholders receive each year for the next 60 years, the present value of each, and the cumulative share of present value
say.ok: With r = {r} and g = {g}, the share is worth ¥{p}. The cash from the first 10 years makes up only <em>{s10}</em> of that, and half the value is not collected until year {half}.
say.none: r is not above g: distant cash, discounted, grows larger rather than smaller and the sum never ends, so this model gives no price.
:::

The default values are r = 8% and g = 4%, with ¥4 paid in year 1. The share is worth ¥{=ch2.P}, but the cash from the first 10 years adds up to only {=ch2.s10} of that, and the first 30 years only {=ch2.s30}. Half the value is not collected until year {=ch2.half}. Buying a share is largely paying today for money that arrives twenty or thirty years from now.

Two consequences follow. First, the most important numbers in a valuation are the ones that are hardest to see: whether this company will still exist in twenty years, and how much it will earn then. Second, distant cash is very sensitive to the discount rate: a small move in r changes (1 + r) raised to a power of several dozen by a lot. The next chapter works out both points.

The model assumes the cash grows at g every year, forever. In reality companies decline and fail, and growth is not a straight line. Part of this uncertainty goes into r (chapter 6), and part into the estimate of the cash itself. {.take}

## The Gordon growth model: one denominator decides everything {#ch3}

::: strings
toc: The Gordon growth model
:::

A stream of cash growing forever at g has a present value that collapses into a short formula, P = D<sub>1</sub>/(r − g). The price is set by the denominator r − g: when r and g are close together, a small change in r makes the price change many times over. {.law}

Two people are valuing the same company, and both expect it to pay shareholders ¥4 next year. One discounts at 8% and expects long-run growth of 4%, and gets ¥100. The other also discounts at 8% but expects 6% growth, and gets ¥200. They agree completely about next year. Two percentage points of disagreement about "forever" growth doubles the value.

Add up the infinite sum from the previous chapter. It is a geometric series with ratio q = (1+g)/(1+r). As long as r > g, q is below 1, and the sum converges to:

P = D<sub>1</sub> / (r − g) {.formula #f2}

This is the **Gordon growth model**, named after Myron Gordon's 1959 paper. D<sub>1</sub> is **next year's** cash (not the payout already made this year), r is the return shareholders require, and g is the perpetual growth rate. Rearranged, r = D<sub>1</sub>/P + g: the shareholder's return equals the cash yield plus growth.

::: diagram dg-series keys=dg.series
cap: Figure 2. Cash arriving in infinitely many years, each year smaller than the last by a fixed ratio q = (1+g)/(1+r), so the total is finite. The closer q is to 1, the longer the tail and the larger the total; at q = 1 the sum never ends. Schematic, not to scale.
aria: Diagram: a row of bars that shrink each year, representing discounted present values that shrink by a fixed ratio; their total equals D1 divided by r minus g
y1: Year 1
yn: …… Year n
sum: Total = D₁ / (r − g)
q: Each year multiplied by q = (1+g)/(1+r)
:::

::: lab ch3-model
model.title: The closer r and g, the less stable the price
model.how: Next year's cash is fixed at ¥4. Drag r and g. The curve is the price as r varies, for the current g; the gold dot is your chosen position. As r approaches g, the curve climbs steeply toward the vertical dashed line.
ctl.r: Required return r
ctl.g: Perpetual growth g
read.p: Price
read.m: The price is this many times next year's cash
read.chg: Price change if r rises by 1 point
read.dur: Sensitivity to r (duration)
cv.x: Required return r →
cv.y: ↑ Price (¥)
cv.asym: r = g
cv.aria: Curve chart: the share price against the required return at a fixed perpetual growth rate; the price rises without bound as r approaches g
say.ok: r − g = {gap}, price ¥{p}. If r rises by 1 percentage point, the price becomes ¥{p1}, which is <em>a fall of {chg}</em>.
say.near: r − g is only {gap}, price ¥{p}, which is {m} times next year's cash. A 1-point rise in r would make the price <em>fall {chg}</em>. The closer the denominator gets to zero, the less stable the price.
say.none: r is not above g: the geometric series does not converge, and the formula gives no finite price. In reality no company grows faster than the discount rate forever.
:::

At the default, r = 8% and g = 4%, the price is ¥{=ch3.P}. Raising r by one point to 9% makes the price ¥{=ch3.p1}, a fall of {=ch3.chg}. Raising g to 6%: the price is ¥{=ch3.P6}, and the same one-point rise in r now cuts it by {=ch3.chg6}. At g = 7%, the price is ¥{=ch3.P7} and falls by {=ch3.chg7}. By contrast, for a company with g of only 2%, the same rate rise cuts the price by just {=ch3.chg2}.

This is the skeleton behind "when interest rates rise, stocks fall". r contains the risk-free rate (chapter 6); if rates rise and nothing else changes, r rises and the price falls. For small changes, the percentage change in price is roughly the change in r multiplied by 1/(r − g). That quantity 1/(r − g) is the share's **duration**, measured in years, just as for a bond. At the default it is {=ch3.dur} years, longer than most bonds. Companies whose growth is expected to be high have high g and small r − g, hence long duration, and so they are the most sensitive to rates. [[why-one-rate-moves-everything#ch8|Chapter 8 of the essay on one central-bank rate]] calculates duration for growth and value stocks with a two-stage model. The formula here shows the extreme case: when r is close to g, the sensitivity has no upper limit.

Limits of the model: r and g do not vary independently. A rise in rates often comes with a different view of the economy, so g moves too. And no company can grow faster than the economy forever, so the perpetual g is usually set low, close to long-run nominal economic growth. High growth can last only for a while; chapter 4 handles it with a two-stage version. For where the discounted cash appears in a company’s accounts, and why profit will not do, see [[how-to-read-financial-statements#ch4|How to Read Financial Statements, chapter 4]]. {.take}

## P/E: translating a price into an assumption {#ch4}

::: strings
toc: P/E: the assumption in the price
:::

The price-to-earnings ratio, P/E, is the share price divided by earnings per share. It is not "years to pay back". It is a compressed assumption: given a required return and a return on reinvestment, each P/E corresponds to one unique long-run growth rate, or to a period of high growth that must actually happen. {.law}

Newspapers often say "this stock is at 40 times earnings, far too expensive", or "only 12 times, cheap". A single number cannot say whether a price is high or low. A P/E of 40 might reflect a belief that the company will grow fast for many years; 12 might reflect a belief that it will slowly shrink. Asking whether a P/E is reasonable means asking whether the assumption behind it is reasonable.

**P/E** = price per share ÷ earnings per share. Using next year's expected earnings gives the "forward P/E"; using the last twelve months gives the "trailing P/E". Its inverse, E/P, is the **earnings yield**: for a P/E of 40 the earnings yield is {=ch4.ey40}. Dividing both sides of the Gordon formula by next year's earnings E<sub>1</sub> gives the source of the P/E:

P/E = payout ratio ÷ (r − g), payout ratio = 1 − g/ROE {.formula #f3}

The second identity is an accounting identity. For a company to grow, it must keep part of its earnings and reinvest them; each ¥1 reinvested earns the ROE (return on equity), so the retention ratio × ROE = growth rate g. Growth is not free: it is paid for with today's dividends.

::: diagram dg-pe keys=dg.pe
cap: Figure 3. The P/E splits into three quantities: the required return r, the growth rate g, and the return on equity ROE. r in turn is the risk-free rate plus a risk premium (chapter 6), and g is set by the retention ratio and ROE.
aria: Diagram: the P/E equals the payout ratio divided by r minus g; r splits into the risk-free rate plus the equity risk premium; g equals the retention ratio times ROE
pe: P/E
eq: =
pay: Payout ratio = 1 − g/ROE
div: ÷
den: r − g
r: r = risk-free + premium
g: g = retention × ROE
:::

The formula can be run backwards. Given the P/E, r and ROE, the unique g is (P/E·r − 1)/(P/E − 1/ROE). With r = 8% and ROE = 15%, a P/E of 20 implies perpetual growth of {=ch4.g20}, and 40 implies {=ch4.g40}, which is close to the 8% required return itself. There is a neat special case: if ROE is exactly equal to r, the P/E is always 1/r, however fast the company grows. The reason is that new money invested earns only what shareholders already require, so growth creates no value; it merely moves today's cash to tomorrow.

Perpetual growth of 6.6% is not realistic, so the more common reading is two-stage: fast growth for some years, then the company becomes an ordinary mature firm.

::: lab ch4-model
model.title: One P/E, how many years of high growth it needs
model.how: Drag the P/E, the required return r, the ROE and the high-growth-period earnings growth. The reading above gives the one-stage answer: the perpetual growth that this P/E implies. The curve is the two-stage answer: the horizontal axis is the earnings growth during the high-growth period, the vertical axis is how many years it must last, and the gold dot is your chosen growth rate.
ctl.pe: Forward P/E
ctl.r: Required return r
ctl.roe: Return on equity ROE
ctl.g1: Earnings growth in the high-growth period
read.ey: Earnings yield E/P
read.g: One stage: implied perpetual growth
read.pm: Mature P/E after that (3% perpetual growth)
read.n: Two stages: high growth needed
cv.x: Earnings growth in the high-growth period →
cv.y: ↑ Years it must last
cv.aria: Curve chart: for a given P/E, the higher the earnings growth in the high-growth period, the fewer years it must last
say.ok: P/E {pe} with r = {r}: if no cash is paid out during the high-growth period and earnings grow {g1} a year, it must last <em>{n} years</em>, after which the company is a mature firm at a P/E of {pm}, and today's price is fair.
say.low: A P/E of {pe} is not above the mature firm's {pm}: no high-growth period is needed; this price assumes only that the company is an ordinary mature firm.
say.slow: Growth of {g1} is not above r = {r}: no number of years can catch up with this P/E.
say.roe: ROE exactly equal to r: the P/E is always 1/r, growth does not change value, and the one-stage answer cannot give a unique g.
:::

At the default of a 40 P/E and r = 8%, the P/E of a mature company (3% perpetual growth, 15% ROE) is {=ch4.pm}. To support 40, earnings would have to grow 20% a year for {=ch4.N} years, with no payout at all during that time. At 15% growth it would take {=ch4.N15} years. This way of working backwards from a price to a growth assumption is called **reverse DCF**. It does not tell you whether the price is right; it turns the price into a sentence you can test: "this company must grow earnings about 20% a year for roughly nine years." Then you can ask how many companies of similar size have actually done that.

Limits of the model: the two-stage version assumes no dividends during the high-growth period and that growth comes entirely from reinvestment earning a high enough return. Real companies also borrow, issue shares and make acquisitions. Earnings are also distorted by accounting rules and one-off items. Chapter 5 deals with the largest of these, the economic cycle. r is an input, not something solved from the price: one price gives only one equation, which cannot solve for both r and g at once. So chapter 6 reverses the direction, assumes growth and solves for r. For how accounting rules shape earnings, see [[how-to-read-financial-statements#ch5|How to Read Financial Statements, chapter 5]]. {.take}

## Shiller's CAPE: smoothing profits over ten years {#ch5}

::: strings
toc: Shiller's CAPE
:::

Profits rise and fall with the economic cycle, but prices move only partly with them. So a P/E based on the current year's profit spikes in a recession. Using average profit over the past ten years, adjusted for inflation, as the denominator gives Shiller's CAPE (cyclically adjusted P/E). It measures long-run cheapness or expensiveness, not next year's moves. {.law}

A travel agency earned almost nothing in the pandemic year, and its share price fell by half. Divided by that year's profit, its P/E was in the hundreds, which looks absurdly expensive. But buyers were buying the profits that would come after the pandemic. When the denominator falls close to zero, the P/E number loses its meaning.

Benjamin Graham and David Dodd recommended valuing shares on multi-year average earnings in *Security Analysis* in 1934. Robert Shiller and John Campbell turned this into an indicator: the index price divided by the average inflation-adjusted earnings of the past 10 years. It is called the **cyclically adjusted P/E (CAPE)**, often known as the Shiller P/E.

::: diagram dg-cape keys=dg.cape
cap: Figure 4. The current-year P/E uses only the most recent year's profit; CAPE uses the average of the last ten years' profit, so one recession is only a tenth of the denominator. Schematic, not to scale.
aria: Diagram: a profit line with a recession trough; the current-year P/E takes only the last year, while Shiller's CAPE takes a ten-year average
e: Yearly earnings (inflation-adjusted)
rec: Recession
win: Average of the past 10 years → Shiller P/E denominator
last: Most recent year → current-year P/E denominator
:::

::: lab ch5-model
model.title: Two P/E ratios on the same price
model.how: This is a schematic 70-year economy: earnings grow with a 1.5% real trend, and seven recessions push them down; the price falls only part of the way with earnings (40% of the fall in earnings). Drag the depth of recessions and compare the purple line (current-year P/E) with the cyan line (Shiller P/E).
ctl.d: Earnings lost in a recession
read.tr: Range of the current-year P/E
read.cape: Range of the Shiller P/E
read.base: Without recessions
cv.x: Year →
cv.y: ↑ P/E (times)
cv.tr: Current-year P/E
cv.cape: Shiller P/E (ten-year average)
cv.rec: Recession
cv.aria: Line chart: over 70 years, the current-year P/E and the Shiller P/E; the current-year P/E spikes in recessions
say.ok: When a recession wipes out {d} of earnings, the current-year P/E jumps between {tlo} and {thi} times, while the Shiller P/E moves only between {clo} and {chi} times. <em>The current-year P/E spikes in a recession not because shares have become expensive, but because the denominator has collapsed.</em>
say.flat: With no recessions, both P/Es are constant: the current-year P/E is {tlo} times and the Shiller P/E is {clo} times (average earnings over ten years are below current earnings, so it is slightly higher).
:::

In this model, when a recession cuts earnings by half, the current-year P/E jumps between 17 times and {=ch5.trHi} times, while the Shiller P/E stays between {=ch5.capeLo} and {=ch5.capeHi} times. The current-year P/E is highest at the deepest point of a recession, so it looks most "expensive" exactly when the price is lowest.

The inverse of the Shiller P/E (the earnings yield) can be read roughly as a long-run estimate of the **real** return: if all earnings are paid out, earnings grow only with inflation, and the P/E does not change, this is the real return shareholders receive each year. At a CAPE of 40, this figure is 2.5%. It should be compared with an inflation-adjusted real interest rate, not with the nominal Treasury yield (for real versus nominal, see [[where-a-mortgage-payment-goes#ch8|chapter 8 of the essay on mortgage payments]]; a long-term Treasury bond also carries its own term premium, see [[why-one-rate-moves-everything#ch4|chapter 4 of the essay on one central-bank rate]], and for how it is estimated, [[what-the-yield-curve-says#ch5|chapter 5 of the yield-curve essay]]). Research by Campbell and Shiller found that CAPE has some predictive power for returns over about the next ten years, and almost none for the next year or two. A post on the CFA Institute blog on 18 November 2026 by Talley Leger ran a regression on data from 1947 to 1999: CAPE explains 86% of the variation in returns over the following 16 years, but only 3% to 26% for the following 0 to 5 years. That is one author's regression result; the choice of sample and horizon affects the numbers.

Limits of the model: the timing and depth of the recession are set by assumption, and so is the price falling by only 40% of the fall in earnings. Real CAPE is also affected by changes in accounting rules (such as goodwill write-downs or expensing stock options) and by changes in the balance between dividends and buybacks, so today's CAPE is not fully comparable with one from a century ago. {.take}

## The required return: risk-free rate plus risk premium {#ch6}

::: strings
toc: Risk-free rate plus risk premium
:::

The return shareholders require, r, equals the risk-free rate plus the equity risk premium. The risk premium is not observed; it has to be estimated. One way is to solve for it from today's price and expected cash: the higher the price, the lower the implied premium. {.law}

A promised ¥105 in one year from a government bond and an "expected" ¥105 from a company are worth different amounts today. The bond's payment is almost certain, so you only need compensation for waiting. The company's payment could be ¥80 or ¥130, so you also want compensation for uncertainty. That extra return demanded for uncertainty is called the **equity risk premium (ERP)**.

::: diagram dg-stack keys=dg.stack
cap: Figure 5. The required return r is built from two layers: the risk-free rate (compensation for time and inflation) and the equity risk premium (compensation for uncertainty). Split r another way into growth g and the cash yield, so that cash yield = r − g. The price in chapter 3 is sensitive to each layer. Schematic, not to scale.
aria: Diagram: the required return r is made of the risk-free rate plus the equity risk premium; r minus the growth rate g equals the cash yield
rf: Risk-free rate
erp: Equity risk premium
r: Required return r
g: Growth g
y: Cash yield
:::

There are two ways to estimate the risk premium. One looks at history: how much more stocks have returned than government bonds each year over the past hundred years. The answer depends on which period you pick, whether you use arithmetic or geometric averages, and whether you compare with short- or long-term bonds; different choices can differ by several percentage points. More awkwardly, it uses the past to estimate the future. The other looks at prices: today's index price is known, and analysts' expectations for cash over the next few years are roughly known too. Ask what r makes the discounted cash exactly equal to that price, then subtract the Treasury yield. Aswath Damodaran at NYU calculates this **implied equity risk premium** for the US stock market at the start of each month.

::: lab ch6-model
model.title: Solving for the risk premium from the price
model.how: Call the index's price today 1. Drag the cash yield (dividends plus buybacks as a share of the price), the cash growth over the next 5 years, and the risk-free rate; after 5 years growth falls to the risk-free rate, and continues forever. Then drag "price change" to see how, with the same cash expectations, a higher or lower price changes the implied premium.
ctl.y: Cash yield
ctl.g: Cash growth over the next 5 years
ctl.rf: Risk-free rate (10-year Treasury)
ctl.p: Price change
read.r: Solved required return r
read.erp: Implied equity risk premium
read.yld: Cash yield at the new price
cv.x: Price relative to today →
cv.y: ↑ Implied equity risk premium
cv.aria: Curve chart: with the same cash expectations, the higher the index price, the lower the implied equity risk premium
say.ok: Solved r = {r}, minus the risk-free rate {rf}, gives an implied equity risk premium of <em>{erp}</em>. Each step up in price means the same cash corresponds to a lower premium: a high price means low expected return.
say.neg: The solved r is below the risk-free rate: on these assumptions, buying the index requires a lower return than a Treasury bond, so the implied premium is negative ({erp}).
:::

With the default assumptions (cash yield 3.5%, cash growth of 8% over the next 5 years, risk-free rate 4.94%), the implied premium is {=ch6.erp}. With the same cash expectations, if the price falls by 20% the premium rises to {=ch6.erpDown}; if it rises by 20%, the premium falls to {=ch6.erpUp}. These inputs are chosen to illustrate the point and are not Damodaran's actual inputs. With his own inputs, he got {=f.erpJan} in early January 2026 and {=f.erpNov} on 1 November, when the 10-year Treasury yield was {=f.tbond}.

This view makes the statement "when rates rise, stocks fall" more complete: price is a function of r, and r = risk-free rate + risk premium. If Treasury yields rise, or investors become more afraid of risk (the premium rises), r rises and the price falls. In 2022, US Treasury yields rose sharply and US stocks fell over the year, with growth stocks falling more. Conversely, a price rise with unchanged earnings expectations amounts to saying that investors are willing to accept a lower return.

Economists have not fully explained why the compensation for bearing stock risk is so large. In 1985, Rajnish Mehra and Edward Prescott pointed out that under a standard consumption model, the historical stock premium is so large that it would require extreme risk aversion to explain it. This is called the **equity premium puzzle**. Later explanations (disaster risk, habit formation, long-run risk) each have supporters, and none is settled.

Limits of the model: the implied premium depends entirely on the cash expectations. Analysts' growth forecasts are often too optimistic, and the share of buybacks within the cash yield changes over time. Different calculation methods give different answers: even on the same day, Damodaran's own published figures can differ by a point or two across methods. The model can only say what return the price implies under these expectations. {.take}

## Which risk gets paid: CAPM and factors {#ch7}

::: strings
toc: CAPM and factors
:::

Risk that can be diversified away earns no compensation; only the part that moves with the whole market does. The capital asset pricing model (CAPM) measures this part with β: required return = risk-free rate + β × market risk premium. The logic of the model is elegant, but the data do not strongly support it. {.law}

An umbrella maker and an ice-cream maker both depend on the weather, so each is risky. But if you buy half of each, one of them earns money whether it rains or shines, and the combination has almost no risk. [[diversification]] explains that a portfolio's volatility depends on the correlation between its holdings. So how volatile one stock is on its own matters less than how much risk it still carries once it sits inside an already well-diversified portfolio.

William Sharpe (1964) and John Lintner (1965) derived the **CAPM** from this: the risk that cannot be diversified away is the part that moves with the whole market, measured by **β**. A stock with β = 1 moves on average with the market; one with β = 1.5 rises 15% on average when the market rises 10%; one with β = 0.5 rises only 5%. The required return = r<sub>f</sub> + β × ERP, which plotted gives a straight line called the **security market line**.

::: lab ch7-model
model.title: The security market line: higher β, higher required return
model.how: Drag the risk-free rate and the market risk premium; click to choose an industry. The dots are the average β of US industries published by Damodaran in January 2026; the line is the required return given by CAPM.
ctl.rf: Risk-free rate
ctl.erp: Market risk premium
ctl.ind: Industry
ind.power: Power
ind.food: Food processing
ind.drugs: Pharmaceuticals
ind.software: Software
ind.auto: Automobiles
ind.semi: Semiconductors
read.beta: The industry's β
read.req: CAPM required return
read.mkt: At β = 1
read.n: Number of companies in the sample
cv.x: β →
cv.y: ↑ Required return
cv.mkt: Market
cv.aria: Scatter and line chart: the average β of six US industries and the CAPM security market line
say.ok: The average β for {ind} is {beta}; the CAPM required return is {req}, which is {diff} above the market (β = 1).
say.lo: The average β for {ind} is {beta}; the CAPM required return is {req}, which is {diff} below the market: it moves less with the broad market, so its undiversifiable risk is smaller.
:::

Using the Treasury yield of {=f.tbond} on 1 November 2026 and a premium of {=f.erpNov}, the required return for the power industry (β 0.48) is {=ch7.power}, and for semiconductors (β 1.52) it is {=ch7.semi}. This is the r in the denominator from chapter 3: the same cash flow discounted at 7% and at 12% gives very different prices.

β itself has to be estimated. The usual method takes the stock's and the index's monthly returns over the past 60 months and runs a least-squares regression; the slope is β (for regression and slope see [[regression-correlation]]). The problem is that a single stock's own noise is large.

::: lab ch7-beta keys=ch7.b
model.title: How precisely can 60 months estimate a β
model.how: Suppose the stock's true β is 1.28 (the average for software), and the market's monthly volatility is 4.5%. Drag the stock's own noise (monthly volatility unrelated to the market) and the number of months of data, and click "Draw again" to watch the estimate jump.
ctl.s: The company's own monthly volatility
ctl.n: Number of months used
btn.again: Draw again
read.est: β estimated this time
read.true: True β
read.se: Standard error (theoretical)
read.band: 95% of estimates fall in
cv.x: Market return this month →
cv.y: ↑ Stock return this month
cv.true: True β
cv.fit: Estimated β
cv.aria: Scatter plot: each month's market and stock returns, with the true and the estimated regression lines
say.ok: This time the estimate is {b}. The theoretical standard error is {se}: roughly 95% of estimates would fall between {lo} and {hi}. <em>For the same stock, a different stretch of data can give a very different β.</em>
:::

With a company's own monthly volatility of 8% and 60 months of data, the standard error of β is about {=ch7.se}, and 95% of estimates fall between {=ch7.lo} and {=ch7.hi}: anything from "steadier than the market" to "wilder than the market" is possible. The standard error is roughly the company's noise ÷ (market volatility × √months). To halve it, you need four times as many months, but a company twenty years ago is no longer the same company today. This is why valuations often use the average β of a whole industry: averaging the estimates of dozens of companies cancels much of the noise.

The bigger problem is the CAPM itself. Fischer Black, Michael Jensen and Myron Scholes found in 1972 that the actual security market line is flatter than the theory: low-β stocks earned more than CAPM predicts, high-β stocks earned less. Eugene Fama and Kenneth French found in 1992 that, once firm size and the book-to-market ratio are controlled for, β explains almost none of the differences in US stock returns; small companies and "cheap" companies (high book value relative to market value) earned more over the long run. In 2014 Andrea Frazzini and Lasse Pedersen turned "buy low β, sell high β" into a strategy that made money in many markets. Their explanation was that many investors cannot or will not borrow, so they buy high-β stocks to chase higher returns, pushing those prices up.

::: diagram dg-factors keys=dg.factors
cap: Figure 6. A factor model splits a stock's return into parts: exposure to the whole market (β), exposure to factors such as size, value, profitability and investment, plus an alpha the model does not explain, and noise. CAPM has only the first part. Schematic.
aria: Diagram: a stock's return equals the risk-free rate, plus exposure to the market, size, value, profitability and investment factors times their returns, plus alpha and noise
ret: A stock's return
rf: Risk-free rate
mkt: β × market
smb: s × size (small minus big)
hml: h × value (cheap minus expensive)
rmw: r × profitability (robust minus weak)
cma: c × investment (cons. − aggr.)
alpha: α + noise
capm: CAPM: this only
ff: Fama–French
:::

This led to **factor models**: the Fama–French three factors of 1993 (market, size and value), extended to five in 2015 by adding profitability and investment styles, and others such as momentum. They describe returns better, but two questions remain open. First, are the extra returns from these factors compensation for some kind of risk, or systematic investor mistakes? Both camps have evidence. Second, do they disappear once they are discovered? In 2016 David McLean and Jeffrey Pontiff examined 97 stock-selection signals reported in academic papers and found that their returns were on average {=f.mpOos} lower out of sample, and {=f.mpPost} lower after publication. When hundreds of researchers try hundreds of signals on the same data, some will look "significant" by chance. This is the trap of [[numbers-lie#c4|multiple comparisons]], and the reason that [[hypothesis-testing]] raises the significance threshold as the number of tests grows.

Limits of the model: the security market line uses Damodaran's industry-average β, and the companies in each industry differ in number and leverage. The second model assumes β is constant over time and the noise is normal (real returns have far more large falls than a normal distribution allows; see [[a-fair-price-for-a-bet#ch8|chapter 8 of the derivatives essay]]). CAPM is still widely used in practical valuation, mainly because it is simple and everyone speaks the same language, not because it has been confirmed. {.take}

## Efficient markets: what the price already contains {#ch8}

::: strings
toc: Efficient markets and excess volatility
:::

If all public information is already in the price, information alone cannot earn an excess return; price changes come only from new, unpredictable news. Yet prices move far more than the cash flows they represent. {.law}

Suppose you read in the paper that a company's profit will double next year. By then it is probably no longer worth anything: before you read it, thousands of people had already read it and bought, and the price had risen. An economist's joke goes: if you see a hundred-dollar bill on the pavement, don't bother picking it up; if it were real, someone would have taken it already.

In 1970, Eugene Fama organised this idea into the **efficient market hypothesis**, in three strengths: weak (past prices contain no exploitable pattern), semi-strong (all public information is in the price), and strong (even insider information is in the price, which almost nobody believes). It has a corollary: price changes should be close to random, because the predictable part has already been bought or sold in advance. In the language of probability, the price is approximately a **random walk**: each step's direction is unpredictable, and the distance from the starting point grows with √t. (The mathematics of random walks and √t is in [[random-walks#ch2|Random Walks and Brownian Motion, chapter 2]].) The geometric Brownian motion used in option pricing is the continuous version of this assumption (see [[a-fair-price-for-a-bet#ch5|chapter 5 of the derivatives essay]]). Where a real index stops looking like a random walk (fat tails, volatility clustering) is in [[random-walks#ch5|Random Walks and Brownian Motion, chapter 5]]. In 1980, Sanford Grossman and Joseph Stiglitz pointed out a paradox: if prices were fully efficient, nobody would have any reason to pay for research; but if nobody researches, how could prices be efficient? So markets can only be "roughly efficient", efficient to the point where the gain from research just covers its cost.

Robert Shiller made a test in 1981. If prices are the best forecast of future dividends, then the "ex-post rational price" P*, computed by discounting the dividends that actually happened, should fluctuate **more** than the price itself, because forecasts are always smoother than the thing being forecast. Using more than a century of US data, he found the opposite: prices moved far more than P*.

::: lab ch8-model
model.title: Do prices swing more than the cash they represent
model.how: A company's dividend grows along a 2% trend, plus a shock that fades slowly (six-tenths of it persists each year). The cyan line is the ex-post rational price P*: the dividends that actually occurred, discounted. The gold line is the market price: investors price in the shock according to how long they believe it persists. Drag this "belief in persistence". Both lines are divided by the trend so that only the fluctuations are shown.
ctl.b: Investors' belief in how much of the shock persists each year
read.sdp: Volatility of the price
read.sds: Volatility of the ex-post rational price
read.ratio: Ratio of the two
read.truth: True persistence
cv.x: Year →
cv.y: ↑ Price divided by trend
cv.p: Market price
cv.ps: Ex-post rational price P*
cv.aria: Line chart over 160 years of the market price and the ex-post rational price (both divided by the trend)
say.calm: The price is only {ratio} as volatile as P*: when investors' judgement matches reality or is more conservative, the price is a smooth forecast, and it fluctuates less than what it forecasts.
say.wild: The price's volatility is <em>{ratio}</em> that of P*: investors treat temporary good or bad news as lasting, so the price swings more than the cash it represents. This is what Shiller saw in the real data.
:::

When investors' view of how long shocks persist matches the truth (six-tenths persist each year), the price's volatility is only {=ch8.ratioR} that of P*, as theory requires. When they believe good and bad news lasts much longer (95% persist each year), the price's volatility is {=ch8.ratio95} that of P*, above the theoretical limit. The tipping point is around {=ch8.cross}: above that persistence, the price moves more than the cash does. These numbers come from one simulated path with a fixed seed, and that path gives low ratios: rerun over 200 paths, most ratios at a believed 95% land between 1.5 and 3, and the tipping point mostly falls between 0.8 and 0.9. The numbers change from path to path; the direction does not: when beliefs match the truth, the price is smoother than P*; when investors believe shocks last too long, the price is more volatile than P*.

Shiller's finding is called **excess volatility**. It does not mean the market can easily be beaten: knowing prices move too much does not tell you which way they will go next month. It means that most of the movement in prices comes from changes in r (the risk premium of chapter 6, investor sentiment), rather than from new news about cash. In 1988, John Campbell and Shiller split price changes into these two parts. In 2011, John Cochrane summarised in his presidential address to the American Finance Association that most changes in the dividend yield of the US aggregate market correspond to changes in future returns (that is, in r), not to changes in future dividends. Fama and Shiller shared the 2013 Nobel Prize in Economics, one arguing that markets are efficient and the other pointing to excess volatility; that fact itself shows the state of the field.

Limits of the model: the dividend process is set by assumption; P* over the final decades needs a terminal price, so the first 10 and the last 40 years are dropped from the statistics; and a real test must handle interest-rate changes and statistical problems (Marsh and Merton in 1986, among others, criticised Shiller's method). The debate has continued for many years. {.take}

## Why index funds beat most active funds {#ch9}

::: strings
toc: Why index funds win
:::

All active money taken together is the market. Before fees, its average return can only equal the market's; after the higher fees and trading costs, the average is necessarily below the market. The longer the period, the more luck averages out and fees remain, and the higher the share that trails. {.law}

Forty students sit an exam and the class average is 75. Their scores add up to a total whose average can only be 75; not everyone can be above average. Now suppose everyone must pay a 2-point "entry fee" before handing in: after the deduction the average must be 73. Only those who were already at least 2 points above the average before the fee can still finish above 75.

The stock market works the same way. In 1991 William Sharpe wrote a one-page argument called **the arithmetic of active management**. Split all investors into two groups: one buys the whole market (the index), and the other picks stocks actively. The index group earns the market return. The whole market = index group + active group, so the active group taken together earns, before fees, only the market return. The active group has higher fees and trading costs, so after fees the average active investor must trail the average index investor. This needs no assumption about whether markets are efficient: it is just addition and subtraction.

::: diagram dg-sharpe keys=dg.sharpe
cap: Figure 7. Sharpe's arithmetic: the market consists of index investors and active investors. Before fees, both groups' average return equals the market's; after fees the active group falls behind by the difference in their costs. Schematic, not to scale.
aria: Diagram: the whole market is split into an index part and an active part; before fees the two parts earn the same return, and after fees the active part falls behind because of higher costs
mkt: Return of the whole market
idx: Index investors
act: Active investors (combined)
pre: Before fees: both groups = market
post: After fees: the active group bears higher fees
fee1: Low fees
fee2: Higher fees and trading costs
:::

The arithmetic talks only about averages. The real question is whether some active funds win for long periods through skill. The model below gives each fund a "skill" such that, before fees, the average skill of all funds is zero (this is Sharpe's arithmetic), but some are higher and some lower; each year there is also luck unrelated to skill.

::: lab ch9-model
model.title: Two thousand active funds, twenty years
model.how: Drag the fees, the spread of skill between funds, and the size of each year's luck. The gold line is the share of funds trailing the index as years pass (simulated for 2,000 funds, fixed seed); the cyan dashed line is the closed-form result without closures; the purple dot is the actual SPIVA result at the end of 2025. When "closures" is ticked, funds lagging the index by more than 5 points on average for three years in a row are closed, and counted as having trailed, following SPIVA's method.
ctl.fee: Annual fees and trading costs
ctl.skill: Spread of skill between funds (standard deviation)
ctl.te: Each year's luck (tracking error)
ctl.close: Close funds that lag
read.y1: Trailing after 1 year
read.y10: Trailing after 10 years
read.y20: Trailing after 20 years
read.alive: Still alive after 20 years
read.surv: Survivors only, trailing
cv.x: Years →
cv.y: ↑ Share trailing the index
cv.sim: Simulation (with closures)
cv.cf: Closed form (no closures)
cv.spiva: SPIVA actual (US large-cap funds)
cv.aria: Line chart: the share of active funds trailing the index rises with the years, with SPIVA's actual data points
say.ok: After one year, {y1} of funds trail; after twenty years it is <em>{y20}</em>: luck averages out and fees remain. Looking only at the funds still alive at the end, only {surv} trail; this is "survivorship bias".
say.nofee: With no fees, the share trailing stays around half throughout: before fees, active management is a zero-sum contest.
say.skill: The spread of skill now outweighs fees: a group of funds will lead for long periods. In real data, very few funds keep leading.
:::

The default settings are annual fees and trading costs of 1%, a standard deviation of skill of 0.5 points, and annual luck of 5 points. The closed-form result without closures: {=ch9.cf1} trail after one year and {=ch9.cf20} after twenty years. With closures in the simulation, only {=ch9.alive} of the funds are still alive after 20 years, and counting the closed ones, {=ch9.sim20} trail; looking only at the survivors, just {=ch9.surv} trail. If fees are raised to 1.5%, the closed-form twenty-year trailing share is {=ch9.cf20b}.

Now compare with actual data. The SPIVA reports by S&P Dow Jones Indices track all actively managed US large-cap funds. At 31 December 2025, the share that trailed the S&P 500 was {=f.spiva1} over 1 year, {=f.spiva3} over 3 years, {=f.spiva5} over 5 years, {=f.spiva10} over 10 years, {=f.spiva15} over 15 years and {=f.spiva20} over 20 years. Of the {=f.spivaN} large-cap funds that existed 20 years ago, only {=f.spivaSurv} survived to the end. Over 20 years, the S&P 500 returned {=f.ret500} a year, and the simple average large-cap fund returned {=f.retFund}. At default settings the model gives somewhat lower numbers than the actual data; raising fees or narrowing the spread of skill brings it closer. The model has no common shocks, and the actual one-year numbers were {=f.spivaPrev} in 2024 and {=f.spiva1} in 2025, which vary a lot from year to year, mainly depending on whether large companies led the market that year.

When reading fund track records, this model contains three traps that [[numbers-lie]] describes: looking only at surviving funds is [[numbers-lie#c3|survivorship bias]]; a fund that ranked first last year usually falls back toward the middle, which is [[numbers-lie#c1|regression to the mean]]; and three or five years is too short a sample, where luck dominates skill, which is [[numbers-lie#c2|small-sample noise]].

That is the full answer to why index funds beat most funds: not because fund managers do not try, but because of arithmetic plus fees. A 1% annual fee looks small, but compounded over thirty years it eats about a quarter of the final value; see [[fees-compounding]]. Skilful managers may exist. Jonathan Berk and Richard Green offered an explanation in 2004 of why, even if they exist, they are hard to see: money flows to managers with good performance, and as their funds grow, the excess return is diluted until it is cancelled by the fees.

Limits of the model: skill is normally distributed and permanent, and luck is independent from year to year; there is no market-wide style rotation; and the closure rule is set by assumption. The SPIVA figures are taken from the report's text (I read a PDF reproduced on a third-party website; see BRIEF.md), and the benchmark, categories and fee definitions follow its own definitions. {.take}

## Bubbles: when the price leaves the cash {#ch10}

::: strings
toc: Bubbles and stories
:::

A bubble is the part of a price above the discounted value of future cash. It does not necessarily come from irrationality: as long as each person believes they can sell to the next at a higher price, a bubble can keep growing, but it must grow faster and faster, and it can burst at any time. {.law}

In the Netherlands in 1636, according to contemporary accounts, some tulip bulbs were worth as much as a house (later historians think these stories were exaggerated). In 1999, many internet companies without profits, and some without revenue, had market values higher than century-old firms. Looking back, all of this seems absurd, but most of the people involved were not fools: they bought because prices kept rising, and they expected the next buyer to pay more.

In the language of chapter 2: price = discounted value of future cash (the **fundamental value**) + an extra part. In 1982 Olivier Blanchard and Mark Watson showed that this extra part can exist even in a fully rational market; it is called a **rational bubble**. The condition is that its expected return must equal r, like any other asset, or nobody would hold it. If it has a fixed probability of bursting each year, then in the years it survives it must rise faster to compensate for the risk.

::: diagram dg-bubble keys=dg.bubble
cap: Figure 8. Price = fundamental value + bubble. The bubble each year either grows by a factor of (1+r)/π or bursts and falls to zero; its expected return is exactly r. Schematic, not to scale.
aria: Diagram: price is made of a fundamental-value layer and a bubble layer; the bubble grows faster each year and suddenly falls to zero in one year
f: Fundamental value: discounted future cash
b: Bubble: kept alive by a buyer
grow: If it survives: rises (1+r)/π − 1
pop: Bursts: to zero
:::

::: lab ch10-model
model.title: A rational bubble that can burst
model.how: The fundamental value is fixed at 100, and the required return is 8%. Drag the yearly survival probability of the bubble and its starting size, and click "Run again" to draw a new random future. The price moves year by year until the bubble bursts or 40 years pass.
ctl.pi: Yearly probability the bubble survives, π
ctl.b0: Starting size of the bubble (percentage of fundamental value)
btn.again: Run again
read.yr: yr
read.ratio: Price / fundamental value
read.grow: In years it survives, the bubble grows each year by
read.life: Lasts on average
cv.x: Year →
cv.y: ↑ Price
cv.f: Fundamental value
cv.p: Price
cv.aria: Line chart: the price path of a rational bubble, which bursts in one year and returns to the fundamental value
say.run: In year {t}, the price is {ratio} times the fundamental value. As long as it survives, the bubble has to grow {grow} a year to be worth the risk of bursting.
say.pop: <em>It burst in year {t}</em>, and the price returned to the fundamental value within a single day. In every year before that, the expected return from holding it was exactly 8%, like any other asset.
say.end: No burst in 40 years. Such a path exists, but its probability is only {p}.
:::

With a survival probability of 0.9 and an 8% required return, the bubble must grow {=ch10.grow} a year in the years it survives, and lasts {=ch10.life} years on average. The higher the survival probability, the slower the bubble grows, the more it looks like an ordinary rise, and the harder it is to recognise. The Nasdaq Composite closed at {=f.nqPeak} on 10 March 2000 and at {=f.nqTrough} on 9 October 2002, a fall of {=f.nqDrop}; it first closed above its 2000 high on 23 April 2015, fifteen years later.

The theory of rational bubbles also sets an upper limit: a bubble must grow at rate r, so if r is above the growth rate of the whole economy, the bubble would eventually grow larger than the economy, which is impossible (Jean Tirole's argument of 1985). Real bubbles more often arise from another mechanism: **narratives**. Robert Shiller's *Narrative Economics* (2019) argues that a good story ("the internet changes everything", "this time is different") spreads like an epidemic and changes people's view of g. Chapter 4 showed that when P/Es are high, a small change in g corresponds to a huge change in price. A narrative is not necessarily wrong: the internet did change a great deal, but the prices of 1999 had already paid for far more than that.

With this essay's tools, "is it a bubble?" can be rewritten as questions you can test, without giving a verdict: under a reasonable r, how fast and for how long must the cash of today's price grow (chapter 4)? How many companies of similar size in history have done that? Did the price rise because cash expectations rose, or because r fell (chapters 6 and 8)?

Limits of the model: the rational bubble is only one theoretically possible kind; real bubbles often come with leverage, short-selling constraints and investor sentiment (why people who can see the price is wrong still cannot correct it is in [[why-markets-go-mad#ch3|chapters 3 and 4 of How Long Can a Price Stay Wrong?]]), and one can only be sure something was a bubble after it has burst. Eugene Fama has long argued that the word "bubble" cannot be tested: there is no reliable way to recognise one in advance. {.take}

## The frontier: November 2026 {#ch11}

::: strings
toc: The frontier: November 2026
:::

At the end of 2026, US stock valuations are at historically high levels, market value is concentrated in a few large technology companies, and those companies are investing unprecedented amounts of capital in artificial intelligence. These are measured facts; what they mean is still an open question. {.law}

Every item in this chapter carries a date and a source. Items fall into three groups: established theory and evidence; measured numbers; and the claims of one side, and questions still disputed. There is no judgement here about any company or the direction of any market, and I cannot make such a judgement.

### Established {#h.est .sub3}

{.fl}
- <span class="tag h">Established</span>A price is the discounted value of future cash and is extremely sensitive to r − g (chapters 2 and 3); this is mathematics, not opinion. {#e1}
- <span class="tag h">Established</span>After fees, the average actively managed return is below the market (Sharpe 1991, chapter 9); SPIVA's reports over more than two decades have repeatedly found that most active funds trail over the long run. {#e2}
- <span class="tag h">Established</span>In the data, the security market line of CAPM is flatter than the theory (Black, Jensen and Scholes 1972; Fama and French 1992), and factors describe returns better than a single β; factor returns shrink after publication (McLean and Pontiff 2016, chapter 7). {#e3}
- <span class="tag h">Established</span>Valuation ratios such as CAPE have some explanatory power for returns over ten years or more, and almost none for one or two years' moves (Campbell and Shiller, chapter 5). {#e4}

### Measured {#h.dem .sub3}

{.fl}
- <span class="tag m">Measured</span>Concentration: at 31 December 2025, the ten largest companies in the S&P 500 made up {=f.top10} of the index's weight, while contributing about {=f.top10e} of expected earnings. At the internet-bubble peak the figure was about {=f.top10peak}, and in 1990–2015 it was generally between {=f.top10lo} and {=f.top10hi} (RBC Wealth Management, Tyler Frawley, 22 January 2026). This means that an index fund buying "the whole market" has four-tenths of its money on ten companies, and the diversification of chapter 7 is smaller than it looks. {#d1}
- <span class="tag m">Measured</span>Shiller P/E: about {=f.capeNow} times, against a peak of {=f.cape1999} times at the end of 1999 (CFA Institute blog, Talley Leger, 18 November 2026; the chart data run to 9 September 2026; other secondary sources give 2026 readings between 40 and 43 times, depending on the month). Inverted, that is an earnings yield of about {=f.capeEy}, a real (inflation-adjusted) figure. {#d2}
- <span class="tag m">Measured</span>Implied equity risk premium: Damodaran's estimate for 1 November 2026 is {=f.erpNov}, with the 10-year Treasury at {=f.tbond}; at the start of the year it was {=f.erpJan}. In his March 2026 article he argues that this premium is broadly consistent with the actual returns US stocks have delivered over the past 65 years, even though P/E and dividend yield are expensive by traditional standards. A high CAPE and an implied premium that is not low can coexist partly because the two use different bases: the premium uses nominal cash yields (including buybacks) and analysts' growth forecasts for the next few years, while CAPE uses real (inflation-adjusted) earnings over the past ten years. {#d3}
- <span class="tag m">Measured</span>Active funds: the SPIVA US report at the end of 2025 shows that {=f.spiva1} of large-cap funds trailed the index over one year and {=f.spiva20} over twenty years; after risk adjustment, {=f.spivaRisk} trailed over 20 years. The mid-2026 report (data to 30 June): 67% of large-cap funds trailed the S&P 500 in the first half of this year. That figure is as quoted from the report by TKer on 17 September 2026; S&P's website refused our download, so the original was not opened. {#d4}
- <span class="tag m">Measured</span>Capital expenditure: a CNBC summary dated 6 February 2026 of company guidance says Alphabet, Microsoft, Meta and Amazon together planned capital spending near $700 billion for 2026, more than 60% above 2025, mostly for AI data centres. Those four companies' free cash flow was about $200 billion combined in 2025, and $237 billion in 2024. Several companies later raised or revised their guidance; second-hand reports put the year-end totals at $700–750 billion. I have not checked each company. {#d5}

### Claims, and what is still disputed {#h.claim .sub3}

{.fl}
- <span class="tag l">Claim</span>The gap between investment and revenue: a report by consultancy Bain & Company on 23 September 2025 estimates that for AI computing investment to pay off by 2030, it would need about $2 trillion of new annual revenue, and that even after counting AI-driven cost savings, a shortfall of roughly $800 billion would remain. This is one consultancy's estimate, and it rests on many assumptions. Sequoia Capital's David Cahn raised a similar "$600 billion question" in June 2024. {#c1}
- <span class="tag l">Debate</span>Are AI-related stocks a bubble? Using the method of chapter 4, the question becomes: under a reasonable r, how fast and for how long must these companies' cash grow for today's prices to make sense, and where will that growth in revenue come from? Optimists point out that these companies are highly profitable, that their capital spending is largely paid from their own cash flow, and that this differs from the unprofitable internet companies of 1999. Worried observers point out that free cash flow is falling, some companies have started to borrow, and one industry's capital spending becomes another industry's revenue (chips, power), so the stories support each other (chapter 10). Both sides use the same numbers; the disagreement is over g. {#c2}
- <span class="tag l">Open</span>Could high concentration turn index funds' "diversification" into a different kind of concentration? As passive investing takes a growing share, can prices still be efficient (the Grossman–Stiglitz paradox, chapter 8)? Can a high CAPE in an economy whose structure has changed (higher profit margins, more intangible assets) be compared with figures from a century ago? These questions are studied, but none is settled. {#c3}

Read this chapter with the dates in mind. Valuation figures can change dramatically within a month, but the principles of chapters 2 to 9 will not. {.take}

## Wrap-up: four questions to ask of any valuation {#ch12}

::: strings
toc: Wrap-up: four questions
:::

Back to the opening question: what is a share price paying for? It pays for the cash of the next twenty or thirty years, discounted at a rate that includes both time and risk. If the business has not changed but the price has changed a lot, the likely cause is that the rate changed, or that people's confidence in distant cash changed. {.law}

When you next hear "such-and-such stock is at 40 times earnings", "the market hit a new high" or "this is a bubble", you can ask four questions.

{.qs}
- **What does this price assume?** Translate the P/E into growth: under a reasonable r, how fast and for how long must the company grow (chapters 3 and 4)? Then ask: how many companies of similar size have done that in history? {#q1}
- **Which profit is being used?** The current year's, the expected one, or a ten-year average? In a recession, the current-year P/E misleads (chapter 5). {#q2}
- **If the price changed, did the cash expectations change or did r change?** Treasury yields, the risk premium, or the view of the company's prospects? Most of the price movement comes from r (chapters 6 and 8). {#q3}
- **What am I paying in fees, and what do I get for them?** Before fees, active management is a zero-sum game, and after fees the average is negative; the longer the period, the heavier the fees (chapter 9). {#q4}

In one sentence: a price is an assumption about the future, multiplied by a rate that reflects risk. Once you can read those two things, you can turn "expensive" and "cheap" into questions that can be tested. {#sum .sum}

Related pages: [[compound-interest]] (discounting), [[interest-rates-bonds]] (interest rates and bond prices), [[stocks-bonds]] (what stocks and bonds actually buy), [[risk-return]] and [[diversification]] (risk, return and correlation), [[fees-compounding]] (how fees eat returns), [[expected-value]] (expectation), [[why-one-rate-moves-everything]] (how an interest rate reaches the price of every asset). {#links}

::: footer
**Sources.** J. B. Williams, The Theory of Investment Value, 1938. M. J. Gordon, Dividends, Earnings, and Stock Prices, Review of Economics and Statistics 41(2), 1959. B. Graham and D. Dodd, Security Analysis, 1934. J. Y. Campbell and R. J. Shiller, The Dividend-Price Ratio and Expectations of Future Dividends and Discount Factors, Review of Financial Studies 1(3), 1988; Valuation Ratios and the Long-Run Stock Market Outlook, Journal of Portfolio Management 24(2), 1998. W. F. Sharpe, Capital Asset Prices, Journal of Finance 19(3), 1964; J. Lintner, Review of Economics and Statistics 47(1), 1965; W. F. Sharpe, The Arithmetic of Active Management, Financial Analysts Journal 47(1), 1991. F. Black, M. C. Jensen and M. Scholes, The Capital Asset Pricing Model: Some Empirical Tests, 1972. E. F. Fama and K. R. French, Journal of Finance 47(2), 1992; Journal of Financial Economics 33, 1993 and 116, 2015. A. Frazzini and L. H. Pedersen, Betting Against Beta, Journal of Financial Economics 111, 2014. R. D. McLean and J. Pontiff, Does Academic Research Destroy Stock Return Predictability?, Journal of Finance 71(1), 2016. E. F. Fama, Efficient Capital Markets, Journal of Finance 25(2), 1970. S. J. Grossman and J. E. Stiglitz, American Economic Review 70(3), 1980. R. J. Shiller, Do Stock Prices Move Too Much to be Justified by Subsequent Changes in Dividends?, American Economic Review 71(3), 1981; Narrative Economics, 2019. R. Mehra and E. C. Prescott, The Equity Premium: A Puzzle, Journal of Monetary Economics 15, 1985. O. J. Blanchard and M. W. Watson, Bubbles, Rational Expectations and Financial Markets, NBER Working Paper 945, 1982. J. Tirole, Asset Bubbles and Overlapping Generations, Econometrica 53(6), 1985. J. B. Berk and R. C. Green, Mutual Fund Flows and Performance in Rational Markets, Journal of Political Economy 112(6), 2004. J. H. Cochrane, Discount Rates, Journal of Finance 66(4), 2011. T. A. Marsh and R. C. Merton, American Economic Review 76(3), 1986.

**Data.** SPIVA U.S. Scorecard Year-End 2025 (S&P Dow Jones Indices; data to 31 December 2025). A. Damodaran's website (industry betas, January 2026; implied equity risk premium, 1 November 2026). Articles from RBC Wealth Management, the CFA Institute blog, CNBC and Bain & Company; Nasdaq Composite closing prices. URLs and opening dates are in BRIEF.md in this page's folder.

**Models and notes.** All models compute instantly in the browser, and random numbers use fixed seeds. What each model leaves out is stated in the last paragraph of each chapter. This essay explains the principles and evidence behind valuation only. It is not investment advice, does not judge whether to buy or sell any company, industry or market, and does not predict any price. It was written by Claude (Anthropic's AI) in November 2026, and received one independent content review on 2 December 2026 (a separate Claude session re-derived the model numbers and checked the sources).
:::
