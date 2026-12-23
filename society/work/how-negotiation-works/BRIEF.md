# how-negotiation-works: brief and evidence

Law of the page: **where a deal lands is set first by what each side does if there is no deal. Theory gives a clean split; real people bring fairness, anchors and hidden limits, so they split differently, and they sometimes lose deals that were good for both.**

## For the registrar

- Third essay in the new subtopic `society/work`. The sister essays `why-projects-run-late` and `why-performance-ratings-go-wrong` are not linked or named on the page; add links when they are live.
- Chapter 4 links to `why-strangers-cooperate` chapter 9 with a raw link, because that page is live on the site but not in this clone's registry. The build warns about it. Check that `#ch9` is still the chapter with the small-scale societies.
- `auction-basics` is being rebuilt: the page links to it without a step anchor.
- The alias "first offer in negotiation" and 先开价的人占便宜吗 stay with `anchoring-adjustment` (why-we-choose-badly); "bargaining power" and 议价权 stay with `scarcity-moves`.
- The Nash bargaining solution is not the Nash equilibrium of `game-theory`; chapter 3 says so.

## Chapters

1 fallback and limit; 2 zone of possible agreement; 3 how the extra is split (Nash, Rubinstein, experiments); 4 ultimatum games and fairness; 5 first offers; 6 several issues; 7 hidden limits and deadlines; 8 pay and gender; 9 tactics and honesty; 10 culture; 11 what is not known, the sheet, when to get help.

## Models

All settings and scores are the page's own. Every other side is a rule, and the labs say so.

| Lab | What it is | Checked against (tests/models.cjs) |
|---|---|---|
| ch3 | Nash's split; alternating offers with outside options | direct search of the product of gains; backward induction from a last round; 1/(1+d); Binmore et al.'s two predictions |
| ch4 | offer against a random lowest acceptable share, normal cut to 0–50 | simulated people. Not fitted to the 40% and 16%; the best offer near 40% follows from the settings we chose |
| ch5 | price between two openings, nearer the first; the buyer may leave | simulated buyers at six settings, including one where opening loses. Not fitted to g = 0.42 |
| ch6 | four issues, five levels, 625 packages | sums by hand; the edge found by another method; Nash package by search |
| ch7 | split-the-difference double auction, uniform limits | the known results 9/32, 9/16, 27/32, 9/128; simulated traders at six settings; k = 1 is a best reply to itself. Larsen's 12–23% is not a check on it, and the page says so |

## Proposed edges

- game-theory > nash-bargaining-solution : contrasts (ch3)
- scarcity-moves (comparative-advantage) > zone-of-possible-agreement : explains (ch2)
- the-best-under-constraints > integrative-logrolling : supports (ch6)
- why-we-choose-badly (anchoring-adjustment) > first-offer-effect : applies to (ch5)
- how-we-know-what-causes-what > first-offer-effect : method (ch5)
- why-strangers-cooperate > how-negotiation-works : supports (ch4)
- mechanism-design > bargaining-private-information : generalises (ch7)
- auction-basics > bargaining-private-information : related (ch7)
- prisoners-dilemma > bargaining-private-information : analogy (ch7)
- when-buyers-cant-see-quality > bargaining-private-information : contrasts (ch7)
- batna-reservation-price > where-wages-come-from : applies to (ch8)

Pages that should link back: game-theory, mechanism-design, why-we-choose-badly (ch1), why-strangers-cooperate (ch9), where-wages-come-from (ch2), when-buyers-cant-see-quality (ch3).

## Sources (all retrieved 2026-12-23)

