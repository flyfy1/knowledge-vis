# BRIEF · history/evidence/how-carbon-dating-works

碳 14 测年法的原理：能测多老，误差有多大 / How Does Carbon Dating Work, and How Accurate Is It?
Brief R11 of kg-1222/round-3/PLAN.md; rules in kg-1222/round-3/WRITER-TASK.md and kg-1222/WRITER.md. Written by Claude Code (claude-opus-5-6), 2026-12-24.

**Q.** 一截木头怎么说出自己死了多少年？ How can a piece of wood tell how long it has been dead?

**Differs.** how-a-reactor-stays-critical#ch1 owns decay and half-life; how-rocks-form#ch7–ch9 owns layers and the dating of rocks (the alias "radiometric dating" stays there);
what-standard-deviation-means and statistical-inference own errors and intervals; bayes-updating owns Bayes. This page owns the radiocarbon clock, its calibration and its ways of failing.

**Ch.** 1 death stops the clock, what can be dated · 2 where carbon-14 comes from · 3 counting, the three half-lives, BP · 4 why calibrate, tree rings · 5 one age, several ranges; 95% ·
6 samples in order; Xia–Shang–Zhou, oracle bones, AD 1021 · 7 reservoir effect, Repton · 8 contamination; the Shroud · 9 no dinosaurs, 50,000 years, other clocks, Liangzhu ·
10 coal, bombs, frontier · 11 reading "1200 ± 40 BC".
Two chapters of the plan ("why not the real year" and "tree rings") are one here; the ordered samples got a chapter of their own.

**Agrees with.** how-rocks-form ch8: "about 5,700 years" and "cannot date dinosaurs or granite"; how-ocean-currents-work: deep North Pacific 1,200–1,500 years; why-farming-began: "the answer is always a range".
The 95% is a probability statement about the year (posterior, equal prior on years), not the long-run success rate of statistical-inference step 4; ch5 says so and links there.

**Search.** how does carbon dating work and is it accurate · does carbon dating work on dinosaur bones / on rocks · 碳14测年法原理 · 碳14测年误差有多大 · 碳14测年法能测的最大年限是多少. These whole questions belong to the page, not to a concept.

## IntCal20: licence and changes

`curve.js` holds all 9,501 rows of https://intcal.org/curves/intcal20.14c (calendar age, radiocarbon age, error), values unaltered, ages stored as differences; 55 kB, 11 kB compressed.
Source: Reimer and others 2020, https://doi.org/10.1017/RDC.2020.41, published under CC BY 4.0 (stated on its first page). Named, with the changes, in curve.js, the footer (with links to the paper and the licence) and page.json.
The first draft used 1,901 rows. The review found that this moved the middle range of the Iceman by 9 years and changed the number of ranges in 161 of 1,443 trial dates, so the full table went in.
The bomb curve of Hua and others 2022 showed no open licence, so it is NOT embedded; Figure 10 is a sketch through four values from Graven and others 2020.

## Labs

| Lab | Model | Checked against | Own settings, limits |
|---|---|---|---|
| ch3 count | carbon-14 atoms left, seeded counting error, blank, both half-lives | 13.6 decays per minute per gram (Libby: about 14); ±2 errors covers the truth in over 92% of 400 runs | 1 atom caught in 100, 7 days, 0.2% floor, 0.2% blank ± 30%; constant air (said by ch4) |
| ch5 calibration | posterior on a 1-year grid, curve error added, highest-density ranges | 22 published OxCal 4.4 / IntCal20 dates, six on the Hallstatt plateau, outer 95.4% ends within 5 years; one 68.2% range | ranges under 5 years apart joined, pieces under 0.5% not listed; flat prior |
| ch6 order | same likelihoods; order by forward–backward sums; rings by one shared shift | rejection sampling (60,000 draws); direct search; coverage over 120 seeded sets | true years set by the page; no boundaries, so order alone pushes close samples apart: 95% ranges hold the truth about 95% of the time at 5 × 25 years but only 70% at 8 × 5; when the true years are drawn from the prior itself the figure is 95%, so the prior is the reason (tested, said in text and lab) |
| ch7 water food | mixing by atoms, then calibration with the shifted curve | Repton grave 529: AD 670 end within 10 years; 873 outside before, inside after | diet and reservoir age taken as exact; year fixed at 873 |
| ch8 contamination | mixing by atoms | Taylor & Southon 2012: 50,000 + 1% → about 35,000; 1% dead → about 80; 1,000-year row of their table | bomb carbon = 1.5 × normal |

