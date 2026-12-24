# BRIEF · childhood/learning/how-children-learn-to-count

孩子是怎么学会数数的？ / How Do Children Learn to Count? Design: brief 8 of kg-1222/round-5/BRIEFS-01-12.md; rules in kg-1222/WRITER.md and
round-3/WRITER-TASK.md. Written by Claude Code (claude-opus-5-6). Sources were opened while writing; the log is below.

Question: a child recites to ten, is asked for three blocks and hands over a pile. What is missing? Answer: reciting is only one of several skills;
one word for one thing, the last word as the total, and the exact meaning of each word come later, a few number words at a time.

## For the registrar

- Subtopic `childhood/learning` exists. `page.json` has no category, path, tags or status: take them from REGISTRY.json. `tests/models.cjs`
  asserts that `status` is absent; flip that check at registration.
- 6 concepts plus the frontier. The brief's list had five plus the frontier; `finger-counting` is added (search interest, own chapter). Ids and aliases
  are checked against site-registry.json and atlas/data.js by the test.
- Phrases owned: how do children learn to count, 怎么教孩子数数, 数手指. `place-value` keeps "what is place value".
- No link to the six held pages (tested).

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| subitizing > give-n-knower-levels | foundation | ch2, ch4: small sets are the first to get exact words |
| give-n-knower-levels > cardinality-principle | foundation | ch4–5 |
| cardinality-principle > place-value | foundation | ch8: a counted group can be a unit |
| number-word-regularity > place-value | application | ch6: ten-one shows the group of ten |
| signal-detection-theory > approximate-number-sense | application | ch3: overlap of two noisy readings |
| binomial-normal > approximate-number-sense | foundation | ch3: each estimate is a normal curve |
| dual-representation-symbols > cardinality-principle | seeAlso | ch5: one thing standing for another |
| working-memory-attention > finger-counting | application | ch7: fingers hold what memory would have to |
| approximate-number-sense > exp-log | seeAlso | ch9: spacing of small numbers on a line |
| bayes > give-n-knower-levels | application | ch4: inferring the group from answers |

### Pages that should link back here

- place-value (step 1 or 2) → #ch6, #ch8
- how-children-learn-to-talk (ch7, Chinese learners) → #ch6
- why-children-draw-that-way (ch4) → #ch5
- signal-detection (step 3) → #ch3
- exponents-logarithms → #ch9
- how-many-languages-are-there → #ch9

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | Independent check |
|---|---|---|---|
| 1 | Did the puppet count properly? | a list of (object, word); two rules checked on the list | recounted with tally marks for rows of 5 to 9; start and direction never change the total |
| 2 | A flash of dots | random or grouped layout; published time per item added up | times added one item at a time; 720 layouts checked for spacing |
| 3 (reused in 9) | Which side has more? | Phi(gap / (w sqrt(a²+b²))) | 200,000 simulated looks per setting; the brief's 93% and 70% |
| 4 | How far does it understand? | an answering rule of the writer's own (0.9 and 0.4), labelled as such; Bayes with equal starting odds; the reveal adds the printed ages of that group | the rule written a second way; odds multiplied step by step; 12 requests find the group over 80% of the time; ages typed again from the printed tables |
| 6 | How many words to get this far? | words counted from the lists | the hundred names written out by hand |
| 8 | Fewer counts, fewer slips | (1 − slip)^counts | additions acted out 100,000 times |

Eleven diagrams from tools/diagrams.cjs. To scale or one dot per child: 1, 2, 4, 6, 7. Numbers from the study, layout mine: 3. Sketches, and labelled so: 5, 8, 9, 11.

## Inputs chosen, not sourced

- ch1: all eight ways of counting. ch2: 0.1, 0.2 and 0.5 s; the turn at four. ch3: starting blur 0.30.
- ch4: a known number comes out right 9 times in 10; an unknown one gives a larger pile 9 times in 10, each further toy taking 0.4 of what is left; equal starting odds.
  Not fitted to data. Varied: with other values the best match takes more or fewer requests to settle; the point (a few answers can mislead) stays.
- ch8: slip chance 3%, equal and independent. Varied: any slip chance above 0 favours counting on; the size of the gain depends on it.

## Care decisions

- Ages only as ranges with overlap (Figure 4), captioned "not norms". No age for finishing with fingers; the papers' remarks on a turn at about seven are left out
  on purpose. No dyscalculia sentence: no official page with a "where to turn" line could be opened, and the task allows none.
