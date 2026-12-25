# BRIEF · tech/devices/what-a-smartwatch-can-measure

智能手表准吗：心率、血压、睡眠和卡路里是怎么测的 / How Accurate Are Smartwatches? What They Measure and What They Guess.
Brief: `gap-directions-track-b.md` B1. Writer: Claude Code (claude-opus-5-6), 2026-12-23. Facts in the brief were treated as unchecked.

Question: which numbers on a watch are measured and which are guessed?
Chapters: 1 sensors · 2 green light · 3 heart rate in motion · 4 heart rate variability · 5 blood oxygen and skin tone · 6 calories ·
7 stress, sleep, VO2 max · 8 blood pressure without a cuff · 9 how often an alert is right · 10 open questions · 11 reading the data, seeing a doctor.

Boundary: `what-sleep-does` owns sleep stages (one paragraph here), `what-exercise-changes` owns VO2 max physiology, `what-stress-does` owns stress,
`bayes-diagnostics` owns the predictive value. This page owns the chain from sensor to number. No brand is ranked; no normal-range table for HRV.

## Data (data.js) and licence

PPG-DaLiA, Reiss, Indlekofer and Schmidt 2019, UCI Machine Learning Repository, https://doi.org/10.24432/C53890 ,
page https://archive.ics.uci.edu/dataset/495/ppg+dalia . Licence checked on that page on 2026-12-23: **Creative Commons Attribution 4.0 International**.
The readme in the archive adds no licence terms and asks for a citation of Reiss et al. 2019, Sensors 19(14):3079 (10.3390/s19143079).
15 people; wrist Empatica E4 (a research band); reference heart rate from a chest ECG in 8 s windows every 2 s. Only participant S10 is used.
Changes: pulse signal averaged 64 to 32 Hz, acceleration reduced to magnitude, means removed, rounded; RR = first 300 gaps from 20 s into sitting.
Excerpts are windows 273 (sitting), 4009 (walking), 720 and 726 (stairs); window k starts at 2k seconds. Acceleration magnitude is stored times 1,000.
The four excerpts were picked by hand to show one case each; the page says so and gives the rate over all windows (figure 3).
Attribution, licence and changes are stated in data.js and in the page footer in both languages.

## Models (models.js, checked by tests/models.cjs)

| Ch | Model | From a source | Chosen by the writer | Tested against |
|---|---|---|---|---|
| 3 | strongest rhythm, 8 s Hann window, 40-200 a minute; optional subtraction of the arm's spectrum | 8 s windows as in PPG-DaLiA | pulse shape, noise, swing, subtraction rule | injected heart rate over 13 x 11 settings and 3 seeds; ECG of the excerpts; autocorrelation |
| 4 | RMSSD; merge of two gaps; 20% filter; timing noise adds 6 j² | definition (Shaffer and Ginsberg) | filter limit, 10 ms noise | ten beats by hand; simulation |
| 6 | 5 kcal per litre; oxygen use linear in heart-rate reserve | VO2max 52.8 ± 8.48 (Shcherbina, men); 208 - 0.7 age (Tanaka); spread 10 bpm (Kasiak RMSE 9.1-10.5) | rest 65, age 40, 80 kg, linearity (Vehrs 2022 finds it is not exact) | hand values at rest and maximum; analytic median error; settings swept; published device errors shown beside it |
| 8 | calibration + k x change + noise | k = 0.66 / 0.49 is arithmetic from Walzel's 3.4 / 5.1 mmHg at 10 mmHg, a setting and not a measured tracking ability | variation 7, noise 5, calibration 118 | Walzel; simulation. The slope regresses on the cuff reading, so cuff noise of 4 to 5 mmHg alone gives 3.4 even for a perfect watch (`cuffNoise()`, simulated in the tests): stated on the page |
| 9 | exact Bayes; independent repeats; exact binomial interval | sensitivity and specificity from FDA K250507 and K212516; prevalence from Cohen 2026 and Lowres 2019 | | FDA's own PPV 70.9%; Cohen 47 / 10 / 81 / 34%; counting |
| 11 | random plus fixed error | | 6 and 3 | sum of variances |

## Sources: claim, where, how read

