# Computing from first principles (从零造一台计算机) — design

Designer: Claude Code (claude-fable-5-2), 2026-12-10. Status: plan only; no essay written, no site file touched.
Compact by instruction of the lead (writing comes first): gap map, placement, eight briefs, first three.

Request (owner, 2026-12-10), angle 1 of 3: 从基本原理入手去讲解. A bottom-up ladder in which each essay derives the
next layer from the one below, so a reader with no background can rebuild a computer in their head. Angle 2
(breadth: OS, networking, databases, compilers, data structures, security, distributed systems) and angle 3
(teardowns of real software) belong to other designers and are not planned here.

**House style, files, review gate, registration, writer and reviewer templates:** as
`specs/child-development-series.md` §1 and §5, unchanged, with the four differences in §4 below. Not repeated.

**What is verified.** Existing pages, chapter anchors and concept ids below were read from this clone's
`site-registry.json`, each page's `REGISTRY.json` and `atlas/data.js` on 2026-12-10. Every proposed id (`+`) and
every proposed alias was checked against all 1,598 atlas node ids and all registry concept ids and aliases:
no collision, except the aliases listed in §3.9, which stay with their present owners. No source was opened for
this file; every fact in a brief is **designer-unverified** and the writer opens a source before using it.

---

## 1. Gap map

`STC` = `computing/systems/switches-that-compute` (live since 2026-11-11, old `copy.*.js` form, 11 chapters,
about one chapter per rung: it is the one-evening overview of rungs 2–6 and stays as it is). The new essays are
deeper companions that each take one or two of its chapters and derive them properly. They link STC as "the
short version" and never re-own its concepts.

| # | Rung | Existing coverage | Verdict |
|---|---|---|---|
| 0 | What information is: a bit as one yes/no; entropy | `entropy` (`information-entropy`, `cross-entropy`); `tech/networks/how-much-a-wire-can-carry` (Huffman and arithmetic coding, compression as prediction, channel capacity, error-correcting codes); `inside-a-phone` (`hamming-code`, `predictive-compression-entropy`) | **existing: link.** Entropy, compression and channel coding are fully owned. No new essay |
| 1 | Encoding numbers, text, images, sound as bits | STC ch3 `binary-numbers`, ch5 `twos-complement-overflow`, ch10 `floating-point-rounding`; `how-a-cpu-does-math` ch1–4 (IEEE 754 in depth); `sampling` (采样与混叠); `metamerism-rgb-subpixels`. Nothing on text (ASCII, Unicode, UTF-8), hex, bitmaps, file formats, "the same bits mean different things" | **new: F1** |
| 2 | Transistors as switches | `tech/semiconductors/why-chips-are-hard` ch1–3 (`semiconductor-doping`, `pn-junction`, `mosfet-subthreshold-swing`) covers the device physics and manufacturing; STC ch1 uses relays. Nothing on the CMOS pair, why a gate restores its signal, how NAND is laid out from transistors, where delay and power come from | **new: F2** |
| 3 | Boolean logic; gates → adders → ALU | STC ch1 `relay-logic-gates`, ch2 `nand-universality`, ch4 `ripple-carry-adder`, ch8 `mux-alu`. One chapter each: no general method from truth table to circuit, no simplification, no decoder, no fast carry, no multiplier | **new: F3 (deeper companion)** |
| 4 | Memory from feedback; clocks; state machines | STC ch6 `latch-metastability`, ch7 `clock-counter`; `how-memory-talks` (`dram-refresh`, DRAM in depth). Nothing on the edge-triggered flip-flop built from latches, setup and hold, designing a state machine, a RAM array with address decoding | **new: F4 (deeper companion)** |
| 5 | An instruction set and a tiny CPU running a program | STC ch9 `stored-program-machine`; `how-a-cpu-runs-a-program` ch1–5 (`isa-contract`, `riscv-instruction-formats`, `compile-a-loop`, `single-cycle-datapath`, `clock-set-by-slowest`), then pipelines. That essay starts from RISC-V as given and is university stage. Missing: designing a machine from a blank sheet, the control unit as a state machine, microcode, why the conditional jump is the step that makes it a computer | **new: F5 (bridge; links the RISC-V essay as "the real thing")** |
| 6 | Machine code → assembly → a compiled language | `compile-a-loop` (one chapter, RISC-V); `how-llvm-compiles-your-code` and `how-v8-runs-javascript` (teardowns of industrial compilers); `arm64-calling-convention` (one concept). Nothing on the assembler, the stack and function calls, pointers, or how each language construct becomes jumps | **new: F6.** Boundary with angle 2 in §3.9 |
| 7 | What computation is: Turing machines, halting problem | none (no node, no alias for 图灵机, 停机问题, 可计算性) | **new: F7** |
| 8 | Complexity: why some problems are hard, P vs NP | `sorting` (`big-o-notation`); `integer-programming-hardness` in `the-best-under-constraints` (holds the alias NP 完全 / NP-complete); `rsa-encryption`; `what-quantum-computers-do` (`quantum-speedup-limits`, `shor-factoring`, `grover-search`) | **new: F8** |
| — | Above the ladder | `how-a-cpu-guesses-ahead`, `how-cpu-caches-work`, `how-virtual-memory-works`, `how-cores-share-memory`, `how-a-computer-boots`, `how-the-os-talks-to-hardware`, `how-a-computer-is-wired`, `why-compute-waits-for-memory`, `how-a-gpu-computes` | **existing: link** from F5's and F6's last chapters as "where to go next" |

## 2. Placement

