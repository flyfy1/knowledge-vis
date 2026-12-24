# BRIEF · engineering/machines/how-elevators-work

电梯会突然坠落吗？ / Can an Elevator Fall? Brief: R4-4 in kg-1222/round-4/PLAN.md, rules in kg-1222/round-3/WRITER-TASK.md and kg-1222/WRITER.md.
Written by Claude Code (claude-opus-5-6). Sources were opened while writing (December 2026); the log is below.

Question: if the ropes break, what stops the car? Answer: the set of ropes has 7.6 to 12 times the strength needed; if all go, the governor and safety gear
clamp the car to its rails without electricity. It has failed (Hong Kong 2013), and the cause was maintenance.

## For the registrar

- **New subtopic** `engineering/machines` 机械 / Machines (proposed in PLAN.md, the lead decides).
- `page.json` has **no `status`**; `tests/models.cjs` asserts that. Flip both at registration.
- 5 concepts plus the frontier. Ids and aliases checked against site-registry.json and atlas/data.js. Owned elsewhere and not claimed: 安全系数 / safety factor
  (why-bridges-stand), 调速器 / governor (how-electricity-reaches-you), 失重, 爱因斯坦电梯 / Einstein's elevator (how-gravity-bends-time, newton-laws), 电梯算法 (how-sata-works).
- Built in a shallow clone of reg-repo main at 74d0ee6d. No live page had a lab on these six topics; why-bridges-stand#ch5 has breaking length for a bridge span, so lab 8 adds the car, the code factor and real elevator rope.

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| lever-pulley > elevator-counterweight | foundation | ch1, ch2: a fixed pulley saves nothing, the weight opposite does |
| elevator-counterweight > traction-sheave-capstan | foundation | ch3: the two weights set the tension ratio the wheel must hold |
| safety-factor-fatigue > overspeed-governor-safety-gear | connection | ch4: factor for the whole set, and ropes that wear together |
| mechanical-energy > overspeed-governor-safety-gear | foundation | ch5: braking takes up speed and height |
| equivalence-principle > overspeed-governor-safety-gear | contrast | ch6: the falling lift of physics against the real one |
| stress-strain > hoist-rope-length-limit | foundation | ch8: strength over weight |
| poisson-process > elevator-dispatch | foundation | ch9: random arrivals |
| ncq-rotational-scheduling > elevator-dispatch | connection | ch9: the same idea of serving on the way |
| hoist-rope-length-limit > elevator-frontier | foundation | ch10: carbon fibre, no ropes |
| elevator-counterweight > elevator-frontier | contrast | ch10: ropeless cars have none |

### Pages that should link back here

- lever-pulley (steps 3, 4) → #ch2
- newton-laws (step 5, scale in a lift) → #ch6
- how-gravity-bends-time (ch1, ch2) → #ch5 or #ch6
- why-bridges-stand (ch5) → #ch8; (ch7) → #ch4
- how-sata-works (ch5) → #ch9
- poisson-process → #ch9

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | Independent check |
|---|---|---|---|
| 2 | Choose a counterweight | difference of weights | worst case 550 against 2,000 kg; best value by trying all |
| 3 | Grip | e^(fα), groove factor of EN 81-50 | sum over 200,000 small arcs; cosine pressure integrated; Mellor: f 0.2, limit 1.87; Revitt: f 0.185 |
| 5 | Cut ropes, safety gear | free fall to the trip speed, 0.1 s, constant deceleration | time steps of 10 µs; braking work = ½v² + g·d (the car still descends), not kinetic energy alone; section 3035 stopping distances give 1 g to 0.18–0.34 g |
| 6 | Jump | relative velocity | time steps in the ground's frame; 24.3 and 3.1 m/s |
| 8 | Hanging rope | number of ropes for the factor, ropes' weight included | ropes counted against the factor at every setting; same wire as why-bridges-stand |
| 9 | Morning rush | every passenger followed, seeded | Sorsa: S 9.4, H 12.6, 184.6 s, 156 people; enumeration; one car, two floors, 8 cases; M/D/1 waiting time; "the queue grows" checked at every setting on a five-hour rush |

Every setting of every lab is run through the test to see that its result sentence holds.

## Inputs chosen, not sourced

Car 1,000 kg, rated load 1,000 kg; hard stop 1 m/s²; friction range 0.05–0.15; 0.1 s before the gear bites; constant braking; 30 m of shaft; 0.6 m above the head; ideal wire and carbon with the
rope's breaking force (1,770 MPa and 7,850 kg/m³, 2,500 MPa and 1,600 kg/m³, as in why-bridges-stand); grouping rule (longest wait first, three floors a trip); 30 mornings, seeds from 20261224.

## Source log

