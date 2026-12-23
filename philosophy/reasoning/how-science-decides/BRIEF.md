# BRIEF · philosophy/reasoning/how-science-decides

可证伪性是什么意思：科学和伪科学怎么区分 / What Is Falsifiability? Science vs Pseudoscience. Brief: G11 in gap-directions-261223.md; title and
search phrases from keywords-261223/REPORT.md; rules in kg-1222/WRITER.md. Written by Claude Code (claude-opus-5-6), 2026-12-23.

Question: 理论永远不能被证明，科学凭什么在两个理论之间做选择？ Answer: not by one test. Falsifiability asks a claim to say what would refute it (ch1, ch2);
a failed prediction does not say what is wrong (ch3); risky predictions earn more (ch4); fit bought with knobs earns nothing (ch5); then repetition,
independent evidence and criticism (ch8 to ch10). Philosophers have no agreed demarcation test (ch7), which does not mean "anything goes".

## For the registrar

- New category `philosophy`, subtopic `reasoning`: the same entry as how-arguments-work (see its BRIEF.md).
- Stage `senior`. `page.json` has no status; `tests/models.cjs` asserts that, so flip that check at registration.
- Two essays not registered in this clone are named in plain text, without links: why-we-believe-wrong-things (end of ch7) and how-arguments-work
  (end of ch11). Turn them into `[[...]]` when they are live: suggested `[[why-we-believe-wrong-things#ch1]]` (confirmation bias) and
  `[[how-arguments-work#ch6]]` (fallacies). `how-arguments-work#ch5` owns deduction and induction; ch2 here could link to it at "induction".
- The live plate-tectonics step 0 says Wegener could not explain convincingly what moved the continents. That agrees with ch9 here (his own forces were too
  weak), but a reader may take it as the reason for the rejection. When the back link is added there, word it so that it points to that question.
- `figures/dg-*.html` come from `tools/diagrams.cjs` (declared in page.json). `networks.js` comes from `tools/networks.cjs` (10,000 seeded groups per
  cell, about a minute). It is not declared as a generator so that a build does not rerun it.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| falsifiability > hypothesis-testing | connection | ch1, ch10: settle in advance what counts as failure |
| problem-of-induction > bayes | connection | ch2, ch4: support without proof |
| falsifiability > auxiliary-hypotheses-duhem | foundation | ch3 |
| kepler-orbits > auxiliary-hypotheses-duhem | connection | ch3: orbits that did not fit |
| auxiliary-hypotheses-duhem > paradigm-shift | foundation | ch6: when to stop repairing |
| overfitting > simplicity-model-choice | connection | ch5 |
| falsifiability > demarcation-problem | foundation | ch7 |
| randomized trial (how-we-know-what-causes-what ch2) > demarcation-problem | connection | ch7: judge a claim by its trial |
| paradigm-shift > plate-tectonics | connection | ch9 |
| statistical-power-replication > philosophy-of-science-frontier | foundation | ch10 |
| behavioural-replication-record > philosophy-of-science-frontier | connection | ch10 |
| causal-inference-frontier > philosophy-of-science-frontier | connection | ch10 |

### Pages that should link back here

- hypothesis-testing step 0 → #ch1
- bayes-updating step 2 → #ch4
- plate-tectonics step 0 → #ch9 (history of the idea)
- how-we-know-what-causes-what ch6 → #ch10
- overfitting step 1 → #ch5
- gravitational-lensing step 0 → #ch4 (1919)

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check |
|---|---|---|---|
| 1 | How much does a claim dare to say? | counts 36 results, power law | ways-per-total formula and recursion for every range; 40,000 seeded games |
| 3 | Mercury's 43″ | GR formula; pi·delta per lap; orbit-averaged pull of a ring; observed values from Duncombe 1956, not from relativity | published 42.98 / 8.62 / 3.84; Earth rules out both older ideas under two readings of the error; 4th-order integration of the orbit for all three kinds of force (within 1 to 2%); full scan of the sliders |
| 4 | Being specific | normal likelihoods; flat 0..W | numerical sum over 200,000 true values; probable error to standard deviation by simulation |
| 5 | Fit the past | least squares on ln(distance) | normal equations with pivoting; Lagrange; published Titius–Bode values |
| 8 | Network of scientists | Zollman's model, normal approximation, log-odds | 17 values read off Zollman's Fig. 2 (within 0.015, one 0.02); Rosenstock and others: gap under 2 points at 0.51, gone at 0.525; one-by-one trials with Bayes written out |

