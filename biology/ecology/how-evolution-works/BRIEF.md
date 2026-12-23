# how-evolution-works: brief and source record

**Question.** With no designer and no goal, how do new species arise, and did humans evolve from monkeys?
**Path.** biology/ecology/how-evolution-works/ · long essay · zh and en · 11 chapters, 6 labs, 8 diagrams.

| Chapter | Case | Lab / diagram | Limit stated |
|---|---|---|---|
| 1 What evolution needs | Daphne finches, 1977 drought | lab: four ingredients; dg-four | variation never runs out in the model |
| 2 Where variation comes from | new mutations; velvet printing | dg-mut | "random" has a narrow meaning |
| 3 How long an advantage takes | a new dish; milk digestion | lab: one new variant, exact chance | s and N fixed; 2s is approximate |
| 4 Drift | Buri's flies; elephant seals | lab: counts against pure luck; dg-neck | effective size hides causes |
| 5 One species becomes two | two kitchens; apple fly, goatsbeards, finch | lab: two groups; dg-dmi | whole-genome inheritance; species definitions |
| 6 Did humans evolve from monkeys? | cousins; ape genomes | lab: grow and rebuild a tree; dg-ladder, dg-apes | gene trees differ from species trees |
| 7 The eye | cupped hand; four molluscs | lab: patch to eye; dg-eyes | one spot, straight rays; an estimate, not a simulation |
| 8 Evidence | fossil, chromosome 2, islands, long-term experiment | dg-chr2 | Tiktaalik need not be a direct ancestor |
| 9 Five misconceptions | "disproved?" answered here | – | percentages depend on markers |
| 10 Frontier | settled / argued / unknown | – | dates fastest |
| 11 Rewriting "in order to" | five sentences to rewrite | – | – |

## Models, and what is the page's own choice
- ch1: parents drawn with weight exp(b z), children = mean heritable part + segregation noise. From Grant 1992: heritability 0.79, selection 0.60 SD, survivors 5 % deeper. Mine: 240 birds, drought every generation. Said in the lab.
- ch3: Wright–Fisher, linear equations solved exactly. Mine: N and s offered. Said in the lab. Tested by pushing the full distribution forward, 1/N, and Kimura's formula.
- ch4: Wright–Fisher with M copies against Buri's Table 14, Series II. Transcription checked against the printed row and column totals. The end counts are lopsided (13 against 30); the page sets them beside Series I (107 bottles, 30 against 28).
- ch5: two groups of 50 genomes, U = 0.02, exact recurrence; hybrid survival (1 − c q)^(K(K−1)/2). U, q and c are mine. Said in the lab. Tested by Cramer's rule and by simulated family trees.
- ch6: Jukes–Cantor letters, UPGMA and neighbour joining. History, letters and speeds invented. Said in the lab. Tested on two published worked matrices and on eight real mitochondrial genes (tests/primate-mtdna.json, with accession numbers).
- ch7: ball-shaped cup, straight rays (mine). Step count, pace, heritability (0.5), selection intensity (0.01) and coefficient of variation (0.01) are Nilsson and Pelger's, compared by the reviewer with long quotations of the paper; the full text was not opened.

## Sources
"Opened" = the paper or page itself was read (at least the part used). "Abstract" = abstract only. "Secondary" = Wikipedia, a review or a search summary.

