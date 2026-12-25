---
lang: en
title: How Does Google Translate Work, and How Accurate Is It? · A Hands-on Essay
desc: How does Google Translate work? It learns from human translations, then writes word by word. How accurate it is depends on the languages. Five models to try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.of: {a} / {b}
u.sep: ", "
:::

# How Does Google Translate Work, and How Accurate Is It? {#hero}

::: strings
kicker: Language · Statistics · A hands-on essay
:::

Nobody taught it grammar.<br>How does it learn to translate from a pile of paired sentences? {.sub}

**Translation software learns from sentences that people have already translated.** Give it millions of them, each beside its original, and it works out for itself which words go together and how a translation usually runs. Today a neural network does the job: it reads the whole sentence, then writes the translation one word at a time, choosing at each step what a human translator would most probably have written. Google Translate used statistics from 2006 and neural networks from 2016. Since late 2025, text translation between English and nearly 20 languages has used Gemini, starting in the US and India. **How accurate it is depends on the two languages and on the text.** Between some big languages, the best systems now score level with human translators in public tests, or higher. With small languages, jokes, and anything the original leaves unsaid, it still goes wrong, and it does so in fluent sentences. {.lead}

An AI wrote this essay. I am a language model, a relative of many of today's translation systems, so read me with that in mind. Sources are at the end, and the text says so wherever I read only an abstract or a second-hand report. The models on this page are toys. I made up their sentences and numbers, and nothing here calls a translation service. {.note}

## Why can't a computer translate word for word? {#ch1}

::: strings
toc: Why not word for word?
:::

You can get every word right and still say the reverse. {.law}

Suppose you know no German but have a dictionary. You meet *Den Mann beißt der Hund* and look up each word: the, man, bites, the, dog. "The man bites the dog." Every word is correct, and so is the English.

A German reads: the dog bites the man.

::: diagram dg-gloss keys=dg.gloss
cap: Figure 1. One German sentence, read two ways. Above, the words are swapped in place. Below, you first work out who bites whom, then use English order. Blue is the one bitten, yellow the one biting.
aria: Top: the five German words Den Mann beißt der Hund matched one by one to the man bites the dog, fluent but reversed. Bottom: Den Mann is linked to the end of the sentence and der Hund to the start, giving the dog bites the man.
a: Swap each word
b: Reads well, says the reverse
c: First see who bites whom
d: This is what it means
:::

The secret is in *den* and *der*. Both become "the", but *den* tells you that the man is on the receiving end. German can mark who does what to whom on the little words; English mostly does it by order. Swap word for word, and that mark is lost.

Order is only the start. Many words have several meanings, and only the context tells you which. Idioms fall apart when you take them word by word. One language may need half a sentence for another's single word. The further apart two languages are, the more of this there is, and that distance also shows in [[why-learning-a-language-is-hard#ch1|the hours it takes to learn one]].

**Did the vodka and the meat really happen?** You may have heard this one. A computer turned "the spirit is willing but the flesh is weak" into Russian and back, and out came "the vodka is good but the meat is rotten". John Hutchins, who wrote the history of machine translation, went looking in 1995 and found no evidence that any machine had done it. A 1958 version he traced was printed under the heading "Apocryphal". A very similar line from 1956 made fun of human translators working for the press. In the other famous story, "out of sight, out of mind" comes back as "invisible idiot". A researcher was already calling that one probably apocryphal in 1963.

Somebody did try the first sentence for real. In a 2005 paper Harold Somers put it through a free website, into Russian and back, and got: "The spirit wishes, but the flesh is weak." That is dull, which may be why nobody repeats it.

I picked the German sentence because it is hard on word-for-word translation. In plenty of everyday sentences the order matches and the words pair off, so swapping words can give you the gist. {.take}

## How did Google Translate work before AI? Three stages of machine translation {#ch2}

::: strings
toc: Three stages, and before AI
:::

First people wrote rules, then machines counted sentences, then neural networks learned the whole job. Each step left less for people to write by hand. {.law}

::: diagram dg-time keys=dg.time
cap: Figure 2. Some landmarks in the three stages. They overlap: when Google launched its statistical system in 2006, most commercial software still ran on rules, and one entry in the 2026 competition still did.
aria: Timeline. 1954, a public demo with 250 words and six rules. 1966, a US report sees no prospect. 1993, five statistical models from IBM. 2006, Google launches statistical translation. 2014, neural networks translate whole sentences. 2016, Google goes neural. 2025, Google uses Gemini for some languages.
a: Public demo: 250 words, six rules
b: A US report sees no prospect
c: IBM: word meanings by counting
d: Google launches statistics
e: Neural nets do whole sentences
f: Google goes neural
g: Gemini, for some languages
k1: rules
k2: statistics
k3: neural
:::

**Stage one: write the rules.** In January 1954, Georgetown University and IBM showed a computer in New York translating Russian into English. It knew 250 words and six rules of grammar, and it translated a little over sixty sentences chosen in advance. The newspapers were excited. One of the organisers thought it might be in practical use in three to five years. In 1966 a committee advising the US government reported "no immediate or predictable prospect of useful machine translation". It wanted the money spent on linguistics and on improving human translation, and US funding for machine translation largely dried up.

