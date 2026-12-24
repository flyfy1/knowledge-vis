---
lang: en
title: Why the Whole Market Runs Short of Cash When One Firm Fails: Repo, Fire Sales and Contagion · A Hands-On Essay
desc: No depositors queue, yet a run still happens. What are repo and haircuts? Why does everyone sell at once, even US Treasuries? Starting from a dealer's balance sheet, through the haircut spiral, leverage targets, common holdings, the 2022 UK pension margin spiral, the Eisenberg–Noe clearing network, Minsky's credit cycle and securitisation tranches, to the March 2020 dash for cash and non-bank finance in 2026. Eight models you can drag, eight diagrams.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.x: {v}×
u.bp: {v} bp
u.u: {v} units
u.of10: {v} / 10 banks
u.of5: {v} / 5 funds
u.none: none
:::

# Why the Whole Market Runs Short of Cash When One Firm Fails {#hero}

::: strings
kicker: Economics · Money and Banking · A hands-on essay
:::

No one queues at the counter, yet a run still happens;<br>when one firm loses money, in the end everyone runs short of cash together. {.sub}

In September 2008, when Lehman Brothers failed, most Americans had never dealt with it. In March 2020, US Treasuries, the safest asset in the world, fell in the same week that stocks crashed. In September 2022, a UK pension hedge meant to "reduce risk" nearly dragged the whole gilt market down with it. This essay uses twelve chapters and eight draggable models to answer one question: **by which routes does one institution's loss become a loss for the whole system?** There are three answers: the haircut on collateral when you borrow, the assets everyone holds in common, and the web of who owes whom. {.lead}

