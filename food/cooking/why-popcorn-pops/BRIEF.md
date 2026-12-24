# BRIEF: why-popcorn-pops

`food/cooking/why-popcorn-pops/` · 爆米花为什么会爆开：一粒玉米里的高压锅 / Why Does Popcorn Pop? A Pressure Cooker in Every Kernel
Commissioned in `.agent/kg-1222/round-4/BRIEFS-13-24.md`, C.1 (topic 20). Written 2026-12-24 by Claude Code (claude-opus-5-6), Chinese and English.

**Question.** How does a hard kernel flip into a white flower in an instant, and why do a few in every batch refuse?

## Chapters
1 heat expansion? · 2 water sealed in the hull (lab) · 3 why about 180 °C (lab) · 4 the instant it opens (lab) · 5 the sound and the jump (lab) · 6 kernels that don't pop (lab) · 7 too dry, too wet · 8 shapes · 9 ordinary corn and the popcorn cannon · 10 open questions, December 2026 · 11 three checks for fewer duds.

## Labs and what they rest on
1. **ch2, one sealed kernel.** Saturated steam (Wagner–Pruss) times a one-parameter water-binding curve through the five points of Wu & Schwartzberg Table VI. The hull limit is a setting; its default (7 bar) is inside their 95–105 psi. The curve is extrapolated from 6.5% to about 13% water (dry basis), and the page says so. With 7 bar the model bursts at 175 °C, while they measured 183.5 °C; the page states the mismatch instead of tuning it away. The review found the likely cause: worked back from the paper's own Table VI (volume ratio estimated with the pressure before the pop), the share of pure-water pressure is 68–70% at 11–21% water (dry basis), while the extrapolated curve has 89%; with the paper's share a 7 bar hull bursts at 186–187 °C (`implied()` in models.js). The curve itself was not refitted: the five Table VI points and the worked-back ones do not lie on one simple curve. With one limit (8.6 bar) all five of their popping temperatures come out within 2.5 °C, but their spreads are 4.5 to 9.2 °C, so this is agreement in direction, not proof.
2. **ch3, a batch of 100.** Two bell curves: Wu & Schwartzberg's mean and spread (read), and the oven pair 17 of 50 and 48 of 50 (2015 paper, fig. 1). Hot air: temperature inside the kernel. Oven: temperature of the oven. The page says they are different quantities.
3. **ch4, steam that stays.** Water balance from Table VI; steam at 100 °C and 1 atm. The needed share (3% to 11%) follows from the measured ratio and is the least possible; if the walls set at the pressure before the pop, Table VI gives about 52% for the 14% kernel. The page states both.
4. **ch5, two kernels, two films.** A (fig. 3a, 2,900 pictures/s): split 6.9, leg 13.8, jump 20.7, landing 89.7 ms. B (fig. 6, 2,000 pictures/s with sound): first split 0, second 100, pop 106–156 ms, before any jump. The draft had joined both into one kernel. The microphone slider shows that distance can't explain the delay.
5. **ch6, a hole in the hull.** Heating, drying and choked flow through a round hole, step by step. The steady loss is set once so that a whole kernel has lost 17.5% at the burst (published conclusion 16–19%; the five batches of Table VI, in 211 °C air, give 16–24%). The heating constant gives 184 °C at 95 s, the 14.8% row of Table I; with the 7 bar limit the whole kernel bursts at 79 s. Stricter than real corn: cut kernels still popped 51% to 79% of the time. The page says so.

