# BRIEF — how-machines-agree

## Status 2026-12-10
Draft completed (`content.zh.md`, `content.en.md`, `models.js`, `app.js`, `bindings.cjs`, `REGISTRY.json`, `page.json`, `figures/*`, `tests/models.cjs`, `tests/browser.cjs`); `build-pages.cjs` and `models.cjs` / `browser.cjs` verified; pending independent review and registration.

## Provenance
- Chinese prose (`content.zh.md`), `models.js`, `page.css`, and static/lab figure HTML (`figures/*.html`) were initially drafted by Claude Code from model knowledge.
- English prose (`content.en.md`), runtime (`app.js`), prose bindings (`bindings.cjs`), `REGISTRY.json`, `BRIEF.md`, and test suites (`tests/models.cjs`, `tests/browser.cjs`) were completed from model knowledge by Antigravity (Gemini 4 Hydrogen).
- Per owner rule (2026-12-10, "output first, no deep research"), historical papers, years, and venues were written from model knowledge without reopening original PDFs; they are marked `[recalled]` below and await independent verification. All numerical claims produced by the six interactive labs and `{=...}` bindings are computed by `models.js` and marked `[verified by code]`.

## Models & Bindings (`[verified by code]`)
1. **Ch. 3 Quorum Arithmetic (`quorumUp`, `overlap`, `majority`)**: Binomial probability of failing to reach a majority quorum at independent per-node crash probability `p = 0.05` (`ch3.d1`–`ch3.d7`, `ch3.r35`).
2. **Ch. 4 Split Votes (`contestProb`, `electionTrials`)**: Analytical contested-round probability `1 - (1 - d/R)^m` compared against 400-trial runs on the Ch. 5 Raft simulator (`ch4.f150`, `ch4.f25`, `ch4.f300`, `ch4.s150c`, `ch4.s150x`, `ch4.t150`, `ch4.t25`, `ch4.t5`, `ch4.t300`).
3. **Ch. 5 Five-Node Raft Simulator (`raftNew`, `tick`, `fig8`, `chaos`)**: Integer-millisecond Raft simulator following Figure 2 of Ongaro & Ousterhout (2014) — 50 ms heartbeats, 150–300 ms randomized election timeouts, 8–20 ms per-message random one-way delay. Checked across 40 7-second random chaos seeds (`ch5.runs`, `ch5.viol`, `ch5.urand`) and scripted Figure 8 replay (`ch5.uviol`).
4. **Ch. 6 Linearizability Checker (`orders`, `linearizable`, `sequential`)**: Exhaustive DFS over single-register operation histories (`HIST.ok`, `HIST.stale`, `HIST.invert`, `ch6.okc`).
5. **Ch. 7 CAP & PACELC (`capRaft`, `capLww`, `commitLatency`)**: 1.2 s partition comparing the Ch. 5 Raft cluster (`ch7.aT`, `ch7.bR`, `ch7.bA`) against a read-modify-write last-writer-wins counter and CRDT counter (`ch7.tot`, `ch7.lww`, `ch7.crdt`), plus geo-replicated commit latency (`ch7.geo`, `ch7.geo2`).
6. **Ch. 8 Lamport Clocks & Leases (`lamport`, `lease`, `safeLease`)**: Lamport clock trace (`ch8.l1`, `ch8.l3a`, `ch8.l3b`) and real-time lease overlap under clock drift `rho` and post-check `pause` (`ch8.end`, `ch8.nw`, `ch8.ans`, `ch8.gap`, `ch8.safe`).

