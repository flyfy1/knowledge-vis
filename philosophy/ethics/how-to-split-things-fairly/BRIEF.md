# BRIEF · philosophy/ethics/how-to-split-things-fairly

怎样分才公平？分蛋糕、分房租和夏普利值 / How to Split Things Fairly: Cake, Rent and Shapley Values Explained. Brief 5 in round-6/BRIEFS-01-10.md; rules in round-5/WRITER-COMMON.md.
Written by Claude Code (claude-opus-5-6), 2026-12-25.

Question: people want different things, so what does "fair" mean? Answer: several exact things (enough, no envy, equally pleased, no waste, each pays for the cost they bring), which can clash. The page names no winner and says so in the lead.
It gives cut and choose (ch1), three people (ch2), enough against no envy (ch3), four demands and things that cannot be cut (ch4), rent (ch5), a taxi fare (ch6), the Shapley value (ch7), the Talmud's shortfall (ch8), lying (ch9), open questions in December 2026 (ch10), what to ask first (ch11).

## For the registrar

- Subtopic `philosophy/ethics` exists already. Stage `senior`. `page.json` has no status; `tests/models.cjs` accepts a draft without one or `live`, so nothing needs changing at registration.
- 57 ids, titles and aliases were searched in `atlas/` and `site-registry.json` of a reg-repo main clone: no collision. Shapley's "four conditions" is kept apart from `nash-bargaining-solution`.
- `figures/dg-*.html` and `figures/ch8-table.html` come from `tools/diagrams.cjs` (declared in page.json).

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| cut-and-choose > last-diminisher | foundation | ch2 |
| last-diminisher > proportional-vs-envy-free | foundation | ch3 |
| proportional-vs-envy-free > envy-free-rent | foundation | ch5 |
| proportional-vs-envy-free > fair-division-frontier | foundation | ch10 |
| nash-bargaining-solution > shapley-value | connection | ch7: conditions that leave one answer; the conditions differ |
| mechanism-auction > envy-free-rent | connection | ch9: rules under which honesty is best |
| veil-of-ignorance > cut-and-choose | connection | ch9: settle the rule before who is who |
| apportionment-alabama-paradox > contested-garment-rule | connection | ch11: sharing whole seats |
| act-rule-consequentialism > proportional-vs-envy-free | connection | ch11: equal weight does not settle how to share |
| expected-value > shapley-value | connection | ch7: an average over all orders |

### Pages that should link back here

- veil-of-ignorance step 0 → #ch9
- mechanism-design → #ch9
- how-negotiation-works ch3 → #ch7
- same-votes-different-winner ch7 → #ch3
- what-is-the-trolley-problem ch2 → #ch4
- why-strangers-cooperate ch2 → #ch11
- game-theory → #ch1
- ethics-decisions → #ch11

## Labs (models.js) and their independent checks (tests/models.cjs)

| Lab | Chapter | Method on the page | Check |
|---|---|---|---|
| 1 You cut, the other chooses | 1 | additive tastes over four parts | rules tested at every cut 0 to 100 against three tastes; half secured for both in all 49 × 49 small cakes |
| 2 Three people, step by step | 2, 3 | last diminisher and Selfridge–Conway in exact fractions | all 117,649 profiles of 49 tastes, values measured again in decimals: nobody under a third in either; envy in 108,893 for the first, 0 for the second; at most 4 and 5 cuts; the whole cake handed out once |
| 3 Four things, 81 ways | 4 | every division judged | all 102,340 households with whole points from 1 that add to 10: 24,786 without "enough", 6,012 with all four; waste compared with brute force in a sample; two people: enough = no envy |
| 4 Three rooms | 5 | value minus price on a 50-euro grid | envy-free prices found again from the definition at all 1,891 points of each flat |
| 5 One road, three stops | 6 | leg by leg, by fare alone, equal | leg by leg = Shapley value and no group overpays on every road with legs 0 to 12 |
| 6 Three rules for a shortfall | 8 | Aumann–Maschler rule, proportional, equal up to the claim | the printed table; every pair shares by the garment rule; one and only one such division on a grid of small cases; each result sentence at every slider step |

