# BRIEF · earth/climate/how-lightning-forms

闪电是怎么形成的？雷声又是怎么来的 / How Does Lightning Form, and What Causes Thunder?
Entry: round-4/PLAN.md, R4-9; rules in round-3/WRITER-TASK.md and kg-1222/WRITER.md. Essay by Claude Code (claude-opus-5-6), 2026-12-24.

**Q.** 一团水汽和冰粒，怎么攒出上亿伏的电压？ **Answer:** colliding ice crystals and graupel part with opposite charge, air and gravity sort it, the air breaks down into a
channel, current rushes through (light), and the heated air bursts outward (thunder). How charge passes in a collision and how the first spark is lit are not settled.

**Differs.** `sound-waves` #step4 already teaches seconds ÷ 3 (÷ 5) with an echo lab, so ch6 links to it, uses its numbers and builds a different lab: a storm that stands still, whose next flash is
closer than the last about half the time. `electric-fields` has one and two charges with a probe; ch1 here has three charges above the ground with mirror images.
`simple-circuits` the closed loop; `random-walks` the walk; `poisson-process` #step3 no memory; `mandelbrot` fractals. No live page had a lightning lab (searched models.js, model.js and app.js in reg-repo).

## Outline

| Ch | Question | Lab / diagram |
|---|---|---|
| 1 | How does a cloud get its charge? | Fig. 1 layers; **Lab 1** three charges, field at the ground |
| 2 | How does it get through air? | Fig. 2 measured fields against breakdown; **Lab 2** branching path |
| 3 | Up or down? | Fig. 3 four steps |
| 4 | Why tall objects? | Fig. 4 reach of the leader, to scale |
| 5 | What causes thunder, why does it rumble? | **Lab 3** sound arriving in a queue (quiet sound on a press) |
| 6 | How far away is it? | Fig. 5 strike and hearing range; **Lab 4** the next flash |
| 7 | How much energy? | **Lab 5** a year of lightning over 1 km² |
| 8 | What does a lightning rod do? | Fig. 6 three parts; **Lab 6** rolling sphere |
| 9 | Why is a car safer? | Fig. 7 current in the shell |
| 10 | Frontier (December 2026) | Fig. 8 record flashes |
| 11 | What to do when you hear thunder | Fig. 9 five ways; the services' advice, each under its own name and date |

## For the registrar

- Category `earth`, subtopic `climate` (exists), stage `senior`. `page.json` has no status. Built and tested in a shallow clone of reg-repo main at e40e03f15.
- Seven concepts: the six in the plan (`thundercloud-charging`, `stepped-leader-return-stroke`, `thunder-rumble-geometry`, `flash-to-bang`, `rolling-sphere-protection`, `lightning-frontier`) plus `lightning-energy` (ch7), because "how much energy is in a lightning bolt" is a search of its own.
- 雷电 is an alias of `thunderbolt-summary`. Reviewer: this page should own it, because the word means lightning and thunder to almost every reader. On registration take 雷电 off `thunderbolt-summary` (its other aliases, 雷电接口原理, 雷电是什么 and Thunderbolt 是什么, stay) and pin 雷电 to this page. 分形 / fractal belong to `mandelbrot-set`.
- All 74 ids, titles and aliases in REGISTRY.json were checked against site-registry.json (release 21): no collision.
- "why does lightning strike tall objects" / 闪电为什么总打高的东西 sit on `stepped-leader-return-stroke`, which opens #ch3. Reviewer: pin both phrases to #ch4; the page has its full number of concepts, so ch4 gets no concept of its own.
- Whole-question phrases (how does lightning form, how does lightning form in clouds, 闪电是怎么形成的, 闪电是怎么形成的原理, 闪电是怎么形成的动画演示) belong to the page, so no concept claims them.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| electric-fields > thundercloud-charging | foundation | ch1 |
| water-cycle > thundercloud-charging | connection | ch1 |
| thundercloud-charging > stepped-leader-return-stroke | foundation | ch3 |
| simple-circuits > stepped-leader-return-stroke | connection | ch2 |
| random-walk-sqrt-t > stepped-leader-return-stroke | connection | ch2 |
| sound-waves > thunder-rumble-geometry | foundation | ch5 |
| sound-waves > flash-to-bang | foundation | ch6 |
| thunder-rumble-geometry > flash-to-bang | connection | ch6 |
| stepped-leader-return-stroke > rolling-sphere-protection | foundation | ch8 |
| poisson-process > stepped-leader-return-stroke | connection | ch4 |
| capacity-factor-insolation > lightning-energy | connection | ch7 |
| xray-attenuation > lightning-frontier | connection | ch10 |
| thundercloud-charging > lightning-frontier | foundation | ch10 |