## Claims & Sources (`[recalled]` unless marked otherwise)
- Lamport (1978), *Time, Clocks, and the Ordering of Events in a Distributed System*, CACM — logical clocks, happens-before, state machine replication `[recalled]`.
- Gray (1978), *Notes on Data Base Operating Systems* — "Two Generals" naming (problem circulating by 1975) `[recalled]`.
- Lamport (1979), *How to Make a Multiprocessor Computer That Correctly Executes Multiprocess Programs*, IEEE TC (cited as 1979 in prose) — sequential consistency `[recalled]`.
- Ben-Or (1983), PODC — randomized consensus `[recalled]`.
- Fischer, Lynch, Paterson (1985), *Impossibility of Distributed Consensus with One Faulty Process*, J. ACM — FLP impossibility `[recalled]`.
- Dwork, Lynch, Stockmeyer (1988), *Consensus in the Presence of Partial Synchrony*, J. ACM — partial synchrony `[recalled]`.
- Oki, Liskov (1988), *Viewstamped Replication*, PODC `[recalled]`.
- Gray, Cheriton (1989), *Leases: An Efficient Fault-Tolerant Mechanism for Distributed File Cache Consistency*, SOSP `[recalled]`.
- Schneider (1990), *Implementing Fault-Tolerant Services Using the State Machine Approach*, ACM Computing Surveys `[recalled]`.
- Herlihy, Wing (1990), *Linearizability: A Correctness Condition for Concurrent Objects*, TOPLAS `[recalled]`.
- Chandra, Toueg (1996), *Unreliable Failure Detectors for Reliable Distributed Systems*, J. ACM `[recalled]`.
- Lamport (1998), *The Part-Time Parliament*, TOCS; Lamport (2001), *Paxos Made Simple* `[recalled]`.
- Brewer (2000), PODC keynote; Brewer (2012), *CAP Twelve Years Later*, IEEE Computer `[recalled]`.
- Gilbert, Lynch (2002), *Brewer's Conjecture and the Feasibility of Consistent, Available, Partition-Tolerant Web Services*, SIGACT News `[recalled]`.
- Burrows (2006), *The Chubby Lock Service for Loosely-Coupled Distributed Systems*, OSDI `[recalled]`.
- Chandra, Griesemer, Redstone (2007), *Paxos Made Live*, PODC `[recalled]`.
- DeCandia et al. (2007), *Dynamo*, SOSP; Vogels (2008), *Eventually Consistent* `[recalled]`.
- Hunt et al. (2010), *ZooKeeper*, USENIX ATC `[recalled]`.
- Shapiro et al. (2011), *Conflict-Free Replicated Data Types* `[recalled]`.
- Abadi (2012), *Consistency Tradeoffs in Modern Distributed Database System Design*, IEEE Computer — PACELC `[recalled]`.
- Corbett et al. (2012), *Spanner*, OSDI — TrueTime and commit wait `[recalled]`.
- Moraru, Andersen, Kaminsky (2013), *There Is More Consensus in Egalitarian Parliaments*, SOSP — EPaxos `[recalled]`.
- Kingsbury (2013 onward), Jepsen reports `[recalled]`.
- Ongaro, Ousterhout (2014), *In Search of an Understandable Consensus Algorithm*, USENIX ATC; Ongaro (2014), PhD dissertation — Raft, Figure 8, ReadIndex, pre-vote `[recalled]`.
- Kulkarni et al. (2014), *Logical Physical Clocks* — HLC `[recalled]`.
- Yuan et al. (2014), *Simple Testing Can Prevent Most Critical Failures*, OSDI `[recalled]`.
- Wilcox et al. (2015), *Verdi*, PLDI; Hawblitzel et al. (2015), *IronFleet*, SOSP; Newcombe et al. (2015), *How Amazon Web Services Uses Formal Methods*, CACM `[recalled]`.
- Howard, Malkhi, Spiegelman (2016), *Flexible Paxos* `[recalled]`.

## Review 2026-12-10 (Antigravity / Gemini 4 Hydrogen)
- **Verdict**: Approved (no factual, mathematical, bilingual, or runtime defects found).
- **What was checked**:
  - Full read-through of `content.zh.md` and `content.en.md` (666 lines each): verified bilingual structural parity, section/heading alignment, terminology, and all `{=...}` bindings.
  - Factual & theoretical review from model knowledge: Two Generals (Gray 1978 / 1975), FLP (Fischer–Lynch–Paterson 1985), partial synchrony (DLS 1988), failure detectors (Chandra–Toueg 1996), Ben-Or (1983), Paxos & Multi-Paxos (Lamport 1998/2001, Oki–Liskov 1988), Raft leader election, log matching, and Figure 8 commit rule (Ongaro–Ousterhout 2014, Ongaro PhD 2014), linearizability & sequential consistency (Herlihy–Wing 1990, Lamport 1979), CAP & PACELC (Brewer 2000/2012, Gilbert–Lynch 2002, Abadi 2012), CRDTs (Shapiro et al. 2011), Lamport/vector clocks & leases (Lamport 1978, Fidge/Mattern 1988, Gray–Cheriton 1989), Spanner TrueTime & commit wait (Corbett et al. 2012), and frontier items (EPaxos, Flexible Paxos, HLC, Verdi/IronFleet/TLA+, Jepsen, Kafka 4.0).
  - Mathematical & model consistency: verified `models.js` and `bindings.cjs` against prose formulas and numbers—including Ch. 3 binomial quorum unavailability, Ch. 4 contested-round formula `1 - (1 - d/R)^m` and 400-trial Raft simulator runs, Ch. 5 Raft Figure 2 simulator & Figure 8 replay, Ch. 6 exhaustive linearizability/sequential-consistency DFS, Ch. 7 CAP/PACELC partition and geo-commit latency, and Ch. 8 Lamport clock trace and lease/drift/pause overlap bounds.
  - Build & test verification: `build-pages.cjs --check`, `tests/models.cjs` (1479/1479), `tests/browser.cjs` on port 18946 (52/52 across zh 1280, zh 390, en 1280), and `tests/google-analytics.cjs`.
- **What was fixed**: None required; only `BRIEF.md` and `page.json` (`provenanceNote`) were updated to record the review.
- **Remaining caveats**: Historical citations, years, and venues remain marked `[recalled]` from model knowledge without reopening original PDFs, per owner rule; page remains unregistered (`page.json` has no `"status": "live"`).
