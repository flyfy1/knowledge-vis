# BRIEF — 明知道不划算，为什么还是这么选 / Why We Choose Badly, Predictably

Path: `psychology/decision/why-we-choose-badly/` (new subtopic `psychology/decision`). Stage: senior.
Plan: `specs/essay-briefs/TASK-graph-r3.md` §4 C6. Writer rules: `.agent/graph-r3/WRITER-NEW.md`.
Template essay (content.zh.md + figures + page.json "layout"), built by `node scripts/build-pages.cjs <dir>`.

## The one question

人的选择偏离「算清楚再选」的方向为什么这么固定，固定到可以预测？

## Chapters and models

| # | Chapter | Concept | Model (lab) | Diagram |
|---|---|---|---|---|
| 1 | 第一个数字会拖住后面的估计 | `anchoring-adjustment` | reader spins a 10/65 wheel and answers; 400-person anchoring model E = wA + (1 − w)B fitted to T&K 1974 (w = 20/55, unanchored median 34) | dg-anchor |
| 2 | 不一致的耐心 | `present-bias-hyperbolic-discounting` | exponential / hyperbolic / β-δ; 100 now vs 110 in 7 days; flip day t* = 70 − 1/k = 50 | dg-curves |
| 3 | 不选也是一种选 | `default-effect-choice-architecture` | opt-in / opt-out / active choice; v ~ N(μ, 1), switching cost c, fitted exactly to Madrian–Shea 37% / 86% (μ = 0.37, c = 0.71) | dg-default (bars to scale) |
| 4 | 钱在心里分了账户 | `mental-accounting` | co-holding cost min(S, D)(r_d − r_s) against the insurance value p·L | dg-jars |
| 5 | 觉得自己有九成把握的时候 | `overconfidence-calibration` | ten-question 90% interval quiz with binomial score; hit rate 2Φ(1.645 s) − 1; CFO width 0.36 | — (the lab is the figure) |
| 6 | 容易想到的就觉得常见 | `availability-representativeness` | Miller–Sanjurjo streak-selection bias, exact by enumeration (17/42 at n = 4, k = 1) | dg-linda |
| 7 | 哪些结论站住了：重复实验之后 | `behavioural-replication-record` | funnel plot with a file drawer; exact published mean and PET intercept from truncated-normal moments | dg-ledger, dg-funnel |
| 8 | 前沿在哪 | `behavioural-frontier` | — | dg-scale (bars to scale) |
| 9 | 收尾：下次做选择之前 | not a concept (rule 1) | — | — |

8 concepts (rule 3: 8 + frontier; here 7 + frontier). Labs 7, static diagrams 8.

## Concepts, aliases and registrar notes

- **New subtopic `psychology/decision`.** At registration the registrar adds it to `KNOWLEDGE_SUBTOPICS` (psychology)
  with a name such as `{ zh: "判断与决策", en: "Judgement & Decision-Making" }` and creates the redirect stub
  `psychology/decision/index.html` (copy `psychology/cognition/index.html` or let build-site-nav do it).
- **Alias moves (brief):** the bare 过度自信 moves here from `disposition-effect-overtrading` (that chapter keeps
  过度交易 and "overconfidence in trading"). This page now lists 过度自信 / overconfidence under
  `overconfidence-calibration`, so the registrar must drop the bare 过度自信 from `disposition-effect-overtrading`
  when this registers.
- **Not taken:** 损失厌恶, 前景理论, 沉没成本, loss aversion, prospect theory, sunk cost, 过度交易, behavioural/behavioral
  finance (why-markets-go-mad frontier), funnel plot (`small-sample-variability`), 发表偏差 / publication bias, 统计功效,
  可重复性危机 / replication crisis (C1). Checked by `tests/models.cjs`.
- **Owned per brief:** 锚定效应, 现时偏好, 双曲贴现, 拖延, 默认选项, 助推, 心理账户, 可得性启发, 认知偏差, 行为经济学,
  anchoring, present bias, hyperbolic discounting, default effect, nudge, mental accounting, overconfidence,
  availability heuristic, cognitive bias, behavioural economics — all present.
