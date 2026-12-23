# 统计推断 · build brief

四步双语切片：抽样分布、置信区间、假设检验与 p 值。

- 核心 API：`sampleMeanSE`、`confidenceInterval`、`zScore`、`pValueTwoSided`。
- 这是一个直觉教学模型，不是科学结论、医疗判断或研究决策建议。
- 验证：`node tests/core.cjs`、`node --check app.js`，浏览器中改变 n、置信水平与检验差异。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../../../canvas-label-guard.js)（说明见 specs/canvas-label-guard.md），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。

## 2026-12-23 language of the English address (Claude Code, claude-opus-5-6; self-check only)

The page under /en/ showed Chinese to every visitor: its script started in Chinese and ignored the address. It now starts in the language of `data-lang-url`, which scripts/build-lang-pages.cjs writes on `<html>`.
