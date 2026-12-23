# what-tests-measure

Question: how can one number, or four letters, stand for a person? Reader: anyone who has taken, or been handed, an IQ or personality test; no statistics needed.

Directory: `psychology/individual/what-tests-measure/`. **The subtopic `individual` is new**: it is not in pages.config.js and has to be added at registration. Proposed name: 个体差异 / Individual Differences.

Titles follow the search evidence ("what does iq measure exactly", "big five personality test free", "mbti准吗有意义吗", "mbti准吗科学吗").

## Chapters

1 what 100 means (lab) · 2 the error on one score (lab) · 3 reliability and validity · 4 the g factor debate (lab) · 5 Flynn effect and its reversal · 6 schooling, practice, coaching · 7 what scores predict (lab) · 8 Big Five · 9 MBTI, 16Personalities, Enneagram, Forer (lab) · 10 misuse in history, fairness · 11 frontier · 12 reading a report.

Left out on purpose: a definition of heritability and any twin lab (they belong to how-genes-become-traits#ch7; two sentences in ch10 name it), any comparison of populations' averages, real test items, any score for the reader.

## Models and my own settings

- Lab 1 (`norm`): 60 invented questions, logistic item curve with slope 1.3, five difficulty steps, "selective class" = mean one SD higher, "30 years ago" = 0.28 points a year weaker (Pietschnig and Voracek's average). Standard score = mid-rank through the inverse normal curve.
- Lab 2 (`band`): classical test theory. SEM = 15√(1−r); best guess = 100 + r(x−100); retest difference SD = 15√(2(1−r)). Agreement with published figures: SEM 2.16 gives 66.8–75.2 for a score of 71 (court: 66 to 76); r = .82 gives 26.7% moving 10+ points (observed: 25%). Neither was tuned. Figure 2 (`several`, `FIVE`): five invented scores, reliability .96; it replaced a litigant's real scores in the review. The cut-off of 115 is arbitrary.
- Lab 3 (`skills`, `one`): Thomson's sampling idea with pools of 2,000 skills and six appetites of my choice. The factor method reproduces the published loadings of Spearman's table (.958 .882 .803 .750 .673 .646) to .0015. "Share" is the sum of squared loadings over the number of tests, i.e. share of **total** variance; the quoted WAIS-5 figure (40.4%) is also a share of total variance.
- Lab 4 (`pred`): bivariate normal. Probability that the higher scorer also does better = 1/2 + arcsin(r)/π.
- Lab 3, varied: 100 to 20,000 skills per pool, 20 deals each: worst cell .13 down to under .02. Two separate sets of tests from one pool have factors correlating about 1 (tested), which is why the 2004 result does not decide between the accounts.
- Lab 5 (`types`): cut exactly in the middle, four independent scales, normal errors. Two-kind worlds (my settings): humps whose centres carry .95² (well apart, 76% keep all four letters at r = .84) or .70² (overlapping, one hump, 48%) of the true variance. The publisher's .81–.86 give 41–47% keeping all four letters, below the 50–65% counted in studies with shorter intervals; the text says so.

## Sources

Read level: T = the text (or the relevant part), A = abstract only, S = second-hand (a later account).

| Claim | Source | Read |
|---|---|---|
| Binet 1904–1911, his views on malleability and limits | https://en.wikipedia.org/wiki/Alfred_Binet (citing Siegler 1992 and others) | S |
| Quotient, Stern 1912, Terman 1916 | https://irp.nih.gov/catalyst/22/5/from-the-annals-of-nih-history | T |
| SEM 2.16, score of 71 = 66–76, 5–4, 2014 | Hall v. Florida, https://www.govinfo.gov/content/pkg/USREPORTS-572/pdf/USREPORTS-572-701.pdf | T |
| Case on combining several scores dismissed 21 May 2026, no rule | Hamm v. Smith, https://www.supremecourt.gov/opinions/25pdf/24-872_ec8f.pdf | T |
| WISC-IV, 344 pupils, 2.84 years, .82, 25% | Watkins and Smith 2013, https://doi.org/10.1037/a0031653 | A |
| Stability by age, 205 studies | Breit et al. 2024, https://pmc.ncbi.nlm.nih.gov/articles/PMC11626988/ | A, parts T |
| Age 11 to 90, r = .54, N = 106 | Deary et al. 2013, https://doi.org/10.1177/0956797613486487 | A |
| Definition of validity | Standards for Educational and Psychological Testing 2014, quoted in https://www.psicothema.com/pdf/4805.pdf | S |
| Spearman's table and loadings | https://en.wikipedia.org/wiki/G_factor_(psychometrics); pitch and music rows and row averages checked in https://psychclassics.yorku.ca/Spearman/chap5.htm | S + T |
| Thomson's sampling argument | Thomson 1916, https://doi.org/10.1111/j.2044-8295.1916.tb00133.x; described in the Wikipedia page above | S |
| WAIS-5, N = 2,020, general factor 40.4% of total variance | Canivez et al. 2026, https://doi.org/10.1177/10731911251412219 (author copy) | T, parts |
| g from three batteries correlates .99, .99, 1.00; 436 adults | Johnson et al. 2004, https://doi.org/10.1016/S0160-2896(03)00062-X | A |
| Process overlap theory | Conway et al. 2021, https://doi.org/10.3390/jintelligence9030034 | A |
| Mutualism | van der Maas et al. 2006, https://doi.org/10.1037/0033-295X.113.4.842 | A |
| Flynn gains per year .41 .30 .28 .21, 31 countries, ~4 million | Pietschnig and Voracek 2015, https://doi.org/10.1177/1745691615577701 | A |
| 3,500+ estimates; ~94% never tested for invariance | Oberleiter et al. 2026, https://doi.org/10.1037/bul0000541 | A |
| Norway 99.5, 102.3, 99.4, 99.7; within families | Bratsberg and Rogeberg 2018, https://doi.org/10.1073/pnas.1718793115 | T |
| US online sample 2006–2018, 394,378 people | Dworak et al. 2023, https://doi.org/10.1016/j.intell.2023.101734 | A, parts T |
| Schooling 1.197, 2.056, 5.229 | Ritchie and Tucker-Drob 2018, https://doi.org/10.1177/0956797618774253 (author copy at pure.ed.ac.uk) | T |
| Adopted brothers +4.41, 436 sibships | Kendler et al. 2015, https://doi.org/10.1073/pnas.1417106112 | A |
| Retest gain .26 SD, 50 studies | Hausknecht et al. 2007, https://doi.org/10.1037/0021-9010.92.2.373 | A |
| SAT coaching ~30 points | Briggs 2009, through a Wall Street Journal report of 20 May 2009 | S |
| Working-memory training, 87 publications | Melby-Lervåg et al. 2016, https://pmc.ncbi.nlm.nih.gov/articles/PMC4968033/ | A |
| Incentives paper retracted 2025 | Duckworth et al. 2011; https://pmc.ncbi.nlm.nih.gov/articles/PMC12067236/, https://retractionwatch.com/2025/05/28/iq-study-retracted-duckworth-stephen-breuning-misconduct-report/ | S |
| School grades .44 observed, .54 corrected | Roth et al. 2015, https://doi.org/10.1016/j.intell.2015.09.002 | T |
| Education .56/.48, occupation .43/.36, income .20/.16 | Strenze 2007, https://gwern.net/doc/iq/ses/2007-strenze.pdf | T |
| Job performance .51 → .31; structured interviews .42 | Sackett et al. 2022, https://doi.org/10.1037/apl0000994 | T |
| This century: .16 observed, .22 corrected | Sackett et al., online 2023, https://doi.org/10.1037/apl0001159 | T, parts (corrected with rating reliabilities .46 managerial, .61 other) |
| The revision is disputed | Ones and Viswesvaran 2023, https://doi.org/10.1017/iop.2023.43 | T, parts |
| Almost 18,000 words | Allport and Odbert 1936, through John and Srivastava's history | S |
| Trait stability .54 and .74, 152 studies | Roberts and DelVecchio 2000, https://doi.org/10.1037/0033-2909.126.1.3 | A |
| Interventions d = .37, 24 weeks | Roberts et al. 2017, https://doi.org/10.1037/bul0000088 | A |
| Conscientiousness .28 academic, .20 job | Zell and Lesick 2022, https://doi.org/10.1111/jopy.12683 | A |
| 78 links, 87%, 77% | Soto 2019, https://doi.org/10.1177/0956797619831612 | A |
| Tsimane, 632 people | Gurven et al. 2013, https://pmc.ncbi.nlm.nih.gov/articles/PMC4104167/ | A |
| No bimodality, ~12,000 people | Bess and Harvey 2002, https://doi.org/10.1207/S15327752JPA7801_11 | A |
| Retest .81–.86, 1,721 adults, within 15 weeks (588 at ≤6 weeks, 1,133 at 7–15) | https://www.themyersbriggs.com/en-US/Support/MBTI-Facts; the foundation's page says "between 6 and 15 weeks" | T |
| "About 50 percent of people get the same four-letter or whole type on retest" (no interval) | https://www.themyersbriggs.com/en-US/Support/MBTI-Facts | T |
| 50% changed at least one letter over 5 weeks (McCarley and Carskadon 1983); 35% over 4 weeks (Myers et al. 1998) | Pittenger 2005, p. 214, https://doi.org/10.1037/1065-9293.57.3.210 | S |
| Four-week samples: correlations .849–.911, 424 people, 65% same four letters (not used in the text; the publisher's 2009 supplement gives .94–.97 at one month) | 2025 review of Form M, https://doi.org/10.1002/jcad.70006, through https://personalityreport.org/journal/2025-mbti-form-m-psychometric-synthesis-report | S |
| Not for screening applicants | https://www.myersbriggs.org/using-type-as-a-professional/mbti-code-of-ethics/ | T |
| 468 people, MBTI and Big Five; correlations .44–.74 | McCrae and Costa 1989, https://doi.org/10.1111/j.1467-6494.1989.tb00759.x; correlations through Wikipedia | A, S |
| 16Personalities on itself | https://www.16personalities.com/for-ai | T |
| Enneagram, 104 samples | Hook et al. 2021, https://doi.org/10.1002/jclp.23097 | A |
| 39 students, 4.26 | Forer 1949, https://doi.org/10.1037/h0059240, through https://en.wikipedia.org/wiki/Barnum_effect | S |
| Almost 2 million recruits; tests and the 1924 act (almost no support in the record; hearings not searched exhaustively, their note 1) | Snyderman and Herrnstein 1983, https://gwern.net/doc/iq/1983-snyderman.pdf | T |
| Replies by Samelson and by McPherson, American Psychologist, February 1985; Yerkes's letter of 31 October 1922 | through D. Hubin's thesis, chapter 3, https://darkwing.uoregon.edu/~hubin/3_FINAL.pdf, notes 140–141 | S |
| Gelb, Allen, Futterman and Mehler 1986, "Rewriting mental testing history", Sage Race Relations Abstracts 11(2) | search summaries only; academia.edu refused the file | S |
| Virginia, Buck v. Bell | https://encyclopediavirginia.org/entries/buck-carrie-1906-1983/, https://encyclopediavirginia.org/entries/buck-v-bell-1927/, https://encyclopediavirginia.org/entries/eugenic-sterilization-in-virginia/ | T |
| Evaluation of children: several tools, no single measure | 34 CFR 300.304, https://www.law.cornell.edu/cfr/text/34/300.304 | T |
| When to ask for an evaluation | https://www.healthychildren.org/English/health-issues/conditions/learning-disabilities/Pages/your-right-to-special-services.aspx | T |
| Models on an adapted WAIS-IV | arXiv 2605.06815 | T, parts |
| Brain-wide associations | Marek et al. 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC8991999/ | A |
| Phones and the Big Five, 624 people, .37 | Stachl et al. 2020, https://pmc.ncbi.nlm.nih.gov/articles/PMC7395458/ | A |
| Personality tests on 18 models | Serapio-García et al. 2025, https://pmc.ncbi.nlm.nih.gov/articles/PMC12719228/ | A |

Checked and dropped: Pittenger's supposed 39–76% (not in the 2005 paper), any APA task-force statement (the file found was a reply to comments, not the report), all group averages.

## Proposed edges (from > to : type + chapter)

- iq-score-norms > normal-distribution page `binomial-normal` : uses, ch1
- test-reliability-validity > `regression-correlation` : prerequisite, ch2
- test-reliability-validity > `numbers-lie` (regression to the mean) : seeAlso, ch2
- test-reliability-validity > `signal-detection` : seeAlso, ch2
- g-factor > `eigenvectors` : uses, ch4
- flynn-effect > `how-we-know-what-causes-what` : seeAlso, ch5
- iq-score-norms > `when-buyers-cant-see-quality` (signaling) : seeAlso, ch7
- big-five-personality > `why-we-choose-badly` (replication record) : seeAlso, ch8
- mbti-type-cutoffs > test-reliability-validity : uses, ch9
- psychological-testing-frontier > `what-a-frontier-model-takes` : seeAlso, ch11

## Pages that should link back

- `binomial-normal` step 3 → #ch1; `regression-correlation` → #ch2; `signal-detection` step 5 → #ch2; `eigenvectors` → #ch4; `memory-attention` → #ch6; `how-children-learn-to-talk` ch4 (norms) → #ch1.

## Related pages missing from this clone's registry (all live in reg-repo on 2026-12-24)

Turn the plain-text mentions into links at registration:
- ch7, job-performance paragraph: `[[why-performance-ratings-go-wrong#ch3|…]]`
- ch10, heritability paragraph: `[[how-genes-become-traits#ch7|…]]`
- ch6, retraction paragraph (optional): `[[how-science-decides#ch10|…]]`


- `how-genes-become-traits#ch7`: heritability. Named in plain text in ch10; turn into a link once it is live.
- `why-performance-ratings-go-wrong`: **related essay** on judging people at work; link from ch7 (interviews, job performance) and from its own chapter on ratings to #ch2 and #ch7.
- `how-science-decides`: link from ch3 or ch6 (the retraction) once live.
- `mendelian-inheritance` (genetics-probability) was in the original brief for the twin chapter, which was dropped, so it is not linked.

## Checks

`node scripts/build-pages.cjs <dir>` (then `--check`), `node psychology/individual/what-tests-measure/tests/models.cjs`, `tests/browser.cjs` (own server, port 19012), canvas sweep.

Status 2026-12-24 (writer): written, built as a draft and checked; not registered, not committed. Waiting for an independent review.

Status 2026-12-24 (reviewer): READY. Corrected: MBTI retest claim (counts of 35% and 50% changed replace "over half", which was only the model), Figure 2 (invented scores), the 1924 law (disputed, both sides), g (evidence for it and process overlap added), the job-performance revision (disputed), lab 3 and lab 5 settings labelled and varied. Not registered, not committed.

Verified-By: independent review session (Claude Code, claude-opus-5-6): cold read zh and en; abstracts or relevant text of the sources behind the main claims; own recalculation of labs 1, 2, 4 and 5; model tests, build check, browser test and canvas sweep; labs viewed at 320 px in both languages. Not reviewed by a professional psychologist.
