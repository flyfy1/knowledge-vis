# Brief: What caused the Great Depression?

Writer: Claude (claude-opus-5-6), 2026-12-23. Outline: `keywords-261223/REPORT.md` section 5a. Format: `gap-directions-261223.md`.

- **Directory** `history/economy/what-caused-the-great-depression/` · **Titles** zh「1929 年大萧条的原因：银行、黄金和物价」· en "What Caused the Great Depression? Bank Runs, Gold and Falling Prices"
- **Q:** How did a fall in share prices turn into ten years of unemployment? 一次股市下跌，怎么变成十年的失业？
- **Differs:** the live economics pages own the mechanisms (runs, contagion, debt deflation, the trilemma, tariffs). This page is the historical case: what the record shows, which explanation covers which part of it, and who objects.
- **Ch:** 1 How bad it was, and three separate questions (start, depth, length) · 2 Did the 1929 crash cause it? · 3 Why banks failed and why money shrank · 4 Demand, falling prices and debt · 5 The gold standard and who held the gold · 6 1931: Vienna to New York · 7 Who left gold when, and who recovered · 8 China on silver · 9 Smoot-Hawley and budgets · 10 What ended it, and why ten years · 11 Which explanation covers what; what is still disputed · 12 Great Depression vs Great Recession; questions to use
- **Labs (6):** ch3 cash base, two ratios and the money stock · ch5 one stock of gold, two blocs · ch7 leaving gold early or late, with an exact shuffle test · ch8 a price rule for silver China tried on real data · ch9 a duty in cents when prices fall · ch10 climbing back to a trend that keeps rising
- **Link (all checked live in site-registry.json, 2026-12-23):** why-banks-run, how-a-crisis-spreads, why-recessions-happen, what-sets-an-exchange-rate, why-one-rate-moves-everything, what-makes-prices-rise, where-money-comes-from, who-pays-a-tariff, how-an-economy-is-measured, how-we-know-what-causes-what, can-a-country-go-bankrupt, where-wages-come-from
- **New concepts:** great-depression-causes, wall-street-crash-1929, us-banking-panics-1930s, interwar-gold-standard, china-silver-standard-1930s, smoot-hawley-tariff, great-depression-frontier-2026
- **Search:** what caused the great depression · what caused the great depression of 1929 · great depression vs great recession · how long did the great depression last · 1929年大萧条 · 大萧条的原因 · 大萧条持续了多少年

## For the registrar

Category history, subtopic economy (exists). No alias collides with the registry (tests check this). `deflation-debt-deflation` on what-makes-prices-rise already owns "great depression deflation" and 大萧条物价下跌; left there. page.json has no `status`.

## Proposed edges

- why-banks-run#bank-run > us-banking-panics-1930s : prerequisite (ch3)
- where-money-comes-from#loans-create-deposits > us-banking-panics-1930s : prerequisite (ch3)
- what-makes-prices-rise#deflation-debt-deflation > great-depression-causes : prerequisite (ch4)
- what-sets-an-exchange-rate#trilemma-exchange-rate-regimes > interwar-gold-standard : prerequisite (ch5, ch6)
- interwar-gold-standard > china-silver-standard-1930s : contrast (ch8)
- who-pays-a-tariff#tariff-offsets-currency-retaliation-diversion > smoot-hawley-tariff : applies (ch9)
- why-recessions-happen > great-depression-causes : applies (ch1, ch12)
- wall-street-crash-1929 > great-depression-causes : part of (ch2)

## Pages that should link back

why-banks-run (ch7, lender of last resort), what-makes-prices-rise (ch7, debt deflation), why-recessions-happen (ch6), how-a-crisis-spreads, what-sets-an-exchange-rate (ch7), who-pays-a-tariff (ch6, retaliation).

## Agreement with live pages

what-makes-prices-rise#ch7 states, from the same FRED series: US CPI 1929-33 −24.6%, real GDP −26.3%, nominal GDP −45.3%. This page computes the first two from its own copy of the series and gets the same values; tests pin them. why-recessions-happen#ch5 (its shocks figure) dates the later recession 2007-12 to 2009-06; ch12 uses the matching quarters. where-money-comes-from#ch2 argues that the textbook multiplier is a poor guide to what sets the money stock; ch3 therefore uses it only as an identity for reading the record, and says so.

