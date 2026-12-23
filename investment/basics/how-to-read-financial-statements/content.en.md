---
lang: en
title: "How to Read Financial Statements: How the Three Statements Connect"
desc: How to read an income statement, balance sheet and cash flow statement, how the three connect, and why a profitable company can run out of cash.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.yr: year {v}
u.yrs: {v} yr
u.days: {v} days
u.pts: {v} pts
u.check: Check: assets {a} = liabilities {l} + equity {e}; opening cash {c0} + operating {o} + investing {i} + financing {f} = closing cash {c1}
u.broken: Check failed: these figures do not reconcile, which is a fault in this page
st.cash: Cash
st.ar: Receivables
st.inv: Inventory
st.ppe: Equipment, net
st.assets: Total assets
st.ap: Payables
st.debt: Bank loan
st.cap: Paid-in capital
st.reEnd: Retained earnings
st.claims: Liabilities + equity
st.rev: Revenue
st.cogs: Cost of goods sold
st.opex: Wages and rent
st.dep: Depreciation
st.int: Interest
st.tax: Income tax
st.ni: Net income
st.cfo: Operating
st.cfi: Investing
st.cff: Financing
st.dcash: Change in cash
:::

# How to Read Financial Statements {#hero}

::: strings
kicker: Investing · Basics · An interactive essay
:::

How can a company report a healthy profit<br>and have no money in the bank? {.sub}

Because profit and cash answer different questions. The income statement asks whether the business done this year was worth what it cost. The cash flow statement asks how much money came in and went out. Ship goods to a customer who has not paid yet, and the profit is booked while the cash is still missing. Fill a warehouse or buy a machine, and the cash is gone while profit has hardly moved. **The balance sheet stores the difference, line by line: bills not yet collected, stock not yet sold, equipment not yet written off.** So the three financial statements are not three reports. They are three views of the same transactions, and once you can walk from one to another you can see where a company's profit got stuck. Chapters 1 to 4 build all three statements from ten transactions at one small shop. Chapters 5 and 6 explain why profit and cash drift apart. Chapters 7 and 8 use the statements to measure returns and to read per-share numbers. Chapter 9 is about the quality of earnings, Chapter 10 about what is changing, and Chapter 11 is a ten-minute reading order. {.lead}

