# BRIEF · photoelectric-effect 光电效应

category `physics`, stage `university`. Built-By: Claude Sonnet 5.5 via Mini Claude Code (batch b3); template: cell-structure skeleton + shared b3 scaffold; Verified-By: self-check only (node probe, headless-Chrome sweep); no independent review. Dedup: no existing photoelectric page.

## Steps
**0 Light on metal.** Knows: light is bright or dim. Question: when do electrons leave? Input f, intensity; seek photon count, electron count. Controls: Play spawns photons (rate ∝ intensity) and electrons only when hf > φ; Reset clears photons, electrons, counters; low f → zero electrons. Holds: Na, 1 photon → 1 electron idealisation.
**1 Energy ledger.** Knows: photon energy. Question: where does hf go? Input f, intensity, metal; seek E_k,max = hf − φ, f₀ = φ/h. Controls: raise f past the orange φ line → green KE and current; high intensity below f₀ → no current; metal buttons move φ. Holds: surface electrons, one-photon absorption.
**2 Measure h.** Knows: E_k,max formula. Question: can we measure h? Input f; seek slope/intercept of fitted line. Controls: Record adds a point with deterministic ±0.04 eV simulated error, Clear removes all, metal change clears points; fit h ≈ 4.14, φ. Holds: ≥ 2 points above threshold; noise is artificial.
**3 Stopping voltage.** Knows: E_k,max. Question: how to measure KE directly? Input V, f, metal; seek V_s = E_k,max/e. Controls: sweep V → current zero at V_s; grey half-intensity curve shares V_s. Holds: assumed uniform KE distribution gives linear I(V).
**4 Wave model fails.** Knows: photons. Question: why not continuous waves? Input log intensity; seek t_wave = φ/(I·A_atom) vs t_photon = hf/(I·A_plate) (A_atom 1e-19 m², A_plate 1e-4 m²). Controls: slider moves orange bar from hours to seconds, blue bar stays ~1e-12 s. Holds: order-of-magnitude estimate.
**5 Recap.** Quiz: below-threshold intensity ×10 → still no electrons. Links: atomic-structure#step2, lens#step0, interference#step1.

## First-appearance terms
Photon (0); work function φ (0); threshold frequency f₀ (1); maximum kinetic energy (1); least-squares fit (2); stopping voltage (3); photocurrent (1).

## Simulation vs reality
Work functions are rounded textbook values; real quantum efficiency 0.1–10%; contact potential, surface state, temperature ignored; I(V) shape simplified; slow-motion animation.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../../../canvas-label-guard.js)（说明见 specs/canvas-label-guard.md），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。

## 2026-12-22 search improvement (Claude Code, claude-opus-5-6, self-check)
- Google ranks the page about 7th for "photoelectric effect" with almost no clicks (cause not established). The published title now starts with the term (`docTitle`; the h1 keeps `pageTitle`). The description was fixed separately (f4549eb3) and is not touched here.
- Step 0 opens with the definition, the equation and a table of the five observations (`figures/step0-3.html`). New step6 (worked examples, before the recap) and step7 (questions). step0–step5 ids unchanged.
- Numbers, computed with hc = 1239.84 eV·nm: 400 nm on Na 3.10 − 2.36 = 0.74 eV, v = 5.10×10⁵ m/s; thresholds Na 525 nm / 5.71×10¹⁴ Hz, Zn 288 nm; 700 nm = 1.77 eV.

## 2026-12-23 independent review of the 2026-12-22 text (Claude Code, claude-opus-5-6; a different session from the writer)
- Examples recomputed: 3.10 / 0.74 eV, 1.19e-19 J, 5.10e5 m/s, 5.71e14 Hz, 525 / 288 nm: all correct.
- Fixed: step 4 said the photon-model time is "a billionth of a second"; app.js gives 4.6e-11 s at 1e-4 W/m2 and 4.6e-15 s at 1 W/m2. The description now starts with the term. Subscripts in the explanations are set as subscripts.

