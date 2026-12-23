---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
ECOLOGY × DYNAMICAL SYSTEMS {#eyebrow .eyebrow i18n=text fill=1}
:::

# Population ecology: growth reshaped by feedback {#title}

::: prose page-2
Let a population grow, then return finite resources and predators to the system. Drag the parameters and watch one extra individual change the next moment. {#tagline .tagline i18n=text fill=1}
:::

::: strings
nav0: 0 Growth first
nav1: 1 Carrying-capacity feedback
nav2: 2 Add a predator
nav3: 3 Check the chain
:::

::: prose step0
Step 0 · Start with one curve {#s0k .step-kicker i18n=text fill=1}
:::

## Why does growth accelerate when nothing limits it? {#s0title}

::: prose step0-2
Each individual can leave offspring, so intrinsic rate **r** amplifies the current count. Feel exponential growth first, then turn the resource feedback back on and watch the curve bend. {#s0explain .explain fill=1}
:::

::: strings
n0Lab: initial count N₀
rLab: intrinsic rate r
kLab: carrying capacity K
timeLab: time t
nowLabel: current N
rateLabel: net growth now
gapLabel: distance to K
:::

::: prose step0-3
**Causal chain:** more individuals → thinner resource share → lower net growth per individual. {#s0hint .hint fill=1}
:::

::: strings
next1: Continue: draw “resources run out” as feedback →
:::

::: prose step1
Step 1 · K is not a wall {#s1k .step-kicker i18n=text fill=1}
:::

## Why does growth stop near K? {#s1title}

::: prose step1-2
Put population N on the x-axis and **dN/dt** on the y-axis. Its sign says whether a population below K grows and one above K returns. {#s1explain .explain fill=1}
:::

::: strings
s1hint: K is a feedback equilibrium, not a hard wall that can never be crossed. A disturbance can move N to either side.
next2: Continue: add a predator →
:::

::: prose step2
Step 2 · Two populations rewrite each other {#s2k .step-kicker i18n=text fill=1}
:::

## Why does a predator make prey oscillate? {#s2title}

::: prose step2-2
Keep the logistic feedback and add predation. More prey supports predator growth; fewer prey later reduces predators. The delay between them makes waves. {#s2explain .explain fill=1}
:::

::: strings
predLab: predation pressure a
mortLab: predator mortality m
prey: prey N
predator: predator P
:::

::: prose step2-3
### Fold the time series into a phase plane {#phaseTitle fill=1}

Use the same data in a different coordinate system: prey N on x, predator P on y. A loop means their peaks are offset instead of rising and falling together. {#phaseExplain .phase-explain i18n=text fill=1}
:::

::: prose step2-4
**Notice:** this is not a static “more predators means fewer prey” answer; feedback changes both populations at the next moment. {#s2hint .hint fill=1}
:::

::: strings
next3: Continue: check one misconception →
:::

::: prose step3
Step 3 · Close the chain {#s3k .step-kicker i18n=text fill=1}
:::

## Turn the curve into a causal sentence {#s3title}

::: prose step3-2
Choose the statement you think is correct. Feedback will tell you whether you mixed up population, growth rate, or equilibrium. {#s3explain .explain i18n=text fill=1}
:::

::: prose step3-3
When N = K, logistic net growth dN/dt is: {#quizQ .quiz-question i18n=text fill=1}
:::

::: strings
qA: maximum, because there are most individuals
qB: 0, because resource feedback cancels growth
qC: negative, because carrying capacity kills individuals
finishTitle: "Causal chain closed: "
finishBody: Rate r creates change, K feeds resource limits back into N, and predators couple the trajectories of two populations.
foot: Bilingual interactive slice · Population ecology
good: Correct: at N=K, resource limits exactly cancel intrinsic growth.
bad: Look at Step 1: dN/dt = rN(1−N/K). Substituting N=K gives 0.
:::
