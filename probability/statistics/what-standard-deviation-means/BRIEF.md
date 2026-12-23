# what-standard-deviation-means

**S1 · `probability/statistics/what-standard-deviation-means/` · 标准差和方差的区别：数据散得有多开 / Standard Deviation vs Variance: What Spread Really Tells You** · Fifth slot, wave 7

Q: 平均数一样的两组数，差别在哪？

Differs: `mean-median-mode` owns the averages. `central-limit-theorem` owns why averages turn bell-shaped and the σ/√n law. `statistical-inference` owns intervals and p-values. `probability-distribution` keeps the variance of a random variable. `binomial-normal` owns the bell curve. `random-walks#ch2` owns √t. This page owns the spread of a list of numbers you hold: how to work it out, how to read it, when not to trust it. The others are linked, not retaught.

Ch: 1 标准差是什么意思？ · 2 标准差怎么算？一步一步来 · 3 为什么要平方？ · 4 标准差和方差有什么区别？ · 5 为什么要除以 n−1？ · 6 68–95–99.7 法则什么时候不成立？ · 7 z 分数：两门考试 · 8 标准差和标准误有什么区别？ · 9 两份误差合在一起有多大？ · 10 有异常值的时候 · 11 怎样报告才算诚实？

Labs (6):
1. ch2, `parse` and `stats`: the reader's own numbers (up to 5,000, sizes up to 10¹⁰⁰), every step written out, sample or whole group. “1,234 5,678” is split at the commas and the page says so. Empty, single, equal, wrong, full-width and very long input each get their own message. Used again in ch10 (one typing error).
2. ch3, `centre`: the total of squares and the total of plain distances around a point the reader drags. The mean minimises one and the median the other. Ch5 starts from this result.
3. ch5, `draws`: repeated samples from a box of known variance; running averages for ÷ n and ÷ (n − 1). Two boxes, n from 2 to 12.
4. ch6, `share`: the exact share within k standard deviations for bell, flat, exponential, t with 3 degrees of freedom and Chebyshev's worst case, and the counted share of Michelson's 100 measurements.
5. ch8, `people`: a normal town of commuters; the SD stays and the SE shrinks as n goes from 10 to 2,000. The first group's seed was picked so that its SD is typical (7.65 to 8.35, tested) at every size, and the page says so; “Ask another group” draws ordinary ones.
6. ch9, `combine`: two spreads and a correlation as a triangle; sum or difference.

Links: `mean-median-mode` (opening) · `how-a-cpu-does-math#ch5` (ch2) · `probability-distribution#step2` (ch4) · `binomial-normal#step3`, `random-walks#ch5`, `central-limit-theorem#step4`, `why-probability-fools-us#ch8` (ch6) · `what-tests-measure#ch1` (ch7) · `central-limit-theorem#step3`, `statistical-inference#step1`, `how-science-decides#ch8`, `hypothesis-testing` (ch8) · `random-walks#ch2`, `what-volatility-is#ch1`, `regression-correlation` (ch9) · `numbers-lie#c8` (ch10) · `central-limit-theorem`, `statistical-inference`, `risk-return#step1` (ch11).

Diagrams (8, all to scale except the table): bus waits; shift and stretch; all four samples from {0, 2}; the rule; two exams; three error bars; a specification and two machines; an outlier against two rulers.

New: `+calculate-standard-deviation`, `+bessel-correction`, `+empirical-rule-chebyshev`, `+sd-vs-standard-error`, `+independent-errors-in-quadrature`, `+robust-spread-mad`. No frontier concept: this is settled textbook material, and a frontier chapter would have been padding.

**Owner of `variance`.** Proposal in REGISTRY.json, `conceptMoves`: the core atlas node `variance` keeps its id and aliases, and its primary lesson changes from `central-limit-theorem#step3` to this page's `#ch4`; `central-limit-theorem` stays attached as a second lesson. It is not in `concepts` because `atlas-import-registry.cjs` refuses an id that `core.json` already has: the registrar edits `atlas/graph/core.json` and `aliases.json` by hand (exact steps under "For the registrar"). `confidence-interval` keeps "standard error" and "z-score", and `random-walk-sqrt-t` keeps "variances add".

