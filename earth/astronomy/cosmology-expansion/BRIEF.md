# 宇宙膨胀 · build brief

四步双语切片：尺度因子、哈勃定律、红移与模型边界。

- 核心 API：`properDistance`、`hubbleVelocity`、`observedWavelength`。
- 控件联动显示 `d=aχ`、`v=H₀d` 与 `λ=(1+z)λ₀`。
- 明确区分度规膨胀与从中心爆炸；模型限于均匀、各向同性教学宇宙。
- 验证：`node tests/core.cjs`、`node --check app.js`，浏览器切换中英并改变旋钮。

## 2026-12-23 language of the English address (Claude Code, claude-opus-5-6; self-check only)

The page under /en/ showed Chinese to every visitor: its script started in Chinese and ignored the address. It now starts in the language of `data-lang-url`, which scripts/build-lang-pages.cjs writes on `<html>`.
