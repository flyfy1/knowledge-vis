# why-salt-melts-ice: brief and source record

**Question.** Salt melts ice, and salt makes ice colder. How can both be true?
**Path.** chemistry/solutions/why-salt-melts-ice/ · long essay · zh and en · 11 chapters, 5 labs, 10 diagrams. No new subtopic (`solutions` exists).
**Titles.** Heading: 盐为什么能融化冰，又为什么能做冰淇淋 / Why Does Salt Melt Ice, and How Does It Make Ice Cream? Search title: 盐为什么能融化冰？撒盐融雪原理，和冰淇淋桶为什么更冷 / Why Does Salt Melt Ice and Make It Colder? Road Salt and Ice Cream.

| Chapter | Lab / diagram | Limit stated |
|---|---|---|
| 1 Melting or freezing at 0 °C? | dg-rates | supercooled water is another page |
| 2 Which side slows down? | dg-brine | a picture, not a formula |
| 3 Why colder brine (and sea ice) | lab: gram for gram; dg-count, dg-sea | table second-hand; lines between points are the page's |
| 4 How cold is too cold | lab: ice, brine or both; dg-limits (to scale) | no time in the model; stops at 23 % |
| 5 Why it gets colder | lab: heat account; dg-fall | perfect mixing; one round heat capacity |
| 6 The bucket | dg-bucket | history from one popular article |
| 7 Not a block of ice | lab: frozen share; dg-squeeze | fixed recipe; table ends near −15 °C |
| 8 Why icy | dg-crystal (to scale) | readings scatter; household reasons are inference |
| 9 The cost of salt; sand, beet | dg-road | mostly northern US figures |
| 10 Frontier, December 2026 | none | only what was opened |
| 11 Weather and salt | lab: most ice per kg | amount of ice, not road safety |

## Departures from the gap brief
- The simple law's error changes sign: too cold for weak NaCl brine, not cold enough above about 18 % by weight. No sentence says that it errs one way.
- Lab 4 uses Goff's published method and sugar table, not the simple law (68 % at −5 °C for 18 % sugar becomes 21 % for his recipe with 18 % sugar). It stops at −15 °C, where the table ends. The brief's −18 °C figure is not used.
- Lab 1 covers the ice side only (0 to 30 g per 100 g). No opened source gave the salt-saturation side.
- Added lab 5 (chapter 11): ceiling (100 − w)/w from the freezing curve against the Minnesota table, which was not used to build it.
- Calcium chloride does give off real heat (about 2.2 kg of ice per kg, water-free). The text says so instead of denying it.

## Models, and what is the page's own choice
- Curves: points in `models.js`, joined by a monotone cubic that starts with the slope of the counting rule (mine). CaCl2 between 22 and 30 % rests on no measured point: it is interpolation. NaCl floor −21.1 °C at 23.3 %; CaCl2 −51 °C at 30 %.
- Heat account: 334 kJ/kg, ice 2.09, water 4.186, NaCl heat of solution +3.9 kJ/mol (25 °C). **Mine:** 0.86 for salt, additive heat capacities, everything starting at 0 °C.
- Ice cream: 10 % milk solids, 2 % whey solids, 4 % corn syrup solids (42 DE) from Goff's example. **Mine:** 12 % fat, so that 12 % sugar leaves his 60 % water.
- Independent checks in tests/models.cjs: Clear Roads reagent NaCl within 0.8 °C; Goff's eight published points within 0.03 °C; Minnesota's eight figures 2 to 14 % under the ceiling (consistency, not proof: how the handbook got its figures was not found); the heat account repeated by stepping.

## Sources
"Opened" = the page or paper itself was read (at least the part used), some of them through a fetching tool that returns extracts. "Abstract" = abstract only. "Second-hand" = another source's report.

