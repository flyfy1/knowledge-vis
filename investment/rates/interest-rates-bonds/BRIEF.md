# BRIEF — interest-rates-bonds（利率与债券）

- 驱动问题：利率上升，债券价格为什么跌？
- 阶段：senior；分类：investment。
- 步骤：0 债券是一串现金 → 1 贴现 PV = FV/(1+r)ᵗ（不另建现值页）→ 2 利率滑杆驱动债券现值曲线 → 3 反向机制：新买家要新利率（新利率滑杆）→ 4 久期直觉定性比较（2 年期 vs 10 年期）→ 5 总结 + 模型假设 + 非投资建议 + 许可表。
- 数字：全部虚构示例（5% 票息、1000 面值）；无真实公司、行情与票据；不预测利率走势。
- 桥接：compound-interest（贴现）、supply-demand。
- 许可：定义本站原创；Investor.gov 仅术语对照（译文标注译自 Investor.gov，不代表 SEC 认可）；OpenStax / Saylor / Khan 原文零引用；Wikidata 仅结构化数据。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Search Console, 2026-12-10 to 12-22: 134 impressions over 53 bond queries, average position 39.9. The title already asks the question and stays.
New step 6: a full price calculation at 8% (880.22), a table of prices by rate and maturity, and four questions. Prices recomputed from the discounting formula with annual coupons.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6)

All twelve prices in the table, the 880.22 example and the 5.7% current yield recomputed, all right. Link target what-the-yield-curve-says#ch3 fits. Corrected: the step 4 readout said "the long bond falls further" at every rate, although below 5% both prices rise. The step 4 chart cut off the 10-year curve below about 2.5% (1,379 at 1%); its scale now reaches 1,400.

## 2026-12-23 merged with the Claude Code edition (Claude Code, claude-opus-5-6)

Owner's decision: one edition per topic. Moved: setting an asking price and seeing the buyer's yield to maturity (end of step 3). It shows why the price stops where it does; the two bars here only state it. As text: prices rise a little more than they fall (Q&A).
Not borrowed: the present-value bars and strip (step 2 and the worked example), the three maturities (step 4), and the duration step, because step 4 here deliberately stays with direction and relative size.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)

Corrected: yield to maturity was described as the average yearly return from holding to the end. That is only true if every coupon is reinvested at the same rate, so it is now defined as the rate that makes the payments worth the price. The comparison bond is now said to be equally safe and of the same length, without which there is no single market price.
Recomputed with a separate bisection: yields along the asking-price curve, 73.60 down against 81.11 up.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| Duration as a balance point; what duration is | restored at the end of step 4, with the straight-line estimate beside the exact change |
| Setting your own bond, a bar for each payment's present value | the same lab: coupon rate, years, rate; outline for the amount, filled for its value today |
| New rates below the coupon in step 3 | restored: 1 to 10%, asking price up to 1,240 |
| Where the discount comes from | restored in the readout of step 3 |
| Bond, principal, coupon and maturity not explained | explained in step 0 |
| Quiz on whether prices rise as much as they fall | restored under the duration lab |
