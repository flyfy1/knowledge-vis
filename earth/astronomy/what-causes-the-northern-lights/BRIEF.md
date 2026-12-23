# BRIEF · earth/astronomy/what-causes-the-northern-lights

极光是怎么形成的，太阳风暴有多危险 / What Causes the Northern Lights? Solar Storms and Earth's Magnetic Field.
Entry: keywords-261223/REPORT.md line 217; rules in kg-1222/WRITER.md. Outline and essay by Claude Code (claude-opus-5-6), 2026-12-24.

**Q.** 太阳打个喷嚏，北极为什么会亮？ **Answer:** the solar wind stretches the Earth's field into a tail and loads it with energy; the tail
lets go, electrons already inside the field are driven down along the field lines, given a last electric push, and hit the thin air
100 to 300 km up, which glows. The Sun pays the bill, but its particles do not fall straight in at the poles to make the night aurora.

**Differs.** `magnetic-force` owns the force on a moving charge (circle, radius, period); `why-fusion-is-hard` owns drifts and mirrors in a
machine; `atomic-structure` owns shells; `how-gps-finds-you` owns the ionospheric delay; `how-electricity-reaches-you` owns transformers and
blackouts; `how-stars-live-and-die` owns the inside of the Sun. This page links to them. The direct ways in are stated, not denied: polar cusps, polar rain,
energetic protons, and solar wind that leaks into the tail.

## Outline

| Ch | Question | Law in one line | Lab / diagram |
|---|---|---|---|
| 1 | What do you see, and where? | a ring round each magnetic pole, 80 to 500 km up | Fig. 1 heights |
| 2 | Why green, red and purple? | a robbed atom cannot shine; slow red needs thin air | **Lab 1** electrons to colours; Fig. 2 two rungs of oxygen |
| 3 | What does the Sun send? | wind always, streams often, eruptions sometimes | Fig. 3 three deliveries |
| 4 | Why don't particles stream in at the poles? | tighter field turns charges back | **Lab 2** magnetic mirror; Fig. 4 school picture and the real one |
| 5 | Where does the energy come from? | the tail loads, snaps and loads again | **Lab 3** load and release; Fig. 5 four steps |
| 6 | Why does it reach farther south in a storm? | the ring grows about 2° a step of Kp | **Lab 4** your city |
| 7 | How far ahead can it be forecast? | days for "maybe", under an hour for "yes" | **Lab 5** travel time; Fig. 6 lead times |
| 8 | How dangerous are solar storms? | the changing field pushes current through long wires | **Lab 6** ground current; Fig. 7 the loop; Fig. 8 the odds |
| 9 | Who worked it out? | records first, explanation late | Fig. 9 timeline |
| 10 | Other planets, and what is still open (2026) | any planet with air can glow; the engine differs | Fig. 10 three engines |
| 11 | How do you see one? | dark, north, patience, and Kp minus two numbers | list |

**Link.** `magnetic-force`, `magnetic-confinement-drift`, `atomic-structure`, `blackbody-radiation`, `electromagnetic-induction`, `cascading-blackout-ufls`, `ionospheric-delay-correction` (owners); pages `how-stars-live-and-die`, `what-travels-through-empty-space`, `how-weather-is-forecast`.
**New.** `+auroral-emission-lines`, `+magnetosphere-mirror`, `+magnetotail-substorm`, `+auroral-oval-kp`, `+cme-travel-forecast`, `+geomagnetic-storm-grid`, `+aurora-frontier`.
**Search.** zh 极光是怎么形成的, 太阳风暴, 哪里能看到极光, 卡林顿事件. en what causes the northern lights, solar storm, Kp index, where can you see the northern lights. (Phrases from the entry in REPORT.md plus my own; no volumes looked up.)

## For the registrar

