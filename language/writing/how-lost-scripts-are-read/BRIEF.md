# how-lost-scripts-are-read: brief

**`language/writing/how-lost-scripts-are-read/` · 古文字是怎么破译的：从罗塞塔石碑到还没读懂的文字 / How Were Hieroglyphs Deciphered? The Rosetta Stone, Linear B and Scripts We Still Can't Read**
Q: 没有人会读的文字，第一个字是怎么认出来的？
Answer the page gives: usually from a known name, which gives a few sounds to try elsewhere. Before that, count the signs; after that, you need enough text and a recognisable language.
Differs: `how-chinese-characters-work` owns how characters are built, their history of shapes and the oracle-bone frontier (aliases left there); `why-a-few-words-do-most-of-the-work` and `entropy` own the statistics; `how-languages-change` owns sound change and reconstruction.
Ch: 1 script or language missing · 2 count the signs, direction (lab) · 3 Rosetta Stone, names, who did what (lab) · 4 sound, word and hint signs · 5 Linear B and the grid (lab) · 6 how much text (lab) · 7 Maya · 8 oracle bones · 9 undeciphered (lab) · 10 machines, December 2026 · 11 judging a claim
Labs: counting signs in three real texts with invented shapes; three cartouches and six names; a made-up syllabary, 144 namings to 1; a letter cipher by counts and by pairs against the unicity distance; readings that survive in a right and a wrong language.
New (REGISTRY.json): `sign-inventory-script-type` ch2, `proper-name-crib` ch3, `mixed-logographic-phonetic-script` ch4, `decipherment-grid-method` ch5, `unicity-distance-decipherment` ch6, `undeciphered-scripts` ch9, frontier `decipherment-frontier` ch10. No new subtopic.
Search: how were hieroglyphs deciphered; what does the rosetta stone say; how were mayan hieroglyphs deciphered; 罗塞塔石碑上写了什么; 罗塞塔石碑破解; 甲骨文破译了多少字.

## Settings that are the writer's own

All sign shapes in labs 2, 5 and 9; the languages, towns and "neighbours' records" in ch5; both word lists in ch9; the list of six names in ch3; 1 bit per letter as the round figure for English in ch6 (0.6 to 1.3 gives 22 to 26 letters); the two solving programs and 8 restarts; fewer than 5% new signs in the last third as "levelled off", fewer than 100 signs as "too early".

## Signs and fonts

No ancient character is used as text. Outlines of 20 hieroglyphs and 6 Linear B signs are in `signs.js`, made by `tools/signs.py` from Noto Sans Egyptian Hieroglyphs and Noto Sans Linear B (Copyright 2017 Google Inc., SIL Open Font License 1.1; notice and full licence in `tools/OFL.txt`). `tests/models.cjs` fails if any character above U+FFFF or in the private-use area reaches the page. Early Chinese and Maya forms are not drawn, and the page says so.

## Sources (opened by the writer)

