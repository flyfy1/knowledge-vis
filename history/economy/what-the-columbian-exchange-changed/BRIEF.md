# BRIEF · history/economy/what-the-columbian-exchange-changed

哥伦布大交换：1492 年以后，作物和疾病怎样改变了世界 / What Was the Columbian Exchange? Crops, Diseases and People After 1492. Brief R14 in `.agent/kg-1222/round-3/BRIEFS-13-24.md`.

Question: 一颗土豆和一种病毒，怎么改变了两边的人口？ Answer on the page: crops bred by Indigenous farmers fed many people elsewhere; disease together with war, enslavement, forced labour and hunger took most of the Indigenous population; 12.5 million Africans were put on ships. These are told together and never netted against each other.

## For the registrar

- Category `history`, subtopic `economy` (exists), stage `senior`. `page.json` has no `status`; `tests/models.cjs` asserts that, so change the assertion at registration.
- Concepts: `columbian-exchange` (#ch2), `first-exposure-epidemics` (#ch3), `contact-population-estimates` (#ch4), `atlantic-slave-trade` (#ch6), `new-world-crops-population` (#ch8), `monoculture-blight-risk` (#ch9), frontier `columbian-exchange-frontier` (#ch10).
- Chapter 6 links to `what-caused-the-french-revolution#ch9`, so this page must be registered after that one is live.
- Built and tested in a copy of reg-repo (the registry in `repo` is older).

## Proposed edges (from > to : type)

- domestication-syndrome > columbian-exchange : prerequisite (ch1)
- epidemic-r0 > first-exposure-epidemics : prerequisite (ch3); herd-immunity-threshold > first-exposure-epidemics : applied in (ch3)
- medieval-mortality-estimates > contact-population-estimates : related (ch4)
- epidemic-scapegoating > first-exposure-epidemics : related (ch5)
- malthusian-trap > new-world-crops-population : prerequisite (ch7); population-ratchet-farming > new-world-crops-population : related (ch7)
- how-we-know-what-causes-what#ch1 > new-world-crops-population : applied in (ch8)
- new-world-crops-population > monoculture-blight-risk : leads to (ch9); food-web > monoculture-blight-risk : related (ch9)

Pages that should link back: `why-farming-began` (ch4 or ch8), `what-the-black-death-changed` (ch4), `why-spicy-is-not-a-taste` (ch8), `why-the-industrial-revolution-started-in-britain` (ch6), `how-money-changed-shape` (ch8), `why-dynasties-cycle` (ch2).

## Models (models.js)

- ch3: SIR; exact final size and peak. Ten-day illness, first case 1 in 1,000, slider ranges: mine. Counts illness, never deaths.
- ch4: a figure, no lab since the review: 6 million / (1 - decline), for 80, 90 and 95%.
- ch7: energy per acre from Young 1771 in Nunn and Qian, Table 1; 42 MJ a day for five people. Losses and yields are the reader's settings.
- ch8: a schematic figure, no lab since the review.
- ch9: binomial; chances mine. The slider stops at 70% because above that more varieties can make a very bad year likelier.
- No lab in ch4, ch5, ch6 or ch8, by choice. Three labs: ch3, ch7, ch9.

## Sources and how far each was read (all opened 2026-12-24)

Read in full or in the relevant parts:
- Koch, Brierley, Maslin, Lewis 2019: https://eprints.whiterose.ac.uk/id/eprint/154711/ (doi 10.1016/j.quascirev.2018.12.004). Population ranges, 90% (computed from their 60.5 million and a 6 million median), 55.8 Mha, half of the CO2 fall. Also the second-hand source for Cook and Borah, Rosenblat, Dobyns, Denevan, Zambardino, McEvedy and Jones.
- Jones 2003, "Virgin Soils Revisited", WMQ 60(4), doi 10.2307/3491697: skeletons, genetics not shown, Jamestown 80%, causes acting together.
- Livi-Bacci, lecture (Italian): https://labdisia.disia.unifi.it/livi/pubblicazioni/catastrofe-non-era-destino.pdf (Hispaniola 200,000-300,000 and 12,000 in 1518, smallpox December 1518, Guaraní, epidemics every fifteen years)
- Liebmann et al. 2016, PNAS: https://pmc.ncbi.nlm.nih.gov/articles/PMC4760783/ (Jemez: 5,000-8,000, 3,000, 1,860, under 850, 87%, fires)
- Walker, Sattenspiel, Hill 2015: https://doi.org/10.1038/srep14032 (Aché)
- Acuña-Soto et al. 2002: https://doi.org/10.3201/eid0804.010175 (cocoliztli)
- SlaveVoyages estimates: https://www.slavevoyages.org/assessment/estimates (tables by period and region); overview: https://legacy.slavevoyages.org/blog/brief-overview-trans-atlantic-slave-trade (10.7 million landed, children, chains, revolts, 1519, Brazil 1560-1620). No licence statement was found, so figures are credited and the charts are our own. More than 36,000 voyages: Micheletti et al. 2020, https://doi.org/10.1016/j.ajhg.2020.06.012
- Carney and Watkins 2021: https://www.redalyc.org/journal/3940/394069977011/ (introduction; one side of the rice debate)
- Nunn and Qian: https://www.kellogg.northwestern.edu/faculty/qian/resources/w15157.pdf (NBER WP 15157; QJE 2011, doi 10.1093/qje/qjr009). One quarter, Table 1, fallow. The journal version was not compared.
- Villalobos and Sevilla, "Potatoes: A Critical Review" (undated PDF, commissioned by the Forethought Foundation)
- FAO, Maize in human nutrition: https://www.fao.org/4/t0395e/T0395E07.htm (niacin or amino-acid balance: open) and T0395E01.htm
- Eltis, Morgan and Richardson 2007 (AHR 112:5), full text: https://historycooperative.org/journal/african-diaspora/ (one-fifth from Upper Guinea before 1750; "exclusively on Angola"; heel sowing, mortar and pestle, coiled baskets)
- Teagasc, TResearch, winter 2020: https://teagasc.ie/wp-content/uploads/media/website/publications/2020/TResearch_Winter2020_BreedingResistance_Web.pdf (Lumper)
- International Potato Center: https://cipotato.org/potato/native-potato-varieties/
- Chen and Kung, "Of Maize and Men", working paper (J Econ Growth 21, 2016): 18.77%, 36 of 267 prefectures by 1650, serious adoption from 1700. They convert it themselves to 19.68 million people (18.77% of 104.88 million). Its text calls the figure an upper bound for maize alone.
- Li Xinsheng: https://www.aisixiang.com/data/123261.html (24.73-27.98 million) and a chapter summary at m.fbs.qq.com/read/1054346923/7
- Ó Gráda: https://eh.net/encyclopedia/irelands-great-famine/
- Yoshida et al. 2013: https://doi.org/10.7554/eLife.00731 (HERB-1)
- Barquera et al. 2025: https://doi.org/10.1038/s41586-024-08515-5 (online December 2024); Majander et al. 2024: https://doi.org/10.1038/s41586-023-06965-x
- Lindo et al. 2016: https://doi.org/10.1038/ncomms13175 (57%; their model dates the fall to about 175 years ago)
- King et al. 2024: https://doi.org/10.1038/s41467-024-45894-9 (Skytrain; coldest decades)

Abstract only:
- Kistler 2018 https://doi.org/10.1126/science.aav0207 ; Spooner 2005 https://doi.org/10.1073/pnas.0507400102 ; Roullier 2013 https://doi.org/10.1073/pnas.1211049110 ; Muñoz-Rodríguez 2018 https://doi.org/10.1016/j.cub.2018.03.020 ; Taylor 2023 https://doi.org/10.1126/science.adc9691 ; Fernandes 2021 https://doi.org/10.1038/s41586-020-03053-2 ; Vågene 2018 https://doi.org/10.1038/s41559-017-0446-6 ; O'Fallon 2011 https://doi.org/10.1073/pnas.1112563108 ; Goss 2014 https://doi.org/10.1073/pnas.1401884111 ; Jia 2014 https://doi.org/10.1111/ecoj.12037 ; Gentilcore 2016 https://doi.org/10.1093/jhmas/jrv002 (pellagra epidemic in Italy for 150 years by 1900)

Second-hand:
- Reséndez, The Other Slavery: interview, https://www.historynewsnetwork.org/article/the-other-slavery-an-interview-with-historian-andr
- (rice: now read directly, see above)
- Crosby 1972: the term only
- (Lumper: now from Teagasc, see above)
- Chen Zhenlong 1593: Chinese press; the page says "the usual story"
- Kūmara: PLoS ONE 2021, https://doi.org/10.1371/journal.pone.0247643

Map data: Natural Earth, public domain (tools/land.json, copied from the ocean currents page).

Left out for want of a source: food exports from Ireland during the famine; a date for the first nixtamalization.

## Agreement with live pages

Black Death (method of estimates, scapegoating), money ch8 (Potosí 1545, Manila 1571), chilli ch8 (1591 or 1621), farming (maize about 9,000 years; caution on crowd diseases), Industrial Revolution (Malthus; ghost acres and slavery left to its ch6), public health (R0 and herd immunity), populations shrinking (demographic transition, linked in ch7; there is no separate live page on world population growth or on infectious disease history), dynasties (over 400 million by 1850; population and crises), French Revolution essay (1791, 1793, 1804).

## Status 2026-12-24 (writer)

Written, built and tested by the writer; not registered, not reviewed.

## Status 2026-12-24 (reviewer)

READY to register once `what-caused-the-french-revolution` is live. Taken out: the ch4 lab (a slider for the share of a people lost, with an inside-or-outside-the-band message) and the ch8 lab (a Kenyan temperature table; water and level land, not temperature, kept rice off most southern Chinese slopes). Figures carry both points. Corrected: rice (both sides read), the measles death rates (dropped: Jones gives over 20% for Civil War soldiers, a later article on measles in that war, jmvh.org, gives about 2%), 19.68 million, Hispaniola (effective size, 1508 count, dispute over earlier epidemics), other totals for 1492, land use per person behind the ice-core result, Lumper, pellagra, Reséndez, Tsimshian and Hemish named.
Read by the reviewer only as abstracts: the abstract-only list, Liebmann 2016, Majander 2024 and Yoshida 2013. Not opened: Jia 2014, Villalobos and Sevilla, the International Potato Center page, Micheletti 2020, the SlaveVoyages tables (only the overview), and the books by Crosby and Reséndez.

Verified-By: Claude Code (claude-opus-5-6; independent review of claims, sources, models, both languages and browser checks, 2026-12-24, thinking: on, effort unavailable)
