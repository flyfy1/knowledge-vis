# BRIEF: 晶体管是怎么变成逻辑门的 / How a Transistor Becomes a Logic Gate

Path: `computing/foundations/how-a-transistor-becomes-a-gate/`. Stage: senior. Rung 2 of 8 of
`specs/computing-first-principles-series.md` (§3.2, F2). Template essay (content.zh.md + figures + page.json
"layout"), built by `node scripts/build-pages.cjs <dir>`. Written 2026-12-10 under the owner's rule "output first, no
deep research": **every real-world fact below was written from the writer's own knowledge and no source was opened.**
Uncertain figures are rounded or left out. The reviewer should open the rows marked "check" before registration.

## The one question

逻辑门的课总是从“假设有一个与非门”开始。这个门里面到底是什么，凭什么几十亿个它串在一起还不出错？

## Chapters, concepts, models

| # | Chapter | Concept | Lab (model) | Diagram |
|---|---|---|---|---|
| 1 | 需要的只是一个“用电控制电的开关” | — | — | dg-switches (schematic) |
| 2 | 晶体管当开关看：N 管拉低，P 管拉高 | `nmos-pmos-switch` | lab1: one square-law transistor (with CLM) charging a 2 fF node, Euler 0.01 ps; NMOS/PMOS × up/down × gate voltage; closed-form limit | dg-np (schematic) |
| 3 | 一上一下：CMOS 反相器 | `cmos-inverter` | lab2: inverter VTC by bisection on In = Ip; VDD 0.7–1.2 V, PMOS width; VM, gain, peak short-circuit current | dg-inverter (schematic) |
| 4 | 输出为什么比输入更干净 | `logic-level-restoration` | lab3: noise relay, 64 signals × up to 1000 stages, inverter VTC or clipped linear stage, bounded random or worst-case noise; tolerable noise computed by a trapping-interval argument | dg-margin (schematic) |
| 5 | 串联和并联：与非门和或非门 | `cmos-pull-up-pull-down` | lab4: switch-level bench, 8 series/parallel wirings for each network, PMOS/NMOS choice, values 0/1/Z/X/H/L, 8 presets | dg-nand (schematic) |
| 6 | 门为什么要等：电容、扇出和延迟 | `gate-delay-fan-out` | lab5: ring oscillator simulated in time (Heun) with the same devices; N, fan-out, VDD; measured period and supply power | dg-fanout (schematic) |
| 7 | 门为什么发热：每翻一次 ½CV² | — (`dynamic-power` is owned by how-power-reaches-the-cpu ch2; recap + derivation + link) | lab6: capacitor charged through R or the PMOS, energies integrated; reuses lab5's power readout | dg-qv (to scale) |
| 8 | 真机和这个模型差在哪 | — | — | dg-cell (schematic stick diagram) |
| 9 | 前沿在哪（2026 年 12 月） | `cmos-logic-frontier-2026` | — (Landauer sum from bindings) | — |
| 10 | 收尾：看到“功耗、频率、电压”时怎么想 | not a concept | reuses lab5 numbers | — |

5 concepts + frontier. 6 labs, 8 diagrams. content.zh.md = 27,128 characters (`[...s].length`, the method that gives
27,408 for why-we-choose-badly), 10 chapters; content.en.md (about 12,300 words) written as an English essay after
the Chinese.

**Changes from the spec's chapter plan:** none in order; ch4 gained the worst-case/random noise toggle and the
"linear clipped stage with gain > 1 also restores" point; ch5 added the direct-AND preset (weak levels) and the
XOR-needs-two-stages paragraph (monotonicity, brute-forced in the tests); ch7 got its own lab (R vs PMOS charging)
in addition to reusing the ring oscillator; ch10 has four questions. The spec's two-labs-for-ch2 idea (I–V curve)
was folded into lab1's readouts.

## The toy process (TUNED, not from any real process)

VDD 1.0 V; Vtn = |Vtp| = 0.30 V; k(NMOS, unit) = 200 µA/V²; hole mobility = ½ electron mobility, unit PMOS twice as
wide; λ = 0.25 /V; unit inverter input 1.0 fF, own output 0.6 fF; lab node 2 fF. Square law, no subthreshold current,
no body effect, no velocity saturation, fixed capacitances. All stated in the essay's note, the footer and each `.take`.

## Real-world facts (written from memory, not opened; "check" = reviewer please open a source)

