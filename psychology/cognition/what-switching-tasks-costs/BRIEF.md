# what-switching-tasks-costs: brief and evidence

Law of the page: **"switching cost" names several different things: tenths of a second to change a rule, a lost place after a few seconds' interruption, minutes or more away from a job, and later finishes when jobs are done in rotation. None can be converted into another, and neither "40%" nor "23 minutes to refocus" is what was measured.**

## For the registrar

- `how-the-brain-divides-its-work` is live on the site but not in this clone's registry, so chapter 10 links to it with a plain relative link (`../how-the-brain-divides-its-work/#ch8`). The build warns about it here. Turn it into `[[how-the-brain-divides-its-work#ch8|...]]` when registering.
- "Context switch / 上下文切换" belongs to `process-thread-model`. This page claims only longer forms.
- The Pomodoro Technique (chapter 9) has no concept of its own: six places are taken. If one more is allowed, `pomodoro-evidence` at #ch9 would be worth having for search ("does the pomodoro technique work", "番茄工作法有用吗").
- `interruption-return-time` is a concept id the brief did not list; it holds the "23 minutes" and attention residue searches.
- Related essays, named here only and not linked on the page: `what-keeps-us-going` (motivation; people return to interrupted tasks, no memory advantage for unfinished ones, so this page does not use the Zeigarnik effect to explain residue) and `why-projects-run-late` (work in progress, hand-off queues).

## Chapters

1 test yourself; 2 the laboratory cost, preparation, and the origin of 40%; 3 the bottleneck, driving, music and podcasts; 4 short interruptions and lost places; 5 the "23 minutes" (and the IQ claim); 6 attention residue, chosen and imposed interruptions, when they help; 7 rotation makes jobs late; 8 heavy media multitaskers; 9 Pomodoro, notifications, protected time; 10 frontier; 11 what to do, each marked tested, partly tested or inference.

## Models

| Lab | What it is | Checked against (tests/models.cjs, tests/browser.cjs) |
|---|---|---|
| ch1 reaction-time test | two rules, two keys; 12 practice trials (4 in later rounds), then 1 + 24 same + 24 other in random order; 1 s from answer to digit; medians of correct trials; bootstrap range. In memory only | labels recomputed for 400 random orders; scoring by hand; invented readers from a separate sampler with known costs of 0, 200 and 350 ms and two shapes; in the browser, a scripted reader with a 250 ms difference, by keyboard and by touch |
| ch3 bottleneck | look, decide, act; one decision at a time. Stage lengths ours | stepped simulation, one millisecond at a time |
| ch4 place marker | log-odds lead fades at a steady rate. 2% base rate close to the published 2.0% and 1.8%; the shape ours; rate set from 2.8 s = 2 times | the other published point, 4.4 s = 3 times (model 2.9 to 3.0 for base rates 0.5% to 5%; from unrounded rates 6.0% against 5.8% observed); stepped odds; random draws |
| ch7 rotation | exact schedule of 2 to 5 jobs with minutes lost per switch, all ours | minute-by-minute walk; Coviello et al.'s printed example, 19.5 against 15 days |

Also computed: a log-normal through Mark et al.'s mean and standard deviation (middle about 11 min; the shape is our assumption, said on the page); 53% for random pairs at r = 0.09 (bell-shaped, said on the page); shares of 25, 30 and 43% from Rubinstein et al.'s experiment 1: extra time per card over time per card, table 2 (our arithmetic, said on the page). An earlier draft divided the cost per switch by the time per card and had 26, 32 and 45%.

Own settings in prose: 10 minutes lost per switch, thin slices of 24 minutes, a switch every three minutes at 0.6 s.

## Proposed edges (from > to : type)

