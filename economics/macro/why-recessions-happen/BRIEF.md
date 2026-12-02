# BRIEF · economics/macro/why-recessions-happen（经济为什么会突然少生产一截）

- Author: Claude Code (claude-opus-5-5, thinking: on, effort unavailable), 2026-11-25. Brief: `specs/essay-briefs/TASK-econ-series.md` §3.11 N3.
- Review: independent review 2026-12-02 by Claude Code (claude-opus-5-5); see the reviewer status at the end.
- One question: 工厂、工人和技术都还在，订单为什么会一起消失，又为什么过一两年自己回来？

## Chapters and models

| # | Chapter | Model (models.js) | Source |
|---|---|---|---|
| 1 | 节约悖论 | `thrift`: Y_t = C0 + c·Y_{t−1} + I0 + b·Y_{t−1}; C0 = 10, c 0.8 → 0.75; b = 0 (I0 = 10) or b = 0.05 (I0 = 5). Goes past scarcity-moves #c8: first-period transient and induced investment. Limit: rates fixed (stated). | Keynes 1936; textbook income–expenditure model |
| 2 | 加速数 | `accelerator`: I_t = δ·v·s_{t−1} + v·Δs; v = 2, δ = 0.1, growth 10% → g2 | Clark (1917) |
| 3 | 乘数–加速数 | `samuelsonRoots/Region/Path`: Y_t = c(1+v)Y_{t−1} − cvY_{t−2} + G (+ seeded shocks). Stable iff cv < 1 (for 0<c<1, since p(1) = 1 − c > 0); complex iff c < 4v/(1+v)². | Samuelson (1939) REStat; Frisch (1933) |
| 4 | 库存与牛鞭 | `bullwhip`: 3 stages, O = max(0, F + [(kF − S) + w((L−1)F − P)]/T), exponential forecast α, delivery lag L = 2, backlog allowed | Metzler (1941); Forrester (1961); Sterman (1989) |
| 5 | 四类冲击 | no model (diagram of NBER dates) | NBER chronology |
| 6 | 资产负债表衰退 | `deleverage`: R = φ·max(0, D − mH); C = C0 + cY_{t−1} − R; G = G0 + γR. Closed form: total loss = excess × (1−γ)/(1−c), independent of φ. | Koo (2003); Eggertsson & Krugman (2012) QJE; Mian, Rao & Sufi (2013) QJE |
| 7 | 自动稳定器与时滞 | `stabiliser`: C = c(1−τ)Y_{t−1}, I = v·ΔC, A drops 2 for 8 quarters, P = −k(Y_{t−L} − Y*). Static multiplier 1/(1−c(1−τ)). | textbook; Friedman (lags); Dolls, Fuest & Peichl (2012) |
| 8 | 领先指标 | `classifier` (Bayes PPV); `sahmRates` from how-an-economy-is-measured #ch7 (9/9 hits, 2 false, 1960–2026 → 66 years). Lead preset h = 0.8, f = 0.15 is hypothetical and labelled so. | Granger (1966) Econometrica 34(1) |
| 9 | 前沿 | data bar chart of NBER cycles (`FACTS.nber`, `nberExpansionBefore`) | see below |
| 10 | 五个问题 | — | — |

Diagrams (8): dg-flow, dg-acc, dg-plane (curves computed from the formulas), dg-chain (numbers = ch4 defaults, pinned), dg-shocks, dg-bs (to scale, numbers = ch6 defaults), dg-lags, dg-conf.

## Sources for real-world figures (all opened 2026-11-25)