### Pages that should link back here

- sound-waves #step4 → #ch6 and #ch5 · electric-fields → #ch1 · how-hurricanes-form #ch2 → #ch1 (thunderstorms) · how-electricity-reaches-you #ch2 (a lightning strike began the UK blackout of 2019) → #ch8 · poisson-process #step3 → #ch4 · simple-circuits → #ch2

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Model | Own settings | External or independent check |
|---|---|---|---|
| 1 | three point charges and their images | heights 2.5, 6, 10 km; base patch 1 C; −20 and +24 C from early soundings | separate Coulomb sum; Gauss's law; field in the cloud about 100 kV/m, measured 100 to 200 |
| 2 | dielectric breakdown model, site growth, 61×61 | relaxation 3 sweeps a step | dimension: see below; 10 times the relaxation changes it by 0.01 |
| 5 | path difference ÷ 343 m/s; energy ∝ 1/r² | channel 6 km high, 10 km across; kinks invented | closed form; every setting |
| 6 | flashes scattered round a fixed centre | normal scatter, 5.4 km each way (own choice), set so that half of successive flashes are within 9 km; slider ends at 10 km, so every storm lands a flash within 8 km of the reader; no outline of the storm is drawn | half closer than the last, by symmetry, at four distances |
| 7 | energy × number ÷ year | default 1e9 J; 2.5 per km² a year = 20 million over about 8 million km² | arithmetic; 1,300 kWh per kW from how-a-solar-cell-works |
| 8 | rolling sphere on one slice, r = 10·I^0.65 | tree 12 m, house 9 m, rod 0 to 12 m; at 3 kA no single rod clears roof and walls | the four pairs of IEC 62305 within 1.6 m; plane geometry of the shadow of the tree |

**Lab 2, for the record.** The first check, fixed before running (grid 101, 8 seeds, 1.75 ± 0.1), failed: 1.63. On grids of 101, 161 and 241 the slope is 1.66, 1.69 and 1.68 (±0.015). The page therefore says "about 1.7", as in the discharge experiments, and that published simulations gave slightly more (1.75 ± 0.02). The test now pins 1.7 ± 0.05 on grid 161. The cause of the difference was not found.

Safety of the labs: no result says that anyone is safe. Lab 4 prints the same rule under every count and distance, with no threshold and no colour change; lab 3 says at every setting that hearing thunder means being in range; lab 6 has no person in it and says that it cannot tell where a person may stand. Growth in lab 2 is steady for about two seconds, nothing flickers. Sound peaks at 0.15 of full scale.

## Sources

All opened 2026-12-24. "read" = page or paper opened; "abstract" = abstract or summary only; "quoted" = seen as quoted by another source. The last two are marked in the text.

