# BRIEF: how-machine-translation-works (R4-7)

language / statistics (existing subtopic) / senior. zh and en, 11 chapters, 5 labs, 10 diagrams.
The angle: a machine learns from matched sentences what people usually write; fluent is not the same as right.

## Claims and sources

Opened 24 December 2026. FULL = the relevant parts of the full text read; ABS = abstract only; 2ND = second-hand.

| Ch | Claim | Source | Read |
|---|---|---|---|
| 1 | Vodka and meat, "invisible idiot": no evidence that a machine did it; 1956, 1958 ("Apocryphal"), 1963 | Hutchins 1995: http://www.hutchinsweb.me.uk/MTNI-11-1995.pdf | FULL |
| 1, 11 | A real website in 2005: "The spirit wishes, but the flesh is weak."; round trips predict little; tit for tat | Somers 2005: https://aclanthology.org/U05-1019.pdf | FULL |
| 2 | January 1954: 250 words, six rules, over 60 chosen sentences, three to five years | Hutchins 2004: https://www.hutchinsweb.me.uk/AMTA-2004.pdf | FULL |
| 2 | 1966 report, "no immediate or predictable prospect" | ALPAC 1966, p. 32 of the report: https://www.mt-archive.net/50/ALPAC-1966.pdf ; effect on funding: Hutchins 1996, http://www.hutchinsweb.me.uk/MTNI-14-1996.pdf | FULL (reviewer) |
| 2 | Foreign text as English in code | Weaver 1949: https://aclanthology.org/1952.earlymt-1.1.pdf | FULL |
| 2, 3 | 1,778,620 pairs, Canadian Hansard, five models, EM, Model 1 ignores order | Brown and others 1993: https://aclanthology.org/J93-2003.pdf | FULL |
| 2 | 2006 launch; most commercial systems were rule-based; billions of words | https://research.google/blog/statistical-machine-translation-live/ | FULL |
| 2 | 2016 neural, almost 250 languages (April 2026) | https://blog.google/products-and-platforms/products/translate/fun-facts-google-translate-20-years/ | FULL |
| 2 | 2020 redesign | https://research.google/blog/recent-advances-in-google-translate/ | FULL |
| top, 2 | 12 December 2025: Gemini, US and India first, English with nearly 20 languages | https://blog.google/products-and-platforms/products/search/gemini-capabilities-translation-upgrades/ | FULL |
| 2, 5 | Whole sentence into one vector; looking back; Transformer | Sutskever 2014 arXiv 1409.3215; Bahdanau 2014 arXiv 1409.0473; Vaswani 2017 arXiv 1706.03762 | FULL |
| 4 | Best translation is NP-complete for the simplest model | Knight 1999: https://aclanthology.org/J99-4005.pdf | FULL |
| 4 | Phrases beat single words | Koehn, Och, Marcu 2003: https://aclanthology.org/N03-1017.pdf | ABS |
| 5, 6, 7, 8, 10 | 23 pairs, 46 systems, whole documents, texts chosen to be hard; human translation in the top group in 8 of 12; no automatic scores published; Turkish gender set (22 systems); instructions carried out, refusals; Ligurian; Google Translate below the revised human version into Japanese (en-ja, zh-ja), said in words only | Kocmi and others 2026: https://aclanthology.org/2026.wmt-main.48/ | FULL |
| 6 | BLEU, meant for a whole corpus; several references | Papineni and others 2002: https://aclanthology.org/P02-1040.pdf | FULL |
| 6 | Shuffling without loss; ranked 1st by people, 6th by BLEU | Callison-Burch and others 2006: https://aclanthology.org/E06-1032.pdf | FULL |
| 6 | A neural score trained on human ratings | Rei and others 2020: arXiv 2009.09025 | ABS |
| 6 | Professionals with context rank differently from crowd workers | Freitag and others 2021: arXiv 2104.14478 | FULL |
| 7 | 28.9 to 74.1% right gender, four commercial systems, eight languages | Stanovsky and others 2019: arXiv 1906.00591 | FULL |
| 7 | Both forms shown for Turkish, 6 December 2018 | https://blog.google/products/translate/reducing-gender-bias-google-translate/ | FULL |
| 7 | 26% of pronouns dropped in Chinese dialogue, 7% in news | Wang and others 2023: arXiv 2305.10196 | FULL |
| 8 | Low-resource: under a million public matched sentences; most languages; 202 languages | NLLB 2022: arXiv 2207.04672 | FULL |
| 8 | At least 15 web-crawled corpora with no usable text | Kreutzer and others 2022: https://aclanthology.org/2022.tacl-1.4.pdf | ABS, said in the text |
| 8 | 110 languages added in June 2024 | https://blog.google/products/translate/google-translate-new-languages-2024/ | FULL |
| 9 | 82 / 11 / 7% of 2,000 subtitle pairs | Voita and others 2019: arXiv 1905.05979 | FULL |
| 9 | Accuracy: 50/9/41 by sentence, 37/11/52 by document; low agreement | Läubli and others 2018: arXiv 1808.07048 | FULL |
| 10 | 3.694, 4.263, 4.636; "60%" is the share of the gap closed (0.569/0.942) | Wu and others 2016: arXiv 1609.08144, table 10 | FULL |
| 10 | What "human parity" was, and its limits | Hassan and others 2018: arXiv 1803.05567 | FULL |
| 10 | Half the test was translated from English; human ahead on original Chinese; experts see a wider gap | Toral and others 2018: arXiv 1808.10432 | FULL |
| 10 | 695 US job markets | Llanos-Paredes and Frey 2025: https://www.oxfordmartin.ox.ac.uk/publications/lost-in-translation-artificial-intelligence-and-the-demand-for-foreign-language-skills | ABS, said in the text |
| 11 | "Good morning" arrest, October 2017 | Haaretz, 22 October 2017 (archived page): https://web.archive.org/web/2017/https://www.haaretz.com/israel-news/1.818437 ; The Guardian, 24 October 2017 | FULL (reviewer, both as archived pages); the man is not named |
| 11 | 100 discharge instructions: Chinese 81% / 8%, Spanish 92% / 2% | Khoong and others 2019: https://pmc.ncbi.nlm.nih.gov/articles/PMC6450297/ | read by the writer through a fetch tool; the reviewer could not open it and confirmed the numbers in the authors' own conference abstract (WestJEM 2019) |
| 11 | 20 instructions, native speakers: Spanish 94%, Chinese 81.7%, Farsi 67.5%, Armenian 55%; not to be relied on | Taira and others 2021: https://escholarship.org/uc/item/520761c6 | FULL (reviewer) |
| 11 | Human review of machine translation of critical text | 45 CFR 92.201(c)(3): https://www.law.cornell.edu/cfr/text/45/92.201 | FULL; whether it is unchanged elsewhere was not checked, so the page gives the date |

