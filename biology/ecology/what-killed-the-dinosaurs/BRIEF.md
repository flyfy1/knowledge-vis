# BRIEF · biology/ecology/what-killed-the-dinosaurs

恐龙是怎么灭绝的：小行星、火山和五次大灭绝 / What Killed the Dinosaurs? Asteroid, Volcanoes and Mass Extinctions.
Search phrases from keywords-261223/REPORT.md; form of the brief from gap-directions-261223.md; rules in kg-1222/WRITER.md.
Written by Claude Code (claude-opus-5-6), 2026-12-24.

**Q.** 一次撞击，怎么会让三分之二以上的物种消失？ How could one impact make most species disappear everywhere? The page words it as "about two thirds
to three quarters of species", because the two estimates that were read in full are 66–68% (Stanley 2016) and 76% (Barnosky 2011), both for sea animals.

**Differs.** how-rocks-form owns dating (its ch9 has the 66-million-year date); how-evolution-works owns descent; food-web and energy-pyramid own the
rules of feeding; why-the-planet-warms owns climate sensitivity. This page owns the extinction, how it was worked out, and how extinctions are compared.

**Ch.** 1 who died, who lived · 2 sudden or gradual (Signor–Lipps) · 3 the iridium layer · 4 the crater, size, energy · 5 first hours and days ·
6 dark and cold · 7 the food web and the survivors · 8 volcanoes, and were dinosaurs in decline · 9 the five extinctions, genera to species ·
10 is a sixth under way · 11 asteroids today, how to use this, open questions.

**Link.** poisson-process, how-rocks-form (ch7, ch9), how-evolution-works ch6, how-the-solar-system-formed ch9, mechanical-energy, momentum-collision, why-the-planet-warms ch5,
food-web, energy-pyramid.

**New.** The sampling model of the last fossil; why iridium and crater seem to ask for different sizes; three veils side by side; how a species percentage is made from genera;
rate against total for today; what DART's nudge amounts to.

**Search.** 恐龙是怎么灭绝的 · 五次生物大灭绝 · what killed the dinosaurs · mass extinctions.

## Labs

| Lab | Model | Checked against | Own settings, limits |
|---|---|---|---|
| ch2 cliff | Poisson finds for 20 kinds, sudden or gradual end | closed form for the mean gap and for "never found"; 1 cm slices | rates spread 9-fold, ends of the gradual case; even layers |
| ch4 crater | Collins 2005 eq. 21 and 27, kinetic energy; iridium as Alvarez 1980 | Collins's examples (18 km: 1.65e24 J, 186 km; 1.75 km: 23.7 km); Alvarez's 7.4e16 g, 3.4e17 g, 6.6 km | density 2,700; the constant is uncertain ×0.8–1.5; no sea or limestone; asks for a larger rock than the simulations do |
| ch6 veil | land and sea heat boxes, light = exp(−τ) | not tuned: Chiarenza 2020 table 2, 5% and 10% dimming, −7.5 and −18.8 °C (model −10.3, −20.5); separate Euler run; heat ledger | the three veils are tuned to Bardeen, Brugger, Senel; land too cold for sulphur; no seasons |
| ch7 two chains | five pools and a store, in units of normal plant growth | rest state, carbon ledger, plants alone in the dark (closed form), half step | every rate is own; varied ±30% in 1,000 runs (order always holds, brown chain survives in about two thirds); only the direction is compared with Sheehan & Fastovsky |
| ch9 genera to species | log-series genera, independent deaths | dice; Stanley fig. 5 (6 points within 1.6); Barnosky table 1 (4 of 5 within 5); Edie 2025 families (overshoots, said so) | independence |
| ch10 expected and recorded | rate × species × years | Ceballos 2015 table 1, all eight ratios; Barnosky's 241.7 and 536.6 years | constant pace |

## For the registrar

