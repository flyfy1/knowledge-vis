---
lang: en
---

::: strings
pageTitle: Central Limit Theorem · Averages Always Turn Bell-Shaped
back: ← Knowledge Index
navLabel: Central limit theorem step navigation
tagline: A single die roll is flat, parcels per day are lopsided, ratings pile up at both ends. Yet average enough of any of them and the distribution of the average almost always becomes the same bell, narrowing like 1/√n. This page runs the experiment by hand, computes the exact distribution to see how far it still is from a bell, and ends with where the theorem breaks.
nav0: 0 Raw material
nav1: 1 Experiment
nav2: 2 Exact shape
nav3: 3 Priced by √n
nav4: 4 Polls ±3%
nav5: 5 Breakdown
nav6: 6 Wrap-up
src_die: Die roll
src_skew: Parcels per day
src_ushape: Polarised ratings
src_rare: Defect flag
srcD_die: Die roll: 1 to 6, each with probability 1/6 — a flat distribution.
srcD_skew: Parcels received per day: 0 is most common, and larger counts get rarer — a long right tail.
srcD_ushape: Ratings from 0 to 6: most people give the lowest or the highest score — high at both ends, low in the middle.
srcD_rare: Defect flag: an item is defective (recorded as 1) with probability 10%, otherwise 0.
:::

## Single random numbers come in all shapes. What happens when you average them? {#step0 h2=s0t}