| Item | Value |
|---|---|
| Category | `computing` (existing) |
| Subtopic | **new `foundations`** · 计算的基本原理 / Computing from First Principles. One row in the `computing` list of `pages.config.js` plus `computing/foundations/index.html`. Reason: `systems` already has 31 pages, mostly university-stage hardware; a reader looking for "start here" needs a shelf of its own, and F7–F8 are theory, not systems. If the lead prefers no new subtopic: F1–F6 go to `systems`, F7–F8 to `algorithms`. Angle 2's designer may propose subtopics too; the lead merges the two lists |
| Folder | `computing/foundations/<slug>/` |
| Stage | `senior` for all eight (school maths only; no prerequisite outside the ladder) |
| Atlas region | `computing` (default for the category; nothing to add) |
| Kicker | 计算与智能 · 计算的基本原理 · 第 N 层 / 共 8 层 |
| STC | moved nowhere. Each new essay's `.note` says STC is the short version; after wave 1 the registrar adds one "读得更深" link per STC chapter to the matching new essay (STC is old-form: edit `copy.*.js`, one line each) |

**Atlas index budget.** 148,953 of 160,000 bytes (about 11 KB free), and the childhood series (68 concepts,
7–9 KB) and two more computing series are drawing on the same 11 KB. This series: **at most 6 owned concepts
plus one frontier concept per essay**, 55 as briefed (about 6–7 KB). It does not fit beside the others without
compression or a raised limit; the lead decides that before wave 2 of any series. Wave 1 here (20 concepts,
about 2.5 KB) fits.

## 3. The series

Eight essays, bottom-up. Each starts by naming, in one paragraph, the single thing it takes from the essay
below ("上一层给了我们：…") and ends by handing one thing up ("下一层要用它来：…"). Ladder rules on top of
child-development §1:

1. **One running machine.** F3–F6 build the same toy computer, called 小机 / "the Tiny" in this file (the first
   writer of F5 fixes the name and its instruction table in `computing/foundations/TINY.md`; later essays
   follow it): 8-bit data, 8-bit addresses, one accumulator, about 12 instructions. F3 builds its ALU, F4 its
   registers and RAM, F5 the whole machine, F6 writes an assembler and a small compiler for it.
2. **Labs are exact.** Every lab here is a simulation of a defined machine (a gate network, a state machine,
   the Tiny, a Turing machine, a SAT solver), so the "verifiable anchor" is the definition itself:
   `tests/models.cjs` re-derives each quoted result by brute force (all 2ⁿ inputs, or a full run) and never
   from a literal. Real-world numbers (gate delays, transistor counts, record busy-beaver values, solver sizes)
   are dated, sourced in BRIEF.md and kept out of the models.
3. **No evidence-ledger chapter** (that rule is for social science). Its place is taken by a chapter "真机和这个
   模型差在哪" that lists what the toy leaves out and links the existing university-stage essay.
4. The frontier chapter and the usable last chapter (not registered) stay as in §1 of the model spec.
5. Chapter lists are a planning pass; a writer may reorder or merge and reports what changed.

### 3.1 F1 · `computing/foundations/how-everything-becomes-bits/`

**一切是怎么变成 0 和 1 的 / How Everything Becomes Zeros and Ones.**

One question: 一张照片、一句“你好”、一首歌和数字 42，在机器里都是一串 0 和 1。同一种东西怎么装得下这么不同的内容，机器又怎么知道哪串是什么？

Chapters:
1. 一个比特是一次二选一。n bits name 2ⁿ things; twenty questions. Links `information-entropy` for "how many bits
   a message is really worth" (three sentences, no formula). (`+bits-name-things`)
2. 数：位置记数法，二进制和十六进制是同一个数的两种写法。Recap of `binary-numbers` in one paragraph; owns hex and
   "why programmers write 0xFF". (`+hexadecimal-notation`)
3. 负数和小数：一段话加链接 (`twos-complement-overflow`, `ieee754-bit-layout`). 定点数作为桥。 No owned concept.
4. 字：从 ASCII 的 7 位到各国各编各的码，乱码是怎么来的 (GB2312/GBK, Big5, 锟斤拷 as a worked example).
   (`+character-encoding-mojibake`)
5. Unicode 和 UTF-8：码点不是字节；变长编码怎样自己标出边界；一个 emoji 为什么是好几个“字符”。(`+unicode-utf8`)
6. 图：像素格、每通道 8 位、一张 1200 万像素照片未压缩多大；links `metamerism-rgb-subpixels`, `sampling`.
   (`+bitmap-pixels-channels`)
7. 声音：采样率和位深，CD 的 44.1 kHz × 16 位；links `sampling` for aliasing. Shares the concept of ch6 or is
   merged into it if the budget is tight.
8. 同一串位，不同的读法：类型、文件头（魔数）、扩展名；把一段 PNG 当文本打开看到什么。(`+bits-need-interpretation`)
9. 真机差在哪：几乎没有东西是不压缩地存的 → `source-coding-huffman-arithmetic`, `compression-is-prediction`;
   传输要纠错 → `hamming-code`, `reed-solomon`.
10. 前沿（dated）：Unicode 版本与新增字符、UTF-8 在网页中的占比、HDR 和 10 位色、新图像格式。(`+encoding-frontier-2026`)
11. 能用的：看到乱码怎么判断是哪一步解错了；估算一个文件该有多大。

Labs:
- **位检查器.** Type any text; see code points, UTF-8 bytes with the length-marker bits coloured, and the same
  bytes decoded as GBK, Latin-1 and UTF-16. Reproduces 锟斤拷 and "ä½ å¥½" exactly. Tests: round-trip every
  code point in a sample; the mojibake strings are derived, not typed in.
