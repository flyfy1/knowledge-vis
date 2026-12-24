# what-plastic-is · brief

Question: a candle and a plastic bag are both carbon and hydrogen; why does one melt at a touch and the other outlast its owner?
Answer: chain length (strength), strong backbone bonds with few organisms able to cut them (persistence); the triangle number names the plastic only.
Not covered here: why rubber springs back (why-atoms-stick-together ch8), stress and fracture (materials-science), printing (why-3d-prints-fail), a verdict on bans or charges, any recipe for making plastic. Burning is warned against in the hero, ch5 and ch12.

## Chapters
| # | question | carries |
|---|---|---|
| 1 | What is plastic made of? | dg-chain; 93 % polymer, 7 % additives |
| 2 | How do small molecules become a long chain? | lab: 400 chains stopping at random |
| 3 | Why does a longer chain make a stronger plastic? | lab: coil size, tangles, melting point; dg-draw |
| 4 | Why are some plastics hard and others soft? | dg-order; lab: stiffness against temperature |
| 5 | Why can some be melted again and others not? | dg-net; no burning |
| 6 | What do the recycling numbers mean? | dg-codes |
| 7 | Why doesn't plastic decompose; 450 years? | lab: surface wear |
| 8 | Where do microplastics come from? | dg-break |
| 9 | Are microplastics harmful; heating food | dg-card |
| 10 | How many times can plastic be recycled? | dg-flow; lab: loop |
| 11 | Is "biodegradable" plastic really biodegradable? + frontier | dg-test |
| 12 | Paper, glass, cotton; what to do with this package | dg-uses |

