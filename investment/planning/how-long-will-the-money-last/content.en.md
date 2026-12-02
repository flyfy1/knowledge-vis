---
lang: en
title: How Long Will the Money Last? · A Hands-on Essay
desc: Forty years of work, thirty of retirement: what does the arithmetic in between fear most, low returns, a long life, or bad years arriving early? From the lifetime budget as one present-value identity, through saving rate against return, real against nominal, the depletion formula, the same returns in a different order, survival curves, annuities as pooling, replacement rates and the three pillars, emergency funds and regular investing, to the 2026 evidence on safe withdrawal rates, life tables and annuities. Ten models you can drag, seven diagrams. Mechanisms only; not financial advice.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pt: {v} percentage points
u.yr: {v} years
u.age: age {v}
u.mo: {v} months
u.x: {v}×
u.never: forever
u.ppl: {v} people
btn.again: Draw again
:::

# How Long Will the Money Last? {#hero}

::: strings
kicker: Investment · Money over a Lifetime · An essay you can play with
:::

Forty years of work, thirty years of retirement.<br>For the sums in between, what is the real danger: low returns, a long life, or bad years arriving early? {.sub}

Over a lifetime, what a person earns and what they spend have to balance: whatever the working years earn beyond their spending is saved, and in retirement it is drawn down bit by bit. This essay asks just one question: **how many years will the saved money last?** Chapters 1–3 cover the saving side: why the lifetime budget is one present-value equation, why the saving rate matters more than the return in deciding how many years of saving it takes, and why every number has to be in "real" terms, net of inflation. Chapters 4–7 cover the spending side: when a fixed amount drawn each year runs out; how the same returns in a different order can change the outcome by decades; why not knowing how long you will live is itself a risk; and why annuities can pool that risk, and why they often look like poor value. Chapters 8–10 cover three questions people often ask: pension replacement rates and the three pillars, how large an emergency fund should be, and what regular investing actually does. Chapter 11 is the research frontier, and chapter 12 gives five questions to ask about any retirement plan. {.lead}