| Used for | Source | Read |
|---|---|---|
| 640 ringed, 97 survived, 0.79, 0.60, +5 %, about 4 %, reversal 1984–85, rain | Grant 1992, https://archive.org/download/biostor-145758/biostor-145758.pdf | opened |
| predicted against observed over years | Grant & Grant 2002, https://faculty.sites.iastate.edu/fjanzen/files/inline-files/Grant.pdf | opened |
| 70.3 new mutations, 1,548 trios, rate, parents' age | Jónsson 2017, https://www.gwern.net/doc/genetics/heritable/rare/2017-jonsson.pdf | opened |
| 8.2 billion people | UN World Population Prospects 2024, news.un.org | secondary |
| replica plating | Lederberg & Lederberg 1952, J. Bacteriol. 63:399 (phage-resistant mutants; the Berkeley page's penicillin is not what the paper's section describes) | search extracts |
| milk and lactase | Evershed 2022, https://pubmed.ncbi.nlm.nih.gov/35896751/ ; date of spread: Wikipedia, Lactase persistence | abstract; secondary |
| Buri's counts, 2N = 23 | Table 14 in https://www.staff.uni-mainz.de/birkner/SMPB13/folien_Buri-Experiment1956_25.4.2013.pdf | opened (facsimile in slides) |
| Series I, 30 lost and 28 fixed | Clendenin 2014, Dros. Inf. Serv. 97:181, citing Buri's Table 13 | opened |
| retest of bw and bw75 | Woodruff & Boulton 2011, Dros. Inf. Serv. 94:167 (0.98 fitness, population cages) | opened |
| neutral theory; elephant seals | Wikipedia | secondary |
| Bateson, Dobzhansky, Muller, Orr; 2010 tests | Wikipedia; PMC5419482; PMC5484531 | secondary |
| London mosquito | Haba 2025, Science 390, doi 10.1126/science.ady4515 (about 350 genomes, 77 sites, over 1,000 years) | abstract and search summary |
| finch from another island | Lamichhaney 2018, doi 10.1126/science.aao4593; arrival in 1981: Princeton press release | abstract; summary |
| goatsbeards (seen 1949; first T. dubius record 1926; not before about 1930) | Soltis 2022, https://par.nsf.gov/servlets/purl/10411897 | opened |
| snowball tests | Matute 2010; Moyle & Nakazato 2010, both Science 329 | abstracts |
| apple fly; species definitions; ring species | Wikipedia | secondary |
| ape split dates, 39.5 % | Yoo 2025, PMC12058530 | opened |
| monkey question | https://ncse.ngo/misconception-monday-lets-stop-monkeying-about-shall-we | opened |
| eye: "few hundred thousand years" | Nilsson & Pelger 1994 | abstract |
| eye: 1,829 steps, 363,992 generations, h2 0.50, i 0.01, V 0.01 | the paper as quoted in https://evolutionunderthemicroscope.com/eyes02.html and by Berlinski, https://www.discovery.org/a/1408/ (both critics; they agree) | opened, second-hand |
| eye: no computer simulation, conceded by Nilsson | Berlinski, same page, quoting Nilsson's letter | opened, second-hand |
| snail eyes out of focus | Nilsson 2013 | opened |
| nautilus, limpet eyes; ear bones; cave fish; tapeworms; vitamin C; remnant centromere | Wikipedia | secondary |
| chromosome 2 fusion | IJdo 1991, PNAS 88 | abstract |
| Tiktaalik | https://ucmp.berkeley.edu/about/ucmpnews/09_05/tiktaalik09_05.php ; footprints: Wikipedia | opened; secondary |
| island frogs and mammals | Darwin, https://www.marxists.org/reference/archive/darwin/works/origins/ch13.htm | opened |
| Hawaiian bat | Wikipedia | secondary |
| honeycreepers, branching from about 5.7 million years ago, probably from Asia | Lerner 2011, Curr. Biol. 21:1838 | abstract |
| Loberg Lake, 96 % in 1990, 11 % in 2001 | Bell 2004, https://condor.depaul.edu/waguirre/bell_et_al_evol_04.pdf | opened |
| 12 flasks, 82,000 generations, move | https://msutoday.msu.edu/news/2025/11/evolution-under-a-microscope-going-strong-at-msu | opened |
| citrate by about 31,500 generations; 70 % faster | PMC5918244; Wikipedia | opened; secondary |
| "survival of the fittest" | https://www.darwinproject.ac.uk/survival-of-the-fittest | summary |
| 93–95 %, 3–5 %, 52 populations, 377 markers | Rosenberg 2002, Science 298 | abstract |
| variation does not follow racial lines | AABA Statement on Race and Racism; ASHG 2018 statement | opened; search extracts |
| about 85 % within populations | Lewontin 1972 | reviewer's knowledge, not opened |
| shared ancestor with Old World monkeys, 25 to 30 million years | Science News and AMNH summaries | search summary |
| 2014 debate | Nature 514:161 | summary |
| Asgard archaea and oxygen (inferred from genomes) | doi 10.1038/s41586-026-10128-z | abstract extracts |

Left out for lack of support: percent identity of human and chimpanzee DNA, beak sizes in millimetres, "48 became 46", a share of neutral change, how often species split in one place, and the 107/30/28 split often quoted for Buri.

