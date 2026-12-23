# BRIEF: how-gps-finds-you

Question: how does a phone that only listens know where it is, and why does it go wrong between tall buildings?
Answer: travel time times the speed of light gives distances; a fourth satellite solves for the phone's own clock error. In streets some satellites are blocked and others arrive as echoes, so the position is pushed across the street.

## Chapters
1 distance from travel time · 2 the clock and the fourth satellite, worked example in the plane · 3 a signal below the noise (lab) · 4 satellite geometry (lab) · 5 error budget and percentiles (lab) · 6 streets (lab) · 7 relativity and "11 km a day" (lab) · 8 indoors and tunnels (lab) · 9 who knows where you are; jamming and spoofing · 10 four systems, centimetres, authentication, low orbit (Dec 2026) · 11 what to do when the dot drifts; GCJ-02.
Change from G21: the brief wanted the basics recapped in three sentences because inside-a-phone covers them. The task asked to build them up, so chapters 1 and 2 do, with a hand example instead of repeating that page's three-circle lab.

## For the registrar
- Titles follow keywords-261223/REPORT.md.
- `how-rockets-reach-orbit` was not registered in this clone, so chapter 1 links to it with a raw relative link (`#ch7`); the build warns. Change to `[[...]]` once it is live.
- relativity, kepler-orbits and kalman are being rebuilt: linked to the page only.
- page.json has no status, and tests/models.cjs asserts that; flip the check at registration.
- carrier-phase-rtk and satellite-navigation-frontier share the anchor #ch10.
- Subtopic tech/networks, stage senior. Six concepts plus the frontier one; ids and aliases checked against site-registry.json (the bare alias "multipath" belongs to a storage concept, so it is "GPS multipath" here).

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| gps-pseudorange-clock-bias > satellite-geometry-dilution | foundation | ch2, ch4 |
| gps-pseudorange-clock-bias > multipath-urban-canyon | foundation | ch6 |
| convolution > spread-spectrum-correlation | foundation | ch3 |
| friis-link-budget > spread-spectrum-correlation | foundation | ch3 |
| doppler-effect > spread-spectrum-correlation | foundation | ch3: the second thing to search for |
| least-squares-pseudoinverse > satellite-geometry-dilution | foundation | ch2, ch4 |
| satellite-geometry-dilution > ionospheric-delay-correction | foundation | ch5: budget times HDOP |
| spread-spectrum-correlation > multipath-urban-canyon | foundation | ch6: short chips separate echoes |
| satellite-geometry-dilution > multipath-urban-canyon | foundation | ch6 |
| gravitational-time-dilation > gps-pseudorange-clock-bias | application | ch7 |
| dead-reckoning-drift > indoor-positioning-fusion | foundation | ch8 |
| kalman > indoor-positioning-fusion | foundation | ch8 |
| spread-spectrum-correlation > carrier-phase-rtk | foundation | ch10 |
| ionospheric-delay-correction > carrier-phase-rtk | foundation | ch10 |
| multipath-urban-canyon > satellite-navigation-frontier | application | ch10 |

