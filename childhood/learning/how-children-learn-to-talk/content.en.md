---
lang: en
title: How Children Learn to Talk · A Hands-on Essay
desc: Nobody teaches a toddler grammar or tells them where one word ends and the next begins, yet within three years they learn a language, sometimes two. How babies find words in speech that has no spaces, how their ears tune to the home language, why vocabulary grows slowly and then fast, how far apart children of the same age are, what is left of the "30-million-word gap" after re-examination, how to count a bilingual child's words, what is different for children learning Chinese, and when the window for language closes. Six hands-on models, then which claims held up, where the frontier is, and what all this means at home.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.mo: {v} months
u.wpm: {v} words a month
na: —
:::

# How Children Learn to Talk {#hero}

::: strings
kicker: Childhood and Parenting · Language, Drawing and Play · A hands-on essay
:::

Nobody teaches them grammar or tells them where one word ends and the next begins.<br>How does a child learn a language, and sometimes two languages, in three years? {.sub}

Adults never pause between words when they talk to a baby; what a one-year-old hears in "do-you-want-some-water-sweetie" is one unbroken run of sound. Yet by three most children use hundreds or thousands of words to say sentences nobody ever said to them, and children in homes with two languages are learning both. **How does that work? Which of the things adults do actually help, and which only reassure the adults?** The first four chapters are about what the child does: finding words in sound that has no gaps, tuning the ear to the home language, adding words slowly and then fast, and how far apart children of the same age are. Chapters 5 to 8 are about surroundings and timing: the "30-million-word gap", two languages at once, children learning Chinese, and the window for language. The last three are the ledger, the frontier and what this means at home. {.lead}

