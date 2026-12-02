# BRIEF · investment/portfolio/how-much-risk-is-worth-taking · 多少风险值得冒

- Author: Claude Code sub-agent (claude-opus-5-5, thinking: unavailable), 2026-11-25. Brief: Fable architect,
  `specs/essay-briefs/TASK-econ-series.md` §3 "Q2 = N1" (CAPM and factors recapped and left to G).
- New subtopic `investment/portfolio` (组合与定价 / Portfolios and Pricing) — not yet in `pages.config.js`; the registrar adds it.
- Not investment advice. Assets 甲乙丙丁 and the coin game are invented; their parameters are labelled assumptions.

## One question
分散能消掉一部分风险；消不掉的那部分，承担它能换来多少回报，一个人又该承担多少？

## Ladder (11 chapters)
1. 风险的地板: σp² = σ̄²/N + (1−1/N)ρ̄σ̄² (opens on diversification #step1/#step2).
2. 有效前沿: Merton closed form (shorts) + exact no-short solution by subset enumeration.
3. 资本市场线与夏普比率: tangency w* ∝ Σ⁻¹(μ − rf), two-fund separation.
4. 夏普比率要测多少年: Lo (2002) SE ≈ √((1+S²/2)/T); best-of-K backtests (exact normal sampling: mean normal, variance via Gamma).
5. CAPM from the tangency portfolio (recap only, identity μi − rf = βi(μT − rf) verified in-model; regression/tests/factors → G).
6. 估计误差: resample T years monthly, re-optimise; 1/N, 1/σ, GMV, "know μ" comparison.
7. 波动拖累 and leveraged ETFs: g = μ − σ²/2, gL = r + L(μ − r) − L²σ²/2, daily-step simulation.
8. 再平衡 / diversification return ½(Σwσ² − σp²), yearly rebalancing vs buy-and-hold simulation.
9. 凯利: f* = (μ − r)/σ², g(2f*) = r, mis-estimated μ, half Kelly; 60 % coin game.
10. 前沿在哪 (2026-11): factor replication (HXZ 2020, HLZ 2016, JKP 2023), inelastic markets (Gabaix–Koijen 2021) and passive share (ICI), ML (GKX 2020; KMZ 2024 vs Nagel 2025).
11. 五个问题 (checklist, not a concept).

## Frontier sources (opened 2026-11-25)
- ICI 2025 Fact Book ch.2 (https://icifactbook.org/pdf/2025-factbook-ch2.pdf): index MFs + ETFs = 51 % of long-term fund assets, year-end 2024 (read via search snippet of the PDF text; PDF itself not text-extracted). 2026 Fact Book ch.2: $19.1 trillion index fund assets year-end 2025 (search snippet).
- Hou, Xue, Zhang, RFS 33(5) 2020 (https://econpapers.repec.org/RePEc:oup:rfinst:v:33:y:2020:i:5:p:2019-2133.): 452 anomalies, 65 % fail |t|>1.96, 82 % at 2.78.
- Harvey, Liu, Zhu, RFS 29(1) 2016 (https://www.nber.org/papers/w20592): t > 3.0 hurdle.
- Jensen, Kelly, Pedersen, JF 78(5) 2023 (https://www.nber.org/papers/w28432): most factors replicate, 13 themes, 93 countries.
- Gabaix, Koijen, NBER WP 28967, June 2021 (https://www.nber.org/papers/w28967): abstract read — $1 in → ~$5 aggregate value.
- Gu, Kelly, Xiu, RFS 33(5) 2020 (econpapers abstract): trees/NNs best; common signals momentum, liquidity, volatility. Sharpe figures differ across versions → not quoted.
- Kelly, Malamud, Zhou, JF 79(1) 2024; Nagel, NBER WP 34104 (2025) (https://www.nber.org/papers/w34104) — via search summary only.
- Haghani & Dewey 2016, arXiv:1701.01427 abstract (https://arxiv.org/abs/1701.01427): ~30 % went bust. "61 participants" from search summary, not re-read in the abstract.
- DeMiguel, Garlappi, Uppal RFS 2009 abstract (econpapers): ~3,000 months for 25 assets.
- Thorp (2006) "50 % chance of halving under full Kelly": stated from the standard result (P(ever falling to fraction x) = x for full Kelly in continuous time), not re-opened.

## Status at wrap-up 2026-11-25
**Done**
- `content.zh.md`: all 11 chapters written, zh only, every prose number bound to `bindings.cjs` (89 bindings) from `models.js`.
- `models.js` (all nine models as pure functions), `bindings.cjs`, `REGISTRY.json`, `page.json` (draft, no `status`; `languages.en = stub`), `content.en.md` structural stub (tools/make-en-stub.cjs).
- `node scripts/build-pages.cjs <dir>` builds; `--check` OK. `tests/models.cjs`: 3485/3485 pass (closed forms vs brute force, tangency optimality by random search, CAPM identity, Lo SE vs simulation, drag vs simulation, Kelly vertex/2f*/half-Kelly, coin f*, every binding defined, the hard-coded law numbers).

**Missing**
- `app.js`: no interactive wiring. The nine lab partials (`figures/ch*-model.html`, `ch9-coin.html`) are placeholders with only title + "how" line; all control/readout/say strings are already in the `::: lab` blocks. Once app.js exists, add `"app.js"` to `page.json.scripts`, declare `dynamicKeys` for the `say.*` keys, and write the lab DOM.
- Diagrams: eight `::: diagram` blocks with captions/labels written, but `figures/dg-*.html` are empty shells (shape a). Needs a `tools/diagrams.cjs` generator (dg-frontier, dg-cml, dg-sml, dg-kelly are meant to be drawn from models.js).
- English translation (leave for Haiku; contract in specs/site-template.md §9).
- `tests/browser.cjs`, screenshots: not done (nothing interactive to test yet).

**Unverified**
- The ICI 51 % and $19.1 trillion figures were read from search snippets of the PDFs, not the extracted PDF text; re-check before going live.
- Thorp halving statement; "61 participants" (Haghani–Dewey).
- No independent review.

## Proposed REGISTRY concepts (7)
`mean-variance-efficient-frontier` #ch2, `sharpe-ratio-capital-market-line` #ch3, `estimation-error-portfolio` #ch6,
`volatility-drag-geometric-return` #ch7, `rebalancing-diversification-return` #ch8 (**not** on the brief's owned list —
the brief asks for rebalancing content; registrar may drop it and move its aliases to the drag node), `kelly-criterion` #ch9,
`portfolio-frontier-2026` #ch10. Aliases avoid risk-return's「平均收益不等于每年收益」and random-walks' GBM aliases.

## Proposed edges (to-end fragment is this page)
```
diversification>mean-variance-efficient-frontier:foundation
variance>mean-variance-efficient-frontier:foundation
vectors>mean-variance-efficient-frontier:connection
mean-variance-efficient-frontier>sharpe-ratio-capital-market-line:foundation
risk-return>sharpe-ratio-capital-market-line:foundation
small-sample-variability>sharpe-ratio-capital-market-line:connection
multiple-comparisons>sharpe-ratio-capital-market-line:connection
mean-variance-efficient-frontier>estimation-error-portfolio:application
small-sample-variability>estimation-error-portfolio:foundation
montecarlo>estimation-error-portfolio:connection
compound-interest>volatility-drag-geometric-return:foundation
variance>volatility-drag-geometric-return:foundation
geometric-brownian-motion>volatility-drag-geometric-return:connection
mean-vs-median-long-tail>volatility-drag-geometric-return:connection
volatility-drag-geometric-return>rebalancing-diversification-return:foundation
diversification>rebalancing-diversification-return:foundation
volatility-drag-geometric-return>kelly-criterion:foundation
expected-value>kelly-criterion:foundation
exp-log>kelly-criterion:connection
estimation-error-portfolio>kelly-criterion:connection
sharpe-ratio-capital-market-line>capm-beta:foundation        (G's node, once live)
gamblers-ruin-first-passage>kelly-criterion:connection       (J's node, once live)
```
Sibling drafts (《一只股票值多少钱》, 《随机游走与布朗运动》) are named in plain text; turn them into `[[...]]` links at registration.

## Status 2026-12-02 (writer)
Author: Claude Code sub-agent (claude-opus-5-5), round 2.

**Done**
- `app.js` wires all nine labs (ch1 floor, ch2 frontier with editable assets, ch3 CML, ch4 Sharpe noise with best-of-K,
  ch6 resampled tangency weights + Sharpe bars, ch7 leveraged paths on a log axis, ch8 rebalancing vs buy-and-hold,
  ch9 mis-estimated Kelly, ch9 coin). Lab partials `figures/ch*-model.html`, `ch9-coin.html` written (one-off
  generator in `.agent/econ-graph-r2/w-risk/make-labs.py`). Heavy sims recompute on the rAF loop, not per input event.
- `M.DEFAULTS` in `models.js` holds every lab's sizes and seeds; `bindings.cjs`, `app.js` and the tests read it, so
  the untouched labs show the prose numbers. "再抽一次" moves to the next seed.
- `tools/diagrams.cjs` (declared under `generators`) writes the eight diagrams; dg-frontier, dg-cml, dg-sml, dg-kelly,
  dg-halves are drawn from `models.js`, dg-matrix, dg-amp, dg-rebal are schematic (captions say so).
- `page.json`: `app.js` in scripts, `dynamicKeys`, `generators`, version `20261202a`, provenance rewritten; no `status`.
- `tests/models.cjs` 3572/3572 (no extra env options); adds a literal table (30 numbers written straight into the prose/captions/lab texts,
  each asserted present in the Markdown and equal to the model), ch7/ch8/ch9 claims, Kelly halving probabilities.
- `tests/browser.cjs` (minimal, 1280 + 390 zh, own server on 18914): 16/16, no console errors.

**Model and prose corrections**
- ch4: `sharpeSE` used the annual-observation form √((1+S²/2)/T) while the model samples monthly. Fixed to Lo's
  monthly form annualised, √((1+S²/(2q))/T), q = 12 (checked by 20,000-trial simulation at S = 0.5 and 2). Law
  numbers moved: −0.16…1.16 → −0.12…1.12; 113 → 101 years for SE 0.1. Formula line rewritten.
- ch8: "乙比甲多 3% 时再平衡胜出不到一半" was false in the model (62 %). Now: at 3 % buy-and-hold's median growth overtakes
  (7.38 % vs 7.30 %); at 6 % only 42 % of paths favour rebalancing (bound).
- ch9: a 12 % estimate gives 1.61 %, *below* r (f exceeds 2f*); prose said "接近无风险利率". Fixed. Thorp line made
  precise: P(ever falling to half the start) = 50 % full Kelly, 1/8 half Kelly (closed form x^(2/c−1), simulated in test).
- ch7: theory P(below start) 49 % and the default lab's simulated mean 6.35× / median 1.25× / 45 % now stated next to
  the theory values, with the sampling-error note.
- ch4: the "理论值" beside a simulated median was E[max]·SE (0.59); now the theoretical median Φ⁻¹(0.5^(1/K))·SE
  (0.58 for K = 20, 0.78 for K = 100); law reads 约 0.58. ch3 rf slider capped at 3.5 % (tangency vol 45 % at 4 %).
- Hero note now scopes "model-computed and tested" to model numbers; ch10 figures are sourced.
- Still unverified: the Thorp (2006) attribution for the halving result (math derived and simulated, paper not opened).
- Prescriptive wording softened (ch3 heading/law "该拿" → model-conditional; dg-frontier "不该选" → "被占优").

**Links**: added live refs vectors, monte-carlo, compound-interest, fees-compounding, hypothesis-testing. Draft refs
CANNOT be written yet: `build-pages --check` hard-fails on `[[what-a-stock-is-worth#ch7]]` ("unknown page"; resolver
in scripts/lib/template.cjs only knows registered pages), contrary to COMMON round 2. Registrar: convert the three
plain-text 《一只股票值多少钱》（撰写中） mentions (hero.note → what-a-stock-is-worth; ch4.p5 and ch5.p4 →
what-a-stock-is-worth#ch7) and 《随机游走与布朗运动》（撰写中） (hero.note → random-walks; ch7.p2 GBM could add random-walks#ch4).

**Left**: English (Haiku; `content.en.md` is a stub from tools/make-en-stub.cjs, which now writes a0–a3 as A–D so the
diagram label check passes); independent review; ICI / Haghani–Dewey unverified items above still stand.

## Status 2026-12-02 (translator)
Author: Claude Haiku 5.5 (claude-haiku-5-5), English translation of round 2.

**Done**
- `content.en.md` translated in full, same skeleton, keys, `{=bindings}`, `[[refs]]` and anchors as `content.zh.md`. Asset names 甲乙丙丁 are A–D (as in the stub). Sibling drafts are named by their English titles: "What a Stock Is Worth" (from its REGISTRY) and "Random Walks and Brownian Motion" (in progress); live links use the titles in pages.config.js.
- The English text states the mechanisms and the disclaimers ("not investment advice", "recommends no allocation") without adding any prescriptive wording.
- Diagrams: `tools/diagrams.cjs` has no language option. Its labels are `data-i18n` keys filled from `content.en.md`, so no regeneration was needed. Three labels were shortened to fit the build budget: dg.frontier.gmv "Min. variance", dg.sml.t "Tangency (β = 1)", dg.amp.mu "Return μ̂: big error".
- `page.json`: `"languages": {"en": "stub"}` removed; `version` 20261202b (copy.en.js changed); zh and en `provenanceNote` now say the English was translated by Claude Haiku 5.5 on 2026-12-02.
- `REGISTRY.json` title.en and desc.en were already English and match the heading and front-matter desc; left unchanged.
- Checks: `build-pages.cjs` built (362 keys/lang, 20 refs, 97 bound numbers); `--check` OK; `tests/models.cjs` 3572/3572; `tests/google-analytics.cjs` passed; `tests/browser.cjs` (zh) 16/16 on port 18927. English-mode scratch check (1280 and 390): no console errors, no overflow, no [EN pending] or leftover placeholders; the only CJK text is the "中" in the language toggle, which is site chrome.

**Chinese not changed (for the author or registrar)**
- ch10, e2: "……首次过半" (passing half for the first time). The BRIEF's ICI note does not record this claim; it is unverified. The English keeps it as written.
- Footer, 〔前沿一章的出处〕: "网址和核对范围见本页目录下的 BRIEF.md" points readers at a development file. The English repeats the reference; decide whether to keep it before publication.
- ch2 text "最稳的甲（8%）": 8% is asset A's volatility, not its return. The English says "(volatility 8%)" to make this clear; the Chinese is unchanged.
- Still open from the build lint: hero.note mentions 《随机游走与布朗运动》 without a link (registrar converts it).

**Not verified by the translator**: the English rendering of the numbers in the prose is checked only by the build (bindings) and the models test, not by a native reader; the Haghani–Dewey and Thorp attributions stay as the author flagged them.

## Status 2026-12-02 (reviewer)
Verified-By: Claude Code reviewer sub-agent (claude-opus-5-5). Scope: zh read-through; all nine models against the
standard results (Merton frontier, no-short subset solution, tangency/CML/max Sharpe, CAPM/SML identity, Lo SE in the
monthly-annualised form, drag and L× growth, ±50 %, diversification return, Kelly f*/2f*/half Kelly, fractional-Kelly
hitting probability x^(2/c−1), coin f* = p − q); ch10 sources; English against zh for meaning (laws, lead, ch9, ch10).

**Re-derived independently** (`.agent/econ-graph-r2/rev-risk/check.cjs`, simplex grid + own linear solve, not models.js):
no-short GMV 7.41 % / mean 4.51 %; 7 % target weights 18/35/33–34/14; short-allowed GMV 7.26 % with C at −8.9 %;
tangency 6.74 % / 12.42 % / SR 0.301, weights 24/33/30/14; betas 0.27/1.07/1.60/0.80; rf = 1 % → A 58 %, SR 0.51.
By hand: Lo SE 0.318 → −0.12…1.12, 101 years for SE 0.1 (monthly form √((1+S²/24)/T) is correct: per-period
√((1+s²/2)/n) with s = S/√12, n = 12T); g₃ = 0.42 %, P(below) 49 %; f* 123 %, g(12 % estimate) 1.61 %; coin g 2.01 %,
median 56, f = 0.4 → −0.24 %. All match the bindings. tests/models.cjs derives from the model (literal table is checked
against model output), no weakening.

**Sources opened** (2026-12-02)
- ICI 2025 Fact Book ch.2 PDF text (icifactbook.org): "At year-end 2024, index mutual funds and index ETFs together
  accounted for the majority (51 percent) of assets in long-term funds" ($16.2 trillion). 2024 Fact Book ch.2: 48 % at
  year-end 2023. 2026 Fact Book ch.2: $19.1 trillion and 52 % at year-end 2025. ICI does not itself say "first time";
  "首次过半" replaced by the 48 % → 51 % comparison, 52 % added.
- Haghani & Dewey, arXiv:1701.01427 abstract: 61 participants, $25, 60 % heads, 30 minutes, about 30 % went bust. Verified.
- Thorp 2006 (Handbook of Asset and Liability Management, ch. 9; gwern.net PDF) §3.2 "The probability of ever being
  reduced to a fraction x": Prob = x^(2m/s²), and = x for Kelly f*. Verified; prose now cites §3.2.
- HXZ 2020 (econpapers abstract): 452, 65 %, 2.78 → 82 %, microcaps "mitigated via NYSE breakpoints and value-weighted
  returns" (prose said "removed"; fixed). Gabaix–Koijen w28967: $1 → ~$5, June 2021. JKP w28432: 93 countries, 13 themes.
  Nagel w34104 (Aug 2025): on reversal data the method builds the same strategy, which performs poorly (added).

**Fixed**: ch10 e2 (ICI), e6 "51 %", e3 microcaps, e8 Nagel; footer reference to BRIEF.md removed (zh/en); ch2 "最稳的甲（8%）"
→ "波动最小的甲（波动 8%）" (test literal updated); en law/lead ch9 "twice" → "more than twice" (zh says 超过); random-walks
is now live → hero.note [[random-walks]] and ch7.p2 [[random-walks#ch4]] (zh/en); provenanceNote no longer says
"not yet reviewed"; version 20261202c.

**Checks**: build OK (22 refs, 97 bound numbers); --check "outputs match the sources"; models 3572/3572;
browser.cjs 16/16 (port 18929); scratch zh+en smoke: 0 console errors, no CJK or placeholders in en; GA test passed;
page.json has no "status".

**For the registrar**: still plain text, convert at registration: 《一只股票值多少钱》（撰写中） / "What a Stock Is Worth"
(in progress) in hero.note → what-a-stock-is-worth, ch4.p5 and ch5.p4 → what-a-stock-is-worth#ch7. Optional:
ch9 Thorp halving could link random-walks#ch6 (gambler's ruin).

**Not checked**: DeMiguel–Garlappi–Uppal, Chopra–Ziemba, Michaud, Booth–Fama, Bailey–López de Prado and HLZ were not
re-opened (standard, low-risk attributions); en read in full only for laws, lead, ch9, ch10.

## Round 3 fact-check (2026-12-02)

Verified-By: fc-planning (claude-opus-5-5).

**State found.** The BRIEF's known gaps were mostly closed already: "首次过半" had been replaced by 48 % → 51 % (+52 %),
Thorp §3.2 and Haghani–Dewey verified by the reviewer, and the registrar had converted every 《一只股票值多少钱》 /
《随机游走与布朗运动》 mention into [[what-a-stock-is-worth…]] / [[random-walks…]] refs (anchors ch7, ch4 exist).

**Re-verified (2026-12-02).**
- Haghani & Dewey, arXiv:1701.01427 abstract (arxiv.org/abs/1701.01427): 61 subjects, $25, 60 % heads, 30 minutes, "About 30% of the subjects actually went bust"; paper dated 19 Oct 2016 (SSRN 2856963). Matches.
- ICI 2026 Fact Book ch.2: $19.1 trillion and 52 % at year-end 2025 (2026 edition released 27 Apr 2026, ici.org news release). The PDF's text layer could not be extracted here; figures rest on search excerpts of the ch.2 PDF plus the reviewer's opening of it. 51 % (2024) / 48 % (2023) per reviewer.
- Harvey, Liu, Zhu (nber.org/papers/w20592): "t-ratio greater than 3.0"; "most claimed research findings in financial economics are likely false". Matches #e4.
- DeMiguel, Garlappi, Uppal RFS 22(5) 2009 (econpapers abstract): 14 models, seven datasets, none consistently better than 1/N; "around 3000 months for a portfolio with 25 assets". Matches ch6.
- Nagel, NBER w34104 (Aug 2025): with P ≫ T the forecast becomes a weighted average of past returns → "volatility-timed momentum strategy"; on reversal data "still constructs the same … strategy, which then performs poorly". Matches #e8.
- Kelly, Malamud, Zhou, JF 79(1) 459–503, 2024 (econpapers): citation confirmed.

**Changed (zh + en).** Scope fix: #e6 "被动投资份额（已经过半）" and #o2 "被动投资过半之后" (en o2 said "exceeds half
the market") now say more than half of *US long-term fund assets*, which is what ICI measures. No other factual errors.
Links added (must-link ids from TASK §3 Q2 = N1 that went live): #e2 → [[what-a-stock-is-worth#ch9]] (index funds);
ch9 Thorp halving → [[random-walks#ch6]] (first-passage with drift); lead-in risk premium → [[what-a-stock-is-worth#ch6]]
(equity-risk-premium) and [[what-the-yield-curve-says#ch5]] (term premium); ch7 leveraged ETFs →
[[a-fair-price-for-a-bet#ch9]] (margin and clearing). page.json version 20261202r3.

**Still unverified.** Chopra–Ziemba 1993, Michaud 1989, Booth–Fama 1992, Bailey–López de Prado 2014 not re-opened
(standard citations, no numbers quoted beyond the qualitative claims). GKX 2020 not re-opened this round.

**Checks (2026-12-02, fc-planning).**
- build: `built investment/portfolio/how-much-risk-is-worth-taking: 367 keys/lang, 11 chapters, 31 refs, 4 backlinking pages, 8 related, 97 bound numbers`
- `--check`: `OK investment/portfolio/how-much-risk-is-worth-taking: outputs match the sources`
- `node …/tests/models.cjs`: `3572/3572 checks passed`
- `node tests/google-analytics.cjs`: passed.
