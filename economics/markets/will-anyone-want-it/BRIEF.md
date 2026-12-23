# will-anyone-want-it: brief and source record

## Brief
**Question.** Everyone says "I'd buy that". Why does nobody pay once it exists, and how can you find out sooner?
**Searches it answers.** minimum viable product; product market fit questions; how to tell if anyone wants your idea; fake door test; how many user interviews; when to stop an A/B test; do nine in ten start-ups fail. 最小可行产品, 用户访谈.
**Path.** economics/markets/will-anyone-want-it/ · long essay · zh and en · 11 chapters, 5 labs, 13 diagrams.
**Agrees with.** numbers-lie (small samples, survivorship, many comparisons, base rates), statistical-inference, hypothesis-testing (owns level, power and sample size; used here in one paragraph), bayes-updating and bayes-diagnostics (same arithmetic as ch5), how-we-know-what-causes-what (why trials), why-we-choose-badly (overconfidence), bandit-arms.
**Related essays.** how-prices-are-chosen (owns choosing a price; cites the same 77 studies and 21%, and Miller et al. 2011), how-online-ads-pay-a-page (owns advert income), why-projects-run-late (owns reference classes; ch5 here uses base rates of success, not of duration), how-search-engines-rank-pages (how visitors arrive).
**Not in it.** Promises of success, business, investment or legal advice, conversion-rate benchmarks (no source found), how to choose a price.

| Chapter | Case | Lab / diagram | Limit stated |
|---|---|---|---|
| 1 Say and pay | weekly vegetable box | dg-stated (to scale); lab: price from a survey | people do not all overstate alike |
| 2 Polite answers | second helping | dg-car (one dot a household), dg-ladder | no experiment found on past against future questions |
| 3 Tiny numbers | casts into a pond | lab: buyers among visitors; dg-heard (to scale) | assumes a random sample |
| 4 Fake doors | dish on a menu | dg-door | no controlled validity study found |
| 5 A yes, checked | metal detector | dg-tree (counts from model); lab: sieve | ideas come in degrees |
| 6 How many, peeking | toss until ahead | lab: peeking; dg-looks (to scale) | 5% and 80% are conventions |
| 7 Many or one | finding a restaurant | dg-split; lab: portfolio | ideas are free in the model |
| 8 Stories and failure rates | lottery shop | dg-stories, dg-bls (to scale) | no single failure rate |
| 9 Do the methods help | weather forecast | dg-trial (to scale) | whole way of thinking, one research group |
| 10 Not knowable first | viewing a flat | dg-known; open questions | |
| 11 Decide first | leave at nine | dg-card | |

## The page's own choices
- The neighbour, the $60 box and the card in ch11 are invented; the page says so.
- ch1: true limits uniform on 0 to 100, cost 20. Overstatement is one factor for all, or lognormal over people. The published ratios (1.21, 1.35, 2.60) describe studies, not people, so the settings borrow the numbers only. "An even bias misjudges profit more than price" holds at 1.10, 1.21, 1.35 and 1.50.
- ch3: intervals are two-sided exact 95%; the rule of three is the one-sided 95% limit. The lab shows both and names them.
- ch5: 3% and 1% buyers, 10% good ideas, 200 people, 4 buyers are mine.
- ch6: 2.0% base rate; looks at equal steps; stop at |z| > 1.96. Percentages by recursion on a normal walk, lines from simulated visitors.
- ch7: effects in percentage points, middle −0.2, scale 0.5; normal, t with 5 or t with 3 degrees of freedom. "Fatter tails favour more ideas" holds at all 27 combinations of visitors, scale and middle tested, and at equal standard deviation. It needs an average idea that is slightly bad: with middle 0 the model always says more, and the page says so and gives the best number at four middles (3, 10, 30 and the cap of 200 with thin tails; 50, 100 and 200 with fat ones). From −0.1 upward the fat-tail optimum already sits at the cap.

## Sources
"Opened" = fetched and the used part read. "Abstract" = abstract only. "Secondary" = as reported elsewhere. All on 2026-12-23.

