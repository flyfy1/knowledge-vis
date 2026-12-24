# BRIEF：宇宙膨胀

- **页面**：`earth/astronomy/cosmology-expansion/`，lesson，category `earth`、subtopic `astronomy`、stage `university`。
- **正文来源**：`content.zh.md` / `content.en.md`，由 `node scripts/build-pages.cjs earth/astronomy/cosmology-expansion` 生成 `index.html` 与 `i18n.js`。页面文字只改 Markdown。
- **模型**：`model.js`（尺度因子与共动坐标、哈勃定律、带本动速度的模拟星表与过原点最小二乘、弗里德曼方程 H² = H₀²(Ωm/a³ + ΩΛ) 的数值积分、共动距离与回看时间、红移）。教学参数：H₀ = 70 km/s/Mpc、Ωm = 0.3、ΩΛ = 0.7、空间平直、忽略辐射。
- **测试**：`node earth/astronomy/cosmology-expansion/tests/core.cjs`（2026-12-24 共 56,234 项）。每个印在页面上的数都在这里按 `model.js` 重算，并检查双语键一致、占位符一致、页面引用的每个键都存在、每条深链的锚点确实存在。

## 2026-12-24：两版合并，平行版退役

原版（四步滑块切片：尺度因子、哈勃定律、红移、收束）与 `variants/claude-code/cosmology-expansion/`（claude-opus-5-5，2026-11-09，七步完整课）合并。平行版讲得更深、每个数都有模型支撑，因此**以平行版为底**，放到原版地址上；平行版退役为跳转页，步骤编号不变（`scripts/lib/retired-editions.cjs` 里记为 `SAME`）。

**保留下来的（来自平行版，文字逐字搬运，`<strong>` 改成 Markdown 粗体）**

| 步骤 | 内容 |
| --- | --- |
| #step0 | 所有距离乘同一个 a：换参照星系仍然「所有人都在远离我」，膨胀没有中心 |
| #step1 | 从 d = a·χ 推出 v = H₀d，H = (da/dt)/a；哈勃图与速度箭头 |
| #step2 | 本动速度（σ = 300 km/s）下怎样量 H₀：样本越远越准，6 组模拟数据 |
| #step3 | 红移：1 + z = 1/a发，氢 Hα 线从 656.3 nm 被拉到哪里，可见光边界 |
| #step4 | 弗里德曼方程、宇宙年龄、减速到加速的转折、没有暗能量时年龄只有 9.31 Gyr |
| #step5 | 光行距离、共动距离、发出时的距离，以及超过哈勃距离后的超光速退行 |
| #step6 | 收束、公式表、适用范围 |

**新写的（claude-opus-5-6）**

- **#step7「先看答案」**（放在全页最前）：一句话回答「宇宙膨胀是什么意思」，三条公式，外加一张数值表（H₀、哈勃时间 13.97 Gyr、年龄 13.47 Gyr、哈勃距离 4,283 Mpc、q₀ = −0.55）。
- **#step8 算例**：量到 Hα 在 721.9 nm → z = 0.100 → a发 = 0.909 → 距离；再用三种距离对照表说明 z = 0.1 时它们差多少。
- **#step9 问答**：膨胀的中心、原子会不会变大、超光速退行、宇宙年龄、加速还是减速、和多普勒效应的区别（链到《多普勒效应》）。
- 搜索用的标题与描述（`docTitle`：《宇宙膨胀：哈勃定律、红移和宇宙年龄怎么算》/ Cosmic Expansion: Hubble’s Law, Redshift and the Age of the Universe）；h1 仍是平行版的《每一段距离都按同一比例变长》。
- 收尾链接从平行版的四条 `<a>` 改写成 Markdown 的 `[[slug#step|…]]`，因此受 `tests/step-links.cjs` 检查。

**没有保留的**

- 原版的三张玩具画布（尺度尺、哈勃直线、两条正弦波）与那道三选一小测：平行版的六个实验把同样的三件事讲得更准，没有必要再放一遍。原版 `app.js` 的 `properDistance / hubbleVelocity / observedWavelength` 三个函数在 `model.js` 里都有对应的、带单位与积分的版本。
- 原版的 `#step2`（红移）与 `#step3`（收束）编号含义变了：现在 `#step2` 是「量出 H₀」、`#step3` 是红移、`#step6` 是收束。仓库里指向本页的站内链接只用 `#step0` 和 `#step1`（含义不变），所以没有链接因此失效。

**原版的两条外链（先丢了，已补回）**

- 原版 `#step1` 里「远处的距离常用爆炸的白矮星来量」→ `how-stars-live-and-die#ch8`，补进本页 `#step1`。
- 原版 `#step3` 里「膨胀为什么越来越快」→ `what-dark-matter-is#ch11`，补进本页 `#step4`（膨胀史）。
- 两条链接的文字都不再写章号，所以目标页重排时不会说错。平行版原有的四条外链（多普勒、回归与相关、引力透镜、狭义相对论）也改成了 `[[slug#anchor|…]]`；其中《多普勒效应》和《狭义相对论》已经不显示编号步骤，因此标签里的「第 1 步 / 第 0 步」去掉了。

**外部核对（2026-12-24 打开的来源）**

- H₀ = 67.4 ± 0.5 km/s/Mpc、Ωm = 0.315 ± 0.007：Planck 2018 results VI（arXiv:1807.06209，A&A 641, A6, 2020）的摘要。
- H₀ = 73.04 ± 1.04 km/s/Mpc、与 Planck+ΛCDM 相差 5σ：Riess 等，SH0ES（arXiv:2112.04510，v3 2022-07-18）的摘要。
- 宇宙年龄约 138 亿年：ESA「Planck reveals an almost perfect Universe」（2013 存档页，写的是 13.82 billion years）。
- 已知最老恒星的年龄：NASA/Hubble「Hubble Finds Birth Certificate of Oldest Known Star」（2013-03-07，2025-03-20 更新）写的是 HD 140283「as old as 14.5 billion years (plus or minus 0.8 billion years)」，并称它是年龄测定可靠的最老恒星。
- 没有找到可引用的「可观测宇宙半径 465 亿光年」来源，因此页面里不写这个数；问答只用本页模型自己的哈勃距离（139.7 亿光年）。

## 原版 BRIEF（2026-12-24 合并之前）

原版四步滑块页的 brief 原文保留如下，其中 2026-12-23 的 /en/ 语言修复仍然有效（本次重建的页面由 `scripts/build-pages.cjs` 生成，语言同样跟随地址）。

> # 宇宙膨胀 · build brief
> 
> 四步双语切片：尺度因子、哈勃定律、红移与模型边界。
> 
> - 核心 API：`properDistance`、`hubbleVelocity`、`observedWavelength`。
> - 控件联动显示 `d=aχ`、`v=H₀d` 与 `λ=(1+z)λ₀`。
> - 明确区分度规膨胀与从中心爆炸；模型限于均匀、各向同性教学宇宙。
> - 验证：`node tests/core.cjs`、`node --check app.js`，浏览器切换中英并改变旋钮。
> 
> ## 2026-12-23 language of the English address (Claude Code, claude-opus-5-6; self-check only)
> 
> The page under /en/ showed Chinese to every visitor: its script started in Chinese and ignored the address. It now starts in the language of `data-lang-url`, which scripts/build-lang-pages.cjs writes on `<html>`.

