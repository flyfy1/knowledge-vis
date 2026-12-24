# how-paper-folds: brief

**`arts/visual/how-paper-folds/` · 一张纸最多能对折几次：折纸里的数学 / How Many Times Can You Fold a Piece of Paper? The Math of Origami**
Q: 为什么纸折到第七次就折不动了，而有人折了十二次？
Answer the page gives: seven is the limit of the sheet in your hand. Every fold uses up paper at the bend, and one more fold in the same direction takes about four times the strip. Twelve folds in January 2002; thirteen with taped paper in 2011, which its own organiser says did not break her record.
Differs: `exponents-logarithms` owns doubling as growth (ch3 recaps in two sentences, no lab); `sequences-series` owns grains on a chessboard; `symmetry-rotation` owns fold lines as axes of symmetry; `materials-science` owns the stress–strain curve; `which-shapes-tile-a-floor` owns repeating patterns. No live page runs repeated folding, creases, flat folding, the Miura fold or folding constructions (searched in the clone).
Ch: 1 is seven the limit · 2 what each fold costs (lab) · 3 42 folds to the Moon · 4 why paper keeps a crease (lab) · 5 angles that fold flat, and the history of the word and the signs · 6 mountains and valleys (lab) · 7 the Miura fold (lab) · 8 the cube root of 2 (lab) · 9 space and medicine · 10 open questions, 24 December 2026 · 11 check a crease pattern
Labs: five, listed above. Diagrams: twelve, all drawn by `tools/diagrams.cjs`.
New (REGISTRY.json): `paper-fold-length-loss` ch2, `crease-plastic-memory` ch4, `flat-fold-vertex-conditions` ch6, `rigid-map-fold` ch7, `origami-cubic-construction` ch8, frontier `origami-frontier` ch10. No new subtopic.
Search: page: how many times can you fold a piece of paper, 一张纸最多能对折几次; ch3: to reach the moon; ch8 and title: origami math, 折纸的数学原理.

## Worked out here, not taken from a source

- 0.1 mm paper: 0.88 m for 7 folds, 879 m for 12, 3,515 m for 13; a square of 16 cm for 7 folds. 42 doublings give 439,805 km; a strip for 42 folds would be about 107,000 light-years.
- Lab 4: bending of a uniform sheet, elastic then perfectly plastic, plane sections stay plane; elastic release. The stretch limit of 1% is the writer's setting. No claim about a real paper.
- Lab 6: every order of the layers is tried for every choice of mountains and valleys. Counts agree with Hull's survey (four right angles 8, Miura corner 6, one narrowest angle 4).
- Lab 7: stiff parallelograms from the writer's own parameters; sides and diagonals are checked in every position.
- Lab 8: Messer's fold solved as a cubic; ratio 1.259921.
- Stamp foldings for 4 and 7 stamps counted by program, 16 and 462.
- Figure 7: the triangle argument is known from the literature on flat folding; the drawing and its right angles are this page's own.

## Licences

No image and no crease pattern was copied. The corners in lab 6 and Figures 5 and 7 use the writer's own angles. The Miura pattern is generated from two numbers. No model by Yoshizawa or any living designer is shown; designers are named for what they did. The one quotation (Western Chamber, about 1300) is out of copyright.

## Sources (opened by the writer unless marked)