| Used for | Source | Read |
|---|---|---|
| hero, ch1: 77 studies, 21%, larger for dear and specialty goods | Schmidt, Bijmolt 2019, https://doi.org/10.1007/s11747-019-00666-6 | abstract |
| ch1: 28 studies, 83 results, 1.35, 2.60, 25; ten highest | Murphy et al. 2005, https://doi.org/10.1007/s10640-004-3332-z; working paper https://ageconsearch.umn.edu/record/14518/files/wp030008.pdf | opened, working paper |
| ch1: biased answers may still give the right price | Miller et al. 2011, https://doi.org/10.1509/jmkr.48.1.172 | abstract |
| ch2: identical videos (experiment 1 only: 200 men, 144 with a preference), 2.5 and 5 times; local interviewer with students p = .10, local interviewer pooled p = .01 | Dell et al. 2012, https://huang.isis.vanderbilt.edu/cs8395-f22/readings/dell-bias.pdf (10.1145/2207676.2208589) | opened |
| ch2: 0.13 standard deviations | de Quidt, Haushofer, Roth 2018, https://doi.org/10.1257/aer.20171330 | abstract |
| ch2: 95, 42, 905, 9 | Sun, Morwitz 2010, IJRM 27, https://english.ckgsb.edu.cn/wp-content/uploads/2017/12/intention.pdf, Table 5B and its footnotes; agrees with Table 2 (9.54% intended, 5.13% bought, of 1,000) | opened |
| ch2: when intentions predict | Morwitz, Steckel, Gupta 2007, https://doi.org/10.1016/j.ijforecast.2007.05.015 | secondary: the abstract as shown in search results |
| ch2: being asked changes behaviour | Chandon, Morwitz, Reinartz 2005, https://doi.org/10.1509/jmkg.69.2.1.60755 | abstract |
| ch3: rule of three | Hanley, Lippman-Hand 1983, https://doi.org/10.1001/jama.1983.03330370053031 | record only; the rule is derived in the tests |
| ch3: themes in the first 12 | Guest, Bunce, Johnson 2006, https://doi.org/10.1177/1525822X05279903 | abstract |
| ch3: 31%, five users, 85% | https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/ | opened |
| ch4: 48,500 projects, over 75% late | Mollick 2014, https://doi.org/10.1016/j.jbusvent.2013.06.005 | abstract |
| ch4: 47,188 backers, about 9% | Mollick 2015, https://doi.org/10.2139/ssrn.2699251 (range 5 to 14%) | abstract |
| ch5: about a third at Microsoft, fewer at Bing | Kohavi et al. 2013, https://doi.org/10.1145/2487575.2488217 | opened |
| ch5: 2,766 experiments, 70%, 18 to 25% | Berman, Van den Bulte 2022, https://doi.org/10.1287/mnsc.2021.4207 | abstract |
| ch5: 1,091 inventions | Åstebro 2003, https://doi.org/10.1111/1468-0297.00089 | abstract |
| ch5: 2,994 owners, 81%, 33%, 39% | Cooper, Woo, Dunkelberg 1988, https://gwern.net/doc/psychology/cognitive-bias/1988-cooper.pdf | opened |
| ch5: Nigeria, 2,506 firms | McKenzie, Sansone 2019, https://doi.org/10.1016/j.jdeveco.2019.07.002 | opened, working paper |
| ch6: ten looks nearly 20%, 1.07% | McPherson 1974, through https://www.jameslindlibrary.org/articles/long-overdue-recognition-of-klim-mcphersons-1974-article-on-sequential-analysis-of-trial-data/ | secondary; both reproduced in the tests |
| ch6: methods for continuous watching | Johari et al. 2017, https://doi.org/10.1145/3097983.3097992 | abstract |
| ch7: 1,450 experiments, 2% and 75%, 20% and 17%, about 20 million people | Azevedo et al. 2020, https://eduardomazevedo.github.io/papers/azevedo-et-al-ab.pdf | opened, parts. Their audit had concerns about half of the experiments it checked; two estimators agreed |
| ch8: 5,000 to 75,000 "literally overnight" | https://techcrunch.com/2011/10/19/dropbox-minimal-viable-product | opened; the founder's own account |
| ch8: "nine in ten" examined; 27,259 investments | Fortune, 27 June 2017 | opened. No original source found, so called untraced |
| ch8: 42% of 101 accounts | Fortune, 25 Sept 2014, reporting CB Insights | opened |
| ch8: 35%, second of the reasons, 111 accounts | https://cdn.shopify.com/s/files/1/1707/0685/files/CB-Insights_Top-Reasons-Startups-Fail.pdf | opened |
| ch8: 80% a myth, 40% or less | Castellion, Markham 2013, https://doi.org/10.1111/j.1540-5885.2012.01009.x | abstract |
| ch8: survival of workplaces | https://www.bls.gov/bdm/us_age_naics_00_table7.txt, births in the year to March 2013: 628,840; 500,434 after 1 year, 318,339 after 5, 218,254 after 10. Definitions: https://www.bls.gov/bdm/bdagefaq.htm | opened; percentages recomputed from the counts |
| ch8: UK, 37.6% of businesses first registered in 2020 still active in 2025 | https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/bulletins/businessdemography/2025, VAT or PAYE registered | opened in review |
| ch8: almost three quarters receive nothing | Hall, Woodward 2010, https://doi.org/10.1257/aer.100.3.1163 | abstract |
| ch9: first trial | Camuffo et al. 2020, https://www.gwern.net/doc/economics/2019-camuffo.pdf (10.1287/mnsc.2018.3249) | opened |
| ch9: four trials | Camuffo et al. 2024, https://doi.org/10.1002/smj.3580, https://openaccess.city.ac.uk/id/eprint/32437/ | opened; main text read in review, online appendix not |
| ch9: 261 entrepreneurs | Novelli, Spina 2024, https://doi.org/10.1002/smj.3636, https://openaccess.city.ac.uk/id/eprint/33050/ | design and results opened in review: London, February to November 2019, 261 firms, so taken to be trial 4 of the four (an inference; the paper does not say so in the parts read). Average effect on log revenue −0.12 (p = .46) |
| ch9: 35,000 start-ups | Koning, Hasan, Chatterji 2022, https://doi.org/10.1287/mnsc.2021.4209 | abstract and parts |
| ch9: 10.1%, 4.7% | McKenzie 2021, https://doi.org/10.1093/oxrep/grab002; figures with intervals from https://blogs.worldbank.org/en/impactevaluations/reassessing-evidence-business-training-doesnt-work (the published abstract says 5 to 10%) | abstract and the author's post |
| ch9: Togo | Campos et al. 2017, https://doi.org/10.1126/science.aan5329 | abstract |
| ch10: unknowable before investing | Kerr, Nanda, Rhodes-Kropf 2014, https://doi.org/10.1257/jep.28.3.25 | abstract |
| ch10: criticism | Felin et al. 2019, https://doi.org/10.1016/j.lrp.2019.06.002 | abstract, read in review; it says the approach promotes incremental experiments |