- **C1 (`probability/inference/how-we-know-what-causes-what`) is named in plain text only** (it is written, not
  registered): ch7 paragraphs 2 and 7 and frontier item d2 say 《怎么知道是 A 导致了 B》第 6 章 / 第 6、7 章. When C1 is
  live, convert them to `[[how-we-know-what-causes-what#ch6|…]]` (and `#ch7`). Ch7 deliberately does not re-teach
  power, PPV, type-M exaggeration or the OSC/Camerer/Many Labs 2 aggregate numbers (C1 ch6 owns them); it covers the
  per-effect record in this field and publication bias via the funnel plot, which C1 does not model.

**Proposed edges** (for `atlas/graph/lessons/why-we-choose-badly.json`):
- `expected-value>anchoring-adjustment:foundation`
- `anchoring-adjustment>prospect-theory-loss-aversion:connection` (reference points) [R]
- `present-value-discounting>present-bias-hyperbolic-discounting:foundation` (the exponential benchmark)
- `interest-price-of-time>present-bias-hyperbolic-discounting:connection`
- `present-bias-hyperbolic-discounting>default-effect-choice-architecture:foundation` (procrastination makes defaults sticky)
- `default-effect-choice-architecture>regular-investing-lump-sum:application` [R]
- `default-effect-choice-architecture>pension-paygo-dependency:connection` (UK auto-enrolment)
- `veil-of-ignorance>default-effect-choice-architecture:connection` (legitimacy of nudges)
- `ethical-frameworks>default-effect-choice-architecture:connection`
- `opportunity-cost>mental-accounting:foundation` (fungibility)
- `sunk-cost>mental-accounting:connection` (the theatre-ticket problem)
- `marginal-thinking>mental-accounting:connection` (the 20-minute drive)
- `mental-accounting>emergency-fund-self-insurance:connection`
- `certainty-equivalent-insurance>mental-accounting:connection` (cash as insurance)
- `lifetime-budget-saving-rate>mental-accounting:connection`
- `signal-detection-theory>overconfidence-calibration:connection` (calibration vs sensitivity)
- `overconfidence-calibration>disposition-effect-overtrading:foundation` (overtrading)
- `probability>availability-representativeness:foundation`
- `bayes>availability-representativeness:connection`
- `base-rate-neglect>availability-representativeness:connection` (rule 5: base-rate-neglect stays the introduction)
- `small-sample-variability>availability-representativeness:connection` (law of small numbers)
- `regression-to-the-mean>availability-representativeness:connection` [R]
- `multiple-comparisons>behavioural-replication-record:connection`
- `small-sample-variability>behavioural-replication-record:connection` (funnel plot)
- `anchoring-adjustment>behavioural-replication-record:connection`
- `default-effect-choice-architecture>behavioural-frontier:application` (rule 2)
- `behavioural-replication-record>behavioural-frontier:application` (rule 2)
- when C1 registers: `statistical-power-replication>behavioural-replication-record:foundation`

Links on the page (all live, checked by the build): why-markets-go-mad (ch5–ch7), scarcity-moves (c2), why-one-rate-moves-everything
(ch1), where-money-comes-from (ch6), how-long-will-the-money-last (ch1, ch9), when-buyers-cant-see-quality (ch1, ch9),
can-a-country-go-bankrupt (ch6), numbers-lie (c1, c2, c6), signal-detection (step3), bayes-updating (step0, step1),
veil-of-ignorance, ethics-decisions, expected-value, memory-attention (step0), scarcity-moves (c5 incentives),
how-long-will-the-money-last (ch10). Every must-link concept of the brief is linked except C1 (plain text, not live).
Extra edges these links support: `working-memory-attention>availability-representativeness:connection`,
`availability-representativeness>information-cascade-herding:connection` [R], `incentives>default-effect-choice-architecture:connection`.

## Sources for real-world figures

Checked by a fact-check sub-agent on 2026-12-02 against primary PDFs, abstracts or official tables unless marked.

- Tversky & Kahneman 1974, Science 185(4157): medians 25 / 45 for anchors 10 / 65; 2,250 / 512, product 40,320. VERIFIED.
- Jacowitz & Kahneman 1995, PSPB 21(11): mean anchoring index ≈ 0.49 over 15 problems. SECONDARY (class replication write-up).
- Laibson 1997, QJE 112(2): 443–478. Augenblick, Niederle & Sprenger 2015, QJE 130(3): money β 0.97–0.99; effort
  allocations a week ahead ≈ 9% above same-day. VERIFIED from NBER w18734 (working-paper numbers).
