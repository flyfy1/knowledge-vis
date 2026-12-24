---
lang: en
---

::: strings
docTitle: "Chemical Equilibrium: K, Le Chatelier and Worked Examples"
back: ← Knowledge Index
pageTitle: Chemical Equilibrium
tagline: Let a small reaction settle, then add material, warm it up or give it a catalyst, and see where its balance goes.
category: Chemistry
stage: Senior high
navLabel: Step navigation
foot: Chemical Equilibrium · Still Moving at Balance
currentFrame: frame
total: total particles
countA: A count
countB: B count
why: Conclusion
dynamic: This is dynamic equilibrium: particles are still converting.
staticGuess: This would be static equilibrium: no conversions.
actual: "Actual: "
trueDynamic: dynamic equilibrium
falseGuess: Your bet was wrong; the event count shows conversions are still happening.
trueGuess: Correct bet: the event count shows conversions are still happening.
resetAll: Reset this step
direction: Direction
noChange: No disturbance yet
settle: At balance
:::

## What is chemical equilibrium? {#step0 h2=step0t}

::: strings
nav0: 0 At balance
:::

STEP 0 · AT BALANCE {#step0k .step-kicker i18n=text}

A reversible reaction is at **chemical equilibrium** when, in a closed container, the amounts of its reactants and products no longer change. At constant temperature the same balance is reached from either side. Where it lies is given by the **equilibrium constant K**: for aA + bB ⇌ cC + dD, **K = [C]<sup>c</sup>[D]<sup>d</sup> / ([A]<sup>a</sup>[B]<sup>b</sup>)**, using the concentrations at equilibrium. For a given reaction, K depends only on temperature. {#s0a .explain}

The numbers stay the same. Has the reaction stopped? {#s0h .sub tag=h3 i18n=text}

Start with a mixture already near balance. The number of B particles barely changes. Does that mean the reaction has stopped? Bet first, then reveal the event counter. {#step0e .explain i18n=text}

::: html step0-1
canvasLabel: A and B particle simulation canvas
:::

Blue is A, orange is B. Each dot is one particle in a fixed spot; a white ring marks a particle that converted in this frame (its colour flips in place). The event counter is accumulated from the simulation. {#step0note .hint i18n=text}

::: html step0-2
guessedMoving: My guess: still moving
guessedStopped: My guess: stopped
reveal: Reveal
reset: Reset this step
:::

Follow one particle {#s0h2 .sub tag=h3 i18n=text}

Place your bet first, then look at the strip below. It records a single particle, showing whether it was A or B in every frame so far. {#s0f .explain}

::: html step0-3
trackAria: The history of one particle, left to right in time; cyan while it is A, orange while it is B
:::

::: strings
trackWait: Place a bet or press Reveal above first.
trackRo: Up to frame {f}, times this particle has switched: {k}. It is now {s}. Over the same frames the number of B stayed between {lo} and {hi}. At equilibrium the forward and reverse reactions run at the same rate, so it is also called a dynamic equilibrium.
:::

::: strings
guessPrompt: Place your bet: did the reaction stop at balance?
events: conversion events
particleA: A particles
particleB: B particles
rateForward: forward rate
rateReverse: reverse rate
rateUnit: events/frame
balance: balance test
balanced: rates are close; the curve is flat
settling: not flat yet; keep watching
ratio: B share
netDirection: net direction
towardB: net change currently points toward B
towardA: net change currently points toward A
noNet: net change is near zero
:::

## Balance arrives when forward and reverse rates meet {#step1 h2=step1t}

::: strings
nav1: 1 Start from zero
:::

STEP 1 · START FROM ZERO {#step1k .step-kicker i18n=text}

Start with pure A. At first only the forward direction can fire; as B builds up, the reverse direction fires more often. The curve is drawn frame by frame as it plays; both rate readouts are moving averages of measured events over the latest 30 frames, not a pre-drawn curve. Switch to the B-rich start to verify that coming from the other side reaches the same B share. {#step1e .explain i18n=text}

::: html step1-1
play: Play
showRates: Show rate curves
chooseInitial: Choose initial state:
initialPureA: pure A
initialMixed: B-rich (1/4 A)
:::

The balance test is equal-ish rates, not equal A and B counts. {#step1hint .hint i18n=text}

::: strings
pause: Pause
hideRates: Hide rate curves
rateOverlay: rate curves
temp: Temperature
:::

## Push it: the system resists, but does not erase the push {#step2 h2=step2t}

::: strings
nav2: 2 Add material
:::

STEP 2 · DISTURBANCE 1: ADD MATERIAL {#step2k .step-kicker i18n=text}

Let the system settle, then inject a batch of A at frame 150. Compared with the same seeded run without the push, extra forward events appear in the frames right after it, the net change points toward B, and the curve settles at a new level. The readout also shows A and B levels before and after. {#step2e .explain i18n=text}

::: html step2-1
inputA: A particles to add
addA: Add A
:::

“Resist” means the opposing direction strengthens and blunts the external change; it does not mean the composition returns to its old value. {#step2hint .hint i18n=text}

Push it again and again, from either side {#qxh .sub tag=h3 i18n=text}

At any moment, take the ratio **Q = number of B ÷ number of A**. At balance Q equals K, here 0.67. While Q is below K, the forward reaction is the faster one, so A turns into B on balance and Q rises. While Q is above K, the reverse reaction wins and Q falls. Predict which way Q jumps when you add A, and when you add B, then try both. {#qxb .explain}

::: html step2-2
qxAlt: "Q over time: each addition makes it jump away from the dashed K line, and then it returns"
qxA: "Add 30 A"
qxB: "Add 30 B"
qxNote: "This chart shows the average behaviour. A real run with so few particles jitters around it, as in the chart above."
:::

::: strings
qxT: "Q = B/A over time (frames)"
qxRo0: "At balance: {a} A and {b} B, Q = {q} = K."
qxRo: "Adding 30 {w} took Q from {q0} to {q1}, {s} K. The net change ran toward {d} until Q was back at {q2}. Now {a} A and {b} B."
qxLo: "below"
qxHi: "above"
:::

::: strings
added: Added +{n} A particles at frame {f}
initial: Initial state
yes: yes
no: no
convertedNow: converted now
frames0to: frames 0–{f}
lastFrames: mean over the latest frames: {n}
flatSince: flat since frame {f}
pushWindow: In the {w} frames after the push
netEvents: net forward events (f−r)
withoutPush: ; same run without the push:
levels: mean levels (before → after re-settling)
crossMarks: Dashed lines: frame each run covers {p}% of the way
notFaster: catalyst not faster in this run
diffEndpoint: endpoints differ by {d} pp (≥3, not the same)
:::

## Temperature changes the balance point itself {#step3 h2=step3t}

::: strings
nav3: 3 Change temperature
:::

STEP 3 · DISTURBANCE 2: TEMPERATURE {#step3k .step-kicker i18n=text}

This page treats forward A → B as the endothermic direction: warming raises both probabilities, the forward one more, shifting balance toward B; cooling lowers both, the forward one more. The share is a measured mean over the final simulation window. {#step3e .explain i18n=text}

Start at baseline, then warm or cool: compare the final B share to see the balance point move, rather than only the arrival speed changing. {#step3bridge .hint i18n=text}

::: html step3-1
cool: Cool
normal: Baseline
warm: Warm
:::

In this chart temperature is qualitative: both probabilities change with different amplitudes; this is not a quantitative Arrhenius calculation. {#step3hint .hint i18n=text}

**Why does warming not speed both directions up by the same factor?** Every conversion has to clear an energy barrier, and the hotter it is, the better the odds. The direction with the higher barrier is the more sensitive to temperature. That is the endothermic direction, so warming speeds it up more and K grows. [[activation-energy#step2|Activation energy]] covers this exponential law, and example 3 in the worked examples puts numbers to it. {#s3a .explain}

Measure the balance at any temperature {#mth .sub tag=h3 i18n=text}

Now the barriers are 30 kJ/mol forward and 20 kJ/mol in reverse, so the forward reaction absorbs 10 kJ/mol. The line is the prediction, share of B = K/(1 + K). Set a temperature and press Measure: the page runs 240 particles and marks the share of B that it finds. {#mtb .explain}

::: html step3-2
mtAlt: "Share of B at balance against temperature: a rising line, with dots for the runs measured so far"
mtLab: "Temperature"
mtGo: "Measure"
:::

::: strings
mtT: "share of B at balance (%)"
mtRo0: "At {t} K, K = {k}. The prediction is {p}% B. Not measured yet."
mtRo: "At {t} K, K = {k}. Predicted {p}% B, measured {m}% B."
:::

::: strings
heatSensitive: this page treats forward as endothermic
equilibriumB: B share at balance
compare: Comparison
catalyst: Catalyst
noCatalyst: No catalyst
withCatalyst: With catalyst
timeToBalance: frames to cover {p}% of the way
endpoint: endpoint B share
sameEndpoint: same endpoint (difference {d} pp, <3)
faster: faster
:::

## A catalyst changes speed, not the endpoint {#step4 h2=step4t}

::: strings
nav4: 4 Catalyst
:::

STEP 4 · CATALYST {#step4k .step-kicker i18n=text}

Run two copies from the same initial state and the same random seed. The catalyst multiplies forward and reverse probabilities by the same factor. The chart overlays both B curves; compare the frame each run covers 80% of the way, and the final B share. {#step4e .explain i18n=text}

::: html step4-1
:::

A catalyst changes the time to balance, not the thermodynamic balance position. {#step4hint .hint i18n=text}

The reason is again the barrier. A catalyst opens a route with a lower one, and lowers it by the same amount in both directions, so both rates are multiplied by the same factor and their ratio, K, stays the same. {#s4a .explain}

Le Chatelier’s principle: what shifts an equilibrium {#s4h .sub tag=h3 i18n=text}

**Le Chatelier’s principle** says that when a system at equilibrium is disturbed, it shifts in the direction that partly offsets the change. It predicts the direction; K tells you how far. {#s4b .explain}

::: html step4-2
lcH1: Change
lcH2: Shift
lcH3: Does K change?
lc1: Add a reactant or remove a product (dissolved or gas)
lc1a: Toward the products
lc1b: "No"
lc2: Squeeze a gas mixture into a smaller volume
lc2a: Toward the side with fewer gas molecules; none if both sides have the same number
lc2b: "No"
lc3: Raise the temperature
lc3a: In the direction that absorbs heat
lc3b: "Yes"
lc4: Add a catalyst
lc4a: None; equilibrium is reached sooner
lc4b: "No"
lc5: Add an unreactive gas at constant volume
lc5a: None (ideal gases)
lc5b: "No"
:::

## How do you calculate with the equilibrium constant? {#step6 h2=step6t}

::: strings
nav6: Worked example
:::

WORKED EXAMPLES {#step6k .step-kicker i18n=text}

Which way will a reaction go? Compare Q with K {#s6h3 .sub tag=h3 i18n=text}

The **reaction quotient Q** has the same formula as K but uses the concentrations at this moment, whether or not the system is at equilibrium. {#s6d .explain}

::: html step6-3
qH1: Compare
qH2: Net reaction
qk1: "Q < K"
qk1a: Forward, making more product
qk2: Q = K
qk2a: None; the system is at equilibrium
qk3: "Q > K"
qk3a: Reverse, making more reactant
:::

Example 1: this page’s A ⇌ B model {#s6h1 .sub tag=h3 i18n=text}

In steps 1 to 4, at the baseline temperature, each A has a 0.02 chance per frame of turning into B and each B a 0.03 chance of turning back. There are 240 particles. {#s6a .explain}

::: html step6-1
ex1: "Equal rates: 0.02 × A = 0.03 × B, so K = B/A = 0.02/0.03 ≈ 0.67"
ex2: "With A + B = 240: A = 144 and B = 96, a B share of 40%"
ex3: "Now add 30 A. At that moment Q = 96/174 ≈ 0.55, below K, so the net change runs toward B"
ex4: "New balance with 270 particles: A = 162 and B = 108. The ratio is 0.67 again"
:::

Of the 30 particles added, 12 end up as B. A falls from 174 to 162 but not back to 144: the shift offsets only part of the push, and K has not moved. You can try this in step 2 with the slider at 30. That run settles at about 153 A and 117 B, not exactly 162 and 108: its particles convert at random, and with so few of them the counts wander by several either way. {#s6b .explain}

Example 2: H₂ + I₂ ⇌ 2HI {#s6h2 .sub tag=h3 i18n=text}

Start with 1.00 mol/L each of H₂ and I₂ and no HI. Take K = 50, about right near 450 °C. If x mol/L of H₂ reacts, the balance is [H₂] = [I₂] = 1.00 − x and [HI] = 2x. {#s6c .explain}

::: html step6-2
ex5: "K = (2x)² / (1.00 − x)² = 50"
ex6: "Take the square root: 2x / (1.00 − x) = 7.07"
ex7: "Solve: x = 7.07 / 9.07 ≈ 0.78"
ex8: "[H₂] = [I₂] ≈ 0.22 mol/L and [HI] ≈ 1.56 mol/L. Check: 1.56² / 0.22² ≈ 50"
:::

Example 3: how far does 40 K of warming move the balance? {#s6h4 .sub tag=h3 i18n=text}

Suppose A ⇌ B has a barrier of 30 kJ/mol forward and 20 kJ/mol in reverse. The difference, 10 kJ/mol, is the heat the forward reaction absorbs. At 300 K, K = 0.67. Rates change with temperature as e<sup>−E/RT</sup>. {#s6e .explain}

::: html step6-4
ex9: "From 300 K to 340 K the forward rate becomes 4.1 times as fast and the reverse rate 2.6 times"
ex10: "K becomes 0.67 × 4.12 / 2.57 ≈ 1.07"
ex11: "The share of B, K/(1 + K), rises from 40% to about 52%"
:::

Both directions are faster, so balance is also reached sooner; it moves only because they do not speed up equally. The barriers are chosen for illustration and do not belong to a real reaction. The last chart in step 3 uses the same barriers, so you can measure this there. The Warm button above it uses its own schematic factors, and the share of B rises less. {#s6f .explain}

## Explain “equilibrium” to someone else {#step5 h2=step5t}

::: strings
nav5: 5 Wrap-up
:::

STEP 5 · WRAP-UP {#step5k .step-kicker i18n=text}

Dynamic equilibrium means both directions are still happening, but their average rates per unit time match, so the macroscopic headcount stops changing visibly. Add material and the balance shifts; temperature changes the balance point; a catalyst only gets you there sooner. {#step5e .explain i18n=text}

::: html step5-1
modelTitle: Model boundary
modelBody: This page uses finite particles, discrete frames, and probabilistic A ⇌ B events to build intuition. The Cool and Warm buttons in step 3 are qualitative; the measuring chart below them uses e^(−E/RT) with barriers chosen for illustration; particle count is not a real concentration scale.
ratesLink: → Reaction rates: where the two rates come from
massLink: → Conservation of mass: why no atom is lost along the way
:::

## Questions people ask about chemical equilibrium {#step7 h2=step7t}

::: strings
nav7: Q&A
:::

QUESTIONS AND COMMON MISTAKES {#step7k .step-kicker i18n=text}

What are ten examples of chemical equilibrium? {#egh .sub tag=h3 i18n=text}

Each of these reactions runs both ways. The right-hand column says which change moves the balance. {#ega .explain}

::: html step7-1
egH1: "Reversible reaction"
egH2: "Where it matters, and what shifts it"
eg1: "N₂ + 3 H₂ ⇌ 2 NH₃"
eg1a: "Making ammonia for fertiliser. High pressure favours ammonia; heat favours the starting gases."
eg2: "2 SO₂ + O₂ ⇌ 2 SO₃"
eg2a: "Making sulfuric acid. Extra oxygen pushes it to the right."
eg3: "CO + H₂O ⇌ CO₂ + H₂"
eg3a: "Making hydrogen. It gives out heat, so a cooler reactor leaves less CO."
eg4: "CaCO₃ ⇌ CaO + CO₂"
eg4a: "Lime kilns. Heat and a draught that carries CO₂ away drive it to the right."
eg5: "CO₂(g) ⇌ CO₂(aq)"
eg5a: "Fizzy drinks. Opening the bottle lowers the pressure, and gas comes out."
eg6: "CO₂ + H₂O ⇌ H⁺ + HCO₃⁻"
eg6a: "Blood. Breathing out CO₂ pulls it to the left and makes blood less acidic."
eg7: "Hb + O₂ ⇌ HbO₂"
eg7a: "Haemoglobin (simplified). Oxygen loads in the lungs, where there is plenty, and unloads in working muscle."
eg8: "CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2 HCO₃⁻"
eg8a: "Caves and kettles. Water rich in CO₂ dissolves limestone; when CO₂ escapes, limescale forms."
eg9: "N₂O₄ ⇌ 2 NO₂"
eg9a: "A sealed tube in class. Heat turns the pale gas brown; ice water reverses it."
eg10: "acid + alcohol ⇌ ester + water"
eg10a: "Fruity-smelling esters. Removing the water gives more ester."
:::

Are the concentrations of reactants and products equal at equilibrium? {#q1 .sub tag=h3 i18n=text}

Usually not. The rates are equal; the amounts are whatever K requires. In example 1 the balance is 144 A to 96 B, and in example 2 there is about seven times as much HI as H₂. {#a1 .explain}

Does a large K mean a fast reaction? {#q2 .sub tag=h3 i18n=text}

No. K says how far the reaction goes, not how quickly. Hydrogen and oxygen have an enormous K for forming water, yet the mixture can sit unchanged at room temperature until a spark or a catalyst starts it. Speed is the subject of [[reaction-rates#step0|reaction rates]]. {#a2 .explain}

Does adding a reactant change K? {#q3 .sub tag=h3 i18n=text}

No. It changes Q. The reaction then runs until Q equals the same K again. For a given reaction only a change of temperature changes K. {#a3 .explain}

Do solids and pure liquids appear in K? {#q4 .sub tag=h3 i18n=text}

No. The concentration of a pure solid or liquid does not change as its amount changes, so it is left out. For CaCO₃(s) ⇌ CaO(s) + CO₂(g), K is simply [CO₂]. {#a4 .explain}

Why is ammonia made hot, if heating shifts the balance back? {#q5 .sub tag=h3 i18n=text}

N₂ + 3H₂ ⇌ 2NH₃ gives out heat, so a lower temperature would give a larger share of ammonia. It would also be far too slow. Plants accept a smaller share at roughly 400–500 °C with an iron catalyst, use high pressure because the product side has fewer gas molecules, and keep removing the ammonia while recycling the unreacted gas. {#a5 .explain}

Is equilibrium the same as a steady state? {#q6 .sub tag=h3 i18n=text}

No. A candle flame also looks constant, but only because wax and oxygen keep flowing in. A system at equilibrium stays as it is with nothing supplied. {#a6 .explain}

Where is equilibrium used next? {#q7 .sub tag=h3 i18n=text}

Acids are the most common case: [[acid-base-equilibrium#step1|the constant Ka]] is a K for a weak acid splitting in water, and [[buffer-capacity#step0|buffers]] rely on its shift. To see where K itself comes from, read [[which-way-reactions-go#ch6|Which Way a Reaction Goes, chapter 6]]. {#a7 .explain}
