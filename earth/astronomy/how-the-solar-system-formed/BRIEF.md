# BRIEF · earth/astronomy/how-the-solar-system-formed

太阳系是怎么形成的：从一团气体到八颗行星 / How Did the Solar System Form? From Gas Cloud to Planets.
Brief: G2 in gap-directions-261223.md, rules in kg-1222/WRITER.md. Written by Claude Code (claude-opus-5-6), 2026-12-24.

Question: 一团乱转的气体和尘埃，怎么变成了几乎排在同一个平面上的八颗行星？ Answer: collapse, spin-up and a disc; what could freeze
where decided which planets grew where; collisions, migration and luck did the rest.
`how-stars-live-and-die` keeps the collapse condition and the Sun's life; `kepler-orbits` keeps orbits and transits;
`how-a-reactor-stays-critical` keeps the half-life. This page links to them.

## For the registrar

- Category `earth`, subtopic `astronomy`, stage `senior`. `page.json` has no status; `tests/models.cjs` asserts that, flip it at registration.
- 6 concepts plus the frontier. Ids, aliases and edge end points checked against both site-registry.json files (this clone and reg-repo), both atlas/graph/aliases.json and every draft REGISTRY.json: no collision. "Radiometric dating" and "uranium-lead dating" stay with the draft how-rocks-form (concept radiometric-dating-uranium-lead); link ch8 to it, and it to #ch8, once both are live.
- Two plain links wait for their pages: `../how-stars-live-and-die/#ch1` (ch2) and `../what-causes-tides/#ch9` (ch7). Turn them into `[[...]]` once live here.
- `seismic-waves#step3` is right for this clone; the step numbers in reg-repo may differ, so check it at registration.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| kepler-orbits > nebular-hypothesis-disc | foundation | ch2: angular momentum |
| gravity-orbits > nebular-hypothesis-disc | foundation | ch2: collapse and circling |
| hydrostatic-equilibrium-star > nebular-hypothesis-disc | connection | ch2: the same cloud, seen from the star's side |
| planetary-energy-balance > snow-line-condensation | foundation | ch3: temperature from sunlight |
| particles-states > snow-line-condensation | connection | ch3: freezing without a liquid |
| kepler-orbits > planetesimal-accretion | foundation | ch4: the rock's speed against the gas |
| momentum-collision > planetesimal-accretion | application | ch5: mergers |
| chaos-threebody > planetesimal-accretion | connection | ch5: why the outcome is luck |
| nebular-hypothesis-disc > snow-line-condensation | foundation | ch3 |
| snow-line-condensation > planetesimal-accretion | foundation | ch3 to ch6: twice the solids |
| resonance > planetary-migration | foundation | ch6: Neptune and Pluto |
| planetesimal-accretion > giant-impact-moon | foundation | ch7: the last big collision |
| radioactive-decay-half-life > meteorite-age-solar-system | foundation | ch8 |
| meteorite-age-solar-system > plate-tectonics | connection | ch11: why the Earth keeps no first rocks |
| nebular-hypothesis-disc > planet-formation-frontier | application | ch10 |

### Pages that should link back here

- how-stars-live-and-die ch1 (disc in its Fig. 1) → #ch2
- kepler-orbits step 1 (equal areas) → #ch2; step 5 (transits) → #ch10
- how-a-reactor-stays-critical ch1 (half-life) → #ch8
- resonance step 2 → #ch6
- seasons-orbit (where it says the Moon probably formed from debris) and what-causes-tides ch9 → #ch7

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | External check |
|---|---|---|---|
| 2 | Let a turning cloud collapse | uniform cold spheroid, exact equations for two half-axes | textbook free-fall time and curve; total energy; pull of a spheroid by summing random mass points; circular orbit of the edge gas |
| 3 | Where is the snow line? | sunlight + viscous heating, α = 0.01, κ = 3 cm²/g (**own settings**) | 278 K by hand; 255 K with 30% reflected; 2.7 au (Martin & Livio). V883 Ori comes out at 38 au against an estimated 80 (range 42 to 100): explained in the text, and no other number uses it. 170 K is a choice: 145 to 182 K gives 3.7 to 2.3 au; the early 5.5 au runs from 3 to 11 with α and κ |
| 4 | Which rock is in most danger? | Epstein/Stokes drag, Hayashi nebula, NSH crowding; solids 2 g/cm³ (**own setting**) | full equations of motion with drag; about 60 m/s peak (Armitage) |
| 5 | Build it ten times | after Laskar 2000: neighbours share the angular momentum deficit, merge with momentum conserved | mass and angular momentum; Kokubo & Genda 2010: n 3–4, 1.18 ± 0.23 and 0.72 ± 0.20 Earths. The disturbance (0.19) is **fitted** to n, said so in the text. Out of sample: Kokubo, Kominami & Ida 2006 at 0.3 and 3 times the material (n and M1 within about one sigma; M2 too big, orbits too round, admitted in the text). Of 100 runs, 94 to 100 end fully quiet across the slider range; the rest stop at the step limit |
| 6 | How far did Neptune travel? | Malhotra's adiabatic formula | her 25 and 33 au; direct integration of Sun, moving Neptune and a massless Pluto |
| 8 | Repeat Patterson | Pb–Pb isochron | his 4.55 ± 0.07 with his constants; half-lives read from the live page's models.js; rocks grown step by step |

