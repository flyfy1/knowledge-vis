# BRIEF — 钱能买到多少快乐 / How Much Happiness Money Buys

Path: `psychology/emotion/what-makes-people-happy/` (**new subtopic `psychology/emotion`**). Stage: senior.
Plan: `specs/gap-directions-261210.md` P1. House style: `specs/child-development-series.md` §1. Template essay,
built by `node scripts/build-pages.cjs <dir>`. Written 2026-12-10 by Claude Code (claude-opus-5-5) under the
"output first, no deep research" rule: every source below is named from memory and **nothing was re-opened**.

## The one question

收入翻倍，人会快乐多少，能快乐多久？

## Chapters and models

| # | Chapter | Concept | Lab (model) | Diagram |
|---|---|---|---|---|
| 1 | 快乐的两种量法 | `life-evaluation-vs-experience` | — | dg-measures (schematic) |
| 2 | 收入和快乐：一条对数曲线 | `income-wellbeing-log` | lab1: L = 6 + 0.5·log₂(y/50k); raise gain, same-gain raise at 5×, linear/log axis toggle | — |
| 3 | 有没有封顶 | (same concept) | lab2: quantile model, bottom q_U level off above $100k; exact mean and "bad-day" share (reproduces both the 2010 plateau and the 2021 no-plateau) | dg-debate (schematic) |
| 4 | 伊斯特林悖论 | `easterlin-paradox-relative-income` | lab3: U = b·log₂y − g·b·log₂ȳ; within, over time, across countries (own-country vs world reference) | — |
| 5 | 适应：中奖者和事故幸存者 | `hedonic-adaptation` | lab4: reference point with time constant τ, permanent share ρ, loss weight λ; step up / down / yearly raises | dg-lottery (bars to scale) |
| 6 | 哪些事适应不了 | (same concept) | lab5: **reuses the ch5 model** in days: constant vs intermittent burden with the same mean | dg-events (schematic) |
| 7 | 和别人比 | (same concept as ch4) | none: **reuses g (ch4) and λ (ch5) by name** | dg-card (schematic) |
| 8 | 峰终规律 | `peak-end-rule` | lab6: piecewise-linear pain curve, tail of milder pain, total area vs w·(peak+end)/2 + (1−w)·mean | dg-cold (time to scale) |
| 9 | 哪些结论站住了 | not a concept (links `behavioural-replication-record`) | — | dg-ledger (wide), dg-pie |
| 10 | 前沿在哪 | `happiness-research-frontier` | — | — |
| 11 | 把钱和时间花在哪 | not a concept | — | — |

5 concepts + frontier. 6 labs, 8 diagrams. ch2's log model is reused in ch3 (income axis), ch4 (b) and ch6
(commute 40% → 0.24 steps). zh `content.zh.md` 29,242 characters (wc -m); en 12,960 words.

Changes from the brief: lab count 6 (brief named 4): the ch2 "raise" lab and the ch6 intermittent-burden lab were
added; ch7 has no lab of its own on purpose (it reuses ch4's g and ch5's λ).

## Registrar notes (convert at registration)

- **New subtopic `psychology/emotion`.** Add it to `KNOWLEDGE_SUBTOPICS` (psychology), e.g.
  `{ id: "emotion", zh: "情绪与幸福", en: "Emotion & Well-being" }`, and create the redirect stub
  `psychology/emotion/index.html` (copy `psychology/cognition/index.html` or let build-site-nav do it). The kicker
  already says 心理与认知 · 情绪与幸福 / Psychology · Emotion & Well-being.
- page.json at registration: add `category`, `subtopic`, `stage`, `status: live`, `path`, `tags` (from REGISTRY.json).
  English is a full edition (no `languages` stub).
- All `[[…]]` links point at live pages (checked by the build): exponents-logarithms#step2,
  how-we-know-what-causes-what#ch1, why-markets-go-mad#ch6, why-we-choose-badly#ch7, scarcity-moves#c2,
  numbers-lie#c8, regression-correlation#step1. No plain-text sibling mentions need converting. The sibling essays
  in `specs/gap-directions-261210.md` (P3 stress, P4 motivation) are not mentioned; when P3 is live, ch6's "每天都要
  重新经历的负担" could link to its chronic-stress chapter.
- Aliases checked against `atlas/data.js` (none taken; `tests/models.cjs` checks). Deliberately **not** taken:
  边际效用递减 / diminishing marginal utility (`marginal-thinking`), 卡尼曼, 参照点, 损失厌恶 (`prospect-theory-loss-aversion`),
  人均收入, 对数正态 (`mean-vs-median-long-tail`), 对数函数 (`exp-log`), 自我损耗 etc. (`behavioural-replication-record`).
