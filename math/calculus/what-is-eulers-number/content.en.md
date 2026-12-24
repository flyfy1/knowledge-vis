---
lang: en
title: What Is Euler's Number (e)? From Compound Interest to Euler's Identity · A Hands-on Essay
desc: Euler's number e is about 2.71828. See where it comes from, what it is used for in interest, decay and the bell curve, and what Euler's identity really says.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.m: {v} million
:::

# What Is Euler's Number (e)? From Compound Interest to Euler's Identity {#hero}

::: strings
kicker: Mathematics · Calculus · A hands-on essay
:::

Why do interest, decay and turning in a circle<br>all hide the same number? {.sub}

**Euler's number, written e, is about {=e5}; its decimals never end and never repeat.** Start something at size 1 and let it grow so that its speed always equals its current size. After one unit of time, its size is e. Interest, bacteria, cooling tea and radioactive atoms all change, exactly or roughly, at a pace in proportion to how much is there, so e turns up whenever you work them out. Swap growing for shrinking and you get decay. Turn the direction of change by 90° and you get motion in a circle, which is Euler's formula. Chapters 1 to 5 cover what e is and how to calculate it. Chapters 6 to 9 show where it appears and why, Chapter 10 says what is still open, and Chapter 11 tells the history and ends with three questions for recognising e yourself. {.lead}

This essay was written by an AI. The model numbers are worked out live by the code on this page, with settings I chose and point out as we go. For the history and measurements I opened sources while writing; they are listed at the end. Where I have something only second-hand, the text or the list says so. You need to know what a power is, and a phone calculator with an xʸ key will help. Imaginary numbers are explained from scratch when we reach them. {.note}

## What is Euler's number, and what is e used for? {#ch1}

::: strings
toc: What e is and what it is used for
:::

e is a fixed number, about {=e5}. Whenever something changes at a pace in proportion to its own size, a power of e tells you how much there will be later. {.law}

A 100-gram lump of yeast is growing all the time, at a pace of 30% of its current weight per hour. How heavy is it after 4 hours? A first guess is 30% × 4 = 120%, giving {=ch1.simple} grams. That is too low, because the new yeast grows too. The correct sum is:

**100 × e<sup>0.3 × 4</sup> = 100 × e<sup>1.2</sup> ≈ 100 × {=ch1.yeast} = {=ch1.yeast100} grams**

Check it on your phone: type 2.71828, press xʸ, type 1.2, and you get about {=ch1.yeast}. Some calculators have an eˣ key that does it in one go. The small raised 1.2 is called the **exponent**. It is the pace, 0.3, times the time, 4. In general, if you start with A and the pace is r, then after a time t:

**amount now = A × e<sup>r × t</sup>**

