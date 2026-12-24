# BRIEF：立体几何（solid-geometry）· Solid Geometry
- category `math`，stage `junior`（均已在 pages.config.js 注册）。Built-By: Claude Sonnet 5.5 via Mini Claude Code（self-check，无独立评审）。模板页 cell-structure + water-cycle；共用生成脚本。可见标识：页脚双语署名（provenance 规范对 Claude 版无明确要求，此处存疑，仅记录）。
- 去重：three-views（同批初中）讲正/左/俯视图；space-diagonal 是已登记的 3D 试验页（长方体对角线）；本页是欧拉公式、表面积体积缩放、平面截面、切片求体积、展开图，核心不同（重合 <15%）。
- 核心直觉：V−E+F=2；S∝k²、V∝k³；平面截立方体 3–6 边形（垂直体对角线 三角形→正六边形→三角形）；切片法金字塔 1/3；展开图滚动法。

## 步骤（每步五必填项：已知 / 唯一问题 / 输入与求量 / 控件与预期观察 / 适用条件）
0. **点线面**
   - 已知：立方体。
   - 唯一问题：立体的骨架有何规律？
   - 输入与求量：输入立体（立方体/四棱锥/三棱柱）、左右转、上下转；求 V、E、F。
   - 控件操作与预期观察：转动改变视角；V−E+F 恒为 2。
   - 适用条件：凸多面体无洞；正交投影。
1. **表面积与体积**
   - 已知：长方体公式。
   - 唯一问题：放大 k 倍面积体积各变几倍？
   - 输入与求量：输入长宽高（1–5）、k（1–3）；求 S、V 与比值。
   - 控件操作与预期观察：k=2：S′=4S、V′=8V。
   - 适用条件：长方体。
2. **一刀切下去**
   - 已知：截面。
   - 唯一问题：截面是什么形状？
   - 输入与求量：输入三种切法与位置（0–1）、旋转；求边数、名称、面积。
   - 控件操作与预期观察：垂直体对角线：3→6→3，中点正六边形面积 1.299；平行面恒为正方形。
   - 适用条件：单位立方体。
3. **能切出几边形**
   - 已知：截面。
   - 唯一问题：最多几条边？哪些能做到？
   - 输入与求量：输入法线 (nx, ny, 1)、位置；记录 3/4/5/6 边是否出现。
   - 控件操作与预期观察：找全四种亮四个框；清除重来；仅计位置在两端之外。
   - 适用条件：最多 6 边（6 个面）。
4. **金字塔的体积**
   - 已知：面积。
   - 唯一问题：为何是 1/3？
   - 输入与求量：输入层数 k（1–50）、H；求中点法估计 vs H/3。
   - 控件操作与预期观察：k 增大蓝色阶梯贴近橙曲线，估计→H/3。
   - 适用条件：底 1×1。
5. **展开图**
   - 已知：立方体。
   - 唯一问题：能折成立方体吗？
   - 输入与求量：输入判断；检查；下一张；重来。
   - 控件操作与预期观察：7 张预设（4 张能折、3 张不能）；检查给理由；下一张清除；终章含回顾与 3 条互链。
   - 适用条件：滚动法仅适用 6 格。

## 新术语首次出现表
| 术语 | 首现步 | 就近口径 |
|---|---|---|
| 顶点 / 棱 / 面 | 0 | V、E、F |
| 欧拉公式 | 0 | V−E+F=2 |
| 表面积 / 体积 | 1 | 所有面的面积和 / 占据的空间 |
| 截面 | 2 | 平面与立体相交的平面图形 |
| 体对角线 | 2 | 立方体相对顶点的连线 |
| 展开图 | 5 | 展平后相连的方格图 |

## 模拟设定与模型失配
纯几何计算（交点精确、无随机）；探针独立核对欧拉数、各类截面面积（正方形 1、矩形 √2、正六边形 3√3/4、角上三角形 0.2165）、截面边数集合 {3,4,5,6}、展开图滚动分类与切片估计。