STEP 0 · RAW MATERIAL {#s0k .step-kicker i18n=text}

This step asks: we have a random source that produces one number at a time. Average n independently produced numbers and the average is itself random — what does its distribution look like? Start with the raw material. The four buttons below are four sources; each bar is the probability of one value. Two numbers summarise a source: the **mean μ** (the probability-weighted average, what you get in the long run) and the **standard deviation σ** (the typical distance of a value from μ: take the probability-weighted average of squared differences from μ, then the square root). **Independent** means each number has no influence on the others. For what a standard deviation means and how to work it out, see <a class="xlink" href="../../../probability/statistics/what-standard-deviation-means/#ch1">Standard Deviation vs Variance, chapter 1</a>. {#s0e .explain}

::: html step0-1
c0aria: Probability distribution of the current source, with its mean and one standard deviation either side
lg0Bar: Probability of each value
lg0Mu: Mean μ
lg0Sd: μ ± σ
quizPrompt: Guess first: roll 100 dice and average the 100 scores. Repeat many times. Where do most averages land?
quizA: Anywhere from 1 to 6, just as flat as one die
quizB: Mostly between 3.2 and 3.8, crowded in the middle
quizC: Mostly near 1 or 6
check: Check
:::

What to try: click the four buttons in turn and look at the bars: flat, right-skewed, high at both ends, and just two bars. The orange line is the mean; the pale band is μ ± σ. None of these is a bell. The later steps use them all, and the chosen source is shared by steps 0 to 3. {#s0hint .hint i18n=text}

::: strings
c0title: Distribution of a single value (up: probability)
s0readout: {desc} μ = {mu}, σ = {sigma}.
correct: Right. For the average of 100 dice, the exact calculation puts {p}% of the outcomes between 3.2 and 3.8, in a bell that peaks in the middle. The next step runs this experiment.
wrong: Think again: across 100 dice, high and low rolls cancel. For the average to stray far from 3.5, most of the dice would have to lean the same way at once. The next step lets you run the experiment.
:::

## Average n numbers, then do it again, and again… what shape do the averages pile into? {#step1 h2=s1t}

STEP 1 · RUN THE EXPERIMENT {#s1k .step-kicker i18n=text}

This step asks: what does the distribution of the average actually look like? Repeat an experiment: each time, draw n independent numbers from the current source, take their average, and add it to the histogram below. The top chart shows the n numbers from the latest experiment (white dots) and their average (orange line). The bottom chart is the histogram of all the averages so far; the height is the share of experiments landing in each small interval. The white dashed curve is the bell predicted by the **central limit theorem**, the **normal distribution** centred at μ with standard deviation σ/√n. The experiments are simulated with random numbers. {#s1e .explain}

::: html step1-1
c1aria: The n values and average of the latest experiment, and a histogram of all averages
lg1Draw: The n values drawn this time
lg1Mean: This average
lg1Hist: Histogram of averages so far
lg1Normal: Normal curve: centre μ, standard deviation σ/√n
nSlider: Numbers per average, n
run1: Run 1 experiment
run100: Run 100
run1000: Run 1000
clear: Clear
:::

What to try: keep n = 1 and run 1000: the histogram is just the raw material’s shape. Then drag n to 10 and run 1000 again: the bars crowd around μ and take on a bell shape that hugs the white dashed curve. Changing n or the source clears the record (the readout says so). Compare the two standard deviations in the readout: the experimental one should be close to σ/√n, differing only because you ran finitely many experiments. {#s1hint .hint i18n=text}

::: strings
c1top: Latest experiment: n values and their average
c1bot: Averages from all experiments (up: share)
s1readout: {k} experiments, each averaging {n} values. The mean of these averages is {m} (μ = {mu}); their standard deviation is {s} (σ/√n = {t}).
s1empty: No experiments yet. Press “Run 1 experiment” to see one draw, then “Run 100” to watch the histogram grow.
s1cleared: (n or the source changed, so the earlier experiments were cleared.)
:::

## Can we compute the distribution of the average without experiments — and how far is it from a bell? {#step2 h2=s2t}

STEP 2 · THE EXACT SHAPE {#s2k .step-kicker i18n=text}

This step asks: for a given source and n, can the distribution of the average be computed exactly, and how far is it from normal? It can. The distribution of the sum of two independent random numbers is the **convolution** of their probability tables (multiply the probabilities of every pair of values and collect them by their sum; <a class="xlink" href="../../../variants/claude-code/convolution/#step1">→ Convolution (Claude edition), step 1: how a train of claps adds up to a convolution</a>). Convolve the same table n times to get the distribution of a sum of n numbers, then divide by n for the average. The cyan bars on top are this exact distribution; the white dashed curve is the normal one. The gap is measured by the **KS distance**: write both as “probability of being at most x” (the cumulative distribution) and take the largest vertical gap over all x. Zero means identical; smaller is closer. {#s2e .explain}

::: html step2-1
c2aria: Exact distribution of the average with the normal curve, and the KS distance against n
lg2Exact: Exact distribution (by convolution)
lg2Ks: KS distance, current source
lg2Other: The other three sources
nSlider2: Numbers per average, n
play2: Play from n = 1 to 300
:::

What to try: pick “Die roll” and slowly drag n up. The cyan bars turn from a plateau into a bell while the orange line in the bottom chart falls. Then compare “Parcels per day” and “Defect flag”; the grey lines are the other sources. To get the KS distance below 0.05 takes n = 6 for the die, 6 for polarised ratings, 18 for parcels, and 284 for the defect flag. The more lopsided the raw material (less symmetric, more concentrated on one value), the larger n must be. The theorem says “for large enough n”; it does not say how large. {#s2hint .hint i18n=text}

::: strings
c2top: Exact distribution of the average (up: probability)
c2bot: KS distance against n (log scale; dashed = 0.05)
s2readout: n = {n}: KS distance {ks}. This source is below 0.05 from n = {first} on.
:::

## More numbers make a better average — but how much precision does 4× the data buy? {#step3 h2=s3t}

STEP 3 · PRECISION IS PRICED BY √n {#s3k .step-kicker i18n=text}

This step asks: how does the wobble of the average shrink with n? The standard deviation of the average (also called the **standard error**) is **σ/√n**: the variance (the square of the standard deviation) of a sum of n independent numbers is nσ²; dividing by n leaves σ²/n, and the square root is σ/√n. This needs only independence and a finite σ, not a bell shape. The top chart overlays the exact distributions for n and 4n, with the raw material (n = 1) in grey; the bottom chart puts n across (log scale) with the curve σ/√n, and the green line is the target standard deviation you set. Do not mix up the standard error of a mean with the standard deviation of the data; see <a class="xlink" href="../../../probability/statistics/what-standard-deviation-means/#ch8">Standard Deviation vs Variance, chapter 8</a>. {#s3e .explain}

::: html step3-1
c3aria: Exact distributions of the average for n and 4n, and the standard deviation falling with n
lg3One: n = 1 (raw material)
lg3N: n
lg3N4: 4n
lg3Target: Target standard deviation
nSlider3: Numbers per average, n
target3: Target standard deviation
:::

What to try: drag n and watch the orange curve (4n) stay exactly half as wide as the cyan one (n); in the bottom chart the two dots are always the same distance apart along the curve. Then drag the target: halve it and the required n quadruples. For a die roll (σ ≈ 1.71), getting the standard deviation down to 0.1 needs n ≥ 292. {#s3hint .hint i18n=text}

::: strings
c3top: Exact distribution of the average: n and 4n (up: density)
c3bot: Standard deviation of the average σ/√n (n on a log scale)
s3readout: n = {n}: standard deviation {s1}; 4n = {n4}: standard deviation {s4}, exactly half (ratio {r}). To get the standard deviation down to {e} you need n ≥ {need}.
:::

## Why does a poll of about a thousand people dare to quote ±3%? {#step4 h2=s4t}

STEP 4 · THE ±3% OF A POLL {#s4k .step-kicker i18n=text}

This step asks: how is a poll’s “52% support, margin of error ±3%” computed, and what does it mean? Record each respondent as 1 (supports) or 0 (does not); the support rate is the average of these 0s and 1s. A single 0/1 has standard deviation √(p(1 − p)), where p is the true support rate in the whole population; by the previous step, the average of n respondents has standard deviation √(p(1 − p)/n). The central limit theorem says this average is roughly normal, and a normal distribution puts about 95% of its probability within ± 1.96 standard deviations of the centre. So, with the sample rate p̂ standing in for the unknown p, the **margin of error** = 1.96 × √(p̂(1 − p̂)/n). “±3%” means: repeat the same poll many times and about 95% of the intervals p̂ ± margin will cover the true p. Below are simulated polls, one per row. {#s4e .explain}

::: html step4-1
c4aria: Support-rate intervals from many simulated polls, compared with the true rate
lg4Hit: Interval covers the truth
lg4Miss: Interval misses
lg4True: True support p (set by the simulation; unknown in reality)
p4: True support p (simulation setting)
n4: Respondents per poll, n
poll100: Run 100 polls
:::

What to try: keep p = 50% and n = 1000 and run 100: roughly one row in 20 turns orange. The readout gives a margin of ±3.1%; exactly ±3.0% needs about 1068 people — that is where “about a thousand” comes from. Then drag n to 100: every row gets wider. Finally drag p to 5% and n to 100: the exact coverage drops to 87.7% and more rows turn orange. When p is near 0 or 1 and n is small, the average has not yet become a bell, and the formula stops being reliable. {#s4hint .hint i18n=text}

::: strings
c4title: Each row is one poll: p̂ ± margin of error
s4readout: {k} polls, {c} covered the truth ({cr}). By the formula this n gives a margin of about ±{m}; the exact coverage is {ex}.
s4empty: No polls yet. With these settings the margin is about ±{m} and the exact coverage is {ex}. Press “Run 100 polls”.
s4cleared: (p or n changed, so the earlier polls were cleared.)
:::

## Is there a source whose average never settles, however many numbers you take? {#step5 h2=s5t}

STEP 5 · WHEN THE THEOREM FAILS {#s5k .step-kicker i18n=text}

This step asks: what happens if we drop the theorem’s condition that σ is finite? The **Cauchy distribution** is a counterexample. It looks like a narrow bell, but its tails are so heavy that it occasionally throws out enormous numbers — so enormous that its mean and standard deviation do not exist (the integrals diverge). The two charts below plot the “average of the first n numbers” against n, called the **running average**, with n on a log scale. The top chart uses die rolls, the bottom one the Cauchy distribution; each has 4 lines, each from a different stream of random numbers. Whether real data look like a bell or have a long tail is often disputed too; for employees’ output, see <a class="xlink" href="../../../society/work/why-performance-ratings-go-wrong/#ch5">Why Performance Reviews Go Wrong, chapter 5</a>. {#s5e .explain}

::: html step5-1
c5aria: Running averages of die rolls and of Cauchy draws against n
reseed5: New set of 4 random streams
:::

What to try: press “New set of 4 random streams” a few times. In the top chart the four lines squeeze toward 3.5 every time, less than 0.15 apart at n = 5000. In the bottom chart a line will suddenly jump a long way at some step, and even at n = 5000 they do not come together. This is not bad luck: the average of n independent Cauchy numbers has exactly the same Cauchy distribution as one number, so whatever n is, the average lands outside [−1, 1] half the time. With σ infinite, σ/√n means nothing. {#s5hint .hint i18n=text}

::: strings
lg5Path: Stream {i}
c5top: Running average of die rolls (dashed = μ = 3.5)
c5bot: Running average of Cauchy draws (clipped at ±10)
s5readout: Set {set}. At n = 5000 the four die lines sit between {d0} and {d1} (spread {dd}); the four Cauchy lines between {c0} and {c1} (spread {cd}).
:::

## Where the bell comes from, and where it stops {#step6 h2=s6t}

STEP 6 · WRAP-UP {#s6k .step-kicker i18n=text}

::: html step6-1
s6fin: Average n independent, identically distributed random numbers with finite standard deviation, and the average is centred at μ with width σ/√n, its shape tending to the normal distribution as n grows — whether the raw material is flat, lopsided or high at both ends. The exact distribution is the n-fold convolution of the raw probability table; the normal curve is its large-n approximation. How close the approximation is depends on the raw material: the more lopsided, or the more concentrated on one value, the larger n has to be.
formula: "mean of the average = μ, standard deviation = σ/√n\n(average − μ) ÷ (σ/√n) → standard normal (n → ∞)\n95% margin ≈ 1.96 × σ/√n"
boundary: Where it holds: the draws must be independent (correlated data, such as several respondents from one household, carry a smaller effective sample); they must come from one distribution, or at least no single term may dominate; σ must be finite (Cauchy fails); how large n must be for “roughly normal” depends on the raw material, and skewed or rare events need far more. The experiments and polls on this page are simulated; the exact distributions are computed, not simulated.
linksTitle: Where to next
lk1: Statistical inference, step 1: the sample mean has a distribution of its own, and inference uses it →
lk2: Binomial and normal, step 4: how large n must be before the normal approximation is good enough →
lk3: Risk pooling, step 1: put many people together and the loss per head steadies →
lk4: Monte Carlo, step 2: four times the samples, only half the error →
:::