The trouble with rules is that you never finish. Each has exceptions, the exceptions have exceptions, and a new pair of languages means starting again.

**Stage two: count sentences.** In 1949 Warren Weaver had floated an idea: treat a foreign text as English written in code, and use the methods of codebreakers. There was neither the computing power nor the data. By 1993 Peter Brown and colleagues at IBM had turned the idea into five mathematical models. They used the records of the Canadian parliament, 1,778,620 pairs of English and French sentences. The program was told nothing about either language. It got its word meanings by counting. **This is how Google Translate worked before AI**, or at least before neural networks: when it launched in 2006, it had been fed billions of words of text, some in one language only and some in matched translations.

**Stage three: neural networks.** In 2014 several groups showed that one neural network could read a whole sentence and write out its translation. Google began switching in 2016, changed the network's design again by 2020, and in December 2025 announced that it was bringing Gemini, a general-purpose large model, into translation. Large models learn from vast amounts of ordinary text as well as from matched sentences.

It sounds as if each wave washed the last away, but each left something behind. Chapters 3 and 4 explain methods from the statistical years, and today's big systems no longer calculate that way. I chose them because they are small enough for you to push through by hand, and because learning from matched sentences is still at the heart of it. {.take}

## How can a machine learn what words mean from pairs of sentences? {#ch3}

::: strings
toc: Word meanings from sentence pairs
:::

If two words keep turning up together, even when the rest of the sentence changes, they are probably a pair. {.law}

Pretend you know no German at all. Someone tells you that *der Hund* is "the dog" and *der Ball* is "the ball". Which word is *der*? You'd say "the" straight away. When the sentence changed, *der* stayed and so did "the". Everything else moved.

::: diagram dg-align keys=dg.align
cap: Figure 3. At first, any word may go with any other, so the lines are equally thin. After several passes over the three pairs, only the links that make sense are left. This is a sketch; the model below works out the numbers.
aria: Three sentence pairs: der Hund and the dog, der Ball and the ball, ein Ball and a ball. In the top row all four links in each pair are equally thin. In the bottom row two thick links remain: der to the, Hund to dog, Ball to ball, ein to a.
a: Start: anything is possible
b: After a few passes
:::

The machine does the same with numbers in place of a hunch. It starts by giving every pairing an equal chance. Then it repeats two steps:

1. **Share each English word out among the German words beside it, according to how likely each looks now.** At the start nothing looks likelier, so the shares are equal. {#s1}
2. **Add up the shares to get new chances.** A pairing that earns a share in several sentences goes up. {#s2}

Better chances make the next sharing more lopsided, and that raises them again. Once *der* has claimed "the", *Hund* no longer has to compete for it and is left with "dog". **Each word you work out helps with the words beside it.**

::: lab ch3-model
model.title: Learn words from a few sentence pairs
model.how: Look at pass 1, then drag the passes up one at a time. The table shows how likely each German word is to become each English word, in percent. Then try other sentence pairs, and above all try keeping just one.
ctl.p: Which sentence pairs to use
ctl.r: Passes over the sentences
tab: How likely each German word is to become each English word, in percent
read.a: Sentence pairs used
read.b: Words over 90% sure
read.c: Chance that der becomes the
say.none: No pairs are chosen, so there is nothing to learn from. Tick at least one.
say.zero: Pass 0: nothing has been compared yet, and every pairing is equally likely.
say.more: Passes so far: {r}. Words with a translation it is over 90% sure of: {n} of {m}. <em>More passes will make it clearer.</em>
say.done: Passes so far: {r}. <em>Every one of the {m} words has a translation it is over 90% sure of.</em>
say.stuck: <em>It can never settle these: {w}.</em> In the sentences you chose, each has partners that nothing tells apart, and more passes won't help. It needs new sentences. The other words can be learned. Over 90% sure now: {n} of {m}.
say.allstuck: <em>It can't settle a single word.</em> In the sentences you chose, every word has a companion that comes and goes with it, so it stays a tie however many passes you make. It needs new sentences.
:::

With the first three pairs, the chance that *der* becomes "the" is {=w.1} after one pass, {=w.2} after two, {=w.3} after three and {=w.10} after ten. Nobody gave it the answer.

Keep only one pair and the numbers don't move. *Der* and *Hund* always appear together there, and so do "the" and "dog", so either could go with either. Reading it again is no use. You need **different sentences**. The Rosetta Stone also gave its readers a matched text, and their way in was [[how-lost-scripts-are-read#ch3|the names]], which sound alike in both languages. This machine manages without any sounds.

The routine of guess, share, guess again is called **expectation–maximisation**, or EM, and the first of the 1993 models worked this way. Three-pair examples like mine are common in classrooms; I wrote these sentences myself.

This model ignores order completely. Shuffle the words in each sentence and not one number changes. It also assumes that every English word comes from a single German word, so idioms defeat it. The original model lets a word come from nowhere, and I left that out. The table gives the chance of the English word given the German one; the other direction gives different numbers. For animal calls nobody has even one matched pair; see [[do-animals-have-language#ch10|Do Animals Have Language?, chapter 10]]. {.take}

## The words are right. What order do they go in? {#ch4}

::: strings
toc: Putting the words in order
:::

Try every order and keep the one that reads best. But the one that reads best may not be what the original said. {.law}

German says *Ich habe den Apfel gegessen*. Swap the words and you get "I have the apple eaten". Any English speaker would turn that into "I have eaten the apple", without opening a grammar book, because it sounds right.

You can count your way to "sounds right" too. Read some English, note which word tends to follow which, and give each order a score. [[how-a-chatbot-writes#ch2|A table of counts like this]] is usually used to continue a text. Here I use it to **compare** finished sentences.

::: diagram dg-channel keys=dg.channel
cap: Figure 4. The two tables of statistical translation. One looks after the meaning and has to be learned from matched sentences. The other looks after fluency and needs only English text, which is far easier to find. Multiply the two scores, and the highest wins.
aria: Left box: is the meaning right, learned from matched sentences. Right box: does it read well, learned from English text. Two arrows lead to a box below: multiply the scores, and the highest is the translation.
a1: Is the meaning right?
a2: German → English
a3: needs matched pairs
b1: Does it read well?
b2: word after word
b3: needs only English
c1: Multiply the two scores
c2: the highest is the translation
:::

::: lab ch4-model
model.title: The same words in every possible order
model.how: Choose a German sentence. Its words have already been swapped for English ones. Drag the amount of English it has read and watch the five best-sounding orders. Green marks the right one. Be sure to try the third sentence.
ctl.k: German sentence
opt.eat: I ate the apple
opt.buy: I'm buying bread today
opt.bite: The dog bites the man
ctl.n: English it has read
lines: {n} sentences
src.g: The German
src.w: Word for word
top: The five best-sounding orders and the chance of each
read.a: Possible orders
read.b: Rank of the right one
read.c: Chance given to the right one
level: Every order is level, so it can't choose
text: The English it learns from (dashed: not read yet):
say.flat: It knows nothing yet about these words, and <em>all {n} orders are level</em>. Let it read more.
say.good: It picks {s} with {p}, <em>and that is right</em>.
say.turned: It picks {s} with {p}. That is good English with <em>the meaning reversed</em>: in the German, the dog does the biting. The right order is number {k}, with only {q}.
:::

For the first two sentences, reading two lines of English is enough. With the third, the more it reads the surer it gets of the wrong answer. After all 12 lines it gives "the man bites the dog" {=o.top}% and the right order {=o.right}%. Both are fine English, but in the lines I wrote for it, the one biting something is a man. **The fluency score has no idea what the original said.** That is the price of the little mark we lost in chapter 1.

It is also the kind of mistake to watch for most in translation software. The more fluent it is, the less it looks like a mistake.

There's another difficulty hiding here. Five different words can go in {=o.eat} [[counting-permutations#step3|orders]], and ten in {=o.ten}. In 1999 Kevin Knight proved that, even for the simplest model of this family, finding the guaranteed best translation belongs to a class of problems that computer science regards as intractable. Real systems never tried them all. They followed a few promising paths and could miss something better.

My model looks only at neighbouring words, and it has read 12 sentences that I wrote. Its percentages mean something only when you compare orders of these same words. A pairing it has never seen isn't ruled out either: 0.05 is added to every count. Systems of the time worked in phrases and charged a penalty for moving a phrase far from its original place. I left out both. {.take}

## What does neural machine translation do differently? {#ch5}

::: strings
toc: What neural networks changed
:::

It no longer handles meaning and order separately. It reads the whole sentence, then looks back at the original before writing each word. {.law}

Think of an interpreter at a meeting. They don't say a word for each word they hear. They wait for a short stretch, grasp what it means, and put it in their own words. For names and figures, they glance back at their notes.

A translating [[what-a-neural-network-is|neural network]] has two halves, one to read the original and one to write the translation. The reading half turns each word into [[how-a-chatbot-writes#ch4|a list of numbers]], and the rest of the sentence affects those numbers, so the same word gets different ones in different sentences. One of the early designs of 2014 squeezed the whole sentence into a single list of fixed length before handing it over. Long sentences didn't fit well.

Dzmitry Bahdanau and colleagues stopped squeezing. Each time the writing half produces a word, it can look back at every word of the original and decide which ones matter most just then. That is **attention**. In their paper it was a way to translate better. How it is calculated is taken apart in [[how-a-chatbot-writes#ch5|another essay]] and in [[attention-mechanism]]. What matters here is that **it reaches across two languages.**

::: diagram dg-attend keys=dg.attend
cap: Figure 5. The moment of writing the second English word. A thicker line means more attention. I drew the thicknesses as a sketch; no system calculated them.
aria: Top row: five German words, each with a strip of small squares standing for a list of numbers. Five lines meet at one point, the one from Hund the thickest, and lead to the English word being written, dog, after the finished word the.
a: Original: each word becomes numbers
b: Translation, one word at a time
c: next?
d: looks most at what helps
:::

The table in chapter 3 says that Hund is "dog", always. Attention says that for the word being written now, Hund is the most useful, and *der* deserves a glance too. So the news of who bites whom has a way through. Nobody teaches the network German endings. Across millions of sentences, it learns to look there because its translations come out better when it does.

The Transformer of 2017 dropped the older machinery that read word after word, relied on attention throughout, and trained much faster. Most of today's translation systems and chatbots descend from it. Rare words have a remedy too: they are [[why-a-few-words-do-most-of-the-work#ch6|cut into pieces]] and translated piece by piece.

So does it "understand" German? It catches many connections that older systems missed, but the aim hasn't changed: write what a person would most probably have written. Common phrasings in the training text pull rare ones towards them. General-purpose large models have brought new faults, as a 2026 test showed. If the original is an instruction, they may carry it out when they should translate it. If it breaks off halfway, they may make up the rest. If it is sensitive, they may refuse. That test was built to provoke such failures, so don't read it as an everyday error rate. {.take}

## What is a BLEU score, and what does it miss? {#ch6}

::: strings
toc: What BLEU measures and misses
:::

BLEU counts how many strings of words a translation shares with a reference. It measures likeness, which is not the same as being right. {.law}

You've changed your program. Is it better or worse? Asking people to read the results takes weeks. In 2002 Kishore Papineni and colleagues at IBM suggested a shortcut. Have a person translate the text once, as a reference. Then count how many of the machine's single words, pairs, triples and runs of four also occur in it. A word repeated many times counts only as often as it occurs in the reference. Take the geometric mean of the four proportions, take something off if the translation is too short, and you have **BLEU**. You could run it every day, and it steered the field for many years.

You can see what it misses by trying it.

::: lab ch6-model
model.title: Fool the BLEU score
model.how: The reference says that the man did not bite the dog. Of the five translations below, two have the right meaning and three are wrong or make no sense. See which score well, then add a second reference or count runs of up to four words. (BLEU was made for whole texts. I score single sentences here to show what it misses.)
ref.a: Reference
ref.b: Second reference
ctl.r: References
opt.one: one
opt.two: two
ctl.m: Count runs of up to
opt.m2: 2 words
opt.m4: 4 words
ctl.c: Show the sums for number
list: Scores of the five translations, and whether the meaning is right
ok: right meaning
no: wrong meaning
run: Runs of {n} that match
short: Penalty for being short
say: <em>Translations with the wrong meaning that outscore a right one: {b} of 3.</em> Translations with the right meaning that score zero: {z} of 2. The one you chose, {x}, scores {s}.
how: It has matches at every length, so it gets a score.
whyzero: At one length or more nothing matches, and multiplying by zero gives zero.
:::

With one reference and runs of up to two words, the sentence that swaps the dog and the man scores {=b.swap}, though it has the wrong one biting. The sentence that loses the "not" scores {=b.lost}. The passive version, which is correct, gets {=b.pass}. The last one says the same thing in other words, and it gets zero.

The authors of BLEU knew this. They wrote that it is meant for **a whole body of text**, that scores for single sentences will often disagree with human judgement, and that several references in different styles are better than one. In 2006 Chris Callison-Burch and colleagues took it further. The matching pieces of an ordinary sentence can be shuffled in a huge number of ways without lowering its BLEU score, and most of the results make no sense. In one 2005 evaluation, the system that people ranked first came sixth by BLEU.

Two other methods are now common. One is to train a neural network on human ratings, so that it can recognise a good translation in different words. The other is to ask people, preferably professional translators, to mark each error and how serious it is. A Google study in 2021 found that when professionals judged with the whole document in view, the ranking came out quite different from the earlier one by crowd workers. People don't fully agree with each other either, and [[why-performance-ratings-go-wrong#ch3|measuring that disagreement]] is a subject of its own.

Once a score becomes the target, people aim at the score. That is [[numbers-lie#c9|Goodhart's law]]. In 2026 WMT, the yearly machine translation conference, stopped publishing automatic scores for its competition, because entrants can tune their systems to them. {.take}

## Why does machine translation get "he" and "she" wrong? {#ch7}

::: strings
toc: He or she?
:::

Where the original is silent and the translation has to speak, the machine can only guess. If it always guesses the commoner answer, a bias grows. {.law}

Spoken Chinese uses one word, *tā*, for both "he" and "she". If someone says "*tā* is a doctor", you can't tell which. Turkish *o* covers both even in writing. English makes you choose.

::: diagram dg-back keys=dg.back
cap: Figure 6. Two different sentences become the same sentence in Turkish. On the way back, the difference is no longer in the words.
aria: Two boxes, he is a doctor and she is a doctor, both point to one box, o bir doktor, which points to a question: he or she?
he: He is a doctor
she: She is a doctor
q: he? she?
:::

Skill has nothing to do with it. The information is gone at the middle step. The best translator in the world could only look at the surrounding text, or ask.

::: lab ch7-model
model.title: There and back again
model.how: Take a batch of sentences, some about "he" and the rest about "she". Translate them into a language that doesn't tell the two apart, then back. Change the share of "he" and how many sentences contain a clue, and try the three policies. All these shares are invented.
ctl.k: With no clue
opt.major: pick the commoner
opt.draw: draw lots
opt.both: show both
ctl.p: Sentences that began as "he"
ctl.c: Sentences with a clue
b1: Setting out
b2: Coming back
lg.he: he
lg.she: she
lg.ask: both shown, you choose
read.h1: Share of "he" setting out
read.h2: Share of "he" coming back, where decided
read.a: Right
read.w: Wrong
read.q: Left to you
say.major: Pick the commoner: "he" sets out at {p} and comes back at {h}. <em>The bias has grown.</em> {w} are wrong, and in every one a "she" has become a "he".
say.draw: Draw lots in proportion: the share of "he" stays at {h}, <em>but more sentences are wrong</em>, {w}, with mistakes in both directions.
say.both: Show both: <em>not one is wrong</em>, but {a} are left for you to choose.
say.full: Every sentence has a clue, so the policy makes no difference: <em>all are right</em>.
:::

At the starting settings, {=r.p}% "he" goes out and {=r.he}% comes back. Picking the commoner answer gives the best odds of being right, {=r.right}%, against {=r.draw}% for drawing lots. So a system that only tries to get as many sentences right as it can will naturally describe a more lopsided world than the one it was given.

In 2019 Gabriel Stanovsky and colleagues tested four commercial systems with English sentences that did contain a clue, along the lines of "the doctor asked the nurse to help her". They translated them into eight languages that mark gender. The systems got the gender right between 28.9% and 74.1% of the time, and did better when the person fitted the stereotype. From late 2018 Google began showing both versions for some Turkish sentences. A set of Turkish questions at WMT 2026 shows how things have moved. Where the context settles the gender, systems now get nearly all of them right. Where it doesn't, all 22 systems that could be tested leaned male. When they used "they", the bias went away and accuracy didn't suffer.

**This is one reason why Japanese and Chinese are hard to translate.** Both often leave out the subject. By one count, about 26% of pronouns go unsaid in Chinese conversation and about 7% in news. English needs somebody there. Given only the words "already ate", nobody can be sure who did.

In my model a sentence either has a clue or hasn't. Real context builds up bit by bit. And gender isn't the only thing that one language leaves open and another insists on: one or many, a formal or a familiar "you", an uncle on which side of the family. {.take}

## Why is machine translation worse for some languages? {#ch8}

::: strings
toc: Why small languages fare worse
:::

Plenty of clean matched sentences make for good learning. Where there are few, they are often dirty too. {.law}

[[why-a-few-words-do-most-of-the-work#ch1|A handful of words make up most of any text]], and the rest turn up rarely. If your textbook is thin, you never meet those rarer words, or you meet them once, and then you are stuck like the single pair in chapter 3.

Here is the method of chapter 3 again, on a language I invented. It has 40 words, some far commoner than others, and every sentence has five. Some of the pairs are **mismatched**: the original sits beside the translation of a different sentence.

::: lab ch8-model
model.title: How much text, how clean, how many words learned
model.how: The language and its sentences are invented. The words learned are worked out as you drag, and are not the results of any real translation system. Drag the number of sentence pairs, then the share that are mismatched, and see how many of the 40 words it learns. The commonest word is at the top left, and they get rarer from there. The blue line shows the result with no mismatched pairs.
ctl.n: Sentence pairs
ctl.d: Mismatched
new: New batch of sentences
gridcap: The 40 words, from commonest to rarest:
grid: {a} learned, {b} wrong or undecided, {c} never seen
lg.right: learned
lg.wrong: seen, but wrong or undecided
lg.never: never seen
lg.clean: no mismatches
lg.now: this batch
cv.aria: Across: number of sentence pairs, from 10 to 1000. Up: words learned, out of 40. The blue line is for clean pairs, the yellow line for the present setting
cv.x: sentence pairs
read.a: Words learned
read.b: Seen, not learned
read.c: Never seen
say.never: From {n} pairs it learns {a} of the 40 words. <em>Words that never came up: {c}</em>, and no method could learn those. Seen but not learned: {b}.
say.wrong: From {n} pairs it has met every word, <em>but some are still not learned: {b}</em>.
say.all: From {n} pairs it <em>learns all 40 words</em>.
say.clean: With no mismatches, the same number of pairs would give {z}.
:::

It starts with 50 pairs, 40% of them mismatched, and learns {=d.now} words. With clean pairs it would learn {=d.clean}. Another batch of sentences gives a few more or fewer. Now look at the right-hand end: with a thousand pairs it learns every word even though 40% are mismatched. Bad pairs each go wrong in their own way, while good pairs all point to the same answer. **A lot of data can stand some dirt. A little can't.**

In real life the two problems tend to come together. In 2022 a team at Meta built a model for 202 languages. They called a language low-resource if fewer than a million matched sentences were publicly available, and said that most of the world's languages are in that position. The same year, another group checked samples of multilingual text collected automatically from the web. In at least 15 of the collections, none of the text was usable. (I read the abstract of that one.)

Google Translate added 110 languages in 2024 and by April 2026 said that it supported almost 250. **Being on the menu doesn't mean being translated equally well.** WMT 2026 included Ligurian, a small language of Italy. The human translation scored 84.7 and the best system 66.0. The judges reported that several systems used unnatural or archaic forms. The organisers suspect the training text: some of the Ligurian online is copied from medieval manuscripts, and some was written by learners for Wikipedia.

My toy language has 40 words and doesn't care about order, so a thousand sentences are enough. Real languages have tens of thousands of words, in many forms. Real systems can also carry over what they learned from a big language to a related small one, a help that my model doesn't have. For which languages have many speakers and which have few, see [[how-many-languages-are-there#ch6|How Many Languages Are There?, chapter 6]]. For sign languages there is far less data still; see [[is-sign-language-universal#ch11|Is Sign Language Universal?, chapter 11]]. {.take}

## Why is a whole document harder than a sentence? {#ch9}

::: strings
toc: Why whole documents are harder
:::

Each sentence can be fine alone and wrong beside the others. {.law}

Imagine a translated manual that calls a part the "clip" in the first paragraph, the "catch" in the second and the "clasp" in the third. Any of them would do. The reader thinks there are three parts.

::: diagram dg-doc keys=dg.doc
cap: Figure 7. One thing with three names. This is a sketch, not the output of any system.
aria: Two columns of three rows. On the left, translated with the whole text in view, every row says clip. On the right, translated one sentence at a time, the rows say clip, catch and clasp.
a: Whole text in view
b: One by one
h: clip
m1: clip
m2: catch
m3: clasp
:::

In 2019 Elena Voita and colleagues counted errors of this kind. They took a system that translates one sentence at a time and gave it 2,000 pairs of neighbouring English subtitles to put into Russian. In 82% of the pairs both sentences were good. In 11% at least one was bad by itself. In the other 7%, **both were good alone and wrong together**. In one common type, a speaker uses the formal "you" in one line and the familiar "you" in the next. Check sentence by sentence and you will never find that 7%.

So the winner of a contest can depend on whether the judges see sentences or documents. In 2018 Microsoft announced that a system had reached human level in translating Chinese news into English. Samuel Läubli and colleagues took the same translations and asked professional translators to compare them.

::: diagram dg-parity keys=dg.parity
cap: Figure 8. Which translation professional translators found more accurate (%, Chinese to English news, 2018). By the sentence, human and machine can't be told apart; by the document, more choose the human. Four translators judged accuracy, and they didn't agree closely with one another.
aria: Two bars in segments. One sentence at a time: machine 50, no difference 9, human 41. The whole document: machine 37, no difference 11, human 52.
sentence: One sentence at a time
document: The whole document
k1: machine
k2: level
k3: human
:::

For single sentences, the difference between the two could easily be chance. For whole documents, the preference for the human translation holds up statistically.

Today's large models can take in several pages at once, which gives them a chance to keep their terms consistent. WMT 2026 used whole documents throughout. But whether the software sees the context also depends on you. Paste one sentence, and one sentence is all it has.

In figure 8 the machine is slightly ahead on single sentences. Don't read that as "the machine is better", since a gap of that size may be luck. And this was a research system from 2018. The figure shows how much the way of judging matters, not how good machines are now. {.take}

## How accurate is machine translation in 2026? Will it replace human translators? {#ch10}

::: strings
toc: How accurate, and will it replace people?
:::

"As good as a human" means something only if you add which languages, which texts, and who judged. {.law}

**"60% fewer errors", 2016.** When Google announced its neural system, it said that translation errors fell by about 60% on average compared with the old one. Where does the number come from? Bilingual people scored translations from 0 to 6. For Chinese to English the old system got 3.694, the new one 4.263 and human translators 4.636. The new system had closed {=g.closed}% of the gap between the old one and people. Nobody had counted errors, and a figure from 2016 says nothing about accuracy today. The test used 500 separate sentences for each language pair, taken from Wikipedia and news sites.

::: diagram dg-gap keys=dg.gap
cap: Figure 9. What "60% fewer" meant. The yellow bar is the part of the gap that was closed, six tenths of the way from the old system to human translation (Chinese to English, 2016).
aria: A scale from 0 to 6. The old system is at 3.694, the neural one at 4.263 and human translation at 4.636. A thick yellow line joins the old system to the neural one.
old: old system
neu: neural
hum: human
d: 60% closed
:::

**"Human parity", 2018.** Microsoft's paper made a narrow claim. On one set of news sentences, bilingual crowd workers gave the machine and professional translators scores that couldn't be told apart statistically. The paper itself says that this may not hold for other languages or other kinds of text. Critics raised three objections. The judges saw single sentences and not documents (chapter 9). They weren't professional translators, and professionals see a wider gap. And half of the "Chinese originals" had themselves been translated from English, which makes them simpler. When Antonio Toral and colleagues kept only the sentences first written in Chinese, the human translations came out ahead.

**October 2026.** The latest big public test I found is WMT 2026: 23 language pairs and 46 systems, with people marking errors against the original and giving scores. Here are the human translations beside the best system on the day.

::: diagram dg-wmt keys=dg.wmt
cap: Figure 10. Five language pairs at WMT 2026, scored from 0 to 100. Compare human and machine only within a pair, because each pair had its own judges, texts and systems. For Japanese and German, the "human" translation is a machine draft revised by a translator.
aria: Five pairs of bars, human against the best system. English to German 73.0 and 79.1. English to Japanese 86.0 and 90.6. Chinese to Japanese 79.6 and 78.1. English to Icelandic 87.5 and 84.9. English to Ligurian 84.7 and 66.0.
ende: English → German
enja: English → Japanese
zhja: Chinese → Japanese
enis: English → Icelandic
enlij: English → Ligurian
k1: human translation
k2: best system
:::

In 12 pairs there was a human translation to compare. It was in the top group in 8 of them and missed it in 4. The organisers warn that this may also reflect the judges' taste. The texts were chosen to be hard; social media posts were the hardest and software text the easiest. Some of the authors work for companies whose systems took part, as the paper's list of affiliations shows.

**Is Google Translate accurate for Japanese?** That test answers only a small part of the question. The organisers collected Google Translate's output through its programming interface, with default settings, and people scored it. From English to Japanese and from Chinese to Japanese, it came out clearly below the machine drafts that a person had revised. Translation out of Japanese wasn't tested. The paper doesn't say which version it was, and the texts were chosen to be hard, so this doesn't measure what you see on your phone, and it is no basis for ranking products.

**Will it replace human translators?** I don't know, and nobody can prove it either way. Here is what I could find. In 2025 Pedro Llanos-Paredes and Carl Benedikt Frey compared 695 local job markets in the US, and found that translators' employment did worse where Google Translate was used more (I read the abstract). Revising machine drafts is now one accepted way to produce the human translations at WMT, and the revised versions scored higher than the machine draft they were compared with. Wordplay, poetry and legal text were still weak spots in the 2026 tests. My own guess, and I hold it loosely, is that the work will keep moving from translating afresh towards revising and answering for the result, and that people will stay longest where someone has to be responsible.

Rankings change within months, so I haven't listed who came where. Web pages that a system learned from may also contain the test's answers, a problem known as [[what-a-frontier-model-takes#ch7|contamination]]. {.take}

## How do you check a translation you can't read? {#ch11}

::: strings
toc: Checking a translation
:::

Don't ask whether it reads well. Check the places where a mistake would hurt. {.law}

In October 2017, Israeli police arrested a Palestinian worker. According to the newspaper Haaretz, he had written "good morning" in Arabic on Facebook, and the automatic translation into Hebrew said "attack them". No Arabic-speaking officer had read the post before the arrest. After questioning him, the police realised the mistake and let him go within hours. Facebook apologised. I found no public explanation of exactly why the translation failed. Two things went wrong: the software, and the fact that nobody checked.

Many people **translate the result back** to see if it matches. You can't rely on that. In 2005 Somers compared the two legs with two automatic scores. By BLEU, the score of the round trip had nothing to do with the score of the first leg. By the other there was some connection, but he judged it nowhere near good enough to use. There are two reasons. A bad result may have been spoiled on the way back, and a good one may be two mistakes that cancel out. In one of his examples, "tit for tat" became nonsense in Portuguese and came back word for word. The lab in chapter 7 shows the other side: a perfectly good translation can come back changed. (Somers noted himself that people should judge the translations too.)

These checks don't require you to know the language. The first four are my own conclusions from the chapters above, and I have no experiment showing how many errors they catch:

1. **Compare numbers, dates and names.** They often look much the same in both languages. {#q1}
2. **Look for the "not".** Count the negatives in the original and find each one in the translation. In chapter 6, the sentence that lost its "not" still scored well. If you can't recognise a negative in that language, look it up. {#q2}
3. **Make the original clearer.** Use short sentences, say who does what, use one name for one thing, and avoid idioms. Some of the errors in chapters 7 and 9 can be stopped on your side. {#q3}
4. **Give it whole paragraphs.** Don't paste sentence by sentence. {#q4}
5. **For medical text, have a qualified person check it.** The sources I opened are all about health care; I found none to cite for legal or safety texts. In 2019 a US study put 100 emergency-room discharge instructions through Google Translate. For Chinese, 81% of the sentences were accurate and 8% had errors with the potential for clinically significant harm; for Spanish it was 92% and 2%. In a 2021 study, native speakers judged 20 common emergency-room instructions. The overall meaning survived in 94% of the Spanish translations, 81.7% of the Chinese, 67.5% of the Farsi and 55% of the Armenian. Its authors concluded that Google Translate should not be relied on for patient instructions. US federal rules (45 CFR 92.201, as I read it on 24 December 2026) also require a qualified human translator to review machine translation of critical text in the health programmes they cover. {#q5}

Machine translation is at its best when it gives you the gist of something you couldn't read at all. For a foreign news story or a question about the way to the station, it is good enough to make you forget that it is guessing. **It is always guessing.** It is often right, and when it's wrong, it won't tell you. {#end .sum}

Both studies in point 5 tested the systems of early 2020 or before, with different judges and methods. They can't tell you whether today's systems are better or worse, and I found no newer study of the same kind. {.take}

::: footer
**Main sources** (opened 24 December 2026). History: <a href="https://aclanthology.org/1952.earlymt-1.1.pdf">Weaver 1949</a>; <a href="https://www.hutchinsweb.me.uk/AMTA-2004.pdf">Hutchins 2004, the 1954 demonstration</a>; <a href="https://www.mt-archive.net/50/ALPAC-1966.pdf">ALPAC 1966, the committee's report</a>; <a href="http://www.hutchinsweb.me.uk/MTNI-14-1996.pdf">Hutchins 1996, its effect</a>; <a href="http://www.hutchinsweb.me.uk/MTNI-11-1995.pdf">Hutchins 1995, the vodka story</a>.

Methods: <a href="https://aclanthology.org/J93-2003.pdf">Brown and others 1993</a>; <a href="https://aclanthology.org/J99-4005.pdf">Knight 1999</a>; <a href="https://aclanthology.org/N03-1017.pdf">Koehn and others 2003, phrases</a>; <a href="https://arxiv.org/abs/1409.3215">Sutskever and others 2014</a>; <a href="https://arxiv.org/abs/1409.0473">Bahdanau and others 2014</a>; <a href="https://arxiv.org/abs/1706.03762">Vaswani and others 2017</a>.

Scores and comparisons: <a href="https://aclanthology.org/P02-1040.pdf">Papineni and others 2002, BLEU</a>; <a href="https://aclanthology.org/E06-1032.pdf">Callison-Burch and others 2006</a>; <a href="https://arxiv.org/abs/2009.09025">Rei and others 2020, a neural score (abstract)</a>; <a href="https://arxiv.org/abs/2104.14478">Freitag and others 2021</a>; <a href="https://arxiv.org/abs/1609.08144">Wu and others 2016</a>; <a href="https://arxiv.org/abs/1803.05567">Hassan and others 2018</a>; <a href="https://arxiv.org/abs/1808.07048">Läubli and others 2018</a>; <a href="https://arxiv.org/abs/1808.10432">Toral and others 2018</a>; <a href="https://arxiv.org/abs/1905.05979">Voita and others 2019</a>; <a href="https://aclanthology.org/2026.wmt-main.48/">Kocmi and others 2026, WMT 2026</a>.

Gender, omission and small languages: <a href="https://arxiv.org/abs/1906.00591">Stanovsky and others 2019</a>; <a href="https://arxiv.org/abs/2305.10196">Wang and others 2023, dropped pronouns</a>; <a href="https://arxiv.org/abs/2207.04672">NLLB team 2022</a>; <a href="https://aclanthology.org/2022.tacl-1.4.pdf">Kreutzer and others 2022, data check (abstract)</a>.

Google's own accounts: <a href="https://research.google/blog/statistical-machine-translation-live/">2006</a>, <a href="https://blog.google/products/translate/reducing-gender-bias-google-translate/">2018</a>, <a href="https://research.google/blog/recent-advances-in-google-translate/">2020</a>, <a href="https://blog.google/products/translate/google-translate-new-languages-2024/">2024</a>, <a href="https://blog.google/products-and-platforms/products/search/gemini-capabilities-translation-upgrades/">2025</a>, <a href="https://blog.google/products-and-platforms/products/translate/fun-facts-google-translate-20-years/">2026</a>.

Use: <a href="https://aclanthology.org/U05-1019.pdf">Somers 2005, there and back</a>; <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6450297/">Khoong and others 2019, discharge instructions</a>; <a href="https://escholarship.org/uc/item/520761c6">Taira and others 2021, emergency-room instructions</a>; <a href="https://www.law.cornell.edu/cfr/text/45/92.201">45 CFR 92.201</a>; <a href="https://web.archive.org/web/2017/https://www.haaretz.com/israel-news/1.818437">Haaretz 2017, "good morning" (archived page)</a>; <a href="https://www.theguardian.com/technology/2017/oct/24/facebook-palestine-israel-translates-good-morning-attack-them-arrest">The Guardian 2017, Facebook's apology</a>; <a href="https://www.oxfordmartin.ox.ac.uk/publications/lost-in-translation-artificial-intelligence-and-the-demand-for-foreign-language-skills">Llanos-Paredes and Frey 2025 (abstract)</a>.

The models run in your browser. Their sentences, words and shares were made for this page and are not the output of any product. Chapter 3 is IBM Model 1 without the empty word. Chapter 6 applies the BLEU recipe to single sentences without smoothing.
:::
