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

## 2026-12-23 Claude edition merged and retired (Claude Code, claude-opus-5-6; self-check only)
- Owner decision of 2026-12-23: this page is the main edition; `variants/claude-code/atmospheric-circulation/` is now a redirect here (specs/claude-code-editions.md).
- Borrowed: how a temperature difference becomes a pressure difference and then wind (step 1); a heat-transport lab (step 1), rebuilt as a two-term energy-balance model; why the sea warms slowly and which way the South Asian monsoon blows (step 4); how the Hadley cell depends on the spin (a new question).
- `tests/core.cjs` checks the lab: gap 121 °C without transport and about 45 °C at D = 0.6, peak about 5.2 PW at 35.3°, a global mean that does not depend on D, and energy balance poleward of 40°. It also recomputes 20 m per °C and the Held–Hou widths (31° and 15°, with a gap of 115 °C and a 10 km deep layer).
- Constants: solar 340 W/m² with P2 coefficient −0.477, co-albedo 0.68 − 0.2 P2, emission 203.3 + 2.09 T (North's standard teaching values).
- Not borrowed: the angular-momentum lab (example 2 has the same numbers, 134 and 697 m/s), the pressure-surface lab and the two-layer monsoon model (steps 1 and 4 already show both loops). No disagreement on facts.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)
- Fixed: the Held–Hou width used a gap of 115 °C that the page never shows (step 1 gives 121) and did not say how deep the air layer is. It now uses 120 °C and 10 km, both stated: 32°, and 16° for a 12-hour day.
- Recomputed: gap 121 and 45 °C, transport 5.2 PW at D = 0.6, 20 m per °C.

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Step 2 drew a definite wind at 30 and 60 degrees, where step 3 speaks of a boundary. It now draws no arrows there and says why.
