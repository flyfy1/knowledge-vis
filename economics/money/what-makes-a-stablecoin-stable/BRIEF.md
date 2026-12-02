# 稳定币、数字人民币和“新钱” / Stablecoins, CBDCs and New Kinds of Money — BRIEF

- Author: Claude Code (claude-opus-5-5), 2026-11-25, written directly in the Markdown site template.
- English: `content.en.md` is a generated structural stub (`"languages": {"en": "stub"}`), left for a Haiku translation pass.
  Note for the translator: app.js shows $bn amounts ×10 in Chinese (亿美元) and as-is in English (`u.bn: {v} billion`).
- Review: none yet.

## One question
一种新的钱，凭什么和旧的钱一比一？(What makes a new kind of money trade one-for-one with the old?)

## Chapters and models
1. 什么东西算钱 (#ch1): the tiers of money, singleness. Diagram dg-tiers. No model.
2. 一笔付款怎样结清，跨境为什么又慢又贵 (#ch2): settlement, finality, RTGS vs net, correspondent chains. Diagram dg-chain. No model.
3. 比特币是货币吗 (#ch3): a price tag in a volatile unit. Model `unitOfAccount`/`unitPath`: log-normal 90% band and the
   Brownian exit-time result E[τ] = a²/σ² ⇒ σ²/a² repricings a year (seeded daily path shows fewer, because of discrete monitoring).
4. 窄银行 (#ch4): reserve-backed peg. Model `pegSim`: random-walk selling wish + news jump, arbitrage beyond fee f, capacity K/h,
   redemption/minting closed hours 96–155. Diagram dg-coin.
5. 挤兑 (#ch5): run on a peg. Model `runModel`: Diamond–Dybvig parameterised for a reserve pool (liquid share, fire-sale haircut,
   hole, equity buffer, jumpy share, uniform tolerance 0–1%). Exact: buffer ≥ hole ⇒ no run. tests cross-check V(R) against
   why-banks-run `ddPayoffs` (R = 1, s = 1 − h, no loss). Diagram dg-waterfall. Presets: hole, panic, GENIUS-like, mixed (TUNED, illustrative).
6. UST 死亡螺旋 (#ch6): model `spiral`, hourly; depth relative to token market cap; exact small-swap result: coverage falls iff
   c < 1/d − 1. Panic terms (β, γ, κ) are TUNED. Halts at token price $0.0001. Diagram dg-terra.
7. 发行人靠什么赚钱 (#ch7): model `issuer`: Π = U0·e^{−η(r−r0)}·r·(1−δ) − C; peak at r = 1/η. Diagram dg-income.
8. 央行数字货币 (#ch8): model `cbdcCap`: log-normal household deposits (median €5,000, log-sd 1.4, TUNED), closed-form
   E[min(D, cap)]; central- vs bank-liability. Diagram dg-ecny.
9. 规则 (#ch9): GENIUS / MiCA / Hong Kong card table (figures/dg-rules.html); reuses ch5 (GENIUS preset) and ch7 models by name.
10. 前沿在哪 (#ch10): dated items tagged 确立 / 测量 / 声称·争论.
11. 收尾 (#ch11): five questions.

## Sources (opened 2026-11-25 via web search / fetch; most are secondary)
- Stablecoin supply 2026-11-12 (DefiLlama via stablecoininsider.org snapshot, cryptobriefing): total $286.9bn, USDT $175.66bn, USDC $69.88bn; May 2026 peak $309.7bn (CryptoBriefing) vs $315.54bn (edgex).
- Tether Q3 2026 attestation (BDO), via odaily/securities.io/stablecoininsider/bitcoin.com: reserves $191.5bn, Treasuries $132.4bn, T-bills $122.8bn, liabilities ~$183.5bn, excess $7.95bn, Q3 profit ~$1.5bn, gold $19.08bn, BTC $8.37bn. Primary PDF not read.
- Circle Q3 2026 results (Business Wire via finviz; The Block 2026-11-04): reserve income $658m, avg USDC $73.3bn, reserve return rate 3.5%.
- USDC/SVB: Circle $3.3bn at SVB (~8% of reserves) (CNBC, Cointelegraph, Fortune 2023-03-10/11); low 0.87 (Guardian) or 0.88 (Axios, The Block).
- UST/LUNA: Anchor ~19.5% and ~72% of UST supply (Forklog, late Apr 2022); LUNA ~340m → ~6.5tn tokens; depeg 7–9 May 2022 (secondary; order of magnitude). Liu–Makarov–Schoar paper downloaded but could not be read (no PDF tools).
- GENIUS Act: signed 2025-07-18; reserves per 12 U.S.C. 5903 (Cornell LII), ≤93-day Treasuries; interest ban (Skadden, Paul Hastings); OCC final rule 2026-10-21, effective 2027-01-18 (OCC bulletin 2026-50 via The Block/Decrypt).
- MiCA: EMT rules from 2024-06-30; Art. 49 par redemption without fee, Art. 50 interest ban (ESMA interactive rulebook).
- Hong Kong: Stablecoins Ordinance (Cap. 656) in force 2025-08-01 (gov.hk 2025-06-06); first licences HSBC and Anchorpoint 2026-04-10; 36 applicants (HKMA press release 2026-04-10).
- e-CNY: two-tier, 小额匿名、大额依法可溯 (PBoC white paper 2021-07 via news; CCB material); 2.0 from 2026-01-01 deposit-type, interest, reserve requirement, deposit insurance, 100% margin for non-bank operators (Xinhua 2025-12-29, 2026-01-13); usage end-2025 ¥19.5tn / 3.57bn tx; 2.3亿 wallets end-Nov 2025; Jiangsu MAU ~15% (Jiemian/CCTV via search).
- Alipay 备付金 100% 集中交存 by 2019-01-14 (Jiemian, NBD).
- BIS AER 2025 ch. III and 2026 (The Block 2026-06-28): three tests, >99% USD-pegged, ~$320bn end-May 2026.
- FRBSF Economic Letter 2026-26 (2026-09-28): +~$200bn Treasuries over 5 years, more short-term than Japan since 2023, ~$400bn by 2030 projection.
- Standard Chartered $0.8–1.0tn T-bill demand by 2028 (The Block 2026-02-23).
- IMF FDMD Dan Katz speech 2026-08-07: >$30tn volume, $6.1tn cross-border ("some sources"), BIS $390bn payment-related.
- World Bank RPW Q1 2025: 6.49% global average cost of sending $200.
- Digital euro: EP plenary mandate 2026-07-09 (416–169–22); ECB simulated €500–€3,000 caps on 2,025 banks (ECB interviews 2025-12, 2026-06).

## Status at wrap-up 2026-11-25
**Done.** zh content for all 11 chapters, 6 models (models.js), 7 SVG diagrams + 1 rules table, app.js wiring for all six labs,
bindings.cjs (52 bound numbers), page.json (no status), REGISTRY.json (8 concepts), tests/models.cjs (115/115 pass).
`node scripts/build-pages.cjs <dir>` and `--check` pass (warnings only: draft, en stub, raw links to unregistered sibling drafts).

**Missing.** English translation (stub). tests/browser.cjs. No browser render check was run (wrap-up order), so app.js is
verified only by `node --check`; canvas layouts, label overlap and 320 px behaviour are unchecked. Independent review.

**Unverified.** Most frontier figures are from secondary reporting (listed above); the Tether attestation, the UST peak
figures and e-CNY usage numbers in particular. The US Jan-2025 executive order on CBDCs and El Salvador's 2021/2025 bitcoin
law are stated from memory, not re-checked this session. HK reserve/capital details deliberately omitted.

**Links to unregistered siblings (raw `<a>`, registrar should convert to `[[…]]` when they go live):** why-banks-run #ch4, #ch7;
what-sets-an-exchange-rate #ch8, #ch11; markets/when-buyers-cant-see-quality; investment/rates/what-the-yield-curve-says.

**Concepts (REGISTRY.json).** Owned per TASK-econ-series §4.I: money-hierarchy-settlement (#ch1), payment-rails-settlement-finality
(#ch2), stablecoin-peg-reserves (#ch4), stablecoin-run-depeg (#ch5), cbdc-design (#ch8), frontier: stablecoin-regulation-2025 (#ch9)
and stablecoin-frontier-2026 (#ch10). Extra, needs the architect's OK: bitcoin-unit-of-account (#ch3).

**Proposed edges** (from §4.I): money-as-iou>money-hierarchy-settlement:foundation; reserves-floor-system>money-hierarchy-settlement:foundation;
money-hierarchy-settlement>payment-rails-settlement-finality:foundation; money-hierarchy-settlement>stablecoin-peg-reserves:foundation;
bank-run>stablecoin-peg-reserves:foundation; stablecoin-peg-reserves>stablecoin-run-depeg:foundation;
maturity-liquidity-transformation>stablecoin-run-depeg:connection; money-hierarchy-settlement>cbdc-design:foundation;
loans-create-deposits>cbdc-design:foundation; trilemma-exchange-rate-regimes>stablecoin-peg-reserves:connection.
Additional: bank-run-diamond-dybvig>stablecoin-run-depeg:foundation; stablecoin-peg-reserves>stablecoin-regulation-2025:foundation;
stablecoin-run-depeg>stablecoin-regulation-2025:connection; hashing>bitcoin-unit-of-account:connection.

## Status 2026-12-02 (finisher)
**Smoke test.** First browser render (Playwright, zh, 1280 and 390). No console errors, no overflow. Fixed:
- app.js: `putHTML` cached its last string, so `applyLang()` reset the `data-i18n-html` templates and the hooks then skipped
  refilling them; ch5 and ch6 "how" lines showed raw `{tol}` / `{shock}`. applyLang now clears the cache.
- app.js: ch6 lower chart (LUNA, log scale) showed only one y tick (yTicks expects ascending values); now plots log10 of
  the dollar price with ticks $0.0001 … $100, matching the axis label. The price ratio readout uses superscripts (1.3×10⁻⁶).
- app.js: legends reuse the axis labels; the leading "↑" is stripped in legends. Added `window.__essayReady = true`.
- page.css: the ch9 rules table (`.rules/.rcard`) had no styles and rendered as a bare `<dl>`; now three cards (stack on phones).
- figures/dg-coin.html: the arrows ran through the first character of 一级/二级市场; labels moved right.
- content.zh.md: captions of 图 2 (左/右, not 上/下) and 图 3 (vertical layout) now match the drawings. The US CBDC
  executive order sentence now follows the order text (whitehouse.gov, "Strengthening American Leadership in Digital Financial
  Technology", signed 2025-01-23, Sec. 5(a): agencies may not "establish, issue, or promote CBDCs" in the US or abroad, unless
  required by law; opened 2026-12-02); it no longer says "retail only". El Salvador checked (Wikipedia, opened 2026-12-02):
  Bitcoin Law in force 2021-09-07 with mandatory acceptance; mandatory acceptance removed under the Dec-2024 IMF deal, amendment
  passed early 2025; the text's "2021 立法…2025 年又取消了强制" stands. page.json version → 20261202a.
**Refs.** Raw links converted to [[refs]] (targets now live): what-sets-an-exchange-rate #ch8, #ch11; when-buyers-cant-see-quality
#ch7 (moral hazard); what-the-yield-curve-says. Added [[rsa-encryption]] (ch3) and [[how-a-crisis-spreads#ch5]] (fire sales, ch5).
The en stub carries the same targets. **why-banks-run is still unregistered**, so its three links stay raw `<a>` (#ch1, #ch4, #ch7;
title corrected to 「银行为什么会挤兑」); the registrar should convert them to [[why-banks-run#chN|…]] in zh and en when it goes live.
Still not linked (no natural sentence yet): network-effects / two-sided-platforms (why-a-few-firms-win #ch5/#ch7, draft).
**Tests.** New tests/browser.cjs (in-process server, zh 1280/390, console errors, unfilled templates, drives all six labs).
No model numbers changed; tests/models.cjs unchanged (115/115).
**Remaining.** English translation (Haiku). Independent review. Secondary-source frontier figures as listed above.

## Status 2026-12-02 (translator)
**English done.** `content.en.md` translated in full, same structure, anchors, [[refs]], {{bindings}} and placeholders as the zh.
Existing good English (front matter title and desc) kept. Chapter links use the linked pages' English titles; `why-banks-run` links
stay raw `<a>` until it is registered. `page.json`: "languages" stub flag removed; version 20261202b; provenanceNote zh/en updated
(英文稿由 Claude Haiku 5.5 翻译). REGISTRY.json already had English title/desc/tags; no change.
**Figure labels shortened** (en only, in the content.en.md diagram blocks): dg-tiers d3, d4, ar; dg-chain b3, ramp, fee;
dg-coin a2, liab, arb; dg-ecny v3–v6. Tightest en budgets (estimates): dg-ecny v6 99%, dg-chain fin2 98%; no browser render check was run.
**Checks.** `build-pages.cjs` built (11 chapters, 20 refs, 52 bound numbers); `--check` OK; tests/models.cjs 115/115 (also RAW=1);
tests/google-analytics.cjs passed. No Chinese in content.en.md, copy.en.js or figures (Script=Han scan). Browser test not run.
**Chinese prose:** no errors found. Re-derived the coverage threshold (1/d − 1), the issuer profit example ($4bn interest − $2bn channel share − $0.6bn cost = $1.4bn),
and the Tether excess and T-bill shares; all consistent with models.js. Sentences were not changed.

## Status 2026-12-02 (reviewer)
Verified-By: Claude Code (claude-opus-5-5). Scope: zh read-through, all six models against their standard results, full en vs zh
read, frontier facts as listed below, structural checks. Not a legal review.
**Models re-derived (own node script, .agent/econ-graph-r2/rev-stablecoin/):** ch3 90% band 79–127 and σ²/a² = 105/yr (a = ln 1.05);
ch5 hole V0 = 0.911, avg = cashMax = 0.917, panic V0 0.983 / unpaid 8.1%, GENIUS V0 1.014; ch6 small-swap coverage derivative
(r/M)(1 + c − 1/d) derived by hand from M' = (M + r)e^{−r/(dM)}; ch7 break-even 0.61%, peak 1/η; ch8 Monte Carlo share 18.3%,
mean €13.3k, capped €2.4k. All match bindings. tests/models.cjs derives from the model (literals only for prose amounts, each
cross-checked against FRONTIER/model). No number changed, so tests unchanged (115/115).
**Fixed (zh + en):**
- ch5: "为什么 8% 的窟窿会让价格跌 13%？图 4 给了答案" overclaimed: the model gives ~0.917, not 0.87, and the SVB 8% was stuck,
  not lost. Now says the 8% was stuck, Figure 4 gives half the answer, and the 0.87 is below even the "all 8% lost" worst case.
- ch9 prose and ch5 say.calm: "留下的人每枚仍值 1.014 美元" (a coin cannot be worth more than par) → "每枚币背后仍有 1.014 美元的资产，
  多出的部分是发行人的资本". en "a third of holders" → "30%" (preset jumpy = 0.3).
- ch8: Xinhua's wording is 从"数字现金时代"迈入"数字存款货币时代"/2.0 时代, not "现金型 1.0 / 存款货币型 2.0"; interest is on real-name
  wallet balances (Xinhua 2026-01-13, opened 2026-12-02).
- ch8: "在 2025 年以前 / Before 2025" and figure label k2 "2025 年前" were wrong (the switch was 2026-01-01) → 到 2025 年底为止 / 2026 年前.
  #e2 now matches (commercial-bank liability; interest on real-name wallets).
- ch9 table r3c (HK interest): "监管指引同样限制" → 持牌人不得付息或给类似利息的好处（营销优惠除外）. Whether this sits in the Ordinance's
  Schedule 2 or only the HKMA guideline is unconfirmed (guideline PDF could not be parsed; law-firm summaries differ), so the cell
  states the rule without naming its instrument.
- ch10 d4 Agorá: undated → prototype report 2026-05-27; real-value test July 2026, 28 institutions, ~CHF 800k; eight central banks
  (bis.org/project/agora, fetched 2026-12-02).
- ch10 d2: "国际清算银行的研究" dated: BIS WP 1270 (Ahmed & Aldasoro), published 2025-05-28 (search result listing bis.org, not fetched).
  c5: zh now has the 22 abstentions (en already had them).
- en vs zh full read: en ch1 "a promise about the layer beneath it" reversed the zh (上一层) → "above it"; en ch5 借短投短 had become
  "invest short and hold short" → "borrows short and can only invest short"; en dg-tiers d4 dropped "banks" → restored. Translator's
  shortened en figure labels (dg-chain fee, dg-ecny v3/v4) drop minor detail (审查, 计息, 备付金在央行); left as is for label width.
- Digital euro: linked to the live owner [[why-one-rate-moves-everything#ch12]] in ch8 and ch10 (zh/en). REGISTRY cbdc-design no longer
  takes central-banks-2026's aliases 央行数字货币 / 数字欧元 / central bank digital currency / digital euro (now 央行数字货币的设计,
  数字欧元持有上限, CBDC design, digital euro holding limit). "CBDC" kept (not owned by central-banks-2026).
- Footer and page.json provenanceNote: "尚未经过独立评审" → reviewed 2026-12-02; version 20261202c.
**Facts checked 2026-12-02.** Pages fetched and read: Xinhua 2026-01-13 (e-CNY 2.0: commercial-bank liability, deposit insurance,
interest on real-name wallets, 100% margin; wording fix) ✓; IMF Katz speech 2026-08-07 (>$30tn "some sources", $6.1tn cross-border, BIS
$390bn payment-related) ✓ verbatim; 12 U.S.C. 5903 on Cornell LII (reserve list incl. ≤93-day Treasuries, repo, govt MMFs; interest/yield
ban "solely in connection with the holding, use, or retention") ✓; MiCA Art. 50 on the ESMA rulebook (issuers and CASPs; time-linked
benefits count as interest) ✓; bis.org Agorá project page ✓; Wikipedia "Terra (blockchain)" (UST third-largest; Anchor 19.45%; depeg
9 May; halt 13 May; LUNA ATH $119.51; no supply figures) ✓ consistent with the text's "7–9 May" and "5 月 12 日前后" (first halt was 12 May).
Search-result summaries only (not fetched): OCC Bulletin 2026-50 (final rule 2026-10-21, effective 2027-01-18, BSA/AML separate, rewards
treatment changed); HKMA press release 2026-04-10 (HSBC, Anchorpoint = StanChart/Animoca/HKT, 36 applicants); Circle Q3 2026 ($658m,
$73.3bn avg, 3.5%); Tether Q3 2026 BDO attestation ($191.45bn / $183.5bn / $7.95bn, T-bills $122.8bn, gold $19.1bn, BTC $8.37bn);
FRBSF EL 2026-26 (2026-09-28, ~$200bn, more bills than Japan since 2023, ~$400bn by end-2030); EP plenary 2026-07-09, 416–169–22.
Not reopened: USDC/SVB ($3.3bn ≈ 8%, low ~0.87 on 2023-03-11, joint statement 2023-03-12); LUNA ~$80 early May and supply ~0.35bn →
~6.5tn; MiCA Art. 49; EO 14178 (the finisher fetched it). HK "不允许算法稳定币" is from secondary summaries.
**Checks:** build OK (11 chapters, 22 refs, 52 bound numbers); --check "outputs match the sources"; tests/models.cjs 115/115 (also RAW=1);
page.json valid, no status; tests/google-analytics.cjs passed; no Han in content.en.md / copy.en.js; tests/browser.cjs "browser smoke OK";
reviewer zh+en load on port 18937: 0 console errors, 0 unfilled templates (the one Han glyph in en is the site-wide "中" language button).
**Still for the registrar:** why-banks-run links stay raw `<a>` (#ch1, #ch4, #ch7 in ch5, zh and en); ch11 #links still says the bank-run
essay is being written. Not linked: why-a-few-firms-win (draft).
**Unchecked:** DefiLlama 2026-11-12 supply and the May 2026 peak (secondary snapshots); e-CNY usage numbers; ECB cap simulation wording;
BIS AER 2026 three-tests claim; World Bank 6.49%.

## Round 3 fact-check (2026-12-02)
Verified-By: fc-money (claude-opus-5-5).
**Verified (opened 2026-12-02):**
- DefiLlama API https://stablecoins.llama.fi/stablecoincharts/all (totalCirculatingUSD.peggedUSD): 2026-11-12 = $287.78bn (page had 286.9);
  2026 max $312.26bn on 2026-05-17 (≈312.2 on 05-12); 2026-10-07 $304.4bn; 2026-12-02 $280.6bn. Per coin (?stablecoin=1 / =2) on 2026-11-12:
  USDT $175.66bn ✓, USDC $69.90bn (page 69.88). The two "3,097 / 3,155 亿" peak reports were replaced by the DefiLlama series; the old
  "此后半年在缩小" was wrong (the total was back above $300bn in Aug–Oct).
- Tether press release 2026-10-30 (tether.io/news/tether-generates-1-5-billion-in-q3-net-operating-profit-as-reserve-buffer-doubles-to-almost-8-billion/):
  total assets $191,451,091,374, liabilities $183,496,460,904, excess $7,954,630,470, Q3 profit $1.5bn, BDO, "direct and indirect holdings of
  U.S. Treasury bills total $132.4 billion" ✓. The page had called 132.4 "国债" and 122.8 "短期国债"; per stablecoininsider's table summary
  122.84 is the direct T-bill line (132.4 ≈ bills + overnight repo). Fixed wording. Gold 19.08 / BTC 8.37 still from that summary.
- UST/LUNA: Glassnode Week On-chain 20/2022 (research.glassnode.com/the-week-onchain-week-20-2022): LUNA supply 343m → >6.53tn in a week, peg
  broke 9 May ✓. Liu–Makarov–Schoar summary (corpgov.law.harvard.edu/2023/05/22/anatomy-of-a-run-the-terra-luna-crash/): Anchor 19.5% ✓, first
  run signs 7 May 2022 ✓, LUNA $80 → ~0 ✓. Anchor share: ForkLog late Apr 2022 = 72%; GSR/VanEck/CoinDesk ≈75% (~$14bn of ~$18bn, 6 May)
  (search results; PDFs unreadable) → text now "七成到四分之三". NBER WP 31160 added to the sources paragraph.
- e-CNY: Xinhua 2026-01-13 (news.cn/fortune/20260113/f867b0a0fc02424b84916c998910aef2/c.html): "截至2025年11月末…累计处理交易34.8亿笔，
  累计交易金额16.7万亿元…个人钱包2.3亿个". **The page's "end-2025 ¥19.5tn / 3.57bn tx" could not be found anywhere and was replaced.**
  Jiangsu: Jiemian via eastmoney 2026-11-02 citing Xinhua: H1 2026 8,132万 stock, 1,231万 MAU, ~15% ✓ (date and source now in the text).
- ECB closing report on the preparation phase (ecb.europa.eu/euro/digital_euro/progress/html/ecb.deprp202510.en.html, Oct 2025): €500–€3,000,
  2,025 banks (fn 46), business-as-usual and flight-to-safety, "no significant impact on financial stability", technical response only, not
  the ECB's position; first issuance "during 2029" if the Regulation passes in 2026 ✓. Wording made precise.
- HK: Davis Polk client update (fully backed, par redemption, no interest; HKMA guideline) and HKMA guideline citing Schedule 2 §5(5)
  (search excerpt). No source found that literally says algorithmic stablecoins are banned (one Davis Polk snippet only); table cell now
  says "1 比 1 十足储备…没有储备的算法币拿不到牌照" (follows from the full-backing rule).
- World Bank RPW Q1 2025 6.49% (report issue 53, search excerpt) ✓.
**Links added:** [[why-a-few-firms-win#ch5]] and [[why-a-few-firms-win#ch7]] in the ch7 take (network effects; interest-sharing as a
two-sided-platform subsidy), zh and en. Existing [[what-sets-an-exchange-rate#ch8]] (currency board) and #ch11 confirmed; the FX page links
back to #ch4. why-banks-run links are already [[...]].
**Model/tests:** FRONTIER total 286.9 → 287.8, usdc 69.88 → 69.90, peakA/peakB → peak 312.3 (2026-05-17). Bindings: USDT share 61.2% → 61.0%.
tests/models.cjs: total literal pinned to 2,880 亿 and the date; new pins for the 3,120 亿 peak and the Tether 1,228 / 1,324 split (117/117).
page.json version 20261202r3.
**Still unverified:** Tether gold/BTC breakdown (media summary of BDO table); BIS AER 2026 three-tests and ">99% USD" (2025 AER is the
classic source); HK interest rule's instrument; FRBSF EL 2026-26, Standard Chartered, Circle Q3 figures (search summaries, unchanged);
USDC/SVB $3.3bn and 0.87 (not reopened).