Read in the relevant parts (full text)
- Petrowsky et al. 2025, OBHDP 191, 104448, https://pubdata.leuphana.de/bitstreams/118ae0f8-2859-4b3b-8e3e-1a26e6fb9eee/download . 374 effects, 90 studies, N = 16,334. First v second mover g = 0.42, CI 0.20 to 0.65, 80% credibility interval −0.32 to 1.16, bias-adjusted −0.13 to 0.32. Ambitious v moderate g = 1.14 (0.73 to 1.55), adjusted ≥ 0.32; grows with the size of the manipulation. Impasse g = −0.42 (−0.73 to −0.11), 7 studies, all one issue. Recipient's subjective value g = −0.40 (−0.53 to −0.26). Number of issues moderates agreement value overall, not the first-mover comparison; no average disadvantage in complex deals. Value effects cover only deals that closed and include counteroffers from vignettes. Primarily Western samples (own limitation).
- Backus, Blake, Larsen & Tadelis, https://faculty.haas.berkeley.edu/stadelis/sequentialbargaining.pdf (working paper; published 2020, QJE 135(3)). Success 45%; about 7% of offers sit exactly halfway between the last two; such offers are 5 to 10 points more likely to be accepted. Observational.
- Larsen 2021, REStud 88(2), https://par.nsf.gov/servlets/purl/10198409 , doi 10.1093/restud/rdaa007. About 265,000 sequences; over half of failed negotiations had gains from trade; loss 12 to 23%.
- Binmore, Shaked & Sutton 1989, QJE 104(4), https://discovery.ucl.ac.uk/id/eprint/15606/1/15606.pdf . 120 subjects; cake 7 pounds; player 2's option 0, 2 or 4; deal-me-out beats split-the-difference.
- Karagozoglu & Kocher 2019, https://doi.org/10.1007/s10683-018-9579-y . 600 s v 90 s: 4 of 89 pairs v 22 of 70 disagreed; 41% v 72.9% of agreements in the last tenth of the time.
- Maaravi & Levy 2017, https://doi.org/10.1017/S193029750000646X . Study 4: 86 international students, 43 pairs, taxi fare; uninformed traveller opens: mean 49.50 dollars; informed driver opens: 11.36.
- Maddux, Mullen & Galinsky 2008, https://willmaddux.web.unc.edu/wp-content/uploads/sites/15846/2018/04/JESP-Mimicking-and-Negotiations.pdf . Study 2, 31 pairs: 10 of 15 v 2 of 16 deals. Own null result with 56 pairs on one issue. This is copying mannerisms, not repeating words.
- Minson et al. 2018, https://faculty.wharton.upenn.edu/wp-content/uploads/2018/04/Minson-VanEpps-Yip-Schweitzer.pdf . Study 2, 101 people: hidden problem disclosed 12.1% (general question), 39.4% (positive assumption), 100% (negative assumption).
- Bowles, Babcock & Lai 2007, https://dash.harvard.edu/server/api/core/bitstreams/e8d9c0fe-5cc4-4407-a078-157984ff2f84/content (author's version). Experiment 2: 236 analysed; ratings of written, invented candidates.
- Exley, Niederle & Vesterlund, https://sites.pitt.edu/~vester/wp_whentoask_201804.pdf (April 2018 draft; published 2020, JPE 128(3), doi 10.1086/704616). Women: losses 9% with a choice, 33% when always negotiating; 41 and 33 women over ten rounds. Similar for men.
- Artz, Goodall & Oswald 2018, https://openaccess.city.ac.uk/id/eprint/19223/1/IR%2022%20November%202017.pdf (accepted version). Raw: 75% of men, 66% of women had asked; no difference once hours and job are held constant; women got less often. 4,582 observations.
- Biasi & Sarsons, https://docs.iza.org/dp13754.pdf (2020 working paper; published 2022, QJE 137(1)). Gap about 1% five years after flexible pay; absent under a female principal or superintendent.

