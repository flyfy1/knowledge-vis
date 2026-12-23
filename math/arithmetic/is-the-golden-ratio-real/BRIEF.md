# is-the-golden-ratio-real: brief

Question: sunflowers really have it; do the nautilus and the Parthenon? The page keeps three things apart: mathematics (certain),
nature (some real with a mechanism, some not), and human work (mostly later claims, a few deliberate uses).

Titles and phrases from keywords-261223/REPORT.md. zh: 黄金分割比例、斐波那契数列规律、黄金分割点. en: golden ratio, Fibonacci sequence in
nature, golden ratio symbol, golden ratio number. Place: math/arithmetic. Boundary: `sequences-series` owns sums and series;
`why-notes-sound-good-together` owns continued fractions for tuning; `real-number-line` owns √2.

## Chapters and labs

1 definition and calculation (dg-cut) · 2 irrationality, continued fraction, Hurwitz (dg-peel, dg-hug) · 3 Fibonacci (dg-beats, lab 3 add
the last two) · 4 pentagon (dg-penta) · 5 sunflowers (dg-angle, lab 5 seed head) · 6 how a plant finds the angle (lab 6 buds) · 7 nautilus
(dg-shell, lab 7 spirals) · 8 Parthenon, pyramid, paintings (dg-parth, dg-pyr, lab 8 fit a rectangle) · 9 preference, faces, navel
(dg-fech, lab 9 reader's own choice) · 10 deliberate use, search, MRI, open questions (dg-design) · 11 five checks. 6 labs, 12 diagrams (dg-band in ch11 added in review).

## Model settings that are the writer's own

- Lab 5: gap counted from seed 51; numbers of seeds. Vogel's recipe (√n, fixed turn) is published.
- Lab 6: lead-in shapes `G = G_end + (G0 − G_end)·exp(−n/τ)` with (G0, τ) = (1, 6), (0.2, 20), none; 120 buds; 720-point search then
  halving; buds beyond 40 radii dropped; softening 1e-9. The rule (1/d³, unit circle, exponential drift) is from Douady & Couder.
- **99.49° run, resolved by the reviewer:** in Douady & Couder (p. 268) an empty start at G = 0.3 settles on the (1, 3) branch and is then lowered.
  Here an empty start at 0.3 settles on the main branch (139°); it reaches (1, 3) only below about 0.21. Laid on that branch, it is steady at 0.3
  (104°) and ends at 99.49° (11, 18) when lowered. Random position errors (0.1° to 10°, 150 runs each) never moved an empty start at 0.3 onto it.
  So rule and branches agree; the basin of the empty start does not, cause unknown. `force` and `hold` in `grow` exist only for this check.
- Lab 8: temple recipe, ranges, 6 widths × 45 pairs of lines, worst-case error `r·(t/w + t/h)`. With 0.5% lines 99% of 1,000 temples
  hold a "golden" box; √2, 3:2, √3 and 2:1 do about as well.
- Lab 9: the four sets of rectangles. Not Fechner's full set, which I did not see printed in full.

## Tested against (not against itself)

Published angles 180°, about 150°, about 139°, 137.47° (13, 21), 99.49° (11, 18); a steady state found by balancing sideways forces without
simulating; Fibonacci numbers built by addition; seed gaps by the cosine rule over all pairs; L/H measured on a traced spiral.

## Sources (opened while writing unless marked)

| claim | source |
|---|---|
| ch1 symbol and Mark Barr, Gehler 1789, Zeising, Modulor, Dalí 267 × 166.7 cm, Togo, Pacioli | https://en.wikipedia.org/wiki/Golden_ratio |
| ch1 Euclid VI Def. 3; ch4 use for the pentagon | https://mathcs.clarku.edu/~djoyce/elements/bookVI/defVI3.html |
| ch2 Hurwitz, numbers equivalent to φ | https://en.wikipedia.org/wiki/Hurwitz%27s_theorem_(number_theory) |
| ch3 Virahanka, Hemachandra, Liber Abaci, Lucas; ch5 Vogel | https://en.wikipedia.org/wiki/Fibonacci_sequence |
| ch4 dodecahedron, icosahedron, Penrose tiling, quasicrystals | https://en.wikipedia.org/wiki/Golden_ratio (nobelprize.org refused the fetch) |
| ch5 golden angle | https://en.wikipedia.org/wiki/Golden_angle |
| ch5 657 sunflowers, 768 counts, 1,002 heads of ray florets | https://pmc.ncbi.nlm.nih.gov/articles/PMC4892450/ |
| ch6 drops, simulation, Hofmeister | https://pdodds.w3.uvm.edu/files/papers/others/1996/douady1996a.pdf |
| ch6 auxin | https://doi.org/10.1038/nature02081 ; https://doi.org/10.1073/pnas.0510457103 (abstracts) |
| ch6 Arabidopsis angles | https://pmc.ncbi.nlm.nih.gov/articles/PMC4339594/ |
| ch6, ch10 gerbera 45 of 56 | https://pmc.ncbi.nlm.nih.gov/articles/PMC8020676/ |
| ch7 Bartlett 2018, 65 Nautilus shells mean 1.310, range 1.261 to 1.348; 15 Allonautilus 1.356; full text read | https://doi.org/10.1007/s00004-018-0419-3 |
| ch7 history of the golden spiral claim (Gailiunas) | https://archive.bridgesmathart.org/2015/bridges2015-159.html |
| ch7 superseded: classroom page | https://www.sciencefriday.com/educational-resources/nautilus-shell-golden-ratio/ |
| ch7 crusty nautilus 1.356 | https://doi.org/10.1007/s00004-018-0419-3 (search extract only) |
| ch7 Moseley 1838 | D'Arcy Thompson, On Growth and Form, ch. XI |
| ch7 golden spiral | https://en.wikipedia.org/wiki/Golden_spiral |
| ch1, ch8, ch11 Markowsky 1992 (Ohm 1835 via Fowler; 59 ft apex via Rossiter; Gillings; 1.58 to 1.66) | http://www.jstor.org/stable/2686193 |
| ch8 Zeising's influence | https://people.math.carleton.ca/~rhfischl/PUBLICATIONS/zeising.html |
| ch5 Jean 1994, 650 species, 92% / 6% / 1.5% (second-hand) | https://www.science.smith.edu/phyllo/About/Classification.html |
| ch9 Naini 2024 (abstract) | https://doi.org/10.1186/s40902-024-00411-2 |
| ch8 Parthenon | https://en.wikipedia.org/wiki/Parthenon ; https://www.goldennumber.net/wp-content/uploads/Livio-Golden-Ratio-book-review-by-Markowsky.pdf |
| ch8 pyramid, seked, the two papyri, the 2π view | https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza ; https://en.wikipedia.org/wiki/Seked |
| ch8 Vitruvian Man, probably before Pacioli | https://en.wikipedia.org/wiki/Vitruvian_Man ; https://en.wikipedia.org/wiki/Golden_ratio |
| ch8 565 paintings | https://arxiv.org/abs/physics/9908036 |
| ch8, ch9 Fechner; review | http://www.yorku.ca/christo/papers/Green.golden.Perception-1995.pdf |
| ch9 Höge 1997 | https://doi.org/10.2190/2PNH-8TT0-EMC5-FTW5 (abstract) |
| ch9 McManus 1980 | https://pubmed.ncbi.nlm.nih.gov/7437674/ (abstract) |
| ch9 De Bartolo 2022 | https://pmc.ncbi.nlm.nih.gov/articles/PMC9787369/ |
| ch9 faces | https://pmc.ncbi.nlm.nih.gov/articles/PMC2814183/ ; https://pubmed.ncbi.nlm.nih.gov/18175168/ (abstract) |
| ch9 navel | https://www.mathstat.dal.ca/FQ/Scanned/17-4/davis-a.pdf |
| ch10 bank card | https://en.wikipedia.org/wiki/ISO/IEC_7810 |
| ch10 MRI | https://doi.org/10.1109/tmi.2006.885337 (abstract) |
| ch10 golden-section search | https://en.wikipedia.org/wiki/Golden-section_search |
| ch10 Asteroxylon | https://doi.org/10.1126/science.adg4014 (accepted manuscript); age 407 million years: https://en.wikipedia.org/wiki/Asteroxylon |
| ch10 A4 = √2 | arithmetic: folding needs r = 2/r |
| ch10 disc stacking | https://arxiv.org/abs/2407.05857 (preprint) |

No photographs or outside images. Not opened, so not relied on: Falbo 2005 and Fechner 1876 themselves.

## Reviewer: check these first (all handled, see the reviewer status below)

- ch6: the mismatch with the 0.3 → 0.01 run, and "drops … about 139° with 5 and 8 spirals".
- ch8: "does not seem to include the gable" for 13.72 m is inference; no source for the apex height is cited.
- ch8: "no records of the extreme and mean ratio in Egypt" and ch10 "no evidence the card standard used φ" are statements of what I found.
- ch9: "between 1.5 and 1.8" is marked as my own reading. Höge and McManus are known from abstracts, which give no
  numbers of participants, so the page states none.
- ch7: 1.31 comes from a classroom activity reporting Bartlett's work, not from the paper.
- Lab 8's percentages depend on my recipe; the page says so.

## Proposed edges (none written)

- is-the-golden-ratio-real > sequences-series : related (ch3)
- polygon-angles > is-the-golden-ratio-real : prerequisite (ch4)
- similarity-scaling > is-the-golden-ratio-real : prerequisite (ch4, ch7)
- real-number-line > is-the-golden-ratio-real : prerequisite (ch2, same proof method)
- is-the-golden-ratio-real > why-notes-sound-good-together : related (ch2, continued fractions)
- is-the-golden-ratio-real > how-small-choices-become-big-patterns : related (ch6, local rules)
- numbers-lie > is-the-golden-ratio-real : applies (ch8, many tries)

Pages that should link back: sequences-series, real-number-line, polygon-angles, numbers-lie, how-small-choices-become-big-patterns,
why-notes-sound-good-together. Once live: how-perspective-works (rectangles in pictures), why-probability-fools-us, how-science-decides.

## Status 2026-12-23 (writer)

Draft complete in both languages: 11 chapters, 6 labs, 11 diagrams, 68 bound numbers. Not independently reviewed, not registered.

- `node scripts/build-pages.cjs math/arithmetic/is-the-golden-ratio-real --check` → outputs match the sources (draft warning expected)
- `tests/models.cjs` → `224/224 model checks passed`
- `tests/browser.cjs --sweep` (port 18984; zh and en at 1280, 390, 320; reduced motion at en 1280, en 320, zh 390) →
  `446/446 browser checks passed`; canvas sweep `PASS: 1008 canvas states`
- Looked at on the final build: every lab at 320 px in zh and en, default and switched states; all diagrams at 390 px.
- Chapter 11 is a checklist with no diagram or lab of its own.

## Status 2026-12-23 (reviewer)

READY. Corrected: ch5 (650-species survey, off-by-one counts), ch6 (99.49° run, Arabidopsis and gerbera wording), ch7 (65 shells and their range, not
"80 shells"), ch8 (gable height sourced and drawn to scale, Egypt, dependence on the temple recipe), ch9 (McManus, Boselie added, "1.5 to 1.8" removed,
faces cut back to the abstract), ch10 (Dalí is no longer listed as his own word), ch11 (diagram 12).
Not verified: why the empty start at G = 0.3 differs from the paper; Pallett 2010 in full (38% and "white women's faces" come from the writer's reading and
news reports); Jean 1994 at first hand; Togo, the 2π view, the papyri and "7 and 8" rest on Wikipedia or the writer's reading.
Add at registration: how-perspective-works is live but not in this clone's registry, so the build rejects the link. Suggested place: end of the ch8 paragraph
on the gable, zh "照片还有[[how-perspective-works|透视]]，近处显得大。" en "Photographs also have [[how-perspective-works|perspective]], which makes near parts look larger."

Checks on the final build: `269/269 model checks passed`; `446/446 browser checks passed`; canvas sweep `PASS: 1008 canvas states`; every lab viewed at 320 px in zh and en.

Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable); independent review of sources, algebra, models, both languages and phone states
