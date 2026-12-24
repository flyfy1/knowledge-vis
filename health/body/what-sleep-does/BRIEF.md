# BRIEF · health/body/what-sleep-does

睡眠的几个阶段：深度睡眠和快速眼动睡眠各在做什么 / Stages of Sleep: What Deep Sleep and REM Do.
Brief: `.agent/kg-1222/gap-directions-261223.md` G14; search evidence `keywords-261223/REPORT.md` sections 3, 4 and 6.
Writer: Claude Code (claude-opus-5-6), 2026-12-23. Sources were opened while writing; the table says abstract or full text.

Question: we seem to do nothing for a third of every day; why does the body insist on it?
Chapters: 1 the stages · 2 is a cycle 90 minutes · 3 deep sleep and REM · 4 trackers · 5 memory · 6 does the brain wash itself ·
7 six hours for two weeks, catching up · 8 how much sleep, how much deep sleep · 9 does short sleep cause illness ·
10 why we sleep: known, disputed, open · 11 when to see a doctor, insomnia guidelines, drowsy driving.

Boundary: the held draft `biology/body/why-we-get-sleepy` owns sleep pressure, the body clock, naps, all-nighters, jet lag and caffeine.
This page does not link to it, and a test checks that no concept id or alias is shared. Chapter 7 touches catching up at the weekend only
through measured performance, metabolism and mortality.

## Data (data.js)

Sleep-EDF Database Expanded 1.0.0, PhysioNet, https://physionet.org/content/sleep-edfx/1.0.0/ , Open Data Commons Attribution License 1.0.
Cassette study 1987-1991. All 39 nights of the 20 people aged 25-34, plus twelve 30 s epochs and five 6 s excerpts from SC4002.
Changes: stages 3+4 merged, movement time counted as wake, night = first sleep after the listed lights-off to the last sleep before
60 min of unbroken wake. Epochs were drawn at random with a fixed seed from the middle of unbroken runs of each stage, at least 10 min
apart. The identifiers are the database's own public record numbers.

## Models (models.js, checked by tests/models.cjs)

| Ch | Model | From a source | Chosen by the writer | Tested against |
|---|---|---|---|---|
| 1, 2, 8 | counts on 39 real nights; alarm cuts the recording | cycle rule after Feinberg and Floyd | 15 min / 5 min limits, night cropping | Cajochen median 96; NHLBI 80-100 min |
| 1 | memoryless Markov chain | | transition counts from the same nights | even spread, 1/3 |
| 4 | share of slow waves, 0.5-2 Hz, 75 µV, 20% | scoring rule (StatPearls) | Fourier band filter; frontal-polar lead, not the standard one | technician's stages; sines |
| 4 | tracker | Robbins 2024 table 2, means and SDs | independent error per cell; default night 45/245/95/95 min, picked so that the table gives back the reported biases | biases reported in the same paper: a consistency check, not independent |
| 5 | power of a two-group study | g = 0.277 (Newbury 2021) | normal approximation | simulation |
| 7 | lapses = a (8.2 d - sleep) | need 8.2 h, efficiencies 97/91/84% (Van Dongen 2003 review) | slope a fitted to points read by eye off figure 1a | slope refitted without the 6 h group predicts that group |
| 9 | healthy and ill groups with different spreads | | all parameters | Yin 2017 per-hour ratios, Cappuccio 2010 intervals |

## Sources: claim, where, how read

