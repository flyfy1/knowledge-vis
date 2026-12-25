# BRIEF · psychology/emotion/what-stress-does

压力对身体和脑做了什么 / What Stress Does to Your Body and Brain. Brief: `.agent/kg-1222/gap-directions-261210.md` P3.
Writer: Claude Code (claude-opus-5-6), 2026-12-22, from model knowledge (output first; no source was opened while writing).

Question: why does the same stress sometimes sharpen us and sometimes wear us down?
Chapters: 1 two responses on two clocks · 2 cortisol switches itself off · 3 the inverted U and its weak evidence · 4 chronic stress
and the body · 5 the brain · 6 control and learned helplessness · 7 challenge or threat · 8 rank, stress and heart disease ·
9 what reduces stress · 10 what held up, what fell, what is open · 11 which stress to cut (with when to see a professional).

## Models (models.js, pinned by tests/models.cjs)

| Ch | Model | Parameters |
|---|---|---|
| 2 | CRH → ACTH → cortisol, three first-order equations; cortisol brakes at two sites by 1/(1+g·C²) | cortisol half-life 66 min, adrenaline 2.5 min (textbook range); tH 8, tA 10 min, b = 4, stressor 80 for 15 min: CHOSEN so the peak is about 2 × rest (Kirschbaum 1993 reports 2–4 ×) |
| 3 | drive 1−e^(−a/2) × q(a)^k; chance that the middle of three groups wins (normal integral) | all CHOSEN; SD 25, 20 per group |
| 4 | ch. 2 loop plus receptor sensitivity R | recovery 7 days, wear 1/(8 days) per unit of cortisol above rest: CHOSEN |
| 6 | expected-value learning, "helplessness learned" against "control learned", cortex on or off | TUNED so B fails about two thirds of the time |
| 7 | T = Φ((D−R+r·T)/s), followed up and down | R 60, r 35, s 8: CHOSEN; tipping points from the exact folds (46.5 and 38.5); the model itself is the writer's own, and ch. 7 says so |
| 8 | Ding–VanderWeele bound, E-value, attributable fraction | 1.23 (1.10–1.37), 1.17 after adjustment for socioeconomic status, and 15%: Kivimäki et al. 2012, full text |

## Figures the writer recalled (checked by the reviewer; see the status at the end)

- Cohen 1991: about 394 volunteers; colds rose from about a quarter to nearly half across the stress scores.
- Kiecolt-Glaser 1995: about nine days longer to heal; 13 carers and 13 controls.
- Kivimäki 2012: ratio 1.23, close to 200,000 people, 13 cohorts, about 15% exposed.
- Whitehall I: lowest against highest grade about 3 × for coronary deaths.
- Dickerson & Kemeny 2004: 208 studies. Goyal 2014: 47 trials. Holt-Lunstad 2010: 148 studies, odds ratio about 1.5.
- Miller, Chen & Zhou 2007: cortisol high early, low later, flatter rhythm.
- Amat 2005: silencing the ventromedial prefrontal cortex removes the protection of control. In the lab, the "old theory, cortex
  silenced" case assumes that learning helplessness needs that cortex; this is a simplification of Maier's argument.
- Ch. 10 "fallen" list: Type A and tobacco funding, power posing 2015, adrenal fatigue, Kral 2022.
- Ch. 9: larger company wellbeing programmes showing little benefit (now named: Song and Baicker 2019 and 2021, Fleming 2024, Tamminga 2023).

## Graph

Concepts: `hpa-axis-cortisol-feedback` #ch2, `arousal-performance-inverted-u` #ch3, `allostatic-load` #ch4,
`controllability-learned-helplessness` #ch6, `challenge-threat-appraisal` #ch7, `social-gradient-health` #ch8, frontier
`stress-research-frontier` #ch10. Ids and aliases have no clash in `site-registry.json` (tested).

Proposed edges (from > to : type):

- `hpa-axis-cortisol-feedback` > `feedback` : ref (ch. 2, the product is its own brake)
- `hpa-axis-cortisol-feedback` > `pid-controller` : ref (ch. 2, fixed against moving target)
- `hpa-axis-cortisol-feedback` > `steady-state-set-point` : ref (opening note; ch. 2 resting level)
- `allostatic-load` > `hpa-axis-cortisol-feedback` : ref (ch. 4 runs the ch. 2 loop for weeks)
- `social-gradient-health` > `confounding-causal-diagram` : ref (ch. 8)
- `stress-research-frontier` > `behavioural-replication-record` : ref (ch. 10)
- `challenge-threat-appraisal` > `controllability-learned-helplessness` : seeAlso (ch. 7 and 11)

