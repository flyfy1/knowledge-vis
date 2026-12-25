---
lang: en
title: How Many Languages Are There in the World? Why the Counts Differ · A Hands-on Essay
desc: How many languages are there in the world? About 7,000, yet the two main catalogues disagree on over 800. Language or dialect, the oldest, how fast they go.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.kinds: {v}
u.of14: {v} of 14
u.yr: {v} a year
u.ky: {v} thousand years
u.perky: {v} per 1,000 years
u.more: {v} more
u.less: {v} fewer
u.same: the same
u.top: top {v}
u.yi: {v} hundred million
u.mil: {v} million
u.weeks: one every {v} weeks
u.months: one every {v} months
u.none: none
ui.new: New random run
:::

# How Many Languages Are There in the World? Why the Counts Differ {#hero}

::: strings
kicker: Language · Change · A long essay you can play with
:::

We can count the letters of an alphabet, and the chemical elements.<br>Why can't we count languages? {.sub}

**There are about 7,000 languages in the world.** That is spoken and signed languages together, counting those still in use. The linguists' catalogue Glottolog had 6,938 in November 2026, the international code table has 7,016, and *Ethnologue* gives 7,170 for 2026. Add those that nobody speaks any more, or that are only a name in an old source, and the total passes 8,200. Most of that gap is not somebody overlooking a language. It comes from the rules: how well must people understand each other to share one language, does a language count when nobody has it as a mother tongue, are signed and mixed languages in? **So when you see a number, ask first what was counted.** Chapters 1 to 3 cover the numbers and the rules. Chapters 4 and 5 ask why there are so many, and chapters 6 and 7 who speaks them and which is oldest. Chapters 8 to 10 look at how many are falling quiet, how many were never counted, and how some are coming back. {.lead}

This essay was written by an AI. Sources are listed at the end, and where I read only an abstract, or have a figure at second hand, the text says so. On whether a way of speaking is "a language" or "a dialect", I report criteria and what catalogues do, and give no ruling. I try to use the names people use for themselves. Invented data in the models is labelled as such. {.note}

## How many languages are there in the world? {#ch1}

::: strings
toc: How many are there?
:::

About 7,000. It is less like counting apples than like a census: it has a date and a definition, and next year's count will be different. {.law}

Here are five totals. All describe the same planet in 2025 or 2026, and three of them come from one catalogue under three different rules.

::: diagram dg-count keys=dg.count
cap: Figure 1. Five totals, drawn to scale from zero. The three gold bars are Glottolog 5.4, recounted from its data. I counted the blue one from the international code table. The grey one is quoted at second hand.
aria: Five bars. Glottolog, spoken and signed languages in use, 6,938. ISO 639-3, marked as living, 7,016. Ethnologue 2026, 7,170. Glottolog, all spoken languages, 7,685. Glottolog, every kind, 8,243.
use: Glottolog 5.4, in use, with signed
iso: ISO 639-3 codes marked "living"
eth: Ethnologue, 2026 (second-hand)
glo: Glottolog 5.4, spoken, past and present
all: Glottolog 5.4, every kind
:::

Glottolog is a catalogue edited by linguists and published by the Max Planck Institute for Evolutionary Anthropology in Germany. Version 5.4 came out in November 2026. ISO 639-3 is the international standard that gives each language a three-letter code, the kind that phones and libraries use, and an organisation called SIL keeps the register. SIL also publishes *Ethnologue*, which uses the same codes. Its website turns automatic readers away, so I took the figure of 7,170 from Wikipedia, which cites Ethnologue's own announcement.

UNESCO does something different. Its Atlas of the World's Languages in Danger, from 2010, is not a full list: regional experts rated each entry, and it covers only about 2,500 languages that are in danger or recently fell out of use. UNESCO is also preparing a World Atlas of Languages meant to cover them all. According to Wikipedia it was unfinished and offline in September 2026, so I don't use a total from it here.

So "about 7,000" is safe. A figure like "exactly 7,151" makes sense only with a year and a publisher attached.

