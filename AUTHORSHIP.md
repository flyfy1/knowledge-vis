# 作者归属宪法（AUTHORSHIP）

本仓库的每一个文件，都必须能回答「是哪个 Agent 写的」。本文件是这件事的最高约定：其他文档（WORKFLOW.md、specs/visual-page-provenance.md、各页 BRIEF）与本文冲突时，以本文为准。修改本文需要站长同意，并在 §9 记一笔。

- 制定：Claude Code（claude-opus-5-5），2026-11-08，应站长要求起草
- 状态：生效

## 1. 原则

1. **git 历史是唯一事实来源。** 作者信息只从提交记录推导，不在文件里另存一份会过期的副本。
2. **不猜。** 推导不出来就标 `unattributed`（未归属），不按文风、时间或「大概是谁」去补。
3. **每次提交都要声明。** 自 2026-11-08 起，没有 `Built-By` 的提交视为违反本宪法。
4. **只有写作才算作者。** 纯搬迁、批量改路径、重新生成产物属于机械变更（mechanical），会被记录，但不会让执行者成为文件作者。
5. **更正只能追加，不能改写历史。** 不得为了补归属去 rebase、amend 已推送的提交；补充事实写进 `authorship/overrides.json`，并注明是谁、何时确认的。
6. **可见标注要与历史一致。** 页面上显示的「谁开发」（page-provenance）必须和本文推导的结果一致，不能多写，也不能漏写。

## 2. Agent 注册表

Agent 是「执行者」，模型是它当时用的具体模型。两者分开记录。注册表的机器可读版本在 [`authorship/agents.json`](authorship/agents.json)；新 Agent 必须先登记，再提交第一份作品。

| id | 是谁 | 常见模型 id |
| --- | --- | --- |
| `claude-code` | Claude Code（Anthropic），包括 Mini Claude Code 等派生运行 | `claude-opus-5-5`、`claude-sonnet-5-5`、`claude-fable-5-1` |
| `codex` | Codex（OpenAI），包括 Pi 上的 campaign author/reviewer/dispatcher | `gpt-6.1-sol` |
| `alberto` | Alberto（Muse）编排者及其派出的子 Agent | `muse-wonder`、`muse-spark` |
| `antigravity` | Antigravity（Google DeepMind）及其派出的子 Agent | `gemini-pro-orchestrator-neon`、`gemini-flash-worker-agy`、`gemini-4-neon`、`gemini-4-hydrogen`、`gemini-pro`、`gemini-flash` |
| `script` | 确定性脚本，没有模型参与 | `none` |
| `human` | 站长亲手写的 | — |
| `unattributed` | 历史里没有可用声明（保留值，不得用于新提交） | — |

**不写人名**（2026-12-25 决定）：本仓库的文档、规范、BRIEF、归属数据和页面文本里，提到站长一律写「站长」或 "the owner"，不写姓名、邮箱，也不写带账号名的主目录路径（写 `~/`）。原话引用保留措辞，只去掉名字。`tests/no-owner-name.cjs` 在部署前检查这一条，比对用的名字在运行时从 git config 和环境变量读，不写进代码。Git 历史、提交身份和 LICENSE 不改。

## 3. 提交声明格式

每个提交的说明末尾必须带以下 trailer（自 2026-11-21 起，除 `script` 外**必须同时写明精确模型 id 与思考深度**）：

```
Built-By: <agent-id 或可被注册表识别的名字> (<精确模型 id，或 "model unavailable">, thinking: <思考深度，或 "thinking unavailable">)[; 角色说明]
Verified-By: <实际检查者 + 检查范围>，未经独立评审写 "self-check"，评审待做写 "independent review pending"
Authorship-Impact: authored | mechanical
```

- **模型与思考深度必填（2026-11-21 起）**：括号内写**实际生成这段改动的主模型 id 与思考/推理深度**，例如 `thinking: high`、`thinking: medium`、`thinking: low`、`thinking: off`、`thinking: adaptive`、`thinking: budget:8192`、`thinking: effort=1.00`、`thinking: on, effort unavailable`（运行时确认开启了思考但未暴露具体档位时），不确定性脚本（`script`）写 `none` 或沿用 `deterministic, no model`。
- **拿不到就明说，绝不猜测**：精确模型 id 拿不到写 `model unavailable`，具体思考深度拿不到写 `thinking unavailable`（或已确认有思考但无具体档位时写 `on, effort unavailable`），不能留空，也不能写「大概/应该是」的猜测值。2026-11-21 之前的历史提交未带 `thinking:` 字段仍然有效，解析脚本按 `unavailable` 记录，不用 rebase/amend 改写历史。
- **多模型 / 规划–执行双模型 / 子 Agent 协作**：把**实际写出文件改动的主模型及其思考深度**放在首个 `(<精确模型 id>, thinking: <思考深度>)` 槽位；其余参与角色（如规划者/编排者、执行者、译者、并行子 Agent）写在 `;` 之后并同样标出各自的模型与思考深度，例如 `Built-By: Antigravity (gemini-flash-worker-agy, thinking: on, effort unavailable); planner: gemini-pro-orchestrator-neon (thinking: effort=1.00)`。
- `Built-By` 写**实际动手的那一个**；多个 Agent 合写时，主要作者写在最前面，其余写进角色说明。
- `Authorship-Impact` 不写时默认为 `authored`；合并提交（merge）默认为 `mechanical`（集成），除非它自己另外声明。
- Claude Code 的提交另外保留 `Co-Authored-By: Claude …` 行；仅有 `Co-Authored-By`、没有 `Built-By` 的提交也能被识别，但不合规。
- 署名他人（如 Alberto）只能在他实际审核后写，不得预填背书（沿用 WORKFLOW.md 的规定）。