Pages that should link back here: `body-in-balance` (#ch1 or #ch4, another negative feedback), `what-makes-people-happy` (ch. 6,
things people do not adapt to), `why-we-choose-badly` (#ch7, replication record), `how-we-know-what-causes-what` (#ch1, Whitehall
as an example), `what-exercise-changes` (#ch8), `why-children-melt-down` (#ch4).

## At registration

Add `category` psychology, `subtopic` emotion, `stage` senior, `path`, `tags` (see REGISTRY.json) and `status` to `page.json`, and
flip the "no status while a draft" check in `tests/models.cjs`.

Status 2026-12-22 (writer): draft complete in both languages; not independently reviewed.


Status 2026-12-23 (reviewer): READY. The main studies and figures were checked against PubMed abstracts; full texts were opened for
Yerkes and Dodson 1908, Miller 2007, Maier and Seligman 2016, Keller 2012 and Kivimäki 2012. The page footer lists what was checked
and what rests on later accounts (Easterbrook, Overmier/Seligman/Maier 1967, Weiss, Brady, Glass and Singer) or was not opened
(Karasek 1979, Lazarus and Folkman 1984).
Main corrections: Whitehall threefold gap is the ten-year figure (Marmot 1984; 17,530 men); Kivimäki falls from 1.23 to 1.17 after
adjustment for socioeconomic status; Keller asked about stress's effect on one's own health, not beliefs; Miller found lower morning
and higher evening cortisol; workplace programmes now named, with contrary evidence; chapter 7 tipping points computed exactly
(46.5 / 38.5; the 0.25 grid gave 47 / 39) and the model labelled a toy in the text, title, ch. 11 and REGISTRY; laws cut to one sentence.
Verified-By: independent Claude Code reviewer agent (claude-opus-5-6, thinking unavailable) + facts, sources, models, zh/en parity, browser at 1280/390/320, canvas sweep

Addendum 2026-12-23 (reviewer): ch. 11 help-seeking guidance rewritten from NHS, NIMH, VA National Center for PTSD and CDC pages, with
emergency and crisis paragraphs first and the sources named on the page. Liston and Fleming sourcing flagged on the page; 42 and 200
confirmed in Ranehill 2015 (full text). Ch. 1-2 physiology spot-checked (sources in the footer): cortisol peak now 20-40 minutes,
adrenaline half-life "a few minutes".

Status 2026-12-23 (registrar): registered as psychology/emotion, stage senior. All 7 proposed links added, with atlas types and directions
chosen from the chapters (ref/seeAlso are not atlas edge types). Back-links added on body-in-balance (ch4), what-makes-people-happy (ch6),
why-we-choose-badly (ch7), how-we-know-what-causes-what (ch1), what-exercise-changes (ch8) and why-children-melt-down (ch4).

## Safety reading, 2026-12-24

No doctor has reviewed this page. The first screen now says so in both languages (key `hero.nodoc`, the same sentence on every medical page).
- Emergency numbers: 911, 999, 112 (digital-strategy.ec.europa.eu/en/policies/112, updated 23 November 2026), 120. All opened on 2026-12-24.
- Crisis lines: 12356 (news.cn, 8 May 2025: in use in all 31 provinces since 1 May 2025; beijing.gov.cn, 26 December 2024: at least 18 hours a day; no later national statement of the hours was found), 988 by call or text (nimh.nih.gov/health/find-help), 116 123 at any hour (samaritans.org) and 111 (nhs.uk, help for suicidal thoughts).
- Chapter 11 emergency list: cdc.gov heart attack (24 October 2024) and stroke signs (15 December 2026), nhs.uk chest pain and shortness of breath, medlineplus.gov/ency/article/000195.htm.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Ch11 explains why some stress does harm; the triage list, the thresholds for seeing a doctor and the advice on alcohol are gone. Chest pain in the words of the NHS (reviewed 8 August 2023); the helplines stay.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
