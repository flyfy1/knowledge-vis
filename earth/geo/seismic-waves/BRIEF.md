# BRIEF：地震波探地心（seismic-waves）· Seismic Waves Probing the Earth’s Core
- category `earth`，stage `senior`（均已在 pages.config.js 注册）。Built-By: Claude Sonnet 5.5 via Mini Claude Code（self-check，无独立评审）。模板页 cell-structure + water-cycle；共用生成脚本。可见标识：页脚双语署名（provenance 规范对 Claude 版无明确要求，此处存疑，仅记录）。
- 去重：geology-plate-tectonics 讲板块边界与地震的野外证据（4 步），不含波的传播；reflection-refraction 讲折射。本页是地震波如何探测内部结构，核心不同。
- 核心直觉：P/S 波速不同，S−P 给距离；三圆交会定震中；射线参数守恒使波线弯曲；P 影区与 S 波被液态外核挡住；震级对数标度。

## 步骤（每步五必填项：已知 / 唯一问题 / 输入与求量 / 控件与预期观察 / 适用条件）
0. **P 波与 S 波**
   - 已知：波与速度。
   - 唯一问题：怎样从地震图读出震源距离？
   - 输入与求量：输入 d（20–600 km）；vP=6.5、vS=3.7；求 S−P 与反推距离。
   - 控件操作与预期观察：拖 d、重放 6 s 写出地震图；青 P、橙 S、绿 S−P。
   - 适用条件：地壳恒定波速的近似。
1. **三个台站定震中**
   - 已知：S−P 距离。
   - 唯一问题：怎样确定震中方向？
   - 输入与求量：输入震中 (x, y)、计时误差；求三个台站的 S−P 与距离圆。
   - 控件操作与预期观察：拖震中：三圆交于红点；加误差出现小三角形。
   - 适用条件：平面近似；误差系数 +1/−1/+½。
2. **波线在地球里拐弯**
   - 已知：折射定律。
   - 唯一问题：为什么波线不走直线？
   - 输入与求量：输入出射角 1–89°；求落点角距、走时、最深深度与射线扇空缺。
   - 控件操作与预期观察：拖角度：白线为所选射线；扇中青=只穿地幔、橙=穿地核；小点间有空缺。
   - 适用条件：简化 P 波速度分层，只追踪透射波。
3. **影区与液态外核**
   - 已知：射线扇。
   - 唯一问题：为什么有的距离收不到某种波？
   - 输入与求量：输入 P/S 切换与台站角距离 0–180°；求到达震相与走时。
   - 控件操作与预期观察：切 P/S、拖角距：S 在核幔边界被挡（>~104° 无）；P 影区；PKP 重新出现。
   - 适用条件：模型影区约 93–113°（真实约 104–140°）。
4. **震级与能量**
   - 已知：对数。
   - 唯一问题：震级差 1，能量差多少？
   - 输入与求量：输入 M（2–9.5）；求 E=10^(1.5M+4.8) J 与 TNT 当量。
   - 控件操作与预期观察：拖 M：振幅线每级×10，能量线每级×31.6。
   - 适用条件：经验公式。
5. **读震相**
   - 已知：第 0 步公式。
   - 唯一问题：看到 S−P 能估多远吗？
   - 输入与求量：输入估计距离 20–800 km；检查 ±8%；换一张。
   - 控件操作与预期观察：检查给反馈；换一张清除估计与检查状态；终章含回顾与 3 条互链。
   - 适用条件：5 张预设图。

## 新术语首次出现表
| 术语 | 首现步 | 就近口径 |
|---|---|---|
| P 波 / S 波 | 0 | 压缩波（快）/ 剪切波（慢，不过液体） |
| S−P 时间 | 0 | 两种波到达时间差 |
| 射线参数 p | 2 | r sinθ/v 沿射线不变 |
| 核幔边界 | 2 | 深度约 2891 km，地幔与外核交界 |
| 影区 | 3 | 收不到直达某种波的距离范围 |
| 震级 | 4 | 对数标度，每级振幅×10、能量约×31.6 |

## 模拟设定与模型失配
一维球对称粗略速度分层，只追踪透射波（忽略反射、衍射、内核 S 波），影区角度与真实地球不同（页面如实说明）；示意地震图非实测；探针独立核对 S−P 公式、能量公式、射线参数、射线扇空缺与 S 波不进入外核。

## 技术
纯静态零依赖；读数全部由 app.js 中的纯函数按当前参数实时计算（探针独立手算核对）；中英文字典键集一致；canvas 文字经 t()；DPR/resize 幂等；播放类控件可重放、减弱动态时直接显示终态、页面隐藏时停止。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. The edition written on 2026-11-09 is the better lesson (rays traced shell by shell through a PREM-like Earth, P and S shadow zones with and without a core, the core radius inferred from the shadow), so its text, figures and model are now the page. Everything above this section describes the earlier lesson, by Claude Sonnet.

Kept from the earlier lesson: magnitude and energy (now a table) and reading a seismogram (a worked trace and an exercise, app.js draw8). New: a direct answer, a table of P, S, Love and Rayleigh waves (people search for 'L waves'), travel times from the model, questions.
Corrected: Lehmann inferred an inner core in 1936; that it is solid was shown later.
Anchors: 0 kinds of wave and S − P, 1 epicentre, 2 bending, 3 P shadow and the liquid outer core, 4 magnitude, 5 reading a trace, 6 S shadow and travel times, 7 sizing the core, 8 summary, 9 questions. Shown in the order 0, 1, 5, 4, 2, 3, 6, 7, 9, 8 without step numbers.
Sources opened: OpenStax University Physics 17.2 (speeds, S waves and the liquid core), Michigan Tech (body and surface waves). The USGS page on magnitude could only be read through a search summary (tenfold amplitude, about 32 times the energy).

## 2026-12-23 Independent review of the merge (Claude Code, claude-opus-5-6; the reviewer did not do the merge)

Read: both languages against each other and against the model, and every readout of every control on the live site at 1280 and 390 px (no console errors, no overflow; the same text at both widths).
The magnitude table uses log E = 1.5 M + 4.8 and 4.184 GJ per tonne of TNT, the same as models.js of what-magnitude-means; all five rows agree, and the page now links there.
Corrected: "d = S − P × 8.4" lacked brackets; the core "needs to be a little bigger" was also shown when it was 1000 km too small.
Recomputed without a difference: 8.4 km per second, the 15 km miss for +2 s, layer angles, shadow edges for five core radii.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| Hook: deepest hole against the depth of the centre | restored in the tagline |
| P and S waves defined three times | third definition shortened |
| Magnitude slider of the earlier lesson | covered by what-magnitude-means |
