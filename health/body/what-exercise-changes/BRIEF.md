# BRIEF · health/body/what-exercise-changes

运动到底改变了身体什么 / What Exercise Changes in the Body. Brief: `specs/gap-directions-261210.md` H1.
Writer: Claude Code (claude-opus-5-5), 2026-12-10, from model knowledge only (owner's rule of 2026-12-10: output first,
no deep research). No source below was opened during writing. A reviewer should check the items marked **check** first.

Question: 同样是累，为什么有的练法让人变强，有的只是累？ Answer built: (1) energy systems and the critical-speed
overdraft (ch1, reused in ch6); (2) the oxygen chain and its bottleneck (ch2, reused in ch4); (3) fatigue first,
fitness later, the fitness–fatigue model (ch3, reused in ch7 and ch11); then what adapts and how fast (ch4–ch7), the
dose curve and its confounding (ch8), weight (ch9 plus the ledger), frontier (ch10), reading a plan (ch11).

## Convert at registration

- **New category `health`** · 健康与身体 / Health & the Body, and **new subtopic `body`** · proposed label
  身体 / The Body (or 身体与运动 / The Body and Exercise). The registrar must add both (`KNOWLEDGE_CATEGORIES`,
  `KNOWLEDGE_SUBTOPICS`, `health/index.html` redirect, `FAMILY` in `scripts/build-home.cjs`, region mapping in
  `scripts/atlas-regions.cjs` / `atlas/graph/groups.json`; `life` looks right). The draft build accepted
  `"category": "health"` in REGISTRY.json without error. Kicker already reads 健康与身体 · 身体.
- page.json: add `category`, `subtopic`, `stage: senior`, `path`, `tags`, `status: live`.
- Plain-text sibling: ch9 names the planned essay 《体重为什么难减》 / Why Weight Is Hard to Lose (H2) in plain text;
  link it to `[[why-weight-is-hard-to-lose#ch2|…]]` when it is live. H2 owns the dynamic weight model; ch9 here only
  borrows Hall's rule of thumb.
- tests/models.cjs asserts `page.json` has no `status`; flip that check at registration.
- Owned concepts (5 + frontier): `energy-systems-critical-power` #ch1, `vo2max-oxygen-chain` #ch2,
  `fitness-fatigue-model` #ch3, `strength-neural-hypertrophy` #ch5, `exercise-dose-response` #ch8,
  `exercise-frontier` #ch10. ch4, ch6, ch7, ch9, ch11 are not registered (ch6's lactate-threshold words could be
  added as aliases elsewhere if search needs them). Ids and aliases checked against atlas/data.js,
  atlas/details/titles.*.js and site-registry.json (no clash; the test re-checks).