**A figure not used.** Sun and Morwitz write that "15.3% of the respondents stated they would purchase a computer within a year, but only 5.7% did so". Their Table 2 shows that both numbers belong to the 7 to 12 month level alone. Over the whole year the same table gives about 22.6% and 12.1%. The car figures agree across both tables, so the page uses those. Confirmed in review: Table 5B counts 95 and 905 households, 42 and 9 buyers, and Table 2 gives 9.54% and 5.13% of 1,000. Table 5B for computers (82 + 168 of 1,105 intended, 72 + 64 bought) gives 22.6% and 12.3%, so over a whole year far more than 5.7% bought. The paper does not name the country, so the page no longer says American.

**ch9, read with care.** The 759 firms include the original 116. By trial, giving up: +3.5 points (p = .647), +9.6 (.044), +15.8 (.084), +9.7 (.035). Revenue: €10,799 (.125), €1,517 (.136), €3,254 (.027), €12,228 (.164). Radical pivots, all firms: −0.05 (p = .486). The first paper reports the revenue effect as significant under another specification with standard errors clustered in very few groups; the page gives the 2024 figures.

**Intervals.** The 95% intervals for the pooled trial effects (4 to 16 points; €700 to €13,300) are worked back from the rounded p values with a normal curve; the paper prints no intervals and clusters its errors in few groups, so they are rough.

