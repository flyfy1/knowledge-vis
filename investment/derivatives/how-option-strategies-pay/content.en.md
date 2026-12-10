---
lang: en
title: What Each Option Strategy Bets On · An Interactive Essay
desc: Spreads, straddles, iron condors, calendars, collars—dozens of names in a broker's app can read like a foreign language. This essay starts from four building blocks and piecewise-linear payoffs, using Black–Scholes to unpack what each strategy actually bets on: which names are the same payoff written differently (synthetic equivalence), how vertical spreads and collars trade upside for cost, how straddles and iron condors swap direction for movement or stillness, why calendars bet on time and term structure, why high win rates do not imply positive expected value, how margin changes return on capital, and the ex-dividend early-exercise trap. Six interactive models, eight diagrams. Mechanisms only, not investment advice.
---

::: strings
nav.back: ← Knowledge Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.usd: ${v}
u.day: {v} d
:::

# What Each Option Strategy Bets On {#hero}

::: strings
kicker: Investment · Derivatives · An Interactive Essay
:::

Spreads, straddles, iron condors, calendars—behind dozens of names lie only a few things you can actually bet on.<br>Is a multi-leg trade betting on direction, movement, time, or selling insurance? {.sub}

Open any brokerage option chain and the strategy menu greets you with twenty or thirty names: bull call spread, bear put spread, straddle, strangle, iron condor, butterfly, calendar, diagonal, collar, ratio spread. Beginners often memorize them like a restaurant menu, as if each name corresponds to a secret market recipe. The opposite is true: at expiration, every single-expiry option combination is just a piecewise-linear line made of a few straight segments. The only question worth asking is: **what exact event is this combination betting on, and which tail of risk did it keep?** Chapters 1–2 lay out the four building blocks and synthetic equivalence so you can see which names are identical bets. Chapters 3–5 unpack the three great families: vertical spreads and collars, straddles and iron condors/butterflies, and calendar/diagonal spreads. Chapters 6–9 examine four ledgers traders often skip before clicking submit: probability of profit versus expected value, margin and capital efficiency, the three pre-expiry faces of one position, and the ex-dividend early-exercise trap. Chapter 10 surveys the frontier as of December 2026, and Chapter 11 gives five questions to translate any strategy into plain English before you trade. {.lead}

**Every option figure in this essay is computed live by this page's Black–Scholes–Merton code on a single running example: a $500 underlying, 30 days to expiry (60 days for back-month legs in calendars and diagonals), 20% annualized volatility, 3% risk-free rate, and zero dividends (dividends are added explicitly in Chapters 2 and 9).** Each contract covers 100 shares. Prerequisites: option payoffs and put–call parity in [[a-fair-price-for-a-bet#ch2|A Fair Price for a Bet, Chapter 2]], Black–Scholes pricing and delta hedging in [[a-fair-price-for-a-bet#ch6|Chapters 6–7]], and real-world ledgers for short puts, covered calls, and the Wheel in [[what-the-wheel-earns#ch1|What the Wheel Earns]]. Written with AI; every model is a toy stripped to the mechanism at hand. **Mechanisms only, for education, not investment advice; option trading can lose your entire premium or far more.** {.note}

## Four Building Blocks and a Payoff Diagram {#ch1}

::: strings
toc: Four Building Blocks
:::

Every single-expiry option strategy is assembled from four elementary pieces: stock, a zero-coupon bond, a call, and a put. At expiration, the payoff is always a piecewise-linear line whose kinks occur only at the strikes. {.law}

Memorizing option strategies as thirty separate formulas is a recipe for confusion; treating them as four Lego bricks makes the whole structure transparent. Brick one is the **underlying stock** (long or short 100 shares), a straight line with slope +1 or −1. Brick two is a **zero-coupon bond** (or risk-free cash earning interest to pay $K$ at expiry), a flat line with slope 0. Brick three is a **call option**, worth 0 below strike $K$ and sloping at +1 above $K$. Brick four is a **put option**, worth 0 above strike $K$ and sloping at −1 below $K$. Buying takes a plus sign; selling takes a minus sign.

::: diagram dg-blocks keys=dg.blocks
cap: Figure 1. The four elementary option payoff shapes: long call, long put, short call, and short put. Each line bends once at strike K and stays straight on either side.
aria: Four-panel payoff chart showing long call, long put, short call, and short put kinking at strike K
lc: Long Call (+C)
lp: Long Put (+P)
sc: Short Call (−C)
sp: Short Put (−P)
:::

Because straight lines added to straight lines remain straight lines, combining any number of options with the same expiration produces a piecewise-linear payoff. Whenever two legs share or meet at a strike, their slopes add directly: buy a 500 call (slope jumps from 0 to +1 at 500) and sell a 520 call (slope drops by 1 at 520), and above 520 the net slope returns to 0—a capped bull call spread. Kinks can only appear at the strikes written in the contract; nothing bends in between.

In accounting, keep **payoff** separate from **P&L**. Payoff is what the contracts are worth at the final bell; P&L subtracts what you paid to open the trade (or adds the credit you collected). On our default $500 stock (30 days, 20% vol, 3% rate), an at-the-money 500 call costs {=ch1.cPx} per share, or {=ch1.cCost} per 100-share contract, so the stock must finish above {=ch1.cBe} to break even. The 500 put costs {=ch1.pPx} per share ({=ch1.pCost} per contract), with a break-even at {=ch1.pBe}. Conversely, selling an out-of-the-money 490 put brings in {=ch1.spCred} upfront and lowers the break-even to {=ch1.spBe}, while leaving a theoretical maximum loss of {=ch1.spMaxL} if the stock falls to zero.

