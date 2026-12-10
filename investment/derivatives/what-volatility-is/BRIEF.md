# BRIEF: 波动率是什么，能不能拿来交易 / What Volatility Is, and Whether It Can Be Traded

Slug `what-volatility-is`, directory `investment/derivatives/what-volatility-is/`. Brief: `specs/gap-directions-261210.md`
I1 (adapted, see below). Chinese first (`content.zh.md`, 29,973 characters by `wc -m`), English written as its own essay
from the same skeleton (`content.en.md`, about 11,800 words). Writer: Claude Code (claude-opus-5-5), 2026-12-10. Reader:
a retail investor who sells covered calls / cash-secured puts or turns the Wheel.

Owner rule for this round (2026-12-10): output first, no deep research. Written from the writer's own knowledge; every
model number is computed by `models.js` (formulas and simulations with fixed seeds) and pinned by `tests/models.cjs`
(374 checks); outside facts were not reopened while writing (see "Claims written from memory"). A Fable reviewer checks
afterwards. Mechanisms only, not investment advice (said in the note and the footer).

## Chapters, labs, diagrams

| # | Chapter | Lab | Diagram |
|---|---|---|---|
| 1 | 怎么量波动 (close-to-close vs Parkinson, sample error) | ch1-model: true σ, window n, overnight share, new path → rolling HV and range estimates, their spread vs 1/√(2(n−1)) | dg-range (one simulated day) |
| 2 | 平方根法则 (IV/16, variance ratio, three limits) | — (reuses ch1's model and links random-walks ch5's variance-ratio lab) | dg-sqrt (variance ratio, exact) |
| 3 | 波动扎堆与肥尾 (GARCH(1,1), forecast) | ch3-model: α, β, long-run vol, new path → returns, conditional vol, persistence, half-life, kurtosis (theory and sample), 4σ days, ACF of r² | dg-tails (normal vs GARCH, 40 simulated decades) |
| 4 | 隐含波动率与 VIX (Greeks recap in 3 sentences; Cboe formula) | ch4-model: ATM IV, skew, strike range → per-strike contributions, VIX-style index vs ATM IV | dg-window (schematic) |
| 5 | 方差风险溢价 | ch5-model: premium, crash frequency and size, new path → 240 monthly short-straddle P&Ls, cumulative, win rate, worst month | dg-insure (short variance payoff, exact) |
| 6 | 期限结构与偏斜 (VIX futures, roll, leverage effect, vol-of-vol) | ch6-model: current vol, long-run vol, premium, half-life, shock → futures curve before/after, roll cost, −1× product's day | dg-curve (model) |
| 7 | 三次波动率事件 (2018-02, 2020-03, 2024-08) | — (reuses ch6's shock and the −1× arithmetic) | dg-xiv (exact arithmetic) |
| 8 | 波动拖累 (leverage, Kelly link) | ch8-model: L, σ, μ, GARCH/constant → 20-year levered vs unlevered paths, formula vs path | dg-drag (formula) |
| 9 | 哪些站住了 | ledger 站住了 / 有条件 / 不成立 | — |
| 10 | 前沿在哪（2026 年 12 月） | 已确立 / 已演示 / 某方声称 | — |
| 11 | 先问五件事 | usable questions; not registered as a concept | — |

Six labs, eight diagrams (all written by `tools/diagrams.cjs`; seven computed, dg-window schematic and captioned 示意).
Adaptation of the spec's chapter list: the spec's ch6 ("平时小赚，偶尔巨亏") is folded into ch5; ch7 (term structure)
and ch8 (股价跌时波动涨) are merged into ch6; the spec's "读一张波动率曲面" usable chapter became "先问五件事" because the
surface itself (smile, Heston) is owned by `a-fair-price-for-a-bet` ch8–9; drag (ch8) and the square-root rule (ch2)
were added at the lead's request. The spec's "VIX-futures roll in contango" lab is ch6-model.

Models (no invented formulas): Parkinson (1980) range estimator with its exact efficiency 2/(9ζ(3)/(16 ln²2) − 1) ≈ 4.91;
the close-to-close standard error 1/√(2(n−1)); the AR(1) variance ratio; GARCH(1,1) with its closed-form persistence,
half-life, kurtosis 3(1−p²)/(1−p²−2α²) and lag-1 ACF of r²; the Cboe VIX sum on a Black–Scholes-priced assumed smile
σ(k) = atm − skew·k + curv·k²; a short variance swap payoff (K² − σ²)/(2K); a monthly ATM straddle priced at
E[σ | past] + premium on log-AR(1) monthly volatility plus Bernoulli crash jumps (jumps are not priced, stated in the
text); a GARCH-style exponential term structure of implied variance under a risk-neutral long-run level (physical +
premium), futures = forward 21-day implied vol with convexity ignored (stated); the daily −1× product; daily-rebalanced
leverage against g(L) = r + L(μ − r) − L²σ²/2. All parameters are assumptions or typical orders of magnitude, stated as
such; none is fitted to market data.

Tests derive rather than repeat: an independent normal CDF and Black–Scholes; ζ(3) by its series; the variance ratio in
closed form; an independent GARCH with its own generator for kurtosis; an independent VIX strip; a flat smile recovering
σ to 0.05 pt; the term structure written out as a sum; fair straddle pricing averaging ~0 over 20,000 months; the drag
formula holding path by path (1×, 3×, −1×, 2×) within 0.6 pt; break-even premium bracketed; all slider defaults against
`M.DEFAULTS`; every binding found in both copies. Simulated prose numbers (e.g. HV average 19.1%, 10 days beyond 4σ,
0.58 a month) come from the fixed seeds and are checked against their theoretical targets with tolerances.

## Ownership and links

- Linked, not rebuilt: `random-walks` ch2 (√t), ch5 (variance ratio, fat tails); `binomial-normal`; `a-fair-price-for-a-bet`
  ch6 (BS), ch8 (smile, owner of `implied-volatility-smile-fat-tails`), ch9 (Heston); `how-much-risk-is-worth-taking` ch7
  (owner of `volatility-drag-geometric-return`), ch9 (Kelly); `fees-compounding`; `what-the-wheel-earns` ch5, ch11 (owner
  of `put-write-index-evidence`).
- Concepts (5 + frontier), checked against `atlas/data.js`, `atlas/details/titles.*.js`, `site-registry.json` and the
  Greeks essay's REGISTRY.json: `realized-volatility-estimators` (#ch1), `volatility-clustering-garch` (#ch3),
  `vix-from-option-strip` (#ch4), `variance-risk-premium` (#ch5), `vix-futures-term-structure-roll` (#ch6),
  `volatility-trading-frontier-2026` (#ch10). None exists yet. Aliases avoid "VIX 是什么"/"恐慌指数" (on
  `implied-volatility-smile-fat-tails`) and bare "波动率"/"volatility" (on `risk-return`). Registrar's call:
  `variance-risk-premium` overlaps in subject with `put-write-index-evidence` (title 卖权指数与波动率风险溢价); this one owns
  the mechanism (implied > realised, payoff asymmetry), that one the index evidence. Suggested edges:
  variance-risk-premium → put-write-index-evidence; implied-volatility-smile-fat-tails → vix-from-option-strip;
  random-walk-sqrt-t → realized-volatility-estimators; volatility-clustering-garch → fat-tails-levy-stable;
  vix-futures-term-structure-roll → volatility-drag-geometric-return (−1× path dependence).

## Convert at registration

`what-the-greeks-measure` is not live yet, so it is named in plain text. When it is registered, convert:
- hero.note: "姊妹篇《期权的希腊字母：一张期权的价格到底对什么敏感》" / "the companion essay What the Option Greeks Measure" →
  `[[what-the-greeks-measure|…]]`;
- ch4 p1: "姊妹篇《期权的希腊字母》第 6 章 … 它的第 5 章" → `[[what-the-greeks-measure#ch6|…]]`, `[[what-the-greeks-measure#ch5|…]]`
  (en: "Chapter 6 of the companion essay What the Option Greeks Measure … its chapter 5");
- ch11 q3: "姊妹篇《期权的希腊字母》第 6 章" / "What the Option Greeks Measure, chapter 6" → `[[what-the-greeks-measure#ch6|…]]`;
- REGISTRY `relatedPages` already lists `what-the-greeks-measure` for two concepts (drop it if the registrar rejects
  non-live related pages).

## Sources (named from memory; not reopened while writing)

Mandelbrot 1963 (JB 36(4)); Parkinson 1980 (JB 53(1)); Garman & Klass 1980 (JB 53(1)); Rogers & Satchell 1991 (AAP
1(4)); Yang & Zhang 2000 (JB 73(3)); Engle 1982 (Econometrica 50(4)); Bollerslev 1986 (J. Econometrics 31(3)); Lo &
MacKinlay 1988 (RFS 1(1)); Black 1976 (ASA Proceedings); Christie 1982 (JFE 10(4)); Heston 1993 (RFS 6(2)); Demeterfi,
Derman, Kamal & Zou 1999 (Goldman Sachs note); Bakshi & Kapadia 2003 (RFS 16(2)); Carr & Wu 2009 (RFS 22(3));
Bollerslev, Tauchen & Zhou 2009 (RFS 22(11)); Andersen, Bollerslev, Diebold & Labys (realised variance, ~1998–2003,
not cited by title); Corsi 2009 (JFEc 7(2)); Gatheral, Jaisson & Rosenbaum 2018 (QF 18(6)); Cboe VIX white paper.

## Claims written from memory (reviewer: check first)

- ch5: VIX long-run average "roughly 19–20" since 1990 and S&P 500 30-day realised "roughly 15–16" (written as a range,
  labelled as recollection); Carr–Wu finding "significant for indices, weaker for single stocks".
- ch6: VIX futures listed 2004, options 2006; VIX-ETPs from 2009 (VXX); "cumulative loss > 99% with reverse splits";
  S&P–VIX daily correlation "about −0.7 to −0.8"; VVIX exists (no level stated); typical GARCH α 0.05–0.10, β 0.88–0.94.
- ch7 2018: S&P −4% on 2018-02-05; VIX "more than doubled, from around 17 to around 37", "largest one-day rise on record
  at the time"; XIV (Credit Suisse ETN, −1× of first two VIX futures) lost > 90% after the close and was terminated early;
  SVXY lost ~90% and later moved to −0.5×; rebalancing feedback written as "widely accepted but debated".
- ch7 2020: S&P fell about a third 2020-02-19 → 03-23; several >7% falls with halts; VIX close "around 82" on 03-16,
  highest ever, above "around 80" in November 2008.
- ch7 2024: BoJ hike, yen carry unwind, Nikkei 225 about −12% on 2024-08-05; VIX briefly above 60 before the open, closed
  below 40; S&P about −3%; thin pre-open SPX quotes and midpoint pricing explained the spike ("including Cboe's own
  explanation": writer fairly but not fully sure Cboe published one).
- ch3: 1987-10-19 S&P about −20.5%; Engle's ARCH on UK inflation; 2003 Nobel with Granger; Bollerslev as Engle's student.
- ch4: VXO 1993 on S&P 100; 2003 method change; two expiries between 23 and 37 days; truncation after two consecutive
  zero bids. ch10: weeklys added 2014; VIX1D 2023.
- ch10 claimed items (rough vol measurement-error debate, 0DTE dealer-gamma views, thinning VRP, ML forecasts) are
  deliberately unquantified.
- Removed while writing: "Parkinson, trained as a physicist" (unsure).

## Checks run (2026-12-10)

`node scripts/build-pages.cjs investment/derivatives/what-volatility-is` and `--check` (OK, outputs match the sources);
`node investment/derivatives/what-volatility-is/tests/models.cjs` (374 checks, 0 failures);
`NODE_PATH=…/integ-games/node_modules node investment/derivatives/what-volatility-is/tests/browser.cjs` (port 18929,
Chrome channel, third-party requests blocked; zh 1280 / 390, en 1280; browser smoke OK);
`node tests/google-analytics.cjs` (passed). Screenshots in /tmp/agent-tasks/vol-essay/shots.

## Status 2026-12-10 (reviewer, Opus)

Independent read of both editions against the reviewer's own knowledge (no primary sources reopened). Verdict: ready
to register. Mechanisms, formulas (Parkinson 4·ln2, 1/√(2(n−1)), GARCH half-life, VIX strip formula, short
variance-swap payoff, g(L) and Kelly L*) and the memory-flagged facts (VIX ~19–20 vs realised ~15–16, Carr–Wu,
futures 2004 / options 2006, VXX > 99% loss, SPX–VIX corr −0.7 to −0.8, 1987 −20.5%, Engle/Bollerslev/Nobel, VXO
1993, weeklys 2014, VIX1D 2023) check out. EN matches ZH. Changes (both languages, no numbers or tests changed):
- ch1 law, ch1 take, ch9 l7: "range is several / 5 times more precise" was mixing variance efficiency (4.9×) with
  the standard-error ratio (15.8% vs 7.0%, ~2.3×); now "same precision in ~1/5 of the days; error less than half".
- ch4: VIX 2003 change also moved to S&P 500 options; "VIX − ATM IV is exactly the skew" softened to "mostly the
  skew (wing curvature adds a little)".
- ch7 2018: 17.3 → 37.3 close, ~+116%, largest one-day % rise in VIX history; SVXY loss softened to 80–90%.
- ch7 2020: "several >7% one-day falls" → four intraday 7% market-wide halts (9/12/16/18 Mar); close ~82.7 vs
  ~80.9 Nov 2008; intraday record still Oct 2008 ~89.5.
- ch7 2024: "above 60 before the open, closed below 40" → above 65 (~65.7) around the open, close ~38.6; Cboe did
  publish commentary on the quote-driven spike.
- ch7 take: event figures now described as author's + reviewer's knowledge, not checked line by line.
Checks: build + --check OK (outputs match the sources); tests/models.cjs 374 checks, 0 failures; tests/browser.cjs
browser smoke OK. Greeks essay mention left as plain text for the registrar.