Left out for lack of a source that could be opened: US job forecasts for translators; the figure of 28,000 jobs.

## Labs

1. Chapter 3: EM on up to five German–English pairs written for this page. The probabilities are English given German.
2. Chapter 4: every order of the swapped words, scored by neighbour counts in 12 sentences written for this page (0.05 added to every count).
3. Chapter 6: BLEU's recipe on single sentences, no smoothing.
4. Chapter 7: there and back with three policies; the shares are invented.
5. Chapter 8: lab 1's method on an invented 40-word language with mismatched pairs.

No lab repeats a live one: how-a-chatbot-writes#ch2 continues a text from counts, lab 2 compares finished orders; attention has a sketch only.

## Neighbours and proposed edges

- how-a-chatbot-writes ch2 > ch4; ch5 > ch5
- attention-mechanism > ch5
- numbers-lie c9 > ch6
- how-lost-scripts-are-read ch3 > ch3
- why-a-few-words-do-most-of-the-work ch6 > ch8
- why-learning-a-language-is-hard ch1 > ch1
- do-animals-have-language ch10 (once live) > ch3
- how-many-languages-are-there (once live) > ch8

## For the reviewer

- Labs 1 and 3, chapter 10 and point 5 of chapter 11 first.
- The two Google Translate scores from WMT 2026 were replaced by the finding in words (reviewer).
- Advice: only health care had an opened source, so point 5 of chapter 11 says that nothing was found for legal or safety texts.
- The first four checks in chapter 11 are the writer's own, and the page says so.

Status 2026-12-24 (writer)

Status 2026-12-24 (reviewer): READY. Every source in the table was opened again except Koehn 2003 and Khoong 2019 (see its row); lab numbers were recalculated with separate code. Changed: 1966 report quoted from the report; Google Translate scores removed; "good morning" told from Haaretz and The Guardian; Taira 2021 added and "today's should do better" removed; Somers's second score added; smoothing, clipping and the geometric mean stated; lab 5 says beside the controls that its language is invented; a clipping test added.

Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable), independent review: facts and sources, models, zh and en, browser tests, canvas sweep
