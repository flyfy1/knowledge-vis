# BRIEF: why-ships-float

Question: tens of thousands of tonnes of steel float, yet a few narrow openings sank the Titanic. Why?
Answer: a hull settles until it has pushed aside its own weight of water, and stays upright while buoyancy moves further to the low side than weight does. Water that gets in takes both away: it runs to the low side, pulls one end down and climbs over bulkheads.

## Chapters
1 steel lump and steel box · 2 displacement, draught, load lines (lab: load a ship) · 3 centre of gravity, centre of buoyancy, metacentre · 4 righting arm and the point of no return (lab: heel a ship and let go) · 5 rolling, stiff and tender ships (lab) · 6 free surface (lab: water on a car deck) · 7 watertight compartments, Chinese ships (lab: a barge in eight compartments) · 8 the Titanic: 1912 sums, disputed steel, rivets, break-up (lab: simplified Titanic) · 9 ferries and cargo ships that capsized · 10 open questions, December 2026 · 11 what to look at on a ship.
Six labs, nine diagrams.

## For the registrar
- New subtopic `engineering/ships` (approved in the round 3 plan): add it to pages.config.js. Suggested names: 船舶 / Ships.
- `buoyancy-archimedes` owns the law itself; chapter 1 states it in one paragraph and links there. Its concept already holds the aliases "why do ships float", "why do boats float", 船为什么不会沉, 船为什么能浮起来. REVIEWER: move "why do ships float", 船为什么不会沉 and 船为什么能浮起来 to this page: in ONE step delete them from buoyancy-archimedes and add them to concept `displacement-draught` here (REGISTRY.json does not contain them yet, so nothing clashes until the move). "why do boats float" can stay with buoyancy-archimedes, whose #step4 "Why do steel ships float when steel sinks?" should then link to this page (#ch1, #ch3).
- page.json has no status, and tests/models.cjs asserts that; flip the check at registration.
- Six concepts plus the frontier one. Ids and all aliases were compared with the clone's site-registry.json by script: no clash ("load line" belongs to load-line-decoupling, so this page uses "ship load line").

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| buoyancy-archimedes > displacement-draught | foundation | ch1, ch2 |
| density > displacement-draught | foundation | ch1, ch2: sea and river |
| lever-pulley > metacentric-height | foundation | ch3: the righting arm |
| metacentric-height > righting-arm-curve | foundation | ch3, ch4 |
| metacentric-height > free-surface-effect | foundation | ch6 |
| resonance > ship-stability-frontier | foundation | ch5, ch10 |
| displacement-draught > watertight-subdivision | foundation | ch7: lost buoyancy |
| watertight-subdivision > progressive-flooding | foundation | ch7, ch8 |
| righting-arm-curve > ship-stability-frontier | foundation | ch10 |