My own settings, labelled on the page: "fits" means within twice the quoted error (ch3); one unseen planet, circular orbit, 0.10 to 0.20 AU (ch3); the third, vague theory
and its limit, and 0.15″ for the blurred plates (ch4); the made-up news item (ch11). Slider values for 1919 are 0.18 and 0.44 (probable errors 0.12 and
0.30 divided by 0.6745). Data are facts from published tables; JPL elements are US government public data.

Ten diagrams: Figs. 4, 5, 8 and 10 are to scale; the rest are schematic and say so.

## Sources (claim → where read). "Extract" = search extract or abstract only

| Claim | URL |
|---|---|
| Popper: prohibition, risky predictions, corroboration, Freud and Adler, Grünbaum's objection, logic against method | https://plato.stanford.edu/entries/popper/ |
| Popper 1976 and 1977 on natural selection; not meaningless; possible in principle; astrology tested; Thagard, Laudan, lists of criteria; agreement on cases | https://plato.stanford.edu/entries/pseudo-science/ |
| Hume; critics of Popper's answer (Salmon) | https://plato.stanford.edu/entries/induction-problem/ |
| Duhem: never one hypothesis on its own; Uranus and Mercury | https://plato.stanford.edu/entries/scientific-underdetermination/ |
| Kuhn: exemplars, crisis, five standards, not relativism, critics | https://plato.stanford.edu/entries/thomas-kuhn/ |
| Lakatos: hard core, belt, progressive, degenerating, comebacks | https://plato.stanford.edu/entries/lakatos/ |
| Simplicity: Popper, Jeffreys, Sober, penalties | https://plato.stanford.edu/entries/simplicity/ |
| Copernicus's system more complex than Ptolemy's; equant | https://plato.stanford.edu/entries/copernicus/ |
| Black swans: Juvenal, 1697; 1636 (Antonie Caen) stands in one article only, and other articles there say 1697, so the page says "one account" | https://en.wikipedia.org/wiki/Black_swan_theory ; https://en.wikipedia.org/wiki/Willem_de_Vlamingh |
| Neptune: predicted 36.15 and 37.25, real 30.11; Bode's rule used; "happy accident"; not only luck | https://arxiv.org/pdf/1610.06424 ; https://aip.brightspotcdn.com/PTO.v64.i12.46_1.online.pdf |
| Neptune: under an hour, under 1 degree; gravity changing with distance considered | https://en.wikipedia.org/wiki/Discovery_of_Neptune |
| Mercury: 38″ (1859), 43″ (1882), ring of small bodies, Vulcan, eclipse searches, Hall's power, Moon (it says "almost at once"; left out, since Newcomb took the idea up in 1895) | https://articles.adsabs.harvard.edu/pdf/2016AntAs..10....2S |
| Observed extra precession 43.11 ± 0.45, 8.4 ± 4.8, 5.0 ± 1.2 (Duncombe 1956; the paper could not be opened) | https://arxiv.org/pdf/1106.1568, Table 2 |
| Radar: Mercury's excess known to about 0.1% | https://arxiv.org/pdf/gr-qc/0510072, section 3.5 |
| What is left of planetary precession beyond GR (Table 4) | https://arxiv.org/pdf/1306.3043 |
| Orbits | https://ssd.jpl.nasa.gov/planets/approx_pos.html |
| GR 42.98″ per century | https://www.nature.com/articles/320039a0 (abstract); 43.03, 8.63 and 3.84 for Mercury, Venus and Earth in https://arxiv.org/pdf/astro-ph/0501319, Table III; value also at https://jbwhit.github.io/discoverneptune/leverrier-mercury.html |
| 1919: 1.98 ± 0.12, 1.61 ± 0.30 (probable errors), 0.93, reasons for low weight | https://w.astro.berkeley.edu/~kalas/labs/documents/dyson1920.pdf |
| 1919: alternative 1.52, mirror heated by the Sun | the 1920 report, section on the astrographic plates; https://arxiv.org/pdf/0709.0685 |
| 1919: Earman and Glymour's objection (as quoted), its rebuttal, combined 1.90 ± 0.16 with all three sets | https://arxiv.org/pdf/2010.13744 |
| 1919: who decided, Dyson's scepticism, 1979 re-measurement, what it did and did not show, 1922 | https://aip.brightspotcdn.com/PTO.v62.i3.37_1.online.pdf ; https://arxiv.org/pdf/0709.0685 |
| Titius–Bode | https://en.wikipedia.org/wiki/Titius%E2%80%93Bode_law |
| Astrology experiment, 1985 | https://muller.lbl.gov/papers/Astrology-Carlson.pdf (scan; first and last pages read: design and result). Ertel's 2009 reanalysis (abstract, https://journalofscientificexploration.org/index.php/jse/article/view/99) reports matching slightly above chance (p = .054 and .04), calls it insufficient to confirm astrology, and calls Carlson's verdict untenable |
| Homeopathy, 57 reviews, 176 studies | https://mail.peterbowditch.com/writing/ausscience/ausscience1505_homeo_nhmrc_st.pdf (copy of NHMRC statement CAM02); objection: https://www.cbc.ca/lite/story/1.2990277 |
| Artemisinin's origin | https://www.nobelprize.org/prizes/medicine/2015/press-release/ |
| Artesunate 15% against quinine 22% in Asia | https://spiral.imperial.ac.uk/server/api/core/bitstreams/b867adff-d87b-49e1-859a-63dd913b352e/content (AQUAMAT, 8.5% against 10.9%); SEAQUAMAT abstract read through Europe PMC, PMID 16125588: 107 of 730 against 164 of 731, Bangladesh, India, Indonesia, Myanmar |
| Zollman 2007 | *Philosophy of Science* 74 (author's PDF, Fig. 2) |
| Limits of the network result: few scientists, small batches, small difference; inertia reverses it (Frey and Šešelja 2020) | https://plato.stanford.edu/entries/agent-modeling-philscience/, section 4.2.1 |
| Popper: stray basic statements, reproducible effect (LSD p. 66) | quoted in https://en.wikipedia.org/wiki/The_Logic_of_Scientific_Discovery ; SEP agrees on the substance |
| Rosenstock, Bruner, O'Connor 2017 | https://cailinoconnor.com/wp-content/uploads/2015/03/In_Epistemic_Networks_Is_Less_Really_Mor-FINAL-VERSION.pdf |
| Drift: mechanism story false, American resistance, land bridges, stripes | https://mantleplumes.awh.durham.ac.uk/WebDocuments/Oreskes2002.pdf |
| Wegener 1912, Holmes 1931 | https://en.wikipedia.org/wiki/Continental_drift |
| Greenland measurements | https://doi.org/10.1017/S0032247400038559 ; https://egu.eu/1YLVFK/ |
| Morley rejected; stripes | https://www.lindahall.org/about/news/scientist-of-the-day/drummond-matthews/ |
| Symmetry far from the ridge, 1966 | https://doi.org/10.1126/science.154.3753.1164 (abstract: 500 km is the span over which constant spreading was assumed) ; https://eos.org/features/meeting-gave-birth-idea-global-tectonics |
| 100 studies, 270 researchers, 97% to 36%, criticism and reply | https://plato.stanford.edu/entries/scientific-reproducibility/ ; figures as on how-we-know-what-causes-what ch6 |
| SCORE; retraction of 2024 | as on how-we-know-what-causes-what ch7 |
| Ellis and Silk; Carroll; Dawid; Bayesians | https://www.nature.com/news/scientific-method-defend-the-integrity-of-physics-1.16535 ; https://www.quantamagazine.org/physicists-and-philosophers-debate-the-boundaries-of-science-20151216/ |
| AI Scientist | https://sakana.ai/ai-scientist-nature/ ; doi 10.1038/s41586-026-10265-5 |

The unseen planet's mass: the page gives 0.15 Earth masses at 0.15 AU, while the table at jbwhit.github.io gives 0.24. That table is the leading-order formula
(3/4)n(m/M)(s/a)². The page uses the full ring average with Mercury's eccentricity, and the test confirms it by integrating the orbit. For Le Verrier's case
(38″, 0.17 AU) the page's model gives about 0.09 Earth masses. Sheehan and Misch say "similar to Mercury" (today 0.055), so the same order.

Myths corrected: Neptune's orbit as predicted; 43″ in 1859; "Eddington threw out the bad data" and also "1919 proved Einstein"; Copernicus
as the simpler system; "no mechanism" as the reason drift was rejected. Sources differ on the last point, and the page gives both sides (Jeffreys was right
about Wegener's own forces).

Gingerich on epicycles could be read only in extracts, so the page claims just what the SEP says.

Left out: Popper on Marxism, and creationism and climate denial, which are standard examples in the literature (task: no religion, no party disputes);
Einstein's 1911 value; the Venus and Earth figures in Weinberg's textbook (found only second-hand); how often real fields behave like the network model (unknown).

## Checks (final build, 2026-12-23)

- `build-pages.cjs --check`: `OK philosophy/reasoning/how-science-decides: outputs match the sources` (one expected warning: draft not registered)
- `tests/models.cjs`: `201/201 model checks passed`
- `tests/browser.cjs` (zh and en at 1280, 390, 320; reduced motion at 390): `284/284 browser checks passed`
- Canvas sweep: `PASS: 984 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Status 2026-12-23 (writer): written, built and checked; not reviewed, not registered, not committed.

Status 2026-12-23 (reviewer): READY. Corrected in both languages:
- ch3 lab: "observed" was relativity plus a residual. It now shows Duncombe's 1956 values with their errors, and "fits" means within twice the error. The
  claim that both older ideas also fail for Venus was wrong on independent data: Venus cannot decide, Earth does. The hidden planet's mass (0.153 at 0.15 AU;
  0.237 at leading order) was recomputed with a separate script and stands.
- Popper: his wording on stray and reproducible counterexamples; his reply on astrology (supporters must accept falsification) added to the opening and ch7;
  "natural selection" was "Darwinism" in the 1976 sentence; "too strict" now rests on existence claims, which agrees with ch1.
- ch4: the 1.52 result, Earman and Glymour's objection and its rebuttal added; the mirror, not the lens, was heated; the 0.15 is scatter only.
- ch2: the 1636 sighting is given as one account. ch3: "almost at once" dropped for the Moon. ch7: the 2005 trial cited directly, the 2010 one added,
  Ertel's reanalysis added. ch8: limits of the network result widened; the review example, which repeated how-arguments-work ch5, replaced.
  Links: gravitational lensing now goes to step 0 (bending) and hypothesis testing to step 2 (the 0.05 rule); names of other essays now match their titles.
  ch9: Greenland figures, isthmian links, no fixed 500 km. ch10: three papers were submitted, one passed, and the workshop took about 70%.
Not verified: Duncombe 1956 itself and what kind of error it quotes (the hidden planet misses Earth by 3.3 quoted errors; if they are probable errors, by 2.2 standard errors, and one inside 0.10 AU would come close to passing); Earman and Glymour 1980
except as quoted; Popper's books except as quoted; the 1636 swan sighting beyond Wikipedia; the NHMRC statement except in the copy listed above (57 reviews and 176 studies confirmed there); whether NHMRC's 2024 update changes anything.

Verified-By: Claude Code (claude-opus-5-6), separate review session: prose, sources, models, browser tests and canvas sweep; no human expert

## Status 2026-12-23 (registrar)

Registered as philosophy/reasoning, stage senior. All 12 proposed edges added. Mentions made links in both languages: why-we-believe-wrong-things#ch1
(end of ch7), how-arguments-work#ch6 (end of ch11) and #ch5 ("induction" in ch2), how-we-know-what-causes-what (sources). Search names added:
归纳, 归纳法, "induction", "inductive reasoning" on problem-of-induction; 科学方法 and "scientific method" on demarcation-problem.
Back-links added on hypothesis-testing (step 0), bayes-updating (step 2), how-we-know-what-causes-what (ch6), overfitting (step 1),
gravitational-lensing (step 0) and plate-tectonics (question 1, which mentions Wegener, instead of step 0). The last one says that the missing driving force
is often given as the reason why drift had to wait, and that the story is not that simple.