Background: compound interest and present value are in [[compound-interest]] and [[why-one-rate-moves-everything#ch1|Why One Central-Bank Rate Moves the Price of Everything, chapter 1]]; the monthly mortgage payment formula is in [[where-a-mortgage-payment-goes#ch2|Where Does Your Mortgage Payment Actually Go?, chapter 2]], which chapter 4 here runs in reverse; how a national pension balances its books is covered in [[can-a-country-go-bankrupt#ch6|Can a Country Go Bankrupt?, chapter 6]]. **This essay explains mechanisms only. It is not financial advice, and it recommends no product, allocation or withdrawal rate, including the well-known "4% rule". Tax and pension rules differ widely between countries, and none are modelled here.** The numbers in the text are what the models give under stated assumptions; the assumptions are written next to them, and the parameters are set to make the mechanisms visible, not as estimates for any real market or person. The essay was written by an AI. The model numbers and the to-scale diagrams are computed by this page's model code and checked by tests; the figures in chapter 11 come from the sources cited. {.note}

## One ledger for a lifetime {#ch1}

::: strings
toc: One ledger for a lifetime
:::

Value all of a lifetime's income and spending at one point in time, and the two sides must be equal. Retirement planning is not a separate problem; it is the same ledger with its timing laid out: which years earn more than they spend, and which years only spend. {.law}

Picture someone who starts work at 25, retires at 65 and lives to 95: 40 years of work, 30 of retirement. To see the structure clearly, record income as 1 a year, with no pension, and assume spending is the same every year before and after retirement. While working, the person saves a share s of income each year and spends 1 − s. In retirement they also spend 1 − s each year, entirely from what was saved.

Settle this ledger on the day of retirement. Each year's saving, made at year-end, compounds at the real return r until retirement (that is [[compound-interest|compounding]]); each of the 30 years of retirement spending, made at year-end, is discounted back to the retirement day (that is [[why-one-rate-moves-everything#ch1|discounting]]). The two sides are equal:

s · FV(r, 40) = (1 − s) · PV(r, 30)    FV(r, n) = [(1 + r)ⁿ − 1]/r, PV(r, n) = [1 − (1 + r)⁻ⁿ]/r {#eq .formula}

Solving gives s = PV ÷ (FV + PV). The same equation can be settled on the 25th birthday: the present value of lifetime income equals the present value of lifetime spending. This is the budget constraint in Modigliani and Brumberg's 1954 life-cycle hypothesis, and every question in retirement planning starts from it.

::: diagram dg-life keys=dg.life
cap: Figure 1. The lifetime ledger (schematic). During work, part of income is put aside each year; in retirement, the same amount of spending is drawn out each year. Both sides, brought to the retirement day, must be equal.
aria: Schematic: a timeline whose first part is working years, with income bars and a share saved into a central pool; the second part is retirement, with spending drawn from that pool
work: Work 40 years
ret: Retire 30 years
inc: Income
spend: Spending
save: Save s
pot: Savings at retirement
draw: Drawn each year
:::

::: lab ch1-model
model.title: Lifetime budget: how much income to save
model.how: Drag the working years, retirement years and real annual return. The bars above are the amounts saved or drawn each year; the gold curve is the savings balance. The reading is the saving rate that leaves the balance exactly zero in the final year.
ctl.nw: Working years
ctl.nr: Retirement years
ctl.r: Real annual return
cv.x: Years →
cv.y: ↑ Savings balance (in years of income)
cv.aria: Bar and line chart: the savings balance rises during the working years and falls to zero through retirement
leg.w: Savings balance
leg.in: Saved
leg.out: Drawn
read.s: Saving rate needed
read.pot: Savings at retirement
read.sp: Annual spending (share of income)
say.zero: The return is 0: every 1 saved buys only 1 spent, so you must save {s} of income, because {nw} years of saving has to support {nr} years of retirement.
say.pos: At a return of {r}, you must save {s} of income, and by retirement the savings reach {pot} a year's income. Compounding pays {g} of the retirement spending for you.
:::

The default is 40 working years, 30 years of retirement and a 2% real return: the saving rate needed is {=ch1.s2}, and the savings at retirement reach {=ch1.pot2} times a year's income. If the money earned no interest at all, you would need to save {=ch1.s0}, that is 30 ÷ 70; at a 4% real return only {=ch1.s4} is needed. Returns matter this much because the first year's savings wait 39 years before they are used, and are then spent slowly over 30 years, so compounding has a long time to work.

Both kinds of surprise change this number: a 35-year retirement rather than 30 pushes the saving rate up from {=ch1.s2} to {=ch1.sNr35}; working only 35 years pushes it up to {=ch1.sNw35}. Starting work late and living longer add about the same pressure.

The model's limits: income and spending are fixed, the return is the same every year, and there is no pension and no tax. Real incomes usually rise and then level off; chapter 8 adds a pension. The model shows the structure only; it does not say how much anyone should save. {.take}

## The saving rate matters more than the return {#ch2}

::: strings
toc: Saving rate and years
:::

The years needed to save enough fall steeply as the saving rate rises, but only gently as the return rises. The reason is that the saving rate moves two things at once: save more and you accumulate faster; spend less and the target you must reach is smaller. {.law}

Put it another way: starting from zero, saving a share s of income each year, how many years until you have enough? "Enough" needs a definition. A common one is a multiple of annual spending, say 25 times (which is the same as withdrawing 4% a year; chapters 4 and 11 explain where that number comes from and why it is not a law). Spending is 1 − s, so the target is (1 − s)/w, where w is the withdrawal rate.

W<sub>t</sub> = W<sub>t−1</sub>(1 + r) + s  →  years n = ln[1 + r(1 − s)/(s·w)] ÷ ln(1 + r) {#eq .formula}

The key is the numerator: s appears twice. Saving 10%: each year you put in 0.1, and the target is 0.9 ÷ 4% = 22.5. Saving 50%: you put in 0.5 a year, and the target is only 12.5.

::: lab ch2-model
model.title: Years to reach the target
model.how: Drag the saving rate, the real annual return r and the withdrawal rate w (target = annual spending ÷ w). The gold curve is the years needed as the saving rate changes; the two dashed lines are the same curve with the return 2 points lower and 2 points higher. Look at which direction the curve is steep.
ctl.s: Saving rate s
ctl.r: Real annual return r
ctl.w: Withdrawal rate w
cv.x: Saving rate →
cv.y: ↑ Years to reach the target
cv.aria: Line chart: the years to reach the target fall steeply as the saving rate rises; the dashed lines for higher and lower returns sit close to the gold curve
leg.c: Current return
leg.lo: 2 points lower
leg.hi: 2 points higher
read.n: Years needed
read.t: Target (multiple of annual spending)
read.ds: 10 more points saved
read.dr: Return 1 point higher
say.ok: Saving {s} at a return of {r}: {n} to reach {k} times annual spending. Saving 10 points more saves {ds}; a return 1 point higher saves {dr}.
say.never: Saving {s} at a return of {r}: {n} needed, longer than a working life.
:::

The default is saving 20%, a real return of 3% and a target of 25 times spending: {=ch2.n20} years. Saving 10% takes {=ch2.n10} years, saving 40% only {=ch2.n40}, and saving 50% {=ch2.n50}. Conversely, keep saving at 20% and raise the return from 3% to 6%, and the years fall from {=ch2.n20} to {=ch2.r6}; drop the return to 0 and it takes {=ch2.r0} years. Doubling the saving rate saves more years than doubling the return.

This is also why fees matter: a fund's 1% annual fee is equivalent to subtracting 1 point from r directly, and over decades it eats more than 1% (see [[fees-compounding]]). The return, though, cannot simply be chosen: a higher r means taking on more volatility, and chapters 4 and 5 show what volatility means in the spending phase.

The model's limits: the saving rate and return are fixed, the start is from zero, and there is no pension. The "target" depends on the withdrawal rate w you accept, which is itself what chapters 4–7 examine. The years are only what follows from these assumptions. {.take}

## Inflation: every number has to be in real terms {#ch3}

::: strings
toc: Real and nominal
:::

Every number in retirement planning (returns, spending, targets) should be stated net of inflation, in real terms. Money in nominal terms does not shrink; what it can buy does. {.law}

A deposit rate of 3% with 3% inflation gives a real rate of (1 + 3%) ÷ (1 + 3%) − 1 = 0: the number on the account grows, but what it buys does not change. This is the Fisher relation: real rate = (1 + nominal rate) ÷ (1 + inflation) − 1, which is approximately the difference between the two. All the r in this essay are real returns, and all spending is in today's purchasing power, so that a unit of money 30 years from now and a unit today sit in the same ledger. What drives inflation itself is the subject of [[what-makes-prices-rise|What Makes Prices Rise, and Fall]].

::: lab ch3-model
model.title: How much inflation eats
model.how: Drag the nominal return, the inflation rate and the number of years. The gold curve is what a fixed 100 (for instance a pension or deposit interest that does not adjust for prices) can buy after n years; the cyan curve is the purchasing power of that 100 when it is rolled over at the nominal return.
ctl.i: Nominal annual return
ctl.pi: Annual inflation
ctl.n: Years
cv.x: Years →
cv.y: ↑ What today's 100 can buy
cv.aria: Line chart: the real value of a fixed nominal amount falls over time, and the real value of an amount rolled over at the nominal return rises or falls with the real rate
leg.f: Fixed 100: purchasing power
leg.g: Rolled at nominal return
read.real: Real return
read.pp: Fixed 100 after n years is worth
read.need: To keep purchasing power, you need after n years
say.pos: Real return {real}: the purchasing power grows. A fixed 100 left alone is worth only {pp} after {n} years.
say.neg: Real return {real}: it grows in nominal terms but loses purchasing power. A fixed 100 left alone is worth only {pp} after {n} years.
say.zero: Real return {real}: the nominal return is exactly offset by inflation; the number grows but buys the same. A fixed 100 left alone is worth only {pp} after {n} years.
:::

With 3% inflation over 30 years, 100 today will by then buy only {=ch3.pp30} worth of today's goods; to buy the same amount you would need {=ch3.need30}. At 2% inflation the figure is {=ch3.pp2}. A fixed pension that does not adjust for prices keeps only {=ch3.pp20} of its purchasing power after 20 years at 3% inflation. A deposit rate of 2% with 3% inflation gives a real return of {=ch3.real23}: the account balance rises every year, and what it buys falls a little every year.

Two direct consequences for retirement planning. First, any income quoted as "so much a month" should be checked for whether it is indexed to prices; if it is not, the longer you live, the less it is worth. Second, keeping money in deposits only protects the nominal amount. How inflation changes the real burden of a long-term debt is the other side of the same story in [[where-a-mortgage-payment-goes#ch8|Where Does Your Mortgage Payment Actually Go?, chapter 8]].

The model's limits: inflation and return are fixed each year. Real inflation fluctuates, and the basket retirees actually buy (healthcare, care) can rise in price at a different rate from the average. {.take}

## The withdrawal problem: when the money runs out {#ch4}

::: strings
toc: Withdrawals and depletion
:::

A fixed amount drawn each year lasts a number of years set jointly by the withdrawal rate and the return. If the return is at least the withdrawal rate, interest covers the draw and the capital never shrinks; if it is lower, there is a computable year when the money runs out. Once returns fluctuate, that year becomes a distribution. {.law}

On the day of retirement there is an amount W₀. Each year-end, c is withdrawn (in today's purchasing power, adjusted for prices each year), and the rest keeps compounding at the real return r:

W<sub>t</sub> = W<sub>t−1</sub>(1 + r) − c  →  years to depletion n = −ln(1 − r·W₀/c) ÷ ln(1 + r) {#eq .formula}

W₀/c is "how many years of spending the savings cover", and its reciprocal c/W₀ is the withdrawal rate. With W₀ equal to 25 years of spending (a 4% draw): at a return of 0 the money lasts exactly {=ch4.d0} years; at 2%, {=ch4.d2} years; at 3%, {=ch4.d3} years; and at 4%, interest exactly covers spending and the money never runs out.

Run the formula backwards and you get the [[where-a-mortgage-payment-goes#ch2|mortgage payment formula]]: to repay (or draw down) a principal exactly over n years at rate r, the annual amount is r ÷ [1 − (1 + r)⁻ⁿ] of it. At a real return of 2% over 30 years, you can draw {=ch4.rate30} of the principal each year; at a zero return, only {=ch4.rate0}. A mortgage is a bank lending you money that you repay in instalments; in retirement you have "lent" the money to your future self and draw it back in instalments.

::: diagram dg-deplete keys=dg.deplete
cap: Figure 2. Balance with savings equal to 25 years of spending and a draw of 1 year of spending each year, at four fixed real returns (drawn from this page's model). Returns below 4% all run out, only at different times.
aria: Line chart: four balance curves. The curves for 0%, 2% and 3% reach zero in different years; the 4% curve stays level
x: Years →
y: ↑ Balance (years of spending)
r0: 0%
r2: 2%
r3: 3%
r4: 4%
:::

Is the return really fixed? No. Make it random: each year's real return follows a lognormal distribution with an arithmetic mean of 4% and volatility of 12% (roughly the scale of a mixed stock-and-bond portfolio; here it is only an assumption). With the average return exactly equal to the 4% withdrawal rate, a fixed-return calculation says the money never runs out. Yet across {=ch4.trials} simulated paths, the share that run out within 30 years is {=ch4.p30} (this is one simulation with a fixed seed; another seed would differ by a point or two).

There are two reasons. The first is [[how-much-risk-is-worth-taking#ch7|volatility drag]]: a return with an arithmetic mean of 4% and volatility of 12% has a geometric mean of only {=ch4.geo}, and long-run compounding follows the geometric mean. The second is that withdrawals turn running out of money into a [[random-walks#ch6|first-passage]] problem: once the balance touches zero it cannot come back, like a gambler's ruin. The simulation here is a [[monte-carlo#step3|Monte Carlo method]]: run the same random process many times and count the outcomes.

::: lab ch4-model
model.title: Withdrawing a fixed amount each year: how long the money lasts
model.how: Drag the savings in years of spending (its reciprocal is the withdrawal rate), the average real return and its volatility. The white line is the balance when it grows at the average return with no volatility; the gold band is the 10%–90% range of paths under random returns, the middle line is the median, and the thin lines are 40 of the paths. Drag volatility to 0 and the band collapses to the white line.
ctl.k: Savings = years of spending
ctl.m: Average real return
ctl.s: Return volatility
cv.x: Years after retirement →
cv.y: ↑ Balance (years of spending)
cv.aria: Fan chart: balance paths under random returns; the 10% to 90% range widens over time, and some paths fall to zero
leg.d: Fixed return
leg.f: 10%–90% range
leg.m: Median
read.w: Withdrawal rate
read.det: Years lasted at a fixed return
read.geo: Geometric mean return
read.p30: Share running out within 30 years
say.safe: Withdraw {w}, average return {m}, volatility {s}: at a fixed return the money lasts {det}, yet of the random paths {p} run out within 30 years.
say.calm: Volatility 0: every year returns {m}; withdrawing {w}, the money lasts {det}, with no uncertainty at all.
:::

Under the same return assumptions, a small change in the withdrawal rate has large consequences: withdrawing 5% (savings covering 20 years), the share running out within 30 years rises to {=ch4.p30k20}; withdrawing 3% (savings covering a little over 33 years), it falls to {=ch4.p30k33}. No rate is "safe"; there is only "the probability of failure under these assumptions". The more volatile the returns, the more failures at the same average return: the higher average return that comes with taking [[risk-return#step3|risk]] has to be reduced by this drag once you are drawing down. The Kelly criterion ([[how-much-risk-is-worth-taking#ch9|How Much Risk Is Worth Taking, chapter 9]]) makes the same point in another form: long-run outcomes are set by the log growth rate, and volatility pulls it down.

The model's limits: each year's return is independent and identically distributed, with no mean reversion and no fat tails; spending is fixed each year and does not adjust to markets; there is no pension, tax or fee. Real retirees spend less in bad years, and the studies in chapter 11 each make different choices about these assumptions. {.take}

## The same returns, in a different order {#ch5}

::: strings
toc: The order of returns
:::

If you only save and never withdraw, the order of returns does not affect the final result, because multiplication is commutative. Once you withdraw each year, order matters: bad years that come early mean you sell more units at low prices, and the good years that follow act only on what is left. {.law}

Take a fixed set of 30 annual returns with an arithmetic mean of {=ch5.mean}, a standard deviation of {=ch5.sd} and a geometric mean of {=ch5.geo}. (These are assumed numbers, drawn with a fixed seed and then scaled to this mean and volatility; they are not a stretch of real history.) The best year is {=ch5.max}; the worst year is {=ch5.min}.

First, without withdrawals: 1 held for 30 years ends at {=ch5.nw} times, exactly, whatever the order of the 30 returns, because (1 + r₁)(1 + r₂)…(1 + r₃₀) does not depend on the order of the factors.

Now start withdrawing: savings equal to 20 years of spending, with 1 year of spending drawn each year. In the original order, {=ch5.endOrig} years of spending remain after 30 years, more than at the start. Put the good years first and {=ch5.endBest} remain. Put the bad years first and the money runs out in year {=ch5.depWorst}. The average return, the volatility and the geometric mean are all identical; only the order differs.

::: diagram dg-order keys=dg.order
cap: Figure 3. Two orderings of the same 30 annual returns: good years first (gold) and bad years first (red), with savings equal to 20 years of spending and 1 year drawn each year (drawn from this page's model). With no withdrawals, the two orderings end at exactly the same value.
aria: Line chart: with good years first, the balance rises and then levels off; with bad years first, it falls to zero around the eleventh year
x: Years →
y: ↑ Balance (years of spending)
best: Good years first
worst: Bad years first
:::

::: lab ch5-model
model.title: The same returns, in a different order
model.how: Choose an ordering, or press "Draw again" to shuffle at random; drag the savings in years of spending. The line is the balance under this ordering; the bars in the background show, across 2,000 random shuffles, the distribution of the year the money runs out within 30 years.
ctl.k: Savings = years of spending
ctl.o: Ordering
o.orig: Original order
o.worst: Bad years first
o.best: Good years first
o.rand: Random
cv.x: Years →
cv.y: ↑ Balance (years of spending)
cv.aria: Line chart: the balance over time under the current ordering, with a histogram in the background of the year the money runs out across many random orderings
leg.p: This balance
leg.h: Across 2,000 shuffles: year the money runs out
read.mean: Arithmetic mean (unchanged)
read.geo: Geometric mean (unchanged)
read.end: Balance after 30 years
read.p30: Share running out within 30 years after shuffling
say.last: In this ordering, {end} years of spending remain after 30 years. Of 2,000 shuffles, {p} run out within 30 years.
say.out: In this ordering, the money runs out in year {d}. The arithmetic and geometric means have not changed at all; only the timing of the bad years has.
:::

Shuffle this set of returns {=ch5.trials} times and {=ch5.p30} run out within 30 years. If savings cover 25 years (a 4% draw), the share falls to {=ch5.p30k25}, but the worst ordering still runs out in year {=ch5.depWorst25}.

This is called **sequence-of-returns risk**. It is not in the average return, and not in the volatility, but in where the good and bad years fall when both are identical. The first few years of retirement are the most fragile: the balance is largest then, and a single large fall sells the most units. This is also one reason for the target-date funds in chapter 11 that step down the share of stocks near retirement, and why their critics think the cost is too high.

The model's limits: the 30 returns are a fixed set of assumed numbers; random shuffling keeps their distribution but destroys any order dependence in real returns, such as a rebound after a large fall. {.take}

## You do not know how long you will live {#ch6}

::: strings
toc: How long you live
:::

"Average life expectancy" is only a midpoint. Planning for one person means facing a whole survival curve: about half of people live past the average age, and many live ten years longer than the average. Planning to the average means a good chance the money runs out before the person does. {.law}

In actuarial work the Gompertz law is often used for mortality after adulthood: the risk of death rises by a fixed proportion each year. With the parameters in this essay, it doubles about every {=ch6.dbl} years. Two parameters give the probability that someone aged x survives a further t years:

ₜp<sub>x</sub> = exp[ e<sup>(x − m)/b</sup> · (1 − e<sup>t/b</sup>) ] {#eq .formula}

m is the "modal age at death", the age at which deaths are most concentrated; b measures the spread. This essay defaults to m = 88 and b = 10 years. This is a curve picked to make the mechanism visible, not the life table of any country. On it, half of 65-year-olds live to age {=ch6.med}, and average remaining life is {=ch6.e65} years; {=ch6.s90} reach 90, {=ch6.s95} reach 95, and {=ch6.s100} reach 100. Compare the 2024 US life table cited in chapter 11: of men aged 65, 25.1% reach 90, and of women 35.7%. This curve falls between the two.

::: diagram dg-surv keys=dg.surv
cap: Figure 4. The survival curve of a 65-year-old (Gompertz, m = 88, b = 10; drawn from this page's model). Half of people live past the median age; planning to the median gives a 50% chance that the money runs out first.
aria: Line chart: from 100% at age 65 the curve falls to the right, marking the median age and the share still alive at 90, 95 and 100
x: Age →
y: ↑ Share still alive
med: Median
:::

::: lab ch6-model
model.title: A survival curve
model.how: Drag the current age, the modal age m, and the age to which you plan the money to last. The curve is the probability of being alive from now on; the red part is the probability that the person is still alive after the money has already run out on plan.
ctl.x: Current age
ctl.m: Modal age m
ctl.h: Plan money to last until
cv.x: Age →
cv.y: ↑ Probability still alive
cv.aria: Line chart: the survival probability falls with age; the part beyond the planned age is shaded red
leg.s: Survival probability
leg.o: Alive past planned age
read.med: Half of people live to
read.e: Average remaining life
read.o: Probability of living past the planned age
read.a10: Age when only 10% are still alive
say.lo: Plan money to last until age {h}: a {o} chance the person outlives the money.
say.hi: Plan money to last until age {h}: the chance the person outlives the money is only {o}, at the cost of a smaller amount to spend each year.
:::

Connect chapter 4 and this one: with a fixed return, the money lasts n years, so the probability that the money runs out first is the probability of living past 65 + n. On this curve, if the money is planned to last to 90, there is a {=ch6.s90} chance the person is still alive. To bring that down to 10%, you must plan to age {=ch6.a10}, more than ten years beyond the median, and the amount that can be spent each year falls a lot. This is the dilemma an individual faces alone: spend to average life expectancy and possibly run short in old age, or spend for extreme longevity and spend far too frugally most of the time.

This is **longevity risk**. It differs from investment risk: diversification does not help, because there is only one of you. It can be shared, but only by pooling with many people, which the next chapter covers.

The model's limits: a single Gompertz curve, not varying by sex, health, income or region, and not allowing for the steady rise in life expectancy (people born in the same year often live longer than a period life table predicts). Real individual probabilities differ widely. {.take}

## Annuities: sharing longevity risk {#ch7}

::: strings
toc: Annuities and longevity risk
:::

Many people put money into a pool, and the pool pays each member every month for as long as they live. Those who die early leave money that supports those who live longer. Each person can then receive more each year than they could by preparing alone for the worst case; the extra is called the "mortality credit". {.law}

Self-insuring: a 65-year-old with savings W₀ and a 2% real return, who wants the money to last to age 100, can draw only {=ch7.self} a year. (This happens to equal 4% only because the 2% return and the 35 years line up; the 4% of chapters 4 and 11 is a different matter.)

A pool: many 65-year-olds each pay in W₀, and the pool pays each living member c a year. As long as the pool's money is enough in expectation, c = W₀ ÷ a<sub>x</sub>, where a<sub>x</sub> = Σ (1 + r)⁻ᵗ · ₜp<sub>x</sub> is the price of "one unit a year, paid until death": each year's payment is discounted at the rate and multiplied by the probability of still being alive that year. On the chapter 6 curve, a₆₅ = {=ch7.ax}, so each year one can receive {=ch7.fair}, {=ch7.credit} percentage points more than self-insuring. This is [[risk-pooling#step1|risk pooling]]: one person's lifespan cannot be predicted, but the average lifespan of a large group is quite stable.

::: diagram dg-pool keys=dg.pool
cap: Figure 5. A ten-person annuity pool (schematic). Each person pays the same amount; each year the same sum is paid to those alive; money left by those who die early supports those still alive later. The more people, the more predictable how many are alive in a given year.
aria: Schematic: ten people pay into a central pool, which pays out to living people; people who have died are shown in grey
in: Each pays W₀
pool: Pool
out: Paid yearly to the living
gone: Deceased
alive: Alive
:::

So why do many people think annuities are poor value? There are two reasons, and both are in the model.

The first is **adverse selection**. People who feel healthy, or come from long-lived families, are more willing to buy annuities, so the people who buy them live longer on average. Insurers know this and price for a longer-lived population. This is an inverse version of the [[when-buyers-cant-see-quality#ch3|market for lemons]]: here it is the seller who cannot see the buyer. Suppose the buyers' modal age is 3 years higher than the population's and the price is set for them: each 1 an ordinary person pays returns only {=ch7.sel} of expected value, before any charges. Taking off a 5% charge and profit, the pool pays {=ch7.priced} a year, and the value ratio (the "money's worth") is {=ch7.mwr}.

The second is **the risk of a small pool**. If money is paid out at the fair price, with no margin at all, the pool has enough only in expectation; whether it ends slightly in surplus or slightly short is close to a coin flip. To make a shortfall almost impossible, a margin is needed, and the more people in the pool, the smaller the margin required.

::: lab ch7-model
model.title: Self-insure, or pool?
model.how: Drag the real return, how many years longer the annuity buyers live than the general population (adverse selection), the insurer's charges, and the number of people in the pool. The top panel compares how much each option pays each year; the lower curve is the probability that the pool is short before its last member dies, at different pool sizes (400 simulations per size).
ctl.r: Real annual return
ctl.dm: Years longer lived by annuity buyers
ctl.load: Charges and profit
ctl.n: Pool size
cv.aria: Bar and line charts: payout under self-insurance to 100, under a fair annuity and under the priced annuity, plus the pool shortfall probability falling as the pool grows
cv.y: ↑ Annual payout (share of capital)
bar.self: Self-insure to 100
bar.fair: Fair annuity
bar.priced: Priced annuity
cv2.x: Pool size →
cv2.y: ↑ Share of pools that run short
read.self: Self-insure to 100
read.fair: Fair annuity
read.priced: Priced annuity
read.mwr: Money's worth
read.short: Shortfall at this size
say.ok: At the priced rate, {p} a year: still {d} more than self-insuring to 100; money's worth {mwr}. For a pool of {n}, the share that runs short at this price is {s}.
say.bad: At the priced rate, {p} a year, which is no longer more than self-insuring to 100: adverse selection and charges eat all of the mortality credit.
:::

With the default settings (annuity buyers living 3 years longer, charges of 5%), the share of 400 simulations in which a pool of one thousand people runs short is {=ch7.short1000}. At the same price, a pool of one hundred gives {=ch7.short100}, and a pool of ten {=ch7.short10}. At the fair price with no margin, a pool of one thousand still runs short in {=ch7.short1000fair} of the simulations. With more people, individual lifespan luck averages out, as with the uncorrelated risks in [[diversification#step1|diversification]]. But what cancels is the deviation, not the direction: with no margin, there is no cushion.

In 1965 Yaari showed that in a world with no bequest motive, where annuities are sold at fair prices, a rational person would convert all retirement savings into annuities. Few people do this in practice; economists call it the "annuity puzzle". The two points above are part of the answer. Other explanations include wanting to leave bequests, the liquidity needed for large medical bills, the fact that a national pension is itself an annuity, and trust in the insurer. This essay does not assess any annuity product.

The model's limits: the interest rate is fixed, there is no inflation risk (real annuities are mostly nominal; see chapter 3), and insurers never fail. Mortality is a single curve, with no account of systematic longevity risk from life expectancy rising across the whole population, which is the part insurers find hardest to diversify. {.take}

## Pensions, replacement rates and the three pillars {#ch8}

::: strings
toc: Replacement rates and three pillars
:::

Retirement income usually comes from three places: a national basic pension, an employer or sector occupational pension, and personal savings. The share of pre-retirement income that these add up to is the replacement rate. The more the other sources replace, the less the individual needs to save, but each source carries its own risks. {.law}

How a national pay-as-you-go pension balances its books is covered in [[can-a-country-go-bankrupt#ch6|Can a Country Go Bankrupt?, chapter 6]]: contribution rate = replacement rate × dependency ratio. How raising the retirement age changes both sides of this product is in [[can-a-country-go-bankrupt#ch7|chapter 7]]. From the individual's side only: a national pension paid monthly until death is itself the kind of annuity described in chapter 7, and it usually adjusts with wages or prices, which is hard for an individual to buy on their own.

::: diagram dg-pillars keys=dg.pillars
cap: Figure 6. The three pillars of retirement income (schematic). Pillar one is the national basic pension, mostly pay-as-you-go; pillar two is the employer or sector occupational pension; pillar three is voluntary personal saving. Names, proportions and rules differ between countries.
aria: Schematic: three columns hold up retirement income, namely the national basic pension, occupational pension and personal savings, each with its main risk written below
p1: National pension
p1r: Policy, demography
p2: Occupational pension
p2r: Employer, markets
p3: Personal savings
p3r: Your own choices
roof: Retirement income
:::

Add a pension to the ledger in chapter 1. In retirement, each year income p is received from outside (here p is the external replacement rate), and the individual only needs to cover the gap between spending and that income. The equation becomes s · FV = (1 − s − p) · PV, so s = (1 − p) · PV ÷ (FV + PV).

::: lab ch8-model
model.title: Pension replacement rate and personal saving rate
model.how: Drag the external pension's replacement rate, the real return and the years of retirement. The curve is the personal saving rate needed as the replacement rate changes; the dot is the current setting.
ctl.p: Pension replacement rate p
ctl.r: Real annual return
ctl.nr: Retirement years
cv.x: Pension replacement rate →
cv.y: ↑ Personal saving rate needed
cv.aria: Straight-line chart: the personal saving rate needed falls in a straight line as the pension replacement rate rises
leg.s: Personal saving rate
read.s: Personal saving rate needed
read.gap: Topped up each year in retirement (share of income)
read.s0: With no pension
say.ok: Replacement rate {p}: you must save {s} of income, and in retirement top up {g} of income each year from your own savings.
say.full: Replacement rate {p}: the pension already covers spending, so the model needs no personal saving; but that depends on whether the pension is paid as promised and adjusts for prices.
:::

With 40 working years, 30 years of retirement and a 2% real return: without a pension you need to save {=ch8.s0}; with a 40% replacement rate this drops to {=ch8.s40}, and at 60% to {=ch8.s60}. In this model, each 10 points of extra replacement cuts the saving rate by about {=ch8.step} points.

But this straight line hides three different risks. The national pension depends on policy and demographics (pillar one); the occupational pension depends on employers and markets (pillar two); personal savings depend on your own decisions and on all the uncertainties of chapters 4–7 (pillar three). Replacement rates differ widely between countries. The OECD's *Pensions at a Glance*, published every two years, compares countries on a common basis. China's personal pension scheme has been rolled out nationwide since 15 December 2024; it belongs to pillar three (chapter 11). The specific contribution and payout rules vary by country, region and person, and this essay does not calculate them.

The model's limits: the replacement rate is fixed, paid in full and on time, and adjusted for prices; income is fixed. "Replacement rate" has gross and net versions, and is measured against either an individual's wages or average wages. Align the basis before comparing numbers from different sources. {.take}

## Emergency funds: insurance you give yourself {#ch9}

::: strings
toc: Emergency fund
:::

An emergency fund is insurance you buy yourself: low-return cash, held so that when something goes wrong you do not have to borrow at high cost or sell assets cheaply. Its benefit rises with the amount, at a diminishing rate; its cost rises in a straight line. {.law}

Suppose that in a given year there is a probability q of losing income, that unemployment lasts on average μ months, and that the duration follows an exponential distribution (every month the chance of finding work is the same). If you hold B months of spending, the probability that unemployment lasts longer than B is

P(duration > B) = e<sup>−B/μ</sup>    expected months per year without usable cash = q · μ · e<sup>−B/μ</sup> {#eq .formula}

Each extra month held multiplies this probability by the same factor, e<sup>−1/μ</sup>: with μ = 4 months, each extra month cuts the probability only to {=ch9.step} of its previous level. The cost of holding cash is the return forgone, B × δ per year, where δ is the return gap between cash and long-term investments.

::: lab ch9-model
model.title: How many months of emergency cash
model.how: Drag the emergency fund in months B, the average unemployment duration μ, the yearly probability of unemployment q, and k, the cost of each month without usable cash (in months of spending: high-interest borrowing, selling assets cheaply, or losses from cutting essential spending). The return gap between cash and investments, δ, is fixed at 3%. The gold curve is the expected shortfall cost, the cyan line is the cost of holding cash, and the white line is their sum.
ctl.b: Emergency fund B
ctl.mu: Average unemployment duration μ
ctl.q: Yearly unemployment probability q
ctl.k: Cost per month of shortfall k
cv.x: Emergency fund (months of spending) →
cv.y: ↑ Expected yearly cost (months of spending)
cv.aria: Line chart: the expected shortfall cost falls exponentially as the fund grows, the holding cost rises in a straight line, and their sum has a minimum
leg.g: Expected shortfall cost
leg.h: Cost of holding
leg.t: Total
read.p: Unemployment outlasts the fund
read.u: Expected shortfall per year (months)
read.h: Cost of holding per year (months)
read.b: B with the lowest total
say.in: Holding {b}: once unemployment starts, there is a {p} chance it outlasts the cash. Under these assumptions, the lowest total cost is near {bs}.
say.none: Under these assumptions the shortfall cost is below the cost of holding cash, so the model's minimum is at 0. This only means k is small in these assumptions; it does not mean no cash is needed.
:::

The default is q = 10%, μ = 4 months, k = 1 and δ = 3%. Holding 3 months, once unemployment starts there is a {=ch9.p3} chance it outlasts the cash before new work is found; holding 6 months brings this down to {=ch9.p6}, and 12 months to {=ch9.p12}. The B that minimises the total cost is μ · ln(k·q/δ), here {=ch9.bs} months. But this "optimum" depends almost entirely on k, a hard number to estimate: at k = 0.3 it is {=ch9.bsLo} months, and at k = 3 it is {=ch9.bsHi} months. The model cannot say "hold N months". What it can say is that the less stable the job (large q), the slower the search (large μ), and the higher the cost of running out (large k), the more this money is worth.

Put this in terms of [[expected-value#step1|expected value]]: the cost of holding is certain and paid every year; the shortfall cost is a large event with small probability. It is the same arithmetic as insurance, except that the premium is paid to yourself. The same logic applies to "repay the mortgage or save first": the return from early repayment is certain, but money put into a mortgage is hard to take back out (see [[where-a-mortgage-payment-goes#ch5|Where Does Your Mortgage Payment Actually Go?, chapter 5]]).

The model's limits: unemployment duration is exponential, happens at most once a year, and there is no unemployment insurance or family support; spending is fixed. Real "bad events" also include illness, accidents and family changes, each with its own probability and duration. {.take}

## What regular investing actually does {#ch10}

::: strings
toc: Regular investing
:::

Investing from a salary on a regular schedule happens because money arrives monthly to begin with; there is no choice between "lump sum or instalments" at that point. The real choice only arises when you already hold a sum. Investing in instalments has a lower average cost, but in a model where prices are expected to rise, its expected outcome is often worse than investing everything at once. Both statements are true. {.law}

**Averaging down the cost is an arithmetic problem.** Investing the same amount each period buys more units when prices are low and fewer when they are high. So the average cost per unit is the harmonic mean of the prices, which is always no higher than their arithmetic mean. Prices of 10, 5 and 10, with 100 invested each time, buy 10 + 20 + 10 = 40 units; the average cost is {=ch10.cost}, while the average of the three prices is {=ch10.avg}.

::: diagram dg-dca keys=dg.dca
cap: Figure 7. Three prices of 10, 5 and 10, with 100 invested each period: the low-price period buys the most units. The average cost is the harmonic mean, 7.5, below the arithmetic average price of 8.33 (drawn from this page's model).
aria: Schematic: a bar chart of three prices by period, with the units bought under each, and a comparison on the right of average cost and average price
price: Price
shares: Units bought
cost: Average cost
avg: Average price
:::

**But a lower cost does not mean a better outcome.** Take a lump sum invested at once, and compare it with the same money invested evenly over 12 months, with the unspent part held in cash, on the same random price paths. Assuming an arithmetic-average real return of 6% on the risky asset, 16% volatility, and 2% on cash, across {=ch10.trials} simulated paths: the lump sum leads in {=ch10.p} of them; the median ratio of the two outcomes after 12 months is {=ch10.med}; and 90% of paths fall between {=ch10.lo} and {=ch10.hi} (one simulation with a fixed seed). Investing in instalments holds less of the risky asset on average. So in a model where prices are expected to rise, what it gives up is the risk premium those months would have earned; what it buys is a narrower spread of outcomes and less regret if prices fall right after you invest.

::: lab ch10-model
model.title: Lump sum or instalments
model.how: Drag the risky asset's average real return, its volatility, and the number of months over which to invest in instalments. The histogram shows the distribution of the ratio "lump sum ÷ instalments" at the end of the instalment period; to the right of 1, the lump sum is ahead.
ctl.mu: Average real return
ctl.sig: Return volatility
ctl.n: Months in instalments
cv.x: Lump sum ÷ instalments →
cv.y: ↑ Share of paths
cv.aria: Histogram of the ratio of lump-sum to instalment outcomes, with 1 as the boundary
read.p: Lump sum ahead
read.med: Median ratio
read.range: 90% of paths in
say.up: Average return above cash: the lump sum is ahead in {p} of paths, but both tails are wide, from {lo} to {hi}.
say.flat: Average return no higher than cash: instalments no longer lose out, and the lump sum leads in only {p}.
:::

Bring the average return down to the level of cash and the lump sum no longer has the edge. Raise the volatility and both sides of the distribution widen, pushing the share in which the lump sum leads toward a half. The more months in instalments, the bigger the difference, because the spread of outcomes grows with [[random-walks#ch2|√t]] over time. So there is no "better" answer to this question. There is only how much expected return you trade for how much certainty, under the return assumptions you believe.

The model's limits: returns are lognormal and independent; there is no tax, no transaction cost, and no account of how a person reacts when at a loss (the fifth question in chapter 12). {.take}

## Where the frontier is (December 2026) {#ch11}

::: strings
toc: The frontier
:::

There is no agreed answer to "how much can safely be withdrawn each year". It depends on which country, which history and which portfolio, and on how large a failure probability is allowed. Recent research, extending the sample from the US to dozens of countries, has generally found the figure lower. {.law}

Below, the material is split into three kinds: facts and data that have been published and can be checked; readings placed in this essay's model; and estimates and disputes from researchers and institutions.

### Established: published data and facts {#h.est .sub3}

- <span class="tag h">Established</span> **Source of the "4% rule".** Bengen's "Determining Withdrawal Rates Using Historical Data", published in the *Journal of Financial Planning* in October 1994, used US data from 1926 and tested a retirement starting in each year since then. Its conclusion: withdraw 4% in the first year and adjust for inflation each year after, which in no past case exhausted a portfolio before year 33. He suggested a stock share as close to 75% as possible, and in no case less than 50%. It is the worst case for one country and one sample. {#e1}
- <span class="tag h">Established</span> **Swapping in other countries.** Pfau's "An International Perspective on Safe Withdrawal Rates", published in the same journal in December 2010, used 109 years of data (to 2008) from 17 developed countries. Over 30-year retirements, and even with each year's retiree given the fixed allocation that worked best in hindsight, a 4% real withdrawal rate never failed in only 4 of the 17. The lowest safe rate was 0.47% (Japan, retirement in 1940). This essay's reading: relying on the history of one market that has done well in hindsight carries a risk of [[numbers-lie#c3|survivorship bias]]. {#e2}
- <span class="tag h">Established</span> **Life tables.** US National Center for Health Statistics, *United States Life Tables, 2024* (National Vital Statistics Reports 75(5), 25 August 2026): of men aged 65, about 25.1% reach 90 and about 8.6% reach 95; of women, about 35.7% and 14.9% (computed by dividing survivor counts in the table). According to Xinhua's report of 2 December 2025, China's National Health Commission's *Statistical Bulletin on the Development of China's Health Care, 2024* gives average life expectancy for residents as 79.0 years. {#e3}
- <span class="tag h">Established</span> **Value for money of annuities.** Mitchell, Poterba, Warshawsky and Brown (1999), *American Economic Review* 89(5), estimated that the expected value of US individual annuities is 80 to 85 cents per dollar of premium for a randomly chosen person, and 90 to 94 cents for a randomly chosen annuity buyer. The gap between the two is adverse selection. {#e4}
- <span class="tag h">Established</span> **China's institutional change.** On 13 September 2024 the Standing Committee of the National People's Congress decided that from 1 January 2025 the statutory retirement age would rise over fifteen years, from 60 to 63 for men, and from 50 and 55 to 55 and 58 for women. From 1 January 2030, the minimum years of contribution for basic pension eligibility rise by six months a year, from 15 to 20 years. A notice from the Ministry of Human Resources and Social Security and four other departments (document no. 87, 2024) provides that the personal pension scheme is implemented nationwide from 15 December 2024. {#e5}
- <span class="tag h">Established</span> **Emergency savings.** Federal Reserve, *Economic Well-Being of U.S. Households in 2025* (13 May 2026): 63% of US adults could pay a $400 unexpected expense with cash or its equivalent, unchanged from the previous year. {#e6}
- <span class="tag h">Established</span> **Target-date funds.** A target-date fund allocates assets toward a set retirement year: the closer that year, the lower the share in stocks. This year-by-year declining path is called the "glide path". Vanguard's *How America Saves 2025* (data for 2024): among plan participants who could choose a target-date fund, 84% held one; 67% of participants used professionally managed allocations, most of them by holding everything in a single target-date or balanced fund, which 60% of all participants did. {#e7}

### Demonstrated: readings placed in this essay's model {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **Where the survival curve sits.** The chapter 6 Gompertz curve (m = 88, b = 10) gives {=ch6.s90} of 65-year-olds reaching 90 and {=ch6.s95} reaching 95. That falls between the 2024 US male and female curves, and at 95 it is close to the female curve. It is a demonstration only and represents no population. {#d1}
- <span class="tag m">Demonstrated</span> **How large adverse selection is.** In chapter 7, with annuity buyers living 3 years longer than the population, and before charges, the money's worth falls to {=ch7.sel}. That is of the same order as the gap Mitchell et al. measured between the two groups. {#d2}
- <span class="tag m">Demonstrated</span> **Average is not safe.** Under chapter 4's assumptions, when the average return equals the withdrawal rate, the share running out within 30 years is about {=ch4.p30}. This is not the same method as the "historical worst case", but it shows the same thing: when the withdrawal rate is close to the average return, failure is not rare. {#d3}

### Research and positions {#h.claim .sub3}

- <span class="tag l">Research estimate</span> **A wider sample, a lower rate.** Anarkulova, Cederburg, O'Doherty and Sias, in the *Journal of Pension Economics and Finance* 24(3) (published online 17 February 2025), estimated from asset-return data for 38 developed countries that a couple aged 65 who accept a 5% chance of ruin can draw only 2.31% a year. Their 2023 working-paper version reported that the 4% rule leads to ruin in 17.4% of simulation runs. The conclusion depends on their sampling method and portfolio assumptions; it is not final. {#c1}
- <span class="tag l">Institutional estimate</span> **A "safe starting rate" that changes each year.** Morningstar's annual report estimates it on 30 years, 90% success and fixed real spending. The 11 December 2024 edition gave 3.7% (down from 4.0% the year before); the 3 December 2025 edition gave 3.9% (Morningstar attributes the rise mainly to a change in how it estimates future returns). The number moves with the valuations, interest-rate assumptions and methods of the time, which itself shows it is a model output, not a constant. {#c2}
- <span class="tag l">Dispute</span> **The glide path of target-date funds.** Anarkulova, Cederburg and O'Doherty's paper *Beyond the Status Quo: A Critical Assessment of Lifecycle Investment Advice* (version dated 6 December 2024; American Economic Association 2025 annual meeting) argues in their simulations that holding all equities (one-third domestic, two-thirds international) beats target-date funds, and that target-date fund investors need to save 61% more before retirement to reach the same expected utility. Supporters of the glide path point to the sequence-of-returns risk in chapter 5 and to how investors behave in sharp falls. The question is unsettled, and this essay takes no side. {#c3}

The numbers in this chapter are the versions available as of 2 December 2026; sources are listed at the foot of the page. "Demonstrated" means only that a reading has been placed in this essay's toy model. It is not a forecast, and it recommends nothing for any person, product or rate. {.take}

## Five questions to ask of a retirement plan {#ch12}

::: strings
toc: Five questions to ask
:::

Any calculation that says "how much you need to save" or "how much you can draw" is the output of a model. When you read one, ask these five questions first. {.law}

{.qs}
- **Is it in real or nominal terms?** Have the return, the spending and the target all been adjusted for inflation (chapter 3)? {#q1}
- **Where does the return assumption come from?** Which country, which history, which portfolio, and is it net of charges (chapters 2 and 11)? {#q2}
- **Does it account for volatility and order?** A depletion year calculated with a fixed return becomes a distribution once returns fluctuate (chapters 4 and 5). {#q3}
- **How old does it plan to?** Planning to average life expectancy means roughly a 50% chance that the money runs out before the person does (chapters 6 and 7). {#q4}
- **What will you do in a bad year?** The model assumes you keep withdrawing every year without fail and never panic-sell. Real people spend less in bad years, and some sell at the bottom (chapters 5 and 10). {#q5}

Back to the opening question: low returns, a long life and bad years arriving early all matter, but in different ways. Low returns mean you must save more (chapters 1–2), though the saving rate is more within your own control than the return. Bad years arriving early are a risk hidden inside the average, visible only when money is drawn out (chapters 4–5). A long life is a risk one person cannot diversify but a group can share (chapters 6–7). Which of the three is most frightening depends on your assumptions, and all this essay can do is put each assumption on the table. {#sum .sum}

::: footer
**Sources.** 4% rule: Bengen, "Determining Withdrawal Rates Using Historical Data," *Journal of Financial Planning* (October 1994); Cooley, Hubbard and Walz, "Retirement Savings: Choosing a Withdrawal Rate That Is Sustainable," *AAII Journal* (February 1998). International sample: Pfau, "An International Perspective on Safe Withdrawal Rates: The Demise of the 4 Percent Rule?," *Journal of Financial Planning* (December 2010); Anarkulova, Cederburg, O'Doherty and Sias, "The Safe Withdrawal Rate: Evidence from a Broad Sample of Developed Markets," *Journal of Pension Economics and Finance* 24(3), 464–500 (online 17 February 2025). Morningstar, *The State of Retirement Income* and related articles (11 December 2024; 3 December 2025). Life expectancy: US National Center for Health Statistics, *United States Life Tables, 2024*, NVSR 75(5) (25 August 2026); China's National Health Commission, *Statistical Bulletin on the Development of China's Health Care, 2024* (reported by Xinhua, 2 December 2025). Annuities: Yaari, "Uncertain Lifetime, Life Insurance, and the Theory of the Consumer," *Review of Economic Studies* 32(2) (1965); Mitchell, Poterba, Warshawsky and Brown, "New Evidence on the Money's Worth of Individual Annuities," *American Economic Review* 89(5) (1999). Institutions: Standing Committee of the National People's Congress, decision on gradually raising the statutory retirement age (13 September 2024); Ministry of Human Resources and Social Security and four other departments, notice Ren She Bu Fa [2024] No. 87 (December 2024). Other: Federal Reserve, *Economic Well-Being of U.S. Households in 2025* (13 May 2026); Vanguard, *How America Saves 2025* (June 2025); Anarkulova, Cederburg and O'Doherty, *Beyond the Status Quo* (version dated 6 December 2024). Theory: Modigliani and Brumberg (1954), life-cycle hypothesis; Gompertz (1825), law of mortality.

**Models.** Chapters 1 and 8 are the lifetime budget with fixed income and spending; chapter 2 is savings accumulation from zero; chapter 4 is the depletion formula at fixed real spending, and a lognormal Monte Carlo; chapter 5 is one fixed set of assumed returns and its random permutations; chapters 6 and 7 are the Gompertz survival curve, actuarial annuity factors, and a simulation of an annuity pool of finite size; chapter 9 treats the length of a spell of unemployment as exponentially distributed; chapter 10 compares a lump sum with instalments on the same random paths. All of it is in models.js, and every number on the page is re-derived from the model by tests/models.cjs. This essay was written by an AI (Claude). It is not financial, insurance or investment advice. Tax and pension rules differ by country and by person, and the models do not calculate them.
:::
