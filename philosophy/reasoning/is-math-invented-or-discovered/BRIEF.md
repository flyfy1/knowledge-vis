# BRIEF · philosophy/reasoning/is-math-invented-or-discovered

数学是发明的还是发现的？ / Is Math Invented or Discovered? Brief: number 11 in kg-1222/round-5/BRIEFS-01-12.md.
Written by Claude Code (claude-opus-5-6), 2026-12-24.

Question: 规则是我们选的，结果为什么不能选？ Answer: notation, definitions and axioms are chosen; what follows from them is not; whether
mathematical objects exist anyway is open. The page does not settle that. It gives five positions, each with its best argument and its debt.

Chapters: 1 four questions in one · 2 what people made up (notation) · 3 freedom left after choosing rules · 4 triangles in three geometries ·
5 neither provable nor refutable · 6 why strangers find the same math · 7 five positions · 8 how we could know about numbers · 9 why it works ·
10 when it does not fit · 11 computer proofs and what is open · 12 an answer that holds up.

Changed from brief 11: its curve-fitting lab is already in `how-science-decides#ch5`, so ch10 uses Kepler's nested solids (used on no other page);
notation has its own short chapter so that it is not taken for mathematics; independence has its own chapter and lab. "Made for nothing" is checked
case by case: Riemann's lecture was about physical space, so the page says so.

## For the registrar

- Category `philosophy` and subtopic `reasoning` exist. Stage `senior`. `page.json` has no status.
- `figures/dg-*.html` come from `tools/diagrams.cjs`, `figures/ch*-model.html` from `tools/labs.cjs`.
- Built in a clone of reg-repo main at 0c00a736. #ch11 links to `are-we-living-in-a-simulation#ch9`, so this page needs release 27 or later.
- `why-you-cannot-divide-by-zero` is not in that clone (release 28). Once it is registered, add a link from #ch3 (last paragraph before the
  limit) to its ch10 (make your own rule for minus times minus).
