---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
Biology × neural signals {#eyebrow .eyebrow i18n=text fill=1}
:::

# Action potential: how one pulse travels {#title}

::: prose page-2
Push membrane voltage to threshold, then follow Na⁺ and K⁺ channels through a spike. Tune the controls to see all-or-none behavior and the refractory limit. {#tagline .tagline i18n=text fill=1}
:::

::: strings
nav0: 0 Find threshold
nav1: 1 Read the spike
nav2: 2 Track refractoriness
nav3: 3 Check the idea
:::

::: prose step0
Step 0 · Threshold is the divide {#s0k .step-kicker i18n=text fill=1}
:::

## Does a stronger stimulus make a taller spike? {#s0title}

::: prose step0-2
Resting membrane voltage is about **−70 mV**. A small stimulus leaves a graded local potential; once threshold is crossed, voltage-gated Na⁺ channels turn it into a full spike. Move the stimulus across threshold to find the all-or-none boundary. {#s0explain .explain fill=1}
:::

::: strings
stimulusLab: Stimulus
thresholdLab: Threshold
windowLab: View window
peakLabel: Peak voltage
stateLabel: Response type
latencyLabel: Threshold latency
s0hint: <strong>Causal chain:</strong> stimulus depolarizes the membrane → threshold is crossed → Na⁺ positive feedback drives voltage toward +30 mV. Capsaicin can supply such a stimulus to pain nerves; see <a href="../../../food/flavor/why-spicy-is-not-a-taste/#ch2">Why Spicy Is Not a Taste, chapter 2</a>.
next1: Continue: split the spike into phases →
:::

::: prose step1
Step 1 · Ion-channel handoff {#s1k .step-kicker i18n=text fill=1}
:::

## Why does the same curve rise, then fall? {#s1title}

::: prose step1-2
Na⁺ channels open quickly and voltage rises; then Na⁺ inactivates while K⁺ channels open. K⁺ efflux brings voltage down and briefly below rest. Move the time cursor to align the curve with channel states. {#s1explain .explain fill=1}
:::

::: strings
timeLab: Time in spike
leakLab: Leak current
naTitle: Fast inward current
:::

::: prose step1-3
Opens in depolarization, then inactivates. {#naBody i18n=text fill=1}
:::

::: strings
kTitle: Delayed outward current
:::

::: prose step1-4
Drives repolarization and hyperpolarization. {#kBody i18n=text fill=1}
:::

::: strings
leakTitle: Background leak
:::

::: prose step1-5
Gently pulls voltage back toward rest. {#leakBody i18n=text fill=1}
:::

::: strings
next2: Continue: what happens when spikes are too close? →
:::

::: prose step2
Step 2 · Refractoriness sets the ceiling {#s2k .step-kicker i18n=text fill=1}
:::

## Why can neural signals not accelerate forever? {#s2title}

::: prose step2-2
After a spike, Na⁺ channels must recover from inactivation and K⁺ channels must close. The absolute refractory period blocks another spike; the relative period needs a stronger stimulus. Tune frequency and refractory time to count the one-second limit. {#s2explain .explain fill=1}
:::

::: strings
freqLab: Input frequency
refractoryLab: Refractory period
inputLabel: Input pulses
outputLabel: Successful spikes
maxRateLabel: Theoretical limit
:::

::: prose step2-3
**Key distinction:** frequency coding changes how many spikes arrive per second, not the height of each all-or-none spike. {#s2hint .hint fill=1}
:::

::: strings
next3: Continue: test the idea →
:::

::: prose step3
Step 3 · Close the loop {#s3k .step-kicker i18n=text fill=1}
:::

## Read the curve as one causal sentence {#s3title}

::: prose step3-2
Choose the true statement. Feedback will show whether threshold, peak, and frequency coding got mixed together. {#s3explain .explain i18n=text fill=1}
:::

::: prose step3-3
Once a stimulus is already above threshold, doubling it makes one action potential: {#quizQ .quiz-question i18n=text fill=1}
:::

::: strings
qA: twice as tall
qB: about the same height, though firing frequency may change
qC: stop happening entirely
finishTitle: "Causal chain closed: "
finishBody: threshold triggers Na⁺ positive feedback, K⁺ efflux repolarizes the membrane, and refractoriness spaces all-or-none spikes into a codeable train.
foot: Bilingual interactive slice · Action potential
rest: rest
depolarization: depolarization
repolarization: repolarization
hyperpolarization: hyperpolarization
open: open
closed: closed
inactivated: inactivated
recovering: recovering
closing: closing
graded: graded potential
allOrNone: all-or-none
correct: Correct: stimulus strength does not make an already-triggered spike taller; coding usually appears in firing frequency.
wrong: One step off: threshold decides whether a spike fires, while channel feedback sets its peak; doubling stimulus does not double the peak.
phaseReadout: Now {phase}: Na⁺ {na}, K⁺ {k}, membrane voltage about {voltage} mV.
trainReadout: {input} inputs, {skipped} skipped by refractoriness, {output} action potentials out.
:::
