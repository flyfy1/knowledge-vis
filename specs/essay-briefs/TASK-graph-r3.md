# Task: whole-graph completion, round 3 (全图谱补全 · 第三轮)

Architect: Fable, 2026-12-02. Owner's instruction: 「请持续工作去完善我所有的 knowledge graph，让一个 fable 去判断还需要补充哪些知识」.
Round rules: `.agent/graph-r3/README.md`. Agent rules: `.agent/econ-graph-r2/COMMON.md`, `WRITER-NEW.md`,
`TRANSLATOR.md`, `REVIEWER.md`. Format exemplar: `specs/essay-briefs/TASK-econ-series.md`.

This plan replaces ad-hoc picking. It has three tiers, in the order they should be done:

| Tier | What | Count | New concepts | Who |
|---|---|---|---|---|
| A | Edges between concepts that already exist | 418 edges in 20 file-disjoint batches | 0 | registrar |
| B | Finish the ten written-but-unregistered drafts | 10 pages | 93 (after the trims in §3) | finisher → Haiku translator → Opus reviewer → registrar |
| C | New essays that fill structural holes | 18 pages | 132 | Opus writer → Haiku translator → Opus reviewer → registrar |

**Conventions in this file.**
- A bare id in backticks (`exp-log`) is a concept that is live in `atlas/data.js` today. Every one was checked by
  script on 2026-12-02 (see §6). Paths, page slugs named as pages (`inside-a-phone`, `numbers-lie`) and region
  names (`waves`, `society`) also appear in backticks; the sentence says which they are.
- An id with a plus sign (`+gibbs-free-energy`) does not exist yet. It is created when its page registers.
- An edge is written `from>to:type`. `from` is the prerequisite or the earlier idea; `to` is what builds on it.
  The four types are those of `atlas/graph/types.json`: `foundation`, `connection`, `application`,
  `representation`.
- A must-link is given as a concept id. Its deep link is `site-registry.json` → `concepts[id]` → `page` and
  `anchor`; §6 confirms each cited id has an anchor that exists on its page, with six exceptions listed there.
- `[R]` on an edge means: true as a statement about the subject, but the registrar must read the `to` chapter and
  confirm the page really uses the idea before entering it. Unflagged edges follow from the two concept titles.

**Rules added for round 3** (they extend TASK-econ-series §5.3):

1. **Closing chapters are not concepts.** A chapter that is a checklist, a summary or "three questions to ask" is
   not listed in `concepts`. 24 such nodes are in the graph today with no edges; they stay as they are and get no
   edges (TASK-econ-series §5.2: do not fake connectivity).
2. **A frontier chapter is registered only with an edge.** It needs at least one `application` edge from a
   teaching concept of the same essay, entered at registration.
3. **One chapter, one concept, at most 8 per essay** (9 with a frontier concept). Second and third ideas of a
   chapter become aliases of the chapter's concept.
4. **No essay finishes registration with an empty `edges` array**, and each new page must link to at least three
   other pages in the graph.
5. **An introduction stays where it is.** When a new page goes deeper into something a live page introduces, the
   live node keeps its id and its short search terms; the new chapter registers under a different id with
   `intro>deep:foundation` (the `bank-run` precedent, TASK-econ-series §4.F).

---

## 1. Diagnosis

Snapshot: 1,056 concepts, 1,490 edges, 290 registered pages (`.agent/graph-r3/STATS.md`). 150 concepts have no
edge. 39 pages link to at most one other page.

| Domain | Concepts / pages | Isolated | State | Biggest hole |
|---|---|---|---|---|
| computing | 489 / 61 | 95 | Deep and wide: architecture, buses, storage, ten software essays, ML. Poorly wired: the 2026-11-18 essays (chatbot, frontier model, quantum, public-key crypto) were registered with almost no edges, and one essay (crack-an-encrypted-image) has none. | No entry page for "what is a neural network / machine learning". No optimisation, SVD or reinforcement-learning page, although a dozen chapters assume them. Networking above the NIC (DNS, routing, TCP as a whole) exists only as a draft. More computing breadth (small buses, phone storage, SQLite, Kafka) is **not** a hole: computing is already 46% of the graph. |
| economics + investment | 206 / 30 | 1 | The best-connected region after two rounds. | Housing, behavioural economics outside finance, carbon pricing. One edge to earth and none to biology. |
| physics | 66 / 42 | 11 | School mechanics, optics, circuits and waves are complete as lessons, but seven lessons are islands (magnets, density, float-sink, buoyancy, lever-pulley, mechanical-energy, velocity-vt). Fusion (11 concepts) links to no other page. | Electromagnetic waves and the spectrum (a finished draft exists). Statistical mechanics: entropy, the Boltzmann factor (a draft exists). Fission and radioactive decay. |
| math | 56 / 51 | 0 | School ladder complete. University level stops at eigenvectors, Taylor series and phase portraits. | Linear algebra beyond eigenvectors (SVD, least squares, low rank) and optimisation under constraints: both are prerequisites that ML, portfolio and electricity-market chapters currently assume. Number theory for crypto is taught inside `a-secret-in-public` and only needs edges. |
| chemistry | 44 / 20 | 22 | Lessons are fine. The two essays (bonding, batteries) are 22 isolated nodes. | Thermodynamic driving force (Gibbs energy): a half-built draft. Only 3 edges to biology. |
| probability | 37 / 21 | 1 | Strong, and the main bridge into investment (41 edges). | Causal inference. Seven economics frontier chapters, the vaccine essay and `numbers-lie` all lean on RCTs, confounding and difference-in-differences, and no page teaches them. Only 3 edges to physics. |
| earth | 33 / 18 | 3 | Astronomy and climate are decent. | Geophysics is two island lessons (a magnitude draft exists). Weather. |
| biology | 32 / 17 | 1 | School level only, plus two body essays. | Nothing molecular after `dna-replication`: no PCR, sequencing, CRISPR, protein structure. A sleep draft exists. |
| tech | 23 / 2 | 8 | Two essays. | Everyday technology is the thinnest area of the gap audit (76% of everyday questions unanswered). Three drafts exist (grid, web page, channel capacity). Solar cells and heat pumps are the obvious next two. |
| food | 18 / 2 | 6 | Two essays, both islands with no link to biology or chemistry. | Edges only; no new page needed this round. |
| signal | 15 / 11 | 0 | Complete for its scope and well linked to physics. | Only 2 edges to computing; fixed by edges. |
| society | 11 / 1 | 2 | One essay on voting. | Collective behaviour and networks. |
| psychology | 4 / 4 | 0 | Four lessons. | Memory (a draft exists) and judgement and decision-making, which is also the missing economics↔psychology bridge (2 edges today). |
| engineering | 2 / 2 | 0 | Control only. | Structures and statics, which would also give the school mechanics lessons somewhere to lead. |
| language | 2 / 2 | 0 | Phonology only. | A quantitative page that ties language to information theory and to the tokeniser chapters. |
| arts | 0 / 0 | – | Empty. | A music draft exists; colour is the natural second page. `arts` has no atlas region yet (§5.3). |

Structural findings that shape the plan:

1. **Most of the isolation is a registration habit, not missing knowledge.** Of the 150 isolated concepts, 103 are
   teaching chapters, nearly all in essays that were registered without their own chapter-to-chapter argument as
   edges, and 23 are frontier chapters that round 1 would have given an `application` edge. Tier A connects all
   126. The other 24 are closing checklists and stay isolated by rule 1.
2. **The cheapest content is already written.** Ten drafts hold 111 concepts as their `REGISTRY.json` files stand,
   among them the two prerequisites the gap audit ranked highest (electromagnetic waves; Gibbs free energy).
3. **The missing prerequisites are few and shared.** Causal inference, SVD and least squares, constrained
   optimisation, the neural-network entry page, radioactive decay and fission: each is assumed by 8 to 15 live
   concepts. They are ranked first in Tier C.
4. **Whole fields have one to four pages.** Psychology, language, engineering, society and arts get one
   bridging essay each, chosen so that it connects to at least ten live concepts in other domains, not for
   breadth.
5. **Budget.** The whole plan needs about 31 KB of `atlas-index.js` and 24.2 KB is free. Tier A, Tier B and the
   four Tier C essays of wave 2 fit. Waves 3 and 4 need the index-compression step in §5.1 first.

---

## 2. Tier A: edges between existing concepts

**418 edges, no new node.** Every line below was checked by script against `atlas/data.js` on 2026-12-02: both
ids exist, the type is one of the four, and no edge joins the pair in either direction. 57 further candidates
were dropped because the edge already exists. Two more scans over the existing and proposed `foundation` edges
together: no proposed edge closes a cycle, and none runs from a university concept into a primary or junior one.

Effect, computed by adding the 418 edges to the graph in memory with the logic of `.agent/graph-r3/stats.cjs`:

| | Before | After |
|---|---|---|
| Edges | 1,490 | 1,908 |
| Isolated concepts | 150 | 24 (all closing checklists; by design, rule 1) |
| Pages linked to 0–1 other pages | 39 | 1 (`psychology/cognition/memory-attention`; fixed in Tier B by why-we-forget) |
| computing ↔ math | 22 | 42 |
| computing ↔ tech | 5 | 16 |
| computing ↔ physics | 1 | 9 |
| computing ↔ probability | 8 | 15 |
| biology ↔ chemistry | 3 | 10 |
| chemistry ↔ physics | 6 | 13 |
| earth ↔ physics | 5 | 12 |
| physics ↔ tech | 3 | 10 |
| math ↔ physics | 17 | 24 |
| biology ↔ food, chemistry ↔ food | 0, 0 | 3, 2 |

**How to apply.**
- An edge goes into the fragment file that defines its `to` concept (TASK-econ-series §5.1a). 14 edges end on
  one of the 50 core nodes, which live in `atlas/graph/core.json` and have no fragment: 9 of them are filed with
  the `from` page's fragment instead (marked on the line), and 5 join two core nodes and go into `core.json`
  (batch A20). The lists are grouped by file. I resolved every edge to its file by script: the 20 batches touch
  113 files and no file appears in two batches, so several registrars can work at once. Only the final
  `node scripts/build-atlas-data.cjs` is serial.
- Each edge needs a bilingual `label` and `reason` and a `source` anchor in the owning page. The one-line reason
  given here is the starting point for both.
- 69 edges carry `[R]` (36 of them are the frontier edges below): read the chapter first; drop the edge if the page does not use the idea. Last round 4 of
  57 edges changed direction or endpoint after the registrar read both pages; expect a similar rate here, also
  among unflagged edges. I read the concept titles, not the chapters.
- Order of value: A1–A3 and A13 take computing from 95 isolated concepts to 19 (all closing checklists) and
  close the largest cross-domain gaps; A4–A7 remove the chemistry, fusion, chip and food islands; A8–A12 join the
  school lessons; A14–A20 are smaller.
- **Frontier chapters.** 23 existing frontier chapters had no edge. Round 1 wired such nodes with an
  `application` edge from the teaching chapters they report on (for example
  `taylor-rule-neutral-rate>central-banks-2026:application`), and rule 2 now requires it. Each gets one or two
  same-page edges here. Most are `[R]`: I know the frontier chapters' titles, not their contents.
- Cost: an edge is 4 characters in the index (`E`), so all of Tier A is about 2 KB.

**Left without edges on purpose (24).** The closing checklists and summaries: `reading-ai-news`,
`using-chatbots-wisely`, `reading-quantum-news`, `vm-checklist`, `nic-checklist`, `gpu-code-checklist`,
`shared-data-checklist`, `network-storage-checklist`, `pcie-summary`, `thunderbolt-summary`,
`display-troubleshoot`, `boot-troubleshooting`, `io-troubleshooting`, `reading-a-system`, `reading-usb-speed-labels`,
`reading-branchy-code`, `reading-cache-specs`, `reading-code-speed`, `judge-an-interconnect`,
`four-questions-for-a-material`, `reading-vaccine-numbers`, `questions-to-ask-of-a-number`,
`reading-a-loan-contract`, `measurement-signal-noise-method`. Do not connect them.

#### A1 · computing/ml (48 edges, 6 flagged [R])

`atlas/graph/lessons/how-a-chatbot-writes.json`
```
tokens-bpe>next-token-bigram:foundation  # Prediction is over tokens
markov-chains>next-token-bigram:foundation  # A bigram model is a Markov chain on tokens
next-token-bigram>ngram-sparsity:foundation  # Longer contexts and why counts run out
ngram-sparsity>word-vectors:foundation  # Vectors let similar words share statistics, which fixes sparsity
embeddings>word-vectors:foundation  # The lesson is the introduction to the chapter
word-vectors>attention-head:foundation  # Attention mixes token vectors
next-token-bigram>temperature-top-p:foundation  # Sampling needs a next-token distribution first
llm-sampling>temperature-top-p:foundation  # The lesson is the introduction to the chapter
cross-entropy>training-cross-entropy:foundation  # The training loss is cross-entropy
gradient-descent>training-cross-entropy:foundation  # Training is gradient descent on that loss
backpropagation>training-cross-entropy:connection  # Backpropagation supplies the gradients
attention-head>generation-loop-scale:foundation  # The loop runs the attention stack once per token
temperature-top-p>generation-loop-scale:foundation  # Each turn of the loop ends in a sampling step
phonemes>tokens-bpe:connection  # [R] Two ways of cutting language into discrete units
```
`atlas/graph/lessons/how-hybrid-attention-remembers.json`
```
attention-head>linear-attention-associativity:foundation  # Linear attention regroups the same products
matrix-transform>linear-attention-associativity:foundation  # The trick is associativity of matrix multiplication
roofline-model>hybrid-decode-roofline:foundation  # The decode-speed claim is a roofline argument
gradient-descent>delta-rule-memory-update:connection  # [R] The delta rule is one gradient step on a recall error
```
`atlas/graph/lessons/what-a-frontier-model-takes.json`
```
generation-loop-scale>kv-cache:foundation  # Token-by-token generation is why keys and values are cached
generation-loop-scale>parameters-flops:foundation  # Scale counted: parameters and FLOPs per token
transformer-block>residual-layernorm:foundation  # The two pieces that make a deep stack trainable
attention-head>induction-head:foundation  # An induction head is a two-head circuit
transformer-block>parameters-flops:foundation  # Counting needs the block's shapes
training-cross-entropy>training-loss-curve:foundation  # The curve is that loss over training steps
overfitting>training-loss-curve:connection  # [R] Train against validation loss, and what delayed generalisation adds
parameters-flops>scaling-laws-chinchilla:foundation  # Scaling laws relate loss to parameters and data
training-loss-curve>scaling-laws-chinchilla:foundation  # A scaling law is a fit across many loss curves
exp-log>scaling-laws-chinchilla:foundation  # Power laws are straight lines on log-log axes
scaling-laws-chinchilla>training-cost:foundation  # Chinchilla-optimal tokens times FLOPs is the compute bill
parameters-flops>training-cost:foundation  # Cost is FLOPs divided by hardware throughput
training-cross-entropy>lora-finetuning:foundation  # Fine-tuning continues the same training on new data
matrix-transform>lora-finetuning:connection  # [R] LoRA is a low-rank update to a weight matrix
small-sample-variability>benchmark-noise:foundation  # A benchmark is a finite sample of questions
confidence-interval>benchmark-noise:foundation  # Whether two scores differ is a standard-error question
goodharts-law>benchmark-noise:connection  # Saturation and contamination: a measure that became a target
kv-cache>inference-roofline:foundation  # Decoding reads the whole cache per token
roofline-model>inference-roofline:foundation  # The inference roofline is the general model applied to decoding
llm-inference-memory-bound>inference-roofline:connection  # Two essays reach the same conclusion from each side
low-precision-formats>quantization:foundation  # The number formats that quantisation targets
inference-roofline>quantization:foundation  # Fewer bytes per weight raises a bandwidth-bound roof
block-scaled-formats>quantization:connection  # Block scaling is one quantisation scheme in hardware
transformer-block>mixture-of-experts:foundation  # MoE replaces the block's MLP with routed experts
parameters-flops>mixture-of-experts:foundation  # Total against active parameters is the point of MoE
inference-roofline>speculative-decoding:foundation  # Speculation exploits idle compute under a memory-bound roof
residual-layernorm>interpretability-ablation:foundation  # The residual stream is what ablations read and write
induction-head>interpretability-ablation:foundation  # The worked example of a circuit found by ablation
scaling-laws-chinchilla>frontier-2026:application  # [R] Compute at the frontier is read through scaling laws
training-cost>frontier-2026:application  # [R] Prices and budgets in 2026
```

#### A2 · computing/quantum (20 edges, 2 flagged [R])

`atlas/graph/lessons/what-quantum-computers-do.json`
```
quantum-amplitude>qubit-born-rule:foundation  # A qubit is the two-amplitude state of the lesson
complex>qubit-born-rule:foundation  # Amplitudes are complex numbers
vectors>qubit-born-rule:foundation  # A state is a vector; a gate is a linear map
qubit-born-rule>mach-zehnder-interference:foundation  # Interference is amplitudes adding before the Born rule is applied
double-slit>mach-zehnder-interference:foundation  # The same two-path interference in a cleaner apparatus
qubit-born-rule>entanglement-chsh:foundation  # Two qubits whose joint state does not factor
entanglement-chsh>exponential-amplitudes-holevo:foundation  # Entangled registers are why n qubits need 2ⁿ amplitudes
mach-zehnder-interference>deutsch-jozsa:foundation  # Deutsch-Jozsa is an interferometer over function inputs
exponential-amplitudes-holevo>deutsch-jozsa:foundation  # It uses all amplitudes but may read out only n bits
deutsch-jozsa>grover-search:foundation  # Phase kickback from an oracle is reused by Grover
big-o-notation>grover-search:connection  # √N against N is a statement about growth rates
deutsch-jozsa>shor-factoring:foundation  # Shor is interference used to find a period
fourier>shor-factoring:foundation  # Period finding is a (quantum) Fourier transform
grover-search>quantum-speedup-limits:foundation  # The quadratic case of what speeds up
shor-factoring>quantum-speedup-limits:foundation  # The exponential case of what speeds up
qubit-born-rule>decoherence-noise:foundation  # Noise is the environment measuring the qubit
decoherence-noise>quantum-error-correction:foundation  # Error correction is the answer to decoherence
hamming-code>quantum-error-correction:foundation  # Parity checks and syndromes carry over from classical codes
quantum-error-correction>quantum-frontier-2026:application  # [R] Below-threshold logical qubits are the frontier's headline
quantum-speedup-limits>quantum-frontier-2026:application  # [R] Advantage claims are judged against the known limits
```

#### A3 · computing/systems (103 edges, 29 flagged [R])

