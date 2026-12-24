---
lang: en
---

::: strings
doc.title: Why One Central-Bank Rate Moves the Price of Everything · A Long Essay to Play With
doc.desc: Starting from “what tomorrow's money is worth today,” the essay walks through bonds, the yield curve, central-bank reserves, the Taylor rule, the New Keynesian model, stocks, houses, exchange rates, quantitative easing and government debt, and ends with where the major central banks stand at the end of 2026 and the debates still going on. Thirteen models you can drag, eight static diagrams.
nav.back: ← Knowledge Index
nav.lang: Language
:::

::: prose hero
Economics & Money · Money & Banking · A Long Essay to Play With {#hero.kicker .kicker tag=div i18n=text}
:::

# Why One Central-Bank Rate Moves the Price of Everything {#hero.title}

::: prose hero-2
Starting from “what is money tomorrow worth today?”<br>we follow the trail to bonds, the yield curve, stocks, houses, exchange rates and the government's debt {#hero.sub .sub}

The central bank raises its policy rate by 0.25 percentage points. That rate only governs overnight loans between banks. Within days, 30-year Treasury bonds fall in price, stock valuations are repriced, mortgage rates go up, the domestic currency strengthens, and the finance ministry works out how much more interest it will owe next year. This essay asks just one question: **how can a rate set by a committee, which governs only overnight money, move the prices of nearly everything?** The thirteen chapters below each add one step: first a piece of discounting arithmetic, then how the central bank actually pins that rate and why it sits where it does, how it passes into the economy, how it reaches stocks, houses, exchange rates and the government's books, and finally where the central banks stand at the end of 2026 and the debates that are not yet settled. {#hero.lead .lead}

This page was written by an AI. Each model is a formula or textbook model used in practice, scaled down; the text says on the spot which parameters were set to make the mechanism visible. **This page explains mechanisms only. It is not investment advice and does not forecast interest rates.** Dated figures come from central banks, statistical agencies and academic papers, with sources at the end of the page, and they will go stale. Economists disagree: mainstream textbook models are presented here as models, not settled conclusions, and where a question is contested the page gives the competing views and their sources. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: Tomorrow's Money, Worth How Much Today
ch2.title: Bonds: Turning This Arithmetic Into Something You Can Buy and Sell
ch3.title: The Yield Curve: One Curve That Holds a Quote for Every Future Year
ch4.title: Why the Curve Has This Shape: Expectations, Plus a Waiting Fee
ch5.title: How the Central Bank Pins Down the Overnight Rate
ch6.title: Where the Rate Should Sit: The Taylor Rule and the Unobservable r*
ch7.title: How Rates Reach the Economy: The Three-Equation New Keynesian Model
ch8.title: Stocks and Houses: Two Very Long Streams of Money
ch9.title: Exchange Rates: Interest-Rate Gaps, Forwards and Carry Trades
ch10.title: After Rates Reach Zero
ch11.title: When Government Owes a Lot: r − g
ch12.title: Frontier: Where the Major Central Banks Stand at the End of 2026
ch13.title: The Next Rate-Hike Headline: Five Questions to Ask
:::

::: prose ch1
The interest rate is the price of exchanging money today for money tomorrow. The further away the money is, the more its value today depends on that price. {#ch1.law .law}

Someone promises you 104 in a year. At a 4% rate, the most you should pay today for that promise is 100, because 100 put away today becomes 104 a year later. Working backwards like this is called **discounting**, and the 100 you arrive at is the **present value** of that payment. Wait two years and you divide by 1.04 twice; wait thirty years and you divide by it thirty times. {#ch1.p1}

Almost every asset is “a stream of future money.” A bond is a stream of interest payments plus the final principal, a stock is a stream of future dividends, and a house is a stream of rent you no longer have to pay. That is why all their prices can be written as the same formula. How a single payment is discounted is covered in the site essay “Compound Interest & Discounting” (<a href="../../../investment/rates/compound-interest/#step3">step 3</a>); here we take one step further and look at a whole stream of money at once. {#ch1.p2}

<i>PV</i> = <i>CF</i><sub>1</sub>/(1+<i>r</i>) + <i>CF</i><sub>2</sub>/(1+<i>r</i>)<sup>2</sup> + … + <i>CF<sub>T</sub></i>/(1+<i>r</i>)<sup><i>T</i></sup> {#ch1.eq .eq tag=div}

<i>r</i> is the discount rate per year, and <i>CF<sub>t</sub></i> is the money received in year <i>t</i>. The power of (1+<i>r</i>) in the denominator is the number of years you wait: the longer the wait, the higher the power, and a small change in <i>r</i> moves that term by more. A payment of 100 received in year 30 is worth 55.2 today at a 2% discount rate, and only 23.1 at 5%. {#ch1.p3}
:::

::: strings
dg.tl.cap: Figure 1. The same 100: the further away it is, the less is left after discounting it back (horizontal spacing to scale in years; amounts computed by the page's model at 3%). The gold arrow's length is the time to wait.
:::

::: prose ch1-2
### What a stream of future money is worth today {#ch1.model.title}

Grey bars are the money received each year (undiscounted), gold bars are its value today, and the cyan outline is the value at a discount rate 1 percentage point higher. Drag the discount rate and watch how much faster the far-right bars shrink than the near-left ones. Then switch to “growing stream”: more of the money lands in the distant years. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Bar chart: money received each year over 30 years, undiscounted, discounted at the current rate, and discounted at a rate 1 point higher
ch1.leg.now: Value today
ch1.leg.up: Discount rate 1 point higher
ch1.leg.raw: Money received (undiscounted)
ch1.ctl.r: Discount rate
ch1.ctl.kind: Shape of the stream
ch1.kind.flat: 100 a year for 30 years
ch1.kind.grow: Growing stream (from 40, +6% a year)
ch1.read.total: Total value today
ch1.read.up: Discount rate +1 point, change in total value
ch1.read.late: Share of the total from years 21–30
ch1.read.avg: Average wait (weighted by present value)
:::

::: prose ch1-3
The “average wait” in the readout is weighted by present value: each payment's wait in years, multiplied by its share of the total, summed up. A stream of 100 a year has an average wait of 13.3 years at a 3% discount rate; the growing stream has 17.6 years. So for the same one-point rise, the growing stream loses 15.4% and the flat stream loses 11.8%. This “average wait” has a formal name in the next chapter: **duration**. It is the most important number in this whole essay, and the bonds, stocks, houses and government debt below all rely on it. {#ch1.p4}

Model limits: the two streams (100 a year; 40 growing 6% a year) are set for comparison and do not match any real asset. The model also assumes every future payment arrives for certain, and uses the same discount rate for every year. In reality, money further away is more uncertain, and rates differ by maturity (chapters 3 and 4). {#ch1.limit .take}
:::

::: strings
ch1.unit.pct: {v}%
ch1.unit.years: {v} years
ch1.cv.x: Year →
ch1.cv.y: ↑ Amount
ch1.say.zero: At a discount rate of 0, today's value is a simple sum: <em>{tot}</em>, and near and far money are worth the same. Raise the rate to just 1% and the year-30 payment is {d30}% smaller, while the year-1 payment is only {d1}% smaller.
ch1.say.normal: At a discount rate of {r}%, this stream adds up to <em>{tot}</em> today. Raise the rate by another point and the year-1 payment falls {d1}%, the year-30 payment falls <em>{d30}%</em>, and the whole stream falls {up}%.
:::

::: prose ch2
A bond's price is the discounting of the last chapter, with the discount rate replaced by the yield the market quotes every day. When yields move, the change in price is roughly “duration × the change in yield,” so the longer the maturity, the more the price falls. {#ch2.law .law}

A 10-year government bond with a face value of 100 that pays 2 a year in interest is the stream “2 a year, plus 100 in year 10.” Its market price, in turn, defines a discount rate: discounting at that rate gives exactly the price. It is called the **yield to maturity**. When the news says “the 10-year Treasury yield rose to 4.9%,” this is the number it means. {#ch2.p1}

<i>P</i>(<i>y</i>) = Σ<sub><i>t</i>=1..<i>T</i></sub> <i>c</i>/(1+<i>y</i>)<sup><i>t</i></sup> + 100/(1+<i>y</i>)<sup><i>T</i></sup><br><i>D</i> = Σ <i>t</i>·<i>PV<sub>t</sub></i> / <i>P</i>  <i>D</i><sub>mod</sub> = <i>D</i>/(1+<i>y</i>)  <i>C</i> = Σ <i>t</i>(<i>t</i>+1)·<i>PV<sub>t</sub></i> / (<i>P</i>(1+<i>y</i>)<sup>2</sup>)<br>Δ<i>P</i>/<i>P</i> ≈ −<i>D</i><sub>mod</sub>·Δ<i>y</i> + ½·<i>C</i>·(Δ<i>y</i>)<sup>2</sup> {#ch2.eq .eq tag=div}

<i>D</i> is the “average wait” from the last chapter, called the **Macaulay duration**. Divided by (1+<i>y</i>) it becomes the **modified duration**, which is the slope of price against yield: when yield rises 1 percentage point, the price falls by roughly the modified duration in percent. The price–yield curve bends downward, so using only the slope overstates the fall and understates the rise. Adding the amount of that bend, <i>C</i> (**convexity**), makes the estimate much better. {#ch2.p2}
:::

::: strings
dg.dur.cap: Figure 2. Treat each payment's present value as a weight, placed in the year it arrives; the balance point of the whole bar is the duration (positions and bar heights to scale; values computed by the page's model). The small interest payments of the first 29 years cannot outweigh the large final payment, so a long bond's duration is not far from its maturity.
:::

::: prose ch2-2
### Three Treasury bonds, 2-, 10- and 30-year, with yields moving together {#ch2.model.title}

The horizontal axis is the change in yield, the vertical axis the percentage change in price. The three curves are computed exactly; the gold dashed line is the duration approximation for the selected bond. The default is the environment at the end of 2021: a 2% coupon, a starting yield of 1.5%, and a rise of 1 percentage point. First read the falls for the three bonds, then drag Δ<i>y</i> to +3 to see how far off the duration approximation is. Finally, try “the 2022 move as it actually happened.” {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Curves of percentage price change against yield change for three Treasury bonds, and the duration tangent for the selected bond
ch2.leg.b2: 2-year
ch2.leg.b10: 10-year
ch2.leg.b30: 30-year
ch2.leg.tan: Duration approximation for the selected bond
ch2.ctl.dy: Yield change Δy
ch2.ctl.y0: Starting yield
ch2.ctl.c: Coupon
ch2.ctl.sel: Which bond
ch2.sel.2: 2-year
ch2.sel.10: 10-year
ch2.sel.30: 30-year
ch2.btn.y2022: The 2022 move, as it happened
ch2.read.b2: 2-year price change
ch2.read.b10: 10-year price change
ch2.read.b30: 30-year price change
:::

::: prose ch2-3
This is what happened in 2022. The Fed's first rate hike took effect on 17 March 2022, and yields rose sharply across all maturities. The US Federal Deposit Insurance Corporation (FDIC) estimated that by the end of 2022, US banks held securities with about $620 billion of unrealised losses. Silicon Valley Bank had put large amounts of its deposits into long-dated securities. The Fed's review of April 2023 wrote that at the end of 2022 its held-to-maturity securities portfolio had a weighted-average duration of 6.2 years, and about 94% of its deposits were above the deposit-insurance limit. By duration arithmetic, a one-point rise in yield would cut the market value of such a portfolio by about 6%. On the books, these losses could be left out of profit; but once depositors ran and the bank was forced to sell, the losses became real. On 10 March 2023 the regulators closed the bank. Why a bank that made no bad loans can still fail is explained by a bank-run model in chapter 3 of the site essay <a href="../where-money-comes-from/#ch3">Where Money Comes From</a>. {#ch2.p3}

Duration is not unique to bonds. Any “stream of future money” has a duration, and so the same sensitivity to interest rates: stocks and mortgages (chapter 8), and the government's interest bill (chapter 11). {#ch2.p4}

For the intuitive version of why old bonds must fall when rates rise, see “Interest Rates & Bonds,” <a href="../../../investment/rates/interest-rates-bonds/#step4">step 4</a>. {#ch2.see .see}

Model limits: no default, annual coupons, and the yields of the three maturities move in parallel. In reality, different maturities move by different amounts (in 2022 short yields rose the most), which is the subject of the next chapter. {#ch2.limit .take}
:::

::: strings
ch2.unit.pp: {v} percentage points
ch2.unit.pct: {v}%
ch2.unit.durpair: {a}% / {b}%
ch2.read.durL: {T}-year: duration approximation / with convexity
ch2.cv.x: Change in yield (percentage points) →
ch2.cv.y: ↑ Price change (%)
ch2.cv.2022: 2022
ch2.say.up: Yield rises {dy} percentage points: the 2-year falls {p2}%, the 30-year falls <em>{p30}%</em>, {ratio} times as much as the former. For the {T}-year, the duration approximation gives {dur}%, with convexity {dc}%, and the exact value is {ex}%.
ch2.say.down: Yield falls {dy} percentage points: the 2-year rises {p2}%, the 30-year rises <em>{p30}%</em>. For the {T}-year, the duration approximation gives +{dur}%, less than the exact +{ex}%: convexity makes the falls smaller and the rises larger.
ch2.say.zero: With no change in yield, the price does not change. Drag Δy.
ch2.say.y2022: 2022: the 2-year yield rose from 0.73% to 4.41%, the 10-year from 1.52% to 3.88%, and the 30-year from 1.90% to 3.97%. Suppose the three bonds were issued at par at the end of 2021 at the yields prevailing then, and repriced at the end-2022 yields: they fall {p2}%, {p10}% and <em>{p30}%</em> respectively (not counting the interest received during the year, nor the one year shorter remaining maturity).
:::

::: prose ch3
Join the yields across maturities into a curve, then peel it apart layer by layer, and you can read off the one-year rates for future years that the market will agree to today. These are called forward rates. {#ch3.law .law}

The **yield curve** plots the yields of the same borrower (usually the government) across different maturities on one chart. The US Treasury publishes a set of “par yields” every day: for a hypothetical Treasury bond issued at face value, the coupon it would have to carry for its price to be exactly 100. {#ch3.p1}

Par yields are an average. The ten coupons of a 10-year bond fall in ten different years, and each should be discounted at its own rate. Starting from the 1-year and solving upward one year at a time gives each year's own discount factor; this method is called **bootstrapping**. From the discount factors one can compute the **spot rate** (the zero-coupon rate: the yield on a bond that pays a single sum in year <i>n</i>) and the **forward rate** (the borrowing rate for “year <i>n</i>−1 to year <i>n</i>” that can be locked in today). {#ch3.p2}

1 = <i>c<sub>n</sub></i>·(<i>DF</i><sub>1</sub> + … + <i>DF</i><sub><i>n</i>−1</sub>) + (1 + <i>c<sub>n</sub></i>)·<i>DF<sub>n</sub></i><br><i>z<sub>n</sub></i> = <i>DF<sub>n</sub></i><sup>−1/<i>n</i></sup> − 1  <i>f</i><sub><i>n</i>−1→<i>n</i></sub> = <i>DF</i><sub><i>n</i>−1</sub>/<i>DF<sub>n</sub></i> − 1 {#ch3.eq .eq tag=div}
:::

::: strings
dg.fwd.cap: Figure 3. The relation between spot and forward rates (schematic: the height of the lines does not show the rate level; the numbers come from bootstrapping the day's par yields with the model below). The long cyan line is made of short gold arrows joined end to end: the 3-year spot is below the 1-year because the year-2 and year-3 forward rates are lower.
:::

::: prose ch3-2
### Bootstrapping spot and forward rates from US Treasury par yields {#ch3.model.title}

The white dots are the par yields published by the US Treasury (1, 2, 3, 5, 7, 10, 20 and 30-year, daily data). Pick a date and look at the cyan spot curve and the gold forward curve; then drag “maturity <i>n</i>” to read off that year's par yield, spot rate, forward rate and discount factor. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Treasury par yields on a given day, with the bootstrapped spot-rate curve and one-year forward-rate curve
ch3.leg.par: Par yield (Treasury)
ch3.leg.spot: Spot rate (zero-coupon)
ch3.leg.fwd: One-year forward rate
ch3.ctl.date: Date
ch3.date.a: 31 December 2021
ch3.date.b: 30 June 2023
ch3.date.c: 9 November 2026
ch3.ctl.n: Maturity n
ch3.read.par: Par yield cₙ
ch3.read.spot: Spot rate zₙ
ch3.read.fwd: Forward rate fₙ₋₁→ₙ
ch3.read.df: Discount factor DFₙ
:::

::: prose ch3-3
At the end of June 2023 the curve was inverted: the 1-year was 5.40%, the 10-year spot rate 3.76%, and the forward rate from year 9 to year 10 only 3.24%. At the end of 2021 it was the opposite: the 1-year at 0.39%, and the forward rate from year 9 to year 10 at 1.78%. Forward rates swing more than spot rates because a forward rate is the “marginal” year, while a spot rate is the average over all the years before it. The next chapter asks: why is the forward rate this number? {#ch3.p3}

Model limits: par yields are joined by straight-line interpolation, with annual coupons. The Treasury's own curve uses semi-annual coupons and a smoothing spline, so the spot rates here can differ from the official zero-coupon curve by a few basis points. Straight-line interpolation also makes forward rates jump at the nodes (for example around year 20); that comes from the interpolation method, not from information in the market. {#ch3.limit .take}
:::

::: strings
ch3.unit.pct: {v}%
ch3.unit.years: {v} years
ch3.cv.x: Maturity (years) →
ch3.cv.y: ↑ Rate (%)
ch3.say.one: There are no earlier years to peel off before year 1, so the three rates are the same: {z}%. Drag to the right.
ch3.say.inverted: On this day the curve is <em>inverted</em>: the {n}-year spot rate is {z}%, below the 1-year's {z1}%. The forward rate from year {n1} to year {n} is only <em>{f}%</em>: the “future rates” the market agrees to today are lower than the current rate.
ch3.say.normal: On this day the curve slopes upward: the {n}-year spot rate is {z}%, above the 1-year's {z1}%. The forward rate from year {n1} to year {n} is <em>{f}%</em>.
:::

::: prose ch4
The long-term rate is roughly the average of the future short-term rates the market expects, plus a term premium that compensates for the risk of locking money up for longer. When the curve inverts, it usually means the market expects rate cuts ahead. {#ch4.law .law}

You can buy a 10-year government bond, or buy a 1-year bond and roll it over every year for ten years. If investors cared only about the average return, the expected returns of the two strategies should be the same, so the 10-year rate equals the average of expected short-term rates over the next ten years. This is called the **expectations hypothesis**. But locking money up for ten years carries the risk of rate changes and inflation surprises along the way, so investors usually demand a little more for doing it. That compensation is called the **term premium**. {#ch4.p1}

<i>y<sub>n</sub></i> ≈ (1/<i>n</i>)·∫<sub>0</sub><sup><i>n</i></sup> E[<i>i<sub>t</sub></i>] d<i>t</i> + <i>TP<sub>n</sub></i>  E[<i>i<sub>t</sub></i>] = <i>i<sub>L</sub></i> + (<i>i</i><sub>0</sub> − <i>i<sub>L</sub></i>)·2<sup>−<i>t</i>/<i>h</i></sup> {#ch4.eq .eq tag=div}

This uses the simplest possible expected path: the short rate moves from today's <i>i</i><sub>0</sub> toward a long-run level <i>i<sub>L</sub></i>, closing half the gap every <i>h</i> years. The term premium rises in step with maturity, reaching <i>TP</i><sub>10</sub> at 10 years and no higher after that. The shape of the path, the number of years for the gap to halve, and the shape of the term premium are assumptions made for illustration, not estimates; a real term premium can only be estimated with a model, as shown below. {#ch4.p2}
:::

::: prose ch4-2
### Expectations + term premium = the yield curve {#ch4.model.title}

The grey dashed line is the expected short-rate path you set; the cyan line is the yield from expectations alone; the gold line is the yield after adding the term premium. The default is a short rate of 4% and a long-run level of 3%: the market expects rate cuts. Lower the long-run level further to see when the curve inverts; then raise the term premium to see it bend the curve back. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: The expected short-rate path, the yield curve from expectations alone, and the yield curve after adding the term premium
ch4.leg.path: Expected short rate
ch4.leg.exp: Yield from expectations only
ch4.leg.yield: Expectations + term premium
ch4.ctl.i0: Short rate today
ch4.ctl.iL: Long-run level
ch4.ctl.h: Years for the gap to halve
ch4.ctl.tp: 10-year term premium
ch4.read.y3m: 3-month yield
ch4.read.y10: 10-year yield
ch4.read.sp: 10-year minus 3-month
ch4.read.tp: of which term premium
:::

::: prose ch4-3
The term premium cannot be seen; it has to be estimated from data with a model. Two commonly used estimates are the Kim–Wright model of the Federal Reserve Board and the ACM model of the New York Fed, which sometimes differ by several dozen basis points. The purple line in the chart below is the 10-year term premium estimated by Kim–Wright (monthly averages): it peaked at about 2.45 percentage points in the early 1990s, fell to about −0.61 around 2020, and was about 0.9 in early November 2026. Next comes the best-known use of this curve: inversion and recession. {#ch4.p3}
:::

::: prose ch4-4
### The US 10-year minus 3-month spread, and past recessions {#ch4.hist.title}

The cyan line is the 10-year Treasury yield minus the 3-month Treasury bill yield (monthly averages, with the bill converted to a bond-equivalent yield); the red shading marks recessions dated by the National Bureau of Economic Research (NBER). Drag “lead time”; call it N months. **Called**: the spread was negative in at least one of the N months before the recession began. **False alarm**: an inversion episode with no recession starting between its first month and N months after its last month. Inversions less than 6 months apart count as one episode. Green dots above the chart mark recessions that were called and red circles mark misses; gold triangles below the chart mark the month each false-alarm inversion began. The sentence under the chart also gives a stricter count, in which the N months run from the first inverted month. {#ch4.hist.how .how}
:::

::: strings
ch4.hist.aria: US 10-year minus 3-month spread since 1960, the Kim–Wright term premium, and NBER recession periods
ch4.leg.spread: 10-year minus 3-month
ch4.leg.kw: Term premium (Kim–Wright)
ch4.leg.rec: Recession (NBER)
ch4.ctl.lead: Lead time
ch4.read.called: Recessions preceded by an inversion
ch4.read.miss: Misses
ch4.read.false: False alarms (this page's rule)
:::

::: prose ch4-5
Take a 12-month window. Since 1960, all 8 recessions with a full window in the data were preceded by an inversion in the 12 months before they began, and each time the spread was negative in at least 3 of those months. How many false alarms there were depends on how they are counted, so here are the counts side by side. **This page's rule**: an inversion is a false alarm if no recession starts between its first month and 12 months after its last month. That gives 3: January 1966 (a single month, with the spread barely below zero), the episode that began in September 1966, and the one that began in November 2022 and did not end until April 2025. **A stricter count**: if the 12 months run from the first inverted month instead, there are 7. They are the same three plus the inversions that began in December 1968, November 1978, June 1989 and August 2006: a recession did follow each of these four, but it started 13 to 17 months after the inversion began. **The published convention**: Estrella and Trubin (2006) of the New York Fed treat any month with a negative average spread as a signal and start their sample in 1968; they report no false signals from 1968 to 2005. Recomputed from this page's data under that convention (leaving out inversions that fall wholly inside a recession), the count for 1968–2005 is also 0; the two 1966 episodes fall before their sample. Extending the same convention to October 2026 adds 2, both parts of the 2022–2025 inversion. Shrink the window to 6 months and, by this page's rule, the recessions that began in 1990 and 2008 are missed (the inversions ended early and the recessions came late), and false alarms rise to 5.<br><br>Three things belong beside these counts. First, the 2022–2025 inversion: as of October 2026 the NBER has dated no recession after 2020, but it usually takes several months to a year to date the start of one, so the accurate statement is that no recession has followed so far. Second, the 2020 recession did come after the 2019 inversion, but its cause was the pandemic, and the curve can hardly be credited with foreseeing that. Third, the gap from the first inverted month to the start of a recession runs from half a year to more than a year and a half, and eight events is a very small sample. Inversion first, recession later is an empirical regularity, not a law; the most recent inversion, which is also the longest, has so far come to nothing. <span class="tag m">Contested</span> Why it works is disputed. One explanation is that an inversion reflects market expectations that the central bank will cut rates later, that is, that the economy will weaken. Another is that the inversion itself squeezes banks' “borrow short, lend long” margin and tightens credit. Some also point out that in recent years the term premium has been very low or negative, so an inversion of the same size now contains less expected rate cutting than it used to. {#ch4.p4}

Model limits: the recessions are US ones only and there are 8 of them, a small sample, so any claim that the indicator has “never missed” must be discounted. The “start” of a recession is the first month flagged in FRED's USREC series, which is the month after the peak dated by the NBER. The data are monthly averages; the 3-month bill is quoted as a discount rate, and here it is converted to a bond-equivalent yield as the New York Fed does (Estrella and Trubin 2006): 365·d/(360 − 91·d). The conversion matters: the 1989 inversion was less than 0.2 of a percentage point at its deepest, and without this step it does not show up. “Inversions less than 6 months apart count as one episode” and the way false alarms are judged are this page's own choices, not a published definition; under a different rule the number of false alarms changes, which is why the text and the sentence under the chart give two counts. The New York Fed's own model is not a yes-or-no rule like this one: it uses the same spread to estimate the probability of being in recession 12 months ahead. {#ch4.limit .take}
:::

::: strings
ch4.unit.pct: {v}%
ch4.unit.pp: {v} points
ch4.unit.years: {v} years
ch4.cv.x: Maturity / future years →
ch4.cv.y: ↑ Rate (%)
ch4.say.inverted: The 10-year minus 3-month spread is <em>{sp}</em> percentage points and the curve is inverted: the market expects the short rate to fall from {i0}% toward {iL}%, which pushes the long rate below the short rate. The term premium is {tp} percentage points.
ch4.say.invtp: The spread is <em>{sp}</em> percentage points and the curve is inverted, but this time it is not because of expected rate cuts: the term premium is negative ({tp} percentage points), meaning investors are willing to accept a lower return to hold long-term bonds.
ch4.say.flat: The spread is only {sp} percentage points and the curve is nearly flat. Of the 10-year yield, the expectations part is {e}% and the term premium {tp} percentage points, which together come to about the 3-month rate.
ch4.say.normal: The spread is <em>{sp}</em> percentage points and the curve slopes up. Of the 10-year yield, the expectations part is {e}% and the term premium {tp} percentage points.
ch4.read.now: Latest spread ({m})
ch4.unit.months: {v} months
ch4.unit.frac: {a} / {b}
ch4.unit.count: {v}
ch4.unit.none: none
ch4.unit.ym: {mon} {y}
ch4.unit.sep: ", "
ch4.say.hist.all: Lead time {lead} months: of the {n} recessions with a full window in the data, <em>every one</em> was preceded by an inversion, so there were no misses.
ch4.say.hist.miss: Lead time {lead} months: of the {n} recessions with a full window in the data, <em>{c}</em> were preceded by an inversion; the misses were {miss}.
ch4.say.fa.some: " False alarms by this page's rule: {fa} (inversions beginning in {falist})."
ch4.say.fa.none: " By this page's rule, no inversion has yet been settled as a false alarm."
ch4.say.fa.strict: " If the {lead} months are counted from the first inverted month instead, the count is {n}."
:::

::: prose ch5
The central bank does not order banks to lend at a particular rate. It controls two things: the quantity of reserves in the banking system, and the rates paid for holding and borrowing reserves. The overnight rate settles wherever those two things put it. {#ch5.law .law}

Transfers between banks are ultimately settled with their balances in accounts at the central bank; those balances are called **reserves**. At the end of the day an account cannot be overdrawn. If it falls short, the bank must borrow overnight from another bank or from the central bank, and the latter is more expensive (the central bank's lending rate, which sets the ceiling). If it has a surplus, it can leave the money at the central bank and earn interest (the **reserve rate** the central bank pays, which sets the floor). Which follows which, reserves or loans, and why the textbook “money multiplier” does not work, is covered in <a href="../where-money-comes-from/#ch2">chapter 2</a> of the site essay Where Money Comes From; here we look only at how the price is set. {#ch5.p1}
:::

::: strings
dg.bs.cap: Figure 4. Where reserves sit on two balance sheets (schematic; box sizes do not show amounts). Reserves can only change hands between institutions that hold central-bank accounts, and their total is set by the central bank's assets: when the central bank buys bonds or lends, reserves rise; the reverse lowers them.
:::

::: prose ch5-2
In the morning a bank does not know how much money will flow in and out that day. If it holds one more unit of reserves, by evening that unit either sits idle (earning only the floor rate) or exactly fills a shortfall (saving the ceiling rate). What that unit is worth depends on the probability of a shortfall. This is Poole's (1968) model: {#ch5.p2}

<i>i</i> = <i>i<sub>D</sub></i> + (<i>i<sub>L</sub></i> − <i>i<sub>D</sub></i>)·Φ((<i>K</i> − <i>R</i>)/<i>σ</i>)<br><span style="font-size:.85em;color:var(--mute)"><i>R</i> reserves <i>K</i> balance that must be reached at the end of the day <i>σ</i> uncertainty in payments flowing in and out during the day Φ standard normal distribution function (the probability of a shortfall)</span> {#ch5.eq .eq tag=div}
:::

::: strings
dg.ladder.cap: Figure 5. The “floor” in practice is a ladder (vertical spacing to scale; the numbers come from the Fed's implementation note of 16 September 2026 and from FRED; see chapter 12). The top rung is the ceiling for borrowing; the two lower rungs are the floor for money parked at the central bank. The model below simplifies this to one ceiling and one floor, and enlarges the distance between them to 2 percentage points.
:::

::: prose ch5-3
### Reserve demand curve: corridor and floor {#ch5.model.title}

The cyan curve is banks' demand for reserves: the fewer reserves, the more likely a shortfall, and the higher the rate a bank is willing to pay. The gold vertical line is the quantity of reserves the central bank supplies. The purple dots are the overnight rate over 60 trading days: each day banks' demand shifts a little at random. First set the “corridor” and watch the rate jump between the two bounds; then set the “floor” and watch it sit still against the lower bound; then drag the floor rate, and the ceiling stays 2 percentage points above it (this width is set to make the picture clear). {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: Reserve demand curve, the central bank's supply of reserves, the rate bounds, and the overnight rate over 60 days
ch5.leg.demand: Reserve demand
ch5.leg.supply: Reserves supplied by the central bank
ch5.leg.bounds: Floor (reserve rate) and ceiling (lending rate)
ch5.leg.days: Overnight rate over 60 days
ch5.ctl.R: Reserve supply
ch5.ctl.iD: Floor rate
ch5.ctl.shock: Daily demand shock
ch5.btn.corridor: Corridor (reserves scarce)
ch5.btn.floor: Floor (reserves ample)
ch5.read.rate: Overnight rate (60-day average)
ch5.read.sd: Day-to-day swing (standard deviation)
ch5.read.pr: Probability of a shortfall at end of day
ch5.read.gap: Above the floor by
:::

::: prose ch5-4
Before 2008, the Fed and most central banks used a “corridor”: reserves were scarce, and traders bought and sold small amounts of Treasuries every day to fine-tune the quantity of reserves. After 2008, quantitative easing (chapter 10) made reserves far exceed what was needed, and the Fed moved to a “floor,” pricing directly through the reserve rate. In the implementation note of 16 September 2026, the target range for the federal funds rate was 3.75%–4.00%, the reserve rate 3.90%, the standing repo facility (the ceiling) 4.00%, and the overnight reverse repo rate 3.75%. The last is a “floor below the floor” for money funds and other institutions that cannot earn the reserve rate. So “the rate cannot fall below the floor” has a detail in practice: the monthly average of the federal funds rate in October 2026 was 3.88%, slightly below the reserve rate, because some lenders (for example the Federal Home Loan Banks) cannot earn the reserve rate. {#ch5.p3}

This is the starting point of the whole essay: the central bank directly controls the price of this one night. That involves only a small number of transactions, but as chapter 4 showed, the 10-year rate is roughly the average of expected future short rates. What the central bank changes is not just tonight's rate but the market's expectation of every night to come. {#ch5.p4}

How reserves are created, and why the reserve ratio is not a hard limit on lending, are covered in <a href="../where-money-comes-from/#ch2">chapter 2</a> of Where Money Comes From. {#ch5.see .see}

Model limits: there is one representative bank, and settlement happens once a day. The shape of the demand curve (<i>σ</i> = 1 unit), the size of the daily swing and the 2-percentage-point corridor width are set to make the mechanism visible, not estimated. The Fed now has only 0.10 percentage points between the reserve rate and the standing repo facility. In reality the position of the reserve demand curve moves, and “how many reserves are ample” can only be estimated as one goes along; that is the core of the balance-sheet debate in chapter 12. {#ch5.limit .take}
:::

::: strings
ch5.unit.pct: {v}%
ch5.unit.pp: {v} points
ch5.unit.R: {v} units
ch5.cv.x: Reserves minus requirement →
ch5.cv.y: ↑ Overnight rate (%)
ch5.cv.days: 60 days
ch5.say.scarce: Reserves are badly short ({R} units): almost every day the bank must borrow from the central bank, and the overnight rate sits near the ceiling, averaging <em>{rate}%</em>.
ch5.say.corridor: Reserves are scarce ({R} units): the overnight rate stays between {lo}% and {hi}%, averaging <em>{rate}%</em>, and jumps up and down by about {sd} percentage points a day. To keep it on target, the central bank must estimate demand every day and add or drain reserves precisely.
ch5.say.near: Reserves at {R} units: close to the floor, averaging <em>{rate}%</em>, with a day-to-day swing of {sd} percentage points.
ch5.say.floor: Reserves are ample ({R} units): the overnight rate sticks to the floor at <em>{rate}%</em>, with almost no day-to-day swing ({sd}). Giving banks more reserves does not push the rate any lower; that is the “floor.” Here the central bank only has to set the reserve rate, and the overnight rate follows.
:::

::: prose ch6
A simple rule can roughly describe the central bank's past decisions: when inflation runs above target and the economy overheats, the rate should sit above the “neutral” level. But every input to that rule has to be estimated, and the most crucial one cannot be observed. {#ch6.law .law}

In 1993, John Taylor found that the Fed's rates over 1987–1992 could be described fairly well by a single line: {#ch6.p1}

<i>i</i> = <i>r</i>\* + <i>π</i> + 0.5·(<i>π</i> − 2) + 0.5·(output gap) {#ch6.eq .eq tag=div}

<i>π</i> is inflation over the past year. The output gap is the percentage by which actual output exceeds “potential output,” and it is positive when the economy overheats. <i>r</i>\* is the **natural rate** (also called the neutral real rate): the real rate at which the economy is neither overheating nor cooling. Taylor took <i>r</i>\* = 2% and an inflation target of 2%. Note that the coefficients on inflation add up to 1.5: a 1-point rise in inflation lifts the nominal rate by 1.5 points, so the **real rate** (nominal rate minus inflation) also rises, by 0.5 points. This is the **Taylor principle**, and the next chapter shows why it matters. {#ch6.p2}
:::

::: prose ch6-2
### The Taylor rule against the Fed's actual rate, 1990–2026 {#ch6.model.title}

Top half: the cyan line is the actual federal funds rate (quarterly average), and the gold line is the rate the rule produces. Bottom half: the red line is core PCE inflation (year on year), and the purple line is the output gap (using potential output as estimated by the Congressional Budget Office, CBO). Drag <i>r</i>\* and the two coefficients to see which stretches the rule fits and which it does not. The data are real; the rule line is recomputed with your parameters. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria: US federal funds rate, Taylor-rule rate, core PCE inflation and the output gap, 1990 to 2026
ch6.leg.ff: Federal funds rate
ch6.leg.rule: Taylor rule
ch6.leg.infl: Core PCE inflation
ch6.leg.gap: Output gap
ch6.ctl.rstar: r* (natural rate)
ch6.ctl.api: Inflation-gap coefficient
ch6.ctl.agap: Output-gap coefficient
ch6.read.mae: Average gap, 1990–2007
:::

::: prose ch6-3
Three stretches are worth a look with the default parameters. Over 1990–2007, the rule and the actual rate differed by only about 1.2 percentage points on average, which is why the Taylor rule became famous. In 2009 and 2020 the rule called for negative rates (about −1.9% in the second quarter of 2020), while the actual rate stayed near zero. From late 2021 into 2022 the rule called for more than 9%, while the actual rate was still near zero: looking back with today's data, the Fed hiked late. But be careful: the output gap of +2.1% for the fourth quarter of 2021 uses 2026 data and CBO's latest estimate of potential output, and the data and estimates the policymakers had at the time were different. Judging past decisions with hindsight data leads to errors, which Orphanides (2001) discusses at length. {#ch6.p3}

The hardest input is <i>r</i>\*. It cannot be observed and has to be inferred from the movements of rates, inflation and output, and different models differ widely. Two models published by the New York Fed, using data through the second quarter of 2026, put the US <i>r</i>\* at about 1.65% for Laubach–Williams and about 1.0% for Holston–Laubach–Williams. The median forecast by Federal Open Market Committee members in September 2026 for the longer-run federal funds rate was 3.2%; subtracting the 2% inflation target implies an <i>r</i>\* of about 1.2%. The 2% Taylor used is higher than all of these. With <i>r</i>\* set to 1.0, the rule rate for the third quarter of 2026 is 5.42%; at 1.65 it is 6.07%; the actual rate is 3.67%. Measured against this rule, the rate at the time was low. But the rule is only a reference point: the Fed has said explicitly that it does not mechanically follow any single rule, and the +1.7% output gap will be revised later. {#ch6.p4}

Model limits: inflation is core PCE (Taylor's original used the GDP deflator), and potential output is CBO's current estimate. With a different inflation measure or potential-output estimate, the rule line would move by a point or so. The rule also leaves out interest-rate smoothing: in reality central banks usually move in several small steps. {#ch6.limit .take}
:::

::: strings
ch6.read.now: {q}: rule / actual
ch6.read.big: Largest gap ({q})
ch6.read.min: Lowest rule value ({q})
ch6.unit.pct: {v}%
ch6.unit.pair: {a}% / {b}%
ch6.unit.pp: {v} points
ch6.unit.q: Q{q} {y}
ch6.unit.qshort: {y}Q{q}
ch6.cv.y1: ↑ Rate (%)
ch6.cv.y2: ↑ Inflation and gap (%)
ch6.say.main: With your parameters, the rule gives <em>{rule}%</em> in {q}, against an actual {ff}%. Between 1990 and 2007 the two differ by {mae} percentage points on average; the largest gap is in {bigq}, where the rule is {dir} the actual rate by {big} percentage points.
ch6.say.dir.hi: above
ch6.say.dir.lo: below
ch6.say.neg: " The rule's lowest reading, {min}% in {minq}, is below zero. Nominal rates are very hard to push below zero, and this stretch of gap is the subject of chapter 10."
ch6.say.pos: " With these parameters, the rule never calls for a negative rate."
:::

::: prose ch7
In the mainstream textbook model, a demand shock can be fully offset by the interest rate, but a supply shock cannot: faced with the latter, the central bank can only choose between “a bit more inflation” and “a bit less output.” {#ch7.law .law}

The macro models inside central banks are large, but their skeleton is three equations (Galí, Monetary Policy, Inflation and the Business Cycle, chapter 3): {#ch7.p1}

<i>x<sub>t</sub></i> = E<sub><i>t</i></sub><i>x</i><sub><i>t</i>+1</sub> − (1/<i>σ</i>)(<i>i<sub>t</sub></i> − E<sub><i>t</i></sub><i>π</i><sub><i>t</i>+1</sub> − <i>r<sup>n</sup><sub>t</sub></i>)  IS curve<br><i>π<sub>t</sub></i> = <i>β</i>E<sub><i>t</i></sub><i>π</i><sub><i>t</i>+1</sub> + <i>κ</i><i>x<sub>t</sub></i> + <i>u<sub>t</sub></i>  Phillips curve<br><i>i<sub>t</sub></i> = <i>r</i>\* + <i>φ<sub>π</sub></i><i>π<sub>t</sub></i> + <i>φ<sub>x</sub></i><i>x<sub>t</sub></i>  policy rule {#ch7.eq .eq tag=div}

The first equation says: when the real interest rate (the nominal rate minus expected inflation) is above the **natural rate** <i>r<sup>n</sup></i>, people prefer to put off spending, and the **output gap** <i>x</i> shrinks. The second says: a positive output gap gives firms both the ability and the reason to raise prices, so inflation <i>π</i> rises; <i>κ</i> is the slope of this **Phillips curve**; <i>u</i> is a shock that bypasses demand and pushes up costs directly, such as oil prices. The third is the Taylor rule from the last chapter. E<sub><i>t</i></sub> stands for “today's expectation of the next period”: people in the model look ahead, and today's inflation depends on expected inflation tomorrow. Here a demand shock is a rise in the natural rate (people suddenly want to spend more), and a supply shock is <i>u</i>. {#ch7.p2}
:::

::: strings
dg.chan.cap: Figure 6. The channels through which rates reach the economy (schematic). The three-equation model squeezes the four middle channels into one parameter: each point by which the real rate exceeds the natural rate cuts demand by an amount set by 1/<i>σ</i>. How strong each channel is, and how long it takes, the model does not say; in reality they differ a great deal.
:::

::: prose ch7-2
### One demand shock, one supply shock {#ch7.model.title}

Pick a shock type and watch, over 16 quarters, the output gap (purple), inflation (red, annualised) and the deviation of the policy rate (gold, annualised). Both shocks are 1 percentage point in size (annualised) and decay to 80% of their size each quarter. Drag <i>φ<sub>π</sub></i> (how strongly the central bank responds to inflation) and <i>κ</i> (how steep the Phillips curve is). Tick “central bank sees the natural rate”: the <i>r</i>\* in the rule then moves with the demand shock. The small chart below is meaningful only for supply shocks: each point is one <i>φ<sub>π</sub></i>; the horizontal axis is how much inflation rises, and the vertical axis how much output is lost. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Impulse responses of the output gap, inflation and the policy rate to shocks in the New Keynesian model
ch7.leg.x: Output gap
ch7.leg.pi: Inflation (annualised)
ch7.leg.i: Policy-rate deviation (annualised)
ch7.model.aria2: Inflation rise and output loss under a supply shock, for different strengths of policy response
ch7.ctl.shock: Shock
ch7.shock.demand: Demand shock
ch7.shock.supply: Supply shock (cost)
ch7.ctl.track: Central bank sees the natural rate
ch7.ctl.phi: φπ, response to inflation
ch7.ctl.kappa: κ, slope of the Phillips curve
ch7.read.x: Output gap (quarter of shock)
ch7.read.pi: Inflation deviation (quarter of shock, annualised)
ch7.read.i: Policy-rate deviation (annualised)
ch7.read.real: Real-rate deviation (annualised)
:::

::: prose ch7-3
With the default parameters, a demand shock raises the output gap by 0.38% and inflation by 0.73 points; raising <i>φ<sub>π</sub></i> to 5 brings these down to 0.11% and 0.21 points; ticking “sees the natural rate” makes both zero. A supply shock works differently: at <i>φ<sub>π</sub></i> = 1.5, inflation rises 2.36 points and the output gap falls 1.27%; at <i>φ<sub>π</sub></i> = 5, inflation rises only 0.67 points, but the output gap widens to −2.15%. If an inflation episode comes mainly from supply (energy, supply chains), holding it down costs output. This is exactly the core of the debate over the 2021–2022 and 2026 energy shocks. {#ch7.p3}

Two further findings. First, with <i>φ<sub>π</sub></i> below 1, the model has no unique stable solution. This is the Taylor principle from the last chapter: the rate must respond to inflation by more than one-for-one, or else when inflation rises the real rate falls, and inflation expectations can drift away in a self-fulfilling way. Clarida, Galí and Gertler (2000) argue that the Fed before 1979 broke this rule, a mainstream explanation of the high inflation of the 1970s. Second, the flatter the Phillips curve, the more costly it is to bring inflation down: raising <i>φ<sub>π</sub></i> from 1.5 to 3, with <i>κ</i> = 0.3, costs about 0.17% of output per point of inflation removed; at <i>κ</i> = 0.1 it is about 0.52%; at <i>κ</i> = 0.03 about 1.73%. {#ch7.p4}

<span class="tag m">Contested</span> How steep the Phillips curve really is has been the centre of recent debate. Hazell, Herreño, Nakamura and Steinsson (2022), using data across US states, estimate a very small slope, already small in the early 1980s; inflation was stable over 1990–2020 mainly because long-run inflation expectations were anchored. Benigno and Eggertsson (2023) argue that the curve is nonlinear: once the labour market is tight enough, it suddenly steepens, which can explain why inflation came so fast in 2021–2022. Bernanke and Blanchard's decomposition (a 2023 working paper, published in 2025) concludes that much of that inflation came from price shocks in energy, food and supply chains; overheating in the labour market contributed little at first, but its effects were more persistent. The three views give different answers to how costly it is to bring inflation down by raising rates. This model has four acknowledged weaknesses: {#ch7.p5}

- **No lags.** A change in rates moves output and inflation the same quarter. In reality it takes one to two or three years. <a href="../where-money-comes-from/#ch8">Chapter 8</a> of the site essay Where Money Comes From has a transmission chain with delays. {#ch7.w1}
- **Expectations are “rational.”** Everyone knows the model and trusts the central bank's rule. In reality, expectations are learned slowly, and credibility has to be earned through a track record; once long-run inflation expectations loosen, the same shock costs far more to contain. {#ch7.w2}
- **No banks, asset prices or government debt.** The 2008 crisis began in exactly these places, and the basic model has nothing to say about them; chapters 8–11 fill in some of these gaps. {#ch7.w3}
- **Too much weight on distant promises.** In the model, a promise to keep rates low for several years has an effect today that is implausibly large; this is called the “forward guidance puzzle” (Del Negro, Giannoni and Patterson 2012). {#ch7.w4}

Parameters: <i>β</i> = 0.99 and <i>σ</i> = 1 are the values commonly used in textbooks (Galí 2015, chapter 3); <i>φ<sub>x</sub></i> = 0.125 is the Taylor rule's 0.5 converted to quarterly units. The default <i>κ</i> of 0.1, the 80% quarterly persistence of the shock, and the shock size of 1 percentage point are chosen to make the mechanism visible, not estimated. There is no agreed value for <i>κ</i>: Schorfheide (2008) surveys the estimates. The slope of the Phillips curve on marginal cost, measured with the labour share, lies between 0.005 and 0.135, and other specifications run from 0 to 4; this page's <i>κ</i> is the slope against the output gap and differs from that only by a conversion factor. The slider runs from 0.01 to 0.3. {#ch7.limit .take}
:::

::: strings
ch7.unit.pct: {v}%
ch7.unit.pp: {v} points
ch7.unit.none: —
ch7.cv.x: Quarter →
ch7.cv.y: ↑ Deviation (percentage points)
ch7.cv2.x: Inflation rise (points) →
ch7.cv2.y: ↑ Output loss (%)
ch7.cv.indet: No unique solution
ch7.say.indet: <i>φ<sub>π</sub></i> = {phi}: the rate responds too weakly to inflation (the condition κ(φπ − 1) + (1 − β)φx > 0 fails), so the model has no unique stable solution. Expectations can then be self-fulfilling: people believe inflation will rise, and so it does. Not drawn on the chart.
ch7.say.tracked: The central bank moves the rate in step with the natural rate, so the demand shock is <em>fully offset</em>: the output gap and inflation both stay at zero, and the policy rate rises {i} percentage points, exactly matching the shock. This is called the “divine coincidence.”
ch7.say.demand: Demand shock: output gap +{x}%, inflation +{pi} points, policy rate up {i} points. Raise <i>φ<sub>π</sub></i> and both shrink <em>together</em>: against a demand shock, stabilising inflation and stabilising output are the same job.
ch7.say.supply: Supply shock: inflation +{pi} points, output gap {x}%. Raise <i>φ<sub>π</sub></i> and inflation rises less, but output is lost more: <em>you cannot have both</em>. At this <i>κ</i>, pushing inflation down by 1 point costs about {cost}% of output.
:::

::: prose ch8
Stocks and houses are also “streams of future money,” and very long ones. When rates change, their prices move with their respective durations; but their future cash flows change too, so the actual response is more complicated than the formula. {#ch8.law .law}

A stock's value is all its future dividends discounted back to today. If dividends grow at <i>g</i> every year forever, the infinite sum from chapter 1 collapses to a short formula, called the Gordon growth model. Here the company is split into two stages: 10 years of high growth, then 2% a year growing in perpetuity. Discount rate = risk-free rate + equity risk premium, the latter fixed at 4 percentage points. This number is set for illustration: the risk premium cannot be observed, only estimated. Damodaran's estimate of the US equity risk premium, backed out from stock prices, was 4.23% at the start of 2026; a different method or sample period would give a result several points different. {#ch8.p1}

<i>P</i> = Σ<sub><i>t</i>=1..10</sub> <i>D<sub>t</sub></i>/(1+<i>r</i>)<sup><i>t</i></sup> + [<i>D</i><sub>11</sub>/(<i>r</i> − <i>g</i>)]/(1+<i>r</i>)<sup>10</sup>  duration of the perpetuity part = (1+<i>r</i>)/(<i>r</i> − <i>g</i>) {#ch8.eq .eq tag=div}
:::

::: prose ch8-2
### Value or growth: which is more sensitive to rates {#ch8.model.title}

Two companies. The “value” company pays a dividend of 5 this year and grows 2% a year; the “growth” company pays only 1 this year, grows 20% a year for the first 10 years, and 2% after that. The vertical axis is a price index (= 100 when the risk-free rate is 3%). Drag the risk-free rate and read the prices and durations of the two. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: Price index curves of the two companies against the risk-free rate
ch8.leg.value: Value
ch8.leg.growth: Growth
ch8.ctl.rf: Risk-free rate
ch8.read.v: Value price index
ch8.read.g: Growth price index
ch8.read.dv: Value duration
ch8.read.dg: Growth duration
:::

::: prose ch8-3
By default the two durations are about 21.4 and 25.5 years, both longer than a 30-year par bond yielding 3% (about 20.2 years), because the dividends go on forever. The growth company's money lies further out, so its duration is longer and it is more exposed to rate hikes: when the risk-free rate rises from 3% to 4%, the value company falls 16.7% and the growth company falls 19.8%. In 2022 growth stocks fell more than value stocks, and market commentary often uses this to explain it. {#ch8.p2}

<span class="tag m">Be careful</span> This arithmetic assumes that expected dividends do not change. In reality a rise in rates often comes with a different view of economic growth, so <i>r</i> and <i>g</i> move together, and the equity risk premium itself changes too. Whether a stock price fall comes from the discount rate or from expectations of cash flows is one of the central puzzles of asset pricing; Campbell and Shiller (1988) give a method for splitting stock price moves into these two parts. A house is also a stream of “rent you do not have to pay,” but most people buying a home look at a different number: how much they can afford to pay each month. {#ch8.p3}
:::

::: prose ch8-4
### The same monthly payment: the rate decides how much you can borrow {#ch8.house.title}

Assume you can set aside the same amount each month to repay a 30-year level-payment mortgage. Set two rates and see how much the borrowable amount differs. The defaults, 3% and 7%, are close to the January 2021 low (2.65%) and the October 2023 high (7.79%) of the US 30-year fixed mortgage rate. {#ch8.house.how .how}
:::

::: strings
ch8.house.aria: Amount that can be borrowed at a fixed monthly payment of 1000, against the mortgage rate
ch8.ctl.r0: Rate A
ch8.ctl.r1: Rate B
ch8.read.la: Borrowable at rate A (monthly payment 1000)
ch8.read.lb: Borrowable at rate B
ch8.read.pct: B vs A
:::

::: prose ch8-5
From 2.65% to 7.79%, the same monthly payment borrows about 44% less. If home buyers all bid by the monthly payment, house prices must follow the amount that can be borrowed; this is called the “user cost” or “monthly payment” channel of house prices. <span class="tag m">Contested</span> The empirical effect is much smaller. Glaeser, Gottlieb and Gyourko (2010), using an extended user-cost model, estimate that the fall in real interest rates explains only about one-fifth of the rise in US house prices over 1996–2006; the reasons include rates reverting, people moving and refinancing, and housing supply increasing. There is also an effect in the opposite direction: people holding old mortgages at low rates are reluctant to sell and trade up, so fewer homes come onto the market. Fonseca and Liu (2024) estimate that for each percentage point by which the rate on a person's old mortgage sits below the market rate, the share of people who move falls by about 9%. {#ch8.p4}

For how each month's mortgage payment splits, and how a rate change alters the payment, see the site essay <a href="../where-a-mortgage-payment-goes/">Where Does Your Mortgage Payment Actually Go?</a> and <a href="../where-money-comes-from/#ch7">chapter 7</a> of Where Money Comes From. {#ch8.see .see}

Model limits: the two companies' dividend paths (the starting points, the 20% and 2% growth rates, and the 10-year high-growth period) and the 4-point risk premium are all assumed and do not match any real company. The mortgage model looks only at the monthly-payment ceiling and ignores down payments, income, taxes and housing supply. {#ch8.limit .take}
:::

::: strings
ch8.unit.years: {v} years
ch8.cv.x: Risk-free rate (%) →
ch8.cv.y: ↑ Price index
ch8.say.main: Risk-free rate {rf}% (discount rate {r}%): the value company's duration is {dv} years, the growth company's {dg} years. Raise the rate another point and the value company falls {pv}%, the growth company falls <em>{pg}%</em>.
ch8.unit.money: {v}
ch8.unit.pct: {v}%
ch8.cv2.x: Mortgage rate (%) →
ch8.cv2.y: ↑ Borrowable amount
ch8.say.down: At the same monthly payment of 1000: at a {a}% rate you can borrow {la}; at {b}% only {lb}, <em>{pct}%</em> less.
ch8.say.up: As the rate falls from {a}% to {b}%, the same monthly payment borrows <em>{pct}%</em> more ({la} → {lb}).
ch8.say.same: With the two rates the same, the amount you can borrow is the same: {la}.
:::

::: prose ch9
An interest-rate gap between two countries is written into the forward exchange rate by arbitrage; that part is arithmetic. But whether the gap predicts future exchange rates is a question the data usually answer: no. {#ch9.law .law}

You hold renminbi, and you can deposit it for a year. Or you can convert it into dollars, deposit the dollars for a year, and at the same time lock in today, with a forward contract, the price at which you will convert back into renminbi in a year. Neither route carries risk, so their returns must be equal, or else there is a riskless arbitrage. This relationship is called **covered interest parity** (CIP), and it determines the forward rate. {#ch9.p1}

<i>F</i> = <i>S</i>·(1 + <i>i</i>)/(1 + <i>i</i>\*)  covered interest parity (arbitrage)<br>E[<i>S</i><sub><i>t</i>+1</sub>] = <i>S</i>·(1 + <i>i</i>)/(1 + <i>i</i>\*)  uncovered interest parity (hypothesis)<br><span style="font-size:.85em;color:var(--mute)"><i>S</i> spot rate (how much domestic currency one unit of foreign currency buys) <i>i</i>, <i>i</i>\* domestic and foreign interest rates</span> {#ch9.eq .eq tag=div}

Now assume investors do not care about risk. Then the expected future exchange rate should also equal the forward rate: a high-interest currency is expected to depreciate, by just the amount that offsets the interest gap. This is called **uncovered interest parity** (UIP). It is a hypothesis about how people behave, not an identity. {#ch9.p2}
:::

::: strings
dg.cip.cap: Figure 7. Covered interest parity is a four-sided square (schematic). Whether you take the top route or the bottom, you must end up with the same amount of domestic currency in a year, or else you could make a riskless profit. A currency with the higher interest rate must have the cheaper forward rate: in the example the foreign rate is 3 points higher, so the one-year forward is about 2.9% below spot.
:::

::: prose ch9-2
### Carry trade: borrow the low-rate currency, buy the high-rate one {#ch9.model.title}

Borrow the currency with the lower interest rate, convert it into the higher-rate currency and deposit it, settling monthly for ten years. Three “worlds”: UIP holds (the high-rate currency on average depreciates by the interest gap); random walk (the exchange rate has no predictable direction); random walk plus occasional crashes (on average once every 10 years, a 20% fall). The gold line is your cumulative wealth, and the cyan line is the exchange rate (how much of the low-rate currency one unit of the high-rate currency buys). Exchange-rate volatility is set at 10% a year. Press “new history” to see another random path. {#ch9.model.how .how}
:::

::: strings
ch9.model.aria: Cumulative wealth and exchange-rate paths of a 10-year carry trade
ch9.leg.wealth: Cumulative wealth (start 1)
ch9.leg.fx: Exchange rate (start 1)
ch9.ctl.hi: High-rate currency: its rate
ch9.ctl.lo: Low-rate currency: its rate
ch9.ctl.world: Which world
ch9.world.uip: UIP holds
ch9.world.rw: Random walk
ch9.world.crash: Random walk + crashes
ch9.btn.new: New history
ch9.read.f: Forward rate vs spot (CIP, one year)
ch9.read.ann: Annualised return on this path
ch9.read.dd: Maximum drawdown on this path
ch9.read.avg: Annualised average across 200 paths
:::

::: prose ch9-3
Which world do the data look like? Fama (1984) regressed exchange-rate changes on interest gaps: if UIP held, the coefficient should be 1. He and many later studies found coefficients often below zero, meaning that high-rate currencies on average did not depreciate at all, and even appreciated slightly. This is called the **forward premium puzzle**. So carry trades have a positive average return over the long run, but the distribution of returns is skewed: a small gain bit by bit in calm times, and a large one-off loss in a crisis (Brunnermeier, Nagel and Pedersen 2008). The model's third world looks just like that. {#ch9.p3}

CIP does not always hold either. Since 2008, the covered interest spreads of several major currencies against the dollar (the “cross-currency basis”) have stayed away from zero for long periods, because bank balance sheets are constrained by regulation and arbitrage uses up capital (Du, Tepper and Verdelhan 2018). Back to this essay's question: a central-bank rate hike changes the forward rate immediately (that is arithmetic), and often also lifts the domestic currency's spot rate; but how far it rises, and how long it lasts, has no reliable formula. {#ch9.p4}

For the long-run exchange rate and purchasing power parity (the same thing should cost the same in two countries), see <a href="../where-money-comes-from/#ch9">chapter 9</a> of Where Money Comes From. {#ch9.see .see}

Model limits: the 10% annual exchange-rate volatility, the crashes on average once every 10 years, and the 20% size of each crash are set to show the scale, not estimated. There are no transaction costs, margin requirements, or changes in interest rates. {#ch9.limit .take}
:::

::: strings
ch9.unit.pct: {v}%
ch9.cv.x: Year →
ch9.cv.y: ↑ Start = 1
ch9.say.zero: Both rates are the same, so there is no interest gap to earn; the forward rate that CIP gives equals the spot rate.
ch9.say.uip: UIP world: the high-rate currency depreciates by about {fp}% a year on average, just eating up the interest gap. The average annualised return across 200 paths is only <em>{avg}%</em> (slightly below zero, the compounding drag from volatility).
ch9.say.neg: Here the “high-rate” side actually has the lower rate: you are borrowing the more expensive money, the interest gap is negative by {d} percentage points, and on average the trade loses on interest. The 200-path annualised average is <em>{avg}%</em>.
ch9.say.rw: Random walk: on average most of the {d}-point interest gap stays with you, and the average annualised return over 200 paths is <em>{avg}%</em>. A single path can be far from that average: the one shown returns {ann}% a year, with a maximum drawdown of {dd}%.
ch9.say.crash: With crashes added: in ordinary times the gap is earned steadily, and now and then the currency drops 20% at once. The average annualised return over 200 paths falls to <em>{avg}%</em>; the path shown returns {ann}% a year, with a maximum drawdown of {dd}%.
:::

::: prose ch10
Once the short rate hits its floor, the central bank still has two tools: promising to hold rates at zero for longer (forward guidance), and buying long-term bonds to push down the term premium (quantitative easing). Both work through the curve from chapter 4. {#ch10.law .law}

Cash pays zero. If deposit rates fell far below zero, people would switch to holding cash, so nominal rates have an **effective lower bound** near zero. A few central banks have set rates slightly below zero, but not by much: the ECB's deposit facility rate bottomed at −0.50% (from September 2019 to July 2022). The Taylor rule in chapter 6 called for clearly negative rates in 2009 and 2020, and that gap has to be filled some other way. {#ch10.p1}

Chapter 4 said that the long rate ≈ the average of expected short rates + the term premium. That gives two routes: change expectations, by promising that zero rates will last longer; or push down the term premium, by having the central bank buy long-term bonds from the market, so that private holders bear less duration risk and demand less compensation. The second is called **quantitative easing** (QE): the central bank swaps newly created reserves for bonds (for how reserves are created, see <a href="../where-money-comes-from/#ch2">chapter 2</a> of Where Money Comes From). {#ch10.p2}
:::

::: strings
dg.qe.cap: Figure 8. What a bond purchase swaps (schematic). The central bank does not “spend” anything: it trades one of its own liabilities (reserves) for an asset (bonds); what changes is who bears the interest-rate risk on long bonds. In Figure 4 in chapter 5, this makes both sides of the central bank's balance sheet grow together.
dg.tl.aria: Diagram: 100 received in years 1, 10 and 30, each discounted back to today at 3%
dg.tl.head: Rate {r}%: each year divides by 1.03
dg.tl.row: Year {t}: 100 → {pv} today (divided {t} times)
dg.tl.today: ● Today
dg.tl.far: Year 30
dg.dur.aria: Diagram: a 30-year bond with a 2% coupon. The present value of each payment sits like a weight on the timeline at the year it arrives; the balance point is the duration
dg.dur.head: {T}-year, {c}% coupon, {y}% yield: present values by year
dg.dur.coupons: Coupon {c}/yr: value {a} → {b}
dg.dur.final: Last year: {cf} incl. principal, PV {pv}
dg.dur.pivot: ▲ Balance point, year {d} (Macaulay)
dg.dur.tick: Year {t}
dg.dur.note: Modified duration {dm}: price change per 1-point yield rise
dg.fwd.aria: Diagram: a spot rate runs from today to the end of year n, while a forward rate covers just one year of it; the numbers come from the US Treasury curve of 30 June 2023
dg.fwd.head: One curve, two readings (US, 30 June 2023)
dg.fwd.spot: {n}-year spot {v}%
dg.fwd.fwd: Year {n}: {v}%
dg.fwd.today: Today
dg.fwd.year: End yr {n}
dg.fwd.legSpot: Cyan: the spot rate, the annual rate for borrowing from today to the end of year n.
dg.fwd.legFwd: Gold: the forward rates, fixed today, each for one year. Compounded over n years they equal the n-year spot rate.
dg.bs.aria: Diagram: the balance sheets of the central bank and a commercial bank. Reserves are a liability of the central bank and at the same time an asset of the bank
dg.bs.cb: Central bank
dg.bs.bank: A commercial bank
dg.bs.assets: Assets
dg.bs.liab: Liabilities
dg.bs.bonds: Treasuries etc.
dg.bs.lending: Loans to banks
dg.bs.cash: Cash in circulation
dg.bs.reserves: Reserves
dg.bs.gov: Govt deposits
dg.bs.loans: Loans, securities
dg.bs.deposits: Customer deposits
dg.bs.equity: Capital
dg.bs.same: Same reserves: liability here, asset there
dg.ladder.aria: Diagram: the Fed's three administered rates, the target range and the federal funds rate actually traded, on one scale
dg.ladder.head: Fed rates, in effect since {d}
dg.ladder.srf: {v}%  Standing repo facility
dg.ladder.iorb: {v}%  Interest on reserve balances
dg.ladder.onrrp: {v}%  Overnight reverse repo rate
dg.ladder.effr: Federal funds rate {v}% ({m} average)
dg.ladder.range: Target range {lo}%–{hi}%
dg.ladder.note: White dots: traded rates. Other lines: set by the Fed.
dg.chan.aria: Diagram: the policy rate reaches demand through four channels (expectations, asset prices, the exchange rate and bank lending); demand shapes the output gap and inflation, which in turn feed back into the policy rate
dg.chan.policy: Policy rate
dg.chan.exp: Expectations (ch. 4)
dg.chan.asset: Stocks, houses, mortgages (ch. 8)
dg.chan.fx: FX rate (ch. 9)
dg.chan.bank: Bank lending conditions
dg.chan.demand: Demand: spending, net exports
dg.chan.gap: Output gap x
dg.chan.infl: Inflation π
dg.chan.kappa: Slope κ
dg.chan.rule: Dashed: policy rule, fed by π and x (ch. 6)
dg.chan.cost: Cost shock u (oil, supply chains), skips demand
dg.cip.aria: Diagram: from domestic currency today to domestic currency in a year there are two riskless routes: deposit the domestic currency directly, or convert it into foreign currency, deposit that, and convert back at the forward rate
dg.cip.h0: Today: domestic
dg.cip.h1: In 1 year: domestic
dg.cip.f0: Today: foreign
dg.cip.f1: In 1 year: foreign
dg.cip.top: Top: deposit domestic, × (1 + i)
dg.cip.bottom: Bottom: deposit foreign, × (1 + i*)
dg.cip.left: Convert to foreign ÷ S
dg.cip.right: Back at forward × F
dg.cip.eq: Both are riskless, so they must match:
dg.cip.eq2: F = S·(1 + i)/(1 + i*)
dg.cip.ex: Example: S = {S}, i = {i}%, i* = {is}%: F = {F}
dg.qe.aria: Diagram: in QE, the central bank swaps newly created reserves with the market for long-term bonds
dg.qe.cb: Central bank
dg.qe.mkt: Banks, investors
dg.qe.res: New reserves
dg.qe.bonds: Long bonds
dg.qe.cbFx: Central bank: assets and liabilities grow
dg.qe.mktFx: Market: fewer bonds, more reserves
dg.qe.tp: Less duration risk: term premium and long rates fall.
dg.qe.qt: QT: maturing bonds not rolled over; reserves shrink.
:::

::: prose ch10-2
### How far forward guidance and QE each push down long rates {#ch10.model.title}

The short rate is 0 now, returning to 3% (the gap halving every 1.5 years), with a 10-year term premium of 1 percentage point. This is the model from chapter 4, and these three numbers are set for illustration. Drag “years of promised zero rates” and “long-term bonds bought by the central bank (% of GDP)” to see how far the 10-year rate is pushed down. The effect of QE is converted from the estimates of Gagnon et al. (2011), with low, central and high cases to choose from. {#ch10.model.how .how}
:::

::: strings
ch10.model.aria: Components of the 10-year rate: the expectations part, the term premium, and the portions pushed down by forward guidance and QE
ch10.cv.exp: Expectations part
ch10.cv.tp: Term premium
ch10.leg.y: 10-year rate with tools
ch10.cv.fg: Forward guidance
ch10.cv.qe: QE
ch10.ctl.L: Years of promised zero rates
ch10.ctl.qe: Long bonds bought (% of GDP)
ch10.ctl.est: Estimate of the QE effect
ch10.est.low: Low
ch10.est.central: Central
ch10.est.high: High
ch10.read.y: 10-year rate
ch10.read.fg: Pushed down by forward guidance
ch10.read.qe: Pushed down by QE
ch10.read.b30: 30-year Treasury price (2% coupon)
:::

::: prose ch10-3
Gagnon, Raskin, Remache and Sack (2011) studied the $1.725 trillion of purchases the Fed announced between December 2008 and March 2010 (about 12% of 2009 GDP). In event studies, the 10-year term premium fell by 50–100 basis points (depending on the events and windows chosen); in time-series regressions, by 38–82 basis points. Their summary: between 30 and 100 basis points, with most estimates in the lower and middle thirds of that range. The regression coefficient is: each 1% of GDP in long bonds removed from private holdings lowers the term premium by 4.4 basis points (6.4 basis points in ten-year-equivalent terms). The model's central case uses this figure, and the low and high cases spread 30 and 100 basis points evenly over 12% of GDP. With the default parameters, a 2-year promise of zero rates takes the 10-year rate from 3.36% to 2.77%; adding purchases equal to 12% of GDP (central case) brings it to 2.24%. {#ch10.p3}
:::

::: prose ch10-4
### The balance sheets of the Fed and the ECB, 2007–2026 {#ch10.bs.title}

Total assets at month-end, in trillions (dollars, euros). The data are real. {#ch10.bs.how .how}
:::

::: strings
ch10.bs.aria: Total assets of the Fed and the ECB, 2007 to 2026
ch10.leg.fed: Fed (trillion dollars)
ch10.leg.ecb: ECB (trillion euros)
:::

::: prose ch10-5
The two balance sheets trace the history. The Fed's total assets were about $0.87 trillion at the start of 2007, rose to about $8.94 trillion at the end of March 2022 (month-end data), and after “quantitative tightening” (QT: maturing bonds were no longer rolled over) fell to about $6.75 trillion in early November 2026. In October 2025 the Fed announced that it would stop shrinking its balance sheet from 1 December, and afterwards began buying short-term Treasury bills to keep reserves “ample.” The ECB's peak was about €8.84 trillion (June 2022); in early November 2026 it was about €5.91 trillion, with maturing bonds still not being rolled over. <span class="tag m">Contested</span> QT is the reverse of QE, but its effects need not be symmetrical: the shrinkage was announced in advance and proceeded slowly, and researchers differ widely on how much it pushed up the term premium. {#ch10.p4}

Model limits: the “4.4 basis points per 1% of GDP” is an average from one regression, which varies widely across periods and market conditions; the model also assumes the effect is linear and permanent. The effect of forward guidance depends on whether markets believe the promise. The model assumes full belief, which is the source of the “forward guidance puzzle” from the previous chapter. {#ch10.limit .take}
:::

::: strings
ch10.unit.pct: {v}%
ch10.unit.pp: {v} points
ch10.unit.years: {v} years
ch10.unit.gdp: {v}%
ch10.unit.chg: {v}%
ch10.cv.base: No tools
ch10.cv.now: With tools
ch10.cv.y: 10-year rate (%) →
ch10.say.none: With no tools, the 10-year rate is <em>{base}%</em>: the expectations part is {e}%, and the term premium {tp} percentage points.
ch10.say.fg: A promise of zero rates for {L} years, with no bond purchases: the 10-year rate falls from {base}% to <em>{y}%</em>, all from the expectations part (down {fg} points). A 30-year Treasury with a 2% coupon rises {b30}% as a result.
ch10.say.qe: No promise, only purchases of long-term bonds equal to {q}% of GDP: the term premium falls {qe} points, and the 10-year rate falls from {base}% to <em>{y}%</em>. A 30-year Treasury with a 2% coupon rises {b30}% as a result.
ch10.say.neg: The 10-year rate is pushed to <em>{y}%</em>, below zero: this has gone beyond what the model's evidence supports. Gagnon et al. studied purchases of about 12% of GDP; extrapolating linearly to this scale has no basis.
ch10.say.main: Promise zero rates for {L} years and buy long-term bonds equal to {q}% of GDP: the 10-year rate falls from {base}% to <em>{y}%</em>; forward guidance pushes it down {fg} points and QE pushes it down {qe} points. A 30-year Treasury with a 2% coupon rises {b30}% as a result.
ch10.bs.y: ↑ Trillions
:::

::: prose ch11
How the government's debt-to-GDP ratio evolves depends on the gap between the average interest rate on the debt, r, and nominal GDP growth, g. When r < g, a smaller deficit can keep the ratio stable; when r > g, a primary surplus is needed. {#ch11.law .law}

Divide debt by GDP: next year's ratio = this year's ratio × (1 + <i>r</i>)/(1 + <i>g</i>), minus the **primary balance** (the balance excluding interest payments, as a share of GDP; negative when there is a deficit). {#ch11.p1}

<i>b</i><sub><i>t</i>+1</sub> = <i>b<sub>t</sub></i>·(1 + <i>r</i>)/(1 + <i>g</i>) − <i>pb</i>  Δ<i>b</i> ≈ (<i>r</i> − <i>g</i>)·<i>b</i> − <i>pb</i><br>Primary balance needed to keep the ratio unchanged: <i>pb</i>\* = <i>b</i>·(<i>r</i> − <i>g</i>)/(1 + <i>g</i>) {#ch11.eq .eq tag=div}

Now add monetary policy. Government debt is not repriced all at once at the new rate: each year only part of it matures and is refinanced at the new rate. So after the policy rate changes, the average rate on the debt takes several years to catch up. In the model, the average maturity of the debt is <i>m</i> years, and each year the average rate moves 1/<i>m</i> of the way toward the market rate (a simplification to make the mechanism visible). The default <i>m</i> = 6: the average remaining maturity of US marketable Treasury debt was about 71 months in the second quarter of 2026. This is the duration of chapter 2, seen from the borrower's side. {#ch11.p2}
:::

::: prose ch11-2
### Debt as a share of GDP over 30 years {#ch11.model.title}

Starting point: debt equal to 100% of GDP, an average rate on the debt of 4%, and a primary deficit of 3%. This set of numbers is close to the US in 2026 (see below), but it is rounded and is not a forecast. Drag the market rate, nominal growth and the primary balance (negative numbers are deficits) to see how the gold line moves. The cyan line is the average rate on the debt, which catches up with the market rate slowly as the debt reprices; the dashed green line is nominal growth. {#ch11.model.how .how}
:::

::: strings
ch11.model.aria: Government debt as a share of GDP over 30 years, and the average interest rate on the debt
ch11.leg.b: Debt / GDP
ch11.leg.r: Average interest rate on debt r
ch11.leg.g: Nominal growth rate g
ch11.ctl.mkt: Market rate
ch11.ctl.g: Nominal GDP growth
ch11.ctl.pb: Primary balance (% of GDP)
ch11.ctl.m: Average maturity of debt
ch11.read.b10: Debt / GDP in year 10
ch11.read.b30: Debt / GDP in year 30
ch11.read.rg: r − g in year 30
ch11.read.stab: Primary balance needed to hold 100%
:::

::: prose ch11-3
With the default parameters (<i>r</i> = <i>g</i> = 4%, a primary deficit of 3%), debt reaches 190% of GDP after 30 years: when <i>r</i> = <i>g</i>, the ratio rises every year by the size of the deficit. Raise the market rate to 6% and it rises to 279%; lower it to 2% and it reaches only 131%. <span class="tag m">Contested</span> There is a debate behind this formula. Blanchard (2019, presidential address to the American Economic Association) points out that for most of US history <i>r</i> < <i>g</i>, when the fiscal cost of public debt may not be high. Critics stress that both <i>r</i> and <i>g</i> are uncertain, and that the more debt there is, the higher <i>r</i> may go: Laubach (2009) estimates that each 1-point rise in the expected debt-to-GDP ratio raises long-term rates by about 3–4 basis points. {#ch11.p3}

The 2026 readings: from FRED data, in the second quarter of 2026 the US federal government's interest payments divided by debt held by the public were about 4.0%; nominal GDP grew about 6.3% year on year (a good part of it inflation); <i>r</i> − <i>g</i> was about −2.3 points; and debt held by the public was about 97% of GDP. <span class="tag m">Forecast</span> The baseline projection of the Congressional Budget Office (CBO) in “The Budget and Economic Outlook: 2026 to 2036” (February 2026): federal debt held by the public rises from about 101% of GDP at the end of fiscal 2026 to 120% in 2036; the primary deficit in 2026 is about 2.6% of GDP. This is an extrapolation under the assumption that current law stays unchanged, and CBO's own range of uncertainty is wide: for 2031 its projection is 110%, and it estimates about a two-thirds chance that the figure falls between 101% and 118%. On 8 October 2026, in response to a request, CBO published two scenarios with higher rates: rates across maturities 0.5 points above the baseline give 124.4% of debt in 2036 instead of 120.2%; 1.5 points higher gives 133.1%. This is the effect that the “market rate” slider in this chapter's model drags. Money and fiscal policy connect here: when the central bank raises rates, the government's interest bill rises within a few years; conversely, if markets begin to doubt that the government will lighten its debt through inflation, the risk premium in long rates rises, and the central bank's position becomes difficult. This situation is called “fiscal dominance.” Sargent and Wallace's (1981) “unpleasant monetarist arithmetic” was the first to write it down as a model; economists disagree on whether it is a real risk in the major economies. {#ch11.p4}

Model limits: <i>r</i>, <i>g</i> and the primary balance are all set as constants, though in reality the three affect each other (high rates depress growth, and deficits widen when the economy is weak). The way debt reprices (moving 1/<i>m</i> of the way toward the market rate each year) is a simplification. {#ch11.limit .take}
:::

::: strings
ch11.unit.pct: {v}%
ch11.unit.pp: {v} points
ch11.unit.years: {v} years
ch11.cv.x: Year →
ch11.cv.y: ↑ Debt / GDP (%)
ch11.cv.y2: Rate (%)
ch11.say.up: <i>r</i> − <i>g</i> ends at {rg} points, primary balance {pb}%: after 30 years debt has risen to <em>{b30}%</em> of GDP. To hold it at 100%, given the final <i>r</i> and <i>g</i>, a primary surplus of {stab}% of GDP is needed.
ch11.say.upg: <i>r</i> − <i>g</i> ends at {rg} points, which would allow a primary deficit of about {stabAbs}% of GDP a year with the debt ratio unchanged. But the primary balance here is {pb}%, beyond that limit, and after 30 years debt has risen to <em>{b30}%</em> of GDP.
ch11.say.up0: <i>r</i> − <i>g</i> is about zero: interest and growth offset each other, and a primary deficit of {pbAbs}% a year simply accumulates: after 30 years debt has risen to <em>{b30}%</em> of GDP. To hold it at 100%, the primary balance must balance.
ch11.say.down: <i>r</i> − <i>g</i> ends at {rg} points, primary surplus {pb}%: after 30 years debt has fallen to <em>{b30}%</em> of GDP.
ch11.say.flat: After 30 years debt is about <em>{b30}%</em> of GDP, barely changed: the effect of <i>r</i> − <i>g</i> and the primary balance cancel out.
:::

::: prose ch12
By November 2026, the Fed, the ECB and the Bank of England had cut rates after the 2022–2023 inflation, and then raised them again after the 2026 energy shock; the Bank of Japan kept raising rates, while the People's Bank of China did not raise rates. The debates centre on how high the neutral rate really is, how big the balance sheet should be, and what lessons the last round of inflation taught. {#ch12.law .law}
:::

### Policy rates, inflation and balance sheets of the major central banks {#ch12.h.rates}

::: prose ch12-2
<span class="tag c">Happened</span>In September 2026 the Fed raised rates by 0.25 points, the first hike since 2023, and its statement said that “inflation remains elevated.” The ECB raised rates by 0.25 points in June and again in September; the Bank of England raised rates in November; and the Bank of Japan raised its rate to 1.25% in September. The People's Bank of China did not raise rates, but changed its “anchor”: from 2 November 2026 it conducts overnight reverse repos every working day at a fixed rate of 1.25%. The 7-day reverse repo, which had served as the policy rate, became a variable-rate tender operated only at times such as tax dates and month-ends. That is to say, it now also pins the price of “one night” directly (chapter 5). The Bank for International Settlements (BIS) annual report of June 2026 wrote that the rise in energy prices again pushed inflation above central-bank targets, echoing the inflation that followed Covid. <span class="tag m">Forecast</span> The median federal funds rate forecast by Fed officials in September 2026 was 4.1% at the end of 2026 and 3.2% in the longer run; the ECB staff's September 2026 euro-area inflation projections were 3.0% for 2026, 2.5% for 2027 and 2.1% for 2028. {#ch12.p2}
:::

### Six key US readings (plug them into the models above) {#ch12.h.merit}

::: prose ch12-3
Read these numbers together: the real policy rate is about 0.8%, below the estimated range of <i>r</i>\* (1.0%–1.65%). If one accepts these estimates, and measures the real rate with core inflation over the past year, policy is not tight; with a different estimate of <i>r</i>\*, or with expected rather than past inflation, the reading could differ, and chapter 6 showed how uncertain <i>r</i>\* is. This is a comparison of readings, not a view on where rates should go. The term premium is about 0.9 points: above the negative values around 2020, but below the levels of the 1990s. The curve is no longer inverted. {#ch12.p3}
:::

### Five things still under debate {#ch12.h.debates}

::: prose ch12-4
**1. Framework review.** <span class="tag c">Happened</span>On 22 August 2025 the Fed revised its Statement on Longer-Run Goals and Monetary Policy Strategy. It dropped the “flexible average inflation targeting” added in 2020 (after inflation had run below 2% for a long time, allowing a period above 2% to “make up” for it), and returned to flexible inflation targeting, with the 2% target unchanged. In his speech that day, Powell said that the idea of “intentional, moderate inflation overshooting” turned out to be beside the point, because the inflation that came was neither intentional nor moderate. On 30 June 2025 the ECB completed its strategy assessment: it kept the symmetric 2% medium-term target, and stated that large and persistent deviations, upward or downward, must be met with action that is forceful or persistent enough. {#ch12.d1}

<strong>2. How high is <i>r</i>\*?</strong> <span class="tag m">Contested</span>The model estimates (the New York Fed's two models: 1.0%–1.65% for the US, and about 0.1% for the euro area from Holston–Laubach–Williams) show only mild changes. Yet the US 10-year Treasury yield was 4.88% on 9 November 2026, higher than the figure assembled from these estimates as “<i>r</i>\* + 2% inflation + term premium” (about 3.9%–4.5%; this is the page's rough calculation). Either <i>r</i>\* is underestimated, or the market is charging for some other risk; there is no conclusion yet. {#ch12.d2}

**3. How big should the balance sheet be?** <span class="tag c">Happened</span>From 1 December 2025 the Fed stopped shrinking its balance sheet, and afterwards bought short-term Treasury bills; its statement says the aim is to “maintain ample reserves.” <span class="tag m">Contested</span>The model in chapter 5 shows the trade-off. With reserves ample (the floor), rates are easy to control, but the central bank's balance sheet is large. With reserves scarce (the corridor), the balance sheet is small, but the rate jumps every day and the central bank must fine-tune daily. How small the balance sheet should be is a question on which people inside and outside the central bank hold different views. {#ch12.d3}

**4. Central bank digital currency.** <span class="tag c">Happened</span>On 9 July 2026 the European Parliament voted 416 in favour, 169 against and 22 abstentions, authorising negotiations with the Council of the EU on legislation for a digital euro. The two reached a provisional agreement on 10 December, which both must still formally adopt. The ECB has said that whether to issue it will be decided only after the legislation is passed and the technical preparation is complete. On 23 January 2025 the US President signed Executive Order 14178, which prohibits federal agencies from promoting the issuance of a central bank digital currency. A law that took effect in July 2026 also bars the Federal Reserve from issuing one through 2030. China's digital renminbi (e-CNY) is in use in pilots. Its link to interest rates is this: if households can hold central-bank digital money directly, whether it pays interest and how much each person can hold will affect bank deposits and the reserve mechanism of chapter 5. The European Parliament's position is to set a holding limit and pay no interest. {#ch12.d4}

**5. Lessons of the last inflation.** <span class="tag m">Contested</span>Bernanke and Blanchard argue that the inflation of 2021–2023 came mainly from price shocks, and that overheating in the labour market played a smaller role at first but lasted longer. Other researchers stress demand and fiscal stimulus, and central banks reacting too slowly. The BIS 2026 annual report writes that in a world with more frequent supply shocks, monetary policy must watch inflation expectations closely; the memory of the last round of inflation is still fresh, and expectations may loosen faster than in the past. The chapter 7 model shows why it matters so much to tell “demand” from “supply”: the answer determines how much output must be given up to hold inflation down. {#ch12.d5}
:::

### Three kinds of knowledge, kept apart {#ch12.h.three}

::: strings
ch12.k1.h: Holds (mathematics and accounting)
ch12.k1: Discounting and duration (chapters 1–2); bootstrapping spot and forward rates from par yields (chapter 3); covered interest parity is an arbitrage relation (chapter 9, when capital is unconstrained); the evolution of the debt ratio (chapter 11).
ch12.k2.h: Happened, and checkable
ch12.k2: The rise in yields in 2022 and the banks' unrealised losses (chapter 2); all 8 recessions since 1960 with a full window were preceded by an inversion in the 12 months before they began, and no recession has so far followed the 2022–2025 inversion (chapter 4, as of October 2026; 3 false alarms by this page's rule, 7 on the stricter count, from a sample of only 8 events); the Fed's rate setting under the floor system (chapter 5); the expansion and contraction of central-bank balance sheets (chapter 10).
ch12.k3.h: Forecast, estimated, or contested
ch12.k3: The value of <i>r</i>*; the slope of the Phillips curve; the effect of QE on the term premium (30–100 basis points, Gagnon et al.); why UIP fails; the future sign of <i>r</i> − <i>g</i>; the Fed's and the ECB's forecasts; CBO's debt projections; the value of the equity risk premium; the timetable for a digital euro.
ch12.p1: The figures below are all dated, and they will go stale (this page was last checked on {checked}). The labels mean: <span class="tag h">Holds</span> true mathematically or by accounting; <span class="tag c">Happened</span> has already occurred and can be checked; <span class="tag m">Forecast or contested</span> a forecast by some institution, or a judgment on which economists disagree, with the source named.
ch12.th.bank: Central bank
ch12.th.rate: Policy rate
ch12.th.infl: Latest inflation
ch12.th.bs: Total assets
ch12.bank.fed: Fed
ch12.bank.ecb: ECB
ch12.bank.boe: Bank of England
ch12.bank.boj: Bank of Japan
ch12.bank.pboc: People's Bank of China
ch12.rate.fed: Target range {rate}%<small>since {date}; unchanged since {held}</small>
ch12.rate.ecb: Deposit facility rate {rate}%<small>since {date}</small>
ch12.rate.boe: {rate}%<small>decided {date} (8–1 vote)</small>
ch12.rate.boj: {rate}%<small>since {date}; unchanged since {held}</small>
ch12.rate.pboc: Overnight reverse repo {rate}%<small>fixed-rate daily operations since {date}; 1-year LPR {lpr1}%, 5-year and above {lpr5}% ({lprDate})</small>
ch12.infl.fed: {v}%<small>core PCE, {m}, year on year</small>
ch12.infl.ecb: {v}%<small>euro area HICP, {m} (final)</small>
ch12.infl.boe: {v}%<small>CPI, {m}</small>
ch12.infl.pboc: {v}%<small>CPI, {m}</small>
ch12.infl.none: —
ch12.bs.usd: ${v} trillion<small>{date}</small>
ch12.bs.eur: €{v} trillion<small>{date}</small>
ch12.bs.none: —
ch12.date.ymd: {d} {mon} {y}
ch12.date.ym: {mon} {y}
ch12.date.q: Q{q} {y}
ch12.date.months: January,February,March,April,May,June,July,August,September,October,November,December
ch12.th.what: Reading
ch12.th.value: Value
ch12.th.ch: Chapter
ch12.m.real: Real policy rate: federal funds rate {effr}% ({em} monthly average) minus core PCE inflation {pce}%
ch12.m.rstar: <i>r</i>* estimate (two New York Fed models, {q}; Fed officials' longer-run projection minus 2%)
ch12.m.tp: 10-year term premium (Kim–Wright, {d})
ch12.m.spread: 10-year minus 3-month spread ({d})
ch12.m.gaps: Inflation gap (core PCE minus 2%) and output gap ({q}, CBO potential output)
ch12.m.rg: <i>r</i> − <i>g</i> ({q}; interest payments ÷ debt held by the public, minus nominal GDP growth)
ch12.v.real: about {v}%
ch12.v.rstar: {a}%–{b}% (implied {c}%)
ch12.v.tp: {v} points
ch12.v.spread: {v} points
ch12.v.gaps: +{a} points / +{b}%
ch12.v.rg: {r}% − {g}% = {v} points
ch12.c.real: Ch. 6
ch12.c.rstar: Ch. 6
ch12.c.tp: Ch. 4, 10
ch12.c.spread: Ch. 4
ch12.c.gaps: Ch. 6, 7
ch12.c.rg: Ch. 11
ch12.limit: The facts in this chapter were checked on 18 November 2026. Each figure is the value at the date it is labelled, not today's value (for example, the 10-year Treasury yield was {v}% as of {d}). The source and opening date of each item are listed in this page's BRIEF.md. Policy rates can change roughly every six weeks, so check the central banks' own websites before relying on any of them.
:::

::: prose ch13
A central bank sets only the price of one night. Put it back in five places and you can see where it moves things, and by how much. {#ch13.law .law}

The headline says “the central bank raised rates by 0.25 percentage points.” Having read this essay, you can go on to ask: {#ch13.p1}

{.plain .qs}
1. <strong>Is the real rate above or below <i>r</i>\*?</strong> Subtract inflation from the nominal rate, then compare the result with the estimated range of <i>r</i>\*. That tells you whether the brakes are being applied or released (chapter 6). {#ch13.q1}
2. **Does the shock come from demand or from supply?** Against a demand shock, the rate can hold both inflation and output steady; against a supply shock, it can only choose between the two (chapter 7). {#ch13.q2}
3. **What did the market already expect?** Long rates react only to the “surprise” part; the wording about the future in the statement often matters more than this time's number (chapters 4 and 10). {#ch13.q3}
4. **Did the long rate move because of expectations or because of the term premium?** The first means the market is guessing how the central bank will act later; the second means the compensation investors demand has changed. The two carry different implications (chapters 4 and 10). {#ch13.q4}
5. **Who has the longest duration?** A 30-year Treasury, a growth stock, someone who has just taken on a floating-rate mortgage, a heavily indebted government: the same rate change is magnified most for them (chapters 2, 8 and 11). {#ch13.q5}

None of these five questions requires you to forecast rates; they only require knowing which places the rate will pass through. {#ch13.p2}

Put together in one sentence: the central bank sets only the *price of one night*; it passes through *expectations* to the whole yield curve, through *discounting* to every “stream of future money,” decides through *duration* who is hit hardest, and through the gap between the <em>real rate and r\*</em> decides whether the economy is being pushed or pulled. {#ch13.sum .sum tag=div}

Related pages on this site: <a href="../where-money-comes-from/">Where Money Comes From</a> (reserves, inflation, exchange rates), <a href="../../../investment/rates/compound-interest/">Compound Interest & Discounting</a> (chapter 1), <a href="../../../investment/rates/interest-rates-bonds/">Interest Rates & Bonds</a> (chapter 2), <a href="../../../investment/basics/stocks-bonds/">Stocks & Bonds</a> (chapter 8), <a href="../../../investment/basics/risk-return/">Risk & Return</a> (chapters 8 and 9). {#ch13.links style="margin-top:2em"}
:::

::: prose footer
Why One Central-Bank Rate Moves the Price of Everything · <a href="../../../">knowledge.integ.life</a><br>Models used in this essay: present value and duration, convexity (Fabozzi, Bond Markets); bootstrapping from par yields; the expectations hypothesis plus term premium (Campbell and Shiller 1991); Poole (1968) reserve-demand model; the Taylor rule (Taylor 1993); the three-equation New Keynesian model (Galí 2015, chapter 3; determinacy condition from Bullard and Mitra 2002); the two-stage dividend discount model (Gordon 1962); equal-payment mortgages; covered and uncovered interest parity; the inversion record, following the convention of Estrella and Trubin (2006) (10-year minus 3-month bond-equivalent yield); debt dynamics b′ = b(1+r)/(1+g) − pb.<br>Data: the Federal Reserve Bank of St. Louis's FRED database, obtained on 11 November 2026 and checked point by point on 18 November: the federal funds rate, core PCE price index, real GDP and CBO potential GDP, Treasury par yields, 10-year and 3-month rates, the NBER recession indicator, the Kim–Wright term premium, Fed and ECB total assets, federal debt and interest payments; New York Fed r\* estimates (released in August 2026, running to Q2 2026).<br>Literature: Gagnon et al. 2011 (QE); Schorfheide 2008, Hazell et al. 2022, Benigno and Eggertsson 2023, Bernanke and Blanchard 2025 (Phillips curve and inflation); Clarida, Galí and Gertler 2000; Orphanides 2001; Del Negro et al. 2012; Campbell and Shiller 1988; Glaeser, Gottlieb and Gyourko 2010; Fonseca and Liu 2024; Fama 1984; Brunnermeier, Nagel and Pedersen 2008; Du, Tepper and Verdelhan 2018; Blanchard 2019; Laubach 2009; Sargent and Wallace 1981.<br>Institutional materials: Fed statements and the implementation note of 16 September and 28 October 2026, the September 2026 Summary of Economic Projections, the April 2023 review of Silicon Valley Bank; the FDIC quarterly banking profile for Q4 2022; the ECB decision of 10 September 2026 and strategy assessment of 30 June 2025; the Bank of England's November 2026 Monetary Policy Report; the Bank of Japan website; the BIS Annual Economic Report 2026; the US Congressional Budget Office's “The Budget and Economic Outlook: 2026 to 2036” (February 2026) and its scenarios of 8 October 2026 on higher interest rates; PBoC Open Market Operations Announcement No. 13 [2026]; European Parliament press releases of 23 June 2026 and 9 July 2026. The full list with links is in this page's BRIEF.md. {#footer .wrap tag=div}
:::
