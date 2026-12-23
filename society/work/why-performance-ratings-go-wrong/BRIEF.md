# why-performance-ratings-go-wrong: brief and evidence

Law of the page: **a performance rating mixes the person, the rater and luck. It carries information, but not enough for fine distinctions, and rules that force a shape onto it add errors of their own.**

## For the registrar

- Second essay in the new subtopic `society/work`. Related essays not yet in this clone's registry: `why-projects-run-late` (same subtopic) and `what-keeps-us-going` (motivation, feedback and rewards). Neither is linked or named on the page; add links when they are live.
- Chapter 2 links to `why-we-believe-wrong-things` with a raw link, because that page is live on the site but not in this clone's registry. The build warns about it.
- `regression-to-the-mean`, `goodharts-law` and `small-sample-variability` stay with `numbers-lie`; this page only links to them.

## Chapters

1 three ingredients of a rating; 2 halo; 3 agreement between raters and the rater's share; 4 regression to the mean; 5 bell curve or long tail; 6 forced ranking; 7 rank and yank; 8 gender and race; 9 Peter principle; 10 what helps; 11 what is not known and what to do.

## Models

Settings are the page's own unless stated.

| Lab | What it is | Checked against (tests/models.cjs) |
|---|---|---|
| ch1 | true = team + person, rating adds strictness and noise (0.5); raw against team-centred, closed form | simulated teams with another generator, four settings |
| ch3 | shared part, strictness, the rest; k raters | Spearman-Brown by hand; simulated pairs. The share buttons are published figures |
| ch5 | equal people; a year is k independent results; convolution | exponential and Pareto closed forms; sorted random years. The Pareto exponent 1.8 was chosen by us, so the match with the published 26% is an illustration, not a finding; the page says so and gives 17% and 37% for exponents 2.5 and 1.5. An exponent below 2 has infinite variance, so no number of results makes a bell (as central-limit-theorem step 4 says) |
| ch6 | lowest k of n in every team | 0.9^10; simulated teams |
| ch7 | yearly firing on a talent density | first-year closed form; a company of 40,000 simulated one by one; the published directions only (Scullen 2005 was read as an abstract, so no size is compared) |
| ch9 | pyramid of Pluchino et al. 2010, rewritten | the paper's six printed results |

Known gap in ch9 (reviewer's figures, 40 repeats, gains measured from the expected start 69.42; the paper's start is 69.68): with the paper's own "skill carries over, ±1" rule we get best +9.2, random +3.4, worst −1.9; the paper prints +9, +2, −5 (its figure 2 confirms these are points). With skills redrawn we get −8.5, +2.4, +13.7; the paper prints −10, +1, +12. All six directions agree and five of six sizes are within 2 points. The writer's −9.5 came partly from a lucky start in 12 repeats. A separate rewrite gave the same numbers. Variants tried for the −5: variance 2, resampling instead of clipping, no clipping, whole-number steps, ±10% of the person's own skill (−4.0), ±0.5 (−4.0), no change (−4.8), change from the original skill, counting efficiency before posts are filled (−4.1, and every other result drops too). Dismissal is the cause of the softening: if the random change can never lead to dismissal, the result is −5.6; without the change it is −5.1. None of the variants matches all six, so the model was not tuned. The paper gives the spread as variance 2 in a caption and standard deviation 2 in the text; we use 2 as the standard deviation and clip to 1–10. The lab's slider replaces the ±1 rule by a correlation; at 1 the skill is unchanged. The green line (a hint correlating 0.5) is ours. The page says all this in short form.

"Right order" assumes that what raters share is the truth. The page says so.

Own illustrations: fig. 2 (halo levels), fig. 6 (shapes), fig. 7 (two teams), all everyday cases.

## Proposed edges (from > to : type)

- regression-correlation/regression-correlation > interrater-reliability-ratings : prerequisite (ch3)
- signal-detection/signal-detection > idiosyncratic-rater-effect : related (ch1)
- idiosyncratic-rater-effect > interrater-reliability-ratings : prerequisite (ch3)
- halo-effect > interrater-reliability-ratings : related (ch2, ch3)
- numbers-lie/regression-to-the-mean > interrater-reliability-ratings : applies (ch4)
- central-limit-theorem/central-limit-theorem > performance-bell-or-long-tail : applies (ch5)
- numbers-lie/small-sample-variability > forced-distribution-ranking : applies (ch6)
- interrater-reliability-ratings > forced-distribution-ranking : prerequisite (ch6)
- numbers-lie/goodharts-law > performance-appraisal-frontier : related (ch10)
- how-we-know-what-causes-what/confounding-causal-diagram > peter-principle : related (ch9)

