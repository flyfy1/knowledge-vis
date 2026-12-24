---
lang: en
title: How the Stock Market Works: Order Books and the Bid–Ask Spread
desc: Who sells you the stock when you press Buy, and who sets the price? Order books, spreads, auctions, market makers, T+1 settlement and the flash crash.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.sh: {v} shares
u.bp: {v} basis points
u.day: {v} days
u.none: none
:::

# How the Stock Market Works: Order Books and the Bid–Ask Spread {#hero}

::: strings
kicker: Investment · Basics · A hands-on essay
:::

When I press Buy, who sells me the stock, and who set the price? {.sub}

The seller is someone who had already posted a price and was waiting, or a firm that quotes prices for a living. No one person decides the price. An exchange lines up every waiting bid and offer in a table called the **order book**, and your order trades with the best one there when it arrives. Between the highest price a buyer will pay and the lowest a seller will take there is always a gap, the **bid–ask spread**. It is what you pay for trading right now. {.lead}

This essay explains a mechanism and is **not investment advice**. It does not encourage trading, call any order type “best”, or recommend a broker or product. Prices in the labs are invented; historical figures come with a source and a year. Rules differ between markets and change often, so those quoted here are as found on 24 December 2026. Written by an AI. {.note}

## What is the bid–ask spread? Start with two people and one price {#ch1}

::: strings
toc: What the spread is
:::

A market has two prices at once: what someone will pay, and what someone will accept. Only when they meet is there a third, the price of the trade. {.law}

Ann wants to sell an old bicycle and will not take less than 300 yuan. Ben wants one and will not go above 280. Both are serious, yet nothing happens, because 20 yuan stands between them. For a trade, one of them has to give way, or somebody new has to turn up.

Stocks work the same way with more people. The most that any waiting buyer offers is the **bid**. The least that any waiting seller asks is the **ask**. The difference is the bid–ask spread. The number halfway between is the **midpoint**. It is often quoted as “the price”, though there may be nobody willing to trade there.

::: diagram dg-gap keys=dg.gap
cap: Figure 1. One gap, two prices (invented). Anyone in a hurry to buy pays the price on the right; anyone in a hurry to sell gets the one on the left.
aria: A price axis with the bid of 9.99 on the left, the ask of 10.01 on the right and the midpoint of 10.00 between them
bid: bid
ask: ask
mid: midpoint
spr: spread 0.02
buyers: waiting to buy
sellers: waiting to sell
:::

Say the bid is 9.99 yuan and the ask is 10.01. You buy, regret it at once and sell: you paid 10.01 and got 9.99. The market has not moved, and you are down 0.02 a share, about {=ch1.spr}.

How narrow a spread can get also depends on the **tick size**, the smallest step allowed between quoted prices. Under the Shanghai Stock Exchange’s 2026 rules it is 0.01 yuan for mainland (A) shares. One tick is {=ch1.low} of a 3-yuan stock, but only {=ch1.high} of a 100-yuan stock.

