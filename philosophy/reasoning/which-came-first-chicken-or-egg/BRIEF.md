# BRIEF · philosophy/reasoning/which-came-first-chicken-or-egg

先有鸡还是先有蛋？科学怎么回答 / Which Came First, the Chicken or the Egg? The Scientific Answer. Brief: number 3 in
kg-1222/round-5/BRIEFS-01-12.md. Written by Claude Code (claude-opus-5-6), 2026-12-24.

Question: 两个相反的答案，怎么会都对？ Answer: eggs are hundreds of millions of years older than chickens. For "chicken egg" the order depends on
the meaning: an egg that hatches a chicken came before chickens, an egg laid by a chicken came after. Moving the line that defines
"chicken" changes which bird is first and never the order. There was no single first chicken.

Chapters: 1 why it is hard · 2 how much older eggs are · 3 two meanings of "chicken egg" · 4 was there a first chicken · 5 vagueness ·
6 where chickens came from · 7 the 2010 eggshell-protein story · 8 circles that feed themselves · 9 other chicken-and-egg problems ·
10 frontier, December 2026 · 11 answering a child.

## For the registrar

- Category `philosophy` and subtopic `reasoning` exist. Stage `senior`. `page.json` has no status.
- `figures/dg-*.html` come from `tools/diagrams.cjs`, `figures/ch*-model.html` from `tools/labs.cjs`.
- ch8 links to `is-time-travel-possible#ch10` (live since release 25; link added in review). The old registry in `repo` does not know that page, so build and check in a clone of reg-repo or a newer one.
- No link to any of the six held pages.
- No concept id below was taken in the clone on 2026-12-24.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| chicken-or-egg > definition-dependent-answer | foundation | ch2, ch3: once "any egg" is answered, the meaning decides |
| definition-dependent-answer > no-first-member | foundation | ch3, ch4 |
| sorites-vagueness > no-first-member | foundation | ch5: the three theories applied to chickens |
| natural selection (natural-selection#step2) > no-first-member | connection | ch4: slightly more young for some birds; its lab follows one variant, this one a population and a line |
| speciation-reproductive-isolation > no-first-member | connection | ch4, ch5: species boundaries are vague |
| genetic-drift > no-first-member | connection | ch4: a population also shifts by luck |
| no-first-member > chicken-domestication | connection | ch6: gene flow, no single line of descent |
| domestication-syndrome > chicken-domestication | connection | ch5, ch6: traits arrive at different times |
| bootstrap-paradox > circular-dependence | connection | ch8: told apart, with a link |
| chicken-domestication > chicken-origin-frontier | foundation | ch10 |

### Pages that should link back here

- why-achilles-catches-the-tortoise ch6 (the heap) → #ch5
- how-evolution-works ch5 (species) → #ch4
- how-arguments-work ch9 (equivocation) → #ch3
- why-farming-began ch5 (domestication) → #ch6
- why-a-few-firms-win ch7 (two-sided platforms) → #ch8
- is-time-travel-possible ch10 (causal loops) → #ch8

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check |
|---|---|---|---|
| 2 | One ruler for eggs and chickens | one age divided by another; axis to scale, gold line at least 2 px and labelled so | every chicken date from 3,000 to 13,000 against every egg; units recomputed |
| 3 | Change the meaning or move the line | index arithmetic on a row of birds and eggs | births written out in order and searched, for every line and every width; "laid by and hatching" checked too |
| 4 | A hundred birds, 600 generations | mean of two parents plus a random part, slightly more young for higher scores; fixed seeds | crossings recounted from the birds; average drift over 40 histories against the selection strength, and against zero without selection |
| 7 | When did a gene appear | one origin, losses allowed | all 729 settings, by the smallest group that holds every animal with the gene |
| 8 | Two things that feed each other | Runge-Kutta, end point from a formula | small Euler steps to a late time |

Limits stated beside each lab. Ch3 follows one line of mothers and assumes "chicken" is about inheritance. Ch4 uses one number for thousands of
differences; the speed, flock size and line are mine. Ch7 gives order only, no ages, and a relative is not the same as the same job. Ch8 has invented
rates and no threshold. No mutation-per-chick figure was found, so none is given.

## Sources (claim → where read)

"Full" means the text was opened in full; "summary" means the abstract only.

| Claim | Source |
|---|---|
| Plutarch's dinner, Sylla, Firmus, Senecio | *Symposiacs* II.3, T. Creech, ed. W. W. Goodwin, 1874, https://cts.perseids.org/read/greekLit/tlg0007/tlg112/perseus-eng2/2.3.1-2.3.3 |
| Aristotle on seed and complete being (no hen in it) | *Metaphysics* XII.7, W. D. Ross, http://classics.mit.edu/Aristotle/metaphysics.12.xii.html; IX.8, http://classics.mit.edu/Aristotle/metaphysics.9.ix.html |
| 然則物無先後乎 | https://zh.wikisource.org/wiki/列子/湯問篇; date of the text: https://iep.utm.edu/liezi/ |
| 卵有毛; Sima Biao: 雞伏鵠卵，卵不為雞，則生類於鵠也 | https://zh.wikisource.org/wiki/莊子/天下; https://zh.wikisource.org/wiki/經典釋文_(四庫全書本)/卷28 |
| Animals originated in the Cryogenian (more than 635 million years ago) | dos Reis et al. 2015, doi 10.1016/j.cub.2015.09.066 (summary) |
| Sponges make egg cells | *Sci Rep* 2022, doi 10.1038/s41598-022-10058-6 (summary) |
| Amniote tracks; median 319, range 308.5 to 334.7 million years; at least 35 to 40 million years earlier | Long et al. 2025, https://pmc.ncbi.nlm.nih.gov/articles/PMC12119326/ (full) |
| Embryo retention, perhaps live birth, in the first amniotes; possible bias | Jiang et al. 2023, https://pmc.ncbi.nlm.nih.gov/articles/PMC10333127/ (full) |
| Oldest amniote eggs, Sinemurian | Stein et al. 2019, https://pmc.ncbi.nlm.nih.gov/articles/PMC6418122/ (full) |
| Fertilisation first, about 20 hours in the shell gland | https://ohioline.osu.edu/factsheet/vme-0021 |
| 2006 panel; "does not make sense to talk about the first chicken" | M. Moyer, *Scientific American* 2009, https://www.scientificamerican.com/article/egg/; the two proto-chickens: https://www.science.org.au/curious/earth-environment/which-came-first-chicken-or-egg |
| Surrogate chickens | Ballantyne et al. 2021, doi 10.1038/s41467-020-20812-x (summary) |
| Boundaries between species are vague | https://plato.stanford.edu/entries/species/ |
| TSHR and yellow skin, last 500 years; TSHR selected from about 1,100 years ago | Girdland Flink et al. 2014, doi 10.1073/pnas.1308939110 (summary); Loog et al. 2017, doi 10.1093/molbev/msx142 (summary) |
| Ban Non Wat 1650 to 1250 BCE; "domestic status remains unresolved"; pheasants; Indus; split 12,800 to 6,200 as an upper bound; 600 sites, 89 countries | Peters et al. 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC9214543/ (full) |
| 863 genomes, *spadiceus* | Wang et al. 2020, doi 10.1038/s41422-020-0349-y (summary) |
| 23 bones, 5 as expected, 4 modern; Europe not before the first millennium BCE; exotica before food | Best et al. 2022, https://doi.org/10.15184/aqy.2021.90 (full) |
| 8,093 against about 81,000 years in one paper | Lawal et al. 2020, https://pmc.ncbi.nlm.nih.gov/articles/PMC7014787/ (full) |
| Northern China, about 10,000 years ago; the authors stand by it | Xiang et al. 2014, doi 10.1073/pnas.1411882111 (summary); reply 2015, "Reply to Peters et al.: Further discussions confirm early Holocene chicken domestication in northern China", doi 10.1073/pnas.1503956112 (title only); criticism in Peters 2022 and Eda 2021 |
| No criteria by shape alone in Southeast Asia; DNA preservation | Eda 2021, https://pmc.ncbi.nlm.nih.gov/articles/PMC8214436/ (full) |
| Yellow skin from grey junglefowl | Eriksson et al. 2008, doi 10.1371/journal.pgen.1000010 (summary) |
| Yunnan sites left out (Caiyuanzi 2475 to 2205 BC, Dadunzi 2194 to 1170 BC) | Peng, Han and Zhang 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC9636945/ (full) |
| Reply: neither meets the criteria; the Thai date is "a minimum bound"; "Earlier chicken remains will certainly be identified" | Peters et al. 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC9636978/ (full) |
| Thai evidence still the clearest; none of these bones directly dated; shape cannot separate chicken from red junglefowl there | Dong et al. 2026, doi 10.3390/ani16223656, PMC13799151 (relevant sections) |
| Gradient of chicken genes in Singapore | Wu et al. 2020, doi 10.1111/eva.13023 (summary) |
| OC-17 study | Freeman et al. 2010, doi 10.1002/anie.201000679: paper NOT read (closed, no repository copy); the journal's short summary read through OpenAlex; Warwick release, https://www.sciencedaily.com/releases/2010/07/100709083751.htm; quotations, a Sun report carried by https://www.foxnews.com/science/chicken-and-egg-mystery-finally-cracked.amp |
| Relatives of OC-17 in other birds and reptiles; none yet found in crocodile shell | Le Roy et al. 2021, https://pmc.ncbi.nlm.nih.gov/articles/PMC8144736/ (full) |
| Ribosome's active site is RNA; RNA world | Nissen et al. 2000, doi 10.1126/science.289.5481.920; Higgs and Lehman 2015, doi 10.1038/nrg3841 (summaries) |
| Open-source success called a chicken-and-egg problem | Schweik and English 2007, second-hand from why-projects-run-late ch8, which cites it |
| Electric cars and chargers, 353 metropolitan areas | Li et al. 2017, https://ideas.repec.org/a/ucp/jaerec/doi10.1086-689702.html (summary) |

Conflicts given in the text: the Ban Non Wat paper against itself (summary and main text); northern China; two dates in Lawal; the Yunnan sites against
2022. Not opened, so not used: Sorensen 1992 and Teichmann 1991 in *Mind* on this riddle. The argument in ch3 and ch5 is made on the page.

## Checks (final build, in a clone of reg-repo)

- `built …: 390 keys/lang, 11 chapters, 15 refs, 0 backlinking pages, 9 related, 21 bound numbers`; one warning, that the draft is not registered
- `--check`: `OK …: outputs match the sources`
- `tests/models.cjs`: `5087/5087 model checks passed`
- `tests/browser.cjs`: `508/508 browser checks passed` (zh and en at 1280, 390, 320; reduced motion at 390)
- canvas sweep: `PASS: 744 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- every diagram and lab looked at by eye at 320 px in both languages, labs also in switched states

Status 2026-12-24 (writer): complete in both languages; not registered, not reviewed.

Status 2026-12-24 (reviewer): READY. Changed in review: the assumption that being a chicken is settled in the egg now stands where ch3 makes its claim;
germ-line and body-cell mutations told apart (ch4); the Yunnan letter, its reply and the November 2026 review added (ch6 sources, ch10);
OC-17 summary read and The Sun named (ch7); the ch7 opening state labelled as a supposition; an unsupported sentence about the eggshell review replaced;
ch8 linked to is-time-travel-possible#ch10; one model test added (the first bird's lead). Not read: the OC-17 paper itself. Macrobius left out: no translation opened.
Verified-By: Claude Code (claude-opus-5-6), independent review: cold read of both languages, sources above, own simulation of ch4 and re-derivation of ch2 and ch8, build check, model and browser tests, canvas sweep, every figure and lab at 320 px. No human expert.
