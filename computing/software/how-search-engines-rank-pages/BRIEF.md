# how-search-engines-rank-pages: brief and source record

## Brief
**Question.** Someone publishes a good page and nobody comes. What happens between publishing and a visitor, and at which step do pages get lost?
**Searches it answers.** how do search engines rank pages; why does nobody visit my website; crawled currently not indexed; what is BM25; click-through rate by position; do AI Overviews reduce clicks. 搜索引擎怎样排名, 文章发布了没人看, 网页为什么没被收录.
**Path.** computing/software/how-search-engines-rank-pages/ · long essay · zh and en · 11 chapters, 6 labs, 10 diagrams.
**Why not computing/web.** That subtopic does not exist and would need a shared-file edit. `computing/software` (How Software Works / 软件原理) exists and already holds how-web-login-works, how-chromium-renders-a-web-page and nginx; a search engine is a piece of software. No new subtopic is needed.
**Agrees with.** pagerank (votes, weight; details left there), embeddings (original edition, #step1 and #step4), why-a-few-words-do-most-of-the-work (common words, Heaps' law).
**Not in it.** Promises of ranking, tricks, weights for signals, local/image/video search, advertising. The essay describes Google; the end of ch7 compares what Bing and Baidu publish (reviewer, 2026-12-23).

| Chapter | Case | Lab / diagram | Limit stated |
|---|---|---|---|
| 1 The chain | noodle shop in an alley | dg-chain; lab: funnel | gates not independent, no costs |
| 2 Found, crawled | new in town | dg-links; lab: day of discovery | ignores the fetch queue |
| 3 Indexed | library shelving | dg-doors | indexed is not shown, and not permanent |
| 4 Inverted index | index of a book | dg-index (computed) | no positions, compression |
| 5 BM25 by hand | asking a group chat | dg-sat (to scale); lab: search engine | twelve pages, chosen k and b |
| 6 Meaning | hardware shop | dg-meaning; lab: LSA against words | accidental likeness |
| 7 Order | choosing a restaurant | dg-votes | no weights are published |
| 8 Evidence and myths | a rumour | dg-shelves | Google's word is only Google's word |
| 9 Position, title | buffet | lab: six published curves | depends on the kind of search |
| 10 AI answers | librarian | dg-serp; lab: share × loss; open questions | dates fastest |
| 11 Checklist | an invented page | dg-check | ranking is relative |

## The page's own choices
- ch1: 80 %, 50 %, 200 searches, 10 %, 5 % are mine, labelled so in the lab. The ranking "ten points pay most at the lowest rate" holds for any setting (5,000 random settings tested).
- ch2: reread ratios 1, 5, 30, 3 and independent uniform phases are mine. "A home-page link beats section plus old page" holds at every interval offered.
- ch4 to 6: twelve invented word lists, chosen by me so that the known effects (stuffing, synonyms, length) are visible. k = 1.2, b = 0.75, ln(1 + …) idf. The stuffed page leads "bike brake" for k 1.2 to 2. LSA uses tf × idf rows of unit length and an exact eigen-decomposition; page 1 stays above 0.3 for 3 to 8 directions, but is only sixth at 4 (said in the text).
- ch9: published figures copied, never averaged together.
- ch10: applying one loss at every position is mine (said in the lab). First Page Sage states the share itself, 81.6 % of US queries including AI Mode; solving its three columns gives the same, and 82 % reproduces all ten blended figures within 0.1 (first position 7.0 against 7.1 printed).

## Sources
"Opened" = the page was fetched and the used part read (often as an extract). "Abstract" = abstract only. "Secondary" = as reported elsewhere. All in December 2026.

| Used for | Source | Read |
|---|---|---|
| ch1, 2 three stages, no guarantee, no payment, links | https://developers.google.com/search/docs/fundamentals/how-search-works | opened |
| ch2, 7, 8 starter guide: links, meta keywords, word count, domain words, headings, E-E-A-T, waiting | https://developers.google.com/search/docs/fundamentals/seo-starter-guide | opened |
| ch6, 7 BERT, RankBrain, neural matching, PageRank, freshness | https://developers.google.com/search/docs/appearance/ranking-systems-guide | opened |
| ch7 meaning, relevance, quality, usability, context; interaction data | https://www.google.com/intl/en_us/search/howsearchworks/how-search-works/ranking-results/ | opened |
| ch9 title links | https://developers.google.com/search/docs/appearance/title-link | opened |
| ch9 87 % | https://developers.google.com/search/blog/2021/09/more-info-about-titles | opened |
| ch10 AI features | https://developers.google.com/search/docs/appearance/ai-features | opened |
| ch2, 3 robots.txt, noindex | https://developers.google.com/search/docs/crawling-indexing/robots/intro and /block-indexing | opened |
| ch2 crawl budget; sitemaps; scripts | https://developers.google.com/search/docs/crawling-indexing/large-site-managing-crawl-budget, /sitemaps/overview, /javascript/javascript-seo-basics | opened |
| ch5, 7 spam policies | https://developers.google.com/search/docs/essentials/spam-policies | opened |
| ch3 site: operator | https://developers.google.com/search/docs/monitor-debug/search-operators/all-search-site | opened |
| ch2, 3, 7 Search Console statuses, inspection, position | https://support.google.com/webmasters/answer/7440203, /9012289, /7042828 | opened |
| ch2 IndexNow | https://www.indexnow.org/faq | opened |
| ch6 Brazil visa example | https://blog.google/products/search/search-language-understanding-bert/ | opened |
| ch10 Google's account | https://blog.google/products/search/ai-search-driving-more-queries-higher-quality-clicks/ (6 Aug 2025) | opened |
| ch2, 3, 6, 7 court: crawl frequency, page score, Navboost, 13 months, RankEmbed, PageRank as an input | US v. Google, D.D.C. 20-cv-3010: opinion 5 Aug 2024, ¶¶90–103, https://storage.courtlistener.com/recap/gov.uscourts.dcd.223205/gov.uscourts.dcd.223205.1033.0_2.pdf; remedies opinion 2 Sep 2025, Doc. 1436, printed pp. 137–144, 153–154, https://www.govinfo.gov/content/pkg/USCOURTS-dcd-1_20-cv-03010/pdf/USCOURTS-dcd-1_20-cv-03010-3.pdf | opened (those parts) |
| ch8 leak: 2,596 modules, 14,014 attributes, weights unknown | https://ipullrank.com/google-algo-leak | opened |
| ch8 Google's confirmation and warning; earlier denials about clicks | https://www.theverge.com/2024/5/29/24167407/google-search-algorithm-documents-leak-confirmation (statement by a named spokesperson) | opened |
| ch5, 7, 8 BM25-style ranking, Q*, distance from a known good source, dwell time in the click signal | Exhibits PXR0357 (call with P. Nayak, 31 Jan 2025) https://www.justice.gov/atr/media/1398866/dl and PXR0356 (call with H.-J. Kim, 18 Feb 2025) https://www.justice.gov/atr/media/1398871/dl; notes of calls, partly redacted | opened |
| ch8 E-E-A-T, second statement | https://developers.google.com/search/docs/fundamentals/creating-helpful-content | opened |
| ch8 date tests | https://www.searchpilot.com/resources/case-studies/adding-last-modified-dates-on-page (France negative at 95 %, Italy and Spain inconclusive); https://www.whitepress.pl/en/knowledge-base/1665/publication-date-update-exploring-freshness-algorithm-with-an-seo-experiment (32 against 32 pages) | opened |
| ch7 Bing | https://support.microsoft.com/en-us/bing/how-bing-delivers-search-results | opened |
| ch7 Baidu | https://ziyuan.baidu.com/college/courseinfo?id=144 pages 1 to 3, marked 2014-12-10 | opened |
| ch1 96.55 % | https://ahrefs.com/blog/search-traffic-study/ (2023) | opened |
| ch5 BM25 formula and usual k, b | Robertson and Zaragoza 2009, eq. 3.3, 3.15 and section 3.5, https://www.staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf (no "1 +"; the factor k + 1 is "a common variant" that leaves the order alone); "1 +", k = 1.2, b = 0.75: https://lucene.apache.org/core/9_9_0/core/org/apache/lucene/search/similarities/BM25Similarity.html | opened |
| ch6 BM25 as a baseline | Thakur et al. 2021 (BEIR), https://arxiv.org/abs/2104.08663 | abstract |
| ch9 cascade model | Craswell et al. 2008, WSDM, https://dblp.org/rec/conf/wsdm/CraswellZTR08.html | abstract, through search results |
| ch9 swapped results, 10 and 7 of 36 | Joachims et al. 2005, "Accurately Interpreting Clickthrough Data as Implicit Feedback", SIGIR, Table 3 (Phase II: 16 usable participants, 5 in the swapped condition; the 34 of Phase I saw nothing swapped), https://www.sigir.org/wp-content/uploads/2017/06/p003.pdf | opened |
| ch9 title words, 58.8 / 48.5 % | Clarke et al. 2007, SIGIR, https://dmice.ohsu.edu/bedricks/courses/cs635_spring_2017/pdf/clarke_2007.pdf | opened |
| ch9 curve | https://www.sistrix.com/blog/why-almost-everything-you-knew-about-google-ctr-is-no-longer-valid/ (14 Jul 2020) | opened; the ten values are printed as labels on its chart, all checked |
| ch9 curve; question titles | https://backlinko.com/google-ctr-stats | opened; the ten values are printed as labels on its chart (file dated 2022/08), all checked; first published 27 Aug 2019; device and period not stated |
| ch9, 10 curves | https://firstpagesage.com/reports/google-click-through-rates-ctrs-by-ranking-position/ updated 22 Sep 2026 | opened (table) |
| ch9 medians | https://seranking.com/blog/google-organic-ctr-benchmarks/ May–Aug 2026 | opened |
| ch9 61.6 % of 80,959 titles | https://zyppy.com/seo/google-title-rewrites/ 2022 | opened |
| ch10 8 / 15 / 1 %, 18 % | https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/ 22 Jul 2025 | opened |
| ch10 39.8 %, 41 %, 1,065 people, 8 % of clicks | Agarwal and Sen 2026: authors' article https://www.promarket.org/2026/08/17/how-to-preserve-the-online-information-ecosystem-in-the-presence-of-google-ai-overviews/ ; https://ppc.land/researchers-find-google-ai-overviews-cut-publisher-clicks-39-8/ | paper of 17 June 2026 opened and read (https://stackcyber.com/files/google-ai-overview-click-reduction.pdf): three arms, 396 against 374 people, 0.62 against 0.37 clicks, 41 %, 18.5 % over all searches, effect only at the top position; the 8 % is in the ProMarket article, not found in the paper |
| ch10 5.45 and 4.82 % | Khosravi and Yoganarasimhan, version 7 of 25 Oct 2026, https://arxiv.org/abs/2602.18455; data Dec 2023 to Dec 2024 | abstract and introduction |
| ch10 share of searches with an AI answer | First Page Sage (81.6 %); https://seranking.com/blog/google-organic-ctr-benchmarks/ (84.16 % of tracked queries, Sept 2026); Similarweb 43 % through https://techcrunch.com/2026/07/27/googles-ai-search-is-rapidly-becoming-the-default-new-data-shows/ ; seoClarity 62 % through https://seroundtable.com/over-80-of-google-searches-have-ai-overviews-42372.html | opened; Similarweb and seoClarity secondary |
| ch10 optimising for AI answers | Martinez 2026, https://arxiv.org/abs/2607.14035 | abstract and first pages |
| ch10 68.01 / 60.45 % | https://sparktoro.com/blog/in-2026-less-than-one-third-of-google-searches-still-send-a-click/ 8 Jun 2026 | opened |

SparkToro's 2024 figure comes from Datos and its 2026 figure from Similarweb; the page says so. "I found no public experiment" (ch3) and "no published number of seconds" (ch8) are the result of a few searches, not a systematic review, and the page words them that way. The remedies opinion redacts one figure about the share of click data; the page does not mention it.

## Tests
tests/models.cjs: BM25 against literals worked by hand; LSA against a second algorithm (power iteration on the page-by-page matrix); discovery days against simulation; click rates pinned to the published tables, Backlinko's top three against its stated 54.4 %; copy, corpus and registry hygiene. tests/browser.cjs: both languages at 1280, 390 and 320 px, and reduced motion.

## Proposed edges (from > to : type, chapter)
- pagerank > how-search-engines-rank-pages#bm25-term-weighting : combines with (ch7)
- inverted-index > bm25-term-weighting : prerequisite (ch4, 5)
- bm25-term-weighting > semantic-search : contrast (ch6)
- embeddings > semantic-search : prerequisite (ch6)
- why-a-few-words-do-most-of-the-work > bm25-term-weighting : explains (ch5)
- hashing > inverted-index : used by (ch4)
- how-chromium-renders-a-web-page > web-crawling-indexing : used by (ch2)
- numbers-lie > click-position-bias : caution (ch7, 9)
- what-a-frontier-model-takes > ai-search-answers-frontier : used by (ch10)

## Existing pages that should link here
- pagerank: where links sit among the other steps (#ch7)
- embeddings: matching by meaning against matching by words (#ch6)
- why-a-few-words-do-most-of-the-work: why rare words weigh more (#ch5)
- how-chromium-renders-a-web-page: a crawler renders pages too (#ch2)
- why-a-few-firms-win: AI answers and the two sides of a platform (#ch10)

## For the registrar
- The live concept `pagerank` owns the aliases "search engine", "how does google search work", "google search", 搜索引擎, 搜索引擎是怎么排名的 and 谷歌搜索. The reviewer recommends moving all six to `search-visibility-chain` (#ch1) in the same registration, and leaving "page rank" and 网页排名 with `pagerank`. They stay out of REGISTRY.json until then, because the test requires free aliases.
- figures/dg-*.html are written by tools/diagrams.cjs; app.js, corpus.*.js and models.js are by hand.

Status 2026-12-23 (writer): written in both languages, built, checked, not registered.

Status 2026-12-23 (reviewer): READY. The sources behind the page's claims were opened again. Exceptions: the cascade-model paper (abstract only), Similarweb and seoClarity (through press reports), and two papers read only in part (see the table). Main corrections: BM25 variant and its source; trial exhibits separated from findings; SE Ranking's own explanation of its desktop figure; sources and range for the share of searches with an AI answer; the experiment read in full; Bing and Baidu compared; empty query, common words, full-width text and input methods in the search lab. No human expert has reviewed it.
Verified-By: a separate Claude Code session (claude-opus-5-6, thinking: thinking unavailable): primary sources, independent recomputation of BM25 and LSA, both languages at 1280, 390 and 320 px
