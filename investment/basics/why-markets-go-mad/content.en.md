---
lang: en
title: How Long Can a Price Stay Wrong? Bubbles, Shorts, Herds and Loss Aversion · A Hands-on Essay
desc: If many smart people can see a price is wrong, why can it stay wrong for years? Starting from price = value + gap, through bubbles that rational people buy, why arbitrageurs get forced out first, short selling and squeezes, herding as an information cascade, prospect theory and loss aversion, the disposition effect and overtrading, laboratory bubbles where everyone knows the value, and prices that change the fundamentals, to historical bubbles sorted by the strength of the evidence and the research frontier in 2026. Eight models you can drag, nine diagrams; mechanisms and evidence only, no verdict on whether any asset is a bubble, not investment advice.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.x: {v}×
u.yr: {v} yr
u.of: {v} / {n}
u.none: none
:::

# How Long Can a Price Stay Wrong? {#hero}

::: strings
kicker: Investing · Basics · A long essay you can work through hands-on
:::

If many smart people can see a price is wrong,<br>why can it stay wrong for years? {.sub}

Textbooks say that when a price strays from value, smart investors buy low and sell high and pull it back. But the tech stocks of 1999, the American houses of 2005, and a video-game retailer in January 2021 all kept rising for a long time after many people had publicly said they were too expensive. This essay uses twelve chapters and eight models you can drag to answer one question: **once a price leaves value, what keeps it from coming back, and what finally brings it back?** The answer has two halves. One is that smart people want to correct the price and cannot (the limits of capital, borrowing and short selling). The other is that ordinary people's judgment has consistent biases (herding, fear of losing, and reluctance to take a loss). Together, the two halves make a bubble. {.lead}

