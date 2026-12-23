# BRIEF: how-rockets-reach-orbit

Question: with nothing to push on in space, how does a rocket speed up, and why does it throw parts of itself away?
Answer: it throws its own gas backwards (momentum). Unburned propellant must be accelerated too, so mass multiplies while speed adds (rocket equation). Orbit needs about 7.8 km/s sideways, hence stages.

## Chapters
1 throwing mass (lab) · 2 rocket equation (reuses lab 1) · 3 orbit is sideways speed; floating · 4 staging (lab) · 5 ascent, gravity and drag losses, test against Apollo 11 (lab) · 6 nozzles, specific impulse, fuels (lab) · 7 transfer orbits, Moon (lab) · 8 re-entry · 9 landing and reuse (lab) · 10 frontier, Dec 2026 · 11 following a launch.
Changes from G20: ascent now comes before nozzles; the liquid/solid fuel chapter shrank to a section of chapter 6; transfer orbits took its place (asked for in the task).
Scope: introductory physics only. No propellant mixtures or ratios, no motor construction, no guidance.

## For the registrar
- Titles follow keywords-261223/REPORT.md.
- `why-planes-fly` is live but was not registered in this clone, so chapters 1 and 2 link to it with plain relative anchors (`../why-planes-fly/#ch8`, `#ch9`); the build only warns. Change them to `[[why-planes-fly#ch8|...]]` at registration if wanted, and add it to related pages.
- `page.json` has no status; `tests/models.cjs` asserts that, so flip the check at registration.
- Subtopic `engineering/flight`, stage senior.

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| momentum-collision > rocket-equation-delta-v | foundation | ch1, ch2 |
| exp-log > rocket-equation-delta-v | foundation | ch2: logs turn multiplying into adding |
| newton-laws > rocket-equation-delta-v | foundation | ch1: action and reaction |
| rocket-equation-delta-v > staging-mass-ratio | foundation | ch4 |
| gravity-orbits > gravity-turn-ascent-losses | foundation | ch3, ch5 |
| rocket-equation-delta-v > gravity-turn-ascent-losses | foundation | ch5: the ledger |
| kinetic-theory > specific-impulse-nozzle | foundation | ch6: light molecules are faster |
| first-law-thermodynamics > specific-impulse-nozzle | foundation | ch6: expansion cools the gas |
| first-law-thermodynamics > reentry-heating | foundation | ch8: compression heats the air |
| mechanical-energy > reentry-heating | application | ch8 |
| staging-mass-ratio > booster-reuse-economics | foundation | ch9 |
| wrights-law-cost-curve > booster-reuse-economics | application | ch9: volume also cuts cost |
| booster-reuse-economics > spaceflight-frontier | application | ch10 |
| reentry-heating > spaceflight-frontier | application | ch10: recovering upper stages |

### Pages that should link back here
- gravity-orbits (step 1, step 5) → #ch3, #ch7
- momentum-collision (step 1) → #ch1
- exponents-logarithms (step 5) → #ch2
- why-planes-fly (ch8, ch9) → #ch1, #ch2
- inverted-pendulum (step 6) → #ch9
- newton-laws (step 5) → #ch3