## Models

| Lab | What it is | Independent check (tests/models.cjs) |
|---|---|---|
| ch3 money | Identity M = H(1+c)/(c+r) on Fed figures. That it returns the published M is true by construction and is not counted as a test | Counterfactuals by a second route: logarithms of hand-typed figures; and balance-sheet totals typed separately |
| ch5 gold | Two blocs, one gold stock; prices proportional to notes; gold flows until prices agree. **Parameters are this page's own** | Closed form P = 1 / (1 − w + w·λ1/λ0), derived by hand, not used in models.js |
| ch7 exits | Real GDP per head; shuffle test over all C(17,k) splits | Second enumeration by bit masks over hand-typed index values |
| ch8 silver | Rule: price = US wholesale / US cents per yuan, against Shanghai | The outside test is the Shanghai index itself; the rule misses by 11.6% on average, stated on the page. Brandt and Sargent's own yearly predictions (their Table 4, subtraction of percentages, another exchange-rate series) agree in sign in all seven years |
| ch9 tariff | Size of the act 7% (US Tariff Commission 1930, both laws applied to 1928 imports, 38.48% to 41.14%) and share set in cents 2/3 (Irwin). Neither is tuned; the result, 56%, misses the actual 59.1%, and Irwin's later 18% overshoots at 62%. The page says reaching the line proves nothing | Built up from single goods with random prices; Irwin (1998) for the split between law and deflation |
| ch10 hole | Compound growth from FRED's 1933 level to Romer's 3.15% trend | Closed form ln(1/(1−gap))/ln(ratio); Romer's date for the return to trend (1942) |

## Sources, and how far each was read

Data read as tables or series:
- FRED: GDPCA, GDPC1, CPIAUCNS, CPIAUCSL, PPIACO, INDPRO, PCECCA, DDURRA3A086NBEA, GPDICA, GCECA, UNRATE, M1109BUSM293NNBR (Dow monthly average). https://fred.stlouisfed.org/graph/fredgraph.csv?id=GDPCA (and the same with each id)
- Board of Governors, Banking and Monetary Statistics 1914-1941 (1943): Table 9 p. 34, Table 66 p. 283, Table 104 p. 395, Table 173 p. 667, page images; the notes state that federal deposit insurance began on 1 January 1934. https://fraser.stlouisfed.org/title/banking-monetary-statistics-1914-1941-38
- Federal Reserve Bulletin, September 1940, pp. 1000-1007, gold reserves, page images. https://fraser.stlouisfed.org/docs/publications/FRB/1940s/frb_091940.pdf
- US International Trade Commission, average duties 1891-2023. https://www.usitc.gov/documents/dataweb/ave_table_1891_2023.pdf
- Maddison Project Database via Our World in Data. https://ourworldindata.org/grapher/gdp-per-capita-maddison-project-database.csv?csvType=full
- Margo 1993, Employment and Unemployment in the 1930s, Table 1 (Lebergott, Darby, real wage). https://fraser.stlouisfed.org/title/journal-economic-perspectives-1167/employment-unemployment-1930s-2391/fulltext