- **一格像素.** A 16×16 image; drag bit depth (1–8 per channel) and size; readouts for bytes and number of
  distinct colours; a "read these bytes as text / as numbers / as pixels" switch on one fixed byte string.
- **猜数.** The reader picks a number below 2ⁿ; the page finds it in exactly n questions and shows the answers
  are its binary digits.

Must-link: `binary-numbers`, `twos-complement-overflow`, `ieee754-bit-layout`, `floating-point-rounding`,
`information-entropy`, `sampling`, `metamerism-rgb-subpixels`, `source-coding-huffman-arithmetic`,
`compression-is-prediction`, `hamming-code`.
Owned (6 + frontier): `+bits-name-things`, `+hexadecimal-notation`, `+character-encoding-mojibake`,
`+unicode-utf8`, `+bitmap-pixels-channels`, `+bits-need-interpretation`, `+encoding-frontier-2026`.
Aliases: 十六进制 / hexadecimal, 字节 / byte, ASCII, Unicode, UTF-8, 乱码 / mojibake, 锟斤拷, GBK, 码点 / code point,
位图 / bitmap, 位深 / bit depth, 魔数 / magic number, 文件格式. Not: 比特 / bit, 二进制 / binary, 像素 (owned elsewhere).

### 3.2 F2 · `computing/foundations/how-a-transistor-becomes-a-gate/`

**晶体管是怎么变成逻辑门的 / How a Transistor Becomes a Logic Gate.**

One question: 逻辑门的课总是从“假设有一个与非门”开始。这个门里面到底是什么，凭什么几十亿个它串在一起还不出错？

Chapters:
1. 需要的只是一个“用电控制电的开关”：继电器、电子管、晶体管做的是同一件事，差在大小、速度和耗电。Links
   `relay-logic-gates`.
2. MOSFET 当开关看：栅极电压在沟道上开或关一条路。Three-sentence recap and links to `semiconductor-doping`,
   `pn-junction`, `mosfet-subthreshold-swing`; this essay does not re-derive the physics. NMOS 拉低好、PMOS 拉高好.
   (`+nmos-pmos-switch`)
3. 一上一下：CMOS 反相器。任何时刻只有一边通，所以静止时几乎不耗电。(`+cmos-inverter`)
4. 输出为什么比输入“更干净”：电压传输曲线、增益大于 1、噪声容限。这是数字电路能串几十亿级的原因，也是“数字”
   这个词的物理含义。(`+logic-level-restoration`)
5. 串联和并联：从反相器到 NAND、NOR；上拉网络和下拉网络互为对偶；为什么 CMOS 天然给出的是“带非”的门，links
   `nand-universality`. (`+cmos-pull-up-pull-down`)
6. 门为什么有延迟：给下一级的栅极电容充电；扇出越大越慢；一条环形振荡器。Links `interconnect-rc-delay`.
   (`+gate-delay-fan-out`)
7. 门为什么发热：每次翻转耗 ½CV²，动态功耗 ∝ C·V²·f，加上漏电。Links `dennard-scaling`.
   Owned by the existing `dynamic-power` (`how-power-reaches-the-cpu` ch2): recap, derive ½CV² from the
   inverter of ch3, and link. No new id.
8. 真机差在哪：传输门、动态逻辑、标准单元库；一个真实 NAND2 单元的版图读法（示意）。
9. 前沿（dated）：FinFET → GAA → CFET，links `finfet-gaa`, `semiconductor-frontier`. (`+cmos-logic-frontier-2026`)
10. 能用的：看到“功耗、频率、电压”三个词时怎么推理（降压为什么最有效，超频为什么要加压）。

Labs:
- **开关级电路台.** Place NMOS/PMOS between VDD, GND and a node; a switch-level simulator (values 0, 1, Z,
  X-for-short-circuit) evaluates it. Presets: inverter, NAND2, NOR2, a broken gate that shorts. Tests: every
  preset's truth table by enumeration; the dual-network property checked for all 2- and 3-input presets.
- **噪声接力.** A chain of N stages with adjustable gain and injected noise: with gain < 1 the signal dies in a
  few stages, with a restoring curve it survives 1,000. Model: iterate a parametrised transfer curve; the
  fixed points and noise margins are computed, not drawn.
- **环形振荡器.** Stages, fan-out and supply voltage set frequency and power with a first-order RC model; shows
  f and C·V²·f moving together. Captioned as a first-order model.

Must-link: `relay-logic-gates`, `nand-universality`, `semiconductor-doping`, `pn-junction`,
`mosfet-subthreshold-swing`, `dennard-scaling`, `interconnect-rc-delay`, `finfet-gaa`, `capacitor`, `dynamic-power`, `real-processor-scale`.
Owned (5 + frontier): `+nmos-pmos-switch`, `+cmos-inverter`, `+logic-level-restoration`,
`+cmos-pull-up-pull-down`, `+gate-delay-fan-out`, `+cmos-logic-frontier-2026`.
Aliases: CMOS, 反相器 / inverter, 噪声容限 / noise margin, 上拉 下拉网络, 扇出 / fan-out,
环形振荡器 / ring oscillator, 数字电路为什么可靠. Not: 晶体管, MOSFET, 逻辑门, 与非门, 门延迟, 动态功耗 / dynamic power (owned elsewhere).

### 3.3 F3 · `computing/foundations/from-truth-tables-to-an-alu/`

**从一张真值表到一台运算器 / From a Truth Table to an Arithmetic Unit.**

