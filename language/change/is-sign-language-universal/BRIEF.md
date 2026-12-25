# BRIEF: is-sign-language-universal (R5-17)

language / change / senior. zh and en, 12 chapters, 5 labs, 8 diagrams, 2 photo figures. The angle: how far a stranger gets by guessing, and why a shared spoken language does not help.

## Signs shown: the rule and the outcome

Signs appear only as photographs with an open licence, by a deaf author or from university research, each credited beside it. Nothing here draws or animates a sign; every diagram and canvas says it is not a sign.

| Files in `img/` | Source | Licence |
|---|---|---|
| `long-*.jpg` (10) | J. Schuyler Long, The Sign Language: A Manual of Signs, 2nd ed., 1918, plates XIII, XV, XVI, XVII, XVIII (scan pages n95, n97, n98, n99, n132). Scan by Gallaudet University: https://archive.org/details/gu_signlanguagem00long. Long lost his hearing at about 12 and headed the Iowa School for the Deaf. Each gloss is the one printed under the photograph; each answer line was checked against the book's own description | public domain |
| `sh-*.jpg` (2) | Lin 2021, Frontiers in Psychology 12:702620, Fig. 3: https://doi.org/10.3389/fpsyg.2021.702620 | CC BY |

Dropped in review: four ASL photographs from Brentari et al. 2021, Fig. 1 (stills of unnamed people on a studio background, no credit and no statement of consent to publication) and two from Kocab et al. 2015, Fig. 5 (participants consented "to participate and be videotaped", publication not mentioned). The papers are still cited for their findings. Lin 2021 states written consent to publication.

Not used: Elix clips on Wikimedia Commons (CC BY-SA, but I could not establish that the makers are deaf-led, and sense numbers were ambiguous), Spreadthesign, Lingua Libre volunteers, NZSL dictionary (permission needed), NGT Signbank and the NGT study's clips (CC BY-NC), ASL-LEX (CC BY-NC-ND).

## Sources

Opened and read, December 2026, unless marked.

| Used for | Source |
|---|---|
| ch1 counts | Glottolog 5.4, 2026 (228 signed, 225 in use, as counted for how-many-languages-are-there): https://glottolog.org. 144 to 193: Power, Grimm, List 2020: https://doi.org/10.1098/rsos.191100 |
| ch1, 2, 10 WFD | Unification of sign languages, 2007, and standardised sign language, 2014 (PDFs under wfdeaf.org/wp-content/uploads) |
| ch2, 6 | Power 2022: https://pmc.ncbi.nlm.nih.gov/articles/PMC8959496/. Woodward 1978, McKee and Kennedy 2000, Guerra Currie et al. 2002 only through it |
| ch3 | Sehyr and Emmorey 2019, Language and Cognition (ABSTRACT) |
| ch4 | Schiefner, Roelofsen, Sümer 2026: https://doi.org/10.3758/s13428-026-02969-3; data https://osf.io/u7rkf/ (CC BY 4.0) |
| ch4, 5 history | van der Hulst's history of sign phonology; Stokoe 1960, Klima and Bellugi 1979, Frishberg 1975 only through it (SECOND-HAND, said in the footer) |
| ch6 | Abner et al. 2024, Science (ABSTRACT). Gallaudet in Britain: Long 1918, introduction |
| ch8 | Senghas and Coppola 2001 (full text): https://doi.org/10.1111/1467-9280.00359; Kocab et al. 2014; R. Senghas 2003; Polich 2005 (PUBLISHER'S SUMMARY); Sandler et al. 2005 (ABSTRACT): https://doi.org/10.1073/pnas.0405448102; Brentari et al. 2021; naming game: https://arxiv.org/abs/physics/0509075 |
| ch7 face | Kocab et al. 2022; Jing Xiaodi in https://www.chinanews.com/sh/2025/12-10/10530539.shtml |
| ch9 | A New Era, 2010, full text: https://assets.pc.gov.au/inquiries/completed/disability-support/submissions/sub0374-attachment_1.pdf; 600 signatures: https://wfdeaf.org/international-congress-of-the-deaf-iced-july-18-22-2010-vancouver-canada/; votes: minutes in English, 1880, https://archive.org/details/b20419892 ("about 160" to 4, "about 150 to 16"); that most members were Italian or French: E. M. Gallaudet's account in an online reprint (SECOND-HAND, said in the text); joint statement of 11 July 2025: https://eud.eu/global-deaf-organisations-renounce-1880-milan-resolutions-and-champion-sign-language-rights-in-landmark-declaration/ |
| ch10 | Mesch 2010 for the WFD; Lin 2021; the 2018 word list: Beijing News, 21 and 22 May 2018 (guoqing.china.com.cn, news.china.com.cn); Hong Kong and Taiwan: Lin 2021, Power 2022 |
| ch11 | Sincan et al. 2026: https://arxiv.org/abs/2603.13240; European Union of the Deaf 2025 |
| ch12 | chinanews.com (above); RNID: https://rnid.org.uk/information-and-support/how-to-communicate-with-deaf-people-hearing-loss/. NAD on "hearing-impaired" and "deaf-mute": SEARCH EXTRACT only (said in the footer) |
| Long's life | https://en.wikipedia.org/wiki/J._Schuyler_Long |

