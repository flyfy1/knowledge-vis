# why-markets-go-mad (N7): 价格可以离谱多久 / How Long Can a Price Stay Wrong?

Brief: specs/essay-briefs/TASK-econ-series.md §3.11 "#### N7". Draft, template essay, university stage.

## Status 2026-12-02 (writer)

Written from scratch by Claude Code (claude-opus-5-5), 2026-12-02. Scratch: .agent/econ-graph-r2/w-n7/.

### What was built
- 12 chapters in zh (content.zh.md): ch1 price = value + gap (G recap, joint hypothesis, Blanchard–Watson as a recap of
  G #ch10 with the same r = 8 %, π = 0.9 numbers); ch2 Harrison–Kreps resale option (lab); ch3 limits to arbitrage
  (lab); ch4 short selling and squeeze (lab); ch5 information cascade (lab); ch6 prospect theory (lab); ch7 disposition
  effect and overtrading (lab); ch8 SSW laboratory market (lab); ch9 reflexivity via issuance (lab); ch10 history sorted
  by strength of evidence; ch11 frontier (已确立 / 已演示 / 争论); ch12 five questions.
- models.js (window.MadModels), 8 labs (figures/ch2–ch9-model.html), 9 inline-SVG diagrams (dg-gap, dg-resale, dg-ruin,
  dg-short, dg-cascade, dg-value, dg-odean, dg-ssw, dg-loop). dg-value and dg-ssw are drawn from models.js points
  (pasted; the test pins dg-ssw's peak point to the model); the rest are schematic.
- content.en.md is a copy of the Chinese with English front-matter title/desc and English hero heading (REGISTRY
  title.en must equal it). page.json has `"languages": {"en": "stub"}` until Haiku translates; remove it then.
- REGISTRY.json: 6 concepts (the five owned ids + one frontier). Aliases checked (squashed, exact) against
  site-registry.json and every other REGISTRY.json on 2026-12-02: 0 collisions. Deliberately avoided: bare 从众/herding
  (condorcet-jury-theorem), bare 追涨杀跌 (procyclical-leverage), AI泡沫 family (stock-market-frontier-2026),
  arbitrage/what is arbitrage (forward-price-cost-of-carry), 0DTE/散户做期权 (derivatives-frontier-2026).
  Note: 反身性 / reflexivity are put on `bubbles-limits-to-arbitrage` (ch9 is not a concept; anchor is #ch2).

### Models (all deterministic; drawn paths use a seeded generator)
- Rational bubble: growth (1+r)/(1−p) − 1, same as G #ch10.
- Harrison–Kreps: textbook two-state example (β = 0.75, Q_a, Q_b as in QuantEcon's lecture). Exact values 4/3, 11/9,
  16/11, 21/11; market 24/13, 27/13 (tests check fractions and an independent iteration). Disagreement slider is my
  own interpolation toward the groups' average matrix.
- Limits to arbitrage: driftless Brownian mispricing between 0 and m0 + d*, d* = 100/(L(1+a)); P(out) =
  sinh(k m0)/sinh(k b), k = √(2λ)/σ (λ = 0: m0/b). Lattice cross-check in tests. Stylised; S–V's own model differs.
- Squeeze: R = s + κS·min(1, R/X); own stylisation.
- Cascade: BHW with the tie rule "follow own signal when indifferent" (stated in prose); P(wrong) =
  (1−q)²/(q²+(1−q)²); DP and 40,000-run simulation agree.
- Prospect theory: TK 1992 value and weighting functions; G* solves V = 0; fourfold-pattern certainty equivalents.
- Disposition: PT investor with reference 100, ±20 % next period, equal ½ weights (no probability weighting).
- SSW: own adaptive model (fundamental + momentum traders), not SSW's; FV = 0.24(16 − t) as in the design.
- Issuance: F' = (F + kP)/(1 + k).

### Sources (opened 2026-12-02 unless noted)
- Brown, Imai, Vieider & Camerer, JEL 62(2) 485–516, June 2024: mean λ 1.955, 95 % [1.820, 2.102], 607 estimates, 150
  articles. AEA abstract page opened (aeaweb.org/articles?id=10.1257/jel.20221698).
- SEC Staff Report on Equity and Options Market Structure Conditions in Early 2021 (14 Oct 2021): PDF text read
  (extracted by a research sub-agent; I grepped the extracted text myself): GME short interest "reached 122.97%" of
  float in January 2021; "closed at a high of $347.51 per share" on 27 Jan, "more than 1,600%" above the 11 Jan close;
  "While a short squeeze did not appear to be the main driver of events"; short-covering buying "a small fraction of
  overall buy volume"; no evidence of a gamma squeeze.
- Greenwood, Shleifer & You, JFE 131(1) 2019 (NBER WP 23191 text grepped): 40 % drawdown within two years; 50 % →
  100 % industry return net of market: crash probability 20 % → 53 %; 150 %: 80 %; "Of the 15 episodes" (US).
- Henning, Ojha, Spoon, Han & Camerer, arXiv 2502.15800 (v1 18 Feb 2025, v3 11 Oct 2025), abstract opened: near
  fundamental value, "muted" bubble tendency.
- Ouyang & Sui, arXiv 2604.18373 (20 Apr 2026), abstract opened: disposition effect and extrapolation in LLM agents;
  prompt interventions amplify/suppress bubbles.
- Lamont & Thaler, JPE 111(2) 2003: 3Com ≈ $28bn vs Palm stake ≈ $50bn, stub ≈ −$22bn at the 2 Mar 2000 close (from
  search results citing NBER w8987 and a hosted copy; paper not opened). Cherkes et al. critique (Critical Finance
  Review, forthcoming): search result only.
- Via research sub-agent (secondary or abstract-level; not opened by me): Barber & Odean 2000 abstract (66,465
  households, 11.4 vs 17.9, 16.4, 75 % turnover; agent read the PDF); Odean 1998 PGR 0.148 / PLR 0.098 (secondary
  quote of Table I); TK 1992 medians (secondary); Federal Reserve History LTCM essay ($3.625bn, 14 firms, 90 %,
  23 Sep 1998); VW/Porsche 26 Oct 2008 (42.6 % + 31.5 % = 74.1 %; VW briefly most valuable 28 Oct; Bloomberg/press);
  Nikkei 38,915.87 (29 Dec 1989) and 39,098.68 (22 Feb 2024) (AP, Bloomberg); Goldgar 2007 (no bankruptcies found) and
  Garber 1989 (secondary); Frehen–Goetzmann–Rouwenhorst 2013 key finding; Odlyzko 2019 (Newton story a "folk tale" in
  its details); South Sea prices ~£128 Jan, ~£1,000 July, £124 Dec 1720 (EBSCO / UK National Archives; sources differ);
  Walasek–Mullett–Stewart 2024 λ = 1.31; Yechiam & Zeif 2025 ≈ 1.07; Gal & Rucker 2018; Dufwenberg–Lindqvist–Moore
  2005 design.

### Unverified / to check at review
- Caginalp, Porter & Smith 2001 (excess cash → bigger lab bubbles): from memory, not opened.
- Barberis & Xiong 2009 (JF 64(2)) and Stein 1996 (J Business 69(4)) citations from memory.
- SSW dividend distribution not stated in the essay (only mean 0.24 and 15 periods); "in many sessions" is
  deliberately vague (agent read 14 of 22, not opened by me).
- Odean's finding that sold winners outperform held losers next year: from memory of the paper, not re-opened.
- Anderson & Holt 1997: the essay says only that cascades formed in most possible cases, incl. some wrong ones; no %.
- LTCM "after the Russian default" narrative is general; no loss figure is stated.
- Palm "gap persisted for months" — L&T's account, not re-opened.
- Retail/0DTE figures are not restated; ch11 links a-fair-price-for-a-bet #ch10/#ch11.

### Links
- [[...]] to live pages: what-a-stock-is-worth (#ch3 #ch4 #ch8 #ch10), random-walks #ch6, how-a-crisis-spreads (#ch3
  #ch4 #ch8), how-much-risk-is-worth-taking #ch9, a-fair-price-for-a-bet (#ch9 #ch10 #ch11), bayes-updating,
  expected-value.
- For the registrar: what-a-stock-is-worth #ch10 should link here (its bubble chapter defers to N7).

### Proposed edges
- `dcf-valuation>bubbles-limits-to-arbitrage:foundation`
- `efficient-markets-random-walk>bubbles-limits-to-arbitrage:foundation`
- `gamblers-ruin-first-passage>bubbles-limits-to-arbitrage:application`
- `fire-sales-liquidity-spiral>bubbles-limits-to-arbitrage:connection`
- `bubbles-limits-to-arbitrage>short-selling-squeeze:foundation`
- `procyclical-leverage>short-selling-squeeze:connection`
- `margin-leverage-central-clearing>short-selling-squeeze:connection`
- `bayes>information-cascade-herding:foundation`
- `condorcet-jury-theorem>information-cascade-herding:connection`
- `expected-value>prospect-theory-loss-aversion:foundation`
- `prospect-theory-loss-aversion>disposition-effect-overtrading:foundation`
- `fees-compounding>disposition-effect-overtrading:connection`
- `active-management-arithmetic>disposition-effect-overtrading:connection`
- `credit-cycle-minsky>bubbles-limits-to-arbitrage:connection`
- `prospect-theory-loss-aversion>behavioural-finance-frontier-2026:application`
- `kelly-criterion>bubbles-limits-to-arbitrage:connection`

### Brief items not met, and why
- Disposition-effect replication in brokerage data (frontier "what to source"): no meta-analysis or headline 2019–2026
  study found in one search pass (only working papers: a French broker natural experiment NBER w34130, Chinese,
  Brazilian, Italian datasets; none opened). Left out of ch11; a reviewer should search again.
- Must-link pages not linked (no honest spot): `bandit-arms`, `signal-detection-theory`, `working-memory-attention`
  (memory-attention page; the brief's `memory-attention` id does not exist), `implied-volatility-smile-fat-tails`
  is linked as a-fair-price-for-a-bet #ch8 (its anchor), `network-effects-critical-mass` as why-a-few-firms-win #ch5.
- SSW: the 15 periods are confirmed (agent); the 0.24 mean dividend and hence the 3.60 start are the standard
  description of the design, not checked against the paper.
- c1 (1.31, 1.07, Gal–Rucker) and c3 (Lamont–Thaler figures, Cherkes et al.) carry an in-text "abstract / search
  only" caveat.

### Notes for the lead
- 反身性 / reflexivity and 套利的极限 / limits to arbitrage aliases sit on `bubbles-limits-to-arbitrage` (#ch2) while the
  content is in ch9 and ch3; rule if a different anchor is wanted.
- The en hero heading is English (REGISTRY title.en must equal it) and page.json sets `"languages": {"en": "stub"}`
  so the Chinese-bodied content.en.md builds; remove the field after translation.
- The fact-check sub-agent left scratch files in /tmp/agent-tasks/fc (outside the allowed dirs; not deleted).

### Checks (2026-12-02, writer)
- build: `built investment/basics/why-markets-go-mad: 322 keys/lang, 12 chapters, 28 refs, 0 backlinking pages, 9 related, 58 bound numbers`
- `--check`: `OK investment/basics/why-markets-go-mad: outputs match the sources`
- tests/models.cjs: `337/337 checks passed`
- tests/browser.cjs (PORT 18941, own server, zh 1280 + 390): `browser smoke OK`
- tests/google-analytics.cjs: passed

### Not done
- English translation (Haiku pass). Canvas overlap sweep not run. No independent review yet.

## Status 2026-12-02 (translator)

- content.en.md translated in full from content.zh.md (structure, anchors, [[refs]], {{bindings}}, figure keys and math unchanged; other-page link labels use the English titles from pages.config.js). Front-matter title/desc and hero were already English and are kept.
- Figure label dg.loop.up2 shortened to "Cheap financing" (the build flagged the old label as overflowing its figure).
- page.json: `"languages": {"en": "stub"}` removed; zh provenanceNote no longer says 英文稿待翻译; en provenanceNote updated to say the translation was by Claude Haiku 5.5.
- REGISTRY.json title.en / desc.en / tags.en were already English. No CJK found in copy.en.js, figures/, app.js, models.js or bindings.cjs. index.html contains Chinese only because it is the zh build output.
- No errors found in the Chinese prose. Chinese prose and models not changed.
- Checks: `node scripts/build-pages.cjs investment/basics/why-markets-go-mad` → `built investment/basics/why-markets-go-mad: 322 keys/lang, 12 chapters, 28 refs, 0 backlinking pages, 9 related, 58 bound numbers`; `--check` → `OK investment/basics/why-markets-go-mad: outputs match the sources`; tests/models.cjs → `337/337 checks passed`; tests/google-analytics.cjs → `GA privacy, host/frame guards, deduplication and publication coverage passed.`
- Not run: tests/browser.cjs (not in the required list; the writer's run used PORT 18941). Page is still a draft (no "status" field); the registrar must add status live.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code (claude-opus-5-5). Scope: zh read in full as a reader; en read against zh; every bound
number in ch1–ch9 and ch11 re-derived by an independent script (.agent/econ-graph-r2/rev-n7/rederive.cjs, no use of
models.js math; all match); models checked against Blanchard–Watson, Harrison–Kreps (QuantEcon two-state example:
1.33/1.22, 1.45/1.91, market 1.85/2.08), gambler's ruin (m0/b; sinh form with a Poisson convergence event, plus a
Monte Carlo), linear squeeze loop, BHW cascade (stated tie rule, (1−q)²/(q²+(1−q)²) by simulation), TK 1992
(α = β = 0.88, λ = 2.25, γ = 0.61, δ = 0.69, weighting function form), PT disposition cut-off (single crossing at 88.3),
SSW FV 0.24(16 − t), issuance arithmetic. tests/models.cjs pins model outputs and re-derives the key ones; not literals
only.

### Errors fixed
- ch10 #e4 Newton: Odlyzko 2019 says the opposite of the draft. Crossref abstract (10.1098/rsnr.2018.0018): the
  folk tale of early gains, being drawn back in and large losses "is almost certainly correct" and "probably even
  understates" his miscalculations. zh/en rewritten; no £ figure stated.
- Cherkes et al.: published, Cherkes, Jones & Spatt, Critical Finance Review 15(3) 249–270 (2026; Crossref
  10.1108/cfr-03-2024-2515), not 待刊. Their argument (abstract): lending fees, spin-off uncertainty, Palm forward
  prices from options; relation changes after 8 May 2000. The draft's "locked shares can't be added; residual not
  negative" is not in the abstract; ch10 #e1 and ch11 #c3 reworded; footer updated.
- ch3: "差距持续了几个月" (unverified) → arbitrage did not close the gap at once, per L&T.
- ch10: Japan 1989 retagged 证据中等 (the entry itself says fundamentals are disputed; the legend's 证据强 requires a
  reliable fundamental estimate) and moved below Palm so the list stays sorted; ids are now e1 Palm, e2 Japan.
- ch10 GSY: dropped "和平时差不多" (the NBER abstract says run-ups predict a "substantially heightened" crash
  probability; no baseline seen).
- ch11 #c1: Walasek et al. 1.31 now with its CI [1.10, 1.53] (abstract, IDEAS/RePEc); Yechiam–Zeif ≈ 1.07 "not
  significantly above 1.0" in symmetric, unordered designs, strong loss aversion replicates when losses are smaller than
  gains (abstract). Dropped "reanalysed Brown et al.'s data" (not in what I read). Caveat updated.
- ch2: first-read contradiction (B's buy-and-hold value is higher in the bad state, yet "A is more optimistic and
  buys"): added the explanation (A bids highest once resale counts, because it expects the turn to good sooner);
  dg-resale caption adjusted. Test pins the sentence and the model fact (pb0 > pa0, holder A).
- ch8: "nobody disagrees about the future" → everyone has the same information (subjects can and do differ in beliefs).
- en only: Figure 8 caption said "Value falls by 3.60 per period" → "starts at 3.60 and falls by 0.24"; Henning et al.
  quote "slight" → the abstract's "muted".
- REGISTRY anchors (lead's open point): one anchor per concept, so the concept is split. `bubbles-limits-to-arbitrage`
  stays at #ch2, retitled 泡沫与转售期权 / Bubbles and the resale option (bubble + resale aliases). New
  `limits-to-arbitrage` #ch3 (套利的极限, 套利限制, 为什么价格错了没人纠正 / limits to/of arbitrage). New
  `reflexivity-price-feedback` #ch9 (反身性, 索罗斯反身性, 什么是反身性 / reflexivity, Soros reflexivity, what is
  reflexivity). 8 concepts (cap 8–9). Ids and all aliases checked (squashed, exact) against site-registry.json and every
  other REGISTRY.json: 0 collisions. Both new ids are proposals for the registrar.
- Proposed edges re-pointed (replace the writer's list where they differ):
  `gamblers-ruin-first-passage>limits-to-arbitrage:application`, `fire-sales-liquidity-spiral>limits-to-arbitrage:connection`,
  `kelly-criterion>limits-to-arbitrage:connection`, `bubbles-limits-to-arbitrage>limits-to-arbitrage:foundation`,
  `limits-to-arbitrage>short-selling-squeeze:foundation` (was from bubbles-…), `credit-cycle-minsky>reflexivity-price-feedback:connection`
  (was to bubbles-…), `bubbles-limits-to-arbitrage>reflexivity-price-feedback:connection`. The dcf / efficient-markets
  foundations stay on `bubbles-limits-to-arbitrage`.

- en labels: SSW cv.y "Price (points)" → "Price", ch8 say.ok "{over} points" → "{over}" (zh is 元); ch9 say.up/down
  "Price is {r} times value" printed "2× times" (times() formatter) → "Price at {r} value".
- ch3: Palm figures now carry an in-text pointer ("figures from secondary citations; rebuttal in Chapter 11").

### Lead's rulings
- No current asset is called a bubble: ✓ (only 1720, 1637, 1989, 2000, 2008, 2021 episodes; ch11 defers the AI
  valuation debate to what-a-stock-is-worth #ch11 without a verdict; hero note and ch10 take say models give no verdict).
- Not advice: ✓ (hero note, footer; ch12 questions are framed as mechanisms, no buy/sell guidance).
- Blanchard–Watson: linked, not re-taught. ch1 is a one-paragraph recap with G's own setting (r = 8 %, survival 0.9;
  test checks G's bindings give the same 20 % / 10 years) and links G #ch10 twice; Tirole and the Nasdaq −78 % it
  points to are in G #ch10 (checked). Acceptable as a recap.
- Cross-page anchors checked for content, not only existence: why-banks-run #ch2 (leverage), a-fair-price-for-a-bet
  #ch8/#ch9/#ch10/#ch11, how-a-crisis-spreads #ch3/#ch4/#ch8, how-much-risk-is-worth-taking #ch9 (Kelly),
  why-a-few-firms-win #ch5 (network effects): all match.

### Facts spot-checked (opened by me, 2026-12-02)
- Odlyzko 2019, Notes Rec. 73(1) 29–59: Crossref abstract (error, fixed above).
- Barber & Odean 2000, JF 55(2) 773–806: Crossref abstract: 66,465 households, 1991–96, 11.4 vs 17.9, 16.4, 75 % ✓.
- Odean 1998, JF 53(5): abstract: 10,000 accounts; winners sold not "justified by subsequent portfolio performance" ✓.
  PGR 0.148 / PLR 0.098 not opened (Table I).
- LTCM, Federal Reserve History essay: 14 firms, $3.625 bn, 90 %, Fed "did not put its own funds at risk" ✓.
- Brown et al. 2024 (AEA page): JEL 62(2) 485–516, estimates "reported from 1992 to 2017" ✓.
- Walasek–Mullett–Stewart 2024 and Yechiam–Zeif 2025 (IDEAS abstracts) ✓ (wording tightened).
- Cherkes–Jones–Spatt (Crossref) — see above.
- Henning et al. arXiv 2502.15800 (v1 18 Feb 2025, v3 11 Oct 2025) and Ouyang–Sui arXiv 2604.18373 (20 Apr 2026):
  abstract pages ✓.
- Tulip: handled per Goldgar (labelled 证据弱, "远远超出了证据"); Garber/Goldgar not re-opened.

### Not checked / still open
- Lamont–Thaler $50 bn / $28 bn / −$22 bn: NBER PDF fetched but not text-readable here; now caveated in #c3 as
  secondary. Their abstract (SSRN) confirms the short-sale-constraint explanation only.
- Odean Table I values, VW/Porsche 74.1 %, Nikkei closes, South Sea prices, Gal–Rucker, Caginalp et al., SSW design
  details, Anderson–Holt, Barberis–Xiong: not re-opened (Nikkei and VW match my own knowledge).
- Disposition-effect replication in brokerage data (brief's frontier item) still absent.
- tests/browser.cjs is zh-only and writes screenshots to w-n7/shots by default: my first run (PORT 18945, no SHOT_DIR)
  overwrote the writer's screenshots there (outside my dirs; files are regenerable). Later run used SHOT_DIR=rev-n7/shots.
- The concept split changes the TASK-assigned shape (bubbles-limits-to-arbitrage now titled for ch2 only; two new
  ids): needs the lead's/registrar's ruling. The writer's edge list and "#ch2" note above are superseded by this section.
  en smoke by .agent/econ-graph-r2/rev-n7/en-smoke.cjs (own server on 18945, closed): no console errors; only CJK
  visible in en is the 中 of the language toggle.

### Checks (2026-12-02, reviewer)
- build: `built investment/basics/why-markets-go-mad: 322 keys/lang, 12 chapters, 28 refs, 0 backlinking pages, 9 related, 58 bound numbers`
- `--check`: `OK investment/basics/why-markets-go-mad: outputs match the sources`
- tests/models.cjs: `343/343 checks passed`
- tests/browser.cjs (PORT 18945): `browser smoke OK`; en smoke: `en smoke OK`
- tests/google-analytics.cjs: `GA privacy, host/frame guards, deduplication and publication coverage passed.`
- page.json valid, no "status"; REGISTRY.json valid; no CJK in copy.en.js / content.en.md.

## Round 3 fact-check (2026-12-02)
- Verified-By: fc-equity (claude-opus-5-5). Scratch, extracted texts and downloaded PDFs are in .agent/graph-r3/factcheck-r3/fc-equity/.
- Correction to the writer's notes: the Lamont–Thaler working paper is NBER w8302, not w8987.

### Verified against primary sources (opened 2026-12-02)
- **Lamont & Thaler**, NBER w8302 (https://www.nber.org/system/files/working_papers/w8302/w8302.pdf), full text, p. 5:
  - 3Com closed at $104.13 the day before.
  - Palm closed at $95.06. The ratio was 1.525, so 3Com "should have jumped to at least $145".
  - 3Com instead fell to $81.81.
  - The stub was −$63 a share, or "minus 22 billion dollars".
  - The mispricing "persisted for months" despite WSJ and NYT coverage.
  - The $50bn and $28bn figures are **not** in the paper. JPE 111(2) 227–268 is confirmed via Crossref.
- **Odean 1998**, author's PDF (https://faculty.haas.berkeley.edu/odean/papers/disposition/disposit.pdf):
  - Table I, entire year: PGR 0.148, PLR 0.098 ✓.
  - Winners sold "continue in subsequent months to outperform the losers they keep"; the following-year excess is 3.4% ✓.
- **Caginalp, Porter & Smith**:
  - 2001 abstract (OpenAlex, DOI 10.1207/s15327760jpfm0202_03): a large bubble arises with high liquidity (cash per share); median maximum deviation $7.30 vs $0.22 ✓.
  - PNAS 1998 95(2) 756–761 abstract (Crossref): more cash gives higher mean prices ✓.
- **Garber 1989**, JPE 97(3) 535–560 (JSTOR copy at ms.mcmaster.ca/~grasselli/Garber89.pdf), abstract: rare-bulb pricing is a "typical pattern"; "Only the last month…common bulb prices…remains as a potential bubble" ✓.
- **Frehen, Goetzmann & Rouwenhorst**: NBER w15332 abstract. They find little support for widespread irrational enthusiasm, link the bubble to overseas commerce and insurance, and the paper is JFE 108(3) 585–607 (Crossref) ✓.
- **Federal Reserve History LTCM essay** (https://www.federalreservehistory.org/essays/ltcm-near-failure): 23 Sep 1998, fourteen firms, $3.625bn, 90%, "did not put its own funds at risk" ✓.
- **Porsche SE press release**, 26 Oct 2008 (porsche-se.com "porsche-heads-for-domination-agreement-1"): 42.6% + 31.5% cash-settled options = 74.1% ✓.
- **Nikkei closes**: 38,915.87 (1989-12-29) and 39,098.68 (2024-02-22), via Bloomberg and wire reports in search results ✓. Not an exchange page.
- **Crossref abstracts**:
  - Dufwenberg–Lindqvist–Moore 2005, AER 95(5): a minority of experienced traders substantially abates bubbles ✓.
  - Gal & Rucker 2018, JCP 28(3) ✓.
  - Barberis & Xiong 2009, JF 64(2) 751–784: the annual model often fails to predict the effect; the realized-utility model does ✓.
  - Stein 1996, J Business 69(4) 429 ✓.
  - TK 1992, JRU 5(4) 297–323 ✓.

### Partly verified
- **TK 1992 medians**: α = β = 0.88, λ = 2.25 and the 25 graduate students are confirmed via secondary academic sources (EUR loss-aversion papers). γ 0.61 and δ 0.69 are confirmed only via a Manchester teaching text. The original paper could not be fetched (Fullerton copy 404, Springer paywall).
- **Goldgar 2007**:
  - History.com (D. Roos) summarises her as finding not "a single case of an individual who went bankrupt".
  - Reviews in History (2008) says "very few bankruptcies".
  - The prose is softened to 几乎找不到 / "almost no one".

### Changed (zh and en)
- **ch3 Palm**: now uses the paper's per-share figures, the ratio, −$63 a share and −$22bn. "Persisted for months" is restored (now sourced), and the "secondary citations" caveat is dropped.
- **ch11 #c3**: the caveat now says the figures were checked against w8302.
- **ch8**: Caginalp et al. is now cited as 1998 and 2001 ("higher prices, larger bubble"). The footer adds PNAS 95(2).
- **ch10 #e5**:
  - Adds Garber's own caveat about the last month of common bulbs.
  - Goldgar is softened.
- **ch11 #c1**: Gal & Rucker is now "checked against abstract".
- **Models and tests**:
  - models.js FACTS.palm is now {ratio 1.525, palm 95.06, com3 81.81, com3Prev 104.13, stubPerShare −63, stub −22}. It is used only by the tests.
  - tests: pins for the new literals plus the arithmetic checks 1.525 × 95.06 ≈ 145 and 81.81 − 1.525 × 95.06 ≈ −63. Pins for the zh and en Palm prose (and the absence of $50bn/500 亿), the links, and the Garber/Goldgar/Caginalp wording.
- page.json version 20261202r3.

### Links added
- ch5 take: one sentence with `[[bandit-arms#step1|…]]`. Once a cascade starts nobody explores, like the greedy strategy.
- ch10 take: one sentence with `[[signal-detection#step5|…]]`. A run-up threshold for calling a bubble is a criterion choice between misses and false alarms.
- Slugs are `bandit-arms` and `signal-detection`; `signal-detection-theory` is the concept id.
- `memory-attention` (concept working-memory-attention) is **not linked**. No sentence supports it without adding a new, unsourced claim about attention-driven trading.
- random-walks (#ch2, #ch6), what-a-stock-is-worth (#ch8 and others) and a-fair-price-for-a-bet were already linked.

### Still unverified
- TK 1992 γ/δ in the original.
- South Sea prices (already hedged in the text).
- SSW design details.
- Anderson–Holt 1997 wording.
- Henning/Ouyang are unchanged (already abstract-checked).

### Checks
- build: `built investment/basics/why-markets-go-mad: 323 keys/lang, 12 chapters, 30 refs, 2 backlinking pages, 7 related, 58 bound numbers`
- `--check`: `OK investment/basics/why-markets-go-mad: outputs match the sources`
- tests/models.cjs: `355/355 checks passed`
