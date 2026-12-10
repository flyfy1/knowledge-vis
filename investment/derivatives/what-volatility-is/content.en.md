---
lang: en
title: What Volatility Is, and Whether It Can Be Traded · A Hands-on Essay
desc: An option's price contains a "volatility", and the stock's later swings are another number. Who earns the gap between them? This essay starts with measuring volatility: closing prices against daily highs and lows, how unreliable a short sample is, and the square-root-of-time rule and where it breaks. It then looks at why volatility clusters and why that fattens the tails (GARCH); how implied volatility and the VIX are computed from a strip of options; why implied volatility usually sits above the volatility that follows (the variance risk premium), so that sellers make small gains most months and occasionally lose big; the term structure, the roll cost of VIX futures, skew and the volatility of volatility; three volatility events, in February 2018, March 2020 and August 2024; and how leverage turns volatility into a drag on compounding. Six models you can work, eight diagrams. Mechanisms only, not investment advice.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pt: {v} percentage points
u.usd: ${v}
u.day: {v} days
u.x: {v}×
u.perdec: {v} per decade
:::

# What Volatility Is, and Whether It Can Be Traded {#hero}

::: strings
kicker: Investment · Derivatives · An essay you can play with
:::

An option's price has a volatility hidden inside it; the stock's later swings are another number.<br>Who earns the gap between the two? {.sub}

Anyone who sells covered calls or cash-secured puts, or turns the Wheel, deals with one number every day: the IV, the implied volatility, in the broker's app. When it is high, premiums are rich; when it is low, they are thin. But what it actually is, and whether it is the same thing as "this stock has been jumpy lately", is something few people can say. This essay asks a single question: **what is volatility, can it be measured, forecast, bought and sold, and what exactly is an option seller being paid for?** Chapters 1–3 are about volatility that has already happened: how to measure it, how long a sample has to be before you can trust it, the square-root-of-time rule that turns a day into a year and where it breaks, and why volatility clusters and fattens the tails. Chapters 4–6 are about volatility the market quotes: how implied volatility and the VIX are computed from a strip of options, why implied usually exceeds the volatility that follows (the variance risk premium), and the term structure, VIX futures, skew and the volatility of volatility. Chapter 7 looks at three volatility events, chapter 8 at how volatility eats compounding through leverage. Chapter 9 sorts out which conclusions hold up, chapter 10 is the research frontier, and chapter 11 is five questions to ask yourself before selling an option. {.lead}

**Every number here comes from this page's models: a few formulas plus simulated paths with fixed random seeds.** They are teaching toys whose parameters are assumed or set to common orders of magnitude, not fits to any market; real-market figures (the VIX's historical level, the moves in the events) are written from the author's knowledge, with sources and uncertainties listed at the end and in BRIEF.md. Background: random walks and "risk grows with the square root of time" are in [[random-walks#ch2|Random Walks and Brownian Motion, chapter 2]], the normal distribution in [[binomial-normal|Binomial to Normal]], and where volatility enters the Black–Scholes formula in [[a-fair-price-for-a-bet#ch6|How Can a Bet on the Future Have a Fair Price?, chapter 6]]. The Greeks, the theta–gamma trade and the IV crush after earnings belong to the companion essay What the Option Greeks Measure; the smile and the Heston model to [[a-fair-price-for-a-bet#ch8|chapters 8–9 of the same essay]]; and the volatility-drag formula to [[how-much-risk-is-worth-taking#ch7|How Much Risk Is Worth Taking, chapter 7]]. They are only cited here. The essay was written by an AI. **It explains mechanisms for education only and is not investment advice; selling options can lose far more than the premium collected.** {.note}

## How realised volatility is measured, and how short a sample is too short {#ch1}

::: strings
toc: Measuring volatility
:::

Volatility is the standard deviation of returns, stated per year. You cannot see it directly, only estimate it from prices. From closing prices, a month of data leaves an error of roughly plus or minus fifteen percent; from each day's high and low, the same precision takes only about a fifth as many days. {.law}

First, pin the word down. Write down a stock's daily moves, say +0.8%, −1.3%, +0.2% and so on; the standard deviation of that list is the **daily volatility**. Multiply by the square root of 252, the number of trading days in a year (about 15.9), and you have the **annualised volatility**. "This stock has a volatility of 20%" means, roughly, that over a year the standard deviation of its log return is 20%; per day that is 20% ÷ 15.9 ≈ {=ch1.d1}%. Why the square root and not 252 itself is chapter 2. For now, remember that **volatility says how hard something shakes, not which way**: a stock rising steadily can have lower volatility than one that goes nowhere in fits and starts.

Volatility that has already happened is called **realised volatility** (also historical volatility). The usual measure is **close to close**: take the last n closing prices, compute the n daily returns, take their standard deviation and annualise. The "HV20" or "HV30" in a broker's app is almost always this.

That measure has a built-in weakness: it uses one number a day. Within a day a stock can rise 2% from the open, fall 3% and close flat, and the close records only "flat". In 1980 Michael Parkinson published an idea in the Journal of Business: the day's high and low are there for free, and the distance between them, the **range**, records how far the price travelled. For a continuous random walk, the average of the squared range ln(H/L)² is exactly 4·ln2·σ², where σ² is the day's variance; divide by 4·ln2 and you have an estimate of volatility.

::: diagram dg-range keys=dg.range
cap: Figure 1. One trading day, simulated by this page's model: annual volatility 20%, a gap between the previous close and the open, then 390 one-minute steps. The close-to-close estimate looks only at the two black dots at the ends; Parkinson's range estimate uses the distance between the day's high and low (the gold bar).
aria: Line chart: a price path within one day, with the previous close, open, high, low and close marked and a vertical bar on the right for the range from high to low
prev: Prev
open: Open
hi: High
lo: Low
close: Close
range: Range
x: within the day →
y: ↑ price
:::

How different are they? Ask statistics. If the price really is a random walk with constant volatility, an n-day close-to-close estimate wobbles around the true value with a relative standard error of about 1/√(2(n−1)). For a month of 21 trading days that is {=ch1.cct}: for a stock whose true volatility is 20%, a one-month HV has about a one-in-three chance of landing outside {=ch1.lo} to {=ch1.hi}. Pushing the error down to plus or minus 5% takes {=ch1.n5} trading days, close to a year of data, and over a year volatility itself will have changed (chapter 3).

The range does far better. For a continuous random walk, one day's squared range carries as much information as about {=ch1.eff} days of squared close-to-close returns (the ratio follows exactly from the fourth moment of the range). So over the same 21 days the Parkinson estimate has a standard error of only about {=ch1.pkt}, and about {=ch1.pk5} days are enough to get within plus or minus 5%.

::: lab ch1-model
model.title: One path, two ways of measuring it
model.how: The model generates three years (750 trading days) of prices at the volatility you set, 390 steps a day. The gold line is the HV from the last n closes, the cyan line Parkinson's range estimate over the same window, the grey dashed line the truth. Drag the window and watch how much each line wobbles; raise the overnight share and see what happens to the range estimate; press "New path" to draw again.
ctl.sig: True volatility σ
ctl.n: Window n
ctl.gap: Overnight share of variance
btn.new: New path
cv.x: trading day →
cv.y: ↑ estimated annual volatility (%)
cv.aria: Line chart: two rolling volatility estimates wobble around a flat line at the true value; the closing-price estimate wobbles more
leg.true: True volatility
leg.cc: Close-to-close (HV)
leg.pk: Range (Parkinson)
read.cc: Close-to-close, average
read.ccs: Close-to-close, wobble (relative)
read.pk: Range, average
read.pks: Range, wobble (relative)
read.th: Theory: close · range
say.ok: Window {n}: the close-to-close estimate wobbles about {cs} around the true {s} (theory {ct}); the range estimate wobbles only {ps}, as if each day carried about {eff} times the information.
say.gap: The overnight gap carries {g} of the variance. The range estimate sees only what happens after the open, so it averages just {pk}, below the truth; the close-to-close estimate includes the gap and averages {cc}.
:::

