# BRIEF：泊松过程（poisson-process）· The Poisson Process
- category `probability`，stage `university`（均已在 pages.config.js 注册）。Built-By: Claude Sonnet 5.5 via Mini Claude Code（self-check，无独立评审）。模板页 cell-structure + water-cycle；共用生成脚本。可见标识：页脚双语署名（provenance 规范对 Claude 版无明确要求，此处存疑，仅记录）。
- 去重：probability-distribution 讲期望与方差，montecarlo 讲随机数模拟，clt 讲样本均值；站内无泊松/指数/到达过程页，核心不重合。
- 核心直觉：恒定速率、独立到达：间隔指数分布（均值 1/λ）、窗口计数泊松分布（均值=方差=λw）、指数无记忆、合并相加稀释成比例、散度比判断。

## 步骤（每步五必填项：已知 / 唯一问题 / 输入与求量 / 控件与预期观察 / 适用条件）
0. **随机到达**
   - 已知：随机与平均。
   - 唯一问题：“恒定平均速率的随机到达”长什么样？
   - 输入与求量：输入 λ（0.5–5）、种子；求 N(t) 与 λt。
   - 控件操作与预期观察：重放 8 s 看累计增长，换 λ/换随机数：阶梯围绕虚线摆动。
   - 适用条件：模拟，非实测；速率恒定。
1. **间隔的分布**
   - 已知：到达时刻。
   - 唯一问题：相邻到达的间隔有什么分布？
   - 输入与求量：输入 λ、样本数；求直方图密度与 λe^{−λt}。
   - 控件操作与预期观察：增加样本：柱形贴向曲线；改 λ 横向拉伸；清空换种子并归零。
   - 适用条件：密度直方图，面积和为 1。
2. **窗口里的个数**
   - 已知：间隔分布。
   - 唯一问题：固定窗口里到达个数怎样分布？
   - 输入与求量：输入 λ、w；300 个窗口；求均值、方差、散度比。
   - 控件操作与预期观察：改 λ/w：柱贴泊松点；散度比≈1。
   - 适用条件：窗口取互不重叠的整数倍。
3. **无记忆性**
   - 已知：指数间隔。
   - 唯一问题：已等 s 秒，还要等多久？
   - 输入与求量：输入 λ、s；8000 个间隔样本；求剩余等待均值与存活概率。
   - 控件操作与预期观察：拖 s：橙柱样本减少但形状贴青线；均值≈1/λ。
   - 适用条件：仅指数分布成立。
4. **合并与稀释**
   - 已知：泊松流。
   - 唯一问题：两路独立流合并后是什么？
   - 输入与求量：输入 λ₁、λ₂、p；求合并速率与稀释速率。
   - 控件操作与预期观察：改速率与 p：四行竖线计数；读数含 300 s 独立模拟实测。
   - 适用条件：独立、无同时到达。
5. **这是泊松吗**
   - 已知：散度比。
   - 唯一问题：怎样判断数据像不像泊松？
   - 输入与求量：输入选择的类别；求窗口计数均值、方差、散度比。
   - 控件操作与预期观察：选三类之一→检查→换一组数据（清选择）；终章含回顾与 3 条互链。
   - 适用条件：三种模式速率同为 2/s，规则 (0.7–1.3)/λ 间隔，成团为平均 3 的簇。

## 新术语首次出现表
| 术语 | 首现步 | 就近口径 |
|---|---|---|
| 速率 λ | 0 | 平均每秒到达次数 |
| 泊松过程 | 0 | 到达独立、速率恒定 |
| 指数分布 / 密度 | 1 | λe^{−λt}；占比÷宽度 |
| 泊松分布 / 方差 | 2 | 窗口内个数的分布；偏离平均的程度 |
| 散度比 | 2 | 方差÷平均，泊松≈1 |
| 无记忆性 | 3 | 已等多久不影响剩余等待 |
| 合并 / 稀释 | 4 | 叠加两路 / 按概率保留 |

## 模拟设定与模型失配
全部为伪随机（mulberry32 种子）模拟，非实测；重放 8 s 是教学慢放；成团与规则模式是构造出的对比，真实数据可能有速率变化与死时间。探针独立核对泊松/指数公式、样本均值、散度比与合并/无记忆性质（容差见探针）。

