---
lang: en
title: Why a Few Words Do Most of the Work · A Hands-on Essay
desc: The most common words are short and few, and few in a regular way: the second most common word turns up about half as often as the first, and a hundred words make up half of what we say. Starting from counting the words in one book: Zipf's law, Heaps' law of ever-slower new words, why common words are short, how much of a sentence is redundant, what counts as an explanation when random typing also gives Zipf's law, and how language models cut words into tokens, with six hands-on models, ending with the information rate of languages and the bits per character of language models.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.words: {v} words
u.chars: {v} characters
u.letters: {v} letters
u.bits: {v} bits
u.rank: rank {v}
ui.en: English: Alice's Adventures in Wonderland
ui.zh: Chinese: Lu Xun, Call to Arms
ui.seed: New sample
:::

# Why a Few Words Do Most of the Work {#hero}

::: strings
kicker: Language · Statistics · A long essay you can play with
:::

The most common words in every language are short and few,<br>and they are few in a regular way. Is that a coincidence? {.sub}

Count the words in *Alice's Adventures in Wonderland*: a little over twenty-six thousand words, drawn from about 2,600 different ones. The most frequent, *the*, appears more than 1,600 times, and *and*, in second place, appears almost exactly half as often. The hundred most common words make up six tenths of the book; of the roughly 2,500 words left over, more than four tenths occur only once. Count the characters in Lu Xun's *Call to Arms* instead and the numbers change, but the shape is nearly the same. **A handful of words do most of the work. This pattern shows up in almost every language and almost every text, and its shape can be written as a straight line.** This essay uses six hands-on models to explain it. Chapters 1 and 2 measure the pattern. Chapters 3 and 4 ask how it relates to saving effort and saving bits. Chapter 5 takes on a harder question: monkeys typing at random also produce this curve, so what counts as an explanation? Chapter 6 covers how today's language models cut words into tokens, and Chapter 7 surveys the frontier. {.lead}

This essay was written by AI. Both books are public-domain editions. Every number on the page is computed by the page's own code from these two books, and the random parts use fixed seeds. The sources are listed at the end. One book is not a language, so the numbers here describe only these books. Claims that "all languages work this way" come from the cross-linguistic studies listed at the end of the page. The last paragraph of each chapter says what the model leaves out. {.note}

## The second word is half the first {#ch1}

::: strings
toc: Zipf's law
:::

Rank the words in a text by how often they occur. The word at rank r occurs roughly in proportion to 1/r: the second word appears about half as often as the first, and the tenth about a tenth as often. On a plot where both axes are logarithmic, this is a straight line with slope about −1. This is called Zipf's law. {.law}

In the 1930s and 1940s, the American linguist George Kingsley Zipf counted the words in every text he could get his hands on: Joyce's *Ulysses*, American newspapers, Latin, and Chinese material. He noticed something strange. In every language and every kind of text, when words are sorted from most to least frequent, the rank multiplied by the frequency is roughly constant. In a text where the top word occurs 1,000 times, the second word occurs about 500 times, the tenth about 100 times, and the hundredth about 10 times. In 1949 he published these results in *Human Behavior and the Principle of Least Effort*. The pattern had been noticed earlier, too. The French stenographer Jean-Baptiste Estoup pointed it out in 1916, and the American physicist Edward Condon in 1928, but it came to carry Zipf's name.

