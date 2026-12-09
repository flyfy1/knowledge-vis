# BRIEF: 卖期权收租：The Wheel 到底赚了多少 / Renting Out a Stock: What the Wheel Really Earns

Slug `what-the-wheel-earns`, directory `investment/derivatives/what-the-wheel-earns/`. Chinese is the primary text; English
is a full translation (see the translator status; it began as a stub from `tools/make-en-stub.cjs`). Writer: Claude Code
(claude-opus-5-5), 2026-12-09. It replaces the Wheel options research page that used to live at integ.life/investment.

## Chapters and labs

| # | Chapter | Lab | Static diagram |
|---|---|---|---|
| 1 | 卖一张看跌期权 | ch1-model: σ and the SPY price at expiry → strike, premium, break-even, P&L against 100 shares | dg-wheel |
| 2 | 备兑看涨 ≈ 卖看跌 | ch2-model: strike and σ → the two payoffs overlap; put–call parity | dg-parity |
| 3 | 挑合约的规则 | ch3-model: σ, days, target Delta, put/call → the strike the rule picks | dg-ladder |
| 4 | 一轮的账本 | ch4-model: step through each of the 11 backtest cycles | dg-cycle |
| 5 | 权利金 ≠ 利润 | ch5-model: any day of 2018–2025 → cash, stock, option liability, premium vs P&L | dg-ledger |
| 6 | 和持股比 | ch6-model: Wheel vs 100 shares + cash vs fully invested, drawdown view, cash-interest overlay, annual table | dg-exposure |
| 7 | 六段历史与定投 | ch7-model: six windows × two funding plans, P&L / equity / drawdown, table | dg-windows |
| 8 | 规则与波动率假设 | ch8-model: base, call-floor, σ×0.8, σ×1.2 | dg-floor |
| 9 | 回测的方法与成本 | ch9-model: half-spread, slippage, commission → re-priced ledger | dg-timing |
| 10 | 提前行权与空白 | ch10-model: moneyness, days left, σ → exercise before ex-dividend or not | — |
| 11 | 前沿在哪（2026 年 12 月） | established / demonstrated / claimed, dated and sourced | — |
| 12 | 五件事 | summary questions | — |

## Data

- Source: the research snapshot exported by the former integ.life/investment page, as of 2026-09-08, evidence label
  MODEL-ONLY. It was read from the landing repo at commit `8070167`, `docs/investment/` (`data/baseline.json`,
  `call_cost_floor.json`, `iv_080.json`, `iv_120.json`, `data/demos/*-{reserve,monthly}.json`, the manifests), with
  `git show` (read-only) into the writer scratch folder.
- What is real: SPY daily closes and dividends (Yahoo Finance via yfinance), VIX history (Cboe). What is a model:
  every option price, which the original engine computed with Black–Scholes on the previous day's VIX. There are
  no market option quotes anywhere in the data.
- Generator: `node tools/make-data.cjs <snapshot dir>` writes `data.js` (116,192 bytes). It ships dates, closes,
  dividends and the trade event lists for 4 full-period runs and 4 window runs, plus `EXPECT`, which holds the statistics
  the engine itself reported. Before writing, the generator rebuilds every daily series (cash, shares, liability,
  equity), every statistic, the monthly tables, the cycles and the annual returns with `models.js`, and stops on any
  mismatch. Everything matches.
- `tests/models.cjs` pins every prose number against `EXPECT` or an independent Black–Scholes. 359 checks.

## Claims checked

- All backtest numbers (totals, CAGR, drawdowns, exposures, cycles, windows, counts, credits) match the engine's own
  statistics. Dates and strikes written into the prose (first trades 265/258, first cycle 273→277, worst cycle 327→266,
  SPY 269.32 on 2020-03-13, floor 454 held 2022-02-11 → 2023-11-24, no recovery after 2025-04-08) are pinned against
  the ledger.
- Fixed during checking:
  - "SPY 已经跌到二百七十多美元" was false (the close was 269.32); it now gives the exact close.
  - "翻了将近四倍" became "涨到原来的将近四倍" (the ratio is 3.8×).
  - A "约四分之一的风险" figure for Israelov–Nielsen was not verified and was softened to "相当一部分". (Reviewer
    2026-12-09: the FAJ abstract says "approximately 25% of the risk"; restored as "约四分之一", attributed to the abstract.)
- Model-only facts the essay derives:
  - The Wheel's P&L does not depend on deposits (1 contract, cash earns 0%).
  - No short call was in the money on an ex-dividend day (9 such days in the base run, 16 with the call floor).
  - The cost overlay is exact for half-spreads up to 20%, because the smallest mid price is above $0.90.
