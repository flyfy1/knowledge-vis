# Brief: The Wisdom of Crowds (when-crowds-are-wise)

Round 6, brief 10. Question: why can the average of many wrong guesses be nearly right, and when does a crowd go wrong together?

## Line of the essay

Errors in different directions cancel; errors people share do not, however many people are asked. Likeness of errors, who listened to whom, and the way answers are combined matter more than size.

1 the ox, with its corrected figures → 2 why errors cancel (identity, proof, four things it does not promise) → 3 mean or median → 4 the floor set by alike errors, and Condorcet's conditions → 5 talking first → 6 expert or crowd → 7 when the majority is wrong → 8 a price as a rough probability → 9 a meeting → 10 frontier, December 2026 → 11 what to do first.

## Claims and sources

F = read in full or the relevant part; A = abstract only; T = title only; W = web page read through a fetch tool that returns extracts.

| Ch | Claim | Source | Read |
|---|---|---|---|
| 1 | 787 cards (13 rejected), dressed weight, sixpence, 19 centiles, median 1207, weight 1198, 9 lb, probable error 37 lb | F. Galton, Vox Populi, Nature 75:450–451, 7 March 1907, galton.org/essays/1900-1911/galton-1907-vox-populi.pdf | F |
| 1 | Mean 1197; Perry-Coste's objection; Galton's reply that he had no facts to test it | The Ballot-Box, Nature 75:509–510, 28 March 1907, galton.org/essays/1900-1911/galton-1907-ballot-box.pdf | F |
| 1, 3 | Median 1208 (394th card), weight 1197 (10 cwt 2 qr 21 lb), the wrong number corrected, quartiles 1162 and 1236, trimming makes it worse | K. F. Wallis, Statistical Science 29(3):420–424, 2014, arxiv.org/abs/1410.3989 | F |
| 2 | Same formula for ensembles of neural networks (weighted form) | A. Krogh, J. Vedelsby, NIPS 7, 1995, papers.nips.cc/paper/1001 | F (derivation) |
| 2 | Hong and Page: diverse teams of problem solvers | PNAS 101:16385–16389, 2004 | A |
| 2 | Criticism: theorem wrong as stated, trivial once corrected | A. Thompson, Notices AMS 61(9):1024–1030, 2014, doi.org/10.1090/noti1163 | F (most) |
| 2 | The identity's name, "diversity prediction theorem" | credited to Hong and Page in Á. Romaniega, arXiv 2307.04709, 2023; their book not opened, said on the page | W |
| 4 | Variance under equal correlation; ceiling 1/ρ | own derivation, simulated in the test | – |
| 4 | Condorcet's conditions; tension between independence and competence | Stanford Encyclopedia of Philosophy, Jury Theorems, 2021, plato.stanford.edu/entries/jury-theorems/ | W |
| 5 | 144 students, 12 groups of 12, five answers per question; narrower, collective error not significantly smaller (it fell slightly with averages shown), more confident | J. Lorenz et al., PNAS 108:9020–9025, 2011, doi.org/10.1073/pnas.1008636108, copy at www.sg.ethz.ch | F (reviewer) |
| 5 | Farrell: individuals improved; authors: our point was the group | S. Farrell, PNAS 108(36):E625, 2011, doi.org/10.1073/pnas.1109947108, not opened; H. Rauhut et al., reply, E626, opening paragraph at www.sg.ethz.ch | reply: opening only |
| 5 | 1,360 people, networks of 40, −23%, −12%, −10%; centralised −43% / +19%; the more accurate revised less | J. Becker, D. Brackbill, D. Centola, PNAS 114(26):E5070–E5076, 2017, authors' manuscript at discovery.ucl.ac.uk/10107802 | F |
| 6 | Top five by recent record; simulation and 90 data sets | A. Mannes, J. Soll, R. Larrick, JPSP 107(2):276–299, 2014, PMID 25090129 | A |
| 7 | The rule, the Philadelphia example, 490 items, −21.3%, −48%, −14% | D. Prelec, H. S. Seung, J. McCoy, Nature 541:532–535, 2017, doi.org/10.1038/nature21054 | F |
| 8 | 44 studies, 41 finished, 16 replicated, 29/41 and 23/40, $100 each | A. Dreber et al., PNAS 112(50):15343–15347, 2015, doi.org/10.1073/pnas.1516179112 | F |
| 8 | Price close to the wealth-weighted mean belief, sometimes biased | J. Wolfers, E. Zitzewitz, nber.org/papers/w12200, 2006, same paper as IZA DP 2092, docs.iza.org/dp2092.pdf | F (sections 2 and 3, reviewer) |
| 8 | 103 findings, 73%, 0.581 and 0.564 | M. Gordon et al., arxiv.org/abs/2102.00517, 2021 | A |
| 8 | Two-year tournament, five groups, training, teaming, top 2% | B. Mellers et al., Psychol Sci 25(5):1106–1115, 2014, PMID 24659192 | A |
| 9 | 5,180 people in Buenos Aires, groups of five, one minute, 4 groups against 1,400 individuals: 49.2% | J. Navajas et al., arxiv.org/abs/1703.00045, 2017 (later in Nature Human Behaviour) | F |
| 10 | Running mean against running median; 399 tasks | M. Kontalexi, A. Gelastopoulos, P. Analytis, arxiv.org/abs/2612.17048, 10 December 2026 | abstract and introduction |
| 10 | 12 models, 31 questions, 925 people | P. Schoenegger et al., arxiv.org/abs/2402.19379, 2024 | A |
| 10 | Over 350 models; 60% agreement when both err | E. Kim et al., arxiv.org/abs/2506.07962, 2025 | A |
| 10 | "Likely reached parity", 16 July 2026; new human round in autumn 2026 | forecastingresearch.substack.com/p/ai-models-have-likely-reached-parity | W |
| 10 | Objections, 24 July 2026 | goodjudgment.substack.com/p/not-so-fast | W |