This essay was written by an AI. Every model is a scaled-down toy; several have their parameters set from published data, and the last paragraph of each chapter says what the model leaves out. **This is not medical advice**: the milestones and referral criteria in the text are quoted from their sources with dates; whether a particular child needs an assessment is a conversation for a paediatrician, a child-health doctor or a speech-language therapist. A little probability helps ([[bayes-updating#step0|the probability lesson]]). How phonemes and vowels are told apart is covered in [[phonemes]] and [[vowel-space]], and why a few words make up most of what we say is covered in "[[why-a-few-words-do-most-of-the-work]]"; this essay links to them rather than teaching them again. For the method behind "correlation is not causation", see "[[how-we-know-what-causes-what]]". The essays in this series on tantrums ([[why-children-melt-down|"Why Small Children Melt Down, and What an Adult Can Do"]]) and on discipline ([[discipline-that-works|"Discipline: What Actually Works"]]) are separate pages; this one does not cover them. {.note}

## A Stream of Sound with No Spaces {#ch1}

::: strings
toc: Sound with no spaces
:::

Fluent speech has no pauses marking word boundaries, but the syllables inside a word always come together while the joins between words are random. Simply by tracking "which syllable follows which", the boundaries show themselves where the joins are least predictable. {.law}

Written Chinese has no spaces between words and readers still find the words; spoken language goes further, because English has no spaces either once it leaves the page. Look at a sentence on a spectrogram and the silences do not line up with the word boundaries: the brief silence inside a word (the closure before a sound like b or d) is often longer than the gap between two words. Adults can split it because they already know the words. A baby who knows no words at all: where does it start?

In 1996 Saffran, Aslin and Newport published a two-minute experiment in Science. They used a synthesiser to make an artificial language with just four "words" of three syllables each: tupiro, golabu, bidaku, padoti. The four words were strung together in random order into a stream with equal spacing between syllables, no stress and no pauses, so that an adult heard "tupirogolabubidakupadotigolabu…". Eight-month-old babies listened for two minutes. The researchers then played two kinds of three-syllable strings: "words" of the language, and strings that were not words. In the first experiment the others were "non-words", the same syllables in a new order; the second experiment was stricter and used part-words that straddle a boundary (the end of one word plus the start of the next, like bu-bi-da in the stream above). In both, the babies listened longer to the strings that were not words, as though they found them more novel. Each experiment had 24 babies, and the average difference in listening time was under a second (about 8.0 against 8.9 seconds and 6.8 against 7.6, as later coded by a meta-analysis). The difference is small, but its direction says that after two minutes the babies already knew which syllables "belong together".

::: diagram dg-stream keys=dg.stream
cap: Figure 1. Transitional probabilities in the stream. Inside a word, tu is always followed by pi and pi always by ro, so the probability is 1; the word-final ro can be followed by any of the other three words, each with probability about {=dg.stream.ac}. The boundaries sit where the probability dips. Bar heights and numbers are computed exactly for this four-word language.
aria: Diagram: a syllable string tu pi ro go la bu bi da ku with the transitional probability marked between each pair, 1 inside words and 0.33 between words, and a gold dashed line at each 0.33
ac: {=dg.stream.ac}
t1: within: 1
t2: between: {=dg.stream.ac}
cut: cut at the dip
w: one word
:::

The cue a baby can use is what researchers call a **transitional probability**: having heard syllable A, the chance that the next one is B. In this made-up language tu is always followed by pi and pi always by ro, so those probabilities are 1; but ro ends a word, and after it can come golabu, bidaku or padoti (the same word never comes twice in a row), so the chance that ro is followed by go is only {=ch1.ac}. Probabilities are high inside words and low across them, so the boundaries are at the dips. A description that only looks at "what comes next" is what mathematics calls a Markov chain ([[markov-chains#step3|the Markov chains lesson]]); the dips are also where the next syllable is most surprising, which in the language of information theory is where surprisal is highest ([[entropy#step2|the entropy lesson]]).

The model below is a learner that can only count: it records every pair of neighbouring syllables it has heard, works out the transitional probability at each position, and cuts wherever the probability is lower than at the previous position and no higher than at the next. It does not know how many words the language has, or that each word has three syllables. Each new word it hears revises its estimate of the probabilities, and the more it hears the better the estimate, which is the simplest form of "updating an estimate with new evidence" ([[bayes-updating#step1|the Bayes updating lesson]]).

::: lab ch1-model
model.title: Can counting alone find the words?
model.how: The top panel shows the syllables the learner heard most recently, with no spaces. The bar at the lower right of each syllable is the transitional probability to the next one (as the learner counted it), and gold lines are where it cuts. Drag "words heard so far", or press "Play" to listen from the start; change "words in the language"; tick "show true boundaries" to check. The curve below averages 120 different streams: after hearing so many words, what share of the true boundaries is found.
ctl.n: Words in the language
ctl.k: Words heard so far
ctl.show: Show true boundaries
btn.play: Play
btn.new: New stream
cv.aria: Rows of syllables, each with a bar showing its transitional probability, and gold lines where the learner cuts
cv2.aria: Curve: words heard across, share of boundaries found up; a gold dot marks the current stream
cv.x: words heard
cv.y: boundaries found
read.heard: Heard so far
read.in: Within-word probability (mean)
read.ac: Between-word probability (mean)
read.rec: True boundaries found
read.found: Words found whole
u.words: {v} words
u.heard: {w} words, about {s} s
u.found: {a} / {b}
say.few: After only {k} words, many word endings have been followed by just one word so far, so they look as "certain" as the inside of a word; the learner found {r} of the boundaries. Listen a little longer.
say.most: After {k} words the learner found {r} of the boundaries. The ones still missing are word endings that, so far, happen to have been followed by the same word every time.
say.all: After {k} words every boundary is found and all {c} words are cut out whole. The between-word probability slowly settles towards the theoretical {a}.
say.two: This language has only two words, and the same word may not come twice in a row, so the two simply alternate: every word ending is followed by the other word's start, every probability is 1, and there are no dips. Transitional probability alone cannot split this stream.
:::

In the default stream the learner has found all or most of the boundaries after 12 words (a new stream gives a slightly different result). Drag the slider back to the left and press "Play" to watch the boundaries appear one by one: in the first few words many endings have occurred only once and been followed by a single word, so their probability looks like 1 and cannot be told from the inside of a word. The curve below gives the average: for a four-word language, hearing 10 words finds {=ch1.r10} of the boundaries on average, hearing 20 finds {=ch1.r20}, and by 45 words practically all of them are found, which at the roughly 1.5 words a second of Saffran's stream is {=ch1.s45} seconds. The babies in the experiment heard two minutes, about 180 words, more than enough for a language like this. Set "words in the language" to 6 and the curve shifts right a little: the more words, the later each join appears. Set it to 2 and the learner fails completely, because the joins between words are not random at all and there is no statistical boundary to find. The counter-example shows that transitional probability does not look for "pauses" but for "uncertain joins".

This ability is called **statistical learning**, and this particular use of it in babies is called **statistical word segmentation**. Later work took it a step further: in 2007 Graf Estes, Saffran and colleagues had 17-month-olds listen to such a stream and then taught them the segmented "words" as names for objects; words from the stream were learned as names better than part-words (14 children per group). What is segmented is not just a chunk of sound; children treat it as something that can be a word.

How robust is it? In 2017 Black and Bergmann meta-analysed infant statistical segmentation experiments: 20 papers, 68 effect sizes, 1,454 babies. Conceptual replications of Saffran's design averaged g = 0.21, a small effect; counting every variant, the average was just 0.09, statistically indistinguishable from zero. Experiments with synthesised speech showed an effect, those with natural human speech almost none, and a typical experiment had only about 16% statistical power (what power is: see [[how-we-know-what-causes-what#ch6|Chapter 6 of "How Do We Know What Causes What?"]]). The conclusion is not "statistical learning does not exist" but this: it can be measured under clean lab conditions, the effect is small, and how much it does in real speech is still unclear.

The model's language is too clean: each syllable belongs to only one word, and within-word probabilities are exactly 1. In real languages the same syllable appears in many words (Chinese especially: syllables like bu, yi and zi are everywhere), words differ in length, common and rare words differ in frequency by thousands of times, and babies can also use stress, rhythm and familiar names (their own name, "mummy") as anchors. Transitional probability is one cue among several, and how much children rely on it is still an open question. For what sets human language apart from animal calls, see [[do-animals-have-language#ch9|Do Animals Have Language?, chapter 9]]. {.take}

## Narrowing First, Then Mastery {#ch2}

::: strings
toc: Narrowing, then mastery
:::

A six-month-old can tell apart many of the speech contrasts used by the world's languages; by around one year, the baby becomes less sensitive to contrasts the home language does not use and more sensitive to the ones it does. The ear does not become sharper overall; it becomes specialised. {.law}

An adult who grew up with Chinese often cannot tell English r from l, or the vowels of ship and sheep; an adult who speaks only English often cannot hear the difference between the Mandarin syllables ma with four tones (mother, hemp, horse, scold), nor tell the j, q, x of Mandarin from zh, ch, sh. This is not poor hearing: the brain has long since grouped "differences that do not need telling apart" into one category. Linguistics calls the smallest unit of sound that distinguishes meaning in a language a phoneme, and listeners often cannot notice differences inside one phoneme (see [[phonemes]]). The question is: when does that grouping form?

In 1984 Werker and Tees tested Canadian babies from English-speaking homes. They used contrasts English does not have but other languages do: a dental and a retroflex t in Hindi, and two consonants made at different places in the throat in Thompson, an Indigenous North American (Salish) language. Babies learned to "turn to look at a toy when the sound changes", and the researchers watched whether they noticed the change. The results split cleanly by age.

::: diagram dg-narrow keys=dg.narrow
cap: Figure 2. Share of babies from English-speaking homes who could tell apart two foreign contrasts (Werker and Tees 1984, Table 1). Bars to scale; 10 to 14 babies per group, so the shares are rough. Right: babies of the same age from Hindi or Thompson homes all could.
aria: Bar chart: for the Hindi contrast, 11 of 12 babies at 6 to 8 months, 8 of 12 at 8 to 10 months, 2 of 10 at 10 to 12 months; for the Thompson contrast, 8 of 10, 8 of 14 and 1 of 10
h: Hindi: two t sounds
s: Thompson: two consonants
a1: 6–8 mo
a2: 8–10 mo
a3: 10–12 mo
v1: 11/12
v2: 8/12
v3: 2/10
v4: 8/10
v5: 8/14
v6: 1/10
f: Native-language babies at 11–12 mo: 3/3
:::

At 6 to 8 months, 11 of 12 babies could tell the two Hindi t sounds apart; at 10 to 12 months only 2 of 10 could. For the Thompson contrast it fell from 8 of 10 to 1 of 10. Babies of the same age from Hindi or Thompson homes, the 3 tested, all could. In a few months, babies from English-speaking homes lost not their hearing but their attention to "differences their language does not use".

That is only half the story. The other half is that sensitivity to contrasts that matter in the home language grows over the same period. Kuhl and colleagues compared American and Japanese babies on English r and l: at 6 to 8 months the two groups were similar (both about 64% correct); at 10 to 12 months the American babies rose to about 74% and the Japanese babies fell to about 60% (these figures come from a 1997 conference abstract by Kuhl's group; the numbers in the 2006 journal paper were not checked for this essay). Over the same period one direction strengthens and another weakens: this is called **perceptual narrowing**, or the reorganisation of speech perception. Families learning Mandarin care particularly about tones: several studies report that babies from English homes get worse at telling tones apart between 6 and 9 months while babies from Chinese-speaking homes do not; but at least one study found that with finer tone pairs, discrimination drops and then recovers by about a year and a half, so "the door shuts at nine months" is too simple.

So what does the tuning? In 2003 Kuhl, Tsao and Liu ran an experiment of special interest to Chinese-speaking readers. American 9-month-olds had 12 sessions of 25 minutes of Mandarin over four weeks: a Mandarin speaker played with toys and read picture books with them, speaking only Mandarin. In all they heard a little over 30,000 Mandarin syllables. Afterwards they were tested on a Mandarin contrast of the x/q kind (a palatal fricative against an affricate), which English does not have.

::: diagram dg-live keys=dg.live
cap: Figure 3. Accuracy on the Mandarin x/q-type contrast after twelve Mandarin sessions, for American 9-month-olds (Kuhl, Tsao and Liu 2003). The live group and the control group are drawn to scale; for the video and audio-only groups the paper says only that they did not differ from the control group, with no figures, so they are drawn at control height and marked as such.
aria: Bar chart: the group with a live Mandarin speaker scored 65.7%, the English-only control group 56.7%; the groups that watched the same sessions on video or heard only the audio did not differ from the control
live: live
tv: video
au: audio only
ctrl: control
vlive: 65.7%
vctrl: 56.7%
same: = control
chance: 50% = guessing
:::

The live group scored 65.7% correct, against 56.7% for an English-only control group, and the live group did not differ from Taiwanese babies of the same age. The researchers then had two more groups of American babies watch the same sessions on video or hear only the audio, the same number of times for the same duration. These two groups learned nothing; their scores matched the control group. Their attention differed too: the live group was the most attentive, the video group next and the audio group least. The experiment is often summed up as "babies learn from real people". More precisely: in this experiment the same sounds worked when they came from a person who looked at the child and followed the child's attention, and did not work when they came from a screen. Chapter 9 shows how later research on video chat split the "live person" condition more finely.

One more thing connected with "live people": when adults talk to babies they tend, without thinking, to slow down, stretch vowels, raise their pitch and exaggerate its rise and fall. This is called **infant-directed speech**, informally "parentese". Babies prefer listening to it. In 2020 the ManyBabies consortium re-tested the preference in 67 labs with one pre-registered protocol: the preference is real, but the effect size was d = 0.35, about half the earlier literature's average (0.67). That is a typical result in Chapter 9's ledger: the direction held, the size shrank.

The experiments in this chapter are lab discrimination tasks with a dozen to a couple of dozen babies per group; they measure "hearing a difference", not "speaking", and being able to tell sounds apart does not guarantee accurate pronunciation later. The timetable of narrowing differs by contrast: some contrasts (very salient vowel differences, for example) are hardly ever lost, and some can be partly recovered by adults with training. And "narrowing" means a baby concentrating attention on the home language: it is the price of learning a language, not a defect. For whether adults can train their ears again, see [[why-learning-a-language-is-hard#ch3|How Long Does It Take to Learn a Language, and Why Is It Hard for Adults?, chapter 3]]. {.take}

## From First Word to Word Spurt {#ch3}

::: strings
toc: First word to word spurt
:::

Children learn words slowly and then fast: between one year and eighteen months they add only a few words a month; around two they add dozens a month. The acceleration needs no switch to flip in the child's head: as long as many words are being learned at once, and most are neither the hardest nor the easiest, the total naturally grows slowly and then fast. {.law}

Most children say their first recognisable word around their first birthday, often a word for a person (mama, dada, grandma) or words tied to daily routines like "all gone" or "up". But "saying" lags far behind "understanding": babies of a few months look at familiar objects when they are named (Bergelson and Swingley in 2012 found that 6- to 9-month-olds already respond to some common nouns), and in parent reports 18-month-olds understand far more words than they say. On the speaking side the start is slow: going from the first word to the fiftieth often takes the better part of a year. Wordbank pools parent reports from dozens of languages; in most of its data the median child reaches 50 words around a year and a half, with sizeable differences between languages and samples (Chapter 4). After that the pace clearly picks up; around two, many children say dozens of new words a month, which is what is usually called the **word spurt** or vocabulary spurt.

The word spurt was long treated as an "event": the child suddenly realises that "things have names", or some learning mechanism switches on in the brain. In 2004 Ganger and Brent tracked diary records of 38 children and used statistics to ask whether each child's data looked more like an S-curve with one inflection or smooth acceleration; only 5 children looked more like they had a sudden inflection. Most children accelerated smoothly rather than taking off in a particular week.

In 2007 McMurray gave a surprisingly simple explanation in Science. Suppose a child is learning many words at once, and each needs a certain amount of exposure to be learned; that amount is the word's difficulty. Exposure keeps accumulating over time, separately for every word, with no queue. Then how many words are learned in a given month depends only on how many words have their difficulty crossed in that month. If medium difficulty is the most common, with easy and very hard words both rare, a bell-shaped distribution like that of most natural quantities ([[binomial-normal#step3|the binomial-to-normal lesson]]), then early on each month crosses only a few easy words, and later each month crosses more and more medium words. No new mechanism is needed; the acceleration appears by itself.

::: diagram dg-parallel keys=dg.parallel
cap: Figure 4. How parallel learning produces acceleration (schematic, not to scale). Left: the distribution of word difficulty, bell-shaped, with most words of medium difficulty. Right: each word accumulates exposure separately and is learned when its difficulty is crossed; the cumulative count rises slowly and then fast.
aria: Schematic: on the left a bell curve for word difficulty with a vertical line moving left to right for exposure accumulating with age; on the right a curve that is shallow and then steep for the number of words learned
l: word difficulty
r: words learned
x1: exposure needed
x2: age
mid: most are medium
now: exposure so far
:::

The model below is that idea itself. The word list is the 680 words on the American English parent-report form (the MacArthur–Bates Communicative Development Inventory, CDI). Each word has a difficulty, expressed as "months of exposure needed"; with every month of age every word gains a month of exposure, and words whose difficulty is crossed count as learned. The centre and width of the bell-shaped difficulty distribution come from a least-squares fit to Chapter 4's Wordbank median curve: centre {=ch3.mu} months, width (standard deviation) {=ch3.sd} months.

::: lab ch3-model
model.title: A word spurt with no switch
model.how: The gold curve is the cumulative number of words learned, the violet bars are the new words learned each month (right-hand scale), and the cyan dots are the Wordbank American English median (shown only with the default settings). Change "difficulty shape": bell-shaped, uniform, or mostly easy; all three start at the same age and reach half the words at the same age. Then drag "spread of difficulty". Watch the height of the violet bars at 16 and 24 months.
ctl.shape: Difficulty shape
opt.normal: bell
opt.uniform: uniform
opt.easy: mostly easy
ctl.s: Spread of difficulty
cv.aria: Curve and bars: age in months across; the gold curve is cumulative words learned, violet bars are new words per month, cyan dots are the Wordbank median
cv.x: age (months)
cv.y: words learned
cv.rate: new words a month
cv.words: words learned
cv.wb: Wordbank median
read.v18: Learned by 18 months
read.v24: Learned by 24 months
read.r16: New words a month at 16
read.r24: New words a month at 24
say.normal: Bell-shaped difficulty: {a} new words a month at 16 months and {b} at 24, {x} times faster. No mechanism changed in between; more words simply had their difficulty crossed in those months.
say.uniform: Uniform difficulty: the same number of words is crossed every month, {b} words a month from start to finish, a straight line with no spurt.
say.easy: Mostly easy words: {a} words a month right from the start, then slower and slower ({b} a month at 24 months). Fast then slow, the opposite of what children actually do.
:::

With the default bell-shaped difficulty, the model child learns about {=ch3.r16} new words a month at 16 months and about {=ch3.r24} at 24, {=ch3.x} times faster. Switch to "uniform": the start and the midpoint stay put, but growth becomes a straight line, with no spurt. Switch to "mostly easy": fast from the start, then slower and slower. So the acceleration comes not from parallel learning alone but from parallel learning plus a difficulty distribution with more medium words than easy ones. McMurray's paper states the condition plainly: as long as easy words are fewer than medium ones, acceleration is an inevitable by-product.

The model's "difficulty" is abstract; a large part of real difficulty is simply how often a word is heard. A handful of very common words make up most of everyday speech ([[why-a-few-words-do-most-of-the-work#ch1|Chapter 1 of "Why a Few Words Do Most of the Work"]]), and they are also most of what children learn first; the more speech one hears, the more slowly new words turn up, the regularity in [[why-a-few-words-do-most-of-the-work#ch2|Chapter 2 of the same essay]]. How words are heard matters too: meeting a word on different days and in different settings fixes it better than hearing it many times in one go, the same spacing effect adults meet when memorising vocabulary ([[why-we-forget#ch3|Chapter 3 of "Why We Forget What We Studied"]]).

On this model an "early" or "late" word spurt is not a switch that flips sooner or later but a faster or slower build-up; a child who says little at 18 months has not "failed to click". How big the differences between children of the same age are is the subject of Chapter 4.

The model has one average child; every word gains exposure at the same rate and words do not help one another. In real children common words get more exposure, words already known help with new ones ("this is a red ball"), and longer sentences speed word learning. And the top of the curve flattens partly because the form has only 680 words, not because the child stops. McMurray's model shows that "acceleration needs no special mechanism", not that "children have no new learning strategies". For whether things remembered before the first words can be told later, see [[why-we-cannot-remember-being-babies#ch6|Why Can’t We Remember Being Babies?, chapter 6]]. {.take}

## How Much Variation Is Normal? {#ch4}

::: strings
toc: How much variation is normal
:::

Children of the same age can differ more than tenfold in the number of words they say; most of those at the low end later catch up, but not all. A word count at two signals risk, but it cannot predict what happens to one particular child. {.law}

Two two-year-olds in the same building: one already says "Mummy, I want that red car", the other has a dozen words plus pointing and "mm-mm". The two families can hardly help comparing. Before comparing, it helps to see what "words at two" looks like across a great many children.

The most common tool is a parent-report form: parents get a list of several hundred common words and tick the ones their child "says". The American English CDI Words and Sentences form has 680 words, the Beijing Mandarin version 799 and the Taiwanese Mandarin version 696. Stanford's Wordbank project pools such forms collected by researchers around the world and makes them public; as of 10 December 2026 it held 120,878 forms from 104,106 children in 50 languages. As early as 1994 the CDI's authors, Fenson and colleagues, wrote of their norms from 1,803 children that individual differences were so large that the notion of a "typical child" lost its meaning.

The model below draws three of Wordbank's public datasets as percentile curves: American English, 9,537 forms; Beijing Mandarin, 1,056 forms; Taiwanese Mandarin, 1,403 forms; all from 16 to 30 months. Each curve (10th, 25th, 50th, 75th and 90th percentiles) is a smooth growth curve fitted to the raw data by quantile regression.

::: lab ch4-model
model.title: This age, this many words: where does it fall?
model.how: Pick a form, drag the age, type a number into "words said" and see which percentile it falls on. The count here means words ticked one by one on the whole form as "says", not an impression like "a few dozen words": impressions often differ a lot from a ticked form. The light band is the 10th to 90th percentile, the darker band the 25th to 75th, the cyan line the median, and the gold dot your entry.
ctl.lang: Form
opt.en: American English
opt.zh: Mandarin (Beijing)
opt.tw: Mandarin (Taiwan)
ctl.age: Age
ctl.w: Words said
cv.aria: Percentile curves: age in months across, words said up; the light band is the 10th to 90th percentile, the darker band the 25th to 75th, the cyan line the median, and a gold dot marks the entry
cv.x: age (months)
cv.y: words said
cv.p90: 90th
cv.p50: median
cv.p10: 10th
read.pct: About
read.p10: 10th percentile
read.p50: Median
read.p90: 90th percentile
pctl: percentile {v}
below: below the 10th percentile
above: above the 90th percentile
say.none: Enter a word count to see where it falls in this month's distribution. At {a} months the 10th to 90th percentiles run from {lo} to {hi} words.
say.in: {a} months and {w} words is about {p} in this dataset. This is the distribution of a parent-report sample, not a diagnostic standard.
say.below: {a} months and {w} words is {p} (the 10th percentile at this age is {lo} words). This is a position in a parent-report sample, not a diagnosis; many children here catch up later. For when the guidelines suggest talking to a doctor, see the text below.
say.above: {a} months and {w} words is {p} (the 90th percentile is {hi} words). This is only a position in this parent-report sample; it says nothing more.
say.max: This form has only {max} words in all; the number entered is above the form's limit.
:::

In American English, the 10th percentile at 24 months is {=ch4.en10} words and the 90th is {=ch4.en90}, about {=ch4.enx} times as many; at 18 months it is {=ch4.en10a} against {=ch4.en90a}. The median child says about {=ch4.en50} words at 24 months. Another fact the data show directly: in the raw American English data, forms with fewer than 50 words at 24 months make up {=ch4.u50}. In terms of Chapter 3's parallel-learning model, a child at the 90th percentile at 24 months corresponds to a difficulty centre of about {=ch4.mulo} months, and one at the 10th percentile to about {=ch4.muhi} months: exactly the same way of learning, with starting points a year apart, is enough to make a tenfold difference at the same age.

Switch to the two Mandarin datasets and you see something more important: **norms depend on the sample and the form**. The Beijing median at 24 months is {=ch4.zh50} words (on a 799-word form); the Taiwanese one is {=ch4.tw50} (on a 696-word form). Same language, and the two datasets differ more than twofold. Possible reasons include different words on the forms, different families sampled (the Beijing sample comes from one research team's urban sampling) and different habits in how parents tick; Wordbank itself says these data "are not clinical norms". So matching a child's count against a percentile chart gives "roughly where they sit in this sample", and a different chart can give a different place. An English-speaking child cannot be scored on the Mandarin chart, nor the other way round; bilingual children are counted differently, as Chapter 6 explains.

Boys and girls do differ, but by less than many people think. In CDI data from 10 languages and 13,783 children, girls were slightly ahead in gestures, vocabulary and word combinations, the lead growing a little with age, and boys were not more variable than girls. In the American English data here, girls average about {=ch4.sexd} standard deviations more than boys, and sex explains only about {=ch4.sexr2} of the vocabulary differences between children of the same age, in line with Fenson's 1–2% in 1994. Chapter 9 draws this difference as two curves that almost coincide. So "it's normal for boys to talk late" is half right: boys are slightly later on average, but the difference is too small to explain a child who is clearly behind.

**How is "late talking" defined, and what happens next?** The American Speech-Language-Hearing Association (ASHA) defines late language emergence as fewer than 50 words at 24 months with no two-word combinations; depending on the study, such children are 10–20% of two-year-olds, with boys about three times as likely as girls. Studies summarised by ASHA say about 50–70% of them catch up with their peers by the late preschool years or school entry. The overall picture from follow-up studies: most late talkers have language scores in the normal range by five to seven, but as a group their average stays a little below their peers' into adolescence (Rescorla's 2011 review).

::: diagram dg-late keys=dg.late
cap: Figure 5. Share of twins with vocabulary below the 10th percentile at two who still had language difficulties at three and at four (Dale et al. 2003, 8,386 British twins). Bars to scale.
aria: Bar chart: children delayed at two, 44.1% still had difficulties at three and 40.2% at four; children not delayed at two, 7.2% at three and 8.5% at four
g1: Delayed at two
g2: Not delayed at two
a3: at 3
a4: at 4
v1: 44.1%
v2: 40.2%
v3: 7.2%
v4: 8.5%
f: Raises risk; predicts one child poorly
:::

A British study of 8,386 twins puts it most clearly: of children with vocabulary below the 10th percentile at two, 44.1% still had language difficulties at three and 40.2% at four; for children not delayed at two, the shares were 7.2% and 8.5%. Being behind at two multiplies the risk several times, yet more than half of the children who were behind had no difficulties later; the researchers concluded that predicting individuals from data at two alone had "errors too large to be clinically useful". A 2017 meta-analysis (20 samples, 2,134 children) found more useful clues: how many words a child **understands**, how many they say, and the family's socio-economic status predict later outcomes; sex and family history, once pooled, did not. These are patterns across groups; for one particular child, the assessment is a professional's job.

**What the guidelines say.** The US Centers for Disease Control and Prevention and the American Academy of Pediatrics revised their milestones in 2022, setting the bar at "what at least 75% of children can do at this age" and saying explicitly that the revision was meant to discourage "wait and see": at 18 months, tries to say three or more words besides "mama" and "dada"; at 24 months, says two words together (like "more milk"); at 30 months, says about 50 words. Note that 50 words is the 30-month mark here, looser than ASHA's definition. In mainland China, child health check-ups at 18, 24, 30 and 36 months use a table of "warning signs" for initial screening; the items and age bands differ between local documents, and this essay did not check the National Health Commission's original text, so it quotes no specific items. Whichever set is used, these are signals that "it's worth talking to a doctor", not diagnoses.

One last common claim: late talkers are cleverer (so-called "Einstein syndrome"). The idea comes from scattered case reports and popular books; there is no systematic evidence that late talkers as a group are cleverer, and the follow-up studies above show their average language scores slightly lower. Nor is there evidence that they are less clever: most later score in the normal range for language.

The model's data are parents ticking forms; parents miss some words and over-tick others, and more educated parents tend to tick more. A child whose form was filled in several times cannot be identified in the public data, so is counted several times; none of the three datasets is a national representative sample. The percentile curves are smoothed fits, and raw data for a single month jump around. And vocabulary is only one side of language: understanding, gesture, putting words together, clarity of speech and the wish to interact with people all matter as much. A word is one kind of symbol and a picture is another; for how children grasp that a piece of paper can stand for something else, see [[why-children-draw-that-way#ch4|Why Do Children Draw That Way?, chapter 4]]. For how a rank is turned into a score, see [[what-tests-measure#ch1|What Do IQ, Big Five and MBTI Tests Actually Measure?, chapter 1]]. {.take}

## Does the Amount of Talk Matter? {#ch5}

::: strings
toc: Does the amount of talk matter
:::

Of the speech a child hears, the part actually addressed to the child, the part that waits for an answer, is most closely linked to later language; speech that merely happens nearby is much more weakly linked. "Poor children hear 30 million fewer words by age four" shrank and acquired conditions when it was re-examined. {.law}

The "30-million-word gap" may be the most widely quoted number in child language research. It comes from Hart and Risley's 1995 book; in 2003 the two wrote a summary article in the American Federation of Teachers' magazine. They recruited 42 families in Kansas City and grouped them by parents' occupation into 13 professional families, 23 working-class families (10 middle and 13 lower income) and 6 families on welfare. From when the child was 7 to 9 months old, an observer visited for one hour a month and recorded all the talk in the home, until the child was three.

The result: words heard per hour averaged 2,153 in professional families, 1,251 in working-class families and 616 in welfare families. Then came the famous extrapolation: assume a child is awake 100 hours a week, 5,200 hours a year, and words accumulate at these rates; after four years that is about {=ch5.y4p}, {=ch5.y4w} and {=ch5.y4s} words respectively, and the professional and welfare families differ by about {=ch5.gap} words, "30 million" when rounded.

::: diagram dg-gap keys=dg.gap
cap: Figure 6. Hart and Risley's extrapolation (2003 article). Words heard per hour times 5,200 waking hours a year, times 4 years. Bars to scale. The extrapolation assumes every waking hour at home looks like the observed hour.
aria: Bar chart: professional families 2,153 words an hour, about 44.78 million in four years; working-class families 1,251 an hour, about 26.02 million; welfare families 616 an hour, about 12.81 million
p: Professional (13 families)
w: Working class (23 families)
s: Welfare (6 families)
hp: 2,153 words/hour
hw: 1,251 words/hour
hs: 616 words/hour
vp: 4 yrs: {=dg.gap.p}
vw: 4 yrs: {=dg.gap.w}
vs: 4 yrs: {=dg.gap.s}
:::

They also reported that the rate of vocabulary growth at three correlated strongly with a vocabulary test (r = 0.58) and a test of language development (r = 0.74) at nine to ten; this was a follow-up of 29 of the children. The book was enormously influential, and some American cities launched "talk more" programmes for low-income families on the strength of it.

**Where it was challenged.** First, the sample: 42 families, only 6 in the lowest-income group, and the whole study in one city. Second, the extrapolation: one hour of recording a month multiplied into four years, assuming the rest of the time looks like that hour. Third, and most hotly argued: what kind of talk was counted. In 2019 Sperry, Sperry and Miller redid the comparison in Child Development using long-term ethnographic observation of 42 children aged 18 to 48 months in five American communities. Counting "speech by others around the child that the child could hear" (overheard speech) as well, they found that children in some low-income communities heard no less speech than middle-class children, sometimes more, and differences within every income group were large. They concluded that their results "do not support" Hart and Risley's claim, and that counting only parents' speech to the child systematically underestimates the language environment of children in some communities, with several carers and large households.

The same year, Golinkoff, Hoff, Rowe, Tamis-LeMonda and Hirsh-Pasek replied in the same journal: Sperry and colleagues had no highly educated group in their sample, so could not test between-group differences; large within-group differences do not disprove between-group ones; and overheard speech does little for young children's word learning, while speech addressed to the child is what matters. In 2022 Dailey and Bergelson pooled 19 studies in a meta-analysis and found that who was right depended on what was counted: counting only speech to the child, socio-economic differences were clear; counting all speech, there was almost none; and either way the gap was far smaller than Hart and Risley's.

So which is more closely linked to a child's language, speech to the child or overheard speech? The cleanest data come from Weisleder and Fernald's 2013 study: 29 babies from low-income, Spanish-speaking families wore small vests with recorders for a whole day at 19 months. Homes differed enormously: some children heard more than 12,000 words a day addressed to them by adults, others only 670, an 18-fold difference, and the difference was unrelated to the mother's education. The more speech addressed to the child at 19 months, the more words the child said at 24 months (correlation 0.57); overheard speech correlated with vocabulary only 0.25, not statistically significant; and the two amounts were barely correlated with each other (0.17).

::: lab ch5-model
model.title: Speech to the child, or speech nearby?
model.how: Top: the regression on "both kinds of speech at once", computed exactly from Weisleder and Fernald's three correlations; each dot is one family drawn from this model (standardised units). Pick "families", press "Draw again", and see how much the overheard-speech coefficient jumps around with 29 families. The slider below is an unmeasured third factor (genes, how much the child draws talk from adults, family habits): set how strongly it correlates with both speech to the child and later vocabulary, and see how much of the 0.57 correlation is left.
ctl.n: Families
ctl.k: Third factor's correlation with both
btn.redraw: Draw again
opt.n29: 29
opt.n200: 200
opt.n2000: 2000
cv.aria: Scatter plot: speech to the child (standardised) across, vocabulary at 24 months (standardised) up; a line is the model's regression line
cv.x: speech to the child (standardised)
cv.y: vocabulary at 24 mo (standardised)
read.bd: Speech to child (model)
read.bo: Overheard (model)
read.sd: This draw: speech to child
read.so: This draw: overheard
read.left: The 0.57, minus the third factor
say: In the model, with both kinds of speech together, the coefficient for speech to the child is {bd} and for overheard speech {bo}. This draw of {n} families gives {sd} and {so}. Now causation: speech to the child correlates 0.57 with vocabulary; if a third factor correlates {k} with both, only {l} is left once it is removed.
say0: In the model, with both kinds of speech together, the coefficient for speech to the child is {bd} and for overheard speech {bo}. This draw of {n} families gives {sd} and {so}. Drag the slider below to see how much of the 0.57 correlation between speech to the child and vocabulary could come from a third factor.
:::

With both kinds of speech together, the standardised coefficient for speech to the child is {=ch5.bd} and for overheard speech only {=ch5.bo}; together they explain {=ch5.r2} of the differences in vocabulary. But there are only 29 families: drawing 29 families from the model again and again, nine times in ten the overheard-speech coefficient lands between {=ch5.lo} and {=ch5.hi}, and about {=ch5.neg} of the time it even comes out negative. "Overheard speech does nothing" is itself a shaky conclusion in a sample this small.

The bigger problem is causation. This is a correlational study, not an experiment. Parents and children share half their genes, and talkative parents may have children who learn language fast; children also shape their surroundings: a child who vocalises and responds a lot draws more talk from adults. Weisleder and Fernald measured the second possibility themselves: babies who vocalised more did hear more speech addressed to them (correlation 0.41), but after removing how much the babies vocalised, speech to the child still correlated 0.51 with later vocabulary. Drag the third factor in the model: if an unmeasured factor correlates 0.5 with both, the correlation between speech to the child and vocabulary falls from 0.57 to {=ch5.k5}; at a correlation of about {=ch5.kz}, almost nothing is left. The data alone cannot tell these cases apart (how to think this through with a causal diagram: [[how-we-know-what-causes-what#ch1|Chapter 1 of "How Do We Know What Causes What?"]]). Twin studies give a point of reference: of the individual differences in vocabulary at two, genes explain about a quarter and the shared family environment about seven tenths; but among the 5% of children with the smallest vocabularies, the genetic share is much higher (about 73%).

Answering the causal question takes an experiment. In 2020 Ferjan Ramírez, Lytle and Kuhl ran a randomised controlled trial: of 71 families, 48 were randomly assigned to coaching when their babies were 6, 10 and 14 months old, recording a day of sound at home, getting feedback on how they talked to the child, and learning to use infant-directed speech and to go "back and forth" with the child; 23 were controls. The coached parents used more infant-directed speech, and parent and child had more **conversational turns** (an adult says something and the child responds, or the other way round).

::: diagram dg-coach keys=dg.coach
cap: Figure 7. A randomised controlled trial (Ferjan Ramírez, Lytle and Kuhl 2020, 71 families). Conversational turns per 30 seconds at 18 months, and the effect size for the words children said. Bars to scale.
aria: Bar chart: at 18 months the coached group had 1.45 conversational turns per 30 seconds and the control group 1.02; in the recordings, words said by the children were 0.78 standard deviations higher in the coached group
t: 18 months: turns per 30 seconds
i: coached
c: control
vi: 1.45
vc: 1.02
d: Children's words: 0.78 SD higher
dd: Parent-reported vocabulary: 0.53 SD (p = 0.046)
:::

At 18 months the coached group had 1.45 conversational turns per 30 seconds against 1.02 for the controls; in the recordings, the words children said themselves were 0.78 standard deviations higher in the coached group, and parent-reported vocabulary 0.53 standard deviations higher (with a p-value of 0.046 for that one, only just inside the usual 0.05 threshold). This is some of the most direct evidence that "talking back and forth with a child makes the child talk more", but the sample is small, it was measured at 18 months, and long-term effects remain to be seen. Shared book reading is one common way of creating this back-and-forth; how big its effect is, see Chapter 9.

Two correlational studies also link conversational turns to later language. One followed 146 children and found that conversational turns at 18 to 24 months explained about 14% to 27% of the differences in IQ, verbal comprehension and vocabulary about ten years later, whereas the number of words adults said was much more weakly related once family socio-economic status was taken out. Another had 36 children aged 4 to 6 listen to stories in an MRI scanner: children with more conversational turns at home showed stronger responses in a left-brain region involved in language processing (Broca's area), independent of family background and of how many words adults said. Both are correlational, and both samples are small. A 2023 study in the Proceedings of the National Academy of Sciences widened the view to the whole world: 1,001 children aged 2 to 48 months in 12 countries on six continents, over 2,500 day-long recordings, covering urban, farming and foraging societies. Children who heard more adult talk vocalised more themselves; mothers' education had no significant relation to how much children vocalised.

The specific "30 million" came from a very small sample and a bold extrapolation; the gap itself has not vanished, and most studies still find that socio-economic status is related to speech addressed to children, just far less strongly, with differences within groups far larger than differences between them.

The model treats the three correlations as exact, when they come from 29 families with wide error; the third factor is simplified to "correlated equally with both", whereas real confounding may be lopsided. The split between "speech to the child" and "overheard speech" was made by researchers judging five-minute segments by hand. And almost all these studies were done in the United States or used American-developed recorders and algorithms; Chinese-speaking homes and multi-carer settings where grandparents look after the child have been studied very little. {.take}

## Learning Two Languages at Once {#ch6}

::: strings
toc: Two languages at once
:::

Children learning two languages from the start say, on average, fewer words in either language alone than children learning only that one, but about as many when the two are added together; each language roughly follows its share of what the child hears. Mixing is not confusion, and studies so far have not found that learning two languages makes a child talk late. {.law}

In one home the parents speak Chinese and nursery is in English; in another the home language is Cantonese and outside it is Mandarin; in a third, grandma speaks a regional dialect, the parents Mandarin, and the picture books are in English. Such parents most often ask two questions: will this make my child talk late, or get confused? And should each adult "speak only one language"?

Start at the beginning. In 2010 Byers-Heinlein, Burns and Werker tested newborns a few days old: newborns who had heard only English preferred English; newborns whose mothers spoke two languages during pregnancy liked both languages equally, and could tell them apart. Bilingual children are not "lumping two languages together" even from birth. The milestones agree: a study published in the Journal of Child Language in 2025 used a phone app for parents to log milestones and compared 302 Polish bilingual children living abroad with 302 matched Polish monolingual children; it found no differences in the age of babbling, first word, tenth word, fiftieth word or first word combination (the evidence for the fiftieth word was weaker).

So why the impression that "bilingual children talk late"? Because adults usually count only one language. In 1993 Pearson, Fernández and Oller followed 25 children learning Spanish and English from infancy: in either language alone they often had fewer words than monolingual children; adding the two languages, there was no reason to say they were slower. Later Hoff and colleagues ran a larger study in South Florida: 47 bilingual and 56 monolingual children, all from highly educated families, tested three times between 22 and 30 months. The bilingual children's English vocabulary was lower than the monolinguals', a gap of about 21 percentile points; but their total vocabulary across both languages matched the monolinguals'. Within the bilingual group, the higher English's share at home, the larger the English vocabulary (correlations 0.52 to 0.71) and the smaller the Spanish vocabulary (−0.50 to −0.69): each language roughly follows its share of what the child hears.

There are three ways to count words, and that is where the differences lie. Counting only one language gives **single-language vocabulary**; adding all the words of both languages gives **total vocabulary**; if a child says both "gou" and dog, counting that as one concept gives **conceptual vocabulary**.

::: diagram dg-count keys=dg.count
cap: Figure 8. Three ways of counting the same bilingual child (Core, Hoff et al. 2013, means at 30 months). Bars to scale.
aria: Bar chart: at 30 months, monolingual children 542 English words; bilingual children 381 counting English only, 199 in the other language, 580 total and 463 conceptual
m: Monolingual
e: English only
o: Other language
t: Total
c: Conceptual
vm: 542
ve: 381
vo: 199
vt: 580
vc: 463
:::

In 2013 Core, Hoff and colleagues worked out all three counts side by side for the same children. At 30 months monolingual children averaged 542 English words; bilingual children had 381 counting English only, a total of 580, as many as the monolinguals and growing as fast; but their conceptual vocabulary was 463, lower than the total, and significantly below the monolinguals' by 30 months. So total vocabulary is comparable, while conceptual vocabulary lags somewhat at two and a half. The two languages each cover part of the same ground (knowing both "gou" and dog), so counting "one concept once" gives fewer. The model below lets you count for yourself, and then see the position on Chapter 4's English percentile chart.

::: lab ch6-model
model.title: One bilingual child's words, counted three ways
model.how: Pick one of Core and colleagues' group means as a starting point, or drag the age and fill in three numbers: English words said, words said in the other language, and how many concepts the child can say in both (knowing both "gou" and dog counts as one pair). The three percentiles below are all read off Chapter 4's chart for American English monolingual children. The dashed line in the bar chart is the Wordbank English median for this age.
ctl.pre: Use Core et al.'s means
opt.a22: 22 months
opt.a25: 25 months
opt.a30: 30 months
ctl.age: Age
ctl.e: English words
ctl.o: Other-language words
ctl.b: Concepts in both (pairs)
cv.aria: Bar chart: monolingual reference, English only, other language, total and conceptual vocabulary; a dashed line marks the Wordbank English median at this age
cv.mono: monolingual ref.
cv.eng: English only
cv.other: other language
cv.total: total
cv.concept: conceptual
read.pe: Percentile, English only
read.pt: Percentile, total
read.pc: Percentile, conceptual
read.tot: Total vocabulary
read.con: Conceptual vocabulary
say: At {a} months: counting English only, {e} words, {pe} on the monolingual chart; both languages together, {t} words, {pt}; by concepts, {c}, {pc}. Same child, different count, and the position moves a long way.
say.core: These are Core and colleagues' means at {a} months. The monolingual children in the same study sit at {pm} on this chart, so the two samples are roughly comparable.
:::

With Core and colleagues' means at 30 months, counting English only puts this "average bilingual child" near percentile {=ch6.pe} on the Wordbank English chart; both languages together, percentile {=ch6.pt}; by concepts, percentile {=ch6.pc}. The monolingual children in the same study sit at about percentile {=ch6.pm} on this chart, so the two samples are roughly comparable. The same child drops from "above the middle" to "below the middle" just because an adult counted only one language; and a bilingual child who happens to say little anyway can easily be misjudged as a late talker by counting one language. ASHA's guidance states that being multilingual is not in itself a communication disorder; assessing a bilingual child normally means looking at both languages. A small aside: if the words in each language were learned independently, out of 680 concepts the number of concepts "known in both" at 30 months would be about {=ch6.chance} pairs; the observed number is {=ch6.pairs}, close.

**Is mixing confusion?** Bilingual children often mix two languages within one sentence ("I want ping guo"), and so do adults (linguists call it **code-switching**). In 1995 Genesee, Nicoladis and Paradis observed 5 French–English bilingual children under two and a half, with their French-speaking fathers and English-speaking mothers separately: the children mixed, but clearly adjusted which language they used to the person they were with. Children mix mostly because they know a word in only one language, or hear it more often in the other; that is filling gaps with the resources at hand, not failing to tell the languages apart.

And when adults mix? The evidence is mixed. In 2013 Byers-Heinlein surveyed 181 bilingual families: the more the parents mixed, the slightly fewer words their children understood at 18 months (a correlational study, small effect); in another study all 24 bilingual families' parents mixed, and children's vocabulary was unrelated to switching between sentences and positively related to switching within sentences; another study of 90 children found that the frequency of mixing was "barely" a negative indicator. The evidence available does not support "adults must never mix".

**Should it be one parent, one language?** In 2007 the Belgian researcher De Houwer surveyed 1,899 bilingual families in Flanders: the children growing up there all spoke the majority language, but not all of them spoke the family's minority language; the most likely to succeed were families where both parents spoke the minority language at home, and "one parent, one language" was neither necessary nor sufficient. Follow-up work by Hoff and colleagues points the same way: beyond its share of input, whether a child hears the minority language from native speakers, and from how many different people, is also related to the child's skill in it (correlational studies). For Chinese-speaking families this means: if the home language is Chinese and school is in English, the biggest risk is not that the child "gets mixed up" but that English takes over quickly after school starts and Chinese falls behind. Two American studies tested Mandarin–English bilingual children. One, in 2011, compared children aged three to five with others aged six to eight: the older group had larger English vocabularies but not clearly larger Mandarin ones. The other, in 2014, followed 27 children for 16 months: their English improved, and their Mandarin showed no significant gains.

**Does being bilingual make children cleverer?** A group of studies in the early 2000s reported that bilinguals did better on tests that require suppressing distraction and switching tasks, the so-called "bilingual advantage". Later large-sample studies largely failed to reproduce it: in 2013 Paap and Greenberg found a significant difference on only one of 15 executive-function measures across three studies, and in the bilinguals' disfavour; a 2018 meta-analysis covering 152 adult studies found no advantage after correcting for publication bias; a 2020 meta-analysis for children (143 comparisons) found an average effect of g = 0.06, close to zero, with only task switching left after correction; and a 2019 US study of 4,524 children aged 9 to 10 found no advantage either. The benefit of learning two languages is knowing two languages, and that is plenty.

The model only counts and looks things up in a table; it does not simulate how a child learns. Core and colleagues' sample was Spanish–English families with high education in South Florida, and Spanish and English share many cognates while Chinese and English share almost none, so the proportions may not transfer. Placing "total vocabulary" on an English monolingual chart is itself an approximation. Parents often know the second language less well than the first, which biases their ticking. And this chapter has said almost nothing about bilingual development at school age, literacy or long-term maintenance of the home language. For why the home language shrinks once school starts, see [[how-a-home-language-gets-lost#ch3|Can You Forget Your Native Language?, chapter 3]]. {.take}

## Children Learning Chinese {#ch7}

::: strings
toc: Children learning Chinese
:::

Children learning Chinese follow the same road: understanding before speaking, slow then fast. The differences are in the details: tones have to be caught early by ear, verbs are not necessarily fewer than nouns in early vocabulary, and classifiers and characters take years. {.law}

Most of the classic research on child language was done with English-learning children. For a long time textbooks said "children always learn nouns first and verbs later", as though it were a universal law. In 1996 Tardif published a small study: she recorded the natural speech of 10 Mandarin-speaking 22-month-olds in Beijing, and by a strict definition of noun, 9 of the 10 children used more different verbs than nouns; by a loose definition nouns and verbs were about equal. At the time this was a counter-example: in Mandarin verbs often stand alone at the end of a sentence and subjects and objects can be dropped ("Eat!", "Want!"), and adults talking to children use verbs a lot. Later, in 2008, Tardif and colleagues compared the first ten words of 265 American English, 336 Mandarin and 369 Cantonese infants: in all three languages, words for people (mama, papa, grandma, big brother) were most common; beyond that, English-learning children had more common nouns and Chinese-learning children relatively more verbs. "Nouns first" is less absolute in Chinese.

::: diagram dg-tones keys=dg.tones
cap: Figure 9. The four tones of Mandarin (schematic, not to scale). The vertical axis is relative pitch on the five-level scale, 1 to 5.
aria: Schematic: four pitch contours, tone 1 high level 55, tone 2 rising 35, tone 3 falling then rising 214, tone 4 falling 51, with the example syllables mā, má, mǎ, mà below
t1: tone 1 · 55
t2: tone 2 · 35
t3: tone 3 · 214
t4: tone 4 · 51
e1: mā
e2: má
e3: mǎ
e4: mà
y: pitch
:::

**Tones.** In Mandarin, changing a syllable's tone changes its meaning. As Chapter 2 said, babies learning Chinese keep their ability to tell tones apart through the first year while babies from English homes lose some of it. Producing them is another matter: one study tested 13 three-year-old Mandarin speakers who already discriminated tones quite well (about nine in ten) but did not yet produce them like adults, with tone 3 (falling then rising) the hardest. This is one small study, and when a tone counts as "produced accurately" depends on the measure: in everyday talk adults mostly understand, while strict tone-by-tone judgement still finds a gap between three-year-olds and adults.

**Classifiers.** "Yi ge pingguo" (one apple), "yi zhi gou" (one dog), "yi ben shu" (one book), "yi tiao yu" (one fish): Chinese puts a classifier between a number and a noun, and which one depends partly on the shape and kind of thing. Research on classifier learning reports that children first and most often use the all-purpose "ge", and take many years to use specific classifiers accurately, understanding them before producing them. Like English-learning children with irregular past tenses, this is gradual exploration of a rule system, not error.

**Characters.** Learning to read is a separate question. The great majority of children learn to speak without being taught; reading and writing must be taught. Research finds that in learning to read Chinese, awareness of morphemes (the smallest meaningful units, such as the "huo" for fire in huoche, train, and huoshan, volcano) is more closely related to reading scores than it is in English, while fine-grained awareness of sounds is less closely related (a correlational comparison of second-graders in Beijing, Hong Kong, Korea and the US). China's Ministry of Education's 2012 Early Learning and Development Guidelines for Children Aged 3 to 6 split the language domain into "listening and expression" and "preparation for reading and writing", and say plainly that "making young children learn characters early through rote memorisation and intensive drilling does not suit their way of learning or their capacity". What the guidelines encourage is "often looking at books and telling stories together with young children".

**What is the same as in the other chapters.** Children learning Chinese also understand before they speak, and also speed up between eighteen months and two years (the two Mandarin curves in Chapter 4 have the same shape as the English one); for statistical learning, reliance on live people and conversational turns, nothing so far shows a difference for children learning Chinese, but there have been few direct tests. One point deserves notice: Chapter 1's counting learner would struggle more with Chinese, because the same syllable (bu, zi, yi) turns up in many words, so within-word transitional probabilities are far below 1 and the dips are less clear; children learning Chinese may lean more on tone, rhythm and words they already know, though that is still a guess. Grandparents caring for children, and regional dialects alongside Mandarin (a kind of bilingualism in the broad sense), are common in China, and have been studied systematically even less.

This chapter's evidence is the thinnest: Tardif's 1996 study had only 10 children; the tone-production study, just over a dozen; and for classifier research this essay did not open the original papers and quotes only review-level descriptions. The two Mandarin norms differ more than twofold, which shows that "how many words does a Chinese-speaking two-year-old say" does not yet have a reliable national answer. For whether Chinese number words are easier to learn, see [[how-children-learn-to-count#ch6|How Do Children Learn to Count?, chapter 6]]. For how children learn to read Chinese characters, see [[how-children-learn-to-read#ch6|How Do Children Learn to Read?, chapter 6]]. {.take}

## When Does the Window Close? {#ch8}

::: strings
toc: When the window closes
:::

The ability to learn a language does not shut at a certain age; it gets harder bit by bit; age affects accent earlier than grammar, and vocabulary can still be learned very well in adulthood. There is no evidence for "if they don't learn it before three it's too late"; there is evidence that "the earlier the exposure, the easier it is to sound like a native speaker". {.law}

Parents often hear about "language sensitive periods" and "critical periods", as though past a certain age a second language can never be learned well. What does the evidence say?

In 1989 Johnson and Newport tested 46 Korean and Chinese immigrants to the United States who had arrived between the ages of 3 and 39 and had lived there 3 to 26 years. Scores on an English grammar test fell in a straight line with age of arrival up to puberty: the later they came, the lower the score; those who arrived after puberty all scored low, varied widely among themselves, and their exact age of arrival no longer mattered. Research on accent showed the effect of age even earlier: in 1995 Flege, Munro and MacKay had listeners rate the English accents of 240 Italian immigrants who had lived in Canada for 32 years on average; age of starting to learn English alone explained 59% of the differences in accent ratings, and even some who started between three or four and their early teens were heard as having an accent.

::: diagram dg-window keys=dg.window
cap: Figure 10. Three versions of the "window" against the data (schematic, not to scale). Top: the door slams at one age. Middle: things get gradually harder from very early. Bottom: the shape of Hartshorne and colleagues' 2018 model, learning ability holding until about seventeen or eighteen and then declining; reaching native level requires starting before about 10 to 12.
aria: Schematic: three curves, the first dropping to the bottom at one age, the second falling slowly from early childhood, the third flat until about seventeen or eighteen and then falling, with a note that native-like level requires starting before about 10 to 12
a: Door slams (no evidence)
b: Smoothly harder (accent, most data)
c: Flat to ~17, then down (2018; disputed)
x: age at start
n: To sound native: start before ~10–12
:::

In 2018 Hartshorne, Tenenbaum and Pinker put a short English grammar quiz online; 669,498 people took it, including native speakers and people who started learning English at every age. Using a computational model to separate "current age", "age at start" and "years of learning", they concluded that the ability to learn grammar holds nearly steady until about 17.4 years and then declines steadily; but reaching native level requires starting before about 10 to 12, because getting there takes many years. It is the largest study so far, but it is a single cross-section plus model inference, and it is disputed: in 2021 van der Slik and colleagues reanalysed the same data group by group and found that for native speakers, people raised with two languages and early immigrants a smooth decline fitted better than "flat, then down"; only classroom learners and later immigrants showed an inflection, at 18.6 and 19.0, which they argue looks more like the effect of leaving school. In 2024 Hartshorne published a rebuttal saying that the reanalysis contained mistakes and that the original conclusion stands once they are corrected.

Another kind of data answers directly "what is left of a language heard early and then not heard again". Korean children adopted into French families at 3 to 8 years old showed, as adults, no behavioural or brain-imaging trace of Korean (Pallier et al. 2003). But another study had 29 Korean adoptees raised in the Netherlands relearn Korean consonants, and they learned faster than controls, even those adopted at 3 to 5 months (Choi, Cutler and Broersma 2017). Early language experience may not be "remembered", but leaves a trace that makes relearning easier. For parents hoping their child keeps the home language, that is mildly good news.

So: first, there is no evidence that three (or six) is an age at which the door shuts; second, the earlier one starts, the more likely native-level accent and grammar become, but that is different from "too late means can't learn": adults learning a foreign language can do very well in vocabulary and reading; third, for bilingual families the more practical "window" is the few years after school entry, when the majority language takes over and the home language is used less, as Chapter 6 said. For critical and sensitive periods at the level of the brain, see [[how-a-young-brain-grows#ch4|How Does a Young Brain Grow?, chapter 4]]; this essay covers only the evidence on language.

The evidence in this chapter is all correlational: people who arrived early and late differ in schooling, identity and time spent using English; the adoptee samples are small; the participants in large online tests chose themselves. The shape of the "window" is still argued over, and the argument is about "when it starts to get harder"; nobody is arguing for a sudden door slam. For the age at which a first language is easiest to lose, and whether adults forget too, see [[how-a-home-language-gets-lost#ch4|Can You Forget Your Native Language?, chapter 4]]. For the claim that the first years settle everything, applied to feelings instead of language, see [[how-attachment-works#ch7|Attachment in Children, chapter 7]]. For whether a second language has a critical period, see [[why-learning-a-language-is-hard#ch4|How Long Does It Take to Learn a Language, and Why Is It Hard for Adults?, chapter 4]]. {.take}

## Which Claims Held Up {#ch9}

::: strings
toc: Which claims held up
:::

Many famous findings in child language research have been re-tested with large samples, many labs or meta-analyses: some held, some shrank or acquired conditions, and some did not replicate. Whether a finding is useful depends on its size, not just on whether it exists. {.law}

How research is re-tested and why many effects shrink is discussed in its own right in [[why-we-choose-badly#ch7|Chapter 7 of "Why We Choose Badly, Predictably"]]; this chapter only lists this field's ledger.

::: diagram dg-ledger keys=dg.ledger
cap: Figure 11. The findings in this essay and their status after re-testing (literature as of December 2026). The grounds for each placement are in the text.
aria: Three-column table: held up, perceptual narrowing, preference for infant-directed speech, bilingual total vocabulary, baby videos do not teach words; shrank or conditional, statistical segmentation, the 30-million-word gap, effect of shared reading; did not replicate, bilingual executive-function advantage
h1: Held up
a1: Perceptual narrowing (direction)
a2: Babies prefer parentese (halved)
a3: Bilinguals' total vocab not lower
a4: Baby videos do not teach words
h2: Shrank or conditional
b1: Statistical segmentation
b2: The 30-million-word gap
b3: Effect of shared reading
b4: Word count at two predicting one child
h3: Did not replicate
c1: Bilinguals' stronger executive function
c2: Late talkers are cleverer (never shown)
f: Famous isn't true; true isn't big
:::

**Held up.** The direction of perceptual narrowing, babies' preference for parentese (d = 0.35, halved) and bilingual children's undiminished total vocabulary were covered in earlier chapters; the first two have been replicated in many samples, while the samples behind bilingual total vocabulary are still small. **Baby videos do not teach words**: in 2010 DeLoache and colleagues had 12- to 18-month-olds watch a best-selling baby vocabulary DVD at home several times a week for four weeks; the children who watched learned no more words than those who did not; the group that learned most did not watch the video but had parents teach the same words during everyday activities. Parents who liked the DVD also overestimated how many words their child had learned. An earlier telephone survey of 1,008 families (2007) found that each extra hour a day of baby videos for 8- to 16-month-olds went with CDI scores about 17 points lower, but that was correlational, and a later reanalysis challenged it. Video chat is another matter: in a 2014 study, 24- to 30-month-olds learned new verbs from a person over video chat but not from a recording with the same content that could not respond. The difference is not the screen but whether there is a responsive person on the other side, consistent with the "live person" experiment in Chapter 2.

**Shrank or conditional.** Statistical segmentation (Chapter 1) and the 30-million-word gap (Chapter 5) were covered above. **Shared reading**: a 2008 meta-analysis of just 16 studies reported that dialogic reading (the adult asks questions while reading, waits for the child's answer and expands on what the child says) raised children's expressive vocabulary by about 0.59 standard deviations; a larger 2019 meta-analysis (54 studies, 5,569 children) found an overall effect of shared reading on language of g = 0.19, only 0.03 against control groups doing other activities, and 0.05 to 0.14 after correcting for publication bias; a 2020 meta-analysis of randomised trials only (19 trials, 2,594 children aged 1 to 6) reported that training parents in shared reading raised children's expressive language by 0.41 standard deviations, with low-dose programmes having almost no effect. Shared reading helps, but less than early studies said, and it needs to be done enough and with back-and-forth. Word count at two predicting one child (Chapter 4): it improves the estimate of risk, but predicts an individual with large error.

**Did not replicate.** Bilingualism bringing stronger executive function (Chapter 6): close to zero in large samples and in meta-analyses after correction. "Late talkers are cleverer" was never supported by systematic evidence, so there is nothing to replicate.

How big are 0.59, 0.41, 0.19 and 0.35? [[discipline-that-works#ch5|Chapter 5 of the discipline essay in this series]] covers how to read an "effect size" in its own right; here is a three-sentence recap: an effect size d is how many standard deviations apart two group means are; draw the two groups of children as two bell curves, and the smaller d is, the more they overlap; at d = 0.2, picking one child at random from each group, the chance that "the one from the intervention group is higher" is only a little better than a coin toss. The model below draws it with numbers from this essay.

::: lab ch9-model
model.title: How big is an effect, really?
model.how: Pick an effect from this essay, or drag d yourself. The cyan curve is the control group (or boys), the gold curve the intervention group (or girls). Three readouts: what share of the gold group is above the cyan group's mean; picking one from each at random, the chance the gold one is higher; and the area the two curves share.
ctl.pre: Effects in this essay
opt.sex: girls vs boys (vocab)
opt.ids: prefer parentese
opt.coach: parent coaching (words)
opt.dowdall: reading training (RCTs)
opt.noble: shared reading (all)
opt.nobleActive: reading vs other activity
opt.bil: bilingual exec. function
ctl.d: Effect size d
cv.aria: Two bell curves: cyan is the control group, gold is shifted right by d standard deviations
cv.a: control
cv.b: intervention
read.u3: Gold above cyan's mean
read.ps: One of each: gold higher
read.ovl: Overlap
say: d = {d}: {u} of the gold group is above the cyan group's mean; picking one of each, the chance the gold one is higher is {s}; the two curves overlap {o}. In other words, in 100 such comparisons the gold one is higher about {k} times.
:::

Drawn out, the vocabulary difference between girls and boys (d = {=ch9.sex}) gives two curves overlapping {=ch9.sexo}; pick a girl and a boy at random, and the chance the girl has more words is only {=ch9.sexp}. The overall effect of shared reading ({=ch9.noble}) is smaller still: pick one child from each group, and the chance the reading child is higher is {=ch9.noblep}. The parent-coaching randomised trial ({=ch9.coach}) has the largest effect: {=ch9.coachp}. These are all group averages, and what they mean for any one child needs a large discount.

The ledger covers only findings in this essay, and the placements are the author's judgement from the meta-analyses and large studies read, not a vote of the field's consensus. Many findings (the long-term role of conversational turns, for example) are still gathering evidence, and it is too early to put them in any column. {.take}

## Where Is the Frontier? {#ch10}

::: strings
toc: The frontier
:::

The frontier question has become "how much data, and what kind, is enough to learn a language": researchers have started putting cameras on children's heads and recording whole days of sound, then using machine-learning models to test what can be learned from only the data one child meets. {.law}

Each item below gives its date and source, in three groups: established findings, methods or results that have been demonstrated, and one side's claims or matters still in dispute.

::: diagram dg-scale keys=dg.scale
cap: Figure 12. Words a child hears and language-model training data compared on a log scale (orders of magnitude, from Frank's 2023 estimate and the BabyLM data cap). Each step is tenfold.
aria: Log-scale bar chart: a child hears about 60 million words by age 5, the BabyLM challenge caps data at 100 million words, large language models train on about a trillion words
k: Child by age 5 (upper estimate)
b: BabyLM challenge cap
l: Large language model
vk: ~6×10⁷ words
vb: 10⁸ words
vl: ~10¹² words
f: About {=dg.scale.oom} orders of magnitude apart
:::

### Established {#h.est .sub3}

- **Large parent-report databases have taken shape.** As of December 2026 Wordbank holds CDI forms from more than a hundred thousand children in 50 languages (Chapter 4); one conclusion of the 2021 book Frank and colleagues wrote from it (MIT Press) is that across languages the shape of vocabulary growth and the size of individual differences are strikingly consistent, while which words come first varies with language and culture. {#e1}
- **Day-long recordings have changed how "input" is measured.** Bergelson and colleagues' December 2023 analysis of day-long recordings of 1,001 children in 12 countries (Proceedings of the National Academy of Sciences vol. 120, no. 52; Chapter 5) widened the "30-million-word gap" question from 42 families in one city to many kinds of society worldwide. {#e2}

### Demonstrated {#h.demo .sub3}

- **Training a model on one child's experience.** On 1 February 2024 Vong, Wang, Orhan and Lake published in Science (vol. 383): a neural network that links images with the words heard was trained on 61 hours of head-camera video from one child between 6 and 25 months (about 1% of his waking hours); on a "pick one of four pictures" test it was right 61.6% of the time, close to a model trained on vast web data (66.7%). This shows that some word–object mappings can be learned from child-scale data by generic associative learning; it does not show that children learn that way. {#d1}
- **A language-model challenge at child scale.** The BabyLM challenge (since 2023) limits training data to 100 million words (with a separate 10-million-word track), roughly what a child hears by their early teens; the summary report of the first challenge (2023) says the best models beat models trained on trillions of words on some grammar tests, and that curriculum training imitating children's "easy first" order had little effect. {#d2}
- **Larger child's-eye datasets.** The BabyView dataset (preprint posted June 2024) gathers 868 hours of head-camera video from children aged 6 months to 3 years, for researchers testing "what can be learned from what a child sees". {#d3}

### Claims and disputes {#h.claim .sub3}

- **How big the data gap is.** Frank estimated in Trends in Cognitive Sciences in 2023 that a child hears at most about a million words a month, about 60 million by age 5, while large language models train on a thousand to a hundred thousand times that (the article gives both "three to five" and "four to five orders of magnitude"). It is an upper estimate; children also have vision, action and social interaction, and "less data" does not mean less information. {#c1}
- **The shape of the learning window.** Whether the ability to learn grammar holds until about 17 and then declines (Hartshorne and colleagues, 2018) or declines smoothly from childhood (van der Slik and colleagues, reanalysing the same data in 2021) is still argued (Chapter 8). {#c2}
- **What "talk more" programmes really do.** Programmes in some American cities that "record low-income families, give feedback and encourage more talk" have reported improvements in parents' behaviour, but published evaluations differ in design and have limited samples; this essay did not open their effect data and draws no conclusion. {#c3}

## What This Means at Home {#ch11}

::: strings
toc: What this means at home
:::

What the research supports is mainly one plain thing: talk with your child back and forth, follow their attention and wait for their reply; many other choices are ones the research does not settle, and are left to the family's circumstances and values. {.law}

What follows is not a checklist but some common choices, each with how far the evidence goes and what it costs. Averages describe groups; a particular child may be different.

{.qs}
- **Talk more to the child, or talk with them?** The most consistent evidence is that speech addressed to the child, especially conversational turns that wait for the child's response, is most closely linked to the child's language, and a small randomised trial supports a causal part in that (Chapter 5). No special materials are needed: at meals, bath time and on outings, talk about what is happening, pick up on the child's pointing, looking and sounds, and use a slightly slower, more lilting voice. The cost is time and energy; on days when adults are too tired it won't happen, and that's fine: the research shows large differences within groups and no threshold of "so many words a day". {#q1}
- **Is shared reading worth it?** Yes, but it is not magic. The average effect of shared reading is smaller than first reported (Chapter 9); reading a lot, and with back-and-forth (asking "what's this?", "what happened next?", waiting for the child, then building on what they say) works better. If a child won't sit still for books, talking while playing is also "input". {#q2}
- **Two languages at home: how to arrange it?** Studies so far have not found that bilingualism makes a child talk late or get confused (Chapter 6). In correlational studies, children tend to do better in a home language they hear from people who speak it well and naturally, and from more people; "one parent, one language" can work but is not required, and there is no reliable evidence that parents mixing languages does harm. The real cost comes later: after the child starts school the majority language takes over quickly, and keeping the home language needs steady effort (speaking it at home, playmates who speak it, books and stories). Whether to keep it, and how far, is the family's own choice. {#q3}
- **Screens and "educational videos".** Baby videos do not teach words; video chat with a responsive person is another matter (Chapter 9). In 2016 the American Academy of Pediatrics advised avoiding digital media under 18 months except video chat, and for ages 2 to 5 no more than about an hour a day of high-quality programmes, ideally watched together; the World Health Organization's 2019 guidelines do not recommend screen time for children under 2, and advise no more than an hour a day at ages 2 to 4. Whether to use screens, and how much, depends on the family's situation; for learning to talk, they cannot replace time spent talking with people. {#q4}
- **When to ask a professional?** Guidelines give signals that "it's worth a conversation", not diagnoses: by the CDC's 2022 milestones, not trying to say a few words besides "mama" and "dada" by 18 months, not putting two words together by 24 months, not saying around 50 words by 30 months; the same materials list losing skills the child once had as something to raise at any age. Then it's worth talking to a paediatrician, a child-health doctor or a speech-language therapist, who can judge whether a further assessment is needed. For bilingual children, look at both languages together. If you ask and all is well, the cost is one appointment; if you wait and see, the cost may be missing earlier help (Chapter 4). {#q4b}
- **A few sayings worth dropping.** "If they don't learn a foreign language before three it's too late" (Chapter 8 found no evidence); "boys talking late is normal, leave it" (boys are slightly later on average, but the difference is small and does not explain a clear delay); "mixing languages causes confusion"; and comparing your child with other people's (Chapter 4: a tenfold difference between children of the same age is common). {#q5}

In one sentence: a child learns to talk with a brain that is good at finding patterns in what it hears and a person willing to go back and forth with them; most of what adults can do happens in everyday conversation, and many of the remaining differences are not caused by parents, nor theirs alone to answer for. {#sum .sum}

::: footer
**Sources.** J. Saffran, R. Aslin, E. Newport, Statistical Learning by 8-Month-Old Infants, Science 274, 1996. K. Graf Estes et al., Psychological Science 18(3), 2007. S. Black, C. Bergmann, Quantifying Infants' Statistical Word Segmentation: A Meta-Analysis, CogSci 2017. J. Werker, R. Tees, Infant Behavior and Development 7, 1984 (reprinted 2002, 25:121). P. Kuhl et al., Developmental Science 9(2), 2006. P. Kuhl, F.-M. Tsao, H.-M. Liu, PNAS 100(15), 2003. K. Mattock, D. Burnham, Infancy 10(3), 2006. ManyBabies Consortium, AMPPS 3(1), 2020. B. McMurray, Defusing the Childhood Vocabulary Explosion, Science 317, 2007. M. Ganger, M. Brent, Developmental Psychology 40(4), 2004. E. Bergelson, D. Swingley, PNAS 109(9), 2012. M. Frank, M. Braginsky, D. Yurovsky, V. Marchman, Variability and Consistency in Early Language Learning: The Wordbank Project, MIT Press, 2021; Wordbank data page (CC BY 4.0, downloaded 10 December 2026). L. Fenson et al., Monographs of the SRCD 59(5), 1994. M. Eriksson et al., BJDP 30(2), 2012. ASHA Practice Portal: Late Language Emergence; Bilingual Service Delivery. L. Rescorla, DDRR 17(2), 2011. P. Dale et al., JSLHR 46(3), 2003; Nature Neuroscience 1, 1998. E. Fisher, JSLHR 60, 2017. J. Zubler et al., Pediatrics 149(3), 2022.

B. Hart, T. Risley, Meaningful Differences, 1995; The Early Catastrophe, American Educator 27(1), 2003. D. Sperry, L. Sperry, P. Miller, Child Development 90(4), 2019. R. Golinkoff et al., Child Development 90(3), 2019. K. Dailey, E. Bergelson, Developmental Science, 2022. A. Weisleder, A. Fernald, Talking to Children Matters, Psychological Science 24(11), 2013. J. Gilkerson et al., AJSLP 26(2), 2017; Pediatrics 142(4), 2018. R. Romeo et al., Psychological Science 29(5), 2018. N. Ferjan Ramírez, S. Lytle, P. Kuhl, PNAS 117(7), 2020. E. Bergelson et al., PNAS 120(52), 2023. B. Z. Pearson, S. Fernández, D. K. Oller, Language Learning 43(1), 1993. E. Hoff et al., Journal of Child Language 39(1), 2012. C. Core et al., JSLHR 56(5), 2013. K. Byers-Heinlein, T. Burns, J. Werker, Psychological Science 21(3), 2010; K. Byers-Heinlein, BLC 16(1), 2013. K. Muszyńska et al., Journal of Child Language 53(2), 2026 (online 2025). F. Genesee, E. Nicoladis, J. Paradis, Journal of Child Language 22, 1995. A. Bail, G. Morini, R. Newman, Journal of Child Language 42, 2015. S. Place, E. Hoff, Child Development 82(6), 2011; BLC 19(5), 2016. A. De Houwer, Applied Psycholinguistics 28, 2007. K. Paap, Z. Greenberg, Cognitive Psychology 66(2), 2013. M. Lehtonen et al., Psychological Bulletin 144(4), 2018. I. Gunnerud et al., Psychological Bulletin 146(12), 2020. A. Dick et al., Nature Human Behaviour 3, 2019.

T. Tardif, Developmental Psychology 32(3), 1996; T. Tardif et al., Developmental Psychology 44(4), 2008. M. Hao et al., Behavior Research Methods 40(3), 2008. P. Wong, R. Schwartz, J. Jenkins, JSLHR 48(5), 2005. C. McBride-Chang et al., JECP 92(2), 2005. Ministry of Education of China, Early Learning and Development Guidelines for Children Aged 3 to 6, 2012. J. Johnson, E. Newport, Cognitive Psychology 21, 1989. J. Flege, M. Munro, I. MacKay, JASA 97(5), 1995. J. Hartshorne, J. Tenenbaum, S. Pinker, Cognition 177, 2018. F. van der Slik et al., Language Learning 72(1), 2022. C. Pallier et al., Cerebral Cortex 13(2), 2003. J. Choi, A. Cutler, M. Broersma, PNAS 114(28), 2017. J. DeLoache et al., Psychological Science 21(11), 2010. F. Zimmerman, D. Christakis, A. Meltzoff, Journal of Pediatrics 151(4), 2007. S. Roseberry, K. Hirsh-Pasek, R. Golinkoff, Child Development 85(3), 2014. S.-E. Mol et al., Early Education and Development 19(1), 2008. C. Noble et al., Educational Research Review 28, 2019. N. Dowdall et al., Child Development 91(2), 2020. W. K. Vong et al., Science 383, 2024. M. Frank, Trends in Cognitive Sciences 27(11), 2023. BabyLM challenge summary (arXiv 2504.08165, 2025). B. Long et al., BabyView (arXiv 2406.10447, 2024). American Academy of Pediatrics, Media and Young Minds, Pediatrics 138(5), 2016. World Health Organization, Guidelines on physical activity, sedentary behaviour and sleep for children under 5 years of age, 2019.

**Models.** Chapter 1: a stream of four to six three-syllable made-up words, the same word never twice in a row; the learner estimates transitional probabilities from the syllable pairs heard and cuts at the dips; the curve averages 120 streams with fixed seeds. Chapter 3: 680 words accumulating exposure in parallel, with difficulty bell-shaped (mean and standard deviation fitted by least squares to the Wordbank median curve), uniform or exponential (all three with the same onset and midpoint). Chapter 4: three public Wordbank datasets (American English, Beijing Mandarin, Taiwanese Mandarin, 16–30 months), each percentile fitted by quantile regression with a logistic growth curve (re-computable with tools/wordbank-norms.cjs in the page folder). Chapter 5: standardised regression coefficients solved exactly from Weisleder and Fernald's three correlations; the scatter is a fixed-seed draw; the third factor is assumed equally correlated with both sides. Chapter 6: three ways of counting plus Chapter 4's lookup, with Core and colleagues' means as presets. Chapter 9: two normal distributions with equal variance, Φ(d), Φ(d/√2), 2Φ(−d/2). Apart from numbers with a cited source, parameters were chosen for the model. This essay was written by Claude (Anthropic's AI); sources were opened and checked by the author and by helper AI sessions (December 2026); a separate AI reviewer read and revised the whole text from its own knowledge (10 December 2026), without re-opening the sources.
:::