| Claim | Opened |
|---|---|
| ch5 governor, at least 115%, 500 → 625 ft/min | https://www.dir.ca.gov/title8/3036.html |
| ch5 stopping distances, mechanical application | https://www.dir.ca.gov/title8/3035.html |
| ch4 rope factors 7.6 to 11.9, three ropes | https://www.dir.ca.gov/title8/3042.html ; definition for the whole set: …/3107.html |
| ch1 hydraulic elevator, definition | https://www.dir.ca.gov/title8/3009.html ; low buildings: https://www.tkelevator.com/us-en/company/insights/how-exactly-does-a-hydraulic-elevator-work.html (vendor) |
| ch2 counterweight 45–50%; ch4 factor of at least 12; ch4 North Point | https://www.emsd.gov.hk/filemanager/en/content_794/Report_North_Point_Incident.pdf (July 2013) |
| ch4 five devices, "plunge" feeling, 12 times (zh and en differ); ch11 | "Misconceptions about Lift Plunge": https://www.emsd.gov.hk/filemanager/video/en/upload/39/Mscncptns_Lift_Plunge.pdf and …/video/sc/upload/39/Mscncptns_Lift_Plunge.pdf (undated) |
| ch11 Hong Kong | https://emsd.gov.hk/filemanager/tc/content_826/RP_Guidebook_Lift_Instltn%20(renew).pdf (2012 edition, Chinese, p. 28) |
| ch11 death of a caretaker | https://www.labour.gov.hk/eng/osh/pdf/Safety_Alert_Stuck_Lift_Feb12.pdf |
| ch11 Beijing | https://scjgj.beijing.gov.cn/zwxx/2024zcwj/202506/t20250609_4109645.html (9 June 2025) |
| ch11 New York | https://www.nyc.gov/site/buildings/safety/elevator-safety.page (© 2025) |
| ch11 Singapore | https://www1.bca.gov.sg/guidelines-and-requirements/lift-and-escalator-safety/ (page last updated 24 December 2026) |
| ch11 British Columbia | https://blog.technicalsafetybc.ca/stuck-elevator-3-things-you-must-know (28 August 2019) |
| ch11 United Kingdom | https://www.woking.gov.uk/council-tenants-leaseholders/keep-your-council-home-safe/lift-stairlift-safety-council-homes ; https://www.london-fire.gov.uk/about-us/services-and-facilities/false-alarms-and-lift-calls/non-emergency-lift-call-charges (opened by the reviewer, 24 December 2026) |
| ch7 city archive | https://www.archives.nyc/blog/2019/10/18/the-empire-state-plane-crash-july-28-1945 (opened by the reviewer) |
| ch3 grip, example, stuck car | N. Mellor, 4th Symposium on Lift and Escalator Technologies, https://liftescalatorlibrary.org/paper_indexing/papers/00000063.pdf (equations read from the page image) |
| ch3 second check (tests only) | Revitt, …/papers/00000020.pdf |
| ch5 China 2025 totals | https://www.samr.gov.cn/tzsbj/qktb/tb/art/2026/art_2097ad373c6543218a2d3fc110d84caa.html (13 April 2026) |
| ch5 joint tests after Mile | State Administration for Market Regulation notice, October 2023, https://www.gov.cn/zhengce/zhengceku/202310/content_6912566.htm |
| ch5 passengers at work, 1992–2003 | Bureau of Labor Statistics data, as compiled by McCann and Zaleski, CPWR, revised July 2006, https://www.elcosh.org/record/document/1232/d000397.pdf |
| ch1, ch5 history (second-hand) | https://www.americanheritage.com/node/53800 (1978); https://www.asme.org/topics-resources/content/elisha-graves-otis |
| ch7 1945 (second-hand; no official report found) | http://www.elevator-world.com/magazine/archive01/9603-002.htm through web.archive.org/web/20110710181241 (1996); https://guinnessworldrecords.com/world-records/73541-longest-fall-survived-in-a-lift-elevator ; https://www.guinnessworldrecords.com/news/2023/10/how-an-elevator-attendant-survived-a-1-000-ft-fall-down-the-empire-state-building-759670 (2023); https://99percentinvisible.org/episode/the-view-from-the-79th-floor/transcript/ (2014) |
| ch8 elevator rope, 13 mm: 74.3 kN, 57.5 kg per 100 m | https://www.certex.de/en_GB/download/productpage/48807 (Certlift 8F, December 2026) |
| ch8 500 m, Antony Wood | https://news.cision.com/kone-oyj/r/new-kone-ultrarope-tm--elevator-hoisting-technology-enables-the-next-big-leap-in-high-rise-building-design,c2738376 (10 June 2013) |
| ch8 moving masses, Burj Khalifa 504 m, changing elevators, shutdown in wind (news; KONE's figures) | https://www.theregister.com/2013/06/18/ultrarope_to_enable_1000_meter_buildings/ |
| ch9 round trip, 79%, 103 s | J. Sorsa, 10th Symposium on Lift and Escalator Technologies, https://liftescalatorlibrary.org/paper_indexing/papers/00000200.pdf |
| ch9 bunching | S. Tanida, https://arxiv.org/abs/2012.12571 (v3, 2021) |
| ch10 Jeddah Tower order, over 630 m | https://www.kone.com/en/news-and-insights/releases/kone-to-equip-jeddah-tower--the-world-s-tallest-building-to-be-in-saudi-arabia-with-people-flow--solutions-2025-10-08.aspx |
| ch10 116 floors, 466 m, late 2028 (news) | https://gulfnews.com/business/property/jeddah-tower-crosses-116-floors-completion-timeline-moves-1.500699924 (6 October 2026) |
| ch10 Shanghai Tower 20.5 m/s | https://web.archive.org/web/20170803125335/http://www.mitsubishielectric.com/news/2016/1209-b.html (9 December 2016; live address gives 404) ; 24 m/s: https://amp.cnn.com/cnn/style/article/worlds-fastest-tower |
| ch10 MULTI | https://www.tkelevator.com/uk-en/products/multi/ (© 2026, vendor); prototype since 2017: https://propmodo.com/the-future-of-elevators-has-gone-sideways/ |

## Not verified at the source, or left out

- No official report on the elevator of 1945 was found; the page says so, names both accounts and computes nothing from them.
- Chicago 2018, deaths in New York and the Parker House test of 1879 were seen only in news or magazines and are not on the page.
- "Press all the buttons, brace against the wall" appears in Chinese media quoting a fire station; no source gives tests, so it is not on the page.
- No chance of falling is given. The Chinese notice doesn't say how many accidents were falling cars and has no number of rides.
- ch10: "no report found" of MULTI in an ordinary building, or of an independent energy comparison, is the result of a search, not proof.
- Textbook statements without a page number: drum, screw and rack elevators; ropes wear and grip changes; ropes must be accelerated.

## Reviewer: check these first

- Labs 5 and 6 (the brief's labs 3 and 4), then chapters 7 and 11: each agency's wording and date.
- The brief said "work of braking = kinetic energy lost"; the page and the test add the height lost while braking.
- ch4: the saying "each rope can hold the car" is tested by division; California's factor is for the whole set.
- The factor 12 differs between the Chinese and English EMSD scripts (rated total weight, rated load); the page says so.
- tests/prose.json pins the prose numbers against later change; it is written from the bindings, so it is not an independent check.

## Status 2026-12-24 (writer)

Draft complete in both languages: 11 chapters, 6 labs, 11 diagrams, 39 bound numbers. Not independently reviewed, not registered.

- `node scripts/build-pages.cjs engineering/machines/how-elevators-work --check` → outputs match the sources (draft warning expected)
- `tests/models.cjs` → `7578/7578 model checks passed`
- `tests/browser.cjs --sweep` (port 19069; zh and en at 1280, 390, 320; reduced motion at 1280 en and 390 zh) → `503/503 browser checks passed`; canvas sweep `PASS: 2209 canvas states`
- Looked at in screenshots: every lab at 320 px in its starting state (en) and a switched state (zh); labs 3, 5 and 9 at 1280 zh; all diagrams at 390 en; the page top at 1280 and 390.

## Status 2026-12-24 (reviewer): READY

Read cold in Chinese, then English. Core argument and all six models hold; numbers of labs 5 and 9 recomputed with a separate script.

- Corrected or added: deaths at work split into workers (173) and riders (68), with causes; no claim about ropes, which the CPWR report does not count. Lab 6 now explains why a jump made too early lands faster (24.5 against 24.3 m/s), and ch6 why ch5 gives 24.4. Ch7: city archive and the podcast's older version added. Ch9: Tanida's model is two cars, down traffic. Ch11: United Kingdom added, British Columbia dated, what the bodies say when someone is ill. Mitsubishi release re-sourced.
- Not opened: the Bureau of Labor Statistics itself (403; figures are from the CPWR report), any newspaper of 1945.
- Not on the page, not required by the plan: 1857 passenger elevator, Siemens 1880, date of steel ropes.
- All seven source concepts of the proposed edges exist in the registry of releases 16 to 21; the eleven links go to sections that say what the text promises.

Verified-By: Claude Code (claude-opus-5-6), separate review session; cold read zh and en, main sources reopened, labs 5 and 9 recomputed, model, browser and canvas checks, labs at 320 px
