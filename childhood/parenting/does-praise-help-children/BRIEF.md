# BRIEF · childhood/parenting/does-praise-help-children

夸孩子有用吗？大试验之后的表扬和成长型思维 / Does Praise Help Children? The Growth Mindset After the Big Trials. Brief 16 of
kg-1222/round-6/BRIEFS-11-20.md; rules in round-5/WRITER-COMMON.md. Written by Claude Code (claude-opus-5-6).

Question: does praise, or a growth mindset, change what a child does or how well they do at school? Answer: a little, for some, in some places;
no sentence found that ruins or makes a child.

## For the registrar

- `page.json` has no category, path, tags or status: take them from REGISTRY.json. 6 concepts plus the frontier; ids and aliases checked
  against site-registry.json and atlas/data.js by tests/models.cjs.
- `how-children-read-minds` was not live when this was written, so the page does not mention it. No link is needed.

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| multiple-comparisons > repeat-of-praise-experiment | application | ch2: nine outcomes, one at p = .049 |
| regression-to-the-mean > repeat-of-praise-experiment | application | ch2: the Beijing group that started high |
| statistical-power-replication > repeat-of-praise-experiment | application | ch2: one of three studies crosses the line |
| effect-size-overlap > small-average-effect | foundation | ch5: how to read 0.11 SD |
| statistical-power-replication > small-average-effect | application | ch5: 1,300 pupils per group |
| growth-mindset-evidence > who-benefits-heterogeneity | application | ch6: the trial's two moderators |
| meta-analysis-forest-plot > average-vs-prediction-interval | foundation | ch8: from pooling to the range of true effects |
| who-benefits-heterogeneity > average-vs-prediction-interval | foundation | ch8 |
| overjustification-crowding-out > person-vs-process-praise | contrast | ch7: rewards against praise |
| delay-of-gratification-task > praise-research-frontier | contrast | ch10: a first number that shrank |

### Pages that should link back here

- what-keeps-us-going (ch6, praise as a reward) → #ch7
- why-children-draw-that-way (ch10, certificate and puppets) → #ch1
- can-children-wait (ch3, shrinking result) → #ch10
- discipline-that-works (ch5, effect sizes) → #ch5
- numbers-lie (ch4, many comparisons) → #ch2
- how-to-read-a-medical-study (ch7, meta-analysis) → #ch8

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | Independent check |
|---|---|---|---|
| 2 | The same experiment, twenty more times | normal estimate, s.e. √(2/n) | every child drawn and the two means compared |
| 3 | The easy one or the hard one? | belief against the belief needed | expected pay-offs compared directly at all 385 settings |
| 5 | Twelve head teachers | difference of two yearly means | pupils of both years drawn; 80% power put back in |
| 6 | What is hiding in the average? | two groups, half of each treated | 20,000 trials counted; s.e. against the published interaction |
| 8 | Sixty studies, two summaries | random effects | published intervals of three calculations; studies counted |

Diagrams: 11, all original vector art; those to scale take their numbers from `FIG` in models.js.

## Recount of Li & Bates 2019 and of Mueller & Dweck 1998 (reviewer, own code)

Li & Bates, open data and 2019 script (osf.io/uethh). Nine outcomes in Study 1: the change from the first to the third set plus eight (goal,
persistence, enjoyment, fun, rating of own work, ability and effort attribution, percentage smart against effort). Change, scaled as in the script:
d = 0.29, t = 1.98, p = .049; in raw points p = .044; final score only p = .123. The eight: .661 (chi-square with the correction R applies by default; .56
without it), .094, .459, .633, .393, .451, .482, .648, mean .48. In raw points both groups fell (−0.44 and −0.92). Study 2 moderate set d = 0.01 (.974), final
only .727; Study 3 0.23 (.172), final only 0.37 (.029). Hard sets 0.18 (.273) and 0.04 (.818). The "can't change ability, but works hard" group
does not differ from the effort-praised group (p = .37 and .32 on the change). Condition codes: limited = clever, nonlimited = effort, fixed_work = added group.

Pooled row (0.18 [.00, .36]) removed from figure 2: arithmetic right, but raw change gives [.01, .37], final scores [.04, .40], a random-effects
interval for three studies [−.19, .55], and in a chart it reads as a published result.