**No live page runs these labs** (searched reg-repo at 07ef2810c, zh and en, for popcorn, vapour pressure, adiabatic, bursting, leak rate, bell curve, slow motion, foam). Nearest neighbours: `why-volcanoes-erupt#ch2` (dissolved water leaving rising magma; linked), `how-bread-rises#ch7` (oven spring), `why-cooking-times-vary#ch7` (boiling point against pressure, a figure; the pressure cooker's 120 °C and about 100 kPa agree with the steam curve here and are tested).

## Changed from the plan
- **Hull figures.** No hull strength in megapascals and no hull stress lab. The 2015 estimate (about 10 MPa, 160 µm, 3.1 mm radius, so about 10 bar) is quoted as an order of magnitude. The page uses the pressures of Wu & Schwartzberg 1992 (read in full) and the thicknesses of Freire et al. 2020 (read in full).
- **The plan's lab 2 check** ("a large crack never reaches the limit") does not fit the measurements: cut kernels often popped, only small. Said beside the lab.
- **"21 mg of water would fill 43 cm³"** left out; lab 4 uses the published water table instead.
- **Safety line** (hot oil, small children): no agency page was opened, so there is no such line, and the page gives no recipe with oil.
- No health, diet or acrylamide content.

## Sources
| Point | Where | Read |
|---|---|---|
| 194-fold; popping temperatures; 110–120 psia, 95–105 psi; water before, during and after; volume ratios; cut hulls; preheating; coating; re-wetting; 30 frames/s; 1983 and 1984 results; moisture 12.5–14.0% | Wu & Schwartzberg 1992, Cereal Chem. 69:567, cerealsgrains.org/publications/cc/backissues/1992/Documents/69_567.pdf | full text |
| Air pocket and oil ideas, broken pieces and hull-less kernels pop, soft corn leaks | Weatherwax 1921, journals.indianapolis.iu.edu/index.php/ias/article/download/13885/13969/20349 | full text |
| Exponent 1.3; flakes at 1/30 atm (Table 1, in oil) | Quinn, Hong & Both 2004, arxiv.org/pdf/cond-mat/0409424 | read in part (theory, method, Table 1) |
| Hull 39–41 and 108 µm against 0–7 and 30–35 ml/g; denser starch | Freire et al. 2020, Ciência Rural, scielo.br/j/cr/a/Sf8vvxGyWf8J4rK7BxnHKJj | full text |
| 1983: about nine-tenths less popping without hull | Damasceno Junior et al. 2022, PMC8728428 | relevant passages ("90.4% decrease"); second-hand for 1983 |
| 17/50 at 170 °C, 48/50 at 180 °C; about 10 bar from the hull; weak dependence on hull and size; both films; 490° turn, 20 µJ, 1 cm; pop before any jump; echoes, no main pitch | Virot & Ponomarenko 2015, 10.1098/rsif.2014.1247, pmc.ncbi.nlm.nih.gov/articles/PMC4345489 | **full text and figures** (review, 2026-12-24); the press reports are no longer used |
| Each bubble is one starch grain | Parker et al. 1999, J. Cereal Sci. 30:209, agris.fao.org record 65dfb176b766d82b1802e374 | abstract |
| Hull cellulose and water loss; 14 varieties, 4–47% | Tandjung et al. 2005, 10.1021/bm049220l; sciencedaily.com/releases/2005/04/050415112829.htm | abstract; release through a summary |
| 9.0 / 71.2 / 12.3 / 7.6%; 28.6 and 53.5 cm³/g | Sweley et al. 2011, digitalcommons.unl.edu/foodsciefacpub/109 | abstract |
| Tip hull thicker; no popping without hull | Kim, Park & Kim 1995, Korean J. Crop Sci. 40:98, koreascience.kr/article/JAKO199511922906672.page | abstract (en, ko) |
| Ball and butterfly starch | Ma et al. 2026, 10.1111/1750-3841.71540 | abstract |
| 957 flakes, no separate groups | Yang et al. 2026, 10.3390/genes17060690, PMC13300098 | relevant passages of the full text |
| Strawberry Popcorn genome, 12 marker genes; maize from teosinte in Mexico | Fang et al. 2025, 10.1111/pbi.70125, PMC12205860 | relevant passages of the full text |
| Maize in Peru: cob with husk 6775–6504 cal BP, Proto-Confite Morocho (primitive popcorn race), popcorn kernel about 5400 cal BP | Grobman et al. 2012, 10.1073/pnas.1120270109, PMC3277113 | relevant passages of the full text |
| One kernel in lunar gravity | Collicott & Lokhande 2026, 10.2478/gsr-2026-0005 | abstract (Crossref); one kernel, strict power limits, a teaching tool: engineering.purdue.edu/AAE/spotlights/2025/2025-0311-collicott-space-popcorn-blue-origin-flight-experiments (through a page summary). Date 4 February 2025: Blue Origin's posts as cited by en.wikipedia.org/wiki/Blue_Origin_NS-29. Purdue's page says 3 February |
| Anderson 1901, 1904 | mnhs.org/mnopedia, Anderson, Alexander P. | full text |
| Beidaihe 1938, Yoshimura 1945, 1 MPa gauge (MythBusters, 2013), German cannons unsourced | Xiaomeng Liu 2020, mmea.hku.hk/the-popcorn-maker-an-american-technologys-journey-to-east-asia | full text |
| 374 °C, 1,673 ml/g, 343 m/s | textbook constants; steam curve checked against the two values printed by Wu & Schwartzberg | – |

## Concepts
popcorn-hull-pressure-vessel #ch2, popcorn-critical-temperature #ch3, starch-foam-expansion #ch4, unpopped-kernel-leak #ch6, popcorn-moisture-optimum #ch7, popcorn-frontier #ch10. Whole-question phrases (why does popcorn pop, 爆米花的原理) belong to the page title and ch1.

## Proposed edges (from > to : type, chapter)
- particles-states (#step4) > popcorn-hull-pressure-vessel : foundation, ch1
- latent-heat-refrigerant > popcorn-hull-pressure-vessel : foundation, ch2 (why pressure sets the boiling point)
- glass-transition-crystallinity > starch-foam-expansion : connection, ch4 (damp starch softens like a plastic)
- stress-strain > popcorn-hull-pressure-vessel : connection, ch9 (pull in a shell)
- popcorn-hull-pressure-vessel > popcorn-critical-temperature : foundation, ch3
- popcorn-hull-pressure-vessel > starch-foam-expansion : foundation, ch4
- starch-gelatinisation-crumb-set > starch-foam-expansion : connection, ch4
- oven-spring > starch-foam-expansion : connection, ch4
- popcorn-hull-pressure-vessel > unpopped-kernel-leak : foundation, ch6
- unpopped-kernel-leak > popcorn-moisture-optimum : connection, ch7

`surface-drying-water-wall` from the brief is not used: a kernel dries through its hull, not at a wet surface.

**Should link back:** why-cooking-times-vary#ch7 (a kernel as a pressure cooker) and #ch8 (Spencer's popcorn), how-bread-rises#ch7, why-volcanoes-erupt#ch2, materials-science, how-habits-form#ch1.

## Traps
- Absolute or gauge: 7.6–8.3 bar is inside, 6.6–7.2 bar is across the hull. Lab 1's limit is the difference; its curves are absolute.
- The paper's moisture is per dry matter; the page converts to a share of the total weight.
- "Critical temperature" is not water's critical point.
- Chapter 5 has two kernels. Never write that the pop comes while the kernel is in the air.
- The sound is a proposal by its authors. The split without sound is the observation.
- Volume ratio (single flakes), ml per gram (a bowl) and ratios in other papers are not the same measure.
- No held page is linked. Tested.

Status 2026-12-24 (writer)

Status 2026-12-24 (reviewer): READY. Built and tested in a scratch clone of reg-repo main 2926b3efb (releases 16 to 22 and later), copied back here. Corrected: chapter 5 (two films joined into one; lab 5 rebuilt), the oven data, the cause of the ch2 mismatch, how the foam sets, broken pieces at 17% water, the Peru finds, the flight, the cannon section, a warning not to copy the puffing machine, generic aliases removed. Not opened in full: Parker 1999, Tandjung 2005, Sweley 2011, Kim 1995, Ma 2026, Collicott 2026; Hoseney 1983 and Roshdy 1984 are second-hand.
Verified-By: Claude Code (claude-opus-5-6), a separate session from the writer; cold read in zh and en before BRIEF.md, main sources reopened, lab numbers recomputed with separate code, labs checked at 320, 390 and 1280 px, default and switched
