# BRIEF · engineering/structures/how-buildings-survive-earthquakes

高楼怎么抗震？ / How Do Buildings Withstand Earthquakes? Brief: R20 in kg-1222/round-3/BRIEFS-13-24.md, rules in kg-1222/WRITER.md.
Written by Claude Code (claude-opus-5-6). Sources were opened while writing (December 2026); the log is below.

Question: the ground shakes, so why doesn't the building fall? Answer: it stays off the ground's rhythm, gives way in chosen places and is
tied together at every floor. Codes aim at lives, not at an undamaged building.

## For the registrar

- `page.json` has **no `status`**; `tests/models.cjs` asserts that. Flip both at registration.
- 6 concepts plus the frontier. Ids and aliases checked against site-registry.json and atlas/data.js. Owned elsewhere and not claimed:
  调谐质量阻尼器 / tuned mass damper, 阻尼器 (why-bridges-stand); 烈度, 软地基放大, 地震预警, 地震预测 (what-magnitude-means); 韧性, 脆性与延性 (stress-strain).
- `records.js` (33 KB) holds a published ground record under **CC BY 4.0**; credit, licence and changes are in the file and in the page footer.
  It was made once by tools/make-records.cjs from the two downloaded files, which are not in the repository, so it is not a `generators` entry. Steps to rebuild it are below.
- Built in a clone of reg-repo.

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| resonance > earthquake-response-spectrum | foundation | ch2, ch3: one resonance curve becomes a curve over all periods |
| intensity-attenuation > earthquake-response-spectrum | connection | ch1, ch2: shaking at a place, not magnitude, pushes the building |
| stress-strain > ductility-energy-dissipation | foundation | ch4: the stretch after yielding |
| safety-factor-fatigue > ductility-energy-dissipation | contrast | ch4: accepting damage instead of adding margin |
| ductility-energy-dissipation > soft-storey-mechanism | foundation | ch5: yielding helps only if it is spread out |
| earthquake-response-spectrum > soil-liquefaction-amplification | connection | ch3, ch6: rock and lake mud under one earthquake |
| earthquake-response-spectrum > base-isolation | foundation | ch8: a longer period moves the building along the curve |
| structural-dynamics-damping > damper-wind-vs-earthquake | foundation | ch9: same damper, steady push against a short one |
| ductility-energy-dissipation > earthquake-engineering-frontier | foundation | ch10: from "standing" to "usable" |
| earthquake-prediction > earthquake-engineering-frontier | contrast | ch10: no dates, so buildings must be ready |

### Pages that should link back here

- why-bridges-stand (ch6, tuned mass damper) → #ch9
- what-magnitude-means (ch3, intensity and soft ground) → #ch2 or #ch6; (ch4, early warning) → #ch11
- resonance → #ch2
- frequency-response (step 5) → #ch3
- materials-science (step 1) → #ch4
- seismic-waves → #ch2

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | Independent check |
|---|---|---|---|
| 2 | One building, two grounds | one mass, exact step for a push straight between samples | closed form for a sine push from rest; half step gives a quarter of the error; separate Newmark integrator |
| 3 | Response spectrum | the same for 121 periods, 5% damping | Takai et al. 2016: stated peaks 241 and 250 cm/s², 99 and 108 cm/s; Figure 6 peaks near 3.5 s and 6 s, heights read by eye off the figure |
| 4 | Yielding spring | elastic–perfectly plastic | explicit integrator with 1/200 of the step |
| 5 | Three storeys, one weak | 3 yielding storey springs | periods: closed form for equal storeys, determinant scan for weak ones; finer steps |
| 8 | Bearings | two masses, 15% damping in the bearings | 1/(r² − 1), so 1/8 at r = 3; rigid-building limit equals one mass |
| 9 | Damper in wind and quake | Den Hartog, 2% mass, tower damping 1% | tuning 0.980, 8.4%, peak √(1 + 2/μ) ≈ 10; curve equals why-bridges-stand/models.js; separate integrator |

Every setting of every lab is run through the test to see that its result sentence holds.

### Ground record

