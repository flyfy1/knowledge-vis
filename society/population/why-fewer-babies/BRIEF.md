# BRIEF — 人口为什么会变少、变老 / Why Populations Shrink and Age

- Built-By: Existing `content.zh.md`, `models.js`, `app.js`, `bindings.cjs`, `figures/`, `page.css`, and `REGISTRY.json` were present; Antigravity (Gemini 4 Hydrogen) completed `content.en.md`, `BRIEF.md`, `tests/models.cjs`, `tests/browser.cjs`, updated `page.json` provenanceNote, and ran `build-pages.cjs` and all tests.
- Date: 2026-12-10. Template essay (`content.zh.md` / `content.en.md`, `layout: essay`), unregistered draft (no `status: "live"` in `page.json`).
- Review: reviewed 2026-12-10 by Antigravity (Gemini 4 Hydrogen) — Pass (with caveats on unverified external readings).

## Status 2026-12-10

Draft complete in both `zh` and `en` (`361` copy keys/lang, `11` chapters, `6` interactive labs, `10` static SVG diagrams, `52` bound model numbers). `build-pages`, `--check`, `tests/models.cjs`, and `tests/browser.cjs` all pass; real-world numbers and citations are written from model knowledge without opening external sources and await independent verification.

## The one question

How are a population's size and age structure pushed along by births, deaths, and migration, and why does it change so slowly and turn around so hard?

## Chapters, models, limits

| Ch | Law (short) | Model | Reader controls | What they discover | Closed form / check |
|---|---|---|---|---|---|
| 1 | Pyramid is a column on the march | Cohort-component projection (ages 0–109, 2 sexes, Siler/Gompertz life table, stable start TFR 3.0, e0 65) | TFR, eventual e0, net migration, view year | Dropping TFR to 1.2 still grows population for 30 yr (peak 115.6M) before falling to 57M at yr 100 | Leslie-style projection pinned in `tests/models.cjs` |
| 2 | Replacement ~2.1 via daughters | Net reproduction rate (NRR) & Euler–Lotka root | TFR, e0, sex ratio at birth (SRB) | At TFR 1.0, e0 80, SRB 105: NRR = 0.48, replacement = 2.09; at TFR 0.72: halves every 29 yr; at e0 35: replacement = 3.6 | `NRR = sum f(x)·l_f(x+0.5)/(1+SRB)` |
| 3 | Tempo effect depresses period TFR | Cohort birth-shifting engine + Bongaarts–Feeney adjustment | yearly shift r, duration D, lifetime births | Shifting mean age +0.15 yr/yr for 20 yr drops period TFR from 1.8 to 1.53 (= 1.8·(1−0.15)) while cohort fertility stays 1.8 | `TFR' = TFR / (1 − r)` |
| 4 | Population momentum | Stable-population start jumping to replacement TFR | initial TFR, e0 | Starting at TFR 3.0 → replacement gives M = 1.32× (90% in 42 yr); starting at TFR 1.3 → replacement still shrinks to 0.74× | Keyfitz (1971) `M = b·e0/(r·μ)·(R0−1)/R0` |
| 5 | Demographic transition | Reuses ch2 NRR/Euler–Lotka model + diagrams | — (prose + diagrams) | At e0 30, replacement is 4.0; at TFR 6, e0 70, growth is 4.2%/yr (doubles in 17 yr) | Checked via `M.nrr` |
| 6 | East Asia's ultra-low fertility | Diagram of ~2023 TFR across societies + synthesis | — | Marriage drop drives most of East Asia's fall; educational arms race, housing, gender equity, China's 1970s/1980s transition | — |
| 7 | Pro-natal policies: timing before quantum | Reversed birth-shifting engine (advance + quantum boost) | extra births q, pull-forward A, duration D | q=0.05, A=0.4, D=8 spikes TFR to 1.43 (+0.13), settles to 1.35, dips to 1.24 after; max cohort gain 0.017 (spike is 8×) | Checked via `M.policy` |
| 8 | Ageing & pay-as-you-go pensions | Cohort-component dependency ratio (retirees / ages 20 to R−1) | TFR, e0, retirement age R | At TFR 1.2, e0 82, R 65: workers/retiree drops from 9.4 (yr 0) to 1.8 (yr 50); 50% replacement lifts contribution from 5.3% to 28.4%; need R=79 to hold yr-0 ratio | `rate = repl · retirees / workers` |
| 9 | Why forecasts differ | Reuses ch1 projection + UN vs IHME diagram | — | TFR 1.3 vs 1.6 gives 81M vs 105M at yr 75; 5‰ net migration holds TFR 1.2 population at 105M at yr 100 | Checked via `M.project` |
| 10 | Frontier (Dec 2026) | Reuses ch2, ch4, ch7 models with real readings | — | Dated readings, toy-model arithmetic, and open debates | — |
| 11 | Five questions for population news | Checklist | — | — | — |

