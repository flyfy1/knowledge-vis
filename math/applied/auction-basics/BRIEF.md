# BRIEF · auctions 拍卖 · 报价与真话

category `math`, stage `senior`. Built-By: Claude Sonnet 5.5 (via Mini Claude Code, batch r1); template: mean-median-mode skeleton (shared r1 generator); Verified-By: self-probe only, no independent review. Visible identifier: bilingual footer credit (provenance spec has no rule for Claude editions; uncertainty noted).
Dedup: mechanism-auction teaches two bidders, first vs second price outcomes and winner utility. This page adds bid shading as an optimisation, the dominance check over all rival bids, revenue equivalence by simulation, English/Dutch formats and the winner's curse (<50% overlap); the existing mechanism-auction page has no #stepN anchors (ids s0..s3), so no deep link is made to it; it is named here and in the fragment note instead.

## Steps
**0 First price.** Knows: value vs bid. Question: what bid is best when you pay your bid? Inputs v, b; seek (v−b)·b/50 and best b = v/2. Controls: sliders move the point; the green dot is the optimum. Holds: rival bid uniform on [0,50], risk-neutral.
**1 Second price.** Knows: step 0. Question: can lying help when you pay the rival's bid? Inputs v, b, r; seek payoffs and max gain over truth ≤ 0 across all r. Controls: sliders; red band between b and v marks where outcomes differ. Holds: one rival, ties lose.
**2 Revenue.** Knows: both rules. Question: who collects more on average? Input n; seek running averages vs 100(n−1)/(n+1). Controls: Run rounds, Pause, Reset; changing n resets. Holds: uniform values, equilibrium bidding, seeded draws.
**3 English.** Knows: second price. Question: where does a rising clock stop? Inputs: draw; seek second-highest value. Controls: Raise +5, Auto, New values, Reset. Holds: five bidders, continuous clock.
**4 Four formats.** Knows: all formats. Question: what does each collect on the same values and on average? Controls: New values, Add 50 draws, Reset. Holds: equilibrium behaviour; Dutch=first and English=second by construction.
**5 Winner's curse.** Knows: shading. Question: why do highest estimates lose? Inputs n, σ, shade s; seek mean profit s − σ(n−1)/(n+1) vs 4000-draw simulation. Controls: sliders. Holds: signal V+ε, ε uniform on [−σ,σ], independent of V. Links: probability-distribution#step1, game-theory#step1, montecarlo#step0.

## First-appearance terms
Private value, bid, first-price, bid shading (0); second-price/Vickrey, dominant strategy (1); revenue equivalence (2); English auction (3); Dutch auction (4); common value, winner's curse (5).

## Simulation vs reality
Single item, independent uniform values, symmetric risk-neutral bidders; no budgets, collusion, reserves or risk aversion; Dutch/English results follow from the theory rather than a simulated clock with strategic bidders; winner's-curse noise is uniform and the mean uses a fixed seed.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. The edition written on 2026-11-09 is the better lesson (bids tested against every rival bid, both clocks, seeded runs next to the formula), so its text, figures and model are now the page. Everything above this section describes the earlier lesson, by Claude Sonnet.

Kept from the earlier lesson: the four formats side by side, now a table with one worked set of five values (75 against 72). Dropped: its separate step for the English clock (the Dutch and English clocks share one figure) and the first step of the new text (a rival's bid that is known), which the payoff table replaces.
New: Vickrey first, because that is what people search; a payoff table for a value of 60; eBay, Google Ad Manager and the New Zealand spectrum sale; questions.
Anchors: 0 first price, 1 second price, 2 revenue, 3 clocks, 4 four types, 5 winner's curse, 6 summary, 7 questions. Shown in the order 1, 4, 0, 2, 3, 5, 7, 6 without step numbers. Ids in app.js keep the numbers of the old edition.
Sources opened: McAfee, Introduction to Economic Analysis 20.4 (dominant strategy, New Zealand 110 against 11 million), eBay help on automatic bidding, Google's 2019 post on first-price auctions. Not opened: a source for the reasons why Vickrey auctions are rare; the page gives the usual textbook arguments.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| First price with a known rival bid | restored at the start of #step0, with the best reply in the readout (the earlier note that the payoff table replaces it was wrong: that table is second-price) |
| Why half the value is still best when the rival also shades | restored after the lab |
| Quiz used the numbers of the table above it | now value 40, bid 65 |
| Equilibrium bid used before it is explained | reworded, with a link; the word is explained where it first stands |
| Same sentence in the opening and in the lab text | second copy cut |
