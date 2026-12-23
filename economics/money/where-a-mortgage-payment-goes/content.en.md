---
lang: en
---

::: strings
doc.title: Where Does Your Mortgage Payment Actually Go? · a long essay you can play with
doc.desc: Each month's mortgage payment splits into interest and principal. Eight models you can push: nominal and effective rates, the payment formula, the amortisation schedule, equal-principal versus equal-payment, prepaying, a rate change, the true annual rate of a flat-fee instalment plan, and inflation and opportunity cost.
nav.back: ← Knowledge index
nav.lang: Language
:::

::: prose hero
Economics · money and banking · a long essay you can play with {#hero.kicker .kicker tag=div i18n=text}
:::

# Where the monthly payment goes {#hero.title}

::: prose hero-2
Where does each month's mortgage payment actually go? {#hero.sub .sub}

Borrow ¥1,000,000 at 4% a year, repay over 30 years, and the payment is ¥4,774 a month. Of the first month's ¥4,774, ¥3,333 pays interest, and only ¥1,441 reduces what you owe the bank. Over 30 years you repay about ¥1,719,000 in total. This essay asks one question: **where does each month's money actually go?** One rule answers it: **this month's interest = monthly rate × the money you still owe**. Equal-payment and equal-principal repayment, prepayment, rate changes, and the true rate of instalment fees all follow from this rule. Eight models you can drag are below. {#hero.lead .lead}

This page was written by an AI. It only explains the arithmetic. **It does not advise how you should borrow, how you should repay, or whether you should repay early**, and it does not forecast interest rates or house prices. The loan in the essay is a round-number example chosen to make the sums easy; it is not a quote from any bank. Countries and banks have different rules: how interest is calculated, whether early repayment is allowed, whether a penalty applies, how often the rate resets, and how an 'annual rate' is defined are all set by your contract and local regulations. Wherever the essay describes a real system, its source is given; every other figure is an output of the models on this page. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: The contract rate and the rate used each month
ch2.title: How the monthly payment is set
ch3.title: Why the early years mostly pay interest
ch4.title: Equal-principal and equal-payment repayment: where they differ
ch5.title: Prepaying part of the loan
ch6.title: After the rate changes
ch7.title: The true annual rate
ch8.title: ¥4,774 thirty years from now
ch9.title: What you can work out yourself from a loan contract
:::

::: prose ch1
A bank uses just one number each month: the annual rate divided by 12. The annual rate written in the contract is that number multiplied by 12; compounding it month by month over a full year gives a slightly higher effective rate. {#ch1.law .law}

The mortgage contract states an annual rate of 4%. But interest is not charged once a year; it is charged every month. Each month the amount owed is multiplied by 4% ÷ 12, about 0.333%. This 0.333% is the **monthly rate**, and it is the number that does all the real work in this essay. {#ch1.p1}

If you paid nothing for a whole year, how much would you owe? The first month's interest is added to the debt, and in the second month interest is charged on that too. This is compounding. Compounding is explained in step 1 of <a href="../../../investment/rates/compound-interest/#step1">Compound Interest & Discounting · Time Is the Shape of Money</a>; here we only look at the three names it gives to the same rate. {#ch1.p2}
:::

::: prose ch1-2
### A year without payments: how the debt grows {#ch1.model.title}

Drag the contract annual rate and choose how many times a year interest is charged. The gold steps are the debt; each time interest is charged, the debt steps up one level. The grey dashed line is a straight line for interest charged only once a year, with no compounding. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Step chart of a ¥1,000,000 debt growing month by month when nothing is paid for a year, compared with a straight line that has no compounding
ch1.leg.stairs: Debt compounding
ch1.leg.simple: Interest charged once a year
ch1.ctl.rate: Contract annual rate
ch1.ctl.m: Interest charges per year
ch1.m.1: Once
ch1.m.4: 4 times
ch1.m.12: 12 times (monthly)
ch1.m.365: 365 times (daily)
ch1.read.per: Rate per period
ch1.read.eff: Effective rate after one year
ch1.read.owe: Owed after one year on ¥1,000,000 with no payments
ch1.read.gap: Effective rate is higher by
:::

::: prose ch1-3
At the default 4% with monthly interest, the monthly rate is about 0.333% and the effective rate over a full year is about 4.07%, so ¥1,000,000 left unpaid for a year becomes about ¥1,040,700. The 4% in the contract is called the **nominal annual rate**; the 4.07% is the **effective annual rate**. At 4% the two differ by only about 0.07 percentage points; push the annual rate to 24% and, with monthly interest, the effective rate is 26.82%, nearly 3 percentage points higher. Charging interest daily raises 4% only to 4.08%, not much more than monthly: however often interest is charged, the difference has a ceiling. {#ch1.p3}

Chapter 7 returns to these three names: in different places 'annual rate' may mean the nominal rate or the effective rate. The model assumes every month has the same length; some banks charge interest on actual days, so the monthly interest varies slightly. {#ch1.limit .take}
:::

::: strings
ch1.ax.x: Month →
ch1.ax.y: ↑ Debt (¥ thousands)
ch1.say.once: Interest is charged only once a year, with no compounding, so the effective rate equals the contract rate, <em>{r}%</em>.
ch1.say.multi: Interest is charged {m} times a year, at {p}% each time. Over a full year the effective rate is <em>{e}%</em>, which is {d} percentage points higher than the {r}% in the contract. The higher the rate, the bigger this gap.
:::

::: prose ch2
The monthly payment is the one number that clears the debt exactly in the last month: a little less and the debt is not cleared by the end; a little more and it is cleared early. {#ch2.law .law}

A bank does not work out the payment by adding up principal and interest and dividing by 360. It finds one fixed amount each month: first pay that month's interest, then use the rest to reduce principal. After 360 such payments, the balance is exactly zero. {#ch2.p1}

You can search for this number yourself. Below is the same loan: ¥1,000,000 at 4% a year over 30 years, so the monthly rate is the 0.333% from Chapter 1. {#ch2.p2}
:::

::: prose ch2-2
### Guess a payment, then pay it month by month {#ch2.model.title}

Drag the slider to guess a monthly payment and watch the gold balance line move forward month by month. Press 'Use the formula' to see the dashed cyan line fall to zero exactly at year 30. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Balance over time when a guessed monthly amount is paid each month, compared with the balance line for the formula payment
ch2.leg.guess: At your guessed payment
ch2.leg.exact: At the formula payment
ch2.ctl.guess: Guessed payment
ch2.btn.exact: Use the formula
ch2.read.pay: Paid each month
ch2.read.int: First month's interest
ch2.read.left: Still owed after 30 years
ch2.read.end: Time to pay off
:::

::: prose ch2-3
Guess ¥4,000, and after 30 years about ¥537,000 is still owed, taking 44 years 11 months to pay off. Guess anything under ¥3,333 and the balance only grows, because the first month's interest alone is ¥1,000,000 × 0.333%, about ¥3,333. The payment that leaves the balance at exactly zero in month 360 is about ¥4,774. Writing 'each month, pay the interest first and use the rest to reduce principal' as an equation and solving for this number gives the **equal-payment** formula: {#ch2.p3}

Payment M = P × i ÷ (1 − (1 + i)<sup>−n</sup>)    P the amount borrowed, i the monthly rate, n the number of months {#ch2.formula .formula}

This formula can also be read another way: discount each of the 360 payments back to today at the monthly rate i, and their total equals the ¥1,000,000 borrowed. In other words, the payment is the amount that makes what you receive and what you later pay equal once both are converted at the same rate. Chapters 4, 5 and 7 use this reading too. {#ch2.p4}

The formula is not a rule set by anyone; it is the solution to the requirement that the last month clears the balance exactly. Real contracts round the payment to the cent, so the final instalment is often a few cents off; the interest for the first period may also be counted on the actual days between the loan date and the first repayment date. {#ch2.limit .take}
:::

::: strings
ch2.ax.x: Year →
ch2.ax.y: ↑ Still owed (¥ thousands)
ch2.say.below: Paying {g} a month does not cover the first month's interest of {int}. The shortfall is added back to the debt, so the balance keeps growing and is never paid off.
ch2.say.slow: Paying {g} a month is only a little more than the interest, so the balance barely moves: it would take over 100 years to pay off.
ch2.say.low: Paying {g} a month leaves <em>{left}</em> still owed after 30 years, and it takes {end} to pay off. A slightly lower payment stretches the time a great deal: the longer the debt lasts, the more interest is paid and the less is left for principal.
ch2.say.near: Paying {g} a month pays the loan off in month 360, with only part of a payment needed in the last month. It is within a few yuan of the formula payment, {M}.
ch2.say.exact: Paying {g} a month leaves the balance at exactly zero in month 360. This is the figure the payment formula gives.
ch2.say.high: Paying {g} a month pays the loan off in {end}, which is {early} earlier than 30 years.
:::

::: prose ch3
Interest is charged on the money still owed. In the early years the debt is large, so interest is large; the payment is the same, so less is left for principal. {#ch3.law .law}

Many people who have paid their mortgage for a few years look up the outstanding principal and are shocked: it seems the money has barely reached the principal at all. This is not a bank trick of collecting interest first; it is the direct result of the rule in Chapter 2. {#ch3.p1}

In month one you owe ¥1,000,000. The interest is about ¥3,333, so only about ¥1,441 of the ¥4,774 payment reduces principal. In month two the debt is smaller by that ¥1,441, so the interest is about ¥5 less and the principal portion is ¥5 more. Every month it goes this way: the principal portion grows by only 0.333% a month, like compound growth starting from a small sum. {#ch3.p2}
:::

::: prose ch3-2
### Splitting up each payment {#ch3.model.title}

Each vertical bar is one month's payment: red is interest and cyan is principal. Drag the rate and the term, then drag 'Look at month' to read that month's account. The gold dashed line marks the first month in which principal exceeds interest. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Stacked chart of interest and principal in each monthly payment, with the month in which principal first exceeds interest marked
ch3.leg.int: Interest
ch3.leg.prin: Principal
ch3.leg.cross: Principal first exceeds interest
ch3.ctl.rate: Annual rate
ch3.ctl.years: Term
ch3.ctl.month: Look at month
ch3.read.int: Interest this month
ch3.read.prin: Principal repaid this month
ch3.read.bal: Still owed after this month
ch3.read.cross: Month principal first exceeds interest
ch3.read.tot: Total interest over the loan
:::

::: prose ch3-3
At the default 4% over 30 years, principal first exceeds interest in month 153, that is, in year 13. In the first 10 years you pay about ¥573,000 in total, of which only about ¥212,000 reduces principal. Over the full 30 years, the interest comes to about ¥719,000. {#ch3.p3}

Two things bring the turning point forward: a low rate, or a short term. Drop the rate to 3% and the turning point comes forward to month 84; drop it to 2% and principal exceeds interest from the very first month. Shorten the term to 20 years and the payment becomes about ¥6,060, the turning point falls in month 33, and total interest is about ¥454,000. A short term means a higher payment and less total interest, for one reason: the money is owed for less time. {#ch3.p4}

<a href="../where-money-comes-from/#ch7">Where Money Comes From</a>, Chapter 7, used the same loan to show each year's interest and principal; <a href="../../../investment/rates/compound-interest/#step5">Compound Interest & Discounting · Time Is the Shape of Money</a>, step 5, drew the curve of outstanding principal that is flat at first and then steep. This chapter looks more closely at the turning point, and at why it falls where it does. {#ch3.p5}

The rate here is fixed for 30 years; Chapter 6 lets it change. The model does not include any fees or insurance. {#ch3.limit .take}
:::

::: strings
ch3.ax.y: ↑ Monthly payment (¥)
ch3.say.before: In {k}, of the {pay} payment, <em>{int}</em> goes to interest and only {prin} reduces principal. Principal first exceeds interest in {c}.
ch3.say.after: By {k} the turning point ({c}) has passed: {prin} of the payment reduces principal, and interest is down to <em>{int}</em>.
ch3.say.start: With a low rate or a short term, principal is larger than interest from the first month. In {k}, principal is {prin} and interest is <em>{int}</em>.
:::

::: prose ch4
Both methods charge the same interest rate. Equal-principal pays less total interest only because you owe less, and for a shorter time; neither method is taking advantage of the other. {#ch4.law .law}

The other method is called **equal-principal repayment**: each month you repay the same amount of principal (¥1,000,000 ÷ 360, about ¥2,778), plus that month's interest. Because you owe more early on, interest is higher early, so the payment starts high and falls. The method used in the earlier chapters, with the same payment every month, is called **equal-payment repayment**. {#ch4.p1}

Two claims are often heard: 'equal-principal saves money' and 'equal-payment charges extra interest'. Both make a simple matter sound complicated. The two methods are set side by side below. {#ch4.p2}
:::

::: prose ch4-2
### The same loan, two repayment methods {#ch4.model.title}

The upper chart shows how much is paid each month; the lower chart shows how much is still owed. Drag the rate and the term. In the lower chart, the red area between the two lines is the extra debt and extra time under equal-payment repayment; the whole interest difference between the two methods comes from this area. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria1: Monthly payment over time under equal-payment and equal-principal repayment
ch4.model.aria2: Balance still owed over time under equal-payment and equal-principal repayment, with the area between the two lines shaded red
ch4.leg.ann: Equal-payment
ch4.leg.ep: Equal-principal
ch4.leg.gap: Extra owed under equal-payment
ch4.ctl.rate: Annual rate
ch4.ctl.years: Term
ch4.read.a1: Equal-payment: first month paid
ch4.read.e1: Equal-principal: first month paid
ch4.read.ai: Equal-payment: total interest
ch4.read.ei: Equal-principal: total interest
:::

::: prose ch4-3
At the default 4% over 30 years, equal-principal's first payment is about ¥6,111, about ¥1,337 more than equal-payment's ¥4,774. It only falls below equal-payment in month 146, and the last payment is about ¥2,787. Total interest is about ¥602,000, about ¥117,000 less than equal-payment's ¥719,000. But averaged month by month, equal-payment owes about ¥599,000, while equal-principal owes about ¥501,000. {#ch4.p3}

There is a more direct check, using the reading from Chapter 2: discount each payment back to today at the loan rate, and both methods total exactly the ¥1,000,000 borrowed. For the bank, both methods earn the same 4%; the only difference is how long you use the money. Equal-principal pays more early on, which is like returning part of the money to the bank sooner, so that part stops accruing interest. Which method is more suitable depends on how large a payment the early years can bear and whether the cash has other uses; the models do not know these things. Chapter 8 returns to the question of what the money could do otherwise. {#ch4.p4}

'Neither method is taking advantage' holds under only one condition: both methods use the same rate with no other fees. If a plan sets different rates or fees for the two methods, use the method of Chapter 7 to compare them again. {#ch4.limit .take}
:::

::: strings
ch4.read.pv: Each payment discounted to today at {r}% (equal-payment · equal-principal)
ch4.read.pvv: {a} · {b}
ch4.ax.y1: ↑ Paid per month (¥)
ch4.ax.y2: ↑ Balance owed (¥ thousands)
ch4.say: Equal-principal pays <em>{d}</em> less interest. The reason is in the lower chart: averaged month by month over the {y} years, equal-payment owes {aa} and equal-principal owes {ae}. Interest is monthly rate × money owed, so the ratio of total interest, {ri}, matches the ratio of average balances, {rb}, exactly.
:::

::: prose ch5
Money prepaid goes straight against the principal, and no interest is charged on it from then on. How much interest it saves depends on how long that money would otherwise have stayed owed. {#ch5.law .law}

Suppose you have ¥100,000 and want to prepay part of the mortgage. The contract or the bank may offer one of two treatments: **shorten the term** (the payment stays the same and the loan ends a few years earlier), or **lower the payment** (the term stays the same and the monthly payment falls from then on). The two options save very different amounts of interest, so it is often said that 'shortening the term is worth more'. {#ch5.p1}

The model uses the Chapter 3 loan: ¥1,000,000 at 4% over 30 years. {#ch5.p2}
:::

::: prose ch5-2
### The same money: when it is repaid, and how {#ch5.model.title}

Drag the amount and the year-end at which it is repaid, and choose shorten the term or lower the payment. The upper chart shows the balance owed, with the grey dashed line for no prepayment; the lower chart shows, for the same sum repaid at the end of each year, the interest saved under each method, one line per method. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria1: Balance still owed over time, before and after a prepayment
ch5.model.aria2: Interest saved by the same prepayment made in different years, with separate curves for shortening the term and lowering the payment
ch5.leg.base: No prepayment
ch5.leg.term: Shorten the term
ch5.leg.pay: Lower the payment
ch5.ctl.x: Prepay
ch5.ctl.year: at
ch5.ctl.mode: After prepaying
ch5.mode.term: Shorten the term
ch5.mode.payment: Lower the payment
ch5.read.saved: Interest saved
ch5.read.end: Time to pay off
ch5.read.pay: Monthly payment afterwards
ch5.read.pv: Discounted to that date at 4%, later payments are lower by
:::

::: prose ch5-3
Repaying ¥100,000 at the end of year 5: with shorten the term, the loan ends 4 years 4 months earlier and saves about ¥149,000 in interest; with lower the payment, the payment falls from ¥4,774 to about ¥4,246 and saves about ¥58,000 in interest. The same ¥100,000 saves more than twice as much interest under the first option. {#ch5.p3}

This does not show that shortening the term is 'better value'. Using the Chapter 2 reading: discount all later payments back to the end of year 5 at the loan rate, and both methods reduce that discounted value by exactly ¥100,000, not a cent more or less. The interest saved differs because, when the term is shortened, the later monthly payments stay the same and everything extra goes to principal, so the balance falls quickly; when the payment is lowered, the amount no longer paid each month stays in your hands instead of reducing principal, so the balance falls slowly and less interest is saved. This is the area from Chapter 4. 'Exactly the same' holds only when the payments are discounted at the loan rate: at a different rate (say, what the money could earn elsewhere) the two treatments no longer remove the same amount, and that is the question of Chapter 8. {#ch5.p4}

The lower chart answers the question of timing: the same ¥100,000 used to shorten the term saves about ¥188,000 of interest if repaid at the end of year 1, but only about ¥42,000 if repaid at the end of year 20. The earlier the money is repaid, the longer it would otherwise have stayed owed, so the more interest it avoids. {#ch5.p5}

Whether prepayment is allowed, whether a penalty applies, how many times a year you may repay, and the minimum amount per repayment all differ between banks and countries; the model does not calculate them. Nor does it answer whether prepaying is a good idea: that depends on what the money could do if it were not used to repay the loan, which is the question in Chapter 8. {#ch5.limit .take}
:::

::: strings
ch5.ax.y1: ↑ Balance owed (¥ thousands)
ch5.ax.y2: ↑ Interest saved (¥ thousands)
ch5.ax.x2: Repaid at end of year →
ch5.say.term: At {k} you prepay {x}. The payment stays the same, and the loan ends <em>{s}</em> sooner, saving {saved} in interest.
ch5.say.payment: At {k} you prepay {x}. The term stays the same, and the payment drops from {m0} to <em>{m1}</em>, saving {saved} in interest.
ch5.say.payoff: At {k} the balance is {bal}. This {x} is enough to clear the loan in one go (only {bal} is needed), so the <em>{saved}</em> of future interest no longer has to be paid.
:::

::: prose ch6
When the rate changes, the interest each month changes with it. How the payment changes depends on what the contract says. {#ch6.law .law}

Some mortgages carry a **floating rate**: at set intervals, the rate is reset against a benchmark. Take China as an example. The People's Bank of China requires that, for commercial personal housing loans whose contract specifies a floating rate, the rate is set by adding a spread to the Loan Prime Rate (LPR) of the most recent month; from 1 November 2024, the repricing cycle is agreed between borrower and lender, and the repricing cycle and adjustment method must be written into the contract (<a href="https://m.thepaper.cn/newsDetail_forward_28901383" target="_blank" rel="noopener">People's Bank of China Announcement [2024] No. 11</a>, issued 29 September 2024). Other countries use different benchmarks, adjustment frequencies and rules. {#ch6.p1}

The model does not predict where rates will go; it only asks what happens if the rate changes in a given year. A contract may adjust in one of two ways: **recalculate the payment** over the remaining term, or **keep the payment unchanged and let the term change**. {#ch6.p2}
:::

::: prose ch6-2
### In which year, and by how much, the rate changes {#ch6.model.title}

Drag the year-end at which the rate changes and by how much, then choose recalculate the payment or keep the payment. The upper chart shows the payment (the red line is that month's interest); the lower chart shows the balance owed; the grey dashed line is the unchanged rate. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria1: Monthly payment and that month's interest over time, before and after a rate change
ch6.model.aria2: Balance still owed over time, before and after a rate change
ch6.leg.base: Rate unchanged
ch6.leg.new: After the rate change
ch6.leg.int: Interest this month
ch6.ctl.year: at
ch6.ctl.delta: Rate changes by
ch6.ctl.mode: After the rate change
ch6.mode.repay: Recalculate the payment
ch6.mode.keep: Keep the payment, term changes
ch6.read.m0: Monthly payment before
ch6.read.m1: Monthly payment after
ch6.read.i1: First month's interest after the change
ch6.read.end: Time to pay off the loan
ch6.read.tot: Total interest compared with an unchanged rate
:::

::: prose ch6-3
A rise of 1 percentage point at the end of year 3, to 5%: the balance is then about ¥945,000, and recalculated over the remaining 27 years, the payment rises from ¥4,774 to about ¥5,321, with about ¥177,000 more total interest. If the contract keeps the payment unchanged, the loan takes 7 years 11 months longer to repay, with about ¥453,000 more total interest. {#ch6.p3}

The keep-the-payment method has a threshold: if the interest for the next month at the new rate exceeds the payment, the balance grows instead of shrinking. This is called **negative amortisation**. On this loan, a new rate set at the end of year 3 that goes above about 6.06%, that is, a rise of about 2.06 percentage points, crosses this line. What happens under a keep-the-payment contract when the payment no longer covers the interest is set by the contract terms, and practice differs between lenders and countries. For how the central bank's rate passes through step by step to mortgage rates, see Chapter 8 of <a href="../where-money-comes-from/#ch8">Where Money Comes From</a>. {#ch6.p4}

In the model the rate changes only once, and takes effect immediately. Real floating rates reset on each repricing date and may change many times, and the spread may also be renegotiated. The model makes no judgment about future rates. {#ch6.limit .take}
:::

::: strings
ch6.ax.y1: ↑ Per month (¥)
ch6.ax.y2: ↑ Balance owed (¥ thousands)
ch6.out.more: {v} more
ch6.out.less: {v} less
ch6.out.same: the same
ch6.say.same: The rate has not changed, so the payment, the term and the total interest are all the same as before.
ch6.say.repayUp: At {y} the rate rises from {r0}% to {r1}%, and the balance is then {bal}. Recalculated over the remaining {left}, the payment rises from {m0} to <em>{m1}</em>, and total interest is {d} higher.
ch6.say.repayDown: At {y} the rate falls from {r0}% to {r1}%, and the balance is then {bal}. Recalculated over the remaining {left}, the payment falls from {m0} to <em>{m1}</em>, and total interest is {d} lower.
ch6.say.keepUp: The payment stays at {m0}. Once the rate becomes {r1}%, the first month's interest alone comes to {int}, leaving less for principal, and the loan takes <em>{end}</em> to repay, with {d} more total interest.
ch6.say.keepDown: The payment stays at {m0}. Once the rate becomes {r1}%, interest is lower and more of the payment goes to principal, so the loan is paid off in <em>{end}</em>, with {d} less total interest.
ch6.say.never: The payment stays at {m0}, but once the rate becomes {r1}%, one month's interest comes to <em>{int}</em>, more than the payment. The balance starts to grow, and at this payment the loan is never paid off. If the change happens at {y}, a new rate above {thr}% is enough to cause this.
:::

::: prose ch7
There is one fair way to compare the cost of borrowing: arrange every amount of money by the time it actually moves, and find the rate at which what you receive and what you pay are exactly equal. {#ch7.law .law}

A ¥12,000 item is sold in 12 instalments, with a 'fee of only 0.6% per period'. Each month you repay ¥1,000 of principal, plus ¥12,000 × 0.6% = ¥72 in fees, a total of ¥1,072. The yearly fees are ¥864, and ¥864 ÷ ¥12,000 = 7.2%. On the face of it, the annual rate is 7.2%. {#ch7.p1}

The problem is the rule from Chapter 3: mortgage interest is charged on the money still owed. But here the fee is charged every month on the original ¥12,000. By the last month you owe only ¥1,000, yet the fee is still ¥72. Over the year, on average you owe only ¥6,500 each month. {#ch7.p2}
:::

::: prose ch7-2
### The true annual rate of an instalment plan that charges fees on the original principal {#ch7.model.title}

Drag the fee rate per period and the fee charged up front, and choose the number of instalments. Upper chart: the cyan steps are the money you actually owe each month; the red line is the principal on which the fee is calculated. Lower chart: the horizontal axis is the annual rate tried; the gold curve discounts all payments back to month 0 at that rate and subtracts the money received. Where the curve crosses zero is the true rate. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria1: Steps of the balance actually owed each month during the instalments, against the original principal on which the fee is calculated
ch7.model.aria2: Net present value against the annual rate tried, with the point where it crosses zero marked as the true annual rate
ch7.leg.owed: Actually owed
ch7.leg.base: Principal the fee is charged on
ch7.leg.npv: Net value discounted to today
ch7.ctl.fee: Fee per period
ch7.ctl.up: Charged up front
ch7.ctl.n: Number of instalments
ch7.n.3: 3
ch7.n.6: 6
ch7.n.12: 12
ch7.n.24: 24
ch7.n.36: 36
ch7.read.pay: Paid each period
ch7.read.q: Fee rate × 12 (the rate it looks like)
ch7.read.apr: True annual rate (monthly rate × 12)
ch7.read.ear: True annual rate (compounded monthly over a year)
ch7.read.x: Times the quoted rate
:::

::: prose ch7-3
The method of finding this rate is called the **internal rate of return** (IRR). You receive ¥12,000 in month 0, then pay ¥1,072 in each of the next 12 months; find the monthly rate that discounts those 12 payments back to month 0 and adds up to exactly ¥12,000. The page uses bisection: start with a range, check whether the midpoint gives too much or too little, halve the range, and repeat until it is negligibly small. The result is a monthly rate of about 1.086%, which times 12 is about 13.0%, and compounded monthly over a year about 13.8%, about 1.81 times the 7.2% quoted. Drag the number of instalments to see: with 3 instalments it is about 1.50 times, with 24 about 1.84 times, and at 36 it falls back a little. Roughly, you owe on average a little over half the original principal, so the true rate comes close to twice the quoted figure. {#ch7.p3}

The same solver also checks Chapter 2. Feed it the cash flows of that mortgage (¥1,000,000 received, then about ¥4,774 paid each month for 360 months) and it returns exactly a monthly rate of 0.333%, that is, 4%. If the borrower also pays a 1% fee at the start (¥10,000), the true annual rate (monthly rate × 12) becomes about 4.08%; if the mortgage is repaid in full after 5 years, that ¥10,000 is spread over a shorter time, and the true annual rate is about 4.23% (again monthly rate × 12). What a fee amounts to as an annual rate depends on how long you borrow. {#ch7.p4}

'Annual rate' is defined differently in different places. People's Bank of China Announcement [2021] No. 3 (published 31 March 2021) requires every loan product to show an annualised rate, calculated as the ratio of all loan costs charged to the borrower to the principal the borrower actually uses; for loans repaid in instalments, the principal used is the balance after each repayment. It allows either compound interest (the internal-rate-of-return method) or simple interest, and a simple-interest figure must be labelled as such. In the announcement's own example, a 20-year equal-payment mortgage comes to about 5% by simple interest and about 5.12% by the IRR method, matching the 'monthly rate × 12' and 'compounded monthly over a year' columns above (<a href="https://www.gov.cn/zhengce/zhengceku/2021-03/31/content_5597156.htm" target="_blank" rel="noopener">text of the announcement</a>). The APR in US Regulation Z is the per-period rate multiplied by the number of periods in a year, the 'monthly rate × 12' column (<a href="https://www.consumerfinance.gov/rules-policy/regulations/1026/j/" target="_blank" rel="noopener">12 CFR 1026, Appendix J</a>). The EU formula discounts every payment over time measured in years, so it gives the 'compounded monthly over a year' column: for consumer credit in Annex I of Directive 2008/48/EC, for mortgages in Annex I of Directive 2014/17/EU. Directive (EU) 2023/2225 replaces 2008/48/EC from 20 November 2026 (agreements already in force on that date stay under the old directive), and its Annex III keeps the same basic equation (<a href="https://eur-lex.europa.eu/eli/dir/2023/2225/oj" target="_blank" rel="noopener">EUR-Lex</a>). The same instalment plan is therefore quoted as 13.0% under one definition and 13.8% under the other. Before comparing two loans, check that both figures use the same definition of annual rate. {#ch7.p5}

The solver assumes that only one amount flows in at the start and the rest flow out afterwards; in that case there is exactly one answer. The model does not compute late-payment penalties, early-settlement rules, or cash discounts a merchant may offer: if paying in full at once is cheaper, that price difference is also a cost of borrowing. {#ch7.limit .take}
:::

::: strings
ch7.ax.x1: Instalment →
ch7.ax.y1: ↑ Balance owed (¥)
ch7.ax.x2: Annual rate tried →
ch7.ax.y2: ↑ Net value now (¥)
ch7.ax.root: true rate
ch7.say.plain: On the face of it, the annual rate is {q}%. Counting the money actually owed and the time for which it is owed, the monthly rate is {j}%; times 12 that is <em>{apr}%</em>, and compounded monthly over a year it is {ear}%, which is {x} times the figure quoted.
ch7.say.fee: The {u}% charged up front is taken out of the money you receive, so you borrow less while repaying the same amount. Counting it, the true annual rate is <em>{apr}%</em> (monthly rate × 12), and compounded over a year it is {ear}%, which is {x} times the {q}% that looks like the rate.
:::

::: prose ch8
Inflation makes a fixed payment lighter over time. But to compare 'prepaying the loan' with 'putting the money to another use', the yardstick is the loan rate: inflation is deducted from both sides, so it does not change which side comes out ahead. {#ch8.law .law}

For 30 years the contract payment stays at ¥4,774, but what ¥4,774 can buy changes. As Chapter 5 of <a href="../where-money-comes-from/#ch5">Where Money Comes From</a> explained, when prices rise, the real burden on a fixed-rate borrower gets lighter. This chapter works that out, then answers the question left open in Chapter 5: what would happen if the ¥100,000 were not used to repay the loan, but put to another use? {#ch8.p1}
:::

::: prose ch8-2
### Converting payments into today's money, then comparing two uses {#ch8.model.title}

Drag inflation and watch the gold line in the upper chart (what each payment is worth in today's money) bend downward. Drag 'Return elsewhere' and look at the lower chart: it shows how much more prepaying at the end of year 5 (to shorten the term) comes out ahead, by the end of year 30 and in today's money, than putting the same ¥100,000 where it earns that annual return. The purple curve shows the result for each annual return, and the dot marks the one you chose. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria1: Fixed monthly payment and its value in today's money over time, as inflation erodes it
ch8.model.aria2: Difference by the end of year 30 between prepaying and using the money elsewhere, plotted against the annual return on the other use, zero at the loan rate
ch8.leg.nom: Contract payment
ch8.leg.real: In today's money
ch8.leg.diff: Prepay − invest elsewhere
ch8.ctl.pi: Inflation (per year)
ch8.ctl.g: Return elsewhere (nominal, after tax)
ch8.read.last: Last payment, in today's money
ch8.read.sum: All 360 payments combined, in today's money
ch8.read.real: Loan rate after inflation (real rate)
ch8.read.diff: At the end of year 30, prepaying comes out ahead by (in today's money)
:::

::: prose ch8-3
At 2% inflation, the final ¥4,774 payment is worth only about ¥2,636 in today's money; all 360 payments add up to about ¥1,719,000, which is about ¥1,295,000 in today's money. If inflation exactly equals the loan's effective annual rate of 4.07% (the Chapter 1 figure, compounded monthly over a year), the 360 payments, expressed in today's money, add up to exactly ¥1,000,000, the amount originally borrowed: after inflation, the loan then costs nothing. {#ch8.p2}

Look at the chart below. If the ¥100,000 from Chapter 5 were not used to repay the loan but placed where it earns an annual return g, how much would it be worth by the end of year 30? Here g is a nominal return (before taking off inflation), what is actually received after tax and fees, and compounded monthly like the loan rate. On the other side, using it to prepay (shorten the term), the loan is paid off in year 25 and 8 months, and the monthly payments no longer needed are also placed in the same investment. By the end of year 30 neither side owes anything, so the two can be compared directly. The result depends only on whether g is larger or smaller than the loan rate of 4%: if g is below 4%, the prepaying side comes out ahead; if g is above 4%, the side that uses the money elsewhere comes out ahead; if g equals 4%, the two are exactly equal. When g is 0 (money left idle), the extra from prepaying is exactly the interest of about ¥149,000 calculated in Chapter 5. That is a nominal amount; the chart converts it into today's money, so it reads ¥149,000 only with inflation set to 0. Inflation does not change which side is ahead because both sides are compared in nominal money, and converting the same year's money into today's divides both by the same number. {#ch8.p3}

This is a model, not advice. Real returns from 'another use' are uncertain: they may lose money, and they may be taxed. Where no penalty applies, prepaying the loan is equivalent to a certain return equal to the loan rate, but money put into the loan is hard to get back out, and keeping some cash on hand for emergencies has value of its own. The model sets all of this aside and states one thing: the yardstick for the comparison is the loan rate, not inflation. {#ch8.p4}

Inflation is modelled as a fixed annual rate. The model does not calculate whether income rises along with inflation (how the payment's share of income changes is often more important than inflation itself), nor the tax treatment that mortgage interest may receive in some places, which differs greatly from country to country. {#ch8.limit .take}
:::

::: strings
ch8.ax.y1: ↑ Per month (¥)
ch8.ax.x2: Annual return on the other use →
ch8.ax.y2: ↑ Difference (¥ thousands)
ch8.say.prepay: The annual return on the other use is {g}%, below the loan rate of {r}%: by the end of year 30, the prepaying side is ahead by <em>{d}</em> (in today's money).
ch8.say.equal: The annual return on the other use equals the loan rate of {r}% exactly: by the end of year 30, the two uses come out exactly equal.
ch8.say.invest: The annual return on the other use is {g}%, above the loan rate of {r}%: by the end of year 30, the side that put the money elsewhere is ahead by <em>{d}</em> (in today's money), provided that return is actually earned.
ch8.say.real: Inflation of {pi}% only changes how large these figures are in today's money; it does not change which side is ahead (both the return and the loan rate are nominal).
:::

::: prose ch9
Every figure comes from one rule: this month's interest = monthly rate × money still owed. Faced with any repayment plan, first ask: how much is owed, and for how long? {#ch9.law .law}

Back to the opening question. Each month's payment is partly interest on the money still owed for that month, and the rest reduces what you owe. In the early years the debt is large, so most of the payment is interest. The interest saved by equal-principal repayment, and by prepaying or shortening the term, comes from owing less or for less time; a rate change alters the multiplier applied in later months; and an instalment plan that charges fees on the original principal is charging on money you no longer owe. {#ch9.p1}

When you are given a loan or instalment plan, you can ask three questions: {#ch9.p2}

{.plain .qs}
1. **What is the rate for each period, and how often is it charged?** The nominal annual rate, the monthly rate and the effective annual rate are three different numbers (Chapter 1). {#ch9.q1}
2. **What is the fee calculated on?** On the money still owed, or on the money originally borrowed? Put every fee into the cash flows and use the internal rate of return to find the true annual rate (Chapter 7). {#ch9.q2}
3. **What would change this repayment schedule?** How often the rate is reset, and whether a reset changes the payment or the term (Chapter 6); whether prepayment is allowed, how it is made, and whether it carries a fee (Chapter 5). {#ch9.q3}

Things you can now work out yourself: {#ch9.p3}

- The monthly payment on any equal-payment loan, and how much of it is interest and how much principal in any given month (Chapters 2 and 3). {#ch9.c1}
- Where the interest difference between the two repayment methods comes from, and why the two are equal when discounted at the loan rate (Chapter 4). {#ch9.c2}
- How much interest a prepayment saves, depending on when and how it is made (Chapter 5). {#ch9.c3}
- The true annual rate of an instalment loan with fees (Chapter 7). {#ch9.c4}

Interest is paid only on *money still owed* and for *the time it is owed*. When you hear 'saves more money' or 'the fee is only so much', convert the claim back into those two things and work it out again. {#ch9.sum .sum tag=div}

This page only explains the arithmetic. It does not advise how you should borrow or repay, whether you should prepay, which repayment method to choose, or whether to take a fixed or a floating rate. Those depend on whether your income is steady, how much emergency cash you must keep, how rates will move in future (nobody can know that), and the contract rules and taxes where you live. For a real decision, the contract terms govern, and where needed, consult a qualified professional. {#ch9.p4 style="margin-top:2em"}

Related pages: <a href="../../../investment/rates/compound-interest/">Compound Interest & Discounting · Time Is the Shape of Money</a> · <a href="../where-money-comes-from/">Where Money Comes From</a> · <a href="../../../investment/rates/interest-rates-bonds/">Interest Rates & Bonds · Why Do Bond Prices Fall When Rates Rise</a> · <a href="../../../math/algebra/exponents-logarithms/">Exponentials & Logarithms · Doubling and the Reverse Question</a> {#ch9.links}
:::

::: prose footer
<p>This page was written by Claude Code (claude-opus-5-5). All models follow the same conventions: the nominal annual rate is compounded monthly, with monthly rate = annual rate ÷ 12; payments are made at each month-end; amounts are not rounded to the cent; day counts are not modelled; and apart from Chapter 7, no fees are included. Standard results used: compound and effective annual rates (Chapter 1), the equal-payment formula and its month-by-month schedule (Chapters 2 and 3), equal-principal repayment (Chapter 4), present value (Chapters 2, 4 and 5), internal rate of return (Chapter 7), and the Fisher relation and discounting for inflation (Chapter 8). Every loan figure on the page is an output of the models; for the few places that describe real rules, the sources are:</p><ul><li>People's Bank of China Announcement [2024] No. 11 (floating-rate mortgages priced at the LPR plus a spread, with repricing cycles agreed by contract): reprinted by the People's Bank of China office's official account on The Paper, <a href="https://m.thepaper.cn/newsDetail_forward_28901383" target="_blank" rel="noopener">m.thepaper.cn/newsDetail_forward_28901383</a></li><li>People's Bank of China Announcement [2021] No. 3 (signed 12 March, published 31 March 2021; annualised rate disclosure, compound or simple interest, appendix with IRR examples): Chinese government portal, <a href="https://www.gov.cn/zhengce/zhengceku/2021-03/31/content_5597156.htm" target="_blank" rel="noopener">gov.cn</a></li><li>US Regulation Z, 12 CFR 1026 Appendix J (b)(1) (APR = unit-period rate × unit-periods in a year): <a href="https://www.consumerfinance.gov/rules-policy/regulations/1026/j/" target="_blank" rel="noopener">consumerfinance.gov</a></li><li>EU Directive 2008/48/EC Annex I, Directive 2014/17/EU Annex I and Directive (EU) 2023/2225 Annex III (the APR basic equation, time in years), and Articles 47–48 of 2023/2225 (replaces 2008/48/EC from 20 November 2026): Official Journal of the EU, <a href="https://eur-lex.europa.eu/eli/dir/2008/48/oj" target="_blank" rel="noopener">2008/48/EC</a> · <a href="https://eur-lex.europa.eu/eli/dir/2014/17/oj" target="_blank" rel="noopener">2014/17/EU</a> · <a href="https://eur-lex.europa.eu/eli/dir/2023/2225/oj" target="_blank" rel="noopener">(EU) 2023/2225</a></li></ul> {#footer .wrap tag=div}
:::

::: strings
u.yuan: ¥{v}
u.wan: ¥{v} × 10,000
u.pct: {v}%
u.pp: {v} percentage points
u.pp1: {v} percentage point
u.times: {v}×
u.dur.y: {y} years
u.dur.y1: {y} year
u.dur.m: {m} months
u.dur.m1: {m} month
u.dur.ym: {Y} {M}
u.month: month {v}
u.year: the end of year {v}
u.yearOut: end of year {v}
u.never: not within 100 years
ax.month: Year →
:::
