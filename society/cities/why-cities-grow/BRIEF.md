# why-cities-grow: brief and evidence

Law of the page: **being close together pays (sharing, matching, learning) and costs (land, time, congestion); a city settles where the two balance, and a road breaks down once the spare space is gone.**

## For the registrar

- New subtopic `society/cities` (城市 / Cities); `subtopicName` is in REGISTRY.json.
- The page links to why-farming-began, why-projects-run-late and what-the-black-death-changed. They are registered in `reg-repo` but not in the older registry of the writers' clone, so `build-pages.cjs` run inside `repo` stops with "unknown page". Build in a tree with the newest registry (the writer used a scratch copy of `reg-repo`).
- The jam model was tuned to the ring experiments; the lab text, fig. 8 and chapter 9 say so.
- Not claimed as aliases: `congestion`, `拥堵`, `zipf` (network congestion and word frequencies belong to other pages).
- Seven concepts: six plus the frontier concept.

## Chapters

1 what counts as a city; 2 why people crowd together; 3 how much more productive, sorting against causation; 4 scaling laws and critics; 5 Zipf's law and where it fails; 6 land, rent and travel time; 7 induced demand and Braess; 8 congestion charges; 9 phantom jams; 10 shrinking cities and remote work (2026); 11 six questions.

## Models

