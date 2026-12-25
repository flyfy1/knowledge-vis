---
lang: en
title: Standard Deviation vs Variance: What Spread Really Tells You · A Hands-on Essay
desc: How to calculate standard deviation step by step, how it differs from variance, and why you divide by n − 1. Type in your own numbers and see every step.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.min: {v} min
u.times: {v} times
u.pct: {v}%
:::

# Standard Deviation vs Variance: What Spread Really Tells You {#hero}

::: strings
kicker: Probability & Statistics · Descriptive Statistics · A hands-on essay
:::

Two sets of numbers share an average.<br>So how do they differ? {.sub}

**Standard deviation** says how far the numbers typically lie from their average. **Variance** is the standard deviation squared. They carry the same information, but standard deviation is in the same units as your data, so it is the one to read. Variance is the one that adds up when unrelated sources of variation are combined. To calculate one now, go to [[#ch2|chapter 2]] and type in your own numbers; it writes out every step. {.lead}

An AI wrote this essay. Unless I say otherwise the data are invented, to keep the sums easy; real data come with their source. You need adding, multiplying, dividing and square roots, nothing more. For the mean and the median themselves, see [[mean-median-mode]]. {.note}

## What does standard deviation mean? {#ch1}

::: strings
toc: What standard deviation means
:::

The average tells you where the centre is. The standard deviation tells you how far from it things usually are. Give only the average and you have told half the story. {.law}

Two bus lines stop outside your door. Over five days you note the wait: 9, 10, 10, 10 and 11 minutes for line A; 2, 5, 10, 15 and 18 for line B. Both average 10 minutes. With line A you can leave home to the minute. With line B you sometimes walk straight on, and sometimes stand there for 18.

::: diagram dg-buses keys=dg.buses
cap: Figure 1. Waits for the two lines (to scale, invented data). The upright line is the average; the bar runs one standard deviation to each side.
aria: Two rows of dots on an axis from 0 to 20 minutes. Line A's dots crowd between 9 and 11 and its bar is short. Line B's dots run from 2 to 18 and its bar reaches about 6.7 minutes each way. Both averages sit at 10.
a: Line A: SD about 0.7 min
b: Line B: SD about 6.7 min
mean: both average 10
x: wait (minutes)
:::

In standard deviations, line A comes to about {=ch1.a} minutes and line B to about {=ch1.b}. That is {=ch1.ratio} times as much, and the average shows none of it. The formula is:

s = √( Σ(xᵢ − x̄)² ÷ (n − 1) ) {#f .formula}

What each symbol means:

- **xᵢ** is number i in the list: x₁ is the first, x₂ the second. {#s1}
- **x̄** (“x bar”) is the average, or mean, of the numbers. {#s2}
- **xᵢ − x̄** is how far a number lies from the mean. It is called a **deviation** and can be negative. {#s3}
- **Σ** (a capital Greek sigma) means “add up everything that follows”. {#s4}
- **n** is how many numbers there are. Sometimes you divide by n − 1 and sometimes by n: chapter 2 says how to choose, chapter 5 says why. {#s5}
- **s** is the standard deviation. Before the square root is taken, the same quantity, s², is the variance. When your numbers are the whole group rather than a sample from it, the usual letter is σ (a small sigma). {#s6}

The name comes from the English statistician Karl Pearson. It is already in the printed abstract of a paper of his in 1893. In the full paper, in 1894, he noted that it was the same thing as Gauss's “mean error”. According to the word histories kept at the University of St Andrews, the idea was by then nearly a century old.

**Where this stops.** The standard deviation is a summary, and a summary always loses something. Two sets can share both their mean and their standard deviation and still look nothing alike; chapter 6 shows several. If you can draw the data, draw it first. {.take}

## How do you calculate standard deviation? {#ch2}

::: strings
toc: How to calculate it
:::

Find the mean, find each distance from it, square them, add them up, divide, take the square root. Six steps, and that is all of it. {.law}

For five days you note the hours you spend on your phone: 2, 4, 5, 6, 8.

1. **Find the mean.** (2 + 4 + 5 + 6 + 8) ÷ 5 = 5. {#w1}
2. **Subtract the mean from each number.** You get −3, −1, 0, 1, 3. These always add up to 0, which makes a handy check. {#w2}
3. **Square each one.** You get 9, 1, 0, 1, 9. {#w3}
4. **Add them up.** 9 + 1 + 0 + 1 + 9 = {=ch2.ss}. This is the **sum of squares**. {#w4}
5. **Divide, and you have the variance.** If the five days are a sample, and what you care about is your usual habit, divide by n − 1 = 4 and get {=ch2.vs}. If you care only about these five days, divide by n = 5 and get {=ch2.vp}. {#w5}
6. **Take the square root, and you have the standard deviation.** √5 ≈ {=ch2.ss1} hours, or √4 = {=ch2.sp} hours. {#w6}

In words: a usual day has about 5 hours of phone, and a typical day misses that by about 2.

Now use your own numbers. You can paste a whole column from a spreadsheet.

::: lab ch2-model
model.title: Standard deviation calculator, with every step
model.how: Type numbers separated by commas, spaces or new lines, with no commas for thousands. Then say whether they are a sample or the whole group, and watch the divisor in step 5 and the final answer change.
ctl.input: Your numbers
ctl.who: These numbers are
who.s: a sample
who.p: the whole group
btn.five: Five days of phone use
btn.busa: Bus line A
btn.busb: Bus line B
btn.typo: One typing error
btn.clear: Clear
cv.aria: A number line with a dot for each number, an upright line at the mean, and a bar one standard deviation to each side
cv.mean: mean
th.x: Number
th.d: Minus mean
th.q: Squared
st.mean: Step 1, the mean: {sum} ÷ {n} = <b>{mean}</b>
st.table: Steps 2 and 3, subtract the mean from each number, then square:
st.more: {k} more numbers are not listed here, but all are counted.
st.ss: Step 4, add the squares: <b>{ss}</b>
st.vs: Step 5, sample variance: {ss} ÷ ({n} − 1) = <b>{v}</b>
st.vp: Step 5, population variance: {ss} ÷ {n} = <b>{v}</b>
st.sd: Step 6, standard deviation: √{v} = <b>{sd}</b>
st.none: Step 5, sample variance: {ss} ÷ (1 − 1). The divisor is 0, so there is no answer.
msg.empty: No numbers yet. Type two or more to begin.
msg.allbad: I found no numbers. Use digits only, separated by commas, spaces or new lines, such as 2, 4, 5, 6, 8.
msg.bad: Not understood, so left out: {list}. Write plain numbers without units.
msg.comma: “{ex}” was split at the comma into separate numbers. If it is one number, take out the thousands comma and use “.” for the decimal point.
msg.cut: Only the first {k} numbers are used.
msg.ok: Numbers read: {n}.
read.mean: Mean
read.sdS: Sample SD (STDEV.S)
read.sdP: Population SD (STDEV.P)
read.med: Median
read.mad: Spread around the median (chapter 10)
read.z: Farthest number, in SDs from the mean
say.s: Mean {mean}, standard deviation <em>{sd}</em>. A typical number lies about that far from the mean.
say.one: One number cannot show any spread. The sample standard deviation is undefined; a spreadsheet answers <em>#DIV/0!</em>.
say.oneP: There is one number, and it is the whole group, so the standard deviation is <em>0</em>.
say.zero: All the numbers are equal, so the standard deviation is <em>0</em>: no spread at all.
say.none: Waiting for your numbers.
:::

In Excel, use `=STDEV.S(A1:A5)` for a sample and `=STDEV.P(A1:A5)` for a whole group; for the variance, `VAR.S` and `VAR.P`. S stands for sample and P for population, the statistician's word for the whole group. In Google Sheets, `STDEV` treats the numbers as a sample and `STDEVP` as a population. The wrong function gives no warning, only a slightly different number.

How do you choose? Ask yourself: **am I talking about these numbers, or about a larger group behind them?** If you hold the marks of all 40 pupils in a class and mean only that class, use P. If the 40 stand in for every pupil in the city, use S. If in doubt use S. With many numbers it hardly matters: at 100 the two differ by {=ch2.gap100}%.

**Where this stops.** By hand, keep a few extra digits when the mean does not come out even, and round only at the end. Some textbooks give a “shortcut formula” that adds up the squares of the numbers and subtracts at the end. On a computer it loses digits when the numbers are large and close together, for the reason given in [[how-a-cpu-does-math#ch5|chapter 5 of “How a CPU Does Math”]]. The calculator above does not use it. {.take}

## Why square the differences? {#ch3}

::: strings
toc: Why square the differences
:::

There is more than one way to measure spread. Squaring won not because it is the only right way, but because it belongs with the mean, and because the squares of unrelated errors can be added. {.law}

The first measure that comes to mind is the **range**: the largest number minus the smallest. You can see it at a glance, but it uses only two numbers and knows nothing about the rest. It also tends to grow with the amount of data, because the more you collect, the likelier an extreme one becomes.

The second idea is to average the deviations. But the pluses and minuses cancel, and they always add up to 0. Dropping the minus signs fixes that: take each distance as positive, then average. This is the **mean absolute deviation**. For the five days of phone use it is (3 + 1 + 0 + 1 + 3) ÷ 5 = {=ch3.aad} hours. It is a perfectly sensible ruler, and easier to explain than the standard deviation.

The third idea is to square, which also removes the minus signs. The price is that distant numbers weigh a great deal: twice as far counts 4 times, ten times as far counts 100 times.

So why does nearly everyone square? The model shows the first reason. Forget the mean for a moment. Pick any point, and ask how far the five numbers are from it in total.

::: lab ch3-model
model.title: Measured from which point is the total smallest?
model.how: The five numbers are 1, 2, 3, 4 and 10. Drag the gold point. Above, each number draws a square whose side is its distance to that point. Below are the two totals; see where each curve is lowest.
ctl.c: Measure from
btn.mean: Go to the mean
btn.med: Go to the median
cv.aria: Above, a number line with a square for each of the five numbers, whose side is the distance to the gold point. Below, two curves: the total of squares is lowest at 4 and the total of distances is lowest at 3.
cv.sq: total of squares
cv.ab: total of distances (× 4)
read.ss: Total of squares
read.sa: Total of distances
read.ts: Farthest number's share of squares
read.ta: Farthest number's share of distances
say.mean: This is the mean, 4, and the total of squares is <em>{ss}</em>. A step either way makes it larger.
say.med: This is the median, 3, and the total of distances is <em>{sa}</em>, its smallest. The total of squares is {ss}, and could be smaller.
say.off: From {c}, the total of squares is <em>{ss}</em>. That is {more} above the minimum: exactly 5 numbers × the squared distance to the mean.
:::

The total of squares is smallest at the mean, where it is {=ch3.ssMean}. The total of distances is smallest at the median, where it is {=ch3.saMed}. So squares go with the mean as the centre, and plain distances go with the median.

Look also at the far number, 10. Measured from the mean it makes up {=ch3.topSq}% of the total of squares but only {=ch3.topAb}% of the total of distances. Squares care about distant numbers. Sometimes that is a virtue, since one big failure can be worse than ten small ones. Sometimes it is a fault, which chapter 10 takes up.

The second reason is more practical. When two unrelated errors are combined, squares simply add and plain distances do not. Chapter 9 uses this.

It was never a settled matter of fact. In his 1821 paper Gauss admitted that measuring error by its square is partly arbitrary, and said he chose it as the simplest function that would do. He noted that Laplace had used the plain size of the error instead, and called that no less arbitrary.

**Where this stops.** Because of the squaring, the standard deviation is never smaller than the mean absolute deviation. For bell-shaped data the mean absolute deviation is about {=ch3.ratio} of it. So when someone says “it moves 1% on average”, ask which average they mean. {.take}

## What is the difference between variance and standard deviation? {#ch4}

::: strings
toc: Variance vs standard deviation
:::

Variance is the standard deviation squared, and its units are squared too. Use the standard deviation to read data and the variance to add up unrelated sources of variation. {.law}

In the phone example the sample variance is 5 and the standard deviation about 2.24. Five what? Hours times hours: “square hours”. Nobody can picture 5 square hours. The square root brings you back to hours, on the same number line as the average of 5.

Changing the units makes it plainer. Turn hours into minutes by multiplying every number by 60:

- the mean goes from 5 to 300, which is 60 times; {#u1}
- the standard deviation goes from 2.24 to {=ch4.sdMin}, also 60 times; {#u2}
- the variance goes from 5 to {=ch4.varMin}, which is 60 × 60 = 3,600 times. {#u3}

So “the variance is huge” means nothing by itself. A change of units can make it thousands of times larger.

::: diagram dg-shift keys=dg.shift
cap: Figure 2. The same five numbers, shifted and stretched (to scale). Adding 10 to each leaves the spread alone. Doubling each doubles the standard deviation and makes the variance 4 times as large.
aria: Three rows of dots. The first is 2, 4, 5, 6, 8, with standard deviation 2.24 and variance 5. In the second 10 has been added to each; the gaps, the standard deviation and the variance are the same. In the third each is doubled; the gaps double, the standard deviation is 4.47 and the variance 20.
r1: Original: SD 2.24, variance 5
r2: Add 10: SD 2.24, variance 5
r3: Double: SD 4.47, variance 20
:::

That a shift changes nothing is useful to know. Give everyone in a class 5 extra marks and the average rises by 5, while the gaps stay exactly as they were.

Then why keep variance at all? Because when the sources are unrelated it can be added (chapter 9), and so it can also be split: how much of the total spread comes from each source. In 1918 R. A. Fisher gave it the name “variance” in a paper on how alike relatives are, and that was his reason. When independent causes act together it is the squares of the standard deviations that add, so each cause can be given its percentage of the total.

**If you will use only one, use the standard deviation.** Write “5 hours on average, standard deviation 2.2 hours” and a reader understands. Write “variance 5” and the reader has to take the square root. Probability distributions have a variance too, worked out with probabilities as weights: see [[probability-distribution#step2|the lesson on probability distributions]].

**Where this stops.** Standard deviations cannot be compared directly either when the units differ or the averages are far apart. Elephants' weights naturally have a larger standard deviation than mice's. A common remedy is the **coefficient of variation**, the standard deviation divided by the mean. It suits only quantities with a true zero, such as weight or length, and not temperature in Celsius, whose zero is a convention. {.take}

## Why divide by n − 1 and not n? {#ch5}

::: strings
toc: Why divide by n − 1
:::

A sample's mean is worked out from the sample itself, so the sample always sits closest to its own mean, and too close. Dividing by n − 1 makes up for exactly that. {.law}

The answer is hidden in the model in chapter 3. The total of squares is smallest around the numbers' **own** mean. What you want is their distance from the **true** mean, which you do not know. Put your own mean in its place and the total can come out too small, never too large.

The smallest possible example shows the whole thing. A box holds two tickets, marked 0 and 2. The true mean is 1, each ticket is 1 away from it, and so the true variance is 1. Draw a ticket, put it back, draw again. There are only four possible samples, all equally likely:

::: diagram dg-four keys=dg.four
cap: Figure 3. Two draws from {0, 2}, with replacement: all four samples. Dividing by n gives a variance that averages only 0.5. Dividing by n − 1 averages exactly 1.
aria: A table with four rows. Samples 0, 0 and 2, 2 have a sum of squares of 0, so both methods give 0. Samples 0, 2 and 2, 0 have a sum of squares of 2; divided by 2 it gives 1, divided by 1 it gives 2. The last row has the averages: 0.5 when dividing by n, 1 when dividing by n − 1. The true variance is 1.
h1: sample
h2: squares
h3: ÷ n
h4: ÷ (n − 1)
avg: average
true: the true variance is 1
:::

In two of the four samples both tickets are the same, and there seems to be no spread at all. Divide by 2 and the four answers are 0, 1, 1, 0, which average 0.5, half the truth. Divide by 1 and they are 0, 2, 2, 0, which average 1. That is right.

Right **on average**, that is. Not one of the samples gives exactly 1. Dividing by n − 1 does not promise that your sample will be accurate. It promises no steady lean to one side.

Why is the correction exactly 1, and not 2 or a half? The model in chapter 3 has already measured it. Taken from any other point, the total of squares is above its minimum by exactly n × the squared distance from that point to the mean. Let the other point be the true mean, and the accounts are clear:

- The total you want, measured from the true mean, averages n times the true variance. {#d1}
- The part you miss is n × the squared distance between the two means. The mean of n numbers has a variance of only 1/n of the true one (chapter 9 says why), so this part averages n × 1/n = **one** true variance. {#d2}
- What you are left with averages n − 1 of them. Divide by n − 1 and you have one. {#d3}

With the two tickets, the total from the true mean is always 2. From the sample's own mean it is 0, 2, 2, 0, which averages 1. Exactly one is missing.

Does it hold for larger samples? Let the model draw a few thousand.

::: lab ch5-model
model.title: Draw many samples: which divisor is right on average?
model.how: The box has a known variance. Each sample draws n tickets, putting each one back. The red line is the average so far when dividing by n, the cyan line when dividing by n − 1, and the dashed line is the true variance. Draw more and see where they settle, then change n.
ctl.n: Tickets per sample
ctl.box: The box holds
box.die: 1 to 6, one of each
box.odd: nine 0s and one 10
btn.one: Draw one sample
btn.many: Draw 1,000 more
btn.reset: Start over
cv.aria: The horizontal axis is the number of samples so far, on a log scale; the vertical axis is variance. The red line settles below the true value, the cyan line near it, and the dashed line is the true variance.
cv.x: samples drawn
cv.n: divide by n
cv.n1: divide by n − 1
cv.true: true variance
read.count: Samples drawn
read.n: Dividing by n, average
read.n1: Dividing by n − 1, average
read.true: True variance
read.s: Average of the SD, s
read.sd: True SD
say.few: Only {count} so far, and both lines are still swinging. Draw more before you judge.
say.go: With {n} tickets a sample, dividing by n averages <em>{byN}</em>, about {pct}% of the truth and close to (n − 1) ÷ n = {want}%. Dividing by n − 1 averages {byN1}.
last: The latest sample was {x}. Its sum of squares is {own} around its own mean and {truth} around the true mean.
:::

On average, dividing by n gives (n − 1) ÷ n of the true value: half at n = 2, 80% at n = 5, 99% at n = 100. Switch to the lopsided box and the rule is the same, though both lines need more samples to settle.

You may also hear this put as “degrees of freedom”. Five deviations must add up to 0, so once you know four, the fifth is fixed, and only four are free. It is the same fact.

The fix is usually called Bessel's correction, but it is already in Gauss's paper of 1823, in a more general form (I read it in English translation). Gauss points out that dividing by the number of observations makes the error look too small, and that you should divide by the number of observations minus the number of unknowns being estimated. If all you estimate is one mean, there is one unknown, and that gives n − 1.

**Where this stops.** Dividing by n − 1 makes the **variance** right on average. The sample standard deviation s still comes out low on average, because a square root pulls large values in more than small ones; the last two boxes of the model show the gap. In the two-ticket example s averages only {=ch5.fourS}, and the truth is 1. For bell-shaped data s averages about {=ch5.low5}% low at n = 5, about {=ch5.low10}% at n = 10 and less than 1% at n = 30. Nor does “right on average” mean “closest”; it is simply the usual choice. And the draws must not affect one another. {.take}

## When does the 68–95–99.7 rule fail? {#ch6}

::: strings
toc: The 68–95–99.7 rule
:::

“95% lie within two standard deviations” is a fact about the bell curve, not about the standard deviation. With another shape it may be false. {.law}

What many people remember about standard deviation is a string of numbers: 68% lie within 1 of the mean, 95% within 2, and 99.7% within 3.

::: diagram dg-rule keys=dg.rule
cap: Figure 4. Shares under a bell curve, the normal distribution (to scale). The axis is in standard deviations.
aria: A bell curve with an axis from minus 3 to plus 3 standard deviations. About 68% lies between minus 1 and plus 1, about 95% between minus 2 and plus 2, and about 99.7% between minus 3 and plus 3.
x: standard deviations from the mean
:::

For a bell curve the rule holds, and the more exact numbers are {=ch6.b1}%, {=ch6.b2}% and {=ch6.b3}%. Many small unrelated influences added together often make a bell: see [[binomial-normal#step3|“Binomial to Normal”]]. But waiting times, incomes, web traffic and insurance claims do not have that shape.

::: lab ch6-model
model.title: The same standard deviation, different shapes
model.how: Pick a shape, then drag k. Every shape has its mean at 0 and a standard deviation of 1. Compare the true share within k standard deviations with the bell curve's answer, and with the floor that no shape can go below.
ctl.shape: Shape
ctl.k: Standard deviations (k)
sh.bell: Bell
sh.flat: Flat
sh.wait: Waiting time
sh.tail: Heavy tails
sh.light: Michelson's light
sh.worst: Worst case
cv.aria: The horizontal axis is the distance from the mean in standard deviations. The part within k is shaded and the part beyond is red.
cv.x: standard deviations (mean at 0)
read.in: Within k SDs
read.bell: The bell curve says
read.floor: Chebyshev's floor
read.lo: Beyond, on the left
read.hi: Beyond, on the right
say.bell: Bell: <em>{in}%</em> lie within {k} standard deviations, with equal shares left out on each side.
say.flat: Flat, every value equally likely: <em>{in}%</em> lie within {k} standard deviations. Beyond about 1.73 there is nothing at all.
say.wait: Waiting times (an exponential distribution): <em>{in}%</em> lie within {k} standard deviations. From k = 1 up, everything beyond is on the right, because no wait is shorter than 0.
say.tail: Heavy tails (a t distribution, 3 degrees of freedom): <em>{out}%</em> lie beyond, which is {times} what the bell curve says.
say.tailnear: Heavy tails (a t distribution, 3 degrees of freedom): <em>{in}%</em> lie within {k} standard deviations, where the bell curve says {bell}%. Close to the centre you cannot tell the tails are heavy.
say.light: 100 real measurements from 1879: <em>{in} of them</em> lie within {k} standard deviations.
say.worst: A shape built to be as bad as possible at k = {k}: only <em>{in}%</em> lie within, exactly the floor.
say.worst1: At k = 1, half sit at −1 and half at +1, like a coin toss: <em>not one</em> lies strictly within 1 standard deviation.
:::

Take **waiting time** first. Within 2 standard deviations lie {=ch6.w2}%, almost exactly the 95% of the rule, so all seems well. But the other 5% are all on the right and none on the left. If you allow for “2.5% at each end”, you will expect only half as many very long waits as really happen.

Now **heavy tails**. Beyond 3 standard deviations the bell curve allows {=ch6.b3out}%. This shape has {=ch6.t3out}%, about {=ch6.t3times} times as much. On ordinary days you cannot tell them apart; the difference is all in the rare, large events. If the tails are heavy enough the variance is infinite, and the standard deviation you calculate never settles: see [[random-walks#ch5|chapter 5 of “Random Walks and Brownian Motion”]] and [[central-limit-theorem#step5|the lesson on the central limit theorem]].

**Michelson's light** is real data. In the summer of 1879 the American physicist Albert Michelson measured the speed of light in air 100 times. The US National Institute of Standards and Technology (NIST) uses the numbers to test statistical software: the mean is 299,852.4 kilometres per second, the standard deviation {=ch6.lsd}. Within 1 standard deviation lie {=ch6.l1} of the 100, within 2 lie {=ch6.l2}, and within 3 all of them. That is close to the rule. Remember these numbers, though; chapter 8 draws a second lesson from them.

If you know nothing about the shape, can you still say anything? Less, but it holds for every shape whose standard deviation is finite: **at least 1 − 1/k² lie within k standard deviations** (useful once k is above 1). That is at least 75% within 2, and at least about 89% within 3. This is **Chebyshev's inequality**. Bienaymé proved it first, in 1853. Chebyshev proved it in 1867 by another method, and later acknowledged that Bienaymé had come first. The “worst case” in the model shows that the floor cannot be raised.

With enough data, rare things happen every day. Even under a perfect bell curve, about {=ch6.ppm3} in a million lie beyond 3 standard deviations. For that idea see [[why-probability-fools-us#ch8|chapter 8 of the essay on Monty Hall and the birthday paradox]].

**Where this stops.** Chebyshev's inequality needs the true mean and standard deviation of the whole, or else describes only the list in your hand, dividing by n. A standard deviation estimated from a small sample carries no such guarantee. In dating, one error range can turn into several separate ones; see [[how-carbon-dating-works#ch5|How Does Carbon Dating Work?, chapter 5]]. {.take}

## What is a z-score, and how does it compare two exams? {#ch7}

::: strings
toc: Using z-scores
:::

Replace “how many marks above” with “how many standard deviations above”, and different exams can be laid on one ruler. {.law}

Lin scored 82 in maths and 75 in physics. On marks alone, maths went better. But the class averaged 78 in maths with a standard deviation of 8, and 65 in physics with a standard deviation of 5.

**z = (the number − the mean) ÷ the standard deviation** {#zf .formula}

- Maths: (82 − 78) ÷ 8 = {=ch7.zm} {#z1}
- Physics: (75 − 65) ÷ 5 = {=ch7.zp} {#z2}

The physics mark is 2 standard deviations above the average and the maths mark only half of one. Measured against the class, physics went much better.

::: diagram dg-exams keys=dg.exams
cap: Figure 5. Each exam on its own scale, lined up by z-score (to scale, invented data).
aria: The upper row is maths, mean 78 and standard deviation 8; Lin's 82 is a little right of the mean. The lower row is physics, mean 65 and standard deviation 5; Lin's 75 is two standard deviations right of the mean. The rows are lined up by z-score.
m: Maths: 82
p: Physics: 75
z: z-score
:::

A z-score has no units. Zero is average and a minus sign means below it. IQ scores are this kind of conversion, with 0 renamed 100 and each step of 1 renamed 15; for how that scale is set, see [[what-tests-measure#ch1|chapter 1 of the essay on IQ tests]].

To go one step further and turn z into a rank, you must know the shape. **If** the marks follow a bell curve, z = 0.5 beats about {=ch7.pm}% of the class and z = 2 about {=ch7.pp}%. If they do not, forget those two numbers and count ranks directly.

**Where this stops.** A z-score only places you within **this group**. In another class it changes. It also ignores how hard the questions were and whether marks had a ceiling. “Much better in physics” means compared with classmates, not that Lin knows more physics than maths. {.take}

## Standard deviation vs standard error: which one do you need? {#ch8}

::: strings
toc: Standard deviation vs standard error
:::

The standard deviation says how different individuals are. The standard error says how well you know their average. Ask more people and the standard error shrinks; the standard deviation does not. {.law}

The two are easily mixed up, and often are in published papers. One line connects them:

standard error = standard deviation ÷ √n {#sef .formula}

Here n is the number of people. The formula requires that they are picked at random and do not affect one another; a real case later in this chapter shows what happens otherwise.

Picture a town where the journey to work averages 30 minutes, with a standard deviation of 8. Whether you ask 20 people or 2,000, people do not become more alike: some live near, some far. But your estimate of the average gets better and better.

::: lab ch8-model
model.title: Ask more people: which one shrinks?
model.how: Look first at the gold bar above (standard deviation) and the cyan bar below (standard error), then drag the number of people. Press “Ask another group” to see where the average lands each time. The first group was chosen to have a standard deviation close to 8; the others are ordinary random draws.
ctl.n: People asked
btn.again: Ask another group
btn.back: Back to 20 people
cv.aria: Above, a histogram of individual journey times with a bar for the standard deviation. Below, on the same scale, the average with its standard error. The dashed line is the true average, 30 minutes.
cv.top: individuals; the bar is mean ± SD
cv.bot: the mean; the bar is ± SE
cv.true: true mean, 30
read.mean: This group's mean
read.s: Standard deviation
read.se: Standard error
read.next: Most people are within (mean ± 2 SD)
read.ci: Rough 95% interval for the mean (mean ± 2 SE)
say.small: With only {n} people the standard deviation is {s} minutes and the standard error of the mean is <em>{se}</em>. Ask another group and the mean may well move by a minute or two.
say.mid: With {n} people the standard deviation is still around 8, while the standard error is down to <em>{se} minutes</em>.
say.big: With {n} people the mean is known to about <em>{se} minutes</em>, yet people still differ by about {s}.
:::

Ask 100 times as many people and the standard error falls to a tenth, while the standard deviation stays where it was. Chapter 9 says why it is √n; to watch it shrink, see [[central-limit-theorem#step3|the central limit theorem]]; for how a standard error becomes a confidence interval, see [[statistical-inference#step4|the lesson on statistical inference]].

To keep them apart, ask **whether you want to know about the next person or about the average**.

- How long will tomorrow's journey take? Will this shirt fit someone else? Use the standard deviation. {#c1}
- How far apart are two treatments on average? How accurate is a poll? Use the standard error. {#c2}

The difference matters most on charts, because both are drawn as the same little whiskers, called **error bars**.

::: diagram dg-bars keys=dg.bars
cap: Figure 6. One data set, three kinds of error bar (to scale: n = 25, mean 30, SD 8). The 95% confidence interval uses the t distribution: the mean ± 2.06 standard errors.
aria: Three identical dots at 30. The standard deviation whisker reaches 8 each way, the standard error 1.6 and the 95% confidence interval 3.3.
sd: SD
se: SE
ci: 95% interval
y: minutes
:::

The standard error has the shortest whiskers and looks the neatest. A survey published in 2014 checked 441 papers from 2012 in three cardiovascular journals. In 64% of them the standard error was used at least once where it did not belong, for example to show how spread out the data were. In a 2005 study (I read the abstract only) authors of published papers were invited to adjust a figure with error bars online, and 473 responded. The study concluded that many had severe misconceptions about how the bars relate to statistical significance. So when you see error bars, first look in the caption for which kind they are. If it does not say, they cannot be read.

Back to Michelson. For his 100 measurements the standard deviation is {=ch6.lsd} km/s, so dividing by 10 gives a standard error of only {=ch8.lse}. By that reckoning his average is very precise. Yet the notes that come with these data in the statistics program R give the value accepted today, on the same scale, as 299,734.5 km/s. That is {=ch8.miss} below his average, or {=ch8.missSe} standard errors.

What went wrong? The standard error assumes that the measurements are unrelated and share no common bias. His fail on both counts. The first 20 average 299,909 and the last 20 average 299,831.5, so the results were drifting; NIST gives a correlation of {=ch8.auto} between one measurement and the next. More important, they all came from one set of apparatus. If it leans, all 100 lean together. **Repeating a measurement wears away random error. It does not touch systematic error.** To find it you have to measure again by a quite different route: see [[how-science-decides#ch8|chapter 8 of the essay on falsifiability]].

**Where this stops.** “Mean ± 2 standard errors” is an approximation for samples that are not too small. The model starts at 10 people, where 2.26 would be better than 2. And whether two error bars overlap is not a test of whether two groups differ; for that see [[hypothesis-testing]]. {.take}

## How do you combine two standard deviations? {#ch9}

::: strings
toc: Combining two spreads
:::

When two errors have nothing to do with each other, their variances add, not their standard deviations. So 3 and 4 make 5, not 7. {.law}

You take a bus and then a train to work. The bus time has a standard deviation of 3 minutes and the train time 4, and neither affects the other. What about the whole trip? Not 3 + 4 = 7. When the bus is late the train need not be; sometimes one is slow and the other quick, and part of the error cancels. The sum is:

√(3² + 4²) = √(9 + 16) = √25 = 5 {#qf .formula}

This is the rule for the long side of a right-angled triangle. If the two errors are related, the angle is no longer a right angle. (The statistician's word for “nothing to do with each other” is **independent**. This formula needs only that the two are uncorrelated, r = 0.)

::: lab ch9-model
model.title: Two errors combined: a triangle
model.how: Two sides are the standard deviations of the two errors; the third is the standard deviation of the result. Drag the correlation r: 0 means unrelated, +1 always off in the same direction, −1 always off in opposite directions. Then switch from the sum to the difference.
ctl.a: SD of the first
ctl.b: SD of the second
ctl.r: Correlation r
ctl.op: You want the
op.sum: sum
op.diff: difference
btn.free: Unrelated
btn.same: Always the same way
btn.opp: Always opposite ways
cv.aria: A triangle whose gold and cyan sides are the standard deviations of the two errors and whose green side is the combined one. Below, three bars compare adding them, combining them and subtracting them.
cv.sum: simply added
cv.tot: combined
cv.gap: simply subtracted
read.sd: Combined SD
read.v: Combined variance
read.sum: Simply adding says
read.saved: Smaller than adding by
say.free: Unrelated: {a}² + {b}² = {v}, and the square root is <em>{sd}</em>, the long side of a right-angled triangle. Sum and difference give the same.
say.part: Part of the error cancels: together they come to <em>{sd}</em>, which is {saved}% less than the plain total of {sum}.
say.full: Nothing cancels: together they come to <em>{sd}</em>, the plain total of the two.
say.most: They cancel as far as they can: only <em>{sd}</em> is left.
:::

For unrelated errors the sum and the difference have the same standard deviation, which often surprises people: subtract one uncertain number from another and the uncertainties do not subtract. And when one error is much larger, the smaller hardly counts: 10 and 1 combine to {=ch9.ten}. To improve a result, work on the largest error first.

The √n of chapter 8 comes from here too. Add n unrelated numbers and the variance is n times as large, so the standard deviation is √n times as large. Divide by n to get the mean, and it becomes √n ÷ n = 1/√n of the original.

**In a factory.** Ten parts are laid end to end, each 20 millimetres long with a standard deviation of 0.1. The total length has a standard deviation not of 1 millimetre but of √10 × 0.1 ≈ {=ch9.stack}, provided the errors are unrelated. If all ten come from one badly set machine they are off together, and it is 1 millimetre again.

Factories also use the standard deviation to measure their margin. Suppose the drawing asks for a diameter of 10 ± 0.06 millimetres. If the machine's standard deviation is 0.02, the limits are 3 standard deviations away. Bring it down to 0.015 and they are 4 away.

::: diagram dg-spec keys=dg.spec
cap: Figure 7. One specification, two machines (to scale, assuming a bell curve centred on target). The standard deviation is only a quarter smaller, yet over 40 times fewer parts are rejected.
aria: Two bell curves with limits at 9.94 and 10.06 millimetres. The curve with standard deviation 0.02 is wider and puts about 2,700 parts per million outside. The curve with 0.015 is narrower and puts about 63 per million outside.
lo: 9.94
hi: 10.06
a: SD 0.02: 2,700 per million rejected
b: SD 0.015: 63 per million rejected
:::

Both figures agree with the table in NIST's handbook (0.27% and 64 parts per million; the small gap is rounding). But they rest on the farthest tails of a bell curve, which is just where chapter 6 said to trust it least.

**In a poll.** Ask 1,067 people at random, and one candidate's share carries an error of about ±{=ch9.one} points (a 95% range). What about the **lead** of one candidate over the other? Within one poll, a vote more for one is usually a vote less for the other, so the two errors are nearly opposite. In a difference, opposite errors add up, and the range is about ±{=ch9.lead}: twice as wide. The Pew Research Center warns its readers of exactly this. Comparing one candidate's share in **two separate** polls gives √2 times instead, about ±{=ch9.two}. And all of this counts only sampling error, not the people who never answer or the way a question is worded.

**In a price.** The ups and downs of a price are often described by the standard deviation of its daily changes. Suppose that is 1%, and that days are unrelated. Over 252 trading days it comes to √252 × 1% ≈ {=ch9.year}%, not 252%. This describes how scattered past changes were. It predicts no direction and is not investment advice. Real price swings come in clusters, so “the same every day, and unrelated” does not hold. For where the square root of time comes from, see [[random-walks#ch2|chapter 2 of “Random Walks and Brownian Motion”]]; for how it is measured on real prices, [[what-volatility-is#ch1|chapter 1 of “What Volatility Is”]].

**Where this stops.** The correlation r is often unknown. If so, work out both r = 0 and r = 1, and report them as “unrelated” and “off together”. For where a correlation comes from, see [[regression-correlation]]. {.take}

## Does standard deviation still work with outliers? {#ch10}

::: strings
toc: Outliers
:::

One absurd number can make the standard deviation many times larger, and then hide inside the standard deviation it has stretched. {.law}

Take ten numbers: 4, 5, 6, 5, 4, 6, 5, 5, 4, 5. Their standard deviation is {=ch10.clean}. Suppose an extra 0 is typed after the last one, so 5 becomes 50. The standard deviation is now {=ch10.typo}, about {=ch10.times} times as large.

Many people hunt for errors with the rule “more than 3 standard deviations away is an outlier”. How far away is the 50? Go back to [[#ch2|the calculator in chapter 2]], press “One typing error” and read the last box: {=ch10.z}. It is under 3, so it passes.

This is no accident. When the mean and standard deviation come from the sample itself, no z-score among n numbers can exceed (n − 1) ÷ √n. For n = 10 that ceiling is {=ch10.maxz}. **Among ten numbers, the “3 standard deviations” rule can never catch an error, however absurd.**

::: diagram dg-robust keys=dg.robust
cap: Figure 8. The same ten numbers and two rulers (to scale). Above, the mean and the standard deviation: 50 lies within 3 of them. Below, the median and the scaled MAD: 50 is far outside.
aria: An axis from minus 40 to 60. The upper bar runs 3 standard deviations each way from the mean of 9.4, from about minus 33 to 52, and covers 50. The lower bar runs 3 scaled MADs each way from the median of 5, from about 0.6 to 9.4, and 50 is outside it.
sd: mean ± 3 SD
mad: median ± 3 scaled MAD
out: 50
:::

The cure is a ruler that absurd numbers cannot stretch.

- **Median absolute deviation (MAD).** Find the median, take every number's distance from it, and find the median of those distances. For these ten numbers the median is 5 and the MAD is 1. Multiply by 1.4826 and, for bell-shaped data, it is about the size of the standard deviation. {#m1}
- **Interquartile range (IQR).** The width of the middle half of the numbers. {#m2}

NIST's engineering statistics handbook quotes this rule: take 0.6745 × the distance from the median ÷ the MAD, and flag anything above 3.5. For 50 it gives {=ch10.mz}, impossible to miss.

Then why not always use the MAD? Because it throws information away. If the data really are bell-shaped, it needs about {=ch10.eff} times as many numbers as the standard deviation to be equally precise. It cannot be added the way variances can. And if more than half the numbers are identical it is 0, and you cannot divide by it. For data with a long tail, such as incomes, the median and quartiles describe things better: see [[numbers-lie#c8|“Every Number Was True, and the Conclusion Was Still Wrong”]].

**Where this stops.** A flag means “go and check”, not “delete”. A typing error can be corrected. An extreme value that really happened is often the most important number you have. If you remove anything, say what and why. {.take}

## How should you report a standard deviation? {#ch11}

::: strings
toc: How to report it
:::

Say what it is, how many numbers it rests on and what shape they have, and a single figure can hardly mislead anyone. {.law}

Whether you are writing or reading, check these six things:

1. **Give all four.** The mean, the standard deviation, the count and the units: “mean 30 minutes (SD 8 minutes, n = 200)”. {#q1}
2. **Never write a bare ±.** “30 ± 8” could be a standard deviation, a standard error or a confidence interval. Name it. {#q2}
3. **Say whether it is S or P.** It matters when there are few numbers, and little when there are many. {#q3}
4. **Look at a chart before quoting figures.** If the data lean heavily, have two peaks or hold an absurd value, report the median and quartiles instead, or both. {#q4}
5. **No bell, no 95%.** Give only the share you counted. {#q5}
6. **Do not write too many decimals.** A standard deviation from a few dozen numbers is itself uncertain by some ten per cent. For bell-shaped data with n = 50, its relative error is about 1 ÷ √(2 × 49) ≈ {=ch11.rel}%. Write 8.1, not 8.1374. {#q6}

Back to the beginning. Two sets with the same average differ in how far you can rely on it. Lines A and B both average 10 minutes; one you can plan around, the other you can only wait for. The mean answers “about how much?” and the standard deviation answers “how much can I trust that ‘about’?”

From here: for why averages so often turn bell-shaped, see [[central-limit-theorem]]; for reasoning from a sample to the whole, [[statistical-inference]]; and for why two choices with equal average returns can feel so different, [[risk-return#step1|the lesson on risk and return]].

A small standard deviation does not mean the numbers are right. Michelson's 100 measurements sat close together, and all leaned the same way. Spread tells you how well your data agree with each other. It cannot tell you how close they are to the truth. {.take}

::: footer
**Sources.** History of the names: the entry for <a href="https://mathshistory.st-andrews.ac.uk/Miller/mathword/s/">standard deviation</a> in “Earliest Known Uses of Some of the Words of Mathematics”, MacTutor, University of St Andrews; Pearson's <a href="https://archive.org/details/philtrans05650158">abstract of 1893</a> and <a href="https://archive.org/details/philtrans02543681">paper of 1894</a>; <a href="https://zenodo.org/records/1428666">Fisher's paper of 1918</a>, page 399. Gauss on squared error: <a href="https://en.wikisource.org/wiki/Translation:Theoria_combinationis_observationum_erroribus_minimis_obnoxiae">Theoria combinationis (1821–1823), in English</a>, articles 6 and 7; n − 1 is in articles 37 and 38. Who came first with Chebyshev's inequality: <a href="https://mathshistory.st-andrews.ac.uk/DSB/Bienayme.pdf">Bienaymé in the Dictionary of Scientific Biography</a>. Speed of light data: <a href="https://www.itl.nist.gov/div898/strd/univ/michelso.html">NIST StRD, Michelso</a>; accepted value: <a href="https://www.rdocumentation.org/packages/MASS/versions/7.3-60/topics/michelson">documentation of R's MASS package</a>.

Error bars: Cumming, Fidler and Vaux, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2064100/">Journal of Cell Biology, 2007</a>; Wullschleger et al., <a href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0110364">PLoS ONE, 2014</a>; Belia et al., <a href="https://doi.org/10.1037/1082-989X.10.4.389">Psychological Methods, 2005</a> (abstract). Measures of spread, outliers and process capability: NIST/SEMATECH Engineering Statistics Handbook, <a href="https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm">1.3.5.6</a>, <a href="https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm">1.3.5.17</a> and <a href="https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm">6.1.6</a>. Polls: <a href="https://www.pewresearch.org/short-reads/2016/09/08/understanding-the-margin-of-error-in-election-polls/">Pew Research Center, 2016</a>. Function names: Microsoft, <a href="https://support.microsoft.com/en-us/office/stdev-s-function-7d69cf97-0c1f-4acf-be27-f3e83904cc23">STDEV.S</a> and <a href="https://support.microsoft.com/en-us/office/stdev-p-function-6e917c05-31a0-496f-ade7-4f4e7462f285">STDEV.P</a>; Google, <a href="https://support.google.com/docs/answer/3094054?hl=en">STDEV</a>.

All other numbers are worked out by this page's code and checked against separately written calculations. No professional statistician has reviewed the essay.
:::
