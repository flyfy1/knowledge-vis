---
lang: en
title: Index Funds vs. Active Management: Why Choosing Nothing Beats Most Managers · A Hands-on Essay
desc: Why does an index fund that researches nothing and simply buys the market by market value rank ahead of more than ninety percent of active fund managers over twenty years? Starting from how an index is built and why market-cap weighting needs almost no trading, this essay walks through Sharpe's arithmetic, fee compounding drag, return skewness and the handful of winners, survivorship bias, how many decades it takes to separate skill from luck, the ETF creation–redemption arbitrage band, the Grossman–Stiglitz paradox, three-party zero-sum games in less-efficient markets, the December 2026 debate on concentration and passive share, and five questions to ask when reading a fund prospectus. Six interactive models, seven diagrams. Mechanisms and evidence only, not investment advice.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.yr: {v} yrs
u.n: {v} stocks
u.bps: {v} bps
u.fund: {v} funds
:::

# Index Funds vs. Active Management: Why Choosing Nothing Beats Most Managers {#hero}

::: strings
kicker: Investment · Basics · An essay you can play with
:::

On one side, fund managers reading financial statements, visiting companies, and picking "good stocks." On the other, an index fund that picks nothing and simply buys more of whatever is already big.<br>Why does the side that picks nothing beat most professionals over the long run? {.sub}

In fund investing, there is a fact that looks backwards at first glance. In almost every other field—surgery, software, law—a trained specialist beats a simple rule-following machine. Yet in equity mutual funds, S&P's SPIVA Scorecard tracks U.S. large-cap active funds over twenty years and finds that {=ch3.sp20} of them trail the S&P 500. Stranger still, this is not because fund managers are lazy or ignorant of accounting. Often it is the opposite: there are so many smart, hard-working managers that they spend most of their energy trading against each other. This essay asks one question: **why does an index fund that picks nothing rank ahead of most active managers over the long run?** Chapter 1 starts with how an index is built and why market-cap weighting barely trades. Chapter 2 walks through William Sharpe's 1991 arithmetic: before costs, active investors as a group must equal the market, so after costs they must trail. Chapter 3 looks at the twenty-year record and how a 1% annual fee compounds away a quarter of ending wealth. Chapter 4 turns to a quieter mathematical force: stock returns are sharply right-skewed, so missing the tiny handful of big winners hurts more than avoiding losers helps. Chapter 5 simulates a thousand coin-flipping managers to see what happens to last year's champions and how fund closures create survivorship bias. Chapter 6 calculates how many decades it takes to tell true skill from luck. Chapter 7 opens the hood of an ETF to see how creation and redemption keep its price pinned to net asset value. Chapter 8 asks what happens if everyone buys index funds, leading to the Grossman–Stiglitz paradox. Chapter 9 switches the model to retail-heavy markets (such as China's A-shares), small caps, and bonds to see when active management has more room. Chapter 10 summarizes the December 2026 frontier on concentration, passive share, and the inelastic market hypothesis, and chapter 11 lists five questions to ask before buying any fund. {.lead}

