# BRIEF · carnot-cycle 卡诺循环

category `physics`, stage `university`. Built-By: Claude Sonnet 5.5 (via Mini Claude Code, batch r1); template: mean-median-mode skeleton (shared r1 generator); Verified-By: self-probe only, no independent review. Visible identifier: bilingual footer credit (no provenance rule for Claude editions; uncertainty noted).
Dedup: thermodynamics covers state variables, isothermal vs adiabatic curves and a heat-engine efficiency bound as one step of four. This page builds the full four-step p–V loop, shows net work as enclosed area, the Q_h = W + Q_c ledger, the T-ratio ceiling and the reversed (refrigerator) cycle (<40% overlap).

## Steps
**0 Work is area.** Knows: P = nRT/V. Question: how much work in an expansion? Inputs T, V₂; seek W = T ln V₂ (nR=1) and a strip-sum check. Controls: sliders reshape the shaded area. Holds: isothermal ideal gas.
**1 Why return.** Knows: step 0. Question: how can an engine repeat? Input T_c; seek net = (T_h−T_c) ln 3. Controls: slider; green area between two isotherms. Holds: schematic joins at the ends.
**2 Four steps.** Knows: isotherm. Question: how do two adiabats close the loop? Inputs T_h, T_c, V₂/V₁; seek Q_h, Q_c, W and current step. Controls: sliders redraw the loop; Play/Pause moves the point (reduced motion steps one process per click), Back to start resets. Holds: γ = 5/3, V₃ = r(T_h/T_c)^1.5.
**3 Energy ledger.** Knows: loop. Question: where does Q_h go? Inputs T_h, T_c; seek Q_h, W, Q_c, η. Controls: sliders resize bars. Holds: r = 2.5.
**4 Ceiling.** Knows: ledger. Question: max efficiency? Inputs T_h, T_c; seek 1−T_c/T_h. Controls: sliders and three presets. Holds: kelvin, reversible limit.
**5 Reverse.** Knows: all. Question: what does the reversed loop do? Inputs hot-side and cold-side T; seek COP and work for 1000 J. Controls: sliders. Links: thermodynamics#step3, entropy#step0, kinetic-theory#step1.

## First-appearance terms
Isothermal, adiabatic (2), ∫P dV (0), Q_h/Q_c (2), efficiency (3–4), second-law ceiling (4), COP (5).

## Simulation vs reality
Ideal gas, reversible, infinitely slow cycle; nR = 1 J/K for readable numbers (multiply by n·8.31 for moles); the strip sum is a numerical check, not a measurement; real engines are irreversible.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-22 search improvement (Claude Code, claude-opus-5-6, self-check)
- Google ranks the page about 7th for "carnot cycle" with almost no clicks; the cause is not established. Title and description now start with the term and say what the page gives.
- Step 0 opens with the definition, the formula and a table of the four steps (`figures/step0-3.html`; its 1–4 match the numbered corners of the step 2 loop). The work-is-area lab follows unchanged.
- New step6 (worked examples, before the finale) and step7 (questions, after it); ids step0–step5 are unchanged because other pages link to them. Example 1 is step 2's default state computed with app.js (458.1, 274.9, 183.3 J, 0.4); example 2: 1 − 303.15/873.15 = 0.653.

## 2026-12-23 independent review of the 2026-12-22 text (Claude Code, claude-opus-5-6; a different session from the writer)
- Examples recomputed with app.js: 458.1 / 274.9 / 183.3 J, 40 %, 65.3 %, 41.2 / 42.0 %, 0.916 J/K: all correct.
- Fixed: the tagline and description called it "the most efficient cycle" without "between two given temperatures" (other reversible cycles tie it); the entropy links opened the information-entropy lesson and now open which-way-reactions-go#ch1; English said both adiabats "stretch" the volume; the 900 K car-engine preset now says it is a rough figure (burning gas is briefly well above 2000 K); the step 4 axis label no longer sits under the line.

## 2026-12-23 Claude edition merged and retired (Claude Code, claude-opus-5-6; self-check only)
- Owner decision of 2026-12-23: this page is the main edition; `variants/claude-code/carnot-cycle/` is now a redirect here (specs/claude-code-editions.md).
- Borrowed, both in step 6 after the entropy example: the T–S rectangle drawn from absolute zero (efficiency as the share of the rectangle above T_c; the T_c slider stops at 100 K) and a test of a claimed efficiency by its entropy balance. Also: one mole of gas gives Q_h ≈ 3809 J and W ≈ 1524 J, still 40%; a heat pump's COP is always the refrigerator's plus 1.
- Not borrowed: the strip-count slider for the area under a curve and the running net-work curve (steps 0 and 2 already show both). No disagreement on facts between the editions.
- `tests/core.cjs` checks the entropy ledger: 0 at the Carnot limit, negative above it.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)
- Read in both languages, example numbers and the entropy lab recomputed, slider ranges tried: no error on the page. This brief had said the T_c slider reaches nearly 0 K; it stops at 100 K.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| Number of strips under the curve | restored in step 0 (1 to 40 strips) |
| Volume ratio against efficiency | restored as a slider in step 3 |
| Why work is an area, why Q_h equals the work on an isotherm, what an entropy change is, COP above 1 | restored in steps 0, 3, 6 and 5 |
| Net-work curve over the cycle | left out: the shaded area and the bars show the same number |
| Heat-pump mode | covered by the answer on heat pumps and its link |
| Four steps listed twice; isothermal and adiabatic used before they are explained | second list replaced; the explanation now stands before the table |
