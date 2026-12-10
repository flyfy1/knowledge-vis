# BRIEF · how-an-os-shares-a-cpu (E1, computing fundamentals series)

Writer: Claude Code (claude-opus-5-5), 2026-12-10. Brief: `specs/computing-fundamentals-series.md` §3.1, §3.12.
Rule for this round (lead, 2026-12-10): output first, no deep research. **Nothing below was opened during writing;
every source is named from memory.** The reviewer should open the starred ones before the essay goes live.

## Chapters (10) and changes from the brief

1 进程、线程，和把 CPU 抢回来 (brief ch1 + ch2 merged) · 2 先来先服务与最短作业优先 · 3 时间片轮转：时间片该多长 ·
4 多级反馈队列 · 5 按份额分 · 6 优先级反转 · 7 多核 · 8 代价与边界 · 9 前沿 · 10 机器卡的时候，先问三件事 (not registered).

- Brief ch1 (process) and ch2 (context switch) merged into ch1, so the essay registers at most 5 concepts + the
  frontier (lead's cap). `+context-switch-cost` is **dropped as an id**; its aliases (上下文切换, context switch) moved
  to `process-thread-model`. Checked: no clash with `context-switch-tlb` (which owns 上下文切换 tlb).
- Brief ch3 + ch4 (FCFS/SJF, RR) kept as two chapters but one concept (`scheduling-turnaround-response`, #ch2).

## Labs (6) and anchors

| Lab | Model | Anchor | Held? |
|---|---|---|---|
| ch1 不肯让出 CPU 的程序 | cooperative vs timer preemption, 1 ms ticks | schematic of OSTEP ch6 (limited direct execution); all parameters tuned | n/a (illustrative) |
| ch2 调度器对比台 (central) | FIFO/SJF/STCF/RR/MLFQ on OSTEP ch7 workloads | OSTEP ch7 answers: 20, 110, 50, 103.33, 50; RR q=1 response 1 / turnaround 14 | reproduced exactly from my memory of the chapter; SJF optimality checked by brute force |
| ch3 时间片取多长 | RR + per-switch cost + half-speed warm-up | none; cs = 5 µs and warm-up are tuned | labelled 调出来的参数 |
| ch4 多级反馈队列 | OSTEP ch8 rules 1–5, three levels 10/20/40 ms | OSTEP ch8 (starvation, boost, gaming); numbers are this model's, not OSTEP's figures (OSTEP says the cheat gets "99%"; this model gives 79% with its own rhythm) | qualitative |
| ch5 抽签还是记账 | lottery (seeded) vs stride, tickets 3:2:1, newcomer join | Waldspurger & Weihl 1994/1995; tests pin: stride error < 1 quantum for 3 ticket sets, lottery relative error ~1/√n | pinned for these cases only; no general theorem asserted |
| ch6 一把锁，三个任务 | fixed-priority, one lock, ± inheritance | Sha, Rajkumar, Lehoczky 1990; exact: blocked = rest of CS (+ M without inheritance) | exact |

9 static diagrams (tools/diagrams.cjs). ch8 uses the M/M/1 formula ρ/(1−ρ) (bound numbers 1, 9, 19).

## Sources (from memory, not opened)

- ★ Arpaci-Dusseau & Arpaci-Dusseau, *Operating Systems: Three Easy Pieces*: ch4 processes, ch6 limited direct
  execution, ch7 scheduling intro (all ch2/ch3 worked numbers), ch8 MLFQ (rules, "voodoo constants"), ch9
  proportional share (lottery, stride, CFS), ch10 multiprocessor, ch26 threads.
- Corbató et al., CTSS, 1962; Turing Award 1990.
- ★ Waldspurger & Weihl, "Lottery Scheduling", OSDI 1994; "Stride Scheduling", MIT/LCS tech report, 1995.
- Stoica, Abdel-Wahab et al., EEVDF, mid-1990s (tech report 1995 / RTSS 1996).
- ★ Sha, Rajkumar, Lehoczky, "Priority Inheritance Protocols: An Approach to Real-Time Synchronization", IEEE Trans.
  Computers, 1990.
- ★ Glenn Reeves (JPL), account of the Mars Pathfinder resets, Dec 1997 (via Mike Jones's "What really happened on
  Mars?"). Essay keeps only the structure (bus-management task high, weather-data task low, communication tasks
  medium, watchdog reset, priority inheritance enabled by an uploaded patch); task names hedged.
- Blumofe & Leiserson, work stealing (Cilk), 1990s. Dean & Barroso, "The Tail at Scale", CACM 2013.
- Linux facts (all from memory, each hedged in the text): CFS in 2.6.23 (2007); nice 0 = weight 1024, ~1.25× per
  step; EEVDF default in 6.6 (2023); sched_ext in 6.12 (2024); SCHED_DEADLINE 3.14 (2014); PSI 4.20 (2018); PI
  futexes ~2006; HZ commonly 250 or 1000; load average counts uninterruptible sleep.
- ghOSt (SOSP 2021), Shinjuku and Shenango (NSDI 2019): named only, no numbers quoted.
- Windows 3.x and classic Mac OS were cooperative (common knowledge, not checked).

## Claims I am least sure of (reviewer: check first)

1. Pathfinder details (dates "a few days later", task roles). 2. EEVDF / sched_ext / PSI / SCHED_DEADLINE version
numbers. 3. "Direct cost one to a few µs" and "indirect can be an order of magnitude more". 4. Corbató's Turing
Award citation emphasising time-sharing. 5. Rust async runtimes "some" use work stealing (Tokio does, I believe).

## Convert at registration

- Plain-text mention of the tmux essay (`computing/software/how-tmux-keeps-sessions-alive`, unregistered) in ch1:
  link it as `[[how-tmux-keeps-sessions-alive#ch3|…]]` once live.
- Plain-text mentions of the planned Linux scheduler teardown (angle 3 T4 `how-linux-picks-the-next-task`) in the
  note and ch5, and of the planned concurrency essay (E2 `why-concurrent-programs-break`) in ch6: link once live.

## Proposed edges (from>to:type, chapter)

- interrupt-handling>process-thread-model:foundation (ch1) · context-switch-tlb>process-thread-model:connection (ch1)
- fork-copy-on-write>process-thread-model:connection (ch1) · cache-levels-why>process-thread-model:connection (ch1)
- process-thread-model>scheduling-turnaround-response:foundation (ch2) · scheduling-turnaround-response>multilevel-feedback-queue:foundation (ch4)
- scheduling-turnaround-response>proportional-share-scheduling:connection (ch5) · container-cgroups-cpu-throttling>proportional-share-scheduling:connection (ch5)
- process-thread-model>priority-inversion:foundation (ch6) · numa-two-socket>scheduling-turnaround-response:connection (ch7)
- poisson-process>scheduling-turnaround-response:connection (ch8) · memory-wall-littles-law>scheduling-turnaround-response:connection (ch8)
- proportional-share-scheduling>scheduling-frontier:foundation (ch9)

## Status 2026-12-10 (writer)

Draft complete in both languages; not reviewed. zh 27,415 characters, en about 11,200 words, 10 chapters, 6 labs,
9 diagrams, 66 bound numbers. Checks: `built …: 370 keys/lang, 10 chapters, 24 refs, … 66 bound numbers`;
`--check`: outputs match the sources; tests/models.cjs 351/351; tests/browser.cjs 61/61 (zh 1280, zh 390, en 1280,
port 18927, third-party requests blocked, Chrome channel); tests/google-analytics.cjs passed.
Fixes after a self-review: prose numbers that had been typed as literals (A's finish time in the convoy, the loop's
first run) are now bindings; the SJF/STCF "bound" claim is limited to STCF and to SJF with simultaneous arrivals;
the stride bound is scoped to the 3:2:1 example; Linux CFS internals (tree, 1024, 1.25×) cut and left to T4.

## Status 2026-12-10 (reviewer, Fable)

Read cold in both languages and checked against my own knowledge; no sources opened (round rule). Verdict: sound;
the facts the writer flagged (Linux 6.6 / 6.12 / 3.14 / 4.20, CFS 2.6.23, PI futexes 2006, OSTEP ch. 7 numbers,
M/M/1 1 / 9 / 19, Pathfinder structure, switch-cost magnitudes) all agree with what I know. Changes, zh and en together:

- ch4 gaming: the 79% is over the whole 400 ms and the cheat arrives at 50 ms. New bindings `ch4.gameAt` (50) and
  `ch4.gameOldAfter` (90% = 9 of every 10 ms after arrival); the prose now says why this is 90% and OSTEP's is ~99%
  (OSTEP's cheat uses 99% of a slice; ours uses 9 ms of a 10 ms slice). Tests pin 50, 90% and 79% = 315/400.
- ch4 rule numbering: "the first three rules" described demotion (rule 4); now "rules 1 to 4", and the patches are
  "rule 5 and the present wording of rule 4".
- ch3: "Linux's scheduler has no fixed slice, divides by queue length" was CFS behaviour, not EEVDF; scoped to CFS.
- ch5 EEVDF eligibility (zh "不欠账" read backwards): now "jobs that have not received more than they are entitled to".
- ch6: names VxWorks (Wind River). Which lock it was stays hedged.
- ch7: work stealing takes from the far end of the victim's queue, not "the tail"; "one job" → "one thread at a time".
- ch1: "a few dozen general registers" → "one to a few dozen (plus FP/vector)". ch9 d2: "some chips" report thread hints.
- en ch2: "users … were killed" → the job was killed. zh ch3 take: 直线 → 台阶 (matches en "step").
- New test: convoy + MLFQ (q=10) lands between SJF and FIFO (56.67), which ch4 claims.

Left: the ch9 law/take and the footer still say dates are "from memory, not checked against release records"; true
for this round too. Starred sources remain unopened. Tmux / T4 / E2 plain-text mentions still to link at registration.

## Status 2026-12-10 (reviewer, Opus)

Second independent read of both editions after Fable's pass, from my own knowledge only (no sources opened). Verdict:
ready to register. I checked every bound number against what it claims: OSTEP ch. 7 (20 / 110 / 50 / 103.33 / 50;
RR 1 / 14 against SJF 5 / 10), the brute-force SJF figures (11.6 / 22), M/M/1 (1 / 9 / 19), the ch4 gaming arithmetic
(0.9 × 350 / 400 = 79%, with the OSTEP 99% difference explained in the prose), the ch6 lock timeline, the stride and
lottery √n figures, and all the dates (CTSS 1962, Turing 1990, lottery 1994, stride 1995, Sha et al. 1990, Pathfinder
1997 and VxWorks, PI futexes 2006, CFS 2007, Tail at Scale 2013, 3.14, 4.20, 6.6, 6.12, ghOSt 2021, Shinjuku and
Shenango 2019). The zh and en editions match. One change, zh and en together:
- ch1: the timer example "every 1 to 4 ms" is now scoped to a typical Linux build (Windows' default tick is about 15.6 ms).
Checks: build OK (68 bound numbers); `--check` outputs match the sources; tests/models.cjs 355/355; tests/browser.cjs
61/61 (port 18943).
