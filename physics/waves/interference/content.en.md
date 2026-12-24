---
lang: en
---

::: strings
docTitle: "Wave Interference: Constructive vs Destructive, with Examples"
back: ← Knowledge Index
pageTitle: Wave Interference
tagline: Two waves meet: some points get livelier, others go completely still — and the pattern of loud and quiet never moves. Starting from one wave's vibration, verify for yourself that the path difference decides reinforcement and cancellation.
foot: Wave Interference · One Interaction per Step
navLabel: Step navigation
nav0: 0 One wave
nav1: 1 Two sources
nav2: 2 A steady pattern
nav3: 3 Phase & addition
s3instant: Same P=({x}, {y}), same time t≈{time}s: y₁≈{a}A, y₂≈{b}A, y₁+y₂≈{sum}A. Instantaneous displacement is not cycle amplitude.
nav4: 4 Self-check
nav5: 5 Wrap-up
:::

## What is wave interference? {#step0 h2=s0t h2part=1}

::: html step0-1
s0k: Step 0
:::

**Wave interference** is what happens when waves of the same kind meet: at every point, the displacement is the sum of the displacements each wave would cause alone. Where the waves arrive in step they reinforce each other, which is **constructive interference**. Where they arrive exactly out of step they cancel, which is **destructive interference**. If the sources share one frequency and keep a fixed phase difference (one is always the same part of a cycle ahead of the other), the strong and still places stay put and form an **interference pattern**. {#s0a .explain}

::: html step0-3
foH1: "Interference"
foH2: "Path difference (sources in step)"
foH3: "Result for two equal waves of amplitude A"
fo1: "Constructive<br>(waves arrive in step)"
fo1a: "0, λ, 2λ, 3λ …"
fo1b: "Amplitude 2A: the strongest motion"
fo2: "Destructive<br>(crest meets trough)"
fo2a: "½λ, 1½λ, 2½λ …"
fo2b: "Amplitude 0: a still point"
fo3: "In between"
fo3a: "Any other value"
fo3b: "Amplitude between 0 and 2A"
:::

Here λ is the **wavelength**, the distance from one crest to the next. The **amplitude** A is the farthest a point moves from rest. The **path difference** is how much farther one wave has travelled than the other. Steps 1 and 2 let you test each row. {#s0b .explain}

Read one wave first: every point just vibrates in place {#s0h .sub tag=h3 i18n=text}

::: html step0-2
s0e: This step answers: when a wave passes, how exactly does one point on the water move? The upper picture is the top view: a **wave source** (the point emitting the wave) ripples the surface, concentric rings spread outward; bright rings are crests (the surface at its highest), dim rings are troughs. P is a small wood chip floating on the surface. The left half of the lower picture is the side profile: the horizontal axis is distance r from the source, the vertical axis is the **displacement y** of the surface above its rest level; the distance between two neighbouring crests is the **wavelength λ** (marked on the plot). The **amplitude A** is the largest displacement; the period T is the time P takes for one full vibration — here T = 4 s. Drag P (or use the sliders) and watch the bottom-right curve of P's displacement over time: P only bobs up and down, it does not drift away with the rings — a wave carries vibration, not the water itself. (Real water also sways a little back and forth as a wave passes; this page keeps only the up-and-down part.) This page treats simple harmonic waves only: each point's displacement varies sinusoidally in time.
canvasLabel: Interactive diagram for this step; see the text above for how to operate it
lamLab: Wavelength λ (length units)
pxLab: P's x position (arrow keys work)
pyLab: P's y position (arrow keys work)
pause: ⏸ Pause
s0hint: What to watch, in order: first P itself (it only moves up and down), then the rings running outward — “the point stays, the pattern runs” is what a wave is.
:::

::: strings
play: ▶ Play
s0ro: λ = {lam}; P is at distance r = {r} from the source; P's displacement right now is y = {y} (swinging between −1 and 1, A = 1).
srcLab: Source
profTitle: Side view of the wave
traceTitle: P's height over time
:::

## Two sources: reinforcement or cancellation — only the path difference decides {#step1 h2=s1t h2part=1}

::: html step1-1
s1k: Step 1
s1e: This step answers: add a second source — which points get stronger, which get weaker? Sources S₁ and S₂ ripple together with the same frequency, wavelength and starting phase. Any point P receives both waves at once, and its displacement at every instant is the **sum** of the two waves' displacements — superposition (<a class="fourier-link" href="../../../signal/transforms/fourier/#step2">Step 2 of the Fourier page is all about this: a complex waveform = simple waves added →</a>). The difference of P's distances to the two sources is the **path difference Δr**. Drag P around and watch the three curves below: each wave's displacement at P, and their sum. At some points the two waves always rise and fall together and the combined amplitude reaches 2A; at others they always oppose each other, the sum stays 0 forever, and the point never moves — a **still point**. Why does the path difference decide? One extra wavelength delays the second wave by one whole period, so the two are back in step. Half a wavelength delays it by half a period, so one wave is at a crest when the other is at a trough.
btnMax: Move P to a reinforcement point (Δr = 0)
btnMin: Move P to a still point (Δr = λ/2)
:::

::: strings
s1ro: r₁ = {r1}, r₂ = {r2}, path difference Δr = {dr}, i.e. Δr = {n}λ; the combined amplitude at P is {amp}A (single-wave amplitude A = 1).
clsMax: Reinforcement: the two waves arrive at P in step, rising and falling together; the combined amplitude is twice a single wave's.
clsMin: Cancellation: the two waves arrive at P exactly out of step; at every instant their displacements are exact opposites and sum to 0 — P is a still point and never moves.
clsMid: Neither full reinforcement nor full cancellation: amplitude is between 0 and 2A. Small motion is not an always-still point.
clsWordMax: reinforcement point
clsWordMin: still point
clsWordMid: intermediate interference
y1Lab: Wave 1 at P
y2Lab: Wave 2 at P
sumLab: Sum
silentMark: Still
stillPt: still point
:::

## Why the pattern is steady: strong and still points each trace a family of hyperbolas {#step2 h2=s2t h2part=1}

::: html step2-1
s2k: Step 2
s2e: This step answers: the ripples look like a jumble — why call the pattern steady? Join all points with Δr exactly kλ (k = 0, 1, 2, …) and you get a family of hyperbolas — the **reinforcement lines** (green); join all points with Δr exactly (k+½)λ and you get a second family — the **still lines** (red, dashed). Turn on the envelope view: the animation keeps playing and these lines do not move at all, because whether a point is reinforced or cancelled is fixed by its path difference alone, not by time. Drag the λ slider: the smaller λ, the more densely the two families pack. Conditions: the two sources must share one frequency with a constant phase difference.
envLab: Envelope view: overlay reinforcement and still lines
legMax: — Reinforcement Δr = kλ
legMin: ┄ Still Δr = (k+½)λ
:::

::: strings
s2ro: P: Δr = {dr} = {n}λ (λ = {lam}); combined amplitude = {amp}A.
:::

Try to break the pattern {#s2h2 .sub tag=h3 i18n=text}

Bright places on this map swing the most, and dark places hardly move. The wavelength of S₁ is fixed at 2 units. Change how far apart the sources are, then let S₂ run slightly faster than S₁ and press Play. The curve below the map shows the water at the fixed point Q. {#s2b .explain}

::: html step2-2
w7a: "Map of the swing size around the two sources"
w7b: "Water height at Q over 40 s"
d7L: "Distance between the sources d"
q7L: "Frequency of S₂ ÷ frequency of S₁"
p7: "Play / pause"
z7: "Back to t = 0"
:::

What to try: keep the ratio at 1 and pull the sources apart. More and more bright bands fan out, because the path difference can reach more multiples of λ. Then set the ratio to 1.1 and press Play. The bands now sweep across the water, and the motion at Q swells and fades. With unequal frequencies the pattern exists only for a moment. {#s2bh .hint i18n=text}

::: strings
r7d: "d = {d} = {n}λ."
r7a: "Lines crossing between the sources: {l} of strongest swing, {s} still."
r7s: "Same frequency: this map does not change with time. At Q the swing stays at {b}A."
r7b: "S₂ is {p}% faster, so it gains one full wave on S₁ every {t} s. That is how long one swell and fade takes at Q. At t = {now} s the swing at Q is {b}A."
:::

## Keep the same point and time; change only relative phase {#step3 h2=s3t h2part=1}

::: html step3-1
s3k: Step 3
s3e: Phase marks progress through a cycle. The source phase difference φ is measured in radians (one turn is 2π). Editing φ pauses and keeps the current P and time t; all traces are immediately recalculated. Arrival phase also includes propagation: **δ=φ−2π(r₂−r₁)/λ**. Here Δr = r₂ − r₁ keeps its sign: it is negative when P is nearer to S₂. In steps 1 and 2 the sign did not matter; with a phase difference φ it does.
:::

The curves show the last two cycles, calculated for the settings you have now; change a setting and they are redrawn from the start. Right-end dots show the same instant. The first two rows span ±A; the sum row spans ±2A. Do not compare screen heights across these different scales. Cycle amplitude is the largest excursion, so a zero sum now does not imply zero amplitude. {#phaseTrace .hint i18n=text}

::: html step3-2
phaseSlider: Source phase φ/π (0–2; editing pauses)
:::

Predict: keep P equidistant and compare φ=0, 0.5π, π, 2π. The cycle amplitudes are 2A, √2A, 0, 2A. Then move P to either side and compare the signed propagation distance. Editing φ does not move P or advance the clock. {#phaseTask .hint i18n=text}

::: html step3-3
phiLab: Phase difference φ:
phi0: φ = 0 (in-phase start)
phiPi: φ = π (opposite start)
phaseReset: Reset step 3 & pause
:::

Model: linear sinusoidal waves of the same frequency, equal received amplitudes and fixed phase difference (coherence). A=1 is normalized displacement and T=4s is a teaching setting. Spreading, attenuation, reflection and dispersion are omitted. Rings illustrate crest positions, not a fluid solution. Still points use only floating-point-scale tolerance; near cancellation remains nonzero and tiny amplitudes are not rounded to an exact zero. {#phaseScope .hint i18n=text}

::: html step3-4
phaseEnergyTitle: Amplitude is not intensity
phaseEnergy: Amplitude is maximum displacement; intensity is average energy flow per area. Only under the appropriate same-medium, same-frequency traveling-wave assumptions does average intensity scale with amplitude squared. Do not call 2A “twice the intensity”. This page calculates neither energy flux in the 2D field nor source power, and cancellation at one point does not mean energy is destroyed.
phaseEnergySource: OpenStax 16.4 · wave energy and power ↗
phaseMap: Back to the atlas: superposition & interference →
phaseSource: OpenStax 16.5 · add waves at the same point ↗
:::

::: strings
s3ro: Signed path difference Δr={d} ({n}λ); source phase φ={phi}π rad, arrival phase δ≈{delta}π rad. Cycle amplitude B=2A|cos(δ/2)|≈{amp}A.
:::

## Self-check: three questions, one ruler — the path difference {#step4 h2=s4t h2part=1}

::: html step4-1
s4k: Step 4
s4e: For each question, work out Δr/λ yourself first, then pick an option. A correct answer locks; a wrong one lets you think and retry.
q1q: Q1 · A point has path difference Δr = 1.5λ to the two sources, which start in phase (φ = 0). This point is…
q1o0: a reinforcement point
q1o1: a still point (cancellation)
q1o2: sometimes reinforced, sometimes cancelled
q2q: Q2 · In the plot below P is fixed with Δr = 1 unit. First read its verdict at λ = 2, then use the button to halve λ to 1 and re-judge. Question: after halving λ, this point becomes…
lamToggle: Toggle λ: 2 ↔ 1 (re-judge)
q2o0: still a still point
q2o1: a reinforcement point
q2o2: a partially reinforced point
q3q: Q3 · True or false: “A still point in an interference pattern is still because neither wave ever reaches it.”
q3o0: True
q3o1: False
resetQuiz: Reset the self-check (clear score)
:::

::: strings
q1ok: Correct. Δr/λ = 1.5 is a half-integer: the waves arrive exactly out of step and cancel at every instant — a still point, still forever.
q1no: Compute again: Δr/λ = 1.5. Whole multiples reinforce, half multiples cancel; the pattern is steady, so a still point never changes with time.
q2demo: λ = {lam}: P has Δr = 1, so Δr/λ = {n} → {cls}.
q2ok: Correct. Halving λ moves Δr/λ from 0.5 to 1 — from half-integer to integer — so the former still point is now reinforced. The verdict reads Δr/λ, never Δr alone.
q2no: Look at the live bench above: after toggling λ, what did Δr/λ become? Integer → reinforcement, half-integer → still point.
q3ok: Correct — the statement is false. Both waves do reach the still point: in Step 1's traces each wave is visibly still moving there; their displacements are simply exact opposites at every instant and sum to 0.
q3no: Go back to Step 1, park P on a still point and watch the traces: each wave's displacement at P is not zero — they are exact opposites.
score: Self-check: {k}/3 answered correctly.
:::

## Wrap-up: interference in three sentences {#step5 h2=s5t h2part=1}

::: html step5-1
s5k: Wrap-up
s5e: This page started from one wave's vibration: a wave carries vibration, not matter. Once two waves meet, each point's fate is decided by its path difference (and the starting phase difference), so the strong–weak pattern is fixed by geometry alone.
card1t: 1 · Adding is the whole mechanism
card1: Every point's displacement is the sum of the two waves' displacements. Reinforcement and cancellation are not two mechanisms — they are the two extremes of one addition: in step gives 2A, exactly opposed gives 0.
card2t: 2 · The path difference decides
card2: In-phase sources: Δr = kλ reinforces, Δr = (k+½)λ cancels. With a phase difference φ, convert φ into cycles and combine it with Δr/λ: a whole number reinforces, a half number cancels.
card3t: 3 · Geometry fixes the pattern
card3: Reinforcement points trace one family of hyperbolas, still points another, and neither drifts with time; the smaller λ, the denser both families. The premise: same frequency, constant phase difference.
slitNote: Light is a wave too: double-slit interference keeps the same ledger — fringe positions on the screen are likewise set by path differences. The fringe-spacing formula is worked out on the double-slit page, linked from step 7.
linkFourier: Adding waveforms: a complex waveform = simple waves added — the superposition principle on the Fourier page →
linkTrig: Where a sine wave comes from: a circle's projection, unrolled, is a sine wave →
:::

## Worked examples: will this point be loud or quiet? {#step6 h2=s6t}

::: strings
nav6: 6 Examples
:::

Step 6 {#s6k .step-kicker i18n=text}

Two loudspeakers playing the same note {#s6h1 .sub tag=h3 i18n=text}

::: html step6-1
ex1: "Two loudspeakers play 680 Hz in step. Sound travels at about 340 m/s, so the wavelength is λ = 340/680 = 0.50 m."
ex2: "You stand 3.00 m from one and 4.25 m from the other. The path difference is 1.25 m = 2.5λ."
ex3: "That is a half-integer number of wavelengths, so the interference is <b>destructive</b> and you are at a quiet spot. In a real room the sound rarely vanishes, because echoes arrive too and the two waves are not equally strong."
:::

A point on this page {#s6h2 .sub tag=h3 i18n=text}

::: html step6-2
ex4: "In step 1 the sources stand at (−3, 0) and (3, 0), and λ = 2. Take P at (1.5, 1.5)."
ex5: "The distances are r₁ = √(4.5² + 1.5²) ≈ 4.74 and r₂ = √(1.5² + 1.5²) ≈ 2.12, so Δr ≈ 2.62 ≈ 1.31λ."
ex6: "The amplitude is 2A × |cos(π × 1.31)| ≈ <b>1.12A</b>: neither reinforcement nor cancellation. Drag P there to compare the readout."
:::

How many still points lie between the two sources? {#s6h3 .sub tag=h3 i18n=text}

::: html step6-3
ex7: "On the line joining the sources, Δr runs from 0 in the middle to just under 6, the distance between them, on either side."
ex8: "With λ = 2, still points need Δr = 1, 3 or 5. Each value occurs once on the left and once on the right: <b>6 still points</b>."
ex9: "Reinforcement needs Δr = 0, 2 or 4: one point in the middle and two on each side, <b>5 in all</b>. Neighbouring still points are half a wavelength apart, just as in a standing wave."
:::

## Common questions about interference {#step7 h2=s7t}

::: strings
nav7: 7 Q&A
:::

Step 7 {#s7k .step-kicker i18n=text}

Does destructive interference destroy energy? {#fq1 .sub tag=h3 i18n=text}

No. The energy is spread differently: still points receive none and strong points receive more. For two equal waves, intensity goes with amplitude squared, so a strong point has four times the intensity of one wave alone and a still point has none. Averaged over many strong and still places, the result is twice one wave, which is what two waves should carry. {#fa1 .explain}

What is needed for a steady interference pattern? {#fq2 .sub tag=h3 i18n=text}

The waves must be of the same kind, overlap, share one frequency and keep a constant phase difference. Such waves are called **coherent**. Two separate lamps do not show fringes because the phase of ordinary light changes at random, far faster than the eye can follow. {#fa2 .explain}

Where can you see or hear interference? {#fq3 .sub tag=h3 i18n=text}

The colours of a [[what-colour-is#ch7|soap bubble]] come from light reflected by the two sides of the film. [[how-noise-cancelling-works#ch1|Noise-cancelling headphones]] play a wave opposite to the outside sound. On a guitar string, a wave and its reflection add up to a [[standing-wave#step1|standing wave]] with nodes that never move. {#fa3 .explain}

What is the difference between interference and diffraction? {#fq4 .sub tag=h3 i18n=text}

Diffraction is a wave spreading out after it passes an edge or a gap. Interference is the adding of waves that overlap. The [[double-slit#step0|double-slit experiment]] needs both: light spreads from each slit, and the two spreading waves then interfere to make fringes. {#fa4 .explain}

What if the two frequencies are slightly different? {#fq5 .sub tag=h3 i18n=text}

Then the strong and still places move. At one fixed point the wave grows and fades in turn, which is heard as [[sound-waves#step2|beats]]. The number of beats each second equals the difference between the two frequencies. {#fa5 .explain}

How can interference be used to measure a wavelength? {#fq6 .sub tag=h3 i18n=text}

Measure the spacing of the pattern. Along a line at distance L from the sources, the first strong point beside the centre lies at about x₁ ≈ λL/d, where d is the distance between the sources. Turned round, **λ ≈ x₁d/L**. For two loudspeakers 2 m apart, playing in step, and a line 10 m away, the first loud spot beside the centre is 2.6 m out, which gives λ ≈ 0.52 m; the true value is 0.50 m. The estimate is good when L is much larger than d and the point is near the centre. The wavelength of light is measured this way [[double-slit#step0|with two slits]]. The formula also shows that a shorter wavelength, or sources farther apart, packs the bands more tightly. {#fa6 .explain}

Why does a “still” point on real water still move a little? {#fq7 .sub tag=h3 i18n=text}

Because waves weaken as they spread. A still point is at different distances from the two sources, so the waves arrive with different sizes and cancel only in part. The model on this page gives both waves the same size on arrival, so its still points do not move at all. {#fa7 .explain}