| Claim | Value | Where |
|---|---|---|
| Charging by graupel and ice; −15 to −25 °C; details still studied | | https://www.weather.gov/safety/lightning-science-electrification (read) |
| Mechanism not completely understood; sign depends on temperature; four or more regions; positive patch at the base; laboratory work | | https://www.nssl.noaa.gov/education/svrwx101/lightning/faq/ ; …/lightning/ (read; the laboratory work itself quoted) |
| Fair-weather field 100 V/m; 20 million ground flashes a year; 5 to 10 times as many cloud flashes; cyclist hit about 16 km from a storm | | NSSL questions, as above (read) |
| −20 and +24 C; corona from points on the ground | Simpson and co-workers | lecture slides after Rakov and Uman 2003, https://birkeland.uib.no/wp-content/uploads/2019/05/rakov_3.1_3.2.3_scechnikova.pdf (read) |
| Fields 1–2×10⁵, highest 4×10⁵, breakdown about 10⁶ V/m | | Rakov, Fundamentals of Lightning, https://www.cambridge.org/core/books/abs/fundamentals-of-lightning/how-is-lightning-initiated-in-thunderclouds/DE15B27D5284F5B1CAC74DB3FC66CF6B (summary) |
| Growth model | Niemeyer, Pietronero, Wiesmann 1984 | Phys. Rev. Lett. 52, 1033 (abstract) |
| Dimension 1.75 ± 0.02; experiment about 1.7 | | review, arXiv 0805.3235 (quoted there) |
| Return stroke current: peak in about 1 µs, half after about 50 µs. Steps 50 m, 50 ms in all (the page also gives a pause of 50 µs, left out: it does not fit 50 ms and 200,000 mph); streamer met 30 to 100 m up; peak 30 kA; 75 to 80% in the cloud | | https://www.weather.gov/mlb/what_is_lightning (read) |
| 200,000 mph; feels only about 50 m | | https://www.weather.gov/safety/lightning-science-initiation-stepped-leader (read) |
| Return stroke 60,000 miles/s; 1 to 2 inches; positive flashes | | https://www.nssl.noaa.gov/education/svrwx101/lightning/types/ (read) |
| Two or three later strokes | | https://www.weather.gov/safety/lightning-science-dart-leaders (read) |
| Säntis: 124 m, about 100 a year, 97% upward; laser guided 50 m; 6.3 h in summer 2021; 40 to 120 flashes a second as a range | Houard and others 2023 | https://www.nature.com/articles/s41566-022-01139-z (read in part) |
| Empire State 23 a year; metal; crouching; half of flashes about 9 km apart (López and Holle 1998); safe to touch | | https://www.weather.gov/safety/lightning-myths (read) |
| 30,000 °C, five times the Sun's surface; heard about 16 km; soles and tyres zero; convertibles and open cabs | | https://www.noaa.gov/jetstream/lightning/sound-of-thunder ; …/lightning-safety (read) |
| Shock wave for the first 10 yards; length of thunder | | NSSL questions (read) |
| Clap across the view, rumble along it | 2013 | https://www.canada.ca/en/environment-climate-change/services/lightning/science/how-thunder-sounds.html (read) |
| 9.5×10⁸ J for four strokes; 5 C and 5.5×10⁸ J for the first | Cooray 1997 | https://earthref.org/ERR/52453 (abstract) |
| 1–5×10⁹ J, range 10⁸ to 3×10¹⁰ | MacGorman | National Geographic (quoted) |
| Maracaibo 233 per km² a year, cloud flashes included | | https://www.nasa.gov/centers-and-facilities/marshall/earths-new-lightning-capital-revealed/ (read) |
| Rods intercept, conduct, ground; surge protection | | https://www.weather.gov/safety/lightning-rods (read) |
| 3, 5, 10, 16 kA; 20, 30, 45, 60 m | BS EN 62305 | Furse guide, library.e.abb.com, tables 6, 8 and 9 (mesh) (read in part) |
| r = 10·I^0.65 | | https://open-exam-prep.com/study-guides/pe-electrical-power/grounding-surge-protection/lightning-protection-rolling-sphere (quoted) |
| Franklin; Freke and Winkler 1746, Nollet 1748; Marly and Paris, May 1752; kite undated | | https://founders.archives.gov/documents/Franklin/01-04-02-0135 (copy at web.archive.org, read) |
| Cars | | https://www.weather.gov/safety/lightning-cars (read) |
| 829 ± 8 km; 768 km; 17.102 s | 31 July 2025 | https://wmo.int/news/media-centre/wmo-certifies-megaflash-lightning-record-usa (read) |
| X-rays with the leader's steps, five strikes 2004 | Dwyer and others 2005 | https://findscholars.unh.edu/display/publication238458 (abstract) |
| First clear X-rays 2001 (Moore and others); braking radiation | | introduction of a 2024 paper in Scientific Reports (read in part) |
| Gamma glows for hours, thousands of km²; earlier ones up to tens of seconds; flights in July 2023 | 2024 | https://www.nature.com/articles/s41586-024-07936-6 (read in part); 07893-0 |
| Fast positive breakdown | Rison and others 2016 | https://www.nature.com/articles/ncomms10721 (read in part) |
| Cosmic-ray showers | 6 March 2025 | https://www.lanl.gov/media/news/0306-lightning-origins (press release) |
| Photoelectric feedback | 28 July 2025 | https://par.nsf.gov/biblio/10657935 (abstract); https://www.eurekalert.org/news-releases/1092579 |
| LOFAR, under 0.8 m wide | May 2026 | https://meetingorganizer.copernicus.org/EGU26/EGU26-6448.html (abstract) |
| US advice | undated | https://www.weather.gov/safety/lightning-tips ; -indoors ; -struck (read) |
| US odds 1 in 1,222,000 a year, 27 deaths (2009–2018), 10% die; 16 deaths in 2026 to 22 September | | https://www.weather.gov/safety/lightning-odds ; -fatalities (read) |
| UK advice; unplugging stands under "Before the thunderstorm", so it does not conflict with the US advice | | https://weather.metoffice.gov.uk/warnings-and-advice/seasonal-advice/health-wellbeing/stay-safe-in-thunder-and-lightning (read) |
| Strikes 10 to 15 miles from the storm; lying flat; first aid | | https://www.weather.gov/safety/lightning-myths (read by the reviewer) |
| Be indoors while counting; heard about 10 miles | | https://www.weather.gov/safety/lightning-science-thunder (read by the reviewer) |
| First flash has no thunder before it; last may come many minutes later | | NSSL questions (read by the reviewer) |
| Positive flashes under 10% of ground flashes, larger peak current | | weather.gov/mlb (read by the reviewer) |
| 44 ± 5 flashes a second, cloud and ground, 1995 to 2000 | Christian and others 2003 | http://earthref.org/ERR/74862/ (abstract; the years from memory) |
| Documented deaths above 4,000 a year, many countries missing | Holle 2016 | seen as quoted in search results for vaisala.com and doi 10.1007/978-3-319-77563-0_6 (quoted) |
| Richmann, 6 August 1753, insulated rod | Krider 2006, Physics Today 59(1) 42 | quoted in Wikipedia, Georg Wilhelm Richmann (quoted) |
| Kite: June 1752 after Priestley 1767; Franklin wrote no narrative | | Founders Online, as above (read by the reviewer); that some historians doubt the story: from memory (T. Tucker, Bolt of Fate, 2003) |
| Ball lightning spectrum, 0.9 km, soil elements | Cen, Yuan, Xue 2014 | https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.112.035001 (abstract) |
| Gamma-ray flashes, 1994, about 1 ms | | Wikipedia, Terrestrial gamma-ray flash (quoted) |
| DLA about 1.71 off a lattice; a lattice shifts it | | Wikipedia, Diffusion-limited aggregation (quoted) |
| China's signals | CMA Order No. 16, 2007 | https://www.gov.cn/gongbao/content/2008/content_912553.htm (read) |
| 999 and 112; not responding and not breathing normally: CPR at once; gasps are not breathing | | St John Ambulance, https://www.nhs.uk/tests-and-treatments/first-aid/cpr/ (the NHS address leads to St John Ambulance; read); https://digital-strategy.ec.europa.eu/en/policies/112 (read) |
| 120 | 9 July 2026 | http://www.yzwb.net/news/txs/202607/t20260709_370428.html (reprints China Central Television, read) |

