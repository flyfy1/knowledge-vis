---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Titration curve steps"
pageTitle: "Titration Curves"
tagline: "Add base to an acid drop by drop, note the pH each time, and you have a titration curve. It rises gently, then leaps near the equivalence point. Find out where the leap comes from, read a weak acid’s pKa off the curve, choose an indicator, and titrate an unknown acid yourself."
foot: "Titration Curves · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Titration Curve Explained: Equivalence Point, pKa, Indicator"
category: "Chemistry"
stage: "Senior High"
langLabel: "Language"
c0b: "Amounts (mmol): OH⁻ added vs. the acid at the start"
c1b: "How much each drop raises the pH (ΔpH per drop)"
c4b: "Zoom to 23–27 mL: end point vs. equivalence point"
dirEarly: "earlier"
dirLate: "later"
correct: "Right. The equivalence point is at 20.00 mL; half of that is 10.00 mL, where pH ≈ pKa."
wrong: "Not quite: the steepest place is the equivalence point, and you need half its volume. 12.50 mL is half-way only in this page’s example; this acid’s equivalence point is at 20.00 mL."
:::

## What does a titration curve look like? {#step0 h2=h0t pre=1}

::: strings
nav0: "The curve"
:::

::: html step0-1
k0: "The curve"
:::

