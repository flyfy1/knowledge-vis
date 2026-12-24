# BRIEF: how-tunnels-are-built-underwater

Question: with the sea overhead, why doesn't it pour in while the tunnel is being dug?
Answer: most undersea tunnels run through rock or soil below the seabed, not through the water. Builders keep the sea out in one of three ways: pick tight rock and seal its cracks before blasting (Seikan, Norway); push back at the face with a pressurised shield (Jintang); or build the tunnel dry on land, float it out, sink it into a trench and let the sea press the joints shut (Fehmarnbelt, Marmaray, Hong Kong–Zhuhai–Macao). Whatever still leaks in is pumped out for as long as the tunnel exists.

## Chapters
1 in the water or in the ground · 2 three ways: blast, bore, sink · 3 the shield, from Brunel to today; compressed air · 4 how hard to push (lab 1) · 5 immersed tubes · 6 closing a joint under water (lab 2) · 7 where the water comes from, and pumping (lab 3) · 8 settlement above (lab 4) · 9 why some are sunk and others bored (lab 5) · 10 under construction, and not yet possible, December 2026 · 11 guess how a tunnel was built.
Five labs, eight diagrams.

## For the registrar
- New subtopic `engineering/tunnels`: add `{ id: "tunnels", name: { zh: "隧道", en: "Tunnels" } }` to engineering in pages.config.js. Stage senior. Fallback `engineering/structures`.
- page.json has no status. tests/models.cjs accepts a draft or `live`.
- ch5 links to why-concrete-hardens#ch5, which was registered on 2026-12-24 (reg-repo b97ad6bc3).
- No lab repeats a live page: searched reg-repo for permeability, settlement, buoyancy and pressure. `pressure#step2` has a tank with holes (pressure against depth); lab 1 starts from its result. `pressure#step4` is a hydraulic press (force = pressure × area); lab 2 is a sealed chamber that is pumped out. `why-ships-float#ch2` loads a ship; no float lab here.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| pressure > tunnel-face-pressure | foundation | ch4: water pressure at the depth of the face is the lower limit |
| tunnel-boring-shield > tunnel-face-pressure | foundation | ch3, ch4 |
| buoyancy-archimedes > immersed-tube-joint | foundation | ch5: a closed concrete box floats, ballast sinks it |
| pressure > immersed-tube-joint | foundation | ch6: pressure times area closes the joint |
| pressure > tunnel-water-inflow | foundation | ch7: head drives the flow |
| tunnel-boring-shield > tunnel-settlement-trough | foundation | ch8: ground lost round the shield |
| arch-cable-form > tunnel-boring-shield | seeAlso | ch3: a ring in compression |
| soil-liquefaction-amplification > immersed-tube-joint | seeAlso | ch6: Marmaray |
| immersed-tube-joint > tunnel-frontier | foundation | ch10: Fehmarnbelt |