- memory-attention/working-memory-attention > dual-task-interference : related (ch3)
- how-an-os-shares-a-cpu/process-thread-model > task-switch-cost : related (ch2, a comparison only)
- signal-detection/signal-detection-theory > task-switch-cost : related (ch1, speed against accuracy)
- task-switch-cost > dual-task-interference : related (ch3)
- interruption-sequence-errors > interruption-return-time : related (ch5)
- how-an-os-shares-a-cpu/multilevel-feedback-queue > work-in-progress-juggling : related (ch7)
- how-to-read-a-medical-study/meta-analysis-forest-plot > media-multitasking-evidence : applies (ch8)
- how-we-know-what-causes-what/statistical-power-replication > media-multitasking-evidence : applies (ch8)
- how-habits-form/habit-change-friction-if-then > interruption-return-time : related (ch9)
- task-switch-cost > attention-frontier-at-work : related (ch10)

## Pages that should link back

memory-attention, how-an-os-shares-a-cpu (ch1 or ch3), how-habits-form (ch6), how-the-brain-divides-its-work (ch8), numbers-lie, how-we-know-what-causes-what (ch6).

## Sources (all retrieved 2026-12-23)

Read in full or in the relevant parts
- Rubinstein, Meyer & Evans 2001, JEP:HPP 27(4) 763-797, http://www.apa.org/pubs/journals/releases/xhp274763.pdf (web archive copy). n = 12, 36, 36, 24; mean costs 975, 653, 614, 1,096 ms; lowest cell 63 ms; experiment 1 alternating times 2,094, 1,830, 3,080 with costs 545, 582, 1,386. No "40%", no "productive time". Its account of Allport et al. 1994 (180 and 135 ms) is used in fig. 3; Allport was not opened.
- APA web page "Is Multitasking More Efficient?", http://www.psychologymatters.org/multitask0306.html (web archive, 15 June 2006): "Meyer has said that even brief mental blocks created by shifting between tasks can cost as much as 40 percent of someone's productive time." Later copy: https://www.apa.org/topics/research/multitasking . Not the earliest: see CNN below. The APA press release of August 2001 has "several tenths of a second".
- CNN, "Study: Multitasking is counterproductive", 7 August 2001, https://www.cnn.com/2001/CAREER/trends/08/05/multitasking.study/index.html : Meyer, "Not being able to concentrate for, say, tens of minutes at a time, may mean it's costing a company as much as 20 to 40 percent". The earliest place found, not proof that it is the first.
- Mark, González & Harris 2005, 10.1145/1054972.1055017, https://www.interruptions.net/literature/Mark-CHI05-p321-mark.pdf . 24 people; 57% interrupted; 77.2% resumed the same day; 25 min 26 s (sd 54 min 48 s); 2.26 other working spheres, which informants called "very detrimental"; about 25 hours 42 minutes of observation per person. One outsourcing company, two teams.
- Gallup Business Journal interview with Gloria Mark 2006, https://news.gallup.com/businessjournal/23146/too-many-interruptions-work.aspx . 36 people; 81.9%; 23 min 15 s.
- Mark, Gudith & Klocke 2008, 10.1145/1357054.1357072, https://www.ics.uci.edu/~gmark/chi08-mark.pdf . 48 people; 22.77 against 20.31 and 20.60 min. "23 minutes" is not in it.
- Iqbal & Horvitz 2007, https://www.microsoft.com/en-us/research/wp-content/uploads/2016/11/CHI_2007_Iqbal_Horvitz.pdf . 27 users, two weeks. Away 9 min 33 s (email) and 8 min (chat); resumption phase 10 min 58 s to 16 min 33 s.
- Wilson 2010, note on the "Infomania" experiment, https://litfl.com/wp-content/uploads/2020/12/Infomania_experiment_for_HP.pdf . 8 people, 143.38 and 132.75.
- Leroy 2009, 10.1016/j.obhdp.2009.04.002; read as the manuscript under review, https://fscourses.s3.ca-central-1.amazonaws.com/TAOF/sophie+Leroy+rgdt6.pdf , labelled so on the page. Study 1: n = 78, 55.30 (20.04) and 44.71 (18.39); finished under time pressure 64.57, finished without it 46.97. Study 2: n = 84; words from the first task recognised in 571 ms (unfinished), 572 ms (finished, no pressure), 651 ms (finished under pressure).
- Katidioti et al. 2016, https://www.interruptions.net/literature/Katidioti-ComputHumBehav16.pdf . n = 28 and 21; 20.79, 23.36, 24.83 s (experiment 1); about 1.6 s to resume (fig. 8).
- Parry & le Roux 2021, https://cyberpsychology.eu/article/view/13303 . 118 assessments; z = .138 overall, .091 performance tests, .031 task management (not significant).
- Vasilev, Kirkby & Angele 2018, 10.1177/1745691617747398 . 65 studies; lyrics -0.35, intelligible speech -0.34, music -0.19, noise -0.17.
- Kämpfe, Sedlmeier & Renkewitz 2011, https://gwern.net/doc/music/music-distraction/2011-kampfe.pdf
- Coviello, Ichino & Persico, NBER working paper 16502, https://www.nber.org/papers/w16502 . The judges are in this paper; published as "The Inefficiency of Worker Time Use", JEEA 13(5), 2015, 10.1111/jeea.12129 (abstract read). The AER 2014 article is the theory.
- NHTSA, Distracted Driving in 2024, DOT HS 813 790, https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813790 . 3,208 killed; 8% of fatal crashes; 437 killed with phone use; underreporting; 10,546 deaths estimated for 2019 by another method.
- Great Britain 2025, https://www.gov.uk/government/statistics/reported-road-casualties-great-britain-final-results-2025/rrcgb-2025-risk-behaviours-and-circumstances . Mobile device in 3.2% of 996 fatal collisions; the factor also covers pedestrians.
- Smits et al. 2025, 10.3390/bs15070861 (94 students, 2 h, randomised); Göksu et al. 2026, 10.3390/bs16071158 (176 analysed, randomised, 12/3 schedule).