- DellaVigna & Malmendier 2006, AER 96(3): 7,752 members, fee over $70, 4.3 visits/month, over $17 per visit ($17.27),
  10-visit pass $10/visit, ≈ $600 forgone. VERIFIED.
- Madrian & Shea 2001, QJE 116(4): 37.4% → 85.9%; 76% at the 3% default; ≈ three-quarters fully in the money-market
  default. VERIFIED (NBER w7682).
- Johnson & Goldstein 2003, Science 302: online 42 / 82 / 79%; effective consent opt-out mostly ≥ 98% (Sweden 85.9%),
  opt-in 4.25–27.5%. VERIFIED (country-bar mapping read from the figure labels).
- Thaler & Benartzi 2004, JPE 112(S1): 3.5% → 13.6% over 40 months. SECONDARY (Chicago Booth abstract).
- DWP, Workplace pension participation 2009–2025 (30 July 2026), Table 1.1: eligible private-sector employees 42% (2012) → 88% (2025). VERIFIED.
- Tversky & Kahneman 1981, Science 211: 46% / 88% (ticket / bill); 68% / 29% ($15 / $125, $5 saving, 20 min). VERIFIED.
- Telyukova 2013, RES 80(3): 27% of households (SCF 2001) revolve card debt (avg ≈ $5,766, APR 14%) while holding liquid
  assets (avg ≈ $7,338). VERIFIED from the paper PDF. Gross & Souleles 2002 cited as first documentation (no figure taken).
- Moore & Healy 2008, Psych Review 115(2): three forms; 90% intervals usually hit < 50% (30–50% in Teigen & Jørgensen 2005). VERIFIED.
- Ben-David, Graham & Harvey 2013, QJE 128(4): 36% inside 80% intervals, 13,300+ forecasts, 10 years. VERIFIED.
- Tversky & Kahneman 1973 (letter K): no numbers quoted; claim matches the 1974 paper's summary. Lichtenstein et al. 1978: VERIFIED (abstract).
- **Linda problem 85% (T&K 1983): NOT VERIFIED** against Table 1 of the paper; widely quoted figure. Reviewer: check.
- Gilovich, Vallone & Tversky 1985; Miller & Sanjurjo 2018, Econometrica 86(6): 17/42 at n = 4 (also enumerated by the tests). VERIFIED.
- Many Labs 1 (Klein et al. 2014): 13 effects, 36 samples, 6,344 people; anchoring among the strongest (SECONDARY for
  "strongest"); framing and sunk cost replicated (from my knowledge of the paper; NOT separately verified).
- Ruggeri et al. 2020, NHB 4: 19-country prospect-theory replication. Not re-checked (cited in why-markets-go-mad too).
- Hagger et al. 2016: 23 labs, 2,141, d = 0.04. Vohs et al. 2021: 36 labs, 3,531, d = 0.06. VERIFIED.
- Shu et al. 2012 retracted 13 Sep 2021 (Data Colada [98], 17 Aug 2021, Study 3 field data); Kristal et al. 2020: 4,559 + 1,235. VERIFIED.
- Elderly-walking and money priming failures: stated without numbers (Doyen et al. 2012; ML1 currency priming). Not separately verified.
- Iyengar & Lepper 2000: 30% vs 3% of those who stopped. Scheibehenne et al. 2010: 50 experiments, 63 conditions, 5,036, mean ≈ 0. VERIFIED.
- Mertens et al. 2022: d = 0.45 (published abstract; Maier quotes 0.43), 200+ studies, 450+ effects, 2,149,683 people.
  Maier et al. 2022: adjusted d = 0.04. Szaszi et al. 2022: 0.08–0.31. Jachimowicz et al. 2019: 58 studies, d = 0.68. VERIFIED.
- DellaVigna & Linos 2022: 1.4 pp (8.0%) vs 8.7 pp (33.4%), 126 RCTs, 23 million, ≈ 70% of the gap from selective
  publication and low power. VERIFIED (abstract).