### Pages that should link back here
- pressure (#step2) → #ch4
- why-ships-float (#ch2) → #ch5
- how-buildings-survive-earthquakes (#ch6) → #ch6 (Marmaray)
- why-bridges-stand (#ch4 arches) → #ch3
- where-wastewater-goes (#ch3, storage tunnel) → #ch3
- why-concrete-hardens (#ch5) → #ch5

## Sources (all opened 2026-12-24 unless marked)
Fehmarnbelt (Femern A/S, Sund & Bælt)
- Fact sheet August 2026: https://femern.com/media/03kk5d0x/2608_factsheet_fehmarnbelt-tunnel_august2026.pdf . About 18 km; 79 standard elements, 217 m, 73,500 t; 10 special; trench on average 12 m deep and 100 m wide, 15 million m³; bulkheads make elements float.
- Project status, autumn 2026: https://femern.com/the-tunnel/project-status/ . Ballast tanks; extra ballast concrete in the harbour "so that the elements no longer float independently"; pontoons; gravel bed; stone cover; first element May 2026.
- How it is built: https://femern.com/the-construction/building-the-tunnel/ . Nine segments of about 24 m; "There is a sealed space between the bulkheads so that huge external pressure pushes them together when the water is pumped out"; designed for at least 120 years.
- News: 2026-05-17 two stages, no new timetable, Danish side about two years behind https://femern.com/press/news/the-fehmarnbelt-tunnel-will-open-in-two-stages/ ; 2026-09-28 fourth element, nearly 900 m https://femern.com/press/news/the-fehmarnbelt-tunnel-is-approaching-its-first-kilometre/ ; 2026-11-13 GINA damage https://femern.com/press/news/immersion-of-special-element-postponed/ ; 2026-12-18 first special element, 39 m long, 47 m across https://femern.com/press/news/first-special-element/ . The news list was read down to July 2026: nothing newer changes the status.
- Element size, 217 × 42 × 9 m (rounded by the builder): https://sundogbaelt.dk/en/road-and-rail-links/the-fehmarnbelt-link/facts-about-the-link/ . The brief's 42.2 × 8.9 m was not found and is not used. That page gives the special elements as 45 m wide, the newer news item 47 m.
- IVY fact sheet, immersion depth up to about 40 m: https://femern.com/media/gb5ml3rg/factsheet-ivy.pdf
Seikan
- JR Hokkaido, structure: https://www.jrhokkaido.co.jp/network/seikan/02.html . 53.85 km, 23.3 km under the sea, at least 100 m of cover, 140 m of water at most, steepest slope 12 in 1,000, water led to the lowest point and pumped out from three pump rooms.
- JR Hokkaido, facts: https://www.jrhokkaido.co.jp/network/seikan/04.html . About 20 t of water a minute; 2 cm error on meeting. Timeline: https://www.jrhokkaido.co.jp/network/seikan/03_01.html . Overview, 240 m below sea level, opened 13 March 1988: https://www.jrhokkaido.co.jp/network/seikan/01.html
- Ministry of Land, Infrastructure, Transport and Tourism, material on sudden inflows: https://www.mlit.go.jp/tetudo/content/001446135.pdf . Flooded four times; 1976, up to about 70 m³/min, about 3 km of work tunnel and 1.5 km of main tunnel under water, no record of injuries, about half a year lost. (PBS gives 80 t a minute; the ministry's figure is used.)
- Ministry, 2025: https://www.mlit.go.jp/page/content/001893206.pdf . About 20 m³/min, three pumps, pilot tunnel stores water if all fail.
- Nirasawa 1997, JSCE: https://www.jsce.or.jp/kokusai/civil_engineering/1997/Longest_Tunnel/FOREWORD.htm . 32 m³/min at opening, 24 in about 1997; a falling flow can mean rising pressure behind the lining.
Norway
- Statens vegvesen, Rogfast: https://www.vegvesen.no/vegprosjekter/europaveg/e39rogfast/ . 26.7 km, world's longest and deepest subsea road tunnel when finished in 2033; three working fronts; first shaft at Kvitsøy holed through 2026-02-24.
- ingenieur.de 2026-10-10, 392 m, drill and blast: https://www.ingenieur.de/technik/fachbereiche/bau/392-m-tief-26-7-km-lang-norwegens-neuer-tunnel-bricht-zwei-rekorde/ (SECOND-HAND for the depth; Nilsen 2015 gives about 385 m for the earlier design)
- Nilsen 2015: https://koreascience.kr/article/JAKO201532434264327.pdf . About 50 subsea rock tunnels since the early 1980s; Eiksund 287 m; probe holes 25 to 30 m ahead, 3 to 5 of them; slopes of 5.5 to 7.5 per cent on the T-connection.
- Norwegian Tunnelling Society, Publication 12: https://nff.no/wp-content/uploads/sites/2/2020/04/Publication-12.pdf . 30 l/min per 100 m is a common limit for subsea road tunnels; pre-grouting; jointed competent rock typically about 1e-8 m/s, single joints 1e-5 to 1e-6.
Channel, Gotthard, Thames, New York
- Geological Society of London: https://www.geolsoc.org.uk/GeositesChannelTunnel . Marly chalk of very low permeability, lowest point 115 m below sea level, French machines able to work closed.
- House of Lords, 20 June 1990: https://api.parliament.uk/historic-hansard/lords/1990/jun/20/channel-tunnel-workforce-health-and . Six deaths on the British side up to the month before. One speaker says two on the French side, another one. A 2019 newspaper list gives ten in all: https://www.traveller.com.au/channel-tunnel-25-anniversary-25-amazing-facts-about-the-engineering-marvel-h1e6z5 (SECOND-HAND, said on the page).
- AlpTransit portal: https://www.alptransit-portal.ch/en/overview/construction/events/ereignis/keeping-danger-in-check . 199, 19 and 9 workers killed at the three Gotthard tunnels.
- TfL research guide 25, Thames Tunnel: https://tfl.gov.uk/cdn/static/cms/documents/research-guide-the-thames-tunnel.pdf . Shield, floods of 1827, 1828 (six men killed), 1837, 1838; dredgers had left the bed too thin; bags of clay; opened March 1843.
- Brunel's letter of 1842, Royal Museums Greenwich: https://www.rmg.co.uk/stories/art-culture/library-archive/musing-on-mollusc-brunels-inspiration-thames-tunnel . Shipworm, 36 cells.
- ASCE, Hudson and Manhattan tunnel: https://www.asce.org/about-civil-engineering/history-and-heritage/historic-landmarks/hudson-and-manhattan-railroad-tunnel . Compressed air, blow-outs in 1880 and 1882. The number of dead is not on that page, so none is given.
- L. Hill, *Caisson Sickness*, 1912: https://archive.org/details/caissonsicknessp00hilluoft . East River tunnels 1906 to 1908, +32 lb on average; 3,692 cases among about 10,000 men, 20 deaths, after F. L. Keays (SECOND-HAND through Hill); dissolved gas and bubbles; shorter shifts.
Istanbul, Pearl River, Jintang
- IMechE on Marmaray: https://www.imeche.org/news/news-article/building-turkey's-mega-tunnel . 61 m deep, eleven sections, about 135 × 15.3 × 8.6 m, 18,000 t, jack arm then pumping; about 12 miles from the fault; compaction grouting. (Its "magnitude nine" is not repeated.)
- Yamamoto and others, 2ECEES, on Marmaray's seismic joints: https://www.eaee.org/Media/Default/2ECCES/2ecces_eaee/1532.pdf . Joints between elements rigid; flexible ones in the bored part; liquefaction.
- Lin and Lin, *Engineering* 3(6), 2017: https://www.engineering.org.cn/engi/EN/10.1016/j.eng.2017.11.003 . 33 elements, 180 × 38 × 11.4 m, 76,000 t, buried up to 22 m for 300,000-tonne tankers, closure joint 2 May 2017. (The retraction text in the page source is a hidden template string; the article is not retracted.)
- 21st Century Business Herald on Jiemian: https://www.jiemian.com/article/2027081.html . First placing of the closure joint 17 cm off sideways, lifted and placed again on 4 May 2017, 2.5 mm.
- The Paper, 2017: https://m.thepaper.cn/newsDetail_forward_1727005 . Why no bridge there: ships, the airport, silt; working depth up to 46 m.
- Shenzhen–Zhongshan: https://english.www.gov.cn/news/202306/11/content_WS6485773ac6d0868f4e8dcc5b.html (6,845 m, 32 tubes, 165 m, 80,000 t, joined 11 June 2023); https://www.chinanews.com.cn/dwq/2024/06-17/10235164.shtml (46 × 10.6 m, 39 m below sea level at the deepest). The opening date was not found in an opened source, so it is not given.
- Jintang: https://ningbo.chinadaily.com.cn/2026-09/01/c_1210225.htm (16.18 km, 11.21 km by shield, 92 m below the seabed, over 4,000 m bored); https://en.people.cn/n3/2026/1112/c90000-20518348.html (Zhoushan side finished 2026-11-11)
- Eight lanes: https://www.chinanews.com.cn/dwq/2024/06-17/10235164.shtml says 双向八车道.
Methods
- GINA and Omega seals: https://www.trelleborg.com/en/marine-and-infrastructure/products-solutions-and-services/infrastructure/seals/gina
- CETU, *Stability of the tunnel face*, 2022: https://www.cetu.developpement-durable.gouv.fr/IMG/pdf/stabilite_gb_hd_web.pdf . Too little pressure: settlement or collapse, and water; too much: heave. Extra 10 kPa (slurry) and 30 kPa (earth pressure) after DAUB 2016, which was NOT opened.
- Butscher 2012, manuscript: https://www.agw.kit.edu/downloads/Ingenieurgeologie/Butscher-2012_TUST-32_accepted_author_manuscript.pdf . Exact solutions and their conditions; formulas are images in the file, so ours was derived again and checked by finite differences. Goodman 1965 only through https://books.gw-project.org/hydrogeology-and-mineral-resource-development/?p=75 , whose example (4 m wide, 200 m deep, 1e-6 m/s: about 20 l/s per 100 m) is an order-of-magnitude check.
- Settlement: Grant and Taylor 1996 https://www.issmge.org/uploads/publications/6/8/1996_082.pdf (Peck 1969 SECOND-HAND; i = Kz, K 0.4 to 0.7 in clay, 0.2 to 0.3 in coarse soil); Divall and Goodey https://openaccess.city.ac.uk/id/eprint/6511/9/geng1400054h_(1).pdf (first screening: over 10 mm or steeper than 1 in 500); Crossrail https://learninglegacy.crossrail.co.uk/documents/volume-loss-long-term-settlement-kempton-court-whitechapel-2/ (contract limit 1.25 per cent there; later settlement was larger than expected)
- Floating tunnel idea: https://www.designingbuildings.co.uk/wiki/Norway_could_build_world-first_floating_tunnel (SECOND-HAND, undated)
Dropped, no good opened source: number killed at Seikan; a rule for the steepest Norwegian slope.
General knowledge, no source opened: that the bulkheads are taken out and the Omega fitted from inside, how a tunnel boring machine places its lining, slurry and screw conveyor in outline, the straw and the empty bottle as everyday examples.

## Notes for the reviewer
- Lab 3 (ch7) starts at 50 m of sea and 30 m of rock, so the head at the tunnel is 80 m and each kilometre lets in 18.6 L/s ("19" on the page). The round brief's 11.6 L/s fits a head of only 50 m.
- Total deaths in building the Channel Tunnel, the Channel's undersea length, Marmaray's depth: settled by the reviewer, see the reviewer's status below.
- The page's own choices: soil and mud weights, the simplified upper limit in lab 1, the rubber curve and jack force in lab 2, the grouted ring in lab 3, the three roadway depths in lab 5.

## Models and checks
- models.js: face, joint, inflow, trough, route/compare. Labs sit in ch4, ch6, ch7, ch8 and ch9.
- tests/models.cjs: 131 checks. The leakage formula, with and without the ring, against a finite-difference grid; the trough by numerical integration; the routes by a brute-force bound; lab 1, 2, 3 and 5 verdicts over grids of slider stops (labs 1 to 3 skip some stops); prose numbers typed by hand.
- tests/browser.cjs: six runs, zh and en at 1280, 390 and 320 px, one of them without reduced motion.
- Site checks: build-pages --check, canvas-text-overlap --sweep, canvas-growth, urgent-signs.

## Status 2026-12-24 (writer)
Written, built and checked in a scratch clone of reg-repo at 8cf00fe0b, then copied here. Not registered, no git writes.

## Status 2026-12-24 (reviewer)
READY. Reviewed in a scratch clone of reg-repo main at 6a3c40a95 (release 24 line), then copied back. Not registered, no git writes.

Corrected, zh and en together:
- Marmaray 61 m -> about 60 m, the contractor's greatest placing depth (設置水深, measured from the water surface). It is not a rail level and not the water above the roof. Two Taisei engineers, 建設の施工企画 2010-03: https://jcmanet.or.jp/bunken/kikanshi/2010/03/064.pdf ; same figure in Taisei's JSCE award text https://www.jsce.or.jp/prize/tech/pd/2010_3.pdf . Text, figure 8, models.js threshold and lab 5 sentence changed. No figure from the Turkish operator was found.
- Channel Tunnel lengths: 50.5 km, 37 km under the sea, from the operator Getlink (its site did not answer, read at https://web.archive.org/web/2025/https://www.getlinkgroup.com/uk/the-channel-tunnel/ ). The newspaper source is gone.
- Channel deaths: Hansard's six (British side) kept, its French count added as disputed (one speaker says two, another one). The total of ten (eight British) now comes from KentOnline 2019, https://www.kentonline.co.uk/folkestone/news/channel-tunnel-turns-25-205294/ , SECOND-HAND. No official total found; the page says so.
- Hudson: twenty men drowned in July 1880. R. M. Vogel, Smithsonian, 1966: https://www.gutenberg.org/files/39785/39785-h/39785-h.htm
- Shenzhen-Zhongshan opened 30 June 2024, Xinhua: https://m.gmw.cn/2024-06/30/content_37411454.htm
- Records dated: Ryfylke (December 2019, 14.3 km, 292 m) holds the road record until Rogfast opens, https://www.vegvesen.no/vegprosjekter/fullfort/ryfast/ ; Fehmarnbelt about three times the present longest immersed tunnel, from the Sund & Baelt facts page. Chinese text no longer says Fehmarnbelt and Rogfast already are the longest.
- Lab 2 limit: the push really acts on the area inside the rubber ring. Lab 2 drawing: on phones the green net-push arrow shrank as the push grew and vanished at the largest settings; fixed.
- Lab 3 verdict softened ("nobody could dig this way"). "Nobody has ever chosen a method by length alone" softened.
- Thames: the dredgers and the bags of clay belong to "one of the inundations" (TfL), no longer tied to 1827.
Not used: 34 deaths at Seikan (only an unsourced Wikipedia line and a travel blog). Still second-hand: Peck 1969, DAUB 2016, Keays.
No emergency advice on the page, so no "urgent" listing. tests/urgent-signs.cjs skips unregistered pages, so both copy files were searched for emergency numbers directly: none. The page makes no claim about ground freezing.
Lab numbers derived again with separate code (ch7 by averaging a source-image pair round the wall, ch8 by integration, ch9 by brute force): all agree.

Verified-By: Claude Code (claude-opus-5-6), separate review session; text zh/en, sources opened, models derived again, build --check, browser, canvas sweep, 320 px screenshots