| Used for | Source | Year | Read |
|---|---|---|---|
| tie of melting and freezing | OpenStax Chemistry 2e §10.3, https://openstax.org/books/chemistry-2e/pages/10-3-phase-transitions | – | opened |
| 1.86, particle counting, limits of the rule | OpenStax Chemistry 2e §11.4, https://openstax.org/books/chemistry-2e/pages/11-4-colligative-properties | – | opened |
| 334 kJ/kg; 2090 and 4186 J/(kg·K) | OpenStax College Physics 2e §14.3 and §14.2, https://openstax.org/books/college-physics-2e/pages/14-3-phase-change-and-latent-heat | – | opened |
| heats of solution, +3.9 and −81.3 kJ/mol | LibreTexts, "Enthalpies of Solution", https://chem.libretexts.org/Courses/Howard_University/General_Chemistry%3A_An_Atoms_First_Approach/Unit_4%3A__Thermochemistry/09%3A_Thermochemistry/Chapter_9.05%3A_Enthalpies_of_Solution | – | opened |
| salt slows attachment; the wrong "heat of hydration" answer and its correction | Scientific American, https://www.scientificamerican.com/article/why-do-we-put-salt-on-icy/ | – | opened |
| brine film simulations | Baran and MacDowell, J Colloid Interface Sci 721:140764, 10.1016/j.jcis.2026.140764 (preprint arXiv 2512.21929) | 2026 | abstract (PubMed); introduction of the preprint |
| NaCl, CaCl2 freezing points 5–22 % | ASHRAE Handbook Fundamentals 2025 ch. 31 through https://www.firgelliauto.com/blogs/engineering-calculators/chloride-brine-freezing-point-calculator | 2025 | second-hand |
| CaCl2, maker's table (1 to 3 °C lower than the page; ToolBox's figures are the same series, so not a second check) | OxyChem Calcium Chloride Handbook, table 3a, https://oxycalciumchloride.com/siteassets/documents/guides/calcium-chloride-handbook.pdf | Sept 2026 | opened by the reviewer |
| NaCl points | CRC Handbook, 86th ed., through https://en.wikipedia.org/wiki/Sodium_chloride_(data_page) | 2005 | second-hand; matches every point it lists |
| NaCl·2H2O, eutectic about −21.1 °C at 5.1 to 5.2 mol/kg; anhydrous salt turns to dihydrate below about 0.1 °C | Archer, J Phys Chem Ref Data 21:793, table 5, https://srd.nist.gov/jpcrdreprint/1.555915.pdf | 1992 | opened by the reviewer |
| small crystals melt, water joins large ones | Discover, "The Physics of... Ice Cream", https://www.discovermagazine.com/the-physics-ofice-cream-15378 | June 2004 | opened by the reviewer |
| northern US streams | Corsi et al., Sci Total Environ 508:488, 10.1016/j.scitotenv.2014.12.012 | 2015 | abstract (PubMed) |
| eutectics, eight products, beet juice, friction, melting test | Clear Roads CR 22-03, Fay et al., https://rosap.ntl.bts.gov/view/dot/81863/dot_81863_DS1.pdf | 2025 | opened, tests and conclusions |
| ice per pound, practical limits, sand, organics | Minnesota Snow and Ice Control Handbook 2022RIC01, https://rosap.ntl.bts.gov/view/dot/61587/dot_61587_DS1.pdf | 2022 | opened |
| tons of salt, 78 %, 54 waters, wells (Twin Cities metro area), teaspoon; bag shows the eutectic; no standard for "practical"; urea; wet salt; algal blooms | MPCA Smart Salting, https://www.pca.state.mn.us/sites/default/files/p-tr1-10.pdf | 2022 | opened; 78 % second-hand (Stefan 2008) |
| BEET HEET contents, field trial, softening | Druschel, MnDOT 2026-09, https://www.lrl.mn.gov/docs/2026/other/260814.pdf | 2026 | opened |
| sugar table, frozen share | Goff, https://www.uoguelph.ca/foodscience/sites/default/files/FreezingCurveCalculation.pdf | 2016 | opened |
| crystal sizes, 50 µm | Sinclair et al., https://www.explorationpub.com/Journals/eff/Article/1010104 | 2025 | opened |
| 25 to 50 µm | mango sorbet study, Gels, 10.3390/gels11070531 (PMC12295334) | 2025 | opened |
| sea ice | NSIDC, https://nsidc.org/learn/parts-cryosphere/sea-ice/science-sea-ice | – | opened |
| north-eastern streams | Kaushal et al., PNAS 102:13517, 10.1073/pnas.0506414102; copy read: https://www.loe.org/images/content/090220/Increased%20salinization%20of%20fresh%20water%20in%20the%20northeastern%20United%20States.pdf | 2005 | opened |
| New York highways | USGS SIR 2025-5062, https://pubs.usgs.gov/sir/2025/5062/sir20255062.pdf | 2025 | opened, abstract and main sections |
| erythritol and xylitol | ASCE article, 15 September 2026, https://www.asce.org/publications-and-news/civil-engineering-source/article/2026/09/15/new-formulas-for-sustainable-deicing-found-to-improve-winter-road-safety , on Mahdi et al., 10.1061/JCRGEI.CRENG-1139 | 2026 | article opened, paper not |
| history | National Geographic History, "How long everyone screamed for ice cream", https://www.nationalgeographic.com/history/history-magazine/article/how-long-everyone-screamed-for-ice-cream | – | opened; second-hand for 1550, 1558, 1843 |
| skin injuries | 10.1515/ijamh-2015-0007; 10.1097/pec.0000000000001722; 10.1111/pde.12287 | 2014–2021 | abstract |

