---
lang: en
---

::: strings
meta.desc: Why does a standard LLM memory bill grow linearly with context length? Walk through KV cache accounting, matrix associativity, fast-weight capacity limits, the delta rule, Gated DeltaNet, 3:1 hybrids, and roofline decode speed in nine live models.
meta.title: How Hybrid Attention Models Remember
nav.back: ← Knowledge Index
nav.lang: Switch language
:::

::: prose hero
Computing & AI · Deep Essay {#hero.kicker .kicker tag=div i18n=text}
:::

# How Hybrid Attention Models Remember {#hero.title}

::: prose hero-2
How a 9-billion-parameter model reads 64,000 tokens locally while cutting its sequence memory bill by three quarters {#hero.sub .sub}

Hand a traditional transformer tens of thousands of tokens and it must keep every past token’s Key and Value vector intact in memory—double the prompt length, double the cache. {#hero.lead .lead}

**The single question this essay answers:** Why does a standard transformer’s memory footprint grow linearly with context length—and how do hybrid attention models remember long texts inside a fixed-size matrix while keeping exact recall alive? {#hero.question .lead}

**How to read this page:** No metaphors standing in for mechanisms. Every chapter pairs the actual equation with a live numerical model running in your browser, and every number in the prose is recomputed and pinned by <code>models.js</code>. Chapter 9 separates established mathematics, demonstrated systems (as of November 2026), and open debates. {#hero.note .note}
:::

::: strings
toc.title: Nine Steps
ch1.title: Keep Every Page, or Keep One Running Note
ch2.title: Reordering the Multiply: Linear Attention via Associativity
ch3.title: Why Pure Addition Blurs: Fast-Weight Capacity Limits
ch4.title: Erase Before You Write: The Delta Rule
ch5.title: Adding a Decay Gate: Mamba-2 Meets Gated DeltaNet
ch6.title: Training Without Waiting Token by Token: Chunkwise Duality
ch7.title: Why Not 100% Linear? Needle-in-a-Haystack & the 3:1 Hybrid
ch8.title: Roofline View: Why Hybrids Fly on Local Hardware
ch9.title: Where the Frontier Is (Nov 2026) & Four Questions for Any Model
:::

::: prose ch1
Standard softmax attention stores a full Key and Value vector for every past token, scaling memory as *O(L)*; a hybrid model keeps that verbatim ledger on only a minority of layers and compresses the rest into a fixed *O(1)* state matrix. {#ch1.law .law}

Start with the memory ledger of a standard transformer (see <a href="../attention-mechanism/#step0">Attention · Every Word Decides Where to Look</a>, the section that works out the keys and the queries). Each time the model reads a **token** (the smallest text unit it processes), every attention layer computes a **Key vector K** (an address label) and a **Value vector V** (its payload) and appends them to the **KV cache**—the running table of past keys and values used to score every future token. {#ch1.p1}

Because every past token stays in that table, doubling context length *L* doubles the KV cache. Take a 32-layer, 9-billion-parameter Q4_K_M local model (roughly 5.2 GB of LLM weights, or ~6.1 GB with a vision projector): under <code>Q8_0</code> KV quantization at 64K (<code>65,536</code>) tokens, pure full attention spends **{ch1FullKvMiB} MiB** on KV cache alone—and swells to **{ch1Full256KvGiB} GiB** at 256K. Switch to a **3:1 hybrid** (8 full-attention layers plus 24 fixed-state linear layers) and the 64K KV cache drops to **{ch1HybKvMiB} MiB** (a **{ch1KvSavingsPct}%** cut), while all 24 recurrent layers together occupy a constant **{ch1HybRecMiB} MiB**—totaling **{ch1HybTotalSeqMiB} MiB** at 64K and only **{ch1Hyb256SeqGiB} GiB** at 256K. {#ch1.p2}
:::

::: prose ch1-2
### Model 1 · 24 GB Unified-Memory Ledger for a 32-Layer 9B Model {#ch1.labTitle}

Controls: pick an architecture ratio and KV precision, then drag Context Length L and Concurrent Slots np (holding other settings fixed). Watch the stacked bars against the red 24 GB physical RAM ceiling; x-axis shows architectures, y-axis shows total memory in GiB. {#ch1.how .how i18n=text}
:::

::: strings
ch1.cvAria: Bar chart comparing total memory usage of Full Attention, 3:1 Hybrid, 7:1 Hybrid, and Pure Linear architectures against a 24 GB ceiling
ch1.legFull: Full-attention KV cache (grows with L)
ch1.legHybrid: Weights + compute buffers + OS baseline
ch1.legLinear: Recurrent state matrix (constant O(1))
ch1.archLbl: Layer mix
ch1.archFull: Pure Full (32/32)
ch1.archH31: 3:1 Hybrid (8/32)
ch1.archH71: 7:1 Hybrid (4/32)
ch1.archLin: Pure Linear (0/32)
ch1.precLbl: KV precision
ch1.ctxLbl: Context length L
ch1.slotsLbl: Concurrent slots np
ch1.rKv: KV Cache
ch1.rRec: Recurrent State
ch1.rSys: Total System RAM
ch1.rSave: KV Saved vs Pure Full
:::

::: prose ch1-3
Slide <code>np</code> to <code>2</code> concurrent requests and the advantage becomes concrete: at 64K context, a 3:1 hybrid needs only **{ch1Hyb2SeqMiB} MiB** for both sequence states combined. How can three quarters of the layers throw away their KV cache and still carry information across tens of thousands of tokens? The trick begins with changing the order of matrix multiplication. {#ch1.p3}

Scope & limits: calibrated to measured llama.cpp <code>Q8_0</code> (2,176 B/token/layer) and <code>FP16</code> (4,096 B/token/layer) footprints with a fixed 7.5 GiB OS and desktop baseline; real host memory fluctuates with open browser tabs and OS file cache. {#ch1.limit .take}
:::

::: strings
ch1.say: With <em>{archName}</em>, <code>{prec}</code>, <code>{ctx}</code> context, and <code>{slots}</code> slot(s): KV cache takes <em>{kv}</em>, recurrent state takes <em>{rec}</em>, and total system memory reaches <em>{sys}</em> ({ramState}).
ch1.sayOk: fits inside 24 GB RAM with ~{headroom} headroom
ch1.sayWarn: exceeds 24 GB RAM by {over} — triggers SSD swap!
:::

::: prose ch2
Remove the nonlinear softmax and <em>(Q K<sup>T</sup>) V</em> rearranges by matrix associativity into <em>Q (K<sup>T</sup> V)</em>: instead of building an *L × L* table of all past pairs, you fold every token into one running *d × d* matrix. {#ch2.law .law}

In standard attention (<a href="../attention-mechanism/#step2">Attention Weights and Softmax</a>), given query **Q**, key **K**, and value **V** matrices of length *L* and head dimension *d*, the model scores every pair and passes the scores through <code>softmax(Q K<sup>T</sup>)</code>. Because <code>exp(·)</code> sits inside softmax, you must materialize all *L × L* pairwise interactions before multiplying by *V*—forcing <em>O(L<sup>2</sup> d)</em> compute and forcing you to retain every past K and V. {#ch2.p1}
:::

::: strings
ch2.eq: "Standard: (Q K^T) V  -> materialize L x L table first, cost O(L^2 d)\nLinear:   phi(Q) (phi(K)^T V) -> accumulate S_t = S_{t-1} + phi(k_t) v_t^T (d x d), cost O(L d^2)"
:::

::: prose ch2-2
In 2020, Katharopoulos et al. observed that replacing softmax with a positive feature map dot product <code>φ(q) · φ(k)</code> (here <code>elu(x) + 1</code>) removes the nonlinearity between *Q* and *K*. By ordinary **matrix associativity** <code>(A B) C = A (B C)</code>, you shift the parentheses to the right: accumulate outer products <code>φ(k_t) v_t<sup>T</sup></code> into a fixed *d × d* state matrix <strong>S<sub>t</sub></strong> (plus normalizer vector <strong>z<sub>t</sub></strong>), then multiply <code>φ(q_t)</code> against that single matrix. {#ch2.p2}
:::

::: prose ch2-3
### Model 2 · Exact Equivalence Check & FLOPs Crossover (L=16, d=4 Live) {#ch2.labTitle}

Controls: drag Token Position t or press Play to watch the 4×4 matrix S_t accumulate on the left; drag Comparison Length L to inspect the log-scale O(L²d) vs O(Ld²) compute gap at d=128 on the right. {#ch2.how .how i18n=text}
:::

::: strings
ch2.cvAria: Left panel shows the 4x4 state matrix accumulating step by step; right panel compares quadratic vs linear attention FLOPs across sequence length L
ch2.stepLbl: Token position t
ch2.lenLbl: Compare length L (d=128)
btn.play: Play / Pause
btn.reset: Reset
ch2.rDiff: Max Output Difference
ch2.rQuad: Quadratic FLOPs
ch2.rLin: Linear FLOPs
ch2.rRatio: Compute Ratio
:::

::: prose ch2-4
Across all 16 causal steps in our live 4-D check, the largest gap between the two paths is **{ch2MaxDiff}**—pure IEEE-754 floating-point rounding noise. At head dimension <code>d = 128</code> and length <code>L = 16,384</code>, single-head attention FLOPs drop by **{ch2FlopRatio}×**. If it is mathematically exact and vastly cheaper, why did pure additive linear attention fail to replace transformers overnight? {#ch2.p3}

Scope & limits: models causal un-gated linear attention with <code>elu(x)+1</code> and per-head <code>2 L² d</code> vs <code>2 L d²</code> attention matmuls; full models also pay <code>O(L d²)</code> for projections and MLPs. {#ch2.limit .take}
:::

::: strings
ch2.say: At step <code>t = {t}/16</code>, causal recurrent <code>Q(K<sup>T</sup>V)</code> matches all-pairs <code>(QK<sup>T</sup>)V</code> within <em>{diff}</em> (machine precision). At <code>L = {fLen}</code> and <code>d = 128</code>, linear attention uses <em>{ratio}×</em> fewer FLOPs.
:::

::: prose ch3
Summing <em>v<sub>t</sub> k<sub>t</sub><sup>T</sup></em> into a *d × d* matrix builds a Fast Weight associative memory, but a *d*-dimensional space holds at most *d* orthogonal keys—write more than *d* items, or update an old key, and interference smears the values together. {#ch3.law .law}

To see what goes wrong with pure addition, view **S** through the lens of **Fast Weight Programmers** (Schlag, Irie &amp; Schmidhuber, ICML 2021). Training updates the model’s slow weights via gradient descent; during inference, linear attention writes temporary key-to-value bindings into the *d × d* matrix <strong>S<sub>t</sub></strong> on the fly (see <a href="../embeddings/#step1">Word Embeddings · Words as a Map</a>, the section on measuring how similar two vectors are). {#ch3.p1}

Querying with <em>k<sub>i</sub></em> returns <code>S k<sub>i</sub> = v<sub>i</sub>(k<sub>i</sub>·k<sub>i</sub>) + Σ<sub>j≠i</sub> v<sub>j</sub>(k<sub>j</sub>·k<sub>i</sub>)</code>. When all keys are mutually perpendicular (orthogonal) and count at most *d*, the cross-talk sum vanishes and you recover <em>v<sub>i</sub></em> cleanly. Push past *d* writes, however, and new keys cannot be orthogonal to old ones; worse, if you update an existing fact—say overwriting “Alice lives in Paris” with “Alice moved to Tokyo” under the same key <em>k<sub>0</sub></em>—pure addition computes <code>v<sub>old</sub> + v<sub>new</sub></code>, leaving a blurry average of both. {#ch3.p2}
:::

::: prose ch3-2
### Model 3 · d×d Fast-Weight Capacity & Interference Lab {#ch3.labTitle}

Controls: switch matrix dimension d (4 / 8 / 16), drag Write Count M across the red M = d capacity line, and toggle “Overwrite key 0 at end” to test value updates. X-axis shows writes; y-axis shows retrieval cosine similarity (1.0 = exact). {#ch3.how .how i18n=text}
:::

::: strings
ch3.cvAria: Line plot showing retrieval cosine similarity dropping as writes M exceed matrix dimension d
ch3.legAvg: Mean recall cosine across all keys
ch3.legFirst: Key 0 recall cosine
ch3.legCap: Orthogonal ceiling M = d
ch3.dimLbl: Matrix dimension d
ch3.writesLbl: Key-value writes M
ch3.overLbl: Overwrite key 0 at final step
ch3.rLoad: Load ratio M / d
ch3.rCos: Mean Recall Cosine
ch3.rKey0: Key 0 Cosine
ch3.rMse: Mean Reconstruction MSE
:::

::: prose ch3-3
In our <code>d = 8</code> run, 8 distinct writes retain **{ch3Cos8}** mean cosine similarity, while 24 writes (3× overload) drop to **{ch3Cos24}**. Even with only 8 writes, overwriting key 0 with an orthogonal new value leaves pure addition stuck at **{ch3OverwriteCos}** cosine similarity on key 0 because the old value was never removed. To update memory cleanly, the matrix must erase before it writes. {#ch3.p3}

Scope & limits: uses unit-length Gaussian random keys to illustrate generic non-orthogonal capacity; trained networks learn to spread keys more cleanly, yet remain strictly bounded by rank *d*. {#ch3.limit .take}
:::

::: strings
ch3.say: Writing <code>M = {writes}</code> pairs into a <code>d = {dim}</code> matrix (load <em>{load}</em>, {overMode}): mean recall cosine is <em>{cos}</em>, and key 0 is <em>{k0}</em>.
ch3.sayDist: all distinct keys
ch3.sayOver: key 0 overwritten at end
:::

::: prose ch4
To overwrite a key without corrupting neighbors, first read what the matrix already predicts for that key <em>(S<sub>t-1</sub> k<sub>t</sub>)</em>, compute the residual error against the new value, and write only the correction. {#ch4.law .law}

Pure addition fails because it adds <code>v<sub>t</sub> k<sub>t</sub><sup>T</sup></code> blindly without checking what <strong>S<sub>t-1</sub></strong> already holds along direction <em>k<sub>t</sub></em>. The fix is the classic Widrow–Hoff delta update (applied to linear transformers as **DeltaNet** by Schlag et al., 2021): read the current prediction <code>S<sub>t-1</sub> k<sub>t</sub></code> first, then add only the error scaled by step size <code>β<sub>t</sub></code>. {#ch4.p1}
:::

::: strings
ch4.eq: "Additive:   S_t = S_{t-1} + beta_t v_t k_t^T\nDelta Rule: S_t = S_{t-1} + beta_t (v_t - S_{t-1} k_t) k_t^T  =  S_{t-1} (I - beta_t k_t k_t^T) + beta_t v_t k_t^T"
:::

::: prose ch4-2
Expanding the brackets reveals the geometry: multiplying by <code>(I - β<sub>t</sub> k<sub>t</sub> k<sub>t</sub><sup>T</sup>)</code> is a <strong>projection erasure along direction <em>k<sub>t</sub></em></strong>. When <code>||k<sub>t</sub>|| = 1</code> and <code>β<sub>t</sub> = 1</code>, whatever old value sat along <em>k<sub>t</sub></em> is zeroed out before <em>v<sub>t</sub></em> is written—while memories along directions perpendicular to <em>k<sub>t</sub></em> remain untouched. {#ch4.p2}
:::

::: prose ch4-3
### Model 4 · Additive vs Delta Rule Recall Error (d=8, 16-Step Stream) {#ch4.labTitle}

Controls: toggle between “Repeated key updates” and “All distinct keys”, then drag step size β (compare β = 1.0 against β < 0.3 or β > 1.2). X-axis is write step; y-axis is active-key retrieval MSE (lower is sharper). {#ch4.how .how i18n=text}
:::

::: strings
ch4.cvAria: Chart comparing retrieval MSE over 16 writes for Pure Addition versus the Delta Rule
ch4.legDelta: Delta rule MSE (lower is better)
ch4.legAdd: Pure addition MSE
ch4.modeLbl: Stream type
ch4.modeUpd: Repeated key updates
ch4.modeDist: All distinct keys
ch4.betaLbl: Write step size β
ch4.rDeltaCos: Delta Final Cosine
ch4.rAddCos: Additive Final Cosine
ch4.rDeltaMse: Delta Final MSE
ch4.rAddMse: Additive Final MSE
:::

::: prose ch4-4
On a 16-step stream of repeated key updates at <code>β = 1.0</code>, pure addition smears old and new values down to **{ch4AddCos}** cosine (MSE **{ch4AddMse}**), whereas the Delta Rule holds **{ch4DeltaCos}** cosine with MSE **{ch4DeltaMse}**—over twenty times lower error. Still, one gap remains: what happens when an entire topic ends and dozens of obsolete keys never reappear to be updated? {#ch4.p3}

Scope & limits: if step size <code>β > 2 / ||k||²</code>, the projection factor flips sign and amplifies error explosively; production models constrain <code>β<sub>t</sub></code> with sigmoid activation. {#ch4.limit .take}
:::

::: strings
ch4.say: In <code>{modeName}</code> mode (<code>β = {beta}</code>): after 16 steps, Delta Rule reaches <em>{dCos}</em> cosine (MSE {dMse}) versus <em>{aCos}</em> (MSE {aMse}) for pure addition.
:::

::: prose ch5
The Delta Rule only erases a key when that exact key returns; multiplying the state by an input-dependent decay gate <em>α<sub>t</sub> ∈ (0, 1)</em> adds global forgetting, unifying Mamba-2’s rapid clearance with Delta’s surgical overwrites. {#ch5.law .law}

Suppose the prompt spends 12 steps describing an apartment in Paris, then jumps at step 13 to an office in Tokyo. Those earlier Paris keys will never appear again, so the Delta Rule never triggers their erasure—they linger and mildly interfere with new topics. In 2024, **Mamba-2** showed how powerful a scalar decay gate <code>α<sub>t</sub> ∈ (0, 1)</code> is: drop <code>α<sub>t</sub></code> at a boundary and the entire stale matrix fades down in one multiply. {#ch5.p1}
:::

::: strings
ch5.eq: "Gated DeltaNet: S_t = alpha_t * S_{t-1} (I - beta_t k_t k_t^T) + beta_t v_t k_t^T\n  (1) alpha_t fades stale context globally   (2) (I - beta_t k_t k_t^T) overwrites the active key cleanly"
:::

::: prose ch5-2
**Gated DeltaNet** (Yang, Kautz &amp; Hatamizadeh, ICLR 2025—and the linear layer inside the local <code>qwen35</code> hybrid) puts both mechanisms in one update equation: global decay <code>α<sub>t</sub></code> clears out obsolete context, while the Delta projection <code>(I - β<sub>t</sub> k<sub>t</sub> k<sub>t</sub><sup>T</sup>)</code> performs exact single-key overwrites. {#ch5.p2}
:::

::: prose ch5-3
### Model 5 · Topic Shift + Key Overwrites Across Three Rules (24 Steps) {#ch5.labTitle}

Controls: toggle the “Context-shift forget pulse (α=0.15 at step 13)” checkbox and tune base decay α and step β. Top curves show active-topic recall cosine (higher is better); bottom readouts track leftover energy from the old topic (lower is cleaner). {#ch5.how .how i18n=text}
:::

::: strings
ch5.cvAria: 24-step comparison of Gated DeltaNet, Pure Delta, and Pure Decay on active-topic recall and stale-topic energy
ch5.legGD: Gated DeltaNet (decay + delta overwrite)
ch5.legDelta: Pure Delta (α=1, never clears stale topic)
ch5.legDecay: Pure Decay / Mamba-style (no delta subtraction)
ch5.alphaLbl: Base retention α
ch5.betaLbl: Write step β
ch5.dipLbl: Trigger forget pulse at step 13 topic shift (α=0.15)
ch5.rGDActive: Gated Delta Active Cosine
ch5.rDecayActive: Pure Decay Active Cosine
ch5.rGDStale: Gated Delta Stale Energy
ch5.rDeltaStale: Pure Delta Stale Energy
:::

::: prose ch5-4
In our 24-step topic-shift plus overwrite benchmark (<code>α = 0.96, β = 0.90</code>), Pure Delta holds **{ch5StaleDelta}** stale energy, Pure Decay falls to **{ch5ActiveCosDecay}** active recall when keys are updated, and **Gated DeltaNet** achieves **{ch5ActiveCosGDelta}** active recall with only **{ch5StaleGDelta}** stale energy. That settles inference memory—but during training on 64,000-token sequences, does a recurrent equation force GPUs to wait one token at a time? {#ch5.p3}

Scope & limits: uses a hand-triggered decay dip at step 13 to isolate the mechanism; in trained Gated DeltaNet layers, small per-head linear projections predict <code>α<sub>t</sub></code> and <code>β<sub>t</sub></code> from every token. {#ch5.limit .take}
:::

::: strings
ch5.say: At step 24, Gated DeltaNet keeps active-topic recall at <em>{gda}</em> while cutting stale Topic-A energy to <em>{gds}</em>; Pure Delta keeps stale energy at <em>{dls}</em>, and Pure Decay drops active recall to <em>{dca}</em> on overwritten keys.
:::

::: prose ch6
Split a sequence of length *L* into chunks of *C* tokens: all interactions inside each chunk become a dense *C × C* matrix multiply for GPU Tensor Cores, while only the chunk-boundary states pass sequentially—cutting serial depth by *C×*. {#ch6.law .law}

Classic RNNs lost to transformers in training speed because step 10,000 had to wait for step 9,999. In May 2024, Dao &amp; Gu proved **Structured State Space Duality (SSD)** in Mamba-2: any gated linear recurrence is algebraically identical to a block-partitioned attention matrix. {#ch6.p1}

Slice a sequence of length *L* into *L / C* chunks of size *C* (say <code>C = 64</code>). Inside each chunk, the *C* tokens interact through a masked dense <code>C × C</code> matrix product <code>(Q<sub>c</sub> K<sub>c</sub><sup>T</sup> ⊙ M<sub>γ</sub>) V<sub>c</sub></code>—ideal for high-throughput GPU Tensor Cores. Only the summary state <strong>S<sub>[chunk]</sub></strong> at each chunk boundary travels forward from chunk to chunk. {#ch6.p2}
:::

::: prose ch6-2
### Model 6 · Exact Equivalence & Serial-Depth Compression by Chunk Size {#ch6.labTitle}

Controls: switch Chunk Size C (1 = purely serial token-by-token, 4/8/16 = chunkwise matrix parallel) and decay γ. Verify that the chunked output matches serial recurrence to machine precision while cutting 64K serial steps down by C×. {#ch6.how .how i18n=text}
:::

::: strings
ch6.cvAria: Chart showing serial dependency depth for a 64K sequence and intra-chunk matrix-multiply share across chunk sizes C
ch6.chunkLbl: Chunk size C
ch6.decayLbl: Decay factor γ
ch6.rDiff: Serial vs Chunked Max Diff
ch6.rSerial64k: 64K Serial Scan Steps
ch6.rSpeed: Serial Depth Reduction
ch6.rMatmul: Intra-Chunk Matmul Share
:::

::: prose ch6-3
In our 16-step check, chunked computation agrees with serial recurrence within **{ch6MaxDiff}**. In production Triton kernels (such as Flash Linear Attention) with <code>C = 64</code>, a 65,536-token sequence needs only **{ch6StepsAtC64}** sequential inter-chunk scans while the rest runs as parallel matrix multiplications. If linear layers are fast to train and tiny at inference, why do frontier models still keep ~25% standard full-attention layers? {#ch6.p3}

Scope & limits: demonstrates scalar-decay SSD chunk equivalence; full Gated DeltaNet kernels additionally pack the Householder delta terms inside each chunk using the WY representation (Yang et al. 2024). {#ch6.limit .take}
:::

::: strings
ch6.say: At chunk size <code>C = {c}</code>, chunked parallel output matches token-by-token recurrence within <em>{diff}</em>; across a 65,536-token training sequence, sequential scan steps drop from 65,536 to <em>{steps}</em> (a <em>{red}×</em> reduction).
:::

::: prose ch7
Any fixed-size matrix is a lossy compressor: once a document packs more arbitrary verbatim facts than the matrix rank can separate, pure linear layers blur them; keeping 12.5%–25% full-attention layers gives the model exact lookup bookmarks. {#ch7.law .law}

Summarizing themes, tracking tone, or continuing code patterns works well inside a compressed *d × d* state. Now hide a single arbitrary line—“verification code: 83920417”—inside 50,000 tokens of logs and ask for it verbatim at the end. That is the **Needle-in-a-Haystack** retrieval test. {#ch7.p1}

No matter how clean the update rule, a *d × d* state cannot store arbitrarily many unrelated keys without loss. Full softmax attention, by keeping raw K and V vectors in the KV cache, acts like an exact associative index: when a query matches an old key, softmax concentrates weight onto that exact position regardless of how many other facts sit in between. {#ch7.p2}
:::

::: prose ch7-2
### Model 7 · Exact Fact Recall vs Hybrid Layer Ratio (d=8 State) {#ch7.labTitle}

Controls: hold Context Facts N at 32, then step through “Pure Linear (0:1)”, “7:1”, “3:1”, and “Full Attention” to watch the recall curve diverge and compare KV memory saved. X-axis is stored facts N; y-axis is mean recall cosine. {#ch7.how .how i18n=text}
:::

::: strings
ch7.cvAria: Curves comparing retrieval accuracy from 2 to 40 planted facts between pure linear state compression and hybrid full-attention anchors
ch7.legHyb: Hybrid / Full attention exact anchor
ch7.legPure: Pure linear state matrix (d=8)
ch7.ratioLbl: Hybrid mix (Linear : Full)
ch7.r0: Pure Linear (0:1)
ch7.rFull: Full Attention
ch7.factsLbl: Distinct facts in context N
ch7.rHybAcc: Current Exact Hit Rate
ch7.rPureAcc: Pure Linear Hit Rate
ch7.rKvSave: KV Cache Saved
ch7.rHybCos: Current Mean Cosine
:::

::: prose ch7-3
At <code>32</code> distinct facts in our <code>d = 8</code> test, pure linear recall drops to **{ch7PureCos32}** cosine (only **{ch7PureExactPct32}%** exact hits). Keeping just one quarter of layers as full attention (<code>3:1</code>) restores exact retrieval to **{ch7HybExactPct32}%** (**{ch7HybCos32}** cosine) while preserving a 75% KV reduction. {#ch7.p3}

Scope & limits: uses a small <code>d = 8</code> state to make the rank ceiling visible; real 9B models have larger per-head dimensions and multiple heads, pushing the break point further out while obeying the same compression vs exact-lookup trade-off. {#ch7.limit .take}
:::

::: strings
ch7.say: With <code>{facts}</code> distinct facts in <code>d = 8</code> state: pure linear hit rate drops to <em>{pureAcc}</em>, whereas <code>{ratio}</code> keeps exact hits at <em>{hybAcc}</em> while saving <em>{save}</em> of KV cache.
:::

::: prose ch8
Token-by-token generation is memory-bandwidth bound: each new token streams all active weights plus the entire KV cache from memory—cutting KV cache by 75% directly boosts long-context generation speed. {#ch8.law .law}

During single-request text generation (decode), GPU arithmetic units spend most of their time waiting on memory. To produce one token, the chip reads roughly <code>5.2 GB</code> of model weights **plus every byte of the accumulated KV cache**. {#ch8.p1}

Decode speed (tokens/s)  ~  Memory bandwidth (GB/s)  /  (Active weight bytes + Full-layer KV bytes + Recurrent state bytes) {#ch8.eq .eq tag=div i18n=text}

At short context (1K tokens), KV cache is tiny and both models run near the same weight-bound ceiling. By <code>64K</code> tokens, however, a pure full-attention 9B model must haul over <code>4.3 GB</code> of KV cache on top of its <code>5.2 GB</code> weights for every single word—nearly doubling memory traffic per token. A 3:1 hybrid hauls only ~<code>1.1 GB</code> of KV plus 50 MiB of state. {#ch8.p2}
:::

::: prose ch8-2
### Model 8 · Bandwidth-Bound Decode Throughput vs Context Length {#ch8.labTitle}

Controls: drag Context Length L from 4K to 256K and adjust Hardware Memory Bandwidth (from 150 GB/s unified memory up to 800 GB/s discrete GPU). Compare the gold (3:1 hybrid) and cyan (pure full) throughput curves. {#ch8.how .how i18n=text}
:::

::: strings
ch8.cvAria: Throughput curves showing tokens per second versus context length L for 3:1 hybrid and pure full attention under memory bandwidth limits
ch8.legHyb: 3:1 Hybrid throughput (tok/s)
ch8.legFull: Pure Full attention (tok/s)
ch8.ctxLbl: Context length L
ch8.bwLbl: Memory bandwidth (GB/s)
ch8.rHybTok: 3:1 Hybrid Speed
ch8.rFullTok: Pure Full Speed
ch8.rSpeedup: Hybrid Speedup
ch8.rKvPct: Full-Attn KV Traffic Share
:::

::: prose ch8-3
On a <code>150 GB/s</code> unified-memory laptop with <code>Q8_0</code> KV cache at <code>64K</code> context, the 3:1 hybrid ceiling is **{ch8HybTok64k} tok/s** against **{ch8FullTok64k} tok/s** for pure full attention (**{ch8Speedup64k}×** faster, rising to **{ch8Speedup128k}×** at <code>128K</code>)—before even counting the cliff if full attention overflows 24 GB RAM into SSD swap. {#ch8.p3}

Scope & limits: computes the ideal 100%-bandwidth roofline ceiling for single-stream decode; ignores kernel launch overhead and prompt-prefill latency. {#ch8.limit .take}
:::

::: strings
ch8.say: At <code>{bw} GB/s</code> bandwidth and <code>{ctx}</code> context: 3:1 hybrid reaches a roofline of <em>{hybTok} tok/s</em> versus <em>{fullTok} tok/s</em> for full attention (<em>{spd}×</em> faster; KV reads already consume {kvPct} of full-attention traffic).
:::

::: prose ch9
As of November 2026, interleaving linear/recurrent layers with sparse full-attention layers in 3:1 to 7:1 ratios has become the standard engineering recipe for long-context throughput and exact recall. {#ch9.law .law}

Here is how the field stands as of November 2026, separating established mathematics, demonstrated systems from primary technical reports, and open questions: {#ch9.p1}

{.plain}
- <span class="badge est">Established Math</span>**Associativity &amp; Rank Ceiling:** Linearizing attention yields exact <code>(QK<sup>T</sup>)V = Q(K<sup>T</sup>V)</code> equivalence, chunked <code>C×C</code> matmul plus boundary-state scans (SSD, Dao &amp; Gu 2024), and a strict rank-<code>d</code> capacity bound on fixed *d × d* states. {#ch9.f1}
- <span class="badge dem">Demonstrated · 2024–2025</span>**Delta + Gated Forgetting:** Schlag et al. (ICML 2021) linked linear attention to Fast Weight Programmers with the Delta Rule; Yang et al. introduced *Gated DeltaNet* in Dec 2024 (ICLR 2025, arXiv:2412.06464), combining Mamba-2 gating, delta erasure, and chunked Triton kernels. {#ch9.f2}
- <span class="badge dem">Demonstrated · 2025–2026</span>**3:1 and 7:1 Production Hybrids:** MiniMax-01 (Jan 2025, arXiv:2501.08313) paired Lightning Attention with softmax layers in a 7:1 MoE layout for million-token contexts; Moonshot AI’s *Kimi Linear* (Oct 2025, arXiv:2510.26692) interleaved Kimi Delta Attention with MLA at 3:1, reporting up to 75% KV reduction; Qwen3-Next / Qwen3.5 hybrids and inference engines like llama.cpp (<code>qwen35</code>) ship 3:1 Gated DeltaNet + full-attention models from 9B local weights up to sparse MoEs. {#ch9.f3}
- <span class="badge dem">Demonstrated · 2025–2026</span>**Hybrid Serving Stacks:** Flash Linear Attention (FLA), vLLM, SGLang, and llama.cpp natively manage mixed per-layer state—paged/quantized KV cache on full layers alongside fixed tens-of-MB recurrent states with checkpoint rollbacks. {#ch9.f4}
- <span class="badge opn">Open Debate</span>**Minimum Full-Attention Ratio &amp; Distillation:** Can 3:1 or 7:1 hybrids match 100% full attention across arbitrary multi-hop retrieval at 1M+ tokens without edge-case misses? And can distilling existing full-attention checkpoints into hybrid linear models (e.g., early-2026 distillation studies, arXiv:2601.22156) fully match training from scratch? Benchmarks remain actively contested with no single winner. {#ch9.f5}
:::

::: prose ch9-2
### Model 9 · Side-by-Side Architecture Ledger (32-Layer 9B, Q8_0 KV, 150 GB/s) {#ch9.labTitle}

Controls: switch Target Context Length (8K to 256K) to compare KV cache, recurrent state, total sequence memory, decode speed, and retrieval fidelity across four layouts. {#ch9.how .how i18n=text}
:::

::: strings
ch9.ctxLbl: Target context length
ch9.thArch: Architecture
ch9.thKv: KV Cache
ch9.thRec: Recurrent State
ch9.thTot: Total Seq RAM
ch9.thSpd: Decode Speed
ch9.thRecap: Exact Recall Profile
:::

::: prose ch9-3
Whenever you inspect a new open-weight model or your own local <code>ollama</code> / <code>llama.cpp</code> logs, four questions tell you everything you need to know: {#ch9.p2}
:::

::: prose ch9-4
### Four Questions for Any New Model or Local Log {#ch9.sumTitle}

1. **What fraction of layers keep full KV cache?** (3:1 = 25%, 7:1 = 12.5%—this ratio directly sets how fast memory grows with context length.) {#ch9.q1}
2. **Which update rule powers the linear layers?** (Pure addition blurs; decay-only struggles with key overwrites; Delta or Gated Delta handles both targeted edits and topic shifts.) {#ch9.q2}
3. <strong>What is total sequence state at your target <code>num_ctx</code> and concurrency <code>np</code>?</strong> (Weights + <code>np × (KV + recurrent state)</code> + host apps must fit comfortably inside physical RAM so Swap stays at 0.) {#ch9.q3}
4. **Are you weight-bound or KV-bandwidth-bound?** (Short chats read mostly weights; long docs, codebases, and multi-turn agent logs turn every saved GB of KV cache directly into faster tokens/s.) {#ch9.q4}
:::

::: strings
ch9.say: At <code>{ctx}</code>, <code>3:1 Hybrid</code> cuts KV cache by <em>75%</em> while holding only <em>{rec}</em> of recurrent state; Pure Linear minimizes memory permanently at the cost of losing exact softmax lookup anchors.
:::

::: prose footer
**Primary Sources (verified Nov 2026):** Katharopoulos et al., *Transformers are RNNs* (ICML 2020, arXiv:2006.16236); Schlag, Irie &amp; Schmidhuber, *Linear Transformers Are Secretly Fast Weight Programmers* (ICML 2021, arXiv:2102.11174); Dao &amp; Gu, *Transformers are SSMs / Mamba-2* (ICML 2024, arXiv:2405.21060); Yang, Kautz &amp; Hatamizadeh, *Gated Delta Networks* (ICLR 2025, arXiv:2412.06464); MiniMax-AI, *MiniMax-01* (2025, arXiv:2501.08313); Moonshot AI, *Kimi Linear* (2025, arXiv:2510.26692); local KV/recurrent footprints measured on <code>llama-server</code> / <code>ollama.log</code> running <code>deepseek-qwen-9b</code> (<code>qwen35</code>). {#foot.sources}

**Related Prerequisites on This Site:** {#foot.linksIntro}
:::

::: strings
foot.l1: Attention · Every Word Decides Where to Look (#step1 Queries, Keys & Dot Products)
foot.l2: Word Embeddings · Words as a Map (#step1 Vector Space & Cosine Similarity)
foot.l3: How an LLM Writes Word by Word (#step1 Temperature & Probability Sampling)
foot.l4: How a Pile of Switches Learned to Do Arithmetic (#ch9 Stored Programs & Execution)
archNames.full: Pure Full Attention
archNames.hybrid31: 3:1 Hybrid Attention
archNames.hybrid71: 7:1 Hybrid Attention
archNames.linear: Pure Linear / SSM
recallTags.exact: Exact bookmarks (High)
recallTags.high: Sparse bookmarks (Good)
recallTags.lossy: Lossy compression (Fades on long exact recall)
cv.ramCeiling: 24 GB RAM
cv.stateMatrix: 4x4 State Matrix S_t
cv.flopsTitle: Per-Head FLOPs (d=128)
cv.quad: Quadratic O(L²d)
cv.lin: Linear O(Ld²)
cv.writesAxis: Writes M
cv.cosAxis: Recall Cosine
cv.capLine: M = d
cv.stepAxis: Write Step
cv.mseAxis: Retrieval MSE
cv.activeAcc: Active-Topic Recall Cosine
cv.topicShift: Topic Shift
cv.serialSteps: 64K Serial Scan Steps
cv.matmulShare: Intra-Chunk Matmul %
cv.factsAxis: Context Facts N
cv.tokSec: Decode Speed (tok/s)
cv.ctxAxis: Context Length L
cv.archFullShort: Full
cv.archH31Short: 3:1 Hyb
cv.archH71Short: 7:1 Hyb
cv.archLinShort: Linear
:::