What a stock "should" be worth is covered in [[what-a-stock-is-worth|What a Stock Is Worth]], which already goes from discounting to efficient markets, and its [[what-a-stock-is-worth#ch10|Chapter 10]] leaves bubbles and narratives for this essay. This essay does not repeat the valuation methods. It starts from the moment a price leaves its value. The models here are simplified toys meant to make mechanisms visible; real figures are dated and sourced. **No model here can recognise a bubble in advance, and this essay does not say whether any existing asset is a bubble.** Nothing here is investment advice. {.note}

## Price = value + a gap {#ch1}

::: strings
toc: When price leaves value
:::

A stock's fundamental value is the sum of the cash the company will pay its shareholders in the future, discounted back to today at a suitable rate. The price need not equal that value; the difference between the two is what this essay studies. {.law}

Let us restate the conclusions of [[what-a-stock-is-worth|What a Stock Is Worth]] in three sentences. A share is a claim on the company's future cash, and its value is the discounted value of that cash ([[what-a-stock-is-worth#ch3|discounted cash flow, Chapter 3]]). The P/E ratio is just another way of writing that discounted value: a high P/E means the price already assumes fast growth ([[what-a-stock-is-worth#ch4|Chapter 4]]). The efficient-market claim is that the price already reflects public information, so nobody can reliably earn excess returns from public information ([[what-a-stock-is-worth#ch8|Chapter 8]]).

This essay writes the price in two parts: **price = fundamental value + gap**. The gap can be positive (too expensive) or negative (too cheap). One contested point needs to be made clear first: fundamental value itself cannot be observed. It depends on the growth and the discount rate you assume. So "the price is wrong" is always a joint judgment: either the price is wrong, or the model you used to compute the value is wrong. Eugene Fama called this the **joint hypothesis problem**, and it is why "bubble" is so hard to test in advance.

::: diagram dg-gap keys=dg.gap
cap: Figure 1 · Price = fundamental value + gap (schematic). The fundamental value is a gentle line; the price swings above and below it, and the gap can be positive or negative. The question for this essay: why can the gap persist for a long time, and why can it disappear suddenly?
aria: Schematic: a gentle fundamental-value line and a more volatile price line, with the space between them shaded as the gap
fv: Fundamental value
price: Price
gap: Gap
time: Time →
over: Too expensive
under: Too cheap
:::

Even if everyone is perfectly rational, the gap need not be zero. [[what-a-stock-is-worth#ch10|Chapter 10 of What a Stock Is Worth]] uses Blanchard and Watson's **rational bubble** (1982) to show this. A bubble component b earns in expectation the required return r, so someone is willing to hold it. If it bursts with probability p each period, then while it has not burst it must rise by (1 + r)/(1 − p) − 1. That chapter takes r = 8% and an annual burst probability of 10% (survival probability 0.9). In years when the bubble survives, it must rise by {=ch1.grow}% a year, and it lasts on average {=ch1.life} years. The chance of surviving ten years is only {=ch1.surv10}%, but for those that do, the bubble has grown to {=ch1.size10} times its starting size.

Two things follow. First, a bubble needs nobody to be foolish: every holder is simply asking for a fair compensation for risk. Second, this kind of bubble grows faster and larger the longer it lives, and as soon as someone seriously asks whether it could become bigger than the whole economy, it cannot hold (Tirole's argument, covered in that chapter). So real bubbles need more: disagreement, borrowing constraints, the inability to short, and human bias. The following chapters add these one at a time. {.take}

## Rational people also pay too much: the resale option {#ch2}

::: strings
toc: Resale options and bubbles
:::

When people disagree and cannot short, the price is set by the most optimistic buyer. And a buyer gets one more right: to sell to someone even more optimistic later. The price paid for that right is the bubble. {.law}

Picture a stock that pays 1 each period in good times and nothing in bad times. Good and bad periods persist for a while but rotate. Two groups of investors disagree about how the rotation works. Group A believes that after a bad period there is a 50% chance of turning good. Group B is more pessimistic and thinks the chance is one-third. In a good period, though, Group B is the more optimistic one: it thinks a good period continues with probability three-quarters, while Group A gives only one-third. Neither group is smarter; they simply read different rules into the same history. Add one more rule: **no short selling**, so a pessimist can at most decline to buy.

If each group intends to buy and hold forever, the values (using a per-period discount factor of 0.75) are as follows. In a bad period, Group A values the stock at {=ch2.a0} and Group B at {=ch2.b0}. In a good period, Group A values it at {=ch2.a1} and Group B at {=ch2.b1}. Intuitively, the market price should be the higher of the two.

Harrison and Kreps (1978) pointed out that it is not that simple. Look at the numbers above: in a bad period, counting only buy-and-hold, Group B values the stock more, because it believes a good period will last long once it comes. But once resale is allowed, the highest bidder in a bad period is Group A: it thinks a turn to good next period is more likely (one half against one third), so it buys the stock. And it knows that when a good period arrives, Group B will be more optimistic, and then it can sell to B at B's bid. The right to sell to a more optimistic person is itself worth money. Once that is included, the market price is {=ch2.p0} in a bad period and {=ch2.p1} in a good period, **above the price that either group would pay to hold the stock on its own**: {=ch2.prem0}% above in the bad period and {=ch2.prem1}% above in the good period.

::: diagram dg-resale keys=dg.resale
cap: Figure 2 · The resale option (schematic). In a bad period, Group A is the most hopeful of a turn to good next period; counting resale it bids highest and holds the stock. The stock passes to Group B when a good period arrives, because B is then the most optimistic, and A sells it. Each time it turns back, B sells it back to A. Every buyer's price includes the value of being able to sell to a more optimistic buyer next time.
aria: Schematic: boxes for bad and good periods, with the stock passing back and forth between Group A and Group B, and arrows labelled sell to a more optimistic buyer
bad: Bad period
good: Good period
a: Held by Group A
b: Held by Group B
sell: Sell to the more optimistic buyer
nos: No short selling: pessimists can only abstain
:::

::: lab ch2-model
model.title: The more the views differ, the more the resale option is worth
model.how: Two sliders: how far the two groups' views differ (0 means both groups use the same average view), and the per-period discount factor. The bars show, for a bad period and a good period, each group's value if it simply holds the stock forever, and the market price. The gold bar is the amount by which the market price exceeds the higher of the two group values, which is the value of the resale option.
ctl.d: Degree of disagreement
ctl.b: Per-period discount factor
cv.aria: Bar chart: for bad and good periods, the valuation of Group A and Group B on their own, and the market price with resale
cv.bad: Bad period
cv.good: Good period
leg.a: Group A's value holding alone
leg.b: Group B's value holding alone
leg.p: Market price (with resale)
read.p0: Bad-period market price
read.prem0: Above the most optimistic group
read.p1: Good-period market price
read.prem1: Above the most optimistic group
say.ok: Disagreement {d}: the bad-period market price is {p0}, which is <em>{prem0}</em> above what the most optimistic group would pay on its own; in the good period it is {p1}, <em>{prem1}</em> above.
say.none: The two groups agree: nobody can count on selling to a more optimistic buyer, so <em>the market price equals the shared valuation</em>, and the bubble is zero.
:::

Setting the disagreement to half, the bad-period premium falls to {=ch2.half0}%; setting it to zero removes the premium entirely. The "bubble" in this model has three features, which Scheinkman and Xiong (2003) later developed into a fuller theory: the larger the disagreement, the larger the bubble; **the more active the trading** (because the most optimistic investors change often), the larger the bubble; and **the harder it is to short**, the larger the bubble, because pessimists' views cannot get into the price.

The model's limits: the two groups never change their views and never learn from each other, and the ban on short selling is a hard constraint. If pessimists could short without limit, the price would not be set by the optimists alone. So the next chapter asks: is shorting really so hard? Why don't short sellers push the price back down? {.take}

## The limits of arbitrage: the right people get forced out first {#ch3}

::: strings
toc: Limits to arbitrage
:::

People who correct prices with other people's money lose money when the price moves further against them. They face margin calls and redemptions, and so are forced to close positions just when they should be adding. This is what Shleifer and Vishny call the **limits to arbitrage**. {.law}

In textbooks, arbitrage is riskless: two things are essentially the same but priced differently, so you buy the cheap one, sell the dear one, and wait for them to converge. In the real world, the gap can widen before it closes, and the people who correct prices almost always use other people's money. Shleifer and Vishny's 1997 paper makes the point: when a fund manager loses money, investors redeem based on performance; a position financed with borrowed money requires extra margin when it loses. So **a trade that will eventually make money may force you out before it does**.

In the model below, a fund shorts an asset that is 10 points too expensive relative to its value, using leverage of L times (the position is L times the capital; for the arithmetic of leverage see [[why-banks-run#ch2|Why Banks Run, Chapter 2]]). The gap behaves like a directionless [[random-walks#ch2|random walk]] (with a volatility of about 10 points a year), and when the gap returns to zero the fund makes money. Each point the gap widens costs the fund L% of its capital in market value; investors then redeem a multiple a of that loss, for a total reduction of (1 + a)·L%. When the gap widens to d\* = 100 / (L(1 + a)) points, the fund's money is gone and it is forced to close at the worst price.

::: diagram dg-ruin keys=dg.ruin
cap: Figure 3 · The arbitrageur's two boundaries (schematic). The gap starts at 10 points and follows a random walk: if it reaches 0, the fund makes money; if it first reaches the upper line, the fund is forced out. The higher the leverage and the more sensitive the redemptions, the closer the upper line is to the start.
aria: Schematic: a random-walk gap curve, with the lower boundary marked as gap closes and profit, and the upper boundary marked as forced out
zero: Gap closes: profit
out: Forced out
start: Start: 10 points too expensive
lev: Higher leverage, lower line
time: Time →
:::

This is a gambler's ruin problem (a random walk hitting one of two boundaries; see [[random-walks#ch6|Random Walks, Chapter 6]]). With no extra force pulling the gap to zero, the probability of hitting the upper boundary first equals the distance from the start to the lower boundary divided by the total distance between the boundaries: m₀/(m₀ + d\*). With the default 5× leverage and redemption coefficient a = 1, d\* = {=ch3.d} points and the probability of being forced out is {=ch3.out}%. With no redemptions (a = 0) it is {=ch3.outA0}%; with leverage cut to 2× it is {=ch3.outL2}%; with leverage raised to 10× it is {=ch3.outL10}%. Even with no leverage and no redemptions, the probability of being forced to give up (losing everything) is {=ch3.out1}%.

::: lab ch3-model
model.title: A "sure" trade: how likely it is to force you out first
model.how: Drag the leverage, the redemption coefficient, and the "convergence force" (the annual chance that an event, such as a completed takeover, closes the gap at once). The upper chart shows 20 possible paths: touching the lower line earns money, touching the upper line means being forced out. The lower chart shows how the probability of being forced out changes with leverage; the vertical line marks your chosen leverage.
ctl.L: Leverage L (×)
ctl.a: Redemption coefficient a
ctl.lam: Convergence force (per year)
cv.aria: Twenty random paths of the gap, and the two boundaries
cv2.aria: Curve: the probability of being forced out as leverage changes
cv.y: Gap (points)
cv2.x: Leverage →
cv2.y: Probability of being forced out
leg.win: Back to 0: profit
leg.out: Upper bound first: forced out
read.d: Widening it can survive
read.out: Probability of being forced out
read.gain: If it wins, gain as a share of capital
say.ok: Leverage {L}, redemption coefficient {a}: if the gap widens by another {d} points the fund is forced out; the probability of being forced out is <em>{out}</em>. If it survives to convergence, it earns {gain} of its capital.
:::

With the defaults, if the trade survives to convergence the fund earns {=ch3.gain}% of its capital, but it has a half chance of being forced out first. Averaged over both outcomes, this "sure" trade does not actually pay, for a simple reason: in this model the gap has no tendency to move back before it converges. Raising the convergence force to 0.5 a year (for example, a merger expected to complete in about two years) reduces the probability of being forced out to {=ch3.outLam}%, and to {=ch3.outLamL2}% at 2× leverage. **What an arbitrageur earns is the part of the bet that an event will force the price to converge; without such an event, "the price will eventually return to value" is not enough.**

Real examples are plentiful, and the strongest evidence is "the same thing with two prices". On 2 March 2000, 3Com floated a small part of its subsidiary Palm and announced that it would distribute its remaining Palm shares to its own shareholders. Each 3Com share was expected to receive about 1.5 Palm shares (the precise ratio was 1.525). Palm closed that day at $95.06, so a 3Com share should have been worth at least about $145; instead 3Com fell from $104.13 the day before to $81.81. In other words, the market was saying that 3Com's businesses other than Palm were worth minus $63 a share, about minus $22 billion in total (Lamont and Thaler, 2003; a rebuttal of the example is in Chapter 11). The mispricing was widely reported in the press, yet it persisted for months; on their analysis, the reason was precisely that shorting Palm was hard and expensive. Another example is Long-Term Capital Management (LTCM) in 1998: it had mostly bet that gaps would close, but after Russia defaulted the gaps widened together and the fund nearly lost everything. On 23 September, the New York Fed convened 14 institutions, which together put up $3.625 billion to take over 90% of the fund's equity; the Federal Reserve itself put in no money.

The model's limits: the gap is a directionless random walk, redemptions are a mechanical proportion, and the fund never reduces its position midway. Real funds do cut positions when losing (which pushes the price further, see the fire-sale spiral in [[how-a-crisis-spreads#ch3|How a Crisis Spreads, Chapter 3]]), and they also take less leverage in advance. How much leverage is right is a different question, covered in [[how-much-risk-is-worth-taking#ch9|the Kelly criterion in How Much Risk Is Worth Taking, Chapter 9]]. {.take}

## Short selling and squeezes: losses have no ceiling {#ch4}

::: strings
toc: Short selling and squeezes
:::

Short selling means borrowing a stock, selling it, and buying it back later to return it. The most you can make is 100%, but losses have no ceiling. When many people are forced to buy back at once, the buying itself pushes the price higher: that is a squeeze. {.law}

A short sale works like this: you borrow the stock from a holder (and pay a borrowing fee), sell it in the market, and later buy it back to return it to the lender. Compared with buying, it has three asymmetries:

{.qs}
- **Gains are capped, losses are not.** The stock can fall at most to zero, so the short seller makes at most 100%. The stock can rise two-fold or ten-fold, and the short seller loses two or ten times the position. {#q1}
- **The position grows against you.** A buyer's position shrinks as it loses money. A short seller who loses sees the shares to buy back become more expensive, the position grows as a share of capital, and margin requirements rise with it (for the general logic of margin see [[a-fair-price-for-a-bet#ch9|How Can a Bet on the Future Have a Fair Price?, Chapter 9]]). {#q2}
- **The shares can be recalled.** The lender can take them back at any time, and the borrowing fee can suddenly become very expensive. {#q3}

::: diagram dg-short keys=dg.short
cap: Figure 4 · Gains and losses of buying versus shorting (schematic). Buying: at most a 100% loss, unlimited gains. Shorting: at most a 100% gain, unlimited losses. A squeeze happens on the right: the higher the price rises, the more the short seller loses, and the more people are forced to buy back.
aria: Schematic: two profit-and-loss lines, with buying sloping up to the right and shorting sloping down to the right; the horizontal axis is the price change, and the short line keeps falling as the price rises
x: Price change →
y: Profit or loss
long: Buying
short: Shorting
cap1: At most 100% loss
cap2: At most 100% gain
open: Unlimited loss
:::

Now put many short sellers together. Let the short position be S% of the free float (called the **short interest**). Each short seller has a point at which they cannot take any more: a rise to some level triggers a stop-loss or forced closure, and these points are spread evenly between 0 and 50%. Each time 1% of the free float is bought back, the price rises by κ%. At the start, some news pushes the price up 10%. That forces some shorts to buy back, the price rises again, and more shorts reach their limit...

This has the same shape as the feedback loop in [[how-a-crisis-spreads#ch4|How a Crisis Spreads, Chapter 4]]. The loop gain is g = κ·S / 50. When g is less than 1, the total rise is 10% / (1 − g); when g is at least 1, the spiral does not stop until every short has bought back.

::: lab ch4-model
model.title: How much a good piece of news is amplified by the shorts themselves
model.how: Drag the short interest, the price impact, and the initial news. The bars are the cumulative rise after each round; the dashed line is the initial shock. The higher the short interest, the more rounds the bars take to stop. When the loop gain exceeds 1, every short is forced out.
ctl.S: Short interest (% of free float)
ctl.k: Buying back 1% of the free float raises the price by κ (%)
ctl.s: Initial news lifts the price by
cv.aria: Cumulative rise after each round
cv.x: Round →
cv.y: Cumulative rise (%)
leg.r: Cumulative rise
leg.s: Initial shock
read.g: Loop gain g
read.R: Final rise
read.cov: Shorts forced to buy back
read.amp: Amplification
say.ok: Loop gain {g}: the initial rise of {s} ends as <em>{R}</em>, and {cov} of the shorts are forced to buy back.
say.all: Loop gain {g} is at least 1, or the rise exceeds everyone's limit: <em>every short is forced out</em>, and the final rise is {R}.
:::

With the default settings (30% short interest, κ = 1), the loop gain is {=ch4.g}, and the initial 10% rise ends up as {=ch4.R}%, an amplification of {=ch4.amp} times, with half of the shorts forced to buy back. Raising short interest to 60% makes the gain {=ch4.g60}, the final rise {=ch4.R60}%, and every short is forced out. This is why stocks with high short interest can rise so violently.

Real squeezes are more complicated than the model. On 26 October 2008, Porsche disclosed that through shares and options it controlled 74.1% of Volkswagen (42.6% held directly plus 31.5% in options), so very few VW shares were left that could freely be bought; two days later, VW's market value briefly exceeded ExxonMobil's, making it the most valuable company in the world. The GameStop episode of January 2021 shows that the "squeeze" story may have been overtold. The US Securities and Exchange Commission staff report (14 October 2021) records that short interest reached 122.97% of the free float at one point in January, and that the 27 January close of $347.51 was more than 1,600% above the 11 January close. But the report concludes that a squeeze "did not appear to be the main driver" of events: short-covering purchases were a small fraction of total buying, and the main drivers were other buyers, including many retail investors who were bullish on the stock.

The model's limits: the breaking points are evenly spread, the price impact is linear, and no new sellers arrive. In a real squeeze, option market-makers' hedging purchases, recalled stock loans, and trading-platform restrictions on buying all change this loop. When prices jump like this, the assumptions behind option-pricing models also stop holding (see [[a-fair-price-for-a-bet#ch8|How Can a Bet on the Future Have a Fair Price?, Chapter 8]]). For how you can be right about the direction and still be sold out first, see [[how-leverage-cuts-both-ways#ch4|Leverage and Margin Calls Explained, chapter 4]]. {.take}

## Herding: following others can be rational {#ch5}

::: strings
toc: Information cascades and herding
:::

Everyone has a little private information and can see what those ahead of them did. Once the first two people choose the same side, later people rationally ignore their own information and follow. A whole sequence can then go wrong together, and a single new piece of news can make the entire sequence turn around. {.law}

Suppose two newly opened restaurants on your street, and you don't know which is better. Your own judgment is 70% likely to be right, but you can see which restaurant the people ahead of you chose. Bikhchandani, Hirshleifer and Welch (1992) wrote this situation down as a model, called an **information cascade**.

Each person reasons from their private signal and the choices of everyone before them, using Bayes' rule (see [[bayes-updating|Bayesian Updating]]) to judge which restaurant is better. The first person can only choose according to their own signal. The second person follows their signal if it matches the first person's choice; if it does not, the two pieces of information cancel out, and the rule says they choose according to their own signal. By the third person, if the first two chose the same restaurant, one contrary signal from the third person cannot outweigh two positive signals from those ahead, so the third person **follows the people ahead no matter what their own signal says**. From that point on, every later choice carries no new information, and everyone follows: the cascade has begun.

::: diagram dg-cascade keys=dg.cascade
cap: Figure 5 · An information cascade (schematic). Each square is one person: the top row is their private signal, and the bottom row is their choice. The first two people happened to get the wrong signal and chose B; from the third person on, everyone chooses B and their own signals no longer count.
aria: Schematic: two rows of squares; the top row is private signals, mostly A; the bottom row is choices, all B from the third square on
sig: Private signal
act: Choice
start: The cascade starts here
note: Most people's signal is A, yet everyone chooses B
:::

Under this rule, the probability of ending up in the wrong cascade can be computed exactly. With signal accuracy q, the probability of ending in a wrong cascade is (1 − q)² / (q² + (1 − q)²). At q = 70% this is {=ch5.w70}%; at q = 60% it is {=ch5.w60}%; at q = 55% it is as high as {=ch5.w55}%. Cascades also form quickly: at q = 70%, the chance that no cascade has formed by the tenth person is only {=ch5.none10}%.

::: lab ch5-model
model.title: Out of 100 streets, how many go wrong together
model.how: Drag the accuracy of private signals. The chart shows the choices of 20 of these streets, each with 20 people: teal means the right restaurant was chosen, red means the wrong one, and the short vertical line marks where the cascade starts. Press "100 more streets" to draw a new batch of random signals, count how many went wrong, and compare with the exact probability.
ctl.q: Accuracy of private signals q
btn.run: 100 more streets
cv.aria: Twenty rows of squares, each with the choices of twenty people; teal for right, red for wrong
read.sim: Streets that went wrong out of these 100
read.exact: Exact probability of going wrong
read.maj: If the 20 people's signals were pooled by majority vote
say.ok: Accuracy {q}: <em>{sim}</em> of these 100 streets went wrong together; the exact probability is {exact}. If the private signals of the 20 people on each street were pooled by majority vote, the chance of being right would be {maj}.
:::

The last reading in the model is the unsettling one. At 60% accuracy, each street has a {=ch5.w60}% chance of going wrong; yet if the private signals of these 20 people were pooled by majority vote, the chance of a correct majority would be {=ch5.maj60}%. The information is all there; it is wasted by the rational choice to follow others. Once a cascade starts, nobody tries the other restaurant again, just like the greedy strategy in [[bandit-arms#step1|Multi-Armed Bandits · Explore or Exploit, step 1]] that only exploits and never explores: an unlucky start can lock everyone onto the worse choice. Cascades are also fragile: they rest on the information of the first two or three people, and one public piece of news (an earnings report, a downgrade) can make the whole sequence turn around. That offers one explanation for why prices can fall sharply with no obvious new news.

In the laboratory, Anderson and Holt (1997) had subjects guess one after another under this rule. Cascades formed in most of the possible cases, and some of them were wrong. Herding in financial markets is more complicated: prices themselves move with trades, so later people see not only that others bought but also that the price has already risen, which weakens cascades. Fund managers also have their own reasons to follow peers: being wrong together is easier to survive at work than being wrong alone. The spread of products and platforms has a similar pattern, in which the first few adopters set the direction; see the network effects in [[why-a-few-firms-win#ch5|Why Do a Few Companies End Up Owning Whole Markets?, Chapter 5]]. For whether people estimate better when they can see one another’s answers, see [[when-crowds-are-wise#ch5|The Wisdom of Crowds, chapter 5]]. {.take}

## How to weigh gains and losses: prospect theory {#ch6}

::: strings
toc: Prospect theory and loss aversion
:::

People do not decide by "how much money they end up with", but by whether they are gaining or losing relative to a reference point. The pain of a loss is about twice the pleasure of a gain of the same size, and small probabilities are weighted more heavily than their true size. {.law}

Traditional theory assumes people decide by expected utility: more money is better, but each extra dollar brings less satisfaction. (This differs from [[expected-value|Expected Value]], which looks only at the average; expected utility adds a layer of aversion to risk.) Kahneman and Tversky's **prospect theory** (1979) changed three things. In 1992 they gave the parameters most often used:

{.qs}
- **Reference point.** People judge gains and losses relative to some reference point (usually the status quo or the purchase price), not total wealth. {#q1}
- **Loss aversion.** The value function is v(x) = x^α on the gain side and −λ(−x)^β on the loss side. The median estimates are α = β = 0.88 and λ = 2.25: the pain of losing 100 is a little more than double the joy of gaining 100. {#q2}
- **Probability weighting.** People use a probability p as w(p) = p^γ / (p^γ + (1 − p)^γ)^(1/γ), with γ = 0.61 on the gain side and 0.69 on the loss side. Small probabilities are overweighted; large probabilities are underweighted. {#q3}

::: diagram dg-value keys=dg.value
cap: Figure 6 · The value function of prospect theory (drawn with the Tversky and Kahneman 1992 parameters). To the right of the reference point the curve flattens (the more you gain, the less each extra dollar matters); to the left it is steeper (the loss side is about 2.25 times steeper than the gain side).
aria: An S-shaped curve through the origin, flattening upward on the right and steepening downward on the left
gain: Gain
loss: Loss
ref: Reference point
v: Felt value
steep: Loss side steeper
flat: Gain side flattens
:::

Start with a coin-flip bet: win G or lose 100. With these parameters the probability weights are w⁺(0.5) = {=ch6.wg} and w⁻(0.5) = {=ch6.wl}. For this bet's value to be non-negative, G must be at least {=ch6.star}, which is {=ch6.ratio} times the amount you could lose; if you ignore probability weighting and rely only on loss aversion and curvature, you need {=ch6.ratioNoW} times. A bet that wins 150 and loses 100 has a positive expected value of 25, yet its prospect-theory value is {=ch6.v150}: most people would refuse it.

::: lab ch6-model
model.title: A coin flip: how much must you win before you will risk losing 100
model.how: Drag the amount won, and two parameters: loss aversion λ and curvature α (α = 1 means no curvature). The curve is the value function, and the two points are the two outcomes of the bet. The readings compare the expected value with the prospect-theory value.
ctl.G: Amount won G
ctl.lam: Loss aversion λ
ctl.alpha: Curvature α
cv.aria: Value-function curve, with points marking winning G and losing 100
read.ev: Expected value
read.v: Prospect-theory value
read.star: Must win at least
say.yes: Expected value {ev}, prospect-theory value {v}: <em>willing to bet</em>. Must win at least {star} before risking a loss of 100.
say.no: Expected value {ev}, prospect-theory value {v}: <em>unwilling to bet</em>, even though the expected value is positive. Must win at least {star} before risking a loss of 100.
:::

Probability weighting has another consequence, called the **four-fold pattern**. With the same parameters: a 1% chance of winning 1,000 (expected value 10) has a psychological certainty equivalent of {=ch6.ce1}, so people will pay extra for it; this is lottery behaviour. A 95% chance of winning 1,000 has a certainty equivalent of only {=ch6.ce95}, so people prefer a smaller sure amount; this is conservatism. The loss side is the reverse: a 1% chance of losing 1,000 leads people to pay a premium of {=ch6.ceL1} to remove it (the expected loss is only 10); this is insurance. A 95% chance of losing 1,000 has a certainty equivalent of a loss of {=ch6.ceL95}, which is smaller than the expected loss of 950: people would rather gamble than accept a certain loss.

The last point is the most directly relevant to investing: **people who are in a loss become risk-seeking**. The next chapter looks at what this bias leaves in brokerage accounts.

The model's limits: λ = 2.25 is the median from a small 1992 experiment, and later research disputes its size (see Chapter 11). The model itself does not say what the reference point is. {.take}

## The disposition effect and overtrading: the evidence in accounts {#ch7}

::: strings
toc: Disposition effect and overtrading
:::

Retail investors prefer to sell stocks that have gained and hold stocks that have lost; this is called the disposition effect. They also trade too much, and the more people trade, the less they earn. Both have been measured in tens of thousands of real accounts. {.law}

Apply the value function from the last chapter to a single stock. An investor buys at 100 (that is her reference point), and the price is now P. Next period it will either rise 20% or fall 20% with equal probability, so on average it does not move. She compares two options: sell now, locking in a gain or loss of P − 100; or hold for one more period and face the two outcomes.

If she has already gained a lot, both outcomes lie on the gain side, where the value function is concave: she dislikes risk and sells. If she has lost a lot, both outcomes lie on the loss side, where the value function is convex: she is willing to gamble and holds. With the 1992 parameters, below a price of {=ch7.cut} (roughly a loss of more than {=ch7.lossPct}%) she holds; above it she sells. Near 100, one outcome is a gain and the other a loss, and loss aversion leads her to sell.

::: lab ch7-model
model.title: The same stock: sell the winners, hold the losers
model.how: Drag the current price (the purchase price is 100) and the average change per period. The curve is the prospect-theory value of "hold one more period" minus "sell now"; above zero means hold. The vertical line is the price you have chosen.
ctl.P: Current price
ctl.mu: Average change per period (%)
cv.aria: Curve: at different prices, the difference in value between holding one more period and selling now
cv.x: Current price →
cv.y: Hold − sell
cv.keep: Hold
cv.sell: Sell
read.hold: Value of holding one more period
read.sell: Value of selling now
read.cut: Price where hold and sell are equal
say.keep: Price {P}: the value of holding one more period, {hold}, is above selling at {sell}, so <em>she holds</em>.
say.sell: Price {P}: the value of selling, {sell}, is above holding one more period at {hold}, so <em>she sells</em>.
:::

Real accounts look like this. In 1998, Odean studied 10,000 accounts at a discount broker and computed two ratios: on days when there were sales, the share of stocks showing a gain that were sold (PGR), and the share showing a loss that were sold (PLR). For the full year, PGR was 0.148 and PLR was 0.098, so winners were sold at {=ch7.odeanRatio} times the rate of losers. More important, the winners they sold went on to do better over the following year than the losers they kept.

::: diagram dg-odean keys=dg.odean
cap: Figure 7 · Odean's (1998) two ratios. On days when there were sales, stocks showing a gain were sold at a clearly higher rate (left) than stocks showing a loss (right). The figures are the full-year data from Table I of that paper.
aria: Two bars: the share of gaining stocks sold, 0.148; the share of losing stocks sold, 0.098
pgr: Gain sale ratio PGR
plr: Loss sale ratio PLR
:::

The other bias is **trading too much**. Barber and Odean (2000) studied 66,465 household accounts from 1991 to 1996: average annual turnover was about 75%, and annualised net returns after costs were 16.4%. The households that traded most, the top fifth, earned only 11.4%, while the market returned 17.9% over the same period. The arithmetic of costs is simple: at 250% annual turnover, with a round-trip cost of 1% per trade, you lose {=ch7.drag}% a year; at 75% turnover it is {=ch7.drag75}% (for why, after costs, the average active investor fails to beat an index, see [[what-a-stock-is-worth#ch9|What a Stock Is Worth, Chapter 9]]). Their explanation is **overconfidence**: people overestimate how accurate their information is, so they trade more than they should.

Individually these biases are small, but added together they affect prices. If many people refuse to sell at a loss, bad news enters the price slowly rather than all at once. This is one explanation for momentum (stocks that have done well in the past tend to do a little better for some time afterward).

The model's limits: explaining the disposition effect with prospect theory is less solid than it looks. Barberis and Xiong (2009) found that if one measures the total annual gains and losses rather than each trade, the same preferences sometimes predict the opposite behaviour. Another explanation is "realisation utility": people get pleasure or pain from the act of "locking in" a gain or loss by selling. For what each trade costs, see [[how-a-trade-gets-done#ch10|How the Stock Market Works, chapter 10]]. {.take}

## Bubbles in the laboratory: everyone knows the value {#ch8}

::: strings
toc: Bubbles in the laboratory
:::

In a laboratory market where everyone knows what the asset is worth, prices still rise above value first and then collapse; when the same people play a second and third time, the bubble shrinks. {.law}

The trouble with real markets is that value cannot be observed. Vernon Smith, Suchanek and Williams (1988) designed a market where value is visible. One asset trades for 15 periods; at the end of each period it pays a dividend determined by a draw, with an average dividend of 0.24 per period; after the 15th period the asset expires. So at the start of period t, its remaining expected dividends are 0.24 × (16 − t): 3.60 at the start, falling by 0.24 each period, and worth only 0.24 in the last period. All of this is written in the instructions, and everyone knows it.

The result was surprising. In many sessions, the price started below value, then rose above it, sat far above value in the middle periods, and then fell back toward value in the final periods. This "hump followed by a crash" has been reproduced many times in the decades since. When the same people play again, the bubble usually shrinks; by the third session it is smaller still, but not necessarily gone.

::: diagram dg-ssw keys=dg.ssw
cap: Figure 8 · The fundamental value of the SSW laboratory market (the staircase) and one price path (drawn from the default settings of the model below, not the real data from any session). Value starts at 3.60 and falls by 0.24 per period; the price starts below it, rises above it in the middle, and crashes back down.
aria: Schematic: a staircase falling from upper left to lower right is the value, and a curve that rises then falls is the price, sitting above the staircase in the middle
fv: Fundamental value
price: Typical price
period: Period →
:::

The model below reproduces this shape with two types of trader. **Fundamental traders** expect the gap between price and value to halve each period. **Momentum traders** expect last period's change to continue, with a little optimism added. The price is a weighted average of the two expectations, with the weights set by the share of momentum traders. This is a simplified model for seeing the mechanism, not the model in the SSW paper.

::: lab ch8-model
model.title: The bigger the share of momentum traders, the bigger the bubble
model.how: Drag the share of momentum traders in the first session. The gold line is the price and the steps are the value; two faint lines are the prices when the same people play a second and third session (with the share of momentum traders halved each session).
ctl.m: Share of momentum traders in session 1
cv.aria: Price path over fifteen periods and the staircase value, plus the prices of sessions 2 and 3
cv.x: Period →
cv.y: Price
leg.fv: Fundamental value
leg.p1: Session 1
leg.p2: Session 2
leg.p3: Session 3
read.max: Peak price
read.over: Largest excess over value
read.rad: Average deviation (RAD)
say.ok: Momentum share {m}: the price peaks at {max} in period {t}, at most <em>{over}</em> above value; average deviation {rad}. In session 3, the average deviation falls to {rad3}.
:::

With the default 70% momentum traders, the price reaches {=ch8.max} in period {=ch8.maxT}, when the value is only {=ch8.fvAtMax}; the relative average deviation (the mean of the absolute difference between price and value in each period, divided by the mean value, called RAD) is {=ch8.rad1}%. In session 2 it falls to {=ch8.rad2}%, and in session 3 to {=ch8.rad3}%.

The value of the experiment is that it removes an excuse: here the value is written in the instructions and everyone has the same information, yet bubbles still appear. Later economists' explanations focus on two points. One is that people are unsure whether **others** are rational (even if I know the value, I can count on selling to someone who does not; this is the resale option of Chapter 2). The other is that in these experiments, the more cash there is relative to the asset, the higher the prices and the larger the bubble (Caginalp, Porter and Smith, 1998 and 2001). Dufwenberg, Lindqvist and Moore (2005) found that when a market includes some experienced traders, bubbles shrink noticeably.

The model's limits: the shares of the two types are fixed, and nobody learns on the floor. In real experiments, experienced subjects change their expectations about others' behaviour, not only their own type. {.take}

## Prices change value in turn: reflexivity {#ch9}

::: strings
toc: Reflexivity
:::

Prices do not simply reflect value passively. A company with a high share price can use expensive stock to raise money and buy other companies; a company with a low share price is forced to raise money at low prices. Mistakes in prices can partly make themselves true. This is called reflexivity. {.law}

The previous chapters assumed the fundamental value is fixed and the price moves around it. But there is one channel through which prices change value: companies can issue new shares at market prices. Suppose a company is really worth 100 per share, but the market prices its shares at 200. If the company issues new shares at 200, issuing 0.5 new shares for each existing share, and the money raised goes into the company, the value per share becomes (100 + 0.5 × 200) / 1.5 = {=ch9.f2}, a rise of {=ch9.chg}%; the gap between price and value falls from 100% to {=ch9.gapAfter}%. A high price really makes the company more valuable, so part of the gap is self-fulfilling.

It works the other way too. If a company is forced to issue the same number of new shares when its share price is only half its value (for example, a bank that urgently needs capital), the value per share falls from 100 to {=ch9.down}. The low price itself destroys value, so pessimism partly confirms itself.

::: diagram dg-loop keys=dg.loop
cap: Figure 9 · The two reflexive loops (schematic). The upper loop: a high price lets the company finance and acquire with expensive stock, growth on paper accelerates, and that looks worth a high price. The lower loop: a low price makes financing dearer, the company is forced to sell shares or assets at low prices, value falls further, and the price falls further.
aria: Two circular schematics: the upper one made of high price, cheap financing, faster growth and more people's approval; the lower one made of low price, dearer financing, forced sales at low prices and lower value
up1: High price
up2: Cheap financing
up3: Faster growth
up4: More people bullish
dn1: Low price
dn2: Financing gets dearer
dn3: Forced sales at low prices
dn4: Lower value
:::

::: lab ch9-model
model.title: How value per share changes when new shares are issued at market prices
model.how: Drag "price as a multiple of value" and the issue ratio (how many new shares per existing share). The three bars are the value per share before the issue, the value per share after it, and the market price.
ctl.r: Price ÷ value
ctl.k: Issue ratio (new shares ÷ old shares)
cv.aria: Three bars: value per share before the issue, value per share after it, and the market price
cv.f: Value before issue
cv.f2: Value after issue
cv.p: Market price
read.f2: Value per share after issue
read.chg: Change in value per share
read.gap: Gap remaining
say.up: Price at {r} value: after the issue, value per share rises from 100 to <em>{f2}</em>, and the gap narrows from {g0} to {g1}.
say.down: Price at only {r} value: after the issue, value per share falls from 100 to <em>{f2}</em>; the low price destroys part of the value.
say.flat: Price equals value, or no issue: value per share does not change.
:::

This is only one channel of reflexivity. George Soros used the word "reflexivity" for a broader phenomenon: participants' views influence prices, and prices in turn change the reality they are trying to judge. Another important channel runs through credit: when asset prices are high, collateral is worth more, more can be borrowed, investment and spending pick up, and company profits really do rise; when prices fall, the chain runs in reverse. This is the Minsky credit cycle covered in [[how-a-crisis-spreads#ch8|How a Crisis Spreads, Chapter 8]], which this essay does not repeat.

The model's limits: here the company does nothing with the money it raises, simply holding it. Real companies may spend cheap money on unprofitable projects and destroy value. Stein (1996), and Baker and Wurgler's work, discuss when companies should, and in practice do, "time" the market when they issue shares. {.take}

## History's bubbles, sorted by strength of evidence {#ch10}

::: strings
toc: History, sorted by evidence
:::

The most widely told bubble stories often have the weakest evidence. If you sort historical examples by how reliable the price data is and how much is known about fundamentals, you get a table very different from the popular accounts. {.law}

The labels below indicate the strength of the evidence: <span class="tag h">Strong evidence</span> means continuous price data and a reliable estimate of fundamentals; <span class="tag m">Moderate evidence</span> means price data exists, but the fundamentals were already disputed at the time; <span class="tag l">Weak evidence</span> means the account rests mainly on later narrative.

- <span class="tag h">Strong evidence</span> **"The same thing, two prices."** Examples such as 3Com and Palm (March 2000, Chapter 3) do not require estimating future cash: a company cannot be worth less than the shares of another company it holds. They are the cleanest evidence that prices diverge from value. But some researchers (Cherkes, Jones and Spatt, 2026) argue that once lending fees and the uncertainty over whether the spin-off would go through are counted, and Palm's forward price rather than its spot price is used, these price relationships have a rational explanation (Chapter 11). {#e1}
- <span class="tag m">Moderate evidence</span> **Japan, 1989.** The Nikkei 225 closed at 38,915.87 on 29 December 1989. That record was not broken until 22 February 2024 (closing at 39,098.68 that day), thirty-four years later. The price data is complete; the dispute is how much of the 1989 price was a reasonable response to low interest rates and the economic outlook and how much was bubble. No consensus on that has been reached. {#e2}
- <span class="tag m">Moderate evidence</span> **The internet, 2000.** The price data is complete (the Nasdaq fell by nearly 80% from its March 2000 peak; see [[what-a-stock-is-worth#ch10|What a Stock Is Worth, Chapter 10]]), yet whether the prices at the time were reasonable is still disputed. Some of the companies did later grow into giants. {#e3}
- <span class="tag m">Moderate evidence</span> **The South Sea Company, 1720.** The company's share price was about £128 at the start of 1720, about £1,000 in the summer, and fell back below £200 by the end of the year. (Sources differ on the figures, and transfer books were closed for a period around July, so the prices are not very reliable.) Frehen, Goetzmann and Rouwenhorst (2013), using the share-price data of the time, found that the year's rise was concentrated in companies linked to new ventures (Atlantic trade, insurance), and was not just a mania with nothing behind it. The Newton story also survives checking: Odlyzko (2019), presenting extensive new evidence, concludes that the popular account (he took large early gains, was drawn back in, and lost heavily) is almost certainly correct, and probably even understates his miscalculation. {#e4}
- <span class="tag l">Weak evidence</span> **Dutch tulips, 1637.** The popular story (from Mackay's 1841 book) says a single bulb could buy a house, and the crash plunged the Dutch economy into depression. Economic historians take a very different view. Garber (1989) argues that the high prices of rare varieties and their later fall can largely be explained by the normal price behaviour of such new varieties; only the last month's surge and crash in common bulbs remains a possible bubble. The historian Goldgar (2007), searching the archives, found almost no one ruined by the bulb trade and argues it was more a social and cultural episode than an economic one. Prices did fall sharply in February 1637, but the claim that "the whole nation went mad and the economy collapsed" **goes far beyond the evidence**. {#e5}

Is there a way to spot a bubble before it bursts? Greenwood, Shleifer and You (2019) give a statistical answer based on decades of US industry data. If an industry has risen more than 50% above the market over two years, the probability of a fall of more than 40% in the following two years is about 20%. If it has risen more than 100% above the market, that probability rises to 53%. If it has risen more than 150% (there were only 15 such cases in the US), it rises to 80%. Greater volatility, more new share issues, new companies rising faster than old ones, and acceleration of the rise all make a crash more likely.

This does not mean bubbles can be recognised: among industries that rose more than 100%, nearly half still did not crash in the following two years. Remembering only the ones that crashed is a form of [[numbers-lie#c3|survivorship bias]]; forgetting how rare large rises are in the first place is [[numbers-lie#c6|base-rate neglect]]; and some of the fall after a big rise is simply [[numbers-lie#c1|regression to the mean]]. Using "how far it has risen" as the threshold for calling a bubble means choosing a criterion: a low threshold misses fewer crashes but raises more false alarms; a high one does the reverse. Where to set it depends on what each kind of error costs (see [[signal-detection#step5|Signal Detection Theory, step 5]]). This research gives probabilities, not verdicts. {.take}

## Where the frontier is (December 2026) {#ch11}

::: strings
toc: Where the frontier is
:::

Several core findings of behavioural finance are being retested on large samples: how large loss aversion really is, what retail biases look like in new trading instruments, and whether AI traders can also inflate bubbles. {.law}

Below, the findings are separated into three kinds: results already published and checkable; results from putting the readings into this essay's models; and claims still under debate. The 2025–2026 debate over the valuation of AI companies is already laid out on both sides, using reverse discounted cash flow, in [[what-a-stock-is-worth#ch11|What a Stock Is Worth, Chapter 11]], and is not repeated here.

### Established: published results and released data {#h.est .sub3}

- <span class="tag h">Established</span> **A meta-analysis of loss aversion.** Brown, Imai, Vieider and Camerer, in the June 2024 issue of the *Journal of Economic Literature*, summarised 607 estimates from 150 articles published between 1992 and 2017. The average loss-aversion coefficient is 1.955, with a 95% range of 1.820 to 2.102: a little below the 2.25 of 1992, but clearly still above 1. {#e1}
- <span class="tag h">Established</span> **The official review of the GameStop episode.** The US Securities and Exchange Commission staff report (14 October 2021) records that short interest once reached 122.97% of the free float, but that a squeeze "did not appear to be the main driver" and that no evidence of a "gamma squeeze" was found (Chapter 4). {#e2}
- <span class="tag h">Established</span> **Retail investors and short-dated options.** Figures such as the share of same-day-expiry option trading and the loss statistics for retail options trading in India are sourced item by item in [[a-fair-price-for-a-bet#ch10|How Can a Bet on the Future Have a Fair Price?, Chapter 10]] and [[a-fair-price-for-a-bet#ch11|Chapter 11]], and are not repeated here. One point relevant to this essay: buying cheap short-dated options is exactly the "small probability, large payoff" bet that the probability weighting of Chapter 6 favours. {#e3}

### Demonstrated: putting the readings into this essay's models {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **λ falls from 2.25 to about 2: do the conclusions change?** Setting λ in Chapter 6 to 1.95, a coin-flip bet must win at least {=ch11.star195} (it was {=ch6.star}), and the disposition effect in Chapter 7 remains. Most qualitative conclusions do not depend on the exact size of λ, only on its being greater than 1. {#d1}
- <span class="tag m">Demonstrated</span> **"Will it fall?" versus "are you still in the game when it falls?"** The statistics of Greenwood and colleagues in Chapter 10 answer the first question; the model in Chapter 3 answers the second. A fund using 5× leverage to bet that a price 10 points too high will fall back, with no convergence event, has a {=ch3.out}% chance of being forced out before the fall. The model does not know whether the price is really wrong; it only shows that even if you are right, you may still not earn anything. {#d2}

### Research and competing claims {#h.claim .sub3}

- <span class="tag l">Contested</span> **How large loss aversion really is.** Walasek, Mullett and Stewart (2024, *Journal of Economic Psychology*), looking only at risky choices, obtain 1.31 from a random-effects meta-analysis (95% interval 1.10 to 1.53). Yechiam and Zeif (2025, same journal), in a "re-meta-analysis", find that in designs with symmetric gains and losses presented in no particular order the loss-aversion coefficient is about 1.07, not significantly above 1, while strong loss aversion does replicate when losses are smaller than gains. Gal and Rucker (2018) argued earlier that the existing evidence does not support the claim that losses generally weigh more than gains. Others argue that these differences largely come from experimental design and measurement, not from the absence of loss aversion. All three were checked against their abstracts; none was read in full. {#c1}
- <span class="tag l">Research</span> **Can AI traders inflate bubbles?** Henning, Ojha, Spoon, Han and Camerer's working paper (arXiv, first posted February 2025, revised October) puts large language models into SSW-style experimental markets. They find that the models broadly price according to fundamentals, with only a "muted" tendency toward bubbles, and they caution against using models in place of human subjects. Ouyang and Sui's working paper (arXiv, 20 April 2026) reports that AI traders show the disposition effect and extrapolative expectations, and that changing the prompts can amplify or suppress bubbles. Both are working papers that have not been peer-reviewed, and their conclusions do not agree; this essay read only the abstracts. {#c2}
- <span class="tag l">Contested</span> **Are 3Com and Palm really "negative value"?** Lamont and Thaler (2003) use it as a classic example of mispricing. Cherkes, Jones and Spatt (*Critical Finance Review* 15(3), 2026) argue that lending fees and the uncertainty over whether the spin-off would go through are the key to the two shares' relative prices; valuing 3Com with Palm's post-spin-off forward price, computed from options, gives most of the "puzzles" a rational explanation, and the relationship between the two prices changed sharply once that uncertainty was resolved on 8 May 2000. The share prices, the 1.525 ratio, the minus $63 a share and the minus $22 billion in total in Chapter 3 were checked against Lamont and Thaler's working paper (NBER w8302); Cherkes and colleagues' argument was checked against their abstract. {#c3}

The figures in this chapter are the most recent ones that could be found on 2 December 2026; sources are listed at the end of the page. "Demonstrated" means only that the readings were put into this essay's toy models; it is not a forecast and makes no judgment about any asset. {.take}

## Five questions to ask when you hear "this time is different" {#ch12}

::: strings
toc: Five questions to ask
:::

How long a price can stay away from value depends not on how many people are wrong, but on whether and how willingly the people who are right can correct it. {.law}

{.qs}
- **Can the pessimists get their view into the price?** When shorting is hard, borrowing is expensive, or there are no matching derivatives, the price is set by the optimists alone (Chapters 2 and 4). {#q1}
- **Whose money is the person correcting the price using?** Borrowed money, and money that can be redeemed at any time, can force the right people out when the price is most out of line (Chapter 3). {#q2}
- **Are people using their own information, or looking at others?** If most buyers' reason is "everyone else is buying", the price contains less information than it appears to, and it is more likely to turn around all at once (Chapter 5). {#q3}
- **Am I deciding by my purchase price?** Refusing to accept a loss, rushing to take profits, and overtrading are biases with large-sample evidence behind them (Chapters 6 and 7). {#q4}
- **Is the price changing what it is supposed to measure?** High prices let companies finance cheaply, and collateral lets people borrow more; these loops amplify in both rises and falls (Chapter 9). {#q5}

Back to the opening question: many smart people can see that a price is wrong, yet it can stay wrong for years, because seeing a mistake and being able to correct it are different things. Pessimists cannot short; arbitrageurs use money that can be called back; later buyers rationally follow those ahead of them; holders cannot bring themselves to exit at a loss. None of these forces requires anyone to be especially foolish; they simply allow a gap to exist for a long time. The gap eventually closes not because everyone has suddenly understood, but because some event, margin call or piece of news makes the same forces run in reverse. {#sum .sum}

::: footer
**Sources.** Theory: Blanchard and Watson, NBER Working Paper 945 (1982); Harrison and Kreps (1978), *Quarterly Journal of Economics* 92(2); Scheinkman and Xiong (2003), *Journal of Political Economy* 111(6); Shleifer and Vishny (1997), *Journal of Finance* 52(1); Bikhchandani, Hirshleifer and Welch (1992), *Journal of Political Economy* 100(5); Kahneman and Tversky (1979), *Econometrica* 47(2); Tversky and Kahneman (1992), *Journal of Risk and Uncertainty* 5(4); Barberis and Xiong (2009), *Journal of Finance* 64(2); Stein (1996), *Journal of Business* 69(4). Experiments: Smith, Suchanek and Williams (1988), *Econometrica* 56(5); Anderson and Holt (1997), *American Economic Review* 87(5); Dufwenberg, Lindqvist and Moore (2005), *American Economic Review* 95(5); Caginalp, Porter and Smith (1998), *PNAS* 95(2); (2001), *Journal of Psychology and Financial Markets* 2(2). Account data: Odean (1998), *Journal of Finance* 53(5); Barber and Odean (2000), *Journal of Finance* 55(2). Events and history: Lamont and Thaler (2003), *Journal of Political Economy* 111(2); the Federal Reserve History website, "Near Failure of Long-Term Capital Management"; Porsche's announcement of 26 October 2008 (as reported by Reuters, Bloomberg and others); US Securities and Exchange Commission, *Staff Report on Equity and Options Market Structure Conditions in Early 2021* (14 October 2021); Garber (1989), *Journal of Political Economy* 97(3); Goldgar, *Tulipmania* (University of Chicago Press, 2007); Frehen, Goetzmann and Rouwenhorst (2013), *Journal of Financial Economics* 108(3); Odlyzko (2019), *Notes and Records* 73(1); Nikkei closing data (Associated Press and Bloomberg reports); Greenwood, Shleifer and You (2019), *Journal of Financial Economics* 131(1). Frontier: Brown, Imai, Vieider and Camerer (June 2024), *Journal of Economic Literature* 62(2); Walasek, Mullett and Stewart (2024), *Journal of Economic Psychology* 103; Yechiam and Zeif (2025), *Journal of Economic Psychology* 107; Gal and Rucker (2018), *Journal of Consumer Psychology* 28(3); Henning et al., arXiv:2502.15800 (2025); Ouyang and Sui, arXiv:2604.18373 (20 April 2026); Cherkes, Jones and Spatt, *Critical Finance Review* 15(3) (2026). Item-by-item sources, and the places not verified, are in BRIEF.md.

**Models.** Chapter 1 is Blanchard–Watson's rational bubble (the same setup as Chapter 10 of [[what-a-stock-is-worth#ch10|What a Stock Is Worth]]); Chapter 2 is the Harrison–Kreps two-state example (discount factor 0.75, same parameters as the QuantEcon lecture); Chapter 3 is the first-passage probability of a driftless Brownian motion between two boundaries, plus proportional redemptions and an optional convergence event; Chapter 4 is a linear short-squeeze feedback loop; Chapter 5 is the information cascade, with signals that cancel resolved by following one's own signal; Chapters 6 and 7 use the 1992 Tversky–Kahneman parameters; Chapter 8 is a simplified model of fundamental and momentum traders, not the SSW paper's model; Chapter 9 is the arithmetic of issuing shares at market prices. Everything is in models.js, and every number on the page is recomputed from the model by tests/models.cjs. This essay was written by AI (Claude) and is not investment advice.
:::
