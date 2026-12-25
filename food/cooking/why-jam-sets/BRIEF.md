# why-jam-sets: brief and source record

**Question.** A pot of thin red syrup cools and stands up by itself. What is holding the water?
**Path.** food/cooking/why-jam-sets/ · long essay · zh and en · 11 chapters, 5 labs, 9 diagrams. No new subtopic (`cooking` exists).
**Titles.** Heading: 果冻和果酱为什么会凝固？ / Why Does Jam Set? Search title: 果冻和果酱为什么会凝固？果胶、糖和酸各管什么，果冻为什么怕鲜菠萝 / Why Does Jam Set? Pectin, Sugar, Acid, and Why Pineapple Ruins Jello.

| Chapter | Lab / diagram | Limit stated |
|---|---|---|
| 1 Where the water goes | lab: threads to a net; dg-net | flat grid, small, threshold not pectin's |
| 2 Pectin and fruits; short history | dg-kinds, dg-peel (to scale) | two kinds is a simplification |
| 3 Why so much sugar; water activity | dg-sugar, dg-aw (both to scale) | can't judge a jar; not measurable at home |
| 4 Why lemon | dg-ph (to scale); lab: sugar, acid, pectin | cells are matched statements; amount of pectin left out |
| 5 When it is done; altitude | lab: thermometer; dg-alt (to scale) | table sugar only; constant fitted to about 67 % |
| 6 Why it is not setting | none | practical guidance, not trials; grouping is ours |
| 7 Jello melts, jam doesn't | lab: three gels with memory | no clock; pectin left out because reviews disagree |
| 8 Pineapple in jello | lab: scissors; dg-cut | cutting speed is ours; not a canning standard |
| 9 Agar, starch, egg, tofu | dg-ways | chocolate and mayonnaise set in other ways |
| 10 Frontier, December 2026 | none | opened papers only |
| 11 The next batch | none | keep to a tested recipe for storing |

## Departures from the gap brief
- Lab 4 has two gelatins and agar, not pectin: reviews of 2010 and 2025 list high-methoxyl gels as irreversible, those of 2023 and 2026 as reversible (the 2026 sentence repeats the 2023 one: one witness), and none gives a temperature. Chapter 7 says so.
- Water activity sits in chapter 3; altitude in chapter 5.
- The brief's Lab 3 (thermometer) is the lab in chapter 5 here; its lab 2 is in chapter 4.
- The jellying point is taught in chapter 5 but is not a concept: the six in the brief are the limit.
- Chapter 9 widened to starch, egg and tofu.

## Models, and what is the page's own choice
- Grid (ch1, ch8): 20 × 21 points, independent links, seeded. On this shape the chance of joining at p = 1/2 is exactly 1/2 (duality); 6,000 batches give 0.50. Union-find checked with a separate flood fill.
- Sugar, acid, pectin (ch4): no formula. Below 55 % solids "no" (three reviews say at least 55); 58 % "sources differ" (reviews 55 and up, 2018 experiment gels slowly from 56, Nebraska already weak at 63 to 64); 64 weak; 66 well; 72 hard. pH 2.8 hard or weeping; 3.2 best; 3.5 depends (limit 3.4 slow-set, 3.6 rapid-set); 4.0 no. **Ours:** the worse of the two decides. Low-methoxyl: calcium needed; the 2022 review gives pH 3 to 7 in its section 7.2 and 2.0 to 6.0 in an earlier one, so pH 2.8 is "sources differ".
- Boiling (ch5): water activity a = x_w · exp(−6.777 · x_s²) (Norrish; constant for sucrose from Zuorro 2021, fitted for sugar mole fractions 0.018 to 0.098, about 26 to 67 % by weight; applied here near 104 °C and a little beyond), then the temperature where a × steam pressure = air pressure. Antoine equation and standard atmosphere as in why-cooking-times-vary ch7, but one constant set throughout: that page's change of set at 100 °C is a step of 0.15 °C.
- Check against Gerlach's table in Browne 1912, p. 651, not used to build the curve. Model minus table, 10 to 80 %: −0.23, −0.21, −0.29, −0.32, −0.09, +0.16, −0.92, −0.58 °C. At 90.8 % the model is 7.6 °C too high (outside its range, not shown). The rule of 8 °F read backward: 66.2 % in the model, 64.1 % by a straight line between Gerlach's points at 60 and 70 %, 65.3 % by a power-law line; the page gives both. Second check: Ziegler's factor for pure syrup, within 0.45 °C from 50 to 70 %. Simple law 0.512 °C per mol/kg: 2.8 °C at 65 %.
- Altitude: local boiling point + 8 °F against the nine figures of the USDA guide, within 0.45 °C.
- Gels (ch7): ranges as reported; inside a range the state is "depends on the batch". 100 °C as the top of agar's melting range is ours ("85 °C or higher" in the source).
- Bromelain (ch8): 83 % left at 50 °C (taken as 60 min) and Ea 313.18 kJ/mol, both from the abstract; 40 °C and 80 °C come out right. **Ours:** a tenth of the links lost per hour; 75 % of links at the start.

