# BRIEF — 怎么知道是 A 导致了 B / How Do We Know What Causes What?

- Built-By: Claude Code (claude-opus-5-5, thinking: unavailable); Chinese written by the builder. `content.en.md` is a structural copy of the Chinese with English front matter and hero title only (`"languages": {"en": "stub"}`); the Haiku translation pass is pending.
- Fact check: a Claude Code sub-agent (claude-sonnet, web search and fetch) checked the real-world figures listed under Sources on 2026-12-02; its notes are summarised below.
- Date: 2026-12-02. Template essay (`layout: essay`), unregistered draft (no `status` in page.json). Brief: specs/essay-briefs/TASK-graph-r3.md §4 C1.
- Review: pending (no independent review yet).

## The one question

两件事总是一起出现，怎么判断是一个引起了另一个，而不是别的东西同时引起了它们？ Every chapter answers part of it:
where correlation comes from and what to control (1), the clean answer, randomisation (2), three answers when you cannot
experiment (3–5), whether a correctly designed study is big enough and replicates (6), the frontier (7), and three
questions for reading any "study finds" headline (8).

Chapter ladder as briefed, unchanged in order. Ch8 (closing questions) added; it is not a concept (round-3 rule 1).

## Chapters and models

| Ch | Law (short) | Model | Reader controls | What they find |
|---|---|---|---|---|
| 1 `#ch1` 相关从哪里来 | correlation has four sources; what to control depends on the diagram | linear Gaussian SEM on Z, X, Y; Σ = (I−B)⁻¹(I−B)⁻ᵀ; partial slope = slope inside a thin Z slice; truth = do(X) | X–Y arrow (none / X→Y / Y→X), Z role (none / common cause / mediator / common effect), two strengths, "only compare people with similar Z" | confounding (0.5 slope, 0 effect), reverse causation (0.4), over-control of a mediator (1 → 0), collider bias (0 → −0.5) |
| 2 `#ch2` 随机分组 | a coin toss spreads measured and unmeasured differences; what is left is chance ∝ 1/√n | Y = 1·T + 2·H + e; self-selection T = 1[H + u > 0]; 200 seeded replications | self-select vs coin, n (20–2000), redraw | self-selection bias 2.26 that does not shrink with n; randomised SE √(20/n) |
| 3 `#ch3` 双重差分 | before-after plus control removes trend and level; needs parallel trends | two groups × five periods, exact means; DiD = τ + δ | trend gap δ, true effect τ | DiD bias equals the trend gap; the pre-period gap change (3δ) is the check |
| 4 `#ch4` 工具变量 | an instrument identifies the effect; a weak one is noisy and biased toward OLS | X = πZ + U + v, Y = 0.5X + U + e, n = 500, 400 seeded samples; medians/quantiles only (no finite IV mean) | instrument strength π (0.02–1) | F 63 → median 0.51; F ≈ 3 → 90% range −1.4…1.9, median 0.58; π = 0.02 → median ≈ OLS |
| 5 `#ch5` 断点回归 | compare people just either side; bandwidth trades bias for noise; manipulation breaks it | 2,000 scores U[20,100], y = 50 + 4x + k·x³ + 3·D + e; local linear each side; 200 seeded replications; closed-form bias −0.4·k·(h/20)³ | window h, curvature k, manipulation | h = 40 bias −3.2, h = 3 sd 1.04; manipulation: hole/bump in density, bias +1.7 |
| 6 `#ch6` 功效与可重复性 | small studies miss real effects and exaggerate the ones found | two-sided z test: power, PPV, type-M ratio, same-size replication rate (closed forms; Monte Carlo pinned in tests); 100-study grid | d, n per group, share true, α (0.05 / 0.005), run 100 | default power 21%, PPV 52%, exaggeration 2.2×, replication 12%; n = 300 → 96%, 83%, 1.03×, 80% |
| 7 `#ch7` 前沿 | staggered DiD, ML for heterogeneity, and what preregistration and replication projects show | diagram only (synthetic control) | — | — |
| 8 `#ch8` 收尾 | three questions | — | — | — |

Diagrams (7): dg-four (four sources), dg-coin (randomisation), dg-did (Card–Krueger, to scale, pinned), dg-iv (instrument
DAG), dg-rd (cut-off, schematic), dg-funnel (1,000 hypotheses, bars to scale, pinned), dg-synth (synthetic control,
schematic). Later chapters reuse earlier models by name: ch3 uses ch1's Z ("每种方法都在找不用测到 Z 的路"), ch4's
"能力" is ch1's unmeasured Z, ch6 reuses ch2's "chance shrinks with n", ch7 refers back to ch3 and ch4.

Limits are stated in each chapter's last paragraph.

