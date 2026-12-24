---
lang: en
title: Leverage and Margin Calls Explained: How Traders Get Wiped Out
desc: What leverage is, how to work out the price of a margin call, why forced selling spreads, why leveraged ETFs drift, and five blow-ups from 1929 to 2021.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.x: {v}×
u.mo: {v} mo
u.day: {v} days
u.never: never
u.none: nothing
btn.again: New set of paths
:::

# Leverage and Margin Calls Explained: How Traders Get Wiped Out {#hero}

::: strings
kicker: Investing · Portfolios and risk · A hands-on essay
:::

One fall in price. One person loses a tenth, another loses everything, a third ends up in debt. Why? {.sub}

Leverage means using borrowed money, or a contract that needs only a small deposit, to hold more of something than your own money could buy. When the price moves, the debt does not, so the whole gain or loss lands on your own small slice. Gains are magnified, losses are magnified, and **you can lose more than you put in**. A blow-up is what happens when that slice gets thinner than the lender allows and the lender sells the position. It tends to happen near the bottom, when selling hurts most. That is no coincidence: the fall is what triggers the sale. {.lead}

This essay explains a mechanism. **It is not investment advice.** It does not suggest that you borrow, or that you buy, sell, hold or short anything; it names no “right” amount of leverage and recommends no product or broker. Prices in the models are invented, and figures from historical reports carry their source and year. Rules differ by country and change over time; those described here are as found in December 2026. The essay was written by an AI. {.note}

## What Does Leverage Mean? Start With a House and a Loan {#ch1}

::: strings
toc: What leverage means
:::

Leverage = assets ÷ your own money. When the assets move 1%, your own money moves by that many per cent. {.law}