`atlas/graph/lessons/a-secret-in-public.json`
```
key-distribution-problem>diffie-hellman-key-exchange:foundation  # Diffie-Hellman is the first solution to the problem ch1 poses
division-remainder>modular-arithmetic-finite-fields:foundation  # Modular arithmetic is arithmetic on remainders
euclidean-algorithm>modular-arithmetic-finite-fields:foundation  # Modular inverses come from the extended Euclidean algorithm
modular-arithmetic-finite-fields>one-way-function-discrete-log:foundation  # Modular exponentiation is the one-way function
exp-log>one-way-function-discrete-log:foundation  # The discrete log is the logarithm with remainders
prime-factorization>one-way-function-discrete-log:connection  # Factoring is the other standard hard-to-invert problem
one-way-function-discrete-log>diffie-hellman-key-exchange:foundation  # The exchange is safe only if the discrete log is hard
diffie-hellman-key-exchange>elliptic-curve-cryptography:foundation  # ECDH is the same exchange on a different group
diffie-hellman-key-exchange>certificates-chain-of-trust:foundation  # Unauthenticated DH falls to a man in the middle; signatures fix that
one-way-function-discrete-log>bits-of-security:foundation  # Security level is the cost of the best inversion attack
elliptic-curve-cryptography>bits-of-security:foundation  # Why 256-bit curves match 3072-bit RSA
big-o-notation>bits-of-security:connection  # Sub-exponential against exponential attack cost
bits-of-security>quantum-threat-shor-grover:foundation  # Shor zeroes the security level; Grover halves it
quantum-threat-shor-grover>lattices-lwe-ml-kem:foundation  # Lattice schemes exist because of the quantum threat
vectors>lattices-lwe-ml-kem:foundation  # A lattice is the integer combinations of basis vectors
hashing>rsa-signatures-padding:foundation  # Signatures sign a hash of the message
lattices-lwe-ml-kem>post-quantum-frontier-2026:application  # Migration to the lattice standards is the frontier
```
`atlas/graph/lessons/how-a-computer-is-wired.json`
```
interconnect-rc-delay>bus-loading-reflected-wave:connection  # On-chip RC delay and board-level reflections bound wire speed
```
`atlas/graph/lessons/how-a-cpu-does-math.json`
```
real-number-line>ieee754-bit-layout:connection  # Floats are a finite sample of the number line
low-precision-formats>cpu-math-frontier-2026:application  # [R] New narrow formats in CPUs
sve-sme-amx>cpu-math-frontier-2026:application  # [R] Matrix extensions at the frontier
```
`atlas/graph/lessons/how-a-cpu-guesses-ahead.json`
```
two-bit-counter>btb-ras:foundation  # Direction prediction first, then target prediction
control-hazard>btb-ras:foundation  # The target must be known at fetch to avoid the bubble
btb-ras>spectre:connection  # Spectre v2 trains the branch target buffer
cisc-risc-micro-ops>superscalar-ilp:connection  # Micro-ops are what a wide core issues
tage>frontier:application  # [R] Predictors beyond TAGE
spectre>frontier:application  # [R] New speculation attacks and their mitigations
```
`atlas/graph/lessons/how-a-cpu-runs-a-program.json`
```
isa-contract>cisc-risc-micro-ops:foundation  # The contract can be honoured by translating to micro-ops
riscv-instruction-formats>cisc-risc-micro-ops:foundation  # Fixed-length RISC formats are what x86 is compared with
cisc-risc-micro-ops>isa-frontier-2026:application  # [R] x86, Arm and RISC-V developments
isa-contract>isa-frontier-2026:application  # [R] New extensions change the contract
```
`atlas/graph/lessons/how-a-nic-moves-packets.json`
```
ethernet-frame>offloads:foundation  # Checksums and segmentation act on frames
rx-path>offloads:foundation  # GRO and LRO sit on the receive path
hashing>rss:connection  # RSS spreads flows by a hash of the header
ai-nic>nic-frontier:application  # [R] Training-cluster NICs drive the frontier
rdma-nic>nic-frontier:application  # [R] RDMA successors
```
`atlas/graph/lessons/how-cores-share-memory.json`
```
directory-coherence>coherence-frontier-2026:application  # [R] Coherence at high core counts
tso-weak-ordering-fences>coherence-frontier-2026:application  # [R] Memory-model work at the frontier
```
`atlas/graph/lessons/how-cpu-caches-work.json`
```
cache-levels-why>cache-frontier:application  # [R] New cache sizes and stacking change the hierarchy's trade-off
cache-prefetch>cache-frontier:application  # [R] Prefetchers are an active research line
```
`atlas/graph/lessons/how-memory-talks.json`
```
dram-refresh>ddr5-ecc:foundation  # Leaking cells are why bits flip
hamming-code>ddr5-ecc:foundation  # SEC-DED memory ECC is an extended Hamming code
rowhammer>ddr5-ecc:connection  # ECC is one defence, and its limits matter for row hammer
capacitor>dram-refresh:foundation  # A DRAM bit is a charged capacitor
lpddr-gddr-mrdimm>memory-frontier-2026:application  # [R] New module types are the frontier's subject
rowhammer>memory-frontier-2026:application  # [R] Row-hammer defences in new standards
```
`atlas/graph/lessons/how-pcie-works.json`
```
modulation>pcie-pam4:foundation  # PAM4 is amplitude modulation with four levels
spectrum>pcie-channel-loss:foundation  # Loss is specified per frequency
hamming-code>pcie-flit:foundation  # FLIT mode adds forward error correction
```
`atlas/graph/lessons/how-pixels-reach-a-screen.json`
```
panel-rows>motion-blur:foundation  # How rows are driven decides hold time
eye-vision>motion-blur:foundation  # [R] Sample-and-hold blur arises in the tracking eye, not the panel
hdr-pq>display-frontier:application  # [R] Brighter and wider-gamut panels
variable-refresh>display-frontier:application  # [R] Higher refresh rates and new panel types
```
`atlas/graph/lessons/how-power-reaches-the-cpu.json`
```
interconnect-rc-delay>dynamic-power:connection  # Wire capacitance is most of the C in CV²f
```
`atlas/graph/lessons/how-sas-works.json`
```
hamming-code>sas4-fec:foundation  # The 128b/150b code is FEC
```
`atlas/graph/lessons/how-sata-works.json`
```
sata-protocol-layers>sata-link-power-hotplug:foundation  # Link power states live in the link layer
c-states>sata-link-power-hotplug:connection  # The same deeper-sleep-against-wake-latency trade
why-sata-stopped-at-6g>sata-frontier-2026:application  # Where SATA stands follows from why it stopped
```
`atlas/graph/lessons/how-the-os-talks-to-hardware.json`
```
epoll-io-uring>os-hardware-frontier:application  # The frontier chapter opens with io_uring security
kernel-bypass>os-hardware-frontier:application  # [R] Bypass and its alternatives at the frontier
```
`atlas/graph/lessons/how-thunderbolt-works.json`
```
usb4-pam3-asymmetric>thunderbolt-frontier:application  # [R] The 80 and 120 Gb/s modes are the frontier
thunderbolt-vs-usb4-requirements>thunderbolt-frontier:application  # [R] What the next versions will mandate
```
`atlas/graph/lessons/how-to-crack-an-encrypted-image.json`
```
rsa-encryption>hybrid-encrypted-container:foundation  # RSA wraps the symmetric key in the container
hybrid-encrypted-container>xor-involution:foundation  # The payload layer the chapter attacks
binary-numbers>xor-involution:foundation  # XOR on bits and why applying it twice undoes it
hybrid-encrypted-container>ecb-vs-cbc-fingerprint:foundation  # Which block mode the container uses is the next question
xor-involution>known-plaintext-oracle:foundation  # Known plaintext XOR ciphertext gives key material
ecb-vs-cbc-fingerprint>known-plaintext-oracle:foundation  # Repeating blocks are what make known plaintext usable
why-virtual-addresses>ephemeral-memory-window:foundation  # Scanning a process means reading its address space
known-plaintext-oracle>ephemeral-memory-window:connection  # [R] When the file gives no more, the key is sought in memory
compile-a-loop>arm64-calling-convention:foundation  # Registers and hand-compiled code before a real ABI
riscv-instruction-formats>arm64-calling-convention:connection  # The same register-machine ideas on another ISA
arm64-calling-convention>arm64-adrp-aslr:foundation  # Reading a breakpoint needs both arguments and addresses
pages-and-flat-tables>arm64-adrp-aslr:foundation  # ADRP addresses a 4 KiB page; ASLR slides whole pages
arm64-calling-convention>libcpp-std-string-sret:foundation  # sret is a rule of the calling convention
```
`atlas/graph/lessons/how-usb-drives-talk.json`
```
usb-storage-layers>usb-host-scheduling-microframe:foundation  # The layer below the storage protocols
usb-host-scheduling-microframe>usb-bulk-only-transport:foundation  # Bulk transfers get what the host schedule leaves
shared-bus-pci>usb-host-scheduling-microframe:connection  # Host polling against bus arbitration
usb-bridge-translation-bottleneck>external-ssd-thermal-throttling:connection  # The two reasons an enclosure underperforms its label
power-limits-thermal>external-ssd-thermal-throttling:connection  # The same throttle-at-a-temperature mechanism as a CPU
thunderbolt-usb4-pcie-tunnel>usb-storage-frontier-2026:application  # [R] Tunnelled PCIe is where external storage is heading
usb-naming-line-rates>usb-storage-frontier-2026:application  # [R] New line rates and their names
```
`atlas/graph/lessons/rsa-encryption.json`
```
key-distribution-problem>rsa-encryption:connection  # RSA is the other answer to the same problem
modular-arithmetic-finite-fields>rsa-encryption:foundation  # RSA is exponentiation modulo n
```
`atlas/graph/lessons/storage-over-a-network.json`
```
modular-arithmetic-finite-fields>replication-vs-erasure-coding:connection  # [R] Reed-Solomon erasure codes compute in a finite field
hamming-code>replication-vs-erasure-coding:connection  # Erasure codes are error-correcting codes with known positions
nvme-over-fabrics>network-storage-frontier:application  # [R] NVMe-oF adoption is the frontier's subject
rdma-roce-lossless>network-storage-frontier:application  # [R] Transport choices at the frontier
```
`atlas/graph/lessons/switches-that-compute.json`
```
modular-arithmetic-finite-fields>twos-complement-overflow:connection  # Machine integers are arithmetic modulo 2ⁿ
mosfet-subthreshold-swing>relay-logic-gates:connection  # The transistor is the switch that the logic essay abstracts
```
`atlas/graph/lessons/tcp-congestion.json`
```
externalities>tcp-congestion-control:connection  # [R] A shared link is a commons; congestion control is the rationing rule
```
`atlas/graph/lessons/what-a-drive-is-made-of.json`
```
ddr5-ecc>flash-endurance-ecc-tbw:connection  # The same trade of spare bits for raw error rate, in flash
quantum-tunneling>nand-cell-levels-slc-qlc:foundation  # [R] Flash cells are programmed by tunnelling through the oxide
hamming-code>flash-endurance-ecc-tbw:foundation  # Flash is usable only behind ECC
smr-shingled-recording-hamr>storage-frontier-2026:application  # HAMR shipping status is the disk half of the frontier
nand-cell-levels-slc-qlc>storage-frontier-2026:application  # [R] Layer counts and bits per cell are the flash half
```
`atlas/graph/lessons/why-nvme-is-fast.json`
```
nvme-protocol-overhead>nvme-64k-queues:foundation  # Queues are the second half of the protocol's saving
ncq-rotational-scheduling>nvme-64k-queues:foundation  # One 32-deep queue against 64K queues
nvme-64k-queues>nvme-ring-doorbell-dma:foundation  # Each queue is a ring with a doorbell
spinlock-scaling>nvme-64k-queues:connection  # Per-core queues remove the shared lock
rss>nvme-64k-queues:connection  # NICs solved the same problem with per-core queues
nvme-pcie-lanes-littles-law>nvme-pcie6-zns-gpudirect:application  # PCIe 6.0 is the next step of the lane arithmetic
ssd-write-amplification-trim>nvme-pcie6-zns-gpudirect:application  # Zoned namespaces attack write amplification
```

#### A4 · chemistry (48 edges, 9 flagged [R])

`atlas/graph/lessons/activation-energy.json`
```
combustion-triangle>activation-energy:foundation  # Ignition temperature is the activation barrier seen from the lab bench
kinetic-theory>activation-energy:foundation  # The Arrhenius factor is the fast tail of the speed distribution
```
`atlas/graph/lessons/combustion-triangle.json`
```
equation-balancing>combustion-triangle:connection  # Combustion is the standard balanced equation with oxygen
```
`atlas/graph/lessons/equation-balancing.json`
```
molecules-atoms>equation-balancing:foundation  # Atoms regroup into new molecules: what a balanced equation counts
simultaneous-equations>equation-balancing:connection  # Balancing is solving linear equations for the coefficients
```
`atlas/graph/lessons/particles-states.json`
```
density>particles-states:connection  # Density differs because particle spacing differs
```
`atlas/graph/lessons/titration-curves.json`
```
equation-balancing>titration-curves:foundation  # The equivalence point is stoichiometry
```
`atlas/graph/lessons/why-atoms-stick-together.json`
```
quantum-amplitude>confinement-kinetic-energy:foundation  # [R] A confined wavefunction is the amplitude picture applied to a box; ch1 starts from it
confinement-kinetic-energy>h2-plus-lcao:foundation  # Sharing an electron between two wells lowers its confinement energy: the origin of the bond
electron-shells>h2-plus-lcao:foundation  # Atomic orbitals are the building blocks LCAO combines
h2-plus-lcao>bond-order-mo-filling:foundation  # Bonding and antibonding orbitals must exist before they can be filled
bond-order-mo-filling>huckel-aromaticity:foundation  # Hückel is MO filling on a ring of p orbitals
eigen>huckel-aromaticity:connection  # Hückel energies are the eigenvalues of the adjacency matrix
periodic-trends>polar-to-ionic-bond:foundation  # Electronegativity difference sets where a bond sits between covalent and ionic
bond-order-mo-filling>polar-to-ionic-bond:foundation  # A polar bond is an MO built from unequal atomic levels
polar-to-ionic-bond>madelung-lattice-energy:foundation  # Fully transferred charge is what the Madelung sum adds up
electric-fields>madelung-lattice-energy:foundation  # Lattice energy is a Coulomb-potential sum
huckel-aromaticity>energy-bands-band-gap:foundation  # A band is the Hückel chain taken to N atoms
molecular-shapes>vsepr-hybridisation:foundation  # The lesson shows the shapes; the chapter derives them
bond-order-mo-filling>vsepr-hybridisation:connection  # [R] Hybrid orbitals and MOs are two descriptions of the same electrons
polar-to-ionic-bond>intermolecular-forces:foundation  # Partial charges are the source of dipole and hydrogen-bond forces
molecular-shapes>intermolecular-forces:foundation  # Molecular polarity (shape plus bond polarity) decides which forces act
intermolecular-forces>lennard-jones-md:foundation  # Lennard-Jones is the dispersion force written as a potential
kinetic-theory>lennard-jones-md:foundation  # Temperature in molecular dynamics is mean kinetic energy
particles-states>lennard-jones-md:connection  # Solid, liquid and gas appear from one potential as temperature changes
vsepr-hybridisation>structure-determines-properties:foundation  # sp3 versus sp2 is the diamond-graphite difference
intermolecular-forces>structure-determines-properties:foundation  # Graphite layers are held by dispersion forces only
random-walk-sqrt-t>polymer-entropic-spring:foundation  # An ideal chain is a random walk; end-to-end distance grows as the square root of N
polymer-entropic-spring>protein-folding-hp:foundation  # A protein is a polymer whose chain entropy opposes folding
intermolecular-forces>protein-folding-hp:foundation  # Hydrophobic and hydrogen-bond forces drive the fold
dna-replication>protein-folding-hp:connection  # Translation makes the chain; folding makes it work
dissolution-saturation>intermolecular-forces:connection  # Why salt dissolves in water and oil does not is an intermolecular-force question
energy-bands-band-gap>electronic-structure-frontier:application  # [R] Band structure is what electronic-structure codes compute
protein-folding-hp>electronic-structure-frontier:application  # The frontier chapter covers structure prediction (its title names AlphaFold)
```
`atlas/graph/lessons/why-batteries-hold-so-little.json`
```
electrochemistry>cell-voltage-half-reactions:foundation  # The lesson's galvanic cell is the two half-reactions the chapter quantifies
cell-voltage-half-reactions>specific-capacity-energy-density:foundation  # Energy density is voltage times capacity
cell-voltage-half-reactions>open-circuit-voltage-curve:foundation  # The voltage curve is cell voltage as a function of state of charge
open-circuit-voltage-curve>cc-cv-fast-charging:foundation  # The CV phase starts where the curve meets the voltage limit
solid-state-diffusion-particle>cc-cv-fast-charging:foundation  # Diffusion in the particle is what limits charging current
brownian-motion-diffusion>solid-state-diffusion-particle:foundation  # Fick diffusion and the t = L²/D time scale come from the random walk
battery-internal-resistance>cc-cv-fast-charging:connection  # IR drop and heating bound the charging current
activation-energy>thermal-runaway:foundation  # Runaway is Arrhenius heat release outrunning heat loss
feedback>thermal-runaway:connection  # [R] Heat speeds the reaction that makes the heat: positive feedback
combustion-triangle>thermal-runaway:connection  # [R] A cell that supplies its own fuel, heat and oxygen
activation-energy>battery-ageing-sei:foundation  # [R] Calendar ageing follows an Arrhenius temperature law
solid-state-diffusion-particle>battery-ageing-sei:connection  # [R] Diffusion-limited SEI growth goes as the square root of time
cc-cv-fast-charging>battery-frontier-2026:application  # [R] Fast charging is one axis the new chemistries are judged on
specific-capacity-energy-density>battery-frontier-2026:application  # [R] Solid-state and sodium cells are compared by energy density
```

#### A5 · physics (39 edges, 3 flagged [R])

`atlas/graph/lessons/buoyancy-archimedes.json`
```
float-sink>buoyancy-archimedes:foundation  # Displaced water, then the law
pressure>buoyancy-archimedes:foundation  # Buoyancy is the pressure difference between bottom and top
```
`atlas/graph/lessons/chaos-threebody.json`
```
mandelbrot-set>chaos-threebody:connection  # Iteration whose outcome depends sensitively on the start
```
`atlas/graph/lessons/electric-fields.json`
```
contour-lines>electric-fields:connection  # Equipotentials are contour lines of potential
electric-fields>capacitor:foundation  # A capacitor stores energy in a field (filed with the `from` page: `capacitor` is a core node)
```
`atlas/graph/lessons/electromagnetic-induction.json`
```
magnets>electromagnetic-induction:foundation  # A moving magnet induces a current
electromagnetic-induction>inductor:foundation  # An inductor is self-induction (filed with the `from` page: `inductor` is a core node)
magnetic-force>electromagnetic-induction:foundation  # Motional EMF is the magnetic force on charges in a moving wire
```
`atlas/graph/lessons/float-sink.json`
```
density>float-sink:foundation  # Floating is decided by density
```
`atlas/graph/lessons/kinetic-theory.json`
```
inverse-proportion>kinetic-theory:application  # Boyle's law is an inverse proportion
gaussian>kinetic-theory:connection  # Each velocity component of a gas is normally distributed
```
`atlas/graph/lessons/lever-pulley.json`
```
inverse-proportion>lever-pulley:application  # Force times arm is constant: longer arm, less force
```
`atlas/graph/lessons/magnetic-force.json`
```
magnets>magnetic-force:foundation  # Field lines first, force on a moving charge next
```
`atlas/graph/lessons/materials-science.json`
```
structure-determines-properties>stress-strain:connection  # Bond type and structure explain strength and ductility
```
`atlas/graph/lessons/momentum-collision.json`
```
mechanical-energy>momentum-collision:connection  # Elastic against inelastic collisions
newton-laws>momentum-collision:foundation  # Momentum conservation is the third law
```
`atlas/graph/lessons/newton-laws.json`
```
velocity-vt>newton-laws:foundation  # Acceleration is read off a v-t graph
```
`atlas/graph/lessons/pressure.json`
```
kinetic-theory>pressure:connection  # Gas pressure is molecular impacts
```
`atlas/graph/lessons/projectile-circular.json`
```
newton-laws>projectile-circular:foundation  # Constant force gives the parabola
```
`atlas/graph/lessons/quantum-basics.json`
```
photoelectric-effect>quantum-amplitude:foundation  # Photons are the first step into quantum states
```
`atlas/graph/lessons/thermodynamics.json`
```
mechanical-energy>first-law-thermodynamics:foundation  # Energy conservation extended to heat
```
`atlas/graph/lessons/why-fusion-is-hard.json`
```
relativity>binding-energy-fusion-yield:foundation  # Mass defect to energy is E = mc²
atomic-structure>binding-energy-fusion-yield:foundation  # Protons and neutrons in a nucleus are what is bound
binding-energy-fusion-yield>coulomb-barrier:foundation  # The yield is the prize; the barrier is the price of admission
electric-fields>coulomb-barrier:foundation  # The barrier is the Coulomb potential between two nuclei
kinetic-theory>coulomb-barrier:foundation  # Thermal energy kT against barrier height sets the temperature needed
coulomb-barrier>gamow-peak-reactivity:foundation  # Nuclei tunnel through the barrier rather than climb it
quantum-tunneling>gamow-peak-reactivity:foundation  # The Gamow factor is a tunnelling probability
gamow-peak-reactivity>lawson-triple-product:foundation  # Reactivity against losses gives the Lawson condition
lawson-triple-product>magnetic-confinement-drift:foundation  # Confinement time is one factor of the triple product
magnetic-force>magnetic-confinement-drift:foundation  # Charged particles spiral round field lines: the Lorentz force
magnetic-confinement-drift>tokamak-scaling-hts:foundation  # Scaling laws describe how well the twisted field confines
lawson-triple-product>inertial-confinement:foundation  # The other route to the same product: huge density, tiny time
lawson-triple-product>fusion-gain-definitions:foundation  # Q is how far past Lawson a machine gets
inertial-confinement>fusion-gain-definitions:connection  # Target gain is the inertial-confinement definition of Q
fusion-gain-definitions>fusion-engineering-tritium-neutrons:foundation  # Q_eng is where engineering losses enter
fusion-gain-definitions>fusion-thirty-years:application  # [R] The forecast history is a history of Q milestones
tokamak-scaling-hts>fusion-frontier-2026:application  # [R] The frontier chapter reports where confinement records stand
inertial-confinement>fusion-frontier-2026:application  # [R] Ignition shots are the inertial side of the frontier
```

