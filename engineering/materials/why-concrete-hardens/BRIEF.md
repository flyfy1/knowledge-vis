# BRIEF · engineering/materials/why-concrete-hardens

混凝土为什么会变硬，为什么又会开裂 / Why Does Concrete Harden, and Why Does It Crack? Brief: R4-1 in kg-1222/round-4/PLAN.md, rules in kg-1222/WRITER.md.
Written by Claude Code (claude-opus-5-6). Sources were opened while writing (24 December 2026); the log is below.

Question: concrete doesn't harden by drying, so what does it do, and why does the same material crack? Answer: cement grains react with water and
grow a solid that fills the space between them. Afterwards the hard body shrinks, is held, and is weak in tension.

## For the registrar

- **New subtopic `engineering/materials`** (材料 / Materials). It isn't in `pages.config.js` yet; the upper half of that file is edited by hand at registration.
- `page.json` has **no `status`**; `tests/models.cjs` asserts that. Flip both at registration.
- Built and tested in a clone of reg-repo at 8c2be69e2 (releases 16 to 20 merged).
- After release 22, link `how-buildings-survive-earthquakes#ch4` from ch6 here (the paragraph on steel yielding first; its ch4 explains ductility with chalk and steel), and let its ch4 link back to #ch6. Not linked because they are held:
  how-cancer-starts, why-teeth-decay, what-blood-pressure-means, why-food-goes-bad.

### Proposed edges (from > to : type)

| Edge | Type | Chapter that justifies it |
|---|---|---|
| collision-theory > cement-hydration | foundation | ch3, ch5: warmer cement reacts faster |
| cement-hydration > water-cement-ratio | foundation | ch4: the gel must fill the space the water left |
| cement-hydration > concrete-curing | foundation | ch5: no water, no reaction |
| bending-moment-section > reinforced-concrete-section | foundation | ch6: the stretched side cracks and steel takes over |
| stress-strain > reinforced-concrete-section | connection | ch6: brittle concrete, yielding steel |
| electrochemistry > concrete-carbonation-corrosion | foundation | ch8: rusting as a small cell on one bar |
| cement-hydration > roman-concrete-lime-clasts | contrast | ch9: lime and volcanic ash against clinker |
| marginal-abatement-cost > concrete-frontier | connection | ch10: what each way of cutting removes |

### Pages that should link back here

- why-bridges-stand (ch2, why the bars lie on the stretched side) → #ch6
- which-way-reactions-go (ch1, limestone flips in a kiln) → #ch2
- three-rock-types / how-rocks-form (limestone) → #ch2
- what-carbon-should-cost (the cement plant example) → #ch10
- electrochemistry (step 2) → #ch8
- mass-conservation (rust) → #ch8

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Lab | Model | Independent check |
|---|---|---|---|
| 4 | Water and cement | Powers' gel–space model, volumes counted in 600 cells | volumes add to 1; X from his eq. (52); strength ∝ X³ by hand |
| 5 | Heat and strength over 180 days | three-parameter hydration curve with equivalent age; pore humidity gates the rate; strength ∝ X³ | the heat curve integrates to the released heat; four drying tests of Price (1951): two used for the fit, two predicted |
| 6 | Plain and reinforced beam, loads in multiples of the first-crack load, steel as a share of yield; no size, kN or MPa on the page, on purpose | cracked section, elastic; rectangular stress block at the end | first crack from M/S; steel force times lever arm equals the moment; numerical fibre section |
| 7 | Shrinkage and cuts | elastic strip on a springy base (shear lag), cracks split panels | strain × stiffness by hand; finite differences |
| 8 | Carbonation; dashed and labelled as extrapolated beyond the five years tested | depth = k√t with the spread of one study | four times the time, twice the depth; normal distribution by numerical integration |
| 10 | Carbon ledger | molar masses, fuel heat × fuel carbon | 0.785 and 0.51 by hand |

## Inputs chosen, not sourced