- ch11 external facts, checked against primary sources:
  - Cboe PutWrite methodology, base date 1988-06-01, launched 2007-06-20.
  - PUT factsheet as of 2026-10-31.
  - BXM methodology, base date 1986-06-30, launched 2002-03-22.
  - Callan 2006: 11.77% vs 11.67%.
  - The Cboe summary of Bondarenko, 2019-05-29: volatility 9.95 vs 14.93, skew −2.09 vs −0.81, VIX 19.3 vs realized 15.1.
  - Israelov & Nielsen, FAJ 71(6), 2015: the three components.
  - Bakshi–Kapadia, RFS 16(2), 2003: quote.
  - Coval–Shumway, JF 56(3), 2001: about −3% per week.
  - Carr–Wu, RFS 22(3), 2009: definition and sample.
  - VIX methodology; OIC early-exercise FAQ; SPX options are European; SPY pays quarterly dividends.

## Not checked or weak

- Sharpe ratios in Bondarenko's paper: not used.
- Whaley 2002 numbers: not used.
- Israelov's "PutWrite vs BuyWrite" is known only through a Quantpedia summary (2017-01-20) and is labelled as a claim.
- The Carr–Wu finding is stated only as a definition and method, not a sign or size.
- Whether VIX-based implied vol is near the vol of real 0.30-Delta SPY puts is left open on purpose (ch8, ch10).

## Left out for privacy

- The source page's next-research-step to-do (about a market-data vendor) and its single-day sample-quote card. The
  essay says only, in general terms, that a backtest on real quotes is the open question.
- Release fingerprints, sha256 values and input hashes, CSV and download-ledger links, and any link to the old page.
- The source's Chinese scenario and milestone texts are not shipped. Nothing about anyone's positions, account size,
  P&L, broker or trade plans appears.

## For the registrar

- Links out (all live): a-fair-price-for-a-bet #ch2 #ch4 #ch6 #ch7 #ch8, risk-return#step3, why-markets-go-mad#ch6,
  random-walks#ch4, how-much-risk-is-worth-taking#ch4, how-long-will-the-money-last#ch10, numbers-lie#c3,
  fees-compounding.
- `page.json` has no status or category fields. The build warns "draft" until it is registered in `pages.config.js`.
- REGISTRY.json has 11 concepts with no alias collisions.

## Status 2026-12-09 (writer)

- Build: OK.
- `--all --check`: PASS, 257 pages.
- `tests/models.cjs`: 359 checks, 0 failed.
- `tests/browser.cjs`: OK at 1280/390/320.
- canvas-text-overlap sweep: PASS, 1342 states.
- English is a stub.

## Status 2026-12-09 (translator)

- English is now a full translation (content.en.md, Claude Haiku 5.5). `languages` flag removed from page.json; provenanceNote zh/en updated.
- Build: OK, 419 keys/lang, 15 refs, 95 bound numbers. Overflowing figure label dg.wheel.otm shortened to "Lapses: sell another".
- `--all --check`: PASS, 257 migrated pages match their sources.
- `tests/models.cjs`: 359 checks, 0 failed. Its assertions run against the Chinese prose (copy.zh.js), so none needed changing.
- `tests/google-analytics.cjs`: GA privacy, host/frame guards, deduplication and publication coverage passed.
- No Chinese left in English mode: REGISTRY en fields, page.json en, figures, data.js, app.js, models.js, copy.en.js, content.en.md checked.
- Chinese to check (not changed): ch12 title and intro say "月入一成" (10% a month), while ch1 says "卖期权月入 1%". Both may be intended as quoted claims, but the author should confirm the figures.
- Translation choice: 美国期权业协会 is rendered as the Options Industry Council (OIC), not the Options Clearing Corporation.
- Dates in the English text are written in English style; the date helper prints numeric m/d/y (u.date).

## Sources (URLs; opened 2026-12-09 by the reviewer unless noted)

The footer points readers here for URLs and open dates. The writer's brief listed sources without URLs; these are the
ones the reviewer opened. Others in the footer (Bakshi–Kapadia, Carr–Wu, VIX methodology, SPX contract specs, OIC FAQ,
OCC ODD, Quantpedia summary) were checked by the writer and still need their URLs recorded here.

- Cboe S&P 500 PutWrite Indices Methodology (index table: PUT base date June 1, 1988, launch June 20, 2007; collateral
  in 1- and 3-month T-bills): https://cdn.cboe.com/resources/indices/governance/Cboe_SP_500_PutWrite_Indices_Methodology.pdf