| Claim | Source |
|---|---|
| Formula for the strip, December 2001, January 2002, 0.1 mm | https://mathworld.wolfram.com/Folding.html |
| Formula for alternate directions, gold foil, rule of 2ⁿ layers, objection to stacked or taped sheets | https://web.archive.org/web/20170116090637/http://pomonahistorical.org/12times.htm |
| 1,219 m, twelve folds | https://www.guinnessworldrecords.com/news/2025/10/how-many-times-can-you-actually-fold-a-piece-of-paper-student-busts-myth (22 Oct 2025) |
| Thirteen folds, taped sheets, Gallivan's letter, Tanton's reply | https://web.archive.org/web/2012/http://www.metrowestdailynews.com/news/x530350153/Southborough-students-paper-folding-feat-challenged ; Discover, Jan 2012, https://www.discovermagazine.com/high-schoolers-fold-tp-a-record-number-of-times-can-now-pad-resumes-29665 |
| Distance of the Moon | https://science.nasa.gov/moon/facts/ |
| Critical stretch, smallest radius (abstract only) | Rao, Tawfick, Shlian and Hart, 2013, https://dspace.mit.edu/handle/1721.1/119371 |
| Creases relax; resting angle shifts (polyester film) | arXiv 1404.1243 (2014); arXiv 2004.11825 (2020) |
| Kawasaki, Maekawa, Justin; proofs; counts | Hull, arXiv 1307.1065 (survey of 2002) |
| NP-hard; error of 1996 and new proof | Akitaya and others 2016, https://scripts.mit.edu/~jasonku/pdf/BOXPLEATINGHARD_LNCS2016.pdf |
| Map folding, open for three rows or more | Eppstein, arXiv 2410.07666 (Oct 2024); Arkin and others, arXiv cs/0011026 |
| Folding can compute | Hull and Zakharevich, arXiv 2309.07932, version of Feb 2025 |
| COrigami | arXiv 2606.26299 (24 June 2026) |
| List of stamp foldings | https://oeis.org/A000136 |
| Word origami, Saikaku 1680, first-century claim, 1490 picture | Hatori, https://origami.ousaan.com/library/historye.html |
| Dunhuang flowers, Tao Fu, ingots 1917, kindergartens 1904 | Mitchell, https://origamiheaven.com/historyofchinesepaperfolding.htm ; https://origamiheaven.com/historyrecreationalchina1.htm ; https://www.origamiheaven.com/historypracticalchina.htm |
| Western Chamber, folded letter | https://zh.wikisource.org/wiki/%E8%A5%BF%E5%BB%82%E8%A8%98/%E7%AC%AC3%E6%9C%AC |
| Origin of the diagram signs, Yoshizawa 1954 | Rozenberg, https://origamiusa.org/node/13623 |
| Messer's fold, Abe's trisection, seven folds complete | Lang, https://langorigami.com/wp-content/uploads/2015/09/origami_constructions.pdf (2010) ; https://langorigami.com/article/huzita-justin-axioms/ |
| Beloch 1936, Row 1893 | Hull 2011, doi 10.4169/amer.math.monthly.118.04.307 |
| Justin March 1986, seven operations (table on p. 15) | https://bibnum.publimath.fr/IST/IST86004.pdf (scan, opened) |
| Huzita and Scimemi 1989 | reference 27 in Lang's PDF, and Lang's page on the axioms |
| Map shown in Tokyo, August 1980 | Ian Bain, New Scientist, 23 October 1980, https://web.archive.org/web/2015/http://www.britishorigami.info/academic/miura.php |
| Wantzel 1837 | https://mathshistory.st-andrews.ac.uk/HistTopics/Doubling_the_cube/ |
| Miura took a hint from older folding | Nishiyama 2012, https://www.ijpam.eu/contents/2012-79-2/8/8.pdf |
| Space Flyer Unit, membrane with Miura fold | https://www.isas.jaxa.jp/en/missions/spacecraft/past/sfu.html ; https://web.archive.org/web/20051125174630/http://www.isas.jaxa.jp/e/enterp/missions/complate/sfu/2dsa.shtml |
| OrigamiSat-2 | mass, https://educ.titech.ac.jp/ee/eng/news/2026_04/069521.html ; sizes and 25 times, JAXA briefing of 6 April 2026, https://www.jaxa.jp/projects/files/youtube/kakushin4/jaxa_doc02-20260406.pdf ; opened in May 2026, slides of the project leader, 25 July 2026, https://unisec.jp/site/wp-content/uploads/2026/08/ga2026_OrigamiSat-2.pdf ; 23 May and the communication test, second-hand, https://monoist.itmedia.co.jp/mn/spv/2607/03/news047.html |
| Stent graft (abstract only) | J-STAGE 2005, doi 10.1299/jsmemecjo.2005.5.0_175 |

Not opened: Gallivan's booklet, Messer's problem of 1986, Bern and Hayes 1996, Beloch 1936, Row 1893, Hull 2011 (the reviewer reached only the publisher's redirect). Refused or missing: NPR on the thirteen folds; 3DNews and New Atlas on OrigamiSat-2 (reviewer: refused again, no longer needed).

## Proposed edges

- exponents-logarithms > how-paper-folds : prerequisite (ch3)
- sequences-series > how-paper-folds : prerequisite (ch2)
- materials-science > how-paper-folds : prerequisite (ch4)
- polygon-angles > how-paper-folds : prerequisite (ch6)
- symmetry-rotation > how-paper-folds : related (ch8)
- conic-sections > how-paper-folds : applies (ch8)
- which-shapes-tile-a-floor > how-paper-folds : related (ch7)
- what-computers-cannot-compute > how-paper-folds : related (ch10)

Pages that should link back: exponents-logarithms (doubling), materials-science (yield), polygon-angles (sum of angles), conic-sections (parabola from a fold), symmetry-rotation (fold line), which-shapes-tile-a-floor (parallelograms).

## Status 24 December 2026 (writer)

Built and tested in a scratch clone of the registrar's repository at commit 8d0bceeec; not registered. Reviewer first: labs 2 and 8 (brief), then lab 6 and the history section of ch5.

## Status 24 December 2026 (reviewer)

READY. Built and tested in a scratch clone of reg-repo, branch rel23 (ab14fc2c1). Corrected in zh and en: the thirteen folds were made with taped rolls (MetroWest Daily News); OrigamiSat-2's antenna opened in May 2026; in the Western Chamber it is Zhang who folds the letter, and the line is in book 3, act 1; Justin's list read in the original of March 1986; the Miura map of 1980 from New Scientist; what the seven folds cannot solve; vertex rules limited to points inside the sheet; the study of origami papers named by its authors. Lab 2 now takes the paper used in the bends off the flat part of the strip.
Open: the date 23 May and the communication test rest on a trade report of a company release. The number and origin of the first Chinese kindergartens rest on Mitchell's quotations.

Verified-By: Claude Code reviewer sub-agent (claude-opus-5-6, thinking unavailable); prose zh and en, sources, all five models, build, model, browser and canvas checks
