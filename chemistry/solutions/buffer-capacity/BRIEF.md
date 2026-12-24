# BRIEF：缓冲溶液（buffer-capacity）· 抵抗酸碱扰动

## 定位

- `slug`: `buffer-capacity`, `category`: `chemistry`, `stage`: `senior`。
- 核心直觉：**HA/A⁻ 的库存先接住外来 H⁺/OH⁻；比值决定当前 pH，总量决定能扛多少。**
- 前置：`acid-base-equilibrium` 的 Ka、共同离子；页面通过链接回收。

## 教学链

1. **看见抵抗**：按钮加入固定 0.01 mol/L 的强酸或强碱；读出 HA/A⁻ 库存、pH 和已中和量，误解反馈说明缓冲不是锁死 pH。
2. **比值决定 pH**：调 pKa 与 `[A⁻]/[HA]`，用 `pH = pKa + log([A⁻]/[HA])` 实算当前读数；提醒 pKa 是酸的身份，稀释不必然改变 pH。
3. **滴定曲线**：同初始 pH 的缓冲液与纯水，曲线由每个外加当量重新计算，不使用预绘制目标曲线。
4. **容量**：固定酸剂量下调总浓度，比较 `ΔpH`；库存更大的溶液移动更小。
5. **边界**：说明理想浓度、固定温度、H–H 近似与忽略水自解离/活度/体积变化。

## 模型与接口

- `window.BUFFER_CAPACITY` 暴露 `pHFromRatio`、`bufferState`、`waterPH`、`titrationSamples`、`capacityResponse`。
- `bufferState` 先按化学计量中和，超出 HA 或 A⁻ 库存才把强酸/强碱视为 excess，并把 pH 推到相应端点。
- 可视化图表和读数都由这些纯函数的结果渲染，随机或动画不是定量来源。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../../../canvas-label-guard.js)（说明见 specs/canvas-label-guard.md），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。

## 2026-12-23 canvas text and pH model (Claude Code, claude-opus-5-6; self-check only)
- Canvas labels come from the string table in both languages; the language is known before the first draw, so the English page no longer draws 酸 / 碱 first.
- Step 2's axis labels were swapped (acid was printed on the base side), and adding acid raised the pH shown for water (10.85 after 0.05 mol/L). `net` is now base minus acid everywhere.
- Excess strong acid used pH = 1 − log c instead of −log c, and water used an invented exponential. `solvePH` now solves the charge balance; tests/core.cjs pins known limits.
- Step 2's sliders end where the chart ends (0.18 mol/L) and the chart marks the current position; step 3 names base when base is added; the pKa slider can represent 4.8.

## 2026-12-23 second review (Claude Code, claude-opus-5-6; reviewer did not write the page)

Corrected in the model: after excess acid, added base rebuilt A⁻ instead of first neutralising the excess, so the state depended on the order of additions; `bufferState` now uses the net amount. The step 0 gauge was upside down. The message no longer says pH moves a little once A⁻ or HA is used up. The step 3 chart follows the dose chosen on the page and marks the current C.
Pinned in tests/core.cjs.
After a dose larger than the buffer, the next opposite dose is said to neutralize the leftover strong acid or base. The percentage no longer runs into the pH gauge on phones.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6; reviewer did not write the page)

The reworked model was checked against a separately written charge-balance solver over all 360 step-2 slider positions: largest pH difference 5e-13, inventories exact in either order of addition. No error found.

## 2026-12-23 merged with the Claude Code edition (Claude Code, claude-opus-5-6)

Owner's decision: one edition per topic. Borrowed, in new words and with this page's own numbers: the comparison with pure water, where the formula comes from and when it fails, capacity ≈ 0.41 × C with the 1/2 → 1/11 argument, the useful range pKa ± 1 with three pairs, why an off-centre ratio resists only one direction, and the blood example.
Not borrowed: the buffer-index chart, the two-beaker drawing and the pair picker; the four interactions here already cover their ideas.
Also new: worked examples, a Q&A step, and a title that says what the page answers. All numbers were computed with app.js or a separate charge-balance solver.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)

Corrected: the dilution answer said that capacity shrinks by the same factor as the concentration, right after an example at 0.0001 mol/L. A charge-balance solver gives acid capacity / C = 0.41 at 0.1, 0.43 at 0.01, 0.57 at 0.001 and 1.47 at 0.0001 mol/L, so the rule now states its limit. The Chinese wrap-up now says, like the English, that buffering is strongest near pKa.
Recomputed and unchanged: 4.62, 5.06, 5.00, 4.79, 4.96, 3.05, 0.41 C, 0.08 C, 7.40, ratio 1.5.

## 2026-12-23 sources for the phosphate and blood numbers (Claude Code, claude-opus-5-6)

Phosphate: Florida State University's table (from A. A. Green, J. Am. Chem. Soc. 55, 2331, 1933) gives an apparent pK2 of 7.20 at zero and 6.81 at 0.10 M total phosphate, so the page now says which concentration "about 6.8" belongs to. Blood: C. Higgins (acutecaretesting.org, 2008) gives about 1.2 mmol/L of dissolved CO2 in arterial plasma, a bicarbonate reference range of 22 to 28 mmol/L and an apparent pK of 6.1; 24 is the usual middle value.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

The note of 2026-12-23 that the four interactions already cover the buffer index was wrong: all of them start at 1:1.

| Loss or fault | Now |
|---|---|
| Buffer index against pH, off-centre ratio, acid and base capacity | restored at the end of step 3 (index-lab.js) |
| Where the ratio formula fails | the same lab: ratio to 0.01, C to 0.001 mol/L, true pH beside the formula |
| What β means; protection in one direction | restored in step 3 and in the question on acid and base |
| HA, A⁻ and conjugate base not explained | explained in the first paragraph |
| Ammonium (pKa 9.25) outside the pKa slider of step 1 | slider to 10 |
