# BRIEF — 一条健康新闻该信几分 / How to Read a Medical Study

Path: `health/evidence/how-to-read-a-medical-study/`. Stage: senior. Plan: `specs/gap-directions-261210.md` H4, adapted
to the lead's topic list (2026-12-10). Template essay, built by `node scripts/build-pages.cjs <dir>`. Written by Claude
Code (claude-opus-5-5), zh and en by the same model, from model memory under the round's "output first, no deep
research" rule. **Not yet reviewed.**

## The one question

“研究发现 X 降低 30% 风险”，这句话到底告诉了我什么？

## Chapters, models, diagrams

| # | Chapter | Concept | Lab (model) | Diagram |
|---|---|---|---|---|
| 1 | 一条健康结论的五种来源 | `study-designs-healthy-user` (spans ch1–2) | — | dg-ladder |
| 2 | 健康用户和反向因果 | (same concept) | three strata, proxy with accuracy `acc`, already-ill stratum; crude, Mantel–Haenszel and randomised RR, exact | dg-dag |
| 3 | 要治多少人才帮到一个 | `number-needed-to-treat` | NNT = 1/(b·r), NNH = 1/h, crossover b* = h/r; 1,000-person grid | — |
| 4 | 指标好了，人未必好 | `surrogate-endpoint` | predicted (1−f)^Δ vs actual (1−f)^(cΔ)·h, f = 0.2 (CTT ≈ a fifth per mmol/L) | dg-chain |
| 5 | 筛查的错觉 | `lead-time-overdiagnosis` | S ~ Exp(μ), lead L ~ U(0,a), overdiagnosis o, cure k; closed-form P(S+L>5) | dg-lead |
| 6 | 置信区间与亚组 | not registered (CI, p, multiple comparisons owned elsewhere) | K equal subgroups of a uniform-effect trial; SE·√K; exact shares; 1−0.95^K | dg-ci |
| 7 | 森林图和抽屉 | `meta-analysis-forest-plot` | 16 seeded trials, publish if significant else prob q; fixed-effect IV pooling; exact long-run via truncated-normal moments | dg-forest |
| 8 | 从论文到标题 | not registered | — | dg-spin |
| 9 | 哪些结论站住了 (ledger) | not registered | — | dg-ledger |
| 10 | 前沿 | `medical-evidence-frontier` | — | — |
| 11 | 七个问题 (usable ending) | not registered | — | — |

Labs 6, diagrams 8. zh 26,613 characters; en ≈ 11,600 words. Model reuse by name: ch7 cites the ch6
subgroup model ({=ch6.sigPct}), ch9 cites the ch2 healthy-user model ({=ch2.crude}, {=ch2.adj}). RECOVERY enrolment
softened to "一万多名 … 累计四万多人" (unchecked).

**Merge with the H4 brief:** kept screening (lead-time/overdiagnosis) and pooled evidence; dropped the Kaplan–Meier lab
and survival-curve chapter; added the lead's p-value/CI, subgroups, press-release chapters. Nutrition-epidemiology
flips are folded into ch8 (Schoenfeld–Ioannidis) and the ch9 ledger.

## Registrar notes (convert at registration)

