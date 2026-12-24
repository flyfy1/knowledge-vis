# BRIEF: how-many-languages-are-there (R4-8)

language / change / senior. zh and en, 11 chapters, 6 labs, 8 diagrams. The angle: why the counts differ.

## Sources

Opened and read, 24 December 2026, unless marked.

| Used for | Source |
|---|---|
| ch1–5, 8 totals | Glottolog 5.4 (Hammarström, Forkel, Haspelmath, Bank, 2026, CC BY 4.0): https://github.com/glottolog/glottolog-cldf, criteria https://glottolog.org/glottolog/glottologinformation. Own counts with `tools/count.py` |
| ch1–3 code table | ISO 639-3 via Debian iso-codes 4.20.1: https://salsa.debian.org/iso-codes-team/iso-codes |
| ch3 macrolanguage members (28 Arabic; 19 Chinese, 18 without Literary Chinese) | https://en.wikipedia.org/wiki/ISO_639_macrolanguage |
| ch6 sizes | LinguaMeta (Ritchie et al., 2024, CC BY 4.0, partly CC BY-SA sources): https://aclanthology.org/2024.lrec-main.921/ |
| ch2 ISO criteria | ISO 639:2023 as quoted on Language Log, 2024: https://languagelog.ldc.upenn.edu/nll/?p=65136 (SECOND-HAND, standard not opened) |
| ch1 Ethnologue 7,170; ch6 native speakers | https://en.wikipedia.org/wiki/Ethnologue (cites Simons, "Welcome to the 29th edition", 21 February 2026) and https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers (SECOND-HAND, said in the text; ethnologue.com refuses automated reading) |
| ch1 UNESCO | Atlas 2010 (PDF, about 2,500 languages, opened); state of the World Atlas of Languages: https://en.wikipedia.org/wiki/UNESCO_Atlas_of_the_World%27s_Languages_in_Danger. The 8,324 was removed: UNESCO's site could not be opened |
| ch3 Chinese | Mair 1991, Sino-Platonic Papers 29: http://sino-platonic.org/complete/spp029_chinese_dialect.pdf (quotes Xing Gongwan); https://en.wikipedia.org/wiki/Varieties_of_Chinese |
| ch7 Old Chinese, Greek | https://en.wikipedia.org/wiki/Old_Chinese; https://en.wikipedia.org/wiki/Greek_language |
| ch8 3.5 a year | Campbell et al. 2013 (abstract): https://scholarspace.manoa.hawaii.edu/items/2cfa2b49-3f27-45fe-ac4a-8afad8724274 |
| ch2 | Hammarström 2015, Language 91(3): https://www.cambridge.org/core/product/3CDA57EDED8505486E2A9CA411C0076E (abstract) |
| ch3 distances | Wichmann 2019, Computational Linguistics 45(4): https://aclanthology.org/J19-4007/ |
| ch3 Danish and Swedish | Gooskens et al. 2010, citing Maurud 1976: https://www.let.rug.nl/gooskens/pdf/publ_speechcom_2010.pdf |
| ch3 Declaration 2017 | https://en.wikipedia.org/wiki/Declaration_on_the_Common_Language (extract; side remark only) |
| ch4 | François et al. 2015 (abstract): https://openresearch-repository.anu.edu.au/items/d169c7da-6482-41cd-b00a-2d8f6be8133c; Hua et al. 2019: https://doi.org/10.1038/s41467-019-09842-2; Gavin et al. 2017 (abstract, release): https://www.eurekalert.org/news-releases/644462 |
| ch5 | Blasi et al. 2026 (abstract): https://doi.org/10.1126/science.adx4343; release https://www.mpg.de/26871018/the-lost-golden-age-of-language-diversity |
| ch6 | Census of India 2011, C-16: https://cdn.downtoearth.org.in/library/0.58521300_1530794876_census-of-india-2011.pdf |
| ch7 | Scientific American 2023: https://www.scientificamerican.com/article/whats-the-worlds-oldest-language/; History.com 2025: https://www.history.com/articles/oldest-language; Sandler et al. 2005 (abstract): https://doi.org/10.1073/pnas.0405448102 |
| ch8 | Simons 2019 (abstract): https://journals.linguisticsociety.org/proceedings/index.php/PLSA/article/view/4532; Rosetta Project 2013 on Campbell et al.: https://rosettaproject.org/blog/02013/mar/28/new-estimates-on-rate-of-language-loss; Bromham et al. 2022: https://doi.org/10.1038/s41559-021-01604-y (read through Europe PMC); Kik et al. 2021: https://pmc.ncbi.nlm.nih.gov/articles/PMC8179190/; UNESCO Atlas 2010 (PDF on Wikimedia Commons) |
| ch9 | Lund University on Jedek: https://www.lunduniversity.lu.se/article/listen-unknown-language-discovered-southeast-asia |
| ch10 | Saturday Evening Post 2025: https://www.saturdayeveningpost.com/2025/12/spoken-word/; Omnilingual ASR (abstract): https://arxiv.org/abs/2511.09690; IEEE Spectrum 2026: https://spectrum.ieee.org/indigenous-ai-voice-models-maori |