Also tested: each of Shapley's four conditions is needed (a rule that breaks only that one exists), and the value rebuilt another way for 200 drawn games. Counts used in prose are recomputed on every run (about 9 s).

Differences from the brief: its "lie to win" lab is a to-scale diagram (Fig. 11, from the model) in ch9; a lab on four things (ch4) and one on the shortfall (ch8) were added.
All people, tastes, values and fares are invented and labelled. No lab takes the reader's own numbers. 12 diagrams: Figs. 1, 7, 8, 10 and 11 are to scale, 4 and 9 are computed tables, the others are schematic.

## Sources (claim → where read). "Abstract" and "second-hand" mean the full text was not read

| Claim | URL |
|---|---|
| Cut and choose; Steinhaus c. 1943, Banach and Knaster c. 1944; Selfridge and Conway c. 1960, unpublished; steps; first method for any number, 1995 (pages 9 to 13 and 16 of the scan) | Brams and Taylor 1995, https://mech-design.github.io/files/BT95.pdf |
| Overview; proportional, envy-free, equitable | Procaccia 2013, https://ranger.uta.edu/~weems/NOTES6319/PAPERSONE/procaccia.2.pdf |
| Lower bound of order n² | Procaccia 2009, https://www.ijcai.org/Proceedings/09/Papers/049.pdf |
| Unbroken pieces: no finite method from three people | Stromquist 2008, https://www.combinatorics.org/ojs/index.php/eljc/article/download/v15i1r11/pdf |
| Four people; any number, tower of six | Aziz and Mackenzie 2016, https://arxiv.org/abs/1508.05143 and https://arxiv.org/abs/1604.03655 |
| Random method, polynomial on average (preprint, 20 Oct 2026) | Mackenzie and Suzuki, https://arxiv.org/abs/2610.28535 |
| Method without chance: n⁷ log n in Theorem 1, n⁶ log n in the abstract and Appendix H; AI programs used, as the author says; smaller limits by Sokolov 2023 (arXiv 2306.03854) and by Ye and Bai, September 2026 (arXiv 2609.05191), both preprints, second-hand from here (preprint, 23 Nov 2026) | Aziz, https://arxiv.org/abs/2611.30002 |
| Machine-checked statement: `MainClaimSeven`, at most 3401·n⁷·(⌊log₂ 2n⌋ + 1) questions, so 1.7 × 10¹¹ for ten people. Statement and README read, Lean not run; no n⁶ statement in the archive | https://github.com/harisaziz/EFcake/releases/download/v1.0/CakeCutting-Lean-v1.zip |
| No rent rule without a draw is both envy-free and honest at a fixed total (from Green and Laffont 1979, not read); rules that manage both without a fixed total (Sun and Yang 2003, second-hand) | Gal and others 2017, section 7, above; Dufton and Larson 2011, https://archive.illc.uva.nl/COMSOC/IJCAI-2011/papers/dufton-larson.pdf |
| The garment, with the oaths | Bava Metzia 2a, Soncino translation, https://halakhah.com/babamezia/babamezia_2.html |
| Three wives, 100, 200, 300; the Gemara's special circumstances; Rabbi's dissent | Ketubot 93a, Soncino translation, https://halakhah.com/kethuboth/kethuboth_93.html |
| Seabed: applicant divides, Authority designates | UNCLOS Annex III art. 8, https://www.un.org/depts/los/convention_agreements/texts/unclos/annex3.htm |
| Rent: theorem and three conditions (full text) | Su 1999, https://www.cs.toronto.edu/~nisarg/teaching/2556s19/papers/rent.pdf ; later work: Frick and others, https://arxiv.org/abs/1702.07325 |
| 344 invited Spliddit users, 46 took part | Gal and others 2017, https://procaccia.info/wp-content/uploads/2020/03/rent.pdf |
| Airport charges (abstract) | Littlechild and Owen 1973, EconPapers |
| Four conditions; three when "all of it" is part of what a division is; the 1953 paper was not read | Shoham and Leyton-Brown, Multiagent Systems, section 12.2, http://www.masfoundations.org/mas.pdf |
| Four conditions, uniqueness (second-hand) | Airiau's notes, https://www.lamsade.dauphine.fr/~airiau/Teaching/CoopGames/2012/shapley.pdf ; MathWorld, ShapleyValue |
| SHAP | Lundberg and Lee 2017, https://arxiv.org/abs/1705.07874 |
| Garment, three cases, one consistent division, authors' own cautions | Aumann and Maschler 1985, https://www.cs.cmu.edu/~arielpro/15896s15/docs/paper8.pdf |
| Things removed: three people | Chaudhury and others 2020, https://arxiv.org/abs/2002.05119 |
| Chores: counterexamples from four; goods open from four | He and Tao 2026, https://arxiv.org/abs/2606.08872 |
| Own-pile guarantee: counterexample from three, more than two thirds | Kurokawa and others 2018, https://procaccia.info/wp-content/uploads/2020/03/mms.pdf |
| Up to one thing: always possible (second-hand) | in Chaudhury and others 2020, above |
| 136 + 114 people; at least 40%; 16 to 28%; 70 to 76% | Kyropoulou, Ortega and Segal-Halevi, https://arxiv.org/abs/1810.08243 |

