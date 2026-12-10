# BRIEF: investment/basics/index-or-active

## Question
为什么什么都不挑、只按市值买进整个市场的指数基金，长期排在超过九成主动基金经理的前面？
Why does an index fund that picks nothing and simply buys the market by market cap rank ahead of more than ninety percent of active managers over the long run?

## Models & bindings (`models.js` + `bindings.cjs`)
- **Ch2 (`sharpe`)**: Three-holder Sharpe arithmetic (passive `p`, professional active `pro`, retail/other `ret = 100 - p - pro`, Pedersen reconstitution leak `recon = 0.1%`). US default (`p=50, pro=40, retA=-1.5, feeP=0.05, feePro=1, feeRet=0.5`) gives `gPro = +0.50%`, `nPro = -0.50%`, `nP = -0.15%`, `nAct = -0.80%`. A-share preset (`p=30, pro=25, retA=-2, feeP=0.2, feePro=1.5, feeRet=1`) gives `gPro = +3.72%`, `nPro = +2.22%`, `nP = -0.30%`, `nAct = -1.14%`.
- **Ch3 (`feeDrag`)**: Compounding drag `((1+r-f)/(1+r))^T`. Defaults (`r=7, f=1, T=30`) give `W0 = 7.61x`, `W1 = 5.74x`, `lost = 24.5%`, `gainLost = 28.3%`, `quarterYear = 31`.
- **Ch4 (`skew`, `skewPortfolios`)**: Lognormal return distribution (`s=40, idx=10, T=20, rf=3, N=10`). Closed forms give `medianAnn = 1.5%`, `below = 56.3%` below 3% T-bills, `netTop4 = 69.0%` of net wealth above T-bills; 4,000 seeded 10-stock draws give `under = 69.8%` trailing the index, `med = 7.7%`.
- **Ch5 (`monkeysExact`, `monkeys`)**: 1,000 coin-flipping managers (`years=10, fee=1, te=5, skilled=0, seed=2026`). Closed form `pBeat = 42.1%`, `streak5 expected = 13.2`. Simulation gives `streak5 = 13`, `rep = 24.7%`, `stay = 1`, `meanAll = -0.99%`, `trailAll = 73.3%`. With closures (`close=true, closeAt=3`): `alive = 28.1%`, `meanAlive = +0.41%`, `trailAlive = 40.2%`.
- **Ch6 (`tstat`)**: `need = (2*te/a)^2` years. Defaults (`a=2, te=6, T=20, pi=2, t=2`) give `need = 36`, `tNow = 1.49`, `power = 30.5%`, `falsePos = 2.3%`, `lucky = 78.5%`.
- **Ch7 (`etfBand`)**: ETF creation-redemption arbitrage band (`nav=100, prem=25, spread=5, cost=10`) gives `bandBps = 15`, `[99.85, 100.15]`, `mkt = 100.25`, `excess = 10` bps, `action = 'create'`.

## Sources & verification ledger
- **Verified via sibling essay `what-a-stock-is-worth` (`FACTS` match checked in `tests/models.cjs`)**:
  - SPIVA U.S. Scorecard Year-End 2025 (S&P Dow Jones Indices, data through 2025-12-31): U.S. large-cap % trailing S&P 500 `[78.78, 66.84, 88.96, 85.59, 89.93, 92.89]` for 1/3/5/10/15/20y; 20y survivorship `34.61%` of `760` funds; 20y equal-weighted return `8.86%` vs S&P 500 `11.00%`.
  - RBC Wealth Management (T. Frawley, 2026-01-22): S&P 500 top-10 weight `40.7%` at 2025-12-31 (~32% of earnings), ~`27%` in 2000, `18–23%` in 1990–2015.
