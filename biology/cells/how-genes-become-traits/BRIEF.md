# How Genes Become Traits: brief

Slug `how-genes-become-traits`, `biology/cells/how-genes-become-traits/`, gap direction G7. Reader: senior secondary and curious adults. Question: every cell has nearly the same DNA, so why do cells and people differ, and why is there no single height gene?

## Chapters
| # | Anchor | Topic | Lab or figure |
|---|---|---|---|
| 1 | ch1 | DNA to RNA to protein to trait, *HBB* by hand, the sickle letter | lab 1; Figure 1 |
| 2 | ch2 | Gene expression; Dolly; calico cats | Figure 2 |
| 3 | ch3 | Switches, lactase, memory from two genes | lab 2; Figure 3 |
| 4 | ch4 | One-gene traits and the wrong school examples; epistasis | Figure 4 |
| 5 | ch5 | Many small effects make a bell curve; families | lab 3 |
| 6 | ch6 | Genome-wide association studies | lab 4; Figure 5 |
| 7 | ch7 | Heritability: definition, four misreadings, estimates | lab 5; Figures 6, 7 |
| 8 | ch8 | Environment and epigenetics | Figure 8 |
| 9 | ch9 | Risk scores, transfer between ancestries, consumer tests | lab 6; Figure 9 |
| 10 | ch10 | Frontier, end of 2026 | |
| 11 | ch11 | Five questions for a headline | |

## Models and the settings that are mine
- ch1: codon table (NCBI table 1) on the first 27 coding letters of NM_000518.5. No own settings.
- ch3: the two equations of Gardner et al. 2000. Mine: equal sides, strengths, signal times, signals that fully disable a repressor. The 39 µM in the text uses the paper's own parameters.
- ch5: exact binomial plus bell-shaped environment. Mine: equal effects, versions at 50%, mean 170 cm, SD 6.5 cm.
- ch6: test value at each place is normal around √(N × share explained). Mine: 10,000 independent places, 400 real, 40% in total, effect sizes, the 5 in a million default bar.
- ch7: added variances. Mine: 5.8, 1.5 and 2.5 cm, the +10 cm and the +0.05 similarity.
- ch9: liability threshold model. One number is fitted (11.1% in the top hundredth at 3.0% prevalence); the others are predictions. Fitting the bottom hundredth (0.8%) instead gives 3.4% explained and 7.9% at the top, so no single setting fits both ends; the page says so.

## Independent checks in tests/models.cjs
Codon table retyped by amino acid; the whole *HBB* coding sequence against the protein in the NCBI record; printed normal-curve values; Gardner's measured 40 µM; resting states counted by crossings, not integration; signal length by a separate Euler run; all genotypes listed for 1 to 4 genes; regressions on simulated genotypes for study power; twins and parents built from 60 separate genes; random people and the Wray et al. 2010 equation for the score; Khera et al. medians.

## Sources
PMC n = https://pmc.ncbi.nlm.nih.gov/articles/PMCn/ ; PMID n = https://pubmed.ncbi.nlm.nih.gov/n/ . Texts were read through the Europe PMC and NCBI interfaces.

