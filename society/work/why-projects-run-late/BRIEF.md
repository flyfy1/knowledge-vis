# why-projects-run-late: brief and evidence

Law of the page: **a project can be late without a bad estimate: skewed durations, meeting points and queues each push the finish out, and human optimism and incentives come on top. Ask for a range, and count what waits for what.**

## For the registrar

- New subtopic `society/work` (工作 / Work); `subtopicName` is in REGISTRY.json.
- The bare aliases `critical path` and `关键路径` belong to `ripple-carry-adder` (switches-that-compute, chip timing). This page claims only longer forms. Most people who type "critical path" mean the project one, so moving both to `critical-path-method` in the same registry change is worth considering.
- Chapter 5 (hand-offs and queues) has no concept of its own: the six places are taken, and the planned queueing essay should own the idea. The page links to poisson-process there.
- `Why Lines Are Slow` (planned) is named in plain text at the end of chapter 5; turn it into a link when it is live.

## Chapters

1 skewed tasks and which estimate adds up; 2 waiting for several tracks; 3 critical path; 4 planning fallacy; 5 hand-offs and queues; 6 how often projects overrun or fail; 7 mistakes or lies; 8 Brooks's law; 9 reference class forecasting and smaller steps; 10 what is not known; 11 seven things to do.

## Models

All settings are the page's own.

| Lab | What it is | Checked against (tests/models.cjs) |
|---|---|---|
| ch1 chain | n log-normal tasks, median 5 days, spread 0.6, optional common cause and booked start days; convolved on a grid | separate random sampler; exact mean; gamma-shaped tasks |
| ch3 network | 4 + max(10, 9, 9) + 5 days, spread 0.4; grid for the joint result | separate random sampler; hand-computed path |
| ch5 hand-offs | k M/M/1 teams in tandem: time = h/(1−ρ) each; equal job sizes by Pollaczek–Khinchine | job-by-job simulation of four queues in a row (mixed sizes) and of one queue (equal sizes); closed forms. "Equal sizes" for several teams assumes each queue is fed mostly by outside jobs |
| ch8 adding people | linear ramp-up, teaching time, time lost per colleague | closed forms with and without new people; both outcomes at nine other settings |
| ch9 outside view | order statistic k = ceil(0.8(n+1)) of n past ratios, three shapes | k/(n+1); beta distribution; brute-force batches |

Own illustrative numbers in the prose: the five-day repair, five people at 80%, the sign-up form network, the one-day setting change, fig. 8 (100, 130, 143), the team of six.

## Proposed edges (from > to : type)

- probability-distribution/probability-distribution > merge-bias-parallel-tasks : prerequisite (ch1, ch2)
- numbers-lie/mean-vs-median-long-tail > cost-overrun-long-tail : related (ch1, ch6)
- monte-carlo/montecarlo > critical-path-method : applies (ch3)
- graph-algorithms/graph-algorithms > critical-path-method : related (ch3)
- merge-bias-parallel-tasks > critical-path-method : prerequisite (ch3)
- why-we-choose-badly/overconfidence-calibration > planning-fallacy : related (ch4)
- numbers-lie/goodharts-law > cost-overrun-long-tail : related (ch6, the CHAOS definition as a target)
- random-walks/fat-tails-levy-stable > cost-overrun-long-tail : applies (ch6)
- how-we-know-what-causes-what/confounding-causal-diagram > brooks-law : related (ch8)
- planning-fallacy > reference-class-forecasting : prerequisite (ch9)
- reference-class-forecasting > project-forecasting-frontier : related (ch10)

## Pages that should link back

monte-carlo (scheduling as a use), probability-distribution (skewed durations), why-we-choose-badly (ch5, overconfidence), poisson-process (waiting in queues), numbers-lie (c8 or c9), random-walks (ch5, project cost tails).

## Sources (all retrieved 2026-12-23)

Read in full or in the relevant parts
- Buehler, Griffin & Ross 1994, JPSP 67(3) 366–381, https://bear.warrington.ufl.edu/brenner/mar7588/Papers/buehler-et-al-1994.pdf . Study 1: 37 students, means on the 33 who finished: 27.4 / 33.9 / 48.6 predicted, 55.5 actual; 29.7% by the best guess, 48.7% by the worst case; r = .77. Study 2: 101 analysed; 37.1% and 42.5% on time, confidence 74.1% and 69.9%. Study 4: n = 123 in three groups; on time 29.3% (control), 60.0% (recall and connect); absolute error 1.9 and 1.8 days. Study 5: observers' bias +1.7 days, no more accurate.
- Flyvbjerg, Holm & Buhl 2002, https://arxiv.org/pdf/1303.6604 . 258 projects, 86% over, mean 28% (rail 44.7, fixed links 33.8, roads 20.4). Cost, not time.
- Flyvbjerg et al. 2022, https://arxiv.org/pdf/2210.01573 . 5,392 IT projects, ratios for 4,677; mean 1.8, median 1.0; $1,500 to $425,000.
- Flyvbjerg et al. 2018, reply to Love & Ahiaga-Dagbui (accepted version, read in full by the reviewer; 14 authors; baseline = formal decision to build; interviews on pp. 14-15), https://eprints.whiterose.ac.uk/139423/3/CCT1%20Mgt%20ResponseLoveAhiaga-DagbuiTRA3.3Submit1-1.pdf
- Eveleens & Verhoef 2010, https://www.cs.vu.nl/~x/chaos/chaos.pdf (16% in 1994; 67, 5.8, 94.2, 59%; the chairman's reply)
- Jørgensen & Moløkken 2006, https://web-backend.simula.no/sites/default/files/publications/Jorgensen.2006.4.pdf (189%; failure stories; other surveys 33–34%)
- Herbsleb & Mockus 2003, https://www.st.cs.uni-saarland.de/edu/empirical-se/2006/PDFs/herbsleb03.pdf (5 and 12.7 days; 7 and 18)
- Staats, Milkman & Fox 2012, https://faculty.wharton.upenn.edu/wp-content/uploads/2012/05/OBHDP_2012b.pdf (experiment 1: 34 pairs, 33 fours, 36.33 and 52.64 person-minutes; experiment 2: 12 pairs, 14 fours, 72.39 and 111.50; team size assigned at random; the paper reports person-minutes, defined as people × minutes, so clock times are our division)
- Gote et al. 2022, https://arxiv.org/pdf/2201.04588 ; Hoess et al., preprint, https://arxiv.org/pdf/2510.06844
- UK Department for Transport / Oxford Global Projects 2020, https://assets.publishing.service.gov.uk/media/6093d448e90e0726f52fc54c/updating-the-evidence-behind-the-optimism-bias-uplifts-for-transport-appraisals.pdf (IT n = 36: 51%, 140%; international rail n = 133: 20%, 61%; duration effect p = 0.282 once type is included)
- Its peer review, https://assets.publishing.service.gov.uk/media/6093d55bd3bf7f6d65602c6c/peer-review-of-optimism-bias-research-report.pdf
- Jørgensen 2018, https://web-backend.simula.no/sites/default/files/publications/files/jorgensen-xp-research-paper-jan19-2018.pdf (abstract says 122 projects; the body has 101 valid answers, used here)

