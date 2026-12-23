# why-the-rich-get-richer: brief and evidence

Law of the page: **gaps come from forces that pull apart (luck that multiplies, returns, pay, matching, parents) and forces that pull together (spending, dividing, growth in pay, taxes and transfers); a number about them means something only with its definition.**

## For the registrar

- New subtopic `society/inequality` (贫富与机会 / Inequality and Opportunity); `subtopicName` is in REGISTRY.json.
- Reviewer's recommendation: move all four bare aliases below from `ppp-balassa-samuelson-gini` to `gini-calculation` (anchor #ch1) in one registry change; adding them here first fails the clash test. Keep `贫富差距` and `inequality` where they are.
- The bare aliases `gini coefficient`, `lorenz curve`, `基尼系数`, `洛伦兹曲线` belong to `ppp-balassa-samuelson-gini` (how-an-economy-is-measured), and `贫富差距`, `inequality` to `income-to-the-scarce`. This page uses longer phrases and does not claim them.

## Chapters

1 meaning; 2 calculation; 3 by country; 4 income and wealth; 5 luck; 6 returns, r > g; 7 pay and marriage; 8 inheritance and mobility; 9 taxes and transfers; 10 disputes; 11 six questions.

## Models

| Lab | What it is | Whose settings | Checked against |
|---|---|---|---|
| ch2 five numbers | Gini from ranks | reader's | pairs and Lorenz area; known values (equal, one takes all, uniform, exponential, Pareto, log-normal) |
| ch3 two countries | World Bank decile shares | data | published Gini (ours is lower by under 0.02) |
| ch5 yard sale | random pairs, stake a share of the poorer one's wealth, flat levy | N, stake, levy are ours | second program (other generator, other pairing); conservation; ten people hold > 98% after 3,000 rounds |
| ch6 long-run wealth | dw = (g+c−r)(1−w)dt + σw dW; Bouchaud–Mézard form | all ours | numerical integration of the density; direct simulation |
| ch7 couples | ten equal groups, share s matched, rest random | ours | 200,000 couples drawn one by one |
| ch8 mobility | Chetty et al. Table II, columns rescaled | table is data; repetition and slider are ours | table retyped; families followed one by one |

Own illustrative numbers in the prose: the street of five; the 45-year savers (ch4); the ±20% bet (ch5); the two heirs (ch8); the 25% flat tax (ch9); the two societies of fig. 4.

## Proposed edges (from > to : type)

- how-an-economy-is-measured/ppp-balassa-samuelson-gini > gini-calculation : prerequisite (ch2)
- numbers-lie/mean-vs-median-long-tail > gini-calculation : related (ch1)
- gini-calculation > gini-by-country-comparability : prerequisite (ch3)
- scarcity-moves/income-to-the-scarce > yard-sale-wealth-condensation : related (ch5)
- compound-interest > r-minus-g-wealth-tail : prerequisite (ch6)
- how-small-choices-become-big-patterns/preferential-attachment-hubs > r-minus-g-wealth-tail : analogy (ch6)
- markov-chains > intergenerational-income-mobility : applies (ch8)
- how-we-know-what-causes-what/confounding-causal-diagram > intergenerational-income-mobility : related (ch8)
- inequality-measurement-frontier > where-taxes-fall : related (ch9, ch10)

## Pages that should link back

how-an-economy-is-measured (ch5, the Gini), scarcity-moves (c9, the yard sale), where-taxes-fall (ch4 or ch5), where-wages-come-from (ch4), why-housing-costs-so-much (ch6), how-small-choices-become-big-patterns (ch4).

## Sources (all retrieved 2026-12-23)

