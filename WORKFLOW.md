# 工作约定（WORKFLOW）

本文件是 Knowledge Graph · 知识图谱站（knowledge.integ.life，原 Integ Visual）的生产约定，住在本仓库里、随代码一起版本化。改约定先改这里，再同步执行。

## 页面生产流水线

1. **BRIEF**：每页先写 `~/workspace/<slug>-lab/BRIEF.md`——每步五必填项（已知 / 唯一问题 / 输入与求量 / 控件操作与预期观察 / 结论适用条件）+ 新术语首次出现表。
2. **开发**：先读对应页面 spec 与 [页面版本归因规范](specs/visual-page-provenance.md)。**每次修复同步更新对应 spec（缺少则新建并加入 specs 索引）**，写明根因、行为约束和防复发验收；仅写事后日志不算完成。Codex 版本必须有可见、准确的开发标识及来源修订；保留其他工具与原作者贡献。随后按 BRIEF + `UI-I18N-SPEC.md` 实现（含参数必须联动可见过程、独立视觉对比验收）（双语、页头/步骤骨架、深色主题、规则 11 术语就近解释、规则 12 跨页深链）。
3. **独立评审**：全新上下文的评审者按六维打分，且**学习者试走为第一顺位**（不读 BRIEF 冷走、逐条复述；复述不出 = 必须级）；评审者独立复算、自选参数，不采信开发自述。
4. **修复 → 窄幅复评**：循环至必须级清零。
5. **上线**：并入本仓库 + `pages.config.js` 登记 → 部署 Pi（visual-site.service）→ 同步 GitHub（flyfy1/knowledge-vis）→ Overlord 项目 knowledge-vis 更新 → 记忆落档。

## 执行分工约定（2026-10-17 Yangyu 定）

- **实现与检查默认由 Codex 执行**：在 Pi 上以 `codex exec -m gpt-6.1-sol -c model_reasoning_effort="medium"` 派单（SOL 6.1 + Mid）。原因：Codex 已换成 Pro 订阅，Claude 侧是 S$30/月的档位，要省 Claude 的 token。
- **Alberto（Muse）是脑 + 监工**：写任务书/BRIEF、拆单、盯进度、裁决评审分歧、执行部署与 GitHub 同步、向 Yangyu 汇报。不再默认亲自或派 Claude 子 Agent 做实现与复核检查。
- **交叉评审原则**：实现与评审必须是不同的 run；条件允许时换模型系评审（例：Claude 系实现 → Codex 评审，或反之），让盲区不重合。2026-10-17 实证：波 1 六处修复经 Claude 侧 111 项实测全过，Codex 交叉评审又在 freqresp 逮出 3 条组合路径必须级。
- **已在跑的任务不打断**：新规矩只管新派单。
- **提交归因**：每个 commit 如实写明 `Built-By: <执行方> (<精确模型>, thinking: <思考深度>)[; 角色说明]` 与 `Verified-By: <实际检查者 + 检查范围>`，供事后交叉评估各模型与思考深度的工作。精确模型或具体思考深度不可得时分别明写 `model unavailable` / `thinking unavailable`（确认开启思考但无档位写 `on, effort unavailable`）；独立评审未完成时标记 pending，自查必须标明 self-check。只有 Alberto 实际审核后才能署名 Alberto，不得预填他人背书。格式、Agent/模型注册表与按文件推导作者的规则以 [AUTHORSHIP.md](AUTHORSHIP.md)（作者归属宪法）为准，另需 `Authorship-Impact: authored | mechanical`。

## 质量红线（摘要，细则以 UI-I18N-SPEC.md 为准）

- 解释清晰度 10 条 + 交互可理解性 5 条 + 规则 11（术语按步就近解释）+ 规则 12（跨页概念深链到 `#stepN`，映射维护在 CONCEPT-MAP.md）。
- 状态一致性：重置 = 清数据 + 清读数 + 停进程；换种子不得无声销毁手动数据；揭晓后反馈不得与真值矛盾；同屏读数边界值互洽。评审须把按钮点到底、参数顶边界、试组合路径（答题×改参数、切语言×重出题这类交叉路径是 2026-10-17 freqresp 教训）。

## 用户配额停止线（2026-10-26）

用户会不定期查看 weekly 用量。若受支持的可靠读数表明 **weekly 剩余额度 ≤20%**，或用户要求暂停，就暂停开发、测试/评审循环和新 Agent 启动，保存工作树/提交/待办。依据用户最新说明，**额度暂时未知本身不阻塞已授权任务**；不为此扩大调查或读取受限会话/秘密。不得购买/消耗额外额度、切换账户或模型绕过。若触线时生产正在写入，只完成保持一致性与可恢复所必需的最小步骤，然后停止；不盲目回滚他人的发布。
