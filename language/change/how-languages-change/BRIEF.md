# BRIEF · language/change/how-languages-change (L2)

语言为什么会变 / Why Languages Change. Brief: `.agent/kg-1222/gap-directions-261210.md` L2. Writer: Claude Code (claude-opus-5-6), 2026-12-23.

**Question.** 没有人决定要改，为什么一千年前的话今天听不懂了？ **Answer built.** Every speaker rebuilds the language by ear; small copying errors that others copy in turn accumulate. They pick out sounds (so change is regular and can be run backwards), spread through crowds, and are partly luck.

`language/change/` is a **new subtopic**: the registrar must add it (pages.config.js upper half + subtopic page). Nothing outside this directory was touched.

## What is built

- **Chapters (11).** 1 lost rhymes (Du Mu; Pope) · 2 regular sound change (Grimm, Verner; Middle Chinese → Beijing) · 3 comparative method · 4 S-curve · 5 preference or drift · 6 grammaticalization · 7 tonogenesis · 8 language or dialect · 9 glottochronology · 10 frontier (Dec 2026) · 11 hearing correspondences.
- **Labs (6).** ch2 rule engine (8 Germanic words, 12 Chinese words, rules on/off, order reversed) · ch3 inverse search over 63 ancestors from 1–3 varieties · ch4 Moran process, 400 speakers, playable · ch5 200 communities + exact takeover chance · ch8 12-village chain, two ways of counting languages · ch9 hundred-word clock.
- **Diagrams (9).** dg-rhyme, dg-chain, dg-hundred, dg-loop, dg-cline, dg-tone, dg-viet, dg-tree, dg-corr. Pitch lines (dg-tone), dg-loop and dg-tree say they are schematic.
- **English edition.** Han characters appear as examples only, as entities (`&#x…;`) in HTML keys, as in how-chinese-characters-work; in the labs they come from words-data.js. ch1 and ch6 open with a different example in each edition (Pope / Du Mu, *going to* / 把), with the same keys and links.

## Models and what is mine

| Ch | Model | Settings |
|---|---|---|
| 2, 3 | Consonant rules only; Middle Chinese syllable read off Baxter's spelling; "front" = final starts with j, i or e | rules are textbook statements; words hand-picked; 宫 (kjuwng → gōng) kept as a real exception |
| 4, 5 | Moran process; takeover (1 − r^−i)/(1 − r^−N) | N, i0, r illustrative |
| 8 | Changes spread border by border; exact expected sharing in closed form | 12 villages, 100 words, 500 changes, p = 0.85, mountain × 0.15, 70% line: all mine, page says so |
| 9 | (r1·r2)^T, clock 0.86, central 95% binomial range | 0.86, 4%, 20% sourced; the rest mine |

Independent checks (tests/models.cjs): hand-written outcomes vs the rule engine and vs recorded forms; ch3 inverse table written as source sets; Runge–Kutta for ch4 times; tridiagonal solve for takeover; exact distribution push for the mean run; separate village simulation and all 2,048 ways to cut the row; log-gamma-style binomial for ch9. Prose numbers never come from a single random run.

## Sources

Status: **opened** = page fetched and the passage read; **summary** = read only through a search result's summary or a secondary page.