Abstract only (Europe PMC, Crossref, EconPapers, IDEAS, publisher or school page)
- Galinsky & Mussweiler 2001, doi 10.1037/0022-3514.81.4.657
- Schweinsberg, Petrowsky, Funk & Loschelder 2023, PNAS, doi 10.1073/pnas.2218582120 : 26 million eBay negotiations; ideal opening 80% of list price, range 33% to 95%. The three zones (100-90, 90-20, below 20) are from the press release, https://www.eurekalert.org/news-releases/997831
- Loschelder et al. 2014, doi 10.1177/0956797613520168 ; Schaerer et al. 2015, doi 10.1177/0956797614558718
- Loschelder et al. 2016, doi 10.1177/0956797616666074 ; Frech et al. 2019, doi 10.1027/1618-3169/a000441 (400 agents, preregistered)
- Curhan et al. 2022, doi 10.1037/apl0000877 ; Leonardelli et al. 2019, doi 10.1016/j.obhdp.2019.01.007
- Kugler et al. 2018, doi 10.1037/bul0000135 ; Mazei et al. 2015, doi 10.1037/a0038184 (no pooled size in the abstract)
- Amanatullah & Morris 2010, doi 10.1037/a0017094 ; Mazei et al. 2026 replication, N = 517, doi 10.1037/xge0001886
- Dannals et al. 2021, doi 10.1037/apl0000867
- Leibbrandt & List 2015, doi 10.1287/mnsc.2014.1994 ; Roussille 2024, doi 10.1093/qje/qjae004
- Kray, Kennedy & Lee 2024 (sample sizes from the school's page; 54% and 44% from the press release, https://newsroom.haas.berkeley.edu/research/new-research-shatters-outdated-pay-gap-myth-that-women-dont-negotiate/ )
- Oosterbeek, Sloof & van de Kuilen, doi 10.2139/ssrn.286428 (published 2004): 37 papers, 75 results; see the reviewer section
- Andersen et al. 2011, doi 10.1257/aer.101.7.3427 ; Henrich et al. 2005, doi 10.1017/S0140525X05000142
- Roth et al. 1991, AER 81(5) ; Ochs & Roth 1989, AER 79(3) ; Brett & Okumura 1998, AMJ 41(5)
- Navarro & Veszteg 2020, doi 10.1016/j.geb.2020.01.003 (corrected by the reviewer; abstract at https://econpapers.repec.org/RePEc:eee:gamebe:v:121:y:2020:i:c:p:117-145 )
- Thompson & Hrebec 1996, doi 10.1037/0033-2909.120.3.396 ; Rogers et al. 2017, doi 10.1037/pspi0000081 ; Schweitzer & Croson 1999, doi 10.1108/eb022825

Not opened (theory; every result used is recomputed in tests/models.cjs)
- Nash 1950, doi 10.2307/1907266 ; Rubinstein 1982, doi 10.2307/1912531 ; Chatterjee & Samuelson 1983 ; Myerson & Satterthwaite 1983. The Myerson-Satterthwaite statement follows Larsen's introduction. The Henrich range 26% to 58% agrees with why-strangers-cooperate.

Search summary only: Brett, Ramirez-Marin & Galoni 2021 (strategy measures predict joint gains only in Western samples), https://ncmr.lps.library.cmu.edu/article/id/525 ; the page did not load.

## Corrections to the direction brief

- The eBay paper is published (PNAS 2023, 26 million, not "over 25 million").
- "Weaker as issues multiply" is significant for agreement value overall, not for first against second movers.
- Kugler et al.: published title is "Gender differences in the initiation of negotiations: A meta-analysis".
- Left out: "7% words, 38% tone, 55% body language" (not traced), any pooled size for Mazei 2015, Brett et al. 2021 (page did not load).

## Status 2026-12-23 (writer)

Written, not registered. Not independently reviewed.

## Reviewer: sources added or opened further (2026-12-23)

Where this section and the lists above differ, this section is right.

Opened in full or in the relevant parts
- Oosterbeek, Sloof & van de Kuilen, March 2003 version, https://econwpa.ub.uni-muenchen.de/econ-wp/exp/papers/0401/0401003.pdf . 37 papers, 75 results, 25 countries; offer 40.4%, rejection 16.2%. Regions differ in responders, not proposers. Also cites Buchan et al. 1999 (US and Japan order reversed against Roth 1991).
- Andersen et al. 2011 (author copy). 458 pairs, Meghalaya, 20 to 20,000 rupees; wording nudged low offers; rejections 36%, 43%, 28%, 4% (1 of 24).
- Rubinstein 1982, https://arielrubinstein.tau.ac.il/papers/11.pdf (pp. 98-99). Outside options are Binmore, Shaked & Sutton, not Rubinstein; idle below d/(1+d).
- Myerson & Satterthwaite 1983: Corollary 1 and the uniform example (trade when the gap is at least 1/4 is second best; full efficiency would need a subsidy of 1/6). Recomputed in tests/models.cjs.
- Leibbrandt & List, 2012 working paper, https://s3.amazonaws.com/fieldexperiments-papers2/papers/00201.pdf . 2,422 job seekers, 863 applied, 143 negotiated.
- Roussille 2024, https://ninaroussille.github.io/files/Ask_Gap.pdf . 113,777 candidates; the prefilled box was for San Francisco software engineers, before and after mid-2018.
- Kray, Kennedy & Lee 2024, https://escholarship.org/content/qt0g64725g/qt0g64725g.pdf . 990 graduating MBAs, 54% and 44%.
- Exley, Niederle & Vesterlund, https://web.stanford.edu/~niederle/ENV_JPE.pdf . 292 people at Stanford, 398 in Pittsburgh.
- Biasi & Sarsons survey: 3,156 teachers (13% response), 29.5% of women and 37.9% of men had negotiated with an earlier employer. The published abstract says "smaller" under female leaders where the working paper says "absent".
- Swaab, Maddux & Sinaceur 2011, https://willmaddux.web.unc.edu/wp-content/uploads/sites/15846/2018/04/JESP-Virtual-Linguistic-Mimicry.pdf . Experiment 1: 33 pairs, early copying against control p = .056. Experiment 2: 24 pairs, no control.
- Maddux et al. 2008, Study 1: 52 pairs, eight issues, higher joint total with a mimic.
- Petrowsky et al. 2025, Studies 2a and 2b: preregistered, N = 2,121.
- Mazei et al. 2026: abstract and online supplement.

Abstract only
- Ma, Ponce de Leon & Rosette 2024, doi 10.1037/apl0001138
- Di Stasi, Templeton & Quoidbach 2024, doi 10.1037/apl0001136 (239 video negotiations, observational)
- Di Stasi, Brooks & Quoidbach 2026, preprint, doi 10.31234/osf.io/9rh4j (n = 1,452 and 372)
- Wessler, Loschelder, Fendel & Friese 2023, doi 10.1007/s10919-023-00446-5
- Bochet, Khanna & Siegenthaler 2023, doi 10.1093/restud/rdad031
- Keniston et al. 2021, NBER w29111, doi 10.3386/w29111

Not opened: Nash 1950 (axioms and result checked against two sets of university lecture notes), Chatterjee & Samuelson 1983, Buchan et al. 1999, Voss & Raz.

## Reviewer: main corrections

- Ch3: outside options credited to Binmore, Shaked & Sutton; complete information and equal value of money stated; hand working shown.
- Ch4: 32 papers is now 37; stakes evidence given by amount; the 40 in the lab follows from chosen limits.
- Ch5: replication added; the weight of the first number labelled as assumed.
- Ch7: "better rules can shrink the loss" was wrong for this example, where the equilibrium is already second best; conditions of the theorem added.
- Ch8: years, countries and samples added; disagreeing results added (Ma 2024, Wisconsin survey); the "should women" heading replaced.
- Ch9: labels are now Tested, Early evidence, No test found; repeating words and open questions moved out of "None"; contrary evidence on silence added.
- Ch10: unstable US and Japan order, and responders not proposers, added.

## Status 2026-12-23 (reviewer)

READY to register. Chapter figures marked "abstract only" were not checked against the full papers.

Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable); independent review: facts, models, en/zh, browser