### Pages that should link back here
- buoyancy-archimedes → #ch1, #ch3
- float-sink → #ch2
- resonance → #ch5
- inverted-pendulum → #ch3
- how-fluids-flow (#ch9, ships) → page
- why-bridges-stand (#ch5, square and cube) → #ch2

## Sources (opened 23 and 24 December 2026)
Titanic
- British Wreck Commissioner's report 1912: https://www.gutenberg.org/ebooks/39415 and https://www.titanicinquiry.org/BOTInq/BOTReport/botRepFlooding.php (also botRepStructure, botRepFinEff, botRepGradEff, botRepObserv). 852.5 × 92.5 ft, draught 34 ft 7 in, 52,310 tons; 15 bulkheads, 16 compartments; any two adjoining flooded leaves 2 ft 6 in to 3 ft; four forward float, five do not; bulkhead abaft No. 5 to C deck would have kept her afloat; doors open aft would have lengthened her life "somewhat"; "The ship did not break in two"; pumps 5 × 250 + 3 × 150 tons an hour; 2,201 aboard, 1,490 lost.
- Wilding's evidence: https://www.titanicinquiry.org/BOTInq/BOTInq19Wilding03.php (questions 20422, 20423: 12 square feet, 16,000 tons, about 40 minutes, 25 ft head). One answer in the transcript says 500 feet and then 200; the area and the later deposition support 200. Deposition: https://www.titanicinquiry.org/lol/depositions/wilding02.php (compartment by compartment; a hypothetical plan, not the order of that night).
- Foecke 1998, NIST-IR 6118: https://archive.org/details/metallurgyofrmst6118foec
- US Senate report 1912, https://www.titanicinquiry.org/USInq/USReport/AmInqRep03.php : 2,223 aboard, 1,517 lost.
- Six openings, 12 to 13 sq ft, 1996 expedition: news report of 8 April 1997, https://www.deseret.com/1997/4/8/19305597/did-small-holes-in-hull-doom-titanic/ , and NIST, https://www.nist.gov/pao/nist-reveals-how-tiny-rivets-doomed-titanic-vessel . Both SECOND-HAND; the survey data and Hackett and Bedford 1997 were not found.
- Break-up: Woytowich 2012, https://www.scientificamerican.com/blog/guest-blog/how-did-titanic-really-break-up/ (one author's view). Wreck found in two pieces in 1985: Foecke 1998.
- Professional Mariner, https://professionalmariner.com/marine-forensics-deep-revelations/ : SECOND-HAND, for the six slits (sound-wave studies of 1996 and 1998) and for the view that the steel was not brittle. Foecke was a member of the same panel, so this is a later account and not a rival group. It credits the 12 square feet to Bedford and Hackett; the figure is Wilding's.
- Halpern, https://www.titanicology.com/FloodingByCompartment.html : SECOND-HAND for Hackett and Bedford 1997, whose paper was not found. Used only to judge the model, not on the page.
Stability
- US Naval Academy, EN400 notes 2020: https://www.usna.edu/NAOE/_files/documents/Courses/EN400/EN400_Course_Notes_Summer_2020.pdf (example 4.4; chapter 4 problem 33, the barge; stiff and tender; GM 5 to 8% of beam)
- IMO, 2008 Intact Stability Code, MSC.267(85): https://wwwcdn.imo.org/localresources/en/KnowledgeCentre/IndexofIMOResolutions/MSCResolutions/MSC.267(85).pdf
- Load lines: https://www.imo.org/en/About/Conventions/Pages/International-Convention-on-Load-Lines.aspx , https://oceanservice.noaa.gov/facts/plimsoll-line.html , https://www.law.cornell.edu/cfr/text/46/42.13-30 . SOLAS 1914: https://www.imo.org/en/KnowledgeCentre/ConferencesMeetings/Pages/SOLAS.aspx
Chinese ships
- Green and others 1997: https://museum.wa.gov.au/maritime-archaeology-db/sites/default/files/no._1_china_1997.pdf (Quanzhou ship, about 1277, 12 bulkheads, limber holes about 250 × 90 mm, no plugs found; Marco Polo quoted there)
Accidents
- Herald of Free Enterprise, 193 dead: https://www.gov.uk/maib-reports/flooding-and-subsequent-capsize-of-ro-ro-passenger-ferry-herald-of-free-enterprise-off-the-port-of-zeebrugge-belgium-with-loss-of-193-lives (the 1987 report says at least 188). Formal investigation: https://assets.digital.cabinet-office.gov.uk/media/54c1704ce5274a15b6000025/FormalInvestigation_HeraldofFreeEnterprise-MSA1894.pdf
- Estonia, joint commission 1997: https://onse.fi/estonia/chapt01.html , https://onse.fi/estonia/chapt21.html . 852 = 989 aboard less 137 survivors. Final report of the preliminary assessment, December 2025 (Estonia, Sweden, Finland), OPENED by the reviewer: https://shk.se/download/18.4687375319b230b9ea9a7/1765884979411/S-200_20%20ESTONIA%20-%20MV%20ESTONIA%20Final%20Report%20-%20ONLINE2.pdf (chapter 8 conclusions; 4.1.1 certification).
- Sewol: Central Maritime Safety Tribunal ruling 2026-1 (중앙해심 제2026-1호, posted 6 April 2026), OPENED by the reviewer, 174 pages in Korean. Search the case name 세월호 at https://www.kmst.go.kr/web/verdictList.do?menuIdx=121 . Cargo about 2,214 t against 1,077.53 t (p. 62, 63), ballast about half (p. 56), rudder then steering gear (p. 105), seven doors and manholes open (p. 106 to 109). The list marks it as under appeal in court on 24 December 2026.
- Sewol, no longer used on the page: NEWS REPORTS of April 2025, https://cm.asiae.co.kr/en/article/2025041413510416103 and https://www.koreajoongangdaily.com/korea/malfunctioning-steering-system-poor-stability-caused-sewol-ferry-disaster-new-govt-probe-finds/12046654 . They disagree on the cargo (2,214 and 2,021 tons); the ruling settles it.
- Golden Ray, NTSB MAR-21/03: https://www.ntsb.gov/investigations/AccidentReports/Reports/MAR2103.pdf
- Bayesian, MAIB 22/2026: https://www.gov.uk/maib-reports/foundering-of-the-sailing-yacht-bayesian-with-the-loss-of-seven-lives (the address used before is the page of the 2025 interim report) (73° for the probable loss condition; the interim annex has 70.6°)
Recent
- https://www.worldshipping.org/containers-lost-at-sea , https://www.marin.nl/en/jips/toptier , https://dmaib.com/reports/2021/maersk-essen-loss-of-cargo-on-16-january-2021 (summary page only), https://www.imo.org/en/OurWork/Safety/Pages/ShipDesignAndStability-default.aspx (text stops in 2020)
Not opened or not found: the full DMAIB report, Hackett and Bedford 1997, the JOM articles on the steel. The web search allowance ran out during research; later checks opened known addresses only.
General knowledge, no source opened: plank, canoe, home experiments, ballast keels, stability from width, container stacking, tanker tanks, treatment of an angle of loll, the one-line mechanism of parametric rolling.

## Models and checks
- After any change to tools/diagrams.cjs or models.js run `node engineering/ships/why-ships-float/tools/diagrams.cjs` first: a plain build does not run it, only `--check` does.
- Sections: exact polygon hydrostatics. Checked against KM = T/2 + B²/12T, the three KM values of the EN400 barge and EN400 example 4.4.
- Flooding: lost buoyancy with trim, 400 slices. No worked flooding example with trim was found in a textbook, so it is checked against the closed form for a midship compartment, T·L/(L − μl), and a separate added-weight iteration.
- Titanic: hull formula with one constant fitted to displacement only. Bulkhead positions are estimates except the one at the forward end of the boiler rooms; moving any one of the 15 by 10 ft changes nothing (tests/models.cjs). It reproduces the report's results for four, five and six compartments and for bulkheads to C deck. Known difference: smallest margin for two adjoining compartments about 0.4 m, against 0.76 m in the report. Three adjoining are lost in more places than Hackett and Bedford found (second-hand).
- Chosen by the writer: all sizes of the ships in chapters 2, 4, 6 and 7, damping and 3° wave slope in chapter 5.

Status 2026-12-24 (writer): draft finished, checks listed in the hand-over message. Not registered.

Status 2026-12-24 (reviewer): READY. Corrected: Sewol rewritten from the 2026 ruling; Estonia brought up to the December 2025 report; Herald 188 and 193; Titanic numbers from both inquiries, lifeboat places, the 1996 sound survey dated and marked second-hand, two rivets of 3 million, the C deck statement; the 0.4 m against 0.76 m margin now stands beside the lab with its meaning; gross tonnage kept apart from displacement; Chinese bulkheads softened; the link to the Bayesian report. Recomputed with separate code: EN400 example 4.4 (0.754 ft, 2.84 ft) and chapter 4 problem 33, loll 21.8°, roll periods, ferry at 20 cm, barge.
Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable), independent reviewer: cold read in both languages, sources opened, models recomputed, model and browser tests, canvas sweep, labs seen at 320 px