Ten diagrams (tools/diagrams.cjs). Figs. 1, 2, 4, 7 and 9 have real scales; the rest are marked schematic (Fig. 10 right roughly to scale).

## Sources (claim → value → where it was read)

"full" = the paper itself was read; "abs" = abstract only.

| Claim | Value | URL |
|---|---|---|
| Planet tilts, densities, masses, distances | tables in models.js | https://nssdc.gsfc.nasa.gov/planetary/factsheet/ |
| Sun: mass, moment of inertia, rotation | 1.9884e30 kg, 0.070, 609.12 h | https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html |
| Kant 1755, Laplace 1796 | dates | https://en.wikipedia.org/wiki/Nebular_hypothesis |
| Overall sequence; ~10 Earth-mass cores capture gas | | https://openstax.org/books/astronomy-2e/pages/14-3-formation-of-the-solar-system |
| Core size 0.1 pc; sticking 1 and 10 m/s; drift peak 60 m/s; minimum-mass nebula | | https://arxiv.org/abs/astro-ph/0701485 (full) |
| Spin of cores: a few per cent, some far less | 0.039 mean; 0.0004–0.094 | https://arxiv.org/abs/1908.04367, https://arxiv.org/abs/2004.14643 (abs) |
| Young discs <10 to several hundred au; magnetic braking | | https://arxiv.org/abs/2408.12101 (abs) |
| Condensation temperatures (10⁻⁴ bar) and mass shares | corundum 1677, hibonite 1659 (the text's "about 1650 K"), Fe 1357, forsterite 1354, ice 182 K; rock .489%, H₂O .571%, CH₄ .330%, NH₃ .097% | https://www.ucolick.org/~woosley/ay220-19/papers/lodders03.pdf (full) |
| Snow line 2.7 au, 145–170 K; later inside 1 au | text uses 170 K | https://arxiv.org/abs/1207.4284 (full) |
| Jupiter's core blocks icy pebbles | | https://arxiv.org/abs/1511.06556 (abs) |
| V883 Ori snow line, luminosity | about 80 au from the water column density, roughly 200 Suns | https://doi.org/10.1038/s41586-022-05676-z (read in part) |
| V883 Ori, other estimates and why the simple model falls short | 42 au (Cieza); about 100 au (Leemker); past peak near 4,000 Suns, refreezing 100 to 1,000 yr, luminosities 218 to 647 (Wang); friction heating (Alarcón) | https://arxiv.org/abs/1607.03757, https://arxiv.org/abs/2011.12319 (abs), https://arxiv.org/abs/2510.27468 (read in part), https://arxiv.org/abs/2311.17195 (abs) |
| Sticking of ice: 9.6 m/s, or no better than rock when very cold | | https://arxiv.org/abs/1410.7199 (search extract of the abstract), https://arxiv.org/abs/1902.08503 (abs) |
| Radial drift; bouncing | | https://doi.org/10.1093/mnras/180.2.57, https://arxiv.org/abs/1609.00501 (abs) |
| Streaming instability; large clumps | | https://arxiv.org/abs/astro-ph/0409263, https://doi.org/10.1038/nature06086 (abs) |
| Arrokoth; prograde pairs 80% | | https://arxiv.org/abs/2003.05576, https://arxiv.org/abs/1906.11344 (abs) |
| Rocky planet assembly, 50 runs | n, M1, M2 | https://arxiv.org/abs/1003.4384 (full) |
| Rocky planets with 0.3 to 10 times the material | Tables 2 and 3, eq. 4 | https://doi.org/10.1086/501448 (full) |
| AMD merger idea | | https://doi.org/10.1103/PhysRevLett.84.3240 (abs) |
| Mars half grown in 1.8 Myr | | https://doi.org/10.1038/nature10077 (abs) |
| Mars too big in simulations; migration ideas | | https://arxiv.org/abs/1812.01033 (read in part), https://arxiv.org/abs/1201.5177 (abs) |
| Disc lifetimes 3 and 6 Myr | | https://arxiv.org/abs/astro-ph/0104347 (abs) |
| Pebble isolation 20 Earths | | https://arxiv.org/abs/1408.6087 (abs) |
| Jupiter's age from two meteorite families | 20 Earths in <1 Myr | https://doi.org/10.1073/pnas.1704461114 (abs) |
| Dilute core | 7–25 Earths | https://arxiv.org/abs/1707.01997 (abs) |
| Neptune and Pluto | 25 and 33 au, 5 au lower limit | https://arxiv.org/abs/astro-ph/9504036 (full) |
| Nice model; LHB; Grand Tack | 1.5 au | https://doi.org/10.1038/nature03539, https://doi.org/10.1038/nature03676, https://arxiv.org/abs/1201.5177 (abs) |
| Doubts about the LHB; early move | <100 Myr | https://doi.org/10.1073/pnas.1611535113, https://doi.org/10.1007/s11084-017-9536-3, https://arxiv.org/abs/1809.04007 (abs) |
| Moon core 240 + 90 km; density | | https://science.nasa.gov/moon/facts/ |
| Impact variants | | https://doi.org/10.1038/35089010, https://doi.org/10.1126/science.1226073, https://doi.org/10.1126/science.1225542, https://arxiv.org/abs/1903.02525, https://arxiv.org/abs/2210.01814 (abs) |
| Oxygen difference 12 ± 3 ppm; Theia from inside | | https://doi.org/10.1126/science.1251117, https://doi.org/10.1126/science.ado0623 (abs) |
| Moon's age 4.51; 4.35 and remelting | | https://doi.org/10.1126/sciadv.1602365, https://doi.org/10.1038/s41586-024-08231-0 (abs) |
| Lead ratios, constants, 4.55 ± 0.07 | five meteorites | https://meteorites.asu.edu/wp-content/uploads/Patterson1956.pdf (full) |
| CAIs 4567.30 ± 0.16 Myr, chondrules; earlier zero | | https://doi.org/10.1126/science.1226919, https://arxiv.org/abs/2212.00390 (abs) |
| Asteroid belt < Moon's mass; Kuiper belt | | https://science.nasa.gov/solar-system/asteroids/facts/, https://science.nasa.gov/solar-system/kuiper-belt/facts/ |
| Counts: 1,603,559 asteroids, 4,099 comets | 2026-12-24 | https://ssd-api.jpl.nasa.gov/sbdb_query.api?info=count (the Minor Planet Center refused the request, 403) |
| Ryugu: 5.424 ± 0.217 g, December 2020 | read | https://curation.isas.jaxa.jp/en/sample-curation/ryugu/ |
| Ryugu | CI-like, close to the Sun | https://doi.org/10.1126/science.abn7850 (abs) |
| Bennu 121.6 g; brine salts; 14 amino acids, five bases; sugars | | https://arxiv.org/abs/2611.33214, https://doi.org/10.1038/s41586-024-08495-6, https://doi.org/10.1038/s41550-024-02472-9 (abs), https://www.nasa.gov/missions/osiris-rex/sugars-gum-stardust-found-in-nasas-asteroid-bennu-samples/ |
| Comets again: 67P reanalysed; 12P 1.71 ± 0.44e-4 | near sea water | https://doi.org/10.1126/sciadv.adp2191, https://arxiv.org/abs/2508.05925 (abs) |
| Water: 67P, carbonaceous, enstatite, hydrogen + magma | 5.3e-4 | https://doi.org/10.1126/science.1261952, https://doi.org/10.1126/science.1223474, https://doi.org/10.1126/science.aba1948, https://arxiv.org/abs/2304.07845 (abs) |
| Exoplanets 6,488 | 2026-12-24 | https://exoplanetarchive.ipac.caltech.edu/docs/counts_detail.html |
| 51 Peg b, 1995, about half Jupiter's mass, 4.2 days | | https://science.nasa.gov/exoplanet-catalog/51-pegasi-b/ (discovery paper: title only, https://doi.org/10.1038/378355a0) |
| Rubin's ten-year survey began 29/30 June 2026 | read | https://www.cmu.edu/physics/news-events/2026/0630_rubin-lsst-officially-begins.html |
| Hot Jupiters: origin not agreed | | https://arxiv.org/abs/1801.06117 (abs) |
| 30 ± 3% of Sun-like stars, 3 planets each | P < 400 d | https://arxiv.org/abs/1802.09526 (abs) |
| HL Tau; DSHARP 20 discs | | https://arxiv.org/abs/1503.02649, https://arxiv.org/abs/1812.04040 (abs) |
| PDS 70 b; water in its inner disc, 54 au gap | | https://arxiv.org/abs/1806.11568, https://doi.org/10.1038/s41586-023-06317-9 (abs) |
| WISPIT 2b, 5.3 ± 1.0 Jupiters | | https://arxiv.org/abs/2508.19046 (abs) |
| HOPS-315 | | https://doi.org/10.1038/s41586-025-09163-z (abs) |
| Clustering 2.7σ down to 1.9σ | preprint, April 2026 | https://arxiv.org/abs/2604.25990 (abs) |
| Planet Nine 6.2 Earths, 380 au; 2023 KQ14 | hypothesis | https://arxiv.org/abs/2108.09868 (abs), https://www.eurekalert.org/news-releases/1091206 |

Left out because it could not be supported: a "detection" of Planet Nine reported by one news site.
Uranus's 98° and Venus's reverse spin are in the NASA table.

## Status 2026-12-24 (writer)

Final build checked: build and `--check`, model tests, browser test (zh and en at 1280, 390 and 320 px; reduced motion at 390 in both) and the canvas sweep in both
languages. Every lab and diagram was looked at at 320 px. Not registered, nothing committed. Open: independent review; the two waiting links above.

## Status 2026-12-24 (reviewer)

Independent review by a separate session (same model as the writer; did not write the page). Verdict: READY for registration. Final build: build and
`--check` OK; models 197/197; browser 268/268 (zh and en at 1280, 390, 320; reduced motion at 390); canvas sweep PASS, 912 states. All labs looked at at 320 px in both languages on this build. All six labs recomputed with separate scripts and all agree.

Corrected, zh and en together:

- ch9, ch11: comet 67P "three times sea water, does not match" is out of date. Mandt 2024 blames dust and puts it near sea water; 12P (2025) matches too. Now marked as disputed.
- ch3: V883 Ori's 80 au was called a direct measurement. It is an estimate from the water lines, others give 42 to 100. The miss (38 au) is now explained, and the ranges of 2.7 au (2.3 to 3.7) and 5.5 au (3 to 11) are stated. No other number uses V883 Ori. The lab's own friction heating is not offered as the explanation: at the inferred inflow it needs a disc about as heavy as the star or heavier.
- ch5: the disturbance is called fitted, its effect is shown, and the model is tested against Kokubo, Kominami & Ida 2006 at 0.3 and 3 times the material (slider widened to 0.3 to 3). "The masses are the model's own result" removed. The lab's message now depends on the disturbance, not on the number of planets.
- ch3, ch4: icy grains stickier than rock is disputed. ch4: the fall is counted to 0.1 au. ch5: Mars's growth is inferred from isotopes, so its "Measured" tag is gone.
- ch8: Patterson's decay constants printed. ch9: sample molecules do not show that the ingredients are older than the planets. ch10: the commonest kind of planet holds for close orbits only; the clustering behind a ninth planet weakened in 2026 (preprint).

Not verified: the abstracts of Dauphas & Pourmand 2011 and Connelly 2012 were not reopened, and Mandt 2024 was read only as an abstract. No astronomer has read the page.
At registration: add `status` to page.json and flip the test that forbids it; turn the two plain links into `[[how-stars-live-and-die#ch1]]` and `[[what-causes-tides#ch9]]` (both live in reg-repo, as is the edge end hydrostatic-equilibrium-star). All 13 `[[...]]` anchors exist in reg-repo, seismic-waves#step3 (the P-wave shadow, cast by the core) included.

Built-By: Claude Code (claude-opus-5-6, thinking unavailable); reviewer edits
Verified-By: Claude Code (claude-opus-5-6), independent review of facts, sources, models, both languages and the built page; not a human expert
