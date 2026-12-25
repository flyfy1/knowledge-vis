# BRIEF · philosophy/reasoning/when-is-a-true-belief-knowledge

停了的钟也有对的时候：什么才算“知道” / When Is a True Belief Knowledge? The Gettier Problem Explained. Brief 27 in round-6/BRIEFS-21-30.md;
rules in kg-1222/WRITER.md and round-5/WRITER-COMMON.md. Written by Claude Code (claude-opus-5-6), 2026-12-25.

Question: you believe it, you have good reason, and it is true. Is that enough to know it? Answer: most philosophers say no (the stopped clock), and each added condition has met a new counterexample. The page names no winning repair and says so under the opening.

Chapters: 1 the three conditions; 2 the stopped clock and three older stories; 3 Gettier's two cases; 4 no false steps; 5 fake barns, with the causal theory; 6 sensitivity and safety; 7 reliability and skill; 8 surveys across countries; 9 the recipe, the table, knowledge first; 10 frontier, December 2026, with the stakes; 11 five questions for a claim you hear.

**Change from the brief.** The surveys have their own chapter (8), because the care line asks for sizes. The stakes question, chapter 8 in the brief, is now the first part of chapter 10.

Search phrases: gettier problem explained / examples / simplified, gettier cases, justified true belief, stopped clock, fake barn; 葛梯尔问题, 盖梯尔问题, 什么是知识.

## For the registrar

- Subtopic `philosophy/reasoning`, stage `senior`. `page.json` has no status; `tests/models.cjs` accepts no status (draft) or `live`.
- Six concepts: `justified-true-belief` (ch1), `gettier-case` (ch3), `no-false-lemmas` (ch4), `fake-barn-luck` (ch5), `sensitivity-and-safety` (ch6), `analysis-of-knowledge-frontier` (ch10).
- "Gettier problem" / 葛梯尔问题 belongs to the page (title, tags), so it is not a concept alias.
- **Order: register `what-is-the-raven-paradox` (release 33) first.** Ch11 links to its #ch5; built and tested in a scratch copy with it registered. The build stops with "unknown page" without it.
- `what-is-moral-luck` was still being written, so it is not linked. Possible later links: `what-is-moral-luck` (ch7, the two gusts, or ch10, two kinds of luck), `what-is-common-knowledge` (ch11).
- `figures/dg-*.html` come from `tools/diagrams.cjs` (declared in page.json).

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| valid-vs-sound-argument > gettier-case | foundation | ch3: correct step, false start |
| justified-true-belief > gettier-case | foundation | ch3 |
| gettier-case > no-false-lemmas | foundation | ch4 |
| gettier-case > fake-barn-luck | foundation | ch5 |
| fake-barn-luck > sensitivity-and-safety | foundation | ch6 |
| probability-vs-frequency > fake-barn-luck | connection | ch5: the share depends on what you count over |
| brain-in-a-vat > justified-true-belief | connection | ch1: scepticism is another problem |
| thought-experiment-method > gettier-case | connection | ch8 |
| sorites-vagueness > analysis-of-knowledge-frontier | connection | ch9: no sharp definition, still real |
| sensitivity-and-safety > analysis-of-knowledge-frontier | foundation | ch10 |
| bayes > sensitivity-and-safety | connection | ch11: would I see the same if it were false |
| illusory-truth-effect > justified-true-belief | connection | ch11 |
| sampling-protocol-matters > sensitivity-and-safety | connection | ch11: how a thing was found changes what it shows (concept of what-is-the-raven-paradox) |

### Pages that should link back here

- how-arguments-work ch2 → #ch3
- are-we-living-in-a-simulation ch7 → #ch1 or #ch6 (the demon)
- what-is-the-trolley-problem ch5 or ch9 → #ch8
- why-we-believe-wrong-things ch5 → #ch11
- how-science-decides ch8 → #ch11
- bayes-updating step 2 → #ch11

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check |
|---|---|---|---|
| 1 | 1 Build a case | three switches, eight named cases | all eight named, one passes |
| 2 | 2 Stopped clock | 720-minute face against a 1,440-minute day; 100,000 seeded glances | a day walked minute by minute for all 720 stopping minutes; 20,000 distances by stepping; mean of 40 runs |
| 5 | 3 Fake barns | share of real barns over one barn, the field (20) or the county (400) | 1,000 fields counted building by building |
| 6 | 4 Nearby worlds | six stories as rings of worlds; sensitive = not believed in the nearest not-P worlds; safe = no believed-and-false world within reach | both tests written again from the wording at all 36 settings; only safety moves, and once lost it does not come back |
| 9 | 5 Fixes and counterexamples | 7 rules × 9 cases, each yes / no / disputed, against the textbook verdict | counted from the raw strings; every rule clashes at least once; every clash and doubt has a reason |