## 技术
纯静态零依赖；读数全部由 app.js 中的纯函数按当前参数实时计算（探针独立手算核对）；中英文字典键集一致；canvas 文字经 t()；DPR/resize 幂等；播放类控件可重放、减弱动态时直接显示终态、页面隐藏时停止。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)
Title and description start with the search term (titleKey is docTitle); step 0 opens with a definition and a formula table; step 6 (worked examples) and step 7 (Q&A) are new.
Numbers recomputed: 3×2×2 box S = 32, V = 12, k = 2 gives 128 and 96; pyramid 6×6×4 gives 48, slant 5, 96; r = 3, h = 6 gives 54π, 36π, 18π. The (1,1,1) section turns from triangle to hexagon at positions 1/3 and 2/3 (app.js `section`).
Links in: similarity-scaling#step2.

## 2026-12-23 second review (Claude Code, claude-opus-5-6; reviewer did not write the page)

Corrected: step 3 called the pentagon the hardest section to find; on the slider grid the hexagon is rarest (28,611 positions: 10,248 triangles, 10,483 quadrilaterals, 5,480 pentagons, 2,400 hexagons) and needs both tilts and a position near the middle. The hexagon area is given as 3√3/4 ≈ 1.30, matching the readout. The first-view angles match the sliders (35°, 30°).
Recomputed and unchanged: formula table, the three worked examples, all seven nets, slice volumes.
On 320 px screens the four side-count boxes now fit the drawing, and the pyramid label sits below its base line.

## 2026-12-23 Claude edition merged and retired (Claude Code, claude-opus-5-6; self-check only)
- Owner decision of 2026-12-23: this page is the main edition; `variants/claude-code/solid-geometry/` is now a redirect here (specs/claude-code-editions.md).
- Borrowed: the cube split into three identical pyramids, as a lab in step 4 (it shows the third without a sum); why the tip may slide sideways and the height may differ (text, step 4); Euler's formula with a corner cut off (still 2) and for a frame with a hole (0) (text, step 0).
- Not borrowed: the painted cube (a counting puzzle, not needed here), cuts at any angle (steps 2 and 3 have them), the slab stack (step 4 has it), a second net quiz (step 5 has seven nets).
- `tests/core.cjs` (new) checks the three volumes, that the pieces are congruent and fill the cube, and both Euler counts.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6; reviewer did not write the page)

The 2026-12-23 corrections were recounted: 28,611 slider positions give 10,248 triangles, 10,483 quadrilaterals, 5,480 pentagons and 2,400 hexagons; x = ±1, y = ±1 gives the widest hexagon range (positions 34 to 66). No error found.

## 2026-12-24 lost labs restored (Claude Code, claude-opus-5-6; self-check only)

Replaces the "Not borrowed" line of 2026-12-23. `tests/core.cjs` checks every number and claim below.

| Loss | State |
|---|---|
| Lab: painted cube | restored, step 1 (`cv1b`): n from 2 to 8 and "pull apart"; the turning slider is left out |
| Lab: fold the net | restored inside the step 5 quiz (`cv5`): guess, check, then fold with a slider; now all 11 nets and 5 shapes that fail |
| Lab: true shape and area curve | restored inside the step 2 picture (`cv2`); no sweep animation, the whole curve is drawn |
| Lab: push the apex sideways | restored as a slider on the step 4 slices (`cv4`) |
| Lab: more solids | the cube with a corner cut off and the frame are restored in step 0, since they carry the lesson (2 stays, a hole gives 0); pentagonal prism and octahedron left out, they only repeat "2" |
| Text: painted-cube counts | restored, step 1 |
| Text: quick net test | restored, step 5, with the case it misses (a row of four with both other squares on one side) |
| Text: cap on the sides for other solids | restored, step 3, limited to convex solids; the octahedron shows that the cap is not always reached |
| Weaker: "at most 6 sides" given before the search | the reason now follows the lab |

Errors corrected: two of the four real nets in the old quiz were the same net (one turned by 90°); pressing Check several times counted the same answer several times; the plane position in steps 2 and 3 read 30 instead of 0.3 once its slider was moved.
- A separate agent compared the old and new pages in a browser on 2026-12-24. Corrected afterwards: normal and space diagonal are explained in step 2, false nets can leave more than one face open, the slice error is no longer shown as 0, the last link goes to the space diagonal page, and the slanted cut opens at an angle where it can be seen.