## Sources (opened 2026-12-23 unless noted)
Flight data
- Saturn V AS-506 flight evaluation report, MPR-SAT-FE-69-9: tables 4-1, 4-2, 20-3, 20-5, propulsion sections https://ibiblio.org/apollo/Documents/lvfea-AS506-Apollo11.pdf (scanned; tables 4-1, 20-3 and 20-5 read as page images)
- SP-4029 ascent https://www.nasa.gov/wp-content/uploads/static/history/SP-4029/Apollo_11d_Ascent_Phase.htm ; entry (36,194.4 ft/s, 6.56 g) https://www.nasa.gov/wp-content/uploads/static/history/SP-4029/Apollo_18-40_Entry_Splashdown_and_Recovery.htm
- Burn to lunar orbit 73 h 5 min https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1969-059A
Physics and engines
- NASA Glenn https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/rocket-thrust-equation/ , /specific-impulse/ , /ideal-rocket-equation/
- ERAU textbook (loss ranges, structure shares, specific impulses) https://eaglepubs.erau.edu/introductiontoaerospaceflightvehicles/chapter/rocket-performance/
- F-1 265 s, 16:1 https://engineering.purdue.edu/AAE/research/propulsion/Info/rockets/liquids/f1 ; solids https://engineering.purdue.edu/AAE/research/propulsion/Info/rockets/solids
- RS-25 418,000 / 512,300 lbf, 69:1, 2,994 psia (maker) https://l3harris.com/sites/default/files/2024-07/l3harris-ar-rs-25-spec-sheet.pdf
- Free fall on the station https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-microgravity-grades-5-8/
- Blunt body, shock compression https://www.nasa.gov/centers-and-facilities/ames/there-and-back-again-how-nasas-journey-to-the-moon-paved-a-path-home/
- 90% of the heat leaves through the shock with a blunt shape: NASA SP-4209, The Partnership, ch. 3 https://web.archive.org/web/20210309195052/http://www.hq.nasa.gov/office/pao/History/SP-4209/ch3-4.htm
- Electric propulsion 1,500–4,000 s: search extracts of NASA/JPL papers only (Hall up to about 2,000 s in flight, NSTAR 3,100 s, NEXT 4,100 s); the papers themselves returned 403
Vehicles and recent events
- Long March 5 https://www.chinanews.com/gn/2019/12-27/9045657.shtml
- Falcon 9: 17.4 t with recovery https://spaceflightnow.com/2023/01/26/falcon-9-starlink-5-2-coverage/ ; 37th flight https://www.space.com/space-exploration/launches-spacecraft/spacex-starship-record-37th-booster-flight-100-falcon-9-launches/amp/ ; landing steps https://inverse.com/article/33904-how-spacex-lands-a-falcon-9-rocket-in-6-steps
- 22.8 t (maker) https://web.archive.org/web/20240101125410/https://www.spacex.com/vehicles/falcon-9/ ; "max capability on fully expendable vehicle" https://web.archive.org/web/20231208111711/https://www.spacex.com/media/Capabilities&Services.pdf (this sheet prints 22,000 kg beside 50,265 lb; 50,265 lb is 22,800 kg)
- Zhuque-3 first stage about 70% of cost (maker, via Xinhua) https://www.news.cn/politics/20260819/1a901f63eb2c43fd9793eaf6849bce47/c.html
- ULA's ten flights: the Inverse article below, quoting others
- New Glenn's second flight of a first stage https://satnews.com/2026/04/19/blue-origin-achieves-first-booster-reuse-but-satellite-enters-off-nominal-orbit/ ; new engines https://news.rthk.hk/rthk/en/component/k2/1851700-20260420.htm
- Cost shares, maker's claims (Musk 2018, 2020) https://inverse.com/innovation/spacex-elon-musk-falcon-9-economics
- Launch counts https://planet4589.org/space/stats/launches.html
- Long March 10B https://scientificamerican.com/article/chinas-long-march-10b-rocket-successfully-launches-and-lands-in-a-global-spaceflight-milestone
- Zhuque-3 https://spaceflightnow.com/2026/08/19/landspace-becomes-first-commercial-chinese-company-to-land-an-orbital-class-booster/
- Zhuque-3 reported to have fallen after a fire (secondary; NASASpaceflight refused the fetch, Spaceflight Now confirms only the fire) https://www.ventureatlas.org/news/2026-08-24-landspace-zhuque3-booster-fire-collapse
- Starship flight 16, both stages caught 21 and 22 December 2026 https://spaceflightnow.com/2026/12/22/double-catch-historic-milestone-for-spacexs-revolutionary-starship-launcher/
- 2030 target for a Chinese landing (30 October 2025) https://m.thepaper.cn/newsDetail_forward_31854221
- Starship flight 15 https://aerospaceamerica.aiaa.org/spacex-achieves-first-starship-tower-catch/ ; no refuelling test yet https://aerospaceglobalnews.com/news/spacex-catches-starship-upper-stage-first-time-flight-15/
- Artemis II https://www.nasa.gov/missions/artemis/nasa-on-track-for-future-missions-with-initial-artemis-ii-assessments/ ; Artemis III https://www.nasa.gov/missions/artemis/nasas-artemis-iii-mission-to-test-future-moon-lander-operations/
- China's crewed lunar plan https://news.cgtn.com/news/2026-11-01/China-unveils-detailed-two-launch-plan-for-first-manned-moon-landing-1RIAlmmOVgI/p.html

