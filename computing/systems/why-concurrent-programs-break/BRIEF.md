# BRIEF · why-concurrent-programs-break (E2, computing fundamentals series)

Writer: Claude Code (claude-opus-5-6), 2026-12-23. Plan: `computing-fundamentals-series.md` §3.2.

## Chapters (10) and changes from the plan

1 why races are hard to reproduce · 2 mutex · 3 condition variables · 4 deadlock · 5 CAS and ABA · 6 linearizability ·
7 message passing and async/await · 8 cost of locks · 9 frontier (December 2026) · 10 checklist (not registered).

- `+linearizability` is **not registered**: the live concept `linearizability-consistency` (how-machines-agree#ch6)
  already owns the word and its aliases. ch6 links to it and uses a queue, not that page's register.
- Aliases left with their live owners: compare-and-swap (`atomic-instructions`), 竞态条件 / race condition / data race
  (`lost-update-race`), 自旋锁, 原子指令, 内存序, TLA+, priority inversion.
- Title: the plan's "…, and How to Tame Them" became "…: Race Conditions, Locks and Deadlock" (words people search for).
- Bare "CAS" is an alias of `lock-free-cas-aba`, as the plan assigns; "CAS 比较并交换" stays with `atomic-instructions`.
- Added `thread-interleaving-count` (#ch1). Six concepts and the frontier in all.
- ch1 opens with the DynamoDB outage of October 2025 because it is a pure check-then-act case with an official account.

## Labs (6): what is exact and what is my own illustration

| Lab | Model | Check in tests/models.cjs | Own illustration (said on the page) |
|---|---|---|---|
| ch1 every interleaving | two loop-free threads, dynamic programming over schedules | every schedule generated and run by a second implementation; C(2n, n); closed form 1−(1−p)² | the chance p of switching after a step, so also "2 in a million", 1.5 million runs, "200 times a day" |
| ch2 entry protocols | breadth-first search of all states; write buffer and fence versions | second Peterson written from the 1981 note: same state counts | versions "flags only", "turn only" are teaching variants |
| ch3 bounded buffer | exhaustive search under Mesa rules | seeded walks through a separately written bakery reach the same endings | sizes; "all work under the lock is one step" |
| ch4 philosophers | exact Markov chain, tail extrapolated geometrically | state counts by enumeration, 40,000 seeded runs, direct iteration to 20,000 steps | the rule for who acts and the chance of being hungry |
| ch5 ABA | every interleaving of one pop against pop, pop, push | second implementation with explicit retry loops, all three modes; hazard mode also searched in finer steps with a hostile allocator, and shown to fail without the second look or without a fence | allocator hands back the first freed address (worst case); every step visible at once |
| ch6 queue histories | all orders that respect real time | verdicts of the paper (H1 yes, H2 no, H3 yes, H4 no); counts by plain permutations | bar lengths; the starting dots |

8 diagrams from tools/diagrams.cjs, captioned as schematic. ch8 uses Amdahl's formula with example shares.

## Sources (all opened while writing, 2026-12-23)

| Used for | URL |
|---|---|
| ch1 DynamoDB outage: times, stale check, clean-up, manual repair | https://aws.amazon.com/message/101925/ |
| ch1 Therac-25: six accidents 1985–87, races, 8 seconds, not the single cause | https://www.cs.columbia.edu/~junfeng/08fa-e6998/sched/readings/therac25.pdf |
| ch1, ch8 Lu et al. 2008: 105 bugs, 101 with ≤2 threads, 73% | https://www.cs.columbia.edu/~junfeng/10fa-e6998/papers/concurrency-bugs.pdf |
| ch2, ch3 Dijkstra 1965: requirements, Dekker, semaphores | https://www.cs.utexas.edu/~EWD/transcriptions/EWD01xx/EWD123.html |
| ch2 Peterson 1981 | https://zoo.cs.yale.edu/classes/cs323/doc/Peterson.pdf |
| ch2 futex | https://man7.org/linux/man-pages/man2/futex.2.html |
| ch3 Mesa 1980: signal as a hint, while loop | https://research.cs.wisc.edu/areas/os/Qual/papers/mesa.pdf |
| ch3 spurious wakeups | https://pubs.opengroup.org/onlinepubs/9799919799/functions/pthread_cond_wait.html |
| ch3 producer–consumer failures | https://pages.cs.wisc.edu/~remzi/OSTEP/threads-cv.pdf |
| ch4 four conditions, progress plane | Coffman, Elphick, Shoshani 1971 (Fig. 2, credited there to Dijkstra): http://web.archive.org/web/2020id_/https://people.cs.umass.edu/~mcorner/courses/691J/papers/TS/coffman_deadlocks/coffman_deadlocks.pdf |
| ch4 philosophers: 1965 examination, Hoare's name | https://www.cs.utexas.edu/~EWD/transcriptions/EWD10xx/EWD1000.html , https://www.cs.utexas.edu/~EWD/transcriptions/EWD03xx/EWD310.html |
| ch5 hazard pointers 2004; ABA first reported for System/370 | https://www.eecg.utoronto.ca/~amza/ece1747h/papers/hazard_pointers.pdf |
| ch5 counted pointers | https://www.cs.rochester.edu/~scott/papers/1996_PODC_queues.pdf |
| ch6 definition, H1–H4, composition | https://www.cs.columbia.edu/~wing/publications/HerlihyWing90.pdf |
| ch7 CSP 1978; actors 1973 | https://www.cs.cmu.edu/~crary/819-f09/Hoare78.pdf , https://www.ijcai.org/Proceedings/73/Papers/027B.pdf |
| ch7 Go slogan, unbuffered channels; Erlang signals; await | https://go.dev/blog/codelab-share , https://go.dev/ref/spec , https://www.erlang.org/doc/system/ref_man_processes.html , https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function |
| ch7 Tu et al. 2019: 171 bugs, six projects, about 58% | https://songlh.github.io/paper/go-study.pdf |
| ch8 lock convoy: 10 and 50 instructions, thousands with switches, the cure | https://jimgray.azurewebsites.net/papers/convoy%20phenomenon%20rj%202516.pdf |
| ch9 Rust | https://doc.rust-lang.org/nomicon/races.html , https://doc.rust-lang.org/nomicon/send-and-sync.html |
| ch9 Java | https://openjdk.org/jeps/543 , https://openjdk.org/jeps/533 , https://openjdk.org/jeps/525 |
| ch9 Python | https://docs.python.org/3/library/asyncio-task.html , https://docs.python.org/3/whatsnew/3.14.html , https://docs.python.org/3/howto/free-threading-python.html |
| ch9 Go | https://go.dev/doc/go1.25 , https://go.dev/doc/articles/race_detector |
| ch9 CHESS; TLA+ at Amazon; FoundationDB | https://www.usenix.org/legacy/event/osdi08/tech/full_papers/musuvathi/musuvathi.pdf, https://lamport.azurewebsites.net/tla/formal-methods-amazon.pdf , https://www.foundationdb.org/files/fdb-paper.pdf |

Left out because I did not open a source: RCU, NP-completeness of the checking problem, commercial simulation products.

## Proposed edges (from>to:type, chapter)

- process-thread-model>thread-interleaving-count:foundation (ch1) · lost-update-race>thread-interleaving-count:connection (ch1)
- sequential-consistency-store-buffer>thread-interleaving-count:connection (ch1)
- thread-interleaving-count>mutex-critical-section:foundation (ch2) · atomic-instructions>mutex-critical-section:connection (ch2)
- spinlock-scaling>mutex-critical-section:connection (ch2) · tso-weak-ordering-fences>mutex-critical-section:connection (ch2)
- mutex-critical-section>condition-variable-semaphore:foundation (ch3) · mutex-critical-section>deadlock-four-conditions:foundation (ch4)
- markov-chains>deadlock-four-conditions:connection (ch4) · graph-algorithms>deadlock-four-conditions:connection (ch4)
- atomic-instructions>lock-free-cas-aba:foundation (ch5) · contended-cache-line>lock-free-cas-aba:connection (ch5)
- lock-free-cas-aba>linearizability-consistency:connection (ch6)
- redis-event-loop>message-passing-csp-actors:connection (ch7) · nginx-c10k-architecture>message-passing-csp-actors:connection (ch7)
- v8-eventloop-microtasks>message-passing-csp-actors:connection (ch7) · epoll-io-uring>message-passing-csp-actors:connection (ch7)
- amdahl-gustafson-bus-cap>mutex-critical-section:connection (ch8) · false-sharing>mutex-critical-section:connection (ch8)
- thread-interleaving-count>concurrency-frontier:foundation (ch9)

(`markov-chains` and `graph-algorithms` are concept ids as well as page slugs, checked in site-registry.json.)

## Existing pages that should link back

how-an-os-shares-a-cpu (ch6 names this topic in plain text) · how-a-database-keeps-its-promises (ch4, deadlock) ·
how-machines-agree (ch6) · how-cores-share-memory (ch5 and ch10) · how-v8-runs-javascript (ch9) ·
how-redis-answers-in-microseconds (ch1).

## Status 2026-12-23 (writer)

Draft complete in both languages, not registered, not independently reviewed. 10 chapters, 6 labs, 8 diagrams,
31 bound numbers. Results: build 409 keys/lang; `--check` outputs match the sources; tests/models.cjs 200/200;
tests/browser.cjs 421/421 (zh and en at 1280, 390 and 320; zh 320 with reduced motion); tests/google-analytics.cjs
passed. Canvas sweep: 1096 states, no colliding or clipped text. The sweep ran before two SVG label moves, a margin
change in page.css and some wording edits; no canvas code or canvas label changed after it. After the last browser
run, three Chinese strings of Figure 4 changed (axis key and caption); rebuilt and checked, not re-shot.

## Status 2026-12-23 (reviewer)

READY. Corrected in both languages: ch1 (who ran the clean-up in the AWS outage; the switching chance marked as assumed in the
lab), ch5 (hazard pointers need the second look at `top` and a visible announcement; version numbers can wrap), ch6 (basic
operations only; linearization point of successful operations), ch7 (the ticket code fails in 4 of 6 orders, not the lab's 2;
Go pointers sent over a channel; await), ch8 (one lock can still lock out its own holder), ch9 (JDK 28 due March 2027; AWS does
not say whether the DNS part was modelled). Lab 5: the allocator now follows its stated rule in hazard mode too.
Results on the final build: tests/models.cjs 206/206; tests/browser.cjs 493/493 (zh and en at 1280, 390, 320; reduced motion
zh 320 and en 1280); canvas sweep 1096 states, no collisions. JEP 543 checked today: Integrated, JDK 28 in Rampdown Phase One.
Limits: the hazard-pointer checks cover two threads and one announcement slot. They do not cover the full C++ or Java memory model.

Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable), independent reviewer: both editions read in full, main incident, study and version claims against sources, models re-derived, browser and canvas checks rerun

## Status 2026-12-23 (registrar)

Registered as computing/systems, stage senior. All 21 proposed edges added after checking each against its chapter. Back-links added on
how-an-os-shares-a-cpu (ch6), how-a-database-keeps-its-promises (ch4), how-machines-agree (ch6), how-cores-share-memory (ch5, ch10),
how-v8-runs-javascript (ch9) and how-redis-answers-in-microseconds (ch1). Linearizability stays with how-machines-agree.