- Altmann et al. 2014, 10.1037/a0030986, https://www.interruptions.net/literature/Altmann-JExpPsycholGen14.pdf . n = 200 and 100; 4.36 s: 5.8% against 1.8%; 2.76 s: 4.3% against 2.0%.
- Ophir et al. 2009, 10.1073/pnas.0903620106 (19 and 22, then 15 and 15 per group); Wiradhany & Nieuwenstein 2017, 10.3758/s13414-017-1408-4 (13 + 10 and 19 + 11 people; the 39 effect sizes include their own).
- Rioja et al. 2023, 10.1037/tmb0000106, https://pmc.ncbi.nlm.nih.gov/articles/PMC7614709/ . n = 924; r = .21 on a sustained-attention test, stronger in the MTurk sample.

Abstract only (listed in the footer)
- Rogers & Monsell 1995, 10.1037/0096-3445.124.2.207 ; Monsell 2003, 10.1016/S1364-6613(03)00028-7 ; Kiesel et al. 2010, 10.1037/a0019842
- Schumacher et al. 2001, 10.1111/1467-9280.00318 ; Tombu & Jolicoeur 2004, 10.1037/0096-1523.30.5.795
- Pronk et al. 2020, 10.3758/s13428-019-01321-2 (web timing overestimates; differences less affected)
- Caird et al. 2018, 10.1177/0018720817748145 ; Simmons et al. 2016, 10.1016/j.aap.2015.11.015 ; Drews et al. 2008, 10.1037/a0013119
- Souza & Barbosa 2023, 10.5334/joc.273 ; Wolpaw et al. 2022, 10.7759/cureus.31289 ; Jabbari et al. 2025, 10.1371/journal.pone.0331299
- Monk et al. 2008, 10.1037/a0014402 (interruptions of up to 1 min; the abstract gives no resumption time) ; Foroughi et al. 2014, 10.1177/0018720814531786 ; Foroughi et al. 2015, 10.1037/xge0000074 ; Guo et al. 2021, 10.1016/j.apergo.2021.103506 ; Westbrook et al. 2010, 10.1001/archinternmed.2010.65
- Leroy & Glomb 2018, https://ideas.repec.org/a/inm/ororsc/v29y2018i3p380-397.html ; Newton et al. 2020, 10.1037/apl0000428
- Puranik et al. 2021, 10.1037/apl0000875 ; Lu, Akinola & Mason 2017, 10.1016/j.obhdp.2017.01.005 , with one successful repeat listed at https://forrt.org/flora-replication-atlas/doi/10.1016/j.obhdp.2017.01.005/ ; Sio et al. 2024, https://clok.uclan.ac.uk/50930/
- Nuhn & Ohly 2025, 10.1027/1866-5888/a000373 (152 knowledge workers, randomised)
- Kong et al. 2023, 10.1007/s10648-023-09746-0 : only a search summary of the abstract was seen, and the page says so. Chen et al. 2025, 10.1007/s12144-025-07624-2, a further pooling, could not be opened and is not on the page.
- Sanbonmatsu et al. 2013, 10.1371/journal.pone.0054402 ; Watson & Strayer 2010, 10.3758/pbr.17.4.479
- Biwer et al. 2023, 10.1111/bjep.12593 ; Albulescu et al. 2022, 10.1371/journal.pone.0272460
- Fitz et al. 2019, https://scholars.duke.edu/publication/1402953 ; the abstract there says both "productive" and "lower productivity"; the authors' own summary says people felt more productive: https://communities.springernature.com/posts/batching-notifications-can-improve-attention-well-being-and-productivity
- Dekker et al. 2025, 10.1080/15213269.2024.2334025 ; Ohly & Bastin 2023, 10.1002/1348-9585.12408 ; Das Swain et al. 2023, https://www.microsoft.com/en-us/research/?p=926838