Gorkha, Nepal, 25 April 2015, Mw 7.8. KTP on rock, TVU on lake sediment, east–west. Files: https://ndownloader.figshare.com/files/7101215 (KTP,
doi 10.6084/m9.figshare.c.3614981_D3.v1) and /7101245 (TVU, …_D4.v1), both CC BY 4.0. Changes: mean removed; response of the over-damped sensor
divided out (h = 26, f0 = 3 Hz, from the authors' data paper); 0.02–0.05 Hz and 15–20 Hz ramps; 50 samples a second; 80 s; 0.1 cm/s². Full-rate data
gives 246 and 255 cm/s² at KTP, 99 and 107 cm/s at TVU; the shipped version gives 232 cm/s² at KTP because of the 15–20 Hz filter. Labs start at 0.2 s, where the
shipped spectrum is 0.87 g against 0.89 g at full rate. **No Mexico City 1985 record with a clear licence was found, so Mexico City is told from the NBS
report and the lab uses Kathmandu; the page says so.**

#### Rebuilding records.js (done by the reviewer on 2026-12-24: byte-identical)

1. Article: Takai et al. 2016, doi 10.1186/s40623-016-0383-7, "distributed under the terms of the Creative Commons Attribution 4.0 International License". Figshare collection
   3614981 holds its additional files; its API (api.figshare.com/v2/articles/4375112 for file 2) also gives CC BY 4.0.
2. Download into an empty folder: https://ndownloader.figshare.com/files/7101215 as ktp.dat (sha256 cbff994077f91ce99a21246f5e54885d5e5906f4923715718a0af0060a4b72ef) and .../7101245 as tvu.dat (sha256 9980950716fadd594cc47b86453a1dae2c0d09fd54b7b514cd09e3194fc7305f). Each has about
   30 comment lines, then 100 samples a second: time, north, east, up in cm/s², "Data not corrected for sensor's response"; h = 26, f0 = 3.0 Hz are in the header.
3. In a copy of this directory (the tool overwrites records.js and tests/records-ns.json): `node tools/make-records.cjs <folder>/ktp.dat <folder>/tvu.dat`.
4. Compare with `cmp`; then run tests/models.cjs.

## Inputs chosen, not sourced

100-tonne floor at 0.3 g; 5% damping (1% for the tower, 15% for bearings); three equal storeys of 3 m, 0.5 s, yield 0.35 of the weight; base slab 1/4 of the
building's mass; made-up wind (60 random sines, seed 20261224); the lab thresholds between sentences; the 6 m house in lab 8.

## Source log

| Claim | Opened |
|---|---|
| ch2, ch6 Kathmandu record, periods 3–5 s, no towers or isolated buildings in the valley, S-wave speeds, about tenfold | https://eprints.lib.hokudai.ac.jp/repo/huscap/all/60622/EPS%202016%2068(1).pdf ; sensor: https://www.nature.com/articles/s41597-022-01634-6 (2022) |
| ch2 Mexico City: 400 km, Ms 8.1, 2 s, damage by height, 3 to 5 times the lava stations, 0.12 s per storey | https://nvlpubs.nist.gov/nistpubs/Legacy/BSS/nbsbuildingscience165.pdf (1987; table 5.1 read from the page image) |
| ch2 periods of short and tall buildings; ch4 aims, 10% and 3%; ch10 | FEMA P-749 (2010), web.archive.org copy of 22 March 2025 |
| ch4 three levels, 63%, 10%, 2–3%; ch11 intensity 6 to 9 | https://gf.cabr-fire.com/article-15543.htm (GB/T 50011—2010, 2024 edition) |
| ch5 Tangshan, 242,000 dead, 7.8, intensity 11 | http://www.npc.gov.cn/zgrdw/huiyi/lfzt/fzjzf/2008-08/27/content_1446612.htm (National People's Congress, 2008) |
| ch5 Tangshan, the houses (second-hand) | https://isl.cas.cn/kxcbn/kpwz/202007/t20200728_6798981.html (2020) |
| ch5 Kobe | https://web.pref.hyogo.lg.jp/kk42/pa20_000000015.html (final count of 19 May 2006) ; https://www.bousai.go.jp/kyoiku/kyokun/hanshin_awaji/data/detail/1-1-2.html ; …/1-1-3.html |
| ch5 Wenchuan, dead and missing | https://news.sina.cn/sa/2008-09-25/detail-ikftpnny4058155.d.html (State Council Information Office) |
| ch4 Japan, two levels of the 1981 standard | https://www.bousai.go.jp/kaigirep/hakusho/h20/bousai2008/html/honbun/1b_2s_3_01_3.htm (Cabinet Office white paper, 2008) |
| ch5 Wenchuan, students (head of the education department); no case found so far (head of the construction department, about buildings in general) | http://news.cctv.com/china/20090507/105047.shtml |
| ch5 Wenchuan, education department's reasons | http://www.china.org.cn/china/wenchuan_earthquake/2008-05/29/content_15535635.htm |
| ch5 Wenchuan, engineers | Miyamoto et al., survey of damaged school and hospital buildings, miyamotointernational.com ; https://www.iitk.ac.in/nicee/wcee/article/WCEE2012_1189.pdf (Rodgers 2012) |
| ch5 law of 2008 | http://www.npc.gov.cn/zgrdw/huiyi/lfzt/fzjzf/2008-12/29/content_1496449.htm |
| ch5, ch6 Türkiye | https://eerc.metu.edu.tr/sites/eerc.metu.edu.tr/files/dmam_report_2023_kahramanmaras-pazarcik_and_elbistan_earthquakes_report_final_eng.pdf (2023) |
| ch5 Türkiye, 53,537 dead | https://www.icisleri.gov.tr/bakanimiz-sayin-ali-yerlikaya-6-subat-depremlerine-iliskin-mesaj-yayimladi (Interior Ministry, 6 February 2024) |
| ch5, ch6 Mashiki by year built; terrace and low ground | https://www.nilim.go.jp/lab/hbg/0930/pdf/text.pdf ; https://www.mlit.go.jp/common/001287789.pdf (2016) |
| ch6 liquefaction | usgs.gov/faqs/what-liquefaction (web.archive.org, 2024) |
| ch7 brackets | http://qks.cqu.edu.cn/html/cqdxxbcn/2015/3/201503005.htm (full text) ; http://manu36.magtech.com.cn/Jwk_tmgcxb/CN/abstract/abstract161.shtml (abstract) |
| ch7 rocking and slipping frames (second-hand, review section) | https://zdxb.nuaa.edu.cn/zdgcxb/article/html/202502013 (2025) |
| ch7 damage to old timber buildings (abstract) | https://pubs.cstam.org.cn/article/doi/10.13197/j.eeed.2022.0303 |
| ch7 "magnitude 10.1" model (news) | https://en.people.cn/n3/2017/0727/c90000-9247511.html |
| ch7, ch10 ten-storey timber (news article) | https://temblor.net/temblor/test-results-are-in-tallwood-building-a-resounding-success-15987/ (2024) |
| ch8 Lushan hospital | https://www.chinanews.com/gn/2013/04-27/4772897.shtml |
| ch8 Northridge hospitals (by isolation engineers) | http://db.nzsee.org.nz/2012/Paper093.pdf |
| ch8 E-Defense | https://www.iitk.ac.in/nicee/wcee/article/WCEE2012_1269.pdf |
| ch9 Taipei 101 | https://jase.tku.edu.tw/jase/wp-content/uploads/2026/08/05-10302_1185_V17i2.pdf (Tuan and Shang 2014) ; https://www.motioneering.ca/our-work/taipei-101 |
| ch9 Taipei 101, the design firm's own words | https://www.thorntontomasetti.com/project/taipei-101 |
| ch9 the skeleton of Taipei 101 | https://www.structuremag.org/article/dynamic-loading-solutions-in-taipei-101/ |
| ch9 Osaka | usgs.gov/programs/earthquake-hazards/science/55-story-tall-building-and-after-earthquake-retrofit, "55-Story Tall Building Before and After Earthquake Retrofit" (26 March 2018, web.archive.org) |
| ch10 Christchurch | https://canterbury.royalcommission.govt.nz/Final-Report---Volumes-5-6-and-7---Summary-and-recommendations (2012) |
| ch10 functional recovery | https://nehrp.gov/pdf/NIST-FEMA%20Functional%20Recovery%20Report_Final.pdf (2021) |
| ch10 no prediction | USGS FAQ "Can you predict earthquakes?" (web.archive.org, 12 December 2026) |
| ch11 USGS; Ready.gov | usgs.gov/faqs/what-should-i-do-during-earthquake (web.archive.org, 22 December 2026) ; ready.gov/earthquakes (also the preparation advice at the end) |
| ch11 USGS, after an earthquake | usgs.gov/faqs/what-do-i-do-after-earthquake (web.archive.org, 2025); matches and turning the gas back on: usgs.gov/faqs/what-should-i-not-do-during-earthquake (web.archive.org, 2025) |
| ch11 tsunami | https://www.jma.go.jp/jma/kishou/know/jishin/tsunami_bosai/index.html ; https://www.ready.gov/tsunamis |
| ch11 Japan | https://www.data.jma.go.jp/eew/data/nc/koudou/koudou.html |
| ch11 China | https://yjgl.sz.gov.cn/zwgk/xxgkml/qt/tzgg/content/post_12507372.html (CEA guide, posted 20 November 2025) |
| ch11 "triangle of life" | usgs.gov/faqs/what-triangle-life-and-it-legitimate (web.archive.org, 2026) ; https://www.zgkpw.org.cn/truth/content_1752017.html (Science and Technology Daily, 15 July 2023) |
| ch11 numbers | China: https://www.gov.cn/ztzl/yjzn/content_562406.htm (2007) ; US: ready.gov/earthquakes ; gov.uk (updated 1 April 2025) ; https://digital-strategy.ec.europa.eu/en/policies/112 |

## Not verified at the source

- A paper by the design team of Taipei 101 was not found; the page quotes the firm's website and the later study by Tuan and Shang (2014).
- Ch9, "the ball needs time to start": this comes from the page's own one-mode lab, not from the Taipei 101 paper, which names higher modes. The law keeps the two apart.
- Ch4 hoops and "strong column, weak beam", ch6's three answers to bad ground, ch9's "spread dampers usually do more" and ch10's replaceable parts are textbook
  engineering without a separate source in this log.

## Reviewer: check these first

- ch9 and its lab against why-bridges-stand#ch6, and every sentence on what the Taipei 101 damper is for.
- ch11: anything that reads as advice on a real building; the wording of each agency; the differences between them.
- ch5 Wenchuan: official statements are given as statements and engineers' findings as findings, without a verdict between them.
- tests/prose.json pins the prose numbers against later change; it is written from the bindings, so it is not an independent check.
- Tangshan, Wenchuan, Kobe, Türkiye, Mexico City and Gorkha are not mentioned on what-magnitude-means, plate-tectonics or seismic-waves, so there is nothing to clash with.
- Chapters differ from the brief: timber (ch7), the four earthquakes (ch5) and what to do (ch11) were added; dampers and Taipei 101 share ch9.
- ch3: heights read by eye off Figure 6 of the paper (335, 80 and 170 cm/s).
- Lab 9: the damper's stroke is unlimited in the model; the page says so.

## Status 2026-12-24 (writer)

Draft complete in both languages: 11 chapters, 6 labs, 10 diagrams, 24 bound numbers. Not independently reviewed, not registered.

- `node scripts/build-pages.cjs engineering/structures/how-buildings-survive-earthquakes --check` → outputs match the sources (draft warning expected)
- `tests/models.cjs` → `552/552 model checks passed`
- `tests/browser.cjs --sweep` (port 19057; zh and en at 1280, 390, 320; reduced motion at 1280 en and 390 zh) → `400/400 browser checks passed`; canvas sweep `PASS: 1050 canvas states`
- Looked at in screenshots: every lab at 320 px in a starting or switched state, zh and en between them; all labs at 1280; all diagrams at 390 en, three in zh.

## Status 2026-12-24 (reviewer)

Verdict: READY.

Verified-By: Claude Code (claude-opus-5-6), a separate session. Scope: cold read zh and en; the source log reopened except the items under "Not verified"; records.js rebuilt byte for byte; numbers of all six labs re-derived with
separate Python code; live pages on magnitude, bridges, frequency response, resonance, plate tectonics compared where linked; labs looked at at 320 px. Not a review by a structural engineer.

Corrected: ch11 had nothing on what to do after the shaking or on tsunamis (added, with the differences between countries); the scope of the USGS remark on the "triangle of life"; who said what about construction quality in
Sichuan; tolls of Tangshan and Türkiye now from official pages; Japan's code aim added; two statements about the Lushan hospital that the cited report does not contain; the Taipei 101 design firm's own words; the 50% cut in wind
depended on one set of random numbers (60 others: 16% to 57%, middle 43%), now said on the page; the stated changes to the records completed.

Seen but not used: a 2019 article on the website of China's Ministry of Emergency Management (mem.gov.cn/kp/zrzh/201904/t20190401_366172.shtml) differs from the 2025 guide (spaces beside furniture, getting out of a car), so the page
follows the guide.

Checks: `566/566 model checks passed`; `400/400 browser checks passed`; canvas sweep `PASS: 1050 canvas states`; 27 bound numbers.

Not reopened: Miyamoto et al. (Sichuan schools), Zhou 2016, Yuan 2022, the 2025 review, the "magnitude 10.1" news report. Not verified: abstract-only and second-hand items stay marked as such on the page. The hoops, "strong column, weak beam" and "spread dampers usually do more" are general engineering statements without a page number
(FEMA P-749 chapters 3 and 4 cover load path, ductility, soft storeys, piles and energy dissipation).
