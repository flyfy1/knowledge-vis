---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
MECHANICS · LEDGER VIEW {#eyebrow .eyebrow i18n=text}
:::

# Momentum & Collisions: Speed Is Not the Whole Story {#title}

::: prose page-2
Put mass, velocity, force and time on one causal chain: **momentum** is the motion ledger, **impulse** edits it, and a collision is the instant two ledgers reconcile. {#tagline .tagline}
:::

::: strings
nav0: 0 Momentum ledger
nav1: 1 Impulse
nav2: 2 Collision
nav3: 3 Stop safely
nav4: 4 Synthesis
:::

::: prose step0
Step 0 · Start the ledger {#s0k .step-kicker i18n=text}
:::

## Same speed, different mass, different momentum {#s0t}

::: prose step0-2
Momentum is **p = m·v**. Velocity carries direction, so left can be negative momentum; mass scales the motion ledger. Move both controls and watch arrow and number change together. {#s0e .explain}
:::

::: strings
mass: mass m
velocity: signed velocity v
:::

::: prose step0-3
Do not treat “fast” as the whole story: a heavier vehicle has more momentum at the same speed. {#s0hint .hint i18n=text}
:::

::: prose step1
Step 1 · Impulse {#s1k .step-kicker i18n=text}
:::

## Force times time is how much momentum changes {#s1t}

::: prose step1-2
Impulse is **J = F·Δt = Δp**. A force applied longer, or a larger force applied briefly, leaves a measurable momentum change. A rocket speeds up this way, by throwing its own gas backwards; see <a href="../../../engineering/flight/how-rockets-reach-orbit/#ch1">How Do Rockets Work in Space?, chapter 1</a>. {#s1e .explain}
:::

::: strings
force: force F
time: duration Δt
:::

::: prose step1-3
A negative force changes momentum in the opposite direction; both sides are recomputed from the controls. {#s1hint .hint i18n=text}
:::

::: prose step2
Step 2 · Collision {#s2k .step-kicker i18n=text}
:::

## A collision reconciles two conservation ledgers {#s2t}

::: prose step2-2
Elastic collisions also preserve kinetic energy; sticky collisions merge the bodies at one shared velocity. Switch modes and tune both masses and initial velocities. {#s2e .explain}
:::

::: strings
elastic: Elastic
sticky: Sticky
mass1: body 1 mass m₁
speed1: body 1 initial u₁
mass2: body 2 mass m₂
speed2: body 2 initial u₂
:::

::: prose step2-3
Read total momentum before/after; only elastic mode also keeps kinetic energy equal. {#s2hint .hint i18n=text}
:::

::: prose step3
Step 3 · Stop safely {#s3k .step-kicker i18n=text}
:::

## For the same momentum, more time means less average force {#s3t}

::: prose step3-2
Stopping removes **p = m·v**. Average force is **|Δp|/Δt**: stretch the stopping time and pressure drops while the ledger stays the same. {#s3e .explain}
:::

::: strings
stopMass: mass m
stopSpeed: initial speed v
stopTime: stopping time Δt
:::

::: prose step3-3
This is an ideal one-dimensional average-force model; real braking adds friction, tires and deformation limits. {#s3hint .hint i18n=text}
:::

::: prose step4
Step 4 · Synthesis {#s4k .step-kicker i18n=text}
:::

## Turn the three formulas into a reusable rule {#s4t}

::: prose step4-2
Compute the motion ledger with **p = m·v**, edit it with **J = F·Δt**, check total momentum in a collision, and trade longer stopping time for smaller average force. {#s4e .explain}
:::

::: strings
rule1: motion ledger
rule2: ledger edit
rule3: outside the collision
rule3v: boundary conditions
:::

::: prose step4-3
To reduce average braking force for the same momentum change, the direct move is to: {#quizQ i18n=text}
:::

::: strings
quizA: shorten stopping time
quizB: lengthen stopping time
quizC: make mass negative
foot: Bilingual interactive slice · Momentum & Collisions
good: Correct: spread the same Δp over a longer Δt and average force falls.
bad: Return to Step 3: F = Δp/Δt. The denominator must grow for average force to fall.
:::