## Sources
"Opened" = the page or paper itself was read, at least the part used; F = through a fetching tool that returns extracts. "Abstract" = abstract only.

| Used for | Source | Year | Read |
|---|---|---|---|
| 65 % solids, 0.5–1.5 % pectin, sugar and pH windows, slow- and rapid-set limits, low-methoxyl, invert sugar | Univ. of Nebraska–Lincoln Extension G1604, D. Smith, "Fruit Jellies", copy at https://ucanr.edu/media/246844 | Jan 2006 | opened |
| 55–75 %, pH 2.5–3.5, forces, egg-box dispute, reversible on heating | "Pectin Hydrogels: Gel-Forming Behaviors, Mechanisms, and Food Applications", Gels 9:732, https://pmc.ncbi.nlm.nih.gov/articles/PMC10530747/ | 2023 | opened (F), first 100,000 characters |
| same wording again (counted as one witness with the above); acid lowers repulsion | "Review on Gelling and Foaming Agents in Food", 10.1002/fsn3.72437, PMC13633557 | 2026 | opened |
| >55 % and pH <3.5; low-methoxyl pH 3–7; dry-weight pectin; Vauquelin 1790, Braconnot 1825 | "Current Advancements in Pectin", Foods, https://pmc.ncbi.nlm.nih.gov/articles/PMC9455162/ | 2022 | opened (F), first 100,000 characters |
| >55 %; irreversible (high) and reversible (low); starch, agar | Saha and Bhattacharya, https://pmc.ncbi.nlm.nih.gov/articles/PMC3551143/ | 2010 | opened (F) |
| not used since the review (abstract only): commercial high-methoxyl pectin needs ≥60 % sucrose; 38 % methoxyl Nicandra pectin | "Elucidating the sugar-reduced acid gelation mechanism of Nicandra physalodes (Linn.) Gaertn. pectin" (Europe PMC record) | 2026 | abstract |
| not used since the review: no agreed framework for high-methoxyl gels | 10.1016/j.carbpol.2026.125182 | 2026 | abstract |
| not used since the review: calcium and high-methoxyl pectin | 10.1016/j.ijbiomac.2024.132397 | 2024 | abstract |
| low-methoxyl strongest at pH 3.5 | 10.1016/j.foodhyd.2016.12.011 | 2017 | abstract |
| pickled-cabbage pectin, quince jam at 45 °Brix | Cebeci Aydın et al., 10.3390/polym18182200, PMC13611718 | 2026 | opened |
| hawthorn high-methoxyl pectin | "Comparative rheology and antioxidant potential of high-methoxyl sugar acid gels … hawthorn" (record at uvadoc.uva.es/handle/10324/73118) | 2024 | abstract |
| hawthorn cake | 本草綱目, 果之二, 山楂, under 時珍曰, https://zh.wikisource.org/wiki/本草綱目_(維基文庫點校本)/果之二 | Ming | opened |
| Portuguese quince paste, marmalade | S. Schmidt, Manuscript Cookbooks Survey, https://manuscriptcookbookssurvey.org/?p=3210 | 2019 | opened (F) |
| fruits high and low in pectin | Exploratorium, Inquisitive Cooks, https://annex.exploratorium.edu/cooking/icooks/09-22-03.html | – | opened; other extension lists place strawberries lower |
| water activity table | Clemson, K. Baker, https://hgic.clemson.edu/available-moisture-in-foods/ | 2019 | opened |
| Norrish constant | Zuorro, 10.3390/ijms222011044, PMC8540113 | 2021 | opened |
| boiling points of syrup | C. A. Browne, *A Handbook of Sugar Analysis*, p. 651, after Gerlach, https://archive.org/details/handbookofsugara00browrich | 1912 | opened (scanned text) |
| second check of boiling points | J. Ziegler, "Sugar Boiling", copy at catedras.facet.unt.edu.ar | – | opened; tests only |
| jellying point by altitude, cold-plate test | USDA Complete Guide to Home Canning, guide 7, https://nchfp.uga.edu/papers/guide/GUIDE07_HomeCan_rev0715.pdf | rev. 2015 | opened |
| causes of failure; 8 °F; overcooking; two weeks | Oregon State Univ. Extension, https://extension.oregonstate.edu/food/preservation/jams-jellies-problems-solutions and …/remaking-soft-spreads | – | opened (F) |
| gelatin ranges | Derkach et al., 10.3390/polym12123051, PMC7766531, table 2 | 2020 | opened |
| agar 32–43 and 85 °C | FAO, https://www.fao.org/4/y4765e/y4765e06.htm | 2003 | opened (F) |
| bromelain and heat | Jutamongkon and Charoenrein, https://li01.tci-thaijo.org/index.php/anres/article/view/245008 | 2010 | abstract; 51 % at 60 °C after 8 min is second-hand and used only in the tests |
| pineapple and canned fruit | McGill OSS, https://www.mcgill.ca/oss/article/general-science-you-asked/why-cant-i-use-fresh-pineapple-make-jell-o ; Scientific American, https://www.scientificamerican.com/article/bring-science-home-fruit-gelatin/ | – | opened (F) |
| tofu in two steps | "Research Progress on Tofu Coagulants and Their Coagulation Mechanisms", PMC11545762 | 2024 | opened, parts |
| bingfen: seeds and limewater | foodNEXT, https://www.foodnext.net/science/knowledge/paper/5470846985 | 20 Jul 2023 | opened (F); popular article |
| liquid to 55 %, gels from 56 to 65 % sucrose, slower with less (0.2 % pectin, pH 3.1, 20 °C, 56 % followed 8,500 min) | Giacomazza et al., Data in Brief, 10.1016/j.dib.2018.04.064, PMC5998181 | 2018 | opened, whole |
| high-methoxyl gels "thermally irreversible"; carrageenan 35–60 °C; nothing fully copies gelatin | "κ-Carrageenan and Its Synergistic Blends", 10.3390/gels11120976, PMC12732820 | 2025 | opened, parts |
| high-methoxyl "heat reversible", low-methoxyl "reversible to irreversible depending on calcium"; its reference for this (Nasu 2024) is on an artificial protein nanocage | PMC13633557, as above | 2026 | opened, parts |
| low-methoxyl apple pectin gels with p-coumaric acid at pH 3, no sugar, calcium or heat | 10.1016/j.crfs.2026.101443, PMC13217479 | 2026 | opened, main parts |
| starch jelly (pea, mung bean) and cup jelly (carrageenan with konjac, xanthan) | "A review on polysaccharide-based jelly", 10.1016/j.fochx.2024.101562, PMC11231651 | 2024 | opened |
| Mesona gum strengthens starch gels | 10.1016/j.crfs.2022.11.012, PMC9691455 | 2022 | opened, first half |
| 50 % on the square grid | Bollobás and Riordan, https://arxiv.org/abs/math/0410359 | 2006 | abstract |