#### A6 · tech (21 edges, 3 flagged [R])

`atlas/graph/lessons/inside-a-phone.json`
```
capacitor>capacitive-touch-interpolation:foundation  # A finger changes a capacitance
panel-rows>capacitive-touch-interpolation:connection  # [R] Both scan a row-column grid
wavelets>predictive-compression-entropy:application  # [R] Wavelet codecs are transform compression
random-walk-sqrt-t>dead-reckoning-drift:foundation  # Integrated noise drifts as a random walk
```
`atlas/graph/lessons/why-chips-are-hard.json`
```
semiconductor-doping>pn-junction:foundation  # A junction is p-doped meeting n-doped
electric-fields>pn-junction:foundation  # The depletion region is a built-in field
pn-junction>mosfet-subthreshold-swing:foundation  # A MOSFET is two junctions and a gate
pn-junction>switch-diode:foundation  # Why the converter lesson's diode conducts one way (filed with the `from` page: `switch-diode` is a core node)
interference>optical-lithography-resolution:foundation  # The resolution limit is diffraction
convex-lens>optical-lithography-resolution:foundation  # A scanner is a projection lens; NA is its acceptance angle
optical-lithography-resolution>euv-lithography:foundation  # EUV is the wavelength term of the resolution formula
optical-lithography-resolution>process-node-density:foundation  # Printable pitch bounds density
dennard-scaling>process-node-density:connection  # Node names kept shrinking after Dennard scaling stopped
process-node-density>finfet-gaa:foundation  # New transistor shapes are how density kept rising
mosfet-subthreshold-swing>finfet-gaa:foundation  # Gate control of the channel is what the fin and nanosheet improve
process-node-density>die-yield-cost:foundation  # Cost per transistor needs density and yield
capacitor>interconnect-rc-delay:foundation  # The C in RC
ohms-law>interconnect-rc-delay:foundation  # The R in RC
poisson-process>die-yield-cost:foundation  # The yield model is a Poisson defect count
euv-lithography>semiconductor-frontier:application  # High-NA EUV is a frontier item (it is an alias of the node)
finfet-gaa>semiconductor-frontier:application  # [R] Gate-all-around and CFET roadmaps
```

#### A7 · food (13 edges, 1 flagged [R])

`atlas/graph/lessons/how-soy-sauce-gets-its-flavor.json`
```
soy-sauce-process-timeline>koji-making-heat:foundation  # Stage one of the three-stage process
koji-making-heat>moromi-microbial-relay:foundation  # Koji's enzymes are what the brine stage works with
enzymes>koji-making-heat:foundation  # Koji is grown to make enzymes; the lesson says what an enzyme does
protein-hydrolysis-taste>amino-acid-nitrogen-label:foundation  # The label number counts the amino acids freed by hydrolysis
amino-acid-nitrogen-label>brewed-vs-hydrolysed-soy-sauce:connection  # The same number can be reached by brewing or by acid hydrolysis
salt-water-activity>soy-sauce-sodium:foundation  # Soy sauce is salty because salt is what keeps spoilage organisms out
salt-water-activity>moromi-microbial-relay:foundation  # 18% brine selects which microbes survive
fermented-food-family>soy-sauce-process-timeline:connection  # Soy sauce is one member of the family the tofu essay maps
activation-energy>soy-sauce-browning:foundation  # [R] Maillard browning rate follows temperature by Arrhenius
```
`atlas/graph/lessons/why-fermented-tofu-tastes-good.json`
```
dissolution-saturation>salt-water-activity:foundation  # Dissolved salt ties up water; that is water activity
enzymes>endo-exo-peptidase:foundation  # Two classes of protease, read after the general enzyme lesson
membrane-transport>salt-water-activity:foundation  # Osmosis is why low water activity stops growth
salt-water-activity>fermented-tofu-safety:foundation  # The safety margin of a fermented food is its salt and water activity
```

#### A8 · earth (26 edges, 0 flagged [R])

`atlas/graph/lessons/atmospheric-circulation.json`
```
buoyancy-archimedes>atmospheric-circulation:application  # Warm air rises because it is less dense
pressure>atmospheric-circulation:foundation  # Winds blow from high to low pressure
water-cycle>atmospheric-circulation:connection  # Evaporation and rain ride on the circulation
```
`atlas/graph/lessons/carbon-cycle.json`
```
combustion-triangle>carbon-cycle:application  # Burning fuel is the fast return path of carbon to the air
food-web>carbon-cycle:connection  # Who eats whom is carbon's biological path
plate-tectonics>carbon-cycle:connection  # Volcanic outgassing and weathering are the slow carbon cycle
```
`atlas/graph/lessons/contour-lines.json`
```
slope>contour-lines:foundation  # Line spacing is steepness
contour-lines>gradient-descent:connection  # Gradient descent walks downhill across contours (filed with the `from` page: `gradient-descent` is a core node)
```
`atlas/graph/lessons/gravity-orbits.json`
```
mechanical-energy>gravity-orbits:application  # Orbital speed and escape speed from energy conservation
projectile-circular>gravity-orbits:foundation  # An orbit is a projectile that keeps missing
```
`atlas/graph/lessons/latitude-longitude.json`
```
earth-rotation-day-night>latitude-longitude:connection  # Longitude is time of day
```
`atlas/graph/lessons/seasons-orbit.json`
```
latitude-longitude>seasons-orbit:foundation  # Sun angle depends on latitude
```
`atlas/graph/lessons/seismic-waves.json`
```
sound-waves>seismic-waves:foundation  # P waves are sound in rock
```
`atlas/graph/lessons/what-is-a-black-hole.json`
```
gravity-orbits>spaghettification:foundation  # Tides are the gradient of inverse-square gravity
schwarzschild-radius>spaghettification:foundation  # Tidal stretch is evaluated at the horizon
black-hole-size-density>spaghettification:connection  # Bigger holes have gentler tides at the horizon
kepler-orbits>sgr-a-star-s2:foundation  # S2's ellipse and period give the mass by Kepler's third law
gravity-orbits>sgr-a-star-s2:foundation  # Weighing a central mass from an orbit
sgr-a-star-s2>black-hole-shadow:connection  # Two independent measurements of the same object
blackbody-radiation>hawking-radiation-limits:foundation  # Hawking radiation is thermal with a temperature
schwarzschild-radius>hawking-radiation-limits:foundation  # The temperature is set by the horizon size
wavelets>gravitational-wave-chirp:application  # A chirp is found in a time-frequency map
gravity-orbits>schwarzschild-radius:foundation  # Escape speed set equal to c
```
`atlas/graph/lessons/why-the-planet-warms.json`
```
step-response>ocean-lag:connection  # A first-order lag with a time constant
feedback>climate-feedbacks:connection  # Gain 1/(1 − f) is loop gain
carbon-cycle>co2-saturation-log-forcing:foundation  # Where the CO₂ comes from before what it does
```

#### A9 · biology (14 edges, 3 flagged [R])

`atlas/graph/lessons/blood-circulation.json`
```
pressure>blood-circulation:foundation  # Blood pressure is pressure
buffer-solution>blood-circulation:application  # [R] The bicarbonate buffer holds blood pH
```
`atlas/graph/lessons/body-in-balance.json`
```
waning-immunity-boosters>drug-half-life-plateau:connection  # [R] Antibody decline has a half-life
```
`atlas/graph/lessons/energy-pyramid.json`
```
photosynthesis>energy-pyramid:foundation  # Producers are the base of the pyramid
```
`atlas/graph/lessons/enzymes.json`
```
protein-folding-hp>enzymes:connection  # An enzyme's active site exists only in the folded shape
ph-scale>enzymes:connection  # Every enzyme has a pH optimum
collision-theory>enzymes:foundation  # Catalysis is a statement about reaction rates
isomers>enzymes:connection  # [R] Active sites tell mirror-image molecules apart
```
`atlas/graph/lessons/meiosis.json`
```
dna-replication>meiosis:foundation  # Chromosomes are copied before they are dealt
```
`atlas/graph/lessons/membrane-transport.json`
```
blood-circulation>membrane-transport:connection  # Capillary exchange is diffusion across membranes
brownian-motion-diffusion>membrane-transport:foundation  # Passive transport is diffusion
```
`atlas/graph/lessons/neuroscience-basics.json`
```
electrochemistry>resting-potential:connection  # The Nernst potential is the same electrochemistry across a membrane
```
`atlas/graph/lessons/population-ecology.json`
```
food-web>predator-prey:foundation  # One link of the web, modelled
```
`atlas/graph/lessons/public-health.json`
```
logistic-growth>epidemic-r0:connection  # Early epidemic growth and its saturation
```

#### A10 · math (12 edges, 1 flagged [R])

`atlas/graph/lessons/clock-angles.json`
```
clock-angles>velocity-vt:connection  # A chase problem: relative speed of two hands (filed with the `from` page: `velocity-vt` is a core node)
```
`atlas/graph/lessons/equation-scale.json`
```
chicken-rabbit>equation-balance:foundation  # From the trick to writing the equation
```
`atlas/graph/lessons/intervals-fences.json`
```
intervals-fences>binary-search:connection  # [R] Off-by-one errors are fencepost errors (filed with the `from` page: `binary-search` is a core node)
```
`atlas/graph/lessons/mandelbrot.json`
```
newton-method>mandelbrot-set:connection  # Newton iteration in the complex plane draws fractal basins
```
`atlas/graph/lessons/music-theory.json`
```
standing-wave>musical-intervals:foundation  # String harmonics give the interval ratios
```
`atlas/graph/lessons/newton-method.json`
```
taylor-series>newton-method:foundation  # Newton's method is the first-order Taylor step
newton-method>gradient-descent:connection  # First-order against second-order iteration (filed with the `from` page: `gradient-descent` is a core node)
```
`atlas/graph/lessons/ode-phase-portraits.json`
```
ode-phase-portraits>poles:connection  # Poles are the eigenvalues that shape the phase portrait (filed with the `from` page: `poles` is a core node)
```
`atlas/graph/lessons/simultaneous-equations.json`
```
chicken-rabbit>simultaneous-equations:foundation  # The assumption method is elimination in disguise
```
`atlas/graph/lessons/solid-geometry.json`
```
space-diagonal>solid-geometry:connection  # Lengths inside solids
```
`atlas/graph/lessons/space-diagonal.json`
```
space-diagonal>vectors:foundation  # The diagonal is the length of a 3-D vector (filed with the `from` page: `vectors` is a core node)
```
`atlas/graph/lessons/taylor-series.json`
```
sequences-series>taylor-series:foundation  # A Taylor series is a power series
```

#### A11 · probability (5 edges, 0 flagged [R])

`atlas/graph/lessons/binomial-normal.json`
```
counting-permutations>binomial-normal:foundation  # Binomial coefficients are combinations
```
`atlas/graph/lessons/expected-value.json`
```
averaging-leveling>expected-value:foundation  # Expected value is a weighted levelling
```
`atlas/graph/lessons/genetics-probability.json`
```
counting-permutations>mendelian-inheritance:connection  # Punnett squares are counting
```
`atlas/graph/lessons/mean-median-mode.json`
```
averaging-leveling>mean-median-mode:foundation  # The levelling picture is the mean
```
`atlas/graph/lessons/random-walks.json`
```
kinetic-theory>brownian-motion-diffusion:foundation  # Brownian motion is molecular bombardment
```

#### A12 · signal (1 edges, 0 flagged [R])

`atlas/graph/lessons/wavelets.json`
```
convolution>wavelets:foundation  # A wavelet transform is convolution with scaled copies
```

#### A13 · computing/software (41 edges, 7 flagged [R])

`atlas/graph/lessons/how-containers-isolate-a-process.json`
```
privilege-levels>container-process-not-vm:foundation  # A container shares the host kernel
nested-paging>container-process-not-vm:connection  # What a VM pays for and a container does not
fork-copy-on-write>container-overlayfs-copyup:connection  # Copy-on-write for pages and for files
```
`atlas/graph/lessons/how-git-stores-history.json`
```
graph-algorithms>git-commit-dag:foundation  # History is a directed acyclic graph
hashing>git-blob-content-addressing:foundation  # Objects are named by their hash
predictive-compression-entropy>git-packfile-delta:connection  # Delta compression stores only the difference
```
`atlas/graph/lessons/how-llvm-compiles-your-code.json`
```
cisc-risc-micro-ops>llvm-instruction-selection:connection  # The compiler picks instructions; the core re-splits them
```
`atlas/graph/lessons/how-nginx-handles-ten-thousand-connections.json`
```
epoll-io-uring>nginx-epoll-reuseport:foundation  # The event loop is built on epoll
rss>nginx-epoll-reuseport:connection  # SO_REUSEPORT spreads connections the way RSS spreads packets
copy-or-share>nginx-sendfile-proxy-buffering:connection  # sendfile is zero-copy
poisson-process>nginx-limit-req-leaky-bucket:connection  # [R] Rate limiting is designed against bursty arrivals
redis-event-loop>nginx-epoll-reuseport:connection  # Two single-threaded event loops on epoll
```
`atlas/graph/lessons/how-postgresql-runs-a-query.json`
```
hashing>pg-hash-join-work-mem:foundation  # A hash join builds a hash table
binary-search>pg-nbtree-lehman-yao:foundation  # A B-tree is binary search with wide nodes
sorting-algorithms>pg-hash-join-work-mem:connection  # [R] Merge join and external sort are the alternative to hashing
block-device-lba-sectors>pg-slotted-page-hot:foundation  # An 8 KiB page is 16 sectors on the device
page-replacement>pg-shared-buffers-clock:connection  # Clock sweep is the OS page-replacement idea in user space
hdd-seek-rotation-latency>pg-cost-planner:connection  # random_page_cost encodes seek time
```
`atlas/graph/lessons/how-react-updates-the-dom.json`
```
v8-eventloop-microtasks>react-event-delegation-batching:foundation  # Batching is defined by task and microtask boundaries
chromium-layoutng-thrashing>react-layout-vs-passive-effect:connection  # useLayoutEffect runs before paint, where forced layout costs
chromium-renderingng-pipeline>react-two-phase-render-commit:connection  # React's commit hands over to the browser's pipeline
```
`atlas/graph/lessons/how-redis-answers-in-microseconds.json`
```
hashing>redis-incremental-rehash:foundation  # The dict is a hash table that resizes gradually
embeddings>redis-vector-sets-frontier:application  # [R] Vector sets store embeddings for similarity search
redis-embstr-listpack-encodings>redis-vector-sets-frontier:application  # [R] The kvobj layout continues the encoding story
```
`atlas/graph/lessons/how-threejs-draws-a-scene.json`
```
threejs-render-call>buffer-geometry:foundation  # What a render call consumes
graphics-pipeline>buffer-geometry:foundation  # Vertices are the pipeline's input
buffer-geometry>draw-call-cost:foundation  # Buffers and their binding are part of a draw call's cost
shader-program-cache>standard-material-brdf:foundation  # The material's formula is what the shader program computes
snell>standard-material-brdf:connection  # [R] Fresnel reflectance at grazing angles comes from refraction optics
rasterization-depth-test>mipmap-texture-filtering:foundation  # Texture lookups happen per rasterised fragment
sampling>mipmap-texture-filtering:foundation  # Mipmaps are a pre-filter against aliasing
pixel-quads>mipmap-texture-filtering:connection  # 2×2 quads exist to compute the mip level
scene-graph-world-matrix>quaternion-slerp:foundation  # Rotations in a node's transform are stored as quaternions
complex>quaternion-slerp:foundation  # Quaternions extend complex-number rotation to 3D
robot-kinematics>quaternion-slerp:connection  # Joint and tool orientations use the same representation
similarity-scaling>projection-depth-precision:foundation  # The perspective divide is similar triangles
pinhole-ratio>projection-depth-precision:foundation  # A camera projection is the pinhole model
matrix-transform>scene-graph-world-matrix:foundation  # World matrices are composed linear maps
```
`atlas/graph/lessons/how-v8-runs-javascript.json`
```
mispredict-cost-wide-core>v8-deoptimization-osr:connection  # Both speculate and pay to roll back
llvm-ssa-mem2reg-phi>v8-tiered-pipeline:connection  # [R] The optimising tiers work on SSA graphs
ieee754-bit-layout>v8-pointer-tagging-compression:connection  # [R] Smi against boxed double is a choice of number layout
```

#### A14 · computing/algorithms (3 edges, 0 flagged [R])

`atlas/graph/lessons/pagerank.json`
```
markov-chains>pagerank:foundation  # The random surfer is a Markov chain
graph-algorithms>pagerank:foundation  # The web as a directed graph
```
`atlas/graph/lessons/recursion-divide.json`
```
sequences-series>recursion-divide:connection  # Recurrences and their sums
```

#### A15 · computing/graphics (2 edges, 1 flagged [R])

`atlas/graph/lessons/computer-graphics.json`
```
three-views>graphics-pipeline:connection  # Three views are orthographic projections
```
`atlas/graph/lessons/robot-kinematics.json`
```
lever-pulley>robot-kinematics:connection  # [R] Joint torques are lever arithmetic
```

#### A16 · economics (7 edges, 3 flagged [R])

`atlas/graph/lessons/how-a-crisis-spreads.json`
```
epidemic-r0>contagion-financial-network:connection  # [R] A cascade spreads when each failure causes more than one
```
`atlas/graph/lessons/when-buyers-cant-see-quality.json`
```
veil-of-ignorance>certainty-equivalent-insurance:connection  # Maximin is the limit of risk aversion
```
`atlas/graph/lessons/why-a-few-firms-win.json`
```
training-cost>ai-stack-antitrust:application  # [R] Fixed training cost is the scale economy in the AI stack
logistic-growth>network-effects-critical-mass:connection  # Adoption follows the same S-curve
```
`atlas/graph/lessons/why-one-rate-moves-everything.json`
```
pid-controller>taylor-rule-neutral-rate:connection  # [R] A policy rule is a feedback controller on inflation and output
```
`atlas/graph/lessons/why-recessions-happen.json`
```
predator-prey>multiplier-accelerator-cycle:connection  # Oscillation from delayed feedback, in two fields
signal-detection-theory>leading-indicators-forecasting-record:connection  # An indicator's record is hits against false alarms
```