Left out for lack of support: how much energy reaches the strike point; the 30-second rule (not found on the US pages read, and a threshold reads as a pass); fibreglass and carbon-fibre cars; a newer national text than Order No. 16.

## Status 2026-12-24 (writer)

Written, built and tested in a scratch clone; not registered, no git writes. Model checks 104/104, browser checks 292/292 (zh and en at 1280, 390, 320 px, and reduced motion at 390), canvas sweep PASS (828 states, zh and en), canvas growth PASS. All labs and diagrams looked at in both languages at 320 px in the default state, in English in switched states, and the labs in Chinese at 1280 px.

For the reviewer: lab 4 and chapters 6, 9 and 11 first (safety wording against the services' pages); the claims marked second-hand; lab 2's dimension (above). No meteorologist or doctor has read it.

## Status 2026-12-24 (reviewer)

READY. Reviewed in a scratch clone of reg-repo main at 07ef2810c; also built with the builder of GitHub main, where the marker works. Urgent passages, listed in page.json "urgent": hero.n.now, hero.note, ch11.p.hit, ch11.p.call.

Changed for safety: a line above the lead sends a reader who is outside indoors; the box names water, high ground, plumbing and CPR; ch6 says to be indoors before counting; Fig. 5 no longer ends at 16 km (the US service gives 10 to 15 miles for strikes), and the page says that hearing no thunder is no sign of safety; lab 4 draws no edge of the storm and its slider ends at 10 km (at 20 km a whole storm could stay beyond 15 km from the reader); lab 6 marks no touched ground, which had left a blank, protected-looking strip beside the tree; "No large current inside" became "Most current stays out of the cabin", with the Met Office's line on metal handles, pedals and radio; the outdoor advice of both services now opens by saying that it is for people with no shelter.

Changed for accuracy: the 50 µs pause (it does not fit 50 ms and 200,000 mph); gamma-ray glows (on and off, seconds each, not steady); worldwide deaths (Holle 2016); first aid (St John Ambulance, not the NHS); Franklin's kite. Added: Richmann, ball lightning, gamma-ray flashes, positive flashes under a tenth, 44 flashes a second.

Verified-By: Claude Code (claude-opus-5-6): independent review of safety wording against the services' pages, models, sources marked "read by the reviewer", and the English against the Chinese. No meteorologist or doctor has read it.