## Concepts (REGISTRY.json) and registrar notes

Seven concepts, one per teaching chapter plus the frontier: `confounding-causal-diagram` (#ch1),
`randomised-controlled-trial` (#ch2), `difference-in-differences` (#ch3), `instrumental-variables` (#ch4),
`regression-discontinuity` (#ch5), `statistical-power-replication` (#ch6), `causal-inference-frontier` (#ch7).

Aliases checked on 2026-12-02 against `atlas/data.js`, `atlas/graph/aliases.json` and every page `REGISTRY.json`
(exact squash match; script in `.agent/graph-r3/c1-causal/aliases.cjs`). Two collisions found and removed from this
REGISTRY: "random assignment" (owned by `simpsons-paradox`) and "difference in differences" (owned by
`measuring-tariff-pass-through`).

**Alias moves for the registrar at registration** (not in this REGISTRY.json, per the brief):
- RCT, confounder, 混杂因素: from `simpsons-paradox` to `randomised-controlled-trial` / `confounding-causal-diagram` (相关不等于因果 stays on `simpsons-paradox`);
- 随机对照试验: from `vaccine-efficacy-relative-risk` to `randomised-controlled-trial`;
- 双重差分 and "difference in differences": from `measuring-tariff-pass-through` to `difference-in-differences`;
- "random assignment": decide whether it moves from `simpsons-paradox` to `randomised-controlled-trial`.

**Proposed edges** (for `atlas/graph/lessons/how-we-know-what-causes-what.json`):
- `simpsons-paradox>confounding-causal-diagram:foundation` (rule 5: the introduction keeps its node)
- `regression-correlation>confounding-causal-diagram:foundation`
- `survivorship-bias>confounding-causal-diagram:connection` (selection)
- `confounding-causal-diagram>randomised-controlled-trial:foundation`
- `small-sample-variability>randomised-controlled-trial:connection`
- `confidence-interval>randomised-controlled-trial:foundation`
- `randomised-controlled-trial>vaccine-efficacy-relative-risk:application`
- `randomised-controlled-trial>bandit-arms:connection`
- `confounding-causal-diagram>difference-in-differences:foundation`
- `regression-to-the-mean>difference-in-differences:connection`
- `difference-in-differences>monopsony-minimum-wage:application`
- `difference-in-differences>measuring-tariff-pass-through:application`
- `confounding-causal-diagram>instrumental-variables:foundation`
- `instrumental-variables>institutions-growth-evidence:application`
- `instrumental-variables>phillips-curve-slope-evidence:connection`
- `confounding-causal-diagram>regression-discontinuity:foundation`
- `regression-discontinuity>tax-frontier-2026:connection` (bunching)
- `hypothesis-testing>statistical-power-replication:foundation`
- `positive-predictive-value>statistical-power-replication:connection`
- `base-rate-neglect>statistical-power-replication:connection`
- `multiple-comparisons>statistical-power-replication:connection`
- `statistical-power-replication>benchmark-noise:connection`
- `goodharts-law>statistical-power-replication:connection`
- `difference-in-differences>causal-inference-frontier:application` (rule 2)
- `statistical-power-replication>causal-inference-frontier:application`
- `causal-inference-frontier>ai-labour-evidence-frontier:connection`
- `difference-in-differences>instrumental-variables:connection`, `instrumental-variables>regression-discontinuity:connection` (fuzzy RD is IV)

Links in the prose to live pages (all `[[…]]`, checked by the build): numbers-lie #c1 #c2 #c3 #c4 #c5 #c6 #c7 #c9,
how-vaccines-work #ch4, bandit-arms #step2, where-wages-come-from #ch2 #ch10, who-pays-a-tariff #ch8,
why-some-countries-got-rich #ch8, what-makes-prices-rise #ch3, where-taxes-fall #ch11, bayes-diagnostics #step3,
what-a-frontier-model-takes #ch7, bayes-updating #step0 (the `probability` prerequisite), and concepts
regression-correlation, hypothesis-testing, confidence-interval. Every must-link and prerequisite of the brief is present.

Note for the reviewer: the Brodeur (Nature 652, 2026) and SCORE (1 April 2026) figures and the Nobel wording rest on the
fact-check sub-agent's reading; the writer did not open those pages directly.

## Sources for real-world figures

Checked by the fact-check sub-agent on 2026-12-02 (publisher, NBER, Crossref, Europe PMC, arXiv and press pages):

- Card & Krueger 1994, AER 84(4): 772–793; NBER w4509 abstract: about 410 restaurants, NJ minimum wage $4.25 → $5.05 on 1 April 1992. Table 3 means NJ 20.44 → 21.03, PA 23.33 → 21.17 and the reported DiD 2.76 (SE 1.36) are **secondhand** (quoted in arXiv 2512.21176, citing p. 778); the AER table itself was not opened. The page computes 2.75 from the four means and says the paper reports 2.76.
- Neumark & Wascher 2000 AER 90(5): 1362–1396 and NBER w5224 (230 restaurants, payroll records, NJ relative decline); Card & Krueger 2000 AER 90(5): 1397–1420 and NBER w6386 (BLS ES-202 data, similar or slightly faster NJ growth). Conclusions from the working-paper abstracts.
- Open Science Collaboration 2015, Science 349(6251) aac4716: 100 studies, 97% → 36% significant, mean r 0.403 → 0.197 (the r values from full-text snippets).
- Camerer et al. 2016 Science 351(6280): 11/18 (61%), mean replicated effect 66% of original. Camerer et al. 2018 Nat Hum Behav 2: 637–644: 13/21 (62%), about 50%.
- Klein et al. 2018 Many Labs 2, AMPPS 1(4): 443–490: 15/28 (54%) significant in the original direction at p < .05; 125 samples, 36 countries.
- Protzko et al. 2023 Nat Hum Behav 8: 311–319 (online 9 Nov 2023); retracted 24 Sep 2024 (retraction note, PMC11493675). Headline: replication effect sizes 97% of original. The often-quoted "86%" was not found and is not used.
- Scheel, Schijen & Lakens 2021 AMPPS 4(2): 96% vs 44% (152 standard reports, 71 Registered Reports).
- Nobel 2019 and 2021 wording via AEA/NBER pages quoting the prize announcements (nobelprize.org returned 403 to the checker).
- Lee, McCrary, Moreira & Porter 2022 AER 112(10): 3260–3290: F > 104.7 (arXiv 2010.05058 text). Staiger & Stock 1997: the "F < 10" rule is conventionally attributed to them; the page says they "warned", not that they stated a formal rule.
- Bound, Jaeger & Baker 1995 JASA 90(430): 443–450: R² .0001–.0002; random quarter-of-birth dummies reproduce estimates close to OLS (abstract via snippet).
- Abadie, Diamond & Hainmueller 2010 JASA 105(490): 493–505: about 26 packs per capita lower by 2000.
- Wager & Athey 2018 JASA 113(523); Chernozhukov et al. 2018 Econometrics Journal 21(1); Goodman-Bacon 2021 J. Econometrics 225(2); Callaway & Sant'Anna 2021 J. Econometrics 225(2); de Chaisemartin & D'Haultfœuille 2020 AER 110(9) (negative weights from the abstract; the "already treated as controls" wording for Goodman-Bacon is from the working paper).
- Angrist & Lavy 1999 QJE 114(2) (Maimonides' rule, cap 40; effects for 4th and 5th graders, not 3rd); Thistlethwaite & Campbell 1960 J. Educ. Psych. 51(6).
- MRC 1948 BMJ 2(4582): 769–782 (trial design details not checked by the agent; "allocation by random numbers" is the standard account).
- Acemoglu, Johnson & Robinson 2001 AER 91(5); Albouy 2012 AER 102(6) (36 of 64 mortality figures borrowed: working-paper figure, not stated as a number on the page).
- Brodeur et al., Nature 652: 151–156 (2026), doi 10.1038/s41586-026-10251-x: 110 papers (79 econ, 31 polisci), > 85% computationally reproducible, 72% of significant estimates robust in direction and significance, median reproduced effect 99%; non-random sample.
- SCORE (Center for Open Science and partners), press release 1 April 2026 with a Nature collection: replicability 49% of 164 papers (mean r 0.10 vs 0.25); reproducibility 74% approximately / 54% precisely of 143; robustness 74% same conclusion of 100; papers from 2009–2018.
- Button et al. 2013 Nat Rev Neurosci 14(5): median power about 21% across 49 meta-analyses (**from search results; the paper itself was not opened**).
- Gelman & Carlin 2014 PPS 9(6): 641–651 (type S / type M).

From memory, not checked this round (citations are standard): Angrist & Krueger 1991 QJE 106(4); Imbens & Angrist 1994
Econometrica 62(2); McCrary 2008 J. Econometrics 142(2); Pearl, Causality (2000) and the back-door criterion (1990s);
Fisher's randomisation in the 1920s–30s at Rothamsted; Angrist & Pischke 2009; Hernán & Robins 2020.

## Checked / not checked

Checked: every prose number is a `{=…}` binding or a literal pinned in `tests/models.cjs` (closed forms for ch1, ch2
bias and SE, ch3, ch5 cubic bias, ch6 power/PPV; Monte Carlo cross-checks for the ch6 exaggeration and replication
rates; seeded medians and quantiles for ch4; the to-scale coordinates of dg-did and dg-funnel).

Not checked: the English (stub); canvas label overlap sweep (`tests/canvas-text-overlap.cjs --sweep`) not run; 320 px
and reduced-motion screenshots not inspected beyond the automated checks; no independent review.

## Status 2026-12-02 (writer)

Written from scratch: models.js, tests/models.cjs, content.zh.md (8 chapters, 6 labs, 7 diagrams), app.js, page.css,
figures/, page.json (no status, `languages.en = stub`), REGISTRY.json (7 concepts), bindings.cjs (69 bound numbers),
tests/browser.cjs (self-serving on port 18981). content.en.md is the Chinese with an English title and desc, waiting
for the Haiku translator; the hero `#` heading is already English so REGISTRY title.en matches. Next: translation
(`node scripts/build-pages.cjs --print-budgets <dir>` for the diagram label room), independent review, registration
with the alias moves and edges above. The brief's statement that this is "the first page in a new subtopic" is out of
date: `probability/inference` already exists with four pages (bayes-updating, bayes-diagnostics, hypothesis-testing,
statistical-inference), so no new subtopic is needed.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code (claude-opus-5-5), independent reviewer. Scope: models ch1–ch6 re-derived in
`.agent/graph-r3/c1-review/rederive.cjs`, which does not import models.js; sources; en against zh; English smoke test.

- Models: everything matches. Ch1: confounding 0.5 / 0, reverse 0.4, mediator 1 → 0, collider 0 → −0.5. Ch2: bias
  2.26, SE √(20/n). Ch3: DiD = τ + δ. Ch4: F 63, median 0.51, OLS 0.94; π = 0.02 median near OLS. Ch5: cubic bias
  −0.4k(h/20)³ = −3.2 at h = 40, sd 1.04 at h = 3, manipulation +1.7. Ch6: 21 / 52 / 2.2× / 12% and 96 / 83 / 80%;
  n80 = 175; Card–Krueger 2.75. Lee et al.: F > 104.7 for a true 5% test, checked against the arXiv 2010.05058
  abstract. Seeded-run noise compared with my larger runs:
  - ch4 π = 0.1 tails: −1.4…1.9 here, about −2.0…2.1 in my 3,000-rep run;
  - ch4 π = 0.02 median: 0.90 here, 0.99 mine;
  - ch5 h = 10 bias: −0.12 here, −0.04 mine (closed form −0.05);
  - ch5 h = 3 sd: 1.04 here, 0.93 mine.
  The prose reports its own seeded runs and no conclusion depends on these gaps, so they are left as they are.
- Fixes, in both languages: (1) dg-did caption: 2.76 against 2.75 is rounding of the four table means, not "full
  sample" (row 3 of Table 3 uses the same means); (2) Chernozhukov et al. in zh was 《计量经济学杂志》 (= Journal of
  Econometrics). It is now "The Econometrics Journal", matching the footer; (3) Protzko retraction: all authors agreed
  to the retraction because the paper wrongly said the whole study was preregistered, and they dispute the other
  concerns. It previously said "agreed to correct the description". (4) SCORE robustness: the 74% is a share of
  re-analyses (at least five analysts per paper), not 74 of the 100 papers. (5) In the English ch3 paragraph, "2.75 of
  the 3 would be trend" is corrected to "1 of the 2.75". (6) The provenanceNote and footer no longer say "not yet
  independently reviewed".
- Opened directly: the COS SCORE release (1 Apr 2026: 49% of 164, r 0.10 vs 0.25; 74%/54% of 143; 74% of analyses
  across 100 papers; 2009–2018), the Protzko retraction note (PMC11493675) and the Lee et al. arXiv abstract.
- Checked from search summaries only, not the primary text:
  - Brodeur et al., Nature 652 (2026): 110 = 79 + 31, > 85%, 72%, 99%, non-random;
  - Button 2013: 21% median, 49 meta-analyses. Nord et al. 2017 show a wide spread;
  - the 2021 Nobel wording;
  - Chernozhukov 2018, Econometrics Journal 21(1) C1–C68;
  - Card–Krueger Table 3. The AER PDF could not be text-extracted; secondary sources give the four means, and say that
    2.76 (1.36) is the all-observations row computed from them.
- Translation: line-by-line number and CJK comparison, every say.* string, and every paragraph with a bound number,
  read in zh and en; the rest only sampled.
- Checks: build --check OK; models 201/201; zh browser.cjs 24/24 (port 19005); English smoke at 390 and 1280 shows no
  errors, no overflow and no raw keys. The only CJK is the 中 language-switch button. GA test passed.
