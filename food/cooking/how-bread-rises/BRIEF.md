# how-bread-rises: brief and source record

**Question.** Flour and water, some kneading, some waiting: what blows the bubbles, and why does dough sometimes not rise?
**Path.** food/cooking/how-bread-rises/ · long essay · zh and en · 11 chapters, 6 labs, 9 diagrams.
**Titles.** Page heading: 面团是怎么变成面包和馒头的 / How Dough Becomes Bread. Search title (front matter): 面团发酵原理：为什么有时发不起来 · 面包和馒头 / How Does Yeast Make Bread Rise? Gluten, Hydration and Sourdough.

| Chapter | Case | Lab / diagram | Limit stated |
|---|---|---|---|
| 1 From mixing to table | one loaf, one batch of buns | dg-timeline | many real variations |
| 2 What is gluten, must you knead | windowpane; no-knead | dg-gluten | drawing is tidier than gluten |
| 3 Hydration | 500/325 and 300/195 | lab: true hydration | weights only, not feel |
| 4 How yeast raises dough | sugar needed to double | dg-bubble | gas leaks ignored |
| 5 Why dough does not rise | 16 °C kitchen | labs: time to double; water temperature; dg-poke | net never breaks in the model |
| 6 Sourdough, old dough, alkali | 24 °C against 32 °C | lab: yeast against bacteria; dg-sour | two strains, broth |
| 7 Oven spring | 30 to 70 °C | lab: three causes | no leaks; no gas made in the oven |
| 8 Foam to sponge | half-baked loaf; fridge | dg-foam, dg-ladder (to scale) | different flours and instruments |
| 9 Steam against oven | 6 cm bun, 10 cm loaf | lab: heat into dough; dg-steam | shape fixed, no spray |
| 10 Frontier and disputes | heat-tolerant yeast | – | only papers found |
| 11 Why did it fail | three worked cases | dg-tree | likely causes, not a diagnosis |

The gap brief's noodle/alkali chapter was replaced by sourdough, old dough and alkali: alkaline noodles are already in why-browning-tastes-good ch5. Its "dough strength" model was dropped: no measurements to test it against.

## Models, and what is the page's own choice
- ch3: arithmetic. Tested on King Arthur's worked example.
- ch5: gas in proportion to yeast, Q10 = 2 (UBC student study: 0.774 to 1.54 between 25 and 35 °C); Henry's law fills the water first. **Fitted:** 2.3 mL/min per g dry yeast at 30 °C, from the 2026 bun recipe. **Mine:** gas-free dough 1.12 g/mL, no breaking point. Outside tests: Purlis dough (1.9× at 25 °C, "about doubled"; only 1.5× if the room was 20 °C, which the paper does not say) and the Illinois recipe. Shop-bought instant yeast in a rheofermentometer (PMC7866614: 7 g to 250 g flour, 315 g dough, 1774 mL, 28 % lost): 10–15 % below the model if one assumes 28.5 °C, 3 h (the standard method; the paper only names it) and 55–65 % water (not stated). At 2.8 % yeast and no added sugar the average may be limited by sugar, so the page says only "about the same, slightly less". The freshly grown lab yeast (0.6 g, 400 mL in about 90 min, PMC13628675) made about three times as much per gram. All said in the text.
- ch6: Gänzle's formula and coefficients as printed in his letter. Bacteria: his strain L. sf I, whose formula matches his printed table to 0.006 (L. sf II's is up to 14 % off its own table). Two table entries look like misprints and are left out of the test (yeast at 16 °C, bacteria at 28 °C). Sourdough yeast in broth, not baker's yeast; growth, not gas.
- ch7: ideal gas at constant pressure, Wagner–Pruss vapour pressure (tested against a steam table), Henry's law. **Mine:** setting at 70 °C, starting gas equal to the dough volume, 60 g water. Gives +46 % for three effects with no leak: neither a ceiling nor a forecast. Belgian doughs rose 18.6–31.5 % (they went in with 400 mL per 100 g flour, for which the model gives +50 %); another study in the same kind of oven, with three times the yeast, oil and improver, got 36–113 %. Not tuned. Tested by a mole balance solved separately.
- ch9: properties from Purlis and Salvadori; **mine:** solid ball or long cylinder, water leaves only at 100 °C, emissivity 0.9. No fitting. Tested with a separate solver, a finer grid, an energy balance, and against measured cores and loss. Pup loaf at 215 °C: 67 °C measured at 10 min, model about 14 °C higher, and 91 °C about two minutes early (loaf width 7.5 cm is a guess; said in the text since the review; the lab no longer says "cooked"). Dry shell 2.5–3 times the measured crust (said in the text).