Signed languages belong in the count. American Sign Language and Chinese Sign Language are not English and Chinese done with the hands: each has its own words and grammar. Glottolog lists 228 signed languages, {=g.sign} of them still in use. These are human languages; for whether animals have language, see [[do-animals-have-language#ch1|Do Animals Have Language?, chapter 1]]. For why there are so many sign languages, and why the catalogues disagree on the number, see [[is-sign-language-universal#ch1|Is Sign Language Universal?, chapter 1]]. {.take}

## Why do the two main catalogues give different numbers? {#ch2}

::: strings
toc: Why the catalogues differ
:::

Two catalogues can have nearly the same total while their entries don't match. The total follows from the rules. {.law}

Glottolog has 8,623 entries at the level of "language". Each has a category: spoken, signed, or pidgin (a makeshift language between groups, for trade say, that nobody has as a mother tongue). Some entries are only a name in an old source, and some turned out to be mistakes. An editor has to decide which of these go into the total. Now you decide.

::: lab ch2-model
model.title: You are the editor: what counts?
model.how: Tick the categories you want in the total and see where it lands. The three buttons are three ready-made rules.
ctl.kinds: Categories in the total
kind.spoken: Spoken, somebody's first language today
kind.sign: Signed, in use today
kind.spokenPast: Spoken or signed, nobody's first language now
kind.pidgin: Pidgins and mixed languages
kind.other: Jargons, ritual registers, invented languages
kind.unsure: Known by name only, or too little data
kind.book: Entries later judged duplicates or mistakes
btn.use: In use only
btn.glotto: Glottolog's own "All"
btn.all: Every entry
cv.aria: A number line from 0 to 9,000 showing your total and three others: the ISO code table, all of Glottolog's spoken languages, and Glottolog's entries of every kind
cv.you: yours
cv.iso: ISO living
cv.glotto: G spoken
cv.all: G all
read.total: Your total
read.iso: Against ISO's 7,016
read.all: Against Glottolog's "All", 8,243
say.zero: Nothing counts, so the total is zero. Tick a category.
say.more: By your rules the world has <em>{n}</em> languages, {d} more than the ISO code table. Nobody started or stopped speaking; only the rules moved.
say.less: By your rules the world has <em>{n}</em> languages, {d} fewer than the ISO code table. Nobody started or stopped speaking; only the rules moved.
say.same: By your rules the world has <em>{n}</em> languages, the same as the ISO code table. The same total does not mean the same entries.
:::

The default rule gives 6,938, only {=o.gap} short of the 7,016 in the ISO code table. The two seem to agree. Match them entry by entry, though, and the picture changes.

::: diagram dg-over keys=dg.over
cap: Figure 2. Two lists of "languages in use" laid over each other; the bar is to scale. Blue is only in the ISO table, green in both, gold only in Glottolog. Matched by code: Glottolog 5.4 against the ISO code table as packaged by Debian in January 2026.
aria: One bar in three parts: 463 only in the ISO table, 6,553 in both, 385 only in Glottolog. Of the 463, Glottolog treats 140 as dialects, holds that 181 are nobody's first language now, and judges 86 to be duplicates or mistakes; 56 are other cases. Of the 385, 329 have no code (71 of them signed languages) and 56 have a code that the ISO table lacks or doesn't list as living.
h: Two lists, laid over each other
both: in both
iso: only in the ISO table:
dialect: a dialect, for Glottolog
past: nobody's first language now
book: a duplicate or a mistake
other: pidgin, too little data, etc.
glo: only in Glottolog:
nocode: no ISO code
othercode: a code not in the list
:::

The totals differ by {=o.gap}, but the lists disagree on **{=o.dis}** entries. The extras on one side cancel the extras on the other, and the total hides both.

Each publishes its rules. Glottolog goes mainly by **mutual intelligibility**, whether speakers can understand each other: a variety that is not mutually intelligible with any other is a language. ISO starts there too, then looks at two more things. Where people only just understand each other, a shared literature or a shared identity can make it one language. Where they do understand each other, long-standing separate names and identities, with standards and literatures of their own, can make it several. (I read the wording of ISO 639:2023 as quoted on the linguistics blog Language Log.)

Somebody has also audited the books. Harald Hammarström, an editor of Glottolog, reviewed *Ethnologue* in 2015. He found hundreds of entries that should go or were missing, and estimated from a sample that a count by mutual intelligibility would come to about 85% of its total. He also said that no comparable work was better. (I read the abstract.) Bear in mind that this is the editor of one catalogue judging another. {.take}

## What is the difference between a language and a dialect? {#ch3}

::: strings
toc: Language or dialect?
:::

One yardstick is whether people understand each other; another is identity and writing. Where the two disagree, a catalogue has to choose. {.law}

Understanding is hard to measure in the first place. It is often lopsided. In a test from 1976, Danes answered 43% of questions about spoken Swedish correctly, and Swedes only 23% about spoken Danish; in reading there was no difference. (I have this from a paper of 2010 that reports the test.) It also fades gradually: each village understands the next, and the two ends don't understand each other. That is a [[how-languages-change#ch8|dialect continuum, and that chapter has twelve villages for you to divide]].

The practical trouble is that for most pairs among thousands of varieties nobody has ever run a test. So some researchers measure words instead. Take 40 core words and work out how many sounds, on average, you must change to turn one side's word into the other's. More changes mean a greater distance. The linguist Søren Wichmann did this in 2019 with 5,800 word lists. The distances tended to bunch in two heaps, with the dip between them at about 51 on a scale of 100 on average, and he proposed drawing the line there. Below are the 14 pairs he gives as examples.

::: lab ch3-model
model.title: One line through 14 pairs
model.how: Bars show the distance between the words. Drag the line: left of it counts as one language, right of it as two. The small print says how many entries each pair has in the ISO table and in Glottolog. Try to find a line that matches all 14 for either of them.
ctl.cut: Draw the line at
lg.one: one language by this line
lg.two: two languages by this line
p.ms: Indonesian / Malay
p.bs: bosanski / hrvatski (Bosnian / Croatian)
p.qu: Quechua: Chachapoyas / Huaylas
p.hi: Hindi / Urdu
p.na: Classical Nahuatl / Nawat (Pipil)
p.de: Standard German / Bernese German
p.ru: Russian / Belarusian
p.da: Danish / Swedish
p.kl: Greenlandic: East / West
p.nv: Navajo (Diné bizaad) / Jicarilla Apache
p.ar: Arabic: Cairo / Morocco
p.zh: Chinese: Dongshan / Fuzhou (both in Fujian)
p.ca: Catalan / Spanish
p.ja: Japanese / Miyako
row: distance {d}; ISO {i}, Glottolog {g}
read.one: Judged one language
read.iso: Matches the ISO table
read.glo: Matches Glottolog
say.line: With the line at {c}, <em>{one}</em> of the pairs count as one language and {two} as two. That matches the ISO table on {iso} of 14 and Glottolog on {glo}. Wherever you put it, no line matches all 14.
:::

Why not? Look at the top two pairs. The Southeast Asian pair is closer in its words, yet both catalogues give it two entries. Bosanski and hrvatski are slightly further apart, yet Glottolog gives them one. The two kinds of Greenlandic are further apart still, and ISO gives them a single code. Don't read much into the score, either: with the line at 0, 13 pairs still match for each catalogue, because both give nearly every pair two entries. Neither catalogue goes by the distance between words; history, writing and names count too. Wichmann adds a warning of his own: the two heaps may partly reflect the borders that linguists already had in mind when they collected the lists. Across his 15 groups of languages the dip falls anywhere from 27 to 73.

Now some of the groups people argue about most, and how many entries each has.

::: diagram dg-same keys=dg.same
cap: Figure 3. The same speech, and how many entries each catalogue has for it, counting only what is in use. In the first two rows ISO's figure counts the members of the macrolanguage of that name (in Chinese, without Literary Chinese), while Glottolog's covers a whole branch: the Chinese one with Dungan and a few heavily mixed varieties, the Arabic one with Maltese and two creoles.
aria: A table. Varieties of Chinese: ISO 18, Glottolog 27. Varieties of Arabic: ISO 28, Glottolog 36. Bosnian, Croatian, Montenegrin and Serbian: ISO 4, Glottolog 1. Norwegian: ISO 2, Glottolog 1. Hindi and Urdu: 2 in both.
iso: ISO
glo: Glottolog
zh: Varieties of Chinese
ar: Varieties of Arabic
bs: Bosn., Croat., Mont., Serb.
no: Norwegian (2 standards)
hi: Hindi and Urdu
:::

- **Chinese.** ISO has separate codes for Mandarin, Yue (Cantonese), Wu, Min Nan and others, with a **macrolanguage** called "Chinese" around them. Glottolog divides more finely. In China the usual description is one Chinese language with many dialects, on the grounds of a shared standard language, script, literature and identity. The linguist Xing Gongwan, for example, made a common standard and a common script conditions for calling two varieties dialects, and said that being able to converse could not be the only test. (That is as reported in 1991 by Victor Mair, who disagrees.) The three are answering different questions. {#v1}
- **Arabic.** Everyday speech in Morocco and in Cairo is very different (58 in the model above), while the written language is shared. Here too ISO codes the spoken varieties separately and puts "Arabic" around them. {#v2}
- **Bosanski, crnogorski, hrvatski, srpski.** Each has its own official name and standard. ISO gives them four codes; Glottolog lists four standard forms under one language. In 2017 more than two hundred people from the four countries signed a Declaration on the Common Language. It called this one language with several centres, and also said that everyone may call it by the name they choose. It drew both support and criticism. (I have not read the declaration itself, only the account on Wikipedia.) {#v3}
- **Norwegian.** It has two official written forms, Bokmål and Nynorsk. ISO gives each a code; Glottolog counts one language. Danish, Swedish and Norwegian speakers follow a good deal of each other's speech, and both catalogues list the three separately. {#v4}
- **Hindi and Urdu.** One is written in Devanagari, the other in a Perso-Arabic script. In the model above their words are 43 apart, inside Wichmann's line at 51. Both catalogues list two. {#v5}

When this essay says "a language", it is only repeating what some catalogue does. What people call their own speech is for them to say, and no distance between words can settle it. {.take}

## Why are there so many languages, and so many in one place? {#ch4}

::: strings
toc: Why so many in one place?
:::

Where the climate lets a small group live on its own, languages tend to be small and close together. Climate explains only part of it. {.law}

Vanuatu is a string of islands in the Pacific. A book published in 2015 counts about 138 indigenous languages there and calls it the country with the highest linguistic density in the world. (I read the abstract.) Some three thousand years ago their ancestors were a single network of dialects. (Glottolog places {=c.vu} languages in use in Vanuatu. Another yardstick, another number.) Papua New Guinea has more: Glottolog places {=c.pg} there. A study from 2019 puts it at over a tenth of the world's languages on less than 0.5% of the land.

::: diagram dg-lat keys=dg.lat
cap: Figure 4. Spoken languages in use by latitude, to scale. Each language counts once, at the single point Glottolog gives it, however large it is. Gold marks the band within 20 degrees of the equator. North is at the top. The bars are not corrected for how much land lies at each latitude.
aria: Bars for every 10 degrees from 80 north to 50 south. The band just south of the equator has the most, 1,839; just north of it, 1,553; 10 to 20 north, 1,119; 40 to 50 north, only 205.
h: Degrees of latitude / languages
eq: equator
:::

Of the world's spoken languages in use, {=l.trop}% have their point within 20 degrees of the equator. One explanation is **ecological risk**. Where rain and harvests are steady all year, a few hundred people can feed themselves and don't depend on others far away. Where winters or dry seasons are long, people need a wider circle, and one way of speaking covers more ground.

That 2019 study compared two explanations using data from the whole world. Climate mattered far more than mountains and rivers, the features that keep people apart. Even so, New Guinea, the eastern Himalaya, West Africa and Mesoamerica have more languages than climate and landscape predict, and nobody is sure why.

Another study simulated Australia with just three rules: groups fill empty land, rainfall sets how many people it can feed, and a group that grows too big divides. On average the model produced 406 languages; the number on record is 407. It explained a little over half of the pattern on the map. (I read the abstract and the press release.) The authors say that a formula built on rainfall won't work everywhere.

All of this is correlation and simulation. It can account for a continent's total, but not for why one group of islands has 138 rather than 40. How people regard their own speech, whom they marry and who has conquered them are not in the formula. {.take}

## How does one language become many? {#ch5}

::: strings
toc: How languages multiply
:::

Languages divide, and languages fall out of use. A small difference between the two rates makes a large difference after a few thousand years. {.law}

Some people move across a river. They visit less, the two ways of speaking drift, and in the end neither side can follow the other. [[how-languages-change#ch3|Why Languages Change]] explains the drift and how linguists work back to the ancestor, and also [[how-languages-change#ch9|why words make a poor clock for dating a split]]. Here we only count. Suppose every language has some chance of dividing and some chance of falling silent. What happens?

Vanuatu's 138 came from one network of dialects some three thousand years ago. If languages only divided and none were lost, doubling about every {=v.dbl} years would be enough. No great speed is needed.

::: lab ch5-model
model.title: A hundred languages, five thousand years
model.how: We start with 100 invented languages, each with the same chance of dividing or falling silent. Look at the default, then set the two rates equal and try several random runs. The upper chart is the total. The lower one shows how many descendants each surviving ancestor has, largest first.
ctl.b: Dividing
ctl.d: Falling silent
ctl.t: Time passed
cv1.aria: Line chart of the number of languages over time: the gold line is this run, the dashed line the average, and the pale band holds roughly 95% of runs
cv1.x: thousand years
cv2.aria: Bar chart of how many descendants each surviving ancestor has today, largest first
cv2.x: surviving ancestors, largest first
read.now: Languages now
read.mean: Average expected
read.gone: Ancestors with none left
read.top: Six largest groups hold
say.zero: This time nothing is left. The average is still {m}; an average describes many runs, not this one.
say.still: Nothing has changed yet: still <em>100</em> languages.
say.grow: Dividing outpaces falling silent, so the average climbs to {m}. This run has <em>{n}</em>, and {g} of the first 100 have no descendants.
say.even: The two rates are equal, so the average stays at 100. This run has <em>{n}</em>, and {g} of the first 100 have no descendants. The total can hold steady while its members are replaced.
say.shrink: Falling silent outpaces dividing, so the average drops to {m}. This run has <em>{n}</em>, and {g} of the first 100 have no descendants.
:::

With the default settings the average climbs from 100 to {=b.mean}. Yet on average {=b.gone}% of the ancestors still leave no descendants at all. This is a **birth–death process**, the same arithmetic by which [[how-a-reactor-stays-critical#ch2|most chains of neutrons in a reactor die out early]].

Today's languages are spread out like this too, only less evenly. Glottolog's spoken languages in use fall into {=f.n} families, and {=f.single} of those have a single language left, like Basque between Spain and France. The six largest hold {=f.top}% of all languages. In the model the six largest hold about {=b.top}% on average. The gap suggests that "the same chance for everyone" is wrong: some peoples spread much further, [[why-farming-began#ch9|with farming]], by sea or by conquest.

How many languages were there at the most? A study in *Science* in July 2026 made an estimate from population figures and data on small societies. It suggests about 4,500 to 6,200 languages twelve thousand years ago and a peak between three thousand and one thousand years ago, perhaps in the tens of thousands. The number then fell as states and empires grew. (I read the abstract and the institute's press release.) The authors call it a coarse reconstruction and not a prehistoric census, and it depends on what is assumed about the size of early groups.

The model has no contact in it. Real languages borrow from each other and blend into new ones, and people can speak several at once. {.take}

## Do half the world's people speak only a few languages? {#ch6}

::: strings
toc: Who speaks what
:::

A few languages have hundreds of millions of speakers, while the speakers of most would not fill a small city. But who is in the "top ten" depends, once again, on how you group. {.law}

::: diagram dg-size keys=dg.size
cap: Figure 5. The 5,535 languages with a speaker count in LinguaMeta, an open data table from 2024, grouped by size and drawn to scale. It mixes sources and years, includes second-language speakers for large languages, and has some plain mistakes, so use it only for the rough shape.
aria: Bars. Fewer than 100 speakers, 349 languages; 100 to 1,000, 790; 1,000 to 10,000, 1,475; 10,000 to 100,000, 1,394; 100,000 to a million, 1,082; over a million, 445.
h: Speakers / languages
a: under 100
b: 100–1,000
c: 1,000–10,000
d: 10,000–100,000
e: 100,000–1 m
f: over 1 m
:::

Nearly half the languages in the table ({=s.small}%) have fewer than ten thousand speakers. At the other end, take *Ethnologue*'s 2026 figures for native speakers and add them up from the largest. By the 22nd language you have about 4.16 billion people, roughly half the world. (The figures are from a list on Wikipedia; the sum is mine.) A few giants and a long tail look much like [[why-a-few-words-do-most-of-the-work#ch1|the few words that do most of the work]], though the causes are different.

Still, "half the people speak so many languages" depends on where you cut. India's census shows this more openly than any other I know. In 2011 its workers asked everyone for their mother tongue. Their instructions said not to decide whether an answer was a dialect of something else, not to argue, and to write it down as given. They came back with **19,569** names. Tidied up, those became 1,369 mother tongues. Of these, 270 had ten thousand speakers or more, and they were grouped into **121** languages. The same people and the same census gave four numbers.

::: lab ch6-model
model.title: India 2011: who is at the top?
model.how: Switch between the two groupings, then drag the rank. How many do you need for half the population? These are all first languages, and each person counts once.
ctl.cut: Grouping
ctl.n: Take the
opt.lang: Languages, as grouped
opt.mother: Mother tongues, as answered
n.hindi: Hindi
n.bengali: Bengali
n.marathi: Marathi
n.telugu: Telugu
n.tamil: Tamil
n.gujarati: Gujarati
n.urdu: Urdu
n.bhojpuri: Bhojpuri
n.kannada: Kannada
n.odia: Odia
n.malayalam: Malayalam
n.punjabi: Punjabi
n.assamese: Assamese
read.share: Share of all India
read.half: Needed for half
read.hindi: People counted as "Hindi"
say.over: The top <em>{n}</em> together make {s} of the population, more than half. With this grouping it takes at least {h}.
say.under: The top <em>{n}</em> together make {s} of the population, less than half. With this grouping it takes at least {h}.
:::

With the grouped languages, two are enough for half. With the mother tongues people named, it takes five. Most of the difference is "Hindi": 528 million people after grouping, of whom 322 million answered "Hindi". The rest gave one of {=h.other} other names listed separately, such as Bhojpuri, Rajasthani or Chhattisgarhi, or a smaller one, and the census files them under Hindi. Maithili used to be filed there too and now has its own line.

World rankings work the same way. "Chinese" or "Mandarin", one Arabic or dozens, first language only or anyone who can speak it: change one of these and the table changes. Settle those three before asking for the most spoken language in the world. {.take}

## What is the oldest language in the world? {#ch7}

::: strings
toc: The oldest language
:::

There isn't one. What can be dated is writing, not speech, and almost every spoken language continues an earlier one, back beyond any record. {.law}

Common answers are Sumerian, Egyptian, Sanskrit, Tamil, Chinese, Hebrew and Basque. They are really answers to different questions.

::: diagram dg-old keys=dg.old
cap: Figure 6. Where four languages come from; schematic, not to scale. A dot marks the first surviving writing. Late writing does not make a language young. The signed language at the bottom has no earlier stage: it really is new.
aria: Four horizontal lines. A was written down early, B late and C never, and all three lines run from the far left to today. D, a new signed language, is a short line that begins close to today.
then: tens of thousands of years ago
now: today
a: A: written down early
b: B: written down late
c: C: never written down
d: D: a new signed language
k1: spoken, no record
k2: written record
:::

**"The first to be written down" has an answer.** Sumerian cuneiform and Egyptian hieroglyphs both appeared towards the end of the fourth millennium BC, more than five thousand years ago, and which came first is hard to say. The oldest surviving Chinese texts are the [[how-lost-scripts-are-read#ch8|oracle bones, from about 1250 BC]]. Nobody today has Sumerian or ancient Egyptian as a mother tongue.

**"The longest in continuous use" depends on what counts as continuous.** Of a well-known English prayer as it was written a thousand years ago, most English speakers today [[how-languages-change|recognise only one word]]. Most recent reconstructions give Old Chinese no tones, and clusters of consonants at the start of words. Greek has moved more slowly: one scholar judged Homer's Greek probably closer to today's spoken Greek than twelfth-century English is to today's English. (The last two are from Wikipedia.) The names stayed while the languages changed, some faster than others. Giving both ends the same name is a matter of history, not a measurement. In 2023 *Scientific American* asked several scholars and got no single answer. One, a professor of South Asian studies at the University of Pennsylvania, chose Sanskrit, and added that there are "bragging rights" in being the oldest.

**"The one that never changed" does not exist.** [[how-languages-change|Every generation learns the language afresh, and changes it in the learning]]. Basque has no known relatives. That means that no relatives survived or left a trace we can recognise; it does not make Basque older.

The **youngest** languages, on the other hand, can be found. In the Al-Sayyid Bedouin village in the Negev in Israel, inherited deafness is common, and the community developed a signed language of its own. When researchers described it in 2005 it was about seventy years old. Within one generation it had a regular word order, unlike that of the spoken languages around it or the other signed language in the area. (I read the abstract.) The beginnings of spoken languages are out of sight. The beginning of this one is within family memory.

When people first began to speak is not settled. Speech leaves no fossils, only indirect evidence. {.take}

## How fast are languages disappearing? {#ch8}

::: strings
toc: How fast do they go?
:::

"A language dies every two weeks" is repeated everywhere, but no count supports it. The counted rates are several times slower, though they may well rise. {.law}

::: diagram dg-rate keys=dg.rate
cap: Figure 7. Three rates in languages a year, to scale. The first two rest on counts; the third is the popular saying.
aria: Three bars: the Catalogue of Endangered Languages, 2013, about 3.5; Simons, 2019, about 9; "one every two weeks", about 26.
a: Endangered Languages Catalogue, 2013
b: Simons, 2019
c: "\"One every two weeks\""
:::

- **About 3.5 a year.** In 2013 the team behind the Catalogue of Endangered Languages looked back at languages known to have lost their last speakers. They found 3.5 a year on average, about one every four months, and the same pace throughout the last forty years. "One every two weeks", they wrote, is not supported. (I read the abstract.) This way of counting runs low, because a language whose end nobody recorded is not in it. {#r1}
- **About 9 a year, or one every forty days.** In 2019 Gary Simons also included languages that children no longer learn, as bound to fall silent, and arranged the losses by date. He found the rate rising, and expected it to reach one every two weeks only by the middle of next century. (I read the abstract.) {#r2}
- **One every two weeks.** According to an article by the Rosetta Project, the source is hard to trace. The figure was probably worked out from estimates that the linguist Michael Krauss published in 1992. He did not say it himself, and a book in 2000 repeated it. {#r3}

How many fewer there will be in 2100 depends mostly on which rate you believe.

::: lab ch8-model
model.title: By 2100
model.how: We start from the 7,016 languages in the ISO table and run the 74 years from the start of 2027 to the end of 2100. Try the three buttons first, then set the rate yourself and how much it grows each year.
btn.elcat: 3.5 a year, steady
btn.simons: 9 a year, slowly rising
btn.slogan: One every two weeks, steady
ctl.r: Rate at the start
ctl.g: Growth per year
cv.aria: Line chart from 2027 to the start of 2101: the number of languages that are still somebody's first language, falling at the rate you set; a dashed line marks a forecast of 1,500 fewer
cv.brom: 1,500 fewer (forecast of 2022)
read.lost: Fallen silent in 74 years
read.left: Left at the end of 2100
read.every: At the start
read.end: By 2100
say.zero: The rate is zero, so none are lost and there are still 7,016.
say.all: At this rate <em>all 7,016 are silent</em> before the end of 2100. No study predicts that; it shows that a rate can't keep growing in proportion for ever.
say.under: At this rate there are <em>{l}</em> fewer, or {p}. That is below the "at least 1,500" of the 2022 study.
say.over: At this rate there are <em>{l}</em> fewer, or {p}. That reaches the "at least 1,500" of the 2022 study.
:::

The three buttons give {=x.elcat}, {=x.simons} and {=x.slogan}. Starting from the other catalogue would hardly change them, while changing the rate makes a sevenfold difference. The growth of 0.8% a year behind the middle button is my own conversion of two dates in Simons's abstract, not his figure. Nor do the sources all count the same thing. Simons includes languages that children no longer learn, and the 1,500 on the dashed line was worked out for 6,511 spoken languages. On one chart they allow only a rough comparison.

In 2022 Lindell Bromham and colleagues took another route. For 6,511 spoken languages they looked at whether children were still learning each one, then worked forward a generation at a time. If nothing is done, they concluded, the rate of loss could triple within forty years, and by the end of the century at least 1,500 languages would have no first-language speakers. They also found that languages are more often under threat where the road network is denser and where people spend more years at school. That is a correlation and does not show that roads or schooling are the cause. What the authors recommend is bilingual education, not less school.

Here is where things stand now.

::: diagram dg-stat keys=dg.stat
cap: Figure 8. The state of the 6,713 spoken languages in use in Glottolog 5.4; the bar is to scale. Another 11 have no rating. The scale merges several systems, and what it mainly tracks is which generations still speak the language. Signed languages are not shown: 52 of the 228 have not been rated at all.
aria: A bar in five parts with figures: not threatened 2,620; threatened 1,598; shifting 1,769; grandparents only 419; very few elders 296.
a: not threatened
b: threatened: not every child learns
c: shifting: parents know, few children do
d: only grandparents speak it
e: only a few elders are left
:::

Every one of those numbers is made of people. A study published in 2021 surveyed 6,190 secondary-school students in Papua New Guinea who between them had 392 different indigenous languages. Of their parents 91% were fluent, and of the students 58%. Yet of the students who were fluent, 88% meant to teach the language to their own children. Often nobody has stopped caring. The parents come from different villages, or school and work need another language. [[how-a-home-language-gets-lost#ch7|How a family loses or keeps a language over three generations]] has an essay of its own, which also has a model of [[how-a-home-language-gets-lost#ch9|whether one of two competing languages must win]].

Words matter here too. UNESCO's atlas of 2010 records that calling a language "extinct" had offended people who were working to bring theirs back. Many communities say that their language is sleeping, because a sleeper can wake. For why translation software is worse at languages with few speakers, see [[how-machine-translation-works#ch8|How Does Google Translate Work?, chapter 8]]. {.take}

## How many languages have never been counted? {#ch9}

::: strings
toc: Never counted?
:::

The more two lists overlap, the less they seem to have missed. That holds only if neither list copied from the other. {.law}

In 2017 two linguists from Lund University in Sweden published a description of Jedek, a language of the Malay Peninsula with about 280 speakers. Anthropologists had already worked in the village. The linguists had come to study a neighbouring language, Jahai, and noticed that a large part of the village spoke something else. As one of them put it, Jedek is "not a language spoken by an unknown tribe in the jungle". Nobody had asked the right question.

Signed languages are missed more often. UNESCO's 2010 atlas says that it does not deal with them, apart from some in Africa. Among the languages that Glottolog lists and ISO has no code for are several local signed languages.

Can we estimate how many are still missing? People who count fish have a method. Net some, mark them, put them back and net again. The more marked fish in the second net, the smaller the pond. This is called **capture–recapture**, and two lists can stand in for the two nets.

::: lab ch9-model
model.title: Two incomplete lists
model.how: This invented world has exactly 1,000 languages, one per square. Each of two lists finds some of them. See how good the default estimate is, then let list B copy from list A, or add languages that are hard for anyone to find.
ctl.a: List A can find
ctl.b: List B can find
ctl.c: B copies from A
ctl.h: Hard to find
cv.aria: A grid of 40 by 25 squares, one per language, coloured by whether it was found by A, by B, by both or by neither; the hard-to-find languages fill the top rows
lg.a: only A
lg.b: only B
lg.m: both
lg.z: neither
read.seen: Found by the two together
read.both: On both lists
read.est: Estimated total
read.exp: Estimate without luck
say.fair: The estimate is <em>{e}</em>; the truth is 1,000. Each list searched on its own, so only luck moves the estimate, and it doesn't lean to one side.
say.copy: The estimate is <em>{e}</em>; the truth is 1,000. B copied from A, so the overlap grew and the search looks nearly finished. Without luck the estimate would be {x}.
say.hard: The estimate is <em>{e}</em>; the truth is 1,000. Both lists tend to miss the hard ones, and the formula can't see them. Without luck the estimate would be {x}.
say.both: The estimate is <em>{e}</em>; the truth is 1,000. Copied entries and languages that both lists miss pull it down. Without luck it would be {x}.
:::

When the lists are independent, the method is surprisingly good. Once B copies from A, or some languages are hard for everybody to find, the estimate comes out too low, and it looks more certain as well. Real catalogues do both. They consult each other, and they miss the same places, where nobody has gone to ask.

That is why I have not run it on the two catalogues of chapter 2. Most of the {=o.dis} entries on which they differ are differences of classification, not languages that somebody failed to find. The formula would return a precise number that means nothing.

It can go wrong the other way too. If two lists shared out the work, one taking Africa and the other Asia, they would hardly overlap, and the estimate would be far too high. {.take}

## Can AI and revival projects keep languages in use? (December 2026) {#ch10}

::: strings
toc: Frontier: records, revival, AI
:::

Machines can now transcribe far more languages than before. Whether a language lasts still depends on people speaking it at home and at school. {.law}

**A sleeping language can wake.** The Wampanoag people of Massachusetts have a language, Wôpanâak, that was nobody's mother tongue for more than a century. It left many documents from the seventeenth and eighteenth centuries, and a Bible printed in the 1660s. In 1993 Jessie Little Doe Baird co-founded a project to bring it back, and rebuilt its grammar from those texts and from related languages. Her daughter, born in 2004, grew up speaking it. By 2025 at least five hundred people had taken classes, and Baird thought that probably nine could bring others along. Going from no speakers to nine people who can help others learn took thirty years.

**Machines that transcribe.** In November 2025 Meta released a speech recognition system that covers more than 1,600 languages, over 500 of which had never had any. Measured against 7,016, that is about {=a.asr}%. The authors report large gains over earlier systems, above all where data are scarce. That is their own evaluation, I read only the abstract, and "covered" does not mean that it works well.

**Whose voice is it?** In May 2026 *IEEE Spectrum* reported on a synthetic voice for te reo Māori, built from seven hours and forty-five minutes of recordings by Ngaringi Katipa, who agreed to lend the voice. By ordinary property rules it belongs to the speaker; in a Māori view it belongs to the collective. The team decided not to release the model and is talking with three iwi (tribes) about who should be its guardian. Once the technical problem is solved, questions like this one are only beginning.

**What is not settled.** Whether there really were tens of thousands of languages at the peak. Why New Guinea has more than its climate predicts. Why distances between words fall into two heaps. Whether machines that transcribe help children to speak: I found no long-term controlled study.

This chapter was written on 24 December 2026, and its numbers will date quickly. The model that wrote it is itself at ease in only a small share of the world's languages. {.take}

## What should you ask when someone says how many languages there are? {#ch11}

::: strings
toc: Three questions to ask
:::

Three questions take apart almost any figure you meet. {.law}

1. **How was one language cut from the next?** By understanding, by identity and writing, or from an official list. The catalogues differ most on the groups people argue about. {#q1}
2. **Who counts as using it?** First-language speakers or also those who learned it; languages that nobody grew up with but some are learning; signed languages and pidgins, in or out. {#q2}
3. **Which year, which edition, and how do they know?** By counting, by asking, or by projecting. {#q3}

Try them on two familiar sentences.

"There are 7,170 languages in the world." That is *Ethnologue*'s figure for 2026. It is cut by its own codes and rests on its editors' judgement. Take Glottolog's spoken and signed languages in use, and you get 6,938. "About 7,000" is a perfectly good way to put it.

"A language dies every two weeks." Ask the third question: how do they know? Nobody has counted that. You could say instead: "In recent years, somewhere between three and nine languages a year have lost, or are bound to lose, their last first-language speakers, and the rate may well rise." It is less of a slogan, but it can be defended.

If you'd like to try this yourself, look up what your own family speaks. Search for its name on glottolog.org, see what it is filed under and what its neighbours are, then ask the oldest person at home whether they agree.

Languages are not hard to count because people have been careless. The speakers keep moving house, marrying and raising children, and the borders move with them. What you can count is one day, by one rule. {#sum .sum}

::: footer
**Catalogues and data.** Hammarström, Forkel, Haspelmath and Bank, <a href="https://glottolog.org" rel="noopener">Glottolog 5.4</a> (2026, Max Planck Institute for Evolutionary Anthropology, <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a>). The totals by category, state, latitude and family, and the match with the code table, are my own counts from its <a href="https://github.com/glottolog/glottolog-cldf" rel="noopener">CLDF data</a>, and any mistakes in them are mine. The ISO 639-3 code table (registration authority: SIL) is from <a href="https://salsa.debian.org/iso-codes-team/iso-codes" rel="noopener">Debian iso-codes 4.20.1</a>; I counted individual languages marked as living. The members of the macrolanguages are from <a href="https://en.wikipedia.org/wiki/ISO_639_macrolanguage" rel="noopener">Wikipedia</a>, and the groups by speaker numbers from <a href="https://aclanthology.org/2024.lrec-main.921/" rel="noopener">LinguaMeta</a> (Ritchie and others, 2024, CC BY 4.0, partly from CC BY-SA sources). Ethnologue's 7,170 for 2026 is quoted from <a href="https://en.wikipedia.org/wiki/Ethnologue" rel="noopener">Wikipedia's article on it</a>, and its numbers of native speakers from <a href="https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers" rel="noopener">Wikipedia's list</a>. The state of the World Atlas of Languages is <a href="https://en.wikipedia.org/wiki/UNESCO_Atlas_of_the_World%27s_Languages_in_Danger" rel="noopener">as given on Wikipedia</a>.

**Language and dialect.** The criteria of ISO 639:2023 as quoted on <a href="https://languagelog.ldc.upenn.edu/nll/?p=65136" rel="noopener">Language Log, 2024</a>. <a href="https://glottolog.org/glottolog/glottologinformation" rel="noopener">Glottolog's criteria</a>. Hammarström, <a href="https://www.cambridge.org/core/product/3CDA57EDED8505486E2A9CA411C0076E" rel="noopener">Language, 2015</a> (abstract). Wichmann, <a href="https://aclanthology.org/J19-4007/" rel="noopener">Computational Linguistics, 2019</a>. Maurud's test of 1976 as reported by Gooskens and others, <a href="https://www.let.rug.nl/gooskens/pdf/publ_speechcom_2010.pdf" rel="noopener">Speech Communication, 2010</a>. The Declaration on the Common Language <a href="https://en.wikipedia.org/wiki/Declaration_on_the_Common_Language" rel="noopener">as given on Wikipedia</a>. How Chinese is usually described: Victor Mair, <a href="http://sino-platonic.org/complete/spp029_chinese_dialect.pdf" rel="noopener">Sino-Platonic Papers 29, 1991</a>; Wikipedia, <a href="https://en.wikipedia.org/wiki/Varieties_of_Chinese" rel="noopener">Varieties of Chinese</a>.

**Diversity and history.** François and others (eds), <a href="https://openresearch-repository.anu.edu.au/items/d169c7da-6482-41cd-b00a-2d8f6be8133c" rel="noopener">The Languages of Vanuatu, 2015</a> (summary). Hua and others, <a href="https://doi.org/10.1038/s41467-019-09842-2" rel="noopener">Nature Communications, 2019</a>. Gavin and others' model of Australia, 2017, <a href="https://www.eurekalert.org/news-releases/644462" rel="noopener">press release</a> and abstract. Blasi and others, <a href="https://doi.org/10.1126/science.adx4343" rel="noopener">Science, 2026</a> (abstract), and <a href="https://www.mpg.de/26871018/the-lost-golden-age-of-language-diversity" rel="noopener">press release</a>. Sandler and others, <a href="https://doi.org/10.1073/pnas.0405448102" rel="noopener">PNAS, 2005</a> (abstract). The oldest language: <a href="https://www.scientificamerican.com/article/whats-the-worlds-oldest-language/" rel="noopener">Scientific American, 2023</a>; <a href="https://www.history.com/articles/oldest-language" rel="noopener">History.com, 2025</a>. Old Chinese and Greek: Wikipedia, <a href="https://en.wikipedia.org/wiki/Old_Chinese" rel="noopener">Old Chinese</a> and <a href="https://en.wikipedia.org/wiki/Greek_language" rel="noopener">Greek language</a>.

**Speakers.** Census of India 2011, <a href="https://cdn.downtoearth.org.in/library/0.58521300_1530794876_census-of-india-2011.pdf" rel="noopener">language tables, C-16</a>. Kik and others, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8179190/" rel="noopener">PNAS, 2021</a>. Bromham and others, <a href="https://doi.org/10.1038/s41559-021-01604-y" rel="noopener">Nature Ecology &amp; Evolution, 2022</a>. Simons, <a href="https://journals.linguisticsociety.org/proceedings/index.php/PLSA/article/view/4532" rel="noopener">2019</a> (abstract). Campbell and others, <a href="https://scholarspace.manoa.hawaii.edu/items/2cfa2b49-3f27-45fe-ac4a-8afad8724274" rel="noopener">2013</a> (abstract); on the origin of "every two weeks", <a href="https://rosettaproject.org/blog/02013/mar/28/new-estimates-on-rate-of-language-loss" rel="noopener">the Rosetta Project</a>. UNESCO, <a href="https://commons.wikimedia.org/wiki/File:ISBN_9789231040962_UNESCO_Atlas_of_the_world's_languages_in_danger_-_Third_edition_2010_-_187026eng.pdf" rel="noopener">Atlas of the World's Languages in Danger, 2010</a>. Jedek: <a href="https://www.lunduniversity.lu.se/article/listen-unknown-language-discovered-southeast-asia" rel="noopener">Lund University</a>. Wôpanâak: <a href="https://www.saturdayeveningpost.com/2025/12/spoken-word/" rel="noopener">Saturday Evening Post, 2025</a>. <a href="https://arxiv.org/abs/2511.09690" rel="noopener">Omnilingual ASR</a> (abstract). The Māori voice: <a href="https://spectrum.ieee.org/indigenous-ai-voice-models-maori" rel="noopener">IEEE Spectrum, 2026</a>.

**Models.** Chapter 2 uses the actual numbers of Glottolog entries. The distances in Chapter 3 are from Wichmann's table 2; I looked up the entries in both catalogues myself. Chapter 5 is an invented birth–death process in which every language has the same chances and none are in contact. Chapter 6 uses census figures. Chapter 8 is compound arithmetic, not a forecast. Chapter 9 is an invented world in which a hard-to-find language is one fifth as likely to be listed; it uses Chapman's version of the estimate.

Written by Claude Code (claude-opus-5-6).
:::