- Lab 2 is for adults and gives no score. Lab 3 never ties a blur to an age. Lab 4 says it is not a home test, with the reason.
- Play ideas: only those tried in an opened study, with result and size.

## Left out

Silver et al. 2026 (PMC13733549, Open Mind; found in review, not needed). Numberbank's data: the site states no licence, so no figure on the page comes from it (removed in review). The 40–100 ms figure (only in search summaries). Krajcsi and Reynvoet, Chu et al. (not needed).
Piaget's conservation task. Socio-economic comparisons. Home mathematics correlations beyond one study.

## Source log (opened December 2026; "abstract" means only the abstract was read)

| Used for | Source | Address | Read |
|---|---|---|---|
| ch1, 5, 8 | Gelman 2006, Curr. Dir. Psychol. Sci. 15(4) | author's PDF, ruccs.rutgers.edu | full text |
| ch1 | Kamawar et al. 2010 | 10.1016/j.jecp.2009.08.004 | abstract |
| ch10 | Numberbank, home page | datapages.github.io/numberbank | home page only (3,200 children, 13 languages); no data used |
| ch1 | Shusterman et al. 2016 | PMC4831828 (CC BY) | part: participants, table 1 |
| ch1, 4 | Yang, Liang 2022 | 10.3389/fpsyg.2022.1024426 (PMC9641154, CC BY) | part: participants, results, table 2 |
| ch4 | Slusser, Ditta, Sarnecka 2013 | 10.1016/j.cognition.2013.05.011 (PMC3742655) | part: participants, table 1 |
| ch4 | Marušič et al. 2016 | 10.1371/journal.pone.0159208 (PMC4972304) | introduction: what one-knowers give; months between steps |
| ch4 | O'Shaughnessy et al. 2023 | 10.1073/pnas.2215999120 (PMC10469040) | part: study 1 |
| ch2 | Gosling, Demeyere, Dowker 2023 | 10.3390/brainsci13030381 (PMC10046770) | full text; times are second-hand |
| ch2 | Revkin et al. 2008 | 10.1111/j.1467-9280.2008.02130.x | abstract |
| ch2 | Vetter, Butterworth, Bahrami 2008 | PMC2533400 | full text |
| ch2 | Maldonado Moscoso et al. 2020 | 10.1038/s41598-020-71871-5 | abstract |
| ch3 | Xu, Spelke 2000 | 10.1016/s0010-0277(99)00066-9 | abstract |
| ch3 | Izard et al. 2009 | 10.1073/pnas.0812142106 (PMC2700913) | part, opened in review |
| ch3 | Smyth, Ansari 2020 | 10.1111/desc.12897 | abstract |
| ch3 | Guillaume, Van Rinsveld 2018 | PMC6142874 | full text |
| ch3 | Szűcs et al. 2013 | 10.3389/fpsyg.2013.00444 | abstract |
| ch3 | Schneider M. et al. 2017 | 10.1111/desc.12372 | abstract |
| ch3 | Szkudlarek, Park, Brannon 2021 | 10.1016/j.cognition.2020.104521 (PMC7805575) | part, opened in review |
| ch3 | Qiu et al. 2021 | 10.1037/xlm0001087 | abstract |
| ch4 | Wynn 1990 | 10.1016/0010-0277(90)90003-3 | abstract |
| ch4 | Le Corre et al. 2016 | 10.1016/j.cogpsych.2016.06.003 (PMC5013655) | full text |
| ch4 | Almoammer et al. 2013 | 10.1073/pnas.1313652110 | abstract |
| ch4 | Piantadosi, Jara-Ettinger, Gibson 2014 | 10.1111/desc.12078 | abstract |
| ch4 | Marchand et al. 2022 | 10.1016/j.cognition.2021.104998 | abstract |
| ch4, 10 | Ward, Morton, Grace 2025 (preprint) | 10.31234/osf.io/ksp3j_v1 | part, reopened in review (error analysis) |
| ch5 | Sarnecka, Carey 2008 | 10.1016/j.cognition.2008.05.007 | abstract |
| ch5 | Davidson, Eng, Barner 2012 | 10.1016/j.cognition.2011.12.013 | abstract |
| ch5 | Schneider R. et al. 2021, two papers (the 136 children are in the second) | 10.1111/desc.13091, 10.1111/cdev.13524 | abstracts |
| ch5 | Cheung et al. 2022 | 10.1111/desc.13219 | abstract |
| ch6 | Miller et al. 1995 | 10.1111/j.1467-9280.1995.tb00305.x | abstract; 40 and 15 quoted from Lê and Noël |
| ch6 | Lê, Noël 2020 | 10.1371/journal.pone.0243472 (PMC7721146) | full text |
| ch6 | Schneider R. et al. 2020 | 10.1016/j.cogpsych.2019.101263 | abstract |
| ch6 | Siegler, Mu 2008 | 10.1111/j.1467-9280.2008.02153.x | abstract |
| ch7 | Poletti et al. 2025 | 10.1111/cdev.14146 (PMC11693818) | full text |
| ch7 | Krenger, Bagnoud, Thevenot 2026 | 10.1111/desc.70293 (PMC13643818) | full text |
| ch7 | Krenger, Thevenot 2026 | 10.1037/dev0002099 | abstract |
| ch7 | Poletti et al. 2023 | 10.1016/j.actpsy.2023.104079 | abstract |
| ch7 | Gunderson et al. 2015 | 10.1016/j.cognition.2015.07.008 | abstract |
| ch7 | Bender, Beller 2012 | 10.1016/j.cognition.2012.05.005 | abstract |
| ch7 | Hohol et al. 2018 | PMC6215439 | full text, one passage |
| ch9 | O'Shaughnessy, Gibson, Piantadosi 2022 | PMC8678391 | full text; Gordon 2004 and Pica et al. 2004 through it |
| ch9 | Frank et al. 2008 | 10.1016/j.cognition.2008.04.007 | abstract |
| ch9 | Frank et al. 2012 | 10.1016/j.cogpsych.2011.10.004 | abstract |
| ch9 | Everett, Madora 2012 | 10.1111/j.1551-6709.2011.01209.x | abstract |
| ch9 | Dehaene et al. 2008 | 10.1126/science.1156540 | abstract |
| ch9 | Butterworth et al. 2008 | 10.1073/pnas.0806045105 (PMC2527348) | part, opened in review |
| ch9 | Pitt, Gibson, Piantadosi 2022 | 10.1177/09567976211034502 (PMC9096449) | part |
| ch10 | Wege et al. 2025 | ERIC EJ1480670 | abstract |
| ch10 | Gerbrand et al. 2023 | 10.1098/rsos.230474 | abstract |
| ch10 | Marchand et al., bilingual subitizing | 10.1111/desc.70296 | abstract |
| ch10, 11 | Mix et al. 2012 | 10.1016/j.ecresq.2011.10.003 | abstract |
| ch10 | Paliwal, Baroody 2020 | ERIC EJ1261919 | abstract |
| ch10 | Splinter et al. 2025 | ERIC EJ1470539 | abstract |
| ch11 | Gibson, Gunderson, Levine 2020 | 10.1111/cdev.13423 (PMC10683715) | full text |
| ch11 | Ramani, Siegler 2008 | 10.1111/j.1467-8624.2007.01131.x | abstract |
| ch11 | Siegler, Ramani 2009 | ERIC EJ861180, ED528430 | abstract |
| ch11 | Board game meta-analysis 2025 | 10.3102/00346543251383552 | abstract |
| ch11 | James-Brabham, Jay, Sella 2024 | ERIC EJ1418952 | abstract |
| ch11 | Levine et al. 2010 | ERIC EJ897239 | abstract |

Status 24 December 2026 (writer)

Status 24 December 2026 (reviewer): READY. Numberbank totals replaced by printed figures (Figures 1 and 4) and by a labelled rule (lab 4); its model tests
were rewritten with the model. Corrected against the papers: Ward et al. (direction of the error), Figure 6 (3 and 31 are the 11-to-16 row),
Paliwal and Baroody (count first did best), Pitt et al. (holds after schooling is allowed for), Hohol et al. (their own sample starts on the right),
Krenger et al., Poletti et al. (drop-outs), Pica et al., Xu and Spelke, Davidson et al., Schneider et al. 2020 and 2021. Trading ten links to place-value step 1.
Not reopened: Gelman 2006 (paper behind a wall; the mice, the doughnuts and the 14 children rest on the writer's reading; the abstract agrees),
Wynn 1992 (no abstract found, not cited).
Verified-By: Claude Code (claude-opus-5-6), independent review: text zh and en, sources named above, models, tests, figures and labs at 320 px
