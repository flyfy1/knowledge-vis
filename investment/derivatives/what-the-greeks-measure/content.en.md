---
lang: en
title: What the Option Greeks Measure · A Hands-on Essay
desc: Every option in a broker's app comes with a row of numbers: delta, gamma, theta, vega, rho. This essay starts from the idea that an option's price is a function of five inputs and uses the intuition behind Black–Scholes (a log-normal cloud of future prices) to explain what each letter measures: delta as a hedge ratio that also looks a bit like a probability, gamma as curvature and the sting near expiry, theta as the rent on time and the other side of gamma's coin, vega and the IV crush after earnings, and rho and dividends, which you can usually ignore. It then adds up the Greeks of covered calls, cash-secured puts, the Wheel, spreads, straddles and iron condors, and ends with where the model and reality part ways. Six models you can work, eight diagrams. Mechanisms only, not investment advice.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pt: {v} percentage points
u.usd: ${v}
u.day: {v} days
u.sh: {v} shares
:::

# What the Option Greeks Measure {#hero}

::: strings
kicker: Investment · Derivatives · An essay you can play with
:::

The stock didn't move, yet the option you sold lost money. The stock jumped after earnings, just as you hoped, yet the option you bought fell.<br>What, exactly, is an option's price reacting to? {.sub}

Anyone who has sold a covered call or a cash-secured put, or turned the Wheel, has seen the row of numbers in a broker's app: delta, gamma, theta, vega, rho. They usually get one line of explanation: "delta is direction, theta is time, vega is volatility." That line is not wrong, but it cannot explain the everyday surprises. Why does a short option suddenly feel dangerous in its last few days? Why does one option shed its time value quickly while another barely moves for a month? Why can an option bought before earnings lose money even when you called the direction right? This essay asks one question: **what is an option's price sensitive to, and how sensitive is it?** Chapters 1–2 treat the price as a function and use the intuition behind the Black–Scholes model to draw its shape. Chapters 3–7 take the letters one at a time: delta, gamma, theta, vega (with implied volatility and the IV crush after earnings), and rho with dividends. Chapter 8 adds up the Greeks of common strategies into a single row of numbers. Chapter 9 asks where the model and reality part ways, chapter 10 is the research frontier, and chapter 11 lists questions to ask when you read your own positions. {.lead}

**Every number here comes from this page's Black–Scholes code, applied to a made-up example: an underlying at $500 (about where SPY trades), annual volatility 20%, an interest rate of 3% and no dividends, unless stated otherwise.** These are model prices, not quotes from any real day. Background: options, payoffs and put–call parity are in [[a-fair-price-for-a-bet#ch2|How Can a Bet on the Future Have a Fair Price?, chapter 2]]; the formula and its derivation are in [[a-fair-price-for-a-bet#ch6|chapter 6]] of the same essay, and the definitions of the Greeks with a hedging simulation are in [[a-fair-price-for-a-bet#ch7|chapter 7]]; the ledger of selling puts, covered calls and the Wheel is in [[what-the-wheel-earns#ch1|Renting Out a Stock]]. This essay does not repeat those; it leans toward intuition and toward your own positions. It was written by an AI; every model is a toy that keeps only what one point needs. **It explains mechanisms for education only and is not investment advice; options can lose the whole premium or more.** {.note}

## An option's price is a function of five inputs {#ch1}

::: strings
toc: A function of five inputs
:::

An option's price is a function of five inputs: the underlying price, the time to expiry, volatility, the interest rate and dividends (the strike is written in the contract and does not change). The Greeks are this function's slopes: hold everything else still, move one input, and see how much the price changes. {.law}

First split an option into two parts. **Intrinsic value** is what you would get by exercising right now: a call with a $500 strike has $20 of intrinsic value when the underlying is at $520 and none at $480. Whatever the price holds above intrinsic value is **time value**. There is still time before expiry, the price may yet move somewhere better, and the buyer's loss has a floor (at most the premium) while the gain can be far larger (a call's has no ceiling). Time value is what pays for that lopsided possibility.