- **Proposed edges** (for `atlas/graph/lessons/what-makes-people-happy.json`):
  - `exp-log>income-wellbeing-log:foundation`
  - `regression-correlation>income-wellbeing-log:foundation` (trend vs scatter)
  - `mean-vs-median-long-tail>income-wellbeing-log:connection` (log model: inequality lowers the average)
  - `marginal-thinking>income-wellbeing-log:connection`
  - `confounding-causal-diagram>income-wellbeing-log:connection`
  - `life-evaluation-vs-experience>income-wellbeing-log:foundation`
  - `income-wellbeing-log>easterlin-paradox-relative-income:foundation`
  - `prospect-theory-loss-aversion>hedonic-adaptation:connection` (reference point, λ)
  - `prospect-theory-loss-aversion>easterlin-paradox-relative-income:connection` (one-way comparison)
  - `steady-state-set-point>hedonic-adaptation:connection` (set point, loosely)
  - `hedonic-adaptation>easterlin-paradox-relative-income:connection`
  - `life-evaluation-vs-experience>peak-end-rule:connection` (experiencing vs remembering self)
  - `behavioural-replication-record>happiness-research-frontier:connection`
  - `income-wellbeing-log>happiness-research-frontier:application`

## Sources (from memory; none re-opened)

Measurement: Cantril 1965; Killingsworth & Gilbert, Science 2010 (mind wandering, "nearly half the time");
Kahneman, Krueger, Schkade, Schwarz & Stone, Science 2004 (DRM, ~900 Texas working women; commuting near the bottom);
Schwarz & Clore 1983; Lucas & Lawless 2013 (weather effect negligible, ~1 million respondents).
Income: Deaton, JEP 2008; Stevenson & Wolfers, Brookings 2008; De Neve & Oswald, PNAS 2012; Kahneman & Deaton,
PNAS 2010 (450,000+ Gallup responses, ~$75k); Killingsworth, PNAS 2021 (33,391 employed adults, 1.7 million
samples); Killingsworth, Kahneman & Mellers, PNAS 2023 (least happy ~20% level off near $100k, happiest accelerate).
Easterlin 1974; Easterlin et al., PNAS 2010; Easterlin et al., PNAS 2012 (China 1990–2010, U-shape).
Adaptation: Brickman & Campbell 1971; Brickman, Coates & Janoff-Bulman, JPSP 1978 (22 winners 4.00, 22 controls
3.82, 29 paralysed 2.96 on 0–5); Diener, Lucas & Scollon 2006; Lindqvist, Östling & Cesarini, REStud 2020;
Gilbert et al. 1998 (tenure); Schkade & Kahneman 1998 (California). Clark, Diener, Georgellis & Lucas, EJ 2008;
Lucas et al. 2004 (unemployment scar); Lucas 2007 (disability); Stutzer & Frey 2008 (commuting, ~40% more income
for about an hour longer commute). Comparison: Luttmer, QJE 2005; Card, Mas, Moretti & Saez, AER 2012;
Solnick & Hemenway 1998 (about half prefer $50k vs $25k over $100k vs $200k); Frank 1999.
Peak–end: Kahneman, Fredrickson, Schreiber & Redelmeier 1993 (60 s at 14°C vs +30 s at 15°C, ~70% chose long);
Redelmeier & Kahneman 1996; Redelmeier, Katz & Kahneman 2003 (RCT); Wirtz et al. 2003 (spring break).
Ledger: Lyubomirsky, Sheldon & Schkade 2005; Brown & Rohrer 2019/2020; Bartels 2015 (heritability ~a third);
Dunn, Aknin & Norton 2008 and the later registered replication; Strack 1988, Wagenmakers et al. 2016 (17 labs),
Coles et al. 2022 (Many Smiles); Fredrickson & Losada 2005, Brown, Sokal & Friedman 2013. Frontier: Haushofer &
Shapiro 2016; the US $1,000/month guaranteed-income RCT (results 2024); Bond & Lang, JPE 2019; Kaiser & Oswald,
PNAS 2022; World Happiness Report 2024 (US out of top 20, under-30s) and 2025 (Finland first).

## What a reviewer should check first (unsure)

1. Kahneman–Deaton details (yes/no items, 450,000 responses) and the 2023 split: "least happy ~20%" and "happiest
   accelerate above $100k" (ch3, ch10 e1). The model's q_U = 0.2 and k = $100k rest on these.
2. Brickman 1978 numbers (4.00 / 3.82 / 2.96; 22 / 22 / 29; prizes $50k–$1M; mundane pleasures lower) — dg-lottery
   is drawn from them.