**Every simulation number on this page is computed live by this page's JavaScript models; real-world figures (the SPIVA Year-End 2025 Scorecard, Bessembinder's study, and top-ten weights) are cited with dates in the footer and BRIEF.md.** Background: an introduction to DCF valuation and active management arithmetic is in [[what-a-stock-is-worth#ch9|What a Stock Is Worth, chapter 9]], fee compounding in [[fees-compounding|Fees & Compounding]], diversification in [[diversification|Diversification]], and survivorship bias and multiple comparisons in [[numbers-lie|Numbers Don't Lie]]. Written by an AI; every model is a toy that keeps only what one mechanism needs. **This essay explains mechanisms and historical evidence for education only and is not investment advice.** {.note}

## How an index is built: cap-weighting and rebalancing {#ch1}

::: strings
toc: How an index is built
:::

A market-cap-weighted index does not "pick stocks"; it assigns weights by each company's current market value, and because those weights drift automatically with stock prices, an index fund barely needs to trade unless the constituent list changes. {.law}

To see why index funds are cheap, start with how an index is constructed. Most broad benchmarks—the S&P 500, CSI 300, CSI 800, FTSE All-World—use **free-float market-capitalization weighting**. You multiply each company's freely tradable shares by its current share price to get its float market cap, sum those across all constituents, and put the same percentage of the fund into each stock as its share of the total.

That differs sharply from two other weighting schemes. **Price-weighted** indexes (such as the Dow Jones Industrial Average or the Nikkei 225) weight stocks simply by share price regardless of company size, so a stock split shrinks a giant's weight while a high-priced small stock looms large. **Equal-weighted** indexes put 0.2% into each of 500 stocks. Equal weighting sounds "more diversified," yet it carries a hidden trading cost: as soon as stocks move at different speeds, their weights drift away from 0.2%. To stay equal-weighted, the fund must periodically sell winners and buy losers—**rebalancing turnover**.

::: diagram dg-capweight keys=dg.capweight
cap: Figure 1. Market-cap weighting versus equal weighting after prices move (schematic). Three stocks start at one-third each; a year later A doubles, B stays flat, and C halves. Cap-weighted shares automatically become 4/7, 2/7, and 1/7 with zero trades, whereas an equal-weighted fund must sell A and buy C to reset back to one-third each.
aria: Schematic: after three stocks diverge, cap weighting scales automatically with zero turnover while equal weighting must sell winners and buy losers
t0: Start: 3 stocks at 100
s0: 1/3 · 1/3 · 1/3
cw: Cap-weighted: auto drift
cwNote: Becomes 4/7 · 2/7 · 1/7 (0 trades)
ew: Equal-weighted: forced reset
ewNote: Sell A, buy C → 1/3 · 1/3 · 1/3
:::

Cap weighting works the other way around. Suppose an index holds three companies, A, B, and C, each starting at $10B (one-third each). A year later, A doubles to $20B, B stays at $10B, and C halves to $5B. Total market cap is $35B, so the index weights are now 4/7, 2/7, and 1/7—and the exact shares your index fund already holds have **automatically** become 4/7, 2/7, and 1/7 of the portfolio. Not a single share had to be bought or sold.

Two consequences follow. First, cap weighting has a **structural low-turnover** advantage: S&P 500 index funds typically turn over only a few percent a year (mostly from index additions/deletions, dividend reinvestment, and share buybacks), whereas active equity funds often turn over 50% to 100%+ annually, paying commissions, bid-ask spreads, market impact, and taxable capital gains. Second, cap weighting embeds a mechanical **trend-following** rule: winners automatically grow in weight and losers shrink toward the exit. The index never "analyzes" a business, yet it lets winners compound and pushes fading companies to the margin.

Of course, indexes are not completely static. Index committees periodically review eligibility and swap out shrinking or delisted firms for rising ones—**reconstitution**. Because trillions in index money must trade the same additions and deletions around the same effective close, that forced crowding creates a small price leak, which we measure in chapters 2 and 8.

Cap weighting pushes trading friction near its physical floor: it saves money not by being cleverer, but by standing still. {.take}

## The arithmetic of active management: market return minus costs {#ch2}

::: strings
toc: The arithmetic of active management
:::

Because all passive money together holds the market-cap-weighted market itself, all active money together must also earn the market return before costs; once management fees, custody, and trading friction are subtracted, the average active dollar must trail the average passive dollar by arithmetic alone. {.law}

In 1991, Nobel laureate William Sharpe published a short paper in the *Financial Analysts Journal* titled *The Arithmetic of Active Management*. It used no stochastic calculus—only weighted averages—yet no one has refuted it.

Sharpe's argument takes three steps. Treat all shares in a stock market as one pool whose total return is the "market return" (the gross return of a cap-weighted index). Split every dollar in that pool into two camps:
1. **Passive investors**: they buy and hold every stock in proportion to its market cap. Together, before fees, they **must** earn the exact market return. {#i1}
2. **Active investors**: mutual fund managers, hedge funds, proprietary desks, and individuals picking stocks. Because every share is held by either a passive or an active investor, and the passive camp takes the exact market return, the active camp **taken together** (dollar-weighted) **must** also earn the exact market return before costs. {#i2}

This is a **zero-sum game** relative to the market: if one active manager beats the market by 3 percentage points this year, other active investors (weighted by dollars) must trail by 3 percentage points. All active investors cannot beat the market before costs, any more than every student in a class can score above the class average.

Now subtract costs. Broad index ETFs charge tiny fees (often 0.03%–0.05% in the U.S., or 0.15%–0.20% in China) with minimal turnover. Active funds charge management fees, custody and distribution fees, and pay commissions and bid-ask spreads on high turnover—easily 1% to 2% or more each year. Arithmetic locks in the result:
- Before costs: aggregate active excess return = 0%. {#i3}
- After costs: aggregate active net return < aggregate passive net return. {#i4}

Two real-world nuances make the picture for **professional** active managers slightly subtler, and we build both into the lab below. First, **non-professional retail traders**: if retail investors trade actively on their own and lose gross return to professionals on the other side of their trades, then professional active managers as a subset can earn positive gross alpha—though only if those gains exceed their higher fees. Second, Lasse Heje Pedersen's **reconstitution leak**: index funds forced to trade on fixed index-change dates give up roughly 0.1% a year to nimble active traders.

::: lab ch2-model
model.title: Sharpe's arithmetic: three holders and the fee wedge
model.how: Switch between the "U.S. large-cap" and "Retail-heavy" presets, or drag passive share, professional active share, retail gross alpha, and professional fees/friction. Blue bars show gross alpha before costs; gold bars show net alpha after costs.
ctl.mkt: Market preset
mkt.us: U.S. large-cap (institutional)
mkt.ashare: Retail-heavy (e.g. A-shares)
ctl.p: Passive index share
ctl.pro: Professional active share
ctl.reta: Retail / other active gross alpha
ctl.fee: Pro fee & trading friction
cv.y: ↑ Annualized excess return vs. market
cv.aria: Grouped bar chart comparing gross and net excess returns for passive, professional active, retail, and all active money
leg.gross: Gross alpha (before costs)
leg.net: Net alpha (after costs)
grp.pass: Passive
grp.pro: Pro active
grp.ret: Retail / other
grp.act: All active
read.proGross: Pro gross alpha
read.proNet: Pro net alpha
read.passNet: Passive net alpha
read.actNet: All-active net alpha
say.beats: Here, pros ({pro}) extract {gp} gross alpha from retail ({ret}), leaving {np} net—ahead of passive at {pass}. Yet all active money combined still nets {act}.
say.trails: Here, pros ({pro}) earn only {gp} gross alpha; after fees they net {np}, trailing passive at {pass}. All active money combined nets {act}.
:::

At the default "U.S. large-cap" settings (passive {=ch2.p}, pro active {=ch2.pro}, retail/other {=ch2.ret}), even if retail investors lose 1.50% a year gross and index funds leak 0.10% at reconstitutions, spreading that gain across the {=ch2.pro} pro camp gives them only {=ch2.gPro} gross alpha. Subtracting 1.00% in fees and friction drops pro net alpha to {=ch2.nPro}, still behind passive's {=ch2.nP}. And the rightmost bar sums pros and retail together: all active money combined nets {=ch2.nAct}.

Drag pro fees down toward 0.3%, or switch to the "Retail-heavy" preset (which chapter 9 examines in detail). One rule jumps out: **for professional active managers as a group to beat index funds after fees, the market must contain enough non-professional counterparties willing to lose money steadily, and the pros' own fees cannot eat up the whole transfer.**

Sharpe's arithmetic is not an empirical tendency; it is an accounting identity. As long as active funds charge higher fees and trade more, their aggregate average must trail low-cost index funds. {.take}

## The historical record and fee drag: how 1% eats a quarter {#ch3}

::: strings
toc: Historical record and fee drag
:::

The accounting identity shows up in real data year after year; over decades, an innocent-looking 1% annual fee compounds into roughly a quarter of your ending wealth. {.law}

Sharpe's arithmetic describes dollar-weighted averages. We can also count heads: over 1, 5, 10, and 20 years, what fraction of active funds actually beat their benchmark index?

S&P Dow Jones Indices publishes the **SPIVA (S&P Indices Versus Active) Scorecard** twice a year, tracking active funds against their benchmarks while keeping liquidated and merged funds in the denominator (without that correction, survivorship bias distorts the picture—see chapter 5). In the Year-End 2025 U.S. Scorecard (data through December 31, 2025), the share of U.S. large-cap active funds trailing the S&P 500 is:

::: diagram dg-spiva keys=dg.spiva
cap: Figure 2. Share of U.S. large-cap active funds trailing the S&P 500 (SPIVA Year-End 2025, through 2025-12-31, including closed/merged funds): 78.78% over 1 year, 66.84% over 3, 88.96% over 5, 85.59% over 10, 89.93% over 15, and 92.89% over 20 years.
aria: Bar chart: share of U.S. large-cap active funds trailing the S&P 500 rises from 79% at 1 year to 93% at 20 years
y1: 1y
y3: 3y
y5: 5y
y10: 10y
y15: 15y
y20: 20y
:::

The climb is stark: {=ch3.sp1} trail over 1 year, {=ch3.sp5} over 5 years, {=ch3.sp10} over 10 years, and {=ch3.sp20} over 20 years. Out of {=ch3.n20} large-cap funds at the start of the 20-year window, only {=ch3.surv} survived to the end; two-thirds were liquidated or merged away. On an equal-weighted basis (including closed funds), large-cap active funds returned {=ch3.ew} annualized over those twenty years against {=ch3.sp500} for the S&P 500—a gap of more than two percentage points a year.

Why does the failure rate march toward 90%+ as the horizon lengthens? Two forces work together: random luck shrinks with the square root of time, while **fee drag** is deducted every single year and magnified by compounding.

Many investors misread a fund's expense ratio: "If my fund earns 7% gross and charges 1%, I'm just giving up one-seventh of my return, right?" No. The fee is not taken once from the final profit; it is taken **every year from total assets** (principal plus past gains). The 1% skimmed in year 1 never compounds for the next 29 years. After T years, the fraction of wealth you keep is `((1 + r − f) / (1 + r))ᵀ`, not `1 − f / r` (see [[fees-compounding|Fees & Compounding]]).

::: lab ch3-model
model.title: Fee compounding drag: what 1% a year takes over decades
model.how: Drag gross annual return, annual fee, and holding horizon. The blue curve shows gross growth; the gold curve shows net growth after fees; the shaded wedge is wealth eaten by fees.
ctl.r: Gross annual return r
ctl.f: Annual fee f
ctl.t: Horizon T
cv.x: Years held →
cv.y: ↑ Multiple of initial capital
cv.aria: Line chart: gross and net compounding curves diverge exponentially over time
leg.gross: Gross (1+r)ᵀ
leg.net: Net (1+r−f)ᵀ
read.w0: Gross ending multiple
read.w1: Net ending multiple
read.lost: Share of ending wealth lost
read.qyr: Year fees take 25%
say.heavy: Over {t} at {f} a year, fees take {lost} of ending wealth—and {gl} of cumulative gains. Compounding works for fees just as it works for you.
say.light: Over {t} at {f} a year, fees take {lost} of ending wealth ({gl} of cumulative gains). Lower fees and shorter horizons keep the curves close.
:::

At the defaults (7% gross return, 1% annual fee, 30 years): $1 grows to {=ch3.w0}× without fees, but only {=ch3.w1}× after a 1% fee. That is {=ch3.lost} of total ending wealth gone; by year {=ch3.qyear}, fees have already consumed a full quarter of what you would have had. Measured against investment gains alone, a 1% fee takes {=ch3.gainLost} of total profit over 30 years.

Put that beside the SPIVA numbers and the 20-year failure rate makes immediate sense. Even if a manager genuinely has +0.5% a year of stock-picking skill, charging 1.5% in total fees and friction leaves the investor trailing a 0.05% index fund by 0.95% every year. Over decades, that persistent fee hurdle buries modest skill.

A fee is not a one-time ticket at the door; it is a pair of scissors snipping your compounding rate every year, and the gap grows exponentially with time. {.take}

## A few stocks carry the whole market {#ch4}

::: strings
toc: A few stocks carry the market
:::

Stock returns are sharply right-skewed: most individual stocks trail Treasury bills over their lifetimes, while a tiny fraction of huge winners pulls up the market average; concentrated active portfolios that miss those few winners tend to fall below the index even before fees. {.law}

Sharpe's arithmetic explains why active funds trail **in aggregate**. A quieter mathematical fact explains why, even **before fees**, most randomly chosen or concentrated stock portfolios trail a market-cap-weighted index: **return skewness**.

A single stock can lose at most 100%, yet its upside is uncapped—it can rise 10×, 100×, or 1,000×. Mathematically, long-horizon stock returns resemble a **lognormal distribution**. In a symmetric bell curve, the median and the mean sit together; in a right-skewed lognormal curve, a handful of giant winners pull the **mean** far to the right, leaving the vast majority of ordinary stocks below the average.

::: diagram dg-skew keys=dg.skew
cap: Figure 3. Right-skewed lognormal distribution of long-term stock returns (schematic). The median stock sits to the left of the market mean; a tiny right tail of big winners (gold) accounts for nearly all net wealth creation.
aria: Density curve: long-term stock returns trail a long right tail, leaving the median far below the index mean
med: Median stock
mean: Index mean
tail: Tiny tail of big winners
x: Long-term wealth multiple →
:::

In 2018, Arizona State University finance professor Hendrik Bessembinder published a landmark paper in the *Journal of Financial Economics* examining every U.S. common stock in the CRSP database since 1926 (over 25,000 stocks). Two findings stood out:
- Roughly four in seven stocks ({=ch4.besBelow}) had lifetime buy-and-hold returns **below one-month U.S. Treasury bills**; the single most common lifetime outcome was losing all value. {#i1}
- All net wealth created by the U.S. stock market above Treasury bills came from the best-performing {=ch4.besTop}% of stocks; the other 96% combined merely matched T-bills. {#i2}

For an active manager running a 20- or 30-stock portfolio, this creates an asymmetric trap. An index fund holds the whole market, guaranteeing it owns every single one of those top {=ch4.besTop}% winners. An active manager can skillfully avoid dozens of mediocre companies, yet if they miss just a few of the mega-winners, their portfolio slides toward the median stock and trails the index. Test this directly in the sampler below.

::: lab ch4-model
model.title: A few winners carry the market: picking N stocks vs. the index
model.how: Drag single-stock annual volatility, holding horizon, and portfolio size N. Assuming a 10% market return and 3% T-bills, the simulator draws 4,000 random equal-weighted N-stock portfolios and counts how many trail the index.
ctl.s: Single-stock volatility σ
ctl.t: Horizon T
ctl.n: Stocks picked N
cv.x: Portfolio annualized return →
cv.y: ↑ Number of portfolios
cv.aria: Histogram of annualized returns for random N-stock portfolios, mostly to the left of the gold index line
leg.dist: N-stock portfolios
leg.idx: Index mean return
leg.med: Portfolio median
read.med: Median single-stock return
read.below: Stocks trailing 3% T-bills
read.net4: Net wealth from top 4%
read.under: Portfolios trailing index
say.most: Picking {n} stocks, {under} of portfolios trail the index (median {med} vs. index {idx}). Winners are so scarce that concentrated portfolios usually miss them.
say.half: At {n} stocks, {under} still trail the index (median {med} vs. index {idx}). Broader diversification pulls the odds toward 50/50—by looking more like the index.
:::

At the defaults (40% single-stock volatility, {=ch4.idx} index return, 20-year horizon): the median single stock compounds at just {=ch4.med} a year, {=ch4.below} of stocks lag 3% T-bills, and the top 4% of stocks generate {=ch4.net4} of net market wealth—reproducing the heavy concentration Bessembinder found in historical data. Even if you randomly pick 10 stocks and hold them for 20 years (with zero fees), {=ch4.under10} of portfolios still trail the index, with a median return of {=ch4.med10}.

Drag N up to 50 and the underperformance rate eases toward 50%, because 50 stocks begin to mimic the market average. In a skewed market, **a concentrated "high-conviction" portfolio is not competing against an average stock—it is competing against the top 4% of winners.**

In a right-skewed market, buying everything guarantees you own the 4% that drive all net wealth; picking a few stocks gives most investors the median, not the mean. {.take}

## Last year's champion this year: survivorship bias and mean reversion {#ch5}

::: strings
toc: Last year's champion this year
:::

Even if every fund manager were flipping coins, a thousand managers would still produce five-year winning streaks; and once failing funds are liquidated and dropped from the table, the survivors' average looks far better than reality. {.law}

At this point a natural objection arises: "Fine, the *average* active fund trails—but I don't buy the average fund. I buy funds that ranked in the top 10% over the last three years or earned five-star ratings."

That idea runs into two walls: **mean reversion** and **survivorship bias**.

First, set true skill to zero. Imagine 1,000 active managers with zero stock-picking skill—their annual gross alpha is pure normal noise with 5% tracking error, minus a 1% annual fee. In this pure coin-flipping world, a manager's chance of beating the index in any single year is {=ch5.pBeat} (already below 50% because of the 1% fee). Yet by the law of large numbers, an expected {=ch5.st5ex} managers will still beat the index five years in a row purely by chance! And of the 250 managers in year 1's top quartile, 25% (about 62) will land in the top quartile again in year 2 purely by reshuffling.

That is why financial headlines always have "five-year market-beating star managers" to profile: with a pool of a thousand funds, luck *guarantees* streaks. Investors who pile into last year's top quartile usually experience **mean reversion** the very next year (see [[numbers-lie|Numbers Don't Lie]]).

The second wall is sneakier: **the long-term fund averages shown in many apps are inflated**. Funds that trail badly for three straight years lose assets and get liquidated or merged into better-performing siblings. Ten years later, only the lucky survivors remain in the database, pulling the apparent average up.

::: diagram dg-survivor keys=dg.survivor
cap: Figure 4. How survivorship bias works (schematic). From 100 starting funds, the worst performers are closed or merged over time; looking only at the surviving pool overstates both average returns and win rates.
aria: Schematic: losing funds are closed and removed from the sample, inflating the average of the surviving pool
t0: 100% starting funds
top: Lucky / surviving
bot: Persistent laggards
alive: Surviving pool
aliveNote: Rankings only see these (inflated)
gone: Closed / merged away
goneNote: Worst losers vanish from table
:::

Run both effects together in the simulator below. Start with zero skill, then toggle on fund closures to see survivorship bias rewrite the ledger.

::: lab ch5-model
model.title: A thousand coin-flipping managers: streaks and survivorship bias
model.how: Drag the share of skilled managers, their gross alpha, the annual fee, and tracking error. The scatter plots year-1 net excess against year-2 net excess (gold dots have true skill). Check "Close persistent laggards" to turn on survivorship bias.
ctl.sk: Share of skilled managers
ctl.a: Their gross alpha α
ctl.fee: Annual fee (all funds)
ctl.te: Tracking error σ
ctl.close: Close funds trailing >3%/yr over 3 years (survivorship bias)
cv.x: Year-1 net excess (%) →
cv.y: ↑ Year-2 net excess (%)
cv.aria: Scatter plot of year-1 vs year-2 net excess returns; with zero skill the cloud is round and uncorrelated
leg.luck: Pure-luck managers
leg.skill: Skilled managers
leg.closed: Survivorship bias on
read.streak: 5-year winning streaks
read.rep: Top-25% repeat rate
read.mean: Shown pool mean net excess
read.trail: Shown pool % trailing
say.zero: With {sk} skilled managers: {st} funds still win 5 straight years and {rep} of year-1's top quartile repeats—pure noise. Over 10 years, {trail} trail and all funds average {meanAll}.
say.some: With {sk} skilled managers (gold dots shifted up-right): {st} win 5 straight years, {rep} of top quartile repeats, and {trail} trail overall.
say.surv: Survivorship bias on: only {alive} of funds survive to year 10. True all-fund mean is {meanAll}, but survivors-only jumps to {meanAlive} and trailing share drops to {trail}.
:::

At the defaults (1,000 funds, 0% skilled, 1% fee, 5% tracking error, 10 years):
- {=ch5.st5} funds still beat the index five years in a row; {=ch5.rep} of year-1's top quartile stays in the top quartile in year 2 (right at the 25% random baseline), and {=ch5.stay} stay in the top quartile for all five years. {#i1}
- Across all 1,000 funds, the 10-year mean net excess is {=ch5.meanAll} (equal to the 1% fee), and {=ch5.trailAll} trail the index. {#i2}
- Turn on fund closures and only {=ch5.alive} of funds survive (matching the real SPIVA 20-year survivorship of {=ch3.surv}). Looking only at survivors raises the apparent mean excess from {=ch5.meanAll} to {=ch5.meanAlive} and shrinks the trailing share from {=ch5.trailAll} to {=ch5.trailAlive}—solely because losers vanished. {#i3}

Empirical studies (starting with Mark Carhart's classic 1997 *Journal of Finance* paper) confirmed this in real U.S. fund data: once you remove survivorship bias and standard risk factors, top-decile funds show almost no persistence; the only reliable persistence is among the **worst** funds, dragged down year after year by the highest fees.

Winning streaks are guaranteed by large sample sizes; chasing last year's champions usually means buying into mean reversion. {.take}

## Luck or skill: why it takes decades to tell {#ch6}

::: strings
toc: Luck or skill
:::

Reliably separating a truly skilled manager (+2% true alpha a year) from 6% annual tracking-error noise at a standard t ≥ 2 threshold requires roughly 36 years of track record—longer than most careers. {.law}

A deeper question remains: even if a small handful of managers *do* have real skill, can an investor identify them in advance from 3, 5, or 10 years of returns?

This is a textbook [[hypothesis-testing|hypothesis-testing]] problem. Suppose a manager truly has +2% annual alpha—already elite in active management—and runs a portfolio with 6% annual tracking error (a modest level of active bet; many concentrated funds run 8%–12%).

Over T years, the standard error of the manager's average excess return is `σ / √T`. Standard statistical practice asks for a t-statistic `α√T / σ ≥ 2` to rule out coincidence (a ~2.28% one-sided false-positive rate). Solving for the years needed to expect `t = 2`:

`T = (2 · σ / α)²` {.formula #f1}

Plug in `α = 2%` and `σ = 6%`: `T = (2 × 6 / 2)² = {=ch6.need}` years! Even after 20 years, the expected t-statistic is only {=ch6.t20}, giving a truly skilled manager just a {=ch6.pow} chance (statistical power) of clearing `t ≥ 2`.

Worse still is the **base-rate trap** (see [[numbers-lie|Numbers Don't Lie]]). Suppose only 2% of managers in the market have genuine +2% alpha, while 98% have zero alpha. When you screen the entire universe for funds with `t ≥ 2`, what fraction of the "statistically significant winners" you pull out are actually pure-luck false positives?

::: lab ch6-model
model.title: Skill vs. luck: statistical power and false-positive "stars"
model.how: Drag true alpha α, tracking error σ, track record T, and the true share of skilled managers π. Green shows the chance a skilled manager clears t ≥ 2 (power); red shows the share of t ≥ 2 "stars" who are actually just lucky.
ctl.a: True alpha α
ctl.te: Tracking error σ
ctl.t: Track record T
ctl.pi: Share of skilled managers π
cv.x: Track record (years) →
cv.y: ↑ Probability (%)
cv.aria: Line chart: as years grow, statistical power (green) rises slowly while the false-positive lucky share (red) declines slowly
leg.pow: Power (skilled manager clears t≥2)
leg.lucky: Share of t≥2 "stars" who are just lucky
read.need: Years needed for E[t]=2
read.tnow: Expected t at T years
read.pow: Power at T years
read.lucky: Lucky share among t≥2
say.lucky: It takes {need} years to expect t = 2. At {t}, only {pow} of skilled managers clear the bar, and {lucky} of all "stars" clearing t ≥ 2 are pure-luck false positives.
say.clear: It takes {need} years to expect t = 2. By {t}, {pow} of skilled managers clear the bar, and the lucky share among stars drops to {lucky}.
:::

At the defaults (α = 2%, σ = 6%, T = 20 years, π = 2% skilled): an unskilled manager has only a {=ch6.fp} chance of clearing `t ≥ 2`, yet because unskilled managers make up 98% of the pool while only {=ch6.pow} of the 2% skilled managers clear the bar, **{=ch6.lucky} of all 20-year "statistically significant" star funds are still pure-luck false positives.**

Drag T down to 5 years—what most fund buyers look at—and power collapses while the lucky share among stars exceeds 80%–90%. Using a false-discovery-rate framework on 1975–2006 U.S. mutual funds in the 2010 *Journal of Finance*, Laurent Barras, Olivier Scaillet, and Russ Wermers estimated that the share of funds with genuinely positive net-of-fee alpha was near zero (under 1%).

The problem is not that skilled managers cannot exist; it is that **the signal-to-noise ratio of financial returns is so low that an investor usually cannot tell the 2% skill from the 98% luck before the fact.**

Return noise is loud enough that three- or five-year rankings carry almost no statistical information about skill; by the time a record is long enough to be sure, the manager's best years are often behind them. {.take}

## How an ETF tracks its index: creation–redemption arbitrage {#ch7}

::: strings
toc: How an ETF tracks its index
:::

Unlike traditional mutual funds priced once a day, an ETF trades every second like a stock; it stays pinned to its underlying index value not because the fund manager trades, but because market makers (Authorized Participants) can swap baskets of stocks for ETF shares in a riskless arbitrage loop. {.law}

Once you see why index funds win over the long run, an engineering question follows: **how does an ETF that trades every second on an exchange keep its price close to the basket of stocks behind it?**

Before 1993, when the first U.S. S&P 500 ETF (SPY) launched, stock exchanges already had closed-end funds. Because their share count was fixed, closed-end funds routinely traded at 15% premiums or 15% discounts to the value of the stocks they held.

ETFs solved this with a two-tier market connected by **Authorized Participants (APs)**—large market makers and banks:
- **Primary market (APs only)**: an AP can deliver a basket of the index's actual constituent stocks to the ETF issuer and receive a large block (say, 50,000 shares) of newly created ETF shares (**creation**)—or hand back a block of ETF shares to receive the underlying basket (**redemption**). {#i1}
- **Secondary market (everyone)**: everyday investors and institutions trade individual ETF shares on the exchange for cash. {#i2}

::: diagram dg-etf keys=dg.etf
cap: Figure 5. ETF primary-market creation/redemption and secondary-market arbitrage (schematic). When an ETF trades above NAV by more than friction costs, APs buy the stock basket, create new ETF shares, and sell them on the exchange, pushing the price back into the band; at a discount, the loop runs in reverse.
aria: Flow diagram showing ETF issuer, Authorized Participant, and secondary market connected by in-kind creation and redemption
issuer: ETF Issuer
nav: Basket NAV
ap: AP (Maker)
arb: Create / Redeem
mkt: Exchange
px: ETF price
rule1: Prem > cost: buy basket → create ETF → sell (pushes down)
rule2: Disc > cost: buy ETF → redeem basket → sell (pushes up)
:::

Whenever the ETF's market price drifts away from the net asset value (NAV) of its stock basket, APs have a built-in profit opportunity. Suppose NAV is $100.00 and heavy buying pushes the ETF to $100.25 (+25 basis points). An AP buys the stock basket, creates ETF shares, and sells them on the exchange at $100.25—locking in the spread, provided 25 bps covers the bid-ask spreads and basket creation fees.

Those friction costs define an **arbitrage band**. Inside the band, arbitrage does not pay, so the market price can wobble slightly; outside the band, AP arbitrage steps in like two spring-loaded walls pushing the price back toward NAV.

::: lab ch7-model
model.title: ETF arbitrage band: when market price snaps back to NAV
model.how: Drag the ETF's premium/discount relative to a $100.00 NAV, the market bid-ask spread, and basket creation/redemption friction. The blue band is the no-arbitrage zone; the gold dot is the live ETF price.
ctl.prem: Premium (+) / Discount (−)
ctl.sp: Bid-ask spread
ctl.cost: Basket creation/redemption cost
cv.y: ↑ ETF price (NAV = $100.00)
cv.aria: Band chart showing the blue no-arbitrage zone around $100.00 NAV and the gold market price dot
leg.band: No-arbitrage band
leg.mkt: Live ETF price
read.band: Arbitrage band half-width
read.mkt: Live ETF price
read.act: AP action
read.ex: Arbitrage spread beyond band
act.create: Create & sell ETF (pushes down)
act.redeem: Buy & redeem ETF (pushes up)
act.hold: Inside band (no arbitrage)
say.create: Price {mkt} broke above the upper band {hi}: APs buy the stock basket, create ETF shares, and sell them for {ex} of net arbitrage profit, pushing price back down.
say.redeem: Price {mkt} broke below the lower band {lo}: APs buy discounted ETF shares, redeem them for the stock basket, and sell the stocks for {ex} profit, pulling price back up.
say.hold: Price {mkt} sits inside [{lo}, {hi}] (half-width {band}): the gap does not cover trading friction, so APs stand aside and small wobbles persist.
:::

At the defaults (5 bps spread + 10 bps basket friction = ±{=ch7.band} bps band, or [{=ch7.lo}, {=ch7.hi}]): at a 25 bps premium ({=ch7.mkt}), APs earn {=ch7.excess} bps of riskless profit after all costs, immediately creating and selling shares until the premium collapses back inside the band.

This explains two practical patterns. First, liquid large-cap ETFs (like S&P 500 or CSI 300) trade within a few basis points of NAV almost all day, whereas small-cap, high-yield bond, or cross-border ETFs have wider bid-ask spreads and higher basket costs, so their no-arbitrage bands are naturally wider. Second, in the U.S., in-kind redemptions allow ETFs to hand appreciated shares directly to APs without realizing taxable capital gains inside the fund—giving U.S. equity ETFs a structural tax edge over traditional active mutual funds in taxable accounts.

An ETF tracks its index not because a manager watches the ticker, but because APs are paid to arbitrage away any gap wider than trading friction. {.take}

## What if everyone bought index funds? {#ch8}

::: strings
toc: What if everyone indexed?
:::

If 100% of investors truly bought index funds and nobody analyzed companies anymore, prices would lose information and break down; yet real markets cannot reach 100%, because as passive share rises, mispricing profits grow for the remaining active researchers until an equilibrium stops the shift. {.law}

This is the most common question asked about indexing: "Index funds free-ride on prices set by active traders. If everyone switches to index funds, who will value companies and keep prices sensible?"

Economists Sanford Grossman and Joseph Stiglitz answered this in their 1980 paper *On the Impossibility of Informationally Efficient Markets*—the **Grossman–Stiglitz paradox**.

Their logic is sharp:
1. Gathering information, reading filings, and analyzing industries costs money and time (research cost `c`). {#i1}
2. If prices already reflected 100% of information at every instant, active researchers would earn zero excess return and could not cover `c`, so everyone would stop researching; yet if nobody researched, prices could not stay informative. {#i2}
3. Therefore, **markets cannot be perfectly efficient**. Prices must always leave just enough mispricing for marginal active researchers to earn back their research costs. {#i3}

::: diagram dg-grossman keys=dg.grossman
cap: Figure 6. Grossman–Stiglitz equilibrium (schematic). As passive share rises and fewer active analysts remain, mispricing opportunities widen and gross research alpha rises; where that curve crosses research costs is where the market settles.
aria: Curve chart: gross alpha to active research rises with passive share until it crosses the horizontal research cost line at equilibrium
cost: Research cost & fees c
alpha: Gross research alpha
eq: Equilibrium
x: Passive share →
:::

In this framework, rising passive share does not slide unchecked to 100%. As fewer people analyze fundamentals, mispricings grow larger and easier to spot, raising the payoff to active research until new capital is drawn back into active management.

Equally important is a distinction that is often blurred: **price discovery is driven by trading volume (flow), not by assets held passively (stock)**. Index funds buy and hold; they generate a tiny fraction of daily exchange turnover. Even if passive funds hold 50% of market capitalization, as long as 85%–90% of daily trading is still done by active managers, hedge funds, market makers, and individual traders, new information is still being priced in every second.

That does not mean high passive share has zero side effects. Index reconstitution effects (chapter 1) grow larger when more money trades on the same effective date, and co-movement among index members can tick up slightly—questions we revisit in chapter 10.

Index funds do free-ride on active price discovery, yet as long as mispricing pays for research, someone will always stay at the wheel—and daily trading flow matters far more for prices than passive holdings sitting still. For how such trades move the price, see [[how-a-trade-gets-done#ch4|How the Stock Market Works, chapter 4]]. {.take}

## Does active pay more in less-efficient markets? {#ch9}

::: strings
toc: Less-efficient markets
:::

Active money as a whole must trail by arithmetic, yet professional active funds as a subset can beat the index when enough retail counterparties lose money gross—a dynamic more common in retail-heavy markets (like China's A-shares), small caps, and illiquid bond segments, though high fees still eat much of the edge. {.law}

Investors outside the U.S. often ask a sharp question: "93% of U.S. large-cap funds trail over 20 years because 80%–90% of U.S. trading is institution-against-institution. What about retail-heavy markets like China's A-shares, or small-cap and bond markets?"

That question hits the nail on the head. Go back to chapter 2's **three-party** Sharpe lab and look at the split inside the active camp.

Sharpe's identity constrains **passive + professional active + retail/other = the market**. In aggregate, active money still trails after costs. Yet splitting the active camp into "professionals" and "self-directed retail" changes the picture dramatically across market structures:

1. **Retail-heavy markets (such as A-shares)**: switch chapter 2's lab to the "Retail-heavy" preset (30% passive, 25% professional active, 45% retail/other). If retail traders lose 2.00% a year gross chasing momentum, spreading that transfer over the 25% pro camp yields {=ch9.gPro} of gross alpha for professionals! Even after 1.50% in fees and friction, pros net {=ch9.nPro}—well ahead of passive's {=ch9.nP}—while **all active money combined** still nets {=ch9.nAct}. In other words, **professional active funds as a group can beat the index for stretches of time, but that alpha comes from retail losses, not from everyone getting smarter.** {#i1}
2. **Changing market structure**: as broad ETFs, quantitative funds, and institutional share grow in markets like A-shares, that retail transfer gradually narrows. Meanwhile, high turnover and style drift still cause many active funds to trail sharply during rapid style rotations, and individual fund buyers still face chapter 6's signal-to-noise problem when trying to pick the winning fund ahead of time. {#i2}
3. **Small caps and bonds**: in thinly covered small-cap equities or over-the-counter credit markets (high-yield or emerging-market bonds), information travels more slowly, and bond indexes suffer from mechanical quirks (weighting issuers by how much debt they have outstanding, and forced selling of downgraded bonds at the bottom). There, disciplined, reasonably priced active or enhanced strategies have more room to add value than in the hyper-scrutinized S&P 500—though high fees still push many active funds behind over full cycles. {#i3}

Separating "all active money" from "professional institutions" keeps you from claiming active can never win, while reminding you that its edge depends on who is on the other side of the trade and how much you pay in fees. {.take}

## The frontier (December 2026): concentration, passive share, and market elasticity {#ch10}

::: strings
toc: The frontier (December 2026)
:::

As of December 2026, the index-versus-active debate has shifted from historical win rates to three structural questions: whether ~40% top-ten concentration weakens diversification, whether passive inflows amplify valuation elasticity, and whether low-cost direct indexing will siphon assets from ETFs. {.law}

Sorting late-2026 evidence by how firmly it stands:

<span class="tag h">Established</span> **Costs and long-run arithmetic**: Sharpe's identity, fee compounding drag, right-skewed stock returns (Bessembinder), and high long-horizon active failure rates in large-cap equities have held across decades and markets.

<span class="tag m">Measured</span> **Win rates and survival**: SPIVA Year-End 2025 measured {=ch3.sp1} of U.S. large-cap funds trailing over 1 year and {=ch3.sp20} over 20 years, with only {=ch3.surv} surviving; mid-year 2026 summaries (through June 30, 2026; cited via secondary reports without opening the original PDF) still show roughly two-thirds trailing in the first half of 2026.

<span class="tag m">Measured</span> **Record index concentration**: As of December 31, 2025, the ten largest stocks in the S&P 500 made up {=ch10.top10} of the index (RBC Wealth Management, January 22, 2026; representing ~32% of index earnings)—well above the {=ch10.peak2000} peak in 2000 and the 18%–23% range of 1990–2015. Buying a "500-stock" S&P 500 fund today puts over 40 cents of every dollar into ten companies (see [[what-a-stock-is-worth#ch11|What a Stock Is Worth, chapter 11]]).

<span class="tag l">Debated</span> **The Inelastic Market Hypothesis**: Proposed by Xavier Gabaix and Ralph Koijen (2021) and actively studied into 2026, this framework argues that aggregate stock-market demand is far less elastic than textbook finance assumed: $1 of net inflow into equities may raise aggregate market value by $3 to $8. Critics ask whether automatic payroll flows into cap-weighted index funds push mega-cap valuations higher in a self-reinforcing loop; skeptics counter that active traders and corporate issuance/buybacks absorb much of that flow and that long-run elasticity estimates remain wide.

<span class="tag l">Debated</span> **Direct indexing**: With zero commissions and fractional shares, high-net-worth accounts increasingly replicate indexes directly with individual stocks to harvest tax losses or exclude sectors they already work in. Proponents claim 0.5%–1.0% in annual after-tax alpha; skeptics note that tax-loss opportunities dry up once portfolios accumulate unrealized gains without fresh cash, while advisory fees far exceed a 0.03% ETF.

<span class="tag l">Open</span> **If mega-cap concentration stays high and AI capital spending disappoints, could cap-weighted indexes lag equal-weighted or active value funds for several years as in 2000–2002?** Cycles like 2000–2007 happened before, yet timing them in advance remains as hard for active managers as ever.

Index funds are no longer a small passenger on the market; they are a major structural weight, making concentration and flow mechanics worth watching even for lifelong indexers. {.take}

## Reading a fund's prospectus: five questions before you buy {#ch11}

::: strings
toc: Reading a fund prospectus
:::

Whether you buy an index fund or an active fund, most costly mistakes happen before you click buy—when these five numbers go unchecked. {.law}

1. **What exact benchmark does it track—and how much sits in the top ten holdings?** Two "broad" funds can behave very differently when one puts 40% in ten mega-caps and another is equal-weighted; many active funds also "closet-index" while charging active fees. {#q1}
2. **What is the all-in annual cost—expense ratio plus turnover friction?** For index funds, compare total expense ratio (TER) and tracking difference; for active funds, ask how much gross alpha the manager must earn every single year just to break even with a 0.05% index fund. {#q2}
3. **Was the fund's past performance skill, style luck, or survivorship?** Compare any active fund against its *style* benchmark rather than the broad market, check whether the manager's tenure is anywhere near the decades statistics demands, and check how many sibling funds the firm quietly closed. {#q3}
4. **If it is an ETF, how wide are its bid-ask spread and typical premium/discount?** Stick to liquid, established funds for core holdings, avoid market orders in the volatile opening or closing minutes, and check real-time indicative value (IOPV) before buying niche or cross-border ETFs. {#q4}
5. **Are you buying it to compound for years—or planning to trade it every few weeks?** Sharpe's arithmetic and fee compounding only reward investors who stay invested at low cost; turning a 0.05% index ETF into a daily trading chip hands the advantage right back to spreads and timing errors. {#q5}

{.qs}

Understanding index funds versus active management does not require idolizing one or demonizing the other. Cap-weighted index funds beat most active managers over long horizons for three plain reasons: near-zero turnover and fees that leave compounding intact, automatic ownership of the tiny 4% of stocks that drive net wealth creation, and arithmetic's guarantee that the aggregate active dollar trails after costs. Active management can find more room in retail-heavy or illiquid corners, yet every buyer still faces low signal-to-noise ratios, survivorship bias, and a compounding fee hurdle every year. {.sum #sum}

::: footer
Data and models: all simulations and lab numbers are computed live by `models.js` shipped with this page, with no external database. Real-world sources: SPIVA U.S. Scorecard Year-End 2025 (S&P Dow Jones Indices, through 2025-12-31); RBC Wealth Management S&P 500 concentration note (2026-01-22, through 2025-12-31); Hendrik Bessembinder (2018), *Journal of Financial Economics* 129(3); William F. Sharpe (1991), *Financial Analysts Journal* 47(1); Sanford J. Grossman & Joseph E. Stiglitz (1980), *American Economic Review*; Laurent Barras, Olivier Scaillet & Russ Wermers (2010), *Journal of Finance*. Educational mechanisms only; not investment advice.
:::
