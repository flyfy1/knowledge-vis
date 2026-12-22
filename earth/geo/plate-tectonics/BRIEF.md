# Plate Tectonics · build brief

## Learning outcome
Learners can distinguish divergent, convergent, and transform boundaries, then connect relative motion to ridge/trench/earthquake evidence.

## Interaction contract
- Step 0 time slider changes the geological snapshot and sea-floor expansion readout.
- Step 1 boundary buttons change arrow direction, cross-section shape, and explanation.
- Step 2 speed and mantle-heat sliders update three derived quantities and a profile trace.
- Step 3 shuffled evidence cards can be selected and checked as a causal loop.
- Chinese/English toggle uses the shared `knowledge-lang` key.

## Scope and model limits
Canvas drawings are schematic. Values in step 2 are relative teaching quantities, not geophysical forecasts. The evidence cards intentionally cover one canonical example per boundary type.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../../../canvas-label-guard.js)（说明见 specs/canvas-label-guard.md），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。

## 2026-12-22 search improvement (Claude Code, claude-opus-5-6, self-check)
- Google ranks the page about 8th for "plate tectonics" with almost no clicks (cause not established); the English page had about 280 visible words of its own.
- Step 0 opens with the definition; step 1 has a table of boundary types with examples; new step4 (causes, worked rate example; placed before step 3) and step5 (questions). step0–step3 ids are unchanged.
- Fixed: the English page showed Chinese boundary readouts, evidence cards and check message; all are string-table keys now. Step 1 no longer mentions a speed control it does not have. The step-2 "Seafloor spread" value was labelled km / Myr but is speed × heat, a relative value, and is labelled so.
- Worked example: 1 cm/yr = 10 km/Myr; 4 × 10 × 50 = 2,000 km; 5,000 km ÷ 25 km/Myr = 200 Myr.
- Fixed: the “Start exploring” button had no handler; it now scrolls to step 1.

## 2026-12-23 independent review of the 2026-12-22 text (Claude Code, claude-opus-5-6; a different session from the writer)
- Rate example recomputed (2,000 km; 200 Myr): correct.
- Fixed: deep earthquakes lie in the direction the plate sinks, not always "inland"; *Mesosaurus* is no longer called "freshwater" (its habitat is debated); step 0's canvas always said "50 Ma" whatever the slider showed; step 1's transform boundary drew no motion and the convergent arrows crossed, now real arrows, with the transform case drawn as a map view because its motion is horizontal.
