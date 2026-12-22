# BRIEF · atmospheric-circulation 大气环流与季风

category `earth`, stage `senior`. Built-By: Claude Sonnet 5.5 (via Mini Claude Code, batch r1); template: mean-median-mode skeleton (shared r1 generator); Verified-By: self-probe only, no independent review. Visible identifier: bilingual footer credit line (provenance spec gives no rule for Claude editions; uncertainty noted).
Dedup: seasons-orbit covers tilt and the overhead Sun; climate-energy covers the surface energy budget; neither teaches circulation cells, Coriolis wind belts or monsoons (<80% overlap).

## Steps
**0 Uneven heating.** Knows: sunlight hits the ground. Question: how does latitude set heat per area? Input latitude; seek cos φ and beam spread 1/cos φ. Control: slider; beam widens, point slides down the curve. Holds: annual-mean-like cos φ, ignores tilt, atmosphere, clouds.
**1 One-cell loop.** Knows: heating differs. Question: what flow can a contrast drive? Input contrast ΔT; seek toy speed 0.35√(ΔT/30). Control: slider thickens arrows, Play moves parcels, Reset restores 30 K. ΔT=0 stops the flow. Holds: toy relation, no rotation.
**2 Coriolis.** Knows: moving air. Question: why not a straight wind? Input latitude; seek f = 2Ω sin φ and direction. Control: slider flips the deflection side across the equator and scales the bend. Holds: qualitative; real balance involves friction and pressure gradients.
**3 Three cells.** Knows: deflection. Question: which way is the wind in each band? Input latitude; seek belt, zonal direction, vertical motion. Control: slider moves the line through bands. Holds: idealised 3-cell mean state.
**4 Monsoon.** Knows: air rises where hot. Question: why does a coastal wind reverse? Input month; seek land−sea ΔT = 10cos(2π(m−7)/12), sign gives direction. Control: slider turns and rescales arrows. Holds: toy sinusoid; real monsoons also involve moisture and rain-belt shifts.
**5 Wet and dry.** Knows: rising/sinking belts. Question: where does it rain? Inputs latitude, shift; seek schematic wetness 0.5+0.5cos(6(φ−s)). Control: sliders move the marker and shift the curve (faint curve = unshifted). Holds: schematic only. Links: seasons-orbit#step2, climate-energy#step0, latitude-longitude#step0.

## First-appearance terms
Beam spread (0), convection loop (1), Coriolis deflection and f (2), Hadley, Ferrel and polar cells, trade winds, westerlies, polar easterlies (3), monsoon (4), rain belt and wetness index (5).

## Simulation vs reality
No continents, no moisture or latent heat, no jet streams; the 1/cos spread and cos φ heating ignore axial tilt; the toy loop speed and sinusoidal monsoon difference are teaching devices, not data; the wetness index is a cosine, not rainfall.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。第 3 步的两行图例改到画布下方的 HTML 段落里，可以换行。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)
Title and description now start with the search term; step 0 opens with a definition; added a three-cell table (step 3), worked examples (step 6, placed before the finale) and Q&A (step 7).
Numbers recomputed: f(45°) 1.031e-4 /s; 10 m/s gives 1.03e-3 m/s2, 0.052 m after 10 s, 6.68 km after 1 h; Ωa 464.6 m/s, u(30°) 134 m/s, u(60°) 697 m/s; annual-mean pole/equator insolation about 0.4.
Fixed: "becomes an westerly" and "becomes an no deflection" (step 2); step 3 called the equator a westerly belt; the 1/cos spread was silently capped at 20 near the poles; step 5 labelled the two shifts with wetness 0.25 differently (float noise); the zh step 2 heading called an equatorward wind a south wind.
Step 1 now has the south pole on the left, as in the later charts.
Links in: climate-energy#step0, seasons-orbit#step2.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6; a different session from the rewrite)
Example 1 and 2 recomputed and confirmed. Fixed: step 2 asks about wind blowing toward the equator but opened at 30°, where the model draws a poleward push (now 20°); step 3 called ±30° and ±60° the middle of a belt; the step 0 label called cos φ the annual mean, against the 40% stated beside it; "real winds never get that fast" (individual jet streaks can come close) now speaks of average winds; the zh monsoon readout read "land is −10 K than sea".