Left out: what people prefer in experiments (second-hand, cut in review); "Better Ways to Cut a Cake" (not opened); methods with moving knives; unequal claims; indivisible goods beyond EF1, EFX and the own-pile guarantee; any country's inheritance, divorce or insolvency rules.

For the reviewer to look at first: ch10 (two preprints and the bounds), ch8 against the 1985 paper, then ch7's conditions, which are second-hand.

## Checks (2026-12-25)

- `build-pages.cjs --check`: `OK philosophy/ethics/how-to-split-things-fairly: outputs match the sources` (one warning: draft not registered)
- `tests/models.cjs`: `521/521 model checks passed`
- `tests/browser.cjs` (zh and en at 1280, 390, 320; reduced motion at 390): `588/588 browser checks passed`
- Canvas sweep: `PASS: 666 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- Canvas growth: `PASS: canvas growth (1 pages, 6 canvases, 0 bad)`

Built and tested in a clone of reg-repo main, where the linked pages exist.

Status 2026-12-25 (writer): written, built and checked; not reviewed, not registered, not committed.

Status 2026-12-25 (reviewer): READY for registration. Corrected: ch9 now answers whether a rent rule can be both honest and free of envy (no, at a fixed total and without a draw; two-room argument and test added); ch8 follows the Mishnah (three wives and their marriage contracts, the oaths, Rashi's reason, the special circumstances and the dissent in the Gemara); ch10 states the powers instead of "moderate", what the Lean archive proves and what it does not, the author's use of AI programs, and what stands if the preprints fall; the count of 117,649 tastes explained; the study of Spliddit users described exactly; Shapley's conditions tied to a textbook. Cut: the diagram of the four conditions (it repeated the list) and a second-hand paragraph on what people prefer. Fig. 4 repeats Lab 2 on purpose: it is the only side-by-side view.
Not opened by the reviewer: Shapley 1953 and the RAND paper (refused), the UN page for Annex III (refused), Green and Laffont 1979, Alkan, Demange and Gale 1991, Tadenuma and Thomson, Sun and Yang 2003, Stromquist 2008, Frick and others, Lundberg and Lee; Brams and Taylor page 16 (pages 9 to 13 were read). Abstract only: Littlechild and Owen, Aziz and Mackenzie (both), Chaudhury and others. Sokolov and Ye and Bai: only as cited in the two preprints. Lean was not run; its definitions and the statement were read. The footnote in Aziz's paper names `MainClaim`, which in the archive is the older n⁸ statement; the n⁷ one is `MainClaimSeven`. 57 ids, titles and aliases checked again against site-registry.json: no collision.
Verified-By: independent reviewer agent (Claude Opus 5.6); cold read zh and en, sources as listed, all counts recomputed with separate code, build, model, browser and canvas checks at 1280, 390 and 320
