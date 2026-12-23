---
lang: en
title: Stablecoins, CBDCs and New Kinds of Money · A Hands-on Essay
desc: What makes a stablecoin worth exactly one dollar? From what counts as money and its tiers, settlement and cross-border payments, why bitcoin is a poor unit of account, how reserve-backed stablecoins hold their peg through arbitrage, how runs break it, the UST death spiral and how issuers earn from Treasury bills, to how the e-CNY differs from Alipay, the US GENIUS Act, EU MiCA and Hong Kong's Stablecoins Ordinance, and where things stand in November 2026. Six hands-on models; mechanisms only, not investment advice.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.cents: {v} cents
u.usd: ${v}
u.bn: ${v} billion
u.eur: €{v}
u.hours: {v} hours
u.days: day {v}
u.yr: {v} times a year
u.x: {v}×
u.none: none
u.never: never
u.nocap: no cap
:::

# Stablecoins, CBDCs and New Kinds of Money {#hero}

::: strings
kicker: Economics · Money · A hands-on essay
:::

No government stands behind a stablecoin, so why does everyone treat it as one dollar?<br>And when is it not worth one dollar? {.sub}

In November 2026 about $288 billion worth of stablecoins was in circulation. They are numbers recorded on a public ledger, and most of the companies that issue them are private, with no deposit insurance and no central bank behind them. Yet on crypto exchanges they almost always change hands at one dollar, and in some high-inflation countries people hold their savings in them. Over the same period, the digital yuan issued by the People's Bank of China began paying interest at the demand-deposit rate in January 2026, Europe was legislating for a digital euro, and the United States had passed its first federal stablecoin law. This essay asks one question: **what makes a new kind of money trade one-for-one with the old?** Chapters 1–3 are about money itself: its layers, how a payment settles, and why bitcoin struggles to be a layer at all. Chapters 4–7 take stablecoins apart: how reserves, redemption and arbitrage hold the anchor, how runs and "algorithms" break it, and how issuers earn their income. Chapters 8–9 cover central banks' own digital money and the new rules in three places. Chapter 10 is where things stood in November 2026. {.lead}

Background: [[where-money-comes-from]] (how bank loans create deposits) and [[why-one-rate-moves-everything]] (how central banks set rates). The technology of blockchains (signatures, consensus) is not this essay's subject; where it comes up, there is a link. The models here are small toys, and the last paragraph of each chapter says what each one leaves out. **This essay explains mechanisms only. It is not investment advice, and it does not judge whether any coin is worth holding.** The essay was written by an AI. {.note}

## What counts as money {#ch1}

::: strings
toc: What counts as money
:::

Money is not one thing but a stack of IOUs, one layer on top of another. Each layer promises "I will swap you for the layer above at one-to-one," and as long as that promise holds, people do not care which layer they are holding. {.law}

You scan a QR code to pay ¥10 at a convenience store. What does the shopkeeper receive? Not a banknote, but a higher number in his Alipay balance. That number is what Alipay owes him; Alipay keeps the same amount on deposit at the People's Bank of China, and can move it back to his bank card at any time. The bank-card balance is what his bank owes him; the bank holds reserves at the central bank and can hand him cash at any time. Cash is what the central bank owes everyone. Above that, there is nothing left to swap into.

Textbooks say money does three jobs: a **medium of exchange** (everyone accepts it when buying), a **unit of account** (prices are quoted in it), and a **store of value** (what you save today will still buy something tomorrow). Of the three, the hardest to do, and the one that best reveals whether a thing is real money, is the second. Only something whose price is stable gets used to set prices.

::: diagram dg-tiers keys=dg.tiers
cap: Figure 1. The layers of money. Each layer is an IOU for the layer below it, promising to swap one-for-one into the layer above; the arrows mean "swap into the layer above". Schematic, not to scale.
aria: Diagram: from top to bottom, central-bank money, bank deposits, payment-company balances and stablecoins, each promising to convert at face value into the layer above
h: Who owes you
t1: Central-bank money: cash, reserves
d1: owed by the central bank, the top layer
t2: Bank deposits
d2: owed by a bank, deposit-insured
t3: Alipay and WeChat balances
d3: owed by a payment firm, reserves at the PBoC
t4: Stablecoins (USDT, USDC)
d4: owed by a private firm; reserves in banks, T-bills
ar: swap up at 1:1
:::

