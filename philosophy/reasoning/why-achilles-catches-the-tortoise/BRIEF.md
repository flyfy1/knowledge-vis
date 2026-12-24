# BRIEF · philosophy/reasoning/why-achilles-catches-the-tortoise

芝诺悖论错在哪里，忒修斯之船还是原来那艘吗 / Zeno's Paradox, the Ship of Theseus and the Heap: Famous Paradoxes Explained. Brief: R4 in
kg-1222/round-3/PLAN.md. Written by Claude Code (claude-opus-5-6), 2026-12-24.

Question: 每一步推理都对，结论为什么荒唐？ Answer: at least one claim only looks right. Each way out gives something up. For Achilles the
question "when" has an agreed answer; for the heap, the ship and the liar no solution is generally accepted, and the page says so.

Chapters: 1 what a paradox is · 2 Achilles · 3 一尺之棰 · 4 when against how, supertasks · 5 the arrow · 6 the heap · 7 the ship · 8 the liar ·
9 the cost of a solution · 10 frontier · 11 four checks. The planned lamp chapter is part of ch4, next to the "when or how" question it
illustrates; ch3 is the Chinese stick, which shows that the time per step decides.

## For the registrar

- Category `philosophy` and subtopic `reasoning` exist. Stage `senior`. `page.json` has no status.
- `figures/dg-*.html` come from `tools/diagrams.cjs`, `figures/ch*-model.html` from `tools/labs.cjs`.
- `一尺之棰` is not an alias, because the stick is in ch3 and the Zeno concept is anchored at ch2. If it should be searchable, give it its own concept at `#ch3`.
- ch8 links `what-computers-cannot-compute#ch6` (`halting-problem`), not the planned `rice-theorem-undecidability`: the self-reference argument is told in ch6, and Rice's theorem is not used here.
- No concept id or alias below was taken in the atlas on 2026-12-24.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| valid-vs-sound-argument > paradox-resolution-cost | foundation | ch1, ch9: a valid argument with a false conclusion has a false premise |
| limit-epsilon-delta > zeno-dichotomy-achilles | foundation | ch2 |
| zeno-dichotomy-achilles > supertask | foundation | ch4 |
| derivative > zeno-dichotomy-achilles | connection | ch5: the arrow |
| apparent-motion-flicker > zeno-dichotomy-achilles | connection | ch5: motion from still pictures |
| slippery-slope-probability > sorites-vagueness | connection | ch6: uncertain steps against uncertain words |
| sorites-vagueness > blood-pressure-thresholds-trials | connection | ch6: a line drawn for use |
| sorites-vagueness > identity-over-time | connection | ch7: how many planks at once |
| identity-over-time > mind-body-positions | connection | ch7 limit |
| liar-self-reference > halting-problem | connection | ch8 |
| auxiliary-hypotheses-duhem > paradox-resolution-cost | connection | ch1: which part to give up |
| paradox-resolution-cost > paradox-frontier | foundation | ch10 |

### Pages that should link back here

- sequences-series step 3 (geometric sum) → #ch2
- limits-epsilon step 1 or 4 → #ch2
- derivative step 0 (speed at an instant) → #ch5
- how-arguments-work ch8 (the bald man) → #ch6
- what-computers-cannot-compute ch6 (self-reference) → #ch8
- how-science-decides ch7 (a boundary without a sharp line) → #ch6

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check |
|---|---|---|---|
| 2 | Race, any speeds | closed form of the series and its remainder | the race run stage by stage; the crossing of two lines |
| 4 | Ball and lamp | closed form for the j-th hit | 2,000 flights added one at a time |
| 5 | Average speed on each side of an instant | difference quotients | exact values worked out by hand |
| 6 | Heap, three theories | degree = share of acceptable lines | lines listed and counted; 0.99 steps multiplied in a loop |
| 7 | Ship, five criteria, no total | arithmetic on counts | planks swapped one by one |
| 8 | Sentences about sentences | every assignment | parity of "false" on each circle, for all sets of 1 to 3 speakers |

The reader commits to an answer first; the labs show what it implies and never mark it right or wrong, except where arithmetic settles it (ch2).
Ship lab, changed in review: with four criteria the rebuilt ship could tie but never lead. There are now two about timber, two about history and one shared; with every plank changed one at a time each ship meets three. The page no longer shows a total and says that counting settles nothing.
The page's own choices, labelled as such: 20 planks, "half" as the threshold, degree as a share of acceptable lines, all speeds.

## Sources (claim → where read)