Here A is the starting amount, r is the pace as a share of the current amount per unit of time (30% is written 0.3), and t is the time, in the same units as r. If r is negative, the amount shrinks. I made up the 0.3; real yeast runs short of sugar after a while and slows down. For powers themselves, see [[exponents-logarithms#step1|exponential functions]].

Growing and shrinking use this formula as it stands. The other three get to e less directly, but by the same route of multiplying many small steps together:

- **Growing**: uncrowded bacteria, or a balance that earns interest at every moment. Chapters 2 to 4. {#u1}
- **Shrinking**: caffeine in the body, radioactive atoms, the heat in a cup of tea. Chapter 7. {#u2}
- **Luck**: the chance that many small chances all miss. Chapter 6. {#u3}
- **Circles and waves**: alternating current, sound. Chapter 8. {#u4}
- **Spread of errors**: the bell curve. Chapter 9. {#u5}

::: diagram dg-doors keys=dg.doors
cap: Figure 1. A map of the essay. The white arrow is the amount there is now, and the coloured arrow is the way it is changing at this moment. In all three cases the size of the change is in proportion to the amount; only the direction differs. Arrow lengths are schematic.
aria: Three rows. In the first, the change points the same way as the amount, which grows as e to the t. In the second it points the opposite way, and the amount shrinks as e to the minus t. In the third it is at right angles, and the amount moves round a circle as e to the i t.
up: same direction
up2: more means faster gain
down: opposite direction
down2: less means slower loss
turn: at right angles
turn2: same size, just turning
:::

Three things sound like e and are not. The E in 3.2E5 on a calculator screen means “times 10 to the power 5”. **Euler's constant**, γ, is a different number, about 0.577. Fluid engineers also have an “Euler number”, which is unrelated to e.

The condition is in the first sentence: the pace must be in proportion to the amount. Putting 500 in a jar every month, or running a tap at a steady rate, does not qualify, and e does not come into it. {.take}

## How does compound interest lead to e? {#ch2}

::: strings
toc: From compound interest to e
:::

Put in 1 at 100% interest a year. The more often interest is paid, the more you have at the end of the year, but there is a ceiling, and the ceiling is e. {.law}

Imagine a bank that pays 100% a year, a rate chosen only to keep the sums easy. You deposit $1.

- Paid once, at the end of the year: 1 × (1 + 1) = ${=ch2.n1}. {#s1}
- Paid twice, 50% each time: 1 × (1 + 1/2)² = ${=ch2.n2}. The extra 25 cents is what the first half-year's interest earned in the second half. {#s2}
- Paid every quarter: (1 + 1/4)⁴ ≈ ${=ch2.n4}. {#s3}
- Paid every month: (1 + 1/12)¹² ≈ ${=ch2.n12}. {#s4}
- Paid every day: (1 + 1/365)³⁶⁵ ≈ ${=ch2.n365}. {#s5}

With n payments a year the result is **(1 + 1/n)ⁿ**. Going from one payment to two added 25 cents, while going from monthly to daily added only 10. The numbers climb more and more slowly towards e ≈ {=e5}. In mathematical language, e is the [[limits-epsilon#step4|limit]] of (1 + 1/n)ⁿ as n grows without end.

Why is there a ceiling? Multiply out (1 + 1/n)ⁿ and sort it into layers: the deposit gives 1, the interest gives 1, interest on interest gives less than 1/2, the next layer less than 1/6, the next less than 1/24. In 1690 Jacob Bernoulli gave a neat reason why this cannot run away. The terms 1/2, 1/6, 1/24 and so on are never bigger than 1/2, 1/4, 1/8 and so on, and those keep halving, so they add up to exactly 1. The total therefore stays below 1 + 1 + 1 = 3. The first three layers already make 2½. His conclusion: the borrower owes more than 2½ times the loan and less than 3 times.

::: diagram dg-bound keys=dg.bound
cap: Figure 2. Bernoulli's squeeze, drawn to scale. The upper bar shows the layers when interest is added at every moment. The lower bar halves each time from ½ on, and exactly fills the space up to 3. No piece above is bigger than the one below it, so e lies between 2½ and 3.
aria: Two segmented bars. The upper one is made of 1, 1, one half, one sixth and so on and ends at e. The lower one is made of 1, 1, one half, one quarter and so on and ends at 3.
a: the real layers: 1 + 1 + ½ + ⅙ + …
b: halving each time: 1 + 1 + ½ + ¼ + …
:::

Now push n very high and see what happens. The blue dots are what an ordinary calculator gives when you type (1 + 1/n)ⁿ straight in.

::: lab ch2-model
model.title: Cut the year into n parts
model.how: Press “Yearly”, “Monthly” and “Daily” and watch the steps in the first chart approach the dashed gold line. Then press “100 million”, “10^15” and “10^16” and watch the calculator's dots (blue) in the second chart leave the correct line (gold). Last, switch to a calculator that keeps only 10 digits.
btn.year: Yearly
btn.month: Monthly
btn.day: Daily
btn.e8: 100 million
btn.e15: 10^15
btn.e16: 10^16
ctl.n: Payments, n
ctl.calc: Digits kept
opt.d16: about 16
opt.d10: 10
cv1.aria: Balance through one year. The blue staircase is the balance with n payments, the gold curve is interest added at every moment, and a dashed line marks e.
cv1.x: one year →
cv2.aria: The horizontal axis is the number of payments from 1 to 10 to the 17, the vertical axis the balance at the end of the year. The gold line is the correct value. The blue dots from the calculator scatter at the right and finally drop to 1. A red ring marks the current n.
cv2.x: n: 1 to 10^17 →
read.exact: Correct (1 + 1/n)^n
read.gap: Still short of e by
read.calc: Typed straight in
tiny: under a ten-millionth
say.once: One payment turns $1 into $<em>{x}</em>. Nothing earns interest on interest yet.
say.few: With {n} payments, $1 becomes $<em>{x}</em>. Each step is a little taller than the last.
say.many: n = {n} gives {x}. By now the shortfall from e is close to e ÷ (2n) = {h}.
say.bad: The correct value is {x}, but the calculator says <em>{d}</em>. It dropped the last digits of 1 + 1/n when storing it, and raising to the power n magnified that slip.
:::

There is a handy estimate for how far you are from e: e ÷ (2n). At n = 365 it says {=ch2.half365}, and the true shortfall is {=ch2.gap365}. So each further correct decimal needs an n ten times as large, which is a slow way to get digits.

More surprising is that the calculator goes wrong when n is too big. Paying every second (n = 31,536,000) correctly gives {=ch2.nsec}, the same as e to seven decimals. Push on, using a machine that stores about 16 digits, and n = 10¹² gives {=ch2.d12}, 10¹⁵ gives {=ch2.d15}, and 10¹⁶ gives just {=ch2.d16}. The reason is simple. Writing 1 + 0.0000000000000001 takes 17 digits, so the machine stores 1, and 1 to any power is 1. At n = 10¹⁵ not everything is lost, but what gets stored is about 1.0000000000000011. The tiny part is some 11% too big, and the answer comes out as e<sup>1.11</sup> ≈ 3.035. The formula is fine; the digits were lost on the way. This page's “correct” values come from a method that never adds the tiny number to 1. Your phone may keep a different number of digits, and so go wrong at a different point.

With everyday rates e is still there. At 5% a year paid monthly, a year multiplies your money by (1 + 0.05/12)¹² ≈ {=ch2.m5}. The ceiling, with interest at every moment, is e<sup>0.05</sup> ≈ {=ch2.r5}. Going from monthly to every moment adds only about one part in ten thousand. For comparing ways of quoting interest, see [[compound-interest#step1|the page on compound interest]].

The 100% rate is there only to bring e into view; this is not a guide to choosing an account. Real contracts say how often interest is paid, and none of them literally pays at every moment. {.take}

## Why is e to the x special? Its slope equals its height {#ch3}

::: strings
toc: The curve whose slope is its height
:::

Every curve y = bˣ has a slope in proportion to its height, whatever the base b. Only with base e is the proportion exactly 1, so that slope and height are the same number. {.law}

Picture an odd hill. Where you stand 2 metres up, each metre forward lifts you 2 metres. Where you stand 10 metres up, each metre forward lifts you 10. The hill gets steeper as it rises, and the number for its steepness always matches the number for its height. The shape of that hill is y = eˣ.

You need not take my word for it: a calculator will find the base. Start with y = 2ˣ and ask how steep it is at x = 0. Take a small step of 0.001 to the right, and the height goes from 1 to 2<sup>0.001</sup> ≈ {=ch3.q2}. **Slope = rise ÷ step** ≈ 0.0006934 ÷ 0.001 = {=ch3.s2}. (The strict version of slope is the [[derivative#step1|derivative]], where the step shrinks away to nothing.) Try some other bases, all at x = 0:

- base 2: about {=ch3.s2} {#b1}
- base 2.7: about {=ch3.s27} {#b2}
- base 2.8: about {=ch3.s28} {#b3}
- base 3: about {=ch3.s3} {#b4}

2.7 is not quite enough and 2.8 is too much, so the base with slope exactly 1 lies between them. That base is e. Trying {=e3} gives about {=ch3.se}, and the small excess is there because a step of 0.001 is still not small enough.

Why does the same hold everywhere else on the curve? It comes from one rule for powers: 2<sup>x + h</sup> = 2ˣ × 2ʰ. Take a small step h to the right from any x:

**rise ÷ h = (2ˣ × 2ʰ − 2ˣ) ÷ h = 2ˣ × (2ʰ − 1) ÷ h**

The right-hand side has two parts. 2ˣ is the height where you stand, and (2ʰ − 1) ÷ h is the slope we measured at x = 0, which has no x in it. So slope ÷ height is the same number all along the curve: 0.693 for base 2, and 1 for base e.

::: lab ch3-model
model.title: Find e by hand
model.how: Drag the base until the last box, slope ÷ height, is as near 1.000 as you can get it. Then drag x and see whether it changes. The red bar shows how far back the tangent meets the ground. Finally set the small step to 0.5 and see how far off the measurement gets.
ctl.b: Base
ctl.x: Where to measure (x)
ctl.h: Small step
cv.aria: The gold curve is the base to the power x. The blue line runs in the direction measured over one small step, and the red bar is the distance from where that line meets the axis to the current position.
read.y: Height
read.s: Measured slope
read.r: Slope ÷ height
say.low: With base {b} the slope is only {r} times the height. The base needs to be larger.
say.high: With base {b} the slope is {r} times the height. The base is too large, or the small step is too big.
say.near: At base <em>{b}</em> the slope and the height are almost equal. Drag x: the ratio does not change.
say.coarse: The ratio has reached 1, but it was measured with a step of {h}. That is too coarse, so this base is too low. Switch to 0.001 and look again.
:::

Is this the same number as in the last chapter? Yes. Slope 1 at x = 0 means that e<sup>h</sup> ≈ 1 + h for small h. Put h = 1/n to get e<sup>1/n</sup> ≈ 1 + 1/n, then raise both sides to the power n: e ≈ (1 + 1/n)ⁿ. The bank that pays very often is climbing this hill. However much money there is, that is how fast it grows.

::: diagram dg-tangent keys=dg.tangent
cap: Figure 3. y = eˣ, drawn to scale. Draw the tangent at any point and it meets the axis exactly 1 unit to the left. Slope = height ÷ 1 = height. The figure shows x = 0 and x = 1.
aria: The curve e to the x. At x equals 0 the height is 1 and the tangent meets the axis at minus 1. At x equals 1 the height is e and the tangent meets the axis at 0.
a: slope = height
b: tangents land 1 unit to the left
base: each unit across is 1
:::

Other curves share the property, such as 2eˣ and 0.5eˣ. They only start from a different height. Starting from 1, eˣ is the only one. {.take}

## What is the natural logarithm (ln), and why “natural”? {#ch4}

::: strings
toc: Why the natural logarithm
:::

ln b is a time: start at 1, always grow at a speed equal to your size, and ln b is how long it takes to reach b. {.law}

A logarithm asks about powers in reverse, as in [[exponents-logarithms#step2|this step on logarithms]]. The logarithm to base e is written **ln** and called the **natural logarithm**. It answers “e to what power gives b?” So ln 2 ≈ {=ln2}, because e<sup>0.693</sup> ≈ {=ch4.chk}; ln e = 1; and ln 1 = 0. Calculators have an ln key. Their log key usually means base 10, but in many programming languages and advanced textbooks log means base e. To check, try log 10: if you get 1, the base is 10.

What is natural about it? Follow the rule of the hill from the last chapter: when the amount is x, the speed is also x. To grow by a tiny bit dx then takes a time of dx ÷ x. The whole time from 1 to b is the sum of all those slivers of 1/x, which is the [[integral#step1|area]] under the curve y = 1/x from 1 to b. So you can draw ln b.

::: diagram dg-area keys=dg.area
cap: Figure 4. The area under y = 1/x, drawn to scale. The piece from 1 to 2 (gold) and the piece from 2 to 4 (blue) are equal, and each is ln 2. Measured from 1 to e, the area is exactly 1.
aria: The curve y equals 1 over x. The areas from 1 to 2 and from 2 to 4 are both marked 0.693. A dashed green line marks e, where the total area is 1.
one: up to here = 1
note: every doubling takes the same time
:::

The two areas are equal because the gold piece, stretched to twice the width and squashed to half the height, covers the blue one exactly. Each doubling takes the same time, {=ln2}, wherever you start. That is how a logarithm turns multiplying into adding: ln 4 = ln 2 + ln 2. In his book of 1748 Euler says these logarithms are usually called natural or hyperbolic, because they give the area under a hyperbola, which is the kind of curve y = 1/x is.

With ln in hand, any change that multiplies by the same factor in equal times can be rewritten with e. For bacteria that double every hour:

**2ᵗ = e<sup>{=ln2} × t</sup>**, because 2 = e<sup>{=ln2}</sup>.

Tripling every hour is e<sup>{=ch4.ln3} t</sup>, and halving every hour is e<sup>{=ch4.lnhalf} t</sup>. So why bother? Base 2 or base 10 would give the same answers. The advantage of e is that the number in the exponent means something directly: it is the pace at this moment as a share of the current amount, the r of Chapter 1. From 2ᵗ you would have to work that out separately.

It is also useful in reverse. At a fixed pace r, doubling takes {=ln2} ÷ r. With r = 0.05 that is {=ch4.dbl5} units of time. This is for continuous growth; if interest is added only once a year the answer is slightly different, and the [[compound-interest#step2|rule of 72]] gives a shortcut and its error.

“All growth uses e” needs its condition. Either the pace is in proportion to the amount at every moment, or equal times bring equal factors; the two say the same thing. Growth by a steady amount does not qualify. A population short of space or food qualifies only at the start and then bends into an [[logistic-growth#step2|S-shaped curve]]. {.take}

## How is e calculated? 1 + 1 + 1/2 + 1/6 + … {#ch5}

::: strings
toc: How e is calculated
:::

Add 1, 1/1!, 1/2!, 1/3! and so on, and you get e. By 1/10!, seven decimals are already right. {.law}

When we multiplied out (1 + 1/n)ⁿ in Chapter 2, the layers were 1, 1, less than 1/2, less than 1/6 and less than 1/24. The larger n is, the closer each layer comes to its limit, so:

**e = 1 + 1/1! + 1/2! + 1/3! + 1/4! + …**

The exclamation mark is read **factorial**: 4! = 4 × 3 × 2 × 1 = 24. On a calculator this is easy, because each term is the previous one divided by the next whole number. Start with 1; divide by 1 to get 1, by 2 to get 0.5, by 3 to get 0.166667, by 4 to get 0.041667, by 5 to get 0.008333. The sum is {=ch5.p5}. Carry on up to dividing by 10 and it is {=ch5.p10}, which agrees with e in all seven decimals shown.

::: diagram dg-digits keys=dg.digits
cap: Figure 5. A race between two methods. Gold digits are already correct (cut off, not rounded), and the number on the right counts the correct decimals. The top half adds terms up to 1/k!; the bottom half uses correct values of (1 + 1/n)ⁿ.
aria: Table of digits. Adding up to 1 over 9 factorial gives six correct decimals, up to 12 factorial nine, and up to 15 factorial eleven. A thousand payments give two correct decimals, a million five, and a thousand million eight.
a: adding terms
b: n payments of interest
:::

Adding terms wins easily. Factorials grow so fast that later terms soon stop mattering: by 1/20!, {=ch5.dig20} decimals are correct. With interest payments, seven decimals alone would need about {=ch5.need} million payments. In his 1748 book Euler printed 23 decimals, 2.71828182845904523536028, and noted that even the last one was right.

The same method gives any power of e, if you multiply in the powers of x:

**eˣ = 1 + x + x²/2! + x³/3! + …**

Why is this right? Check it against “slope equals height”. The slope of x²/2 is x, the slope of x³/6 is x²/2, and in general the slope of each term is the term before it. Taking slopes moves the whole row along by one place and leaves it unchanged. For the full story, including how to bound the error and why negative x is awkward, see [[taylor-series#step4|the Taylor series page]].

Put x = −1 and you get a number we need in the next chapter: 1 − 1 + 1/2 − 1/6 + 1/24 − 1/120 = {=ch5.inv5}, and a few more terms bring it to 1/e ≈ {=ch5.inv5d}.

“Correct decimals” here are counted on digits cut off, not rounded. Adding terms also gets slow when x is large, and computers use improved methods for eˣ. {.take}

## The 37% rule: why does 1/e keep turning up in probability? {#ch6}

::: strings
toc: Where 37% comes from
:::

Split one chance into n small chances and take each of them once. The probability that all of them miss is (1 − 1/n)ⁿ, which is close to 1/e, about 37%. {.law}

A game drops a rare item with a chance of 1 in 100 per try. After 100 tries you should have it, surely? Each miss has a chance of 0.99, so a hundred misses in a row have a chance of 0.99¹⁰⁰ ≈ {=ch6.m100}. More than a third of players get nothing. Ten tries at 1 in 10 give 0.9¹⁰ ≈ {=ch6.m10}, and a thousand tries at 1 in 1,000 give {=ch6.m1000}. All of them are heading for 1/e ≈ {=inv4}.

This is the sum from Chapter 2 with one sign changed. (1 + 1/n)ⁿ approaches e, and (1 − 1/n)ⁿ approaches e<sup>−1</sup>, which is 1/e. It assumes that the tries do not affect one another, so the game has no guaranteed drop.

Waiting works the same way. Suppose calls arrive entirely at random, on average one every 10 minutes. Chop time into tiny slots, each with a tiny chance of a call, and a long run of misses becomes a negative power of e. The chance of still waiting after 10 minutes is about {=inv}, and after 20 minutes it is e<sup>−2</sup> ≈ {=ch6.w2}. The details and conditions are in [[poisson-process#step1|the Poisson process]].

### Letters and envelopes: every one wrong {#h.env .sub3}

You write n letters and n envelopes and pair them with your eyes shut. What is the chance that every letter is in the wrong envelope? With 4 letters there are 24 ways to do it, and in 9 of them everything is wrong: 9/24 = {=ch6.d4}.

::: diagram dg-letters keys=dg.letters
cap: Figure 6. All 24 ways to put 4 letters into 4 envelopes. The four digits in each box are the letters found in envelopes 1, 2, 3 and 4. In the 9 gold boxes no letter is in its own place.
aria: Twenty-four small boxes, each with an arrangement of the digits one to four. Nine are gold, meaning that no digit is in its own place.
note: 24 ways, 9 all wrong
:::

You might expect the chance to fall as letters are added, or to rise. It does neither, and barely moves: {=ch6.d5} for 5 letters, {=ch6.d10} for 10, and 1/e is {=ch6.e6}.

There is a rough reason and an exact one. Roughly, each letter has a 1/n chance of being right and there are n of them, so this is again n small chances all missing. The exact count goes back and forth:

- Begin by assuming everything is wrong: 1. {#d1}
- Take away the cases where some letter is right: n letters, each with chance 1/n, so take away 1. {#d2}
- Cases with two letters right were taken away twice, so put them back: n(n − 1)/2 pairs, each with chance 1/(n(n − 1)), so add 1/2. {#d3}
- Three letters right: take away 1/6. Four: add 1/24. And so on, up to n. {#d4}

The result is 1 − 1 + 1/2 − 1/6 + 1/24 − …, which is the 1/e from the end of the last chapter. The number of letters decides only where the sum stops, so it hardly affects the answer. For how to count arrangements like these, see [[counting-permutations#step1|permutations and combinations]].

::: lab ch6-model
model.title: Fill the envelopes with your eyes shut
model.how: 1,000 rounds are already done. Press “One round” to see a single result; a gold frame marks a letter in the right envelope. Then drag the number of letters from 2 to 12 and compare the share with none right. The blue lines are the calculated chances.
ctl.n: Letters
btn.one: One round
btn.many: 1,000 more
btn.zero: Clear
cv.aria: The top row shows the latest round, with correct letters framed in gold. Below is a histogram of how many letters were right. The gold bar is the share with none right, and blue lines mark the calculated values.
cv.x: letters in the right envelope
read.share: None right
read.exact: Calculated
read.mean: Right, on average
read.runs: Rounds
say.none: No rounds yet. Press “One round” to begin.
say.one: Rounds so far: {r}. Letters right in the latest: {f}. With so few rounds the share still jumps about.
say.many: In {r} rounds, <em>{p}%</em> had no letter right. The calculated chance is {x}%.
:::

Look at the box for the average number right: it stays near 1 however many letters there are. That is the other side of the same coin, n letters × 1/n = 1.

### The best choice: look at 37%, then leap {#h.pick .sub3}

The second example is usually called the **secretary problem**, or the 37% rule. You interview n people in random order. All you can say is who is best so far. You must accept or reject each person on the spot, and nobody rejected can be called back. How do you get the best chance of picking the very best one?

The best plan is to look at the first r people and take none of them, then take the first one after that who beats them all. If r is too small, your standard is too low. If r is too large, the best person has probably gone by.

::: lab ch6-pick
x.model.title: How many should you look at first?
x.model.how: Drag “Look at first” to wherever feels right and press “Try 2,000 times”. Then press “Best r” and see how far it is from the red 1/e line. Last, drag the number of people to 100, then go back to 3 and raise it slowly.
x.ctl.n: People
x.ctl.r: Look at first
x.btn.go: Try 2,000 times
x.btn.best: Best r
x.cv.aria: The horizontal axis is the share looked at first, the vertical axis the chance of picking the best. Gold dots are calculated, the green dot is the highest, the white ring is your choice, the blue dot is the simulated result, and a dashed red line marks 1/e.
x.cv.x: share looked at first →
x.best: look at {r}: {p}%
x.read.p: Chance of the best
x.read.sim: From trials
x.read.best: Best possible
x.say.zero: Taking the first person you see is the same as choosing at random: {p}%.
x.say.early: Leaping after {r} ({s}%) sets the standard too low. The chance is {p}%, and the best r is {b}.
x.say.late: After looking at {r} ({s}%), the best person has often gone. The chance is {p}%, and the best r is {b}.
x.say.best: Looking at <em>{r}</em> ({s}%) and then leaping gives a chance of {p}%. No other r does better.
:::

With 100 people it is best to look at {=ch6.b100} first, and you succeed {=ch6.p100}% of the time. Looking at 20 gives {=ch6.p100y}% and looking at 50 gives {=ch6.p100x}%, so being roughly right is nearly as good. Where does the share come from?

- The best person is in place j with chance 1/n, and j must be greater than r. {#k1}
- You are still waiting when they arrive only if the best of the first j − 1 people was among the first r. The chance of that is r/(j − 1). {#k2}
- Multiply for each j and add up: r/n × (1/r + 1/(r + 1) + … + 1/(n − 1)). {#k3}
- With many people, let x = r/n. The bracket is a row of slivers of 1/j, which is the area under 1/x from Chapter 4 and equals ln(1/x). So the chance of success is about x × ln(1/x). {#k4}

Try it on a calculator: x = 0.30 gives {=ch6.x3}, x = 0.368 gives {=ch6.xe}, and x = 0.45 gives {=ch6.x45}. The peak is at x = 1/e, where ln(1/x) = 1, so the chance of success is 1/e as well. I checked this answer and derivation against the statistician Thomas Ferguson's 1989 survey of the problem.

The conditions of the 37% rule are strict. You know how many candidates there are, they come in random order, there is no going back, and only the very best counts as a win, so second best is as bad as worst. Looking for a flat, a job or a partner seldom meets them, and 37% does not simply carry over. {.take}

## Cooling, caffeine and radioactive decay: why is it one equation? {#ch7}

::: strings
toc: Cooling, medicine and decay
:::

If the loss slows in exact proportion to what is left, then what is left is e<sup>−kt</sup>. Two measurements are enough to predict the rest. {.law}

A cup of tea at 90 °C stands in a room at 20 °C. After 10 minutes it is at 65 °C. How hot will it be after 30? What matters is how much hotter the tea is than the room: 70 degrees at first, and 45 after 10 minutes. Assume that it loses heat in proportion to that difference. Then the difference shrinks as e<sup>−kt</sup>, where k is the share lost per minute. Find k first:

- 45 = 70 × e<sup>−10k</sup>, so k = ln(70 ÷ 45) ÷ 10 ≈ {=ch7.k}. {#t1}
- Difference after 30 minutes: 70 × e<sup>−30 × 0.0442</sup> ≈ 18.6 degrees. {#t2}
- Add the room's 20 to get about {=ch7.tea} °C. {#t3}

You can do this without e: every 10 minutes multiplies the difference by 45/70, so three times gives 70 × (45/70)³ ≈ 18.6, the same answer. What e and ln add is that you can ask about any moment, not only multiples of 10 minutes.

Three things follow the same formula, and only what is shrinking and the value of k differ:

- **How much hotter the tea is than the room.** Here k depends on the cup, the draught and the lid. This is called Newton's law of cooling. It is very good in moving air and only approximate in still air; the lab below compares the two. {#e1}
- **Caffeine in the body.** The European Food Safety Authority (EFSA) says that in healthy adults half of it goes in about 4 hours on average, so k = {=ln2} ÷ 4 ≈ {=ch7.cafk} per hour. Of what is in the body at 3 in the afternoon, about {=ch7.caf}% is left at 11 at night. People differ a great deal: EFSA gives a range of 2 to 8 hours, which would leave anything from {=ch7.cafLo}% to {=ch7.cafHi}%. For what happens to caffeine in the body, see [[how-coffee-and-tea-extract#ch9|How Coffee and Tea Give Up Their Flavour, chapter 9]]. {#e2}
- **Iodine-131.** Half decays in 8.02 days, so k ≈ {=ch7.iodk} per day, and after 30 days {=ch7.iod}% is left. {#e3}

Why should the loss be in proportion? Atomic nuclei do not consult one another. Each has the same chance of decaying in the next second, so more nuclei means more decays per second; see [[how-a-reactor-stays-critical#ch1|decay and half-life]]. With medicines, the body clears many of them by removing a fixed share per hour; see [[body-in-balance#ch2|the half-life of a drug]].

The time to fall to a half is the **half-life**, equal to ln 2 ÷ k, or {=ln2}/k. The time to fall to 1/e is the **time constant**, equal to 1/k, which is {=ch7.life} half-lives. Engineers like the second one: after 1 time constant 37% is left, after 2 there is {=ch7.e2}%, and after 3 there is {=ch7.e3}%.

::: diagram dg-left keys=dg.left
cap: Figure 7. e<sup>−kt</sup>, drawn to scale. Red dots show the share left after 1, 2 and 3 time constants (1/k); each one is 37% of the one before. The blue dot is the half-life, at 0.69 of a time constant.
aria: A falling curve that starts at 100 per cent. At the half-life 50 per cent is left. After one, two and three time constants 37, 14 and 5 per cent are left.
x: time
half: blue: half-life, 0.69 ÷ k
:::

What if the rule does not hold? In the lab below the blue line is what really happens. You see only the first two readings, and the gold line is the prediction made from them with e.

::: lab ch7-model
model.title: Measure twice, predict the rest
model.how: Stay on “Proportional”, drag the second reading and see that the two lines coincide. Then switch to “Still air” and “Fixed amount” and compare the last two boxes. Time is counted in gaps between the two readings.
ctl.p: What really happens
opt.one: Proportional
opt.still: Still air
opt.zero: Fixed amount
ctl.q: Second reading
ctl.t: Predict at
gap: {v} gaps
cv.aria: The horizontal axis is time and the vertical axis the share left. The thick blue line is the real process, the thin gold line the exponential curve through the first two readings, and a dashed vertical line marks the moment to predict.
cv.x: time (gaps) →
read.k: k from the readings
read.half: Half-life from them
read.pred: Predicted left
read.real: Really left
say.one: The condition holds, so two readings are enough. After {t} gaps <em>{a}%</em> is left, predicted and real alike.
say.still: In still air, a hotter object loses heat faster than in proportion. The early readings make k look large, and later the cooling is slower than predicted: {a}% predicted, {b}% really left.
say.zero: The same amount goes in every gap, so nothing is left after {z} gaps. The e formula predicts {a}% after {t} gaps, and the truth is {b}%.
:::

With the default reading of 70%, the still-air case really has {=ch7.still}% left after 6 gaps, while the e formula predicts {=ch7.pred}%. The rule used there is that heat loss goes as the temperature difference to the power 1.25. A physics teaching site says experiments in still air follow it, while straight proportion works very well in a wind. “Fixed amount” resembles alcohol when the liver is working flat out, as in [[body-in-balance#ch3|why alcohol is different]]. It reaches zero after {=ch7.zero} gaps, whereas e<sup>−kt</sup> never quite does.

So test your data before you use e: is the share left the same over every equal stretch of time? The caffeine sum is arithmetic, not advice on what to drink before bed. Tea also loses heat by evaporation, so an open cup cools faster than this. {.take}

## Euler's formula and Euler's identity: what does e to an imaginary power mean? {#ch8}

::: strings
toc: Euler's formula and identity
:::

If the change is always at right angles to where you are, you neither grow nor shrink; you only turn. e<sup>iθ</sup> is where you get to from 1 after turning through the angle θ, and half a turn takes you to −1. {.law}

Whirl a ball on a string at a steady speed above your head. At every moment it moves at right angles to the string, and the string stays the same length, so it goes in a circle. Hold on to that picture: Euler's formula is a translation of it.

First translate “at right angles”. On the number line, multiplying by −1 turns you round by 180°. Is there a number that does so only after you multiply by it twice? There is: the **imaginary unit i**, defined by i × i = −1. Lay numbers out on a plane, with ordinary numbers across and multiples of i upward, and multiplying by i is [[complex-numbers#step3|a turn of 90°]]. A point a + bi is a across and b up.

Next translate “speed”. In Chapter 3 the rule for eˣ was “speed equals yourself”. Change it to **speed equals i times yourself**, and call the result e<sup>it</sup>. This step decides what the symbol shall mean; it is not something we have proved. Now see what follows from it. Starting from 1:

- Multiplying by i turns by 90° without changing the length. So the speed is always at right angles to the line from the centre to you, and you stay on a circle of radius 1. {#i1}
- The speed has the same length as you, which is 1. After a time t you have travelled an arc of length t. {#i2}
- On a circle of radius 1, arc length is the angle in [[trigonometry#step8|radians]]. So the angle you have turned through is exactly t. {#i3}

::: diagram dg-turn keys=dg.turn
cap: Figure 8. Start at 1 and always move at right angles (blue arrows), and you trace a circle of radius 1. An arc of length π is exactly half of it and ends at −1. Angles are true; arrow lengths are schematic.
aria: Unit circle with the upper half in gold from 1 through i to minus 1. Blue arrows at four places are at right angles to the radius.
top: blue: direction at this moment
note: gold arc has length π, from 1 to −1
:::

After a turn of θ, the point is cos θ across and sin θ up (see [[trigonometry#step1|the unit circle]]). That gives **Euler's formula**:

**e<sup>iθ</sup> = cos θ + i sin θ**

If that seems too quick, cut it into small steps as in Chapter 2. Split half a turn into n parts and multiply by (1 + iπ/n) each time: keep what you have, and add a little at right angles.

::: lab ch8-model
model.title: Walk round a circle in small steps
model.how: It opens with half a turn in 10 steps, and the blue path clearly drifts outside the circle. Raise the number of steps and watch the end settle on −1. Then drag “Grow or shrink” below 0 and the circle becomes an inward spiral.
btn.half: Half turn
btn.full: Full turn
btn.grow: Only grow
btn.spiral: Turn and shrink
ctl.b: Turn
ctl.a: Grow or shrink
ctl.n: Steps
angle: {d}° = {r}
cv.aria: A plane with a grey unit circle. The thick gold line is the exact path and the thin blue line the path made of small steps. The white dot is the start at 1, the gold ring the exact end, and the blue dot the end reached.
read.end: Reached
read.exact: Exact end
read.len: Distance from centre
read.gap: Off by
say.line: No turning, only movement along the line. This is the kind of growth in Chapters 2 and 7, cut into {n} parts; the exact value is {e}.
say.rough: {n} steps is too coarse. Each step runs along a tangent and strays a little outside the circle, so the distance from the centre is already {l}.
say.fine: With {n} steps the path is almost a circle. After {d}° the distance from the centre is <em>{l}</em>.
say.shrink: Turning and shrinking together. Exactly, the distance from the centre is multiplied by {e} while the direction turns by {d}°. A struck bell or a swing dies away like this.
say.grow: Turning and growing together; the distance from the centre is multiplied by {e}. The howl of a microphone near its loudspeaker begins like this.
:::

Ten steps end at {=ch8.a10} + {=ch8.b10}i, at a distance of {=ch8.len10} from the centre. A hundred steps end at {=ch8.a100} + {=ch8.b100}i and a thousand at {=ch8.a1000}. They are closing in on −1.

You can also check it with the sum from Chapter 5. Put x = iπ into the row for eˣ. In every even power the i's become 1 or −1, which gives the distance across:

**1 − π²/2! + π⁴/4! − π⁶/6! + π⁸/8! − …**

Add the terms one at a time on a calculator: 1, {=ch8.re2}, {=ch8.re4}, {=ch8.re6}, {=ch8.re8}, {=ch8.re10}, {=ch8.re12}. It swings widely at first and then settles on −1.

This is the famous **Euler's identity**:

**e<sup>iπ</sup> = −1, also written e<sup>iπ</sup> + 1 = 0**

**What it says**: turn half way round and you face the other way. Another half turn brings you back, so e<sup>2πi</sup> = 1.

**What it does not say**:

- It does not say “multiply e by itself iπ times”, which would mean nothing. Imaginary powers are a new definition, chosen so that “speed equals i times yourself” and the sum for eˣ both go on working. {#x1}
- The π is there because angles are measured in radians. It is not a separate coincidence. {#x2}
- It makes no prediction about the universe; it is a statement about turning. It puts e, i, π, 1 and 0 on one line because growth, rotation and circles are different faces of one rule. {#x3}

The useful part is Euler's formula itself. Anything that goes round or swings to and fro, such as alternating current, sound or radio waves, can be written as a turning e<sup>iθ</sup>, and to combine two turns you just add the exponents. The [[fourier#step5|Fourier transform]] is built on it.

There is no “imaginary electricity” in a real circuit. Engineers calculate with the turning arrow and at the end keep only its distance across. {.take}

## Why is e in the bell curve (normal distribution)? {#ch9}

::: strings
toc: Why e is in the bell curve
:::

The further from the middle, the harsher the discount on each further step. Multiply all the discounts together and you get e to minus the distance squared. {.law}

Toss a coin 100 times and exactly 50 heads is the most likely result. How likely is 60? Only {=ch9.r} times as likely as 50, or about one seventh. You can get that by multiplying, with no e at all:

- From 50 heads to 51, multiply the chance by 50/51 ≈ {=ch9.f1}. {#m1}
- From 51 to 52, multiply by 49/52; from 52 to 53, by 48/53. {#m2}
- Go on to 60, where the last discount is 41/60 ≈ {=ch9.f10}. The ten discounts multiply to {=ch9.r}. {#m3}

Where does e come in? The first few discounts are close to 1: about 1 − 1/50, 1 − 3/50, 1 − 5/50 and so on, with 1, 3, 5, 7 on top. From Chapter 3, 1 − h ≈ e<sup>−h</sup>, so multiplying the discounts means adding the exponents:

**e<sup>−(1 + 3 + 5 + … + 19)/50</sup> = e<sup>−100/50</sup> = e<sup>−2</sup> ≈ {=ch9.e2}**

That is close to the exact {=ch9.r}. The neat part is in the middle: the first 10 odd numbers add up to exactly 10² = 100. This is where the “distance squared” in the bell curve comes from. The discount deepens evenly with distance, and evenly growing amounts add up to a square.

::: diagram dg-bell keys=dg.bell
cap: Figure 9. The chance of each number of heads in 100 tosses, drawn to scale. Grey bars are exact. The blue line is the height of the middle bar times e<sup>−2d²/100</sup>, where d is the distance from 50. The red bar, at 60, is 0.136 times as high as the gold one.
aria: A bell-shaped bar chart centred on 50 with a blue curve running along the tops of the bars. The bar at 60 is marked 0.136.
x: number of heads
curve: blue: e to minus d squared
:::

For the general form, measure distance in **standard deviations**. The standard deviation says how far results typically fall from the average; for n coin tosses it is √n/2, so 5 for 100 tosses. 60 is 10 away from 50, which is x = 2 standard deviations:

**height = height in the middle × e<sup>−x²/2</sup>**

At x = 2 that is e<sup>−2</sup>, the same as before. The textbook formula has a further 1/√(2π) and the standard deviation in front. Their only job is to make all the chances add up to 1. They put the middle bar at {=ch9.topn}%, and the exact figure is {=ch9.top}%.

In 1733 Abraham de Moivre became the first to find this. He did not use the letter e, and wrote instead of the number whose hyperbolic logarithm is −2ll/n, where l is the distance from the middle and n the number of tosses. Put in l = 10 and n = 100, and it is −2.

This chapter covers only coins. For why sums of many small influences tend to this shape, see the [[central-limit-theorem#step5|central limit theorem]] and [[binomial-normal#step3|from binomial to normal]]. Not all data are bell-shaped: incomes, city sizes and video views have long tails. And the further you go from the middle, the larger the relative error of this approximation. {.take}

## Is e irrational or transcendental? And what about e + π? {#ch10}

::: strings
toc: Irrational, transcendental, unknown
:::

e is not a fraction, and it is not a solution of any polynomial equation with whole-number coefficients. Both were proved long ago. For e + π a proof was announced in December 2026, and it cannot yet be treated as settled. {.law}

Start with why e is not a fraction. The proof uses the sum from Chapter 5 and, as in Chapter 2, a comparison with a larger sum that is easy to add up. Suppose e = p/q, with p and q positive whole numbers.

- Multiply both sides of e = 1 + 1/1! + 1/2! + … by q!. The left side becomes p × (q − 1)!, a whole number. {#w1}
- On the right, every term from 1 to 1/q! also becomes a whole number. {#w2}
- What is left over is the tail, 1/(q + 1) + 1/((q + 1)(q + 2)) + …. A whole number minus whole numbers is a whole number, so the tail must be one too. {#w3}
- But the tail is smaller than 1/(q + 1) + 1/(q + 1)² + 1/(q + 1)³ + …, and that adds up to 1/q, which is at most 1. (Call the sum S. Each term is the one before divided by q + 1, so (q + 1) × S = 1 + S, and S = 1/q.) The tail is also greater than 0. {#w4}
- No whole number lies between 0 and 1. So e cannot be written as p/q. {#w5}

This short proof is usually credited to Joseph Fourier. Euler was earlier: in a paper written in 1737 and published in 1744 he reached the same conclusion by another road, writing e as an endless continued fraction. (I have both of these second-hand.) Compare it with [[real-number-line#step1|the proof that √2 is not a fraction]]: both begin with an assumption and run it into a wall. For continued fractions, see [[is-the-golden-ratio-real#ch2|the essay on the golden ratio]].

√2 is not a fraction, but it does solve the equation x² = 2. A **transcendental number** is harder to pin down: it solves no polynomial equation (one built from powers of x, such as x² or x³) of any degree with whole-number coefficients (not all zero). In 1873 Charles Hermite proved that e is transcendental (second-hand).

So is e + π ≈ {=ch10.sum} a fraction? What about e × π ≈ {=ch10.prod}? One thing is easy to prove: at least one of them is not. The numbers e and π are the two solutions of

**x² − (e + π) x + e × π = 0**

If the sum and the product were both fractions, multiplying through by their denominators would give an equation with whole-number coefficients that e solves, and a transcendental number cannot do that. Which of the two is not a fraction, or whether neither is, has long been an open question.

**The position on 24 December 2026.** On 12 December OpenAI posted a batch of manuscripts written by AI, and one of them claims a proof of **Schanuel's conjecture**. If it is right, no polynomial relation with whole-number coefficients (not all zero) links e and π, and so both e + π and e × π are transcendental. Published with the manuscript is a proof in the language Lean, which a computer can check line by line. Andrew Sutherland of MIT ran the checks independently. According to his page, updated on 19 December, all nine listed groups of statements passed, including the one about e and π; one supplementary check ran out of memory, and the same check with a different program passed. He also notes that whether the formal statements say what the papers claim is a separate question, which the checks do not settle.

Reports differ in tone. *Scientific American* wrote on 12 December that the proof had been verified, without saying by whom; *Quanta* wrote on 17 December only that OpenAI “seems to have proved” the conjecture. I found no peer-reviewed version, and no mathematician saying in public that they had read the manuscript through and checked it. So this essay treats it as a claim that has passed the computer's checks, and not as settled. One more thing you should know: the AI that wrote this essay is a model made by Anthropic, which is competing with OpenAI over proofs of this kind, and Sutherland's checks also used an Anthropic tool. By the time you read this, the position may have changed.

There is a plainer question too. Does each digit from 0 to 9 make up a tenth of e's decimals? People expect so, but I have seen no proof.

“Irrational” and “transcendental” describe how e relates to whole numbers and equations. They say nothing about its usefulness. For accounts, graphs and bridges, 2.71828 is plenty. {.take}

## Who discovered e, and why is it called e? {#ch11}

::: strings
toc: Who found it, who named it
:::

Nobody “discovered” e single-handed. It sat hidden in tables of logarithms, then turned up in a problem about interest, and in the end Euler gave it a letter and tied the threads together. {.law}

::: diagram dg-time keys=dg.time
cap: Figure 10. Some moments in the story of e. The spacing does not follow the calendar.
aria: Eight moments from 1618 to 2026: a table of logarithms, Bernoulli, Cotes, Euler's manuscript, irrationality, Euler's book, Hermite, and the manuscripts of 2026.
r1: a table of logs; e goes unnoticed
r2: Bernoulli: interest every moment
r3: Cotes: the circle, in logarithms
r4: Euler writes “e” (approx. date)
r5: Euler: e is not a fraction
r6: Euler's book: 23 decimals
r7: Hermite: e is transcendental
r8: claim on e and π, not refereed
:::

- **1618: in the table, unseen.** An appendix to Napier's work on logarithms lists some natural logarithms. It is unsigned and was almost certainly written by William Oughtred. Nobody said that these logarithms had a “base”. I have this from the MacTutor history site and not from the book. {#h1}
- **1690: a problem about interest.** On page 222 of the *Acta Eruditorum*, Jacob Bernoulli asked how much is owed at the end of a year if a proportional part of the interest is added to the loan at every moment. He wrote down the series 1 + 1 + 1/2 + 1/6 + …, showed that the answer lies between 2½ and 3 times the loan, and gave the number no name. Many books date this to 1683; what I have seen is a scan of the 1690 page. In the same year Leibniz used the letter b for the number in a letter to Huygens (second-hand). {#h2}
- **1714: turning.** Roger Cotes published a relation in logarithms that amounts to Euler's formula (second-hand). {#h3}
- **Late 1727 or early 1728: the letter e.** In a manuscript about test firings of a cannon, Euler, barely in his twenties, wrote that the number whose logarithm is 1 should be written e, about 2.7182817. It was not printed until 1862. He used e again in a letter to Goldbach on 25 November 1731, and his *Mechanica* of 1736 was its first appearance in a printed book (the letter is second-hand; for *Mechanica* I rely on the Euler Archive's catalogue). {#h4}
- **1748: the threads joined.** In Euler's *Introductio in analysin infinitorum* the same e is both the sum of the series and the base of the natural logarithms, and section 138 connects imaginary powers of e with sine and cosine. {#h5}

Why the letter e? Euler gave no reason. Some guess that it stands for “exponential”, others that a, b, c and d were already in common use. There is no evidence that he meant his own initial. One more correction: the historian Robin Wilson says that the line e<sup>iπ</sup> + 1 = 0 does not appear in any of Euler's publications. What Euler published was the more general formula (second-hand).

### Three questions to ask when you meet e {#h.ask .sub3}

- **What is changing, and what is its pace in proportion to?** If the answer is “its own current amount”, write e<sup>rt</sup>. If you cannot finish that sentence, leave e alone for now. {#q1}
- **What are the units of r?** “0.3 per hour” and “0.3 per day” are very different. ln 2 ÷ r is the time to double or halve, so use it to see whether your answer makes sense. {#q2}
- **How long will it hold?** Bacteria run out of room, tea reaches room temperature, a liver can be overwhelmed. Compare the ratios over equal stretches of time; when they change, the formula has reached its limit. {#q3}

Try them on the yeast from Chapter 1. The weight is changing, at a pace in proportion to the weight. r is 0.3 per hour, so it doubles in {=ln2} ÷ 0.3 ≈ 2.3 hours. And it holds until the sugar runs out. With all three answered, you can use e with confidence.

Back to the question at the start. Interest, decay and turning all hide e because they obey one rule: the change at this moment is a fixed multiple of what is there at this moment. If the multiple is positive, the thing grows; if it is negative, it shrinks; and if it is i, it turns. {#sum .sum}

::: footer
**Sources.** Opened while writing: Jacob Bernoulli, *Acta Eruditorum* 1690, page 222, in facsimile (in an article by Bill McCallum); Euler, *Introductio in analysin infinitorum*, 1748, chapters 7 and 8 (Ian Bruce's translation; section 122 also in facsimile); the Euler Archive entries for E15, E71 and E853; the English version of de Moivre's 1733 result (University of York); Ferguson, “Who Solved the Secretary Problem?”, *Statistical Science*, 1989; MacTutor's “The number e” and Jeff Miller's pages on the history of mathematical symbols; the US Environmental Protection Agency on iodine-131; the European Food Safety Authority's 2015 leaflet “EFSA explains risk assessment: Caffeine”; schoolphysics.co.uk on cooling; Andrew Sutherland's page of Lean checks (updated 19 December 2026), the manuscript and change log in OpenAI's mathematics repository, and reports in *Scientific American* (12 December 2026) and *Quanta* (17 December). English Wikipedia, on e, the irrationality of e, Euler's formula, Euler's identity, Newton's law of cooling and Schanuel's conjecture, is the source for Fourier's proof, what Euler proved in 1737, Cotes, Hermite, Wilson's remark and the conjecture about digits.

**Models.** Chapter 2: correct values are exp(n × ln(1 + 1/n)), with a logarithm that never adds the small number to 1; the calculator box is the browser's own double-precision power, and “10 digits” first rounds 1 + 1/n to 10 significant digits. Chapter 3: slope is (bˣ⁺ʰ − bˣ) ÷ h. Chapter 6: the random numbers have a fixed seed, so a reload gives the same results. Chapter 7: the amount left, y, obeys dy/dt = −k yᵖ with p equal to 1, 1.25 or 0, and k is set by the two readings. Chapter 8: start at 1 and multiply n times by 1 + (a + bi)/n. The tea, the yeast and the 100% rate are my own invented examples.

Written by Claude Code (claude-opus-5-6). Every figure and model was made for this page.
:::