- Cboe PUT index factsheet, as of 2026-10-31 (from 2007-01-03: PUT 7.1% / 10.7% / −32.7%; S&P 500 TR 11.0% / 15.4% /
  −50.9%): https://cdn.cboe.com/resources/indices/factsheet/CboeGlobalIndices_PUT-Index.pdf
- Cboe BXM methodology (BXM base date June 30, 1986, launch March 22, 2002):
  https://cdn.cboe.com/api/global/us_indices/governance/BXM_Methodology.pdf
- Cboe, "White Paper Shows Volatility Risk Premium Facilitated Higher Risk-Adjusted Returns for PUT Index", 2019-05-29
  (1986-06-30 to 2018-12-31; vol 9.95% vs 14.93%; skew −2.09 vs −0.81; VIX 19.3% vs realized 15.1%, 1990–2018):
  https://www.cboe.com/insights/posts/white-paper-shows-volatility-risk-premium-facilitated-higher-risk-adjusted-returns-for-put-index
- Callan Associates for CBOE, 2006 (1988-06-01 to 2006-08-31; BXM 11.77% vs 11.67%; SD 9.29% vs 13.89%):
  https://cdn.cboe.com/resources/education/research_publications/Callan_CBOE.pdf (seen via search summary, not opened)
- Israelov & Nielsen, Covered Calls Uncovered, FAJ 71(6), 2015 (abstract: equity reversal "approximately 25% of the
  risk"): https://rpc.cfainstitute.org/research/financial-analysts-journal/2015/covered-calls-uncovered
- Coval & Shumway, Expected Option Returns, JF 56(3), 2001, pp. 983–1009 (zero-beta ATM straddles ≈ −3% a week):
  https://econpapers.repec.org/RePEc:bla:jfinan:v:56:y:2001:i:3:p:983-1009 (abstract via search summary)

## Status 2026-12-09 (reviewer)

Verified-By: Claude Code reviewer (claude-opus-5-5)

Scope checked:
- Read the full Chinese text. English: every bound number and its unit swept; meaning compared on the lead, ch4–ch8
  money passages, ch11 and ch12 (not a line-by-line read of the whole English). English mode shows no Chinese apart
  from the 中 toggle label.
- Recomputed with my own Python from the snapshot's daily equity CSVs (landing repo `8070167`, `git show` into the
  reviewer scratch folder), not models.js: total return / CAGR / max drawdown and date of baseline (29.12% / 3.25% /
  −8.09%, 2020-03-23), call_cost_floor (41.15% / 4.41% / −8.81%), iv_080 (16.93%), iv_120 (41.45%), 100 shares + cash
  (46.26% / 4.87% / −10.55%), fully invested (172.08% / 13.34% / −32.65%); Wheel average stock exposure 9.45%. First
  cycle summed from its events: 309.89 + 772.13 + 124.60 + 400 = 1,606.61. crash_2020 reserve DCA rebuilt from the
  daily closes (12 monthly 1/12 budgets, whole shares at close + $0.01, leftovers carried; dividends taken from the
  file's cumulative column): P&L 53,681.53, max drawdown −8.04%, worst −7,395 on 2020-03-23, 317 shares, all equal to
  the snapshot. Floor rule 454 held 2022-02-11 → 2023-11-24, calls of $7–$25 in several months ("十几美元" holds).
- Read from the snapshot's own stats/annual/cycles blocks (not recomputed): annual 2022 (0.06% / −7.02% / −17.34%),
  the 11 cycle totals, crash_2020 Wheel/floor (20,667 / 19,494), long_run monthly Wheel P&L 29,117 and TWR 19.5%.
- Source page text (`docs/investment/index.html` at `8070167`) compared with the two 照录 lists (ch9 m1–m4, ch10
  u1–u4) and the footer's engine description; faithful (the essay drops only the selection rule, which ch3 covers,
  and the real-CSV-mode note). Its ThetaData sample card and account to-do are not carried over.
- Independent Black–Scholes (Python NormalDist): σ 10/20/38% → K 494/487/476, put 2.78/5.57/10.92, |Δ| 0.301/0.298/
  0.299, N(−d2) 0.318 at 20%, yield 1.14%/month, annualised 6.9/13.9/27.9%; parity at K 510: C 7.69, P 16.43, both
  sides 8.74; ch10 early exercise: hold value 7.95, time value 4.75 > 1.80 at 14 days, exercise at 3 days.
