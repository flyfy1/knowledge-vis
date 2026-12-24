# BRIEF · magnetic-force 磁场与洛伦兹力

category `physics`, stage `senior`. Built-By: Claude Sonnet 5.5 via Mini Claude Code (batch b3); template: cell-structure skeleton + shared b3 scaffold; Verified-By: self-check only (node probe, headless-Chrome control sweep). No independent review.

## Steps
**0 Sideways force.** Knows: forces change motion. Question: which way does B push a moving charge? Input angle, q, B; seek F = qv×B. Controls: rotate angle → F stays 90° to v; q<0 flips; q=0 removes F. Holds: B uniform, out of screen, motion in-plane.
**1 Circles.** Knows: F ⟂ v. Question: what path and radius? Input v, B; seek r = mv/(qB) and a measured radius from three trail points. Controls: Play (trail accumulates), Reset (clears trail, time, readout); double v → r ×2; double B → r ×½. Holds: uniform B, classical, m = 1, |q| = 1.
**2 Period.** Knows: r formula. Question: does a faster particle lap sooner? Input B, m; seek T = 2πm/(qB). Controls: Play shows three speeds returning together; B or m changes T but phase spread stays 0. Holds: non-relativistic.
**3 Mass spectrometer.** Knows: r, T. Question: how to read mass from a landing spot? Input B, unknown m; seek x = 2r and recovered m = qBx/(2v). Controls: m moves landing point; B rescales all, recovered m unchanged. Holds: same entry speed v = 1, ideal slit.
**4 Crossed E and B.** Knows: electric force qE, magnetic qvB. Question: which speed goes straight? Input v, E; seek v = E/B. Controls: set v = E/B → straight; otherwise bends (direction in readout). Holds: uniform fields, B = 1, closed-form drift solution (probe checks against numerical integration).
**5 Recap.** Quiz: proton vs alpha radius → alpha 2×. Links: electric-fields#step4, momentum-collision#step1.

## First-appearance terms
Lorentz force (0): force on a moving charge, q v×B. Uniform circular motion / centripetal force (1): constant-speed turn with inward force. Period T (2): time per lap. Mass spectrometer (3): device reading mass from landing position. Velocity selector (4): crossed E/B filter. Circumradius (1): radius of circle through three points.

## Simulation vs reality
Single particle, no radiation or relativity, m = 1 and |q| = 1 teaching units, uniform fields, slow-motion animation. Real spectrometers have finite slits, velocity spread and field edges.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../../../canvas-label-guard.js)（说明见 specs/canvas-label-guard.md），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。

## 2026-12-24 one edition (Claude Code, claude-opus-5-6; facts checked by a separate Claude agent, corrections applied)

Owner's decision: one edition per topic. The edition written in November by claude-opus-5-5 covers the subject of the earlier lesson, so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

New: the hand rule, a proton worked out, a table of force, radius and period for four particles, questions. The velocity selector was a subject of the earlier lesson; its figure and model are new, and the exact path is checked against step-by-step integration.
Anchors: 0 force, 1 radius, 2 period, 3 mass spectrometer, 4 velocity selector, 5 summary, 6 no work, 7 cyclotron, 8 questions. Ids in app.js keep the numbers of the old edition.
Sources opened: OpenStax University Physics 2, 11.2, 11.3 and 11.7.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with the earlier lesson at this address (0c43b0a30) and the retired edition.

| Loss or fault | Now |
|---|---|
| Choosing the charge and the field in the force lab | restored: sliders for |q| and B in step 0; the arrow follows F |
| Work written with the angle | restored |
| Cycloid | named in the velocity selector step |
| Question on protons and alpha particles | restored in the questions |
| Period used in the table before its section | explained at the table |
