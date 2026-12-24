# BRIEF · gravitational-lensing 引力透镜

category `earth` (Earth & Space; the registered closest id for astronomy, as orbital-motion and cosmology-expansion use), stage `university`. Built-By: Claude Sonnet 5.5 (via Mini Claude Code, batch r1); template: mean-median-mode skeleton (shared r1 generator); Verified-By: self-probe only, no independent review. Visible identifier: bilingual footer credit (no provenance rule for Claude editions; uncertainty noted).
Dedup: lens teaches the ordinary convex lens; cosmology-expansion teaches redshift and the expanding universe; neither covers light deflection by mass, Einstein rings, microlensing or lens mass (<25% overlap).

## Steps
**0 Bending of light.** Knows: gravity. Question: how much does grazing light bend? Inputs log M (0–4), b (1–50 R☉); seek α = 4GM/(c²b); Sun limb ≈ 1.75″. Drawing angle exaggerated (stated).
**1 Two images.** Knows: α. Question: why two images? Input β (0–3 θE); seek θ± = (β ± √(β²+4))/2, μ±. Controls: slider; β≈0 makes a ring.
**2 Ring size.** Knows: lens eq. Question: how big is θE? Buttons: star/galaxy/cluster; inputs log M, D_l/D_s; seek θE = √(4GM D_ls/(c² D_l D_s)); compare with resolution.
**3 Microlensing.** Knows: μ. Question: how do we see unresolved lensing? Inputs u₀, t; seek A(u) = (u²+2)/(u√(u²+4)).
**4 Arcs and rings.** Knows: images. Question: why arcs? Inputs β, ρ; seek mapped boundary of an extended circular source.
**5 Weighing.** Knows: all. Question: mass from ring? Inputs θE (0.5–3″), D_l (200–2000 Mpc), D_s/D_l (1.2–5); seek M = c²θE²D_lD_s/(4G D_ls). Links: lens#step2, cosmology-expansion#step0, reflection-refraction#step0.

## First-appearance terms
Deflection angle (0), lens equation, Einstein ring (1), Einstein radius, mas (2), magnification, microlensing (3), arc (4), lens mass (5).

## Simulation vs reality
Point-mass thin lens, weak field, Euclidean distance subtraction (not cosmological angular-diameter distances), no shear or ellipticity, no source structure beyond a circle.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)
Title and description now start with "gravitational lens"; step 0 opens with a definition; step 4 ends with the three kinds of lensing; step 6 (worked examples, before the finale) and step 7 (Q&A) are new.
Numbers recomputed with app.js constants: Sun limb 8.49e-6 rad = 1.751"; ring 1.5" at 1000/2000 Mpc gives 5.5e11 M_sun; beta 0.5 gives 1.281, -0.781, total 2.18; solar focal distance 8.19e10 km = 548 au.
Fixed: step 0 printed masses such as 3.1622776601683795; step 1 opened at beta 5 while its slider said 0.5; angles below 1 mas printed as 8.24e-1 mas; cluster masses printed as 100.00x10^12; step 5 drew the bent rays at the true angle, so they looked straight; "too small for current telescopes" was too strong, since interferometers have separated a few.
Links in: gravity-orbits#step0, lens#step5.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6; a different session from the rewrite)
Examples 1 to 3 and the solar focal distance recomputed and confirmed. Fixed: step 4 filled a solid disc where the text promises a ring (both outlines were filled; now one even-odd path), and the readout called it a ring only below 0.6 ρ (now β < ρ, when the source covers the axis); the step 2 axis claimed to start at 1 µas but starts at 0.3 mas; the zh link text promised rings from a glass lens.

## 2026-12-23 Claude edition merged and retired (Claude Code, claude-opus-5-6; self-check only)
- Owner decision of 2026-12-23: this page is the main edition; `variants/claude-code/gravitational-lensing/` is now a redirect here (specs/claude-code-editions.md).
- Borrowed: the two-colour source in step 4, traced back from the sky, which shows that the inner image is mirror-flipped; the 1.34× brightness at u = 1; how a small error in the ring radius doubles in the mass.
- Numbers: A(1) = 3/√5 = 1.342; 1.05² = 1.1025.
- Not borrowed: the old edition's 1/b chart, lens-equation chart, θE-against-distance chart and mass chart. Each repeats a relation that steps 0–5 already let the reader drag. No disagreement on facts (deflection 1.75″, focus about 550 AU, same formulas).

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)
- No error found. Traced the default source of step 4 independently: above the axis the outer image is all cyan and the inner one all violet, as the text says; A(1) = 1.342; 5% in radius is 10% in mass.

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Step 4 at beta = rho joined the two crescents with a straight line through the lens. The outline is now sampled more densely near the axis, lifts the pen at the point on the axis and draws the Einstein ring there; the readout names the case.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| Question about the inner image | restored after the step 1 figure |
| Where the lens equation comes from | restored in step 1 |
| Infinite magnification, meaning of t_E, signs of a lensing event, length of the arcs | restored in steps 1, 3 and 4 |
| Example 2 used step 5 before it comes | the example now gives the formula itself |
| The 1919 eclipse told twice | kept once, in example 1 |