**From reasoning, said so in the text:** why a salted road does not keep cooling (ch5); why homemade ice cream is icy (ch8, last paragraph). **From general knowledge, no source opened:** none left (alcohol cut; urea is in OpenStax 11.4 and the MPCA manual).

**Refused or not used:** Dugan 2017, the Chicago chloride study, the University of Minnesota potassium acetate item, FHWA-RD-95-202, the Guelph e-book. None is cited on the page.

## Safety
Salt with ice injures skin: one plain warning at the start of chapter 5, where the mixture first appears, with no time, amount or method. The ice cream machine is described, not given as steps. No amounts to spread on roads or paths. No emergency number on the page, so `urgent` is not set.

## Proposed edges
- dissolution-saturation > freezing-point-depression : prerequisite (ch1, ch3)
- chemical-potential > freezing-point-depression : explains (ch3)
- freezing-point-depression > eutectic-brine : leads to (ch4)
- latent-heat-refrigerant > salt-ice-freezing-mixture : related (ch5)
- particles-states > salt-ice-freezing-mixture : prerequisite (ch5)
- freezing-point-depression > ice-cream-frozen-fraction : applies to (ch7)
- cooling-rate-crystal-size > ice-cream-frozen-fraction : related (ch8)
- salt-water-activity > ice-cream-frozen-fraction : related (ch7)
- eutectic-brine > deicing-salt-limits : applies to (ch4, ch11)
- deicing-salt-limits > deicing-frontier : leads to (ch10)

## Pages that should link back
dissolution-saturation (step 2), which-way-reactions-go (ch5), particles-states (step 2), how-ocean-currents-work (ch4), why-oil-and-water-dont-mix (ch8), why-concrete-hardens (ch8).

## Status 2026-12-24 (writer)
Draft complete in zh and en. Not registered, not reviewed by a second reader. Reviewer first: lab in chapter 4 (map) and lab in chapter 5 (heat account).

## Status 2026-12-24 (reviewer)
Verdict: READY. Independent review (cold read, sources, own calculations, both languages, 1280/390/320 px).
Corrected: the simulation is a published 2026 paper, not an unreviewed preprint; "a very long time" and "no standard way" belong to the MPCA manual, not the handbook; the 16 % of wells is the Twin Cities area, not the state; −13 °C is air temperature; ice softening was seen in the laboratory with beet-product mixtures; Nancy Johnson's city cut; alcohol cut; hydrohalite named, and its absence from the heat model stated; the CaCl2 curve above 22 % and its 1 to 3 °C gap from the maker's table stated beside the labs; Corsi 2015 added.
Not verified by the reviewer: USGS SIR 2025-5062 (ch9, the New York highways item; pubs.usgs.gov refused the fetching tool) and MgCl2's eutectic beyond the MPCA manual.
Verified-By: Claude Code (claude-opus-5-6, thinking unavailable); independent review of facts, models, both editions and layout