Data
- World Bank PIP, https://api.worldbank.org/pip/v1/pip?country=all&year=all : national Gini, ten decile shares, year, income or consumption; latest year per country. Same Ginis at https://api.worldbank.org/v2/country/all/indicator/SI.POV.GINI . Trends in ch10 stay inside one `comparable_spell`: Brazil 1989 .6325 (printed as 63.2), 2011 .5294 (1981–2011); China 2013 .3972, 2022 .3605 (2013–2022); US 1980 .3472, 2001 .4060 (1963–2001). China 2010 vs 2022 crosses a break and is not used. China's deciles come from grouped data; rural and urban prices are converted separately (ppp 3.42 and 4.20). Philippines 2023, same survey (FIES): income .3934, consumption .3520.
- China: Statistical Yearbook 2025, table 1-4, https://www.stats.gov.cn/sj/ndsj/2025/html/C01-04.jpg (0.465 for 2023 and 2024, disposable income per person). "No organisation or textbook": https://www.stats.gov.cn/zt_18555/zthd/lhfw/2022/rdwt/202302/t20230214_1903577.html
- US Census P60-289, 2025 income: https://www2.census.gov/programs-surveys/demo/tables/p60/289/table5.xlsx and table9.xlsx (0.490; 0.468 equivalence-adjusted; post-tax 0.448 and 0.420).
- OECD Income Distribution Database, SDMX `DSD_WISE_IDD@DF_IDD`, METH2012; terms of reference https://oecd.org/content/dam/oecd/en/data/datasets/income-and-wealth-distribution-databases/idd-tor-2012-onwards.pdf . Fig. 9: ages 18–65. Fig. 3 and "every age" in ch9: total population. US 0.508 → 0.398; France 0.525 → 0.305.
- World Inequality Database through https://ourworldindata.org/grapher/income-share-top-1-before-tax-wid and https://ourworldindata.org/grapher/wealth-share-richest-1-percent : 2021, UK 12.91 / 21.15, Sweden 10.12 / 27.90.
- World Inequality Report 2026, https://wir2026.wid.world/?p=183

Read in full or in the relevant parts
- Kuhn & Ríos-Rull 2025, https://www.crctr224.de/research/discussion-papers/archive/dp708 (Gini .83 / .61; top 1% 35% of wealth, 39% in 2016; households; house prices)
- Pfeffer & Waitkus 2021, https://www.lisdatacenter.org/wps/lwswps/33.pdf ; Waitkus on Sweden, https://www.lse.ac.uk/research/research-for-the-world/economics/how-can-we-understand-wealth-inequality-across-countries
- Fagereng et al. 2020, https://web.stanford.edu/~pista/FGMP.pdf (18 and 10 points are unweighted averages, 10th to 90th percentile of net worth; persistent part about 3.5)
- Jordà et al., conference draft, https://conference.nber.org/conf_papers/f97061/f97061.pdf
- Piketty 2015, http://piketty.pse.ens.fr/files/Piketty2015AER.pdf
- Eika, Mogstad & Zafar, https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr682.pdf
- Elinder, Erixson & Waldenström 2018, https://ifn.se/media/my4ksqb2/2018-elinder-erixon-waldenström-inheritance-and-wealth-inequality.pdf
- Chetty et al. 2014, https://economics.mit.edu/sites/default/files/2023-07/land%20of%20opp%20pub%20vers.pdf (Table II; 7.5, 11.7, 13.4)
- Auten & Splinter 2024, https://davidsplinter.com/AutenSplinter-Tax_Data_and_Inequality.pdf ; Piketty, Saez & Zucman, 19 August 2026, https://gabriel-zucman.eu/files/PSZ2026.pdf ; Clarke & Kopczuk 2025, https://www.columbia.edu/~wk2110/bin/Measuring_Income_Inequality.pdf ; Tax Policy Center primer (fig. 10), https://www.brookings.edu/articles/measuring-income-inequality-a-primer-on-the-debate/
- Boghosian et al., https://arxiv.org/pdf/1604.02370 (reports the proof of its ref. 14, Boghosian, Johnson & Marcq; that paper itself not opened); Bouchaud & Mézard 2000, https://arxiv.org/pdf/cond-mat/0002374
- Auten & Splinter, reply, September 2026, https://www.davidsplinter.com/AutenSplinter-2026-ReplyToPSZ.pdf (table 1: 0.16 against 1.2; total −0.4 to +0.3 against 5.2). Fig. 10 checked against table A1 of https://davidsplinter.com/AutenSplinter-IncomeIneq-2024.xlsx : PSZ 12.5 to 19.1 and 9.1 to 15.1; AS 10.3 to 13.8 and 8.1 to 8.8.
- Acemoglu & Robinson 2015, https://voices.uchicago.edu/jamesrobinson/files/2018/06/laws_of_capitalism-16dwyvf.pdf ; Rognlie 2015, https://www.brookings.edu/wp-content/uploads/2016/07/2015a_rognlie.pdf
- Jordà et al., working paper, https://www.frbsf.org/wp-content/uploads/wp2017-25.pdf