| Where | Claim | Status |
|---|---|---|
| ch1 | Zuse Z3 (1941), "a little over two thousand relays", seconds per multiplication | check (usually quoted ~2,600 relays; ~3 s per multiplication) |
| ch1 | ENIAC finished 1945, about 18,000 tubes, about 150 kW; decimal, ten-tube groups per digit (ring counters) | check (17,468 tubes is the usual figure) |
| ch1 | Relay ms, tube µs, transistor ps switching; phone chips "tens of billions" of transistors | order of magnitude only |
| ch1 | ENIAC stored decimal digits | check |
| ch2 | Hole mobility "two to three times" lower in older processes; gap narrowed by strained silicon | check, kept vague |
| ch3 | CMOS proposed 1963 by Frank Wanlass at Fairchild (Wanlass & Sah, ISSCC 1963); mainstream in the 1980s | check |
| ch3 | Intel 4004 (1971) PMOS; 8080 and 8086 NMOS; mainstream processors moved to CMOS from about the mid-1980s | check (80386 was CMOS, I believe) |
| ch5 | Static CMOS XOR "about twelve transistors"; four NAND2 = 16 | 16 is arithmetic; 12 check |
| ch6 | Real short-channel current ~ 1.3th power (alpha-power law, Sakurai & Newton 1990) | check; alpha varies with process |
| ch6 | FO4 as a process speed unit; logical effort, optimal stage effort ~4 | textbook (Weste & Harris) |
| ch7 | Dennard scaling ended around 2005; clocks stalled at a few GHz | consistent with why-chips-are-hard ch4 |
| ch8 | Domino logic used on critical paths of early high-frequency CPUs, rare today | check, kept vague |
| ch8 | Standard cells stack at most three or four series transistors | rule of thumb |
| ch9 | Intel 22 nm tri-gate announced 2011, production 2012 | check |
| ch9 | Samsung 3 nm GAA (nanosheet) production start 2022 | check |
| ch9 | TSMC N2 and Intel 18A (nanosheet) "both say they entered volume production in 2025"; 18A has backside power (PowerVia) | check (company statements) |
| ch9 | IEDM 2023: Intel and TSMC both reported stacked CFET inverters | check |
| ch9 | 2D-material processor of a few thousand transistors, Fudan University team, Nature 2025 | check (I recall "WUJI", RISC-V, ~5,900 MoS₂ transistors) |
| ch9 | imec and makers' roadmaps place CFET around the 2030s, forksheet possibly in between | check, phrased as plans |
| ch9 | "A start-up has claimed a test chip that recovers part of the energy" (adiabatic/reversible) | deliberately unnamed (I believe Vaire Computing, 2025); check before naming |
| ch9 | Landauer limit kT ln2 at 300 K | computed in bindings from k_B (exact SI value) |
| ch9 | "Real small gate ~10⁴ × Landauer" | order-of-magnitude estimate (≈0.1 fF, 0.7 V → ½CV² ≈ 2.5e−17 J) |
| footer | Rabaey et al. 2003; Weste & Harris 2010; Sakurai & Newton 1990; Landauer 1961; Wanlass & Sah 1963; Dennard et al. 1974 | bibliographic details from memory; check |

## Numbers in the prose

All 55 `{=…}` values come from `models.js` through `bindings.cjs` and are re-derived in `tests/models.cjs` by an
independent route: closed forms (threshold-drop limits; the λ = 0 hyperbola V(t) = L − 1/(at + 1/L); the λ → 0
switching-threshold formula; small-signal gain (gm_n + gm_p)/(gds_n + gds_p); RC charging; ½CV²; h(1 − 1/a) for the
clipped linear stage; Landauer), a second square-law implementation with its own RK4 integrators (single node and the
whole ring), brute-force worst-case noise chains (bisection on the amplitude over 4,000 stages) and a second
switch-level evaluator over all 64 pull-up × pull-down pairs. `node scripts/build-pages.cjs --print-bindings <dir>`
lists them. Prose numbers that are lab settings (11 stages, 0.3 V noise, 1 kΩ–100 kΩ) are slider values, not results.

## Links