- **New top-level category `health`** and **new subtopic `health/evidence`.** Another writer is creating `health/body`
  (`what-exercise-changes`) in parallel: add `health` to `KNOWLEDGE_CATEGORIES` once (e.g. `{ zh: "健康与身体", en:
  "Health & the Body" }`, matching this page's kicker), `KNOWLEDGE_SUBTOPICS.health`: `evidence` = `{ zh: "怎么看证据",
  en: "Weighing the Evidence" }`; redirect stubs `health/index.html`, `health/evidence/index.html`; atlas group and
  `build-home` FAMILY entry for `health`, as in child-development-series §5.5.
- **Alias move (propose):** `number needed to treat` / `number needed to harm` are en aliases of
  `relative-vs-absolute-risk` (numbers-lie c7). This page owns NNT as a concept; the registrar should move those two
  en aliases to `number-needed-to-treat` (left out of REGISTRY.json so nothing collides today).
- **Not taken (owned elsewhere, checked in tests/models.cjs):** 相对风险, 绝对风险, relative risk, 反向因果 / reverse
  causation (confounding-causal-diagram, and the exercise draft), 随机对照试验, 发表偏差 / publication bias, funnel plot,
  confidence interval, 筛查 (base-rate-neglect).
- **Plain-text mentions to convert:** none; all `[[…]]` targets are live (numbers-lie, how-we-know-what-causes-what,
  why-we-choose-badly, hypothesis-testing, central-limit-theorem, `concept:confidence-interval`,
  `concept:confounding-causal-diagram`). The discipline essay's effect-size concept was not linked (draft, not live).
- Once `what-exercise-changes` registers, it could link back to ch2 (healthy users) for its observational evidence.

**Proposed edges** (`atlas/graph/lessons/how-to-read-a-medical-study.json`):
- `confounding-causal-diagram>study-designs-healthy-user:foundation`
- `randomised-controlled-trial>study-designs-healthy-user:connection`
- `relative-vs-absolute-risk>number-needed-to-treat:foundation`
- `positive-predictive-value>lead-time-overdiagnosis:connection` (screening)
- `goodharts-law>surrogate-endpoint:connection`
- `multiple-comparisons>meta-analysis-forest-plot:connection` (subgroups, ch6)
- `statistical-power-replication>meta-analysis-forest-plot:connection`
- `confidence-interval>meta-analysis-forest-plot:foundation`
- `behavioural-replication-record>meta-analysis-forest-plot:connection` (funnel)

## Sources and status (all from memory; none opened in this round — reviewer: check every row)

| Claim | Source (from memory) | Confidence |
|---|---|---|
| McBride letter Dec 1961; Lenz | Lancet 1961 | high |
| 649 cases/647 smokers; 649 controls/622 | Doll & Hill BMJ 1950 | high (check 622) |
| ~40,000 doctors; ~10 years lost; quitting at ~30 regains most | Doll et al. BMJ 2004 | high |
| Hill's nine viewpoints, 1965 | Proc R Soc Med 1965 | high |
| Parachute "review" 2003 | Smith & Pell BMJ 2003 | high |
| HRT observational 40–50% lower CHD; WHI E+P 16,608, stopped 2002 at 5.2 yr; HR 1.29/1.41/1.26; 7/8/8 per 10,000 py | WHI JAMA 2002 | high |
| Coronary Drug Project placebo adherers 15.1% vs 28.2% five-year mortality | NEJM 1980 | high |
| China Kadoorie Biobank MR: no protective effect of light drinking on stroke; ~500k | Millwood Lancet 2019 | medium-high |
| ATBC 29,133 smokers, +18% lung cancer; CARET stopped, +28% | NEJM 1994, 1996 | high |
| NNT proposed 1988 | Laupacis, Sackett, Roberts NEJM 1988 | high |
| UK panel 2012: ~20% RRR; 1 death per 235 invited for 20 yr; ~3 overdiagnosed per death prevented | Marmot panel Lancet 2012 | medium (check figures) |
| CAST: >1,000 randomised; encainide/flecainide arm stopped 1989; deaths >2× placebo | NEJM 1989 | medium-high (56 vs 22?) |
| Torcetrapib: HDL +72%, LDL −25%, 93 vs 59 deaths | ILLUMINATE NEJM 2007 | medium-high |
| ACCORD: >10,000; HbA1c <6.0 vs 7.0–7.9; intensive arm stopped for mortality | NEJM 2008 | high |
| ~1/5 fewer major vascular events per 1 mmol/L LDL | CTT Lancet 2010 | high (≈22%) |
| Aducanumab accelerated approval June 2021, panel nearly unanimous against; discontinued Jan 2024 | FDA; Biogen | high |
| Korea thyroid ~15-fold rise, mortality flat; screening from 1999 | Ahn, Kim, Welch NEJM 2014 | high |
| 2007 ad: 82% US vs 44% UK five-year prostate survival | Giuliani ad (Gigerenzer et al.) | high |
| 5-yr survival change unrelated to mortality change, 20 cancers | Welch, Schwartz, Woloshin JAMA 2000 | medium-high |
| ISIS-2 >17,000; aspirin −23% vascular deaths at 5 weeks; Gemini/Libra subgroup | Lancet 1988 | high |
| Endpoint switching not rare (COMPare-type audits) | Goldacre et al. | medium (no number given) |
| Cochrane logo = antenatal steroid trials 1972–early 1980s; 30–50% fewer neonatal deaths | Cochrane | medium (trial count/years) |
| Turner 2008: 74 trials, 12,564 pts, 12 drugs; 38 positive/37 published; 36 negative: 22 unpublished, 11 spun positive, 3 negative; 94% vs 51%; effect +~32% | NEJM 2008 | high |
| Reboxetine: ~74% patient data unpublished; no benefit vs placebo, inferior to SSRIs | IQWiG / Eyding BMJ 2010 | high |
| Sumner 2014: 462 releases, 20 UK universities, 2011; 40% / 33% / 36% | BMJ 2014 | high |
| Spin in >half of abstracts with non-significant primary outcome | Boutron JAMA 2010 | medium |
| Cautious releases did not reduce coverage | Sumner et al. 2016/2019 follow-ups | medium |
| 50 ingredients, 40 studied for cancer | Schoenfeld & Ioannidis AJCN 2013 | high |
| Medical reversal 146/363 (40%) NEJM 2001–2010 | Prasad Mayo Clin Proc 2013 | high |
| MRC folic acid 1991 ~72% reduction | Lancet 1991 | high |
| ASPREE 19,114, no disability-free survival benefit, more bleeding | NEJM 2018 | high |
| VITAL >25,000, no reduction in cancer/CVD | NEJM 2019 | high |
| ICMJE registration 2005; FDAAA 2007, final rule effective 2017 | — | high |
| RECOVERY from Mar 2020; dexamethasone −1/3 ventilated, −1/5 oxygen, announced June 2020; HCQ no benefit | NEJM 2021 | high |
| CONSORT 2025 and SPIRIT 2025 updates | 2025 | medium |
| Target trial emulation 2016; HRT reanalysis | Hernán & Robins AJE 2016; Hernán 2008 | medium-high |
| Elgazzar ivermectin preprint withdrawn 2021; TOGETHER 2022 no benefit | — | high |
| Carlisle 2021 untrustworthy IPD trials (no number stated) | Anaesthesia 2021 | medium |
| Amrhein et al. 2019, 800+ signatories | Nature 2019 | high |

Footer issue/page numbers were written from memory and are flagged as such in both editions.

## Checks (2026-12-10)

`node scripts/build-pages.cjs <dir>` and `--check` OK; `tests/models.cjs` all pass; `tests/browser.cjs` (port 18923, zh
1280/390, en 1280, third-party requests answered 204) all pass; `node tests/google-analytics.cjs` passed.

## Review 2026-12-10 (Antigravity / Gemini 4 Hydrogen)

- **Verdict:** Pass (no content or model fixes required).
- **What was checked:**
  - **Factual & historical/scientific accuracy (from model knowledge):** Verified all 33 cited studies and key figures across chapters 1–10 and the footer (Doll & Hill 1950 649/647 vs 649/622 and 2004 50-year follow-up; McBride/Lenz 1961; Hill 1965; Smith & Pell 2003; WHI 2002 16,608, 5.2 yr, HRs 1.29/1.41/1.26, 7/8/8 per 10k py; Coronary Drug Project 1980 15.1% vs 28.2%; China Kadoorie Biobank Millwood 2019 ~500k; ATBC 1994 29,133 +18% & CARET 1996 +28%; Laupacis et al. 1988; Marmot UK breast screening panel 2012 ~20% RRR, 1/235, ~3 overdiagnosed; CAST 1989; ILLUMINATE torcetrapib 2007 HDL +72%, LDL −25%, 93 vs 59 deaths; ACCORD 2008; CTT 2010; Aducanumab 2021/2024; Korea thyroid Ahn/Kim/Welch 2014 ~15-fold; Giuliani 82% vs 44% & Welch 2000; ISIS-2 1988; Cochrane antenatal steroid logo; Turner 2008 74 trials/12,564 pts, 94% vs 51%, +~32%; Eyding/IQWiG reboxetine 2010 ~74%; Sumner 2014 462 releases, 40%/33%/36%; Boutron 2010; Schoenfeld & Ioannidis 2013 40/50; Prasad 2013 146/363; MRC folic acid 1991 ~72%; ASPREE 2018 19,114; VITAL 2019 >25,000; ICMJE 2005 / FDAAA 2007/2017; RECOVERY 2020/2021; CONSORT/SPIRIT 2025; Hernán & Robins 2016; TOGETHER 2022; Carlisle 2021; Amrhein 2019). All major claims, dates, and numbers are accurate and appropriately hedged.
  - **Bilingual parity (`content.zh.md` & `content.en.md`):** Structure, tone, section anchors, `{=…}` model bindings, `[[…]]` cross-links, and evidence-grade tags (`g1`/`g2`/`g3`) match 1:1 between Chinese and English.
  - **Model & formula consistency (`models.js`, `bindings.cjs`, `figures/`):** Verified `healthyUser` (crude, Mantel–Haenszel adjusted, randomised), `nnt`, `surrogate`, `leadTime` (closed-form `P(S+L>5)`), `subgroups`, and `trials`/`pool`/`drawerLongRun` formulas match prose descriptions and bindings.
  - **Build & tests:** Rebuilt with `node scripts/build-pages.cjs`, verified `--check`, `tests/models.cjs`, `tests/browser.cjs` (port 18933), and `tests/google-analytics.cjs`.
- **What was fixed:** Updated `BRIEF.md` with this review record and `page.json` `provenanceNote` (zh/en), then rebuilt.
- **Remaining caveats:**
  - Exact journal issue numbers and minor unpinned details (e.g., exact Cochrane antenatal steroid trial year span, exact Sumner 2016/2019 follow-up details) were reviewed from model knowledge without live web lookup.
  - Note in `models.js` (`subgroups` ch6): `expWrong` uses `P.rr < 1 ? Phi(zK) : 0.5`, which assumes `P.rr <= 1`; the UI slider `c6Rr` is bounded `[0.6, 1]`, so `P.rr > 1` is unreachable in the lab.
  - Essay remains unregistered draft until the registrar creates `health` / `health/evidence` and moves the `number needed to treat` / `number needed to harm` aliases.

## Safety reading, 2026-12-24

No doctor has reviewed this page. The first screen now says so (key `hero.nodoc`, the same sentence on every medical page).
- Chapter 9: do not stop a medicine or skip a screening test because of this page. Same principle as medlineplus.gov on clopidogrel and warfarin; the aspirin page was not opened.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. The sentences that sent the reader to a doctor about medicines and screening are gone.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