## Sources (F read in full or the parts used, A abstract only; most A items were read through Crossref or Europe PMC)

| Claim | Source | Read |
|---|---|---|
| calibration curve, tree rings to 13,900, Hallstatt 800–400 BC, Thera, AD 774 event | Reimer and others 2020, https://doi.org/10.1017/RDC.2020.41 | F (parts) |
| marine reservoir 400 to over 1,000 | Heaton and others 2020, Marine20, https://doi.org/10.1017/RDC.2020.68 | F (parts) |
| production, Sun, magnetic field, 55,000-year limit | Heaton and others 2021, Science 374 eabd7096, https://doi.org/10.1126/science.abd7096 | F (parts) |
| de Vries 1958, Ferguson, Suess, Clark, later oak | Reimer 2022, https://doi.org/10.1017/RDC.2021.62 | F (parts) |
| bends confirmed 1979 | de Jong and others 1979, https://doi.org/10.1038/280048a0 | A |
| 5568, 1950, −25‰, ±1 SD | Stuiver & Polach 1977, https://doi.org/10.1017/S0033822200003672 | F |
| 5,730 ± 40 | Godwin 1962, https://doi.org/10.1038/195984a0 | A (preview) |
| 5,700 ± 30 | Kutschera 2019, https://doi.org/10.1017/RDC.2019.26 | A |
| what can be dated, why the old half-life does no harm | Oxford unit, https://c14.arch.ox.ac.uk/dating.html and https://radiocarbon.arch.ox.ac.uk/methods | F |
| one in a trillion, fossil carbon dead | NOSAMS, https://www2.whoi.edu/site/nosams/what-is-radiocarbon/ | F |
| Korff, Anderson, Grosse, Arnold, known ages, iron shield, "first shock" | Libby 1960, https://www.nobelprize.org/uploads/2018/06/libby-lecture.pdf | F |
| sewage and petroleum methane | Anderson and others 1947, Phys. Rev. 72, 931, https://doi.org/10.1103/PhysRev.72.931 | A |
| calibration test dates | Vijande-Vila and others 2026, https://doi.org/10.1371/journal.pone.0359220; Alessandri and others 2026, https://doi.org/10.1371/journal.pone.0351625; Belcastro and others 2021, https://doi.org/10.1371/journal.pone.0247306; Casas del Turuñuelo 2023, https://doi.org/10.1371/journal.pone.0293654 | F (tables) |
| Ötzi | Bonani and others 1994, https://doi.org/10.1017/S0033822200040534; Rom and others 1999, https://doi.org/10.1017/S0033822200019536 | A |
| oracle bones, 44 proposals, Fengxi 1060–1000 BC, 1046 BC | Liu Kexin and others 2020, https://doi.org/10.1017/RDC.2020.90 | F (parts) |
| project: 200 experts, 841 BC, criticism | Yun Kuen Lee 2002, https://hdl.handle.net/10125/17161 | A |
| project: criticism of the reign dates; Li Xueqin 2002 as quoted there | Shaughnessy 2023, https://doi.org/10.1017/eac.2024.2 | F (parts) |
| AD 1021 | Kuitems and others 2021, https://doi.org/10.1038/s41586-021-03972-8 | F |
| Repton | Jarman and others 2018, https://doi.org/10.15184/aqy.2017.196 | F (parts) |
| hard water | Philippsen 2013, https://doi.org/10.1186/2050-7445-1-24; Keith & Anderson 1963, https://doi.org/10.1126/science.141.3581.634 | A |
| contamination sums | Taylor & Southon 2012, https://doi.org/10.1017/S0033822200047615 | F (parts) |
| Shroud, measurements | Damon and others 1989, https://doi.org/10.1038/337611a0, read at https://www.shroud.com/nature.htm | F |
| Shroud, reanalysis | Casabianca and others 2019, https://doi.org/10.1111/arcm.12467 | A |
| Shroud, kept fragments | Freer-Waters & Jull 2010, https://doi.org/10.1017/S0033822200056277 (A); 2026, https://doi.org/10.1038/s40494-026-02530-7 (F) | A, F |
| Shroud, X-ray ageing of one thread | De Caro and others 2022, https://doi.org/10.3390/heritage5020047 | A |
| Shroud, answer to the 2026 paper | British Society for the Turin Shroud, post of 22 April 2026, reprinted in https://shroud.com/pdfs/The%20Shroud%20on%20the%20Internet%20-%20Spring%202026.pdf | F (that item) |
| carbon-14 in dinosaur bone | Saitta and others 2019, https://doi.org/10.7554/eLife.46205 | F (parts) |
| Liangzhu | Liu Bin and others 2017, https://doi.org/10.1073/pnas.1710516114 (A); Zhang Haiwei and others 2021, https://doi.org/10.1126/sciadv.abi9275 (F, parts) | A, F |
| luminescence: last light or heat; from a year to several hundred thousand years | Rhodes 2011, https://doi.org/10.1146/annurev-earth-040610-133425 (range); Murray and others 2021, https://doi.org/10.1038/s43586-021-00068-5 (principle) | A |
| uranium series: thorium/uranium ratio; limit about 600,000 | Broecker & Thurber 1965, https://doi.org/10.1126/science.149.3679.58 (A); Pollard and others 2025, https://doi.org/10.5194/gchron-7-335-2025 (F, parts) | A, F |
| Black Death gravestones, deep-water age, 66 million years | live pages what-the-black-death-changed, how-ocean-currents-work, how-rocks-form | own site |
| Spanish cave paintings and reply | Hoffmann and others 2018, https://doi.org/10.1126/science.aap7778; Slimak and others 2018, https://doi.org/10.1126/science.aau1371; reply aau1736 | A |
| bomb peak years | Hua and others 2022, https://doi.org/10.1017/RDC.2021.95 | F (parts) |
| air at 1850, 1950, 1964–65, 2015 (the 15‰ is the global mean of 2015, caption of Figure 2; this page said 2018 until 24 December 2026); −230‰ by 2100 | Graven and others 2020, https://doi.org/10.1029/2019GB006170 (author copy, https://pure.iiasa.ac.at/id/eprint/16895/) | F (parts) |
| −250‰ equals over 2,000 years (test only) | Graven 2015, https://doi.org/10.1073/pnas.1504467112 | A |
| air at the Jungfraujoch, below the standard since 2020 | Laemmel and others, EGUsphere preprint 2026-265, Table 2 | F (table, read by the reviewer of how-fake-paintings-are-caught) |
| teeth | Spalding and others 2005, https://doi.org/10.1038/437333a | F (preprint) |
| heart cells | Bergmann and others 2009, https://doi.org/10.1126/science.1164680 | A |
| next curves | Heaton and others 2026, https://doi.org/10.1098/rsta.2025.0265 | A |