| Used for | Source | Read |
|---|---|---|
| ch1 code table | https://ftp.ncbi.nih.gov/entrez/misc/data/gc.prt | opened, table 1 |
| ch1 *HBB* letters and protein | https://www.ncbi.nlm.nih.gov/nuccore/NM_000518.5 (fetched through NCBI efetch) | opened |
| ch1 sickle cell: 60/40, low oxygen, malaria | https://www.nhlbi.nih.gov/health/sickle-cell-disease/causes | opened |
| ch1 sickle cell | https://medlineplus.gov/genetics/condition/sickle-cell-disease/ | opened |
| ch2 definition of gene expression | https://www.genome.gov/genetics-glossary/Gene-Expression | opened |
| ch2 haemoglobin above 60% of blood RNA | Melé 2015, PMC4547472 | opened |
| ch2 20,162 genes; 3,150 enriched, four-fold | https://v23.proteinatlas.org/humanproteome/tissue/tissue+specific | counts and definition; partly through a search extract |
| ch2 Dolly | Wilmut 1997, PMID 9039911 | abstract |
| ch2 orange cats, 5,000 letters | Kaelin 2025, PMC12187551; Toh 2025, PMID 40378840 | abstracts |
| ch3 lactose genes | https://en.wikipedia.org/wiki/Lac_operon | opened; secondary |
| ch3 Jacob and Monod 1961 | not opened | named only; Nobel site refused access |
| ch3 lactase, 14,000 letters | Enattah 2002, PMID 11788828 | abstract |
| ch3 toggle switch | Gardner 2000, https://sites.ecse.rpi.edu/~agung/ese680files/gardner00.pdf | in full |
| ch3 therapy, 29 of 30 | Frangoul 2024, PMID 38661449 | abstract |
| ch3 approval | https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease | opened |
| ch4 earwax | Yoshiura 2006, PMID 16444273 | abstract |
| ch4 6,800 conditions | OMIM 2021, PMC8596664 | opened |
| ch4 tongue rolling 48/140 (Komai 1951), 7/33 (Matlock 1952) | https://geneticmyths.com/mythtongueroll.html | opened; the surveys themselves (Komai, J Hered 42:293; Matlock, J Hered 43:24) not reachable, second-hand |
| ch4 earlobes | https://geneticmyths.com/mythearlobe.html ; Shaffer 2017, PMC5812923 | opened; abstract |
| ch4 eye colour 26/223, 61 regions | Helene M. Boas 1918, Am J Phys Anthropol 2:15-20, original read in https://archive.org/details/americanjourna2a03wistuoft (12% brown in blue × blue; possible observation error stated on p. 19) ; Simcoe 2021, PMC7946369 | opened; abstract |
| ch4 Labradors | Schmutz 2002, PMID 12140685; https://en.wikipedia.org/wiki/Labrador_Retriever_coat_colour_genetics | abstract; opened |
| ch5 Fisher 1918 | through Visscher 2006, PMC1413498 | abstract; Fisher not read |
| ch5, ch7 twins, SD, 69–84% and 53–78% | Jelenkovic 2016, PMC5156525 | abstract and parts |
| ch6 the 5 in 100 million bar | Pe'er 2008, PMID 18348202 | abstract |
| ch6, ch7, ch9 12,111 places, 40%, 10–20% | Yengo 2022, PMC9605867 | abstract and parts |
| ch6, ch11 *FTO* | Frayling 2007, PMC2646098; Claussnitzer 2015, PMC4959911 | abstracts |
| ch6 chopsticks | Hamer and Sirota 2000, PMID 10673763 | abstract |
| ch6 siblings | Howe 2022, PMC9110300 | abstract |
| ch7 definition | Visscher 2008, PMID 18319743; https://medlineplus.gov/genetics/understanding/inheritance/heritability/ | abstract; opened |
| ch7 phenylketonuria | https://medlineplus.gov/genetics/condition/phenylketonuria/ | opened |
| ch7 South Korean women | NCD-RisC 2016, PMC4961475 | abstract |
| ch7 Iceland 55% | Young 2018, PMC6130754 | abstract |
| ch7 71% and 88% | Wainschtein 2025, PMC12851931 | abstract and parts; author correction of 2026-12-08 (doi 10.1038/s41586-026-11508-1) read by the reviewer: only Extended Data Fig. 2b was redrawn, to match the main text and tables; Table 1 has 0.882 and 0.709 |
| ch8 Siamese cat | Lyons 2005, PMID 15771720 | abstract |
| ch8 honeybees | Kucharski 2008, PMID 18339900 | abstract |
| ch8 Dutch famine | Heijmans 2008, PMC2579375 | abstract |
| ch8 marks wiped | Guo 2014, PMID 25079557 | abstract |
| ch8 inheritance in humans | Horsthemke 2018, PMC6065375 | parts |
| ch9 coronary score | Khera 2018, PMC6128408 | parts |
| ch9 transfer between ancestries | Martin 2019, PMC6563838 | parts |
| ch9 genetic distance | Ding 2023, PMC10284707 | abstract |
| ch9 40% false alarms | Tandy-Connor 2018, PMC6301953 | abstract |
| ch9 meaning of a score | https://www.genome.gov/Health/Genomics-and-Medicine/Polygenic-risk-scores | opened |
| ch9 test only | Wray 2010, PMC2829056 | abstract |
| ch10 | Boyle 2017, PMC5536862; Avsec 2026, PMC12851941; Musunuru 2025, PMC12713542 | abstracts |

