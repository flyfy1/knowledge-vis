# BRIEF: why-english-spelling-is-strange (R4-15)

language / writing / senior. zh and en, 11 chapters, 5 labs, 9 diagrams. The angle: most odd spellings record an older sound, some were added, and the rules cover the commonest words worst.

## Sources

Opened and read, 24 December 2026, unless marked.

| Used for | Source |
|---|---|
| Word list (ch1, 8, 9) | New General Service List 1.2, Browne, Culligan, Phillips, CC BY-SA 4.0: https://www.newgeneralservicelist.com/new-general-service-list |
| General American sounds | CMUdict, 1993–2015 Carnegie Mellon University, BSD-type licence (full text in `data.js` and `tools/`): https://github.com/cmusphinx/cmudict |
| Southern British sounds (ch9) | The site's own transcriptions, from general phonetic knowledge: correspondences and word lists in `tools/build-data.py`, from the American readings, with no British dictionary. Sample of 171 words checked against https://en.wiktionary.org/ |
| ch3 older vowels | Jespersen (3.22, 3.23, 3.49, 3.52, 3.53, 4.52, 9.96, 10.14, 11.73); the older forms in the English Wiktionary for hale, mate, moot, pile and pool, which he does not place |
| ch6 Japanese readings | https://en.wikipedia.org/wiki/Kanji |
| ch2–6 sound changes, *gh*, *kn*, *wr*, *mb*, o for u, loans, vowel table | Jespersen 1909, A Modern English Grammar I (§§ 3.48, 7.5, 8.11–8.14, 8.33, 10.12–10.25, 11.7, 12.71, 12.81, 14.12): https://archive.org/details/modernenglishgra0001jesp |
| ch2, 4, 5 word histories | First OED (NED): debt, doubt, delight https://archive.org/details/in.ernet.dli.2015.210033; fault, ghost, gnaw https://archive.org/details/in.ernet.dli.2015.210034; hour https://archive.org/details/oxforddictionaryv5p1unse; island, knife, knight https://archive.org/details/newenglishdicpt205murruoft |
| ch4, 9 Johnson 1755 | https://www.gutenberg.org/ebooks/5430 (out of copyright; two short quotations) |
| ch2 ghoti | Language Log 2008: https://languagelog.ldc.upenn.edu/nll/?p=81 |
| ch3 dispute | Prichard 2014, Journal of Linguistic Geography 2(2), 87–102: https://www.cambridge.org/core/product/860ABAF54799623B8CA3241E541DB66D (Luick, Stockwell and Minkova through it) |
| ch4 printers | Condorelli 2022 (excerpt): https://assets.cambridge.org/97810090/98144/excerpt/9781009098144_excerpt.pdf; Berg and Aronoff 2018 (authors' draft, a reply that reports Sampson's view): https://uol.de/f/3/inst/germanistik/personen/kristian.berg/Berg-Aronoff_2018.pdf; Shute 2016 (abstract): https://eprints.whiterose.ac.uk/104200/ |
| ch4 press in 1476 | https://en.wikipedia.org/wiki/William_Caxton |
| ch4 o for u | Wełna 2014, SECOND-HAND, quoted on https://helhoard.com/2019-03-14-1.html (said in the text) |
| ch7 | Rastle 2019 (abstract, read at Europe PMC): https://doi.org/10.1016/j.cortex.2018.02.008; Ulicheva et al. 2020 (abstract): https://doi.org/10.1016/j.cognition.2018.09.013 |
| ch8 | Hanna et al. 1966: https://archive.org/details/ERIC_ED128835; Joshi et al. 2008: https://www.aft.org/sites/default/files/joshi.pdf; Marjou 2021, table 3: https://arxiv.org/abs/1912.13321 |
| ch9 | Simplified Spelling Board, SECOND-HAND: https://en.wikipedia.org/wiki/Simplified_Spelling_Board; Amato et al. 2018: https://pmc.ncbi.nlm.nih.gov/articles/PMC6099908/ |
| ch10 | Petersen et al. 2012: https://pmc.ncbi.nlm.nih.gov/articles/PMC3304511/; Nayeem and Rafiei 2026 (v3, 22 December 2026; the authors' note says ICLR 2027): https://arxiv.org/abs/2604.04204 |

Not opened, so not used: Middle English Dictionary, today's OED, Etymonline, Castles, Rastle and Nation 2018. The page makes no claim about dyslexia or teaching.