## 技术
纯静态零依赖；读数全部由 app.js 中的纯函数按当前参数实时计算（探针独立手算核对）；中英文字典键集一致；canvas 文字经 t()；DPR/resize 幂等；播放类控件可重放、减弱动态时直接显示终态、页面隐藏时停止。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Search Console, 2026-12-10 to 12-22: 237 impressions, average position 8.5, no clicks; 195 of them for “poisson sampling”, which this page is not about, so a Q&A entry now says what that is.
Title and description use the search term (titleKey is docTitle). Step 0 opens with a definition and a formula table; steps 6 (worked examples) and 7 (Q&A) are new.
Numbers recomputed: P(4; 3) 0.168, e^-2 0.135, e^-2.5 0.082, e^-3 0.050; counts mean 2, variance 2; 5% and 95% points of the ratio for ten Poisson(2) windows 0.35 and 1.66 by simulation. Links in: binomial-normal#step4, how-the-os-talks-to-hardware.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6; reviewer did not write the page)

The question on Poisson sampling now defines it, contrasts it with simple random sampling, and says that the worked numbers are the equal-probability case (Bernoulli sampling). Recomputed and unchanged: formula table, all worked examples; the 90% range of the dispersion ratio for ten windows with mean 2 simulated as 0.35 to 1.65.

## 2026-12-23 merged with the Claude Code edition (Claude Code, claude-opus-5-6)

Owner's decision: one edition per topic. Borrowed as text, with new examples: why gaps are exponential (no event in t), evenly spread gaps as a contrast to memorylessness, why merging and thinning keep the process Poisson (tiny slices), why random bus gaps lengthen the wait (alternating 5 and 15 minutes), and why pooling busy and quiet hours raises the dispersion ratio.
Not borrowed: the call-log, bus-stop and changing-rate simulations. They would double the length of the page, and each now has a worked number instead.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)

One wording: 37% is “a little over a third”. Recomputed and unchanged: 6.25 minutes, 20 minutes, variance 14 and ratio 2.8, remaining wait 0.5 minute for evenly spread gaps.

## 2026-12-24 what the edition merge had dropped (Claude Code, claude-opus-5-6; self-check only)

The retired edition (`variants/claude-code/poisson-process/` at a1ba43d2c) was compared with this page again. This replaces the "Not borrowed" line of 2026-12-23.

| Loss | Outcome |
|---|---|
| Lab: bus stop | restored at the end of step 3, with the guess before it; the explanation comes after the lab |
| Lab: changing rate | restored in step 5 before the recap; pooled numbers in the paragraph under it |
| Its strip of day 1 calls and "another 500 days" button | left out: the bars already show the counts, and one set of 500 days makes the point |
| Lab: slicing time | restored in step 2, where the Poisson formula first appears |
| Its chart of total-variation distance | left out: the largest difference between a bar and its dot says the same without a new term |
| Lab: uniform gaps | restored as a second button on the step 3 lab; not called "even", because step 5 uses that for nearly equal gaps |
| Its chart of mean remaining wait against time waited | left out: the readout gives that mean for every slider position |
| Text: which stream an event came from | restored in `s4d` |
| Text: real causes of departure | restored in `modelText` |
| Text: insurance claims as Poisson | restored in `s2e`; the link says what Risk Pooling step 1 shows, because that page never mentions Poisson |
| Weaker: `s0a` and `s0e` both defined the process | definition cut from `s0e` |
| Weaker: table names distributions before they are explained | `s0a` now says which step explains which row |

- Old error on this page: with λ = 3 and s = 4 no sample was left and the step 3 readout printed NaN. With fewer than 30 samples left it now says there are too few for an average. Small shares no longer round to 0.
- Old error not copied: a window that ran past closing time was shortened without a word. The start slider now stops early enough.
- `fa3`, `fa4` and `fa5` point to the labs instead of repeating them.
- Source: claims arriving as a Poisson process is the classical model of ruin theory (en.wikipedia.org/wiki/Ruin_theory, opened).
- New: `model.js` and `tests/core.cjs`.
