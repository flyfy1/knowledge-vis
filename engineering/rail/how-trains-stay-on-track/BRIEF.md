# BRIEF: how-trains-stay-on-track

Question: a train has no steering wheel, so what keeps it on two narrow rails?
Answer: tapered wheels fixed to one axle steer themselves back to the middle. The flange is mainly a backup, and guides on tight curves. The same taper makes the axle sway, so springs, banking, welded rail and ballast each do a part.

## Chapters
1 flanges · 2 tapered wheels (lab: three wheel shapes) · 3 turning without a differential (lab: cone on a curve) · 4 banked curves (lab) · 5 hunting and critical speed (lab: one axle with springs and creep) · 6 derailment (lab: Nadal's limit) · 7 gaps and welded rail · 8 ballast (no model, said on the page) · 9 maglev (lab: one lifting magnet) · 10 the fastest trains, December 2026 · 11 what to hear and feel on board.
Six labs, nine diagrams.

## For the registrar
- New subtopic `engineering/rail`: add `{ id: "rail", name: { zh: "铁路", en: "Rail" } }` to engineering in pages.config.js. Stage senior.
- Ballast has its own concept, track-ballast (#ch8). To stay within six concepts plus the frontier, track-cant was dropped: it has the least search value, and chapter 4 is still found through the page text. If an eighth concept is allowed, bring back track-cant (#ch4; aliases 弯道超高, 外轨超高, 欠超高, 摆式列车; superelevation, cant deficiency, why are railway curves banked, tilting train) and the edge projectile-circular > track-cant : foundation.
- magnetic-force from the plan's link list is not linked: chapter 9 needs magnets and electromagnetic-induction instead.
- page.json has no status. tests/models.cjs accepts a draft or `live`.
- Six concepts plus the frontier one; ids and aliases were compared with the clone's site-registry.json by script, no clash. 临界速度 belongs to energy-systems-critical-power. PAIRED CHANGE for the registrar, in one commit: in how-v8-runs-javascript, concept v8-tiered-pipeline, change the zh alias "Maglev" to "V8 Maglev 编译器" (its English alias "Maglev JIT" can stay); then add "maglev" to the English aliases and "磁浮" to the Chinese aliases of magnetic-levitation here. Adding them first fails this page's alias test.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| projectile-circular > flange-climb-derailment | foundation | ch4, ch6: overturning at speed |
| conical-wheelset-steering > hunting-oscillation | foundation | ch2, ch5 |
| eigen > hunting-oscillation | foundation | ch5: shrink or grow |
| structural-dynamics-damping > hunting-oscillation | seeAlso | ch5: self-excited motion |
| continuous-welded-rail > track-ballast | seeAlso | ch7, ch8: ballast holds the hot rail |
| stress-strain > continuous-welded-rail | foundation | ch7 |
| euler-buckling > continuous-welded-rail | foundation | ch7: buckled track |
| magnets > magnetic-levitation | foundation | ch9 |
| feedback > magnetic-levitation | foundation | ch9: control |
| electromagnetic-induction > magnetic-levitation | foundation | ch9: the superconducting kind |
| magnetic-levitation > rail-frontier | foundation | ch10 |

### Pages that should link back here
- how-an-engine-moves-a-car (#ch4, differential) → #ch3
- projectile-circular (#step3) → #ch4
- resonance → #ch5 (what resonance is not)
- why-bridges-stand (#ch3 buckling, #ch6 flutter) → #ch7, #ch5
- inverted-pendulum → #ch9
- electromagnetic-induction (#step2) → #ch9

## Sources (opened 2026-12-24)
Wheels and motion
- Wickens, Dynamics and the APT: https://apt-p.com/AHWDATAPT.htm . 7 mm clearance; why wheels were coned; model-track experiments; worn wheels; creep; growth and critical speed; slip and flange rubbing on sharp curves; stability against curving; 1/10 g; 10 to 15 degree remark; cant about 6 degrees; tilt 9 degrees, about 40 per cent. Stephenson 1821 is SECOND-HAND from here.
- Practical Engineering 2023: https://practical.engineering/blog/2023/10/3/why-are-rails-shaped-like-that (1:20, contact like a small coin)
- Antali, Stepan, Hogan 2015: https://www.mm.bme.hu/~antali/pub/J1_Antali_2015_arch.pdf (Klingel 1883; the formula is approximate)
- History review 2020, first part read: https://link.springer.com/article/10.1007/s11044-020-09735-z (Carter 1916, Matsudaira 1952, Wickens)
- Meisinger 1999: https://scielo.br/j/jbsms/a/SrWCQb4f5MyBwfKsgxPdxxv/?lang=en , DOI 10.1590/S0100-73861999000300009. Solid axle, 53.2 m/s (191.5 km/h), which the paper takes from Gasch and Knothe, Klingel and Meisinger 1992. The reviewer read the page itself: every parameter and all matrix entries used here match. Its "loose wheelset" (wheels turning separately) does not hunt, but has a positive real eigenvalue at every speed, so an error grows.
Curves, derailment
- 49 CFR 213: https://www.govinfo.gov/content/pkg/CFR-2023-title49-vol4/pdf/CFR-2023-title49-vol4-part213.pdf (213.57, 213.103, Appendix A table 1)
- World Bank 2019, Chinese edition, table 4.1 (7,000 m; slab track; settlement at most 1.5 cm)
- Nadal: https://rosap.ntl.bts.gov/view/dot/9128/dot_9128_DS1.pdf (0.66 and 0.79 at 60 degrees). The 1896 original: https://annales.ensmp.fr/numeros/Ann_1896_S09_10.pdf , pages 274 to 277, opened by the reviewer. On page 275 Nadal wrote X (f + tan i) against the weight, with i from the vertical; the present formula also counts the sideways part of friction and is stricter
- RAIB 07/2014: https://www.era.europa.eu/system/files/2023-08/140331_R072014_Ordsall_Lane_Junction_23012013.pdf (14 mph; 178 m; no check rail; 0.55; under 10 per cent; oiled rail 0.12; about 62 degrees)
- RAIB digest 04/2019: https://assets.publishing.service.gov.uk/media/5cbecd7be5274a4598558066/D042019_190418_Doncaster.pdf (13 mph; 207 m, parts under 200; 62 against 68 to 70 degrees)
- RAIB 04/2018, full report: https://assets.publishing.service.gov.uk/media/5a9561ffe5274a5b849d3b3a/180228_R042018_Lewisham.pdf
- RAIB seminar slides 2023, classes of derailment: https://assets.publishing.service.gov.uk/media/65563338d03a8d001207faae/Derailment_mechanism.pdf
- NTSB RAR-16/02: https://www.ntsb.gov/investigations/AccidentReports/Reports/RAR1602.pdf (106 in a 50 mph curve; overturning 98 mph; 8 passengers died, 185 taken to hospital; probable cause and the missing train control)
- Liu and others, IHHA 2013 (RailTEC, University of Illinois): broken rails or welds about 15 per cent of US Class I mainline freight derailments, 2001 to 2010
Rail and ballast
- Network Rail: https://www.networkrail.co.uk/stories/why-rails-buckle-in-britain/ and its page on buckled rail and summer heat (27 °C; 20 °C above air; paint 5 to 10 °C; slab about four times the cost)
- Expansion of steel: https://www.engineeringtoolbox.com/linear-expansion-coefficients-d_95.html
- Indraratna and others 2006: https://opus.lib.uts.edu.au/bitstream/10453/9243/1/2008007736OK.pdf ; Guo and others 2022: https://doi.org/10.1016/j.conbuildmat.2022.128218
Maglev and the frontier
- https://spectrum.ieee.org/faster-than-a-speeding-bullet-train ; https://sites.tufts.edu/eeseniordesignhandbook/?p=1568 ; https://japan.go.jp/tomodachi/2017/spring2017/the_japanese_technology.html
- CR450: https://www.globaltimes.cn/page/202612/1375655.shtml and https://news.cgtn.com/news/2026-12-05/The-world-s-fastest-high-speed-train-completes-design-finalization-1SCw3msl2Zq/p.html (makers' own figures); 453 km/h on test: Xinhua, https://en.people.cn/n3/2025/1022/c90000-20380329.html
- TGV: https://www.foxnews.com/story/french-train-hits-357-mph-breaking-world-speed-record (AP: 357.2 mph = 574.9 km/h, given as about 575; larger wheels, 31,000 V, banking adjusted)
- 603 km/h: Guinness World Records
- Chuo line: https://www.nippon.com/en/japan-data/h02838/ and https://www.bernama.com/tv/news.php?id=2636405 (Kyodo)
- 700 km/h: https://www.stdaily.com/web/gdxw/2025-12/25/content_453172.html . 800 km/h: https://www.stdaily.com/web/gdxw/2025-12/26/content_453680.html (1,110 kg, 5.3 s)
- Shanghai, 300 km/h since May 2021: https://www.wanderinchina.com/en/destinations/shanghai/transport/maglev/ , a travel guide, SECOND-HAND, said on the page
Not opened or not found: Wickens's handbook chapter, NASEM reports, the TSI rules. The web search allowance ran out; later checks opened known addresses only.
General knowledge, no source opened: paper cups, marbles, paper clip, shopping trolley, clack counting, the feel of a curve in a cup, platform advice.

## Models and checks
- Contact points are 1.5 m apart everywhere. The plan's leads mixed this with the 1.435 m gauge, so its numbers (1,100 m, 16.1 m, 22.8 m) become 1,150 m, 16.5 m and 23.3 m.
- ch5: 53.1 m/s against the published 53.2. Known difference 0.14 m/s. Growth and frequency from the simulated motion agree with the characteristic roots; with negligible springs the weave tends to Klingel's length. The conicity of 0.2 is the paper's, steeper than a new 1:20 wheel.
- ch4: the cant sum matches the US rule table (65, 76 and 113 mph). Rigid carriage; the 1.6 m centre of gravity is the writer's own.
- ch6: RAIB 07/2014, paragraph 98, puts the old profile 25 per cent below the modern one at 0.55; the formula gives 25.3.
- ch6: the lab never says "derails", only that the limit is passed.
- ch9: point magnet, no coil delay.
- After changing tools/diagrams.cjs run it once before a plain build.

Status 2026-12-24 (writer): draft finished, checks listed in the hand-over message. Not registered.

Status 2026-12-24 (reviewer): READY. Six labs recomputed with separate code; accident text checked against RAIB 07/2014, RAIB digest 04/2019, the full RAIB 04/2018 and NTSB RAR-16/02. Built and tested in a clone of reg-repo main at 74d0ee6d. Not opened by the reviewer: the 2020 review in Multibody System Dynamics (login page), so the dates for Carter (1916) and Matsudaira (1952) rest on the writer; Indraratna and Guo on ballast; Engineering ToolBox; IEEE Spectrum. Liu and others was read in the draft of July 2012. That some low-floor trams use separately turning wheels is general knowledge, no source opened. Shanghai's 300 km/h is still second-hand and says so on the page.
Verified-By: Claude Code (claude-opus-5-6, thinking unavailable), independent review of text, sources, models and browser checks
