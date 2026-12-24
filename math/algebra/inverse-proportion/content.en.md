---
lang: en
---

::: strings
back: ← Knowledge Index
category: Mathematical Foundations
stage: Junior High
langLabel: Language
navLabel: Step navigation
foot: Built with Claude Sonnet via Mini Claude Code · 由 Claude Sonnet（Mini Claude Code）构建
pageTitle: Inverse Proportion · One Up, One Down
tagline: A rectangle of fixed area gets shorter as it gets longer; two quantities with a constant product graph as a hyperbola that never touches the axes.
:::

## What does “inversely proportional” mean? {#step0 h2=s0t pre=1}

::: strings
nav0: 0 Fixed area
:::

::: html step0-1
s0step: "STEP 0 · "
s0k: FIXED AREA
:::

Two quantities are **inversely proportional** when their product stays the same. If one doubles, the other halves. In symbols, y ∝ 1/x, read “y is inversely proportional to x”, or **y = k/x**, where the constant k = x × y is not zero. {#s0a .explain}

::: html step0-3
foH1: ""
foH2: "Directly proportional"
foH3: "Inversely proportional"
fo1: "In symbols"
fo1a: "y ∝ x, y = kx"
fo1b: "y ∝ 1/x, y = k/x"
fo2: "What stays the same"
fo2a: "the ratio y ÷ x"
fo2b: "the product x × y"
fo3: "Double x"
fo3a: "y doubles"
fo3b: "y halves"
fo4: "Graph"
fo4a: "a straight line through (0, 0)"
fo4b: "a curve that never meets the axes"
fo5: "Example"
fo5a: "cost and number of tickets"
fo5b: "speed and time over a fixed distance"
:::

A rectangle of area 12: as the length grows, what happens to the width? {#s0h .sub tag=h3 i18n=text}

This step answers: when two quantities have a fixed product, what happens to one as the other grows? A rectangle’s **area** = length × width, and here it is fixed at 12. Drag the length: the width is worked out as 12 ÷ length, so a longer rectangle is lower, and the area stays at 12 squares. {#s0e .explain}

::: html step0-2
s0cv: A rectangle of fixed area: the length changes and the width follows
len0: Length L
:::

::: strings
s0ro: Length {L}, width = 12 ÷ {L} {eq} {W}; the area, length × width, is always 12.
:::

## If the length becomes m times as long, what happens to the width? {#step1 h2=s1t pre=1}

::: strings
nav1: 1 One up, one down
:::

::: html step1-1
s1step: "STEP 1 · "
s1k: ONE UP, ONE DOWN
:::

This step answers: if one quantity grows several times, what happens to the other? Start with length 2, width 6, area 12. Drag the multiplier m to multiply the length by m: since the area is fixed, the width must be divided by m. The orange bar is the length and the cyan bar the width; one grows while the other shrinks, and the product stays 12. {#s1e .explain}

::: html step1-2
s1cv: Multiply the length by m and the width is divided by m
mm: Multiplier m for the length
:::

::: strings
s1ro: Length 2 × {m} = {L}, width 6 ÷ {m} {eq} {W}; the product is still {A}.
:::

## Plot every (x, y): what shape is it? {#step2 h2=s2t pre=1}

::: strings
nav2: 2 Hyperbola
:::

::: html step2-1
s2step: "STEP 2 · "
s2k: HYPERBOLA
:::

This step answers: what does a fixed-product relation look like on a graph? An inverse proportion is y = k ÷ x (k is a nonzero constant; here positive). Its graph is a curve called a **hyperbola**. The orange point’s x and y are the rectangle’s length and width, and the shaded rectangle has area k. Drag x: the point slides along the curve, the shaded shape changes but its area does not; the curve hugs the axes ever closer without touching them. {#s2e .explain}

::: html step2-2
s2cv: The curve y = k/x and the shaded rectangle (area k)
kk: Constant k (the product)
xx: Value of x
:::

::: strings
s2ro: k = {k}, x = {x}: y = {k} ÷ {x} {eq} {y}; shaded area x × y = {A}.
s2roOff: (y is beyond 10, the top of the graph, so the point is off the picture.)
:::

What if k or x is negative? {#s2h2 .sub tag=h3 i18n=text}

The full hyperbola y = k/x has two separate branches. The axes divide the plane into four **quadrants** ([[coordinate-plane#step4|the signs in each]]), numbered I to IV anticlockwise from the top right. For k > 0 the branches lie in quadrants I and III; for k < 0, in II and IV. Move x through 0 and the point jumps from one branch to the other: nothing can be divided by 0, so the graph has a gap there. For why nothing can be divided by 0, see [[why-you-cannot-divide-by-zero#ch1|Why Can’t You Divide by Zero?, chapter 1]]. {#s2br .explain}

::: html step2-3
brAria: "Both branches of y = k/x, with the rectangle from the origin to the point"
brK: "Constant k (may be negative)"
:::

::: strings
brRo: "k = {k}, x = {x}: y = {k} ÷ {d} {eq} {y}, in quadrant {q}. The shaded area is {a}, the size of k without its sign."
brOff: "(The point is off the picture; the shading is cut at the edge.)"
brX0: "x = 0: {k} ÷ 0 has no value, so there is no point here. The two branches never join."
brZero: "k = 0: y is 0 whatever x is. Nothing falls as x grows, so this is not an inverse proportion."
:::

Does the curve ever touch the axis? Zoom out {#zmh .sub tag=h3 i18n=text}

This is y = 6/x. Move the slider to show more and more of the x axis. On the picture the curve soon lies on the axis. Read the value of y before you believe it. {#zmb .explain}

::: html step2-4
zmAlt: "The curve y = 6/x drawn over a longer and longer stretch of the x axis"
zmLab: "Right end of the x axis"
:::

::: strings
zmRo: "At x = {x}, y = 6 ÷ {x} = {y}, and x × y is still 6. On this picture that is {p} above the axis."
zmPx: "{n} pixels"
zmLt: "less than a tenth of a pixel"
:::

## How do we tell inverse from direct proportion at a glance? {#step3 h2=s3t pre=1}

::: strings
nav3: 3 Versus direct
:::

::: html step3-1
s3step: "STEP 3 · "
s3k: VERSUS DIRECT
:::

This step answers: how can we tell whether two quantities are directly or inversely proportional? In the direct case y = 2x, y ÷ x is always 2 (the **ratio** is constant); in the inverse case y = 12 ÷ x, x × y is always 12 (the **product** is constant). The four bar groups below compute the ratio and the product at x = 1 to 6: the flat one tells you the relationship. {#s3e .explain}

::: html step3-2
s3cv: Direct and inverse proportion: ratio and product
tx: Pick an x
:::

::: strings
s3ro: x = {x}: direct y = {yd}, ratio {rd}, product {pd}; inverse y = {yi}, ratio {ri}, product {pi}.
dirRatio: Direct: y ÷ x
dirProd: Direct: x × y
invRatio: Inverse: y ÷ x
invProd: Inverse: x × y
:::

Direct, inverse or neither? {#srh .sub tag=h3 i18n=text}

Pick a situation and look at its numbers. Decide what kind of relation it is, then compare the two rows of bars. {#srb .explain}

::: html step3-3
srAlt: "Bars for y ÷ x and for x × y at x = 1 to 6 in the chosen situation"
sr0: "Apples at 3 yuan each"
sr1: "A 120 km trip"
sr2: "Rectangle, perimeter 20 cm"
sr3: "Area of a square"
srD: "Direct"
srI: "Inverse"
srN: "Neither"
:::

::: strings
srR: "y ÷ x"
srP: "x × y"
srAsk: "{w} For x = 1, 2, 3, 4, 5, 6 the values are y = {ys}. Which kind is it?"
srw0: "x is the number of apples and y the price in yuan."
srw1: "x is the number of hours and y the speed in km/h that gets you there in that time."
srw2: "x is one side and y the other, in cm."
srw3: "x is the side in cm and y the area in cm²."
srYes: "Right. "
srNo: "Not this one. "
sra0: "y ÷ x is 3 every time, so this is direct proportion."
sra1: "x × y is 120 every time, so this is inverse proportion."
sra2: "One side grows while the other shrinks, but the products are 9, 16, 21, 24, 25 and 24. What stays the same is the sum, x + y = 10. Neither."
sra3: "Both grow together, but y ÷ x runs from 1 to 6 and x × y grows even faster. Neither."
:::

## With a fixed distance, are speed and time inversely proportional? {#step4 h2=s4t pre=1}

::: strings
nav4: 4 In real life
:::

::: html step4-1
s4step: "STEP 4 · "
s4k: IN REAL LIFE
:::

This step answers: which real quantities are inversely proportional? Whenever a “total” is fixed, the product of the two quantities is that total: for a 120 km trip, speed × time = 120; for a job of 60 person-days, people × days = 60. Choose a situation, drag the value, and watch the point. The number of people is always a whole number, so the third graph is a row of dots. In the second one the whole curve is drawn only to make the shape easy to see. {#s4e .explain}

::: html step4-2
s4cv: The inverse-proportion curve of a real situation
scTrip: A 120 km trip
scWork: A 60 person-day job
scFare: "120 yuan shared by a group"
val4: Value
:::

This holds only while the total is fixed: real roads have traffic and larger crews need coordinating, so reality is not exactly inverse. {#s4note .note i18n=text}

::: strings
s4roTrip: At {v} km/h, time needed in hours: {t}; speed × time = {p} (km).
s4roFare1: "1 person pays all {t} yuan; people × share = {p}."
s4roFare: "{v} people share 120 yuan: {t} yuan each; people × share = {p}."
s4roWork: With {v} people, days needed: {t}; people × days = {p} (person-days).
:::

## Worked examples and common questions {#step6 h2=s6t}

::: strings
nav6: Examples, Q&A
:::

EXAMPLES AND QUESTIONS {#s6k .step-kicker i18n=text}

Find the formula from one pair {#s6h1 .sub tag=h3 i18n=text}

::: html step6-1
ex1: "y is inversely proportional to x, and y = 8 when x = 3."
ex2: "The constant is k = 3 × 8 = 24, so y = 24/x."
ex3: "When x = 4, y = 24/4 = <b>6</b>. Check: 4 × 6 = 24."
:::

Fewer workers, more days {#s6h2 .sub tag=h3 i18n=text}

::: html step6-2
ex4: "Six people finish a job in 10 days, so the job is 6 × 10 = 60 person-days."
ex5: "At the same pace, four people need 60/4 = <b>15 days</b>."
:::

Is every “one goes up, the other goes down” an inverse proportion? {#fq1 .sub tag=h3 i18n=text}

No. In a rectangle with a fixed perimeter one side also shrinks as the other grows, but the product changes (step 3 lets you check). Only a constant product makes an inverse proportion. {#fa1 .explain}

What if y is inversely proportional to the square of x? {#fq2 .sub tag=h3 i18n=text}

Then y = k/x², and doubling x divides y by 4. The light reaching a page from a small lamp follows this rule: twice as far away, a quarter as bright. {#fa2 .explain}

Where does this turn up in science? {#fq3 .sub tag=h3 i18n=text}

At a fixed voltage, current is inversely proportional to resistance ([[ohms-law#step0|Ohm’s law]]). For a gas at a fixed temperature, pressure is inversely proportional to volume. {#fa3 .explain}

Can the graph be separate points instead of a curve? {#fq5 .sub tag=h3 i18n=text}

Yes. If 120 yuan is shared by n people, n can only be a whole number, so the graph is a row of points on the curve. With 7 people it does not even divide exactly: 120 ÷ 7 = 17.142…, so some pay 17.14 and some 17.15. {#fa5 .explain}

## Given one point, find another {#step5 h2=s5t pre=1}

::: strings
nav5: 5 Wrap-up
:::

::: html step5-1
s5step: "STEP 5 · "
s5k: WRAP-UP
:::

This step answers: knowing y is inversely proportional to x and one point, how do we find other points? Use the known point to get k = x × y, then y = k ÷ x. Each question gives a point (x₀, y₀) and asks for y at x = x₁. {#s5e .explain}

::: html step5-2
s5cv: The inverse curve through the given point
ans: Your answer y
check: Check
nextQ: Another question
recapTitle: Recap
recap1: Fixed product: when one grows several times, the other shrinks by the same factor.
recap2: The graph is the hyperbola y = k ÷ x, which never meets the axes.
recap3: Test: x × y constant means inverse; y ÷ x constant means direct.
modelTitle: Scope and limits of this model
modelText: Except in the graph with both branches in step 2, the page uses k > 0 and x > 0, because lengths, times and numbers of people are positive. In real life an inverse relation holds only while the total is fixed; not every “one up, one down” is strictly inverse.
linkArea: → Multiplication as Area: area = length × width, counted in squares
linkLin: → Linear Functions: another kind of change, the same amount each step
linkPar: → Quadratic Functions & the Parabola: a third common function graph
:::

Page complete. {#done .readout .success i18n=text}

::: strings
s5roAsk: Given ({x0}, {y0}), find y at x = {x1}. Start with k = {x0} × {y0}.
s5roOk: Correct: k = {k}, y = {k} ÷ {x1} = {y1}.
s5roNone: Type a number in the box first.
s5roNo: Not right: k = {x0} × {y0} = {k}, so y = {k} ÷ {x1} = {y1}. You entered {g}.
docTitle: "Inversely Proportional: Meaning, Formula and Examples"
:::
