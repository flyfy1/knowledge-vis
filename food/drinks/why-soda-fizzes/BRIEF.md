# why-soda-fizzes: brief and source record

**Question.** Where are the bubbles before you open a soda, and why does a shaken one spray if its pressure has barely changed?
**Path.** food/drinks/why-soda-fizzes/ · long essay · zh and en · 11 chapters, 5 labs, 8 diagrams. No new subtopic (`drinks` exists).
**Titles.** Heading: 可乐为什么会冒泡？摇了为什么会喷？ / Why Does Soda Fizz, and Why Does It Explode When You Shake It? Search title: 可乐为什么会冒泡？摇过为什么会喷，曼妥思又是怎么回事 / Why Does Soda Fizz? Shaken Cans, Mentos and Coke, and Going Flat.

| Chapter | Lab / diagram | Limit stated |
|---|---|---|
| 1 Where are the bubbles before you open it? | dg-tie | a tie takes time |
| 2 How much gas in a cola | lab: closed bottle, cold and warm | pure water, 5 % air space (mine), stops at 30 °C |
| 3 The hiss | dg-hiss (to scale) | depends on the air space chosen |
| 4 Why one spot | lab: will this bubble live?; dg-fibre | round bubble, tension of pure water |
| 5 Why they grow as they rise | lab: one bubble rising | formula for champagne, a lone bubble |
| 6 Why shaken soda explodes | lab: same gas, more starts; dg-measure (to scale), dg-shake | number and size of bubbles are mine; no waiting time from it |
| 7 Tapping | dg-tap (to scale) | beer, preprint |
| 8 Mentos and Coke | dg-pits (to scale); back to lab 4 | pit size inferred with the same formula |
| 9 Why it stings | dg-sting | mostly abstracts; 12 people |
| 10 Frontier, December 2026 | none | only what was opened |
| 11 Opening a shaken one; keeping the fizz | lab: going flat | worst-case swap of the gas on top; time open not counted |

## Points where the page differs from what is often said
- **Shaking.** The page does not say that shaking leaves the pressure unchanged. It says that measured changes are small and of either sign: +3.5 psi on a can (Missouri class) and a slight fall in champagne (Vreme 2015 as reported by Wine Spectator). The full Vreme paper was refused (403). That the sources disagree because of the starting balance is my inference and marked so; the physics FAQ supports the mechanism.
- **Scratches.** Zhang and Xu say fibres "rather than" scratches; glasses etched on purpose are the exception (Liger-Belair 2021).
- **The sting.** "Not bubbles" would overstate it: bubbles are not needed, but air bubbles made it stronger (Wise 2013, experiment 2).
- **Waiting.** The trial's authors recommend waiting, but their own delays (15 s to over 6 min, mean 94 s) showed no clear effect. The page gives no time.

## Models, and what is the page's own choice
- Henry: NIST WebBook, 0.034 mol/(kg·bar) at 298.15 K, 2400 K, the same pair as how-bread-rises. 1 kg of drink counted as 1 L. **Mine:** air space 5 % of the drink; no sugar; only CO2 in the space.
- Smallest bubble: 2σ/(c/kH − P0), σ = 0.072 N/m (Kuntzleman 2021). Times: steady diffusion to a sphere, D = 2×10⁻⁹ m²/s.
- Rising bubble: eq. 26 of the culinary review (from Liger-Belair and others), start radius 10 µm.
- Shaken bottle: growth by diffusion plus 400 µm/s (champagne) taken in proportion to the excess gas; Stokes rise with a drag correction. **Mine:** 100 to 10 million bubbles, radii 10 to 100 µm evenly spread in ratio, 20 cm depth, 25 mL of room; no merging, no fibres, no drainage. It shows an order, not a prediction.
- Going flat: **mine:** each opening swaps all gas in the space for air, then a full tie.
- Checks in tests/models.cjs with values not used to build the models: Florida table 2 (eight values), Liger-Belair's 1.7 g/(L·bar) and 0.7 µm, Kuntzleman's 0.5 µm and 3.2 ± 0.4 g/L, about a million bubbles in a flute and the 0.4 volume ratio, a separate derivation of the rising bubble (its prefactor 0.991 is the textbook thin-layer value, no source opened), the Missouri can (opening and fridge) the 1994 champagne test's 4 and 2 atm, and Lange's solubility table (reviewer). The Florida table is itself calculated with Henry's law, so it checks the constants, not nature.