Replications of Leroy 2009: three searches and the FORRT replication atlas found no direct repeat; the reviewer checked two more searches, Europe PMC and the titles of 356 citing works, also without one. Not on the page: a Utrecht student thesis (91 people, https://studenttheses.uu.nl/handle/20.500.12932/34784) that reportedly found no residue effect after instant messaging, seen only as a search excerpt; and a 2017 student paper, "Attention Residue: An Inquiry into Attention Carryover", not found. The page says "I found no report", not that none exists.

Left out: per-task crash odds ratios (seen only second-hand); group sizes in Ophir et al.; an Ogut 2025 review of Pomodoro (its "three trials, n = 87" look like Biwer's single study); Kushlev & Dunn 2015 (abstract page blocked); willpower depletion and the Zeigarnik effect as explanations.

## Status 2026-12-23 (writer)

Draft complete in both languages; not registered. Check results and open points are in the writer's report.

## Status 2026-12-23 (reviewer)

READY. Cold read in both languages, then sources and models. Main corrections: the "40%" is traced to a CNN report of August 2001 ("as much as 20 to 40 percent"), not a 2006 page; Leroy 2009's gain from finishing came from people who finished under time pressure; chapter 8 now reports stronger results as well (Kong 2023, Rioja 2023); chapter 4 gives the real error rates and says the two points come from two experiments; shares in chapter 2 recomputed (25, 30, 43%); alert times 19 to 26 minutes; the closing paragraph no longer says that most time is "lost" by keeping jobs open, since the arithmetic shows delay, not loss. The test buttons also answer to Enter, Space and screen readers.

Checks on the final build: build-pages --check OK; tests/models.cjs 636/636; tests/browser.cjs 285/285; canvas sweep PASS, 864 states. A full round with real key presses (1280, en) and with real taps (320, zh): no request sent, storage unchanged.

Still unverified: Kong 2023 beyond a summary of its abstract; Chen 2025 not opened; Leroy 2009 in its published form; Lu 2017's abstract not reopened by the reviewer; the Utrecht thesis.

Verified-By: Claude Code (claude-opus-5-6), independent reviewer session, not the writer; scope: prose in both languages, sources, models, registry ids and aliases, browser, real input and canvas checks