Why a single bank faces a run ([[why-banks-run#ch4|the two equilibria of Diamond–Dybvig]], [[why-banks-run#ch7|deposit insurance and the lender of last resort]]) is already explained in full in [[why-banks-run|Why Banks Run]], another essay on this site, so it is not repeated here; this essay picks up where that one stops. For a more introductory run model, see [[where-money-comes-from#ch3|Where Money Comes From, chapter 3]]. The models here are deliberately simple toys that show the mechanisms; real figures are dated and sourced. Nothing here is investment advice, and nothing here judges whether any existing institution is safe. {.note}

## A bank without deposits {#ch1}

::: strings
toc: A bank without deposits
:::

A bank's trouble can be put in three sentences: its liabilities can be withdrawn at any time, its assets take years to collect, and its own capital is thin. Replace "deposits" with "secured loans rolled over every day," and the same three sentences fit a whole group of institutions that are not called banks. {.law}

First, a recap of the conclusion of [[why-banks-run#ch1|Why Banks Run]]. A bank funds long-term loans with demand deposits, and its equity is only a few percent of its assets (the arithmetic of leverage is in [[why-banks-run#ch2|chapter 2 of that essay]]). If enough depositors come to withdraw at the same time, even a sound bank can fail. Society has built three lines of defence against this: deposit insurance, the central bank as lender of last resort, and capital rules.

Now take a different institution: a securities dealer on Wall Street. It also holds a large pile of assets, mainly bonds, and it also runs high leverage. But its money does not come from depositors. Each morning it borrows overnight from money market funds and corporate treasurers, rolling the loan the next day and pledging bonds as collateral. This kind of borrowing is called **repo** (repurchase agreement). The lender holds collateral, so no deposit insurance is needed. The dealer does not have deposit insurance either, and before 2008 it generally could not borrow directly from the central bank.

::: diagram dg-bs keys=dg.bs
cap: Figure 1. Balance sheets of a commercial bank and a securities dealer (schematic, not to scale). The two look almost alike: long-term assets and thin equity. The difference is on the right: the bank owes insured deposits, while the dealer owes overnight repo borrowing that must be re-secured with bonds every day.
aria: Two balance sheets side by side: on the left a bank, funded by deposits; on the right a dealer, funded by overnight repo
bank: Commercial bank
dealer: Securities dealer
loans: Loans and bonds
bonds: Bonds
dep: Deposits
depS: insured
repo: Overnight repo
repoS: secured by bonds
eq: Equity
hint1: Depositors may withdraw
hint2: Lenders may not roll over
:::

The dealer in this diagram is the protagonist of this essay. It has no depositors, so no one queues at its door. But it has to borrow again every morning: if a lender says "not lending today," or "post more collateral," the dealer must find cash that same day. The next three chapters look at this one institution first, then at how it passes its trouble on to others. {.take}

## Repo: a secured, discounted loan {#ch2}

::: strings
toc: Repo and the haircut
:::

Repo is cash borrowed against bonds. Against a bond worth 100, you can borrow only 100 minus the **haircut** h. The haircut sets the ceiling on leverage: at most 1/h times. {.law}

Imagine pawning a watch worth 10,000. The pawnshop will not give you 10,000; it gives you 7,000. The 3,000 is its margin: if you never come back to redeem the watch and it does not sell for a good price, the pawnshop does not lose. Repo is the same thing, except the collateral is a bond and the term is usually one night.

The dealer pledges a bond with a market price of 100 to a money market fund, agreeing to buy it back a day later at a slightly higher price; the difference is the interest. The fund does not lend the full 100. It subtracts a **haircut**. With a 2% haircut it lends {=ch2.cash2}; the remaining {=ch2.own2} must be put up from the dealer's own money.

::: diagram dg-repo keys=dg.repo
cap: Figure 2. The two legs of a repo (schematic). Today: the dealer hands over bonds worth 100 and receives cash net of the haircut. Tomorrow: the dealer repays the cash plus interest and takes back its bonds. If the lender does not roll over tomorrow, the dealer must either find another lender or sell the bonds.
aria: Schematic: top row, today the dealer gives bonds to a money fund and receives 98 in cash; bottom row, tomorrow the dealer repays and takes back the bonds
today: Today
tomorrow: Tomorrow
dealer: Dealer
mmf: Money fund
bond: Bond (market price 100)
cash: Cash 98 (after 2% haircut)
back: Repay 98 + interest
bondback: Bonds returned
:::

This is where the leverage ceiling comes from. Each 100 of bonds requires h × 100 of the dealer's own money, so with capital E it can hold at most E/h of bonds: leverage is at most 1/h. At a 2% haircut that is {=ch2.lev2} times; at 4% it is {=ch2.lev4} times; at a 50% haircut only {=ch2.lev50} times.

::: lab ch2-model
model.title: The higher the haircut, the less the same capital can support
model.how: Drag the haircut. The bar shows the cash you can borrow against a bond with a market price of 100 (cyan) and the part you must cover yourself (gold); the readout shows the most leverage you can add.
ctl.h: Haircut h
cv.aria: A bond worth 100, split into the cash you can borrow and the part you must cover yourself
cv.cash: Cash borrowed
cv.own: Covered by you
read.cash: Cash borrowed
read.own: Covered by you
read.lev: Maximum leverage 1/h
say.ok: At a haircut of {h}, a bond worth 100 supports {cash} of borrowing, and you cover {own}; each unit of your own capital supports at most <em>{lev}</em> of bonds.
:::

So the haircut looks like a technical detail, but it is in fact the master switch on how much this institution can borrow. Different collateral carries different haircuts: Treasuries lowest, corporate bonds higher, complex structured securities higher still. When lenders judge the risk has risen, they raise the haircut, or stop accepting a class of collateral altogether, which amounts to a haircut of 100%. {.take}

## When haircuts rise, it is a run {#ch3}

::: strings
toc: The haircut spiral
:::

When the haircut rises, the dealer can suddenly borrow less, so it must sell assets to repay. The more it sells, the lower the price; a thinner equity base then forces it to sell again. This is the liquidity spiral described by Brunnermeier and Pedersen. {.law}

Picture a dealer holding 100 bonds at 1 each, funded by repo borrowing of 98, with only 2 units of its own capital: exactly the ceiling a 2% haircut allows. One morning the lender raises the haircut to 4%. By the arithmetic of the last chapter, 2 units of capital can support only 50 units of bonds, so the dealer must sell half. If selling did not move prices, it would be finished after selling {=ch3.naive} units.

But selling that much at once pushes the price down. The model below assumes that each unit sold (1% of the position) lowers the price by b basis points (1 bp is 0.01%). As the price falls, the unsold bonds are marked down, equity shrinks, the position it can support gets smaller, and it must sell again.

::: diagram dg-loop keys=dg.loop
cap: Figure 3. Two spirals (schematic). The outer loop is the loss spiral: selling pushes the price down, losses are marked to market, equity thins, and more selling is forced. The inner loop is the margin spiral: price volatility rises, lenders raise the haircut, the same equity supports less, and more selling follows.
aria: Ring diagram: four boxes linked end to end, forced sale, price falls, losses marked to market, less can be borrowed; a smaller loop in the middle is labelled haircut rises
sell: Forced sale
price: Price falls
mtm: Losses marked to market, equity thins
less: Less can be borrowed
hc: Haircut rises
loss: Loss spiral
margin: Margin spiral
:::

::: lab ch3-model
model.title: From a 2% haircut, how much the dealer ends up selling
model.how: Default: the haircut rises to 4%, and each 1% of the position sold lowers the price by 2 bp. Bars show the cumulative units sold in each round; the gold line is remaining equity. First set the price impact to 0 to see the "sell half" case, then raise it; then drag the margin spiral so the haircut rises as the price falls.
ctl.h: New haircut
ctl.b: Price fall per 1% of position sold (bp)
ctl.mu: Margin spiral: haircut rise (points) per 1% price fall
cv.aria: Cumulative units sold in each round, and remaining equity
cv.x: Round →
cv.y: Cumulative units sold
cv.eq: Equity
leg.sold: Cumulative sales
leg.eq: Remaining equity (right axis, start 2)
leg.naive: Sales needed if prices did not move
read.sold: Finally sold
read.mult: times the "sell half" amount
read.drop: Price fell
read.eq: Remaining equity
say.ok: Haircut {h}: ignoring prices, only {naive} units would need selling; in practice <em>{sold}</em> were sold, the price fell {drop}, and the 2 units of capital are down to {eq}. The dealer survives, but everyone holding this bond has lost money at the new price.
say.fail: Price impact too large: even selling all 100 units would not repay the 98 borrowed. <em>The dealer is insolvent.</em> Note that this has nothing to do with how high the haircut goes; it depends only on how much the market can absorb.
:::

In the default setting (haircut 4%, and each 1% of the position sold lowers the price by 2 bp), the dealer ends up selling {=ch3.sold} units, {=ch3.mult} times the "sell half" amount; the price falls {=ch3.drop}%, and its 2 units of capital are down to {=ch3.eq}, almost half gone. Switch on the margin spiral (each 1% fall in price adds 1 point to the haircut), and the haircut ends at {=ch3.hEndMu}% and sales rise to {=ch3.soldMu} units.

The model also shows something easy to miss: whether the dealer fails completely does not depend on how high the haircut goes. As long as it has any equity, it can sell all its bonds; the real question is whether selling everything is enough to repay the debt. In this set-up, if the price impact exceeds about {=ch3.crit} bp per 1% of the position, selling everything still leaves a shortfall. The haircut decides how much the dealer has to **sell**; the depth of the market decides what is **left after the selling**.

Real haircuts do jump like this. Gorton and Metrick compiled haircuts in the US bilateral repo market in 2007–2008. Their haircut index (excluding Treasury collateral) went from almost zero in early 2007 to nearly 50% at the worst of the crisis in late 2008, and some collateral was simply no longer accepted. By this chapter's arithmetic, a 50% haircut means leverage of at most 2 times. They estimated that the repo market was perhaps $12 trillion at that time (with double counting), while total US bank assets were about $10 trillion. They called this a **repo run**: no one queued to withdraw; lenders simply raised haircuts.

The model's limits: one dealer, one bond, a fixed exponential price impact, and lenders whose behaviour is given. In a real margin spiral, haircuts are set by price volatility (chapter 8 computes this), so when volatility rises, everyone's haircut rises at once. Stablecoin reserves facing concentrated redemptions face the same forced-sale discounts; see [[what-makes-a-stablecoin-stable#ch5|chapter 5 of Stablecoins, CBDCs and New Kinds of Money]]. Forced sales of ordinary investors’ positions can chain in the same way; see [[how-leverage-cuts-both-ways#ch5|Leverage and Margin Calls Explained, chapter 5]]. {.take}

## Why institutions chase prices: leverage targets {#ch4}

::: strings
toc: Leverage targeting
:::

An institution that keeps its leverage at a fixed multiple buys when prices rise and sells when they fall. Its demand curve slopes upward, which amplifies price moves. {.law}

An ordinary buyer buys more the lower the price; that is a downward-sloping demand curve (see [[supply-demand|Supply & Demand · Where the Market Clears]]). An institution that targets leverage does the opposite. Suppose its leverage target is 5 times: 100 of assets against 20 of capital. If the assets rise 1%, it gains 1, its capital becomes 21, and at 5 times it should hold 105 of assets, so it buys another 4. When the assets fall 1%, everything reverses and it must sell. The change in assets equals leverage times the change in capital: ΔA = L·ΔE.

Adrian and Shin (2010) found, using data on US broker-dealers, that these institutions' leverage did not fall when assets rose; it rose with them. They levered up in good times and deleveraged in bad times. They called this the **procyclicality** of leverage.

Below, one asset has a "fundamental value" V that rises and then falls: it rises 1% a period for five periods, then falls 1% a period for five periods. Outside buyers trade by price, and each unit the institution buys pushes the price up a little (λ = 5% per unit). Compare three kinds of holders: one that sits still, one that keeps a fixed leverage, and one that keeps half its wealth in this asset and rebalances periodically.

::: lab ch4-model
model.title: Same fundamentals, three holders, three price paths
model.how: The grey dashed line is the fundamental value V; the three coloured lines are the prices when each kind of holder dominates the market. Drag the leverage multiple: the higher it is, the more the gold line rises and the harder it falls. Near 9×, the leveraged institution loses all its capital on the way down.
ctl.L: Leverage target L
cv.aria: Price path over eleven periods: fundamental value, and the prices for the three kinds of holders
cv.x: Period →
cv.y: Price
leg.v: Fundamental value V
leg.passive: Sit still
leg.target: Fixed leverage
leg.rebal: Half-and-half rebalancing
read.vup: Fundamental rise / fall
read.up: Fixed leverage: rise
read.fall: Fixed leverage: fall from peak
read.amp: Initial amplification
say.ok: The fundamental value rose {vup} and then fell {vfall}. At a fixed {L}× leverage, the price rose <em>{up}</em> and then fell <em>{fall}</em> from its peak; the half-and-half rebalancer actually made the swings a little smaller.
say.dead: At {L}× leverage the holder buys more as the price rises, and as it falls its capital is wiped out: <em>the leveraged institution is forced out of the market</em>, and the price falls {fall} from its peak.
:::

With the default 5× leverage, the fundamental value rose {=ch4.vup}% but the price rose {=ch4.up}%; from its peak, the fundamental value fell {=ch4.vfall}% and the price fell {=ch4.fall}%. The rebalancing holder goes the other way: up {=ch4.rup}%, down {=ch4.rfall}%, a little steadier than the fundamentals themselves.

Linearising the model gives the initial amplification: the price's elasticity to fundamentals is 1/(1 − g), where g = λ·(L − 1), which here is {=ch4.g}, an amplification of {=ch4.amp} times. This g is the **loop gain** of a feedback loop: each unit sold pushes the price down, which forces g new units to be sold. If g is below 1 the spiral converges; if g is close to 1, a small shock is amplified many times (for the general logic of feedback, see [[inverted-pendulum#step2|Feedback & Control · Why the Two-Wheeled Bot Never Falls]]). The haircut spiral in chapter 3 and the pension spiral in chapter 6 have a gain of the same shape: price impact × position × (leverage − 1). Note also that g changes with the position: when prices rise, leveraged institutions buy more, so the number of units they hold, q, grows, and the effective gain λ·q·(L − 1) grows with it. That is why, with 9× leverage, g starts at only 0.4 yet runs out of control after a few periods. {.take}

## Fire sales hit people who are not involved: common holdings {#ch5}

::: strings
toc: Common holdings
:::

Two institutions need no lending relationship at all. They only need to hold the same assets, and one's fire sale becomes the other's loss. The more alike the holdings, the wider the contagion. {.law}

In a car park, dozens of people own the same second-hand model. One of them needs cash urgently and offers his car at half price. Other people's cars have not changed at all, but the used-car platform's valuation drops following that one transaction. If their car-loan contracts say "top up the collateral if the valuation falls," and some cannot come up with the money, they too must sell, and the valuation falls another notch.

Greenwood, Landier and Thesmar (2015) wrote this mechanism as a very simple model. Each institution keeps its leverage by the rule of chapter 4; when it loses money, it sells its holdings in proportion; and each sale pushes prices down by a fixed proportion, so other institutions holding the same asset also lose money. The model below has 5 funds and 5 assets. Each fund has assets of 100 and leverage of 10×; in one round, 100 of each asset is sold and its price falls 10%. The **holdings overlap** ω is 0 when each fund holds only its own asset, and 100% when all five hold identical portfolios. The shock hits asset 1 only.

::: diagram dg-overlap keys=dg.overlap
cap: Figure 4. The two extremes of common holdings (schematic). Left: each fund holds only its own asset, so the fall in asset 1 hurts only fund 1. Right: each fund holds a little of everything; fund 1's fire sale pushes down every asset, and every fund loses money at market prices.
aria: Two network diagrams: on the left five funds each linked to one asset; on the right all five funds linked to all five assets
lo: Overlap 0: own assets
hi: High overlap: all alike
fund: Fund
asset: Asset
shock: Shock
:::

::: lab ch5-model
model.title: Asset 1 falls: how much the other funds lose
model.how: Default: overlap 50%, and asset 1 first falls 5%. Bars show each fund's remaining capital at the end (the dashed box is the starting 10); funds that are wiped out are shown in red. The readout shows how much the four untouched funds lost in total. Drag the overlap to 0, then raise it gradually.
ctl.w: Holdings overlap ω
ctl.f: Initial fall in asset 1
cv.aria: Remaining capital of the five funds at the end
cv.y: Remaining capital
cv.f: Fund {i}
leg.e: Remaining capital
leg.start: Start 10
read.e0: Fund 1's remaining capital
read.by: The other four lost in total
read.sales: Total sales
read.dead: Funds wiped out
say.iso: Overlap 0: asset 1's fall hurts only fund 1, which is left with {e0}; the other funds <em>lose nothing</em>. Total sales come to {sales}.
say.spread: Overlap {w}: fund 1 is left with {e0}, better than when each held its own; but the other four together lost <em>{by}</em>, and total sales come to {sales}. Diversification makes each firm safer, but it links the whole system together.
say.fail: {n} fund(s) lost all their capital, were forced to sell their entire holdings, and pushed prices down further.
:::

At the default settings with overlap 0, fund 1 is left with only {=ch5.e0iso} of capital and the other four are unharmed; total sales come to {=ch5.salesIso}. At 50% overlap, fund 1 is left with {=ch5.e0half}, much better; but the other four together lose {=ch5.byHalf}, each fund's capital falls from 10 to {=ch5.eByHalf}, and total sales rise to {=ch5.salesHalf}, {=ch5.salesRatio} times the original.

This is the two-sided nature of diversification. For a single fund, diversification lowers risk (see [[diversification|Diversification · Why Not Put All Eggs in One Basket]]). But when every fund diversifies in the same way, their holdings become identical, and one firm's trouble passes to all of them. Chapter 10 shows that in March 2020 even US Treasuries were sold, partly for this reason: when cash is needed, everyone sells the same thing that is easiest to sell. {.take}

## Hedges get margin-called too: the 2022 UK pensions {#ch6}

::: strings
toc: The 2022 UK pensions
:::

A hedge is safe when interest rates stay put, but when rates jump, it demands cash collateral immediately. Without cash, you sell bonds, and selling bonds pushes rates up further. {.law}

Many UK defined-benefit pensions must pay retirees decades from now, and these liabilities are very sensitive to interest rates. To make their assets move with the liabilities, they hold long-dated gilts through liability-driven investment (LDI) funds and add leverage with repo and interest rate swaps. When rates fall, this pays. When rates rise, bonds and swaps lose money on a mark-to-market basis, and counterparties demand more collateral at once. For the general logic of margin, see [[a-fair-price-for-a-bet#ch9|How Can a Bet on the Future Have a Fair Price?, chapter 9]]; for why long bonds are so sensitive to rates, see [[why-one-rate-moves-everything#ch2|Why One Central-Bank Rate Moves the Price of Everything, chapter 2]].

On 23 September 2022, the UK government announced a large tax-cutting "mini-budget." The Bank of England's Quarterly Bulletin of November 2023 reviewed what followed: over the three trading days to 28 September, the 30-year gilt yield rose 130 basis points, roughly three times the largest move in any comparable earlier period. LDI funds faced margin calls and could only sell gilts; the sales pushed yields higher, which the Bulletin called an "adverse feedback loop."

::: diagram dg-ldi keys=dg.ldi
cap: Figure 5. The LDI margin spiral (schematic). Yields rise, the leveraged gilt positions lose money, and collateral must be posted. The pension cannot top up in time, so the fund sells gilts, and yields rise again. The central bank's temporary purchases cut the loop from outside.
aria: Ring diagram: yields rise, position loses money, collateral call, gilts sold, linked end to end; an outside box labelled central bank temporary purchases points to the gilt sales
y: Yields rise
loss: Leveraged loss
call: Collateral call
sell: Gilts sold
cb: Central bank
cbs: Absorbs the selling
:::

::: lab ch6-model
model.title: How far a rate shock is amplified by the margin spiral
model.how: Default: yields first rise 50 bp; the fund is 3× leveraged with a 20-year duration; 20% of the loss is topped up in time by the pension, and the rest is met by selling gilts; each unit sold raises yields by 1 bp. Bars show the cumulative rise in yields each round. Turn on the central bank's temporary purchases to see the difference; drag leverage to 4× and the top-up share to 0, and the fund cannot survive.
ctl.shock: Initial yield shock
ctl.rho: Share of the loss topped up by pensions in time
ctl.L: Fund leverage
ctl.cb: Central bank temporary purchases
ctl.cap: Most the central bank absorbs per round (units)
cv.aria: Cumulative rise in yields after each round
cv.x: Round →
cv.y: Cumulative rise (bp)
leg.path: Cumulative yield rise
leg.shock: Initial shock
read.tot: Total rise at the end
read.amp: times the initial shock
read.nav: Fund NAV left
read.cb: Absorbed by the central bank
say.ok: An initial shock of {shock}, passing through margin calls and fire sales, pushes yields up <em>{tot}</em> in total, {amp} times the start; the fund's NAV falls from 100 to {nav}.
say.cb: The central bank absorbs up to {cap} units of selling per round: total yield rise <em>{tot}</em>, of which the central bank absorbs {cb}.
say.fail: The spiral is too strong: the fund's NAV is wiped out before the sales finish. <em>The fund fails</em>, and its remaining positions are forced to close.
:::

At the default settings, the initial 50 bp shock becomes {=ch6.tot} bp after successive rounds of margin calls and fire sales, {=ch6.amp} times the start; the first-round loop gain is {=ch6.g}. If pensions top up half the loss in time, the rise is only {=ch6.totRho}; if the central bank absorbs up to 10 units of selling per round, the rise is only {=ch6.totCb}. These parameters were picked to make the mechanism visible; they are not calibrated to any real market. The only real numbers are those below.

On 28 September, the Bank of England announced temporary purchases of long-dated gilts. According to its quarterly bulletin, from 28 September to 14 October it bought £19.3 billion in total (£12.1 billion of conventional gilts and £7.2 billion of index-linked gilts), and sold them all back to the market between 29 November 2022 and 12 January 2023. The bid-ask spread on 30-year gilts widened from about 0.5 bp on 22 September to 2.5 bp on 11 October. Afterwards, in March 2023, the Bank of England's Financial Policy Committee recommended (with a staff paper explaining it) that LDI funds should be resilient to a yield rise of at least about 250 bp as a floor in normal times; in December 2022 it had already asked the funds to keep the resilience they had reached by then, about 300 to 400 bp.

No institution in this case took a "high-risk bet." The pension was hedging, and it bought domestic government debt. The danger came from two things stacked together: leverage turned a margin call into a demand for cash immediately, and everyone was selling the same bonds at the same time. {.take}

## Who owes whom: a web {#ch7}

::: strings
toc: Who owes whom: the contagion network
:::

Banks lend to each other. If one cannot pay, its creditors receive less and may be unable to pay their own debts. This web of obligations spreads one firm's losses across others, and can carry them to everyone. {.law}

Eisenberg and Noe (2001) gave an exact algorithm for this. Each bank i owes others p̄ᵢ, split pro rata by Πᵢⱼ across its creditors. What it can actually pay, pᵢ, depends on its external assets eᵢ, plus what other banks actually pay it, minus the external senior debts vᵢ that must be repaid first:

pᵢ = min( p̄ᵢ , max( 0 , eᵢ + Σⱼ Πⱼᵢ·pⱼ − vᵢ ) ) {#eq1 .eq}

How much each bank pays depends on how much the others pay, so one must solve a fixed point: assume everyone pays in full, work out who cannot pay, substitute their actual payments back in, recompute, and repeat until nothing changes. This is repeated propagation of numbers over a directed graph (for the basic algorithms on graphs, see [[graph-algorithms|Graph Algorithms · Let Edges Lead]]). Eisenberg and Noe prove that such a clearing vector always exists and, under mild conditions, is unique; the senior outside debt vᵢ in the formula was added by Acemoglu and co-authors (below), who extended existence and generic uniqueness to that case.

::: diagram dg-net keys=dg.net
cap: Figure 6. Three networks (schematic). Ring: each bank owes only one other. Complete: each bank owes a little to every other. Two clusters: banks owe within their own cluster, with only a thin line between the clusters.
aria: Three small network diagrams: ten nodes in a ring linked only to neighbours; ten nodes all linked pairwise; two groups of five, each linked pairwise internally, with a thin line between the groups
ring: Ring
complete: Complete network
clusters: Two clusters
:::

Acemoglu, Ozdaglar and Tahbaz-Salehi (2015) used this framework to ask whether a system is more stable or more fragile the more densely its banks are connected. The model below follows their set-up: 10 banks, each owing 10 to other banks and 10 in external senior debt, with external assets exceeding external debt by 1 (that 1 is its cushion). The shock hits only the external assets of bank 1.

::: lab ch7-model
model.title: A shock hits one bank: how many others fall with it
model.how: Default: complete network, shock 6. Only bank 1 falls. Try the ring and the two clusters; then drag the shock to 12, and the ranking of the three networks reverses. The small chart below shows the number of banks that fall under each network at each shock size.
ctl.s: Shock to bank 1
ctl.net: Network
net.ring: Ring
net.complete: Complete
net.clusters: Two clusters
cv.aria: Network of ten banks; failures in red
cv2.aria: Horizontal axis shock size, vertical axis number of banks failing; three lines for the three networks
cv2.x: Shock →
cv2.y: Banks failing
leg.ok: Pays in full
leg.def: Fails
read.def: Banks that fail
read.short: Total interbank debt left unpaid
say.ok: Shock {s}, {net}: <em>{n}</em> banks fail, and interbank debts left unpaid total {short}.
:::

The model reproduces what their paper calls a "phase transition": below some size of shock, denser links make the system more stable; beyond it, the same dense links become the channel that spreads the shock. Another common name for this is "robust-yet-fragile." For small shocks (for example {=ch7.sSmall}), the complete network is the most stable: bank 1's loss is shared among nine banks, each receiving less than its cushion, and only {=ch7.cSmall} bank falls. In the ring, the whole loss is pushed onto the next bank, which passes it on one by one, and {=ch7.rSmall} banks fall. The two clusters see {=ch7.kSmall} fail. For large shocks (for example {=ch7.sBig}), the complete network is the most fragile: each bank receives losses larger than its cushion, and {=ch7.cBig} banks fall. The ring also sees {=ch7.rBig}. The two clusters are joined by a single thin line, and only the {=ch7.kBig} banks of one cluster fall. The two clusters are what the paper calls a weakly connected network: it proves that for large shocks the complete network and the ring are both the least stable, and a network whose clusters are only weakly linked is more stable than either. With these settings, the complete network jumps from one failure to total collapse once the shock exceeds {=ch7.cThr}, and the two-cluster network loses one whole cluster once the shock exceeds about {=ch7.kThr}.

So both "the tighter the links, the better" and "the tighter the links, the more dangerous" are true, depending on the size of the shock. In calm times, dense connections spread small losses thinly, and the system looks stable. When a big enough shock arrives, the same connections carry it to everyone. The Bank of England's Andrew Haldane made this point in his 2009 speech "Rethinking the financial network." For how the fall of one bank in Vienna reached New York in 1931, see [[what-caused-the-great-depression#ch6|What Caused the Great Depression?, chapter 6]]. {.take}

The model's limits: failure carries no extra cost here, whereas in reality bankruptcy shrinks asset values (Rogers and Veraart (2013) added this, and contagion becomes more severe). It also leaves out the fire sales of chapter 5. Putting networks and fire sales together is the main difficulty for regulators running system-wide stress tests.

## Calm breeds leverage: Minsky {#ch8}

::: strings
toc: Minsky and the credit cycle
:::

The longer the calm, the more borrowers dare to borrow and the more lenders dare to lend to them. Eventually many borrowers' cash flows only just cover interest, and some must roll over old debt to pay the interest. Then a single rate rise is enough. {.law}

The American economist Hyman Minsky sorted borrowers into three types. **Hedge** borrowers: annual cash flow covers both interest and principal. **Speculative** borrowers: cash flow covers only interest, and principal must be rolled over at maturity. **Ponzi** borrowers: cash flow cannot even cover interest, so they rely on rising asset prices or more borrowing. His "financial instability hypothesis" says that long calm moves an economy from being dominated by hedge borrowers toward being dominated by speculative and Ponzi ones (Minsky 1992 working paper).

Put in arithmetic: a borrower's debt is m times annual cash flow, the interest rate is r, and principal is repaid over T years. A hedge borrower requires r·m + m/T ≤ 1, that is, m ≤ 1/(r + 1/T). A speculative borrower requires r·m ≤ 1, that is, m ≤ 1/r. Anything beyond is Ponzi. Below, the m of these borrowers is assumed log-normally distributed, with a median of 3 at the start, rising 8% for each extra calm year, and a dispersion (log standard deviation) of 0.7.

::: lab ch8-model
model.title: Years of calm and the interest rate: which class borrowers fall into
model.how: Default: 10 years of calm, a 3% rate, principal repaid over 10 years. The curve is the distribution of borrowers' debt-to-cash-flow ratio; the three colours are the three classes. First drag the rate to 6%, then drag the calm years back to 0 and compare.
ctl.n: Years of calm
ctl.r: Interest rate
cv.aria: Distribution of borrowers' debt-to-cash-flow ratio, shaded in three segments for hedge, speculative and Ponzi
cv.x: Debt ÷ annual cash flow →
leg.h: Hedge
leg.s: Speculative
leg.p: Ponzi
read.med: Median debt / cash flow
read.h: Hedge
read.s: Speculative
read.p: Ponzi
say.ok: {n} years of calm, rate {r}: hedge {h}, speculative {s}, Ponzi <em>{p}</em>.
:::

At the default (10 years of calm, 3%), hedge borrowers are {=ch8.h}%, speculative {=ch8.s}%, and Ponzi {=ch8.p}%. Raise the rate to 6%, and hedge borrowers fall to {=ch8.h6}% while Ponzi borrowers rise to {=ch8.p6}%, {=ch8.pRatio} times the original. No one borrowed a cent more; the interest just got more expensive. With zero years of calm and a 3% rate, the hedge share would be {=ch8.h0}%.

Calm does not only make borrowers borrow more; it also makes lenders lend more to them. Back to chapter 3: repo haircuts are often set from the volatility of asset prices. One simplified method takes the 10-day, 99%-confidence value at risk, so the haircut h ≈ 2.33 × annual volatility × √(10/250). At 5% annual volatility, h is about {=ch8.h5}% and leverage is at most {=ch8.l5} times; at 20% volatility, h is about {=ch8.h20}% and leverage is at most {=ch8.l20} times. In years of low volatility the same rule automatically allows higher leverage. When a crisis hits, volatility jumps, haircuts jump with it, and everyone is asked to deleverage at once. Geanakoplos (2010) called this the **leverage cycle**. {.take}

## Securitisation: slicing the risk {#ch9}

::: strings
toc: Securitisation and tranches
:::

Pool thousands of loans and slice the pool into layers by who bears losses first. The bottom layer loses first; the top layer loses only when defaults are widespread. Tranching spreads out individual defaults, but it concentrates the common risk on the safest layer. {.law}

Before 2008, many US mortgages were packaged and sold by banks. The repayments from the pooled mortgages are paid out in order: first the top "senior" tranche, then the "mezzanine," and what remains goes to the "equity" tranche. Losses come in the opposite order: equity is hit first, and only when it is wiped out does the mezzanine take losses. The tranches below are defined by the pool's losses: 0–5% of losses fall on equity, 5–15% on mezzanine, and only losses above 15% reach the senior tranche.

::: diagram dg-tranche keys=dg.tranche
cap: Figure 7. A loan pool sliced into three tranches by order of loss (schematic). Cash flows pay from the top down; losses eat from the bottom up. The safety of the senior tranche depends on whether the loans in the pool default together.
aria: On the left a pool full of small squares; on the right three stacked bars: senior at the top, mezzanine in the middle, equity at the bottom; arrows show cash flowing down and losses rising up
pool: Loan pool
senior: Senior (15–100%)
mezz: Mezzanine (5–15%)
equity: Equity (0–5%)
cash: Cash flow pays the top first
loss: Losses eat the bottom first
:::

The key is whether the loans in the pool default together. In Vasicek's large-pool model, each loan defaults with probability p, but they all share one "economic conditions" factor, with correlation ρ. The loss given default is LGD, so the pool's average loss is p × LGD, which is also the source of the credit spread on bonds (see [[what-the-yield-curve-says#ch10|What the Yield Curve Says, chapter 10]]). When ρ is 0, the law of large numbers keeps the default rate nearly fixed at p. The larger ρ is, the more defaults arrive in clusters.

::: lab ch9-model
model.title: When default correlation changes, which layer's risk changes
model.how: Default: each loan has a 2% chance of defaulting, loses 60% when it does, and correlation is 10%. The curve is the probability that pool losses exceed a given level; the three colour bands are the three tranches. Drag correlation to 30% and watch how the probability of breaching the senior tranche changes.
ctl.rho: Default correlation ρ
ctl.p: Single-loan default probability
cv.aria: Probability that pool losses exceed each level on the horizontal axis; three bands on the axis correspond to the three tranches
cv.x: Pool loss →
cv.y: Probability of exceeding (log scale)
leg.e: Equity
leg.m: Mezzanine
leg.s: Senior
read.mean: Average pool loss
read.eq: Average loss, equity
read.mz: Average loss, mezzanine
read.snhit: Probability the senior tranche is breached
say.ok: Correlation {rho}: average pool loss {mean} (unchanged by correlation); equity loses on average {eq}, mezzanine {mz}, and the probability the senior tranche is breached is <em>{sn}</em>.
:::

At the default settings, the pool's average loss is {=ch9.mean}%, and it does not change with correlation. At 10% correlation, equity loses on average {=ch9.eq10}% of its principal, mezzanine {=ch9.mz10}%, and the probability of breaching the senior tranche is about {=ch9.sn10}%. Raise correlation to 30%: average equity loss actually falls to {=ch9.eq30}%, mezzanine rises to {=ch9.mz30}%, and the probability of breaching the senior tranche rises to {=ch9.sn30}%, {=ch9.snRatio} times the original.

This is what Coval, Jurek and Stafford (2009) meant: the highly rated parts of structured products are extremely sensitive to the assumption about whether defaults happen together, and that is exactly the hardest thing to estimate. A nationwide fall in house prices is a common shock that suddenly raises ρ, and diversification can do nothing about it. Once no one knows where the losses actually sit, trading stops. This is the **lemons** situation of [[when-buyers-cant-see-quality#ch3|When Buyers Can't See Quality, chapter 3]]: buyers cannot tell good from bad, so they bid only for the worst case. {.take}

These securities were in turn used as collateral for repo, which brings us back to chapter 3: in 2007 they became hard to value, haircuts rose, and some were no longer accepted. Institutions and arrangements that borrow short to lend long, without deposit insurance, are collectively called **shadow banking** by economists. [[why-banks-run#ch6|Chapter 6 of Why Banks Run]] describes what happened in 2008: in March Bear Stearns was acquired by JPMorgan; on 15 September Lehman Brothers filed for bankruptcy; the next day the Reserve Primary Fund, which held Lehman paper, fell below a $1 net asset value.

## March 2020: even Treasuries get sold {#ch10}

::: strings
toc: The 2020 dash for cash
:::

In March 2020, the COVID-19 pandemic made the whole world want cash at once. The easiest assets to sell were sold first, so US Treasuries, which should have risen in a crisis, fell too. The mechanisms of the earlier chapters all appeared within a single week. {.law}

He and Krishnamurthy, in an NBER Reporter overview, recorded an odd episode: from 9 to 18 March 2020 US stocks fell 19.3%, while the 10-year Treasury yield rose rather than fell, by about 60 basis points (holders of the 10-year Treasury lost about 4.9% over the period). In normal times, when stocks fall sharply, Treasuries are a safe haven and their prices should rise.

::: diagram dg-2020 keys=dg.2020
cap: Figure 8. Several streams of selling in March 2020 (schematic). Foreign holders needing dollars, redeeming funds and leveraged hedge funds facing margin calls all sell the easiest-to-sell Treasuries. The dealers' balance sheets are full, so the central bank became the buyer of last resort.
aria: Three boxes on the left: foreign holders, redeemed funds, leveraged basis trades; arrows point to the Treasury market and dealers in the centre; on the right a box shows the Federal Reserve buying
foreign: Foreign, needs dollars
funds: Redeemed funds
basis: Leveraged basis trades
market: Treasury market
market2: (dealers)
full: Balance sheets full
fed: Fed buys
:::

The BIS Bulletin of 2 April 2020 (Schrimpf, Shin and Sushko) noted that leveraged investors running relative-value trades in Treasuries were forced to deleverage in mid-March; that is the mechanism of chapter 4. The Financial Stability Board's *Holistic Review of the March Market Turmoil* of 17 November 2020 said that large sales by leveraged non-bank institutions and foreign holders exceeded the dealers' capacity to absorb them; that is the mechanism of chapter 5. Everyone sells the same asset at the same time, and even the deepest market cannot absorb it.

The Fed's response was to become a buyer and to relax rules. On 15 March it announced purchases of at least $500 billion of Treasuries and $200 billion of agency mortgage-backed securities; on 23 March it changed this to purchases "in the amounts needed." Garbade and Keane of the New York Fed counted that from 13 March to 31 July the Fed bought $1.77 trillion of Treasuries and $892 billion of agency MBS, with some days above $100 billion. On 1 April the Fed announced a temporary exclusion of Treasuries and reserves from the supplementary leverage ratio, running to 31 March 2021, so that banks could free up balance sheet to take on Treasuries. (For how a central bank buys assets at zero interest rates, see [[why-one-rate-moves-everything#ch10|Why One Central-Bank Rate Moves the Price of Everything, chapter 10]].)

This time no large institution failed, but the episode exposed something. Sales that used to be absorbed by banks and dealers now fall increasingly on institutions without deposit insurance and without direct access to the central bank, and in the end it is the central bank that absorbs them. Foreign holders sold Treasuries because they needed dollars; for what happens when a country lacks dollars while holding a fixed exchange rate, see [[what-sets-an-exchange-rate#ch8|chapter 8 of What Sets an Exchange Rate]]. The next chapter covers the latest developments. {.take}

## Where the frontier is (December 2026) {#ch11}

::: strings
toc: Where the frontier is
:::

Since 2008, banks have faced much stricter capital and liquidity requirements, and the centre of risk has moved outside the banking system, which regulators collectively call "non-bank financial intermediation." The questions now are how large their leverage is, how tightly they are tied to banks, and who steps in when things go wrong. {.law}

The discussion below is split into three groups: what has happened and can be checked; the results of putting the readings into this essay's model; and the judgements and disputes of regulators and researchers.

### Established: what happened and the published data {#h.est .sub3}

- <span class="tag h">Established</span> **The size of non-bank finance.** The Financial Stability Board's *Global Monitoring Report on Non-Bank Financial Intermediation 2025* (released 16 December 2025; 2024 data, 29 jurisdictions): non-bank financial assets were $256.8 trillion, 51% of global financial assets and the second-highest on record. In 2024 the non-bank part grew 9.4% and banks 4.7%. On the "narrow" measure (the part that may carry bank-like risks) the figure was $76.3 trillion, up 12%. The report also says the private-credit data have "severe limitations." {#e1}
- <span class="tag h">Established</span> **Hedge funds' holdings of US Treasuries hit a record.** Office of Financial Research blog of 19 August 2026 (Q4 2025 data): hedge funds held about $2.0 trillion of cash Treasuries, 7% of tradable Treasuries ($28.9 trillion), the highest share on record; short positions in Treasury futures were about $1.4 trillion. Outside estimates of the size of the cash–futures basis trade range from $350 billion to $1.5 trillion. {#e2}
- <span class="tag h">Established</span> **Banks and non-banks are tied together.** Federal Reserve *Financial Stability Report*, May 2026: hedge funds' gross leverage was close to the highest on record (Q3 2025 data); cash–futures basis trades had declined, but were "largely offset by other relative value trades, such as swap spread trades"; bank commitments to non-bank financial institutions reached $2.6 trillion in Q4 2025. {#e3}
- <span class="tag h">Established</span> **US Treasuries move to central clearing.** The SEC requires cash Treasury and repo transactions to be cleared through central counterparties. In February 2025 it postponed each compliance date by a year, to 31 December 2026 (cash) and 30 June 2027 (repo). How this will change the rhythm of margin calls is still being discussed by researchers and market participants; the "views" section below does not go into it. {#e4}
- <span class="tag h">Established</span> **Two events in March 2023.** On 10 March 2023 Silicon Valley Bank was closed; on 19 March UBS announced it would take over Credit Suisse, in a deal pushed by the Swiss finance ministry, FINMA and the Swiss National Bank. The transmission between the two is not in this essay's models; for how Silicon Valley Bank failed, see [[why-banks-run#ch5|chapter 5 of Why Banks Run]]. {#e5}
- <span class="tag h">Established</span> **Hedge funds' relative value trades in Treasuries.** A box in the BIS Quarterly Review of 8 December 2025, "Sizing up hedge funds' relative value trades in US Treasuries and interest rate swaps", estimates that, as of Q2 2025, most of hedge funds' short US Treasury exposure ($1.06 trillion) was in short Treasury futures tied to the cash-futures basis trade (two quarters before the OFR's Q4 2025 data above, and measured differently). The other big trade, the "swap spread trade", more than doubled, from $281 billion in Q1 2024 to $631 billion in Q2 2025, and drove most of the growth in US hedge funds' repo leverage in the year to mid-2025. This points the same way as the Fed's remark above that basis trades shrank and swap spread trades offset them (the two use data from different dates). {#e6}

### Demonstrated: putting the readings into this essay's model {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **What a 50% haircut means.** By the arithmetic of chapter 2, the nearly 50% haircut Gorton and Metrick recorded corresponds to at most {=ch2.lev50} times leverage; before the crisis, a haircut near zero barely limited leverage. Plugged into chapter 3's model, a haircut rising from 2% to 4% forces the dealer to sell more than half its position. {#d1}
- <span class="tag m">Demonstrated</span> **How big the LDI "buffer" is.** In chapter 6's model, a fund with 3× leverage and a 20-year duration loses {=ch6.bpLoss}% of its NAV for each 1 bp rise in yields, and its NAV goes to zero after a rise of about {=ch6.bpCap} bp, before counting the amplification of the spiral. To withstand the 250 bp the Bank of England suggested, at the same duration leverage cannot exceed about {=ch6.Lneed} times. Real funds differ in leverage and duration; this is an order of magnitude only. {#d2}

### Research and views {#h.claim .sub3}

- <span class="tag l">Regulators' view</span> **Hedge funds and synchronised deleveraging.** Chapter 2 of the IMF's *Global Financial Stability Report* of 13 October 2026 says hedge funds manage about $13 trillion of assets, more than three times the 2013 level, and that "leverage, crowded positions, and correlated investor redemptions can trigger synchronized deleveraging." This is a concern about the mechanisms of chapters 4 and 5, not a judgement about any particular institution. {#c1}
- <span class="tag l">Regulators' view</span> **Collective action amplifies shocks.** The Bank of England's report on its whole-system exploratory scenario exercise, published 29 November 2024, argues that each institution's reasonable response under stress adds up to amplify the initial shock (only the summary was read here). In December 2025 it launched a second exercise, focused on private markets. {#c2}
- <span class="tag l">Debate</span> **Should central banks keep a standing "market maker of last resort"?** In 2020 and 2022, central banks intervened temporarily by buying assets. Those in favour of a standing facility argue that a tool announced in advance can break a spiral earlier. Those against argue that it makes leveraged investors more confident in levering up, extending moral hazard beyond banks (for the general logic of moral hazard, see [[when-buyers-cant-see-quality#ch7|When Buyers Can't See Quality, chapter 7]]). The Bank of England's 2023 Quarterly Bulletin designed its purchases as temporary, capped and followed by resale, an attempt to balance the two. As of the writing of this essay, the question has no settled answer. {#c3}

The figures in this chapter are the most recent available on 2 December 2026; their sources are listed at the bottom of the page. "Demonstrated" only means the readings were placed in this essay's toy models. It is not a forecast, and it is not a judgement about any specific institution. {.take}

## Five questions to ask when you hear "the risk is under control" {#ch12}

::: strings
toc: Five questions to ask first
:::

Whether one institution's problems spread does not depend on how big it is. It depends on the five questions below. {.law}

{.qs}
- **How is its money borrowed?** Repo that must be rolled every day, and shares that can be redeemed at any time, can vanish overnight (chapters 1–2). {#q1}
- **Could the haircut or margin suddenly rise?** If the price of collateral falls and the requirement tightens, there is a spiral (chapters 3, 6, 8). {#q2}
- **Who else holds the same thing?** The more alike the holdings, the more one firm's fire sale turns into everyone's loss. When cash is needed, everyone sells the one that is easiest to sell (chapters 5, 10). {#q3}
- **Who owes whom?** A network spreads small losses thinly, and carries large losses outward (chapter 7). {#q4}
- **Has it been too calm lately?** Low volatility lets the same rules allow higher leverage. Calm itself is a signal that risk is building (chapter 8). {#q5}

Back to the opening question: no depositors queue, yet a run still happens, because a lender only has to raise the haircut and stop rolling over. One firm's losses become everyone's losses through three routes. Forced selling pushes down assets that many hold in common; leverage targets amplify price moves; and the web of who owes whom passes defaults along. These three routes are invisible in calm times, and can even make the system look safer. They open together only when a shock is big enough. {#sum .sum}

::: footer
**Sources.** Repo and haircuts: Gorton and Metrick, *Securitized Banking and the Run on Repo*, NBER Working Paper 15223 (2009), *Journal of Financial Economics* 104(3) (2012). UK LDI: Bank of England, *Quarterly Bulletin*, 20 November 2023, "Financial stability buy/sell tools: a gilt market case study"; Bank of England staff paper "LDI minimum resilience" (29 March 2023). March 2020: He and Krishnamurthy, *NBER Reporter* No. 3, 2020 (19 October 2020); Garbade and Keane, Federal Reserve Bank of New York, *Liberty Street Economics* (20 August 2020); Federal Reserve statements of 15 and 23 March 2020 and the press release of 1 April 2020 on the supplementary leverage ratio; Schrimpf, Shin and Sushko, *BIS Bulletin* No. 2 (2 April 2020); Financial Stability Board, *Holistic Review of the March Market Turmoil* (17 November 2020). Frontier: Financial Stability Board, *Global Monitoring Report on Non-Bank Financial Intermediation 2025* (16 December 2025); OFR blog, Berg and Stemp (19 August 2026); Federal Reserve, *Financial Stability Report* (May 2026); BIS, *BIS Quarterly Review*, December 2025, box "Sizing up hedge funds' relative value trades in US Treasuries and interest rate swaps" (8 December 2025); IMF, *Global Financial Stability Report* (13 October 2026); SEC Treasury clearing implementation page; Bank of England System-Wide Exploratory Scenario (SWES) final report (29 November 2024). Theory: Eisenberg and Noe (2001), *Management Science* 47(2); Acemoglu, Ozdaglar and Tahbaz-Salehi (2015), *American Economic Review* 105(2); Adrian and Shin (2010), *Journal of Financial Intermediation* 19(3); Brunnermeier and Pedersen (2009), *Review of Financial Studies* 22(6); Greenwood, Landier and Thesmar (2015), *Journal of Financial Economics* 115(3); Coval, Jurek and Stafford (2009), *Journal of Economic Perspectives* 23(1); Rogers and Veraart (2013), *Management Science* 59(4); Geanakoplos (2010), *NBER Macroeconomics Annual* 24; Minsky (May 1992), Levy Institute Working Paper 74; Vasicek (2002), *Risk*; Haldane (speech, 28 April 2009), "Rethinking the financial network." For item-by-item sources and what was not verified, see BRIEF.md.

**Models.** Chapters 2–3: one dealer, one bond, exponential price impact, and a margin spiral in which the haircut rises linearly with the price. Chapter 4: an Adrian–Shin-style leverage target, with the price set by a log-linear external demand. Chapter 5: Greenwood–Landier–Thesmar-style common holdings. Chapter 6: a stylised LDI margin spiral, not calibrated. Chapter 7: Eisenberg–Noe clearing, with the network taken from Acemoglu–Ozdaglar–Tahbaz-Salehi. Chapter 8: Minsky's three-way classification on a log-normal distribution. Chapter 9: Vasicek's large-pool model. All of it is in models.js, and every number on the page is recomputed from the model by tests/models.cjs. This essay was written by AI (Claude) and is not investment advice.
:::