Abstract or summary only
- Chetty et al. 2017, https://economics.mit.edu/sites/default/files/2023-07/abs_mobility_summary.pdf
- Gini 1912, through Ceriani & Verme 2012, https://ideas.repec.org/a/kap/jecinq/v10y2012i3p421-443.html ; Rawls, https://plato.stanford.edu/entries/original-position/
- Reference only: Lorenz 1905, Publications of the American Statistical Association 9(70), 209–219, doi 10.2307/2276207 ; Rosen 1981, American Economic Review 71(5), 845–858
- Song et al. 2019, https://econpapers.repec.org/RePEc:oup:qjecon:v:134:y:2019:i:1:p:1-50 ; Kuhn, Schularick & Steins 2020, https://econpapers.repec.org/RePEc:ucp:jpolec:doi:10.1086/708815 ; Braun & Stuhler 2018, https://econpapers.repec.org/RePEc:wly:econjl:v:128:y:2018:i:609:p:576-611 ; Black et al., https://www.nber.org/papers/w29693

General knowledge, not looked up: the English edition of Piketty's book in 2014.

## Status 2026-12-23 (writer)

Draft complete in both languages; not registered. Checks and open points are in the writer's report.

## Status 2026-12-23 (reviewer)

READY to register. All 32 Ginis, types, years and decile shares match a fresh download of the World Bank's PIP data; the Census, OECD, WID and China yearbook figures match their tables. Labs of chapters 2, 4, 5, 6, 7, 8 and 9 were recomputed by a separate script. Main corrections: the Auten–Splinter reply of September 2026 added to chapter 10; Brazil 1989 is 63.2; the China explanation, the 0.4 line, the small-sample correction, Rognlie, Acemoglu and Robinson, and the link to compound interest (#step0).

Final build: 709/709 model checks, 401/401 browser checks, canvas sweep PASS over 1050 states (1280, 390 and 320 px, zh and en), no overflow at 320 px.

Still read only as an abstract or summary: the papers listed above under that heading. Lorenz 1905 and Rosen 1981: reference checked, paper not opened.

Verified-By: Claude Code (claude-opus-5-6, thinking unavailable), independent review: facts and sources, models recomputed, zh against en, browser and canvas runs on the final build

## Status 2026-12-23 (registrar)

Registered in the new subtopic society/inequality (贫富与机会 / Inequality and Opportunity), stage senior. 8 of the 9 proposed edges added after checking
each against its chapter; inequality-measurement-frontier > where-taxes-fall was left out, because no concept of that page covers what ch10 discusses.
"gini coefficient", "lorenz curve", 基尼系数 and 洛伦兹曲线 moved from ppp-balassa-samuelson-gini to gini-calculation; "inequality" and 贫富差距 stay.
Back-links added on how-an-economy-is-measured (ch5), where-taxes-fall, where-wages-come-from, why-housing-costs-so-much,
how-small-choices-become-big-patterns and scarcity-moves (ch9).