- Milkman et al. 2021 Nature 600: 61,293, 54 interventions, 45% significant (+9–27%), 8% after the four weeks, forecasts
  failed. PNAS 118(20): 47,306 patients, 19 messages, ≈ 5%, best message "reserved for you". VERIFIED (abstracts).
- Kahneman Nobel 2002 citation, died 27 March 2024; Thaler 2017. VERIFIED (nobelprize.org).
- US Pension Protection Act 2006 removing barriers to auto-enrolment: from general knowledge, NOT separately verified.
- Frontier c3 (Gino): Data Colada 2023 posts, defamation claims against Data Colada dismissed Sept 2024, Harvard revoked
  tenure May 2025: SECONDARY (news reports via Wikipedia). Name deliberately not used in the prose.
- Frontier c4: Gandhi, Kiyawat & Tipton, PsyArXiv preprint v2, 15 May 2026, 789 interventions from 280 experiments: lead only, LIGHTLY CHECKED.
- Calibration quiz answers: Eiffel 1889; Moon 384,400 km; 206 bones; Principia 1687; 193 UN members; 88 keys;
  Everest 8,849 m (2020 survey 8,848.86); sunlight 499 s (1 AU / c, pinned by the test); Li Bai 701; c = 299,792 km/s.
- UN share for the anchoring question: 54 African members of 193 ≈ 28%.

## Checked / not checked

- Every `{=…}` number is recomputed in `tests/models.cjs` (145 checks): closed forms against Monte Carlo, the streak bias
  against enumeration, the publication-bias moments against a 400,000-study simulation, PET at d₀ = 0 against zero.
- Not checked: English (stub, a copy of the Chinese with English title/desc; Haiku translates later), 320 px layout,
  the canvas text-overlap sweep, independent review.

## Status 2026-12-02 (writer)

- Built from scratch: models.js, content.zh.md (9 chapters), 7 labs, 8 static diagrams, app.js, page.css, page.json
  (no "status", `"languages": {"en": "stub"}`), REGISTRY.json (8 concepts), bindings.cjs (32 bound numbers), tests,
  tools/make-en-stub.cjs (writes content.en.md; delete when translated).
