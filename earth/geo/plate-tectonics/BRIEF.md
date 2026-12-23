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

## 2026-12-23 Claude edition merged and retired (Claude Code, claude-opus-5-6; self-check only)
- Owner decision of 2026-12-23: this page is the main edition; `variants/claude-code/plate-tectonics/` is now a redirect here (specs/claude-code-editions.md).
- Borrowed: a magnetic-stripe lab in step 3 that turns stripe width into a spreading rate; the Wadati–Benioff zone and why the volcanic arc sits where it does; how long a fault takes to store a large earthquake's slip; a question on why ocean plates sink.
- Numbers: normal intervals 0–0.78, 0.99–1.07, 1.77–1.95, 2.58–3.04, 3.11–3.22, 3.33–3.58 Ma and the four short ones back to 5.23 Ma (Cande & Kent 1995, rounded); 0.78 Myr at 5 cm/yr = 39 km; arc distance = 100 km ÷ tan(dip) = 100 km at 45°, 173 km at 30°; 3 m ÷ 3 cm/yr = 100 yr. Densities 2.7 / 2.9 / 3.3 g/cm³ are typical values.
- Editions differed on the deepest earthquakes (about 700 km here, 670 km there). Kept 700: 670 km is about the depth of the mantle boundary, and well-located earthquakes occur down to nearly 700 km.
- Not borrowed: the old edition's own subduction, stick-slip and boundary labs; steps 1, 2 and 4 already carry those ideas.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)
- Deepest earthquakes: 700 km is right. The USGS says earthquakes occur from the surface to about 700 km (usgs.gov FAQ "At what depth do earthquakes occur?"), and its catalogue lists M 5.5 to 6.1 events at 688 to 700 km near Fiji (1985, 2002, 2007). 670 km is too shallow.
- Fixed: the arc-to-trench distances were stated as facts; they are a straight-line estimate, and real slabs steepen with depth. The last question repeated two rows of the step 1 table. The Chinese stripe readout mixed "Myr" into a Chinese sentence.
- Recomputed: 39 km and 16 km stripe distances, 100 and 173 km, 100 years.

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Search Console, 2026-12-10 to 12-22: "tectonic plates movement" 57 impressions, average position 8.8. The heading of the causes section now names the movement of tectonic plates; nothing else changed.