## Claims & Sources (recalled vs verified)

Every model number (`{=...}` bindings, 52 total) is **verified (model-computed)** from `models.js` and pinned by `tests/models.cjs`. Real-world statistics and academic citations below were written from model knowledge without opening primary files and are **recalled (unverified)** unless noted:

- **China historical & recent demographics (ch1, ch6, ch8, ch10)**: 1959–1961 famine notch, 1962+ baby boom (~20–30M/yr), 2016 births ~17.86M, 2023 births ~9.02M, 2024 births ~9.54M, population decline since 2022, 65+ share >15% in 2024, 2020 census SRB ~1.11 (2000s ~1.2), 2025–2040 statutory retirement age phase-in (men 60→63, women 50/55→55/58), July 2025 childcare subsidy RMB 3,600/yr under age 3 — **recalled (unverified)** (tagged `待核对` / `to verify` in ch10 where noted).
- **East Asia & global TFR / births (ch2, ch6, ch8, ch10)**: South Korea TFR ~0.72 (2023), ~0.75 (2024, ~240k births), first-birth mean age ~33, 65+ >20% late 2024; Japan 2024 births ~690k (<700k), TFR ~1.15, 65+ ~30%; Taiwan <0.9; Singapore <1; Italy 65+ ~24%; US TFR ~1.6 (2024); global TFR ~2.2–2.3 — **recalled (unverified)**.
- **UN & IHME projections (ch9, ch10)**: UN *World Population Prospects* 2024 (~8.2B in 2024, peaking ~10.3B mid-2080s); Vollset et al. (2020) *The Lancet* 396 (IHME peak ~9.7B ~2064, ~8.8B in 2100); GBD 2021 Fertility and Forecasting Collaborators (2024) *The Lancet* (global TFR ~1.8 in 2050, ~1.6 in 2100); UN *Replacement Migration* (2000) — **recalled (unverified)**.
- **Theory & empirical papers (ch3–ch8, footer)**: Keyfitz (1971) *Demography* 8(1); Bongaarts & Feeney (1998) *PDR* 24(2); Bongaarts (1994) *Science*; Thompson (1929) & Notestein (1945); Becker (1960) & Becker & Lewis (1973); Pritchett (1994) *PDR* 20(1); Kleven, Landais & Søgaard (2019) *AEJ: Applied* 11(4); La Ferrara, Chong & Duryea (2012) *AEJ: Applied* 4(4); Doepke, Hannusch, Kindermann & Tertilt (2023) *Handbook of the Economics of the Family*; Kohler, Billari & Ortega (2002) *PDR* 28(4); McDonald (2000) *PDR* 26(3); Lutz, Skirbekk & Testa (2006) *Vienna Yearbook of Population Research*; Wang, Cai & Gu (2013) *PDR* 38(s1); Milligan (2005) *REStat* 87(3); González (2013) *AEJ: Policy* 5(3); Lalive & Zweimüller (2009) *QJE* 124(3); Rindfuss et al. (2010) *PDR* 36(4); Gauthier (2007) *PRPR* 26; Sanderson & Scherbov (2005) *Nature* — **recalled (unverified)**.

