---
lang: en
title: Renting Out a Stock: What the Wheel Really Earns · A Hands-on Essay
desc: Sell a put and collect the money; if it is exercised, take the shares; sell calls on them; when the shares are called away, you are back in cash. This loop is called the Wheel and is often sold as renting out a stock. Using a model backtest on SPY from 2018 to 2025, this essay starts from what one put pays at expiry and goes through the parity between covered calls and puts, picking strikes by delta, the ledger of one cycle, equity against premium, a fair comparison with holding the stock, six historical windows and regular investing, rules and volatility assumptions, backtest method and trading costs, and early exercise of American options, to the research on put-writing indices and the volatility risk premium. Ten models you can work, nine diagrams. Option prices are model prices, not market quotes; mechanisms only, not investment advice.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pt: {v} percentage points
u.usd: ${v}
u.usdps: ${v} per share
u.day: {v} days
u.yr: {v} years
u.none: no recovery within the window
u.date: {m}/{d}/{y}
:::

# Renting Out a Stock: What the Wheel Really Earns {#hero}

::: strings
kicker: Investment · Derivatives · An essay you can play with
:::

Sell a put for cash; if it is exercised, take 100 shares. Sell a call for cash; if the shares are called away, you are back in cash.<br>Eight years of turning the wheel: how much did it really earn? {.sub}

Some people call one options strategy "renting out a stock": keep cash on hand, sell one put each month and collect the premium; if the price falls and the put is exercised, buy 100 shares at the agreed price; once you hold the shares, sell a call each month and keep collecting; if the price rises and the shares are called away, you are back in cash. The loop is called **The Wheel**. This essay asks just one question: **if you keep turning it, how is the money made, and how much is it?** Chapters 1–3 cover the wheel's parts: what selling one put means, why selling a call and selling a put are the same bet, and which rule the backtest uses to pick contracts. Chapters 4–5 follow the ledger through one cycle and show how the premium received differs from the money actually earned. Chapters 6–8 take a 2018–2025 SPY backtest and compare it with holding the stock, with different starting dates and saving methods, and with different rules and price assumptions. Chapters 9–10 cover the backtest's method, its costs, and the questions it cannot answer. Chapter 11 is the research frontier, and chapter 12 gives five questions to ask when you hear a claim like "selling options earns 1% a month." {.lead}

