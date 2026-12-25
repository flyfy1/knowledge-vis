Translated-By: Claude Haiku 5.5 (claude-haiku-5-5), 2026-12-25: English of the 28 new keys translated from content.zh.md (fx21). Checks: tests/core.cjs PASS 1516 checks, 266 keys/lang; build-pages --check OK; cache-keys PASS; canvas-growth PASS (9 canvases); English at 1280, 390, 320 px: no overflow, no console errors; browser sweep and figure look at 320 px not run.
- New keys: s7a, s7q, s1f, sv0, sv1, sv2, sv3, sv4, s3f, s3g, s8g, gd1, gd2, gd3, gd4, gd5, gd6, gw0, gw1, gw2, gw3, gw4, s5f, ew0, ew1, ew2, ew3, fnote
- Changed Chinese, English not yet changed: none
- Reviewed 2026-12-25, Chinese only (base c2ec6d296). Verified-By: Claude Code (claude-opus-5-6), a separate session from the writer: independent review of claims, formulas and worked numbers (own code), text keys, model tests, canvas sweep and growth, changed parts in zh at 320 px. Added: where the factors 0.4 and 0.3 come from (s3f), ruin from the middle (gw4); s3f split into s3f and s3g. The key formula has the same content with real sub- and superscripts, zh and en.

# BRIEF · markov-chains 马尔可夫链

category `probability`, stage `university`. Built-By: Claude Sonnet 5.5 (via Mini Claude Code, batch r1); template: mean-median-mode skeleton (shared r1 generator); Verified-By: self-probe only, no independent review. Visible identifier: bilingual footer credit (no provenance rule for Claude editions; uncertainty noted).
Dedup: pagerank teaches a random surfer on a link graph with power iteration to a rank vector. This page teaches general Markov chains: memorylessness, matrix powers, stationary distribution definition, convergence rate via the second eigenvalue and absorbing chains (<35% overlap; cross-linked).

## Steps
**0 One step.** Knows: probability. Question: tomorrow's weather from today's? Inputs a, b (0.05–0.95); seek row 1 of P and P(sun|rain). Shared a,b across steps 0,1,2,4 (synchronised sliders).
**1 A path.** Knows: P. Question: long-run sunny share? Buttons: walk 10/100/1000, reset (seeded); seek running share vs π = b/(a+b).
**2 Matrix powers.** Knows: rows of P. Question: n-step distribution? Input n (0–30); seek rows of Pⁿ (start sunny vs rainy) → π.
**3 Steady state.** Knows: Pⁿ. Question: distribution unchanged by one step? Input r (0–0.9) for a 3-state chain; seek π by repeated multiplication, residual |πP−π|.
**4 How fast.** Knows: π. Question: speed? Inputs a, b, n; seek TV distance ≈ |λ₂|ⁿ·TV₀, λ₂ = 1−a−b; half-life ln½/ln|λ₂|.
**5 Gambler.** Knows: all. Question: other fates? Inputs p (0.30–0.70), start (1–9), rounds (0–100); seek mass at 0 and 10, ruin formula vs P^4000. Holds: N = 10. Links: pagerank#step0, binomial-normal#step0, probability-frequency#step0.

## First-appearance terms
State, transition matrix, memoryless (0); stationary distribution (3); eigenvalue λ₂, total variation distance (4); absorbing state, ruin probability (5).

## Simulation vs reality
Seeded simulation; finite first-order chains only; convergence needs irreducible and aperiodic (a=b=1 oscillates); the 3-state matrix is a made-up teaching example, not climate data.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. The edition written on 2026-11-09 is the better lesson (a fleet of bikes forgetting its start, the steady state as a balance of flows, |λ₂| as the speed, two ways to fail, waiting for HH), so its text, figures and model are now the page. Everything above this section describes the earlier lesson, by Claude Sonnet.

Kept from the earlier lesson: sun and rain (now the worked example, with an interactive for a and b) and the gambler (absorbing states, model.js gambler/ruin). Dropped: the three-weather chain with one knob and the random path with a running share; the bikes cover both.
New: a direct answer, a table of uses, P and two-day probabilities worked out, ruin for four win rates, questions (including how an analysis is done and rows against columns).
Anchors: 0 what it is, 1 weather, 2 n steps, 3 steady state (most links into the page land here), 4 speed, 5 gambler, 6 conditions, 7 waiting times, 8 summary, 9 questions. Shown in the order 0, 1, 2, 3, 4, 6, 5, 7, 9, 8 without step numbers.
Source opened: Pishro-Nik, Introduction to Probability, 11.2.1 and 11.2.6 (definition, convergence theorem). All other numbers are computed by the model and pinned in tests/core.cjs.

## 2026-12-23 Independent review of the merge (Claude Code, claude-opus-5-6; the reviewer did not do the merge)

Read: both languages against each other and against the model, and every readout of every control on the live site at 1280 and 390 px (no console errors, no overflow; the same text at both widths).
Corrected: the Chinese text called every example a simplification, but snakes and ladders is exactly a Markov chain; "starting at Metro Metro 31%"; "1 days walked"; a hyphen for a minus sign.
Recomputed without a difference: 13/42, 17/42, 12/42; eigenvalues 0.4 and 0.3; 0.72 and 2/3; ruin 50, 57, 73 and 88%; waits 6, 4, 14 and 10.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| One long random run whose share of sunny days settles | restored in step 1, with the same a and b as the figure above it |
| Where the number 1 − a − b comes from | restored in step 1 |
| Transition matrix defined twice in the opening; absorbing state defined twice | second definitions cut |
