# which-shapes-tile-a-floor: brief

**`arts/visual/which-shapes-tile-a-floor/` · 密铺：哪些图形能铺满地面，为什么只有 17 种花纹 / What Is a Tessellation? Which Shapes Tile, the 17 Patterns and the Tile That Never Repeats**
Q: 为什么正六边形能铺满，正五边形不能，而有一块砖永远铺不出重复？
Answer the page gives: angles at a point must make 360° (necessary, not sufficient); every triangle and quadrilateral tiles by half turns; repetition allows only 2-, 3-, 4- and 6-fold turns and 17 groups; without repetition one tile, the hat, is enough.
Differs: `polygon-angles` owns angle sums and the one-polygon floor (`#step7`; linked, not repeated); `symmetry-rotation` owns folding and turning one figure; `is-the-golden-ratio-real` owns φ; `what-computers-cannot-compute` owns undecidability; `why-atoms-stick-together` owns crystals. No live page covers group theory, quasicrystals or tessellation.
Ch: 1 360° at a corner (lab) · 2 any quadrilateral (lab) · 3 pentagons · 4 square to fish (lab) · 5 the 17 patterns, Alhambra (lab) · 6 no fivefold repeat · 7 Penrose (lab) · 8 quasicrystals and girih · 9 hat and Spectre (lab) · 10 frontier, December 2026 · 11 make your own
Labs: six, listed above. Diagrams: twelve, all drawn by `tools/diagrams.cjs`.
New (REGISTRY.json): `tessellation-angle-condition` ch1, `pentagon-tilings` ch3, `wallpaper-groups` ch5, `crystallographic-restriction` ch6, `penrose-tiling-aperiodic` ch7, `aperiodic-monotile` ch9, frontier `tiling-frontier` ch10. No new subtopic.
Search: what is a tessellation; tessellation pattern; tessellation examples; 密铺是什么意思; 密铺图形; 密铺图案设计五年级; 彭罗斯密铺.

## Worked out here, not taken from a source

- 17 sets, 21 arrangements, 11 / 4 / 6 (alone / in company / never): enumerated exactly in `models.js`, 17 also by separate brute force; the six by walking round each polygon with every allowed corner. That the 11 and the 4 occur in whole floors is shown in `tests/floors.cjs` (review): for each a finite block whose copies under two shifts cover the plane once, edge to edge, with every corner listed. Agrees with https://en.wikipedia.org/wiki/Euclidean_tilings_by_convex_regular_polygons.
- Mirror share 1/(1 + φ⁴) = 12.7%: from two replacement rules in the paper, which agree.
- Figure 4: conditions of the pentagon called type 9 on Wikipedia; `tools/pentagons.cjs` picks A = 100° and lays 90 tiles by trial and error. Figure 9: intensity of 1,091 Penrose corners at the possible spot positions, true peaks only.
- Writer's settings: tolerances (0.05 of the unit in lab 2, 0.015 of the side in lab 4), start shapes, brush cells, window and shifts in lab 9 (169 hats, 20 shifts, best 88), the curve on the Spectre.

## Licences

Hat replacement rules in `models.js` adapted from hatviz, BSD 3-Clause, notice in the file head and `tools/HATVIZ-LICENSE.txt`. Both papers are CC BY 4.0. No image was copied. Escher is named, not shown.

## Sources (opened by the writer unless marked)

| Claim | Source |
|---|---|
| Hat: definition, proofs, Tile(a, b), Berger's 20,426, Wang, Ollinger, Bašić, open questions | arXiv 2303.10798; Combinatorial Theory 4(1), 30 June 2024, doi 10.5070/C64163843 |
| Spectre, Tile(1,1) | arXiv 2305.17743; doi 10.5070/C64264241; Combinatorial Theory 4(2), 30 Sept 2024 |
| How the hat was found | https://www.quantamagazine.org/hobbyist-finds-maths-elusive-einstein-tile-20230404/ |
| Rice, James, Kershner, Reinhardt, MAA floor | Schattschneider 2018, https://archive.bridgesmathart.org/2018/bridges2018-1.pdf ; https://www.quantamagazine.org/marjorie-rices-secret-pentagons-20170711/ |
| 371 conditions, 15 families; Hales's check | arXiv 1708.00274 (2017); https://www.quantamagazine.org/pentagon-tiling-proof-solves-century-old-math-problem-20170711/ ; https://www.cnrs.fr/en/node/2413 |
| Not submitted to a reviewed journal | Klaassen, arXiv 2506.18473, version of Nov 2025 |
| Fifteenth family | arXiv 1510.01186 |
| Names of the 17 | https://mathworld.wolfram.com/WallpaperGroups.html |
| Fedorov 1891 ("Symmetry in the plane", Zapiski 28, 345-390; listed, not opened) | https://en.wikipedia.org/wiki/Evgraf_Fedorov |
| Pólya 1924 (Z. Kristallogr. 60, 278-282; record only) | doi 10.1524/zkri.1924.60.1.278 ; https://mathshistory.st-andrews.ac.uk/Biographies/Polya/ |
| Pauling: twinned ordinary crystals (title only) | doi 10.1103/PhysRevLett.58.365 (1987) |
| Alhambra: 12, 13, claims of 17, warning (Müller, Montesinos second-hand) | Grünbaum 2006, https://faculty.washington.edu/moishe/branko/BG262.Alhambra.pdf |
| Alhambra: all 17 with colour | Blanco and Harris 2011, https://sites.uwm.edu/ancel/files/2017/04/Blanco-Harris.Symmetry-groups-in-the-Alhambra.2011-1ia7m50.pdf |
| Penrose: six, four, two; ratio; local pieces | https://web.ma.utexas.edu/users/radin/Pentaplexity.pdf |
| Shechtman (paper: abstract only) | doi 10.1103/PhysRevLett.53.1951 (1984); https://www.nist.gov/node/1109896 |
| Girih, five tiles (abstract and press only) | Lu and Steinhardt 2007, doi 10.1126/science.1135491 ; https://physicsworld.com/a/islamic-quasicrystals-predate-penrose-tiles/ ; https://www.nature.com/news/2007/070219/full/news070219-9.html |
| Makovicky 2007, Cromwell 2016, Castéra 2016 (second-hand); date 1715–1717 | Lauwers, Nexus Network Journal 20 (2018), 321–329, https://link.springer.com/article/10.1007/s00004-018-0391-y |
| Meaning and spread of the word girih | https://en.wikipedia.org/wiki/Girih |
| Makovicky 1992 on Maragha (second-hand) | Bier 2011, https://static1.bridgesmathart.org/2011/cdrom/proceedings/106/paper_106.pdf |
| Two tiles undecidable; three (Demaine and Langerman, second-hand) | Stade, arXiv 2506.11628, v2 of 13 Nov 2026 |
| Shifts only, high dimension | Greenfeld and Tao, doi 10.4007/annals.2024.200.1.5 |
| 3D tile (unreviewed claim) | Tsiokos, arXiv 2609.19214 (16 Sept 2026) |

