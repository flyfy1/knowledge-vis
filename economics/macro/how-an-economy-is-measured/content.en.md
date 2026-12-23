---
lang: en
---

<!-- English copy for how-an-economy-is-measured. Key-for-key parity with copy.zh.js. -->

::: strings
doc.title: How an Economy Is Measured · An Interactive Essay
doc.desc: How do we measure how well an economy is doing? From the three-sided GDP identity, price indexes and CPI, growth-rate traps, PPP and Gini, labour markets, business cycles and the Sahm rule, and Solow growth accounting to GDP boundaries and the 2025 SNA frontier.
nav.back: ← Knowledge Index
nav.lang: Language
:::

::: prose hero
ECONOMICS · MACRO MEASUREMENT {#hero.kicker .kicker tag=div i18n=text}
:::

# How an Economy Is Measured {#hero.title}

::: prose hero-2
How do we measure how well an economy is doing? {#hero.sub .sub}

Every day the news is filled with figures: how much GDP grew, how fast CPI rose, whether unemployment is high or low, and whether total factor productivity is accelerating or stalling. Yet there is no natural, ready-made ruler for "how much a country actually produced in a year." Every macroeconomic metric is a deliberate choice among boundaries, weights, and accounting definitions. This essay unpacks ten core indicators, inviting you to interactively explore the underlying equations and historical data to see what each metric captures—and what it deliberately or unavoidably leaves out. {#hero.lead .lead}

**Author & Model Note:** This essay was authored by AI and verified by unit tests (see BRIEF.md for model and data details). The mini-economies in Chapters 1–9 are simplified didactic models designed to make accounting identities and index biases tangible; empirical macro and revision vintages in Chapters 4, 6, 7, 8, and 10 come from public FRED, ALFRED, and Penn World Table (PWT) data (retrieved 2026-11-13), with latest country figures from IMF, NBS, and Eurostat releases. This article explains statistical mechanisms and known limitations; it makes no economic forecasts and constitutes neither investment nor policy advice. {#hero.note .note}
:::

::: strings
toc.label: Table of Contents
:::

## CONTENTS · 11 CHAPTERS {#toc.title}

::: strings
ch1.title: Why a Loaf of Bread Gets Counted Three Times from Three Angles
ch2.title: Nominal vs Real: Price Indexes Are a Choice
ch3.title: CPI in Practice: Why Your Shopping Cart Disagrees with Official Stats
ch4.title: Four Traps in Growth Rates: Annualisation, Base Effects, Seasons & Revisions
ch5.title: Cross-Country Comparisons & Distribution: Whose $100, Whose Average?
ch6.title: Labor Market: Why Falling Unemployment Is Not Always Good News
ch7.title: Business Cycles: Who Calls a Recession, and Why the Ruler Itself Is Rewritten
ch8.title: Productivity & Growth Accounting: Total Factor Productivity Is Just the Residual
ch9.title: What GDP Leaves Out: Boundaries, Depreciation & the Disaster Paradox
ch10.title: The Measurement Frontier: Free Digital Goods, AI, 2025 SNA & Late-2026 Benchmarks
ch11.title: Five Questions to Ask Whenever You Read Economic News
:::

::: prose ch1
Gross Domestic Product (GDP) counts only newly added value. Calculating it via production, expenditure, or income must yield the exact same total; including intermediate goods would double-count output out of thin air. {#ch1.law .law}

Imagine a mini-economy with just four entities: a farm sells wheat to a flour mill for **30**, the mill grinds it into flour and sells it to a bakery for **55**, the bakery bakes bread and sells it to consumers for **100**, and an equipment maker sells the bakery a new oven for **20**. Summing every transaction produces total gross sales (gross output) of **205**—yet that clearly overstates reality, because the wheat was counted three times and the flour twice. {#ch1.p1}

To eliminate double counting, national accounting relies on **value added**: each stage records only "revenue from sales minus purchases of raw materials." This accounting rule binds three entirely different ledgers to the exact same total—under a standard simplified closed economy without government: {#ch1.p2}

GDP ＝ <i>Σ</i>(Output − Intermediate Inputs) ＝ <i>C</i> + <i>I</i> + <i>NX</i> ＝ Wages + Profits (including rents and indirect taxes) {#ch1.eq .eq tag=div}
:::

::: prose ch1-2
### Model 1 · Three Approaches to GDP in a Mini-Economy {#ch1.model.title}

Drag the sliders for wheat price, imported cheese, and outsourced baking. Watch how gross sales, all three GDP approaches, and "beyond-boundary" home production move in lockstep. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Comparison bar chart of GDP production, expenditure, and income approaches vs outside-boundary household production
ch1.leg.prod: Production Approach (Sector Value Added)
ch1.leg.exp: Expenditure Approach (C + I + NX)
ch1.leg.inc: Income Approach (Wages + Profits)
ch1.leg.out: Beyond GDP Boundary (Unpaid Household Labor)
ch1.ctl.wheat: Wheat Price
ch1.ctl.imports: Imported Cheese
ch1.ctl.home: Outsourced Home Baking
ch1.read.gross: Gross Sales (Double-Counted)
ch1.read.gdp: GDP (All Three Approaches Equal)
ch1.read.nx: Net Exports NX (Exports − Imports)
ch1.read.out: Uncounted Household Labor
:::

::: prose ch1-3
Try raising the wheat price from 30 to 40: gross sales jump to **215**, farm value added expands to 40, and the flour mill shrinks to 15, yet all three GDP measures remain unchanged at **120**. Next, slide imported cheese to 25: many believe that "subtracting imports in the expenditure identity (<i>NX</i> = <i>X</i> − <i>M</i>) means imports drag down GDP." In reality, imported goods are not produced domestically at all; they are first captured in consumption <i>C</i> (which rises to 125) and then subtracted in <i>NX</i> (becoming **−25**) purely to cancel out foreign production, leaving domestic GDP unchanged at **120**. {#ch1.p3}

The most revealing slider is the third: households initially bake 30 worth of bread at home. Under the **production boundary** of national accounting, unpaid domestic work is excluded from GDP. Once 20 of that baking is outsourced to a store, society consumes the exact same **130** units of bread, yet GDP leaps from 120 to **140**. Second-hand home and car sales (brokerage commissions aside), pure transfer payments (such as state pensions), and illicit informal transactions are likewise excluded. Furthermore, the "Gross" in GDP signifies that annual fixed capital depreciation of **12** is not deducted—subtracting it yields Net Domestic Product (NDP = **108**). {#ch1.p4}

**Model Limitations:** This model omits government purchases, indirect taxes, and inventory adjustments, and fixes wages at 65% of value added; real-world national accounts (such as SNA) also impute services for owner-occupied housing and non-market government services. {#ch1.limit .take}
:::

::: strings
ch1.cv.gross: Gross Sales
ch1.cv.prod: Production
ch1.cv.exp: Expenditure
ch1.cv.inc: Income
ch1.cv.home: Home Labor
ch1.cv.farm: Farm
ch1.cv.mill: Mill
ch1.cv.bake: Bake
ch1.cv.eq: Oven
ch1.cv.c: Consumption C
ch1.cv.i: Investment I
ch1.cv.nx: Net Exports
ch1.cv.w: Wages
ch1.cv.p: Profits
ch1.say.base: Default state: Gross sales of <em>{gross}</em> contain <em>{dup}</em> of double counting; removing intermediate inputs leaves production, expenditure, and income all exactly equal to <em>{gdp}</em> (before deducting depreciation of <em>{depr}</em>, yielding Net Domestic Product NDP = <em>{ndp}</em>).
ch1.say.wheat: When wheat rises to <em>{wheat}</em> while bread remains 100, the mill’s value added is squeezed to <em>{mill}</em> and gross sales rise to <em>{gross}</em>, yet all three GDP measures remain rock-solid at <em>{gdp}</em>.
ch1.say.import: Consumers buy <em>{imp}</em> of imported cheese: consumption <i>C</i> rises to <em>{C}</em> while net exports <i>NX</i> drops to <em>{nx}</em>, exactly cancelling out so domestic GDP remains <em>{gdp}</em>.
ch1.say.home: Shifting <em>{shift}</em> of previously home-baked bread to commercial purchases: total bread consumed across society is unchanged (still <em>{tot}</em>), yet GDP jumps from 120 to <em>{gdp}</em>!
:::

::: prose ch2
Decomposing "spending more money this year" into "buying more goods" versus "prices going up" entirely depends on which year’s basket of goods you use as your weights. {#ch2.law .law}

Last year computing power cost 100 per unit; this year the price plunged 25% to 75, so people bought vastly more of it. Meanwhile haircuts and rent rose from 100 to 106, so people trimmed their consumption slightly. Dividing nominal GDP by a price deflator yields real GDP—but should you weight prices by the initial basket of quantities, or by the ending basket? {#ch2.p1}

Statistical agencies face three classic yardsticks: the **Laspeyres index** clings to the base-period basket <i>q</i><sub>0</sub>, ignoring how consumers substitute toward cheaper computing power; the **Paasche index** looks solely at the current basket <i>q<sub>t</sub></i>; and the **Fisher ideal index** takes their geometric mean. Multiplying successive adjacent annual Fisher changes yields the **chained Fisher index**: {#ch2.p2}

<i>P<sub>L</sub></i> = Σ<i>p<sub>t</sub>q</i><sub>0</sub> / Σ<i>p</i><sub>0</sub><i>q</i><sub>0</sub> ,&nbsp; <i>P<sub>P</sub></i> = Σ<i>p<sub>t</sub>q<sub>t</sub></i> / Σ<i>p</i><sub>0</sub><i>q<sub>t</sub></i> ,&nbsp; <i>P<sub>F</sub></i> = √(<i>P<sub>L</sub></i> · <i>P<sub>P</sub></i>) {#ch2.eq .eq tag=div}
:::

::: prose ch2-2
### Model 2 · Price Indexes and Substitution Bias Lab {#ch2.model.title}

Adjust the annual price drop of computing, the elasticity of substitution <i>σ</i> (consumer price sensitivity), and import share. The top chart shows four price index trajectories; the bottom shows real GDP growth over two years under each index. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Charts of Laspeyres, Paasche, chained Fisher, and true utility price indexes from Year 0 to Year 2 alongside real GDP growth bars
ch2.leg.l: Laspeyres (Fixed Base Basket)
ch2.leg.p: Paasche (Current Basket)
ch2.leg.f: Chained Fisher Index
ch2.leg.true: True Cost-of-Living Index (CES)
ch2.ctl.drop: Annual Tech Price Drop
ch2.ctl.sig: Elasticity of Substitution σ
ch2.ctl.imp: Tech Import Share
ch2.read.l: Year 2 Laspeyres Index
ch2.read.p: Year 2 Paasche Index
ch2.read.f: Year 2 Chained Fisher
ch2.read.bias: Substitution Bias (Laspeyres − Fisher)
:::

::: prose ch2-3
Under default parameters (computing prices dropping **25%** annually, services rising 6%, elasticity of substitution **1.5**), two-year nominal GDP increases by just **1.7%**. Fixed to Year 0 weights, Laspeyres fixates on services having an 80% initial budget share, reporting prices rose to **101.1** and deflating real growth to a meager **0.6%**. In contrast, current-weighted Paasche drops to **89.1** and chained Fisher lands at **95.6**, uncovering robust real growth of **6.3%**. The **6.2** index-point gap between them is **substitution bias**. Dragging <i>σ</i> to 0 collapses all three indexes back into a single point (**101.1**). {#ch2.p3}

In the real world, the U.S. Bureau of Economic Analysis (BEA) suffered from fixed-base Laspeyres distortions during the 1990s IT revolution when computer prices plummeted and unit sales surged, prompting its official switch in **January 1996** to chained Fisher indexes for real GDP. It is equally essential to distinguish **CPI (Consumer Price Index)** from the **GDP deflator**: CPI tracks a basket of consumer purchases (including imports, excluding industrial machinery), whereas the GDP deflator tracks everything produced domestically (including investment goods and exports, excluding imports). Increasing the "Tech Import Share" slider clearly shows them parting ways. {#ch2.p4}

Further reading: On the monetary forces and nominal anchors behind inflation, see <a href="../../money/where-money-comes-from/#ch4">Chapter 4 of “Where Money Comes From”</a>. {#ch2.see .see}

**Model Limitations:** The two-good CES model features only smooth continuous substitution, omitting discrete arrivals of entirely new goods or qualitative leaps at unchanged sticker prices—the hardest real-world CPI challenges explored in the next chapter. {#ch2.limit .take}
:::

::: strings
ch2.cv.top: Price Index (Year 0 = 100)
ch2.cv.bot: Two-Year Real Growth Deflated (%)
ch2.cv.y0: Year 0
ch2.cv.y1: Year 1
ch2.cv.y2: Year 2
ch2.cv.nom: Nominal
ch2.cv.las: Laspeyres Real
ch2.cv.fis: Chained Real
ch2.cv.tru: True Utility
ch2.say.base: Over two years nominal GDP changed by <em>{nomG}%</em>. The fixed-base Laspeyres index claims prices rose to <em>{pL}</em>, putting real growth at <em>{realL}%</em>; chained Fisher deflates prices to <em>{pC}</em>, showing real GDP changed by <em>{realF}%</em> (closely tracking the true utility growth of 6.1%).
ch2.say.nosub: When substitution elasticity <i>σ</i> = 0 (consumers do not buy more computing despite price cuts), Laspeyres, Paasche, and Fisher collapse identically to <em>{pL}</em>, and substitution bias is <em>0.0</em> pts.
ch2.say.import: If <em>{imp}%</em> of discounted tech goods are imported: they remain fully reflected in household CPI (<em>{cpi}</em>), but are purged from the domestic GDP deflator (<em>{def}</em>), causing the two to diverge.
:::

::: prose ch3
Official CPI reflects aggregate societal expenditure shares and treats quality improvements as implicit price cuts; if your spending habits or valuation of quality differ, your experienced inflation will diverge. {#ch3.law .law}

Why does the news report inflation at 2%–3% while rent and gas feel suffocating? The first reason is **expenditure weighting**. Standard CPI baskets aggregate total dollars spent across society, not the average budget of a median household. The second reason is **Owners’ Equivalent Rent (OER)**: homeowners do not pay monthly rent. To avoid mixing capital asset investment with consumption, statistical bureaus estimate what an owner would pay to rent their own home. In the U.S. CPI, shelter (dominated by OER) commands about a third of the entire basket. {#ch3.p1}

The third reason is **hedonic quality adjustment**. A laptop sold for $1,500 last year; this year an updated model with double the memory and speed still sells for $1,500. Although its sticker price never dropped, statisticians count the doubled capability as a steep quality-adjusted price reduction. In 1996, the landmark **Boskin Commission** reported to the U.S. Senate that CPI overstated changes in the true cost of living by about **1.10** percentage points annually (upper/lower-level substitution accounted for 0.15 + 0.25 pp, outlet bias 0.10 pp, and quality change/new products a dominant **0.60** pp). The Bureau of Labor Statistics (BLS) subsequently adopted geometric weighting and expanded hedonic modeling; subsequent studies (e.g. Lebow & Rudd 2003) estimated the remaining bias narrowed, yet remained around **0.9** percentage points. {#ch3.p2}
:::

::: prose ch3-2
### Model 3 · Personal Basket & CPI Deconstruction Lab {#ch3.model.title}

Adjust your shelter share, energy share, and energy price shock, then toggle quality adjustment and Owners’ Equivalent Rent (OER) to compare four distinct CPI inflation metrics. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Comparison chart of headline CPI, core CPI, personal experienced CPI, and unadjusted CPI
ch3.ctl.sh: Your Shelter Weight
ch3.ctl.en: Your Energy Weight
ch3.ctl.shock: Energy Price Shock
ch3.ctl.hed: Hedonic Quality Adjustment (Electronics)
ch3.ctl.oer: Include Owners’ Equivalent Rent (OER)
ch3.read.head: Official Headline CPI
ch3.read.core: Official Core CPI (Ex Food & Energy)
ch3.read.pers: Your Personal CPI
ch3.read.bias: Personal vs Headline Gap
:::

::: prose ch3-3
Set the energy shock to +30%, shelter weight to **45%**, and energy to **15%** (typical for a long-distance commuter renting an apartment): official core CPI remains frozen at **1.44%** and headline CPI reads **3.66%**, while your personal inflation surges to **6.58%**—a full **2.92** percentage points higher. Conversely, switching off hedonic adjustments (assuming tech hardware upgrades are not treated as price declines) lifts baseline headline CPI by **1.56** percentage points from **2.40%** to **3.96%**; removing OER to leave only tenant rent trims headline CPI by **0.48** percentage points down to **1.92%**. {#ch3.p3}

This explains why central banks focus so intensely on **core inflation (Core CPI / Core PCE)**: not because policymakers think families do not buy groceries or gasoline, but because volatile energy and agricultural swings revert quickly to the mean, masking persistent underlying trends. As of **September 2026**, U.S. headline CPI was **3.72%** y/y and core CPI was **2.57%** (no 12-month change was published for October 2026, because the 2025 government shutdown meant October 2025 prices were never collected); in the same month, the Federal Reserve’s preferred Personal Consumption Expenditures (PCE) price index rose **3.65%** headline and **3.12%** core—PCE weights update continuously to reflect consumer substitution like a Fisher chain, whereas CPI weights update far more sluggishly. {#ch3.p4}

**Model Limitations:** The five expenditure weights and baseline inflation figures here are didactic parameters demonstrating sensitivity to definitions; treatment of owner-occupied housing varies across nations (e.g. the Eurozone HICP historically excludes OER entirely). {#ch3.limit .take}
:::

::: strings
ch3.cv.head: Headline CPI
ch3.cv.core: Core CPI
ch3.cv.pers: Personal CPI
ch3.cv.nohed: No Quality Adj
ch3.say.base: Current headline CPI is <em>{head}%</em>, while core CPI (excluding food and energy) is <em>{core}%</em>; your basket matches official weights, leaving a gap of <em>{diff}</em> pp.
ch3.say.diff: At identical prices, your personal CPI is <em>{pers}%</em>, which is <em>{absdiff}</em> percentage points {dir} than official headline CPI (<em>{head}%</em>)!
ch3.say.nohed: Disabling hedonic quality adjustments immediately adds <em>{hdiff}</em> percentage points to headline CPI (raising it to <em>{head}%</em>)—the implicit deflationary dividend of doubled electronics specs evaporates.
ch3.dir.high: higher
ch3.dir.low: lower
:::

::: prose ch4
Before interpreting a growth headline, ask four questions: Is it quarterly annualized or year-on-year? Did the comparison quarter last year suffer a collapse? Have seasonal swings been stripped out? And how much will this vintage be revised? {#ch4.law .law}

One headline reports "Q2 GDP grew 3.4% q/q SAAR," while another notes "Q2 GDP rose 2.1% y/y." The **quarter-on-quarter seasonally adjusted annualized rate (q/q SAAR)** compounds a single quarter’s pace over four quarters to capture immediate momentum; **year-on-year growth (y/y)** compares this quarter directly to the same quarter last year, embedding the collective memory of the past four quarters: {#ch4.p1}

That memory generates the **base effect**: even if current quarterly growth is completely ordinary, a steep plunge four quarters ago produces an optical spike in year-on-year rates today. Even subtler are **seasonal adjustment** and **data revisions**: raw, unadjusted data reliably collapses in Q1 after the Christmas holiday or Lunar New Year; yet when holiday dates shift or habits alter, seasonal filters manufacture false signals. Meanwhile, every "advance estimate" released today is routinely rewritten months and years later. {#ch4.p2}

q/q SAAR = (1 + <i>g<sub>q</sub></i>)<sup>4</sup> − 1 ,&nbsp;&nbsp; y/y Growth = <i>Y<sub>t</sub></i> / <i>Y<sub>t−4</sub></i> − 1 {#ch4.eq .eq tag=div}
:::

::: prose ch4-2
### Model 4 · Base Effects, 2×4 Centered Moving Average Adjustment & ALFRED Revision History {#ch4.model.title}

Switch between three modes: (1) Base effects (see how Year 3 Q1 y/y spikes on ordinary quarterly growth); (2) Seasonal adjustment (classical 2×4 centered moving average decomposition with a 6% seasonal wave); (3) Real revision history (U.S. 2008Q4, 2020Q2, and 2022H1 advance estimates vs latest 2026 vintages). {#ch4.model.how .how}
:::

::: strings
ch4.ctl.mode: Growth Traps Mode
ch4.mode.rates: Annualised Rates & Base Effects
ch4.mode.seasonal: Seasonal Adjustment Decomposition
ch4.mode.revisions: Historical Revisions (ALFRED)
ch4.model.aria: Charts comparing q/q SAAR vs y/y rates, raw vs seasonally adjusted series, and historical US GDP revision vintages
ch4.ctl.dip: Quarter 5 Shock (q/q)
ch4.ctl.reb: Quarter 6 Rebound (q/q)
ch4.ctl.amp: Seasonal Amplitude
ch4.ctl.shift: Year 5 Spending Shift (Q4→Q3)
ch4.read.a: Metric A
ch4.read.b: Metric B
ch4.read.c: Metric C
ch4.read.d: Metric D
:::

::: prose ch4-3
In the baseline "base effect" scenario, steady quarterly growth is 0.5% (annualized **2.02%**). Quarter 5 experiences a sudden **−4.0%** contraction (SAAR **−15.07%**, y/y **−2.55%**); after a mild rebound in Quarter 6, growth immediately returns to 0.5% per quarter. Yet four quarters later in Quarter 9, with no new acceleration whatsoever, y/y growth magically surges to **+3.54%**! Under "seasonal adjustment," a 6% holiday amplitude drives raw unadjusted (NSA) Q1 annualized growth down to a staggering **−36.66%**, while the seasonally adjusted (SA) series tracks the true underlying trend of **+2.42%**. {#ch4.p3}

Switching to "Historical Revisions" presents numbers far more striking than synthetic models (drawn from the St. Louis Fed’s ALFRED vintage database): during the height of the 2008 financial crisis in **2008Q4**, the advance estimate in February 2009 was just **−3.80%**, revised to **−6.34%** by the third estimate and plunged to **−8.89%** in the 2011 annual revision (now standing at **−8.47%** as of November 2026)—the advance release missed over half the recession’s severity. Similarly, **2020Q2** was initially reported at −32.90% and subsequently revised to −27.98%. And the fiercely debated 2022 "technical recession" (where August 2022 vintages showed 2022Q1 at **−1.57%** and 2022Q2 at **−0.93%**) has been revised by November 2026 so that 2022Q2 is now positive at **+0.56%**! Long-term BEA studies show average absolute revisions from advance to second estimates are **0.5** percentage points, to third estimates **0.6** percentage points, and to latest benchmark revisions a full **1.3** percentage points. {#ch4.p4}

**Model Limitations:** The seasonal adjustment here uses a classic 2×4 centered moving average for didactic clarity; statistical agencies use X-13ARIMA-SEATS with holiday regressors. Floating holidays such as the Lunar New Year move across roughly three weeks of the Gregorian calendar, creating substantial moving-holiday bias. {#ch4.limit .take}
:::

::: strings
ch4.ra.a: Steady q/q SAAR
ch4.ra.b: Quarter 5 q/q SAAR
ch4.ra.c: Quarter 5 y/y
ch4.ra.d: Quarter 9 y/y (1-Yr Echo)
ch4.se.a: True Underlying Trend (SAAR)
ch4.se.b: Yr 4 Q1 Raw NSA (SAAR)
ch4.se.c: Yr 4 Q1 Adjusted SA (SAAR)
ch4.se.d: Yr 5 Q4 Adjusted SA (SAAR)
ch4.rv.a: 2008Q4 Advance (2009-02)
ch4.rv.b: 2008Q4 Latest (2026-11)
ch4.rv.c: 2022Q2 Vintage (2022-08)
ch4.rv.d: 2022Q2 Latest (2026-11)
ch4.cv.qq: q/q SAAR
ch4.cv.yy: y/y Growth
ch4.cv.nsa: Raw NSA SAAR
ch4.cv.sa: Adjusted SA SAAR
ch4.cv.adv: Advance / Vintage
ch4.cv.lat: 2026-11 Latest Vintage
ch4.say.rates: After a plunge in Quarter 5 (q/q <em>{dip}%</em>, annualized <em>{dipS}%</em>), the economy in Quarter 9 had long returned to its ordinary 0.5% pace (SAAR <em>{st}%</em>), yet y/y growth leaped to <em>{echo}%</em> purely on the low base!
ch4.say.seasonal: In raw unadjusted data, every Q1 exhibits a fake crash to <em>{nsa}%</em> SAAR; isolating seasonal factors with a 2×4 moving average recovers the smooth true trend of <em>{sa}%</em>.
ch4.say.shift: Note the end of Year 5: shifting merely <em>{sh}%</em> of spending forward from Q4 to Q3 causes fixed seasonal filters to distort Q4 SAAR to <em>{sa5}%</em>.
ch4.say.rev: Real history (ALFRED): 2008Q4 was first reported at <em>−3.80%</em>, revised to <em>−8.89%</em> in 2011, and stands at <em>−8.47%</em> today; 2022Q2 read <em>−0.93%</em> in August 2022 (two negative quarters), but has now been upgraded to a positive <em>+0.56%</em>!
:::

::: prose ch5
Market exchange-rate GDP understates physical living standards in lower-wage economies because haircuts and housing cannot be shipped overseas; within a nation, when growth accrues to the top, GDP per capita diverges from median income. {#ch5.law .law}

According to the IMF World Economic Outlook (October 2026), market-exchange nominal GDP stands at **$32.64 trillion** for the United States, **$21.55 trillion** for China, and **$4.06 trillion** for India. Converted to **Purchasing Power Parity (PPP)**, the U.S. remains $32.64 trillion, while China rises to **$44.55 trillion** and India reaches **$19.19 trillion** (more than quadruple). Why does the exact same economic output in the exact same year look two to four times larger under a different ruler? {#ch5.p1}

The core mechanism is the **Balassa–Samuelson effect**. Divide an economy into two sectors: the **traded goods sector** (cars, microchips, textiles, productivity <i>A<sub>T</sub></i>) subject to global competition, and the **non-traded services sector** (haircuts, restaurant meals, rent, productivity <i>A<sub>N</sub></i>) consumed locally. Traded goods face global competition, tying domestic wages <i>w</i> to <i>A<sub>T</sub></i>. Because local barbers must compete with factories for workers, non-traded prices follow <i>p<sub>N</sub></i> = <i>w</i> / <i>A<sub>N</sub></i> = <i>A<sub>T</sub></i> / <i>A<sub>N</sub></i>. When a developing economy has traded productivity <i>A<sub>T</sub></i> at only 35% of advanced economies, its service prices and aggregate price level <i>P</i> are systematically lower. Meanwhile, even when aggregate GDP is measured accurately, the **mean** frequently masks stagnation in the **median**—even if GDP per capita expands 20%, if growth flows predominantly to top earners, the Lorenz curve bends downward and the <a href="../../../society/inequality/why-the-rich-get-richer/#ch1">Gini coefficient</a> climbs. {#ch5.p2}

<i>p<sub>N</sub></i> = <i>A<sub>T</sub></i> / <i>A<sub>N</sub></i> ,&nbsp; <i>P</i> = (<i>A<sub>T</sub></i> / <i>A<sub>N</sub></i>)<sup>1−<i>γ</i></sup> ;&nbsp;&nbsp; Gini Coefficient <i>G</i> = 1 − 2∫<sub>0</sub><sup>1</sup> <i>L</i>(<i>p</i>) d<i>p</i> {#ch5.eq .eq tag=div}
:::

::: prose ch5-2
### Model 5 · Balassa–Samuelson PPP & Lorenz Curve Lab {#ch5.model.title}

Under "Exchange Rate vs PPP," adjust traded and non-traded productivity to see how local prices drive a wedge between exchange-rate and PPP output (benchmarked against 2026 IMF data); under "Lorenz & Gini," adjust distribution skew to see mean and median income diverge. {#ch5.model.how .how}
:::

::: strings
ch5.ctl.mode: Comparison Mode
ch5.mode.ppp: Market FX vs PPP
ch5.mode.lorenz: Lorenz Curve & Median
ch5.model.aria: Interactive charts comparing market exchange rate vs PPP output, and Lorenz curves with Gini coefficients
ch5.ctl.at: Traded Productivity A_T
ch5.ctl.an: Non-Traded Productivity A_N
ch5.ctl.top: Top 10% Initial Share
ch5.ctl.grow: Aggregate Per Capita Growth
ch5.ctl.skew: Skew Growth to Top Earners
ch5.read.a: Reading A
ch5.read.b: Reading B
ch5.read.c: Reading C
ch5.read.d: Reading D
:::

::: prose ch5-3
Benchmarking default parameters against reality: when <i>A<sub>T</sub></i> = 0.35 and <i>A<sub>N</sub></i> = 0.60, non-traded prices are only 0.58× the advanced benchmark and relative price level <i>P</i> = 0.70, yielding PPP per capita output of **49.7**—a **1.42×** increase over the market exchange rate value of **35.0**. This illustrates why market exchange rates measure an economy’s international purchasing power for semiconductors, crude oil, or foreign debt, while PPP reflects the actual domestic standard of living. {#ch5.p3}

Switching to "Lorenz Curve & Median": under default parameters (top 10% holding an initial 35% income share, starting Gini **0.446**), even if per capita GDP grows **20.0%**, when over 90% of gains accrue to the top decile, real median income rises just **4.2%** while Gini climbs to **0.498**. Only when top-skewed growth is turned off does the median match the full **20.0%** gain, leaving Gini unchanged at 0.446. {#ch5.p4}

Further reading: On long-term PPP convergence of exchange rates, see <a href="../../money/where-money-comes-from/#ch9">Chapter 9 of “Where Money Comes From”</a>; on why mean and median diverge under fat tails, see <a href="../../../probability/everyday/numbers-lie/#c8">Chapter 8 of “Every Number Was True, and the Conclusion Was Still Wrong”</a> and <a href="../../../probability/statistics/mean-median-mode/">Mean, Median, Mode</a>; on mechanisms of wealth concentration, see <a href="../../../demos/scarcity-moves/#c9">Chapter 9 of “Scarcity Moves”</a>. {#ch5.see .see}

**Model Limitations:** Balassa–Samuelson isolates two-sector productivity differentials; real-world tariffs, capital flows, foreign exchange intervention, and property tax regimes also shape price gaps. Furthermore, constructing globally comparable consumption baskets across diverse cultures is intrinsically challenging (e.g. comparing dietary staples or public vs private healthcare). {#ch5.limit .take}
:::

::: strings
ch5.pp.a: Market FX GDP (Base = 100)
ch5.pp.b: PPP Real Output
ch5.pp.c: Relative Price Level P
ch5.pp.d: PPP Multiplier
ch5.lo.a: Mean Income Growth
ch5.lo.b: Median Income Growth
ch5.lo.c: Pre-Growth Gini
ch5.lo.d: Post-Growth Gini
ch5.cv.fx: Market FX GDP
ch5.cv.ppp: PPP GDP
ch5.cv.imf: 2026 IMF WEO ($ Trillion)
ch5.cv.axX: Population (%)
ch5.cv.axY: Income (%)
ch5.cv.eqline: Line of Equality
ch5.cv.bef: Pre-Growth Lorenz
ch5.cv.aft: Post-Growth Lorenz
ch5.say.ppp: With traded productivity <i>A<sub>T</sub></i> = <em>{at}</em> and non-traded <i>A<sub>N</sub></i> = <em>{an}</em>, non-traded prices are <em>{pN}</em>× of the benchmark country and overall price level <i>P</i> = <em>{P}</em>—market FX GDP per capita is <em>{fx}</em>, while real PPP consumption reaches <em>{ppp}</em> (<em>{mult}×</em> of market FX).
ch5.say.lorSkew: Even with mean income rising <em>{mean}%</em>: because gains accrued heavily to the top, median income rose only <em>{med}%</em> and the Gini coefficient widened from <em>{g0}</em> to <em>{g1}</em>!
ch5.say.lorEven: Under proportional growth, mean income rises <em>{mean}%</em> and median income matches it at <em>{med}%</em>; the Lorenz curve remains unchanged and the Gini coefficient holds steady at <em>{g1}</em>.
:::

::: prose ch6
Official U-3 unemployment counts only active job-seekers in the labor force denominator; when the jobless give up searching or full-time workers are reduced to part-time gigs, U-3 cosmetically drops. {#ch6.law .law}

Under ILO and U.S. BLS standards, the working-age population is divided into three groups: the **employed (E)**, the **unemployed (U)** without a job who actively sought work in the past four weeks, and those **not in the labor force (N)**. The headline unemployment rate is **U-3 = U / (E + U)**, and the labor force participation rate is **LFPR = (E + U) / Population**. Adding **marginally attached workers (M)** who stopped searching and part-time workers who want full-time work for **economic reasons (PT)** yields the broader measure: **U-6 = (U + M + PT) / (E + U + M)**. {#ch6.p1}

A single unemployment headline cannot reveal labor market tightness without two foundational relationships: the **Beveridge curve**, plotting the unemployment rate against job openings—along which vacancies and unemployment move in opposite directions during typical cycles, while deteriorating matching efficiency shifts the curve outward; and **Okun’s law**, which estimates the empirical slope relating GDP growth to changes in the unemployment rate Δ<i>u</i> via OLS—a slope that has drifted substantially across decades. {#ch6.p2}
:::

::: prose ch6-2
### Model 6 · Unemployment Definitions (U-3/U-6), Beveridge Curve & Okun’s Law {#ch6.model.title}

Switch across three views: (1) Definitions lab (adjust discouraged workers and involuntary part-time workers); (2) U.S. Beveridge curve (historical 2001–2026-09 FRED trajectory with matching efficiency slider A); (3) Okun’s law regressions (1960–2026 subsample OLS regressions). {#ch6.model.how .how}
:::

::: strings
ch6.ctl.mode: Labor Perspective
ch6.mode.defs: U-3 vs U-6 Definitions
ch6.mode.bev: Beveridge Curve (FRED)
ch6.mode.okun: Okun’s Law OLS (FRED)
ch6.model.aria: Charts of working-age population breakdowns, U-3 vs U-6, US Beveridge curve trajectory, and Okun’s law OLS scatter plots
ch6.ctl.disc: Discouraged Workers Leaving
ch6.ctl.pt: Involuntary Part-Time Workers
ch6.ctl.match: Job Matching Efficiency A
ch6.ctl.era: Regression Sample Era
ch6.era.all: 1960–2026 Full Sample
ch6.era.pre: 1960–2019 Pre-Pandemic
ch6.era.gfc: 2008–2019 Post-GFC
ch6.era.post: 2020–2026 Recent Era
ch6.read.a: Metric A
ch6.read.b: Metric B
ch6.read.c: Metric C
ch6.read.d: Metric D
:::

::: prose ch6-3
In the definitions lab, simulate 10 unemployed workers stopping their job search: not a single person found work (employment-to-population holds steady at 59.40%), yet official U-3 improves from **4.04%** to **2.46%**, with the labor force participation rate falling to **60.90%**. Next, add 24 involuntary part-time workers: U-3 does not budge, while broad U-6 jumps to **11.73%**. Actual U.S. data for October 2026 reflects **U-3 = 4.1%**, **U-6 = 7.9%**, and **LFPR = 61.9%** (BLS / FRED). {#ch6.p3}

Examine the warnings from both historical curves: on the **Beveridge curve**, by March 2022 U.S. unemployment was 3.7% while the job vacancy rate hit an all-time high of **7.5%**, shifting the curve far outward; by September 2026 vacancies cooled to **4.5%** while unemployment hovered at **4.2%**, dropping almost vertically along the steep upper segment and disproving claims that softening vacancies would inevitably trigger massive joblessness. On **Okun’s law**, the 1960–2019 period (240 quarters) yielded a slope of **−0.36** (<i>R</i>² = 0.59), whereas 2008–2019 (48 quarters) steepened to **−0.64** (<i>R</i>² = 0.74), and 2020–2026 (26 quarters) reached **−0.85**—treating an empirical regression slope as a physical constant inevitably fails when macroeconomic regimes shift. {#ch6.p4}

Further reading: On least-squares fitting and spurious correlation traps, see <a href="../../../probability/statistics/regression-correlation/">Regression & Correlation</a>; on distortions when an indicator becomes a target, see <a href="../../../probability/everyday/numbers-lie/#c9">Chapter 9 of “Every Number Was True, and the Conclusion Was Still Wrong” (Goodhart’s Law)</a>. {#ch6.see .see}

**Model Limitations:** The matching function <i>M</i> = <i>A</i>√(<i>UV</i>) here is a steady-state pedagogical simplification; other economies such as China publish surveyed urban unemployment (averaging 5.2% over the first three quarters of 2026), whose coverage and sampling frames differ from the U.S. Current Population Survey (CPS). {#ch6.limit .take}
:::

::: strings
ch6.df.a: Headline U-3 Rate
ch6.df.b: Broad U-6 Rate
ch6.df.c: Participation Rate LFPR
ch6.df.d: Employment-Population Ratio
ch6.bv.a: 2026-09 Actual Unemployment
ch6.bv.b: 2026-09 Actual Vacancy Rate
ch6.bv.c: 2022-03 Peak Vacancy Rate
ch6.bv.d: Model Vacancy at 4% Unemployment
ch6.ok.a: Fitted Slope β (Δu / g_Y)
ch6.ok.b: Growth to Hold Unemployment Steady
ch6.ok.c: Sample R²
ch6.ok.d: Sample Quarters
ch6.cv.pop: Working-Age Population (Total = 1,000)
ch6.cv.rates: Four Labor Force Ratios (%)
ch6.cv.u: Unemployment Rate (%)
ch6.cv.v: Job Openings Rate (%)
ch6.cv.gy: Real GDP Growth y/y (%)
ch6.cv.du: Δ Unemployment y/y (pp)
ch6.say.defsBase: Baseline structure mirrors U.S. October 2026 readings (U-3 = 4.1%, U-6 = 7.9%, LFPR = 61.9%): U-3 is <em>{u3}%</em>, U-6 is <em>{u6}%</em>, and participation is <em>{lfpr}%</em>.
ch6.say.defsDisc: With <em>{disc}</em> unemployed individuals giving up their search: employment is completely unchanged (E/Pop remains {epop}%), yet official U-3 "improves" to <em>{u3}%</em>, while U-6 holds at <em>{u6}%</em> and LFPR drops to <em>{lfpr}%</em>!
ch6.say.defsPt: Adding <em>{pt}</em> involuntary part-time workers: official U-3 is completely unresponsive at <em>{u3}%</em>, while broad U-6 jumps to <em>{u6}%</em>!
ch6.say.bev: Actual U.S. trajectory: pre-pandemic (2019-12) stood at 3.6% / 4.2%; by 2022-03 the curve shifted out to a peak vacancy rate of <em>7.5%</em>; by 2026-09 it retreated almost vertically to <em>4.2%</em> / <em>4.5%</em> without triggering a surge in unemployment.
ch6.say.okun: Over the <em>{era}</em> period ({n} quarters): each additional 1 percentage point of GDP growth lowers unemployment by <em>{absb}</em> pp; stabilizing unemployment requires <em>{zg}%</em> growth (<i>R</i>² = <em>{r2}</em>)—with slopes varying by more than 2× across eras.
:::

::: prose ch7
Judging whether an economy is overheating or in recession relies not on a visible real-time position, but on unobservable "potential output" and lagged institutional calls that are repeatedly revised. {#ch7.law .law}

Many cite "two consecutive quarters of negative real GDP growth" as the definition of a recession, but the official arbiter in the United States, the **NBER Business Cycle Dating Committee**, rejects that shorthand rule of thumb. Instead, it reviews monthly real personal income less transfers, nonfarm payrolls, industrial production, and real wholesale/retail sales, typically declaring peaks and troughs 6 to 21 months after they occur. In the summer of 2022, vintages available in August 2022 indeed reported consecutive declines for 2022Q1 and 2022Q2 (−1.57% and −0.93%), yet the NBER never designated a recession—and later revisions in 2026 revised 2022Q2 into positive territory at +0.56%. {#ch7.p1}

To avoid waiting a year for retrospective NBER announcements, former Federal Reserve economist Claudia Sahm designed a real-time empirical indicator based purely on monthly unemployment—the **Sahm Rule**: when the 3-month moving average of the national unemployment rate exceeds the minimum of the 3-month moving averages from the prior 12 months by **0.50 percentage points or more**, a recession is signaled. Another central gauge is <strong>potential output (<i>Y</i>\*)</strong> and the resulting <strong>output gap (<i>Y</i>/<i>Y</i>\* − 1)</strong> estimated by the Congressional Budget Office (CBO)—yet <i>Y</i>\* is unobservable, rewritten whenever population, immigration, or trend productivity estimates are updated. {#ch7.p2}

Sahm<i><sub>t</sub></i> = <i>ū</i><sub>3m</sub>(<i>t</i>) − min<sub><i>k</i>=1..12</sub> <i>ū</i><sub>3m</sub>(<i>t</i> − <i>k</i>) ≥ 0.50 pp ;&nbsp;&nbsp; Output Gap = (<i>Y</i> − <i>Y</i>\*) / <i>Y</i>\* {#ch7.eq .eq tag=div}
:::

::: prose ch7-2
### Model 7 · Real-Time Sahm Rule Calculator & CBO Potential Output Revisions {#ch7.model.title}

In "Sahm Rule" mode, sweep the threshold slider across all monthly U.S. unemployment data from 1960 to October 2026 (gray shading marks NBER recessions), and toggle "Focus 2018–2026" to examine the July 2024 trigger; switch to "Potential Output" to see how the 2019 baseline was lifted seven years later. {#ch7.model.how .how}
:::

::: strings
ch7.ctl.mode: Cycle Diagnostic Tool
ch7.mode.sahm: Sahm Rule (1960–2026)
ch7.mode.gap: Potential Output & Gap Revisions
ch7.model.aria: Charts of the U.S. Sahm Rule indicator against NBER recession shading from 1960 to 2026 alongside CBO potential output vintage revisions
ch7.ctl.thresh: Sahm Threshold
ch7.ctl.zoom: Zoom to 2018–2026
ch7.read.a: Reading A
ch7.read.b: Reading B
ch7.read.c: Reading C
ch7.read.d: Reading D
:::

::: prose ch7-3
Evaluating FRED monthly unemployment data from 1960 to October 2026 (with October 2025 missing due to the federal shutdown) at the standard **0.50** percentage point threshold, the Sahm rule triggered **11** times: it captured all **9** post-1960 NBER recessions (1960, 1970, 1974, 1980, 1981, 1990, 2001, 2008, 2020) without exception, but produced **2** non-recession triggers—first in July 2003 (0.50 pp, at the tail end of the jobless recovery) and second in **July 2024** (when real-time <code>SAHMREALTIME</code> read **0.53** pp, reaching **0.57** pp in August; historical series revised by later seasonal adjustments place that month at 0.50 pp). {#ch7.p3}

<span class="tag m">Active Debate</span> Why did the Sahm Rule flash in 2024 without an ensuing recession? Even Claudia Sahm publicly pointed out that surging labor supply and immigration expanded job-seeker cohorts rather than driving widespread layoffs—the causal mechanism beneath the empirical regularity had shifted. Potential output reflects the same malleability: switching to "Potential Output & Gap Revisions" shows that CBO in November 2019 originally estimated 2019Q4 potential output at **19,064.1** billion in chained 2012 dollars—equivalent to **20,578.5** billion in chained 2017 dollars using BEA’s 2017 GDP deflator of 1.0794 (and 2025Q4 at 23,150.0 billion rebased)—whereas the 2026 release lifted the real path to **20,722.8** billion in 2019Q4 and **23,811.2** billion in 2025Q4 (+3.2% by 2026Q3). Because the ruler itself grew, the 2026Q3 output gap remained a modest **+1.70%** (compared to +4.92% against the rebased 2019 path). {#ch7.p4}

**Model Limitations:** The Sahm rule is an empirical heuristic rooted in postwar U.S. cycles, lacking a structural causal model; potential output and output gaps across all nations depend on production-function assumptions or filtering techniques with wide real-time endpoint revisions. On how central banks set policy rates around r\* and output gaps, see <a href="../../money/why-one-rate-moves-everything/#ch6">Chapters 6–7 of “Why One Interest Rate Moves the Price of Everything”</a> (forthcoming). {#ch7.limit .take}
:::

::: strings
ch7.sm.a: Total Triggers (1960–2026)
ch7.sm.b: Hits on NBER Recessions
ch7.sm.c: Non-Recession Triggers (False Alarms)
ch7.sm.d: Latest Sahm Value (2026-10)
ch7.gp.a: 2026Q3 Real GDP
ch7.gp.b: 2026 CBO Potential Output
ch7.gp.c: 2026 Vintage Output Gap
ch7.gp.d: Gap vs 2019 Vintage (Rebased 2017$)
ch7.cv.sahm: Sahm Indicator (pp)
ch7.cv.yunit: Billions (2017$)
ch7.cv.rec: NBER Recession
ch7.cv.act: Real GDP (GDPC1)
ch7.cv.p26: 2026 Potential Output
ch7.cv.p19: 2019-11 Potential Output (2017$ rebased)
ch7.say.none: none
ch7.say.sahm: At a threshold of <em>{th}</em> pp, the rule triggered <em>{tot}</em> times since 1960: <em>{hit}</em> in-recession triggers (covering all 9 NBER recessions) and <em>{fp}</em> outside recessions ({fpList}). Latest reading ({latestDate}) is <em>{cur}</em> pp.
ch7.say.gap: CBO estimated 2019Q4 potential output at <em>{q19Raw}</em>B (2012$) in Nov 2019—equivalent to <em>{q19Reb}</em>B in 2017$ (using BEA’s 1.0794 deflator)—and revised it to <em>{q19New}</em>B in 2026; the 2026Q3 output gap is <em>+{g26}%</em> (vs +{g19}% on the rebased 2019 path).
:::

::: prose ch8
Total Factor Productivity (TFP) is not a direct laboratory tally of inventions, but the residual left over after subtracting capital and labor contributions from output growth. {#ch8.law .law}

If an economy produces 3% more output this year than last, did that 3% come from longer work hours, building more factories and equipment, or genuine managerial and technological ingenuity? In 1957, Robert Solow introduced **growth accounting**: starting from an aggregate production function <i>Y</i> = <i>A</i> · <i>K<sup>α</sup></i> · <i>L</i><sup>1−<i>α</i></sup>, taking logs and differentiating decomposes output growth into three components—capital accumulation, labor inputs, and the technology term known as <strong>TFP (<i>g<sub>A</sub></i>)</strong>: {#ch8.p1}

Here <i>α</i> is capital’s share of national income (equal to output elasticity under perfect competition and constant returns to scale, historically 0.36–0.42 in the U.S.). The headline metric encountered more frequently is <strong>labor productivity (output per hour, <i>Y</i>/<i>L</i>)</strong>: its growth rate <i>g<sub>Y</sub></i> − <i>g<sub>L</sub></i> = <i>α</i>(<i>g<sub>K</sub></i> − <i>g<sub>L</sub></i>) + <i>g<sub>A</sub></i> can be expanded either by equipping each worker with more capital equipment (capital deepening) or by advancing TFP. {#ch8.p2}

<i>g<sub>Y</sub></i> = <i>α</i> · <i>g<sub>K</sub></i> + (1 − <i>α</i>) · <i>g<sub>L</sub></i> + <i>g<sub>A</sub></i> &nbsp;⇒&nbsp; <i>g<sub>A</sub></i> = <i>g<sub>Y</sub></i> − <i>α g<sub>K</sub></i> − (1 − <i>α</i>)<i>g<sub>L</sub></i> {#ch8.eq .eq tag=div}
:::

::: prose ch8-2
### Model 8 · Solow Growth Accounting on Postwar U.S. Data (1960–2023) {#ch8.model.title}

Select five historical eras (data from Penn World Table real output, capital, and labor share + FRED nonfarm hours), adjust capital share <i>α</i>, and toggle human capital deduction to see how identical economic growth is reallocated. {#ch8.model.how .how}
:::

::: strings
ch8.ctl.period: Historical Era
ch8.per.p1: 1960–73 Postwar Golden Age
ch8.per.p2: 1973–95 Great Slowdown
ch8.per.p3: 1995–05 IT Boom
ch8.per.p4: 2005–19 Secular Stagnation
ch8.per.p5: 2019–23 Pandemic Volatility
ch8.model.aria: Bar charts decomposing U.S. GDP growth into capital, labor, human capital, and TFP residuals across eras from 1960 to 2023
ch8.ctl.alpha: Manual Capital Share α
ch8.ctl.auto: Use Historical Era Mean α
ch8.ctl.hc: Deduct Human Capital (PWT)
ch8.read.gy: Annual Real GDP Growth g_Y
ch8.read.cap: Capital Contribution α·g_K
ch8.read.lab: Labor Hours Contribution (1−α)·g_L
ch8.read.tfp: TFP Residual g_A
:::

::: prose ch8-3
Comparing these five eras immediately clarifies why Moses Abramovitz famously described TFP in 1956 as a **"measure of our ignorance"**: during the **1995–2005** computing and internet expansion, real U.S. output grew **3.37%** annually, with unadjusted TFP contributing a massive **1.67%** (nearly half); yet once schooling and skills (human capital, ~**0.50%**) are isolated via the Penn World Table, pure TFP drops to **1.17%**. Then in **2005–2019**, output growth slowed to **1.85%** with raw TFP sliding to **0.75%** (and just **0.26%** after human capital adjustment), triggering enduring debates over whether technological innovation has plateaued. {#ch8.p3}

Next, drag the <i>α</i> slider: the observed growth rates <i>g<sub>Y</sub></i>, <i>g<sub>K</sub></i>, and <i>g<sub>L</sub></i> do not budge by a single byte, yet shifting capital share <i>α</i> from 0.30 to 0.50 swings estimated TFP widely. Furthermore, real-world **capacity utilization** crashes in recessions and peaks in booms; relying solely on perpetual-inventory capital stocks <i>K</i> dumps cyclical factory utilization swings directly onto TFP. As of **2026 Q3**, U.S. nonfarm business labor productivity (<code>OPHNFB</code>) grew **2.06%** year-on-year. {#ch8.p4}

**Model Limitations:** Growth accounting is an accounting decomposition rather than causal identification—if technological advances induce firms to purchase more machinery (endogenous capital accumulation), the framework attributes that growth to capital deepening <i>α g<sub>K</sub></i> rather than TFP. {#ch8.limit .take}
:::

::: strings
ch8.cv.gy: Total Growth g_Y
ch8.cv.cap: Capital α·g_K
ch8.cv.lab: Hours (1-α)g_L
ch8.cv.hc: Human Capital
ch8.cv.tfp: TFP Residual
ch8.say.base: <em>{per}</em>: Out of <em>{gy}%</em> average annual growth, capital and labor explain <em>{kl}%</em> combined, leaving a TFP residual of <em>{tfp}%</em> (accounting for <em>{sh}%</em> of total growth; labor productivity grew {lp}% annually).
ch8.say.hc: After deducting educational attainment and skill gains (~<em>{hc}%</em>), the raw TFP residual shrinks from {raw}% to a purely technological <em>{tfp}%</em>—human capital accumulation had been lumped into the unknown residual!
:::

::: prose ch9
GDP measures market transaction flows, not additions to national wealth or human well-being; it was never intended as a proxy for the latter, despite being routinely misused as one. {#ch9.law .law}

The preceding eight chapters dissected the mechanics of GDP, CPI, unemployment, and productivity. Stepping outside the perimeter reveals that even if all price deflators and seasonal filters functioned flawlessly, GDP’s blueprint embeds three immense blind spots—not due to ideological malice, but as an inescapable consequence of accounting boundaries. {#ch9.p1}

The first blind spot is **unpaid household production and care**. According to household production satellite accounts compiled by BEA economists Benjamin Bridgman and colleagues, valuing cooking, cleaning, childcare, and durable asset returns at replacement wages adds roughly **23% to 26%** to U.S. nominal GDP (declining from ~37% in 1965 to ~23% as female formal labor participation expanded). The second is **capital depreciation and asset destruction**: if a hurricane destroys $150 billion in housing and grid infrastructure and society spends $120 billion rebuilding, GDP records the $120 billion in construction output while ignoring the $150 billion destruction of wealth. The third is **unpriced externalities and leisure** (such as unpriced carbon emissions and pollution costs). {#ch9.p2}
:::

::: prose ch9-2
### Model 9 · National Account Boundaries & Net Adjustments Sandbox {#ch9.model.title}

Adjust outsourced domestic labor and disaster destruction, and toggle deductions for capital depreciation and pollution costs to compare official GDP, total societal services, and net adjusted output. {#ch9.model.how .how}
:::

::: strings
ch9.model.aria: Bar charts comparing official GDP, total societal services, and net adjusted output after depreciation and pollution
ch9.ctl.home: Marketized Household Work
ch9.ctl.dis: Natural Disaster Asset Damage
ch9.ctl.depr: Deduct Capital Depreciation (GDP → NDP)
ch9.ctl.env: Deduct Unpriced Pollution Costs
ch9.read.gdp: Official GDP
ch9.read.svc: Total Societal Services
ch9.read.adj: Net Adjusted Output
ch9.read.wealth: Net Disaster Wealth Change
:::

::: prose ch9-3
Test both sliders: shifting all domestic labor into paid channels (+23) generates a miraculous official GDP surge to **123**, yet actual services delivered remain unchanged at **123**. Next, simulate a natural disaster causing **15** in asset destruction, mobilizing reconstruction teams that spend **12** (0.8 × 15): official GDP instantly jumps **12%** to **112**, yet tallying destroyed assets and depreciation reveals a net wealth loss of **−3**, dragging net adjusted output down to **106**! {#ch9.p3}

Conversely, while critiquing GDP for omitting leisure and nature is straightforward, pricing them reliably is extraordinarily difficult—should an hour spent reading with one’s child be valued at a babysitter’s wage or the parent’s after-tax salary? Should the social cost of carbon be $50 or $190 per metric ton? Without observable market transactions, forcing shadow prices into a single headline number destroys the objective auditability of transaction accounts. Leading statistical bureaus therefore compile health, environment, distribution, and domestic labor in supplementary **satellite accounts**, preserving the integrity of core GDP while expanding the analytical toolkit. {#ch9.p4}

**Model Limitations:** Rebuilding expenditure is fixed at 0.8 of destruction and pollution costs at 4 units for pedagogical demonstration; in reality, disasters cause business disruptions and production shutdowns, so catastrophic shocks do not invariably increase annual GDP. {#ch9.limit .take}
:::

::: strings
ch9.cv.gdp: Official GDP
ch9.cv.svc: Market + Home Services
ch9.cv.adj: Net Adjusted Output
ch9.say.base: Baseline state: Market GDP is <em>100</em> and unpaid household labor is <em>23</em> (mirroring BEA satellite accounts), totaling <em>123</em> in total societal services.
ch9.say.home: Converting <em>{home}</em> units of housework into commercial services: official GDP rises to <em>{gdp}</em> (+{home}%), yet total meals prepared and care delivered across society remains unchanged at <em>{svc}</em>!
ch9.say.dis: A disaster destroys <em>{dis}</em> units of capital and spurs <em>{reb}</em> units of reconstruction: official GDP perversely surges to <em>{gdp}</em>, while net wealth actually drops by <em>{loss}</em> after asset write-offs (leaving net adjusted output at <em>{adj}</em>)!
ch9.say.ded: Adding unpaid household labor (<em>{unpaid}</em>) to official GDP (<em>{gdp}</em>) totals <em>{svc}</em>; subtracting <em>{ded}</em> in selected depreciation and pollution costs yields net adjusted output of <em>{adj}</em>.
:::

::: prose ch10
As economic activity shifts from priced physical goods to zero-price digital services, intangible data assets, and tumbling survey response rates, national accounting faces its largest overhaul in seventeen years. {#ch10.law .law}

Today people spend hours daily using search engines, navigation maps, open-source code, and generative AI assistants—services priced at **0**. Under classical price × quantity accounting, substituting printed encyclopedias and dedicated GPS units for free digital apps can actually shrink market GDP, even as **consumer surplus** explodes. To measure this invisible output, Erik Brynjolfsson, Avinash Collis, and W. Erwin Diewert formulated **GDP-B (where B stands for Benefits)**, using incentive-compatible choice experiments (e.g. asking users how much compensation they would require to give up digital maps for a month) to estimate shadow consumer welfare. Amid massive AI compute buildouts and software capitalization, neoclassical productivity curves may take decades to register gains—a 2.0 replay of Solow’s 1980s computer paradox. {#ch10.p1}

Concurrently, measurement infrastructure is undergoing two structural transformations. Institutionally, the UN Statistical Commission officially adopted the **System of National Accounts 2025 (2025 SNA)** in **March 2025**, replacing the 2008 SNA: it systematically incorporates **data assets**, **depletion costs** of non-renewable resources, renewable natural capital boundaries, and extended well-being/distribution frameworks into international standards. Technically, response rates across traditional household and establishment surveys have experienced a cliff-like decline—e.g., the U.S. BLS Job Openings and Labor Turnover Survey (JOLTS) establishment response rate tumbled from **nearly 70% (high 60s%)** a decade ago to **around 30%** recently (meaning roughly two-thirds of sampled establishments do not reply, forcing heavy reliance on statistical imputation), compounded by the **Autumn 2025 government shutdown** which temporarily halted October 2025 CPS household survey collection. Central banks increasingly turn to **nowcasting** and **alternative high-frequency price feeds** (such as the Atlanta Fed GDPNow, New York Fed Staff Nowcast, Cleveland Fed daily inflation nowcasts, the Adobe Digital Price Index, and Billion Prices Project / PriceStats online scraping). {#ch10.p2}
:::

::: prose ch10-2
### Model 10 · Survey Non-Response Error Simulator (JOLTS 65% → 33%) {#ch10.model.title}

Slide response rates from 65% down to 33% (mirroring recent JOLTS declines) and adjust non-respondent mean bias to observe how sampling SE and non-response bias compound total RMSE. {#ch10.model.how .how}
:::

::: strings
ch10.model.aria: Bar chart showing how falling survey response rates and non-respondent bias expand sampling SE, systematic bias, and total RMSE
ch10.ctl.resp: Survey Response Rate
ch10.ctl.bias: Non-Respondent Mean Gap Δ (pp)
ch10.sv.a: Effective Sample Size (Target = 1,000)
ch10.sv.b: Sampling Standard Error SE
ch10.sv.c: Non-Response Bias
ch10.sv.d: Total Root Mean Squared Error RMSE
:::

::: prose ch10-3
The table below compiles key latest "Figures of Merit" across major economies as of **November 13, 2026**—note the **definition** and **release date** in each column, because metrics sharing the same label often rest on fundamentally different methodology (real-time nowcasts indicate that as of mid-November 2026, the Atlanta Fed GDPNow tracked U.S. Q4 2026 growth at **3.4%–3.5%** SAAR, while the New York Fed Staff Nowcast stood at **2.9%**): {#ch10.p3}
:::

::: prose ch10-4
To distinguish immutable identities from empirical findings and active debates, we summarize core conclusions in three categories below: {#ch10.p4}
:::

::: strings
ch10.est.h: Established Identities & Index Mathematics
ch10.est.b: GDP production = expenditure = income approach identity; fixed-base Laspeyres indexes overstate inflation when relative prices shift and substitution occurs (chained Fisher eliminates most drift); TFP is the mathematical residual of growth minus factor contributions; year-on-year metrics inevitably generate low-base echoes four quarters later.
ch10.dem.h: Empirical Findings & Historical Evidence (As of 2026-11)
ch10.dem.b: ALFRED evidence: 2008Q4 was revised from −3.80% advance to −8.47%, and 2022Q2 from −0.93% to +0.56%; the Sahm Rule identified all 9 postwar NBER recessions but signaled false alarms in July/August 2024; JOLTS response rates dropped to the ~30% range; UN adopted the 2025 SNA in March 2025; October 2026 inflation stood at China CPI 0.7%, Eurozone HICP 4.0%, and India CPI 6.09%, with U.S. CPI at 3.72% (September; the October 12-month change was not published because of the 2025 shutdown).
ch10.con.h: Frontier Debates & Active Estimations
ch10.con.b: Valuation methods for zero-price digital services and generative AI in GDP-B remain outside core national accounts; when AI capex will translate into measurable TFP acceleration (implementation lags vs true impact); whether the 2024 Sahm trigger was an immigration/supply anomaly or a revised cyclical dynamic; the magnitude of non-response bias amplifying revisions during volatile periods; real-time estimation of potential output <i>Y</i>* and the neutral real rate <i>r</i>*.
:::

::: prose ch10-5
**Data Vintage Notice:** All international and U.S. high-frequency figures in this chapter reflect public releases available as of November 13, 2026, or the IMF October 2026 WEO; subsequent monthly and quarterly revisions will update across respective statistical agencies. {#ch10.limit .take}
:::

::: strings
ch10.cv.se: Sampling SE
ch10.cv.bias: Non-Response Bias
ch10.cv.rmse: Total RMSE
ch10.say.survey: With a response rate of <em>{resp}%</em> ({n} of 1,000 responses): sampling SE is <em>{se} pp</em>; if non-responding firms differ by {b0} pp on average, systematic bias reaches <em>{bias} pp</em>, bringing total RMSE to <em>{rmse} pp</em>.
ch10.tbl.h1: Economy
ch10.tbl.h2: Real GDP Growth
ch10.tbl.h3: Inflation (and Index)
ch10.tbl.h4: Unemployment (and Definition)
ch10.tbl.h5: Productivity / Benchmark Revisions
ch10.eco.us: United States
ch10.eco.cn: China
ch10.eco.ez: Eurozone
ch10.eco.jp: Japan
ch10.eco.in: India
ch10.note.qq337: +3.37% q/q SAAR (BEA)
ch10.note.ytd46: +4.6% YTD y/y (NBS)
ch10.note.imf: IMF WEO (Oct 2026) forecast
ch10.infl.CPI: CPI (Headline)
ch10.infl.HICP: HICP Flash
ch10.infl.TokyoCPI: Tokyo CPI (National Leading)
ch10.inflAlt.us: Core PCE 3.12% (2026-09)
ch10.inflAlt.jp: Core 2.6%
ch10.uDef.U-3: U-3 (U-6 is 7.9%, LFPR 61.9%)
ch10.uDef.urban: Surveyed Urban Rate (NBS)
ch10.uDef.ILO: ILO Seasonally Adjusted (Eurostat)
ch10.uDef.LFS: Labour Force Survey (MIC)
ch10.uDef.PLFS: PLFS (LFPR 55.5%)
ch10.prod.us: Nonfarm Output/Hour +2.06% (Q3); Advance-to-latest mean absolute revision 1.3 pp
ch10.prod.none: Not published at matching freq.
:::

::: prose ch11
Never just ask "how much did it grow"—ask which yardstick was chosen, whether price deflators were applied, who it is being compared to, who was excluded from the denominator, and how much it will be revised months later. {#ch11.law .law}

Next time you open a quarterly economic briefing, earnings macro summary, or a breaking headline trumpeting an "all-time record," run through these five quick diagnostic questions: {#ch11.p1}

{.plain .qs}
1. **Is it nominal or real? Which price index was used to deflate it?**—If real GDP or real wages are cited, was it deflated with a fixed-base Laspeyres index or a chained Fisher index? If "core inflation" is quoted, what was stripped out, and how heavily do Owners’ Equivalent Rent and hedonic electronics adjustments weigh? (See Chapters 2 and 3) {#ch11.q1}
2. **Is it quarterly annualized (SAAR) or year-on-year? Are base effects or seasonal distortions at play?**—When year-on-year growth suddenly jumps, look back four quarters to see if a sharp drop occurred; when first-quarter numbers swing wildly, check whether seasonal adjustments were applied and whether holiday dates shifted. (See Chapter 4) {#ch11.q2}
3. **Does the international comparison use market exchange rates or PPP? Are you looking at the mean or the median?**—Compare trade financing and international capital at market FX rates, but compare domestic living standards at PPP; whenever headlines announce that "per capita income grew," ask how much the median moved and in which direction the Gini coefficient drifted. (See Chapter 5) {#ch11.q3}
4. **Did unemployment fall because people found jobs, or because they stopped looking?**—Look at U-3, labor force participation, broad U-6, and job openings side-by-side; when you see claims of "exceeding potential output" or "approaching recession thresholds," remember that potential output and empirical rules shift when labor supply dynamics change. (See Chapters 6 and 7) {#ch11.q4}
5. **Which vintage is this figure, and what stands outside its boundary?**—Advance GDP releases are revised by more than 1 percentage point on average over time, while unpaid care, asset destruction, environmental externalities, and free digital services remain outside the standard GDP ledger. (See Chapters 1, 4, 8, 9, and 10) {#ch11.q5}

How well an economy is doing can never be distilled into a single percentage. *Accounting boundaries decide what gets summed, price deflators decide how price and quantity are split, sampling definitions decide who enters the denominator, and revision archives remind us never to mistake an advance estimate for a final truth.* Understanding how the rulers are made is the only way to avoid being misled by them. {#ch11.sum .sum tag=div}

**Further Reading:** <a href="../../money/where-money-comes-from/">Where Money Comes From</a> (banking ledger, inflation & PPP) · <a href="../../money/why-one-rate-moves-everything/">Why One Interest Rate Moves the Price of Everything</a> (interest rates, Phillips curve & r − g, forthcoming) · <a href="../../../demos/scarcity-moves/">Scarcity Moves</a> (cost disease & inequality) · <a href="../../../probability/everyday/numbers-lie/">Every Number Was True, and the Conclusion Was Still Wrong</a> (fat-tailed averages & Goodhart’s law). {#ch11.links style="margin-top:2em"}
:::

::: prose footer
Data and model sources: FRED / ALFRED (BEA national accounts & vintages, BLS CPI/CES/CPS/JOLTS, CBO potential output, Penn World Table growth accounting), IMF World Economic Outlook (October 2026), UN System of National Accounts 2025 (March 2025), National Bureau of Statistics of China (NBS), Eurostat, India MoSPI, Boskin Commission (1996), Brynjolfsson et al. (GDP-B). All figures verified via in-page models and automated tests (retrieved 2026-11-13); detailed citations and verification logs available in <code>BRIEF.md</code>. {#footer .wrap tag=div}
:::

::: strings
common.pct: {v}%
common.pp: {v} pp
common.pt: {v} pts
common.unit: {v}
:::