## Models, and what is mine
- ch2: geometric distribution; equal stopping chance everywhere is the assumption. Checked by direct summation and link-by-link simulation.
- ch3: Kuhn length 13.7 Å, Kuhn mass 150.4 g/mol, ⟨R²⟩/M 1.25 Å²·mol/g, density 0.785 g/cm³ (PE melt, 413 K). Tangles = M / 1,250 (range 828–2,600). Melting: six measured n-paraffins to C43 (Broadhurst's Table 2), his formula from C44; eleven other points of the table are used as checks.
- ch4 (rebuilt in review): glass 3 GPa for all. While crystals last, log(stiffness) is linear in the crystalline share, fixed by HDPE (1.42 GPa, 75 %) and LDPE (0.26 GPa, 50 %). Place (16.5 °C above the 100 °C table value) and width (5 °C) of the polystyrene drop fitted by eye to one measured DMA curve (5 Hz); the model stays within a factor of three of it from 60 to 180 °C. Other plastics borrow the width. Loose level: PS 1 MPa, PVC 4 MPa (measured 5.6 MPa at 20 °C for soft PVC), PET and PE 1 MPa (mine). Mine: where flow starts (PS 200, PVC 170, others 8 °C above melting), width of melting (3 °C), melt value 1 kPa. Softener set by one point (50 parts DOP, −10 °C by DMA); check not used in setting: 40 parts gives −0.1 °C, measured 1 °C. Known misfits, stated on the page: soft PVC too stiff and too steep below 0 °C, PE flat between room temperature and melting. PP left out.
- ch7: thickness ÷ yearly wear; reproduces the half-lives printed in Chamas Table 1 and their worked film (1.8 y) and bead (2,000 y).
- ch10: geometric series; the limit on rounds (7) is mine. World 2019 shares: 15 % collected, 40 % of that lost.
- Computed in the text: 300 nm = 399 kJ/mol; 583 ng/day × 7 = 4.1 µg/week; cube cutting.

## Sources
"opened" = the page or paper itself was read in the parts used; "abstract" = abstract only; "secondary" = encyclopedia or data table.

| used for | place, year | source | read |
|---|---|---|---|
| production, cumulative fate, 93/7 %, additive types | world, to 2015 | Geyer, Jambeck, Law 2017, Sci Adv, https://pmc.ncbi.nlm.nih.gov/articles/PMC5517107/ | opened |
| 353 Mt waste, 15 % collected, 9/19/50/22 %, 22 Mt leaked, 88/12 %, 1.7 Mt to sea | world, 2019 | OECD Global Plastics Outlook 2022, https://web.archive.org/web/2024id_/https://www.oecd.org/en/publications/global-plastics-outlook_de747aef-en/full-report/component-5.html ; press release https://web.archive.org/web/2022id_/https://www.oecd.org/environment/plastic-pollution-is-growing-relentlessly-as-waste-management-and-recycling-fall-short.htm | opened (archived copies) |
| 8.7 %, 29.1 %, 29.3 % | US municipal waste, 2018 | EPA, https://www.epa.gov/facts-and-figures-about-materials-waste-and-recycling/plastics-material-specific-data | opened |
| 42.4 %, 35.9 and 15.3 kg, Latvia 71.0 % | EU packaging, 2024 | Eurostat, 22 Oct 2026, https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20261022-1 | opened |
| Denmark 22.5 %, counts only plastic back into plastic | EU packaging, 2024 | Eurostat, https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Packaging_waste_statistics | opened |
| 52.1 Mt, 57 % open burning | world, 2024 paper | Cottom et al., Nature, https://pubmed.ncbi.nlm.nih.gov/39232151/ | abstract |
| ethylene to polyethylene, petrochemical origin | textbook | OpenStax Chemistry 2e 20.1, https://openstax.org/books/chemistry-2e/pages/20-1-hydrocarbons | opened |
| chain growth; links per chain; step growth of PET, nylon; crystallites, plasticisers, Bakelite 1907, drawing | textbook | OpenStax Organic Chemistry 31.1, 31.2, 31.4, 31.7, https://openstax.org/books/organic-chemistry/pages/31-1-chain-growth-polymers (…/31-2-stereochemistry-of-polymerization-ziegler-natta-catalysts, …/31-4-step-growth-polymers, …/31-7-polymer-structure-and-physical-properties) | opened |
| random walk, glass transition, cold drawing at 10 and 20 mm/min, PE Tg 148 K | UK, Cambridge | DoITPoMS, https://www.doitpoms.ac.uk/tlplib/polymerbasics/printall.php , …/glass-transition/printall.php , …/polymers/printall.php | opened |
| plasticiser loss, new-car smell | US | PSLC, https://pslc.ws/macrog/tg.htm | opened |
| Staudinger | | https://www.nobelprize.org/prizes/chemistry/1953/staudinger/facts/ ; https://www.sciencehistory.org/education/scientific-biographies/hermann-staudinger/ | opened |
| paraffin 20–40 carbons | | https://en.wikipedia.org/wiki/Paraffin_wax | secondary |
| melting of C25–C43 | US, 1962 | Broadhurst, Table 2 (same paper as the formula) | opened |
| melting formula | US, 1962 | Broadhurst, J. Res. NBS 66A:241, https://nvlpubs.nist.gov/nistpubs/jres/66A/jresv66An3p241_A1b.pdf | opened |
| chain sizes | 2020 | Everaers et al., Table 1, https://arxiv.org/abs/1808.03509 | opened (table) |
| entanglement mass 1,250 (828–2,600) | UK, 2020 | https://eprints.whiterose.ac.uk/164766/3/Entangl%20HDPE%202020-05-xx.pdf | opened (that passage) |
| 98 % → 50, 99 % → 100 | | https://en.wikipedia.org/wiki/Carothers_equation (also computed) | secondary |
| Tg of PS, PET; melting of HDPE, PET | | AZoM/Dotmar table, https://www.azom.com/article.aspx?ArticleID=83 | opened (trade data table; it gives PVC 65 °C) |
| Tg of PVC, about 80 °C; part-crystal and ordinary PS at 140 °C | UK | Open University, Introduction to Polymers 2.5 and 5.3.2, https://www.open.edu/openlearn/science-maths-technology/chemistry/introduction-polymers/content-section-5.3.2 | opened (5.3.2); search excerpt (PVC) |
| polystyrene stiffness curve | France, 1993 | Agbossou et al., redrawn in Fig. 5a of https://arxiv.org/abs/2012.02455 | opened (figure read by eye) |
| crystalline shares and branching of PE | | Practical Guide to Polyethylene 3.3, https://www.globalspec.com/reference/50605/203279/3-3-crystallinity (LDPE about 50 %, range 35–75; HDPE 60–90) | search excerpt |
| crystalline share of bottle PET, 23–29.5 % | 2026 | Straková et al., PMC12899093 | opened |
| stiffness: HDPE 1,420 MPa; LDPE 260 MPa and melting 111 °C; PS 3,200 MPa; PVC-U 3,000 MPa | producers | LyondellBasell Hostalen ACP 6031D and Lupolen 2426H; INEOS Styrolution PS 124N/L; Röchling Trovidur EC-N | sheets opened; PVC-U and the 111 °C search excerpt |
| paraffin and PP background | | https://en.wikipedia.org/wiki/Polyethylene , /Polypropylene | secondary |
| softened PVC −10 °C (DMA), 40 °C apart from DSC; stiffness curve | Brazil | Revista Matéria, https://scielo.br/j/rmat/a/hzdx69yMLKxCLx7xQy6gjgp | opened |
| softened PVC, 40 parts, 1 °C | China, 2020 | ACS Omega, https://pmc.ncbi.nlm.nih.gov/articles/PMC7376685/ (Table 2) | opened |
| Fox mixing rule | | https://en.wikipedia.org/wiki/Flory%E2%80%93Fox_equation | secondary |
| melamine ware | Germany, 16 May 2011 | BfR, https://www.bfr.bund.de/en/press-release/cooking-spoons-and-crockery-made-of-melamine-resin-are-not-suited-for-microwaves-and-cooking/ | opened |
| open burning | review, 2021 | Velis and Cook, https://eprints.whiterose.ac.uk/192228/3/Velis_Cook_OpenBurningPlastics_10.1021acs.est.0c08536_Acc.pdf | opened |
| dioxins, 850 °C | WHO | https://www.who.int/news-room/fact-sheets/detail/dioxins-and-their-effects-on-human-health | opened |
| resin code 1988, solid triangle, "not recyclability" | US, 2013 | ASTM, https://web.archive.org/web/2024id_/https://newsroom.astm.org/astm-plastics-committee-releases-major-revisions-resin-identification-code-ric-standard | opened (archived) |
| no federal rule | US | https://en.wikipedia.org/wiki/Resin_identification_code | secondary |
| 29 states call for arrows | US, 2026 | Squire Patton Boggs, https://www.squirepattonboggs.com/insights/publications/are-your-products-ready-california-s-truth-in-recycling-labeling-sb-343-restrictions-become-effective-in-less-than-five-months-october-4-2026/ | opened |
| California SB 343, 4 Oct 2026; injunction 14 July 2026 | US | https://calrecycle.ca.gov/wcs/recyclinglabels | opened; nothing found after August 2026 |
| codes 1–140, recyclable defined apart | China, 2008 | GB/T 16288-2008, English, https://www.chinesestandard.net/PDF-EN/GBT16288-2008EN-P13P-H10896H-388917.pdf | opened (excerpt with the full table) |
| 2024 edition, in force 1 April 2025 | China | GB/T 16288-2024, https://www.chinesestandard.net/PDF-EN/GBT16288-2024EN-P06P-H4752H-571740.pdf | opened (first pages only) |
| 1 to 6, voluntary | EU, 1997 | Decision 97/129/EC, https://www.ekokom.cz/uploads/attachments/English/97-129_eng.pdf | opened |
| common material label from 12 Aug 2028 | EU | Regulation (EU) 2025/40 | search excerpts of official summaries |
| C–C bond 345 kJ/mol | textbook | OpenStax Chemistry 2e 7.5, https://openstax.org/books/chemistry-2e/pages/7-5-strengths-of-ionic-and-covalent-bonds | opened |
| 40 of 54 say 450; 37 say 600; bag 1 to 500 years | 2020 | Ward and Reddy, PNAS, https://pmc.ncbi.nlm.nih.gov/articles/PMC7334500/ | opened |
| the 450-year table and its credits | US, 2003 | Ocean Conservancy pocket guide, https://web.archive.org/web/2018id_/https://www.mass.gov/files/documents/2016/08/pq/pocket-guide-2003.pdf | opened (archived) |
| wear rates and half-lives | 2020 | Chamas et al., ACS Sustain. Chem. Eng. 8:3494, https://web.archive.org/web/2022id_/https://pubs.acs.org/doi/full/10.1021/acssuschemeng.9b06635 | opened (archived) |
| PET-eating bacterium; low crystallinity | Japan, 2016 | https://pubmed.ncbi.nlm.nih.gov/26965627/ ; comment https://pubmed.ncbi.nlm.nih.gov/27540159/ | abstracts |
| light and oxygen start the breakdown | 2015 | Gewert et al., https://pubmed.ncbi.nlm.nih.gov/26216708/ | abstract |
| fragments per pellet | South Korea, 2017 | Song et al., https://pubmed.ncbi.nlm.nih.gov/28249388/ | abstract |
| "credit card", June 2019 | Australia | https://www.newcastle.edu.au/newsroom/featured/plastic-ingestion-by-people-could-be-equating-to-a-credit-card-a-week | search excerpt |
| 0.1–5 g a week | 2021 | Senathirajah et al., https://pubmed.ncbi.nlm.nih.gov/33130380/ | abstract |
| severe errors, orders of magnitude | Austria, 2022 | Pletz, https://doaj.org/article/c0413ccf4d294cd4942c3d710f5d938a | abstract |
| 583 ng a day | 2021 | Mohamed Nor et al., https://pubmed.ncbi.nlm.nih.gov/33724830/ | abstract |
| 4 of 50 water studies | 2019 | Koelmans et al., https://pubmed.ncbi.nlm.nih.gov/30861380/ | abstract |
| 240,000 particles a litre | US, 2024 | Qian et al., https://pubmed.ncbi.nlm.nih.gov/38190543/ | abstract |
| blood, 22 volunteers | Netherlands, 2022 | Leslie et al., https://pubmed.ncbi.nlm.nih.gov/35367073/ | abstract |
| the method unsuited to PE and PVC; 8 people | Australia, Jan 2025 | Rauert et al., https://pmc.ncbi.nlm.nih.gov/articles/PMC11800385/ | opened |
| brain; challenge; reply; BfR 3 Dec 2025 | 2025 | https://pubmed.ncbi.nlm.nih.gov/39901044/ ; https://www.nature.com/articles/s41591-025-04045-3 ; https://www.nature.com/articles/s41591-025-04046-2 ; https://www.bfr.bund.de/en/notification/microplastics-in-the-brain/ | abstract; previews; opened |
| neck arteries, hazard ratio 4.53 (2.00–10.27) | Italy, 2024 | Marfella et al., https://pubmed.ncbi.nlm.nih.gov/38446676/ | abstract |
| 3 human and 28 animal studies | 2024 | Chartres et al., https://pubmed.ncbi.nlm.nih.gov/39692326/ | abstract |
| WHO on drinking water | 2019 | https://www.who.int/news/item/22-08-2019-who-calls-for-more-research-into-microplastics-and-a-crackdown-on-plastic-pollution | opened |
| FDA on microplastics in food | US | https://web.archive.org/web/2026id_/https://www.fda.gov/food/environmental-contaminants-food/microplastics-and-nanoplastics-foods | opened (archived) |
| EFSA review, opinion due end of 2027; hot-contact look-alikes 15 million → 2,800 | EU, 2025 | https://efsa.europa.eu/en/topics/microplastics-and-nanoplastics-food ; https://www.efsa.europa.eu/sites/default/files/2025-12/28_EFSA_MNP%20release%20from%20FCM%20during%20their%20use_12th%20FCM%20Network_T%20Hemy%20Dumas.pdf | opened |
| microwave particle counts | 2023 | Hussain, https://pubmed.ncbi.nlm.nih.gov/37343248/ | abstract |
| oil against water, 125 times; oil 128 °C, water 96 °C | China, 2026 | Xie, Adv Sci, https://pmc.ncbi.nlm.nih.gov/articles/PMC13587963/ | opened (results) |
| heating food, US | 2023 copy | USDA FSIS, https://web.archive.org/web/2023id_/https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/cooking-microwave-ovens | opened (archived) |
| heating food, Singapore | updated 19 Oct 2026 | SFA, https://www.sfa.gov.sg/food-safety-tips/food-risk-concerns/risk-at-a-glance/safe-use-of-plastic-food-packaging | opened |
| heating food, Canada | 1 Oct 2018 | https://www.canada.ca/en/health-canada/services/general-food-safety-tips/microwaves.html | opened |
| heating food, Hong Kong | June 2005 | https://www.cfs.gov.hk/english/programme/programme_rafs/programme_rafs_ft_02_01.html | opened |
| heating food, Taiwan | 2011 | https://mohw.gov.tw/cp-16-24835-1.html | opened |
| heating food, mainland China | 12 Feb 2026 | State Administration for Market Regulation notice, reprinted by The Beijing News, https://www.bjnews.com.cn/detail/1770875636129408.html | opened (reprint; the original page was not found) |
| GB 4806.7-2023 in force 6 Sept 2024, maximum temperature marked; what "microwave-safe" covers | 3 July 2025 | Xinhua, https://www.news.cn/fortune/20250703/98143ef9a1724232a6ebbb3ca97f1d3f/c.html | opened (press; the standard itself not read) |
| PET extruded four times | 2026 | https://pubmed.ncbi.nlm.nih.gov/41682123/ | abstract |
| LDPE extruded 100 times | 2012 | Jin et al., https://agris.fao.org/search/en/records/65df94930f3e94b9e5da0b36 | abstract |
| routes compared; pyrolysis output | US, 2023 | Uekert et al., https://web.archive.org/web/2023id_/https://pubs.acs.org/doi/10.1021/acssuschemeng.2c05497 | abstract, discussion, conclusions |
| blends do not mix | 2017 | Ragaert et al., https://pubmed.ncbi.nlm.nih.gov/28823699/ | abstract |
| enzyme on PET, 10 h, 90 % | France, 2020 | Tournier et al., https://pubmed.ncbi.nlm.nih.gov/32269349/ | abstract |
| EN 13432 tests; bio-based PE does not degrade; oil-based compostable | EU, 2015 | European Bioplastics (an industry body), https://docs.european-bioplastics.org/publications/bp/EUBP_BP_En_13432.pdf | opened |
| bags for three years | UK, 2019 | Napper and Thompson, https://pubmed.ncbi.nlm.nih.gov/31030509/ | abstract |
| six polymers, one year in water | 2017 | Bagheri et al., https://pubmed.ncbi.nlm.nih.gov/31565274/ | abstract |
| home compost, 60 % | UK, 2022 | Purkiss et al., https://doaj.org/article/36be65220efa4358997d043a4e1f7ff1 | abstract |
| 16,325 chemicals | 2025 | Monclús et al., https://pubmed.ncbi.nlm.nih.gov/40634741/ | abstract |
| bags: 3, 4, 11, 131; 173; 327 | UK 2006 bags, 2011 report | Environment Agency, https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/291023/scho0711buan-e-e.pdf | opened |
| cotton 52 / 7,100; organic 20,000 / 10,000 | Denmark, 2018 | https://web.archive.org/web/2024id_/https://www2.mst.dk/Udgiv/publications/2018/02/978-87-93614-73-4.pdf | opened (archived) |
| paper and litter; bottles, glass used three times | 2020 | Life Cycle Initiative (UNEP), https://www.lifecycleinitiative.org/wp-content/uploads/2020/04/Single-use-plastic-bags-and-alternatives-Recommendations-from-LCA-final.pdf ; https://www.lifecycleinitiative.org/wp-content/uploads/2020/07/UNEP_PLASTIC-BOTTLES-REPORT_29-JUNE-2020_final-low-res.pdf | opened |
| 15 of 16 uses | 2024 | Meng et al., https://pubmed.ncbi.nlm.nih.gov/38291786/ | abstract |

Left out for lack of support: heating advice from the UK and Australia (no official page found); the plastics treaty (not researched); the text of GB 4806.1 and GB 4806.7 and the table in GB/T 16288-2024.
Background knowledge, stated without figures: a cabbage leaf rots in weeks, tyre dust and clothing fibres are small from the start (OECD names tyres), uses listed for codes 3 to 6, some polyethylene pipe is cross-linked.

## Concepts
polymerisation-chain-growth #ch2 (carries molar-mass distribution) · glass-transition-crystallinity #ch4 · resin-identification-code #ch6 · plastic-persistence #ch7 · microplastics-measurement-health #ch9 · recycling-yield-downcycling #ch10 · plastics-frontier #ch11
Checked against the registries of this clone and of reg-repo. Taken names avoided: polymer-entropic-spring keeps 高分子是什么 / "what is a polymer"; structure-determines-properties keeps 塑料为什么不降解 / "why doesn't plastic decompose".

## Proposed edges (from > to : type, chapter)
- molecules-atoms > polymerisation-chain-growth : prerequisite, ch1
- polymerisation-chain-growth > polymer-entropic-spring : related, ch3
- intermolecular-forces > glass-transition-crystallinity : prerequisite, ch3 and ch4
- glass-transition-crystallinity > layer-weld-interdiffusion : prerequisite, ch4
- glass-transition-crystallinity > stress-strain : related, ch3
- enzymes > plastic-persistence : prerequisite, ch7
- activation-energy > plastic-persistence : prerequisite, ch7
- em-spectrum-photon-energy > plastic-persistence : prerequisite, ch7
- structure-determines-properties > plastic-persistence : prerequisite, ch7
- resin-identification-code > recycling-yield-downcycling : related, ch10
- externalities > recycling-yield-downcycling : related, ch12
- plastic-persistence > microplastics-measurement-health : prerequisite, ch8
- plastic-persistence > plastics-frontier : prerequisite, ch11
- microplastics-measurement-health > plastics-frontier : prerequisite, ch11

## Pages that should link back
why-atoms-stick-together (ch8 to ch3 and ch7) · why-3d-prints-fail (ch2 to ch4) · materials-science (step1 to ch3) · enzymes (to ch7) · externalities (to ch12) · how-to-read-a-medical-study (ch1 to ch9)
Correction for why-atoms-stick-together, opening paragraph (not edited here): zh 塑料几百年不烂 → 塑料扔了很久也不烂; en "plastic lasts for centuries" → "discarded plastic stays around for a very long time". The mechanism there agrees with this page; no year count has been reliably measured (ch7).

## Note for the registrar
In review, microplastics became its own concept at #ch9 (the registry has one anchor per concept). To stay within six plus the frontier, thermoplastic-thermoset was taken out of REGISTRY.json. If eight are allowed, add it back:
`{"id": "thermoplastic-thermoset", "anchor": "#ch5", "title": {"zh": "热塑性与热固性", "en": "Thermoplastics and thermosets"}, "desc": {"zh": "链与链只是缠着的能反复熔化；链与链之间打了化学键的是一张网，加热不会流。", "en": "Tangled chains can be melted again and again; chains bonded to one another form a net that never flows."}, "aliases": {"zh": ["热塑性塑料和热固性塑料", "热固性塑料是什么", "交联"], "en": ["thermoplastic vs thermoset", "cross-linking"]}, "relatedPages": ["why-3d-prints-fail", "why-atoms-stick-together"]}`
with the edge polymerisation-chain-growth > thermoplastic-thermoset : prerequisite, ch5. The test allows seven, so its limit has to be raised with it.
Also in review: the aliases 塑料是什么做的 / "what is plastic made of" were removed (the answer is in ch1, the concept is anchored at ch2; the page title carries the phrase), and 化学回收 / "chemical recycling" moved from the frontier to recycling-yield-downcycling, because ch10 covers it.
The page links to why-3d-prints-fail and what-travels-through-empty-space. The former is live but missing from this clone's registry, so building inside `repo` stops with "unknown page"; it was built and tested in a scratch clone of reg-repo.

## Titles
zh 塑料是什么做的，瓶底的数字是什么意思 · en "What Is Plastic Made Of, and What Do the Recycling Numbers Mean?" (keyword research)

## Status 2026-12-24 (writer)
Final run, after the last edit to the page, in a scratch clone of reg-repo (since deleted), served on port 19026:
- `OK chemistry/matter/what-plastic-is: outputs match the sources`
- `1559/1559 model checks passed` (also from this clone with REG= the registry in reg-repo)
- `346/346 browser checks passed` (zh and en at 1280, 390 and 320 px; 390 px with reduced motion in both, en at 390 only with it)
- `PASS: 754 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Inside this clone the build check stops with `unknown page "why-3d-prints-fail"`, because its registry is older.
Not registered. Not independently reviewed.

## Status 2026-12-24 (reviewer)
READY. Text, models, tests and REGISTRY.json corrected in both languages. Final run in a scratch clone of reg-repo, port 19026:
- `OK chemistry/matter/what-plastic-is: outputs match the sources`
- `1605/1605 model checks passed`
- `346/346 browser checks passed`
- `PASS: 754 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Not verified: the text of GB 4806.7-2023 and GB 4806.1; the number table of GB/T 16288-2024; any California ruling after August 2026; full texts of the studies marked abstract or preview in the page.
Verified-By: Claude Opus 5.6 (independent review agent; sources named above as opened, models, tests, both languages, labs at 320 px)
