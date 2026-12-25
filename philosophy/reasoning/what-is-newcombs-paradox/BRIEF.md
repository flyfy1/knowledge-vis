# BRIEF · philosophy/reasoning/what-is-newcombs-paradox

纽科姆悖论：拿一个盒子，还是两个都拿？ / Newcomb’s Paradox Explained: One Box or Two? Brief 7 in round-6/BRIEFS-01-10.md;
rules in kg-1222/WRITER.md and round-5/WRITER-COMMON.md. Written by Claude Code (claude-opus-5-6), 2026-12-25.

Question: a good predictor has already filled a box according to its guess about you. Is it sensible to take one box or both? Answer: two rules that nearly always agree part here.
Given the choice, one box has the higher average as soon as the predictor is right more than 50.05% of the time; with the box as it is, both boxes always hold $1,000 more. The page gives no verdict and says so under the opening.

Chapters: 1 the set-up; 2 why one box; 3 why both; 4 how accurate the predictor must be; 5 evidential and causal decision theory; 6 hidden traits, the tickle defence, the prisoner's dilemma;
7 what a predictor can and can't be, free will; 8 deciding in advance; 9 Death in Damascus; 10 who chooses what and the frontier, December 2026; 11 six questions to take away.

## For the registrar

- Subtopic `philosophy/reasoning`, stage `senior`. `page.json` has no status. `tests/models.cjs` accepts no status (draft) or `live` (registered); nothing to change at registration.
- `what-is-common-knowledge` was not registered when this was built, so it is not linked. Once live: ch7, the announced guess (`#w2`), could link to its ch6. The test asks only that every page and section in `refs.json` is live in `site-registry.json`.
- Analytics are added at deploy, so the scratch copy can’t show them. Check once live that pressing the buttons of Lab 1 sends no request: the lab text says that nothing is saved or sent.
- Six concepts: `newcombs-problem` (ch1), `dominance-reasoning` (ch3), `evidential-vs-causal-choice` (ch5), `common-cause-choice` (ch6), `self-undermining-choice` (ch9), `decision-theory-frontier` (ch10).
- The plain names 纽科姆悖论 / Newcomb's Paradox belong to the page (title and tags), so they are not concept aliases.
- `figures/dg-*.html` come from `tools/diagrams.cjs` (declared in page.json).

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| expected-value > evidential-vs-causal-choice | foundation | ch4, ch5 |
| newcombs-problem > dominance-reasoning | foundation | ch3 |
| newcombs-problem > evidential-vs-causal-choice | foundation | ch5 |
| dominance-reasoning > evidential-vs-causal-choice | foundation | ch5 |
| pascals-wager > dominance-reasoning | connection | ch3: the same kind of argument |
| confounding-causal-diagram > common-cause-choice | foundation | ch6 |
| randomised-controlled-trial > common-cause-choice | connection | ch6 |
| prisoners-dilemma > newcombs-problem | connection | ch6: Lewis 1979 |
| halting-problem > newcombs-problem | connection | ch7: no method foresees every program |
| self-consistent-history > newcombs-problem | connection | ch7: a choice that reaches back |
| evidential-vs-causal-choice > self-undermining-choice | foundation | ch9 |
| sleeping-beauty-problem > decision-theory-frontier | connection | ch11: another puzzle that splits careful people |
| thought-experiment-method > newcombs-problem | connection | ch11 |
| evidential-vs-causal-choice > decision-theory-frontier | foundation | ch10 |

### Pages that should link back here

- expected-value step 0 → #ch4
- prisoners-dilemma step 0 → #ch6
- how-we-know-what-causes-what ch1 → #ch6
- is-time-travel-possible ch7 → #ch7
- is-pascals-wager-a-good-bet ch2 → #ch3
- are-we-living-in-a-simulation ch4 → #ch11
- what-is-the-trolley-problem ch9 → #ch11
- game-theory step 2 → #ch9
- what-consciousness-is ch5 → #ch7

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check |
|---|---|---|---|
| 1 | 1 Play against a counter | guesses from the reader's own earlier choices: after the same last two, else the same last one, else all; fallback "one box"; a percentage is shown only from round 20 | the guesser written again with strings, 12,000 guesses; the guess is fixed before the choice; both boxes always pay 1 more; browser test: storage unchanged and no request while playing |
| 4 | 2 Move the crossing point | averages given each choice; crossing (1 + small/large)/2 | 200,000 simulated people per setting; crossing by bisection; every setting in whole numbers |
| 5 | 3 One table, two rules | evidential: chance given the choice; causal: one chance q = s·a + (1 − s)(1 − a) for both | both read off a joint table of guess and choice at 1,071 settings; Gibbard and Harper's 90 and 19.1 |
| 6 | 4 How much does your choice still tell you? | trait (half), wish with reliability r, habit with strength k beyond the wish, nuisance 0.8 / 0.1; a trait that works only through the wish leaves no gap at all (said in the text) | 900,000 simulated villagers for three settings; signs at 510 settings |
| 9 | 5 Think again | lean p, accuracy a, cost c, life 100; small shift = 0.8 × gap / 100, or a jump | Death by random draws; 650 balance points by bisection; convergence at 663 settings; the published 0.5005 |

