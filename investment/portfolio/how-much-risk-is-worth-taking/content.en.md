---
lang: en
title: How Much Risk Is Worth Taking · A Hands-on Essay
desc: Diversification removes part of the risk; only what is left gets paid. Starting from the risk floor of N assets, this essay derives the efficient frontier, the capital market line and the Sharpe ratio once a risk-free asset is added, then shows why measured Sharpe ratios and “optimal” portfolios are so unreliable. It then leaves the one-period world: volatility drag, why leveraged ETFs shrink over time, the small extra return from rebalancing, and the Kelly criterion, which says how much to bet and why nobody bets the full amount. Nine hands-on models; mechanisms only, not investment advice.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
a0: A
a1: B
a2: C
a3: D
u.pct: {v}%
u.pt: {v} pts
u.yr: {v} yr
u.x: {v}×
u.n: {v}
u.sr: {v}
btn.again: Draw again
:::

# How Much Risk Is Worth Taking {#hero}

::: strings
kicker: Investing · Portfolios and pricing · A hands-on essay
:::

Diversification removes part of the risk.<br>What it cannot remove, why does anyone get paid to bear? And how much of it is worth taking? {.sub}

Buy one stock and you carry all of its swings; buy a hundred and the swings shrink a lot, but never to zero. This essay asks just one question: **once diversification has removed what it can, how much return does the remaining risk earn, and how much of it should a person take on?** Chapters 1–3 give the one-period answer: the risk floor, the efficient frontier, the portfolio everyone holds under the model's assumptions once a risk-free asset is added, and the Sharpe ratio, which measures how much return each unit of risk earns. Chapters 4–6 show how unreliable these answers are: a Sharpe ratio takes decades of data to pin down, and the "optimal" portfolio is very sensitive to its inputs; chapter 5 also shows where CAPM comes from in chapter 3. Chapters 7–9 leave the one-period world: at the same average return, more volatility means less long-run compounding; rebalancing recovers a little from this; and the Kelly criterion gives the bet size that maximises long-run growth, and shows why betting more than twice that size leaves you with less long-run growth than not taking the risk at all. Chapter 10 covers the research frontier, and chapter 11 gives five questions to ask when you meet a "high Sharpe strategy". {.lead}