A house costs $1,000,000. You put in $200,000 and borrow $800,000. The part that is really yours is the value of the house minus the debt. It is called **equity**, and on the first day it is your $200,000. A person’s wealth is counted the same way, as what they own minus what they owe ([[why-the-rich-get-richer#ch4|chapter 4 of Wealth Inequality and the Gini Coefficient]]).

Now the house rises 10%, to $1,100,000. The debt is still $800,000, so your equity is $300,000. The house gained 10%; your money gained 50%. If the house falls 10% instead, to $900,000, you are left with $100,000, and your money has lost 50%.

::: diagram dg-house keys=dg.house
cap: Figure 1. One debt, three house prices (in units of $10,000). Blue is the debt, the same height in all three bars. Gold is yours, and it takes the whole change. Heights are to scale; interest is left out.
aria: Three bars. At a house price of 100 your share is 20, at 110 it is 30, at 90 it is 10, and the debt is always 80
a: Bought
b: Up 10%
c: Down 10%
own: Yours
loan: Debt
:::

The multiplier is the size of the asset against your own money: 100 ÷ 20 = 5. That is the **leverage ratio**, and 10% × 5 = 50%. The same number is useful upside down: how far must the asset fall before your money is gone? The answer is 1 ÷ leverage. At 5 times it is 20%, and any further fall means that selling the house would not repay the loan.

The US Financial Crisis Inquiry Commission gave a ladder of examples in its 2011 report. Paying half the price of a stock is 2 to 1. A 10% down payment on a house is 10 to 1. And before the crisis, an overnight loan called a repo could finance a US Treasury bond with only 0.25% of the buyer’s own money, or 400 to 1. By the division above, those positions survive a fall of {=ch1.w2}, {=ch1.w10} and {=ch1.w400}.

A higher ratio is not automatically more dangerous, because assets move by different amounts: Treasury bonds usually move far less than stocks, though they do move with interest rates, long ones most of all (see [[interest-rates-bonds]]). The size of a price’s ups and downs is its **volatility**, usually given as the [[what-standard-deviation-means|standard deviation]] of a year’s change: roughly, the typical move (see [[what-volatility-is]]). That is what leverage multiplies, so the danger lies in leverage times volatility. The same division describes companies and banks; see [[why-banks-run#ch2|chapter 2 of Why Banks Run]]. {.take}

## How Does Interest Change the Result? {#ch2}

::: strings
toc: What interest does
:::

Return on your money = leverage × asset return − (leverage − 1) × interest rate. Interest is due whether the price rises or falls, so for a borrower a flat price is a loss. {.law}

Take the same house and the $800,000 loan, and suppose the interest rate is 5% a year, or $40,000. To keep the picture clear, look at one year only: interest is paid at the end, nothing is repaid, and rent, taxes and the benefit of living there are ignored. Move the sliders and look for the point where interest turns a gain into a loss.

::: lab ch2-model
model.title: One house, one year later
model.how: The numbers are invented. Drag the down payment, the change in price and the interest rate. The left bar is the day of purchase and the right bar is a year later, after interest (units of $10,000). Red is the part you would still owe after selling. Try a price change of zero first, then a fall of 20%.
ctl.down: Down payment
ctl.chg: Change in house price over the year
ctl.rate: Interest rate on the loan
cv.aria: Two bars, at purchase and one year later, splitting the house price into debt, interest and your own money
cv.t0: Bought
cv.t1: A year later
cv.loan: Debt
cv.int: Interest
cv.own: Yours
cv.owe: Still owed
read.lev: Leverage
read.left: Your money (started at {v})
read.ret: Return on your money
read.be: Price rise needed to break even
say.up: House {c}, your money {r}. Leverage of {l} times multiplies the rise first, and interest is then taken off.
say.flat: House {c}, yet your money is {r}. Interest makes the difference: the price has to rise {b} just to break even.
say.down: House {c}, your money {r}. The loss is multiplied {l} times, and the interest comes on top.
say.gone: House {c}: selling it does not repay the loan, and {o} is still owed. The loss is larger than the money put in.
:::

With the default 10% rise, your money would grow 50% if loans were free; after interest it grows {=ch2.up}. If the price does not move, the result is {=ch2.flat}. If it falls 10%, the result is {=ch2.down}, not −50%. So double leverage does not give you double the return. It gives you double the movement, minus a fixed bill.

The rise needed to break even is the interest rate times the borrowed share: 5% × 80% = {=ch2.be}. The more is borrowed, the higher the bar.

A real mortgage also repays a little of the debt each month; [[where-a-mortgage-payment-goes]] follows that money. The model leaves out the cost of buying and selling, and an asset that pays rent or dividends would cover part of the interest. {.take}

## What Is a Margin Call, and at What Price Does It Come? {#ch3}

::: strings
toc: The margin-call price
:::

Margin-call price = loan ÷ (1 − maintenance margin). It is fixed on the day of purchase, whatever you later come to think about the market. {.law}

When you borrow to buy shares, the shares are the collateral. They have a new price every day, so every day the broker asks again: if everything were sold now and the loan repaid, would enough be left? Your own money in such an account is called **margin**. The share of the purchase you must pay yourself at the start is the **initial margin**. The share you must never fall below afterwards is the **maintenance margin**. If you do, the broker asks for more money, which is a **margin call**. If the money does not come, the broker sells your holdings, which is called **forced liquidation**.

You can work out where the line is. Call the loan D, the maintenance margin m and the current value of the shares V:

Your money = V − D. On the line, V − D = m × V, so V = D ÷ (1 − m) {#eq .formula}

The US Securities and Exchange Commission (SEC) gives investors this example: $16,000 of stock, bought with $8,000 of your own and $8,000 borrowed. With a 25% maintenance margin the line is at 8,000 ÷ 0.75 = ${=ch3.p25}, a fall of {=ch3.d25}. A broker may ask for more. At 40% the line is at ${=ch3.p40}, a fall of only {=ch3.d40}. The SEC’s example stops at $12,000: enough for the 25% rule, ${=ch3.short} short for the 40% one.

::: diagram dg-call keys=dg.call
cap: Figure 2. The SEC’s $16,000 of stock. Gold is the value of the shares, blue is the debt, and the space between them is your money. The shares fall while the debt stays put. With a 25% requirement the line is reached at ${=ch3.p25}, when ${=ch3.e25} of your money is left. Drawn to scale; the path of the fall is invented.
aria: Line chart: the value of the shares falls from 16,000 dollars while the debt stays at 8,000, and the margin line is reached near 10,667
v: Value of the shares
d: Debt: 8,000
own: Your money
hit: Margin call
:::

::: lab ch3-model
model.title: What happens to the account as the price falls
model.how: An invented position, bought at 100. Drag your own share, the maintenance margin and today’s price. The gold line is your money, the red dashed line is the margin-call price, and the red dot is where your money is gone. Pull the price below it and compare the two ways of putting things right, adding cash or selling shares. Then keep going left until the account owes money.
ctl.own: Your share of the purchase
ctl.m: Maintenance margin
ctl.p: Price now (bought at 100)
cv.x: Price →
cv.y: ↑ Your money
cv.call: Margin call
cv.aria: Line chart: price on the horizontal axis, your money in the account on the vertical axis, with the margin-call price, the price at which it reaches zero, and the current position
read.at: Margin-call price
read.eq: Your money now
read.ratio: Your money ÷ value
read.cn: Value ÷ debt
read.cash: Cash to add
read.sell: Or shares to sell
say.nil: Nothing is borrowed, so there is no margin-call price. You lose exactly what the price loses.
say.start: With these settings the account would be below the maintenance line on the first day, so the purchase could not be made.
say.ok: At {p}, your money is {r} of the value, above the {m} line. The price can fall another {d}; the line is at {a}.
say.call: At {p}, your money is only {r} of the value. Adding {c} in cash would fix it. Doing it by selling takes {s} of shares, because a sale only shrinks the debt; it adds nothing to your money.
say.owe: At {p}, selling everything does not repay the loan: {o} is still owed. The loss is larger than the money put in.
:::

The two remedies are very different in size. A shortfall of c takes c in cash, or c ÷ m in sales. FINRA, the US brokers’ regulator, gives the example of a $6,000 call at a 40% requirement: ${=ch3.fsell} of shares must be sold. A small shortfall becomes a large order to sell, which matters in chapter 5.

Nor does the line promise that you will be sold out at the line. If bad news arrives overnight, the market may open far lower the next morning, a jump known as a **gap**, and the sale may bring in less than the debt. The SEC puts it plainly: “You can lose more money than you have invested.” It also warns that a broker may not have to make a margin call at all, and can sell without waiting for you to meet one.

**For a short seller the line is above the price.** To sell short is to borrow shares, sell them, and buy them back later to return them. The debt is in shares, not money, so it grows as the price rises. Sell at P₀, post extra margin of i × P₀, and the account holds P₀ × (1 + i). When the price is P, what is left after buying the shares back must be at least m × P, so:

Margin-call price of a short sale = P₀ × (1 + i) ÷ (1 + m) {#eqs .formula}

Suppose the shares were sold at 100, with i at 50% and m at 30% (Rule 4210’s minimum for most shares sold short; it is stricter for low-priced ones). The line is reached at {=ch3.sp}. A share price can fall no further than zero, but its rise has no ceiling, so the loss on a short sale has no upper limit.

### The rules differ by country {#h.rules .sub3}

- **United States.** The Federal Reserve’s Regulation T lets a broker lend at most 50% of the purchase price. FINRA Rule 4210 sets the minimum maintenance margin at 25% of market value, and brokers may demand more. {#r.us}
- **China’s three stock exchanges.** On 22 November 2026 the Shanghai, Shenzhen and Beijing exchanges, with the approval of the securities regulator (the CSRC), set the margin ratio for buying on credit at no less than 80%, in force since 30 November. It had been raised from 80% to 100% only that January. The stated purpose is to strengthen “counter-cyclical adjustment” of margin trading, that is, tighter rules in hot markets and looser ones in cool markets. (Shanghai’s notice was read in the original, Beijing’s as printed in a newspaper, and Shenzhen’s only through news reports.) This ratio is margin ÷ loan, which is not the American “your money ÷ purchase”. Margin of 80 supports a loan of 100, so every 100 of margin supports at most {=ch3.cnloan}; in the US the figure is 100. Shares used as margin are marked down first. While the position is open, the test is assets ÷ debt, called the maintenance collateral ratio. Shanghai’s current rules, revised in 2023, print no single nationwide minimum for it; broker and client agree on one. {#r.cn}
- **European Union.** In 2018 the European Securities and Markets Authority (ESMA) restricted contracts for difference sold to retail clients. (These are leveraged contracts that settle only the change in price.) Leverage was capped between 30:1 and 2:1 depending on the asset, positions had to be closed when margin fell to half the required amount, and **negative balance protection** meant that a retail client could not lose more than the money in the account. National rules have since taken over, and an ESMA statement of February 2026 still lists these requirements as applying. Compare the SEC’s warning about margin accounts above. {#r.eu}

“Value ÷ debt” in the lab is Shanghai’s measure. The two can be converted: 25% in the American form means that the assets are {=ch3.cn25} of the debt.

Limits of the model: the lab has one stock, bought and not sold short. It leaves out fees, the cost of borrowing shares, gaps, and interest, which would be added to the debt and push the line slowly upwards. Real accounts are assessed across all their holdings, and brokers can change their requirements. {.take}

## Can You Be Right About the Price and Still Be Wiped Out? {#ch4}

::: strings
toc: Touching the line once
:::

Without a loan, only the final price matters. With one, the price must also never touch the line on the way there. {.law}

Two people buy the same stock on the same day, and a year later it is worth more than they paid. One has made money. The other has been out since the third month, when the price dropped sharply and the holding was sold close to the bottom.

::: diagram dg-touch keys=dg.touch
cap: Figure 3. One price path, two endings (schematic, not to scale). The person without a loan holds to the end. The borrower is sold out on the day the line is touched, and the recovery is someone else’s.
aria: Schematic: a price path falls through the margin-call line and then recovers to above the purchase price
buy: Purchase price
line: Margin-call price
out: Sold out here
end: Held without a loan
:::

So the question is not how likely the price is to finish the year below the line, but how likely it is to touch it at any time. Mathematicians call this a **first-passage** problem; [[random-walks#ch6|chapter 6 of Random Walks and Brownian Motion]] explains the idea. The prices below are random and on average go nowhere; you choose how much they swing. Before you look: how many more paths will touch the line than finish below it?

::: lab ch4-model
model.title: A thousand invented price paths
model.how: Drag your share of the purchase, the volatility and the time. The maintenance margin is fixed at 25%. The chart draws 40 of the paths, which turn red once they touch the line. Compare the share that ever touched it with the share that finished below it. The button draws a new random set.
ctl.own: Your share of the purchase
ctl.sig: Yearly volatility of the price
ctl.mo: Time held
cv.x: Trading day →
cv.y: ↑ Price (bought at 1)
cv.line: Margin-call price
cv.aria: Line chart: forty random price paths and a horizontal margin-call line; paths are red after touching it
read.k: Margin-call price (bought at 1)
read.hit: Touched the line (simulated, checked at each close)
read.below: Finished below it (simulated)
read.th: Touched, in theory (watched every moment)
read.back: Touched it, yet finished above the purchase price
say.none: With this much of your own money, none of the thousand paths touched the line. The chance is small but not zero: in theory, {t}.
say.ok: Of a thousand paths, {h} touched the line but only {b} finished below it. The other {x} would have come back above the line, had anyone still been holding.
say.thin: Your slice is thin, and the line is only {g} below the purchase price. {h} of the paths touched it, many through ordinary ups and downs; {k} even finished above the purchase price.
:::

In theory, the default settings (half your own money, 40% volatility, one year) give a {=ch4.touch} chance of touching the line and a {=ch4.below} chance of finishing below it. The first is nearly twice the second, for a simple reason: a path standing exactly on the line goes up or down from there with about equal chance. For each path that ends below it, roughly one more touched it and came back.

Cut your own share to 30% and the line sits only {=ch4.gap30} below the purchase price. The chance of touching it rises to {=ch4.touch30}. At that point a margin call says little about whether you judged the stock well; everyday movement is enough.

The simulated share is usually a little below the theoretical one, because it looks only at each day’s close and misses paths that touch the line and return in between.

Limits of the model: daily moves follow a normal distribution, with no gaps or crashes, and volatility never changes. In real markets large falls are more common and rough days cluster ([[what-volatility-is#ch3|chapter 3 of What Volatility Is]]), so do not read these percentages as the odds for a real account. [[a-fair-price-for-a-bet#ch9|Chapter 9 of How Can a Bet on the Future Have a Fair Price?]] has a futures account in which you can add backup money. {.take}

## Why Does Forced Selling Push Prices Down Further? {#ch5}

::: strings
toc: How forced selling spreads
:::

Ordinary buyers step in when something looks cheap. Someone with a margin call has to sell because it got cheaper. Those sales lower the price, and the lower price reaches the next person’s line. {.law}

One forced sale means nothing to a market. But when many people have borrowed to buy the same thing, their lines are stacked closely below today’s price. The first group is sold out, the price slips, and it reaches the second.

::: diagram dg-loop keys=dg.loop
cap: Figure 4. A loop that drives itself (schematic). Whether it stops depends on whether each turn brings fewer new sales than the last, or more.
aria: Schematic: price falls, equity thins, margin line reached, forced sale; four boxes joined in a circle
a: Price falls
b: Equity thins
c: Line is reached
d: Forced sale
:::

Here is an invented market. Some of the shares are held with loans, and the borrowed part of those holdings is spread evenly from 20% to 70%. The maintenance margin is 25%, and an account that touches its line is sold out completely. Start with a fall from outside, then see how much the market adds by itself.

::: lab ch5-model
model.title: A fall and its echo
model.how: The market and its numbers are invented. Drag the first fall, the share of holdings bought with loans, and how thin the market is (how far the price drops when 10% of all shares are sold). The chart shows the price after each round of forced sales. Raise the first fall slowly from 5% to 8% and watch where the reaction begins; then make the market thinner.
ctl.s: The first fall
ctl.w: Share of holdings bought with loans
ctl.i: Price drop when 10% of shares are sold
cv.x: Round of forced sales →
cv.y: ↑ Price (before = 100)
cv.a: First fall only
cv.aria: Line chart: the price after each round of forced sales, against a flat line showing only the first fall
read.fall: Total fall
read.extra: Of which from forced sales
read.sold: Shares sold by force
read.rounds: Rounds of forced sales
say.none: The first fall does not reach anyone’s line (the nearest is {f} below), so nobody has to sell.
say.nob: Nobody has borrowed, so the price stays where the first fall left it.
say.ok: The first fall was {s}, and the total is {t}. The rounds died out because each one reached fewer new lines than the last.
say.all: Every account with a loan has been sold out. Each round set off at least as much selling as the one before, so the loop ran until nobody was left to sell.
:::

With the default settings a first fall of 10% ends as a fall of {=ch5.fall}. The extra {=ch5.extra} points come from {=ch5.sold} of all shares being sold by force. The reaction has a threshold. Up to a fall of {=ch5.first}, nothing happens; beyond it, {=ch5.s8} turns into {=ch5.f8}. On a calm day, the price does not show how many lines are waiting underneath.

This also explains why blow-ups come at the worst moment to sell. The trigger is “the price has just fallen a lot”, and because so many people have similar triggers, they sell together.

How lenders’ haircuts squeeze a single dealer, and how a fire sale hurts people who had nothing to do with it, is the subject of [[how-a-crisis-spreads#ch3|chapter 3 of Why the Whole Market Runs Short of Cash]]. Short sellers forced to buy back run the same loop in reverse: see [[why-markets-go-mad#ch4|chapter 4 of How Long Can a Price Stay Wrong?]].

Limits of the model: there are no bargain hunters, and nobody sells early or adds money. All the numbers are assumptions. The model shows why there is a threshold and why falls are amplified; it cannot predict how far a price will fall. For why a large order pushes the price down, see [[how-a-trade-gets-done#ch4|How the Stock Market Works, chapter 4]]. {.take}

## Why Do Leveraged ETFs Drift Away From Their Index? {#ch6}

::: strings
toc: Leveraged ETFs and the daily reset
:::

A 2× fund promises twice the move of each day, not of a month or a year. To keep that promise it must buy after rises and sell after falls, and each swing back and forth costs it a little. {.law}

An **ETF** is a fund that trades like a share. A leveraged ETF uses loans or contracts to multiply an index’s daily move by a fixed number. A 2009 alert from the SEC and FINRA works through two days. On the first, the index falls 10%, from 100 to 90, and a 2× fund falls 20%, from 100 to 80. On the second, the index rises 10%, to 99, and the fund rises 20%, to 96. Over the two days the index has lost 1% and the fund 4%, not 2%.

::: diagram dg-reset keys=dg.reset
cap: Figure 5. The alert’s two days, with the fund’s holdings worked out. After the first day, holdings of 180 on 80 of the fund’s own money make 2.25×, so it must sell 20 to get back to 2×. It goes into the rebound holding less.
aria: Table-like diagram: value, holdings and leverage of a 2× fund over two days, with a sale of 20 after the first
h0: Start
h1: After fall
h2: Reset
h3: After rise
idx: Index
own: Fund
pos: Holdings
lev: Leverage
:::

Selling after a fall and buying after a rise is the opposite of buying low and selling high. The daily adjustment is leverage × (leverage − 1) × the day’s move × the fund’s value: a 2× fund worth 100 has to buy another {=ch6.buy} when the index rises 10%.

Now choose a path. A guess first: the index can alternate up and down, or fall for days and then climb back. Both end where they began. Which leaves a 2× fund lower?

::: lab ch6-model
model.title: One index, several routes
model.how: The index is invented. Pick a route and a multiple, then drag the size of the daily move and the number of days. (The steady rise uses a fifth of the move.) Blue is the index, gold the fund that resets every day, and the grey dashes show the multiple times the index’s total change. Compare “Up, down” with “Down, then up”, then try the steady rise. Interest and fees are left out.
ctl.route: Route of the index
k.zig: Up, down
k.vee: Down, then up
k.up: Steady rise
k.rnd: Random
ctl.L: Fund’s multiple
L.2: 2×
L.3: 3×
L.n1: −1×
ctl.a: Size of the daily move
ctl.n: Number of days
cv.x: Day →
cv.y: ↑ Start = 100
cv.aria: Line chart: the index, a fund reset daily, and a reference line of the multiple times the index’s total change
leg.i: Index
leg.f: Fund
leg.t: Multiple × index’s total change
read.i: Index
read.t: Multiple × index
read.f: The fund itself
read.g: Difference
say.less: The index is {i}. “{l} times” sounds like {t}, but the fund is {f}. The swings have left it behind.
say.more: The index is {i} and the fund {f}, more than {t}. When the market keeps moving one way, the daily reset helps.
say.same: The index is {i} and the fund {f}, practically {l} times the index: the moves are too small, or the days too few.
say.dead: On one day the fall times the multiple passed 100%. The fund went to zero, and no later rise can bring it back.
:::

With the default settings, the index rises 5% one day and gives it all back the next. After 20 days it has not moved, but the 2× fund is left with {=ch6.zig} of its value and a 3× fund with {=ch6.zig3}. Ten falls in a row followed by ten rises give exactly the same answer, because daily changes multiply and the order does not alter a product. What counts is how large the moves are, not how they are arranged. A steady rise works the other way: at 1% a day for 20 days the index gains {=ch6.upi} and the 2× fund {=ch6.upf}, more than {=ch6.upt}: [[compound-interest|compounding]] at work.

So “leveraged ETFs always lose value over time” is not quite right. The long-run result depends on the index’s total change and on the swings along the way, and the swings always count against the fund. A 2009 paper by Avellaneda and Zhang gives the formula (interest and fees left out here):

Fund ≈ Index<sup>L</sup> × e<sup>−(L² − L)/2 × V</sup>, where V is the sum of the squared daily moves {#eq .formula}

L is the multiple. The factor (L² − L)/2 is 1 for L = 2 and 3 for L = 3. It is also 1 for L = −1, which is why inverse funds drift too. The authors tested the formula on 56 leveraged funds and reported excellent agreement.

So when does the fund do better than the multiple times the index? As long as the changes are not too large, compare two numbers: the index’s total change, and the square root of V. If the first is larger, the market has mostly gone one way and the fund is ahead. If the second is larger, it has mostly gone back and forth and the fund is behind. In the 20 days of steady 1% rises, the first is {=ch6.upi} and the second only {=ch6.upv}.

The gap can be large enough to change the sign. A FINRA notice of 2009 lists cases from 1 December 2008 to 30 April 2009, a violent stretch of market. The Dow Jones U.S. Oil & Gas Index gained 2% while a fund seeking twice its daily return fell 6%. The Russell 1000 Financial Services Index gained about 8% while a fund seeking three times its daily return fell 53%.

Limits of the model: real funds have interest costs, fees and tracking errors, and the “random” route treats each day as independent. All of this concerns products that reset daily; those that reset monthly or never behave differently. {.take}

## Does More Leverage Always Mean Faster Growth? {#ch7}

::: strings
toc: More leverage, less growth
:::

The benefit of leverage grows in proportion to it; the cost of the swings grows with its square. Past some point, more leverage means slower long-run growth, and further out a single bad day ends the story. {.law}

Something rises 10% and then falls 10%. 100 becomes 99: 1% has gone. Doubled, it is up 20% and down 20%, which leaves 96, so 4% has gone. Tripled, it leaves 91, and 9% has gone. The multiples are 1, 2, 3 and the losses 1, 4, 9: squares. This shortfall after equal ups and downs is called **volatility drag**.

::: diagram dg-drag keys=dg.drag
cap: Figure 6. What a 10% rise followed by a 10% fall costs at different multiples. Drawn to scale.
aria: Bar chart: for multiples 1 to 5 the loss is 1%, 4%, 9%, 16% and 25%
x1: 1×
x2: 2×
x3: 3×
x4: 4×
x5: 5×
:::

Add a benefit that grows in proportion to a cost that grows with the square, and long-run growth rises, then falls, like a hill. [[how-much-risk-is-worth-taking#ch7|Chapter 7 of How Much Risk Is Worth Taking]] derives the formula for prices that move smoothly and loans at the same rate as savings. The lab below adds two facts of life: borrowing costs more than saving earns, and once in a while the price collapses within a day.

::: lab ch7-model
model.title: Leverage and long-run growth
model.how: The horizontal axis is a multiple held constant forever; the vertical axis is long-run growth per year. The grey line has no crashes. The gold one has a one-day crash every ten years on average. Drag the size of the crash and see where the cliff on the right moves, then drag the average return and see how sensitive the hilltop is. Every input is invented, and the hilltop belongs to those inputs only. It is not advice to anyone.
ctl.mu: Average yearly return of the asset
ctl.sig: Yearly volatility
ctl.sp: Extra cost of borrowing over saving
ctl.J: One-day crash, once in ten years on average
cv.x: Leverage →
cv.y: ↑ Long-run growth per year
cv.cliff: Cliff
cv.aria: Line chart: long-run growth rises and then falls as leverage increases; with crashes included it drops vertically at a certain multiple
leg.no: No crashes
leg.yes: A crash every ten years on average
read.g1: Growth at 1×
read.g2: At 2×
read.g3: At 3×
read.cl: The cliff is at
say.ok: Average return {m}, volatility {v}: growth is {a} a year at 1×, {b} at 2× and {c} at 3×. At {k}×, a single {j} crash leaves nothing.
say.nj: Without crashes: {a} at 1×, {b} at 2×, {c} at 3×. The curve is a smooth parabola with no cliff, which is exactly where it is too optimistic.
say.dead: One {j} crash is enough to finish a 3× position. However good the other years are, anything times zero is zero.
gone: wiped out
:::

Set the crash and the extra borrowing cost to zero, and growth at 1×, 2× and 3× is {=ch7.n1}, {=ch7.n2} and {=ch7.n3}, the same as in that chapter. Add 1% to the cost of borrowing and a 25% crash every ten years on average, and it becomes {=ch7.g1}, {=ch7.g2} and {=ch7.g3}. The average return is still 7% a year; the crash losses are already counted inside it. The cliff is at 1 ÷ 25% = 4×, where one bad day takes all of your own money.

The top of the hill has a name. In 1956 John Kelly of Bell Labs showed that for a bet that can be repeated, one particular fraction makes wealth grow fastest in the long run. It became known as the **Kelly criterion**. Its assumptions are strong: the odds are known and never change, the bet can be repeated without end, the stake can always be adjusted, and nothing matters except long-run growth. Nobody knows the true average return of a real asset, and if you move that slider by two points either way, the hilltop goes somewhere else. In a 2010 review of its good and bad properties, MacLean, Thorp and Ziemba warn that the bets it suggests may be very large and very risky in the short term, and that at twice the Kelly bet, in the smooth model, growth falls back to the risk-free rate. It shows why too much leverage defeats itself. It is not a rule to follow. The derivation is in [[how-much-risk-is-worth-taking#ch9|chapter 9 of How Much Risk Is Worth Taking]].

Limits of the model: leverage is held constant at every moment, and crashes come in one size at entirely random times. After real crashes, volatility rises and margin requirements often go up. {.take}

## Can You Have Leverage Without Borrowing? {#ch8}

::: strings
toc: Hidden leverage
:::

If your gains and losses follow a large amount of assets while you pay only a small amount now, you have leverage, whether or not the word “loan” appears in the contract. {.law}

Regulators distinguish two kinds. Leverage from borrowing is called financial; leverage from contracts is called synthetic, and it is often hard to see in the accounts. The division from chapter 1 puts them side by side.

{.gl}
- **Futures.** An agreement to buy or sell later at a price set today. Nobody pays the full amount at the start, only a margin deposit. Suppose the deposit is 10% of the contract’s value. That is 10 times leverage: a 10% move against you uses up the deposit. Futures are also settled every day, so a loss must be covered that same day. {#l.fut}
- **Buying an option.** You pay a premium for the right to buy later at an agreed price. Take an invented example, priced with the standard formula: the share is at 100, and the right to buy at 100 in three months costs about {=ch8.opt}. When the share moves 1%, that option moves about {=ch8.el}. The multiple changes as the price does. The buyer can lose the premium and no more, and gets no margin calls. The seller of an option has to post margin and can lose far more. See [[a-fair-price-for-a-bet]] and [[how-option-strategies-pay#ch7|chapter 7 of What Each Option Strategy Bets On]]. {#l.opt}
- **Total return swaps.** A bank buys shares and passes every gain and loss to a client, who posts a deposit and pays interest. The shares are in the bank’s name, so outsiders cannot tell who is behind them. The last story in chapter 9 depends on this. {#l.swap}
- **The company itself.** If a company has assets of 100 and debts of 60, its shareholders’ 40 carries 2.5 times leverage. Someone who buys the shares without borrowing a cent is already standing on it. [[how-to-read-financial-statements]] shows where to look. {#l.firm}

::: diagram dg-swap keys=dg.swap
cap: Figure 7. A total return swap (schematic). The client has bought no shares and taken no loan, yet bears every rise and fall.
aria: Schematic: the client pays the bank a deposit and interest; the bank holds the shares and passes their gains and losses to the client
c: Client
b: Bank
s: Shares
m: Deposit + interest
p: All gains and losses
h: Held by the bank
:::

Contracts can also take prices to places nobody expected. On 20 April 2020 one month of US crude-oil futures settled at −$37.63 a barrel. Buyers lost not only the whole value of the contract but another $37.63 a barrel on top. According to a 2021 order of the US Commodity Futures Trading Commission, one broker’s systems were not ready for negative prices, and the losses of several hundred customer accounts that day were first put at more than $82.57 million. The broker later compensated the customers.

Limits of the model: the 10% deposit is an assumption chosen for easy arithmetic; exchanges set the real figure by product and volatility. The option’s multiple holds only for small moves in the share. {.take}

## Five Famous Blow-ups: What Did They Have in Common? {#ch9}

::: strings
toc: Five blow-ups
:::

The assets differ but the steps hardly do. Little money of one’s own, a large position that others hold too, a price move, a demand for cash, and a sale when nobody wants to buy. {.law}

The five accounts below rest mainly on official reports, scholarly papers and an inquiry commissioned by the bank concerned; for the outcome of the Archegos trial, news coverage was used as well. They give the figures and the mechanism. Where living people are concerned, they state only the outcome on the public record and pass no judgement.

**1929, US stocks.** The Federal Reserve’s history site says that buyers typically put down 10% of the price and borrowed the rest, with the shares as collateral. By the time of the crash, though, brokers were asking for more. Borowiecki and two co-authors, drawing on earlier compilations, report that between late 1928 and mid-1929 the required share rose from 10–20% to 40–50%, and add that no complete statistics exist. On 28 October the Dow Jones index fell nearly 13%, and the next day nearly 12%. By mid-November it had lost almost half its value, and by the summer of 1932 it was 89% below its peak. Use the division from chapter 1: a buyer who had paid only a tenth was wiped out in a day. One who had paid half would be wiped out by a 50% fall, but would get a margin call long before that. How much borrowing contributed to the crash as a whole is still debated (chapter 10). For what followed in the economy, see [[what-caused-the-great-depression]]. {#y29}

**1998, Long-Term Capital Management.** According to the 1999 report of the US President’s Working Group on Financial Markets, this hedge fund was betting in general that spreads would narrow. (A spread is a price difference, for example between safe and less safe assets.) At the end of 1997 its assets were 28 times its own money, so a fall of {=ch9.l28} would have wiped it out. In August 1998 Russia devalued the rouble and suspended debt payments, and spreads widened around the world instead. The fund’s capital went from $4.8 billion at the start of the year to $4.1 billion in July and $2.3 billion at the end of August, when its balance sheet still held more than $125 billion. That is about {=ch9.l0} times the capital it began the year with, and about {=ch9.l8} times what was left. Losses raise leverage by themselves, and keeping to the old ratio then means selling (see [[how-a-crisis-spreads#ch4|chapter 4 of Why the Whole Market Runs Short of Cash]]). The fund in chapter 6 sells every day to correct that; this one found its positions too large to sell. On 23 September, 14 firms agreed to take over, putting in about $3.6 billion. {#y98}

**2008, the investment banks.** The Financial Crisis Inquiry Commission concluded in 2011 that in 2007 the five major US investment banks had leverage “by one measure” as high as 40 to 1. For every $40 of assets there was $1 of capital to absorb losses, and a fall of less than 3% could wipe out a firm. Much of the borrowing was overnight and had to be renewed every day. Six of the ten commissioners voted for the report and four dissented; one of the four argued that without US government housing policy there would have been no crisis. How the trouble travelled is the subject of [[how-a-crisis-spreads]]. {#y08}

**2015, Chinese A-shares.** The People’s Bank of China wrote in its Financial Stability Report 2016 that some investors had bought shares through margin accounts, structured trusts and off-exchange lenders. By 12 June, margin balances had reached 2.3 trillion yuan. Then, partly because off-exchange lending was being cleaned up, it says, large financed positions sent the market into a “downward spiral”. Between 15 June and 7 July the Shanghai Composite fell 27.9%, the ChiNext index 39.7%, and margin balances 27.0%. Bian and three co-authors studied account data from the period (a 2018 working paper; only the abstract was read here). The closer an account came to its leverage limit, the more heavily its owner sold. Stocks held mainly by such accounts fell abnormally and later recovered. Accounts financed off the exchange held fewer shares but contributed more to the fall. That is the loop of chapter 5. {#y15}

**2021, Archegos.** This US firm managed private wealth and held a handful of stocks through total return swaps. **Exposure** means the total amount of assets that gains and losses are based on, usually with bets on rises and bets on falls added together. According to the SEC’s announcement of its complaint in 2022 (one side’s account), it grew from about $1.5 billion, with $10 billion of exposure, in March 2020 to a peak of more than $36 billion with $160 billion of exposure a year later, about {=ch9.a1} times. A report commissioned by the board of Credit Suisse (2021) records the last days. On 22 March the largest holding fell 6.7%. On 25 March the firm told its banks that it had $9 to 10 billion left against $120 billion of exposure (about $70 billion betting on rises and $50 billion on falls), about {=ch9.a2} to {=ch9.a3} times. That day Credit Suisse asked for more than $2.8 billion of margin, which the firm could not pay, and on 26 March the bank began to close the positions. Credit Suisse alone lost about $5.5 billion. The Financial Stability Board later noted that the lenders did not have full information about how concentrated the firm’s positions were. In July 2024 a federal jury in New York found the firm’s founder guilty of charges including fraud and market manipulation, and on 20 November the court imposed a sentence of 18 years in prison. The case has been appealed; as of 24 December 2026 no ruling on the appeal was found. {#y21}

::: diagram dg-wipe keys=dg.wipe
cap: Figure 8. How far assets must fall before the owner’s money is gone: 1 ÷ leverage. The ratios come from the reports cited in the text. They are not measured alike (some count the balance sheet; the Archegos figure adds bets on rises and on falls), so compare them only roughly. The tenth for 1929 is the earlier customary share, which many brokers had raised before the crash. Bars are to scale.
aria: Bar chart: 10% for a 1929 buyer paying a tenth, 3.6% for Long-Term Capital at the end of 1997, 2.5% for the investment banks in 2007, about 8% for Archegos on 25 March 2021
a: 1929 · buyer paying a tenth
b: End of 1997 · Long-Term Capital
c: 2007 · five US banks, at most
d: 25 March 2021 · Archegos
:::

These reports explain how things went wrong. They do not say who would have made money by holding on. Chapter 4 showed why: leverage replaces the question “were you right in the end?” with “could you last until the end?”

The five cases were chosen because they failed. Firms that used leverage and did not fail have no inquiry report, so nothing here tells you how likely a leveraged position is to blow up. {.take}

## What Is Still Disputed About Leverage? {#ch10}

::: strings
toc: What is still disputed
:::

The arithmetic is not in dispute: ratios, margin-call prices and the drift of a daily reset come out the same for everyone. The arguments are about how markets and people respond, and how far rules should go. {.law}

### Settled {#h.known .sub3}

- <span class="tag h">Arithmetic</span> Given the loan and the rule, the margin-call price is fixed. Given the daily moves, so is the result of a leveraged fund. {#k1}
- <span class="tag h">Evidence</span> Accounts near their limit sell heavily. Account data from China in 2015 show it (chapter 9; abstract only). {#k2}

### Disputed {#h.open .sub3}

- <span class="tag m">Disputed</span> **Do higher margin requirements calm the stock market?** Paul Kupiec, an economist at the Federal Reserve, reviewed the research in 1997 and found no undisputed evidence that Regulation T margins can control volatility. He also describes studies that said they could. This does not contradict chapter 5: a chain of forced sales may be possible without being the main source of everyday swings. {#o1}
- <span class="tag m">Disputed</span> **How much of a crash do forced sales explain?** Borowiecki, Dzieliński and Tepper (2023) argue that tighter margin requirements in the first nine months of 1929, together with falling prices in September and early October, left enough investors constrained to tip the market into instability. They also say that economic historians still debate the causes. For China in 2015 there are account data, and that paper finds that forced sales contributed to the crash; its abstract does not say how much. {#o5}
- <span class="tag m">Disputed</span> **Should the central bank have stepped in in 1998?** All the money for Long-Term Capital came from private firms, but the Federal Reserve Bank of New York brought them together. Testifying to Congress that October, Fed chairman Alan Greenspan accepted that any public involvement that softens losses raises the problem of **moral hazard**: others may take more risk later. He also asked whether stopping a fire sale really creates much of it. {#o6}
- <span class="tag m">Disputed</span> **Do leveraged ETFs make late-day moves worse?** They have to buy after rises and sell after falls. In 2013 Tugkan Tuzun of the Federal Reserve estimated that a 1% rise in broad US stock indexes made them buy about $1.04 billion of stock, and argued that they added to volatility in 2008–09 and late 2011. In 2014 Ivanov and Lenkey replied that such worries are probably exaggerated, because money flowing in and out of the funds offsets much of the adjustment. Both are working papers, read here as abstracts. {#o2}
- <span class="tag m">Disputed</span> **Should leverage for small investors be capped?** In 2010 the US capped it in retail currency trading. Heimer and Simsek (revised 2019; abstract only) found that trading volume fell by 23% and the losses of high-leverage traders by 40%. ESMA said in 2018 that, across EU countries, 74–89% of retail accounts in contracts for difference typically lose money. Supporters of caps point to those losses. Opponents ask how far rules should limit risks that adults choose to take, and data cannot answer that. {#o3}
- <span class="tag m">Disputed</span> **Is the fastest growth a sensible goal?** The hilltop in chapter 7 is the target only for someone who cares about nothing but long-run growth. The economist Paul Samuelson argued against treating it as a general rule as early as 1971. (Only the reference was checked, through the review by MacLean and co-authors.) {#o4}

### Unknown {#h.unk .sub3}

- <span class="tag l">Missing data</span> **How much leverage there is outside the banks.** In July 2025 the Financial Stability Board asked countries to build a framework for spotting and tracking it, and noted that family offices such as Archegos largely fall outside regulation. On 14 December 2026 it opened a consultation on common measures for leveraged strategies in government bond markets: exposures, leverage, borrowing, rollover risk, liquidity and potential losses. As of this writing, then, countries do not yet measure it with one ruler. {#n1}

Most of the research here is American and spans several decades, so it does not carry over directly to other countries or to today’s markets. {.take}

## What Should You Ask When You Read “Ten Times Leverage”? {#ch11}

::: strings
toc: Questions to ask
:::

A leverage ratio means little alone. It takes the asset, the terms of the loan and the rules to say what it amounts to. {.law}

Next time you meet “ten times leverage” in the news, a product sheet or a friend’s story, these questions help you read it.

{.qs}
- **How was the ratio worked out?** Balance-sheet assets over own money, or contract exposure over own money? The two can be far apart. (Chapters 1, 8 and 9) {#q1}
- **How far must the asset fall before the money is gone, and how often has it fallen that far?** The first half is 1 ÷ leverage. The second has no exact answer. (Chapters 1 and 4) {#q2}
- **Where is the margin-call price, and who may move it?** The line comes before zero does. (Chapter 3) {#q3}
- **When is the loan due, and can the lender ask for it back at any time?** An overnight loan and a 30-year mortgage can have the same ratio and nothing else in common. (Chapters 2 and 9) {#q4}
- **Who else holds the same thing?** When many lines sit close together, a sale fetches less than expected. (Chapter 5) {#q5}
- **Can the loss exceed the money put in?** It depends on the product, and on the country’s rules. (Chapters 3 and 8) {#q6}
- **Does “2×” mean one day or the whole time it is held?** (Chapter 6) {#q7}

Back to the opening question. One fall in price: one person loses a tenth, another loses everything, a third ends up in debt. The asset was the same. What differed was how thin their own slice was, whether the loan came with a line, and where that line was drawn. Leverage does not make a judgement any better. It magnifies the result and adds a new condition: you have to stay in the game the whole way. {#sum .sum}

::: footer
**Rules and official documents (consulted 23–24 December 2026).** SEC, Margin: Borrowing Money to Pay for Stocks; FINRA Rule 4210, its pages on margin accounts and margin calls (the latter dated June 2026) and Regulatory Notice 09-31 (2009); SEC and FINRA investor alert on leveraged and inverse ETFs (2009); Shanghai Stock Exchange notice No. 108 of 2026 (the Beijing and Shenzhen notices of the same day follow Beijing Daily and Yicai) and its margin-trading rules (revised 2023); ESMA announcements of March 2018 and February 2026; CFTC release 8432-21 (2021); Financial Stability Board, Leverage in Nonbank Financial Intermediation, final report (July 2025), and its press release of 14 December 2026.

**History chapter.** Federal Reserve History, Stock Market Crash of 1929; President’s Working Group on Financial Markets, Hedge Funds, Leverage, and the Lessons of Long-Term Capital Management (1999); Financial Crisis Inquiry Commission report (2011); People’s Bank of China, China Financial Stability Report 2016 (in Chinese); report of the Special Committee of the Credit Suisse board on Archegos (2021); SEC press release 2022-70; Alan Greenspan’s testimony to Congress, 1 October 1998. The outcome of the Archegos trial follows a footnote in the Financial Stability Board’s 2025 report and news coverage of November 2024. The pages of the SEC and of Federal Reserve History, and the Credit Suisse report, were read as extracts through a page-reading tool.

**Papers.** Relevant parts read: Kelly 1956; Avellaneda and Zhang 2009; MacLean, Thorp and Ziemba 2010; Borowiecki, Dzieliński and Tepper 2023 (in its working-paper version). Read as abstracts: Kupiec 1997 (with a look through the text); Tuzun 2013; Ivanov and Lenkey 2014; Bian, He, Shue and Zhou 2018; Heimer and Simsek 2019. Reference checked only: Samuelson 1971. Web addresses are listed one by one in BRIEF.md in this page’s directory.

**Models.** First-passage probabilities, the option price and the Kelly growth rate are standard formulas. The market in chapter 5, the crashes in chapter 7 and all default settings are this page’s own. The code is in models.js, and tests/models.cjs checks it by separate methods and against the worked examples in the official documents above. This essay was written by an AI (Claude). It explains a mechanism and is not investment advice.
:::