Settings of this page, labelled there: 1,000 and 1 points, every number of the village, life = 100, how far a lean shifts. Overlap: `how-we-know-what-causes-what` has the self-selection lab, which looks at other people; Lab 4 looks from the chooser's side and links to it.

Nine diagrams; Fig. 9 is to scale, the others are schematic.

**For the reviewer, exact points.**

- Lab 3 is one standard form of each rule (Gibbard and Harper's V and U). In this problem the choice has no effect on the box, so U uses the unconditional chance.
- Accuracy is taken as equal for both choices. With unequal ones one box is ahead exactly when their average passes 50.05% (said in ch4, tested).
- Lab 5 does not say whether Death foresees a coin; the text gives both assumptions and who makes them.
- Sum with 60%: the page's own. Nozick supposed that at .6 everybody would take both; Neal disagrees about what people would do.

## Sources (claim → where read). "Abstract" and "second-hand" mean the full text was not read

| Claim | URL |
|---|---|
| Set-up, history (1963), both arguments, bystander's bet, friend behind the glass, "divide almost evenly", takes both, .6, backward causation, coin rule | Nozick 1969, archived copy of faculty.arts.ubc.ca/rjohns/nozick_newcomb.pdf; https://doi.org/10.1007/978-94-017-1466-2_7 |
| 148 letters, predictable is not determined | Nozick in Scientific American, March 1974, https://people.maths.ox.ac.uk/griffit4/Math_Alive/6/handout2.pdf |
| Two kinds of expected utility, 90 and 19.1, reply to "why aren't you rich" | Gibbard and Harper 1976, archived copy of kellogg.northwestern.edu/research/math/papers/194.pdf (scan, pp. 41–46 read); printed 1978, https://doi.org/10.1007/978-94-015-1121-6_5 |
| "never had a million to turn down"; prisoner's dilemma; 0.5005 | Lewis 1981 (Noûs 15) and 1979 (Philosophy and Public Affairs 8), full texts |
| Causal decision theory, disposition, tickle defence, Damascus and the unforeseen coin, Huttegger, Borchert and Spencer | https://plato.stanford.edu/entries/decision-causal/ (P. Weirich, rev. 24 October 2024) |
| Toxin puzzle, Gauthier, McClennen | https://plato.stanford.edu/entries/dynamic-choice/ ; Kavka 1983, https://doi.org/10.1093/analys/43.1.33 (not opened) |
| Functional decision theory, the desert ride, its open step | https://arxiv.org/abs/1710.05060 (by its advocates) |
| Death foresees the coin, 0.5005 | Levinstein and Soares 2020, https://doi.org/10.5840/jphil2020117516 |
| Smoking lesion | the Yudkowsky and Soares paper, which credits Skyrms 1980 |
| Tickles in Damascus; Huttegger 2023 second-hand | Khan, https://arxiv.org/abs/2307.05065 |
| Realistic predictor, copies, 60%; Shafir and Tversky 1992 and Bermúdez 2018 second-hand | Neal, https://arxiv.org/abs/2608.28825 (preprint, two-boxer) |
| AI as predictor, 41 and 26 of 100 | Naito and Shirado, https://arxiv.org/abs/2603.28944 (preprint) |
| 537 questions, language models | Oesterheld and others, https://arxiv.org/abs/2411.10588 (one author at Anthropic) |
| You may be the simulation (abstract) | https://arxiv.org/abs/2411.04462 |
| Causal models and what a rule is for (abstract) | Sjölander, https://arxiv.org/abs/2606.29911 |
| Non-philosophers (abstract) | https://doi.org/10.1007/s11229-023-04478-8 |
| Brain activity before a choice: left or right button, 7 s, up to 10 s with the scanner’s lag, chance 50% | authors’ manuscript of Soon and others 2008, https://www.charite.de/fileadmin/user_upload/portal/charite/presse/pressemitteilungen/2008/Haynes_UnconsciousDeterminants_NN2008.pdf ; https://doi.org/10.1038/nn.2112 |
| 60% (second-hand; the manuscript shows it only as a graph) | https://www.pbs.org/wgbh/nova/insidenova/2012/02/science-of-free-will-you-may-not-have-it.html |
| 64% from the previous press alone; doubts about carry-over | Lages and others 2013, https://pmc.ncbi.nlm.nih.gov/articles/PMC3885805/ (for Lages and Jaworska 2012, https://doi.org/10.3389/fpsyg.2012.00056, not opened) |
| Philosophers 2020: 31.19%, 39.03%, 22.41%, N = 1,071, 714 left out | https://survey2020.philpeople.org/survey/results/4886 (archived copy) |
| Wording of the survey question | https://consc.net/ppsurvey.html (planning document, which says the 2009 questions carry over largely unchanged; the 2020 page itself not opened by the reviewer) |
| Heard in 1963 from Martin Kruskal | the publisher’s page for Nozick 1969, seen only in a search extract |
| Guardian: 31,854 votes, 53.5% and 46.5%; Ahmed on "rich" | The Guardian, 28 and 30 November 2016 (archived copies) |

Left out: the split among decision theorists in the PhilPapers survey (21% to 73%, n = 48, in one summary; 26% to 61% in another; the survey’s own page and paper refused the reviewer), ratifiability by name in the text, Egan's cases, Ahmed's 2014 book (not opened), voting, program equilibrium, the transparent-box version, Asimov's remark.

The writer asks the reviewer to look first at: Lab 3 and ch5, that each rule is stated fairly; ch2 against ch3, that both sides are equally strong; the free-will paragraph in ch7.

## Checks

- `build-pages.cjs --check`: `OK philosophy/reasoning/what-is-newcombs-paradox: outputs match the sources` (one warning: draft not registered)
- `tests/models.cjs`: `441/441 model checks passed` (the same with `"status": "live"`)
- `tests/browser.cjs` (zh and en at 1280, 390, 320; reduced motion at 390): `644/644 browser checks passed`
- Canvas sweep: `PASS: 621 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- Canvas growth: `PASS: canvas growth (1 pages, 5 canvases, 0 bad)`
- Titles and aliases by script: `55 names against 33581 (297 unregistered files): 0 collisions`. The script does not read the registry's object keys, so the six ids and the slug were searched for separately in site-registry.json: none found.
- Every diagram and lab was looked at at 320 px in both languages, with seven switched states. The reviewer repeated this on the final build.

Final build and tests by the reviewer in a scratch clone of reg-repo main at e93cd6d39.

Status 2026-12-25 (writer): written, built and checked; not reviewed, not registered, not committed.

Status 2026-12-25 (reviewer): READY. Changed, zh and en together:

- Cut the 21% / 73% split among decision theorists: the survey's own page and paper could not be opened, and second-hand figures disagree. The direction is kept, marked second-hand. Added the question's wording from the planning document.
- ch5: causal rule stated as the chance the box would be full if you took this option; the same for both only because the choice can't change the box.
- ch6 and Lab 4: the lab's trait also acts beyond the felt wish. The text now says so, and that the tickle defence is complete when the trait acts only through the wish.
- ch4: what "right 60 times in 100" means for each kind of person; with unequal accuracies the average counts.
- Lab 1: percentage only from round 20; luck in short runs and one-sided pressing explained.
- ch7: Soon 2008 with task, lead time, about 60% against 50%, and the result from previous presses alone; free will "not by itself"; Neal's assumption about conscious copies.
- ch9: Levinstein and Soares treat an unforeseeable coin as a separate case. ch1: the friend is Martin Kruskal.
- ch2, ch3, Lab 3 and the closing lines evened out between the two sides.
- Two tests that would have failed after registration replaced.

Not opened by the reviewer: Nozick 1969, Gibbard and Harper 1976, Lewis 1979 and 1981, the PhilPapers results page and the Guardian pages (all read by the writer).

Verified-By: Claude Code (claude-opus-5-6, thinking unavailable), independent reviewer: text zh and en, sources as listed above, own code for every setting of Labs 2, 3 and 4 and for the causal gap in Lab 5 (its balance points and steps, and Lab 1's guesser, only through the writer's tests), all figures and labs at 320 px.