Every layer in Figure 1 is only a promise about the layer above it. A bank deposit can be swapped one-for-one into cash because the bank holds reserves, because the central bank will lend to it in an emergency, and because deposits are insured. Alipay and WeChat balances can be swapped one-for-one into bank deposits because, since January 2019, the People's Bank of China has required payment firms to deposit 100% of customers' reserve funds with the central bank, so the payment firm cannot spend that money itself. [[where-money-comes-from#ch2|Chapter 2 of "Where Money Comes From"]] explains how the bank-deposit layer is created by lending, and [[where-money-comes-from#ch3|chapter 3]] explains why it can be run on.

The Bank for International Settlements (BIS) calls this property the **singleness** of money: whether a deposit is at one bank or another, and whatever form the money takes, it is accepted at face value, and nobody asks "which bank's 100 yuan is this?" Singleness is not natural. It is maintained by a whole set of rules. A stablecoin that wants to join the bottom of this stack has to answer the same question: why should it be accepted at face value?

Figure 1 leaves out a lot of layers: money market funds, repo between banks, foreign-currency deposits. They too promise to be "almost money", and they too failed in 2008. How many layers there are is not the point. The point is what keeps each layer's promise. For how these layers were left once money could no longer be changed for gold, see [[how-money-changed-shape#ch10|The History of Money, chapter 10]]. {.take}

## How a payment settles, and why cross-border payments are slow and costly {#ch2}

::: strings
toc: How a payment settles, and why cross-border payments are slow and costly
:::

A payment is complete only when it has been settled in the top layer of money and cannot be reversed. Cross-border payments are slow and costly because two countries share no common top layer, so the payment has to be passed from bank to bank. {.law}

You send ¥1,000 from ICBC to a friend who banks with China Merchants Bank. On your phone the money appears in seconds. But between the two banks one step remains: ICBC must hand China Merchants Bank ¥1,000 of reserves. Reserves are the money in accounts both banks hold at the People's Bank of China, the top layer in Figure 1. This step is called **settlement**; when settlement is complete and cannot be taken back, it is called **finality**. Until then, the ¥1,000 on your friend's phone has been advanced by China Merchants Bank, which carries the risk that ICBC cannot pay.

Thousands of payments like this pass between banks every day, and there are two ways to settle them. One is to settle each payment in full, in reserves, as it happens. This is called **real-time gross settlement**, and the large-value payment systems of central banks work this way; banks must hold enough reserves to do it. The other is to net out what banks owe one another over the day and settle only the balances. This saves reserves, but if a bank fails after netting, the whole chain of payments has to be recalculated. The link between reserves and the central bank's interest rate is covered in [[why-one-rate-moves-everything#ch5|chapter 5 of "Why One Central-Bank Rate Moves the Price of Everything"]].

::: diagram dg-chain keys=dg.chain
cap: Figure 2. Two routes for a cross-border remittance. On the left is the correspondent-banking chain: each bank along the way adds a check, a fee and a delay, and the payment finally settles in dollar reserves. On the right is a stablecoin: the on-chain transfer takes minutes, but converting into and out of local money at either end still goes through banks. Schematic, not to scale.
aria: Diagram: the top route runs from the sender's bank through two correspondent banks to the recipient's bank, with a fee and a wait at each stop; the bottom route converts the sender's money into a stablecoin, transfers it on-chain, and converts it back into local currency for the recipient
t1: Correspondent chain
t2: Stablecoin
a1: Sender's bank
a2: Correspondent bank
a3: Correspondent bank
a4: Recipient's bank
b1: Convert to stablecoin
b2: On-chain transfer
b3: Back to local money
fee: Each stop: fees, delays
ramp: Banks at both ends
fin: Settles in dollar reserves
fin2: Settles on a private IOU
:::

Within one country, all banks hold accounts at the same central bank, so a payment can always settle in the same top layer. Between two countries there is no shared central bank. A Chinese bank sending dollars to Mexico usually has to find a **correspondent bank** with a dollar account in the United States, which in turn finds another bank, and at each stop there are anti-money-laundering checks, a fee, and waiting for the other side's business hours (the top route in Figure 2). The World Bank's figures show that in the first quarter of 2025 the global average cost of sending $200 was 6.49%, above the G20's 5% target and well above the 3% target for 2030 in the UN's Sustainable Development Goals.

A stablecoin replaces the middle of that chain with a public ledger that anyone can write to (the bottom route in Figure 2). The transfer takes minutes, and once on the ledger it cannot be reversed. But what it settles in is the bottom layer of Figure 1, a private company's IOU. The recipient still has to convert it into local money, which means going through a bank or an exchange, so the anti-money-laundering checks have moved to the two ends. The other route is to act higher up the stack: have central banks and banks move reserves and deposits onto a shared ledger. Chapter 10 covers the BIS experiments on this.

This chapter describes structure only. It does not say which route is cheaper. Most of a remittance's cost sits in conversion, compliance and marketing at the two ends, not in the transfer in the middle, and estimates of this differ widely. {.take}

## Is bitcoin money? {#ch3}

::: strings
toc: Is bitcoin money?
:::

Whether something can be a unit of account depends on how often prices quoted in it would have to change. With volatility σ and a tolerable deviation a, prices must be changed about σ²/a² times a year. {.law}

Bitcoin is not anyone's IOU. It is a balance on a public ledger, kept by computers around the world under shared rules, and nobody can create an extra entry for themselves. How the ledger resists forgery depends on digital signatures; see [[a-secret-in-public]] and [[rsa-encryption]]. How many machines agree on one ledger is covered in [[distributed-systems]]. The ledger is organised in blocks, and each block carries the hash of the block before it, so altering old entries breaks the match (what a hash is: [[hashing]]). Its total supply is capped by rule at 21 million coins. These design choices let it exist without any institution behind it, which is what its supporters value most.

But test it against the three jobs of money and it fails on the second. Suppose a café prices a cup of coffee in some amount of bitcoin equal to ¥100 today. The bitcoin-to-yuan price changes every day, so the "real price" of that cup changes too. Suppose bitcoin's annualised volatility is 50% (recent bitcoin volatility has been roughly this order of magnitude; treat it as a rough reference). A month later, there is a 90% chance the cup's yuan price lies between ¥{=ch3.lo} and ¥{=ch3.hi}.

::: lab ch3-model
model.title: Pricing in a unit that moves
model.how: Drag the volatility, the number of days and the tolerable deviation. The chart shows the real value, in yuan, of a price tag set at ¥100 over one year (fixed random seed). Each time it leaves the tolerance band, the shop must reprice, and the gold dot marks the day it did. The readings below come partly from the formula and partly from this simulation.
ctl.sigma: Annualised volatility
ctl.days: Number of days
ctl.band: Tolerable deviation
read.band: After this many days, 90% of outcomes fall in
read.out: Probability it has left the tolerance band by that day
read.per: Formula: watching the price continuously, repricings per year
read.sim: Simulated over a year, checked once a day, repricings
range: ¥{lo}–{hi}
cv.x: Days →
cv.y: ↑ Real value of the price tag (yuan)
cv.band: Tolerance band
cv.reset: Reprice
cv.aria: Line chart: the real value over a year of a price tag set at ¥100, with the points where it had to be repriced
say.calm: On average the price has to be changed once every {gap} days. Pricing in this unit is hardly any trouble, and it can serve as a unit of account.
say.some: On average the price has to be changed once every {gap} days, or {per} times a year. It works, but shops and customers have to keep an eye on it.
say.often: On average the price has to be changed once every {gap} days, or {per} times a year. No shop wants to price in a unit like this, so people price in something else and convert at the moment of payment.
:::

In the model, the price tag's value is a random walk with no drift: each day the log of the price gets a normal random shock with mean zero. The expected time for such a walk to leave a band of ±a is exactly a²/σ² years (the classic result for the first exit time of Brownian motion from a symmetric interval), which means σ²/a² repricings a year. With 50% volatility and a 5% tolerance, a shop that watches the price all the time has to reprice about {=ch3.per} times a year, or once every {=ch3.gap} days. If it checks only once a day, this simulation shows {=ch3.sim} repricings in a year (checking only at the close misses moves that happen within the day). Cut the volatility to 25% and the number falls to about {=ch3.per25} a year: halving volatility cuts repricings to a quarter, because the count goes with σ squared. At 2% volatility the price needs changing only about once every {=ch3.calmYears} years, which is an acceptable unit of account.

So whether bitcoin is money depends on which job you ask about. As a medium of exchange it is accepted in some places (El Salvador made merchants accept it by law in 2021 and removed that requirement in 2025). As a store of value, its supporters and critics still argue. As a unit of account, almost nobody quotes prices in it, and this job can be measured with the formula above. That is also why stablecoins exist: the crypto world needed something whose price stays put for quoting and settling, so people issued a token worth "one coin = one dollar".

This model looks only at volatility, not trend. If something rises steadily over time, its holders are pleased, but the people who quote prices in it still have to reprice constantly. It also does not say what bitcoin is worth as an asset; that is not a question this essay can answer. {.take}

## Stablecoins: a narrow bank that does one thing {#ch4}

::: strings
toc: Stablecoins: a narrow bank that does one thing
:::

A reserve-backed stablecoin's anchor is not held in place by a promise. It is held in place by a door that stays open: anyone can redeem a coin for one dollar, so the market price cannot fall far below one; anyone can buy new coins at one dollar, so it cannot rise far above. {.law}

USDT and USDC work in almost the same way. You wire $1 million to the issuing company, and it issues 1 million coins and invests the $1 million in short-term US Treasury bills, bank deposits or overnight repo. When you return coins, it destroys them and wires you the money. The issuer's assets are the reserves and its liabilities are the coins in circulation, and the two sides are equal. This is much like a bank that takes deposits, makes no loans and holds only Treasury bills, which economists call a **narrow bank**; it also resembles a money market fund whose unit price is always $1.

::: diagram dg-coin keys=dg.coin
cap: Figure 3. A reserve-backed stablecoin. At the top is the issuer's balance sheet. In the middle is the primary market: a few direct customers buy and redeem at $1. At the bottom is the secondary market: others trade between exchanges, and the price can differ from $1. Arbitrage between the two levels pulls the market price back. Schematic, not to scale.
aria: Diagram: the issuer's balance sheet, with cash, Treasury bills and repo on the asset side and coins in circulation on the liability side; direct customers buy and redeem at $1, and arbitrage in the secondary market pulls the price back to $1
iss: Issuer
asset: Assets: reserves
liab: Liabilities: coins issued
a1: Cash, bank deposits
a2: Treasury bills, repo
l1: Each coin owes $1
mint: Buy: pay $1, get 1 coin
redeem: Redeem: hand in 1 coin, get $1
pri: Primary market (direct customers)
sec: Secondary market (exchanges)
arb: Arbitrage: below $1 redeem, above $1 mint
:::

Ordinary people usually cannot buy from or redeem with the issuer directly. There is identity checking and a minimum amount, so most people buy and sell from one another on exchanges. There the price is set by buyers and sellers, and it can be 0.997 or 1.003. What pulls it back to one dollar is the group that can deal with the issuer directly. When the price is below 1, they buy the cheap coins on the exchange, redeem them with the issuer at $1, and pocket the difference; when it is above 1, they do the reverse, minting new coins and selling them. This is **arbitrage**. As long as arbitrageurs keep at it, the market price stays inside a narrow band whose width equals the cost of arbitrage: fees, transfer charges and the cost of tying up capital. This is the same arithmetic as a currency board that holds a fixed exchange rate with foreign reserves; the exchange-rate version is in [[what-sets-an-exchange-rate#ch8|chapter 8 of "What Sets an Exchange Rate"]].

::: lab ch4-model
model.title: Ten days of one stablecoin
model.how: By default, at hour 96 there is bad news, and sellers suddenly increase by 3%. Drag the cost of arbitrage and how much it can absorb each hour, then tick "the bank is shut at weekends, so no mints or redemptions" and see what the same news becomes.
ctl.fee: Cost of arbitrage
ctl.cap: Most that arbitrage absorbs per hour
ctl.jump: Extra selling pressure from the bad news
ctl.closed: Mints and redemptions suspended, hours 96–155 (the weekend)
read.min: Lowest price
read.out: Hours more than 0.5 cents away from one dollar
read.red: Net redemptions over the ten days (share of circulation)
cv.x: Hours →
cv.y: ↑ Market price (cents)
cv.closed: Mints and redemptions suspended
cv.aria: Line chart: the hourly market price of one stablecoin over ten days, with the stretch when mints and redemptions are suspended
say.held: Arbitrage absorbs the selling pressure within a few hours. The price falls as low as {min} cents, and in ten days only {out} hours are more than 0.5 cents away. The anchor rests on this door, not on a promise.
say.shut: While the door is shut for several dozen hours, nobody can turn the coins back into dollars, and the price stays near {min} cents. {out} hours are more than 0.5 cents away. Once the door reopens, arbitrage pulls the price back within a few hours.
say.none: With no arbitrage, the price drifts at random with buyers' and sellers' moods. {out} hours are outside the 0.5-cent band over ten days, and the lowest price is {min} cents. Without the door, there is no anchor.
:::

In the default ten days, the bad news pushes the price as low as {=ch4.min} cents; arbitrageurs pull it back within hours, and only {=ch4.outOpen} of the {=ch4.hours} hours are more than 0.5 cents away. Tick the suspension and the same news leaves the price near {=ch4.minShut} cents, with {=ch4.outShut} hours outside the band, until the door reopens. Set arbitrage capacity to zero and the price drifts with each person's buying and selling mood, with {=ch4.outNone} hours outside the band. A higher cost of arbitrage makes the band wider, but the lowest price barely changes. What determines whether the anchor holds is how wide the door is and whether it is open, not how high the threshold is.

The hidden premise here is that arbitrageurs are willing to redeem at one dollar because they believe the issuer **really can** pay one dollar. If people start to doubt that the reserves are enough, arbitrage stops being arbitrage: it becomes lending money against a promise that may not be paid. That is the subject of the next chapter.

The model describes arbitrage as "how much it can absorb per hour". It does not model arbitrageurs' own capital and risks, or price gaps between exchanges. Real mints and redemptions have minimum amounts, checks and bank opening hours, and each of these narrows the door. {.take}

## Runs: why the anchor can break {#ch5}

::: strings
toc: Runs: why the anchor can break
:::

As long as the first people in line get their dollar at face value, any hole in the reserves falls on those at the back. So everyone wants to go first. Even without a hole, a run can create one, because everyone wants to go first. {.law}

On 10 March 2023 (a Friday), Silicon Valley Bank failed in the United States. That night, Circle, the issuer of USDC, said that $3.3 billion of its reserves was still at that bank and had not been moved out, roughly 8% of reserves. Over the weekend the bank was closed, and nobody could redeem USDC at one dollar. By 11 March, USDC had fallen on exchanges to about $0.87 (reports give $0.87 or $0.88). On the night of Sunday 12 March, the US Treasury, the Federal Reserve and the Federal Deposit Insurance Corporation announced that all of Silicon Valley Bank's deposits would be made whole; on Monday 13 March the bank reopened, and USDC returned to about one dollar.

::: diagram dg-waterfall keys=dg.waterfall
cap: Figure 4. First-come, first-served redemption. The issuer pays in cash first; when the cash runs out, it has to sell Treasury bills in a hurry at a discount; what is left is the hole. Those at the front of the queue take their full dollar, and the hole and the discount fall on those at the back. Schematic, not to scale.
aria: Diagram: the reserves, from top to bottom, are cash, sellable assets and a hole; the queue for redemption is paid from these three layers in turn, and the last in line gets nothing
q: The queue for redemption
first: First: get $1
mid: Middle: sell assets to pay
last: Last: get nothing
r1: Cash
r2: Sellable assets
r2b: Fire sales take a discount
r3: Hole
buf: Capital buffer: absorbs losses first
:::

At the time that 8% of the reserves was only stuck, with no one knowing how much would be recovered; it had not been lost. Why did it make people rush to sell, pushing the price down 13% at one point? Figure 4 gives half the answer. If the issuer pays each person $1 in order of arrival, the first people get their full dollar and the entire hole falls on the last. Every holder asks: if I stay, what is my coin still worth on average? If that figure is a bit below 1, there is a reason to rush and redeem; and each extra person who redeems leaves less for those who stay. This structure, where "the more others run, the more I should run", is called **strategic complementarity**. Diamond and Dybvig used it in 1983 to explain bank runs. [[where-money-comes-from#ch3|Chapter 3 of "Where Money Comes From"]] tells the bank version of the story, and [[why-banks-run#ch4|chapter 4 of "Why Banks Run"]] has the full model. The model below is that one, with banks replaced by a reserve pool: the bank's "long-term loans" become short-term Treasury bills in the reserves (held to maturity at face value, sold at a discount in a fire sale), plus a hole and a capital buffer. Here stablecoins differ from banks in an important way: banks borrow short and lend long, while under the rules a stablecoin borrows short and can only invest short, so **maturity mismatch** is much smaller (for banks' borrowing short and lending long, see [[why-banks-run#ch1|chapter 1 of "Why Banks Run"]]). That is why a stablecoin's risk comes mainly from the quality of its assets and whether the door is open, not from interest rates.

::: lab ch5-model
model.title: One wave of redemptions: how much is left for those who stay
model.how: Start with a preset, then drag the composition of the reserves. The horizontal axis is how much of the coins have already been redeemed; the blue line is how much each coin left in the hands of those who stay is worth; the gold dot is where the wave of redemptions finally stops. Each holder redeems as soon as "the value left for those who stay" falls more than {tol} below $1 (tolerances differ from person to person, uniformly spread between 0 and {tol}).
pre.hole: Reserves have an 8% hole
pre.panic: No hole, but little cash
pre.genius: Built to the GENIUS Act's requirements
pre.mixed: Reserves include loans and other assets
ctl.liq: Cash as a share of reserves
ctl.hair: Discount when other assets are sold in a hurry
ctl.loss: Hole in the reserves
ctl.buf: Capital buffer
ctl.jumpy: People who run at the first news
read.v0: Value per coin left for those who stay, after the first wave
read.r: Finally redeemed
read.avg: Average amount returned per coin
read.unpaid: Last in line, who get nothing at all
cv.x: Share already redeemed →
cv.y: ↑ Value per coin left for those who stay (dollars)
cv.par: $1
cv.tol: Below this line, some people run
cv.out: Assets run out
cv.aria: Line chart: the relation between the share already redeemed and the value per coin left for those who stay, and where the wave of redemptions stops
say.calm: After the first wave, each remaining coin still has ${v0} of assets behind it, no less than $1, so nobody has a reason to follow. The wave stops at {r}, and everyone gets $1.
say.partial: The value left for those who stay is a little below $1, and the people with the lowest tolerance run too, so the wave stops at {r}. Each remaining coin is worth ${v}.
say.all: The value left for those who stay keeps falling, and eventually everyone runs. The issuer pays out everything, but the fire sales cost it money, and the average amount returned per coin is ${avg}.
say.default: After the first wave, each coin left for those who stay is worth only ${v0}, so everyone wants to go first. The assets run out when payments reach {r}, the last {unpaid} of coins get nothing at all, and the average amount returned per coin is ${avg}.
:::

The default preset is a "{=ch5.loss} hole in the reserves with no capital buffer". The {=ch5.jumpy} who run at the first news leave, and after them each coin left for those who stay is worth only ${=ch5.v0}, lower than every person's tolerance, so everyone redeems. When the assets run out, the last in line, {=ch5.unpaid}, get nothing, and the average amount returned per coin is ${=ch5.avg}. If the redemption door were shut, what the market would be pricing is this "average amount you could get back", plus worry about whether the hole will get bigger. USDC fell to $0.87–0.88 at the time, lower than even the worst case of "all 8% lost" would imply, which suggests the market was worried about more than Silicon Valley Bank alone; that other half of the answer lies outside the model.

Raise the capital buffer to the size of the hole and the wave of redemptions disappears at once: the buffer absorbs the losses first, and each coin left for those who stay is still worth $1. This is an exact result: **a buffer no smaller than the loss means there is no reason to run.** The second preset is more instructive. The reserves have no hole at all, but cash is only {=ch5.pLiq} of them, and selling the other assets in a hurry costs a {=ch5.pHair} discount; {=ch5.pJumpy} run at the first news. After the first wave, the issuer has to sell assets, the losses exceed the {=ch5.pBuf} buffer, each coin left for those who stay is worth only ${=ch5.pV0}, and the run becomes self-fulfilling: the last {=ch5.pUnpaid} get nothing. There is no bad loan here, yet "everyone wants to go first" is enough to knock over an issuer whose assets are sound.

The model's holders all see the reserves; in reality they see monthly reports and rumours on social media. The fire-sale discount is fixed in the model, whereas in reality the more that is sold, the deeper the discount (how fire sales spread through the market: [[how-a-crisis-spreads#ch5|chapter 5 of "Why the Whole Market Runs Short of Cash When One Firm Fails"]]). The model also leaves out any intervention by the central bank or government. In March 2023 it was the government's decision to make Silicon Valley Bank's depositors whole that brought USDC back to one dollar. Banks have deposit insurance, capital rules and a central bank as lender of last resort (see [[why-banks-run#ch7|chapter 7 of "Why Banks Run"]]). A stablecoin issuer usually has no central-bank emergency loan to draw on; behind it are only its own reserves and buffer. {.take}

## Stablecoins with no reserves: the UST death spiral {#ch6}

::: strings
toc: Stablecoins with no reserves: the UST death spiral
:::

If a coin promises only "I can be swapped for another coin worth $1", and that other coin's value depends on people's confidence in it, then the anchor is a loop. Once the loop starts turning downward, it does not stop. {.law}

Before May 2022, UST on the Terra chain was the third-largest stablecoin by market value. It had no dollar reserves. Its rule was: at any time, one UST could be burned for newly minted LUNA worth $1 (LUNA was Terra's own token, whose price moved with the market); and conversely, LUNA worth $1 burned could mint one UST. If UST fell to $0.98, someone could spend $0.98 buying one UST, swap it for $1 of LUNA and sell that for a profit of 2 cents; this arbitrage should pull the price back to $1. At the time, Anchor, a lending protocol on the chain, paid about 19.5% a year on UST deposits, and by reports from late April to early May 2022 between seventy percent and three quarters of UST was in it.

::: diagram dg-terra keys=dg.terra
cap: Figure 5. The death spiral of an algorithmic stablecoin. Each turn of the loop creates more LUNA, which is cheaper, and reduces the value available to redeem UST, so more people want to leave. Schematic.
aria: Diagram: UST is sold, arbitrageurs burn UST and mint LUNA which they sell, the LUNA price falls, coverage declines, more people sell UST, and the loop repeats
s1: UST is sold
s1b: falls below $1
s2: Burn UST
s2b: mint $1 of LUNA
s3: Newly minted LUNA
s3b: is sold
s4: LUNA's price falls
s4b: more tokens in issue
s5: Coverage falls
s5b: LUNA market cap ÷ UST
s6: More people want
s6b: to get out of UST
mid: An anchor with no dollar reserves
:::

The problem is in the third step of Figure 5. The LUNA that arbitrageurs receive is not anyone's reserve; they sell it as soon as they get it, and the more they sell, the cheaper LUNA gets. The cheaper LUNA gets, the more LUNA each dollar mints. The ratio of LUNA's total market value to UST in circulation can be read as the **coverage** of this anchor. If coverage is above 1, in principle every UST could be redeemed. As it falls, later holders fear that by the time it is their turn, LUNA will be worth little, so they sell earlier.

The model below turns this into a few numbers. It starts with $18 billion of UST, and LUNA's total market value is a multiple of that; each day at most a set amount of UST can be redeemed; and LUNA's market depth is measured as how much total market value has to be sold to push the price down to 1/e (about 37% of its starting level). If we look only at a small swap, we can calculate exactly which way coverage moves. Let M be LUNA's market value, U the UST, and d the market depth as a share of total market value. Swapping r dollars changes coverage by the relative amount (r/M)·(1 + c − 1/d). So **when coverage c is below 1/d − 1, every swap makes coverage lower, and the spiral keeps turning on its own**; above that level, each swap raises coverage, and the shock dies away by itself.

::: lab ch6-model
model.title: Twenty days of an algorithmic stablecoin
model.how: At the start, {shock} of the UST wants to leave. Drag coverage and LUNA's market depth to see where they sit against the threshold 1/d − 1; then try the daily redemption cap and an outside reserve. Top chart: UST's market price (gold) and coverage relative to its start (blue). Bottom chart: LUNA's price, on a log scale. When LUNA falls to $0.0001, the model treats the chain as halted and stops calculating.
ctl.cover: Coverage (LUNA market cap ÷ UST)
ctl.depth: LUNA market depth (share of total market cap)
ctl.cap: Most that can be redeemed per day
ctl.shock: UST that wants to leave at the start
ctl.reserve: Outside reserve (used to buy back UST)
read.thr: Threshold: coverage must be above
read.halt: LUNA price reaches zero (chain halted)
read.drop: LUNA price as a share of its starting level
read.sup: LUNA quantity as a multiple of its starting level
read.minP: Lowest UST price
read.left: UST still unredeemed
cv.x: Days →
cv.y: ↑ UST price (dollars); coverage ÷ starting value
cv.y2: ↑ LUNA price (dollars, log scale)
cv.p: UST market price
cv.c: Coverage ÷ starting value
cv.aria: Two line charts: the top shows the UST market price and the change in coverage; the bottom shows LUNA's price on a log scale
say.safe: Coverage of {c} is above the threshold of {thr}: every swap raises coverage, and the shock is absorbed. LUNA's price stays at {drop} of its starting level, and UST falls as low as ${minP} before returning to $1.
say.spiral: Coverage of {c} is below the threshold of {thr}: every swap makes LUNA cheaper and coverage lower, and the spiral turns on its own. By {halt}, LUNA's price has gone to zero and its quantity is {sup} times the starting level, with ${left} billion of UST still unredeemed.
say.saved: Coverage is below the threshold, but the outside reserve is big enough to buy back the UST that wants to leave before the spiral starts. ${res} billion of reserve is left.
:::

The default numbers are: coverage {=ch6.cover}, market depth {=ch6.depth} of total market cap, so the threshold is {=ch6.thr}, and coverage is below it. {=ch6.shock} of the UST wants out, with at most $3 billion redeemed a day. In the model, LUNA's price reaches zero on day {=ch6.halt}, its quantity has become {=ch6.supX} times the starting level, and $12 billion of UST is still unredeemed, trading at {=ch6.pHalt} dollars. Push coverage to 3.5 and the spiral comes later (day {=ch6.h35}) but still happens; push it to 4.5, above the threshold, and LUNA falls only {=ch6.drop45}, with UST back at $1. The outside reserve's effect depends on how it compares with the shock: a $3 billion reserve can stop a 10% shock, but when the shock rises to 30%, the spiral still runs to its end on day {=ch6.resHalt}.

In reality, UST began to lose its peg between 7 and 9 May 2022, and within days fell to a few cents. LUNA fell from about $80 in early May to less than $0.0001, and within a week its quantity rose from about 340 million to about 6.5 trillion tokens (the run starting on 7 May and LUNA at about $80: the 2023 study by Liu, Makarov and Schoar; the token counts: the on-chain data firm Glassnode's weekly report at the time). The Terra chain was halted around 12 May. The model's numbers are not a fit to this episode; they only show the same structure.

The model leaves out a great deal: withdrawals from Anchor, halts on exchanges, bitcoin reserves sold to defend the price, and the possibility of deliberate short-selling. Its limit is that the "panic" term is a simple function I chose; but the threshold 1/d − 1 does not depend on that term, only on the fact that what is received in a swap gets sold. {.take}

## How issuers make money {#ch7}

::: strings
toc: How issuers make money
:::

Holders hand the issuer dollars and receive a coin that pays no interest; the issuer invests the dollars in Treasury bills and keeps the interest. The stablecoin business is therefore interest rate times size, minus the share paid to distribution partners. {.law}

Someone who swaps $100 for USDC and keeps it in a wallet still has 100 coins a year later. The issuer has invested the $100 in short-term Treasury bills, and at a 4% rate it collects $4 of interest in a year. The interest the holder gives up is the issuer's income. Circle's report for the third quarter of 2026 gives reserve income of $658 million; on average USDC in circulation was $73.3 billion in the quarter, and the reserve yield was 3.5%. Multiplying the last two figures gives about $641 million a quarter, close to the reported income but not equal to it, because both the rate and the size changed within the quarter. Tether reported a profit of about $1.5 billion for the quarter.

::: diagram dg-income keys=dg.income
cap: Figure 6. Where the interest on stablecoin reserves goes. Treasury interest flows to the issuer; part goes to the exchanges and channels that help distribute the coin, part is operating cost, and what remains is profit. Holders receive zero interest, because US law forbids the issuer from paying it. Schematic, not to scale.
aria: Diagram: the US Treasury pays interest on Treasury bills to the issuer; the issuer passes part to distribution channels, pays part as operating and compliance costs, and keeps the rest as profit; holders receive zero interest
tr: US Treasury
iss: Issuer
int: Treasury interest
dist: Paid to exchanges, channels
cost: Operating, compliance costs
pro: Profit
hold: Holders: zero interest
:::

There are two easily overlooked points about this business. First, it is extremely sensitive to interest rates: with size held constant, a 1-percentage-point cut in rates costs an issuer with about $183.5 billion of liabilities, such as Tether, about $1.8 billion of income a year. Second, size itself depends on the rate: the higher the rate, the bigger the loss from holding money in a coin that pays no interest, so fewer people may want to hold it. The model below puts these two effects together.

::: lab ch7-model
model.title: Rates, size and the issuer's profit
model.how: Drag the rate and watch size, interest and profit change; then drag "how sensitive size is to the rate" and "the share paid to channels". The curve shows profit against the rate; the gold dot is the current rate, and the dashed vertical line is the rate at which profit is highest.
ctl.r: Short-term rate
ctl.eta: Each 1-point rise in the rate shrinks size by
ctl.delta: Share of interest paid to channels
read.u: Circulation
read.inc: One year's reserve interest (interest the holders give up)
read.dist: Paid to channels
read.pro: Issuer's profit
read.be: Break-even rate
read.best: Rate giving the highest profit
cv.x: Short-term rate →
cv.y: ↑ One year's profit ($ billion)
cv.best: Highest profit
cv.aria: Line chart: the issuer's annual profit against the short-term rate, with the current rate and the rate that maximises profit
say.low: At a rate of {r}, the circulation is still as large as ${u} billion, but each dollar earns very little interest, and profit is only ${pro} billion.
say.mid: At a rate of {r}, the circulation is ${u} billion and a year's interest is ${inc} billion. After giving away about half, profit is ${pro} billion. The rate that gives the highest profit is {best}.
say.high: At a rate of {r}, the rate is already above the {best} that gives the highest profit: a further rise shrinks the circulation faster than interest grows, so profit falls.
say.loss: At a rate of {r}, the interest does not even cover fixed costs, and the business loses ${pro} billion a year.
:::

In the model, at a 4% rate the circulation is $100 billion, a year's interest is $4 billion, half goes to channels, and after $600 million of fixed costs, profit is $1.4 billion. Cut the rate to 2% and the circulation grows to $149.2 billion, but profit falls to $890 million; at a rate of 0, there is no interest, and the $600 million of fixed costs is all loss. The rate has to be above {=ch7.be} for the business to avoid losing money. With the sensitivity of size to rates set at each 1-point rise shrinking size by {=ch7.shrink}, profit is highest at a rate of {=ch7.best}: profit = size × rate, size shrinks exponentially with the rate, and the product peaks at 1/η (η is the slope of that exponential curve). Set the sensitivity to zero and profit rises with the rate all the way up.

The sensitivity in this conclusion is my own assumption. How sensitive real stablecoin demand is to interest rates is not settled by research, because people hold these coins mainly to trade and move money within crypto markets, not to save. The model also leaves out the terms of channel contracts: Circle's reports show that it pays a large part of its reserve income to distribution partners such as Coinbase. Nor does the model include network effects: the more exchanges and merchants accept a coin, the more useful it is to hold, which is a common explanation for why two issuers hold more than 80% of the market (network effects: [[why-a-few-firms-win#ch5|chapter 5 of "Why Do a Few Companies End Up Owning Whole Markets?"]]; sharing interest with exchanges looks like a two-sided platform subsidising one side: [[why-a-few-firms-win#ch7|chapter 7 of the same essay]]). {.take}

## Central bank digital currencies: how the e-CNY differs from Alipay {#ch8}

::: strings
toc: Central bank digital currencies: how the e-CNY differs from Alipay
:::

The digital yuan and Alipay look the same on a phone. The difference is in "who owes you". The more convenient it is to hold a central bank's own IOU, the easier it becomes for bank deposits to flow out; so every central-bank digital currency needs a gate. {.law}

A **central bank digital currency** (CBDC) is a digital form of the central bank's money. There are two kinds. **Wholesale** CBDC is used only for settlement between banks, and ordinary people never see it. **Retail** CBDC is for everyone, like digital cash. China's digital yuan (e-CNY) is retail; its pilots began at the end of 2019. It works on a **two-tier** model: the People's Bank of China issues digital yuan to a few designated operators (mainly the large banks), and they open wallets for individuals and merchants and handle conversions. Its privacy design is called **controlled anonymity**: a low-tier wallet that needs only a mobile number has caps on its balance and on each payment, and transactions are anonymous to the operator; larger limits require real-name upgrades. The official line is "small transactions are anonymous; large ones are traceable under the law".

::: diagram dg-ecny keys=dg.ecny
cap: Figure 7. Who owes the money in each kind of money on your phone. The digital yuan changed on 1 January 2026 from a central-bank liability to a commercial-bank liability, earning interest at the demand-deposit rate and covered by deposit insurance. Schematic.
aria: Diagram: cash, digital yuan 1.0, digital yuan 2.0, Alipay balances, bank deposits and USDT, each with its issuer of record
h1: What it is
h2: Who owes you
k1: Cash
v1: People's Bank of China
k2: Digital yuan (before 2026)
v2: People's Bank of China
k3: Digital yuan (from 2026)
v3: Commercial banks
k4: Alipay, WeChat balances
v4: Payment firms
k5: Bank deposits
v5: Banks, deposit-insured
k6: USDT, USDC
v6: Issuers, reserves abroad
:::

So the answer to "what is the difference between the digital yuan and Alipay?" is in Figure 7. Alipay is an account kept by a payment company. The money it owes you is 100% deposited with the central bank, but in law it is still Alipay that owes you. Until the end of 2025, the digital yuan was a direct central-bank liability, like cash (officially classed as M0). In December 2025 the People's Bank of China published an action plan under which, from 1 January 2026, digital yuan held in commercial-bank wallets became a commercial-bank liability, with real-name wallet balances paying interest at the demand-deposit rate, and subject to reserve requirements and deposit insurance; non-bank payment firms that take part must post a 100% margin. Xinhua described this as moving from "the era of digital cash" to "the era of digital deposit money", the digital yuan's 2.0 era.

Why go to all this trouble? Because a central-bank IOU that is as convenient as Alipay would draw deposits out of banks. When deposits move from banks to the central bank, banks' reserves fall by the same amount; this is called **financial disintermediation**. In normal times the shift is slow and banks can adjust; but when a bank is in trouble, people can move all their deposits to "the safest layer" in seconds, and that is the digital-age bank run. The gate the European Central Bank has in mind for the digital euro is a **holding limit**: each person can hold only a set number of euros (for where the digital euro's legislation stands, see [[why-one-rate-moves-everything#ch12|chapter 12 of "Why One Central-Bank Rate Moves the Price of Everything"]]).

::: lab ch8-model
model.title: A holding limit, and how many deposits it stops
model.how: Drag each person's holding limit and "how many people want to move". Household deposits differ enormously: most people hold little and a few hold a lot (in the model the median is €{=ch8.med}, log-normally distributed). Then switch which issuer the digital money belongs to, and see whether the bank's liquid assets are drained.
ctl.cap: Most each person can hold
ctl.take: Share of people who move their deposits into digital money
ctl.kind: Whose liability it is
kind.central: The central bank's (digital euro, the old digital yuan)
kind.bank: A commercial bank's (digital yuan from 2026)
read.mean: Average deposit per household
read.capped: Average most a household can move
read.share: Deposits moved (share of all deposits)
read.liq: Liquid assets drained from the bank
cv.x: Holding limit per person (euros) →
cv.y: ↑ Deposits moved (share of all deposits)
cv.liq: The bank's liquid assets
cv.aria: Curve: the relation between the holding limit per person and the largest share of deposits that could be moved, with the position of the bank's liquid assets
say.ok: With a limit of {cap}, the deposits moved are {share} of the total, equal to {liq} of the bank's liquid assets, which the bank can make up.
say.tight: With a limit of {cap}, the deposits moved are {share} of the total, equal to {liq} of the bank's liquid assets; the bank has to borrow from the central bank to stay afloat.
say.short: The deposits moved are {share} of the total, more than all the bank's liquid assets ({liq}). Without action from the central bank, the bank cannot pay.
say.bank: This digital money is a commercial bank's own liability. The wallet balance stays on the bank's balance sheet, so moving it across does not drain the bank's reserves; it is more like a new kind of deposit than a new kind of cash.
:::

The default is "everyone moves whatever they can", with a limit of €3,000. Average deposits per household are €{=ch8.mean}, but because most deposits sit with a few people, the average household can move at most €{=ch8.capped}: the limit blocks most of it, and what moves is only {=ch8.share} of all deposits. Even so, that equals {=ch8.ofLiq} of the bank's liquid assets (set in the model at {=ch8.liq} of deposits). In calm times, when only 20% of people move, the amount moved is {=ch8.calm}, which the bank can absorb. Raise the limit to €10,000, and if everyone moves, the amount moved is {=ch8.c10}. Switch to "a commercial bank's liability" and the reserves drained drop to zero. This is why the design of digital yuan 2.0 largely removes the disintermediation problem, at the price of no longer being "money the central bank owes you directly".

The deposit distribution in the model is my own assumption, not euro-area data; the "liquid assets are 20% of deposits" is just a round number. The ECB's own simulation uses real balance sheets of 2,025 banks (see chapter 10). {.take}

## Rules: the GENIUS Act, MiCA and Hong Kong's Stablecoins Ordinance {#ch9}

::: strings
toc: Rules: the GENIUS Act, MiCA and Hong Kong's Stablecoins Ordinance
:::

The new rules in the three places look long, but at heart they do one thing: they shut stablecoins into the safest corner of the model in chapters 4 and 5. Reserves must be cash and short-term Treasury bills; coins must be redeemable at face value on demand; reserves may not be lent out; and no interest may be paid to holders. {.law}

Between 2025 and 2026, the three main markets legislated for stablecoins one after another. They started from different places: the United States wanted dollar stablecoins to circulate legally across the world; the EU was more concerned with consumer protection and monetary sovereignty; Hong Kong wanted to be a regulated digital-asset hub. Yet the provisions are strikingly similar.

::: html dg-rules keys=dg.rules
c1: US GENIUS Act
c2: EU MiCA
c3: Hong Kong Stablecoins Ordinance
r1: In force
r1a: Signed 18 July 2025; first implementing rules take effect 18 January 2027
r1b: Stablecoin provisions apply from 30 June 2024
r1c: In effect from 1 August 2025; first licences issued 10 April 2026
r2: Reserves
r2a: 1 to 1; cash, demand deposits, Treasury bills with up to 93 days left, repo, and money market funds that hold only these
r2b: 1 to 1; segregated, with part held in banks
r2c: 1 to 1, fully backed; high-quality, highly liquid assets, segregated; unbacked algorithmic coins cannot be licensed
r3: Interest
r3a: The issuer may not pay holders interest for simply holding coins
r3b: Neither the issuer nor any service provider may pay; any benefit that depends on holding time counts as interest
r3c: Licensees may not pay interest or interest-like benefits (marketing offers that are not interest excepted)
r4: Redemption
r4a: Must be redeemed at face value promptly; reserve composition published regularly
r4b: Redeemable at face value at any time, with no fee
r4c: Redeemable at face value
:::

Read this table with the model in chapter 5. "Holdings limited to Treasury bills of up to 93 days" shrinks the fire-sale discount to a minimum; "partly held in banks, with cash kept back" raises the cash share; "capital requirements" are the buffer. Take the chapter 5 preset labelled "built to the GENIUS Act's requirements": the fire-sale discount is only {=ch5.gHair}, 30% of holders run at the first news, and yet after them each remaining coin still has ${=ch5.gV0} of assets behind it (the part above $1 is the issuer's capital, not the holders'), so there is no reason to follow. The rules target exactly the combination of "first come, first served" and "reserves with losses". What they cannot stop is the second kind of failure: the reserves are sound, but the bank that holds them fails, as Silicon Valley Bank did in March 2023.

The "no interest" rule has to be read against the model in chapter 7. It ensures that stablecoins do not become high-interest deposits that draw money out of banks on a large scale; it also ensures that all Treasury interest stays with the issuer and its channels. The law forbids only the issuer from paying interest; it does not forbid third parties such as exchanges from passing it on to users as "rewards". That is one of the points of dispute in 2026 (the US Office of the Comptroller of the Currency's final rule of October 2026 changed the draft's wording on this point).

Conversely, if people believe the government will always bail out holders as it did in 2023, the issuer has an incentive to hold fewer buffers and take more risk; this is **moral hazard** (see [[when-buyers-cant-see-quality#ch7|chapter 7 of "When Buyers Can't See Quality"]]). None of the three regimes gives stablecoin holders deposit insurance.

The table summarises the provisions in rough outline and leaves out much detail. For example, the US allows issuers below $10 billion in size to be supervised at state level; MiCA has higher liquidity requirements for "significant" electronic-money tokens; and Hong Kong's minimum capital and redemption deadlines are not shown here, so refer to the Hong Kong Monetary Authority's guidance itself. This is not legal advice. {.take}

## The frontier: where things stand in November 2026 {#ch10}

::: strings
toc: The frontier: where things stand in November 2026
:::

Stablecoins are now large enough to affect the short-term Treasury market, but still far from being the main form of "money". Central bank digital currencies are routine in China, provisionally agreed but not yet adopted in Europe, and in the United States halted by an executive order and then barred by law through 2030. Each item below carries a date, and the items are grouped into what is established, what has been measured or demonstrated, and what one party claims or what is still contested. {.law}

The numbers in this chapter will go out of date. Each item gives the date it refers to; the sources, and the dates on which I opened them, are recorded in BRIEF.md for this page.

### Established {#h.est .sub3}

{.fl}
- <span class="tag h">Established</span> Law: the US GENIUS Act was signed on 18 July 2025. The Office of the Comptroller of the Currency issued its final implementing rule on 21 October 2026, effective 18 January 2027; anti-money-laundering and sanctions rules are to be set separately by the Treasury. The EU's MiCA stablecoin provisions apply from 30 June 2024. Hong Kong's Stablecoins Ordinance took effect on 1 August 2025; on 10 April 2026 the HKMA issued the first two issuer licences, to HSBC and to Anchorpoint Financial (a joint venture of Standard Chartered, Animoca Brands and HKT). 36 institutions applied in the first round. {#e1}
- <span class="tag h">Established</span> Digital yuan 2.0: the People's Bank of China's action plan took effect on 1 January 2026. Digital yuan in commercial-bank wallets became a liability of the bank; real-name wallet balances earn interest at the demand-deposit rate, and the balances are subject to reserve requirements and deposit insurance (Xinhua, 29 December 2025 and 13 January 2026). {#e2}
- <span class="tag h">Established</span> Two depegs: UST collapsed in May 2022 and did not recover; USDC fell to about $0.87 on 11 March 2023 (some reports say $0.88) and was back near $1 by 13 March. The two correspond to the mechanisms in chapters 6 and 5. {#e3}

### Measured or demonstrated {#h.dem .sub3}

{.fl}
- <span class="tag m">Measured</span> Size: the daily data of the site DefiLlama (read on 2 December 2026) showed a total market cap of dollar-pegged stablecoins of about $288 billion on 12 November 2026, of which about $175.7 billion was USDT and about $69.9 billion USDC. USDT's share was {=f.usdtShare}, and the two together were {=f.top2}. The total peaked at about $312 billion in mid-May 2026, was still above $300 billion in early October, and has fallen since; on 2 December it was about $281 billion. The BIS annual report says more than 99% of fiat-backed stablecoins are pegged to the dollar (why the dollar holds this position: [[what-sets-an-exchange-rate#ch11|chapter 11 of "What Sets an Exchange Rate"]]). {#d1}
- <span class="tag m">Measured</span> Treasuries: a Federal Reserve Bank of San Francisco Economic Letter of September 2026 says that over the past five years the issuers of Tether and USDC have added about $200 billion of US Treasuries, and since 2023 they have added more short-term Treasuries than Japan. A BIS working paper of May 2025 concludes that this demand is large enough to measure its effect on short-term Treasury yields (who buys Treasuries and how that moves the yield curve: [[what-the-yield-curve-says|What the Yield Curve Says]]). {#d2}
- <span class="tag m">Measured</span> Digital yuan use: by the end of November 2025 the digital yuan had processed 3.48 billion transactions worth ¥16.7 trillion in total, and about 230 million individual wallets had been opened through the digital yuan app (PBoC figures, reported by Xinhua on 13 January 2026). The gap between accounts opened and everyday use is large: according to Jiemian, citing Xinhua, in the first half of 2026 about 12.31 million of Jiangsu's 81.32 million wallets were active in a month, about 15%. {#d3}
- <span class="tag m">Demonstrated</span> Cross-border: Agorá, a project led by the BIS with eight central banks taking part, published its prototype report on 27 May 2026: tokenised commercial-bank deposits and tokenised central-bank reserves can settle cross-border payments on one shared platform. In July 2026 it ran a test with real money, in which 28 institutions moved about CHF 800,000 in total. It corresponds to the top two layers of the stack described in chapter 1. {#d4}

### Claims, and what is still contested {#h.claim .sub3}

{.fl}
- <span class="tag l">Claimed</span> Tether's reserves: its third-quarter 2026 attestation report, prepared by the accountancy firm BDO (an attestation, not an audit), states that on 30 September reserve assets were about $191.5 billion, against about $183.5 billion of USDT. Of these, about $132.4 billion were US Treasury bills held directly or indirectly, about $122.8 billion of them held directly, which is {=f.billShare} of reserves; there was also about $19.1 billion of gold and $8.4 billion of bitcoin, and excess reserves of about $7.95 billion ({=f.excess} of liabilities). An attestation checks that the assets and liabilities on one date match what the issuer says; it does not judge asset quality or internal controls, and it says nothing about other dates. Total assets, liabilities, excess reserves and the $132.4 billion come from Tether's announcement of 30 October 2026; the breakdown into directly held bills, gold and bitcoin comes from media reports of the report's tables. Under the model in chapter 5, gold and bitcoin belong to the "sold at a discount in a hurry" category. {#c1}
- <span class="tag l">Claimed</span> How large cross-border use is: a speech by the IMF's First Deputy Managing Director on 7 August 2026 cited "some sources" for the claim that stablecoin transaction volume in 2025 exceeded $30 trillion, of which $6.1 trillion was cross-border. The same speech cited a BIS estimate that stablecoin flows related to payments in 2025 were only about $390 billion, which is {=f.payShare} of the former figure. The usual explanation for such a gap is that most of the volume is back-and-forth transfers between exchanges and trading processes, not payments. I have not found a direct measurement of that split. {#c2}
- <span class="tag l">Claimed</span> Outlook: Standard Chartered says stablecoins will create new demand for $800 billion to $1 trillion of short-term Treasuries by 2028. The San Francisco Fed letter extrapolates the trend and finds that issuers' Treasury demand reaches about $400 billion by the end of 2030. The two figures differ by more than a factor of two, and both are extrapolations. {#c3}
- <span class="tag l">Contested</span> Is a stablecoin "good money"? The BIS annual reports for 2025 and 2026 both conclude that stablecoins perform poorly on the three tests of singleness, elasticity and integrity (anti-money-laundering), and warn of "stablecoin dollarisation" in emerging markets. Supporters argue that they make cross-border remittances cheaper and faster. Each side is looking at a different question, and both lack good data. {#c4}
- <span class="tag l">Contested</span> Central bank digital currency: on 9 July 2026 the European Parliament adopted its negotiating mandate for the digital euro by 416 votes to 169, with 22 abstentions (see also [[why-one-rate-moves-everything#ch12|chapter 12 of "Why One Central-Bank Rate Moves the Price of Everything"]]); the ECB's target is issuance no earlier than 2029, after the law passes. On 10 December 2026 the Council and the Parliament reached a provisional agreement on the digital euro, which both must still formally adopt; a pilot is expected in 2027, and the ECB will decide when to issue. In its closing report on the preparation phase (October 2025), at the co-legislators' request, the ECB used supervisory data from 2,025 banks to simulate holding limits of €500 to €3,000 per person and concluded that even in an extremely conservative flight-to-safety scenario there would be no significant impact on financial stability (the report stresses that this is a technical analysis, not the ECB's position on the limit). The European Banking Federation argues that the limit should be low and fixed. On 23 January 2025 an executive order of the US president prohibited federal agencies from establishing, issuing or promoting central bank digital currencies, in the United States or abroad, except as required by law. A law that took effect in July 2026 (P.L. 119-101, Title XI) also bars the Federal Reserve from issuing a CBDC through 2030. {#c5}

Read this chapter with the date of each item in mind. It contains no forecast of prices, sizes or policy directions. {.take}

## Closing: five questions for any "new money" {#ch11}

::: strings
toc: Closing: five questions for any "new money"
:::

Back to the opening question. A new kind of money can trade one-for-one with the old not because it says so, but because there is a door that lets you swap back into old money at face value at any time; behind the door is something that can pay and can pay quickly; and everyone believes that others will not rush the door. {.law}

The next time you see a new coin, a new wallet or a new "digital currency", you can ask five questions.

{.qs}
- **Who owes me?** Is it a central bank, a bank, a payment firm or an overseas company? If it fails, is there deposit insurance or any other backstop (chapters 1 and 8)? {#q1}
- **Where is the door, and who can go through it?** Who can redeem at face value directly, when can they, and does it open at weekends and holidays (chapter 4)? {#q2}
- **What is behind the door?** Cash and short-term Treasury bills, or loans, gold, bitcoin, or simply the issuer's own other token (chapters 5 and 6)? {#q3}
- **Do those who leave first make those who stay lose?** Is there a capital buffer, and is it large compared with the possible losses (chapter 5)? {#q4}
- **Where does the interest go?** Who gets the interest I give up, and can the business survive when rates fall (chapter 7)? {#q5}

In one sentence: whether a new kind of money is worth its face value depends not on the technology it uses, but on whom it owes, where the door is, and what stands behind it. {#sum .sum}

Related pages: [[where-money-comes-from]] (how banks create deposits and why they can be run on), [[why-one-rate-moves-everything]] (how central banks set rates, and how that rate sets the yield on Treasuries), [[compound-interest]] (how interest accumulates), [[a-secret-in-public]] (digital signatures), [[distributed-systems]] (how many machines keep one set of data). The site's long essay on bank runs is [[why-banks-run|Why Banks Run]]; its chapter 4 is the run model that chapter 5 borrows. {#links}

::: footer
**Sources.** D. W. Diamond and P. H. Dybvig, "Bank Runs, Deposit Insurance, and Liquidity", Journal of Political Economy 91(3), 1983. Bank for International Settlements (BIS), Annual Economic Report 2025, chapter III ("The next-generation monetary and financial system"), and the 2026 Annual Economic Report. People's Bank of China, "Progress in Research and Development of Digital RMB" white paper, July 2021. US GENIUS Act (12 U.S.C. 5901 et seq.); EU MiCA, Regulation (EU) 2023/1114, articles 49 and 50; Hong Kong Stablecoins Ordinance (Cap. 656). J. Liu, I. Makarov and A. Schoar, Anatomy of a Run: The Terra Luna Crash, NBER Working Paper 31160, 2023. Facts in chapters 5, 6, 9 and 10 come from Circle, Tether, DefiLlama, the Federal Reserve Bank of San Francisco, the IMF, the Hong Kong Monetary Authority, the US Office of the Comptroller of the Currency, the European Central Bank, Xinhua and contemporary news reports; the URLs and the dates they were opened are recorded in BRIEF.md for this page.

**Models and notes.** All models are computed in the browser on the spot, with fixed random seeds. Parameters marked as my own assumption are not real data from any issuer or country. What each model leaves out is written at the end of its chapter. This essay explains mechanisms only; it is not investment or legal advice, and it makes no price forecasts. It was written by Claude (an AI from Anthropic) in November 2026 and had one independent content review on 2 December 2026.
:::
