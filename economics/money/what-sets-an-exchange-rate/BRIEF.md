# BRIEF · 汇率是谁定的 / What Sets an Exchange Rate

Builder: Claude Code (claude-opus-5-5), 2026-11-25. Template essay (content.zh.md + page.json layout). Draft: page.json has
no "status"; the registrar adds it. English: `content.en.md` is a structural stub (copy of zh, `"languages": {"en": "stub"}`),
left for a Haiku translation pass.

## Structure (13 chapters, 12 labs, 9 diagrams)

| # | Chapter | Model (models.js) | Concept (REGISTRY.json) |
| --- | --- | --- | --- |
| ch1 | 汇率是一种价格 (+ three clocks: days/years/decades, deep links) | `market` FX supply/demand + BoP identity | balance-of-payments |
| ch2 | 巨无霸指数 | `bigmac` real July-2026 data, PPP-vs-market and GDP views | — (PPP owned by where-money-comes-from #ch9; B-S by how-an-economy-is-measured #ch5) |
| ch3 | 实际汇率 | `real` | — |
| ch4 | 利率平价 | `cip` | — (interest-parity-carry-trade, why-one-rate #ch9) |
| ch5 | 超调 | `over` Dornbusch perfect-foresight | exchange-rate-overshooting |
| ch6 | 套息交易 | `carry` 2000-path seeded Monte Carlo with leverage + crash | — (interest-parity-carry-trade) |
| ch7 | 不可能三角 | `tri` | trilemma-exchange-rate-regimes |
| ch8 | 用储备守固定汇率 | `peg` Krugman 1979 / Flood–Garber 1984 linear | currency-crisis-speculative-attack |
| ch9 | 外币债 | `mismatch` balance sheet | foreign-currency-debt-balance-sheet |
| ch10 | 人民币中间价 | `fixing` fix rule with κ + ±2% band | rmb-fixing-managed-float |
| ch11 | 美元为什么是美元 | `coord` logit coordination game, tipping point | reserve-currency-dollar |
| ch12 | 前沿在哪 | four-measures bar chart from FRONTIER | dollar-rmb-dedollarisation-2026 (frontier) |
| ch13 | 读懂一条汇率新闻 | table | — |

## Sources (checked 2026-11-25)

- Big Mac: The Economist, github.com/TheEconomist/big-mac-data, `output-data/big-mac-full-index.csv`, 2026-07-01 rows (54),
  repo HEAD 0d9710454755a71d7f0c03e662e580b271be456d. Raw valuations re-derived and matched to the file's USD_raw (test).
  The Economist's own CNY GDP-adjusted value is −23.784%; the page's own OLS gives −25.9% (different sample/method; stated).
- IMF COFER data brief 2026-09-30 (2026Q2): https://data.imf.org/en/news/imf%20data%20brief%20september%2030 — USD 56.70 (57.18),
  EUR 20.60, JPY 4.96, CNY 2.11 (1.98), total $13.22tn.
- Swift Global Currency Tracker June 2026, via Trade Treasury Payments:
  https://tradetreasurypayments.com/articles/usd-dominates-the-global-currency-and-trade-finance-market-swifts-global-currency-tracker-june-2026
  — payments USD 59.10, EUR 13.92, GBP 5.08, JPY 4.94, CNY 2.18 (6th); trade finance USD 82.50, EUR 7.00, CNY 5.51. Not read from Swift directly.
- BIS Triennial 2025: https://www.bis.org/statistics/rpfx25_fx.htm — $9.6tn/day (7.5 in 2022), USD 89.2 (88.4), EUR 28.9, JPY 16.8,
  GBP 10.2, CNY 8.5. CNY 2022 = 7.0% from memory of the 2022 survey (not re-fetched).
- DXY 2025 ≈ −9.4 to −9.6%, worst since 2017: Bloomberg/Fortune 2025-12-31, NPR 2026-01-04 (search results, not one primary).
- Fed 3.75–4.00% after 2026-10-28 (Sept 16 hike): federalreserve.gov monetary20261028a1.pdf (via search summary).
- BOJ 1.25% held 2026-10-30: news reports (tradingeconomics, newsquawk). PBOC 7-day 1.40%: MNI daily summary Nov 2026.
- CNY fix 2026-11-25 6.7088, strongest since 2022-07, 529 pips weaker than Reuters estimate 6.6559: 5paisa (citing Reuters) + Newsquawk.
  Spot 6.6581 on 11-25: Business Recorder headline in search (page 403, not read).
- China reserves Oct 2026 $3.4052tn: SAFE via Futunn/aggregators (SAFE page not read). 2014-06 peak $3.99tn, 2017-01 $2.998tn: from memory (SAFE series), not re-fetched.
- 2015-08-11 fix 6.1162 → 6.2298; ±2% band since 2014-03-17; CFETS basket 2015-12; CCF 2017-05; ¥… $50k individual quota since 2007: from memory, not re-fetched.
- CIPS 2025 ≈ 180.15 tn yuan: China Daily 2026 reports (via search).
- BIS Bulletin 90 (2024-08-27), yen carry ≈ ¥40tn ($250bn). USDJPY ≈161.9 (early Jul 2024) → ≈141.7 (Aug 5 intraday), Nikkei −12.4% on
  2024-08-05, BOJ hike to 0.25% on 2024-07-31: market data from memory, not re-fetched.
- BRICS New Delhi summit 2026-09-12/13 and BRICS Pay status: Al Jazeera 2026-09-16
  https://www.aljazeera.com/news/2026/9/16/what-is-brics-pay-and-can-it-rival-the-wests-swift-payments-system
- PBOC 24-month gold-buying streak to Oct 2026: BigGo Finance (search result).
- Yen REER lowest since 1970 (2024), Gopinath (2015) "4.7×", Fed standing swap lines (2013) + 2020 temporary lines (9) + FIMA,
  Eichengreen & Flandreau (2009), HK linked rate 7.75–7.85, Thai baht 25 → 50+ (1997–98), SNB floor removal 2015-01-15, China 2022
  rate divergence and RMB ~6.3 → ~7: from memory of well-known facts; not re-fetched.

## Status at wrap-up 2026-11-25

- **Done:** zh content for all 13 chapters, self-consistent cross-references after the chapter insertions; 12 labs wired in app.js;
  9 generated diagrams (tools/diagrams.cjs); REGISTRY.json with 8 concepts; bindings.cjs (97 bound numbers).
- **Passing:** `node scripts/build-pages.cjs economics/money/what-sets-an-exchange-rate` and `--check` (OK; warnings only for links to
  sibling drafts not yet live: who-pays-a-tariff, why-banks-run, what-makes-prices-rise, what-makes-a-stablecoin-stable,
  can-a-country-go-bankrupt). `tests/models.cjs`: 343/343 (every model re-derived independently; Big Mac data matched to The Economist).
- **Not verified:** the page has NOT been opened in a browser — no render/console check, no screenshot, no layout or canvas-label
  check at 390/320 px. No tests/browser.cjs written. Narrow SVG variants unchecked visually. No independent review.
- **Missing:** English translation (stub). Facts marked "from memory" above should be re-checked against primary sources by the reviewer.
- **Links to drafts** are raw `<a href>`; convert to `[[slug#chN]]` once those pages are registered.
- **Process note:** one `sed -i` was used on REGISTRY.json (subtopicName) before I re-read UPDATE 2; no other forbidden commands.

### Proposed edges

`saving-investment-current-account>balance-of-payments:foundation`,
`interest-parity-carry-trade>exchange-rate-overshooting:foundation`,
`purchasing-power-parity>exchange-rate-overshooting:foundation`,
`interest-parity-carry-trade>trilemma-exchange-rate-regimes:foundation`,
`reserves-floor-system>trilemma-exchange-rate-regimes:connection`,
`trilemma-exchange-rate-regimes>currency-crisis-speculative-attack:foundation`,
`bank-run>currency-crisis-speculative-attack:connection`,
`currency-crisis-speculative-attack>foreign-currency-debt-balance-sheet:connection`,
`public-debt-holders-currency>foreign-currency-debt-balance-sheet:foundation`,
`trilemma-exchange-rate-regimes>rmb-fixing-managed-float:application`,
`balance-of-payments>reserve-currency-dollar:foundation`,
`tariff-offsets-currency-retaliation-diversion>trilemma-exchange-rate-regimes:connection`,
plus `reserve-currency-dollar>dollar-rmb-dedollarisation-2026:application`,
`exchange-rate-overshooting>trilemma-exchange-rate-regimes:connection`,
`bank-run-diamond-dybvig>currency-crisis-speculative-attack:connection`,
`stablecoin-peg-reserves>currency-crisis-speculative-attack:connection` (currency board = reserve-backed stablecoin; I should link back).
Note: who-pays-a-tariff's concept id is `tariff-offsets-diversion-retaliation` in its REGISTRY.json, not the brief's
`tariff-offsets-currency-retaliation-diversion`.

## Status 2026-12-02 (translator)

- **Done:** `content.en.md` is a full English translation of `content.zh.md`, line for line (714 lines each). Headings, anchors, `[[refs]]`, `{=binding}` placeholders, figure keys, math and front-matter keys are unchanged. `copy.en.js` is generated from `content.en.md` by `scripts/build-pages.cjs` (it is not hand-edited); it has the same 482 keys as `copy.zh.js` with the same placeholders. `REGISTRY.json` `title.en` ("What Sets an Exchange Rate", equal to the H1) and `desc.en` are translated. `page.json`: `"languages": {"en": "stub"}` removed, `version` set to `20261202a`, `provenanceNote.en` updated. `provenanceNote.zh` is stale (it still says the English is pending) and was not edited.
- **Units:** `app.js` passes `v × 10` (units of 亿) to `u.bn`, so `u.bn` reads "{v} hundred million USD". `u.pp` is "{v} percentage points"; `u.month(s)` and `u.days` are plain English.
- **Titles of other pages:** taken from `pages.config.js` (why-one-rate-moves-everything, where-money-comes-from, how-an-economy-is-measured, game-theory). For drafts, from their `REGISTRY.json` `title.en` (who-pays-a-tariff, what-makes-prices-rise, what-makes-a-stablecoin-stable). Two drafts have a Chinese `title.en` in their REGISTRY (can-a-country-go-bankrupt, why-banks-run). Here they are linked as "Can a Country Go Bankrupt?" and "Why Banks Run", and the registrar should fix those REGISTRY titles to match.
- **Diagram labels** shortened so they fit the viewBox in English (dg-flows, dg-ppp, dg-tri, dg-peg). Labels were not changed in `tools/diagrams.cjs`; they come from the content file.
- **Checks:** `node scripts/build-pages.cjs economics/money/what-sets-an-exchange-rate` built OK (warnings only: links to draft pages that are not live). `--check`: outputs match the sources. `tests/models.cjs` (no options; it has none): 343/343 checks passed. `tests/google-analytics.cjs` passed. No Han characters and no CJK punctuation in `content.en.md` or `copy.en.js`. A line-by-line digit comparison of zh and en differs only where 万/亿 became thousands or billions, where Chinese numerals became chapter numbers, and where thousands separators were added.
- **Not checked:** no browser render or screenshot (not required by COMMON). Sources were not re-fetched.
- **Possible errors in the Chinese (not changed; English follows the Chinese):**
  1. ch7, 2022 paragraph: "部分资金通过债券通等渠道流出". Bond Connect is an inflow channel, so "流出" (outflow) looks wrong.
  2. ch6, 2024 paragraph: "按 5.3 个百分点的利差要赚 2.4 年". It omits the 5× leverage. The 2.4 years only holds with leverage (62 ÷ (5 × 5.3)).
  3. ch12 heading "利率：美联储在加息" (the Fed is raising rates), but the bullet below says the Fed held on 28 October 2026. The heading may be stale.
- **Left for the author:** the Chinese `provenanceNote.zh` and BRIEF sources marked "from memory" are unchanged.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code (claude-opus-5-5). Scope: full zh read; models re-derived independently (.agent/econ-graph-r2/rev-fx/rederive.py: CIP, Dornbusch, trilemma/UIP, Flood–Garber, Big Mac PPP, real rate, carry); English against Chinese for the changed passages and the BRICS quotes; ten facts spot-checked against sources opened on 2026-12-02; structural checks; zh/en smoke load.

- **Models vs standard results:** CIP F = S(1+i_cny τ)/(1+i_usd τ) (higher-rate currency at forward discount, hedged return = home rate) correct; UIP sign in ch5/ch7 correct (home rate below foreign ⇒ jump depreciation, then expected appreciation); Dornbusch impact s(0) = Δm(1 + 1/(λθ)) is the textbook result; Flood–Garber T = R0/μ − α, run αμ, no jump in the rate at T correct; carry break-even p·c and negative skew per Brunnermeier–Nagel–Pedersen correct; Big Mac raw values already matched to The Economist in tests. PPP and interest parity/carry are linked to their live owners (where-money-comes-from #ch9, why-one-rate-moves-everything #ch9), not registered here.
- **Fixed:** (1) ch7: "部分资金通过债券通等渠道流出" replaced with the measured fact: foreign institutions cut interbank RMB bond holdings by ~¥610bn in 2022 (held mainly via Northbound Bond Connect and CIBM direct; PBOC Shanghai HQ data, Jan 2023). Southbound Bond Connect exists since 2021-09-24 (HKMA) but was not the 2022 channel. (2) ch6: 2.4 years now states the 5× leverage on both sides (5 × 5.3 = 26.5% carry a year; new binding `ch6.ykCarry5`, pinned in tests plus a leverage-invariance check). (3) ch12 u4 heading "美联储在加息" → "美联储 9 月加息，10 月按兵不动"; checked federalreserve.gov statements: 2026-09-16 raised 25bp to 3.75–4.00%; 2026-10-28 maintained (Cook and Hammack dissented for a hike); next meeting Dec 8–9; PBOC rate dated Nov 2026. (4) ch12 d1: English quotes replaced with the actual Al Jazeera/declaration wording; the RBI-governor "early stage" claim (not in the Al Jazeera piece) re-sourced to Reuters 2026-01-19 and Governor Malhotra's "still at discussion stage". (5) ch6 now deep-links the forward premium puzzle to why-one-rate-moves-everything #ch9. (6) provenanceNote.zh/en updated; version 20261202b.
- **Spot-checked OK:** Fed 09-16 and 10-28 statements (federalreserve.gov); IMF COFER brief 2026-09-30 (56.70/57.18, EUR 20.60 "mostly active purchasing", CNY 2.11/1.98, $13.22tn; note: IMF labels these shares of total FX reserves); BIS Triennial 2025 (9.6 vs 7.5tn, USD 89.2 vs 88.4, EUR 28.9, JPY 16.8, GBP 10.2, CNY 8.5); BoJ hold at 1.25% on 2026-10-30 (8–1, Takata dissent; Newsquawk/news); CNY fix 6.7088 vs Reuters est. 6.6559 on 2026-11-25 (investinglive, FXStreet); China reserves $3.4052tn end-Oct 2026 and 24th straight month of gold buying (SAFE/PBOC via China Daily HK and others); Southbound Bond Connect launch 2021-09-24 (HKMA); BRICS New Delhi summit 2026-09-12/13 and BRICS Pay status (Al Jazeera 2026-09-16).
- **Checks:** build OK (warnings only for 7 links to unregistered drafts); `--check` "OK … outputs match the sources"; tests/models.cjs (no options) 346/346; page.json valid, no "status"; tests/google-analytics.cjs passed; no CJK in content.en.md / copy.en.js; Playwright smoke zh and en: 0 console errors, no CJK in en body.
- **For the registrar:** links to drafts stay plain `<a href>` (build errors on unregistered [[refs]]): who-pays-a-tariff #ch5/#ch6, what-makes-prices-rise, why-banks-run #ch4, what-makes-a-stablecoin-stable, can-a-country-go-bankrupt #ch4/#ch5. Convert to [[...]] once they are live.
- **Not checked:** Swift June 2026 figures, DXY 2025 −9.4–9.6%, CIPS ¥180tn, spot 6.6581, 2024 yen-carry market data (memory-consistent: USDJPY ~161.9 → ~141.7, Nikkei −12.4% on 2024-08-05, BoJ 0.25% on 2024-07-31), BIS Bulletin 90 ¥40tn; Gopinath 4.7× and other literature citations checked from memory only. No narrow-viewport visual check.

## Round 3 fact-check (2026-12-02)

Verified-By: fc-money (claude-opus-5-5).

- **CIPS 2025 (fixed source):** PBoC 《2025年支付体系运行总体情况》 via sznews 2026-02-27 (sznews.com/news/content/2026-02/27/content_31958202.htm):
  "CIPS 处理业务844.19万笔，金额180.15万亿元" ✓. China Daily (2026-04-03) gives only H1 2025 (90.19tn). Text now cites the PBoC report and adds
  the 844.19万笔; FRONTIER.cips2025.tx added and pinned.
- **Swift June 2026 (basis fixed):** Swift PDFs return 403. Trade Treasury Payments (opened) gives USD 59.10, EUR 13.92, GBP 5.08, JPY 4.94,
  CAD 2.58 (5th), CNY 2.18 (6th); trade finance USD 82.50, EUR 7.00, CNY 5.51. FXC Intelligence (fxcintel.com/research/analysis/swift-global-currency-tracker-jan-26)
  shows USD ≈59% is the **excluding intra-euro-area** series; TTP's "USD ~75% excluding eurozone" is a mis-statement and the unused
  FRONTIER.swift.usdExEuro: 75 was removed. Text (zh/en ch12 c3 and the lab's model.how) now says "不计欧元区内部的支付" and attributes the
  numbers to TTP's account of Swift. cny2020 ≈1.5 is TTP's figure, not checked.
- **DXY 2025:** Bloomberg/Fortune 2025-12-31 "worst year since 2017", NPR 2026-01-04 "over 9%", Barchart 9.37%, other reports ~9.6% ✓ for 9.4–9.6;
  attribution changed from "路透、彭博" to "彭博 2025-12-31、NPR 2026-01-04 等".
- **Spot 6.6581 on 2026-11-25:** not found (Business Recorder 403; no other hit). Softened to "据媒体报道" in ch10 and c1, zh and en.
  Nearby Reuters spot: 6.6711 on ~2026-11-13 (The Star); fixes 6.7118–6.7132 in mid-Nov (Newsquawk), consistent with the 6.7088 fix.
- **BIS Bulletin 90** (bis.org/publ/bisbull90.htm, opened): 27 Aug 2024, Aquilina, Lombardi, Schrimpf, Sushko; "¥40 trillion ($250 billion)",
  "biased down due to data gaps" ✓.
- **2024 yen carry:** USDJPY 38-year low for the yen 161.96 on 2024-07-03 (news via search; page 161.9 ✓ with "约"); 2024-08-05 low 141.675
  (Reuters via search, minkabu 141.68) ✓; Nikkei −12.4% on 2024-08-05 ✓; BoJ to 0.25% on 2024-07-31 (BoJ statement k240731a, search) ✓.
- **Gopinath (2015)** Jackson Hole / NBER WP 21646: dollar invoicing share 4.7× the US share of world imports (3.1× exports) ✓ (search of paper/slides/BLS).
- **China reserves** peak $3.99tn June 2014 (SAFE statement safe.gov.cn/en/2017/0707/1288.html via search), Jan 2017 $2.998tn ✓.
  **2015-08-11 fix** 6.2298 (RIETI) from 6.1162, ~1.9% ✓. **BIS 2022 CNY 7%** (BIS press release 2022-10-27) ✓. Yen REER lowest since
  1970 in 2024 (Asia Economy 2024-07 citing BIS; text already attributes) ✓.
- **Links:** all former raw `<a href>` drafts (who-pays-a-tariff #ch5/#ch6, what-makes-prices-rise #ch4, why-banks-run #ch4,
  what-makes-a-stablecoin-stable #ch4, can-a-country-go-bankrupt #ch4/#ch5) are already [[...]] refs (registrar); anchors verified by build.
  The stablecoin page links here (#ch8 currency board, #ch11 dollar) and this page links to it (#ch4). No new links needed.
- **Checks:** build 27 refs, 98 bound numbers; --check OK; tests/models.cjs 352/352 (new pins for CIPS and Swift basis). version 20261202r3.
- **Still unverified:** spot 6.6581; Swift numbers only via TTP (primary PDF 403) and the 2020 ≈1.5% comparison; BIS Triennial 2025 CNY 8.5%
  (a search snippet mentions 8.8% in a BIS "December 2025 update"; the reviewer read 8.5 on rpfx25_fx.htm, not re-opened); PBOC 7-day 1.40%;
  HK peg band, Thai baht, SNB 2015, Fed swap lines (well-known, not re-opened).