**From reasoning, said so in the text:** calcium bridges in bingfen (ch3); the four groups of causes (ch6). **Kitchen experience, said so under Figure 9:** what starch, egg and tofu do when heated again. **From reasoning, not marked one by one:** agar, pectin and starch are not proteins, so a protease does not cut them (ch8, ch9); real jam holds slightly less sugar at the same temperature because of glucose and fructose (ch5).
**Left out:** Oakenfull and Scott 1984 on the share of hydrophobic bonding (no abstract could be opened); the Nebraska sentences on pH and setting temperature (they contradict each other); rapid-/slow-set figures of a trade article (reversed against Nebraska); the Cixi "golden cake" story; setting temperatures of pectin.

## Safety
Second paragraph: explains, not a preserving method, says nothing on safety or keeping time, points to tested recipes; repeated in chapters 3 and 11. No recipe, no amounts to follow (the lab pot is "parts"), no processing or storage time.

## Proposed edges
- polymerisation-chain-growth > pectin-gel : related (ch2)
- gel-network-percolation > pectin-gel : explains (ch1, ch2)
- salt-water-activity > sugar-binds-water : related (ch3)
- sugar-binds-water > pectin-gel : explains (ch3)
- freezing-point-depression > sugar-binds-water : related (ch5)
- dissolution-saturation > sugar-binds-water : related (ch3, ch6)
- starch-gelatinisation-crumb-set > gel-network-percolation : related (ch9)
- collagen-gelatin-time > thermoreversible-gel : prerequisite (ch7)
- gel-network-percolation > protease-breaks-gel : explains (ch8)
- protein-set-temperatures > thermoreversible-gel : contrasts (ch9)
- pectin-gel > gel-frontier : leads to (ch10)