| Claim on the page | Source | Read |
|---|---|---|
| 80-100 min, 4-6 cycles, deep sleep early, REM late, limp muscles, temperature | https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep | page |
| N2 about half; spindles and K-complexes; slow-wave rule | https://www.statpearls.com/point-of-care/20917 | page |
| median cycle 96 min, 6,064 cycles, 369 people | Cajochen 2024, PMID 37914631 | abstract |
| deep sleep and age; -10 min sleep a decade | Ohayon 2004 PMID 15586779; Boulos 2019 PMID 31006560 | abstract |
| 149 men, deep sleep and growth hormone | Van Cauter 2000 PMID 10938176 | abstract |
| REM first described 1953; dreams outside REM about 50% | PMID 14627774; Nielsen 2000 PMID 11515145 | abstract |
| acting out dreams | Boeve 2013 PMID 23578773; AASM guideline, Howell 2023 PMID 36515157 | abstract |
| scorers 82.6 / 67.4 / 63.0% | Rosenberg and Van Hout 2013 PMID 23319910 | abstract |
| three trackers, funding | Robbins 2024 PMC11511193 | full text |
| sham feedback, 63 people | Gavriloff 2018 PMID 29989248 | abstract |
| three rats | Wilson and McNaughton 1994 PMID 8036517 | abstract |
| cues in sleep g 0.29, 91 experiments | Hu 2020 PMID 32027149 | abstract |
| 0.621 / 0.277, bias and low power | Newbury 2021 PMID 35238586 | abstract |
| restriction 0.29 | Crowley 2024 PMID 39427809 | abstract |
| failed replications; 159-person nap study | Cordi and Rasch 2021 PMID 32711356; Cordi 2021 PMID 33590257 | abstract |
| preregistered online study | Petzka 2023 PMC10547377 | abstract |
| REM and memory contradictory | Siegel 2001 PMID 11691984 | abstract |
| +60% space, mice | Xie 2013 PMID 24136970 | abstract |
| clearance lower in sleep, mice | Miao 2024 PMC11156584 | full text |
| rebuttal; vessel pump, mice | PMC12340669; Hauglund 2025 PMID 39788123 | full text; abstract |
| fluid waves in people | Fultz 2019 PMID 31672896 | abstract |
| one night awake, 20 and 12 people | Shokri-Kojori 2018 PMID 29632177; Lyckenvik 2025 PMID 40830882 | abstract |
| 39 randomised, 38 analysed, company funded; raw overnight changes not significantly different, result is model-based | Dagum 2026 PMC12847902 | full text |
| tracer clears more slowly after a night awake, 7 v 17 people | Eide 2021 PMID 33829232 | abstract |
| rates similar, conclusions opposite, no shared standard | Cho 2026 PMID 42876149, PMC13840395 | abstract, part of full text |
| inflammation, updated experiments | Ballesio 2025 PMC12856123 | full text |
| 6 h like one night awake, 4 h like two | Van Dongen 2003 (Sleep), https://www.med.upenn.edu/uep/assets/user-content/documents/VanDongen_etal_Sleep_26_2_2003.pdf | full text |
| deep sleep 13-23%, about 50 min in 6-7 h | National Health Commission press conference 2026-03-18, https://m.gmw.cn/2026-03/23/content_38663420.htm | press report |
| adults 7-8 h, older 6-7 h; when to seek help | 睡眠健康核心信息及释义, 2025; https://m.gmw.cn/toutiao/2025-03/21/content_37916438.htm , https://www.peopleapp.com/column/30048575261-500006157223 | press reprint |
| midlife short sleep and dementia | Sabia 2021 PMID 33879784 | abstract |
| 48 adults, "up to 2 nights", sleepiness levels off | Van Dongen 2003 PMID 12683469 | abstract |
| model, figure 1a, 21.9 / 82.6% | https://www.med.upenn.edu/uep/assets/user-content/documents/Van_Dongen_etal_SleepBiolRhy_1_2003.pdf | full text |
| stable individual differences | Van Dongen 2004 PMID 15164894 | abstract |
| 66 people, plateau | Belenky 2003 PMID 12603781 | abstract |
| catching up | Banks 2010 PMID 20815182; Depner 2019 PMID 30827911; Åkerstedt 2019 PMID 29790200 | abstract |
| 7 or more hours | Watson 2015 PMC4434546; https://www.cdc.gov/sleep/about/index.html | statement; page |
| 5.7-7.1 h; reported 6.8 against measured 6 h | Yetish 2015 PMID 26480842; Lauderdale 2008 PMID 18854708 | abstract |
| U-shaped curve | Cappuccio 2010 PMID 20469800; Yin 2017 PMID 28889101 | abstract |
| genes, trials | Daghlas 2019 PMID 31488267 (full text, PMC6785011: long sleep was not tested genetically); Zuraikat 2024 PMID 37955852; Tasali 2022 PMID 35129580 | abstract |
| colds, vaccines, inflammation | Prather 2015 PMID 26118561; Spiegel 2023 PMID 36917932; Irwin 2016 PMID 26140821 | abstract |
| brain shrinkage; regularity | Fjell 2023 PMID 37798367; Windred 2024 PMID 37738616 | abstract |
| rats kept awake; synapses; local sleep; sound | Rechtschaffen 1989 PMID 2648533; de Vivo 2017 PMID 28154076; Vyazovskiy 2011 PMID 21525926; Wunderlin 2021 PMID 33406249 | abstract |
| insomnia | Trauer 2015 PMID 26054060; Edinger 2021 PMID 33164742; Riemann 2023 PMID 38016484 | abstract |
| when to see a doctor | https://www.nhs.uk/conditions/insomnia/ ; https://www.nhs.uk/mental-health/feelings-symptoms-behaviours/behaviours/help-for-suicidal-thoughts/ ; https://www.nhs.uk/conditions/sleep-apnoea/ | page |
| driving | Tefft 2018 PMID 30239905; https://www.cdc.gov/niosh/motor-vehicle/driver-fatigue/index.html | abstract; page |

From general knowledge, no source opened: grogginess on waking from deep sleep, heart and breathing slowing in detail, the hippocampus-cortex
account beyond the cited papers, and why sleep is costly for animals. The first draft said that no official body gives a deep-sleep figure; the reviewer found the Chinese one above.

## Graph

Concepts: `sleep-stages-cycle` #ch1, `rem-vs-deep-sleep` #ch3, `sleep-memory-consolidation` #ch5, `chronic-sleep-restriction` #ch7,
`sleep-duration-need` #ch8, `insomnia-cbt-evidence` #ch11, frontier `sleep-function-frontier` #ch10.

Proposed edges (from > to : type). Check the target ids against the registry:

- `sleep-stages-cycle` > the Markov-chain concept of `markov-chains` : ref (ch. 1, a fixed table of odds and where it fails)
- `sleep-stages-cycle` > the action-potential concept : ref (ch. 1, what an EEG adds up)
- `sleep-memory-consolidation` > `spacing-effect` : seeAlso (ch. 5)
- `sleep-duration-need` > `confounding-causal-diagram` : ref (ch. 9)
- `sleep-duration-need` > `study-designs-healthy-user` : ref (ch. 9, reverse causation)
- `sleep-duration-need` > `positive-predictive-value` : ref (ch. 4, what a watch calls deep)
- `rem-vs-deep-sleep` > `steady-state-set-point` : ref (ch. 3, temperature)
- `sleep-function-frontier` > `sleep-memory-consolidation` : seeAlso (ch. 10)

Pages that should link back: `why-we-forget` (ch. 1, the bump after a night's sleep, to #ch5), `how-to-read-a-medical-study` (ch. 2, to #ch9),
`bayes-diagnostics` (step 3, to #ch4), `what-stress-does` (ch. 4, to #ch9), `how-habits-form` (ch. 8, to #ch11), `markov-chains` (to #ch1).

## At registration

- Add `category` health, `subtopic` body, `stage` senior, `path`, `tags` and `status` to `page.json`; flip the "no status while a draft" test.
- "are sleep trackers accurate / 睡眠手表准吗" has no concept of its own (limit of seven); the section is #ch4.
- Two raw links in ch. 9 (`what-stress-does`, `how-the-immune-system-decides`) are live on the site but not in this clone's registry, so
  the build warns. Turn them into `[[...]]` links once both are registered, and add them to `relatedPages`.
- `health/body/why-we-age` says that chronic sleep loss raises inflammatory markers; Irwin 2016 found that experimental sleep deprivation
  did not. The 2025 update (Ballesio) found a rise in IL-6 and CRP after several nights of about 4.3 h, not after one night, on few and fragile
  data. This page now states both. The other page was not changed; replacement for its #q5 sentence:
  - en: "Repeated short nights made insulin work less well in small experiments, and several very short nights in a row may raise some blood markers of inflammation, though the studies disagree;"
  - zh: “小型实验里，连续少睡会让胰岛素的效果变差；连着好几晚睡得很少，也可能让某些血液炎症指标升高，不过各项研究结果不一致；”

Status 2026-12-23 (writer): draft complete in both languages; not independently reviewed.

Status 2026-12-23 (reviewer): READY. Claude Code (claude-opus-5-6), a different session from the writer's. Corrected against sources: deep-sleep
range, genetic study and long sleep, 6 h against nights awake, inflammation, the 2026 blood study, tracker agreement; added movements in sleep
to ch. 11 and the Chinese official wording. All 39 nights matched the original PhysioNet hypnogram files; ch. 7 points spot-checked on the figure.
Figure 1 had an unusual N2 stretch, larger than its N3; both were replaced by clearer stretches of the same recording (epochs 0 and 6 in data.js, first 6 s).
Verified-By: Claude Code (claude-opus-5-6), independent review of the zh and en text, sources, models, recordings and browser checks

## Status 2026-12-23 (registrar)

Registered as health/body, stage senior. All 8 proposed edges added after checking each against its chapter. The two raw links in ch. 9 are now
[[what-stress-does]] and [[how-the-immune-system-decides]], and both are in relatedPages of sleep-duration-need. The tag Brain became Brain Waves, so
that "brain" / 脑 still open how-the-brain-divides-its-work; "dream" / 梦 became search names of rem-vs-deep-sleep. Back-links added on why-we-forget
(ch1), how-to-read-a-medical-study (ch2), bayes-diagnostics (step 3), what-stress-does (ch4), how-habits-form (ch8) and markov-chains (step 3).
health/body/why-we-age #q5 was corrected with the wording above, a link to #ch9 and the two sources; see the note in its BRIEF.md.

## Safety reading, 2026-12-24

No doctor has reviewed this page. The first screen now says so in both languages (key `hero.nodoc`, the same sentence on every medical page).
- Emergency numbers: 911, 999, 112 (digital-strategy.ec.europa.eu/en/policies/112, updated 23 November 2026), 120. All opened on 2026-12-24.
- Crisis lines: 12356 (news.cn, 8 May 2025: in use in all 31 provinces since 1 May 2025; beijing.gov.cn, 26 December 2024: at least 18 hours a day; no later national statement of the hours was found), 988 by call or text (nimh.nih.gov/health/find-help), 116 123 at any hour (samaritans.org) and 111 (nhs.uk, help for suicidal thoughts).
- Chapter 11: danger to life now comes first, then the crisis lines. The sleep apnoea signs are credited to the NHS in Chinese too.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Ch11 now explains insomnia, sleep apnoea and moving in sleep instead of telling the reader when to see a doctor; NHS insomnia page (reviewed 19 March 2024); sleep diary from Carney and others 2012 (abstract). The helplines and emergency numbers stay.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
