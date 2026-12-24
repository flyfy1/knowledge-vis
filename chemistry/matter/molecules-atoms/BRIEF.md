# 分子与原子 / Molecules & Atoms · BRIEF

- slug `molecules-atoms` · category `chemistry`（已注册）· stage `junior`
- Built-By: Claude Sonnet（Mini Claude Code 执行）· 模板页：`day-night-rotation` + `cell-structure`；自查：`~/claude-night/probes/molecules-atoms-probe.js`；独立评审 pending。
- 页面可见标识：provenance 规范对 Claude 版本无明确契约，页脚放双语署名一行；不确定处留给协调者。
- 去重：与 `mass-conservation`（逐项数原子、守恒账）有部分重叠；本页聚焦「分子 vs 原子、物理 vs 化学变化的判据」，守恒仅在第 4 步作对照（重叠 < 50%），守恒细账用深链导向对方页。
- 核心直觉：原子不变，分子才变；物理变化只挪分子，化学变化拆开重组。

## 步骤五项
### 0 · 读分子式
1 已知：水由氢和氧组成（日常）。2 问题：H₂O 的小数字 2 是什么意思？3 输入：分子种类、分子个数；求每分子原子数与总原子数。4 操作：选分子、拖个数，球棍图复制出相应份数；读数同时给「每分子」与「合计」。5 条件：键角球径示意。
### 1 · 水烧开
1 已知：分子=原子团。2 问题：水沸腾成气，分子本身变了吗？3 输入：温度 20–120 ℃；求状态与分子数（恒 12 个 H₂O）。4 操作：拖温度，分子抖得更凶；92–108 ℃ 之间散开成气体（缓动）；分子始终是 H₂O，读数不变。画面循环仅在该步可见时运行。5 条件：常压、确定性示意，非分子动力学。
### 2 · 水通电
1 已知：分子可以被拆。2 问题：水分子去了哪里？3 输入：起始水分子数（偶数 4–16）；求 H₂O/H₂/O₂ 个数与 H₂ ÷ O₂。4 操作：「通电」后水变少、H₂ 与 O₂ 累积，H₂ 恒为 O₂ 的 2 倍；「重新装水」清零；改起始数同样清零。5 条件：2H₂O→2H₂+O₂，完全分解的理想情形。
### 3 · 物理还是化学
1 已知：新物质 = 新种类分子。2 问题：如何判断两类变化？3 输入：六个变化场景、用户的猜测；求前后分子种类是否相同。4 操作：先选场景，按「我猜」后才给出判定与对错；换场景清空猜测。5 条件：只含分子型物质。
### 4 · 原子账本
1 已知：分子重组。2 问题：原子会多出或少掉吗？3 输入：反应次数 0–4（4 个 CH₄ 起步）；求分子数与原子总数。4 操作：拖滑杆，分子柱变化、原子柱不变。5 条件：理想完全燃烧、氧足量。
### 5 · 收束
1 已知：前四步。2 问题：一句话说清分子与原子的关系。3 无输入。4 三卡 + 模型实话 + 3 条深链（质量守恒#step1、粒子与物态#step2、原子结构#step1）。5 同各步。

## 新术语首次出现表
| 术语 | 首现 | 当场解释 |
|---|---|---|
| 原子/分子 | 步骤 0 | 化学变化中不可再分的最小粒子/连成团的单位 |
| 下标与系数 | 步骤 0 | 一个分子里的原子数/分子个数 |
| 物理/化学变化 | 步骤 3 | 分子种类不变/出现新种类 |

## 模拟与现实、模型失配
球棍图键角与球径示意；粒子运动是确定性函数而非分子动力学；水沸点按常压；电解与燃烧取理想完全反应。离子化合物、金属、大分子不在本页判据内。

## 2026-12-22 搜索改进（Claude Code，claude-opus-5-6，self-check）
- 依据：Google 搜索「atoms and molecules」平均排在第 6 位左右但几乎没有点击；原因未查明。标题改为以搜索词开头，描述写明读者能得到什么。
- 第 0 步先直接回答「原子和分子有什么区别」（对照表 `figures/step0-2.html`），原来的读分子式实验放在它后面，控件和 id 不变。
- 新增 step6（分类与例题，放在收束之前）和 step7（问答，放在收束之后）。已有的 step0–step5 锚点不变，别的页面在用。例题数字用 app.js 的 `atomTotal` 和 N_A = 6.022×10²³、M(H₂O) = 18.015 核对过。
- 修正：第 4 步滑杆的标签误用了整段说明 `s4e`，改为 `s4e2`（已反应次数）。

## 2026-12-23 independent review of the 2026-12-22 text (Claude Code, claude-opus-5-6; a different session from the writer)
- Every fact and number re-checked, zh against en, and a 390 px zh screenshot looked at. One fix: the "nuclear reactor" link opened the chapter on decay; it now opens the fission chapter (#ch2).

## 2026-12-23 Claude edition merged and retired (Claude Code, claude-opus-5-6; self-check only)
- Owner decision of 2026-12-23: this page is the main edition; `variants/claude-code/molecules-atoms/` is now a redirect here (specs/claude-code-editions.md).
- Borrowed: "same elements, different molecule, different substance" with a four-row table (step 6); ozone in the step 0 picker and as a seventh change in step 3 (3 O2 → 2 O3); how to judge charcoal, metals and salt, which have no molecules; which electrode gives which gas; how much farther apart molecules are in steam.
- Numbers: boiling points O2 −183.0, O3 about −112, H2O2 150.2 °C (standard values); steam at 100 °C and 1 atm 0.598 g/L against water 958 g/L gives a volume ratio of about 1600, cube root 11.7.
- Not borrowed: relative molecular mass (mass-conservation covers it) and the old edition's own electrolysis and burning labs (steps 2 and 4 already do both). No disagreement on facts.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)
- Fixed: the model notes in step 5 still said salts and metals need a criterion not given here, but the merged text in step 3 gives it.
- Recomputed: steam at 100 °C takes about 1,600 times the volume of the water, 11.7 times the spacing. Ozone picture, table and the seventh change agree with the text in both languages.

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Search Console, 2026-12-10 to 12-22: 183 impressions over the "chemical equation" queries, average position 7.8. Step 4 now says how to read coefficients and subscripts and counts both sides of the methane equation.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions.

| Loss or fault | Now |
|---|---|
| Ledger with the total number of molecules and the mass; reaction 2 H2 + O2 | restored in step 4: two reactions, a total bar and a mass bar (H 1, C 12, O 16) |
| Why mass is conserved | restored in the takeaway of step 4, with a link to mass-conservation |
| Sodium sulfate in the electrolysis | restored in step 2 (source: RSC, exploding bubbles demonstration) |
| Alcohol drying up, iodine vapour | restored as changes 8 and 9 in step 3, each with one line on why it is physical |
| The "after" molecules were drawn before the guess | hidden until the reader has guessed |
| Definition given three times | taken out of the tagline |
