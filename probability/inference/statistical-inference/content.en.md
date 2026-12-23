---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
PROBABILITY & STATISTICS · INFERENCE {#eyebrow .eyebrow i18n=text}
:::

# Statistical Inference: From Sample to Judgment {#title}

::: prose page-2
A sample is not the answer: watch sample means vary, write uncertainty as an interval, then measure how surprising the result would be if the null model were true. {#tagline .tagline}
:::

::: strings
nav0: 0 Sampling distribution
nav1: 1 Confidence interval
nav2: 2 Hypothesis test
nav3: 3 Synthesis
:::

::: prose step0
STEP 0 · SEE THE VARIATION {#s0k .step-kicker i18n=text}
:::

## Sample means have a distribution of their own {#s0t}

::: prose step0-2
Repeated samples do not give identical means. They stay near μ, while the standard error **SE = σ/√n** narrows as n grows. This curve is a teaching model, not a claim about a real study. For how a standard error differs from a standard deviation, see [[what-standard-deviation-means#ch8|Standard Deviation vs Variance, chapter 8]]. {#s0e .explain}
:::

::: strings
mean: population mean μ
sigma: population SD σ
n: sample size n
:::

::: prose step0-3
Increase n and the sampling distribution narrows. It describes how means vary, not how similar every individual becomes. {#s0hint .hint i18n=text}
:::

::: prose step1
STEP 1 · INTERVALS {#s1k .step-kicker i18n=text}
:::

## An interval binds an estimate to its uncertainty {#s1t}

::: prose step1-2
A confidence interval starts at the sample mean and adds a critical value times standard error: **x̄ ± z·SE**. “95%” describes long-run coverage of the repeated procedure, not a casual probability statement about this fixed interval. {#s1e .explain}
:::

::: strings
sampleMean: sample mean x̄
confidence: confidence level
:::

::: prose step1-3
Higher confidence widens the interval; larger n lowers SE and narrows it. The directions are different. {#s1hint .hint i18n=text}
:::

::: prose step2
STEP 2 · TESTING {#s2k .step-kicker i18n=text}
:::

## A p-value measures surprise under the null {#s2t}

::: prose step2-2
Standardize the gap: **z = (x̄ − μ₀)/SE**, then compute a two-sided p-value. A small p means the result is less common under this model; it is not the probability that the null is true or the size of the effect. {#s2e .explain}
:::

::: strings
nullMean: null mean μ₀
observed: observed mean x̄
testN: test sample size n
:::

::: prose step2-3
Changing n changes SE, so the same mean gap can produce different z and p. Statistical significance is not practical importance. {#s2hint .hint i18n=text}
:::

::: prose step3
STEP 3 · SYNTHESIS {#s3k .step-kicker i18n=text}
:::

## Turn inference into an explainable chain {#s3t}

::: prose step3-2
Put SE, intervals and p-values back on one chain: describe uncertainty first, then describe surprise under the model. They support reasoning; they do not make real-world decisions for you. {#s3e .explain}
:::

::: strings
rule1: interval
rule1v: estimate ± uncertainty
rule2: test
rule2v: gap ÷ standard error
rule3: boundary
rule3v: model ≠ verdict
:::

::: prose step3-3
The most accurate interpretation of a p-value is: {#quizQ i18n=text}
:::

::: strings
quizA: the probability the null is true
quizB: under a true null, the probability of data this extreme or more
quizC: the effect size itself
foot: Bilingual interactive slice · Statistical Inference
good: Correct: a p-value conditions on the null and describes surprise in the data.
bad: Return to Step 2: a p-value is neither the null’s probability nor the effect size.
:::
