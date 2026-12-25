---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
PUBLIC HEALTH · EPIDEMIOLOGY {#eyebrow .eyebrow i18n=text}
:::

# Public Health: From Curves to Interventions {#title}

::: prose page-2
Put epidemic curves, test results and intervention trade-offs on one recomputable chain. **Teaching model only, not medical or public-health advice.** {#tagline .tagline}
:::

::: strings
nav0: 0 Epidemic curve
nav1: 1 Test readout
nav2: 2 Intervention ledger
nav3: 3 Synthesis
:::

::: prose step0
STEP 0 · CURVE {#s0k .step-kicker i18n=text}
:::

## R₀ drives growth; intervention bends the curve down {#s0t}

::: prose step0-2
Treat **R₀** as average new cases from one case. In this simple model it is three things multiplied: how many people a case meets per day, the chance that one contact passes the infection on, and how many days the case is infectious. The curve counts people ill at the same time: it starts rising exponentially at the effective R, but recovered people cannot be infected again, so **the pool of susceptibles shrinks** and the curve turns down by itself (a medieval case: <a href="../../../history/economy/what-the-black-death-changed/#ch5">how the Black Death ended</a>). Intervention lowers effective transmission; tune it and watch peak size and timing move. Shares online have a number like this too, usually far below 1; see [[why-some-things-go-viral#ch2|Why Do Some Things Go Viral?, chapter 2]]. {#s0e .explain}
:::

::: strings
r0: basic reproduction number R₀
intervention: intervention strength
days: days observed
:::

::: prose step0-3
SIR teaching model: 100,000 people starting from 10 cases, ill for 7 days on average, immune after recovery, uniform mixing, fixed parameters. Real spread adds age, space, behaviour, waning immunity and randomness. {#s0hint .hint i18n=text}
:::

::: prose step1
STEP 1 · TESTS {#s1k .step-kicker i18n=text}
:::

## A positive is not prevalence: split TP, FP, TN and FN {#s1t}

::: prose step1-2
Sensitivity asks “among people with disease, how many test positive?” Specificity asks “among people without disease, how many test negative?” Positive predictive value also depends on the **baseline prevalence**. {#s1e .explain}
:::

::: strings
prevalence: baseline prevalence
sensitivity: sensitivity
specificity: specificity
:::

::: prose step1-3
The same test can have a very different positive predictive value at a different baseline prevalence. {#s1hint .hint i18n=text}
:::

::: prose step2
STEP 2 · TRADE-OFF {#s2k .step-kicker i18n=text}
:::

## Lower peaks usually trade off coverage and time {#s2t}

::: prose step2-2
Intervention lowers effective R, so the peak is lower and later. The peak comes when susceptibles fall to 1/Rₑ of the population: from then on each case infects fewer than one other person. That is what the **herd-immunity threshold** 1 − 1/Rₑ means — here it is reached through mass infection. The ledger reports model curve height and test readouts; it does not make real-world policy claims. Sewage can show an epidemic too; see [[where-wastewater-goes#ch10|How Sewage Treatment and Septic Tanks Work, chapter 10]]. {#s2e .explain}
:::

::: strings
rMetric: effective R
peakMetric: peak share ill at once
ppvMetric: positive predictive value
npvMetric: negative predictive value
:::

::: prose step3
STEP 3 · SYNTHESIS {#s3k .step-kicker i18n=text}
:::

## Turn a curve into a checkable judgment {#s3t}

::: prose step3-2
State the model assumptions before reading the curve; split the test denominator before interpreting a positive; separate “lower peak” from “no transmission”. {#s3e .explain}
:::

::: prose step3-3
If baseline prevalence falls while sensitivity and specificity stay fixed, positive predictive value usually: {#quizQ i18n=text}
:::

::: strings
quizA: rises
quizB: falls
quizC: must stay unchanged
foot: Bilingual interactive slice · Public health teaching model
roNone: Rₑ = {re} ≤ 1: cases fall from day 0; no outbreak and no peak.
roSlow: Rₑ = {re}, barely above 1: no peak within {h} days; spread is very slow.
roPeak: Rₑ = {re} · peak on day {d} (orange dot), {p} ill at once. Only {s} are still susceptible then, i.e. 1/Rₑ = {inv}.
roLater: Rₑ = {re} · peak on day {d}, beyond the window (lengthen days observed); {p} ill at once then.
ivNone: Intervention {k}%: effective R {re} ≤ 1, spread dies out from the start.
ivSlow: Intervention {k}%: effective R {re}; still no peak within {h} days.
ivPeak: Intervention {k}%: effective R {re}; at the peak {p} are ill at once, on day {d}; about {f} are infected in the end.
good: Correct: the false-positive pool becomes larger relative to true positives, so PPV falls.
bad: Return to Step 1: PPV divides by TP + FP, and baseline prevalence changes that ratio.
:::