Let's try this on our two books. *Alice's Adventures in Wonderland* (below, *Alice*) has {=ch1.N} words in total, of which {=ch1.V} are different. *the* appears {=ch1.the} times, *and* {=ch1.and} times, and *to* {=ch1.to} times. The second word is almost exactly half the first, but the third is more than a third of the first. The gaps between the most common few words are not as large as 1/r predicts; the chart below shows this more clearly. *Call to Arms* has no spaces, so we count characters. It has {=ch1.zN} characters in total, of which {=ch1.zV} are different. The character for *de* ("of") appears {=ch1.de} times, and the one for *le* (a perfective particle) {=ch1.le} times. Dividing each count by the total gives the [[bayes-updating#step0|probability]] that a randomly chosen word is that word: in *Alice*, roughly one word in every {=ch1.every} is *the*.

Why use logarithmic axes? On ordinary axes, a curve like 1/r is crushed into the lower left corner. The top few ranks tower over everything, and the thousands of ranks after them hug the floor, so nothing can be seen. With logarithms, log f = log C − α·log r. Each tenfold increase in rank divides the frequency by 10^α, and the curve becomes a straight line whose slope is −α. For how logarithms turn multiplication into addition, see [[exponents-logarithms#step2|Exponentials & Logarithms]].

::: diagram dg-loglog keys=dg.loglog
cap: Figure 1. The same numbers drawn two ways. On the left, ordinary axes: the top few ranks stand high above the rest, and thousands of words form a line that hugs the floor. On the right, both axes logarithmic: 1/r becomes a straight line with slope −1, and the head and tail are both visible. Illustrative.
aria: Diagram: on the left, ordinary axes, a curve that falls steeply and then runs along the floor; on the right, logarithmic axes, the same points forming a sloped straight line
lin: Ordinary axes
log: Logarithmic axes
x: Rank
y: Frequency
slope: Slope −1
:::

::: lab ch1-model
model.title: Rank–frequency plot for both books
model.how: Choose a book. Each point is one word (or one character): the horizontal axis is its rank, the vertical axis is how often it occurs, and both axes are logarithmic. Drag the two sliders to choose a stretch of ranks. The gold line is the least-squares fit over that stretch, and the grey dashed line is the ideal 1/r.
ctl.from: Fit starting at rank
ctl.to: Fit ending at rank
cv.aria: Log–log scatter plot: the horizontal axis is rank and the vertical axis is frequency. A gold fitted line and a grey dashed line.
cv.x: Rank
cv.y: Frequency
cv.ideal: Ideal 1/r
read.slope: Fitted slope
read.r2: Goodness of fit R²
read.top: Top 100 ranks, share of the book
read.half: Ranks needed to cover half the book
say.fit: Over ranks {a} to {b}, the fitted slope is <em>{s}</em>.{note}
note.head: The top ranks sit below the line: the most common few words are not as far apart as 1/r says.
note.mid: This stretch is the one closest to the straight line Zipf described.
note.tail: The tail is steeper and forms steps: words that occur once, twice, three times and so on each form their own row.
note.all: When the whole curve is fitted, the thousands of tail points outweigh the few dozen at the head, and the tail pulls the slope steeper.
:::

In *Alice*, the top 10 words make up {=ch1.top10} of the book, the top 100 make up {=ch1.top100}, and just the top {=ch1.halfEn} words cover half. In *Call to Arms*, the top 100 characters make up {=ch1.ztop100}, and the top {=ch1.halfZh} characters cover half. The title's "a hundred words make up half" is about this.

The fitted slope depends on which stretch you choose. Fitting only ranks 10 to 1,000 gives a slope of {=ch1.fitEn} for *Alice* and {=ch1.fitZh} for *Call to Arms*, both close to −1. Fitting only the top 10 ranks gives a slope of just {=ch1.fitHead}: the most common few words are not as far apart as 1/r says. Fitting all the ranks gives {=ch1.fitAll}. The tail contains thousands of points, and each one counts equally in least squares, so the few dozen points at the head get swamped. This is a general lesson: when you straighten a curve on a log–log plot and read off its slope, the result depends heavily on the range you choose and the weight each point receives, and [[regression-correlation#step1|least squares]] itself will not warn you. Chapter 5 returns to this point.

The character curve bends more sharply in the tail. The reason is not hard to guess. Characters form a finite set: the three or four thousand common ones recur constantly, and even a very long book rarely uses more than about ten thousand. Words, by contrast, can be combined to make new ones without limit. So one would expect Zipf's law to look straighter for Chinese words than for characters. We count characters here because segmenting Chinese into words requires a model of its own.

This curve is a long tail. A few words occur very often, and many words occur only once or twice. In a long tail, the mean and the median sit far apart. In *Alice*, the average word occurs {=ch1.meanCount} times, but half the words occur at most {=ch1.medCount} times. See [[numbers-lie#c8|the long tail in *Every Number Was True, and the Conclusion Was Still Wrong*]]. Power-law tails also appear in stock returns, earthquake sizes and city populations; see [[random-walks#ch5|fat tails and stable distributions]] and [[what-magnitude-means#ch6|the Gutenberg–Richter law]].

Two books are only two books. *Alice* is the adventure of a girl, and "alice" ranks 10th in it. A different book would have a different tenth word. Zipf's law describes a shape, not a fixed list. A book of a few tens of thousands of words can only show the top thousand or so ranks clearly; a longer tail needs a corpus of hundreds of millions of words. For English, punctuation has been removed and apostrophes joined (*don't* counts as *dont*). For Chinese, the text was converted character by character from traditional to simplified; a few one-to-many characters may have been converted wrongly. The electronic edition is also missing a few rare characters: in *Hometown*, one rare character is blank in the source file (at least six occurrences), so rare characters are slightly undercounted. When a search engine scores words, the rarer ones weigh more; see [[how-search-engines-rank-pages#ch5|How Search Engines Rank Pages, chapter 5]]. How many words a learner needs in order to read also depends on this curve; see [[why-learning-a-language-is-hard#ch5|How Long Does It Take to Learn a Language, and Why Is It Hard for Adults?, chapter 5]]. A few languages likewise have most of the speakers; see [[how-many-languages-are-there#ch6|How Many Languages Are There?, chapter 6]]. A few surnames also cover most people; see [[why-so-many-people-share-a-surname#ch1|Why Do So Many People Share a Surname?, chapter 1]]. {.take}

## The more you read, the slower new words come {#ch2}

::: strings
toc: Heaps' law
:::

As you read, count how many different words you have seen so far. That number keeps rising, but more and more slowly: it grows roughly in proportion to the total number of words read raised to a power β, where β is less than 1. This is Heaps' law, and it is the same phenomenon as Zipf's law seen from another side. {.law}

Open *Alice*: in the first few sentences, nearly every word is new. By the time you reach the 1,000th word you have seen {=ch2.v1k} different words; by the 10,000th, {=ch2.v10k}; by the end of the book, after {=ch1.N} words, {=ch1.V}. Around the 1,000th word, {=ch2.new1k} of the last thousand words were appearing for the first time. Near the 10,000th word that share has dropped to {=ch2.new10k}, and near the 20,000th to {=ch2.new20k}. New words keep getting rarer, but they never stop. Each new scene in the story brings a fresh batch of new words.

In 1960 Gustav Herdan, and in 1978 Harold Heaps, wrote this growth curve as V ≈ K·n<sup>β</sup>. Heaps was concerned with a practical problem: when a library indexes a growing collection of documents, how large does the index have to be? On log–log axes this is again a straight line, with slope β. To count "how many different words have appeared so far", a program relies on a [[hashing#step0|hash table]]: for each word it reads, it checks whether the word is already in the table, and if not, it records it.

::: lab ch2-model
model.title: Counting new words as you read
model.how: Drag "Words read so far". The text above shows the last short passage up to that point, with words appearing for the first time in gold. The curve below shows how the number of different words grows with the number of words read, on logarithmic axes. The third option is not a real book but words drawn at random from a Zipf distribution, for comparison with the theory.
ctl.n: Words read so far
ctl.a: Zipf exponent α for random draws
btn.zipf: Draw words from Zipf's law
txt.aria: The last passage read up to this point. Words appearing for the first time are highlighted in gold.
cv.aria: Log–log curve: the horizontal axis is words read and the vertical axis is distinct words seen so far. A gold fitted straight line.
cv.x: Words read
cv.y: Distinct words
read.n: Read so far
read.v: Distinct words seen
read.new: New among the last thousand
read.beta: Fitted β
say.book: Read {n}, seen {v} distinct words. Of the last thousand, <em>{nw}</em> were new; the slope of the whole curve is β ≈ {b}.
say.zipf: Words drawn independently from a Zipf distribution with exponent {a}: β ≈ <em>{b}</em>, theoretical value 1/α = {inv}.
:::

Fitting the portion beyond n ≥ 1,000, *Alice* has β = {=ch2.betaEn}, and the characters of *Call to Arms* have β = {=ch2.betaZh}. The set of characters is finite, so new characters arrive more slowly.

Heaps' law is in fact a consequence of Zipf's law. If each word is drawn independently from a Zipf distribution with exponent α (greater than 1), then one can show that β ≈ 1/α. The model on this page checks this: drawing {=ch1.N} words from a Zipf distribution with α = 1.5 gives a fitted β of {=ch2.z15}; with α = 2, β is {=ch2.z2}. The intuition is that a larger α concentrates frequency more heavily on the head, so new words in the tail are harder to draw and the vocabulary grows more slowly. But the formula does not fit *Alice* well. Chapter 1 gives a middle-range fit of α ≈ {=ch1.fitEnAbs}, so 1/α would be {=ch2.invEn}, yet the actual β is only {=ch2.betaEn}. The main cause is not word order. Shuffle *Alice*'s words and count again; this is like drawing words independently from the book's own frequencies. The shuffled β is {=ch2.shufEn}, which is actually further from 1/α. The gap comes from two things. β ≈ 1/α is an approximation for a pure power law that never ends, and it holds on very long texts. A book of 26,000 words uses a finite vocabulary, and its tail is much steeper than its middle (fitting all the ranks in Chapter 1 gives {=ch1.fitAll}), so new words arrive more slowly. The small difference between the ordered and shuffled values ({=ch2.betaEn} versus {=ch2.shufEn}) is the effect of word order: when a new character appears, his name recurs within a few pages, and new words come in batches.

Heaps' law has a practical consequence: **new words never run out.** Of *Alice*'s {=ch1.V} distinct words, {=ch2.hapEn} ({=ch2.once} of them) occur only once. In linguistics these are called *hapax legomena*. In *Call to Arms*, the share of such characters is {=ch2.hapZh}. However large a corpus you collect, the next text will contain words you have never seen. This troubles language models that count word sequences: an unseen combination gets probability zero, the [[how-a-chatbot-writes#ch3|data sparsity of n-gram models]]. Chapter 6 shows how today's models sidestep this with tokens.

The model counts only identical spellings as the same word: *said* and *say* are two words, and *Alice* and *alice* are one. Chinese is not segmented into words at all. The value of β depends on where the fit begins, and longer books give more reliable values. The β of one book should not be read as the β of a language. {.take}

## Why common words are short {#ch3}

::: strings
toc: Short common words: efficient coding
:::

The more often a word is used, the shorter it tends to be: English *the*, *a* and *of*, and the Chinese function words *de* (a possessive particle), *le* (a perfective particle) and *shi* (a copula). If the word lengths were randomly reassigned among the words of the same book, the book would be about half as long again. This is the same logic as giving frequent symbols short codes when compressing data. {.law}

In 1935 Zipf already noticed this and called it the law of abbreviation: the more a word is used, the shorter it becomes. His explanation was "least effort": speakers want to expend as little effort as possible, so frequently spoken things get worn down. We can watch this happen every day: *telephone* becomes *phone*, "electronic mail" becomes "email", and the Chinese *dianzi youjian* (email) becomes *youjian* (mail), and *Beijing Daxue* (Peking University) becomes *Beida*.

In *Alice*, the 20 most common words average only {=ch3.top20} letters. Words that occur once average {=ch3.once} letters. Weighted by how often each word occurs, the average word is {=ch3.act} letters long.

::: lab ch3-model
model.title: Word length and frequency: the real book, a shuffled book, the most efficient book
model.how: Each point is one word in *Alice*: the horizontal axis is its rank (logarithmic) and the vertical axis is its number of letters. The gold line is the mean word length within each frequency band. The three buttons compare three versions of the same book: as written, with word lengths randomly reassigned, and with the most efficient spelling, which gives the most common words the shortest strings (26 one-letter words, then 676 two-letter words, and so on).
btn.act: As written
btn.shuf: Lengths randomly reassigned
btn.opt: Most efficient spelling
cv.aria: Scatter plot: the horizontal axis is word rank (logarithmic) and the vertical axis is word length in letters. A gold average line rises with rank.
cv.x: Rank
cv.y: Letters
cv.mean: Mean word length
read.act: As written, average per word
read.shuf: After random reassignment
read.opt: Most efficient spelling
read.r: Correlation of length with log frequency
say.act: As written: the common words cluster in the lower left, short and numerous. The average word in the whole book is <em>{v}</em> letters.
say.shuf: Give the same word lengths to the words at random, and *the* might become 13 letters long. The average word in the whole book is <em>{v}</em> letters, half as long again.
say.opt: Considering length alone, the most efficient spelling averages only <em>{v}</em> letters per word. Real language is far from this floor: words must be pronounceable, audible and recognizable.
:::

The numbers show two things. First, real language does save effort: if the same word lengths were randomly reassigned, the average word would be {=ch3.shuf} letters long, about half as long again as the actual {=ch3.act}. Second, it does not save effort completely. If you require only that common words be short, giving the 26 most common words one letter each, the next 676 two letters each, and so on, the average word needs only {=ch3.opt} letters. The correlation between word length and frequency is {=ch3.r}: the direction is clear, but it is far from one-to-one.

This is the same principle as compression. The chapter on [[how-much-a-wire-can-carry#ch2|the floor of compression: Huffman and arithmetic coding]] explains that to minimise the average code length, a symbol with probability p should use about −log₂ p bits, so frequent symbols get short codes. Morse code was designed this way in the 1830s: the most common English letter, E, is a single dot, T is a single dash, and the rare Q, Z and J take four signals.

::: diagram dg-morse keys=dg.morse
cap: Figure 2. Morse code gives common letters short codes: E is a single dot and T a single dash, while Q, Z and J take four signals. Language gives common words short forms by the same kind of arrangement. The percentages on the right are each letter's share of *Alice*.
aria: Diagram: Morse codes for six letters, with E, T and A short and Q, Z and J long, and their shares of the book beside them
head: Common letters get short codes
e: {=dg.morse.e}
t: {=dg.morse.t}
a: {=dg.morse.a}
q: {=dg.morse.q}
z: {=dg.morse.z}
j: {=dg.morse.j}
:::

A word's "length" is ultimately its length when spoken. On the page we count letters, but the mouth produces [[phonemes#step1|phonemes]] and syllables. Common words are shortened in speech as well as in spelling. Vowels weaken and move toward the centre of the mouth, so they collapse into a small cluster in [[vowel-space#step1|vowel space]]. In fast speech, English *and* often reduces to little more than a nasal *n*. Phoneticians call this the smooth signal redundancy hypothesis: the more predictable a spot is, the more casually and quickly it is spoken (Aylett and Turk, 2004).

In 2011, Steven Piantadosi, Harry Tily and Edward Gibson proposed a more precise account: word length depends not on frequency itself but on how hard the word is to guess from its context on average. They reported that, across 10 languages, "average information content" predicts word length better than frequency alone. This claim is disputed, and Chapter 7 covers the dispute.

The model counts letters only and ignores pronunciation. The most efficient spelling ignores whether a spelling is acceptable or pronounceable, so it is only a lower bound. English is also shaped by historical spelling: the *k* in *knight* and the *gh* were silent long ago. Chinese characters are each one syllable and cannot be measured this way; Chinese word length has to be measured after segmenting the text into words. Frequent words have another habit: they are replaced more slowly; see [[how-languages-change#ch9|Why Languages Change, chapter 9]]. The spellings that break the rules are concentrated in the commonest words; see [[why-english-spelling-is-strange#ch8|Why Is English Spelling So Weird?, chapter 8]]. English braille also gives its short forms to common words, but there people agreed on them; see [[how-braille-works#ch7|How Does Braille Work?, chapter 7]]. {.take}

## How much of a sentence is redundant {#ch4}

::: strings
toc: Redundancy and entropy rate
:::

If the 27 symbols of English (26 letters and a space) were completely random, each would carry 4.75 bits. A reader who knows the language needs only about 1 bit to guess the next letter. Most of the difference is **redundancy**: it lets us delete half the letters and still read the text, and it lets language survive noise. {.law}

"If you can read this sentence, you don't need so many vowels": Y CN PRBBLY RD THS SNTNC. The trick works because language is full of **redundancy**: the same information is conveyed more than once, and spelling, grammar and meaning constrain the next letter at every step. The size of the redundancy can be measured with Shannon's [[entropy#step2|information entropy]].

Twenty-six letters plus a space make 27 symbols. If they were random and equally likely, each would carry log₂ 27 = {=ch4.H0} bits. But the letters in *Alice* are not equally likely: spaces and *e* are frequent, *z* and *q* rare. Taking only this into account lowers the entropy to {=ch4.H1} bits, a saving of {=ch4.red1}. Taking the surrounding context into account saves more. In 1951 Shannon had people guess English one letter at a time and estimated that each letter carries only 0.6 to 1.3 bits of information. You can work through this experiment yourself in [[how-much-a-wire-can-carry#ch1|Chapter 1 of *How Much a Wire Can Carry*]]. On this estimate, the **redundancy** of English, 1 − H/H<sub>max</sub>, lies between {=ch4.redLo} and {=ch4.redHi}: when the context is known, roughly three quarters of the letters can be guessed.

Chinese uses a different unit. If the {=ch1.zV} characters in *Call to Arms* were equally likely, each would carry {=ch4.zH0} bits; counting character frequencies alone, each carries {=ch4.zH1} bits. A Chinese character carries far more information than an English letter, so deleting one character hurts more than deleting one letter. The model below lets you compare the two directly.

::: diagram dg-redund keys=dg.redund
cap: Figure 3. Redundancy is the part you can guess. The same English sentence, with its vowels removed, is still readable. The bits per letter fall from 4.75 for completely random letters, to about 4.1 using letter frequencies alone, to about 1 on Shannon's estimate. The difference is the redundancy.
aria: Diagram: a sentence with its vowels removed on top; below, three horizontal bars representing 4.75, about 4.1 and about 1 bit per letter
hide: Y CN PRBBLY RD THS SNTNC
full: you can probably read this sentence
b0: Random: {=ch4.H0}
b1: Letter frequencies only: {=ch4.H1}
b2: Shannon's reader: about 1
unit: bits per letter
:::

::: lab ch4-model
model.title: Erase some, see how much can be restored
model.how: Drag "Share erased". A passage is taken from the last 15% of the book, and the chosen share of letters (English, spaces kept) or characters (Chinese, punctuation kept) is erased at random. Below is a simple restorer trained on the first 85% of the book. For each missing word, it looks for the seen word of the same length whose unerased letters all match, and that is most often paired with the neighbouring words. For Chinese, it chooses each missing character by the most common pairing with its neighbouring characters. Green means restored correctly; red means restored wrongly.
ctl.f: Share erased
txt.mask: After erasure
txt.out: Restored by the restorer
txt.aria: A passage with some letters or characters erased, and the restorer's output: correct restorations in green, wrong ones in red
read.erased: Erased in this passage
read.good: Restored correctly
read.rand: Chance of a random guess being right
say.en: With {f} of the letters erased, a restorer that only checks a word list and counts pairs of neighbouring words gets <em>{g}</em> right. A random guess at a letter has only a {r} chance of being right.
say.zh: With {f} of the characters erased, the restorer gets only <em>{g}</em> right. A Chinese character carries far more information than a letter, and looking at one neighbour on each side is not nearly enough. A random guess at a character has only a {r} chance.
:::

These figures are computed on the test part of the book. For English, the whole test part is used ({=ch4.enTest} words). Chinese is compared character by character against all candidates, which is slow, so only the first {=ch4.zhTest} characters of the test part are used. With a quarter of the English letters erased, the restorer gets {=ch4.en25} right; with half erased, {=ch4.en50}; with three quarters erased, still {=ch4.en75}. With a quarter of the Chinese characters erased, it restores only {=ch4.zh25}; with half erased, {=ch4.zh50}. This restorer is crude. It recognises only words that appear in the first 85% of the book and looks only one word to each side. It uses a [[markov-chains#step3|Markov chain]] in which the next item depends only on the previous one, the same kind of thing as the [[how-a-chatbot-writes#ch2|bigram model that predicts the next word]]. People guess much better because they know grammar and the story.

Redundancy is not waste. Telephone lines carry noise, and in a noisy restaurant we miss half of what is said, yet we still understand, thanks to redundancy. Communication engineers work in the opposite direction. They first **remove** redundancy from the source (compression), then add **designed** redundancy (error-correcting codes), because the latter can handle more errors for the same number of bits; see [[how-much-a-wire-can-carry#ch6|Chapter 6 of *How Much a Wire Can Carry*]]. Language's redundancy grew out of long use rather than being designed, so compression software can always make text smaller. [[how-much-a-wire-can-carry#ch3|Compression is prediction]]: the better the model guesses, the fewer bits per letter it needs, and this is exactly what [[entropy#step5|cross-entropy]] measures. A phone stores a photo by keeping only what could not be guessed; see [[inside-a-phone#compress|Compression: keeping only what could not be guessed]].

The "entropy rate" is an idealised quantity: the average information still carried by the next symbol after seeing an infinitely long past. Any concrete model gives only an upper bound, and the better the model, the lower the bound. Chapter 7 covers how far that number has fallen in recent years. The restorer's scores describe this restorer alone. Its erasures are random; real noise often comes in clumps, which is harder to restore. For how that redundancy helps people decipher a script, see [[how-lost-scripts-are-read#ch6|How Were Hieroglyphs Deciphered?, chapter 6]]. {.take}

## Monkey typing also gives Zipf's law: what counts as an explanation {#ch5}

::: strings
toc: Explanations of Zipf's law
:::

Let a monkey hit keys at random and treat the letter strings between spaces as "words": the rank–frequency plot is again a straight line with slope close to −1. A curve can be produced by many entirely different mechanisms, so merely reproducing the curve does not explain it. A good explanation must also predict something else that can be tested. {.law}

In 1957 the psychologist George Miller published a very short paper, *Some Effects of Intermittent Silence*. He imagined a monkey hitting random keys on a typewriter, where each keystroke is a space with some fixed probability and otherwise a letter, with all letters equally likely. The "words" typed this way, ranked by frequency, also follow Zipf's law.

The argument needs only one line. A "word" of length L can be formed in m<sup>L</sup> ways (m being the number of letters), and each particular word has probability p<sub>s</sub>·((1 − p<sub>s</sub>)/m)<sup>L</sup>. Each extra letter multiplies the number of possible words by m and their probability by (1 − p<sub>s</sub>)/m. So the rank r is roughly proportional to m<sup>L</sup>, and the frequency is roughly proportional to ((1 − p<sub>s</sub>)/m)<sup>L</sup>. Eliminating L gives a power law: frequency ∝ r<sup>−α</sup>, with α = 1 − ln(1 − p<sub>s</sub>)/ln m. With 26 letters and a space struck once every {=ch5.psN} keystrokes, α = {=ch5.alpha}.

::: diagram dg-monkey keys=dg.monkey
cap: Figure 4. The monkey's "words". Words of the same length are exactly as probable, so the rank–frequency plot forms steps: the 26 one-letter words share the first step, the 676 two-letter words the second, and so on. The corners of the steps line up along a straight line. Illustrative.
aria: Diagram: on log–log axes, steps, each 26 times wider and lower than the one before; the corners of the steps join along a sloped line
x: Rank (log)
y: Frequency (log)
s1: 1 letter
s2: 2 letters
s3: 3 letters
line: Corners: a line
:::

::: lab ch5-model
model.title: One monkey, one typewriter
model.how: Set how many letters the keyboard has, the probability of striking the space bar, and whether the letters are equally likely or follow English letter frequencies. The monkey types as many "words" as *Alice* has. Gold shows the monkey's rank–frequency points, grey shows *Alice*, and the dashed line is the slope predicted above.
ctl.m: Letters on the keyboard
ctl.ps: Probability of striking the space bar
btn.eq: Letters equally likely
btn.eng: Letters in English proportions
btn.seed: New monkey
cv.aria: Log–log rank–frequency plot: gold stepped points for random typing, grey for *Alice*, dashed line for the theoretical slope
cv.x: Rank
cv.y: Frequency
cv.book: Alice
cv.monkey: Monkey
cv.theory: Theoretical slope −α
read.slope: Monkey: slope over ranks 1–1,000
read.book: Alice: slope over the same range
read.alpha: Theoretical −α (equal letter probabilities)
read.v: Distinct "words" typed by the monkey
say.eq: From a distance it is a sloped line; up close it is steps: words of the same length occur equally often. The most common "word" the monkey types is {top}.
say.eng: Once the letters follow English proportions, the steps are smoothed out and the curve looks more like a real book. The most common "word" the monkey types is {top}.
:::

At the default settings the monkey types {=ch5.V} distinct "words", far more than the {=ch1.V} in *Alice*. The fitted slope over ranks 1 to 1,000 is {=ch5.slope}; with letters in English proportions it is {=ch5.slopeEng}; and for the same range of *Alice* it is {=ch5.book}.

So is Zipf's law merely uninteresting, something any random process would produce? That is the real question. The mechanisms that can produce this curve fall into at least four families:

{.qs}
- **Random typing** (Miller 1957; earlier, Mandelbrot 1953): spaces cut the stream of letters into segments, and the exponential relation between length and probability produces a power law automatically. {#q1}
- **The rich get richer** (Herbert Simon, 1955): with each word written, a small probability chooses a new word; otherwise an old word is repeated in proportion to how often it has already been used. This is the same mechanism as [[how-small-choices-become-big-patterns#ch4|preferential attachment, which grows hubs in networks]]. {#q2}
- **A least-effort trade-off** (Zipf's 1949 proposal; a model by Ferrer-i-Cancho and Solé, 2003): speakers want as few words as possible, and listeners want each word to have a single meaning. The two pressures balance at a point that yields a power law with exponent close to 1. {#q3}
- **A mixture of topics**: each topic has its own word frequencies, and many topics overlaid on one another smear out to an approximate power law. {#q4}

Steven Piantadosi's 2014 review put it bluntly: these models can all produce the curve, so the curve alone cannot tell them apart. To distinguish them, look at their predictions about **other things**. Random typing with equally likely letters predicts that words of the same length are equally common and that a word's frequency depends only on its length. That is clearly false for real language: *the* and *fqx* are the same length, yet their frequencies differ by many thousands of times. He also pointed out a trap in plotting: if the same corpus is used both to count frequencies and to rank them, words that happen to occur a few extra times get pushed to the front, and the curve looks tidier than it really is. The ranks should be computed on one half of a corpus and the counts taken from the other half. His conclusion was that no existing model fully explains the frequency distribution of real words.

Be careful about "it looks like a straight line" itself. In 2009 Aaron Clauset, Cosma Shalizi and Mark Newman, writing in *SIAM Review*, showed that judging a power law by fitting a straight line by least squares on a log–log plot, and estimating the exponent that way, gives systematically wrong answers. The exponent should be estimated by maximum likelihood, and the power law compared with alternatives such as the log-normal, using goodness-of-fit tests. They re-examined more than twenty datasets claimed as power laws, and many of them could not be distinguished from a log-normal or a truncated power law. Chapter 1 showed that choosing different stretches of ranks can move the slope anywhere from −0.6 to −1.2. Illustrating a regularity only with examples that happen to look straight is itself a form of [[numbers-lie#c3|survivorship bias]].

The monkey on this page types only a few tens of thousands of words, which is too few to see its tail clearly, so its tail fit runs flat. The theoretical formula holds only when letters are equally likely. The four families are only sketched here. Each has many variants, they are not mutually exclusive, and real language may be shaped by several forces at once. The sizes of cities fall roughly on such a line too; see [[why-cities-grow#ch5|Why Do Cities Grow, and Why Do Traffic Jams Happen for No Reason?, chapter 5]]. Humpback whale song shows a similar curve; see [[do-animals-have-language#ch10|Do Animals Have Language?, chapter 10]]. {.take}

## From words to tokens: how models cut text {#ch6}

::: strings
toc: Tokens and the long tail
:::

Language models do not read words; they read **tokens**. Common words are a single token each, and rare words are split into several common fragments. This handles the long tail: the vocabulary has a fixed size, so even rare words can be spelled out from pieces, and units that occur only once nearly disappear. {.law}

The long tail from earlier chapters creates a practical problem for computers. If a model's vocabulary is "all the words seen so far", it is either too large to store, or it will always meet a word it has never seen. As Chapter 2 showed, new words never run out. Today's large language models take a compromise. They first split text into characters (or bytes), then repeatedly merge the two adjacent pieces that occur together most often, record each merge in the vocabulary, and stop when the vocabulary reaches a set size. This is **byte-pair encoding (BPE)**, introduced to machine translation in 2016, and it has become the standard method for large language models. You can watch the merges happen step by step in [[how-a-chatbot-writes#ch1|Chapter 1 of *How a Chatbot Writes a Sentence*]]. Here the concern is a different question: **what does merging do to the Zipf curve?**

::: diagram dg-bpe keys=dg.bpe
cap: Figure 5. How BPE merges step by step. An end-of-word marker _ is added to every word, so merges cannot cross word boundaries. In *Alice*, the first merge is e+_ (many English words end in e), then t+h, and later th+e_ becomes a single block: *the* is now one token. The rare word *curiouser* is still several pieces after a thousand merges.
aria: Diagram: the words *the* and *curiouser* split into pieces after 0 merges, after a few merges, and after 1,000 merges
k0: 0 merges
k1: 8 merges
k2: 1,000 merges
the0: {=dg.bpe.the0}
the1: {=dg.bpe.the1}
the2: {=dg.bpe.the2}
cur0: {=dg.bpe.cur0}
cur1: {=dg.bpe.cur1}
cur2: {=dg.bpe.cur2}
:::

::: lab ch6-model
model.title: Running BPE on *Alice*
model.how: Drag "Number of merges". The grey curve is the rank–frequency plot by whole word; the gold curve is the plot after cutting the text into tokens. Below are a few words and how they are cut under the current vocabulary. The number of merges is how much larger the vocabulary is than the starting 27 symbols.
ctl.k: Number of merges
seg.label: A few words are now split as follows:
cv.aria: Log–log rank–frequency plot: grey for whole words, gold for tokens under the current vocabulary
cv.x: Rank
cv.y: Frequency
cv.words: Whole words
cv.tokens: Tokens
read.vocab: Token types in use
read.per: Average pieces per word
read.whole: Words that are a single token (by frequency)
read.hapax: Token types that occur only once
say.k0: No merges: each letter is a token. A word averages {p} pieces, there are no unseen words, but the sequences are long.
say.k: After {k} merges: a word averages <em>{p}</em> pieces; {w} of the words in the book are a single token; token types occurring only once make up only {h}, against {hw} for whole words.
:::

At 0 merges, a word averages {=ch6.per0} tokens (letters plus the end-of-word marker). After 100 merges, *the*, *and* and *said* are each a single block, and a word averages {=ch6.per100} tokens. After 1,000 merges, a word averages {=ch6.per1000} tokens; {=ch6.whole1000} of the words in the book (by frequency) are a single token, and the whole book uses only {=ch6.vocab1000} token types. The most important part is the tail. Among whole words, {=ch2.hapEn} of the distinct words occur only once. After 1,000 merges, token types occurring only once make up just {=ch6.hapax1000}. BPE has "trimmed" the long tail: a rare word is no longer a rare unit, but a combination of common fragments.

This is a trade-off. A small vocabulary makes sequences long, so the model must take many more steps; a large vocabulary leaves rare tokens poorly learned. BPE lets common words become single blocks while rare words share fragments, which strikes a balance between the two. Once the tokens are fixed, the model gives each token a vector, and tokens that often appear together get similar vectors; see [[how-a-chatbot-writes#ch4|word vectors]] and [[embeddings#step1|Word Embeddings · Words as a Map]]. Looking up tokens to their numbers in the vocabulary is again a hash table.

Different languages pay different costs. The merge rules are learned mainly from training text, and most of that text is English. Common English words become whole blocks, while other languages are often chopped into many small pieces. In 2023 Alexander Petrov and colleagues measured the number of tokens needed for the same content translated into different languages. The difference was as large as 15 times: the same meaning costs some languages several times more money and takes up several times more of the context window. For Chinese, the result depends on the vocabulary. A common Chinese character takes three bytes in UTF-8, so an English-centred byte-level vocabulary that has not learned it splits it into two or three tokens. Later vocabularies include more characters and common words, so the splitting is less severe. How many tokens a character costs varies widely between vocabularies and is not measured here.

In the model here, BPE is trained on one book, counts whole words, and never crosses word boundaries. A real tokenizer is trained on billions of words, has a vocabulary of tens to a few hundred thousand entries, and handles capitalisation, punctuation, digits and raw bytes. The merge count on this page stops at 3,000. For why translation software does badly in languages with few sentences to learn from, see [[how-machine-translation-works#ch8|How Does Google Translate Work?, chapter 8]]. {.take}

## Where the frontier is (December 2026): bits per second, bits per character {#ch7}

::: strings
toc: Where the frontier is
:::

Two quantities connect this essay to today. One is how many bits a person conveys per second when speaking; the other is how many bits per character a machine needs to read text. The first turns out to be strikingly similar across very different languages. The second has fallen steadily over the years, down into the range Shannon estimated from human guessing. {.law}

First, speech. Some languages have simple syllables and are spoken very fast; others pack tone and complex consonants into each syllable and are spoken more slowly. In 2019 Christophe Coupé and colleagues had 170 native speakers of 17 languages read texts with the same content aloud. They measured how many syllables per second each speaker produced and how much information each syllable carried on average, using each language's own syllable statistics. Multiplying the two gives the information rate in bits per second.

::: diagram dg-rate keys=dg.rate
cap: Figure 6. Information density and speaking rate trade off. The horizontal axis is bits per syllable and the vertical axis is syllables per second; every point on the curve gives a product of 39 bits per second. In the study, the least information-dense language was Basque (about 4.8 bits per syllable) and the most was Vietnamese (about 8.0). The positions of the two points are inferred from the 39 bits-per-second product for illustration only; they are not measured values.
aria: Diagram: a falling hyperbola whose product is always 39 bits per second; Basque marked near the upper left, Vietnamese near the lower right
x: Bits per syllable
y: Syllables per second
curve: 39 bits per second
eus: Basque 4.8
vie: Vietnamese 8.0
:::

Now the machines. From Shannon's human guessing of letters to today's large language models, the upper bound on the bits per English letter has fallen steadily. The estimates use different corpora, so they cannot be compared strictly, but the trend is clear.

::: diagram dg-bits keys=dg.bits
cap: Figure 7. Bits per letter (or character) for English, from several representative estimates. Fully random is 4.75; letter frequencies in *Alice* alone give {=ch4.H1}; Shannon's 1951 human-guessing experiment gives 0.6 to 1.3; Brown and colleagues' 1992 word-trigram model gives an upper bound of 1.75; LLMZip in 2023, using LLaMA-7B on a 1 MB segment of the text8 corpus, gives an upper bound of 0.709. The corpora and alphabets differ, so only the trend is meaningful.
aria: Horizontal bars: random 4.75, letter frequencies about 4.1, Shannon 1951 0.6 to 1.3, Brown 1992 1.75, LLMZip 2023 0.709 bits per letter
r0: Random 27 symbols
r1: Letter frequencies only
r2: Shannon 1951 (human guessing)
r3: Brown et al. 1992 (word trigrams)
r4: LLMZip 2023 (LLaMA-7B)
unit: bits per letter
:::

Each claim below has its date and source, and the claims fall into three groups: established facts, things that have been done or demonstrated, and one side's claims or interpretations.

### Established {#h.est .sub3}

- In 2016, Christian Bentz and Ramon Ferrer-i-Cancho examined 1,262 texts in 986 languages (roughly 13% of the world's languages). They found a negative correlation between word frequency and word length in every one, which they called a universal property of language (Leiden Workshop on Capturing Phylogenetic Algorithms for Linguistics, University of Tübingen, 2016). {#e1}
- On 4 September 2019, Christophe Coupé, Yoon Mi Oh, Dan Dediu and François Pellegrino reported in *Science Advances* (vol. 5, no. 9, eaaw2594): 17 languages, 9 language families, 170 readers, with information density running from about 4.8 bits per syllable (Basque) to about 8.0 (Vietnamese). Denser languages are spoken more slowly, and the information rate clusters around 39 bits per second (fitted mean 39.15, standard deviation 5.10). {#e2}
- In 1992, Peter Brown and colleagues published in *Computational Linguistics* (vol. 18, no. 1, pp. 31–40) an upper bound on the entropy of English of 1.75 bits per character, measured on the Brown corpus (about 5.96 million characters) with a word trigram model trained on 583 million words. Shannon's 1951 human-guessing estimate was 0.6 to 1.3 bits (*Bell System Technical Journal*, vol. 30). {#e3}

### Done or demonstrated {#h.demo .sub3}

- In June 2023, Chandra Valmeekam and colleagues published a preprint, LLMZip (arXiv:2306.04050). It used LLaMA-7B to predict tokens one at a time and then applied arithmetic coding. On a 1 MB segment of the text8 corpus, it reached an upper bound on the entropy of English of 0.709 bits per character, below earlier estimates and inside the range Shannon estimated from human guessing in 1951. {#d1}
- In September 2023, Grégoire Delétang and colleagues at Google DeepMind published the preprint *Language Modeling Is Compression* (arXiv:2309.10668; revised March 2024). They used Chinchilla 70B, a model trained mainly on text, as a general-purpose compressor: image patches were compressed to 43.4% of their original size (PNG reached 58.5%), and speech to 16.4% (FLAC reached 30.3%). The principle that better prediction gives smaller files also holds for data beyond text. {#d2}
- In 2017, Jasmeen Kanwal, Kenny Smith, Jennifer Culbertson and Simon Kirby reported in *Cognition* (vol. 165, pp. 45–52) an experiment. Pairs of participants communicated using a small artificial vocabulary. Common meanings were assigned short words only when participants were asked to be both accurate and economical; with only one of those pressures, this did not happen. The law of abbreviation can emerge in the laboratory within a single experiment. {#d3}
- In 2023, Alexander Petrov, Emanuele La Malfa, Philip Torr and Adel Bibi presented work at NeurIPS 2023 showing that the same content, translated into different languages, produced token counts from a large model's tokenizer that differed by as much as 15 times. Even when measured by characters or bytes, the differences exceeded 4 times. {#d4}

### One side's claims and interpretations {#h.claim .sub3}

- What determines word length? In 2011, Piantadosi, Tily and Gibson reported in the *Proceedings of the National Academy of Sciences* (vol. 108, no. 9, pp. 3526–3529) that, across 10 languages, a word's average information in context predicts its length better than its frequency does. In 2023, Tiago Pimentel, Clara Meister, Ethan Wilcox, Kyle Mahowald and Ryan Cotterell repeated the analysis at EMNLP 2023 with 13 languages and better language models. Their conclusion was the opposite: frequency predicts better, and the better the language model, the worse the information-based prediction. Both groups agree that languages save length; they disagree about what is being saved. {#c1}
- Coupé and colleagues interpret the roughly 39 bits per second as a shared "niche" for human communication: the speed at which the brain can process and produce information constrains languages, so denser languages are spoken more slowly. This is the authors' interpretation. The data come from reading fixed short texts, not natural conversation, and 17 languages are only a small part of the world's languages. {#c2}
- Is the entropy rate zero? In 1990, Wolfgang Hilberg proposed from Shannon's data that the longer the preceding context, the less information each letter carries, and that the limit might be zero. In 2016, Ryosuke Takahira, Kumiko Tanaka-Ishii and Łukasz Dębowski, in *Entropy* (vol. 18, no. 10, article 364), extrapolated from up to 7.8 GB of text in six languages. Their estimates came out about 20% lower than before, but still clearly above zero. The convergence exponent of their extrapolation curves was nearly the same across languages, and they suggested this might be a universal property of language. New upper bounds from large models keep falling, and where the limit lies remains open. {#c3}

## Closing: when you see a straight line, ask three questions {#ch8}

::: strings
toc: Closing: three questions
:::

{.qs}
- **Which stretch was fitted?** For the same book, choosing the head, the middle or the whole curve can move the slope anywhere from −0.6 to −1.2 (Chapter 1). Before straightening a curve on a log–log plot, ask about the range and the weights (Chapter 5). {#q1}
- **What is the unit?** Words, characters, letters and tokens each have their own curves. Characters form a finite set, so their tail bends early (Chapters 1–2). BPE trims the long tail into common fragments (Chapter 6). {#q2}
- **What else does the explanation predict?** Monkeys typing can also draw that straight line. A model that can only produce the curve is not an explanation. Ask what it says about word length, about the other half of a corpus, and about new text (Chapters 3 and 5). {#q3}

In one sentence: a handful of words do most of the work. That is no coincidence, and no single formula accounts for it. It is connected to saving effort, saving bits, the fact that new words never run out, and the ways we get machines to read language. {#sum .sum}

::: footer
**Sources.** G. K. Zipf, *The Psycho-Biology of Language*, 1935; *Human Behavior and the Principle of Least Effort*, 1949. J.-B. Estoup, *Gammes sténographiques*, 1916. E. U. Condon, "Statistics of vocabulary", *Science* 67, 1928. G. Herdan, *Type-Token Mathematics*, 1960. H. S. Heaps, *Information Retrieval: Computational and Theoretical Aspects*, 1978. C. E. Shannon, "Prediction and Entropy of Printed English", *Bell System Technical Journal* 30, 1951. G. A. Miller, "Some effects of intermittent silence", *American Journal of Psychology* 70, 1957. B. Mandelbrot, "An informational theory of the statistical structure of language", 1953. H. A. Simon, "On a class of skew distribution functions", *Biometrika* 42, 1955. R. Ferrer-i-Cancho and R. V. Solé, "Least effort and the origins of scaling in human language", *PNAS* 100, 2003. S. T. Piantadosi, "Zipf's word frequency law in natural language: A critical review and future directions", *Psychonomic Bulletin & Review* 21, 2014. S. T. Piantadosi, H. Tily and E. Gibson, "Word lengths are optimized for efficient communication", *PNAS* 108(9), 2011. T. Pimentel et al., "Revisiting the Optimality of Word Lengths", EMNLP 2023. M. Aylett and A. Turk, "The smooth signal redundancy hypothesis", *Language and Speech* 47(1), 2004. A. Clauset, C. R. Shalizi and M. E. J. Newman, "Power-law distributions in empirical data", *SIAM Review* 51(4), 2009. C. Bentz and R. Ferrer-i-Cancho, "Zipf's law of abbreviation as a language universal", Leiden Workshop on Capturing Phylogenetic Algorithms for Linguistics, 2016. C. Coupé, Y. M. Oh, D. Dediu and F. Pellegrino, "Different languages, similar encoding efficiency", *Science Advances* 5(9), eaaw2594, 2019. P. F. Brown et al., "An Estimate of an Upper Bound for the Entropy of English", *Computational Linguistics* 18(1), 1992. C. S. K. Valmeekam et al., LLMZip, arXiv:2306.04050, 2023. G. Delétang et al., "Language Modeling Is Compression", arXiv:2309.10668, 2023. J. Kanwal, K. Smith, J. Culbertson and S. Kirby, "Zipf's Law of Abbreviation and the Principle of Least Effort", *Cognition* 165, 2017. A. Petrov, E. La Malfa, P. H. S. Torr and A. Bibi, "Language Model Tokenizers Introduce Unfairness Between Languages", NeurIPS 2023. R. Sennrich, B. Haddow and A. Birch, "Neural Machine Translation of Rare Words with Subword Units", ACL 2016. R. Takahira, K. Tanaka-Ishii and Ł. Dębowski, "Entropy Rate Estimates for Natural Language", *Entropy* 18(10), 364, 2016. W. Hilberg, "Der bekannte Grenzwert der redundanzfreien Information in Texten", *Frequenz* 44, 1990.

**Corpora and models.** English: Lewis Carroll, *Alice's Adventures in Wonderland* (1865, public domain, Project Gutenberg eBook no. 11), twelve chapters of text, lowercase letters only, apostrophes joined. Chinese: Lu Xun, *Call to Arms* (1923, public domain, Project Gutenberg eBook no. 27166), with the editorial notes removed and converted character by character to simplified form using Unihan's simplified variants. Chapter 1: words are ranked by frequency, and a least-squares fit of log frequency against log rank is computed for each stretch of ranks. Chapter 2: for each word count, the distinct-word counts are fitted for β using 40 logarithmically spaced points with n ≥ 1,000; the Zipf samples draw words independently from 1 million ranks. Chapter 3: word length is measured in letters; the expected value for "random reassignment" is the unweighted mean word length. Chapter 4: the book's first 85% is used for training and the last 15% for testing; word (or character) bigram and unigram models are interpolated. Chapter 5: Miller's random typing. Chapter 6: BPE on whole words weighted by frequency, with an end-of-word marker. Random numbers use fixed seeds. This essay was written by Claude (Anthropic's AI).
:::