Everyday pictures, the museum label, "ask first" list and the sums marked "Calculated" are this page's own.

## Proposed edges

- `radiocarbon-exchange-clock` > `radioactive-decay-half-life` : requires (ch3)
- `radiocarbon-exchange-clock` > `carbon-cycle` : seeAlso (ch2)
- `radiocarbon-calibration` > `radiocarbon-exchange-clock` : requires (ch4)
- `radiocarbon-calibration` > `bayes` : seeAlso (ch5)
- `calibration-plateau-ambiguity` > `radiocarbon-calibration` : requires (ch5)
- `reservoir-effect` > `radiocarbon-exchange-clock` : requires (ch7)
- `carbon-contamination-limit` > `exponents-logarithms` : seeAlso (ch8)
- `carbon-contamination-limit` > `radiometric-dating-uranium-lead` : contrasts or seeAlso (ch9)
- `radiocarbon-exchange-clock` > `stratigraphy-relative-age` : seeAlso (ch1)
- `bomb-carbon-pulse` > `radiocarbon-exchange-clock` : requires (ch10)
- `radiocarbon-frontier` > `independent-errors-in-quadrature` : seeAlso (ch11)
- `radiocarbon-frontier` > `glottochronology` : seeAlso (ch11)

Pages that should link back: why-farming-began (calibration → ch4), how-ocean-currents-work (age of deep water → ch7), how-rocks-form (ch8 → ch9 here), how-a-reactor-stays-critical (ch1 → ch3 here),
what-killed-the-dinosaurs (→ ch9), what-standard-deviation-means (ch9 → ch5 here). how-the-pyramids-were-built will depend on ch5 and ch6.

