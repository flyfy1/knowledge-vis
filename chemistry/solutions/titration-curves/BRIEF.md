# BRIEF · titration-curves 滴定曲线

category `chemistry`, stage `senior`. Built-By: Claude Sonnet 5.5 via Mini Claude Code (batch b3); template: cell-structure skeleton + shared b3 scaffold; Verified-By: self-check only (node probe with hand-calculated pH values, headless-Chrome sweep); no independent review. Dedup: buffer-capacity step 2 is a buffer-vs-water curve and acid-base-equilibrium is Ka/dilution; this page is the full strong/weak acid titration, equivalence leap, indicator choice and unknown-concentration practice (< 80% overlap).

## Steps
**0 Adding base.** Knows: pH scale. Question: how does pH change as base is added? Input V, strong/weak acid; seek pH(V), V_eq = 25 mL. Controls: V slider draws curve up to V; strong vs weak buttons change start pH. Holds: 25 mL of 0.1 M acid, 0.1 M NaOH, monoprotic, 25 °C.
**1 The leap.** Knows: curve. Question: where is the pH change fastest? Input V, acid kind; seek dpH/dV, steepest V (scan) = V_eq. Controls: orange slope bar peaks at 25 mL. Holds: numerical slope ±0.01 mL.
**2 Weak acid.** Knows: slope/equivalence. Question: how to read acid strength? Input pKₐ, V; seek half-equivalence pH ≈ pKₐ, equivalence pH > 7. Controls: pKₐ moves curve start and half-eq pH. Holds: Henderson–Hasselbalch approximate within ~0.02 for 0.1 M.
**3 Indicators.** Knows: leap. Question: which indicator marks the end point? Input c (log), indicator, acid kind; seek end-point V (pH = pKᵢₙ) minus 25 mL. Controls: strong+PP ≈ 0, weak+MO huge error, dilute c shortens leap and raises error. Holds: leap defined here as the pH span between 24.9 and 25.1 mL.
**4 Unknown concentration.** Knows: c·V relation. Question: find c from V. Input V; seek c = 0.1V/25; flask pink at pH ≥ 8.2. Controls: Read freezes V and reports estimate/true/error; New changes the (deterministic, seeded) unknown and resets V and the reading; moving V after reading clears the reading. Holds: phenolphthalein, strong acid.
**5 Recap.** Quiz: half-equivalence pH = pKₐ. Links: buffer-capacity#step2, acid-base-equilibrium#step0, chemical-equilibrium#step0.

## First-appearance terms
Titration, equivalence point (0); slope dpH/dV (1); Kₐ, pKₐ, half-equivalence (2); indicator, end point vs equivalence point (3).

## Simulation vs reality
No activity coefficients, CO₂, volume additivity errors beyond V0 + V, temperature effects, or indicator consumption; indicator colour change is gradual in reality (fraction formula used for colour only); numbers are not lab data.

## 2026-12-24 one edition (Claude Code, claude-opus-5-6; facts checked by a separate Claude agent, corrections applied)

Owner's decision: one edition per topic. The edition written in November by claude-opus-5-5 covers the subject of the earlier lesson, so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

New: a direct answer, a pH table, an indicator table, four types of titration, questions. Finding an unknown concentration was a subject of the earlier lesson; its figure and model are new.
Anchors 0 to 5 keep the subjects of the earlier lesson; 6 dilute solutions, 7 four types, 8 questions.
Sources opened: OpenStax Chemistry 2e, 14.7; Wikipedia: Titration curve, pH indicator. Opened by the fact-check agent: Wikipedia: Carbonic acid; the PEP textbook (titration section). Ids in app.js keep the numbers of the old edition.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with the earlier lesson at this address (0c43b0a30) and the retired edition.

| Loss or fault | Now |
|---|---|
| Curve and pH in the lab with the unknown acid | restored: the curve is drawn as far as the reader has gone |
| Single drops could not be set with a finger on the slider | buttons for 1 mL and one drop |
| Why an indicator changes colour | restored in step 3 |
| Weak acid in the drop by drop lab | restored in step 1 |
| Question on the pH at half the equivalence volume | restored; it replaces a question answered in the text |
| Henderson–Hasselbalch equation; link to chemical equilibrium | restored |
| Strong acid against strong base named the wrong way round in Chinese; "end point" for the equivalence point; "cliff" | corrected |
| Volume slider for any weak acid, freely chosen concentration | covered by steps 0, 2 and 6 |
