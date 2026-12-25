---
lang: en
title: How Much a Wire Can Carry · a long read you can play with
desc: Shannon computed how many bits a wire or a stretch of air can carry; seventy years on, codes sit within a decibel of that limit. From entropy, compression and noisy channels to Hamming, Reed–Solomon, LDPC, polar codes, QAM and MIMO, every algorithm runs live in the page.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.bits: {v} bits
u.bpl: {v} bits/letter
u.db: {v} dB
u.dbhz: {v} dB·Hz
u.dbm: {v} dBm
u.rate: {v} {p}bit/s
u.hz: {v} {p}Hz
u.eff: {v} bit/s/Hz
u.pct: {v}%
u.x: {v}×
u.same: ✓ identical bit for bit
u.diff: ✗ different
u.wait: …
u.none: —
:::

# How Much a Wire Can Carry {#hero}

::: strings
kicker: Technology · networks & communication · a long essay you can play with
:::

And how we crept up on that limit, one step at a time {.sub}

Network cables, optical fibre, the air between you and a base station: all of them are "wires". How many bits per second can they carry, and is there a ceiling nobody can get past? In 1948 Shannon gave the answer: yes, and it can be calculated. More surprisingly, he also proved that as long as you stay below that ceiling, the probability of error can be pushed as low as you like. This essay climbs a ladder. First, how "information" is measured in bits. Then the floor for compression and the capacity of a noisy channel. Then how successive generations of error-correcting codes shrank the gap from nearly ten decibels to a fraction of a decibel. Finally, how far the records in 5G, Wi-Fi 7 and optical fibre sit from the limit. **Every algorithm on this page really runs**: Huffman coding, arithmetic coding, Hamming codes, Reed–Solomon codes over a finite field, Viterbi decoding and LDPC belief propagation are all computed bit by bit in your browser. {.lead}

An AI wrote this page. The models use the formulas and algorithms that the field really uses, only scaled down (a block length of 1024 bits, for example, rather than tens of thousands), so the results are somewhat worse than industrial systems, and the text says where the gap lies. Every fact in Chapter 13, "The frontier", is dated and sourced as of November 2026, and those facts will go stale. The text keeps three things apart: mathematics that has been proven, results that particular people achieved at particular times, and the claims and targets of interested parties. {.note}