| Claim on the page | Source | Read |
|---|---|---|
| the E4 pulse signal combines green and red light in the maker's own algorithm | https://www.empatica.com/blog/decoding-wearable-sensor-signals-what-to-expect-from-your-e4-data/ | page |
| outdoor ride, nearly half gravel | Reiss 2019, PMC6679242 | parts |
| green light, conditions that stop a reading, HRV when still | https://support.apple.com/en-ie/HT204666 | page |
| sources of PPG error, melanin | Fine 2021, 10.3390/bios11040126 | abstract |
| 60 people, seven devices; HR 1.8 to 5.5%, energy 27.4 to 92.6%; skin tone; exercise bike; VO2max table | Shcherbina 2017, PMC5491979 | full text |
| 53 people, six devices, 30% higher in activity; at rest 4.4 to 10.2 (consumer), 11.3 and 16.5 (research), 8.6 and 10.6 by skin tone; p = 0.634 (marginal model); five of six in darkest groups | Bent 2020, PMC7010823 | full text |
| 10 studies, 469 people, 4 / 4 / 2, inconclusive | Koerber 2023, PMC9662769 | abstract and parts |
| 158 publications; 56.5% of 177; 9.2% of 305; 54.1% under, 36.7% over | Fuller 2020, PMC7509623 | parts |
| RMSSD definition, two artefacts, length norms | Shaffer and Ginsberg 2017, PMC5624990 | parts |
| RMSSD robust, 10 people | Sheridan 2020, PMC7538246 | abstract |
| 13 adults, 536 nights, five devices | Dial 2025, 10.14814/phy2.70527 | abstract |
| 8.2 million Fitbit users, age and time of day | Natarajan 2020, 10.1016/S2589-7500(20)30246-6 | abstract |
| red and infrared, ratio, calibration on volunteers | Moon 2026, PMC13298035 | parts |
| 49 adults, four oximeters, 0.4% / 82.4%, limits -10.29 to 9.95 sitting | Miller 2026, 10.3389/fdgth.2026.1909802 | abstract and parts |
| 32 studies, 6,505 people, +1.11 (0.29 to 1.93) | Shi 2022, 10.1186/s12916-022-02452-8 | abstract |
| missed low oxygen 28.5 / 30.2 / 29.8 / 17.2%, self-reported race and ethnicity | Fawzy 2022, PMC9257583 | abstract |
| do not rely only on an oximeter | https://www.fda.gov/medical-devices/products-and-medical-procedures/pulse-oximeters | page |
| maximum heart rate formula and its error | Tanaka 2001 PMID 11153730; Kasiak 2023 PMC10146295 | abstract |
| Pixel Watch 3: MAPE 15.02%, -72.75 to 55.88 kcal; VO2max limits | Lambe 2026, 10.1371/journal.pone.0356808 | abstract; figure 7's mean (-0.5) is the published bias, -0.53 |
| Apple Watch Series 10 VO2max, 40 adults | Lambe 2026, PMC13141568 | abstract |
| VO2max review, 14 studies | Molina-Garcia 2022, PMC9213394 | abstract |
| 34 adults, seven devices, 0.93; 0.18 to 0.54 | Chinoy 2020, 10.1093/sleep/zsaa291 | abstract |
| stages 50 to 86% | Robbins 2024, PMC11511193 | abstract |
| 781 students, watch stress and reports do not overlap | Siepe 2025, 10.1037/abn0001013 | abstract |
| what changes the pulse wave | Cisnal 2026, PMC13669345 | parts |
| 28-day calibration | https://www.samsung.com/us/support/answer/ANS10010530/ ; https://www.samsung.com/us/apps/samsung-health-monitor/ | pages |
| cleared in South Korea, April 2020 | https://news.samsung.com/global/samsung-announces-blood-pressure-monitoring-application-for-galaxy-watch-devices | maker's announcement |
| US rollout from 31 March 2026, not for diagnosis or treatment | https://news.samsung.com/us/samsung-blood-pressure-monitoring-feature-available | maker's announcement |
| Watch D2: air bag in the strap, EU medical device certification | https://consumer.huawei.com/my/wearables/watch-d2/ | maker's page |
| FDA general wellness guidance, 6 January 2026 | https://www.fda.gov/media/90652/download | document |
| Galaxy Watch 5, 37 people; limits 5 and 8 | Walzel 2026, PMC12833194 | parts |
| extra tests for cuffless devices | ESH 2023, PMID 37303198 | abstract |
| FDA warning September 2025 | https://www.fda.gov/medical-devices/safety-communications/do-not-use-unauthorized-devices-measuring-blood-pressure-fda-safety-communication | page |
| AHA statement December 2025 | https://newsroom.heart.org/news/cuffless-blood-pressure-technologies-in-wearable-devices-show-promise-to-transform-care | press release |
| ESC statement February 2026 | https://esc365.escardio.org/journal/92047 | abstract |
| upper-arm cuff, 135/85, 140/90, no symptoms | https://www.nhs.uk/tests-and-treatments/blood-pressure-test/ | page |
| hypertension alert: 1,863 people, 41.2 / 92.3%, 86.4% after six windows (n = 187), 92.5% with normal pressure (n = 121), most false alerts in month one | https://www.accessdata.fda.gov/cdrh_docs/pdf25/K250507.pdf | document |
| 14 to 47%, 45 to 81% | Cohen 2026, 10.1001/jama.2025.26925, via https://healthcare.utah.edu/newsroom/news/2026/02/new-study-reveals-gaps-smartwatchs-ability-detect-undiagnosed-high-blood | press release, and https://www.aafp.org/pubs/afp/afp-community-blog/entry/smartwatch-screening-for-hypertension.html : second-hand, no abstract, text not reachable; both give the same figures, also 10% and 34% after no alert |
| rhythm alert 124/140, 290/292 | https://www.accessdata.fda.gov/cdrh_docs/pdf21/K212516.pdf | document |
| new AF at one screen 0.34% / 1.44% | Lowres 2019, PMC6760766 | abstract and parts |
| hypertension alert: 2,229 enrolled, 130/80, age 22 and over; higher sensitivity and lower specificity at 60 and over | K250507 | document |
| Apple Heart Study; Fitbit study | Perez 2019, 10.1056/NEJMoa1901183; Lubitz 2022, 10.1161/CIRCULATIONAHA.122.060291 | abstract |
| screening evidence insufficient | https://uspstf.ahrq.gov/uspstf/recommendation/atrial-fibrillation-screening | page |
| 7 trials, 77,526 people, RR 0.95 (0.89 to 1.01) | PMC13782170 | abstract |
| no authorised glucose watch | https://www.fda.gov/medical-devices/safety-communications/do-not-use-smartwatches-or-smart-rings-measure-blood-glucose-levels-fda-safety-communication | page |
| when to see a doctor | https://www.nhs.uk/conditions/atrial-fibrillation/ ; https://www.nhs.uk/symptoms/heart-palpitations/ | pages |
| alert: talk to your doctor; not constantly checking; no heart attacks | https://support.apple.com/en-us/120276 | page |