Background: variance and standard deviation are covered in [[what-standard-deviation-means#ch4|Standard Deviation vs Variance, chapter 4]]; the volatility of a two-asset portfolio and correlation are in the introductory lesson [[diversification]], and this essay starts from its conclusions; what a risk premium is, see [[risk-return#step3]]; how big the equity risk premium might be is chapter 6 of [[what-a-stock-is-worth#ch6|What a Stock Is Worth]], and the risk premium in bonds (the term premium) is chapter 5 of [[what-the-yield-curve-says#ch5|What the Yield Curve Says]]. Valuation, tests of CAPM, factors and index funds belong to another long essay, [[what-a-stock-is-worth|"What a Stock Is Worth"]]; random walks and √t belong to [[random-walks|Random Walks and Brownian Motion]], and this essay mentions them only where needed. The four assets A, B, C and D are invented, and their parameters are assumptions set to make the mechanisms visible, not estimates for any real market. **This essay explains mechanisms only. It is not investment advice, it recommends no allocation, and it does not compare the merits of any real asset.** The essay was written by an AI. Every model is a real textbook or paper model, only on a small scale. The last paragraph of each chapter says what the model leaves out. The model numbers in the text, and the parts of the diagrams drawn to scale, are computed by this page's model code and checked by tests; the chapter 10 figures come from the sources cited there. {.note}

## From two assets to N: the risk floor {#ch1}

::: strings
toc: The risk floor
:::

Hold N assets in equal weights, and the portfolio's variance is "average variance ÷ N" plus "average covariance × (1 − 1/N)". The first term vanishes as N grows; the second does not. More assets bring risk closer to a floor set by the average correlation. {.law}

In the [[diversification#step1|introductory lesson]], two assets each with 20% volatility, held half and half, have a portfolio volatility of about 14% when the correlation ρ = 0. [[diversification#step2|Ten assets that rise and fall together]] behave much the same. Taking both points and pushing them to N assets gives the formula in this chapter.

The variance of a portfolio is the sum of every cell in an N × N table: the cell in row i and column j is w<sub>i</sub>w<sub>j</sub>σ<sub>ij</sub>. The N diagonal cells are each asset's own variance; the remaining N² − N cells are the covariances between pairs. Written with [[vectors|vectors]], this is:

σ<sub>p</sub>² = wᵀΣw  with equal weights w<sub>i</sub> = 1/N: σ<sub>p</sub>² = σ̄²/N + (1 − 1/N)·ρ̄σ̄² {#eq .formula}

::: diagram dg-matrix keys=dg.matrix
cap: Figure 1. The covariance table for N = 6: the 6 diagonal cells are variances, the other 30 are covariances. As N grows, the diagonal takes a smaller share of the table (N cells out of N²), so portfolio risk is increasingly set by covariances.
aria: Diagram: a six-by-six grid of cells, with the diagonal labelled as variances and the other cells as covariances
var: Variances σᵢ²
cov: Covariances σᵢⱼ
lab: N diagonal cells, N² − N covariance cells
:::

::: lab ch1-model
model.title: Volatility of an equal-weight portfolio of N assets
model.how: Drag the number of assets N, the average pairwise correlation ρ and the volatility of each asset σ. The curve is the portfolio volatility as N grows; the dashed line is the floor √ρ·σ it can never go below. See how large N must be before adding assets barely helps.
ctl.n: Number of assets N
ctl.rho: Average correlation ρ
ctl.s: Volatility of each asset σ
cv.x: Number of assets N →
cv.y: ↑ Annual portfolio volatility (%)
cv.aria: Line chart: the volatility of an equal-weight portfolio falls as assets are added and approaches a horizontal dashed line set by the correlation
leg.p: Portfolio volatility
leg.f: Floor √ρ·σ
read.v: Portfolio volatility
read.f: Floor
read.sh: Share of variance from covariances
read.k: Assets needed to get within 10% of the floor
say.zero: ρ = 0: there is no floor, and portfolio volatility is σ/√N, which is now {v}. That holds only when the assets are fully independent, as with many unrelated insurance policies.
say.near: With {n} assets the portfolio volatility is {v}, {g} from the floor of {f}. {sh} of the variance comes from covariances: adding more assets now mostly adds management cost.
say.far: With {n} assets the portfolio volatility is {v}, and the floor is {f}, {g} away. Adding more assets still lowers the risk noticeably.
:::

The default is ρ = 0.3 and σ = 20%: with one asset the volatility is {=ch1.v1}, with ten it is {=ch1.v10}, and the floor is {=ch1.fl}. At ten assets, {=ch1.off10} of the variance already comes from the covariance term ({=ch1.cov10}); getting within 10% of the floor takes {=ch1.n10} assets. Drag ρ down to 0.1 and the floor drops to {=ch1.flb}, but reaching within 10% of it takes {=ch1.n10b} assets: the lower the correlation, the more diversification helps, and the more assets it pays to hold.

This floor is **systematic risk** (also called non-diversifiable risk). The part above the floor, which diversification can remove, is **unsystematic risk** (idiosyncratic risk). An insurer works in a world where ρ ≈ 0, which is why in [[risk-pooling]] more people means more stability. Correlations between stocks differ between calm years and crises: in a crisis they often rise together, and the floor rises with them.

Limits of the model: it assumes all assets have the same volatility and that every pair has the same correlation, which equals the average. Real assets differ, but the structure of the formula stays the same: N variance cells and N² − N covariance cells. It also looks only at volatility over one period, not at returns. {.take}

## The efficient frontier: how much return the same risk can buy {#ch2}

::: strings
toc: The efficient frontier
:::

On a chart of expected return against volatility, every portfolio you can build fills a region, and its left edge is a curve bulging to the left. The upper part of that curve is the efficient frontier: at the same volatility, no portfolio has a higher expected return; at the same return, none has a lower volatility. {.law}

To earn an average 7% a year, you could hold only B (volatility 16%). Or you could mix A, B, C and D in some proportion and perhaps reach the same 7% with less volatility. In 1952 Harry Markowitz wrote this as a problem: given each asset's expected return μ and covariance matrix Σ, minimise the portfolio variance wᵀΣw subject to an expected return of m and weights summing to 1.

min wᵀΣw  subject to wᵀμ = m, wᵀ1 = 1  →  σ²(m) = (A·m² − 2B·m + C) / (AC − B²), A = 1ᵀΣ⁻¹1, B = 1ᵀΣ⁻¹μ, C = μᵀΣ⁻¹μ {#eq .formula}

When short selling is allowed (weights can be negative), the problem has the closed form above, and σ is a hyperbola in m. When short selling is not allowed, each weight must be at least 0, and the curve lies a little inside the hyperbola. The model below draws both curves. It tries every way of combining the four assets, keeps the ones that satisfy the constraints, and gives the exact answer for the no-short case.

::: diagram dg-frontier keys=dg.frontier
cap: Figure 2. The four invented assets (dots) and the minimum-variance curve they can form without short selling. The leftmost point is the global minimum-variance portfolio. The solid line above it is the efficient frontier; the dashed line below it can also be built, but it is dominated by the upper part: at the same volatility, the upper part earns a higher return. Drawn with this page's model parameters.
aria: Diagram: volatility on the horizontal axis and expected return on the vertical axis, four asset points, and a curve bulging to the left. The leftmost point is labelled minimum-variance portfolio, the solid upper half is the efficient frontier and the lower half is dashed
x: Volatility →
y: ↑ Expected return
gmv: Min. variance
eff: Efficient frontier
ineff: Can be built, but dominated
:::

::: lab ch2-model
model.title: The efficient frontier of four assets
model.how: Pick an asset and drag its expected return and volatility; then drag the target return. The solid gold line is the minimum-variance curve without short selling; the dashed cyan line allows short selling. Watch how the weights of the purple point (the portfolio with the least risk for the target return) change. The correlations between assets are fixed; see the text below.
ctl.a: Which asset to change
ctl.mu: Its expected return
ctl.sig: Its volatility
ctl.m: Target return
cv.x: Annual volatility (%) →
cv.y: ↑ Expected return (%)
cv.aria: Scatter and curve chart: four assets, minimum-variance curves with and without short selling, the global minimum-variance portfolio, and the optimal portfolio for the target return
leg.ns: No short selling
leg.u: Short selling allowed
leg.t: Optimal portfolio for the target return
read.vol: Smallest volatility at this return
read.w: Weights
read.gmv: Global minimum-variance portfolio
read.u: With short selling
say.ok: To earn an expected return of {m}, the smallest volatility is {v}, which is {d} lower than the single asset with the closest return, {a} ({av}).
say.worse: To earn an expected return of {m}, the smallest volatility is {v}. The target is already near the single asset {a}, so the combination helps little.
say.out: The target return is outside the range of the four assets: it cannot be reached without short selling. With short selling allowed, the smallest volatility is {u}.
w.item: {a} {w}
:::

With the default parameters, the global minimum-variance portfolio (no short selling) has volatility {=ch2.gv} and expected return {=ch2.gm}. That is steadier than asset A, the least volatile of the four (volatility 8%), because it mixes in the parts of the other three assets that are least correlated with A. To earn 7%, the smallest volatility is {=ch2.v7}, which is {=ch2.save} points below the 16% of holding B alone. The weights are A {=ch2.w7a}, B {=ch2.w7b}, C {=ch2.w7c} and D {=ch2.w7d}. With short selling allowed, the global minimum-variance volatility falls to {=ch2.ugv}, at the cost of shorting C by {=ch2.ugc}.

The pairwise correlations between the four assets are: A–B 0.2, A–C 0.3, A–D 0.1, B–C 0.6, B–D 0.3, C–D 0.4. They were chosen to make the chart readable; they do not represent any real asset class.

Limits of the model: it is a one-period model that looks only at expected return and variance (it assumes investors care only about those two numbers, or that returns are close to normal). μ and Σ are treated as known; chapter 6 explains that this is the weakest link in the whole method. There are no transaction costs or taxes. {.take}

## Add a risk-free asset: in the model everyone holds the same portfolio {#ch3}

::: strings
toc: The capital market line and the Sharpe ratio
:::

Under this model's assumptions (only means and variances matter, and you can lend and borrow at the risk-free rate), there is only one best risky portfolio: the point where a line from the risk-free rate touches the efficient frontier. Everyone holds that portfolio. How bold you are only decides how much you hold; the rest sits in the risk-free asset, or you borrow to hold more. The slope of the line is the Sharpe ratio. {.law}

If you can only choose along the efficient frontier, you must trade "steadier" against "higher return", and each person picks a different point. Now add a certain option: a government bond or deposit paying r<sub>f</sub> with no volatility. Put part of your money in it and the rest in some risky portfolio P, and the combined portfolio lands on the straight line joining (0, r<sub>f</sub>) and P: expected return and volatility both scale in proportion.

The steeper the line, the better: at the same volatility it earns more return. The steepest such line touches the frontier at a tangent point, which is called the **tangency portfolio**; the line is the **capital market line**. Its slope is

S = (μ<sub>p</sub> − r<sub>f</sub>) / σ<sub>p</sub>  tangency weights w* ∝ Σ⁻¹(μ − r<sub>f</sub>·1)  maximum Sharpe ratio = √[(μ − r<sub>f</sub>)ᵀΣ⁻¹(μ − r<sub>f</sub>)] {#eq .formula}

This slope is the **Sharpe ratio** (William Sharpe, 1966): for each extra point of volatility, how many extra points of excess return you earn. James Tobin stated the core result in 1958: which risky portfolio you pick has nothing to do with how much risk you dislike; your risk aversion only decides where you stand on the line. This is called **two-fund separation**.

::: diagram dg-cml keys=dg.cml
cap: Figure 3. Among the lines that start at the risk-free rate, the one tangent to the frontier is the steepest: the capital market line. To the left of the tangency point you hold part of your money in the risk-free asset; to the right you borrow to hold more of the tangency portfolio. Drawn with this page's model parameters (r<sub>f</sub> = 3%).
aria: Diagram: a straight line starting at the risk-free rate on the vertical axis and tangent to the frontier curve. The tangency point is labelled tangency portfolio; the left segment is lending and the right segment is borrowing
rf: Risk-free rate
tan: Tangency portfolio
lend: Part in the risk-free asset
borrow: Borrow to hold more
slope: Slope = Sharpe ratio
:::

::: lab ch3-model
model.title: The capital market line: drag the risk-free rate and the share you put in the risky portfolio
model.how: Drag the risk-free rate and watch the tangency point and the tangency portfolio's weights move. Then drag "Share in the tangency portfolio" to see where you stand on the line. Above 100% means borrowing at the risk-free rate to hold more of the portfolio. The asset parameters are the chapter 2 defaults (short selling allowed).
ctl.rf: Risk-free rate
ctl.a: Share in the tangency portfolio
cv.x: Annual volatility (%) →
cv.y: ↑ Expected return (%)
cv.aria: Scatter and line chart: four assets, the frontier, the tangent line from the risk-free rate, the tangency portfolio and your position on the line
leg.f: Frontier
leg.cml: Capital market line
leg.you: Your position
read.sr: Sharpe ratio of the tangency portfolio
read.w: Weights of the tangency portfolio
read.best: Highest Sharpe ratio of a single asset
read.you: Your expected return / volatility
say.lend: You put {a} in the tangency portfolio and the rest in the risk-free asset: expected return {m}, volatility {s}. At the same volatility, no portfolio on the frontier earns more.
say.all: All of it in the tangency portfolio: expected return {m}, volatility {s}, Sharpe ratio {sr}.
say.borrow: You borrowed an amount equal to {b} of your own money to hold more of the tangency portfolio: expected return {m}, volatility {s}. The Sharpe ratio is unchanged at {sr}; what changes is the volatility you carry.
:::

With the default r<sub>f</sub> = 3%: the tangency portfolio has expected return {=ch3.tm} and volatility {=ch3.ts}, a Sharpe ratio of {=ch3.sr}, and weights A {=ch3.w0}, B {=ch3.w1}, C {=ch3.w2} and D {=ch3.w3}. Among single assets, C has the highest Sharpe ratio ({=ch3.sr2}), followed by B ({=ch3.sr1}). At B's 16% volatility, the capital market line gives an expected return of {=ch3.cm16}, above B's own 7%. Half in the tangency portfolio and half in the risk-free asset gives expected return {=ch3.m50} and volatility {=ch3.s50}, with the same Sharpe ratio.

Drag r<sub>f</sub> down to 1% and the tangency point moves down and to the left: the weight of A rises to {=ch3.w0rf1}, and the maximum Sharpe ratio becomes {=ch3.srrf1}. The lower the risk-free rate, the more the steadier assets matter in the tangency portfolio. This is one channel through which interest rates affect asset prices; for how the interest rate itself is set, see [[why-one-rate-moves-everything]].

**How high is a good Sharpe ratio?** There is no absolute threshold; it can only be compared over the same period and for the same kind of asset. An annualised Sharpe ratio depends on the measurement frequency (a monthly Sharpe × √12 gives the annual figure, provided monthly returns are uncorrelated). Whether fees are deducted, and which risk-free rate is used, also change it. The next chapter explains a more basic problem: it is hard to measure accurately.

Limits of the model: it assumes you can borrow and lend without limit at one risk-free rate. In practice borrowing costs more, and the line bends downward to the right of the tangency point. The Sharpe ratio counts all volatility as equally bad, without distinguishing upside from downside swings, and it cannot see fat tails or rare large losses. Strategies that sell options often look excellent on the Sharpe ratio until the losses arrive (see [[a-fair-price-for-a-bet#ch8]]). {.take}

## How many years to measure a Sharpe ratio {#ch4}

::: strings
toc: How many years to measure a Sharpe ratio
:::

Measuring an annualised Sharpe ratio from T years of monthly data gives a standard error of about √[(1 + S²/24) / T], which is roughly 1/√T. A strategy with a true Sharpe ratio of 0.5 measured over 10 years has 95% of its results between −0.12 and 1.12. If you test 20 worthless strategies and report only the best one, its measured Sharpe ratio has a median of about 0.58. {.law}

A fund manager has beaten the risk-free rate by 6% a year for the past ten years, with volatility of 12%, giving a Sharpe ratio of 0.5. Does that prove skill? If the true Sharpe ratio is 0.5, the number he measures in the next ten years will also jump across a wide range. If the true Sharpe ratio is 0, he still has a fair chance of measuring 0.5 by luck.

The average of monthly returns has an error, and its standard error is σ/√n ([[numbers-lie#c2|small samples swing more]]). The Sharpe ratio is the average divided by the standard deviation. Andrew Lo (2002) showed that when returns are independent and identically distributed, the standard error of a per-period Sharpe ratio estimated from n periods is about √[(1 + s²/2) / n]. Converting to an annual figure (q periods a year, S = s√q, n = qT) gives:

SE(Ŝ) ≈ √[(1 + S²/(2q)) / T]  monthly data, q = 12 {#eq .formula}

S²/(2q) is small, so the error depends almost entirely on the number of years T, and barely on how often you measure within the year: switching from monthly to daily data does not make the error on the average any smaller.

::: lab ch4-model
model.title: How widely a measured Sharpe ratio scatters
model.how: Set a strategy's true Sharpe ratio, the number of years of data, and how many strategies you tried in total (each has the same true Sharpe ratio, and you report only the best one that measured highest). The histogram shows the Sharpe ratios reported in 400 repeated experiments; the white line is the true value and the gold line is the median. Press "Draw again" for a new set of random numbers.
ctl.s: True Sharpe ratio
ctl.t: Years of data
ctl.k: Number of strategies tried
cv.x: Reported annualised Sharpe ratio →
cv.y: ↑ Share of experiments
cv.aria: Histogram: the distribution of Sharpe ratios reported across 400 experiments, with vertical lines at the true value and the median
leg.true: True value
leg.med: Median reported value
read.se: Standard error for one strategy (theory)
read.band: 95% range for one strategy
read.med: Median reported value
read.gt1: Share of reported values above 1
say.one: True Sharpe ratio {s} with {t} years of data: 95% of the measured values fall between {lo} and {hi}. {neg} of the experiments measured a negative number, and {gt1} measured above 1.
say.many: Trying {k} strategies whose true Sharpe ratio is {s} and reporting only the best one: the median reported value is {med}, {d} above the true value. This is what the "best backtest" usually looks like.
:::

True Sharpe ratio 0.5 with 10 years of data: the theoretical standard error is {=ch4.se}, and the 95% range is {=ch4.lo} to {=ch4.hi}; in the model's 400 experiments, {=ch4.neg} measured a negative number. To cut the standard error to 0.1 you would need {=ch4.t01} years of data, and a market or strategy rarely stays unchanged for a century.

Drag the true Sharpe ratio to 0 and the number of strategies tried to 20: the median reported value is {=ch4.k20sim} (the theoretical median is {=ch4.k20}), higher than the 0.5 of the skilled strategy above. With 100 strategies tried, the theoretical median is {=ch4.k100}. This is what [[numbers-lie#c4|multiple comparisons]] look like in investing: backtests are free, and after trying dozens of parameter combinations, something will look good. David Bailey and Marcos López de Prado (2014) turned this correction into the "deflated Sharpe ratio": based on the number of trials, raise the [[hypothesis-testing|significance threshold]]. The same problem appears in academic research: of the hundreds of "significant" stock factors, how many are real? That is the subject of [[what-a-stock-is-worth#ch7|the factor chapter of "What a Stock Is Worth"]], and of the debate in chapter 10 of this essay.

Limits of the model: monthly returns are independent, normal and have constant parameters. Real returns have fat tails and autocorrelation; Lo (2002) gives a correction for autocorrelation, and the standard error is usually larger. In this model the K strategies are independent of each other; in real backtests they are often highly correlated, so the effective number of independent trials is smaller than the number of parameter combinations. {.take}

## If everyone holds the tangency portfolio: CAPM in one line {#ch5}

::: strings
toc: Where CAPM comes from
:::

If everyone agrees on μ and Σ and holds the chapter 3 tangency portfolio, then the tangency portfolio is the whole market. Each asset's excess return then equals its β with respect to that portfolio times the market's excess return. CAPM is not a separate assumption; it is a property of the tangency portfolio. {.law}

Within the chapter 3 model this can be checked directly. The tangency portfolio satisfies μ − r<sub>f</sub>·1 = λ·Σw*. Expanding this asset by asset:

μ<sub>i</sub> − r<sub>f</sub> = β<sub>i</sub>·(μ<sub>T</sub> − r<sub>f</sub>), β<sub>i</sub> = Cov(R<sub>i</sub>, R<sub>T</sub>) / Var(R<sub>T</sub>) {#eq .formula}

How much an asset moves on its own matters less than how much it moves together with the tangency portfolio. That is the price of the floor from chapter 1.

::: diagram dg-sml keys=dg.sml
cap: Figure 4. With the chapter 3 default parameters, the β of each of the four assets with respect to the tangency portfolio (horizontal) and its excess return (vertical). The four points lie exactly on a straight line through the origin, whose slope is the tangency portfolio's excess return: the security market line. Computed from this page's model.
aria: Diagram: beta on the horizontal axis and excess return on the vertical axis. The four asset points lie on a straight line through the origin, and the point at beta equal to 1 is labelled tangency portfolio
x: β (against the tangency portfolio) →
y: ↑ Excess return μ − r_f
line: Security market line
t: Tangency (β = 1)
:::

With the default parameters, the β values of the four assets are: A {=ch5.b0}, B {=ch5.b1}, C {=ch5.b2} and D {=ch5.b3}; the tangency portfolio's excess return is {=ch5.ex}. C's excess return of 6% equals exactly {=ch5.b2} × {=ch5.ex}. Within this model the line is an identity and cannot deviate.

Whether this line holds in the real world is a different matter. People disagree about μ, some cannot borrow, and the market portfolio is not just stocks. Estimating β by regression, why the security market line is in practice flatter than CAPM predicts, and factors such as size and value are covered in [[what-a-stock-is-worth#ch7|the CAPM chapter of "What a Stock Is Worth"]]; how the slope is computed when estimating β is in [[regression-correlation]]. Here you only need to remember where it comes from: **only the risk that cannot be diversified away carries a price.**

Limits of the model: the four assets are the whole "market"; everyone has the same μ and Σ; and anyone can borrow without limit at r<sub>f</sub>. Remove any one of these and CAPM changes shape (Black's 1972 zero-beta version covers the case where borrowing is not possible). {.take}

## Why optimal portfolios are unstable: small input changes, large output changes {#ch6}

::: strings
toc: Estimation error
:::

Both the frontier and the tangency point need each asset's expected return μ, and μ is the hardest quantity to estimate. For an asset with 16% volatility, ten years of monthly data pin down its average annual return only to about ±5 points (one standard error). The optimiser magnifies this error into extreme weights, and the result often does worse than simple equal weights. {.law}

Using the chapter 2 defaults, if C's expected return changes from 9% to 10%, C's weight in the tangency portfolio (no short selling) jumps from {=ch6.p0} to {=ch6.p1}; if B's changes from 7% to 6%, B's weight drops from {=ch6.q0} to {=ch6.q1}. A one-point change is smaller than the error anyone makes in estimating expected returns.

How big is the error? The standard error of a mean is σ/√T (T is the number of years): with σ = 16% and T = 10 years it is {=ch6.se10}; to bring it down to 1.6 points you would need {=ch6.t16} years. Variances and correlations are much easier to estimate, and higher-frequency data makes them more precise; average returns are not. In 1989 Richard Michaud called mean-variance optimisers "error maximisers": they favour exactly the assets whose expected returns happened to be overestimated.

::: diagram dg-amp keys=dg.amp
cap: Figure 5. How estimation error passes into the optimal portfolio: the error in average returns is large (σ/√T), the error in variances is small. The optimiser divides the error in μ by a small difference in variances and magnifies it into large swings in the weights. Schematic, not to scale.
aria: Diagram: on the left, expected-return and covariance estimates with error bars; in the middle, the optimiser; on the right, weights that swing widely
in: Inputs
mu: Return μ̂: big error
cov: Covariance Σ̂: small error
opt: Optimiser Σ⁻¹μ̂
out: Weights: large swings
:::

::: lab ch6-model
model.title: Estimate the parameters from T years of data, then find the tangency portfolio
model.how: The true parameters are the chapter 2 defaults (r_f = 3%, no short selling). Each experiment generates T years of monthly returns from the true parameters, estimates μ and Σ from the sample, and finds the tangency portfolio. Each dot in the top chart is the weights from one experiment; the gold vertical line is the true optimal weight. The bottom chart shows the Sharpe ratio of each approach under the true parameters. Drag the number of years, or assume you know the true μ and only need to estimate Σ.
ctl.y: Years of data
ctl.k: What to estimate
k.both: Estimate μ and Σ
k.cov: Estimate only Σ (true μ assumed known)
cv.x: Weights →
cv.aria: Scatter chart: the tangency portfolio weight given to each asset in 200 experiments, with the true optimal weight
cv.aria2: Bar chart: the Sharpe ratio under the true parameters of the true optimum, the estimated portfolio (average), equal weights, inverse-volatility weights and the minimum-variance portfolio
bar.opt: True optimum
bar.est: Estimated portfolio
bar.eq: Equal weights 1/N
bar.iv: Weighted by 1/σ
bar.gmv: Minimum variance
read.se: Standard error of B's μ
read.est: Average Sharpe ratio of the estimated portfolio
read.eq: Sharpe ratio of equal weights
read.opt: True optimum
say.both: With {y} years of data, the estimated portfolio has an average Sharpe ratio of {e} under the true parameters; the true optimum is {o}, and equal weights, which estimate nothing, give {q}. In 80% of experiments, B's weight falls between {lo} and {hi}.
say.cov: Estimating only Σ, with μ at its true value: {y} years of data is enough, and the average Sharpe ratio is {e}, nearly equal to the optimum of {o}. The problem lies almost entirely in μ.
:::

With the default 10 years of data, across 200 [[monte-carlo|Monte Carlo]] experiments the estimated portfolio has an average Sharpe ratio of {=ch6.e10} under the true parameters. The true optimum is {=ch6.opt}, while equal weights, which estimate nothing, have {=ch6.eq}. In 80% of experiments, B's weight falls between {=ch6.lo10} and {=ch6.hi10}: from holding none to holding most of it. Even with 100 years of data, the average is only {=ch6.e100}. But if μ is set to its true value and only Σ is estimated, 10 years of data is enough to reach {=ch6.ek10}. Vijay Chopra and William Ziemba (1993) reached the same conclusion: errors in μ matter far more than errors in variances and covariances.

Equal weights do well here partly because of the parameters: the four assets' Sharpe ratios are similar. If one asset were much better than the others, equal weights would lose out. The conclusion also holds up with real data: Victor DeMiguel, Lorenzo Garlappi and Raman Uppal (2009) compared 14 optimisation methods across 7 real data sets, and none consistently beat 1/N out of sample. By their estimate, mean-variance optimisation needs about 3,000 months of data for 25 assets before it beats equal weights.

So several approaches that avoid μ are common in practice: the **minimum-variance portfolio**, which uses only Σ (in this model its Sharpe ratio is {=ch6.gmv}, because it is too heavily weighted towards the low-return asset A); weighting by inverse volatility ({=ch6.iv}), which, extended to take correlations into account, becomes **risk parity**: each asset contributes an equal share of risk; "shrinking" the sample estimates towards a simple prior (for example Ledoit–Wolf shrinkage of Σ, or Black–Litterman, which uses market weights as the prior); or simply capping the weights. None of these requires you to trust your own estimate of μ.

Limits of the model: the true parameters do not change over time, and returns are normal. In reality parameters change, and estimation error would be even larger. The comparison here is of Sharpe ratios and excludes transaction costs; the more the weights jump, the higher the turnover and costs, and the worse the estimated portfolio does. {.take}

## One period and many: volatility drag {#ch7}

::: strings
toc: Volatility drag
:::

Rise 50% and then fall 50%, and you do not return to the start: you are left with 75%. For an asset with average annual return μ and volatility σ, the long-run compound growth rate is about μ − σ²/2: at the same average return, more volatility means less in the long run. For an L-times leveraged product rebalanced daily, the growth rate is r + L(μ − r) − L²σ²/2, and the higher the leverage, the more is deducted. {.law}

The first six chapters were about one period: the average return and volatility a year from now. But money compounds period after period ([[compound-interest|compounding]]), so each period's return multiplies rather than adds. In multiplication, a fall hurts more than a rise helps: 100 rises 50% to 150, then falls 50% to 75. Over two periods the arithmetic average return is zero, yet you have lost 25%.

::: diagram dg-halves keys=dg.halves
cap: Figure 6. A 50% rise and a 50% fall give 75 whichever comes first: (1 + 0.5)(1 − 0.5) = 0.75. The arithmetic average return is 0, and the geometric average is −13.4% per period. Drawn to scale.
aria: Diagram: starting from 100, one path rises to 150 and then falls to 75; the other falls to 50 and then rises to 75
start: Start 100
up: Up 50%
dn: Down 50%
end: Both give 75
:::

In continuous time there is a clean formula. If prices follow geometric Brownian motion (see [[random-walks#ch4]]; the derivation is in [[a-fair-price-for-a-bet#ch5|chapter 5 of "How Can a Bet on the Future Have a Fair Price?"]]), with average annual return μ (arithmetic), then after T years the average wealth is e<sup>μT</sup>, but the **median** wealth is e<sup>(μ − σ²/2)T</sup>. μ − σ²/2 is how much the logarithm of wealth grows each year, the compound growth rate of the "typical" person; the σ²/2 that is lost is called **volatility drag**. The average is pulled up by a few very good paths; see [[numbers-lie#c8|means and medians in a long tail]].

g = μ − σ²/2  L-times leverage, rebalanced daily, financed at r: g<sub>L</sub> = r + L(μ − r) − L²σ²/2 {#eq .formula}

::: lab ch7-model
model.title: One index, at 1×, 2× and 3×
model.how: Choose the leverage and drag the index's average return, volatility and the number of years (the financing rate is fixed at 3%). Each simulation runs 500 daily paths; 24 of them are drawn as grey lines. The gold line is the theoretical median e^(g_L·t), and the cyan line is the theoretical average. The vertical axis is logarithmic. Watch how the median and the average separate as leverage rises.
ctl.l: Leverage
l.1: 1×
l.2: 2×
l.3: 3×
ctl.mu: Index's average annual return μ
ctl.sig: Index's annualised volatility σ
ctl.y: Years
cv.x: Years →
cv.y: ↑ Wealth (start 1, log scale)
cv.aria: Line chart: simulated wealth paths of the leveraged product, with the median and the average on a logarithmic vertical axis
leg.paths: Some paths
leg.med: Median
leg.mean: Average
read.g: Theoretical compound growth rate g_L
read.mean: Average ending value (simulated)
read.med: Median ending value (simulated)
read.below: Share of paths below the start
say.ok: {L}: the theoretical compound growth rate is {g}. After {y} years the average becomes {mean}, but the median is only {med}; {below} of paths end below the start.
say.neg: {L}: the theoretical compound growth rate is {g}, already negative. The average ending value of {mean} comes from a few lucky paths; the median is {med}, and {below} of paths end below the start.
:::

With the defaults μ = 7%, σ = 18% and r = 3%: at 1× the growth rate g is {=ch7.g1}, at 2× it is {=ch7.g2}, and at 3× only {=ch7.g3} remains, even though the 3× product's arithmetic average return is {=ch7.a3}. After 10 years, the average ending value of the 3× product is {=ch7.mean3}×, but the median is only {=ch7.med3}×, and the probability of ending below the start is {=ch7.below3t} (theoretical values). In the model's default 500 simulated paths, the average is {=ch7.mean3s}× and the median {=ch7.med3s}×, with {=ch7.below3} ending below the start. The gap from the theoretical values is sampling error from drawing only 500 paths; the average is pulled most by a few very good paths, so its error is largest.

This is **why leveraged ETFs shrink over the long run**: resetting to L times every day means taking L² times the variance every day. The product is not deceptive: its prospectus describes L times the daily return. The problem is that over many days, the product of L-times daily returns is not L times the index's cumulative return. Real products also charge management fees (how fees accumulate year by year is in [[fees-compounding]]) and financing spreads, which the model leaves out. What happens at the margin desk when leverage loses money is in chapter 9 of [[a-fair-price-for-a-bet#ch9|How Can a Bet on the Future Have a Fair Price?]].

Limits of the model: geometric Brownian motion has no fat tails and no gaps. A fall of more than 1/L in one day (33% at 3×) wipes the position out, and real products have circuit breakers and early-termination clauses. The index's μ and σ are treated as known; chapter 6 explained that μ is in fact very hard to know. For why a leveraged fund that resets daily drifts away from its multiple of the index, see [[how-leverage-cuts-both-ways#ch6|Leverage and Margin Calls Explained, chapter 6]]. {.take}

## Rebalancing: recovering a little from volatility drag {#ch8}

::: strings
toc: Rebalancing
:::

Two assets with the same long-run growth rate that are not perfectly correlated, if you regularly bring them back to a fixed split, give the portfolio a higher long-run growth rate than either one alone. The extra comes from the difference between each asset's own variance drag and the portfolio's variance drag. It is not magic "buy low, sell high": it comes from diversification reducing σ²/2. {.law}

Take two assets, each with an average return of 7% and volatility of 20%, uncorrelated. Hold one alone and its compound growth rate is 7% − 2% = 5%. Hold them half and half and keep that split: the portfolio's average return is still 7%, but its volatility is only 14.1%, and its compound growth rate is 7% − 1% = 6%. This extra 1 point is called the **diversification return** (Booth and Fama, 1992), or rebalancing return:

g<sub>portfolio</sub> − Σ w<sub>i</sub>g<sub>i</sub> = ½(Σ w<sub>i</sub>σ<sub>i</sub>² − σ<sub>p</sub>²) {#eq .formula}

To keep the split, you sell a little of what has risen and buy a little of what has fallen, which looks like buying low and selling high. But the formula makes the source clear: the gain comes from the portfolio's variance being smaller than the weighted average of the individual variances, and it is larger when correlations are lower.

::: diagram dg-rebal keys=dg.rebal
cap: Figure 7. Buy and hold (top): the weights drift with the price moves and become increasingly concentrated in the asset that rose most. Rebalancing every year (bottom): each year-end resets the split to 50/50. Schematic, not to scale.
aria: Diagram: the top row shows buy and hold, where the two-colour bars grow increasingly uneven over the years; the bottom row shows yearly rebalancing, where the split returns to half and half each year
bh: Buy and hold: weights drift
rb: Rebalance yearly to 50/50
y: End of year
:::

::: lab ch8-model
model.title: Rebalancing each year versus buying and holding, over 30 years
model.how: A's average return is 7% and both assets have 20% volatility. Drag the correlation, and how much higher B's average return is than A's each year. There are 1,000 simulated paths; the bars are the median compound growth rate of each approach. The short white marks are the theoretical values: holding one asset gives μ − σ²/2, rebalancing is computed as continuous rebalancing, and buy and hold has no equally simple formula.
ctl.rho: Correlation between the two
ctl.d: B's extra annual return over A
cv.y: ↑ Median compound growth rate (%)
cv.aria: Bar chart: the median compound growth rate over 30 years for four approaches: holding only A, holding only B, buying and holding a 50/50 split, and rebalancing each year
bar.a: Hold only A
bar.b: Hold only B
bar.bh: Buy and hold
bar.rb: Rebalance yearly
read.dr: Theoretical diversification return
read.vol: Portfolio volatility
read.rb: Rebalancing (simulated median)
read.win: Share of paths where rebalancing beats buy and hold
say.ok: Correlation {rho}: theoretical diversification return {dr}. Over 30 years, on {win} of paths the yearly-rebalanced ending value is higher than buy and hold.
say.trend: B's extra annual return of {d}: buy and hold keeps holding more and more of B, while rebalancing keeps selling it. Buy and hold's median compound growth rate already exceeds rebalancing's; rebalancing wins on {win} of paths.
:::

With the default correlation of 0: the theoretical diversification return is {=ch8.dr} points and the portfolio volatility is {=ch8.vol}. Across 1,000 paths, the median compound growth rates are: holding only A {=ch8.ga}, rebalancing yearly {=ch8.grb}, buying and holding {=ch8.gbh}; rebalancing wins on {=ch8.win} of paths. Raise the correlation to 0.5 and the diversification return halves to {=ch8.dr5} points.

The benefit depends on conditions. The larger the gap in long-run growth rates between the two assets, the more buy and hold gains: it naturally holds more and more of the winner, while rebalancing keeps selling the winner. Drag "B's extra annual return over A" to 3%, and buy and hold's median compound growth rate ({=ch8.d3bh}) overtakes yearly rebalancing ({=ch8.d3rb}); at 6%, rebalancing wins on only {=ch8.win6} of paths. Rebalancing is first a **risk control**: it keeps the split you chose and stops the portfolio from quietly becoming a different level of risk. Whether it adds return depends on the correlation and on the gap in growth rates.

Limits of the model: returns are independent, parameters are constant, and there are no transaction costs or taxes. Rebalancing happens once a year, which gives slightly less than the theoretical value for continuous rebalancing. Real asset returns may show trends or mean reversion over periods of several years; trends hurt rebalancing and mean reversion helps it, and the evidence for either is not stable. {.take}

## How much to bet: the Kelly criterion {#ch9}

::: strings
toc: The Kelly criterion
:::

The share of wealth in a risky asset that makes long-run wealth grow fastest is f* = (μ − r)/σ². Betting less grows more slowly but is much steadier; betting more grows more slowly and more bumpily; betting more than twice that share leaves long-run growth below that of taking no risk at all. But the μ in f* is exactly the quantity that chapter 6 said is hard to estimate. {.law}

A coin lands heads with 60% probability, and you bet on each toss how much you win. Bet everything each time? One tails takes you to zero. Bet 1% each time? That is too cautious. In 1956 John Kelly showed at Bell Labs that to make long-run wealth grow fastest, you should bet p − q = 20% of your current wealth each time. The argument follows from the previous chapter: in the long run it is the logarithm of wealth that grows, so you maximise the expected logarithmic growth per period (for logarithms see [[exponents-logarithms]]; for expectations see [[expected-value]]).

The continuous-time version (Merton 1969, logarithmic utility): put a fraction f of wealth in the risky asset and hold the rest at r, lending or borrowing. The compound growth rate of wealth is the formula from chapter 7:

g(f) = r + f(μ − r) − ½f²σ²  →  f* = (μ − r)/σ², g(f*) = r + (μ − r)²/(2σ²), g(2f*) = r {#eq .formula}

g(f) is a parabola with its peak at f*, and it equals r at both 0 and 2f*.

::: diagram dg-kelly keys=dg.kelly
cap: Figure 8. The compound growth rate g against the fraction bet f (chapter 7 defaults: μ = 7%, σ = 18%, r = 3%). The peak is at f* ≈ 123%. Half-Kelly captures three-quarters of the peak's excess growth; at 2f* growth returns to the risk-free rate, and further to the right it is lower still. Drawn from this page's model.
aria: Diagram: a downward-opening parabola, with the horizontal axis showing the fraction bet and the vertical axis showing the growth rate, marking the Kelly point, the half-Kelly point and the twice-Kelly point
x: Fraction bet f →
y: ↑ Compound growth rate
k: Kelly f*
h: Half Kelly
two: 2f*: back to r
rf: Risk-free rate r
:::

::: lab ch9-model
model.title: What if your estimate of μ is a little off
model.how: The true parameters are μ = 7%, σ = 18%, r = 3% (white parabola). Drag "Your estimate of μ" and your Kelly fraction follows from your estimate (the gold dashed line is the parabola as you see it). You can choose full Kelly or half Kelly. See where your actual growth rate (gold dot) falls on the true parabola.
ctl.mh: Your estimate of μ
ctl.h: How much to bet
h.full: Full Kelly
h.half: Half Kelly
cv.x: Fraction in the risky asset f →
cv.y: ↑ Compound growth rate (%)
cv.aria: Parabola chart: the true compound growth curve, your perceived curve, the fraction you chose, and the growth rate you actually get
leg.true: True g(f)
leg.you: Your g(f)
read.f: Your fraction bet
read.exp: Growth rate you expect
read.act: Actual growth rate
read.vol: Volatility you carry
say.ok: You bet {f} on μ = {mh}: you expected {ge}, the actual rate is {ga}, and the true optimum is {gs}.
say.bad: You bet {f} on μ = {mh}: you expected {ge}, but the actual rate is only {ga}, below the {r} you would get by holding the money in the risk-free asset.
:::

With the default true parameters, f* = {=ch9.f} and the highest growth rate is {=ch9.g}; at full Kelly the volatility you carry is {=ch9.vol}. The half-Kelly growth rate is {=ch9.gh}, which captures 75% of the peak's excess growth, with only half the volatility ({=ch9.volh}). If you overestimate μ as 10%, full Kelly calls for a bet of {=ch9.f10}, and the actual growth rate is {=ch9.g10}. If you overestimate it as 12%, the bet is {=ch9.f12}, which is above 2f*, and the actual growth rate falls to {=ch9.g12}, below the risk-free rate of 3%. At the same 12% overestimate, the actual half-Kelly growth rate is {=ch9.gh12}.

This is **why no one bets full Kelly**: the parabola is penalised more heavily on the right of its peak than on the left, and overestimating μ is exactly what is easiest to do (chapters 4 and 6). Edward Thorp used the Kelly criterion in casino and hedge-fund betting, and he and many practitioners recommend betting only a fraction of full Kelly. Full Kelly is also very bumpy in the short run: in the continuous-time model, the probability that wealth falls to half its starting value at some point is {=ch9.hit} (in general, the probability of falling to x times the start is x; see section 3.2 of Thorp's 2006 review; it is a [[random-walks#ch6|first-passage problem]] with drift). Half Kelly lowers that probability to {=ch9.hith}, or 1/8.

::: lab ch9-coin keys=ch9.c
model.title: A coin that is 60% heads, with a fixed fraction bet each time
model.how: 1,000 players each start at 1 and bet a fixed fraction of their current wealth each time: heads wins that amount, tails loses it. Drag the betting fraction and the number of tosses; the histogram shows the distribution of final wealth (logarithmic scale).
ctl.f: Bet each time, as a fraction of current wealth
ctl.n: Number of tosses
cv.x: Final wealth (start 1, log scale) →
cv.y: ↑ Share of players
cv.aria: Histogram: the distribution of final wealth for 1,000 players who bet a fixed fraction, with a logarithmic horizontal axis
read.g: Expected log growth per toss
read.med: Median final wealth
read.below: Players below the start
read.ruin: Lost 99% or more
say.up: Betting {f}: expected log growth of {g} per toss; after {n} tosses the median player has {med}, and {below} of players are below the start.
say.down: Betting {f}: expected log growth is {g}, which is negative. The coin is in your favour, but betting too much means most players still lose: {below} end below the start and {ruin} lose 99% or more.
:::

Betting 20%: expected log growth of {=ch9.cg} per toss, and after 200 tosses the median player has {=ch9.cmed} times the start. Betting 40%: the expected log growth becomes {=ch9.cg40}, after 200 tosses the median player has only {=ch9.cmed40}, and {=ch9.cruin40} of players lose 99% or more. Betting twice the Kelly fraction, the coin is still in your favour, but in the long run you lose.

This is not just an exercise. In 2016 Victor Haghani and Richard Dewey had 61 young people with quantitative training play this game: they started with $25, the coin was 60% heads, and the session lasted half an hour. About 30% of the participants ended up losing all of their $25 (per the abstract of their paper).

Limits of the model: Kelly answers only the question "what makes long-run wealth grow fastest?" It is not the only reasonable objective: a person may care more about avoiding a large loss in the years just before retirement (why the timing of bad years also matters once withdrawals begin is in [[how-long-will-the-money-last#ch5|chapter 5 of How Long Will the Money Last?]]). It assumes μ and σ are known and constant, and returns have no fat tails; fat tails make the optimal fraction smaller. It also assumes that position sizes can be adjusted continuously. {.take}

## Where the frontier is: November 2026 {#ch10}

::: strings
toc: Where the frontier is
:::

The mathematics of the first nine chapters is settled; the disagreement is about data. How many of the hundreds of factors that "earn excess returns" are real? How sensitive is the market to fund flows? Can machine learning extract stable expected returns from noise? Researchers disagree on all three. {.law}

Each item below is sourced (checked on 25 November 2026, rechecked on 2 December 2026) and falls into one of three groups: <span class="tag h">Established</span> the mathematics itself, or data that can be checked directly; <span class="tag m">Demonstrated</span> a result from public data and a public method, which may change with a different method; <span class="tag l">Claimed by one side</span> a researcher's judgement or a disputed conclusion, with the author named.

### What is settled {#h.est .sub3}

- <span class="tag h">Established</span> The formulas in chapters 1–3, 5, 7 and 9 are mathematical results: given μ and Σ, the frontier, the tangency portfolio, the security market line, volatility drag and the Kelly fraction are exact solutions (Markowitz 1952; Tobin 1958; Merton 1969, 1972; Kelly 1956). The dispute has never been about these formulas, but about where μ and Σ come from. {#e1}
- <span class="tag h">Established</span> The Investment Company Institute's 2025 *Investment Company Fact Book*: at the end of 2024, index mutual funds and index ETFs together accounted for 51% of US long-term fund assets (the 2024 edition gives 48% for the end of 2023). The 2026 edition: at the end of 2025, assets in the two types of index fund reached $19.1 trillion, 52% of long-term fund assets. Why index funds beat most active funds is chapter 9 of [[what-a-stock-is-worth#ch9|What a Stock Is Worth]]. {#e2}

### How many factors are real {#h.factor .sub3}

- <span class="tag m">Demonstrated</span> Hou, Xue and Zhang (*Review of Financial Studies*, 2020) re-ran 452 anomalies with a unified method. After damping the influence of micro-caps (NYSE size breakpoints, value-weighted returns), 65% fail the |t| > 1.96 threshold; with the multiple-testing threshold of 2.78, the failure rate rises to 82%. {#e3}
- <span class="tag l">Claimed by one side</span> Campbell Harvey, Yan Liu and Heqing Zhu (*Review of Financial Studies*, 2016) argue that, given that hundreds of factors have already been tried, a new factor's t-statistic should exceed 3.0; their conclusion is that most claimed discoveries in financial economics are probably false. {#e4}
- <span class="tag l">Claimed by one side</span> Jensen, Kelly and Pedersen (*Journal of Finance*, 2023) use a Bayesian model that accounts for publication bias and multiple testing, together with data covering 93 countries, and reach the opposite conclusion: most factors replicate, can be grouped into 13 themes, and hold in other countries and periods. The disagreement between the two camps is mainly about which threshold to use, how to weight, and whether replication means "same sign" or "same size". {#e5}

### How sensitive the market is to fund flows {#h.flow .sub3}

- <span class="tag l">Claimed by one side</span> Xavier Gabaix and Ralph Koijen (NBER Working Paper 28967, June 2021) propose the "inelastic markets hypothesis": institutions, bound by constraints such as fixed equity allocations, make aggregate demand for stocks very inelastic. Using granular instrumental variables, they estimate that each $1 of inflow into the stock market raises total market value by about $5. In the chapter 3 world (where everyone adjusts in line with the same μ and Σ), this number should be close to 0. If it is right, what happens to prices as passive funds grow (above: already more than half of US long-term fund assets) and flows become more concentrated is an open research question; the authors themselves call it a "hypothesis". {#e6}

### Can machine learning estimate μ {#h.ml .sub3}

- <span class="tag m">Demonstrated</span> Shihao Gu, Bryan Kelly and Dacheng Xiu (*Review of Financial Studies*, 2020) compared several machine-learning methods for predicting US stock returns. They find that tree models and neural networks perform best, and that all methods pick up the same main signals: variants of momentum, liquidity and volatility. The out-of-sample Sharpe ratios reported in the paper differ between versions, so this essay does not quote specific figures. {#e7}
- <span class="tag l">Claimed by one side</span> Kelly, Malamud and Zhou (*Journal of Finance*, 2024) propose the "virtue of complexity": models with more parameters than data points predict returns better. Stefan Nagel (NBER Working Paper 34104, 2025) replies that in that setting such models approximate a simple rule, and that the "volatility-scaled momentum" strategy they find is produced mechanically by the method: on simulated data with reversals and no momentum, the method still builds the same strategy, which then performs poorly. As of this writing, the debate has no resolution. {#e8}

### Open questions {#h.open .sub3}

- Chapter 6 says μ is hard to estimate. Machine learning uses the cross-section of thousands of stocks: can that get around the limit, or is it just a different way of overfitting? {#o1}
- Now that index funds hold more than half of US long-term fund assets, and their share keeps growing, is there still enough money left that is comparing prices with values? This matters for the premise of chapter 5: prices already reflect everyone's judgements. {#o2}
- Both the Kelly criterion and the diversification return depend on parameters staying constant. When parameters change, there is no agreed answer for how much smaller the optimal bet should be. {#o3}

The facts in this chapter are all sourced and will go out of date; for the paper's conclusions, refer to the authors' own texts. {.take}

## Five questions to ask about a "high Sharpe strategy" {#ch11}

::: strings
toc: Five questions
:::

A Sharpe ratio, a backtest curve or an "optimal allocation" is an estimate. When you read one, first ask how it was estimated, and then how its volatility was calculated. {.law}

The next time you see "annualised Sharpe of 2.0", "backtested to make money for ten years" or "optimal asset allocation", you can ask:

- How many years of data? Using the formula in chapter 4, what is the standard error? Does the interval include 0? {#q1 .qs}
- How many versions were tried before this one was picked? Is the reported result the best of them, or the one fixed in advance? (Chapter 4) {#q2}
- How sensitive is this portfolio to its assumed expected returns? If each asset's μ moves by one point, how much do the weights jump? How much better is it than equal weights? (Chapter 6) {#q3}
- Does it use leverage? How much? With g = r + L(μ − r) − L²σ²/2, what is the long-run compound growth rate, rather than the average return? (Chapters 7 and 9) {#q4}
- What does the Sharpe ratio not show? Does it sell rare large losses (for example, by selling options)? What were the worst month and the worst year? (Chapter 3) {#q5}

These questions do not tell you what to buy. They tell you how much uncertainty sits behind a number.

::: footer
**Models and sources.** Mean-variance optimisation and the efficient frontier: Markowitz, "Portfolio Selection", *Journal of Finance* 1952; closed form of the frontier: Merton, "An Analytic Derivation of the Efficient Portfolio Frontier", *JFQA* 1972. Two-fund separation: Tobin, *Review of Economic Studies* 1958. Sharpe ratio: Sharpe, "Mutual Fund Performance", *Journal of Business* 1966; CAPM: Sharpe 1964, Lintner 1965; zero-beta version: Black 1972. Standard error of the Sharpe ratio: Lo, "The Statistics of Sharpe Ratios", *Financial Analysts Journal* 2002; deflated Sharpe ratio: Bailey and López de Prado, *Journal of Portfolio Management* 2014. Estimation error: Michaud, *Financial Analysts Journal* 1989; Chopra and Ziemba, *Journal of Portfolio Management* 1993; DeMiguel, Garlappi and Uppal, "Optimal Versus Naive Diversification", *Review of Financial Studies* 2009; Ledoit and Wolf 2004; Black and Litterman 1992. Volatility drag and leverage: standard results under geometric Brownian motion. Diversification return: Booth and Fama, *Financial Analysts Journal* 1992; Fernholz, *Stochastic Portfolio Theory* 2002. Kelly criterion: Kelly, *Bell System Technical Journal* 1956; Merton, *Review of Economics and Statistics* 1969; Thorp, "The Kelly Criterion in Blackjack, Sports Betting and the Stock Market", *Handbook of Asset and Liability Management* 2006. Coin experiment: Haghani and Dewey, arXiv:1701.01427 (2016).

**Sources for the frontier chapter.** ICI, *2025 Investment Company Fact Book*, chapter 2, and *2026 Investment Company Fact Book*, chapter 2; Hou, Xue and Zhang, "Replicating Anomalies", *RFS* 33(5), 2020; Harvey, Liu and Zhu, "… and the Cross-Section of Expected Returns", *RFS* 29(1), 2016; Jensen, Kelly and Pedersen, "Is There a Replication Crisis in Finance?", *Journal of Finance* 78(5), 2023; Gabaix and Koijen, NBER Working Paper 28967, 2021; Gu, Kelly and Xiu, "Empirical Asset Pricing via Machine Learning", *RFS* 33(5), 2020; Kelly, Malamud and Zhou, "The Virtue of Complexity in Return Prediction", *Journal of Finance* 79(1), 2024; Nagel, "Seemingly Virtuous Complexity in Return Prediction", NBER Working Paper 34104, 2025.

**About this page.** The parameters of the four assets A–D and of the coin game are invented, set to make the mechanisms visible. This essay was written by an AI. It explains mechanisms only; it is not investment advice and recommends no allocation.
:::
