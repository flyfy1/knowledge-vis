---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Statistical inference steps"
pageTitle: "Statistical Inference: Standard Error, Confidence Intervals and p-Values"
docTitle: "Statistical Inference: Standard Error, Confidence Intervals and p-Values"
tagline: "A bottling machine’s label says “500 mL per bottle”. You can’t measure every bottle it has ever filled; you can only pull a batch and measure those. The batch average comes out a little under 500. Is the machine really short-filling, or was this batch just low by chance? This page first shows how much a batch average wobbles on its own, then builds two tools from that: a confidence interval answers “where is the true average, roughly?”, and a p-value answers “if the label is honest, how unusual is this batch?”"
foot: "Statistical inference · Made by Claude Code (labs by claude-opus-5-5, merged and extended by claude-opus-5-6)"
category: "Probability & Statistics"
stage: "Senior"
langLabel: "Language"
:::

## What is statistical inference? The short answer {#step7 h2=s7t pre=1}

::: strings
nav7: "The answer first"
:::

The answer first {#s7k .step-kicker i18n=text}

Statistical inference means **answering a question about a whole population from one sample**, and stating how uncertain that answer is. The whole method rests on one ruler: the **standard error, SE = σ/√n**, which measures how far a sample mean x̄ typically lands from the population mean μ. With it in hand, two different questions get two different tools. {#s7e .explain}

::: html step7-1
t7r0a: "The question"
t7r0b: "The tool and its formula"
t7r0c: "Example (σ = 6, n = 16, x̄ = 497)"
t7r1a: "How much does x̄ wobble?"
t7r1b: "Standard error, SE = σ / √n"
t7r1c: "SE = 6 / √16 = 1.5 mL"
t7r2a: "Where is μ, roughly?"
t7r2b: "Confidence interval, x̄ ± z* · SE (95%: z* = 1.96)"
t7r2c: "[494.06, 499.94] mL"
t7r3a: "If μ = 500, how unusual is this batch?"
t7r3b: "z-score and p-value: z = (x̄ − μ₀)/SE, p = P(|Z| ≥ |z|)"
t7r3c: "z = −2.00, p = 0.046"
:::

The interval and the p-value answer different questions: the interval says how big the gap is, the p-value says whether the evidence is enough. They come from the same ruler, so at matching levels they agree — a 95% interval that leaves out 500 is exactly a batch that rejects “μ = 500” at α = 0.05. The formulas assume independent measurements, a known σ and a sample mean that is close to normal. When σ is unknown, estimate it with the sample standard deviation s, so SE = s/√n; see the questions below. The seven steps below walk the whole chain, and every one of them can be tried by hand. {#s7n .explain}

## One batch averages under 500. Does that prove the machine short-fills? {#step0 h2=s0t}

::: strings
nav0: "0 One batch"
:::

Step 0 · What we know {#s0k .step-kicker i18n=text}

This step asks: does the average of a batch change when you take another batch, and by how much? First, the objects. All the bottles the machine has filled form the **population**; its average fill is called μ (“mu”). That is the number we want and cannot see. We can only pull n bottles and measure them; that batch is a **sample**, and its average is the **sample mean** x̄ (“x-bar”). The machine’s spec sheet also tells us the **standard deviation** of a single bottle is σ = 6 mL (the standard deviation measures how spread out values are around their average, roughly how far a typical bottle sits from it; this page treats σ as known). The bottles here are **simulated**: the true μ is already set, and step 1 reveals it. {#s0e .explain}

::: html step0-1
s0lgBottle: "one bottle"
s0lgMean: "this batch’s average x̄"
s0lgPast: "earlier batch averages"
s0lgClaim: "the label’s 500 mL"
draw0: "Pull a batch (16 bottles)"
run0: "Pull 20 batches"
clear0: "Start over"
s0readout: "Batch {k}: the 16 bottles range from {min} to {max} mL; this batch averages x̄ = {m} mL.  |  {k} batches so far: averages from {lo} to {hi} mL, {below} of them under 500."
s0progress: "Pulling: {c}/{N} batches · "
c0top: "Latest batch: the fill of each of its 16 bottles (mL)"
c0bot: "Average x̄ of every batch so far (one dot per batch)"
:::

What to try: press “Pull a batch” a few times and compare the two rows. The top row is the latest batch’s single bottles, widely scattered; each dot in the bottom row is a whole batch’s average, packed much tighter but still jumping around. Then press “Pull 20 batches” and watch the bottom dots pile into a small hill. Takeaway: one x̄ below 500 says little until you know how much x̄ itself wobbles. {#s0hint .hint}

## How much does a batch average wobble, and do bigger batches wobble less? {#step1 h2=s1t}

::: strings
nav1: "1 Averages wobble"
:::

Step 1 · The sampling distribution {#s1k .step-kicker i18n=text}

This step asks: if you pulled many batches of n bottles each, how would their x̄ values spread out? Time to reveal the simulation’s truth: the real average is μ = 498 mL (the machine really does short-fill by 2 mL on average), with σ = 6 mL. Repeat the same sampling many times and line up every x̄: that spread is the **sampling distribution**. It is centred on μ, and its standard deviation gets its own name, the **standard error** (SE): how far x̄ typically lands from μ. For independent bottles, SE = σ / √n. Four times the bottles only halves the SE (see [[central-limit-theorem#step3|the central limit theorem]]). {#s1e .explain}

::: html step1-1
c1a: "1000 batch averages x̄: share landing in each 0.5 mL bin"
c1b: "Standard deviation of batch averages (mL) vs n"
s1lgHist: "simulated x̄"
s1lgCurve: "normal curve (centre 498, width SE)"
s1lgTrue: "true average μ = 498"
s1lgClaim: "claimed 500"
s1lgDot: "measured (each n you tried)"
nSlider: "Bottles per batch n"
replay1: "Replay these 1000 batches"
s1readout: "{prog}n = {n} bottles per batch, {N} batches: mean of the batch averages {mm} mL (truth 498); their standard deviation measured {s} mL · formula SE = 6/√{n} = {se} mL; {w} batches ({wp}%) land within 498 ± 1.96 × SE."
s1progress: "{c}/{N} batches pulled · "
:::

What to try: move only n, from 4 up to 100. On the left the hill gets narrower and taller while its centre stays on the green 498; on the right each n you try leaves a measured dot, and the dots follow the 6/√n curve. Across this page’s 7 values of n, the measured standard deviation is 0.96–1.05 times the formula, and the share of batches within 498 ± 1.96 × SE stays between 94.3% and 95.6%. The sampling distribution is close to normal (bell-shaped), which is why “centre ± 1.96 SE” captures about 95% of batch averages. What narrows is the spread of batch averages; single bottles still spread by 6 mL however many you pull. {#s1hint .hint}

## How far is this batch’s x̄ from 500, and in what units? {#step2 h2=s2t}

::: strings
nav2: "2 Measure the gap"
:::

Step 2 · The SE as a ruler {#s2k .step-kicker i18n=text}

This step asks: once you have one batch’s x̄, how do you decide whether it is far from 500 or close? For now, **suppose the label is telling the truth**: μ = 500. The claim under test is called the **null hypothesis**. If it holds, the sampling distribution of x̄ is a bell centred on 500 with width SE (see [[binomial-normal#step3|binomial and normal distributions]]). “3 mL short” alone means nothing: with n = 4, SE = 3 mL and a 3 mL gap is routine; with n = 100, SE = 0.6 mL and a 3 mL gap is wild. So use the SE as the ruler. The **z-score** z = (x̄ − 500) ÷ SE says how many standard errors x̄ sits from 500; a minus sign means below 500. {#s2e .explain}

::: html step2-1
c2: "Sampling distribution of x̄ if μ = 500 (scales: mL and z)"
s2lgCurve: "distribution of x̄ under the null"
s2lgBand: "500 ± 2 SE"
s2lgX: "your x̄"
xSlider: "This batch’s average x̄ (mL)"
s2readout: "x̄ = {x} mL, n = {n}: SE = 6/√{n} = {se} mL; z = ({x} − 500) ÷ {se} = {z}, so x̄ {dir}."
dirLow: "is {d} mL below 500, which is {az} SE"
dirHigh: "is {d} mL above 500, which is {az} SE"
dirEq: "equals 500 exactly"
unitML: "mL"
unitZ: "z"
:::

What to try: keep n = 16 and drag x̄ from 500 down to 497. In the readout z goes from 0 to −2.00, and the orange line reaches −2 on the lower scale. The green band is 500 ± 2 SE; if the null holds, about 95% of batch averages land inside it. Then hold x̄ = 497 and move n: the bigger n, the narrower the curve, and the same 3 mL gap turns into a bigger |z|. {#s2hint .hint}

## If the label is honest, how rare is a batch this far off? {#step3 h2=s3t}

::: strings
nav3: "3 p-value"
:::

Step 3 · The p-value {#s3k .step-kicker i18n=text}

This step asks: how do you turn “|z| SEs from 500” into a probability? The **p-value** is defined as follows: **assume the null hypothesis holds** (μ = 500) and pull one more batch; p is the probability that its x̄ lands at least as far from 500 as yours did, on either side. In the picture it is the area of the bell’s two tails (pink). So you don’t have to take the formula on faith, the page also pulls 4000 batches from a simulated machine whose average really is 500 and counts how many are at least as far off. You fix a threshold in advance, the **significance level** α (often 0.05): if p < α the result is called “significant” and the null is rejected (see [[hypothesis-testing#step0|hypothesis testing]]). {#s3e .explain}

::: html step3-1
c3: "Null world (μ = 500): 4000 batch averages x̄"
s3lgSim: "simulated x̄ (not as far off)"
s3lgExt: "at least as far off as yours"
s3lgTail: "formula: two tail areas = p"
s3lgX: "your x̄ and its mirror across 500"
replay3: "Replay these 4000 batches"
s3readout: "{prog}z = {z}; p-value (formula) {p}  |  simulation: {k} of {N} batches land at least {d} mL from 500, a share of {f}.{verdict}"
s3progress: "{c}/{N} batches pulled · "
s3sig: " p < 0.05: at the 5% threshold this batch counts as unusual, so “μ = 500” is rejected."
s3ns: " p ≥ 0.05: a gap like this is not rare when the label is true, so “μ = 500” is not rejected (which does not prove it)."
:::

What to try: keep n = 16 and slowly drag x̄ from 500 to 496. The pink tails and the pink bars shrink together, and in the readout the formula p and the simulated share fall together; at x̄ = 497 (z = −2) p ≈ 0.046, just under the 0.05 threshold. At every slider position on this page the simulated share is within 0.014 of the formula p. Keep in mind that p is computed in the world where μ = 500 is assumed. {#s3hint .hint}

::: html step3-2
quizPrompt: "Think: with n = 16 and x̄ = 497, p ≈ 0.046. Which sentence is right?"
quizA: "The chance that the label is true (μ = 500) is only 4.6%"
quizB: "If the label is true, the chance that another batch is off by at least 3 mL is about 4.6%"
quizC: "The chance that the machine short-fills is 95.4%"
check: "Check"
correct: "Right. A p-value is a probability about the data, computed assuming the null is true; it is not the probability that the null is true. To get “the probability that μ = 500” you would also need how confident you were about μ beforehand (the prior in Bayesian inference), and a p-value has no such ingredient."
wrong: "Look again: in which world is p computed? All 4000 batches in the picture come from a machine with μ = 500, and p only counts how many of them are this far off."
:::

## Skip “is it 500?” and ask “where is μ, roughly?” {#step4 h2=s4t}

::: strings
nav4: "4 Confidence interval"
:::

Step 4 · Confidence intervals {#s4k .step-kicker i18n=text}

This step asks: starting from one batch’s x̄, can you mark out a range for μ? A **confidence interval** is exactly that: x̄ ± z* × SE. z* is set by the **confidence level**: 95% uses z* = 1.96, because about 95% of x̄ values in the sampling distribution land within 1.96 SE of μ. The “95%” describes **the method**: draw an interval like this for every batch, and in the long run about 95% of them capture the true μ. Any single interval already computed either contains μ or doesn’t; there is no probability left in it. Each row below is one batch’s interval; in the simulation we know μ = 498, so each can be marked right or wrong. {#s4e .explain}

::: html step4-1
c4a: "One batch per row: its confidence interval (dot = x̄)"
s4lgHit: "captures μ = 498"
s4lgMiss: "misses"
s4lgTrue: "true average 498"
s4lgClaim: "claimed 500"
s4lgNominal: "nominal confidence level"
level: "Confidence level"
lv80: "80%"
lv90: "90%"
lv95: "95%"
lv99: "99%"
more4: "Pull 50 more batches"
clear4: "Clear the tally"
s4readout: "Set {s}: {c}/50 intervals capture the true 498 mL and {m}/50 contain 500 mL; each interval is x̄ ± {h} mL ({zs} × SE {se}).  |  Sets so far: {S}, intervals in all: {N}, of which {cp}% capture 498 (nominal {lv}%)."
c4b: "Running tally: share of intervals that capture 498"
:::

What to try: stay at 95% and press “Pull 50 more batches” a few times. Each set has about 2–3 pink rows (misses), and the running share hovers around 95%. Then click 80% and 99%: the batch averages stay the same, only the intervals shrink or stretch, and the pink rows multiply or vanish. Intervals and tests are two sides of one coin: a row whose 95% interval leaves out 500 is exactly a batch that rejects “μ = 500” at α = 0.05. Changing n draws fresh batches and clears the tally. {#s4hint .hint}

## The gap stays the same, so why does p shrink as you measure more bottles? {#step5 h2=s5t}

::: strings
nav5: "5 Significant ≠ big"
:::

Step 5 · Significant is not the same as big {#s5k .step-kicker i18n=text}

This step asks: does “significant” mean the gap is big, or that the evidence is strong? Fix a machine’s true average μ and assume you get a “typical” batch whose x̄ equals μ exactly (real batches wobble around μ, as in step 1). Then watch the 95% confidence interval and the p-value as n grows from 4 to 10000. The interval’s half-width 1.96 × 6/√n keeps shrinking, while the gap μ − 500 never changes. So with a big enough n even a tiny gap turns “significant”; and with a small n a real gap can come out “not significant”. That is a test with too little **power** (power: the chance a test detects a gap that really exists; [[hypothesis-testing#step3|hypothesis testing]]). {#s5e .explain}

::: html step5-1
c5a: "Typical batch (x̄ = μ): 95% interval vs n (mL)"
c5b: "p-value vs n (log scale)"
s5lgBand: "95% interval"
s5lgMu: "true average μ"
s5lgClaim: "claimed 500"
s5lgP: "p-value"
s5lgAlpha: "threshold 0.05"
s5lgStar: "n where 500 leaves the interval"
muSlider: "Machine’s true average μ (mL)"
nSlider5: "Bottles per batch n"
s5readout: "μ = {mu} mL ({d} mL under 500), n = {n}: interval [{lo}, {hi}] mL, p {p}, {verdict}. {star}"
s5sig: "significant (p < 0.05)"
s5ns: "not significant (p ≥ 0.05)"
s5star: "500 drops out of the interval only from n = {ns} bottles on; the gap itself stays {d} mL."
s5never: "This machine really averages 500 mL: however big n gets, a typical batch’s interval contains 500 and p = 1."
:::

What to try: set μ to 499.5 first (only 0.5 mL short, under a tenth of one bottle’s standard deviation) and drag n. Not until n reaches 554 bottles does 500 leave the interval and p drop below 0.05; beyond that p keeps falling while the gap stays 0.5 mL. Then set μ = 498 and n = 16: a real 2 mL shortfall, yet p ≈ 0.18, not significant. So read the two together: the p-value says whether the evidence is enough, the interval says how big the gap is. {#s5hint .hint}

## One batch, two questions, two tools {#step6 h2=s6t}

::: strings
nav6: "6 Wrap-up"
:::

Step 6 · Wrap-up {#s6k .step-kicker i18n=text}

The thread, step by step. **Step 0**: a batch average x̄ changes from batch to batch, so one number on its own says little. **Step 1**: over many batches, x̄ forms a bell centred on μ with width SE = σ/√n (the sampling distribution). **Step 2**: with the SE as a ruler, the z-score says how many SEs x̄ sits from the hypothesised value. **Step 3**: the p-value is the probability of data at least this far off if the hypothesis holds, not the probability that the hypothesis is true. **Step 4**: the confidence interval x̄ ± z*·SE answers “where is μ, roughly”, and 95% is the method’s long-run success rate. **Step 5**: bigger samples make “significant” easier to reach, so read the interval alongside to see how big the gap is. {#s6fin .explain}

::: html step6-1
formula: "SE = σ / √n\nz = (x̄ − μ₀) / SE\np = P(|Z| ≥ |z|)\nCI = x̄ ± z* · SE\n(95%: z* = 1.96)"
:::

Scope: the bottles on this page are simulated independent normal data with σ = 6 mL treated as known. In practice σ is usually unknown: you plug in the sample standard deviation s and swap z* for a t-distribution critical value, which widens the interval when n is small. If the data are not independent (bottles filled in the same run tend to run high or low together), σ/√n understates how much x̄ wobbles. With strongly skewed data and a small n, the normal approximation also breaks down. p < 0.05 is a convention, not a line between truth and falsehood; run enough tests and a few will come out “significant” by chance. {#s6b .boundary}

Where to go next: [[central-limit-theorem#step3|the central limit theorem]] (why σ/√n is the iron rule), [[hypothesis-testing#step5|hypothesis testing]] (what happens when you run many tests), [[bayes-updating#step6|Bayesian updating]] (“data given hypothesis” is not “hypothesis given data”), [[monte-carlo#step2|Monte Carlo methods]] (four times the samples, half the error), and [[what-standard-deviation-means#ch8|standard deviation versus variance]] (where the standard deviation and the standard error part ways). {#s6links .explain}

## A batch of 16 averaging 497 mL: the interval and the p-value {#step8 h2=s8t}

::: strings
nav8: "Worked example"
:::

Worked example {#s8k .step-kicker i18n=text}

Here are those three formulas on real numbers. A single bottle’s standard deviation is σ = 6 mL (from the spec sheet; this page treats it as known), n = 16 bottles were pulled, their average came out x̄ = 497 mL, and the label claims μ₀ = 500 mL. {#s8i .explain}

**Step one, the standard error.** SE = σ/√n = 6/√16 = 6/4 = **1.5 mL**. In words: pull 16 bottles again and the batch average will typically land about 1.5 mL from the true average. {#s8e1 .explain}

**Step two, the confidence interval.** 95% uses z* = 1.96, so the half-width is 1.96 × 1.5 = 2.94 mL and the interval is 497 ± 2.94 = **[494.06, 499.94] mL**. At 99% (z* = 2.576) the half-width becomes 3.86 mL and the interval [493.14, 500.86] does contain 500 — the higher the level, the wider the interval and the easier it is to capture μ. {#s8e2 .explain}

**Step three, z and p.** z = (497 − 500)/1.5 = **−2.00**: x̄ sits a full two standard errors below the claim. The two-sided p = P(|Z| ≥ 2) = **0.0455**, about 4.6% (from a standard normal table, or =2*(1-NORM.S.DIST(2,TRUE)) in Excel): if the label is honest, roughly one batch in twenty would be off by at least 3 mL. {#s8e3 .explain}

**Step four, read them together.** p = 0.046 < 0.05, so “μ = 500” is rejected at the 5% threshold, and correspondingly the 95% interval [494.06, 499.94] leaves 500 out. But the interval also gives the size of the gap: the true averages compatible with this batch run from about 494 to 500, a shortfall of 0 to 6 mL — and that is the number that decides whether the machine is worth stopping. {#s8e4 .explain}

Change n to 64 with the same x̄ = 497: the SE halves to 0.75 mL, z = −4.00, p = 0.000063, and the interval narrows to [495.53, 498.47]. The gap is still 3 mL, but the evidence is far stronger — which is exactly what step 5 is about. {#s8n .hint}

## The questions people ask about p-values and intervals {#step9 h2=s9t}

::: strings
nav9: "Q&A"
:::

Q&A {#s9k .step-kicker i18n=text}

What does a p-value actually mean? {#s9q1 .sub tag=h3 i18n=text}

A p-value is the probability, **assuming the null hypothesis holds**, of drawing data at least as far off as yours. It is a probability about the data, not about the hypothesis. p = 0.046 does not mean “a 95.4% chance the label is lying”; to get “the probability that μ = 500” you would first have to say how confident you were about μ beforehand, which is what [[bayes-updating#step6|Bayesian updating]] is for. A p-value has no such ingredient. {#s9a1 .explain}

Does a 95% interval mean μ has a 95% chance of being inside? {#s9q2 .sub tag=h3 i18n=text}

No. The 95% describes **the method’s** long-run success rate: draw x̄ ± 1.96·SE for every batch and about 95% of those intervals capture the true μ. Any one interval you have already computed either contains μ or does not; no probability is left in it. Step 4 draws 50 intervals row by row, and since the simulation knows μ, each one can be marked right or wrong on the spot. {#s9a2 .explain}

If p < 0.05, is the difference important? {#s9q3 .sub tag=h3 i18n=text}

No. A small p means the data fit the null badly, not that the gap is big. For a batch average 0.5 mL below 500, n = 16 gives p = 0.74 and n = 100 gives p = 0.40, neither significant; only at n = 554 does p drop below 0.05, and beyond that p keeps shrinking while the gap stays 0.5 mL. So report both: the interval for how big the gap is, the p-value for how badly the data fit the null. {#s9a3 .explain}

What if σ is unknown? {#s9q4 .sub tag=h3 i18n=text}

In practice it almost always is. Use the sample standard deviation s in its place (SE = s/√n) and swap z* for a **t-distribution** critical value with n − 1 degrees of freedom. For small n that value is noticeably larger (at n = 16, t* = 2.13 against z* = 1.96), so the interval is wider. The p-value then comes from the t-distribution too. With a small n this needs the individual values to be roughly normal. For large n the two barely differ. {#s9a4 .explain}

One-sided or two-sided? {#s9q5 .sub tag=h3 i18n=text}

Decide in advance, and be honest about it. This page is two-sided: what matters is filling wrongly, over or under. Use one-sided only when the opposite direction is genuinely of no interest beforehand. If x̄ falls on the side you chose in advance, the one-sided p is half the two-sided one (0.023 at z = −2 when testing only for short-filling); if it falls on the other side, the one-sided p is above 0.5. So picking the direction after seeing the data quietly doubles your threshold. {#s9a5 .explain}

How many bottles do I need? {#s9q6 .sub tag=h3 i18n=text}

Turn the interval formula around: to get a 95% half-width within d, you need n ≥ (1.96σ/d)². With σ = 6, a half-width of 1 mL needs n ≥ 138.3, so 139 bottles, and 0.5 mL needs n ≥ 553.2, so 554. This is about precision, not detection: with a true 0.5 mL shortfall, 554 bottles give only about an even chance of significance; an 80% chance takes about 1,131. Twice the precision costs four times the sample — that is the price of √n. {#s9a6 .explain}

