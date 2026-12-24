# BRIEF · activation-energy 活化能

category `chemistry`, stage `senior`. Built-By: Claude Sonnet 5.5 via Mini Claude Code (batch b3); template: cell-structure skeleton + shared b3 scaffold; Verified-By: self-check only (node probe incl. ball-launch outcomes and Arrhenius fit, headless-Chrome sweep, one screenshot check); no independent review. Dedup: reaction-rates (collision counting with a threshold and catalyst) is the particle view; this page adds the energy profile, Boltzmann fraction, Arrhenius plot/fit and reverse-reaction link; overlap judged below the 80% skip line and the reaction-rates BRIEF itself defers Arrhenius.

## Steps
**0 Energy hill.** Knows: reactions need energy. Question: why do some reactions need heating? Input Eₐ, ΔH, E; seek whether a molecule with energy E crosses (E ≥ Eₐ), Eₐ′ = Eₐ − ΔH. Controls: Launch runs an energy-conserving ball; sliders change summit/endpoint immediately (and reset the ball); Reset returns the ball. E slider offset (22 + 5k) never equals Eₐ. Holds: 1D teaching sketch.
**1 Who can climb.** Knows: Eₐ. Question: what fraction of molecules reach Eₐ? Input T, Eₐ; seek e^(−Eₐ/RT) vs 300 K. Controls: T↑ → line flatter, crossing rises orders of magnitude. Holds: exponential energy distribution.
**2 Arrhenius.** Knows: fraction. Question: how fast does k grow with T? Input T, Eₐ; seek k/k₃₀₀, 10 K factor, fitted Eₐ. Controls: Record adds ln k + ±2% deterministic simulated error; Clear removes; Eₐ change clears points. Holds: A = 1, ≥ 2 points, spread in T matters.
**3 Catalyst.** Knows: k. Question: how does a catalyst speed up and what stays fixed? Input ΔEₐ lowered, T; seek speed-up e^(ΔEₐ/RT), K ratio = 1. Controls: summit drops, endpoints stay. Holds: Eₐ = 100, ΔH = −30 fixed here.
**4 Reverse reaction.** Knows: Eₐ′. Question: how do forward and reverse compare? Input Eₐ, ΔH, T; seek k_f/k_r = e^(−ΔH/RT). Controls: ΔH sign flips which bar is taller; T↑ narrows the gap. Holds: equal A (entropy ignored).
**5 Recap.** Quiz: 50 kJ/mol, +10 K near 300 K → ≈ 2×. Links: reaction-rates#step4, chemical-equilibrium#step3, reaction-rates#step2.

## First-appearance terms
Activation energy Eₐ, reaction enthalpy ΔH, exothermic/endothermic (0); gas constant R, RT, Boltzmann factor (1); rate constant k, Arrhenius plot (2); catalyst (3); equilibrium constant ratio (3–4).

## Simulation vs reality
No orientation factor, tunnelling, T-dependent A, multi-step mechanisms or entropy; Boltzmann tail uses an exponential energy distribution; ball is not a real trajectory; fit noise is artificial.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../../../canvas-label-guard.js)（说明见 specs/canvas-label-guard.md），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。

## 2026-12-24 one edition (Claude Code, claude-opus-5-6; facts checked by a separate Claude agent, corrections applied)

Owner's decision: one edition per topic. The edition written in November by claude-opus-5-5 covers the subject of the earlier lesson, so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

New: a direct answer, the activation energy of the breakdown of hydrogen iodide calculated from measured rate constants (185 kJ/mol; the textbook rounds to 180), direct answers, questions. The plot of ln k against 1/T was a subject of the earlier lesson; it is now explained with that table. The rolling ball and the fit of recorded points of the earlier lesson are gone.
Anchors: 0 diagram, 1 collisions, 2 heating, 3 catalysts, 4 both directions, 5 summary, 6 waiting time, 7 calculation, 8 questions. Shown in the order 0, 7, 1, 6, 2, 3, 4, 8, 5. Ids in app.js keep the numbers of the old edition.
Sources opened: OpenStax Chemistry 2e, 12.5; Wikipedia: Activation energy.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with the earlier lesson at this address (0c43b0a30) and the retired edition.

| Loss | Now |
|---|---|
| Record ln k against 1/T and fit the slope (lab) | restored in step 7, with three unknown reactions and up to 5% measuring error, so that close temperatures give a poor fit |
| Launch one molecule with energy E | left out: step 1 (200 collisions) shows the same rule |
| Catalyst with a temperature slider | covered by the catalyst and heating labs |