On the default path (true volatility 20%, a 21-day window) the close-to-close estimate averages {=ch1.cc} and wobbles by about {=ch1.ccs}; the range estimate averages {=ch1.pk} and wobbles by only {=ch1.pks}. Drag the window down to 5 days and the gold line jumps between 10% and 30%: a one-week HV is mostly noise. Drag it to 250 days and both lines hug the truth, but in a real market volatility would long since have stopped being a constant.

The range has two weaknesses, and the lab shows both. First, it cannot see overnight. A company reports after the close and the stock opens 5% higher; that jump is not between the day's high and low. Set the overnight share to 30% and the range estimate runs low by about {=ch1.gapb} (it sees only 70% of the variance, and volatility is the square root of variance). Second, it assumes the price moves continuously. In the model a day has only 390 steps, and the peaks between steps are never recorded, so even with no gap the range estimate is about {=ch1.bias} below the truth; real trades are discrete and have a bid–ask spread, which makes the direction and size of this bias more complicated. Later researchers patched it in many ways: Garman and Klass (1980) added the open and the close, Rogers and Satchell (1991) allowed a trend, and Yang and Zhang (2000) estimated the overnight gap separately and combined the two. Later still, with tick data, Andersen, Bollerslev and others proposed at the end of the 1990s to measure a day's variance as the sum of squared five-minute returns, called **realised variance**; most academic work today uses that.

The model in this chapter assumes constant volatility, no trend and normally distributed returns, so its error bars are a lower bound: real volatility moves (chapter 3) and the tails are fatter than normal, so estimates wobble more. The range's "about five times" the efficiency is a theoretical value for a continuous random walk; on real data the efficiency is usually lower. {.take}

## From a day to a year: the square-root rule and its limits {#ch2}

::: strings
toc: The square-root rule
:::

If daily moves are uncorrelated, the variance over n days is n times one day's, and the volatility √n times. That rule converts daily, monthly and yearly volatility into one another, and the option trader's habit of "divide IV by 16" comes from it; but any correlation between moves, or any change in volatility itself, bends it. {.law}

Why the square root? Because variances add and standard deviations do not. Day one's move has variance σ², so does day two's; if they are uncorrelated, the two together have variance 2σ² and standard deviation √2·σ. After n days the standard deviation is √n·σ. It is the same reason a drunkard's distance from the lamp post grows with the square root of the number of steps ([[random-walks#ch2|Random Walks and Brownian Motion, chapter 2]]).

Option traders use the rule every day. A year has about 252 trading days and √252 ≈ {=ch2.k}, which traders round to 16. So **implied volatility divided by 16 is roughly the move the market expects in a day**: with the VIX at 20, one day's standard deviation for the S&P 500 is about {=ch1.d1}%, and a month of 21 trading days about 20% × √(21/252) ≈ {=ch2.vm}%. The other way round, a stock that typically moves 1% a day has an annual volatility of about {=ch2.a1}%. When you sell a 30-day option, converting the IV into "the one-month move implied by the price" is much more tangible than the percentage alone.

::: diagram dg-sqrt keys=dg.sqrt
cap: Figure 2. Volatility over h days, divided by "one day's volatility × √h". If daily moves are uncorrelated (white dashed), the ratio is always 1 and the square-root rule is exact. With a correlation of +0.1 between consecutive days (gold, momentum), the ratio rises with h and long-horizon risk is understated; with −0.1 (cyan, mean reversion) it falls and long-horizon risk is overstated. Drawn from this page's variance-ratio formula.
aria: Line chart: three lines start at 1; one rises to about 1.1, one stays at 1, one falls to about 0.9
pos: Correlation +0.1
zero: Uncorrelated
neg: Correlation −0.1
x: holding period h (days) →
y: ↑ actual ÷ square-root scaling
:::

The first bend: **moves are correlated**. If a rise today makes a rise tomorrow more likely (momentum), moves pile up and multi-day volatility exceeds the square-root figure; if a rise today makes a fall tomorrow more likely (mean reversion), it falls short. The size can be computed exactly: when consecutive days have correlation ρ and each extra day of separation multiplies it by ρ again, the h-day variance is h times one day's, times a "variance ratio". At ρ = +0.1 the 20-day volatility is about {=ch2.vrp} above the square-root figure; at ρ = −0.1 it is about {=ch2.vrn} below. A daily correlation of 0.1 looks negligible; over a month it is a ten-percent error. Lo and MacKinlay (1988) used exactly this variance ratio to test whether prices follow a random walk; the test and its results are in [[random-walks#ch5|Random Walks and Brownian Motion, chapter 5]]. Daily returns on broad indices are only weakly correlated and the rule works reasonably well; single stocks, small caps, crypto and illiquid assets often stray further.

The second bend: **volatility itself changes**. The rule says "if every day's variance is σ²", but calm days and wild days come in clusters (next chapter). If today is calm, scaling today's daily volatility by √252 to a year understates; in the middle of a panic it overstates. That is why implied volatility often differs by expiry, the term structure of chapter 6.

