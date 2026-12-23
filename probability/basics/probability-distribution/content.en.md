---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
Probability · A causal chain you can recompute {#eyebrow .eyebrow i18n=text fill=1}
:::

# Distributions, Mean & Variance · The Portrait of a Random Variable {#title}

::: prose page-2
Random does not mean “anything goes.” It is a weighted map: probability lays it out, expectation finds its balance point, variance measures spread, and a threshold turns those summaries into a decision. {#tagline .tagline i18n=text fill=1}
:::

::: strings
nav0: 0 See the distribution
nav1: 1 Mean is the balance point
nav2: 2 Variance is spread
nav3: 3 Read the tail
nav4: 4 Check the misconception
:::

::: prose step0
Step 0 · Hook {#s0k .step-kicker i18n=text fill=1}
:::

## Before you average, give every outcome its weight {#s0t}

::: prose step0-2
Each bar is an outcome; its height is its probability. Adjust the parameters and turn “random” from a slogan into a readable shape. {#s0e .explain i18n=text fill=1}
:::

::: strings
legendProbability: Probability P(X = x)
legendMean: Mean E[X]
legendThreshold: Threshold
presetLabel: Try a shape:
presetBalanced: Balanced
presetRight: Right-skewed
presetLeft: Left-skewed
presetWide: More spread
:::

::: prose step0-3
A bar is not a promise about the next trial. It is the share you approach after repeating the experiment many times. Read the shape before asking for a summary number. {#s0hint .hint i18n=text fill=1}
:::

::: strings
start: Follow the balance point ↓
:::

::: prose step1
Step 1 · Weighted average {#s1k .step-kicker i18n=text fill=1}
:::

## The mean is not the tallest bar; it is the probability-weighted balance point {#s1t}

::: prose step1-2
Multiply every outcome by its probability and add those contributions. The line lands at the distribution’s balance point, which need not be a bar’s peak. {#s1e .explain i18n=text fill=1}
:::

::: strings
centerLabel: Center
spreadLabel: Spread
skewLabel: Skew
meanMetric: Mean E[X]
meanUnit: outcome units
modeMetric: Mode (tallest bar)
modeUnit: most likely single outcome
meanGapMetric: Mean − mode
meanGapUnit: skew can pull them apart
:::

::: prose step1-3
Treating “mean = most likely value” as a definition fails on a skewed distribution. The mean is where the weighted bars would balance on a seesaw. {#s1hint .hint i18n=text fill=1}
:::

::: prose step2
Step 2 · Distance from the center {#s2k .step-kicker i18n=text fill=1}
:::

## Variance turns “how spread out?” into one number {#s2t}

::: prose step2-2
The farther an outcome is from the mean, the larger its squared cost. Variance averages those costs with probability; standard deviation returns to the original units. For the difference between the two, see [[what-standard-deviation-means#ch4|Standard Deviation vs Variance, chapter 4]]. {#s2e .explain fill=1}
:::

::: strings
varianceMetric: Variance Var(X)
varianceUnit: squared units
sdMetric: Standard deviation σ
sdUnit: outcome units
:::

::: prose step2-3
The same mean can come with a narrow or wide distribution, so the same average does not mean the same risk. {#s2hint .hint i18n=text fill=1}
:::

::: prose step3
Step 3 · Return to a real question {#s3k .step-kicker i18n=text fill=1}
:::

## The useful question is often “at least this large?” {#s3t}

::: prose step3-2
Move the threshold and the bars to its right are highlighted. A tail probability connects the whole distribution to an action: enough inventory, an on-time latency, a passing score. {#s3e .explain i18n=text fill=1}
:::

::: strings
thresholdLabel: Threshold k
tailMetric: Right-tail probability
tailUnit: at or above threshold
zMetric: Standard deviations from mean
zUnit: threshold location
:::

::: prose step3-3
Do not translate “the mean is 5” into “every trial will be near 5.” The mean is a repeated-trial balance point; the tail answers whether this trial crosses the line. {#s3hint .hint i18n=text fill=1}
:::

::: prose step4
Step 4 · Misconception check {#s4k .step-kicker i18n=text fill=1}
:::

## Which sentence is most accurate? Guess, then let the distribution answer {#s4t}

::: prose step4-2
The shape changes with your parameters. Pick the explanation you trust; feedback will identify which quantity the other choices confuse. {#s4e .explain i18n=text fill=1}
:::

::: strings
quizMode: The mean is the tallest bar
quizMean: The mean is the probability-weighted balance point
quizTail: Knowing the mean tells you every outcome
formulaSummary: Write the whole chain in four lines
reset: Reset the default distribution
:::

::: prose step4-3
Concept basis: definitions of a discrete random variable, expectation and variance. The finite bars are a visual approximation; every number is recomputed from the current bars. {#sources .sources i18n=text fill=1}
:::

::: strings
footer: A distribution is not an answer. It is a starting point that lets the answer be recomputed.
meanReadout: The balance point is {mean}; the tallest bar is {mode}. Current skew separates them by {gap}.
spreadReadout: The standard deviation is about {sd}: a typical outcome is about {sd} units from the balance point.
tailReadout: The chance of reaching {threshold} or higher is {probability}; that is the answer to this threshold question.
feedbackMode: The tallest bar is the mode {mode}; the mean is {mean}. The mode asks “which single point is highest?” while the mean asks “where does the weighted shape balance?”
feedbackMean: Correct: mean {mean} is the balance point, while standard deviation {sd} describes the spread around it. It does not promise the next result equals {mean}.
feedbackTail: This mixes up the mean and one trial. At threshold {threshold}, the right-tail probability is {probability}; the distribution gives the chance of crossing the line.
chartTitle: Adjustable discrete probability distribution
chartDesc: Bars show outcome probabilities, the green line is the mean, and the pink line is the threshold.
:::