**A titration curve plots pH against the volume of base (or acid) added.** For a strong acid and a strong base it is almost flat at first, shoots up near the equivalence point (the moment acid and base have exactly reacted), then flattens again. With 25.00 mL of 0.100 mol/L hydrochloric acid and NaOH of the same strength, the equivalence point is at 25.00 mL and pH 7. {#x0p1 .explain}

The pH is the power in [H⁺] = 10⁻ᵖᴴ, so a lower pH means more acidic. A **titration** uses a burette to add a solution of known concentration — here NaOH, a strong base that is fully ionised — little by little to the solution being tested until they have just reacted completely. The flask holds 25.00 mL of a 0.100 mol/L monoprotic acid HA, 2.50 mmol in all. The NaOH is also 0.100 mol/L, so V mL of it brings 0.100 × V mmol of OH⁻, which reacts one-to-one: HA + OH⁻ → A⁻ + H₂O. The moment the OH⁻ added equals the acid present at the start is the **equivalence point**, here at V = 25.00 mL. Draw the curve first with hydrochloric acid (a **strong acid**: HCl turns completely into H⁺ in water), then switch to acetic acid (a **weak acid**: only a small fraction turns into H⁺) and compare. {#s0e .explain}

::: html step0-2
c0a: "Titration curve: pH against NaOH volume added"
s0lgCurve: "curve measured so far"
s0lgNow: "now"
s0lgEq: "equivalence point, 25.00 mL"
s0lgAcid: "acid at the start, 2.50 mmol (frame)"
s0lgOH: "OH⁻ added"
kindStrong: "Hydrochloric acid (strong)"
kindWeak: "Acetic acid (weak, pKa 4.76)"
vSlider: "NaOH added, V (mL)"
autoTitrate: "Titrate automatically from 0 to 50 mL"
clear0: "Clear the curve"
:::

What to try: choose hydrochloric acid and press “Titrate automatically”. The white line traces the curve: over the first 20-odd mL the pH only creeps from 1 to about 2 while the cyan bar below fills the acid’s frame; the moment it is full (25 mL) the curve leaps almost straight up, then flattens again. Repeat with acetic acid: it starts higher, climbs more gently through the middle, and the leap is shorter. You can also drag the slider; everywhere you have been stays on the plot. {#s0hint .hint i18n=text}

The pH at a few points (from this page’s model; within 0.02 of the table in <a class="xlink" href="https://openstax.org/books/chemistry-2e/pages/14-7-acid-base-titrations" rel="noopener">OpenStax Chemistry</a>): {#x0p2 .explain}

::: html step0-3
x0t3r0a: "NaOH added (mL)"
x0t3r0b: "Hydrochloric acid (strong)"
x0t3r0c: "Acetic acid (weak)"
:::

::: strings
s0progress: "Titrating: {v}/50 mL · "
s0readout: "{prog}V = {v} mL: {nb} mmol of OH⁻ added; {state}pH = {pH}."
s0before: "{left} mmol of acid still un-neutralised; "
s0eq: "exactly the acid present at the start (equivalence point); "
s0after: "{sur} mmol more OH⁻ than the acid present at the start; "
:::

## Why does the pH jump near the equivalence point? {#step1 h2=h1t pre=1}

::: strings
nav1: "The jump"
:::

::: html step1-1
k1: "The jump"
:::

**Because pH counts factors of ten in the H⁺ concentration, and near the equivalence point only a drop or two of acid is left.** Every drop of base removes the same amount of acid, but the last drop removes all that remains. The H⁺ concentration falls about a thousandfold, so the pH jumps by about 3. {#x1p1 .explain}

Here are the numbers. Each drop from the burette is 0.05 mL and carries 0.100 × 0.05 = **0.005 mmol of OH⁻**. At 20 mL there is still 0.500 mmol of acid, and a drop removes just 1% of it. At 24.95 mL only 0.005 mmol is left, and the next drop removes **all** of it. Each unit of pH is a factor of 10 in the H⁺ concentration. {#s1e .explain}

::: html step1-2
c1a: "Titration curve zoomed to 20–30 mL"
s1lgCurve: "curve walked so far"
s1lgStem: "ΔpH caused by one drop"
s1lgNow: "the current drop"
v1Slider: "Volume added, V (mL; each notch is one 0.05 mL drop)"
walk1: "Step drop by drop from 20 to 30 mL"
clear1: "Clear the record"
:::

What to try: press “Step drop by drop” and watch a bar rise in the lower plot for each drop. The early bars are almost invisible; they grow as 25 mL approaches, and the two drops 24.95 → 25.00 and 25.00 → 25.05 each add about 3 pH units. Past the equivalence point the bars shrink fast again. The percentage in the readout tells you why: the share of the remaining acid that one drop removes climbs from 1% to 100%. Then switch to acetic acid: the tallest bar is still beside 25 mL, but only about 1.3 units high. {#s1hint .hint i18n=text}

::: strings
s1progress: "{k}/200 drops walked · "
s1before: "{prog}V = {v} mL: {left} mmol of acid left; the next drop’s 0.005 mmol of OH⁻ removes {pct}% of it, taking the pH from {p0} to {p1} (+{d})."
s1last: "{prog}V = {v} mL: only {left} mmol of acid is left — exactly one drop’s worth — so the next drop neutralises all of it and the pH leaps from {p0} to {p1} (+{d})."
s1eq: "{prog}V = {v} mL: the acid is exactly used up, pH = {p0}; all 0.005 mmol of OH⁻ in the next drop is surplus, so the pH leaps from {p0} to {p1} (+{d})."
s1after: "{prog}V = {v} mL: OH⁻ is already {sur} mmol in excess; the next drop raises that excess by {pct}%, taking the pH from {p0} to {p1} (+{d})."
:::

## How is a weak acid’s curve different, and where is the pKa? {#step2 h2=h2t pre=1}

::: strings
nav2: "Weak acid, pKa"
:::

::: html step2-1
k2: "Weak acid, pKa"
:::

The **pKa** is a number for how weak an acid is: the larger, the weaker. A weak acid’s curve **starts higher, jumps less, and has its equivalence point above pH 7**. To read the pKa, find the equivalence volume, halve it, and read the pH there: **it is about equal to the pKa** (<a class="xlink" href="https://en.wikipedia.org/wiki/Titration_curve" rel="noopener">Wikipedia</a>). If the equivalence point is at 25.00 mL and the pH at 12.50 mL is 4.76, the pKa is 4.76. {#x2p1 .explain}

Only a small fraction of a weak acid HA splits into H⁺ and A⁻ in water. Its strength is measured by the **dissociation constant Ka** = [H⁺][A⁻] / [HA] (square brackets are equilibrium concentrations); smaller Ka means weaker. It is usually quoted as **pKa** = −lg Ka (that is, Ka = 10⁻ᵖᴷᵃ), so larger pKa means weaker; acetic acid has pKa 4.76. Half-way to the equivalence point (12.50 mL, the **half-equivalence point**), half of the HA has become A⁻, so [HA] ≈ [A⁻], and the formula gives [H⁺] ≈ Ka, i.e. **pH ≈ pKa** (taking logarithms, pH = pKa + lg([A⁻]/[HA]), the **Henderson–Hasselbalch equation**). At the equivalence point (25.00 mL) the flask holds a solution of A⁻, which pulls H⁺ off water and leaves a little OH⁻, so the pH there is above 7. {#s2e .explain}

::: html step2-2
c2title: "Weak-acid titration curve (0.100 mol/L)"
s2lgWeak: "this weak acid"
s2lgStrong: "strong acid (reference)"
s2lgHalf: "half-equivalence, 12.50 mL"
s2lgEq: "equivalence, 25.00 mL"
s2lgSeven: "pH 7 line"
pKaSlider: "pKa of the weak acid (2–10)"
:::

What to try: change only the pKa. The orange dot (half-equivalence) stays almost exactly on the dashed pKa line while the middle of the curve slides up and down with it; the white dot (equivalence) always sits above 7, higher for larger pKa, and the leap gets shorter. Drag pKa below 3 and read the numbers: a fairly strong acid has already dissociated a lot by itself, and pH ≈ pKa starts to slip (off by about 0.18 at pKa 2). At 0.100 mol/L the gap is under 0.01 for pKa 4 to 10. {#s2hint .hint i18n=text}

The gentle stretch in the middle is the buffer region; see [[buffer-capacity#step2|buffer solutions]]. {#x2p2 .explain}

::: strings
s2readout: "pKa = {pKa}: starting pH {p0} (strong acid: 1.00); half-equivalence pH {ph}, off pKa by {dh}; equivalence pH {pe} (strong acid: 7.00)."
:::

## How do you choose an indicator? {#step3 h2=h3t pre=1}

::: strings
nav3: "Indicators"
:::

::: html step3-1
k3: "Indicators"
:::

An **indicator** is a substance whose colour depends on pH. **Pick one that changes colour within the steep part of the curve.** For a strong acid and strong base, phenolphthalein, bromothymol blue and methyl red all work. For a weak acid such as acetic acid, use phenolphthalein. For a weak base titrated with a strong acid the equivalence point is below 7, so use methyl red or methyl orange. School labs also use methyl orange for a strong acid and strong base; its error is a little larger (about 0.4% in this model). {#x3p1 .explain}

::: html step3-2
x3t2r0a: "Indicator"
x3t2r0b: "Changes between (pH)"
x3t2r0c: "Colour change"
x3t2r0d: "Good for"
x3t2r1a: "Methyl orange"
x3t2r1c: "red → yellow"
x3t2r1d: "weak base with strong acid"
x3t2r2a: "Methyl red"
x3t2r2c: "red → yellow"
x3t2r2d: "strong acid and strong base; weak base with strong acid"
x3t2r3a: "Bromothymol blue"
x3t2r3c: "yellow → blue"
x3t2r3d: "strong acid and strong base"
x3t2r4a: "Phenolphthalein"
x3t2r4c: "colourless → pink"
x3t2r4d: "strong acid and strong base; weak acid with strong base"
:::

Sources differ slightly on the ranges; phenolphthalein is often given as 8.3–10.0 (<a class="xlink" href="https://en.wikipedia.org/wiki/PH_indicator" rel="noopener">Wikipedia</a>). {#x3p3 .explain}

Most indicators are themselves very weak acids whose colour differs before and after losing H⁺, so each changes over one stretch of pH near its own pKa (its **transition range**). On this page the **end point** — where the experimenter sees the change and stops — is taken as the moment the pH reaches the middle of that range, half-way through the colour change. The end point is set by the indicator; the **equivalence point** (OH⁻ added equals the acid present at the start, 25.00 mL) is set by the reaction; the gap between them is the titration error. Because pH rises steadily with volume, **the colour-change point lies inside the jump range (the pH stretch from 99.9% to 100.1%) exactly when the error is within ±0.1%**. {#s4e .explain}

::: html step3-3
c4a: "Titration curve, jump range and indicator transition range"
s4lgCurve: "titration curve"
s4lgJump: "jump range"
s4lgInd: "indicator transition range (strip at right; dashed line = change point)"
s4lgEnd: "end point"
indPick: "Indicator"
ind_mo: "Methyl orange 3.1–4.4"
ind_mr: "Methyl red 4.4–6.2"
ind_btb: "Bromothymol blue 6.0–7.6"
ind_pp: "Phenolphthalein 8.2–10.0"
:::

What to try: start with hydrochloric acid at 0.100 mol/L and cycle through the four indicators. Every transition band overlaps the jump; the largest error is methyl orange’s (−0.36%). Switch to acetic acid: the whole jump sits above 7.75 and only phenolphthalein’s change point falls inside it, while methyl orange and methyl red change colour on the gentle middle of the curve, more than 5 mL early. Finally set 0.00100 mol/L: even for the strong acid only bromothymol blue still works. {#s4hint .hint i18n=text}

::: strings
s4readout: "{kind}, {c} mol/L, {ind}: change point pH {m}; end point V = {v} mL, {dv} mL {dir} than the equivalence point ({rel})."
s4near: "{kind}, {c} mol/L, {ind}: change point pH {m}; end point V = {v} mL, less than 0.001 mL from the equivalence point (under 0.01%)."
s4edge: "The change point is right at the edge of the jump range {a}–{b}: the error is about 0.1%."
s4ok: "The change point lies inside the jump range {a}–{b}, so the error is within ±0.1%."
s4bad: "The change point lies outside the jump range {a}–{b}, so the error exceeds 0.1%."
s4start: "{kind}, {c} mol/L, {ind}: before any base is added the pH is already {p0}, past the change point {m}; the indicator shows its alkaline colour from the start and is useless here."
:::

## How do you find an unknown concentration by titration? {#step4 h2=h4t pre=1}

::: strings
nav4: "Find c"
:::

::: html step4-1
k4: "Find c"
:::

A monoprotic acid and NaOH react one to one, so at the equivalence point the amounts are equal: **c(acid) × V(acid) = c(base) × V(base)**. {#x4p1 .explain}

::: html step4-2
x4l2i0: "<strong>Example:</strong> 25.00 mL of hydrochloric acid needs 18.60 mL of 0.100 mol/L NaOH to reach the end point."
x4l2i1: "NaOH used: 0.100 × 18.60 = 1.860 mmol, so there was 1.860 mmol of acid."
x4l2i2: "Acid concentration: 1.860 ÷ 25.00 = <strong>0.0744 mol/L</strong>."
:::

Now do one yourself; the flask already contains phenolphthalein. Add base in big steps; when pink is about to appear, go back a little and use “Add one drop”. Stop at the first pale pink that stays, and take the reading. The curve below is drawn as far as you have gone: each flask has its own concentration, so the jump comes at its own volume. {#x4p3 .explain}

::: html step4-3
c9: "Burette, and flask of unknown acid"
lg9b: "NaOH left in the burette"
lg9f: "solution in the flask"
v9: "0.100 mol/L NaOH added, V (mL)"
c9b: "pH so far (dashed: 8.2, phenolphthalein turns)"
b9ml: "Add 1 mL"
b9drop: "Add one drop (0.05 mL)"
b9read: "That is the end point: take the reading"
b9new: "New unknown acid"
:::

::: strings
r9: "V = {v} mL, pH = {p}; the solution is {col}. {note}"
colNone: "colourless"
colFaint: "pale pink"
colPink: "clearly pink"
n9go: "Keep adding."
n9near: "That is the end point: press the reading button."
n9over: "You may have gone past it; drag back a little and look."
r9done: "You read V = {v} mL, which gives c = 0.100 × {v} ÷ 25.00 = {c} mol/L. The true concentration is {ct} mol/L, so the error is {err}. {note}"
n9good: "Very close."
n9bad: "That is more than 1% off. Try another acid, and add one drop at a time near the end."
:::

## What happens to the jump in dilute solutions? {#step6 h2=h6t pre=1}

::: strings
nav6: "Concentration"
:::

::: html step6-1
k6: "Concentration"
:::

**The more dilute the solutions, the smaller the jump and the fewer indicators work.** With hydrochloric acid and NaOH at 0.100 mol/L the jump runs from pH 4.30 to 9.70. At 0.00100 mol/L it is only 6.28 to 7.72. {#x6p1 .explain}

To compare one pH leap with another we need a measure: the **jump range** is the stretch of pH covered as the volume added goes from 99.9% to 100.1% of the equivalence volume (24.975 → 25.025 mL, one part in a thousand either side). Stopping anywhere inside it gives a concentration error within ±0.1%. When concentrations fall, the H⁺ left before the equivalence point and the OH⁻ in excess after it both shrink in proportion, so both ends of the curve move towards 7 and the jump gets shorter. {#s3e .explain}

::: html step6-2
c3title: "Curves at three concentrations (current highlighted)"
s3lgSel: "current concentration"
s3lgOther: "the other two"
s3lgBand: "jump range at the current concentration"
cPick: "Concentration of acid and NaOH"
:::

What to try: with hydrochloric acid, step the concentration from 0.100 to 0.0100 to 0.00100 mol/L. The highlighted curve starts higher and ends lower, and the orange band (jump range) narrows each time: from 4.30–9.70 to 5.30–8.70 and then just 6.28–7.72. Now switch to acetic acid: its jump is short to begin with (7.75–9.70 at 0.100 mol/L) and at 0.00100 mol/L less than 0.4 units remain, so there is hardly a jump at all. {#s3hint .hint i18n=text}

::: strings
s3readout: "{kind}, {c} mol/L: jump range pH {a} → {b}, {h} pH units tall."
:::

## Four types of acid–base titration compared {#step7 h2=h7t pre=1}

::: strings
nav7: "Four types"
:::

::: html step7-1
k7: "Four types"
:::

::: html step7-2
x7t1r0a: "Titration"
x7t1r0b: "Curve goes"
x7t1r0c: "pH at equivalence"
x7t1r0d: "Jump"
x7t1r0e: "Usual indicator"
x7t1r1a: "Strong acid with strong base"
x7t1r1b: "up"
x7t1r1d: "large"
x7t1r1e: "phenolphthalein, bromothymol blue"
x7t1r2a: "Weak acid with strong base"
x7t1r2b: "up"
x7t1r2c: "above 7"
x7t1r2d: "smaller"
x7t1r2e: "phenolphthalein"
x7t1r3a: "Weak base with strong acid"
x7t1r3b: "down"
x7t1r3c: "below 7"
x7t1r3d: "smaller"
x7t1r3e: "methyl red, methyl orange"
x7t1r4a: "Weak acid with weak base"
x7t1r4b: "either way"
x7t1r4c: "depends which is stronger"
x7t1r4d: "hardly any"
x7t1r4e: "indicators do not work well"
:::

The equivalence point is not always at pH 7, because the salt that forms can react with water too. Acetate ions make the solution slightly basic, and ammonium ions make it slightly acidic; see [[acid-base-equilibrium#step1|acid–base equilibrium]]. {#x7p2 .explain}

## Common questions about titration curves {#step8 h2=h8t pre=1}

::: strings
nav8: "Q&A"
:::

::: html step8-1
k8: "Questions"
:::

What is the difference between the equivalence point and the end point? {#x8h1 .sub tag=h3 i18n=text}

The equivalence point is when acid and base have exactly reacted; the reaction sets it. The end point is when you see the indicator change and stop; the indicator sets it. With a good indicator they are within about a drop of each other. {#x8p2 .explain}

How do you find the equivalence point on a titration curve? {#x8h3 .sub tag=h3 i18n=text}

Look for the steepest place, the middle of the near-vertical part, and read the volume below it. With pH-meter data, work out how much the pH rises per small addition; it is largest at the equivalence point. {#x8p4 .explain}

Why does pH equal pKa at the half-equivalence point? {#x8h5 .sub tag=h3 i18n=text}

With half the base added, half of the HA has become A⁻. The two concentrations are equal and cancel in Ka = [H⁺][A⁻] ÷ [HA], leaving [H⁺] ≈ Ka and pH ≈ pKa. This holds for weak acids only. {#x8p6 .explain}

Why can’t you use methyl orange for a weak acid? {#x8h7 .sub tag=h3 i18n=text}

Methyl orange changes at pH 3.1–4.4. Acetic acid reaches that before a third of the base is in, far from the equivalence point, and the colour changes slowly rather than at one drop. {#x8p8 .explain}

Does a weak acid need less base than a strong one? {#x8h9 .sub tag=h3 i18n=text}

No. Equal volumes of hydrochloric and acetic acid at the same concentration need the same amount of NaOH. Only a little of the acetic acid is ionised at any moment, but as base removes H⁺ the rest keeps ionising until all of it has reacted. {#x8p10 .explain}

What does the curve of a diprotic acid look like? {#x8h11 .sub tag=h3 i18n=text}

A diprotic acid gives up H⁺ in two stages. If the two pKa values are far enough apart the curve shows two jumps, the second at twice the volume of the first. If the second stage is too weak, its jump cannot be seen; carbonic acid is like this. The model on this page covers monoprotic acids only. {#x8p12 .explain}

The pink fades after a while. Should I add more? {#x8h13 .sub tag=h3 i18n=text}

If it lasts about half a minute, you have reached the end point. It fades later because CO₂ from the air dissolves and uses up the slight excess of base. {#x8p14 .explain}

## Quiz and summary {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s5fin: "<strong>The jump comes from pH tracking factors</strong>: every drop brings the same OH⁻, but near the equivalence point only a drop or two of acid is left, so one drop cuts the H⁺ concentration about a thousandfold. <strong>A weak acid’s curve carries its pKa</strong>: the pH at half-equivalence ≈ pKa, and the equivalence pH is above 7. <strong>The more dilute, the shorter the jump</strong>, as the jump range shrinks towards 7 from both ends. <strong>An indicator’s change point must lie inside the jump range</strong> for the error to stay within ±0.1%."
formula: "Strong acid, before equivalence: [H⁺] ≈ acid left ÷ total volume\nWeak acid at half-equivalence: pH ≈ pKa\nEnd-point error ≤ ±0.1%   ⟺   change point ∈ jump range"
quizPrompt: "Think: you titrate an unknown weak acid and the curve is steepest at 20.00 mL. At which volume do you read the pH to get its pKa?"
quizA: "10.00 mL"
quizB: "12.50 mL"
quizC: "20.00 mL"
check: "Check"
boundary: "Where this model holds: 25 °C, a monoprotic acid, acid and NaOH at the same concentration, volumes simply adding. The pH is solved exactly from the full charge balance, treating concentrations as effective concentrations; ionic strength, CO₂ from the air and the base used up by the indicator itself are ignored. “End point = middle of the transition range” is this page’s convention: in practice the colour change people see depends on the person and the light (with phenolphthalein one usually stops at the first faint pink), so the error figures show trends, not lab data."
linksTitle: "Where to next"
lk1: "The pH scale: why a pH gap of 1 means 10 times the H⁺ →"
lk2: "Buffers: the gentle stretch around half-equivalence is the buffer region →"
lk3: "Acid–base equilibrium: the larger Ka, the more a weak acid dissociates →"
lk4: "Chemical equilibrium: how forward and reverse reactions come into balance →"
:::
