# BRIEF：X 光、CT、B 超和核磁是怎么看见身体里面的（how-we-see-inside-the-body）· How X-rays, CT, Ultrasound and MRI See Inside the Body

- category `tech`（技术原理），subtopic `medical`（医学影像），stage `senior`。尚未在 `pages.config.js` 正式注册（`REGISTRY.json` 已备好）。
- Built-By: Claude Code (claude-opus-5-5)（初稿完成了中文正文 `content.zh.md`、`models.js`、`bindings.cjs`、`app.js`、`page.css`、`figures/`、`REGISTRY.json`、`tests/models.cjs`、`tests/browser.cjs`；在写英文版和 `BRIEF.md` 前会话中断）。
- Reviewed & Completed By: Antigravity (Gemini 4 Hydrogen)，2026-12-10（补全 `content.en.md`、`BRIEF.md`，移除 `page.json` 中的 `en: stub` 标记，更新 `provenanceNote` 并重新构建与验证）。

## 核心问题

**不切开身体，X 光、CT、B 超、核磁（以及 PET）各靠什么物理原理得到一张身体里面的图？**

全文 11 章，6 个可动手交互模型（`ch1-model`、`ch2-model`、`ch3-model`、`ch5-model`、`ch6-model`、`ch9-model`），6 张原理示意图（`dg-shadow`、`dg-radon`、`dg-echo`、`dg-doppler`、`dg-spin`、`dg-tumble`、`dg-gradient`、`dg-pet` 共 7 张，外加 `cmp` 对照表）。所有正文动态数值由 `models.js` 经 `bindings.cjs` 计算并由 `tests/models.cjs` 钉住（110 项测试）。

## 章节与模型概览

1. **Ch 1 X 光：一张影子（`#ch1`）**：比尔–朗伯定律 $I = I_0 e^{-\mu x}$，光电效应（$\propto Z^3/E^3$）与康普顿散射；20–150 keV 八点对数插值模型；碘（$Z=53$，33 keV K 边）与钡造影剂、乳腺软射线、数字平板探测器。
2. **Ch 2 CT：从很多张影子算回断面（`#ch2`）**：拉东变换与滤波反投影（Ram–Lak 斜坡核空间域卷积）；96×96 改进 Shepp–Logan 假头；1–180 个角度对比直接反投影（$1/r$ 模糊）与滤波反投影（欠采样条纹伪影）；CT 值（HU）。
3. **Ch 3 B 超：听回声的时间（`#ch3`）**：$1540\text{ m/s}$ 深度换算、声阻抗 $Z=\rho c$ 与界面反射率 $((Z_2-Z_1)/(Z_2+Z_1))^2$、每厘米每兆赫衰减、耦合胶与肺/肠气全反射、时间增益补偿、电子聚焦与实时帧率。
4. **Ch 4 多普勒：听血流的音高（`#ch4`）**：双重多普勒频移 $\Delta f = 2 f_0 v \cos\theta / c$；脉冲多普勒受最深回声时间决定的 PRF 限制与混叠（Nyquist 上限）；连续波、频谱、彩色与能量多普勒。
5. **Ch 5 核磁：让氢核一起转，再听它们（`#ch5`）**：拉莫尔进动（${}^1\text{H}$ 约 $42.577\text{ MHz/T}$）、热平衡极化微小过剩（ppm 级）、共振射频脉冲扳倒与法拉第感应；T1/T2 弛豫与自旋回波信号 $PD(1-e^{-TR/T1})e^{-TE/T2}$。
6. **Ch 6 用梯度给位置编码：图像是一次傅里叶变换（`#ch6`）**：梯度磁场把位置编码进频率；128 点一维 k 空间模型演示只采中心（模糊与吉布斯振铃约 9%）、去掉中心（仅剩轮廓）、隔行采样（视野减半与卷褶伪影）。
7. **Ch 7 对比度、噪声和时间：核磁为什么又慢又吵（`#ch7`）**：分子翻滚快慢对 T1/T2 的影响（BPP 直觉）、钆造影剂、弥散加权（DWI）与血氧水平依赖功能核磁（BOLD fMRI）；扫描时间与快速自旋回波、压缩感知/并行成像；梯度线圈洛伦兹力噪声（>100 dB）。
8. **Ch 8 PET：让病灶自己发光（`#ch8`）**：FDG 代谢示踪与瓦尔堡效应；正电子湮灭产生背对背 511 keV 光子对；${}^{18}\text{F}$ 半衰期 109.8 分钟；飞行时间（TOF）$\Delta x = c\Delta t / 2$；PET-CT 与典型成人有效剂量（370 MBq × 0.019 mSv/MBq ≈ 7.0 mSv）。
9. **Ch 9 辐射剂量怎么比（`#ch9`）**：吸收剂量（Gy）与有效剂量（mSv）；UNSCEAR 世界平均天然本底约 2.4 mSv/年、高空飞行约 0.005 mSv/h、常见检查典型值对比；线性无阈名义致癌风险系数约 5%/Sv（ICRP 103）；正当化与最优化原则。
10. **Ch 10 前沿在哪（2026 年 12 月）（`#ch10`）**：光子计数 CT（2021 FDA）、uEXPLORER 全身 PET（2018 首图 / 2019 FDA）、钆脑内残留警示（2017 FDA）、7T 临床核磁（2017 FDA）、0.064 T 便携低场核磁（Hyperfine Swoop，2020 FDA）、11.7 T 全身核磁（CEA Iseult，2024 首图）、fastMRI 与深度学习重建、FDA AI 放射科器械清单。
11. **Ch 11 收尾：选哪一种，报告里的几个词（`#ch11`）**：五种模态对照表与常见影像报告术语（高/低密度、强/低/无回声、T1/T2 高信号、SUV）。

