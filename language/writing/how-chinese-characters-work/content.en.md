---
lang: en
title: How Chinese Characters Are Built and Read · A Hands-on Essay
desc: Chinese characters are not pictures, and they are not an "ideographic" script that writes ideas directly: each character writes one syllable, usually one morpheme, and most characters pair a meaning component with a sound component. Starting from the three kinds of writing in the world, this essay covers the six categories and their flaws, how well the sound component still works, what radicals do, the change from oracle bones to standard script, the simplification of the 1950s and 60s, how a few thousand characters cover a book, how many bits a character carries, how pinyin input guesses characters and how Unicode numbers them, with six hands-on models, ending with a check of popular claims and a method for reading a character you have never seen.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.chars: {v} characters
u.bits: {v} bits
u.count: {v}
:::

# How Chinese Characters Are Built and Read {#hero}

::: strings
kicker: Language · Writing · A long essay you can play with
:::

Several thousand different little squares.<br>How do people remember them, recognise them and type them? {.sub}

A Chinese child who finishes primary school knows about three thousand characters by sight and can write about two thousand five hundred of them. Three thousand unrelated shapes sounds like a feat of rote memory. In fact most characters are not isolated shapes at all: they are put together, by rule, from a few hundred common parts, and the most common recipe is one part for meaning and one part for sound. **Chinese characters write a language. They are not pictures, and they are not "ideas" floating free of speech. Both the difficulty and the cleverness of the system come from this: each character stands for one syllable and one unit of meaning, and the clue to its sound is still there, but three thousand years of sound change have worn it down.** The essay has eleven chapters. Chapters 1 and 2 ask what kind of writing system Chinese is and how scholars have classified characters. Chapters 3 and 4 take the commonest kind of character apart, to see how good the sound clue still is and what the radical does. Chapters 5 and 6 follow the shapes from oracle bones to standard script and through the simplification of the 1950s and 60s. Chapters 7 and 8 count characters in one book, to see how a few thousand characters cover a text and how much information one character carries. Chapter 9 is about pinyin input and Unicode, chapter 10 checks the popular claims and looks at the frontier, and chapter 11 shows how to read a character you have never seen. {.lead}

This essay was written by an AI, from the model's own knowledge and without a fresh literature search; where it was unsure it says less, or nothing, and the main sources are listed at the end. The numbers on the page come from two places: readings, stroke counts, radicals and simplified–traditional pairs are taken from the Unicode Consortium's Unihan database (the 18.0 data files), and character frequencies are counted by the page's own code in Lu Xun's *Call to Arms*. Each model is a toy: a novel of the 1920s is not modern Chinese, and a dozen hand-picked families of characters are not all characters, so the last paragraph of each chapter says what the model leaves out. You need no linguistics to read this. Zipf's law of word frequencies, the redundancy of language and information entropy are explained on other pages and only linked here. How children learn to talk is the subject of [[how-children-learn-to-talk#ch1|How Children Learn to Talk]]; this essay is about the writing. {.note}

## Not pictures, not "ideographs": three kinds of writing {#ch1}

::: strings
toc: Three kinds of writing
:::

Writing systems can be sorted by the unit of language each sign records. Letters record phonemes, a syllabary records syllables, and a Chinese character records one syllable which is usually also one morpheme, the smallest unit of meaning. Characters write the Chinese language; they do not write meanings directly. {.law}

Start with two claims that are widely repeated. The first is that Chinese is "pictographic", as though each character were a tiny drawing. A group of characters did begin as drawings: &#x65E5; sun, &#x6708; moon, &#x5C71; mountain, &#x6C34; water, &#x4EBA; person, &#x9A6C; horse, &#x9C7C; fish. Yet even these no longer look like their objects in today's standard script. Someone who has never been taught would not see in &#x9A6C; a horse standing side-on with a mane and four legs, nor fins and a tail in &#x9C7C;. More to the point, pictographs are a small minority. From the oracle bones of more than three thousand years ago onwards, Chinese writing borrowed signs for their sound and combined parts; by the time of the *Shuowen Jiezi* dictionary in the Eastern Han, about eight in ten characters were "half meaning, half sound" compounds (chapter 3).

The second claim is subtler: that Chinese is "ideographic", that characters express meanings directly without passing through the sounds of the language, which is why speakers of different dialects, or even Japanese and Koreans, can supposedly "read" them. The American sinologist John DeFrancis devoted a chapter of *The Chinese Language: Fact and Fantasy* (1984) to what he called "the ideographic myth". His argument is simple. Any writing that can record a language in full must correspond to the words or morphemes of that language, not to meanings. &#x6211; and &#x543E; both mean "I" and are two different characters. Conversely, the &#x884C; of &#x94F6;&#x884C; *háng* "bank" and the &#x884C; of &#x884C;&#x8D70; *xíng* "walk" are two morphemes, different in sound and meaning, that happen to share one shape; only the word around it tells the reader which to say and what it means. Characters follow the morphemes of the language, not "ideas". A sign that truly expressed only a meaning, independent of any language, would allow endless ways of writing the same sentence, and a reader would have no way of knowing which sentence to say aloud.

Then why can speakers of different dialects read the same newspaper? Because people in Guangzhou and in Beijing are reading the same written language, the written form of standard Chinese, each aloud in their own accent. Write colloquial Cantonese words down, as in &#x4F62;&#x54CB;&#x55BA;&#x5EA6; "they are here", and a northerner who does not speak Cantonese cannot read it. A Japanese reader understands part of a Chinese text because Japanese borrowed a great many Chinese words along with their characters: the common ground is shared vocabulary, not the shapes themselves. Arabic numerals make a good comparison. "3" is read *sān* in Chinese and *three* in English, and everyone "understands" it, because it writes a number word that each language says in its own way. Chinese linguists often call characters a "morpheme script", and DeFrancis used the word **morphosyllabic**; both say the same thing: one character equals one syllable plus one morpheme.

::: diagram dg-types keys=dg.types
cap: Figure 1. Three kinds of writing record different units. English *cat* uses three letters for three phonemes; Japanese *neko* "cat" uses two kana for two syllables; the Chinese character for "cat" is one sign for one syllable, *māo*, and one morpheme. Schematic.
aria: Schematic: three rows for alphabetic writing, a syllabary and morphosyllabic writing, each using the word for "cat" to show the unit one sign records
h1: Letters: one sign ≈ one phoneme
h2: Syllabary: one sign = one syllable
h3: Morphosyllabic: syllable + morpheme
n1: 26 letters
n2: about 46 basic kana
n3: about 3,500 in common use
u1: phonemes
u2: syllables
u3: syllable + morpheme
:::

Writing seems to have been invented independently only a few times: cuneiform in Mesopotamia (around 3200 BCE), Egyptian hieroglyphs (at about the same time; whether independently is debated), Chinese (the oldest surviving mature system is the Shang oracle-bone script from about 1250 BCE), and in Mesoamerica, among them Maya. These early systems share one feature: none of them simply "draws meanings". All mix signs for morphemes with signs for sounds. The key move is the rebus principle: draw a bee to write the word *be*. Once signs can be borrowed for their sound, writing can record any sentence at all, including the grammatical words and abstractions that cannot be drawn. Of these original scripts, Chinese is the only one still in use as the same system. (The Latin alphabet can be traced back through the Phoenician alphabet to Egyptian hieroglyphs, but it is an entirely different, alphabetic system.)

Alphabets, syllabaries and morpheme scripts strike different balances between how many signs there are and how long the written text is. English has 26 letters and needs several of them for a word. Japanese kana have about 46 basic signs, one per syllable. A Chinese character is one syllable and one morpheme, which makes the text shortest, at the price of thousands of signs. Mandarin has only about four hundred syllables if tone is ignored, and only some twelve or thirteen hundred with tones, while the language has many thousands of common morphemes, so homophones are everywhere. The linguist Yuen Ren Chao wrote a joke text, *The Lion-Eating Poet in the Stone Den*, using nothing but the syllable *shi* in its various tones: &#x77F3;&#x5BA4;&#x8BD7;&#x58EB;&#x65BD;&#x6C0F;&#xFF0C;&#x55DC;&#x72EE;&#xFF0C;&#x8A93;&#x98DF;&#x5341;&#x72EE; "In a stone den was a poet called Shi, who was a lion addict and had resolved to eat ten lions." On paper it is readable; read aloud, nobody can follow it. That is exactly what the characters are doing: on paper they keep apart morphemes that sound the same in speech.

