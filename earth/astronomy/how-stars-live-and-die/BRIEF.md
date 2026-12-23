# BRIEF · earth/astronomy/how-stars-live-and-die

恒星的一生 / The Life Cycle of a Star: How Stars Live and Die. Brief: G1 in gap-directions-261223.md, rules in kg-1222/WRITER.md.
Written by Claude Code (claude-opus-5-6), 2026-12-23. Sources were opened while writing; see the table below.

Question: 一颗恒星靠什么撑住自己，燃料用完以后会变成什么？ Answer: hot gas pressure, kept hot by fusion; afterwards packed electrons
(white dwarf), packed neutrons (neutron star) or nothing (black hole), decided mostly by birth mass.
`what-is-a-black-hole` keeps the end product and `why-fusion-is-hard` keeps the fusion rate; this page links to both.

## For the registrar

- Category `earth`, subtopic `astronomy`, stage `senior`. `page.json` has no status; `tests/models.cjs` asserts that, flip it at registration.
- 6 concepts plus the frontier. Aliases and ids checked against site-registry.json (in the test), atlas/graph/aliases.json and
  atlas/data.js (one-off script): no collision. "红巨星 / red giant" is an alias of the H–R concept (#ch4), though ch5 is its chapter.
- Update the "not yet independently reviewed" wording in page.json and both footers after review.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| gravity-orbits > hydrostatic-equilibrium-star | foundation | ch1, ch2: the pull that never stops |
| kinetic-theory > hydrostatic-equilibrium-star | foundation | ch1, ch2: temperature and gas pressure |
| feedback > hydrostatic-equilibrium-star | application | ch2: the self-regulating core |
| hydrostatic-equilibrium-star > negative-temperature-coefficient | connection | ch2: the same thermostat in a reactor |
| binding-energy-fusion-yield > main-sequence-lifetime | foundation | ch2, ch3: 0.7% of the fuel |
| gamow-peak-reactivity > hydrostatic-equilibrium-star | foundation | ch2: steep fusion rate |
| hydrostatic-equilibrium-star > main-sequence-lifetime | foundation | ch3: temperature from weight, then the leak |
| blackbody-radiation > hertzsprung-russell-diagram | foundation | ch4: colour, size and luminosity |
| main-sequence-lifetime > hertzsprung-russell-diagram | foundation | ch4: turn-off age |
| atomic-structure > white-dwarf-degeneracy | foundation | ch6: two electrons to a state |
| confinement-kinetic-energy > white-dwarf-degeneracy | foundation | ch6: confined means fast |
| white-dwarf-degeneracy > core-collapse-supernova | foundation | ch7, ch8: the iron core's limit |
| radioactive-decay-half-life > core-collapse-supernova | application | ch8: the cobalt tail |
| core-collapse-supernova > schwarzschild-radius | foundation | ch8: nothing left to stop the fall |
| binding-energy-fusion-yield > stellar-nucleosynthesis | foundation | ch7: why it stops at iron |
| core-collapse-supernova > stellar-nucleosynthesis | foundation | ch9 |
| white-dwarf-degeneracy > cosmic-expansion | application | ch8: type Ia (an exploding white dwarf) as distance markers |
| white-dwarf-degeneracy > stellar-frontier | application | ch10 |

Checked by the reviewer: atlas/graph/types.json allows only foundation, application, connection and representation; every end point above is a
concept in site-registry.json or REGISTRY.json. The alias "type Ia supernova" sits on core-collapse-supernova only because #ch8 explains it.

### Pages that should link back here

- what-is-a-black-hole ch10 (says formation is not covered) → #ch8
- why-fusion-is-hard ch1 (binding energy) → #ch7; ch3 (Gamow peak) → #ch2
- blackbody-radiation step 2 (colour and temperature) → #ch4 or #ch11
- atomic-structure step 2 (layers with fixed capacity) → #ch6
- how-a-reactor-stays-critical ch5 (temperature coefficient) → #ch2
- cosmology-expansion → #ch8 (type Ia)

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | External check |
|---|---|---|---|
| 1 | Will this cloud collapse? | uniform isothermal sphere, R″ = 5c²/R − GM/R² | exact pressure-free fall time; energy integral; Jeans mass within a factor of 3 (stated) |
| 2 | Try to upset a star | **own illustration**: one-number star, fusion ∝ x^−(3+ν), constant leak; "stiff" gas with fixed size and leak ∝ T⁴ | closed-form new balance and recovery rate; separate Euler run; Sun's centre within 15% |
| 4 | Watch, then date a cluster | Hurley, Pols & Tout 2000 fits, Z = 0.02, to helium ignition; Cummings 2018 white-dwarf masses; Mestel cooling | COSMIC 4.3.6 (Fortran SSE): <0.1% for 0.5–5 M☉, ≤2% at 8 M☉ (its winds could not be fully turned off); Sun at 4.57 Gyr; OpenStax lifetimes |
| 6 | Add mass to a white dwarf | cold Chandrasekhar electrons, μe = 2 | Sirius B 0.9%; 5.836/μe²; Lane–Emden n = 3/2; HPT eq. 91 |
| 8 | What powers SN 1987A? | Ni-56 → Co-56 chain, gamma trapping of Seitenzahl 2014 | free fit to 1991 data returns 77 days and 0.067 M☉ (published 0.071 ± 0.003) |

White-dwarf birth times in lab 4 use a small table of total lifetimes taken from COSMIC. The reviewer compared them with Ekström et al. 2012
(+2 to +16% without rotation, −2 to −8% with it, 2.5–7 M☉), Schröder & Smith (Sun, +1%) and MIST ages in Cummings et al. 2018 (within 8% at
2.8–5.4 M☉, +12% at 1.6, +30% at 1.8). Fig. 10: for each mass bin, the share of the five engines of Sukhbold et al. 2016, Fig. 13, that leave a
neutron star, read from the vector lines of that figure; 55–100 is the mean of the models at 60, 70, 80, 100 and 120 M☉.
Eleven diagrams; Fig. 3 (lifetimes) and Fig. 10 (mass scale) have real axes, Fig. 4 is approximate, the rest are marked schematic.

## Sources (claim → where it was read)

| Claim | Value | URL |
|---|---|---|
| Molecular clouds | 10–20 K, up to 3×10⁶ M☉ | https://openstax.org/books/astronomy-2e/pages/21-1-star-formation |
| Dense cores | 8–12 K, 0.5–5 M☉, 10⁴–10⁵ cm⁻³ | https://arxiv.org/abs/0705.3765 |
| Fusion starts, minimum mass, contraction time | 12 million K; 0.075 M☉; up to 10⁶ yr massive, tens of Myr small | https://openstax.org/books/astronomy-2e/pages/21-2-the-h-r-diagram-and-the-study-of-stellar-evolution |
| Sun: M, R, L, centre | 1.9884e30 kg, 695,700 km, 3.828e26 W, 15.7 million K | https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html |
| Kelvin and Helmholtz, contraction | nineteenth century; about 10⁸ yr (rough) | https://openstax.org/books/astronomy-2e/pages/16-1-sources-of-sunshine-thermal-and-gravitational-energy |
| Temperature powers 4, 17, 40 | pp, CNO, triple-alpha | https://en.wikipedia.org/wiki/Triple-alpha_process |
| Lifetimes by mass | Fig. 3 from the lab 4 formulas; compared with Geneva | https://arxiv.org/abs/1110.5049 (OpenStax table 22.1 gives 1 Myr for 40 M☉, against 4.4–5.7 Myr there) |
| Age of the universe | 13.8 Gyr | https://en.wikipedia.org/wiki/Age_of_the_universe |
| 1911, 1913; 90%, 10%, <1% | H–R diagram | https://openstax.org/books/astronomy-2e/pages/18-4-the-h-r-diagram |
| Pleiades, Hyades, M67 ages | log age 8.04, 8.90, 9.54 | https://arxiv.org/abs/1804.09378 |
| Pleiades published range | 75–150 Myr | https://en.wikipedia.org/wiki/Pleiades |
| Stellar fits | lab 4 | https://arxiv.org/abs/astro-ph/0001295 |
| Helium flash 0.8–2 M☉; helium stage | 100 million K; 100 Myr | https://openstax.org/books/astronomy-2e/pages/22-4-further-evolution-of-stars |
| Why giants swell: still argued | competing accounts | https://arxiv.org/abs/0902.0406 , https://arxiv.org/abs/2407.21383 , https://arxiv.org/pdf/2301.12754 (abstracts read) |
| Aldebaran, Arcturus | 45 R☉, 439 L☉, 3,900 K; red giant branch | https://en.wikipedia.org/wiki/Aldebaran , https://en.wikipedia.org/wiki/Arcturus |
| Future of the Sun | Fig. 6, Earth swallowed | https://arxiv.org/abs/0801.4031 |
| Earth probably escapes | depends on tides and mass loss | https://arxiv.org/abs/2606.19575 (A&A 710, L26) |
| Planet round a white dwarf | 1.9 ± 0.2 M⊕, 2.1 ± 0.2 au | https://arxiv.org/abs/2409.02157 |
| Sirius B | 1.018 ± 0.011 M☉, 0.008098 R☉ | https://arxiv.org/abs/1703.10625 |
| White-dwarf masses from birth mass | MIST relation | https://arxiv.org/abs/1809.01673 |
| Chandrasekhar 1930, Nobel 1983 | | https://en.wikipedia.org/wiki/Chandrasekhar_limit , https://www.nobelprize.org/prizes/physics/1983/summary/ |
| 25 M☉ burning stages | 6.70 Myr, 0.839 Myr, 522 yr, 0.891 yr, 0.402 yr, 0.733 d; carbon at 8.4e8 K | https://sites.astro.caltech.edu/~lah/review/massivestarevolution.whw2002.pdf |
| >70% of O stars exchange mass | | https://arxiv.org/abs/1207.6397 |
| Collapse | Earth-sized, <1 s, up to c/4 (OpenStax says <20 km; the page says tens of km, to agree with its 25 km neutron star) | https://openstax.org/books/astronomy-2e/pages/23-2-evolution-of-massive-stars-an-explosive-finish |
| 99% in neutrinos | | https://arxiv.org/abs/2509.16306 |
| SN 1987A neutrinos and gamma rays | 25 events, 2–3 hours before the light, 3 detectors | https://en.wikipedia.org/wiki/SN_1987A |
| SN 1987A light | Suntzeff et al. 1991 bolometric points | https://www.physics.unlv.edu/~jeffery/astro/supernovae/spectra/d1980/sn1987a_II/lc_bol.dat |
| Nickel mass and trapping formula | 0.071 ± 0.003 M☉ | https://arxiv.org/abs/1408.5986 |
| Nickel-56 half-life | 6.075 d | https://en.wikipedia.org/wiki/Isotopes_of_nickel |
| PSR J0740+6620 | 2.08 ± 0.07 M☉; 12.39 km radius | https://arxiv.org/abs/2104.00880 , https://arxiv.org/abs/2105.06980 |
| Bell 1967, 1.33728 s; Crab, 1054, 30 per second | | https://openstax.org/books/astronomy-2e/pages/23-4-pulsars-and-the-discovery-of-neutron-stars |
| Supernova minimum mass 8 ± 1 | | https://arxiv.org/abs/0908.0700 |
| 9–10 M☉ strip; ~25 black hole line | older models | https://arxiv.org/abs/astro-ph/0212469 |
| No single line; Fig. 10 | "islands" | https://arxiv.org/abs/1510.04643 |
| Type Ia | | https://openstax.org/books/astronomy-2e/pages/23-5-the-evolution-of-binary-star-systems |
| Body composition | O 65, C 18.5, H 9.5, N 2.6% by mass; H 62% of atoms | https://en.wikipedia.org/wiki/Composition_of_the_human_body |
| 75% H, 25% He | | https://en.wikipedia.org/wiki/Big_Bang_nucleosynthesis |
| Element sources; C and N uncertain | | https://arxiv.org/abs/1907.04388 |
| GW170817 | August 2017 | https://arxiv.org/abs/1710.05833 , https://arxiv.org/abs/1710.05463 |
| Technetium 1952 | longest half-life 4.21 Myr | https://en.wikipedia.org/wiki/Technetium_star |
| Payne 1925, Russell's doubt | | https://en.wikipedia.org/wiki/Cecilia_Payne-Gaposchkin |
| B²FH 1957 | | https://en.wikipedia.org/wiki/B2FH_paper |
| White dwarfs crystallise | 2019 | https://arxiv.org/abs/1908.00370 |
| JWST, SN 1987A | 2024 | https://arxiv.org/abs/2403.04386 |
| M31-2014-DS1 | for: 2410.14778; against: 2601.05317, 2601.14497 | https://arxiv.org/abs/2601.05317 |
| SNR 0509-67.5 | two calcium shells; disputed in 2503.04709 | https://www.nature.com/articles/s41550-025-02589-5 |
| Black hole mass gap | 44–116 M☉ in secondaries; upper edge rests mainly on GW231123; against: 2510.18867 | https://arxiv.org/abs/2509.04151 (Nature 652, doi 10.1038/s41586-026-10359-0) |
| Betelgeuse companion | 6.1σ image, 2.6–3.1 M☉ if coeval, orbit not yet confirmed | https://www.eso.org/public/archives/releases/sciencepapers/eso2611/eso2611a.pdf (A&A 711, L12), https://arxiv.org/abs/2608.02847 |
| LAP1-B | 800 Myr after the Big Bang | https://arxiv.org/abs/2506.11846 |
| 2004 magnetar flare | r-process signal | https://arxiv.org/abs/2501.09181 |
| Rigel, Antares, Betelgeuse | 12,100 K, 7–9 Myr; giants; within 100,000 yr | https://en.wikipedia.org/wiki/Rigel , https://en.wikipedia.org/wiki/Antares , https://en.wikipedia.org/wiki/Betelgeuse |

From memory, not looked up: dinosaurs about 66 million years ago; animals about 600 million years; the mass-to-light argument in ch3
(standard textbook reasoning, compared with the fits); nuclear forces repelling at short range.

## Reviewer: check these first

1. ch3, the three-step argument for brightness ∝ mass³, and ch6, why the push stops outrunning gravity near light speed.
2. Fig. 10 (fates): the black-hole patches are drawn by hand from Heger 2003 and Sukhbold 2016.
3. ch10: seven results from 2024 to 2026, several less than a year old.
4. ch2 lab: is it clear enough that it is an illustration?

## Status 2026-12-23 (writer)

Draft complete in both languages: 11 chapters, 5 labs, 11 diagrams, 25 bound numbers. Not independently reviewed, not registered.

- `node scripts/build-pages.cjs earth/astronomy/how-stars-live-and-die --check` → `OK … outputs match the sources` (draft warning expected)
- `node earth/astronomy/how-stars-live-and-die/tests/models.cjs` → `228/228 model checks passed`
- `tests/browser.cjs` (port 18962; zh and en at 1280, 390 and 320, plus reduced motion) → `158/158 browser checks passed`
- `tests/canvas-text-overlap.cjs --sweep` → `PASS: … canvas states … no colliding or clipped text`
- Figures looked at in screenshots, desktop and phone. No chart moves by itself, so reduced motion changes nothing.
- Not done: the papers on why giants swell and on the Earth's fate (2026) were not read, only search summaries and a news article.
  Chapters 10 and 11 have no diagram or lab.

## Status 2026-12-23 (reviewer): READY

Corrected, zh and en together: ch3 conditions and range of the cube law; Fig. 3 now from the page's own formulas (OpenStax gave 1 Myr for 40 M☉,
in conflict with Fig. 8); Fig. 10 redrawn from Sukhbold et al. 2016, Fig. 13; ch5 giants; ch6 mass limit and Earth's fate; ch8 collapse size and the
limits of the half-life fit; ch9 "some of the gas"; ch10 M31-2014-DS1, mass gap, Betelgeuse, LAP1-B and the 2004 flare attributed; two edges.
Physics of ch3 (store ∝ M⁴/R over leak time ∝ M/R) and ch6 (push ∝ M^(5/3)/R⁵, then M^(4/3)/R⁴, against M²/R⁴) rederived and right.