Set for this page and labelled there: 20 and 400 buildings, the ring of every dot in Lab 4.

Ten diagrams; Figs. 7 and 8 are to scale, the others are schematic.

## For the reviewer, exact points

- **Lab 4 first.** Sensitivity: if P were false, S would not believe P (Nozick, as SEP words it), read as the nearest not-P worlds. Safety: "In all nearby worlds where S believes that P, it is not false that P" (Sosa, as SEP words it). In the lab they part for the demon (insensitive, safe) and for the ground that can't hold a fake (sensitive, unsafe from ring 2). The first is standard. The second takes Kripke's point about sensitivity from SEP; that such a barn is unsafe follows from where this page put the dots.
- **Lab 5.** `SOURCED` in models.js lists the 20 cells that follow an opened source; the other 43 are marked on the page "(worked out here)" / "（本页推的）". Sourced: three conditions: clock, coins, dog, barn (Gettier; SEP), Norman (BonJour through SEP Reliabilist Epistemology: not justified). No false steps: clock, coins, dog, barn (SEP). Cause: barn (SEP). Reliability: barn (SEP), Norman (SEP). Sensitivity: barn (Kripke through SEP), demon (SEP). Safety: demon (Sosa through SEP), party (Comesaña and the reply, SEP), barn (Zhang and Zhao's abstract: modal theories handle environmental luck; SEP notes that some versions of the case are disputed). Skill: coins (SEP on Gettier's cases), barn (SEP), Morris (SEP Virtue Epistemology).
- One yardstick for reliability: methods taken broadly, as SEP does for the barn ("perceptual processes, which are by-and-large reliable"). So clock, coins and dog are clashes too. The rule line says that narrower methods change the answers.
- Knowledge first offers no definition, so it is not a column. SEP: "There is no very straightforward argument for this conclusion".
- The textbook verdict on the barn is contested; ch5, ch7 and ch8 say so.
- Gettier's cases follow the paper detail by detail. The milk, the plastic apple, the banknotes and the market forecaster are this page's own.

## Sources (claim → where read). "Abstract" and "second-hand" mean the full text was not read

