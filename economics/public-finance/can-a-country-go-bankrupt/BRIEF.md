# BRIEF — 国家会破产吗 / Can a Country Go Bankrupt?

- Author: Claude Code sub-agent (claude-opus-5-5, thinking: default), 2026-11-25, econ knowledge-graph round. Not yet reviewed.
- Path: `economics/public-finance/can-a-country-go-bankrupt/` — **new subtopic `public-finance` (公共财政 / Public finance)**, to be added to `pages.config.js` KNOWLEDGE_SUBTOPICS by the registrar.
- Template essay (content.zh.md + page.json with layout). page.json has no `status` (draft); `"languages": {"en": "stub"}`.

## The question
国家会不会像公司那样破产？Answer built over the chapters: a state that borrows in a currency it issues is almost never forced to default, but can push the cost onto people by inflation, taxes or spending cuts; states borrowing in foreign currency, or in a currency they cannot issue (euro members), do default, and have.

## Chapters and models
| # | Chapter | Model / diagram | Closed form / check |
|---|---|---|---|
| ch1 | 家里的账和国家的账 | dg-ledger | — |
| ch2 | 赤字是水龙头，债务是浴缸 | dg-budget (to scale, US FY2026) | deficit = interest + primary |
| ch3 | r − g：一条方程管住债务比例 | ch3-model (r, g, pb, d0; 50 yr), dg-rg | d′ = d(1+r)/(1+g) − pb; d* = −pb(1+g)/(g−r) if r<g; pb* = d(r−g)/(1+g). Defaults 2/4/−3: d30 125, d* 156; r=g → 190 at 30 yr (matches why-one-rate #ch11) |
| ch4 | 欠谁的，用什么钱欠 | ch4-model (FX share, rollover refusal, reserves, CB backstop; 10 yr), dg-hold | quantity equation with constant velocity; hard-currency buffer; PPP × (1 + 0.5·stop). 0% FX: P×4.2, ratio 19; 100% FX: default yr 4; 50%: yr 7; no backstop: yr 4 |
| ch5 | 违约长什么样 | ch5-model (face cut, cash notes, coupon, maturity, discount), dg-cases | bullet-bond PV; market loss 1 − V/100; SZ haircut vs old bond (4.5%, 6 yr) at same yield. Greek structure at 15%: value 22.8, loss 77%, SZ 62% |
| ch6 | 养老金：一道乘法 | ch6-model (year, retirement age, replacement), dg-payg | τ = (b/w)·(retirees/contributors); stylised population (births boom 1962–75, decline after 1990; Gompertz A 4e−5, B 0.098, e0 ≈ 74; 80% of working-age contribute) |
| ch7 | 延迟退休 | ch7-model (three rules 2025–2075), dg-sched | China schedule approximated as +0.2 yr per calendar year 2025–2040. At 45%: 20.7 → 36.3 (no reform), 27.6 (to 63) in 2050; reform offsets 56% of the rise |
| ch8 | 财政乘数 | ch8-model (c, t, m, monetary offset, rounds), dg-rounds | a = c(1−t) − m; k = (1−θ)/(1−a); break-even for year-one debt ratio k = 1/(t + d). Defaults: a 0.46, k 1.85, ratio 100 → 98.6; θ 0.5: k 0.93 |
| ch9 | 前沿在哪 | ch9-model (US/Japan readings in ch3 equation, rate shift), dg-cn | US pb* −2.1 (vs CBO primary deficit 2.6), 30-yr 109%; Japan pb* −7.5; r = g+1 → +2.0 |
| ch10 | 先问五个问题 | — | — |

All prose numbers are `{=…}` bindings from `bindings.cjs` (95), pinned in `tests/models.cjs` (229 checks), plus re-derivations by closed form.

## Sources (checked 2026-11-25 unless noted)
- US FY2026/FY2025 receipts, outlays, net interest 1,051.8 bn, national defense 965.2 bn (FY2025 970.4 / 916.6): Treasury MTS Table 9 via `https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/mts/mts_table_9?filter=record_date:eq:2026-09-30`.
- Debt to the penny (2026-09-30: public 32,425.0 bn, total 40,171.8 bn; 2026-11-23: 32,902.5 / 40,727.4 bn): fiscaldata `v2/accounting/od/debt_to_penny`.
- Average rate on marketable debt 3.570% (2026-10-31): fiscaldata `avg_interest_rates`.
- Foreign holders Sept 2026 (total 9,241.2 bn; Japan 1,063.1; UK 985.8; China 563.9): `https://ticdata.treasury.gov/resource-center/data-chart-center/tic/Documents/slt_table5.txt`.
- US 2026Q2 debt/GDP 97.4, r_eff 4.04, g 6.31; CBO Feb 2026 101 → 120 % (2036), primary deficit 2.6 %; Oct 2026 scenarios 124.4 / 133.1: taken from `economics/money/why-one-rate-moves-everything/BRIEF.md` (not re-fetched; cbo.gov returns 403 to tools).
- Moody's Aaa → Aa1, 2025-05-16: news reports (PBS, Fortune, Al Jazeera), search snippets only.
- Japan gross ≈ 207 %, peak 229, net 186 / 137, r 0.7 vs g 4.5 (2025): Anand & Khan, "Japan's Debt Beyond the Headlines", IMF F&D, 2026-09-01, `https://www.imf.org/en/publications/fandd/issues/2026/09/japans-debt-beyond-the-headlines-anand`.
- JGB holders June 2026 (BoJ 470.0 tn = 46.7 %, foreigners 7.9 %, incl. T-bills 13.1 %): MOF `https://www.mof.go.jp/english/policy/jgbs/reference/Others/holdings01.pdf` (BoJ FoF prelim. 2026-09-17).
- China: retirement decision 2024-09-13 (gov.cn content_6974294, via search summary); hidden debt 14.3 tn end-2023 and 6+4 tn package, 2024-11-08 (MoF press conference, via search summaries of Yicai/People's Daily); 2025 debt 102.5 tn, 73.2 %, legal 68.5 %, central 41.2, local 54.8, hidden 6.5 (State Council report published 2026-08-31, read via CNA `https://www.cna.com.tw/news/acn/202609030200.aspx`); 60+ 23.0 %, 65+ 15.9 % (NBS 2025 communiqué, 2026-02-28, search summary); employer rate 16 % (国办发〔2019〕13号, search); individual 8 % (国发〔2005〕38号, **from memory, not opened**); IMF augmented debt 126.6 (2025) → 135.3 → 153.7 (2030), gov 68.4 (IMF PR 26/53, 2026-02-18, fetched).
- Greece PSI: €356 bn outstanding, €206 bn eligible, 53.5 % nominal cut, ~75 % NPV loss at market prices (RBA SMP May 2012 Box B, via search); ZTG 2013 58–65 % (via search summary); 15 % EFSF + 31.5 % new bonds 2023–42 (standard description, not opened).
- Argentina: ~$82 bn bonds defaulted Dec 2001, 76 % resumed after 2005 exchange (Wikipedia/CRS via search); 2020-05-22 missed ~$500 m; ~$66 bn restructured (S&P via search).
- Sri Lanka: 2022-04-12 suspension, external debt > $50 bn; IMF EFF March 2023 (~$3 bn, **from memory**); bonds Dec 2024 (Sunday Times LK); > 98 % creditors Aug 2025 (treasury.gov.lk via search).
- Russia 1998 GKO default (**from memory**); Reinhart & Rogoff 68 domestic defaults (NBER digest); BoE gilt operation 2022-09-28 (fetched).
- Ramey 2019 JEP 0.6–1 (abstract via search); Auerbach–Gorodnichenko 2012, Ramey–Zubairy 2018, DeLong–Summers 2012, Blanchard 2019, Sargent–Wallace 1981, Eichengreen–Hausmann 1999 (standard citations, not opened).
- IMF Fiscal Monitor Apr 2026: global debt just under 94 % (2025), 100 % by 2029; Japan interest doubles 2025→31 (search summary).

## Status at wrap-up 2026-11-25
**Done:** zh content, 10 chapters, 7 labs, 9 diagrams, models.js, bindings.cjs, app.js, page.css, REGISTRY.json (7 concepts), tests/models.cjs (229/229 pass), tests/browser.cjs. `node scripts/build-pages.cjs <dir>` and `--check` pass; `--all --check` passes (217 pages).

**Browser:** tests/browser.cjs ran against a local server on 18881: 92/96 pass; the 4 failures are English-mode checks (html lang, CJK in English) that are expected while en is a stub. One phone screenshot of the ch4 lab checked by eye: renders; the "年 →" axis label sits close to the "10" tick on narrow screens (cosmetic). The python http.server on port 18881 was started before the no-kill rule and is still running; the lead should stop it.

**Missing / not done:**
- English: `content.en.md` is a structural copy of the zh (stub); needs translation (Haiku pass) and REGISTRY `title.en`/`desc.en` (currently zh placeholders).
- Fan chart (Fable addendum): `debtFan()` exists in models.js (AR(1) r − g, seeded) but is **not wired** into the page, not tested, not in REGISTRY. Concept `debt-sustainability-fan-chart` therefore not registered.
- Must-links from the addendum added: why-one-rate #ch11 (top of ch3), #ch7, how-an-economy-is-measured #ch1, where-money-comes-from #ch2, interest-rates-bonds, scarcity-moves #c8. **Not yet added:** where-money-comes-from #ch3/#ch4/#ch5, why-one-rate #ch4/#ch10, how-an-economy-is-measured #ch2/#ch6/#ch7, risk-pooling, compound-interest, monte-carlo, median-voter.
- No independent review; no canvas-text sweep run.

**Unverified:** items marked from memory above; CBO numbers inherited from the sibling BRIEF.

**Concepts (REGISTRY.json):** deficit-primary-balance #ch2, public-debt-holders-currency #ch4, sovereign-default-restructuring #ch5, pension-paygo-dependency #ch6, retirement-age-levers #ch7, fiscal-multiplier #ch8, public-debt-2026-frontier #ch9. #ch3 deliberately not listed (owned by why-one-rate-moves-everything#ch11 `debt-dynamics-r-minus-g`); aliases r − g / 债务动态 / 债务可持续性 not taken.

**Edges for the registrar (from the addendum):** debt-dynamics-r-minus-g>deficit-primary-balance:connection; gdp-three-ways>deficit-primary-balance:foundation; deficit-primary-balance>public-debt-holders-currency:foundation; inflation-winners-losers>public-debt-holders-currency:foundation; zero-lower-bound-qe>public-debt-holders-currency:connection; public-debt-holders-currency>sovereign-default-restructuring:foundation; debt-dynamics-r-minus-g>sovereign-default-restructuring:foundation; bank-run>sovereign-default-restructuring:connection; deficit-primary-balance>pension-paygo-dependency:connection; risk-pooling>pension-paygo-dependency:connection; pension-paygo-dependency>retirement-age-levers:foundation; spending-is-income>fiscal-multiplier:foundation; gdp-three-ways>fiscal-multiplier:foundation; debt-dynamics-r-minus-g>fiscal-multiplier:connection. (Fan-chart edges omitted: not built.)

Scratch (figure writer, screenshots): `/tmp/agent-tasks/econ-graph/can-a-country-go-bankrupt/`. The figure partials were written by `scripts/figs.cjs` there; they are now plain sources (no page.json generator).

## Status 2026-12-02 (translator)

**Done:** `content.en.md` is a full translation of `content.zh.md` (same structure, anchors, refs, bindings, placeholders, figure references). Ref labels use the English titles from `pages.config.js`. `copy.en.js` is regenerated from it by `scripts/build-pages.cjs` (not hand-edited). `REGISTRY.json` `title.en`/`desc.en` are set to the English title and front-matter desc. `page.json` no longer has `"languages": {"en": "stub"}` (the field is omitted, as in finished bilingual essays); no `status` added. Figure captions use "Figure N." in English (the zh full-width space is not carried over). Frontier tags use Established / Demonstrated / Forecast / Contested, as in the sibling essays.

**Checks (2026-12-02):** `node scripts/build-pages.cjs <dir>` built OK (336 keys/lang, 10 chapters, 13 refs, 95 bound numbers); `--check` OK ("outputs match the sources"); `tests/models.cjs` (no options; it has no RAW or other env/argv switches) 229/229 checks passed; `node tests/google-analytics.cjs` passed. No CJK (ideographs, CJK punctuation, full-width forms) in `content.en.md`, `copy.en.js`, or English fields of `REGISTRY.json`/`page.json`. The zh files, models, bindings and figures were not changed.

**Not run:** `tests/browser.cjs` needs an external server on `ESSAY_BASE_URL` (default 18881) and the page has no server of its own; not run in this pass.

**Possible error in the Chinese (not changed, translated as written):** ch5 analogy. "一万块 … 一千五现金，三千一的欠条 … 剩下的五千三一笔勾销" sums to 9,900, not 10,000. The model's split (15 cash + 31.5 new + 53.5 written off per 100) sums to 100, which suggests 3,150 and 5,350 in the analogy. The English follows the zh numbers (3,100 and 5,300).

**Other notes:** ch8 notes Ramey (2019) range 0.6–1 as "between"; the English keeps the zh wording. Zh BRIEF items marked "from memory" or "not opened" are carried over unchanged into the English sources footer and still need checking.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code reviewer sub-agent (claude-opus-5-5) — independent content review: zh read as a reader, models re-derived, English checked against zh, 7 sources opened, structural checks. Not checked: screenshot matrix, canvas text sweep.

**Re-derived independently** (`.agent/econ-graph-r2/rev-bankrupt/rederive.py`, `payg.py`, no models.js): ch3 d30 124.7 / d* 156 / pb* −1.92 / r=5 → 237 / r=g → 190; ch4 P 4.2, avg 15.4 %, ratio 19.0, default yr 4 (100 % FX) and 7 (50 %); ch5 value 22.84, loss 77.2 %, SZ 62.1 %, 5 % → 61.4 %; ch6/7 e0 73.5, τ 20.71 → 36.34, 63 → 27.61, 65 → 23.00, share 55.9 %; ch8 a 0.46, k 1.852, ratio 98.62, break-even 0.769, θ 0.5 → k 0.926, −0.20; ch9 US pb* −2.08, d30 109.0, +0.916 per point; Japan pb* −7.53, r = g+1 → 1.98. All match the page. Debt dynamics, pb*, d* and the year-one multiplier break-even k = 1/(t + d) are the standard results.

**Errors fixed (zh + en):**
- ch5 analogy summed to 9,900 and valued the IOU at "一千出头", which needs ~12 %, not the lab's 15 %. Now 1,500 / 3,150 / 5,350 at 3 % coupon, IOU worth under 800 at 15 %, about 2,300 back in total (= the lab's 22.8 per 100). Pinned in tests (split derived from CH5_DEFAULT, sum 10,000, PV < 800, ~2,300).
- ch9 #e2 "疫情时峰值 229%" attributed to Anand & Khan: the IMF article has no peak figure. Removed (binding `f.jpPeak` and `FRONTIER.japanPeak` dropped); replaced by the article's "highest among advanced economies". "实际平均利率" (reads as inflation-adjusted) → "有效利率（实付利息 ÷ 债务）"; the article says effective rate, and its 4.5 % is nominal growth.
- en footer called RBA Box B *Financial Stability Review*; it is the *Statement on Monetary Policy* (fetched).
- en #c3 Blanchard: "when the fiscal cost … may not have been high" → "so the fiscal cost of moderate public debt may be low" (matches zh).
- en ch3 lab: "basic deficit" → "primary deficit".
- ch3 vague "有研究估计 … 几个基点" now cites Laubach (2009), 3–4 bp per point of expected debt ratio; added to footer.
- en diagrams: two label overlaps (dg-ledger r3a/r3b, dg-hold "Other domestic") shortened; browser test now 96/96.

**Must-links added (zh + en):** where-money-comes-from #ch3 (ch10 q4, rollover run), #ch4 (ch4 toy, quantity theory), #ch5 (ch4, inflation transfer); why-one-rate #ch10 (BoJ holdings); risk-pooling (ch6, longevity insurance). Still not added: why-one-rate #ch4 / essay B, how-an-economy-is-measured #ch2/#ch6/#ch7, compound-interest, median-voter, labour/business-cycle concepts. montecarlo skipped (fan chart not built). ch3 links #ch11 at the top and does not register a concept; it re-states the equation but goes past #ch11 with pb* and d*, as the addendum allows.

**Sources opened 2026-12-02:** Treasury MTS Table 9 FY2026/FY2025 (receipts 5,403.3, outlays 7,395.8, net interest 1,051.8 / 970.4, defense 965.2 / 916.6 bn) ✔; Debt to the Penny 2026-09-30 and 11-23 ✔; avg rate marketable 3.570 % (2026-10-31) ✔; TIC table 5 Sept 2026 (9,241.2; Japan 1,063.1; UK 985.8; China 563.9) ✔; IMF F&D Anand & Khan (207 / 186 / 137, 0.7 % vs 4.5 %) ✔, peak 229 ✘ (removed); RBA SMP May 2012 Box B (356 / 206 bn, 53.5 %, ~75 % NPV, 31.5 + 15, ~97 %) ✔; IMF PR 26/53 China augmented 126.6 → 135.3 → 153.7, gov 68.4 ✔ (search excerpt of the PR table); Reinhart–Rogoff 68 domestic defaults ✔ (NBER digest via search); ZTG 58–65 % ✔ in the CEPR/EP draft (published text paywalled).

**Checks:** build OK (336 keys/lang, 10 chapters, 18 refs, 94 bound numbers); `--check` "outputs match the sources"; `tests/models.cjs` 240/240 (no env options); `tests/browser.cjs` on 18919 (server spawned and stopped by `.agent/econ-graph-r2/rev-bankrupt/run-browser.cjs`) 96/96, zh + en, no console errors; page.json valid, no `status`; `tests/google-analytics.cjs` passed; no CJK in content.en.md / copy.en.js.

**Unverified:** CBO Feb/Oct 2026 numbers (cbo.gov 403; inherited), IMF Fiscal Monitor Apr 2026 (94 %, 100 % by 2029, Japan interest doubling), China State Council 2025 debt figures (via CNA, not reopened), NBS ageing shares, Sri Lanka/Argentina details, Japan "long-term rates at multi-year highs in 2026" (unsourced), individual 8 % pension rate (from memory).

## Round 3 fact-check (2026-12-02)

Fact-check sub-agent (claude-opus-5-5). Scope: the "Unverified" list above plus the still-missing must-links.

**Verified (opened or official text excerpted):**
- NBS 2025 communiqué: end-2025 population 140,489 万; 60+ 32,338 万 = 23.0 %; 65+ 22,365 万 = 15.9 %. https://www.stats.gov.cn/sj/zxfb/202602/t20260228_1962662.html ✔ (page fetched).
- China State Council 2025 debt report via CNA (reopened): 102.5 tn total, central 41.2, local legal 54.8, hidden 6.5, legal ratio 68.5 %, incl. hidden 73.2 % (GDP 140.2 tn); disclosed 2026-08-31 by MoF's 中国财政 account. https://www.cna.com.tw/news/acn/202609030200.aspx ✔ (still a press report of the official text).
- IMF Fiscal Monitor Apr 2026 executive summary: "nearly 94 percent of GDP in 2025", "100 percent by 2029" ✔. https://www.imf.org/-/media/files/publications/fiscal-monitor/2026/april/english/execsum.pdf.md ; chapter 1 text https://www.imf.org/-/media/files/publications/fiscal-monitor/2026/april/english/text.pdf.md : Japan 10-yr yield reached 2 % and 30-yr 3.4 % in Dec 2025, "remained above those levels thereafter" ✔. **No statement that Japan's interest payments double 2025→2031** was found in the executive summary or the full chapter text (the "interest approaching 5 % of GDP by 2031" line is about the US). ✘
- CBO Feb 2026 baseline: debt 101 % (2026) → 120 % (2036), primary deficit 2.6 % (2026) via CBO pub 61882 search excerpts and CRFB; Oct 2026 rate scenarios: CRFB blog dated 2026-10-08 ("released today"): 124 % / 133 % in 2036; 133.1 seen in a CBO excerpt. https://www.crfb.org/blogs/cbo-finds-rising-rates-could-explode-debt , https://www.cbo.gov/publication/62809 (cbo.gov itself still not opened).
- Moody's Aaa → Aa1 on 2025-05-16, outlook stable; Fitch and S&P already AA+ (AP/PBS, Reuters, Al Jazeera). Moody's own release not opened (news only, as the footer already says).
- Individual pension contribution 8 %: 国发〔2005〕38号 sets the individual account at 8 % of the contribution wage, formed entirely from the individual's contribution (gov.cn text excerpt, https://www.gov.cn/zhengce/content/2008-03/28/content_7376.htm ); 国发〔2015〕2号 states 8 % directly for public-sector staff. ✔
- Sri Lanka IMF EFF: approved 2023-03-20, SDR 2.286 bn ≈ US$3 bn, 48 months. https://www.imf.org/en/News/Articles/2023/03/20/pr2379-imf-executive-board-approves-under-the-new-eff-arrangement-for-sri-lanka ✔
- Argentina 2020-05-22: missed ~US$500 m (503 m per S&P) of delayed coupons on three bonds; ~US$65–66 bn under restructuring (Reuters/S&P/Al Jazeera via search) ✔ consistent with "约 5 亿 / 约 660 亿".
- Citation details look right: Laubach 2009 JEEA 7(4); Reinhart–Rogoff 2011 EJ 121(552); Ramey 2019 JEP 33(2); ZTG 2013 Economic Policy 28(75).

**Changed (zh + en):**
- ch9 #c2: removed the unsupported "日本的利息支出预计从 2025 年到 2031 年大约翻倍"; replaced with the Fiscal Monitor's JGB yields (10-yr 2 %, 30-yr 3.4 % in Dec 2025, above since; old cheap debt rolls over at higher rates).
- ch9 #c3: "日本的长期利率在 2026 年已升到多年高位" (unsourced) → "已经在上升（见上一条）".
- Footer: added 国发〔2005〕38号, IMF PR 2023-03-20 (Sri Lanka), IMF Fiscal Monitor Apr 2026.
- Must-links added: compound-interest and how-an-economy-is-measured #ch2 (ch3 analogy / nominal g); why-recessions-happen and how-an-economy-is-measured #ch7 (ch3 take, recessions); why-one-rate #ch4 (ch3 take, term premium); how-a-crisis-spreads #ch6 (ch4, 2022 gilt/LDI); what-makes-prices-rise #ch6 and #ch9 (ch4 take, money-financed deficits / hyperinflation); how-an-economy-is-measured #ch6 (ch6 model take, employment/participation); why-recessions-happen #ch1 (ch8, demand shortfall); same-votes-different-winner #ch3 (median voter) and where-taxes-fall (ch10 q3). All targets are live, anchors checked in site-registry.json. Every addendum must-link is now in, except monte-carlo (fan chart still not built).

**Still unverified:** exact CBO decimals 124.4 (only "124 %" seen) and the cbo.gov pages themselves; Moody's primary release; IMF PR 26/53 China figures and LGFV bankruptcy-framework recommendation (reviewer's search excerpt, not reopened); Greece ZTG published text (paywalled); Russia 1998 GKO details (standard history, not opened); Sri Lanka >98 % creditors (treasury.gov.lk via search).

**Checks:** `node scripts/build-pages.cjs <dir>`: built, 344 keys/lang, 10 chapters, 32 refs, 94 bound numbers; `--check`: "outputs match the sources"; `tests/models.cjs` 240/240 (no model numbers touched). No CJK in content.en.md.