## Labs

1. ch3, eight photographs, four choices (chance 25%; wrong choices are mine). 2. ch4, 1,268 Dutch signs with both scores (real data; `tools/ngt-data.cjs` rebuilds `data.js`). 3. ch6, how much of a match is coincidence (published shares, one assumption by the reader; start = Mexico and Japan, 23%). 4. ch7, places and pointing scatter (invented geometry). 5. ch8, naming game in twelve groups (invented population; the groups are my addition).

## Proposed edges (from > to : type, chapter)

- phonemes > sign-parameters : prerequisite, ch5
- sign-parameters > sign-iconicity-transparency : related, ch4
- perceptual-narrowing-speech > sign-parameters : related, ch5
- counting-languages > sign-language-families : related, ch1
- comparative-method > sign-language-families : related, ch6
- sign-iconicity-transparency > sign-language-families : applies, ch6
- signal-detection-theory > spatial-grammar : applies, ch7
- spatial-grammar > emerging-sign-languages : related, ch8
- statistical-word-segmentation > emerging-sign-languages : related, ch8
- sign-iconicity-transparency > international-sign-standardisation : related, ch10
- spatial-grammar > sign-language-frontier : prerequisite, ch11

## Pages that should link back

- how-many-languages-are-there ch1 or ch7 (Al-Sayyid) > ch1, ch8
- do-animals-have-language ch8 (apes and signing) > ch5
- how-children-learn-to-talk ch2 > ch5
- how-languages-change ch3 > ch6
- how-machine-translation-works, last chapters > ch11

## For the reviewer

- First: chapter 3 with its photographs, chapter 5 (the two pairs), and the words used for deaf people in both languages. A deaf signer has not read this page.
- `international-sign-standardisation` is an addition to the planned concepts.
- The published count is 117 of 1,412 signs understood by at least half; mine is 115 of 1,268 after dropping controls and unmatched entries (said in ch4).

Status 2026-12-25 (writer)

## Review, 2026-12-25

- Photographs: six of sixteen dropped (above); chapter 5 now shows SUMMER and DRY from Long 1918, chapter 7 tells the Nicaraguan example in words. All ten Long photographs compared with the plates and with Long's text; the page says "1918" beside each. Each has its own description in zh and en.
- Not confirmed and removed: "three quarters of the working group were deaf", the remark ascribed to the chair of the China Association of the Deaf.
- Not opened by the reviewer: Mesch 2010, Schiefner et al. 2026 (the article; its open data were recounted), Senghas and Coppola 2001, Abner et al. 2024, Sehyr and Emmorey 2019, van der Hulst, R. Senghas 2003, Kocab et al. 2022, RNID, NAD. They rest on the writer's reading.
- A deaf signer has not read this page.
- When how-braille-works is live, a link from chapter 9 or 12 is possible.

Status 2026-12-25 (reviewer): READY
Verified-By: Claude Code (claude-opus-5-6), independent reviewer: photographs and licences, opened sources, own recount of the Dutch data and the models, both languages, 320 px screenshots; not the sources listed above as unopened