## Concepts
cell-differentiation-same-genome #ch2 · gene-regulation-switch #ch3 · polygenic-trait-bell-curve #ch5 · genome-wide-association #ch6 · heritability #ch7 · polygenic-score-limits #ch9 · genotype-phenotype-frontier #ch10

Aliases left to their owners: "gene expression", "transcription", "central dogma" (`dna-replication`); "genotype and phenotype" (`mendelian-inheritance`); "sickle cell protein" (`protein-folding-hp`); "Falconer's formula" (`temperament-goodness-of-fit`, why-children-melt-down#ch6, same formula and assumptions, linked from ch7). No live concept covers heritability itself. "Gene expression" is in this page's title, so the registrar may want to move or share that alias. The planned page `what-tests-measure` is also down for `heritability`: decide which page owns the id before registering either.

## Proposed edges (from > to : type, chapter)
- dna-replication > gene-regulation-switch : prerequisite, ch3
- dna-replication > cell-differentiation-same-genome : prerequisite, ch2
- gene-regulation-switch > cell-differentiation-same-genome : related, ch2 and ch3
- mendelian-inheritance > polygenic-trait-bell-curve : prerequisite, ch5
- binomial-normal > polygenic-trait-bell-curve : prerequisite, ch5
- meiosis > polygenic-trait-bell-curve : related, ch5 (children of one couple)
- multiple-comparisons > genome-wide-association : prerequisite, ch6
- polygenic-trait-bell-curve > genome-wide-association : prerequisite, ch6
- polygenic-trait-bell-curve > heritability : prerequisite, ch7
- genome-wide-association > polygenic-score-limits : prerequisite, ch9
- heritability > genotype-phenotype-frontier : related, ch10
- heritability > temperament-goodness-of-fit : related, ch7

## Pages that should link back
dna-replication (ch1 to ch3) · genetics-probability (ch4, ch5) · meiosis (ch5) · binomial-normal (ch5) · numbers-lie (ch6) · how-we-know-what-causes-what (ch6) · why-children-melt-down (ch7). why-weight-is-hard-to-lose and what-makes-people-happy also explain heritability in a sentence, in agreement with ch7.

`how-evolution-works` was not live when this was written. Chapter 7 names it in plain words; when it is live, link that phrase in both languages.

## Status 2026-12-23 (writer)
Final run, after the last edit to the page:
- `211/211 model checks passed`
- `OK biology/cells/how-genes-become-traits: outputs match the sources`
- `309/309 browser checks passed` (zh and en at 1280, 390, 320; both at 390 with reduced motion)
- `PASS: 1026 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Not registered. Not independently reviewed. Many sources were read only as abstracts (see Sources). The author correction to Wainschtein et al. (PMID 43155133) has no abstract and was not read; the 71% and 88% in chapter 7 and Figure 7 depend on that paper.

## Status 2026-12-23 (reviewer)
Verdict: READY. Independent recalculation (own Python, no shared code) of every lab agrees with the page. Changes, zh and en together:
- ch1: disease also arises with one sickle copy plus another *HBB* change; severity varies.
- ch4: eye-colour records traced to the original (Helene M. Boas 1918) and reworded, with its own caution. Tongue-rolling figures remain second-hand and are labelled so.
- ch6: the lab's default bar is explained (0.05 over 10,000 tests).
- ch7: the author correction was read; 71% and 88% stand. The two different 88% figures are separated, the causes of the gap are worded as possibilities, and the slope definition has its condition.
- ch8: zh and en agree on the famine result; its limits are stated.
- ch9: the fit is labelled in the lab; a second fit shows that no single accuracy fits both ends (new bindings and tests); what a single-gene result can and cannot say.

Final run: `221/221 model checks passed` · `309/309 browser checks passed` · `PASS: 1026 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Registrar: move the alias "gene expression" from `dna-replication` to `cell-differentiation-same-genome` (#ch2); keep `heritability` here (#ch7) and let `what-tests-measure` link to it. Planned id `epistasis-gene-interaction` was not made; epistasis is explained in ch4. The eye-colour and tongue-rolling aliases sit on a #ch5 concept although the text is in #ch4. Link the plain-words mention of the evolution essay in ch7 when that page is live.

Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable), independent review: sources, models, zh/en parity, browser and canvas checks

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. One sentence on genetic tests says what the page cannot answer.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