<span class="pk">Part 1 · Information</span><span class="pt">What a bit is, and how many bits a passage needs at minimum</span>The first three chapters deal only with sources: a passage of text, a string of coin flips. There is no noise yet. The question is just one thing: how many bits, at minimum, does it take to write it down? {#part1 .partx tag=div}

## How many bits is a surprise {#ch1}

::: strings
toc: How many bits is a surprise
:::

The more surprising an event, the more information its occurrence carries; the average surprise is entropy. {.law}

A friend sends the message "I'm here". If you were already waiting for him, those three words tell you almost nothing. If he was supposed to be in another city, they carry a lot. Shannon turned this intuition into a number: when an event with probability p occurs, it carries −log₂ p bits of information. Flip a fair coin and heads has probability 1/2, so the information is 1 bit. Draw one symbol at random from 27 equally likely symbols (26 letters plus the space) and the information is log₂ 27 ≈ 4.75 bits.

I(x) = −log₂ p(x)    H = Σ p(x)·(−log₂ p(x))<small>I is how surprising a single outcome is, and H (entropy) is its average: how many bits a source carries per symbol on average. The derivations of these two formulas are on the site pages [[entropy#step2|Entropy]] and [[exponents-logarithms|Exponentials & Logarithms]]; they are used here without re-deriving them.</small> {#eq .eq tag=div}

English is not a string of 27 random symbols. A q is almost always followed by a u, and th is often followed by e. Halfway through a sentence, the next letter is far less surprising than 4.75 bits. In 1951 Shannon devised a way to measure this: have a person guess a passage of English one letter at a time, and record how many guesses each letter took before the guess was right. A letter guessed right on the first try carries almost no information. The experiment is below. English is used because Chinese has thousands of characters, too many to guess through. The method itself is the same for any language.

::: lab ch1-model
model.title: Shannon's letter-guessing game
model.how: Guess the next letter with the keys below (or the computer keyboard). ␣ is the space. A wrong key turns grey until you hit the right one, and then you move on. The colour shows how many guesses you took: green is right first time, white is two or three, gold is four to nine, red is ten or more. You can also let the machine guess the whole sentence. It is a 4th-order model trained on the first 85% of this book, and it tries letters in the order it considers most likely.
text.aria: The sentence to guess. Once this is selected you can type letters and spaces directly on the computer keyboard
keys.aria: Letter keyboard
btn.machine: Let the machine finish this sentence
btn.next: Next sentence
model.aria: Bar chart: what share of letters were right on guess 1, 2, 3 and so on, for you and for the machine, one group each
leg.you: You: share right on guess i
leg.machine: Machine (4th-order model)
read.n: Letters you have guessed
read.first: Your share right on the first guess
read.range: Your estimate (bits/letter)
read.mrange: The machine's estimate (bits/letter)
:::

The two readings come from two inequalities in Shannon's paper. Let q<sub>i</sub> be the share of letters that were right on guess i. The upper bound is −Σ q<sub>i</sub> log₂ q<sub>i</sub>, which is the entropy of the sequence of guess counts themselves. The lower bound is Σ i·(q<sub>i</sub> − q<sub>i+1</sub>)·log₂ i. The true information lies between the two. Why is the entropy of the guess counts an upper bound? Because that sequence is itself a compression. If there is a guesser exactly like you on the other end, you only need to send "which guess was right" and he can restore the original text letter for letter. In Shannon's experiment, after the subject had read the first 100 letters, the interval he got was 0.6 to 1.3 bits per letter.

::: lab ch1-lab
ng.title: Counted from the data: n-gram models
ng.how: The gold bars are real scores on held-out text (cross-entropy). The model is trained on the first 85% of this book and scored on the last 15%. The cyan bars are the conditional entropy measured on the training text itself. They look better, but that is memorising the answers. Drag the slider to shrink the training text and watch the best order shift to the left.
ng.aria: Bar chart: bits per letter for models that look at 0 to 6 preceding letters
ng.leg.held: Cross-entropy on held-out text
ng.leg.in: Conditional entropy on training text (optimistic)
ng.leg.flat: log₂ 27 = 4.75
ng.ctl.size: Training text
ng.read.best: Best score (bits/letter)
ng.read.order: Letters of context the model looks at
ng.read.in: The same model's score on the training text
ng.read.save: Saved against 4.75
key.space: space
cv.x: Guess number on which it was right
cv.y: Share
say.wait: The machine is reading the first 85% of the book, it will be ready shortly…
say.start: Not started guessing yet. The machine's result for this sentence is already on the chart: it got {mfirst} of the letters right on the first guess, which puts the information per letter between {mlo} and {mup} bits.
say.few: You have guessed {n} letters, and {first} of them were right first time. That is too few letters for a reliable estimate, so guess some more.
say.est: From your guesses, this English carries between {lo} and {up} bits of information per letter (the machine: {mlo} to {mup}), far less than 4.75. The rules of English in your head are the bits that were saved.
say.done: This sentence is finished. Your interval is {lo} to {up} bits/letter, and the machine's is {mlo} to {mup}. Click "Next sentence" to keep guessing. Your statistics accumulate.
ng.cv.x: Letters of context looked at
ng.cv.y: bits/letter
ng.unit.size: {v}% ({n} letters)
ng.say.full: With all {n} training letters, the model that looks at the previous {k} letters does best: {best} bits per letter on text it has not seen. Going to higher orders makes it worse again. Order {k2} gives {worse}. Long contexts mostly occurred only once or twice in the training text, so the model learns coincidences.
ng.say.small: With only {n} training letters, the model that looks at the previous {k} letters does best, at {best} bits/letter. Order {k2} has already worsened to {worse}. The less data there is, the shorter the context a model can safely use.
ng.say.wait: Training 7 models…
:::

On this book, the best counting model (looking at the previous 4 letters) scores 2.00 bits per letter on text it has not seen. When given only a tenth of the training text, the best is the model looking at the previous 3 letters, at 2.67 bits. Higher orders get worse again, because long contexts mostly occurred only once or twice in the training text. This is the [[how-a-chatbot-writes#ch3|data sparsity of n-gram models]]. Shannon's subjects managed about 1 bit. The gap comes from people knowing words, grammar and the story. The consequence is direct: **how far a source can be compressed depends on how accurately you can predict it**. The next chapter starts with the simplest case: no context, each symbol encoded on its own.

Caveat: the English here is a single book, *Alice's Adventures in Wonderland*, about 134,000 letters with punctuation and case removed. It is smaller and more uniform than the corpus Shannon used. The upper and lower bounds of the guessing game hold strictly only for an ideal guesser. Neither people nor machines are ideal, so the two numbers are estimates, not proofs. {.take}

## Compression has a floor {#ch2}

::: strings
toc: Compression has a floor
:::

In lossless compression, the average number of bits per symbol cannot be less than the entropy, and a good code can get arbitrarily close to it. {.law}

The simplest way to store a piece of text on a computer is to give every character a code of the same length, such as 5 bits for each of the 27 symbols. But the space and e occur often, while z is rare. Give common characters short codes and rare ones long codes, and the average length falls. As long as no codeword is the beginning of another (a **prefix code**), a string of 0s and 1s can be cut back into the original text without ambiguity.

H ≤ L̄ < H + 1<small>L̄ is the average code length. Shannon's source coding theorem: any uniquely decodable code satisfies L̄ ≥ H. The Huffman code (1952) is the shortest average prefix code when each symbol is encoded separately, and it guarantees L̄ < H + 1.</small> {#eq .eq tag=div}

Huffman's method is simple. Repeatedly merge the two least frequent symbols into a "virtual symbol", until only one remains. Then read the codewords off the tree: going left writes 0, going right writes 1. The algorithm is below, applied to text you write yourself.

::: diagram dg-huff keys=dg.huff
cap: Figure 1. Huffman tree (example: four symbols with probabilities 1/2, 1/4, 1/8, 1/8). Merge the two least likely at each step: first C and D, then with B, finally with A. From the root downward, going left writes 0 and going right writes 1, which reads off the codewords. When the probabilities are exact negative powers of two, every codeword length equals the ideal length −log₂ p, and the average length equals the entropy exactly.
aria: Diagram: a Huffman tree. A's codeword is 0, B is 10, C is 110, D is 111
code: gold: codewords
avg: average code length 1.75 bits = entropy 1.75 bits
:::

::: lab ch2-model
model.title: Your text, your Huffman code
model.how: Type anything in the box, Chinese or English. Each character counts as one symbol. The cyan bars are each symbol's ideal code length −log₂ p. The gold bars are the code lengths Huffman assigns, which must be whole numbers. The code table below is also computed on the fly.
model.textAria: Text to compress
btn.reset: Restore default text
model.aria: Bar chart: ideal and Huffman code lengths for the most common symbols
leg.ideal: Ideal code length −log₂ p
leg.huff: Huffman code length
read.h: Entropy H (bits/symbol)
read.huff: Huffman average code length
read.arith: Arithmetic coding, measured (bits/symbol)
read.n: Symbols / distinct symbols
:::

The default text (the first 306 letters of *Alice*) has an entropy of 3.955 bits/symbol. The Huffman average is 4.000, only 0.045 more. Huffman loses on one point: code lengths must be whole numbers. The ideal length for a space is 2.35 bits, but it gets 2. The ideal for t is 3.45 bits, but it can only get 4. The further a symbol's probability sits from 1/2, 1/4, 1/8 and similar values, the more is wasted. The most extreme case is a very biased coin.

::: lab ch2-lab
coin.title: A biased coin: the cost of whole-number code lengths
coin.how: Drag the probability of heads p, and the bundle size b: b flips are treated as one symbol for Huffman coding. The green dots are the lengths arithmetic coding actually achieves on a string of 2000 flips (fixed random seed).
coin.aria: Chart: entropy, bundled Huffman and arithmetic coding as functions of the probability of heads
coin.leg.h: Entropy H(p)
coin.leg.huff: Huffman, b flips per bundle
coin.leg.arith: Arithmetic coding, measured
coin.ctl.p: Probability of heads p
coin.ctl.b: Flips per bundle b
coin.read.h: Entropy (bits/flip)
coin.read.huff: Huffman (bits/flip)
coin.read.arith: Arithmetic coding (bits/flip)
coin.read.ok: Decodes back to the original
cv.y: bits
cv.space: ␣
unit.n: {n} / {d}
say.ok: The entropy of this text is {h} bits/symbol. Huffman averages {l}, {gap} more. Arithmetic coding actually produces {bits} bits, averaging {a}, and after decoding it matches the original letter for letter.
say.uniq: Every character appears only once, so the entropy is log₂ {n} = {h} bits. No character is more common than another, so there is nothing to exploit when compressing single characters.
say.one: There is only one kind of symbol, so the entropy is 0: knowing the first tells you everything. Huffman still has to give it 1 bit, while arithmetic coding uses only {bits} bits.
say.empty: The box is empty. Type a few characters to try.
coin.cv.x: Probability of heads p
coin.cv.y: bits/flip
coin.say.one: At p = {p} the entropy is only {h} bits/flip, but Huffman codes one flip at a time, and its shortest possible code is 1 bit, which wastes {waste}. Try bundling several flips into one. Arithmetic coding needs no bundling, and measured it gives {ar}.
coin.say.block: Bundling {b} flips at a time brings Huffman down to {hf} bits/flip, {gap} above the entropy. Bigger bundles get closer to the entropy, but the code table then has {size} entries. Arithmetic coding measures {ar} and needs no table.
coin.say.fair: A fair coin: the entropy is exactly 1 bit/flip, and nothing can compress it further. Arithmetic coding measures {ar}.
:::

Arithmetic coding (proposed in the 1970s by Rissanen, Pasco and others; the integer implementation used today was given by Witten, Neal and Cleary in 1987) does not assign a codeword to each symbol. Instead it maps the whole message to a small interval between 0 and 1: each symbol read shrinks the current interval in proportion to its probability. The final interval's width equals the probability of the whole message, and writing it down takes −log₂(probability) bits, about n·H, plus two or three more. At p = 0.1 the entropy is 0.469 and per-symbol Huffman gives 1.000, while arithmetic coding measured 0.468: the 2000 flips were encoded in 936 bits. That string of flips had slightly fewer than a tenth heads, which is why it comes out a little below the entropy. In today's image, video and general-purpose compression formats, the last step is mostly this kind of coding or a close relative.

Caveat: the code here is "static". It counts the letter frequencies of the whole text first, then encodes. A real compressor also has to transmit the code table or model, and for a short text that cost cannot be ignored. The entropy here also applies only to symbols treated as independent. The next chapter shows that once context is taken into account, the floor can be lower. For how a photo file uses Huffman codes, see [[how-jpeg-shrinks-a-photo#ch6|How Does JPEG Compression Work?, chapter 6]]. {.take}

## Compression is prediction {#ch3}

::: strings
toc: Compression is prediction
:::

The bits a compressor pays for a symbol equal −log₂ of the probability it gave that symbol; the better the prediction, the smaller the file. {.law}

The entropy in the previous chapter treated each letter as independent. But Chapter 1 already showed that once you know the few letters before, the uncertainty about the next one is much smaller. Connect the two: let a model predict the probability of each next letter, and use arithmetic coding with those probabilities. The cost of each letter is then −log₂ p, where p is the probability the model gave the letter that actually occurred. The length of a whole text is the model's **cross-entropy** on that text times the number of letters.

The decoder runs the same model, sees the same preceding text, computes the same probabilities, and can cut the interval the same way. So the compressor and the decoder are essentially the same predictor. The loss that today's large language models minimise in training is exactly this quantity: the cross-entropy of each [[how-a-chatbot-writes#ch1|token]] (in bits when the base is 2). A language model that predicts the next token (the simplest is a [[how-a-chatbot-writes#ch2|bigram model]]), hooked up to arithmetic coding, is a compressor.

::: lab ch3-model
model.title: The same arithmetic coder, different predictors
model.how: Choose a 10,000-letter text and drag the model's order k (how many preceding letters it looks at). The gold bars are a model that starts from scratch and learns while it encodes. The cyan bars read the first 85% of this book before encoding, which amounts to "pre-training". Every bar comes from a real encode followed by a real decode.
model.aria: Bar chart: bits per letter needed to compress this text with models of different orders
leg.cold: Starting from scratch, learning while encoding
leg.warm: Having read the training text first
leg.flat: log₂ 27 = 4.75
ctl.src: Text to compress
src.alice: End of *Alice*
src.random: Random letters
ctl.order: Letters of context the model looks at, k
read.cold: From scratch (bits/letter)
read.warm: Pre-trained (bits/letter)
read.bytes: Bytes after pre-training / original bytes
read.ok: Decodes back to the original
:::

With the default setting (looking at the previous 3 letters), starting from scratch gives 2.599 bits/letter, and pre-training brings that down to 2.007. Looking at 4 or 5 letters after pre-training gives about 1.84. Random letters tell the opposite story: order 0 encodes at 4.766, and higher orders do worse and worse. A model trained on English can need more than 8 bits per letter. This is what cross-entropy means: it equals the entropy of the source plus how far the model's distribution is from the true one (the relative entropy; see [[entropy#step5|step 5 of the entropy page]]). When the model is wrong, you pay for it in bits. The same idea appears everywhere. A phone storing photos [[inside-a-phone#compress|keeps only the part the prediction missed]]. Git packs store similar file versions as "a base plus deltas" ([[how-git-stores-history#ch8|packfile delta compression]]). The DSC display codec predicts each pixel from the line above and the pixels already sent, and transmits only how wrong the prediction was ([[how-pixels-reach-a-screen#ch7|DSC and 4:2:0]]).

::: lab ch3-lab
ct.title: Why random data won't compress: count it out
ct.how: Suppose a file has n bits, and we want it to come out at least k bits shorter. Drag the two numbers to see how many files can manage it at most.
ct.ctl.n: File length n bits
ct.ctl.k: Saves at least k bits
ct.read.total: Number of possible n-bit files
ct.read.short: Number of strings of length at most n − k
ct.read.frac: At most this many files can save k bits
cv.x: Letters of context the model looks at, k
cv.y: bits/letter
unit.bytes: {v} / {raw}
say.alice: The {k}-order model encodes this English: from scratch it is {cold} bits/letter, and after reading the training text it is {warm}. Same encoder, only the predictor changed, and the file shrinks by {pct}.
say.random0: The order-0 model starting from scratch codes random letters at {cold} bits each, close to log₂ 27 = 4.75, so there is nothing to save. A model that has read English does worse ({warm}), because it keeps betting on e and the space.
say.random: Random letters have no pattern. The {k}-order model starting from scratch uses {cold} bits/letter, more than 4.75, because it takes chance repeats for patterns. The model that read English does worse still, at {warm}.
say.wait: Encoding and decoding…
ct.say: There are {total} files of {n} bits, but only {short} strings of length at most {nk} bits. Lossless compression must be one-to-one, so at most {frac} of the files can save {k} bits; the rest stay the same or grow.
:::

This is the pigeonhole principle: 2<sup>n</sup> different files cannot be packed one-to-one into shorter boxes. So no compressor can shrink *every* file. A compressor is betting that the file you give it belongs to the small group that has a pattern. Random data, data that is already compressed, and encrypted data have no pattern to bet on. At most 2<sup>1−k</sup> of the files can save k bits: saving 2 bits means at most half, and saving 8 bits at most 1/128.

Caveat: the models here look at no more than 5 letters and use an old-fashioned counting smoother (Witten–Bell). Large language models can look at thousands of tokens and compress English far better; Chapter 13 gives their measured results. The "knowledge" pre-trained here is free. A fair comparison would count the model's own size as a cost, as the Hutter Prize does. {.take}

---

<span class="pk">Part 2 · Channel</span><span class="pt">How much can be squeezed through noise</span>Now let the bits pass through a wire that makes errors. The next three chapters answer the central question of Shannon's 1948 paper: given noise, how many bits per second can be sent reliably at most? {#part2 .partx tag=div}

## Noise flips bits {#ch4}

::: strings
toc: Noise flips bits
:::

What a channel can carry is the part of what arrives that is not noise. {.law}

The simplest noisy channel: each bit is flipped with probability p, so 0 becomes 1 and 1 becomes 0, with the bits independent of one another. This is the **binary symmetric channel**. At p = 0 you send one bit and receive one bit. At p = 0.5 what arrives has nothing to do with what was sent, and the channel is effectively dead. What about in between?

I(X;Y) = H(Y) − H(Y|X) = H(Y) − H(p)    C = max I(X;Y) = 1 − H(p)<small>H(Y) is how "messy" the received bits are, and H(Y|X) = H(p) is the part that is pure noise. Their difference, the **mutual information**, is how much the uncertainty about X drops once you have seen Y. Maximising over all input distributions gives the **channel capacity** C. Here H(p) = −p log₂ p − (1 − p) log₂(1 − p).</small> {#eq .eq tag=div}

Capacity is a per-use quantity: for each symbol sent, at most C bits can be carried reliably across. It has nothing to do with which code is used. It is a property of the channel itself.

::: diagram dg-bsc keys=dg.bsc
cap: Figure 2. Binary symmetric channel: each bit is flipped with probability p (red dashed lines) and arrives unchanged with probability 1 − p (green lines). 0 and 1 are treated alike, and the bits are independent of one another.
aria: Diagram: 0 and 1 sent on the left, 0 and 1 received on the right. The straight lines are labelled 1 − p, the crossing lines are labelled p
tx: Sent X
rx: Received Y
cap1: At p = 0.1, C = 1 − H(0.1) = 0.531 bits/use
:::

::: lab ch4-model
model.title: Binary symmetric channel
model.how: Drag the flip probability p and the share of 1s sent, q. The top strip is 64 bits really sent and received; the red dots mark the flipped ones. Bottom left: mutual information as a function of q, largest at q = 0.5. Bottom right: capacity as a function of p.
model.aria: Above: the bits sent and received. Below left: mutual information against the share of 1s sent. Below right: capacity against the flip probability
leg.i: Mutual information I(X;Y), varies with q
leg.c: Capacity C = 1 − H(p), varies with p
leg.flip: Flipped bits
ctl.p: Flip probability p
ctl.q: Share of 1s sent q
btn.send: Send another batch
read.hy: H(Y): uncertainty received
read.hp: H(p): noise in it
read.i: Mutual information (bits/use)
read.c: Capacity (bits/use)
cv.sent: Sent
cv.recv: Received
cv.q: Share of 1s sent q
cv.p: Flip probability p
cv.y: bits/use
say.zero: p = 0, no noise: the mutual information is just H(Y) = {i} bits/use. At q = 0.5 it is exactly 1 bit: every bit sent arrives as a bit.
say.half: p = 0.5: what arrives is completely unrelated to what was sent. H(Y) = H(p) = 1, so the mutual information is 0. However you code, the channel is dead.
say.below: At q = {q} the mutual information is {i} bits/use, below the capacity {c}. The input is not "messy" enough, so the channel is not fully used. In this batch of {n} bits, {flips} were actually flipped.
say.max: With q near 0.5, the mutual information reaches the capacity {c} bits/use. A flip probability of {p} looks small, yet it eats {lost} of every bit. In this batch of {n} bits, {flips} were actually flipped.
:::

At p = 0.1 only a tenth of the bits are flipped, yet the capacity is only 0.531, a loss of almost half. The reason: you don't know *which* tenth went wrong, and finding them takes information of its own. The next chapter applies the same idea to real electrical signals. The chapter after that answers a more pressing question: is this capacity actually reachable?

Caveat: real channels often make errors in bursts, and they may be asymmetric. The formula here holds only for the ideal case of independent bits with the same flip probability. The Reed–Solomon codes in Chapter 8 are designed for burst errors. {.take}

## Bandwidth and signal-to-noise ratio {#ch5}

::: strings
toc: Bandwidth and signal-to-noise ratio
:::

Bandwidth sets how many symbols can be sent per second; the signal-to-noise ratio sets how many bits each symbol can carry. The SNR sits inside a logarithm; bandwidth does not. {.law}

Wires, fibre and air all carry continuous waveforms, and two things limit them. First, a channel passes only a band of frequencies of width B, so at most about 2B independent real samples per second can be sent (Nyquist; see [[sampling#step3|sampling and aliasing]] on the site, and for how much frequency a signal occupies, see [[fourier#step5|the spectrum in Fourier analysis]]). Second, the receiver always has thermal noise. It is [[central-limit-theorem#step2|Gaussian]], and its power (the [[central-limit-theorem#step3|variance]] of the noise voltage) is written N; the signal power is written S.

C = B · log₂(1 + S/N)    bits/s<small>The Shannon–Hartley formula. log₂(1 + S/N) is called the **spectral efficiency**, in bit/s/Hz: how many bits per second each hertz of bandwidth can carry. SNR is often given in decibels: S/N (dB) = 10·log₁₀(S/N), so 20 dB is 100 times.</small> {#eq .eq tag=div}

Why a logarithm? Each sample's value is smeared by noise over a width of about √N, while signal plus noise spreads values over about √(S + N). The number of levels that can be told apart is roughly the ratio of the two, √(1 + S/N). With 2B samples per second, each carrying about ½·log₂(1 + S/N) bits, the total is B·log₂(1 + S/N). Doubling the power only multiplies the distinguishable levels by √2. A phone camera uses the same fact when it stacks several frames to reduce noise: the signal adds up in proportion to the number of frames, while the noise grows only as the square root ([[inside-a-phone#camera|shot noise and multi-frame stacking]]).

::: lab ch5-model
model.title: Double the power, or double the bandwidth?
model.how: Drag the bandwidth B and the signal-to-noise ratio. The upper chart shows spectral efficiency against SNR. The horizontal axis is in decibels, and at high SNR the curve is nearly a straight line, gaining only about 1 bit/s/Hz for each extra 3 dB. The lower chart fixes the *total power* and widens the bandwidth: the SNR falls as it widens, and capacity approaches the red dashed ceiling.
model.aria: Upper chart: spectral efficiency against SNR. Lower chart: capacity against bandwidth when total power is fixed
leg.snr: Spectral efficiency log₂(1 + S/N)
leg.band: Capacity against bandwidth, total power fixed
leg.lim: Limit as bandwidth goes to infinity, P/(N₀·ln 2)
ctl.b: Bandwidth B
ctl.snr: Signal-to-noise ratio S/N
read.c: Current capacity
read.p2: Power doubled (+3 dB)
read.b2: Bandwidth doubled (total power fixed)
read.both: Bandwidth and power both doubled
:::

With the default 20 MHz and 20 dB, the capacity is 133.16 Mbit/s. Doubling the power only reaches 153.02 Mbit/s. Doubling the bandwidth with total power fixed (which drops the SNR to 17 dB) reaches 226.90 Mbit/s. This is why Wi-Fi and mobile networks have fought for wider channels generation after generation: Wi-Fi 7 channels go up to 320 MHz. But when the SNR falls to −10 dB, doubling the bandwidth only moves the capacity from 2.75 to 2.82 Mbit/s, and capacity then depends almost entirely on the total power received. The farther a phone is from the base station, the more the received power falls off as a power of the distance. The SNR falls with it, and that is how the download speed drops ([[inside-a-phone#radio|path loss and the Shannon capacity]]).

Push the bandwidth to infinity and the capacity converges to P/(N₀·ln 2), where N₀ is the noise power per hertz. This is the situation of deep-space communication: the signal is so weak it is buried under the noise, so the only option is to collect energy. The calculation below uses NASA's public Voyager link budget. How transmit power, antenna gain and distance-squared attenuation combine into a link-budget table is derived in [[what-travels-through-empty-space#ch9|the link-budget chapter]] of the essay on how electromagnetic waves cross empty space. Here we use only the table's results.

::: lab ch5-lab
vy.title: Voyager: a channel that talks beneath the noise
vy.how: The link budget is taken from NASA JPL's 1996 design table for Voyager 2: transmit power 40.9 dBm (about 12.3 W), a 3.66 m high-gain antenna at 48.2 dBi, X-band at 8415 MHz, a 70 m ground antenna at 74.0 dBi, and a system noise temperature of 21.1 K. Drag the distance: free-space loss grows with the square of the distance (the Friis formula), and the other terms stay as in the table.
vy.aria: Curve chart: the Shannon limit falls with distance; horizontal lines are the rates Voyager has used
vy.leg.lim: Shannon limit (P/N₀)/ln 2
vy.leg.rates: Rates Voyager has used: 160 bit/s, 1.4 kbit/s, 7.2 kbit/s
vy.ctl.d: Distance
vy.read.pr: Received power
vy.read.pn: Received power / noise density
vy.read.c: Shannon limit
vy.read.ratio: 160 bit/s as a share of the limit
cv.snr: SNR (dB)
cv.eff: bit/s/Hz
cv.band: Bandwidth (relative to now)
cv.cap: Capacity (relative to now)
say.high: At an SNR of {snr} dB, doubling the power lifts {c} only to {p2} (+{pp}). Doubling the bandwidth with total power fixed, which cuts the SNR by 3 dB, takes it to {b2} (+{bp}). At high SNR, spectrum is worth more than power.
say.low: With an SNR of only {snr} dB, doubling the bandwidth at fixed total power reaches only {b2} (+{bp}), while doubling the power reaches {p2} (+{pp}). When noise is larger than the signal, capacity is roughly proportional to the received power, and more bandwidth does little. This is called power-limited.
say.mid: At an SNR of {snr} dB you sit between the two regimes: doubling the power gives +{pp}, and doubling the bandwidth (total power fixed) gives +{bp}. Doubling both gives exactly twice the original ({both}).
vy.cv.x: Distance (astronomical units)
vy.cv.y: bit/s
vy.cv.now: The 1996 table
vy.cv.v1: One light-day
vy.unit.d: {v} AU
vy.say: At {d} AU, with the 1996 table's configuration, the received power is {pr} and the ratio to noise density per hertz is {pn}. Whatever the bandwidth, the Shannon limit is {c}, and 160 bit/s uses {pct} of it.
:::

The table's 1996 distance is 48.62 AU. From it, the ratio of received power to noise density comes to 39.86 dB·Hz, and the Shannon limit is about 13.97 kbit/s. One rate in use at the time was 160 bit/s, and the table leaves it a 13.3 dB margin. Move the same equipment to 173 AU, the distance Voyager 1 reached on 18 November 2026 (one light-day from Earth, about 25.9 billion km; date per NASA), and the limit falls to about 1.10 kbit/s. Where does the margin go? The coding does not reach the limit: Voyager uses the convolutional code of Chapter 9, later concatenated with the Reed–Solomon code of Chapter 8. The carrier, synchronisation and modulation are lossy, pointing and weather cost further, and a safety margin is kept so the link does not drop.

Caveat: the Shannon–Hartley formula assumes white, Gaussian noise independent of the signal, with flat gain across the band. Real wireless channels also have fading and interference (Chapter 11), and in optical fibre excessive power brings nonlinearity (Chapter 13). The Voyager calculation treats only distance as a variable. All other terms follow the 1996 table, and the later power decline and antenna changes are not considered. {.take}

## The most astonishing half of Shannon's theorem {#ch6}

::: strings
toc: The most astonishing half of Shannon's theorem
:::

As long as the rate is below capacity, the probability of error can be pushed as low as you like, without having to drive the rate to zero. {.law}

The most naive way to correct errors is repetition: send each bit three times and take a majority vote. At p = 0.1, the probability that a bit is wrong drops from 10% to 2.8%. Send 25 copies and it falls to about 1.6×10⁻⁷. The price is a rate of 1/3 or 1/25. Along this line, driving the error to zero forces the rate to zero too. Before 1948, most engineers thought this way. (Quantum computer error correction also starts from the same repetition code; see [[what-quantum-computers-do#ch10|Quantum error correction: repetition codes and the surface code]].)

Shannon proved something different. On a channel with p = 0.1, for any rate below 0.531 bits/use there exists a code whose error probability goes to zero as the code length grows; above that rate it is impossible. His proof uses random coding: draw a very long codebook at random, and on average it is good enough. The proof does not say how to build such a codebook, nor how to decode it quickly. The coding theory of the seventy-odd years since has been the search for codes that can be built and decoded, and that come close to this limit.

::: lab ch6-model
model.title: Rate and error: how far repetition codes are from the limit
model.how: Drag the flip probability p. The gold points are the repetition codes for 1, 3, 5 … 25 repeats: the horizontal axis is rate, and the vertical axis is the bit error rate after decoding (log scale). Solid dots are exact binomial values; hollow circles are 20,000 simulated runs. The purple point is the Hamming (7,4) code from Chapter 7. The green region is the range of rates at which Shannon says errors can be made arbitrarily small.
model.aria: Scatter chart: rate and post-decoding error rate of various repetition codes, and where capacity sits
leg.rep: Repetition codes (solid = exact, hollow = simulated)
leg.ham: Hamming (7,4) code
leg.ok: Rate below capacity: errors can be made arbitrarily small
ctl.p: Flip probability p
read.c: Capacity C (bits/use)
read.n: Repeats needed to get error ≤ 10⁻⁶
read.rate: Rate at that point
read.ham: Error rate of the Hamming code (rate 4/7)
:::

The same question is drawn differently in every communications textbook, with the horizontal axis replaced by the energy per bit.

E<sub>b</sub>/N₀ ≥ (2<sup>η</sup> − 1) / η    η → 0 gives ln 2, i.e. −1.59 dB<small>E<sub>b</sub> is the energy allotted to each information bit, N₀ is the noise power spectral density, and η is the spectral efficiency (bit/s/Hz). It follows directly from C = B log₂(1 + S/N), S = E<sub>b</sub>·R and N = N₀·B. This is the "absolute zero" of communications engineering: with less than 0.693 times the noise density in energy per bit, no method can communicate reliably.</small> {#eq .eq tag=div}

Engineers comparing two codes ask this: at a given bit error rate (say 10⁻⁵), how many decibels above this bound does each scheme's E<sub>b</sub>/N₀ sit? Those decibels are called the **gap to the Shannon limit**, and it is the most important single number in the field.

::: lab ch6-lab
eb.title: The floor for E<sub>b</sub>/N₀
eb.how: Drag the spectral efficiency η. The gold curve is the Shannon bound, and no scheme can operate to its left. The red points are the E<sub>b</sub>/N₀ needed at a bit error rate of 10⁻⁵ by uncoded QPSK, 16-QAM and others. The green points are results from the codes in Chapter 9 of this page, which appear only after the Chapter 9 simulation has run.
eb.aria: Curve chart: the Shannon bound, with the positions of uncoded modulation and of the codes on this page
eb.leg.bound: Shannon bound (impossible to the left)
eb.leg.unc: Uncoded, BER = 10⁻⁵
eb.leg.coded: Codes on this page, BER = 10⁻⁴ (Chapter 9)
eb.ctl.eta: Spectral efficiency η
eb.read.min: Minimum Eb/N₀ at this η
eb.read.lim: Limit as η → 0
eb.read.gap: Uncoded QPSK (η = 2), distance from the bound
cv.x: Rate (bits/use)
cv.y: Bit error rate after decoding
cv.c: Capacity
unit.times: {v} times
say: p = {p}: the capacity is {c}. To push the error below 10⁻⁶ with repetition you need {n} repeats, the rate is only {r}, which is {share} of capacity. Shannon says a rate of {c2} (nine-tenths of capacity) can reach the same small error, only with much longer and cleverer codes.
eb.cv.x: Eb/N₀ (dB)
eb.cv.y: Spectral efficiency η (bit/s/Hz)
eb.say.low: At η = {eta} bit/s/Hz, each bit needs at least {min}, already close to the −1.59 dB floor. Giving more bandwidth would save only a fraction of a decibel.
eb.say.high: At η = {eta} bit/s/Hz, each bit needs at least {min}. The higher the spectral efficiency, the more energy each extra 1 bit/s/Hz costs: add 1 to η and the floor rises to {min2}.
:::

At η = 2 the bound is 1.76 dB, while uncoded QPSK needs 9.59 dB to reach 10⁻⁵, a gap of 7.83 dB, which is about six times the transmit power. Error-correcting codes win back those decibels.

Caveat: Shannon's theorem is asymptotic. Errors go to zero only as the code length goes to infinity, and long codes bring delay and computation. For finite lengths, Polyanskiy, Poor and Verdú (2010) gave sharper bounds: at the same error rate, short codes sit further from capacity. {.take}

---

<span class="pk">Part 3 · Error-correcting codes</span><span class="pt">From nearly ten decibels down to a fraction of a decibel</span>Shannon proved that good codes exist. The next four chapters cover codes people actually built, each one encoded, noised and decoded live on this page. {#part3 .partx tag=div}

## Hamming codes: trading distance for correction {#ch7}

::: strings
toc: Hamming codes: trading distance for correction
:::

If codewords differ in at least d positions, you can correct fewer than d/2 errors, and the parity-check matrix works out directly where the error is. {.law}

In 1950 Hamming, fed up with the errors of relay computers at Bell Labs, devised the first code that could correct its own errors: 4 data bits plus 3 check bits. The site essay [[inside-a-phone#ecc|Ten Ideas Inside One Phone]] explains it with three circles. Here we use the view that all linear codes share today: the parity-check matrix H.

Number the 7 positions 1 to 7, and write the j-th column of H as j in binary. A valid codeword satisfies H·c = 0 (mod 2). If bit j flips on the way, the H·r computed from the received r is exactly column j of H, which is j in binary. The **syndrome** reports the position of the error directly.

::: diagram dg-ham keys=dg.ham
cap: Figure 3. Parity-check matrix H of the Hamming (7,4) code. Column j, read from top to bottom, is j in binary (three rows for 4, 2 and 1), and filled cells are 1. Positions 1, 2 and 4 appear in only one check each, so they hold the parity bits; 3, 5, 6 and 7 hold the data. If bit 5 flips on the way, the top and bottom checks fail, and reading from top to bottom gives 101, which is 5, the same syndrome shown in the model below.
aria: Diagram: a 3-by-7 parity-check matrix, where column j is j in binary; column 5 is circled in red
flip: Bit 5 flipped
par: Parity bits 1, 2, 4
data: Data bits 3, 5, 6, 7
syn: Syndrome 101 → bit 5
:::

::: lab ch7-model
model.title: Hamming (7,4): point at a bit and you flip it
model.how: The first row lets you change the 4 data bits. The second row shows the 7 received bits (the cyan boxes are the parity bits); a click flips that bit, turning it red. The matrix below lights up the columns where the received bit is 1. XOR-ing those columns row by row gives the syndrome.
row.data: Data (4 bits)
row.recv: Received (7 bits)
model.aria: Parity-check matrix H, three rows and seven columns; the lit columns are those where the received bit is 1
row.out: Decoded data
btn.clear: Clear all flips
btn.two: Try flipping two bits
read.s: Syndrome → position
read.flips: Bits flipped on the way
read.d: Minimum distance of the code
read.ok: Is the data right
mat.pos: Position
tile.data: Data bit {i}, now {v}
tile.recv: Received bit {i}, now {v}
unit.s0: 000 → none
unit.s: {s} → bit {pos}
unit.ok: right
unit.bad: {v} wrong
say.clean: No flips, the syndrome is 000, and the decoder does nothing. Any two of the 16 codewords differ in at least {d} positions.
say.one: Bit {pos} flipped. The syndrome is {s}, which is exactly {pos} in binary. The decoder flips it back and the data is intact.
say.two: {k} bits flipped. The syndrome {s} points to bit {pos}, so the decoder "corrects" a bit that was not wrong, and {bad} data bits end up wrong. A code with minimum distance 3 can only guarantee correcting one error.
say.miss: {k} bits flipped, and they happened to turn into another valid codeword. The syndrome is 000, so the decoder notices nothing, and {bad} data bits are wrong.
:::

Why exactly 3 check bits? 7 bits can form 2⁷ = 128 strings. There are 16 codewords, and each one together with its 7 neighbours one bit away gives 16 × 8 = 128, which tiles the space exactly with none left over. Such a code is called a **perfect code**. In geometric terms: the codewords are points in 7-dimensional space with minimum pairwise distance d = 3, and spheres of radius 1 centred on each codeword do not overlap. Correcting power is how large those spheres can be. On a channel with p = 0.01, the code brings the error rate per data bit down to about 8.7×10⁻⁴, at a rate of 4/7.

Caveat: Hamming codes suit only sporadic, independent errors. When a run of bits goes bad together (a scratched disc, a fading signal, a failing hard disk), they are not enough, and the code of the next chapter is needed. Single-error-correcting codes of the Hamming family still work inside computers today: the on-die ECC in every DDR5 memory chip is one ([[how-memory-talks#ch8|on-die ECC and side-band ECC]]). There are also check codes that only detect errors and do not correct them, such as the T10 PI that enterprise hard disks attach to every block ([[how-sas-works#ch8|8 extra bytes per block]]). On detecting an error, these trigger a re-read or report a failure. {.take}

## Reed–Solomon: polynomials over a finite field {#ch8}

::: strings
toc: Reed–Solomon: polynomials over a finite field
:::

k numbers determine a polynomial of degree less than k. Send its values at n points, drop any n − k of them, and the rest still let you recover it. {.law}

Two points determine a line, and three points determine a parabola. In general, k points determine a unique polynomial of degree less than k. In 1960 Reed and Solomon turned this into an error-correcting code. Treat the k data symbols as the coefficients of a polynomial, evaluate it at n distinct points, and send those n values. Receive any k of them, and you can solve for the polynomial, that is, for the data.

The trouble is that numbers in a computer must support division without rounding error. So these operations are not done over the real numbers but over a **finite field** GF(16) with only 16 elements (for where finite fields come from, see [[a-secret-in-public#mod|modular arithmetic and finite fields]]). Each element is a 4-bit binary number, written here as hexadecimal 0 to F. Addition is bitwise XOR. Multiplication treats the numbers as polynomials, multiplies them, and reduces the result modulo x⁴ + x + 1. The field has an element α whose 15 powers run through every non-zero element exactly:

::: html ch8-html
:::

In this field any non-zero element can serve as a divisor, and solving equations and interpolation work just as they do over the reals, only without error. For example, 7 × 9: 7 = α¹⁰ and 9 = α¹⁴, so the exponents add to 24, which is 9 modulo 15, and α⁹ = A (ten in decimal), so 7 × 9 = A. The code below is RS(15, 9): 9 data symbols, evaluated at the 15 points α⁰ through α¹⁴.

::: diagram dg-rs keys=dg.rs
cap: Figure 4. One codeword of RS(15, 9): 9 data symbols and 6 check symbols, each symbol being one element of GF(16) (4 bits). Each error at an unknown position (red) costs 2 check symbols; each erasure at a known position (grey) costs 1. As long as 2e + s ≤ 6, the data can be recovered. A run of bits that goes bad together falls into only one or two symbols, which is why RS is good at handling burst errors.
aria: Diagram: 15 cells in a row, the first 9 data and the last 6 check; below, the received codeword, with 2 cells in error and 2 cells lost
data: 9 data symbols
par: 6 check symbols
chan: After the channel:
err: e = 2 errors (positions unknown)
era: s = 2 erasures (positions known)
ok: 2e + s = 6 ≤ 15 − 9: full recovery still possible
:::

::: lab ch8-model
model.title: RS(15, 9): erase, corrupt, and recover
model.how: The first row holds the 9 data symbols; a click adds 1. The second row holds the 15 symbols sent. One click makes a symbol an "erasure" (dashed box: the receiver knows it was lost), a second click makes it an "error" (red: its value is changed, and the receiver does not know this), and a third click restores it. Decoding uses the Berlekamp–Welch method: solve a linear system over GF(16).
row.msg: Data (9)
row.cw: Sent (15)
row.out: Decoded data
btn.erase: Erase 3 at random
btn.err: Corrupt 1 at random
btn.clear: Restore all
read.s: Erasures s
read.e: Errors e
read.budget: 2e + s (limit 6)
read.ok: Recovered?
gf.label: α⁰ to α¹⁴:
tile.msg: Data symbol {i}, now {v}
tile.cw: Sent symbol {i}, {state}
state.ok: intact, value {v}
state.gone: erased
state.bad: changed to {v}
unit.ok: fully recovered
unit.wrong: decoded wrongly
unit.fail: cannot decode
say.clean: No erasures and no errors. This code can withstand 2e + s ≤ 6: for example, 6 erasures, or 3 errors, or 2 erasures plus 2 errors.
say.erase: {s} erased, no errors. The remaining {left} values are enough to interpolate the original polynomial, so the data is fully recovered.
say.fixed: {s} erased and {e} in error: 2e + s = {b}, which does not exceed 6. The decoder found the altered position (symbol {pos}), and the data is fully recovered.
say.wrong: 2e + s = {b}, which exceeds 6. The decoder gives an answer, but it is wrong and differs from the original data. Once the redundancy is used up, the code cannot detect the error.
say.fail: 2e + s = {b}, which exceeds 6. The decoder reports that it cannot decode. It does not give a wrong answer; it knows that it does not know.
:::

RS codes work symbol by symbol. If a symbol is damaged, whether one bit or four bits within it flipped, it counts as only one error, which makes RS naturally suited to burst errors. Practical systems use GF(256), where one symbol is one byte. QR codes use it (ISO/IEC 18004): its four error-correction levels can recover about 7%, 15%, 25% and 30% of the codewords. CDs use two interleaved layers of RS codes to cope with scratches. RAID 6 disk arrays use it so that two disks in the same group can fail at once without losing data. Distributed storage uses longer RS codes in place of three-copy replication, for example 10 data blocks with 4 check blocks ([[storage-over-a-network#ch9|replication and erasure coding]]). High-speed serial links also use it on the wire: 24G SAS uses RS(30, 26) with 4 check symbols for every 150 bits ([[how-sas-works#ch9|24G SAS encoding and error correction]]), and PCIe 6.0's FLIT splits data into three interleaved lanes, each able to correct one bad byte ([[how-pcie-works#ch10|FLIT mode and forward error correction]]). In flight, Voyager upgraded its coding to an RS code plus a convolutional code. RS codes are **maximum distance separable** codes: with n − k redundant symbols, they can exactly make up n − k erasures, and no more is possible.

Caveat: the code here has only 15 symbols. The deep-space communication standard uses RS(255, 223), with 255 bytes per block. The Berlekamp–Welch method is easier to explain, but engineering practice uses the Berlekamp–Massey algorithm with Forney's formula, which is faster and gives the same results. For how much of a QR code can be damaged, see [[how-qr-codes-work#ch6|How Do QR Codes Work?, chapter 6]]. {.take}

## Approaching the limit: belief propagation on sparse graphs {#ch9}

::: strings
toc: Approaching the limit: belief propagation on sparse graphs
:::

Split a long code into many small checks that each govern just a few bits, let them repeatedly exchange "how confident I am that you are 0", and the long code can work within a decibel or two of the Shannon limit. {.law}

The decoders for Hamming and RS codes both decide first and correct afterwards: each received voltage is judged 0 or 1, and only then are errors located. This throws information away. A bit received as +0.05 and one received as +1.3 are both judged 0, yet the first is nearly a guess. **Soft decisions** keep this confidence, expressed as the log-likelihood ratio L = ln[P(0)/P(1)]: a positive value leans towards 0, and the larger the absolute value, the more confident. Under Gaussian noise, L = 2y/σ², where y is the received voltage and σ² is the noise variance.

In 1960 Gallager proposed **low-density parity-check (LDPC) codes** in his doctoral thesis at MIT (published in a journal in 1962). The parity-check matrix is very sparse: each bit takes part in only three or four checks, and each check governs only a few bits. Drawn as a bipartite graph (a Tanner graph), one side is bits and the other is checks. In decoding, each check tells each of its bits: "given the opinions of the other bits under me, you should be this." Each bit adds these opinions to the evidence it received and passes the result back. This is **belief propagation** (the sum-product algorithm). What each bit is really doing is repeated [[bayes-updating#step1|Bayesian updating]]: the prior is the voltage it received, and the evidence is the opinions of the checks. Written in log-likelihood ratios, multiplication becomes addition. The idea was neglected for more than thirty years and was rediscovered by MacKay and Neal in the mid-1990s. Today the 5G data channel, Wi-Fi and DVB-S2 satellite television all use LDPC codes. SSD controllers use them too, often with soft decisions, to fight the bit errors that grow as flash wears ([[what-a-drive-is-made-of#ch5|why flash goes bad]]).

::: diagram dg-tanner keys=dg.tg
cap: Figure 5. Tanner graph: the top row is bits, the bottom row is checks, and lines show "this bit takes part in this check". Shown here are the three checks of the Chapter 7 Hamming code, each connecting 4 bits. Belief propagation sends messages back and forth along the lines. A bit tells a check: "without your input, the channel and the other checks make me this confident that I am 0." The check answers: "given the opinions of the other bits under me, you should be this." The LDPC graph is equally sparse but much bigger: the default code here has 1024 bits and 512 checks.
aria: Diagram: 7 circles on top representing bits, 3 squares below representing checks, each square connected to 4 circles
bits: Bits (variable nodes)
chk: Checks (each governs 4 bits)
:::

::: lab ch9-lab
bp.title: Belief propagation, round by round
bp.how: Above is the Tanner graph of a small LDPC code with only 32 bits and 16 checks. Dots are bits (green: currently judged right; red: wrong; the paler the colour, the less certain). Squares are checks (gold: not yet satisfied). Press "Next round" to take a step. The lower chart shows how many bit errors remain after each round, for a 1024-bit code at the same noise level.
bp.aria: Tanner graph: 32 bit nodes and 16 check nodes
bp.leg.right: Bits judged correctly
bp.leg.wrong: Bits judged wrongly
bp.leg.check: Unsatisfied checks
bp.aria2: Curve: bit errors remaining after each decoding round for the 1024-bit code
bp.ctl.eb: Eb/N₀
bp.btn.step: Next round
bp.btn.new: New noise frame
bp.read.it: Round
bp.read.wrong: Wrong bits in the small code
bp.read.unsat: Unsatisfied checks
bp.read.big: 1024-bit code: wrong bits
:::

Small codes are only there to make things visible. The real power comes from long codes: the longer the code, the more independent noise samples feed the "opinions" each bit receives. Below, a Monte Carlo simulation runs the page's own encoder and decoder. Each frame generates random data, encodes it, adds Gaussian noise, decodes, and counts errors. At each E<sub>b</sub>/N₀ it runs until 40 frames with errors have been collected, or until 1 million bits have been run. For the method itself, see [[monte-carlo|Monte Carlo]] on this site.

::: lab ch9-model
model.title: The waterfall of bit error rate: a curve the page computes itself
model.how: The curves appear point by point as the simulation runs. The random seed is fixed, so results are reproducible, and the simulation only runs while this chart is on screen. The grey line is uncoded BPSK (theoretical values, with simulated points on top). Cyan points are the kind of convolutional code Voyager uses (constraint length 7, rate 1/2, soft-decision Viterbi decoding). Gold points are an LDPC code of rate 1/2. The red dashed line is the Shannon limit at rate 1/2, 0.19 dB. Change to a longer code, or reduce the maximum number of decoding rounds, and watch the waterfall move. Pale points come from fewer than 10 frames with errors and are statistically rough. A hollow downward triangle means no error at all occurred, so the true value lies below it.
model.aria: Log-scale chart: bit error rate against Eb/N₀ for three schemes, and the Shannon limit
leg.unc: Uncoded BPSK
leg.conv: Convolutional code K = 7 + Viterbi
leg.ldpc: LDPC + belief propagation
leg.lim: Shannon limit at rate 1/2 (binary input)
ctl.n: LDPC block length n
ctl.it: Maximum decoding rounds
btn.pause: Pause
read.ldpc: LDPC needs for BER 10⁻⁴
read.conv: Convolutional code needs for BER 10⁻⁴
read.unc: Uncoded needs for BER 10⁻⁴
read.gap: LDPC's gap to the Shannon limit
bp.cv.x: Round
bp.cv.y: Bit errors
bp.unit.big: {a} → {b} ({it} rounds)
bp.say.start: Round 0 is a hard decision straight from the received voltages: in the small code {w} bits are wrong and {u} checks are unsatisfied. Press "Next round".
bp.say.running: Round {it}: {w} bits still wrong, {u} checks unsatisfied. Each bit's confidence comes from the voltage it received, plus the opinions passed back by the checks it sits in.
bp.say.ok: In round {it} all checks are satisfied, decoding stops, and all 32 bits are right.
bp.say.okstart: This frame has little noise: a hard decision on the voltages gets all 32 bits right and all checks are satisfied, so no iteration is needed. Press "New noise frame", or lower Eb/N₀.
bp.say.wrongcw: In round {it} all checks are satisfied, yet {w} bits are wrong: the decoder has converged to another valid codeword. With a code this short the codewords sit close together, so this happens more often.
bp.say.stuck: After {it} rounds, {u} checks are still unsatisfied. When the noise is too strong, belief propagation gets stuck or oscillates. Real systems set a limit on rounds (here 50), and when it is reached they declare the frame failed.
cv.x: Eb/N₀ (dB)
cv.y: Bit error rate
btn.resume: Resume
say.running: Simulation running: {pts}/{tot} points done, {bits} bits so far.
say.paused: Paused: {pts}/{tot} points done.
say.done: Done. To reach a bit error rate of 10⁻⁴, the LDPC code with block length {n} needs {l}, the convolutional code {c}, and uncoded {u}. The LDPC code is still {gap} short of the Shannon limit at rate 1/2.
say.nocross: Done. With at most {it} rounds, the LDPC code with block length {n} did not get the bit error rate below 10⁻⁴ within 3 dB. The convolutional code needs {c}.
:::

With the default block length of 1024 and at most 50 rounds, this LDPC code has a bit error rate of about 1.5×10⁻³ at 2 dB and about 9.3×10⁻⁵ at 2.5 dB. It reaches 10⁻⁴ at roughly 2.49 dB, a gap of 2.30 dB to the limit. At block length 4096 the rate drops to about 3.0×10⁻⁴ already at 1.75 dB, while block length 1024 is at 3.5×10⁻³ at the same point. At the same rate, the convolutional code is about 3.2×10⁻⁴ at 3 dB and needs 3.42 dB to reach 10⁻⁴. Uncoded BPSK needs 8.40 dB. The longer the code, the steeper the waterfall, and the further left it sits. Set the maximum number of decoding rounds to 5 and the waterfall shifts clearly to the right: belief propagation needs time for messages to spread across the graph.

The last stretch to the limit is covered in two ways. First, code length: industrial systems use thousands to tens of thousands of bits. Second, an irregular degree distribution, in which some bits take part in more checks, optimised by "density evolution". In 2001, the rate-1/2 LDPC code designed by Chung, Forney, Richardson and Urbanke had a theoretical threshold only 0.0045 dB from the Shannon limit for the binary-input Gaussian channel. As paraphrased in the paper's abstract, with a slightly simpler code and block length 10⁷ they were 0.04 dB from the limit at a bit error rate of 10⁻⁶. Before that, in 1993, Berrou and colleagues' turbo codes first reached a bit error rate of 10⁻⁵ at E<sub>b</sub>/N₀ = 0.7 dB (rate 1/2). That was about 0.5 dB from the binary-input limit (0.19 dB) and about 0.7 dB from the Shannon limit for unrestricted input (0 dB at rate 1/2), and it shook the whole field.

Caveat: the LDPC codes on this page are constructed at random. Each data bit takes part in 3 checks, and the check part uses the double-diagonal structure adopted by 802.11n and 5G. There is no optimised degree distribution, and block lengths are only a few hundred to a few thousand bits, which is why they sit a decibel or two from the limit. Each point runs at most one million bits, so the "error floor" that may appear below 10⁻⁶ cannot be seen. {.take}

## Polar codes: sorting the channel into good and bad {#ch10}

::: strings
toc: Polar codes: sorting the channel into good and bad
:::

Combine two identical channels cleverly and you get one better and one worse. Recurse, and nearly every sub-channel becomes either perfect or completely useless, and the share that is perfect is exactly the capacity. {.law}

In 2009 Arıkan published the first code *proved* to reach the capacity of symmetric channels, with encoding and decoding each needing only N log N operations. The idea is astonishingly simple. Take the erasure channel as an example: each bit is erased with probability ε (the receiver gets a "?"), and otherwise arrives unchanged, so its capacity is 1 − ε. Encode two bits u₁ and u₂ as x₁ = u₁ ⊕ u₂ and x₂ = u₂, send them, and decode in order: first u₁, then u₂ given u₁.

u₁ sees a channel with erasure probability 2ε − ε² (it can be recovered only if both bits arrive)<br>u₂ sees a channel with erasure probability ε² (it is lost only if both are erased)<small>The two sub-channels' capacities still add up to 2(1 − ε): the capacity has not increased, only been redistributed. Repeating for n levels gives N = 2ⁿ sub-channels.</small> {#eq .eq tag=div}

Recursing this 2×2 transform layer by layer, some sub-channels get better and better (erasure probability tends to 0) and others get worse (tends to 1). When encoding, the data goes onto the good sub-channels, and the bad ones are filled with 0s known to both sender and receiver. These are called **frozen bits**. For the erasure channel, the erasure probability of each sub-channel can be computed exactly, and here it is.

::: diagram dg-polar keys=dg.pol
cap: Figure 6. The smallest step of polarisation (example ε = 0.5). Send x₁ = u₁ ⊕ u₂ and x₂ = u₂, each passing through the same erasure channel W. Decoding u₁ first requires both to arrive, so its erasure probability rises to 2ε − ε² = 0.75. Decoding u₂ knowing u₁ needs only one of the two, so its erasure probability falls to ε² = 0.25. The average is still 0.5: the capacity is unchanged, only split into one good and one bad. Recursing this step n levels gives the model below.
aria: Diagram: u₁ and u₂ pass through an XOR, becoming x₁ and x₂, each passing through an erasure channel W
w: Each W: erasure probability ε = 0.5
bad: Channel seen by u₁: erasure 0.75 (worse)
good: Channel seen by u₂: erasure 0.25 (better)
:::

::: lab ch10-model
model.title: Channel polarisation
model.how: Drag the erasure probability ε and the number of levels n (the number of sub-channels is N = 2ⁿ). The curve shows all sub-channels' erasure probabilities sorted from smallest to largest: the horizontal axis is the share of sub-channels, and the vertical axis is the erasure probability. Grey is the curve for fewer levels. The larger N, the more the curve looks like a step, and the position of the step is the capacity 1 − ε.
model.aria: Curve chart: sorted sub-channel erasure probabilities, which turn into a step as the number of levels grows
leg.now: Current N
leg.prev: Smaller N
leg.cap: Capacity 1 − ε
ctl.eps: Erasure probability ε
ctl.n: Levels n
read.good: Nearly perfect (erasure < 1%)
read.bad: Nearly useless (erasure > 99%)
read.mid: Not yet separated
read.cap: Capacity 1 − ε
cv.x: Share of sub-channels (sorted good to bad)
cv.y: Erasure probability
unit.n: {n} (N = {N})
say: At N = {N}, {good} of the sub-channels have erasure below 1%, {bad} have erasure above 99%, and {mid} are still not separated. The nearly perfect share is moving towards the capacity {cap}, but it takes a very large N to get close.
say.one: At N = 2 there is only one combination: one sub-channel has erasure probability {z1}, the other {z0}. Not yet "perfect" or "useless", but already one good and one bad.
:::

At ε = 0.5 and N = 1024, 37.3% of the sub-channels are already nearly perfect. At N = 2²⁰ (about one million) it is 48.1%, still short of 50%. So polar codes do not dominate at short block lengths, and practical systems make up for it with successive-cancellation list decoding plus a CRC check (Tal and Vardy, 2015). 5G NR uses polar codes for control information (downlink control information, DCI; the broadcast channel, BCH; and part of the uplink control information), and LDPC codes for the data channel (3GPP TS 38.212). For general noisy channels there is no such exact formula for how good each sub-channel is. It has to be estimated by density evolution or a Gaussian approximation. The 5G standard simply gives a fixed reliability-ranking table.

Caveat: only the erasure channel is computed here, because its polarisation has an exact recursion. The plot shows each sub-channel's erasure probability, not the error rate of the whole code. {.take}

---

<span class="pk">Part 4 · Putting bits on waves</span><span class="pt">How spectral efficiency is earned</span>The codes so far all transmit one bit per symbol. To push up the bits per hertz, either each symbol has to carry more bits, or several spatial channels must be opened at once. {#part4 .partx tag=div}

## Modulation: several bits per symbol {#ch11}

::: strings
toc: Modulation: several bits per symbol
:::

The more points in the constellation, the more bits each symbol carries, but the closer the points sit and the higher the SNR needed: each extra 2 bits costs roughly 6 dB more. {.law}

The most common way to turn bits into radio waves is quadrature amplitude modulation (QAM): each symbol is a point in the complex plane, set by an in-phase and a quadrature amplitude. 16-QAM has a 4×4 grid of points and carries 4 bits per symbol; 1024-QAM has a 32×32 grid and carries 10 bits. How the carrier carries these points out is covered on the site in [[modulation#step1|Modulation and frequency shifting]]; for the complex plane, see [[complex-numbers|Complex numbers]].

At fixed average power, more points means adjacent points sit closer together, and the same noise more easily pushes a point onto its neighbour. Each extra 2 bits multiplies the number of points by 4 and roughly halves the spacing, so to keep the same error rate the SNR must rise by about 6 dB. Wired links do the same accounting. PCIe 6.0 moved from two levels to four-level PAM4, which carries one more bit per symbol, but the eye height is only a third ([[how-pcie-works#ch9|PAM4 and the eye diagram]]). USB4 Version 2 compromises with three-level PAM3, packing 11 bits into every 7 symbols ([[how-thunderbolt-works#ch5|PAM3 and the 3+1 asymmetric mode]]).

::: lab ch11-model
model.title: Constellation diagram: same noise, different number of points
model.how: Choose the number of points in the constellation and drag the SNR per symbol, E<sub>s</sub>/N₀. Grey dots are the ideal positions. Coloured dots are the 2000 symbols received after noise is added (fixed random seed), and the red ones were judged to be a different point.
model.aria: Constellation diagram: ideal points and the points received after noise
ctl.m: Number of points M
ctl.snr: SNR Es/N₀
read.bits: Bits per symbol
read.ser: Symbol error rate (simulated)
read.exact: Symbol error rate (formula)
read.need: Needed to reach 10⁻³ uncoded
:::

Without coding, reaching a symbol error rate of 10⁻³ takes 10.3 dB for QPSK (4 points), 24.0 dB for 64-QAM, 36.1 dB for 1024-QAM and 42.2 dB for 4096-QAM. Practical systems always add an error-correcting code, which lowers the SNR needed by a good margin, but the rule that each extra 2 bits costs about 6 dB still holds. The bottleneck of high-order QAM is often not the channel but the transceiver itself. Wi-Fi 7's 4096-QAM requires the transmitter's error vector magnitude (EVM) to be no worse than −38 dB, meaning the distortion the transmitter itself creates must be more than 6000 times weaker than the signal.

::: diagram dg-amc keys=dg.amc
cap: Figure 7. One cycle of adaptive modulation (schematic, not to time scale). The base station sends a reference signal, and the phone measures the SNR and reports, via the CQI table, the highest tier it can handle (the standard requires that at this tier the block error rate stays at or below 10%). The base station chooses the QAM order and code rate accordingly, then fine-tunes the margin from the ACK/NACK the phone returns, keeping the error rate around 10%. The report always lags by a few milliseconds, and the faster the channel changes, the more that delay matters.
aria: Schematic: four messages between base station and phone: reference signal, CQI report, data, ACK or NACK
bs: Base station
ue: Phone
ref: Reference signal (pilot)
meas: Measure SNR, look up CQI table
cqi: Report CQI: highest tier it can handle
data: Send data with that tier's QAM and code rate
ack: ACK / NACK
olla: Fine-tune margin from the NACK ratio
loop: Repeats periodically
:::

::: lab ch11-lab
am.title: Adaptive modulation: the choice a phone makes every half millisecond
am.how: This is a 1-second Rayleigh fading channel (Clarke model, carrier 3.5 GHz), with one slot every 0.5 ms. The base station chooses modulation and code rate from a 15-tier table specified by 3GPP (QPSK up to 1024-QAM), based on the SNR the phone reports. The report is delayed: the faster the person moves, the faster the channel changes, and the more out of date the report becomes. When "outer loop" is ticked, the base station leaves margin automatically according to how many errors occur, holding the block error rate at 10%.
am.aria: Curve chart: actual SNR over one second, the SNR needed by the chosen tier, and the slots in error
am.leg.snr: Actual SNR
am.leg.req: SNR needed by the chosen tier
am.leg.fail: Block in error
am.ctl.snr: Average SNR
am.ctl.v: Speed
am.ctl.d: Reporting delay
am.ctl.olla: Outer-loop margin adjustment
am.read.t: Actual throughput (bit/s/Hz)
am.read.sh: Average Shannon limit (bit/s/Hz)
am.read.bl: Block error rate
am.read.top: Slots using 256 or 1024-QAM
say.ok: {M}-QAM at {snr} dB: {e} of 2000 symbols were wrong (the formula gives an error rate of {ex}). This SNR is enough for it. Uncoded, reaching 10⁻³ would need {need}.
say.bad: {M}-QAM at {snr} dB got {e}/2000 symbols wrong, an error rate of {ser}: the points are too close together, and the noise pushed them across the boundaries. Reaching 10⁻³ uncoded would need {need}. With an error-correcting code it can be a few decibels less.
am.cv.x: Time (ms)
am.cv.y: SNR (dB)
am.unit.v: {v} km/h
am.unit.d: {v} slots ({ms} ms)
am.say.olla: At {v} km/h with a report {ms} ms late, average throughput is {t} bit/s/Hz, which is {pct} of the average Shannon limit {sh}. The outer loop holds the block error rate at {bl}, at the cost of an average of about {off} extra margin.
am.say.ollaless: At {v} km/h with a report {ms} ms late, average throughput is {t} bit/s/Hz, which is {pct} of the average Shannon limit {sh}, and the block error rate is {bl}. The channel is slower and the report is fresh. Each tier already costs 2 dB more, and the outer loop instead lowered the average margin by {off} and chose bolder tiers.
am.say.noolla: Without margin adjustment, at {v} km/h with a report {ms} ms late, the block error rate is {bl} and throughput is {t} bit/s/Hz. Once the report is out of date, the base station often picks a tier that is too high for a channel that has already got worse.
:::

With the default settings (average 20 dB, walking at 3 km/h, report 2 ms late), throughput is 4.25 bit/s/Hz, against an average Shannon limit of 5.77. The gap is partly coding and the discrete tiers (here each tier is assumed to need 2 dB more SNR than the Shannon formula), and partly fading. Raising the speed to 30 km/h with the same report delay drops throughput to 2.61. The top tier of this table (TS 38.214, CQI table 4) is 1024-QAM at code rate 948/1024, a spectral efficiency of 9.2578 bit/s/Hz. By the Shannon formula it needs an SNR of at least 27.9 dB.

Caveat: "succeeds above the required SNR, fails below it" is a threshold approximation. Real block error rates change smoothly. The 2 dB extra margin per tier is an assumption of this page, not a figure from the standard, which only requires that the reported tier keep the block error rate at 10% or below. There is one antenna and one user here, with no scheduling. {.take}

## Multiple antennas: parallel channels in space {#ch12}

::: strings
toc: Multiple antennas: parallel channels in space
:::

When both ends use several antennas and the surroundings scatter richly enough, capacity grows in proportion to min(transmit antennas, receive antennas), not merely with the logarithm of power. {.law}

Chapter 5 said that adding power only makes capacity grow logarithmically. There is another route: at the same frequency and the same time, use several antennas to send several different streams of data. Radio waves in a city bounce back and forth between buildings, and the path between each pair of transmit and receive antennas is different. It is these differences that let the receiver separate the streams.

C = log₂ det(I + (SNR/n<sub>t</sub>)·H Hᴴ) = Σ<sub>i</sub> log₂(1 + (SNR/n<sub>t</sub>)·λ<sub>i</sub>)<small>H is the n<sub>r</sub> × n<sub>t</sub> complex channel matrix, each element being the gain between one pair of antennas. The λ<sub>i</sub> are the eigenvalues of H Hᴴ (the squares of the singular values of H). Each λ<sub>i</sub> is an independent "spatial channel", and there are at most min(n<sub>t</sub>, n<sub>r</sub>) of them. When the transmitter does not know the channel, power is shared equally among the antennas (Telatar 1999; Foschini and Gans 1998). For eigenvalues, see [[eigenvectors#step1|Eigenvalues and eigenvectors]] on the site.</small> {#eq .eq tag=div}

The model below draws 200 random channel matrices each time (each element is an independent complex Gaussian number, representing a richly scattering environment), computes the eigenvalues of H Hᴴ for each matrix with the Jacobi method, and averages the capacity.

::: diagram dg-mimo keys=dg.mimo
cap: Figure 8. 2 transmit by 2 receive (schematic, not to scale). Each pair of transmit and receive antennas has a complex gain hᵢⱼ (receive antenna i, transmit antenna j), arranged in a matrix H. With rich scattering the four paths are all different, both singular values of H are sizeable, and the receiver can separate the two streams, as if two parallel channels had been opened in the same band. In line-of-sight propagation, H is close to rank 1 and only one channel remains.
aria: Schematic: two transmit antennas on the left and two receive antennas on the right, the four paths labelled h₁₁, h₁₂, h₂₁, h₂₂
tx: Transmit
rx: Receive
svd: SVD: two parallel channels
:::

::: lab ch12-model
model.title: Capacity from the singular values of a random matrix
model.how: Drag the number of transmit antennas, the number of receive antennas and the SNR. The upper chart shows average capacity against SNR: gold is the current configuration, grey is one transmit and one receive antenna. The lower chart shows the gain λ<sub>i</sub> of each spatial channel for one random channel.
model.aria: Upper chart: average capacity against SNR. Lower chart: the gains of each spatial channel for one random channel
leg.now: Current antenna setup
leg.siso: One transmit, one receive
leg.gains: Channel gains λᵢ for one random channel
ctl.nt: Transmit antennas nₜ
ctl.nr: Receive antennas nᵣ
ctl.snr: SNR
btn.new: Draw another channel
read.c: Average capacity (bit/s/Hz)
read.siso: Average capacity, one transmit and one receive
read.x: Multiple of the one-by-one case
read.slope: Extra per 3 dB of SNR
cv.x: SNR (dB)
cv.y: bit/s/Hz
cv.g: λᵢ
say: {nt} transmit, {nr} receive, {snr} dB: average capacity {c} bit/s/Hz, which is {x} times the one-by-one case. At high SNR each extra 3 dB adds about {slope} bit/s/Hz, approaching min({nt}, {nr}) = {m}: each spatial channel adds one more bit/s/Hz per 3 dB.
say.one: {nt} transmit, {nr} receive: only 1 spatial channel. The extra antennas just make the signal stronger and steadier (array gain and diversity). Average capacity is {c} bit/s/Hz, which is {x} times the one-by-one case, and each extra 3 dB still adds only about {slope}.
:::

At 4 transmit by 4 receive and 20 dB, the average capacity is 21.98 bit/s/Hz, against 5.86 for one-by-one, about 3.75 times. Adding another 3 dB from 20 dB, the 4×4 gains about 3.72 bit/s/Hz, while one-by-one gains only about 0.97. This is why Wi-Fi and 5G keep adding antennas: without more spectrum and without multiplying power, capacity can be multiplied. The precondition is that the environment has enough scattering and the receiver knows the channel. The "massive MIMO" of 5G base stations uses dozens to hundreds of antennas to serve several users at once.

Caveat: i.i.d. Rayleigh matrices represent the most ideal scattering environment. Real antennas are correlated, and in a line-of-sight channel the matrix is close to rank 1, leaving far fewer spatial channels. The calculation here assumes the receiver knows H exactly and the transmitter does not. {.take}

## Where the frontier is {#ch13}

::: strings
toc: Where the frontier is
:::

The best codes are now less than a decibel from the Shannon limit. The remaining growth comes mainly from more spectrum, more antennas and more fibre cores, rather than from better codes. {.law}

Each item below is dated and sourced. The source URLs and access dates are listed in BRIEF.md under this page's contents. The labels mean: <span class='tag est'>Established</span> is proven mathematics or a published standard; <span class='tag demo'>Demonstrated</span> is an experiment or product that someone built at a given time; <span class='tag claim'>Claimed by a party</span> is an interested party's statement, plan or target; <span class='tag open'>Open</span> is a question still under debate.

::: lab ch13-model
model.title: How many decibels from the limit
model.how: For rate 1/2 and binary modulation, this shows how many decibels above the Shannon limit (0.19 dB) the E<sub>b</sub>/N₀ needed to reach the bit error rate shown in the chart is. Green values come from papers; gold is the result that Chapter 9 of this page has just produced (not shown until the simulation has finished).
model.aria: Bar chart: gap in decibels between several codes and the Shannon limit
leg.est: Papers (theoretical threshold or large-scale simulation)
leg.demo: First demonstration
leg.page: This page's simulation
cv.x: Distance from the Shannon limit (dB)
bar.chung: LDPC threshold (Chung et al. 2001)
bar.chungsim: LDPC, block length 10⁷, BER 10⁻⁶ (2001)
bar.turbo: Turbo code, BER 10⁻⁵ (1993)
bar.ldpc: This page's LDPC (n = {n}), BER 10⁻⁴
bar.conv: This page's convolutional code K = 7, BER 10⁻⁴
say.pending: Once the Chapter 9 simulation finishes, the gaps of the two codes on this page will be added here.
say.done: The LDPC code with block length {n} on this page is {gap} from the limit at BER 10⁻⁴, and the convolutional code is {cgap}. Most of the gap comes from block length and degree distribution: the same family of codes, at block length 10⁷ with an optimised degree distribution, is only 0.04 dB from the limit in simulation.
:::

### Codes and modulation in standards {#h.std .sub .frh}

{.facts}
- <span class="tag est">Established</span>5G NR's shared channels (uplink and downlink) and its paging channel use LDPC codes, with two "base graphs": base graph 1 for large blocks and high code rates (maximum information block 8448 bits), and base graph 2 for small blocks and low code rates. Downlink control information (DCI) and the broadcast channel (BCH) use polar codes; uplink control information uses polar codes or short block codes. <span class="when">As of July 2026 · 3GPP TS 38.212 V19.4.0, tables 5.3-1 and 5.3-2</span> {#fr.std1}
- <span class="tag est">Established</span>The top tier of table 4 of the 5G NR channel quality (CQI) table: 1024-QAM, code rate 948/1024, spectral efficiency 9.2578 bit/s/Hz per layer. The tier a terminal reports must keep the block error rate at 10% or below. By the Shannon formula this tier needs an SNR of at least 27.9 dB. <span class="when">As of September 2026 · 3GPP TS 38.214 V19.5.0, table 5.2.2.1-5 and section 5.2.2.1</span> {#fr.std2}
- <span class="tag est">Established</span>Wi-Fi 7 (IEEE 802.11be-2024): 320 MHz channels in the 6 GHz band, 4096-QAM. A single spatial stream with MCS 13 (4096-QAM, code rate 5/6) and a 0.8 μs guard interval gives 2882 Mbit/s, and the nominal peak for 16 streams is about 46.1 Gbit/s. The standard was approved on 26 September 2024 and published on 22 July 2025. <span class="when">IEEE 802 (approval date); Liu et al., arXiv:2309.15951 v3 (publication date); Wi-Fi Alliance Wi-Fi CERTIFIED 7 page; HPE Aruba 802.11be rate table (accessed November 2026)</span> {#fr.std3}
- <span class="tag est">Established</span>4096-QAM requires the transmitter's EVM to be no worse than −38 dB. 1024-QAM in 802.11ax is −35 dB, and 802.11ac is −32 dB. <span class="when">IEEE 802.11 TGbe working group mailing list (−38 dB); test documents from NI and Keysight (−35 and −32 dB); accessed December 2026, none of them the standard text</span> {#fr.std4}
- <span class="tag est">Established</span>DVB-S2 satellite broadcasting (LDPC plus BCH) is within about 0.7 to 1 dB of the modulation-constrained Shannon limit under quasi-error-free conditions, depending on the transmission mode. The extended DVB-S2X adds more code rates and constellations up to 256APSK. <span class="when">ETSI EN 302 307-1 V1.4.1, section 1 (the standard's own description, text accessed December 2026); ETSI EN 302 307-2 V1.3.1</span> {#fr.std5}
- <span class="tag claim">Claimed by a party</span>Coherent optical modules: Ciena's WaveLogic 6 Extreme carries 1.6 Tb/s on a single wavelength at a symbol rate of up to about 200 GBd, shipping from October 2024 according to Ciena. In an interview, Ciena's Kim Roberts said that, in linear performance terms, coherent modems are already close to the limit, "within a couple of dB". <span class="when">Gazettabyte interview with Ciena (about April 2023); Ciena product datasheet; Fierce Network coverage</span> {#fr.std6}

### Optical fibre: capacity records and the "nonlinear Shannon limit" {#h.fibre .sub .frh}

{.facts}
- <span class="tag demo">Demonstrated</span>Total capacity record for a single fibre: 22.9 Pb/s, using a 38-core fibre with 3 modes per core (114 spatial channels), over 13 km, with 18.8 THz of bandwidth and polarisation-multiplexed 256-QAM. NICT, Eindhoven University of Technology and the University of L'Aquila, a post-deadline paper at ECOC 2023. <span class="when">Published 5 October 2023 · NICT press release (30 November 2023)</span> {#fr.fibre1}
- <span class="tag demo">Demonstrated</span>Long distance: 1.02 Pb/s over 1808 km on a 19-core coupled fibre whose cladding is still the standard 0.125 mm in diameter, a capacity-distance product of 1.86 Eb/s·km. NICT and Sumitomo Electric, a post-deadline paper at OFC 2025. <span class="when">Published 3 April 2025 · NICT press release (29 May 2025)</span> {#fr.fibre2}
- <span class="tag demo">Demonstrated</span>Ordinary single-mode fibre already in the ground: 450 Tb/s was sent over a 39 km stretch of live fibre in London (GMI estimate), using 42.4 THz across the O, E, S, C and L bands. That is more than four times a usual commercial system (about 10 THz), at an average of 10.6 bits per hertz (both polarisations combined). NICT, University College London and others, a post-deadline paper at OFC 2026. <span class="when">Published 19 March 2026 · NICT press release (1 June 2026)</span> {#fr.fibre3}
- <span class="tag open">Open</span>The "nonlinear Shannon limit": the more power in a fibre, the stronger the inter-channel interference caused by the Kerr effect. With today's common models and transceivers, the achievable rate peaks at some optimal power, rather than growing logarithmically forever as in the formula of Chapter 5 (Essiambre et al., 2010). But this is the rate a particular scheme can reach, not a proven capacity. Kramer, Yousefi and Kschischang (2015) showed that under the standard fibre propagation model the capacity upper bound is still log(1 + SNR), so nonlinearity brings no gain. Whether capacity will eventually decline because of nonlinearity remains unresolved. <span class="when">Essiambre et al., J. Lightwave Technol. 28(4):662, 2010; Kramer, Yousefi, Kschischang, arXiv:1503.07652, 2015</span> {#fr.fibre4}

### Next generation: 6G and Wi-Fi 8 {#h.next .sub .frh}

{.facts}
- <span class="tag claim">Claimed by a party</span>The ITU's IMT-2030 (6G) framework lists peak rates of 50, 100 and 200 Gbit/s as "possible examples", with spectral efficiency 1.5 to 3 times that of 5G. These are examples, not requirements. <span class="when">ITU-R M.2160-0 (November 2023) · original text accessed December 2026</span> {#fr.next1}
- <span class="tag claim">Claimed by a party</span>3GPP's first 6G release is Release 21: the specifications are to be written between March 2027 and the end of 2028. According to Ericsson's June 2026 account, 3GPP has agreed to use CP-OFDM for the downlink, with modulation based on uniform QAM, and 5G's channel codes "will be largely reused". <span class="when">Ericsson blog (June 2026); Qualcomm Release 21 milestone (June 2026, search snippet only)</span> {#fr.next2}
- <span class="tag claim">Claimed by a party</span>Wi-Fi 8 (IEEE 802.11bn, "ultra-high reliability") is still a draft, and its main aim is reliability rather than higher peak rates: lower latency and fewer dropped packets. Draft 2.0 passed the working group vote in September 2026, with final working-group approval projected for March 2028. On 27 October 2026, Intel and Broadcom demonstrated interoperability based on the draft in London. <span class="when">IEEE ComSoc technical blog (30 October 2026)</span> {#fr.next3}

### The compression frontier: large models, learned codecs and DNA {#h.comp .sub .frh}

{.facts}
- <span class="tag demo">Demonstrated</span>Large language models as compressors: DeepMind's Chinchilla 70B (trained mainly on text), combined with arithmetic coding, compressed ImageNet image patches to 43.4% of their original size and LibriSpeech audio to 16.4%, beating PNG (58.5%) and FLAC (30.3%). The comparison does not count the size of the model itself. <span class="when">Delétang et al., "Language Modeling Is Compression", arXiv:2309.10668 (September 2023, revised March 2024)</span> {#fr.comp1}
- <span class="tag demo">Demonstrated</span>The Hutter Prize (lossless compression of enwik9, 1 GB of Wikipedia text, with the size of the compressor itself counted): as of 24 July 2026 the record is Vladimir Ivanov's fx2-cmix-T, at 100,424,672 bytes, about 0.80 bits per byte. <span class="when">prize.hutter1.net (accessed 11 November 2026)</span> {#fr.comp2}
- <span class="tag est">Established</span>The first "learned" image coding international standard: JPEG AI (ISO/IEC 6048-1:2025, published 2025). The bitrate savings reported during development, relative to VVC intra coding, were about 8% to 29%, depending on configuration and complexity. <span class="when">ISO standards catalogue; JPEG committee 100th meeting report (August 2023)</span> {#fr.comp3}
- <span class="tag demo">Demonstrated</span>Neural audio codecs: SoundStream (Google, 2021) at 3 kbit/s had subjective quality above Opus at 12 kbit/s, close to EVS at 9.6 kbit/s. <span class="when">Zeghidour et al., arXiv:2107.03312 (July 2021)</span> {#fr.comp4}
- <span class="tag demo">Demonstrated</span>DNA storage: the DNA Fountain method (Erlich and Zielinski, 2017) read back complete data at a density of 215 PB per gram of DNA, an average of about 1.6 bits per base. Each base can carry at most 2 bits, and after biochemical constraints the authors estimated a ceiling of about 1.8 bits. Cost and read/write speed remain the main obstacles. <span class="when">Science 355:950 (2017), doi:10.1126/science.aaj2038; Columbia University press release</span> {#fr.comp5}
- <span class="tag claim">Claimed by a party</span>The French company Biomemory says it plans to launch the first commercial end-to-end DNA storage products (writing, storage and reading) by the end of 2026. <span class="when">TechRadar interview with Biomemory (7 March 2026)</span> {#fr.comp6}

Taken together: **on a single channel, coding is already close to the finish line**. The LDPC code in the paper is 0.04 dB from the limit, and standard codes such as DVB-S2 are 0.7 to 1 dB from it. Growth from here comes mainly from three multipliers: wider spectrum (millimetre waves, terahertz, and all the fibre bands from O to L), more spatial channels (massive MIMO, multi-core fibre), and higher SNR (denser base stations, better amplifiers). Each is limited by physics and cost, not by Shannon.

The facts in this chapter will go out of date. They were checked as of November 2026, and some entries were re-verified against the original text in December 2026. Which items are laboratory or field demonstrations and which are products is marked in the labels. The records differ in their conditions (single-core or multi-core, how far they were sent, GMI estimate or actual decoding), so they cannot be compared directly. {.take}

## Reading a spec sheet {#ch14}

::: strings
toc: Reading a spec sheet
:::

For any "… Gbit/s" figure, first ask three questions: how wide the spectrum is, how many spatial channels there are, and how high the SNR is. The Shannon formula will tell you whether the number is possible. {.law}

Next time you see a router box, an operator's launch event, or a news story about a "speed record", read it this way:

{.plain .qs}
1. **What are the bandwidth and the number of spatial streams?** Rate ÷ (bandwidth × spatial streams) is the spectral efficiency it claims. A figure above 10 bit/s/Hz per stream either comes from an extremely high SNR or has other things counted in. {#q1}
2. **What SNR does this spectral efficiency need?** Shannon says at least 2<sup>η</sup> − 1, as a linear ratio. η = 9 needs 27.1 dB, and η = 12 needs 36.1 dB: such figures are only possible when the receiver is very close and there is almost no interference. {#q2}
3. **Is this a peak, an average or a measured figure?** Good systems sit one or two decibels from the Shannon limit, before pilot and guard-interval overheads. If a figure exceeds the limit, the conditions must have been left out. {#q3}

::: lab ch14-model
model.title: Shannon limit checker
model.how: Adjust the bandwidth, the number of spatial streams, the SNR and the rate you see, or click an example.
preset.wifi: Wi-Fi 7's 46 Gbit/s
preset.nr: 5G: 100 MHz, 4 layers, top tier
preset.ad: A made-up advertisement
ctl.b: Bandwidth
ctl.n: Spatial streams
ctl.snr: SNR
ctl.claim: Claimed rate
read.bound: Shannon limit
read.claim: Claimed spectral efficiency (per stream)
read.need: Minimum SNR needed to reach it
read.share: Claim as a share of the limit
say.ok: {claim} with {n} streams and {b} bandwidth is equivalent to {eta} bit/s/Hz per stream, needing an SNR of at least {need}. At the {snr} dB you entered, the limit is {bound}, and the claimed figure is {share} of it: physically plausible.
say.tight: {claim} with {n} streams and {b} bandwidth is equivalent to {eta} bit/s/Hz per stream. At {snr} dB the limit is {bound}, and the claimed figure is already {share} of it, hugging the limit. Real systems have overheads from pilots, guard intervals and coding, so this is hard to achieve.
say.over: {claim} exceeds the Shannon limit of {bound} (it is {share} of it). With {b} bandwidth, {n} streams and {snr} dB it is impossible: either the SNR would need to be {need}, or the conditions have not been fully stated.
:::

The first example: Wi-Fi 7's 46 Gbit/s is the nominal peak for 16 spatial streams, 320 MHz and 4096-QAM. The Shannon limit computed at 38 dB (the EVM ceiling of the transmitter) is 64.6 Gbit/s, so it is plausible. But it requires 16 antennas at each end, which a phone cannot have. A less dramatic version of the third example is also common: adding up the peaks of several bands and several antennas and printing the total in the most prominent place on the box. The Shannon formula will not tell you whether a device is good to use, but it can tell you whether a figure describes something physics does not allow.

Compression's floor is entropy, and transmission's ceiling is capacity. Both measure *uncertainty*. Today's codes are already within a fraction of a decibel to one decibel of a single channel's limit, so the next doubling of rate has to be sought in *more hertz, more antennas and more fibre cores*. {#sum .sum tag=div}

Related pages on the site: [[entropy|Entropy]] (the foundation of Chapters 1–3), [[how-a-chatbot-writes|How a Chatbot Writes a Sentence]] (Chapter 3: a language model is a predictor), [[inside-a-phone#radio|Ten Ideas Inside One Phone]] (distance and SNR, Hamming codes), [[modulation|Modulation and frequency shifting]] (Chapter 11), [[eigenvectors|Eigenvalues and eigenvectors]] (Chapter 12), [[monte-carlo|Monte Carlo]] (the simulation method in Chapter 9), and [[how-pcie-works|How PCIe doubles each generation]] (PAM4 and forward error correction on wired links). How electromagnetic waves cross empty space, and how the link budget is worked out term by term, is the subject of [[what-travels-through-empty-space|What Is Actually Travelling When a Signal Crosses Empty Space]]. What happens to bits after they leave the wire (routing, queuing and retransmission) is the subject of How a Web Page Arrives, an essay still being written. {#links style="margin-top:2em"}

::: footer wrap=none
How Much a Wire Can Carry · knowledge.integ.life<br>Written by Claude Code (claude-opus-5-5) in November 2026. In December 2026 another Claude Code (claude-opus-5-5) session converted it to the site template, re-checked Chapter 13's sources and added the diagrams.<br>Models on this page: Shannon's 1951 letter-guessing bounds; n-gram models with Witten–Bell smoothing; Huffman codes; integer arithmetic coding (Witten, Neal and Cleary 1987); pigeonhole counting; mutual information and capacity of the binary symmetric channel; the Shannon–Hartley formula and the Friis link budget (the Voyager 2 1996 design table, NASA JPL DESCANSO Volume 4); repetition codes; the Shannon bound on E<sub>b</sub>/N₀ and binary-input AWGN capacity; the Hamming (7,4) code; RS(15, 9) over GF(16) with Berlekamp–Welch decoding; the constraint-length-7 convolutional code with Viterbi decoding; LDPC codes with a double-diagonal structure and sum-product belief propagation; Arıkan polarisation on the erasure channel; symbol error rates of square QAM; adaptive modulation over Clarke Rayleigh fading (3GPP TS 38.214 CQI table 4) with outer-loop margin adjustment; and the capacity of independent Rayleigh MIMO channels (Telatar 1999). All random processes use fixed seeds.<br>Text corpus: Lewis Carroll, *Alice's Adventures in Wonderland* (1865, public domain, Project Gutenberg eBook no. 11), keeping only the 26 letters and the space.<br>Sources, URLs and access dates for each fact in Chapter 13 are in BRIEF.md under this page's contents.
:::

