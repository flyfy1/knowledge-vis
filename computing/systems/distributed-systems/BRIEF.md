# 分布式系统 · build brief

四步双语切片：副本与 quorum、写入复制、读取一致性、分区取舍。

- 核心 API：`quorumStatus`、`writeStatus`、`readStatus`。
- 模型是版本化 key-value 集群；明确不模拟 Raft/Paxos、反熵或数据库恢复细节。
- 验证：`node tests/core.cjs`、`node --check app.js`，浏览器切换分区、模式和双语。

## 2026-12-23 language of the English address (Claude Code, claude-opus-5-6; self-check only)

The page under /en/ showed Chinese to every visitor: its script started in Chinese and ignored the address. It now starts in the language of `data-lang-url`, which scripts/build-lang-pages.cjs writes on `<html>`.