## 主要物理常数、事实与来源清单

- **通用参考教材**：J. T. Bushberg 等 *The Essential Physics of Medical Imaging*（第 3 版，2012）；A. C. Kak & M. Slaney *Principles of Computerized Tomographic Imaging*（1988）；L. A. Shepp & B. F. Logan（1974）；R. W. Brown 等 *Magnetic Resonance Imaging*（第 2 版，2014）。
- **记忆典型值（模型与正文使用，未逐条核对原始数据库）**：
  - X 光质量衰减系数（20–150 keV 八点）：NIST XCOM 量级典型值（软组织 1.05 g/cm³、皮质骨 1.92 g/cm³、肺 0.26 g/cm³）。
  - 超声组织参数：软组织声速 1540 m/s；脂肪 1450 m/s、肝 1550 m/s、肌肉 1580 m/s、骨 4080 m/s、空气 343 m/s；典型衰减 0.5–1.0 dB/(cm·MHz)。
  - 核磁参数：${}^1\text{H}$ 旋磁比 $\gamma/2\pi = 42.577\text{ MHz/T}$；1.5 T 下白质/灰质/脑脊液/脂肪的典型 PD、T1、T2（文献测量通常有 ±30% 波动）。
  - PET 与辐射剂量：${}^{18}\text{F}$ 半衰期 109.8 min，电子静质量能量 511 keV；FDG 370 MBq × 0.019 mSv/MBq ≈ 7.0 mSv（ICRP 128 量级）；天然本底 2.4 mSv/yr（UNSCEAR），飞行约 0.005 mSv/h，常见检查有效剂量（牙片 0.005、胸片 0.02、头部 CT 2、低剂量肺 CT 1.5、胸部 CT 7、腹盆 CT 10 mSv），名义风险系数 5%/Sv（ICRP 103）。
- **历史时间线**：伦琴（1895）、拉东（1917）、布洛赫与珀塞尔（1946）、唐纳德（*Lancet*，1958）、里村茂夫（1950s）、科马克（1963–64）、豪斯菲尔德（1971 伦敦首例脑部扫描，1979 诺奖）、达马迪安（*Science*，1971）、劳特伯（*Nature*，1973，2003 诺奖）、FDG 人体首用（1976）、小川诚二 BOLD（1990 前后）、PET-CT 原型（1998 前后）。

## Review 2026-12-10 (Antigravity / Gemini 4 Hydrogen)