- Category `biology`, subtopic `ecology`, stage `senior`. `page.json` has no status and `tests/models.cjs` asserts that: flip both.
- Six concepts plus the frontier. All ids, titles and aliases were compared with the 1,890 concepts of reg-repo/site-registry.json: no clash.
  二叠纪大灭绝, end-Permian extinction and 恐龙灭绝是怎么测出来的 belong to `geological-time-scale`, so they are not used here.
- Built and checked in a scratch clone of reg-repo (e2fe032f), because the registry in `repo` is older and does not list how-rocks-form.
- All pictures are drawn by `tools/diagrams.cjs`. No outside images.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| poisson-process > signor-lipps-effect | foundation | ch2 |
| geological-time-scale > signor-lipps-effect | foundation | ch2 |
| geological-time-scale > iridium-layer | foundation | ch3 |
| iridium-layer > chicxulub-impact | foundation | ch3–4 |
| chicxulub-impact > impact-winter | foundation | ch5–6 |
| impact-winter > five-mass-extinctions | connection | ch9 |
| signor-lipps-effect > five-mass-extinctions | connection | ch9 |
| five-mass-extinctions > background-extinction-rate | foundation | ch10 |
| impact-winter > dinosaur-extinction-frontier | foundation | ch11 |

Edges from pages food-web, energy-pyramid, why-the-planet-warms and mechanical-energy: use the concept ids at the anchors linked in the text.

### Pages that should link back here

- how-rocks-form ch9 → #ch4 · how-evolution-works ch6 → #ch1 · how-the-solar-system-formed ch9 → #ch4 · food-web step 2 → #ch7 ·
  why-the-planet-warms → #ch6 · carbon-cycle → #ch9

## Sources

F = full text read (or the part used, in full text); A = abstract only; R = press or agency release; Tags "Abstract only" stand in the text where A is used.