| Claim | Where | URL | Status |
|---|---|---|---|
| Beijing, Guangzhou, Meixian, Shanghai readings; Baxter Middle Chinese for 甜田同豆白百心金急桥狗宫天铁斜家花三南 | ch1–3, 7, 11 | https://en.wiktionary.org/wiki/甜 (one entry per character; traditional 橋 鐵 宮) | opened; Mandarin and Cantonese also checked in Unihan 18.0 kMandarin/kCantonese, including 甘 |
| Baxter = transcription "rather than a reconstruction"; Qieyun 601; X, H marks | hero, ch1, ch3 | https://en.wikipedia.org/wiki/Baxter%27s_transcription_for_Middle_Chinese | opened |
| 《山行》 text | ch1 | https://zh.wikisource.org/wiki/山行_(杜牧) | opened |
| Du Mu 803–852 | ch1 ("ninth century") | https://en.wikipedia.org/wiki/Du_Mu | opened |
| Pope 1714 obey/tea; OED rhymes to 1762, dialects | ch1 | https://languagelog.ldc.upenn.edu/nll/?p=1421 | opened by the reviewer; both dictionary quotations are in readers' comments |
| meat/meet merger; great, steak | ch1 | https://en.wikipedia.org/wiki/Great_Vowel_Shift | opened |
| Old English Lord's Prayer | hero | https://en.wikipedia.org/wiki/Old_English | opened |
| Grimm's law, Rask 1818, Grimm 1822, cognates, s-clusters | ch2 | https://en.wikipedia.org/wiki/Grimm%27s_law | opened |
| Verner 1877, stress, father/brother | ch2 | https://en.wikipedia.org/wiki/Verner%27s_law | opened |
| *pṓds, *tréyes, *déḱm̥, *bʰréh₂tēr, *gʰóstis, *ph₂tḗr, *ḱuntós, *goltós and Gothic fōtus, þreis, taihun, brōþar, gasts, fadar, hunds, kalds | ch2 | https://en.wiktionary.org/wiki/Reconstruction:Proto-Germanic/fadēr (and fōts, þrīz, tehun, brōþēr, gastiz, hundaz, kaldaz) | opened |
| Osthoff & Brugmann 1878; lexical diffusion | ch2 | https://en.wikipedia.org/wiki/Neogrammarian | opened |
| Ohala 1981, listener | ch2 | https://en.wikipedia.org/wiki/Hypocorrection | summary |
| Mandarin devoicing by tone, palatalization, -m → -n, loss of stops; tones from -ʔ, -s | ch2, ch7 | https://en.wikipedia.org/wiki/Historical_Chinese_phonology | opened |
| centum → chentu, cento, ciento, cent | ch3 | https://en.wiktionary.org/wiki/centum (and chentu, ciento, cent) | opened; Italian tʃ is the regular value of c before e |
| Saussure 1879, Kuryłowicz 1927, ḫ | ch3 | https://en.wikipedia.org/wiki/Laryngeal_theory | opened |
| do in negative declaratives 38% (1550–75), 24% (1575–1600) | ch4 | https://eprints.whiterose.ac.uk/3938/1/Warner3.pdf | opened by the reviewer (Warner quoting Ellegård 1953, pp. 161ff.) |
| Women lead most changes; children advance them | ch4 | https://www.cambridge.org/core/product/AAA8227B739187F5D2CBDA51EA212FD8/core-reader ; https://doi.org/10.1353/lan.0.0084 | summary |
| Queen's vowels: 10 of 11 changed on at least one formant, 5 on both | ch4 | https://www.phonetik.uni-muenchen.de/~jmh/research/papers/harrington00.nature.pdf | opened by the reviewer, in full |
| Moran formulas | ch4–5 | https://en.wikipedia.org/wiki/Moran_process | opened; re-derived in the test |
| 36 verbs, 6 selected, 4 irregularizing | ch5 | https://penntoday.upenn.edu/news/luck-plays-role-how-language-evolves-penn-team-finds ; https://arxiv.org/pdf/1608.00938.pdf | opened by the reviewer (arXiv version) |
| Critique of the test | ch5 | https://doaj.org/article/3940c909ddb049f698efa96ec3bcb2c9 | summary |
| Blythe & Croft 2012 | ch5 | https://muse.jhu.edu/journals/language/v088/88.2.blythe.pdf | abstract read by the reviewer |
| 把 in Tang serial verbs; the rival account through 将 | ch6 | https://www.cambridge.org/core/product/11CEF557AC90A346A953E14F4790363A | abstract read by the reviewer; the source first listed (PMC3837201) could not be opened |
| 了, late Tang–Five Dynasties | ch6 | https://www.cuhk.edu.hk/ics/clrc/crcl_77/shuai.pdf | opened by the reviewer |
| going to: 1482 and c. 1595 examples, both ambiguous; gonna only in the grammatical use | ch6 | https://web.stanford.edu/class/linguist203/203-2.html ; https://orca.cardiff.ac.uk/57465/1/Tag-Dur-SmiELL.pdf | first link opened by the reviewer (dates); second: summary (gonna) |
| ne … pas | ch6 | https://en.wikipedia.org/wiki/Jespersen%27s_cycle | opened |
| Kmhmu' pók, bòk/pòk (Table 1: Eastern, Northern Kwaen); 2022 findings | ch7 | https://www.ebi.ac.uk/europepmc/webservices/rest/PMC10065200/fullTextXML | opened |
| Haudricourt 1954; Vietnamese table | ch7 | https://en.wikipedia.org/wiki/Tonogenesis ; https://halshs.archives-ouvertes.fr/halshs-01678018 | opened (table); summary (paper) |
| Seoul Korean and the dispute | ch7 | https://pmc.ncbi.nlm.nih.gov/articles/PMC7580931 ; https://pure.uva.nl/ws/files/326627947/ | both opened by the reviewer; the second is Watkins 2026 |
| Weinreich 1945 | ch8 | https://en.wikipedia.org/wiki/A_language_is_a_dialect_with_an_army_and_navy | opened |
| Continuum; Danish/Norwegian | ch8 | https://en.wikipedia.org/wiki/Dialect_continuum | opened |
| Chinese varieties: intelligibility, Romance comparison, Min exception, terms | ch8 | https://en.wikipedia.org/wiki/Varieties_of_Chinese | opened |
| hund → dog, fugol → bird, 犬 → 狗 | ch9 | https://en.wiktionary.org/wiki/dog ; /bird ; /fowl ; /犬 | opened |
| 0.86; Icelandic 4%, Riksmål 20%; Starostin on 15–16 loans | ch9 | https://en.wikipedia.org/wiki/Glottochronology | opened (secondary for Bergsland & Vogt 1962) |
| 200 meanings, 87 languages, about half the variation | ch9 | https://www.doi.org/10.1038/NATURE06176 | abstract read by the reviewer |
| Indo-European 5,500–6,500 (Chang 2015), about 8,100 (Heggarty 2023) | ch9 | https://escholarship.org/uc/item/9cr00162 ; https://www.mpg.de/20666229/ | both abstracts read by the reviewer |
| Sino-Tibetan 5,900 (Zhang 2019), 7,200 (Sagart 2019) | ch9 | https://fudan.edu.cn/en/2019/0513/c344a98777/page.htm ; https://pmc.ncbi.nlm.nih.gov/articles/PMC6534992 | both abstracts read by the reviewer |
| Altaic no longer accepted by most, minority defends it | ch9 | https://en.wikipedia.org/wiki/Altaic_languages | opened |
| 107 M tweets, 2.7 M accounts | ch10 | https://arxiv.org/abs/1210.5268 | abstract read by the reviewer |
| 13.5% of 2024 abstracts | ch10 | https://arxiv.org/abs/2406.07016 | opened (abstract) |
| 737,083 h of podcasts | ch10 | https://arxiv.org/abs/2409.01754 | opened (abstract) |
| 39 varieties, neural reconstruction | ch10 | https://arxiv.org/html/2307.01896v1 | opened by the reviewer |
| ten/zehn, heart/Herz, water/Wasser, apple/Apfel, make/machen, pepper/Pfeffer, true/treu, Park | ch11 | https://en.wikipedia.org/wiki/High_German_consonant_shift | opened |

