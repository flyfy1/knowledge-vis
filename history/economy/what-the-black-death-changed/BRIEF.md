# BRIEF · history/economy/what-the-black-death-changed

黑死病是怎么传播、怎么结束的，改变了欧洲什么 / The Black Death: How It Spread, How It Ended and What It Changed. Brief G23 in `.agent/kg-1222/gap-directions-261223.md`; title from `keywords-261223/REPORT.md` section 6.

Question: 三分之一以上的人死去以后，活下来的人为什么反而挣得更多，而且只在一部分地方？ Answer on the page: land stayed, people were fewer, and plague kept returning; but being worth more becomes being paid more only where workers can leave.

**Differs from the brief.** A chapter on how it ended (ch5) was added because people search for it; "rats, fleas or people" and "how fast" keep their own chapters; the frontier and the comparison with today share ch11.

## For the registrar

- Category `history`, subtopic `economy` (exists), stage `senior`. `page.json` has no `status`; `tests/models.cjs` asserts that, so change the assertion at registration.
- Concepts: `plague-transmission-routes` (#ch2), `medieval-mortality-estimates` (#ch4), `labour-scarcity-real-wages` (#ch6), `statute-of-labourers` (#ch7), `second-serfdom-divergence` (#ch8), `epidemic-scapegoating` (#ch9), frontier `plague-history-frontier` (#ch11).
- `malthusian-trap` already owns the aliases 黑死病与工资 and "black death and wages"; they are not repeated here.
- ch10 mentions why-dynasties-cycle in plain words (not live). When it is live, link it there.

## Proposed edges (from > to : type)

- epidemic-r0 > plague-transmission-routes : prerequisite (ch2)
- small-world-network > ch3 : applied in; friendship-paradox > ch3 : applied in
- numbers-lie#c3 (survivorship-bias) > medieval-mortality-estimates : applied in (ch4)
- herd-immunity-threshold > ch5 : applied in
- malthusian-trap > labour-scarcity-real-wages : prerequisite (ch6); supply-demand > labour-scarcity-real-wages : prerequisite (ch6)
- labour-scarcity-real-wages > where-wages-come-from : related (ch6)
- price-controls-shortage > statute-of-labourers : applied in (ch7)
- threshold-cascade > second-serfdom-divergence : related (ch8); institutions-growth-evidence > second-serfdom-divergence : related (ch8)
- how-we-know-what-causes-what#ch1 > epidemic-scapegoating : applied in (ch9)
- second-serfdom-divergence > great-divergence-britain-china : related (ch10)

Pages that should link back: `why-the-industrial-revolution-started-in-britain` (ch1), `public-health`, `where-taxes-fall` (ch8), `how-small-choices-become-big-patterns` (ch3), `why-some-countries-got-rich` (ch8), `where-wages-come-from`.

## Models (models.js)

- ch2: equations and fixed values from Dean et al. 2018, Table 2. Transmission rates (beta_low 0.02, beta_high 0.5, beta_r 0.08, beta_h 0.1), a town of 10,000, five first cases: mine, inside the paper's ranges. The shares killed are therefore illustrations.
- ch3: speeds 3.5 / 7.2 / 10 km a day from Boerner and Severgnini p. 24; coordinates rounded; links mine; no fitting. The speeds come from dates of the same epidemic, which the page says.
- ch4: arithmetic. "Uneven" preset is mine.
- ch6: wage = l^-phi, rent = l^(1-phi); phi 0.4 and eta 0.05 as on the Industrial Revolution page. England's population from Broadberry et al., interpolated geometrically. "Once" and "again" (46%, then 15% every 12 years to 1480): mine. Dots: Clark 2004 Table 4, helpers, 1340s = 1.
- ch7 and ch8: mine entirely; mechanism only.

## Sources and how far each was read

Read in full or in the relevant parts:
- Jedwab, Johnson, Koyama, working paper of the 2022 JEL survey: https://www2.gwu.edu/~iiep/assets/docs/papers/2020WP/JedwabIIEP2020-14.pdf (city death rates, short-run wages, wealth shares, serf numbers after Bailey 2014, 363 cities, Domar, Brenner, Hatcher, Spain). The journal version was not compared.
- Spyrou et al. 2022: https://www.nature.com/articles/s41586-022-04800-3 (ch1)
- Wheelis 2002: https://wwwnc.cdc.gov/eid/article/8/9/01-0536_article (Caffa)
- Büntgen and Bauch 2025: https://www.nature.com/articles/s43247-025-02964-0 ; data https://zenodo.org/records/17441026 (Italian dates)
- WHO fact sheet: https://www.who.int/news-room/fact-sheets/detail/plague ; COVID excess deaths: https://www.who.int/news/item/05-05-2022-14.9-million-excess-deaths-were-associated-with-the-covid-19-pandemic-in-2020-and-2021
- Dean et al. 2018: https://pmc.ncbi.nlm.nih.gov/articles/PMC5819418/ (Tables 1 and 2, results, limits)
- Boerner and Severgnini 2014: https://www.lse.ac.uk/asset-library/information/wp212.pdf
- Gómez and Verdú 2017: https://www.nature.com/articles/srep43467
- Izdebski et al. 2022: https://www.nature.com/articles/s41559-021-01652-4
- Alfani and Murphy 2017: https://www.cambridge.org/core/product/1D2D564AD8560ABACAF9D81A65F27CED/core-reader (Benedictow's 60% and 50 million, seventeenth-century tolls, 2010-15 cases, frailty)
- Clark 2004, Table 4: https://faculty.econ.ucdavis.edu/faculty/gclark/papers/wage%20-%20jpe%20-2004.pdf
- Broadberry et al. 2010, Tables 16 and 17: https://warwick.ac.uk/fac/soc/economics/research/centres/cage/manage/publications/21.2010_broadberry_complete.pdf ("about 55%" is 0.73% a year over 61 years)
- Humphries and Weisdorf 2016: https://warwick.ac.uk/fac/soc/economics/research/centres/cage/manage/publications/310-2016_weisdorf.pdf
- Claridge, Delabastita, Gibbs, LSE WP 360: https://www.lse.ac.uk/asset-library/information/wp360.pdf (late rise; 45-65%)
- Bailey 2025: https://ueaeprints.uea.ac.uk/95111/1/Bailey_2025_TheEconomicHistoryReview.pdf
- Ordinance of 1349: https://avalon.law.yale.edu/medieval/statlab.asp (that site heads it "Statute of Laborers; 1351"; the text is the ordinance). Statute of 1351: https://sourcebooks.web.fordham.edu/seth/statute-labourers.asp
- Essex fines: https://esah160.blogspot.com/2014/07/essex-sessions-of-peace-1351-1377-1379.html (Furber's introduction, transcribed)
- Klein and Ogilvie 2017: https://www.kent.ac.uk/economics/repec/1717.pdf
- Königshofen and the Châtel confessions: https://sourcebooks.web.fordham.edu/jewish/1348-jewsblackdeath.asp
- Borsch, ASK WP 13, Table 3: https://www.ioa.uni-bonn.de/isl/de/forschung/publikationen/pdf-dateien-ask/ask-wp-13.pdf/@@download/file/ASK%20WP%2013.pdf
- Pamuk and Shatzmiller 2014: https://www.cambridge.org/core/product/3A99790607F69D1D7802907D21455A54/core-reader
- Barton et al. 2025: https://www.nature.com/articles/s41586-024-08496-5

Added at review, opened by the reviewer (relevant parts):
- Stenseth 2022: https://pmc.ncbi.nlm.nih.gov/articles/PMC9907128/ ; Spyrou 2019: https://pmc.ncbi.nlm.nih.gov/articles/PMC6775055/ ; Haensch 2010: https://pmc.ncbi.nlm.nih.gov/articles/PMC2951374/
- Reply to Barton et al.: https://pmc.ncbi.nlm.nih.gov/articles/PMC12956049/
- Hymes 2014, in The Medieval Globe 1: https://www.environmentandsociety.org/sites/default/files/key_docs/9781942401018.pdf (Kaifeng 1232; his own word is hypothesis). The buboes argument is Hymes 2022 (10.1017/9781802701128.002), known only by way of https://las.illinois.edu/news/2022-10-27/tracing-roots-black-death
- Alfani, working paper 377, Table 1: https://igier.unibocconi.eu/sites/default/files/media/publication/377.pdf (Naples 0.87-1.25 million; northern Italy 2 million, 30-35%)
- Tognotti 2013: https://wwwnc.cdc.gov/eid/article/19/2/12-0312_article (Ragusa 1377, Venice 1423)
- Winkler 2005, as reprinted at https://brewminate.com/the-medieval-holocaust-plague-and-jewish-persecution-in-germany-1348-1349/ (bulls, Charles IV and Nuremberg, refugees)
- Encyclopaedia Judaica: https://www.jewishvirtuallibrary.org/the-black-death (bull of 26 September, Chillon, Cheb) ; Toulon entry: https://www.jewishvirtuallibrary.org/toulon (40 killed, 12/13 April 1348)
- Hecker: https://www.gutenberg.org/ebooks/52413 (23,840,000 as deaths in the East)

Abstract only: Schmid 2015 (10.1073/pnas.1412887112); Klunk 2022 (https://www.nature.com/articles/s41586-022-05349-x); Sussman 2011 (10.1353/bhm.2011.0054). Title and record only: Park et al. 2018 (10.1073/pnas.1809775115).

By way of Wikipedia or other popular accounts, not checked against the originals: most arrival dates (Black Death in England, France, Norway, Sweden, Denmark, the Holy Roman Empire); the Pope's count as Christian Europe (Black_Death, quoting Gottfried); years of the second and third epidemics, Marseille, Moscow (Second_plague_pandemic); Polish laws of 1496 and 1520 (Serfdom_in_Poland, Statutes_of_Piotrków); Peasants'_Revolt.

Found but not used: History Today's Benedictow article did not load, so his figures are given through Alfani and Murphy.

Status 2026-12-23 (writer): built, tested; not registered, not reviewed.

Status 2026-12-23 (reviewer): READY for registration. Corrected: Venice plague hospital 1403 to 1423; Naples 1.25 million to a range; the Pope's count (disputed what it covers); Charles IV; Königshofen's distance from events; effect of the labour laws in the 1350s; Stenseth's and Hymes's positions; the ERAP2 dispute; unsupported figures for Tuscany and Venice, and the Visby case, removed. Added limits: Tunis miss and circularity (ch3), Domar's channel missing from the model (ch8). Chapter 9 heading reworded.
Verified-By: Claude Code (claude-opus-5-6), independent reviewer. Scope: zh and en read in full and compared; figures checked against Dean Table 3, Boerner and Severgnini p. 24, Clark Table 4, Broadberry Tables 16-17, Borsch Table 3, Jedwab et al. Table 1, Alfani Table 1; ch2 (lice route and threshold), ch4, ch6 and ch7 numbers re-derived in a separate script, ch3 and ch8 recomputed from models.js; build, model, browser and canvas checks rerun. Most arrival dates remain unverified against specialist works.

## Status 2026-12-23 (registrar)

Registered as history/economy, stage senior. 11 of the 13 proposed edges added after checking each against its chapter (prerequisite becomes foundation,
related becomes connection, applied in becomes application). Left out: small-world-network and friendship-paradox > ch3, because ch3 has no concept.
where-wages-come-from is a page, so that edge goes to wage-marginal-product. The tag 工资 / wages became 劳工法 / Statute of Labourers: it took the
searches for those two words away from where-wages-come-from. ch10 now links why-dynasties-cycle ch7. Back-links added on
why-the-industrial-revolution-started-in-britain (ch1), where-taxes-fall (ch8), how-small-choices-become-big-patterns (ch3), why-some-countries-got-rich
(ch8), where-wages-come-from (ch1) and public-health (step 0).