| Claim | Source | Year | |
|---|---|---|---|
| Table of the five; species and genera; 75% definition; ~2 E/MSY; time to 75% | Barnosky and others, https://www.biozentrum.uni-wuerzburg.de/fileadmin/07030400/natureMassExtinction.pdf | 2011 | F |
| Two thirds of species; genera; Permian 81%; clustering | Stanley, https://pmc.ncbi.nlm.nih.gov/articles/PMC5081622/ | 2016 | F |
| Five not distinct; species loss not securely known | Marshall, https://doi.org/10.1017/ext.2022.4 | 2023 | F |
| Bivalves 61% genera (266/438), 22% families (18/82) | Edie, Collins, Jablonski, https://pmc.ncbi.nlm.nih.gov/articles/PMC12094223/ | 2025 | F |
| 5 to 10 kg on land, pterosaurs, marine reptiles; a land crocodile relative of 332–443 kg inferred to have crossed | Bravo and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC11936684/ | 2025 | F (part) |
| Salamanders, turtles, crocodilians nearly unscathed (western North America) | García-Girón and others, below | 2022 | F |
| 57% of plant species, North Dakota; loss of whole families unlikely | Wilf and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC11895728/ | 2023 | F (part) |
| Birds are dinosaurs | https://ucmp.berkeley.edu/diapsids/avians.html | read 2026 | F |
| Archaic birds to within 300,000 years | Longrich and others, https://doi.org/10.1073/pnas.1110395108 | 2011 | A |
| Mammals: 4 of 59 species, 93% | Longrich and others, https://doi.org/10.1111/jeb.12882 | 2016 | A |
| 3 m gap, 13 cm | Lyson and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC3210679/ | 2011 | F |
| Signor–Lipps effect | Signor & Lipps, GSA Special Paper 190, 291–296, https://doi.org/10.1130/SPE190-p291 | 1982 | A |
| Ammonites sudden, inoceramids earlier | Marshall & Ward, https://doi.org/10.1126/science.274.5291.1360 | 1996 | A |
| Iridium ×30, ×160, ×20; 10 ± 4 km; supernova rejected; 0.22 | Alvarez and others, https://mantleplumes.awh.durham.ac.uk/WebDocuments/Alvarez1980.pdf | 1980 | F |
| The hourglass question, Asaro and Michel | https://www2.lbl.gov/Science-Articles/Archive/dinosaur-extinction.html | read 2026 | F |
| Smit & Hertogen, same year | https://doi.org/10.1038/285198a0 | 1980 | A |
| Smit asked for iridium after news of Gubbio; Hertogen at Ghent | Smit, https://www.app.pan.pl/archive/published/app57/app20110164.pdf | 2012 | F |
| 55 ± 3 ng/cm² over 52 sites (quoted there from an earlier compilation); asteroid about 12 km | Goderis and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC7904271/ | 2021 | F (part) |
| 12.2–14.4 km at 18 km/s, 45–60°; SO3 falls within days; dust that clumps | Morgan and others, https://doi.org/10.1038/s43017-022-00283-y (copy https://par.nsf.gov/servlets/purl/10349743) | 2022 | F (part) |
| Iridium over 10,000–100,000 years, volcanic | Officer & Drake, https://doi.org/10.1126/science.227.4691.1161 | 1985 | A |
| Keller: glass beads 100,000–150,000 years early, Deccan as cause | https://gkeller.princeton.edu/research-topics | read 2026 | own page |
| 41 authors of Schulte 2010 | Crossref record of https://doi.org/10.1126/science.1177265 | | F |
| Haiti, Kring, Hildebrand, the oil wells, the volcano reading | Lunar and Planetary Institute, https://www.lpi.usra.edu/science/kring/Chicxulub/discovery/ (read in the Internet Archive) | read 2026 | F |
| Penfield in 1978, as later reported from Penfield and a film producer; 1,000 m of cover | AAPG Explorer, https://explorer.aapg.org/story/articleid/62207/the-cosmic-and-the-personal (read in the Internet Archive) | read 2026 | F |
| The crater named, shocked quartz | Hildebrand and others, Geology 19, 867, https://doi.org/10.1130/0091-7613(1991)019<0867:CCAPCT>2.3.CO;2 | 1991 | A |
| Dates agree within 32,000 years; the last push | Renne and others, https://doi.org/10.1126/science.1230492; release https://www.sciencedaily.com/releases/2013/02/130207141444.htm | 2013 | A, R |
| Iridium in the crater core | Goderis and others, https://doi.org/10.1126/sciadv.abe3647 | 2021 | A |
| Impact as trigger | Schulte and others, https://doi.org/10.1126/science.1177265 | 2010 | A |
| Ruthenium, beyond Jupiter, not a comet | Fischer-Gödde and others, https://doi.org/10.1126/science.adk4868 | 2024 | A |
| Nickel, CO chondrites | Makhatadze and others, https://doi.org/10.1126/sciadv.aef4858 | 2026 | A |
| Crater formula and examples | Collins, Melosh, Marcus (Earth Impact Effects), https://doi.org/10.1111/j.1945-5100.2005.tb00157.x (copy in repository.arizona.edu) | 2005 | F |
| 45–60°, from the north-east; 17 km at 12 km/s | Collins and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC7251121/ | 2020 | F |
| First day: hole, resurge, 130 m, missing gypsum | Gulick and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC6765282/ | 2019 | F |
| Tsunami | Range and others, https://doi.org/10.1029/2021AV000627 | 2022 | A |
| Tanis, within an hour | DePalma and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC6486721/ | 2019 | F |
| Spring | During and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC8891016/ | 2022 | F |
| Spring to summer | DePalma and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC8655067/ | 2021 | A |
| Outcome of the inquiry; measurements redone | https://www.manchester.ac.uk/about/news/palaeontologist-cleared-of-fabricating-data-in-dino-killing-asteroid-paper/ | 15 Dec 2023, updated 15 Aug 2025 | R |
| Editor’s note of 9 Dec 2022, still shown on 24 Dec 2026 | https://www.nature.com/articles/s41598-021-03232-9 | 2022 | F |
| Critics: raw data and laboratory not given | During and others, https://doi.org/10.7717/peerj.18519 | 2024 | A |
| Heat and fire | Robertson and others, https://doi.org/10.1002/jgrg.20018 | 2013 | A |
| Soot from target rock | Lyons and others, https://doi.org/10.1073/pnas.2004596117 | 2020 | A |
| Soot winter; 1% light | Bardeen and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC5594694/ | 2017 | F |
| Sulphur winter | Brugger and others, https://doi.org/10.1002/2016GL072241 | 2017 | A |
| Dust winter | Senel and others, https://doi.org/10.1038/s41561-023-01290-4 (preprint and release of the Belgian institute) | 2023 | F (preprint) |
| Sulphur 67 ± 39 Gt; 325 Gt (Artemieva 2017) and 76–127 Gt (Pierazzo, followed by Brugger) as tabled there | Rodiouchkina and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC11739411/ | 2025 | F |
| Texas, up to 7 °C | Vellekoop and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC4040585/ | 2014 | F |
| Dimming runs; volcanoes alone not enough | Chiarenza and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC7382232/ | 2020 | F |
| Montana 90% and 12% | Sheehan & Fastovsky, https://digitalcommons.uri.edu/geo_facpubs/108 | 1992 | A |
| Food webs, fresh water, eating anything | García-Girón and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC9728968/ | 2022 | F |
| Seeds and beaks | Larson and others, https://doi.org/10.1016/j.cub.2016.03.039; https://rom.on.ca/en/node/15162 | 2016 | A, R |
| Tree-dwelling birds lost | Field and others, https://doi.org/10.1016/j.cub.2018.04.062 | 2018 | A |
| Deccan in pulses / continuous | Schoene, https://doi.org/10.1126/science.aau2422; Sprain, https://doi.org/10.1126/science.aav1446 | 2019 | A |
| Outgassing before the impact | Hull and others, https://doi.org/10.1126/science.aay5055 | 2020 | A |
| Brown coal, 3 °C and 5 °C | O'Connor and others, https://doi.org/10.1126/sciadv.ado5478 | 2024 | A |
| In decline | Sakamoto, https://doi.org/10.1073/pnas.1521478113; Condamine, https://doi.org/10.1038/s41467-021-23754-0 | 2016, 2021 | A |
| Not in decline | Dean, https://doi.org/10.1016/j.cub.2025.03.025; Flynn, https://doi.org/10.1126/science.adw3282 | 2025 | A |
| Depends on assumptions | Allen and others, https://doi.org/10.1017/ext.2024.5 | 2024 | A |
| End-Permian 60 ± 48 kyr | Burgess and others, https://doi.org/10.1073/pnas.1317692111 | 2014 | A |
| Siberian volume, coal and salt | Burgess & Bowring, https://pmc.ncbi.nlm.nih.gov/articles/PMC4643808/ | 2015 | F |
| Warming and oxygen, more than half | Penn and others, https://doi.org/10.1126/science.aat1327 | 2018 | A |
| Sills baking coal and salt | Burgess and others, https://doi.org/10.1038/s41467-017-00083-9 | 2017 | A |
| Ages of the period boundaries | https://stratigraphy.org/ICSchart/ChronostratChart2024-12German.pdf | 2024 | F |
| End-Triassic volcanoes; dinosaurs' rise | Blackburn and others, https://doi.org/10.1126/science.1234204 | 2013 | A |
| Losses since 1900 | Ceballos and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC4640606/ | 2015 | F |
| 882; 7.5–13% | Cowie and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC9786292/ | 2022 | F |
| About 0.1; about 1,000 times | De Vos, https://doi.org/10.1111/cobi.12380; Pimm, https://doi.org/10.1126/science.1246752 | 2014–15 | A |
| 102 genera, islands, slower | Wiens & Saban, https://pmc.ncbi.nlm.nih.gov/articles/PMC12410804/ | 2025 | F |
| 175,909 and 49,505 | https://iucn.org/press-release/202607/desert-frog-deep-sea-molluscs-remarkable-species-risk-iucn-red-list | 2026 | R |
| Asteroid counts | https://science.nasa.gov/science-research/planetary-science/planetary-defense/near-earth-asteroids/ | 2025 | R |
| Apophis; NEO Surveyor | https://science.nasa.gov/solar-system/asteroids/apophis/; https://science.nasa.gov/mission/neo-surveyor/ | read 2026 | R |
| 2024 YR4 | https://neo.ssa.esa.int/-/asteroid-2024-yr4-will-not-impact-the-moon | 2026 | R |
| DART | Daly, https://pmc.ncbi.nlm.nih.gov/articles/PMC10115643/; Thomas, https://pmc.ncbi.nlm.nih.gov/articles/PMC10115635/; Cheng, https://pmc.ncbi.nlm.nih.gov/articles/PMC10115652/ | 2023 | F |
| 11.7 μm/s around the Sun | Makadia and others, https://pmc.ncbi.nlm.nih.gov/articles/PMC12965290/ | 2026 | F (part) |
| Hera | https://www.dlr.de/en/latest/news/2026/asteroid-defence-hera-spacecraft-reaches-its-destination | 2026 | R |

