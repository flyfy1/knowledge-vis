# BRIEF: 期权的希腊字母：一张期权的价格到底对什么敏感 / What the Option Greeks Measure

Slug `what-the-greeks-measure`, directory `investment/derivatives/what-the-greeks-measure/`. Chinese first, English
written as its own essay from the same skeleton. Writer: Claude Code (claude-opus-5-5), 2026-12-10. Reader: a
Chinese-speaking retail investor who already sells covered calls / cash-secured puts or turns the Wheel.

Owner rule for this round (2026-12-10): output first, no deep research. The essay is written from the writer's own
knowledge. Every option number is computed by `models.js` and pinned by `tests/models.cjs`; outside facts were not
re-opened while writing (see "Claims written from memory" below). A Fable reviewer checks reasonableness afterwards.

## Chapters, labs, diagrams

| # | Chapter | Lab | Diagram |
|---|---|---|---|
| 1 | 价格是五个量的函数 | ch1-model: call/put, S, days, σ → today's price vs payoff, intrinsic / time value, N(d₂) | — |
| 2 | 一团对数正态的云 | — (Hull textbook pin in the prose) | dg-cloud (to scale) |
| 3 | Delta：对冲比率 | ch3-model: Greeks dashboard (Δ, N(d₂), Γ, Θ/day, vega/pt, ρ/pt), delta vs S | dg-delta (to scale) |
| 4 | Gamma：曲率 | ch4-model: long/short ATM call, ΔS, days, Δσ → full repricing vs four Taylor terms | dg-convex (schematic) |
| 5 | Theta 与 Gamma | ch5-model: strike, days, realised σ → |Θ|/day vs ½σ²S²Γ, break-even move, hedged daily P&L | dg-decay (to scale) |
| 6 | Vega 与 IV crush | ch6-model: event-variance model, straddle through earnings | dg-term (to scale) |
| 7 | Rho 和股息 | — | dg-rho (to scale) |
| 8 | 组合的希腊字母 | ch8-model: eight positions, S and days left → P&L curves and net Greeks | dg-signs (computed) |
| 9 | 模型和现实 | — (ledger 站住了 / 有条件 / 不成立) | dg-gap (to scale) |
| 10 | 前沿在哪（2026 年 12 月） | 已确立 / 已演示 / 某方声称 | — |
| 11 | 先问五件事 | usable questions, not registered as a concept | — |

Six labs, eight diagrams (all written by `tools/diagrams.cjs`). Models: Black–Scholes–Merton with continuous dividend
yield (all labs); Taylor expansion vs repricing (ch4); the Black–Scholes equation as Θ + ½σ²S²Γ = r(V − SΔ) (ch5); an
event-variance model σ_imp = √(σB² + e²/T) (ch6, a standard practitioner decomposition; parameters are illustrative
assumptions, not fitted to any company); position Greeks per contract of 100 shares (ch8); delta-hedged short call
repriced after a gap (ch9). No invented formulas; example parameters (S 500, σ 20%, r 3%, 30 days; earnings stock 100,
σB 30%, e 6%, 7 days) are hypothetical and stated as such.

## Sources

- F. Black, M. Scholes, The Pricing of Options and Corporate Liabilities, JPE 81(3), 1973.
- R. C. Merton, Theory of Rational Option Pricing, Bell Journal of Economics 4(1), 1973.
- J. C. Hull, Options, Futures, and Other Derivatives (several editions): the Black–Scholes example (S 42, K 40, r 10%,
  σ 20%, T 0.5 → c 4.76, p 0.81) and the Greek-letters example (a bank sells calls on 100,000 shares for $300,000;
  S 49, K 50, r 5%, σ 20%, T 20 weeks → BS value about $240,000; Δ 0.522, Γ 0.066, Θ −4.31/yr, vega 12.1, ρ 8.91).
  Both reproduced exactly by `models.js` and by the independent code in `tests/models.cjs` (writer's memory of the book;
  edition and page not opened).
- S. Natenberg, Option Volatility and Pricing, 2nd ed., 2015 (background for theta/gamma, event volatility, position
  Greeks; nothing quoted).