The smallest unit linking sound and writing is the [[phonemes#step1|phoneme]]. Alphabets correspond, roughly, at that level; Chinese characters skip the phoneme and stop at the syllable and the morpheme. So a learner cannot "sound out" a character as one sounds out a word from its letters, but every character learned is also a unit of meaning learned.

Real scripts are seldom pure types. English spelling carries meaning too: the *g* in *sign* is silent and the *g* in *signature* is not, and the spelling keeps them visibly one root. Japanese mixes characters and kana. Chinese characters also have purely phonetic uses, as in the transliterations &#x6C99;&#x53D1; *shāfā* "sofa" and &#x5DE7;&#x514B;&#x529B; *qiǎokèlì* "chocolate". The classification here is by what a system mainly relies on, not a claim that a script uses one method only. {.take}

## The six categories: Xu Shen's six names and their flaws {#ch2}

::: strings
toc: Six categories and three
:::

In the *Shuowen Jiezi*, Xu Shen of the Eastern Han sorted characters into "six writings": pictographs, indicatives, compound ideographs, phono-semantic compounds, "transfer" characters and loans. The first four describe how characters were made; the last two are more about how characters were used. Modern scholars mostly use "three categories" instead: semantographs, loans and phono-semantic compounds. {.law}

Xu Shen was a classical scholar of the Eastern Han. The *Shuowen Jiezi* was finished around 100 CE and presented to the court by his son in 121. By the usual count it has a little over nine thousand head characters (9,353 is the figure normally quoted) plus about a thousand variant forms, arranged under 540 section headers. For each character it gives the shape, the meaning and the reasoning behind its construction. It was the first dictionary to analyse the structure of characters systematically, and the next two thousand years of Chinese philology largely patched and extended it. What Xu Shen saw was mainly small seal script, standardised after the Qin unification, plus some Warring States forms; the Shang oracle bones were not recognised until around 1899, and he never saw one.

The term "six writings" is older than Xu Shen and appears in the *Rites of Zhou* without explanation. In the postface to the *Shuowen*, Xu Shen defined each one and gave two example characters:

{.qs}
- **Indicatives**: "seen and recognised, examined and understood", for example &#x4E0A; *above* and &#x4E0B; *below*: a mark placed over or under a line. {#q1}
- **Pictographs**: "drawing the thing, following its outline", for example &#x65E5; *sun* and &#x6708; *moon*. {#q2}
- **Phono-semantic compounds**: "a category for the matter, a comparison for the sound", for example &#x6C5F; and &#x6CB3;, two words for *river*: &#x6C35; says "water", and &#x5DE5; and &#x53EF; suggest the sound. {#q3}
- **Compound ideographs**: "combining categories to show the intent", for example &#x6B66; *martial* (&#x6B62; + &#x6208;, "stop" + "dagger-axe") and &#x4FE1; *trust* (&#x4EBA; + &#x8A00;, "person" + "word"). {#q4}
- **Transfer characters**: "one category with one head, sharing meaning", for example &#x8003; and &#x8001;, both connected with old age. {#q5}
- **Loans**: "no character of its own; it relies on sound to carry the matter", for example &#x4EE4; and &#x957F;. {#q6}

::: diagram dg-liushu keys=dg.liushu
cap: Figure 2. Xu Shen's six categories, each with the two examples he gave himself; on the right, the "three categories" used today. Nobody agrees what transfer characters are, so they are not assigned. Schematic.
aria: Schematic: a column of six boxes naming the six categories with example characters; on the right three boxes, semantographs, phono-semantic compounds and loans, joined by lines to the categories they absorb
h: Xu Shen's six (about 100 CE)
h2: Today's three
zs: Indicative
xx: Pictograph
hy: Compound ideograph
xs: Sound + meaning
zz: Transfer
jj: Loan
b1: Semantographs
b2: Compounds
b3: Loans
q: disputed
:::

The first four are easy to follow. A pictograph is a drawing; an indicative adds a mark to a drawing or a line; a compound ideograph puts together two parts that carry meaning; a phono-semantic compound puts together a meaning part and a sound part. The trouble lies in the last two.

What **transfer characters** are has never been settled in two thousand years. &#x8003; and &#x8001; are close in meaning, related in shape and connected in sound, but whether the term names a way of making characters, a relation between characters, or a term of glossing, scholars have proposed dozens of answers. Most textbooks now simply quote Xu Shen and no longer use it to classify anything.

A **loan** borrows an existing character to write a different word that sounds the same or similar but has an unrelated meaning. Strictly this is not making a character but using one; it is nonetheless the most important step in the history of Chinese writing, the rebus principle of chapter 1. Many grammatical words and pronouns in the oracle bones are loans. Some commonly cited examples:

- &#x6765; was originally a drawing of a wheat plant, borrowed to write *lái* "come"; wheat was later written with another character, &#x9EA6;. {#b1}
- &#x5176; was originally the shape of a winnowing basket, borrowed for the pronoun *qí* "its, his"; the basket later gained a bamboo component on top, &#x7B95;. {#b2}
- &#x83AB; is the sun sinking into grass and meant "dusk"; once it was borrowed for *mò* "do not, none", dusk was written with another sun underneath, &#x66AE;. {#b3}
- &#x7136; meant "to burn"; borrowed for *rán* "so, however", burning gained a fire component, &#x71C3;. {#b4}
- &#x8981; meant "waist"; borrowed for *yào* "want", the waist gained the flesh component, &#x8170;. {#b5}
- &#x81EA; was originally a drawing of a nose; borrowed for *zì* "self", the nose gained the sound component &#x7540; and became &#x9F3B;. {#b6}

::: diagram dg-jiapang keys=dg.jiapang
cap: Figure 3. Borrow, then add a component. When a character is borrowed for a word with the same sound, its original meaning gets an extra meaning component to tell the two apart; the new character is a phono-semantic compound. This was one of the main routes by which compounds multiplied. Schematic.
aria: Schematic: four rows; each starts from an original character, an arrow to the borrowed sense, and a second arrow to the new character with an added component, for basket, dusk, burn and waist
h0: Original
h1: Borrowed for
h2: Old sense + part
r1: pronoun "its"
r2: "do not"
r3: "however"
r4: "want"
:::

These examples show how phono-semantic compounds became so many. A character is borrowed to record a sound, the borrowing becomes common, and the original meaning then needs a "category label" added to keep it distinct; the new character, with its meaning part added, is exactly a meaning-plus-sound compound. The other route runs the opposite way: add a sound part to an existing character, or make a new character directly from "category plus sound". By the Han dynasty this second route had become the main way new characters were made.

Modern scholars have three main criticisms of the six categories. First, **the boundaries are blurred**. &#x529F; "merit" is &#x529B; "strength" plus &#x5DE5; "work", and &#x5DE5; gives both meaning and sound; tradition calls this "compound ideograph and phonetic compound at once", and it can be filed either way. Second, **Xu Shen could be wrong**. He worked from small seal script, and some characters had drifted far from their original form by then. He explained &#x4E3A; (&#x7232;) as "a female monkey"; once the oracle bones were found, scholars saw a hand leading an elephant, meaning to put to work, to do. The analysis of &#x6B66; as "stopping the dagger-axe is martial" is a saying attributed to King Zhuang of Chu in the *Zuo Zhuan*, a moral argument; in the early script &#x6B62; is a foot, so the character looks more like "marching with a dagger-axe", that is, going on campaign. Third, **the six mix two different things**: transfer and loan are not ways of making characters.

Hence the "three categories". Tang Lan proposed pictographs, "image-meaning" characters and compounds in 1935; Chen Mengjia changed them to pictographs, loans and compounds in 1956; and in 1988 Qiu Xigui, in his *Outline of Chinese Philology* (translated as *Chinese Writing*), settled on **semantographs, loans and phono-semantic compounds**, the division most used today. Its strength is that it treats borrowing for sound as a basic method in its own right, admitting that Chinese writing depended on sound from the very start. Qiu also pointed out that many components in standard script and in simplified characters indicate neither meaning nor sound and are mere "signs": the &#x53C8; in &#x6C49; (&#x6F22;), &#x9E21; (&#x96DE;), &#x6B22; (&#x6B61;) and &#x96BE; (&#x96E3;) is such a sign, put in to replace a complicated part during simplification, as chapter 6 will show.

The six categories describe how characters were first made, which depends on the earliest forms, and scholars often disagree about the original meaning and structure of a given character. The analyses of the examples here are the standard ones; for any particular character, specialist works on early Chinese writing will show the debate. {.take}

## Mostly meaning plus sound: how good is the sound component? {#ch3}

::: strings
toc: Compounds and phonetics
:::

Most characters combine a component for a class of meaning with a component that hints at the sound. But the sound part is only a hint: after three thousand years of sound change it often shares only the rhyme with the whole character, and sometimes nothing at all. {.law}

The share of phono-semantic compounds rose over time. In the oracle bones it is far lower than later. In the *Shuowen Jiezi*, by the usual counts, about eight in ten characters are compounds, and most counts of today's common characters, by various methods, also give seventy or eighty per cent or more. The exact figure depends on how you count: some simplified characters no longer have a recognisable sound part, and characters that are "both" can go either way. But the general picture is not in dispute: **the bulk of Chinese characters are phono-semantic compounds.**

Take &#x6C5F; *jiāng* "river". &#x6C35; is water: it tells you the character has to do with water. &#x5DE5; is read *gōng*: it tells you roughly how the character sounds. Yet &#x6C5F; is *jiāng*, not *gōng*. The reason is sound change. Long ago &#x6C5F; and &#x5DE5; both began with a *g*/*k*-type consonant; in the last few centuries northern Chinese turned *g*, *k* and *h* into *j*, *q* and *x* before high front vowels such as *i* and *ü* (palatalisation), and &#x6C5F; went from *g* to *j*. In the same way &#x9879;, which takes its sound from &#x5DE5;, is now read *xiàng*.

::: diagram dg-jiang keys=dg.jiang
cap: Figure 4. The two halves of a phono-semantic compound. The left part of the character for "river" gives the class of meaning (water); the right part gives a sound clue (*gōng*); the whole is read *jiāng*. The change from *g* to *j* is the palatalisation of northern Chinese in recent centuries; the vowel changed too. Schematic.
aria: Schematic: the character for river split into the water component on the left and the component read gong on the right, with arrows labelled meaning: water and sound hint: gong, and the whole read jiang below
sem: Meaning part: a class
pho: Sound part: a clue
semv: meaning: water
phov: sound hint: gōng
whole: the whole reads jiāng
note: once both g/k-initial; later g became j
:::

So how much does the sound part help today? The model below takes 13 of the commonest and best-known sound components and gives each 6 to 11 common characters that use it, {=ch3.tot} characters in all, with every reading taken from the standard Mandarin readings in the Unihan database. Each character's reading is compared with the sound component's own reading and put into one of five classes: same syllable and same tone; same syllable, different tone; same rhyme only; same initial only; nothing in common.

::: lab ch3-model
model.title: One sound component, one family of characters
model.how: Pick a sound component. Below are the characters that use it, coloured by how close their reading is to the component's: gold is an exact match, cyan differs only in tone, violet shares the rhyme, grey shares only the initial, red shares nothing. The readouts show this family first, then all 13 families.
lbl.pick: Pick a sound component
read.syl: This family: same syllable (any tone)
read.same: This family: exact match
read.all: All 13: same syllable
read.none: All 13: nothing in common
say.fam: The component {p} is read {py}. Of the {n} characters in this family, {s} have the same syllable ({e} with the same tone too), {r} share only the rhyme, and {x} do not share even that.
cls.same: exact match
cls.tone: tone differs
cls.rhyme: same rhyme
cls.initial: same initial
cls.none: nothing shared
legend: Colours:
:::

Across the 13 families, {=ch3.syl} of the {=ch3.tot} characters share the component's syllable (ignoring tone), and only {=ch3.same} match it tone and all; another {=ch3.rhyme} share only the rhyme, and {=ch3.none} have a reading with nothing in common with the component's. The families differ enormously: all {=ch3.fang} characters in the &#x65B9; *fāng* family are read *fang*, some with another tone, while none of the {=ch3.ye} characters in the &#x4E5F; *yě* family (&#x4ED6;, &#x5979;, &#x5730;, &#x6C60;, &#x9A70;, &#x5F1B;, &#x65BD;) is read *ye*.

These characters were chosen on purpose: the best-known, most "useful" sound components, biased towards the reliable end. Counts over all common compounds are gloomier. The linguist Zhou Youguang made a large estimate in 1978, and the conclusion usually quoted is that in modern characters the sound component gives a useful indication of the whole character's sound only about four times in ten (the figure usually cited is 39%). Different ways of counting (whether tone counts, whether "reading half the character" counts when it happens to work) give higher or lower figures, but all are far from "read the sound part and you can say the character". That is why the old jibe "the scholar reads half the character" is a joke: read by the sound part alone, a character is often misread.

Why does it happen? Three causes pile up. First, **the sounds changed**. Most compounds were made two or three thousand years ago, when the sound part and the whole were close; since then initials, rhymes and tones have each moved, and the characters sharing a sound part have drifted in different directions. In Old Chinese &#x4E5F; was close to &#x4ED6;, &#x5730; and &#x6C60;; today nothing of that is visible. Second, **only approximation was asked for in the first place**. A sound part often needed only a similar rhyme or a similar initial; it was never an exact spelling. Third, **simplification and the evolution of shapes** made some sound parts unrecognisable, or replaced them: in traditional characters the sound parts of &#x949F; "bell", &#x79CD; "seed" and &#x80BF; "swollen" were &#x7AE5; and &#x91CD;, and simplification swapped in &#x4E2D; *zhōng*, which is closer, so this family actually became more reliable.

Even so, the sound part is useful. Researchers studying how children learn characters have found that pupils in the middle and upper years of primary school spontaneously use the sound part to guess at unfamiliar characters, and their mistakes follow a pattern: they usually give the reading of the sound part, or of a familiar character that shares it. For adult readers the sound part is a clue to "roughly which way to guess"; combined with context and vocabulary it is often enough to read an unknown character, or at least to find it fast in a dictionary.

Comparing readings by pinyin letters is crude: *y* and *w* are really spellings of vowels, but are treated here as initials. Each component gets one standard reading from Unihan, and a character with several readings gets one (&#x5730; is taken as *dì*). Which part is the sound component follows the traditional analysis (mostly the *Shuowen*); characters such as &#x5988;, &#x5417; and &#x7801; are later formations. The 13 families are not a random sample, and their shares do not stand for all characters. For why sound components go stale and how old readings are worked out from modern ones, see [[how-languages-change#ch3|Why Languages Change, chapter 3]]. The tone patterns of Tang poems keep old sounds as well; see [[how-poems-keep-time#ch6|What Is Iambic Pentameter?, chapter 6]]. English spelling keeps old sounds as well; see [[why-english-spelling-is-strange#ch8|Why Is English Spelling So Weird?, chapter 8]]. For how children use the two parts when they learn characters, see [[how-children-learn-to-read#ch6|How Do Children Learn to Read?, chapter 6]]. {.take}

## What the radical does {#ch4}

::: strings
toc: Radicals
:::

Radicals began as Xu Shen's way of grouping characters and later became the index of dictionaries. A radical is often the meaning component, pointing to a broad class of meaning, but only a broad class, and only for some characters. For looking a character up, the radical plus the count of remaining strokes narrows several thousand characters to a dozen or so. {.law}

Xu Shen put his nine thousand characters under 540 section headers by meaning and form: "all that belong to X follow X", so every character to do with water went under &#x6C34;. The grouping makes sense, but 540 is too many to search. Mei Yingzuo's *Zihui* of the Ming (1615) merged them into 214 radicals ordered by stroke count; the Qing *Kangxi Dictionary* (1716, with more than forty-seven thousand characters) kept the 214, which became known as the "Kangxi radicals", and Unicode has a block for them. In 2009 mainland China published a *Table of Chinese Character Radicals* with 201 main radicals, broadly a merged and adjusted version of the Kangxi set.

A radical and a meaning component are not quite the same thing. The meaning component is the half that carried meaning when the character was made; the radical is the part a dictionary assigns to each character for ordering. Most of the time they coincide, but sometimes the radical is just the part that is convenient to file under. Whether &#x95EE; "ask" goes under &#x95E8; "door" or &#x53E3; "mouth", for instance, depends on the dictionary.

Using the radical and stroke data for each character in the Unihan database (Kangxi radical numbers, with simplified components merged into their Kangxi radicals), count the {=ch4.l1} first-level characters of the *Table of General Standard Chinese Characters*: they use {=ch4.nrad} radicals, and the 10 biggest radicals take {=ch4.top10} of them. The biggest are the hand &#x624C; ({=ch4.hand} characters), water &#x6C35; ({=ch4.water}) and mouth &#x53E3; ({=ch4.mouth}).

::: lab ch4-model
model.title: What lives under one radical
model.how: Pick a radical. Below are the first-level characters filed under it, ordered by how often they occur in Call to Arms, commonest first. Drag "remaining strokes" to imitate a radical index: the highlighted characters have that many strokes besides the radical, so they are the ones you would scan on that page of the index.
lbl.pick: Pick a radical
ctl.res: Remaining strokes
read.n: First-level characters under it
read.page: Characters on this page
read.mean: Average to scan (this radical)
read.all: Average to scan (all radicals)
say.rad: The radical {r} has {n} first-level characters, spread over {b} pages by remaining strokes. The page for {s} remaining strokes holds <em>{k}</em>; the most crowded page of this radical is {m} strokes, with {mx}.
gloss: First few in English (Unihan):
:::

Look at the characters under water &#x6C35;: &#x6C5F; river, &#x6CB3; river, &#x6E56; lake, &#x6D77; sea, &#x6D17; wash, &#x6D41; flow, &#x6CEA; tears, &#x6C57; sweat, &#x6D45; shallow, &#x6DF1; deep. Most have to do with water or liquids. Under the hand &#x624C; are &#x6253; hit, &#x62C9; pull, &#x63A8; push, &#x63D0; lift, &#x62B1; hug, &#x62FF; take, mostly actions of the hand; under the mouth &#x53E3; are &#x5403; eat, &#x559D; drink, &#x53EB; call, &#x5439; blow, &#x5531; sing, mostly to do with the mouth or with sound. This is where the radical helps: knowing it is like having a rough classification of meaning.

But there are many exceptions. &#x6CD5; "law" is under water because the old form &#x704B; was explained as "level like water"; the modern meaning has nothing to do with water. What &#x6CA1; "sink, not have", &#x6D3B; "live", &#x6F14; "perform" and &#x6CBB; "govern" have to do with water can only be seen in their old senses. The &#x6708; component is worse: in &#x671F; "period" and &#x6717; "bright" it is the moon, but in &#x809A; "belly", &#x8138; "face", &#x80D6; "fat" and &#x809D; "liver" it comes from &#x8089; "flesh"; standard script writes the two the same, the Kangxi system keeps them as two radicals, and modern dictionaries often merge them. The question particles &#x5417;, &#x5462; and &#x5427; are under the mouth without being about mouths: here &#x53E3; marks "a character that records a sound".

So a radical signals a **class**, and the class that applied when the character was made. It tells you "probably to do with water", not the precise meaning. For a reader this is already a lot: an unknown character with &#x7592; is probably an illness, one with &#x9485; a metal or something made of metal.

The radical's other job is **lookup**. Before pinyin was widespread, a character whose sound you did not know could only be found by its shape: identify the radical, find its page in the radical index, count the remaining strokes and scan that group one by one. The "average to scan" in the model is the cost of that process. If you already know the radical and the remaining strokes, you choose among {=ch4.bucket} characters on average (averaged over characters, all first-level characters). For the biggest radical, water, the average is {=ch4.waterMean}, and its most crowded page ({=ch4.waterMaxAt} remaining strokes) has {=ch4.waterMax} characters. That is far faster than scanning three and a half thousand. The twentieth century produced other indexing schemes too, such as the "four-corner" method, which numbers the stroke shapes at the four corners of a character; today most people look characters up by pinyin or handwriting input.

The model uses Unihan's kRSUnicode field, the Kangxi radical and remaining strokes of each character; simplified components (such as the speech, metal and silk components) are merged into their Kangxi radicals. That differs in places from the 2009 radical table, and dictionaries disagree about a few characters. Whether a character "has to do with water" is your judgement; the model does not judge for you. Egyptian hieroglyphs also have silent signs that only hint at a kind of thing; see [[how-lost-scripts-are-read#ch4|How Were Hieroglyphs Deciphered?, chapter 4]]. {.take}

## From oracle bones to standard script: lines became strokes {#ch5}

::: strings
toc: How the script changed
:::

Over more than three thousand years the structure of characters has largely carried on unbroken; what changed was mainly the way they were written. From carving and casting to fast writing with a brush, rounded lines were broken into straight strokes, and the shadow of the drawing all but disappeared. The biggest break was the "clerical change" between Qin and Han. {.law}

The oldest surviving body of Chinese writing is the divination records of the late Shang, carved on turtle shells and ox bones and called oracle-bone script, dating from roughly the thirteenth to the eleventh century BCE, most of it excavated at Yinxu near Anyang in Henan. By the usual account it was recognised around 1899 by the epigrapher Wang Yirong; scientific excavations at Yinxu began in 1928, and well over a hundred thousand fragments have been found to date. More than four thousand distinct graphs appear on them, of which only a thousand or so have readings that scholars generally accept; most of the rest are names of people, places and clans that have no later equivalent.

The oracle-bone script is already a mature system: it has many phono-semantic compounds and loans and can record whole sentences. That means Chinese writing must be older than the oldest oracle bones; earlier material has either not survived, not been found, or cannot yet be shown to be writing.

The later development can be followed through the ways of writing:

{.qs}
- **Bronze inscriptions**: texts cast in bronze vessels of the Shang and Zhou. The lines are thick and rounded because they were cut into a clay mould before casting. {#q1}
- **Warring States scripts**: each state wrote its own way, and the same character could look very different in Qin, Chu and Qi. {#q2}
- **Small seal script**: after Qin unified the states in 221 BCE, a standard script was drawn up on the basis of Qin writing; tradition says Li Si and others compiled primers to spread it. This is the "same script" policy. The lines are even, rounded and symmetrical. {#q3}
- **Clerical script**: minor officials of the Qin were already using a faster script in their daily writing on bamboo and wooden slips, called Qin clerical or early clerical. The Qin slips excavated at Shuihudi in Yunmeng, Hubei, in 1975 are written in it. Under the Han, clerical script became the everyday script. {#q4}
- **Standard script** (kaishu): took shape from the end of the Han through the Wei and Jin, fully mature by the Tang, and still in use. Cursive script had already grown out of fast clerical writing in the Han, before standard script; running script, between the two, took shape at about the same time as standard script. {#q5}

::: diagram dg-evo keys=dg.evo
cap: Figure 5. Approximate dates of the scripts, with time drawn to scale on the horizontal axis. The periods overlap: the Qin had seal and clerical script at the same time, and running and cursive hands have coexisted with standard script ever since it formed. Start and end dates are approximate.
aria: Timeline: from 1300 BCE to 2000 CE, the approximate periods of oracle-bone script, bronze inscriptions, small seal, clerical, standard script, Song-style printing type and simplified characters
y0: 1300 BC
y1: 500 BC
y2: 0
y3: 500
y4: 1000
y5: 1500
y6: 2000
jg: Oracle bone
jw: Bronze
xz: Seal
ls: Clerical
ks: Standard
st: Print type
jh: Simplified
qin: Qin, 221 BC
:::

The clerical change was the largest shift in the history of character shapes. Writing fast with a brush on bamboo, rounded lines were slow, so they were broken into strokes such as the horizontal, the vertical, the sweep, the dot and the turn; curves were straightened, joined lines were cut, complex parts were merged or dropped. Several things followed.

First, **the pictures nearly vanished**. In small seal script, &#x65E5; "sun" was still a round-cornered frame with a line inside; in clerical and standard script it is a rectangle with a bar, with little resemblance to the sun. The legs and tail of the horse became four dots (traditional &#x99AC;).

Second, **the same part took different shapes in different positions**. On the left, &#x6C34; water became &#x6C35;; at the bottom, &#x706B; fire became &#x706C;; on the left, &#x5FC3; heart became &#x5FC4;, &#x4EBA; person became &#x4EBB;, and &#x624B; hand became &#x624C;. These side components look like independent signs today, but all of them are "deformations" created by the clerical change.

Third, **parts of different origins came to be written alike**. The moon and flesh in the last chapter are one example; the tops of &#x6625;, &#x5949;, &#x594F;, &#x6CF0; and &#x79E6; had different origins in the early script but came to look similar in clerical and standard script. This has caused later analysts a lot of trouble; it is one reason Xu Shen, working from seal script, still made mistakes, and why the reasoning behind a character is even harder to see in standard script.

But the structure did not break. Which parts make up a character, and which gives meaning and which sound, is largely preserved from seal script to standard script; a trained reader can match small seal to standard script part by part. That is the real sense of "writing got faster": not that characters got fewer strokes (some gained strokes when a component was added), but that the movements of writing became better suited to the fast brush. Several centuries after standard script settled, woodblock carvers, from the Song onwards, gradually straightened the strokes, and by the mid-to-late Ming this had become a printing style with thin horizontals and thick verticals, now called "Song" type in China ("Ming" type in Japan), from which most computer fonts descend.

The dates in Figure 5 are approximate, and there is no sharp line between scripts. Statements such as "Li Si created small seal script" come from Han records; small seal was the outcome of a long evolution of Qin writing, not the invention of one person. No early forms are drawn here: the page uses no images, and hand-drawn early graphs are easily drawn wrong; for real forms, consult a dictionary of early Chinese writing. {.take}

## Simplified characters: what changed in the 1950s and 60s {#ch6}

::: strings
toc: Simplification
:::

The *Scheme for Simplifying Chinese Characters* of 1956 and the *General List of Simplified Characters* of 1964 simplified the written forms of more than two thousand characters. Most of the methods were old: popular forms, cursive shapes and the systematic simplification of components. The cost is that some simplified characters stand for several traditional ones, so converting back to traditional requires knowing which word the character is in. {.law}

Simplified forms did not begin in the 1950s. Popular variant forms had circulated in handwriting for a thousand years, and forms such as &#x5218;, &#x793C;, &#x4E07; and &#x58F0; are common in popular printed books from the Song and Yuan on. In 1935 the Ministry of Education of the then Nationalist government published a *First List of Simplified Characters* of 324 characters and withdrew it within months in the face of strong opposition. After 1949 the new government made simplification part of its campaigns for literacy and universal schooling. The *Scheme* was published in 1956 and introduced in batches; in 1964 it was consolidated into the *General List*, with somewhat over two thousand two hundred simplified characters (including those simplified by analogy with simplified components). A "Second Scheme" (draft) published in 1977 was formally abolished in 1986 because it changed too much, too chaotically; the *General List* republished that year adjusted a few characters and remains in force. Singapore issued lists of its own in the 1960s and 70s and later adopted the mainland forms; Taiwan, Hong Kong and Macau have kept the traditional forms. Japan carried out an independent simplification between 1946 and 1949 (*shinjitai*), some of whose forms coincide with the mainland's and some do not.

The methods of simplification fall roughly into these groups:

{.qs}
- **Ancient or popular forms**: &#x4ECE; (&#x5F9E;), &#x4E91; (&#x96F2;), &#x7F51; (&#x7DB2;), &#x4F17; (&#x773E;); some simplified characters are in fact older forms. {#q1}
- **Cursive made regular**: cursive shapes rewritten with standard strokes: &#x4E66; (&#x66F8;), &#x4E1C; (&#x6771;), &#x957F; (&#x9577;), &#x4E3A; (&#x70BA;), &#x4E50; (&#x6A02;). {#q2}
- **Keeping a characteristic part**: &#x58F0; (&#x8072;), &#x4E60; (&#x7FD2;), &#x5F00; (&#x958B;), &#x5E7F; (&#x5EE3;), &#x98DE; (&#x98DB;). {#q3}
- **A simpler sound part**: &#x949F; (&#x9418;), &#x79CD; (&#x7A2E;), &#x8FDC; (&#x9060;), &#x8FD0; (&#x904B;), &#x706F; (&#x71C8;); sometimes the new sound part fits better. {#q4}
- **Compound-ideograph forms**: &#x4F53; (&#x9AD4;), &#x5C18; (&#x5875;), &#x6CEA; (&#x6DDA;), &#x7B14; (&#x7B46;): "the root of a person" for body, "small earth" for dust, "eye water" for tears, "bamboo and hair" for brush. Some of these were popular variants long before the 1950s. {#q5}
- **Homophone substitution**: a simpler character with the same sound stands in: &#x540E; (&#x5F8C;), &#x53D1; (&#x767C;, &#x9AEE;), &#x5E72; (&#x4E7E;, &#x5E79;), &#x91CC; (&#x88CF;), &#x9762; (&#x9EB5;), &#x8C37; (&#x7A40;), &#x53EA; (&#x96BB;). {#q6}
- **Simplification by analogy**: once a component is simplified, every character containing it follows: &#x8A00;→&#x8BA0;, &#x91D1;→&#x9485;, &#x7CF8;→&#x7E9F;, &#x9580;→&#x95E8;, &#x99AC;→&#x9A6C;, &#x8C9D;→&#x8D1D;, &#x8ECA;→&#x8F66;, &#x898B;→&#x89C1;, &#x9801;→&#x9875;, &#x9B5A;→&#x9C7C;, &#x9CE5;→&#x9E1F;. {#q7}

The last method affected the most characters; the one before it left the most trouble. **Homophone substitution** means that several originally different characters were merged into one: &#x540E; is both "empress" &#x540E; and "after" &#x5F8C;; &#x53D1; is both "send out, develop" &#x767C; and "hair" &#x9AEE;; &#x5E72; merged "shield" &#x5E72;, "dry" &#x4E7E; and "trunk, to do" &#x5E79;. Converting from traditional to simplified is many-to-one and easy; converting back is one-to-many and needs context.

::: lab ch6-model
model.title: Turning simplified back into traditional
model.how: Pick a sentence. The first method converts character by character: each simplified character takes the first traditional form Unihan lists (and keeps itself if it is itself listed as a traditional form). The second method first looks in a small phrase table, replacing known words whole by longest match, and converts the rest character by character. Wrong characters are red.
lbl.pick: Pick a sentence
btn.char: Character by character
btn.phr: Phrase table first
row.s: Simplified
row.o: Converted
row.t: Correct traditional
read.wrong: Wrong in this sentence
read.all: Wrong in all 7
read.chg: Characters that differ in all 7
say.char: Character by character, <em>{w}</em> characters are wrong across the 7 sentences: one-to-many simplified characters (&#x53D1;, &#x53EA;, &#x540E;, &#x5E72;, &#x9762;, &#x5386;, &#x949F;, &#x8868;) cannot be resolved one character at a time, and &#x5934; and &#x5386;, which Unihan also lists as traditional forms of themselves, are left unchanged.
say.phr: Phrase table first, <em>{w}</em> characters are wrong across the 7 sentences: &#x5934;&#x53D1; "hair", &#x53D1;&#x73B0; "discover", &#x540E;&#x6765; "later", &#x7687;&#x540E; "empress", &#x5E72;&#x90E8; "cadre" and &#x997C;&#x5E72; "biscuit" are in the table, and the word decides the character. A new word outside the table can still only be guessed character by character.
:::

The model is small: 7 sentences, {=ch6.convTot} characters, of which {=ch6.convChanged} are written differently in traditional. Character-by-character conversion gets {=ch6.naiveWrong} wrong; with a table of a dozen-odd phrases, {=ch6.phrWrong}. Real converters (such as the open-source OpenCC) work the same way: a large phrase table first, single characters second, with separate conventions for Taiwan and Hong Kong; even so, they still trip over personal names and new words.

How many strokes did simplification save? Comparing characters one by one in a dictionary often gives large figures, because the characters that were simplified were usually complicated to begin with: &#x9AD4; has 22 strokes, &#x4F53; has 7. But a reader reads texts, not dictionaries, and the commonest characters in texts were mostly simple already and were never simplified. Take *Call to Arms*: this electronic edition was set in traditional characters, so the strokes of every character can be counted in both its traditional and its simplified form. Per character, the traditional text averages {=ch6.trad} strokes and the simplified {=ch6.simp}, a saving of {=ch6.saved}. Only {=ch6.changed} of the running characters in the book change form under simplification, covering {=ch6.srcTypes} distinct characters; the commonest characters, &#x7684;, &#x4E00;, &#x4E86;, &#x662F;, &#x4E0D;, &#x6211;, &#x5728;, &#x4EBA;, &#x6709;, are identical in both.

How much did simplification help literacy? It is often asserted and hard to answer with evidence. Literacy in mainland China rose fast after the 1950s, but the same years saw mass literacy campaigns, universal primary schooling and the promotion of Mandarin, and the effect of simplification alone is very hard to separate out; Taiwan and Hong Kong, using traditional characters, reached equally high literacy. What can be said with more confidence is that simplification made handwriting somewhat faster, while for fluent readers the difference between the two forms in reading is small; someone who learned only simplified characters reads traditional slowly at first, but the structure of most common characters carries over.

The model's character-by-character conversion is deliberately naive: real converters do not just take the first form listed. Traditional forms also differ between regions (&#x88CF; and &#x88E1;, &#x6DE8; and &#x51C8;), and such characters are avoided here. The electronic *Call to Arms* was converted to traditional characters at some later point; stroke counts follow Unihan's kTotalStrokes, the mainland standard for simplified characters and the Taiwan standard for traditional ones, and the two standards count a few components (such as &#x8FB6;) differently. {.take}

## Two and a half thousand characters cover ninety-eight per cent {#ch7}

::: strings
toc: Frequency and coverage
:::

Characters are used very unevenly: a few hundred make up most of an ordinary text, and two thousand-odd cover about ninety-eight per cent; but the last one or two per cent take thousands more characters. And knowing every character is not the same as understanding every word. {.law}

In 1988 China's State Language Commission and State Education Commission published the *List of Frequently Used Characters in Modern Chinese*, with 2,500 common characters and 1,000 less common ones. Its notes report a count on a large corpus: the 2,500 common characters covered 97.97% of the corpus, and with the 1,000 others added, 99.48%. In 2013 the State Council published the *Table of General Standard Chinese Characters*, which replaced it, with {=ch7.tghAll} characters in three levels: {=ch7.tgh1} at the first level, the commonest; {=ch7.tgh2} at the second; and {=ch7.tgh3} at the third, mainly characters for surnames and given names, place names, technical terms and the classical texts read at school.

Why do so few characters cover so much? It is one of the best-known regularities of language statistics: rank units by how often they occur and the count falls roughly as one over the rank, a straight line on log–log axes; see [[why-a-few-words-do-most-of-the-work#ch1|Zipf's law in chapter 1 of Why a Few Words Do Most of the Work]]. That chapter already counted the characters of *Call to Arms*: the top 100 made up more than half the book. This chapter asks a different question: **if you knew only the N commonest characters, how much of a text you had never read could you recognise?**

Here is the set-up. *Call to Arms* has {=ch7.N} characters, using {=ch7.V} distinct ones. Take the first 85% of the book ({=ch7.train} characters) as "what you have read", and rank the characters by how often they occur there; take the last 15% ({=ch7.test} characters) as "a text you have not read", and see how much of it the top N characters cover.

::: lab ch7-model
model.title: Know N characters, read how much?
model.how: Drag "characters known" to learn characters in order of their frequency in the first 85% of the book, commonest first. The curve is the share of the last 15% that you can recognise (log horizontal axis), with dashed lines at 80%, 90% and 99%. Below is a passage from the end of the story "White Light" (in the last 15%), with unknown characters shown as boxes. You can also learn the first level, or the first and second levels, of the 2013 table instead.
ctl.n: Characters known
btn.rank: By frequency
btn.l1: First level, 3,500
btn.l2: Levels 1–2, 6,500
cv.aria: Line chart: horizontal axis characters known (log), vertical axis share of the last 15% covered, with dashed lines at 80%, 90% and 99%
cv.x: characters known
cv.y: coverage
cv.pub: 1988 list
txt.aria: A passage from the end of White Light, with unknown characters shown as boxes
read.k: Characters known
read.cov: Share of the last 15% recognised
read.miss: Unknown in this passage
read.new: Never seen in the first 85%
say.rank: Knowing the {n} commonest characters, you recognise <em>{c}</em> of the last 15%; {m} of the {len} characters in this passage are unknown.
say.level: Knowing {lv}, you recognise <em>{c}</em> of the last 15%; {m} of the {len} characters in this passage are unknown.
lv.1: the 3,500 first-level characters of the 2013 table
lv.2: the 6,500 characters of levels one and two
:::

The result: the top 100 characters recognise {=ch7.c100} of the last 15%; the top 500, {=ch7.c500}; the top 1,000, {=ch7.c1000}; the top 2,000, {=ch7.c2000}. Put next to the 1988 figures, the shape is very similar: two thousand-odd characters cover ninety-seven or ninety-eight per cent. But to go from there past 99%, the number of characters needed multiplies. Count over the whole book: 80% of it takes only {=ch7.t80} characters, 90% takes {=ch7.t90}, 99% takes {=ch7.t99}, and of the {=ch7.V} distinct characters in the book, {=ch7.once} occur only once. In the last 15%, {=ch7.unseen} of the running characters are characters that never occurred in the first 85%: however many you learn from the earlier part of this book, they are not on your list.

Learn differently: take the first-level characters of the 2013 table directly. These 3,500 characters cover {=ch7.l1} of the last 15%, and levels one and two together cover {=ch7.l2}. What is missing are characters like &#x7B0F;, a court official's tablet, and &#x4EF5;, as in &#x4EF5;&#x4F5C;, a coroner: names of objects and trades of the old world that today's list of common characters leaves out. Most of the unfamiliar characters a modern reader meets in Lu Xun are of this kind.

This explains why Chinese literacy teaching is pitched at this size. The current national curriculum for Chinese broadly expects about 3,000 common characters to be recognised by the end of six years of primary school, about 2,500 of them written; adults with secondary education or more are generally thought to know three or four thousand. Beyond that, each extra character adds less and less coverage, and is learned mainly to read specialised things: classical texts, place names, personal names, technical terms.

But coverage counts **characters**, not **words** or **meanings**. Two and a half thousand characters combine into tens of thousands of words, and many words do not mean the sum of their characters: &#x4E1C;&#x897F; "thing" is not "east and west", &#x9A6C;&#x4E0A; "at once" is not "on horseback", &#x5C0F;&#x5FC3; "careful" is not "small heart". A foreign student who knows every character can still miss the sense of &#x8FD9;&#x4E8B;&#x513F;&#x6211;&#x5FC3;&#x91CC;&#x6CA1;&#x5E95; "I'm not confident about this". It is much like the learner of English: knowing every word in a sentence is not knowing every phrase. Character coverage is necessary for reading, not sufficient.

All the numbers come from one vernacular novel of the 1920s, whose characters differ from those of today's newspapers and websites. The split into first 85% and last 15% is by position; the last 15% is the end of "Storm in a Teacup" plus "The Story of Hair", "Tomorrow" and "White Light", so topics and names cluster. The 1988 figures are the statistics reported with that list and are not recomputed here; the curve on the page is the same regularity seen in one book. {.take}

## How much information a character carries, and what the eyes do in reading {#ch8}

::: strings
toc: Information and reading
:::

Counted by frequency, a Chinese character carries about 9 bits of information on average, twice as much as an English letter; the same content written in characters is much shorter, but each character is "heavier". When reading, each jump of the eyes moves on only two or three characters. {.law}

Information can be measured with Shannon's [[entropy#step2|information entropy]]: the harder a symbol is to guess, the more information it carries. If the {=ch7.V} characters of *Call to Arms* were equally likely, each would take log₂ {=ch7.V} = {=ch8.H0} bits. But their frequencies are very uneven: &#x7684;, &#x4E86; and &#x4E00; are easy to guess, &#x7B0F; is hard; by frequency alone the entropy per character is {=ch8.H1} bits. Predicting the last 15% from the frequencies of the first 85% (the honest way, since when predicting you have not yet seen the answer) costs {=ch8.xUni} bits per character on average; letting the model see the previous character (a "bigram model", the same kind of thing as [[how-a-chatbot-writes#ch2|a chatbot predicting the next word]]) brings it down to {=ch8.xBi} bits.

For comparison, the 26 English letters plus space carry about 4.1 bits each by letter frequency alone; see [[why-a-few-words-do-most-of-the-work#ch4|chapter 4 of Why a Few Words Do Most of the Work]]. A Chinese character carries more than twice as much as an English letter. That does not mean Chinese is "denser in information": the same meaning is short in characters and long in letters, and the totals are about the same. The page can show this directly: written in toneless pinyin, the {=ch7.test} characters of the last 15% take {=ch8.letters} letters, {=ch8.lpc} letters per character on average; spread over the pinyin letters, the same information comes to only about {=ch8.bpl} bits per letter.

::: lab ch8-model
model.title: Which character in a passage is hardest to guess?
model.how: Below is a passage from the end of "White Light". The colour of each character shows how many bits it carries: the brighter, the harder to guess. The model uses only the statistics of the first 85% of the book. Drag "weight on the previous character": 0 guesses by frequency alone, and further right relies more on the previous character (an interpolated bigram model).
ctl.lam: Weight on the previous character
txt.aria: A passage of text in which the shade of each character shows its information content
read.pass: This passage, per character
read.test: Last 15%, per character
read.max: Hardest character here
read.h0: Per character if all equal
say.uni: By frequency alone, &#x7684; and &#x4E86; cost only a few bits, while &#x7B0F; and &#x5CF0;, never seen in the earlier text, cost more than ten. This passage averages <em>{b}</em> per character.
say.bi: With the previous character in view, &#x70C1; in &#x95EA;&#x70C1; "glitter", &#x56F4; in &#x5468;&#x56F4; "around" and &#x4EAE; in &#x6708;&#x4EAE; "moon" become easy to guess; this passage averages <em>{b}</em> per character.
:::

The hardest characters for the model are those that appear only in the last 15% or rarely before: &#x7B0F; and &#x5CF0; "peak" never occur in the first 85%, and by frequency each costs {=ch8.maxBits} bits. &#x70C1;, as in &#x95EA;&#x70C1; "glitter", costs {=ch8.shuoUni} bits by frequency alone; once the model knows the previous character is &#x95EA;, it costs only {=ch8.shuoBi}. &#x56F4; in &#x5468;&#x56F4; and &#x4EAE; in &#x6708;&#x4EAE; behave the same way. This is the work of context: most of the information in language can be guessed from what came before, and [[why-a-few-words-do-most-of-the-work#ch4|that essay]] calls this part redundancy.

What do people do when they read? Eye-movement research has produced some fairly stable results. Reading Chinese, the eyes move as they do in English, in jumps and pauses: each pause (a "fixation") lasts roughly two to three hundred milliseconds, then the eyes jump on. In Chinese each jump moves on only two or three characters on average, far fewer symbols than an English jump skips, but roughly comparable in information. The span a single fixation can use is asymmetric: a few characters ahead in the direction of reading, only about one behind.

Chinese has no spaces between words, yet readers still read by words: how familiar and how long a word is affects how long the eyes stay on it. Some experiments find that when a word gets a single look the eyes land near its middle, and when it gets two they land nearer its start; whether the eyes really aim at words when choosing where to land is still argued over. A passage that circulated online claimed that scrambling the order of characters does not hurt reading, with the two characters of each word swapped, and readers often did not notice. Psycholinguistic research has indeed found such "transposition effects", showing that within a word readers do not process each character strictly in order; but there are conditions: the swapped words must be common and the context clear.

Brain-imaging studies find that reading characters and reading alphabetic writing use broadly the same set of regions: an area in the left occipito-temporal cortex (the "visual word form area") responds specially to writing in skilled readers of every script, and when reading characters some regions linked to spatial analysis of shapes and to the movements of writing take a bigger part. The French neuroscientist Stanislas Dehaene and colleagues explain this as "neuronal recycling": writing is too young for the brain to have evolved a dedicated place for it, and learning to read converts visual areas that originally recognised objects and shapes. These are group averages, and particular studies still differ in their conclusions.

"Bits per character" depends on the model and the corpus: a bigram model trained on one book gives only a crude upper bound, and bigger models on more text would push it lower. Pinyin letter counts use one standard reading per character, so characters with several readings add some error. The eye-movement and brain-imaging figures are typical values summarised from the literature; no model in this chapter computes them. {.take}

## Typing: the input method guesses, Unicode numbers {#ch9}

::: strings
toc: Input and Unicode
:::

One pinyin syllable often corresponds to ten or so common characters, and some to dozens, and a pinyin input method guesses which one you want from the statistics of context. For every computer to recognise the same character, it first needs a single worldwide number. Unicode encodes the characters of China, Japan, Korea and Vietnam "unified": the same number may be displayed in slightly different shapes in different regions. {.law}

For much of the twentieth century, "can Chinese be typed by machine?" was a real question. An English typewriter needs a few dozen keys; a Chinese typewriter had to hold more than two thousand pieces of type in a large tray, the typist had to remember where each character sat, and twenty or thirty characters a minute counted as skilled. When computers reached China in the late 1970s, some worried that the characters would hold back the information age, and proposals to switch to an alphabet resurfaced.

The problem was solved in two halves. The first was **encoding**: give each character a number. The national standard GB 2312 of 1980 contained {=ch9.gb} characters in two levels: {=ch9.gb1} at the first level, in pinyin order, and {=ch9.gb2} at the second, ordered by radical. Taiwan had the Big5 encoding from around 1984, with more than thirteen thousand characters. Encodings from different places and manufacturers were incompatible, and a file moved to another computer turned into garbage.

The second half was **input**: typing thousands of characters with a few dozen keys. The 1980s saw hundreds of input schemes. One family encoded characters by shape, such as Wang Yongmin's Wubi, released in 1983, and Cangjie, invented by Chu Bong-Foo in 1976: each character is split into a few components, each component maps to a key, and a practised typist goes fast without thinking of sounds, but the scheme has to be learned. The other family worked by sound: just type the pinyin. Pinyin input needs no extra learning, but it faces a hard problem: **too many characters share a sound**. Among the first-level characters of the 2013 table, {=ch9.shi} are read *shi*.

Pinyin input won because of language models: it does not guess one character in isolation but the most probable combination for a whole string. The model below is a minimal version. Each syllable's candidates are all first-level characters with that reading (readings from Unihan, including every reading of characters with several). Each candidate's score comes from how often it occurs in the first 85% of *Call to Arms*, and how often it follows the previous character. Which string the whole sentence becomes is decided by the Viterbi algorithm, which finds the path of highest total probability.

::: diagram dg-ime keys=dg.ime
cap: Figure 6. The input method's "lattice". Each column holds the candidates for one syllable; the input method must pick one character per column so that the whole string is as probable as possible. The gold line is the correct path. By frequency alone the third column would pick the commonest character, "say" (which can also be read *shuì*); with the previous character in view, the choice comes down to which pair is commoner, "is who" or "is say". Schematic, with only four candidates per column.
aria: Schematic: three columns of candidate characters for the syllables ta, shi and shui, four per column, with a gold line along the path for "who is he"
c1: ta
c2: shi
c3: shui
path: the correct path
:::

::: lab ch9-model
model.title: A pinyin input method trained on Call to Arms
model.how: Pick a sentence (the first 6 are common words; the 8 marked * come from the last 15% of the book, which the model has not seen). Each column holds the candidates for one syllable, ordered by current score; the small number under each is its probability (%), and the number at the bottom is how many candidates the syllable has. Gold is the character the input method chose, a green frame the correct one. Drag "weight on the previous character": 0 guesses by frequency alone.
lbl.pick: Pick a sentence
ctl.lam: Weight on the previous character
read.out: Typed out
read.ok: Right in this sentence
read.held: 8 unseen sentences: characters right
read.whole: 8 unseen sentences: wholly right
say.uni: By frequency alone, each column takes its commonest character. This sentence comes out as {o}, {k}/{n} characters right.
say.bi: With the previous character: this sentence comes out as {o}, {k}/{n} characters right.
:::

On the 8 unseen sentences, guessing by frequency alone gets {=ch9.uniOk} of {=ch9.tot} characters right ({=ch9.uniAcc}), with {=ch9.sUni} sentences wholly right; adding the previous character (weight 0.5) gets {=ch9.biOk} right ({=ch9.biAcc}), and {=ch9.sBi} sentences wholly right. By frequency alone, &#x4E2D;&#x56FD;&#x4EBA; "Chinese person" comes out as &#x4E2D;&#x8FC7;&#x4EBA; and &#x77E5;&#x9053; "know" as &#x53EA;&#x5230;; with the previous character these are fixed. But &#x4ED6;&#x662F;&#x8C01; "who is he?" still comes out as &#x4ED6;&#x662F;&#x8BF4; "he is saying": in *Call to Arms*, &#x8BF4; "say" is so common that &#x662F;&#x8BF4; is commoner than &#x662F;&#x8C01;. Real input methods use a far larger lexicon and billions of characters of modern text, later neural language models, and they learn the words you type yourself, so they are much more accurate; but the principle is the same: **an input method is a language model.**

The final answer to encoding was Unicode. From about 1991, Unicode began to put the world's scripts into a single code space; the character sets of China, Japan and Korea were merged into one block of "CJK Unified Ideographs", at first from U+4E00 to U+9FA5, {=ch9.uro0} characters. Nearly every version since has added more: the basic block was filled up to U+9FFF, {=ch9.uro} characters; Extension A holds {=ch9.extA}; Extension B and later sit in the second and third planes, with {=ch9.p2} and {=ch9.p3} characters. In the Unihan {=ch9.ver} data used on this page there are {=ch9.total} unified ideographs in all, most of them rare characters from old books, dialects and names; all 3,500 first-level common characters are in the basic block.

::: diagram dg-unicode keys=dg.unicode
cap: Figure 7. The unified ideographs in Unicode, with the size of each area drawn to scale by number of characters. At the top, for comparison, the first-level characters of the 2013 table and the Chinese characters of GB 2312. The numbers are counted by the page from the Unihan data.
aria: Bar chart: first-level characters 3,500, GB 2312 characters 6,763, and the Unicode basic block, Extension A, second plane and third plane, each bar to scale
r0: First level
r1: GB 2312
r2: Basic block
r3: Extension A
r4: Plane 2
r5: Plane 3
v0: 3,500
v1: {=ch9.gb}
v2: {=ch9.uro}
v3: {=ch9.extA}
v4: {=ch9.p2}
v5: {=ch9.p3}
:::

"Unified" means that if the same character differs only in small details of shape between mainland China, Taiwan, Japan and Korea, it gets one number. The direction of the little box inside &#x9AA8; "bone", or the bottom-left stroke of &#x76F4; "straight", differ between the mainland and Japanese standards, but in Unicode each is one character; which shape appears on screen is decided by the font and the language the document is tagged with. The work is done by the Ideographic Research Group (IRG) under Unicode and the International Organization for Standardization, with members from each region that uses characters. The approach caused much argument in the 1990s, especially in Japan, where some felt it erased real differences between scripts; Unicode later added "ideographic variation selectors", so where an exact shape is needed (as in a family register), a marker after a character can specify one particular form.

How many bytes a character takes in a file depends on the encoding: in UTF-8, the most common, a character in the basic block takes 3 bytes and one from the second or third plane takes 4. How characters become bits step by step is the subject of a separate essay on how everything becomes bits, and is not repeated here.

The input model has only 14 sentences, its candidates are first-level characters only, and one novel's statistics are sparse: most pair counts are 0 or 1, so the result jumps about when the weight changes a little. Real input methods work in words and keep adjusting to what you pick. The Unicode counts are those of the data files used by this page, and new versions will add more. Chinese braille writes only the sound too; for how readers tell characters that sound alike apart, see [[how-braille-works#ch8|How Does Braille Work?, chapter 8]]. {.take}

## Which claims hold up, and where the frontier is (December 2026) {#ch10}

::: strings
toc: Claims and frontier
:::

Of the popular claims about Chinese characters, some hold up, some need conditions, and some are wrong. Current work is concentrated in three places: using computers to help decipher early writing, encoding the remaining rare characters, and whether writing by hand is changing in the digital age. {.law}

First, a line-up of the popular claims that came up in the previous nine chapters.

### Held up {#h.ok .sub3}

- **Chinese is one of the oldest writing systems still in use, and its structure has carried on from the oracle bones to today.** The scripts changed; compounds, loans and a large stock of components carried on (chapters 2 and 5). {#l1}
- **A few characters cover the great majority of text.** The 1988 figures and the page's count in *Call to Arms* have the same shape: two thousand-odd characters cover ninety-seven or ninety-eight per cent (chapter 7). {#l2}
- **Pinyin input depends on a language model.** Guessing by frequency alone makes many mistakes; context does much better (chapter 9). {#l3}

### Needs conditions {#h.cond .sub3}

- **"Eighty per cent are phono-semantic compounds"**: roughly true of the *Shuowen* and of today's common characters, but the share depends on which characters and which analysis; it is much lower in the oracle bones (chapter 3). {#l4}
- **"You can read a character from its sound part"**: true only for some; by the estimate usually quoted, the sound part is a useful guide only about four times in ten (chapter 3). {#l5}
- **"Know 2,500 characters and you can read 98% of a text"**: what you recognise is characters, not words and meanings, and it depends on the text (chapter 7). {#l6}
- **"Simplified characters raised literacy"**: literacy did rise, but mass education and literacy campaigns happened at the same time, and the share due to simplification itself is hard to separate (chapter 6). {#l7}

### Did not hold up {#h.no .sub3}

- **"Chinese characters are pictograms, pictures"**: pictographs are a small minority, and in standard script you can no longer see what they drew (chapters 1 and 5). {#l8}
- **"Characters express meanings directly, without language"**: characters record the morphemes and syllables of Chinese (chapter 1). {#l9}
- **"Stopping the dagger-axe is martial" is the original meaning of &#x6B66;**: it is an old moral argument; in the early script, &#x6B62; is a foot (chapter 2). {#l10}
- **"Chinese characters cannot go into computers"**: this 1980s worry was settled by encoding standards and input methods (chapter 9). {#l11}

Now the frontier. Each item gives its date and source, in three groups: established facts, things done or demonstrated, and one party's claims.

### Established {#h.est .sub3}

- In June 2013 the State Council published the *Table of General Standard Chinese Characters*, 8,105 characters in three levels (3,500 / 3,000 / 1,605), replacing the 1988 list and several other tables. The levels on this page come from Unihan's kTGH field, and the three counts agree. {#e1}
- The 2022 edition of the national standard GB 18030 came into force on 1 August 2023 and requires Chinese information products to support a larger character set, including every character of the 2013 table; GB 18030 maps one-to-one onto Unicode. {#e2}
- Unicode's unified ideographs keep growing: the Unihan data files used on this page (version 18.0, July 2026) contain {=ch9.total} unified ideographs, in the basic block, Extension A and the second and third planes. New characters come mainly from old books, dialects and names, through proposals from each region gathered and reviewed by the IRG. {#e3}

### Done or demonstrated {#h.demo .sub3}

- Computers have helped oracle-bone research for years: automatic rejoining of fragments, searching and classifying graphs. In 2024 a research team used an image-generation model (a diffusion model) to propose possible later forms for undeciphered oracle-bone graphs, as clues for decipherment (published at the 2024 meeting of the Association for Computational Linguistics, ACL). Results of this kind are "candidates"; an actual decipherment still has to be argued by specialists from the contexts in which the graph appears. {#d1}
- In 2016 the National Museum of Chinese Writing and other bodies announced rewards for research that deciphers unknown oracle-bone characters, reportedly 100,000 yuan per character; a few new decipherments have won awards since. This shows how hard decipherment remains: of more than four thousand graphs, only a thousand or so have accepted readings (chapter 5). {#d2}

### One party's claims and interpretations {#h.claim .sub3}

- **"Character amnesia"**: people who type a lot and write little by hand find they cannot recall how to write characters. Many people report this, and some surveys and experiments report a decline in handwritten recall; but how large the decline is, and whether it affects reading, varies between studies, and cause is hard to establish. {#c1}
- **Writing and reading**: some researchers argue that reading characters depends more than alphabetic reading on motor memories formed in writing, so that among Chinese children copying and writing skill is more closely tied to reading (for example the report by Tan Li Hai and colleagues in *PNAS* in 2005). The claim has supporting data and dissenting views, and is under discussion. {#c2}
- **Characters and thinking**: one often hears that learning characters makes people better at spatial thinking or mathematics. There is at present no reliable evidence that a writing system by itself produces such general differences in ability; differences in children's maths results between countries have many educational and cultural explanations. {#c3}

## Meeting a character you do not know {#ch11}

::: strings
toc: Reading a new character
:::

Put the earlier chapters to work: when you meet a character you do not know, try these steps in order. Take &#x6DD9; as the example (in &#x6EAA;&#x6C34;&#x6DD9;&#x6DD9;, "the brook gurgles").

{.qs}
- **Find the meaning part first.** On the left is &#x6C35;: the character probably has to do with water (chapter 4). {#q1}
- **Then find the sound part, but do not trust it fully.** On the right is &#x5B97; *zōng*, so the reading is probably something in *-ong*. Among the 13 well-known families of chapter 3, about half the characters share the sound part's syllable (fewer among compounds in general), and sharing only the rhyme is common too. &#x6DD9; is in fact read *cóng*: "same rhyme only". {#q2}
- **Look at the word it is in.** &#x6DD9;&#x6DD9; is reduplicated and follows &#x6EAA;&#x6C34; "brook", so it is almost certainly a word imitating the sound of water (chapter 7: knowing characters is not knowing words, and the other way round, words help you know characters). {#q3}
- **Look it up.** If you can read the sound part, try typing its pinyin; if not, use handwriting input, or look it up under the radical &#x6C35; plus 8 remaining strokes (chapters 4 and 9). {#q4}
- **Do not trust "taking a character apart to tell a story".** Taking a character apart and inventing a reason is a fine memory aid, but not necessarily the character's history; "stopping the dagger-axe is martial" is the example (chapter 2). {#q5}

Two more. &#x9A90;: horse &#x9A6C; plus &#x5176; *qí*, read *qí*, a fine horse; here the sound part is exact. &#x77A5;: &#x655D; *bì* on top, &#x76EE; "eye" below, read *piē*, "to glance"; the sound part gives only a clue of the lip-sound kind, *b*/*p*, the meaning part tells you it has to do with the eye, and the phrase &#x77A5;&#x4E86;&#x4E00;&#x773C; "took a glance" makes it clear at once.

In one sentence: Chinese characters are not thousands of pictures but a system that writes Chinese with a few hundred components and the help of sound; the meaning part gives you a class, the sound part gives you a reading blurred by time, and what finally lets you understand is the word and the sentence the character sits in. {#sum .sum}

::: footer
**Sources.** Xu Shen, *Shuowen Jiezi* (about 100 CE, presented 121), with Duan Yucai's commentary. Qiu Xigui, *Wenzixue gaiyao* (Commercial Press, 1988; English translation *Chinese Writing*, 2000). Tang Lan, *Guwenzixue daolun*, 1935; Chen Mengjia, *Yinxu buci zongshu*, 1956. J. DeFrancis, *The Chinese Language: Fact and Fantasy*, University of Hawaii Press, 1984; *Visible Speech: The Diverse Oneness of Writing Systems*, 1989. Zhou Youguang, on the phonetic function of sound components in modern characters, *Zhongguo Yuwen*, 1978. W. G. Boltz, *The Origin and Early Development of the Chinese Writing System*, 1994. I. J. Gelb, *A Study of Writing*, 1952. T. S. Mullaney, *The Chinese Typewriter: A History*, MIT Press, 2017. S. Dehaene, *Reading in the Brain*, 2009. L. H. Tan et al., Reading depends on writing, in Chinese, *PNAS* 102(24), 2005. *List of Frequently Used Characters in Modern Chinese*, 1988. *Table of General Standard Chinese Characters*, State Council, 2013. *General List of Simplified Characters*, 1964, republished 1986. *Scheme for Simplifying Chinese Characters*, 1956. *Table of Chinese Character Radicals* (GF 0011-2009), 2009. GB 2312-1980; GB 18030-2022. The Unicode Standard and the Unicode Han Database (Unihan, UAX #38), version 18.0 data files, 2026. Yuen Ren Chao, *The Lion-Eating Poet in the Stone Den*.

**Data and models.** Character readings (kMandarin, kHanyuPinlu, kTGHZ2013), stroke counts (kTotalStrokes), radicals (kRSUnicode), simplified–traditional pairs (kSimplifiedVariant, kTraditionalVariant), the levels of the 2013 table (kTGH), GB 2312 positions (kGB0) and English definitions (kDefinition) are taken from the Unihan 18.0 data files, from which tools/derive.cjs generates hanzi-data.js once. Character frequencies come from Lu Xun, *Call to Arms* (1923, public domain, Project Gutenberg eBook #27166), cleaned as in [[why-a-few-words-do-most-of-the-work|Why a Few Words Do Most of the Work]]; the first 85% of its characters train, the last 15% test. Chapter 3: 13 sound components with hand-picked families, readings from the first kMandarin value. Chapter 4: first-level characters grouped by Kangxi radical and remaining strokes, "average to scan" averaged over characters. Chapter 6: 7 sentences, character-by-character conversion and a longest-match phrase table. Chapter 7: ranks by training frequency, coverage of the test part. Chapter 8: unigram and interpolated bigram models with add-0.5 smoothing. Chapter 9: the Viterbi algorithm, with every first-level character having the reading as a candidate. This essay was written by Claude, Anthropic's AI.
:::