::: lab ch1-model
model.title: Building-Block Assembler: Today's Curve vs. Expiration
model.how: Pick a strategy and drag "Days elapsed" and "Implied volatility". The dashed grey line is the piecewise-linear expiration P&L; the solid gold curve is today's Black–Scholes P&L; the red line marks the current $500 spot price.
ctl.strat: Strategy
st.longcall: Long Call 500
st.longput: Long Put 500
st.shortput: Short Put 490
st.bullcall: Bull Call 500/520
st.straddle: Straddle 500
st.condor: Iron Condor 470..530
st.fly: Butterfly 480/500/520
st.ratio: Ratio 1×500/−2×520
ctl.el: Days elapsed
ctl.sig: Implied vol
cv.x: Underlying price ($) →
cv.y: ↑ P&L ($ / contract)
cv.aria: Chart comparing today's smooth Black–Scholes P&L curve against the kinked expiration P&L line
leg.now: Current P&L curve
leg.exp: Expiration P&L
leg.spot: Spot 500
read.cost: Opening cost (− = credit)
read.maxp: Max profit at expiry
read.maxl: Max loss at expiry
read.be: Breakeven(s)
debit: debit of
credit: credit of
say.dir: Directional position: opened for a {dir} {cost}, breaking even at {be}. Before expiry, time value rounds off the sharp kinks.
say.range: Volatility / range position: opened for a {dir} {cost}, with breakevens at {be}. Whether the middle bulges up or dips down tells you if you want stillness or movement.
say.ratio: Asymmetric ratio position: opened for a {dir} {cost}, breakevens at {be}. The extra short call creates an unbounded downward slope on the right.
:::

Slide "Days elapsed" from 0 toward 30 and notice one crucial fact: until the final day, the gold curve has no sharp corners. Time value smooths every kink into a curve. Buyers' hopes are still alive before expiration, and sellers' credits are not yet fully earned. Understanding what a strategy bets on therefore requires reading both lines together: the expiration line shows **how money is settled at the finish**, while the current curve shows **how price and volatility push you around along the way**.

Add the slopes of the four bricks and you can sketch any single-expiry payoff in your head: left tail slope, right tail slope, and where the caps or floors sit. Once you see the finish line, the next step is checking whether two different names actually draw the exact same line. {.take}

## Synthetic Equivalence: One Payoff, Different Recipes {#ch2}

::: strings
toc: Synthetic Equivalence
:::

By put–call parity (C − P = S − K·e⁻ʳᵀ), only three of the four building blocks are independent. Any two combinations whose expiration payoffs match at every price are fundamentally the same bet. {.law}