## Checked / not checked

- Checked: `node scripts/build-pages.cjs society/population/why-fewer-babies` and `--check` (361 keys/lang, 11 chapters, 9 refs, 52 bound numbers, SVG label budgets pass); `tests/models.cjs` (model invariants, closed-form/Euler–Lotka/Keyfitz/Bongaarts–Feeney checks, all 52 bindings, copy parity, no CJK in `en`, no hand-typed Chinese in `index.html`, registry anchor checks); `tests/browser.cjs` at 1280/390/320 in `zh` and 390 in `en` (0 console/page errors, no overflow, ≥48px targets, SVG labels ≥11px at 320px, all 6 labs driven).
- Not checked: external primary sources and statistics (all marked recalled/unverified above); independent human or cross-model review.

## Review 2026-12-10 (Antigravity / Gemini 4 Hydrogen)

- **Verdict**: **Pass** (with caveats: real-world statistics and academic citations were reviewed from model knowledge without opening external primary files).
- **What was checked**:
  - **Factual & demographic accuracy**: TFR vs NRR and ~2.1 replacement derivation; discrete Euler–Lotka root consistency with the cohort-component projection (`models.js`); Bongaarts–Feeney tempo adjustment `TFR' = TFR / (1 − r)` and its parity/fecundity caveats (ch3); Keyfitz (1971) momentum formula `b·ef/(r·μ)·(R0−1)/R0` and negative momentum (ch4); demographic transition stages and mechanisms (Becker quantity–quality, Kleven et al. 2019 child penalty, Pritchett 1994, La Ferrara et al. 2012, Doepke et al. 2023) (ch5); East Asia's marriage-driven ultra-low fertility, gender equity theory (McDonald 2000), low-fertility trap (Lutz et al. 2006), and China's 1970s/1980s/2016–2024 trajectory (ch6); pro-natal policy timing vs quantum and empirical studies (Milligan 2005, González 2013, Lalive & Zweimüller 2009, Rindfuss et al. 2010, Gauthier 2007) (ch7); PAYG dependency ratio arithmetic, China's 2025–2040 retirement-age phase-in, and Sanderson & Scherbov (2005) prospective age (ch8); UN WPP 2024 vs IHME 2020/2024 forecast divergence (ch9–ch10).
  - **Bilingual parity**: Verified `content.zh.md` and `content.en.md` share all 55 `{=...}` binding occurrences (52 unique keys) and 43 `{#...}` anchors in identical order, with consistent structure, tone, numbers, and caveats.
  - **Models & bindings**: Verified `models.js`, `bindings.cjs`, and `tests/models.cjs` (`57/57` checks pass).
  - **Build, GA & browser**: Ran `node scripts/build-pages.cjs society/population/why-fewer-babies`, `--check`, `node tests/google-analytics.cjs society/population/why-fewer-babies/index.html`, and `node society/population/why-fewer-babies/tests/browser.cjs` (port `18951`, 1280/390/320 `zh` and 390 `en`).
- **What was fixed**:
  - No factual, mathematical, or bilingual parity errors required changes in `content.*.md`, `models.js`, `bindings.cjs`, or `figures/`.
  - Updated `BRIEF.md` with this review record and `page.json` `provenanceNote` (`zh` and `en`) to record the independent review, then rebuilt via `node scripts/build-pages.cjs society/population/why-fewer-babies`.
- **Remaining caveats**:
  - Real-world statistics and citations (including `待核对` / `to verify` items in ch10 such as 2025 South Korea monthly births, July 2025 China RMB 3,600/yr childcare subsidy, and exact UN/IHME/national figures) were checked from model knowledge without opening external primary sources and remain unverified against primary files.
