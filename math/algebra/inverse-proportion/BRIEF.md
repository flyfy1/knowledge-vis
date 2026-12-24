# BRIEF：反比例函数（inverse-proportion）· 初中数学
- category `math`，stage `junior`（已注册）。Built-By: Claude Sonnet 5.5 via Mini Claude Code（self-check，无独立评审）。模板页 cell-structure；共用生成脚本。可见标识：页脚双语署名（provenance 规范对 Claude 版无明确要求，记录不确定性）。
- 核心：乘积不变（x·y=k）；一个扩大 m 倍另一个缩小为 1/m；图像是不碰坐标轴的双曲线；与正比例的判别：比值 vs 乘积。

## 步骤（五必填项）
0. 面积不变。问题：面积 12 固定，长变长宽怎么变？输入长 L；观察：长方形形状随 L 变化、方格线，读数 L×W=12；适用：面积固定。
1. 此消彼长。问题：长扩大 m 倍宽怎样？输入 m（1–6）；观察：橙条变长、青条变短，乘积恒 12。
2. 双曲线。问题：图像形状？输入 k、x；观察：点沿曲线移动、阴影长方形面积恒 k；y>10 时点在图外并提示；适用：k>0、x>0 支。
3. 对比正比例。问题：怎样一眼区分？输入 x；观察：四组柱子（正比例的比值平、乘积涨；反比例的乘积平、比值降），所选 x 橙色。
4. 现实里的反比例。问题：哪些现实量？输入情景（路程 120 km / 工程 60 人·天）与数值；观察：曲线上的点与读数 v×t；页内如实说明堵车、协调使真实情形不严格反比。
5. 终章。问题：已知一点求另一点；输入答案、检查、换一题；反馈与真值一致（|差|<0.01）；深链 area-model#step1、linear-functions#step0、parabola#step0（均已核对存在）。

## 新术语首现表
面积（步 0）；扩大 m 倍（步 1）；反比例函数 y=k/x（步 2 定义）；比值、乘积（步 3 定义）；总量（步 4）。

## 模拟设定 / 模型失配
只画 k>0、x>0 的一支；现实情景是总量固定的理想化；图的范围固定（x≤10 或 120）。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Search Console, 2026-12-10 to 12-22: 125 impressions over 47 "proportion" queries, average position 19.8.
The title, description and first heading now say "inversely proportional" with the symbol and formula; step 0 has a definition and a table against direct proportion; step 6 has two examples and three questions.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6)

Examples recomputed, all right. Corrected: in step 4 the worker slider went down to 5 while the drawing and the readout stopped at 10; the slider now starts at 10. One garbled Chinese sentence in step 2.

## 2026-12-23 merged with the Claude Code edition (Claude Code, claude-opus-5-6)

Owner's decision: one edition per topic. Moved: the graph of y = k/x for any sign of k and x, with its quadrants and the gap at x = 0, now the second half of step 2 (this page only drew k > 0, x > 0). As text: why the curve never reaches the axis, and a graph made of separate points (steps 3 and 5 there), in the Q&A.
Not borrowed: the pinned rectangle and the stretching step (steps 0 and 1 here), the four-situation sorter (step 3 here plus the first question of the Q&A).

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)

Recomputed: 0.6, 0.06, 0.0006, 120/7, quadrants for both signs, the empty case k = 0. Corrected: the readout wrote "= 1.43" for −10 ÷ (−7); rounded quotients now use ≈, and negative numbers a real minus sign.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| Sort four situations, two of them neither | restored in step 3; the reader decides before the bars appear |
| Zoom out along the axis | restored in step 2, with the height above the axis in pixels |
| Sharing money: dots instead of a curve | restored as a third situation in step 4 |
| First question answered by the example above it | other numbers |
| The model note said only x > 0 is used; "hyperbola" in the first table | corrected |