One of the biggest sources of confusion in options is that the exact same risk profile often wears two or three different names. Many traders know the "covered call" (own 100 shares, sell 1 call) and the "cash-secured put" (hold cash to buy 100 shares, sell 1 put at the same strike). As [[what-the-wheel-earns#ch2|What the Wheel Earns, Chapter 2]] showed, their payoffs are identical—and in the building-block view, the reason is simply rearranging one term in put–call parity.

Put–call parity states $C - P = S - K e^{-rT}$. At the same strike $K$ and expiration, **buying a call and selling a put** produces the exact same P&L at every terminal price—whether $400 or $600—as owning 100 shares of stock. The only difference is cash outlay at entry: buying 100 shares ties up $50,000, whereas +500C −500P costs just {=ch2.synCost}, equal to $50,000 minus the present value of a $50,000 zero-coupon bond over 30 days. If the stock finishes at $550, outright stock earns {=ch2.stk550} while the synthetic long earns {=ch2.syn550}; the {=ch2.synCost} difference is simply 30 days of risk-free interest.

::: diagram dg-parity keys=dg.parity
cap: Figure 2. Synthetic long stock: adding a long 500 call (cyan dashed) and a short 500 put (violet dashed) cancels the kinks and yields a straight line of slope +1 (solid gold).
aria: Payoff chart showing long call plus short put summing to a straight synthetic stock line
lc: +C(500)
sp: −P(500)
syn: Synthetic Long (+C − P)
x: Price at expiry ($) →
y: ↑ Payoff ($ / share)
:::

That single identity lets you rewrite half the strategy menu:
{.gl}
- **Synthetic call** = long stock + long put − borrowed cash (meaning a "protective put" is literally a long call plus a zero-coupon bond). You may think you are "insuring your shares," yet your terminal payoff is indistinguishable from holding a call and parking the rest in T-bills. {#c2a}
- **Covered call (+S − C)** = short put at the same strike + zero-coupon bond. Both bet that the stock does not crash, and both cap upside at $K$. {#c2b}
- **Bull call spread (+C₅₀₀ − C₅₂₀)** and **bull put spread (−P₅₂₀ + P₅₀₀)** at the same strikes and expiry: replacing each call with "put + forward stock" cancels the stock leg, leaving the exact same expiration payoff. One is paid for upfront (debit spread); the other collects cash upfront (credit spread). {#c2c}

::: lab ch2-model
model.title: Synthetic Equivalence Lab: Build the Same Payoff Two Ways
model.how: Choose a target strategy, then toggle the four 500-strike building blocks (Stock, Call, Put, Bond) to see whether your gold recipe line matches the dashed cyan target. Drag the dividend yield slider to see how dividends separate spot stock from option synthetics.
ctl.tgt: Target
tg.stock: Long Stock
tg.call: Long Call 500
tg.put: Long Put 500
tg.shortput: Short Put 500
tg.cc: Covered Call 500
tg.protput: Protective Put 500
ctl.stk: Stock
ctl.call: Call 500
ctl.put: Put 500
ctl.bond: Bond 500
ctl.q: Dividend yield q
cv.x: Price at expiry ($) →
cv.y: ↑ Expiration payoff ($)
cv.aria: Comparison chart between the dashed cyan target payoff and solid gold recipe payoff
leg.tgt: Target payoff
leg.rec: Your recipe payoff
read.tgtc: Target entry cost
read.recc: Recipe entry cost
read.diff: Cost diff (recipe − target)
read.gap: Max payoff gap
say.match: Exact match (max payoff gap {gap}): for European options without dividends, these two names are identical bets.
say.gap: Not matched yet: max payoff gap across $0–$1,500 is {gap}. Adjust the four blocks until the lines overlap.
say.div: Payoffs match, but with dividend yield {q}, outright stock collects dividends that the synthetic misses—creating a {diff} pricing gap.
:::

Why do real traders still care whether they trade a covered call vs. a cash-secured put, or a bull call spread vs. a bull put spread? Three real-world frictions separate them: first, **dividends** (holding shares collects dividends that pure option synthetics miss; at a 2% annual yield over 30 days on a $500 stock, that gap is {=ch2.qDiff}); second, **liquidity and bid-ask spreads** (out-of-the-money options usually trade tighter than deep in-the-money ones, so traders prefer the OTM pair); and third, **American early exercise**, which we examine in Chapter 9.

Once you see synthetic equivalence, half the jargon vanishes. You stop asking "what is this strategy called?" and start asking "in its simplest form, which slice of prices am I long or short?" {.take}

## Vertical Spreads and Collars: Trading Upside for Cost {#ch3}

::: strings
toc: Vertical Spreads & Collars
:::

Single-leg long options are often expensive, and single-leg short options leave the tail open. Vertical spreads and collars make one clean trade: sell off the far tail you do not expect to reach in order to cut today's bill or cap tomorrow's loss. {.law}

Suppose you are bullish on our $500 stock over the next 30 days. Buying an at-the-money 500 call outright costs {=ch1.cCost}, pushing the break-even to {=ch1.cBe}. If the stock rises to $510—meaning you called the direction right—you still lose money at expiration. Outright calls feel expensive for one reason: **you are forced to pay for the lottery ticket above $550 or $600**, even if you think a 10% move in a month is unlikely.

A **vertical spread** sells that far tail back to the market. Buying the 500 call and simultaneously selling a same-month 520 call creates a **bull call spread (500/520)**. Selling the 520 call brings back {=ch3.bcSave}, cutting the entry cost from {=ch1.cCost} down to {=ch3.bcCost}—a {=ch3.bcPct} discount. In exchange, any gain above $520 belongs to your counterparty, capping maximum profit at {=ch3.bcMaxP} ($20 width × 100 shares minus the {=ch3.bcCost} debit). Along with the discount, you get two quiet benefits: your break-even drops from {=ch1.cBe} to {=ch3.bcBe}, and the long and short legs offset much of each other's vega and theta, leaving a cleaner bet on a moderate rally.

::: diagram dg-vertical keys=dg.vertical
cap: Figure 3. Bull call spread (500/520): the dashed cyan line is an outright 500 call; the solid gold line adds a short 520 call. Lower cost and an earlier break-even in exchange for a cap at $520.
aria: Payoff comparison between an outright 500 call and a 500/520 bull call spread
lc: Outright 500C
bc: Bull Call Spread (500/520)
capped: Capped above 520
x: Price at expiry ($) →
y: ↑ P&L at expiry ($)
:::

Sellers face the mirror image. Selling a naked 490 put collects {=ch1.spCred}, but a market crash leaves the downside open. Buying a cheaper 480 put as a fuse turns it into a **bull put spread (490/480)**. Net credit drops to {=ch3.bpCred} because you paid for protection, yet maximum loss is locked at {=ch3.bpMaxL} with a break-even at {=ch3.bpBe}. Just like the bull call spread, it bets on a mild rise or sideways drift—one expressed as a debit, the other as a credit.

Apply the same swap to an existing 100-share stock position and you get a **collar**. Buying a 480 put to insure 100 shares (a **protective put**) costs {=ch3.ppCost}. If that insurance feels steep, sell a 520 call against the shares: in our example, the call credit more than covers the put, turning the combined option overlay into a net cost of {=ch3.colNet} (a $96 net credit!). Your 100 shares are now boxed between a maximum loss of {=ch3.colMaxL} on the downside and a maximum gain of {=ch3.colMaxP} on the upside.

Every vertical spread and collar makes the same bargain: **give up the far tail you think is overpriced to reduce your upfront cost or lock down your worst-case loss.** If the stock goes parabolic, you will miss the cap; if it moves modestly, the saved premium is real edge. {.take}

## Straddles, Iron Condors, and Butterflies: Movement vs. Stillness {#ch4}

::: strings
toc: Straddles, Condors & Butterflies
:::

Long straddles and strangles strip out direction to bet that the stock moves far enough before expiry; iron condors and butterflies sit on the other side, betting on stillness while buying outer wings to cap tail losses. {.law}

So far, every strategy picked up or down. What if you expect a major catalyst—earnings, a drug trial, an election—and have no idea which way the stock will gap? You buy both sides: a **long straddle** buys the 500 call and 500 put together for {=ch4.stCost}. If the stock sits near $500 at expiration, both options decay together; you only make money outside {=ch4.stLo} on the downside or {=ch4.stHi} on the upside, requiring at least a ±{=ch4.stPct} move just to break even.

If an at-the-money straddle costs too much, move both legs out of the money: a **long strangle** (480 put + 520 call) cuts the ticket to {=ch4.sgCost}. There is no free discount, though: the breakevens widen to {=ch4.sgLo} and {=ch4.sgHi}, demanding a move beyond 5.6% before expiry.

::: diagram dg-range keys=dg.range
cap: Figure 4. Betting on movement vs. stillness: a long straddle (gold V) profits from large swings and loses the debit in the middle; an iron condor (cyan plateau) collects rent in the middle and caps losses at both wings.
aria: Payoff chart comparing a V-shaped long straddle with a plateau-shaped iron condor
st: Long Straddle 500
ic: Iron Condor 470/480/520/530
wing: Outer wings cap max loss
x: Price at expiry ($) →
y: ↑ P&L at expiry ($)
:::

Across the table sit **short strangles**, **iron condors**, and **butterflies**. Selling the 480 put and 520 call outright (a short strangle) collects {=ch4.sgCost}, keeping the full credit if the stock stays between the strikes—but exposing you to unlimited loss on a crash or melt-up. Adding protective wings at 470P and 530C builds a classic **iron condor (470/480/520/530)**: it collects {=ch4.icCred} net credit on 10-point ($1,000) wings, capping maximum loss at {=ch4.icMaxL} and profiting anywhere between {=ch4.icLo} and {=ch4.icHi}.

Pull the two short strikes together to the exact same price (500P and 500C) and you get an **iron butterfly**; build it with calls alone (+480C −2×500C +520C) and you have a **long butterfly**. A butterfly costs very little ({=ch4.flyCost} in our example) for a tall theoretical peak ({=ch4.flyMaxP} right at $500), offering high payout odds on a tiny target zone.

Finally, watch out for **ratio spreads**, such as buying 1 × 500C and selling 2 × 520C. It opens for just {=ch4.ratCost} (sometimes even a credit) and peaks at {=ch4.ratMaxP} at $520—looking like a cheaper, richer bull call spread. The catch is that the second short 520 call is **naked**: once the stock rallies past the upper break-even at {=ch4.ratBeHi}, the line turns downward into unlimited loss.

::: lab ch4-model
model.title: Volatility & Range Lab: Straddles, Iron Condors, Butterflies, and Ratios
model.how: Switch between non-directional and ratio strategies, then drag "Days elapsed" and "Implied vol" to see how time decay and volatility shifts reshape the middle and wings before expiry.
ctl.strat: Strategy
st.straddle: Straddle 500
st.strangle: Strangle 480/520
st.shortstrangle: Short Strangle
st.condor: Iron Condor
st.fly: Butterfly 480/500/520
st.ironfly: Iron Butterfly
st.ratio: Ratio 1×500/−2×520
ctl.el: Days elapsed
ctl.sig: Implied vol
cv.x: Underlying price ($) →
cv.y: ↑ P&L ($ / contract)
cv.aria: Chart comparing pre-expiry and expiration P&L for volatility and range strategies
leg.now: Current P&L curve
leg.exp: Expiration P&L
leg.spot: Spot 500
read.cost: Opening cost
read.maxp: Max profit
read.maxl: Max loss
read.at500: P&L at $500 now
say.long: Long volatility: if the stock stays pinned at $500 after {el}, this position is already down {at500}. You need a big move or higher IV to recover.
say.short: Short volatility (betting on stillness): as long as the stock lingers near $500, time works for you—up {at500} at {el} (capped at {maxp}).
say.ratio: The ratio spread offers a tempting {maxp} peak at $520, but the extra short call reopens unlimited upside risk.
:::

Put these shapes side by side and the core bets are unmistakable: **straddles and strangles buy "realized movement > implied movement," iron condors and butterflies sell "realized movement < implied movement," and every capped wing trades a slice of the middle rent for a tail-risk escape hatch.** {.take}

## Calendar and Diagonal Spreads: Betting on Time and Term Structure {#ch5}

::: strings
toc: Calendar & Diagonal Spreads
:::

Pairing the same strike across two different expirations (a calendar spread) bets that the near option decays faster while the stock lingers near the strike—while quietly taking on a second bet that back-month implied volatility does not drop. {.law}

Every strategy so far shared a single expiration date. Split the legs across two dates—sell the 30-day 500 call and buy the 60-day 500 call—and you build a **calendar spread** (or horizontal spread). Because a 60-day option costs more than a 30-day option, opening the trade requires a net debit of {=ch5.calCost}.

Why pay to be short the front month and long the back month? Because at-the-money time value does not decay linearly: theta accelerates as expiration approaches. Over the first 30 days, if the stock stays near $500, the short 30-day call expires worthless while your long 60-day call still has 30 days of life left. Holding implied volatility steady at 20%, the calendar peaks at {=ch5.calPeak} profit at $500 on day 30, pitching a neat tent right over the strike.

::: diagram dg-calendar keys=dg.calendar
cap: Figure 5. Calendar spread (−30d 500C / +60d 500C) at front expiration (solid gold) vs. day 0 (dashed grey). Only a stock price near the strike holds the tent up; big moves in either direction collapse it.
aria: P&L curve of a calendar spread showing a tent-shaped peak at $500 on day 30
d30: Day 30 (front expiry)
d0: Day 0
x: Price at front expiry ($) →
y: ↑ P&L ($)
:::

Yet a calendar spread is far from a risk-free time-decay machine. Look at the sides of the tent: if the stock drops to $460 by day 30, both options lose nearly all value and your P&L is {=ch5.cal460}; if it rallies to $540, both become deep in-the-money with little time value left and your P&L is {=ch5.cal540}. Even subtler is **term structure and implied volatility**: because the 60-day leg has much higher vega than the 30-day leg, a calendar is **net long back-month volatility**. If the back-month IV drops from 20% to 16% by day 30, even a bullseye finish at $500 cuts your profit from {=ch5.calPeak} down to {=ch5.calDrop}—and a steeper vol drop turns the tent into a loss.

Shift the back-month strike lower—buying the 60-day 500 call while selling the 30-day 520 call—and you get a **diagonal spread**, often called a "Poor Man's Covered Call." Instead of tying up $50,000 in shares, you pay {=ch5.diagCost} for the longer-dated call and sell shorter-dated calls against it. If the stock reaches $520 at day 30, the diagonal earns {=ch5.diag520} on a fraction of the capital, though with embedded leverage and back-month vega exposure.

::: lab ch5-model
model.title: Calendar & Diagonal Lab: Time Decay vs. Term Structure
model.how: Pick a calendar or diagonal spread, drag "Days elapsed", and adjust "Back-month IV (60d)" and "Front-month IV (30d)" separately to see how a back-month IV drop flattens or sinks the tent.
ctl.strat: Strategy
st.calendar: Calendar 500C (−30d/+60d)
st.diagonal: Diagonal −520C/+500C
ctl.el: Days elapsed
ctl.biv: Back IV (60d)
ctl.fiv: Front IV (30d)
cv.x: Underlying price ($) →
cv.y: ↑ P&L ($)
cv.aria: Chart of calendar or diagonal P&L across underlying prices under shifting time and term structure
leg.now: Current P&L curve
leg.d0: Day 0 curve
leg.spot: Spot 500
read.cost: Opening debit
read.peak: P&L at $500
read.lo: P&L at $460
read.hi: P&L at $540
say.win: Tent pitched: P&L at $500 is {peak}, while the wings at $460 and $540 sit at {lo} and {hi}.
say.wing: Either time has barely passed or the stock drifted outside the tent—watch the losing wings.
say.crush: Falling back-month IV is eroding the time edge: even pinned at $500, profit shrinks to {peak}.
:::

Calendars and diagonals therefore place two simultaneous bets: **the stock finishes near my target zone at front expiry, and back-month implied volatility holds up in the meantime.** Opening a calendar right before earnings—when front IV is sky-high and back IV can still sag afterwards—is a classic way to get caught by the second bet. {.take}

## High Win Rate Is Not Positive Expected Value {#ch6}

::: strings
toc: Win Rate vs. Expected Value
:::

Short-premium strategies routinely win 65% to 80% of the time while long options win 30% to 40%; yet under Black–Scholes risk-neutral pricing, every strategy has an expected P&L of exactly zero. High win rate is bought with occasional large losses. {.law}

Before you submit an order, most brokerages display a tempting metric: **Probability of Profit (POP)**. Under our 20% implied volatility and risk-neutral pricing distribution, buying the 500 call has a POP of {=ch6.lcPop}, a 500/520 bull call spread sits at {=ch6.bcPop}, selling the 490 put boasts {=ch6.spPop}, and the 470/480/520/530 iron condor offers {=ch6.icPop}. Seeing those numbers, many newcomers jump to an intuitive conclusion: "Selling options wins two-thirds or three-quarters of the time—no wonder pros sell premium."

That intuition skips the second half of [[expected-value|expected value]]: **EV = (Win Rate × Avg Win) + (Loss Rate × Avg Loss)**. In the pricing world ($\mu = r = 3\%$, realized vol $s = 20\%$, zero fees), carrying the entry cost forward at the risk-free rate makes the expected P&L of *every* strategy—whether {=ch6.lcPop} POP or {=ch6.spPop} POP—**strictly $0**. A high win rate is not an edge; it simply slices the log-normal distribution into many small wins and a few large losses.

::: diagram dg-pop-ev keys=dg.pop
cap: Figure 6. Terminal price distribution at 30 days under real-world assumptions (8% drift, 17% realized vol) for the iron condor (470/480/520/530). The green winning zone covers 66.8% of outcomes, while the red tails carry losses large enough to offset many wins.
aria: Lognormal density curve shaded green in the middle 66.8% and red in both outer tails
win: Winning zone
tail: Tail loss
x: Price in 30 days ($) →
y: ↑ Probability density
:::

In reality, an edge exists only if **real-world drift $\mu$ and realized volatility $s$ differ from the market's $r$ and $\sigma$**, minus bid-ask spreads and commissions. Suppose the stock actually drifts at 8% a year with 17% realized volatility (3 points below the 20% implied volatility priced into options—a volatility risk premium) and you pay $1 per contract leg in friction:
- The iron condor wins {=ch6.icRealPop} of the time, averaging {=ch6.icWin} on winners and {=ch6.icLoss} on losers, for a positive expected P&L of {=ch6.icEv}. {#c6a}
- The short 490 put wins {=ch6.spRealPop} of the time with an expected P&L of {=ch6.spEv}. {#c6b}
- The long 500 call wins {=ch6.lcRealPop} of the time with an expected P&L of {=ch6.lcEv}, eroded by the 3-point vol premium and fees. {#c6c}

::: lab ch6-model
model.title: Win Rate vs. Expected Value Calculator
model.how: Select a strategy and adjust real-world drift μ, real-world volatility s, and friction per leg. At μ = 3%, s = 20%, and $0 friction, every strategy's expected P&L is zero regardless of its POP.
ctl.strat: Strategy
st.condor: Iron Condor
st.shortput: Short Put 490
st.bullcall: Bull Call 500/520
st.longcall: Long Call 500
st.straddle: Straddle 500
st.fly: Butterfly 480/500/520
ctl.mu: Real drift μ
ctl.vol: Realized vol s
ctl.fee: Friction ($/leg)
cv.x: Price in 30 days ($) →
cv.y: ↑ Probability density
cv.aria: Lognormal density chart shaded green for winning terminal prices and red for losing prices
leg.win: Winning prices
leg.loss: Losing prices
leg.pay: Spot 500
read.bpop: Broker POP (r, σ)
read.rpop: Real POP (μ, s)
read.win: Avg win
read.loss: Avg loss
read.ev: Expected P&L (EV)
say.pos: Real POP is {pop}, winning {win} on average and losing {loss}, for an EV of {ev}. Edge comes from the gap between implied and realized parameters, not win rate.
say.neg: Real POP is {pop}, winning {win} and losing {loss}, leaving an EV of {ev}. Overpaying for vol or high friction quickly turns EV negative.
say.zero: Expected P&L is near zero ({ev}): the pricing model has already balanced your win rate against your tail risk.
:::

Drag "Friction ($/leg)" from $1 to $3 and watch how fast a four-leg iron condor bleeds: opening and closing four legs means eight fills, and wide bid-ask spreads can erase the entire volatility risk premium. **Win rate governs how your stomach feels week to week; expected value governs where your account goes over years.** {.take}

## Margin and Buying Power Efficiency {#ch7}

::: strings
toc: Margin & Buying Power
:::

Two strategies with the same dollar profit can tie up ten times more or less buying power. Measuring return on margin without checking tail exposure exaggerates yield—and hides how fast margin calls hit in a selloff. {.law}

Suppose you want to bet that our $500 stock stays above $480–$490 over the next month. Look at how much **buying power** different accounts and structures lock up:
- **Cash-secured 490 put**: sets aside the full cash to buy 100 shares at $490 minus the credit collected, tying up {=ch7.spCash}. {#c7a}
- **Reg T naked 490 put**: under the standard percentage rule (20% of underlying minus OTM amount, floored at 10% of strike, plus/minus premium), net own capital tied up drops to {=ch7.spMarg}—less than one-fifth of the cash-secured requirement. {#c7b}
- **Bull put spread (490/480)**: adding the long 480 put caps maximum loss, so buying power is simply that max loss of {=ch7.bpMarg}. {#c7c}
- **Iron condor (470/480/520/530)**: because both wings cannot lose at once at expiration, buying power equals one 10-point wing minus the total credit, or {=ch7.icMarg}. {#c7d}
- **Naked short strangle (480P / 520C)**: requires the larger side's naked margin plus the other side's premium (net of credits), tying up {=ch7.ssMarg}. {#c7e}
- **Covered call (100 shares − 520C)**: ties up {=ch7.ccCash} in a cash account, or {=ch7.ccMarg} on 50% Reg T stock margin. {#c7f}

::: diagram dg-margin keys=dg.margin
cap: Figure 7. Buying power required at entry across four short-premium strategies ($). Adding a cheap protective wing cuts capital tied up from tens of thousands to a few hundred dollars—while concentrating account-level leverage into a narrow band.
aria: Horizontal bar chart comparing buying power for cash-secured put, Reg T naked put, bull put spread, and iron condor
title: Buying power required ($ / position)
spcash: Cash-sec 490P
spmarg: Reg T 490P
bpmarg: Bull Put 490/480
icmarg: Iron Condor
:::

This is why defined-risk spreads and iron condors look so tempting: risking {=ch7.icMarg} to make {=ch4.icCred} looks like a 60%+ monthly return on capital. The trap is **embedded leverage**: a 100% loss on that {=ch7.icMarg} is no longer a tail catastrophe—a routine 6% drop to $470 wipes out 100% of the capital allocated to the trade. By contrast, a $470 print on a cash-secured put represents less than a 3% mark-to-market drawdown on {=ch7.spCash}, and you can take delivery of the shares. Worse still are naked margin positions: {=ch7.spMarg} looks light in calm markets, but during a sharp drop accompanied by an IV spike, broker maintenance requirements can double overnight and force liquidation at the worst print (see [[how-much-risk-is-worth-taking|How Much Risk Is Worth Taking]]).

When comparing returns across strategies, never divide by margin alone; ask **how much of the account's total equity disappears in a two-standard-deviation move, and whether the margin bill expands right when you need cash most.** {.take}

## Before Expiry: Three Faces of One Position {#ch8}

::: strings
toc: Before Expiry
:::

Most multi-leg trades are closed or adjusted long before expiration day. On day 0, day 15, and day 30, the very same position responds completely differently to price moves and volatility shifts. {.law}

In [[a-fair-price-for-a-bet#ch7|A Fair Price for a Bet, Chapter 7]], we saw how each option carries local sensitivities: delta (direction), gamma (curvature), theta (time), and vega (volatility). Adding them across legs gives the portfolio's stance on any given day. Even without computing every Greek, plotting the P&L curve at day 0, day 15, and day 30 reveals the three distinct faces of one strategy.

Take the iron condor (470/480/520/530):
- **Day 0**: With 30 days left, both the short and long wings carry plenty of time value, so a $10 swing barely moves the needle—the curve is a gentle, shallow arc. {#c8a}
- **Day 15**: If the stock stays at $500, the condor is already up {=ch8.ic15} (over 40% of its {=ch4.icCred} max profit). Yet if the stock rallies to $525 at day 15, the position sits at {=ch8.ic525d15}—actually slightly worse than its {=ch8.ic525d30} expiration P&L at $525, because the 530 call still holds time value while the 520 call has moved in the money. {#c8b}
- **Day 30**: All time value vanishes, snapping the curve into sharp kinks that pay the full {=ch4.icCred} anywhere between $480 and $520. {#c8c}

On the long side, if you buy the 500 straddle for {=ch4.stCost} on day 0 and the stock sits at $500 fifteen days later while implied volatility drops from 20% to 15%, your P&L plunges to {=ch8.stVdrop}—nearly half the position wiped out before expiration even arrives.

Drag the "Days elapsed" slider in Chapters 1 and 4 from 0 to 30 and watch the pattern: **the closer you get to expiration, the more curvature concentrates right at the short strikes.** For option sellers, the most dangerous week is rarely week one—it is the final week, when a stock hovering near a short strike turns the smooth curve into a cliff. {.take}

## Real-World Friction: Ex-Dividend Traps, Assignment, and Spreads {#ch9}

::: strings
toc: Real-World Frictions
:::

Models assume European exercise, zero friction, and midpoint fills. In real markets, American early exercise before dividends, multi-leg bid-ask spreads, and expiration pin risk can wreck textbook math. {.law}

Single-stock and major ETF options in the US are **American-style**, meaning the buyer can exercise any day before expiration. On a non-dividend stock, exercising a call early is almost never optimal because it throws away remaining time value. **The night before an ex-dividend date** is the classic exception.

The reason is straightforward: if a stock pays a dividend $D$ tomorrow, its share price opens lower by roughly $D$ on the ex-date. A call holder does not receive the dividend; exercising the night before captures $S - K$ and the dividend (equivalent to comparing immediate exercise $S - K$ against holding a call on the ex-dividend stock $S - D$). By put–call parity, the remaining time value of that call after the ex-date equals **the same-strike put price plus interest earned on $K$ over the remaining days**.

That yields one crisp rule: **early exercise pays only when "put value + interest on $K$" is smaller than the dividend $D$.** Test it on our numbers: suppose a 500 call has 10 days left, tomorrow's dividend is $D = \$2.00$, and the stock has rallied to $540.
- Exercising tonight pays {=ch9.ex} ($540 − $500). {#c9a}
- Holding past the ex-date (stock repricing to $538) leaves the call worth {=ch9.hold}. Its remaining time value is just {=ch9.tv}—split into {=ch9.put} for the 500 put plus {=ch9.int} of interest. Since {=ch9.tv} is far below the $2.00 dividend, rational market makers will exercise tonight and assign your short call. Only below the critical stock price of {=ch9.crit} does time value exceed $2.00 and make holding worthwhile. {#c9b}

::: lab ch9-model
model.title: Ex-Dividend Early Exercise Calculator
model.how: Adjust stock price S, days to expiry, and dividend D on the night before the ex-dividend date. Cyan is immediate exercise (S − K); gold is holding past the ex-date. The dashed red line marks the critical threshold S*.
ctl.s: Stock price S
ctl.dte: Days to expiry
ctl.div: Dividend D
cv.x: Stock price S ($) →
cv.y: ↑ Value per share ($)
cv.aria: Line chart comparing immediate exercise value (cyan) against holding past ex-dividend (gold), crossing at critical price S*
leg.ex: Exercise now (S − K)
leg.hold: Hold past ex-date
leg.crit: Critical S*
read.ex: Exercise value
read.hold: Hold value (ex-div)
read.putint: Put + interest
read.crit: Critical S*
say.ex: Exercise early: taking {ex} beats holding at {hold}, because remaining time value ({tv}) is less than the {d} dividend. Short calls face assignment tonight.
say.hold: Keep holding: hold value ({hold}) beats exercise ({ex}), as remaining time value ({tv}) still exceeds the {d} dividend.
:::

::: diagram dg-exdiv keys=dg.exdiv
cap: Figure 8. At strike $500, 10 days left, and a $2.00 dividend, immediate exercise (cyan) crosses holding past the ex-date (gold) at $517.25. To the right of the red line, failing to exercise forfeits part of the dividend.
aria: Chart showing immediate exercise exceeding hold value to the right of $517.25
ex: Exercise now
hold: Hold past ex-date
crit: Critical 517.25
x: Stock price S ($) →
y: ↑ Value per share ($)
:::

Why is this lethal for spread traders? Suppose you hold a 500/520 bull call spread and forget the ex-dividend date. Overnight, your short 520 call gets assigned: you wake up short 100 shares of stock and owing the $200 dividend out of pocket, while still holding the 500 call. Panicking and hitting a market order to close often locks in both the dividend hit and heavy slippage.

Beyond dividends, keep two daily frictions in mind: **multi-leg bid-ask drag** (crossing the spread on a four-leg iron condor both in and out means eight spread crossings, easily eating 20%+ of expected edge unless worked with limit spread orders), and **expiration pin risk** (if the stock closes near your short strike on Friday, after-hours news can trigger surprise exercise or contrary exercise notices, leaving you with an unhedged 100-share position on Monday morning). {.take}

## Where the Frontier Stands (December 2026) {#ch10}

::: strings
toc: The Frontier (Dec 2026)
:::

Across multi-leg option strategies, which claims rest on decades of data, which emerged with the zero-DTE boom, and which remain unconfirmed market lore? {.law}

As of December 2026, evidence on option strategies falls into three tiers:

<span class="tag h">Established</span> **Implied volatility exceeds realized volatility on average (the volatility risk premium, VRP)**, and **index put-writing / buy-write strategies carry historical risk premia**. Since the 1987 crash, out-of-the-money index puts have traded with persistent skew; systematic sellers of puts or iron condors earn an insurance premium over long horizons, paid for by sharp drawdowns in systemic selloffs such as 2008 and March 2020 (see [[what-the-wheel-earns#ch8|What the Wheel Earns, Chapter 8]], Bakshi & Kapadia 2003, and Carr & Wu 2009).

<span class="tag h">Established</span> **Transaction-cost drag grows with leg count and turnover**. Empirical studies of retail option trading (such as Bryzgalova, Pavlova & Sikorskaya 2023) document large effective bid-ask spreads paid by retail flow; the more legs and the shorter the holding period, the faster execution friction consumes theoretical edge.

<span class="tag m">Demonstrated</span> **Same-day (0DTE) and defined-risk multi-leg structures now dominate index option volume**. After Cboe completed daily SPX expirations in 2022, 0DTE contracts grew past 40% of SPX option volume, with a substantial share executed as vertical spreads, iron condors, and butterflies. Unlike 30-day trades, 0DTE theta concentrates into hours, and a single 1% intraday swing can breach an iron condor's wings in minutes.

<span class="tag m">Demonstrated</span> **Institutionalization of dispersion trading**. Funds routinely sell index volatility (straddles or variance swaps) while buying single-stock volatility, betting that realized correlation among components stays below implied correlation. As systematic funds and structured products scaled up, spreads compressed—yet correlation spikes toward 1 during crises still trigger sharp mark-to-market losses.

<span class="tag l">Claimed</span> **Retail 0DTE iron condors drive or pin intraday index moves**. Market commentary and dealer gamma notes frequently attribute intraday pinning or late-day squeezes to dealer hedging of 0DTE multi-leg positions. Academic work on how much dealer hedging moves the underlying versus merely reflecting volatility remains unsettled, with conflicting results across samples and identification methods.

For an individual account, the takeaway is simple: no multi-leg combination invents alpha out of thin air. Every sliver of long-run premium institutions harvest is tied to liquidity risk, tail risk, or razor-thin execution costs. {.take}

## Translate Any Strategy Into One Sentence Before Ordering {#ch11}

::: strings
toc: Five Questions Before Ordering
:::

Every strategy name can be deleted, leaving one plain sentence. Run through these five questions before submitting an order; if you cannot answer them, you do not yet know what you are betting on. {.law}

{.qs}
- **Strip away the name: where does the expiration line slope, and where is it capped or floored?** Add the slopes of the building blocks from Chapters 1–2. If two combinations draw the same line, pick the one with tighter bid-ask spreads and fewer dividend or assignment headaches. {#q1}
- **What is the primary bet: direction (delta), big movement (gamma/vega), or stillness (theta)?** If you cannot tell the primary bet from the accidental exposure—such as opening a calendar for time decay without noticing back-month IV is at a high—do not trade yet. {#q2}
- **If the underlying gaps 5% or 10% overnight, what is my max loss and will margin hold?** Ignore a "70% win rate" headline; check Chapter 6's average loss and Chapter 7's stress margin. If survival depends on watching the screen to stop out (like a naked strangle or ratio spread), size for the gap. {#q3}
- **Along the way before expiry, what shift hurts me?** Chapters 5 and 8 highlight two hidden pre-expiry faces: an IV drop crushes long straddles and calendars, and approaching expiry near a short strike magnifies intraday swings. {#q4}
- **Have I priced in multi-leg slippage, commissions, and ex-dividend dates?** A four-leg iron condor takes eight fills in and out—never evaluate expected return at midpoint. On dividend-paying stocks or ETFs, check short-call time value against the Chapter 9 threshold before the ex-date. {#q5}

Options are not a vocabulary list to memorize; they are a toolkit for slicing risk and reassembling only the pieces you want. Every tail risk you sell turns into cash upfront; every piece of protection you buy bleeds slowly during quiet weeks. Once you know what each combination actually bets on, you stop staring at the broker's win-rate badge and see clearly which side of the distribution you stand on. {#sum .sum}

::: footer
- All figures are computed live by this page's `models.js` (Black–Scholes–Merton) on a default $500 underlying, 30 days (60 days back-month for calendars/diagonals), 20% volatility, 3% risk-free rate, zero dividends, and 100 shares per contract; live quotes include volatility skew, bid-ask spreads, broker margin rules, and American early exercise.
- Related essays: [[a-fair-price-for-a-bet|A Fair Price for a Bet]] · [[what-the-wheel-earns|What the Wheel Earns]] · [[how-much-risk-is-worth-taking|How Much Risk Is Worth Taking]] · [[expected-value|Expected Value]]
:::
