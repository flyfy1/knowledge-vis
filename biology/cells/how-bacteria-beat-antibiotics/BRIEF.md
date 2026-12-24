# how-bacteria-beat-antibiotics: brief and source record

**Question.** The drug has not changed, so why does the same drug cure less and less?
**Path.** biology/cells/how-bacteria-beat-antibiotics/ (existing subtopic) · long essay · zh and en · 11 chapters, 5 labs, 9 diagrams.

| Chapter | Case | Lab / diagram | Limit stated |
|---|---|---|---|
| 1 Bacteria and viruses | a cold and a urine infection | dg-size | sizes are typical ranges |
| 2 What antibiotics hit | penicillin's many hands | dg-hit | five families only; some drugs do more than one thing |
| 3 Resistance is there first | Luria and Delbrück 1943 | lab: twenty dishes; dg-early | their killer was a virus, not a drug |
| 4 Four ways to dodge | a lock and a key | dg-dodge | one bacterium can use several |
| 5 Genes pass between bacteria | Shigella in Japan | lab: two species; dg-routes | well-mixed, two species |
| 6 Using a drug is choosing the seed | Finland, UK, Sweden | lab: quick up, slow down | one gene, constant cost |
| 7 Finishing the course | advice by country | lab: infection and bystanders; dg-target | not a course calculator |
| 8 Hospitals, farms, rivers | MRSA in England; feed ban in China | lab: a ward; dg-circle, dg-deaths | estimates rest on modelling |
| 9 Why so few new drugs | a firm that failed after approval | dg-pay | invented money in the drawing |
| 10 Frontier | phages, new classes, vaccines | – | dates fastest |
| 11 A prescription in hand | questions to ask | – | not medical advice |

## Models, and what is the page's own choice
All rates, times and money are invented and said to be so beside each lab. No model describes a real drug, species or course.
- ch3: 20 doublings from one cell; each new cell turns resistant with a fixed chance; the rival idea is Poisson. Number of doublings and the average are mine. Tested by the exact chance of an empty dish, the exact mean and variance, and P(variance ≥ k × mean) with other random draws.
- ch5: two species, share of carriers; copying within and across species, cost, advantage under the drug, loss. Tested against the logistic closed form and a separate small-step integration.
- ch6: logit(share) moves at k × use − cost. Tested by integrating the differential equation.
- ch7: exponential growth and kill, immune response that ramps up, drug level as a sum of decaying doses; the bystander share follows the ch6 rule. Tested against a separate Euler integration with a finer step, closed form without the drug, and the exact dose sum.
- ch8: ward turnover, arrivals who already carry, spread. Tested by bisection on the balance of arrivals and spread, and a simulated ward of 4,000 beds (24 beds average 34 % against 39 % for very many beds, and the lab says so; the test also caught a first version whose average used a continuous-time formula while the simulation ran in daily steps).

## Sources
"Opened" = the page or paper itself was read (at least the part used). "Abstract" = abstract only. "Secondary" = encyclopaedia, textbook, press or search summary.