“The price of a stock” is really shorthand. The number in the news is usually the last trade, which has already happened. It is not a price you are sure to get next. How supply and demand fix an equilibrium price is covered in [[supply-demand#step0|Supply & Demand]]. In a shop the seller posts one price and buyers take it or leave; see [[how-prices-are-chosen#ch1|chapter 1 of How Do Companies Set Prices?]] This essay asks how one actual trade happens when both sides can name prices and nobody announces the equilibrium. {.take}

## How do you read an order book? Best price first, then first come {#ch2}

::: strings
toc: How to read an order book
:::

The better price goes first; at the same price, the earlier order goes first. {.law}

An **order** says whether to buy or sell, how many shares, and the worst price you will accept. An order with such a price is a **limit order**. If nobody will meet it yet, it does not vanish. It stays and queues. Stack the waiting orders by price and you have the order book.

::: diagram dg-book keys=dg.book
cap: Figure 2. An invented order book, which is also where the lab in chapter 3 begins. A longer bar means more shares waiting at that price.
aria: An order book with five sell levels from 10.01 to 10.05 and five buy levels from 9.99 to 9.95, each with its number of shares
sell: waiting to sell
buy: waiting to buy
qty: shares
gap: the spread: nobody here
:::

Read it from the middle outwards. Sellers are red, and the lowest is first in line. Buyers are blue, and the highest is first in line. Each price is a level, and the number of shares waiting there is its **depth**.

::: diagram dg-queue keys=dg.queue
cap: Figure 3. The queue at a single price (invented). An order to sell 300 shares fills the earliest buyer first, then the next. Someone bidding a tick lower waits, however early they came.
aria: Three buyers queue at 9.99. The first 200 shares fill completely, the second 200 fill by half, and the third buyer and one at 9.98 go on waiting
in: sell 300
p1: 1st · 200
p2: 2nd · 200
p3: 3rd · 100
low: came earlier, bids 9.98
full: 200 filled
half: 100 filled
wait: still waiting
:::

The trading rules of Shanghai and Shenzhen (both revised in 2026 and in force since 6 July) each say price first, then time, with time measured by when the exchange’s computer receives the order. When a new order meets one that is already waiting, they trade at **the waiting order’s price**. If someone is offering at 10.01 and you bid 10.05, you pay 10.01. Once matched, the trade stands, and neither side can back out.

So whoever posts an order first makes a promise that anyone may collect on, and whoever comes later chooses the moment. That will matter a great deal in chapter 6.

The book does not show every intention. Many people have a price in mind and never post it. Some markets allow hidden orders. And a posted order can be withdrawn at any moment. {.take}

## Market order vs limit order: what is the difference? {#ch3}

::: strings
toc: Market and limit orders
:::

A market order insists on trading and leaves the price to the market. A limit order insists on the price and leaves the trade to luck. {.law}

A **market order** names no price: it takes what is there. It starts with the best level and, if that is not enough, moves on to the next. Traders call this walking the book.

Try it on Figure 2 with a market order for 1,000 shares. It takes 300 at 10.01, then 500 at 10.02, and the last 200 at 10.03. The average is {=ch3.avg} yuan, or {=ch3.over} yuan more in total than at the midpoint. The ask on the screen said 10.01, but only 300 shares were on offer there.

::: diagram dg-walk keys=dg.walk
cap: Figure 4. A market order for 1,000 shares goes through three levels. The solid parts have traded. The ask moves from 10.01 to {=ch3.newask} and the spread widens from 0.02 to {=ch3.newspr}. Bars are drawn in proportion to the shares.
aria: Three sell levels: all 300 shares at 10.01 and all 500 at 10.02 are taken, and 200 of the 400 at 10.03
avg: average
left: left
:::

::: lab ch3-model
model.title: Send an order into the book
model.how: The book opens as in Figure 2. Pick a size and send a market order to see how many levels it takes. Or post a limit order, let the others act, and watch the shares ahead of you shrink. The others act at random and have no opinions. Prices and sizes are invented.
ctl.q: Shares
ctl.p: Limit price
btn.mb: Market buy
btn.ms: Market sell
btn.lb: Limit buy
btn.ls: Limit sell
btn.go: Others act 10 times
btn.re: Start again
cv.aria: The order book: sell orders in the upper half, buy orders in the lower half, your own orders in gold
cv.none: No orders on this side
read.b: Bid
read.a: Ask
read.s: Spread
read.l: Last trade
read.v: Average of your last order
read.h: Shares ahead of you
say.start: You have no order yet. Try a market buy of 1,000 shares and compare it with the average worked out above.
say.fill: All {q} shares filled at an average of {v}. The worst level reached was {w}.
say.void: This side held only {g} shares. All of them filled, at an average of {v}. The other {l} found nobody and are cancelled in this lab.
say.rest: Nothing traded yet. {q} shares are waiting at {p}, with {h} ahead of them.
say.part: {g} shares filled at once, at an average of {v}. The other {l} are waiting at {p}.
say.flow: The others acted 10 times. Your order is still waiting, with {h} shares ahead of it.
say.idle: The others acted 10 times. The spread is now {s}.
say.hit: Your turn came: {g} shares of your waiting order have just traded. You chose the price; somebody else chose the time.
:::

A limit order can look like a free lunch, because you name the price. The cost hides in two places. You may never trade. And when you do, the timing is often unlucky. If you are bidding 9.99 when bad news arrives, those rushing to sell will sell to you first. Your order fills just as the price is on its way down.

“Market order” does not mean quite the same thing everywhere. Shanghai’s 2026 rules list several kinds; one, for example, takes only the best five levels and cancels the rest or turns it into a limit order. A market order there must also carry a protective limit that it cannot trade beyond, and it can be used only while orders are being matched one by one as they arrive (chapter 5). During continuous trading, a limit order to buy a main-board share may not be set far above the ask either: no more than 2% or ten ticks, whichever is wider.

The people in this lab order at random. They read no news and do not second-guess each other, and there are no fees or daily price limits. It shows how the queue works and cannot predict a price. {.take}

## Why do large orders move the price? {#ch4}

::: strings
toc: How large orders move prices
:::

Four times the shares push the price only about twice as far. This square-root rule is rough, yet it turns up in many markets. {.law}

A fund may want to buy a tenth of everything that trades in a stock in a day. The book never holds that many shares at one moment. So the large order is cut into many small ones and fed in over hours. However careful the buyer is, the price still tends to rise. This is **price impact**.

A 2011 paper by Tóth and others writes the empirical rule as a formula:

impact ≈ Y × daily volatility × √(order ÷ daily volume)  (Y is about 1) {#eq .formula}

**Daily volatility** is the typical size of a day’s move (see [[what-volatility-is]]). Take 2%. Buying 1% of the day’s volume pushes the price by about {=ch4.s1}; buying 4% pushes it by about {=ch4.s4}. A 2025 manuscript by Sato and Kanazawa, of which I read only the opening pages, tested the rule on eight years of Tokyo Stock Exchange data and reports a power close to one half for every actively traded stock.

If buying fast costs more, why not take a week? Because the price drifts by itself while you wait. In 2005 Almgren and co-authors used the US trading records of one large institution to split the cost in two. **Permanent impact** stays after you finish. **Temporary impact** is the premium for hurry. The lab uses their formula.

::: lab ch4-model
model.title: Buy quickly or slowly?
model.how: The formula and coefficients come from Almgren and co-authors’ 2005 paper, and the default is its IBM example. Change the order size, the time taken and the volatility. The gold line is the average extra cost; the dashed blue line is how far the price may wander meanwhile. One basis point is 0.01%.
ctl.x: Order ÷ daily volume
ctl.t: Time taken (1 = a trading day)
ctl.s: Daily volatility
cv.x: time taken (days) →
cv.y: ↑ basis points
cv.cost: impact cost
cv.risk: price drift
cv.aria: Two curves: the longer the order takes, the lower the impact cost and the wider the drift in the price
read.j: Average extra paid
read.p: of which half the permanent impact
read.k: of which temporary impact
read.r: Drift while waiting (1 standard deviation)
say.ok: Spread over {t}, the order pays {j} basis points extra on average, about {m} yuan per 10,000. Meanwhile the price may wander {r} basis points either way.
say.fast: That is {o} of everything traded in that time, which is a hurry: {j} basis points extra, but only {r} of drift.
say.over: The whole market does not trade that much in that time (you would need {o} of it). The formula still returns a number, but outside the range where it means anything.
:::

This matches Table 3 of the paper: buying 10% of a day’s volume in IBM over 0.1, 0.2 and 0.5 days costs {=ch4.c1}, {=ch4.c2} and {=ch4.c5} basis points on average. Between the first and the last, the price drift grows from {=ch4.r1} to {=ch4.r5} basis points. Fast is dear for certain; slow is cheap but uncertain. No single balance between the two is right for everyone.

For a few hundred shares of a busy stock, the impact is too small to see. A stock that trades a few times a day is another matter. The lab also simplifies twice: how briskly the shares change hands is fixed at IBM’s value, and the drift line is this page’s own calculation for steady buying in a randomly moving price, not the paper’s. These coefficients come from large US orders early this century and cannot be carried over to a particular stock today. Whether the square root really is universal is a question for chapter 11. {.take}

## How are opening and closing prices set? Call auctions {#ch5}

::: strings
toc: Auctions and market rules
:::

Collect orders first, then match them all at one moment and one price: the price at which the most shares trade. {.law}

So far we have looked at **continuous trading**, where each order is matched as it arrives. The open poses a problem. A whole night of news and orders has piled up, and the first order that happens to arrive should not decide the price. So many exchanges open and close with a **call auction**.

::: diagram dg-auction keys=dg.auction
cap: Figure 5. A small call auction (invented). Blue: the total number of shares people would buy at each price, fewer as the price rises. Red: the total they would sell, more as it rises. The smaller of the two is what can trade, and it is largest at {=ch5.p}: {=ch5.v} shares.
aria: Two step lines: cumulative buying falls as the price rises, cumulative selling grows, and they cross near 10.00
buy: would buy
sell: would sell
x: price
hit: auction price
:::

At {=ch5.p} there are {=ch5.d} shares wanted and {=ch5.s} on offer. {=ch5.v} trade, and {=ch5.left} of the buy orders miss out. Even the buyer who offered 10.03 pays {=ch5.p}.

::: lab ch5-model
model.title: A call auction under Shanghai’s rule
model.how: Worked out by rule 3.5.2 of the Shanghai Stock Exchange’s 2026 trading rules. It opens with the invented orders of Figure 5. Add one of your own, which arrives last, and see whether it changes the price and whether you are reached. The button brings a new set of orders.
ctl.side: Your side
side.B: Buy
side.S: Sell
ctl.p: Your price
ctl.q: Your shares
btn.new: New orders
cv.x: price →
cv.y: ↑ total shares
cv.buy: would buy
cv.sell: would sell
cv.aria: Step lines of cumulative buying and selling, with a vertical line at the auction price
read.p: Auction price
read.v: Shares traded
read.g: Not reached at that price
read.y: You traded
say.zero: You have no order in. The price is {p} and {v} shares trade.
say.all: The price is {p}. All {q} of your shares trade, at {p} and not at your {l}.
say.some: The price is {p}. Only {f} of your {q} shares trade, because at the same price earlier orders come first.
say.no: The price is {p}. Your {l} does not reach it, so nothing trades.
say.last: The price is {p}. Your price is good enough, but those ahead of you have used up the other side.
say.nil: The highest bid is below the lowest offer, so not one share can trade.
:::

Sometimes several prices give the same largest volume, and the rules then narrow the choice step by step. Both Shanghai and Shenzhen first require that every order with a better price is filled, and that exactly at the price at least one side, buyers or sellers, is filled completely. If several prices still remain, the one that leaves the fewest shares unfilled wins. Only after that do the two part ways. Shanghai takes the **middle price**. Shenzhen takes the price nearest the previous close at the open, and the one nearest the last trade at the close.

Suppose one person bids 10.02 for 500 shares and another offers 500 at 9.98. Shanghai gets {=ch5.tie}. At Shenzhen’s open, if the previous close was 9.90, the answer is 9.98. The same orders under two rule books give two prices. Shanghai’s text does not say how to find the middle when more than two prices tie. The lab goes halfway between the lowest and the highest, which is this page’s reading.

Nor is this the auction of a single object described in [[auction-basics|Vickrey Auction Explained]]. There, in the second-price format, the winner pays the second-highest bid. Here many buyers and many sellers take part together, and all trade at one price.

### Market rules, as found on 24 December 2026 {#h.rules .sub3}

- **Shanghai (trading rules revised 2026, in force from 6 July).** Opening auction 9:15–9:25; continuous trading 9:30–11:30 and 13:00–14:57; closing auction 14:57–15:00. No cancelling at 9:20–9:25 or 14:57–15:00. A shares are bought in multiples of 100; on the STAR Market an order is at least 200. Main-board prices may move at most 10% a day from the previous close, STAR 20%. For main-board shares under a risk warning (“ST” in the name) the limit was 5% and has also been 10% since 6 July. Newly listed shares have no limit for their first five trading days. From 15:05 to 15:30, A shares can still be traded at the day’s closing price. {#r.sh}
- **Shenzhen (trading rules revised 2026, in force from 6 July).** The same hours and the same bans on cancelling, and buying in multiples of 100. The daily limit is 10% on the main board, ST shares included, and 20% on ChiNext. New listings and trading after the close work as in Shanghai. {#r.sz}
- **Beijing.** The daily limit is 30%. A notice reposted in July 2026 on the website of the securities regulator’s Shanghai office says that it stays at 30% for risk-warning shares too. I could not open the exchange’s own rules, so no others are listed here. {#r.bj}
- **Hong Kong.** Pre-opening session 9:00–9:30; continuous trading 9:30–12:00 and 13:00–16:00; a closing auction from 16:00 that ends at random between 16:08 and 16:10. The tick depends on the price: HK$0.01 between HK$10 and HK$20. Each company sets its own lot size, and from 2 July 2026 these are moving in phases to eight standard sizes. I found no daily price limit. Index constituents have a volatility control: a move of 10%, 15% or 20%, depending on the class of stock, against the price five minutes earlier starts a five-minute cooling-off. {#r.hk}
- **New York Stock Exchange.** Opening auction at 9:30 and closing auction at 16:00 Eastern time, with the core session between them. Its sister exchange NYSE Arca also has early, late and overnight sessions. {#r.ny}
- **Nasdaq.** An opening and a closing “cross”, at 9:30 and 16:00, bring auction orders and the continuous book together at a single price. Rule 4754 sets out how the closing price is chosen: the most shares traded; if tied, the fewest closing orders left unmatched; if still tied, the entered price at which shares remain unfilled; and last, the price nearest the midpoint of bid and ask. This follows the rule as quoted in the Federal Register in March 2021. I could not open the current rule book. {#r.nq}
- **United States as a whole.** Single stocks have price bands that follow the average price of the previous five minutes and are not fixed for the day. For S&P 500 and Russell 1000 stocks above 3 dollars the band is 5% either side, doubled in the last 25 minutes. A fall in the S&P 500 of 7%, 13% or 20% from the previous close triggers a market-wide circuit breaker. {#r.us}

A price limit does not cancel bad news. It postpones the trades. China suspended its index circuit breaker from 8 January 2016, after it had been triggered twice. The securities regulator said then that the breaker was not the main cause of the fall but had a “magnet effect”: the nearer the trigger, the more eagerly some people sold ahead of it, which pushed the price there. {.take}

## What does a market maker do, and why is there a spread? {#ch6}

::: strings
toc: Market makers and the spread
:::

The spread is an insurance premium. Whoever trades with you cannot tell what you know, so they charge everyone a little more. {.law}

It would be a rare coincidence if someone wanted to sell exactly as many shares as you want, exactly when you want them. A **market maker** fills the gap: it quotes a price to buy and a slightly higher price to sell, and does not wait for coincidences. The spread is its income.

That income has three things to pay for. One is ordinary running costs, machines and people. Another is stock on the shelf, which may lose value. The third is the interesting one: **the other side may know more**. A 2021 report by staff of the US Securities and Exchange Commission (SEC) describes the spread as compensation to market makers for the risk that prices move against them.

Imagine you run a stall that buys and sells sealed boxes. What is inside is worth 101 yuan or 99, with equal chances. You buy at 99.80 and sell at 100.20. Most customers simply want to buy or to sell, and you make 0.20 on average each time. But a few have looked inside. They buy only when the box is worth 101 and sell only when it is worth 99. Each of them costs you 0.80.

::: lab ch6-model
model.title: You are the market maker
model.how: Each customer brings a new invented stock worth 101 or 99, with equal chances. Set the share of customers who know which, then how far from 100 you quote. The chart adds up gains and losses over 1,000 customers. They are random but repeatable.
ctl.mu: Customers who know
ctl.h: Your quote’s distance from 100
btn.new: New customers
cv.x: customers →
cv.y: ↑ running total (yuan)
cv.aria: Three lines: gains from customers who do not know, losses to those who do, and the total
leg.u: do not know
leg.i: know
leg.t: total
read.q: Your quotes
read.u: Gained from those who do not know
read.i: Lost to those who do
read.t: Total
read.be: Distance that breaks even
say.low: Too close. Each customer costs you {e} yuan on average: what you make on the ordinary ones does not cover what the informed ones take.
say.even: Exactly at break-even. On average you make nothing and lose nothing. After 1,000 customers a total about {d} yuan away from zero is ordinary luck.
say.high: Each customer earns you {e} yuan on average. In a real market another market maker would quote closer and take the business.
say.shut: So far out that those who know stay away too. Ordinary customers would also leave if they could. In this model they trade anyway, which is not realistic.
:::

Break-even is exactly the share who know times 1 yuan: with the default 20%, a distance of 0.20. This is **adverse selection**. If you cannot tell customers apart, the cost of the bad ones is spread over all of them. The same reasoning for used cars is in [[when-buyers-cant-see-quality#ch3|chapter 3 of When Buyers Can’t See Quality]]. The economists Glosten and Milgrom explained the spread this way in 1985, and the SEC staff report above cites them. I have not read their paper. The formula is checked against lecture notes from the University at Buffalo: with a value of 0 or 1 and half the customers informed, the bid is {=ch6.bid} and the ask is {=ch6.ask}.

There is a further twist. Suppose the box stays the same and someone has just bought at {=ch6.a}. You should wonder whether they know something. By [[bayes-updating|Bayesian updating]], the chance that it is worth 101 rises from 50% to {=ch6.up}, and your next quotes become {=ch6.b2} and {=ch6.a2}. There has been no news, only a trade, and still the price has moved. This is how private knowledge leaks into a public price. Why somebody has to be paid to go and find out is the subject of [[index-or-active#ch8|chapter 8 of Index Funds vs. Active Management]].

::: diagram dg-learn keys=dg.learn
cap: Figure 6. After one purchase (invented, with 20% of customers informed). Without any news, bid and ask both move up. Drawn to scale.
aria: Two price axes. Before: bid 99.80, ask 100.20. After someone buys: bid 100.00, ask 100.38
t0: before
t1: after someone buys
bid: bid
ask: ask
:::

A market maker need not be a firm. Post a limit order and you do the same job: you give others a price they can take whenever they like, and you risk being taken by someone who knows more. The rules of Shanghai’s STAR Market and Shenzhen’s ChiNext also allow appointed market makers. {.take}

## Where does your order go? Dark pools and payment for order flow {#ch7}

::: strings
toc: Where your order goes
:::

In the United States one stock trades in many places at once, and your broker decides where your order goes. {.law}

This chapter is about the United States, where both the scattering of orders and the argument over it are easiest to see. Your order goes to a broker, and the broker picks a destination:

- **An exchange.** Eighteen were operating in December 2026, with order books on public display. {#v.ex}
- **A dark pool.** A kind of alternative trading system that matches buyers and sellers without displaying quotes. Large orders hide there so as not to alarm others (chapter 4). {#v.dark}
- **A wholesaler.** A large market maker that fills individual investors’ orders from its own account, away from any exchange. {#v.wh}

::: diagram dg-route keys=dg.route
cap: Figure 7. Routes a US retail order may take (schematic). The dashed line is money that wholesalers pay to some brokers.
aria: A flow chart from you to your broker, and on to an exchange, a dark pool or a wholesaler, with a dashed payment line from the wholesaler back to the broker
you: you
bro: broker
ex: exchange
dark: dark pool
wh: wholesaler
exn: quotes shown
darkn: quotes hidden
whn: is the other side
pay: payment for order flow
:::

A rule document that the SEC published on 23 December 2026 cites data to August 2026: 52.2% of the volume in Nasdaq-listed stocks and 47% in NYSE-listed stocks traded away from exchanges.

Why would a wholesaler want the orders of small investors? Chapter 6 suggests one reason. If those orders seldom carry private knowledge, they are safer to trade with. Safe business can be quoted a narrower spread, and is worth paying to attract. When a wholesaler pays a broker for orders, it is called **payment for order flow** (PFOF).

- **The case for it.** The SEC’s June 2026 proposal cites a study by Dyhrberg and co-authors of retail orders that could trade at once. Wholesalers filled 82% of the shares at better than the national best quote, and 95% at that quote or better. The **national best bid and offer** takes the best bid and the best ask from all the exchanges. {#p.for}
- **The case against it.** A broker who is paid for orders has a conflict of interest with its customers. SEC staff also noted in 2021 that the national best quote leaves out very small orders and hidden ones, so measuring “improvement” against it can overstate the gain. {#p.against}
- **Measurements.** Schwarz and co-authors (2025, abstract only) placed about 85,000 market orders at the same moments in different accounts. The average round trip cost anywhere from 0.07% to 0.46%, and payment for order flow did not explain the differences. Ernst and Spatt (2022, abstract only) find the payments small in stocks but large in options, where market makers who pay also give worse prices. {#p.data}

Different places have answered differently. European Union law (MiFIR, Article 39a) bans the payment, with an exemption for member states where it already existed that ran until 30 June 2026. The United States allows it, with disclosure, under a duty of **best execution**: brokers must seek the most favourable terms reasonably available for the customer.

The rules are still moving. Since 2005 the United States has had an **order protection rule**, which says, roughly, that a trade may not go through at a worse price while a better public quote stands elsewhere. On 18 December 2026 the SEC adopted a final rule that rescinds it from 21 June 2027, along with a companion rule against quotes that match or cross those of another market. No new rule takes its place. What remains is the duty of best execution. The national best quote will still be published, but will count only quotes that can be traded against automatically.

The SEC argues that best execution and competition now do the job, with less complexity. Opponents fear worse prices, above all for small investors, and fewer people willing to post quotes in public. This is a final rule and no longer a proposal, though a court, Congress or the SEC itself could still change it. As I write, the old rule is in force, and nobody knows what its removal will do.

Most of these figures are American. Whether scattered trading is good or bad depends on whether you compare price, speed or openness. {.take}

## When do you actually own the stock? Clearing, settlement and T+1 {#ch8}

::: strings
toc: Clearing, settlement, T+1
:::

A trade is only a promise. Money and shares change hands at settlement, a day or two later. {.law}

Two strangers trade within a millisecond. Who guarantees that one has the money and the other the shares? The answer is an institution that steps in between.

**Clearing** works out who owes what to whom. **Settlement** moves the money and the shares. The one in the middle is the **central counterparty**: the seller to every buyer and the buyer to every seller. You need not know the other side, as long as you trust the middle. It also sets a firm’s purchases against its sales over the day, so that only the difference is paid. How it survives when a member fails is covered in [[a-fair-price-for-a-bet#ch9|chapter 9 of How Can a Bet on the Future Have a Fair Price?]], and when money between banks has truly arrived in [[what-makes-a-stablecoin-stable#ch2|chapter 2 of Stablecoins, CBDCs and New Kinds of Money]].

::: diagram dg-settle keys=dg.settle
cap: Figure 8. Working days from trade to settlement, December 2026. Hollow circles are targets that have been announced but are not yet in force.
aria: Four timelines: mainland A shares and the United States settle one day after the trade, Hong Kong and the European Union two days after, with plans to move to one
t0: trade day T
t1: T+1
t2: T+2
cn: A shares
us: US
hk: Hong Kong
eu: EU
hkn: goal: late 2028
eun: from 11 Oct 2027
:::

- **Mainland China, A shares.** ChinaClear both keeps the share register and acts as central counterparty. According to its disclosure document (2022 edition), shares move at the end of the trade day and money is due by 16:00 on the next trading day. Shares not yet fully paid for carry a lock mark. {#s.cn}
- **United States.** Shortened from T+2 to T+1 on 28 May 2024. {#s.us}
- **Hong Kong.** T+2 today; the exchange aims for T+1 in the second half of 2028. {#s.hk}
- **European Union.** T+1 from 11 October 2027. {#s.eu}

When Chinese investors say “T+1”, they often mean something else: **shares bought today cannot be sold today**. The Shanghai and Shenzhen rules say that securities may not be sold before they are settled, with exceptions such as exchange-traded funds of bonds, gold or foreign assets, which can be bought and sold on the same day. One “T+1” is about when money and shares change hands. The other is about when you may sell.

Why shorten the gap? Between trade and settlement, prices move and firms can fail, and the central counterparty covers that risk by collecting **margin**, money its members leave with it as security. On 27 January 2021, while a handful of US stocks swung wildly, the US central counterparty NSCC demanded 6.9 billion dollars from 36 members during the day, taking the total required to 25.5 billion. Some brokers then restricted buying in those stocks. The SEC staff report notes that NSCC does not tell its members to stop trading. Settlement took two days at the time. How much of that rise was a short squeeze, in which people who had bet on a fall are forced to buy, is discussed in [[why-markets-go-mad#ch4|chapter 4 of How Long Can a Price Stay Wrong?]]

Shorter has a price too. There is less time to put mistakes right, and investors in other time zones must have their money ready sooner. {.take}

## What is high-frequency trading, and what caused the 2010 flash crash? {#ch9}

::: strings
toc: High-frequency trading and the flash crash
:::

On ordinary days the fastest machines make spreads narrower. In a crisis they can also be the fastest to leave. {.law}

Quoting, cancelling and trading can all be left to a program. Shanghai’s detailed rules, in force since July 2025, draw a concrete line. An account that sends and cancels 300 or more orders in a second, or 20,000 or more in a day, counts as **high-frequency trading**.

Such traders do more than one thing, so the verdicts differ.

- **Making markets.** Hendershott, Jones and Menkveld (2011, abstract only) studied a step in automation at the New York Stock Exchange in 2003 and found that algorithmic trading narrowed spreads for large companies. {#f.mm}
- **Carrying news into prices.** Brogaard and co-authors (2014, abstract only) found that when high-frequency traders strike, they trade on the whole with the lasting part of a price change and against the passing part. {#f.info}
- **Racing.** Aquilina, Budish and O’Neill (2022, abstract only) analysed message records from the London stock market. FTSE 100 stocks see about one race a minute each, most often decided within 5 to 10 millionths of a second, and races make up about a fifth of trading volume. They estimate that ending them would cut the cost of trading by 17%. {#f.race}

### 6 May 2010 {#h.flash .sub3}

That afternoon US share indices, already falling, dropped a further 5% to 6% within minutes and then recovered most of it. This account follows the joint report by staff of two US regulators, dated 30 September 2010.

::: diagram dg-flash keys=dg.flash
cap: Figure 9. The minutes of the flash crash, at the times given in the official report. The line is a sketch and not real prices. The time axis is to scale.
aria: A timeline: a large sell program starts at 2:32, futures fall about 3% from 2:41 to 2:44, trading pauses for five seconds at 2:45:28, then prices recover
a: 2:32 sell program starts
b: 2:41–2:44 down about 3%
c: 2:45:28 pause of 5 s
d: recovery
:::

- **Background.** The market was already tense. By 2:30 share indices had fallen and order books were thin. {#c.bg}
- **2:32.** A fund company started a program to sell 75,000 stock-index futures, worth about 4.1 billion dollars. **Stock-index futures** are contracts that rise and fall with a share index. Selling them was a hedge, meant to offset losses on shares the company held. The program aimed for 9% of the previous minute’s volume, **with no regard to price or time**. {#c.sell}
- **2:41 to 2:45.** High-frequency traders absorbed some of it, then began to sell as well. They passed contracts among themselves: over 27,000 in 14 seconds, for a net purchase of only about 200. Volume soared, so the program sold faster. By then buyers’ depth was under 1% of the morning’s. {#c.hot}
- **2:45:28.** A safeguard at the exchange stopped the futures for five seconds. Selling pressure eased, buyers returned, and prices began to recover. {#c.stop}
- **Single stocks.** Many market makers withdrew. Market orders ran into placeholder quotes that had been posted only to satisfy a rule. In more than 300 securities, over 20,000 trades happened more than 60% away from prices moments before, some at a cent or less and some as high as 100,000 dollars. They were cancelled afterwards. {#c.stub}

One sentence in the report is worth remembering: high volume is not necessarily a reliable sign of **liquidity**, the ability to trade without moving the price much.

Not everyone accepts the official account.

- Nanex, a data firm (October 2010), argued that the sell program was not the cause. The damage came from the buyers who had taken its contracts and dumped them. {#d.nanex}
- Kirilenko and co-authors (2014 draft; I read only the opening) conclude that high-frequency traders did not cause the crash but added to it by trading ahead of others. {#d.kir}
- In 2015 the Commodity Futures Trading Commission alleged that one trader had used large sell orders, never meant to trade, to create a false picture. In a court’s consent order of November 2016 the trader admitted the allegations, and the order found that these orders contributed to an extreme imbalance in the order book that day. That is not the same as causing the crash: Aldrich and co-authors (January 2016 draft, abstract only) find it highly unlikely that they did. {#d.spoof}
- Menkveld and Yueshen (2019, abstract only) stress that **arbitrage** across markets broke down. Arbitrage means buying where something is cheap and selling where it is dear, which normally keeps the prices of futures and shares in line. {#d.arb}

How forced sales feed on each other is described in [[how-a-crisis-spreads#ch3|chapter 3 of Why the Whole Market Runs Short of Cash]].

Most of this research measures averages, though Brogaard and co-authors also looked at the most volatile days. Whether the average spread is narrower, and whether anyone is there to buy in an extreme moment, are two questions, and there is far more evidence on the first. {.take}

## What does it cost to buy and sell a stock? The seen and the unseen {#ch10}

::: strings
toc: The cost of one round trip
:::

Your statement lists commission and tax. It does not list the spread. Zero commission is not zero cost. {.law}

The visible part differs from place to place:

- **Mainland China, A shares.** The broker sets the commission. Since 2002 it has been capped at 0.3% of the trade, and anything under 5 yuan is charged as 5 yuan. That includes the exchange fees the broker collects. Stamp duty is paid only by the seller and was halved on 28 August 2023, to 0.05% of the trade. {#f.cn}
- **Hong Kong.** Buyer and seller each pay 0.1% stamp duty, rounded up to the next dollar. Three further charges on the value of the trade add 0.0085% on each side. Both sides together come to about {=ch10.hk}, before commission. {#f.hk}

The invisible part includes the spread (chapter 1), the impact of large orders (chapter 4) and the chances missed by limit orders that never filled. None of it appears on the statement, because it is already inside the price.

::: lab ch10-model
model.title: Buy, then sell, in a market that has not moved
model.how: You buy at the ask and sell at the bid while the midpoint stays put. Taxes and charges follow the rules found in December 2026. Commission, its minimum and the spread are invented, so set your own. Make the amount small and watch the minimum commission bite.
ctl.mk: Tax and fee rules
mk.cn: Mainland A shares
mk.hk: Hong Kong
mk.none: No taxes or fees
ctl.a: Amount traded (yuan; HK$ for Hong Kong)
ctl.s: Spread as a share of price
ctl.c: Commission rate (each side)
ctl.m: Minimum commission per trade
cv.aria: A bar divided into commission, taxes and spread, with a curve of the cost as a share of the amount traded
cv.x: amount traded →
cv.y: ↑ cost, share of amount
leg.c: commission
leg.x: taxes and charges
leg.u: spread (not on the statement)
read.t: Round trip in all
read.p: Share of the amount
read.v: Seen on the statement
read.u: Unseen
say.min: The commission has hit its minimum, so the smaller the trade, the larger the share. The price must rise by about {p} for this round trip to break even.
say.ok: The price must rise by about {p} for this round trip to break even. The spread takes {u} of the cost and will not appear on the statement.
say.zero: No commission and no taxes, yet it still costs {u}. All of it is the spread.
:::

The default is a trade of 2,000 yuan: {=ch10.c} yuan of commission, {=ch10.x} of stamp duty and {=ch10.u} of spread, {=ch10.t} in all, or {=ch10.s}. At 50,000 yuan the same rates take only {=ch10.big}, because the 5-yuan minimum matters only below about {=ch10.min} yuan.

Options have much wider spreads. One stock has many contracts, with different expiry dates and strike prices. Each needs its own quote, and few of them trade often. One study found that the spread on the weekly options that US retail investors trade averages 12.6% of the price; see [[a-fair-price-for-a-bet#ch10|chapter 10 of How Can a Bet on the Future Have a Fair Price?]].

A few tenths of a percent look like nothing, until they are repeated. What costs did to the accounts that traded most is told in [[why-markets-go-mad#ch7|chapter 7 of How Long Can a Price Stay Wrong?]]. Trading with borrowed money adds interest and multiplies gains and losses. See [[how-leverage-cuts-both-ways|Leverage and Margin Calls Explained]].

The lab leaves out the impact of large orders and any small extra charges by brokers or exchanges, such as those for registration and settlement. It gives the cost of one round trip and cannot tell you whether to make it. {.take}

## What is still disputed, and how do you read a trade? {#ch11}

::: strings
toc: Disputes, and questions to ask
:::

The rules for matching are written down in full. Why prices move, and who pays for it, is still argued over. {.law}

### On firmer ground {#h.known .sub3}

- <span class="tag h">In the rules</span> Price first, then time, and one single price in a call auction: both are written into the Shanghai and Shenzhen rule books (chapters 2 and 5). {#k1}
- <span class="tag h">Repeated</span> The impact of large orders grows more slowly than their size, with reported powers between 0.4 and 0.7 (chapter 4). {#k2}

### Still disputed {#h.open .sub3}

- <span class="tag m">Disputed</span> **Is the square root universal?** In 2005 Almgren and co-authors rejected a power of one half for temporary impact and found three fifths. Sato and Kanazawa’s Tokyo data give almost exactly one half. The two do not measure quite the same thing: one looks at the speed of trading, the other at the whole of a large order. {#o1}
- <span class="tag m">Disputed</span> **Does impact come from information, or from mechanical supply and demand?** Chapter 6 says that a purchase raises the price because it may carry news. A 2025 manuscript (arXiv 2502.16246, abstract only) argues that impact is essentially mechanical, whether or not the order carries any. {#o2}
- <span class="tag m">Disputed</span> **Should markets be slowed down?** Budish, Cramton and Shim (2015, abstract only) propose replacing continuous trading with auctions at very short intervals, so that traders compete on price and not on speed. That is a design proposal, and the abstract cannot tell us what would happen if a large market really switched. {#o3}
- <span class="tag m">Disputed</span> **Where should retail orders go?** The European Union bans payment for order flow and the United States allows it, but the two markets differ in so many other ways that a direct comparison proves little. A 2024 manuscript by Huang and co-authors (abstract only) finds lasting differences in cost between the wholesalers used by the same broker, while orders are seldom redirected because of them. That does not look like full competition. {#o4}
- <span class="tag l">No data yet</span> **What will happen once the order protection rule is gone?** Nobody can see that before June 2027. {#o5}

### Questions to ask about a trade {#h.ask .sub3}

{.qs}
- **Where was the trade, compared with the bid and the ask at that moment?** It tells you who was waiting and who was in a hurry. (Chapters 1 and 2) {#q1}
- **How many shares, and at how many prices?** If an order went through several levels, its average is not the price on the screen. (Chapter 3) {#q2}
- **Was it in continuous trading or in an auction?** The two set prices by different rules. (Chapter 5) {#q3}
- **Who might have been on the other side, and why were they willing?** (Chapters 6 and 7) {#q4}
- **When the news says “T+1”, does it mean settlement or the right to sell, and in which market?** (Chapter 8) {#q5}
- **Which part does “zero cost” leave out?** (Chapter 10) {#q6}

Back to the opening question. The seller was somebody who had already posted a price, or a firm whose business is quoting them. Nobody announced the price. It is the place where two queues meet in a table that never stops changing, and your own trade has just changed it a little. {#sum .sum}

::: footer
**Trading rules and official documents (consulted 24 December 2026).** Shanghai Stock Exchange: trading rules (2026 revision), detailed rules on program trading (2025), schedule of charges (2026 revision). Shenzhen Stock Exchange: trading rules (2026 revision). China Securities Regulatory Commission and others: notice on commissions (2002, No. 21) and 2016 statement on the circuit breaker. China’s Stamp Duty Law and the 2023 halving notice. ChinaClear: disclosure under the Principles for Financial Market Infrastructures (2022 edition). Hong Kong Exchanges and Clearing: pages on trading hours, closing auction, minimum spreads, board lots, fees and T+1. New York Stock Exchange: trading hours and auction fact sheet. Nasdaq: opening and closing cross FAQ (undated), and Rule 4754 as quoted in the Federal Register of 3 March 2021. The US Limit Up/Limit Down plan site. US Securities and Exchange Commission: release 2023-29, staff report on market structure conditions in early 2021 (2021), proposal of 17 June 2026, release 2026-136 of 18 December 2026 and the final rule as published on 23 December 2026. MiFIR, Article 39a. European Commission: announcement on T+1. Staffs of the CFTC and SEC: Findings Regarding the Market Events of May 6, 2010 (2010). CFTC releases 7156-15 and 7486-16. China Securities Regulatory Commission, Shanghai office: notice on the new A-share trading rules, reposted July 2026.

**Papers and analyses.** Relevant parts read: Almgren, Thum, Hauptmann and Li 2005; Tóth and others 2011; Nanex 2010. Opening pages read: Sato and Kanazawa (arXiv 2411.13965); Kirilenko, Kyle, Samadi and Tuzun (2014 draft). Abstract only: Hendershott, Jones and Menkveld 2011; Brogaard, Hendershott and Riordan 2014; Budish, Cramton and Shim 2015; Menkveld and Yueshen 2019; Aldrich, Grundfest and Laughlin 2016 draft; Aquilina, Budish and O’Neill 2022; Ernst and Spatt 2022; Huang, Jorion, Lee and Schwarz 2024; Schwarz, Barber, Huang, Jorion and Odean 2025. Cited through others: Dyhrberg and others 2025 (in the SEC proposal). Not read, known from a note in the SEC’s 2021 staff report: Glosten and Milgrom 1985. Addresses are listed one by one in BRIEF.md in this page’s directory.

**Models.** The random orders in the book, the market maker’s two values and the default settings are this page’s own. The impact formula and its coefficients come from the 2005 paper. The call auction follows Shanghai’s rule. The code is in models.js, and tests/models.cjs checks it against separately written programs. Written by an AI (Claude). It explains a mechanism and is not investment advice.
:::
