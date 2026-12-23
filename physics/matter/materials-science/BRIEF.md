# 材料科学 · build brief

五步双语交互切片：应力–应变曲线、屈服与塑性、韧性面积、设计判断和模型边界。

- 核心 API：`response`、`toughness`、`forceN`。
- 钢、铝、工程塑料使用同一分段模型，所有读数从材料参数和当前应变实时计算。
- 适用范围明确为单轴准静态工程应力–应变；不替代材料标准或结构认证。
- 验证：`node tests/core.cjs`、`node --check app.js`，浏览器检查三种材料、滑杆、语言和问答。

## 2026-12-23 language of the English address (Claude Code, claude-opus-5-6; self-check only)

The page under /en/ showed Chinese to every visitor: its script started in Chinese and ignored the address. It now starts in the language of `data-lang-url`, which scripts/build-lang-pages.cjs writes on `<html>`.