| Claim | Source |
|---|---|
| Rosetta Stone, find, Bouchard, Young and Champollion | https://open.unive.it/hitrade/books/RosetteOrigine.pdf (British Museum text) |
| Text of the decree | https://www.attalus.org/egypt/rosettastone.html |
| Young by 1819, 1822 letter, 1824 Précis | https://echoesofegypt.peabody.yale.edu/node/243 |
| Limits of 1822, doubt on 14 September (abstract only), 2025 | https://www.bibalex.org/writingandscriptscenter/abgadiyat/Attachments/Issues/Articles/1_Joachim.pdf |
| Arabic writers; Ibn Wahshiyya, 2025 | https://journalpub.escholarship.org/nelc_uee/article/4339/galley/36355/download ; doubts: https://echoesofegypt.peabody.yale.edu/node/248 |
| Line counts, Barthélemy, de Sacy, Åkerblad, Lepsius, Canopus, Horapollo, spellings (second-hand) | https://en.wikipedia.org/wiki/Rosetta_Stone , https://en.wikipedia.org/wiki/Decipherment_of_ancient_Egyptian_scripts , https://en.wikipedia.org/wiki/Egyptian_hieroglyphs |
| Spelling of all three rings; Young on the feminine ending | Budge, British Museum booklet, https://www.gutenberg.org/cache/epub/48649/pg48649-images.html |
| Bird signs G38 and G39 (cites Allen 2010) | https://en.wiktionary.org/wiki/zꜣ |
| Al-Kindi (second-hand) | https://simonsingh.net/media/articles/maths-and-science/arab-code-breakers |
| Linear B: 87 signs, Kober, Bennett, Ventris, Chadwick, tripod tablet | https://www.classics.cam.ac.uk/system/files/documents/process.pdf , https://openjournals.library.sydney.edu.au/MGST/article/view/11061/10661 |
| Nearly a sixth of signs undeciphered | https://assets.cambridge.org/97811087/96910/excerpt/9781108796910_excerpt.pdf |
| Estimate of sign inventory (Mackay 1965) | https://www.nature.com/articles/453990a |
| Unicity distance, "highly suspicious", 1949 | https://pages.cs.wisc.edu/~rist/642-spring-2014/shannon-secrecy.pdf |
| Maya, 2020 | https://www.mesoweb.com/resources/handbook/IMH2020.pdf , https://www.mesoweb.com/bearc/cmr/RRAMW14.pdf (1987), https://www.pbs.org/wgbh/nova/mayacode/time-nf.html |
| Oracle bones, how they were found | https://www.aisixiang.com/data/118723.html (argues one position) ; dates of Sun, Luo, Wang second-hand from zh.wikipedia |
| Royal line | https://zh.wikisource.org/wiki/史記/卷003 , https://www.cssn.cn/skgz/bwyc/202509/t20250904_5913551.shtml (2025) |
| About 160,000 pieces | Ge Liang 2025, https://www.xianqin.org/blog/wp-content/uploads/2025/06/葛亮：一百二十五年來甲骨文材料的初步統計【xianqin.org2025-8-26修訂稿】.pdf |
| Prizes, 2016 to 2026 | https://finance.sina.cn/2026-11-27/detail-inkaayau8002456.d.html , https://m.gmw.cn/2026-12/10/content_1304593756.htm , https://m.bjnews.com.cn/detail/1795601355168783.html |
| Indus 2004; 2026 preprint; Rao's side | http://www.safarmer.com/fsw2.pdf ; arXiv 2608.02999 ; https://homes.cs.washington.edu/~rao/IndusResponse.html ; read by the reviewer: https://homes.cs.washington.edu/~rao/ScienceIndus.pdf (2009), https://aclanthology.org/J10-3011.pdf (Sproat 2010), https://aclanthology.org/J10-4008.pdf (Rao and others 2010) |
| Indus claim of November 2026 | https://www.nationalgeographic.com/history/article/indus-script-ai-debate |
| Tamil Nadu prize, January 2025 | second-hand: https://en.wikipedia.org/wiki/Indus_script (cites BBC, 16 January 2025) |
| Linear A | https://en.wikipedia.org/wiki/Linear_A (second-hand counts) , https://theconversation.com/cracking-the-code-can-ai-help-us-decipher-ancient-languages-288238 (2026) |
| Rongorongo dating, 2024 | https://www.nature.com/articles/s41598-024-53063-7 ; sign count, history and the 1995 claim second-hand: https://en.wikipedia.org/wiki/Rongorongo , https://en.wikipedia.org/wiki/Decipherment_of_rongorongo |
| Machines | https://aclanthology.org/P10-1107.pdf , https://aclanthology.org/P19-1303.pdf , https://aclanthology.org/2021.tacl-1.5.pdf , https://aclanthology.org/2024.acl-long.831.pdf , https://www.nature.com/articles/s41586-025-09292-5 |
| Cuneiform and the test of 1857 | https://www.gutenberg.org/cache/epub/71905/pg71905-images.html (Booth 1902) |

Not opened: the preprint behind the Indus claim of November 2026, Kober's own papers, Knorozov 1952, Proskouriakoff 1960, the British Museum blog and Smithsonian (refused). The web search budget ran out, so later checks used known addresses only. Left out as unconfirmed: the 1,419 / 486 count told of Champollion, the Phaistos result of Mackay's formula, Linear Elamite.

## Proposed edges

- how-chinese-characters-work > how-lost-scripts-are-read : related (ch1, ch4, ch8)
- phonemes > how-lost-scripts-are-read : prerequisite (ch2)
- entropy > how-lost-scripts-are-read : prerequisite (ch6)
- why-a-few-words-do-most-of-the-work > how-lost-scripts-are-read : related (ch6)
- how-languages-change > how-lost-scripts-are-read : related (ch8)
- overfitting > how-lost-scripts-are-read : applies (ch9)
- hypothesis-testing > how-lost-scripts-are-read : applies (ch11)
- how-the-keju-selected-officials > how-lost-scripts-are-read : related (ch8)

Pages that should link back: how-chinese-characters-work, how-languages-change, why-a-few-words-do-most-of-the-work, entropy, overfitting, a-secret-in-public.

## For the reviewer

- Links to `how-languages-change`, so build where that page is registered (reg-repo).
- Look first at ch3 (Young, Champollion, Arabic writers), Kober's share in ch5, and the oracle-bone counts and prizes in ch8, where sources conflict and the page says so.
- Settled in review: the rings follow the British Museum booklet, and Figure 5 draws G39, the pintail duck of "son" (G38 is the goose).
- ch10 reports a claim made with Claude; the page discloses that it was written by Claude too.
- `how-the-keju-selected-officials` is linked once in ch8 (Wang Yirong's degree).

## Status 2026-12-24 (writer)

Written, built and tested in a scratch clone of reg-repo; sources and outputs copied here. Not registered.

## Status 2026-12-24 (reviewer)

READY to register. Corrected in zh and en: credit in ch3, Alexander's ring, the bird in Figure 5, the oracle-bone discovery and prizes, both sides of the Indus statistics, the Indus claim, the test of 1857, second-hand marks, font licence. Puzzles in ch3, ch5 and ch9 and the figures in ch6 were recomputed with separate code.
Still open: items under "Not opened"; Young and Åkerblad details and the dates for Sun, Luo and Wang are second-hand from Wikipedia.

Verified-By: Claude Code (claude-opus-5-6, thinking: effort unavailable), independent review of facts, puzzles, both languages, build and browser checks at 1280, 390 and 320 px
