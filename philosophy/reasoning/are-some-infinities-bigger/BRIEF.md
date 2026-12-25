# BRIEF · philosophy/reasoning/are-some-infinities-bigger

无穷大有大小吗？希尔伯特旅馆讲清楚 / Are Some Infinities Bigger Than Others? Hilbert’s Hotel Explained. Brief: number 13 in kg-1222/round-6/BRIEFS-11-20.md.
Written by Claude Code (claude-opus-5-6), 2026-12-25.

Question: can one endless collection be larger than another? Answer: yes, if "as many" means "there is a one-to-one pairing". Whole numbers, evens and
fractions pair off; the points of a line can't be paired with them. Whether a size lies between is undecidable in ZFC, not merely unsolved.

Chapters: 1 pairing · 2 Hilbert's hotel · 3 evens, squares, two meanings of "fewer" · 4 fractions · 5 decimals and five objections · 6 what can be
numbered, programs · 7 "bigger", and other things called infinity · 8 Cantor, Kronecker, Dedekind, older thoughts · 9 continuum hypothesis ·
10 unsettled, December 2026 · 11 what to ask.

Changed from the brief: its chapters 2 and 3 are one chapter; its chapter 9 (computers) is part of ch6; the history has its own chapter. Lab 5 ("hotel against
line") corners a missing number by cutting into thirds. It is a different proof from the diagonal argument, which stays with `what-computers-cannot-compute#ch5`
and is only described in a sentence and linked.

## For the registrar

- Category `philosophy` and subtopic `reasoning` exist. Stage `senior`. `page.json` has no status. Built in a clone of reg-repo main at 015111d5f.
- `figures/dg-*.html` come from `tools/diagrams.cjs`, `figures/ch*-model.html` from `tools/labs.cjs`.
- No concept id or alias below was taken in reg-repo at 71feb1f70 (checked again by the reviewer).
- Register `is-math-invented-or-discovered` (release 30) first or together: ch9 here links to its #ch5.
- This page owns 连续统假设 / "continuum hypothesis" (reviewer). Delete them from the concept `independent-statement` in
  `philosophy/reasoning/is-math-invented-or-discovered/REGISTRY.json`, line 106 (`"连续统假设",`) and line 112 (`"continuum hypothesis",`).
  Its ch5 paragraph on the hypothesis can then link to `are-some-infinities-bigger#ch9`.
- That draft and this page agree: Gödel 1938, Cohen 1963, ZFC can't settle it if it is free of contradiction.
- `counting-permutations` from the brief is not linked: no passage needs it. No link to any of the held health pages.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| one-to-one-pairing > countable-sets | foundation | ch3, ch4 |
| one-to-one-pairing > hilberts-hotel | foundation | ch1, ch2 |
| prime-factorization > hilberts-hotel | connection | ch2: a room for every seat of every coach |
| hilberts-hotel > supertask concept of why-achilles-catches-the-tortoise (#ch4) | connection | ch2 |
| countable-sets > uncountable-reals | foundation | ch4, ch5 |
| diagonal-argument > uncountable-reals | connection | ch5, ch6 |
| repeating-nines-equal-one > uncountable-reals | connection | ch5: two spellings |
| uncountable-reals > sizes-of-infinity | foundation | ch7 |
| limit-epsilon-delta > sizes-of-infinity | connection | ch7: another meaning of ∞ |
| uncountable-reals > continuum-hypothesis | foundation | ch9 |
| continuum-hypothesis > infinity-frontier | foundation | ch9, ch10 |
| independent-statement (is-math-invented-or-discovered) > continuum-hypothesis | foundation | ch9 |

### Pages that should link back here

- what-computers-cannot-compute ch5 (sizes of infinity) → #ch5 or #ch7
- why-achilles-catches-the-tortoise ch4 (infinitely many things) → #ch2
- is-math-invented-or-discovered ch5 (continuum hypothesis) → #ch9
- why-you-cannot-divide-by-zero ch3 or ch6 (what ∞ is) → #ch7
- is-pascals-wager-a-good-bet ch4 (infinite prize) → #ch7
- real-number-line #step2 (irrational numbers) → #ch5
- number-combinatorics #step0 (prime factors) → #ch2

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check | Limit |
|---|---|---|---|---|
| 2 | You run the hotel | every guest moved, rooms 1–200 filled | who can be in room r, worked out from r | 200 rooms |
| 3 | Which rule pairs them | 6 rules × 3 collections | verdicts and counts recomputed; Galileo's 1/10, 1/100, 1/1000 | first 1,000 above, 30 below |
| 4 | Walk every fraction | the walk itself | the whole route listed, 400 fractions looked up | sliders to 20 |
| 5 | Corner a missing number | exact BigInt thirds, 84 steps | every listed number outside the kept part by cross-multiplication; six different missing numbers per list | 40 steps shown, 40 digits |
| 6 | What can be numbered | explicit numberings and inverses | 5,000 round trips; texts and handfuls listed another way | the "no" for the last case is quoted, not run |

Lab 5: a number on a cut lies in two closed thirds, so a third is always free; which free one is taken is a fixed throw of dice. After "add", the missing number
goes on the list as a 40-digit stand-in (the midpoint after 84 steps). The made-up decimals have a fixed seed. All said on the page.

## Sources (claim → where read; all opened 2026-12-25)

SEP = Stanford Encyclopedia of Philosophy, MT = MacTutor (mathshistory.st-andrews.ac.uk).

| Claim | Source |
|---|---|
| Hilbert's lectures, winter 1924–25; Gamow 1947; Hilbert in Münster, 4 June 1925: the infinite nowhere in reality, only an idea | Kragh 2014, https://arxiv.org/abs/1403.0059, full text (its abstract says January 1924, its section heading January 1925; the page gives the semester, the figure 1925). SEP Infinity gives 1946 for Gamow |
| Hotel as an argument against real infinities, and replies | SEP Infinity §5.1, https://plato.stanford.edu/entries/infinity/ |
| Galileo 1638, words of Salviati and shares 1/10, 1/100, 1/1000 | Crew & de Salvio, Macmillan 1914, pp. 31–33, https://archive.org/details/dialoguesconcern00galiuoft (full text opened by the reviewer) |
| Oresme, Albert of Saxony; Bolzano's warning (1851); Cantor's choice; numerosities refine cardinality | SEP Infinity §2, §3.3; the construction with an ultrafilter: its supplement, https://plato.stanford.edu/entries/infinity/numerosities.html |
| Bolzano, posthumous; part and whole | SEP Bolzano §11.2, https://plato.stanford.edu/entries/bolzano/ |
| Cantor 1874 and 1891 | https://www.jamesrmeyer.com/infinite/cantors-original-1891-proof.html (translation and German text). The site disputes the proof; only the text is used |
| 1874 proof by shrinking intervals | same site, cantors-1874-proof.html; SEP early set theory (completeness principle). The 1874 paper itself was NOT opened |
| 1877 "I see it, but I don't believe it!"; 1878 conjecture; illness from May 1884, not caused by mathematics; sanatoria; death; society 1890–91 | MT Biographies/Cantor |
| Kronecker 1877, not personal, constructible objects; invited in 1891 | MT Biographies/Kronecker, Biographies/Cantor |
| Dedekind's share, "undoubtedly Cantor's own", disagreement (Ferreirós 1993, Müller-Stach 2024, Deiser 2020) | SEP Early Development of Set Theory, https://plato.stanford.edu/entries/settheory-early/ |
| Dedekind's simpler version of the second proof; Noether and Cavaillès, 1937; Dedekind's note; Kronecker turning others against Cantor | Quanta, 25 February 2026, only |
| Letter of 30 November 1873 found in Halle, 12 March 2025; "plagiarism" | Quanta, 25 February 2026, https://www.quantamagazine.org/the-man-who-stole-infinity-20260225/ |
| 窮 defined; 無窮不害兼 | https://zh.wikisource.org/wiki/墨子/經說上 and 經下; date of the canons: SEP Mohist Canons. Translation mine |
| Jaina classes and five infinities, "not in a rigorous mathematical fashion" | MT HistTopics/Jaina_mathematics |
| Aristotle, potential infinite | SEP Infinity §2 |
| Independence; pluralists and others; Hilbert's first problem | SEP Continuum Hypothesis (2013); SEP Set Theory §6.3 (Gödel 1938; the detailed proof in his 1940 monograph: SEP Kurt Gödel, https://plato.stanford.edu/entries/goedel/; "remains open" there means new axioms); MT Biographies/Cohen (1963) |
| Hamkins 2012 | https://arxiv.org/abs/1203.4026 (abstract) |
| Asperó & Schindler 2021; survey deposited 11 March 2026 | https://arxiv.org/abs/1906.10213 and https://ueaeprints.uea.ac.uk/id/eprint/102315/ (abstracts) |
| Woodin's change of mind; exactly one size between | Quanta, 15 July 2021 |
| Finite or infinite space | SEP Infinity §8 |

Left out: "God made the integers", "about one hundred years too soon", Wittgenstein, theology, König 1904, Archimedes' equal multitudes.

## Checks (2026-12-25, final build)

- `node scripts/build-pages.cjs --check`: "OK philosophy/reasoning/are-some-infinities-bigger: outputs match the sources"
- `node tests/models.cjs`: "7772/7772 model checks passed" (after the review)
- `node tests/browser.cjs`: "1052/1052 browser checks passed" (1280, 390, 320 px, zh and en, and reduced motion)
- canvas sweep: "PASS: 750 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text"
- canvas growth: "PASS: canvas growth (1 pages, 4 canvases, 0 bad)"
- All nine diagrams and five labs looked at by eye at 320 px, zh and en, as they open and in switched states.

Status 2026-12-25 (writer): written, built and checked in a clone; not registered, not committed, not reviewed.

Status 2026-12-25 (reviewer): READY. Built and checked in a clone of reg-repo at 71feb1f70 with `is-math-invented-or-discovered` registered beside it.
Corrected: Hilbert's "nowhere in reality" is from Münster, June 1925, not the 1924–25 course; "numbers you can name are computable" (zh) was false;
"every whole number has a last digit" (zh) was the wrong reason; the lab's reason why the missing number is no fraction; objection 2 now answers "all at once";
Dedekind's share given in full, with Noether, Cavaillès and Ferreirós; Galileo from the 1914 edition; numerosities rest on an ultrafilter, "harder to
work with" cut; "if the axioms contain no contradiction" added to the lead, the law of ch9 and the registry; repeats, ends of thirds, |P(N)| = |R| stated;
finite check and proof kept apart on the canvas of lab 5 and in the text of labs 2, 3 and 6.
Not opened: Cantor 1874 in the original, Ferreirós 1993, the 1937 letters, papers by Woodin; Hamkins and Asperó–Schindler only as abstracts.
Verified-By: Claude Code (claude-opus-5-6), independent reviewer, not the writer: both texts read in full; quotations, dates and the claims of ch8 to ch10 checked against opened sources; the labs' numbers and the thirds argument recomputed with separate code; build, model, browser and canvas checks run; figures and labs looked at at 320 px. No human expert has reviewed it.