- NBER business cycle expansions and contractions: https://www.nber.org/research/data/us-business-cycle-expansions-and-contractions (peaks/troughs since 1945; averages 10.3 / 64.2 months for 1945–2020; table last updated 2023-03-14). Latest peak still Feb 2020: https://www.nber.org/research/business-cycle-dating
- Rudebusch (2016), "Will the Economic Recovery Die of Old Age?", FRBSF Economic Letter 2016-03: https://www.frbsf.org/research-and-insights/publications/economic-letter/2016/02/will-economic-recovery-die-of-old-age (2%/month, ~23%/year at 50 months; read via search summary, not full text).
- Bloomberg Economics 100% recession probability, 2022-10-17: https://www.bloomberg.com/news/articles/2022-10-17/forecast-for-us-recession-within-year-hits-100-in-blow-to-biden (paywalled; figures confirmed via secondary reports).
- Conference Board LEI dropped its recession signal in the Feb 2024 release (first time since summer 2022): Reuters via https://www.kitco.com/news/off-the-wire/2024-02-20/leading-economic-index-no-longer-signals-us-recession-conference-board — secondary; primary press releases at conference-board.org not opened.
- BEA 2025Q1 GDP −0.5% (third estimate), later −0.6%; imports −4.66 pp: https://www.bea.gov/news/2025/gross-domestic-product-1st-quarter-2025-third-estimate-gdp-industry-and-corporate-profits (via search summary).
- NY Fed GSCPI peak ~4.3 sd end-2021 (vintages 4.21–4.31; staff report says Nov 2021): https://libertystreeteconomics.newyorkfed.org/2023/01/global-supply-chain-pressure-index-the-china-factor/ , https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr1017.pdf (not opened in full).
- Bullwhip during COVID, preprint: https://arxiv.org/abs/2506.06368 (not peer reviewed; labelled so).
- Philadelphia Fed SPF 2026:Q4, released 2026-11-16: https://www.philadelphiafed.org/surveys-and-data/real-time-data-research/spf-q4-2026 (opened: 11.5% for Q4 2026, prev. 20.0%; 17.4% for Q1 2027). Anxious index page (32% in 2001:Q1 survey): https://www.philadelphiafed.org/surveys-and-data/real-time-data-research/anxious-index
- An, Jalles & Loungani (2018), IMF WP/18/39: https://www.imf.org/en/publications/wp/issues/2018/03/05/how-well-do-economists-forecast-recessions-45672 (summary quote only; PDF 404).
- Dolls, Fuest & Peichl (2012) J. Public Econ. 96(3); figures 38/32 and 47/34 from NBER WP 16275 version: https://www.nber.org/papers/w16275 — journal text not checked (stated in prose).
- Mian, Rao & Sufi (2013) QJE 128(4): elasticity 0.6–0.8; auto sales >40% drop in high-debt counties (abstract-level).
- Blinder & Maccini (1991) JEP 5(1): inventory share of recession output drop — stated qualitatively only ("很大一部分") because the exact 87% figure was not verified in the original.
- Kondratiev evidence: Granger (1966); survey of spectral studies (Bieshaar & Kleinknecht 1984; Silverberg 2005) via search summaries — labelled 某方声称.

## Status at wrap-up 2026-11-25

**Done**
- zh content, all 10 chapters as briefed (ladder unchanged), 7 interactive models + 1 data chart, 8 SVG diagrams, frontier chapter with 已确立 / 已演示 / 某方声称.
- `models.js` (pure, UMD), `app.js` (i18n runtime, on-screen gated canvases, no autonomous animation), `page.css` (copied from can-a-country-go-bankrupt), `page.json` (no `status`; `languages.en = stub`; dynamicKeys declared), `REGISTRY.json`.
- `node scripts/build-pages.cjs economics/macro/why-recessions-happen` builds; `--check` on the dir: "outputs match the sources" (draft and en-stub warnings only). Label-room check passes.
- `node tests/models.cjs`: all 82 checks passed (every model number in the prose is pinned and present verbatim in content.zh.md).