| Lab | What it is | Whose settings | Checked against |
|---|---|---|---|
| ch2 thicker market | jobs at random on a circle; average gap 1/(2(n+1)) | ours | 60,000 towns drawn with another generator |
| ch4 387 metros | log-log least squares on Census and BEA data | data; the fit is ours | second regression formula; slope per person = slope of totals − 1 |
| ch5 random growth | Gabaix 1999: growth independent of size, with a floor | 1,000 towns, spread .2, 1,000 rounds are ours | second program with coin-flip steps; his exponent 1/(1 − floor), which is the limit for tiny steps; for steps of 20% endlessly many towns end at 1.22 (Spitzer's identity in models.js, a grid iteration in the test). 1,000 towns give about 1.15 to 1.16, 10,000 about 1.19 (40 runs, spread .06). The estimator returns 1.25 on exact samples |
| ch7 Braess | his 1968 network | his numbers; the traffic slider is ours | drivers switching route in small steps; his 83 and 92 |
| ch8 one road | BPR delay curve, constant-elasticity demand | all ours except the BPR form | damped iteration instead of bisection |
| ch9 ring | intelligent driver model | fitted by us to two targets: onset between 25 and 28 cars on 314 m (Tadaki 2013) and a jam moving back at about 20 km/h (Sugiyama 2008) | second simulator (Heun, gaps as state); measured growth of a tiny disturbance against the roots of the linearised equation at five settings; the long-wave criterion; the published low-speed condition a ≥ s0/T²; jam speed by counting stops; Treiber's published motorway settings (−13 to −14 km/h here, about −15 in the paper); average speeds read off fig. 5 of Tadaki 2013; settings changed by ±10% and ±20% |

Ring parameters: v0 50 km/h, T 0.6 s, s0 1 m, a 1.6 m/s², b 4 m/s², length 4.5 m, first tap 2 m/s. Onset and jam speed are therefore not predictions. The writer also looked at the fastest speed (about 40 km/h), cars in the jam (5) and time to the first stop (about three minutes, set by the size of the tap) when choosing among candidate settings, so these are not independent either; only the growth rate, the stability criteria and the jam speed method are checked independently. It misses on one point: even flow is 28 km/h where drivers were asked for about 30.

## Proposed edges (from > to : type)

- why-farming-began/population-ratchet-farming > agglomeration-economies : prerequisite (ch2)
- why-a-few-firms-win/network-effects-critical-mass > agglomeration-economies : analogy (ch2)
- how-we-know-what-causes-what > agglomeration-economies : applies (ch3)
- why-a-few-words-do-most-of-the-work/zipf-law > city-size-rank-rule : prerequisite (ch5)
- how-small-choices-become-big-patterns/preferential-attachment-hubs > city-size-rank-rule : contrast (ch5)
- why-housing-costs-so-much/land-value-location-rent > agglomeration-economies : related (ch6)
- prisoners-dilemma > induced-traffic-demand : analogy (ch7)
- externalities > congestion-pricing : prerequisite (ch8)
- induced-traffic-demand > congestion-pricing : related (ch8)
- supply-demand > congestion-pricing : prerequisite (ch8)
- why-the-rich-get-richer/yard-sale-wealth-condensation > city-size-rank-rule : analogy (ch5)
- why-projects-run-late/work-handoff-queues > phantom-traffic-jams : analogy (ch9)
- cities-after-remote-work-frontier > why-housing-costs-so-much : related (ch10)

## Pages that should link back

why-housing-costs-so-much (ch1), why-a-few-words-do-most-of-the-work (ch5), externalities (step3), why-farming-began (ch8), prisoners-dilemma, why-projects-run-late (ch5).

Left out of the brief's plan: a bid-rent lab (the housing page already has one; ch6 links to it) and a chapter on household registration and city ranks (present policy).

## Sources (all retrieved 2026-12-24)

Data
- UN, World Urbanization Prospects 2025, Summary of Results, https://www.un.org/development/desa/pd/sites/www.un.org.development.desa.pd/files/undesa_pd_2025_wup2025_summary_of_results_final.pdf . City: contiguous 1 km² cells with at least 1,500 people each and 50,000 together. 2025: 45% cities, 36% towns, 19% rural (1950: cities 20%); national definitions 58% urban. Fig. 1 is table 2.2 (first figure Degree of Urbanization, second WUP 2018 on country definitions; millions, 2025). Over 12,000 cities; more than 3,000 lost population 2015–2025, most of them below 250,000 people. Key messages and FAQ in the same folder: undesa_pd_2024_key_messages_wup_2025.pdf, undesa_pd_2025_faq_wup25.pdf
- US metropolitan population, 1 July 2024, vintage 2025, https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/metro/totals/cbsa-est2025-alldata.csv ; GDP by county 2024, https://apps.bea.gov/regional/zip/CAGDP2.zip . Added up by metropolitan area by the writer: 387 areas, 293,746,059 people. Virginia's county-plus-city groups in the BEA file were assigned by exact name; Kalawao is with Maui.
- City of Detroit (the municipality): 1950 to 1990 https://www2.census.gov/library/working-papers/1998/demographics/pop-twps0027/tab18.txt to tab22.txt ; 2000 https://www2.census.gov/programs-surveys/popest/datasets/2000-2010/intercensal/cities/sub-est00int.csv ; 2010 https://www2.census.gov/programs-surveys/popest/datasets/2010-2019/cities/totals/sub-est2019_26.csv ; 2020 and July 2025 https://www2.census.gov/programs-surveys/popest/datasets/2020-2025/cities/totals/sub-est2025_26.csv
- England, National Travel Survey 2024 (362 hours per person a year, all travel), https://www.gov.uk/government/statistics/national-travel-survey-2024/nts-2024-introduction-and-main-findings
- US travel time to work, one way: 25.0 minutes in 2006, 27.6 in 2019, https://www.census.gov/content/dam/Census/library/publications/2021/acs/acs-47.pdf ; 26.4 in 2022, https://census.gov/newsroom/press-releases/2024/travel-to-work-since-pandemic.html
- China commuting report for 2024 (77% within 45 minutes), press report only (People's Daily Overseas Edition, on Xinhua's site), https://www.news.cn/local/20260113/577d500f307f4fcbb606e72cd1c853af/c.html
- Working from home, US, November 2026, about 28% of paid days, https://wfhresearch.com/wp-content/uploads/2026/12/WFHResearch_updates_December2026.pdf (online survey, ages 20 to 64, earnings above a minimum)

Read in full or in the relevant parts
- Combes & Gobillon, https://docs.iza.org/dp8508.pdf (.04–.07 without individual effects; typically .02 with; Spain .025 and .049; China .10–.12, India .09–.12)
- Card, Rothstein & Yi, Location, Location, Location, August 2023 version, https://jesse-rothstein.com/wp-content/uploads/2024/01/Location_2023Aug.pdf (about half of the size premium is sorting; size is commuting-zone population)
- Bettencourt et al. 2007, https://www.colorado.edu/socialreactors/sites/default/files/attached-files/bettencourt_et_al._2007_pnas.pdf (table 1: US wages 1.12, GDP China 1.15, EU 1.26, Germany 1.13)
- Gothenburg: Börjesson & Kristoffersson 2017, https://www.transportportal.se/swopec/CTS2017-2.pdf (table 4: 52,597, 46,855, 47,581 vehicles an hour in 2012 to 2014, adjusted; elasticity −.69 in 2013, −.52 in 2015, the last not directly comparable because the charge was raised)
- Treiber et al. 2000, https://arxiv.org/pdf/cond-mat/0002177 (motorway settings; jams at about −15 km/h) ; Schönhof & Helbing, https://arxiv.org/pdf/cond-mat/0408138 (section 3.7, bottlenecks; section 2, the dispute over spontaneous jams)
- Metropolitan area definition, July 2023 boundaries, https://www.census.gov/programs-surveys/metro-micro/about.html
- Detroit's history, https://origins.osu.edu/index.php/article/requiem-detroit-and-fate-urban-america (330,000 manufacturing jobs in 1950)
- Combes, Duranton & Gobillon 2012, https://docs.iza.org/dp7027.pdf (.041)
- Shalizi 2011, https://arxiv.org/pdf/1102.4101 ; Arcaute et al., https://arxiv.org/pdf/1301.1674 (first pages) ; Leitão et al. 2016, https://arxiv.org/pdf/1604.02872
- Gabaix 1999, https://pages.stern.nyu.edu/~xgabaix/papers/zipf.pdf (1.005 for 135 areas in 1991; Proposition 1; the capital as outlier)
- Soo 2004, https://researchonline.lse.ac.uk/id/eprint/19947/1/Zipf%27s_Law_for_Cities_A_Cross_Country_Investigation.pdf (73 countries, mean 1.11, rejected in 53 by least squares and 30 by Hill)
- Marchetti 1994, https://pure.iiasa.ac.at/id/eprint/4071/1/RR-95-04.pdf ; Mokhtarian & Chen 2004, https://escholarship.org/content/qt3kr185ts/qt3kr185ts.pdf
- Duranton & Turner 2011, https://economics.brown.edu/sites/g/files/dprerj726/files/news/Duranton_Turner_AER_2011.pdf (1.03 preferred, .86 least squares)
- Braess 1968 in English, https://homepage.ruhr-uni-bochum.de/dietrich.braess/Paradox-BNW.pdf
- Singapore: Watson & Holland, https://wctrs-society.com/wp-content/uploads/abstracts/rotterdam/Segment%20050%20of%20WCTR77_Rotterdam%20(3).pdf
- Stockholm: Eliasson 2014, https://www.transportportal.se/swopec/CTS2014-7.pdf (table 1 is STHLM in models.js)
- London: Transport for London, sixth annual report, July 2008, https://web.archive.org/web/2012/http://www.tfl.gov.uk/assets/downloads/sixth-annual-impacts-monitoring-report-2008-07.pdf (−21% is vehicles with four or more wheels; −16% all vehicles)
- Sugiyama et al. 2008, https://iopscience.iop.org/article/10.1088/1367-2630/10/3/033001 ; Tadaki et al. 2013, https://iopscience.iop.org/article/10.1088/1367-2630/15/10/103034
- Intelligent driver model, low-speed condition, eq. 4 of https://arxiv.org/pdf/2506.05909

Abstract or official summary only
- Ramp signals: US Federal Highway Administration, FHWA-HOP-14-020, section 1, https://ops.fhwa.dot.gov/publications/fhwahop14020/sec1.htm (search extract; the page did not load)
- Singapore after 1998, second-hand and in conflict: 24% (https://www.itskrs.its.dot.gov/2010-b00620, search extract) and 15% (https://www.edf.org/sites/default/files/6116_SingaporeTraffic_Factsheet.pdf). The transport ministry's page has no figure
- De la Roca & Puga 2017, https://econpapers.repec.org/RePEc:oup:restud:v:84:y:2017:i:1:p:106-142.
- Combes, Duranton & Gobillon 2019, https://econpapers.repec.org/RePEc:oup:restud:v:86:y:2019:i:4:p:1556-1589.
- Eeckhout 2004, https://ideas.repec.org/a/aea/aecrev/v94y2004i5p1429-1451.html ; Chauvin et al. 2017, https://ideas.repec.org/a/eee/juecon/v98y2017icp17-49.html ; Davis & Weinstein 2002, https://ideas.repec.org/a/aea/aecrev/v92y2002i5p1269-1289.html
- García-López et al. 2020, https://econpapers.repec.org/RePEc:ieb:wpaper:doc2020-11
- Glaeser & Gyourko 2005, https://ideas.repec.org/a/ucp/jpolec/v113y2005i2p345-375.html
- Ramani, Alcedo & Bloom 2024, doi 10.1073/pnas.2408930121
- New York: NBER 33584, https://www.nber.org/papers/w33584 ; governor's release, https://www.governor.ny.gov/news/less-traffic-better-transit-its-first-anniversary-governor-hochul-celebrates-transformational

Midland: mining, quarrying, oil and gas are 43.8 of 63.2 billion dollars of output in 2024 (CAGDP2, Midland and Martin counties). Nothing on the page rests on general knowledge alone.

Looked for and left out: a figure for Singapore's electronic road pricing (no evaluation by the authorities found; the page says so), stories of cities speeding up after closing a road, the 2019 share of days worked at home.

Working notes on the fits: 387 metropolitan areas give β 1.104 (95% 1.083 to 1.126, uneven-scatter errors), 110 above 500,000 give 1.162 (1.116 to 1.207), 19 above 3 million give 1.073 (.92 to 1.23). Rank fits with rank − 1/2: 1.42 (s.e. .28) for 50, 1.11 (.14) for 135, .90 (.06) for 387; plain rank for 135 is 1.07; Hill for 135 is 1.00. All 387 rows were rebuilt from the Census and BEA files by a separate script with no differences.

## Status 2026-12-24 (writer)

Draft complete in both languages; not registered. Checks and open points are in the writer's report.

## Status 2026-12-24 (reviewer)

READY. Corrected in both languages: the reason the simulated Zipf slope sits below 1.25 (step size and number of towns), error margins and definitions for the fits in chapters 4 and 5, the American evidence on sorting (chapter 3), Singapore's inferred speeds and missing recent figure, Gothenburg added as a case of fading, the European disagreement on public transport, tests of the jam model against data it was not tuned to, and a source for every line that rested on general knowledge. Not reread by the reviewer: the full text of Mokhtarian and Chen (abstract confirmed; the 39 to 90 minute comparison was not), and the ramp-signal page and the 24% for Singapore, which were seen only as search extracts.

Verified-By: claude-code (claude-opus-5-6, thinking unavailable), independent review of claims, models, both languages and the built page; not the author