Left out for want of support: the 11.7 / 3.6% figures often quoted from Sjoding 2020 (full text not reachable), NHS oxygen thresholds (written for finger
devices), Chinese blood pressure guideline (text not found), notification rates by age in the Apple Heart Study (press only).

## Graph

Concepts: photoplethysmography, motion-artefact-cadence-lock, heart-rate-variability-rmssd, pulse-oximetry-two-colours,
energy-expenditure-estimate-error, wearable-alert-predictive-value, wearable-frontier. Ids and aliases checked: no collision in this clone's registry or the two newer copies beside it.

Proposed edges (from > to : type, chapter)
- `photoplethysmography` > `fourier`'s concept of splitting a signal into rhythms : ref, ch 2
- `photoplethysmography` > `sampling`'s sampling-theorem concept : ref, ch 2
- `motion-artefact-cadence-lock` > `photoplethysmography` : seeAlso, ch 3
- `heart-rate-variability-rmssd` > `photoplethysmography` : seeAlso, ch 4
- `pulse-oximetry-two-colours` > `photoplethysmography` : seeAlso, ch 5
- `energy-expenditure-estimate-error` > `vo2max-oxygen-chain` : ref, ch 6 and 7
- `wearable-alert-predictive-value` > `positive-predictive-value` : ref, ch 9
- `wearable-alert-predictive-value` > `base-rate-neglect` : ref, ch 9
- `wearable-alert-predictive-value` > `signal-detection-theory` : ref, ch 9
- `wearable-frontier` > `sleep-stages-cycle` : ref, ch 7

Pages that should link back: what-sleep-does (ch 4, trackers), what-stress-does (ch 10, stress score), what-exercise-changes (ch 2, VO2 max on a watch),
bayes-diagnostics (step 3), numbers-lie (c6), inside-a-phone (sensors).

## At registration

- `what-sleep-does` and `what-stress-does` are live but not in this clone's registry, so chapter 7 links to them with plain relative links
  (`#ch4`, `#ch10`). Turn them into `[[what-sleep-does#ch4|...]]` and `[[what-stress-does#ch10|...]]`, and add both to relatedPages.

Status 2026-12-23 (writer): complete in both languages; waiting for review. Not registered.

## Review

- Data: all four excerpts, the 300 gaps and the table for the eight activities were recomputed with separate code from participant S10 in an
  unofficial CC BY 4.0 mirror (huggingface.co/datasets/dronefreak/PPG-DaLiA), and match exactly. The UCI archive itself was too slow to fetch.
  `data.js` has a fifth count: windows on the arm's strongest rhythm itself (54 of 230 on stairs; 95 with its half and double).
- Changed: the 66% in chapter 8, legal status by country, the emergency list, silence and symptoms, what a no-alert leaves, device names for
  each study, the skin-tone wording, the screening trials (ECG in older adults, not watches), the definition of locking on to the arm.
- Not opened: the JAMA letter itself; regulators' registers for the Samsung and Huawei features.

Status 2026-12-23 (reviewer): READY. Not registered.
Verified-By: Claude Code (claude-opus-5-6, thinking unavailable), independent review: sources, data reproduction, models, both languages, browser at 1280, 390 and 320 px

## Safety reading, 2026-12-24

No doctor has reviewed this page. The first screen now says so (key `hero.nodoc`, the same sentence on every medical page).
- Chapters 5 and 11: nhs.uk shortness of breath (30 January 2024), heart palpitations (17 March 2026), chest pain; cdc.gov stroke signs (15 December 2026).

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Ch11 asks what the readings can and cannot show; the triage list is gone; palpitations in the words of the NHS (reviewed 17 March 2026). Ch5 and ch9 no longer tell the reader what to do.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