| Used for | Country, year | Source | Read |
|---|---|---|---|
| bacteria: wall, ribosomes; viruses 20 to 900 nm; doubling in as little as 20 minutes; five kinds of target; kinds of resistance; three routes of gene transfer; Ehrlich and Hata; Klarer, Mietzsch and Domagk; Hodgkin | textbook | OpenStax Microbiology, sections 3.3, 6.1, 9.1, 11.6, 14.1, 14.3, 14.5, https://openstax.org/books/microbiology/pages/14-5-drug-resistance (and siblings) | opened, secondary |
| E. coli about 1 cubic micrometre | – | BioNumbers 101788, https://bionumbers.hms.harvard.edu/bionumber.aspx?id=101788 | opened |
| about 38 trillion bacteria, 30 trillion human cells | reference man, 2016 | Sender, https://pubmed.ncbi.nlm.nih.gov/27541692/ | abstract |
| 1928; Craddock and Ridley; Oxford team 1939, Heatley, Abraham; the women who grew the mould; mice 1940; Albert Alexander 1941; Peoria; 21 billion to over 6.8 trillion units | UK and US, 1928 to 1945 | American Chemical Society landmark, https://web.archive.org/web/2023id_/https://www.acs.org/education/whatischemistry/landmarks/flemingpenicillin.html | opened, archived |
| "We were bacteriologists - not chemists"; warning on too little penicillin | UK, 1945 | Fleming, Nobel lecture, https://www.nobelprize.org/uploads/2018/06/fleming-lecture.pdf | opened |
| Domagk: mice 1932, prize 1939, forced to decline | Germany | https://www.nobelprize.org/prizes/medicine/1939/domagk/facts/ | opened |
| fluctuation test counts, 16.7 and 15 (printed), 11.35 and 694 (printed, corrected for sampling) | US, 1943 | Luria & Delbrück, Genetics 28:491, tables 1 and 2, https://web.archive.org/web/2020id_/https://www.ncbi.nlm.nih.gov/pmc/articles/PMC1209226/pdf/491.pdf | opened; counts read off the page images. My own variances from the counts: 18.2 and 752.1. Reviewer: table 2, experiment 16 re-read from the page image, all 20 counts agree; each count is a sample of 0.08 of a 0.2 cc culture, and the page now says samples were counted |
| resistance genes in 30,000-year-old sediment | Beringia, 2011 | D'Costa, Nature 477:457, https://pubmed.ncbi.nlm.nih.gov/21881561/ | abstract |
| cave closed for more than 4 million years, resistant to up to 14 drugs | New Mexico, US, 2012 | Bhullar, PLoS One 7:e34953, https://pubmed.ncbi.nlm.nih.gov/22509370/ | abstract |
| penicillin-destroying enzyme known in 1940, resistant staphylococci a problem by the late 1940s | UK | Frère 2016 review, https://pubmed.ncbi.nlm.nih.gov/26424390/ | abstract |
| dysentery bacteria resistant to several drugs at once; transfer between species | Japan, about 1959 to 1960 | Watanabe 1963, Bacteriol. Rev. 27:87, https://pubmed.ncbi.nlm.nih.gov/13999115/ | secondary (search summaries); the reviewer also could not open the paper (PMC refuses the PDF). Chapter 5 now says so |
| transferable resistance to a last-resort drug, animals and people | China, 2015 | Liu 2016, Lancet Infect. Dis. 16:161, https://pubmed.ncbi.nlm.nih.gov/26603172/ | abstract, partly |
| feed ban 2017; 45 % (308/684, 2016) to 19 % (274/1416, 2018) in pig farms; infected patients less affected | China | Shen 2020, Lancet Microbe, https://pubmed.ncbi.nlm.nih.gov/35538907/ | abstract |
| most resistance costs something, reversal slow | review, 2010 | Andersson & Hughes, Nat. Rev. Microbiol. 8:260, https://pubmed.ncbi.nlm.nih.gov/20208551/ | abstract |
| cost varies; plasmids cheaper on average | meta-analysis, 2015 | Vogwill & MacLean, https://pubmed.ncbi.nlm.nih.gov/25861386/ | abstract |
| macrolide use 2.40 to 1.38; resistance 16.5 % (1992) to 8.6 % (1996) | Finland | Seppälä 1997, NEJM 337:441, https://pubmed.ncbi.nlm.nih.gov/9250845/ | abstract |
| 3,208,000 prescriptions (1991) to 77,000 (1999); 39.7 % to 46.0 % | UK | Enne 2001, Lancet 357:1325, https://pubmed.ncbi.nlm.nih.gov/11343738/ (corrected figures, after the Lancet erratum; isolates from one London hospital; difference 6.2 points, not significant, so the page says "did not fall") | abstract |
| use −85 % for 24 months, marginal effect | Kronoberg, Sweden | Sundqvist 2010, J. Antimicrob. Chemother. 65:350, https://pubmed.ncbi.nlm.nih.gov/19900952/ | abstract |
| 32.2 against 10.0 daily doses per 1,000 people; more use, more resistance | France, Netherlands, 26 countries, 2005 | Goossens, Lancet 365:579, https://pubmed.ncbi.nlm.nih.gov/15708101/ | abstract |
| odds of resistance 2.5 within 2 months, 1.33 within 12 | meta-analysis, 2010 | Costelloe, BMJ 340:c2096, https://pubmed.ncbi.nlm.nih.gov/20483949/ | abstract |
| bystander exposure above 80 % for 8 of 9 organisms | US outpatients, 2018 | Tedijanto, PNAS 115:E11988, https://pubmed.ncbi.nlm.nih.gov/30559213/ | abstract |
| large plate experiment (outline only) | US, 2016 | Baym, Science 353:1147, https://pubmed.ncbi.nlm.nih.gov/27609891/ | abstract |
| "the antibiotic course has had its day" | UK, 2017 | Llewelyn, BMJ 358:j3418, manuscript https://discovery.ucl.ac.uk/1567708/1/Walker_Llewelyn%20et%20al%20%20BMJ%20Revision%20FINAL.pdf | opened |
| WHO on stopping early | 2020 | https://web.archive.org/web/2024id_/https://www.who.int/news-room/questions-and-answers/item/antimicrobial-resistance-does-stopping-a-course-of-antibiotics-early-lead-to-antibiotic-resistance | opened, archived; no longer live |
| tuberculosis: medicines daily for 4 to 6 months; stopping early can let resistance arise | WHO, 2026 | https://www.who.int/news-room/fact-sheets/detail/tuberculosis | opened |
| "exactly as prescribed" | US | https://www.cdc.gov/antibiotic-use/about/index.html | opened |
| "as directed" | England, reviewed Nov 2022 | https://www.nhs.uk/medicines/antibiotics/ | opened |
| "Take for the duration advised" | UK, published by UKHSA, Sept 2026 | https://www.gov.uk/government/publications/engagement-guide-for-infection-and-antimicrobial-resistance-amr/amr-engagement-guide-actions-to-prevent-antimicrobial-resistance | opened |
| "not finishing the course" listed as a cause | Australia, reviewed July 2026 | https://www.healthdirect.gov.au/antibiotic-resistance | opened |
| "剂量、用法和疗程等不可自行调整" | China, National Health Commission press conference, Sept 2025, a hospital pharmacist | https://china.huanqiu.com/article/4OQcS0nJW2h (22 Sept 2025, date from other reports of the same conference) | opened, news report |
| 7 against 14 days, 3,608 patients, deaths 14.5 % and 16.1 % | 7 countries, 2024 | BALANCE, NEJM, https://pubmed.ncbi.nlm.nih.gov/39565030/ | abstract |
| ear infection, 520 children, failure 34 % against 16 % | US, 2016 | Hoberman, NEJM 375:2446, https://pubmed.ncbi.nlm.nih.gov/28002709/ | abstract |
| 1.14 million (1.00–1.28) attributable, 4.71 million (4.23–5.19) associated; under-5s and over-70s; 2050; 92.0 million | world, 2021 | GRAM 2024, Lancet 404:1199, https://researchonline.jcu.edu.au/87200/1/87200.pdf | opened (summary read) |
| 1 in 6; regions; >40 % of combinations rising; 104 countries | world, 2023 | WHO, https://www.who.int/news/item/13-10-2025-who-warns-of-widespread-resistance-to-common-antibiotics-worldwide | opened |
| drivers; Access group 53 % against a 70 % target | WHO, 2022 and 2026 | https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance | opened |
| 4.95 million deaths in 2019, cut 10 % by 2030 | UN, 2024 | https://www.who.int/news/item/26-09-2024-world-leaders-commit-to-decisive-action-on-antimicrobial-resistance | opened |
| MRSA in blood 8.6 per 100,000 (2007–08) to 2.0 (2025–26); falling for seven years; rising again since 2020–21. Compulsory reporting began in April 2001, not 2007: UKHSA data quality statement 2020, https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/949223/Mandatory_healthcare_associated_infection_surveillance_data_quality_statement_2020.pdf (search extract) | England | UKHSA, https://www.gov.uk/government/statistics/gram-negative-mrsa-and-mssa-bacteraemia-and-c-difficile-infections-annual-epidemiological-commentary-2025-to-2026/epidemiological-analysis-of-gram-negative-mrsa-and-mssa-bacteraemia | opened |
| infection control in health care could prevent at least 337,000 deaths a year; water and sanitation 247,800; childhood vaccines 181,500 | low- and middle-income countries, 2024 | Lewnard, Lancet 403:2439, https://pubmed.ncbi.nlm.nih.gov/38797180/ (three separate measures, not parts of one total) | abstract |
| infrastructure and governance track resistance more than use alone | world, 2018 | Collignon, Lancet Planet. Health 2:e398, https://pubmed.ncbi.nlm.nih.gov/30177008/ | abstract |
| animals: 108 to 105 mg/kg, 2019 to 2024; 29 of the 148 members that answered still report growth promotion; the mg/kg trend covers 80 members (55 % of animal biomass) | world, 2026 | WOAH ANIMUSE, https://www.woah.org/app/uploads/2026/11/woah-animuseglobalreport-english-20261124.pdf | opened in part |
| cutting use in animals lowers resistance in animals, commonly by 10 to 15 points | reviews, 2017 | Tang, Lancet Planet. Health 1:e316, https://pubmed.ncbi.nlm.nih.gov/29387833/ | abstract |
| 258 rivers, 104 countries, 25.7 % of sites | world, 2022 | Wilkinson, PNAS 119:e2113947119, https://pubmed.ncbi.nlm.nih.gov/35165193/ | abstract |
| 97 to 90 candidates, 15 innovative, 5 against a critical bacterium; two new chemical classes among 17 approvals; 90 % of firms under 50 staff | world, 2025 | WHO, https://www.who.int/news/item/02-10-2025-who-releases-new-reports-on-new-tests-and-treatments-in-development-for-bacterial-infections | opened |
| firm bankrupt in April 2019, drug approved June 2018 | US | CIDRAP, https://web.archive.org/web/2023id_/https://www.cidrap.umn.edu/antimicrobial-stewardship/achaogen-bankruptcy-raises-worry-over-antibiotic-pipeline | opened |
| subscription, £5 to £20 million a year in four bands (England) | UK | NHS England, https://web.archive.org/web/2025id_/https://www.england.nhs.uk/long-read/antimicrobial-products-subscription-model-guidance-on-commercial-arrangements/ | opened |
| phage: trial that missed its goal; 100 personalised cases | 2019; 2024 | PhagoBurn (Jault 2019), https://pubmed.ncbi.nlm.nih.gov/30292481/ ; Pirnay, https://pubmed.ncbi.nlm.nih.gov/38834776/ | abstracts |
| new class blocking the transport of an outer-layer molecule; none for that bacterium in over 50 years | 2024 | Zampaloni, Nature 625:566, https://pubmed.ncbi.nlm.nih.gov/38172634/ | abstract |
| compound found with machine learning, tested in mice | US, 2020 | Stokes, Cell 180:688, https://pubmed.ncbi.nlm.nih.gov/32302574/ | abstract |
| resistance to candidate drugs arises about as easily as to old ones | 2025 | https://pubmed.ncbi.nlm.nih.gov/39805953/ | abstract (outline only) |
| vaccines could cut antibiotic need by 22 % | WHO, 2024 | https://www.who.int/news/item/10-10-2024-better-use-of-vaccines-could-reduce-antibiotic-use-by-2.5-billion-doses-annually--says-who | opened |