Live pages linked: switches-that-compute (ch1, ch2, ch11; STC is "the short version"), why-chips-are-hard (ch1, ch2,
ch3, ch4, ch8, ch9, ch11: doping, pn junction, MOSFET/subthreshold, Dennard, FinFET/GAA/CFET, RC delay, frontier),
how-power-reaches-the-cpu (ch2, dynamic power), power-converters (#step2, capacitor), how-a-cpu-runs-a-program.
Must-link ids covered: relay-logic-gates, nand-universality, semiconductor-doping, pn-junction,
mosfet-subthreshold-swing, dennard-scaling, interconnect-rc-delay, finfet-gaa, capacitor, dynamic-power,
real-processor-scale (all via their page anchors). Plain-text siblings (unregistered): F1 《一切是怎么变成 0 和 1 的》 /
How Everything Becomes Zeros and Ones (lead), F3 《从一张真值表到一台运算器》 / From a Truth Table to an Arithmetic Unit
(#links), and "rung 4" for F4 (ch4). **Link them when they are registered.**

## Concepts and aliases

Ids checked free in `atlas/data.js` and `site-registry.json`; every alias and title checked free against all other
pages by `tests/models.cjs`. Spec's "Not" list respected (no 晶体管, MOSFET, 逻辑门, 与非门, 门延迟, 动态功耗 /
dynamic power). Note: "CFET" itself is an alias of `finfet-gaa`, so the frontier concept uses "CFET 反相器" /
"stacked CFET inverter" instead.

Proposed edges (from>to:type, chapter): `relay-logic-gates>nmos-pmos-switch:foundation` (ch1–2),
`mosfet-subthreshold-swing>nmos-pmos-switch:foundation` (ch2), `nmos-pmos-switch>cmos-inverter:foundation` (ch3),
`cmos-inverter>logic-level-restoration:foundation` (ch4), `logic-level-restoration>latch-metastability:connection`
(ch4, the two-inverter loop), `cmos-inverter>cmos-pull-up-pull-down:foundation` (ch5),
`cmos-pull-up-pull-down>nand-universality:connection` (ch5), `capacitor>gate-delay-fan-out:foundation` (ch6),
`gate-delay-fan-out>interconnect-rc-delay:connection` (ch6), `gate-delay-fan-out>dynamic-power:foundation` (ch7),
`dynamic-power>dennard-scaling:connection` (ch7), `finfet-gaa>cmos-logic-frontier-2026:connection` (ch9),
`cmos-logic-frontier-2026>semiconductor-frontier:connection` (ch9).

## Convert at registration

1. **New subtopic `foundations`** (spec §2): add one row to the `computing` list in `pages.config.js`
   (计算的基本原理 / Computing from First Principles) and create `computing/foundations/index.html`. The draft build
   accepted `"subtopic": "foundations"` in REGISTRY.json without it, but registration needs it. F1 and F7 share it.
2. page.json: add `category: computing`, `subtopic: foundations`, `stage: senior`, `status: live`, `path`, `tags`
   (as in REGISTRY.json); add the `page-provenance.json` entry; rebuild.
3. Replace the plain-text F1 / F3 / rung-4 mentions with `[[how-everything-becomes-bits]]`,
   `[[from-truth-tables-to-an-alu]]`, `[[how-circuits-remember-and-take-steps#ch1]]` once those are live.
4. STC per-chapter "读得更深" links (spec §2): STC ch1 → this essay ch2–3; STC ch2 → this essay ch5.
5. Atlas budget: 6 concepts (5 + frontier), as briefed.

## Checks run (2026-12-10, this clone)

- `node scripts/build-pages.cjs <dir>` and `--check`: built, outputs match sources (draft warning expected).
- `node <dir>/tests/models.cjs`: 322/322.
- `NODE_PATH=~/fast/integ-life/integ-games/node_modules node <dir>/tests/browser.cjs` (port 18920, Chrome channel,
  third-party requests aborted; zh 1280, zh 390, en 1280; each lab driven; defaults checked against bindings): 76/76.
- `node tests/google-analytics.cjs`: passed.
- Screenshots looked at: zh 1280 (lab2, lab4, lab5), zh 390 (lab3, lab6, dg-nand), en 1280 (lab1).

Not reviewed yet. Verified-By: (pending)

## Status 2026-12-10 (reviewer, Opus)

Reviewed from own knowledge, no sources opened. An earlier reviewer session had applied a batch of edits
(script left at 16:21: Z3 ~2,600 relays, flagship phone 10–20 billion, ENIAC flip-flops, source/drain wording,
"settled" output levels, VDD 0.7–1 V, Fudan WUJI detail (32-bit RISC-V, ~6,000 MoS₂ FETs), "per transition" wording
in en, provenance lines, version 20261210b). Kept those, except:

- ch9 d1 + footer: reverted the earlier reviewer's "TSMC reported its CFET inverter a year later". Both Intel and
  TSMC showed working stacked CFET inverters at IEDM 2023 (TSMC at 48 nm gate pitch); restored that, zh + en.
- ch4 p8: tightened the inserted "Strictly, … hundreds of millions of gates" aside to two sentences (zh + en).
- ch4 law and summary line: "串上几十亿级 / chained through billions of stages" (a signal never passes through
  billions of gates in series) → "几十亿个门连在一起…不走样 / wired together … without drifting".
- ch9 c2 + footer: named the adiabatic start-up (Vaire Computing, 2025 test-chip claim), still phrased as a claim.
- ch10 q3: "两个不能同时拿到 / you cannot have both" softened to "usually not both in full at one operating point".
- page.json provenance: dropped the "(Fable)" label (two review sessions).

Physics, history (Wanlass 1963, 4004 PMOS, 8080/8086 NMOS, Intel 22 nm 2011/12, Samsung 3 nm GAA 2022, N2/18A 2025
as company claims), XOR 12 T, NAND-over-NOR, ½CV²/CV², ring period 2Nt_p, Landauer and all 55 bound numbers read as
correct. No number changed; tests untouched.

Checks: build + `--check` OK (draft warning expected); `tests/models.cjs` 322/322; `tests/browser.cjs` (port 18945)
76/76. Verdict: ready to register. Verified-By: Claude Opus (reviewer), 2026-12-10.