## Sources
"Opened" = the paper or page itself was read (at least the part used). "Abstract" = abstract only. "Secondary" = a search summary or another source's report.

| Used for | Source | Read |
|---|---|---|
| raw flour and dough | https://www.cdc.gov/food-safety/foods/no-raw-dough.html ; Health Canada, safe handling of flour | opened |
| fermentation does not remove gluten | FDA, questions and answers on the gluten-free food labeling final rule, fda.gov | opened |
| sourdough and gluten fragments | Engström 2015, PMC4425136 | opened |
| glutenin, gliadin, disulphide bonds | Wieser 2007, PubMed 17008153 | abstract |
| gluten about 80 % of wheat proteins; lipid films | 2026 review, PMC12802389 | opened |
| understanding still incomplete | Shewry & Belton 2024, J. Cereal Sci. 117, 103895 | search summary of the abstract |
| northern mantou flour 10.7–12.7 % protein; shrinkage | PMC9914789 | opened |
| water 54–65 % with 8.1–13.3 % protein flours | Rubenthaler 1990, cerealsgrains.org 67_471.pdf | opened |
| old dough, alkali, yellowing, B vitamins; 100 g buns 20 min | Yan 2020, PMC7037005 | opened |
| 48 % water; best proof 1.3 mL/g; stiffening 71–95 °C | 2024 frozen buns, PMC10969287 | opened |
| bun recipe, 92 °C at 9 min, starch 51–62 °C, done at 90–93 °C | 2026 stuffed buns, PMC12939501 | opened |
| skin 41.5 %, crumb 39.3 % water | https://apjcn.qdu.edu.cn/24_2_12.pdf | opened |
| 66/65/73 % hydration; water rule; 139 °F; sugar line | https://www.kingarthurbaking.com/blog/2018/05/29/desired-dough-temperature and its baker's percentage and yeast pages | opened |
| loaf recipe, centre 195–210 °F, kneading time | University of Illinois, Iowa State, NMSU (E206) Extension pages | opened |
| altitude | Colorado State University Extension | opened |
| gas doubles from 25 to 35 °C | UBC student study, ojs.library.ubc.ca (188348) | opened |
| baker's yeast optimum 32.3, limit 45.4 °C | Salvadó 2011 | abstract |
| sourdough growth curves | https://nyx.org/~dgreenw/whatistherelationshipbetwe.html ; Gänzle 1998, AEM 64:2616 | opened (author's letter); abstract |
| oven spring over in the first third; Bloksma's share; bubbles shrink first | https://www.campdenbri.co.uk/blogs/bread-dough-rise-causes.php | opened (Bloksma second-hand) |
| 16 strains, 18.6–31.5 %, 42.2 and 11.8 % alive | Vandenbosch 2025, doi 10.1016/j.foodchem.2025.145151 | abstract |
| K. marxianus 41.5 %; yeast steady at 59 °C, 5–42 % at 77 °C; core profile | PMC13628675 | opened |
| bread properties, crust thickness, dough doubling | Purlis & Salvadori 2010, https://sedici.unlp.edu.ar/bitstream/handle/10915/128243/Documento_completo.pdf | opened |
| 13.1 % weight loss | PMC9689304 | opened |
| 4 °C stales fastest | 2011 storage study, Starch/Stärke (AGRIS 65df4ed9…) | abstract |
| shop-bought yeast gas test; method temperature | PMC7866614; PMC8156759 (AACC 89-01, 28.5 °C, 180 min) | opened |
| other oven-spring results, 36–113 % | Liza-Diaz 2026, as reported in PMC13628675 | second-hand |
| starter safety; no-knead dough at most 2 h at room temperature | Colorado State University Extension, sourdough starter best practices | opened |
| spoiled starter signs | South Dakota State University Extension, sourdough starters | opened |
| gluten-containing bread and coeliac disease | NIDDK, eating, diet and nutrition for celiac disease | opened |
| windowpane; poke test; passive gluten development | King Arthur Baking blog, 2022-10-14, 2022-08-22, 2022-05-25 | opened |
| yeast in warm water, 5–10 min | Bob's Red Mill, how to proof yeast | opened |
| food-grade sodium carbonate standard | GB 1886.1-2021 | title and scope only |
| Henry's constant; vapour pressures | NIST WebBook; Wikipedia table | opened |