#### A17 · investment (3 edges, 0 flagged [R])

`atlas/graph/lessons/compound-interest.json`
```
sequences-series>compound-interest:foundation  # Compound growth is a geometric sequence
```
`atlas/graph/lessons/why-markets-go-mad.json`
```
sunk-cost>disposition-effect-overtrading:connection  # Holding losers is sunk-cost thinking with a price chart
sunk-cost>prospect-theory-loss-aversion:foundation  # Loss aversion is the mechanism behind honouring sunk costs
```

#### A18 · society (6 edges, 1 flagged [R])

`atlas/graph/lessons/same-votes-different-winner.json`
```
division-remainder>apportionment-alabama-paradox:foundation  # Largest-remainder apportionment is division with remainders
voting-rules-disagree>apportionment-alabama-paradox:connection  # Seat allocation is another rule whose choice changes the outcome
arrow-impossibility>apportionment-alabama-paradox:connection  # Balinski-Young is the apportionment counterpart of Arrow
voting-rules-disagree>gerrymandering:foundation  # Districting is a counting rule applied before the votes
duverger-tendency>gerrymandering:connection  # Single-member districts are where both effects live
ethical-frameworks>arrow-impossibility:connection  # [R] Social choice formalises the aggregation of preferences
```

#### A19 · engineering (1 edges, 0 flagged [R])

`atlas/graph/lessons/step-response.json`
```
ode-phase-portraits>step-response:foundation  # The second-order response is one such ODE
```

#### A20 · core (5 edges, 0 flagged [R])

`atlas/graph/lessons/core.json`
```
velocity-vt>derivative:foundation  # Slope of the graph is the derivative (filed with the `from` page: `derivative` is a core node)
velocity-vt>integral:foundation  # Area under the graph is the integral (filed with the `from` page: `integral` is a core node)
eigen>freqresp:connection  # Complex exponentials are eigenfunctions of LTI systems (filed with the `from` page: `freqresp` is a core node)
complex>poles:foundation  # Poles live in the complex plane (filed with the `from` page: `poles` is a core node)
derivative>gradient-descent:foundation  # The gradient is the derivative in many variables (filed with the `from` page: `gradient-descent` is a core node)
```

---

## 3. Tier B: the ten drafts

All ten are worth finishing; none is dropped, none merged whole. Two chapters of one draft are merged into live
nodes (B4). Ranked by value per unit of effort. "Old format" means `app.js` + `copy.zh.js` with no `page.json`:
those eight need the template conversion (`scripts/convert-essay.cjs`; HANDOFF: new registrations use the
template), an English translation, six or more static diagrams, and the fact check their `BRIEF.md` lists. The
recipe is HANDOFF "2026-11-18 这一轮": one finisher agent, then Haiku, then an independent review.

Collisions below come from a mechanical comparison of every draft's `REGISTRY.json` ids and aliases with
`site-registry.json` → `concepts` and with the other drafts (2026-12-02). Where a live concept is named as the
holder of an alias, the draft drops that alias unless the ruling says otherwise.

| Rank | Draft | Verdict | Effort | Why this rank |
|---|---|---|---|---|
| B1 | `physics/electromagnetism/what-travels-through-empty-space` | finish | low | Template, zh and en exist. Supplies the electromagnetic-wave prerequisite the audit says blocks 5 ladders. |
| B2 | `chemistry/reactions/which-way-reactions-go` | finish | high | Supplies Gibbs energy, entropy and the Boltzmann factor (blocks 6 ladders) and is the probability↔physics↔chemistry bridge. Twelve labs are not wired. |
| B3 | `tech/networks/how-a-web-page-arrives` | finish, trimmed | medium | Three live essays already name it in plain text. Fills networking above the NIC. |
| B4 | `tech/networks/how-much-a-wire-can-carry` | finish, trimmed | medium | Information theory hub: source coding, channel capacity, modern codes. Mostly primary-sourced already. |
| B5 | `tech/energy/how-electricity-reaches-you` | finish, trimmed | medium | The physical half of the live electricity-pricing essay, which names it. |
| B6 | `psychology/cognition/why-we-forget` | finish | medium | Second real psychology page; removes the last island. |
| B7 | `computing/ml/noise-into-pictures` | finish | medium | The only generative-image page; `random-walks` already points at it. |
| B8 | `earth/geo/what-magnitude-means` | finish | medium | Joins the two geophysics island lessons; brings power laws into earth. |
| B9 | `arts/music/why-notes-sound-good-together` | finish | medium | Opens `arts`; strong links to waves and Fourier. Needs a region mapping first (§5.3). |
| B10 | `biology/body/why-we-get-sleepy` | finish, **gated** | high, uncertain | The model's jet-lag direction is wrong at the default period. Fix and re-derive the model first; if one finisher session cannot make it match measured re-entrainment rates, hold the page. |

### 3.B1 · `physics/electromagnetism/what-travels-through-empty-space`

**Needs.** Resolve the translator's three doubts (essays-status-20261119: a ch2 caption says magnetic fields where
the quantity is current; a section-link text that does not match its heading; the ch12 High-NA date attributed to
ASML's CEO while BRIEF cites trade press). Verify the BRIEF's "Not verified from a primary source" list, the
Debye water parameters and the fibre absorption constants first. Independent review. Cut concepts from 21 to 12.

