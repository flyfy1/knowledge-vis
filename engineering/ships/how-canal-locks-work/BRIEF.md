# how-canal-locks-work: brief

**`engineering/ships/how-canal-locks-work/` · 船闸是怎么把船"抬"上去的？ / How Do Canal Locks Work?**
Q: How do you raise a ship 26 metres without lifting anything?
Answer the page gives: shut the ship in a box and let water in from the higher side. The ship floats, so she rises with the water. Gravity does the work, and each emptying sends a chamberful downhill, which is why locks come in flights and with side basins.
Differs: `why-ships-float#ch2` owns displacement and draught; `pressure#step2` owns pressure with depth; `how-tap-water-reaches-you#ch6` owns pressure head; `how-elevators-work#ch2` owns the counterweight (its lab is not repeated: the ship lift here is a diagram only); `why-bridges-stand#ch4` owns the arch (lab 2 here is about where the thrust goes when water pushes a V shut or open).
Ch: 1 the cycle (lab 1) · 2 water per passage, and the ship's size · 3 history: flash locks, Qiao Weiyue, Zhenzhou, Europe · 4 mitre gates (lab 2) · 5 filling, the slow last centimetres, ropes (lab 3) · 6 steps and order of ships, Panama, Three Gorges (lab 4) · 7 side basins (lab 5) · 8 Panama: drought, salt, who dug it · 9 ship lifts · 10 open questions, December 2026 · 11 what to look for
New (REGISTRY.json): `lock-chamber-cycle` ch1, `water-per-lockage` ch2, `mitre-gate-force` ch4, `water-saving-basins` ch7, `ship-lift` ch9, frontier `canal-frontier` ch10.
Search: *how do canal locks work (diagram)*, *how does the panama canal work step by step* (ch6), 船闸 原理, 三峡 船闸 (ch6), 巴拿马运河船闸 (ch6, ch8).

## Worked out here, not taken from a source

- **Two ways of counting, kept apart on the page.** Through the valves in one filling: A·H, whatever the ship. Net out of the upper level: A·H + D for a ship going up, A·H − D for one going down (D = volume displaced), because the ship swaps places with water when she passes the upper gate. Up plus down with a fresh filling each: 2A·H. If ships take turns in a single lock, one filling serves two ships, so A·H + D(up) − D(down) per pair.
- Gate, per metre of width: ½ρg(h1² − h2²).
- Mitre gate: three-hinged frame. Load w per metre of width, opening B, leaves at angle θ to the straight line across. Thrust between the leaves N = wB ÷ (2 sin 2θ); the push of each leaf on the wall has the same size. Bending in a leaf against one straight gate over the full width: 1 ÷ (4 cos² θ).
- Falling head: with k = C·a·√(2g) ÷ 2A, √h falls linearly. T = √H ÷ k, twice the time at the first flow; the last fraction f of the head takes √f of the time. Valve opened evenly over tv adds tv ÷ 2.
- Rope pull when filled from one end: ship's weight × ½(dQ/dt) ÷ (g × water section). An order-of-magnitude estimate, no jets, no waves, no lines rigged; said so beside the lab. Not applied to Panama, which fills through the floor.
- Flight of n steps, blocks of g ships each way: (2g − 2 + n) ÷ 2g chamberfuls per ship, each A·(lift ÷ n). Two steps: always half of A·lift, whatever the order. Checked against the Droitwich Canals table (below), which counts the same way.
- Side basins: n basins, each m times the chamber's area: saved = n ÷ (n + 1 + 1/m); m = 1 gives n ÷ (n + 2). Full levelling each time. tests/models.cjs fills and empties a chamber until it settles and gets the same.
- Panama: 101,000 m³ ÷ (1,000 × 110 ft) and 85 ft ÷ 3; two chamberfuls a transit = 202,000 m³ = 53 million US gallons, against 52 million published. ÷ 163.38 square miles of lake = about half a millimetre per transit.
- Three Gorges: 113 ÷ 5 = 22.6 m; a full chamber emptying into the next, already emptied, starts at 45.2 m, which is the published design head.
- Ship-lift tank 120 × 18 × 3.5 m = 7,560 t of water, about half of the 15,500 t.
- Salt: exchange flow at half depth, speed ½√(g′h).

## Sources (opened by the writer unless marked)