- Category `earth`, subtopic `astronomy`, stage `senior`. `page.json` has no status; `tests/models.cjs` asserts that, flip it at registration.
- Built and tested in a clone of `reg-repo`, because `[[how-gps-finds-you]]` and `[[how-stars-live-and-die]]` are live only there. The `repo` clone's registry is older, so a build there reports those links.
- `how-the-solar-system-formed` is live in `reg-repo` and is now a `[[...]]` link in ch10, so the page builds only in a clone that has it.
- **The live page `magnetic-force`, FAQ (#step8), says charged particles from the Sun spiral along field lines into the upper atmosphere and cause auroras (after OpenStax).** This essay says the bright night aurora is made by electrons from the tail. Suggested fix there: the sentences under "Status (reviewer)" below.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| magnetic-force > magnetosphere-mirror | foundation | ch4 |
| magnetic-confinement-drift > magnetosphere-mirror | connection | ch4: the same mirror in a machine |
| atomic-structure > auroral-emission-lines | foundation | ch2 |
| blackbody-radiation > auroral-emission-lines | connection | ch2: lines, not a glow of hot stuff |
| magnetosphere-mirror > magnetotail-substorm | foundation | ch5 |
| magnetotail-substorm > auroral-oval-kp | foundation | ch6 |
| electromagnetic-induction > geomagnetic-storm-grid | foundation | ch8 |
| transformer-ac-dc > geomagnetic-storm-grid | connection | ch8 |
| cascading-blackout-ufls > geomagnetic-storm-grid | connection | ch8 |
| ionospheric-delay-correction > geomagnetic-storm-grid | connection | ch8 |
| cme-travel-forecast > geomagnetic-storm-grid | application | ch8 |

### Pages that should link back here

- magnetic-force #step8 → #ch4 · atomic-structure → #ch2 · how-gps-finds-you #ch5 → #ch8
- how-electricity-reaches-you #ch10 → #ch8 · how-stars-live-and-die #ch2 → #ch3 · why-fusion-is-hard #ch5 → #ch4

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Model | Own settings | External check |
|---|---|---|---|
| 2 | Fang et al. 2010 energy deposition in a frozen NRLMSIS 2.1 profile (pymsis 0.13; 15 Jan 2024 22 UT, 67° N 25° E, F10.7 150, Ap 15); green by N₂(A) → O; survival A/(A+Σkn) | one energy at a time, one atmosphere, no cascade or O₂⁺ path (said in the text); each colour on its own brightness scale | peaks of the published pyeppaurora code (1 keV 157.5, 2 keV 131.5, 5 keV 112.5, 10 keV 105 km); energy is conserved within 6% above 0.3 keV; 4 keV gives green at 115 km (Whiter et al. 2023: 114.84); half of red atoms survive only above 286 km (295 km with a second set of rates; NOAA: red above 300 km) |
| 4 | mirror in a dipole with an electric push 1.5 R_E up | 1 keV electrons, one place for the push | full Lorentz integration; textbook sin²α = 1/√(4L⁶−3L⁵); guiding-centre integration with the push |
| 5 | minimal substorm model, D = 2.69 h, input vB²sin⁴(θ/2)/μ₀ | field straight north or south; gusts of 3.5 nT lasting 1 h; fixed trip level | period D for steady input, W = A·D·P (Morley et al. 2007, eq. 16) |
| 6 | edge 66° − 2° × Kp, sight line over a round Earth, AACGM latitudes for January 2026 | light at 115 km (green) and 250 km (red), flat horizon | NOAA: 66° at Kp 0, 48° at Kp 9, seen from up to 1,000 km; dipole latitudes from the BGS pole agree within 6°; published AACGM latitudes of six observatories (SuperMAG list, IGRF 2000) within 1.6°, Mohe 48.6 in a 2026 paper |
| 7 | drag-based model, 21.5 solar radii, γ = 0.1×10⁻⁷/km, wind 350 km/s | first 21.5 radii at launch speed; aimed straight at us | seven published model runs (Čalogović et al. 2021, Table 1, launched within 12° of the centre line): within 1.5 h; "just swept" (half the drag) is an own setting fitted to 17 h, said so in the text; real arrivals miss by up to 33 h, as the text says; tested on 28 and 29 October 2003 (18.9 and 19.7 h): ordinary 25.8 and 30.0 h, fitted setting 20.3 and 24.0 h |
| 8 | plane wave over uniform ground (Blake et al. 2016, eq. 7), one line between two earthed ends | steady ramp of 2 minutes; line 0.052 Ω/km and 0.6 Ω per end from Irish averages | independent solution of the diffusion equation in the ground |

Ten diagrams (tools/diagrams.cjs). Figs. 1, 6 and 8 have real scales; the rest are marked schematic.

## Sources (claim → value → where it was read)

"read" = the page or paper itself; "part" = read in part; "abs" = abstract only (marked in the text too).

| Claim | Value | URL |
|---|---|---|
| Night aurora electrons come from the magnetosphere's tail, not straight from the solar wind; line lifetimes and heights; ~20,000 km/s | green ~1 s, red >150 s | https://www.spaceweather.gov/content/aurora-tutorial (read) |
| Aurora 80–500 km; 60–75° on more than half of nights; energised in the tail and lower down | | https://www.spaceweather.gov/phenomena/aurora (read) |
| Edge 66° at Kp 0, 48° at Kp 9; 1,000 km; near midnight; equinoxes; summer; Moon | | https://www.spaceweather.gov/content/tips-viewing-aurora (read) |
| Storm scale and frequencies | G5 4 per cycle on 4 days; G4 60 days; G3 130; G2 360; G1 900 | https://www.spaceweather.gov/noaa-scales-explanation (read) |
| CME speed, 15–18 h, 15–60 min warning, southward field | | https://www.spaceweather.gov/phenomena/coronal-mass-ejections (read) |
| Flares: light speed, radio blackouts on the sunlit side | | https://www.spaceweather.gov/phenomena/solar-flares-radio-blackouts (read) |
| Solar wind 400, streams 500–800 km/s, 27 days | | https://www.spaceweather.gov/phenomena/solar-wind (read) |
| Kp: 3 hours, 13 observatories; K index 1938 | Kp itself 1949: https://kp.gfz.de/en/about-kp (search extract) | https://www.spaceweather.gov/products/planetary-k-index (read) |
| 30 to 90 minute aurora map; L1 at 1.6 million km | | https://www.spaceweather.gov/products/aurora-30-minute-forecast (read) |
| Aurora ring 15–25° from the geomagnetic pole; pole 80.85° N 72.76° W (2025) | | https://geomag.bgs.ac.uk/education/poles.html (read) |
| Green 114.84 km, blue 116.55 km; green mostly via N₂(A); 1.26/s; 270 ns; O rate 2.8e-17 m³/s, yield 0.75; N₂(A) 0.38/s | ~58,000 image pairs | https://angeo.copernicus.org/articles/41/1/2023/ (part) |
| N₂(A) + O₂ 2.3e-12 cm³/s | Piper et al. 1981 | https://www.scilit.net/publications/6301ee4880e65ce8685bcd9b4ecb744c (abs, seen in a search extract) |
| O(¹D) loss rates and emission rates | 7.1e-3 + 2.2e-3 /s; second set 5.6511e-3 + 1.82339e-3 /s, https://www.aanda.org/articles/aa/full_html/2025/02/aa51865-24/T6.html (search extract) | https://angeo.copernicus.org/articles/36/1471/2018/ (part, Table 1) |
| O(¹S) + O₂ | 4.0e-12·exp(−865/T) | https://download.hao.ucar.edu/pub/stans/glow/refs/SolomonJGR1989a.pdf (part, Table 1) |
| Energy deposition fit | coefficients taken from the pyeppaurora package, paper as abstract | https://doi.org/10.1029/2010GL045406 (abs) |
| Tail is the main source; plasma sheet, lobes; most electrons bounce back; diffuse aurora leaks | | https://pwg.gsfc.nasa.gov/Education/wtail.html (read) |
| Polar rain, too few for visible aurora | ~500 eV | https://pwg.gsfc.nasa.gov/Education/wpcap.html (read) |
| Magnetopause ~10.5 R_E, cusps with a red glow | | https://pwg.gsfc.nasa.gov/Education/wmpause.html (read) |
| Birkeland's currents 1903, Triad 1973; earlier satellite signs from 1966 (Zmuda), APL Technical Digest, search extract | | https://pwg.gsfc.nasa.gov/Education/whcurren.html (read) |
| Terrella; field-steered electrons | | https://pwg.gsfc.nasa.gov/Education/whaur1.html (read) |
| Reconnection with a southward field | Dungey 1961 | https://doi.org/10.1103/PhysRevLett.6.47 (abs) |
| Reconnection 20 R_E down the tail, at least 1.5 min before brightening | Angelopoulos 2008 | https://doi.org/10.1126/science.1160495 (abs) |
| Electron jets 15,000 km/s, 11 July 2017 | Torbert 2018 | https://doi.org/10.1126/science.aat2998 (abs) |
| Near-Earth trigger not excluded | | https://sci.esa.int/web/cluster/-/43571-magnetotail-and-substorms (read) |
| Minimal substorm model | D 2.69 h; Joule heating about a third of the release | https://angeo.copernicus.org/articles/25/2427/2007/ (part); https://doi.org/10.1029/2004GL019989 (abs) |
| Accelerated electrons 2–4 keV, 588 events | Partamies 2008 | https://doi.org/10.5194/angeo-26-1439-2008 (abs) |
| Alfvén waves power an arc; 1–10 kV drop ~1.5 R_E up; 2026 | | https://themis.igpp.ucla.edu/nuggets/nuggets_2026/tianNC/Tian_26.html (read); https://science.nasa.gov/blogs/science-news/2026/01/29/nasa-missions-help-identify-what-powers-auroral-space-battery (read) |
| Waves accelerate electrons, laboratory | Schroeder 2021 | https://doi.org/10.1038/s41467-021-23377-5 (abs) |
| Oval models lose accuracy at high Kp | Carbary 2005 | https://doi.org/10.1029/2005SW000162 (abs) |
| May 2024 | Dst −412 nT; naked-eye edge 35.5° N, 29.8° S (invariant); cameras see more than eyes | https://doi.org/10.3847/1538-4357/ad9335 (part) |
| May 2024 in the UK and beyond | 14 A measured, 68 A modelled, >50 A per phase, NZ 113 A; ~5,000 satellites moved; GPS ~60 m; farms ~US$500 m; no UK outage | https://nora.nerc.ac.uk/id/eprint/540758/1/rsos.251943.pdf (read) |
| May 2024 rarity | 1 in 12.5 years by size, 1 in 41 by duration | https://doi.org/10.1029/2024SW004113 (abs) |
| May 2024 in China | Kp 9; Heilongjiang, Inner Mongolia, Xinjiang; photographs from Miyun, Beijing | https://english.www.gov.cn/news/202405/11/content_WS663f61d1c6d0868f4e8e702a.html, https://www.globaltimes.cn/page/202405/1312132.shtml (read) |
| 19 January 2026 G4, 12 November 2025 G4 | | https://www.spaceweather.gov/news/g4-severe-geomagnetic-storm-levels-reached-19-jan-2026 (read), https://www.spaceweather.gov/news/g4-severe-storm-levels-reached (read) |
| Mohe, 20 January 2026 | | https://news.cgtn.com/news/2026-01-21/Solar-storm-strikes-Earth-after-major-flare-1K6V3D7QRy0/p.html (read) |
| Cycle 25 peak October 2024, 161 | panel 2019: 105–125 | https://www.sidc.be/article/solar-cycle-25-reached-its-maximum-october-2024 (read) |
| Cycle 25 progress, more storms on the way down | | https://www.sidc.be/article/progress-sc25-0 (read) |
| Arrival forecasts | mean absolute error 13.2 h, spread 17.4 h, slight improvement over 11 years | https://doi.org/10.1029/2024SW003951 (abs, Kay et al. 2024); earlier: https://arxiv.org/abs/1810.07289 (part, Riley et al. 2018: best models 13 h, no improvement 2013 to 2018) |
| Next-day storm forecasts 2012 to 2021 | 1.27 to 2.1 forecast storm days per observed one, yearly; preliminary | https://ciresevents.colorado.edu/boulderreu/33_Nicholas_Leftridge.pdf (read) |
| October 2003 | 2,459 km/s, 18.9 h; 2,029 km/s, 19.7 h | https://research.ssl.berkeley.edu/cism/papers/Gopalswamy05.pdf (part, Table 3) |
| Drag model and its table | | https://arxiv.org/abs/2107.06684 (part), https://arxiv.org/abs/1801.07473 (part) |
| G1 warnings | 2013: caught 84%, 51% of warnings false; the newest tables found | https://www.spaceweather.gov/sites/default/files/images/u30/G1%20%28K5%29%20Warnings.pdf (read) |
| Next-day highest Kp, 2013 | mean error 0.99; no better than climatology (skill −0.15) | https://www.spaceweather.gov/sites/default/files/images/u30/Max%20Kp%20and%20GPRA.pdf (read) |
| Met Office storm forecasts | little better than recent averages | https://arxiv.org/abs/1804.02985 (part) |
| SOLAR-1 | launched 24 September 2025; at L1 23 January 2026; operational 10 June 2026; coronagraph images within 30 min, SOHO up to 8 h | https://www.spaceweather.gov/news/solar-1-now-operational-and-data-available, https://www.nesdis.noaa.gov/news/swfo-l1-renamed-solar-1-reaches-final-destination-one-million-miles-earth, https://www.nesdis.noaa.gov/our-satellites/future-programs/swfo/space-weather-observations-l1-advance-readiness-solar-1 (read) |
| March 1989 | CMEs took 54.5 and 31.5 h; blackout on the second shock's substorm | https://doi.org/10.1029/2019SW002278 (abs) |
| Quebec blackout: seven compensators in 59 s, collapse 25 s later; >6 million; nine hours; likely worst case is voltage collapse, not mass transformer loss | 2012 | https://www.nerc.com/pa/RAPA/ra/Reliability%20Assessments%20DL/2012GMD.pdf (part) |
| 1989 field over the USA | 21.66 V/km Maine, <0.02 Idaho | https://doi.org/10.1029/2021SW003030 (abs) |
| Carrington: 17 hours, aurora to Panama; 20–40 million at risk, 16 days to 2 years | | https://www.nesdis.noaa.gov/about/k-12-education/space-weather/what-was-the-carrington-event, https://www.nesdis.noaa.gov/news/when-solar-storms-attack-space-weather-and-our-infrastructure (read) |
| Carrington strength | −964 (855 to 1087) or −866 nT | https://doi.org/10.1051/swsc/2024015 (abs) |
| Odds per decade | ~12% at Dst < −850 nT (Riley 2012); 10.3% or 3.0% (Riley & Love 2017); 0.92%, 0.46–1.88%, at −850 nT for 2018–2027, 0.0005% at −1760 nT (Moriña 2019) | https://doi.org/10.1029/2011SW000734, https://doi.org/10.1002/2016SW001470 (abs); https://doi.org/10.1038/s41598-019-38918-8 (part, Europe PMC full text) |
| Odds and the solar cycle | more than two orders of magnitude between weakest and strongest cycles; next decade notably lower than from the whole record | https://doi.org/10.1029/2025SW004552 (abs; the numbers are stripped from the public abstract, so none is printed) |
| UK government: severe space weather in five years; local outages, up to a day, or months where transformers fail | 5–25% | https://www.nao.org.uk/reports/the-uks-resilience-to-severe-space-weather/ (part) |
| Starlink, February 2022 | 38 of 49 lost in a small storm | https://doi.org/10.1029/2022SW003152, https://doi.org/10.1029/2022SW003074 (abs) |
| Plane-wave field, line averages | 2.13 Ω and 41 km; 0.1 and 0.5 Ω at the ends | https://arxiv.org/abs/1611.08587 (part) |
| Bamboo Annals "five-coloured light" | 977 or 957 BCE | https://www.eurekalert.org/news-releases/948622, https://en.nagoya-u.ac.jp/news/articles/research_information_052/ (read: also the lost original and the "comet" variant; paper not opened, publisher refused) |
| Assyrian tablets; Song dynasty survey | 680–650 BCE, three candidates; 960–1279 | https://doi.org/10.3847/2041-8213/ab42e4, https://doi.org/10.1186/s40623-015-0250-y (abs) |
| Green line: Ångström 1868, Vegard 1923, McLennan & Shrum 1925 | | https://doi.org/10.5194/hgss-10-201-2019 (part), https://doi.org/10.1525/hsns.2009.39.4.377 (abs) |
| Jupiter: Io, hundreds of times brighter | | https://science.nasa.gov/missions/webb/nasas-webb-reveals-new-details-mysteries-in-jupiters-aurora/, https://esawebb.org/news/weic2510/ (read) |
| Mars green aurora; Neptune infrared | both published 2025 | https://doi.org/10.1126/sciadv.ads1563, https://doi.org/10.1038/s41550-025-02507-9 (abs) |
| STEVE may not be particle rain | one event, 2008 | https://doi.org/10.1029/2018GL078509 (abs) |
| SMILE: launch 19 May 2026; first ultraviolet film of a substorm | up to 45 h at a stretch | https://www.esa.int/media/smile-s-first-ultraviolet-footage-shows-auroral-substorm (read) |
| TRACERS first results | | https://science.nasa.gov/blogs/tracers/2026/10/29/nasas-tracers-first-results-offers-peek-into-violent-magnetic-process/ (read) |

Left out for lack of support: Quebec's rate of field change; how much energy one substorm stores; the Neuhäuser critique of old Chinese records (search extract only).

## Status 2026-12-24 (writer)

Written, built and tested in a clone of reg-repo at fca0adfd1, then copied here. 11 chapters, 6 labs, 10 diagrams, zh and en. Not independently reviewed, not registered, nothing committed.

For the reviewer:
- Lab 3 (tail) is rebuilt from the description in Morley et al. 2007; the original rules in Freeman & Morley 2004 were read only as an abstract. The fixed trip level is my reading.
- Lab 1: green uses only the N₂(A) path; Whiter et al. themselves report a mismatch between their model and the images.
- Lab 6: line resistances are Irish averages; the two-minute ramp is my setting.
- The newest forecast scores found are from 2013. SOLAR-1's entry into service rests on one trade site.
- Bamboo Annals: press release only. All four odds papers: abstracts only.

## Status 2026-12-24 (reviewer)

READY. Built and tested in a clone of reg-repo at f05358f7c, then copied here; not registered, nothing committed.

- Answered from the writer's list: SOLAR-1 (NOAA pages), forecast skill (Kay 2024 and a preliminary NOAA poster; the 2013 warning scores stay, with their age stated), odds (dated, with three reasons for the spread), magnetic latitudes (six observatories and Mohe), the 17-hour setting (labelled as fitted, tested on October 2003), the tail lab (checked against Morley et al. 2007, eq. 16).
- Corrected: Kp dates from 1949, not 1938; signs of Birkeland currents were seen from 1966, not first in 1973; the nitrogen wait was given as 270 ns, which holds for the 427.8 nm band only, so the text now quotes NOAA ("almost no delay"); the May 2024 edges are reconstructions; the real mean gap between substorms is 5.7 h.
- Still not opened: the Bamboo Annals paper, Freeman and Morley 2004, Riley 2012, Riley and Love 2017 and Riley and Ben-Nun 2025 in full (publisher sites and NORA refused).

Sentences for `physics/electromagnetism/magnetic-force`, key x8p6 (content.zh.md, content.en.md line 294); keep the OpenStax link after the first new sentence:

- zh new: 有些带电粒子就这样绕着地球的磁感线落进高层大气，引起极光（OpenStax）。不过夜里明亮的极光，电子多半来自地球背后被太阳风拉长的磁尾，不是从太阳直接灌进两极的（[[what-causes-the-northern-lights#ch4|为什么不会直接灌进来]]）。
- en new: Some charged particles spiral along the Earth's field lines into the upper atmosphere this way and cause auroras (OpenStax). In the bright auroras of the night, though, most of the electrons come from the magnetic tail that the solar wind pulls out behind the Earth, not straight from the Sun ([[what-causes-the-northern-lights#ch4|why they don't stream straight in]]).

Verified-By: Claude Code (claude-opus-5-6), independent review of both languages, the six models, the sources marked above and the labs at 320 px; not a human expert