3. Stutzer–Frey "about 40%" and what commute length it refers to (written softly as "about an hour longer").
4. Cold-pressor "~70% chose the long trial" (written as 多数人 / most, "around seven in ten by the original account").
5. Lindqvist et al. 2020: horizon 5–22 years, effect mainly on financial satisfaction, little on happiness/mental health.
6. Easterlin's China claim (consumption rose several-fold, life satisfaction U-shaped) and the Japan series
   ("several times" over late 1950s–late 1980s; question wording changes per Stevenson–Wolfers).
7. Luttmer: neighbours' effect "similar in size" to own income; area size wording.
8. Solnick–Hemenway "about half".
9. Ledger: Dunn's replication outcome ("still there but much smaller"), Lyubomirsky co-authors' later retraction of
   the pie reading, the American Psychologist correction of Fredrickson–Losada (written as the journal withdrew the
   modelling), Many Smiles result (posed smiles small positive; pen not).
10. Frontier: the US guaranteed-income RCT summary (first-year gains fading; described "according to reports");
    WHR 2024 under-30 claim; WHR 2025 Finland "first for several years running".
11. Weinstein-type noise studies are described only generically (no author named).

## Checks run (2026-12-10)

- `node scripts/build-pages.cjs psychology/emotion/what-makes-people-happy` and `--check`: OK (draft warning expected).
- `node psychology/emotion/what-makes-people-happy/tests/models.cjs`: 350/350.
- `NODE_PATH=~/fast/integ-life/integ-games/node_modules node psychology/emotion/what-makes-people-happy/tests/browser.cjs`
  (port 18922, chrome channel, third-party requests blocked): 46/46, zh 1280 + 390, en 1280.
- `node tests/google-analytics.cjs`: passed.

## Status 2026-12-10 (reviewer, Fable)

Read cold in both languages and checked against the reviewer's own knowledge (no sources re-opened). Verdict: sound;
the numbers that carry the argument check out (Kahneman–Deaton 2010, Killingsworth 2021, the 2023 split; Brickman
4.00 / 3.82 / 2.96 are present-happiness scores on 0–5 and are framed correctly; cold water ~70%; Lindqvist 5–22 years;
Card; Solnick–Hemenway; Wagenmakers 17 labs; WHR 2024/2025). Edits, all in both `content.*.md`, no model number changed:

- Hero: the lottery and "country got richer, score did not move" hooks were stated as plain fact; now "one famous old
  study" / "some countries", with a pointer that both were later disputed (ch4, ch5).
- ch6 Stutzer–Frey: 40% is now "the commonly quoted conversion" for a one-hour one-way commute versus almost none.
- ch7 Luttmer: comparison areas average well over 100,000 people (was "tens of thousands to…").
- ch9: Many Smiles was about 19 countries and nearly 4,000 people, not "dozens of countries"; the pie retraction is by
  two of the three authors (Sheldon and Lyubomirsky); Fredrickson–Losada was withdrawn through a published correction.
- ch10 d2: the US trial is named (OpenResearch, 1,000 low-income recipients).
- ch11 q2: one hedged sentence on buying time (Whillans et al., PNAS 2017) plus its footer source; the chapter title
  promised "time" and had no time-for-money evidence.

Not changed / left: WHR 2026 edition not added (not sure of its details); "Finland first for several years running"
kept vague; the zh/en character and word counts above are now slightly higher. The task called this essay
"什么让人幸福 / What Makes People Happy" (the slug); the page title stays 钱能买到多少快乐 / How Much Happiness Money Buys.

Checks after the edits: build and `--check` OK (draft warning expected); `tests/models.cjs` 350/350;
`tests/browser.cjs` 46/46 (ESSAY_PORT=18942).

## Status 2026-12-10 (reviewer, Opus)

Second independent read (both languages, own knowledge, nothing re-opened). The Fable pass above was complete, with no
partial edits left. Re-checked Kahneman–Deaton (450k Gallup answers, ~$75k), Killingsworth 2021 (33k employed, 1.7M
reports), the 2023 split (least happy ~20% flat above $100k, happiest accelerate), Easterlin 1974 / Japan / China
and Stevenson–Wolfers, Brickman (0–5 present-happiness scores, 22/22/29), Clark et al. 2008, Lucas 2007, Stutzer–Frey,
Luttmer, Card et al., Solnick–Hemenway, cold water 14/15°C ~70%, pie and Brown–Rohrer / Sheldon–Lyubomirsky, Dunn,
Whillans 2017, OpenResearch 2024, WHR. All fine. Edits (both `content.*.md`, no model number changed):

- ch8: the 2003 colonoscopy trial's higher return rate is now marked as small and not statistically secure.
- ch10 c4: the Finland/WHR 2025 sentence was reworded (it read awkwardly in English; zh was tightened to match).

Checks: build and `--check` OK (draft warning expected); `tests/models.cjs` 350/350; `tests/browser.cjs` 46/46
(ESSAY_PORT=18942). Verdict: ready to register.
