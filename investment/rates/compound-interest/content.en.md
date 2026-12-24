---
lang: en
---

::: strings
back: ← Knowledge Index
category: Mathematical Foundations
stage: Senior High
langLabel: Language
navLabel: Step navigation
pageTitle: Compound Interest & Discounting · Time Is the Shape of Money
tagline: When interest earns interest, money grows by multiples; run it backwards and a future amount is worth less today, which is discounting.
docTitle: Compound Interest: Formula, Rule of 72 and Present Value
foot: "Written by Claude Code (claude-opus-5-5); the sections on regular saving and flat-rate loans come from the earlier lesson at this address, by Claude Sonnet."
:::

## At the same rate, where does compound interest’s extra money come from? {#step0 h2=s0t pre=1}

::: strings
nav0: "0 Interest on interest"
:::

::: html step0-1
s0k: "Step 0 · Where compound beats simple"
:::

The question for this step: with the same annual rate, why does **compound** interest end up so far ahead of **simple** interest, and where does the extra come from? Deposit $1,000 for n years at an annual rate r (each year’s interest as a share of the money). **Simple interest** pays on the original deposit only: after n years you have 1000 × (1 + r × n). **Compound interest** adds each year’s interest to the balance, so next year the interest earns interest too: after n years you have 1000 × (1 + r)ⁿ. Each bar is the balance at the end of a year, split into three layers: grey is the deposit, cyan is interest earned by the deposit (exactly the simple interest), and orange is interest earned by earlier interest. Everything compound has over simple sits in that orange layer. The white line is the simple-interest balance for comparison. Across is the year; up is the balance in dollars. {#s0e .explain}

::: html step0-2
c0a: "Bar chart of a compound balance year by year, split into deposit, interest on the deposit and interest on interest"
lgPrin: "Deposit"
lgOnP: "Interest on the deposit (= simple interest)"
lgOnI: "Interest on interest"
lgSimple: "Simple-interest balance"
rSlider: "Annual rate r"
nSlider: "Years on deposit, n"
play0: "Play year by year"
:::

What to try: keep r = 7% and n = 30 and press “Play year by year”; watch the orange layer grow from barely visible to the thickest one. Then drag n back to about 5: the orange is still thin and compound and simple are nearly the same. The difference needs time. Finally set n back to 30 and drag r from 7% to 14%: the rate only doubles, yet the orange layer after 30 years becomes about ten times as big. {#s0hint .hint i18n=text}

::: strings
c0title: "Balance at the end of each year ($)"
s0readout: "End of year {n} (r = {r}): compound balance {total}, simple balance {simple}. Interest totals {int}: {onP} earned by the deposit and {onI} earned by interest, which is {share} of all the interest. {prog}"
s0prog: "(playing: year {k}/{N})"
money: "${v}"
:::

## “8% a year, compounded monthly”: how much does the money really grow in a year? {#step1 h2=s1t pre=1}

::: strings
nav1: "1 How often"
:::

::: html step1-1
s1k: "Step 1 · How often interest is paid"
:::

The question for this step: with the same quoted annual rate r, does paying interest more often give you more money, and is there any limit? The **compounding frequency** m is how many times a year interest is added to the balance. Each time it pays r ÷ m, and it does so m times, so after a year you have (1 + r/m)ᵐ times the money. The **effective annual rate** is that multiple minus 1: what the money actually grows by in a year. A bigger m gives a bigger multiple, but the gains shrink, and the multiple approaches eʳ (e ≈ 2.718). Pushing m to infinity is called **continuous compounding**. In the top panel, across is the month within the year and up is the balance (deposit = 1): the cyan staircase steps up at each payment, and the white dashed curve is continuous compounding, eʳᵗ. In the bottom panel, across is the number of payments a year, m (log scale; the rightmost dot stands for continuous), and up is the effective annual rate; the orange dots are seven frequencies and the white dashed line is the ceiling eʳ − 1. Over t years the same thing happens m × t times, so a deposit P grows to **P × (1 + r/m)ᵐᵗ**, and its ceiling is P × eʳᵗ. For where this e comes from, see [[what-is-eulers-number#ch2|What Is Euler's Number (e)?, chapter 2]]. {#s1e .explain}

::: html step1-2
c1a: "Top: balance stepping up through one year. Bottom: effective annual rate against payments per year, approaching a ceiling"
lgPath: "Balance at the chosen frequency"
lgCont: "Continuous compounding (curve on top, ceiling below)"
lgFactor: "Effective rate at seven frequencies"
:::

What to try: keep r = 8% and click from “Yearly” through to “Continuous”. On top, the steps get finer and hug the white dashed curve; below, the orange dots keep rising but flatten out, so going from monthly to daily adds only a few hundredths of a percentage point. Then drag r to 20%: frequency now matters more, but there is still the same kind of ceiling, eʳ − 1. Last, move the years: the last line of the readout turns the frequency into money. {#s1hint .hint i18n=text}

::: strings
c1top: "Balance over one year (multiple) by month"
c1bot: "Effective annual rate against payments per year, m"
s1readout: "{freq} interest at r = {r}: after a year the money is {f} times as much, an effective annual rate of {ear}, {gain} percentage points more than paying once a year and {gap} points short of the continuous ceiling of {cap}."
tSlider1: "Years on deposit, t"
s1years: "$10,000, years on deposit: {t}. It becomes {A}. Yearly payment would give {A1}, a difference of {d}; continuous compounding would add {g} more."
underOne: "less than $1"
s1yearly: "$10,000 left for {t} years: {A}. Continuous compounding would add {g}."
s1cont: "$10,000 left for {t} years: {A}. That is the ceiling, {d} more than with yearly payment."
f1: "Yearly"
f2: "Half-yearly"
f4: "Quarterly"
f12: "Monthly"
f52: "Weekly"
f365: "Daily"
fInf: "Continuous"
:::

## How many years until money doubles, and how good is the rule of 72? {#step2 h2=s2t pre=1}

::: strings
nav2: "2 Rule of 72"
:::

::: html step2-1
s2k: "Step 2 · Doubling time"
:::

The question for this step: compounding at rate r, how many years until the balance doubles? Compounding multiplies the balance by the same number, (1 + r), every year, so it doubles again after every equal stretch of years. That stretch is the **doubling time** T. It satisfies (1 + r)ᵀ = 2, and taking logarithms gives T = ln 2 ÷ ln(1 + r) (ln is the logarithm to base e; it brings the exponent down, [[exponents-logarithms#step2|Exponents & logarithms, step 2: why a logarithm solves for an exponent]]). The **rule of 72** is a mental shortcut: T ≈ 72 ÷ the rate in percent, so 8% doubles in about 9 years. In the top panel, across is years and up is the balance as a multiple of the deposit. By default the vertical axis is **logarithmic**: each grid line up doubles the value, so compound growth becomes a straight line, and the orange dots mark each doubling. In the bottom panel, across is the rate and up is the rule’s **relative error** = estimate ÷ exact − 1; positive means the rule overstates the wait. The green band is ±2%. The same arithmetic is used to estimate the number of early Christians; see [[how-religions-spread#ch3|Major World Religions, chapter 3]]. {#s2e .explain}

::: html step2-2
c2a: "Top: balance growing over the years with each doubling marked. Bottom: the rule of 72’s relative error against the rate"
lgGrowth: "Balance (multiple)"
lgDoubles: "Each doubling"
lgErr: "Rule of 72 relative error (green band = ±2%)"
axLog: "Vertical: log (×2 per line)"
axLin: "Vertical: ordinary"
:::

What to try: on the log axis, drag r. The line gets steeper and the orange dots crowd together, but the gaps between neighbouring dots stay equal. Switch to the ordinary axis: the same curve bends upward ever more steeply, the first few doublings hug the floor, yet they are still equally spaced in time. Then look at the bottom panel: the rule of 72 is most accurate at middling rates. At very low rates it overstates the wait (positive error); at very high rates it understates it (negative error). {#s2hint .hint i18n=text}

::: html step2-3
quizPrompt: "Quick check: compounding at 9% a year, roughly how long until money becomes 4 times as much?"
quizA: "About 8 years"
quizB: "About 16 years"
quizC: "About 32 years"
check: "Check"
:::

::: strings
c2top: "Balance (multiple) over the years"
c2bot: "Rule of 72: relative error against the rate"
s2readout: "r = {r}: the exact doubling time is {T} years; the rule of 72 says {R} years, a relative error of {e}. Over 40 years the money doubles {k} times and ends at {g} times the deposit. For rates from {lo} to {hi} the rule is within ±2%."
correct: "Right. Four times is two doublings; 72 ÷ 9 = 8 years per doubling, so about 16 years. The exact answer is ln 4 ÷ ln 1.09 = {T4} years."
wrong: "Hint: four times is two doublings. Use the rule of 72 for one doubling, then double it."
:::

## What is $10,000 that arrives in 20 years worth today? {#step3 h2=s3t pre=1}

::: strings
nav3: "3 Discounting"
:::

::: html step3-1
s3k: "Step 3 · Discounting"
:::

The question for this step: what is money you will only receive later worth today? Run compounding backwards. If PV dollars deposited today at rate r for t years grow to exactly $10,000, then PV = 10000 ÷ (1 + r)ᵗ. That PV is the **present value**; converting future money into today’s money is **discounting**; and r here is the **discount rate**: the return you could reliably earn each year if you had the money now. 1 ÷ (1 + r)ᵗ is the **discount factor**: what $1 arriving in t years is worth today. Across is how many years you wait for the money; up is the present value of the $10,000. The grey dashed line is the $10,000 face amount, cyan is the present value at the current discount rate, and pink is the curve with the rate one percentage point higher. {#s3e .explain}

::: html step3-2
c3a: "Present value of $10,000 against years of waiting, at two discount rates"
lgPV: "Present value at discount rate r"
lgPV1: "Present value at one point higher"
lgF: "Face amount $10,000"
drSlider: "Discount rate r"
tSlider: "Years until you receive it, t"
:::

What to try: fix r and drag t from 0 to 40. The present value keeps falling, but by less each year (every extra year applies the same percentage discount to an ever smaller number). Then watch the “drop” percentage in the readout while you drag t from 5 to 40: it keeps growing. The same one-point rise takes a bigger share off distant money, which is why longer bonds are more sensitive to interest rates. {#s3hint .hint i18n=text}

::: strings
c3title: "Present value of $10,000 ($) against years of waiting"
tinyGap: "less than 0.001"
s3now: "r = {r}, t = 0 years: the money arrives today, so its present value is {pv}. With no wait, the discount rate makes no difference."
s3readout: "r = {r}, t = {t} years: present value {pv} (discount factor {df}). Check: deposit {pv} at {r} for {t} years and it grows back to exactly {F}. If the discount rate rises to {r1}, the present value falls to {pv1}, a drop of {drop}."
:::

## If you save the same amount every year, what share of the total is interest? {#step4 h2=s4t pre=1}

::: strings
nav4: "4 Every year"
:::

::: html step4-1
s4k: "Step 4 · The same amount every year"
:::

The question for this step: in long-run saving, does the money come mostly from what you put in or from interest? Deposit C at the end of every year at rate r. Each deposit grows for the years it has left, and after n years they add up to FV = C × [(1 + r)ⁿ − 1] ÷ r ([[sequences-series#step3|Sequences & series, step 3]] shows how such a sum is worked out). In each bar, cyan is everything paid in so far and orange is the interest. {#s4e .explain}

::: html step4-2
svAria: "Yearly bars: deposits so far in cyan, interest in orange"
svDep: "Paid in so far"
svInt: "Interest"
svC: "Deposit each year, C"
svN: "Number of years, n"
:::

What to try: at 5%, drag the years from 2 to 40. The orange part is thin for the first ten years and passes the cyan part in year 27. Then raise the rate to 8%: it now happens in year 18. The size of the yearly deposit changes the height of the bars but not that year. {#svhint .hint i18n=text}

Three prizes: is the biggest face value worth the most? {#pzt .sub tag=h3 i18n=text}

You may take one of three prizes, **$10,000 today**, **$1,000 at the end of each of the next 15 years**, or **$25,000 in 20 years**. Which is worth most? Their face values add up to $10,000, $15,000 and $25,000, but they arrive at different times, so you cannot compare them directly. Instead, discount every payment to today as in step 3 and add them up. Equal payments at the end of every year are called an **annuity**; its present value is the sum of a geometric sequence, with a ready-made formula: C × [1 − (1 + r)⁻ⁿ] ÷ r ([[sequences-series#step3|Sequences & series, step 3: summing a geometric sequence]]). The top panel shows each prize’s cash flows: across is the year, the hollow box is the face amount and the filled part is its present value. In the bottom panel, across is the discount rate r and up is each prize’s present value in dollars. {#pze .explain}

::: html step4-3
c4a: "Top: face amounts and present values of the three prizes by year. Bottom: each prize’s present value against the discount rate"
offerNow: "$10,000 today"
offerStream: "$1,000 a year for 15 years"
offerLater: "$25,000 in 20 years"
lgLead: "the lead changes"
lgNominal: "Face amount"
:::

What to try: start at r = 0. With no discount, the biggest face value, $25,000 in 20 years, wins. Raise r slowly: on top, the rightmost filled block shrinks fastest; below, the orange line falls fastest and is overtaken first by green, then by cyan. Which prize is best depends on the discount rate. If money in hand today could reliably earn 6%, the $10,000 now beats both of the others. {#pzhint .hint i18n=text}

::: strings
svTitle: "Savings at the end of each year ($)"
svReadout: "Deposit {c} at each year-end at r = {r} for {n} years: {fv} in all, of which {dep} was paid in and {int} is interest ({share})."
svCross: "At this rate the interest overtakes everything paid in during year {y}."
c4top: "Cash flows: face (hollow) and present value (filled), $"
c4bot: "Present value of each prize ($) against the discount rate"
pzreadout: "r = {r}: present values are {a} for $10,000 today, {b} for $1,000 a year and {c} for $25,000 in 20 years, so “{best}” is worth most now. Between 0 and 12%, the lead passes from “{f1}” to “{t1}” at r = {x1}, and from “{f2}” to “{t2}” at r = {x2}."
:::

## If every monthly payment is the same, why is the early money mostly interest? {#step5 h2=s5t pre=1}

::: strings
nav5: "5 A mortgage"
:::

::: html step5-1
s5k: "Step 5 · Reading a mortgage"
:::

The question for this step: with equal monthly payments, why does the loan barely shrink in the early years? Borrow L dollars at annual rate r, repaid monthly over n years with equal payments (the **monthly payment** M). Each month the payment first covers that month’s interest = balance still owed × r/12, and only what is left pays down the loan. At the start you owe the most, so interest is largest and little goes to the principal. As the balance falls, so does the interest, and more of each payment goes to principal. M is exactly the payment whose stream of present values adds up to L: M = L × i ÷ [1 − (1 + i)⁻ᴺ], with i = r/12 and N = 12n. It is step 4’s annuity formula used backwards. In the top panel each bar is one year of 12 payments: orange is interest paid, cyan is principal repaid. The bottom panel shows the balance still owed at the end of each year (white), with a dashed straight line for repaying the same amount of principal every year, for comparison. {#s5e .explain}

::: html step5-2
c5a: "Top: each year’s payments split into interest and principal. Bottom: year-end balance compared with a straight-line paydown"
lgInt: "Interest paid"
lgPrinPaid: "Principal repaid"
lgBal: "Year-end balance"
lgStraight: "Equal principal each year (comparison)"
LSlider: "Amount borrowed, L"
rLoanSlider: "Annual rate r"
ySlider: "Years to repay, n"
:::

What to try: at the default 30 years and 5%, the first year’s bar is mostly orange and the white line starts out almost flat, staying above the dashed line all the way. Cut the term to 10 years: the monthly payment goes up, but total interest falls sharply and the white line gets closer to straight. Then set the rate to 1%: the orange nearly vanishes and the white line almost sits on the dashed one. The slow paydown is entirely the work of interest. {#s5hint .hint i18n=text}

::: strings
c5top: "Paid each year ($): interest + principal"
c5bot: "Balance still owed at year end ($)"
s5readout: "Borrow {L} at {r} over {n} years: the monthly payment is {M}, you repay {total} in all, of which {int} is interest ({ratio} of the amount borrowed). Halfway through (after {half} years) you still owe {hb}, {hs} of the loan. {cross}"
s5cross: "Only from month {k} on does more of each payment go to principal than to interest."
s5crossFirst: "From the very first month, more of each payment goes to principal than to interest."
:::

Flat rate against compound interest: why a flat rate looks cheap {#s0h2 .sub tag=h3 i18n=text}

A **flat rate** on a loan charges interest on the full original amount for the whole term, even though you are paying the loan back. It is simple interest, so it cannot be compared directly with a normal loan rate: a normal rate applies only to what you still owe, so the interest shrinks as the balance does — the compounding rule of this page, run backwards — while a flat rate keeps charging on the original amount, which makes the same percentage much dearer. {#s0fa .explain}

::: html step0-3
fl1: "Borrow 10,000 for 3 years at a flat 5%: interest is 10,000 × 0.05 × 3 = 1,500, and 36 equal payments are 11,500/36 ≈ <b>319.44</b> a month."
fl2: "At 5% charged only on what you still owe, the payment is 299.71 a month and the interest comes to about 790."
fl3: "To arrive at 319.44 a month, the rate on what you still owe would have to be about <b>9.3%</b> a year, nearly twice the flat rate."
:::

So two loans with the same flat rate can still cost very different amounts; what is comparable between them is the annual percentage rate and the total repaid. The other side of the same sum, what a fixed stream of payments is worth, is on [[interest-rates-bonds#step2|Interest Rates & Bonds]]. {#s0fb .explain}

## One rule: read forwards it is growth, read backwards it is discounting {#step6 h2=s6t pre=1}

::: strings
nav6: "6 Wrap-up"
:::

::: html step6-1
s6k: "Step 6 · Wrap-up"
:::

::: html step6-2
s6fin: "The thread. <strong>Step 0</strong>: everything compound has over simple is interest on interest, and it needs time to grow. <strong>Step 1</strong>: paying interest more often raises the effective rate, but only up to eʳ − 1. <strong>Step 2</strong>: compounding doubles money every fixed number of years, T = ln 2 ÷ ln(1 + r), and the rule of 72 is good enough at middling rates. <strong>Step 3</strong>: discounting is compounding run backwards, and distant money is the most sensitive to the rate. <strong>Step 4</strong>: a yearly deposit turns into mostly interest only after many years; money at different dates must be turned into present values before you compare, and the winner depends on the discount rate. <strong>Step 5</strong>: a monthly payment is the annuity whose present value equals the loan; interest takes most of it early on, so principal falls slowly at first."
formula: "Compound: A = P(1 + r)ⁿ; Doubling: T = ln 2 ÷ ln(1 + r) ≈ 72 ÷ rate in %\nFrequency: (1 + r/m)ᵐ → eʳ\nDiscounting: PV = F ÷ (1 + r)ᵗ; Annuity: PV = C[1 − (1 + r)⁻ⁿ] ÷ r\nMonthly payment: M = L·i ÷ [1 − (1 + i)⁻ᴺ]"
boundary: "Scope: rates on this page never change, and there is no tax, no fees and no inflation; all amounts are examples. The discount rate is treated as a known number; in reality it depends on the return you can get and the risk you are willing to take. Loans assume equal monthly payments, with no early repayment, no variable rates and no fees. Nothing here is investment or borrowing advice."
linksTitle: "Where to go next"
lk1: "→ Exponents & logarithms, step 2: how a logarithm brings an exponent down"
lk2: "→ Sequences & series, step 3: geometric sums and their limits"
lk3: "→ Interest rates & bonds, step 3: why bond prices fall when rates rise"
lk4: "→ Fees & compounding, step 2: how time widens a small fee gap"
lk5: "→ Population growth: the same “multiply by a factor each period”"
lk6: "→ Where a mortgage payment goes: the loan of step 5 in detail"
:::