Left out because no source was opened: Shakespeare rhymes in original pronunciation, the 750/10,000-year word half-lives, the number of the world's languages, Cantonese tone counts, pitch differences in Hz.

## Graph

Concepts (6 + frontier): regular-sound-change #ch2, comparative-method #ch3, spread-of-linguistic-forms #ch4, tonogenesis #ch7, dialect-continuum #ch8, glottochronology #ch9, language-change-frontier #ch10. Grammaticalization (ch6) has no concept (budget). Ids and aliases are checked against site-registry.json and atlas/data.js by the test.

Proposed edges (from > to : type, chapter):
- phonemes > regular-sound-change : prerequisite (ch2)
- regular-sound-change > comparative-method : prerequisite (ch3)
- phonemes > tonogenesis : prerequisite (ch7)
- logistic-growth > spread-of-linguistic-forms : same-model (ch4)
- natural-selection > spread-of-linguistic-forms : analogy (ch5, selection and drift)
- threshold-cascade > spread-of-linguistic-forms : related (ch4 limit)
- radioactive-decay-half-life > glottochronology : same-model (ch9)
- vowel-formants > regular-sound-change : related (ch1)

Pages that should link back: phonemes, vowel-space, how-chinese-characters-work (ch3, worn sound components), logistic-growth, natural-selection, why-a-few-words-do-most-of-the-work.