- Schweik & English 2007, working paper NCDG 07-009, https://hdl.handle.net/20.500.14394/36213 (more developers, more likely to succeed; authors call it a chicken-and-egg problem)
- QSM (Kate Armel) 2009, company blog, https://www.qsm.com/blog/2025/empirical-examination-brooks-law (large teams: no notable difference in duration, more defects, 3 to almost 8 times the cost)

Abstract only (marked on the page)
- Love, Ika & Ahiaga-Dagbui 2019, https://econpapers.repec.org/RePEc:eee:transa:v:126:y:2019:i:c:p:397-408
- Gut & Goldman 2024, https://arxiv.org/pdf/2408.04782 (instrumentation bias weighs more than sampling bias)
- Sjøberg 2018, doi 10.1145/3239235.3239238 (8,000+ work items, five teams, four years: less in progress goes with shorter lead time and lower productivity)
- Halkjelsvik & Jørgensen 2012, doi 10.1037/a0025996
- Love & Ahiaga-Dagbui 2018, https://econpapers.repec.org/RePEc:eee:transa:v:113:y:2018:i:c:p:357-368 ; Love, Sing, Ika & Newton 2019, https://econpapers.repec.org/RePEc:eee:transa:v:122:y:2019:i:c:p:1-20 (HK$115 billion, 47% deviated)
- Batselier & Vanhoucke 2016, https://repository.vlerick.com/handle/20.500.12127/5710 ; "56 construction projects" is from the UK report

Not opened: Brooks 1975; Kahneman & Tversky 1979; the 1994 Standish report. Each is used only as the papers above report it.

Left out: the "16,000 projects, 0.5%" figures, McKinsey's IT figures, Abdel-Hamid 1989 (abstract gives no result), the share of IT projects in the tail (denominator unclear).

## Status 2026-12-23 (writer)

Draft complete in both languages; not registered. Checks and open points are in the writer's report.

## Status 2026-12-23 (reviewer)

READY. Verified-By: Claude Code (claude-opus-5-6), independent reviewer. Scope: cold read zh and en, models recomputed in a separate script, research figures against the papers listed above, build, model, browser and canvas checks, every lab at 320 px in both languages.

- **Ch1.** 22% and 54% reproduced. Even-odds estimates of ten unrelated tasks: 16% exponential, 26% gamma, 31% triangular, 34% log-normal at spread 0.3. With common causes the on-time chance climbs back towards 50% in every shape, while the 80% date moves later (70, 79, 83 days). The page now says that 22% rests on independence and what does not.
- **Ch5.** Mean 20 and 80% point 27.6 days confirmed by Little's law on the birth-death chain, an Erlang sum and a separate simulation. The one-person team matters: two interchangeable people per team at the same load give 11 days. Added to the limits, with a tested function.
- **Ch6.** CHAOS: 189% concerns challenged projects only; early or cheap projects do count as successes (the page said they did not); Jørgensen and Moløkken doubt the figure, they do not disprove it; fig. 7 rates are upper limits on one dimension each. "Yours will probably be fine" for IT budgets became "about an even chance", which is what a median of 1.0 supports.
- **Ch7.** Order and content of the dispute corrected: the reply answers the 2018 paper only, denies the either/or and cites interviews. Both baselines named. Price rises removed from what the early baseline counts, since that side uses constant prices.
- **Ch8.** Both LEGO experiments given; division labelled. Added data that seem to point the other way (open-source working paper, vendor blog), with their limits. The replication by Hoess et al. covers ten of the projects.
- **Ch9.** Added the conditions under which reference class forecasting wins, the under-20 warning, and a field study on work in progress.

Recommendations for the registrar

- Hand-offs and queues between teams deserve a concept here (for example `work-handoff-queues`, #ch5), limited to work passing between teams so that the planned queueing essay keeps the theory. `merge-bias-parallel-tasks` should give way: fold its title and aliases into `critical-path-method`, and move "waiting for other teams / 等待其他团队" to #ch5. Not done in REGISTRY.json.
- Move the bare aliases `critical path` and `关键路径` from `ripple-carry-adder` to `critical-path-method`, and give the adder `critical path in digital circuits` / `电路关键路径`. Both sides in one change.
