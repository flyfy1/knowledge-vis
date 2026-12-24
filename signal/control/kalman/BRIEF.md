# BRIEF: kalman

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. Owner's decision of 2026-12-23. There was no BRIEF.md at this address; the earlier lesson is in git history before this commit.

The edition written on 2026-11-09 is the better lesson (the gain follows from one demand, the error is shown rising and falling, the filter's own error is tested, a sensor drops out), so its text, figures and model are now the page.
Kept from the earlier lesson: the comparison with a moving average and the equality with exponential smoothing once the gain has settled (#step4, now a table), and Bayes, control and applications (in the questions). Dropped: the scene with a sudden jump and its three presets.
New: a definition, 10.0 m against 11.2 m worked out, four steps by hand, how to choose Q and R, questions.
Anchors: 0 blend, 1 repeated measurement, 2 predict and update, 3 tuning, 4 averaging, 5 velocity from position, 6 summary and equations, 7 dropout, 8 questions. Shown in the order 0, 1, 2, 4, 3, 5, 7, 8, 6. Ids in app.js keep the numbers of the old edition.
Sources opened: Washburn, A Short Introduction to Kalman Filters, Naval Postgraduate School (constant gain is exponential smoothing); Wikipedia, Kalman filter (uses, Apollo, conditions for the optimum). Both tables are recomputed from the model in tests/core.cjs.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| Raw readings, moving average and Kalman through a jump, with a window slider | restored in step 4 |
| Tuning through a sudden change | the same lab: expected change per reading, readings needed to catch up |
| Wrong motion model: a cart turns round | the same lab, second case, two-state filter |
| Riccati equation; what P does and does not say; particle filters | restored in step 2 and in the question on motion that is not linear |
| Opening example used sigma and P before they were explained | rewritten in plain numbers |
| The first lab asked for the number the example had just given | asks whether any weight beats K |