- M. Rubinstein, Implied Binomial Trees, JF 49(3), 1994 (skew after 1987).
- G. Bakshi, N. Kapadia, RFS 16(2), 2003; P. Carr, L. Wu, RFS 22(3), 2009 (volatility risk premium).
- S. X. Ni, N. D. Pearson, A. M. Poteshman, J. White, "Does Option Trading Have a Pervasive Impact on Underlying Stock
  Prices?", RFS, 2021 (dealer gamma; writer fairly but not fully sure of title/year and of the direction of the finding. Reviewer
  2026-12-10: authors, title, journal and year match the reviewer's own recall (RFS 34(4), 2021; hedgers' net gamma
  negatively related to stock volatility); checked from memory, source not opened, so the essay cites it without
  volume or pages).
- J. Gatheral, T. Jaisson, M. Rosenbaum, Volatility is Rough, Quantitative Finance 18(6), 2018.
- H. Buehler, L. Gonon, J. Teichmann, B. Wood, Deep Hedging, Quantitative Finance 19(8), 2019.

## Claims written from memory (not opened while writing; reviewer please check)

| # | Claim as stated | Where | Confidence |
|---|---|---|---|
| 1 | Hull's two worked examples and their numbers | ch2, ch3 | high (code reproduces them exactly) |
| 2 | US short rates rose from near zero to about 5% over 2022–2023 | ch7 | high |
| 3 | Cboe completed daily SPX expiries in 2022 (Tue/Thu added) | ch10 e3 | high |
| 4 | 0DTE above 40% of SPX option volume by around 2024 (exchange figures) | ch10 e3 | medium; softened to 四成以上 / more than 40% |
| 5 | 2018-02-05: VIX roughly doubled in a day; XIV lost almost all value and was wound down | ch10 e4 | high |
| 6 | 2024-08-05: VIX above 60 intraday | ch10 e4 | high |
| 7 | Rubinstein 1994 documents the post-1987 skew | ch10 e2 | high |
| 8 | Bakshi–Kapadia: delta-hedged long options lose on average; Carr–Wu measure VRP via variance swaps | ch10 e1 | high |
| 9 | Ni–Pearson–Poteshman–White report stock-level evidence consistent with hedging-gamma effects on volatility | ch10 c1 | medium |
| 10 | Gatheral–Jaisson–Rosenbaum; Buehler et al. descriptions | ch10 c2, c3 | high |
| 11 | SPY-like price of about $500 | note | descriptive only |

Left out on purpose: exact 0DTE percentages by year, any real company's earnings moves, any real IV quote.

## Concepts (REGISTRY.json): 6 + frontier

