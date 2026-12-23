# why-strangers-cooperate: brief and source record

**Question.** Taking advantage often pays better, so why do most people, most of the time, not do it?
**Path.** society/cooperation/why-strangers-cooperate/ · long essay · zh and en · 11 chapters, 6 labs, 8 diagrams.

**For the registrar.** `society/cooperation` is a new subtopic: add it to KNOWLEDGE_SUBTOPICS as 合作与规则 / Cooperation and Rules (`subtopicName` in REGISTRY.json). As in the sibling drafts, page.json carries no category, subtopic, stage, path, tags or status. `how-evolution-works` was not in this clone's registry when I wrote, so ch4 links to it with a plain HTML link; change it to `[[how-evolution-works]]` in both content files once it is registered here.

| Chapter | Case | Lab / diagram | Limit stated |
|---|---|---|---|
| 1 The one-off dilemma | swapping parcels | dg-pay | the table counts points only |
| 2 Meeting again | tourist restaurant, breakfast place | dg-meet (to scale), dg-tft | a partner who never forgives is not found in the field |
| 3 A tournament | 1980 | lab: the published scores with entries removed | the winner depends on the field |
| 4 Mistakes | an unanswered message | dg-echo; lab: exact tournament with errors and the reader's strategy | forgiving someone who means it is a gift |
| 5 Reputation | second-hand seller | dg-indirect; lab: two ways of keeping the record | private, noisy opinions |
| 6 Public goods | coffee money | dg-pot (bars to scale); lab: contributions slip | preferences or confusion is disputed |
| 7 Punishment | quiet carriage | lab: fines | thin evidence outside the laboratory |
| 8 The commons | Törbel | dg-commons, dg-steps; lab: a shared fishery | fast change, large scale |
| 9 What held up | – | – | students, small sums |
| 10 Frontier | settled / argued / unknown | – | dates fastest |
| 11 Designing a rule | shared kitchen | – | a checklist, not a theorem |

