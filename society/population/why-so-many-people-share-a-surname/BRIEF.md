# why-so-many-people-share-a-surname

**Q:** Why do so many people share a few surnames, and do surnames die out?
**Answer:** Hardly any new names come in while small ones end by luck, which leaves fewer and fewer. Which names became huge is largely history: names granted, ordered, switched to or chosen. Luck alone does not favour a big name: its expected share stays the same, though it is less likely to end, and the names that survive are larger on average. In a population of millions luck hardly moves a share.

## Outline
| Ch | Question | Lab / figure |
|---|---|---|
| 1 | Which surnames are most common, how many people? | Lab 1; Fig. 1 |
| 2 | Where do surnames come from? Other systems | Figs. 2, 3 |
| 3 | Why do they die out? (model) | Lab 2; Fig. 4 |
| 4 | Why do big ones get bigger? (model: they don't, on average) | Fig. 5 |
| 5 | Why few in China, many in the US? | Lab 3; Fig. 6 |
| 6 | Grants, orders, choices (history) | Fig. 7 |
| 7 | Same surname, one family? No | Lab 4; Fig. 8 |
| 8 | Father's or mother's name | Lab 5; Fig. 9 |
| 9 | Migration: regions, never a person | Fig. 10 |
| 10 | Unsettled, December 2026 | |
| 11 | How to read a claim about a surname | |

## For the registrar
- Subtopic `society/population` exists. No new subtopic. `REGISTRY.json` holds title, desc, tags, six concepts and nine proposed edges.
- Concepts: `surname-rank-share` (ch1), `hereditary-surname` (ch2), `surname-extinction` (ch3), `isonymy` (ch7), `surname-inheritance-rule` (ch8), `surname-frontier` (ch10).
- The page owns *surname*, 最多的姓, 为什么姓王的人那么多, "what is the most common last name", "why do so many Chinese people have the same last name". "Branching process", "extinction probability", Zipf and "birthday paradox" stay with their pages and are linked.
- Lab 2 against its neighbours: the drift labs in how-evolution-works#ch4 and natural-selection#step4 follow one or two variants; Lab 2 follows a hundred names at once and compares one village with the average of all. The branching process stays with why-some-things-go-viral#ch3 and has no lab here.

| from | type | to | ch |
|---|---|---|---|
| `branching-process-extinction` | foundation | `surname-extinction` | 3 |
| `genetic-drift` | connection | `surname-extinction` | 3 |
| `population-momentum` | connection | `surname-extinction` | 3 |
| `hereditary-surname` | foundation | `surname-extinction` | 3 |
| `zipf-law` | connection | `surname-rank-share` | 1 |
| `preferential-attachment-hubs` | connection | `surname-rank-share` | 4 |
| `surname-rank-share` | foundation | `isonymy` | 7 |
| `surname-extinction` | application | `surname-inheritance-rule` | 8 |
| `surname-inheritance-rule` | application | `surname-frontier` | 10 |

- Should link back: why-some-things-go-viral#ch3, how-evolution-works#ch4, natural-selection#step4, why-a-few-words-do-most-of-the-work#ch1, why-fewer-babies#ch4, why-probability-fools-us#ch6.
- No link to the six held pages (tested).

## Sources (opened 2026-12-24)
| Claim | Source | Read |
|---|---|---|
| US counts, 90.2%, 258 / 239 names, 7.8 million spellings, Smith since 1790, Zhang +74% | US Census Bureau, C2020BR-14 and the 2020 surname tables (April 2026), public domain | PDF text, full table |
| Taiwan counts | https://data.gov.tw/dataset/126774 (30 June 2023), Open Government Data License v1 | full CSV |
| Taiwan totals, mother's surname 3.83% → 5.44% | https://www.ris.gov.tw/info-liferay/app/channel/pressReleaseDetail/23303697 (2023) | text |
| China 2018: over 100 million each, 6,150 surnames, 1.1 million double | https://news.ifeng.com/c/7jsy4Td7fw0 | news reprint |
| China 2020: 30.8%, 1 to 12, up to 24,000 recorded (the report quotes 《中国姓氏大辞典》) | https://china.huanqiu.com/article/41qRMMCzCVs, https://www.thepaper.cn/newsDetail_forward_11269566 | news reprint |
| Civil Code art. 1015 | https://www.chinajusticeobserver.com/law/x/civil-code-of-china-part-iv-personality-rights-20200528 | text |
| Korea 2015: 5,582; 4,075; top ten 63.9% | https://www.korea.kr/news/policyNewsView.do?newsId=156153833 | text |
| Korea 2015: Kim, Lee, Park, Choi, Jung | https://view.asiae.co.kr/article/2016090708573546435 | news |
| Korea: 728 in 2000, new surnames founded a year | https://seoul.co.kr/news/society/2017/01/06/20170106800006 | news |
| Korea: spread of surnames, 1909, chosen names | https://encykorea.aks.ac.kr/Article/E0029415 | text |
| New-name rate, 288 names and 11 new, Sweden, Japan | Baek, Kiet & Kim 2008, arXiv 0807.2078 | text |
| Nguyễn: 31.6% of 883,835 exam candidates in 2006; 38.4% in an older book it cites | V. K. Nguyen 2024, Genealogy 8(1), 16, https://www.mdpi.com/2313-5778/8/1/16 | text (reviewer) |
| Ten genealogies, 500 years | Kiet et al. 2008, arXiv 0807.2082 | text |
| 姓 and 氏; 北魏 changes; 李勣; 1232 | Wikisource: 日知錄 23, 魏書 113, 舊唐書 67, 大越史記全書 本紀 5 | original text |
| China's regions, migrations | Shi et al., PMC6590414 | text |
| 97 of 100 names, 2.6%, Northeast and Shandong, 20 million | Liu et al. 2012 | press release and abstract summary only |
| Japan 1870, 1875 | https://www.archives.go.jp/naj_news/11/anohi.html | text |
| Satō 2531 | https://www.nippon.com/en/japan-data/h02036/ (2024) | text |
| England | https://www.english-heritage.org.uk/visit/inspire-me/blog/blog-posts/norman-saxon-surname/ ; https://flemish.wp.st-andrews.ac.uk/2015/05/22/surname-formation-in-britain/ | text |
| Philippines 1849 | https://www.philstar.com/opinion/2023/11/15/2311623/ten-things-know-about-catalogo | newspaper column; counts differ, so the text gives a range |
| Thailand 1913 | https://www.ritsumei.ac.jp/acd/re/k-rsc/hss/book/pdf/vol06_05.pdf | text |
| Mongolia 1997 | Seattle Times, 2004-10-24 | news |
| Iceland; Myanmar | https://www.skra.is/english/people/names/name-changes/ ; HM Passport Office knowledge base | text |
| Italy | Constitutional Court, judgment 131/2022 | text |
| Galton and Watson | galton.org, paper of 1875 | first two pages |
| Bienaymé, Watson's error, Steffensen | Simkin & Roychowdhury 2006, arXiv physics/0601192 | text |
| Smith taken by unrelated people | EurekAlert 757535 (University of Leicester) | press release; only this historical remark used |
| Alphabetical rule | Lafuerza & Toral 2011, PMC3077379 | text |

## The page's own choices
- Labs use only the US and Taiwan tables, because both may be reused. Mainland China and Korea appear as single published figures.
- Settings in Labs 2, 3 and 5 (village size, equal chances, rate of new names, random couples) are the page's own and say so under each lab.
- No lab takes typing or offers a list of names to pick from. No figure prints rare names.
- Zhang in the US (ch9): only what the Census brief says; the writer’s inference about arrivals was cut in review.
- Left out: 92.9 million Wangs / 7.25% (no official source found), "40% Nguyễn", the general Vietnamese switching of names (one unsourced sentence in Baek et al.), Japan’s separate-surname bills, Ellis Island, genetic findings about surnames, a date by which all Chinese had surnames.

## Tests
- `node society/population/why-so-many-people-share-a-surname/tests/models.cjs`: 7,682 checks (published totals, exact enumeration, simulation, expected share stays flat, prose numbers).
- `NODE_PATH=<playwright> node society/population/why-so-many-people-share-a-surname/tests/browser.cjs`: 468 checks, own server on `ESSAY_PORT` (default 19105); `SHOTS=<dir>` saves pictures.

Status 2026-12-24 (writer): built, tested, not registered. No human expert has reviewed it.

Status 2026-12-24 (reviewer): READY. Both official tables downloaded again and every array in models.js recomputed exactly; extinction chances, names left, long-run numbers and the drift of a share re-derived with separate code. Corrected: ch4 (averages with and without ended names, scale of drift, proportional picking is neutral), ch5 (slow approach at low rates, years of the Korean figure), ch6 (Nguyễn), ch9 (Zhang), ch10 (Satō; Japan’s bills cut). Not opened again: the HM Passport Office page, galton.org, 日知錄 23, the wording of Civil Code art. 1015, the St Andrews page in full. Liu et al. 2012 is known only from its press release and abstract summary. No human expert has reviewed it.

Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable), independent reviewer: sources, models, zh and en text, 320 px pictures, build, model, browser and canvas checks
