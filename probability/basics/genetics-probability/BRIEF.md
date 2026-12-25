# 遗传与概率 · 交互页 Brief

## 用户承诺

把孟德尔遗传从“背 3:1”还原成一条可追踪的因果链：

`等位基因分离 → 配子相遇 → 基因型 → 显性关系形成表型 → 条件概率倒推`

中英双语、纯静态、无需网络；所有数字由当前控件实时计算。

## 教学链

1. **分离**：切换 `AA / Aa / aa`，看亲本生成带概率的配子；明确 1/2 来自分离。
2. **Punnett 方格**：把配子放到边缘，点选格子追踪其权重；基因型汇总为 1:2:1，表型再合并为 3:1。
3. **独立分配**：对 `AaBb × AaBb` 拖动重组率。`r=50%` 时四种配子各 25%，表型分布为 9:3:3:1；低重组率提供连锁对照。
4. **条件概率**：对 `Aa × Aa` 应用显性、隐性或携带者证据，显示过滤后的新分母和 `P(target | evidence)`。
5. **迁移**：三道题把字母、格子和比例重新连接起来。

## 交互与无障碍

- 滑杆、选择框、按钮都有标签；读数放在 `aria-live` 状态区。
- 颜色只做辅助，格子保留文字基因型和概率，条形图保留文字百分比。
- 窄屏时两列改为单列；语言选择复用 `knowledge-lang`。

## 验收

- `node tests/core.cjs`
- `node --check app.js`
- 手工重点：`Aa × Aa` 得到 1:2:1 / 3:1；`r=50%` 得到 9:3:3:1；显性证据 + Aa 得到 2/3；三题可完成。

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Search Console, 2026-12-10 to 12-22: 78 impressions over the "gamete" queries, average position 40.6. Step 0 now says how to list the gametes of a genotype, with four examples (2, 4, 4 and 8 kinds).

## 2026-12-23 independent review (Claude Code, claude-opus-5-6)

The added list of gametes is right (2, 4, 4 and 8 kinds). Corrected in the older text: the dominant phenotype leaves three cells, not two; the 9 : 3 : 3 : 1 chip rounded to whole numbers and so still showed 9 : 3 : 3 : 1 at r = 40%, and gamete shares could add up to 102%, so both now keep one decimal; the readout for linked genes says that A and B are taken to sit on the same chromosome; three labels on the conditional cards were English on the Chinese page; the phenotype bars had been empty since the page was made (an inline span has no width) and now show; the map legend said darker where the cells get brighter; the filter list showed two remaining cells instead of three; the chapter button had dark text on a dark ground because the page and the shared button used the same colour name.

## 2026-12-23 merged with the Claude Code edition (Claude Code, claude-opus-5-6)

Owner's decision: one edition per topic. Moved: the small batch of offspring (binomial bars and a simulation), now at the end of step 1. It answers the most common misreading of 3:1, and this page had nothing on scatter.
Not borrowed: the gamete-by-gamete draw, the 16-cell square and the linkage step (step 2 here), the test-cross simulation, the probability tree for the next generation.

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)

Recomputed: exactly 1/4 aa 42.2%, 31.1% and 25.8% at n = 4, 8 and 12; none at all 31.6%, 10.0% and 3.2%. Corrected: chances below 0.05% were shown as "0.0%" (for example 6 aa of 6, and 8 or more of 12); they now read "<0.1%". The readout already says that exactly a quarter is impossible when n is not a multiple of 4.

## 2026-12-24 rebuilt on the fuller edition (Claude Code, claude-opus-5-6; self-check only)

Everything above this section describes the earlier lesson. The merge of 2026-12-23 had kept the thinner edition. The page now uses the text, drawings and model of the edition written by claude-opus-5-5 (2026-11-09), revised, plus what only the earlier page had.
Anchors: 0 alleles and segregation, 1 Punnett square, 2 two genes, 3 phenotype back to genotype, 4 check and summary keep their subjects, because other pages link to them. New: 5 small batch, 6 listing gametes, 7 linkage, 8 test cross, 9 ratios and examples, 10 questions. Reading order: 0, 1, 5, 6, 2, 7, 8, 3, 9, 10, 4. Ids in app.js keep the numbers of the old edition.

| Loss, or part of the earlier page | Now |
|---|---|
| Two-gene cross chooser with area diagram | restored, step 2 |
| Test cross with 200 simulated offspring | restored, step 8 |
| Probability tree for the next generation | restored, step 3 |
| Basic terms | restored as a table, step 0 |
| What recombination is | restored, step 7 |
| Scope | restored at the end, step 4 |
| Three links to meiosis | restored, steps 0, 2, 7 |
| Quiz answers printed above the quiz | three new questions; tests check that no answer stands elsewhere |
| Gamete rule with four examples (earlier page) | kept, step 6, as a table |
| Small batch, up to 12, "less than 0.1%" (earlier page) | kept, step 5, on the fuller edition's drawing (n = 1 to 12) |
| Recombination slider (earlier page) | covered by the slider in step 7 |
| Evidence filter (earlier page) | covered by step 3; the "carrier detected" option is left out because its answer is always 1 or 0 |
| Clicking a cell; brightness map of 16 weighted cells (earlier page) | left out: the squares print the genotypes, and step 7 says in words how the cells change |

Corrected in the fuller edition: a chance under 0.05% was shown as 0%; for n = 3, 7 and 11 two counts tie and only one was named; an allele was defined as a copy, not a version; the quiz was answered in the hint above it.
Sources opened: OpenStax Biology 2e 12.1, 12.2, 12.3, 13.1; NHGRI glossary (allele, genotype, phenotype, dominant, carrier); Mendel 1865 in English (mendelweb.org); Reid and Ross 2011 (linkage groups II and V).

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. The exercise says that it is not the risk of a real family.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
