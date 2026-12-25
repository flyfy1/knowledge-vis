# BRIEF · psychology/motivation/what-keeps-us-going

内在动机和外在动机：干劲是从哪来的 / Intrinsic vs Extrinsic Motivation: Where Motivation Comes From.
Brief: `.agent/kg-1222/gap-directions-261210.md` P4. Writer: Claude Code (claude-opus-5-6), 2026-12-23.

Question: why do we do some things without being asked, and put off others however hard we push?
Chapters: 1 intrinsic vs extrinsic · 2 dopamine, effort and the going rate for time (lab) · 3 why starting is hard (lab) ·
4 the slump in the middle (lab) · 5 autonomy, competence, relatedness at work · 6 rewards and pay (lab) · 7 goals (lab) ·
8 flow · 9 willpower · 10 frontier · 11 what to change about a task you put off (the clinical boundary is one line in the opening note).

## Models (models.js, pinned by tests/models.cjs)

| Ch | Model | Parameters |
|---|---|---|
| 2 | net = worth − hurry/t − rate·t; best t = √(hurry/rate) | All CHOSEN (12, 10, 0.25; dull job worth a third). The writer's simplification of the idea in Niv et al. 2007, not their model |
| 3 | drive = E·V/(1+G·delay) (published form, Steel et al. 2018); daily share m⁴/(m⁴+2⁴); one lost block averaged over all positions | All settings CHOSEN (E 0.8, V 10, G 0.3, 30 days, 9 days of work, 6 lost) |
| 4 | drive at a step = base + 1/steps to the nearest marker; time = Σ1/drive + rests | CHOSEN (48 steps, base 0.2, rest 4). Holds in 15 of 16 settings tried; with very appealing work and the longest rests, not splitting wins, and with no rest the finest split wins; both are said in the text |
| 4 | straight-line check on the stamp cards: about 2% (0.4 day) predicted against 19% observed; the interval implied by t = 2.0 runs from about 0 to 5.8 days, so the line is not excluded | 15.6 and 12.7 days, t = 2.0, 108 people; 20% acceleration from a different set of 949 cards: Kivetz et al. 2006. The comparison is this essay's own |
| 6 | gap in free time = −drop × 0.5^(day/h), compared with three published intervals (children) | Intervals: Deci et al. 1999, Table 7. Exponential recovery, day 4 and day 8 to 14 CHOSEN (the paper gives bands). One quantity only. Half-life of at least about 15 days for every allowed start and test day |
| 7 | reference-point effort, lognormal ability, giving up when more than 15% short | All CHOSEN (own output 10, sd 0.3, extra effort 25%) |

## Source ledger