## Sources
"Opened" = the page or paper itself was read (at least the part used). "Abstract" = abstract only. "Second-hand" = another source's report.

| Used for | Source | Year | Read |
|---|---|---|---|
| Henry's constant | NIST Chemistry WebBook, CO2, https://webbook.nist.gov/cgi/cbook.cgi?ID=C124389&Mask=10 | – | opened |
| volumes, table 2 | Song et al., Univ. Florida FSHN20-34/FS379, https://edis.ifas.ufl.edu/publication/FS379 | 2020, rev. 2024 | opened |
| 1,400 h, about 20 % of gas in bubbles, D, water pressure | Zenit and Rodríguez-Rodríguez, Physics Today 71(11):44, https://arxiv.org/abs/1810.04733 | 2018 | opened (preprint); its line on Priestley's method is not used |
| critical radius, sites, etched glasses, one million bubbles, ratio 0.4 | Liger-Belair and Cilindre, ACS Omega 6:9672 (PMC8047704) | 2021 | opened |
| fibres in champagne glasses | Liger-Belair et al., 10.1021/la049960f; 10.1021/jp051650y; 10.1021/jp0640427 | 2004–2006 | abstract |
| 10 µm, 400 and 150 µm/s, eq. 26, fibre length | Mathijssen et al., Rev. Mod. Phys. (2023), https://arxiv.org/abs/2201.12128 | 2022/2023 | opened, bubble section; growth rates second-hand there |
| fibres, not scratches | Zhang and Xu, Elements 4:47 | 2008 | opened |
| can: 50, 3.5 and 24 psi, tapping | Missouri S&T class page, https://web.mst.edu/jthomas/classes/2211/lessons/pressure/mt_dew/index.html | – | opened |
| shaking champagne | Vreme et al., J Colloid Interface Sci 439:42, 10.1016/j.jcis.2014.10.008 | 2015 | abstract, which does not state the result |
| its result | Wine Spectator, https://www.winespectator.com/articles/shaken-champagne-just-give-it-a-few-minutes-51046 | 31 Dec 2014 | opened; second-hand for the paper |
| bottle not in balance | Physics FAQ, "Some Questions About Fizziks", archived copy of desy.de | 1996 | opened |
| shaking mixes in small bubbles | Scientific American (C. Wight), https://www.scientificamerican.com/article/why-does-a-shaken-soda-fi/ | – | opened |
| tapping trial | Sopina et al., https://arxiv.org/abs/1912.01999 | 2019 | opened (preprint; no journal version found). Cans were a brewer's gift; the brewer was not involved |
| Mentos | Coffey, Am J Phys 76:551, 10.1119/1.2888546, copy at https://chimie.agroparistech.fr/chimie1a/pdf/mentos_eruption_explained.pdf | 2008 | opened in full (reviewer) |
| pits, counts, 3.2 g/L, diet question | Kuntzleman and Kuntzleman, Molecules 26:1691 | 2021 | opened |
| altitude; 2 to 7 µm | Kuntzleman and Johnson, J Chem Educ, 10.1021/acs.jchemed.9b01177, via https://sciencedaily.com/releases/2020/04/200401111651.htm | 2020 | news release; 2 to 7 µm quoted in the 2021 paper |
| taste of CO2 | Chandrashekar et al., Science 326:443, 10.1126/science.1174601; NIH release (archived) | 2009 | abstract; release opened |
| pain nerves | Wang, Chang and Liman, J Neurosci, 10.1523/jneurosci.2715-10.2010 | 2010 | abstract |
| half-tongue tests | Simons 1999, 10.1523/jneurosci.19-18-08134.1999; Dessirier 2000, 10.1093/chemse/25.3.277; Dessirier 2001, 10.1093/chemse/26.6.639 | 1999–2001 | abstract |
| pressure chamber, air bubbles | Wise et al., PLOS ONE 8:e71488 | 2013 | opened |
| unshaken water at 15 to 35 °C: no overflow, faster growth than theory; shaken overflows | de Gooijer, BSc thesis, https://essay.utwente.nl/63471/ | 2013 | abstract |
| spoon; 6, 4 and 2 atm | Scollary, https://theconversation.com/no-putting-a-spoon-in-an-open-bottle-of-champagne-doesnt-keep-it-bubbly-but-there-is-a-better-way-171823 | 2022 | opened; second-hand for the 1994 test by Valade and colleagues (Le Vigneron Champenois). It doesn't say whether the atmospheres are gauge or absolute |
| Schweppe: born in Witzenhausen, Geneva, company 1783, London 1792 | Wikipedia, Johann Jacob Schweppe (the institute's article only says "Swiss jeweler") | – | opened (reviewer) |
| solubility at 4, 10, 20, 25 °C | Lange's Handbook, 10th ed., as given on Wikipedia, Carbon dioxide (data page) | – | second-hand (reviewer) |
| Priestley, Schweppe | Science History Institute, https://www.sciencehistory.org/stories/magazine/powerful-effervescence/ | – | opened |

**From reasoning, said so in the text:** why the two shaking results differ (ch10); how to open a shaken bottle (ch11); why squeezing a bottle doesn't help (ch11). The quiz answers follow from chapters 2, 4 and 8.

**Refused or not used:** ScienceDirect and academia.edu copies of Vreme 2015; the Micro-Measurements blog on a shaken can; "10 mbar" and "220 s" (seen only second-hand); Wikipedia dates for Priestley.

## Safety
No experiment with a closed or shaken container. The Mentos fountain is explained, not given as steps, with one warning: plastic bottle, outdoors, face away, not for children alone, never put the cap back on. Opening a shaken bottle: loosen slowly, away from the face. No pump-type fizz keepers. No health claims about soft drinks.

## Proposed edges
- dissolution-saturation > henrys-law-carbonation : prerequisite (ch1, ch2)
- dynamic-equilibrium > henrys-law-carbonation : explains (ch1)
- pressure > henrys-law-carbonation : prerequisite (ch1)
- henrys-law-carbonation > critical-bubble-radius : leads to (ch4)
- critical-bubble-radius > bubble-nucleation-site : explains (ch4)
- frozen-bubble > critical-bubble-radius : related (ch4)
- emulsifier-film > critical-bubble-radius : related (ch4)
- bubble-nucleation-site > soda-geyser : applies to (ch8)
- henrys-law-carbonation > going-flat : applies to (ch11)
- soda-geyser > bubble-frontier : leads to (ch10)

## Pages that should link back
dissolution-saturation (step 1), why-popcorn-pops (ch2), how-cheese-is-made (ch7), how-bread-rises (ch4), why-volcanoes-erupt (ch2), why-spicy-is-not-a-taste (ch3), ph-scale (step 0), how-coffee-and-tea-extract (same subtopic).

## Status 2026-12-25 (writer)
Draft complete in zh and en. Not registered, not reviewed by a second reader. Reviewer first: chapter 6 (what is known about pressure after shaking, and which of the lab's numbers are the page's own).

## Status 2026-12-25 (reviewer): READY
Not registered. Checks in a scratch clone of reg-repo: build and --check pass, models 393/393, browser 231/231, canvas sweep 888 states clean.

- **Coffey 2008 read in full.** Added the coating (gum arabic; the paper needs both roughness and coating); Life Savers drive out as much cola but spray less than half as far; salt was never timed; one run per temperature.
- **Chapter 6 lab.** Waiting works in the model but showed no effect in the beer trial. The lab itself now says so whenever a wait is set, and says that counts, sizes and equal starting pressure are the page's settings.
- **Shaking.** Both pressure changes passed: the can sank back, the champagne drop lasted about half a minute (Wine Spectator).
- **Chapter 11.** Reasoning, not a promise; names the beer trial; fridge, not freezer.
- Schweppe was born in Germany, not Switzerland; the spoon test is Valade and colleagues 1994, not a trade committee; pressures in chapter 2 are named as counted from zero; can's gas content and temperatures are named as assumed; "one gate" for TRPA1.

**Not verified:** the text and abstract of Vreme 2015 (HAL blocked, the Bordeaux repository did not answer, no open copy in OpenAlex); the abstract of de Gooijer 2013 (page needs a browser); the abstracts on fibres and Dessirier. Chandrashekar, Wang and Simons were seen only as summaries of the PubMed records, Wine Spectator, ScienceDaily and Scientific American only through a page reader. Not reopened: Zhang and Xu 2008 (fibres, not scratches), the physics FAQ, the NIH release.

Verified-By: independent review by a separate Claude Code session (claude-opus-5-6): sources opened except those listed as not verified or not reopened, models re-derived with separate code, English against Chinese, browser checks at 1280, 390 and 320 px, canvas sweep