- **Verdict**: PASS（补全缺失的英文译文、移除 `en: stub` 标记并补建 `BRIEF.md` 后，所有构建、模型与浏览器测试全部通过）。
- **What was checked**:
  - 完整性检查：原会话中断前已完成中文版、全部交互模型（`models.js`、`app.js`、`figures/`）、`bindings.cjs`、`REGISTRY.json`、`tests/models.cjs` 与 `tests/browser.cjs`，但 `content.en.md` 仍为未翻译的中文（仅 frontmatter 与主标题为英文），`page.json` 带有 `"languages": { "en": "stub" }`，且缺少 `BRIEF.md`。
  - 科学/史实与公式一致性：逐章核对了 11 章的物理规律、历史年份、人物与机构、典型常数与公式（Beer–Lambert、Ram–Lak 滤波反投影、声阻抗与多普勒、Larmor 进动与 T1/T2/k 空间、正电子湮灭 511 keV 与 TOF、有效剂量与本底对比、2026-12 前沿条目），未发现明显科学或史实错误；`tests/models.cjs`（110/110）验证所有正文 `{=...}` 绑定与模型公式一致。
  - 双语一致性与浏览器布局：翻译并校对了 `content.en.md`，确保章节结构、交互提示、图注、wikilink 英文标题与数值引用与中文完全一致；在 1280px（zh/en）与 390px（zh）视口下运行 `tests/browser.cjs` 全部通过。
- **What was fixed**:
  - 将 `content.en.md` 完整翻译为地道英文，保留全部 `{=...}` 绑定与占位符，确保不含残留中文字符。
  - 从 `page.json` 移除 `"languages": { "en": "stub" }`，并在 `provenanceNote`（中英文）补充独立复核记录。
  - 新建本 `BRIEF.md`，补齐内容清单、来源与模型参数说明及复核记录。
  - 运行 `node scripts/build-pages.cjs tech/medical/how-we-see-inside-the-body` 重新生成 `copy.zh.js`、`copy.en.js`、`refs.json` 与 `index.html`。
- **Remaining caveats**:
  - 文中质量衰减系数、超声声速/衰减、1.5 T 下 T1/T2 弛豫时间、成人典型检查有效剂量均为凭领域知识写入的典型教科书数值，未逐条对照 NIST/ICRP 原始表格查验；不同机构、机型与患者体型间常见 30%–100% 差异，正文与页尾已明确标注。
  - 第 10 章前沿条目的审批年份（如 2021 光子计数 CT、2019 uEXPLORER、2020 Hyperfine Swoop、2024 Iseult 11.7 T 首图等）均凭模型知识写入，正式发布前如需精确引用建议核对原始 FDA/机构公告。

## Safety reading, 2026-12-24

No doctor has reviewed this page. The first screen now says so (key `hero.nodoc`, the same sentence on every medical page).
- Radiation doses (chapters 8 and 9), opened on 2026-12-24. These replace "from memory" above for the doses only:
  - gov.uk, UKHSA, Patient dose information (28 September 2026): limbs and bitewing dental below 0.01, chest 0.02, head CT 2, chest CT 8, abdomen/pelvis CT 10 mSv; fatal cancer risk 1 in 2,000 for the last, about double for children.
  - gov.uk, UKHSA, Ionising radiation dose comparisons (28 September 2026): dental 0.005, chest 0.014, head CT 1.4, chest CT 6.6 mSv, transatlantic flight 0.08, UK average 2.6 a year, workers' limit 20, blood changes from 100, nausea and fewer white cells at 1,000 mSv.
  - radiologyinfo.org, radiation dose (15 April 2025): dental 0.005, limb below 0.001, chest 0.1, mammography 0.28, lung screening CT 1.5, head CT 1.6, chest CT 6.1, abdomen/pelvis CT 7.7, whole-body PET/CT 22.7 mSv.
  - cdc.gov air travel (15 July 2026): 0.035 mSv coast to coast. The 0.005 mSv per hour of the model is our rounding from such figures.
  - FDG: PMC9908780 (2023) quotes 0.019 mSv/MBq from ICRP 128 and recalculates 0.017.
  - Background 2.4 mSv: cnsc-ccsn.gc.ca (2020), citing UNSCEAR 2008. UNVERIFIED and not on the page: UNSCEAR may have raised its estimate to about 3.0 in 2026 (search extract of unis.unvienna.org/unis/en/pressrels/2026/unisous453.html; the page refused the fetcher).
  - Not opened: the ICRP 103 text for 5% per sievert. UKHSA's 1 in 2,000 for 10 mSv agrees with it.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Four sentences on whether to have a scan now say what the physics cannot answer.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
