# Brief: what-caused-the-french-revolution

Path `history/states/what-caused-the-french-revolution/` (existing subtopic `states`). Essay, zh and en, 11 chapters, 6 labs, 9 diagrams.
Reader's question: the king only wanted to borrow money; how did he end up with a revolution?

## What this page owns, and what it leaves to others

- Owns: the chain of 1787–89, the bread account, voting by order or by head in 1789, the Great Fear data, the historians' dispute.
- can-a-country-go-bankrupt owns debt arithmetic; same-votes-different-winner owns voting rules; how-small-choices-become-big-patterns owns thresholds; why-dynasties-cycle owns the Chinese cycle; how-money-changed-shape owns paper money losing credit.

## Models

| Ch | Model | Page's own settings | Independent check (tests/models.cjs) |
|---|---|---|---|
| 2 | yearly ledger: debt, interest, war loans, extra tax | all of them (debt 2.5 bn in 1775, tax 400 m, other spending 270 m, 5%, 1 bn for the war) | closed form, 27 settings |
| 4 | bread cost over paid-day income (Derejski's method) | "earned by others at home"; the reader's wage | the eight shares in Derejski's table 1, typed from the paper |
| 6 | one motion, by order and by head | round numbers 300/300/600 | every outcome for three small assemblies, counted one deputy at a time |
| 7 | arrival along Lefebvre's links at one steady speed, one start per cluster | the model itself; the comparison guess (29 July = middle date) | distances by repeated relaxation; error recomputed from raw data |
| 7 | invented road map (figure 8) | all of it | every path tried |
| 8 | thresholds, 12 people | the three lists | people let out one at a time in another order |
| 10 | correlation of regional wheat price and places per area, with shuffling (seeded) | the regional count is a rough one | raw-sums formula; t distribution |

## Sources and how far each was read

Read in full or in the relevant parts
- Archives parlementaires, t. VIII, via Persée: 17 June 1789 (491 to 90); 19 June, p. 131, https://www.persee.fr/doc/arcpa_0000-0000_1875_num_8_1_4508_t2_0131_0000_2 (135/127/12; 122 + 22 + 5 = 149); 2 July (Mirabeau on Saint-Domingue); 4 July, p. 189, https://www.persee.fr/doc/arcpa_0000-0000_1875_num_8_1_4617_t2_0189_0000_2 (756 votes: 523 for 6 seats, 223 for 12, 9 for 4, 1 for 8).
- Archives parlementaires, t. VIII, p. 28, 6 May 1789, https://www.persee.fr/doc/arcpa_0000-0000_1875_num_8_1_4245_t2_0028_0000_21 (nobles on checking credentials with the other orders: "47 voix contre 188"; clergy 133 to 114 on the same question).
- M. G. Hutt 1955, "The Role of the Curés in the Estates General of 1789", J. Ecclesiastical History 6 (notes shown online only): 303 clerical deputies up to early July, 203 of them curés; not above 295 possibly present on 19 June.
- M. Platon, "Storming the Bastille", Origins, Ohio State University, https://origins.osu.edu/milestones/july-2014-storming-bastille (nearly one hundred citizens and eight guards killed).
- Assemblée nationale, page on 15–17 June 1789, https://www2.assemblee-nationale.fr/decouvrir-l-assemblee/histoire/les-grands-discours-parlementaires/revolution-francaise/sieyes-mirabeau-et-bergasse-15-17-juin-1789 (clergy 133–114; its "141 contre 47" on voting by head is not used: the record has 188 to 47, on credentials; 141 is possibly 188 − 47).
- J. Félix, "Vérifier, liquider, amortir", IGPDE, https://books.openedition.org/igpde/4595 (first four-fifths; 3.6 bn borrowed since 1733; interest 205 m; repayments 85 m; advances 250 m = half of revenue; debt service over half of revenue).
- M. Waldinger 2024, J. Economic Growth 29:41–77, https://doi.org/10.1007/s10887-023-09230-y (table 1: rainfall 0.894 and temperature 1.05 of the long-run mean; 3,666 cantons; 8.2%; 4.7 points). Also the source for the Rousseau passage.
- Derejski 2024, Studia Historiae Oeconomicae 42/2, https://pressto.amu.edu.pl/index.php/sho/article/download/45439/37353/107176 (loaf prices, wages, 1.62 kg, the 0.6 factor; Labrousse and Rudé at second hand; textiles and the 1786 treaty).
- D. Sutherland on Rudé, https://h-france.net/rude/wp-content/uploads/2019/08/Sutherland.pdf (coincidence; loaf at 14½ sous to the end of July).
- P. Pilbeam 2021, https://h-france.net/rude/wp-content/uploads/2021/08/15-PILBEAM.pdf (survey of the schools).
- T. Kuran 1989, Public Choice 61:41–74, https://sites.duke.edu/timurkuran/files/2016/10/sparks-and-prairie-fires.original.pdf (also Tocqueville's sentence).
- A. Young, Travels in France, https://www.econlib.org/library/YPDBooks/Young/yngTF4.html (deficit "in concurrence with the price of bread"; Dijon, "nothing proved").
- J.-J. Rousseau, Confessions, book VI, Project Gutenberg 3913.
- Censer and Hunt, Liberty, Equality, Fraternity, https://revolution.chnm.org/ (essays on the monarchy, social causes, Paris, women, slavery; Maillard d/473, woman's cahier d/630, women's petition d/472, Ogé d/288, forms of 1614 d/762).
- T. Sargent 1991, https://www.minneapolisfed.org/article/1991/the-macroeconomic-causes-and-consequences-of-the-french-revolution (overcommitment only; its present-day parallels are not used).
- O. Hufton, LRB 20 Aug 1981, https://www.lrb.co.uk/the-paper/v03/n15/olwen-hufton/cobban-s-vindication, on Doyle. Her "2 per cent" for manufacturing or mercantile deputies differs from Slantchev's 85 businessmen, 444 lawyers and 81 landed proprietors among 578 deputies and 70 alternates; the page gives both. D. Johnson, Spectator 7 Mar 1981, could not be opened by the reviewer; the page no longer rests on it.
- Keraunos, https://www.keraunos.org/actualites/faits-marquants/1750-1799/orage-grele-13-juillet-1788-vent-derecho-supercellule-macrorafale-centre-paris-picardie-nord.html (hail of 13 July 1788).

Secondary, second-hand
- B. Slantchev, lecture notes, https://pages.ucsd.edu/~bslantchev/courses/ps143a/10%20France,%201654-1789.pdf (total debt 4.21 bn from Rasler and Thompson 1989, table 4.3; American war 2 bn; Notables, Parlement, 23 June, franchise, deputies' occupations). The 1.3 bn for the war is from Wikipedia, "Financial costs of the American Revolutionary War". Félix: 500 m of war costs still paid off in 1783–86.

Abstract, press release or review only (said in the text)
- Zapperi et al. 2025, Nature 646:358–364, https://doi.org/10.1038/s41586-025-09392-2 (the reviewer tried again: preview only; the published data files were read).
- Lefebvre 1939, table of contents only (Princeton listing): four parts, aristocratic, bourgeois, popular, peasant revolution.
- White 1989, JEH 49:3, 545–568, https://doi.org/10.1017/S0022050700008755; Velde and Weir 1992, JEH 52:1 (Cambridge Core); Sargent and Velde 1995; Sewell 1996, Theory and Society 25; Sewell 2021 (publisher and Int. Rev. Social History 67:3, also for Blaufarb); Campion-Vincent and Shojaei Kawan 2002, AHRF 327; reviews of Furet by Hunt, https://www.lrb.co.uk/the-paper/v15/n04/lynn-hunt/the-french-revolution-at-the-end-of-the-cold-war, and Furbank, https://www.nybooks.com/articles/1999/04/08/tocquevilles-lament/.

- Tennis Court Oath, 20 June, hall found closed: https://www2.assemblee-nationale.fr/14/evenements/2016/33emes-journees-europeennes-du-patrimoine/les-actes-fondateurs-de-la-democratie/le-serment-du-jeu-de-paume; date also at https://en.chateauversailles.fr/discover/history/key-dates/versailles-heart-french-revolution
- King's acceptance of the Declaration, 5 October, under pressure from the Assembly and the crowd: https://www.elysee.fr/la-presidence/la-declaration-des-droits-de-l-homme-et-du-citoyen
- Royal family to Paris, 6 October: J. Tulard, https://www.universalis.fr/encyclopedie/journees-des-5-et-6-octobre-1789/, and the Versailles page above
- Slavery in 1802: https://www.napoleon.org/histoire-des-2-empires/articles/point-dhistoire-le-retablissement-de-lesclavage-par-napoleon/ (kept by the law of 20 May 1802, chiefly Martinique, and east of the Cape; restored through instructions to the captains general in Guadeloupe, Guiana and Saint-Domingue, where war followed)

Quoted at second hand (said in the text)
- Greer 1935, 16,594 death sentences (via Wikipedia, Reign_of_Terror); Gough 2010, 18,000 to 23,000 more killed without trial or dead in prison (via https://www.livescience.com/reign-of-terror.html).
- Left out: three landlords killed in the Great Fear (Wikipedia cites p. xi of the English Lefebvre, not opened).

Data
- Great Fear dataset, doi 10.13130/RD_UNIMI/X5LI3X, CC BY 4.0. `data.js` is derived from it: coordinates rounded to 1 km, dots counted per region here. The outline is the outer edge of the 32 regions in the file Price_data.geojson, joined here, simplified to 4 km, rings under 60 km2 left out; no Corsica, holes where enclaves lie (the page says so). The separate 1790 outline in the dataset is not used, because the terms of its own source could not be read. Region boundaries: Gay, Gobbi and Goñi 2023, doi 10.7910/DVN/T8UXHK, CC BY 4.0. Creators, title, links, licence and changes are in the page footer and in data.js. A separate recount in the review gave Auch 37 (page 38), Grenoble 39 (41) and Strasbourg 3 (4); the cause was not found, and the correlation is 0.33 either way. Montpellier and Toulouse are left out of the price comparison: they repeat one series, equal to Bordeaux's for 1787 and 1790.

## Known disagreements and gaps

- 6 May 1789: both orders voted on the same question, credentials checked separately or together. The page lets it stand for the lab's motion and says so. Other sources differ slightly: Coster 130 to 114 for the clergy, Sillery 185 to 46 for the nobles (both in Hutt's notes).
- 19 June: 149 is a majority of the 295 who could have been present, not of the 303 listed.
- Deputies per order: sources give 291/270/578 up to 326/330/661; the page says about 300/300/600 and why.
- Loaf price after June: Derejski has 13.5 sous on 22 June and 12 on 8 August; Sutherland has 14½ to the end of July. Said under figure 4.
- 45 km a day (paper) against about 125 km for the best fit of this page's crude model: the dataset gives a speed for only 110 links, all of a day or more (mean 48, median 35 km a day by road); 293 of 423 links dated at both ends have the same date at each end (mean 43 km) and almost none has a speed, while the model must cross them too. Said in chapter 7. How the paper itself gets 45 was not read. Among places tied for earliest date in a cluster the choice of start is arbitrary: another rule moves the error at 45 km from 5.3 to 5.5 days and leaves the best speed at 125.
- No reliable total found for peasants executed after the Great Fear, nor for the dead of the Réveillon riot; neither is given.
- "Seven Years' War from 1756", birth year of Marie Antoinette and similar dates are standard reference facts.

## Agreement with live pages

- why-dynasties-cycle: pressures and last blow kept apart; no cycle claimed. how-money-changed-shape: the assignat only as paper money that lost its credit. same-votes-different-winner: the outcome depends on the rule. can-a-country-go-bankrupt#ch3: same recursion with growth set to 0, and the page says so. why-the-rich-get-richer: linked for how inequality is measured, no claim about the Revolution's effect. how-small-choices-become-big-patterns#ch2: same threshold model with 12 people instead of 100.

## Proposed edges (from > to : type, chapter)

- debt-dynamics-r-minus-g > fiscal-crisis-old-regime : prerequisite, 2
- tax-base-erosion-spiral > fiscal-crisis-old-regime : related, 3
- price-controls-shortage > bread-price-real-wage-1789 : related, 5
- malthusian-trap > bread-price-real-wage-1789 : related, 5
- voting-rules-disagree > estates-voting-order-or-head : prerequisite, 6
- shortest-path > great-fear-rumour-spread : applied in, 7
- threshold-cascade > revolution-threshold-surprise : prerequisite, 8
- fiscal-crisis-old-regime > estates-voting-order-or-head : leads to, 6
- estates-voting-order-or-head > great-fear-rumour-spread : leads to, 7
- revolution-historiography > french-revolution-frontier : related, 10

## Pages that should link back

- can-a-country-go-bankrupt (ch5), same-votes-different-winner (ch1), how-small-choices-become-big-patterns (ch2), why-dynasties-cycle (ch8), how-money-changed-shape (ch7), shortest-path.

## Status 2026-12-24 (writer)

Written and checked in a scratch copy of the current registry; not registered, no `status` in page.json. Not yet read by a second reviewer. Worth a second look: chapter 6 (vote counts, deputies), chapter 4 (shares and wages), chapter 9 (each school's best case), the three figures resting on Wikipedia.

## Status 2026-12-24 (reviewer)

READY for registration. Corrected: the nobles' vote (188 to 47 on credentials, 6 May; was 141 to 47 on voting by head) and all numbers derived from it; 291 clerical deputies replaced by Hutt's count; "2% in trade" replaced by about 85 deputies; king's acceptance of the Declaration moved to 5 October; Tennis Court Oath added; chapter 7 explains 45 against 125 from the published data; chapter 10 is now an exercise without a conclusion, with its limits beside it; each school in chapter 9 names the source of its summary; attribution completed.

Not rechecked: Waldinger's figures (page would not open), the Censer and Hunt population figures, Young's quotations, the 122 + 22 + 5 of 19 June. Not verified: the full Nature paper; Greer, Gough and the 1.3 billion beyond second-hand quotation; the books of Lefebvre, Furet, Cobban, Doyle and Sewell.

Second pass, same day: outline redrawn from the region boundaries (CC BY 4.0) and the old one removed; sources opened for 20 June, 5 and 6 October 1789 and slavery in 1802, the last made precise.

Verified-By: Claude Code (claude-opus-5-6), independent review: cold read in both languages, sources, labs recomputed in separate code, model and browser tests, canvas sweep, every lab at 320 px in both languages