Data licences: only totals from Glottolog are in `data.js`, with credit there and in the footer. From Ethnologue, by way of Wikipedia: the total of 7,170, and 22 speaker figures typed into `tests/models.cjs` to check one sum; the page shows only the sum. Wichmann 2019 is CC BY-NC-ND: 14 distances are quoted as figures, with citation; no table or image is copied.

Inputs of `tools/count.py`: `languages.csv` and `values.csv` (glottolog-cldf v5.4), `iso3.json` (= `data/iso_639-3.json` of iso-codes 4.20.1), `lm.tsv` (LinguaMeta's main table, github.com/google-research/url-nlp).

## Labs

1. ch2, choose the categories (actual entry counts). 2. ch3, one cut-off through Wichmann's 14 pairs; no cut-off matches either catalogue (best 13 of 14, checked for every setting). 3. ch5, birth–death of 100 invented languages, exact mean and seeded runs. 4. ch6, India 2011 under two groupings. 5. ch8, losses to 2100 under a chosen rate. 6. ch9, capture–recapture on an invented world of 1,000.

Own settings: ch5 rates and time; ch8's growth of 0.8% a year (my conversion of Simons's "9 a year now, one every 14 days by the middle of next century"); ch9 "hard to find" = one fifth as likely, and all its sliders. The village chain with an understanding threshold is already live at how-languages-change#ch8, so it is linked and not rebuilt.

## Proposed edges (from > to : type, chapter)

- dialect-continuum > mutual-intelligibility-threshold : prerequisite, ch3
- mutual-intelligibility-threshold > counting-languages : prerequisite, ch2
- counting-languages > speakers-rank-share : applies, ch6
- zipf-law > speakers-rank-share : related, ch6
- comparative-method > oldest-language-question : related, ch7
- counting-languages > language-extinction-rate : prerequisite, ch8
- intergenerational-language-shift > language-extinction-rate : prerequisite, ch8
- language-competition-model > language-extinction-rate : related, ch8
- language-extinction-rate > language-count-frontier : related, ch10

`logistic-growth` from the plan is not proposed: no model here has a ceiling of that kind.

## Pages that should link back

- how-languages-change ch8 (language or dialect) > ch3
- how-a-home-language-gets-lost ch8 or ch9 > ch8
- how-lost-scripts-are-read ch8 > ch7
- why-a-few-words-do-most-of-the-work ch1 > ch6
- why-farming-began ch9 > ch5
- why-learning-a-language-is-hard > ch3

## For the reviewer

- Chapters 2, 3 and 8 first. In ch3, check the tone on Chinese, Arabic and bosanski/crnogorski/hrvatski/srpski: criteria and catalogue practice only.
- The match of the two catalogues (463 / 6,553 / 385) is my own count by code; `tools/count.py` repeats it from the two downloads.
- Resolved by the reviewer: ch3 on Chinese now has sources; the sentences on Homer and on Shang speech were cut and replaced.
- `glottochronology` and `logistic-growth` from the plan have no edge: no concept here rests on them.
- Mutual intelligibility aliases stay with how-languages-change; this page claims only the threshold.

Status 2026-12-24 (writer)

Status 2026-12-24 (reviewer): READY.
Corrected: UNESCO 8,324 replaced by Glottolog's published 8,243 (figure 1, lab 1, text); sources for 7,170, half the world's speakers, the Chinese framing and 3.5 a year; Arabic in ISO 29 > 28 (ajp is retired); the 88% in Kik et al. is of fluent students; Baird's "nine" can bring others along; limits added in ch3 (a line at 0 also scores 13) and ch8 (the sources count different things).
Open: ethnologue.com and UNESCO's site refuse automated reading; the ISO 639:2023 text is known only through Language Log.

Verified-By: Claude Code (claude-opus-5-6), separate reviewer session. Scope: both editions read in full; the ISO and Glottolog match and all totals recounted with separate code from the downloads; Wichmann's table, the census tables and the sources above; ch5, ch8 and ch9 recomputed; build, model, browser and canvas checks; every lab seen at 320 px, zh and en, default and switched. No human review.
