# BRIEF：化学平衡（chemical-equilibrium）· 高中化学

## 定位
- slug `chemical-equilibrium`，category `chemistry`，stage `senior`。受众：高中生 + 自学者。
- 核心直觉一句话：**平衡不是反应停了，是正、逆两个方向跑得一样快——人数不再变，但每个人都还在跑。**
- 前置：reaction-rates（同批，碰撞与速率）；页面自足，一句回收「速率」即可。
- 2D 粒子模拟，5–6 步，双语，全部计数实算。

## 模型假设与失配（必须明示）
- 用简化可逆反应 A ⇌ B（或 2A ⇌ B₂ 任选其一并在页面写明）+ 概率化粒子模拟：每帧每个 A 以 p正 概率变 B、B 以 p逆 概率变 A；计数曲线由模拟实测，不许预设曲线冒充。
- 温度在本页只以「同时改变 p正/p逆 且幅度不同」示意（吸热方向更敏感），终章明示这是定性示意、非阿伦尼乌斯定量。
- 催化剂在本页口径：同时同倍提高 p正/p逆 → 到达平衡更快、平衡点不变（与 reaction-rates 互链）。

## 步骤（id 0 起）
0. **人数不变 ≠ 没人动**：开场模拟已处平衡态，计数平直但粒子仍在互变（互变事件闪烁计数在涨）。唯一问题：曲线平了，反应停了吗？押注后揭晓事件计数。结论：动态平衡。
1. **从零开始**：纯 A 起步，正反应先快、逆反应随 B 增多加速，两条速率读数（单位时间互变数，实测滑窗统计）逐渐相等，计数曲线走平。控件：播放/暂停、速率曲线叠加开关。结论：平衡=两速率相等，不是两浓度相等（初始条件不同时平衡浓度可以不等——本步给一键换初态验证）。
2. **推一把：加料**：平衡时注入 +N 个 A，曲线短暂失衡后在新水平走平；方向判定读数（净变化方向）实算。结论：体系「抵抗」扰动但不完全抵消（勒夏特列定性）。
3. **再推一把：升温/降温**：切换温度，p正/p逆 按吸热方向更敏感的口径变，平衡向吸热方向移；降温反之。对照表读数（平衡时 B 占比，模拟实测均值）。结论：温度改的是平衡点本身。
4. **催化剂对照**：同初态两路并行（有/无催化剂），到达走平的时间差实测，终点计数一致。结论：催化剂只改快慢，不改终点。
5. **终章**：复述 + 深链 reaction-rates#step（速率从哪来）、mass-conservation#step1（原子守恒底账）；模型边界一句。

## 纯函数与实算红线
- 模拟随机源可种子化以便自检复现；速率统计、平衡判定（滑窗斜率阈值）、终点占比全由模拟数据算，禁止目标曲线拟合冒充模拟。
- 概率参数集中常量并在 build-report 中列明。

## 技术与自检
- 四件套骨架（参照同批 mass-conservation 的 idiom：pages.config.js 徽标、knowledge-lang、langchange）；粒子数上限保证性能（≤240 粒子）；390px 无溢出、console 零错误、node --check 过；探针以固定种子断言：两速率终值差 <10%、加料后回到走平、催化剂终点占比差 <3 个百分点。build-report.md 入页面目录。纯函数经 window.CHEMICAL_EQUILIBRIUM 暴露供探针调用。
- 构建者只写本页目录，不碰注册文件与 leetcode/；提交只 add 本页目录，Built-By 写 Codex 与精确模型。

## 注册建议（Alberto 执行）
- title zh「化学平衡 · 人数不变，人还在跑」/ en "Chemical Equilibrium · Still Moving at Balance"；tags：动态平衡 / Dynamic Equilibrium、勒夏特列 / Le Chatelier、速率相等 / Equal Rates；category chemistry，stage senior。
- CONCEPT-MAP 拟行：#step1 平衡=速率相等、#step2 勒夏特列移动。

## Codex teaching bridge — 2026-10-28

Step 1 now states the observed sequence before the simulation: pure A gives forward events first,
B accumulation lets reverse events catch up, and only then do the headcounts flatten. This
connects the playback controls to the equal-rates conclusion without changing the seeded model.

