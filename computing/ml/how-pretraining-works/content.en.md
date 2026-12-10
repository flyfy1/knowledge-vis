---
lang: en
title: What Pretraining Teaches a Language Model · A Hands-on Essay
desc: Pretraining practises one thing: guessing the next token. This essay starts with how the data is gathered, cleaned, deduplicated and mixed; then why predicting well is the same as compressing well, and why that one exercise forces a model to learn grammar, facts and patterns of reasoning; how training is spread over tens of thousands of chips, and how big a model should be for how much text; where knowledge sits inside the network and why rare facts are learned poorly; and what is still missing after pretraining, and which way to add new knowledge. Five small models you can run, then the frontier and the open questions.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.bits: {v} bits
u.x: {v}×
u.tok: {v} tokens
u.b: {v} billion
u.tri: {v} trillion tokens
u.bn: {v} billion tokens
na: —
tok.c0: France
tok.c1: Japan
tok.c2: China
tok.c3: Brazil
tok.c4: Egypt
tok.c5: Canada
tok.c6: Italy
tok.c7: Kenya
tok.y0: Paris
tok.y1: Lyon
tok.y2: Marseille
tok.y3: Tokyo
tok.y4: Osaka
tok.y5: Kyoto
tok.y6: Beijing
tok.y7: Shanghai
tok.y8: Chengdu
tok.y9: São Paulo
tok.y10: Rio
tok.y11: Brasília
tok.y12: Cairo
tok.y13: Alexandria
tok.y14: Luxor
tok.y15: Toronto
tok.y16: Vancouver
tok.y17: Montreal
tok.y18: Rome
tok.y19: Milan
tok.y20: Venice
tok.y21: Nairobi
tok.y22: Mombasa
tok.y23: Kisumu
tok.p0: Ming
tok.p1: Anna
tok.p2: Jay
tok.p3: Hong
tok.p4: David
tok.p5: Mei
tok.in: is in
tok.went: went to
tok.comma: ,
tok.there: which
tok.is: is in
tok.plus: plus
tok.eq: equals
tok.end: .
:::

# What Pretraining Teaches a Language Model {#hero}

::: strings
kicker: Computing & AI · Machine Learning · A long essay you can play with
:::

A program that only ever practised "guess the next word":<br>why can it tell you which city the Eiffel Tower is in? {.sub}

When a large language model is made, most of the computing goes into one thing. Take trillions of tokens of text, ask the model at every position "what comes next?", and nudge its parameters a little whenever it is wrong. Nobody hands it a table that says "Paris is in France", and nobody teaches it grammar or addition. Yet when training ends, it can continue an article, answer general-knowledge questions and do simple reasoning. **How does a program that only practised "guess the next one" come to "know" things? Where is that knowledge kept, and why are some things remembered well and others not at all?** Chapter 1 is about where the data comes from. Chapter 2 is the one exercise: guessing the next token. Chapter 3 explains why predicting well is compressing well, and what that exercise forces a model to learn. Chapter 4 shows how training is spread over tens of thousands of chips. Chapter 5 asks how big a model should be and how much it should read. Chapter 6 looks for where knowledge lives inside the network, and Chapter 7 asks why rare facts are learned poorly and why models make things up. Chapter 8 covers what is still missing after pretraining, and Chapter 9 the ways to add new knowledge to a model. Chapter 10 is the frontier, and Chapter 11 closes. {.lead}

This essay was written by AI. Its sources are cited from the writer's own knowledge and were not re-checked one by one; numbers the writer was unsure of are rounded or left out. A second AI model then reviewed it for reasonableness from its own knowledge, also without opening the sources. The five models in it are small toys that run on the page: their numbers are computed by the page's code, and each chapter's last paragraph says what the model leaves out. It helps to know what a token is and how a model writes word by word ([[how-a-chatbot-writes]]), and gradient descent ([[gradient-descent]]). Cross-entropy, the structure of a Transformer, the derivation of scaling laws, fine-tuning and RLHF, and "superposition" in interpretability all have their own explanations on this site; here they get a sentence or two and a link. {.note}

## From web pages to a curriculum: the data {#ch1}

::: strings
toc: From web pages to a curriculum
:::

Pretraining data is not "the whole internet". It is a curriculum: text sifted out of the internet, stripped of duplicates and mixed in chosen proportions. A good part of what a model ends up knowing, and what it is good at, is settled at this step. {.law}

Start with scale. When OpenAI trained GPT-3 in 2020, it used about 300 billion tokens. Four years later, Meta's technical report for Llama 3 said pretraining used more than 15 trillion tokens, fifty times as much. Where does that much text come from? Mostly from a non-profit project called Common Crawl, which has crawled the public web regularly since 2008. Each crawl holds billions of pages, and the archive is free for anyone. Almost every large model whose data sources are public uses it as the bulk of its web text, alongside "curated" sources such as books, Wikipedia, research papers, code repositories and question-and-answer sites.

A raw web page is a long way from a textbook. What the crawler fetches is HTML: navigation bars, adverts, "click here to sign in", copyright footers, auto-generated product lists, garbled text, spam and porn, and a vast amount of content copied from one site to the next. Turning it into usable text takes roughly the pipeline below.

::: diagram dg-pipeline keys=dg.pipe
cap: Figure 1. The pipeline from crawl to tokens. Every step throws data away, and what is left at the end is usually a small fraction of the raw pages; the order of the steps and the shares vary between labs. Schematic, not to scale.
aria: A funnel narrowing from top to bottom: crawl pages, extract the main text, identify the language, filter for quality with rules and a scoring model, remove duplicates, remove personal data and test questions, mix the sources in proportion, cut into tokens
s1: Crawl web pages (billions)
s2: Extract text, drop menus and ads
s3: Identify the language
s4: Quality filter: rules + classifier
s5: Deduplicate: exact and near
s6: Strip PII, harm, test sets
s7: Mix sources by weight
s8: Cut into tokens
note: Every step throws data away
:::

**Extracting the text and identifying the language.** First a tool pulls the main text out of each page, then a small classifier decides which language it is in. Chinese, English and code each go through their own later steps.

**Quality filtering.** There are two kinds of method. One is hand-written rules. When Google built the C4 dataset in 2019, it kept only lines ending in a full stop, question mark or exclamation mark, and dropped pages containing "lorem ipsum" placeholder text or lots of curly braces (most likely scraps of code). When DeepMind trained Gopher in 2021, it added a string of rules on document length, mean word length, the share of symbols and the share of repeated lines. The other kind uses a model to score pages: take a set of text everyone agrees is good (Wikipedia, say, or pages that many people link to) as positive examples, train a classifier, give every web page a score for "how much does this look like good text", and keep the high scorers. In 2024 Hugging Face's FineWeb-Edu went a step further: a large model first rated a few hundred thousand pages for "educational value", then those ratings trained a small classifier that filtered the whole dataset. Hugging Face reported that small models trained on the filtered data did clearly better on knowledge and reasoning questions.

**Deduplication.** There is a startling amount of repetition on the web: one news story reposted by hundreds of sites, one disclaimer at the bottom of millions of pages. In 2022 Katherine Lee and colleagues at Google found a single 61-word English sentence repeated more than 60,000 times in C4. Repetition hurts in two ways. Models memorise such text and recite it word for word (after deduplication, they reported, models emitted memorised training text about a tenth as often). And compute spent on repeats is compute not spent reading something new. Identical documents are easy to find by comparing hashes. "Almost identical" ones, reposts with a few words changed, need methods like MinHash, which squeezes each document into a short "fingerprint" so that only documents with similar fingerprints need to be compared in detail.

**Removing what should not be learned.** Personal information such as phone numbers, email addresses and ID numbers should be scrubbed as far as possible, and clearly harmful content filtered out. One more step is easy to overlook: questions from tests (evaluation benchmarks) have to be removed from the training data, or the model has in effect seen the answers before the exam. The GPT-3 paper checked for this kind of "contamination" by looking for long runs of words shared between test questions and the training text.

**Mixing.** The last step sets how much of each source goes in. A source's size and its weight in training can be very different. In GPT-3's data, filtered Common Crawl was by far the largest source, but training read only part of it; Wikipedia was only a few billion tokens but, because of its quality, was read several times over. How much code, maths and text in other languages goes in directly shapes how well the model writes code, how well it calculates and how good its Chinese is. Many technical reports also mention switching to a batch of the highest-quality data near the end of training (sometimes called "annealing"), which pushes capabilities up a little more.