## 2026-12-23 Claude edition merged and retired (Claude Code, claude-opus-5-6; self-check only)
- Owner decision of 2026-12-23: this page is the main edition; `variants/claude-code/photoelectric-effect/` is now a redirect here (specs/claude-code-editions.md).
- Borrowed, as text only: the 1928 Lawrence–Beams time limit; equal power against equal photon rate when colours are compared; copper and platinum thresholds; the term saturation current; "two close points give a poor h" as a thing to try in step 2.
- Not borrowed: the old edition's phototube, energy-budget, I–V, Planck-constant and waiting-time labs. Steps 0–4 here already have one lab for each of these ideas, and a second would repeat it.
- Editions differed on: sodium's work function (2.36 eV here, 2.28 eV there) and zinc's (4.3 and 4.33). Both sodium values are in published tables; 2.36 is kept because every number on the page uses it. The emission delay read "< 10⁻⁹ s" here and "within about 3 × 10⁻⁹ s" there; the second is the 1928 measurement and replaces the first.
- Numbers: 1240 ÷ 4.65 = 267 nm, 1240 ÷ 5.65 = 219 nm.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)
- 1928 delay: checked in the paper itself (Lawrence & Beams, Phys. Rev. 32, 478, abstract): emission "begins in less than 3 × 10⁻⁹ sec." It is an upper limit; the page said "within about".
- Work functions: sodium 2.36 (polycrystalline) and 2.28 are both in the HyperPhysics table, zinc 4.3 there too; 2.36 and 4.3 are kept and the model note now says tables differ. The zinc wavelength 288 nm goes with 4.3 eV. Copper 4.65 and platinum 5.65 lie inside the CRC ranges quoted by Wikipedia (4.53–5.10 and 5.12–5.93).
- Fixed: "faster, but not in greater numbers" at equal power holds only in this page's one-photon-one-electron picture; it now says so.
- The "two close points" suggestion was run on the page's model: 7.0 and 7.1 give h = 8.7, four spread points 4.2.

## 2026-12-24 what the edition merge had dropped (Claude Code, claude-opus-5-6; self-check only)

The retired edition (`variants/claude-code/photoelectric-effect/` at a1ba43d2c) was compared with this page again. This replaces the "Not borrowed" line of 2026-12-23.

| Loss | Outcome |
|---|---|
| Lab: electrons turning back on a voltage hill | restored in step 3 above the current curve, on the same sliders; ten electrons, the fastest at E_k,max, so the drawing and the current reach zero together |
| Lab: parallel lines for several metals | restored in step 2: every metal keeps its points and its fitted line; one button measures all three. Copper and platinum left out: their thresholds are in Example 2 |
| Lab: random first electrons | restored in step 4 as dots with a button |
| Lab: current against wavelength at fixed power | restored at the end of step 1, not in step 0, because it needs f₀ and hf − φ |
| Text: how h is really measured | restored at the end of step 3, joined to step 2 |
| Text: contact potential | restored in `s5m`, without "slightly" (see below) |
| Text: quiz on V_s at half brightness | restored in step 3; the sentence that gave the answer above it is cut |
| Weaker: final quiz answered just above | the recap now follows the quiz; Example 2 no longer says it either |
| Weaker: work function defined twice in step 0 | defined once, in `s0a` |
| Animated phototube with electrons per photon at 10% | left out: the step 0 animation shows the same with one electron per photon |

- Contact potential: V_contact = (φ_anode − φ_cathode)/e, added to every reading (physics.purdue.edu/~sergei/classes/phys342l/photoelect.pdf, Appendix B, opened). The old "slightly" has no support there; the size is the difference of two work functions. Mercury lamp with filters: the MIT Junior Lab guide "The Photoelectric Effect" (ocw.mit.edu 8.13), opened.
- Old errors of this page: below the threshold step 3 printed V_s = 0.00 V; caesium at f = 15 has V_s = 4.06 V, outside the old 4 V range; in step 4 the photon bar was off the axis at most settings; "10^-2" and hyphens for minus signs.
- The menu now counts 5, 6, 7 for the last three chapters; the anchors #step6, #step5, #step7 are unchanged.
- New: `tests/core.cjs`, `figures/step1-3.html`, `figures/step3-3.html`, `figures/step5-3.html`.