## Models, and what is the page's own choice
- ch3: no simulation. Table 2 of Rapoport, Seale and Colman 2015, copied and re-averaged. Row means agree with the means printed there (all 15). Tit for tat's mean is 504.53, printed there and usually quoted as 504. Wins: a recount of the table gives 0 11 1 6 3 10 5 4 4 6 10 12 6 3 1; six entries differ from the paper's printed "No. of Wins" (GRO, FRI, GRA, FEL, JOS, ANON). The recount is right and the printed column is misprinted: ranking the recount reproduces the paper's own "Rank Wins" column in all 15 rows and its Spearman −.103 (the printed counts give −.126), the same six misprints are in the PLoS XML, and the recount sums to the 82 decided pairs (the printed counts sum to 81). FEL and JOS are swapped there. Tested. The page states only tit for tat's 0. 57.6 % is 9,435 of the 16,383 sub-fields of two or more that contain tit for tat, ties counted as first.
- ch3, the rewritten 1980 field (reviewer's rerun): Axelrod library 4.14.0, `axelrod_first_strategies`, 200 moves, five games per pair, self-play counted, 100 replays: Stein and Rapoport first 90 times, Grofman 10; tit for tat second 11, third 56, fourth 33 times. Means: Stein and Rapoport 520.5, Grofman 513.5, tit for tat 508.7 (1980: 478, 482, 504). Cell by cell against the 1980 table, the eight nice programs agree with one another within 4 points; several other cells differ by hundreds; the lead Stein and Rapoport gain over tit for tat comes almost wholly from the rewritten Graaskamp (+279) and Downing (+305). The writer's earlier run without self-play (first1980 in tests/axelrod-library.json) gives the same order. Not repeated by the tests, which do not need the library.
- ch4: strategies as finite-state machines, exact joint distribution for 200 moves. Mine: which 13, one copy of each, self-play counted, error rates offered. Said in the lab. Checked pair by pair (91 pairs × errors 0, 1 %, 5 %) against the Axelrod library: exact for the 28 deterministic pairs, within 4.5 standard errors for the 245 sampled ones. Feld's linear slide from 1 to 0.5 over 200 moves is the library's reading of the published description. Four-vectors for Joss, Extort-2, ZDGTFT-2 as in the library and Stewart and Plotkin 2012.
- ch4 generosity: min{1 − (T−R)/(R−S), (R−P)/(T−P)} = 1/3 for 5/3/1/0. The Stanford Encyclopedia prints this formula and then 25 %; the formula gives one third, which the page uses.
- ch5: three types, two recording rules, 30 rounds, 2 % failed help, score + 5 as fitness, 0.1 % of each type added per generation: all mine. The lab names the main ones and the footer the rest. Varied by the reviewer: the default contrast survives 3,000 generations, base 2 to 20, failed help 0 to 10 % and 10 to 100 rounds; it fails with 5 rounds, or when people who look at reputation start at a fifth (said in the text). States between 20 and 80 % at generation 120 are undecided, not stable, and the lab says so. Thresholds in the text (55 %, 80 %) are slider steps, long-run (at 80 % generation 120 is still undecided); the exact lines are about 52 % and 79 %. Tested by playing 6,000 individuals one by one.
- ch6: expectation shifts by 0.415 (Fischbacher and Gächter 2010, Table 1, model 3). 23 % free riders from the same paper. 80 % matching and an opening expectation of 14 are mine.
- ch7: 4 people, 20 tokens, 0.4 as in both Fehr and Gächter papers; fine 1:3 as in the 2002 one (confirmed in its text), which ran 6 rounds. Ten rounds is the length of the 2000 experiment, 50 that of Gächter, Renner and Sefton 2008. Half start as givers, spending 3 per target, speed 0.028, willingness to punish held fixed: mine. Because it is fixed, the model does not address why people punish (the second-order problem); the lab says it is fixed. Break-even moves from round 5 to 33 over speed ×0.5 to ×2 and a start of 0.3 to 0.7; loss first, gain later throughout (tested).
- ch8: logistic regrowth, keepers take r/2 of the stock, rule-breakers three times that, fine, checking cost and speed: mine. The checking needed is capped by a rule-breaker taking at most the whole stock (matters from growth 70 % up; corrected by the reviewer). The starting share and speed of change hardly move the line; the multiple of three does (twofold: 33 %, fourfold: 100 %).

- Fixture: tools/library-fixture.py writes the pairs in tests/axelrod-library.json (one match per deterministic pair, 300 per random one, seeds counted up from 1).

## Sources
"Opened" = the paper or page itself was read (at least the part used). "Abstract" = abstract only. "Secondary" = quoted or summarised elsewhere.

| Used for | Source | Read |
|---|---|---|
| ch1 one-shot cooperation 23/34/51/60 % | Charness, Rigotti, Rustichini 2016, https://sites.pitt.edu/~luca/Papers/oneshotPD.pdf | opened (part) |
| ch1 Flood, Dresher, Tucker; ch4 generosity | https://plato.stanford.edu/entries/prisoner-dilemma/ | opened (part) |
| ch2 repeated games in the laboratory | Dal Bó, Fréchette 2018, JEL 56:60, https://ideas.repec.org/a/aea/jeclit/v56y2018i1p60-114.html | abstract |
| ch2 no grim trigger found; ch8 principles; ch9 talking helps | Ostrom 2010, AER 100, Nobel lecture | opened (part) |
| ch3 1980 rules, scores, kingmakers | Rapoport, Seale, Colman 2015, https://pmc.ncbi.nlm.nih.gov/articles/PMC4520619/ | opened |
| ch3 second tournament rerun, 1st code lost | Knight et al. 2025, https://arxiv.org/abs/2510.15438 (preprint) | opened |
| ch4 pioneer; win-stay, lose-shift | Nowak, Sigmund 1992 Nature 355:250; 1993 Nature 364:56 | abstract |
| ch4 extortion | Press, Dyson 2012, PMC3387070; Stewart, Plotkin 2012, PMC3387035 | opened (part) |
| ch4 extortion does not last in large groups | Hilbe, Nowak, Sigmund 2013, PMC3637695; Stewart, Plotkin 2013, PMC3780848 | abstract |
| ch4 195 strategies | Glynatsi, Knight, Harper 2024, PMC11670945 | abstract |
| ch5 eBay postcards, 8.1 % | Resnick et al. 2006, Exp. Econ. 9:79 | abstract (an earlier version opened: 7.6 %) |
| ch5 givers receive | Wedekind, Milinski 2000, Science 288 | abstract |
| ch5 q > c/b | Nowak, Sigmund 1998, Nature 393 | abstract |
| ch5 image scoring criticised | Leimar, Hammerstein 2001, PMC1088665 | abstract |
| ch5 leading eight (of 4,096) | Ohtsuki, Iwasa 2004 and 2006, J. Theor. Biol. | abstract |
| ch5 private information | Hilbe et al. 2018, PMC6275544 | abstract |
| ch5 gossip | Sommerfeld et al. 2007, PMC2077274 | abstract |
| ch6 types and decline | Fischbacher, Gächter 2010, CeDEx 2009-04 | opened (part) |
| ch6 confusion dispute | JESA paper citing Burton-Chellew et al. 2016; Burton-Chellew 2013 PMC3538240, 2015 PMC4309006, 2021 PMC8580421 | opened (part); abstracts |
| ch6 73 % give nothing (N = 1042, their summary of earlier studies); ch7 2000 results | Fehr, Gächter 2000, AER 90 | opened (part), rechecked by the reviewer |
| ch7 240 students, 84.3 % | Fehr, Gächter 2002, https://econwpa.ub.uni-muenchen.de/econ-wp/mic/papers/0305/0305006.pdf | opened (part) |
| ch7 50 rounds | Gächter, Renner, Sefton 2008, Science 322 | abstract |
| ch7 winners don't punish | Dreber et al. 2008, PMC2292414 | abstract |
| ch7 16 participant pools (not named or ranked) | Herrmann, Thöni, Gächter 2008, Science 319 | abstract |
| ch7 360 conditions | Alsobay et al. 2025, https://arxiv.org/abs/2508.17151 (preprint) | opened (part) |
| ch7 field evidence | Guala 2012, BBS 35; Balafoutas et al. 2014, PMC4234623 | abstract |
| ch8 Hardin 1968 and 1998 | garretthardinsociety.org, art_tragedy_of_the_commons and art_extension_tragedy_commons | opened |
| ch8 Törbel, 1483 and 1517 | swissinfo; a text quoting Netting 1981 p. 61 | secondary |
| ch8 91 studies | Cox, Arnold, Villamayor-Tomás 2010, Ecology and Society 15(4):38 | opened (part) |
| ch8 limits of local rules | Dietz, Ostrom, Stern 2003, Science 302 | abstract |
| ch9 replication rates | Camerer et al. 2016 Science (11 of 18); 2018 Nat. Hum. Behav. (13 of 21) | abstract |
| ch9 seven laboratories, 5 of 7 | Lo Iacono et al. 2023, PNAS Nexus, pgad091 | opened (part) |
| ch9 15 societies | Henrich et al. 2001, AER 91 | opened |
| ch9 hurried decisions | Bouwmeester et al. 2017, PMC5453400 | abstract |
| ch9 watching eyes | Bateson et al. 2006, PMC1686213; Northover et al. 2017, via https://www.bps.org.uk/research-digest/two-meta-analyses-find-no-evidence-big-brother-eyes-boost-generosity | abstract; secondary |
| ch9 wallets | Cohn et al. 2019, Science 365 | abstract |
| ch9 wallets measured another way | Yang et al. 2023, PMC10629568 | opened (part) |
| ch10 guilt, 20 countries | Molho et al. 2025, Nat. Hum. Behav. | abstract |
| ch10 1956–2017 | Yuan et al. 2022, https://www.apa.org/news/press/releases/2022/07/cooperation-among-strangers | press release |
| ch10 language models | Akata et al. 2025, PMC12283376; Piatti et al. 2024, https://arxiv.org/abs/2404.16698 | abstract; opened (part) |

From general knowledge, not looked up again: Anatol Rapoport submitted tit for tat; 62 entries to the second tournament (the count of 63 with the random program is sourced); Ostrom's 2009 prize, shared; participants are mostly students. Left out as unverified: the share of strangers who cooperate across one-shot meta-analyses, religion and cooperation, forest and irrigation comparisons.

## Proposed edges
- prisoners-dilemma > direct-reciprocity-tit-for-tat : prerequisite, ch1 to ch3
- direct-reciprocity-tit-for-tat > reciprocity-with-errors : prerequisite, ch4
- direct-reciprocity-tit-for-tat > indirect-reciprocity : related, ch5
- signaling > indirect-reciprocity : related, ch5
- market-failure > public-goods-game : prerequisite, ch6
- public-goods-game > costly-punishment : prerequisite, ch7
- externalities > commons-governance : prerequisite, ch8
- logistic-growth > commons-governance : related, ch8
- institutions-trust > commons-governance : related, ch8 and ch11
- costly-punishment > commons-governance : related (graduated penalties), ch8
- commons-governance > cooperation-frontier : related, ch10

institutions-trust and market-failure are linked through scarcity-moves (c10 in ch8, c6 in ch6 and ch8). Not linked: strategic-voting (same-votes-different-winner). No chapter needed it.
**Who owns "tragedy of the commons" / 公地悲剧 (reviewer's recommendation).** This page, at `#ch8` (`commons-governance`): it defines the term under a heading phrased as the question, gives Hardin's later correction, and covers what happens when a commons is managed. `externalities` has one step on it, a calculation of overgrazing, and its subject is external cost and the Pigouvian tax. Once this page is live: retitle `externalities` (page and concept) around "Externalities and Pigouvian Taxes" / 外部性与庇古税, keep step 4 with its calculation, and link from step 4 to `#ch8` ("what the phrase means, and when a commons survives"). ch8 already links to step 4 for the calculation. Until then no alias collides.
**"evolution of cooperation" / 合作的演化** is an alias of `prisoners-dilemma` and also this page's English title. Move both aliases to `direct-reciprocity-tit-for-tat`; leave prisoner's dilemma, 囚徒困境 and evolutionary games where they are.

## Pages that should link back
prisoners-dilemma (step 5 > ch3, ch4) · externalities (step 4 > ch8) · scarcity-moves (c6 > ch6, ch8) · why-we-go-along (ch6 > ch6) · when-buyers-cant-see-quality (ch6 > ch5) · mechanism-design (> ch11)

## Titles
From keyword research. en: "The Evolution of Cooperation: Tit for Tat and Why Strangers Cooperate". zh: 陌生人为什么能合作：以牙还牙和公地悲剧.

## Status 2026-12-23 (writer)
Final build:
- `691/691 model checks passed (28 exact library matches, largest difference in the sampled ones 0.042)`
- `OK society/cooperation/why-strangers-cooperate: outputs match the sources` (with a warning that the how-evolution-works link is not a live page in this clone)
- `243/243 browser checks passed` (zh and en at 1280, 390, 320; en at 390 with reduced motion)
- `PASS: 1068 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Writer's own checks; superseded by the reviewer's below.

## Status 2026-12-23 (reviewer)
READY. Corrected in both languages: who coined "kingmakers" (Axelrod, not the 2015 authors); 1979 invitations, 1980 results; why a rewritten 1980 field gives another winner; undecided states in the ch5 lab called stable; ch7 "hardly any fines" while givers are being fined; ch8 checking needed at fast growth, and the text for too little checking; claims about talking beyond the source; Piatti et al. called a preprint (NeurIPS 2024); Törbel marked second-hand in the text; the shared Nobel prize; what `mechanism-design` covers.
Sources opened by the reviewer: Rapoport et al. 2015, Knight et al. 2025, Fehr and Gächter 2000 and 2002, Ostrom 2010, Hardin 1998. Abstract only: Herrmann et al. 2008, Hilbe et al. 2013 and 2018, Stewart and Plotkin 2013, Press and Dyson 2012, Leimar and Hammerstein 2001, Dreber, Gächter 2008, Balafoutas, Guala, Bouwmeester, Yuan, Akata, Alsobay, Piatti. Törbel remains second-hand (Netting 1981, p. 61, as paraphrased elsewhere).
Final build:
- `OK society/cooperation/why-strangers-cooperate: outputs match the sources`
- `1016/1016 model checks passed (28 exact library matches, largest difference in the sampled ones 0.042)`
- `255/255 browser checks passed`
- `PASS: 1068 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Verified-By: Claude Code subagent (claude-opus-5-6), independent review: full read in both languages, 1980 table recounted and rewritten field rerun, ch4 to ch8 models varied, main sources opened, browser and canvas checks, 320 px labs in both languages