## Pages that should link back

regression-correlation (step 5), central-limit-theorem (step 4), signal-detection (step 2), numbers-lie (c1, c2, c9), why-we-believe-wrong-things (ch1), how-we-know-what-causes-what (ch3).

## Sources (all retrieved 2026-12-23)

Read in full or in the relevant parts
- Benson, Li & Shue 2019, QJE, https://danielle-li.github.io/assets/docs/PromotionsAndThePeterPrinciple.pdf , doi 10.1093/qje/qjz022. 131 firms, 38,843 sales workers, 1,553 promoted. Earlier drafts have other numbers (214 firms); only this version is used.
- Pluchino, Rapisarda & Garofalo 2010, https://arxiv.org/pdf/0907.0455
- Salgado & Moscoso 2019, https://doi.org/10.3389/fpsyg.2019.02281 (224 samples; .61 research, .45 administrative; the 1996 single-item .45 and multi-item .64 are as cited there)
- O'Boyle & Aguinis 2012, https://www.hermanaguinis.com/pdf/PPsych2012.pdf (26% for the top 5% belongs to the Study 1 distribution)
- Beck, Beatty & Sackett 2014, https://gwern.net/doc/economics/2013-beck.pdf , doi 10.1111/peps.12060
- Jackson et al. 2020, https://ueaeprints.uea.ac.uk/id/eprint/71798/1/UnconfoundingRatings2019.pdf , doi 10.1037/apl0000434 (literature range 25–62%; tables for Scullen 2000 and Hoffman 2010; in fig. 4 the person's share is general plus dimension: 13+8, 14+11, 3.5+7.1)
- Jackson et al. 2022, Human Performance 35, 278–301, https://ueaeprints.uea.ac.uk/87080/1/MSS_Supervisor_Performance_Ratings_Accepted.pdf , doi 10.1080/08959285.2022.2111433 (overall level: sample 1, 392 ratees, person 49.72%, rater-related 49.88%; sample 2, 342 ratees, Table 3, person 46.34%, rater-related about 51%; the fifth and sixth of seven authors declare a financial interest in the processes; stated on the page)
- Frederiksen, Kahn & Lange 2020, JPE, doi 10.1086/705715, author's version https://pure.au.dk/ws/files/225166244/Supervisors_and_Performance_Management_Systems.pdf (91% of ratings are 3 or 4; 13.7 points or 30%; branch rankings 2007-2010 and individual results 2014-15 only)
- Sturman, Cheramie & Cashen 2005, doi 10.1037/0021-9010.90.2.269, https://hdl.handle.net/1813/71457 (22 samples, 4,294 people; Table 2, model 2: .573 − .122t + .012t²; model 3 at mean complexity: .776 − .227t + .033t², −.220 if objective. Table 3 prints one-year values of .58/.59 for ratings and .36/.37 for objective measures, simple/complex jobs; .463 for all measures is our calculation from model 2)
- McKay & McDaniel 2006, doi 10.1037/0021-9010.91.3.538, https://mcdaniel97.github.io/Publications/McKay%20&%20McDaniel%20(2006).pdf (k = 572, N = 109,974; subjective .28, objective .22, military −.09 with k = 5; 179 data sets from the US Employment Service)
- Joo, Aguinis & Bradley 2017, doi 10.1037/apl0000214, https://www.hermanaguinis.com/pdf/JAPdpit.pdf (abstract and results: 229 samples, 75% exponential tail)
- Berger, Harbring & Sliwka, https://docs.iza.org/dp5020.pdf (256 participants); published 2013, doi 10.1287/mnsc.1120.1624 (abstract: 6–12%, sabotage)
- Benson, Li & Shue, "Potential", draft October 2021, https://conference.nber.org/conf_papers/f160282/f160282.pdf ; published 2026, AER, doi 10.1257/aer.20220831 (abstract)
- Kordsmeyer et al. 2026, https://doi.org/10.1111/ijsa.70073 (20,199 employees; d about .04 for performance, f = .11 for potential; not significant in multilevel models)
- Manthei, Sliwka & Vogelsang, https://docs.iza.org/dp12446.pdf ; published 2023, doi 10.1287/mnsc.2022.4431 (abstract: about 7%)