Read in the relevant parts:
- Romer 1993, The Nation in Depression. https://eml.berkeley.edu/%7Ecromer/Reprints/The%20Nation%20in%20Depression.pdf
- Romer 1990, The Great Crash and the Onset of the Great Depression. https://eml.berkeley.edu/~cromer/Reprints/CRomerQJE1990.pdf
- Romer 1992, What Ended the Great Depression? https://eml.berkeley.edu/~cromer/Reprints/What%20Ended%20the%20Great%20Depression.pdf
- Bernanke 2004, Money, Gold, and the Great Depression (account of Friedman and Schwartz and their critics). https://www.federalreserve.gov/boarddocs/speeches/2004/200403022/default.htm
- Irwin 2010 draft, Did France Cause the Great Depression? https://swlb1.aeaweb.org/conference/2012/retrieve.php?pdfid=344
- Ellison, Lee and O'Rourke, The Ends of 27 Big Depressions (AER 2024), draft: departure dates (Table I) and introduction. https://users.ox.ac.uk/~exet2581/27_big.pdf
- Brandt and Sargent 1989, Tables 1, 4, 5 and argument. https://brandt.economics.utoronto.ca/wp-content/uploads/2020/07/1989-JME_19891.pdf
- Cole and Ohanian, New Deal policies and the persistence of the Great Depression. https://faculty.wcas.northwestern.edu/lchrist/papers/newdealandpersistence.pdf
- Velde 2009, The recession of 1937: introduction. https://www.chicagofed.org/publications/economic-perspectives/2009/4qtr2009-part2-velde
- Federal Reserve History essays: great-depression, banking-panics-1930-31, banking-panics-1931-33, stock-market-crash-of-1929, recession-of-1937-38. https://www.federalreservehistory.org/essays/great-depression

Abstract or introduction only:
- Mitchener and Richardson, Contagion of Fear. https://economics.yale.edu/sites/default/files/contagion_of_fear_m-r_ada-ns.pdf
- Richardson and Troost 2009. https://ideas.repec.org/a/ucp/jpolec/v117y2009i6p1031-1073.html
- Calomiris and Mason 2003. https://ideas.repec.org/a/aea/aecrev/v93y2003i5p1615-1647.html
- Bernanke 1983. https://ideas.repec.org/a/aea/aecrev/v73y1983i3p257-76.html
- Irwin 1998, The Smoot-Hawley Tariff: A Quantitative Assessment. https://ideas.repec.org/a/tpr/restat/v80y1998i2p326-334.html
- Eichengreen 1986, The Political Economy of the Smoot-Hawley Tariff. https://ideas.repec.org/p/nbr/nberwo/2001.html
- Mitchener, O'Rourke and Wandschneider, The Smoot-Hawley Trade War. https://ideas.repec.org/p/nbr/nberwo/28616.html
- Eggertsson, Was the New Deal Contractionary? https://ideas.repec.org/a/aea/aecrev/v102y2012i1p524-55.html
- Glass-Steagall Act essay, Federal Reserve History (deposit insurance created by the 1933 act). https://www.federalreservehistory.org/essays/glass-steagall-act
- Li and Nason 2024. https://crawford.anu.edu.au/sites/default/files/2025-01/64_2024_li_nason.pdf

- Bernanke 2002, remarks for Milton Friedman (closing lines). https://www.federalreserve.gov/boarddocs/speeches/2002/20021108/default.htm

At second hand: Friedman and Schwartz 1963 and Temin 1976 through Romer and Bernanke; E. Cary Brown through Romer 1992. Irwin 2011 (15 to 18%) through published reviews only. The Danat-Bank date from Wikipedia (https://en.wikipedia.org/wiki/European_banking_crisis_of_1931).

Added in review:
- Macher 2018, The Austrian Banking Crisis of 1931, LSE working paper 274 (8 and 11 May, 16% of GDP). https://www.lse.ac.uk/asset-library/information/wp274.pdf
- O'Brien, Smoot-Hawley Tariff, EH.net (signing date, Tariff Commission table, economists' doubts). https://eh.net/encyclopedia/smoot-hawley-tariff/
- Burdekin 2008, abstract. https://ideas.repec.org/a/eee/chieco/v19y2008i2p170-182.html
- Ritschl 2002, abstract. https://ideas.repec.org/p/zur/iewwpx/068.html

Not reachable (the sites refuse automated reading): NBER papers in full, CEPR, Minneapolis Fed. Richardson and Troost's own copy returned 404, so no survival rates are quoted.

## Series that differ, and which one the page uses

