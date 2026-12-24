# BRIEF：声音是波（sound-waves）· Sound Is a Wave
- category `physics`，stage `junior`（均已在 pages.config.js 注册）。Built-By: Claude Sonnet 5.5 via Mini Claude Code（self-check，无独立评审）。模板页 cell-structure + water-cycle；共用生成脚本。可见标识：页脚双语署名（provenance 规范对 Claude 版无明确要求，此处存疑，仅记录）。
- 去重：sound-vibration（同批小学）已讲振幅→响度、频率→音高、需要介质、回声测距；本页聚焦波的空间/时间图像、v=fλ、叠加（拍）、谐波音色、声速与温度、频率带，仅响度音高回链，重合约 30%。doppler-effect、standing-wave、resonance 不含这些。
- 核心直觉：疏密传播（质点不随波走）；周期 T=1/f 与波长 λ=v/f，v=fλ；拍频 |f₁−f₂|；谐波决定音色而周期不变；v≈331.3+0.606T 与雷声距离；20 Hz–20 kHz 听域。
- 备注：遵守“声音只用于有教学意义的比较”：本页不播放声音（无 AudioContext），因此没有需要实听验证的内容。

## 步骤（每步五必填项：已知 / 唯一问题 / 输入与求量 / 控件与预期观察 / 适用条件）
0. **一疏一密**
   - 已知：频率、响度（上页）。
   - 唯一问题：声音在空气里传的是什么？
   - 输入与求量：输入 f（100–1000 Hz）、振幅；求 T、λ=v/f、4 m 内波长数。
   - 控件操作与预期观察：拖 f：疏密变密 λ 变短；拖振幅：对比变大间距不变；暂停；动画慢放 250 倍；减弱动态/隐藏时停止。
   - 适用条件：位移夸大，一维线性。
1. **v = fλ**
   - 已知：周期与波长。
   - 唯一问题：周期与波长是什么关系？
   - 输入与求量：输入介质（空气/水/钢）与 f；求 T、λ、f×λ。
   - 控件操作与预期观察：同 f 换介质：上图不变、下图拉长。
   - 适用条件：介质声速取常数。
2. **拍**
   - 已知：叠加原理。
   - 唯一问题：两个相近音为何忽强忽弱？
   - 输入与求量：输入 f₁、f₂（400–480 Hz）；求拍频与平均频率；包络。
   - 控件操作与预期观察：f₂→f₁ 拍变慢，相等时消失；>约 15 Hz 变颤音（人耳特性）。
   - 适用条件：理想正弦叠加。
3. **音色**
   - 已知：正弦与周期。
   - 唯一问题：同一个音为什么听起来不同？
   - 输入与求量：输入模式（纯正弦/奇次/全部）与衰减指数 b（0–3）；求波形与频谱。
   - 控件操作与预期观察：周期恒为 1/220 s，形状随谐波变化。
   - 适用条件：谐波强度 ∝ n^{-b}，12 次。
4. **打雷的距离**
   - 已知：声速。
   - 唯一问题：怎样由间隔算距离？
   - 输入与求量：输入气温（−10…40 ℃）、间隔（0–15 s）；求声速、d=vΔt、光时间。
   - 控件操作与预期观察：约每公里 3 s；温度高声速略大。
   - 适用条件：均匀空气，忽略风与湿度。
5. **听得见的范围**
   - 已知：频率与波长。
   - 唯一问题：声音都听得见吗？
   - 输入与求量：输入对数滑杆频率；分类题（次声/可听/超声）；求波长。
   - 控件操作与预期观察：检查给反馈；下一题清除选择；重来清零；终章含回顾与 3 条互链。
   - 适用条件：典型值，个体差异大。

## 新术语首次出现表
| 术语 | 首现步 | 就近口径 |
|---|---|---|
| 压强 / 疏密 | 0 | 空气被挤紧或拉松的程度 |
| 波长 λ / 频率 f / 周期 T | 0 | 一个疏密的长度 / 每秒疏密数 / 一个疏密的时间 |
| 拍 / 拍频 | 2 | 两近频声叠加忽强忽弱 / |f₁−f₂| |
| 谐波 / 音色 | 3 | n 倍基频的正弦波 / 其强度配比决定的波形 |
| 次声 / 超声 | 5 | 低于 20 Hz / 高于 20 kHz |

## 模拟设定与模型失配
一维线性无损耗，速度常数（空气 343 m/s，温度公式近似）；位移夸大、动画慢放 250 倍；拍与音色由理想正弦和计算（探针验证和差化积恒等式、周期为 1/f、谐波幅度 n^{-b}）；不播放声音，因此没有“未实听”的内容。

## 技术
纯静态零依赖；读数全部由 app.js 中的纯函数按当前参数实时计算（探针独立手算核对）；中英文字典键集一致；canvas 文字经 t()；DPR/resize 幂等；播放类控件可重放、减弱动态时直接显示终态、页面隐藏时停止。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. The edition written on 2026-11-09 is the better lesson (trace film showing that the parcel stays while the pattern moves; three materials on one ruler; decibels; echo), so its text, figures and model are now the page. Everything above this section describes the earlier lesson, by Claude Sonnet.

Kept from the earlier lesson: beats (redrawn in this page's style, model.js beatSum/beatEnv/beatFreq), infrasound/audible/ultrasound (now a table), distance from thunder (now a worked sum). New: a direct answer (mechanical, longitudinal), 440 Hz worked out, a wavelength table, questions.
Anchors: 0 what travels, 1 wavelength and v = fλ, 2 beats, 3 timbre, 4 echo and thunder, 5 frequency and hearing, 6 summary, 7 loudness, 8 questions. Shown in the order 0, 5, 1, 7, 3, 2, 4, 8, 6 without step numbers.
Dropped from the earlier lesson: the band quiz, the roll-off slider for harmonics (the edition has one slider per harmonic). Speed in steel is 5900 m/s (bulk) instead of 5000 m/s (thin rod); the page says so.
Sources opened: OpenStax University Physics 17.1 (transverse and longitudinal in solids), US National Weather Service (thunder: seconds ÷ 5 = miles), Engineering Toolbox (water 1481 m/s at 20 °C). Not opened today: the 20–20,000 Hz range, 85 dB for 8 hours, 5900 m/s in steel (common reference values).

## 2026-12-23 Independent review of the merge (Claude Code, claude-opus-5-6; the reviewer did not do the merge)

Read: both languages against each other and against the model, and every readout of every control on the live site at 1280 and 390 px (no console errors, no overflow; the same text at both widths).
Corrected: the Chinese text had the compression lines run down to the right (they run up to the right, later = further right); a 17 m wavelength is five or six storeys, not "taller than a storey"; "1 components", "0 of a period" and "0.606 × −10" in readouts.
Recomputed without a difference: wavelengths, beats, echo and lightning distances, speed against temperature.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| Frequency axis from 1 Hz to 1 MHz with sources and a sorting question | restored at the end of step 1, with one question; the bars are now what animals hear (LSU table, G. M. Strain) and the notes of a piano |
| Thunder sliders | covered by the echo lab and the lines on thunder |
| Table of bands gave wavelengths before the word is explained | the whole part (anchor bdh) moved behind the wavelength step |
| "The air does not travel along" said three times | cut from the tagline |