- Geostationary height 35,786 km: agrees with the live page gravity-orbits (step 5); the test checks that it gives one sidereal day

## The writer's own settings, said so on the page
- Ch4: identical stages, 8% structure, 3.3 km/s. Ch6: ratio of specific heats 1.2, chamber 7 MPa; "tears away" flag below 40% of outside pressure (rule of thumb).
- Ch5: drag-coefficient curve, straight-line pitch in two segments, constant flows. Second-stage flow is the report's less 0.8% (pressurising gas that stays on board; matches tables 20-3), same thrust. Steering 14°, 33.5°, 0° was chosen for two targets only: stage 1 ends at 66 km, orbit near 190 km. The ramps are chosen too: from 12 s to first-stage cut-off, and from second-stage ignition to 699 s, which is the real cut-off time. The page says so. Engine start and stop times are flight inputs, except the last cut-off, which is an output. Ground speed at launch is the measured 408.6 m/s resolved along the 72.058° azimuth.
- Ch9: 24% payload given up (17.4 against 22.8 t).

## Tests
`node engineering/flight/how-rockets-reach-orbit/tests/models.cjs`: hand momentum sums, standard-atmosphere tables, a second ascent integrator in Cartesian coordinates, flight values not used for steering (speeds, ranges and the final time are the real tests; stage 2 heights are partly fixed by the two targets, and weight in orbit repeats the time), known misses recorded (max q 10% high and 6 s early, range at orbit 35 km long), F-1 and RS-25 thrust ratios, textbook transfer to geostationary orbit, Apollo 11's burn towards the Moon, reuse bills added one by one.
`tests/browser.cjs`: zh and en at 1280, 390, 320, reduced motion except en at 390, polls until each canvas is in view and drawn.

## Reviewer, please look at
1. Chapter 5's comparison with the flight, and whether the page is clear about which values were chosen.
2. Chapter 8's 1% estimate (removed in review: no source found for Apollo).
3. Chapter 10's dates.

Status 2026-12-23 (writer)

## Status 2026-12-23 (reviewer)
READY. Ascent, staging, transfer orbits and entry figures recomputed with separate code; flight inputs and results read from the AS-506 report by OCR and from SP-4029.
Changed: ch5's second stage burned 3.5 t too much, now corrected, with the start angle re-chosen (33 to 33.5) for the same two targets; range at orbit is now 35 km long (it matched before only because two errors cancelled), and the test records that as a known miss; ch5 lists every chosen setting, labels ground-relative and space-fixed speeds, and says what the match does and does not show; ch7 two-burn claim and the narrow Moon window; ch8's own 1% estimate replaced by NASA SP-4209's 90%; ch9 maker's figures and rival claims; ch10 updated for Starship flight 16, New Glenn and Zhuque-3's fall after landing.
Not opened in review (refused automated fetches): Space.com on the 37th flight (search extracts from AIAA and Spaceflight Now agree), the ERAU textbook, NASA papers on electric thrusters (extracts only). The peak air load of 35.2 kPa was garbled in the OCR but follows from the report's nominal 724.7 plus its difference 10.5 lbf/ft².
Ch10 needs a fresh look if registration slips past January 2027: reflights of Long March 10B, Zhuque-3 and Starship were all planned soon.
Verified-By: Claude Code (claude-opus-5-6), independent reviewer; facts, models, zh/en text, browser at 1280/390/320, canvas sweep

## Status 2026-12-23 (registrar)

Registered as engineering/flight, stage senior. All 14 proposed edges added after checking each against its chapter; `wrights-law-cost-curve` is a connection, because
ch9 names volume as a second, separate saving. The plain links in ch1 and ch2 are [[why-planes-fly#ch8]] and [[why-planes-fly#ch9]] now, and why-planes-fly is a related page.
page.json status is live and the matching model check changed with it. The tag 轨道 / Orbits is 入轨 / Reaching Orbit, so that a search for 轨道 reaches the orbit lessons.
Search names added: 火箭, "rocket", "how do rockets work"; 失重 and "weightlessness" on newton-laws; "orbital velocity" on gravity-orbits.
Back-links added on gravity-orbits (steps 1 and 5), momentum-collision (step 1), exponents-logarithms (step 5), why-planes-fly (ch8, ch9), inverted-pendulum (step 6)
and newton-laws (step 5).
