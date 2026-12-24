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

## 2026-12-24 what the edition merge had dropped (Claude Code, claude-opus-5-6; self-check only)

The retired edition (`variants/claude-code/plate-tectonics/` at a1ba43d2c) was compared with this page again. This replaces the "Not borrowed" line of 2026-12-23.

| Loss | Outcome |
|---|---|
| Lab: classify three unknown boundaries | restored at the end of step 3; it replaces the three cards, whose check only counted selections |
| Lab: subduction dip read from 300 earthquakes | restored after `s3c`; "record" and "clear" became "another 300 earthquakes" |
| Lab: which plate sinks | restored after the step 1 table for two ocean plates; the ocean–continent and continent–continent buttons are covered by the table |
| Lab: direction of motion | restored as step 1's own figure; the three type buttons now set the direction |
| Its speed slider | left out because it changed only the arrow's length, never the type |
| Lab: locked fault | covered by what-magnitude-means#ch1, linked in `s3c` |
| Text: real boundaries are often oblique | restored in `s1e` |
| Text: depth–age formula | restored under the sinking-plate figure |
| Text: arc depth 70–170 km | restored in `s3c` |
| Quiz: from the stripe distance back to the speed | restored after the stripe figure with a new distance, 23.4 km, because the page itself prints the old answer (39 km at 5 cm/yr) |
| Link to density#step3 | restored in `a7` |
| Time control that made the stripes grow outward from the ridge | left out because step 0 shows sea floor growing with time, and the stripe figure already runs from the ridge (now) to older floor |
| Magnetometer trace | left out because it repeats the stripes as a curve |
| Weaker: card `e2b` repeated by `s3a` | the cards are gone; the volcano and fault cards repeated `s3c` and the step 1 table |

- Old errors not copied: site 3 claimed earthquakes deeper than 600 km while its plot cut them off near 420 km (now a 45° plate, all of it in view). Two plates 10 million years apart could count as equal; now only plates less than 5 apart do. Deepest earthquakes go to 700 km, as in the text. The angle fit is a total-least-squares line.
- A wrong answer in the exercise is told what that type of boundary would have left behind.
- Sources: depth–age fits, Parsons & Sclater 1977 (abstract at EarthRef, ERR 43966): the square-root fit for 0–70 and the exponential one from 20 million years; the figure joins them where they cross, near 26, and they differ by less than 80 m from 20 to 70. Arc depth: Syracuse & Abers 2006, 72–173 km over 500 km arc segments, mean 105 (abstract, api.crossref.org/works/10.1029/2005GC001045).
- New: `model.js` (maths only) and `tests/core.cjs`. The ids `evidence`, `shuffle` and `check` stay, because tests/geology-plate-tectonics.cjs looks for them.
- Corrected the same day after a browser comparison by another agent: the parts of the motion are drawn beside the blue arrow, not under it; the divergent slice no longer moves the plate that is held still; the step 2 line now plots the numbers on the cards (it ignored speed for stress and heat for spreading); ages end at 160 million years, the reach of the Parsons and Sclater data; "Ma" and "Myr" are written out.
- Step 0's figure used to stop at 50 million years ago and to speed up as time passed. It now runs from 100 million years ago to today at a steady 4 cm a year: 2,000 km after 50 million years, as in the worked example, and 4,000 km today.
