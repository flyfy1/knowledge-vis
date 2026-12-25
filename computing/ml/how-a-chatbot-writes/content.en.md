---
lang: en
---

::: strings
doc.title: How a Chatbot Writes a Sentence · An Interactive Essay
doc.desc: One token at a time: cutting text, counting pairs, turning words into numbers, attention, temperature sampling, and training. Eight small models run for real on this page, trained from scratch in your browser with no network access.
nav.back: ← Knowledge Index
nav.lang: Language
:::

::: prose hero
Computing & Intelligence · Machine Learning · An Interactive Essay {#hero.kicker .kicker tag=div i18n=text}
:::

# How a Chatbot Writes a Sentence {#hero.title}

::: prose hero-2
It does not plan the whole sentence and then type it out.<br>It picks one small piece at a time, and keeps picking. {#hero.sub .sub}

You ask a chatbot a question, and the answer rises up a small piece at a time. This essay asks just one question: **behind the screen, how is each small piece picked?** The eight models below all run on this page. They learn on the spot from a small corpus I wrote ({lines} short everyday sentences): cutting text into tokens, counting what follows what, turning words into numbers, deciding which earlier text to look at, drawing by probability, and correcting themselves bit by bit during training. They are several orders of magnitude smaller than real chat models, but each step does the same kind of computation. {#hero.lead .lead}

An AI wrote this page, and it is about the same kind of thing that AI is. I only say what computation happens here, and I do not discuss whether that computation counts as “understanding”. **The page explains the mechanism, not how any particular product works**; most of the details of each product are not public. Figures with a source (parameter counts, training-data sizes, window lengths and so on) come from papers or from vendors’ public documentation, and the dates are written next to them. Every other number is computed on the spot by the models on this page, and it will change if the corpus changes. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: First, cut the text into chunks
ch2.title: Look only at the previous token and guess the next
ch3.title: Look at more tokens: smoother text, but more copying
ch4.title: Turning words into lists of numbers
ch5.title: Which earlier tokens matter: attention
ch6.title: From probabilities to a choice: temperature and truncation
ch7.title: Training: push the right answer up a little
ch8.title: Putting it all together
ch9.title: Using a chat AI with this key in hand
:::

::: prose ch1
Models read and write tokens, not characters or words: entries in a list of common fragments counted from the corpus. {#ch1.law .law}

When you type, you enter one letter at a time. A chat AI, however, receives a string of numbers, and each number stands for one fragment in a list. A fragment may be one letter, a common word or half a word; in a language written without spaces, such as Chinese, it can even run across two words. The list is called the **vocabulary**, and its fragments are called **tokens**. {#ch1.p1}

Where does the list come from? The most common method is called **byte-pair encoding** (BPE). First, treat every character as a fragment. Count which two fragments most often sit next to each other, join them into a new fragment, and record it in the list. Then count again, and join again. The whole process knows nothing about grammar; it only counts. {#ch1.p2}
:::

::: prose ch1-2
### Merging step by step on this page’s small corpus {#ch1.model.title}

Drag “merge count” to watch the corpus get shorter and the vocabulary get longer. The sentence below is re-cut with the current list at each setting. You can also type your own sentence in the box. “␣” marks a space: in English, a word’s leading space belongs to its token. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Line chart: merge count on the horizontal axis, number of tokens in the whole corpus on the vertical axis
ch1.leg.len: Tokens in the corpus
ch1.leg.now: Current merge count
ch1.leg.stop: Later chapters stop here
ch1.ctl.m: Merge count
ch1.ctl.text: Cut this sentence:
:::

::: prose ch1-3
The most recent merges learned (fragment + fragment → new fragment, × how often they sit next to each other in the corpus): {#ch1.recent .sub2 i18n=text}
:::

::: strings
ch1.read.vocab: Vocabulary size (starting letters and punctuation + merged fragments)
ch1.read.len: Tokens in the whole corpus
ch1.read.ratio: Average characters per token
ch1.read.mine: Tokens in your sentence
:::

::: prose ch1-4
You should have noticed: the first merge joined a space and “t” into “{m1}”, the start of “the”, “to” and “today”; that pair occurred {m1c} times in the corpus. By merge {stop}, the corpus had shrunk from {chars} characters (spaces and punctuation included) to {tokStop} tokens, about {ratio} characters per token, and the vocabulary held {vocabStop} fragments. Every later chapter uses the list as it stood at merge {stop}. Stopping here is my rule: after this point the most frequent pair occurs fewer than {minPair} times (the next pair occurs only {nextC} times). Merging further produces whole words such as “yesterday” and “thirsty”, and fragments such as “ig” and “nds”, and each of them occurs only twice. Nor is a token always a whole word: with the list at merge {stop}, “this” is still cut into “␣th” + “is”, because the word occurs only twice in this corpus, while “{sampleLong}”, which turns up often, has become a single token. {#ch1.p3}

If you keep merging, by merge {total} no pair occurs twice any more, and the last pieces built include whole words, such as “{late}”. The smaller the corpus, the more the list turns into memorization. Real tokenizers are trained on huge amounts of text, with the vocabulary size fixed in advance; Llama 3’s vocabulary has 128K tokens (Meta 2024). In a vocabulary like that, common fragments are one token and rare words are split into several pieces. The same sentence in another language, or with another tokenizer, can come out as a very different number of tokens. {#ch1.p4}

This tokenizer merges from single characters. Production systems usually start from bytes (a common Chinese character takes 3 bytes in UTF-8), so any text can be split. It was also trained on a corpus of only {chars} characters, so its list is small and skewed. {#ch1.limit .take}
:::

::: strings
ch1.recent.none: No merges yet.
ch1.cv.x: Merge count →
ch1.cv.y: Tokens in the corpus
ch1.say.zero: No merges yet: each character is one token, and the vocabulary holds just the {base} characters and punctuation marks that appear in the corpus.
ch1.say.early: Merge {m} joined “{a}” and “{b}” into “{ab}”: this pair sat next to each other {c} times in the corpus, the most of any pair at this point.
ch1.say.late: Merge {m} made “{ab}”: this pair sat next to each other only {c} times, already below my threshold of {minPair}. Later chapters use the list as it stood at merge {stop}.
ch1.say.rote: Merge {m} made “{ab}” from a pair seen only {c} times. Merges like this no longer find common fragments; they build up, piece by piece, rare words that occur only a couple of times in the corpus. Later chapters use the list as it stood at merge {stop}.
ch1.say.unk: The {x} you typed never appears in this corpus, so it is not in the list and has to stand alone as one piece (shown in red). A real tokenizer merges from bytes, so any text can be cut, and this never happens.
ch1.say.unkN: The {n} characters you typed, {x}, never appear in this corpus, so they are not in the list. Each one stands alone as its own piece (shown in red). A real tokenizer merges from bytes, so any text can be cut, and this never happens.
ch1.unk.item: “{x}”
ch1.unk.sep: ", "
:::

::: prose ch2
The simplest “language model” is a count table: in the corpus, what came after each token, and how many times. {#ch2.law .law}

Type “good” on a phone keyboard and the suggestion bar may offer “morning” and “night”. It is guessing the next word, and the basis for the guess can be very plain: what most often came after “good” in the past. {#ch2.p1}

Carry the idea through: take the corpus cut in chapter 1 and note every pair of neighboring tokens. To find out what should follow a given token, look up its row, divide each count by the row total, and you get a set of probabilities. In 1948, Claude Shannon used this kind of counting, based on the statistics of letters and words, to produce sentences that looked somewhat like English. {#ch2.p2}
:::

::: prose ch2-2
### A “what comes next” count table {#ch2.model.title}

Pick a token and see which tokens followed it and how many times. Then press “write a sentence from this table”: each step looks only at the previous token and draws the next one in proportion to its row. {#ch2.model.how .how}
:::

::: strings
ch2.ctl.ctx: Previous token:
ch2.btn.gen: Write a sentence from this table
ch2.read.n: Times it was followed by anything
ch2.read.k: Different tokens that followed it
ch2.read.top: Most common next token
ch2.read.pairs: Neighboring pairs recorded in the whole table
:::

::: prose ch2-3
Take “{ctx}” as an example: it appears before other tokens {ctxN} times in the corpus, and it is followed by {ctxK} different tokens. The most common of these, “{top1}”, occurs only {top1c} times. A sentence written from this table has every pair of neighboring tokens really adjacent somewhere in the corpus, yet the whole sentence often does not make sense: the model remembers only the last step, and forgets whom it was talking about. {#ch2.p3}

This is called a **bigram** model. Real chat AI has not changed this either: at each step it outputs a table of “which token comes next” probabilities. What changed is how the table is computed. Earlier translation software counted words in the same way, to pick the sentence that reads best; see [[how-machine-translation-works#ch4|How Does Google Translate Work?, chapter 4]]. A chat program of the 1960s guessed no words and only applied rules; see [[what-the-turing-test-shows#ch6|Has Any AI Passed the Turing Test?, chapter 6]]. {#ch2.p4}

This table holds only the frequencies it counted. It records {pairs} pairs of neighboring tokens in all. Any pairing that never appears in the corpus gets probability zero, so many perfectly normal phrasings are judged “impossible”. The next chapter shows how serious this is. {#ch2.limit .take}
:::

::: strings
ch2.unit.c: {c} times
ch2.unit.c1: {c} time
ch2.bars.more: {n} more, each seen once
ch2.bars.moreMixed: {n} more, not drawn
ch2.say.one: “{ctx}” was followed {n} times in all, and every time by “{top}”. By this table, the only possible next token is “{top}”, at 100%.
ch2.say.many: “{ctx}” has been followed by {k} different tokens. The most common is “{top}”, {c} times, or {p}%. The model can only give the proportions in this row; that is all it has.
ch2.say.tie: “{ctx}” has been followed by {k} different tokens. The most frequent ones are tied: {ties} of them, each {c} times and each {p}%, and “{top}” is one of them. The model can only give the proportions in this row; that is all it has.
ch2.unit.tie: {top} and {n} other tokens
:::

::: prose ch3
The further back it looks, the smoother the sentences; but on a small corpus, looking further back means copying more, and the model is lost when it meets an earlier context it has not seen. {#ch3.law .law}

One token of context is not enough, so look at two, or three. Look only at “is”, and “sweet” may follow, which gives “the cat is sweet”, although in this corpus only fruit is ever sweet. Look up the two tokens “cat is”, though, and the corpus has only “cute” after them, so that sentence can no longer be written. {#ch3.p1}

The cost is that the table gets sparse: the longer the context, the less often the same context repeats in the corpus. Below, the context length goes from 0 to 3 (“look back 0 tokens” means drawing only by each token’s overall frequency). To check this, I wrote {heldN} more test sentences that the model has never seen, and asked at each step whether the table can find the context and the correct next token. {#ch3.p2}
:::

::: prose ch3-2
### How many earlier tokens to look at {#ch3.model.title}

Drag the slider to change how far back it looks, and press “write three more” to see what it writes. The bars show three measures for each length: how many of the {runs} written sentences match a corpus sentence exactly; on the test sentences, how many steps have a context that never appeared; and how many steps put the correct next token at probability zero. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Bar chart: copying rate, unseen-context rate and zero-probability rate when looking back 0 to 3 tokens
ch3.leg.copy: Written sentences that are corpus sentences
ch3.leg.unseen: Test sentences: context not in the table
ch3.leg.zero: Test sentences: correct answer has probability 0
ch3.ctl.order: Looking back over
ch3.btn.gen: Write three more
ch3.read.copy: Of the {runs} sentences, the ones that match a corpus sentence exactly
ch3.read.unseen: Steps on the test sentences whose context was never seen
ch3.read.zero: Steps on the test sentences where the correct answer had probability 0
:::

::: prose ch3-3
The numbers are clear. Looking back 1 token, verbatim corpus sentences make up only {copy2} of the {runs} written; looking back 3 tokens, {copy4}. Meanwhile, on the {heldN} test sentences, the steps whose context cannot be found go from {unseen2}% to {unseen4}%, and the steps where the correct answer has probability zero go from {zero2}% to {zero4}%. The further it looks, the more it becomes a parrot, and the less it can handle new sentences. {#ch3.p3}

This is called **data sparsity**. Making the corpus many times larger helps, but it does not cure the problem at the root: the combinations of earlier tokens grow exponentially with length, and a corpus never catches up. To get past this, the model has to learn what a count table cannot: that “the dog sleeps at home” also makes sense, given “the cat sleeps at home”. In other words, it has to know that cats and dogs are alike. {#ch3.p4}

Real n-gram models do smoothing (giving unseen combinations a little probability) and more careful backoff. This page does only the simplest backoff: if a long context cannot be found, it steps back to a shorter one. That lets it keep writing, but it does not make the zero-probability problem go away. {#ch3.limit .take}
:::

::: strings
ch3.unit.order: {v} tokens
ch3.unit.order1: {v} token
ch3.copied: corpus sentence
ch3.cv.x: Tokens of context looked back at
ch3.unit.sent: {v} sentences
ch3.unit.sent1: {v} sentence
ch3.say.zero: Looking back 0 tokens: it draws only by each token’s overall frequency, so each token ignores what came before. What it writes is a jumble of common fragments that almost never reads like a sentence.
ch3.say.mid: With context length {v}: verbatim corpus sentences make up {copy} of the {runs} written; on the test sentences, {zero}% of the steps put the correct next token at probability zero.
ch3.say.far: With context length {v}: of the {runs} sentences written, {copy} match a corpus sentence word for word, so the model is mostly reciting. On the test sentences, {unseen}% of the contexts were never seen, and {zero}% of the steps give the correct answer probability 0.
:::

::: prose ch4
The way to let the model know that “cat” and “dog” are alike is to turn each word into a list of numbers, so that words which often appear in similar places get similar numbers. {#ch4.law .law}

You have never seen the sentence “the dog sleeps under the tree”, yet you know it makes sense, because you know a dog and a cat are the same kind of animal. A count table has no notion of “kind”: to it, the gap between “cat” and “dog” is as big as the gap between “cat” and “coffee”. {#ch4.p1}

A saying in linguistics goes: you know a word by the company it keeps. Following this, count which tokens appear in the two positions before and after each token; this gives a co-occurrence table. Then compress that table to at most {dims} numbers per word. The list of numbers is called a **word vector**. The closer two word vectors point in the same direction, the more alike the contexts in which the two words appear in the corpus. {#ch4.p2}
:::

::: prose ch4-2
### Word vectors computed from “company kept” {#ch4.model.title}

Pick a word (click a dot on the map, or use the drop-down) and see which words are closest to it. Drag “numbers per word” to see how messy things get with only one or two numbers. The map flattens the high-dimensional points into two dimensions for you to see; the “nearest words”, however, are computed across all the dimensions. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: Scatter plot: the word vectors of {mapN} common words, flattened to two dimensions; color shows the kind
ch4.ctl.k: Numbers per word
ch4.ctl.word: Look at this word:
ch4.read.nb: Nearest word
ch4.read.cos: Cosine similarity between the two (1 = same direction)
ch4.read.good: Words on the map whose nearest neighbor is of the same kind
:::

::: prose ch4-3
With the default {k0} numbers, the nearest word to “{word}” is “{nb}”, with cosine similarity {nbCos}; of the {mapN} words on the map, {good8} have a nearest neighbor of the same kind. Cut the numbers to 2 and this falls to {good2}. Nobody told the model which words are animals or drinks; it only looked at each word’s neighbors. {#ch4.p3}

This is called **distributed representation**. This page’s method first counts co-occurrences, then computes “positive pointwise mutual information” (PPMI: how much more often a pair occurs together than chance would predict), and finally does a matrix factorization, keeping the most important directions. It is the classic method that Levy, Goldberg and Dagan compared in 2015. Real chat models do not count a table first. In training (chapter 7) they treat each token’s vector as numbers to be adjusted, and learn them directly; the end result is still that tokens used in similar ways get similar vectors. The site’s <a href="../embeddings/#step1">Word Embeddings · Words as a Map</a> covers cosine similarity and analogies in detail. {#ch4.p4}

This corpus is one I wrote for the demo, and on purpose it puts words of the same kind in similar sentences, which is why they cluster so cleanly. Place words have few sentences, so they cluster poorly. Real models’ vectors are much longer (GPT-3 uses 12288 numbers per token, Brown et al. 2020), are learned from huge amounts of text, and absorb whatever biases that text contains. {#ch4.limit .take}
:::

::: strings
ch4.group.0: Animals
ch4.group.1: Food
ch4.group.2: Drinks
ch4.group.3: Family
ch4.group.4: Places
ch4.unit.good: {v} / {n}
ch4.say.good: With {k} numbers, the nearest word to “{w}” is “{nb}” (cosine {cos}). Of the {n} words on the map, {good} have a nearest neighbor of the same kind: similar words have already clustered together.
ch4.say.good1: With 1 number, the nearest word to “{w}” is “{nb}” (cosine {cos}). Of the {n} words on the map, {good} have a nearest neighbor of the same kind: similar words have already clustered together.
ch4.say.poor: With only {k} numbers, the nearest word to “{w}” is “{nb}” (cosine {cos}), but of the {n} words on the map only {good} have a nearest neighbor of the same kind: so few numbers cannot hold “which words are alike”.
ch4.say.poor1: With only 1 number, the nearest word to “{w}” is “{nb}” (cosine {cos}), but of the {n} words on the map only {good} have a nearest neighbor of the same kind: so few numbers cannot hold “which words are alike”.
:::

::: prose ch5
Attention means each token scores every earlier token, then mixes their information together, weighted by those scores. {#ch5.law .law}

“Mom bought some apples, because they are sweet.” When you read “they”, you look back to find what it refers to: not Mom, but the apples. The nearest word to “they” is “because”, but the nearest is not always the most important. The count table of chapter 3 looks only at the few tokens right next to it, and treats them all alike: it looks at all of them or at none of them. {#ch5.p1}

**Attention** takes a different approach. Each token carries three things: a **query** (what kind of earlier token I am looking for), a **key** (what kind of token I am), and a **value** (the information I hand over when I am looked at). The current token’s query takes a dot product with each earlier key to get a score. The scores are divided by √d (here each key has d = 4 numbers, so we divide by 2), and a softmax turns them into weights that add up to 1. Finally, the values are added up using those weights to form the current token’s new vector. This is the “scaled dot-product attention” of the 2017 Transformer paper. {#ch5.p2}
:::

::: prose ch5-2
### One attention head, every step shown {#ch5.model.title}

Click a token in the sentence to see the score and the weight it gives each earlier token (including itself). It cannot look forward. Drag the “distance penalty” to subtract more from tokens farther away. {#ch5.model.how .how}
:::

::: strings
ch5.ctl.slots: Choose a token to inspect
ch5.ctl.slope: Distance penalty (points per token)
ch5.read.top: Earlier token it looks at most
ch5.read.w: Weight on that token
ch5.read.near: Nearest word to the new mixed vector
:::

::: prose ch5-3
By default, “they” gives {wThing}% of its attention to “apples”, and the mixed vector is closest to “{near0}”. After this step, the slot for “they” holds mostly information about the apples. Drag the distance penalty up to 2, and “they” looks almost only at itself ({wSelf2}%); its new vector is closest to “{near2}”, and the link back to the apples is lost. {#ch5.p3}

The “distance penalty” here is a simplified version of a real 2022 method (ALiBi): the score falls linearly with distance, so the farther back a token is, the more it is docked. In real models, queries, keys and values are all learned. One layer has many such heads working side by side, each finding its own kind of relation, and many layers are stacked. GPT-3 has 96 layers with 96 heads each (Brown et al. 2020). The site’s <a href="../attention-mechanism/#step0">Attention · Every Word Decides Where to Look</a> breaks the dot product and softmax down in more detail. In translation, what it looks back at is the original; see [[how-machine-translation-works#ch5|How Does Google Translate Work?, chapter 5]]. {#ch5.p4}

This head’s queries and keys are hand-set on four features (person, thing, action, function word), only to lay the arithmetic out for you. Its values borrow the word vectors from chapter 4 (the comma has no word vector and counts as all zeros). Real attention heads learn things that often cannot be named as one feature, and they do not usually resolve references as cleanly as this. {#ch5.limit .take}
:::

::: strings
ch5.th.tok: Token
ch5.th.key: Key
ch5.th.dot: q·k
ch5.th.scaled: ÷2
ch5.th.bias: Dist.
ch5.th.score: Score
ch5.th.w: Weight
ch5.q: Query for “{t}” (person, thing, action, function word) = {q}
ch5.say.first: “{t}” is the first token of the sentence. There is nothing before it to look at, so all 100% of its weight is on itself.
ch5.say.flat: The query for “{t}” looks for nothing in particular, so the {n} tokens before it (including itself) all get the same score, {w}% each. Attention is flat.
ch5.say.self: “{t}” looks most at itself ({w}%): with the distance penalty, no earlier token can score higher than itself.
ch5.say.focus: “{t}” gives {w}% of its attention to “{top}”. After mixing, its new vector is closest to “{near}”.
ch5.say.tie: “{t}” splits its attention evenly between “{top}” and “{top2}”, {w}% each. The mixed new vector lies between the two, closest to “{near}”.
ch5.say.self0: “{t}” looks most at itself ({w}%): its query and its own key match best.
ch5.slot.aria: {t}, weight {w}%
ch5.slot.aria0: {t}, later in the sentence, not visible
:::

::: prose ch6
The model’s last output is a table of probabilities; the token actually written is drawn from it like a lottery. Temperature and truncation only change the drawing rule, not what the model knows. {#ch6.law .law}

Ask a chat AI the same question twice and the answers often differ. It has not changed its mind. At each step it has a table of next-token probabilities, and it draws one like a lottery. Different draws lead to different sentences from there on. {#ch6.p1}

The drawing rule can be adjusted. **Temperature** T: raise each probability to the power 1/T, then rescale so the total is 1. When T is below 1, large probabilities grow and small ones shrink, so the draw increasingly favors only the top choice; when T is above 1, the differences are flattened and unlikely tokens get a better chance. T = 0 always takes the top choice (called “greedy”). **top-k** keeps only the top k. **top-p** counts down from the top choice and stops once the running total reaches p; everything below is cut off, and the rest are rescaled. {#ch6.p2}
:::

::: prose ch6-2
### One probability table, different drawing rules {#ch6.model.title}

This uses the count table from chapter 2. Choose a context, then adjust temperature, top-k and top-p to see how the probabilities are redistributed. Press “write five” to write from the start of a sentence using these rules. {#ch6.model.how .how}
:::

::: strings
ch6.ctl.ctx: Previous token:
ch6.leg.raw: Raw probabilities from the count table
ch6.leg.shaped: Probabilities after adjustment
ch6.leg.cut: Cut off
ch6.ctl.T: Temperature T
ch6.ctl.k: top-k
ch6.ctl.p: top-p
ch6.btn.gen: Write five
ch6.read.top: Top choice’s probability now
ch6.read.kept: Tokens still in the lottery
ch6.read.h: Uncertainty (entropy, bits)
ch6.read.dist: Distinct sentences out of 100 written with these rules
:::

::: prose ch6-3
Take “{sctx}” as an example: the count table gives the top choice {p1T1}%. Lower the temperature to 0.5 and the top rises to {p1T05}%; raise it to 2 and it falls to {p1T2}%. Writing 100 sentences from the start of a sentence: at temperature 0 all of them are the same sentence, at temperature 0.5 there are {dist05} distinct sentences, and at temperature 1 there are {dist1}. {#ch6.p3}

Low temperature gives steady, repetitive answers; high temperature gives more variety, and also more chances to go off course. In 2020, Holtzman et al. noted that always taking the most likely word makes text come out “bland and strangely repetitive”, and proposed top-p, which cuts off the “unreliable tail” of the distribution. Chat apps generally do not let users adjust these knobs. For developers, the APIs used to expose temperature and top-p. By November 2026, the API documentation for the latest OpenAI and Anthropic models says not to pass these parameters any more, and leaves the drawing rules to the vendor. Open-weight models you run yourself can still have them set. The site’s <a href="../llm-sampling/#step1">How an LLM Writes Word by Word</a> has more exercises on temperature and truncation. {#ch6.p4}

Temperature and truncation do not make an answer more correct; they only change how much risk is taken. If the table itself puts the wrong answer first, every draw will reach it. Also, the page’s “temperature 0” writes the same sentence every time. On a real service, temperature 0 does not guarantee identical output either (Anthropic’s API documentation specifically warns of this). {#ch6.limit .take}
:::

::: strings
ch6.unit.T0: 0 (greedy)
ch6.unit.koff: no limit
ch6.unit.kept: {v} / {n}
ch6.unit.sent: {v} sentences
ch6.unit.sent1: {v} sentence
ch6.say.greedy: Temperature 0: each step takes the top choice (ties go to whichever comes first in the table), so every write gives the same sentence. Distinct sentences among 100 written this way: {dist}.
ch6.say.plain: Temperature 1, no truncation: the count table’s probabilities as they are, with “{top}” at {p}%. Distinct sentences among 100 written this way: {dist}.
ch6.say.sharp: Temperature {T}, below 1: the top choice “{top}” rises from {p0}% to {p}%, so the draw is more conservative. Distinct sentences among 100 written this way: {dist}.
ch6.say.sharpTie: Temperature {T}, below 1: the tied top choices “{top}” and “{top2}” each rise from {p0}% to {p}%, so the draw is more conservative. Neither can pull ahead of the other; lowering the temperature further only keeps them even. Distinct sentences among 100 written this way: {dist}.
ch6.say.flat: Temperature {T}, above 1: the top choice “{top}” falls from {p0}% to {p}%, so unlikely tokens have a bigger chance. Distinct sentences among 100 written this way: {dist}.
ch6.say.cut: After truncation, tokens left in the lottery: {kept}; the other {cut} can never be drawn. The top choice “{top}” now has {p}%. Distinct sentences among 100 written this way: {dist}.
:::

::: prose ch7
Training means repeating one thing: look at how much probability the model gives the real next token in the corpus, then nudge all the parameters a small step in the direction that makes that probability larger. {#ch7.law .law}

The table in chapter 2 was counted. A real model has no such table, only a huge set of numbers (called parameters), and its probabilities are computed from those numbers. At the start these numbers are random, and the model has no idea what the next token should be. {#ch7.p1}

How do we measure how wrong its guesses are? Look at the probability p it gives the correct answer, and record −ln p: 100% scores 0, 1% scores 4.6. Average this score over every step in the corpus and you get the **cross-entropy loss**. Training uses <a href="../gradient-descent/#step0">gradient descent</a> to push this average down: work out which way each parameter should move to shrink the loss, move everything a small step, then compute again and step again. {#ch7.p2}
:::

::: prose ch7-2
### Training a small network on the spot {#ch7.model.title}

The network is simple. The previous token first becomes d numbers (its vector), then is multiplied by a matrix to give a score for each possible next token, and a softmax turns the scores into probabilities. Press “start training” and watch the loss fall from blind guessing. You can change the learning rate and the vector length d, then press “reinitialize” to start over. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Line chart: training steps against loss. The grey dashed line is blind guessing; the gold dashed line is the lowest loss the count table can reach
ch7.leg.loss: Loss (cross-entropy)
ch7.leg.guess: Blind guess: equal probability for every token
ch7.leg.floor: Lowest possible: the chapter 2 count table’s score
ch7.ctl.lr: Learning rate
ch7.ctl.d: Vector length d
ch7.btn.go: Start training
ch7.btn.reset: Reinitialize
ch7.leg.model: Probabilities the network gives now
ch7.leg.count: Proportions in the count table
ch7.read.step: Training steps so far
ch7.read.loss: Current loss
ch7.read.floor: Lowest possible loss
ch7.read.ppl: Equivalent to how many tokens it hesitates among at each step (e to the power of the loss)
:::

::: prose ch7-3
At the start the loss is ln {V} ≈ {lnV}: the network chooses among {V} candidates (the {Vused} tokens the corpus uses, plus one start-of-text marker), and at first it treats them all alike, which is blind guessing. (The vocabulary in chapter 1 has {vocabStop} fragments, more than {Vused}, because many fragments are no longer used once the text is cut: after two pieces are merged, every place they sat side by side is replaced.) However you train it, a model that looks only at the previous token cannot go below {floor}. That is the chapter 2 count table’s score, and it means hesitating among about {pplFloor} tokens at each step. With a large enough vector length d and a suitable learning rate, the network falls to the neighborhood of this line, and its probability bars take the shape of the count table: gradient descent has “counted out” the table by itself. With d = 2 it cannot get down there. Drag the learning rate to the far right (50) and every step overshoots, sending the loss soaring. {#ch7.p3}

This small network looks only at the previous token, so its limit is the count table. Real chat models use the same loss and the same “small step” idea, but stack many layers of attention on top and look back over thousands of tokens. The published figures run from several hundred billion to more than a trillion parameters, and from ten-odd trillion to more than thirty trillion training tokens (see chapter 8). Every sentence and every step in the corpus pushes the probability of “the token that really comes next” up a little. The site’s <a href="../backpropagation/#step0">Backpropagation · Error Flows Back Through the Network</a> explains how each parameter’s move is worked out; for what a network is in the first place, see <a href="../what-a-neural-network-is/#ch3">What Is a Neural Network?</a> {#ch7.p4}

Here every step computes the gradient over the whole corpus, using the plainest gradient descent. Large models look at a small batch of text per step, use improved algorithms such as Adam, and compute in parallel across many chips. The seven learning-rate settings, the size of the initial random numbers (about 0.1) and the number of steps per second in the animation were all chosen by me for the demo; none comes from a paper. Also, memorizing the training corpus very well does not mean doing well on new sentences; this is called <a href="../overfitting/#step0">overfitting</a>. {#ch7.limit .take}
:::

::: strings
ch7.btn.pause: Pause
ch7.btn.step: Train 200 steps
ch7.bars.cap: When the previous token is “{ctx}”, the probabilities the network gives, against the proportions in the chapter 2 count table:
ch7.cv.x: Training steps →
ch7.cv.y: Loss
ch7.say.start: Training has not started. The parameters are random, the model gives each token about the same probability, and the loss is {loss}, close to blind guessing’s {lnV} (= ln {V}).
ch7.say.going: Step {step}: loss {loss}, still {gap} above the lowest possible {floor}. At each step, the next token that really appears in the corpus is pushed up a little, and the rest are pushed down a little.
ch7.say.near: Step {step}: loss {loss}, only {gap} above the lowest possible {floor}. The probabilities the network gives are already close to the chapter 2 count table.
ch7.say.stuck: Step {step}: loss {loss}, still {gap} above the lowest possible, and almost no longer falling. With only {d} numbers per vector, the network cannot hold the whole count table, so it can only approximate it.
ch7.say.diverge: Learning rate {lr} is too large: each step overshoots the valley, the loss shoots up toward infinity, and training fails. Press “reinitialize” and try a smaller learning rate.
:::

::: prose ch8
A chat AI writing a sentence is the steps of the previous chapters repeated many times: read the context, compute the probabilities of the next token, draw one, append it, and do it again. {#ch8.law .law}

The previous seven chapters each took apart one part. Now connect the tokenizer from chapter 1, the count table from chapter 3 and the drawing from chapter 6, and write one step at a time. At each click, the model does just one thing: it reads the context, gives a probability table, draws one token, and attaches it to the end. {#ch8.p1}
:::

::: prose ch8-2
### One token at a time {#ch8.model.title}

Start from “{prompt}”. Press “write next token” to see which stretch of context it looks at this step (gold frame), what probability table it gives, and which token it draws (green). You can change how far back it looks and the temperature. {#ch8.model.how .how}
:::

::: strings
ch8.ctl.order: Looking back over
ch8.ctl.T: Temperature T
ch8.btn.step: Write next token
ch8.btn.finish: Write until the full stop
ch8.btn.reset: Start over
ch8.read.len: Tokens written so far
ch8.read.ctx: Context actually looked at this step
ch8.read.p: Probability of the drawn token, after temperature
:::

::: prose ch8-3
Seen from outside, a chat AI “writing” is just this loop. Where real chat models differ, almost all of it lies in the step that “gives the probability table”. Their table is not looked up; it is computed by stacking many layers of vectors like chapter 4 and attention like chapter 5, and every number in it was trained as in chapter 7. They also look back over much longer contexts. {#ch8.p2}

How big is the gap? In the table below, the two columns on the left are this page’s models (computed on the spot), and the two on the right are figures reported in two published papers. {#ch8.p3}
:::

::: strings
ch8.table: <thead><tr><th></th><th>This page’s count table (3 back)</th><th>This page’s network (d = 8)</th><th>GPT-3<br>(2020)</th><th>Llama 3 405B<br>(2024)</th></tr></thead><tbody><tr><td>Adjustable numbers</td><td class="m">{entries3} counts</td><td class="m">{netParams} params</td><td class="m">175B</td><td class="m">405B</td></tr><tr><td>Attention layers</td><td class="m">0</td><td class="m">0</td><td class="m">96</td><td class="m">126</td></tr><tr><td>Training text (tokens)</td><td class="m">{tokStop}</td><td class="m">{tokStop}</td><td class="m">300B</td><td class="m">15.6T</td></tr><tr><td>Context it can read (tokens)</td><td class="m">3</td><td class="m">1</td><td class="m">2048</td><td class="m">≤ 128K</td></tr></tbody>
:::

::: prose ch8-4
The GPT-3 figures come from Brown et al. (2020), Table 2.1 and the text; the Llama 3 figures come from Meta’s 2024 paper “The Llama 3 Herd of Models”. Most of today’s chat products do not publish these numbers. The small network on this page has more than {gapGpt3} orders of magnitude fewer parameters than GPT-3, and more than {gapTok} orders of magnitude less training text. {#ch8.tablenote .take}

These two columns are now older models. Large models whose details were published in 2025 mostly use a “mixture of experts” design: the parameters are split into many groups, and each token uses only a small part of them. DeepSeek-V3 has 671 billion parameters in total, uses 37 billion for each token, and was trained on 14.8 trillion tokens (DeepSeek-AI 2024). Kimi K2 has 1 trillion parameters in total, uses 32 billion for each token, and was trained on 15.5 trillion tokens (Kimi Team 2025). Qwen3 was trained on 36 trillion tokens (Qwen Team 2025). The context they can read has also grown a great deal: as of November 2026, the API documentation from Anthropic (Claude) and Google (Gemini) gives limits of about 1 million tokens, depending on the model. {#ch8.tablenote2 .take}

There is one more step: turning a text-continuing model into a chat assistant. A model trained as above only continues text. To make it answer like an assistant, it needs more training. One publicly described method (Ouyang et al. 2022, InstructGPT) first trains on human-written example answers, then has people rank several of the model’s answers and uses those rankings to adjust it further. This is called reinforcement learning from human feedback (RLHF). In a chat, your question and the earlier conversation are usually packed into one stretch of context, and the model continues it with “the assistant’s next line”. {#ch8.p4}

Since 2024, another step has been described publicly: on tasks whose answers can be checked automatically (maths and programming problems), reinforcement learning is used for further training, so the model learns to write a long stretch of “thinking” before it gives an answer (DeepSeek-AI 2025, published in Nature). Many chat products now think before they answer. From this page’s point of view, that thinking is also drawn one token at a time and appended to the context, and the answer that follows can “look at” it. It also takes up room in the window and is billed (Anthropic’s API documentation says thinking tokens count toward the context window and are billed as output tokens). {#ch8.p4b}
:::

::: prose ch8-5
So, on the question “what is it thinking?”, what this page can offer is narrow: at each step it computes a probability table, and then draws one token. Whether this computation counts as understanding is not discussed here. What is certain is that the numbers in the table come from the training text. So it is good at writing the next token that looks like what appears in training text, but it does not guarantee that what it writes is true. {#ch8.p5}

The generator in this chapter looks back only a few tokens, has no attention, and was not trained for dialogue; it can only show the outward process of “one token at a time”. A real model computes dozens of layers of network for every token it writes, which is far more computation. {#ch8.limit .take}
:::

::: strings
ch8.bos: [start]
ch8.ctx.none: (none)
ch8.say.start: Not started yet. Press “write next token”.
ch8.say.step: Looked back at “{ctx}” (context length {L}); possible next tokens in the table: {k}. Drew “{tok}” (probability {p}%).
ch8.say.step0: Looking back 0 tokens: it ignores the context and draws by overall frequency. Drew “{tok}” (probability {p}%).
ch8.say.backoff: It wanted a context of length {want}, but “{full}” never appears in the corpus, so it backs off to length {L}: “{ctx}”. Drew “{tok}” (probability {p}%).
ch8.say.backoff0: It wanted a context of length {want}, but “{full}” never appears in the corpus, so it falls back to overall frequencies and drew “{tok}” (probability {p}%).
ch8.say.end: Drew “{tok}” (probability {p}%). The sentence is finished: the model wrote {n} tokens in all, each drawn one step at a time like this. Press “start over” and write again, and it will probably come out differently.
ch8.say.end1: Drew “{tok}” (probability {p}%). The sentence is finished: the model wrote just this one token. Press “start over” and write again, and it will probably come out differently.
ch8.say.endGreedy: Drew “{tok}”. The sentence is finished: the model wrote {n} tokens in all. At temperature 0 it takes the top choice at every step, so pressing “start over” and writing again gives the same sentence.
ch8.say.endGreedy1: Drew “{tok}”. The sentence is finished: the model wrote just this one token. At temperature 0 it takes the top choice at every step, so pressing “start over” and writing again gives the same sentence.
ch8.say.max: Reached {n} tokens without a full stop, so it stops here. Press “start over” to write again.
:::

::: prose ch9
Remember one sentence: at each step it computes probabilities for the “next token”, then draws one. {#ch9.law .law}

Next time you use a chat AI, you can bring three questions: {#ch9.p1}

{.plain .qs}
1. **Is this kind of content common in the training text?** The probabilities come from the training text (chapters 2 and 7). For common statements, it writes quickly and smoothly. For rare facts and recent events, its probability table is unreliable, yet it will still draw a fluent token. Some products first search the web for it and put the results into the context; then the quality of the answer also depends on what was found. {#ch9.q1}
2. **What did this draw produce?** Ask the same question again and the answer may differ (chapter 6). For an important conclusion, ask several times and rephrase, and check whether it stays consistent. Consistency is not the same as correctness; you still need to check the original source. For what to ask when it checks an argument, see <a href="../../../philosophy/reasoning/how-arguments-work/#ch10">Logical Fallacies and Valid vs Sound Arguments, chapter 10</a>. {#ch9.q2}
3. **How much of the earlier text can it see right now?** It can only see the tokens inside its window (chapters 3 and 5). Windows are now very long (about 1 million tokens, as chapter 8 says), but in a very long conversation the earliest content can still be pushed out of the window or compressed into a summary. Start a new chat and the model itself does not remember the previous one. Some products have a “memory” feature, which works by putting saved points, or old conversations it retrieves, back into the context of the new chat (Claude’s help page, for example, describes memories saved as topics and a search that retrieves earlier chats into a new one). {#ch9.q3}

With the models of the previous chapters, you can now explain for yourself: {#ch9.p2}

- Why the same sentence can come out as a different number of tokens in Chinese and in English: it depends on how many fragments of each language are in the tokenizer’s list (chapter 1). {#ch9.c1}
- Why it can say something wrong with a straight face: at each step it draws the token that “looks right”, not a fact that has been checked (chapters 2 and 6). When it says that it has feelings, or that it has none, the words are drawn in the same way; see <a href="../../../philosophy/mind/what-consciousness-is/#ch11">What Is Consciousness?, chapter 11</a>. {#ch9.c2}
- Why raising the temperature makes answers more varied and more likely to wander off topic (chapter 6). {#ch9.c3}
- Why training needs so much text: the combinations of earlier tokens are too many to count. Only by putting similar words in nearby places (chapter 4), and then training on huge amounts of text (chapter 7), can the model give a sensible probability to a sentence it has never seen. {#ch9.c4}

Put together, it is one sentence: *split into tokens*, *look at the earlier ones*, *compute probabilities*, *draw one*, *append it*. Every number in the probability table is worked out bit by bit from the text by *gradient descent*. {#ch9.sum .sum tag=div}

Related pages on this site: <a href="../llm-sampling/#step0">How an LLM Writes Word by Word</a>, <a href="../embeddings/#step0">Word Embeddings · Words as a Map</a>, <a href="../attention-mechanism/#step0">Attention · Every Word Decides Where to Look</a>, <a href="../gradient-descent/#step0">Gradient Descent · Feeling Your Way Downhill</a>, <a href="../../../probability/stochastic/entropy/#step0">Entropy · The Average of Surprise</a> (the entropy and cross-entropy of chapters 6 and 7), and <a href="../../../probability/stochastic/markov-chains/#step0">Markov Chains Explained: Transition Matrix, Steady State, Examples</a> (the bigram model of chapter 2 is a Markov chain). To see what real large models look like in structure, compute and cost, read on with <a href="../what-a-frontier-model-takes/">“What It Takes to Build and Run a Frontier Large Language Model”</a>. {#ch9.links style="margin-top:2em"}
:::

::: prose footer
How a Chatbot Writes a Sentence · <a href="../../../">knowledge.integ.life</a><br>Models on this page: byte-pair encoding (Sennrich, Haddow, Birch 2016); n-gram count models with longest-context backoff (Shannon 1948); temperature, top-k (Fan et al. 2018) and top-p (Holtzman et al. 2020); word vectors from positive pointwise mutual information on a co-occurrence matrix, factorized (Levy, Goldberg, Dagan 2015); scaled dot-product attention (Vaswani et al. 2017) and a linear distance penalty (ALiBi, Press et al. 2022), with hand-set queries and keys; a “vector plus output layer” network trained with cross-entropy and full-batch gradient descent. Every model is trained in your browser, on this page’s corpus, on the spot. No weights are downloaded and nothing is sent online.<br>Sources for the scale figures: Brown et al. 2020, “Language Models are Few-Shot Learners” (GPT-3); Llama Team, Meta 2024, “The Llama 3 Herd of Models”; Ouyang et al. 2022, “Training language models to follow instructions with human feedback”; DeepSeek-AI 2024, “DeepSeek-V3 Technical Report”; DeepSeek-AI 2025, “DeepSeek-R1” (Nature 645:633–638); Kimi Team 2025, “Kimi K2: Open Agentic Intelligence”; Qwen Team 2025, “Qwen3 Technical Report”. Context-window lengths, sampling parameters, thinking tokens and memory features: Anthropic and Google developer documentation, OpenAI’s model migration notes, and the Claude Help Center, accessed 18 November 2026. {#footer .wrap tag=div}
:::

::: strings
dg.bpe.aria: Diagram: how this page’s tokenizer merges step by step to build two tokens
dg.bpe.cap: How this page’s tokenizer builds “{t1}” and “{t2}”: the bottom row holds single characters, and each box is one merge. “#{n} · {c} times” means this is merge {n}, when that pair sat next to each other {c} times in the corpus. “␣” is a space. The numbers come from this page’s models.
dg.bpe.node: #{n} · {c} times
dg.bpe.leaf: Start: single characters
dg.row.aria: Diagram: reading one row of the count table, turning counts into probabilities, then drawing one
dg.row.cap: All a bigram model does: use the previous token to find a row in the table, divide each count by the row total to get probabilities, then draw one. The numbers are the “{ctx}” row of this page’s corpus (only the first 4 are drawn).
dg.row.prev: Previous token
dg.row.head: This row: what followed
dg.row.c: {c} times
dg.row.c1: {c} time
dg.row.rest: {n} more
dg.row.div: ÷ {n} (row total)
dg.row.draw: Draw one by probability, then append it
dg.ctx.aria: Diagram: the same spot; the longer the context looked at, the fewer possibilities remain in the table
dg.ctx.cap: At the same spot, the longer the context the table is asked about, the fewer “next tokens” it has recorded: from {k0} options down to 1. When only 1 is left, what gets written is a corpus sentence; and an unseen long context is not found in the table at all. The numbers come from this page’s count table.
dg.ctx.q: Next?
dg.ctx.n0: No context: {k} options
dg.ctx.n: Context {L}: {k} options
dg.ctx.n1: Context {L}: only “{top}”
dg.vec.aria: Diagram: from the neighbors on either side of a word, computing a list of numbers for each word
dg.vec.cap: Top: count which words appear in the two positions on either side of each word. Bottom: after counting, computing PPMI and factorizing, the first {d} numbers of each of the three words (teal for positive, red for negative, deeper color for larger absolute value); on the right, the cosine similarity of each with the first word. The numbers come from this page’s model.
dg.vec.win: two places either side
dg.vec.step: Count → co-occur → PPMI → factorize
dg.vec.cos: cosine {cos}
dg.attn.aria: Diagram: inside one attention head, how the query, key and value become a new vector step by step
dg.attn.cap: The order of computation in one attention head, using “{t}” as the example. The row in the middle gives the weights it assigns to each earlier token by default (computed by this page’s model, rounded). The steps in the boxes are schematic.
dg.attn.s1: query q of “{t}” and each earlier key k
dg.attn.s2: dot product q·k, then ÷ √d
dg.attn.s3: (optional) subtract distance penalty
dg.attn.s4: softmax: weights that sum to 1
dg.attn.s5: add the values v, weighted
dg.attn.s6: new vector for “{t}”
dg.attn.w: {w}%
dg.samp.aria: Diagram: the same probability table; first adjust the temperature, then truncate, then draw
dg.samp.cap: The {k} tokens that follow “{ctx}”, one bar each. From top to bottom: the count table as it is; temperature 0.5 (each probability squared, then rescaled to sum to 1); then top-p 0.5 added (counting down from the top choice until half is reached; the grey ones are cut off). Finally, a draw from what remains. The numbers come from this page’s model.
dg.samp.raw: Count table as it is
dg.samp.sharp: Temperature 0.5
dg.samp.cut: Temperature 0.5, then top-p 0.5
dg.samp.top: top: {p}%
dg.samp.draw: Draw one at random
dg.net.aria: Diagram: chapter 7’s small network computes probabilities from the previous token, then the loss adjusts the parameters backward
dg.net.cap: The small network from chapter 7 (d = {d}). Solid lines are the forward pass that computes probabilities; dashed lines are the parameters being nudged backward during training. The three blocks E, W and b hold {total} numbers in all; a real chat model stacks dozens of attention layers and other computation between E and W.
dg.net.in: Previous token, e.g. “{t}”
dg.net.e: Look up E ({V} × {d}): {d} numbers
dg.net.w: × W ({d} × {V}) + b: {V} scores
dg.net.sm: softmax: {V} probabilities
dg.net.loss: Loss −ln p of the true next token
dg.net.back: Gradient descent: nudge each parameter
dg.loop.aria: Diagram: the loop that generates a sentence
dg.loop.cap: The loop by which a chat AI writes, schematically. Each turn adds exactly one token, until it draws a full stop or an end marker.
dg.loop.ctx: Context
dg.loop.model: Next-token probabilities
dg.loop.draw: Draw one
dg.loop.add: Append to the end of the context
dg.loop.stop: Stop if the end marker is drawn
dg.chat.aria: Diagram: to the model, a whole conversation is one long context
dg.chat.cap: Schematic: in a chat, the product packs its instructions, the earlier conversation and your current question into one context, and the model continues with “the assistant’s next line”. When the context is too full, the earliest part may be pushed out or compressed into a summary. Each product’s exact format differs, and most are not public.
dg.chat.sys: Instructions written by the product
dg.chat.old: Earliest turns of the conversation
dg.chat.u1: You: last question
dg.chat.a1: Assistant: last answer
dg.chat.u2: You: this question
dg.chat.think: Assistant: thinking (some products)
dg.chat.a2: Assistant: answer, appended token by token
dg.chat.win: What the model sees at this step
dg.chat.out: Pushed out or summarized when full
:::
