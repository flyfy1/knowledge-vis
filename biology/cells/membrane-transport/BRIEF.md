# BRIEF · membrane-transport 物质跨膜运输

Category `biology`, stage `senior`. One page since 2026-12-24: the best of the first edition (one lab for concentration, permeability, pump and tonicity) and of the older parallel edition (five labs and a wrap-up by claude-opus-5-5, 2026-11-09), merged and extended by claude-opus-5-6. Text sources: `content.en.md`, `content.zh.md`; numbers pinned in `tests/core.cjs`.

## Sections (reading order; `#step0` to `#step5` keep the meaning they had in the parallel edition)

| Anchor | Question | Lab |
|---|---|---|
| step6 | How do things get across? Answer and table of six ways | none |
| step0 | Why does the crowd move one way when nobody pushes? | random walkers, pores 0 to 4 |
| step7 | Which molecules get through a bare bilayer? | table of permeabilities |
| step1 | Does twice the difference bring in twice as much? | carrier curve against bilayer line |
| step2 | Why are cells small? | radius, half-time |
| step3 | What is osmosis; when does a cell burst? | outside osmolarity, water channels, presets; saline worked out |
| step8 | Why does lettuce wilt; plasmolysis | plant cell with a wall |
| step9 | Can a 300 mOsm/L solution burst a cell? | salt, salt + urea, urea |
| step4 | What does it cost to push sodium uphill? | pump against leak, ATP cut |
| step10 | How does the gut pull in glucose uphill? | what the sodium difference pays for; ceiling worked out |
| step11 | Seven common questions | none |
| step5 | Summary, formulas, limits, quiz, links, sources | none |

## Models and what they leave out

Random walk with seeded numbers, a slab membrane and a crossing counted only when a molecule comes out on the other side. Carrier Km 5 mM, permeability 1 µm/s, water and urea speeds, burst at 1.6 times and the pump's Km and time scale are illustrative, and the page says so. Cells are drawn flat, area for volume; dots have the same spacing inside and outside when the concentrations are equal. Animal cell: 40% of the volume does not follow the water. Plant cell: wall as a spring of 8 MPa, 10% fixed, 300 mOsm/L when limp, 20 °C. Cotransport: energy limit at 37 °C, not a prediction. The voltage is left out of the sodium leak.

## What each edition had, and where it is now

| Loss or fault | Now |
|---|---|
| First edition: hypotonic and hypertonic presets swapped, flow arrow reversed | both right (step3); corrected on the old page first, in a commit of its own |
| First edition: solute blocked, difference stays, no flow | covered by step0 with every pore closed |
| First edition: water permeability on or off | partly: the button in step3 slows the water to a quarter instead of stopping it; a cell whose water cannot move at all is left out |
| First edition: tonicity presets | covered by the presets in step3 |
| First edition: one lab for solute flow, water flow and pump together | left out: the same solute crossed the membrane and drove osmosis, which contradicts the explanation of tonicity; each mechanism has its own lab now |
| Parallel edition: five labs, ghosts of earlier runs | kept; the bare-bilayer line in step1 is lower, because it could overtake the carriers |
| Parallel edition: why cells make carriers (far more flow at low concentration); more molecules inside than outside | restored in step1 and in the hint of step0 |
| First edition: changing the concentration inside the cell for osmosis | left out: only the difference matters, and the outside slider shows it |
| Parallel edition: quiz on molecules crossing at balance | now a common question; the new quiz needs steps 4 and 10 together |
| Parallel edition: hints gave the numbers away (0.76, 1.3, 1.71, 1.06, 45 mM) | hints ask, the readouts answer |
| New: table of ways across, permeability table, plant cell, osmolarity against tonicity, cotransport, saline and ceiling worked out, questions, sources | added |

## Sources opened

OpenStax Biology 2e 5.1, 5.2, 5.4, 30.5; Anatomy and Physiology 2e 3.1, 23.7; College Physics 2e 12.7; Chemistry 2e 11.4. Alberts, Molecular Biology of the Cell, 3rd ed., permeability figure and ion table through BioNumbers. Holman 2020 (GLUT), Wright 2021 (SGLT), MedlinePlus (osmolality), DailyMed (0.9% saline 308 mOsmol/L), University of Michigan osmotic fragility test, PMC3299169 (share of energy used by the pump), LibreTexts (osmolarity and tonicity), NOAA (seawater), UN News (oral rehydration salts).
Not sourced: the stretch at which a red cell bursts (marked illustrative), the wording of Chinese school books; aquaporins only from an excerpt.

## Review

Written and checked by the author (claude-opus-5-6): core tests, readouts, pictures at 1280 and 390 px, canvas sweep.

2026-12-24, comparison with both older editions and fact check by a separate Claude agent, in the browser, zh and en, 1280 and 390 px. Its findings were applied by the author; the agent has not looked again. Corrected: printed steps of the ceiling example did not give the printed results; the bare bilayer overtook the carriers; dots in the cell pictures did not show concentration; school terms were missing (semipermeable membrane, osmotic pressure, concentration gradient, vacuole, 原生质层, 质壁分离复原); seawater was compared by total particles where only salt is meant; the 0.5% salt figure and the pump's share of energy had the wrong source; restoring ATP jumped to the end of the interrupted run; readouts without molecules, near the limp state and before the end of a run.
Not checked by anyone: Wright 2021 could not be opened by the reviewer (another review confirms 2:1 and 1:1); a measured osmolality of 0.9% saline; the aquaporin share of the water flow.
