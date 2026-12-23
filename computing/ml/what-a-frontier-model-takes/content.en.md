---
lang: en
---

<!-- What It Takes to Build and Run a Frontier Large Language Model: English copy. -->

::: strings
doc.title: What It Takes to Build and Run a Frontier Large Language Model
doc.desc: Starting from a small Transformer you can take apart on the spot: how to count parameters and compute, how scaling laws divide up compute, how to work out the bills for training and inference, the KV cache, quantisation, mixture of experts, and the real numbers at the 2026 frontier.
nav.back: ← Back to home
nav.lang: Language
:::

::: prose hero
Long essay · Computing · Machine learning {#hero.kicker .kicker tag=div i18n=text}
:::

# What It Takes to Build and Run a Frontier Large Language Model {#hero.title}

::: prose hero-2
A small model you can take apart in your browser, plus a bill that runs into tens of millions of dollars. {#hero.sub .sub}

<a href="../how-a-chatbot-writes/">“How a Chatbot Writes a Sentence”</a> covered the basic moves: tokens, attention, drawing words by probability, and training. This essay goes on from there: what each layer of a real Transformer is actually computing; how many parameters it has and how many operations each token costs; given a budget of compute, how big the model should be and how much text it should read; how many chips, days, megawatt-hours and dollars one training run takes; why a model is slow and expensive once it is running, and which tricks engineers use to make it faster and cheaper; and finally, where the frontier stood in November 2026. After reading, you should be able to follow the passages on compute in a model technical report or an earnings call, know which few numbers matter most, and see what limits them. {#hero.lead .lead}

**A note up front:** this essay was written by AI (Claude), and it is about things of the same kind as me. The small model on the page is real: a Transformer with 27,930 parameters, trained with the scripts in this directory. Its weights download with the page, and every time you drag a slider it really recomputes in your browser. The large-model parts use formulas from published papers and public hardware specifications. The text says, each time, which numbers the model computed, which the companies published, and which are third-party estimates. There is no investment advice here, and no forecasts of my own. {#hero.note .note}
:::

::: strings
toc.label: Chapter list
:::

## Contents {#toc.title}

::: strings
ch1.title: One letter travels through the whole model
ch2.title: Why stacking many layers does not fall apart
ch3.title: Counting parameters and compute
ch4.title: Training: the loss falls, and heads grow
ch5.title: Scaling laws: how a budget of compute is split
ch6.title: The training bill: operations, GPU-hours, electricity and money
ch7.title: After pretraining: fine-tuning, alignment, evaluation
ch8.title: Inference (part 1): the KV cache, trading memory for computation
ch9.title: Inference (part 2): bandwidth, batching and quantisation
ch10.title: Cheaper: mixture of experts and speculative decoding
ch11.title: Looking inside: removing one head
ch12.title: Where the frontier is (November 2026)
ch13.title: Five questions to ask when you read the next large-model news
:::

::: prose ch1
One layer of a Transformer does two things: first each position reads from earlier positions (attention), then each position thinks on its own (the MLP). The result of both is *added back* onto the same data stream. {#ch1.law .law}

The attention head in the previous essay had its queries and keys set by hand. Here we use a model that was actually trained. It is small: an alphabet of 26 letters, up to 24 letters seen at once, each letter turned into 32 numbers, two layers, two attention heads per layer, 27,930 parameters in total. It learns just one thing: a string of distinct letters (3 to 12 of them) keeps repeating, for example <code>tokenstokens…</code>, and it has to guess the next letter. In the first pass the letters are random and nobody can guess them. From the second pass on, every letter has been seen before, and in principle all of them can be guessed correctly. {#ch1.p1}

I chose this task on purpose. To guess correctly on the second pass, the model has to learn to “find the last place the current letter appeared, look at the letter that followed it, and copy it.” A circuit that does this is called an **induction head**. Olsson et al. (2022, at Anthropic) gave causal evidence for it in small attention-only models, and only correlational evidence in larger ones. Our small model also grows one, and chapter 11 takes it apart to look inside. {#ch1.p2}
:::

::: strings
dg.block.cap: <strong>The structure of one layer, and the inside of one attention head.</strong> The purple vertical line is the residual stream, one copy per position. Both branches first read (LN), then compute, then add back (⊕); the stream itself is never replaced. Sizes are those of the small model on this page; schematic, not to scale.
:::

::: prose ch1-2
### Run one forward pass in your browser {#ch1.model.title}

Type up to 24 lowercase letters into the box (anything that is not a letter is removed), and drag “position to look at”. The four rows of coloured blocks are the four attention heads: at this position, they show how much attention goes to each earlier letter; the brighter the colour, the more. Below is the model's score for the next letter. {#ch1.model.how .how}
:::

::: strings
ch1.ctl.text: Input
ch1.model.aria: Four rows of coloured blocks show how much attention each of the four attention heads pays to each earlier letter at the chosen position; the bar chart below shows the probabilities for the next letter
ch1.ctl.pos: Position to look at
ch1.read.pred: Next letter the model guesses
ch1.read.shape: Shape of Q, K and V in this layer
ch1.read.mac: Multiply-adds for one forward pass over the whole string
ch1.read.params: Total parameters
:::

::: prose ch1-3
In the default string <code>tokenstokenstokenstokens</code>, the “t” at position 12 starts the third pass. It appeared at positions 0 and 6, and in both cases the letter after it was “o”. Head 1.1 puts 85% of its attention on the “o” at position 1, and the model guesses “o” with probability 99.9%. Drag back to the “n” at position 4: it has not repeated yet, and the model favours “t” at only 9%. If this pass has only 5 letters, the next letter should be the opening “t”. Given the pattern in the training data, the ideal value for this probability is exactly 1/8 = 12.5% (the possible pass lengths are 5 to 12, 8 options, each with an equal share), and the 9% the model has learned is not far off. {#ch1.p3}

x ← x + Attn(LN(x)) &nbsp;&nbsp; x ← x + MLP(LN(x))<br>Attn: [Q K V] = x·W<sub>qkv</sub> (32×96) → per head softmax(QKᵀ/√16 + causal mask)·V → concatenate → ·W<sub>o</sub> (32×32)<br>MLP: GELU(x·W<sub>1</sub> (32×128))·W<sub>2</sub> (128×32) &nbsp;&nbsp; Finally: LN → ·W<sub>U</sub> (32×26) → softmax {#ch1.eq .eq}

Step by step. Each letter first looks up a table and becomes 32 numbers (the token embedding), and 32 more numbers that encode “which position this is” (the position embedding), which are added to it. This is a **residual stream**: every later layer reads from it and writes back into it. The attention layer first applies **layer normalisation** to the stream (subtract the mean, divide by the standard deviation), multiplies by a 32×96 matrix, and splits out each head's query Q, key K and value V, 16 numbers each. The scores are Q·K divided by √16, and a **causal mask** stops each position from looking at later ones. After a softmax, the values V are summed with those weights; the two heads are joined back into 32 numbers, multiplied by a 32×32 matrix, and added back into the stream. The MLP first expands the stream to 128 numbers, passes them through a bending function called GELU, and then compresses them back to 32 numbers, which are also added back into the stream. After the two layers, one more normalisation is applied, followed by a 32×26 matrix that gives a score for each of the 26 letters. GPT-2, GPT-3 and Llama all share this skeleton; only the numbers are much larger (chapter 3). {#ch1.p4}

There are several ways to tell the model “which position this is”. Our small model, like GPT-2 and GPT-3, learns one set of numbers for each position; the drawback is that it cannot handle lengths it never saw in training. The original 2017 paper used fixed sine waves (Vaswani et al. 2017). Most large models now use **RoPE** (rotary position embedding, Su et al. 2021): the queries and keys are rotated by an angle that depends on position, so the dot product depends only on the distance between two positions. Llama 3 uses it. The “distance penalty” in chapter 5 of the previous essay is another method (ALiBi). {#ch1.p5}

This model knows only 26 letters and 24 positions. A real model's vocabulary has more than a hundred thousand tokens, and its context runs to hundreds of thousands or millions of tokens. The model also learned only this one pattern of repetition: if the letters you type repeat within a pass (for example the two l's in hello), it gets thrown off. {#ch1.limit .take}
:::

::: strings
ch1.shape: {n}×16 ×2 heads
ch1.cv.heads: Heads
ch1.cv.next: Probability of the next letter
ch1.say.empty: The box has no letters. Try typing a few lowercase letters, for example abcabcabc.
ch1.say.first: Position {i} is the start, with nothing before it, so the four heads can only attend to itself. The model guesses “{top}”, with only {p}%: it really does not know.
ch1.say.copy: “{cur}” appeared at position {j}, and the letter after it is “{nx}”. Head 1.1 puts {w}% of its attention on the “{nx}” at position {j1} (the letter after each earlier “{cur}” adds up to {ws}%). The model guesses “{top}” with probability {p}%: that is copying.
ch1.say.copyother: “{cur}” appeared at position {j}, and the letter after it is “{nx}”. Head 1.1 puts {w}% of its attention on position {j1} (the letter after each earlier “{cur}” adds up to {ws}%), yet the model guesses “{top}” ({p}%) and does not copy: this string does not look like the ones it was trained on (in training, letters did not repeat within a pass).
ch1.say.new: “{cur}” has not appeared before, so there is nothing to copy. The model favours “{top}”, but only at {p}%: it is guessing that this pass should start repeating again, and otherwise it can only spread its probability evenly over the letters not yet used.
ch1.say.newsure: “{cur}” has not appeared before, so there is nothing to copy, yet the model is {p}% sure the next letter is “{top}”. In training a pass was at most 12 letters long, and this string of distinct letters is longer than any pass it has seen, so its guess here is not reliable.
:::

::: prose ch2
Each layer multiplies the signal; multiplied dozens of times, it either blows up or disappears. A residual connection lets each layer only “add a little” to the stream, and normalisation keeps the size of each layer's input constant. Together, they make deep networks trainable. {#ch2.law .law}

A game of telephone: a sentence passes through 50 people, and each one turns the volume up 5%, so at the end it is a deafening roar; each one turns it down 5%, and at the end nothing can be heard. Every layer of a neural network multiplies its input by a matrix, and with many layers this chain of products is the problem. Training is worse: gradients flow back from the top layer (<a href="../backpropagation/#step0">backpropagation</a>), and they too have to be multiplied back through every layer, so the bottom layers receive either astronomically large numbers or zeros. {#ch2.p1}

The formula in chapter 1 deals with this in two places. The first is **x ← x + this layer's output**: each layer adds something onto one stream that runs through the whole network, rather than replacing the stream. This is called a **residual connection** (He et al. 2016). The second is that each layer first applies **layer normalisation** to the stream (Ba et al. 2016) before computing, so however large the stream has grown, the layer sees an input of “standard size”. Putting the normalisation inside the branch, before the addition, is called pre-LN, and almost every large model since GPT-2 is arranged this way. {#ch2.p2}
:::

::: strings
dg.depth.cap: <strong>Three wirings.</strong> The grey horizontal line is the main signal path, running from left to right. In a plain stack the main line is replaced at every layer. In the last two wirings the main line runs all the way through, and each layer only branches off from it, computes, and adds the result back (⊕). Schematic; only the first few layers are drawn.
:::

::: prose ch2-2
### A signal travelling down a random network {#ch2.model.title}

This is a deep network that has not been trained. Each layer is “ReLU, then multiply by a random matrix”, with the matrix sized by standard He initialisation and then multiplied by a “gain”. Drag the number of layers and the gain, and see how large the signal (upper chart) and the gradient (lower chart) are at each layer under the three wirings. The vertical axis is logarithmic, with each gridline a factor of 100 apart. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Two line charts: for the three wirings, the size of the activations at each layer, and the size of the gradient as it flows back to each layer, on a logarithmic vertical axis
ch2.leg.plain: Plain stack
ch2.leg.res: Residual, no normalisation
ch2.leg.preln: Residual + normalisation first (pre-LN)
ch2.ctl.L: Layers
ch2.ctl.g: Gain
ch2.read.plain: Plain stack: top-layer signal / bottom-layer gradient
ch2.read.res: Residual, no normalisation: same
ch2.read.preln: pre-LN: same
:::

::: prose ch2-3
The default is 48 layers and gain 0.8. In the plain stack, by the top layer the signal is only 7.3×10⁻⁶ times the input, and the gradient back at the bottom is only 1.5×10⁻⁵ times; the residual network without normalisation goes the other way, with the signal amplified to 8.2×10³ times. The pre-LN network's signal is 5.4× and its gradient 5.0×: across 48 layers, each layer adds a share of about the same size to the stream, so the growth is roughly with the square root of the number of layers, not exponential. Raise the gain to 1.0 and the plain stack survives too; this is why He initialisation chooses that coefficient. But training keeps changing the weights, and nobody can guarantee the network stays on the knife edge. {#ch2.p3}

This is why, in chapter 1, each sublayer's output is “added back”, and why each sublayer has a normalisation in front of it. GPT-2 also scales down the initial values of the matrices whose outputs are added into the stream by a further 1/√(2×layers), and we did the same when training the small model. Llama 3 405B has 126 layers, and being able to train it depends on these two things. {#ch2.p4}

The network here has no attention. It is just “ReLU times a random matrix”, and it is not trained; it only shows how signals and gradients travel at initialisation. Real training also uses learning-rate warm-up, gradient clipping and other measures to keep things stable. The details of normalisation are also changing: Llama uses RMSNorm, which only divides and does not subtract the mean. Moreover, this network is only 64 numbers wide and the page uses one fixed set of random weights, so each reading is a single draw. Over 20 different sets of random weights for the same network (48 layers, gain 0.8), the top-layer signal of the plain stack ranges from 1.4×10⁻⁶ to 1.8×10⁻⁴ of the input, the residual without normalisation from 8.2×10³× to 2.3×10⁵×, and pre-LN from 5.2× to 6.0×. The residual reading on the page, 8.2×10³, happens to be the lowest of the 20. The “infinite-width” theory values are 0.8⁴⁸ ≈ 2.2×10⁻⁵ for the plain stack, 1.64²⁴ ≈ 1.4×10⁵ for the residual without normalisation, and √(1 + 48 × 0.64) ≈ 5.6 for pre-LN. Theory gives an average, and in a narrow network a few large draws pull that average up: 14 of the 20 plain-stack draws fall below the theory value. What can be trusted is the direction and how many orders of magnitude separate the three wirings; the leading digit of a single reading cannot. {#ch2.limit .take}
:::

::: strings
ch2.cv.act: Signal size (relative to input)
ch2.cv.grad: Gradient size (relative to top layer)
ch2.cv.layer: Layer →
ch2.say.critical: Gain {g} sits exactly on the critical point. The plain stack did not fall apart this time (its top-layer signal is {plain}× the input), but this is a knife-edge balance: a gain slightly off would make the effect grow or shrink exponentially. A residual network without normalisation multiplies the variance by 1 + gain² at each layer, so after {L} layers the signal is {res}×. pre-LN adds one share per layer, so after {L} layers it is {pre}×.
ch2.say.vanish: Gain {g} is below 1: the plain stack shrinks the signal a little at each layer, so after {L} layers only {plain} of the input is left, and the gradient reaching the bottom is down to {plainG} of its size at the top. The more layers there are, the slower the lower ones learn, until they barely learn anything. The pre-LN signal is {pre}× and its gradient {preG}×; both are in the normal range.
ch2.say.explode: Gain {g} is above 1: the plain stack enlarges the signal a little at each layer, and after {L} layers it is {plain}× the input. The residual without normalisation is worse, at {res}×. pre-LN is still {pre}×: normalisation pulls the input to each layer back to standard size.
ch2.say.mild: {L} layers, gain {g}: still few layers, so the three wirings do not differ much. The top-layer signal is {plain}× the input for the plain stack, {res}× for the residual without normalisation, and {pre}× for pre-LN. The consequences of chaining only show up with more layers, so drag the layer count up.
:::

::: prose ch3
A Transformer's parameters sit almost entirely in its matrices, roughly 12 × layers × width². For each token read, every parameter takes about 2 operations, and training multiplies that by 3. {#ch3.law .law}

The picture in chapter 1 is enough to count them. In one layer, attention has four d×d matrices (Q, K, V and the output), and the MLP has two d×4d matrices, so 12d² in all. There is also the vocabulary: one row of d numbers per token. Everything else (biases, normalisation coefficients) adds up to less than a thousandth. {#ch3.p1}

N ≈ 12·L·d² + V·d &nbsp;&nbsp; forward ≈ 2N + 4·L·T·d FLOP/token &nbsp;&nbsp; training ≈ 6N FLOP/token {#ch3.eq .eq}

Modern models change two things, and the formulas have to change with them. **Grouped-query attention** (GQA) lets many query heads share a few sets of keys and values (Llama 3 uses 8 sets), which makes the K and V matrices smaller. The **SwiGLU** MLP has three matrices instead of two. The counter below includes all of this, and its results match the published figures exactly: GPT-3 has 174,604,259,328 parameters (the paper's appendix D writes 174.6B), and Llama 3 8B has 8,030,261,248. {#ch3.p2}
:::

::: strings
dg.layer.cap: <strong>Where a layer's parameters sit.</strong> Bar lengths are drawn in proportion to parameter counts (matrices only; the numbers come from the counter on this page). GPT-3 has 4d² for attention against 8d² for the MLP, as in the formula. In Llama 3 70B the K and V are so thin they are almost invisible, and the MLP takes more than 80%.
:::

::: prose ch3-2
### Count parameters and operations from the configuration table {#ch3.model.title}

Choose a model and drag “context length”. The upper bar chart shows where the parameters are; the lower one shows how many floating-point operations reading one token takes. The matrix part is fixed, and the attention part grows with the context. {#ch3.model.how .how}
:::

::: strings
ch3.ctl.model: Model
model.tiny.label: The small model on this page
model.gpt3: GPT-3 175B
model.llama8: Llama 3 8B
model.llama70: Llama 3 70B
model.llama405: Llama 3.1 405B
ch3.model.aria: Bar charts: parameters split into embeddings, attention and MLP, and operations per token split into matrices and attention
ch3.leg.embed: Embeddings (vocabulary)
ch3.leg.attn: Attention matrices
ch3.leg.mlp: MLP matrices
ch3.leg.ctx: Part of attention that grows with context
ch3.ctl.T: Context length
ch3.read.N: Total parameters
ch3.read.layer: Parameters per layer
ch3.read.F: Forward operations to read one token
ch3.read.share: Of which, the attention part that looks back over earlier tokens
:::

::: prose ch3-3
The default is Llama 3 70B, with 70,553,706,496 parameters. In a context of 8,192 tokens, reading one token takes about 160 GFLOP forward (160 billion floating-point operations), of which attention over earlier tokens is 13.4%. Stretch the context to 131,072 and that attention share rises to 71.2%. In training, every token is also back-propagated, computing gradients with respect to both activations and weights, which costs about twice the forward pass, so training one token ≈ 6N FLOP. This **6N** is used in the next two chapters. {#ch3.p3}

A word about names such as “175B” and “70B”: these are approximate totals. **Mixture-of-experts** models (chapter 10) report two numbers, the total parameters and the “active parameters” that each token actually uses. For example, DeepSeek-V3 has 671 billion and 37 billion. The active count is the one used for training and inference compute. {#ch3.p4}

The formulas count each multiply-add as 2 FLOP. They leave out the small operations of softmax, normalisation and activations (usually under 1%), and they do not subtract the half of the attention work that the causal mask saves. For Llama's vocabulary I use the released 128,256 tokens (the paper's text says about 128,000). {#ch3.limit .take}
:::

::: strings
ch3.cv.params: Parameters
ch3.cv.flops: Forward operations per token
ch3.say.tiny: The small model has {L} layers and width {d}, with {N} parameters, and its embedding and output layers account for {embPct}% of them. The smaller the model, the more the vocabulary tables stand out. Its context is fixed at 24, and reading one token takes about {F} operations.
ch3.say.short: {name}: {N} parameters. Reading token number {T} takes about {F} GFLOP, of which the part of attention that looks back over earlier tokens is only {share}%. At short context, nearly all the compute goes into matrix multiplications, roughly 2 × the parameter count.
ch3.say.long: {name}: at a context of {T}, the attention work that looks back over earlier tokens takes {share}% of the total. Reading one token costs {F} GFLOP, which is {x}× what the matrices alone would cost. Long context is expensive, and this is where the expense comes from (chapter 8 shows that it also uses up memory).
:::

::: prose ch4
Training is repeatedly lowering the cross-entropy. But the decline is not always smooth: a capability often forms suddenly at some moment, and the loss drops steeply with it. {#ch4.law .law}

Cross-entropy, and “push up the probability of the correct answer a little”, were covered in chapter 7 of the previous essay. Large-model training adds three things to that basic move. Each step looks at only a small batch of data (for us, 32 strings of letters). The optimiser is **AdamW**: each parameter keeps its own running average of the gradient and of the squared gradient, takes steps by dividing the first by the square root of the second, and separately decays the weights a little (Loshchilov and Hutter 2019). And the learning rate first **warms up**, then **anneals** along a cosine curve. {#ch4.p1}

m ← 0.9m + 0.1g &nbsp; v ← 0.95v + 0.05g² &nbsp; θ ← θ − η·( m̂/(√v̂ + ε) + 0.1·θ ) {#ch4.eq .eq}

The curve below is the real training record of the small model on this page. The script <code>tools/train.cjs</code> trained it for 3000 steps. Every 50 steps it measured the loss on a fixed set of 128 letter strings, and also recorded each head's “induction score”: at second-pass positions, how much attention it puts on the position right after the last appearance of the current letter. {#ch4.p2}
:::

::: strings
dg.loop.cap: <strong>One training step, repeated thousands of times.</strong> The small model on this page uses batches of {trainB} strings of letters, and takes {trainN} steps in all. Each point in the chart below was measured after this loop had turned a certain number of times. Schematic.
:::

::: prose ch4-2
### The small model's training record {#ch4.model.title}

Drag “training to step”, or press Play. Upper chart: total loss, the loss at second-pass positions, and the loss at first-pass positions. Lower charts: at the same moment, the attention of head 0.1 and head 1.1 on the <code>tokens…</code> string (each row is one position looking at every earlier position). {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: Line chart of training steps against three loss curves, including the loss of blind guessing and the theoretical floor
ch4.leg.all: Total loss
ch4.leg.rep: Positions from the second pass on
ch4.leg.new: First-pass positions
ch4.leg.floor: Theoretical floor (first-pass letters cannot be guessed)
ch4.leg.guess: Uniform blind guessing: ln 26
ch4.model.aria2: Two triangular heatmaps: the attention patterns of head 0.1 and head 1.1 on the example string
ch4.ctl.step: Training to step
ch4.btn.play: Play
ch4.read.loss: Total loss
ch4.read.ppl: Perplexity e^loss
ch4.read.acc: Share guessed correctly on the second pass
ch4.read.ind: Induction score of head 1.1
:::

::: prose ch4-3
In the first 200 steps the loss slowly falls from 3.76 to 2.84, and the model learns only crude statistics. Between steps 250 and 350, the second-pass guessing accuracy jumps from 45% to 96%, and head 1.1's induction score rises from 0.39 to 0.84: the **induction head** forms in that hundred steps. The lower chart shows what it looks like. Head 0.1's attention leans clearly onto the cell one step to the left of the diagonal (each position looks at the previous position: on average 43% of its attention lands there, while the other three heads have only 4% to 13%). Head 1.1's attention falls along diagonal lines (looking at the cell after the last appearance). At the end of training the total loss is 0.957, with perplexity 2.6. Olsson et al. (2022) saw the same phenomenon in the language models of every size that they trained, provided the model had more than one layer: when an induction head forms, a small step appears in the loss curve. {#ch4.p3}

The green dashed line is the inherent uncertainty of this data, which I calculated exactly from the rule that generates it: 0.926 nats. The first-pass letters are drawn at random, so no model, however large or long it is trained, can go below it. Real language has a line like this too (the E in the formula in the next chapter), but nobody can calculate it exactly. {#ch4.p4}

This is one task, one random seed and one training run. Other seeds would jump at different moments, and a learning rate that is too large or too small may not jump at all. Part of the “sudden emergence” of abilities in large models comes from how they are measured. If you score only right or wrong and not probabilities, smooth progress can look like a jump (Schaeffer et al. 2023). This point is disputed. {#ch4.limit .take}
:::

::: strings
ch4.btn.pause: Pause
ch4.cv.x: Training step →
ch4.cv.y: Loss (nats)
ch4.cv.h01: Head 0.1
ch4.cv.h11: Head 1.1
ch4.say.plateau: Step {s}: total loss {loss}, and the second pass is guessed correctly only {acc}% of the time. The loss is falling, but the model has mostly learned coarse regularities, such as “the next letter is probably one that appeared in this string”, and has not yet learned to look back. Head 1.1's induction score is {ind}, about the same as looking around at random on average.
ch4.say.start: Step {s}: training has not started. Total loss {loss}, higher than the ln 26 ≈ {guess} of uniform blind guessing: a randomly initialised model does not guess uniformly, but tilts toward a few letters at random. Only {acc}% of second-pass letters are guessed correctly.
ch4.say.jump: Step {s}: the jump is under way. Second-pass guesses are correct {acc}% of the time, head 1.1's induction score has risen to {ind}, and head 0.1 starts to focus on the previous position. The two heads only help when they work together, so the capability appears all at once.
ch4.say.late: Step {s}: the induction head has formed, and second-pass guesses are correct {acc}% of the time, but not yet with enough confidence (the second-pass loss is {rep} nats). Total loss {loss}, {gap} short of the theoretical floor of {floor}; part of that gap is still in the second pass.
ch4.say.done: Step {s}: second-pass guesses are correct {acc}% of the time, and the second-pass loss is only {rep} nats. Total loss {loss}, {gap} short of the theoretical floor of {floor}. The rest of the gap is all in the first pass, where the model is not yet an optimal gambler.
:::

::: prose ch5
Over the range that has been measured, loss falls as a power law in parameters and in data. For a given compute budget there is one split between “how big a model” and “how much text to read” that gives the lowest loss. {#ch5.law .law}

Chapter 3 said that training one token takes 6N operations, so the total compute is C ≈ 6ND. The C that a given sum of money buys is fixed: make the model bigger and it can read less text; make it smaller and it can read more. Which is better? In 2020, Kaplan et al. at OpenAI ran many training experiments and found clean power laws linking loss to N, D and C, and they recommended putting most of the new compute into bigger models. In 2022, Hoffmann et al. at DeepMind (the “Chinchilla” paper) ran experiments over a wider range and fitted this formula: {#ch5.p1}

L(N, D) = E + A / N<sup>α</sup> + B / D<sup>β</sup> &nbsp;&nbsp; subject to C = 6ND {#ch5.eq .eq}

E is the inherent uncertainty of the data itself, the green line in chapter 4. The second term is the cost of a model that is too small, and the third is the cost of too little data. Minimising with C fixed can be solved directly: the optimal N grows as C to the power β/(α+β). Chinchilla's conclusion is that parameters and data should grow in roughly the same proportion, with about 20 tokens for each parameter. By that measure GPT-3 is too large and reads too little. {#ch5.p2}
:::

::: prose ch5-2
### Fix a compute budget and choose the model size {#ch5.model.title}

“Compute” sets a budget. The blue line is the loss each model size can reach with that budget; the grey dashed lines are 10× and 1/10 of the budget. Drag “model size” to find the gold dot: the bigger the model, the fewer tokens it can read. You can switch between two sets of fitted parameters. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: Curve chart: at a fixed compute budget, loss against the number of model parameters, marking the lowest point and the chosen model size
ch5.leg.curve: Loss at this compute
ch5.leg.other: 10× and 1/10 compute
ch5.leg.opt: Optimal split
ch5.leg.you: Your chosen model
ch5.ctl.C: Compute
ch5.ctl.N: Model size
ch5.ctl.fit: Fitted parameters
ch5.fit.epoch: Besiroglu et al. 2024 re-fit
ch5.fit.hoffmann: Hoffmann et al. 2022, as published
ch5.btn.gpt3: Set model size to the optimum
ch5.read.Nopt: Optimal parameters
ch5.read.Dopt: Optimal training tokens
ch5.read.ratio: Tokens per parameter at the optimum
ch5.read.gap: Extra loss of your model over the optimum
:::

::: prose ch5-3
The default budget is 3.16×10²³ FLOP, close to GPT-3's training compute (3.14×10²³). The gold dot is 177.8 billion parameters reading 296 billion tokens, close to GPT-3's own choice (174.6 billion parameters and 300 billion tokens). With the re-fitted parameters, the optimum for this compute is 53.1 billion parameters reading 992 billion tokens, 18.7 tokens per parameter; splitting the way GPT-3 did leaves the loss 0.017 higher. Put the other way: under the optimal split, only 61% of GPT-3's compute is needed to reach its loss. {#ch5.p3}

There is a published dispute here worth knowing about. Working out the optimum directly from the parameters given in the body of the Hoffmann et al. paper (with the exponents rounded to 0.34 and 0.28) gives about 87 tokens per parameter at this budget, and the number rises as the budget grows. That does not match the paper's own “about 20” (switch to “Hoffmann et al. 2022, as published” to see it). In 2024, Besiroglu et al. at Epoch AI re-extracted the data points from the paper's figures and re-fitted them. They showed that the parameters reported in the paper are inconsistent with its own conclusion (using the paper's unrounded parameters they get about 70, without stating a budget; that number also changes with the budget). The new parameters give about 20 tokens per parameter, in line with Chinchilla's other two methods. This page uses the re-fitted parameters by default. Note also that **nobody trains a small model to this optimum**. Llama 3 8B read about 15 trillion tokens, 1,875 per parameter, nearly a hundred times the optimal split for this compute (the model is about ten times smaller and the data about ten times bigger), and its loss is only 0.054 above the optimum. In exchange, it is a model that is much cheaper to use every time afterwards. {#ch5.p4}

These fits come from experiments run before 2022, on a single dataset, with at most a few hundred billion parameters. The loss values mean something only on that dataset and cannot be used to compare models from different companies. They describe how well the next token is predicted; they do not directly say whether a model has a given ability. Extrapolating above 10²⁶ FLOP, to reused data, and to synthetic data and reinforcement learning goes beyond what was measured. {#ch5.limit .take}
:::

::: strings
ch5.cv.x: Parameters N →
ch5.cv.y: Loss
ch5.say.near: {N} parameters reading {D} tokens, {r} tokens per parameter, and the loss is only {gap} above the optimum. Near the lowest point the curve is very flat, so a little bigger or a little smaller makes little difference.
ch5.say.big: {N} parameters can read only {D} tokens ({r} per parameter), and the loss is {gap} above the optimum: the model is too big and reads too little. The same compute spent on {Nopt} parameters reading {Dopt} tokens would do better.
ch5.say.small: {N} parameters reading {D} tokens ({r} per parameter), and the loss is {gap} above the optimum: the model is too small to hold the extra data it reads. But a small model makes every later answer cheaper (chapter 9), so in practice people often choose this on purpose.
:::

::: prose ch6
The bill for training starts with one multiplication: 6 × parameters × tokens = total operations. Divide by the operations each GPU actually completes per second to get GPU-hours, then multiply GPU-hours by power and by the unit price. {#ch6.law .law}

Chip makers publish peak speeds. An H100 doing BF16 matrix multiplication peaks at about 989 trillion operations per second. (Its spec sheet gives 1,979; that figure is for “sparse” arithmetic, and a footnote says the dense figure is half of it.) In real training, part of the time goes to waiting for data to arrive from memory or from other GPUs, so only part of the peak is used. This ratio is called **model FLOP utilisation** (MFU). Meta reported an MFU between 38% and 43% for training Llama 3 405B. {#ch6.p1}

C = 6·N·D &nbsp;&nbsp; GPU-hours = C ÷ (peak × MFU × 3600) &nbsp;&nbsp; days = GPU-hours ÷ GPUs ÷ 24 &nbsp;&nbsp; energy = GPU-hours × power per GPU &nbsp;&nbsp; money = GPU-hours × price {#ch6.eq .eq}
:::

::: prose ch6-2
### Draw up the bill for one training run {#ch6.model.title}

Pick a training run (“optimum of chapter 5” takes the current compute and optimal split from chapter 5), pick a chip, then adjust the utilisation, the number of GPUs, the unit price and the power per GPU. The scale below places this run's total operations among real training runs; the two dashed lines are the thresholds of two laws (chapter 12). {#ch6.model.how .how}
:::

::: strings
ch6.ctl.run: Which run
model.dsv3: DeepSeek-V3
model.tiny: the small model on this page
ch6.run.ch5: Optimum from chapter 5
ch6.ctl.hw: Chip
hw.a100: A100
hw.h100: H100
hw.gb200: GB200-class
ch6.model.aria: Log-scale bar: the total operations of this run, with the positions of several past training runs and two regulatory thresholds
ch6.ctl.mfu: Utilisation (MFU)
ch6.ctl.gpus: Number of GPUs
ch6.ctl.price: Price per GPU-hour
ch6.ctl.watt: Power per GPU
ch6.read.F: Total operations
ch6.read.H: GPU-hours
ch6.read.D: Wall-clock time
ch6.read.E: Electricity (GPUs only)
ch6.read.M: Compute cost at the unit price
:::

::: prose ch6-3
The default is Llama 3.1 405B: 6 × 405 billion × 15.6 trillion tokens = 3.79×10²⁵ FLOP, matching the 3.8×10²⁵ that Meta published. At 41% utilisation this is 25.96 million H100 GPU-hours, and on 16,384 GPUs it takes 66 days. The GPUs alone draw 18,000 MWh (700 W each), and at $3 per GPU-hour that comes to about $78 million. Meta's published actual figure is 30.84 million GPU-hours (39.3 million GPU-hours across the three sizes together). {#ch6.p2}

The most uncertain part of this bill is the unit price, and it keeps changing. The public quotes I saw on each provider's page on 18 November 2026: Lambda, $4.59 per H100 per hour on demand (the page gives no date); Together AI, $3.99 on demand and $3.45 reserved for 31 to 90 days (the page says these are October 2026 prices); and Silicon Data's H100 rental index, compiled from rentals at newer cloud providers and on marketplaces, about $3.07 (the page gives no date). The price slider on this page defaults to $3, which is that index rounded, and is lower than both on-demand list prices above. Contracts of more than a year are usually cheaper, but Lambda's page shows no reserved price and Together AI's says only “contact sales” beyond 90 days. I found no first-hand contract price that I could check, so I give no figure here. The “cost” of training a frontier model also includes failed experiments, data, staff and building the data centre, all of which go far beyond this bill. The $5.576 million that DeepSeek published is only the final training run, priced at $2 per GPU-hour. {#ch6.p3}

Power counts only the GPUs themselves (for A100 and H100, the maximum power on the spec sheet; for GB200-class, the maximum power of the whole DGX B200 system divided by 8, including the host), and leaves out cooling and power-delivery losses. A data centre usually multiplies this by another 1.1 to 1.5. The GB200-class peak comes from the whole GB200 NVL72 rack spec divided by 72. Real training utilisation fluctuates over time. {#ch6.limit .take}
:::

::: strings
ch6.cv.eu: EU 10²⁵
ch6.cv.ca: California 10²⁶
ch6.cv.you: This run
ch6.say.llama405: At {mfu}% utilisation, {N} parameters reading {D} tokens takes {H} H100 GPU-hours. Meta says the actual 405B run used 30.84 million GPU-hours. Meta gives no breakdown of the difference, which may come from failure restarts, evaluations, debugging and post-training steps; it reports 419 unexpected interruptions over 54 days.
ch6.say.llama405over: At {mfu}% utilisation, {N} parameters reading {D} tokens takes {H} H100 GPU-hours, more than the 30.84 million GPU-hours Meta reports. Meta reports a utilisation between 38% and 43%, and this setting puts it too low.
ch6.say.llama405hw: With the chip set to {hw}: at {mfu}% utilisation, {N} parameters reading {D} tokens takes {H} GPU-hours, which takes {days} on {gpus}. Meta actually used H100s, and its published figure is 30.84 million GPU-hours.
ch6.say.dsv3: DeepSeek-V3 is a mixture-of-experts model. Counting the 37 billion parameters activated per token, this run took about {F} FLOP and {H} GPU-hours. DeepSeek reports that it actually used 2.788 million H800 GPU-hours (the H800's BF16 peak is the same as the H100's). They trained in 8-bit floating point, so the utilisation here cannot be compared directly with theirs.
ch6.say.gpt3: GPT-3: {N} parameters reading {D} tokens, about {F} FLOP, matching the 3.14×10²³ in appendix D of the paper. Today, on {gpus} ({hw}), it would finish in {days}.
ch6.say.ch5: The current optimal split from chapter 5: {N} parameters reading {D} tokens, {F} FLOP. On {gpus} it takes {days}, and the compute bill is about {M}.
ch6.say.slow: At the current settings this takes {days}: either there are too few GPUs, or the run is too big. Real frontier training usually takes weeks to months, relying on thousands of GPUs running at once.
:::

::: prose ch7
Pretraining produces a continuation machine. Making it follow instructions and behave takes a few cheaper steps after that. And judging whether it has really improved is harder than doing those steps. {#ch7.law .law}

A pretrained model only continues text. Ask it “What is the capital of France?” and it may go on to write three more geography questions. **Instruction tuning** (SFT) keeps training on tens of thousands to hundreds of thousands of “instruction → good answer” examples (Ouyang et al. 2022 used about 13,000), teaching it the format of an answer. Then comes **reinforcement learning from human feedback** (RLHF, Ouyang et al. 2022): people compare two answers and say which is better, a scoring model is trained on those comparisons, and reinforcement learning pushes the language model toward high scores. Later came DPO, which needs no separate scoring model (Rafailov et al. 2023), and reinforcement learning that uses the outcome itself as the reward on tasks where right and wrong can be checked automatically, such as maths problems and code (DeepSeek-R1 and others, 2025). The latter is where “reasoning models” come from. {#ch7.p1}

These steps usually need far less compute than pretraining, so many people do only this part: take someone else's open-weight model and fine-tune it on their own data. Tuning all the parameters means storing gradients and optimiser state for each one, which takes several times as much memory as inference. **LoRA** (Hu et al. 2021) takes another approach: the original matrix W is frozen, a small matrix B·A is added alongside it (d×r times r×d, with r very small), and only these two small matrices are trained. {#ch7.p2}
:::

::: strings
dg.lora.cap: <strong>LoRA sits beside one matrix.</strong> The grey W does not move; only the gold A and B are trained. The sizes are taken from a Q matrix of GPT-3 at rank 4. The squares are not to scale (to scale, A and B would be too thin to draw).
:::

::: prose ch7-2
### How much LoRA saves {#ch7.lora.title}

Choose a model, choose which matrices get LoRA, and drag the rank r. The memory in the readout counts only the weights and optimiser state, not the activations. {#ch7.lora.how .how}
:::

::: strings
ch7.ctl.model: Model
ch7.ctl.targets: Applied to
ch7.t.qv: Q and V
ch7.t.attn: All attention matrices
ch7.t.all: Attention + MLP
ch7.ctl.r: Rank r
ch7.read.train: Parameters to train
ch7.read.ratio: Share of all parameters
ch7.read.full: Memory for full fine-tuning
ch7.read.lora: Memory for LoRA
:::

::: prose ch7-3
Hu et al.'s abstract says that for GPT-3 175B, LoRA cuts the parameters to train by a factor of ten thousand and the memory by a factor of three. The default setting (GPT-3, applied to Q and V, r = 4) gives 18,874,368 parameters, 1/9,251 of the total, which matches the “ten thousand times”. Our memory estimate is 8× (2.79 TB against 350 GB), more than the paper's 3×, because we do not count activations or the other overheads of the paper's actual implementation. {#ch7.p3}

Next, evaluation. A model's launch page always has a table: one benchmark, the maker's own model 86.4, a rival 85.1. What does a gap of just over one point mean? A benchmark is a finite exam, so the score itself has sampling error; the exam may contain wrong questions; and the questions may have leaked into the training data (**contamination**). The model below puts all three in and lets two models sit the same kind of exam many times. {#ch7.p4}
:::

::: prose ch7-4
### Is a one-point gap believable? {#ch7.bench.title}

Model A's true level is 80%, and model B is lower by “the true gap”. Adjust the number of questions, the share of questions B has memorised, and the rate of wrong answers in the answer key. “Resample” has both models take the exam 400 more times (each time with a new paper of the same kind), and shows how their scores are spread. {#ch7.bench.how .how}
:::

::: strings
ch7.bench.aria: Two histograms: the distribution of scores for model A and model B across repeated resamples of the exam
ch7.leg.a: Model A (stronger, did not memorise the questions)
ch7.leg.b: Model B
ch7.ctl.n: Number of questions
ch7.ctl.gap: True gap (percentage points)
ch7.ctl.c: Questions B has memorised
ch7.ctl.err: Error rate in the answer key
ch7.btn.redraw: Resample 400 times
ch7.read.ci: 95% margin of error for a single score
ch7.read.rev: Share of runs in which B's score beats A's
ch7.read.meas: Average measured score A / B
ch7.read.ceil: Ceiling for a perfect score (lowered by wrong answers)
:::

::: prose ch7-5
The default is 500 questions and a true gap of 2 percentage points. A single score carries a 95% margin of error of about ±3.5 points, and the chance that B beats A is about 22%. MMLU has 14,042 questions, so its error is much smaller. But Gema et al. (2024) estimate that 6.49% of its questions are themselves wrong, and 57% of the virology questions they checked are wrong. So once scores reach the nineties they no longer tell models apart; this is called **saturation**. New and harder exams keep appearing as a result. Chapter 12 shows the newest of them, where even the top score carries an error of ±1.94. {#ch7.p5}

The simulation treats each question as independent and of equal difficulty. Real exams mix question difficulties, and two models' right and wrong answers on the same question are correlated, so the real error differs from what is shown here. Contamination is hard to detect in practice; here it is assumed that any question B has memorised is answered with the standard answer. The LoRA memory counts only the weights and optimiser state. {#ch7.limit .take}
:::

::: strings
ch7.say: Rank {r}: only {train} parameters are trained, which is {ratio} of the total. Memory falls from {full} to {lora}, about {x}×. The saving comes mainly from optimiser state; the frozen original model still has to be loaded in full.
ch7.meas: {a}% / {b}%
ch7.cv.x: Measured score →
ch7.say.noise: With {n} questions, a single score carries ±{ci} percentage points of error. The true gap is {gap} points, yet B still scores higher than A in {rev}% of runs (simulated {sim}%). The gap is much smaller than the error, so the ranking is close to a coin toss.
ch7.say.shaky: With {n} questions, a single score carries ±{ci} percentage points of error. The true gap is {gap} points, and B still scores higher than A in {rev}% of runs (simulated {sim}%). Most of the time the ranking is right, but one sitting is not enough to draw a conclusion.
ch7.say.clear: With {n} questions and a true gap of {gap} points, B beats A only {rev}% of the time (simulated {sim}%). When there are enough questions and the gap is large enough, the ranking means something.
ch7.say.contam: B has memorised {c}% of the questions, so its average measured score of {b}% is now above A's {a}%, and B beats A in {rev}% of runs (simulated {sim}%). The high score comes from having seen the answers, not from being better at the work.
ch7.say.zero: The two models have the same true level, so which one scores higher is pure luck: B beats A in {rev}% of runs (simulated {sim}%).
:::

::: prose ch8
When generating, the keys and values of each earlier token are computed once and stored, so each new token costs only one step's worth of computation. The price is that the stored record grows linearly with the context, and it has to sit in the most expensive kind of memory. {#ch8.law .law}

A model writes one token at a time, appending each one and then writing the next. The most naive approach recomputes the whole preceding text every time it writes a token: when writing the 100th token, the first 99 are computed again for the 99th time. But in the chapter 1 calculation, the key K and value V at position j depend only on position j and the ones before it, not on what is written later. Compute them once, store them, and reuse them at each later step. This is the **KV cache**. {#ch8.p1}

Inference therefore splits into two phases. **Prefill**: your prompt is read in all at once, with all positions computed in parallel, which makes full use of the compute. **Decode**: tokens are written one at a time. Each step does a matrix multiplication for only one position, and then lets that position attend over the whole cache. {#ch8.p2}
:::

::: strings
dg.kv.cap: <strong>The same step, two methods.</strong> Each small cell is the key and value of one layer at one position. The number of cells is that of the small model on this page ({kvL} layers, looking at position {kvT}). The amount of computation per cell is not the same, and the real multiply-add counts are in the model below. Schematic.
:::

::: prose ch8-2
### Small model: with and without the cache {#ch8.model.title}

The prompt is the first few letters of the string in the chapter 1 box, and the model keeps writing by picking the most likely letter each time, until it has read all 24 positions (after reading the last position it writes one more letter, so a 6-letter prompt is followed by 19 written letters). Drag the prompt length. The red bar is the number of multiply-adds per letter written without the cache; the blue bar is with the cache. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: Bar chart: multiply-adds needed to generate each letter, with and without the cache
ch8.leg.no: Without cache: recompute all earlier text at each step
ch8.leg.yes: With KV cache: compute only the new position at each step
ch8.ctl.prompt: Prompt length
ch8.read.out: Generated output (same for both methods)
ch8.read.no: Without cache, total multiply-adds
ch8.read.yes: With cache, total multiply-adds (including prefill)
ch8.read.mem: Numbers stored in the cache
:::

::: prose ch8-3
The default prompt is 6 letters. Without the cache the total is 7,569,600 multiply-adds; with the cache it is 648,192, which is exactly the cost of computing all 24 positions in full, a saving of about 11.7×. Without the cache, the work at step t grows with t, so writing n tokens grows in total with n²; with the cache each step adds only a little more attention, so the total grows roughly with n. The cost of the cache is simple to work out: {#ch8.p3}

cache per token = 2 (K and V) × layers × KV heads × dimension per head × bytes per number {#ch8.eq .eq}
:::

::: prose ch8-4
### How big the cache is for large models {#ch8.mem.title}

Choose a model and drag the context length and the number of requests served at once. Untick “grouped-query attention” to see how large the cache becomes if every query head has its own K and V. The cache is counted at 2 bytes per number (BF16). {#ch8.mem.how .how}
:::

::: strings
ch8.ctl.model: Model
ch8.ctl.gqa: Grouped-query attention (GQA, 8 groups)
ch8.mem.aria: Bar chart: memory taken by the model weights and the KV cache, and the memory capacity of a single graphics card
ch8.leg.w: Weights (BF16)
ch8.leg.kv: KV cache
ch8.leg.gpu: 80 GB of one H100
ch8.ctl.ctx: Context length
ch8.ctl.batch: Requests served at once
ch8.read.tok: Cache per token
ch8.read.all: Cache for all requests
ch8.read.w: The weights themselves
ch8.read.gpu: Total: how many 80 GB cards are needed
:::

::: prose ch8-5
Llama 3 70B has 80 layers, 8 groups of KV and 128 dimensions per head. Its cache per token is 2 × 80 × 8 × 128 × 2 bytes = 327,680 bytes, about 0.33 MB. A conversation with a 128K context has a cache of 42.9 GB, more than half an H100; without GQA (64 groups) it would be eight times larger. This explains several things: why long contexts are charged separately; why providers charge very little for cache-hit input (on each provider's price page on 18 November 2026: Anthropic's Claude Fable 5.2 charges 1/40 of its normal input price for a cache hit, DeepSeek-V4-Pro 1/30, and OpenAI's GPT-6 Astra 1/10); and why the papers on models such as DeepSeek-V4 put great effort into compressing the cache. Its documentation says that at a context of one million tokens its cache is only 10% of DeepSeek-V3.2's; this is the company's claim. {#ch8.p4}

The small model generates by “picking the most likely each time”. Real serving usually samples as in chapter 6 of the previous essay, but the logic of the cache is the same. The cache can also be shrunk by quantisation (1 byte per number or less), by paged memory management (vLLM's PagedAttention), by sharing an identical prefix among several requests, and by similar methods. None of these is computed here. {#ch8.limit .take}
:::

::: strings
ch8.cv.x: Letter number generated →
ch8.cv.y: Multiply-adds
ch8.say: Prompt “{p}”: both methods write out “{gen}”. Without the cache the total is {no} multiply-adds; with the cache it is {yes}, a saving of {x}×. The cost is {mem} numbers stored in the cache: one K and one V for each layer and each position.
ch8.say.same: The two methods wrote different output. This should not happen: it means the cache implementation has a bug.
ch8.say.small: {name}, {req} with {T} tokens of context per request: the cache is {kv}, smaller than the weights at {w}. In this case, what limits serving capacity is mainly the weights.
ch8.say.req.one: {n} request
ch8.say.req.many: {n} requests
ch8.say.big: {name}, {req} with {T} tokens of context per request: the cache is {kv}, already more than the weights themselves at {w}. For long-context, large-batch serving, most of the memory goes to remembering the earlier text.
ch8.say.nogqa: Without GQA, {name}'s cache per token is {tok}, which is {x}× the figure with GQA. This is why nearly all large models have switched to GQA.
:::

::: prose ch9
When one person is chatting, each token written requires the chip to read all the weights from memory once, so speed is set by memory bandwidth, not by compute. Grouping many people's requests into a batch, and squeezing each weight into fewer bits, are two answers to the same problem. {#ch9.law .law}

During decoding, each step does a matrix multiplication for only one position: each weight is read from memory and used for just 2 operations. An H100 can read 3.35 TB per second and compute about 989 trillion operations per second. To keep the compute busy it would need about 300 operations for every byte read, while a single request's decoding does only 1 operation per byte read (BF16, 2 bytes per weight). So when one person is chatting, most of the chip's time is spent waiting for memory. This is an old problem in <a href="../../systems/switches-that-compute/">computer architecture</a>, which the long essay <a href="../../systems/why-compute-waits-for-memory/">“Why Compute Waits for Memory”</a> discusses at length. A rough calculation: {#ch9.p1}

step time ≈ max( (weight bytes + batch × cache bytes) ÷ bandwidth , batch × operations per token ÷ effective compute ) &nbsp;&nbsp; tokens/s = batch ÷ step time {#ch9.eq .eq}

This is the **roofline** model (Williams et al. 2009): take whichever of the two terms is slower. The first term, reading the weights once, is shared across a batch of requests, so the larger the batch, the less of that reading each token is charged, and the higher the total throughput, until compute becomes the bottleneck. But each person also waits longer, and each request's own cache cannot be shared. {#ch9.p2}
:::

::: strings
dg.roof.cap: <strong>How the data flows in one decoding step.</strong> The numbers are the defaults of the model below ({roofG} H100s, Llama 3 70B, 16-bit, a batch of {roofB} requests, each with {roofT} tokens), computed by the same formula. The box sizes are not to scale.
:::

::: prose ch9-2
### The roofline of an inference server {#ch9.model.title}

Choose the model, chip and number of bits per weight, then drag the batch size, context length, number of cards and unit price. The blue line is the total tokens per second across all requests; the gold line is the speed each user sees; the red region means the weights plus the cache exceed the memory of these cards. {#ch9.model.how .how}
:::

::: strings
ch9.ctl.model: Model
ch9.ctl.hw: Chip
ch9.ctl.bits: Bits per weight
ch9.model.aria: Log-scale curves: batch size against total throughput and speed per user, marking the region where the memory does not fit
ch9.leg.total: Total tokens/s
ch9.leg.user: Tokens/s per user
ch9.leg.nofit: Does not fit in memory
ch9.ctl.batch: Batch
ch9.ctl.ctx: Context per request
ch9.ctl.gpus: Number of cards
ch9.ctl.price: Price per GPU-hour
ch9.read.user: Speed each user sees
ch9.read.total: Whole-server total
ch9.read.cost: Cost per million output tokens
ch9.read.bound: Bottleneck
:::

::: prose ch9-3
The default is 4 H100s running Llama 3 70B (16-bit), with a context of 8,192 tokens per request and a batch of 32 requests. Each user gets about 59 tokens per second, about 1,889 in total, and at $3 per GPU-hour that is about $1.76 per million tokens. Dropping the batch to 1 makes each user a little faster (93 tokens/s), but the cost rises to about $35.8: four cards reading the weights once serve only one person. Raising the batch to 64, the cache (172 GB) exceeds the weights (141 GB), and beyond that point, adding to the batch makes the cache reads grow with it, which cannot be spread out. Changing from 16 bits to 4 bits raises each user's speed from 59 to 111 tokens per second. {#ch9.p3}

A comparison with real prices: in November 2026, DeepSeek's V4-Pro (1.6 trillion total parameters, 49 billion activated per token) charges $1.98 to $3.96 per million output tokens. OpenAI's GPT-6 Astra charges $50, and Anthropic's Claude Fable 5.2 charges $40. The former is about the same order of magnitude as our rough calculation. The latter is more than an order of magnitude higher. The gap includes larger models, longer reasoning, profit and the recovery of research and development, and from the outside it is impossible to tell how much each contributes. Another way to reduce reading is to squeeze the weights into fewer bits: {#ch9.p4}
:::

::: prose ch9-4
### Quantise the small model to 8, 4 and 2 bits {#ch9.q.title}

Choose a bit width. The page rounds each matrix of the small model to this many bits, with one scale factor per column (normalisation and biases stay unchanged), and then measures again on 150 letter strings. The histogram shows the weights of the layer-2 QKV matrix; the vertical lines are the values allowed at this bit width. {#ch9.q.how .how}
:::

::: strings
ch9.q.aria: Histogram: the distribution of values in one weight matrix, and the discrete values allowed after quantisation
ch9.ctl.qbits: Bits
ch9.read.bytes: Weight size
ch9.read.loss: Loss (original {base})
ch9.read.acc: Share guessed correctly on the second pass
:::

::: prose ch9-5
Quantising to 8 and 4 bits barely affects the small model (at 4 bits the loss goes from 0.985 to 0.991). At 3 bits the second-pass accuracy drops to 96.7%, and at 2 bits only 15.5% remains. For large models the experience is similar: 8 bits is usually almost lossless, while 4 bits needs cleverer methods to keep the quality, such as scale factors per small group and error compensation (for example GPTQ, Frantar et al. 2022). For decoding, 4-bit weights mean reading three-quarters less at each step, so speed rises almost in proportion. Go back to the roofline above and change the bits from 16 to 4 to see it. {#ch9.p5}

The roofline gives an upper bound. It assumes 50% effective use of compute, does not count the time spent on communication between cards, on scheduling and on prefill, and does not cover mixture-of-experts models. Cost counts only the rental of cards, at the GPU-hour price and assuming full load all the time. Quantisation has been measured only on a small task; real models are more easily damaged on long texts, maths and code. {#ch9.limit .take}
:::

::: strings
ch9.cv.x: Batch →
ch9.cv.y: tokens/s
ch9.bound.memory: Memory bandwidth
ch9.bound.compute: Compute
ch9.say.nofit: Does not fit: {w} of weights plus {kv} of cache exceeds the memory of {gpus}. Add cards, reduce the number of bits, shorten the context or reduce the batch.
ch9.say.memory: The bottleneck is memory bandwidth: each step has to read {w} of weights and {kv} of cache. Each user gets {user} tokens per second, the total is {tot}, and the cost is about ${cost} per million tokens. {hint}
ch9.say.compute: The bottleneck is now compute: a batch of {b} spreads the weight reads thin enough. The total is {tot} tokens per second, about ${cost} per million tokens. Adding more to the batch would only make each user slower (now {user}).
ch9.hint.batch: A larger batch can spread out the cost of reading the weights.
ch9.hint.cache: Here the cache reads already exceed the weights, so a larger batch cannot spread them out either. Only shortening the context or compressing the cache will help.
ch9.say.q32: Original 32-bit floating point: {bytes}, loss {loss}, and every second-pass letter guessed correctly.
ch9.say.qok: {bits} bits: the weights shrink from {b32} to {bytes}, the loss goes from {base} to {loss}, and {acc}% of second-pass letters are guessed correctly. Almost no loss.
ch9.say.qhurt: {bits} bits: only {levels} values are left, the loss rises to {loss}, and {acc}% of second-pass letters are guessed correctly. It is starting to break.
ch9.say.qbroken: {bits} bits: each weight can take only one of {levels} values. Loss {loss}, and only {acc}% of second-pass letters are guessed correctly: the induction head has been crushed.
:::

::: prose ch10
Let each token use only a small part of the parameters (mixture of experts), and let a small model guess ahead while a large model checks several tokens at once (speculative decoding). Neither method changes what the model knows; they change only how much each token costs. {#ch10.law .law}

Chapter 3 said that reading one token takes about 2 × the parameter count in operations. **Mixture of experts** (MoE) replaces each layer's MLP with many small MLPs side by side (the experts), plus a “router” that sends each token only to its top k experts by score. The total parameter count is large, so the model can hold more knowledge; the parameters activated for each token are few, so the computation is cheap. DeepSeek-V3 has 671 billion parameters in total and activates 37 billion per token. DeepSeek-V4-Pro has 1.6 trillion and 49 billion. {#ch10.p1}

The difficulty is routing. The router is learned, and it easily plays favourites: a few experts get swamped while the others sit idle. In implementations such as Switch Transformer, each expert handles at most its “capacity” of tokens per batch, and any excess is **dropped** (the token skips this layer through the residual connection). The model below uses exactly this rule. DeepSeek-V3's report says it drops no tokens in either training or inference, by keeping the load balanced. {#ch10.p2}
:::

::: strings
dg.moe.cap: <strong>One token inside a mixture-of-experts layer.</strong> The diagram shows {moeE} experts, choosing {moeK}. DeepSeek-V3 has 256 selectable experts per layer and chooses 8 per token. Schematic.
:::

::: prose ch10-2
### The router assigns 512 tokens to experts {#ch10.moe.title}

Choose the number of experts, and drag how many experts each token picks (k), the capacity factor and the “favouritism”. Press “Start balancing” and the router, in each round, lowers the scores of overloaded experts a little and raises those of idle experts a little (DeepSeek-V3's balancing method, which needs no auxiliary loss). You can watch the load flatten out. {#ch10.moe.how .how}
:::

::: strings
ch10.moe.aria: Bar chart: the number of tokens assigned to each expert, those processed and those dropped, and the capacity line
ch10.leg.kept: Processed
ch10.leg.drop: Dropped for exceeding capacity
ch10.leg.cap: Capacity
ch10.ctl.E: Number of experts
ch10.ctl.k: Experts chosen per token
ch10.ctl.cf: Capacity factor
ch10.ctl.skew: Router favouritism
ch10.btn.balance: Start balancing
ch10.btn.reset: Reset
ch10.read.drop: Dropped assignments
ch10.read.max: Busiest expert / average
ch10.read.aux: Load-balancing loss (1 means perfectly even)
ch10.read.steps: Balancing rounds
:::

::: prose ch10-3
The default is 16 experts, 2 chosen per token, a capacity factor of 1.25 and favouritism 1: the busiest expert gets 5.3× the average, and 45.6% of assignments are dropped. After 200 rounds of balancing, dropping falls to 0 and the balancing loss falls from 2.4 to 1.0. Switch Transformer (Fedus et al. 2022) sends each token to just one expert, and it penalises favouritism by adding a “balancing loss” term to the training loss. DeepSeek-V3 (the method comes from Wang et al. 2024) instead adjusts a selection bias for each expert directly: lower it a little for overloaded experts, raise it a little for idle ones. That way no extra gradient interferes with the main training objective (it also keeps a very small balancing loss within each sequence). This page adjusts by 0.01 per round, larger than the 0.001 used in the paper, so that results show within 200 rounds. {#ch10.p3}

Another method targets the serial nature of decoding. A large model writes one token per step, and most of its time goes to reading weights (chapter 9). If it can check several tokens in one go, one read of the weights can yield several tokens. **Speculative decoding** (Leviathan et al. 2023) lets a much smaller “draft model” quickly write γ tokens first, and the large model checks all of them in one forward pass. It accepts them from the start until the first one it disagrees with, and there it substitutes its own choice. With a particular acceptance rule, the final output distribution is exactly the same as what the large model would have written by itself. It is not an approximation. {#ch10.p4}

tokens produced per large-model forward pass = (1 − α<sup>γ+1</sup>) / (1 − α) &nbsp;&nbsp; speedup = the expression above ÷ (γ·c + 1) {#ch10.eq .eq}
:::

::: strings
dg.spec.cap: <strong>One round of speculative decoding.</strong> In the example the draft wrote {specG} tokens, of which the first {specA} are accepted, so one forward pass of the large model yields {specN} tokens instead of 1. The letters are placeholders; schematic.
:::

::: prose ch10-4
### Which draft length pays off best {#ch10.spec.title}

α is the probability that each draft token is accepted, γ is the draft length, and c is the cost of one step of the draft model relative to the large model. The curve shows the speedup for each γ, and the gold dot is your choice. The readout also shows the average from 20,000 simulated rounds, to compare with the formula. {#ch10.spec.how .how}
:::

::: strings
ch10.spec.aria: Curve chart: draft length against speedup, marking the chosen draft length and the optimum
ch10.ctl.a: Acceptance rate α
ch10.ctl.g: Draft length γ
ch10.ctl.c: Draft cost c
ch10.read.tok: Tokens per forward pass (formula)
ch10.read.sim: Tokens per forward pass (simulated)
ch10.read.speed: Speedup
ch10.read.best: Best draft length
:::

::: prose ch10-5
The default acceptance rate is 0.8, with a draft of 4 tokens and a draft cost of 5%: the large model produces on average 3.36 tokens per forward pass, a speedup of 2.80×. A draft of 8 tokens is best, at 3.09×. The acceptance rate depends on how similar the draft model is to the large model and how easy the text is to guess: it is high for code and stock phrases, and low for creative writing. {#ch10.p5}

A few other common methods are only named here. **Distillation** trains a small model on the full probability distribution that a large model outputs. Hinton et al. (2015) pointed out that these probabilities carry more information than a single standard answer, so the small model can often be trained on much less data; many “small but strong” models come this way. **Retrieval augmentation** (RAG) searches a document library for relevant passages and puts them into the context before answering, so the knowledge does not all have to be stored in the parameters. The cost is a longer context (chapter 8). **Reasoning tokens**: a reasoning model writes a long passage of thinking before giving its answer, and these tokens are also billed at the output price. At GPT-6 Astra's $50 per million output tokens, a question that takes 20,000 tokens of thinking costs $1 for the thinking alone; the same question answered without so much thinking costs only a few cents. {#ch10.p6}

In the routing model, the tokens and the router are randomly generated. The “favouritism” is a fixed bias that I added to imitate an untrained router; it was not measured from a real model. The speculative decoding formula assumes that each draft token is accepted with the same probability, independently of the others. In real text they are correlated. {#ch10.limit .take}
:::

::: strings
ch10.btn.stop: Stop balancing
ch10.cv.x: Expert →
ch10.say.bad: Router favouritism: the busiest expert gets {max}× the average, {drop}% of assignments exceed capacity and are dropped, and the balancing loss is {aux}. A dropped token has wasted this layer.
ch10.say.skew: Router favouritism: the busiest expert gets {max}× the average (balancing loss {aux}), but capacity is large enough that only {drop}% are dropped. The cost is that the busiest expert does that many times more work while the others sit idle.
ch10.say.tight: The load is roughly even (the busiest expert is {max}× the average, balancing loss {aux}), but capacity is set too tightly, and {drop}% of assignments are still dropped. The capacity factor exists to leave headroom for random fluctuations like these.
ch10.say.ok: The load is essentially even: the busiest expert is {max}× the average, {drop}% are dropped, and the balancing loss is {aux}. {steps}
ch10.say.steps: After {n} rounds of adjustment.
ch10.scv.x: Draft length γ →
ch10.scv.y: Speedup
ch10.sp.best: Acceptance rate {a}, {g} draft tokens, draft cost {c}: the large model produces on average {tok} tokens per forward pass (simulated {sim}), and after subtracting the draft cost it is {sp}× faster. This is already the best draft length for these settings.
ch10.sp.short: Acceptance rate {a}, {g} draft tokens, draft cost {c}: the large model produces on average {tok} tokens per forward pass (simulated {sim}), and after subtracting the draft cost it is {sp}× faster. The draft could be a little longer. {next}
ch10.sp.long: Acceptance rate {a}, {g} draft tokens, draft cost {c}: the large model produces on average {tok} tokens per forward pass (simulated {sim}), and after subtracting the draft cost it is {sp}× faster. The draft is too long: most of the later tokens are rejected, so the draft's cost is wasted. {next}
ch10.sp.slower: Acceptance rate {a}, {g} draft tokens, draft cost {c}: the large model produces on average {tok} tokens per forward pass (simulated {sim}), but after subtracting the draft cost the speedup is only {sp}, which is slower than not using it. {next}
ch10.sp.next.opt: The best draft length for these settings is {best}, which is {bsp}× faster.
ch10.sp.next.cap: For these settings the draft keeps getting faster up to {best} tokens ({bsp}×).
ch10.sp.next.none: For these settings, however long the draft, it barely gets faster (the best is only {bsp}×).
:::

::: prose ch11
The most direct way to find out what a part of the model is doing is to remove it and see what breaks. {#ch11.law .law}

The previous ten chapters were about the accounts: how many parameters, how many operations, how much money. But what have these billions of numbers actually learned? That is the question of **interpretability** research. On our small model the question can be partly answered. There are only four attention heads, and they can be removed one at a time (replacing a head's output with zeros, which is **ablation**), then measured again on 150 letter strings. {#ch11.p1}

Following the guesses in chapter 4, head 0.1 looks at the previous position, and head 1.1 is the induction head. If they really form a circuit, removing either one should make the second-pass ability disappear, while removing the other two should do little harm. {#ch11.p2}
:::

::: strings
dg.circuit.cap: <strong>Copying is done by two heads passing the job along.</strong> The blue arrow is head 0.1 in layer 1; the gold arrow is head 1.1 in layer 2. In the model below, removing either one breaks this path. Schematic.
dg.block.aria: Diagram of one layer of the small model. The residual stream runs from top to bottom. The attention and MLP branches each normalise first, compute, and then add their results back into the stream. The other half shows six steps inside one attention head.
dg.block.t1: The whole model: same layer ×{L}
dg.block.emb: Token embed {V}×{d} + position embed {T}×{d}
dg.block.stream: Residual: {d} per position
dg.block.attn: Attention: {H} heads
dg.block.mlp: MLP: {d} → {F} → {d}
dg.block.un: LN → multiply by {d}×{V} matrix → softmax
dg.block.out: {V} letter probs
dg.block.t2: Inside one head
dg.block.hin: {d} normalised numbers; each head gets Q, K, V of {dh}
dg.block.q: Query Q
dg.block.k: Key K
dg.block.v: Value V
dg.block.score: Score = Q·K ÷ √{dh}, later positions masked
dg.block.soft: Softmax weights over earlier positions
dg.block.mix: Weighted sum of earlier V
dg.block.back: {H} heads → {d} numbers, ×{d}×{d} matrix, added
dg.depth.aria: Diagram of three ways of wiring a deep network. In a plain stack, each layer replaces the whole signal. In a residual wiring, each layer adds one share onto the main line. In a residual wiring with normalisation first, the branch normalises its input before computing.
dg.depth.plain: Plain: each layer replaces signal with W·ReLU(x)
dg.depth.res: Residual: adds W·ReLU(x) to the main line
dg.depth.preln: Residual + LN first: normalise, compute, add
dg.layer.aria: Proportional bar chart: how the parameters of one layer of GPT-3 and of Llama 3 70B are split between the attention matrices Q, K, V and O and the MLP matrices.
dg.layer.gpt3: One GPT-3 layer: Q, K, V and O each d×d, two MLP matrices of d×4d. Attention {a}%, MLP {m}%
dg.layer.llama70: Llama 3 70B layer: K, V shared in groups (1/8); MLP has 3 matrices. Attention {a}%, MLP {m}%
dg.layer.legA: Attention Q, K, V, O
dg.layer.legM: MLP matrices
dg.loop.aria: Diagram: the five steps of the training loop. Take a small batch of data, run the forward pass, compute the loss, backpropagate to get gradients, update the parameters with AdamW, then go back to the first step.
dg.loop.s1: Batch: {b} letter strings
dg.loop.s2: Forward: letter probabilities
dg.loop.s3: Loss: cross-entropy of correct letter
dg.loop.s4: Backprop: gradients
dg.loop.s5: AdamW: small step downhill
dg.loop.rep: Back to step 1, {n} times
dg.lora.aria: Diagram: LoRA. The input travels two paths at once: one through the frozen large matrix W, and one through two very small trainable matrices A and B. The results of the two paths are added.
dg.lora.x: Input x
dg.lora.w: W: frozen
dg.lora.wsize: {d}×{d}, {w} numbers
dg.lora.ab: Trained: {ab} numbers
dg.lora.a: A: {r}×{d}
dg.lora.b: B: {d}×{r}
dg.lora.out: W·x + B·A·x
dg.kv.aria: Diagram: the computation for the small model writing its 13th letter. Without the cache, all 13 earlier positions in both layers are recomputed. With the cache, the keys and values of the first 12 positions are already stored, and only the newest position is computed.
dg.kv.no.t: No cache: all {n} earlier positions recomputed
dg.kv.no.s: Computes {c} cells
dg.kv.yes.t: KV cache: earlier K, V already stored
dg.kv.yes.s: Computes {c} cells (gold), reads {r} cached (blue)
dg.kv.layer: Layer {l}
dg.roof.aria: Diagram: one decoding step. The weights and KV cache in memory are read through a channel of limited bandwidth to the arithmetic units. Reading everything once takes longer than computing once, so the bottleneck is the reading.
dg.roof.mem: Memory ({g} H100s)
dg.roof.w: Weights {w}
dg.roof.kv: KV cache for {b} requests {kv}
dg.roof.pipe: Bandwidth: {bw} read/s max
dg.roof.tm: Read all once: {tm} ms
dg.roof.cpu: Compute
dg.roof.cpu2: {fl} operations/s ({g} cards, each at {e}% of peak)
dg.roof.tc: Compute this step: {tc} ms
dg.roof.note: Here reading is the longer time: compute waits for data.
dg.moe.aria: Diagram: mixture of experts. The vector of one token first goes to a router, which scores eight experts and sends the token only to the two highest-scoring ones. The outputs of those two experts are added and returned to the residual stream.
dg.moe.tok: Vector for one token
dg.moe.router: Router: scores each of {E} experts
dg.moe.sum: Top {k} experts; weighted sum added back
dg.moe.idle: Other experts: not read
dg.spec.aria: Diagram: one round of speculative decoding. The draft model writes four tokens in a row. The large model checks them all in one forward pass, accepts the first two and disagrees at the third. This round produces three tokens: the two accepted ones, plus one the large model writes itself.
dg.spec.r1: ① Draft model writes {g} tokens
dg.spec.r2: ② One pass checks all: accept up to first disagreement
dg.spec.r3: ③ Produces {n}: {a} accepted, plus 1 the large model writes
dg.circuit.aria: Diagram: the two steps of the copying circuit. In the letter string t o k e n s t, head 0.1 in layer 1 makes the letter o record that the letter before it is t. Head 1.1 in layer 2 starts from the final t, finds the position whose previous letter is t, which is o, and copies o over.
dg.circuit.s1: ① Layer 1, head 0.1: o records that t comes before it
dg.circuit.s2: ② Layer 2, head 1.1: reads t, finds o (after a t)
dg.circuit.s3: ③ Copy o forward: next letter guessed o
:::

::: prose ch11-2
### Choose which heads to remove {#ch11.model.title}

Tick the heads to remove (you can choose more than one). The picture below shows the attention of the chosen heads on the letter string from chapter 1: each row is a position, looking left at every earlier position; the brighter the cell, the more attention. {#ch11.model.how .how}
:::

::: strings
head.00: Head 0.0
head.01: Head 0.1
head.10: Head 1.0
head.11: Head 1.1
ch11.model.aria: Triangular heatmap: the attention patterns of the selected heads on the example letter string
ch11.ctl.show: Which head to show
ch11.read.acc: Share guessed correctly on the second pass
ch11.read.rep: Second-pass loss
ch11.read.new: First-pass loss
ch11.read.score: This head's previous-position score / induction score
:::

::: prose ch11-3
The result is clean. Removing head 1.1 drops second-pass accuracy from 100% to 0.6%; removing head 0.1 drops it to 16.6%; removing head 0.0 or 1.0 leaves the second pass fully correct. So this model's copying is a two-step circuit. Head 0.1 in layer 1 writes “who is before me” into each position's residual stream. Head 1.1 in layer 2 compares the current letter with that information to find the position whose previous letter is the current letter, and copies over the letter at that position. This is exactly the induction head that Olsson et al. (2022) describe: it needs two layers, and a one-layer model cannot do it. {#ch11.p3}

Large models are much harder. One reason is called **superposition** (Elhage et al. 2022): a model has to represent far more concepts than it has dimensions, so it packs many concepts into the same set of directions, and one neuron responds to several unrelated things at once. The researchers' response is the **sparse autoencoder** (SAE): beside one layer of the model, train a wider network that is required to rebuild that layer's activations using as few “features” as possible, in the hope that each feature corresponds to a concept a person can understand. In 2024 three labs published results on large models. Anthropic trained three such autoencoders on a production model (Claude 3 Sonnet), the largest with about 34 million features (Templeton et al., May 2024). OpenAI trained an autoencoder with 16 million features on GPT-4 activations (Gao et al., June 2024). Google DeepMind released a full set of autoencoders trained on every layer of the Gemma 2 2B and 9B models (Gemma Scope, Lieberum et al., August 2024). Templeton et al. report that some features correspond to clear concepts, and that amplifying one of them changes the model's behaviour. {#ch11.p4}

This is still a research frontier, and it is disputed. There is no standard answer to whether features are split correctly. Some studies find that using SAE features for concrete tasks does not always beat simple baselines; Google DeepMind's interpretability team reported such a result in March 2025 and lowered its priority on this direction for that reason. And nobody knows at present how many circuits a frontier model has, or whether they can all be checked one by one. {#ch11.p5}

“Replacing with zero” is only one ablation method; replacing with the average, or with values from other inputs, can sometimes lead to different conclusions. Our task was designed to have one clean circuit. In real models a capability is often spread over many components, so when one is removed, others partly take over. {#ch11.limit .take}
:::

::: strings
ch11.score: {p} / {i}
ch11.join: ", "
ch11.say.none: No head removed: second-pass guesses are correct {acc}% of the time, and the second-pass loss is {rep} nats.
ch11.say.harmless: With {heads} removed, second-pass guesses are still correct {acc}% of the time, and the first-pass loss goes from {new0} to {new}. These heads are not on the copying circuit.
ch11.say.prev: With {heads} removed, only {acc}% of second-pass guesses are correct. Head 0.1 writes “which letter came before me” into each position; without it, head 1.1 cannot find the cell just after the earlier appearance.
ch11.say.ind: With {heads} removed, only {acc}% of second-pass guesses are correct (blind guessing gives {chance}%). Copying depends almost entirely on head 1.1.
ch11.say.both: With {heads} removed, only {acc}% of second-pass guesses are correct (blind guessing gives {chance}%). Both heads of the copying circuit are gone.
:::

::: prose ch12
The most important frontier numbers (parameter count, training data size and training compute) are mostly no longer published by the big companies, so what is seen from outside is mostly estimates. What can be checked is prices, context length, the configurations of open-weight models, and public exams. {#ch12.law .law}

The chart below applies the units of the earlier chapters to real training runs: each dot is the total operations of one training run (C in chapter 6). Solid dots are numbers the developer published itself. Hollow circles are calculated as 6ND from the parameter and data counts the developer published. Dashed circles are estimates that Epoch AI infers from indirect evidence such as chip counts and project durations (Epoch states its own confidence levels). {#ch12.p1}
:::

::: prose ch12-2
### Training compute, by year {#ch12.model.title}

Switch which points are shown, and drag “pick a point” to see what it is and where its number comes from. The “growth per year” in the readout is a log-linear fit to the points currently shown. {#ch12.model.how .how}
:::

::: strings
ch12.model.aria: Scatter plot: the total operations of each training run against release date, with a logarithmic vertical axis and two regulatory thresholds marked
ch12.leg.disclosed: Published by the developer
ch12.leg.derived: Calculated as 6ND from published N and D
ch12.leg.estimate: Epoch AI estimate
ch12.leg.law: Regulatory thresholds
ch12.ctl.set: Show
ch12.set.all: All
ch12.set.records: Record-setters only
ch12.set.known: Only those not relying on estimates
ch12.ctl.pick: Pick a point
ch12.read.name: Model
ch12.read.flop: Training compute
ch12.read.kind: Where this number comes from
ch12.read.trend: Fitted growth per year
:::

::: prose ch12-3
Fitting the record-setting points, the largest training compute grows about 4.4× per year. Looking only at the points that can be checked, the fit gives only about 2.0× per year, because the largest training runs since 2024 have published no figures, and the checkable points that remain are mostly models deliberately built to be cheap. Each fact below is labelled by its category: <span class="tag h">established</span> means mathematically or physically necessary; <span class="tag m">disclosed/demonstrated</span> means someone publicly released it at a given time, and it can be checked; <span class="tag l">estimated/claimed</span> means a third party's calculation or a claim by an interested party. {#ch12.p2}

### A few frontier numbers (as of November 2026) {#ch12.h.facts .sr-h}

{.facts}
- <span class="tag h">Established</span>**Accounts that do not depend on the company.** Training costs about 6N operations per token. Decoding reads all the activated weights once for each token written. The cache grows linearly with the context. These are the arithmetic of chapters 3, 8 and 9, and they hold whichever company's model it is. So if you know a model's active parameters, number of layers and KV configuration, you can work out for yourself its operations per token, the minimum memory it needs, and the upper limit on single-user decoding speed. {#ch12.f.phys}
- <span class="tag l">Estimated</span>**Largest training runs.** In Epoch AI's database (downloaded 18 November 2026), the largest estimated compute belongs to GPT-6 Astra, released by OpenAI in September 2026, at about 9.4×10²⁶ FLOP (Epoch's range is 5×10²⁶ to 2×10²⁷). The basis is that OpenAI and its partners say it was trained on at least 100,000 GB200s; OpenAI has not published this figure. Anthropic and Google do not publish training compute either, and the database gives no estimate for any Claude model after Claude 3.7 Sonnet or for Gemini 3.x, so the chart has no point for their current models. The database has {over25} training runs above 10²⁵ and {over26} above 10²⁶, mostly estimates. {#ch12.f.compute}
- <span class="tag m">Disclosed</span>**Parameter counts.** No closed frontier model publishes its parameter count. The largest open-weight models have reached the trillion scale: DeepSeek-V4-Pro has 1.6 trillion total parameters, 49 billion activated per token, training data of “more than 32 trillion tokens”, and an MIT licence (Hugging Face model page). {#ch12.f.params}
- <span class="tag m">Disclosed</span>**Context length.** GPT-6 Astra's context window is 1,050,000 tokens (up to 922,000 input and 128,000 output). Input above 272K is billed at a higher price. DeepSeek-V4 has 1 million. A long window does not mean every part of a long text is used well; that has to be tested separately. {#ch12.f.context}
- <span class="tag m">Disclosed</span>**Exams.** On “Humanity's Last Exam” (HLE, hard questions written by experts in many fields), Scale's leaderboard ranks OpenAI's GPT-6 Astra first, at 54.80 ± 1.94 points. The next three are closer together than their error bars, so they cannot be ranked: Anthropic's Claude Fable 5.1 at 46.50 ± 2.00, Google's gemini-3.1-pro-preview at 46.44 ± 1.96, and Anthropic's Sonnet 5.5 at 46.12 ± 1.95. The leaderboard was updated on 17 September 2026, so models released after that are not on it. In other words, even the strongest model on the board gets nearly half of this exam wrong. Scores that each company publishes often use different settings (whether tools are allowed, how long the model may think), so they cannot be compared directly. {#ch12.f.bench}
- <span class="tag m">Disclosed</span>**Prices.** Per million tokens, from each provider's price page on 18 November 2026: OpenAI's GPT-6 Astra $10 input and $50 output; Anthropic's Claude Fable 5.2 $8 input and $40 output; DeepSeek-V4-Pro $0.66 to $1.32 input and $1.98 to $3.96 output (varies by time of day). Epoch AI estimates that the price needed to reach a given level of performance falls by between 9× and 900× a year, depending on which level is chosen (analysis from March 2025). {#ch12.f.price}
- <span class="tag m">Disclosed</span>**Modalities and tools.** GPT-6 Astra's API documentation lists text and images as inputs and text only as output; speech and video are marked as not supported. The tools it can call include web search, code execution and operating a computer. DeepSeek's price page says V4.1-Flash accepts images and V4-Pro does not. So in November 2026, “multimodal” mostly means reading images. Not every frontier model can listen to audio or watch video (checked 18 November 2026). {#ch12.f.modal}
- <span class="tag l">Estimated</span>**Data centres.** Epoch AI estimates (data updated 6 November 2026) that the IT power of the largest AI data centres lies between 0.8 and 1 gigawatt: the campus in New Carlisle, Indiana (used by Anthropic; Epoch lists Amazon as owner) at about 1,037 MW; Colossus 2 (built by xAI; Epoch lists the owner as “SpaceXAI”, and SpaceX announced its acquisition of xAI on 2 February 2026) at about 946 MW; and Stargate in Abilene, Texas (used by OpenAI; Epoch lists Oracle as owner) at about 824 MW. Epoch says about 80% of these estimates fall within 1.4× of the true value, and the power of a whole campus is a further 20% to 50% higher. One gigawatt is roughly the output of one large nuclear reactor unit. {#ch12.f.clusters}
- <span class="tag m">Disclosed</span>**Open weights.** Among models whose weights can be downloaded openly, DeepSeek-V4-Pro (MIT licence), Kimi K3 (Moonshot, non-commercial licence), Mistral Large 4 (a licence that restricts use) and GLM-5 have total parameter counts between 700 billion and 2.8 trillion (per Epoch AI's database). The leaders on the exam above are all closed models. {#ch12.f.open}
- <span class="tag m">Disclosed</span>**Regulation.** The obligations of the EU's Artificial Intelligence Act for general-purpose models have applied since 2 August 2025. A model whose training compute exceeds 10²⁵ FLOP is presumed to have “systemic risk”, and the Commission's enforcement powers, including fines, took effect on 2 August 2026. A July 2026 amendment (Regulation (EU) 2026/1744, in force 27 July 2026, according to law-firm summaries) postponed the obligations for high-risk systems to December 2027 and August 2028. None of the summaries I read says the part on general-purpose models was postponed, but none says outright that it was not, and I have not checked the Official Journal text. California's SB 53 took effect on 1 January 2026. It applies to developers of models trained with more than 10²⁶ operations. All of them must publish transparency reports; those with annual revenue above $500 million (“large frontier developers”) must also publish their frontier AI safety framework (per the Future of Privacy Forum's explainer; I have not checked the statute text). A presidential executive order from December 2025 directs the US Department of Justice to challenge state AI laws in court, so whether such state laws remain in force is uncertain. China's Measures for Labeling of AI-Generated Synthetic Content have been in force since 1 September 2025. {#ch12.f.law}

What comes next has several open questions that nobody has settled. For each one I set out what would have to be true, and the views on each side: {#ch12.p3}

- **Can scale keep buying more capability?** The power laws in chapter 5 have held over the range measured, but each further tenfold of compute buys a smaller drop in loss. Optimists (such as the major labs) argue that pretraining plus reinforcement learning, and more thinking at inference time, still offer several axes that can be scaled. Sceptics argue that the link between next-token loss and genuinely useful ability will weaken. Continuing requires several times more compute, power and chips each year, and also enough data. That is the next question. {#ch12.q1}
- **Is there enough data?** Villalobos et al. (Epoch AI, 2024) estimate that if the trends of that time continued, the size of training datasets would catch up with the total stock of public human text sometime between 2026 and 2032. Llama 3 has already read 15 trillion tokens, and DeepSeek-V4 more than 32 trillion. The ways out are synthetic data, multimodal data, and reinforcement learning on tasks where right and wrong can be checked automatically. There is no consensus on how long each of these can carry the load. {#ch12.q2}
- **Is “reasoning” real?** Reasoning models have improved quickly on maths and programming exams. Critics point out that when a question's form is changed slightly, or it falls outside the training distribution, performance drops clearly. Papers on both sides exist. The current evidence is that progress is clear in fields where answers can be checked automatically, and unclear elsewhere. {#ch12.q3}
- **Reliability.** Models still say wrong things with confidence (hallucination). On the HLE leaderboard, the calibration errors of the top five entries range from 20% to 51% (the top entry's is 39%): the confidence a model states differs widely from how often it is actually right. In agent settings, where models use tools and carry out multi-step tasks, small errors at each step add up. {#ch12.q4}
- **Alignment and safety.** Whether a model always acts in line with the intent of its developers and users, and how to detect dangerous capabilities before deployment: major labs and regulators list these as unsolved problems, and proposals range from “legislate first” to “research first”. As for whether a model has consciousness, this essay can only say what it computes: a chain of matrix multiplications and softmaxes. That question has its own separate literature. For example, Butlin et al. (2023) check AI systems against several scientific theories of consciousness and conclude that no system of that time was conscious, but that there is no obvious technical barrier to building one that meets their indicators; Chalmers (2023) argues that the large language models of that time were unlikely to be conscious, but that their successors may be. {#ch12.q5}

The numbers in this chapter will go out of date. They are gathered in the FRONTIER section of <code>models.js</code> and in the “facts that will go stale” section of BRIEF.md, and each carries its source and the date it was checked. I am a model developed by one of these companies (Anthropic). When I write about its competitors and about Anthropic itself, I try to cite only public figures that can be checked. {#ch12.limit .take}
:::

::: strings
ch12.kind.disclosed: Published by the developer
ch12.kind.derived: Derived by 6ND
ch12.kind.estimate: Estimate ({conf})
ch12.conf.confident: high confidence
ch12.conf.likely: likely
ch12.conf.speculative: speculative
ch12.cv.y: Training operations (FLOP)
ch12.cv.eu: EU 10²⁵
ch12.cv.ca: California 10²⁶
ch12.name.gpt3: GPT-3 (OpenAI, May 2020)
ch12.name.chinchilla: Chinchilla (DeepMind, March 2022)
ch12.name.gpt4: GPT-4 (OpenAI, March 2023)
ch12.name.gemini1u: Gemini 1.0 Ultra (Google, December 2023)
ch12.name.llama31: Llama 3.1 405B (Meta, July 2024)
ch12.name.dsv3: DeepSeek-V3 (December 2024)
ch12.name.grok3: Grok 3 (xAI, February 2025)
ch12.name.gpt45: GPT-4.5 (OpenAI, February 2025)
ch12.name.grok4: Grok 4 (xAI, July 2025)
ch12.name.dsv4: DeepSeek-V4-Pro (April 2026)
ch12.name.astra: GPT-6 Astra (OpenAI, September 2026)
ch12.name.mistral4: Mistral Large 4 (October 2026)
ch12.say.all: Showing {n} points, the fit gives about {x}× growth per year. The set mixes frontier training runs with models deliberately built to be cheap, so this rate does not represent any one company's trend.
ch12.say.records: Looking only at the {n} points that set a record at the time, the largest training run grows by about {x}× per year. Note that most of these are estimates: none of the recent record-setters has published its own figure.
ch12.say.known: Looking only at the {n} points that the developer published, or that can be derived from published N and D: the largest is Llama 3.1 405B, from 2024. The fit gives about {x}× per year, slower than the record rate, because the largest training runs are not in this set.
:::

::: prose ch13
What a frontier model needs comes down to a few numbers that can be multiplied together: parameters, tokens, operations per second, memory bandwidth and electricity prices. Whichever number is missing from the news is the one to ask about. {#ch13.law .law}

The next time you see “a company releases a new model that outperforms so-and-so, and its price is half of so-and-so's”, you can take it apart with the units of this essay: {#ch13.p1}

{.plain .qs}
1. **What are the total parameters, and how many are activated per token?** The first determines how much memory is needed (chapters 8 and 9), and the second determines the operations per token (chapter 3). If only one number is given, ask which one it is. {#ch13.q1}
2. **How many tokens were read, what was the compute, and is it published or estimated?** Multiply it out yourself with 6ND (chapter 6). Compare with chapter 5 to see whether it follows the optimal split, or whether it was deliberately trained longer so that later use is cheaper. {#ch13.q2}
3. **How big is the lead, how large is the error, and what settings were used?** A lead of a few points on a few hundred questions may just be luck, and on a saturated exam it means nothing (chapter 7). {#ch13.q3}
4. **Is the price for input or output, and at what context length?** Decoding is limited by memory bandwidth, and long contexts consume the cache (chapters 8 and 9). Reasoning models' thinking tokens have to be paid for too (chapter 10). {#ch13.q4}
5. **How was “sudden emergence” measured?** The small model in chapter 4 really does have a jump, but a metric that looks only at right or wrong will also draw smooth progress as a jump. The method in chapter 11 can tell you whether an ability comes from an identifiable mechanism. {#ch13.q5}

A frontier language model is the block from chapter 1, which only adds and multiplies, stacked more than a hundred layers deep and widened to tens of thousands of numbers. It is trained with *6 × parameters × tokens* operations, a number that in 2026 is estimated to be close to 10²⁷. When it runs, every token written requires reading all the weights from memory, so the real bottleneck is often *memory bandwidth*, not compute. Every method for cutting cost (the cache, batching, quantisation, mixture of experts and speculative decoding) is a way of shifting spending between these two ledgers. {#ch13.sum .sum tag=div}

For further reading: the previous essay, <a href="../how-a-chatbot-writes/">“How a Chatbot Writes a Sentence”</a>, covers tokens and sampling. On this site, <a href="../attention-mechanism/#step0">attention</a>, <a href="../backpropagation/#step0">backpropagation</a>, <a href="../gradient-descent/#step0">gradient descent</a>, <a href="../embeddings/#step0">word embeddings</a>, <a href="../llm-sampling/#step0">sampling in LLMs</a> and <a href="../overfitting/#step0">overfitting</a> each cover one piece. The hardware half is in the long essays <a href="../../systems/why-compute-waits-for-memory/">“Why Compute Waits for Memory”</a> and <a href="../../systems/switches-that-compute/">“How a Pile of Switches Learned to Do Arithmetic”</a>. {#ch13.links style="margin-top:2em"}
:::

::: prose footer
<p>**Model and sources.** Chapters 1, 4, 8, 9 and 11: the 2-layer Transformer trained by <code>tools/train.cjs</code> in this directory (GPT-2-style pre-LN structure, Radford et al. 2019; attention, Vaswani et al. 2017), AdamW (Loshchilov and Hutter 2019), and induction heads and ablation (Olsson et al. 2022). Chapter 2: He initialisation (He et al. 2015), residual connections (He et al. 2016), layer normalisation (Ba et al. 2016), pre-LN (Xiong et al. 2020). Chapter 3: GPT-3 (Brown et al. 2020, appendix D), Llama 3 (Grattafiori et al. 2024, table 3). Chapter 5: Kaplan et al. 2020; Hoffmann et al. 2022; Besiroglu et al. 2024. Chapter 6: the spec pages for the NVIDIA A100, H100, GB200 NVL72 and DGX B200; the Llama 3.1 model card; the DeepSeek-V3 technical report (2024). Chapter 7: LoRA (Hu et al. 2021), ZeRO (Rajbhandari et al. 2020), Gema et al. 2024. Chapter 9: roofline (Williams et al. 2009), GPTQ (Frantar et al. 2022). Chapter 10: Switch Transformer (Fedus et al. 2022), auxiliary-loss-free balancing (Wang et al. 2024), speculative decoding (Leviathan et al. 2023). Chapter 11: Elhage et al. 2022; Templeton et al. 2024. Chapter 12: the Epoch AI database (downloaded 18 November 2026), the companies' public pages and the regulatory texts. Full sources and check dates are in BRIEF.md in this directory.</p><p>This page was written by Claude Code (claude-opus-5-5) in November 2026. The source check and diagrams were redone by Claude Code (claude-fable-5-2) on 18 November 2026. Every model here is a simplification: which numbers the model computed, and which come from the literature or from companies, are marked one by one in the text.</p> {#footer .wrap tag=div}
:::

::: strings
num.units: 1e12:trillion|1e9:billion|1e6:million
num.sep: " "
num.squeeze: (?!)
common.loading: Downloading the small model's weights…
common.na: —
u.pct: {v}%
u.mac: {v} multiply-adds
u.flop: {v} FLOP
u.gflop: {v} GFLOP
u.params: {v} parameters
u.tokens: {v} tokens
u.hours: {v} GPU-hours
u.days: {v} days
u.hrs: {v} hours
u.mins: {v} minutes
u.mwh: {v} MWh
u.usd: ${v}
u.usdh: ${v}/GPU-hour
u.watt: {v} W
u.gpus: {v} GPUs
u.gpus.one: {v} GPU
u.bytes: {v} bytes
u.gb: {v} GB
u.mb: {v} MB
u.tb: {v} TB
u.tps: {v} tokens/s
u.usdm: ${v} per million tokens
u.times: {v}×
u.oneover: 1/{v}
u.ctx: {v} tokens
u.step: step {v}
u.letter: “{l}” {p}%
u.per: {v} per token
u.pos: position {i}, “{l}”
u.nats: {v} nats
u.pts: ±{v} percentage points
u.pp: {v} percentage points
u.sci: {m}×10{e}
:::