## 4. 单个文件的归属怎么推导

[`scripts/authorship.cjs`](scripts/authorship.cjs) 按时间顺序走完整个历史，并跟随重命名。对每个现存文件给出：

| 字段 | 含义 |
| --- | --- |
| `created` | 第一次把这个文件加进仓库的提交、Agent、模型与思考深度 |
| `agents` | 每个 Agent 以「写作」身份改过它多少次、加了多少行 |
| `primary` | **主要作者**：`agents` 里新增行数最多的那个；若没有任何「写作」提交：首次加入就是写作则取 `created` 的 Agent，首次加入也是机械变更则记 `unattributed`（机械执行者永远不算作者） |
| `mechanical` | 只做过机械变更的 Agent（不算作者） |
| `lastAuthored` | 最后一次「写作」性质的修改 |
| `renamedFrom` | 历史上用过的路径（搬目录不会丢失作者） |
| `derivedFrom` | 由哪个（哪些）旧文件派生而来，以及派生发生在哪个提交（见下方「派生」） |

一个提交按以下顺序归属，先命中的为准：

1. `authorship/overrides.json` 里人工确认的条目；
2. 正文或 trailer 中的 `Built-By:` 行，用注册表匹配；
3. 指向已登记 Agent 的 `Co-Authored-By:` 行；
4. 以上都没有，记为 `unattributed`。

**派生（`Derived-From:`）。** 内容换了文件形式、旧文件仍然留在仓库里时（例如站点模板的转换器把 `copy.zh.js` 写成 `content.zh.md`，`copy.zh.js` 此后作为构建产物继续提交），git 认不出这是重命名：每一行的写法都变了，新文件看起来像是转换提交从零加进来的，按上面的规则会记成 `unattributed`。这种提交要在说明末尾为每一对文件写一行：

```
Derived-From: <旧路径> -> <新路径>
```

- 一个提交可以写多行；同一个新文件可以有多个来源（例如 `figures/ch2-model.html` 来自 `index.html`）。路径都相对仓库根目录。
- `scripts/authorship.cjs` 把它当作**继承**：新文件从旧文件在该提交之前的完整记录开始（`created`、各 Agent 的提交数与行数、`lastAuthored`），记在 `derivedFrom` 里，与 `renamedFrom` 分开；多个来源时计数相加，`created` 取最早的一个。旧文件**保留**自己的记录，不像重命名那样被移走。
- 派生提交本身照常归属：转换器的提交写 `Authorship-Impact: mechanical`，只进新文件的 `mechanical`，不会让执行者成为作者。此后对新文件的写作提交照常累加。
- 只在 `Authorship-Impact: mechanical` 的提交里生效，旧路径必须存在于该提交的父提交中，新文件必须在该提交首次出现。任一条件不满足，这一行不起作用（不猜），`scripts/authorship.cjs` 在 stderr 报出来。
- 只能用于内容确实由旧文件机械转写而来的情况，转换要有逐字节或逐键的等价检查（见 specs/site-template.md）。不能用它把一个 Agent 的作品挂到另一个文件上。

## 5. 未归属文件与更正

截至 2026-11-08（HEAD 49272857）的推导结果：

| | Codex | Claude Code | Alberto | 脚本 | 未归属 |
| --- | --- | --- | --- | --- | --- |
| 提交数 | 585 | 9 | 121 | 149 | 256 |
| 文件数（按主要作者） | 15719 | 743 | 425 | 3 | 3423 |

未归属的文件主要来自 2026-10-17 至 10-31 之间、没写 `Built-By` 的集成和证据提交，多数在 `leetcode/`、`specs/reviews/` 下。补救方式：

- 由站长（或经其确认的知情者）在 `authorship/overrides.json` 的 `commits` 里按提交补记 Agent，并写明 `source`（谁确认、何时）。
- 单个文件确有特殊情况（例如提交 A 名义上是集成，实际是某 Agent 手写的），写进 `files`。
- 不得通过推测批量补记。

## 6. 怎么查询