## Labs (all exact or seeded; nothing sent or stored)

- **ch2 You and a crowd guess the beans.** Reader's guess by slider joins 2–200 invented guesses; the identity with the page's three numbers, which add up after rounding at every setting. Own settings: bias 0.95, log spread 0.38, four jars, seeds.
- **ch3 Mistakes among Galton's cards.** 19 printed centiles as cards plus 0–25 miswritten ones; mean, 20% trimmed mean, median.
- **ch4 Shared mistakes.** Error = push + √ρ·shared + √(1−ρ)·own, one person 20; checked by simulation.
- **ch5 Talk first.** 24 people, ring / random 4-regular net / star, half of one's own number kept, or the accurate keep more. The long run is checked by a weights formula. A star with equal shares kept gives the centre half the weight, not all of it (the draft brief said "the centre's view").
- **ch7 Majority against surprisingly popular.** The paper's model: prior and two rates; exact.

## Concepts

error-cancellation-in-averages (ch2), correlated-errors-limit (ch4), social-influence-on-estimates (ch5), surprisingly-popular-answer (ch7), price-as-forecast (ch8), collective-judgement-frontier (ch10). All ids free on 25 December 2026. Alias "wisdom of crowds" already belongs to condorcet-jury-theorem on same-votes-different-winner; not taken. The registrar may want to move it here, with 群体智慧.

## Proposed edges

- averaging-leveling > error-cancellation-in-averages : prerequisite, ch2
- error-cancellation-in-averages > correlated-errors-limit : leads to, ch4
- diversification > correlated-errors-limit : same arithmetic, ch4
- correlated-errors-limit > condorcet-jury-theorem : limits, ch4
- structural-virality > social-influence-on-estimates : same network shapes, ch5
- social-influence-on-estimates > information-cascade-herding : contrast (numbers averaged against actions copied), ch5
- price-as-forecast > information-cascade-herding : fails through, ch8

Pages that should link back: same-votes-different-winner#ch9, why-we-go-along#ch7, why-markets-go-mad#ch5, averaging-leveling, mean-median-mode#step4, how-weather-is-forecast#ch6.

## Left out

- Atanasov et al. 2017 (polls against markets): publisher page closed, abstract seen only through a search.
- Leaderboard scores for AI forecasters in November and December 2026: secondary sites disagree.
- Almaatouq et al. 2020 (changing ties), read as an abstract: one more case, no new idea.
- Any named trading platform, live price, election or central-bank example.
- Repeated-guess studies: ch11 states the idea from the page's own arithmetic, cautiously and without a figure.
- Plain mentions only, no links: what-is-common-knowledge and other round-6 pages, not live yet.

## For the reviewer

1. The identity, its proof and the four "does not say" items in ch2; the ox figures in ch1 (printed against papers).
2. ch5: is the reading of Becker against Lorenz fair, given that Lorenz was read as an abstract only?
3. ch8 and ch10: tone on markets; the two July 2026 posts come from interested parties.

Status 2026-12-25 (writer)

## Aliases to move at registration

"wisdom of crowds", "群体智慧" and "群众的智慧" from condorcet-jury-theorem (society/civics/same-votes-different-winner/REGISTRY.json, line 99) to error-cancellation-in-averages here (line of its "aliases"). The rest stays there. Do both in one step: this page's alias test fails while both hold them.

Status 2026-12-25 (reviewer): READY. Corrected: "typical member" (the identity bounds the mean squared error, not most people; counterexample added and tested); ch5 Lorenz rewritten from the full text, Farrell from the authors' reply; Becker's 1,040 in networks and control group; ox wording (Perry-Coste suspected; Galton's own slips); Prelec's limits; Hong and Page, replies to Thompson named; Wolfers and Zitzewitz read; markets against surveys; parties' interests in ch10; the star labelled as the extreme case. Not opened by the reviewer: Farrell's comment, Thompson's article (second-hand through arXiv 2307.04709), Kuehn, Singer, Dreber's full text, Krogh and Vedelsby, the SEP entry.

Verified-By: Claude Code (claude-opus-5-6), independent review of text, sources, models and 320 px views in zh and en; no human expert