**Looked for and not found.** A controlled study of how well fake-door clicks predict sales; a source for click-rate thresholds; a randomised trial of fake doors, landing pages or minimum viable products alone; an experiment comparing questions about the past with questions about the future; an original source for "nine in ten start-ups fail".

**Data licences.** No data set is shipped. BLS figures are public domain; the rest are single numbers cited from papers.

## Tests
tests/models.cjs: survey price by hand and with simulated people; exact limits against integrals of the beta density; binomial sums by enumeration; the sieve by enumeration and by simulated ideas; peeking against simulated walks and visitors, McPherson's two figures; sample size by simulated tests at 80% power; portfolio gain with the cut-off found by trying all of them, then its direction at 27 settings; BLS percentages from counts; diagram lengths; copy and registry hygiene. tests/browser.cjs: both languages at 1280, 390 and 320 px, reduced motion, lab end points. Run it with NODE_PATH pointing at a Playwright install; port 19010 by default.

## Proposed edges (from > to : type, chapter)
- hypothetical-bias > fake-door-demand-test : leads to (ch1, 4)
- statistical-inference > rule-of-three-zero-events : prerequisite (ch3)
- bayes-diagnostics > fake-door-demand-test : same arithmetic (ch5)
- hypothesis-testing > optional-stopping-peeking : prerequisite (ch6)
- numbers-lie > optional-stopping-peeking : related (many chances to be fooled, ch6, 7)
- bandit-arms > experiment-portfolio-fat-tails : contrast (ch7)
- expected-value > experiment-portfolio-fat-tails : prerequisite (ch7)
- how-we-know-what-causes-what > demand-testing-frontier : method (ch9)
- why-we-choose-badly > hypothetical-bias : related (ch1, 5)

## Existing pages that should link here
- numbers-lie: small samples (#ch3), survivorship in business stories (#ch8)
- hypothesis-testing: what repeated looks do to the 5% (#ch6)
- bandit-arms: when to try many rather than one (#ch7)
- bayes-diagnostics: the same sum for an idea that "passed" (#ch5)
- how-we-know-what-causes-what: a method tested by randomised trials (#ch9)
- why-we-choose-badly: founders' odds for themselves and for others (#ch5)

## For the registrar
- category economics, subtopic markets; both exist. All concept ids and aliases are free in this clone's registry.
- Live elsewhere but not in this clone, so not linked. Suggested places: how-prices-are-chosen from ch1; why-we-believe-wrong-things from ch2 and ch11 (write the prediction down first); why-probability-fools-us from ch3 or ch6; why-projects-run-late from ch5 (similar cases); how-search-engines-rank-pages from ch4 (where visitors come from); how-online-ads-pay-a-page from ch4 (adverts choose who arrives).
- figures/dg-*.html are written by tools/diagrams.cjs. The rest is by hand.

- how-we-know-what-causes-what#ch6 is linked from ch5: same sum (1,000 ideas, 100 of them true) for research findings.
- "Product-market fit" is explained in ch4 without a threshold; no source for one was opened, and the definition is this page's paraphrase of common usage.

Extra places for the registrar to link: bayes-diagnostics and bayes-updating already linked from ch5; the 95% paragraph in ch3 follows the definition in statistical-inference#step1.

Status 2026-12-23 (writer): written in both languages, built; model, browser and canvas checks passed; not registered, not independently reviewed. Several papers read as abstracts only (see the table).

Status 2026-12-24 (reviewer): READY. Corrected in both languages: ch2 (Dell sample), ch3 (meaning of 95%), ch5 and ch10 (chance, not confidence), ch7 (average idea stated and varied), ch8 (what the Fortune data count; UK figure added), ch9 (trial 4 is not separate evidence; rough intervals; who ran the trials), ch11 (what rests on reasoning; refunds). 217/217 model checks, 686/686 browser checks, canvas sweep of 888 states passed on this build.

Verified-By: Claude Code (claude-opus-5-6), a separate session from the writer: independent review of the main claims and sources, lab numbers recomputed with a separate program, both languages, graph names, model and browser tests, canvas sweep and screenshots; not checked: the full texts of papers marked abstract or secondary above
