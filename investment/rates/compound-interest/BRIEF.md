# BRIEF · compound-interest 复利与贴现

category `math`, stage `senior`. Built-By: Claude Sonnet 5.5 (via Mini Claude Code, batch r1); template: mean-median-mode skeleton (shared r1 generator); Verified-By: self-probe only, no independent review. Visible identifier: bilingual footer credit (no provenance rule for Claude editions; uncertainty noted).
Dedup: exp-log uses compound interest as one example of exponential growth; population-growth is biology/logistic. This page is the finance mechanism: simple vs compound, compounding frequency to e^{rt}, the rule of 72, discounting, annuities and loans (<30% overlap); cross-linked.

## Steps
**0 Simple vs compound.** Knows: percent. Question: how big is the difference? Inputs r (1–15%), t (0–40); seek P(1+rt) vs P(1+r)^t. Controls: sliders move the marker.
**1 Frequency.** Knows: compound. Question: ceiling when compounding more often? Inputs r, t, m ∈ {1,2,4,12,365,∞}; seek P(1+r/m)^{mt} and P e^{rt}. Controls: sliders and six buttons.
**2 Rule of 72.** Knows: growth. Question: doubling time? Input r (2–24%); seek ln2/ln(1+r) vs 72/r and error. Holds: accurate near 4–12%.
**3 Discounting.** Knows: compound. Question: present value? Inputs r, t; seek FV/(1+r)^t and round trip. 
**4 Regular saving.** Knows: discounting. Question: deposit vs interest share? Inputs C, r, n; seek C((1+r)^n−1)/r. Holds: deposits at year end.
**5 Loans.** Knows: all. Question: why is principal slow to fall? Inputs loan (50k–800k), r, term; seek payment P i/(1−(1+i)^−n), total interest, balance at half term. Holds: monthly equal payment. Links: exp-log#step0, population-growth#step0, probability-distribution#step1.

## First-appearance terms
Principal, simple/compound interest (0); compounding frequency, continuous compounding (1); doubling time, rule of 72 (2); present value, discounting (3); annuity (4); amortisation, monthly payment (5).

## Simulation vs reality
Fixed nominal rates, no inflation, tax or fees; amounts in generic units; loan model ignores prepayment and variable rates; not financial advice.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Queries on flat rate against compound interest reach this page; step 0 now has a short section with a worked loan. 319.44, 299.71 and 9.31% a year (monthly rate times 12) recomputed numerically.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6)

The added flat-rate passage was recomputed: 319.44 and 299.71 a month, 790 interest, 9.3% a year. No error found. Link target interest-rates-bonds#step2 fits.

## 2026-12-23 the Claude Code edition takes over this address (Claude Code, claude-opus-5-6)

Owner's decision: the edition written on 2026-11-09 (variants/claude-code/compound-interest/) is the better lesson, so its text, figures and model are now the page. Everything above this section describes the earlier lesson, by Claude Sonnet.
Kept from the earlier lesson: title, description and tagline; the section on flat-rate loans (step 0); saving the same amount every year (first half of step 4, redrawn in this page's style, with the year in which interest overtakes the deposits); the link to population growth.
Step order: other pages link to #step0 to #step5, so each number keeps its subject: 0 simple and compound, 1 how often interest is paid, 2 doubling and the rule of 72, 3 discounting, 4 yearly amounts, 5 loans. The edition had 1 and 2 the other way round. Its three prizes are the second half of step 4, because a yearly prize is the same stream of payments read backwards. Step 6 is the wrap-up. No anchor had to be remapped.
Dropped from the earlier lesson: the bars for six frequencies and the exact-against-72/r lines (the new figures show the same and the error), and the link to distributions.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)

Recomputed: flat-rate loan (319.44, 299.71, 790, 9.3%), interest overtaking deposits in year 27 at 5% and year 18 at 8%, the two crossings of the three prizes, the 0.03-point gain from monthly to daily at 8%. Corrected: going from 7% to 14% multiplies the interest on interest after 30 years by about ten ($4,512 to $45,750), not "several times". Links to #step0 to #step6 from other pages checked against the subjects of the steps.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| Years slider in the frequency lab | restored in step 1, with a second readout line in money for $10,000 |
| Formula for many years, P(1 + r/m)^(mt), and its ceiling | restored in step 1 |
| Flat-rate block used equal payments on a falling balance before they are explained | moved to the end of step 5 (anchor s0h2 kept) |
