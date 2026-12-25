# how-coffee-and-tea-extract: brief and source record

**Question.** The same bag of beans: why is it sour one day, bitter the next, and sometimes just right?
**Path.** food/drinks/how-coffee-and-tea-extract/ · long essay · zh and en · 11 chapters, 6 labs, 10 diagrams. **`drinks` is a new subtopic of `food`** (only `cooking` and `flavor` exist in pages.config.js); suggested name 饮品 / Drinks.
**Titles.** Page heading: 咖啡和茶是怎么泡出味道的 / How Coffee and Tea Give Up Their Flavour. Search title (front matter): 咖啡萃取：粉水比例、研磨、时间和水温 · 茶为什么会涩 / Coffee Extraction Explained: Ratio, Grind, Time and Temperature.

| Chapter | Case | Lab / diagram | Limit stated |
|---|---|---|---|
| 1 Yield and strength | 20 g, 300 g, dried at home | lab: brew calculator; dg-mass (to scale) | 2.5 g held per g |
| 2 Sour first, bitter last? | eight 30-second portions | lab: steeping curve; dg-fractions, dg-grain | total solids only; 1:15 reads a tenth high |
| 3 Grind | whole beans against ground | lab: one particle | one size plus dust; end point fixed |
| 4 Is 18–22 % ideal? | classic chart, two camps | dg-chart (axes to scale) | drip, few beans, trained tasters |
| 5 Espresso | sour and bitter shot | dg-channel | two paths; unphysical parameter |
| 6 Water temperature, cold brew | same pH, different acid | lab: titration; dg-acid | strengths not matched; studies disagree |
| 7 Six tea types | one variety, six methods | dg-tea | lines are drawn by people |
| 8 Bitter and astringent tea | Longjing at 70–100 °C; first steep poured away | lab: steep after steep; dg-saliva | three points; same pace each steep |
| 9 Caffeine | two cups, three half-lives | lab: half-life; dg-caf (to scale) | not a dosing tool |
| 10 Open questions | – | – | only papers found |
| 11 What to change first | three worked cases | dg-tree | new beans, new start |

Changed from the gap brief: "sour, then sweet, then bitter" is examined and rejected as an order; the two-pool lab with fast acids and slow bitters was not built, because no source supports it (the data are for total solids). "Cold brew is not sour" and "tea types differ in oxidation" became questions. A tea lab was added so that the tea half has one.

## Models, and what is the page's own choice
- ch1: weights only. Drip yield = strength × drink ÷ dose; steeped yield = R·TDS/(1 − TDS), which reproduces Batali 2022 (4.30 % → 22.47 %, 3.46 % → 17.92 %). **Mine:** 2.5 g held per g (measured 2.48 ± 0.19, steeped coffee); the example weights; the home drying method and its error estimate.
- ch2: C = Ceq − (Ceq − C0)e^(−kt) with C0, Ceq and k from the thesis (ratio 5, median 972 µm, unstirred, hot brews cooled). C0 and Ceq are averages over roasts; k is by roast. **Held out:** 1:15 at 94 °C, model 1.48 % against 1.34 ± 0.07 % measured (said in the text).
- ch3 (rebuilt by the reviewer): stirred, k = 12D/r² (thesis eq. 4-4, D = 9.37e-11 at 99 °C, its regression over 63 stirred brews). Unstirred, k = 0.069 per min at any size: thesis section 4-5.2 gives 0.069 ± 0.017 as the average of settings 2 to 7 (579 to 1319 µm) and says grind has a much smaller effect without stirring. **Mine:** one particle size plus 50 µm dust, 10 % by weight; a rinsed rim of 103 µm, fitted to the 51.1 % rinse share; the unstirred rate used below 579 µm too. **The unstirred rate differs between batches:** 0.069 (1:15, 99 °C, average of six grinds), 0.0936 (same recipe, 1160 µm), 0.129 in ch2 (1:5, 94 °C, 972 µm, medium roast); said in the text. **Compared, not held out** (the same grinds are in the regression; 0.273 comes from the separate trials of section 4-5.3): 2.1 against 1.90 at 360 µm, 0.20 against 0.273 at 1160, 0.155 against 0.24 at 1319 per min, stirred. The exponential runs below the exact sphere solution by up to about 0.2 of the slow part in the first minutes (tested, and said in the text).
- ch6: Rao and Fuller's three titration points per sample, joined by straight lines (**mine**).
- ch8: A(1 − e^(−kt)), weighted least squares on Ayakdaş 2025 Table 2, black (n = 41) and green (n = 12) only; oolong (n = 4) had not levelled off at 80 °C, so it was left out. All fitted points lie within one standard error. **Mine:** equal pace in every steep; anything before 2 min is extrapolated (dashed in the chart, labelled in the readout; 10 to 22 % at 30 s over the four fits).
- ch9: one compartment, first-order. **Mine:** uptake 4 per hour (peak at about 50 min; EFSA gives 30–120). For 60 kg and 0.67 L/kg it gives about 10 % less than the peak levels on EFSA's slide (50 mg → 1.2, 150 mg → 3.6 mg/kg blood). The page shows cups, not milligrams, and no body weight, on purpose.

