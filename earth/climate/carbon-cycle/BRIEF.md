# BRIEF · carbon-cycle 碳循环

category `earth`, stage `senior`. Built-By: Claude Sonnet 5.5 (via Mini Claude Code, batch r1); template: mean-median-mode skeleton (shared r1 generator); Verified-By: self-probe only, no independent review. Visible identifier: bilingual footer credit (no provenance rule for Claude editions; uncertainty noted).
Dedup: photosynthesis is a leaf-scale rate model; climate-energy is the surface energy budget; climate-feedback is warming loops; none teaches a carbon stock-and-flow ledger (<25% overlap).

## Steps
**0 Stocks and flows.** Knows: carbon is in air, plants, sea. Question: how big is each reservoir and how long does carbon stay? Input: box choice; seek stock, in/out flux, turnover = stock/out. Controls: five buttons highlight a box; arrow thickness ∝ √flux. Holds: round numbers, simplified.
**1 Small imbalance.** Knows: ledger. Question: effect of a 3% mismatch? Input p (−5..5 %); seek net = 120·p% GtC/yr, ppm/yr = net/2.12 and share of 10 GtC. Controls: slider tilts the orange line; red is emissions. Holds: linear 50-year view, no feedback.
**2 Emissions accumulate.** Knows: ledger. Question: how fast does CO₂ climb? Inputs E 0–15, year; seek ppm, cumulative, airborne fraction. Controls: sliders. Holds: toy 5-box model (β=0.15, Revelle 10, 2.12 GtC/ppm).
**3 Where it goes.** Knows: climb. Question: where does the carbon end up? Inputs E, t; seek air+land+ocean = cumulative (conservation). Controls: sliders resize the stacked bar.
**4 After stopping.** Knows: where it goes. Question: does CO₂ drop at once? Input stop year; seek excess at stop and 100 yr later. Controls: slider moves the stop line. Holds: no climate feedback, constant 10 before stop.
**5 Scenarios.** Knows: all. Question: how do paths differ at year 150? Buttons: four paths; seek peak, year-150 ppm, cumulative. Links: photosynthesis#step2, energy-pyramid#step0, climate-energy#step2, climate-feedback#step0.

## First-appearance terms
GtC, reservoir/stock, flux, residence time (0); net flux, ppm conversion (1); airborne fraction, CO₂ fertilisation, ocean buffer (2); conservation of carbon (3); long tail (4).

## Simulation vs reality
Five boxes with first-order exchange; no temperature feedback, acidification, weathering or land-use; round-number stocks (fossil ≈ 4000 GtC is an uncertain resource estimate); parameters tuned, not fitted; trends only, not forecasts.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)
Title and description now start with the search term; step 0 opens with a definition and a table of the main processes; step 6 (worked examples, before the finale) and step 7 (Q&A) are new.
Numbers recomputed with app.js: residence 590/210 = 2.8 yr and 37000/60 = 617 yr; 10 GtC = 36.7 Gt CO2 = 4.7 ppm; year 100 at 10 GtC/yr: 466 + 232 + 302 = 1000 GtC, 498 ppm, 47 %. Present-day figures (about 900 GtC in the air, about 2.5 ppm/yr, 1 GtC/yr from land clearing, pH down about 0.1) are rounded general knowledge, not taken from a cited source on the page.
Fixed: step 1's chart frame was 250-350 ppm while its lines reach about 514 and 137 ppm, so both ran out of the picture; step 0 did not say that 590 GtC is the pre-industrial stock; step 5 did not say its paths start from the pre-industrial level.
Links in: photosynthesis#step5, climate-energy#step2.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6; a different session from the rewrite)
All worked numbers recomputed with app.js and confirmed; no wrong claim found. Fixed on the canvases: dark text on the dark sea, deep-ocean and fossil boxes was close to unreadable; the deep-ocean arrows ran over its label; steps 4 and 5 quote ppm but their axes had no numbers.

## 2026-12-23 Claude edition merged and retired (Claude Code, claude-opus-5-6; self-check only)
- Owner decision of 2026-12-23: this page is the main edition; `variants/claude-code/carbon-cycle/` is now a redirect here (specs/claude-code-editions.md).
- Borrowed: the "marked atoms against extra carbon" chart (step 4), rebuilt on this page's own model; why the ocean's uptake is limited, with the buffer factor (step 3); what holding CO2 at a level demands of emissions (a new question).
- `tests/core.cjs` recomputes every number quoted: 17% of marked atoms and 66% of the excess after 10 years, 6% and 33% after 100; 450 ppm reached in year 72, then 6.2, 3.2 and 2.4 GtC a year.
- Editions differed on residence times: air 2.8 years here and 3.4 there, deep ocean about 617 and nearly 400. Both divide the same stocks by rounded flows; the old edition used 113 for photosynthesis, 60 for sea-surface exchange and 100 for surface–deep mixing where this page uses 120, 90 and 60, all within the spread of published estimates. The figures here are kept, since they follow from the flows shown on the page, and the text says only "a few years" and "centuries".
- Not borrowed: the old edition's sliders for the buffer factor and the fertilisation coefficient; they test the model more than they explain the cycle.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)
- Residence times, checked in IPCC AR5 WG1 figure 6.1 (pre-industrial: air 589, photosynthesis 108.9, sea uptake 60, intermediate and deep sea 37,100 with 101 out): 3.5 years and about 370 years. The old edition (3.4 and nearly 400) was nearer than this page (2.8 and 617), whose surface-to-deep flow of 60 is below the published 90 to 101. The model is unchanged, because its flows are tuned together and every number on the page follows from them; the text now gives both results and says which part is safe.
- Fixed: the question on why the excess lasts repeated the new paragraph in step 4; it now reads off the new chart.
- Recomputed: pulse 17/66% and 6/33%, 450 ppm at year 72, then 6.2, 3.2, 2.4.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| What limits the sinks (buffer factor, plant growth) | restored in step 3; the earlier decision to leave it out is reversed |
| Holding CO2 at a chosen level | restored in step 5 on this page's holdRun() |
| What removes the rest; meaning of CO2 fertilisation; GtC in the first table; links to buffers and dissolving | restored |
| Pulse size slider | left out: the chart in step 4 makes the point with one size |
| Quiz on what is left after 100 years | left out: the first chart of step 4 already shows it |
