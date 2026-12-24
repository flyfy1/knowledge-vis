# BRIEF：统计推断（标准误、置信区间、p 值）

- **页面**：`probability/inference/statistical-inference/`，lesson 版式，category `probability`、subtopic `inference`、stage `senior`。
- **正文来源**：`content.zh.md` / `content.en.md`，由 `node scripts/build-pages.cjs probability/inference/statistical-inference` 生成。
- **模型**：`model.js`（浏览器与 node 共用）。mulberry32 + Box–Muller 正态；`batchStream`（第 0 步的固定批次流）、`truthMeans` / `nullMeans`（第 1、3 步，种子依 n）、`erfc`（级数 + 连分式，相对误差 < 1e-9）、`zStar`（二分）、`zScore`、`pTwo`、`intervalSet`、`nStar`。
- **模拟设定**：单瓶 ~ Normal(498, 6²) mL，彼此独立；σ = 6 mL 当作已知（说明书给出），所以 z 方法精确。第 3 步的「零假设世界」~ Normal(500, 6²)。
- **测试**：`node probability/inference/statistical-inference/tests/core.cjs`（5,791 项）。

## 2026-12-24：两版合并，平行版退役

原版《统计推断 · 从样本到判断》是四步切片（抽样分布、置信区间、z 与 p、收束），平行版 `variants/claude-code/statistical-inference/`（claude-opus-5-5，2026-11-09）是七步完整课。合并后本地址就是平行版那一课，另加本次新写的三节；平行版退役为跳转页，步骤编号不变（`scripts/lib/retired-editions.cjs` 里记为 `SAME`）。

**从平行版拿来的（全部，改写为 Markdown 正文 + `figures/`）**

| 内容 | 位置 |
| --- | --- |
| 一批 16 瓶，看单瓶散布与批平均散布的对比 | #step0 |
| 抽样分布：7 个 n 各 1000 批，实测标准差贴着 6/√n | #step1 |
| 用 SE 当尺子：z = (x̄ − 500)/SE，两排刻度 | #step2 |
| p 值：公式的两条尾巴与零假设世界 4000 批模拟并排 | #step3，含三选一小测 |
| 置信区间：50 行逐行对错 + 累计覆盖率，四个水平 | #step4 |
| 显著≠重要：μ 与 n 两个滑杆，n = 554 是 0.5 mL 差距的分界 | #step5 |
| 收束：三式汇总、适用范围、互链 | #step6 |

**本次新写的**

- **#step7「先看答案」**（排在最前）：一句话回答 + 三列对照表（问题 / 工具与公式 / σ = 6、n = 16、x̄ = 497 的一行例）。初稿是四列，把「工具」和「公式」分开，320 px 下每列只剩几个字符、一字一行，改成三列；窄屏（≤430 px）每行再折成一张卡片，问题、公式、例子上下排（`style.css` 的 `.tbl`）。
- **#step8 算例**：SE = 6/√16 = 1.5 mL；95% 半宽 1.96 × 1.5 = 2.94，区间 [494.06, 499.94]；99% 半宽 3.86，区间 [493.14, 500.86]（把 500 包进去）；z = −2.00，双侧 p = 0.0455；再把 n 换成 64：SE = 0.75、z = −4.00、p = 0.000063、区间 [495.53, 498.47]。
- **#step9 问答**六条：p 值的含义、95% 的含义、显著≠重要（0.5 mL 差距：n = 16 时 p = 0.74、n = 100 时 p = 0.40、n = 554 才跌破 0.05）、σ 未知改用 t（n = 16 时 t* = 2.13 对 z* = 1.96）、单侧是双侧的一半（z = −2 时 0.023）、样本量 n ≥ (1.96σ/d)²（半宽 1 mL 要 139 瓶，0.5 mL 要 554 瓶）。

**从原版保留的**

- 原版四步的说法（标准误与标准差的区别、区间是「估计 ± 不确定性」、p 值不是原假设为真的概率、统计显著不等于实际重要）在新页都有对应段落；原版的三选一小测与平行版的小测是同一道题（p 值的正确解释），保留平行版那一版，因为它带有错答时的解释。
- 原版链到《标准差和方差的区别》（`what-standard-deviation-means#ch8`）的那条链接保留在收尾。

**锚点**

原版 #step0–#step3 四个锚点在新页都存在，但含义变了：原版 #step1 是置信区间，新页 #step1 是抽样分布，置信区间在 #step4。改指 #step4 的不止手写入链，独立复读（round-5/INFERENCE-SECOND-READ.md）发现的全部如下：

| 来源 | 原指 | 现指 |
| --- | --- | --- |
| `what-standard-deviation-means`、`will-anyone-want-it`（各中英一条） | #step1 | #step4 |
| `atlas/graph/lessons/statistical-inference.json`：confidence-interval 节点与 `lessons[].step` | #step1 / 1 | #step4 / 4 |
| 同上：hypothesis-testing 的 `attach.step` 与 `note` | 2 | 3 |
| 同上：gaussian → confidence-interval 边 | #step0 | #step1 |
| 同上：confidence-interval → hypothesis-testing 边 | #step2 | #step4 |
| 同上：小问题的 `target.href` 与 `source` | #step1 | #step4 |
| `variants/claude-code/hypothesis-testing` lk1（链接与中英文案） | #step2 | #step3 |
| `variants/claude-code/central-limit-theorem` lk1（同上） | #step0 | #step1 |
| `variants/claude-code/bayes-updating` lk3（同上） | #step1 | #step4 |
| `variants/claude-code/bandit-arms` s0e 与 lk4：原本指向已退役的平行版地址 | `variants/claude-code/statistical-inference/#step1` | 本页 #step1 |

节点锚点错位会连带 `[[concept:confidence-interval]]` 的所有落点：how-to-read-a-medical-study 第 6 章、how-we-know-what-causes-what 的「先读」提示、以及图谱里那道「95% 是什么意思」的小问题，中英各一。`tests/concept-anchors.cjs` 现在为每个有 lesson JSON 的页面记下该锚点所在小节的标题指纹，页面改版后指纹对不上就报错，提醒重新核对。

**没有改的一处**：问答里写「p = 0.046 < 0.05 就拒绝」，严格的表述是 p ≤ α；教科书与软件两种写法都有，连续分布下取到等号的概率为 0，所以保留现写法。

**数字复核（2026-12-24，claude-opus-5-6）**

页面印出的每个数都用 `model.js` 重算过，写进测试：SE 1.5 / 0.75、z −2.00 / −4.00、p 0.0455 / 0.000063、95% 与 99% 的半宽、0.5 mL 差距在 n = 16/100/554 上的 p 值、n ≥ (1.96σ/d)² 的两个样本量、单侧 p 是双侧的一半。写作过程中发现并改掉一处错：问答里原写「n = 100 时 p = 0.80」，正确值是 0.40（0.74 是 n = 16 的值）。

页面上唯一不是自家模型算出来的数是 t\*：n = 16（自由度 15）的双侧 95% 临界值 2.131，取 NIST/SEMATECH《e-Handbook of Statistical Methods》的 t 分布临界值表（1.3.6.7.2，0.975 列）；只查了这一个来源。