Abstract only (marked on the page)
- Scullen, Mount & Goff 2000, doi 10.1037/0021-9010.85.6.956 (shares for single dimensions; checked against Table 1 of Jackson 2020)
- Viswesvaran, Ones & Schmidt 1996, doi 10.1037/0021-9010.81.5.557
- Zhou, Sackett, Shen & Beatty 2024, doi 10.1037/apl0001174 (k = 132, .65; .57 managerial, .68 other). This is the brief's .65.
- Speer et al. 2024, doi 10.1037/apl0001146 (22 samples, .65; operational .60). A different paper with the same figure.
- Murphy & DeShon 2000, doi 10.1111/j.1744-6570.2000.tb02421.x ; Schmidt, Viswesvaran & Ones 2000, doi 10.1111/j.1744-6570.2000.tb02422.x
- Viswesvaran, Schmidt & Ones 2005, doi 10.1037/0021-9010.90.1.108 ; Murphy, Jako & Anhalt 1993, doi 10.1037/0021-9010.78.2.218
- Scullen, Bergey & Aiman-Smith 2005, doi 10.1111/j.1744-6570.2005.00361.x
- Bond, doi 10.1287/mnsc.2023.01204 ; staff number from https://news.cornell.edu/stories/2025/08/high-achievers-more-likely-bolt-when-top-rankings-are-restricted
- Yan, Li, Ge & Houser 2026, doi 10.1287/mnsc.2022.03264
- Dee & Wyckoff 2015, doi 10.1002/pam.21818 ; Adnot, Dee, Katz & Wyckoff 2017, doi 10.3102/0162373716663646 (school teachers; that ratings are a fixed 100-400 point scale from 2009-10 is from https://www.educationnext.org/d-c-s-high-stakes-teacher-evaluations-raise-teacher-quality-student-achievement/ )
- Kampkötter & Sliwka 2018, doi 10.1086/694588
- Roth, Purvis & Bobko 2012, doi 10.1177/0149206310374774 ; Joshi, Son & Roh 2015, doi 10.5465/amj.2013.0721 (the two use opposite signs; the page states directions in words)
- Rivera & Tilcsik 2019, doi 10.1177/0003122419833601
- Roch et al. 2012, doi 10.1111/j.2044-8325.2011.02045.x ; Goffin et al. 2009, doi 10.1002/hrm.20278 ; Goffin & Olson 2011, doi 10.1177/1745691610393521 ; DeNisi & Peters 1996, doi 10.1037/0021-9010.81.6.717
- Demeré, Sedatole & Woods 2019, doi 10.1287/mnsc.2017.3025
- Kluger & DeNisi 1996, doi 10.1037/0033-2909.119.2.254 ; Smither, London & Reilly 2005

Second-hand: Hoffman et al. 2010, doi 10.1111/j.1744-6570.2009.01164.x (abstract, with shares as tabulated by Jackson). Not opened: Thorndike 1920; Peter & Hull 1969.

Left out: d = .50 for frame-of-reference training (found only in a slide deck); 13.4% for a tournament study (press release only); any named company's internal practice.

## Status 2026-12-23 (writer)

Written, not registered.

## Status 2026-12-23 (reviewer)

READY. Changed: ch4 now uses the year-to-year correlations in Sturman 2005 instead of a chosen .65; ch3 and figure 4 separate the two kinds of data and state the declared interest; ch5 says the jackpot was set to land on 26% and no longer says a bell comes slowly when variance is infinite; ch7 adds school and bank field data; ch8 adds dates, places and spread; ch9 gains measured from the expected start, 40 repeats. No open library copy was found for Scullen 2000, Viswesvaran 1996, Zhou 2024 or Speer 2024: still abstracts, and the page says so where the figures appear.

Verified-By: Claude Code (claude-opus-5-6), independent of the writer: full cold read in both languages, main sources opened, models recomputed, model, browser and canvas-sweep tests run, all labs viewed at 320 px.