**Missing**
- English: `content.en.md` is a structural stub (copy of zh); needs a Haiku translation pass per specs/site-template.md §9 (give it `--print-budgets` output).
- `tests/browser.cjs` not written; no browser render, screenshot, console-error or canvas-overlap check was run (wrap-up ordered build + model tests only). app.js passed `node --check` and every element id it uses exists in the partials, but it has never run in a browser.
- `bindings.cjs` not used: prose numbers are literal and pinned by tests/models.cjs instead.
- Sibling drafts (K what-makes-prices-rise, A can-a-country-go-bankrupt #ch8, B what-the-yield-curve-says, F why-banks-run) are named in plain text; convert to `[[…]]` links when they are live.

**Unverified**
- Several frontier facts came via search summaries or secondary reports (marked above). Dolls–Fuest–Peichl journal-version figures; Conference Board primary release; GSCPI peak month.

**Proposed concepts (REGISTRY.json, 8)**
`paradox-of-thrift` #ch1, `accelerator-principle` #ch2 (new id, not in brief list — the brief folded it into the cycle; drop it if the cap matters), `multiplier-accelerator-cycle` #ch3, `inventory-bullwhip-cycle` #ch4, `balance-sheet-recession` #ch6, `automatic-stabilisers-countercyclical-policy` #ch7, `leading-indicators-forecasting-record` #ch8, `recession-calls-2020s` #ch9 (frontier).
Alias conflict for the registrar: `spending-is-income` (scarcity-moves #c8) already owns 节俭悖论 / paradox of thrift / 经济衰退 / 衰退 / recession / why do recessions happen. I avoided those; propose moving "why do recessions happen", "经济衰退" and "paradox of thrift" to this essay (#hero / #ch1).

**Proposed edges**
`spending-is-income>paradox-of-thrift:foundation`, `paradox-of-thrift>multiplier-accelerator-cycle:foundation`, `accelerator-principle>multiplier-accelerator-cycle:foundation`, `accelerator-principle>inventory-bullwhip-cycle:connection`, `fiscal-multiplier>multiplier-accelerator-cycle:foundation` (after A is live), `poles>multiplier-accelerator-cycle:connection`, `feedback>multiplier-accelerator-cycle:connection`, `ode-phase-portraits>multiplier-accelerator-cycle:connection`, `multiplier-accelerator-cycle>automatic-stabilisers-countercyclical-policy:foundation`, `feedback>automatic-stabilisers-countercyclical-policy:connection`, `tcp-congestion-control>automatic-stabilisers-countercyclical-policy:connection`, `paradox-of-thrift>balance-sheet-recession:foundation`, `zero-lower-bound-qe>paradox-of-thrift:connection`, `loans-create-deposits>balance-sheet-recession:connection`, `deflation-debt-deflation>balance-sheet-recession:connection` (after K), `business-cycle-sahm-potential>leading-indicators-forecasting-record:foundation`, `bayes>leading-indicators-forecasting-record:foundation`, `base-rate-neglect>leading-indicators-forecasting-record:foundation`, `inversion-decomposition>leading-indicators-forecasting-record:connection` (after B), `leading-indicators-forecasting-record>recession-calls-2020s:foundation`, `aggregate-demand-supply-shocks>recession-calls-2020s:connection` (after K).

## Status 2026-12-02 (finisher)

**Smoke test.** First browser load ever, zh at 1280 and 390 (Playwright, in-process static server). No console or page errors, no horizontal overflow, `__essayReady` set, all 7 live sentences filled with no `{placeholder}` left, all 9 canvases (c1, c2, c3 plane + path, c4, c6, c7, c8, c9) drawn, all 8 SVG diagrams present with captions. Screenshots looked at for every lab and diagram: nothing broken, no fix needed in app.js / models.js / page.css. Screenshots in `.agent/econ-graph-r2/fin-recessions/shots/` (gitignored).

**Changes**
- `tests/browser.cjs` (new): pattern of why-banks-run; fails on console errors, overflow, empty live sentences, blank canvases, missing labs/diagrams; writes screenshots to SHOT_DIR.
- `content.zh.md` (mirrored into the zh-copy `content.en.md`, which still differs only in `lang: en`):
  - #e8 now links the live page `[[what-the-yield-curve-says#ch9|《收益率曲线在说什么》第 9 章]]` (was plain text "编写中").
  - ch5.p1: wrong title 《东西为什么会变贵》 corrected to 《物价为什么会涨，又为什么会跌》第 2 章（编写中）.
  - ch7.p1 and ch6.limit: named the exact chapters, 《国家会破产吗》第 8 章 and 《银行为什么会挤兑》第 6 章, still plain text with 编写中.
- No model numbers touched; tests/models.cjs unchanged.

**For the registrar.** build-pages only resolves `[[refs]]` to live pages (an unregistered slug is a build ERROR), so three draft mentions stay plain text. Convert them when the targets register, and drop "（编写中）": ch5.p1 → `[[what-makes-prices-rise#ch2]]`, ch6.limit → `[[why-banks-run#ch6]]`, ch7.p1 and ch7.limit → `[[can-a-country-go-bankrupt#ch8]]`.

**bindings.cjs.** Not added. It is optional (specs/essays.md), and every prose number is literal and pinned verbatim by tests/models.cjs (82 checks).

**Checks (2026-12-02)**
- `build-pages <dir>`: built, 337 keys/lang, 10 chapters, 17 refs (draft and en-stub WARN only)
- `--check`: `OK economics/macro/why-recessions-happen: outputs match the sources`
- `tests/models.cjs` (has no env options): `all 82 checks passed`
- `tests/browser.cjs`: `browser smoke OK`
- `tests/google-analytics.cjs`: `GA privacy, host/frame guards, deduplication and publication coverage passed.`
- page.json valid, no "status".

**Remaining**
- English translation (Haiku pass; content.en.md is still the zh copy).
- Unverified facts above are still unverified, though the prose already hedges them: Dolls–Fuest–Peichl journal figures, Conference Board primary release, GSCPI peak month.
- Small visual nits, not fixed: in dg-plane the 单调收敛 label touches the blue curve; the ch3 plane canvas has no "c" y-axis label (the slider names it).

## Status 2026-12-02 (translator)

**Done**
- `content.en.md`: full English translation of `content.zh.md`. Structure, anchors, `[[refs]]` targets, `{placeholders}`, diagram keys and front matter are identical. Ref titles use the English titles in pages.config.js (Scarcity Moves, How an Economy Is Measured, Why One Central-Bank Rate Moves the Price of Everything, What the Yield Curve Says; laplace, step-response, inverted-pendulum, tcp-congestion, numbers-lie, bayes-updating, where-money-comes-from take their pages.config.js titles as well).
- Unregistered drafts stay plain text, as in the zh, marked "(in draft)": What Makes Prices Rise, and Fall (ch5 p2); Why Banks Run (ch6); Can a Country Go Bankrupt? (ch7 p1 and the ch7 limit paragraph). Convert to `[[...]]` when they register.
- Diagram labels shortened where the budget was tight: `dg.conf.f` ("P(recession | signal on) = hits ÷ signals", first try was 403 px and failed the build), `dg.lag.h2` ("Auto stabilisers"), `dg.lag.s4` ("Spend (implementation)"), `dg.plane.runaway` ("Monotonic runaway"), `dg.shk.fine`, `dg.conf.tns` ("All clear").
- `page.json`: `"languages": {"en": "stub"}` removed. No `status` added. No zh provenanceNote exists in page.json, so nothing to update there.
- `REGISTRY.json`: top-level `title.en` and `desc.en` translated. Concept and tag en fields were already English.
- Money in ¥ (元 → ¥; 100 万 → ¥1,000,000). Dates in English form.

**Checks (2026-12-02, translator)**
- `build-pages <dir>`: `built economics/macro/why-recessions-happen: 337 keys/lang, 10 chapters, 17 refs, 0 backlinking pages, 10 related` (draft WARN only; en-stub warning gone)
- `--check`: `OK economics/macro/why-recessions-happen: outputs match the sources`
- `tests/models.cjs`: `all 82 checks passed`
- `tests/google-analytics.cjs`: `GA privacy, host/frame guards, deduplication and publication coverage passed.`
- `tests/browser.cjs` (zh): `browser smoke OK`
- English browser smoke (scratch script, port 18923, 1280 and 390): lang=en, no console or page errors, no overflow, no `{placeholder}` left, 9 canvases and 8 diagrams. The only CJK on screen is the language-toggle button "中".

**Zh issue (not changed)**
- zh ch7 limit paragraph names 《国家会破产吗》第 8 章 without the （编写中） flag that the other draft mentions carry. The English follows the zh as written; the registrar or a zh pass should add the flag.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code (claude-opus-5-5) — independent review: zh read in full; en read in full against zh; all seven models re-derived with an independent script (`.agent/econ-graph-r2/rev-recessions/rederive.cjs`, does not import models.js); 9 sourced facts opened; REGISTRY aliases checked against site-registry.json; zh + en smoke load. Not checked: the bullwhip and ch7 dynamic numbers by an independent re-implementation (only through tests/models.cjs, which computes them from models.js); the Clark 1917, Blinder–Maccini, Granger, Kondratiev and arXiv claims.

**Models (all agree with the standard results and the prose)**
- Thrift: Y* 100 → 80, saving 10 → 15 → 10; induced investment Y 75, saving 8.75 (the strict paradox). Rate caveat (loanable funds) is stated.
- Accelerator: −17.5 / −34 / −45%.
- Samuelson: stability ⇔ cv < 1 confirmed by a grid over 0 < c < 1, 0 ≤ v ≤ 4 (0 mismatches); complex ⇔ c < 4v/(1+v)²; default modulus 0.938, period 13.6 q, peak 116.6, new steady state 110.
- Deleveraging: trough 92.5 (φ = 0.25) and 84.0 (φ = 1), cumulative loss 80% for both, 40% with γ = 0.5.
- Stabiliser multipliers 5 and 1.92; Bayes: p 13.6%, f 3.5%, PPV 82% (Sahm) and 46% (lead). Sahm record 9/9 + 2 false matches how-an-economy-is-measured BRIEF.
- tests/models.cjs computes every number from models.js and checks it is in the zh prose; no literals-only checks.
- Fisher debt deflation / financial accelerator are not modelled; ch6 says so ("没有房价和产出互相拖累的反馈"). The yield-curve signal is linked to what-the-yield-curve-says #ch9, not re-taught.

**Facts spot-checked (opened 2026-12-02)**
- Dolls–Fuest–Peichl: the journal abstract (J. Public Econ. 96(3), via EconPapers) gives 38/32 and 47/34, the same as the WP. Hedge "(期刊版可能略有不同)" removed in zh and en.
- Conference Board: primary release (PR Newswire, 20 Feb 2024 10:00 ET): "the leading index currently does not signal recession ahead" and "no longer forecasting a recession in 2024"; Reuters: first time since summer 2022. Prose correct.
- GSCPI: Liberty Street 2023-01: "peaked at 4.3 standard deviations ... at the end of 2021"; Liberty Street 2022-03: the then-current vintage peaked in December, the previous vintage in November. Prose rewritten to say this (zh and en).
- NBER table: all 13 peaks/troughs, contraction and expansion months in FACTS match; 10.3 / 64.2 re-derived from the table.
- Rudebusch 2016: 2% next month, ~23% next year at 50 months; postwar hazard flat. Correct.
- Philadelphia Fed SPF 2026:Q4 (16 Nov 2026): 11.5% (prev. 20.0%), 17.4% for 2027:Q1. Correct.
- An, Jalles & Loungani 2018: 63 countries, 1992–2014, "systematic failures to capture the magnitude and timing of recessions and booms". Correct.
- Mian, Rao & Sufi 2013 abstract: elasticity 0.6–0.8. The >40% auto-sales figure is from the 2011 WP summary (Chicago Booth Review), not the QJE abstract; left as is.
- BEA 2025Q1 third estimate −0.5% (26 Jun 2025) confirmed; imports −4.66 pp only via secondary press (Fox Business).

**Changes**
- content.zh/en: ch7.p1 and ch7.limit now link `[[can-a-country-go-bankrupt#ch8]]` (live), "(编写中)/(in draft)" dropped; DFP hedge removed; GSCPI vintage sentence; Sterman "大多忽略" → "普遍低估甚至忽略" (Sterman found subjects underweight the supply line); footer now says reviewed 2026-12-02. en: ch3 lab legends aligned with the diagram ("Growing swings", "Monotonic runaway").
- models.js comments only: the ch7 lag rule is P_t = −k(Y_{t−1−L} − Y*) (the comment said Y_{t−L}); DFP source note. No numbers changed; tests unchanged.
- REGISTRY.json: per alias-rulings ruling 1, `paradox-of-thrift` #ch1 gains 节俭悖论, 经济衰退, 衰退, 为什么会经济危机 / paradox of thrift, recession, why do recessions happen (keeps 节约悖论). Dropped 政策时滞 / long and variable lags (owned by live `monetary-transmission`). No other collision with live concepts.
- what-sets-an-exchange-rate is not mentioned on this page; nothing to convert.

**For the registrar**
- Remove 节俭悖论, 经济衰退, 衰退, 为什么会经济危机 / paradox of thrift, recession, why do recessions happen from `spending-is-income` in demos/scarcity-moves/REGISTRY.json (and, per the ruling, market-failure's 信息不对称 / 柠檬市场 strings), or build-registry will report duplicates.
- Draft mentions still plain text: ch5.p1 《物价为什么会涨，又为什么会跌》第 2 章 → `[[what-makes-prices-rise#ch2]]`; ch6.limit 《银行为什么会挤兑》第 6 章 → `[[why-banks-run#ch6]]`. (The working-tree pages.config.js already lists what-makes-prices-rise as live, uncommitted; left plain per the lead's instruction.)
- Draft-vs-draft alias: 去杠杆 / deleveraging also on why-banks-run.

**Checks (2026-12-02, reviewer)**
- `build-pages <dir>`: `built economics/macro/why-recessions-happen: 337 keys/lang, 10 chapters, 19 refs, 0 backlinking pages, 10 related` (draft WARN and the ch5 what-makes-prices-rise lint only)
- `--check`: `OK economics/macro/why-recessions-happen: outputs match the sources`
- `tests/models.cjs`: `all 82 checks passed`
- `tests/browser.cjs`: `browser smoke OK`
- zh + en smoke (port 18935, self-stopping server): no console errors, no `{placeholder}`, en shows only "中" (language toggle) as CJK, both new links resolve to ../../public-finance/can-a-country-go-bankrupt/#ch8
- `tests/google-analytics.cjs`: `GA privacy, host/frame guards, deduplication and publication coverage passed.`
- page.json and REGISTRY.json valid JSON; page.json has no "status".

## Round 3 fact-check (2026-12-02)

Verified-By: Claude Code (claude-opus-5-5), round 3 gap closer.

**Verified (opened or primary)**
- BEA 2025Q1 third estimate: GDP −0.5% saar; imports contribution −4.66 pp (BEA Survey of Current Business, "GDP and the Economy", July 2025, Table 1 line 19): https://apps.bea.gov/scb/issues/2025/07-july/0725-gdp-economy.htm . News release: https://www.bea.gov/news/2025/gross-domestic-product-1st-quarter-2025-third-estimate-gdp-industry-and-corporate-profits
- Q1 2025 revised to −0.6% in the 2025 annual update (2Q25 third-estimate release, 25 Sep 2025; via search of bea.gov, release page not opened in full): https://bea.gov/news/2025/gross-domestic-product-2nd-quarter-2025-third-estimate-gdp-industry-corporate-profits
- Bloomberg Economics model 2022-10-17: 12-month probability 100%, previous update 65% (Bloomberg original paywalled; same figures in the Bloomberg syndicated copy at Daily Maverick and in Business Insider/Time): https://www.dailymaverick.co.za/article/2022-10-17-forecast-for-us-recession-within-year-hits-100-in-blow-to-biden/ . Not to be confused with the 60% Bloomberg survey of 14 Oct 2022.
- Conference Board Feb 2024, GSCPI, Dolls–Fuest–Peichl, NBER averages: already verified by the 2026-12-02 reviewer (above); not reopened.
- Mian–Rao–Sufi auto sales: the ">40% fall in high-debt counties" is from the 2011 WP "Household Balance Sheets, Consumption, and the Economic Slump" as summarised by Chicago Booth Review (https://www.chicagobooth.edu/review/consumption-crunch), not the QJE abstract. "Low-debt counties barely fell" was not supported; the NBER Reporter 2011:3 (https://www.nber.org/reporter/2011number3/finance-and-macroeconomics-role-household-leverage) says low-leverage counties escaped the durable-consumption drop until 2008Q4.

**Changed (zh + en)**
- ch6 take: auto-sales sentence re-attributed to the 2011 WP and "负债低的县几乎没跌" replaced by "耐用品消费直到 2008 年第四季度才开始下降".
- Must-links added (all live, anchors checked in site-registry.json): intro note → how-an-economy-is-measured#ch6 (Okun, `labour-u3-u6-beveridge-okun`); ch3 → ode-phase-portraits#step2; ch5 → what-makes-prices-rise#ch4 (`inflation-expectations-anchoring`); ch6 → what-makes-prices-rise#ch7 (`deflation-debt-deflation`), why-banks-run#ch2 (`leverage-balance-sheet`), how-a-crisis-spreads#ch3 (`fire-sales-liquidity-spiral`) and #ch8 (`credit-cycle-minsky`). The earlier draft mentions (what-makes-prices-rise#ch2, why-banks-run#ch6, can-a-country-go-bankrupt#ch8, what-the-yield-curve-says#ch9) were already [[refs]].
- No model numbers changed.

**Still unverified**
- Rudebusch 2016 numbers (read via search summary only); Blinder–Maccini, Granger 1966, Kondratiev spectral surveys, arXiv bullwhip preprint (not reopened); An–Jalles–Loungani full PDF (404).

**Checks**
- `build-pages <dir>`: `built economics/macro/why-recessions-happen: 339 keys/lang, 10 chapters, 28 refs, 1 backlinking pages, 10 related`
- `--check`: `OK economics/macro/why-recessions-happen: outputs match the sources` (a first --check showed DRIFT, likely from concurrent edits to other pages' backlinks; rebuild cleared it — the lead's `--all --check` is authoritative)
- `tests/models.cjs`: `all 82 checks passed`