## Sources
"Opened" = the paper or page itself was read (at least the part used). "Abstract" = abstract only. "Second-hand" = another source's report.

| Used for | Source | Read |
|---|---|---|
| steeped yield about 21 % at any ratio, 2.48 g/g held | Liang, Chan, Ristenpart 2021, https://doi.org/10.1038/s41598-021-85787-1 | opened |
| steeping rates, grind sizes, stirring | Liang, PhD thesis, UC Davis, https://escholarship.org/uc/item/8cd8n7j8 | opened (ch. 3–4) |
| fast surface, slow pores | Moroney 2016, https://pmc.ncbi.nlm.nih.gov/articles/PMC4986356/ | opened |
| eight portions of a drip brew | Batali 2020, https://doi.org/10.1002/jsfa.10323 | abstract |
| same, details | https://sca.coffee/sca-news/25-magazine/issue-11/less-strong-more-sweet-byd7r | opened |
| taste over steeping time | Liang 2024, https://doi.org/10.1038/s41598-024-69867-6 | opened |
| polar aromas come out faster | Mestdagh 2014, https://doi.org/10.1016/j.foodres.2014.03.011 | abstract |
| 1957 report, 18–22 %, 1.15–1.35 % | Lockhart 1957, through Batali 2020 (Sci Rep) and the SCA article below | second-hand |
| directions of taste on the chart; 17.9 against 18.1 % (authors' judgement) | https://sca.coffee/sca-news/25/issue-13/towards-a-new-brewing-chart-xpj8t | opened |
| same | Frost 2020, https://doi.org/10.1111/1750-3841.15326 | abstract |
| 118 consumers, two clusters | Cotter 2021, https://doi.org/10.1111/1750-3841.15561 | abstract |
| new control charts | Guinard 2023, https://doi.org/10.1111/1750-3841.16531 | abstract |
| 87, 90, 93 °C at equal strength and yield | Batali 2020, https://pmc.ncbi.nlm.nih.gov/articles/PMC7536440/ | opened |
| particle sizes, dust and surface | Uman 2016, https://pmc.ncbi.nlm.nih.gov/articles/PMC4834475/ | opened |
| static and a little water | Harper 2024, https://pmc.ncbi.nlm.nih.gov/articles/PMC11402325/ | abstract |
| espresso: yield peak, less coffee, tamping, refractometer, about 30 % limit | Cameron 2020, https://www.osti.gov/pages/servlets/purl/1973594 | opened |
| two-path feedback | Lee, Smith, Arshad 2023, https://arxiv.org/abs/2206.12373 | opened |
| tamping, espresso caffeine | Kuhn 2017, https://doi.org/10.1016/j.jfoodeng.2017.03.002 | abstract |
| cold and hot: pH, titratable acid | Rao, Fuller 2018, https://pmc.ncbi.nlm.nih.gov/articles/PMC6207714/ | opened |
| cold and hot at equal strength | Batali 2022, https://pmc.ncbi.nlm.nih.gov/articles/PMC9407127/ | opened |
| sourness follows titratable acid | https://sca.coffee/sca-news/25/issue-15/manipulating-and-measuring-a-key-attribute-in-drip-brew-coffee-zwlhz | opened |
| cold brew storage | Wisconsin DATCP, https://datcp.wi.gov/Documents2/ColdBrewFactSheet.pdf | opened |
| 23 shop samples | https://pmc.ncbi.nlm.nih.gov/articles/PMC8071471/ | opened |
| very hot drinks | IARC press release 244, https://www.iarc.who.int/wp-content/uploads/2018/07/pr244_E.pdf | opened |
| acids below or above detection, roast and acids | https://pmc.ncbi.nlm.nih.gov/articles/PMC10074501/ | opened |
| six teas from one variety, times and temperatures | https://pmc.ncbi.nlm.nih.gov/articles/PMC10314197/ | opened |
| six types in a standard | ISO 20715:2023, https://www.iso.org/standard/75419.html | summary page only |
| ripened pu-erh microbes | https://pmc.ncbi.nlm.nih.gov/articles/PMC13564671/ | opened |
| Liupao: 12 h pile, bacteria matter less | https://pmc.ncbi.nlm.nih.gov/articles/PMC11190490/ | opened |
| polyphenol oxidase, theaflavins | https://pmc.ncbi.nlm.nih.gov/articles/PMC12326144/ | opened |
| astringency and saliva | https://pmc.ncbi.nlm.nih.gov/articles/PMC13707796/ | opened |
| bitterness of catechins and caffeine | https://pmc.ncbi.nlm.nih.gov/articles/PMC12939469/ | opened |
| milk proteins and polyphenols | https://pmc.ncbi.nlm.nih.gov/articles/PMC12691986/ | abstract |
| Longjing at 70–100 °C | https://pmc.ncbi.nlm.nih.gov/articles/PMC12181020/ | opened |
| caffeine at 2, 5, 10 min | Ayakdaş 2025, https://pmc.ncbi.nlm.nih.gov/articles/PMC12248710/ | opened |
| 14–61 mg, no trend by type | Chin 2008, https://doi.org/10.1093/jat/32.8.702 | abstract |
| 259–564 mg, same shop | McCusker 2003, https://doi.org/10.1093/jat/27.7.520 | abstract |
| mg per 12 oz, 400 mg, children, pregnancy, 1,200 mg | FDA, 28 Aug 2024, https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much | opened |
| 200 / 400 mg, 3 mg/kg, half-life 4 h (2–8) | EFSA explainer 2015, https://www.efsa.europa.eu/sites/default/files/corporate_publications/files/efsaexplainscaffeine150527.pdf (the opinion, https://doi.org/10.2903/j.efsa.2015.4102, refused automated access) | opened (explainer) |
| peak time, volume, peak levels | EFSA slides 2015, https://efsa.europa.eu/sites/default/files/event/documentset/150305-p09.pdf | opened |
| pregnancy, 200 mg a day | NHS, reviewed 15 June 2026, https://www.nhs.uk/pregnancy/keeping-well/foods-to-avoid/ | opened (reviewer) |
| tea and coffee not for babies or young children | NHS, reviewed 5 Oct 2022, https://www.nhs.uk/conditions/baby/weaning-and-feeding/drinks-and-cups-for-babies-and-young-children/ | opened (reviewer) |
| pregnancy, lower intake above 300 mg a day | WHO eLENA, updated 9 Aug 2023, https://www.who.int/tools/elena/interventions/caffeine-pregnancy | opened (reviewer) |
| six tea types in China's standard | GB/T 30766-2014 | second-hand (reprints) |
| pregnancy 8.3 h (3–16) | Knutti 1981, https://doi.org/10.1007/bf00637512 | abstract |
| CYP1A2, smoking, contraceptives, medicines | https://pmc.ncbi.nlm.nih.gov/articles/PMC12954933/ | opened |
| caffeine and sleep | Gardiner 2023, https://doi.org/10.1016/j.smrv.2023.101764 ; Gardiner 2025, https://pmc.ncbi.nlm.nih.gov/articles/PMC11985402/ | abstracts |

**Left out for want of a source:** how much milk reduces astringency; the often quoted share of caffeine lost in a 30-second rinse (an extrapolation that could not be traced); tea “fermented” by degree in per cent; whether cold brew is easier on the stomach; caffeine by roast.

## Concepts
coffee-extraction-yield-strength (#ch1), coffee-extraction-kinetics (#ch2), espresso-channelling (#ch5), six-tea-types-processing (#ch7), tea-astringency (#ch8), caffeine-half-life (#ch9), and the frontier concept coffee-tea-frontier (#ch10).

## Proposed edges (from > to : type, chapter)
- brownian-motion-diffusion > coffee-extraction-kinetics : prerequisite, ch2
- dissolution-saturation > coffee-extraction-kinetics : related, ch2
- cooking-time-thickness > coffee-extraction-kinetics : same square law (for stirred coffee), ch3
- coffee-extraction-yield-strength > espresso-channelling : prerequisite, ch5
- collision-theory > coffee-extraction-kinetics : contrast (speed-up by heat, but transport, not reaction), ch6
- ph-scale > coffee-tea-frontier : application (pH against titratable acid), ch6
- enzymes > six-tea-types-processing : application, ch7
- drug-half-life-plateau > caffeine-half-life : application, ch9
- cyp-drug-interactions > caffeine-half-life : related, ch9

## Pages that should link back
dissolution-saturation (step2), random-walks (ch3), why-cooking-times-vary (ch2), ph-scale (step1), body-in-balance (ch2), what-sleep-does.

Status 2026-12-24 (writer): written, built and tested; not reviewed, not registered.

Status 2026-12-24 (reviewer): READY. Corrected: ch3 square law limited to stirred brews and the unstirred lab setting rebuilt; ch6 second cold-brew study (pH, not titratable acid, differed); ch8 rinse labelled as an estimate in the lab; ch9 limits from NHS and WHO, half-life figures for smoking and the pill, lab wording; ch7 GB/T 30766 and process terms, limits of the Liupao study; ch10 and ch11 acid claims. Not verified: Lockhart 1957, the texts of GB/T 30766 and ISO 20715, the full EFSA opinion, and the papers marked "abstract".
Verified-By: independent review by a separate Claude Code session (claude-opus-5-6): sources opened as listed, models re-derived with separate code, English against Chinese, browser checks at 1280, 390 and 320 px

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Ch6 and ch9: advice to the reader is gone; the agencies' figures stay.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