From general knowledge, with no source opened: the examples *chute*, *wrought*, *muscle* and *colonel*. The reason offered in ch8 for the English result in Marjou is marked on the page as a guess.

## Labs

1. ch1, spellings per sound and sounds per spelling over 966 words. 2. ch3, seven long vowels moved one by one; colliding pairs counted in five printed sets. 3. ch5, twelve words by year; letters once heard against letters never heard. 4. ch8, seven reading rules and words learned by heart on the 200 commonest words. 5. ch9, one spelling per sound in two accents.

No live page runs any of these. `how-languages-change` has sea/see and Grimm's law, `how-chinese-characters-work` has sign/signature and the sound components; this page links to both and does not repeat them.

Data are rebuilt with `python3 -I tools/build-data.py <NGSL stats csv> <cmudict.dict> data.js`. The readings chosen by hand for words with several are listed at the top of that script. The 84% for words outside the list (ch8) comes from `node tools/heldout.cjs /usr/share/dict/words <cmudict.dict>`: 2,941 of 3,503; with `--all`, which keeps forms in -s and -ed, 3,050 of 4,102 (74%).

## Proposed edges (from > to : type, chapter)

- regular-sound-change > silent-letters : prerequisite, ch2
- regular-sound-change > great-vowel-shift : prerequisite, ch3
- vowel-formants > great-vowel-shift : related, ch3
- silent-letters > etymological-respelling : related, ch5
- phonemes > deep-orthography : prerequisite, ch8
- great-vowel-shift > deep-orthography : related, ch8
- morphosyllabic-writing > deep-orthography : related, ch7
- deep-orthography > spelling-reform-tradeoff : prerequisite, ch9
- lock-in-switching-costs > spelling-reform-tradeoff : applies, ch9
- spelling-reform-tradeoff > english-spelling-frontier : related, ch10

## Back-links suggested

how-languages-change (ch2), how-chinese-characters-work (ch3), vowel-space (step 1), phonemes (step 3), why-learning-a-language-is-hard (ch2), why-a-few-words-do-most-of-the-work (ch3).

## For the reviewer

- **Licence:** NGSL is CC BY-SA 4.0, so `data.js`, and only that file, is offered under it; stated in the file and in the footer (as `words.js` is on the live why-learning-a-language-is-hard).
- Britfone (MIT) was removed in review: its README names the Collins, Oxford, Cambridge and Macmillan dictionaries among its sources.
- The lab 4 rules were written with the list in view (said on the page). A second reader in the tests agrees on all 128 rule sets and 966 words.
- Dates in lab 3 are rounded from 1909-era scholarship; each word shows one form per period.
- Chapter 1 finds reading easier than spelling, Marjou finds the reverse for English; chapter 8 says why they can differ.

Status 2026-12-24 (writer)
Status 2026-12-24 (reviewer): READY.
Corrected: Britfone out, own British transcriptions in (lab 5: 123 > 121 words differ between the accents); *though* is not from an inflected form (Jespersen 10.25: weak stress); the 1679 list has knot/not, not know/no; *week/weak* replaced by the mite, meet, meat, mate, moot, moat set, since Jespersen 3.234 calls the vowel of *weak* "difficult" (53 > 65 pairs); *island* with s from about 1650, not 1550 (OED: current before 1700), and its first part; the 84% of ch8 explained (Hanna's own is about single sounds; Joshi et al. 2008 have 50 + 34); Shute (one book), Berg and Aronoff (seven words, printers and readers) and Welna (eight words) narrowed; Ulicheva worded as the abstract has it; the 2026 paper is described by its December version, whose authors' note says ICLR 2027 (acceptance not checked elsewhere); ghoti: "not /f/" (one name has a second reading in /k/); held-out score added in ch8; Japanese and Chinese remarks sourced or linked.
Open: Jespersen was read in machine-read text of a reprint; the OED entries likewise. Welna, Luick, Stockwell and Minkova only at second hand, as the page says.

Verified-By: Claude Code (claude-opus-5-6), separate reviewer session. Scope: both editions read in full; Jespersen, the first OED, Hanna, Marjou, Amato, Petersen, Nayeem and Rafiei, Prichard, Berg and Aronoff, Johnson and the abstracts opened for the claims they carry; licences read at the source; British readings read through and sampled; lab 1 recounted with separate code; build, model, browser and canvas checks; labs seen at 320 px, zh and en. No human review.
