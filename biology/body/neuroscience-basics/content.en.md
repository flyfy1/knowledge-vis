---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
BIOLOGY · NEURAL SIGNALS {#eyebrow .eyebrow i18n=text}
:::

# Neuroscience Basics: From Rest to Spike {#title}

::: prose page-2
Start with the **resting potential**, push a stimulus across **threshold**, then use the refractory period to explain why neural firing has a speed limit. {#tagline .tagline}
:::

::: strings
nav0: 0 Resting potential
nav1: 1 Find threshold
nav2: 2 Spike & refractory
nav3: 3 Synthesis
:::

::: prose step0
STEP 0 · SETTLE THE MEMBRANE {#s0k .step-kicker i18n=text}
:::

## Resting potential is an ion-gradient ledger {#s0t}

::: prose step0-2
This compact model puts K⁺ leak and Na⁺ leak on one ledger: more K⁺ leak pulls the inside negative; Na⁺ leak pulls it upward. Tune both and watch the resting line move. {#s0e .explain}
:::

::: strings
kLeak: K⁺ leak
naLeak: Na⁺ leak
:::

::: prose step0-3
Teaching model only: relative permeability shifts the voltage; this is not a full Hodgkin–Huxley solver. {#s0hint .hint i18n=text}
:::

::: prose step1
STEP 1 · THRESHOLD {#s1k .step-kicker i18n=text}
:::

## A local change becomes all-or-none after threshold {#s1t}

::: prose step1-2
Below threshold, the membrane makes a small **graded potential**. Cross threshold and voltage-gated feedback drives a spike with a nearly fixed height. {#s1e .explain}
:::

::: strings
stimulus: stimulus
threshold: threshold
:::

::: prose step1-3
A stronger stimulus reaches threshold sooner; it does not lift one spike without limit. {#s1hint .hint i18n=text}
:::

::: prose step2
STEP 2 · FIRING CEILING {#s2k .step-kicker i18n=text}
:::

## The refractory period writes time into the speed limit {#s2t}

::: prose step2-2
After a spike, channels need to recover. The absolute refractory period blocks another spike; the relative period makes triggering harder. Tune frequency and recovery time to see the theoretical ceiling. {#s2e .explain}
:::

::: strings
pulse: input frequency
refractory: refractory period
:::

::: prose step2-3
The compact ceiling is 1000 ÷ refractory time (ms); real neurons add conduction, metabolism and network state. {#s2hint .hint i18n=text}
:::

::: prose step3
STEP 3 · SYNTHESIS {#s3k .step-kicker i18n=text}
:::

## Read neural signaling as three rules {#s3t}

::: prose step3-2
The resting potential sets the start, threshold splits graded change from spike, and the refractory period limits firing on a time scale. To go from one cell to the whole brain, see <a href="../../../psychology/cognition/how-the-brain-divides-its-work/#ch1">Parts of the Brain and What They Do, chapter 1</a>. {#s3e .explain}
:::

::: strings
rule1: rest
rule1v: gradients + leaks
rule2: threshold
rule2v: small change → spike
rule3: refractory
rule3v: sets the ceiling
:::

::: prose step3-3
After a stimulus crosses threshold, one action-potential peak usually: {#quizQ i18n=text}
:::

::: strings
quizA: keeps growing without limit
quizB: stays roughly fixed: all-or-none
quizC: immediately becomes resting voltage
foot: Bilingual interactive slice · Neuroscience Basics
good: Correct: stronger input mainly changes timing or spike count; one spike stays roughly fixed.
bad: Return to Step 1: threshold feedback makes one spike all-or-none.
:::
