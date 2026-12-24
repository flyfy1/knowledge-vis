# BRIEF · earth/climate/how-hurricanes-form

台风是怎么形成的，和飓风有什么区别 / How Do Hurricanes Form? Hurricane vs Typhoon vs Cyclone.
Entry: round-3/PLAN.md, R6; rules in round-3/WRITER-TASK.md and kg-1222/WRITER.md. Outline and essay by Claude Code (claude-opus-5-6), 2026-12-24.

**Q.** 一团雷雨，怎么变成几百千米宽的旋涡？ **Answer:** warm water evaporates, the vapour condenses aloft and gives off heat, pressure falls and air
is drawn in; the Earth's turning makes it spin; more wind means more evaporation. Cool water, shear or land breaks the loop.

**Differs.** `how-weather-is-forecast` ch7 (`tropical-cyclone-heat-engine`) keeps the heat engine, its cross-section and derivation, ch1 the Coriolis
force, ch6 ensembles; `atmospheric-circulation` #step2 the Coriolis lab; `what-causes-tides` spring tides; `why-the-planet-warms` the warming. This page links to
them. Ch6 here uses the same constants as `how-weather-is-forecast` ch7 (a test compares the two) and adds the income-and-spending picture and the check against published values.

## Outline

| Ch | Question | Lab / diagram |
|---|---|---|
| 1 | Hurricane, typhoon, cyclone? | Fig. 1 names; Fig. 2 four scales, each on its own averaging time |
| 2 | What does it need to form? | Fig. 3 four steps |
| 3 | How does heat become wind? | Fig. 4 the loop |
| 4 | Why does it spin, why not at the equator? | **Lab 1** ring of air |
| 5 | Why is the eye calm? | Fig. 5 slice |
| 6 | How strong can it get? | **Lab 2** income and spending; Fig. 6 formula against published values |
| 7 | Why does it weaken? | Fig. 7 shear; **Lab 3** stirring the sea |
| 8 | What does the cone mean? | **Lab 4** a hundred tracks; Fig. 8 same cone, two storms |
| 9 | Surge, rain or wind? | Fig. 9 deaths by cause; **Lab 5** surge; Bhola, Nina, Katrina |
| 10 | Climate change? (2026) | Fig. 10 the IPCC's words for certainty |
| 11 | How do you read a track map? | Fig. 11 what is on it and what is not; official services |

**Link.** `coriolis-geostrophic-wind`, `tropical-cyclone-heat-engine`, `ensemble-probability-forecast`, `latent-heat-refrigerant`, `carnot-cycle`, `atmospheric-circulation`, `spring-neap-tides`, `why-the-planet-warms`.
`ekman-transport` (ch7, upwelling), `climate-feedbacks` (ch10, vapour).
**New.** `+tropical-cyclone-ingredients`, `+eyewall-angular-momentum`, `+maximum-potential-intensity`, `+wind-shear-cold-wake`, `+forecast-cone-meaning`, `+storm-surge-setup`, `+tropical-cyclone-frontier`.
**Search.** en how do hurricanes form step by step; hurricane vs typhoon vs cyclone. zh 台风是怎么形成的全部过程; 台风是怎么形成的详细过程; 台风和飓风的区别.

## For the registrar

