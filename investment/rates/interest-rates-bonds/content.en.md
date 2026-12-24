---
lang: en
---

::: strings
back: ← Knowledge Index
category: Investment
stage: Senior High
langLabel: Language
navLabel: Step navigation
foot: Educational demo: all numbers are fictional examples, not investment advice.
pageTitle: Interest Rates & Bonds · Why Do Bond Prices Fall When Rates Rise
tagline: A bond is not a dead IOU; its present value is recalculated every time rates move.
docTitle: Interest Rates & Bonds · Why Do Bond Prices Fall When Rates Rise
:::

## What future money does one bond actually correspond to? {#step0 h2=s0t pre=1}

::: strings
nav0: 0 A bond is a stream of cash
:::

::: html step0-1
s0step: "Step 0 · "
s0k: A bond is a stream of cash
:::

A bond is an IOU. Someone borrows your money today and promises to pay it back on fixed terms. The amount paid back at the end is the **principal**. Until then you get a yearly payment, the **coupon**: the coupon rate times the principal. The time left until the principal comes back is the **maturity**. Take a made-up bond with a principal of 1,000, a coupon rate of 5% and 5 years to run. It pays 50 in each of years 1 to 4, and 50 + 1,000 in year 5. Its price is what those payments are worth today, and the next step shows how to work that out. {#s0e .explain}

::: html step0-2
s0cv: The toy bond's future cash flows: 50 in years 1–4, 1,050 in year 5
:::

::: strings
s0ro: One bond = a stream of future cash: 50 a year, plus the 1,000 principal at maturity, 1,250 in total before discounting.
lblCoupon: Coupon
lblPrincipal: Principal
:::

## 1,000 that waits 5 years: what is it worth today? {#step1 h2=s1t pre=1}

::: strings
nav1: 1 Discounting: what future money is worth today
:::

::: html step1-1
s1step: "Step 1 · "
s1k: Discounting
:::

<b>This step answers: discounting is compounding run backwards.</b> Present value PV = FV / (1+r)ᵗ: take the compounding formula and run it in reverse, dividing future money by (1+r)ᵗ. The higher the rate and the longer the wait, the less it is worth today. Drag the rate and the years to see how the present value of 1,000 moves — this is the single building block of bond pricing. {#s1e .explain}

::: html step1-2
s1cv: The present value of 1,000 falling with years of waiting (at the chosen rate)
lblRate: Rate r (%)
lblYears: Years t
:::

::: strings
s1ro: 1,000 received after a wait of {t} yr is worth {pv} today at r = {r}%; the higher r and the longer t, the less it is worth today.
:::

## Drag the rate: how does the whole bond's present value move? {#step2 h2=s2t pre=1}

::: strings
nav2: 2 The rate slider and the bond's present-value curve
:::

::: html step2-1
s2step: "Step 2 · "
s2k: The rate slider
:::

<b>This step answers: when the rate rises, the bond’s present value falls.</b> Discount each payment of the step-0 stream (50 a year, 1,050 at maturity) and add them up, and you have the bond's present value. Drag the rate: the dot slides down the curve — at a higher rate every future payment is worth less today, so the sum is smaller. Note the point at 5%: the present value is exactly 1,000, because the coupon rate equals the rate. {#s2e .explain}

::: html step2-2
s2cv: The toy bond's present value against the rate
:::

::: strings
s2ro: At a rate of {r}%, this bond's present value is {pv} (a 5% coupon bond with principal 1,000 is worth exactly 1,000 when the rate is 5%).
lblBondPV: Bond present value
:::

## Rates rose. Why must an old bond fall in price? {#step3 h2=s3t pre=1}

::: strings
nav3: 3 Why inverse: new buyers demand the new rate
:::

::: html step3-1
s3step: "Step 3 · "
s3k: Why inverse
:::

<b>This step answers: because new buyers will only pay at the new rate.</b> Once rates reach 8%, new bonds pay 8% and sell for 1,000. The old bond pays only a 5% coupon: sold at 1,000 it would yield just 5%, and nobody would take it — so the old bond must fall until buying it yields 8% as well. Drag the new rate and see how far the old bond's price falls. {#s3e .explain}

::: html step3-2
s3cv: The price of a new bond (1,000) against the price of the old 5% bond
lblNewRate: New rate (%)
:::

::: strings
s3ro: "At a new rate of {r}%, the old bond (5% coupon) must fall to {p}: at that price its buyer earns {r}% a year as well. A new bond pays {g} more every year. Those 5 missing payments of {g} are worth {gap} today, exactly the amount the old bond has lost."
s3roUp: "At a new rate of {r}%, the old bond (5% coupon) rises to {p}: at that price its buyer earns only {r}% a year as well. It pays {g} more every year than a new bond. Those 5 extra payments of {g} are worth {gap} today, exactly the amount the old bond has gained."
s3roEq: "At a new rate of 5% the old bond and a new one pay the same, so both sell for 1,000."
lblOldBond: Old bond price
lblNewBond: New bond price
:::

Now you are the seller: what price will a buyer accept? {#s3h2 .sub tag=h3 i18n=text}

A buyer compares your old bond with a new one, equally safe and with the same five years to run, by its **yield to maturity**: the one yearly rate at which all the payments still to come are worth exactly the price paid. Move your asking price along the curve. Above the market price the buyer earns less than a new bond pays, so nobody buys; below it, buyers compete and bid the price up. Only one price leaves neither side a reason to move. {#s3ask .explain}

::: html step3-3
askCv: "Buyer’s yield to maturity against your asking price, with the new rate as a dashed line"
askLbl: "Your asking price"
askBtn: "Go to the market price"
:::

::: strings
askX: "asking price"
askY: "buyer’s yield to maturity"
askNew: "new bond: {r}%"
askRo: "At {p} the buyer earns {y}% a year; a new bond pays {r}%."
askCheap: "Better than a new bond: buyers bid the price up."
askDear: "Worse than a new bond: nobody buys at this price."
askSame: "The same as a new bond: this is the market price."
:::

## For the same 1% rise, why does a long bond fall further? {#step4 h2=s4t pre=1}

::: strings
nav4: 4 Longer means more sensitive
:::

::: html step4-1
s4step: "Step 4 · "
s4k: Longer means more sensitive
:::

<b>This step answers: the longer money must wait, the more it fears a rate change.</b> Compare two bonds: 2-year and 10-year, both 5% coupon and 1,000 principal. When rates rise by the same amount, the 10-year bond's biggest payment (the principal) waits 10 years, so discounting hits it hardest and it falls further. Drag the rate and watch the two present-value curves separate. {#s4e .explain}

::: html step4-2
s4cv: Present values of 2-year and 10-year bonds against the rate: the long one falls further
:::

::: strings
s4ro: At a rate of {r}%: the 2-year bond is worth {p2} ({d2}% against principal), the 10-year {p10} ({d10}%). The further the rate is from 5%, the more the long bond moves, up or down.
xYr: "years"
lblShort: 2-year
lblLong: 10-year
:::

What is duration? {#s4h2 .sub tag=h3 i18n=text}

Money from a bond arrives at different times. **Duration** is the average wait in years, with each payment counted by its share of the bond’s present value. Picture the payments as weights on a plank: duration is where the plank balances. It also tells you how sensitive the price is: when the rate rises by 1 percentage point, the price falls by about duration ÷ (1 + rate) percent. {#s4d .explain}

What to try: set the coupon to 0. Everything arrives on the last day, so duration equals the time to maturity. Raise the coupon and the balance point moves left, because more money arrives early. Then raise the rate and watch the outlines stay put while the filled bars shrink, the farthest one the most. {#s4dh .explain}

::: html step4-3
cv6A: "Payments of a bond as bars over the years, outline for the amount and filled for its present value, with the balance point marked"
c6L: "Coupon rate (%)"
n6L: "Years to maturity"
r6L: "Rate r (%)"
lg6a: "amount paid"
lg6b: "worth today"
lg6c: "duration: the balance point"
q6p: "A bond has 10 years left and a 5% coupon, and the rate is 5%. If the rate goes up to 6%, its price falls by 73.60. If the rate goes down to 4% instead, by how much does the price rise?"
q6a: "Less than 73.60"
q6b: "Exactly 73.60"
q6c: "More than 73.60"
q6k: "Check"
:::

::: strings
ro6: "Price {p}, duration {d} years. If the rate rises from {r}% to {r1}%, the price really changes by {x}%; the duration estimate is {e}%."
q6ok: "Right: it rises by 81.11. Discounting works in both directions, but the price curve bends, so it climbs faster than it falls."
q6no: "Look at the 10-year curve above: is it steeper to the left of 5% or to the right?"
:::

## Worked example: what is the bond worth at 8%? {#step6 h2=s6t}

::: strings
nav6: Price example, Q&A
:::

WORKED PRICE EXAMPLE {#s6k .step-kicker i18n=text}

Take the bond from step 0: principal 1,000, coupon 5%, five years to run. Market rates have risen from 5% to 8%. {#s6a .explain}

::: html step6-1
ex1: "Divide each coupon by 1.08 once for every year of waiting: 50/1.08 = 46.30, then 42.87, 39.69 and 36.75."
ex2: "The last payment is 1,050 after five years: 1,050/1.08⁵ = 714.61."
ex3: "Add them: 46.30 + 42.87 + 39.69 + 36.75 + 714.61 ≈ <b>880.22</b>."
ex4: "So the price falls by about 12%, although every payment stays the same."
:::

The same bond with other rates and maturities {#s6h .sub tag=h3 i18n=text}

::: html step6-2
prH1: "Market rate"
prH2: "2 years left"
prH3: "5 years left"
prH4: "10 years left"
pr1: "3%"
pr1a: "1,038.27"
pr1b: "1,091.59"
pr1c: "1,170.60"
pr2: "5%"
pr2a: "1,000.00"
pr2b: "1,000.00"
pr2c: "1,000.00"
pr3: "6%"
pr3a: "981.67"
pr3b: "957.88"
pr3c: "926.40"
pr4: "8%"
pr4a: "946.50"
pr4b: "880.22"
pr4c: "798.70"
:::

Do I lose money if I hold the bond to maturity? {#fq1 .sub tag=h3 i18n=text}

If the issuer pays in full, you still receive every coupon and the 1,000. The fall in price matters if you sell early. What you give up by holding is the higher rate that new bonds now pay. {#fa1 .explain}

What is the difference between coupon rate, current yield and yield to maturity? {#fq2 .sub tag=h3 i18n=text}

The coupon rate is fixed at 5% of the principal. Current yield is the coupon divided by today’s price: 50/880.22 ≈ 5.7%. Yield to maturity also counts the gain from 880.22 back to 1,000; here it is 8%. {#fa2 .explain}

What does it mean when a bond trades at a premium or a discount? {#fq3 .sub tag=h3 i18n=text}

At a premium the price is above the principal, because the coupon is higher than the market rate. At a discount it is below. In the table, the 3% row is at a premium and the 6% and 8% rows are at a discount. {#fa3 .explain}

Why do bonds with different maturities pay different rates? {#fq4 .sub tag=h3 i18n=text}

Because rates are set for each length of loan. [[what-the-yield-curve-says#ch3|What the yield curve says]] shows how to read them side by side. {#fa4 .explain}

Do prices rise as much as they fall? {#fq5 .sub tag=h3 i18n=text}

Not quite. Take the 5% bond with ten years left. If the market rate goes from 5% to 6%, its price falls by 73.60; if it goes from 5% to 4%, the price rises by 81.11. The curve in step 4 bends upward, so it is steeper on the side of low rates. {#fa5 .explain}

## Rates and bonds in three sentences {#step5 h2=s5t pre=1}

::: strings
nav5: 5 Summary
:::

::: html step5-1
s5step: "Step 5 · "
s5k: Summary
:::

<b>This step answers: when you hear “rates up, bonds down”, which three questions come first?</b> Ask: what is this bond's future cash? What is it worth discounted at the new rate? Does a longer maturity fall further? A bond price is not sentiment; it is future cash recalculated at the new rate. {#s5e .explain}

::: html step5-2
s5cv: The points of rates and bonds: discounting, the inverse move, duration intuition
recapTitle: Recap
recap1: A bond is a sequence of future cash flows; its price is each payment discounted and added up.
recap2: Rates up, price down: new buyers pay only at the new rate, so the old bond must fall until it yields the same.
recap3: Longer means more sensitive: the longer the principal must wait, the more discounting is hurt by a rate change.
modelTitle: Scope and limits of the model
modelText: Model: fixed coupons, principal repaid once at maturity, no default or tax; example bond 5% coupon, 1,000 principal; duration is a straight-line estimate, good only for small rate changes. This page explains mechanisms only and is not investment advice.
:::

Not investment advice: this page uses fictional examples only to explain how rates relate to bond prices; it recommends no specific bond and predicts no rate move. {#disclaimer .disclaimer i18n=text}

::: html step5-3
licH1: Source
licH2: Note
licR1a: Definitions and explanations
licR1b: Original to this site, rewritten from concept knowledge; no textbook text copied.
licR2a: Investor.gov term alignment
licR2b: Terms checked against Investor.gov only; no SEC endorsement is implied.
licR3a: OpenStax / Saylor / Khan Academy
licR3b: Textbook text not used; structure checked against concept lists only, zero sentences quoted.
licR4a: Wikidata
licR4b: Structured data only (items and properties); no article text quoted.
licR5a: Numbers
licR5b: All hand-set example numbers; no real quotes, companies or securities.
link0: → Compound Interest & Discounting: the full story of PV = FV/(1+r)ᵗ
link1: → Supply & Demand: how buy and sell willingness sets a price
linkSources: → Investment section sources & licences
:::

Page complete. {#done .readout .success i18n=text}