### Pages that should link back here
- inside-a-phone (#gps) → #ch4, #ch6
- what-travels-through-empty-space (ch9) → #ch3
- convolution (step 3) → #ch3
- what-is-a-black-hole (ch6) → #ch7
- latitude-longitude → #ch11 (GCJ-02 section)
- kalman → #ch8

## Sources (opened 2026-12-23 unless noted)
Systems
- IS-GPS-200N https://archive.gps.gov/technical/icwg/IS-GPS-200N.pdf (codes, −158.5 dBW, 10.2299999954326 MHz, oval-orbit term, 50 bit/s, 1,500-bit frame)
- GPS SPS Performance Standard, 5th ed. https://www.gps.gov/sites/default/files/2025-07/2020-SPS-performance-standard.pdf (table 3.2-1 slots, 8 m / 13 m 95%, URE 2.0 m, time 30 ns, PDOP ≤ 6 at least 98%, eccentricity up to 0.02, ionosphere model "better than 50%" in A.4.9). Signal in space only.
- https://www.gps.gov/gps-accuracy (4.9 m phone figure, no percentile given there; 0.643 m) ; https://www.gps.gov/faq (lighthouses, cannot locate your phone)
- 4.9 m is a mean: van Diggelen and Enge, Stanford PNT Symposium slides, November 2015, slide 11 (open sky mean 4.9 m, city/town mean 16.8 m, 1,087 experiments) https://web.stanford.edu/group/scpnt/pnt/PNT15/2015_Presentation_Files/I15-vanDiggelen-GPS_MOOC-Smartphones.pdf ; the ION GNSS+ 2015 paper that gps.gov cites was not opened (the site refuses automated visits)
- Satellites in use, 23 December 2026: GPS https://www.navcen.uscg.gov/sites/default/files/gps/almanac/current_yuma.alm (32 entries, 32 with health 000, week 402 = 2450) ; Galileo https://www.gsc-europa.eu/system-service-status/constellation-information (32 listed, 27 usable) ; BeiDou https://www.chinanews.com.cn/gn/2026/07-31/10670024.shtml (50 operating in orbit) ; GLONASS status page refuses automated visits, no count given
- Timing users https://archive.gps.gov/applications/timing/ ; clock-rate field a_f1: IS-GPS-200N table 20-I (16 bits, 2^-43 s/s)
- BeiDou OS PS 3.0 http://en.beidou.gov.cn/SYSTEMS/Officialdocument/202110/P020211014595952404052.pdf
- Galileo OS SDD 1.3 https://www.gsc-europa.eu/sites/default/files/sites/all/files/Galileo-OS-SDD_v1.3.pdf ; HAS SDD 1.0 https://www.gsc-europa.eu/sites/default/files/sites/all/files/Galileo-HAS-SDD_v1.0.pdf (targets)
- OSNMA https://www.euspa.europa.eu/newsroom-events/news/testing-operations-galileo-osnma-service-now-available-users ; limits https://www.gsc-europa.eu/node/7832
- GLONASS OS PS 2.2 https://glonass-iac.ru/upload/docs/stehos/stehos_en.pdf
- Ionosphere https://gssc.esa.int/navipedia/index.php/Ionospheric_Delay
- L5 code 10.23 Mbps against 1.023: https://gssc.esa.int/navipedia/index.php/GPS_Signal_Plan ; carrier phase to a few millimetres: https://gssc.esa.int/navipedia/index.php/Carrier_Phase_Ambiguity_Fixing
- Low orbit https://www.esa.int/Applications/Navigation/ESA_s_Celeste_broadcasts_first_navigation_signal_from_low_Earth_orbit
Solver example
- J. Raquet, ICTP workshop 2012 https://indico.ictp.it/event/a11159/session/28/contribution/18/material/0/0.pdf
Relativity
- Ashby and Nelson 2009 https://tf.nist.gov/general/pdf/2444.pdf ; Ashby 1997 (NTS-2) https://arxiv.org/pdf/gr-qc/9702010 ; Ashby 2002 ("more than 11 km") https://courses.washington.edu/ega/more_papers/GPS_relativity.pdf
Cities and phones
- Wang, Groves, Ziebart https://www.cambridge.org/core/product/A146E3A7E0F01D777C31B4D93291ECF2/core-reader (24.77% to 54.50% in the abstract, 54.39% in the text)
- Adjrad, Groves https://www.cambridge.org/core/product/7A8E0DFB8DC82EC5AADD74C5D94166E5/core-reader (Sony 33.7 m, u-blox 25.9 m; along 10.9, across 23.5)
- Ng, Zhang, Hsu https://navi.ion.org/content/68/4/727 (experiment 3: L1 6.32 m, L5 1.46 m)
- Google (maker) https://android-developers.googleblog.com/2020/12/improving-urban-gps-accuracy-for-your.html
- Android 68% radius https://developer.android.com/reference/android/location/Location ; Wi-Fi round trip https://source.android.com/docs/core/connect/wifi-rtt ; assistance https://developer.android.com/guide/topics/sensors/gnss ; Apple https://support.apple.com/en-us/102515
Jamming and spoofing
- FCC 13-106 https://transition.fcc.gov/eb/Orders/2013/FCC-13-106A1.html (paragraph 4 gives the driver's own explanation; the page does not name the driver)
- Black Sea https://www.maritime-executive.com/editorials/mass-gps-spoofing-attack-in-black-sea ("has not been confirmed" is on the page)
- https://www.easa.europa.eu/en/newsroom-and-events/press-releases/easa-and-iata-publish-comprehensive-plan-mitigate-risks-gnss ; https://www.easa.europa.eu/en/newsroom-and-events/press-releases/easa-and-eurocontrol-publish-joint-action-plan-ensure-safe
GCJ-02
- Amap https://lbs.amap.com/api/javascript-api-v2/guide/transform/convertfrom
- Drafting notes for the revision of GB 20263 https://yanqitong.cn/uploads/20250213/3474e641fbe480d092aec1c873e9a206.docx (a copy on a third-party site; dates and "spatial position technical processing"). The standard itself was not opened. Neither document names GCJ-02, and the page says so; it gives no offset size and no formula.
- Draft for comment, February 2025 https://yanqitong.cn/uploads/20250213/aea2a050dc3daa0ee1eb267cae84160d.docx (sections 4.1, 4.2; the official notice, reposted: https://www.secrss.com/articles/75650)
- List of state secrets in surveying, 自然资发〔2020〕95号, item 3 https://www.gov.cn/zhengce/zhengceku/2020-07/08/content_5525075.htm
Privacy and phones: approximate location https://developer.android.com/develop/sensors-and-location/location/permissions ; IP address https://policies.google.com/technologies/location-data ; photos https://support.apple.com/guide/personal-safety/manage-location-metadata-in-photos-ips0d7a5df82/web ; emergency calls https://eena.org/advanced-mobile-location/ ; tunnel beacons https://support.google.com/waze/partners/answer/9416071
General knowledge, no source opened: quartz off by a microsecond is ordinary; surveyors, farm machinery and drones use carrier phase.

## The writer's own settings, said so on the page
- Ch3: 460 K receiver noise, a 2 dB noise figure (the GPS preset of what-travels ch9; the first draft had 580 K, which is that page's mobile-phone link), carrier and data bits known, seeded noise.
- Ch4: the four layouts. Ch5: 25 TECU, 1.5 m noise, 40° mean height, shell at 350 km, 0.3 m troposphere left over, broadcast model removes exactly half.
- Ch6: street 24 × 25 m, six cross-street and four along-street satellites, mirror walls.
- Ch7: a made-up fixed spot (30° N, 120° E), 10° mask, satellites at the standard's reference slots at its epoch, first visible satellite for "just one", seeded orbit phases for the oval term.
- Ch8: speed profile, sensor bias 0.02 m/s², 5 m fixes, filter noise values, beacon 3 m.

## Tests
`tests/models.cjs`: Raquet's seven satellites at every iteration with residuals; the plane quadratic by hand; first ten chips of codes 1–19 against the interface specification, Gold-code values; HDOP and VDOP closed forms; PDOP availability against the performance standard; ionosphere cancellation; percentiles by drawing points; street paths rebuilt with mirror images and satellites at 20,000 km, solved by the nonlinear solver; relativity rate against 4.4647e-10 and the factory frequency (with the performance standard's 26,559.8 km orbit the model gives 4.4645e-10, a difference in the fourth decimal that changes nothing on the page; an orbit of 26,561.75 km, my inference for what the published figure used, gives 4.4647e-10); NTS-2; tunnel growth against ½bt²; prose numbers; app.js never uses geolocation or sends anything.
`tests/browser.cjs` (port 19005): zh and en at 1280, 390, 320; reduced motion except en at 390; drives every lab; Geolocation is trapped and must stay unused.

## Reviewer, please look at
1. Chapter 7: whether "position off by 3 cm, time off by 38.6 µs" is clear, and whether the reasons for correcting anyway are fair.
2. Chapter 5: two frequencies losing on a quiet day depends on my 1.5 m noise setting.
3. Chapter 11: wording on GCJ-02.
4. Chapter 6: the mirror-wall model gives errors that jump; real streets are messier.

Status 2026-12-23 (writer): complete, checks run on the final build, not registered.

## Review 2026-12-23
Recomputed with separate code (numpy, own formulas): relativity 45.68 − 7.21 + 0.10 = 38.57 µs a day, 11.56 km a day; all clocks together 3.3 cm at the page's spot, 1 to 5 cm for most other places and times, 8.9 cm at most in 1,500 draws; one satellite 4.1 to 10.5 km at the page's spot. Assumptions now on the page: clocks set at one moment, no later corrections, broadcast orbits right. Chapter 5: break-even noise 1.24 m at 25 TECU, break-even electron count 30 at 1.5 m. Chapters 2, 3, 4, 6 and 8 agree with hand or brute-force versions; Raquet's example agrees with the lecture notes.
Changed: 4.9 m is a mean; the ending of chapter 7 (the page had said the system would be useless without relativity, against its own argument); noise setting and mirror walls labelled; London sites and phone figures; Google's two percentages; Newark motive from the FCC; BeiDou messages and emergency calls in chapter 9; dated satellite counts; GCJ-02 from the draft standard and the 2020 list.
Live pages: inside-a-phone and what-is-a-black-hole give 45.7, 7.2 and about 38 or 38.5 without the ground clock's motion, which chapter 7 explains. what-travels-through-empty-space: the noise setting now matches its GPS link. kalman: agrees. relativity, kepler-orbits, latitude-longitude and how-rockets-reach-orbit say nothing about satellite navigation or GCJ-02, so nothing conflicts. Every linked anchor exists; no concept id or alias collides with site-registry.json.
Not verified: the 2006 text of GB 20263 and whether its revision has been issued; the conference paper behind 4.9 m; satellites in use for GLONASS; the GLONASS performance standard (its site refuses automated visits, opened by the writer only).

Status 2026-12-23 (reviewer): READY.
Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable), independent reviewer; scope: full read in zh and en, sources opened, every lab recomputed, model, browser and canvas checks, 320 px screenshots in both languages.