One question: 手里只有与、或、非三种门。给我任意一张“输入是什么、输出该是什么”的表，我一定能搭出电路吗？搭出来的加法器能不能再快一点？

Chapters:
1. 布尔代数是一套只有两个值的算术：恒等式、德摩根律，用开关串并联验证。Links `relay-logic-gates`.
   (`+boolean-identities-de-morgan`)
2. 万能配方：任何真值表 → 每个输出为 1 的行写一个与项，再全部或起来。所以与或非足够，links `nand-universality`.
   (`+sum-of-products`)
3. 配方给的电路太大：化简。卡诺图是把相邻的 1 圈在一起；同一个函数的门数可以差几倍。(`+karnaugh-map-minimisation`)
4. 会选路的电路：译码器和多路选择器；它们本身就是“查表”。Links `mux-alu`. (`+decoder-and-lookup`)
5. 加法回顾（一段，links `ripple-carry-adder`），然后问：32 位要等 32 级进位吗？“生成”和“传播”两个信号让进位可以
   提前算：超前进位，延迟从 n 变成 log n。(`+carry-lookahead`)
6. 减法、比较、移位都能借加法器和选择器完成（links `twos-complement-overflow`）；乘法是移位加相加。
   (`+shift-and-add-multiplier`)
7. 拼起来：小机的 8 位 ALU，操作码选功能，标志位（零、进位、负）留给第 5 层做判断。Recap of `mux-alu`, no new id.
8. 真机差在哪：不是人画卡诺图而是综合工具；真实加法器是前缀树；乘法器用华莱士树。Links `how-a-cpu-does-math`.
9. 前沿（dated）：逻辑综合与 AI 辅助电路优化的已演示结果。(`+logic-synthesis-frontier-2026`)
10. 能用的：把一句“当且仅当……”的规则写成表、化简、检查有没有漏掉的情况（代码里的 if 条件同理）。

Labs:
- **真值表 → 电路.** Click outputs of a 3- or 4-input table; the page shows the sum-of-products circuit, the
  minimised one (Quine–McCluskey in `models.js`) and both gate counts. Tests: for all 256 three-input
  functions the minimised circuit equals the table.
- **卡诺图圈一圈.** Reader draws groups; page checks cover and legality and compares with the optimum.
- **进位赛跑.** Ripple vs lookahead on 4–64 bits with unit gate delays; the reader sets the operands and finds
  the worst case (all-propagate) themselves; delay readouts n vs log n. Tests: exhaustive at 8 bits.

Must-link: `relay-logic-gates`, `nand-universality`, `ripple-carry-adder`, `twos-complement-overflow`,
`mux-alu`, `binary-numbers`, F2 `+gate-delay-fan-out`, `big-o-notation`, `ieee754-bit-layout`.
Owned (6 + frontier): `+boolean-identities-de-morgan`, `+sum-of-products`, `+karnaugh-map-minimisation`,
`+decoder-and-lookup`, `+carry-lookahead`, `+shift-and-add-multiplier`, `+logic-synthesis-frontier-2026`.
Aliases: 德摩根律 / De Morgan, 积之和 / sum of products, 组合逻辑 / combinational logic, 卡诺图 / Karnaugh map,
逻辑化简, 译码器 / decoder, 查找表 / lookup table, 超前进位 / carry-lookahead, 乘法器 / multiplier.
Not: 布尔代数, 真值表, 多路选择器, 加法器, 标志位 / flags (owned by STC).

### 3.4 F4 · `computing/foundations/how-circuits-remember-and-take-steps/`

**电路是怎么记住事情、又一步一步往前走的 / How Circuits Remember and Take Steps.**

One question: 第 3 层的电路没有过去：输入一变输出就变。把输出接回输入会发生什么，怎样从这里得到“记忆”和“下一步”？

Chapters:
1. 把线绕回去：两个反相器首尾相接有两个稳定状态。记忆就是反馈。Links F2 `+logic-level-restoration`,
   `latch-metastability` (SR latch recap, one paragraph).
2. 透明的麻烦：电平锁存器在“开着”的时候数据会一路穿过去；两个锁存器一主一从 = 只在时钟沿采样的 D 触发器。
   (`+edge-triggered-flip-flop`)
3. 时钟是全体的节拍；建立时间和保持时间；最长的组合路径决定最高频率。Links `clock-set-by-slowest`,
   `latch-metastability` for what happens when it is violated. (`+setup-hold-timing`)
4. 寄存器、移位寄存器、计数器：一排触发器加一点组合逻辑。Recap of `clock-counter`, no new id.
5. 状态机：状态寄存器 + “下一状态”真值表（用第 3 层的配方造）。完整设计一个：红绿灯带行人按钮，或自动售货机。
   (`+finite-state-machine`)
6. 状态机能认什么、不能认什么：它只有有限个状态，数不清任意多的括号。留给第 7 层的钩子。
   (`+finite-memory-limit`)
7. 很多位的记忆：地址译码器选中一行，RAM 是一张可写的表；小机的 256 字节内存。Links F3 `+decoder-and-lookup`.
   (`+ram-array-address-decode`)
8. 一位可以怎么存：6 管 SRAM 单元 vs 一只电容的 DRAM vs 闪存浮栅，各一段加链接 (`dram-refresh`,
   `what-a-drive-is-made-of`). (`+sram-six-transistor-cell`)