- `tests/models.cjs` → `262/262 model checks passed`; `build-pages … --check` → `OK … outputs match the sources`
- `tests/browser.cjs` → `158/158 browser checks passed`; canvas sweep → `PASS: 762 canvas states … no colliding or clipped text`

Live pages: why-fusion-is-hard has the same Sun centre (1.57e7 K) and the same peak of the binding curve (Ni-62, then Fe-56);
what-is-a-black-hole says it does not cover formation, and nothing on it conflicts with ch8 or ch10.
Half-lives of Ni-56 (6.075 d), Co-56 (77.236 d) and Tc-97 (4.21 Myr) checked against the IAEA nuclear data service; the neutrino counts
and timing (11 + 8 + 5, hours before the light) against search extracts of published reviews.

Not verified: facts resting on Wikipedia or OpenStax alone (bright-star data, body composition, biographies, dates) were judged plausible, not
reopened; for ch5, SNR 0509-67.5, LAP1-B, the 2004 flare and M31-2014-DS1 only abstracts were read. No astronomer has read the page.

Verified-By: Claude Code reviewer sub-agent (claude-opus-5-6, thinking unavailable); full text zh and en, five models, Figs. 3 and 10, ch10 sources

## Status 2026-12-23 (registrar)

Registered as earth/astronomy, stage senior. All 18 proposed edges added after checking each against its chapter. The aliases "type Ia supernova" and
Ia型超新星 are not registered: a type Ia is not a core collapse, and white-dwarf-degeneracy opens at ch6, which does not mention it. Full-text search
still finds ch8. Back-links added on what-is-a-black-hole (ch10), why-fusion-is-hard (ch1, ch3), blackbody-radiation (step 2), atomic-structure
(step 2), how-a-reactor-stays-critical (ch5) and cosmology-expansion (step 1).
The tag 核聚变 / Nuclear Fusion became 恒星演化 / Stellar Evolution: with it, a search for 核聚变 opened this page before why-fusion-is-hard.