## At registration

Add category language, subtopic change, stage senior, path, tags, status live to page.json; flip the "no status" check in tests/models.cjs; add `language/change/` to the subtopics.

## Status 2026-12-23 (writer)

- `node scripts/build-pages.cjs --check language/change/how-languages-change`: OK, outputs match the sources (draft warning only, expected before registration).
- `node language/change/how-languages-change/tests/models.cjs`: 763/763 model checks passed.
- `tests/browser.cjs` (zh and en at 1280, 390, 320; reduced motion at 390 en): 217/217 browser checks passed. It also tests that the phonetic symbols display in the page, diagram and table fonts.
- `tests/canvas-text-overlap.cjs --sweep`: PASS, 1242 canvas states, 1280/390/320 × zh/en.
- Diagrams and labs looked at in screenshots, not every one at every width.
- Not done: independent review; registration; the papers marked "summary" above were not read in full.

## Status 2026-12-23 (reviewer)

Verdict: READY for registration. The argument and all six models hold; the corrections were to facts, attribution and wording, in both editions.

- Corrected: the Queen's vowels; the dating of *going to*, 把 and 了 (and the rival 将 account); *xiá* as a recorded literary reading; the disputed Norwegian example (loans); who argues what about Chinese varieties and Altaic; the attribution of the *tea* evidence to readers' comments.
- Now stated before the labs: the ch2 and ch3 words were chosen, and the ch4 and ch8 settings are illustrative.
- 斜, 家, 花 checked: all in the 麻 rhyme, level tone, in the Guangyun data shown by Wiktionary; Baxter zjae, kae, xwae. The Baxter forms of the lab words and of 甘 三 南 match too.
- Models re-derived in a separate script: takeover chances, S-curve times, villages with and without the mountain, clock values, the 95% range (exact binomial), Grimm 5/8 and Verner 8/8, Beijing 11/12, ancestors 4, 2, 1.
- tests/browser.cjs now also runs reduced motion at zh 390, zh 1280 and en 1280, and tests every phonetic symbol the page shows, marks included.
- Not verified: Bergsland and Vogt 1962 and Labov 1990 and 2007 themselves; Her's and Blythe and Croft's papers beyond their abstracts; symbols on a real phone (only desktop Chrome at phone widths).

Verified-By: Claude Code (claude-opus-5-6), separate reviewer session. Scope: both editions read in full, sources above, models re-derived, build, model, browser and canvas checks.

## Status 2026-12-23 (registrar)

Registered as language/change (new subtopic 语言变化 / Language Change), stage senior. All 8 proposed edges added after checking each against its
chapter (same model, analogy and related become the atlas type connection). Back-links added on phonemes (step 3), vowel-space (step 1),
how-chinese-characters-work (ch3), logistic-growth (step 2), natural-selection (step 1) and why-a-few-words-do-most-of-the-work (ch3).