**Owns (one per chapter).** `+em-field-as-real-thing` (#ch1), `+maxwell-equations-integral` (#ch2; 位移电流 becomes
an alias), `+em-wave-equation` (#ch3; FDTD and the Courant condition become aliases),
`+refractive-index-fresnel` (#ch4), `+radiation-accelerating-charge` (#ch5; the half-wave dipole becomes an
alias), `+poynting-inverse-square-pressure` (#ch6; polarisation and Malus's law become aliases),
`+em-spectrum-photon-energy` (#ch7; microwave heating and exposure limits become aliases),
`+atmospheric-windows` (#ch8), `+friis-link-budget` (#ch9), `+optical-fibre-loss-1550` (#ch10),
`+diffraction-limit-rayleigh` (#ch11; phased arrays become aliases), `+em-frontier-2026` (#ch12). Not registered:
`+modulation-am-fm-qam` (link `modulation`), `+four-questions-for-a-link` (rule 1).

**Alias rulings.** Leaves with the live holder: 边带 / sidebands (`modulation`); 太阳常数 / solar constant
(`planetary-energy-balance`); 偶极辐射 / dipole radiation (`rayleigh-inverse-fourth-power`); 液晶屏原理
(`motion-blur`); high-NA EUV (`semiconductor-frontier`). Moves to this page: 瑞利判据 / Rayleigh criterion and
数值孔径 / numerical aperture go to `+diffraction-limit-rayleigh`, because this is the general statement and
`optical-lithography-resolution` is its application. 链路预算 / link budget belongs to `+friis-link-budget`, not
to B4.

**Must link.** `electric-fields`, `magnetic-force`, `electromagnetic-induction`, `magnets` (the fields the essay
unifies); `capacitor`, `inductor` (displacement current, energy in fields); `snell` (Fresnel is its amplitude
version); `interference`, `double-slit`, `standing-wave`; `photoelectric-effect`, `blackbody-radiation`
(spectrum and photon energy); `rayleigh-inverse-fourth-power`, `mie-scattering-white-clouds` (dipole radiation
applied); `greenhouse-one-layer`, `emission-height` (atmospheric windows); `modulation`, `sampling`, `spectrum`;
`path-loss-shannon-capacity`, `gps-pseudorange-clock-bias` (link budget applied); `optical-lithography-resolution`,
`euv-lithography`; `relativity` (c as a constant of the equations); `pcie-channel-loss` (loss per frequency on a
wire).

**Edges for the report.** `electric-fields>+em-field-as-real-thing:foundation`,
`electromagnetic-induction>+maxwell-equations-integral:foundation`,
`capacitor>+maxwell-equations-integral:connection`, `+maxwell-equations-integral>+em-wave-equation:foundation`,
`+em-wave-equation>+refractive-index-fresnel:foundation`, `snell>+refractive-index-fresnel:foundation`,
`+em-wave-equation>+radiation-accelerating-charge:foundation`,
`+radiation-accelerating-charge>rayleigh-inverse-fourth-power:connection`,
`+radiation-accelerating-charge>+poynting-inverse-square-pressure:foundation`,
`+em-wave-equation>+em-spectrum-photon-energy:foundation`,
`photoelectric-effect>+em-spectrum-photon-energy:connection`,
`+em-spectrum-photon-energy>+atmospheric-windows:foundation`, `+atmospheric-windows>greenhouse-one-layer:connection`,
`+poynting-inverse-square-pressure>+friis-link-budget:foundation`,
`path-loss-shannon-capacity>+friis-link-budget:foundation`, `modulation>+friis-link-budget:connection`,
`+refractive-index-fresnel>+optical-fibre-loss-1550:foundation`,
`interference>+diffraction-limit-rayleigh:foundation`,
`+diffraction-limit-rayleigh>optical-lithography-resolution:foundation`,
`+friis-link-budget>+em-frontier-2026:application`.

### 3.B2 · `chemistry/reactions/which-way-reactions-go`

**Needs.** Wire the twelve labs (`app.js` holds only the language switch; partials, strings and model functions
exist), write `tests/browser.cjs`, run it once in a browser, translate (the English is a stub), verify the BRIEF's
unverified list, review. This is a writer-sized job, not a finisher-sized one.

**Owns.** `+spontaneity-total-entropy` (#ch1), `+entropy-counting-microstates` (#ch2), `+boltzmann-factor` (#ch3),
`+gibbs-free-energy` (#ch4), `+chemical-potential` (#ch5), `+reaction-quotient-equilibrium-constant` (#ch6),
`+kinetics-vs-thermodynamics` (#ch7), `+coupled-reactions-ellingham` (#ch8), `+haber-bosch` (#ch9),
`+phase-separation-regular-solution` (#ch10), `+thermodynamic-minimum-frontier` (#ch11). Not registered:
`+four-questions-for-a-reaction` (rule 1).

**Alias rulings.** 玻尔兹曼分布 / Boltzmann distribution moves from `kinetic-theory` to `+boltzmann-factor`
(`kinetic-theory` keeps 麦克斯韦速率分布). ΔG = −nFE stays with `cell-voltage-half-reactions`. 油和水为什么不相溶
stays with `intermolecular-forces`. This page takes 熵 / 热力学第二定律 / second law only if no live concept holds
them; check `first-law-thermodynamics` and `carnot-cycle` at registration.

**Must link.** `dynamic-equilibrium`, `weak-acid-equilibrium`, `dissolution-saturation` (K, with a reason
behind it now); `activation-energy`, `collision-theory`, `enzymes` (rate against direction);
`first-law-thermodynamics`, `carnot-cycle`, `kinetic-theory`; `information-entropy`, `cross-entropy` (the same
logarithm of a count; say what is shared and what is not); `counting-permutations`, `probability`,
`binomial-normal` (microstate counting); `exp-log`; `electrochemistry`, `cell-voltage-half-reactions`
(ΔG = −nFE); `polymer-entropic-spring`, `protein-folding-hp`, `intermolecular-forces` (entropy-driven
structure); `coulomb-barrier` and `gamow-peak-reactivity` (the Boltzmann tail again); `photosynthesis`
(an uphill reaction that is paid for); `carbon-cycle` (air capture in ch11); `wrights-law-cost-curve` (electrolyser
cost, if ch11 keeps it).

**Edges for the report.** `first-law-thermodynamics>+spontaneity-total-entropy:foundation`,
`counting-permutations>+entropy-counting-microstates:foundation`,
`+entropy-counting-microstates>information-entropy:connection`,
`+entropy-counting-microstates>+boltzmann-factor:foundation`, `activation-energy>+boltzmann-factor:connection`,
`+boltzmann-factor>kinetic-theory:connection`, `+spontaneity-total-entropy>+gibbs-free-energy:foundation`,
`+gibbs-free-energy>+chemical-potential:foundation`,
`+chemical-potential>+reaction-quotient-equilibrium-constant:foundation`,
`dynamic-equilibrium>+reaction-quotient-equilibrium-constant:foundation`,
`weak-acid-equilibrium>+reaction-quotient-equilibrium-constant:connection`,
`activation-energy>+kinetics-vs-thermodynamics:foundation`,
`+gibbs-free-energy>+coupled-reactions-ellingham:foundation`,
`+coupled-reactions-ellingham>cell-voltage-half-reactions:foundation`,
`+kinetics-vs-thermodynamics>+haber-bosch:application`,
`+gibbs-free-energy>+phase-separation-regular-solution:foundation`,
`+entropy-counting-microstates>polymer-entropic-spring:foundation`, `+gibbs-free-energy>protein-folding-hp:foundation`,
`+gibbs-free-energy>+thermodynamic-minimum-frontier:application`.

### 3.B3 · `tech/networks/how-a-web-page-arrives`

**Needs.** Old format: conversion, translation, diagrams, review. When it registers, turn the plain-text mentions
of it into `[[...]]` links in `a-secret-in-public` (ch3 and the ch11 link list), `how-the-os-talks-to-hardware`
and `how-a-nic-moves-packets`.

**Owns (6).** `+dns-resolution` (#ch1), `+packet-switching` (#ch2), `+routing-shortest-path` (#ch3),
`+router-queue-loss` (#ch4), `+reliable-transport-arq` (#ch5), `+latency-budget` (#ch8).

**Merged into live nodes, not registered.** #ch6 is `tcp-congestion-control`'s subject and shares nine aliases
with it: attach the chapter to that node as a second lesson and add no node. #ch7 is
`diffie-hellman-key-exchange`'s subject: same treatment; the chapter keeps a two-paragraph recap and links.
`+web-page-slow-checklist` is not registered (rule 1). Aliases 数据包 / packet stay with `latency-bandwidth`;
TLS handshake stays with `certificates-chain-of-trust`.

**Must link.** `latency-bandwidth`, `tcp-congestion-control`; `shortest-path`, `graph-algorithms` (routing);
`hashing` (DNS caches, load balancing); `diffie-hellman-key-exchange`, `certificates-chain-of-trust`,
`rsa-signatures-padding`; `ethernet-frame`, `rx-path`, `rss` (where the packet goes next); `system-call`,
`epoll-io-uring`; `nginx-epoll-reuseport`, `nginx-http-phases-location` (the server end);
`chromium-html-parser-blocking`, `chromium-renderingng-pipeline` (what happens after arrival);
`poisson-process` (queue arrivals); `memory-wall-littles-law` (Little's law in the queue chapter); `feedback`;
`path-loss-shannon-capacity`, `handover-hysteresis` (the radio hop); `quorum-replication`.

**Edges for the report.** `hashing>+dns-resolution:connection`, `+dns-resolution>+packet-switching:foundation`,
`latency-bandwidth>+packet-switching:foundation`, `ethernet-frame>+packet-switching:connection`,
`shortest-path>+routing-shortest-path:foundation`, `+packet-switching>+routing-shortest-path:foundation`,
`+routing-shortest-path>+router-queue-loss:foundation`, `poisson-process>+router-queue-loss:foundation`,
`+router-queue-loss>+reliable-transport-arq:foundation`,
`+reliable-transport-arq>tcp-congestion-control:foundation`,
`+router-queue-loss>tcp-congestion-control:foundation`,
`+reliable-transport-arq>+latency-budget:foundation`,
`certificates-chain-of-trust>+latency-budget:connection`,
`+latency-budget>chromium-html-parser-blocking:connection`,
`+latency-budget>network-storage-latency:connection`.

### 3.B4 · `tech/networks/how-much-a-wire-can-carry`

**Needs.** Old format: conversion, translation, diagrams, review. Confirm the browser test's switch to instant
scrolling hides no real failure. Items the BRIEF labels "secondary only" are either sourced or labelled 某方声称.

**Owns (11).** `+source-coding-huffman-arithmetic` (#ch2), `+compression-is-prediction` (#ch3),
`+binary-symmetric-channel-capacity` (#ch4), `+shannon-hartley` (#ch5), `+noisy-channel-coding-theorem` (#ch6),
`+reed-solomon` (#ch8), `+ldpc-belief-propagation` (#ch9), `+polar-codes` (#ch10),
`+qam-adaptive-modulation` (#ch11), `+mimo-capacity` (#ch12), `+capacity-frontier` (#ch13).

**Merged into live nodes, not registered.** #ch1 (`+information-surprisal`) is `information-entropy`: attach as
a lesson; all six of its colliding aliases stay with the live holders. #ch7 uses the id `hamming-code`, which is
live on `inside-a-phone`: an exact id clash. Attach #ch7 to the live `hamming-code` as its deep lesson and do not
create a second node. `+reading-a-spec-sheet` is not registered (rule 1).

**Alias rulings.** 哈夫曼编码 / Huffman coding moves from `information-entropy` to
`+source-coding-huffman-arithmetic`. 信道容量 / channel capacity, 香农公式, 信噪比 / signal to noise ratio move
from `path-loss-shannon-capacity` to `+binary-symmetric-channel-capacity` and `+shannon-hartley`; the phone
chapter keeps 带宽和网速 and gains `path-loss-shannon-capacity>+shannon-hartley:foundation`. 有限域 / finite field
stays with `modular-arithmetic-finite-fields`. 重复码 / repetition code moves from `quantum-error-correction` to
`+noisy-channel-coding-theorem`. 链路预算 / link budget goes to B1. 光纤传输纪录 stays here
(`+capacity-frontier`), not in B1's frontier.

**Must link.** `information-entropy`, `cross-entropy`, `predictive-compression-entropy`; `tokens-bpe`,
`next-token-bigram`, `ngram-sparsity` (compression is prediction, and a language model is a compressor);
`hamming-code`, `ddr5-ecc`, `flash-endurance-ecc-tbw`, `pcie-flit`, `sas4-fec`, `replication-vs-erasure-coding`,
`t10-pi-dif` (codes in use); `modular-arithmetic-finite-fields` (Reed–Solomon arithmetic);
`quantum-error-correction`; `modulation`, `pcie-pam4`, `usb4-pam3-asymmetric` (symbols per level);
`path-loss-shannon-capacity`; `sampling`, `spectrum`, `fourier` (bandwidth); `gaussian`, `variance` (noise);
`bayes` (belief propagation is repeated Bayes); `eigen` (MIMO channels as singular values; link C2 when live);
`dsc-chroma`, `git-packfile-delta`; `shot-noise-frame-stacking`.

**Edges for the report.** `information-entropy>+source-coding-huffman-arithmetic:foundation`,
`+source-coding-huffman-arithmetic>+compression-is-prediction:foundation`,
`+compression-is-prediction>predictive-compression-entropy:connection`,
`next-token-bigram>+compression-is-prediction:connection`,
`information-entropy>+binary-symmetric-channel-capacity:foundation`,
`+binary-symmetric-channel-capacity>+shannon-hartley:foundation`, `spectrum>+shannon-hartley:foundation`,
`path-loss-shannon-capacity>+shannon-hartley:foundation`,
`+binary-symmetric-channel-capacity>+noisy-channel-coding-theorem:foundation`,
`+noisy-channel-coding-theorem>hamming-code:connection`, `hamming-code>+reed-solomon:foundation`,
`modular-arithmetic-finite-fields>+reed-solomon:foundation`,
`+reed-solomon>replication-vs-erasure-coding:foundation`, `bayes>+ldpc-belief-propagation:foundation`,
`+noisy-channel-coding-theorem>+ldpc-belief-propagation:foundation`,
`+ldpc-belief-propagation>+polar-codes:connection`, `modulation>+qam-adaptive-modulation:foundation`,
`+shannon-hartley>+qam-adaptive-modulation:foundation`, `+qam-adaptive-modulation>pcie-pam4:connection`,
`+shannon-hartley>+mimo-capacity:foundation`, `+shannon-hartley>+capacity-frontier:application`.

### 3.B5 · `tech/energy/how-electricity-reaches-you`

**Needs.** Old format: conversion, translation, diagrams, review. Then turn the plain-text mentions in
`how-electricity-is-priced` (top of the content files) and `how-power-reaches-the-cpu` into `[[...]]` links.

**Owns (9).** `+grid-inertia-swing-equation` (#ch1), `+governor-droop-agc` (#ch2), `+load-following-dispatch`
(#ch3), `+high-voltage-line-loss` (#ch4), `+transformer-ac-dc` (#ch5), `+three-phase-power` (#ch6),
`+duck-curve-net-load` (#ch8), `+grid-storage-round-trip` (#ch9), `+cascading-blackout-ufls` (#ch10).

**Not registered.** `+merit-order-pricing` (#ch7): the live `merit-order-marginal-pricing` owns the subject and
eight of its aliases. Shorten #ch7 to a recap that links the pricing essay, as that essay's BRIEF already
prescribes. Also drop: 负电价 / curtailment (`negative-prices-renewables`), 削峰填谷 / peak shaving
(`storage-arbitrage`), and the bare alias "transformer" (held by `attention-mechanism`; use 变压器 / power
transformer), and 光伏 on `+duck-curve-net-load` (reserved for C7). It keeps the physical aliases 鸭子曲线, 净负荷,
弃光, 弃风, 储能, 往返效率, 抽水蓄能.

**Must link.** `merit-order-marginal-pricing`, `scarcity-pricing-inelastic-demand`, `negative-prices-renewables`,
`storage-arbitrage`, `missing-money-capacity-payment`; `electromagnetic-induction` (generators and
transformers), `magnetic-force`; `ohms-law`, `power`, `series-parallel` (I²R loss); `sine`, `unit-circle`,
`complex` (three phases as rotating vectors); `feedback`, `pid-controller`, `step-response` (droop and AGC);
`oscillation`, `resonance` (the swing equation); `power-delivery-chain`, `psu-efficiency`, `datacenter-power`
(the last metres); `buck`, `boost`, `inductor` (conversion); `specific-capacity-energy-density`,
`cc-cv-fast-charging` (grid batteries); `contagion-financial-network` (cascades, by analogy only);
`work-energy` (inertia as stored kinetic energy).

**Edges for the report.** `work-energy>+grid-inertia-swing-equation:foundation`,
`oscillation>+grid-inertia-swing-equation:connection`,
`+grid-inertia-swing-equation>+governor-droop-agc:foundation`, `feedback>+governor-droop-agc:foundation`,
`+governor-droop-agc>+load-following-dispatch:foundation`,
`+load-following-dispatch>merit-order-marginal-pricing:foundation`,
`power>+high-voltage-line-loss:foundation`, `ohms-law>+high-voltage-line-loss:foundation`,
`electromagnetic-induction>+transformer-ac-dc:foundation`,
`+high-voltage-line-loss>+transformer-ac-dc:foundation`, `sine>+three-phase-power:foundation`,
`+transformer-ac-dc>power-delivery-chain:foundation`,
`+load-following-dispatch>+duck-curve-net-load:foundation`,
`+duck-curve-net-load>negative-prices-renewables:foundation`,
`+duck-curve-net-load>+grid-storage-round-trip:foundation`,
`+grid-storage-round-trip>storage-arbitrage:foundation`,
`+grid-inertia-swing-equation>+cascading-blackout-ufls:foundation`.

### 3.B6 · `psychology/cognition/why-we-forget`

**Needs.** Old format: conversion, translation, diagrams, review. Seven papers were read as abstracts only: open
them or label the claims. This is a field with replication problems; the review reads ch7–ch9 first.

**Owns (8).** `+forgetting-curve` (#ch1), `+mixture-of-exponentials` (#ch2), `+spacing-effect` (#ch3),
`+optimal-review-gap` (#ch4), `+spaced-repetition-schedule` (#ch5), `+review-workload` (#ch6),
`+testing-effect` (#ch7), `+illusion-of-learning` (#ch8). `+learning-research-robustness` (#ch9) is the closing
chapter and is not registered.

**Alias rulings.** 遗忘曲线 / forgetting curve moves from `working-memory-attention` to `+forgetting-curve`, with
`working-memory-attention>+forgetting-curve:foundation`. 半衰期 / half-life stays with `drug-half-life-plateau`
for now and moves to C5's decay concept when that is live; this page uses 记忆半衰期.

**Must link.** `working-memory-attention`, `signal-detection-theory` (recognition as detection);
`exp-log`, `drug-half-life-plateau` (exponential decay); `mean-vs-median-long-tail`, `fat-tails-levy-stable`
(a mixture of exponentials gives a power law); `regression-to-the-mean`, `multiple-comparisons`,
`small-sample-variability`, `hypothesis-testing` (how robust the findings are); `cache-replacement`,
`redis-approx-lru-morris-lfu` (forgetting policies in machines, by analogy);
`fast-weight-capacity`, `gated-deltanet-forgetting` (forgetting in a model's memory);
`bandit-arms` (scheduling reviews is explore against exploit); `goodharts-law` (test scores as targets).

**Edges for the report.** `working-memory-attention>+forgetting-curve:foundation`,
`exp-log>+forgetting-curve:foundation`, `+forgetting-curve>+mixture-of-exponentials:foundation`,
`+mixture-of-exponentials>fat-tails-levy-stable:connection`, `+forgetting-curve>+spacing-effect:foundation`,
`+spacing-effect>+optimal-review-gap:foundation`, `+optimal-review-gap>+spaced-repetition-schedule:application`,
`+spaced-repetition-schedule>+review-workload:foundation`, `+forgetting-curve>+testing-effect:connection`,
`+testing-effect>+illusion-of-learning:foundation`, `signal-detection-theory>+illusion-of-learning:connection`,
`drug-half-life-plateau>+forgetting-curve:connection`.

### 3.B7 · `computing/ml/noise-into-pictures`

**Needs.** Old format: conversion, translation, diagrams, review. It ships trained weights (`weights.js`,
`train.cjs`): the reviewer re-runs training once and confirms the page's numbers.

**Owns (10).** `+generation-as-sampling` (#ch1), `+forward-diffusion-process` (#ch2), `+score-and-langevin`
(#ch3), `+denoising-objective-tweedie` (#ch4), `+ddpm-vs-ddim` (#ch5), `+probability-flow-and-flow-matching`
(#ch6), `+classifier-free-guidance` (#ch7), `+diffusion-memorisation` (#ch8),
`+latent-diffusion-cross-attention` (#ch9), `+generative-model-frontier-2026` (#ch10).

**Alias rulings.** `diffusion-models-forward-process` (random-walks) stays as the introduction; enter
`diffusion-models-forward-process>+forward-diffusion-process:foundation` and move DDPM to `+ddpm-vs-ddim`.
Drop the bare alias 分数 (held by `fractions`; use 分数函数 / score function). "memorization" stays with
`ngram-sparsity`; use "diffusion memorization".

**Must link.** `random-walk-sqrt-t`, `brownian-motion-diffusion`, `diffusion-models-forward-process`;
`gaussian`, `variance`, `bayes` (the posterior mean); `montecarlo`, `markov-chains` (sampling); `gradient-descent`,
`backpropagation`, `training-cross-entropy`, `overfitting`; `ode-phase-portraits` (probability-flow ODE);
`attention-mechanism`, `attention-head`, `embeddings`, `cnn-feature-maps`; `temperature-top-p` (guidance against
temperature); `geometric-brownian-motion` (the same stochastic calculus in finance);
`lennard-jones-md` (Langevin dynamics in physics); `parameters-flops`, `quantization`.

**Edges for the report.** `probability-distribution>+generation-as-sampling:foundation`,
`diffusion-models-forward-process>+forward-diffusion-process:foundation`,
`brownian-motion-diffusion>+forward-diffusion-process:foundation`,
`+forward-diffusion-process>+score-and-langevin:foundation`, `gradient-descent>+score-and-langevin:connection`,
`+score-and-langevin>+denoising-objective-tweedie:foundation`, `bayes>+denoising-objective-tweedie:foundation`,
`+denoising-objective-tweedie>+ddpm-vs-ddim:foundation`,
`+ddpm-vs-ddim>+probability-flow-and-flow-matching:foundation`,
`ode-phase-portraits>+probability-flow-and-flow-matching:foundation`,
`+denoising-objective-tweedie>+classifier-free-guidance:foundation`,
`overfitting>+diffusion-memorisation:connection`, `attention-head>+latent-diffusion-cross-attention:foundation`,
`+ddpm-vs-ddim>+latent-diffusion-cross-attention:foundation`,
`+latent-diffusion-cross-attention>+generative-model-frontier-2026:application`.

### 3.B8 · `earth/geo/what-magnitude-means`

**Needs.** Old format: conversion, translation, diagrams, review.

**Owns (8).** `+stick-slip-elastic-rebound` (#ch1), `+moment-magnitude` (#ch2), `+intensity-attenuation` (#ch3),
`+sp-location-early-warning` (#ch4), `+burridge-knopoff-ofc` (#ch5), `+gutenberg-richter` (#ch6),
`+omori-aftershocks` (#ch7), `+earthquake-prediction` (#ch8).

**Alias rulings.** 地震是怎么发生的 / what causes earthquakes stay with `plate-tectonics` (the introduction);
this page takes 弹性回跳, 震级, 里氏震级, 矩震级, 烈度 and their English forms.

**Must link.** `plate-tectonics`, `seismic-waves`; `exp-log` (a logarithmic scale; 32 times the energy per unit);
`stress-strain` (elastic energy stored in rock); `work-energy`; `sound-waves`; `fat-tails-levy-stable`,
`mean-vs-median-long-tail` (Gutenberg–Richter is a power law); `poisson-process` (and where it fails:
clustering); `base-rate-neglect`, `leading-indicators-forecasting-record`, `positive-predictive-value`
(prediction as a classifier with a low base rate); `chaos-threebody` (why it cannot be forecast);
`gps-pseudorange-clock-bias` (locating by arrival-time differences is the same geometry);
`junk-bonds-default-clustering` (clustered rare events, by analogy only); `risk-pooling` (insurance for
correlated losses).

**Edges for the report.** `plate-tectonics>+stick-slip-elastic-rebound:foundation`,
`stress-strain>+stick-slip-elastic-rebound:foundation`, `+stick-slip-elastic-rebound>+moment-magnitude:foundation`,
`exp-log>+moment-magnitude:foundation`, `+moment-magnitude>+intensity-attenuation:foundation`,
`seismic-waves>+sp-location-early-warning:foundation`,
`+stick-slip-elastic-rebound>+burridge-knopoff-ofc:foundation`,
`+burridge-knopoff-ofc>+gutenberg-richter:foundation`, `fat-tails-levy-stable>+gutenberg-richter:connection`,
`+gutenberg-richter>+omori-aftershocks:foundation`, `poisson-process>+omori-aftershocks:connection`,
`+omori-aftershocks>+earthquake-prediction:foundation`, `base-rate-neglect>+earthquake-prediction:foundation`.

### 3.B9 · `arts/music/why-notes-sound-good-together`

**Needs.** Old format: conversion, translation, diagrams, review. The `arts` category has no atlas region:
§5.3 must be done first or the importer stops, as it did for `investment` last round.

**Owns (9).** `+harmonics-and-timbre` (#ch1), `+simple-ratios-shared-harmonics` (#ch2), `+beats-and-roughness`
(#ch3), `+dissonance-curve` (#ch4), `+timbre-moves-consonance` (#ch5), `+pythagorean-tuning-comma` (#ch6),
`+why-twelve-notes` (#ch7), `+equal-temperament` (#ch8), `+consonance-culture` (#ch9).

**Alias rulings.** `musical-intervals` (the lesson) stays the introduction and keeps 音程 and 协和音程. The
question-form aliases 为什么有些音放在一起好听 / why do some notes sound good together and "consonance" move to
`+dissonance-curve`; 十二平均律 moves to `+equal-temperament`. "fundamental frequency" stays with
`standing-wave`.

**Must link.** `musical-intervals`, `harmonic-function`; `standing-wave`, `sound-waves`, `sound-vibration`,
`resonance`; `fourier`, `spectrum`, `superposition` (harmonics); `interference` (beats); `fractions`, `exp-log`
(ratios against the twelfth root of two); `euclidean-algorithm` (continued fractions pick 12, 19, 31, 53);
`vowel-formants` (timbre in speech); `sampling`; `signal-detection-theory` (just-noticeable differences);
`wavelets` (time against frequency in hearing).

**Edges for the report.** `standing-wave>+harmonics-and-timbre:foundation`,
`fourier>+harmonics-and-timbre:foundation`, `+harmonics-and-timbre>+simple-ratios-shared-harmonics:foundation`,
`musical-intervals>+simple-ratios-shared-harmonics:foundation`, `interference>+beats-and-roughness:foundation`,
`+beats-and-roughness>+dissonance-curve:foundation`, `+simple-ratios-shared-harmonics>+dissonance-curve:connection`,
`+dissonance-curve>+timbre-moves-consonance:foundation`, `fractions>+pythagorean-tuning-comma:foundation`,
`+pythagorean-tuning-comma>+why-twelve-notes:foundation`, `euclidean-algorithm>+why-twelve-notes:connection`,
`+why-twelve-notes>+equal-temperament:foundation`, `exp-log>+equal-temperament:foundation`,
`+equal-temperament>harmonic-function:connection`, `+dissonance-curve>+consonance-culture:connection`.

### 3.B10 · `biology/body/why-we-get-sleepy` (gated)

**Gate.** At the default intrinsic period (24.2 h) the model re-entrains faster after eastward than after
westward travel, the opposite of measured data. The finisher's first task is the model: re-derive the phase
response curve and the entrainment equation, test against published re-entrainment rates (about 1 h/day east,
1.5 h/day west), and only then touch prose. If it cannot be fixed, report and stop; the lead holds the page.

**Owns (9).** `+sleep-pressure-process-s` (#ch1), `+two-process-model` (#ch2), `+all-nighter-recovery-sleep`
(#ch3), `+circadian-period-free-run` (#ch4), `+light-phase-response-curve` (#ch5), `+chronotype-entrainment`
(#ch6), `+jet-lag-reentrainment` (#ch7), `+social-jetlag-shift-work` (#ch8), `+caffeine-half-life` (#ch9).

**Must link.** `steady-state-set-point`, `drug-half-life-plateau` (caffeine is its worked case; do not re-teach
half-life), `glucose-feedback`, `fever-set-point` (other set points); `feedback`, `oscillation`, `resonance`
(entrainment is a driven oscillator); `ode-phase-portraits`; `exp-log` (the saturating rise and decay of sleep
pressure); `earth-rotation-day-night`, `latitude-longitude`, `seasons-orbit` (time zones and day length);
`action-potential`, `resting-potential`; `eye-vision` (light input); `therapeutic-window`;
`regression-to-the-mean` and `small-sample-variability` (sleep studies).

**Edges for the report.** `steady-state-set-point>+sleep-pressure-process-s:foundation`,
`exp-log>+sleep-pressure-process-s:foundation`, `+sleep-pressure-process-s>+two-process-model:foundation`,
`oscillation>+two-process-model:foundation`, `+two-process-model>+all-nighter-recovery-sleep:application`,
`+two-process-model>+circadian-period-free-run:foundation`,
`+circadian-period-free-run>+light-phase-response-curve:foundation`,
`+light-phase-response-curve>+chronotype-entrainment:foundation`, `resonance>+chronotype-entrainment:connection`,
`+chronotype-entrainment>+jet-lag-reentrainment:application`,
`earth-rotation-day-night>+jet-lag-reentrainment:connection`,
`+chronotype-entrainment>+social-jetlag-shift-work:application`,
`drug-half-life-plateau>+caffeine-half-life:foundation`, `+sleep-pressure-process-s>+caffeine-half-life:connection`.

---

## 4. Tier C: eighteen new essays

Ranking rule: an essay's rank is the number of live concepts in **other** pages that would gain a `foundation`
edge from it or that currently assume what it teaches (the "feeds" figure, counted from the must-link lists),
with a bonus when the essay is the first bridge between two domains or the second page of a field that has one.
Breadth alone does not rank. Each brief follows TASK-econ-series §3.11. Every essay: deep-essay style, zh and
en, a final 「前沿在哪」 chapter with dated and sourced facts split into 已确立 / 已演示 / 某方声称, concepts capped by
rule 3.

| Rank | Slug | Feeds | Hole it fills |
|---|---|---|---|
| C1 | `probability/inference/how-we-know-what-causes-what` | 15 | Causal inference: assumed by seven economics chapters, vaccines, `numbers-lie` |
| C2 | `math/linear-algebra/how-much-is-in-a-table` | 14 | SVD, PCA, least squares: assumed by ML, portfolio and yield-curve chapters |
| C3 | `math/calculus/the-best-under-constraints` | 13 | Optimisation: Lagrange, LP, duality, SGD |
| C4 | `computing/ml/what-a-neural-network-is` | 12 | The missing entry page for all of `computing/ml` |
| C5 | `physics/modern/how-a-reactor-stays-critical` | 10 | Radioactive decay and fission; pairs with the fusion island |
| C6 | `psychology/decision/why-we-choose-badly` | 12 | Judgement and decision-making; the economics↔psychology bridge |
| C7 | `tech/energy/how-a-solar-cell-works` | 11 | Applies the chip essay's physics; joins tech to the electricity market |
| C8 | `biology/molecules/reading-and-editing-dna` | 9 | Molecular biology after the central dogma |
| C9 | `economics/markets/why-housing-costs-so-much` | 12 | Economics follow-up (TASK-econ-series §3.10) |
| C10 | `economics/public-finance/what-carbon-should-cost` | 12 | First real economics↔earth bridge |
| C11 | `society/networks/how-small-choices-become-big-patterns` | 11 | Second society page; collective behaviour |
| C12 | `language/statistics/why-a-few-words-do-most-of-the-work` | 9 | Third language page; language↔information theory |
| C13 | `engineering/structures/why-bridges-stand` | 9 | Third engineering page; gives school mechanics a destination |
| C14 | `earth/climate/how-weather-is-forecast` | 10 | Weather; chaos, ensembles and Kalman filtering applied |
| C15 | `computing/systems/how-a-blockchain-agrees` | 11 | Computing↔money bridge (5 edges today) |
| C16 | `computing/ml/how-machines-learn-by-trial` | 8 | Reinforcement learning |
| C17 | `tech/home/how-a-heat-pump-moves-heat` | 7 | Everyday technology; applies Carnot |
| C18 | `arts/colour/what-colour-is` | 8 | Second arts page; joins five scattered colour chapters |

**The three economics follow-ups.** I could not find a list of three in HANDOFF.md; the open economics items on
record are the two left in TASK-econ-series §3.10 (housing; behavioural economics outside finance, which that
section assigns to `psychology`). They are C9 and C6. The third, carbon pricing (C10), is my pick, because it is
the only candidate that joins economics to earth. If the lead has a different third item in mind, swap it for C10.

**Considered and not chosen this round:** small buses (I²C, SPI, UART), phone storage, SQLite, Kafka, Raft
(more computing breadth); recommender systems (after C2, as its application); robot localisation; motors and
inverters; the rocket equation; map projections; protein structure prediction (after B2 and C8).

### C1 · `probability/inference/how-we-know-what-causes-what/`

**怎么知道是 A 导致了 B / How Do We Know What Causes What?** Stage: university.

One question: 两件事总是一起出现，怎么判断是一个引起另一个，而不是别的东西同时引起了它们？

Chapter ladder:
1. 相关从哪里来：因果、反向、共同原因、选择。(`+confounding-causal-diagram`; `simpsons-paradox` is the
   introduction and keeps its aliases.)
2. 随机分组为什么管用。(`+randomised-controlled-trial`)
3. 不能做实验时：前后对比加对照组。(`+difference-in-differences`)
4. 借一个只影响原因的变量。(`+instrumental-variables`)
5. 门槛两边的人。(`+regression-discontinuity`)
6. 实验多大才够，结论能重复吗。(`+statistical-power-replication`)
7. 前沿在哪：合成控制、因果森林、预注册之后的可重复率。(`+causal-inference-frontier`)

Models: a three-node causal diagram the reader rewires, with the regression slope recomputed live; a
randomisation simulator that shows covariate balance improving with n; a two-group two-period panel where the
reader breaks the parallel-trends assumption; an instrument whose strength the reader lowers until the estimate
explodes; a power calculator with a "run 100 studies" button showing how many significant results are true.

Prerequisites: `regression-correlation`, `hypothesis-testing`, `confidence-interval`, `probability`.

Must link, never re-teach: `simpsons-paradox`, `survivorship-bias`, `regression-to-the-mean`,
`multiple-comparisons`, `small-sample-variability`, `base-rate-neglect` (numbers-lie);
`vaccine-efficacy-relative-risk` (an RCT read out); `relative-vs-absolute-risk`; `monopsony-minimum-wage`
(Card and Krueger as the worked difference-in-differences); `measuring-tariff-pass-through`;
`tax-frontier-2026`; `ai-labour-evidence-frontier`; `institutions-growth-evidence` (settler mortality as an
instrument, and its critics); `phillips-curve-slope-evidence`; `benchmark-noise`; `bandit-arms` (A/B testing
against adaptive allocation); `positive-predictive-value`; `goodharts-law`.

Aliases it owns: 因果推断, 工具变量, 断点回归, 统计功效, 可重复性危机, causal inference, natural experiment,
instrumental variable, regression discontinuity, statistical power, replication crisis. Must not take:
相关不等于因果, RCT, confounder, 混杂因素 (`simpsons-paradox`; the registrar moves RCT, confounder and 混杂因素 here
when this page registers and leaves 相关不等于因果 on the introduction); 随机对照试验 (`vaccine-efficacy-relative-risk`; move here);
双重差分 (`measuring-tariff-pass-through`; move here, that chapter links).

Sources to start from: Angrist and Pischke, Mostly Harmless Econometrics; Hernán and Robins, Causal Inference:
What If (free online); Card and Krueger 1994 and the later re-analyses; Open Science Collaboration 2015; the
2019 and 2021 economics Nobel scientific backgrounds.

Risk: low. Named studies are presented with their critics.

### C2 · `math/linear-algebra/how-much-is-in-a-table/`

**一张大表里到底有多少信息 / How Much Is Really in a Big Table?** Stage: university.

One question: 一千行一千列的表，为什么常常只用几十个数就能说清楚？

Chapter ladder:
1. 任何矩阵都是旋转、拉伸、再旋转。(`+svd-geometry`)
2. 砍掉小的拉伸：最好的低秩近似。(`+low-rank-approximation`)
3. 数据的主方向。(`+pca-principal-components`)
4. 方程比未知数多的时候。(`+least-squares-pseudoinverse`)
5. 给一张填不满的表补空。(`+matrix-factorisation-completion`)
6. 噪声自己也有奇异值。(`+random-matrix-noise-floor`)
7. 前沿在哪：随机化 SVD、LoRA 的秩选多大、嵌入的有效维数。(`+low-rank-frontier`)

Models: a 2×2 matrix acting on the unit circle with its singular vectors drawn; a rank-k slider on a real image
with the error curve; PCA on a draggable point cloud; least squares with a movable outlier; a ratings matrix
factorised by alternating least squares; the Marchenko–Pastur bulk against planted signal.

Prerequisites: `vectors`, `matrix-transform`, `eigen`, `determinant`.

Must link: `regression-correlation` (owns 最小二乘 as a statistics idea; this page gives the geometry and links),
`variance`, `gaussian`; `embeddings`, `word-vectors`; `lora-finetuning`, `fast-weight-capacity`,
`linear-attention-associativity`; `level-slope-curvature` (PCA of yield curves, already live), `factor-models-alpha`,
`diversification`, `estimation-error-portfolio`, `mean-variance-efficient-frontier` (why estimated covariance
matrices mislead: chapter 6); `pagerank` (a dominant eigenvector); `predictive-compression-entropy`, `dsc-chroma`
(transform coding); `kalman`; `quantization`; `pythagorean-theorem` (orthogonal projection).

Aliases it owns: 奇异值分解, SVD, 主成分分析, PCA, 低秩近似, 降维, 伪逆, 矩阵分解, 推荐系统 矩阵分解, low-rank approximation,
dimensionality reduction, pseudoinverse, matrix factorisation. Must not take: 最小二乘 / least squares
(`regression-correlation`), 利率主成分 (`level-slope-curvature`), 特征值 (`eigen`).

Sources: Strang, Introduction to Linear Algebra; Trefethen and Bau, Numerical Linear Algebra; Eckart and Young
1936; Koren, Bell and Volinsky 2009; Halko, Martinsson and Tropp 2011; Hu et al. 2021 (LoRA).

### C3 · `math/calculus/the-best-under-constraints/`

**有限制的时候，怎么找到最好的 / The Best You Can Do Under Constraints.** Stage: university.

One question: 预算、产能、时间都有上限，「最好」在哪里，放宽一点上限值多少？

Chapter ladder:
1. 碗和山地：为什么凸的问题好解。(`+convexity-local-global`)
2. 等高线和约束相切。(`+lagrange-multiplier-shadow-price`)
3. 不等式约束：哪条在起作用。(`+kkt-active-constraints`)
4. 线性规划：答案在角上。(`+linear-programming-vertices`)
5. 每个问题都有一个影子问题。(`+lp-duality`)
6. 只看一小批数据也能下山。(`+stochastic-gradient-noise`)
7. 整数一进来就难了。(`+integer-programming-hardness`)
8. 前沿在哪：求解器的规模、内点法、学习出来的启发式。(`+optimisation-frontier`)

Models: a 2-D landscape with gradient descent started from draggable points on a convex and a non-convex
surface; a budget line sliding on utility contours with the multiplier read out as "what one more yuan buys";
an LP polygon with a movable objective and the dual prices shown on each edge; a four-plant electricity dispatch
solved as an LP whose dual is the clearing price; SGD with a batch-size slider; a small knapsack by branch and
bound.

Prerequisites: `derivative`, `slope`, `inequalities`, `simultaneous-equations`, `vectors`.

Must link: `gradient-descent`, `newton-method`, `contour-lines`, `taylor-series`; `marginal-thinking`,
`opportunity-cost` (a multiplier is a marginal value); `supply-demand`; `merit-order-marginal-pricing`,
`storage-arbitrage`, `scarcity-pricing-inelastic-demand` (dispatch as an LP; the price is the dual);
`mean-variance-efficient-frontier`, `sharpe-ratio-capital-market-line`, `kelly-criterion`;
`monopoly-pricing-lerner` (MR = MC is a first-order condition); `training-cross-entropy`, `backpropagation`,
`overfitting`; `shortest-path` (an LP in disguise); `pg-cost-planner`, `llvm-register-allocation-spill` (optimisers
inside software); `big-o-notation` (why integer programs are hard); `auctions`, `mechanism-auction`.

Aliases it owns: 最优化, 凸优化, 拉格朗日乘数, 线性规划, 对偶, 整数规划, optimisation, convex optimisation, Lagrange
multiplier, linear programming, duality, integer programming. Must not take: 随机梯度下降, SGD
(`gradient-descent`); 影子价格, shadow price (`price-controls-shortage`); 梯度下降 (`training-cross-entropy`
holds the alias, `gradient-descent` the title); 牛顿法 (`newton-method`), 边际 (`marginal-thinking`).

Sources: Boyd and Vandenberghe, Convex Optimization (free online); Dantzig 1947 and Matoušek and Gärtner,
Understanding and Using Linear Programming; Bottou, Curtis and Nocedal 2018; a system operator's market-clearing
documentation for the dispatch example.

### C4 · `computing/ml/what-a-neural-network-is/`

**神经网络到底是什么 / What a Neural Network Actually Is.** Stage: senior (the entry page of the field).

One question: 一堆乘法和加法，怎么就能认出猫、听懂话？

Chapter ladder:
1. 机器学习：不写规则，给例子。(`+learning-from-examples`)
2. 一个神经元：加权求和再过一道门。(`+artificial-neuron-perceptron`)
3. 一层解决不了异或。(`+hidden-layers-nonlinearity`)
4. 足够宽就能拟合任何曲线，这说明了什么、没说明什么。(`+universal-approximation`)
5. 输出变成概率，错了多少变成一个数。(`+softmax-loss`)
6. 训练就是下山：这里只讲整体，细节各有一页。(linked, no concept)
7. 学到的是特征。(`+learned-features-representation`)
8. 前沿在哪：从感知机到大模型，规模改变了什么。(`+neural-network-scale-frontier`)

Models: a perceptron with draggable weights and its decision line; a 2-2-1 network solving XOR with the hidden
space drawn; a one-hidden-layer network fitting a curve the reader draws, with a width slider; softmax bars
with a temperature knob; a small trained digit classifier whose first-layer features are shown.

Prerequisites: `slope`, `coordinate-plane`, `probability`.

Must link: `gradient-descent`, `backpropagation`, `overfitting` (each already a page: chapter 6 is a map of
them); `cnn-feature-maps`, `embeddings`, `attention-mechanism`, `decision-trees` (other model families);
`matrix-transform`, `vectors` (a layer is a linear map); `regression-correlation` (a neuron without the gate is
a regression); `cross-entropy`, `training-cross-entropy`; `llm-sampling`, `temperature-top-p`; `transformer-block`,
`parameters-flops`, `scaling-laws-chinchilla` (where the story continues); `action-potential`,
`resting-potential` (what the biological neuron does that this one does not); `relay-logic-gates`,
`nand-universality` (XOR from gates against XOR learned); `mma-number-formats`, `tiled-matmul-gpu` (why GPUs).

Aliases it owns: 神经网络, 什么是神经网络, 机器学习是什么, 深度学习, 感知机, 激活函数, 万能近似定理, neural network,
what is machine learning, deep learning, perceptron, activation function, universal approximation. Must not
take: 卷积神经网络 (`cnn-feature-maps`), 反向传播, 过拟合.

Sources: Rosenblatt 1958; Minsky and Papert 1969; Cybenko 1989 and Hornik 1991; Nielsen, Neural Networks and
Deep Learning (free online); Goodfellow, Bengio and Courville, chapter 6.

### C5 · `physics/modern/how-a-reactor-stays-critical/`

**核反应堆怎么做到既不灭也不炸 / How a Reactor Stays Critical.** Stage: university.

One question: 链式反应每一代都在翻倍，反应堆凭什么能稳稳停在「正好一倍」？

Chapter ladder:
1. 不稳定的原子核：衰变与半衰期。(`+radioactive-decay-half-life`)
2. 一个中子换两三个。(`+fission-chain-reaction-k`)
3. 中子要先慢下来。(`+neutron-moderation-cross-section`)
4. 千分之七的缓发中子，是全部的操作余地。(`+delayed-neutrons-reactor-control`)
5. 温度升高，反应自己变弱。(`+negative-temperature-coefficient`)
6. 停堆之后还在发热。(`+decay-heat`)
7. 乏燃料和废料的时间尺度。(`+spent-fuel-waste`)
8. 前沿在哪：小型堆、第四代堆、建设成本。(`+fission-frontier`)

Models: decay chains with adjustable half-lives; a neutron-generation simulator with k as a slider; elastic
collisions against hydrogen, deuterium and carbon; point kinetics with and without delayed neutrons (period
against reactivity); a feedback loop with a temperature coefficient of either sign (the RBMK case); the decay
heat curve after shutdown.

Prerequisites: `atomic-structure`, `exp-log`, `binding-energy-fusion-yield`.

Must link: `binding-energy-fusion-yield`, `coulomb-barrier`, `quantum-tunneling` (alpha decay is tunnelling out),
`relativity`; `drug-half-life-plateau` (holds 半衰期 today: the registrar moves the bare term here and leaves
药物半衰期 there); `epidemic-r0`, `herd-immunity-threshold` (k and R₀ are the same number); `logistic-growth`;
`feedback`, `poles`, `step-response` (reactor period and stability); `momentum-collision` (moderation is
billiards); `poisson-process` (decay counts); `carnot-cycle`, `first-law-thermodynamics` (why 33% efficiency);
`merit-order-marginal-pricing`, `lcoe-capture-price`, `missing-money-capacity-payment`; `wrights-law-cost-curve`
(a technology whose cost went up); `fusion-gain-definitions`; `thermal-runaway` (the same race between heat made
and heat removed).

Aliases it owns: 核裂变, 链式反应, 临界, 放射性衰变, 慢化剂, 缓发中子, 衰变热, 核废料, 小型模块化反应堆, nuclear
fission, chain reaction, criticality, radioactive decay, moderator, delayed neutrons, decay heat, nuclear waste,
SMR. Moves here when this page registers: 半衰期 / half-life from `drug-half-life-plateau`, which keeps 药物半衰期 /
drug half-life. Must not take: "fusion vs fission" (`binding-energy-fusion-yield`).

Sources: Lamarsh and Baratta, Introduction to Nuclear Engineering; Krane, Introductory Nuclear Physics; IAEA
PRIS; the IAEA and national-regulator reports on Chernobyl and Fukushima; NEA cost studies.

Risk: medium. Safety is presented as mechanisms and published records; no judgement on any country's policy.

### C6 · `psychology/decision/why-we-choose-badly/`

**明知道不划算，为什么还是这么选 / Why We Choose Badly, Predictably.** Stage: senior.

One question: 人的选择偏离「算清楚再选」的方向为什么这么固定，固定到可以预测？

Chapter ladder:
1. 第一个数字会拖住后面的估计。(`+anchoring-adjustment`)
2. 今天的一块钱和明天的一块钱：不一致的耐心。(`+present-bias-hyperbolic-discounting`)
3. 不选也是一种选。(`+default-effect-choice-architecture`)
4. 钱在心里分了账户。(`+mental-accounting`)
5. 觉得自己有九成把握的时候。(`+overconfidence-calibration`)
6. 容易想到的就觉得常见。(`+availability-representativeness`)
7. 哪些结论站住了：重复实验之后。(`+behavioural-replication-record`)
8. 前沿在哪：助推的真实效果大小、大样本重测。(`+behavioural-frontier`)

Models: an anchoring experiment the reader takes, scored against published effect sizes; exponential against
hyperbolic discounting with a preference-reversal point; an opt-in against opt-out enrolment simulator; a
calibration game (ten 90% intervals) with the reader's hit rate; a funnel plot showing how publication bias
inflates an effect.

Prerequisites: `expected-value`, `probability`.

Must link: `prospect-theory-loss-aversion`, `disposition-effect-overtrading`, `information-cascade-herding`
(why-markets-go-mad owns these; link, do not re-teach); `sunk-cost`, `marginal-thinking`, `opportunity-cost`,
`incentives`; `present-value-discounting`, `interest-price-of-time` (the exponential benchmark);
`lifetime-budget-saving-rate`, `emergency-fund-self-insurance`, `regular-investing-lump-sum` (defaults and
saving); `certainty-equivalent-insurance`; `base-rate-neglect`, `regression-to-the-mean`, `survivorship-bias`,
`multiple-comparisons`; `signal-detection-theory` (calibration against sensitivity); `bayes`;
`working-memory-attention`; `veil-of-ignorance`, `ethical-frameworks` (is a nudge legitimate);
`pension-paygo-dependency` (auto-enrolment); `credit-score`; C1's power-and-replication chapter when live.

Aliases it owns: 锚定效应, 现时偏好, 双曲贴现, 拖延, 默认选项, 助推, 心理账户, 可得性启发, 认知偏差, 行为经济学,
anchoring, present bias, hyperbolic discounting, default effect, nudge, mental accounting, overconfidence,
availability heuristic, cognitive bias, behavioural economics. Must not take: 损失厌恶, 前景理论
(`prospect-theory-loss-aversion`), 沉没成本 (`sunk-cost`), 过度自信 as held by `disposition-effect-overtrading`
(move the bare term here; that chapter keeps 过度交易).

Sources: Tversky and Kahneman 1974; Laibson 1997; Madrian and Shea 2001; Thaler 1999; Camerer et al. 2016 and
2018 (replications); DellaVigna and Linos 2022 (nudge units); Maier et al. 2022 on publication bias in nudging.

Risk: medium. Several famous effects did not replicate; chapter 7 says which.

### C7 · `tech/energy/how-a-solar-cell-works/`

**一块硅片怎么把阳光变成电 / How a Solar Cell Turns Light into Current.** Stage: university.

One question: 为什么单结硅电池的效率卡在三成上下，而价格十五年掉了九成？

Chapter ladder:
1. 光子把电子踢过带隙。(`+photovoltaic-effect`)
2. 结把电子和空穴分开：电流、电压和 I–V 曲线。(`+solar-cell-iv-curve`)
3. 带隙选大选小都亏：肖克利–奎伊瑟极限。(`+shockley-queisser-limit`)
4. 从电池到组件到电站：损失一层层扣。(`+module-system-losses`)
5. 一年发多少电：容量因子。(`+capacity-factor-insolation`)
6. 叠起来越过极限。(`+tandem-perovskite`)
7. 前沿在哪：效率纪录、钙钛矿寿命、每瓦成本。(`+pv-frontier`)

Models: the solar spectrum with a band-gap slider showing thermalisation and below-gap losses; the diode
equation with illumination, and the maximum-power point; series and shunt resistance; a tilt-and-latitude
yield calculator; a two-junction stack with current matching.

Prerequisites: `energy-bands-band-gap`, `semiconductor-doping`, `pn-junction`, `photoelectric-effect`.

Must link: `blackbody-radiation`, `skylight-spectrum-peaks-in-uv`, `planetary-energy-balance` (the incoming
spectrum and the solar constant); `power`, `series-parallel`, `ohms-law` (cells in strings; shading);
`buck`, `boost`, `pwm` (maximum-power-point tracking is a converter); `seasons-orbit`, `latitude-longitude`
(sun angle); `wrights-law-cost-curve` (holds "why did solar get cheap": link, do not take),
`battery-learning-curve`; `lcoe-capture-price`, `negative-prices-renewables`, `storage-arbitrage`,
`merit-order-marginal-pricing`; `die-yield-cost` (wafers again); `carnot-cycle` (the thermodynamic bound on any
solar converter); B5's duck-curve concept when live.

Aliases it owns: 太阳能电池, 光伏, 光伏效应, 肖克利–奎伊瑟极限, 钙钛矿电池, 叠层电池, 容量因子, 最大功率点, solar cell,
photovoltaics, Shockley–Queisser limit, perovskite solar cell, tandem cell, capacity factor, maximum power
point. Must not take: why did solar get cheap, solar module prices (`wrights-law-cost-curve`); solar constant
(`planetary-energy-balance`); solar spectrum (`skylight-spectrum-peaks-in-uv`).

Sources: Shockley and Queisser 1961; Würfel, Physics of Solar Cells; the NREL efficiency chart (dated); Fraunhofer
ISE Photovoltaics Report; IRENA cost reports; ITRPV roadmap.

### C8 · `biology/molecules/reading-and-editing-dna/`

**怎么读一段 DNA，又怎么改它 / Reading and Editing DNA.** Stage: university.

One question: 三十亿个字母，怎么读出来，又怎么只改其中一个？

Chapter ladder:
1. 把一个分子变成十亿个：PCR。(`+pcr-exponential-amplification`)
2. 一个一个读：从桑格法到边合成边测。(`+dna-sequencing-methods`)
3. 把碎片拼回去：覆盖度与组装。(`+genome-assembly-coverage`)
4. 细菌的免疫系统变成剪刀。(`+crispr-cas9-guide-matching`)
5. 剪错地方怎么办：脱靶，以及不剪断的编辑。(`+off-target-base-prime-editing`)
6. 送进细胞才算数。(`+gene-therapy-delivery`)
7. 前沿在哪：获批的疗法、体内编辑、测序成本。(`+genomics-frontier`)

Models: PCR cycles with an efficiency slider and the plateau; base calling from noisy signals; shotgun reads at
a chosen coverage with the gaps that remain (Lander–Waterman); a 20-letter guide scored against near-matches in
a small genome; an edit-outcome mix from repair pathways.

Prerequisites: `dna-replication`, `enzymes`, `cell-structure`.

Must link: `exp-log`, `compound-interest` (doubling); `mendelian-inheritance`, `meiosis`, `natural-selection`,
`antibiotic-selection-window`; `poisson-process` (coverage is Poisson); `graph-algorithms`, `hashing`
(assembly as a graph of k-mers); `hamming-code` (error rates and consensus); `positive-predictive-value`,
`base-rate-neglect` (genetic screening); `primary-immune-response`, `secondary-response-memory-cells` (CRISPR is
adaptive immunity in bacteria; mRNA delivery); `protein-folding-hp`; `membrane-transport` (delivery);
`wrights-law-cost-curve` (sequencing cost fell faster than a learning curve predicts);
`information-pricing-frontier`, `lemons-market` (genetic information and insurance); `ethical-frameworks`
(germline editing); `therapeutic-window`.

Aliases it owns: PCR 是什么, 聚合酶链式反应, 基因测序, 二代测序, 基因组组装, CRISPR, 基因编辑, 碱基编辑, 基因治疗, 脱靶效应,
polymerase chain reaction, DNA sequencing, next-generation sequencing, genome assembly, gene editing, base
editing, gene therapy, off-target. Must not take: the bare alias PCR (held by `measured-boot-tpm` for the TPM
register; use the long forms and ask the registrar for a disambiguation), 中心法则 (`dna-replication`).

Sources: Mullis and Faloona 1987; Sanger et al. 1977; Lander and Waterman 1988; Jinek et al. 2012; Anzalone et
al. 2019; the NHGRI sequencing-cost series (dated); FDA and EMA approval documents for the first CRISPR therapy.

Risk: medium (health, ethics). Mechanisms and regulators' documents; no medical advice.

### C9 · `economics/markets/why-housing-costs-so-much/`

**房价为什么这么贵 / Why Housing Costs So Much.** Stage: university.

One question: 盖一套房的成本差不多，为什么有的城市房价是收入的四倍，有的是二十倍？

Chapter ladder:
1. 房价是地价加造价。(`+land-value-location-rent`)
2. 供给能不能跟上：弹性因城而异。(`+housing-supply-elasticity`)
3. 买和租怎么比：使用成本与租售比。(`+user-cost-price-to-rent`)
4. 利率和信贷怎样推房价。(`+mortgage-credit-house-prices`)
5. 人口与结构：需求从哪来。(`+housing-demand-demographics`)
6. 房子同时是住处和资产。(`+housing-wealth-collateral`)
7. 前沿在哪：放松管制的证据、租金管制的新研究、各国 2020 年以来的走势。(`+housing-frontier`)

Models: a monocentric city where land rent falls with commuting cost; the same demand shock with elastic and
inelastic supply; the user-cost equation with rate, tax, upkeep and expected appreciation; a
payment-to-income affordability map against the mortgage rate; a collateral loop between prices and lending.

Prerequisites: `supply-demand`, `present-value-discounting`.

Must link: `price-controls-shortage` (owns rent control: link, add evidence only), `land-tax-inelastic-base`,
`tax-incidence-elasticity-shares`; `equity-duration-house-affordability`, `annuity-payment-formula`,
`amortisation-schedule`, `floating-rate-reset`, `inflation-opportunity-cost-loan`; `monetary-transmission`,
`taylor-rule-neutral-rate`; `leverage-balance-sheet`, `balance-sheet-recession`, `credit-cycle-minsky`,
`securitisation-shadow-banking`; `bubbles-limits-to-arbitrage`, `valuation-multiples-pe` (price-to-rent is a
P/E), `dcf-valuation`; `cpi-oer-hedonic-core` (how rent enters inflation); `demographics-dependency-growth`;
`externalities` (zoning); `income-to-the-scarce`; `credit-rationing`.

Aliases it owns: 房价为什么这么贵, 房价收入比, 租售比, 地价, 土地财政, 住房供给弹性, 使用成本, why are houses so
expensive, price-to-income ratio, price-to-rent ratio, land value, housing supply elasticity, user cost of
housing, zoning. Must not take: 租金管制长期效果 / does rent control work (`price-controls-shortage`); "mortgage
rates and house prices" (`equity-duration-house-affordability`).

Sources: Glaeser and Gyourko on regulation and supply; Saiz 2010; Poterba 1984 (user cost); Knoll, Schularick
and Steger 2017; Jordà et al. 2019; national statistics and BIS property price series (dated).

Risk: high for advice. No statement on whether to buy, and no forecast of any market.

### C10 · `economics/public-finance/what-carbon-should-cost/`

**排一吨碳该付多少钱 / What a Tonne of Carbon Should Cost.** Stage: university.

One question: 排放的代价落在别人身上、落在几十年后，这笔账怎么算成今天的一个价格？

Chapter ladder:
1. 把外部成本放回价格里。(`+pigouvian-carbon-tax`)
2. 定价格还是定数量。(`+cap-and-trade-prices-vs-quantities`)
3. 减排从便宜的做起：边际减排成本曲线。(`+marginal-abatement-cost`)
4. 一吨碳的社会成本，以及贴现率为什么决定一切。(`+social-cost-of-carbon-discounting`)
5. 小概率的大灾难怎么计价。(`+climate-tail-risk-pricing`)
6. 只有一些国家定价：泄漏与边境调节。(`+carbon-leakage-border-adjustment`)
7. 前沿在哪：各碳市场的价格与覆盖率、实测减排效果。(`+carbon-pricing-frontier`)

Models: a tax against a cap under uncertain abatement cost (Weitzman 1974); an abatement curve the reader
reorders; a social-cost calculator with damage function, climate sensitivity and discount rate as sliders; a
fat-tailed sensitivity distribution and what it does to expected damage; two-country leakage with and without
a border adjustment.

Prerequisites: `externalities`, `supply-demand`, `present-value-discounting`.

Must link: `market-failure`, `incentives`, `price-signal`; `tax-incidence-elasticity-shares`,
`deadweight-loss-revenue-hump`; `co2-saturation-log-forcing`, `climate-feedbacks`, `sensitivity-uncertainty`,
`ocean-lag`, `carbon-cycle`, `planetary-energy-balance`; `fat-tails-levy-stable`, `expected-value`,
`certainty-equivalent-insurance`; `interest-price-of-time`, `debt-dynamics-r-minus-g` (the discount-rate
argument); `merit-order-marginal-pricing`, `lcoe-capture-price`; `wrights-law-cost-curve` (abatement costs
fall with deployment); `tariff-incidence-pass-through`, `tariff-welfare-accounting` (border adjustment);
`auctions`, `mechanism-auction` (permit auctions); `prisoners-dilemma`, `game-theory` (why agreements are
hard); `veil-of-ignorance` (weighing future generations).

Aliases it owns: 碳税, 碳定价, 碳交易, 碳排放权, 碳的社会成本, 边际减排成本, 碳泄漏, 碳边境调节机制, carbon tax, carbon
pricing, emissions trading, cap and trade, social cost of carbon, marginal abatement cost, carbon leakage,
CBAM. Must not take: 外部性, 公地悲剧 (`externalities`).

Sources: Pigou 1920; Weitzman 1974 and 2009; Nordhaus's DICE documentation; Stern Review; Rennert et al. 2022;
World Bank State and Trends of Carbon Pricing (dated); EU ETS and China ETS official data.

Risk: politically contested. Models and published evidence; the discount-rate dispute is presented as a dispute.

### C11 · `society/networks/how-small-choices-become-big-patterns/`

**每个人只动一小步，为什么结果这么极端 / How Small Choices Become Big Patterns.** Stage: senior.

One question: 没有人想要隔离、踩踏或一夜爆红，它们为什么还是发生？

Chapter ladder:
1. 稍微偏好一点，就分成两片。(`+schelling-segregation`)
2. 多少人先做我才跟：阈值与雪崩。(`+threshold-cascade`)
3. 六个人就能连到任何人。(`+small-world-network`)
4. 少数节点连着大多数：枢纽从哪来。(`+preferential-attachment-hubs`)
5. 你的朋友比你朋友多。(`+friendship-paradox`)
6. 东西在网络上怎么传。(`+network-contagion-threshold`)
7. 前沿在哪：真实社交网络的大规模实验。(`+collective-behaviour-frontier`)

Models: a Schelling grid with a tolerance slider; Granovetter's threshold distribution where removing one
person stops the cascade; Watts–Strogatz rewiring with path length and clustering; preferential attachment
growing a degree distribution; the friendship paradox sampled live; SIR on a random against a hub-heavy graph.

Prerequisites: `graph-algorithms`, `probability`.

Must link: `epidemic-r0`, `herd-immunity-threshold`, `vaccination-coverage-needed`; `logistic-growth`;
`network-effects-critical-mass`, `lock-in-switching-costs`; `information-cascade-herding`,
`reflexivity-price-feedback`; `contagion-financial-network`, `bank-run-diamond-dybvig`, `common-holdings-contagion`;
`game-theory`, `prisoners-dilemma` (coordination against dilemma); `pagerank`, `shortest-path`;
`fat-tails-levy-stable`, `mean-vs-median-long-tail` (degree distributions); `markov-chains`;
`median-voter`, `duverger-tendency`, `gerrymandering`; `externalities`; `survivorship-bias` (what goes viral).

Aliases it owns: 谢林隔离模型, 阈值模型, 小世界网络, 六度分隔, 无标度网络, 友谊悖论, 信息级联 网络, 涌现, Schelling
segregation model, threshold model, small-world network, six degrees of separation, scale-free network,
friendship paradox, emergence. Must not take: 羊群效应, 信息瀑布 (`information-cascade-herding`); 网络效应
(`network-effects-critical-mass`).

Sources: Schelling 1971; Granovetter 1978; Watts and Strogatz 1998; Barabási and Albert 1999 and Broido and
Clauset 2019 (how scale-free real networks are); Feld 1991; Centola 2010.

### C12 · `language/statistics/why-a-few-words-do-most-of-the-work/`

**为什么一百个词就占了一半的话 / Why a Few Words Do Most of the Work.** Stage: senior.

One question: 所有语言里最常用的词都短、都少，而且少得很有规律，这是巧合吗？

Chapter ladder:
1. 第二常用的词出现次数是第一的一半。(`+zipf-law`)
2. 读得越多，新词来得越慢。(`+heaps-law-vocabulary-growth`)
3. 常用的词为什么短。(`+word-length-efficient-coding`)
4. 一句话里有多少是多余的。(`+language-redundancy-entropy-rate`)
5. 猴子打字也有齐夫律：什么解释才算解释。(`+zipf-explanations`)
6. 从词到词元：模型怎么切。(linked to `tokens-bpe`, no concept)
7. 前沿在哪：各语言的信息速率、语言模型的每字比特数。(`+language-statistics-frontier`)

Models: a rank-frequency plot of a real corpus on log-log axes with a fitted slope (zh and en); vocabulary
growth as the reader scrolls a text; Shannon's guessing game played by the reader, giving bits per character;
random typing producing its own Zipf curve; BPE merges run on a paragraph.

Prerequisites: `exp-log`, `probability`.

Must link: `information-entropy`, `cross-entropy`, `predictive-compression-entropy`; `tokens-bpe`,
`next-token-bigram`, `ngram-sparsity`, `word-vectors`, `embeddings`; `fat-tails-levy-stable`,
`mean-vs-median-long-tail`; `phonemes`, `vowel-formants`; `regression-correlation` (fitting a slope, and why
log-log fits mislead); `hashing`; `markov-chains`; `survivorship-bias`; B4's source-coding concept when live
(this page must come after B4: §5.2).

Aliases it owns: 齐夫定律, 词频, 长尾 词频, 希普斯定律, 语言的冗余度, 语言的信息熵, Zipf's law, word frequency, Heaps'
law, redundancy of language, entropy rate of a language. Must not take: entropy of English (B4's first chapter,
which attaches to `information-entropy`); 信息熵, 香农熵 (`information-entropy`); n-gram
(`ngram-sparsity`); 哈夫曼编码 (B4).

Sources: Zipf 1949; Shannon 1951; Miller 1957; Piantadosi 2014 (review of explanations); Piantadosi, Tily and
Gibson 2011; Coupé et al. 2019 (information rate across languages); Clauset, Shalizi and Newman 2009.

### C13 · `engineering/structures/why-bridges-stand/`

**桥为什么不塌 / Why Bridges Stand.** Stage: senior.

One question: 一根钢梁自己都会弯，几万吨的桥怎么把重量送到地上？

Chapter ladder:
1. 每个节点上力都要抵消。(`+static-equilibrium-truss`)
2. 梁怎么弯：弯矩和截面形状。(`+bending-moment-section`)
3. 细长的柱子不是被压碎的，是被压弯的。(`+euler-buckling`)
4. 拱、悬索和斜拉：让材料只受拉或只受压。(`+arch-cable-form`)
5. 放大一倍为什么不行。(`+square-cube-structural-scaling`)
6. 风、人群和共振。(`+structural-dynamics-damping`)
7. 留多少余量：安全系数与疲劳。(`+safety-factor-fatigue`)
8. 前沿在哪：最长跨度、健康监测、近年的垮塌调查。(`+structures-frontier`)

Models: a truss the reader loads, solved live with members coloured by tension and compression; a beam with a
movable load and an I-beam against a solid section; a column that buckles as it is lengthened; a hanging chain
flipped into an arch; a span-scaling slider showing self-weight overtaking strength; a footbridge with walkers
and a tuned mass damper.

Prerequisites: `net-force`, `lever-pulley`, `vectors`.

Must link: `stress-strain`, `structure-determines-properties`; `simultaneous-equations` (a truss is a linear
system), `pythagorean-theorem`, `sine`; `similarity-scaling` (owns the square-cube idea as geometry; this page
applies it); `integral`, `derivative` (the beam equation); `parabola`, `conic-sections` (cable shapes);
`resonance`, `standing-wave`, `oscillation`, `step-response`, `feedback`; `pressure`, `density`,
`buoyancy-archimedes`; `work-energy`; `fat-tails-levy-stable`, `poisson-process` (design loads and return
periods); `risk-pooling`.

Aliases it owns: 桁架, 弯矩, 屈曲, 欧拉屈曲, 悬索桥, 斜拉桥, 拱桥, 安全系数, 金属疲劳, 工字梁, truss, bending moment,
buckling, suspension bridge, cable-stayed bridge, arch, safety factor, metal fatigue, I-beam. Must not take:
应力应变 (`stress-strain`), 共振 (`resonance`).

Sources: Gordon, Structures: Or Why Things Don't Fall Down; Salvadori, Why Buildings Stand Up; Billah and
Scanlan 1991 (Tacoma Narrows was flutter, not resonance); Dallard et al. 2001 (Millennium Bridge); official
collapse investigations for the frontier chapter.

### C14 · `earth/climate/how-weather-is-forecast/`

**天气预报是怎么算出来的 / How Weather Is Forecast.** Stage: university.

One question: 三天后的雨能报准，三十天后的为什么永远报不准？

Chapter ladder:
1. 风为什么绕着低压转。(`+coriolis-geostrophic-wind`)
2. 冷暖空气相遇的地方。(`+fronts-midlatitude-cyclones`)
3. 把大气切成格子往前算。(`+numerical-weather-prediction`)
4. 今天的天气到底是什么样：把观测揉进模型。(`+data-assimilation`)
5. 差之毫厘：可预报的期限。(`+predictability-limit-lorenz`)
6. 算五十遍：集合预报与「降水概率 70%」。(`+ensemble-probability-forecast`)
7. 台风的能量从哪来。(`+tropical-cyclone-heat-engine`)
8. 前沿在哪：机器学习预报模型和传统模型的成绩对比。(`+weather-forecast-frontier`)

Models: a parcel on a rotating table; a one-dimensional advection grid with the time-step stability limit; a
Lorenz-63 pair of trajectories with the divergence time read out; a toy assimilation step that pulls a forecast
toward noisy observations; an ensemble plume and a reliability diagram; a Carnot estimate of hurricane
intensity from sea temperature.

Prerequisites: `pressure`, `atmospheric-circulation`, `newton-laws`.

Must link: `water-cycle`, `earth-rotation-day-night`, `seasons-orbit`, `latitude-longitude`;
`chaos-threebody` (owns chaos as an idea: link); `ode-phase-portraits`; `kalman`, `bayes` (assimilation is a
Kalman update at scale); `montecarlo`, `probability-vs-frequency`, `base-rate-neglect` (what 70% means);
`leading-indicators-forecasting-record`, `signal-detection-theory`, `positive-predictive-value` (scoring a
forecaster); `carnot-cycle`, `first-law-thermodynamics`, `kinetic-theory`; `buoyancy-archimedes` (convection);
`doppler-effect` (radar); `sampling` (grid resolution and aliasing); `climate-feedbacks`,
`sensitivity-uncertainty`, `ocean-lag` (weather against climate); `scaling-laws-chinchilla`,
`attention-mechanism` (learned forecast models); `gpu-latency-hiding`.

Aliases it owns: 天气预报怎么做的, 数值天气预报, 科里奥利力, 冷锋 暖锋, 集合预报, 降水概率是什么意思, 蝴蝶效应 天气, 台风怎么形成,
numerical weather prediction, Coriolis force, weather front, ensemble forecast, probability of precipitation,
how hurricanes form, data assimilation. Must not take: 蝴蝶效应, 混沌 (`chaos-threebody`); 季风
(`atmospheric-circulation`).

Sources: Lorenz 1963; Bauer, Thorpe and Brunet 2015; Kalnay, Atmospheric Modeling, Data Assimilation and
Predictability; Emanuel 1986; ECMWF forecast-skill records; Lam et al. 2023 and the operational centres'
evaluations of learned models (dated).

### C15 · `computing/systems/how-a-blockchain-agrees/`

**没有人管账，账本怎么对得上 / How a Blockchain Agrees.** Stage: university.

One question: 一群互不信任、可以随时加入和退出的机器，怎么对「谁先付的钱」达成一致？

Chapter ladder:
1. 把每一页的指纹写进下一页。(`+hash-chain-tamper-evidence`)
2. 用一条路径证明一笔交易在账里。(`+merkle-proof`)
3. 花电来投票：工作量证明与难度。(`+proof-of-work-difficulty`)
4. 等几个确认才算数：追上来的概率。(`+double-spend-confirmation`)
5. 押钱来投票：权益证明与拜占庭容错。(`+proof-of-stake-bft`)
6. 矿工为什么守规矩：激励与攻击成本。(`+consensus-incentives-51-attack`)
7. 账本上的程序。(`+smart-contract-state-machine`)
8. 前沿在哪：吞吐量、最终性时间、能耗的实测数字。(`+blockchain-frontier`)

Models: a chain where editing a block breaks every later hash; a Merkle tree with a clickable proof path; a
mining race with a difficulty retarget; the attacker's catch-up probability against confirmations (Nakamoto's
calculation); a BFT round with f faulty validators; an attack-cost calculator.

Prerequisites: `hashing`, `rsa-signatures-padding`, `probability`.

Must link: `git-blob-content-addressing`, `git-tree-snapshots`, `git-commit-dag` (the same data structure
without the consensus problem); `elliptic-curve-cryptography`, `certificates-chain-of-trust`,
`bits-of-security`, `quantum-threat-shor-grover`; `quorum-replication` (owns quorums: link, then add Byzantine
faults); `gamblers-ruin-first-passage` (the double-spend race is gambler's ruin), `poisson-process` (block
arrivals), `random-walk-sqrt-t`; `game-theory`, `prisoners-dilemma`, `incentives`, `mechanism-auction` (fee
markets); `bitcoin-unit-of-account`, `money-hierarchy-settlement`, `payment-rails-settlement-finality`,
`stablecoin-peg-reserves`, `cbdc-design` (the money side is owned by the stablecoin essay: link, do not
re-teach); `secure-boot-chain`, `measured-boot-tpm` (hash chains elsewhere); `externalities` (energy use);
`stored-program-machine`.

Aliases it owns: 区块链, 区块链是什么, 挖矿是在算什么, 工作量证明, 权益证明, 默克尔证明, 双花, 51% 攻击, 智能合约, 拜占庭容错,
blockchain, what is bitcoin mining, proof of work, proof of stake, Merkle proof, double spend, 51% attack,
smart contract, Byzantine fault tolerance. Must not take: git merkle tree (`git-tree-snapshots`); 比特币是不是货币
(`bitcoin-unit-of-account`); 稳定币 (the stablecoin essay).

Sources: Nakamoto 2008; Lamport, Shostak and Pease 1982; Castro and Liskov 1999; the Ethereum consensus
specification; Budish 2018 on the economic limits; Cambridge Bitcoin Electricity Consumption Index (dated).

Risk: money-adjacent. No statement on the value of any asset.

### C16 · `computing/ml/how-machines-learn-by-trial/`

**没人告诉它对错，机器怎么学会下棋 / How Machines Learn by Trial and Error.** Stage: university.

One question: 只有最后的输赢，怎么知道中间哪一步走对了？

Chapter ladder:
1. 状态、动作、奖励。(`+markov-decision-process`)
2. 一个状态值多少：贝尔曼方程。(`+bellman-value-iteration`)
3. 不知道规则，边走边估。(`+q-learning-temporal-difference`)
4. 直接调策略。(`+policy-gradient`)
5. 试新的还是用旧的。(linked to `bandit-arms`, no concept)
6. 自己和自己下。(`+self-play-tree-search`)
7. 奖励写错了会怎样。(`+reward-misspecification`)
8. 前沿在哪：RLHF、机器人、样本效率。(`+reinforcement-learning-frontier`)

Models: a gridworld solved by value iteration with the values flowing back from the goal; tabular Q-learning
with exploration rate and learning rate; a two-armed policy gradient with its variance shown; tic-tac-toe
self-play with a small tree search; a reward the agent games.

Prerequisites: `markov-chains`, `expected-value`, `gradient-descent`.

Must link: `bandit-arms` (holds 强化学习 today: the registrar moves the bare term here and leaves 多臂老虎机 there);
`present-value-discounting` (the discount factor), `montecarlo`; `recursion-divide`, `shortest-path` (dynamic
programming); `backpropagation`, C4's concepts when live; `lora-finetuning` (owns RLHF as an alias: link);
`pid-controller`, `feedback`, `kalman` (control without learning); `game-theory`, `auctions`;
`goodharts-law`, `incentives` (reward misspecification is Goodhart's law); `kelly-criterion`;
`robot-kinematics`; `delta-rule-memory-update`.

Aliases it owns: 马尔可夫决策过程, 贝尔曼方程, Q 学习, 策略梯度, 自我对弈, 奖励函数, AlphaGo 原理, Markov decision
process, Bellman equation, Q-learning, policy gradient, self-play, reward function. Moves here when this page
registers: 强化学习 / reinforcement learning from `bandit-arms`. Must not take: RLHF (`lora-finetuning`), 探索与利用 (`bandit-arms`).

Sources: Sutton and Barto, Reinforcement Learning: An Introduction (free online); Watkins 1989; Williams 1992;
Silver et al. 2016 and 2017; Amodei et al. 2016 on reward misspecification.

### C17 · `tech/home/how-a-heat-pump-moves-heat/`

**冰箱和空调是怎么把热「搬」走的 / How a Heat Pump Moves Heat.** Stage: senior.

One question: 一度电怎么能搬三四度电的热，这不违反能量守恒吗？

Chapter ladder:
1. 蒸发吸热、凝结放热。(`+latent-heat-refrigerant`)
2. 压缩、冷凝、节流、蒸发：一圈下来。(`+vapour-compression-cycle`)
3. 搬热比造热省：COP 和它的上限。(`+cop-carnot-limit`)
4. 外面越冷越难搬。(`+heat-pump-cold-climate`)
5. 房子漏多少热。(`+building-heat-loss`)
6. 制冷剂的账：臭氧和温室效应。(`+refrigerant-gwp`)
7. 前沿在哪：低温机型的实测、工业高温热泵。(`+heat-pump-frontier`)

Models: a pressure-enthalpy loop the reader drives; COP against the two temperatures with real machines
plotted under the Carnot line; a house heat-loss calculator; running cost against a gas boiler as electricity
and gas prices move.

Prerequisites: `first-law-thermodynamics`, `carnot-cycle`, `particles-states`.

Must link: `kinetic-theory`, `pressure`; `frozen-bubble` (holds 潜热: link, and the registrar moves the bare term
here); `work-energy`, `power`; B2's entropy concepts when live (this page applies the second law; it does not
re-derive it); `greenhouse-one-layer`, `co2-saturation-log-forcing` (refrigerant warming potential);
`merit-order-marginal-pricing`, `negative-prices-renewables`, `storage-arbitrage` (heat pumps as flexible
load); `dvfs-race-to-idle`, `datacenter-power`, `power-limits-thermal` (cooling machines); `intermolecular-forces`
(why latent heat is large); `feedback`, `pid-controller`, `handover-hysteresis` (thermostats).

Aliases it owns: 热泵, 空调原理, 冰箱原理, 制冷剂, 能效比, COP, 蒸气压缩循环, heat pump, how an air conditioner works,
how a fridge works, refrigerant, coefficient of performance, vapour-compression cycle. Moves here when this page
registers: 潜热 / latent heat from `frozen-bubble`. Must not take: 卡诺循环, 卡诺效率 (`carnot-cycle`).

Sources: Çengel and Boles, Thermodynamics; ASHRAE Fundamentals; IEA, The Future of Heat Pumps (2022); field
trials of cold-climate units (dated); the Kigali Amendment schedule.

### C18 · `arts/colour/what-colour-is/`

**颜色到底是什么 / What Colour Is.** Stage: senior.

One question: 光只有波长，「紫红色」没有对应的波长，那它是什么？

Chapter ladder:
1. 三种视锥，三个数。(`+cone-response-trichromacy`)
2. 把所有颜色画在一张图上。(`+chromaticity-diagram-colour-space`)
3. 光相加，颜料相减。(`+additive-subtractive-mixing`)
4. 屏幕、打印机各能显示多少。(`+device-gamut-colour-management`)
5. 亮度不是线性的。(`+gamma-perceptual-lightness`)
6. 同一条裙子，两种颜色：大脑在猜光源。(`+colour-constancy`)
7. 颜料和结构色从哪来。(`+pigment-structural-colour`)
8. 前沿在哪：广色域显示、色觉缺陷矫正、量子点。(`+colour-frontier`)

Models: three cone curves with a spectrum the reader paints and the resulting three numbers; a chromaticity
diagram with draggable primaries; additive and subtractive mixers side by side; a gamma slider on a gradient;
the same grey patch under two assumed illuminants.

Prerequisites: `eye-vision`, `spectrum`.

Must link: `metamerism-rgb-subpixels` (owns 三原色原理, 色域 on the phone page: it stays the introduction; this
page registers different ids and links), `why-the-sky-is-not-violet`, `skylight-spectrum-peaks-in-uv`,
`rayleigh-inverse-fourth-power`, `mie-scattering-white-clouds`; `hdr-pq`, `dsc-chroma`, `display-engine`,
`display-link`, `framebuffer`; `blackbody-radiation` (colour temperature); `interference`, `frozen-bubble`
(structural colour in thin films); `huckel-aromaticity` (why conjugated molecules are coloured);
`soy-sauce-browning`; `vectors`, `matrix-transform` (a colour space conversion is a 3×3 matrix);
`standard-material-brdf`, `mipmap-texture-filtering` (colour in rendering); `signal-detection-theory`
(just-noticeable colour differences); `mendelian-inheritance` (colour blindness is X-linked).

Aliases it owns: 颜色是什么, 色彩空间, 加色混合, 减色混合, CMYK, 色温, 伽马校正, 色彩恒常性, 结构色, 色盲原理, what is
colour, colour space, additive and subtractive mixing, colour temperature, gamma correction, colour constancy,
structural colour, colour blindness. Must not take: 三原色原理, 色域 / colour gamut (`metamerism-rgb-subpixels`);
colorimetry (`why-the-sky-is-not-violet`); color management (`display-engine`).

Sources: Wyszecki and Stiles, Color Science; the CIE 1931 documentation; Poynton, Digital Video and HD; Lafer-Sousa,
Hermann and Conway 2015 (the dress); Kinoshita, Structural Colors in the Realm of Nature.

---

## 5. Budget and waves

### 5.1 Index budget

`atlas/atlas-index.js` is 135,788 bytes of 160,000: **24,212 bytes free**. Cost figures: about 128 bytes per
concept including its share of edges (round README); an edge alone is 4 characters in `E`, taken as 5 bytes.

| Item | Concepts | Bytes (estimate) | Running total | Fits in 24,212? |
|---|---|---|---|---|
| Tier A, 418 edges | 0 | 2,100 | 2,100 | yes |
| Tier B, ten drafts after the trims in §3 (111 → 93) | 93 | 11,900 | 14,000 | yes |
| Tier C in wave 2 (C1, C2, C4, C5) | 29 | 3,700 | 17,700 | yes, 6,500 to spare |
| Tier C in wave 3 (C3, C6–C11) | 51 | 6,500 | 24,200 | exactly at the limit: **treat as no** |
| Tier C in wave 4 (C12–C18) | 52 | 6,700 | 30,900 | **no: 6,700 over** |
| **Whole plan** | **225** | **about 30,900** | | exceeds both the 20 KB threshold and the headroom |

The 128-byte figure is the whole file divided by the concept count, so it includes a share of the 23 KB fixed
part; `specs/atlas-search-index.md` puts the marginal cost near 105 bytes. Essay titles run longer than average.
The two effects pull in opposite directions; the table may be high by up to 15%. Do not plan on that: **measure
`atlas-index.js` after wave 1 and after wave 2 register, and hold wave 3's registration if less than 8 KB is
free and E0 has not landed.**

**Decision: compress the index before wave 3 registers; do not defer content.** Step E0, one engineer agent,
run in parallel with waves 1 and 2:

- Move the question titles (`Q`, about 15 KB up front) out of `atlas-index.js` into `atlas/details/`, the
  lever `specs/atlas-search-index.md` → "Limits" already names. That alone covers this plan with about 8 KB to
  spare. The cost is a loading state for the question layer on first paint.
- Independent review, `build-atlas-data.cjs --check`, the atlas tests.
- If E0 slips, the fallback is to defer waves 3 and 4, that is C3 and C6–C18 (not to raise the limit again).
  Waves 0, 1 and 2 do not depend on E0.

What the trims save: registering the drafts as their REGISTRY files stand would cost 111 concepts (14,200
bytes); §3's rulings bring that to 93. Rule 1 saves one concept per new essay. Tier C counts are the `+` ids in
  each brief: 7 or 8 per essay, 6 for C12.

### 5.2 Waves

Each wave has at most eight parallel writers or finishers. Pages in one wave share no alias and no file; pairs
that would compete for a vocabulary are in different waves, or the ruling is fixed in this file. The registrar
is serial throughout and is the only agent that edits shared files.

| Wave | Agents | Work | Gate |
|---|---|---|---|
| 0 | registrar (up to 3 in parallel on disjoint batches) + E0 engineer | Tier A batches A1–A20. The `arts` region mapping (§5.3). No alias moves: every move in §3 and §4 goes to a concept that does not exist yet, so it is made in the same registration that creates the receiving concept, never earlier. | `build-atlas-data.cjs --check`; regenerate STATS and compare with the table in §2. |
| 1 | 7 finishers | B1 empty-space, B2 reactions (a writer, not a finisher), B3 web page, B5 grid, B6 forgetting, B8 magnitude, B9 music | Each: translation, independent review, then registration with its edge list. |
| 2 | 7 | B4 wire, B7 noise-into-pictures, B10 sleep (model gate first), C1 causality, C2 SVD, C4 neural network, C5 reactor | B4 registers after B1 (link-budget and modulation aliases are settled by B1). |
| 3 | 7 | C3 optimisation, C6 choices, C7 solar cell, C8 DNA, C9 housing, C10 carbon, C11 networks | **E0 landed.** C6 after C1 is live (replication chapter). C7 after B5 is live. |
| 4 | 7 | C12 Zipf, C13 bridges, C14 weather, C15 blockchain, C16 reinforcement learning, C17 heat pump, C18 colour | C12 after B4 (entropy of language). C16 after C4. C17 after B2 (second law). C18 after B9 (the `arts` region is proven). |

Couplings checked when assigning waves:

- B3 web page ↔ live `a-secret-in-public`, `tcp-congestion`: settled by merging two chapters into live nodes.
- B4 wire ↔ B1 empty-space (link budget, modulation, frontier fibre records): different waves, rulings in §3.
- B4 wire ↔ live `inside-a-phone` (`hamming-code` id clash, capacity aliases): settled in §3.B4.
- B5 grid ↔ live `how-electricity-is-priced`: the draft gives up its pricing chapter as a concept.
- B2 reactions ↔ C17 heat pump (entropy, second law): B2 first; C17 links.
- B7 noise ↔ live `random-walks`: introduction stays, rule 5.
- C1 causality ↔ C6 choices (replication): C1 first.
- C2 SVD ↔ C4 neural network: no shared alias; C4 links `matrix-transform` only.
- C3 optimisation ↔ C16 reinforcement learning (dynamic programming): different waves; C16 owns Bellman, C3
  does not teach it.
- C5 reactor ↔ B6 forgetting ↔ live `drug-half-life-plateau` (半衰期): the bare term goes to C5; B6 uses 记忆半衰期.
- C7 solar ↔ C10 carbon (learning curves, LCOE): both link the live owners and take neither.
- C11 networks ↔ live `information-cascade-herding`, `network-effects-critical-mass`: link only.
- C12 Zipf ↔ B4 wire ↔ live `how-a-chatbot-writes` (entropy of language, n-grams): B4 first; C12 links.

Per page, the pipeline of round 2 unchanged: writer or finisher → Haiku translation → a different Opus as
reviewer → registrar (concepts, aliases, edges, the three-step registration in HANDOFF) → lead commits and
deploys. Light browser check only.

### 5.3 Registrar prerequisites (do in wave 0)

- **`arts` has no atlas region.** `scripts/atlas-regions.cjs` maps no region for it and no entry in
  `atlas/graph/groups.json` claims it; the importer will stop, as it did for `investment`. Add `"arts"` to the
  `categories` of the `waves` region (music and colour both sit on waves and optics). `tech` is already claimed
  by the `tech` region; `psychology` → `life`, `language` → `society`, `engineering` → `systems`, `society` →
  `society` exist.
- **New subtopics to create at registration:** `arts/music`, `arts/colour`, `tech/networks`, `tech/energy`,
  `tech/home`, `psychology/decision`, `biology/molecules`, `society/networks`, `language/statistics`,
  `engineering/structures`.
- **Collision pass before each wave registers** (TASK-econ-series §5.3 point 6): diff every new `REGISTRY.json`
  against `site-registry.json` → `concepts` and against the other pages of the wave. The script used for §3 is a
  dozen lines; keep it in `.agent/graph-r3/registrar/`.
- **Region sizes.** `computing` has 489 nodes and gains about 30; `society` has about 230 and gains about 30.
  TASK-econ-series §5.4 suggested splitting `society` into 经济 and 金融与投资 past 150 nodes. It is now due, but it
  is map design, not content: a lead decision, not part of this plan's waves.

---

## 6. Verification report (architect, 2026-12-02)

**Verified by script against `atlas/data.js` and `site-registry.json`:**
- All 418 Tier A edges: both endpoints exist, the type is valid, and the pair has no edge in either direction.
- The fragment file each Tier A edge is filed under, and that no file is shared by two batches.
- That no proposed `foundation` edge closes a cycle with the existing ones or runs from a university concept
  into a primary or junior one. In §3, no `foundation` edge runs from a new chapter into a school-stage lesson
  (seven were reversed or retyped to satisfy rule 5).
- The before-and-after counts in §2, by re-running the stats logic with the edges added in memory.
- Every bare backticked concept id in §3 and §4 exists (376 distinct ids), and its registry entry has an anchor
  present in its page's anchor list. Six exceptions: `snell`, `mechanism-auction` and `membrane-transport` are
  registered with no step anchor, so a link to them lands on the page top; `oscillation`, `work-energy` and
  `net-force` are core nodes whose source is the external oscillation atlas, not a page of this site.
- No edge in a §3 "Edges for the report" list that joins two live concepts already exists.
- The alias collisions in §3, from the live alias table and the ten REGISTRY files.
- Every "Aliases it owns" term in §4: no exact match in the live alias table, in a draft's REGISTRY (except
  "replication crisis", on a B6 chapter that §3 does not register), or in another Tier C brief. Thirteen collisions
  found this way were moved to "must not take" or to an explicit "moves here when this page registers".
- The ten drafts' concept ids and counts from their `REGISTRY.json`; the `hamming-code` id clash.
- That `arts` has no region mapping.

**Not verified:**
- "Must not take" in §4 is partly unverified: where a term is an exact live alias the holder named is correct,
  but about twenty entries (共振, 牛顿法, 混沌, 外部性 and similar) are the live concept's title or subject and not
  an entry in the alias table. They are there to stop a second owner, not to report a collision.
- Exact-match checks only: near-duplicate aliases (a term contained in a longer live alias) were not searched
  beyond the sample in §3.
- I did not read the chapters behind any Tier A edge. The reasons are statements about the subject matter; 69
  edges are flagged `[R]` because the page may not use the idea. The registrar confirms each edge on entry.
- Every `+id` is a proposal. The Tier C chapter ladders are designs; writers may reorder within rule 3.
- The byte estimates use the round README's 128 bytes per concept; I measured only the edge encoding.
- The "feeds" figures in §4 are counts of must-links I judge to be real prerequisites, not a computed metric.
- The sources named in §4 are starting points from memory; no 2025–2026 fact was looked up. Writers verify.
- The draft problems in §3 are quoted from each BRIEF.md, HANDOFF.md and `specs/essays-status-20261119.md`; I did
  not open the drafts' prose or run them.
- The three economics follow-ups "noted in HANDOFF" were not found there; see §4.

**Decisions for the lead:**
1. Approve E0 (move question titles out of the up-front index) so that waves 3 and 4 can register, or choose to
   defer them (C3 and C6–C18).
2. Confirm C10 (carbon pricing) as the third economics follow-up, or name the intended one.
3. B10 (sleep): accept the gate, including "hold the page" if the model cannot be made to match the data.
4. B3 and B4 attach chapters to live nodes as second lessons instead of creating nodes. TASK-econ-series left
   "can the generator attach one essay chapter to another page's node" unverified; if it cannot, those chapters
   register under new ids with a `foundation` edge from the live node (rule 5), at a cost of 4 concepts.
5. Whether to split the `society` region now (§5.3).