| Claim | Source |
|---|---|
| Achilles, dichotomy, arrow as reported by Aristotle | *Physics* VI.9, Hardie and Gaye 1930, http://classics.mit.edu/Aristotle/physics.6.vi.html |
| Zeno's dates, lost book, Simplicius, Diogenes, Aristotle's replies, received view | https://plato.stanford.edu/entries/paradox-zeno/ (Huggett, rev. 2024) |
| "Standard Solution" widely agreed; dissenters; arrow and Gongsun Long | https://iep.utm.edu/zenos-paradoxes/ |
| Supertasks: Black, Thomson 1954, Benacerraf 1962, Earman and Norton 1996 (all second-hand) | https://plato.stanford.edu/entries/spacetime-supertasks/ (Manchak and Roberts, rev. 2022) |
| Motion at an instant; Priest | https://plato.stanford.edu/entries/change/ (Mortensen, 2020) |
| 一尺之捶, 飛鳥之景, 鏃矢之疾; the disputers answering Hui Shi | https://zh.wikisource.org/wiki/莊子/天下 |
| Sima Biao's notes; the reading 棰 | https://zh.wikisource.org/wiki/經典釋文_(四庫全書本)/卷28 |
| Cheng Xuanying's commentary on 一尺之捶, marked 〔疏〕 | https://zh.wikisource.org/wiki/南華真經註疏/卷三十五 (the *Yongle Dadian* quotes the same words without his name) |
| Hong Mai | as quoted in https://zh.wikisource.org/wiki/永樂大典/卷11076 |
| 非半弗斫 (Wikisource prints the rare graph 𣃈; the page uses 斫, the form in Kong 2015, so that phones can show it); 景不徙; 光至景亡 | https://zh.wikisource.org/wiki/墨子/經下 and /經說下 |
| Fraser's readings; date of the Tianxia chapter | https://plato.stanford.edu/entries/school-names/paradoxes.html (2024) and the main entry |
| Kong Guoping 2015 on the duan (excerpt only) | https://sxsyj.nju.edu.cn/d5/80/c12464a251264/page.htm |
| Eubulides' list | Diogenes Laertius II, Yonge, https://www.gutenberg.org/ebooks/57342 |
| Theories of vagueness and their costs | https://plato.stanford.edu/entries/sorites-paradox/ (Raffman and Hyde, rev. 2025) |
| Łukasiewicz and product rules | https://plato.stanford.edu/entries/logic-fuzzy/ (rev. 2021) |
| Plutarch 23 | http://classics.mit.edu/Plutarch/theseus.html |
| Hobbes, *De Corpore* II.11.7 | *English Works* vol. 1 (Molesworth), pp. 136–137, https://archive.org/details/englishworksofth0001hobb_y5q7 |
| Answers on identity and their costs | https://plato.stanford.edu/entries/identity-time/ (rev. 2026); https://plato.stanford.edu/entries/material-constitution/ |
| Boat survey, 2,722 people | Rose et al. 2020, doi 10.1093/oso/9780198852407.003.0007 (preprint) |
| 330 billion cells a day, 80 g, close to 90% blood | Sender and Milo 2021, doi 10.1038/s41591-020-01182-9 (abstract) |
| Cortical neurons as old as the person | Spalding et al. 2005, PMID 16009139 (abstract) |
| Fewer than half of heart muscle cells replaced | Bergmann et al. 2009, doi 10.1126/science.1164680 (abstract) |
| Liar: families, revenge, Yablo, Kripke 1975 | https://plato.stanford.edu/entries/liar-paradox/ (rev. 2026) |
| Survey of philosophers | Bourget and Chalmers 2023, *Philosophers' Imprint* (archived preprint); percentages and N per question: https://survey2020.philpeople.org/survey/results/all (read in the Internet Archive copy) |
| LHAASO limits | https://arxiv.org/abs/2402.06009 (abstract) |

Conflict between sources, given in ch5: the Internet Encyclopedia calls the Chinese arrow line an independent discovery of the arrow
paradox; Fraser calls it distinct from Zeno's.

## Checks (final build after review, in a clone of reg-repo)

- `built …: 449 keys/lang, 11 chapters, 12 refs, 0 backlinking pages, 7 related, 22 bound numbers`; one warning, that the draft is not registered
- `--check`: `OK …: outputs match the sources`
- `tests/models.cjs`: `33058/33058 model checks passed`
- `tests/browser.cjs`: `356/356 browser checks passed` (zh and en at 1280, 390, 320; reduced motion at 390)
- canvas sweep: `PASS: 932 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Status 2026-12-24 (writer): complete in both languages; not registered, not reviewed.

Status 2026-12-24 (reviewer): READY. Corrected in both languages:
- ch3: the metre stick was ten times too short (0.1 mm and 0.10 µm; now 0.98 mm and 0.95 µm); a test now covers it. The Tang commentary is Cheng Xuanying's, confirmed. Fraser and Kong disagree about who was answering whom.
- ch5: the Internet Encyclopedia names Gongsun Long; the Zhuangzi line names nobody.
- ch6: some degree theorists do reject the form of the argument; Williamson's account of what fixes the line added; higher-order vagueness added.
- ch7 lab: see "Labs". ch8: Tarski's result is for formal languages with ordinary logic; what Kripke's language can do is stated.
- ch10: 22 places and 25 samples, not 22 countries; N for each survey question; the much weaker LHAASO limit for the quadratic case; "a smallest length" is not by itself "space in pieces"; an unsourced bullet on the heap and the liar removed.
- Bridges at the start of ch3 to ch9. Eleven chapters kept, a few sentences cut.
Not verified: the papers by Black, Thomson, Benacerraf, Earman and Norton, Kripke, Tarski and the identity theorists were not read; they rest on the encyclopedia entries, as the page says.
Verified-By: Claude Code (claude-opus-5-6, thinking unavailable), independent review: text in both languages, sources, own recomputation of lab numbers, build, model, browser and canvas checks. No human expert.