No source found, and the page says so: cold against boiling water for buns; resting with the lid on. Rules of thumb, labelled as such on the page: windowpane, poke test, yeast in warm water, and the two finer reasons given for no-knead. No reliable dose of alkali was found, so the page gives none.

## Concepts
gluten-network #ch2 · bakers-percentage-hydration #ch3 · yeast-dough-fermentation #ch4 · sourdough-yeast-lab-balance #ch6 · oven-spring #ch7 · starch-gelatinisation-crumb-set #ch8 · bread-frontier #ch10

## Proposed edges (from > to : type)
- enzymes > yeast-dough-fermentation : foundation (ch4)
- logistic-growth > yeast-dough-fermentation : related (ch4)
- ph-scale > sourdough-yeast-lab-balance : foundation (ch6)
- how-soy-sauce-gets-its-flavor > sourdough-yeast-lab-balance : related (ch6)
- kinetic-theory > oven-spring : foundation (ch7)
- why-cooking-times-vary > starch-gelatinisation-crumb-set : related (ch8, ch9)
- why-browning-tastes-good > starch-gelatinisation-crumb-set : related (ch9, crust)

## Pages that should link back
why-browning-tastes-good (ch3 or ch5), why-cooking-times-vary (ch2, ch9), how-soy-sauce-gets-its-flavor (ch4), enzymes, logistic-growth.

Status 2026-12-23 (writer): written, built, models test 569/569, browser test and canvas sweep passed on the final build; not registered, independent review pending.

Status 2026-12-23 (reviewer): READY. Corrected: the ch9 lab said "cooked" from a centre that runs hot; ch5 times read as a schedule; ch7 "ceiling" contradicted by published rises above it; Gänzle's strains no longer called San Francisco sourdough; safety text added for starters, no-knead dough, alkali and coeliac disease; flour names compared. Not verified: Bloksma 1990 (second-hand through Campden BRI, page reopened), Vandenbosch 2025, Salvadó 2011 and Shewry & Belton 2024 beyond their abstracts, Liza-Diaz 2026 (second-hand).
Verified-By: Claude Code (claude-opus-5-6), a separate session from the writer. Scope: read zh and en in full (BRIEF.md was opened with the English read); models of ch3, ch5, ch6, ch7 and ch9 re-derived or checked against outside data; sources above; model, build, browser and canvas checks rerun.

## Status 2026-12-23 (registrar)

Registered as food/cooking, stage senior. All 7 proposed edges added after checking each against its chapter; pages named without a concept start at the
concept the chapter uses (moromi-microbial-relay, cooking-time-thickness, surface-drying-water-wall). koji-making-heat was left out: no sentence of the
essay is about koji. The tag Fermentation became Bread, so that a search for "bread" or 面包 opens this page and "fermentation" stays with fermented tofu.
Back-links added on why-browning-tastes-good (ch3), why-cooking-times-vary (ch2), how-soy-sauce-gets-its-flavor (ch4), enzymes (step 2) and
logistic-growth (step 0). No safety wording was touched.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Raw flour, starters and coeliac disease: what the agencies say, reported as theirs.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