9. 真机差在哪：时钟树与偏斜、跨时钟域与同步器（亚稳态回到正题）、时钟门控。
10. 前沿（dated）：SRAM 微缩停滞、存内计算等，links `memory-frontier-2026`. (`+sequential-logic-frontier-2026`)
11. 能用的：把一个流程（订单、对话、协议）画成状态图，检查有没有死状态和漏掉的输入。

Labs:
- **锁存器与触发器示波器.** D and CLK waveforms the reader draws; outputs of a latch and of a master–slave
  flip-flop side by side (gate-level event simulation with unit delays). Shows the race-through.
- **状态机工坊.** Edit the state table of the traffic light; the page generates next-state logic with F3's
  minimiser, runs it, and flags unreachable and dead states. Tests: generated circuit ≡ table for all
  state × input pairs.
- **时钟拧到头.** A register → adder → register loop (F3's ripple or lookahead adder); raise the clock until the
  sum is sampled wrong. Maximum frequency derived from the path delay; the failing operand pair is found by
  the reader.

Must-link: `latch-metastability`, `clock-counter`, `clock-set-by-slowest`, `dram-refresh`,
`dram-address-mapping`, `mux-alu`, `stored-program-machine`, F2 `+cmos-inverter`, F3 `+sum-of-products`,
`+decoder-and-lookup`, `+carry-lookahead`.
Owned (6 + frontier): `+edge-triggered-flip-flop`, `+setup-hold-timing`, `+finite-state-machine`,
`+finite-memory-limit`, `+ram-array-address-decode`, `+sram-six-transistor-cell`,
`+sequential-logic-frontier-2026`.
Aliases: D 触发器 / D flip-flop, 主从触发器, 建立时间 保持时间 / setup and hold time, 时序逻辑 / sequential logic,
状态机 / state machine, 有限状态自动机 / finite automaton, 状态图, 移位寄存器 / shift register, SRAM, 地址译码,
随机存取存储器. Not: 触发器, flip-flop, 锁存器, 寄存器, 时钟 (owned by STC).

### 3.5 F5 · `computing/foundations/build-a-tiny-computer/`

**从一张白纸设计一台最小的计算机 / Designing the Smallest Computer from a Blank Sheet.**

One question: 运算器会算，内存会记，状态机会走步。还缺哪一样，这堆零件才从“计算器”变成“计算机”？

Chapters:
1. 计算器和计算机差在哪：把“下一步做什么”也存进内存。Recap of `stored-program-machine`, one paragraph.
2. 定指令：小机的十来条指令和它们的编码（4 位操作码 + 8 位地址）；每条都问“去掉它还能不能算”。Links
   `isa-contract`. (`+accumulator-machine-design`)
3. 数据通路：程序计数器、指令寄存器、累加器、ALU、内存，和连接它们的选择器。每条线为什么在那里。
   (`+datapath-control-split`)
4. 控制器是一台状态机：取指、译码、执行三拍，每拍拉高哪几根控制线。Links F4 `+finite-state-machine`.
   (`+control-unit-state-machine`)
5. 控制信号也可以存成一张表：微码。改表就改了指令集。(`+microcode`)
6. 条件跳转：看标志位决定下一条指令。有了它才有循环和判断；没有它，程序多长就只能跑多久。
   (`+conditional-jump-makes-loops`)
7. 跑一个程序：1 加到 10，逐拍看每个寄存器；再跑乘法（重复加）。
8. 输入输出和中断：一个地址其实是一个设备；一段话加链接 (`mmio`, `interrupt-handling`).
9. 它等价于什么：这台机器加上足够的内存，能算任何能算的东西。留给第 7 层的钩子，links F7.
   (`+minimal-instruction-set`) — 一条指令的计算机 (SUBLEQ) 作为极端例子。
10. 真机差在哪：寄存器堆、流水线、缓存、分支预测，各一句加链接 (`single-cycle-datapath`,
    `five-stage-pipeline`, `how-cpu-caches-work`, `how-a-cpu-guesses-ahead`, `real-processor-scale`).
11. 前沿（dated）：开源指令集与自制 CPU（RISC-V、开源流片项目），links `isa-frontier-2026`.
    (`+homebuilt-cpu-frontier-2026`)
12. 能用的：读懂一行反汇编的最小词汇表；“位数”“主频”“指令集”各自指什么。

Labs:
- **小机.** The whole machine on one canvas plus DOM register tiles: step by micro-step, by instruction, or
  run; editable memory; preset programs (sum 1..10, multiply, countdown). Tests: every preset's final state
  from the model; each instruction checked against its definition for all 256 accumulator values.
- **改微码.** The control table is editable; break one bit and see which instruction goes wrong; add a new
  instruction (e.g. `DEC`) by filling one row.
- **拿掉一条.** Remove the conditional jump (or `STORE`) and try to write sum 1..n: the page shows the program
  length growing with n. Then SUBLEQ runs the same sum with one instruction type.

Must-link: `stored-program-machine`, `mux-alu`, `clock-counter`, `isa-contract`, `riscv-instruction-formats`,
`single-cycle-datapath`, `clock-set-by-slowest`, `five-stage-pipeline`, `cisc-risc-micro-ops`, `mmio`,
`interrupt-handling`, `reset-vector`, `real-processor-scale`, F3 and F4 concepts.
Owned (6 + frontier): `+accumulator-machine-design`, `+datapath-control-split`,
`+control-unit-state-machine`, `+microcode`, `+conditional-jump-makes-loops`, `+minimal-instruction-set`,
`+homebuilt-cpu-frontier-2026`.
Aliases: 指令寄存器 / instruction register, 累加器 / accumulator, 控制器, 微码 / microcode, 操作码 / opcode,
条件跳转 / conditional branch, SUBLEQ, 单指令计算机 / one-instruction computer, 自己造 CPU. Not: 存储程序,
程序计数器 / program counter, 取指 译码 执行 (`stored-program-machine`); 数据通路 / datapath, control unit
(`single-cycle-datapath`); 机器码 (`compile-a-loop`).

### 3.6 F6 · `computing/foundations/from-machine-code-to-a-language/`

**从机器码到一门编程语言 / From Machine Code to a Programming Language.**

One question: 小机只认数字。人写的是 `while (n > 0) total = total + n;`。中间每一层翻译各自解决了什么麻烦？

Boundary: this essay is the ladder's rung, done by hand on the Tiny: what each language construct turns into.
How a real compiler is organised (lexing and parsing theory, IR, optimisation passes) belongs to angle 2's
compiler essay and to `how-llvm-compiles-your-code`; here they get a link.

Chapters:
1. 直接写数字有多痛：改一行，后面所有跳转地址全错。
2. 汇编器：助记符和标号；两遍扫描（第一遍记下每个标号的地址，第二遍填进去）。(`+assembler-labels-two-pass`)
3. 变量是地址的名字；数组和指针是“算出来的地址”；越界为什么读到别人的数据。(`+variables-pointers-as-addresses`)
4. 表达式：`a + b * c` 怎样变成一串指令；用栈求值；树的后序遍历。(`+expression-to-stack-code`)
5. `if` 和 `while` 只是比较加跳转。Links `compile-a-loop`, F5 `+conditional-jump-makes-loops`.
   (`+control-flow-as-jumps`)
6. 函数：返回地址放哪；调用栈和栈帧；递归为什么需要栈；栈溢出。Links `recursion-divide`,
   `arm64-calling-convention`. (`+call-stack-frames`)
7. 把 2–6 合起来就是一个编译器：给小机写一个十几行语法的小语言，逐阶段看产物。
8. 解释还是编译；用自己编译自己（自举）；高级语言的“高级”是指离机器远。Links `how-v8-runs-javascript`.
   (`+interpreter-compiler-bootstrap`)
9. 真机差在哪：寄存器分配、优化、链接和加载，各一句加链接 (`llvm-three-phase-ir`,
   `llvm-register-allocation-spill`, `system-call`).
10. 前沿（dated）：内存安全语言的迁移、WebAssembly 作为新的“机器码”、AI 写代码之后编译器的角色。
    (`+language-implementation-frontier-2026`)
11. 能用的：读一段报错的调用栈；判断一个 bug 是在哪一层翻译出的错。

Labs:
- **三栏对照.** Source in the toy language | generated assembly | Tiny machine code, with the F5 simulator
  running underneath; hovering a source token highlights its instructions and bytes. Tests: a corpus of
  programs compiled, run on the simulator and compared with a direct interpreter of the source.
- **调用栈.** Recursive factorial or Fibonacci stepping; frames pushed and popped with their return addresses;
  the reader sets n until the 256-byte memory overflows. Depth at overflow derived from the frame size.
- **汇编器两遍.** Insert a line and watch every label address shift in pass 1 and get patched in pass 2.

Must-link: `compile-a-loop`, `riscv-instruction-formats`, `recursion-divide`, `arm64-calling-convention`,
`llvm-three-phase-ir`, `llvm-o0-alloca-stack`, `llvm-register-allocation-spill`, `system-call`,
F5 concepts, `stored-program-machine`.
Owned (6 + frontier): `+assembler-labels-two-pass`, `+variables-pointers-as-addresses`,
`+expression-to-stack-code`, `+control-flow-as-jumps`, `+call-stack-frames`,
`+interpreter-compiler-bootstrap`, `+language-implementation-frontier-2026`.
Aliases: 汇编 / assembly language, 汇编器 / assembler, 标号 / label, 指针 / pointer, 数组越界, 调用栈 / call stack,
栈帧 / stack frame, 栈溢出 / stack overflow, 返回地址, 解释器 / interpreter, 自举 / self-hosting compiler, 高级语言. Not: bootstrapping (held by `yield-curve-bootstrapping`).
编译器 / compiler is left free for angle 2's compiler essay.

### 3.7 F7 · `computing/foundations/what-computers-cannot-compute/`

**什么是“计算”，有什么是永远算不出来的 / What Computing Is, and What Can Never Be Computed.**

One question: 前六层造出了一台机器。换一种造法能造出更强的吗？有没有一个问题，不是太慢，而是任何机器永远答不了？

Chapters:
1. 1936 年的问题：“按规则机械地算”到底是什么意思。图灵的回答：一条纸带、一个读写头、一张有限的规则表。Links F4
   `+finite-memory-limit` (状态机缺的就是那条无限的纸带). (`+turing-machine`)
2. 动手写几台：加一、判断括号是否配对、二进制加法。
3. 规则表也能写在纸带上：通用图灵机。一台机器模拟所有机器，这就是第 5 层“存储程序”的数学原型。Links
   `stored-program-machine`. (`+universal-turing-machine`)
4. 怎么造都一样强：小机（给足内存）、λ 演算、生命游戏、甚至一条指令的 SUBLEQ 都互相模拟。丘奇–图灵论题是一个
   至今没被推翻的论断，不是定理。(`+church-turing-thesis`)
5. 无穷也分大小：对角线法。程序可以排成一列，函数排不成。所以大多数函数没有程序。(`+diagonal-argument`)
6. 一个具体的算不出来：停机问题。把“判断停不停”的程序喂给它自己的反面，矛盾。一步一步、不跳步地走完证明。
   (`+halting-problem`)
7. 后果：没有完美的杀毒软件、死循环检测器、“这两个程序等价吗”判定器（莱斯定理）；实际工具靠“可能误报”或
   “可能说不知道”绕过去。(`+rice-theorem-undecidability`)
8. 忙碌海狸：5 个状态的机器最多写多少个 1，为什么这个函数增长得比任何可计算函数都快。并入第 6 或第 7 章的概念，
   不单独登记。
9. 常见误解：算不出来 ≠ 太慢；≠ 人脑能而机器不能；量子计算机也算不了停机问题 (links
   `quantum-speedup-limits`)；哥德尔不完备定理与它的关系，一段。
10. 前沿（dated）：BB(5) 的确定（2024，形式化证明）与 BB(6) 的下界；形式化验证在实际软件中的范围。
    (`+computability-frontier-2026`)
11. 能用的：听到“自动证明程序没有 bug”“AI 能判断任何代码是否安全”时该追问的三个问题。

Labs:
- **图灵机.** Tape, head, editable rule table; presets (increment, balanced brackets, binary add, the 2- to
  4-state busy beaver champions). Readouts: steps, tape cells used. Tests: every preset's step count and
  output from a full run; champion values re-derived, not typed.
- **对角线.** An editable grid of 0/1 rows ("programs' answers"); the page builds the flipped diagonal and shows
  it differs from row k at column k whatever the reader edits.
- **你来写停机检测器.** The reader picks a strategy from a menu (run for N steps; detect a repeated
  configuration; pattern rules); the page shows a small machine that defeats each one and the growth of
  machines no fixed N can classify (uses exhaustive runs of all 2- and 3-state machines in `models.js`).

Must-link: `stored-program-machine`, `nand-universality`, F4 `+finite-state-machine`, `+finite-memory-limit`,
F5 `+minimal-instruction-set`, `recursion-divide`, `quantum-speedup-limits`, `big-o-notation`, F8.
Owned (6 + frontier): `+turing-machine`, `+universal-turing-machine`, `+church-turing-thesis`,
`+diagonal-argument`, `+halting-problem`, `+rice-theorem-undecidability`, `+computability-frontier-2026`.
Aliases: 图灵机 / Turing machine, 通用图灵机, 图灵完备 / Turing complete, 丘奇–图灵论题, 可计算性 / computability,
对角线法 / diagonalisation, 不可数 / uncountable, 停机问题 / halting problem, 不可判定 / undecidable,
莱斯定理 / Rice's theorem, 忙碌海狸 / busy beaver, 什么是算法.

### 3.8 F8 · `computing/foundations/why-some-problems-are-hard/`

**为什么有些问题就是难 / Why Some Problems Are Just Hard.**

One question: 排一千万个数只要一眨眼，给三十个城市排一条最短路线却可能算到宇宙结束。两个都“算得出来”，差别到底在哪？

Chapters:
1. 数步数，不数秒：增长的形状。Recap of `big-o-notation`; 多项式和指数的分界，n = 60 时 n³ 与 2ⁿ 各是多少。
   (`+polynomial-vs-exponential`)
2. P：有已知的“聪明办法”的问题。排序、最短路、配对；links `sorting-algorithms`, `shortest-path`.
3. NP：答案难找，但给你一个答案很容易验。数独、排课、装箱、旅行商的“有没有短于 L 的路线”。
   (`+np-verify-vs-find`)
4. 把一个问题翻译成另一个：归约。数独 → SAT，逐格演示。“A 不比 B 难”的精确含义。(`+polynomial-reduction`)
5. 最难的那一批：NP 完全。库克–莱文定理说 SAT 能装下所有 NP 问题；之后成百上千个问题被串成一团，解掉一个就解掉
   全部。Links `integer-programming-hardness`. (`+np-completeness-sat`)
6. P 是否等于 NP：为什么大多数人猜不等，为什么至今证不出来；它不是“算不出来”（对比第 7 层）。(`+p-versus-np`)
7. 难是最坏情况：真实的 SAT 求解器解得动百万变量；随机 3-SAT 在子句/变量比约 4.27 附近突然变难。
   (`+sat-phase-transition-heuristics`)
8. 绕路：近似、启发式、特殊情形、随机化；旅行商的 2-opt 离最优有多远。Links `integer-programming-hardness` (branch and bound) and
   `linear-programming-vertices`.
9. 难也是资源：密码学押注某些问题难 (links `rsa-encryption`, `bits-of-security`, `key-distribution-problem`)；
   分解质因数在 NP 里但没人认为它 NP 完全。
10. 常见误解：NP 不是“非多项式”；量子计算机不能高效解 NP 完全问题 (links `shor-factoring`, `grover-search`,
    `quantum-speedup-limits`)；“NP 难”不等于“实际解不了”。
11. 前沿（dated）：SAT 竞赛规模、已知最好的旅行商最优解规模、P vs NP 的证明障碍。(`+complexity-frontier-2026`)
12. 能用的：遇到一个排班、路线或装箱问题，怎么判断它像不像难问题，以及先试哪种办法。

Labs:
- **验容易，找难.** A subset-sum or graph-colouring instance: the reader checks a given answer in seconds, then
  searches; the page's brute-force counter shows nodes visited doubling per added item. Tests: counts from
  the actual search.
- **数独变成 SAT.** A 4×4 sudoku compiled to clauses (count shown), solved by a small DPLL solver in
  `models.js` with the decision trace visible. Tests: the solver's answers verified against the clauses;
  clause count derived from the encoding.
- **相变.** Random 3-SAT at n = 20–40: slide clauses/variables; curves of fraction satisfiable and median DPLL
  steps (seeded, precomputed in the model and re-derived in tests); the peak sits near the crossover.

Must-link: `big-o-notation`, `sorting-algorithms`, `binary-search`, `shortest-path`, `graph-algorithms`,
`integer-programming-hardness`, `rsa-encryption`, `bits-of-security`, `shor-factoring`, `grover-search`,
`quantum-speedup-limits`, F7 `+halting-problem`, `+turing-machine`.
Owned (6 + frontier): `+polynomial-vs-exponential`, `+np-verify-vs-find`, `+polynomial-reduction`,
`+np-completeness-sat`, `+p-versus-np`, `+sat-phase-transition-heuristics`, `+complexity-frontier-2026`.
Aliases: P 与 NP / P vs NP, 计算复杂性 / computational complexity, 多项式时间 / polynomial time, 指数爆炸,
归约 / reduction, 可满足性 / SAT, 库克–莱文定理 / Cook–Levin, 旅行商问题 / travelling salesman, 子集和, NP 难 / NP-hard,
SAT 求解器 / SAT solver. Not: NP 完全 / NP-complete (alias held by `integer-programming-hardness`; link it), 大 O.

### 3.9 Ownership

| Topic | Owner | Others |
|---|---|---|
| Gates from relays, NAND universality, binary counting, ripple adder, two's complement, SR latch and metastability, counter, mux/ALU overview, stored program | STC (existing) | F1–F5 recap in ≤ 3 sentences and link; F2–F5 own only the deeper step |
| Entropy, compression, channel capacity, error correction | `entropy`, `how-much-a-wire-can-carry`, `inside-a-phone` | F1 links |
| IEEE 754 | `how-a-cpu-does-math` | F1, F3 link |
| Doping, pn junction, MOSFET physics, scaling | `why-chips-are-hard` | F2 links; owns the circuit view only |
| DRAM | `how-memory-talks` | F4 links |
| RISC-V, single-cycle datapath, pipeline | `how-a-cpu-runs-a-program` | F5 links as the real machine |
| Compiler organisation, parsing theory, optimisation | angle 2's compiler essay; `how-llvm-compiles-your-code` | F6 links; owns construct-by-construct translation on the Tiny |
| Data structures, OS, virtual memory, networking, security | angle 2 and existing pages | not on the ladder |
| Finite-state machine | F4 | F5 (control unit), F7 (what it lacks) reuse by name |
| The Tiny (instruction table) | F5, spec file `computing/foundations/TINY.md` | F3 (ALU), F4 (registers, RAM), F6 (target) follow it |
| Undecidable vs intractable | F7 owns "cannot", F8 owns "too slow" | each states the difference once and links |
| Quantum limits | `what-quantum-computers-do` | F7, F8 link |

Aliases already held and not to be reused: 比特 / bit (`information-entropy`), 二进制 / binary (`binary-numbers`),
逻辑门, 布尔代数, 真值表 (`relay-logic-gates`), 晶体管 / MOSFET (`mosfet-subthreshold-swing`), 触发器 / 寄存器 / 时钟
(`clock-counter`), flip-flop (`latch-metastability`, `clock-counter`), 多路选择器 (`mux-alu`), 机器码
(`compile-a-loop`), 像素 (`metamerism-rgb-subpixels`), NP 完全 (`integer-programming-hardness`).

## 4. Production

As child-development §5 (waves, writer brief template, reviewer checklist, single registrar), with these
differences:

1. **Reviewer re-derivation** is by brute force: the reviewer writes an independent evaluator (truth tables,
   a Tiny interpreter, a Turing-machine runner) and compares with `models.js` on every preset.
2. **No evidence ledger and no "在家里" chapter**; replaced as in §3 rules 3–4.
3. **Shared model.** F5's writer publishes `TINY.md` (instruction table, encodings, flag rules) before writing
   prose; F3, F4, F6 copy the table into their own `models.js` (no cross-page imports) and their tests pin it
   against the same vectors.
4. **Proofs are checked as proofs.** F7 ch5–6 and F8 ch4–5: the reviewer confirms that no step is skipped or
   circular and that the informal wording does not claim more than the theorem (the Church–Turing thesis is
   not a theorem; "most experts believe P ≠ NP" is an opinion, dated).

**Waves.**

| Wave | Essays | Why |
|---|---|---|
| 1 (first three) | **F1** how-everything-becomes-bits · **F2** how-a-transistor-becomes-a-gate · **F7** what-computers-cannot-compute | The three rungs with no existing page at all, and the bottom and top of the ladder. They are independent of the Tiny, so three writers can start today without waiting on a shared spec, and none overlaps STC |
| 2 | **F5** build-a-tiny-computer (publishes `TINY.md` first) · **F3** from-truth-tables-to-an-alu · **F8** why-some-problems-are-hard | F5 fixes the machine; F3 builds its ALU to that table; F8 follows F7 |
| 3 | **F4** how-circuits-remember-and-take-steps · **F6** from-machine-code-to-a-language | F4 and F6 need the Tiny; F6 reuses F5's simulator. With these, `foundations` has 8 live pages |

If strict reading order matters more than parallel starts, the alternative first three are F1, F2, F3; the cost
is that F3 must then fix the Tiny's ALU operations and flags itself and F5 inherits them.

After wave 3 the registrar adds a "计算的基本原理 · 8 层" reading-order strip to `computing/foundations/index.html`
listing F1 → F8 with STC as the short version, and the per-chapter "读得更深" links in STC.