This essay was written by an AI. Harbour Lane Roasters and every other company used in the models are invented, with numbers chosen to be easy to follow; amounts are in thousands of dollars unless stated. Every model here produces its three statements from one double-entry ledger and checks, in every state, that they reconcile. The essay explains how to read statements. It does not recommend buying or selling any security, and it is no substitute for an accountant. If the difference between a shareholder and a lender is still hazy, start with [[stocks-bonds#step5|the last step of Stocks & Bonds]]. {.note}

## How are the three financial statements linked? {#ch1}

::: strings
toc: Ten transactions, three statements
:::

Every transaction changes at least two numbers, and the two sides are still equal afterwards. The three statements are three summaries of one ledger, so they have to agree with one another. {.law}

You lend a friend $500. Your wallet is $500 lighter, but you are no poorer: you now hold an IOU for $500. When the friend pays you back, your wallet is fuller and you are no richer, because the IOU is gone. Accounting is that thought carried out with discipline. Each time, ask what went up and what went down. Writing every event in two places is called **double-entry bookkeeping**. Italian merchants were using it more than five hundred years ago, and in 1494 Luca Pacioli described it in a printed book of mathematics.

Now open an invented coffee roaster, Harbour Lane Roasters. Its first year has just ten transactions: the owners put in money, the bank lends some, the shop buys a roasting machine, buys beans, sells roasted coffee to restaurants, moves the cost of the beans it sold into expenses, pays wages and rent, collects part of what it is owed, records depreciation on the machine, and finally pays interest and tax.

At the end of the year the shop reports net income of {=ch1.ni}, which looks like a decent start. Yet its day-to-day operations drained {=ch1.cfoOut} of cash. The {=ch1.cash} left in the bank is there only because of what the owners and the lender put in at the beginning.

::: diagram dg-links keys=dg.links
cap: Figure 1. How the three statements join (schematic; the figures are the default state of the model below). The cash flow statement explains how cash got from its opening to its closing balance; the income statement does the same for retained earnings. The cash flow statement can also be rebuilt starting from net income, which is the arrow in the middle.
aria: Diagram. At the top, the opening balance sheet with cash and retained earnings. In the middle, the cash flow statement on the left and the income statement on the right. At the bottom, the closing balance sheet. Arrows run from opening cash through the change in cash to closing cash, and from opening retained earnings through net income to closing retained earnings, with one arrow from net income to the cash flow statement.
open: Opening balance sheet
cash0: Cash 0
re0: Retained 0
cf: Cash flows
dcash: change in cash
is: Income statement
ni: net income
cash1: Closing cash
re1: Closing retained
close: Closing balance sheet
:::

A few words first, because the tables use them. **Net income** is what remains of revenue after every cost. **Receivables** are what customers owe you, **payables** are what you owe suppliers, and **inventory** is goods bought but not yet sold. **Retained earnings** are the profits made since opening that have not been paid out to the owners. **Depreciation** spreads the price of a machine over the years it will be used; Chapter 5 returns to it.

Below you can walk through the transactions one at a time; the lines that change light up. Watch number 5 first. Revenue goes up by the full 300, but more than half of it lands in receivables, not in cash. Then watch numbers 6 and 9: cash does not move at all, and profit falls.

::: lab ch1-model
model.title: Ten transactions, posted to all three statements
model.how: Step through with the buttons or the slider and see which lines light up. On the chart, compare gold with dashed green: cyan stays above zero only because of the owners' and the bank's money. Then return to transaction 10 and raise the share of sales made on credit. Net income stays put while cash sinks.
btn.prev: Previous
btn.next: Next
ctl.step: Transactions so far
ctl.credit: Sales on credit
ctl.supplier: Beans bought on credit
stm.bs: Balance sheet (now)
stm.is: Income statement (so far)
stm.cf: Cash flow statement (so far)
tx.t0: Not open yet. All three statements are zero.
tx.t1: 1. The owners pay in 110.0 of cash. Cash rises and paid-in capital rises. This is not revenue.
tx.t2: 2. The bank lends 100.0. Cash rises and debt rises. This is not revenue either.
tx.t3: 3. The shop buys a roasting machine for 120.0. Cash has turned into equipment; profit is unchanged.
tx.t4: 4. It buys 150.0 of beans, {pay} in cash and {owe} on credit. Beans go into inventory first; they are not yet a cost.
tx.t5: 5. It sells 300.0 of coffee, {now} for cash and {later} on credit. All of the revenue is booked at once.
tx.t6: 6. The 110.0 of beans that were sold move from inventory to cost of goods sold. No cash moves.
tx.t7: 7. It pays 100.0 in wages and rent. Cash and profit fall together.
tx.t8: 8. Customers pay {got} of what they owe. Receivables turn into cash. Profit does not change, because the sale was counted in number 5.
tx.t9: 9. The machine is a year older: depreciation of 24.0 (120.0 spread over 5 years). No cash moves.
tx.t10: 10. It pays 6.0 of interest and {tax} of income tax.
cv.aria: Line chart. The horizontal axis is the transaction number, the cyan line is cash in the bank, the gold line is profit so far and the dashed green line is operating cash flow so far. At year end the gold line is above zero and the green line below it.
cv.x: Transaction
cv.y: Thousands
cv.cash: Cash in the bank
cv.ni: Profit so far
cv.cfo: Operating cash
say.mid: At this point profit so far is <em>{ni}</em> and cash is <em>{cash}</em>. The two go their own ways, yet the statements agree at every step.
say.gap: Net income for the year is <em>{ni}</em>, while operating cash flow is <em>{cfo}</em>. Cash at year end: {cash}.
say.fine: Net income for the year is <em>{ni}</em> and operating cash flow is {cfo}: this time the day-to-day business brought in cash of its own. The gap between the two is still sitting on the balance sheet. Cash at year end: {cash}.
say.broke: After transaction {n} cash goes below zero, and the low point is <em>{low}</em>. Without a new loan the shop cannot pay its bills that day, even though the profit on the books is now {ni}.
:::

Raise credit sales from 60% to 80% and net income does not lose a cent; it is still {=ch1.ni}. But after transaction {=ch1.n80}, wages and rent, cash is {=ch1.low80} below zero. Had every customer paid on the spot, the shop would have ended the year with {=ch1.cash0}. The business is the same and the profit is the same, but the shop's position is completely different. On the day a company fails, what it has run out of is usually cash, not profit.

The model lets cash go negative so that you can see the hole. A real bank would not, and the money would have to be found that same day. This shop has ten transactions a year and a large company has millions, but every one of them obeys the same rule. {.take}

## How do you read a balance sheet? {#ch2}

::: strings
toc: The balance sheet: one day's snapshot
:::

The left side of a balance sheet says what a company has. The right side says whose money paid for it. The two are always equal, because the shareholders' part is defined as whatever is left once everyone else has been paid. {.law}

Suppose you own a $300,000 house and still owe the bank $200,000. Your share is $100,000. If the price falls to $280,000, the bank is still owed its $200,000, and your share drops to $80,000. A company works the same way:

**Assets = liabilities + shareholders' equity**

Real reports often stack the two sides, with assets on top and liabilities and equity below; the meaning is the same. A balance sheet is a snapshot. Its heading names a day, such as 31 December, not a year. At year end Harbour Lane has assets of {=ch2.assets}, set against liabilities of {=ch2.liabs} and equity of {=ch2.equity}.

::: diagram dg-bs keys=dg.bs
cap: Figure 2. Harbour Lane's balance sheet at year end (to scale, in thousands). The left column is what the money turned into; the right column is where it came from. Cyan is cash, green is other assets, red is owed to others, gold belongs to the owners.
aria: Two stacked columns of equal height. On the left, assets: cash, receivables, inventory and equipment. On the right, liabilities and equity: payables, bank loan, paid-in capital and retained earnings. The totals are equal.
left: What it has
right: Whose money
cash: Cash
ar: Receivables
inv: Inventory
ppe: Equipment
ap: Payables
debt: Bank loan
paid: Paid-in capital
re: Retained
:::

Assets are usually listed by how quickly they can become cash, so read down the list and ask of each one: will it really turn into this much money? Cash needs no argument. Receivables of {=ch2.ar}, which are {=ch2.arPct}% of everything the shop owns, depend on customers paying. Inventory depends on somebody wanting it. The equipment figure is only the purchase price minus the depreciation booked so far; it is not what the machine would fetch today.

On the right, ask who gets paid first, and when. Suppliers may want their money within a month. The bank loan has a due date. The owners' money has none, but it comes last in line. Dividing what should become cash within a year by what must be paid within a year gives the **current ratio**. If the bank loan is not due for more than a year, the shop's current ratio is {=ch2.cur}, which looks comfortable. Count cash alone and it is {=ch2.quick}. Everything between those two numbers rests on restaurants paying their bills.

Thin equity under heavy debt is leverage: when the left side shrinks a little, the owners' layer is the first to go. [[why-banks-run#ch2|Chapter 2 of Why Banks Run]] works through that cushion in detail for a bank, so I will not repeat it here.

A balance sheet leaves a lot out. A team the company trained, a brand it built itself and most in-house research usually do not appear on the left. And it shows a single day, so a company can chase its customers and delay its suppliers just before year end to look better on that date. Put several years side by side. {.take}

## How do you read an income statement? {#ch3}

::: strings
toc: The income statement: a stretch of time
:::

An income statement starts with revenue and takes costs away in layers. Each place it stops answers a different question: does the product make money, does the business make money, and do the shareholders make money? {.law}

A bowl of noodles sells for $15 and the ingredients cost $6, so the bowl earned $9. Then come rent, wages, wear on the stove, interest and tax, and at the end of the month the owner may really be keeping $2. Both the 9 and the 2 get called profit, and they do not mean the same thing.

::: diagram dg-income keys=dg.income
cap: Figure 3. Harbour Lane's income statement (to scale, in thousands). Gold bars are totals; red bars are the costs removed layer by layer.
aria: Waterfall chart. Revenue 300, minus cost of goods sold 110, gives gross profit 190; minus wages and rent 100, depreciation 24, interest 6 and income tax 15, leaves net income of 45.
rev: Revenue
cogs: Cost of goods sold
gross: Gross profit
opex: Wages and rent
dep: Depreciation
int: Interest
tax: Income tax
ni: Net income
:::

- **Gross margin** is {=ch3.gm}%: what remains of each $100 of sales after the cost of the coffee itself. It describes the product and its price. {#m1}
- **Operating margin** is {=ch3.om}%: wages, rent and depreciation are now out as well. It describes the whole business, before asking how it was financed. {#m2}
- **Net margin** is {=ch3.nm}%: interest and tax are gone too, and what is left belongs to the shareholders. {#m3}

Operating profit is often written as EBIT (earnings before interest and tax), and here it is {=ch3.ebit}. Add depreciation and amortization back and you have the popular **EBITDA**; amortization is the same idea as depreciation, applied to things like patents and software. Here EBITDA is {=ch3.ebitda}. It helps when comparing companies whose equipment is of different ages, but it makes one thing easy to forget. The roasting machine cost real money, and in a few years the shop will need another. Depreciation costs no cash this year only because the cash was spent earlier.

Where does net income go? It does not become a pile of money. It is added to retained earnings, on the right side of the balance sheet. That is the joint between these two statements: **closing retained earnings = opening retained earnings + net income − dividends**.

An income statement mixes two kinds of number. Some are facts, such as rent that has been paid. Others are estimates, such as how long a machine will last or how many customers will never pay. The more a profit depends on estimates, the more it is an informed opinion. "Adjusted" profit, meanwhile, is defined by the company itself, so check the notes for what was left out. {.take}

## How do you read a cash flow statement? {#ch4}

::: strings
toc: The cash flow statement: profit back into cash
:::

Start with net income. Add back the costs that used no cash, subtract the revenue nobody has paid yet and the money sitting in the warehouse, and you have the cash the business really produced. Every adjustment can be found as a change on the balance sheet. {.law}

A freelancer says she made $5,000 last month, but her bank balance rose by only $800. She may not be exaggerating. She finished $3,700 of work for a client who pays next month, and spent $500 on materials she has not used yet. Writing out the items between those two numbers is exactly what the most useful part of a cash flow statement does.

::: diagram dg-bridge keys=dg.bridge
cap: Figure 4. From net income to operating cash flow (to scale, in thousands). Green is added back and red is taken away. The bars for receivables, inventory and payables equal the change in the matching line of the balance sheet; depreciation is the part of the equipment figure that was used up.
aria: Waterfall chart. Net income 45, plus depreciation 24, minus the rise in receivables 140, minus the rise in inventory 40, plus the rise in payables 60, gives operating cash flow of −51.
ni: Net income
dep: + Depreciation
ar: Receivables up
inv: Inventory up
ap: Payables up
cfo: Operating cash
:::

Take Harbour Lane line by line. Depreciation of {=ch4.dep} used no cash, so it goes back in. Receivables rose by {=ch4.dar}: revenue that was booked but not collected, so it comes out. Inventory rose by {=ch4.dinv}: beans that were bought but have not yet become a cost, so that comes out too. Payables rose by {=ch4.dap}: goods received and not yet paid for, so that goes back in. Check it against the model in Chapter 1, which simply adds up every cash payment and receipt, and the answer is identical.

A cash flow statement has three sections, which ask three questions:

- **Operating activities**: does the everyday business bring in cash on its own? {#a1}
- **Investing activities**: how much was spent on the future, such as equipment or acquisitions? {#a2}
- **Financing activities**: how much came in from shareholders and lenders, net of what went back to them? {#a3}

Operating cash flow minus spending on equipment is usually called **free cash flow**. In its first year Harbour Lane's is {=ch4.fcf}, and the {=ch4.cff} from financing covers all of it. For a shop in its first year that is normal. If it still looked like this in year eight, you would want to know why. Valuation discounts the cash that can be paid out to owners, not the profit; [[what-a-stock-is-worth#ch3|Chapter 3 of What a Stock Is Worth]] explains the reason.

The borders between the sections are partly convention. Interest paid, for example, is an operating item under US rules, while international rules have let companies choose, so find that line before comparing across countries. Free cash flow has no official definition either, and companies subtract different things. And if a real company has bought another business or operates abroad, these adjustments will not exactly match the changes on its balance sheet; acquisitions and exchange rates account for the rest. {.take}

## What is accrual accounting, and why is revenue not cash? {#ch5}

::: strings
toc: Accruals: revenue is not a receipt
:::

Accrual accounting records an event when the work is done, not when the money arrives. It can change the year in which profit appears. It cannot change how much a company earns over its whole life, or in which year the cash comes in. {.law}

In January a gym takes $1,200 from you for a year's membership. Is that January's revenue? It still owes you more than eleven months of service. The sensible treatment is to book $100 a month and keep the rest among the liabilities, meaning "paid for, not yet delivered". This is called a **contract liability**, or more traditionally deferred revenue.

::: diagram dg-timing keys=dg.timing
cap: Figure 5. Cash and work in different orders (schematic, not to scale). If cash comes first, the gap is a liability. If work comes first, the gap is an asset.
aria: Three timelines. In the first, cash comes before the work and the gap is a contract liability. In the second they happen together and there is no gap. In the third the work comes before the cash and the gap is a receivable.
cash: Cash received
work: Work done
a1: Annual gym membership
a2: The gap: a contract liability
b1: Noodle stall
b2: No gap
c1: Supplying a restaurant
c2: The gap: a receivable
:::

Costs work the same way. A machine serves for many years, and charging its whole price to the first would make that year look terrible and the later ones look wonderful. So the price is spread over the machine's expected life, which is **depreciation**. And who decides the expected life? The company estimates it, and the auditor reviews the estimate.

Here is another invented company, one that lives for only ten years. Every year through year 8 it signs one three-year maintenance contract and collects 90 in cash up front. Each contract costs 20 a year to serve. In year 1 it buys a machine for 120. Change how revenue is recognised and how long the machine is said to last, and see what moves and what does not.

::: lab ch5-model
model.title: Change only the accounting choices
model.how: Switch the revenue method and drag the machine's life. Gold bars are profit each year; the cyan line is the change in cash. Watch the cyan line, then the last two readings.
ctl.rec: How revenue is recognised
ctl.spread: Evenly over 3 years
ctl.up: All at signing
ctl.end: All at completion
ctl.life: Depreciate the machine over
ctl.year: Look at
cv.aria: Bar and line chart of ten years, with profit as gold bars and the change in cash as a cyan line. Changing the accounting choices moves the bars and leaves the line where it is.
cv.x: Year
cv.y: Thousands
cv.ni: Profit in the year
cv.cash: Change in cash
read.ni: Profit this year
read.cash: Change in cash this year
read.cl: Contract liability, year end
read.ppe: Equipment, year end
read.total: Profit over ten years
read.totalCash: Cash over ten years
say.same: In year {y}, profit and the change in cash both happen to be <em>{ni}</em>. The ten-year total is still {total}.
say.above: In year {y}, profit of <em>{ni}</em> is {gap} above the change in cash of {cash}. Other years cancel out the gap. The ten-year total is still {total}.
say.below: In year {y}, profit of <em>{ni}</em> is {gap} below the change in cash of {cash}. Other years make up the difference. The ten-year total is still {total}.
:::

Look at year 1 alone. The change in cash is always {=ch5.cash}. Recognise everything at signing and depreciate over 10 years, and profit is {=ch5.hi}. Recognise only at completion and depreciate over 3 years, and it is {=ch5.lo}. Spread the revenue evenly with 3-year depreciation, and it is {=ch5.mid}. It is one company in one year, with one bank account.

Yet add up all ten years and every choice gives {=ch5.total}, exactly the cash the company made over its life. **Accruals only move profit between years, and whatever is booked early has to be given back.** That is why, when profit runs ahead of cash year after year, it is fair to ask when the giving back starts.

Why not look at cash alone, then? Because cash misleads too. This company's cash looks bad in year 1 because it bought a machine, not because business was poor. It looks bad again in the last two years, when it serves old contracts and signs no new ones. Accrual accounting exists to put the revenue from a piece of work and the cost of doing it into the same year, so that one year can be compared with another. It depends on judgement, which is what makes it useful and also what makes it open to abuse.

The model leaves out income tax. Otherwise the tax bill would follow profit and cash would no longer be identical. In practice many countries' tax rules have their own depreciation and revenue schedules, separate from the choices in the accounts, and the difference is recorded as deferred tax. Nor would real standards allow a maintenance contract like this to be booked entirely at signing or entirely at completion; revenue has to follow the service. Those options are here to show the two extremes. {.take}

## Why do profitable, growing companies run out of cash? {#ch6}

::: strings
toc: Inventory and working capital
:::

Each extra dollar of sales has to be funded first, in receivables, inventory and equipment. Your margin decides how much you save each year, and that funding need decides how much you must put in. Grow too fast and the savings cannot keep up. {.law}

A wholesaler lands a big order, celebrates for an evening and starts worrying in the morning. The goods must be bought and the workers paid now, and the customer will pay in ninety days. The bigger the order, the deeper the hole. Then a still bigger order arrives before the first hole has been filled.

Count it in days and it becomes clear. Goods sit in the warehouse for 75 days, customers take another 90 to pay, and suppliers wait only 30. Each dollar is therefore tied up for 75 + 90 − 30 = {=ch6.ccc} days. This is the **cash conversion cycle**.

::: diagram dg-cycle keys=dg.cycle
cap: Figure 6. How long one batch of goods ties up money (horizontal axis to scale; the days are the defaults of the model below). The red stretch has to be funded by the company or its bank.
aria: A time axis from day 0 to day 165. Inventory runs from day 0 to 75, receivables from 75 to 165, payables from 0 to 30, and the cash gap from 30 to 165.
inv: Goods in stock
ar: Customer owes
ap: Owed to supplier
gap: Cash tied up
days: Days since the goods arrived
:::

::: lab ch6-model
model.title: The wholesaler that grew too fast
model.how: Start with the default: profit climbs every year while cash falls away. Drag growth to the left until cash stops falling, and compare that point with the fastest self-funded growth. Then press "Supermarket".
btn.whole: Wholesaler
btn.super: Supermarket
ctl.g: Growth per year
ctl.dso: Customers pay after
ctl.dio: Goods in stock for
ctl.dpo: Suppliers paid after
cv.aria: Line chart over six years, with cash in the bank in cyan, net income in gold and operating cash flow as a dashed green line
cv.x: Year
cv.y: Thousands
cv.cash: Cash in the bank
cv.ni: Net income
cv.cfo: Operating cash flow
read.ccc: Cash conversion cycle
read.gstar: Fastest self-funded growth
read.ni: Net income, year 1
read.cfo: Operating cash flow, year 1
read.cfi: Equipment spending, year 1
read.low: Lowest cash in six years
fast: over 100%
say.self: Growth of {g}% is within the limit of {star}, so the business pays for its own growth. After six years it has <em>{cash}</em>.
say.strain: Growth of {g}% is above the limit of {star}. The opening cash has lasted six years so far, with <em>{cash}</em> left at the end.
say.broke: In year {n} net income is <em>{ni}</em>, and year-end cash is <em>{cash}</em>. Without a new loan or new money from shareholders, this profitable company does not get through the year.
:::

In the default state the company earns {=ch6.ni1} in year 1, but operating cash flow is just {=ch6.cfo1} and equipment takes another {=ch6.capex1}, so cash drops from 200 to {=ch6.cash1}. In year 2 it earns even more, {=ch6.ni2}, and finishes {=ch6.hole2} below zero. No customer defaulted and no stock went unsold. The company simply grew too fast.

The tipping point can be worked out directly. Every $100 of sales yields ${=ch6.m} of net income. Every extra $100 of sales needs ${=ch6.n} of additional receivables, inventory and equipment, after deducting what suppliers fund. Setting the two equal gives

**Fastest self-funded growth = net margin ÷ (funding need − net margin) = {=ch6.star}%**

With no growth at all, cash rises by exactly the net income ({=ch6.flat} in year 1). So when profit and cash disagree, the reason is very often growth, not fraud.

Now press "Supermarket". Shoppers pay at the till, goods sell in 20 days, and suppliers wait 60, so the cycle is minus {=ch6.cccS} days. The suppliers are funding the stock, and at the same 40% growth its cash rises where the wholesaler's collapsed. That is also its weak spot: if sales ever shrink, the suppliers' money flows back out.

Look back at the roaster in Chapter 1. Its year-end receivables equal {=ch6.dso} days of sales. That number alone cannot tell you whether restaurants were given generous terms or some of them do not intend to pay. The ageing table for receivables, in the notes, can.

The model holds days, margins and growth steady for six years, and gives no tax refund for losses. Real companies chase payments, discount stock and renegotiate terms, and a seasonal business can have a far larger hole in mid-year than any year-end figure shows. Supplier credit is not free either; its cost is often hidden in the price. {.take}

## What is a good ROE, and where does it come from? {#ch7}

::: strings
toc: DuPont: return on equity in three parts
:::

What shareholders earn on each $100 of their money is three numbers multiplied together: profit per dollar of sales, sales per dollar of assets, and assets per dollar of equity. The first two are about running the business. The third is about borrowing. {.law}

Three people each put $100,000 of their own into a business, and each makes $14,000 in a year. One runs a busy stall on thin margins. One makes leather bags by hand, sells few and earns a lot on each. The third borrowed another $300,000 and bought a shop to rent out. Going by "a 14% return", all three are equally good at this. Once you know how each one got there, you worry about different things.

**Return on equity (ROE) = net margin × asset turnover × equity multiplier**

::: diagram dg-dupont keys=dg.dupont
cap: Figure 7. The DuPont breakdown (schematic). Revenue and total assets each appear once on top and once underneath, so they cancel, leaving net income ÷ equity. This is an identity, not a theory.
aria: Four boxes from top to bottom. Net margin times asset turnover times equity multiplier equals return on equity.
m1: Net margin
m2: net income ÷ revenue (income statement)
t1: Asset turnover
t2: revenue ÷ assets (one from each)
l1: Equity multiplier
l2: assets ÷ equity (balance sheet)
r1: Return on equity
r2: net income ÷ equity
:::

The method comes from the DuPont company in the early twentieth century, hence **DuPont analysis**. The three buttons below are three invented companies, all with an ROE of about {=ch7.roe}%.

::: lab ch7-model
model.title: Three routes to the same return
model.how: Press the three buttons in turn. ROE hardly changes while its three parts differ completely. Then set "Bad year" to 5 and press all three again.
btn.shop: Thin-margin supermarket
btn.brand: Debt-free brand
btn.grid: Indebted pipeline
ctl.margin: Operating margin (EBIT)
ctl.turn: Asset turnover
ctl.lev: Equity multiplier
ctl.rate: Interest rate on debt
ctl.hit: Bad year: profit lost, % of assets
cv.aria: Curves of return on equity against the equity multiplier. The green line is a normal year, the red line a bad year, and the dot is the current company.
cv.x: Equity multiplier (assets ÷ equity)
cv.y: Return on equity
cv.good: Normal year
cv.bad: Bad year
read.net: Net margin
read.turn: Asset turnover
read.mult: Equity multiplier
read.roe: Return on equity
read.roa: Return on assets, before interest
read.debt: Debt
say.none: No debt: {net} × {turn} × {mult} = <em>{roe}</em>. All of the return comes from running the business.
say.helps: The assets earn {roa} and the debt costs only {rate}, so shareholders keep the difference. Without debt ROE would be {one}; it is <em>{roe}</em>.
say.flat: The assets earn about {roa} and the debt costs {rate}. However much is borrowed, ROE is <em>{roe}</em>.
say.hurts: The assets earn only {roa} and the debt costs {rate}. Without debt ROE would be {one}; it is down to <em>{roe}</em>.
say.loss: The year ends in a loss. Return on assets {roa}, interest rate {rate}, multiplier {lev}×, ROE <em>{roe}</em>.
:::

The supermarket keeps only {=ch7.shopN}% of its sales, but turns its assets over three times a year. The brand keeps {=ch7.brandN}%, turns them over once and borrows nothing. The pipeline keeps {=ch7.gridN}%, moves slowly, and relies on an equity multiplier of four.

Then comes a bad year, in which each loses operating profit equal to 5% of its assets. The brand's ROE falls to {=ch7.brandB}%, the supermarket's to {=ch7.shopB}%, and the pipeline's to {=ch7.gridB}%. In a normal year the numbers look the same; the risks behind them never were.

The rule is in the slope of the line on the chart. **When assets earn more than the interest rate, debt pushes ROE up. When they earn less, debt pushes it down. When the two are equal, borrowing makes no difference.** Leverage does not create a return. It magnifies the good and the bad, after paying lenders a fixed share first.

So what is a good ROE? No single number works everywhere. Compare it with other companies in the same industry, then with what shareholders could earn elsewhere at similar risk, and then ask how much of it comes from the equity multiplier. A 14% lifted by borrowing is not the same achievement as a 14% earned by running the business well.

The model divides by assets and equity at the start of the year, pays out all profit, and charges the same interest rate at every level of debt; in practice, more debt usually means a higher rate. One common trap: buybacks and years of losses can both shrink equity until ROE looks spectacular, and by then it says little about how good the business is. {.take}

## Do share buybacks really make shareholders richer? {#ch8}

::: strings
toc: Buybacks, new shares and stock pay
:::

Earnings per share is a division. Buybacks shrink the bottom of the fraction; new shares and stock pay enlarge it. A smaller bottom nearly always raises EPS, but whether the remaining shareholders are richer depends only on whether the price paid was above or below what the shares are really worth. {.law}

Four friends own a pizza, a quarter each. One wants out, and the other three pool their money to buy that slice, so each of them now has more pizza. Was it a good deal? That depends on the price. Pay what the slice is worth and nobody has gained or lost. Pay three times as much, and those who stayed have a little more pizza and much less money.

::: diagram dg-moves keys=dg.moves
cap: Figure 8. What each move touches (schematic; arrows show direction; 0 means no direct change on the day). Stock pay is the odd one: it uses no cash, yet it counts as a cost and creates shares.
aria: Table. A buyback lowers cash, leaves profit unchanged and lowers the share count. Issuing shares raises cash, leaves profit unchanged and raises the share count. Paying staff in shares leaves cash unchanged, lowers profit and raises the share count.
cash: Cash
profit: Profit
shares: Shares
buy: Buy back shares
issue: Issue shares
pay: Pay staff in stock
:::

The invented company below has 100,000 shares. Its business and cash together are worth $2.5 million, or ${=ch8.fair} a share, and it earns ${=ch8.eps0} a share. We are pretending to know what it is "really worth". In real life nobody does.

::: lab ch8-model
model.title: One buyback, measured two ways
model.how: Drag the share price and compare the gold line (earnings per share) with the green line (value per share). The dashed vertical line marks the true value of $25. Then set both the buyback and the stock pay to 40.
ctl.spend: Spent on buybacks ($ thousand)
ctl.price: Share price ($)
ctl.sbc: Staff paid in stock ($ thousand)
cv.aria: Curves against the share price. The gold line is the change in earnings per share and the green line is the change in value per share. The green line crosses zero at $25.
cv.x: Price paid or received per share ($)
cv.y: Compared with doing nothing
cv.eps: Earnings per share
cv.val: Value per share
read.ni: Net income
read.cfo: Operating cash flow
read.cash: Cash at year end
read.shares: Shares (thousands)
read.eps: Earnings per share ($)
read.value: Value per share ($)
say.none: No buyback and no stock pay: both measures sit at zero.
say.split: Earnings per share <em>{eps}</em>, value per share <em>{val}</em>. The company overpaid, and those who stayed covered the difference for those who left.
say.both: Earnings per share <em>{eps}</em>, value per share <em>{val}</em>. The company bought cheaply, and those who left gave up some value to those who stayed.
say.neutral: Earnings per share <em>{eps}</em>, value per share unchanged. Buying at true value simply hands cash back to the shareholders who leave.
say.down: Earnings per share <em>{eps}</em>, value per share <em>{val}</em>, with {sh} thousand shares after spending {out} on buybacks. Stock pay is a real cost; it just does not come out of cash.
:::

Spend 100 buying shares at ${=ch8.fair}, and EPS rises {=ch8.eps25}% while value per share does not move. Pay $40 instead, and EPS still rises {=ch8.eps40}%, while value per share falls {=ch8.val40}%. Judged by EPS alone, both buybacks are good news.

Why does EPS rise so easily? Because the cash that was spent would have earned only 2% after tax in the bank, while EPS divided by the price paid, the **earnings yield**, is usually higher: {=ch8.yield}% at ${=ch8.fair}. As long as the earnings yield at the price actually paid is above 2%, EPS goes up. In this model the price would have to reach ${=ch8.even}, more than three times true value, before EPS stopped rising. The test compares a yield with an interest rate; it says nothing about whether the shares are expensive. The earnings yield is the P/E ratio upside down, as explained in [[what-a-stock-is-worth#ch4|Chapter 4 of What a Stock Is Worth]].

Now set both the buyback and the stock pay to 40 and leave the price at $40. The share count comes back to exactly {=ch8.shS} thousand, as if nothing had happened. But 40 of cash is gone, value per share is down {=ch8.valS}%, and EPS is down {=ch8.epsS}%. This buyback did not reduce the share count. It only cancelled the shares handed to staff, which amounts to paying wages in cash by a longer route.

So one line of the cash flow statement deserves attention. Stock-based compensation is added back in operating activities, because it used no cash, while the buyback that offsets it sits in financing activities. Read operating cash flow alone and those wages seem not to exist.

The model expenses all stock pay in one year and turns it into shares at once, and the company's true value is simply assumed. In practice staff receive shares over several years, and options matter only if the price rises above the strike; "diluted shares" in the notes is an estimate of that. A buyback may also send a signal, or just mean there was no better investment, and neither shows up in a division. {.take}

## How can you tell if earnings are high quality? {#ch9}

::: strings
toc: Earnings quality and common tricks
:::

Good earnings have two properties: they turn into cash, and they come back next year. Much window dressing does not invent numbers. It moves profit from next year to this one, or moves a cost from one statement to another, and the move leaves marks where the statements join. {.law}

A student finishes next week's homework before the monthly review. This week's record looks brilliant, and next week's will be empty. Managers' bonuses, share prices and loan terms often hang on a single profit figure, so the figure itself becomes the goal. A measure that becomes a target stops being a good measure: that is [[numbers-lie#c9|Goodhart's law]], and in financial statements it takes very concrete forms.

The classic move is to record this year's expense as an asset. Suppose Harbour Lane says that 20 of its 100 in wages and rent was really spent "building a production line", so it belongs under equipment, to be depreciated over 5 years.

::: diagram dg-capex keys=dg.capex
cap: Figure 9. The same payment of 20, recorded in a different box (in thousands; tax is held constant to keep the picture clear). Pre-tax profit and operating cash flow both improve. Year-end cash does not change.
aria: Comparison table. Recorded as an expense, pre-tax profit is 60, operating cash flow −51, investing cash flow −120 and closing cash 39. Recorded as an asset, they are 76, −31, −140 and 39.
exp: Expense
asset: Asset
pre: Pre-tax profit
cfo: Operating cash
cfi: Investing cash
cash: Closing cash
:::

Pre-tax profit goes from {=ch9.pre} to {=ch9.preC}, and operating cash flow from {=ch9.cfo} to {=ch9.cfoC}. Tax is held constant here, as if the tax office still counted the 20 as an expense. If tax followed the reported profit instead, the shop would owe a little more and end the year with less cash. Notice that **even operating cash flow was flattered**, because the payment moved to investing activities. So "cash flow never lies" is wrong. What is hard to fake is the total of all three sections, and then only if the bank account is real. A large part of the WorldCom fraud exposed in 2002 worked this way: according to the US Securities and Exchange Commission's complaint, the company moved line costs that should have been expensed into asset accounts.

Some common marks, each with an innocent explanation as well:

- **Receivables growing faster than revenue.** The company may be pushing goods onto distributors at year end or offering very loose terms. Or it signed a big order in the last week. {#s1}
- **Inventory growing faster than sales.** The goods may not be selling and will have to be written down. Or stock is being built for a launch. In Chapter 6's model, if the days are constant, both should grow in line with revenue. {#s2}
- **Net income above operating cash flow year after year.** The gap is accruals, and Chapter 5 showed that they have to be given back. Fast-growing companies look like this too, so read it together with the growth rate. {#s3}
- **Longer depreciation lives, or smaller provisions.** Profit rises and cash does not move. The reasons may be sound, but they should be in the notes. {#s4}
- **"One-off" charges every single year.** Then they are not one-off. {#s5}
- **Gains from selling or revaluing assets.** They are real, and they may not come back next year. {#s6}

In 1996 the accounting scholar Richard Sloan published a well-known paper showing that when more of a company's earnings consists of accruals, those earnings tend to last less well. Others later combined similar ratios into scores that flag likely manipulation. Such scores can help you decide whom to check first. They cannot find anyone guilty.

There is also a problem that no reconciliation will catch: the transactions themselves may be false. Luckin Coffee is an example. In 2020 it announced that an internal investigation had found fabricated transactions in 2019, with both revenue and costs inflated. Fake revenue paired with fake costs can balance perfectly. Statements that tie together prove that the books are consistent, not that they are true. For that you depend on auditors who write to the bank and count the warehouse, and on regulators and whistleblowers.

An anomaly is a question, not an answer. Plenty of ordinary companies match one or two of these descriptions. Industries differ as well: a software company has little inventory, and a bank's income and cash flow statements need a different way of reading altogether. {.take}

## What is changing in financial reporting? {#ch10}

::: strings
toc: The frontier (December 2026)
:::

The format of the statements is old, but three questions are still moving: who defines the subtotals of profit, whether invisible assets are recorded, and what gets noticed first now that machines read the filings. {.law}

### Settled {#h.sure .sub3}

- **The income statement is getting a stricter format.** The international standard IFRS 18 applies to annual periods beginning on or after 1 January 2027. It requires an operating profit subtotal with a common definition, and makes companies explain in the notes the performance measures they define for themselves. Interest paid will also go under financing activities, except at companies such as banks whose main business is lending or investing, which removes part of the comparison problem from Chapter 4. {#f1}
- **Most leases are already on the balance sheet.** Around 2019, international and US standards began to require most long leases to be recorded as an asset and a liability. Companies with many shops "suddenly" had much more debt. The business had not changed; what you could see had. {#f2}

### Still argued over {#h.open .sub3}

- **Invisible assets.** US rules expense most in-house research and development at once, while international rules require development spending that meets certain tests to be recorded as an asset, and applying those tests takes judgement. This is one reason the book value of software and drug companies is often far below their market value. Those who want more of it recorded say that would better reflect what was really invested; opponents fear it would open the door wider to the trick in Chapter 9. Some researchers think the statements are becoming less useful to investors; others think they only need to be read differently. {#o1}
- **How long does a server last?** Several large cloud companies lengthened the depreciation lives of their servers in recent years, which raised profit: Alphabet went from four years to six in 2023, and Amazon from five to six in 2024. With AI chips improving so fast, critics have asked whether those lives are too long. From 2025 Amazon moved some of its servers back to five years, citing the faster pace of technology. This is the slider from Chapter 5 with far more money on it. The answer will be known when the equipment is actually retired. {#o2}
- **Should stock pay be left out of "adjusted" profit?** It uses no cash, but Chapter 8 showed that it costs something. The standards count it as an expense, companies like to add it back, and readers have to choose. {#o3}

### A guess {#h.guess .sub3}

- **Machines reading reports will change how reports are written.** Filings have had machine-readable versions for years, and a language model can now compare ten years of notes in seconds. My guess is that small changes in the notes will be harder to hide, and that companies will learn to write for the machine. I am fairly confident of the first half; the second is only a guess. Models also misread numbers, so check any line that matters against the original. {#g1}

Standards are revised, effective dates can slip, and countries adopt them differently. This chapter was written in December 2026. If you need the exact rule, read the standard-setter's own text. {.take}

## How do you read an annual report in ten minutes? {#ch11}

::: strings
toc: An annual report in ten minutes
:::

Look at cash first, then profit, then find where the difference between them is parked. Three years side by side tell you more than one year studied closely. {.law}

Annual reports are long because they are written for regulators, lawyers and investors all at once. A first pass does not need every page. The order below is built around the question this essay opened with: did this company's profit turn into money? Take a sheet of paper and write down three years of figures.

{.qs}
- **Minute 1: the audit opinion.** Is it unqualified? Does it mention doubt about the company continuing as a going concern? Has the auditor changed recently? A clean opinion does not rule out trouble, but this is the cheapest place to find some. {#q1}
- **Minutes 2 and 3: the cash flow statement.** Copy the operating, investing and financing totals for three years. Does the business bring in cash itself, or is financing filling the gap? See Chapter 4. {#q2}
- **Minutes 4 and 5: the income statement.** Copy revenue, gross profit, operating profit and net income. At which layer did the margin change: the product, or the overheads? See Chapter 3. {#q3}
- **Minute 6: net income next to operating cash flow.** Is the gap large, and does it point the same way every year? If the company is growing fast, use Chapter 6 to ask whether growth alone would explain it. {#q4}
- **Minutes 7 and 8: the balance sheet.** The gap should be sitting here. Which line is outrunning revenue: receivables, inventory, equipment or contract liabilities? Then compare cash with the debt due within a year. {#q5}
- **Minute 9: shares and debt.** Has the diluted share count risen or fallen over three years? Which of Chapter 7's three parts does ROE come from? Did the money spent on buybacks actually reduce the number of shares? {#q6}
- **Minute 10: search the notes for three phrases.** "Change in accounting estimate", "related party" and "restricted cash". Then write down one question you still cannot answer, and start your second reading there. {#q7}

This order can tell you what a company's accounts are saying. It cannot tell you whether the shares are cheap or expensive, still less whether to buy them. Valuation is a separate job that needs a view of the future, and the statements stop at yesterday. {#p.limit}

If you remember one thing, make it the joint. Profit flows into retained earnings, the change in cash flows into cash, and the difference between the two is always sitting on some line of the balance sheet. Find that line, and ask whether it will turn into cash or into a loss. {#sum .sum}

::: footer
**Sources.** Standards: IFRS 18 (presentation and disclosure) and its amendments to IAS 7 (cash flow statements), IFRS 16 and ASC 842 (leases), IAS 38 and ASC 730 (research and development), IFRS 15 and ASC 606 (revenue). Companies: the US Securities and Exchange Commission's complaint against WorldCom, November 2002; Luckin Coffee's annual report on Form 20-F for 2019, and SEC Litigation Release 24987, December 2020 (Luckin settled without admitting or denying the allegations); annual reports on Form 10-K from Alphabet for 2023 and Amazon for 2024. Research: R. G. Sloan, "Do Stock Prices Fully Reflect Information in Accruals and Cash Flows about Future Earnings?", *The Accounting Review* 71(3), 1996. History: Luca Pacioli, *Summa de arithmetica* (1494). The standards were checked against summaries by the standard-setters and accounting firms, not clause by clause; web addresses are in BRIEF.md in this page's folder. DuPont analysis, the cash conversion cycle and self-funded growth are standard corporate finance textbook material.

**Models.** The five models share one double-entry ledger whose smallest unit is 0.1 thousand. Every posting is a whole number, and the three statements are added up from the postings with no balancing figures. The tests run through every combination of every model's sliders and confirm that assets equal liabilities plus equity, that the change in cash equals the sum of the three cash flow sections, that operating cash flow is the same by the direct and indirect methods, and that the change in retained earnings equals net income minus dividends. All companies and parameters are invented.

Written by Claude Code (Claude Opus 5.6) from model knowledge. On 23 December 2026 a separate Claude Code (Claude Opus 5.6) session independently reviewed the model numbers, the facts and sources, and both language versions. The essay explains how to read statements and is not investment, accounting or tax advice.
:::
