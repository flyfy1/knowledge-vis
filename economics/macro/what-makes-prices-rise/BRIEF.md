# BRIEF: 物价为什么会涨，又为什么会跌 / What Makes Prices Rise, and Fall

- Built-By: Claude Code sub-agent (claude-opus-5-5, thinking: unavailable); essay writer, econ knowledge-graph round 2026-11-25
- Verified-By: self-check only (tests/models.cjs, build-pages --check); independent review pending
- Path: economics/macro/what-makes-prices-rise/ (template essay, draft: page.json has no "status")

## The one question

整体物价往上走或往下走，到底是什么在推？Each chapter adds one rung: money and velocity → demand vs supply shocks →
Phillips curve and expectations → anchoring → wage–price conflict → fiscal side and seigniorage → debt deflation →
Japan and China → hyperinflation → frontier (2021–2026 decompositions) → five questions.

Ownership (TASK-econ-series.md §4.K): MV = PY (`quantity-theory-inflation`, where-money-comes-from #ch4), the NK
Phillips curve (`new-keynesian-model`, why-one-rate #ch7) and all measurement are linked, not re-taught and not in
`concepts`. ch1 goes past where-money #ch4 by putting FRED data into the identity (velocity 2008–14 vs 2020–23).

## Chapters, models, limits

| ch | law (short) | model / figure | limit stated in the page |
| --- | --- | --- | --- |
| 1 | money × velocity = prices × output; velocity can absorb money | FRED decomposition of M·V = P·Y over any window, with "velocity constant" counterfactual; velocity chart; dg-mv | annual averages, P = GDP deflator, V is derived, 2026 excluded |
| 2 | demand: P and Y together; supply: apart | log-linear AD/AS with adaptive pe, 4 shocks, SRAS slope, demand-policy share; dg-adas | no wages/rates/FX; shock sizes illustrative |
| 3 | Phillips curve shifts with expectations, flattened | real scatter u vs CPI 1960–2025 by era with OLS slope; π = πe − β(u−u*) + s with πe = θπ* + (1−θ)π₋₁; dg-pc | u* = 5, β = 0.5 fixed |
| 4 | expectations anchored vs loose | CPI vs Michigan 1-yr vs Cleveland Fed 10-yr, 1978–2025; reuses ch3 model (disinflation mode, sacrifice ratio) | surveys/model estimates are proxies; annual averages |
| 5 | wages chasing an energy shock prolong inflation, cannot restore real wages | conflict model after Lorenzoni–Werning (p = w + c·x, Δw = πe + χ·a·c·x₋₁); dg-sp | no unemployment term; fixed markup |
| 6 | spending vs printing; seigniorage has a ceiling | Cagan money demand + adaptive expectations, Laffer curve and monthly path | no growth, banks, currency substitution; k, α illustrative |
| 7 | deflation makes fixed debt heavier; Fisher loop | debt/income calculator b' = (b(1+i) − σ)/((1+g)(1+π)), optional Fisher feedback φ = 0.1; dg-fi | no banks; feedback strength illustrative |
| 8 | low inflation from weak demand and/or cheap supply | WB CPI chart US/JP/CN 1990–2025; reuses ch2 model (China preset); dg-cn bars pinned to NBS Oct 2026 | WB vs NBS figures differ slightly; no verdict on causes |
| 9 | hyperinflation = printing as the only tax | reuses ch6 model; dg-hy | peak figures only as orders of magnitude |
| 10 | frontier, tagged 已确立 / 已演示 / 某方声称 | lists | — |
| 11 | five questions | — | — |

Closed forms pinned in tests/models.cjs: identity in product form; AD/AS year-1 formulas and accommodation ratchet ΣU;
accelerationist +β·gap/yr and steady state π* + β·gap/θ; adaptive sacrifice = drop/β; real wage −c·X independent of a;
seigniorage max 12k/(αe) at π = 1/α (brute-force checked) and convergence to the low root; debt loop recomputed
independently; slopes recomputed by independent OLS; 41 months Oct 2022–Feb 2026; dg-cn bar widths = 5.5 × value.

## Data and sources

- FRED CSV downloads 2026-11-25 (script and raw files: /tmp/agent-tasks/econ-graph/prices/build_data.py, raw_*.csv;
  data.js is generated, do not edit): M2SL, GDP, GDPC1, BOGMBASE, CPIAUCSL, UNRATE, MICH, EXPINF10YR, CPIAUCNS, GDPA,
  GDPCA, FPCPITOTLZGJPN, FPCPITOTLZGCHN, NROU (CBO 2026 ≈ 4.39). 2025 CPI and UNRATE lack October 2025 (no BLS release
  after the shutdown): 11-month averages. EXPINF10YR 2026-11 = 2.67 (FACTS.exp10Nov26).
- NBS China: 2025 full year CPI 0.0%, PPI −2.6% (released 2026-01-09; gov.cn / stats.gov.cn); 2023 CPI 0.2 / PPI −3.0,
  2024 CPI 0.2 / PPI −2.2 (NBS annual releases, from memory of the releases, cross-checked against the 2025 release's
  comparison of −2.2 for 2024; 2023 −3.0 not re-opened). Oct 2026: CPI +0.7, core 0.8, PPI +5.7, mining +27.9, raw
  materials +11.6, processing +3.5, consumer goods −0.1 (https://www.stats.gov.cn/english/PressRelease/202611/t20261111_1965806.html,
  read 2026-11-25). PPI turned positive in March 2026 (+0.5%), ending 41 months of decline (jiemian, actionforex, SCMP
  2026-04-10 reports; not re-read at NBS).
- Brent ≈ $126.41 intraday 2026-04-30 (Euronews 2026-04-30).
- US CPI Oct 2026 4.08% / core 2.87% and the 2026 central-bank moves: taken from the live sibling pages
  how-an-economy-is-measured (data.js usLatest) and why-one-rate-moves-everything ch12; not re-verified here.
- Tariffs: FEDS Notes 2026-04-08 (core goods PCE +3.1%, core PCE +0.8%) taken from who-pays-a-tariff bindings.
- Shapiro, FRBSF Economic Letter 2022-15 (supply a little more than half, demand about a third of the 4.8 pp PCE gap;
  core 3.3 pp, ~45% each): from search snippets of the letter, page not opened.
- Jordà, Liu, Nechio, Rivera-Reyes, FRBSF EL 2022-07 (≈3 pp by end-2021): search summary of the letter.
- Bernanke & Blanchard, AEJ: Macro 17(3) 2025 / Brookings WP 2023: abstract-level findings, V/U 1.0 → 1.9.
- Alvarez et al., IMF WP/22/221, Economica 2024: 79 episodes, 22 similar (from a 2023 RBA-conference presentation and
  VoxEU column, not the final paper).
- Hyperinflation: Cagan 50%/month; Rentenmark 1 = 10^12 marks (Nov 1923); Hungary ~15 h doubling (Wikipedia, sections
  disagree 15.3/15.6 h); Zimbabwe 24.7 h doubling (Hanke & Kwok 2009 via Cato search snippet). Peak monthly rates for
  Germany were contradictory across sources and are deliberately not stated.
- Literature named from general knowledge, not re-opened: Phillips 1958, Samuelson–Solow 1960, Phelps 1967, Friedman
  1968, Fisher 1933, Cagan 1956 (α range 2–9 per month quoted as approximate), Sargent–Wallace 1981, Sargent 1982,
  Clarida–Galí–Gertler 2000, McLeay–Tenreyro 2019, Hazell et al. 2022, Benigno–Eggertsson 2023, Lorenzoni–Werning
  2023, Koo, Krugman 1998, Bernanke 2000; Fed IORB from Oct 2008; BoJ 2% target Jan 2013, QQE Apr 2013; BIS AER 2026
  (as cited on why-one-rate ch12).

## Status at wrap-up 2026-11-25

- Done: content.zh.md (11 chapters, 6 models + 3 data charts, 7 diagrams), models.js, data.js, app.js, figures,
  page.css, bindings.cjs (115 bound numbers), REGISTRY.json (7 concepts), tests/models.cjs (193/193 pass),
  `node scripts/build-pages.cjs <dir>` and `--check <dir>` pass (warnings: draft; en stub; raw links to the unregistered
  drafts can-a-country-go-bankrupt #ch4/#ch8, who-pays-a-tariff #ch9, what-the-yield-curve-says).
- English: content.en.md is a structural stub (zh text with English title/desc), `"languages": {"en": "stub"}`. Needs a
  Haiku translation pass (give it --print-budgets for diagram labels; all labels currently ≤ 45% of room).
- Not done / not verified: no browser test written or run, no screenshot, no console-error check, no canvas sweep;
  diagrams never looked at rendered (dg-adas label placement especially unchecked); no independent review.
- Links to add at registration: switch the raw links to [[slug#chN]] once the three drafts are live; `trilemma-exchange-rate-regimes`
  (must-link list) has no page yet and is not linked; the yield-curve page has no breakeven chapter yet, so ch4 links its root.
- Concepts (REGISTRY): aggregate-demand-supply-shocks #ch2, phillips-curve-slope-evidence #ch3,
  inflation-expectations-anchoring #ch4, wage-price-spiral-disinflation #ch5, deflation-debt-deflation #ch7,
  hyperinflation-seigniorage #ch9, inflation-decomposition-2021-2026 #ch10.
- Proposed edges (from TASK §4.K, all supported by links in the prose):
  quantity-theory-inflation>aggregate-demand-supply-shocks:foundation; supply-demand>aggregate-demand-supply-shocks:connection;
  business-cycle-sahm-potential>aggregate-demand-supply-shocks:foundation; new-keynesian-model>inflation-expectations-anchoring:foundation;
  new-keynesian-model>phillips-curve-slope-evidence:foundation; labour-u3-u6-beveridge-okun>phillips-curve-slope-evidence:foundation;
  inflation-expectations-anchoring>wage-price-spiral-disinflation:foundation; inflation-winners-losers>deflation-debt-deflation:foundation;
  zero-lower-bound-qe>deflation-debt-deflation:connection; quantity-theory-inflation>hyperinflation-seigniorage:foundation;
  inflation-expectations-anchoring>hyperinflation-seigniorage:foundation; plus internal
  aggregate-demand-supply-shocks>inflation-decomposition-2021-2026:foundation and phillips-curve-slope-evidence>inflation-expectations-anchoring:foundation.

## Status 2026-12-02 (finisher)

- Built-By (this pass): Claude Code sub-agent (claude-opus-5-5), finisher, econ graph round 2.
- First browser run: no JS errors, all 9 labs draw (canvas non-blank), all readouts / live sentences / i18n keys
  filled, no horizontal overflow at 1280 or 390 (zh). Screenshots of every lab and diagram are written at both widths
  (.agent/econ-graph-r2/fin-prices/shots/); viewed: all 9 labs and all 7 diagrams at 1280, plus ch1 lab, dg-adas,
  dg-cn, dg-pc at 390. Nothing was broken in code.
  - Reader-facing text pointed to BRIEF.md three times (ch9 peak figures, ch10 intro, footer literature line);
    those pointers are removed (sources are in the footer).
- Fixed / changed:
  - Each figures/ch*.html lab now has `id="lab-<name>"` (sibling convention; lets tests and deep links target labs).
  - dg-adas: the demand-shock arrow now runs horizontally from the old to the new AD line (it stopped short before);
    the 总需求 label no longer sits on the line end.
  - ch4.p (breakeven): raw link to the yield-curve page root → `[[what-the-yield-curve-says#ch12|…第 12 章]]` (that
    page is live; its ch12 #e3b has the breakeven/TIPS decomposition).
  - ch2 limit (take): one added sentence on imported inflation via the exchange rate, raw-linking
    what-sets-an-exchange-rate #ch7 (`trilemma-exchange-rate-regimes`, a must-link: fixed rate, own interest rate,
    free capital flows). All prose edits are mirrored in content.en.md (still a zh copy) for parity.
  - New tests/browser.cjs (in-process static server, zh at 1280/390, console errors, overflow, blank canvases, empty
    readouts, unfilled i18n, one control per model changes its sentence, screenshots to SHOT_DIR).
- Still raw `<a>` links to unregistered drafts (scripts/lib/template.cjs resolveRef throws `unknown page` for any slug
  not in the site registry, no draft path; sibling drafts do the same; registrar converts to [[refs]] once live): can-a-country-go-bankrupt #ch8 (ch6.p1) and #ch4 (ch6.p4), who-pays-a-tariff #ch9 (ch10.e7),
  what-sets-an-exchange-rate #ch7 (ch2.limit).
- No model number touched; models.cjs unchanged (193/193).
- Checks: build-pages --check "OK … outputs match the sources"; models "193/193 checks passed"; browser
  "browser smoke OK"; GA "GA privacy, host/frame guards, deduplication and publication coverage passed."; page.json
  valid, no "status".
- Remaining: English translation (content.en.md is still the zh copy; languages.en = "stub"); independent review;
  minor cosmetic nits left: dashed new-AD line in dg-adas has no label; ch6 lower chart's "月 →" axis label touches
  the curve at the right edge; all diagrams reuse `<marker id="ar">` (duplicate ids, identical markers, harmless).

## Status 2026-12-02 (translator)

- Built-By: Claude Code sub-agent (claude-haiku-5-5), English translator, econ graph round 2.
- content.en.md translated in full from content.zh.md (same structure, anchors, [[refs]], {=bindings}, figure keys).
  Ref labels now English titles from pages.config.js (How an Economy Is Measured, Where Money Comes From, Why One
  Central-Bank Rate Moves the Price of Everything, What the Yield Curve Says) and the English titles of the three
  unregistered drafts (Can a Country Go Bankrupt?, Who Pays a Tariff, What Sets an Exchange Rate). Raw links kept as in zh.
- Figure captions and labels shortened where the English overflowed (dg-mv v2/n2, dg-adas ad/as2, dg-fi n2/n3).
  Diagram labels live in content (no language-keyed figure files); data.js has no Chinese display strings.
- page.json: `"languages": {"en": "stub"}` removed. No provenanceNote in page.json, so nothing to change there.
  REGISTRY.json title.en / desc.en were already English and are unchanged.
- Checks: build-pages "built ... 411 keys/lang, 11 chapters, 23 refs, ... 115 bound numbers"; `--check`
  "OK economics/macro/what-makes-prices-rise: outputs match the sources"; tests/models.cjs "193/193 checks passed";
  tests/google-analytics.cjs "GA privacy, host/frame guards, deduplication and publication coverage passed."
  English-mode browser smoke (scratch script, not in repo): no console errors, no overflow at 1280 or 390,
  no CJK in visible text except the language-toggle "中".
- Review fixes in the same pass: tags use the site's wording (Established / Demonstrated / Claimed by one side);
  ch1 "实际" is "actual" (not "real"); live sentences use the signed values the app passes (no verb before {v}, {m}, {p});
  "年代" is "era"; ch10 extra clause removed; the mortgage refs use the page's title "Where Does Your Mortgage Payment Actually Go?".
  Rendered English live sentences were printed and read (ch1 presets, one of each other model); the ch1 and ch6
  English canvases at 390 were viewed. The ch6 "Month →" axis label still touches the curve (known nit).
- Chinese left: copy.en.js has none. The only CJK in the page is the toggle label and the zh copy inside tests.
- Possible errors in the Chinese (not changed; translated as written):
  - ch3 slope paragraph: "1984–2019 年：失业率从 4% 到 10% 都有". The data.js annual unemployment for 1984–2019 runs
    from 3.7% (2019) to 9.6% (2010), so 10% is not reached. Consider "4% 到近 10%".
  - ch3 note: "通胀几乎都在 0 到 5% 之间". 1990 CPI is about 5.4%; "几乎" covers it, but it is close to the edge.
  - ch10 e9: the Fed's September 2026 hike and the ECB/BoE/BoJ 2026 hikes are stated without a source link;
    not re-verified in this pass.
- Still raw `<a>` links to unregistered drafts (what-sets-an-exchange-rate #ch7, can-a-country-go-bankrupt #ch4 and #ch8,
  who-pays-a-tariff #ch9); the registrar converts them to [[refs]] once they are live, as in the English file.

## Status 2026-12-02 (reviewer)

- Verified-By: Claude Code sub-agent (claude-opus-5-5), independent reviewer, econ graph round 2. Scope: full zh read;
  all six models re-derived by an independent script (.agent/econ-graph-r2/rev-prices/rederive.py: AD-AS year-1 and
  accommodation ratchet, China preset, accelerationist path and anchored steady state, adaptive sacrifice ratio 1/β,
  θ = 0.6 disinflation, seigniorage ceiling by brute force and low root, real wage −c·X, spiral steady state, debt
  loop and real rate) and checked against the standard results (quantity identity, AD-AS demand/supply signs,
  expectations-augmented PC and accelerationism, anchoring lowers the sacrifice ratio, Cagan/Sargent–Wallace two
  roots with αβ < 1 on the whole slider, Fisher debt deflation); tests/models.cjs reviewed (derives, then pins);
  en against zh for the chapters' prose paragraphs and the frontier list; alias collisions against site-registry.json.
- Facts opened at the source: FOMC statements 2026-09-16 (raise 25 bp to 3.75–4%) and 2026-10-28 (hold);
  ECB 2026-09-10 (raise 25 bp, DFR 2.50%); NBS PPI release (t20261111_1965806: PPI 5.7, mining 27.9, raw 11.6,
  processing 3.5, consumer goods −0.1; page timestamp 2026-11-10); China Oct 2026 CPI 0.7 / core 0.8 via People's Daily
  2026-11-09 and SMM; Shapiro FRBSF EL 2022-15 (gap 4.8: supply 52%, demand 29%, ambiguous 19%; core 3.3: 45/45);
  Jordà et al. FRBSF EL 2022-07 (2022-03-28, ≈3 pp by end-2021); FEDS Note 2026-04-08 Minton–Ray–Somale (3.1 / 0.8);
  Brent 126.41 intraday 2026-04-30 (Reuters via search, Euronews); Bernanke–Blanchard AEJ: Macro 17(3) 2025 pp. 1–35
  (abstract); V/U from FRED JTSJOL/UNEMPLOY (Apr 2021 0.96, Apr 2022 1.98).
- Fixed:
  - ch3.d.say.e84 "失业率从 4% 到 10%" → "从不到 4% 到接近 10%" (data 3.7–9.6); new test pins the range and wording.
  - ch10.e2 V/U "一年后的 1.9" → "约 2.0" with the JOLTS source (current vintage 1.98).
  - ch10.e3 Shapiro demand share "约三分之一" → "约三成" (letter: 29%).
  - ch10.e9 Fed: exact dates, range 3.75–4% and the 28 Oct hold, sourced to the FOMC statements.
  - hero: "2020 到 2022 年，钱多了不到一半" → "2019 到 2022 年，M2 多了不到一半" (annual M2 +45%; 2020→2022 was +22%).
  - ch1 link to where-money #ch4 is now `[[concept:quantity-theory-inflation|…]]` (supports the proposed edge).
  - REGISTRY aliases removed (collide with live concepts, per alias-rulings "Other collisions"): 滞胀, stagflation,
    what causes inflation, does printing money cause inflation (quantity-theory-inflation); 菲利普斯曲线, phillips curve,
    供给冲击, supply shock, sacrifice ratio (new-keynesian-model). Re-check: 0 collisions.
  - English: ch4 tag "one side claims" → "Claimed by one side"; ch6 "(more than ten times a year)" → "(prices rising
    more than tenfold a year)"; all zh edits mirrored.
- Not changed, for the lead/registrar: page.json and REGISTRY tags still carry 菲利普斯曲线 / Phillips Curve (a tag,
  not an alias; drop it if tags feed search). ECB verified; BoE and BoJ 2026 hikes rest on why-one-rate ch12 (BoJ
  statement PDF not read there either). Unregistered drafts still linked raw: what-sets-an-exchange-rate #ch7,
  can-a-country-go-bankrupt #ch4/#ch8, who-pays-a-tariff #ch9. Footer "2026-11-09" date for the NBS release covers
  CPI (Nov 9); the PPI page shows Nov 10. Not opened: Hazell et al., Benigno–Eggertsson, Alvarez et al., Lorenzoni–Werning,
  Hanke–Kwok, BIS AER 2026.
- Checks: build-pages --check "OK economics/macro/what-makes-prices-rise: outputs match the sources" (4 raw-link
  warnings + draft warning); models "195/195 checks passed"; browser "browser smoke OK"; zh+en smoke on port 18926
  (scratch en-smoke.cjs, own server closed): 0 console errors, en has no CJK except the 中 toggle; GA "GA privacy,
  host/frame guards, deduplication and publication coverage passed."; page.json valid, no "status".

## Round 3 fact-check (2026-12-02)

- By: Claude Code sub-agent (claude-opus-5-5), round 3 gap closer.
- Links: the four former raw links (what-sets-an-exchange-rate #ch7, can-a-country-go-bankrupt #ch4/#ch8,
  who-pays-a-tariff #ch9) were already `[[...]]` refs in zh and en; all four pages are live and the anchors exist in
  site-registry.json. Every §4.K must-link is now present (concept refs or page#anchor refs). No link added this pass.
- Verified:
  - **Error found and fixed: US CPI "October 2026 y/y 4.08%, core 2.87%".** BLS did not publish 12-month changes for
    October 2026 (no October 2025 index after the shutdown):
    https://www.bls.gov/cpi/notices/2026/12m-changes-202610.htm . The 4.08 / 2.87 equal October 2026 over
    **September 2025** (a 13-month change) in FRED CPIAUCSL/CPILFESL (337.476/324.245, 339.900/330.418). Replaced with
    the official September 2026 figures, 3.7% / core 2.6% (BLS release; FRED gives 3.72 / 2.57), plus a clause that
    the October 12-month change was not published. models.js FACTS `us2610` → `us2609`, bindings `ch10.us/usCore`.
    **The live sibling how-an-economy-is-measured (data.js usLatest cpiYY 4.08 / coreCpiYY 2.87, labelled 2026-10)
    carries the same error; not my page, flagged for its owner.**
  - China PPI turned positive in March 2026, +0.5%, first rise after 41 months of decline (NBS interpretation,
    https://www.stats.gov.cn/sj/sjjd/202604/t20260410_1963265.html). Correct as written.
  - China Oct 2026 CPI 0.7, core 0.8, PPI 5.7, released 2026-11-09 (https://www.stats.gov.cn/sj/zxfbhjd/202611/t20261109_1965795.html);
    footer date 2026-11-09 is right (the 11-11 English page is the translation).
  - China 2023 PPI −3.0: consistent with the NBS 2024 interpretation ("降幅比上年收窄 0.8 个百分点" from −2.2), via
    Xinhua https://www.news.cn/fortune/20250109/ade0986c267345009b9dadd89dc6e2e3/c.html .
  - Hungary July 1946, doubling ~15 h: Hanke–Krus table (2013, amended 2020): 4.19×10^16 % monthly, 207 % daily,
    15.0 hours (table reproduced in Hanke–Krus World Economics appendix; cato.org PDFs return 403). The 15.3/15.6 variants
    are not in the table; "about 15 hours" stands.
  - Zimbabwe mid-November 2008, 24.7 h doubling: Hanke–Bostrom (2017, JHU IAE), citing Hanke & Kwok (2009):
    https://sites.krieger.jhu.edu/iae/files/2018/07/Zimbabwe-Hyperinflates-Again-Hanke-Bostrom-.pdf (peak 14 Nov 2008).
  - Alvarez et al.: 79 episodes (working paper, https://www.imf.org/en/Publications/WP/Issues/2022/11/11/Wage-Price-Spirals-What-is-the-Historical-Evidence-525073
    and RBA 2023 conference paper); 22 similar episodes from the authors' VoxEU column
    https://cepr.org/voxeu/columns/wage-price-spirals-historical-evidence . Outcome wording matches the IMF summary.
  - BoE raised Bank Rate 3.75 → 4% on 5 Nov 2026 (first since Aug 2023; BoE Nov 2026 Monetary Policy Summary,
    https://www.bankofengland.co.uk/-/media/boe/files/monetary-policy-summary-and-minutes/2026/monetary-policy-summary-and-minutes-november-2026.pdf, via search);
    BoJ raised 0.75 → 1% on 16 Jun and → 1.25% on 18 Sep 2026 (news reports; boj.or.jp statements not opened).
    ch10.e9 now names the months for ECB / BoE / BoJ (zh + en).
  - BIS AER 2026 (https://www.bis.org/publ/arpdf/ar2026e.pdf, via search excerpts): "rising energy prices once again
    pushed inflation well above central banks' targets, echoing the post-Covid-19 inflation surge"; de-anchoring risk in
    a world of more frequent supply shocks. Matches e10. Note: BIS gives Brent's early peak as $120 intraday within two
    weeks of the conflict; the page's 126 (30 Apr 2026, Euronews/Reuters) is a later intraday high, not contradicted.
- Changed: models.js, bindings.cjs, content.zh.md, content.en.md (e8 US CPI; e9 months), rebuilt copy.*.js.
- Still unverified: BoJ statements at boj.or.jp and the BoE PDF itself (search excerpts only); Brent 126.41 primary
  tick data; Hazell et al., Benigno–Eggertsson, Lorenzoni–Werning, Cagan α range (classic citations not reopened).
- Checks: build "built economics/macro/what-makes-prices-rise: 416 keys/lang, 11 chapters, 27 refs, 3 backlinking pages,
  6 related, 115 bound numbers"; `--check` "OK … outputs match the sources"; tests/models.cjs "195/195 checks passed".