**Cutting into tokens.** Finally, all the text is cut into tokens by a fixed vocabulary, and the model only ever sees token numbers. The vocabulary itself is learned from data (usually with BPE), and its size ranges from about 50,000 for GPT-2 to about 128,000 for Llama 3. How this works, and why one Chinese character may be one token or several, is covered in Chapter 1 of [[how-a-chatbot-writes#ch1|How a Chatbot Writes a Sentence]], so it is not repeated here.

This chapter has no model to play with, because its point is not in a formula but in a plain fact: **a model can only learn from what it has read.** If something turns up often in what it read, it remembers it well; if the data stops on some date, it knows nothing after that; if the data holds little Chinese, its Chinese is weak. Later chapters come back to this again and again.

Every step of the pipeline involves trade-offs, and labs treat the details as closely guarded secrets: technical reports for frontier models often say no more than "we used high-quality public and licensed data". Filtering brings its own biases. Scoring pages by "how much they look like Wikipedia" systematically pushes down dialect, casual speech and niche topics. Copyright and licensing are still being fought over in court. This chapter describes practice that is common in the published literature, not any one lab's recipe. {.take}

## The one exercise: guessing the next token {#ch2}

::: strings
toc: The one exercise: the next token
:::

Pretraining has a single goal: at every position, give the true next token as high a probability as possible. The ruler that measures how well it guesses is cross-entropy, the average number of bits of "surprise" paid per token. {.law}

How does a piece of text become exercises? Once it is cut into tokens, every position is a question: the prompt is all the tokens before it, and the answer is the token itself. A text of 1,000 tokens poses 999 questions at once, and a Transformer uses a mask that "only lets it look back" to work all 999 in a single pass. So "reading a trillion tokens" means doing a trillion "guess the next one" exercises.

::: diagram dg-shift keys=dg.shift
cap: Figure 2. The same text, shifted by one place, is a set of exercises: the top row is what the model sees, the bottom row the answer it must guess at each position. At each position the model can only see the tokens to its left. Schematic.
aria: Two rows of boxes: the top row reads "Eiffel, Tower, is in, Paris, ."; the bottom row, shifted by one, reads "Tower, is in, Paris, ., (next sentence)"; each top box has an arrow to the answer below it
r1: Sees
r2: Guesses
t1: Eiffel
t2: Tower
t3: is in
t4: Paris
t5: .
t6: …
f: Every position is a question, done in one pass
:::

For each question the model gives a table of probabilities: how likely the next token is "Paris", how likely "Rome", and so on. Scoring is simple: look at the probability p it gave the true answer and charge −log₂ p bits. If it gave 100%, it pays 0; 50% costs 1 bit; 1/64 costs 6 bits. The average of this charge over every position is the cross-entropy loss (here with logarithms to base 2, so the unit is bits; many papers use natural logarithms and call the unit a nat, which differs by a constant factor). Why this is the right ruler and how it relates to entropy is in [[entropy#step5|the cross-entropy lesson]]; how the parameters get pushed along it bit by bit is in Chapter 7 of [[how-a-chatbot-writes#ch7|How a Chatbot Writes a Sentence]].

To see what this exercise forces out, I built a tiny "internet". It is a world with only {=w.V} tokens: 8 countries with 3 cities each, 6 people, the numbers 1 to 18, and a few function words. The web holds just four kinds of sentence, generated at random by fixed rules:

- A fact: "Paris is in France ." {#s1}
- A trip: "Anna went to Paris ." {#s2}
- A trip with a fact behind it: "Anna went to Paris , which is in France ." {#s3}
- A sum: "7 plus 8 equals 15 ." {#s4}

Some cities are mentioned far more than others: the most popular city is mentioned twice as often as the second and 24 times as often as the least popular (set so that the city ranked k is mentioned in proportion to 1/k, which is called a Zipf distribution). The model below is "pretrained" on this stream of text. As it reads, it counts "after these few tokens, what came next?", and uses those counts to guess. A model like this is called an n-gram model, and it looks only at the previous n − 1 tokens (why counting alone is not enough, and why real large models do not work this way, is in Chapter 3 of [[how-a-chatbot-writes#ch3|How a Chatbot Writes a Sentence]]). We use it because every step it takes can be seen.

::: lab ch2-model
model.title: Pretraining a small world
model.how: Choose how many earlier tokens the model can see, then drag the "text read" slider, or press "Read from the start", and watch its score on text it has not read (the average number of bits it pays per token) fall. The row below holds four test sentences, with the bits the model pays for each token underneath: green boxes cost almost nothing, gold ones cost something, red ones are tokens it did not see coming. At the bottom are a few sentences the model "writes" itself right now.
ctl.order: Earlier tokens it sees
opt.o1: 0
opt.o2: 1
opt.o3: 2
opt.o4: 3
opt.o5: 4
ctl.T: Text read
btn.play: Read from the start
btn.sample: Write some more
cv.aria: Line chart: the horizontal axis is tokens read (log scale), the vertical axis the average bits per token on unseen text; five lines for the five context lengths, the selected one highlighted; a dashed line marks the floor nothing can beat, a grey line the 6 bits paid with no model
cv.x: tokens read →
cv.y: bits per token
cv.floor: floor
cv.raw: no model
probe: Test sentences (the bits each token costs are underneath):
sample: The model writes:
read.T: Tokens read
read.bits: Unseen text, per token
read.fact: Fact words (countries), each
read.sum: Answers to sums, each
read.ratio: Compressed by
say.hi: Seeing {o} earlier tokens, after reading {T} tokens: it pays {b} bits per token on average, {g} above the floor of {f} bits. The more it reads, the closer it gets to the uncertainty of the world itself.
say.lo: Seeing {o} earlier tokens, after reading {T} tokens: it pays {b} bits per token, already close to the floor of {f} bits. What is left is spent where nothing could guess: who the next sentence is about, which city, which two numbers.
:::

By default the model sees 4 earlier tokens and has read all {=w.T} tokens. On text it has not read, it pays {=w.o5} bits per token on average. For comparison: learning nothing and treating every token alike costs log₂ {=w.V} = {=w.raw} bits; counting how often each token appears, ignoring context, costs {=w.o1} bits; seeing 2 earlier tokens costs {=w.o3} bits.

The dashed line in the chart is this little world's **floor**: {=w.floor} bits. The number comes straight from the rules that generate the text. Which kind of sentence comes next, which person, which city, which two numbers: all of that is decided by dice, and no model however clever can guess it, only spread its bets by the odds. Everything else, which country follows "is in", which number follows "equals", where a sentence ends, is fixed by the rules and could in principle cost nothing. Real language has a line like this too (the constant E in the scaling-law formula), but nobody can calculate it exactly.

Now look at how the line comes down. Drag to the far left (only {=w.T0} tokens read): the model that sees 4 earlier tokens does worse than the one that sees 2 ({=w.o5s} against {=w.o3s} bits), because the longer the context, the more combinations there are and the fewer times each has been seen; it has not yet gathered enough experience. Only after about {=w.cross} tokens does the farther-seeing model pull ahead. This is scaling laws in miniature: a more capable model needs more data before its capacity pays off (Chapter 5).

Finally, press "Write some more" a few times. At first the model writes a jumble of function words and names. Once it has read everything, its sentences are well formed, the cities match their countries, and the sums are right. **It was never told a single rule. It was only asked to guess the next token well.**

This model can only count. Faced with a combination it has never seen, it can only fall back to a shorter context; it never generalises from one case to another. Its vocabulary has only {=w.V} tokens, and the world's rules are hard-coded. Real large models replace the counting table with a neural network that maps similar contexts to nearby internal representations ([[embeddings]]), so they can give sensible probabilities to sentences they have never seen. But "guess the next one, score it in bits" is the same. {.take}

## Prediction is compression: why guessing words forces out knowledge {#ch3}

::: strings
toc: Prediction is compression
:::

A model that guesses the next token well is at the same time a compressor that squeezes text small. To squeeze the world's text small enough, it has no choice but to learn the regularities behind it: grammar, facts, calculation, and even the world the text describes. {.law}

First, why guessing well is compressing well. In 1948 Shannon proved that if you know how likely each symbol is, you can give common symbols short codes and rare ones long codes, and the average code length can approach the entropy but never beat it. Later, "arithmetic coding" took this to its limit: as long as sender and receiver hold the same predictive model, each token costs about −log₂ p bits, where p is the probability the model gave it. If the model is 90% sure of the true next token, that token costs only about 0.15 bits; if it gave it only 1%, it costs 6.6 bits. So the "bits per token" curve in Chapter 2 is also the curve of "how big this text gets when compressed with this model".

::: diagram dg-code keys=dg.code
cap: Figure 3. The idea of arithmetic coding: cut the line from 0 to 1 by the probabilities the model gives, and the longer the slice the true token gets, the fewer bits it takes to describe. Encoding several tokens in a row means cutting ever smaller slices of an ever finer line. Schematic, not to scale.
aria: Three horizontal bars, each a zoom into the last: the first is split into Paris 60%, Rome 25%, other 15%, and the Paris slice is zoomed; the second into "is in" 80%, "is" 20%; the third into France 95%, other 5%; on the right, likely tokens cost few bits
l1: Token 1
l2: Token 2
l3: Token 3
a1: Paris 60%
a2: Rome 25%
a3: other
b1: is in 80%
b2: is
c1: France 95%
f1: 0.74 bits
f2: 0.32 bits
f3: 0.07 bits
f: Better-guessed tokens cost fewer bits
:::

In the little world of Chapter 2 the conversion is easy to see. Ten thousand tokens of text stored as fixed-length numbers take {=w.raw} bits per token, {=w.kb0} KB in all. Driving an arithmetic coder with the model that has read everything and sees 4 earlier tokens takes about {=w.kb5} KB, {=w.ratio} times smaller. In 2023 Grégoire Delétang and colleagues at DeepMind applied this equation to large models in a paper titled "Language Modeling Is Compression": a large model trained only on text, used as a general-purpose compressor on small image patches and audio clips, squeezed them smaller than PNG and FLAC, formats designed for images and sound (at the cost of being far slower to compute, and without counting the size of the model itself).

Now the key question of this chapter: **to compress better, what does a model have to learn?** Go back to the model in Chapter 2 and look at the bits each token in the test sentences costs:

- **Grammar comes almost free.** Tokens like "is in", "equals" and "." cost the model that sees 2 earlier tokens almost nothing once it has read a few thousand tokens: they turn into green boxes in the test sentences. {#k1}
- **Facts need a long enough view.** The country in "Paris is in ___": with no context the model pays {=w.f1} bits, because it only knows roughly how common each country is; seeing 2 earlier tokens ("Paris is in"), it pays {=w.f3} bits: the model "knows" Paris is in France. But for the same fact in "Anna went to Paris , which is in ___", the model that sees 2 earlier tokens sees only "which is in" and still pays {=w.fc3} bits; only the model that sees 4 earlier tokens, and so sees "Paris", gets down to {=w.fc5} bits. The farther away a fact is tucked, the longer a "view" it takes to use. {#k2}
- **Calculation needs every condition in view.** "7 plus 8 equals ___": the models that see 2 or 3 earlier tokens see only "8 equals", so they know the answer lies between 9 and 17 and pay {=w.s3} bits on average; seeing 4 earlier tokens brings "7" into view, and the cost drops to {=w.s5} bits. {#k3}
- **What is left is real randomness.** In the test sentences the unpopular city itself costs {=w.city} bits, the popular one only {=w.cityTop} bits: which city a sentence will mention cannot be known in advance, so the model can only bet by how common each city is "on the web". {#k4}

Scale these points up ten thousand times and you have the situation of a large model. To guess "the Eiffel Tower is in ___" well, it has to remember the fact. To guess the next line of a program well, it has to know the language's syntax, and ideally what the program is meant to do. To guess the next step of a worked maths answer, it has to be able to do that step's arithmetic. To guess what a character in a novel says next, it has to remember what they said before and what kind of person they are. Every small drop in the loss has to be "dug" out of some regularity somewhere. This is why people say the plain-sounding goal of "predicting the next word" is not plain at all: **pushed to the limit on enough and varied enough text, it demands a model of the world the text describes.**

One well-known experiment shows this cleanly. In 2023 Kenneth Li and colleagues trained a small Transformer on records of Othello games. All it ever saw was sequences of move positions; it never saw a board. Its training goal was to guess the next legal move. When they probed inside the network afterwards, they found they could read the state of every square on the current board from its middle layers, and that changing those internal representations changed the move it predicted. Neel Nanda and colleagues later found that when the squares are read as "mine or the opponent's", the board representation is almost linear. To guess the next move well, the model had grown itself a board.

This chapter is about what the exercise demands, not what it guarantees. The loss is an average over all tokens: a model can drive it very low by learning common patterns well while staying poor at rare but important reasoning, and it may learn shortcuts that "work on the surface" instead of the real regularities. The counting model of Chapter 2 is an example: it memorises every sum instead of learning to add, and for two numbers it has never seen it is helpless. Neural networks do much better here than counting tables, but where "memorised" ends and "learned" begins is still one of the central questions of the field. {.take}

## Spreading the work: batches, optimisers, learning rates and tens of thousands of chips {#ch4}

::: strings
toc: Spreading the work
:::

Every step of pretraining is the same move: take a batch of text, work out the gradient of the loss with respect to every parameter, and take a small step downhill. The hard part is scale: how big a batch each step should take, how big a step, how to split a model that fits on no single chip across tens of thousands of them, and what to do when machines fail or the loss suddenly jumps during months of training. {.law}

**One batch, one step.** A step does not read one token but a large batch: for the largest GPT-3 model, each step read about 3.2 million tokens. The losses at all those positions are averaged, and backpropagation ([[backpropagation]]) works out which way each parameter should move. The bigger the batch, the more accurate the averaged gradient and the less "noise" in it, but each step costs more.

**The optimiser.** The plainest method moves every parameter by its gradient times a fixed "learning rate" ([[gradient-descent]]). Large models almost all use Adam or its variant AdamW (proposed in 2014, with improved weight decay added in 2017): every parameter keeps a running average of its recent gradients and of their squares, and steps by the first divided by the square root of the second. In effect each parameter gets its own step size: a parameter pushed steadily one way moves confidently, one whose gradient jumps about moves cautiously. The price is two extra numbers stored per parameter.

**How the learning rate changes.** Almost no large model uses a constant learning rate. For the first few thousand steps it climbs slowly from very small to its peak (warm-up), then it holds or falls gently, and at the end it falls low. A common choice is "warm-up plus cosine decay"; since 2024, "warm-up, stable, decay" (dropping only in a final stretch) has also become popular, because the total number of steps need not be fixed in advance: to train longer, you carry on from the stable phase. Warm-up and AdamW have a working small example in Chapter 4 of [[what-a-frontier-model-takes#ch4|What It Takes to Build and Run a Frontier Large Language Model]]. Here is a different angle: **why does lowering the learning rate at the end make the loss drop another step?**

The model below is a classic toy researchers use to understand this, the "noisy quadratic model". The loss is a bowl in {=q.K} directions, some steep and some flat. The gradient at every step carries noise, and the noise is inversely proportional to the batch size. Its virtue is that the average loss at every step can be calculated exactly, with no random simulation.

::: lab ch4-model
model.title: Learning rate, batch size and the loss curve
model.how: Pick a learning-rate schedule, drag the "peak learning rate" and "batch size", and watch the average loss over {=q.T} steps (the vertical axis is logarithmic). The loss is on top; the thin strip below is the learning rate. The other two schedules are drawn dimly for comparison. Drag the learning rate past {=q.max} and see what happens.
ctl.kind: Learning-rate schedule
opt.const: Constant
opt.cos: Warm-up + cosine
opt.wsd: Warm-up, stable, decay
ctl.eta: Peak learning rate
ctl.B: Batch size
cv.aria: Line chart: the horizontal axis is training steps; in the upper part the vertical axis is average loss (log scale), with three curves for the three schedules and the current one highlighted; the lower part shows the learning rate by step
cv.x: training steps →
cv.y: loss (log scale)
cv.lr: learning rate
read.final: Final loss
read.floor: Noise floor if the rate never falls
read.vs: Lower than constant by
read.state: State
st.ok: Stable
st.bad: Diverged
say.ok: With "{k}", the final loss is {l}. At a constant rate the loss would settle near the noise floor of {f} and wobble about it; lowering the rate at the end shrinks the wobble, and the loss drops another step.
say.const: Constant learning rate: the loss soon falls to near the noise floor of {f} and stops, because the noise at every step kicks it back up a little. Switch to one of the other schedules and watch the last stretch.
say.bad: The peak learning rate {e} is above {m}: in the steepest direction every step overshoots the bottom and swings wider, the loss shoots up, and training fails. In real training this is a "loss spike", or divergence.
:::

By default the learning rate stays constant, and the final loss stops at {=q.const}. With warm-up plus cosine decay, the same number of steps and the same peak rate give {=q.cos}, about {=q.gain} times lower; warm-up, stable, decay gives {=q.wsd}. The curves show why. With a large learning rate, the flat directions move quickly, but the noise at every step is magnified too, so the loss wobbles on a **noise floor** (about {=q.floor8} by default). Once the rate comes down, the noise is damped and the loss drops another step. Raising the batch from 8 to 64 lowers the noise floor to about {=q.floor64}: the bigger the batch, the more accurate the gradient. This is why the loss curves of large models often drop clearly again in the final stretch of training, and why batch size and learning rate are always tuned together.

Now drag the peak learning rate past {=q.max}. In the steepest direction one step carries further than from the bottom to the opposite bank, the next step further still, and the loss climbs exponentially. Real large models have no such clean boundary, but the logic is the same: when steps are too big, some directions can suddenly run out of control, and that shows up as a **loss spike**. When Google trained PaLM in 2022 it reported about 20 such spikes; its fix was to go back to a checkpoint about 100 steps before the spike, skip the next few hundred batches of data, and carry on. (Its guess at the cause was particular batches of data meeting a particular state of the parameters, not step size alone; the model above is only an analogy.)

**Tens of thousands of chips.** A model with 70 billion parameters, trained with the usual mix of precisions and Adam, needs about {=p.bytes} bytes per parameter: 2 each for the half-precision weights and gradients, plus 4 each for a single-precision "master copy" and Adam's two averages. That alone is about {=p.tb} TB; with 80 GB of memory per chip, it takes at least {=p.gpus} chips just to hold it, before counting intermediate results. So training has to split up both the model and the data across many chips. There are three common ways to split, usually used together:

::: diagram dg-parallel keys=dg.par place=wide
cap: Figure 4. Three ways to split. Data parallelism: each chip holds a whole copy of the model, reads its own data, and the gradients are averaged. Tensor parallelism: the big matrices in a layer are cut into pieces, each chip computes one piece, and the results are exchanged at every layer. Pipeline parallelism: the dozens of layers are split into stages on different chips, and data flows from stage to stage like an assembly line. Schematic, not to scale.
aria: Three panels. Top: four chips each hold a whole model and read a different batch, with arrows joining at "average gradients". Middle: one layer's matrix is cut lengthwise into four pieces on four chips. Bottom: the model's layers are split into four stages on four chips in a row, and small batches pass through one after another
h1: Data parallel
h2: Tensor parallel
h3: Pipeline parallel
d1: A model per chip
d2: Each reads a batch
d3: Average gradients
t1: One layer's matrix, cut
t2: Talk at every layer
p1: Layers 1–8
p2: 9–16
p3: 17–24
p4: 25–32
p5: Micro-batches flow through
:::

- **Data parallelism**: every chip holds a whole copy of the model and reads different data; once the gradients are computed, all chips average them and update together. When the model does not fit, the parameters, gradients and optimiser states can also be sliced and spread across chips (Microsoft's ZeRO, 2019, does this). {#par1}
- **Tensor parallelism**: the big matrices inside a layer are cut up, several chips each compute one piece, and the results are stitched together (NVIDIA's Megatron-LM, 2019). It needs communication at every layer, so it is usually done only among chips in the same machine joined by fast links. {#par2}
- **Pipeline parallelism**: the dozens of layers are split in order into stages, each on different chips; a batch is cut into many small pieces that pass from stage to stage like an assembly line (Google's GPipe, 2018). The difficulty is that at the start and end of the pipeline some chips are always waiting. {#par3}

**Precision.** Matrix multiplication runs in half precision (BF16) or even 8-bit floating point (FP8), at twice the speed or more; to keep tiny updates from being lost, the master copy of the parameters stays in single precision. Why these number formats can save so much is in [[how-a-cpu-does-math#ch7|Chapter 7 of How a CPU Does Math]].

**Checkpoints and failures.** When tens of thousands of chips run for months on end, failed chips, dropped links and storage errors are the norm, not the exception. In the Llama 3 technical report, Meta said its largest run used up to 16,000 H100 chips and hit more than four hundred unexpected interruptions in 54 days, most of them hardware-related. So the training program regularly saves all parameters and optimiser states as a **checkpoint**, and when something goes wrong it restarts from the latest one. How quickly bad chips are found and how quickly training restarts decide how much of the time those tens of thousands of chips are actually working. The bill for this (how much compute each step takes, what share of it is actually used, what it all costs) is worked out in Chapter 6 of [[what-a-frontier-model-takes#ch6|What It Takes to Build and Run a Frontier Large Language Model]].

In the quadratic model the directions are independent, the curvature is fixed, and the shape of the noise is set by hand. A real network's "landscape" keeps changing during training, and is often steeper at the start, which is one reason warm-up helps; in this model warm-up does almost nothing. Nor does it simulate Adam: it uses plain stochastic gradient descent. So it shows just two things: lowering the learning rate reduces the loss caused by noise, and steps beyond a certain size diverge. The best learning rate, batch size and schedule are, in practice, found through series of small-scale experiments. {.take}

## How big a model for how much text: scaling laws and the cost of use {#ch5}

::: strings
toc: How big a model for how much text
:::

With a fixed amount of compute, a bigger model gets to read less text and a smaller one more. Scaling laws tell you the best split if you count only training. But a model trained once is used hundreds of millions of times; count the cost of use as well, and the best model gets smaller and reads more. {.law}

First, scaling laws in three sentences. In 2020 Jared Kaplan and colleagues at OpenAI found that, over the range they measured, the loss falls as a remarkably regular power law in the number of parameters N, the number of training tokens D, and compute. In 2022 Jordan Hoffmann and colleagues at DeepMind fitted L(N, D) = E + A/N^α + B/D^β over a wider range of experiments and concluded that, with training compute of about 6ND fixed, parameters and data should grow in proportion, at roughly 20 tokens per parameter (the paper's model was called Chinchilla). The fitted coefficients were later publicly disputed and refitted; the derivation and the dispute are in Chapter 5 of [[what-a-frontier-model-takes#ch5|What It Takes to Build and Run a Frontier Large Language Model]], and what follows uses the 2024 Epoch AI refit adopted there.

The small model of Chapter 2 already showed a shadow of this: the model that sees 4 earlier tokens did worse than the one that sees 2 while it had read little, and pulled ahead only once it had read enough. Large models are the same: a model with more parameters has a bigger "appetite" and cannot show its capacity without enough data; with lots of data and too small a model, it cannot hold it all.

But "cheapest to train" is not "cheapest overall". Once trained, a model is called many times, and each token it generates takes roughly 2N operations (N being the number of parameters). In 2023 Nikhil Sardana and Jonathan Frankle added this cost of use to the scaling law: if you expect a model to generate many tokens over its lifetime, you should train a smaller model than Chinchilla recommends and let it read more data, because every call is cheaper. The model below is that sum.

::: lab ch5-model
model.title: One compute budget, training and use together
model.how: The "total budget" is the number of operations that training and use together may spend; "tokens generated over its life" is how much the model is expected to answer once it is in service. The two curves show the loss models of different sizes can reach when only training is counted, and when use is counted too; the dots mark the best of each. Drag "use" to the far left to get back to Chinchilla.
ctl.C: Total budget (FLOP)
ctl.I: Tokens generated over its life
cv.aria: Line chart: the horizontal axis is the number of parameters (log scale), the vertical axis the loss; the gold curve counts only training, the cyan curve also counts the operations spent in use, each with a dot at its lowest point
cv.x: parameters →
cv.y: loss
cv.train: training only
cv.serve: training + use
read.N0: Best size, training only
read.NI: Best size, counting use
read.r: Tokens read per parameter
read.dL: Extra loss if sized for training only
none: not counted
say.serve: Counting {I} of use, the best model shrinks from {n0} to {ni} billion parameters and reads {r} tokens per parameter; sized as if only training counted, the budget left over buys less data and the loss is {d} higher.
say.none: Use not counted: this budget is best spent on a {n0} billion parameter model with about {r} tokens per parameter, Chinchilla's split.
say.over: The operations spent in use already exceed the budget: at the training-only size there would be nothing left to train with. The best choice is a small model of {ni} billion parameters reading {r} tokens per parameter.
:::

The default total budget is 10²⁴ operations. Counting only training, the best split is about {=s.N0} billion parameters reading {=s.D0} trillion tokens, about {=s.r0} tokens per parameter, close to the "20" rule of thumb. If the model is expected to generate {=s.I} trillion tokens once in service, the best choice becomes about {=s.NI} billion parameters reading {=s.DI} trillion tokens, about {=s.rI} per parameter. A loss difference of only {=s.dL} looks small, but it is thrown away for the same total spend.

Real models go much further. Among Meta's Llama 3 models in 2024, the 8-billion-parameter one read more than 15 trillion tokens, about {=s.llama} per parameter, nearly a hundred times the "20". Meta said at release that at 15 trillion tokens these small models were still improving steadily as data increased. This is sometimes called "overtraining": wasteful from training's point of view, but good value from the point of view of use, because most people are using exactly these cheap, fast small models.

Another real constraint is the data itself. If there is not enough high-quality text, can the same data be read several times? In 2023 Niklas Muennighoff and colleagues ran systematic experiments: repeating the same data up to about 4 times worked about as well as reading that much new data; beyond that, the gains shrank fast. This is the background to Chapter 10's question of whether the data will run out.

The fitted coefficients in this model come from one particular set of models and data, and extrapolating several orders of magnitude beyond them is a belief, not a guarantee. It predicts the average loss, not any particular capability (a small drop in loss may move a given test score a lot, or not at all). Nor does it account for data quality: the same number of tokens, filtered well or badly, can differ a great deal. And the cost of use is more complicated than 2N operations; see Chapter 9 of [[what-a-frontier-model-takes#ch9|What It Takes to Build and Run a Frontier Large Language Model]]. {.take}

## Where knowledge lives {#ch6}

::: strings
toc: Where knowledge lives
:::

There is no table of facts inside a model. Knowledge is spread through the parameters as numbers: embeddings give each word a position, attention moves information from one position to another, and the feed-forward layers (MLPs) behave much like a huge key–value memory: when a certain pattern appears, add a certain content to the result. {.law}

A Transformer is a stack of layers, each with two parts (the structure is in Chapter 1 of [[what-a-frontier-model-takes#ch1|What It Takes to Build and Run a Frontier Large Language Model]]). In three sentences: each token first becomes a vector ([[embeddings]]), and the distances and directions between vectors encode how words relate; in every layer, **attention** lets each position "look at" earlier positions and bring their information over ([[attention-mechanism]]); then the **feed-forward layer** transforms each position on its own. Most of the parameters (usually about two-thirds) are in the feed-forward layers. So where is a fact like "Paris is in France" actually stored?

In 2021 Mor Geva and colleagues offered a very useful view: **feed-forward layers are key–value memories**. Each row of the layer's first matrix is like a "key", compared with the vector at the current position; when it matches, it "lights up". The matching column of the second matrix is the "value": the more strongly a key lights up, the more of its value is added into the position's vector. They found such keys in trained models: some responded to "sentences ending in a certain word", others to a certain topic, and their values pushed up particular candidates for the next token.

In 2022 Kevin Meng and colleagues used a "causal tracing" experiment to find where factual recall matters most. They gave a model "The Eiffel Tower is in ___", first added noise to the vectors of the subject tokens so the model could no longer answer, then restored the clean values one position and one layer at a time to see which restoration brought "Paris" back. In the GPT-style models they studied, the decisive place was **the feed-forward layers in the middle layers, at the subject's last token**. They used this for a demonstration: a very small change to the feed-forward matrix of a single layer made the model "believe" the Eiffel Tower is in Rome, and answer that way across all sorts of rephrased questions.

::: diagram dg-recall keys=dg.recall
cap: Figure 5. The rough route of a factual recall (after studies of GPT-style models in 2022–2023; schematic, not to scale): at the subject's last token, feed-forward layers in the middle layers add attributes of that subject to its vector; at the last position, attention carries over the one attribute the question needs, which becomes the prediction of the next token.
aria: Three positions across, "Eiffel", "Tower", "is in", with layers rising from bottom to top. At "Tower" in the middle layers: "feed-forward writes attributes (Paris, France, iron, 1889…)"; a curved arrow from "Tower" high up to "is in" high up, labelled "attention takes the attribute 'is in' asks for"; above "is in" the output is "Paris"
x1: Eiffel
x2: Tower
x3: is in
lo: low
mid: middle
hi: high
m1: MLP writes
m2: Paris, France…
a1: Attention takes one
out: Next: Paris
:::

In 2023 Geva and colleagues described the route in more detail. First, at the subject's position, the feed-forward layers write "a pile of attributes related to this subject" into its vector ("subject enrichment"). Then, at the last position, the relation word ("is in") decides which kind of attribute is wanted, and attention heads "extract" it from the subject's position. So a fact is not stored in one cell: "the key is in the feed-forward layer, the address is in the subject's vector, and attention fetches the parcel".

There is one more complication: a model has far more to remember than it has dimensions. A vector of a few thousand dimensions has to represent hundreds of thousands of features, so many features are "squeezed" into the same set of directions, and each neuron responds to several unrelated things at once. This is called **superposition**; see Chapter 11 of [[what-a-frontier-model-takes#ch11|What It Takes to Build and Run a Frontier Large Language Model]]. The price of superposition is interference: the more tightly things are packed, the more easily they get mixed up when read out.

The model below keeps only the "key–value memory" part and makes it as simple as possible: a d × d matrix W. Every fact has a random key (a d-dimensional unit vector) and an answer (one of {=m.K} possible answers, each also a vector). Each time a fact is "read", gradient descent pushes W one step toward "given this key, produce this answer". To answer, multiply the key by W and see which answer the result looks most like. How often each fact is read follows a Zipf distribution: fact 1 is the most common, and each one after is rarer.

::: lab ch6-model
model.title: A key–value memory board
model.how: Drag the board's dimension d (think of it as the model's size), the number of facts to store, "rarity" (0 means every fact is read equally often; larger means more uneven) and the average number of times each fact is read. The bars show the share answered correctly in ten groups of facts, the most common on the left and the rarest on the right; the dashed line is guessing, at {=m.chance}%.
ctl.d: Board dimension d
ctl.n: Number of facts
ctl.s: Rarity
ctl.avg: Average reads per fact
cv.aria: Bar chart: ten bars from the most common to the rarest group of facts, each as high as the share answered correctly; a dashed line marks the guessing level
cv.x: common → rare
cv.y: share correct
cv.chance: guessing
read.acc: Share correct, all facts
read.top: Most common fifth
read.bot: Rarer half
read.once: Facts read only once
say.fit: {n} facts in {d} dimensions: nearly all are remembered. The facts do not exceed what the board can hold cleanly, and they interfere with each other only a little.
say.crowd: {n} facts squeezed into {d} dimensions: the most common fifth are {t} correct, the rarer half only {b}. Every new fact written pushes the others aside a little; common facts get written again and again and are always pushed back, while rare ones get crowded out.
:::

First drag "rarity" to 0 and raise the average number of reads, to see **capacity**. A board of dimension 64 gets {=m.c64}% right with 64 facts, {=m.c128}% with 128, and only {=m.c256}% with 256. A d-dimensional linear memory can give at most d keys directions that do not interfere at all; beyond that, every fact has to share directions with others, and read-outs get mixed up.

Now set "rarity" back to 1 (the default). Of the {=m.n} facts, the most common fifth are {=m.top}% correct, while the rarer half are only {=m.bot}% correct (guessing gives {=m.chance}%). Rare facts are not only read less; they are also **crowded out** by common ones: every time a common fact is written, the whole board is pushed a little toward it. Raise the dimension from 64 to 128 and the rarer half rise to {=m.bot128}%; drop it to 32 and they fall to {=m.bot32}%, with even the common ones at only {=m.top32}%. This is a minimal version of "bigger models remember more rare knowledge". In 2024 Zeyuan Allen-Zhu and Yuanzhi Li ran experiments on large numbers of synthetic biographies and estimated that language models can store about 2 bits of factual knowledge per parameter, provided each piece of knowledge appears often enough in training (they used about a thousand times); with fewer appearances, each parameter stores less.

A real feed-forward layer is not linear: there is a nonlinear function between its two matrices, its keys are learned rather than random, and its answers are not one of a fixed 16 but a distribution over tens of thousands of tokens. All of this gives real networks far more capacity than this board. What the model keeps is just two points: storage works by many facts sharing the same parameters, and sharing brings interference, in which rare facts lose out. {.take}

## Rare facts, made-up facts and the cutoff date {#ch7}

::: strings
toc: Rare facts, made-up facts, cutoffs
:::

The less often something appears in the training data, the less likely the model is to remember it; and when it does not remember, it does not fall silent but makes up an answer in the shape answers to such questions usually take. The world it knows stops on the day the data was cut off, and the closer to that day, the less it knows. {.law}

In 2023 Nikhil Kandpal and colleagues did a direct count. For a set of factual questions, they counted how many documents in the pretraining data mentioned both the entity in the question and the answer, and compared that with how often models answered correctly. The result was strikingly neat: the more relevant documents, the higher the accuracy; on "long-tail" questions with only a handful or a few dozen relevant documents, even large models often got it wrong. Extrapolating their fitted trend, answering these long-tail questions well by simply making models bigger would take models of unrealistic size.

Both small models show the same thing. Go back to Chapter 2 and drag "text read" to {=w.Te} tokens: the model that sees 4 earlier tokens pays only {=w.hiE} bits on average for "is in ___" after a popular city, but {=w.loE} bits after an unpopular one; at {=w.Tm} tokens it pays {=w.hiM} and {=w.loM}. Facts about unpopular cities are learned much later. Chapter 6's memory board goes further: even with the same total amount of reading, rare facts are also crowded out by common ones.

Why are rare things especially hard? Besides appearing less often, there is another reason: **they are said only one way**. In another set of experiments, from 2023, Allen-Zhu and Li found that when each person's biography appears in the training data in only one fixed wording, the model can memorise it yet answer poorly when asked differently, as in "where was this person born?". Only once the same biography appears in several different wordings (reordered, rephrased) does the model learn to store the knowledge in a form that different questions can call up. Popular facts naturally come in hundreds or thousands of phrasings; rare facts often come in one.

A related phenomenon is the "reversal curse". In 2023 Lukas Berglund and colleagues found that models trained on sentences of the form "A is B" often cannot answer "who is B?". A model may know who a celebrity's mother is, for example, yet be unable to name her famous child from her name, because the second way of putting it is far rarer online. Next-token prediction has a direction: it learns links "from earlier text to later text".

**Why models make things up.** Not remembering is not the worst of it; the worst is giving a fluent, confident answer anyway. From pretraining's point of view this is almost inevitable: the model is trained to give high probability to a "plausible next token", and after "So-and-so was born in 19___" any year looks far more plausible than "I don't know". In September 2025, Adam Kalai and colleagues put it more precisely in a paper on where hallucinations come from: for facts with no pattern to follow (someone's birthday, say), the share of errors a model makes on such facts after pretraining is roughly no lower than the share of such facts that appear only once in the training data. Chapter 6's memory board shows this number among its readouts: with the default settings, {=m.once}% of the facts were read only once. They also pointed out that most evaluations score only correct answers and give nothing for "I don't know", so the post-training stage rewards "having a guess" too. How to guard against this in use is in Chapter 9 of [[how-a-chatbot-writes#ch9|How a Chatbot Writes a Sentence]].

**The knowledge cutoff.** The pretraining data stops being collected on some date, and that date is the model's **knowledge cutoff**. Of anything that happens afterwards the model knows nothing, unless new material is put into its context when it is used. Two details are often missed. First, the nearer the cutoff, the less the model knows. After something happens, the discussion, reporting and summaries of it pile up online over months or even years, so the last few months before the cutoff leave only a thin layer in the data, squarely on the "rare" side. Second, models are often unsure of their own cutoff; a 2024 study found that a model's "effective" cutoff on different topics can be well before the officially stated date, because crawled web snapshots are full of older content.

Both small models in this chapter treat "number of appearances" as the only variable. Reality is far more complicated: whether a fact is remembered also depends on whether it fits with other knowledge and whether there is a pattern to it ("the capital of a country" is backed up by lots of related text, someone's birthday is not), and on whether post-training taught the model to say "I don't know" when unsure. Kalai and colleagues proved their lower bound under a set of simplifying assumptions, and real hallucination rates depend on many other factors. {.take}

## From text continuer to assistant: what pretraining still lacks {#ch8}

::: strings
toc: From text continuer to assistant
:::

A pretrained "base model" is a machine for continuing text: it knows a lot, but its instinct is to continue whatever is on the web, not to answer you. The steps that turn it into an assistant (instruction tuning, preference training) take far less compute and mainly change "how it says things", not "what it knows". Along the way, pretraining also produces an ability nobody set out to teach: learning a task on the spot from a few examples in the context. {.law}

Give a base model "What is the capital of France?" and it may go on with "What is the capital of Germany? What is the capital of Italy?", because on the web a question followed by a string of similar questions (in a worksheet, say) is a common format. It "knows" the answer is Paris; its instinct to continue just took it somewhere else. Write "Q: What is the capital of France? A:" and it answers "Paris": the same knowledge, called up by a format in which the answer is the most natural continuation.

::: diagram dg-stages keys=dg.stage
cap: Figure 6. The steps from base model to assistant. Pretraining takes the great bulk of the compute; the later steps use far less data and compute. The amount of data at each step varies between models, so only orders of magnitude are shown. Schematic, not to scale.
aria: Three boxes from top to bottom: pretraining (trillions of tokens of text, most of the compute), instruction tuning (thousands to hundreds of thousands of "instruction and good answer" examples), preference training and reinforcement learning (answers scored by people or programs). Below, two chat bubbles: the base model continues "What is the capital of France?" with more questions; the assistant answers "Paris"
b1: Pretraining
b2: Instruction tuning
b3: Preferences, reinforcement learning
n1: Trillions of tokens
n2: Thousands to 100,000s of examples
n3: Answers get scored
c1: Most of the compute
q: What is the capital of France?
base: Base model: What about Germany?
chat: Assistant: Paris.
:::

Turning a base model into an assistant takes two main steps, covered in detail in Chapter 7 of [[what-a-frontier-model-takes#ch7|What It Takes to Build and Run a Frontier Large Language Model]]; here is a recap. **Instruction tuning** keeps training on thousands of "instruction → good answer" examples so the model learns the format of a conversation. **Preference training** has people (or programs) compare two answers and pushes the model toward the better one (RLHF and its successors). In OpenAI's InstructGPT paper in 2022, raters preferred the answers of a 1.3-billion-parameter model that had been through both steps over those of the 175-billion-parameter GPT-3 without them.

What do these steps mainly change? In 2023, Chunting Zhou and colleagues at Meta ran a telling experiment called LIMA: they fine-tuned a pretrained 65-billion-parameter model on just 1,000 carefully chosen question-and-answer examples, with no preference training, and raters often found its answers no worse than those of commercial assistants at the time. They proposed the "superficial alignment hypothesis": a model's knowledge and abilities come almost entirely from pretraining, and alignment only teaches it what format and tone to use when bringing them out. The claim is disputed (post-training, especially reinforcement learning on maths and code in the past two years, clearly improves reasoning), but on the question of where knowledge comes from, the consensus is: **mostly from pretraining**. Chapter 9 shows that trying to pour new knowledge into a model at the fine-tuning stage often works badly.

**In-context learning.** The GPT-3 paper of 2020 was titled "Language Models are Few-Shot Learners". Its authors found that, without changing a single parameter, putting a few examples in the input (for example "sea otter → loutre de mer, peppermint → menthe poivrée, cheese → ?") was enough for a large model to follow the pattern, and the bigger the model, the stronger this ability. Nobody trained it to do this; it "grew" out of pretraining.

Why would it grow? An intuitive explanation: text on the web is full of "a few examples first, then more of the same", in lists, tables, worksheets and repeated patterns in code. To guess the next token of such text well, a model has to learn to see from the context "what game is being played here", and then play it. In 2021 Sang Michael Xie and colleagues formalised this as a kind of hidden inference: every document has an unseen "topic" or "format", and to guess the next token the model must first infer it from what came before. Inside networks, one concrete mechanism people have found is the **induction head**: a two-layer attention circuit that finds "what followed the last time the current token appeared" and copies it (see [[what-a-frontier-model-takes#ch1|Chapter 1 of What It Takes to Build and Run a Frontier Large Language Model]], which has an example trained on the spot).

The "learning" in in-context learning is not the learning of training: it changes no parameters, it disappears when the conversation ends, and it is not always "learning". In 2022 Sewon Min and colleagues found that shuffling the labels in the examples at random lowered scores on many tasks only slightly: the model was mainly recognising the task's format and the range of answers from the examples, not learning rules from whether each example was right. In 2023 Jerry Wei and colleagues found that large enough models really can follow labels deliberately flipped, while small models cannot. How much of in-context learning is "recognising the task" and how much is "learning on the spot" depends on the model's size and the task. {.take}

## Adding new knowledge to a model: continued pretraining, fine-tuning or retrieval {#ch9}

::: strings
toc: Adding new knowledge to a model
:::

There are three ways to make a trained model know something new: keep pretraining it on lots of new text, fine-tune it on a small set of question-and-answer pairs, or retrieve the relevant material when it is used and put it in the context. They cost different amounts and suit different situations. Their shared difficulty is that writing new things into the parameters pushes old things out. {.law}

**Continued pretraining.** If you have a great deal of text from some domain (billions to hundreds of billions of tokens), you can take a trained model and carry on training it with the same "guess the next token". In 2020 Suchin Gururangan and colleagues titled their paper "Don't Stop Pretraining": continued pretraining on biomedical papers, computer-science papers, news and reviews clearly improved models on tasks in each of those domains. Meta's Code Llama was made this way too, by training Llama 2 further on about 500 billion tokens of code-related text. The risk is "catastrophic forgetting": reading only text from the new domain degrades old abilities. The usual remedy is to mix some of the original general data into the new data (called "replay") and to lower the learning rate.

**Fine-tuning.** If you have only a few hundred or a few thousand new facts, the natural idea is to write them as question-and-answer pairs and fine-tune directly. This road is harder than it looks. In 2023 Oded Ovadia and colleagues compared several ways of "injecting knowledge" into a model and found that unsupervised fine-tuning did little for new knowledge, far less than retrieving the relevant text at answer time; for fine-tuning to work, the same piece of knowledge had to appear in many different wordings (in line with Allen-Zhu and Li's findings in Chapter 7). In 2024 Zorik Gekhman and colleagues were more specific: facts in the fine-tuning data that the model did not already know were learned much more slowly than known ones, and once the model was forced to learn them, its tendency to make things up on other questions actually increased. Their reading: fine-tuning is better at teaching a model **how to use** knowledge it already has than at **pouring in** new knowledge.

**Retrieval.** The third way leaves the parameters alone. When a user asks something, first retrieve relevant passages from a document store and put them in the model's context, and let the model answer from them. This is called retrieval-augmented generation (RAG, a name coined by Patrick Lewis and colleagues at Facebook, now Meta, in 2020). It is the fastest to update (just change the documents), it can cite its sources, and it does not push out old knowledge; the price is building a retrieval system, and the quality of the answer depends on what was retrieved and on whether the model actually reads it properly. How it is done is in [[what-a-frontier-model-takes#ch10|Chapter 10 of What It Takes to Build and Run a Frontier Large Language Model]].

Here is Chapter 6's memory board again, to see old knowledge being pushed out. The board first learns {=a.n} old facts thoroughly (all answered correctly), then has to take in {=a.m} new ones. Three ways: train on the new facts only (like fine-tuning); train on the new facts mixed half and half with old ones (replay); or leave the board alone and look the new facts up in the "context" (retrieval).

::: lab ch9-model
model.title: Adding new facts to the memory board
model.how: Choose a way of adding, drag the number of new facts and the number of training passes, and see how many old facts are still answered correctly and how many new ones were learned. "Retrieval" leaves the board unchanged and finds the new facts in the context.
ctl.how: How to add
opt.ft: New facts only
opt.mix: Mix old and new (replay)
opt.ctx: Put in context (retrieval)
ctl.m: New facts
ctl.p: Training passes
cv.aria: Bar chart: two groups of bars, the share of old facts and of new facts answered correctly; each group has a "before" and an "after" bar
cv.old: old facts
cv.new: new facts
cv.before: before
cv.after: after
read.old: Old facts correct (after)
read.new: New facts correct
read.drop: Old facts lost
say.ft: Training on the new facts only, {p} passes: the new facts are {nw} learned, and the old ones fall from {o0} to {o1}. New keys are not at right angles to old ones, so every new fact written also changes some old answers; the more passes, the more change.
say.mix: Training on old and new mixed: the new facts are {nw} learned, and the old ones stay at {o1}. The old facts keep being "revised" during training, pulled back each time they are pushed aside. The price is reading twice as much data per pass.
say.ctx: Retrieval: the board is not touched at all, so the old facts stay at {o1}; any new fact that is retrieved is answered straight from the context. The difficulty moves to "can the right passage be found".
:::

With the default settings, training on new facts only for {=a.p} passes learns all of them ({=a.new}%), while the old facts fall from {=a.old0}% to {=a.ft}% correct; with 12 passes they fall to {=a.ft12}%. Mixing in an equal share of old facts keeps the old ones at {=a.mx}%. The old facts are pushed out for the same reason as in Chapter 6: old and new share the same board, and {=a.n} + {=a.m} facts are already more than 64 dimensions can hold cleanly.

Putting the three ways side by side:

::: diagram dg-three keys=dg.three place=wide
cap: Figure 7. Three ways to add new knowledge to a model, compared as things usually go. The actual effect depends on the amount of data, the model and the task; this shows only the rough direction from experience.
aria: Three boxes. Continued pretraining: needs lots of domain text, writes knowledge into the parameters, risks forgetting and needs replay, slow to update, cannot cite sources, suits a whole new domain. Fine-tuning: hundreds to tens of thousands of examples, writes into the parameters with limited effect, may make the model invent more, fairly quick to update, cannot cite sources, suits format and usage. Retrieval: a document store, leaves the parameters alone, barely affects old abilities, updated by changing documents, can cite sources, suits facts that change or need checking
c1: Continued pretraining
c2: Fine-tuning
c3: Retrieval
k11: Data: lots of domain text
k12: Into weights: yes
k13: Risk: forgetting
k14: Updates: slow
k15: Sources: none
k16: Suits: a new domain
k21: Data: 100s to 10,000s
k22: Into weights: weakly
k23: Risk: more invention
k24: Updates: fairly fast
k25: Sources: none
k26: Suits: format, usage
k31: Data: a document store
k32: Into weights: no
k33: Risk: almost none
k34: Updates: swap docs
k35: Sources: yes
k36: Suits: changing facts
:::

The rough division of labour, from experience: for **a whole new domain** (a new language, a new specialist field, code), continued pretraining; for **format, style and "how to use knowledge"**, fine-tuning; for **specific facts that change or must be checkable** (a company's rules, product documentation, yesterday's news), retrieval. The three are often combined: continued pretraining as the foundation, fine-tuning to teach the model to cite material in a certain format, and retrieval hooked up when it is used.

The memory board is linear, its facts are random and its keys have no structure, so it overstates how "random" forgetting is: in a real network, which old knowledge a new fact disturbs depends on how close they are in representation. It also makes retrieval look too perfect: real retrieval misses and finds the wrong things, and a model may ignore what was retrieved and stick to the old answer in its parameters (especially when the two conflict). There is a fourth way too: locate and directly edit the parameters where a fact lives (Meng and colleagues' method from Chapter 6, and its successors). It can change a handful of facts, but side effects pile up when many are changed at once. {.take}

## The frontier and the open questions {#ch10}

::: strings
toc: The frontier and open questions
:::

"Guess the next token" has been the core of pretraining from the first GPT in 2018 until today, unchanged. What has changed is where the data comes from, how much is read, how it is filtered, and how much of the whole training effort pretraining still is. Most of the questions below are unsettled. {.law}

Each item below gives a date and a source, sorted into three groups: established findings, practices that have been demonstrated, and claims by one party or matters in dispute. Most frontier closed models do not publish how much pretraining data they used or their recipes, so what can be checked comes mostly from papers and the technical reports of open-weight models. This chapter was written in December 2026 from public material within the writer's knowledge; the more recent the event, the more likely it is incomplete.

::: diagram dg-ledger keys=dg.ledger place=wide
cap: Figure 8. The main findings in this essay, sorted roughly into three columns by strength of evidence. The sorting is the writer's judgement.
aria: Three bands: established (deduplication and quality filtering help; loss falls as a power law with scale; factual knowledge tracks how often it appears; fine-tuning struggles to add new knowledge); demonstrated (small models overtrained to over a thousand tokens per parameter; repeating data about 4 times costs little; prediction-as-compression applied to images and audio; a board representation grown from game records); disputed (will data run out; risks of synthetic data; is pretraining over; does all knowledge come from pretraining)
h1: Established
h2: Demonstrated
h3: Disputed
a1: Dedup, filtering help
a2: Loss follows power law
a3: Rare facts: poorly kept
a4: Fine-tuning adds little
b1: Small models, huge data
b2: Repeat data ~4 times
b3: LMs compress images
b4: A board from moves
c1: Will data run out?
c2: Synthetic data risks
c3: Is pretraining over?
c4: All from pretraining?
:::

### Established {#h.est .sub3}

- **Data quality and deduplication directly affect results.** Deduplication reduces word-for-word recitation of training text and improves models at the same compute (Lee and colleagues, 2022); web datasets filtered for quality give better models for the same amount of training (such as Hugging Face's FineWeb and FineWeb-Edu, 2024, and many public datasets since). {#e1}
- **Over the range measured, loss falls as a power law in parameters, data and compute** (Kaplan and colleagues, 2020; Hoffmann and colleagues, 2022). This is the basic tool labs use to plan the scale of training; the exact coefficients vary with the data and the model architecture (Chapter 5). {#e2}
- **How well a model knows a fact is strongly linked to how often it appears in the pretraining data** (Kandpal and colleagues, 2023), and rare knowledge is a common weak spot of large models (Chapter 7). {#e3}
- **A little fine-tuning does not reliably write new facts into a model.** In published comparisons it does worse than retrieval (Ovadia and colleagues, 2023), and forcing in facts the model did not know makes it more inclined to make things up (Gekhman and colleagues, 2024). The evidence here is thinner than for the three items above, but it points the same way (Chapter 9). {#e4}

### Demonstrated {#h.demo .sub3}

- **Small models reading far more than "20 tokens per parameter"**: the 8-billion-parameter Llama 3 model read more than 15 trillion tokens (Meta, released April 2024, technical report July 2024); DeepSeek-V3 was pretrained on about 14.8 trillion tokens and used 8-bit floating point in large-scale training (DeepSeek, December 2024). {#d1}
- **Reading data a few times over is fine**: when data is limited, repeating it about 4 times works nearly as well as reading new data (Muennighoff and colleagues, 2023). {#d2}
- **Training on "textbooks" written by models**: Microsoft's phi-1 in 2023 trained a 1.3-billion-parameter model on a filtered set of code plus textbook-style code explanations and exercises generated by a large model, and it beat many bigger models on coding tests (the paper was titled "Textbooks Are All You Need"). Many later models have mixed synthetic data into pretraining, usually in undisclosed proportions. {#d3}
- **Prediction as compression**: a large model trained only on text can serve as a general compressor, squeezing images and audio smaller than PNG and FLAC (Delétang and colleagues, 2023; Chapter 3). **A world model grown from next-move prediction**: a model trained on Othello game records developed an internal board representation that can be read out and intervened on (Li and colleagues, 2023; Nanda and colleagues, 2023). {#d4}

### Claimed by one party, or disputed {#h.claim .sub3}

- **Will the data run out?** Pablo Villalobos and colleagues at Epoch AI estimate that the stock of public human-written text is on the order of a few hundred trillion tokens, and that on then-current trends the largest training runs could use it all up sometime between 2026 and 2032 (first version 2022; these figures are from the 2024 update). This is an estimate resting on many assumptions; repeating data, synthetic data, multimodal data and better data efficiency would all change the timetable. {#c1}
- **"Pretraining as we know it will end."** Ilya Sutskever, OpenAI's former chief scientist, said this at the NeurIPS conference in December 2024, reasoning that compute keeps growing while there is only one internet's worth of data. This is a judgement, not a measurement. What several labs have done since suggests that pretraining remains the foundation, but more and more of the gains come from reinforcement learning afterwards and from computation at inference time. {#c2}
- **Will synthetic data degrade models?** In July 2024 Ilia Shumailov and colleagues reported in Nature that models trained generation after generation only on the previous generation's output gradually lose the tails of the distribution and finally "collapse". Other work (such as Gerstgrasser and colleagues, 2024) points out that collapse can be avoided if the new data is **added to** the original real data rather than **replacing** it. How synthetic data is used in practice, and how much is safe, has no public answer. {#c3}
- **Does all knowledge come from pretraining?** Chapter 8's "superficial alignment hypothesis" (Zhou and colleagues, 2023) holds that post-training only teaches format; since 2024, "reasoning models" trained with reinforcement learning on maths and code have shown that post-training can substantially improve reasoning. The two do not fully contradict each other, one being about knowledge and the other about the ability to use it, but where the line falls is still argued over. {#c4}
- **Can hallucination be removed at the root?** Kalai and colleagues (September 2025) argue that under the current pretraining objective, a certain share of errors on rare facts with no pattern to them is statistically unavoidable; what they propose to change is how evaluations and post-training score answers, so that a model earns credit for saying "I don't know" when it is unsure. This is one paper's argument; how far the rate can actually come down remains to be seen in practice (Chapter 7). {#c5}

## Closing: three questions to ask when using a language model {#ch11}

::: strings
toc: Closing: three questions
:::

First, the opening questions. **How is pretraining actually done?** Filtered text is cut into tokens, the model guesses the next one at every position and is scored by cross-entropy, and gradient descent adjusts its parameters for months across tens of thousands of chips (Chapters 1, 2, 4 and 5). **Why can it answer questions afterwards?** There are three steps. First, guessing the next token well means compressing the text, and what can be compressed in text is exactly its grammar, its facts and its patterns of reasoning: a model that has not stored "the Eiffel Tower is in Paris" pays several extra bits for the last word of that sentence (Chapter 3). Second, gradients write these regularities into the parameters little by little, with facts landing mainly in key–value memories like the feed-forward layers; what appears often and in many wordings is held firmly, and rare facts are crowded out (Chapters 6 and 7). Third, answering is itself continuation: the most plausible text after a question is its answer. A base model already has the knowledge but does not always bring it out in question-and-answer form; post-training teaches it that form with very little data, while new facts come mainly from reading more text or from retrieval (Chapters 8 and 9).

When you use a model, the three questions below help you judge how far to trust an answer.

{.qs}
- **Is this common in the text it read?** Common facts, and knowledge stated in many ways, it probably remembers well; for obscure names, numbers, dates and details of niche fields, it may not remember yet still sound fluent. The more obscure, the more you should check for yourself (Chapters 6 and 7). {#q1}
- **Did this happen after its knowledge cutoff, or shortly before it?** It knows nothing of what came after, and little of the months just before. When asking about recent events, first check whether it is searching the web, and which sources it cites (Chapter 7). {#q2}
- **Is its answer "remembered" from its parameters, or read from material you gave it?** When you want answers based on a specific document, putting the document into the conversation is more reliable than hoping it "remembers". If you are building a system, put facts that change into retrieval; do not count on fine-tuning to pour them in (Chapter 9). {#q3}

In one sentence: pretraining does only one thing, guessing "what comes next" better and better over trillions of tokens; to guess well, the model has to learn grammar, facts and patterns of reasoning, and store them in its parameters, where they crowd each other. How much it knows, how firmly it remembers, and where it makes things up can all be traced back to what it read and how many times. {#sum .sum}

::: footer
**Sources.** T. Brown et al., Language Models are Few-Shot Learners (GPT-3), 2020. A. Radford et al., Improving Language Understanding by Generative Pre-Training (GPT), 2018. Llama 3 technical report: A. Grattafiori et al., The Llama 3 Herd of Models, 2024. DeepSeek-AI, DeepSeek-V3 Technical Report, 2024. C. Raffel et al., Exploring the Limits of Transfer Learning with a Unified Text-to-Text Transformer (C4), JMLR 2020. J. Rae et al., Scaling Language Models: Methods, Analysis & Insights from Training Gopher, 2021. G. Penedo et al., The FineWeb Datasets, 2024. K. Lee et al., Deduplicating Training Data Makes Language Models Better, ACL 2022. C. Shannon, A Mathematical Theory of Communication, 1948. G. Delétang et al., Language Modeling Is Compression, 2023 (ICLR 2024). K. Li et al., Emergent World Representations (Othello-GPT), ICLR 2023. N. Nanda et al., Emergent Linear Representations in World Models of Self-Supervised Sequence Models, 2023. D. Kingma, J. Ba, Adam, 2014; I. Loshchilov, F. Hutter, Decoupled Weight Decay Regularization, 2017/2019. G. Zhang et al., Which Algorithmic Choices Matter at Which Batch Sizes? (the noisy quadratic model), NeurIPS 2019. A. Chowdhery et al., PaLM, 2022. S. Rajbhandari et al., ZeRO, 2019. M. Shoeybi et al., Megatron-LM, 2019. Y. Huang et al., GPipe, 2018. J. Kaplan et al., Scaling Laws for Neural Language Models, 2020. J. Hoffmann et al., Training Compute-Optimal Large Language Models, 2022. T. Besiroglu et al., Chinchilla Scaling: A Replication Attempt, 2024. N. Sardana, J. Frankle, Beyond Chinchilla-Optimal, 2023. N. Muennighoff et al., Scaling Data-Constrained Language Models, NeurIPS 2023.

M. Geva et al., Transformer Feed-Forward Layers Are Key-Value Memories, EMNLP 2021. K. Meng et al., Locating and Editing Factual Associations in GPT (ROME), NeurIPS 2022. M. Geva et al., Dissecting Recall of Factual Associations in Auto-Regressive Language Models, EMNLP 2023. N. Elhage et al., Toy Models of Superposition, 2022. Z. Allen-Zhu, Y. Li, Physics of Language Models: Part 3.1 (knowledge storage and extraction) and Part 3.3 (knowledge capacity scaling laws), 2023–2024. N. Kandpal et al., Large Language Models Struggle to Learn Long-Tail Knowledge, ICML 2023. L. Berglund et al., The Reversal Curse, 2023. A. Kalai et al., Why Language Models Hallucinate, 2025. L. Ouyang et al., Training Language Models to Follow Instructions with Human Feedback (InstructGPT), 2022. C. Zhou et al., LIMA: Less Is More for Alignment, 2023. S. M. Xie et al., An Explanation of In-context Learning as Implicit Bayesian Inference, 2021. C. Olsson et al., In-context Learning and Induction Heads, 2022. S. Min et al., Rethinking the Role of Demonstrations, 2022. J. Wei et al., Larger Language Models Do In-Context Learning Differently, 2023. S. Gururangan et al., Don't Stop Pretraining, ACL 2020. B. Rozière et al., Code Llama, 2023. O. Ovadia et al., Fine-Tuning or Retrieval? Comparing Knowledge Injection in LLMs, 2023. Z. Gekhman et al., Does Fine-Tuning LLMs on New Knowledge Encourage Hallucinations?, 2024. P. Lewis et al., Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks, 2020. S. Gunasekar et al., Textbooks Are All You Need, 2023. P. Villalobos et al., Will We Run Out of Data?, 2022/2024. I. Shumailov et al., AI Models Collapse When Trained on Recursively Generated Data, Nature 631, 2024. M. Gerstgrasser et al., Is Model Collapse Inevitable?, 2024.

**Models.** Chapters 2, 3 and 7: a small world of {=w.V} tokens, with four kinds of sentence generated at random by fixed rules and a fixed seed, and cities mentioned with Zipf frequency; the floor is the entropy rate calculated exactly from the rules. The model is an n-gram model with interpolated Witten–Bell smoothing (n = 1 to 5) that counts as it reads, scored in bits on a separate {=w.held}-token text. Chapter 4: the noisy quadratic model, with curvature 1/i in {=q.K} directions and gradient noise of covariance H/B; the average loss is computed exactly by recursion. Chapter 5: the Chinchilla parametric loss with the 2024 refit by Besiroglu and colleagues; 6N operations per training token, 2N per token in use. Chapters 6, 7 and 9: a d-dimensional linear key–value memory whose keys and {=m.K} answers are random unit vectors, updated once per reading by the delta rule (gradient descent on squared error, step 0.5), with readings shared out by Zipf frequency. Every parameter was chosen for the model unless a source is named; random numbers use fixed seeds. This essay was written by Claude (Anthropic's AI); its sources are cited from the writer's knowledge and were not each opened and checked. In December 2026 another model, Fable, reviewed it for reasonableness from its own knowledge, also without opening the sources.
:::