- **From model knowledge (unopened in this session, marked for independent review)**:
  - William F. Sharpe (1991), "The Arithmetic of Active Management", *Financial Analysts Journal* 47(1).
  - Hendrik Bessembinder (2018), "Do Stocks Outperform Treasury Bills?", *Journal of Financial Economics* 129(3) (~4/7 below 1-month T-bills, top ~4% drive net wealth creation since 1926).
  - Mark M. Carhart (1997), "On Persistence in Mutual Fund Performance", *Journal of Finance* 52(1).
  - Laurent Barras, Olivier Scaillet & Russ Wermers (2010), "False Discoveries in Mutual Fund Performance", *Journal of Finance* 65(1).
  - Sanford J. Grossman & Joseph E. Stiglitz (1980), "On the Impossibility of Informationally Efficient Markets", *American Economic Review* 70(3).
  - Lasse Heje Pedersen (2018), "Sharpening the Arithmetic of Active Management", *Financial Analysts Journal* (index reconstitution leak ~0.1%/yr).
  - Xavier Gabaix & Ralph S. J. Koijen (2021), "In Search of the Origins of Financial Fluctuations: The Inelastic Markets Hypothesis", NBER Working Paper 28967.
  - SPIVA mid-year 2026 summary (~2/3 trailing in H1 2026): secondary summary only, noted in Ch10.

## Status 2026-12-10
Written from model knowledge by Antigravity (Gemini 4 Hydrogen) directly in the Markdown site template (`content.zh.md`, `content.en.md`, `page.json`, `bindings.cjs`, `app.js`, `figures/`, `REGISTRY.json`, `tests/models.cjs`, `tests/browser.cjs`), extending the existing `models.js` with `etfBand`. Built with `scripts/build-pages.cjs`, passed `--check`, `tests/models.cjs`, and `tests/browser.cjs`.

## Review 2026-12-10 (Antigravity / Gemini 4 Hydrogen)
- **Verdict**: Pass (all checks green after minor fixes).
- **What was checked**:
  - **Factual & financial accuracy**: Sharpe (1991) arithmetic, Pedersen (2018) reconstitution leak, SPIVA Year-End 2025 & RBC top-10 concentration (cross-checked against sibling `what-a-stock-is-worth`), Bessembinder (2018) CRSP skewness, Carhart (1997) persistence & survivorship bias, Barras-Scaillet-Wermers (2010) false discovery rate & t-stat base-rate trap, ETF in-kind creation/redemption arbitrage band & U.S. tax treatment, Grossman-Stiglitz (1980) paradox & stock-vs-flow price discovery, Gabaix-Koijen (2021) Inelastic Markets Hypothesis.
  - **Bilingual parity**: Verified `content.zh.md` and `content.en.md` match across all 11 chapters, diagrams, labs, takeaways, and all 64 `{=...}` prose bindings.
  - **Model & formula consistency**: Verified `models.js`, `bindings.cjs`, and `tests/models.cjs` (170/170 checks pass).
  - **Build & browser checks**: Rebuilt with `build-pages.cjs`, passed `--check`, `tests/models.cjs`, `tests/browser.cjs` (port 18949, zh-1280, zh-390, en-1280), and `tests/google-analytics.cjs`.
- **What was fixed**:
  - Updated stale model summary numbers in `BRIEF.md` (`ch2`/`ch9` A-share `nAct`, `ch4` lognormal `med`/`below`/`netTop4`/`under`/`med10`, `ch5` monkey simulation outputs, `ch6` `lucky`) to match the actual `models.js` / `bindings.cjs` outputs.
  - Softened Ch4 prose in `content.zh.md` and `content.en.md` where the model's `69.0%` net wealth share from top 4% stocks was described as "remarkably close" to Bessembinder's historical `100%`, rephrasing to state that it reproduces the heavy concentration.
  - Updated `page.json` `provenanceNote` (`zh` and `en`) to record this independent review.
- **Remaining caveats**:
  - SPIVA mid-year 2026 (~2/3 trailing in H1 2026) remains cited via secondary summaries without opening the original PDF, and historical literature citations (Sharpe, Bessembinder, Carhart, Barras et al., Grossman-Stiglitz, Pedersen, Gabaix-Koijen) are verified from model knowledge rather than primary PDF inspection.
