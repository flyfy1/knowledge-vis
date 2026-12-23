# 公共卫生 · build brief

四步双语教学模型：传播曲线、检测 TP/FP/TN/FN、干预取舍与收束判断。

- 纯函数：`effectiveR`、`epidemicCurve`、`epidemicSummary`（SIR 模型，见 specs/public-health.md）、`testMetrics`。
- scope：均匀混合、固定参数的教学模型；不是医疗、公共卫生或政策建议。
- 验证：`node tests/core.cjs`、`node --check app.js`，浏览器检查滑杆、双语和问答。

## 2026-12-23 language of the English address (Claude Code, claude-opus-5-6; self-check only)

The page under /en/ showed Chinese to every visitor: its script started in Chinese and ignored the address. It now starts in the language of `data-lang-url`, which scripts/build-lang-pages.cjs writes on `<html>`.