Full text opened, relevant parts read:
- Deci, Koestner, Ryan 1999: https://leeds-faculty.colorado.edu/dahe7472/deci%201999.pdf . Ch 6, 10: 128 studies; free choice: engagement −0.40 (−0.48, −0.32), completion −0.36 (−0.50, −0.22), performance −0.28 (−0.38, −0.18), expected tangible −0.36 (−0.42, −0.30), unexpected 0.01 (−0.20, 0.22), praise +0.33 (0.18, 0.43; uneven, but printed so in both the text and Figure 1 of the paper); engagement by age: children −0.43, students −0.21; praise by age: students 0.43 (0.27, 0.58), children 0.11 (−0.11, 0.34); self-reported interest: engagement −0.15, completion −0.17, performance −0.01; children, expected tangible rewards: immediately −0.40 (−0.51, −0.29; 30 studies), within a week −0.49 (−0.68, −0.31; 12), later than a week −0.53 (−0.71, −0.35; 12); controlling praise against no feedback −0.44 (−0.82, −0.07; 3 studies).
- Kivetz, Urminsky, Zheng 2006: https://business.columbia.edu/sites/default/files-efs/pubfiles/1200/goalgradient.pdf . Ch 4: 108 people, t = 2.0, medians 15 and 10 days.
- Bonezzi et al. 2011: https://web-docs.stern.nyu.edu/pa/Stuck_in_the_Middle.pdf (https://doi.org/10.1177/0956797611404899). Ch 4: 126, 137 and 69 students; 7.13 words in position 5 against 8.39 and 8.45.
- Emanuel, Katzir, Liberman 2022: https://people.socsci.tau.ac.il/mu/niralib/files/2022/05/Whydopeopleincreaseeffortnearadeadline_May2022.pdf (https://doi.org/10.1037/xge0001218). Ch 4: 311 people, experiments 2 and 4 preregistered, U shape in all four.
- Van den Broeck et al. 2021: https://doi.org/10.1177/20413866211006173 (author version, lirias.kuleuven.be). Ch 1: 124 samples.
- Van den Broeck et al. 2016: https://doi.org/10.1177/0149206316632058 (author version). Ch 5: k 21, N 5,261; 0.29, 0.40, 0.26.
- Slemp et al. 2018: https://pmc.ncbi.nlm.nih.gov/articles/PMC6133074/ . Ch 5: 72 studies; 0.35 self-rated (k 7, N 1,626), 0.15 other-rated or objective (k 7, N 1,633).
- Steel, Svartdal et al. 2018: https://doi.org/10.3389/fpsyg.2018.00327 . Ch 3: formula, 13%.
- Ghibellini, Meier 2025: https://doi.org/10.1057/s41599-025-05000-w . Ch 3: no memory advantage; 67% resume.
- Hyndman, Bisin: https://bpb-us-e1.wpmucdn.com/wp.nyu.edu/dist/c/16384/files/2025/09/Ariely_Replication-1.pdf (2025 manuscript; published in Psychological Science 2026). Ch 3: 120 and 124 people. Burger et al. 2011 (about 40% against over 60%) as described there.
- Clark, Gill, Prowse, Rush: https://doi.org/10.1162/rest_a_00864 (Warwick working paper 396). Ch 7: 0.102 and 0.068 (p = 0.086).
- Dobronyi, Oreopoulos, Petronijevic 2019 (author's PDF, oreopoulos.faculty.economics.utoronto.ca). Ch 7.
- DellaVigna, Pope: https://eml.berkeley.edu/~sdellavi/wp/BehavioralForecastsMar17withOnlApp.pdf . Ch 6: 9,861 workers; 24% and 33%; 35% of experts expected less effort than with no pay.
- Rozental et al. 2018: https://doi.org/10.3389/fpsyg.2018.01588 . Ch 10: 0.34; CBT 0.55 from three studies.
- Ordóñez et al. 2009: https://doi.org/10.5465/amp.2009.37007999 (HBS working paper 09-083). Ch 7: Sears, $147 an hour.

Abstract only:
- Ch 1: Cerasoli et al. 2014 https://doi.org/10.1037/a0035661
- Ch 2: Berridge, Robinson 2016 (PMC5171207); Salamone, Correa 2012 https://doi.org/10.1016/j.neuron.2012.10.021 ; Niv et al. 2007 (PubMed 17031711); Hamid et al. 2016 https://doi.org/10.1038/nn.4173 ; Wardle et al. 2011 https://doi.org/10.1523/JNEUROSCI.4387-11.2011 ; McGuigan et al. 2019 https://doi.org/10.1093/brain/awy341
- Ch 3: Steel 2007 (PubMed 17201571); Ariely, Wertenbroch 2002 (PubMed 12009041); David et al. 2024 https://doi.org/10.1037/bul0000443 ; Sirois, Pychyl 2013 https://doi.org/10.1111/spc3.12011
- Ch 4: Touré-Tillery, Fishbach 2012 https://doi.org/10.1037/a0025928 ; Emanuel 2023, Affective dynamics when approaching a deadline, preprint, n 22 https://doi.org/10.31234/osf.io/349dq
- Ch 5: Slemp, Lee, Mossman 2021 https://doi.org/10.1111/joop.12338 ; Ntoumanis et al. 2021 (PubMed 31983293); Bloom et al. 2015 https://doi.org/10.1093/qje/qju032
- Ch 6: Cameron, Pierce 1994 https://doi.org/10.3102/00346543064003363 ; Cameron, Banko, Pierce 2001 (PMC2731358); Goswami, Urminsky 2017 https://doi.org/10.1037/xge0000206 , with sample size and speed of recovery from https://www.chicagobooth.edu/review/short-term-rewards-dont-sap-long-term-motivation ; Esteves-Sorenson, Broce 2022 https://doi.org/10.1162/rest_a_00947 ; Lazear 2000 https://doi.org/10.1257/aer.90.5.1346 ; Financial Incentives and Performance 2026 https://doi.org/10.1086/743543
- Ch 7: Epton et al. 2017 https://doi.org/10.1037/ccp0000260 ; Harkin et al. 2016 https://doi.org/10.1037/bul0000025 ; Rodgers, Hunter 1991 https://doi.org/10.1037/0021-9010.76.2.322 ; Van Lent 2019 https://doi.org/10.1111/geer.12199 ; Allen et al. 2017 https://doi.org/10.1287/mnsc.2015.2417 ; Schweitzer et al. 2004 https://doi.org/10.2307/20159591 ; Locke, Latham 2002; Locke, Latham 2009 https://doi.org/10.5465/amp.2009.37008000
- Ch 8: Fong et al. 2014 https://doi.org/10.1080/17439760.2014.967799 ; Harris et al. 2021 https://doi.org/10.1080/1750984x.2021.1929402 ; Objective Difficulty-Skill Balance 2023 https://doi.org/10.1145/3611065
- Ch 9: Baumeister et al. 1998 https://doi.org/10.1037/0022-3514.74.5.1252 ; Hagger et al. 2010 (PubMed 20565167; the figure 0.62 from https://doi.org/10.3389/fpsyg.2016.00136 ); Hagger et al. 2016 https://doi.org/10.1177/1745691616652873 ; Dang et al. 2021 https://doi.org/10.1177/1948550619887702 ; Vohs et al. 2021 https://doi.org/10.1177/0956797621989733 ; Kurzban et al. 2013 (PMC3856320)
- Ch 10: deadline pressure 2026 https://doi.org/10.1038/s41467-026-75987-6 (parts of the text skimmed)

Not opened, only via a source above: Hull 1932 (Kivetz 2006); Lepper, Greene, Nisbett 1973 (Deci 1999); Csikszentmihalyi (Fong 2014); Steel, König 2006 (Steel 2018).

## Proposed edges (from > to : type)

- how-habits-form/striatum-dopamine-prediction-error > effort-opportunity-cost-of-time : related (ch 2)
- why-we-choose-badly/present-bias-hyperbolic-discounting > temporal-motivation-procrastination : prerequisite (ch 3)
- temporal-motivation-procrastination > goal-gradient-middle-slump : related (ch 4)
- intrinsic-extrinsic-motivation > overjustification-crowding-out : prerequisite (ch 6)
- scarcity-moves/incentives > overjustification-crowding-out : related (ch 6)
- numbers-lie/goodharts-law > goal-setting-effects : related (ch 7)
- why-we-choose-badly/behavioural-replication-record > motivation-research-frontier : related (ch 9, 10)
- bandit-arms > effort-opportunity-cost-of-time : related (ch 2, 8)

## Pages that should link back

how-habits-form (ch 2, 6) · why-we-choose-badly (ch 2, 7) · what-stress-does (ch 3, 6) · what-makes-people-happy (ch 5) · discipline-that-works (ch 5, on rewards for children) · scarcity-moves (ch 5)

## For whoever registers this

- Subtopic `psychology/motivation` is not in pages.config.js and has to be added.
- what-stress-does is live but missing from this clone's registry, so ch 5 and ch 8 link to it with raw anchors (`#ch6`, `#ch3`). The build warns twice about this. Change them to `[[...]]` once it is registered here.

Status 2026-12-23 (writer): written; build, model tests, browser tests and canvas sweep run by the writer; not yet independently reviewed or registered.

## Status 2026-12-23 (reviewer)

READY to register. Changes made in both languages:
- Ch 6 lab replaced. The old one added performance to free time and reported a "full account" and break-even days. The new one models one quantity, the gap in free time, against three published intervals for children.
- Ch 4: the claim that no straight line can explain the stamp cards was wrong as a bound (a negative intercept reaches 20%) and ignored the noise (t = 2.0, about 0 to 5.8 days). The text now says the line predicts far less but is not excluded.
- Praise: "does not damage interest" is now "on average", with the controlling-praise result (three small studies). Lead and ch 6 law: how much rewards add in real jobs is disputed.
- Ch 4: samples of the slump experiments, no direct repeat found (two searches). Ch 7: interval, and the 2009 reply by Locke and Latham. Ch 9: 0.16 after exclusions. Ch 11: splitting tasks no longer said to have much research behind it.

Verified-By: Claude Code (claude-opus-5-6), a separate session from the writer: both languages read in full; figures checked in the text of Deci 1999, Kivetz 2006, Bonezzi 2011, Emanuel 2022, Van den Broeck 2016 and 2021, Slemp 2018, DellaVigna and Pope; most other claims checked against abstracts; models recomputed independently; model, browser and canvas checks run; all labs looked at at 320 px in both languages.
Not opened: full texts of Cameron and Pierce 1994, Cameron et al. 2001, Cerasoli 2014, Goswami and Urminsky 2017, the 2026 meta-analysis on financial incentives, Epton 2017; the two student goal experiments and Rozental 2018 were not rechecked.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Hero: depression described by the US National Institute of Mental Health (page opened) instead of a call to see a doctor.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
