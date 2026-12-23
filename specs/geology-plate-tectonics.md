# Geology slice: plate tectonics

## Why this slice
Earth & Space had no causal, manipulable lesson connecting boundary motion to observable evidence. This page fills that gap with one visual mechanism and four short steps.

## Acceptance checks
1. `/geology-plate-tectonics/` loads without external dependencies beyond the existing lesson shell.
2. Every step has one primary interaction and a visible readout.
3. Boundary state changes both canvas arrows and the boundary explanation.
4. Speed/heat changes derived metrics; speed 0 remains a valid state.
5. Evidence shuffle preserves all three boundary kinds; checking three selected cards reports success.
6. `knowledge-lang` toggles all static strings and does not reset slider state.

## Accessibility / resilience
Controls are native buttons and range inputs; readouts use text and `aria-live` for the final check. Canvas is explanatory only, so the causal text remains available without pixel interpretation.

## 2026-12-22 (Claude Code, claude-opus-5-6, self-check)
The page now also has reading sections without a control: the boundary table in step 1, step4 (causes, worked rate example) and step5 (questions). Check 2 applies to steps 0–3 only. All readouts and evidence cards come from the string table in both languages.