| Claim | URL | Read |
|---|---|---|
| Two cases, two stepping stones, conclusion | Gettier 1963, Analysis 23:121–123, https://doi.org/10.1093/analys/23.6.121; https://www.ditext.com/gettier/gettier.html | full |
| Stopped clock | Russell, Human Knowledge, pp. 113 and 170, scan text https://archive.org/details/in.ernet.dli.2015.461169 (its title page is misread as 1923; the book is of 1948) | passages |
| Balfour and Campbell-Bannerman, "deduced from a false belief" | Russell 1912, Problems of Philosophy ch. 13, https://www.gutenberg.org/ebooks/5827 | chapter |
| Jury; road to Larisa | Plato, Theaetetus 201 and Meno 97, tr. Jowett, Project Gutenberg | passages |
| "Convenient fiction", mirage (Dharmottara), Peter of Mantua, dog, causal theory, barns (Ginet, Goldman 1976), sensitivity, safety, Kripke, DeRose, Comesaña, Zagzebski, archer, knowledge first, Craig, stakes, contextualism | https://plato.stanford.edu/entries/knowledge-analysis/ (rev. 21 Jan 2026) | entry read; authors second-hand |
| Mist and shells; not aimed at the three conditions | https://plato.stanford.edu/entries/sriharsa/ | entry read; Śrīharṣa second-hand |
| Norman, generality problem | https://plato.stanford.edu/entries/reliabilism/ | second-hand |
| Morris in Chicago, shared credit, Sosa on barns | https://plato.stanford.edu/entries/epistemology-virtue/ | second-hand |
| 17/49, 13/10, 14/9 (really knows / only believes) | Weinberg, Nichols, Stich 2001, https://doi.org/10.5840/philtopics2001291/217; copy at stephenstich.com | full |
| Replications without a difference | Kim and Yuan 2015, https://doi.org/10.1017/epi.2015.17; Seyedsayamdost, https://doi.org/10.1017/epi.2014.27 | abstract |
| 521 asked, 245 counted, 64.9–94.6% | Machery et al. 2015, https://doi.org/10.1111/nous.12110 | full |
| 2,230 of 2,838; 24 sites; 23 of 24; 8 above and 5 below half | Machery et al. 2017, https://doi.org/10.1007/s40961-017-0113-y | full |
| 4,826 in the analysis sample (its text and Tables 1 and 2, whose 19 regions add up to it; its abstract says 4,724, as does the abstract of the OSF preprint zeux9, and nothing in the paper explains it), 19 regions; answers on a 0–100 scale, then split in two;, Table 7 shares, exclusions | Hall et al. 2024, https://doi.org/10.1177/25152459241267902 | full |
| Two kinds of luck combined | Zhang and Zhao 2026, https://doi.org/10.1017/epi.2026.10165 | abstract |
| Children aged 5–8 | Amirhaftehran, Proft, Rakoczy 2026, preprint, https://osf.io/preprints/psyarxiv/wqa6c_v3 | abstract |
| 知，聞、說、親; three sources; no mention of belief or truth | Wikisource 墨子/經上, 經說上; https://plato.stanford.edu/entries/mohist-canons/ §5 | passages |
| 知之為知之 | Analects 2.17, Wikisource 論語/為政 | passage |

## Left out

- Dharmottara's fire and insects taken for smoke: seen only in a search extract. The opened source gives him the mirage; the fire story opened is Śrīharṣa's mist.
- PhilPapers survey figures on knowledge (page not opened); Rose et al. on stakes across countries and Dranseika and Ziółkowski 2025 (no abstract available); Boongaling 2026.
- The odds ratio 1.86 of Hall et al.: the page prints shares instead.
- Truetemp, Śrīharṣa's third example (horns), the evil-demon objection to reliabilism.

## Checks (reviewer's run on the final text, scratch copy, 2026-12-25)

- `build-pages --check`: `OK philosophy/reasoning/when-is-a-true-belief-knowledge: outputs match the sources` (one warning: draft not registered)
- `tests/models.cjs`: `114/114 model checks passed`
- `tests/browser.cjs`: `764/764 browser checks passed`
- Canvas sweep: `PASS: 388 canvas states`; growth: `PASS: canvas growth (1 pages, 4 canvases, 0 bad)`
- Built with `what-is-the-raven-paradox` registered in the scratch copy

Web search was not available for the last part of the work (the session's search budget was used up), so later papers of 2026 may be missing from ch10.

Status 2026-12-25 (writer): written, built and tested in a scratch copy; not registered, not committed.

Status 2026-12-25 (reviewer): READY. Corrected: Lab 5 judged clock, coins and dog under reliability by a narrower yardstick than the barn, and Judy's directions under skill differently from Morris's; ch9 said that every condition that guarantees truth is an enormous demand (the causal condition guarantees it and isn't); ch8 said that most people in the 2024 study were students (the paper says only that student teams recruited them); the 2015 count now says who was left out; cells worked out here are marked on the page; the reader's freedom over "nearby" is said on the canvas of Lab 4; the demon, possible worlds, conjunction, epistemology and intuitions are explained where they first appear.
Read by the reviewer: Gettier 1963 in full; Russell 1948, both clock passages (scan text), and the Balfour passage of 1912; the five SEP entries, parts used; Weinberg, Nichols and Stich 2001, Machery et al. 2015 and 2017 (copies at stephenstich.com), Hall et al. 2024 (copy at researchonline.jcu.edu.au), parts used; the abstracts of Kim and Yuan, Seyedsayamdost, Zhang and Zhao, and the 2026 preprint. Not opened again: Plato, the Mozi and the Analects on Wikisource.

Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable), independent reviewer: sources above, own derivation of all 63 cells of Lab 5 and own recomputation of Labs 2 to 4 and the survey shares, build --check, model and browser tests, canvas sweep and growth, 320 px by eye. No human expert.
