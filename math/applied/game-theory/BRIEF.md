# 博弈论 · build brief

四步双语 2×2 博弈切片：收益矩阵、最佳回应、占优策略、纳什均衡与混合策略。

- 核心 API 由当前预设实时计算，不把“最优”误解成只看自己的收益。
- 页面 scope 限于两位玩家、两个动作、静态完全信息博弈；不模拟重复博弈、信息不对称或进化动态。
- 验证：`node tests/core.cjs`、`node --check app.js`，浏览器切换预设、双语和问答。

## 2026-12-23 language of the English address (Claude Code, claude-opus-5-6; self-check only)

The page under /en/ showed Chinese to every visitor: its script started in Chinese and ignored the address. It now starts in the language of `data-lang-url`, which scripts/build-lang-pages.cjs writes on `<html>`.
