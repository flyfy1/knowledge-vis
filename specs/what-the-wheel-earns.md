# what-the-wheel-earns: 卖期权收租：The Wheel 到底赚了多少 / Renting Out a Stock: What the Wheel Really Earns

Path `investment/derivatives/what-the-wheel-earns/`, template essay (`content.zh.md`, `content.en.md`), zh primary with a
full English translation. Registered 2026-12-09. It replaces the Wheel options research page that used to live at
integ.life/investment.

## What the page is

Twelve chapters on the Wheel (sell cash-secured puts, take assignment, sell covered calls, return to cash), taught through a
2018–2025 model backtest on SPY:
- the parts: a short put's payoff, covered call = short put by put–call parity, and picking strikes by delta (ch1–3);
- the ledger of one cycle, and premium versus profit, where equity = cash + stock − option liability (ch4–5);
- a fair comparison with holding the stock, then six windows and two funding plans (ch6–7);
- the rule and volatility assumptions, backtest method and costs, and early exercise before ex-dividend dates (ch8–10);
- the research frontier, PUT/BXM and the volatility risk premium (ch11), and five questions to ask (ch12).

There are ten labs and nine static diagrams (`tools/diagrams.cjs`). Option pricing basics are linked, not re-taught: parity,
Black–Scholes, Greeks and the skew all point to a-fair-price-for-a-bet. That essay's ch2 links back here.

## Data provenance

- **Source.** The research snapshot exported by the retired integ.life/investment page: as of 2026-09-08, evidence label
  MODEL-ONLY, read from the landing repo at `8070167` (`docs/investment/`).
- **Real inputs.** SPY daily closes and dividends (Yahoo Finance via yfinance) and VIX history (Cboe).
- **Model output.** Every option price is a Black–Scholes price on the previous day's VIX. There are no market quotes.
- **Generator.** `tools/make-data.cjs` writes `data.js`. It first rebuilds every series and statistic with `models.js` and
  stops on any mismatch with the engine's own numbers (`EXPECT`).
- **Left out.** Fingerprints, download ledgers, the vendor to-do, and anything about anyone's positions or accounts.
- **More detail.** See the page `BRIEF.md` (Data, Left out for privacy, Sources).

## Models and authorship

| Role | Who | When |
|---|---|---|
| Writer | Claude Code, claude-opus-5-5 | essay commit 20bf7565 |
| English translation | Claude Code, claude-haiku-5-5 | 20bf7565 |
| Reviewer (PASS WITH FIXES) | separate Claude Code session, claude-opus-5-5 | 2026-12-09 |
| Registration | Claude Code registrar, claude-opus-5-5 | 2026-12-09 |

At registration, the label is in `page-provenance.json` (`kind: original`).

## Atlas and search

- **Concepts.** 11, imported into region `society`, the same region as a-fair-price-for-a-bet.
- **Edges.** 24 in `atlas/graph/lessons/what-the-wheel-earns.json`:
  - 17 to and from other pages (a-fair-price-for-a-bet, risk-return, why-markets-go-mad, how-much-risk-is-worth-taking,
    how-long-will-the-money-last, numbers-lie, fees-compounding);
  - 7 within the essay.
- **Aliases this essay owns.** wheel / 车轮策略 / 卖 put 收租 / cash-secured put / covered calls as an income strategy.
- **Aliases that stay with a-fair-price-for-a-bet.** Bare covered call / 备兑开仓 / 看跌期权, parity, Greeks, implied volatility,
  and American early exercise.
- **Pins.** `tests/concept-search.cjs` pins both sets.

## Tests

- `tests/models.cjs`: every prose number against `EXPECT` or an independent Black–Scholes, plus English-copy unit sweeps.
- `tests/browser.cjs`: smoke test at 1280/390/320. Needs a local server and NODE_PATH pointing at a Playwright
  `node_modules`.
- Site checks: the essays.md "Registering an essay" set.