- Category `earth`, subtopic `climate` (exists), stage `senior`. `page.json` has no status. Built and tested in a clone of `reg-repo` at 17be78c0e.
- **Four aliases to reassign in the same step as registration**, so that these searches open this page: 台风怎么形成, 飓风怎么形成 (zh), how hurricanes form, how typhoons form (en). They sit on `tropical-cyclone-heat-engine` (`how-weather-is-forecast/REGISTRY.json`). The reviewer scored them with `search/concept-search.js` on hand-built records, so take the numbers as approximate: today the old owner wins all four (90). Deleting them alone is not enough: the old owner still leads for 飓风怎么形成 and how hurricanes form, and ties for 台风怎么形成. Given to `tropical-cyclone-ingredients` (#ch2 of this page), all four open this page (90). The registrar decides the mechanism and should rerun the search test. In the same run hurricane vs typhoon and 台风和飓风的区别 found this page's concepts, but not the page itself or #ch1 first: a pin to #ch1 would be better. No other alias or id collides (66 strings against site-registry.json).
- Whole-question phrases (how do hurricanes form step by step; hurricane vs typhoon vs cyclone; 台风是怎么形成的全部过程 / 详细过程; 台风和飓风的区别) belong to the page, so no concept claims them; title and description carry the words.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| tropical-cyclone-heat-engine > maximum-potential-intensity | foundation | ch6 |
| carnot-cycle > maximum-potential-intensity | foundation | ch6 |
| latent-heat-refrigerant > tropical-cyclone-ingredients | foundation | ch3 |
| coriolis-geostrophic-wind > eyewall-angular-momentum | foundation | ch4 |
| tropical-cyclone-ingredients > eyewall-angular-momentum | foundation | ch4 |
| maximum-potential-intensity > wind-shear-cold-wake | foundation | ch7 |
| ensemble-probability-forecast > forecast-cone-meaning | foundation | ch8 |
| spring-neap-tides > storm-surge-setup | connection | ch9 |
| climate-feedbacks > tropical-cyclone-frontier | connection | ch10 |
| maximum-potential-intensity > tropical-cyclone-frontier | foundation | ch10 |

### Pages that should link back here

- how-weather-is-forecast #ch7 → #ch6 and #ch2; #ch6 → #ch8 · what-causes-tides #ch4 → #ch9 · atmospheric-circulation #step2 → #ch4 · why-the-planet-warms → #ch10

## Labs and models (models.js, checked by tests/models.cjs)

| Ch | Model | Own settings | External or independent check |
|---|---|---|---|
| 4 | M = rv + fr²/2; bulk drag on a slab | inflow 8 m/s, layer 1 km, Cd 1.5e-3 | exact conservation; separate integration in time |
| 6 | ε(heat + friction) against ρCdV³ | outflow −73 °C, 80% humidity, Ck/Cd 0.9 | the closed form; how-weather-is-forecast's model; +20% for friction heat (Bister and Emanuel 1998); pyPI sample output 2004: medians within 10% at 27–30 °C, far too high below 27 °C (said in the text) |
| 7 | mix until the bulk Richardson number is 0.6 (Price 2009, eq. 5) | uniform warm layer at 29.5 °C, then 0.15 °C/m; heat taken 5e7 J/m² scaled with time overhead; density from temperature only | heat budget closes; Price's floats: 85 to 135 m stirred, about 5 °C for the thin layer; 0.12 °C for 5e7 J/m² over 100 m |
| 8 | round errors sized so that 2/3 fall in each NHC circle | error persistence 0.99 per 12 h, **set** so that whole tracks stay inside 60–70% (the lab says so) | share per circle; whole-track share agrees with the NHC statement by construction, not as a test |
| 9 | steady set-up, even depth, exact root; 1 cm per hPa | flat bed, steady onshore wind | Stewart: 100 km, 40 m/s, 20 m → 2.7 Pa, 1.3 m; stepwise integration |

No lab has a town, a coast line or the reader's place. The 0.15 °C/m below the warm layer was chosen near Price's thin-layer float, so that check is partly circular; the stirred depths are not.

## Sources

"read" = page or paper opened; "part" = read in part; "extract" = seen only in a search extract; "quoted" = seen as quoted by another source. The last two are marked 转引 / second-hand in the text.
nhc.noaa.gov, aoml.noaa.gov and ipcc.ch answered automated reading with 403. The reviewer read AOML's answers in the University of North Texas web archive (2008); IPCC chapter copies at two repositories were refused too. IPCC wording: "very likely" for peak wind and the category 4–5 share is chapter 11 (quoted by Carbon Brief); the summary, quoted by WMO, says "high confidence" for the same finding.

| Claim | Value | Where |
|---|---|---|
| Names by region; 39 and 74 mph | | https://oceanservice.noaa.gov/facts/cyclone.html (read) |
| Saffir–Simpson edges, 1-minute average | 119/154/178/209/252 km/h | https://www.weather.gov/mfl/saffirsimpson (read) |
| China's classes | 10.8, 17.2, 24.5, 32.7, 41.5, 51.0 m/s | https://www.weather.com.cn/zt/tqzt/lh903/11/59727.shtml (read; reprints GB/T 19201-2006) |
| Averaging time by agency: US 1, CMA 2, JMA and HKO 10 min | IBTrACS notes, table 3 | https://www.ncei.noaa.gov/sites/default/files/2025-04/IBTrACS_version4r01_Technical_Details.pdf (part) |
| Japan's classes, 10 min; typhoon from 17 m/s | 33, 44, 54 m/s | https://www.jma.go.jp/jma/kishou/know/typhoon/1-3.html, /1-1.html (read) |
| Hong Kong's classes, 10 min | 118, 150, 185 km/h | https://www.hko.gov.hk/en/informtc/class.htm (read) |
| 1 min to 10 min at sea 0.93, formerly 0.88 | Harper et al. 2010 | Typhoon Committee Operational Manual 2023, app. 1-A, table 2: https://typhooncommittee.org/55th/docs/item%207/TCP-23EDITION2023_revised20230215.pdf (part) |
| Conditions for formation | 27 °C to 46 m; 4,900 m; 480 km; 37 km/h | https://noaa.gov/jetstream/tropical/tropical-cyclone-introduction (read) |
| 26.5 °C over 50 m; 500 km; need for a disturbance | | AOML FAQ A15, 2008 copy: https://webarchive.library.unt.edu/eot2008/20080917163307/http://www.aoml.noaa.gov/hrd/tcfaq/A15.html (read by the reviewer) |
| 80 to 90 named cyclones a year | 83.7 (1968–1989); about 90 | AOML FAQ E10, 2008 copy: https://webarchive.library.unt.edu/eot2008/20080917163307/http://www.aoml.noaa.gov/hrd/tcfaq/E10.html; Dong et al. 2022 (both read) |
| 25 typhoons, 3 landfalls in Japan, 1991–2020 | | https://www.jma.go.jp/jma/kishou/know/typhoon/1-4.html (read) |
| Heat 6.0e14 W, wind 1.5e12 W | 1/400 | AOML FAQ D7, 2008 copy: https://webarchive.library.unt.edu/eot2008/20080917163307/http://www.aoml.noaa.gov/hrd/tcfaq/D7.html (read by the reviewer) |
| The threshold for deep convection follows the air above | rising since the 1980s in step with upper-air temperature | Dong et al. 2022, https://repository.library.noaa.gov/view/noaa/53023 (part); McTaggart-Cowan et al. 2015 (abstract only) |
| Vamei, 150 km from the equator, once in 100–400 years | | https://science.nasa.gov/earth/earth-observatory/a-rare-cyclone-on-the-equator-3441 (read) |
| Eye 32–64 km, from 74 mph, formation not fully understood; eyewall replacement | | https://noaa.gov/node/10857 (read) |
| Eye calm is momentary; right side stronger | | https://www.jma.go.jp/jma/kishou/know/typhoon/2-1.html (read) |
| Friction heat raises the limit ~20%; Emanuel 1986 | | https://texmex.mit.edu/pub/emanuel/PAPERS/bisteremanuel98.pdf (part) |
| Formula, Ck/Cd 0.9, reduction 0.8 | | https://gmd.copernicus.org/articles/14/2351/2021/ (part) |
| Published limits by sea temperature | medians 36.2, 43.4, 54.5, 67.1, 75.0, 79.4, 86.1 m/s at 24–30 °C (±0.25 °C bins, 30° S–30° N, all months of 2004) | own tabulation of `vmax` in https://github.com/dgilford/tcpyPI data/full_sample_output.nc |
| Cooling 1–4 °C; mixing rule; 5e7 J/m² | Price 2009 | https://os.copernicus.org/articles/5/351/2009/os-5-351-2009.pdf (part) |
| Movement; energy; weakening over land | | https://www.jma.go.jp/jma/kishou/know/typhoon/1-1.html (read) |
| 67th percentile circles since 2007; 90% ellipses, experimental in 2026, comments to 30 November | PNS 26-22 | https://www.weather.gov/media/notification/pdf_2026/pns26-22_proposedchanges_TC_conegraphics.pdf (read) |
| 2026 Atlantic radii | 25, 39, 49, 62, 77, 95, 134, 200 n mi | NHC cone page (extract); 25, 62 and 200 also at https://oraweather.com/blog/how-to-read-a-hurricane-cone/ (read) |
| Whole track inside 60–70% | | same blog, citing NHC (quoted) |
| Centre leaves the cone about a third of the time; each circle holds 67% of five years of errors | NHC acting director, 17 October 2022 | https://www.weather.gov/news/101722-jamie-rhome-cone (read by the reviewer) |
| Japan's 70% circle | | https://www.jma.go.jp/jma/kishou/know/typhoon/7-1.html (read) |
| Hong Kong's 70%, radii | 100, 170, 255, 345, 465 km | https://www.hko.gov.hk/sc/wxinfo/currwx/tc_gis.htm (read) |
| US direct deaths 1963–2012 | surge 49, rain 27, wind 8, surf 6, offshore 6, tornado 3, other 1%; six storms, two-thirds | https://severeweather.wmo.int/TCFW/RAIV_Workshop2019/31_Loss-of-life_EdRappaport.pdf (read) |
| 2013–2022: 251 of 442 direct deaths from rain flooding (56.8%) | | https://noaa.gov/node/10994 (read by the reviewer) |
| 2013–2022: surge 50 of 442 (11%) | NHC study | https://www.foxweather.com/extreme-weather/rainfall-flooding-deaths-hurricanes-tropical-cyclones (quoted) |
| Surge: 1 cm per hPa, wind squared | | https://www.jma.go.jp/jma/kishou/know/typhoon/4-1.html (read) |
| Set-up formula and example | | Stewart, ch. 17.3, geo.libretexts.org (read) |
| Bhola | 300,000 to 500,000 | https://wmo.int/media/news/worlds-deadliest-tropical-cyclone-was-50-years-ago (read); low end better documented (extract) |
| Bangladesh 2007, 4,234; measures | | https://pmc.ncbi.nlm.nih.gov/articles/PMC3302549 (part); this paper uses 500,000 for 1970 |
| Nina: 1,605 mm, 62 smaller dams, 26,000 and about 100,000 (citing Hu and Luo 1992), reservoir "greatly undersized" | Yang et al. 2017 | https://repository.library.noaa.gov/view/noaa/59984 (part) |
| Nina: far higher estimates, contradictory records | up to 240,000 | secondary articles (extract); no figure printed |
| Katrina: 1,833; surge 24–28 ft, 27.8 ft; Cat 5 to 3; 80% of the city; ages | NHC report, 10 August 2006 | https://biotech.law.lsu.edu/katrina/govdocs/TCR-AL122005_Katrina.pdf (part) |
| Katrina: 1,392 | revision of January 2023 | https://www.foxweather.com/extreme-weather/hurricane-katrina-maria-death-toll-adjustment (quoted) |
| IPCC AR6 wording | | https://www.carbonbrief.org/explainer-what-the-new-ipcc-report-says-about-extreme-weather-and-climate-change; https://wmo.int/media/magazine-article/regional-trends-extreme-events-ipcc-2021-report (quoted) |
| Rapid intensification "likely" more frequent over 40 years | IPCC AR6 | Carbon Brief explainer, as above (quoted) |
| Higher sea level raises coastal flooding, all else equal | | GFDL review, sec. 2E (part) |
| 7% per °C | | https://insideclimatenews.org/?p=56860 (quoted) |
| Rain +14% (6–22), wind 1–10% at 2 °C; attribution "premature"; IPCC medium confidence that some changes exceed natural variability | 20 November 2024 | https://www.gfdl.noaa.gov/global-warming-and-hurricanes/ (part) |
| Offshore rapid intensification, 1980–2020, and its caveats | Li et al. 2023 | https://pmc.ncbi.nlm.nih.gov/articles/PMC10449825/ (part) |
| Melissa 60 → 120 kt in 24 h, 160 kt | early report, 3 November 2025; NHC's final report is said to give 190 mph (extract) | https://www.cedim.kit.edu/download/CEDIM-FDA-Reprot_Hurricane_Melissa.pdf (part) |
| 2025 forecast scores | | https://www.wistv.com/2026/04/06/2025-hurricane-season-how-well-did-national-hurricane-center-do-what-does-it-mean-2026/ (read) |
| Google model | | extracts of the NHC report |
| China's four signals | | https://www.gov.cn/gongbao/content/2008/content_912553.htm (read) |
| US watch 48 h, warning 36 h | | https://www.weather.gov/safety/hurricane-ww (read) |
| Hong Kong's signals 1, 3, 8, 9, 10 | | hko.gov.hk tcws.pdf (extract) |

Left out for lack of support: any 2-minute conversion factor; Melissa's death toll; whether 2.5 °C of cooling stops a storm; the share held by the circles of mainland China's National Meteorological Center (no text of its own found, and the page says so).

## Status 2026-12-24 (writer)

Written, built and tested in a scratch clone; not registered, no git writes. Model checks 135/135, browser checks 276/276 (zh and en at 1280, 390, 320 px, reduced motion), canvas sweep PASS (996 states, zh and en). All labs looked at in both languages at 320 px in the default state and in English in switched states, and in Chinese at 1280 px.

For the reviewer: the claims marked second-hand; the share of the ch6 match that is luck (said in the text); the ch8 whole-track share, which is set and not tested; the wording on the three disasters in ch9 and on certainty in ch10. No meteorologist has read it.

## Status 2026-12-24 (reviewer): READY

Verified-By: Claude Code (claude-opus-5-6), independent review session, 2026-12-24: cold read in zh and en, sources reopened, all five labs recomputed with separate code, every lab and diagram looked at at 320 px in zh and en, labs also in switched states. No meteorologist has read it.

- **Ch6:** the lab now runs from 27 to 30 °C only and says why (26 °C gave 68 m/s against a published median of 54.5). The writer's inference on 26.5 °C is replaced by Dong et al. 2022 and McTaggart-Cowan et al. 2015.
- **Ch3, ch2:** NOAA laboratory answers read in the 2008 library copy; second-hand mark dropped. "86 a year, barely moved in four decades" became "80 to 90 a year"; the claim of no change had no opened source.
- **Ch8:** the lab says its whole-track share is tuned to the published 60 to 70%. "About a third of the time" is now first-hand from the acting director. Error years added.
- **Ch9:** 57% first-hand (251 of 442). Katrina's 1,833 is from the 2006 report, not "the first official report".
- **Ch10:** added that the IPCC has medium confidence that some changes exceed natural variability, and that this is not attribution (GFDL's summary; WMO also quotes "cannot be explained by internal variability alone"). Melissa is spelled 梅丽莎, as on how-weather-is-forecast.
- **Lab instructions that could not be followed:** ch4 (friction compared at 0°, where there is no wind), ch9 (doubling 40 m/s with a limit of 70), ch7 ("hardly cools" is untrue for a thin layer and a slow storm).
- **Smaller:** the ch8 result line for small storms; the ch6 "Limit" label, which the wind line crossed, now has its own plate; the zh description of Fig. 3; "V. strong" for Japan's second class.

Own code confirmed the per-circle two-thirds and 90%; the whole-track share is set by hand and was only rerun with the page's code.

Still second-hand: the 60 to 70% sentence and most 2026 radii, storm surge 11%, Bhola's better-documented low end, Katrina's 1,392, Google's score, IPCC wording (quoted by WMO and Carbon Brief). Not found: a Chinese agency's own text on 2-minute averaging or on its forecast circle; the page says so for both.