The third bend: **the rule governs the standard deviation, not the tails**. If daily returns have fatter tails than the normal, "the chance of a 5% down day" cannot be turned into "the chance of a 20% down month" by the square root. Fortunately, adding many days thins the tails, and monthly returns are closer to normal than daily ones (the central limit theorem); but if the tails are so fat that the variance does not exist, even the standard deviation loses its meaning, an extreme case covered in [[random-walks#ch5|chapter 5 of the same essay]].

The square-root rule follows directly from adding variances, provided moves are uncorrelated and the variance is constant. It is a handy conversion, not a law of nature. The variance-ratio formula here assumes only the simplest correlation structure (correlations that decay as ρ, ρ², ρ³…); real correlation structures can be more complicated and change over time. {.take}

## Volatility clusters, and the tails grow fat {#ch3}

::: strings
toc: Clustering and fat tails
:::

Big moves tend to be followed by big moves, small by small: volatility is not a constant but comes in spells. The GARCH model describes this with a one-line recursion, and in doing so it also explains why returns have so many more extreme days than the normal distribution allows. {.law}

In 1963 Benoit Mandelbrot, studying cotton prices, wrote down an observation that has been quoted ever since: large changes tend to be followed by large changes, of either sign, and small changes by small changes. Any chart of daily index returns shows it: autumn 2008 and March 2020 are dense thickets of long spikes; 2017 is a whole year of short ones. This is **volatility clustering**.

In 1982 Robert Engle wrote a model for it, **ARCH** (autoregressive conditional heteroskedasticity), to study British inflation; it earned him a share, with Clive Granger, of the 2003 Nobel prize in economics. In 1986 his student Tim Bollerslev generalised it to **GARCH**, still the most widely used volatility model. GARCH(1,1) is a single line:

tomorrow's variance = ω + α × today's squared return + β × today's variance. {#garch .formula}

It reads plainly. β is memory: how much of today's variance carries into tomorrow. α is reaction: however large today's move (in either direction), it pushes tomorrow's variance up by that much. ω is a small constant that keeps variance from falling to zero. α + β is called **persistence** and sets how long a shock takes to fade: each day a shock shrinks by the factor α + β, so it halves in ln0.5 ÷ ln(α + β) days. As long as α + β is below 1, variance eventually returns to a long-run level ω ÷ (1 − α − β).

Fitted to daily data on an index like the S&P 500, typical estimates put α between 0.05 and 0.10 and β between 0.88 and 0.94, with α + β around 0.98–0.99 (samples and specifications differ quite a bit; these are orders of magnitude). This page uses α = 0.09, β = 0.89 and a long-run volatility of 16%: persistence {=g.p}, so a shock has a half-life of about {=g.hl} trading days, roughly a month and a half.

::: lab ch3-model
model.title: A market that clusters: GARCH(1,1)
model.how: The model generates ten years (2,520 trading days) of daily returns from GARCH(1,1), with a normal shock every day. The top panel shows each day's move (grey) and plus or minus four long-run standard deviations (red dashed); the bottom panel shows the model's volatility each day. Drag α (reaction to today's move), β (memory) and the long-run volatility; set α to 0 and you have a market with constant volatility. If α + β goes above 0.995, β is lowered automatically.
ctl.a: Reaction α
ctl.b: Memory β
ctl.l: Long-run volatility
btn.new: New path
cv.x: years →
cv.y1: ↑ daily return (%)
cv.y2: ↑ annualised volatility (%)
cv.aria: Two panels: the top shows ten years of daily return spikes, with large spikes in clusters; the bottom shows a volatility curve rising and falling
leg.ret: Daily return
leg.vol: Model volatility
leg.band: ±4 long-run standard deviations
read.p: Persistence α + β
read.hl: Half-life of a shock
read.kt: Kurtosis (theory)
read.ks: Kurtosis (this path)
read.n4: Days beyond 4σ · normal expects
read.ac: Lag-1 autocorrelation of squared returns
say.ok: A shock halves in {hl}; theoretical kurtosis {kt} (the normal's is 3). Over these ten years volatility ranges from {lo} to {hi}, and {n4} days move more than four long-run standard deviations, where the normal distribution expects {e4}.
say.calm: α = 0: today's move has no effect on tomorrow, and volatility stays at {l}. Kurtosis {ks}, close to the normal's 3; {n4} days beyond four standard deviations, against {e4} expected.
say.inf: This α and β make the fourth moment of returns infinite: the theoretical kurtosis has no finite value, and the sample kurtosis on this path, {ks}, keeps growing as the sample lengthens.
:::

On the default path the model's volatility peaks at {=g.max} and bottoms at {=g.min}, although the long-run level is just 16%. The kurtosis of returns is {=g.ks}, against a theoretical {=g.kt}; the normal distribution's is 3. The correlation between today's squared return and tomorrow's is {=g.acs} (theory {=g.ac}), while the correlation of returns themselves is only {=g.acr}: **you cannot guess which way tomorrow goes, but you can roughly guess how big tomorrow's move will be from today**. That is why volatility can be forecast while direction is so hard to.

The most striking part is **where the fat tails come from**. Each day's shock in the model is standard normal, with no fat tail at all; but glue the days together, mixing the small moves of calm spells with the large moves of turbulent ones, and the overall distribution becomes peaked in the middle and heavy at both ends. Over ten years, {=g.n4} days move more than four long-run standard deviations, where the normal distribution expects {=g.e4}.

::: diagram dg-tails keys=dg.tails
cap: Figure 3. Average number of days in ten years (2,520 trading days) with moves beyond 3, 4 and 5 long-run standard deviations, on a log scale. Cyan is the normal distribution's theoretical count; gold is the average over 40 ten-year paths of this page's GARCH(1,1) model (α = 0.09, β = 0.89, normal daily shocks). The further into the tail, the wider the gap.
aria: Bar chart: three pairs of bars; the normal distribution's count falls off rapidly with the number of standard deviations, the GARCH model's much more slowly
s3: Beyond 3σ
s4: Beyond 4σ
s5: Beyond 5σ
normal: Normal
garch: GARCH model
y: ↑ days per decade
:::

Figure 3 magnifies the point. Beyond three standard deviations the normal distribution expects {=t.3n} days a decade and the GARCH model averages {=t.3g}; beyond four, {=t.4n} against {=t.4g}, about {=t.4r} times as many; beyond five, the normal distribution needs thousands of years for one such day ({=t.5n} days a decade) while the GARCH model has about {=t.5g} a decade. Real markets are more extreme still. On 19 October 1987 the S&P 500 fell about 20.5% in a day; at 16% annual volatility one day's standard deviation is about 1%, so that day was an event of roughly {=t.s87} standard deviations, to which the normal distribution assigns a probability too small to mean anything. GARCH's fat tails explain part of this; the rest needs shocks that are themselves fat-tailed (a t distribution is often used instead of the normal), price jumps, and self-reinforcing panic. How fat the tails really are, and whether they are fat enough for the variance not to exist, is in [[random-walks#ch5|Random Walks and Brownian Motion, chapter 5]].

GARCH also gives you something directly usable: **a forecast of volatility**. However far today's variance is from the long-run level, the variance expected t days ahead is (α + β)<sup>t</sup> times as far. If today is calm, expected variance drifts back up to the long-run level over the coming months; in a panic, it drifts back down. Average the expected variance over the next 30 days and take the square root, and you have a 30-day volatility forecast. The term structure of chapter 6 starts from that forecast curve.

GARCH(1,1) is a statistical description; it does not explain why volatility clusters (news arriving in bunches, chain reactions through leverage and margin, and shifts in investors' attention have all been proposed). It treats rises and falls alike, whereas real stock markets get more volatile on the way down (chapter 6), and its shocks are normal, so it still underestimates the most extreme tail. The parameters are typical orders of magnitude, not fitted values. {.take}

## Implied volatility, and how the VIX is computed {#ch4}

::: strings
toc: Implied volatility and the VIX
:::

Implied volatility is another way of writing an option's price: put the market price back into a pricing formula and solve for the volatility. The VIX is not any single option's implied volatility; it adds up a whole strip of out-of-the-money options with weights to get the market's price for the next 30 days' variance, then takes the square root. {.law}

The first three chapters were about volatility that **has happened**. The options market quotes something else: a price for volatility that **has not happened yet**. The Black–Scholes formula has five inputs, four of which you can see; only volatility has to be estimated. So the market runs the formula backwards: take an option's traded price and ask "what σ makes the formula give this price?" That σ is the **implied volatility** (IV). It is another way of writing the price, as a bond's price can be written as a yield. Chapter 6 of the companion essay What the Option Greeks Measure covers vega (an option's sensitivity to implied volatility) and the IV crush after earnings; its chapter 5 shows that someone who sells an option and delta-hedges collects a daily theta that covers moves only up to a certain size, and implied volatility sets that size. That is not repeated here; this chapter looks at how the two measures, implied and realised, relate.

::: diagram dg-window keys=dg.window
cap: Figure 4. The same "30-day volatility", measured two ways. Realised volatility stands at today and looks back at the moves that actually happened over the past 30 days; implied volatility stands at today and looks forward: it is the price the market sets on the next 30 days' moves. Only 30 days later can you tell how far that price was from what happened. Schematic.
aria: Schematic: a timeline with today in the middle; to the left, the past 30 days of realised volatility; to the right, the next 30 days of implied volatility
today: Today
past: Past 30 days
future: Next 30 days
rv: Realised volatility
iv: Implied volatility
rvh: Looks back
ivh: Prices ahead
later: Settle up in 30 days
:::

An often-ignored fact: **options on the same stock with the same expiry but different strikes imply different volatilities**. On index options, the lower the strike (the further out-of-the-money the put), the higher the implied volatility; this is the **skew**, present ever since the 1987 crash. Why, and how it relates to fat tails, is in [[a-fair-price-for-a-bet#ch8|How Can a Bet on the Future Have a Fair Price?, chapter 8]]. It raises a question: if every strike has its own "implied volatility", which one is the market's volatility quote?

The Chicago Board Options Exchange's answer is the **VIX**. The original version, launched in 1993 (now called VXO), averaged the implied volatilities of a few at-the-money options on the S&P 100. In 2003 the VIX switched to S&P 500 options and to a method that does not depend on Black–Scholes at all. It comes from late-1990s work on **variance swaps** (Demeterfi, Derman, Kamal and Zou set out the replication systematically in a Goldman Sachs research note): a strip of out-of-the-money options weighted by 1/K² exactly replicates the risk-neutral expectation of variance over the period. As a formula,

σ² = (2/T) · Σ (ΔK<sub>i</sub> / K<sub>i</sub>²) · e<sup>RT</sup> · Q(K<sub>i</sub>) − (1/T) · (F/K<sub>0</sub> − 1)², {#vix .formula}

where Q(K) is the price of the out-of-the-money option at strike K (puts below K<sub>0</sub>, calls above; K<sub>0</sub> is the strike just below the forward price F), ΔK the spacing between strikes and T the time to expiry. The VIX computes this variance for two expiries (between 23 and 37 days), interpolates to exactly 30 days, takes the square root and multiplies by 100. Why 1/K² replicates variance takes a log contract to derive; the conclusion is enough here: **each out-of-the-money option's price contains the chance that the price travels that far, and weighting by 1/K² converts those chances, strike by strike, into variance**.

::: lab ch4-model
model.title: Computing a VIX from a strip of options
model.how: An index with a forward price of 100, 30 days to expiry, an option at every dollar of strike. Each strike's implied volatility comes from a simple smile (an at-the-money level, a skew and a little curvature); option prices come from Black–Scholes and are summed by the VIX formula above. The bars are each strike's contribution to total variance (gold for puts, cyan for calls); the violet line is implied volatility. Drag the at-the-money implied volatility, the skew and the range of strikes covered.
ctl.atm: At-the-money IV
ctl.skew: Skew
ctl.rng: Strikes covered
cv.x: strike →
cv.y: ↑ contribution to variance (%)
cv.y2: violet: implied volatility
cv.aria: Bar chart: each strike's contribution to variance, larger for puts at low strikes; a violet curve shows implied volatility falling from left to right
leg.put: Put contributions
leg.call: Call contributions
leg.iv: Implied volatility
read.ix: The computed "VIX"
read.atm: At-the-money IV
read.gap: Difference
read.ps: Variance from the put side
read.far: From strikes more than 10% below
say.flat: Skew at 0, leaving a little curvature: the computed index, {ix}, differs from the at-the-money IV of {atm} by only {gap}.
say.skew: Skew {sk}: out-of-the-money puts are dearer, and the computed index, {ix}, sits {gap} above the at-the-money {atm}. {ps} of the variance comes from the put side, {far} from strikes more than 10% below the price.
:::

At the defaults (at-the-money IV 18%, skew 0.8) the computed index is {=s.ix}, {=s.gap} percentage points above the at-the-money implied volatility; {=s.ps} of the variance comes from the put side, and the deep out-of-the-money puts more than 10% below the price account for {=s.far} on their own. If the whole curve were flat, the method would return exactly that volatility: set skew and curvature to zero, cover a wide enough range of strikes, and the model gives {=s.flat}. So **the amount by which the VIX exceeds at-the-money implied volatility mostly measures the skew** (the smile's curvature at the wings adds a little), the extra price the market charges for a crash.

The range matters too. Cover only plus or minus 10% of strikes and the index drops to {=s.r10}: deep out-of-the-money options have no quotes, and the tail variance they represent is lost. The real VIX has a similar truncation rule (it stops after two consecutive strikes with no bid), so in extreme markets, deep out-of-the-money options with thin quotes and wide spreads can make the VIX jump oddly; August 2024 in chapter 7 is an example.

Finally, back to everyday language. A VIX of 20 means the options market prices the next 30 days of the S&P 500 at an annualised volatility of 20%, about {=ch1.d1}% a day (chapter 2's "divide by 16"). It is often called the "fear gauge", but it is first of all a **price**: the price of insurance. Besides an expectation of future volatility, that price includes a charge for bearing risk, which is the subject of the next chapter.

The smile in the model is an assumed curve (an at-the-money level minus skew times log-strike, plus a little curvature); option prices come from Black–Scholes at a zero interest rate, with a single expiry. The real VIX interpolates between two expiries, uses bid–ask midpoints and has specific rules for truncation and quote selection. The replication formula itself assumes the price moves continuously; when prices jump, the 1/K²-weighted portfolio differs from true variance by a small jump-related term. {.take}

## Implied usually exceeds realised: the premium for selling insurance {#ch5}

::: strings
toc: The variance risk premium
:::

On index options, implied volatility on average exceeds the volatility that is realised afterwards. The gap is called the variance risk premium: the premium buyers pay for "someone pays me when it crashes", and the seller's reward for carrying the tail risk. It makes sellers money on average, but the money comes as small sums most months and a large loss in an occasional one. {.law}

If implied volatility were just the "best guess" of future volatility, it should on average match the volatility realised afterwards: sometimes high, sometimes low. It does not. As the author recalls, the VIX has averaged roughly 19 to 20 since 1990, while the S&P 500's 30-day realised volatility over the same period averaged roughly 15 to 16; in most months the VIX is above the volatility realised over the following 30 days, and it is overtaken only in a few months of heavy falls, by a wide margin. The academic name for the gap is the **variance risk premium**. Carr and Wu (2009) measured it with the variance-swap replication of chapter 4 on indices and a number of single stocks: significant and stable for indices, weaker for single stocks. Bakshi and Kapadia (2003) saw the same thing from another angle: buying options and delta-hedging loses money on average.

Why does the premium exist? The usual explanation is **insurance**. Crashes happen precisely when everyone is hurting: stocks are falling, jobs may be at risk, margin calls are coming in. People will pay extra for assets that pay out at such times, and sellers demand extra for providing them, just as home insurance premiums exceed average claims. The skew (chapter 4) is another side of the same thing: the dearest options are exactly the out-of-the-money puts that pay only in a crash.

::: diagram dg-insure keys=dg.insure
cap: Figure 5. The payoff at expiry of selling a variance swap struck at 20 volatility points, against the volatility actually realised over the period, in points of vega notional. Below 20 the seller gains, but at most {=ins.max} points (if realised volatility is 0); at 40 the seller loses {=ins.loss40} points. Drawn from (K² − σ²)/(2K).
aria: Line chart: a downward-curving line, highest when realised volatility is 0, becoming a loss beyond 20 and falling faster further right
max: Most you can make
loss: Realised 40: big loss
k: Strike 20
x: realised volatility →
y: ↑ P&L (points)
:::

The seller's payoff is **asymmetric** by construction. Figure 5 shows the payoff from selling variance: if realised volatility is below the strike, you gain, but at most half the strike (realised volatility cannot go below zero); above the strike you lose, and because the payoff follows variance (volatility squared), you lose faster and faster. Short straddles, short strangles and short out-of-the-money puts have different shapes, but all share this "capped above, open below" profile.

The next experiment puts "makes money on average" and "occasionally loses big" on one chart.

::: lab ch5-model
model.title: Selling an at-the-money straddle every month for 20 years
model.how: At the start of each month, sell one 30-day at-the-money straddle (a call and a put, per $100 of underlying) and hold it to expiry. Each month's realised volatility wanders around 14% and clusters; the options are priced at "a fair expectation of this month's volatility + a premium". Now and then a crash month adds an extra jump to the underlying, which the option price does not include. The top panel shows each month's P&L, the bottom the running total. Drag the premium, the crash frequency and size, and press "New path" for another 20 years.
ctl.pr: Implied above fair
ctl.cr: Crash frequency
ctl.j: Crash size
btn.new: New path
cv.x: years →
cv.y1: ↑ monthly P&L ($)
cv.y2: ↑ cumulative P&L ($)
cv.aria: Two panels: the top shows 240 monthly P&L bars, mostly short gold positive bars with occasional long red negative ones; the bottom shows cumulative P&L rising slowly with a few steep drops
leg.win: Winning months
leg.loss: Losing months
leg.cum: Cumulative P&L
read.imp: Average implied volatility
read.rv: Average realised volatility
read.avg: Average monthly P&L
read.win: Share of winning months
read.worst: Worst month
read.tot: 20-year total
read.dd: Maximum drawdown
say.pos: {win} of months make money, {avg} a month on average; the worst month loses {worst}, wiping out about {k} average winning months. There were {n} crash months in 20 years; the total is {tot}.
say.neg: {avg} a month on average: a premium of {pr} does not cover the big swings and {n} crash months on this path. {win} of months still make money, yet the account loses.
:::

At the defaults (a premium of 3 volatility points, a crash once a decade on average, of −20%), average implied volatility is {=v.imp} and average realised volatility {=v.rv}. The seller makes money in {=v.win} of months, ${=v.avg} a month on average (per $100 of underlying), from an average premium of ${=v.prem} a month. The 20-year total is ${=v.tot}; but the worst month loses ${=v.worst}, wiping out about {=v.k} average winning months, and the maximum drawdown is ${=v.dd}. This path has only {=v.n} crash months. Set the premium to 0 and the same path averages ${=v.zero} a month, still with {=v.zwin} winning months. **A high win rate does not mean a positive expectation.**

In this model the premium is the only source of profit: with no premium and no crashes, the straddle is priced at a fair expectation and the long-run average P&L is close to zero (the test's average over 20,000 months is ${=v.fair}). Crash losses have to be paid for out of the premium; with the default crash setting, a premium above about {=v.be} volatility points makes the long-run average positive. But "positive on average in the long run" and "surviving the worst few months" are different things: with the same long-run average, a leveraged seller can be closed out within a month and never see the average come back. **The variance risk premium is real; it is the reward for bearing tail risk, not free money.** The long-run records of the Wheel and the put-writing indices are what this premium looks like in real markets; see [[what-the-wheel-earns#ch11|Renting Out a Stock, chapter 11]].

This experiment uses an unhedged straddle held to expiry, so each month's P&L also contains directional luck; academic studies usually delta-hedge or use variance swaps to strip out direction and look at volatility alone. The month-to-month wandering of volatility (a log autoregression) and the crash settings are assumptions; "once a decade, −20%" is an order of magnitude. Real crashes usually come with a surge in volatility that lasts more than a month, which is harder to sit through than this. {.take}

## Term structure, skew and the volatility of volatility {#ch6}

::: strings
toc: Term structure and skew
:::

Implied volatility is not one number but a surface: one line across expiries (the term structure) and one across strikes (the skew). In calm markets longer expiries sit above shorter ones; in a panic the curve inverts. VIX futures slide down this curve towards spot, so a long holder pays a "roll" every month. Volatility rises when stocks fall, and volatility itself is highly volatile. {.law}

Start with the **term structure**. The GARCH of chapter 3 gives a forecast: the further today's volatility is from its long-run level, the more future volatility will move back towards it. If today is calm (below the long-run level), average variance over the next 30 days is low and the averages over 60 and 90 days are progressively higher: the curve **slopes up**, which is called **contango**. If today is a panic (above the long-run level), the curve **slopes down**, called **backwardation**. Markets are calm most of the time, so most of the time the curve slopes up; as far as the author knows this has always been the norm for VIX futures, with inversion usually confined to sell-offs.

::: diagram dg-curve keys=dg.curve
cap: Figure 6. Two VIX-futures curves from this page's model: sloping up in a calm market (current volatility 12%, gold) and down in a panic (current volatility 40%, red), both converging on the risk-neutral long-run level (grey dashed: long-run volatility of 16% plus a premium of 2 points). The horizontal axis is months to expiry (21 trading days a month).
aria: Line chart: a gold curve rising from a low level to the right and a red curve falling from a high level, both approaching a grey dashed line
calm: Calm: contango
hot: Panic: inverted
long: Long-run level
x: months to expiry →
y: ↑ futures price (vol points)
:::

The VIX itself cannot be bought; what trades are **VIX futures** (listed in 2004) and VIX options (2006). A VIX future is a price for "the VIX on expiry day". When the curve slopes up, the one-month future is above today's VIX; if the VIX stays put for a month, the future slides all the way down to it. That loss from converging on spot is the **roll cost**. To let ordinary investors "buy volatility", from 2009 a crop of exchange-traded products (ETPs) appeared, such as VXX, that hold a daily-adjusted mix of the first two months of VIX futures. They must keep selling the cheaper near future and buying the dearer next one, paying the roll every month the curve is in contango. As far as the author knows, the cumulative loss of such products since launch exceeds 99%, through a string of reverse splits.

::: lab ch6-model
model.title: The VIX-futures curve: roll cost and a shock
model.how: The model draws the term structure of implied volatility with the GARCH forecast of chapter 3: current volatility reverts towards a long-run level, halving the gap in a "half-life" of days, and the options market's long-run level is above the true one by a premium. The VIX is implied volatility over the next 21 trading days; a future expiring τ days ahead is the 21-day implied volatility starting at τ (convexity ignored). The gold line is today's futures curve; the red dashed line is the curve after current volatility is multiplied by the "shock multiple" within a day.
ctl.v0: Current volatility
ctl.l: True long-run volatility
ctl.pr: Premium in options
ctl.hl: Half-life
ctl.sh: Shock multiple
cv.x: days to expiry →
cv.y: ↑ futures price (vol points)
cv.aria: Line chart: today's VIX futures curve and the curve after a shock, with dots at the VIX and the first- and second-month futures
leg.before: Today's curve
leg.after: After the shock
leg.pts: VIX, 1 month, 2 months
read.vix: VIX
read.f1: 1-month future
read.f2: 2-month future
read.roll: Long's monthly roll cost
read.rolly: Over a year
read.vb: VIX after the shock
read.fm: 1-month future, one day
read.inv: Daily −1× product, one day
say.contango: Contango: the one-month future at {f1} is above the VIX at {vix}. If the VIX stays put, a long loses about {roll} a month, about {ry} a year; a short collects it. In the shock the VIX rises {vm} and the future only {fm}; a daily −1× product makes {inv} in a day.
say.back: Inverted: the one-month future at {f1} is below the VIX at {vix} and the curve slopes down. Now a long "earns" about {roll} a month in roll, because the market expects volatility to fall back; a short pays it.
say.wiped: The shock lifts the VIX {vm} and the one-month future {fm} in a day: the daily −1× product loses everything and goes to zero.
:::

The defaults describe a calm market: current volatility 13%, a true long-run volatility of 16%, 2 extra points of premium in options, and a half-life of 40 trading days. The VIX is then {=c.vix}, the one-month future {=c.f1} and the two-month future {=c.f2}. If the VIX does not move for a month, the one-month future falls back to it and a long loses about {=c.roll}, about {=c.ry} over a year. Drag current volatility to 40% and the curve flips: the VIX is {=c.hvix}, the one-month future only {=c.hf1}, and the roll now "pays" a long {=c.hroll} a month. **Someone who holds VIX futures long for a long time is paying a continuous premium against a crash; someone who stays short is collecting it**, the same money as in chapter 5 in another form.

Now the **shock**. Set the multiple to 2.5: current volatility goes from 13% to 32.5% within a day, and the VIX rises {=c.vm}, to {=c.vb}; the one-month future rises {=c.fm}, less than the VIX, because the market expects it to come back down. A product that tracks the one-month future at −1× each day loses {=c.fm} that day. At a multiple of about {=c.wipe} the one-month future rises a full 100% in a day and the product goes to zero that day. Chapter 7 shows that what actually happened on 5 February 2018 was not far from this.

**Skew and the leverage effect.** Chapter 4 noted that, for a given expiry, the lower the strike the higher the implied volatility. One source is the **negative correlation** between price and volatility: when stocks fall, volatility tends to rise. In 1976 Fischer Black called this the **leverage effect**, reasoning that as a stock falls the company's debt grows relative to its equity, so the equity gets riskier; later research (Christie 1982, for example) found that this mechanism explains only part of it, and another explanation is "volatility feedback": rising volatility makes investors demand higher returns, so prices fall first. Whatever the cause, the result is very stable: the correlation between daily S&P 500 returns and daily VIX changes is, as far as the author knows, usually around −0.7 to −0.8. So for a put seller a fall is a double blow: the underlying drops (delta) and implied volatility rises at the same time (vega).

**The volatility of volatility.** The VIX itself swings wildly; its own volatility is usually several times that of the S&P 500, and Cboe publishes a VVIX index, computed from VIX options, to measure exactly that. Models in which volatility moves randomly and is negatively correlated with the price (the best known is Heston's of 1993) produce an implied volatility that slopes down from left to right with no skew put in by hand; see [[a-fair-price-for-a-bet#ch9|How Can a Bet on the Future Have a Fair Price?, chapter 9]]. For a seller, the volatility of volatility means that even if your estimate of average volatility is exactly right, volatility can spike and then fall back while you hold the position, and margin calls or stop-losses along the way can stop you from waiting for the fall.

This term-structure model has a single state variable (current volatility) reverting exponentially in GARCH fashion. It approximates futures prices by forward 21-day implied volatility, ignoring the convexity correction that arises because a future is an expectation of volatility while volatility is the square root of variance, and it does not let the premium vary with market conditions. Real VIX-futures curves are steeper and more changeable, and the roll cost varies a great deal over time. {.take}

## Three volatility events: February 2018, March 2020, August 2024 {#ch7}

::: strings
toc: Three volatility events
:::

Losses from being short volatility usually arrive within a day or two, and often not because stocks fell far but because the price of volatility jumped. Product design, hedging flows and thin quotes can all amplify a shock. {.law}

**5 February 2018: the short-volatility products that went to zero overnight.** 2017 was an unusually calm year for US stocks; the VIX fell below 10 several times, and products that were short VIX futures made money month after month and grew large. The best known was XIV, an exchange-traded note issued by Credit Suisse that tracked −1× a mix of the first two months of VIX futures each day. US stocks began to slide in early February, and on 5 February the S&P 500 fell about 4% while the VIX more than doubled in a day (closing at about 37.3 after about 17.3, a rise of about 116%, the largest one-day percentage rise in the VIX's history). The futures rose less than the VIX but still came close to doubling; XIV's indicative value fell by more than 90% after the close, and the issuer announced shortly afterwards that it would terminate the note early. A similar product, ProShares' SVXY, lost most of its value too (80–90%), and later cut its exposure from −1× to −0.5×.

How can so much go in a day? Chapter 6's model already has the arithmetic: **a daily −1× product goes to zero when the underlying rises 100% in a day**, however much it had made before. This time there was also an amplifier. These short products (and the leveraged long ones) all had to rebalance before the close by the day's move: the more the VIX futures rose, the more futures they had to buy back before the close, and many market participants believe those concentrated purchases pushed the futures higher still. As far as the author knows, this "product hedging pushes the price" mechanism has never been measured precisely; it is a widely accepted but still debated explanation.

::: diagram dg-xiv keys=dg.xiv
cap: Figure 7. What is left of a product that tracks VIX futures at −1× each day, after the futures rise 10%, 30%, 50%, 80% or 100% in a day (drawn from this page's arithmetic, no fees). A rise of 80% leaves a fifth; a rise of 100% leaves nothing, and there is no way back.
aria: Bar chart: the larger the one-day rise in futures, the less is left of the short product; at 100% it is zero
x: one-day rise in the futures →
y: ↑ value left
:::

Daily rebalancing has another, easily missed consequence: **path dependence**. If the futures rise 50% one day and fall back to where they started the next (a fall of one third), the futures are unchanged over two days; the daily −1× product loses 50% on day one and gains 33% on day two, leaving {=x.two}: a loss of {=x.drop} over the two days. The bigger the swings, the bigger this erosion; chapter 8 turns it into a formula.

**March 2020: a real crash.** As COVID-19 spread around the world, the S&P 500 fell about a third from its high on 19 February to its low on 23 March, with four intraday falls of 7% that triggered market-wide trading halts (9, 12, 16 and 18 March). On 16 March the VIX closed at about 82.7, the highest close ever, above the roughly 80.9 of November 2008 (the intraday record is still October 2008's roughly 89.5). The futures curve was deeply inverted, short-dated implied volatility far above long-dated. This time was different from 2018: the stock market itself fell a long way and kept falling for weeks, so put sellers took a triple blow from the falling underlying, soaring implied volatility and margin calls. The Wheel backtest's ledger for this period is in [[what-the-wheel-earns#ch5|Renting Out a Stock, chapter 5]].

**5 August 2024: the quote jumped; the market didn't fall much.** After the Bank of Japan raised rates, the yen surged and the "carry trade" of borrowing yen to buy higher-yielding assets was unwound in a hurry; the Nikkei 225 fell about 12% that day. Around the US open the VIX briefly rose above 65 (about 65.7), yet it closed at about 38.6, with the S&P 500 down about 3% on the day. Later analysis (including commentary Cboe itself published) pointed out that S&P 500 option quotes around the open were very thin, with wide bid–ask spreads, and because the VIX formula uses bid–ask midpoints, inflated quotes on deep out-of-the-money puts pushed the VIX very high; VIX futures rose far less. The day was a reminder that **the VIX is computed from a strip of quotes, and when the quotes are distorted, so is the index** (the truncation and weights of chapter 4).

In all three events, the models explain the arithmetic (the daily −1× product, the inverted term structure, the midpoint-weighted formula) but not the timing: nobody can know beforehand when a shock will come or how big it will be. The event figures (VIX closes, size of falls) are written from the author's and the reviewer's knowledge, not checked line by line against primary data, and only as precisely as we are confident of. {.take}

## Volatility drag: how volatility eats compounding {#ch8}

::: strings
toc: Volatility drag
:::

Returns multiply; they do not add. With the same average return, more volatility means less compounding: long-run growth is about the average return minus half the variance. Leverage multiplies the average return by L but this term by L², so leverage has a ceiling beyond which adding more loses more. {.law}

Up 50% and then down 50% averages zero, yet $100 becomes $75, because returns multiply: 1.5 × 0.5 = 0.75. In general, if each period's average return is μ and volatility σ, the long-run compound growth rate is about μ − σ²/2. The σ²/2 is called **volatility drag**. Where the formula comes from and how it relates to geometric Brownian motion is in [[how-much-risk-is-worth-taking#ch7|How Much Risk Is Worth Taking, chapter 7]]; how fees erode returns through the same compounding is in [[fees-compounding|Fees & Compounding]]. Here the point is its link to this essay's theme: **volatility is not just "risk"; it takes money directly out of long-run returns, and how much can be calculated**.

Leverage sharpens this. A position rebalanced daily to stay L times levered, borrowing at rate r, has its average return scaled to r + L(μ − r) but its variance to L²σ². Long-run growth is about

g(L) = r + L(μ − r) − L²σ²/2. {#drag .formula}

That is a downward-opening parabola. Raising L from 0, growth first rises and then falls; the peak is at L* = (μ − r)/σ², the same number as the Kelly fraction in [[how-much-risk-is-worth-taking#ch9|chapter 9 of the same essay]].

::: diagram dg-drag keys=dg.drag
cap: Figure 8. Long-run growth (annualised) of a position rebalanced daily to L× leverage, from g = r + L(μ − r) − L²σ²/2 with μ = 8% and a borrowing rate r = 3%. The three curves are for volatilities of 15%, 25% and 35%; the dots mark each peak. The higher the volatility, the lower the best leverage and the faster growth falls beyond it.
aria: Line chart: three downward-opening parabolas; the higher the volatility, the further left and lower the peak
s15: σ = 15%
s25: σ = 25%
s35: σ = 35%
x: leverage L →
y: ↑ long-run growth
:::

::: lab ch8-model
model.title: Daily-rebalanced leverage over 20 years
model.how: An asset with average annual return μ and volatility σ, with 20 years of daily returns from the GARCH of chapter 3 (clustered) or from constant volatility. The cyan line is the unlevered value, the gold line a position rebalanced daily to L× leverage (borrowing at 3%, no fees), and the grey dashed line the growth given by the formula g(L). The vertical axis is logarithmic. Drag the leverage, the volatility and the average return.
ctl.l: Leverage L
ctl.vol: Volatility σ
ctl.mu: Average annual return μ
ctl.cl: Volatility
cl.garch: Clustered (GARCH)
cl.const: Constant
cv.x: years →
cv.y: ↑ value (log scale)
cv.aria: Line chart: unlevered and levered value paths, with a straight line for the formula's growth rate
leg.one: Unlevered
leg.lev: L× levered
leg.form: Formula g(L)
read.ar: Average annual return, levered
read.fg: Formula growth g(L)
read.rv: This path's actual volatility
read.cg: L×, actual annualised
read.c1: Unlevered, actual annualised
read.w: L×, final value
say.pos: {l} leverage: the average annual return is scaled to {ar}; after volatility drag the formula gives {fg}, and this path actually compounds at {cg} ({c1} unlevered). Feeding this path's own average and volatility into the formula gives {pl}.
say.neg: {l} leverage: an average annual return of {ar} looks fine, but the drag is bigger; the formula gives {fg}. This path compounds at {cg} and after 20 years is worth {w} of the start, against {c1} a year unlevered.
say.dead: {l} leverage: on one day the loss exceeded the whole stake, and the value went to zero.
:::

The defaults are 3× leverage, an average annual return of 8% and volatility of 25%. Unlevered, the formula's long-run growth is {=d.f1}; at 3×, the average annual return rises to {=d.ar3}, but the drag is 9 × 25%² ÷ 2 ≈ 28%, and the formula gives {=d.f3}. On this simulated path the unlevered position compounds at {=d.c1} a year and the 3× position at {=d.c3}, ending with {=d.w} of the starting value. The numbers differ from the formula because this path's actual average return is {=d.mu} and its actual volatility {=d.rv}, neither equal to the parameters; feed the path's own average and volatility into the formula and you get {=d.pl3}, almost exactly the actual log growth of {=d.log3}. **The formula is not roughly right; it is right path by path**: a levered product's long-run result is almost entirely set by the average return and volatility that actually occur. With these parameters the best leverage is {=d.best}×, with growth of {=d.gbest}.

What has this to do with selling options? Three things. First, daily-rebalanced leveraged ETFs and short-volatility products all pay this drag, and the more volatile the market, the more they pay; a "3× long Nasdaq" fund does not return three times the index over the long run, and that is arithmetic, not a conspiracy. Second, selling options on margin likewise multiplies the variance of returns by L²: the straddle of chapter 5 that makes money on average month by month can, with leverage, knock the account out in its worst month. Third, conversely, **lowering volatility in itself raises compounding**: for the same average return, a less volatile portfolio grows faster in the long run. Covered calls lower a holding's volatility but also give away the upside tail, which lowers the average return; the net effect depends on whether the premium is enough, which is exactly the question Renting Out a Stock answers with a backtest.

The model assumes costless daily rebalancing, a fixed borrowing rate and no management fee; real leveraged ETFs also have fees, financing costs and tracking error. The growth formula is a continuous-time approximation that needs correction when daily returns are very large (say ±10% in a day). The GARCH version uses chapter 3's α and β. {.take}

## What held up {#ch9}

::: strings
toc: What held up
:::

Some conclusions about volatility have been confirmed again and again over decades and dozens of markets, some hold only under conditions, and some are widely repeated but do not survive scrutiny. Sorting them is how you know which can be used for decisions. {.law}

Below, the essay's conclusions are sorted by whether they hold up in reality. "Held up" means generally accepted in the literature and practice the author knows, not that there are never exceptions.

### Held up {#h.ok .sub3}

- <span class="tag h">Held up</span> **Volatility clusters.** Big moves follow big moves almost everywhere in daily data on stocks, bonds, currencies and commodities; the direction of returns is hard to predict, the size of moves partly predictable (chapter 3). {#l1}
- <span class="tag h">Held up</span> **Returns have fat tails.** Extreme daily returns are far more common than the normal distribution predicts; clustering explains part, fat-tailed shocks and jumps the rest (chapter 3). {#l2}
- <span class="tag h">Held up</span> **Implied volatility on index options averages above realised volatility.** Decades of data and indices in many countries show it; it is overtaken violently during crashes (chapter 5). {#l3}
- <span class="tag h">Held up</span> **Index skew and the leverage effect.** Since 1987 the low-strike side of index options has always been dearer; volatility rises when indices fall, and that negative correlation is very stable (chapters 4 and 6). {#l4}
- <span class="tag h">Held up</span> **Daily-rebalanced leveraged and inverse products suffer volatility drag, and a −1× product goes to zero when the underlying rises 100% in a day.** This is arithmetic (chapters 7 and 8). {#l5}

### Conditional {#h.cond .sub3}

- <span class="tag m">Conditional</span> **The square-root rule.** Broadly usable for weakly correlated broad indices; systematically off for assets with momentum or mean reversion, and in periods when volatility is changing fast (chapter 2). {#l6}
- <span class="tag m">Conditional</span> **The range is about five times as efficient as closing prices.** The same precision takes about a fifth of the days (the error shrinks to less than half, not to a fifth). That is the theoretical value for a continuous random walk; overnight gaps, discrete trading and bid–ask spreads reduce it, and improved estimators are needed (chapter 1). {#l7}
- <span class="tag m">Conditional</span> **Selling volatility pays in the long run.** The premium is real, but its size changes over time, and how much an individual investor keeps after trading costs, tied-up margin and the occasional huge loss depends on position size, underlying and execution; the premium on single stocks is weaker than on indices (chapter 5). {#l8}
- <span class="tag m">Conditional</span> **The VIX is a "fear gauge".** It is the risk-neutral price of the S&P 500's variance over the next 30 days, premium included; it can be distorted when quotes are thin (August 2024), and it is not any single stock's implied volatility (chapters 4 and 7). {#l9}

### Did not hold up {#h.no .sub3}

- <span class="tag l">Did not hold up</span> **"Implied volatility is high, so selling options is a good deal."** IV is often high because realised volatility is also high, or about to be (earnings, macro events); the comparison that matters is implied against your expectation of future realised volatility, not against the past (chapters 4 and 5). {#l10}
- <span class="tag l">Did not hold up</span> **"A strategy that wins 90% of the time is safe."** Sellers win often by construction; the expectation depends on how big the losing tenth is. In chapter 5's experiment, with no premium, more than 60% of months still make money, yet the long run loses. {#l11}
- <span class="tag l">Did not hold up</span> **"Holding VIX products long-term hedges against crashes."** The roll cost in contango makes long-volatility products shrink massively over time; they suit only short-term hedges with a clear purpose (chapter 6). {#l12}
- <span class="tag l">Did not hold up</span> **"3× leverage means 3× the return."** The average return is tripled; compound growth is not, and with high volatility it can be negative (chapter 8). {#l13}

The sorting reflects the author's understanding of the literature and of practice, not a systematic review; the size of the premium in chapter 5 and the details of the events in chapter 7 still need checking against primary sources. {.take}

## Where the frontier is (December 2026) {#ch10}

::: strings
toc: The frontier
:::

The basic facts about volatility were settled long ago. Research and argument now centre on a few places: how "rough" the path of volatility is, whether ultra-short-dated options have changed market volatility, whether the variance risk premium is still there or thinning, and how to forecast volatility with more data. Below, items are sorted into established, demonstrated and claimed; this chapter is written from the author's knowledge, with dates and figures given only as precisely as the author is confident of. {.law}

### Established: published and widely cited {#h.est .sub3}

- <span class="tag h">Established</span> **ARCH and GARCH.** Engle (Econometrica, 1982) proposed ARCH and Bollerslev (Journal of Econometrics, 1986) generalised it to GARCH; Engle received the 2003 Nobel prize in economics for it. Later variants (such as asymmetric GARCH, in which falls move volatility more than rises) sit within the same framework (chapter 3). {#e1}
- <span class="tag h">Established</span> **Realised variance.** A series of papers from the late 1990s and early 2000s by Andersen, Bollerslev, Diebold, Labys and others measured a day's variance as the sum of squared intraday returns, making volatility almost "visible" after the fact; Corsi's HAR model (2009) forecasts with realised variance at daily, weekly and monthly scales and is simple and hard to beat (chapter 1). {#e2}
- <span class="tag h">Established</span> **The variance risk premium.** Carr and Wu (Review of Financial Studies, 2009) measured it with variance-swap replication; Bollerslev, Tauchen and Zhou (Review of Financial Studies, 2009) found that it has some power to predict stock returns over the following months (chapter 5). {#e3}
- <span class="tag h">Established</span> **The VIX method.** Cboe moved to the variance-swap replication method in 2003, added weekly expiries from 2014 so it can interpolate to exactly 30 days, and in 2023 launched a one-day VIX (VIX1D) computed from same-day options (chapter 4). {#e4}

### Demonstrated: what this page's models show {#h.demo .sub3}

- <span class="tag m">Demonstrated</span> **A one-month HV has an error of about plus or minus {=ch1.cct}; the range estimate about {=ch1.pkt}** (chapter 1). {#d1}
- <span class="tag m">Demonstrated</span> **GARCH with normal shocks grows its own fat tails: about {=t.4g} days a decade beyond 4σ, against {=t.4n} for the normal** (chapter 3). {#d2}
- <span class="tag m">Demonstrated</span> **With skew, a VIX-style index exceeds at-the-money implied volatility by {=s.gap} percentage points; with too narrow a strip it reads low** (chapter 4). {#d3}
- <span class="tag m">Demonstrated</span> **With a 3-point premium, the seller wins in {=v.win} of months, and the worst month wipes out about {=v.k} winning months** (chapter 5). {#d4}

### Claimed: research or industry claims, evidence still disputed {#h.claim .sub3}

- <span class="tag l">Claimed</span> **Volatility is "rough".** Gatheral, Jaisson and Rosenbaum (Quantitative Finance, 2018) argued that the path of realised volatility is much rougher than traditional models assume, and such models fit the short-dated skew better. Highly influential, but some work attributes part of the "roughness" to measurement error, and the debate continues. {#c1}
- <span class="tag l">Claimed</span> **0DTE options amplify, or dampen, intraday index volatility.** Volume in same-day S&P 500 options grew sharply after 2022. One view is that dealers hedging these options amplify intraday moves; another is that buyers and sellers roughly balance and dealers are net long gamma, which dampens moves. Dealers' actual positions are not public, and conclusions differ. {#c2}
- <span class="tag l">Claimed</span> **The variance risk premium is thinning.** With more and more short-volatility products and funds, some argue competition will compress the premium; others argue the losses of 2018 and 2020 will drive money out and let it recover. As far as the author knows there is no widely accepted conclusion. {#c3}
- <span class="tag l">Claimed</span> **Machine learning forecasts volatility better.** Many studies report that tree models and neural networks fed more data (options, news, high-frequency trades) beat HAR; but the out-of-sample edge is often small and depends on the setup. {#c4}

This chapter was written in December 2026 without reopening each source; references are listed at the end and in BRIEF.md. "Demonstrated" items are results of this page's models, not forecasts, and nothing here recommends any strategy or product. {.take}

## Five questions before you sell an option {#ch11}

::: strings
toc: Five questions first
:::

Selling an option is selling a piece of volatility. Before you place the order, rather than asking "is IV high?", ask these five things. They are a way of reading, not trading advice. {.law}

{.qs}
- **What one-month move does the price imply, and how does that compare with the stock's usual?** Divide IV by 16 for a day and multiply by √(days) for the holding period (chapter 2); then compare with recent HV, remembering that a one-month HV itself carries an error of plus or minus fifteen percent (chapter 1). {#q1}
- **Is this a calm spell or a turbulent one?** Volatility clusters and reverts (chapter 3). Selling at the bottom of a calm spell brings in little; selling in a panic brings in more, but the coming days are volatile too. Check whether the term structure is in contango or inverted (chapter 6). {#q2}
- **Is IV high because of the premium, or because an event is coming?** Before earnings, central-bank meetings or major data, a raised IV is reasonable (What the Option Greeks Measure, chapter 6); that part is not "extra money". {#q3}
- **What happens in the worst month?** Think it through with chapter 5's experiment: if the underlying falls 20% in a month, how much do you lose, how many months of premium is that, and would you be forced to close out when it comes (chapters 5 and 8)? {#q4}
- **How much leverage am I using?** Each extra multiple of leverage adds a square to the drag (chapter 8). Puts sold in a margin account often carry more notional than you think. {#q5}

Back to the opening question. The volatility in an option's price is a **quote**; the volatility that then happens is an **outcome**. On average the difference goes to the seller: it is the premium buyers pay for someone to stand behind them in a crash, and the price sellers charge for carrying the tail. It arrives as small income in most months and is taken back as large losses on a few days; who keeps it in the long run depends on position size, leverage, and whether you can survive the worst few months. {#sum .sum}

::: footer
**Sources.** B. Mandelbrot, The Variation of Certain Speculative Prices, Journal of Business 36(4), 1963; M. Parkinson, The Extreme Value Method for Estimating the Variance of the Rate of Return, Journal of Business 53(1), 1980; M. B. Garman and M. J. Klass, On the Estimation of Security Price Volatilities from Historical Data, Journal of Business 53(1), 1980; L. C. G. Rogers and S. E. Satchell, Estimating Variance from High, Low and Closing Prices, Annals of Applied Probability 1(4), 1991; D. Yang and Q. Zhang, Drift-Independent Volatility Estimation Based on High, Low, Open, and Close Prices, Journal of Business 73(3), 2000; R. F. Engle, Autoregressive Conditional Heteroscedasticity…, Econometrica 50(4), 1982; T. Bollerslev, Generalized Autoregressive Conditional Heteroskedasticity, Journal of Econometrics 31(3), 1986; A. W. Lo and A. C. MacKinlay, Stock Market Prices Do Not Follow Random Walks, Review of Financial Studies 1(1), 1988; F. Black, Studies of Stock Price Volatility Changes, Proceedings of the American Statistical Association, 1976; A. A. Christie, The Stochastic Behavior of Common Stock Variances, Journal of Financial Economics 10(4), 1982; S. L. Heston, A Closed-Form Solution for Options with Stochastic Volatility, Review of Financial Studies 6(2), 1993; K. Demeterfi, E. Derman, M. Kamal and J. Zou, More Than You Ever Wanted to Know About Volatility Swaps, Goldman Sachs research note, 1999; G. Bakshi and N. Kapadia, Delta-Hedged Gains and the Negative Market Volatility Risk Premium, Review of Financial Studies 16(2), 2003; P. Carr and L. Wu, Variance Risk Premiums, Review of Financial Studies 22(3), 2009; T. Bollerslev, G. Tauchen and H. Zhou, Expected Stock Returns and Variance Risk Premia, Review of Financial Studies 22(11), 2009; F. Corsi, A Simple Approximate Long-Memory Model of Realized Volatility, Journal of Financial Econometrics 7(2), 2009; J. Gatheral, T. Jaisson and M. Rosenbaum, Volatility is Rough, Quantitative Finance 18(6), 2018; Cboe, VIX white paper (several versions). The long-run averages of the VIX and of realised volatility in chapter 5, the correlation and VXX's cumulative loss in chapter 6, and the event figures in chapter 7 are written from the author's knowledge and were not rechecked while writing; see BRIEF.md.

**Models.** Chapter 1 uses a log-normal path of 390 steps a day plus an overnight gap, comparing the close-to-close and Parkinson range estimators; chapter 2 the variance ratio of AR(1) daily returns; chapter 3 GARCH(1,1) with normal shocks; chapter 4 prices an assumed smile with Black–Scholes and sums it with Cboe's VIX formula; chapter 5 a monthly at-the-money straddle priced at "fair expectation + premium" and held to expiry, with realised volatility following a log autoregression plus rare crash months; chapter 6 a GARCH-style mean-reverting term structure of implied variance and the arithmetic of a daily −1× product; chapter 8 daily-rebalanced leverage. Every random path uses a fixed seed, and the parameters are assumptions. Written by an AI (Claude) for education only; not investment advice. Selling options can lose far more than the premium collected.
:::