Left out for lack of support: the 2019 attributable figure; the first-year sales of the bankrupt firm's drug; the date of the EU ban on growth promoters; approvals of new classes in 2025 (seen only in search summaries); "Mouldy Mary" (folklore); any Chinese official wording on course length (searched, not found); named genes, mutations and drug brands (on purpose).

Also not opened: that some drugs raise the rate of copying errors, that mitochondria descend from bacteria and can be harmed, and persistence (background knowledge, stated without figures).

## Concepts
bacterial-cell-vs-virus #ch1 · luria-delbruck-fluctuation #ch3 · resistance-mechanisms #ch4 · horizontal-gene-transfer-plasmid #ch5 · course-length-evidence #ch7 · antibiotic-pipeline-economics #ch9 · antimicrobial-resistance-frontier #ch10
Names were checked against both this clone's registry and the newer one in reg-repo. The live concept antibiotic-selection-window (body-in-balance ch8) keeps 抗生素耐药 / "antibiotic resistance" and "finish the course of antibiotics".

## Proposed edges (from > to : type, chapter)
- cell-structure > bacterial-cell-vs-virus : prerequisite, ch1
- bacterial-cell-vs-virus > antibiotics-vs-viruses-trials : prerequisite, ch1
- poisson-process > luria-delbruck-fluctuation : prerequisite, ch3
- sources-of-genetic-variation > luria-delbruck-fluctuation : prerequisite, ch3
- natural-selection > antibiotic-selection-window : prerequisite, ch6
- resistance-mechanisms > horizontal-gene-transfer-plasmid : prerequisite, ch5
- epidemic-r0 > horizontal-gene-transfer-plasmid : related, ch5 and ch8
- antibiotic-selection-window > course-length-evidence : prerequisite, ch7
- externalities > antibiotic-pipeline-economics : prerequisite, ch9
- horizontal-gene-transfer-plasmid > antimicrobial-resistance-frontier : related, ch10