- Checks: `build-pages --check` OK; `tests/models.cjs` 145/145 (includes an exact alias-collision check against
  site-registry.json and C1's REGISTRY.json); `tests/browser.cjs` 36/36 (zh at 1280 and 390, port 19016, own server);
  `node tests/google-analytics.cjs` passed.
- Alias placement: umbrella terms sit on teaching chapters (认知偏差 / cognitive bias on ch1, 行为经济学 / behavioural
  economics on ch3), not on the replication or frontier chapters. 小数定律 / law of small numbers left to
  `small-sample-variability` (rule 5).
- `content.en.md` is written by `tools/make-en-stub.cjs` (a copy of the Chinese with English front matter), not by hand.
- The hot-hand correction's size is deliberately not quantified (not verified); the prose says only that the
  conclusion reverses and the size is disputed.
- Extra edges from the ch7 links: `survivorship-bias>behavioural-replication-record:connection`.
- Open: Linda 85% unverified; ML1 framing/sunk-cost replication not separately verified; US PPA 2006 claim not
  verified; English translation and independent review pending.

## Status 2026-12-02 (translator)

- `content.en.md` is now a full English translation, written by hand with the Edit and Write tools. It has the same
  keys, chapter ids, `[[refs]]`, `{=…}` tokens and figure labels as `content.zh.md`. Labelled refs use the English
  titles from `pages.config.js`. C1 (how-we-know-what-causes-what, unregistered) stays plain italic text.
- `page.json`: `languages` removed. Both `provenanceNote` strings updated to say the English was translated with
  Claude Code (claude-haiku-5-5) and is not yet independently reviewed.
- Diagram labels shortened to fit: dg-curves `e` and `h` (budget reached 102%). All other labels are under 90%.
- No `万` or `亿` in any binding (`ch2.ann` renders 14,299, a plain number), so `bindings.cjs` is unchanged.
- Checks: `build-pages` OK; `--check` OK; `tests/models.cjs` 146/146 (the no-CJK-in-English check now runs and passes);
  `tests/browser.cjs` 36/36 (zh only, ESSAY_PORT 19024); `tests/google-analytics.cjs` passed.
- Not checked: English layout in the browser (the browser test covers zh only), and the English figure rendering.
- The zh text is unchanged. Open from the writer: the Linda 85% figure is still unverified.
- `tools/make-en-stub.cjs` is now obsolete. It was not deleted (no rm allowed); the registrar or user can remove it.

## Status 2026-12-02 (reviewer)

Verified-By: reviewer (claude-opus-5-5). Scope: all seven models re-derived independently, 9 sources spot-checked,
C1 relationship, en against zh for meaning, English smoke test.

- Models: independent Python re-derivation (`.agent/graph-r3/c6-review/rederive.py`, stdlib only) matches every
  binding: w = 0.364, m = 34, w = 0.5 → 22 / 49; hyperbolic flip by bisection = 50.0 days, vB0 = 81.5, k* = 0.014,
  annualised 14,299%; β-δ: today B = 76.5 < 100, in the future B·δ⁷ = 109.2 > 100, so the flip is at t = 0; μ = 0.374,
  c = 0.706, active 64.6%, unwilling 21.4%, missing 27.6%; co-holding 1,650 against 300; P(≤8) = 26.4%, P(≤6) = 1.28%,
  hit at s = 0.5 = 58.9%, CFO width 0.365; streak bias by a separate enumeration 17/42 (14 sequences), n = 10, k = 3 →
  35.3%; publication bias by a 400,000-study simulation: published 17.8%, naive 0.249, PET 0.144 / 0.003 / 0.205
  (d₀ = 0.1 / 0 / 0.3). The test file derives its values from the models.
- Sources checked: Linda 85% (transparent T vs T&F version, as quoted from T&K 1983 by Charness, Karni and Levin) —
  now VERIFIED (secondary quote of the primary). Many Labs 1 abstract: 10 of 13 replicated; only imagined contact
  (weak), flag and currency priming failed, so framing and sunk cost replicated — VERIFIED. PPA 2006 preempts state
  wage-payment laws for automatic enrolment (law-firm, ICI and CRR summaries) — VERIFIED (secondary). DellaVigna–
  Malmendier AER text: 7,752 members, over $70, 4.3 visits, more than $17, $10 pass, $600 — VERIFIED. Gino: Sept 2024
  dismissal and May 2025 tenure revocation confirmed (Crimson, WGBH, NBC); added the Nov 2026 summary judgment for
  Harvard (Crimson, 5 Nov 2026). Mertens 2022: over 200 studies, over 450 effects, 2,149,683, d = 0.45 — VERIFIED.
  Many Labs 2 (used in C1, not here): 28 effects, 125 samples, 36 countries, 15 (54%) — VERIFIED. Madrian–Shea
  37/86 and T&K 1974 25/45 consistent with the fact-check; not re-opened.
- C1: ch7 and frontier d2 point at C1 ch6 (实验多大才够，结论能重复吗) and ch7 (frontier), which do own power, type M and
  the OSC / Camerer / Many Labs 2 totals; C6 does not re-teach them and takes none of C1's aliases (publication bias
  stays with C1). The three plain-text mentions stay plain until C1 is in site-registry.json (lint warns only).
- Fixes: zh labelled refs used invented page titles; now the registered ones (《价格可以离谱多久》, 《央行调一个利率，
  为什么所有东西的价格都跟着动》, 《钱是从哪里来的》, 《存的钱够花多少年》, 《看不清质量的时候》, 《国家会破产吗》, 《稀缺会搬家》,
  《数字没有说谎，结论却错了》). en: Survey of Consumer Finances (was Consumer Expenditure Survey); "after automatic
  enrolment" (was opt-in, reversing the meaning); Sanjurjo (was Sanjuán, ×2); ch5 `read.sw` meaning; RMB units in ch2/ch4.
  Both: Gino Nov 2026 ruling added to c3; footer and provenanceNote no longer say "not independently reviewed".
- Checks: build OK; `--check` OK; models.cjs 146/146; browser.cjs 36/36 (port 19029); GA test passed; English smoke
  at 390 and 1280 (port 19029, own server): no console errors, no overflow, no raw keys; the only CJK is the 中 button
  of the language toggle.
- Not checked: English figure label fit by eye; 320 px.