Lab 4 also derives the volume of a gram of cement, 0.38 / (2.18 − 1) = 0.322 cm³. The heat rise in ch3 takes 330 kg of cement in 2,400 kg of concrete per m³ and 837 J/(kg·K).
Lab 4: exponent 3 (Powers: about 3.0 with one method, 2.4 to 3.1 in his table). Lab 5: 50% humidity in the room, a linear fall of the rate from 100% to 80% pore humidity
(the source gives the two ends, not the shape), drying time 8 days and a 22% gain for a dry specimen (both fitted to two of Price's curves). Lab 6 (in models.js only, not on the page): 200 × 300 mm, 3 m, 30 MPa,
tension 12% of that (NRMCA: 10 to 15%), steel 420 MPa, stiffnesses 200 and 30 GPa, stress block factor 0.85. Lab 7: 3 MPa, 30 GPa, strip of 8 grip lengths. Lab 10: 65% CaO,
3.6 GJ per tonne of clinker (EPA's 3.1 million Btu per short ton of cement, used for clinker unchanged). Fuel carbon is from EPA's table 2: 199.52 lb/MMBtu for coal = 85.8 kg/GJ, 105.02 for gas = 45.2 kg/GJ (EPA's usual factor for gas is about a tenth higher).

## Source log (opened 24 December 2026 unless said otherwise)

| Claim | Opened |
|---|---|
| ch1 cause of hardening | https://www.concrete.org/frequentlyaskedquestions/faqid/641.aspx (American Concrete Institute) |
| ch1 hardens under water; cement 10 to 15% of the volume | American Cement Association FAQ, reached from https://www.cement.org/learn/concrete-technology/durability/corrosion-of-embedded-materials (redirects to the FAQ) |
| ch1, ch5 80% pore humidity, w/c 0.40, 30 to 50 mm, 3 days against 28 | FHWA-HRT-05-038 (2006), appendix B, web.archive.org copy of 4 January 2025 |
| ch2 raw materials, about 2,700 °F, marble-sized clinker, gypsum; Aspdin | https://www.cement.org/cement-concrete/how-cement-is-made/ |
| ch2, ch10 three steps in the kiln, about 5% gypsum, 3.1 million Btu per short ton, fuel carbon (table 2) | https://www.epa.gov/sites/default/files/2015-12/documents/cement.pdf (US EPA, October 2010) |
| ch3 products C-S-H and calcium hydroxide | ACI question 641; Zeng et al. 2026, Nature Communications, doi 10.1038/s41467-026-75994-7 (introduction) |
| ch3, ch5 hydration constants (E = 46,269 J/mol, β = 0.727, τ = 16.32 h, αu = 0.882, 492 J/g, w/c 0.50) | **second-hand**: Schindler and Folliard's table as reprinted in https://arxiv.org/pdf/2401.11988 (2024 post-print, tables 4 and 5) |
| ch3 Hoover Dam cooling pipes | https://www.usbr.gov/lc/hooverdam/faqs/damfaqs.html |
| ch3, ch4 gel volume N = 2.18, gel porosity 28%, w/c 0.38, X, table 11, capillaries above 0.7, drying strengthens | T. C. Powers, "Physical properties of cement paste", in NBS Monograph 43 vol. 2 (symposium 1960, printed 1962), pp. 592 to 609, https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nbsmonograph43v2.pdf (equations read from page images) |
| ch5 Price's curves | **read by eye** off a figure in a 1959 University of Texas thesis that redraws W. H. Price, ACI Journal, February 1951: https://library.ctr.utexas.edu/digitized/texasarchive/phase3/tx_ms697_1959.pdf p. 6. Price's paper itself was not opened. NISTIR 6505 (1999) reports the 7-day result in words |
| ch5 50 percent, 3 to 7 days | https://www.nrmca.org/wp-content/uploads/2021/01/11pr.pdf (CIP 11) |
| ch5 wet cement | https://www.hse.gov.uk/construction/healthrisks/hazardous-substances/cement.htm (HSE, UK) |
| ch6 bending strength 10 to 15% | https://www.nrmca.org/wp-content/uploads/2021/01/16pr.pdf (CIP 16) |
| ch7 plastic shrinkage cracks | https://www.nrmca.org/wp-content/uploads/2021/01/05pr.pdf (CIP 5) |
| ch7 joints, reasons for cracks | https://www.nrmca.org/wp-content/uploads/2021/01/06pr.pdf (CIP 6) |
| ch7, ch11 forms of cracks, "rarely affect" | https://www.nrmca.org/wp-content/uploads/2021/01/04pr.pdf (CIP 4) |
| ch7 480 millionths after 28 days; 10 and 12 millionths per °C | Yager et al. 2022, Sensors 22:9397 (Europe PMC full text) |
| ch7 cracks at 0.6 to 0.8 of the short-test strength | Pan et al. 2017, Materials 10:231 (Europe PMC full text; a modelling paper that gathers earlier tests) |
| ch8 passive film, pH 12 to 13, 8.5, chlorides first, cell | Portland Cement Association, "Corrosion of Embedded Materials", web.archive.org copy of 10 December 2022 |
| ch8 rust 2 to 4 times the volume | **second-hand**: Yao et al. 2025, Materials 18:3742, citing another paper |
| ch8 k = 2.83 ± 0.96 and 2.31 ± 0.83 mm/√year | Paulpandian and Neves 2023, Periodica Polytechnica Civil Engineering 67(3), using five-year tests by Vu et al. in Chennai: https://pp.bme.hu/ci/article/download/21350/9737/140653 |
| ch8 √t law disputed | Czarnecki and Woyciechowski 2015, https://journals.pan.pl//Content/84082/PDF/06_paper.pdf |
| ch9 cracks of 0.5 mm, 30 days, lime clasts, natural healing to 0.2 mm | Seymour et al. 2023, Science Advances, doi 10.1126/sciadv.add1602 (MIT copy, https://dspace.mit.edu/handle/1721.1/147056) |
| ch9 Pompeii | Vaserman et al. 2025, Nature Communications, doi 10.1038/s41467-025-66634-7 (Europe PMC full text) |
| ch9 no direct evidence of deliberate hot mixing | Zhu et al. 2026, Science Advances, doi 10.1126/sciadv.aeb0754 (Europe PMC full text) |
| ch9 Trajan's Markets | Jackson et al. 2014, PNAS, doi 10.1073/pnas.1417456111 (**abstract only**) |
| ch9 Vitruvius, books II and V | https://www.gutenberg.org/cache/epub/20239/pg20239.txt (Morgan's translation, 1914) |
| ch9 carbon of Roman recipes (table 1), no steel, survivor bias, lower strength | Martinez et al. 2025, iScience, doi 10.1016/j.isci.2025.113052 (full text, PMC12432445; opened by the reviewer) |
| ch9 Roman harbours | Jackson et al. 2017, American Mineralogist, doi 10.2138/am-2017-5993CCBY (**abstract only**, via OpenAlex) |
| ch9 sticky-rice lime mortar | Yang, Zhang and Ma 2010, Accounts of Chemical Research, doi 10.1021/ar9001944 (**abstract only**, Europe PMC) |
| ch4 water reducers | https://www.nrmca.org/wp-content/uploads/2021/01/15pr.pdf (CIP 15) |
| ch2, ch6 dates of Smeaton, Aspdin, Monier, Hennebique, prestressing | Wikipedia articles John Smeaton, Joseph Aspdin, Joseph Monier, François Hennebique, Prestressed concrete |
| ch10 as much as 8% with fuel and electricity | Andrew 2019 (row below), introduction, citing IEA 2016 |
| ch10 43% taken back, 1930 to 2013 | Xi et al. 2016, Nature Geoscience, doi 10.1038/ngeo2840 (**abstract only**) |
| ch10 1.48 and 39.0 billion tonnes in 2025 | Global Carbon Budget 2026 via Our World in Data (annual-co2-cement, annual-co2-emissions-per-country; updated 10 November 2026) |
| ch10 what "process" means; China's 0.538 | Andrew 2019, https://essd.copernicus.org/articles/11/1675/2019/ |
| ch10 3.8 billion tonnes of cement | https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-cement.pdf |
| ch10 calcined clay, Ghana, up to 40% | https://www.worldcement.com/special-reports/15072026/building-at-scale/ (trade press, July 2026; the article is by the company itself) |
| ch10 India: supply lags | https://rmi.org/resources/from-pilot-to-practice-lessons-from-lc3-deployment-in-india/ (22 April 2026) |
| ch10 Brevik | https://www.heidelbergmaterials.com/en/pr-2025-06-18 (company) |
| ch10 Sublime Systems | https://neal.house.gov/2025/12/04/mayor-says-we-got-trumped-sublime-systems-pauses-work-in-holyoke/ (The Republican, 4 December 2025) |

## Textbook knowledge, no source opened

ch1: ordinary lime mortar hardens by taking up carbon dioxide. ch4: a very dry paste is hard to compact. ch6: stirrups, too much steel fails without warning. ch7: creep relaxes part of a slow pull.
The page's footer says so.
ch8: rained-on concrete carbonates more slowly because its pores are full of water (the study used gives the slower rate, not the reason). ch10: slag and fly ash as an old method.

## Price's curves as read (table behind the gold dots of lab 5)

Compressive strength in lb/in², read by eye off curves (not data points) redrawn in the 1959 thesis; w/c 0.50, 4% air. The reviewer compared several of them
by eye with the figure and found no difference larger than the stated error. Error stated on the page: about 2 points of the 28-day strength (4,500 = 100%).

| Kept moist | 3 d | 7 d | 14 d | 28 d | 90 d | 180 d |
|---|---|---|---|---|---|---|
| never | | 2,000 | 2,400 | 2,570 | 2,450 | 2,300 |
| 3 days | | 2,720 | 3,400 | 3,850 | 3,730 | 3,570 |
| 7 days | | | 3,950 | 4,620 | 4,440 | 4,120 |
| 14 days | | | | 5,080 | 5,030 | 4,870 |
| 28 days | | | | | 5,660 | 5,270 |
| always | 1,700 | 2,750 | 3,780 | 4,500 | 5,380 | 5,850 |

## Search

The web search budget ran out during research. After that, sources came from addresses already known and from keyword queries to the Europe PMC API by curl.

Status 2026-12-24 (writer): written, built and tested in a clone; waiting for independent review and registration. Reviewer first: labs 4 and 5, chapter 9.

Status 2026-12-24 (reviewer): READY. Lab 6 now shows only multiples and percentages; lab 8 marks everything beyond five years as extrapolated; cement, mortar, concrete
and lime are told apart in ch1; history, sticky-rice mortar, Roman harbours, carbon taken back and what HSE says to do were added; ch11 has a diagram; the Martinez
paper, not its press release, is the source for Roman carbon. Built and tested in a clone of reg-repo main at 1a7f0216.
Not verified: the hydration constants in their primary source (Schindler and Folliard 2005, closed access; they match the table in arXiv 2401.11988); Price's own paper;
the rust volume in its primary source. Abstract only: Jackson 2014 and 2017, Xi 2016, Yang 2010.
Verified-By: Claude Code reviewer session (claude-opus-5-6), independent of the writer: both editions, sources, models re-derived with separate code, browser tests and screenshots at 320, 390 and 1280 px