| Claim | Source | How read |
|---|---|---|
| Qiao Weiyue: 「維岳始命創二斗門於西河第三堰，二門相距逾五十步，覆以廈屋，設縣門積水，俟潮平乃泄之。建橫橋岸上，築土累石，以牢其址。自是弊盡革，而運舟往來無滯矣。」 | 《宋史》卷307, zh.wikisource.org/wiki/宋史/卷307 | text; the biography gives no year |
| The slipways before: 「總五堰，運舟所至，十經上下，其重載者皆卸糧而過，舟時壞失糧，綱卒緣此為奸，潛有侵盜。」 | the same | text |
| Year 984 (雍熙元年, second month) | 《續資治通鑑長編》卷25, zh.wikisource.org/wiki/續資治通鑑長編/卷025 | text; its wording differs: 「俟故沙湖平，乃洩之」 for 「俟潮平乃泄之」 |
| Zhenzhou lock, 天聖 years (1023–1032): 500 men and 1,250,000 cash a year saved; boats of 300 shi, then 400, then 700 | 《夢溪筆談》卷12, zh.wikisource.org | text |
| Flash gates, two gates save water, first recorded 984, 1072 staircase pair, Vreeswijk 1373, Milan about 1400–1420, Bertola da Novate and Leonardo, side ponds 1411 | ICOMOS/TICCIH, International Canal Monuments List (1996), web.archive.org/web/20130810162849/http://www.icomos.org/studies/canals.pdf | text; "hard to say" whether Europe learned from China |
| Leonardo's drawing, Codex Atlanticus f. 240r; San Marco lock, 1497 | lindahall.org/experience/digital-exhibitions/centuries-of-civil-engineering/01-canals | page |
| San Marco lock dated 1457–1471 | artsandculture.google.com/asset/ggGgX-lVxoO7nA (Milan science museum) | page; conflicts with 1497, so no date is printed |
| Panama: 110 × 1,000 ft, 85 ft, gravity, 18 ft culverts, 100 holes, leaves 64 ft wide, 7 ft thick, 47–82 ft high, hollow | pancanal.com/en/design-of-the-locks/ | page (an older canal page says 65 ft) |
| 8 minutes, 101,000 m³, 52 million gallons, lake 163.38 sq mi, 662 t | web.archive.org/web/2010/http://www.pancanal.com/eng/general/canal-faqs/physical.html | page |
| Workers 56,307; deaths 5,609 (4,500 West Indian, 350 white American); French period perhaps 22,000, "will never be known" | web.archive.org/web/2015/http://www.pancanal.com/eng/general/canal-faqs/index.html | page; its groups don't quite add up |
| West Indian deaths probably under-reported; Bas Obispo, 12 Dec 1908 | lindahall.org/.../09-life-in-the-zone/people-dying-every-day | page |
| True toll may be several times higher | theconversation.com/the-panama-canals-forgotten-casualties-93536 | page |
| New locks: rolling gates, 180 ft, basins reuse 60% | asme.org/topics-resources/content/panama-canal-expands-to-meet-demand | page |
| Three basins to a chamber, 60%, basins about 70 m wide, chambers 55 m | web.archive.org/web/2016/http://micanaldepanama.com/expansion/faq/ (canal authority) | page (reviewer) |
| 24 Nov 2023: driest October since 1950, −41%, 44 ft, plan for 18 a day, cross-filling saves six transits a day | pancanal.com/en/how-the-panama-canal-is-addressing-the-issue-of-water-head-on/ | page |
| El Niño main driver, once in about 40 years, 7 billion litres a day | worldweatherattribution.org, 1 May 2024 | page |
| 22 slots a day in December 2023; 18 planned, 24 from 16 Jan 2024; 36 from 1 Sep 2024; 36 = normal rainy season; 33 from 15 Oct 2026 | Advisory A-48-2023 (web.archive.org); pancanal.com, 14 Feb, 9 Apr, 15 Aug 2024 and 28 Sep 2026 | pages (reviewer) |
| Lake salinity <0.05 before the new locks, 0.21 since, 0.5–0.6 near them; limit about 0.45; basins saltier than their chamber | Castrellón et al. 2025, doi 10.1016/j.ejrh.2025.102199 (text at repository.tudelft.nl) | text (reviewer) |
| 9 + 23 slots from 15 Sep 2026 | pancanal.com, 20 Aug 2026 | page |
| 13,951 transits in fiscal 2026 | pancanal.com, 21 Oct 2026 | page |
| 49 ft from 27 Dec 2026; November 2026 driest month on record; Gatun 86.29 ft | pancanal.com, 2 Dec 2026 | page; printed as "the canal says" |
| Three Gorges: two lines, five steps, 113 m, 45.2 m, 280 × 34 × 5 m, 12 min design, 237,000 m³, floor culverts, valves eased at the end | Engineering 2016, doi 10.1016/J.ENG.2016.03.006 | text |
| 997,000 vessels, 1.92 bn t in 20 years | People's Daily, 3 Jul 2023, paper.people.com.cn/rmrbwap/html/2023-07/03/nw.D110000renmrb_20230703_1-02.htm | news |
| Lift: 15,500 t, 113 m, about 37 min, 3,000-t ships, trial from Sept 2016 | China Daily / CTG, 19 Sep 2019 | news |
| Lift tank 120 × 18 × 3.5 m | China Energy News, 25 Jul 2016, paper.people.com.cn/zgnyb/html/2016-07/25/content_1698895.htm | page (reviewer) |
| New channel begun 8 Jun 2026: two more lines of five, 6,680 m, 112 months; 173 m t in 2025 | news.cn/20260608/fb243716f8684cd2af06ad2cedab6010/c.html | news |
| Pinglu: 134.2 km, 65 m, three sites, Madao 29.6 m, about 60% saved | Guangming Daily 10 Sep 2026, yidaiyilu.gov.cn/p/0S49NV7M.html; Xinhua 3 Jun 2026, news.cn/local/20260603/e5f1358161e34df9afafdd46946d4eb6/c.html | news, printed before the opening |
| Pinglu opened 16 Sep 2026 | Xinhua, xinhuanet.com/20260916/00b870ca835d4d938a836ddeaaf9c5fc/c.html | page (reviewer) |
| Hilpoltstein: 24.67 m (the volumes, seen only in Wikipedia, were cut) | hansgruener.de/docs_d/kanal/hilpoltstein.htm | page (reviewer) |
| Falkirk: canals 35 m apart, 2002, 11 locks, 1.5 kWh; the wheel itself lifts 24 m | scottishcanals.co.uk; tonygee.com/our-work/falkirk-wheel | pages |
| Lock fills per boat, by number of steps and order | Droitwich Canals, web.archive.org/web/20220104083714/https://www.droitwichcanals.co.uk/page24.html | page |