viscosity-shear-stress, wanted by the gap brief, is not used: the page says nothing about flow.

## Pages that should link back
why-cooking-times-vary (ch4, ch7), how-cheese-is-made (ch2), why-salt-melts-ice (ch3), why-fermented-tofu-tastes-good (ch4), enzymes (step 2), what-plastic-is (ch1).

## Status 2026-12-25 (writer)
Draft complete in zh and en. Not registered, not read by a second person. Reviewer first: the lab in chapter 5 and the table in chapter 4.

## Status 2026-12-25 (reviewer)
Verdict: READY. Read cold in zh, then en. Main changes, both languages:
- Chapter 10 rebuilt on opened papers only; the four items known from abstracts are gone.
- Chapter 4: every cell now speaks for the sources, none promises a set; the page's own rule is labelled above the table and in the lab.
- Chapter 3: the "at least 60 %" bar (abstract) replaced by an opened 2018 experiment (56 to 65 %); the quince study's own control without added pectin is now mentioned.
- Chapter 7: what the reviews say on reheating (2010 and 2025 no; 2023 yes, repeated in 2026); cup jelly (carrageenan, konjac) set apart from gelatin. Chapter 9: starch liangfen, Mesona jelly and bingfen set apart; acid-set tofu added.
- Hot sugar burns (chapter 5); links to the USDA guide (chapters 3 and 11) and Oregon State Extension (chapter 3).
- Low-methoxyl pectin at pH 2.8 was "not found"; the 2022 review itself gives two ranges, so it is now "sources differ".
- The constant in chapter 5 is stretched to boiling syrup by this page; the text says so. The 0.9 °C gap at 70 % stays in the text.
Recomputed with separate code (Wagner steam equation instead of Antoine): rise 3.18, 4.17, 5.61 °C at 60, 65, 70 %; 66.1 % at +8 °F; model minus Gerlach −0.89 °C at 70 %, all others within 0.51; Lhasa 87.8 and 91.7 °C; the USDA table within 0.36 °C; water activity 0.917 and 0.863.
Not verified: the hawthorn, bromelain and 2017 low-methoxyl studies remain abstract only, and are marked. The altitude table of the USDA guide is an image and was not reread (the nine figures fit the calculation); the Clemson table was read through a fetching tool. The Exploratorium list, the Li Shizhen quotation, the marmalade history and the 2022 review were reopened and agree.
Neighbours read: fermented tofu ch4 (its 0.902 leaves only S. aureus; the page now names it), cooking times ch7 (88 °C in Lhasa, 87.9 here), salt and ice ch3, cheese ch2 (the page had blurred its two routes; corrected), onions ch1 (now linked).

Verified-By: Claude Code (claude-opus-5-6), separate review session; cold read zh and en, sources reopened as listed, models re-derived with a separate script, model, browser and canvas checks
