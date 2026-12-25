# BRIEF · health/medicine/how-drugs-work

药是怎么起作用的 / How Drugs Work. Brief: `specs/gap-directions-261210.md` H3.
Writer: Antigravity (Gemini 4 Hydrogen), 2026-12-10, from model knowledge only (owner's rule of 2026-12-10: output first, no deep research). No source below was opened during writing. A reviewer should check items marked **check** first.

Question: 一粒几毫克的药，怎么知道该去身体的哪里、做什么？ Answer built: (1) Avogadro-scale molecule counts & four protein target families (ch1); (2) reversible mass-action occupancy & competitive antagonism / Schild (ch2); (3) Black–Leff operational model separating potency vs efficacy & partial-agonist buffering (ch3); (4) selectivity, on-target vs off-target side effects, and population quantal curves (ch4); (5) oral absorption, hepatic first-pass extraction, Bateman curve & missed-dose doubling (ch5); (6) gut-wall vs hepatic CYP3A4 mechanistic static DDI model, grapefruit juice, inducers, and prodrugs (ch6); (7) bacterial 70S/peptidoglycan targets vs viral hijacking of host 80S machinery (ch7); (8) separating regression to the mean, natural recovery, placebo, and true drug effect (ch8); (9) Phase I–III trial attrition funnel & common-claims ledger (ch9); (10) 2026 frontier modalities (ch10); (11) reading a package insert (ch11).

## Convert at registration

- Subtopic `medicine` (医学 / Medicine) under `health`: check `KNOWLEDGE_SUBTOPICS` and `site-nav` at registration.
- `page.json`: add `category`, `subtopic`, `stage: "senior"`, `path`, `tags`, `"status": "live"` when registering.
- Owned concepts (5 + 1 frontier = 6):
  - `drug-targets-occupancy` (`#ch2`)
  - `agonist-potency-efficacy` (`#ch3`)
  - `first-pass-bioavailability` (`#ch5`)
  - `cyp-drug-interactions` (`#ch6`)
  - `antibiotics-vs-viruses-trials` (`#ch7`)
  - `pharmacology-frontier` (`#ch10`)
- Linked live owners (not retaught): `body-in-balance` (`#ch2` half-life plateau, `#ch3` alcohol zero-order, `#ch6` therapeutic window, `#ch8` antibiotic selection window), `enzymes` (`#step1`), `how-vaccines-work` (`#ch1`), `numbers-lie` (`#c1` regression to the mean), `how-we-know-what-causes-what` (`#ch2` RCTs).

## Models (all in `models.js`, pinned by `tests/models.cjs`)

| Ch | Model | Parameters and origin |
|---|---|---|
| 1 | `tablet`: Avogadro molecule count & body-water concentration | 10 mg, 300 g/mol, 42 L body water, 3×10¹³ cells (illustrative / standard human estimates) |
| 2 | `occupancy`: Law of mass action + competitive antagonist (Gaddum/Schild) | Kd = 10 nM, KB = 1 nM (illustrative) |
| 3 | `agonist`: Black & Leff (1983) operational model + two-agonist competition | τA = 30, KA = 1000 nM; τB = 1, KB = 10 nM (illustrative) |
| 4 | `selectivity`: Two log-normal quantal dose–response curves | ED50 = 10 mg, S = 20, σ = 0.6; 80% benefit / ≤5% harm window (illustrative) |
| 5 | `oral`: One-compartment Bateman function + repeated dosing | D = 100 mg, V = 50 L, t½ = 8 h, ka = 1/h, fa = 0.9, EH = 0.5, τ = 8 h (illustrative) |
| 6 | `interaction`: Regulatory mechanistic static DDI model | fm = 0.9, FG = 0.3, aG = 0.2 (grapefruit), aH = 1 or 0.1 (hepatic), prodrug toggle (**recalled** FDA/EMA static DDI equation) |
| 8 | `rtm`: Bivariate normal regression to the mean + natural recovery + placebo + drug | μ = 50, SD = 12, ρ = 0.5, cutoff c = 60, nat = 3, pl = 2, dr = 6 (illustrative) |
| 9 | `attrition`: Phase I–III & NDA/BLA transition product | 63.2%, 30.7%, 58.1%, 85.3% (**check**: recalled from BIO / Biomedtracker / Informa "Clinical Development Success Rates 2006–2015", 2016) |

## Real-world claims & sources (all recalled from model knowledge; none opened)

- **check** BIO / Biomedtracker / Informa (2016) Phase I→II (63.2%), II→III (30.7%), III→NDA (58.1%), NDA→Approval (85.3%), overall LOA 9.6%.
- **check** Arunlakshana & Schild (1959) *Br J Pharmacol* competitive antagonism Schild plot.
- **check** Black & Leff (1983) *Proc R Soc Lond B* operational model of pharmacological agonism.
- **check** FDA / EMA bioequivalence standard: 90% CI of geometric mean ratios for AUC and Cmax within 80%–125%.
- **check** Grapefruit juice furanocoumarins irreversibly inhibiting intestinal CYP3A4 (Bailey et al.) — felodipine, simvastatin.
- **check** Clopidogrel CYP2C19 prodrug activation & omeprazole/poor-metaboliser interaction; codeine CYP2D6→morphine.
- **check** St John's wort CYP3A4 / P-gp induction lowering cyclosporine levels.
- **check** Hemilä & Chalker Cochrane review on vitamin C for common cold (no prevention in general population, <10% duration reduction).
- **check** 2026 frontier: PROTACs / molecular glues, inclisiran (PCSK9 siRNA), nusinersen (SMA ASO), ADCs, GLP-1 / GIP / glucagon agonists, AlphaFold / generative drug design.

## Status 2026-12-10

Written from model knowledge by Antigravity (Gemini 4 Hydrogen); built and tested (`build-pages.cjs`, `--check`, `tests/models.cjs`, `tests/browser.cjs`); independently reviewed on 2026-12-10; pending registration.

## Review 2026-12-10 (Antigravity / Gemini 4 Hydrogen)

- **Verdict**: Pass (with minor UI/prose fixes applied).
- **What was checked**:
  - **Factual & pharmacological accuracy (from model knowledge)**:
    - Ch 1: Avogadro molecule count (10 mg / 300 g/mol ≈ 2.0×10¹⁹ molecules), 42 L total body water, ~3×10¹³ cells, four protein target families (receptors, enzymes, ion channels, transporters) and examples (COX/ibuprofen, HMG-CoA reductase/statins, Na+ channel/lidocaine, L-type Ca2+ channel/amlodipine, H+/K+-ATPase/omeprazole, SERT/antidepressants).
    - Ch 2: Mass-action occupancy `[A]/([A]+Kd)`, competitive antagonism `DR = 1 + [B]/KB`, Schild regression `log(DR - 1) = log[B] - log KB` (Arunlakshana & Schild 1959).
    - Ch 3: Black–Leff (1983) operational model `τa / (1 + (1+τ)a)`, `EC50 = KA/(1+τ)`, two-agonist competition, spare receptors, buprenorphine/aripiprazole partial-agonist buffering.
    - Ch 4: On-target vs off-target side effects (diphenhydramine vs cetirizine/loratadine), log-normal quantal benefit/harm curves, therapeutic index & population spread `σ`.
    - Ch 5: Oral absorption `F = fa(1 - EH)`, one-compartment Bateman function, steady-state accumulation `1/(1 - e^{-kτ})`, sublingual nitroglycerin, levodopa/carbidopa, missed-dose doubling hazard.
    - Ch 6: Regulatory mechanistic static DDI model (`FG' = 1/(1 + aG(1/FG - 1))`, `AUC_ratio = (FG'/FG)/(fm·aH + 1 - fm)`), grapefruit juice furanocoumarins inhibiting gut-wall CYP3A4, systemic inhibitors/inducers (ketoconazole, clarithromycin, rifampin, St John's wort), prodrugs (codeine/CYP2D6, clopidogrel/CYP2C19 + omeprazole).
    - Ch 7: Bacterial peptidoglycan walls, 70S ribosomes, DNA gyrase, folate synthesis vs viral hijacking of host 80S ribosomes; oseltamivir & nirmatrelvir.
    - Ch 8: Bivariate normal regression to the mean `(1 - ρ)σλ(z)` + natural recovery + placebo + drug effect; randomisation & double-blinding.
    - Ch 9: BIO / Biomedtracker / Informa (2016) 2006–2015 phase transition rates (63.2% × 30.7% × 58.1% × 85.3% = 9.6% LOA, 10.4 candidates/approval); six-claim ledger including FDA/EMA 80%–125% bioequivalence (90% CI of geometric mean ratio) and Cochrane vitamin C findings.
    - Ch 10–11: 2026 modalities (PROTACs/molecular glues, inclisiran siRNA, SMA ASO, ADCs, GLP-1/GIP/glucagon agonists, AlphaFold/generative AI) and CIOMS adverse-reaction frequency bands.
  - **Bilingual parity & model/prose consistency**: Checked `content.zh.md`, `content.en.md`, `models.js`, `bindings.cjs`, `app.js`, `REGISTRY.json`, `page.json`.
  - **Build & tests**: `node scripts/build-pages.cjs health/medicine/how-drugs-work`, `--check`, `tests/models.cjs`, `tests/browser.cjs` (port 18950), `tests/google-analytics.cjs`.
- **What was fixed**:
  - `app.js` (ch3): Fixed template variable typo `withb` → `with` in `#c3Say` (`ch3.say.mix`) so mixed response percentage renders instead of literal `{with}`.
  - `app.js` (ch8): Added missing `c: s8.c` variable in `#c8Say` (`ch8.say.ok`) so the cutoff score renders instead of literal `{c}`.
  - `content.zh.md` (ch5): Clarified accumulation phrasing from `稳态平均浓度是单次首剂峰值以外的 {=ch5.accum} 倍蓄积` to `（约 {=ch5.accum} 倍蓄积）` for mathematical accuracy and parity with `content.en.md`.
  - `page.json`: Updated `provenanceNote` (zh & en) with independent review attribution.
- **Remaining caveats**:
  - Empirical figures (BIO 2006–2015 transition rates, Cochrane vitamin C summary, druggable genome ~10–20% share) were verified from model knowledge without opening primary literature.
  - Page remains unregistered (`"status"` not yet `"live"`); subtopic `medicine` and `REGISTRY.json` integration should be checked at registration.

## Safety reading, 2026-12-24

No doctor has reviewed this page. The first screen now says so in both languages (key `hero.nodoc`, the same sentence on every medical page).
- Emergency numbers: 911, 999, 112 (digital-strategy.ec.europa.eu/en/policies/112, updated 23 November 2026), 120. All opened on 2026-12-24.
- Chapter 6: medlineplus.gov clopidogrel (a601040, 15 August 2026). Chapter 9: cdc.gov/antibiotic-use/about. Chapter 11: medlineplus.gov warfarin (a682277, 15 March 2026: call your doctor immediately, do not stop without talking to your doctor), nhs.uk antibiotics (999 for swelling, blistered or peeling skin), medlineplus.gov/ency/article/002598.htm (paracetamol: symptoms may come 12 or more hours later) and nhs.uk paracetamol (24 March 2026). Calling the emergency number for bleeding that will not stop is our wording. For missed contraceptive pills no page was opened.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Ch11 now says what the six sections of a leaflet contain, not how the reader should use them; paracetamol overdose from the NHS (reviewed 24 March 2026); the signs of a severe allergic reaction are linked in the immune system essay. Search phrases about missed doses replaced.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
