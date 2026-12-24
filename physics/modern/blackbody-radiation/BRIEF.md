# BRIEF · blackbody-radiation 黑体辐射

category `physics`, stage `senior`. Built-By: Claude Sonnet 5.5 (via Mini Claude Code, batch r1); template: mean-median-mode skeleton (shared r1 generator); Verified-By: self-probe only, no independent review. Visible identifier: bilingual footer credit (no provenance rule for Claude editions; uncertainty noted).
Dedup: photoelectric-effect and quantum-basics cover quanta of light and amplitudes; kinetic-theory covers gas T; none teaches thermal spectra, Wien/Stefan laws or the UV catastrophe (<30% overlap).

## Steps
**0 Colour and T.** Knows: hot things glow. Question: what decides the colour? Input T 800–10000 K; seek λmax = b/T, display colour. Controls: slider recolours the ball, brightness from visible-band power, moves the peak line on a log wavelength strip. Holds: ideal blackbody; colour is an approximation.
**1 Spectrum.** Knows: peak. Question: how much energy at each wavelength? Input T; seek M(λ) from Planck, peak value, total σT⁴ and visible share. Controls: slider; grey references 3000/6000 K. Fixed y scale so growth is visible.
**2 Wien shift.** Knows: spectrum. Question: where do body, bulb, Sun peak? Input T 250–10000; seek b/T vs numerically found argmax. Controls: slider and four presets. Holds: peak per unit wavelength (not per frequency).
**3 T⁴ law.** Knows: spectrum area. Question: doubling T → ? Input T; seek σT⁴ and numerical integral of M(λ) (log grid 10 nm–5 mm, error <0.1%). Controls: slider.
**4 UV catastrophe.** Knows: Planck. Question: why does classical diverge? Inputs T, λ; seek classical/Planck ratio. Controls: sliders. Holds: Rayleigh–Jeans law for exitance 2πckT/λ⁴.
**5 Energy in lumps.** Knows: classical fails. Question: how do lumps tame it? Inputs T, λ; seek x = hc/(λkT), 1/(eˣ−1) vs 1/x. Controls: sliders move the marker. Links: photoelectric-effect#step0, quantum-basics#step0, kinetic-theory#step1.

## First-appearance terms
Blackbody, peak wavelength, Wien's law (0); radiant exitance, Planck's law (1); Stefan–Boltzmann law (3); Rayleigh–Jeans, ultraviolet catastrophe (4); quantum, hν, x = hc/(λkT) (5).

## Simulation vs reality
Ideal emitter with emissivity 1; display colour from a published approximation; exitance rather than radiance; the sliders sample the formula and add no noise; stars and bulbs deviate from blackbody curves.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-24 one edition (Claude Code, claude-opus-5-6; facts checked by a separate Claude agent, corrections applied)

Owner's decision: one edition per topic. The edition written in November by claude-opus-5-5 covers the subject of the earlier lesson, so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

New: a direct answer and the Sun worked out, a table from the cosmic microwave background to Sirius (rows checked against the model), net heat loss of a body in a room, questions.
Changed: a lamp filament is less like a blackbody than the old text said; the slider now stops exactly on 5772 K and 9940 K when a button sets them; "every second" next to W/m² removed.
Anchors 0 to 6 unchanged; 7 table, 8 questions.
Sources opened: OpenStax University Physics 3, 6.1; Wikipedia: Ultraviolet catastrophe, Cosmic microwave background, Sun, Sirius.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with the earlier lesson at this address (0c43b0a30) and the retired edition.

| Loss or fault | Now |
|---|---|
| Why the net loss, not the emission, cools a body | explained after the law |
| Constants in the worked example without names | named |
| Blackbody defined twice; quiz answered above it | defined once; hint before the quiz |
| Link to quantum basics | restored |
| How much brighter a hotter body looks | one sentence: visible power grows 8.2 × 10⁷ times from 1000 K to 5772 K (computed) |
