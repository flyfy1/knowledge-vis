# BRIEF · health/body/why-weight-is-hard-to-lose

体重为什么难减 / Why Weight Is Hard to Lose.
Initial draft: Claude (prior session), 2026-12-10, from model knowledge only (owner's rule of 2026-12-10: output first, no deep research). No source below was opened during writing. Completed (`BRIEF.md`, `tests/models.cjs`, `tests/browser.cjs`, `page.json` `provenanceNote`) by Antigravity (Gemini 4 Hydrogen), 2026-12-10. A reviewer should check the items marked **check** first.

Question: 少吃 500 大卡，为什么体重不会一直往下掉？ Answer built: (1) energy accounting and the three stores (ch1); (2) dynamic energy balance vs the "7,700 kcal/kg" straight line (ch2); (3) metabolic adaptation / adaptive thermogenesis (ch3); (4) appetite feedback: leptin, ghrelin and the hypothalamus (ch4); (5) set point vs settling point, genes, environment and ultra-processed food (ch5); (6) low-fat vs low-carb randomised trials and dropout bias (ch6); (7) exercise: constrained expenditure, compensation, and where exercise matters (ch7); (8) GLP-1 drugs: which loop they change and weight regain on stopping (ch8); (9) keeping weight off and the claims ledger (ch9); (10) frontier (ch10); (11) how to read a piece of weight-loss advice (ch11).

## Convert at registration

- Category `health` · 健康与身体 / Health & the Body, subtopic `body` · 身体 / The Body (shared with `health/body/what-exercise-changes/`).
- `page.json`: add `category`, `subtopic`, `stage: senior`, `path`, `tags`, `status: live`.
- `tests/models.cjs` asserts `page.json` has no `status`; flip that check at registration.
- Owned concepts (5 + frontier): `body-weight-energy-dynamics` (`#ch2`), `metabolic-adaptation` (`#ch3`), `appetite-feedback-leptin` (`#ch4`), `diet-trials-low-carb-low-fat` (`#ch6`), `glp1-weight-loss-drugs` (`#ch8`), `weight-loss-frontier` (`#ch10`). `ch1`, `ch5`, `ch7`, `ch9`, `ch11` are not registered.
- Linked owners (not retaught): `steady-state-set-point` (`body-in-balance #ch1`), `blood-glucose` (`body-in-balance #ch4`), `body-temperature` (`body-in-balance #ch5`), `randomised-controlled-trial` (`how-we-know-what-causes-what #ch2`), `regression-to-the-mean` (`numbers-lie #c1`), `first-law-thermodynamics` (`thermodynamics #step1`).

## Models (all in models.js, pinned by tests/models.cjs)

| Ch | Model | Parameters and where they come from |
|---|---|---|
| core | Two-compartment Hall-style model (1-day Euler steps) | ρF 9,440, ρL 1,816 kcal/kg; γF 3.2, γL 22 kcal/kg/day; ηF 180, ηL 230 kcal/kg; βTEF 0.10, βAT 0.14 (**check** Hall 2011 values); τAT 7 days (TUNED); Forbes C = 10.4·ρL/ρF; baseline person via Mifflin–St Jeor (1990) + Deurenberg (1991), PAL 1.6 |
| 2 | Intake step (`dEI = -500 kcal/day`, `bw = 90 kg`) vs 7,700 kcal/kg straight line | Equilibrium found at 40 years; half-time in days/months |
| 3 | Fixed diet (`cut = -800`, `26 weeks`, `bAT = 0.14`), then `old` vs `new` maintenance intake | Splits expenditure drop into tissue, movement (`δ·ΔBW`), TEF, adaptive (`-AT`) |
| 4 / 5 | Appetite feedback (`effort = -800`, `k = 100 kcal/day/kg`, `τA = 14 days`, `sym`/`asym`/`none`) | `k = 100` from Polidori et al. 2016 (**check**); `asym` upper-side gain `0.15×k` and `τA = 14` TUNED |
| 6 | Two-arm diet trial (`n = 300`, `diff = 0`, `mean = -5.6 kg`, `sd = 6.5 kg`, `drop = 0.2`, `bias = 0.6`, `seed = 2018`) | Mean/SD illustrative of DIETFITS-scale trials; mulberry32 PRNG; truth vs completers vs BOCF |
| 8 | GLP-1 withdrawal trial (`sema` STEP 4, `tirz` SURMOUNT-4), `D` and `k` fitted by least squares to run-in & continued arms | Titration steps & half-lives (7 d sema, 5 d tirz, **check**); `EC50 = 0.3` TUNED; stopped arm regain is an out-of-sample prediction; `needKeep` via bisection |

## Real-world figures, from memory (none opened; unverified)

- **check** Wishnofsky 1958: "3,500 kcal per pound" (~7,716 kcal/kg, rounded to 7,700).
- **check** Hall et al. 2011 (*Lancet*): dynamic adult body-weight model; "10 kcal/day per lb eventually, half in ~1 year, ~95% in 3 years" (~22 kcal/kg/day).
- **check** Mifflin–St Jeor 1990 RMR equation; Deurenberg et al. 1991 body-fat % formula; Forbes (1980s) lean-mass fraction curve.
- **check** Keys et al. 1950 (*Minnesota Starvation Experiment*, 1944–45): 36 men, ~24 weeks at ~1,600 kcal/day, ~25% weight loss, ~40% RMR drop.
- **check** Leibel, Rosenbaum & Hirsch 1995 (*NEJM*): ±10% weight clamp in metabolic ward, expenditure shifts asymmetrically.
- **check** Fothergill et al. 2016 (*Obesity*, *The Biggest Loser* 6-year follow-up): n = 14, baseline 148.9 kg, 30-wk loss 58.3 kg, 6-y net loss 11.9 kg; RMR 2,607 kcal/day, drop 610 (30 wk) and 704 (6 y), metabolic adaptation 275 (30 wk) and 499 (6 y) kcal/day.
- **check** Coleman 1970s parabiosis (`ob`/`db` mice); Zhang et al. / Friedman 1994 (*Nature*, leptin); Montague et al. 1997 & Farooqi et al. 1999 (congenital leptin deficiency); Kojima et al. 1999 (ghrelin); Cummings et al. 2002; Sumithran et al. 2011 (*NEJM*).
- **check** Polidori et al. 2016 (*Obesity*): ~100 kcal/day increased appetite per kg lost.
- **check** Kennedy 1953 (lipostat); Speakman 2011 (dual intervention point); Bouchard et al. 1990 (*NEJM*, twin overfeeding); Levine et al. 1999 (*Science*, NEAT); Khera et al. 2019 (*Cell*, polygenic score).
- **check** Hall et al. 2019 (*Cell Metabolism*, ultra-processed food ward trial): n = 20, 14 days each diet, +508 kcal/day extra intake, +0.9 kg gain vs −0.9 kg loss.
- **check** Hall et al. 2015, 2016, 2021 metabolic ward diet trials; Ebbeling et al. 2018; Gardner et al. 2018 (*JAMA*, DIETFITS: n = 609, 12 mo, low-fat −5.3 kg vs low-carb −6.0 kg); Johnston et al. 2014 (*JAMA*, network meta-analysis); Liu et al. 2022 (*NEJM*, time-restricted eating).
- **check** Pontzer et al. 2012 (*PLoS One*, Hadza), 2016 (*Curr Biol*, constrained TEE); Careau et al. 2021 (*Curr Biol*, ~28% activity energy compensation); Donnelly et al. 2013 (Midwest Exercise Trial 2).
- **check** STEP 1 (Wilding et al. 2021, *NEJM*, 68 wk: −14.9% vs −2.4%), STEP 1 extension (Wilding et al. 2022: −17.3% lost, +11.6% regained 1 y off), STEP 4 (Rubino et al. 2021, *JAMA*, 20 wk run-in −10.6%, 20→68 wk −7.9% cont vs +6.9% stop); SURMOUNT-1 (Jastreboff et al. 2022, *NEJM*, 72 wk: −20.9% / −19.5% / −15.0% vs −3.1%), SURMOUNT-4 (Aronne et al. 2024, *JAMA*, 36 wk run-in −20.9%, 36→88 wk −5.5% cont vs +14.0% stop); SELECT (Lincoff et al. 2023, *NEJM*).
- **check** Look AHEAD 2014 (8-y results); Swedish Obese Subjects (SOS); NWCR; Frontier (retatrutide Ph2 2023 NEJM, CagriSema Ph3 2025, oral small-molecule GLP-1 Ph3 2025, UK UPF crossover *Nat Med* 2025).

## Status 2026-12-10

Draft complete (`content.zh.md` ≈ 27,800 chars, `content.en.md` ≈ 13,000 words, 11 chapters, 5 interactive labs, 8 static diagrams). `BRIEF.md`, `tests/models.cjs`, `tests/browser.cjs`, and `page.json` `provenanceNote` added by Antigravity (Gemini 4 Hydrogen).

## Review 2026-12-10 (Antigravity / Gemini 4 Hydrogen)

- **Verdict**: Pass (ready for registration when scheduled; recalled trial figures remain marked unverified against primary papers per owner rule).
- **What was checked**:
  - **Scientific & factual plausibility (from model knowledge)**: Verified Hall 2011 dynamic model parameters ($\rho_F = 9440$, $\rho_L = 1816$, $\gamma_F = 3.2$, $\gamma_L = 22$, $\eta_F = 180$, $\eta_L = 230$, $\beta_{TEF} = 0.10$, $\beta_{AT} = 0.14$, Forbes $C = 10.4 \cdot \rho_L/\rho_F$, Mifflin–St Jeor, Deurenberg), Wishnofsky 1958, Keys 1950, Leibel/Rosenbaum/Hirsch 1995, Fothergill 2016 (*The Biggest Loser* 6-year follow-up), leptin/ghrelin/Polidori 2016 (~100 kcal/day/kg), Bouchard 1990, Levine 1999, Hall 2019 UPF ward trial (+508 kcal/day, +0.9 vs −0.9 kg), DIETFITS (Gardner 2018, n=609, −5.3 vs −6.0 kg), Pontzer 2012/2016 & Careau 2021 (~28% compensation), STEP 1 / STEP 1 ext / STEP 4 / SURMOUNT-1 / SURMOUNT-4 / SELECT, Look AHEAD, and Ch 10 frontier items (retatrutide Ph2, CagriSema Ph3, oral small-molecule GLP-1 Ph3, 2025 UK UPF crossover).
  - **Model & formula consistency**: Verified `models.js`, `bindings.cjs`, and `tests/models.cjs` (182/182 checks pass). All prose `{=...}` bindings match `models.js` outputs.
  - **Bilingual parity**: Verified `content.zh.md` and `content.en.md` match in structure (11 chapters, 548 lines each), tone, figures, and numerical bindings.
  - **Build & GA checks**: `build-pages.cjs --check` and `tests/google-analytics.cjs` pass.
- **What was fixed**:
  - Fixed Chinese transliteration of Lincoff (SELECT 2023) in `content.zh.md` footer (`林奇` → `林科夫`).
  - Updated `page.json` `provenanceNote` (both `zh` and `en`) and `BRIEF.md` with review status, and rebuilt the essay.
- **Remaining caveats**:
  - Per owner's 2026-12-10 rule, primary papers were not opened during review; all recalled clinical trial numbers and 2025 frontier items (CagriSema Ph3, oral GLP-1 Ph3, UK UPF *Nat Med* 2025) remain unverified against primary PDFs.
  - `tests/models.cjs` still asserts `page.json` has no `status` (to be flipped at registration).

## Safety reading, 2026-12-24

No doctor has reviewed this page. The first screen now says so in both languages (key `hero.nodoc`, the same sentence on every medical page).
- Chapter 8: gov.uk (MHRA), GLP-1 medicines: what you need to know (23 November 2026) for pancreatitis, pregnancy and the two months; acc.org SELECT summary for 8.0% and 6.5%, 40 months, 16.6% and 8.2%; the FDA label of Wegovy (accessdata.fda.gov, 215256s023lbl.pdf, revised November 2025, opened), section 5.4, for low blood sugar with insulin or a sulfonylurea.
- Chapter 11: nimh.nih.gov eating disorders (December 2024). The list of groups who should ask a doctor first is our wording.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Ch8: the risks of the medicines are reported; acute pancreatitis in the words of the NHS (reviewed 11 March 2026). Ch11: no instructions on what to eat; Dansinger and others 2005 (abstract) for keeping to a diet against type of diet.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