## Pages that should link back
body-in-balance (ch8 to ch7 here) · how-drugs-work (ch7 to ch1 here) · how-evolution-works (ch2 to ch3 here) · natural-selection (to ch6) · how-the-immune-system-decides (to ch1) · how-vaccines-work (to ch8)

## Links the registrar should add
how-evolution-works, why-strangers-cooperate and how-the-immune-system-decides are live but missing from this clone's registry, so the build rejects them ("unknown page") and the text names them without a link. When registering, turn these into links in both languages:
- hero note: how-evolution-works · ch3, the velvet paragraph: how-evolution-works#ch2 · ch9, after the externalities link: why-strangers-cooperate#ch8 · ch11, fourth question: how-the-immune-system-decides#ch7
- REGISTRY relatedPages: add how-evolution-works to luria-delbruck-fluctuation and antimicrobial-resistance-frontier, why-strangers-cooperate to antibiotic-pipeline-economics.

## Titles
From keyword research. zh: 细菌耐药性是怎么产生的. en: "How Antibiotic Resistance Works", with "How Bacteria Become Resistant" in the page title only.

## Status 2026-12-24 (writer)
Final run, after the last edit to the page:
- `OK biology/cells/how-bacteria-beat-antibiotics: outputs match the sources`
- `581/581 model checks passed` (also with REG= the newer registry in reg-repo)
- `201/201 browser checks passed` (zh at 1280, 390, 320; en at 1280, 320 and, with reduced motion, 390)
- `PASS: 978 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Not registered. Not independently reviewed. Not done: the three links listed above; most journal papers were read only in abstract; no official Chinese wording on course length was found; the WHO question-and-answer page on stopping early is an archived copy of a page no longer live.

## Status 2026-12-24 (reviewer)
Verdict: READY. Corrected in both languages: MRSA reporting in England since 2001 (was 2007); WOAH figures (148 members that answered; trend of 80 members); compound 606 (was "more than six hundred compounds tested"); UK sulfa isolates came from one London hospital; share of small firms among companies; dates on the national advice and a Chinese press-conference statement; the three prevention estimates, and attributable against associated deaths, marked as not to be added; the burn trial's low phage dose; follow the prescriber, never stop, share or save, now in the last sentence of the page.
Labs: four sentences were wrong at some slider settings and were fixed (ch5 drug already on, ch6 no cost, ch6 short use, ch7 very short treatment); two were reworded (ch3, ch5).
Open: Watanabe 1963 not read; most journal papers in abstract only; the WHO page on stopping early is an archived copy of 20 January 2020.

Checks on the final build:
- `OK biology/cells/how-bacteria-beat-antibiotics: outputs match the sources`
- `591/591 model checks passed` (also with REG= the registry in reg-repo)
- `225/225 browser checks passed`
- `PASS: 978 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Verified-By: Claude Code (claude-opus-5-6), independent review, 2026-12-24

## Safety reading, 2026-12-24

No doctor has reviewed this page. The first screen now says so in both languages (key `hero.nodoc`, the same sentence on every medical page).
- Emergency numbers: 911, 999, 112 (digital-strategy.ec.europa.eu/en/policies/112, updated 23 November 2026), 120. All opened on 2026-12-24.
- Chapter 11, question 4: nhs.uk antibiotics, sepsis and C. difficile (24 July 2025: diarrhoea during or after recent antibiotics, or with blood, needs urgent advice); cdc.gov/c-diff/about (13 May 2026).

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Ch11 asked what to ask a doctor; it now explains what a prescription weighs up. The signs of a severe allergic reaction are linked in the immune system essay, where they are quoted.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