Not used because it could not be opened: the canal authority's 2006 expansion proposal, pages of the Dutch waterways office. The session's search budget ran out; known addresses were still opened.

## Proposed edges

- buoyancy-archimedes > lock-chamber-cycle : prerequisite (ch1)
- displacement-draught > water-per-lockage : related (ch2)
- pressure > mitre-gate-force : prerequisite (ch4)
- arch-cable-form > mitre-gate-force : related (ch4)
- bernoulli-principle > how-canal-locks-work : related (ch5)
- elevator-counterweight > ship-lift : related (ch9)
- buoyancy-archimedes > ship-lift : prerequisite (ch9)
- free-surface-effect > ship-lift : related (ch9)
- watertight-subdivision > mitre-gate-force : related (ch4)
- water-tower-pressure-head > how-canal-locks-work : prerequisite (ch6)
- how-tunnels-are-built-underwater > mitre-gate-force : related (ch4, to its ch6)
- how-roman-aqueducts-worked > how-canal-locks-work : related (not linked: it wasn't registered when this was written)

Pages that should link back: why-ships-float (ch2), buoyancy-archimedes (step 1), pressure (step 2), how-elevators-work (ch2), why-bridges-stand (ch4), how-tunnels-are-built-underwater (ch6).

## Traps

"The lock pumps the water up" (gravity does it). "A big ship saves water" (not through the valves). Two ways of counting, see above: don't add D to a figure that already averages up and down. Savings of steps, order and basins don't add up. "Leonardo invented the mitre gate." 984 is from the 長編, not from the 宋史 biography. The new Panama locks have rolling gates, not mitre gates. 5,609 is a hospital count for the American period only. Pinglu's 60% was printed before the canal opened.

## Status 2026-12-25 (writer)

Built and tested in a scratch clone of reg-repo main at e93cd6d3; not registered. Reviewer first: lab 5 (basin formula, ch7) and the gate forces (lab 1 and lab 2, ch1 and ch4), then the two ways of counting water in ch2 against lab 4 in ch6. The rope pull in ch5 is the weakest number: an order of magnitude, labelled so.

## Status 2026-12-25 (reviewer)

READY. All second-hand marks are gone: each point was sourced or cut. Changed: 36 ships a day came back on 1 September 2024, not in August; the salt section now gives the measurements of 2025; the Falkirk wheel lifts 24 m, not 35; the Gorgas estimate is named as an estimate; ICOMOS (after Needham) is named for "first recorded"; chapter 2 has one sentence to keep; the rope pull is shown to one figure and called probably too low; the filling model is tried on Panama (7 minutes against 8 published). Needham's book was not opened, only its citation. The basin test no longer uses the model's own basin floors. how-roman-aqueducts-worked already links to #ch1 here and agrees: register the two together or this one first.

Verified-By: Claude Code (claude-opus-5-6, thinking unavailable) + independent review of sources, models, both languages, browser run and canvas sweep, 2026-12-25