Mueller & Dweck: the authors posted the article, the raw data of Studies 1 and 2 and a re-analysis at osf.io/kgfhu (found through a footnote in Dweck & Yeager
2019). Study 1, n = 38 effort, 46 plain praise, 39 clever: change +1.21, +0.13, −0.92; effort against clever d = 1.35 [.86, 1.85] from the raw data ([.85, 1.85] from the printed
means and SDs, which the page uses), on final scores 0.94.

The 0.049 was on the outcome the researchers wanted most, not one picked from nine; the page says so, because "one lucky hit out of nine" would be unfair.

## Inputs chosen, not sourced

- ch2: true difference 0.2 as opening value; 95 per group is Study 1.
- ch3: every number (easy 90%, hard 40%, value of a point 0.2, belief moves a fifth per try, 20 rounds).
- ch5: 100 pupils a year, 12 schools. ch6: gains 0.10 and 0.01 are the trial's, half and half; no clustering by school.
- ch8: tau from the published prediction intervals or τ²; 500 pupils per study and 60 studies are choices.

## Differences from the brief

- The Chinese title is a question, not "how to praise": the brief's title promised advice.
- Three of the brief's labs already exist (numbers-lie#c4, how-we-know-what-causes-what#ch6, how-to-read-a-medical-study#ch7) and are linked;
  labs 2, 3, 5 and 8 here do something else.
- No sample sentences and no script. Chapter 11 is about reading claims.
- Certificates and puppets: one linking sentence (ch7).

## Source log (opened December 2026)

Read in full: Mueller & Dweck 1998 (Studies 1 and 4, with data and re-analysis, osf.io/kgfhu; reviewer); Xing et al. 2018 (PMC6176062); Yeager et al. 2019 (PMC6786290; Extended Data Table 1 from the PMC open data set: all students 0.052 [.03, .08], n = 12,486; plan osf.io/tn6g4); Foliano et al. 2019 (EEF report); Tipton et al. 2023
(PMC10495100); Macnamara & Burgoyne 2023 (preprint osf.io/ba7pe) and their reply (preprint osf.io/embhs); Gunderson et al. 2013 (PMC3655123) and
2018 (PMC5826820); Brummelman et al. 2014 (Utrecht PDF); Dweck & Yeager 2019, Perspectives (PMC6594552); Wang et al. 2026 (PMC13039518).

Data and scripts: Li & Bates (osf.io/uethh). Preprint of 2017 (osf.io/tsdwy): procedure only.

Abstract only: Li & Bates 2019 (paper); Sisk et al. 2018; Burnette et al. 2023; Yeager et al. 2022; Porter et al. 2022;
Ganimian 2020; Kamins & Dweck 1999; Pomerantz & Kempner 2013; Radovanovic et al. 2023; Wang, Wiley & Chiu 2008; Ng, Ng & Pomerantz 2021; Sun et
al. 2021; Yang Hansen et al. 2026; Li et al. 2026 (preprint, not peer-reviewed).

Second-hand, said in the text: Oyserman's comment and
the comment on questionnaires (through the reply). **Not read:** Dweck & Yeager's unpublished answer to Li & Bates (2019), known from
Macnamara & Burgoyne, who quote one point; the page says so.

Left out: Outes-León et al. 2020, Peru (second-hand, and the two camps read it differently); Zhao et al. 2017 on praise and cheating (nothing
readable); Henderlong & Lepper 2002; the claim that the US trial reported no interaction test (its Extended Data show one).

Refused or closed and not worked around: ResearchGate, psycnet, the Edinburgh and Westminster PDFs.

Status 2026-12-25 (writer): not registered; no psychologist or education researcher has read it.

Status 2026-12-25 (reviewer): READY. Corrected: ch1 from abstract to full text and raw data (third group; choices differed before the failure);
pooled row and "more than one SD" out, 1998 row in; whole-sample 0.05 from the paper; registration timing; Sisk's 0.08 out; both sides' cases
and the money dispute in ch8; the 39% match said to be tuned. Not verified: the text of the 2023 correction to Porter et al.; Dweck and Yeager's unpublished
reply; Sisk, Burnette, Yeager 2022, Ganimian and the culture papers beyond their abstracts (Wang 2026 read in full).
No psychologist or education researcher has read the page.
Verified-By: Claude Code (claude-opus-5-6), separate session from the writer: claims against the papers and open data, models, zh and en text, browser at 1280, 390 and 320, every figure and lab at 320 px