In our example, with the underlying at $500, a $500 strike and 30 days to go, the model price of the call is ${=ch1.c} per share and the put is ${=ch1.p}. Both are **at the money**: their intrinsic value is zero and their whole price is time value. The call costs ${=ch1.cp} more than the put, which is exactly $500 minus the strike discounted for 30 days at 3%. Parity fixes that gap, whatever the model ([[a-fair-price-for-a-bet#ch2|How Can a Bet on the Future Have a Fair Price?, chapter 2]]).

Of the five inputs, the strike and the expiry are in the contract, and the underlying price and the rate are on the screen. Only volatility cannot be seen. That is why two people can disagree about what the same option is worth, and almost all of their disagreement is about volatility. Move the underlying to $520 and the call is worth ${=ch1.c520}: $20 of intrinsic value and ${=ch1.tv520} of time value. Time value shrinks the deeper an option goes in or out of the money; it is largest near the money. Raise volatility from 20% to 40% and the at-the-money call goes from ${=ch1.c} to ${=ch1.c40}, nearly double. Stretch the time from 30 days to 120, four times as long, and the price grows only {=ch1.rt} times, close to two: an at-the-money option's price moves roughly with the square root of time, for reasons chapter 2 explains.

::: lab ch1-model
model.title: One option: today's price and the payoff at expiry
model.how: Pick a call or a put, then drag the underlying price, the days to expiry and the volatility. The gold curve is today's model price, the grey kinked line is the payoff at expiry (intrinsic value), and the gap between them is time value. The red line is where the underlying is now.
ctl.side: Option
side.C: Call
side.P: Put
ctl.s: Underlying
ctl.d: Days to expiry
ctl.sig: Volatility σ
cv.x: Underlying price ($) →
cv.y: ↑ Value per share ($)
cv.aria: Line chart: today's option price is a smooth curve and the payoff at expiry a kinked line, with the curve above the line
leg.now: Price today
leg.exp: Payoff at expiry (intrinsic value)
leg.spot: Underlying now
read.px: Option price (per share)
read.in: Intrinsic value
read.tv: Time value
read.pr: Risk-neutral chance of expiring in the money
say.atm: Underlying at {s}, right at the strike: the whole price of {px} is time value, and this is where time value peaks.
say.itm: Underlying at {s}, the option is in the money: of the {px} price, {inn} is intrinsic value and only {tv} is time value. The farther from the strike, the closer the curve hugs the kinked line.
say.neg: Underlying at {s}, the put is deep in the money: its price of {px} is below its intrinsic value of {inn} by {tv}. A European put pays only at expiry, and the interest lost while waiting puts it a little below intrinsic value.
say.otm: Underlying at {s}, the option is out of the money: intrinsic value is zero and the whole {px} is time value, paying for the chance of crossing the strike before expiry.
:::

Watch three things as you play. First, the gold curve always sits above the grey line (strictly so for American options and for European calls without dividends; a deep in-the-money European put can sit slightly below its intrinsic value, because the money arrives only at expiry). Second, the curve bulges most near the strike and flattens toward the kinked line farther away; how much it bulges will later be called gamma. Third, drag the days down to 1 and the curve almost becomes the kinked line; lower the volatility and the same happens. Time and volatility play the same role: they set how far the price can travel before expiry.

So the Greeks are not mysterious. **Delta** is the slope of the price against the underlying, **gamma** is how fast that slope itself changes, **theta** is how much the price changes if one day passes and nothing else moves, **vega** is the change for one point of volatility, and **rho** the change for one point of interest rate. Each is a local slope of the same surface at the current point, like a [[derivative|derivative]], and each is accurate only for small changes.

This chart shows Black–Scholes prices only. The model assumes constant volatility, no price gaps and free trading at any moment. Real quotes imply a different volatility at each strike (chapter 6), and American options can be exercised early (chapter 9). The idea of a function of five inputs does not depend on the model; the exact shape of the function does. {.take}

## The intuition behind Black–Scholes: a log-normal cloud {#ch2}

::: strings
toc: A log-normal cloud
:::

The Black–Scholes formula can be read in one sentence. Picture the price at expiry as a cloud that thins out toward the edges; an option's price is the average payoff from the part of the cloud that favours you, discounted back to today. The formula's two probabilities, N(d₁) and N(d₂), are two ways of slicing that cloud. {.law}

The formula and its derivation are in [[a-fair-price-for-a-bet#ch6|How Can a Bet on the Future Have a Fair Price?, chapter 6]]: an option can be replicated at every instant with shares and borrowing, the cost of replication is the price, and so the price contains volatility but not the stock's expected return. Here we need only the conclusion. In the "risk-neutral" calculation the price drifts at the risk-free rate and jitters with annual volatility σ, and the log of the price at expiry is normally distributed. How step-by-step randomness becomes such a cloud is in [[random-walks#ch4|Random Walks and Brownian Motion, chapter 4]]; why many small random steps add up to a bell is in [[binomial-normal|Binomial to Normal]].

::: diagram dg-cloud keys=dg.cloud
cap: Figure 1. The "cloud" of prices one year out: the risk-neutral probability density (underlying $500, σ = 20%, r = 3%, drawn from this page's model). It trails a long tail to the right, so the mean (the forward price) lies to the right of the median. The gold area is the chance of finishing above $550, which is N(d₂) for a call struck at $550.
aria: Curve: the density of the price one year out, peaking near 500 with a long right tail, the area above 550 shaded gold
s0: Today 500
median: Median
mean: Mean (forward)
k: Strike 550
area: Chance in the money
x: Price one year out ($) →
y: ↑ Probability density
:::

Two features of the cloud matter. First, it is lopsided. A price can double or triple but can only fall to zero, so in logs it is a normal bell and in prices it leans right with a long tail. In Figure 1 the median a year out is ${=ch2.med} and the mean is ${=ch2.mean}: the long tail pulls the mean to the right. Second, its width grows with the square root of time: one standard deviation over a year is about σ, over a month about σ times √(30/365). In our example, a one-standard-deviation move over 30 days is about ${=ch2.sd30}. An at-the-money option is worth roughly 0.4 times this width: 0.4 × {=ch2.sd30} ≈ ${=ch2.approx}, not far from the exact ${=ch1.c} (most of the difference is the interest rate). This is why, in chapter 1, four times the time gave about twice the price: price follows the width of the cloud, and the width follows √T.

The call formula is C = S·N(d₁) − K·e<sup>−rT</sup>·N(d₂). It has two terms, which match two ways of slicing the cloud:

{.gl}
- **N(d₂)** is the share of the cloud that ends beyond the strike: in the risk-neutral calculation, the chance the option expires in the money. For the one-year call struck at $550 in Figure 1 it is {=ch2.p550}. The second term reads "with probability N(d₂) you will pay K at expiry, discounted to today". {#c1}
- **N(d₁)** is also a probability, measured with a different ruler: instead of counting outcomes, it weights them by the value of the stock, so outcomes with a high price count for more. That is why N(d₁) is always a little larger than N(d₂). For the same $550 call, N(d₁) is {=ch2.d550}. It is also the number of shares needed to replicate the option, which is delta (chapter 3). {#c2}

How far apart they are depends on the width of the cloud: the larger σ√T, the bigger the gap. For a 30-day at-the-money call, N(d₁) is {=ch3.dC} and N(d₂) is {=ch3.pC}, barely different; for the one-year call struck at $550 in Figure 1 they differ by {=ch2.gap} percentage points. So the popular rule "delta is roughly the chance of ending in the money" works for short-dated options and drifts off for long-dated, volatile ones, in a direction that depends on the option: a call's delta overstates its chance of ending in the money, while the size of a put's delta, 1 − N(d₁), is smaller than its in-the-money probability, 1 − N(d₂), and so understates the chance of assignment (the Wheel essay relies on the short-dated version; see [[what-the-wheel-earns#ch3|Renting Out a Stock, chapter 3]]).

This page's code was first checked on a textbook case. John Hull's Options, Futures, and Other Derivatives has a much-quoted example: stock price 42, strike 40, interest rate 10%, volatility 20%, six months to expiry, no dividends. The formula gives a call of {=hull.c} and a put of {=hull.p}. This page's code gives the same two numbers, and the tests recompute them with a separately written formula.

**A risk-neutral probability is not a forecast.** It is the set of weights under which the replicating portfolio neither gains nor loses, and it contains no expected return for the stock. In the real world stocks on average rise faster than the risk-free rate (the reward for bearing risk; see [[risk-return|Risk & Return]]), so a call's real chance of ending in the money is usually a little higher than N(d₂) and a put's a little lower; but real moves and tails are more complicated than this cloud. How much each of these effects matters for a particular option is something the model cannot say. {.take}

## Delta: a hedge ratio that looks a bit like a probability {#ch3}

::: strings
toc: Delta: the hedge ratio
:::

Delta is the slope of the option's price against the underlying: if the underlying rises $1, the option rises about delta dollars. It is also the number of shares you would hold against one short option to offset its directional risk. It changes all the time, with the underlying price, with time and with volatility. {.law}

Hull introduces the Greeks with a bank. It has sold, for $300,000, a European call on 100,000 shares of a non-dividend-paying stock: stock price $49, strike $50, interest rate 5%, volatility 20%, 20 weeks to expiry. By the formula the options are worth about ${=hullg.tot}, so the bank collected about ${=hullg.edge} more than they are worth, provided it can hedge the risk away. By this page's code, the option is worth ${=hullg.c} a share, with delta {=hullg.d}, gamma {=hullg.g}, theta {=hullg.th} a year, vega (per 1.00 of volatility) {=hullg.v} and rho (per 1.00 of interest rate) {=hullg.rho}; these match the numbers in Hull's book. A delta of {=hullg.d} means that, having sold calls on 100,000 shares, the bank should hold about {=hullg.sh} shares so that small moves up or down cancel out on the two sides.

That is delta's first meaning: the **hedge ratio**. It comes from replication: right now, a call's price moves like delta shares of stock (the one-step binomial tree in [[a-fair-price-for-a-bet#ch3|How Can a Bet on the Future Have a Fair Price?, chapter 3]] builds an option exactly this way). In our example, the 30-day at-the-money call has a delta of {=ch3.dC} and the put {=ch3.dP}. The difference is exactly 1: long a call and short a put has the same directional exposure as holding 100 shares (parity again, written another way).

The second meaning is "**a bit like a probability**". Chapter 2 showed that N(d₁) and the in-the-money probability N(d₂) are close but not equal. A 30-day call struck at $520 has a delta of {=ch3.d520} and a risk-neutral chance of ending in the money of {=ch3.p520}. Many traders use "30 delta" as shorthand for "about a three-in-ten chance of assignment", and for options around a month out the error is only a point or two. Keep the direction in mind: for someone short a call, this reading slightly overstates the chance of assignment; for someone short a put, it slightly understates it.

::: diagram dg-delta keys=dg.delta
cap: Figure 2. Delta of a call struck at $500 against the underlying price (σ = 20%, drawn from this page's model). The closer to expiry, the steeper the curve: a day before expiry, a move from 490 to 510 takes delta from almost 0 to almost 1.
aria: Curves: four S-shaped curves, steeper closer to expiry, all crossing near 0.5 at 500
d90: 90 days to expiry
d30: 30 days
d7: 7 days
d1: 1 day
x: Underlying price ($) →
y: ↑ Delta
:::

Figure 2 is the key to this chapter: delta is not a constant. When the underlying rises, a call's delta grows and the option behaves more like stock; when it falls, delta shrinks and the option behaves more like a scrap of paper. Time changes it too: $10 in the money, an option 90 days out has a delta that merely leans toward 1, while one a day from expiry is almost exactly 1. So does volatility: the larger σ, the wider the cloud and the more the deltas of in- and out-of-the-money options are pulled toward the middle; the smaller σ, the closer in-the-money deltas are to 1 and out-of-the-money deltas to 0.

::: lab ch3-model
model.title: A Greeks dashboard for one option
model.how: Pick a call or a put and drag the underlying price, the days to expiry and the volatility (the strike is fixed at $500). The gold curve is delta against the underlying, the dashed cyan line is the risk-neutral chance of ending in the money, and the grey line is delta at expiry (0 or 1). The readouts are per share.
ctl.side: Option
side.C: Call
side.P: Put
ctl.s: Underlying
ctl.d: Days to expiry
ctl.sig: Volatility σ
cv.x: Underlying price ($) →
cv.y: ↑ Delta and probability (absolute for puts)
cv.aria: Line chart: the delta curve and the in-the-money probability curve against the underlying price
leg.delta: Delta (absolute)
leg.prob: Chance in the money N(d₂)
leg.exp: At expiry
read.delta: Delta
read.pitm: Chance in the money (risk-neutral)
read.gamma: Gamma (per $1)
read.theta: Theta (per day)
read.vega: Vega (per point)
read.rho: Rho (per point)
say: Delta {d}: if the underlying rises $1, this option changes by about {d1}; one contract (100 shares) behaves like about {sh}. After another $10 rise, delta would be {d10}. The risk-neutral chance of ending in the money is {p}, which differs from delta by {gap}.
:::

A few drags show several things. Stretch the days from 30 to 180 and the gold curve flattens: delta at the money is still a little above 0.5, but both sides spread out. Pull the days down to 1 and the curve becomes a cliff. Push volatility to 60% and the gold and cyan lines separate: a call's delta sits well above its in-the-money probability. A put's delta is negative (the chart shows its absolute value): when the underlying rises, the put falls. Switch to the put and the two lines swap places: the gold line is now below the cyan one, because the size of a put's delta is smaller than its in-the-money probability.

For an option seller, delta has a practical reading: **selling one put with a delta of −0.30 is, for now, like holding about 30 shares**. Selling a call with a delta of 0.30 against 100 shares is like holding about 70. "Like" holds only for small moves, and it changes: as the stock falls, the short put's delta grows in size and you "hold" more and more shares, just when you least want them. How fast that happens is gamma, the subject of the next chapter.

Delta approximates the next small move and assumes the model's volatility. In real markets implied volatility tends to rise when prices fall (chapter 6), so a delta that moves only the price can differ from the price changes you actually see; some methods build this link in, and their delta may differ from the one your broker shows. {.take}

## Gamma: curvature, and the sting near expiry {#ch4}

::: strings
toc: Gamma: curvature
:::

Gamma is how fast delta changes: the curvature of the price curve. An option buyer has positive gamma, so whichever way the underlying moves sharply, delta shifts in the buyer's favour; a seller has negative gamma and the opposite. The closer an at-the-money option is to expiry, the larger its gamma. {.law}

The gold curve in chapter 1 is bent. Being bent means a straight line (delta) always misses it a little, and by how much depends on how bent it is, which is gamma. A Taylor expansion makes this precise: for a move ΔS in the underlying, the option's price changes by about

ΔV ≈ Delta·ΔS + ½·Gamma·(ΔS)² + Theta·Δt + Vega·Δσ. {#pnl .formula}

The first term is the straight line, the second the correction for the bend. Note that (ΔS)² is always positive: for an option buyer this term is a gain whichever way the underlying moves; for a seller it is always a loss.

::: diagram dg-convex keys=dg.convex
cap: Figure 3. The value curve of a long option (gold) and its tangent at the current point (dashed cyan, which is the delta-hedged position). Whichever way the underlying moves sharply, the curve ends above the tangent, by roughly ½·Gamma·(ΔS)². For an option seller, flip the picture upside down. Schematic, not to scale.
aria: Schematic: an upward-bending curve and its tangent at a middle point, the curve above the tangent on both sides, the gaps marked in violet
curve: Option value
tan: Delta hedge line
gain: ½Γ(ΔS)²
now: Now
x: Underlying price →
y: ↑ Value
:::

In our example, the 30-day at-the-money option has a gamma of {=ch4.g30}, so a $10 rise lifts delta by about {=ch4.dd10}. A day before expiry the same at-the-money option has a gamma of {=ch4.g1}, about {=ch4.gratio} times as large. By the formula, an at-the-money option's gamma is roughly proportional to 1/√T: with a thirtieth of the time left, gamma is about √30 times larger.

::: lab ch4-model
model.title: Splitting one P&L into four pieces
model.how: Choose to buy or sell one at-the-money call (underlying $500, 30 days, σ = 20%). Drag the move in the underlying, the days that pass and the change in volatility. The gold curve is the option's value today, cyan is the straight-line delta approximation, violet the parabola that adds gamma. The readouts are the P&L of one contract (100 shares): full repricing, and the four Taylor terms.
ctl.pos: Position
pos.L: Buy one
pos.S: Sell one
ctl.ds: Move in the underlying
ctl.days: Days that pass
ctl.dv: Change in volatility
cv.x: Underlying price ($) →
cv.y: ↑ Value per share ($)
cv.aria: Line chart: the option value curve, its tangent and its parabola approximation, with the point after the move
leg.val: Option value (today)
leg.tan: Delta approximation
leg.quad: Delta + gamma approximation
read.full: Actual P&L (repriced)
read.dl: Delta part
read.gm: Gamma part
read.th: Theta part
read.vg: Vega part
read.res: Left unexplained
say.small: A modest move: the four terms add up to {sum}, only {res} away from the repriced {full}. For small moves the Taylor expansion is very accurate.
say.big: A large move: the four terms add up to {sum} while repricing gives {full}, a gap of {res}. Gamma itself has changed and the second-order approximation is breaking down.
:::

The default is: buy one at-the-money call; the next day the underlying is up $10 and volatility is unchanged. Repriced, the contract makes ${=ch4.full}. Split up, the delta part is ${=ch4.dl}, the gamma part ${=ch4.gm} and the theta part {=ch4.th} dollars, leaving only {=ch4.res} dollars unexplained. Switch the position to "sell" and every term flips sign: whichever way the underlying moves $10, the gamma part is a loss.

This split is how option traders read their P&L every day; it is called **P&L attribution**. Its value is that it tells you where the money came from: direction (delta), large moves (gamma), time (theta), or the market repricing volatility as a whole (vega). Drag the move to ±$50 and the days to 20 and the unexplained part grows: the Taylor expansion is accurate only for small moves, because over a large move gamma itself changes.

**Why do option sellers fear the last days?** Near expiry, an at-the-money option's gamma is very large, and delta jumps from near 0 to near 1 within a narrow band of prices (the one-day curve in Figure 2). Sell an at-the-money call with a few days left, let the underlying wobble around the strike, and the number of shares you effectively hold flips between 0 and 100. A small move in the last trading hour decides whether the option expires worthless or you deliver 100 shares. This is the familiar **gamma risk near expiry**. People who turn the Wheel meet it around expiration day: most of the premium is already earned, and the little that is left buys a lot of uncertainty.

**Gamma scalping** is the same thing seen from the other side. Buy an option and hedge its delta to zero with shares; then each time the underlying rises a little, sell some shares, and each time it falls, buy some back. Because gamma is positive, these adjustments always sell high and buy low, earning a little on every round trip. Whether these small gains cover the option's daily loss of time value depends on how much the underlying actually moves. The seller is the mirror image: collecting time value every day while buying high and selling low on every adjustment. [[a-fair-price-for-a-bet#ch7|How Can a Bet on the Future Have a Fair Price?, chapter 7]] runs this loop as a simulation: when realised volatility equals the volatility used for pricing, the two sides break even on average. The next chapter turns that sentence into an equation.

The Taylor expansion assumes the underlying moves continuously, in pieces that can be made small. An overnight gap is not many small moves but one large one, and the loss estimated from gamma can be far from repricing (chapter 9). The options here are European, priced with a single volatility. {.take}

## Theta: the rent on time, and the other side of gamma's coin {#ch5}

::: strings
toc: Theta and gamma
:::

Theta is how much an option's price changes when one day passes and nothing else moves. An at-the-money option's theta grows as expiry approaches; an out-of-the-money option's theta first grows, then shrinks to zero before expiry. The Black–Scholes equation says that once direction is hedged, and if the underlying moves as much as the pricing volatility assumes, theta's decay and gamma's gains offset on average (up to a little interest): the daily decay is the rent paid for gamma. {.law}

"Selling options is collecting money from time" means this: if tomorrow the underlying and volatility are exactly where they are today, the option you sold will be a little cheaper, and that little is theta. In our example, the theta of one at-the-money call contract (100 shares) per day is about ${=ch5.th90} with 90 days to go, ${=ch5.th30} at 30 days, ${=ch5.th7} at 7 days and ${=ch5.th1} at 1 day. The nearer expiry, the more falls off each day.

::: diagram dg-decay keys=dg.decay
cap: Figure 4. How option prices fall as expiry approaches: calls struck at $500 (at the money, gold) and $520 (out of the money, cyan) with the underlying held at $500 (σ = 20%, drawn from this page's model). The at-the-money curve falls faster the nearer expiry; the out-of-the-money one is almost at zero in the last few weeks, with little left to lose.
aria: Curves: two curves falling as days to expiry shrink, the at-the-money one accelerating to near zero at the end, the out-of-the-money one reaching near zero earlier
atm: ATM 500
otm: OTM 520
x: Days to expiry (nearer to the right) →
y: ↑ Price per share ($)
:::

Figure 4 corrects a common mistake: "time value falls faster and faster toward expiry" holds only near the money. A call $20 out of the money has a theta of ${=ch5.o30} per contract per day at 30 days, ${=ch5.o7} at 7 days and only ${=ch5.o1} at 1 day: its time value is mostly gone before the final week. For sellers of out-of-the-money options, "the last few days pay the most" is not true; their fastest weeks come earlier.

Why does an at-the-money option decay faster near expiry? Back to chapter 2: its price roughly follows the width of the cloud, √T. The curve of √T is steepest as T approaches zero. From 30 days to 29, √T drops only a little; from 2 days to 1, it drops by nearly 30%.

Now put gamma and theta together. The Black–Scholes equation ([[a-fair-price-for-a-bet#ch6|How Can a Bet on the Future Have a Fair Price?, chapter 6]]) can be written as:

Theta + ½·σ²·S²·Gamma = r·(option price − S·Delta). {#pde .formula}

The right-hand side is interest on the hedged position, a small number. Drop it and you get **Theta ≈ −½·σ²·S²·Gamma**: the more gamma an option has, the more it decays each day, the two tied together through σ². For an at-the-money option with 30 days left, theta is ${=ch5.th30} per contract per day, while the "rent" computed from gamma by this formula is ${=ch5.rent30}; the difference is that little bit of interest on the right.

The equation means this. Someone who buys an option and hedges its delta pays theta every day as rent and receives, in return, the sell-high-buy-low gains that gamma delivers; if the underlying's actual daily moves match the size σ implies, the two cancel on average. Solve for the ΔS at which ½·Gamma·(ΔS)² equals theta and you get the **break-even daily move**: ${=ch5.be30} for the 30-day at-the-money option, about {=ch5.bep30} of the underlying. That is roughly S·σ/√365 (about $5.2; the small excess comes from the interest term), the 20% annual volatility spread over a single day. If the underlying's actual daily moves are larger, the (hedged) buyer wins; if smaller, the seller wins. Two cautions when you compare this with how a stock usually moves. First, "daily move" here means a standard deviation (square the moves, average, take the root); the plain average of the absolute daily moves is only about 0.8 times that. Second, it is spread over calendar days; stocks move only on trading days, and over about 252 trading days a year, 20% annual volatility is about 1.26% per trading day, not 1.05%.

::: lab ch5-model
model.title: Gamma and theta: two sides of one account
model.how: Drag the strike, the days to expiry and the underlying's "actual" annual volatility (the implied volatility used for pricing is fixed at 20%, the underlying at $500). The gold line is one contract's daily theta (in absolute value), the dashed cyan line the "rent" from gamma, ½σ²S²Γ. The last readout is the average daily P&L of buying one contract and hedging its delta, at the actual volatility.
ctl.k: Strike
ctl.d: Days to expiry
ctl.r: Actual volatility
cv.x: Days to expiry (nearer to the right) →
cv.y: ↑ Per day, one contract ($)
cv.aria: Line chart: daily theta and the gamma rent against days to expiry, nearly on top of each other
leg.theta: Daily theta (absolute)
leg.gamma: ½σ²S²Γ (per day)
read.th: Theta (one contract, per day)
read.gm: Gamma (per share)
read.be: Break-even daily move
read.pl: Hedged buyer's average daily P&L
say.long: Actual volatility of {r} is above the 20% used for pricing: the hedged buyer makes {pl} a day on average, and the seller loses that much. The underlying needs to move {be} a day to pay the theta, and it moves more.
say.short: Actual volatility of {r} is below the 20% used for pricing: the hedged buyer loses {pl} a day on average, and the seller makes that much. The underlying needs to move {be} a day to pay the theta, and it moves less.
say.even: Actual volatility of {r} equals the pricing volatility: once hedged, gamma's gains and theta's decay roughly cancel on average, leaving only a small difference from interest.
:::

Try it. Pull the days down to 1 and both lines shoot up for the at-the-money option; move the strike to 540 and both lines come down in the last week instead. At and out of the money the two lines nearly coincide: that is the two sides of one coin. Move the strike to 440 (deep in the money) and the gold line sits clearly above the cyan one; the extra is the interest term on the right of the equation, which is no longer small there. Push the actual volatility to 30% and the hedged buyer makes money each day on average; pull it to 12% and the seller does.

For option sellers, the most important sentence in this chapter is: **theta is not free.** Every dollar of time value you collect is payment for carrying gamma, and gamma's bill comes due only when the underlying really moves. On calm days the seller watches theta come in; in one big move, weeks of theta can go back out at once. Whether sellers come out ahead over the long run depends on whether implied volatility is, on average, higher than the volatility that follows; researchers call the difference the **volatility risk premium** (chapter 10, and [[what-the-wheel-earns#ch11|Renting Out a Stock, chapter 11]]).

The "average daily P&L" assumes that moves arrive every day at a single σ, that hedging happens daily, and that trading is free. Real volatility clusters: a calm month can be followed by a few violent days. Weekends and holidays have no trading, so theta counted in calendar days and moves counted in trading days need converting, and different software handles this differently. {.take}

## Vega: implied volatility, and the IV crush after earnings {#ch6}

::: strings
toc: Vega and IV crush
:::

Vega is how much an option's price changes when volatility rises by one point. The volatility inside an option's price is not a computed historical figure but one backed out of the market price, the implied volatility; it rises before events and falls after them. When an option "loses even though I got the direction right" after earnings, vega is usually the reason. {.law}

Only σ is hidden in the formula, so the market runs it backwards: take an option's traded price and ask what σ makes the formula produce it. The answer is the **implied volatility** (IV). It is another way of writing an option's quote, much as a bond's price can be written as a yield. Where implied volatility comes from, why it differs across strikes (the volatility smile and skew), and why since 1987 it has been higher on the left than on the right are covered in [[a-fair-price-for-a-bet#ch8|How Can a Bet on the Future Have a Fair Price?, chapter 8]]. This chapter looks only at how it moves and what that does to your options.

In our example, for the 30-day at-the-money option, each extra point of volatility adds ${=ch6.v30} to a contract, about {=ch6.vrel} of the option's price. Vega grows with √T: the same option with 90 days left has a vega of ${=ch6.v90}, with 7 days only ${=ch6.v7}. So long-dated options are the most sensitive to volatility as a whole getting dearer or cheaper, while short-dated ones are the most sensitive to whether the underlying moves in the next few days (gamma). The two letters divide the work.

**Earnings are the classic volatility event.** On the day a company reports, its stock can jump several percent at once, and nobody knows the size of the jump beforehand. Option sellers want to be paid for that jump, so options spanning the earnings date carry a raised implied volatility; once the results are out, the uncertainty is gone and implied volatility falls back. That fall is the **IV crush**.

A common simple model makes this clear. Split the total variance until expiry into two parts: the variance of ordinary days (the base volatility σ<sub>B</sub> squared, times time) plus the variance of a single jump on earnings day, e². An option that expires after the earnings date then has an implied volatility of

σ<sub>implied</sub> = √(σ<sub>B</sub>² + e² / T). {#ev .formula}

The shorter T, the larger e²/T: the nearer the expiry to the event, the more its implied volatility is lifted, and once the event passes this term vanishes. Take a base volatility of 30% and an earnings-day jump with a standard deviation of 6%. Before earnings, an option expiring in 7 days has an implied volatility of {=ch6.ivpre}; one expiring in 30 days, {=ch6.iv30}; in 60 days, {=ch6.iv60}. After earnings all three fall back to 30%.

::: diagram dg-term keys=dg.term
cap: Figure 5. Implied volatility by expiry before and after earnings (event model: base volatility 30%, earnings-day jump with a 6% standard deviation, drawn from this page's model). Before (gold), the nearest expiries are lifted most; after (dashed cyan), all return to the base level. Real term structures respond to other things too; only the earnings effect is drawn here.
aria: Curve: implied volatility before earnings falling from a high level as days to expiry grow, and a flat line after earnings
before: Before earnings
after: After earnings
x: Days to expiry →
y: ↑ Implied volatility
:::

::: lab ch6-model
model.title: Buying a straddle before earnings
model.how: A $100 stock reports tomorrow. Before the report, buy one call and one put at the same $100 strike (a straddle); the day after, reprice them at the new stock price and the lower implied volatility. Drag the base volatility, the standard deviation of the earnings jump, the days to expiry and the stock's actual jump. The gold line is the straddle's P&L after earnings, the dashed cyan line the P&L "if implied volatility did not fall", and the grey vertical lines the move implied by the option prices.
ctl.base: Base volatility
ctl.e: Earnings jump (sd)
ctl.dte: Days to expiry
ctl.mv: Actual jump
cv.x: Stock move after earnings →
cv.y: ↑ Straddle P&L (one pair, $)
cv.aria: Line chart: the straddle's P&L after earnings against the size of the jump, V-shaped but shifted down
leg.after: P&L after earnings
leg.nocrush: If IV did not fall
leg.imp: Implied move
read.ivpre: Implied vol before
read.ivpost: Implied vol after
read.strad: Straddle cost (one pair)
read.imp: Implied move
read.need: Move needed to break even
read.pnl: P&L after earnings
say.win: The stock moved {mv}, more than the {need} needed to break even: the straddle makes {pnl}. Implied volatility fell from {pre} to {post} and ate part of the gain, but the jump was big enough.
say.lose: The stock moved {mv}, short of the {need} needed to break even: the straddle loses {pnl}. Even with the direction right, implied volatility fell from {pre} to {post} and the time value shrank at once.
:::

The default setting: 7 days to expiry, implied volatility {=ch6.ivpre} before earnings, one at-the-money straddle costing ${=ch6.strad}, or {=ch6.imp} of the stock price. This is the familiar **implied move** (the straddle prices the total standard deviation until expiry, the earnings jump plus the ordinary days, about {=ch6.totsd}; the average absolute deviation of a normal distribution is about 0.8 times its standard deviation, so the implied move is smaller than that). If the stock does not move at all after earnings, the next day the straddle is worth only about half of what it cost, a loss of ${=ch6.crush}, about {=ch6.crushp} of the cost: all of it IV crush. The stock has to move more than {=ch6.need} for the straddle to break even. If it rises 4%, you got the direction right and still lose ${=ch6.pnl4}; if it rises 8%, you make ${=ch6.pnl8}.

So buying options before earnings to bet on direction is really a bet that the actual move will be larger than the one priced in. The seller's bet is the opposite. In this model, if e equals the true standard deviation of the jump, the two sides roughly break even on average. Who comes out ahead over time depends on whether the market's e is on average too high or too low, which is an empirical question, and the answer differs across stocks and years.

Skew matters here too. In real markets, for a given expiry, puts with lower strikes tend to carry higher implied volatility than at-the-money options, and calls with higher strikes a little lower (most clearly on stock indices). When prices fall, at-the-money implied volatility often rises, so a put seller in a decline is cut twice: by delta (the underlying falls) and by vega (volatility rises). A single vega number cannot show this link between price and volatility.

The event model assumes volatility is constant apart from earnings day and that the earnings jump is normally distributed; real earnings jumps often have fat tails (now and then an unusually large jump). "The day after" is counted as one calendar day. Every strike in the model uses the same implied volatility, so there is no skew. {.take}

## Rho and dividends: usually negligible, and when they are not {#ch7}

::: strings
toc: Rho and dividends
:::

Rho is how much an option's price changes when the interest rate rises by one point. For options about a month out, rho is small enough to ignore; for long-dated options of one or two years, a change in rates moves the price noticeably. Dividends push the other way and also bear on whether an American call should be exercised early. {.law}

Why do interest rates matter at all? A call lets you pay for the stock later: rather than spending $500 today, you pay the strike at expiry. The higher the rate, the more that delay is worth and the dearer the call. A put lets you receive the sale price later, which costs more the higher the rate, so the put gets cheaper. Parity shows it most clearly: C − P = S − K·e<sup>−rT</sup>; as r rises, the right-hand side grows.

How big is it? In our example, the 30-day at-the-money call gains ${=ch7.r30} per contract for one extra point of interest, only {=ch7.rp30} of its price and about a third of what one point of volatility does (${=ch6.v30}); and rates rarely move a full point within a month, while implied volatility often moves several points in a day. But rho grows roughly in proportion to time: for a one-year at-the-money call, the same point is {=ch7.rp365} of the price, and for two years, {=ch7.rp730}.

::: diagram dg-rho keys=dg.rho
cap: Figure 6. The change in an at-the-money call's price when the rate rises one point, as a share of its price (underlying $500, σ = 20%, r = 3%, drawn from this page's model). The longer to expiry, the larger the effect.
aria: Bar chart: four bars rising from thirty days to two years
d30: 30 d
d90: 90 d
d365: 1 y
d730: 2 y
y: ↑ Price change for +1 point of rate (share of price)
:::

When does rho matter? First, for long-dated options (called LEAPS in the US market, usually more than a year out); second, when rates move a lot. US short-term rates rose from near zero to around 5% over 2022 and 2023. In this page's model, with everything else unchanged, a one-year at-the-money call goes from ${=ch7.c0} to ${=ch7.c5} as the rate moves from 0 to 5%, and the matching put falls from ${=ch7.p0} to ${=ch7.p5}. That is the effect of moving the rate alone; in reality, when rates rise, the stock price and volatility move too, and rho is only one term.

For people turning the Wheel, rates have one more effect that is easy to miss: **the cash securing a put earns interest.** Chapter 8 shows that, by parity, a covered call and a cash-secured put at the same strike have the same payoff, yet the theta a broker shows for them differs, and the difference is exactly the interest on that cash.

**Dividends** act in the opposite direction to rates. Shareholders receive dividends and call holders do not, so the more dividends expected, the cheaper the call and the dearer the put. In the formula, a dividend yield q discounts the stock price to S·e<sup>−qT</sup>. For a one-year at-the-money call, moving the dividend yield from 0 to 1.5% lowers the price from ${=ch7.cq0} to ${=ch7.cq}. For American calls, dividends raise a problem the formula cannot handle: the day before the ex-dividend date, if the time value left in an in-the-money call is smaller than the dividend about to be paid, the holder does better to exercise early. A covered-call seller can be assigned early before the ex-date; the mechanism is in [[what-the-wheel-earns#ch10|Renting Out a Stock, chapter 10]].

The rate here is a fixed continuously compounded rate and the dividend a continuous yield. Real dividends are paid in discrete amounts on set dates, and rates change during an option's life; early exercise of American options needs a numerical method such as a binomial tree ([[a-fair-price-for-a-bet#ch4|How Can a Bet on the Future Have a Fair Price?, chapter 4]]). {.take}

## Reading a set of positions as one row of numbers: position Greeks {#ch8}

::: strings
toc: Position Greeks
:::

Greeks add up: a position's delta is each leg's delta times its quantity, summed, and the same goes for the other letters. Read a strategy as four numbers (net delta, net gamma, net theta, net vega) and you can see what it is betting on. {.law}

A broker's "position Greeks" are computed exactly this way: each contract counts as 100 shares, long positive and short negative, and a share has a delta of 1. Here are some common strategies in our example (underlying $500, 30 days, σ = 20%).

::: diagram dg-signs keys=dg.signs
cap: Figure 7. The signs of the Greeks of eight positions at opening (underlying $500, 30 days, σ = 20%, computed from this page's model; "0" means close to zero, including a delta within 8 shares either way). Holding stock has only delta; option-selling strategies have positive theta and negative gamma and vega; option-buying strategies the reverse.
aria: Table: the signs of delta, gamma, theta and vega for eight positions
stock: Long 100 shares
longcall: Long call 500
csp: Short put 490
cc: Covered call 510
bullput: Bull put spread
straddle: Long straddle 500
shortstrad: Short straddle 500
condor: Iron condor
:::

Figure 7 shows a rule: **in all eight positions, theta and gamma have opposite signs** (the coin from chapter 5; deep in the money, the interest term can make an exception), and for options with the same expiry, gamma and vega have the same sign. Option-selling strategies collect theta every day at the cost of negative gamma (fearing big moves) and negative vega (fearing rising volatility). Option-buying strategies are the reverse. They differ only in how much, and in which direction they lean.

{.gl}
- **Cash-secured put (short the 490 put).** Net delta is about {=ch8.cspD} shares, as if you held that much stock; net theta is ${=ch8.cspT} a day; net vega is {=ch8.cspV} dollars: if implied volatility rises one point, the position loses that much at market value. {#s1}
- **Covered call (100 shares, short the 510 call).** Net delta is about {=ch8.ccD} shares, less than 100; net theta is ${=ch8.ccT} a day and net vega {=ch8.ccV} dollars. It is the same kind of risk as the cash-secured put ([[what-the-wheel-earns#ch2|Renting Out a Stock, chapter 2]]). {#s2}
- **The Wheel** switches between these two states. At the moment of assignment the risk hardly changes: a deep in-the-money put has a delta near −1, so being short it is like holding about 100 shares, and after assignment you really do hold 100 shares. What changes is gamma, theta and vega: once you hold the stock and before you sell a new call, you have only delta. {#s3}
- **Bull put spread (short the 490 put, long the 480 put).** Net delta is about {=ch8.bpD} shares and theta ${=ch8.bpT} a day. The long leg caps the loss on the way down and shrinks every letter. {#s4}
- **Straddle (one call and one put at the same strike).** Bought, its net delta is close to zero (about {=ch8.stD} shares), its net gamma and vega are large (vega ${=ch8.stV}), and it pays ${=ch8.stT} of theta a day: it does not bet on direction but on "a lot of movement". Selling it is the reverse. {#s5}
- **Iron condor (short the 480 put and 520 call, long the farther 470 put and 530 call).** Net delta is close to zero (about {=ch8.icD} shares), it collects ${=ch8.icT} of theta a day, and its net vega is {=ch8.icV} dollars: it bets on "little movement" and caps the largest loss on both sides. {#s6}

::: lab ch8-model
model.title: The Greeks of a position
model.how: Choose a position (all opened with the underlying at $500, 30 days out, σ = 20%), then drag the current underlying price and the days left. The grey line is the P&L at expiry, the gold line the P&L repriced by the model at the chosen time. The readouts are the whole position's Greeks (100 shares per contract) and its current P&L.
ctl.str: Position
str.stock: 100 shares
str.longcall: Long call
str.csp: Short put
str.cc: Covered call
str.bullput: Put spread
str.straddle: Long straddle
str.shortstrad: Short straddle
str.condor: Iron condor
ctl.s: Underlying now
ctl.d: Days left
cv.x: Underlying price ($) →
cv.y: ↑ P&L ($)
cv.aria: Line chart: the chosen position's P&L at expiry and at the chosen time against the underlying price
leg.now: P&L at the chosen time
leg.exp: P&L at expiry
read.delta: Net delta (in shares)
read.gamma: Net gamma (per $1)
read.theta: Net theta (per day)
read.vega: Net vega (per point)
read.pnl: Current P&L
say.short: This position is now net short gamma ({g}): for each $1 the underlying moves, its net delta shifts {ga} shares against it; net theta is {th} a day (positive means collected, negative means paid).
say.long: This position is now net long gamma ({g}): for each $1 the underlying moves, its net delta shifts {ga} shares in its favour; net theta is {th} a day (positive means collected, negative means paid).
say.flat: This position holds only stock (or its options have expired): it has delta and no gamma or theta.
:::

Try it. Pick the short straddle, drag the days down to 3 and the underlying to 505: gamma is several times larger than at opening, and a $5 move has already swung delta by dozens of shares to the wrong side, which is the sting near expiry from chapter 4. Now drag to 520: delta is close to −100 shares and gamma falls back, because the short call is deep in the money and behaves almost like a short stock position. Pick the iron condor with the underlying at 500: the theta it collects each day first grows with time, then drops to almost nothing in the last day or two (all four legs are far away and have little left to lose, the out-of-the-money case from chapter 5); as soon as the underlying approaches 480 or 520, delta and gamma grow quickly.

There is one more detail that matters for the Wheel. Put both strikes at $500: by parity, a covered call (100 shares, short a call) and a cash-secured put (short a put, with the cash set aside) have the same payoff at expiry and exactly the same delta, gamma and vega. But a broker counts only the options' theta, and the covered call shows about ${=ch8.int} a day more theta than the cash-secured put. That is one day's interest on $50,000 of cash at 3%: the put seller earns it as interest on the cash, the covered-call seller earns it inside the option.

**Net delta is the most common one-line summary of risk**: a position that looks complicated "is like holding this many shares". Many brokers also offer beta-weighted delta, which converts positions in different underlyings into "this many shares of the index". But it summarises small moves only; gamma tells you how fast it will change, and vega what happens when volatility moves.

Adding Greeks works only for the same underlying and the same model inputs. Deltas of different underlyings must be converted before they are added, and adding vegas across expiries mixes short-dated and long-dated volatility, which do not always move together (the earnings example in chapter 6 is one case). {.take}

## Model and reality: what holds up {#ch9}

::: strings
toc: Model and reality
:::

The Greeks are a model's slopes at the current point. Real markets break the model's assumptions to some degree: volatility is not constant, prices gap, American options can be exercised early, and trading costs money. Which conclusions survive these, which need a discount, and which fail should be kept apart. {.law}

Start with the most common and most costly: the **gap**. Sell a call that is at the money with 7 days to expiry and hedge it with shares by delta, collecting about ${=ch5.th7} of theta a day. On a calm day, with the underlying moving within one standard deviation (about 1%), the position makes money, at most a day's theta. If instead it gaps down 8% overnight, the hedge shares have already lost by the next morning's open and the option side gives back only part of it: this one contract loses ${=ch9.loss8}, more than the whole ${=ch9.prem7} of premium collected. The estimate from ½·Gamma·(ΔS)² is ${=ch9.gest}: for a move this large, the second-order approximation gives only a rough idea.

::: diagram dg-gap keys=dg.gap
cap: Figure 8. One day's P&L of a short 7-day at-the-money call hedged by delta, against the overnight move (underlying $500, σ = 20%, drawn from this page's model, one contract). The green area is a calm day within one daily standard deviation, where theta is collected; the red dot is an 8% gap down.
aria: Curve: a downward-bending P&L curve, slightly positive for small moves and turning into large losses on either side as the move grows
quiet: Calm day: theta in
jump: Gap −8%
x: Overnight move →
y: ↑ One day's P&L ($)
:::

Below, the essay's conclusions are sorted into three groups by whether they hold up in reality.

### Holds up {#h.ok .sub3}

- <span class="tag h">Holds up</span> **Put–call parity and what follows from it** (call and put deltas differ by 1, their gamma and vega are equal, a covered call and a cash-secured put carry the same risk). These use only the absence of riskless arbitrage, not the Black–Scholes model; for American options and with dividends they become inequalities or need correction terms. {#l1}
- <span class="tag h">Holds up</span> **Greeks as local slopes**: they are mathematical definitions that exist whenever the price is a smooth function; any other model gives them too, only with different numbers. {#l2}
- <span class="tag h">Holds up</span> **Selling options means positive theta and negative gamma**: this trade-off holds in every common model (with exceptions deep in the money, where the interest term dominates; see chapter 8), and in practice sellers earn in calm periods and pay in big moves, as a large body of empirical work has repeatedly found. {#l3}

### Holds with conditions {#h.cond .sub3}

- <span class="tag m">Conditional</span> **Delta as the hedge ratio**: it is optimal only if volatility does not move with the price. On stock indices implied volatility tends to rise when prices fall, so a delta that accounts for this link differs from the model delta, by an amount that depends on how steep the skew is. {#l4}
- <span class="tag m">Conditional</span> **Delta as the chance of ending in the money**: roughly true only for short-dated options with modest volatility, and even then it is a risk-neutral probability; a call's delta runs high and the size of a put's delta runs low (chapter 2). {#l5}
- <span class="tag m">Conditional</span> **Theta ≈ −½σ²S²Γ**: the equation is exact inside the model; in practice σ has to be replaced by actual volatility, which clusters and jumps, and hedging can only be done every so often (the simulation in [[a-fair-price-for-a-bet#ch7|How Can a Bet on the Future Have a Fair Price?, chapter 7]] shows that the less often you hedge, the more scattered the outcome). {#l6}
- <span class="tag m">Conditional</span> **The size of an IV crush**: it depends on how large a jump was priced in before the event and on how much uncertainty the market thinks remains afterwards, and varies a great deal across companies and quarters. {#l7}

### Does not hold {#h.no .sub3}

- <span class="tag l">Does not hold</span> **One volatility for every strike**: stock index options have shown a clear skew ever since the 1987 crash, so out-of-the-money puts priced with a single σ come out too cheap ([[a-fair-price-for-a-bet#ch8|How Can a Bet on the Future Have a Fair Price?, chapter 8]]). {#l8}
- <span class="tag l">Does not hold</span> **Continuous prices with no gaps**: earnings, economic data and overnight news all cause gaps, and a loss like the one in Figure 8 never appears inside the model. {#l9}
- <span class="tag l">Does not hold</span> **European exercise and no dividends**: options on US stocks and ETFs are American and can be exercised early; deep in-the-money puts when rates are high, and calls before an ex-dividend date, may both be exercised early. {#l10}
- <span class="tag l">Does not hold</span> **Free trading at any moment**: real options have bid–ask spreads, and on thinly traded strikes and expiries the spread can be a large fraction of the option's price; Greeks computed at the mid price are still some distance from the prices you can actually trade at. {#l11}

The gap example in this chapter uses a single size; real gaps follow no fixed distribution, and the model cannot say how often they happen. "Holds up" means widely accepted in the literature and practice the author knows of, not that there are never exceptions. {.take}

## Where the frontier is (December 2026) {#ch10}

::: strings
toc: The frontier
:::

The definitions of the Greeks were settled long ago. Research and debate now centre on three questions: whether option sellers earn a volatility risk premium over the long run, whether market makers' hedging feeds back into stock prices, and volatility models that fit reality better than Black–Scholes. What follows is split into established, demonstrated and claimed; this chapter was written from the author's knowledge, with dates and numbers given only as precisely as the author is confident of. {.law}

### Established: published and widely cited {#h.est .sub3}

- <span class="tag h">Established</span> **The volatility risk premium.** The implied volatility of stock index options is on average higher than the volatility realised afterwards. Bakshi and Kapadia (Review of Financial Studies, 2003) found that delta-hedged long option positions lose money on average; Carr and Wu (Review of Financial Studies, 2009) measured the premium using variance swaps. This is why, over long averages, the coin of chapter 5 tilts slightly toward the seller, at the price of occasional large losses. {#e1}
- <span class="tag h">Established</span> **The skew has persisted since 1987.** Rubinstein (Journal of Finance, 1994) documented that the implied volatility of US stock index options became "higher on the left than on the right" after the October 1987 crash. {#e2}
- <span class="tag h">Established</span> **The boom in short-dated options.** In 2022 Cboe filled in S&P 500 index option expiries so that there is one every trading day; since then options expiring the same day (0DTE) have taken a much larger share of SPX option volume, and exchange figures show more than 40% by around 2024. Their gamma is enormous and their theta very fast, the extreme case of the near-expiry behaviour in chapters 4 and 5. {#e3}
- <span class="tag h">Established</span> **Volatility can double in a day.** On February 5, 2018, the VIX index more than doubled in a single day, and an exchange-traded note that was short VIX futures (XIV) lost almost all its value and was later wound down. On August 5, 2024, the VIX rose above 60 intraday and closed back below 40 the same day. For sellers of vega, losses can arrive within a day or two. {#e4}

### Demonstrated: what this page's models show {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **IV crush in the event model.** With an earnings-day jump of 6% standard deviation, a 7-day at-the-money straddle loses about {=ch6.crushp} the next day if the stock does not move (chapter 6). {#d1}
- <span class="tag m">Demonstrated</span> **What a gap does to a seller.** One 8% gap makes a hedged 7-day seller lose more than the whole premium in a single day (chapter 9). {#d2}
- <span class="tag m">Demonstrated</span> **The theta gap between a covered call and a cash-secured put equals the interest on the cash** (chapter 8). {#d3}

### Claimed: argued by researchers or the industry, evidence still disputed {#h.claim .sub3}

- <span class="tag l">Claimed</span> **Market makers' gamma exposure moves the stock market.** The argument: when market makers as a group are long gamma, their hedging sells high and buys low and damps volatility; when they are short gamma, their hedging chases the price and amplifies it. Academic work (for example the paper by Ni, Pearson, Poteshman and White in the Review of Financial Studies) has reported evidence in this direction for individual stocks, and many industry firms publish "gamma exposure" indicators on this basis. But market makers' actual positions are not public, these indicators rest on guesses about who bought and who sold, and views differ on whether 0DTE options have amplified index volatility. {#c1}
- <span class="tag l">Claimed</span> **Volatility is "rough".** Gatheral, Jaisson and Rosenbaum (Quantitative Finance, 2018) argued that the path of realised volatility is far rougher than classical stochastic volatility models assume, and that models built this way fit the skew of short-dated options better. It has been very influential in research; how far it is used in everyday pricing is still changing. {#c2}
- <span class="tag l">Claimed</span> **Learning to hedge with machine learning.** The "deep hedging" of Buehler and co-authors (Quantitative Finance, 2019) puts trading costs and discrete hedging directly into an optimisation instead of computing Greeks first and hedging second. It is being tried in research and at some institutions; its advantage over the classical approach depends on the costs and data assumed. {#c3}

This chapter was written in December 2026 without reopening each source, with numbers given only as precisely as the author is confident of; the sources are listed at the foot of the page and in BRIEF.md. "Demonstrated" means only a result from this page's models, not a forecast and not a recommendation of any strategy or product. {.take}

## Five questions to ask when you read your own positions {#ch11}

::: strings
toc: Five questions
:::

When you open the row of Greeks in your broker's app, ask what risk they describe rather than whether they look good. The five questions below are one way to read them, not trading advice. {.law}

{.qs}
- **How many shares am I effectively holding?** Read net delta as a number of shares (chapters 3 and 8). Short puts, the 100 shares under a covered call and the short call on top of them often add up to more or less than you think. {#q1}
- **How fast will that number change?** Look at net gamma, especially near the money within a week of expiry (chapter 4). Large gamma means today's delta will be wrong tomorrow. {#q2}
- **What am I being paid for with the theta I collect (or pay)?** If theta is positive, gamma is negative (chapter 5). Turn theta into "how much the underlying has to move each day before I start losing" and compare that with how much this underlying usually moves (mind the calendar-day and trading-day conversion from chapter 5). {#q3}
- **Is implied volatility high or low right now, and is there an event ahead?** Before earnings or major data releases implied volatility is lifted and afterwards it falls (chapter 6). Buyers need the actual move to beat the priced-in move; sellers the reverse. {#q4}
- **What happens if it gaps 10% tomorrow?** The Greeks describe small moves only. Drag the underlying far away in the chapter 8 model and look at the whole position's P&L curve; gaps, early exercise and bid–ask spreads sit outside the model and the Greeks do not cover them; how much is lost then is set by the size of the position and by its structure, such as the long protective leg of a spread (chapter 9). {#q5}

Back to the opening question: an option's price is sensitive to the underlying price (delta and gamma), to time (theta), to volatility (vega), and to interest rates and dividends (rho). Gamma and theta are two sides of the same trade, and vega decides what happens to you around events. The time value collected by selling options is real: it is payment for carrying the risk of big moves and of rising volatility. Whether that payment is enough depends on the volatility that actually follows, and that is something the model cannot tell you. {#sum .sum}

::: footer
**Sources.** F. Black and M. Scholes, The Pricing of Options and Corporate Liabilities, Journal of Political Economy 81(3), 1973; R. C. Merton, Theory of Rational Option Pricing, Bell Journal of Economics 4(1), 1973; J. C. Hull, Options, Futures, and Other Derivatives (several editions; examples from the chapters on the Greek letters and on Black–Scholes); S. Natenberg, Option Volatility and Pricing (2nd edition, 2015); M. Rubinstein, Implied Binomial Trees, Journal of Finance 49(3), 1994; G. Bakshi and N. Kapadia, Delta-Hedged Gains and the Negative Market Volatility Risk Premium, Review of Financial Studies 16(2), 2003; P. Carr and L. Wu, Variance Risk Premiums, Review of Financial Studies 22(3), 2009; S. X. Ni, N. D. Pearson, A. M. Poteshman and J. White, Does Option Trading Have a Pervasive Impact on Underlying Stock Prices?, Review of Financial Studies, 2021; J. Gatheral, T. Jaisson and M. Rosenbaum, Volatility is Rough, Quantitative Finance 18(6), 2018; H. Buehler, L. Gonon, J. Teichmann and B. Wood, Deep Hedging, Quantitative Finance 19(8), 2019. The market facts in chapter 10 (daily SPX expiries, the 0DTE share, the VIX in February 2018 and August 2024) were written from the author's knowledge and not rechecked while writing; see BRIEF.md.

**Models.** Chapters 1–5 and 7–9 use European Black–Scholes–Merton prices and Greeks with a continuous dividend yield (theta per calendar day, vega and rho per percentage point); chapter 4 compares the Taylor expansion with full repricing; chapter 5 uses the relation between theta and gamma given by the Black–Scholes equation; chapter 6 is an event model that adds one earnings-day jump to total variance; chapter 8 sums position Greeks at 100 shares per contract; chapter 9 reprices a delta-hedged seller after one gap. The underlyings, prices and parameters in the examples are hypothetical. This essay was written by an AI (Claude) for education only and is not investment advice; trading options can lose all of the money put in, or more.
:::