Not opened: Lu and Steinhardt in full, Makovicky, Cromwell, Castéra, Montesinos, Müller, Demaine and Langerman, Reinhardt, Kershner. Sources disagree on type numbers for James and Rice, so the page gives none.

## Proposed edges

- polygon-angles > which-shapes-tile-a-floor : prerequisite (ch1, ch2)
- symmetry-rotation > which-shapes-tile-a-floor : prerequisite (ch5)
- is-the-golden-ratio-real > which-shapes-tile-a-floor : related (ch7, ch8)
- why-atoms-stick-together > which-shapes-tile-a-floor : related (ch6)
- what-computers-cannot-compute > which-shapes-tile-a-floor : applies (ch10)
- linear-transform > which-shapes-tile-a-floor : related (ch5)
- perimeter-area > which-shapes-tile-a-floor : related (ch2)

Pages that should link back: polygon-angles, symmetry-rotation, is-the-golden-ratio-real, what-computers-cannot-compute, why-atoms-stick-together.

## For the reviewer

- First: the wording of "never repeats" in ch7 and ch9, the 17 descriptions in lab 5, and the "never" sentence in lab 1.
- No lab says that a shape does not tile because a search ended. Labs 2 and 4 speak only of the outline as it stands; lab 9 says its search is no proof.

## Status 2026-12-24 (writer)

Written, built and tested in a scratch clone of reg-repo; sources and outputs copied here. Not registered.
Checks on the final build, scratch clone at 81c954c3: build-pages --check: outputs match the sources; 1752/1752 model checks passed; 1007/1007 browser checks passed (mouse, touch and keyboard on every draggable lab); canvas sweep PASS, 508 canvas states, exit code 0.

## Status 2026-12-24 (reviewer)

Verdict: READY. Independent review from a cold read; built and tested in a scratch clone of reg-repo main at 1bc51eaa.

Corrected (zh and en): the ch7 example of a non-periodic floor (a slid row of bricks still repeats along the rows); lab 7 no longer asks for a stretch that repeats, and ch7 and ch9 say that small pieces recur while the whole never matches itself; a shift in one direction is excluded too; ch5 "largest turn" in English; Grünbaum's view of the count; Lu's 2007 remark given in full; Pauling's objection added; Klaassen's text is a paper on equilateral polygons, not a survey; three outcomes of a search in ch10; ch6 limit; sources for Fedorov and Pólya; the Spectre link goes to the journal.
Added checks: whole floors for 15 corners, Figure 4, Figure 9's count, language switched on the used page.
Own checks outside the page: the 17 groups against the standard general positions, which the reviewer typed from memory and did not open in International Tables A (all 17 the same sets of operations); mirror directions, separate glides and centres on or off mirrors computed for each description in lab 5; the corner list on Wikipedia opened (17 sets, 21 corners, the same 11, 4 and 6).
Not opened by the reviewer: Lauwers (abstract only; so also Cromwell, Castéra and Makovicky's reply), Müller, Montesinos, Fedorov, Pólya, Pauling beyond the title.
Checks: build-pages --check: outputs match the sources; 1799/1799 model checks passed; 1601/1601 browser checks passed; canvas sweep PASS, 508 canvas states, exit code 0.

Registrar: footer credit for hatviz, the notice in `models.js` and `tools/HATVIZ-LICENSE.txt` must stay; publish_filter.py keeps both. No id or alias collisions found with site-registry.json (2,064 concepts). The aliases quasicrystal, 准晶体 and girih tiles belong to a concept anchored at #ch7, but their text is in ch8. Optional: Stade also claims undecidability for one tile with extra edge-matching rules; "one tile: open" on the page is about shape alone. ch10 is dated 24 December 2026; Stade's preprint was revised on 13 November 2026.

Verified-By: Claude Code (claude-opus-5-6), separate session from the writer: text zh and en, sources, models, licences, labs at 1280, 390 and 320 px