## Concepts
sources-of-genetic-variation #ch2 · selection-coefficient-fixation #ch3 · genetic-drift #ch4 · speciation-reproductive-isolation #ch5 · common-ancestry-phylogeny #ch6 · complex-trait-stepwise-evolution #ch7 · evolution-frontier #ch10
**Registry proposal (reviewer).** The live concept `natural-selection` is titled 自然选择与遗传漂变 / "Natural selection and genetic drift". Keep its id, page and anchor (#step2, which is about selection only) and:
- retitle it 自然选择 / "Natural selection" (source: atlas/graph/lessons/natural-selection.json; site-registry.json, CONCEPT-MAP.md and the search and atlas files should be regenerated, not edited);
- give it aliases: 适者生存, 物竞天择, 桦尺蛾, 胡椒蛾 / survival of the fittest, peppered moth, how does natural selection work;
- let `genetic-drift` alone own 遗传漂变 / genetic drift, and add 遗传漂变 and "genetic drift" to its aliases, since its titles are longer phrases;
- add the edge natural-selection > genetic-drift : related (contrast), citing natural-selection#step4 and this page's ch4, so the lesson's drift step still leads to the concept.
The lesson page needs no text change.

## Proposed edges (from > to : type, chapter)
- mendelian-inheritance > sources-of-genetic-variation : prerequisite, ch2
- natural-selection > selection-coefficient-fixation : prerequisite, ch3
- natural-selection > genetic-drift : related (contrast), ch4
- random-walk-sqrt-t > genetic-drift : prerequisite, ch4
- genetic-drift > selection-coefficient-fixation : related, ch3 (N × s)
- sources-of-genetic-variation > speciation-reproductive-isolation : prerequisite, ch5
- genetic-drift > common-ancestry-phylogeny : prerequisite, ch4 and ch6 (neutral clock)
- natural-selection > complex-trait-stepwise-evolution : prerequisite, ch7
- speciation-reproductive-isolation > evolution-frontier : related, ch10

## Pages that should link back
natural-selection (ch3, ch4) · genetics-probability (ch2) · meiosis (ch2) · dna-replication (ch2, ch6) · why-we-age (ch3, ch4) · random-walks (ch4)

## Titles
From keyword research. en: "How Does Evolution Work? Natural Selection, Genetic Drift and New Species". zh: 进化是怎么发生的：人是猴子变的吗？是亲戚，不是祖先 (a flat 不是 was too strong: the ancestor shared with Old World monkeys is itself called a monkey by some; what is true is that no living monkey is an ancestor). "Why are there still monkeys if we evolved from them" is answered at the start of ch6, and 进化论被推翻了吗 / "has it been disproved" in ch9, item 4.

## Status 2026-12-23 (writer)
Final run, after the last edit to the page:
- `1306/1306 model checks passed`
- `OK biology/ecology/how-evolution-works: outputs match the sources`
- `165/165 browser checks passed` (zh and en at 1280, 390, 320; en at 390 with reduced motion)
- `PASS: 1563 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Not registered. Not independently reviewed. Nilsson and Pelger 1994 and Buri 1956 were not read in full; see Sources.

## Status 2026-12-23 (reviewer)
READY. This status replaces the writer's last line: Buri's counts were checked against the printed facsimile and its totals, and the drift chain was recalculated separately (best fit 24 copies; 43 of 104 bottles down to one variant, against 38.9 expected at 24 copies and 24.3 at 32).
- `1320/1320 model checks passed`
- `OK biology/ecology/how-evolution-works: outputs match the sources`
- `165/165 browser checks passed`
- `PASS: 1563 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Still open: the full text of Nilsson and Pelger 1994, Buri 1956 and Lederberg 1952 was not opened; Lewontin 1972 is cited from general knowledge; the apple fly, elephant seal, Hawaiian bat, vitamin C, cave fish and tapeworm items rest on Wikipedia or summaries.

Verified-By: Claude Code (claude-opus-5-6), a separate session from the writer: independent review of claims, sources, models, both languages, graph names, browser tests and screenshots

## Status 2026-12-23 (registrar)

Registered as biology/ecology, stage senior. All 9 proposed edges added after checking each against its chapter; natural-selection > genetic-drift sits in
the lesson's own fragment and cites its step 4. The registry proposal is done: the live concept natural-selection is now titled 自然选择 / Natural
selection, has the seven aliases, and keeps its id, page and #step2; genetic-drift alone owns 遗传漂变 / genetic drift.
Search: the tag 遗传 / Genetics became 物种形成 / Speciation (it took "genetics" away from genetics-probability), the tag 演化 / Evolution of why-we-age
became 演化生物学 / Evolutionary Biology, and the aliases 突变, mutation and theory of evolution were added.
Back-links added on natural-selection (step 4), genetics-probability (step 0), meiosis (step 2), dna-replication (step 4), why-we-age (ch3) and
random-walks (ch2).