## Codex disturbance bridge — 2026-10-28

Step 2 now previews the response sequence: settle first, add A, watch forward events briefly lead,
then see reverse events catch up before the new level flattens. The seeded disturbance model is unchanged.

## Codex temperature bridge — 2026-10-28

Step 3 now directs the comparison from baseline to warm/cool conditions and names the measured
quantity: the final B share shows the balance point moving, while speed is a separate question.

## Codex catalyst bridge — 2026-10-28

Step 4 now sequences the comparison from no catalyst to catalyst and asks learners to compare both
time to balance and final B share. This keeps speed and endpoint as separate observed quantities.

## Codex synthesis bridge — 2026-10-28

The final step now maps each preceding interaction to one claim: equal rates explain the flat
line, material shifts balance, temperature changes the endpoint, and a catalyst changes speed only.

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../../../canvas-label-guard.js)（说明见 specs/canvas-label-guard.md），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)
Title and description now start with the search term (titleKey is docTitle); step 0 opens with a definition and the K expression; step 4 ends with a Le Chatelier table; step 6 (worked examples, before the wrap-up) and step 7 (Q&A) are new.
Numbers recomputed from app.js constants: K = 0.02/0.03 = 0.667, 144 A / 96 B of 240; after +30 A, Q = 0.552, new balance 162 / 108. HI example: K = 50, x = 0.7795, [H2] = 0.2205, [HI] = 1.559.
Fixed: the two closing links showed raw slugs ("reaction-rates", "mass-conservation") in both languages. All step-0 to step-4 buttons and readouts tested in English.
Links in: reaction-rates#step5, which-way-reactions-go (now anchored to step 0).

## 2026-12-23 independent review (Claude Code, claude-opus-5-6; a different session from the rewrite)
Examples 1 and 2 recomputed and confirmed. Fixed: example 1 sent readers to step 2 for 162 / 108, but that seeded run settles at 153.4 / 116.6 (now stated); example 1 did not say it leaves out step 0, which uses equal probabilities; step 4 told readers to turn on a catalyst that has no switch; the "Does K change?" header broke inside a word at 390 px.

## 2026-12-23 Claude edition merged and retired (Claude Code, claude-opus-5-6; self-check only)
- Owner decision of 2026-12-23: this page is the main edition; `variants/claude-code/chemical-equilibrium/` is now a redirect here (specs/claude-code-editions.md).
- Borrowed: the history of a single particle (step 0, hidden until the bet is placed); why warming moves K and a catalyst does not, in terms of the barrier in each direction (steps 3 and 4); a worked example of the size of the shift (step 6, example 3).
- Numbers: barriers 30 and 20 kJ/mol, R = 8.314 J/(mol K), 300 → 340 K: factors 4.12 and 2.57, K 0.667 → 1.069, B share 40.0% → 51.7%.
- Not borrowed: the "measure the balance share" temperature lab (step 3 already compares three temperatures) and the reaction-quotient readout (step 6 has it). The old edition used 200 particles and forward/reverse chances of 2% and 3%, the same ratio as here, so the editions agree.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)
- Fixed: example 3 ends at 52% B, while Warm in step 3 ends near 47% (its factors are 1.6 and 1.2); the text now says the two are not the same calculation.
- `tests/core.cjs` is new and derives example 3 from the barriers.
- Checked: placing a bet alone reveals the single-particle strip.

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Search Console showed queries for "10 examples of chemical equilibrium"; the Q&A step now opens with a table of ten.
drawParticles: the last row of dots now ends above the caption line (it was covered at 320 px).

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

The canvas took its height from the height attribute, which it had just overwritten with the pixel height, so on screens with a pixel ratio above 1 it grew on every redraw. The first height is now remembered.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| Push from either side and watch Q return to K | restored in step 2 (labs.js) |
| Balance measured against temperature | restored in step 3 with the barriers of example 3, whose 52% can now be measured |
| Why Q below K means a net forward change | restored in step 2 |
| The bet in step 0 was answered three times above it | the answer now comes after the bet |
| Q used in example 1 before it was defined | defined in step 2, and the Q against K table stands before example 1 |
| Hints repeating the paragraph above them (steps 1, 2, 4) | removed |