```sh
node scripts/authorship.cjs physics/circuits/ohms-law/index.html   # 看一个或多个文件
node scripts/authorship.cjs --summary                               # 每个顶层目录各 Agent 的文件数
node scripts/authorship.cjs --commits                               # 每个提交的归属（审计用）
node scripts/authorship.cjs --write                                 # 生成完整清单 authorship/inventory.json
```

`authorship/inventory.json` 是生成物（约 7MB，每次提交都会变），已被 `.gitignore` 排除，需要时随时重新生成，不入库。

## 7. 页面上的可见标注

知识页页头的「开发版本」标注（`page-provenance.json` + `page-provenance.css`）是本宪法在页面上的投影：

- 适用于所有 Agent，不只 Codex。`developer` 填注册表里的显示名（如 `Codex`、`Claude Code`、`Antigravity`）。
- 自 2026-11-21 起，新建或更新 `page-provenance.json` 条目须同时填写 `model`（精确模型 id 或角色分工）与 `thinking`（思考深度，不可得时明写 `thinking unavailable`）；模板在 `<details class="page-provenance">` 的 `data-model` / `data-thinking` 与双语正文行中展示它们。历史条目的缺省保留原样。
- `kind: "revised"` 表示在已有页面上改进，`kind: "original"` 表示该 Agent 从零写的新页。
- `sourceRevision` 必须是真实存在、且确实改动了该页的提交。
- 未核实来源的页面不贴标（沿用 specs/visual-page-provenance.md）。

## 8. 新文件与新页面的义务

- Agent 新建的每个文件，都必须在带合规 `Built-By`（含精确模型 id 与思考深度）的提交里首次出现。
- 新知识页还要：在 `BRIEF.md` 开头写明作者 Agent、精确模型 id 与思考深度；页面贴上 §7 的可见标注；在 `page-provenance.json` 登记 `model` 与 `thinking`。
- 用确定性脚本批量生成的文件，`Built-By` 写 `script`，并在角色说明里注明脚本路径。

## 9. 修订记录

| 日期 | 修订 | 执行 | 同意 |
| --- | --- | --- | --- |
| 2026-11-08 | 初版 | Claude Code（claude-opus-5-5） | 站长（口头要求起草） |
| 2026-11-13 | §2 注册 `antigravity` Agent | Antigravity | 站长（对话同意） |
| 2026-11-16 | §4 增加派生规则：`Derived-From: <旧路径> -> <新路径>` trailer，`scripts/authorship.cjs` 据此让新文件继承旧文件的归属，旧文件保留自己的记录（站点模板提案 specs/proposals/site-template.md 的决定 D3） | Claude Code（claude-opus-5-5） | 站长（对话同意，2026-11-16 批准站点模板提案并按推荐取 D1–D10，原话：「OK，就按照你的方案来吧。补设计图的话，你可以先通过 SVG 生成的方式去；如果需要画图的话，你可以通过我的 LLM proxy 去调用其他的 API 做图片生成」） |
| 2026-11-16 | §4 派生规则收紧：只认 `Authorship-Impact: mechanical` 提交，且旧路径须在父提交中存在，防止手写改写借用旧文件作者（Phase 0 独立评审 specs/reviews/site-template-phase0-review-20261116.md 的建议；是对同日 D3 的收窄，不扩大其适用范围） | Claude Code（claude-opus-5-5） | 站长（同上一行的 D3 同意；本条只收窄，待其确认） |
| 2026-11-21 | §2、§3、§4、§7、§8 增加思考深度（`thinking`）要求与 Antigravity 双模型 id（`gemini-pro-orchestrator-neon` / `gemini-flash-worker-agy` / `gemini-4-neon`）；`scripts/authorship.cjs` 解析 `thinking`；`page-provenance.json` 与页头标签支持 `model` / `thinking` 字段；通过 `authorship/overrides.json` 追溯补录 2026-11-21 16 笔已推送 Antigravity 提交的模型与思考深度 | Antigravity（`gemini-pro-orchestrator-neon`, thinking: `effort=1.00`; executor: `gemini-flash-worker-agy`） | 站长（2026-11-21 对话要求：「我希望你在署名自己模型的时候，也把具体是什么模型、什么思考深度的信息加上去。然后对应的，我需要你把它写到公约里边 -这样子其他模型也可以遵守」） |
| 2026-12-25 | §2 增加「不写人名」规则；`authorship/agents.json` 的 `human` 行改为 "The owner, by hand"，匹配式改成只认 `by hand|manual`（不再写姓名）；`authorship/overrides.json` 的 17 条 `source` 与各文档、规范、BRIEF 里的人名改为「站长」/ "the owner"，主目录路径改为 `~/`；新增 `tests/no-owner-name.cjs` 并加入部署前检查 | Claude Code（claude-opus-5-6, thinking: on, effort unavailable） | 站长（2026-12-24 对协调 Agent 提出：名字哪里都不要出现；提交身份保持不变。本行为转述，非原话） |