- From the links in brief 11, `euclidean-algorithm` and `regression-correlation` were left out: no passage here needs them. `is-the-golden-ratio-real`,
  `solid-geometry`, `place-value`, `why-achilles-catches-the-tortoise` and `how-gravity-bends-time` (#ch6 holds `spacetime-curvature`) are linked.
- No link to any of the six held pages. No concept id or alias below was taken in that clone.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| axioms-choice-consequence > spherical-triangle-excess | foundation | ch3, ch4: one axiom changed, all triangles change |
| polygon-angles > spherical-triangle-excess | foundation | ch4: the school proof uses the parallel axiom |
| spherical-triangle-excess > spacetime-curvature | connection | ch4, ch9: angle sums show curvature |
| axioms-choice-consequence > independent-statement | foundation | ch5 |
| Gödel section of what-computers-cannot-compute (#ch9) > independent-statement | connection | ch5 |
| place-value > axioms-choice-consequence | connection | ch2, ch3: notation chosen, divisibility not |
| mathematical-platonism > access-problem-mathematics | foundation | ch7, ch8 |
| conic-sections > effectiveness-of-mathematics | connection | ch9 |
| effectiveness-of-mathematics > philosophy-of-math-frontier | connection | ch9, ch11 |
| access-problem-mathematics > philosophy-of-math-frontier | foundation | ch11 |

### Pages that should link back here

- polygon-angles #step6 (proof by the parallel line) → #ch4
- how-gravity-bends-time ch6 (walkers on a sphere) → #ch4
- what-computers-cannot-compute ch9 (Gödel) → #ch5
- how-arguments-work ch10 (Lean) → #ch11
- how-science-decides ch5 (fitting the past) → #ch10
- kepler-orbits #step3 → #ch10

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check |
|---|---|---|---|
| 3 | You set the rules, the rules fill the table | list every table | published counts (OEIS A000315, A057771, A000001); all five-sign tables rebuilt from a clock |
| 4 | One triangle, three geometries | cosine formulas, area from the excess | angles from tangent vectors, area by numerical integration |
| 5 | Five small worlds | incidence lists of 3, 4, 5, 7 and 9 points | parallels recounted from sets for every pair; every pair of points covered once |
| 6 | Two roads that share no step | doubling and alternating sum | n·sin(π/n); published values for 96 and 192 sides |
| 8 | Five statements | all true/false cases | the contradiction written as one rule, compared for all 32 selections |
| 10 | Kepler's solids | sphere ratios, 30 orders, 2,000 invented systems | ratios from corner coordinates; 20,000 systems |

Limits beside each lab. Invented data: the five-sign code, the "invented planets" (evenly spread on a ratio scale, first and last as in reality).

## Sources (claim → where read)

SEP = Stanford Encyclopedia of Philosophy, MT = MacTutor (mathshistory.st-andrews.ac.uk). All opened in 2026-12.

| Claim | Source |
|---|---|
| Three claims of platonism; Benacerraf 1965 p. 291 "are not objects at all"; Field's version of the access problem; full-blooded platonism | SEP, https://plato.stanford.edu/entries/platonism-mathematics/ |
| Structuralism, Hellman | SEP, https://plato.stanford.edu/entries/structuralism-mathematics/ |
| Game formalism, Hilbert, Frege 1903 §91 (quoted there) | SEP, https://plato.stanford.edu/entries/formalism-mathematics/ |
| Brouwer | SEP, https://plato.stanford.edu/entries/intuitionism/ |
| Fictionalism; "might just be the least crazy view out there"; Malament on quantum mechanics; inconclusive | SEP, https://plato.stanford.edu/entries/fictionalism-mathematics/ |
| Quine–Putnam (a reconstruction), "intellectual dishonesty" (Putnam 1979b p. 347, quoted there), Field, Maddy, Sober | SEP, https://plato.stanford.edu/entries/mathphil-indis/ |
| Causal theory of knowledge has few supporters | SEP, https://plato.stanford.edu/entries/philosophy-mathematics/ |
| Benacerraf 1973, two demands (quoted there; paper NOT read) | https://iep.utm.edu/benacerraf-problem-of-mathematical-truth-and-knowledge/ |
| Hardy 1940 | https://archive.org/stream/hardy_annotated/hardy_annotated_djvu.txt |
| Wigner 1960; Newton 4%; Born and matrices | https://www.maths.ed.ac.uk/~v1ranick/papers/wigner.pdf |
| Hamming 1980 | https://math.dartmouth.edu/~matc/MathDrama/reading/Hamming.html |
| Riemann 1854, tr. Clifford | https://www.emis.de/classics/Riemann/WKCGeom.pdf |
| Gödel's theorems and what they do not show | SEP (rev. October 2025), https://plato.stanford.edu/entries/goedel-incompleteness/ |
| Continuum hypothesis, pluralists and non-pluralists | SEP, https://plato.stanford.edu/entries/continuum-hypothesis/ |
| Attempts on the fifth postulate; Gauss, Bolyai, Lobachevsky; defect proportional to area; relative consistency | MT HistTopics/Non-Euclidean_geometry, Biographies/Bolyai (letter of 1823, letter of Gauss 1824), Lobachevsky, Beltrami, Khayyam, Saccheri; SEP, https://plato.stanford.edu/entries/geometry-19th/ |
| Euclid's postulate 5 | https://mathcs.clarku.edu/~djoyce/elements/bookI/post5.html |
| Rods, Maya (360), Babylonian, khipu | MT HistTopics/Chinese_numerals, Mayan_mathematics, Babylonian_numerals, Inca_mathematics |
| al-Karaji, Yang Hui and Jia Xian, Pascal; Seki 1683 and Leibniz | MT Biographies/Al-Karaji, Yang_Hui, Pascal, Seki |
| Seki, second source | National Diet Library of Japan, https://www.ndl.go.jp/math/e/s1/2.html |
| Maya bars, dots and zero, second source | S. G. Morley 1915, https://www.gutenberg.org/ebooks/43491 |
| YBC 7289; altars | MT HistTopics/Babylonian_Pythagoras, Indian_sulbasutras |
| Liu Hui 263, 96 sides; Madhava, corrections, Yuktibhasa about 1550; Gregory | MT Biographies/Liu_Hui, Madhava; HistTopics/Pi_through_the_ages |
| Did Kerala results reach Europe? | MT Projects/Pearce/chapter-19 (possible, no direct manuscripts); https://science.thewire.in/?p=279705 (null result of a search of Jesuit papers) |
| Menaechmus, Apollonius (sundial), Bombelli 1572, Cayley 1858, Grossmann | MT Biographies/Menaechmus, Apollonius, Bombelli; HistTopics/Matrices_and_determinants, General_relativity |
| Radon 1917 and Cormack | https://www.nobelprize.org/uploads/2018/06/cormack-lecture.pdf |
| Kepler 1596, five solids, Tycho, third law, solids kept | MT Biographies/Kepler; https://plato.stanford.edu/entries/kepler/ |
| Planet distances | https://nssdc.gsfc.nasa.gov/planetary/factsheet/ |
| Vortex atoms 1867; Tait's knots | https://zapatopi.net/kelvin/papers/on_vortex_atoms.html; MT HistTopics/Knots_and_physics |
| Four colour theorem: 1976, 1200 hours, first worries, independent checks | MT HistTopics/The_four_colour_theorem |
| Riemann hypothesis proof, joint statement 21 November 2026 | https://leanprover-community.github.io/blog/posts/riemann-hypothesis/ |
| Buzzard, Sutherland, Margalit; Alpöge at Anthropic (2 December 2026) | https://spectrum.ieee.org/riemann-ai-proof |
| Clay statement 23 December 2026; rules | https://www.claymath.org/news/millennium-prize-problems-update-2/; https://www.claymath.org/millennium-problems/rules/ |

Not opened, so not quoted: Benacerraf's two papers, Field 1980, Putnam, Frege in the original; Galileo, Kronecker, Einstein, Hilbert's sayings.
Left out for lack of a good source: West African number systems, Egyptian fractions. Cut by the reviewer: the Birch and
Swinnerton-Dyer release, the 58-step preprint, the Erdős problems and Charton, because the question of the page does not need them.

The 16 English quotations left on the page were matched again by the reviewer against the opened texts.

## Checks (final build, on reg-repo main 0c00a736)

- `built philosophy/reasoning/is-math-invented-or-discovered: 467 keys/lang, 12 chapters, 14 refs, 0 backlinking pages, 7 related, 15 bound numbers`
- `OK philosophy/reasoning/is-math-invented-or-discovered: outputs match the sources`
- `1488/1488 model checks passed` (tests/models.cjs)
- `892/892 browser checks passed` (tests/browser.cjs)
- `PASS: 341 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- All 10 diagrams and 6 labs looked at by the writer at 320 px, zh and en, in the switched states of the browser test.

Status 2026-12-24 (writer): complete in both languages; not registered, not reviewed.

Status 2026-12-24 (reviewer): READY. Changed: ch11 rebuilt around "checked is not understood", from the four colour theorem (1976) to the
Riemann hypothesis, dated and only as far as the Lean statement, IEEE Spectrum and the Clay Institute go; the 58-step preprint, Birch and
Swinnerton-Dyer, the Erdős problems and Charton cut. "Axioms are chosen" no longer settles the question (lead, ch1, ch5, ch11, ch12). Gödel in
Rosser's 1936 form, said so. Ch8: intuitionists moved to "within our reach", structuralists split, the grouping marked as the page's own, the
first statement made general so that the contradiction is strict. Strengths added for formalism, intuitionism, fictionalism. Seki and Leibniz by
their documents, without ranking; Yuktibhasa "sixteenth century" (sources give about 1530 and 1550); complex numbers used in electrical work before quantum theory.
Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable), independent reviewer, not the writer: both texts read in full; news, quotations and main dates checked against opened sources; every lab's numbers recomputed with separate code; build, model, browser and canvas checks run; figures and labs looked at at 320 px. No human expert has reviewed it.