- ch11 facts. Opened myself (five sources): PUT methodology (base/launch dates, T-bill collateral, ATM puts), PUT
  factsheet figures, BXM methodology (base/launch dates, ATM calls), the Cboe Bondarenko summary (date, period, vol,
  skew, VIX vs realized), the FAJ page for Israelov–Nielsen (citation, 25% figure). Search-result snippets only:
  Callan 11.77/11.67 and SD 9.29 vs 13.89; Coval–Shumway −3%/week.
- Links: every [[ref]] anchor opened; each target chapter teaches what the sentence points to; options, parity, BS,
  Greeks and skew are linked to a-fair-price-for-a-bet, not re-taught.
- Privacy: content, data.js, figures, models/app, REGISTRY and refs contain no owner positions, account sizes, P&L,
  broker data or trade plans; the $100k is the hypothetical backtest account. Disclaimer, MODEL-ONLY label, hand-picked
  overlapping windows, call-floor "不保证", single contract vs full exposure all present.

Fixed:
- ch12 title and lead said "月入一成" (10%/month) while ch1 says "月入 1%"; the ch1 arithmetic gives 1.14% a month, so
  1% is right. Changed both to "月入 1%" in zh and en (en had "10% a month" / "a tenth a month").
- ch12 q2 "波动率假设差两成，结论就能差一倍" was loose (±20% moves 29.1% to 16.9% or 41.5%); now "整体调低或调高两成，
  八年收益就相差一倍多" (41.5/16.9 = 2.45), en to match.
- ch11 c2 Israelov–Nielsen restored to "约四分之一的风险" per the FAJ abstract; en "stock reversal" → the paper's term
  "equity reversal".
- ch11 c1 said "1988 年以前的部分是回推的"; PUT launched 2007 and BXM 2002, so everything before launch is
  back-calculated. Now "指数推出（BXM 2002 年、PUT 2007 年）以前的数字，都是按编制规则回推出来的", en to match.
- English: "$6.9%", "$13.9%", "$27.9%" (ch3, `${=…}` on percentage bindings) fixed; about twenty dollar amounts in ch4, ch5, ch7,
  ch8 and ch12 had no unit, now "$…" (negatives as "−3,933 dollars" since the binding carries the sign); "$−1,135" in
  ch5 fixed; SPY close given as $269.32; ch8 "only a few dollars" → "ten to twenty-odd dollars" to match "十几美元".
- app.js: live sentences printed "$−1,135" in English; `usd()` now puts the sign before the currency ("−$1,135").
- BRIEF: privacy wording of the left-out vendor to-do made generic; added the Sources URL list the footer promises;
  header updated (English is a full translation).
- tests/models.cjs: new pins for "月入 1%" (ch1 yield in [0.5%, 1.5%), present in lead/ch1/ch12, "月入一成" absent),
  "相差一倍多" (iv120/iv080 ratio in (2,3)), "约四分之一", and over every copy.en.js key: no "$…%", no "$−". No
  checks removed.

Checks: build OK (419 keys/lang, 15 refs, 95 bound numbers); `--all --check` PASS, 257 pages; tests/models.cjs 1206
checks, 0 failed (the count includes 2 × 419 English-key checks); tests/browser.cjs "browser smoke OK" (port 18894,
server stopped); zh and en smoke load, 0 console errors; tests/google-analytics.cjs passed; `git status` in the clone
shows only this page directory.

Not checked: Bakshi–Kapadia quote, Carr–Wu sample, VIX methodology revision date, OIC FAQ wording, Quantpedia summary
(writer-checked only). Seven footer sources still lack URLs here (see Sources). The /en/ URL was not loaded: the
clone has no `en/` tree for live pages either, so it appears to be produced at deploy (unverified). No
`specs/what-the-wheel-earns.md` exists (AGENTS.md "每次修复都要同步更新对应的 spec"); left for the registrar.

Verdict: PASS WITH FIXES.

## Status 2026-12-09 (registrar)

- **Registration.** status live, created 2026-12-09, tags from REGISTRY.json, version 20261209b; appended to
  KNOWLEDGE_ESSAYS. Provenance entry added (kind original, label repointed after the registration commit).
- **Atlas.** 11 concepts in region society, 24 hand-written edges. Aliases added: 卖 put 收租, 备兑收租, covered call
  strategy, covered call income, selling covered calls for income. Removed: 美式期权提前行权 and american option early
  exercise, so American early exercise stays with a-fair-price-for-a-bet #ch4.
- **Link back.** a-fair-price-for-a-bet ch2 links back here (one sentence, zh + en).
- **Spec.** specs/what-the-wheel-earns.md.