**This is a "models only" backtest. The prices and dividends of the underlying, SPY, are real history. The option prices, however, are model prices: they are computed with the Black–Scholes formula, using the VIX index as the volatility, and are not the actual option quotes of the time.** The data come from an earlier integ.life research snapshot dated September 8, 2026. The starting capital is a hypothetical $100,000, with at most one contract open at any time. The six historical windows in chapter 7 were chosen after the fact to illustrate mechanisms; they are not out-of-sample tests. Background: options and put–call parity are in [[a-fair-price-for-a-bet#ch2|How Can a Bet on the Future Have a Fair Price?, chapter 2]], and the Black–Scholes formula is in [[a-fair-price-for-a-bet#ch6|chapter 6]] of the same essay. **This essay is for research and education only. It is not investment advice. Model backtests do not predict future results, and investing can lose money.** The essay was written by an AI. The backtest and model numbers in the text are recomputed from the data by this page's code and checked by tests; the figures in chapter 11 come from the sources cited. {.note}

## Selling a put: take the cash now, honour the promise later {#ch1}

::: strings
toc: Selling a put
:::

Selling a put means taking a sum of money today and promising the buyer this: if the price is below the agreed level at expiry, you will buy 100 shares at that price. The money you receive is payment for absorbing the buyer's downside. {.law}

An insurer sells car insurance and collects premiums up front; if nothing happens in a year, the premiums are income; if something does happen, it pays the agreed amount. Selling a put is the same thing. The buyer pays a **premium** for the right to sell you the stock at the **strike price** K at expiry. The deeper the price falls, the more that right is worth, and you are the one who pays. The basics of options, and the expiry payoff diagram, are in [[a-fair-price-for-a-bet#ch2|How Can a Bet on the Future Have a Fair Price?, chapter 2]].

One US stock option contract covers 100 shares. A put seller who keeps enough cash to cover what might be owed at expiry, namely K × 100 dollars, is writing a **cash-secured** put. The worst case is buying 100 shares at K; there is no borrowing, and no forced liquidation. This is where The Wheel starts.

::: diagram dg-wheel keys=dg.wheel
cap: Figure 1. The four states of The Wheel. The solid arrows show the direction the wheel turns: a put that expires in the money means taking the shares at the strike; a call that expires in the money means the shares are bought away at the strike. The dashed loop is the no-move case: an option that expires out of the money lapses, and the next one of the same kind is sold. Schematic.
aria: Schematic: four states in a circle, cash, sell put, hold 100 shares and sell call, with arrows marking the two transitions, taking delivery and being called away
cash: Cash
put: Sell put (cash-secured)
stock: Hold 100 shares
call: Sell call (covered)
open: Open, collect premium
assign: Expires in the money: take shares
sold: Expires in the money: shares called away
otm: Lapses: sell another
:::

A worked example with round numbers: SPY is at $500, volatility is 20% a year, and the expiry is 30 days away. The rule from chapter 3 picks a strike of ${=ch1.K}, which is {=ch1.dist} below the spot price. Under the Black–Scholes formula, the put is worth ${=ch1.prem} per share, or ${=ch1.premC} per contract. To back it you must set aside ${=ch1.coll} in cash. The premium is {=ch1.yield} of that collateral; multiplied by 365/30, the annualised figure is {=ch1.ann}. Claims like "selling options earns 1% a month, a double-digit yearly return" come roughly from this kind of arithmetic. Chapter 6 shows that the backtest, which follows the same rule for eight years, actually returned {=bt.cagr} a year.

::: lab ch1-model
model.title: One cash-secured put: what it earns at expiry
model.how: Drag the volatility to see how the rule's chosen strike and the premium received change; then drag the SPY price at expiry. The gold line is the expiry profit and loss of selling one put; the teal line is the profit and loss of buying 100 shares today.
ctl.sig: Volatility σ
ctl.st: SPY price at expiry
cv.x: SPY price at expiry (dollars) →
cv.y: ↑ Profit or loss at expiry (dollars, one contract = 100 shares)
cv.aria: Line chart: the expiry profit and loss of selling a put is a line that is flat and then slopes down; the profit and loss of buying the stock is a sloped line
leg.put: Sell one put
leg.stock: Buy 100 shares today
read.K: Strike
read.prem: Premium received (one contract)
read.be: Break-even price
read.pl: Expiry P&L: sell put
read.st: Expiry P&L: buy stock
say.otm: The price at expiry, {st}, is above the strike {k}: the option lapses and the whole premium of {prem} is kept. Someone who buys the stock earns {stock} at this price. However high the stock climbs, the put seller keeps only this one payment.
say.itm: The price at expiry, {st}, is below the strike {k}: you take 100 shares at {k}, and after the premium the result is {pl}. Someone who bought the stock today has {stock} at the same price. Below the break-even of {be}, the two lines fall with the same slope.
:::

Drag the expiry price down to $480. The put seller buys the stock at ${=ch1.K} and, after the premium, loses ${=ch1.pl480} per contract; someone who bought 100 shares today loses ${=ch1.st480}. Drag the price up and the put seller's gain stays fixed at the premium. Drag it down past the break-even of ${=ch1.be}, and the put loses one dollar for every dollar the stock falls, just like holding the stock. The shape of this line is the whole character of the strategy: **the gains are capped, and the losses have almost no floor**. The premium is the payment for bearing that downside risk, the same logic as [[risk-return#step3|the principle that riskier things must promise higher returns]]. Why a pattern of "small gains often, a big loss now and then" feels safe is a question for prospect theory, covered in chapter 6 of [[why-markets-go-mad#ch6|How Long Can a Price Stay Wrong?]]. The risk-neutral probability (chapter 3) that this put is exercised is about {=ch1.pitm}.

Limits of the model: this is the expiry payoff of a European option. The price comes from the Black–Scholes formula at a fixed 3% interest rate, with no dividends. Real SPY options are American and can be exercised early (chapter 10), and real quotes do not follow this formula (chapter 8). {.take}

## A covered call and a short put are the same bet {#ch2}

::: strings
toc: Covered call ≈ short put
:::

Holding 100 shares and selling one call against them (a covered call) gives the same payoff curve at expiry as keeping the cash and selling a put at the same strike. So when The Wheel switches between "selling puts" and "selling calls", the risk it carries does not change much: it gives up most of the upside and keeps most of the downside, in exchange for a premium. {.law}

After assignment, the wheel moves to the other side. Now you hold 100 shares, so you sell a call. The buyer pays a premium for the right to buy your shares at K at expiry. If the price rises above K, the gain above K goes to the buyer. If it does not, the option lapses, you keep the premium, and you still hold the shares. This is called a **covered call**: "covered" because the shares you might have to deliver are already in your hands.

Put–call parity says that a European call and a put with the same strike and expiry differ in price by exactly the present value of the spot price minus the strike: C − P = S − K·e<sup>−rT</sup> (no dividends). Rearranging gives S − C = K·e<sup>−rT</sup> − P. The left side is "hold the stock and sell a call". The right side is "hold cash worth the present value of K and sell a put". The two cost the same today, and their payoffs at expiry are equal in every scenario. The derivation and the intuition are in [[a-fair-price-for-a-bet#ch2|How Can a Bet on the Future Have a Fair Price?, chapter 2]].

::: diagram dg-parity keys=dg.parity
cap: Figure 2. The value at expiry of a covered call (stock plus a short call) and of a cash-secured put (deposit plus a short put), at the same strike K. The two lines coincide exactly: below K they follow the stock price; above K they stay flat at K plus the premium. Schematic, not to scale.
aria: Schematic: two expiry-value lines lie exactly on top of each other; the left segment slopes upward and becomes horizontal past the strike
cc: Stock + short call
sp: Cash + short put
k: Strike K
x: Stock price at expiry →
y: ↑ Value at expiry
flat: Upside goes to the buyer
down: Downside is yours
:::

::: lab ch2-model
model.title: Two legs, one line
model.how: Drag the strike and the volatility. The gold line is the expiry profit and loss of "stock plus short call"; the dashed teal line is that of "cash plus short put" (both measured from today's outlay); the grey line is holding the stock alone. Whatever you drag, the gold and teal lines coincide.
ctl.k: Strike K
ctl.sig: Volatility σ
cv.x: Stock price at expiry (dollars) →
cv.y: ↑ Expiry profit or loss (dollars, one contract = 100 shares)
cv.aria: Line chart: the expiry profit and loss of a covered call and a short put form two coinciding lines; holding the stock alone is a sloped line
leg.cc: Stock + short call
leg.sp: Cash + short put
leg.stock: Stock only
read.c: Call C (per share)
read.p: Put P (per share)
read.cp: C − P
read.pv: Present value of S − K
read.cap: Maximum gain at expiry (one contract)
read.loss: At a price of 400 (one contract)
say: Strike {k}: the call is worth {c}, the put {p}; the difference {cp} equals {pv} exactly. Both strategies make at most {cap} at expiry, and both lose {loss} if the stock falls to 400; holding the stock alone, the loss is {stock}.
:::

With SPY at $500, volatility 20% and 30 days to expiry, a call with a strike of $510 is worth ${=ch2.C} per share and the put ${=ch2.P}. The put costs ${=ch2.cp} more than the call, which is exactly the present value of $510 minus the $500 spot, ${=ch2.pv}. Drag the strike down below the spot price, and the call moves into the money: you collect more for it, but you give up more of the upside. The put moves out of the money: you collect less, and you carry less of the downside. The two lines coincide throughout.

This is why researchers often compare "selling puts" with "covered calls" as one family of strategies. The two indices in chapter 11, PUT and BXM, form exactly this pair. It also shows that The Wheel's two states amount to one exposure: whichever side the wheel is on, the expiry payoff has the shape from chapter 1, a line with a ceiling above and no floor below. What differs is the strike and the cash collected, and those depend on the rule for choosing contracts.

Limits of the model: parity holds exactly for European options with no dividends. With dividends, the present value of the dividends must be subtracted on the right side, and for American options only a set of inequalities holds ([[a-fair-price-for-a-bet#ch4|chapter 4 of the same essay]]). In The Wheel, the two legs usually have different strikes, so they have the same shape but not the same size. {.take}

## Which contract to pick: 30 days, delta 0.30 {#ch3}

::: strings
toc: The contract-picking rule
:::

Every time the backtest picks a contract, it applies one mechanical rule. Among contracts expiring 25 to 40 days out, it takes the expiry closest to 30 days, and then, among the out-of-the-money strikes, it picks the one whose delta has an absolute value closest to 0.30. The more turbulent the market, the farther that contract sits from the spot price, and the more premium it pays. {.law}

**Delta** is the sensitivity of an option's price to the stock price. A put with a delta of −0.30 gets about $0.30 cheaper when the stock rises $1. Under the Black–Scholes formula, a put's delta is −N(−d<sub>1</sub>), while the risk-neutral probability that it finishes in the money at expiry is N(−d<sub>2</sub>). The two are close. So "pick a delta of 0.30" roughly means "pick a contract with about a 30% chance of being exercised at expiry". This probability is the one used for pricing, not a forecast of the real world; [[a-fair-price-for-a-bet#ch7|chapter 7 of the same essay]] covers delta and hedging.

The one input the formula cannot observe is the volatility σ. This backtest uses the VIX index from the previous trading day as σ. The VIX is the Chicago Board Options Exchange's volatility index, computed from quoted prices of about one-month options on the S&P 500. It is not the implied volatility of any single SPY option (chapter 8). The formula itself assumes the stock price follows geometric Brownian motion; see [[random-walks#ch4|chapter 4 of Random Walks and Brownian Motion]].

::: diagram dg-ladder keys=dg.ladder
cap: Figure 3. Puts with the same expiry but different strikes (SPY at $500, 30 days, volatility 20%, Black–Scholes). The bar height is the absolute value of delta; it is smaller at lower strikes. The rule picks the bar closest to 0.30. Drawn by this page's model.
aria: Bar chart: strikes from $470 to $500; the absolute delta of the put grows as the strike rises, and the bar at $487 is highlighted
x: Strike (dollars) →
y: ↑ |Delta|
sel: Picked
target: 0.30
:::

::: lab ch3-model
model.title: Pick one contract by the rule
model.how: Drag the volatility, the days to expiry and the target delta, and switch between puts and calls. The curve shows the |delta| of each strike (one per dollar); the gold dot is the contract the rule picks. Watch which way the dot moves as volatility rises.
ctl.sig: Volatility σ
ctl.dte: Days to expiry
ctl.tgt: Target |Delta|
ctl.side: Option
side.p: Put
side.c: Call
cv.x: Strike (dollars) →
cv.y: ↑ |Delta|
cv.aria: Curve chart: the absolute delta at each strike, with the picked strike marked by a gold dot
leg.d: |Delta| at each strike
leg.sel: Picked contract
read.K: Strike
read.dist: From spot
read.prem: Premium (per share)
read.pc: One contract
read.pitm: Risk-neutral probability of finishing in the money
read.ann: Premium ÷ collateral, annualised
say.p: Volatility {sig}, {dte}: the rule picks the put at strike {k}, {dist} below spot, at {prem} per share. The collateral is set by the strike; annualised, that is {ann}, provided it can be sold every month and is never exercised.
say.c: Volatility {sig}, {dte}: the rule picks the call at strike {k}, {dist} above spot, at {prem} per share. Any gain of the stock above {k} goes to the buyer.
:::

In the example with SPY at $500 and 30 days: at 10% volatility the rule picks a strike of ${=ch3.K10}, with a premium of ${=ch3.p10} per share and an "annualised" return of {=ch3.a10}. At 20% volatility the figures are ${=ch1.K}, ${=ch1.prem} and {=ch1.ann}. At 38% they are ${=ch3.K38}, ${=ch3.p38} and {=ch3.a38}. When the market panics, the same delta rule pushes the strike further away and collects more money, because the volatility in the price is higher.

The first trade of the backtest was on January 3, 2018. SPY closed at ${=ch3.t1S}. The rule picked the put expiring February 2 with a strike of $265, whose model mid-price was ${=ch3.t1mid} per share. Working back from that price with the formula, the volatility used is about {=ch3.t1iv}. One month later, on February 6, SPY was at ${=ch3.t2S}. The strike picked was $258, the mid-price ${=ch3.t2mid}, and the implied-back volatility about {=ch3.t2iv}. In just over a month, the volatility used by the model rose to nearly four times its starting level; a contract with the same delta of 0.30 sat about twice as far from the spot price, and paid several times the premium. (The back-solving ignored dividends. Including the roughly 1.8% dividend yield would lower both figures by about half a percentage point.)

Limits of the model: here every strike shares one σ. In real markets, out-of-the-money puts with the same expiry usually have higher implied volatility than at-the-money puts; this is the volatility skew ([[a-fair-price-for-a-bet#ch8|chapter 8 of the same essay]]). So a "0.30-delta put priced off VIX" and a "real 0.30-delta put in the market" can differ in both strike and price. {.take}

## One turn of The Wheel: following the ledger {#ch4}

::: strings
toc: The ledger of one cycle
:::

A full turn of The Wheel starts with the put that was eventually exercised, and ends when the shares are bought away by a call. Whether the turn made money depends on adding up every cash flow along the way: premiums, the purchase of the stock, its sale, and dividends. Counting only the premiums would miss the gain or loss on the stock. {.law}

Over the eight years, the standard-rule backtest sold {=bt.puts} puts and {=bt.calls} calls. The shares were taken by assignment {=bt.assign} times and called away {=bt.assign} times, which completed {=bt.assign} full cycles. The puts that were never exercised expired out of the money and lapsed.

::: diagram dg-cycle keys=dg.cycle
cap: Figure 4. The first cycle of the backtest (March 13 to July 27, 2018). The top shows the SPY closing price, with horizontal lines at each option's strike; the dots below mark the cycle's trades, labelled by date only and not to scale. Drawn from the backtest data.
aria: Schematic: a timeline marking the sold put, assignment, three sold calls, a dividend and the call-away, above a curve of the SPY price
spy: SPY closing price
put: Sell put at 273
assign: Assigned at 273
call: Sell call
sold: Called away at 277
div: Dividend
:::

Here is the first cycle. On March 13, 2018 the put with a strike of $273 was sold, and ${=ch4.c1put} came in (after slippage and commission). On April 13 the put expired with SPY below the strike, so 100 shares were taken at $273, costing $27,300. Three calls were then sold in succession. The two with strikes of $275 and $280 expired out of the money. The third, with a strike of $277, was exercised on July 27, and the shares were sold at $277. The three calls brought in ${=ch4.c1calls}. A dividend of ${=ch4.c1div} was received on June 15, and the stock itself gained ${=ch4.c1stock}. The total cash for this cycle was ${=ch4.c1cash}.

::: lab ch4-model
model.title: Turn the ledger one cycle at a time
model.how: Choose a cycle with "previous cycle / next cycle", then walk through its trades one at a time with "previous step / next step". The top curve is the SPY closing price over the cycle. The gold horizontal line is the put strike (the assignment price), and the purple lines are the strikes of the calls sold.
btn.prevC: ‹ Previous cycle
btn.nextC: Next cycle ›
btn.prev: Previous step
btn.next: Next step
btn.all: Run the whole cycle
cv.x: Date →
cv.y: ↑ SPY closing price (dollars)
cv.aria: Line chart: the SPY price over one cycle, with horizontal lines marking the option strikes and a dot marking the step reached
leg.spy: SPY closing price
leg.put: Put strike (assignment price)
leg.call: Call strike
read.cyc: Cycle number
read.date: Date
read.ev: This trade
read.flow: Cash flow
read.cash: Cumulative cash in this cycle
ev.P: Sell a put at strike {k}, receive {v}
ev.p: Put expires in the money: take 100 shares at {k}, pay {v}
ev.C: Sell a call at strike {k}, receive {v}
ev.c: Call expires in the money: shares called away at {k}, receive {v}
ev.x: Option at strike {k} expires out of the money and lapses
ev.d: Hold 100 shares, dividend received {v}
cyc: Cycle {i} of {n}: {a} → {b}
say.step: Trade {j} of {n}. {ev}
say.end: Cycle complete: premiums {prem}, stock bought and sold {stock}, dividends {div}, total {cash}.
:::

Not every cycle makes money. Of the {=bt.assign} cycles, {=ch4.pos} had positive cash flow and {=ch4.neg} negative. The largest loss came in 2020. On February 11 a put with a $327 strike was sold; on March 13 it was assigned at $327. That day SPY closed at $269.32, more than $50 below the assignment price. The rule still picked a call with a delta of about 0.30, with a strike of $266, which paid ${=ch4.wCall} in premium. On April 17 SPY rebounded, and the shares were called away at $266. Buying and selling the stock lost ${=ch4.wStock}, and the whole cycle came to {=ch4.wCash} dollars. The premiums were not small, but they did not cover the loss locked in by selling at a low price. Chapter 8 looks at a rule change that addresses this: the call's strike may not be lower than the assignment price.

Limits of the model: the option fill prices in the ledger are model prices less a set spread and fees, not prices that actually traded at the time. A "cycle" starts with the put that led to assignment. Puts that expired worthless before it are not counted in that cycle, but they are counted in the overall ledger in chapter 5. {.take}

## Premium received is not profit earned {#ch5}

::: strings
toc: Premium ≠ profit
:::

The premium is cash the moment it arrives, but an option you have sold is also a liability. Shares taken by assignment are bought at the assignment price and marked to market. The number that matters for the account is its equity: cash, plus the market value of the stock, minus the liability of the open options. {.law}

An unexpired put is like an insurance policy that has not yet paid out. The premium is in hand, but if you wanted to pass the obligation to someone else today, you would have to pay its current price. Each day the backtest records a liability for each open option at the model's ask price, marks the stock at its closing price, and credits dividends to cash. So equity and "total premium collected" can be far apart, and they are furthest apart when the market is hardest to bear.

::: diagram dg-ledger keys=dg.ledger
cap: Figure 5. Where the profit of the standard rule came from over eight years. The premium is the cash received on opening (after slippage and commission); the realised gain or loss on stock is the difference between the assignment price and the call-away price; at the end, one unexpired put remains, deducted as a liability. Drawn from the backtest data.
aria: Waterfall chart: a tall premium bar, less the realised stock loss, plus dividends, less the end-of-period liability, gives net profit
prem: Premiums
real: Stock realised
div: Dividends
liab: End liability
pnl: Net profit
:::

Over the eight years, the standard rule received ${=bt.prem} in premiums. The realised gain or loss on stock was {=bt.real} dollars, and dividends were ${=bt.div}. At the end, one unexpired put remained, with a liability of ${=bt.liab}. Added together, the net profit was ${=bt.pnl}, which is ${=ch5.gap} less than the premiums received. Most of the gap comes from losses of the kind described in chapter 4: shares bought at a high assignment price and sold at a lower price.

::: lab ch5-model
model.title: Any day's books: cash, stock and liability
model.how: Drag the date to see the account after that day's close. The gold line is cumulative premium received; the teal line is net profit (equity minus the $100,000 starting capital). The gap between the two lines is the stock gain or loss plus the option liability. You can switch between the standard rule and the assignment-price floor rule from chapter 8.
ctl.day: Date
ctl.rule: Rule
rule.base: Standard Wheel
rule.floor: Assignment-price floor
cv.x: Date →
cv.y: ↑ Dollars
cv.aria: Line chart: cumulative premium rises steadily, while net profit falls well below it in March 2020 and in 2022
leg.prem: Cumulative premium
leg.pnl: Net profit
read.date: Date
read.cash: Cash
read.stock: Stock market value
read.liab: Option liability
read.eq: Equity
read.prem: Cumulative premium
read.real: Stock realised
read.unreal: Stock unrealised
read.div: Cumulative dividends
say: {date}: cash {cash} + stock {stock} − option liability {liab} = equity {eq}. Cumulative premium is {prem}, yet net profit is {pnl}; the difference lies in the stock gain or loss, {stockpl}, and the liability.
:::

The hardest day was March 23, 2020. By then the cumulative premium received was ${=ch5.premC}. But the account was holding 100 shares bought at $327, SPY closed at ${=ch5.spotC}, and the stock was down ${=ch5.unrealC} on paper. Add the liability on the sold call, and the net profit was {=ch5.pnlC} dollars. An accounting method that counts only "how much premium was collected" would overstate the account by ${=ch5.overC} on that day.

Limits of the model: the liability is recorded at the model's ask price. The real cost of closing a position depends on the quotes at the time. The stock is marked at its closing price, and the model does not consider whether it could be traded intraday at that price. {.take}

## Eight years on: compared with what {#ch6}

::: strings
toc: Compared with holding the stock
:::

Before comparing a strategy, match the risk it takes. On average, The Wheel keeps only about a tenth of its equity in stock, with the rest in cash. Comparing it with holding the market fully invested is comparing two very different positions. {.law}

The backtest ran from January 2, 2018 to December 31, 2025, a total of {=bt.days} trading days. The original page gave two benchmarks. One buys 100 shares of SPY on day one and leaves the rest of the money in cash, which matches the share count of one contract. The other uses the full $100,000 on day one to buy whole shares, staying fully invested. In both benchmarks, dividends are credited to cash and not reinvested, and cash earns 0%.

::: diagram dg-exposure keys=dg.exposure
cap: Figure 6. The average share of capital in stock (daily market value of the stock ÷ equity, averaged over the eight years). The Wheel holds no stock on the days it has a put open, so this item is zero for those days, but the put itself still carries downside risk, which this measure does not count. Drawn from the backtest data.
aria: Horizontal bar chart: The Wheel has the smallest average stock share, 100 shares plus cash is in the middle, and fully invested is close to all of it
w: Standard Wheel
h: 100 shares + cash
f: Fully invested
note: Excludes option delta
:::

The results: the standard Wheel returned {=bt.tot} over eight years, an annual rate of {=bt.cagr}, with a maximum drawdown of {=bt.mdd}. 100 shares plus cash returned {=h.tot}, at {=h.cagr} a year, with a maximum drawdown of {=h.mdd}. Fully invested returned {=f.tot}, at {=f.cagr} a year, with a maximum drawdown of {=f.mdd}. The maximum drawdown in all three cases falls on March 23, 2020. On average, the Wheel keeps only {=expo.w} of its equity in stock; 100 shares plus cash keeps {=expo.h}, and fully invested keeps {=expo.f}.

::: lab ch6-model
model.title: Equity unfolding over time
model.how: Drag the date to see where the three curves sit on that day. Switch between cumulative return and drawdown, and choose whether to show the fully invested benchmark. You can also drag the annual interest rate on idle cash. The backtest pays no interest on cash, but option pricing uses a 3% rate, so the two assumptions differ.
ctl.day: Date
ctl.view: View
view.ret: Cumulative return
view.dd: Drawdown
ctl.full: Show fully invested
ctl.rate: Annual rate on idle cash
cv.x: Date →
cv.y: ↑ Relative to $100,000
cv.aria: Line chart: cumulative return or drawdown of the Wheel, 100 shares plus cash, and fully invested
leg.w: Standard Wheel
leg.h: 100 shares + cash
leg.f: Fully invested
th.name: Benchmark
th.tot: Total return
th.cagr: Annual rate
th.mdd: Maximum drawdown
th.day: This day
th.year: Year
say: At an idle-cash interest rate of {rate}: over eight years the Wheel returned {w}, 100 shares plus cash {h}, and fully invested {f}. On {date}, the three stood at {dw}, {dh} and {df}.
:::

Year by year (the table in the lab), the Wheel had no losing calendar year over the eight: its worst year, 2022, was {=ch6.y22w}. That year, 100 shares plus cash returned {=ch6.y22h}, and fully invested returned {=ch6.y22f}. Its drawdowns are small because most of the money sits in cash, not because selling options protects against falls. The chapter 1 curve makes this clear: once assigned, the position loses like the stock.

Interest on cash also matters. In the backtest, the margin for the contract and the spare cash earn nothing, which is not realistic for 2018–2025. Raise the annual rate on idle cash to 2%: the Wheel's eight-year return becomes {=ch6.w2}, about the same as {=h.tot} for 100 shares plus cash with zero interest. But if the cash beside the 100 shares also earns 2%, that benchmark returns {=ch6.h2} and still leads. Under the same rate for both, the Wheel still trails. This interest overlay does not change any trade: the position is never more than one contract, the margin is never short, and interest is simply extra cash.

Eight years is one sample, and over so short a period even a strategy's Sharpe ratio cannot be measured precisely ([[how-much-risk-is-worth-taking#ch4|chapter 4 of How Much Risk Is Worth Taking]]). That the strategy trailed holding the stock over 2018–2025 does not mean it always will, and a smaller drawdown does not make it safer.

Limits of the model: the stock share ignores the option's delta. On days with a put open, the real downside exposure is greater than zero. The interest overlay compounds the daily cash balance at a fixed annual rate; it is not a real short-term Treasury yield. {.take}

## A different starting point: six windows and two ways of saving {#ch7}

::: strings
toc: Six windows and regular investing
:::

The same rule gives different results with a different starting point or a different way of saving. The six windows below were chosen after the fact to illustrate mechanisms. They overlap, so they are not tests, and their returns should not be added together. {.law}

The original page ran the same rule through six windows: the full eight years; the 2018 decline and the 2019 recovery; the 2020 crash and rebound; the 2022 bear market and the 2023 recovery; the 2023–2025 rise; and the swings within 2025 alone. Each window starts from fresh $100,000 cash. None is a slice cut from the eight-year curve. Each window also has two ways of saving. The first is "lump-sum, built up over a year": all three accounts start with $100,000 on day one, and the benchmark buys 1/12 of the position on the first trading day of each of the first 12 months. The second is "monthly top-ups": $100,000 on day one, then $1,000 added to each of the three accounts on the first trading day of every later month, and the benchmark uses that money to buy SPY.

::: diagram dg-windows keys=dg.windows
cap: Figure 7. Where the six teaching windows sit on the timeline. They overlap: the full eight years contains all the other five, and the 2023–2025 rise and the 2025 window share 2025. The six results therefore cannot be added, nor treated as six independent trials. Drawn from the backtest data.
aria: Timeline chart: 2018 to 2025, with six horizontal bars for the six windows, overlapping
long: Full eight years
choppy: 2018 fall → 2019 recovery
crash: 2020 crash → 2021 rebound
bear: 2022 fall → 2023 recovery
rally: 2023–2025 rise
swing: Within 2025
:::

One easily missed fact: **added money does not change what the Wheel earns.** The backtest holds at most one contract, and extra cash just sits there. So under either saving method, the Wheel's profit and loss are identical, and over eight years it is ${=bt.pnl} in both. But more capital dilutes the time-weighted return: with a lump sum it is {=ch7.lrRes}, and with monthly top-ups only {=ch7.lrMon}. The benchmark, by contrast, buys stock with every dollar, so on average {=ch7.lrDcaExpo} of its equity sits in stock.

When money is added over time, the return has to strip out the deposits. The **time-weighted return** takes each day's return as (equity today − deposit today) ÷ equity yesterday − 1, then compounds these. Drawdowns are computed the same way, from a unit value that excludes deposits; otherwise the deposit itself would look like a recovery. This is the bookkeeping version of the regular investing described in [[how-long-will-the-money-last#ch10|How Long Will the Money Last?, chapter 10]].

::: lab ch7-model
model.title: Change the starting point, change the way of saving
model.how: Choose a historical window and a saving method, then choose a view: cumulative profit and loss, equity against money paid in, or drawdown with deposits removed. Drag the date to see the period's end results in the table below. "Recovery" means the first day after the maximum drawdown on which the unit value regains its previous peak.
ctl.win: Historical window
win.long_run: Full eight years
win.choppy_2018: 2018 fall → 2019 recovery
win.crash_2020: 2020 crash
win.bear_2022: 2022 bear market
win.rally_2023: 2023–2025 rise
win.swing_2025: Within 2025
ctl.fund: Saving method
fund.reserve: Lump sum, built up over a year
fund.monthly: Monthly top-up of $1,000
ctl.view: View
view.pnl: Cumulative profit and loss
view.eq: Equity and money paid in
view.dd: Drawdown with deposits removed
ctl.day: Date
cv.x: Date →
cv.y: ↑ Dollars or ratio
cv.aria: Line chart: for the chosen window, the Standard Wheel, the assignment-price floor rule and the SPY regular-investing curves
leg.w: Standard Wheel
leg.f: Assignment-price floor
leg.d: SPY regular investing
leg.c: Money paid in
th.name: Account
th.pnl: Period-end profit and loss
th.twr: Time-weighted return
th.mdd: Maximum drawdown
th.rec: Recovery date
th.expo: Average share in stock
say: {date}: standard Wheel cumulative profit and loss {w}, assignment-price floor {f}, SPY regular investing {d}; money paid in so far {c}.
:::

A few stretches are worth a closer look:

- In the 2020 crash, the Wheel was assigned at $327 on March 13. By March 23 its cumulative profit and loss had fallen to a low of {=ch7.crWorst} dollars. Over the two years, the Wheel made ${=ch7.crW}, the assignment-price floor rule made ${=ch7.crF} (somewhat less), and buying SPY in instalments made ${=ch7.crD}. {#l1}
- In the 2022 bear market, the standard Wheel made only ${=ch7.beW} over two years, with a maximum drawdown of {=ch7.beWdd}. The floor rule made a little more (${=ch7.beF}), but with a deeper drawdown ({=ch7.beFdd}), because it held the stock while waiting to recover. Its average share in stock was {=ch7.beFexpo}, against {=ch7.beWexpo} for the standard rule. {#l2}
- In the 2023–2025 rise, the Wheel made ${=ch7.raW}, while SPY bought in instalments made ${=ch7.raD}. The Wheel's drawdown from April 8, 2025 had not recovered by the end of this window. Selling calls means handing the big rally to someone else. {#l3}

These windows were chosen after the fact, and choosing them makes the story easy to tell: pick a bear market and selling options looks steady; pick a bull market and it looks dull. Showing only the chosen stretches is the same kind of problem as the survivorship bias in [[numbers-lie#c3|Every Number Was True, and the Conclusion Was Still Wrong]].

Limits of the model: each window is rerun independently, and the windows do not connect. The benchmark buys at the closing price plus one cent, with no commission, and dividends are not reinvested. All cash earns no interest. {.take}

## Rules and price assumptions: a small change, a big difference {#ch8}

::: strings
toc: Rules and volatility assumptions
:::

Every premium in the backtest comes from model prices. If you lower or raise the model's volatility by 20% across the board, the eight-year return moves between {=iv.lo} and {=iv.hi}. Changing one rule for selling calls also changes the results, and not always in a stable direction. The answer to "what does this strategy return a year?" depends first on where the option prices come from. {.law}

In chapter 4, the standard rule took assignment at $327 in 2020 and sold the shares at $266. The **assignment-price floor** rule changes one thing: when selling calls, the strike may not be lower than the assignment price. Then, if the shares are called away, the stock itself does not lose money. The cost is that, until the price recovers, you can only sell calls that are far above the spot price and cheap, or sometimes none suitable at all.

::: diagram dg-floor keys=dg.floor
cap: Figure 8. How each rule picks the call strike after assignment, when the stock has fallen below the assignment price. The standard rule looks only at delta and may choose a strike below the assignment price, locking in a loss if the shares are called away. The floor rule raises the strike to the assignment price, so a call-away is not a loss, but the premium is smaller and holding can last a long time. Schematic, not to scale.
aria: Schematic: on a price axis, the assignment price and the spot price are marked, along with the call strikes chosen by the two rules
basis: Assignment price
spot: Spot price
std: Standard rule: delta 0.30
floor: Floor rule: not below assignment
gap: Loss locked in if called away
:::

Over eight years, the floor rule returned {=fl.tot}, against {=bt.tot} for the standard rule. It collected less in premiums (${=fl.prem}, against ${=bt.prem} for the standard rule), but its realised stock gain or loss moved from {=bt.real} dollars to +${=fl.real}. The cost is that holding can sometimes last a very long time. The stock taken on February 11, 2022 at $454 was not called away until November 24, 2023, and for several months in between a call paid only ten to twenty-odd dollars. In the 2020 window of chapter 7, it made less than the standard rule; in the 2022 window, its drawdown was deeper. **This rule does not guarantee breaking even, nor does it guarantee doing better.** It only avoids a loss at the moment the shares are called away. Unrealised losses while holding are still counted in equity.

::: lab ch8-model
model.title: Four experiments on one history
model.how: Choose an experiment. All four curves are drawn, and the selected one is bold: the standard rule, the assignment-price floor, model volatility × 0.8, and model volatility × 1.2. A change in volatility changes option prices, deltas and the strikes picked, not just the premiums.
ctl.run: Experiment
run.base: Standard Wheel
run.floor: Assignment-price floor
run.iv080: Volatility × 0.8
run.iv120: Volatility × 1.2
cv.x: Date →
cv.y: ↑ Cumulative return
cv.aria: Line chart: cumulative return for the four experiments; the volatility × 1.2 and floor curves lie above, and the volatility × 0.8 curve lies lowest
read.tot: Total return
read.cagr: Annual rate
read.mdd: Maximum drawdown
read.prem: Cumulative premium
read.real: Stock realised
read.cyc: Full cycles
say: {name}: over eight years {tot}, at {cagr} a year, maximum drawdown {mdd}. Premiums received {prem}, stock realised {real}, with {cyc} full cycles completed.
:::

The two volatility experiments show the point most clearly. With model volatility × 0.8, the eight-year return is {=iv.lo}; with × 1.2, it is {=iv.hi}. The rule is exactly the same; only the assumption about what the option should be worth has changed by 20%. Which is closer to reality? The backtest cannot say. VIX is a variance-based index computed from S&P 500 options. The implied volatility of a real 0.30-delta SPY put may be above it or below it, depending on the skew and the term at the time ([[a-fair-price-for-a-bet#ch8|chapter 8 of How Can a Bet on the Future Have a Fair Price?]]).

Limits of the model: all four experiments follow a single historical path. Comparing the two rules only shows what happened on this path; it does not show which rule is better over the long run. {.take}

## How to backtest without fooling yourself {#ch9}

::: strings
toc: Backtest method and costs
:::

Three questions decide whether a backtest can be trusted: does it use only information available at the time; are fills priced on the side that is unfavourable to you; and is every liability and fee recorded in equity? {.law}

The original page wrote its rules down as four points. Their meaning is kept here:

{.gl}
- **Use only information available at the time.** The model starts from real SPY daily prices. For the dividend yield, it uses only the most recent VIX before the pricing date and dividends that have already been paid. The strike grid and quotes are generated, not taken from a historical option chain. Expiries follow the trading calendar, with holidays handled. {#m1}
- **Decide at the close, execute the next day.** Each day's signal is formed after the close, and it is filled on the second trading day at the sell price: sell price = model bid − $0.01 per share, plus $0.65 commission per contract. On the day of the fill, the rule does not re-pick a more favourable contract. {#m2}
- **Collateral and delivery.** Before selling a put, the full strike × 100, plus fees, must be set aside. Before selling a call, 100 shares must be held. An option is held to expiry; at expiry, if it is in the money by at least $0.01, delivery is assumed. After delivery, the next signal is formed on the following trading day and filled the day after. {#m3}
- **Income and profit are recorded separately.** The stock's unrealised gain or loss, the dividends and the liability of open options all go into equity. Options are liabilities at the ask price, and open positions at period-end are kept. Nothing is done to lift returns by ignoring the liability. {#m4}

::: diagram dg-timing keys=dg.timing
cap: Figure 9. The timeline of one trade. The signal is formed after the close on day t and uses only information up to that day. The fill is on the next trading day. After expiry comes delivery, and a new signal follows a day later. This misses some trades that could be made on the same day, but it does not look ahead. Schematic.
aria: Schematic: a timeline in order: signal formed after the close on day t, filled on day t+1 at the bid less slippage, held to expiry, delivery or lapse at expiry, a new signal, then a fill the day after
sig: Day t close: signal
fill: Day t+1: fill
hold: Held to expiry
exp: Expiry: delivery or lapse
next: Next day: new signal
info: Uses only VIX(t) and dividends before day t
:::

Costs are another ledger that is easy to shortchange. The model sets the bid and ask 5% either side of each option's mid-price: a sale fills at the bid less $0.01, and the liability is recorded at the ask. The model below replaces these assumptions and replays all {=bt.sales} sales from the eight years.

::: lab ch9-model
model.title: Change the cost assumptions
model.how: Drag the half-spread (the distance from the mid-price to the bid or ask), the slippage per share and the commission per contract. The contract chosen depends only on delta, not cost, so every trade is unchanged; only the cash received and the liability recorded each day change. The gold line is equity under the new assumptions, and the grey line is the original backtest.
ctl.h: Half-spread
ctl.slip: Slippage per share
ctl.comm: Commission per contract
cv.x: Date →
cv.y: ↑ Equity (dollars)
cv.aria: Line chart: equity under the new cost assumptions and equity in the original backtest
leg.new: New assumptions
leg.old: Original backtest
read.final: Final equity
read.tot: Total return
read.cagr: Annual rate
read.cost: Lost versus zero costs
say: Half-spread {h}, slippage {slip}, commission {comm}: over eight years {tot}, {cagr} a year, which is {cost} less than with no costs at all.
:::

With no spread, slippage or commission, the eight-year return is {=ch9.zero}. Under the original backtest's assumptions it is {=bt.tot}, and with the half-spread widened to 10% it is {=ch9.h10}. Each fee and spread is small on its own, but across {=bt.sales} sales over eight years they add up to a loss of a percentage point or two of total return. How compounding magnifies small fees is covered in [[fees-compounding]].

Limits of the model: real spreads vary with the strike, the expiry and market conditions; they are not a fixed proportion of the mid-price. The model also does not consider whether a contract could actually be filled at a given price. {.take}

## American options, early exercise, and what the backtest does not answer {#ch10}

::: strings
toc: Early exercise and the gaps
:::

Real SPY options are American: the buyer may exercise on any trading day before expiry. The backtest assumes each option is held to expiry. This is most likely to go wrong for calls that are already in the money before an ex-dividend date: the buyer exercises early to capture that quarter's dividend. {.law}

A call holder who exercises the evening before an ex-dividend date buys the stock at K and gets the dividend; the value is S − K. If they do not exercise, they hold a call on the stock after it goes ex-dividend. When the dividend is larger than the option's remaining time value, early exercise is better, and the call seller is "called away" early and loses that quarter's dividend. The Options Industry Council's notes state that a call holder who exercises before the ex-dividend date is entitled to that dividend, and the closer to the ex-dividend date, the more likely an in-the-money call seller is to be assigned.

::: lab ch10-model
model.title: The night before ex-dividend: exercise or not
model.how: Drag how far the stock is above the strike, how many days remain to expiry, and the volatility. The dividend is fixed at $1.80 per share (the order of magnitude of one quarter of SPY's dividend). The gold line is the value of exercising now, S − K; the teal line is the option's value if not exercised, priced on the ex-dividend stock. Where the gold line is above, exercising is better.
ctl.m: Stock minus strike
ctl.tau: Days to expiry
ctl.sig: Volatility σ
cv.x: Days to expiry →
cv.y: ↑ Value per share (dollars)
cv.aria: Line chart: the exercise value is a horizontal line, and the value of not exercising rises with the days to expiry; to the left of the crossing point, exercising is better
leg.ex: Exercise now: S − K
leg.hold: Do not exercise: option value after ex-dividend
read.ex: Exercise now
read.hold: Do not exercise
read.tv: Remaining time value
read.dec: Will the buyer exercise early?
dec.yes: Yes
dec.no: No
say.yes: With the stock {m} above the strike and {tau} to go: the option's remaining time value is only {tv}, less than the $1.80 dividend, so the buyer will exercise before ex-dividend and the seller loses that quarter's dividend.
say.no: With the stock {m} above the strike and {tau} to go: the option's remaining time value is {tv}, more than the dividend, so the buyer gains nothing by exercising early.
:::

In this backtest, the situation never arose: the standard rule faced {=ch10.nB} ex-dividend dates while holding a sold call, and the floor rule faced {=ch10.nF}, and in each case the call was out of the money the day before. With a different underlying, a different period, or real quotes that pick different strikes, that need not hold. With the default settings (stock $5 above the strike, 14 days left, volatility 15%), the time value is {=ch10.tv}, which exceeds the dividend, so no early exercise; with 3 days left, early exercise happens.

Beyond this, the original page listed questions the backtest cannot answer. They are kept here:

{.gl}
- **Real option quotes.** Does the return still hold under real bid and ask prices, and with real implied volatility and skew? Replaying the whole cycle day by day on real quotes is the step this research has not yet taken. {#u1}
- **Other early assignments for American options.** Deep in-the-money puts can also be assigned before expiry, along with details such as after-hours exercise. {#u2}
- **Taxes, real cash yield and capacity.** The tax treatment of option income and stock gains; the short-term rate the margin actually earns (chapter 6 uses only a fixed-rate overlay); whether larger positions with several contracts could still fill at these prices; and how the handling changes after a stock split or reverse split. {#u3}
- **Which rule is better.** Whether the floor rule beats the standard rule over the long run cannot be settled with one underlying and one sample (chapter 8). {#u4}

Limits of the model: the early-exercise judgement approximates the value of "not exercising" as a European option. It does not account for the chance of exercising on a later day, nor for the effect of interest rates on early exercise of calls. It shows the direction, not an exact boundary. {.take}

## The research frontier (December 2026) {#ch11}

::: strings
toc: The research frontier
:::

There is a large body of research on whether selling options systematically earns money over time, and it points in one direction: implied volatility on average exceeds the volatility that is subsequently realised, so sellers are compensated, at the price of occasional large losses. But long-run figures for an index are not the same as those for a single ETF, a single contract, or a backtest priced by a model. {.law}

The claims below are split into three groups: published data and facts that can be checked; results from putting the readings into this essay's model; and estimates and statements from researchers and institutions.

### Established: published data and facts {#h.est .sub3}

- <span class="tag h">Established</span> **The PUT put-writing index.** The Chicago Board Options Exchange (Cboe) S&P 500 PutWrite Index, under its published method: each month, usually on the third Friday, it sells an at-the-money one-month put on the S&P 500 and holds collateral in one- and three-month US Treasury bills. The methodology document gives a base date of June 1, 1988, and the index was launched on June 20, 2007. The Cboe index summary (as of October 31, 2026) gives figures from January 3, 2007: PUT returned 7.1% a year with 10.7% volatility and a maximum drawdown of −32.7%; the S&P 500 Total Return Index returned 11.0%, with 15.4% volatility and −50.9%. {#e1}
- <span class="tag h">Established</span> **The BXM buy-write index.** The Cboe S&P 500 BuyWrite Index holds the S&P 500 and sells an at-the-money one-month call each month, held to expiry. Base date June 30, 1986; launched March 22, 2002. {#e2}
- <span class="tag h">Established</span> **Index options versus ETF options.** S&P 500 index options (SPX) are European and cash-settled, and generally can be exercised only at expiry. Standard US single-stock options are American: a call holder who exercises before an ex-dividend date receives that dividend (per the Options Industry Council's notes). SPY pays dividends quarterly. So PUT and BXM do not face the early-exercise problem of chapter 10; a Wheel on SPY does. {#e3}
- <span class="tag h">Established</span> **The volatility risk premium.** Bakshi and Kapadia (Review of Financial Studies, vol. 16, no. 2, 2003), using S&P 500 index options, found that portfolios of delta-hedged long options lost money on average; they wrote that the evidence "supports a negative market volatility risk premium." Coval and Shumway (Journal of Finance, vol. 56, no. 3, June 2001) found that zero-beta at-the-money straddles lost about 3% per week on average. Carr and Wu (Review of Financial Studies, vol. 22, no. 3, 2009) defined the variance risk premium as the difference between realised variance and the variance swap rate synthesised from options, and measured it on 5 equity indices and 35 individual stocks. {#e4}

### Demonstrated: readings put into this essay's model {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **The price assumption decides the conclusion.** With the same rule and model volatility 20% different, the eight-year return ranges between {=iv.lo} and {=iv.hi} (chapter 8). PUT and BXM use real traded prices, which is exactly the piece this essay's backtest lacks. {#d1}
- <span class="tag m">Demonstrated</span> **The position decides the comparison.** On average, The Wheel keeps only {=expo.w} of its equity in stock. Comparing its return with fully invested, or its drawdown with holding the stock, compares different positions (chapter 6). The PUT index, by contrast, matches all of its collateral to the puts it has sold. {#d2}
- <span class="tag m">Demonstrated</span> **Costs are not a rounding error.** On the same trades, removing all spreads and fees changes the eight-year return from {=bt.tot} to {=ch9.zero} (chapter 9). {#d3}

### Research and positions of various parties {#h.claim .sub3}

- <span class="tag l">Exchange-funded research</span> **The long-run performance of put-writing indices.** Bondarenko's research, funded by Cboe (summary published May 2019), reports that from June 30, 1986 to December 31, 2018, PUT had a volatility of 9.95%, against 14.93% for the S&P 500; PUT's skew was −2.09, against −0.81 for the S&P 500; and from 1990 to 2018 VIX averaged 19.3%, while realised volatility averaged 15.1%. A study commissioned by Cboe from Callan (October 2006) reports that from June 1988 to August 2006, BXM compounded at 11.77% a year, against 11.67% for the S&P 500, and that BXM's standard deviation was about two-thirds of the index's. These studies were funded or published by the exchange, the results exclude transaction costs, and every figure from before the indices were launched (BXM in 2002, PUT in 2007) is back-calculated from the index rules. {#c1}
- <span class="tag l">Research view</span> **What covered calls actually earn.** Israelov and Nielsen, in "Covered Calls Uncovered" (Financial Analysts Journal, vol. 71, no. 6, November 2015), split the return of a covered call into three parts: the stock, the sale of volatility, and what they call "equity reversal." They argue that the volatility-selling part is compensated, while the "equity reversal" part carries about a quarter of the risk and earns little return (according to the paper's abstract). The authors work at the asset manager AQR. {#c2}
- <span class="tag l">Research view</span> **Why put-selling and covered-call indices give different results.** By parity, PUT and BXM should be nearly identical. According to a Quantpedia summary (January 20, 2017) of an AQR study by Israelov, from 1986 to 2015 PUT earned about 1.1 percentage points a year more than BXM, and almost all of the gap came in roughly the four hours on the morning of each monthly expiry: during those hours BXM remained fully invested in stock, while PUT was in cash. This essay did not read the original paper; this item is paraphrased from the secondary summary. {#c3}

The figures in this chapter are the versions available as of December 9, 2026. The sources are listed at the foot of the page and in BRIEF.md. "Demonstrated" means only that a reading was put into this page's backtest and model. It is not a forecast, and it is not a recommendation of any strategy or product. {.take}

## Five questions to ask when you hear "selling options earns 1% a month" {#ch12}

::: strings
toc: Five questions to ask
:::

Any "steady income from selling options" figure is the output of a set of assumptions. When you look at one, ask these five questions first. {.law}

{.qs}
- **Is it premium or equity?** Only what remains after subtracting stock gains or losses and the liability of open positions is money actually earned (chapters 4 and 5). {#q1}
- **Where do the option prices come from?** Real traded quotes, or model prices? Move the model's volatility down or up by 20% across the board and the eight-year return changes by more than a factor of two (chapters 3 and 8). {#q2}
- **Compared with what, and are the positions matched?** One contract with lots of cash, against fully invested stock, against 100 shares plus cash, are three different kinds of risk (chapter 6). {#q3}
- **Which stretch of history?** Windows picked after the fact, or overlapping windows, can explain mechanisms well, but they cannot prove long-run results (chapter 7). {#q4}
- **Were costs, cash interest and early exercise counted?** Spreads, commissions, interest on margin, and early assignment on American options can each change the conclusion (chapters 9 and 10). {#q5}

Back to the opening question. In this 2018–2025 backtest, which uses only model prices, the standard Wheel collected ${=bt.prem} in premiums and ended with a profit of ${=bt.pnl}, an annual rate of {=bt.cagr}. Over the same period, buying 100 shares on day one and leaving the rest in cash earned more, and fully invested earned much more, with a much deeper drawdown. The premiums are real cash. They are payment for absorbing a falling price on someone else's behalf and giving up part of the rise. Whether that payment is enough, and whether it is worth it, depends on the real option prices, on how many shares you would otherwise hold, and on the costs that the model leaves out. {#sum .sum}

::: footer
**Sources.** Options and pricing: F. Black and M. Scholes, "The Pricing of Options and Corporate Liabilities," Journal of Political Economy 81(3), 1973; R. C. Merton, "Theory of Rational Option Pricing," Bell Journal of Economics 4(1), 1973. Indices: Cboe, Cboe S&P 500 PutWrite Indices Methodology and the PUT index summary (as of October 31, 2026); Cboe, BXM index methodology; Cboe, Cboe Volatility Index Methodology (revised February 26, 2026); Cboe, SPX options contract specifications. Research: G. Bakshi and N. Kapadia, "Delta-Hedged Gains and the Negative Market Volatility Risk Premium," Review of Financial Studies 16(2), 2003; J. D. Coval and T. Shumway, "Expected Option Returns," Journal of Finance 56(3), 2001; P. Carr and L. Wu, "Variance Risk Premiums," Review of Financial Studies 22(3), 2009; R. Israelov and L. N. Nielsen, "Covered Calls Uncovered," Financial Analysts Journal 71(6), 2015; O. Bondarenko, "Historical Performance of Put-Writing Strategies" (per the Cboe summary of May 2019); Callan Associates, "An Historical Evaluation of the CBOE S&P 500 BuyWrite Index Strategy" (October 2006); Quantpedia's summary of R. Israelov, "PutWrite versus BuyWrite" (January 20, 2017). Rules: the Options Clearing Corporation (OIC) FAQ on option exercise; Options Clearing Corporation (OCC), "Characteristics and Risks of Standardized Options." URLs and access dates are in BRIEF.md.

**Data.** The backtest data come from an earlier integ.life research snapshot dated September 8, 2026 (MODEL-ONLY). SPY's daily closing prices and dividends are from Yahoo Finance (downloaded with yfinance), and the volatility input is the Cboe VIX history. Option prices were computed by the original study's engine, approximating Black–Scholes (with intrinsic value as a floor, a fixed 3% interest rate, no volatility smile, and not a full American pricing); cash earns a fixed 0%. The original engine is not part of this page. What this page carries are the fills, expiries and deliveries it exported, along with the daily option liabilities. Cash, holdings, equity, benchmarks, regular investing, deposits, returns, drawdowns and cycles are all recomputed by models.js, and checked line by line against the statistics of the original snapshot.

**Models.** Chapters 1–3 use the Black–Scholes put and call prices and deltas, and the selection rule "out of the money, with |delta| closest to the target". Chapters 4–8 use a ledger, benchmarks and statistics rebuilt from the backtest records. The interest overlay in chapter 6 and the cost replay in chapter 9 swap cash and cost assumptions on the same set of trades. Chapter 10 is an approximate judgement of early exercise before ex-dividend. This essay was written by an AI (Claude). It is for research and education only and is not investment advice. Model backtests do not predict future results, and investing can lose money.
:::