- Unemployment: Lebergott and Darby differ over whether work-relief jobs count as jobs. Both shown.
- Output: BEA annual real GDP (FRED). It puts 1933 at 26.3% below 1929; Romer 1992 uses an older GNP series, −35%. The page names BEA and does not mix them.
- Money: "deposits adjusted plus currency", −24.5% June 1929 to June 1933. Federal Reserve History says nearly 30% (autumn 1930 to winter 1933), Romer M1 −28% (July 1929 to July 1932). The page says other definitions give up to about 30%.
- Industrial production: FRED's present index, −53.6% July 1929 to July 1932; Romer's table gives 62% on another series.
- Depositors' losses: Fed Table 66, 1.3 bn dollars 1930-33. The 2.5 bn often quoted includes stockholders.
- China 1933-34: Yeh's GDP dips in 1934, Maddison's in 1933. Presented as unsettled.

## Status 2026-12-23 (writer)

Written in zh and en: 12 chapters, 6 labs, 10 diagrams. Not registered, not independently reviewed. For the reviewer:
- Fig. 9 (which explanation covers what) is the writer's judgement.
- ch7: the shuffle test treats countries as independent; the page says they are not. With "early" = left by 1931 the gap was already 3-4 points in 1930-31.
- ch9: 12% and two-thirds were chosen, and landed on the actual 1932 rate (changed in review).
- Seven concepts, counted as six plus the frontier as WRITER.md allows; two of them shared #ch11 (changed in review).


## Status 2026-12-23 (reviewer)

Verdict: READY. Reviewer: a separate Claude Code session; did not write the essay.
Verified-By: Claude Code (claude-opus-5-6, thinking: thinking unavailable), independent review: cold read in zh and en; every FRED and Maddison value in models.js compared with a fresh download; ch7 dates against Ellison, Lee and O'Rourke Table I and both random-split figures recounted with separate code; ch8 prices against Brandt and Sargent Table 1; attributed claims checked in the papers or abstracts listed above; model test, build --check, browser test and canvas sweep rerun.

Corrected:
- ch12 and Fig. 10 compared yearly with quarterly and four-year with twelve-month figures. Now whole-year averages on both sides (GDP -26.3 / -2.6, unemployment 24.9 / 9.6, CPI -24.6 / -0.4); the finer figures are in the text, labelled.
- ch9 lab no longer starts at settings that reach the actual rate; see Models. The 1995 survey is gone (its share could not be confirmed).
- ch7: 2.5% and 6.2% are one-sided and now say so; two-sided 5.0% and 12.4% added.
- ch8: Burdekin 2008 added for the traditional view, Rawski named, Li and Nason marked as a working paper; the rule is said to be too high in all seven years.
- Fig. 9: a real-side row replaces "policy"; the 1928 tightening now counts under money; the text says how each school would redraw it.
- ch6: Creditanstalt asked for help on 8 May, losses public on 11 May. ch7: Ritschl on German deficits.
- great-depression-frontier-2026 moved from #ch11 to #ch10, with title and description to match its aliases.

Still open:
- Brandt and Sargent's own Table 4 uses another Shanghai index (Shanghai chieh-fang ch'ien-hou wu-chia tzu-liao hui-pien, 1958), 2 to 3 points a year different after 1932. Against it the rule misses by 14%, not 11.6%; the page now gives both.
- Not rechecked: the USITC table (the site refused access; 40.1 and 59.1 agree with other accounts), the Fed 1914-41 volume, the September 1940 Bulletin and Margo's table (page images read by the writer).
- Two-thirds specific duties (Irwin) seen only in a search extract; Irwin 2011 only in reviews; the Danat date only on Wikipedia.

## Status 2026-12-23 (registrar)

Registered as history/economy, stage senior. All 8 proposed edges added after checking each against its chapter. Pages named without a concept: the edge
from why-banks-run starts at bank-run-diamond-dybvig (the id bank-run is on where-money-comes-from), the one from why-recessions-happen at
paradox-of-thrift, which ch4 uses. The aliases "how long did the great depression last" / 大萧条持续了多少年 (answered in ch1) and "great depression vs
great recession" (ch12) were dropped: no concept is anchored in those chapters. Back-links added on why-banks-run (ch7), what-makes-prices-rise (ch7),
why-recessions-happen (ch6), how-a-crisis-spreads (ch7), what-sets-an-exchange-rate (ch7) and who-pays-a-tariff (ch6).