## For the registrar

New subtopic, approved in the plan: `history/evidence`, 史料与断代 / Evidence and Dating, to be added after `technology` in `pages.config.js`. The id `evidence` also exists under `health` (Medical Evidence); the build accepts this.

## Status 2026-12-24 (writer)

Checks on the final build (scratch clone, port 19046; 1280, 390 and 320 px, zh and en, reduced motion):

- `OK history/evidence/how-carbon-dating-works: outputs match the sources` (with one WARN: draft, not registered yet)
- `229/229 model checks passed` (includes 18 published OxCal/IntCal20 dates within 10 years)
- `332/332 browser checks passed`
- `PASS: 899 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

For the reviewer:

- Read the Shroud section (ch8) for tone and for the 2026 paper's caveat; read the critics of the Xia–Shang–Zhou project (ch6).
- Rows marked A in the source table were read as abstracts only. The luminescence range was seen only in a search excerpt.
- ch5: the 95% is a posterior statement with an equal prior on years; it is set beside the confidence interval of statistical-inference.
- ch6: order alone covers the truth only about 70% of the time for eight samples 5 years apart; the page says so.
- The curve was a reduced IntCal20 table (1,901 of 9,501 rows) at this stage.
- Against the plan: its chapters 4 and 5 were merged and a chapter on ordered samples was added.

## Status 2026-12-24 (reviewer)

Verdict: READY.

Changed: full IntCal20 table in place of the reduced one; fractionation and the three conventions behind a radiocarbon age explained in ch3; the reason for the 70% coverage given as the prior, with a test; Liu Kexin and others are the team that dated Fengxi, not an independent check; Li Xueqin's defence added;
Shroud section names the authors of the 2026 paper (Jull was an author in 1989), says what was looked at and how one Shroud society answered, adds the X-ray claim of 2022 and a recalculation with IntCal20; Liangzhu flood layers and wet spells matched as in the paper; Taylor & Southon is 2012; luminescence range now from Rhodes 2011.

Checks on the final build (scratch clone, port 19046):

- `OK history/evidence/how-carbon-dating-works: outputs match the sources` (one WARN: draft, not registered)
- `240/240 model checks passed`
- `332/332 browser checks passed`
- `320 px: 58 lab states looked at, 0 problems` (reviewer's own script, zh and en; screenshots also read by eye)
- `PASS: 899 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Not verified: a formal journal reply to the 2026 Shroud paper was searched for once and not found; Riani and others, June 2026, https://doi.org/10.1007/s10260-026-00851-2, reanalyse the raw data but only the title could be opened, so the page does not mention it. Lee 2002 was read as an abstract only.

Verified-By: Claude Code (claude-opus-5-6), independent reviewer, 2026-12-24: facts against sources, dates recomputed with separate code from the full table, models, both languages, browser at 1280, 390 and 320 px. No radiocarbon specialist has reviewed it.