`option-price-inputs-time-value` (#ch1), `option-pnl-attribution-gamma` (#ch4), `gamma-theta-tradeoff` (#ch5),
`iv-crush-event-volatility` (#ch6), `rho-rates-dividends` (#ch7), `position-greeks` (#ch8), frontier
`option-greeks-frontier-2026` (#ch10). Ids and every alias checked 2026-12-10 against `site-registry.json` (concept ids,
aliases, titles) and `atlas/data.js`: no collisions. Owned elsewhere and only recapped (≤ 3 sentences) and linked:
`greeks-delta-hedging`, `black-scholes-formula-pde`, `implied-volatility-smile-fat-tails`, `geometric-brownian-motion`
(a-fair-price-for-a-bet); `delta-strike-selection`, `covered-call-equals-short-put`, `early-exercise-before-dividend`
(what-the-wheel-earns); `random-walk-sqrt-t` (random-walks).

Proposed edges (from>to:type, chapter):
- black-scholes-formula-pde > option-price-inputs-time-value : explains (ch1–2)
- greeks-delta-hedging > option-pnl-attribution-gamma : extends (ch4)
- option-pnl-attribution-gamma > gamma-theta-tradeoff : leads-to (ch5)
- gamma-theta-tradeoff > position-greeks : used-by (ch8)
- implied-volatility-smile-fat-tails > iv-crush-event-volatility : extends (ch6)
- position-greeks > wheel-options-strategy : applies-to (ch8)
- early-exercise-before-dividend > rho-rates-dividends : related (ch7)
- random-walk-sqrt-t > option-price-inputs-time-value : explains (ch2, √T)

## Convert at registration

All `[[...]]` links point to live pages (a-fair-price-for-a-bet, what-the-wheel-earns, random-walks, binomial-normal,
risk-return, derivative). No unregistered siblings are named. At registration consider adding a back-link from
what-the-wheel-earns ch3 (delta) and a-fair-price-for-a-bet ch7 (Greeks) to this page.

## Checks (writer, 2026-12-10)

- `node scripts/build-pages.cjs investment/derivatives/what-the-greeks-measure` and `--check`: OK (draft warning only).
- `node investment/derivatives/what-the-greeks-measure/tests/models.cjs`: 2,921 checks, 0 failures (independent
  Black–Scholes with Marsaglia's normal CDF and finite-difference Greeks; Hull pins; parity for price and Greeks; PDE
  identity; CC = CSP; cloud by numerical integration; every binding re-derived and found in the prose; one assertion
  per "drag it and see" claim in the prose).
- Process note: the six lab partials `figures/ch*-model.html` were written once by a `node -e` one-off and one batch of
  four phrase replacements in `content.zh.md` was made with a Python one-off; everything else with Edit/Write.
- `tests/browser.cjs` (own server on 18905, 120 s timeout): zh 1280, zh 390, en 1280; no console errors.
- `node tests/google-analytics.cjs`: passed.

Status 2026-12-10 (writer): draft complete in both languages; awaiting review.

Status 2026-12-10 (reviewer, Fable): reviewed from the reviewer's own knowledge (nothing opened); sound, kept as a
whole. Changes, mirrored in zh and en:
- Delta vs probability (ch2, ch3 text after the lab, ch9 l5): the claim was call-only. A put's |delta| = 1 − N(d₁) is
  below its in-the-money probability 1 − N(d₂), so "30 delta" understates a short put's chance of assignment and
  overstates a short call's. Error at a month stated as a point or two.
- ch5: law line no longer says theta and gamma "exactly" offset (on average, if realised = pricing volatility, up to
  interest). Break-even move: S·σ/√365 ≈ 5.2 named next to the 5.51 from full theta; it is a standard deviation
  (mean |move| ≈ 0.8×) and per calendar day (20% ≈ 1.26% per trading day, 1.05% per calendar day). ch11 q3 points back.
- ch7: rho is "about a third" of one vega point at 30 days (was "far less"), plus that rates rarely move a point in a
  month while IV moves several points in a day.
- Softened: ch1 "nearly double" (1.95×), "buyer's loss has a floor / a call's gain has no ceiling"; ch3 "long call +
  short put = same directional exposure as 100 shares", ATM delta at 180 days "a little above 0.5", high σ pulls ITM
  and OTM deltas toward the middle; ch9 l3 notes the deep-in-the-money exception.
- ch10 e4: 2018-02-05 VIX "more than doubled" (17.3 → 37.3 at the close, from memory); 2024-08-05 adds "closed back
  below 40" (38.6, from memory).
- ch11 q5: "can only be guarded against by position size" read as advice; now descriptive (size and structure of the
  position set the loss).
- Ni–Pearson–Poteshman–White kept: authors, title, RFS 2021 and the direction of the finding match the reviewer's
  recall; still not opened (claims table row 9 stays medium). Other citations and dates agree with the reviewer's memory.
- tests/models.cjs: a reviewer block pins the new claims (put/call delta vs N(d₂) over a grid, the 30-delta gaps,
  5.2 / 1.05% / 1.26%, 0.8, rho ≈ ⅓ vega); nothing weakened.
- Checks after the edits: build and --check OK (draft warning only); models.cjs 3,143 checks, 0 failures; browser.cjs
  on port 18914 "browser smoke OK".
- Left: the six labs and eight diagrams were not changed. The ch3 lab sentence still reports only the absolute gap
  between delta and N(d₂) (the prose now gives the direction). Sources were not opened, by the owner's rule.