## Status 2026-12-24 (writer)

Draft complete in zh and en: 11 chapters, 6 labs, 9 diagrams. Not registered, no git writes. Results of the final build, made in a scratch clone of reg-repo:

- `OK biology/ecology/what-killed-the-dinosaurs: outputs match the sources`
- `193/193 model checks passed`
- `356/356 browser checks passed`
- `PASS: 918 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

For the reviewer:

- ch4: the crater formula wants 16 to 18 km at 20 km/s, the iridium about 7. The text leaves the two open.
- ch6: the three veils are tuned; the sulphur case follows Brugger, whose sulphur was near 76–127 Gt, not the 325 Gt of Artemieva.
- ch7: all rates are the page's own; oscillations after the light returns are a feature of the equations, not a finding.
- ch5: the paragraph on the 2021 Tanis data names no person; check that its tone is fair.
- ch9, Figure 8: the 2016 bar for the Devonian is the Frasnian event, the 2011 bar is dated to 359 million years.
- Crater history, Keller's view and the list of survivors rest on Wikipedia articles; Signor & Lipps (1982) and Smit & Hertogen (1980) were not read.


## Status 2026-12-24 (reviewer)

READY. Replaces the writer's open points above: Wikipedia is no longer used; the Baltosser, Byars and 1981-meeting details were cut because no better source could be opened.
Main corrections: ch4 (the 8 ng of iridium is Gubbio alone; with the 52-site mean of 55 ng the 1980 sum gives about 12 km, inside the published range, so the clues do not conflict; third
iridium button added); ch5 (the inquiry's finding of research misconduct, the journal's note, the 2024 critique and the 2025 update are all stated, dated, with no names); ch1 and ch7 (body size
on land, survivors, plants); ch3 (CI chondrites, Smit and Hertogen); ch6 (size of the misfit, caveats on each veil); ch7 (rates varied in a test); ch8 (each camp's own conclusion); ch9 (two
Devonian events; why the Permian counts as worst); ch10 (0.1 to 1 as the usual background range; the 882 dated to the 2020 list).
Checks on the final build, in a scratch clone of reg-repo (7d0c98d7):
- `OK biology/ecology/what-killed-the-dinosaurs: outputs match the sources`
- `205/205 model checks passed`
- `372/372 browser checks passed`
- `PASS: 924 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Still open: many papers are read only as abstracts, as marked in the text; no palaeontologist has read the page.

Verified-By: Claude Code (claude-opus-5-6), a separate session from the writer: independent review of claims, sources, models, both languages, graph names, browser tests and screenshots