- Linked owners (not retaught): `cardiac-output-budget` (body-in-balance #ch7), `steady-state-set-point`
  (#ch1), `blood-circulation` (#step1), `confounding-causal-diagram` and `randomised-controlled-trial`
  (how-we-know-what-causes-what #ch1, #ch2), `feedback` (inverted-pendulum #step2), plus which-way-reactions-go #ch8
  (ATP), membrane-transport, action-potential #step1. Suggested atlas edges: cardiac-output-budget → vo2max-oxygen-chain
  (foundation), steady-state-set-point → fitness-fatigue-model (the leaky bucket), confounding-causal-diagram →
  exercise-dose-response.

## Models (all in models.js, pinned by tests/models.cjs)

| Ch | Model | Parameters and where they come from |
|---|---|---|
| 1 | d = CS·t + D′, least squares on 4 records; two-point fit for the reader | records below; CS 6.21 m/s, D′ 263 m are outputs |
| 2 | Fick chain, VO₂ = HR·SV·ext·1.34·Hb·SaO₂; bottleneck min(0.85·Q, kg·2.5) | HRmax 208 − 0.7·age (Tanaka 2001, as body-in-balance); SV 110/170 mL, ext 0.80/0.85, 2.5 L/kg/min and the 85% share are illustrative (TUNED) |
| 3 | Banister impulse response, daily recursion | τ₁ 42, τ₂ 7, k₁ 1, k₂ 2: the common illustrative set, not a fit |
| 6 | Skiba 2012 W′ balance, 1 s steps | τ = 546·e^(−0.01·DCP) + 316 (**check** the constants); CP 250 W, W′ 20 kJ TUNED |
| 8 | one hidden confounder, exact | all TUNED for illustration |
| 9 | ΔW = D/ε·(1 − e^(−εt/ρ)), ε 22 kcal/kg/day, ρ 7700 kcal/kg | Hall's "10 kcal/day ≈ 1 lb, half in about a year" (**check**); 1 kcal/kg/km running |

## Real-world figures, from memory (none opened)

- **check** Records: 1500 m 3:26.00 El Guerrouj 1998; 3000 m 7:17.55 Ingebrigtsen 2024; 5000 m 12:35.36 and 10,000 m
  26:11.00 Cheptegei 2020; 800 m 1:40.91 Rudisha 2012; marathon 2:00:35 Kiptum 2023; 100 m 9.58. Any record broken
  in 2025–26 would change the fit slightly; the prose says "as the author knew them in 2026".
- Hill 1925 records paper; Monod & Scherrer 1965; Hill & Lupton 1923; Fick 1870. Sedentary VO2max 35–45, elite
  70–85 mL/kg/min (soft ranges). CP ≈ 70–90% of VO2max (soft).
- **check** Andersen & Saltin 1985 one-leg knee extension, ~2.5 L/kg/min muscle flow (order of magnitude; other
  reports are higher). Bassett & Howley 2000 review (central limitation).
- **check** HERITAGE (Bouchard et al. 1999): ~20 weeks, mean gain "a little under a fifth", range ~0 to > 1 L/min,
  familial aggregation; later "non-responders respond to more dose" (Montero & Lundby 2017).
- **check** Bergström & Hultman 1966, Nature: two subjects, one leg each on one bicycle, glycogen about doubled.
- Banister et al. 1975 (Aust J Sports Med) / Calvert et al. 1976 (IEEE SMC).
- **check** Holloszy 1967 (J Biol Chem): rats, ~2 h/day, ~12 weeks, mitochondrial enzymes about doubled.
- Plasma volume +~10% in 1–2 weeks (soft). PGC-1α (Puigserver/Spiegelman 1998; exercise induction later).
- **check** Moritani & deVries 1979 (Am J Phys Med): neural first, hypertrophy after ~4–5 weeks.
- **check** Fiatarone et al. 1990 (JAMA): ~10 nursing-home residents ~90 y (87–96), 8 weeks, strength +~174%.
- Schoenfeld et al. 2017 meta-analyses (light vs heavy loads; volume). Hickson 1980 interference.
- Fletcher & Hopkins 1907; Hill & Meyerhof Nobel 1922; Wasserman & McIlroy 1964; Brooks lactate shuttle (1980s).
- **check** Coyle et al. 1984 (J Appl Physiol): VO2max −7% by ~21 days, stable ~−16% after ~56 days.
- **check** Dallas Bed Rest Study 1966 (Saltin et al., Circulation 1968): 5 men, 3 weeks, VO2max −>25%;
  McGuire et al. 2001 30-year follow-up: ageing loss smaller than bed rest loss.
- Morris et al. 1953 (Lancet) London buses; Paffenbarger Harvard alumni (1978, 1986).
- **check** Arem et al. 2015 (JAMA Intern Med), pooled 6 cohorts ~661,000: about −20% below/at the minimum,
  ~−39% at 3–5×, flat above. Prose rounds to "两成左右 / 四成".
- **check** Pontzer et al. 2012 (PLoS One) Hadza TEE; Pontzer et al. 2016 (Curr Biol) constrained TEE.
- **check** Hall et al. 2011 (Lancet) weight dynamics; "10 kcal/day per lb, half in ~1 year".
- **check** DPP 2002 (NEJM): 3,234 people, lifestyle −58%, metformin −31%.
- Frontier: WHO 2020 guidelines (150–300 / 75–150 min, 2 days strength, no 10-min minimum); **check** Generation 100
  (Stensvold et al., BMJ 2020; 1,567 people 70–77, 5 years, no significant difference); **check** MoTrPAC rat
  multi-omics (Nature, May 2024; ~18–19 tissues, sex differences); **check** Paluch et al. 2022 (Lancet Public
  Health): plateau ~6,000–8,000 steps ≥60 y, ~8,000–10,000 <60 y; O'Donovan et al. 2017 (JAMA Intern Med) weekend
  warriors; Stamatakis et al. 2022 (Nat Med) VILPA; GLP-1 lean-mass share "about a quarter to two-fifths" (soft);
  atrial fibrillation in veteran endurance athletes; irisin (Boström et al. 2012, Nature) and the assay dispute.

Left out on purpose (unsure): exact HERITAGE percentages, exact Arem hazard ratios, any taper meta-analysis effect
size (Bosquet 2007 recommends ~2 weeks, 41–60% volume cut; the prose only contrasts this model's 4-day optimum
implicitly, see below), named VO2max record holders, the ACWR injury rule (contested).

## Known weaknesses for the reviewer

- ch3: the model's best taper (4 days at 40% load) is shorter than the ~2 weeks practice and meta-analyses suggest;
  the `.take` says the model is linear with fixed parameters but does not cite the taper literature.
- ch2 uses SV 110 mL untrained while body-in-balance ch7 uses 70→130 mL (illustrative there too); the trained 170 mL
  matches.
- ch9 compensation share and ch8 cohort numbers are illustrative only (prose says so).

## Checks run (2026-12-10)

`node scripts/build-pages.cjs health/body/what-exercise-changes` and `--check` (OK); `node tests/models.cjs`;
`tests/browser.cjs` (port 18921; zh 1280 and 390, en 1280); `node tests/google-analytics.cjs`.
zh `content.zh.md` ≈ 27,200 characters (wc -m), en ≈ 13,000 words, 11 chapters, 6 labs, 8 diagrams.

## Status 2026-12-10 (reviewer, Opus)

Verdict: ready to register. Read cold (zh in full, en spot-checked against zh); physiology, history and 2026 world records
(1500 El Guerrouj, 3000 Ingebrigtsen 2024, 5000/10000 Cheptegei, 800 Rudisha, marathon Kiptum) check out. Changes:
- ch8: dose–response numbers now follow Arem 2015 (some activity below the guideline ~20% lower risk, meeting it ~31%,
  3–5x ~39%); the old text put "about a fifth" at the guideline itself. Arem now named in the prose (zh+en).
- ch5: Fiatarone 1990 strength gain "more than doubled" -> "nearly tripled (about +174%)" (zh+en).
- ch4: Holloszy at Washington University in St. Louis (zh+en).
- ch9: Hall's rule timing made precise: about half the change in a year, >90% in three years (zh+en).
- ch7 zh typo (掉掉); ch8 zh take sentence reworded (除了病人的比例，两组之间没有别的差别).
- REGISTRY.json: zh alias 过度训练 collided with live concept pretraining-frontier -> 运动过度训练 (models.cjs was 174/175).
No numbers in the models changed, so no test changes. Checks: build + --check OK; models.cjs 175/175;
browser.cjs 58/58 (ESSAY_PORT=18952).

## Safety reading, 2026-12-24

No doctor has reviewed this page. The first screen now says so in both languages (key `hero.nodoc`, the same sentence on every medical page).
- Emergency numbers: 911, 999, 112 (digital-strategy.ec.europa.eu/en/policies/112, updated 23 November 2026), 120. All opened on 2026-12-24.
- Chapter 11: emergency signs during exercise have their own paragraph before "ask a doctor first": nhs.uk fainting (17 August 2026), heart palpitations (17 March 2026), chest pain; cdc.gov heart attack. "See a doctor before you exercise again" and "breathlessness that does not ease once you stop" are our wording.
- Chapter 2, blood doping: usada.org/spirit-of-sport/blood-doping-epo-faq (banned at all times; quotes WADA on heart disease, stroke and embolism with erythropoietin). The page gives no risk for transfusion, so none is stated.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Ch11 explains where the features of a training plan come from; "ask a doctor first" is gone; chest pain in the words of the NHS (reviewed 8 August 2023).

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