Search: zh 标准差, 标准差怎么算, 方差和标准差的区别, 标准差和标准误的区别, 为什么除以 n-1. en standard deviation, how to calculate standard deviation, variance vs standard deviation, why n-1, 68-95-99.7 rule, standard deviation vs standard error.

## Sources

All opened on 2026-12-24 through a page reader that answers questions about the page. T = the relevant text, A = abstract only, S = second-hand.

| Claim | Source (place, year) | Read |
|---|---|---|
| Pearson uses "standard deviations" in print in 1893 ("a term used in the memoir") | Proc. R. Soc. 54, p. 329 on, 1893, https://archive.org/details/philtrans05650158 | T (scan text) |
| Pearson 1894 equates it with Gauss's "Mean Error" | Phil. Trans. R. Soc. A 185, 1894, https://archive.org/details/philtrans02543681 | T (scan text) |
| The idea was "nearly a century old" | MacTutor, Earliest Known Uses, https://mathshistory.st-andrews.ac.uk/Miller/mathword/s/ | S, and the page says so |
| "Variance", because the squares of independent causes add; percentages of the total | Fisher 1918, Trans. R. Soc. Edinburgh 52, p. 399, https://zenodo.org/records/1428666 | T, the opening pages |
| Gauss: the square is partly arbitrary and the simplest choice; Laplace no less arbitrary | Theoria combinationis, Göttingen 1821–1823, arts. 6–7, English at https://en.wikisource.org/wiki/Translation:Theoria_combinationis_observationum_erroribus_minimis_obnoxiae | T |
| Gauss divides by observations minus unknowns, and says the ordinary practice makes the error too small | same translation, arts. 37 and 38 (a page reader cuts the text off before them; the raw page has them) | T, in English |
| Bienaymé first, 1853; Chebyshev 1867 by "a more difficult means", credited him in 1874 | Dictionary of Scientific Biography, Bienaymé, https://mathshistory.st-andrews.ac.uk/DSB/Bienayme.pdf | T of the entry; S for both proofs. The bound itself is tested |
| Michelson's 100 values, mean, SD, lag-1 autocorrelation .535 | NIST StRD Michelso (Dorsey 1944), Gaithersburg, https://www.itl.nist.gov/div898/strd/univ/data/Michelso.dat | T, all values |
| Air, 5 June to 2 July 1879, five sets of 20, accepted value 734.5 (+299,000) | R documentation, MASS::michelson (Stigler 1977, Weekes 1986), https://www.rdocumentation.org/packages/MASS/versions/7.3-60/topics/michelson | T of the page; S for Stigler |
| Error bars must be named; SD describes, SE and CI infer | Cumming, Fidler, Vaux, J Cell Biol 2007, PMC2064100 (through the Europe PMC full text) | T, parts |
| 441 articles of 2012, three journals, 64% misuse, how misuse was defined | Wullschleger et al., PLoS ONE 2014, https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0110364 | T, parts |
| 473 respondents and error bars | Belia et al., Psychol Methods 2005, https://doi.org/10.1037/1082-989X.10.4.389, abstract at https://sci.utah.edu/~kpotter/Library/Papers/belia:2005:RMCI/index.html | A |
| Range, AAD, MAD, IQR; tails | NIST/SEMATECH handbook 1.3.5.6, https://www.itl.nist.gov/div898/handbook/eda/section3/eda356.htm | T |
| z at most (n − 1)/√n; modified z above 3.5 (Iglewicz and Hoaglin) | same, 1.3.5.17, https://www.itl.nist.gov/div898/handbook/eda/section3/eda35h.htm | T |
| ±3 SD 0.27%, ±4 SD 64 ppm, normality assumed | same, 6.1.6, https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm | T |
| 1,067 people, ±3; about ±6 for the lead; other errors | Pew Research Center, Washington 2016, https://www.pewresearch.org/short-reads/2016/09/08/understanding-the-margin-of-error-in-election-polls/ | T, parts |
| STDEV.S, STDEV.P, VAR.S, VAR.P | support.microsoft.com, the pages of STDEV.S, STDEV.P and VAR.S | T |
| STDEV, STDEVP, #DIV/0! under two values | Google Docs help, https://support.google.com/docs/answer/3094054 | T |

