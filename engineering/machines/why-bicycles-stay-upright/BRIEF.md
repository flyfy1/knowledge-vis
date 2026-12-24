# BRIEF: why-bicycles-stay-upright

Question: a bicycle falls when it stops and stands when it rolls. What holds it up?
Answer: steering into the fall, which brings the wheels back under the weight. The rider does it, and at the right speed many bicycles do it alone. Gyroscopic effect and trail both help an ordinary bicycle, but neither is necessary and neither is sufficient. "Nobody knows" is a myth; what is open is a simple rule, how people control it, and what handles well.

## Chapters
1 no rider (lab: push the benchmark bicycle) · 2 gyroscopic effect (lab: take away spin, trail, front weight; the 2011 machine) · 3 the tilted fork · 4 countersteering (lab) · 5 how fast · 6 what the rider does · 7 gears (lab) · 8 where the power goes (lab) · 9 front brake (lab: load shift and pitchover) · 10 frontier, December 2026 · 11 learning to ride.
Six labs, seven diagrams (dg-zones and the sprockets in dg-gear are to scale).

## For the registrar
- Subtopic `engineering/machines` 机械 / Machines, the same new one as how-elevators-work. Stage senior.
- Six concepts plus the frontier: bicycle-pitchover (#ch9) was added to the brief's list. Ids and aliases were compared with the clone's site-registry.json by script, no clash.
- The `REGISTRY.json` files of why-things-keep-spinning, how-trains-stay-on-track and how-elevators-work (all in repo) were searched too: no shared id or alias.
- reg-repo was searched before building: no live page has a bicycle lab. how-an-engine-moves-a-car #ch4 only mentions bicycle gears.
- Page phrases (how do bicycles stay upright, 自行车为什么不会倒) are left to the page title and text, not given to a concept.
- page.json has no status; the draft warning in the build is expected.
- Links to add once live (then delete the slug from NOT_YET_LIVE in tests/models.cjs; the HELD list there stays):
  1. why-things-keep-spinning (release 22), ch2, second paragraph. zh: replace `写在“陀螺为什么不会倒”那篇里` with `见[[why-things-keep-spinning#ch6|陀螺为什么不会倒]]`. en: replace `is the subject of the essay on why spinning tops stay up` with `is explained in [[why-things-keep-spinning#ch6|why a spinning top does not fall over]]`. #ch6 is the top; its #ch9 is the short bicycle chapter and is the place that should link here.
  2. how-trains-stay-on-track (release 24), ch5, new sentence at the end of the paragraph that begins 用数字看差别 / "Numbers show the difference". zh: `火车正好相反：慢的时候晃动自己变小，[[how-trains-stay-on-track#ch5|超过某个速度，晃动反而越来越大]]。` en: `Trains are the other way round: at low speed a wobble dies out, and [[how-trains-stay-on-track#ch5|above a certain speed it grows]].`
- why-things-keep-spinning #ch9 covers the same ground in short and agrees with this page (steer into the fall; 2.3 m/s; 4 mm; neither necessary nor sufficient). It should link here.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| feedback > bicycle-self-stability | foundation | ch1, ch6 |
| eigen > bicycle-self-stability | foundation | ch5 |
| steering-trail > bicycle-self-stability | foundation | ch2, ch3 |
| bicycle-self-stability > countersteering | seeAlso | ch4 |
| lever-pulley > bicycle-gear-development | foundation | ch7 |
| gearbox-torque-wheel-force > bicycle-gear-development | seeAlso | ch7 |
| boundary-layer-drag > cycling-power-balance | foundation | ch8 |
| mechanical-energy > cycling-power-balance | foundation | ch8 |
| bicycle-self-stability > bicycle-frontier | foundation | ch10 |

### Pages that should link back here
- inverted-pendulum (#step2) → #ch6
- projectile-circular (#step3) → #ch4
- lever-pulley (#step2) → #ch7
- how-an-engine-moves-a-car (#ch4, which opens with a bicycle on a hill) → #ch7
- how-fluids-flow (#ch8, where drag grows with the square of the speed) → #ch8
- eigenvectors (#step2) → #ch5

## Sources (opened 2026-12-24)
Balance
- Meijaard, Papadopoulos, Ruina, Schwab 2007, doi 10.1098/rspa.2007.1857, read whole: http://bicycle.tudelft.nl/schwab/Publications/meijaard2007linearized.pdf . Table 1, equations 6.1 to 6.4, table 2, appendix A; Carvallo 1897, Whipple 1899; von Drais 1818; energy example (4.6 m/s, +0.022 m/s).
- Kooijman and others 2011, doi 10.1126/science.1201959: http://bicycle.tudelft.nl/stablebicycle/StableBicyclev34Revised.pdf and supporting text http://bicycle.tudelft.nl/stablebicycle/1201959SOMtext.pdf . S6.1 to S6.7, table 8.1, equation 10.1; trail 2 to 10 cm; Rankine 1869; "partly fortuitous". The range of trail is in the main text, not the supporting text.
- Meijaard and others 2011, Historical Review of Thoughts on Bicycle Self-Stability: http://bicycle.tudelft.nl/stablebicycle/StableHistoryv32Arend.pdf . Klein and Sommerfeld 1910 (chapter by Noether), Jones 1970, Drais coasting downhill (1819, 1832): SECOND-HAND, said in the footer. Drais's first ride on 12 June 1817: Wikipedia, Karl Drais.
- Schwab and Meijaard 2013, review: http://bicycle.tudelft.nl/schwab/Publications/schwab2013review.pdf . SECOND-HAND from here, said on the page: the 2008 validation (3 to 6 m/s), delays, Doyle 1988, treadmill observations, one validated rider model, no standard handling tests.
- Fajans 2000, Am. J. Phys. 68(7), 654–659: https://web.archive.org/web/2016id_/http://socrates.berkeley.edu/~fajans/pub/pdffiles/SteerBikeAJP.PDF . His hands-off demonstration is deliberately not passed on.
- Kirillov 2018: https://www.mdpi.com/1099-4300/20/7/502 (abstract and conclusions)
Power, gears, brakes
- Tengattini and Bigazzi 2018, PMID 29598811, ABSTRACT ONLY (CdA 0.559, SD 0.170; Crr 0.0077; 18.3 kg with cargo)
- https://pmc.ncbi.nlm.nih.gov/articles/PMC9453846/ , triathlon paper, 2022 (racer's CdA 0.21 to 0.224; Crr 0.004; 82 kg at 45 km/h 292 to 308 W; drafting 15 to 50 per cent; about 80 per cent of drag on the rider)
- Chain, press release 1999: https://www.sciencedaily.com/releases/1999/08/990819180058.htm
- NBSIR 75-786, 1975: https://nvlpubs.nist.gov/nistpubs/Legacy/IR/nbsir75-786.pdf , printed pages 3, 8, 9, 29, 53 (typical bicycle 0.60 / 0.85; 0.706 and 0.700 g; over 200 tests without pitchover; pitchovers at a friction coefficient of 1.22)
Safety bodies
- Hong Kong Transport Department, Road Users' Code, chapter 4: https://www.td.gov.hk/en/road_safety/road_users_code/index/chapter_4_for_cyclists/safe_cycling_/index.html (the Chinese text is the writer's translation of the English edition)
- Better Health Channel, Victoria: https://www.betterhealth.vic.gov.au/health/healthyliving/cycling-preventing-injury
- The Highway Code, rules 59 and 60: https://www.gov.uk/guidance/the-highway-code/rules-for-cyclists-59-to-82
Frontier, learning
- Haitjema and others 2026, doi 10.1016/j.iatssr.2026.02.001, read as preprint engrxiv 4003 (odds ratio 0.53 at 6 km/h; no significant difference at 10)
- Reijne and others 2025, Accid. Anal. Prev. 221, 108159; Reijne and others 2026, Traffic Safety Research 10, e000124; both read as files of https://repository.tudelft.nl/
- Bokser and others 2026: https://arxiv.org/abs/2602.22118 (ABSTRACT ONLY)
- Mercê and others 2023: https://shura.shu.ac.uk/31769/
Not opened, not used: SAE 2020-01-0876 (empty page), Cain and others 2016 on skilled riders (robot check), Wikipedia's worked bicycle (another machine).
General knowledge, no source opened: broom, saddle test in ch3, stairs and ramp, bus passengers, tram rails (Fajans also mentions them), wheel circumference about 2.1 m, that turbulent drag grows with speed squared.

## Models and checks
- ch1, ch2: built from the 25 numbers through appendix A. All 16 matrix entries agree with the printed ones to 1e-11, eigenvalues at 0 to 10 m/s to 1e-9, stable range 4.29238253634111 to 6.02426201538837 m/s. The simulated lean equals the sum of the four eigenmotions.
- ch2: the 2011 machine uses the printed matrices (stable from 2.26 m/s, printed as 2.3). Building them from table 8.1 gives 2.22, a rounding effect. The three published changes (no spin, trail −9 mm, front mass at 0.7 m) give no stable speed up to 20 m/s, as printed. Other slider positions are the writer's own calculation, said on the page.
- "Coasting" uses the equations with the speed of the moment; 0.1 m/s² is the writer's own.
- ch4: path solved from a chosen lean; integrating the pendulum along that path returns the lean. Starting wheel deviation 6 cm; Fajans gives under 6 cm for a similar case.
- ch7, ch8: energy balances close to 1e-6 W; the triathlon example gives 292 W for 0.21 m2 and 308 W for 0.224 m2, both as printed; 298 W with this page's chain loss.
- ch9: rigid block; 0.706 and 0.700 g reproduced.
- Every sentence under labs 1, 2, 4 and 9 is checked by sweeping the sliders.
- After changing tools/diagrams.cjs run it once before a plain build.

Status 2026-12-24 (writer): draft finished, checks listed in the hand-over message. Not registered.

Status 2026-12-24 (reviewer): READY. The 25-parameter matrices were rebuilt with separate code (mass matrix from the velocity of each body), and weave 4.292 and capsize 6.024 m/s, the 2011 machine's 2.26 m/s, the three removals, countersteering, gears, power and pitch-over recomputed. Built and tested in a clone of reg-repo main at 918eefc77. Corrected: the stopping distance was taken out of the braking lab; the triathlon comparison; Drais (1817, and what he is known to have known); trail as one help, not the cause; negative trail stated as minus 1 cm (at minus 0.5 cm a sliver near 2.8 m/s remains); 11 and 15 riders in the balance-assist test; the link on drag (#ch8) and on eigenvalues (#step2); history of the gyroscope and trail claims added. Not reopened by the reviewer: Kirillov beyond the abstract, Doyle 1988, Jones 1970, Klein and Sommerfeld 1910, Rankine 1869 (all second-hand). Not reviewed by a bicycle engineer.
Verified-By: Claude Code (claude-opus-5-6, thinking unavailable), independent review of text, sources, models, browser and canvas checks, labs at 320 px