Left out because the source could not be opened: Altman and Bland 2005 (BMJ refused), Nagele 2003, and Goldstein and Taleb on mean absolute deviation.

Invented and labelled so: buses, phone hours, exams, the town, machine sizes, the 1% price. No personal data.

## For the registrar

Rehearsed on 2026-12-24 in a copy of reg-repo: import, atlas build, data-quality and build-registry pass, no conflicts, no suspended edges.

1. `atlas/graph/core.json`, node `variance`: `source` becomes `../probability/statistics/what-standard-deviation-means/#ch4`, and the node gets `"stage": "senior"` and the explicit `lessons` array in REGISTRY.json (`conceptMoves[0].coreJson`). Without the array the chapter is lost: `build-atlas-data.cjs` reads only `#stepN` from a source. Id, title, description and formula can stay; `conceptMoves` has new wording if wanted.
2. `atlas/graph/aliases.json`, `variance`: keep all six aliases and add `addAliases`.
3. Leave as they are: the edges `variance:gaussian`, `variance:montecarlo`, `variance:kalman`, `eigen:variance` and all lesson edges that touch `variance` (their sources stay on their own pages), and the `uncertainty` trail, whose station sends the reader to central-limit-theorem step 3 on purpose.
4. Links that send the reader to `central-limit-theorem#step3` for the *definition* of variance should go to `what-standard-deviation-means#ch4`: `how-much-risk-is-worth-taking` (background note, zh and en), `noise-into-pictures` ch2 (“方差” / "variance", zh and en) and `how-much-is-in-a-table` (prerequisites, zh and en; its `tests/models.cjs` lists the old link in `MUST`). Links there for the √n law (kalman, poisson-process, risk-pooling, inside-a-phone) stay.
5. `page.json` gets `path`, `category`, `subtopic`, `stage`, `tags`, `created` and `status: "live"`. `tests/models.cjs` accepts draft and live.

## Proposed edges

In REGISTRY.json `proposedEdges`. Reasons: calculate-standard-deviation > variance and > bessel-correction (ch2 works out the variance and offers both divisors) · variance > bessel-correction (ch5 corrects it) · variance and binomial-normal > empirical-rule-chebyshev (ch6) · variance > sd-vs-standard-error > confidence-interval (ch8) · variance > independent-errors-in-quadrature > random-walk-sqrt-t and mean-variance-efficient-frontier (ch9) · empirical-rule-chebyshev – fat-tails-levy-stable (ch6) · mean-vs-median-long-tail – robust-spread-mad (ch10) · cancellation-summation – variance (ch2).

## Pages that should link back

- `central-limit-theorem` tagline and step 1, where σ is introduced → `#ch1`; step 3 → `#ch8`
- `mean-median-mode` step 5 → `#ch1`
- `probability-distribution` step 2 → `#ch4`
- `statistical-inference` step 0 → `#ch8`
- `risk-return` step 1 → `#ch1`
- `what-tests-measure#ch1` (standard deviation 15) → `#ch7`

## Checks

Links go to pages missing from this clone's registry (`how-science-decides`, `why-probability-fools-us`, `what-tests-measure`), so the build runs in a copy of `reg-repo` and the outputs are copied back. `node scripts/build-pages.cjs <dir>`, then `--check`; `tests/models.cjs` (reads `site-registry.json` at the site root for id and alias collisions; run it against the current registry); `tests/browser.cjs` (own server, port 19029); canvas sweep.

Status 2026-12-24 (writer): written, built and checked in both languages; not registered; ready for review.

Status 2026-12-24 (reviewer): READY. History now rests on the originals (Pearson 1893 and 1894, Gauss 1823 in translation, Fisher 1918); ch5 explains why the correction is exactly 1; the condition "unrelated" stands wherever variances are added; the calculator keeps the digits of close or very large numbers and explains commas; lab 5 says that its first group was chosen. Not verified: Belia 2005 beyond the abstract; the value 299,734.5 beyond R's documentation.

Verified-By: claude-code (claude-opus-5-6, thinking unavailable), independent review of claims, sources, models, both languages and the built page; not the author
