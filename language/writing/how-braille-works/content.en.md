---
lang: en
title: How Does Braille Work? Is It the Same in Every Language? · A Hands-on Essay
desc: How does braille work? Six dot positions make 64 patterns, read by touch. Every language shares the dots, but not what they mean. Letters, numbers and Chinese.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
fig.words: This figure in words
d.none: no dots, a blank cell
d.one: dot {v}
d.many: dots {v}
d.sep: ", "
d.semi: "; "
d.space: blank
u.pct: {v}%
u.pages: {v} pages
u.chars: {v} characters
u.chars2: {v} characters
u.times: {v} times
u.cells: {v} cells
u.forms: {v}
:::

# How Does Braille Work? Is It the Same in Every Language? {#hero}

::: strings
kicker: Language · Writing · A long essay you can play with
:::

How can six dots write every language, and sums, and music? {.sub}

**Braille is read with the fingertips, one cell at a time, usually from left to right.** A cell has six dot positions: 1, 2, 3 down the left column and 4, 5, 6 down the right. Which dots are raised tells you which sign it is. In English, dot 1 alone is *a*, and dots 1 and 2 are *b*. **Braille is not a language, and it is not read the same way everywhere.** Languages share the six dots, and many share most of the letters, but a cell that means *c* in English can be the syllable *u* in Japanese. Chinese braille writes the sounds of Mandarin: first the opening consonant, then the rest of the syllable, then the tone, which some rules leave out. Chapters 1 to 6 cover dots and cells, chapter 7 English contractions, chapter 8 Chinese, chapter 9 other countries, chapter 10 screens and speech, and chapter 11 reads the buttons of a lift. {.lead}

This essay was written by an AI. Sources are listed at the end, and the text says where I read only an abstract or have something at second hand. Every braille cell on the page comes with its dot numbers, every drawn figure has a version in words, and the labs use only buttons and choices, so they work with a keyboard and a screen reader. Dots on a screen can't be felt, though. This page can explain how braille is written; it can't replace learning it by hand. {.note}

## Who invented braille, and why six dots? {#ch1}

::: strings
toc: Who invented it, and why six?
:::

Six dots are few enough to fit under one fingertip and enough to write an alphabet. The idea grew out of a twelve-dot system at a school for blind pupils in Paris. {.law}

First the numbering, because every later chapter uses it.

::: diagram dg-cell keys=dg.cell
cap: Figure 1. The six positions of a braille cell. A large disc is a raised dot, a small ring is a position left flat. Here dots 1, 2 and 4 are raised.
aria: One braille cell, two columns by three rows. The left column holds dots 1, 2 and 3 from top to bottom, the right column dots 4, 5 and 6. Dots 1, 2 and 4 are raised, which is the letter f in English braille.
left: left column
right: right column
eg: Raised: 1, 2, 4. The English letter f
:::

In the early 1800s the books at the Royal Institution for Blind Youth in Paris had ordinary letters pressed up from the paper. Pupils could read them but could hardly write them. In 1821 the school began to use a method by Charles Barbier. With a blunt punch you pressed dots into paper, and the *number* of dots gave the letter's row and column in a table. One letter could take up to twelve dots.

Louis Braille, born in 1809, had entered the school in 1819 and learned Barbier's method with his classmates. In 1829 he published his own. You no longer counted dots; you noticed where they were. Two of the new signs took the room of one of Barbier's. His preface says plainly that the germ of the idea came from Barbier. One complaint about Barbier's letters had been just this: their dots did not fit easily under a fingertip, so reading was slow.

::: diagram dg-rival keys=dg.rival
cap: Figure 2. Three grids, each with all its dots; the spacing is schematic. Left: Barbier, up to 12 dots. Middle: Braille, 6. Right: New York Point, an American system two dots high and one to four wide, which returns in chapter 9.
aria: Three grids side by side. On the left Barbier's system, two columns of up to six dots each, twelve in all. In the middle Braille's cell, two columns of three dots, six in all. On the right New York Point, two rows and at most four columns, eight positions; narrow signs use only one column.
b: Barbier
l: Braille
n: New York Point
b2: up to 12 dots
l2: 6 dots
n2: 1 to 4 wide
:::

You may know another version: Barbier, an artillery captain, invented "night writing" so that soldiers could pass orders in the dark, and later quarrelled with the young Braille. In 2021 the researcher Philippa Campsie went through his books and letters and called the story almost wholly fiction. Barbier had been an army officer, and in 1809 he did recommend a kind of writing to officers in the field, but that one was cut into paper with a knife. When he presented raised dots in 1815, the readers he named were blind people. The name "night writing" comes from a journal article of 1821. The two men met only in 1833, and their letters are friendly. {#p.myth}

::: diagram dg-time keys=dg.time
cap: Figure 3. Dates used in this essay, evenly spaced and not to scale. Squares are events in China, discs are events elsewhere.
aria: A list of dates. 1821, the Paris school tries Barbier's dots. 1829, Braille publishes his six-dot system. 1868, New York Point in the United States. 1878, Modified braille in the United States. 1879, Murray's number braille for the sounds of Peking. 1932, Britain and the United States agree on one English braille. 1953, the New Braille scheme is adopted in China. 2018, China's National Common Braille Scheme takes effect.
y1821: Paris school tries Barbier's dots
y1829: Braille's six-dot system
y1868: US: New York Point
y1878: US: Modified braille
y1879: China: Murray's number braille
y1932: One English braille agreed
y1953: China: New Braille scheme
y2018: China: Common Braille Scheme
:::

Two cautions. The system of 1829 was not quite today's: its later groups of signs also used short dashes, and Braille himself warned that many learners might find the dash difficult. Today's cell has dots only. And Braille did not work alone. He had Barbier's dots and tools, and the help of fellow pupils and teachers. {.take}

## How many patterns can six dots make? {#ch2}

::: strings
toc: How many patterns?
:::

Each position is raised or flat, so six positions give 2 × 2 × 2 × 2 × 2 × 2 = 64 patterns. Leave out the blank and 63 remain. {.law}

It is the arithmetic of computer bits: [[how-everything-becomes-bits#ch1|each extra yes-or-no doubles the count]]. Treat the six positions as six switches and you can [[switches-that-compute#ch3|count through all 64 in binary]] without missing one.

Is 63 enough? For 26 letters, easily. But English also needs digits, capitals and punctuation, and it is handy to have one cell stand for a whole word. That is more than 63 can cover one by one. So braille **uses cells more than once**: the same cell is read differently depending on where it stands. Press the dots and see.

::: lab ch2-model
model.title: Make a braille cell
model.how: The six buttons are the six dots. Press once to raise a dot, again to flatten it. "Next pattern" walks through all 64 in order. English readings follow the Rules of Unified English Braille, Chinese ones the National Common Braille Scheme.
ctl.six: The six dots
dot.d1: dot 1
dot.d2: dot 2
dot.d3: dot 3
dot.d4: dot 4
dot.d5: dot 5
dot.d6: dot 6
btn.next: Next pattern
btn.clear: All flat
btn.all: All raised
read.no: Pattern number
read.same: Patterns with as many dots
read.en: In English braille
read.zh: In Chinese braille
val.no: {v} of 64
val.same: {n} (with {k} raised)
is.letter: the letter {v}
is.digit: {v} after a number sign
is.alone: standing alone, "{v}"
is.group: inside a word, {v}
is.ini: opening consonant {v}
is.fin: syllable ending {v}
is.tone: tone sign: {v}
is.other: no letter, syllable part or tone
sg.comma: comma
sg.semi: semicolon
sg.colon: colon
sg.stop: full stop
sg.excl: exclamation mark
sg.quest: question mark or opening quote
sg.hyph: hyphen
sg.apos: apostrophe
sg.quote: closing quote
sg.cap: capital sign for the next letter
sg.num: number sign, digits follow
sg.g1: grade 1 sign, no contraction follows
sg.pre: a prefix, read with the cell after it
say.cell: You have <em>{d}</em>. In English: {e}. In Chinese: {z}.
say.blank: All six dots flat: <em>a blank cell</em>. English and Chinese braille both use it as the space between words.
:::

Using cells more than once has a price. Almost every pattern means something, so a dot that fails to come up rarely gives nonsense. It gives another letter. Dots 1 and 4 are *c*; lose dot 4 and you have *a*. Readers catch such slips from context. A [[how-qr-codes-work#ch5|QR code]] sets aside part of its squares for repairing errors. Braille doesn't.

Counting the signs of an unknown script tells you roughly what kind it is, [[how-lost-scripts-are-read#ch2|a standard first step in decipherment]]. Braille defeats the test: whatever the language, the count is at most 63.

The lab lists only the main uses of each cell. It leaves out signs built from two or three cells, and the uses in mathematics and computing. There is also eight-dot braille, with one more dot at the foot of each column and 256 patterns, used mostly on electronic devices. {.take}

## What is the pattern in the braille alphabet? {#ch3}

::: strings
toc: The pattern in the alphabet
:::

Learn the ten shapes a to j. Add dot 3 and you have k to t. Add dot 6 as well and you have u, v, x, y and z. {.law}

The letters a to j use only the upper four positions, 1, 2, 4 and 5. The bottom row, dots 3 and 6, is kept free to say which group you are in. So nobody has to learn 26 separate shapes.

::: diagram dg-alpha keys=dg.alpha
cap: Figure 4. The English alphabet in braille, with the raised dots under each cell. Read across a row: the first column is a to j, and the others add dots to the same shape. The w stands by itself in the last column. After chapter 4 of the Rules of Unified English Braille, 2024.
h0: First ten
h1: Add dot 3
h2: Add dots 3, 6
h3: Add dot 6 only
:::

Why isn't w between v and x? The French alphabet had no w when the code was made, and the sign was added later, says the US National Library Service for the Blind and Print Disabled. Barbier's own letter table of 1815 had no w either. French braille today lists it last, after the letters with accents. Its shape is not arbitrary either: it is j plus dot 6.

::: lab ch3-model
model.title: Ten shapes, two extra dots
model.how: Choose a letter from a to j, then decide whether to add dot 3 and dot 6. The left cell is the original shape, the right one the result.
ctl.letter: First ten letters
ctl.d3: Add dot 3
ctl.d6: Add dot 6
read.en: In English
read.fr: In French
say.x0: The letter {l} is <em>{a}</em>, with nothing added. English and French agree.
say.x3: The letter {l} is {a}. Add dot 3 and you get <em>{c}</em>, which is {e}. English and French agree.
say.x36: The letter {l} is {a}. Add dots 3 and 6 and you get <em>{c}</em>: {e} in English, {f} in French.
say.x6: The letter {l} is {a}. Add dot 6 only and you get <em>{c}</em>: {e} in English, {f} in French.
:::

Tick both dots and go from a to j. The first five are u, v, x, y and z. The next five are ç, é, à, è and ù in French, and in English the common words *and*, *for*, *of*, *the* and *with*. The pattern is shared, and each language fills the places left over in its own way. French readings are from World Braille Usage, 2013.

The pattern helps you learn. It is not how people read: with practice a cell is one shape, as a printed letter is, and nobody works it out dot by dot. {.take}

## How does braille write numbers and capital letters? {#ch4}

::: strings
toc: Numbers and capitals
:::

Put a number sign before a to j and they are read as 1 to 9 and 0. Put dot 6 before a letter and it is a capital. {.law}

The number sign is dots 3, 4, 5, 6; the rulebook calls it the numeric indicator. After it, *a* is read as 1, *b* as 2 and *j* as 0, until a space or a sign that can't be part of a number. So 62 takes three cells: number sign, f, b.

::: diagram dg-num keys=dg.num
cap: Figure 5. 62, Braille, and 2 + 2 = 4 in English braille without contractions, with the raised dots under each cell. Plus and equals take two cells each, and each number has its own number sign. After chapters 3, 6 and 8 of the Rules of Unified English Braille.
:::

Then what about "3c"? A *c* straight after the 3 would be read as 33. The rule is to put a cell with dots 5 and 6 before it, which says: a letter follows, not a digit and not a contraction.

Computers use the same trick of a mark that changes how the next signs are read, and so does the caps lock key. It saves patterns. In return it costs an extra cell, and the reader has to remember which state is on.

**Music uses the same six dots.** Braille was a musician, and the title of his 1829 book names music along with words. The music braille used around the world today descends from his. There, the same cells have yet another set of meanings.

This chapter describes English. Elsewhere it differs: the French capital sign is dots 4 and 6, and French mathematical braille has other digits, with 1 written as dot 6 and then dots 1, 6. Chinese has no capitals, and uses dot 6 as a capital sign only for Latin letters. {.take}

## How big are braille dots, and can they be enlarged? {#ch5}

::: strings
toc: How big are the dots?
:::

Dots in a cell stand about 2.3 mm apart, cells about 6 mm, lines about 10 mm. The sizes suit a fingertip and don't grow with the print. {.law}

The specification for braille books of the US National Library Service, in its 2008 version as quoted by the Braille Authority of North America, is precise: a dot is 0.48 mm high and 1.44 mm across at the base.

::: diagram dg-size keys=dg.size
cap: Figure 6. Four cells with their sizes in millimetres; dots and gaps are enlarged by the same factor. Neighbouring dots are 2.34 apart from centre to centre, neighbouring cells 6.2, lines 10.0. Below, one dot from the side. After NLS Specification 800.
aria: The upper part shows four braille cells, two rows of two, with all six dots raised. The left and right dots of a cell are 2.34 millimetres apart, centre to centre. Matching dots of neighbouring cells are 6.2 millimetres apart, and matching dots of neighbouring lines 10.0 millimetres. The lower part shows one dot from the side, a low dome 0.48 millimetres high and 1.44 millimetres wide at the base.
high: 0.48 high, 1.44 wide
side: One dot on the paper, from the side
:::

Print can be made large. Braille isn't. The 2010 accessibility standards of the United States set a range for signs: 2.3 to 2.5 mm between dots and 6.1 to 7.6 mm between cells. However large the letters on a door, the braille beside them stays that size.

**Are blind people born with a finer sense of touch?** The research I found doesn't support "born with". In 2011 Wong and colleagues compared 28 blind and 55 sighted people. Blind participants could feel finer detail with their fingers, but not with their lips, and skilled braille readers did best with the finger they read with. The authors conclude that the gain comes from use, not from blindness itself. In 2008 Legge and colleagues, using charts that people explored with a moving finger, found that braille readers kept a keen touch into old age. How keen it was did not go with how fast they read. I read both papers only as abstracts.

What does the brain do meanwhile? [[how-the-brain-divides-its-work#ch5|Chapter 5 of the essay on how the brain divides its work]] describes a 1997 experiment in which magnetic pulses over the visual cortex made people who had been blind from early life misread braille.

The sizes are American ones. Other countries' standards are close but need not be equal. I found no source for how the figure of 2.34 was first arrived at. {.take}

## Why are braille books so thick? {#ch6}

::: strings
toc: Why are braille books thick?
:::

A braille cell takes {=a.cell} square millimetres whatever it says. A large braille page holds at most {=p.cells} cells, fewer than the characters on many printed pages. {.law}

The formatting rules of the Braille Authority of North America say that books usually go on paper 11½ inches wide and 11 inches high, with 25 lines of at most 40 cells. That is far wider than a normal book. Words can't be split anywhere you like, so lines often end with a few empty cells.

::: lab ch6-model
model.title: How many braille pages does a book need?
model.how: Set the number of printed pages and the characters on each (spaces count), then the cells in a braille line. A page has 25 lines. Line breaks, capital signs and the saving from contractions come from actually setting the first paragraph of Alice's Adventures in Wonderland.
ctl.pages: Printed pages
ctl.chars: Characters per page
ctl.width: Cells per line
ctl.short: With contractions (chapter 7)
bar.print: Print
bar.braille: Braille
read.pages: Braille pages
read.ratio: Compared with print
read.fill: Cells used in each line
say.more: A printed book of {p} pages, set in lines of {w} cells and pages of {k}, needs <em>{n} braille pages</em>, {x} times as many.
say.fewer: A printed book of {p} pages, set in lines of {w} cells and pages of {k}, needs only <em>{n} braille pages</em>, because so little is printed on each page.
say.same: A printed book of {p} pages, set in lines of {w} cells, needs exactly <em>{n} braille pages</em> too.
:::

An English book of 300 pages with 1,800 characters on each needs {=p.40} braille pages in lines of 40 cells without contractions, and {=p.40s} with them. The sheets are large, there are many of them, and the dots must not be crushed, so one novel often comes in several volumes.

The lab counts pages, not thickness. Thickness depends on the paper, the binding, and whether both sides are used. Pictures, tables and page numbers are left out too. The saving is that of one paragraph, {=p.save}% of its cells, contracted with the open-source translation program liblouis. Another text will save more or less. {.take}

## What is contracted braille? {#ch7}

::: strings
toc: Contracted braille
:::

Common words and letter groups shrink to a cell or two. Books in English normally use this contracted braille. It isn't shorthand; it is the standard way to write. {.law}

English braille comes in two forms. Uncontracted braille, or grade 1, spells every letter. Contracted braille, or grade 2, has a fixed set of short forms, mainly of three kinds. **Whole words** (wordsigns): a *p* standing alone means *people*. **Letter groups** (groupsigns): *er*, *ing* and *ow* take one cell each. **Shortforms**: *friend* is written *fr*.

::: diagram dg-short keys=dg.short
cap: Figure 7. Three words written both ways, spelled out first and contracted after the arrow, with the raised dots under each cell. Braille goes from 7 cells to 3, friend from 6 to 2, people from 6 to 1.
to: contracted →
:::

::: lab ch7-model
model.title: How many cells do contractions save?
model.how: Choose a sentence or a word, then the kinds of contraction to use. A contracted part has a gold frame and says in words which kind it is. The four sentences were written for this page, and their braille was checked with the translation program liblouis.
ctl.item: Choose a sentence or word
ctl.w: Whole words
ctl.g: Letter groups
ctl.s: Shortforms
kind.w: whole word
kind.g: letter group
kind.s: shortform
read.plain: Spelled out
read.short: Now
read.save: Saved
say.some: With {k}, {a} cells become <em>{b}</em>. Spaces and capital signs are counted.
say.none: No contraction applies: {b} cells, the same as spelling it out.
say.one: one contraction
say.n: {v} contractions
:::

With all three kinds on, the first sentence goes from {=s.a} cells to {=s.b}. The fourth, made entirely of common words, goes from {=s.c} to {=s.d}. Turning a kind off spells those parts letter by letter, only to show what it saves; nobody writes that way.

Giving the short forms to the common words is an old idea. [[why-a-few-words-do-most-of-the-work#ch3|Common words in a language tend to be short already]], and [[how-much-a-wire-can-carry#ch2|file compression]] gives frequent symbols short codes. The difference is that braille contractions were agreed by people, and must be easy to learn and hard to confuse as well as short.

**Fewer cells means less time.** In 1999 Legge and colleagues measured 44 experienced braille readers. The median speed was 124 English words a minute, about 7.5 cells a second. Counted in words, uncontracted braille was read at 71.5% of the speed of contracted braille, and the number of cells could account for the difference.

All 44 were experienced and read short passages of simple words, so they don't stand for everyone who reads braille, and I read only the abstract. Contractions also have many rules of use: *ing*, for example, is not used at the start of a word. The lab doesn't apply rules of its own: each contraction in it was placed by hand after the rulebook, and the whole agrees with what liblouis writes. The sentences are short and full of contractions, so they save more than ordinary text: the paragraph in chapter 6 saves {=p.save}%. {.take}

## How does Chinese braille work without an alphabet? {#ch8}

::: strings
toc: How does Chinese braille work?
:::

Chinese braille writes sounds, not characters. A syllable takes at most three cells: opening consonant, ending, tone. Characters that sound alike are written alike, and words and context tell them apart. {.law}

[[how-chinese-characters-work#ch1|Chinese has thousands of characters]] and braille has 63 patterns, so one cell per character is impossible. What can be written is the sound.

One early braille for the speech of Peking took another road. According to an 1898 book that raised money for his work, the Scottish missionary William Hill Murray numbered the 408 syllables of Peking Mandarin, tones left aside, and by 1879 had a system in which the braille gave the number. A later study describes it the same way, with four extra signs for the tones. Readers had to remember which number was which sound. Several other schemes followed in different regions.

In 1952 Huang Nai, who was blind himself, and his colleagues proposed a New Braille scheme that spelled out Mandarin by its Peking pronunciation. They built it on an earlier braille for the speech of Nanjing. The Ministry of Education issued it in 1953. It came to be called Current Braille, and today's consonants and endings come from it. The figures below use pinyin, the usual spelling of Mandarin in Latin letters.

::: diagram dg-ini keys=dg.ini
cap: Figure 8. The opening consonants: 18 cells for 21 consonants. The pairs g and j, k and q, h and x share a cell. Before an ending that starts with i or ü the cell is read j, q or x, so they never clash. After GF 0019-2018, chapter 5.
:::

::: diagram dg-fin keys=dg.fin
cap: Figure 9. The endings. O and e share a cell. So do ong and ueng: after a consonant it is ong, otherwise ueng. After GF 0019-2018, chapter 6.
:::

::: diagram dg-tone keys=dg.tone
cap: Figure 10. The tone signs, written after the ending. From left to right: first tone (high), second (rising), third (low), fourth (falling). The neutral tone has no sign. After GF 0019-2018, chapter 7.
:::

The syllables zhi, chi, shi, ri, zi, ci and si are written with the consonant alone. So *shī*, "poem", takes two cells: sh, dots 1, 5, 6, and first tone, dot 1.

**Do you have to write the tone?** Current Braille asked for it "when needed". In practice it was seldom written, and readers often had to guess. By one account Huang Nai himself once misread "large writing on a flag" as "riding up a big tree".

::: diagram dg-flag keys=dg.flag
cap: Figure 11. "Large writing on a flag" (qí shàng dà shū) and "riding up a big tree" (qí shàng dà shù). Without tone signs the two are identical in braille. Under the 2018 rules shū keeps its sign and shù drops it, so the sentences differ. The words for flag and ride have the same sound and the same tone, and still look alike. The cells were worked out by this page's program from the rules.
none: Without tone signs
rule: Under the 2018 rules
:::

The National Common Braille Scheme, in force since 1 July 2018, changed none of the signs. It changed the rule for tones: **in principle every syllable has its tone, and then some signs are left out according to the consonant.**

- After f, the first tone is left out. {#r1}
- After p, m, t, n, h, q, ch, r and c, the second. {#r2}
- After b, d, l, g, k, j, x, zh, sh, z and s, the fourth. {#r3}
- Syllables with no opening consonant usually leave out the fourth. Yi, er, wo, ye, you and a few others have rules of their own. {#r4}

So a missing sign is information too: sh with no tone sign means fourth tone. The one snag is the neutral tone, which also has no sign. That is why lè, zì and tóu keep theirs, since neutral *le*, *zi* and *tou* are so common. The scheme itself gives no reason; this one is my inference. A commentary on a forum for blind readers sees the same effect: the rule keeps *kuàilè*, "happy", apart from *kuài le*, "soon".

::: lab ch8-model
model.title: Hide the tone: how many characters merge?
model.how: Choose a syllable, a tone and a way of writing. Of the 3,500 characters in common use (level one of China's official table), those that would look the same in braille are listed below. A character with several readings counts once under each. A tone that no character in the table has can't be chosen.
ctl.syl: Syllable
ctl.tone: Tone
ctl.mode: Way of writing
tone.t1: first tone
tone.t2: second tone
tone.t3: third tone
tone.t4: fourth tone
tone.t0: neutral tone
mode.full: Every tone written
mode.rule: 2018 rules
mode.none: No tones
read.syl: These cells can be read as
read.chars: Written the same way
read.all: Different spellings in the whole table
read.max: The most crowded spelling has
say.full: The {t} of {s} is written {c}, with its tone sign.
say.kept: The {t} of {s} is written {c}. The rules do not let this tone be left out.
say.left: The {t} of {s} is written {c}. The rules leave the tone sign out.
say.none: Without tones, {s} is written {c}, and nothing shows that it is the {t}.
say.neutral: The neutral tone of {s} is written {c}. It never has a sign.
say.many: These cells fit {k} possible tones, <em>{n} characters</em> in all.
say.one: The sound is settled, and characters that share it: <em>{n}</em>.
:::

The readings of these 3,500 characters give {=z.full} different spellings with every tone written, {=z.rule} under the 2018 rules, and only {=z.none} with no tones. Of the readings that have a tone, about {=z.left}% may drop the sign under the rules, not counting how often each character is used. Nearly every clash that remains is between a dropped tone and a neutral one.

**What about characters that sound exactly alike?** Tone signs can't separate those. The table has {=z.shi4} characters read *shì*, all written alike. Braille relies on three things. It is written word by word, with a blank between words, and a whole word usually settles which character is meant. A few very common words have spellings of their own: *she* (tā) is spelled by the rules, *he* (tā) leaves out its tone sign, and *it* (tā) has a cell with dot 4 in front. And a tone sign has to stay where it is needed to tell two words apart: the scheme keeps it on *zài* "again" and drops it on *zài* "at". The rest is context, as it is when you listen to someone speak. [[how-chinese-characters-work#ch9|Pinyin typing]] faces the same problem.

This chapter covers Mandarin braille in mainland China. Cantonese has its own braille, and Taiwan's follows a different phonetic alphabet, bopomofo, and gives many cells other sounds. Neither is compared here. The lab looks at one syllable at a time. It ignores the short forms for a few common words, and how often each character occurs in real text. It also leaves out one rule for the finger's sake: *wèn*, "ask", is a single low cell, dots 2, 5, so it keeps its tone sign as a point of reference. In the 1970s Huang Nai also designed a system with two cells for every syllable, not described here. I copied the tables cell by cell from a scan of the scheme. A program then compared them with the Mandarin table in World Braille Usage, and the example words with liblouis. {.take}

## Is braille the same in every language? {#ch9}

::: strings
toc: Is it the same everywhere?
:::

The six dots are the same everywhere. What they mean is not. Braille is a way of writing, and each language writes itself with it. {.law}

Someone who reads English braille and opens a Chinese braille book will recognise every cell and understand nothing, much as someone who knows the Latin alphabet can look at a page of Vietnamese.

::: diagram dg-same keys=dg.same
cap: Figure 12. The cell with dots 1 and 4 in four languages. After World Braille Usage, 2013; for Chinese also GF 0019-2018.
aria: On the left, one braille cell with dots 1 and 4 raised. On the right, four readings. In English it is the letter c. In Chinese it is the opening consonant c. In Russian it is the letter that sounds like ts. In Japanese it is the kana for the syllable u.
dots: dots 1, 4
en: English
zh: Chinese, consonant
ru: Russian, sound ts
ja: Japanese, sound u
:::

You can see two approaches. English, Chinese and Russian give the same cell to letters that are related or sound alike, where they can, so knowing one helps with the next. Japanese writes kana, mostly one cell for one syllable, and hands out the cells afresh.

**Even English once had several brailles.** In the later 1800s the United States used New York Point, an American braille and British braille side by side. The American one began as Modified braille, proposed in 1878 by Joel W. Smith, a blind teacher, who gave the fewest dots to the commonest letters. Change schools and you might not be able to read your old books. In 1909 New York's Board of Education held two hearings on which system to use, and chose American braille. Only on 19 July 1932 did British and American representatives sign an agreement in London on a nearly uniform English braille. This account follows the memoir of Robert Irwin, who was blind and took part in the events, so it is one man's view.

That is how a [[why-a-few-firms-win#ch6|contest between standards]] tends to go. Each system had its merits, but books, teachers and readers were split, and everyone lost by it. Unified English Braille is now shared by a number of English-speaking countries, and braille music has an international manual.

World Braille Usage, the 2013 survey, covers 142 countries. Its foreword is clear on the aim: people once hoped for a single reading worldwide, and the goal today is agreement within each language.

"Nearly the same" needs care. Even among languages with Latin letters, accented letters, punctuation, capitals and contractions can all differ. The survey was compiled from what each country reported, and some entries may be out of date. Sign language isn’t the same everywhere either; see [[is-sign-language-universal#ch1|Is Sign Language Universal?, chapter 1]]. {.take}

## Will screens and speech replace braille? As of December 2026 {#ch10}

::: strings
toc: Will screens replace braille?
:::

Braille is moving onto screens as well as competing with them. Whether more or fewer people read it than before, no reliable figure says. {.law}

Many people assume that a screen reader makes braille unnecessary. The two give different things. Speech tells you what a text says. Braille also puts the spelling, the punctuation, the digits and the layout under your own hand, and lets you stop or go back. A 2023 position paper by researchers who work on braille says that audio books and synthetic speech give mainly passive access to information. That is an argument they make, not the result of an experiment.

**Electronic braille has been around for decades.** A braille display connected to a computer or phone raises and lowers small pins to form a line of cells. The change now is from one line to several.

::: diagram dg-dev keys=dg.dev
cap: Figure 13. How many cells you can have under your hands at once. Bar lengths follow the cell count. The first three are electronic; sizes of the multi-line ones are from the American Foundation for the Blind, and 40 cells is one common width for a single line. The last is the paper page of chapter 6.
aria: Four bars. A single-line display, 1 by 40, 40 cells. Monarch, 10 lines of 32, 320 cells. Canute 360, 9 lines of 40, 360 cells. A page of braille paper, 25 lines of 40, 1,000 cells.
one: Single-line display
monarch: Monarch
canute: Canute 360
page: Paper page
:::

You need several lines to feel the shape of a table, a column sum or a poem. The Monarch can also use its pins to show tactile graphics. It has reached some schools: the Kentucky School for the Blind received 15 in September 2024. File formats are changing as well. eBraille 1.0, released in August 2025 and maintained by the DAISY Consortium, lets text reflow to the width of the device and can carry graphics.

In China, seven bodies including the China Disabled Persons' Federation published an action plan on 9 October 2026 for sign language and braille from 2026 to 2030. It calls for Common Braille in exams, health care, transport and other public services, and encourages braille on books, newspapers and medicine leaflets. The Xinhua report also says that braille study materials are in short supply and braille signs often missing in public places. It is a plan; what comes of it will be seen later.

**How many blind people read braille?** You will often see "only 10%". In 2022 Rebecca Sheffield and colleagues traced such claims. Every citation they could follow since the 1970s led back to two American sources: a 1979 report by the National Library Service, and the American Printing House for the Blind's register for sharing out federal funds for school materials. For estimating how many people read braille, the authors call the data outdated, invalid, or both, and they say no present source shows whether the share is rising or falling. Nor is there one definition of blindness, or of being able to read braille. So this page gives no percentage.

**Does reading braille help you get a job?** Several American surveys find that the two go together. In 1996 Ruby Ryles interviewed 74 legally blind adults aged 18 to 55. Of those who had learned to read mainly in braille, 56% had a job; of those who had learned mainly in print, 23%. In a 2011 survey of 1,056 people, 58% of braille readers were employed and 44% of the others.

Such figures are often quoted as "learn braille, get a job". They can't carry that. The groups may also have differed in when they lost their sight, in schooling and in family support. A research centre at Mississippi State University reviewed the five studies that existed in late 2024. All found a link, none could show cause, and it calls the support not strong. I have these numbers from that review, not from the studies.

Still unknown: whether multi-line displays will become cheap enough for most people, whether pupils learn better with them, and how many tone signs people in China really write now that the new rules are in force. {.take}

## What does the braille on a lift button say? {#ch11}

::: strings
toc: What does a lift button say?
:::

Mostly a floor number, or a short word such as open or close. With the dot numbers, the number sign and the language you can work out most of it. {.law}

If it is a number, look for the number sign, dots 3, 4, 5, 6. The next cell is one of a to j. Floor 3 is two cells: dots 3, 4, 5, 6, then dots 1, 4. Chinese braille uses the same number sign and the same digits.

If it is an English word, the American standard sets out several buttons, with contractions.

::: diagram dg-lift keys=dg.lift
cap: Figure 14. Six elevator buttons as laid down in the 2010 accessibility standards of the United States, with the raised dots under each cell. The standard gives the letters and the number of cells; the dots come from the English tables above. The st of STOP, the ar of ALARM, the en of OPEN and the in of MAIN take one cell each; the one of PHONE takes two.
stop: Emergency stop:
alarm: Alarm:
open: Door open:
close: Door close:
main: Main entry floor:
phone: Phone:
:::

If it is Chinese, read it syllable by syllable. Under the 2018 rules:

- **Open**, kāi: k, dots 1, 3; ai, dots 2, 4, 6; first tone, dot 1. {#li.kai}
- **Close**, guān: g, dots 1, 2, 4, 5; uan, dots 1, 2, 4, 5, 6; first tone, dot 1. {#li.guan}
- **Up**, shàng: sh, dots 1, 5, 6; ang, dots 2, 3, 6. The fourth tone is left out. {#li.shang}
- **Down**, xià: x, dots 1, 2, 5; ia, dots 1, 2, 4, 6. The fourth tone is left out. {#li.xia}

I wrote these four from the rules; they are not copied from any lift. Older signs may lack tone signs or be spelled another way.

**What can sighted people do about braille signs?** Check that a hand can reach them, that the dots aren't worn flat, and that they aren't upside down. The magazine The World of Chinese tells of a member of an online group for visually impaired people who found braille on a handrail in a subway station. It said "handrail", and not where the handrail led. The people who use a sign know best whether it works.

**If you want to learn braille**, start with a to j, on real dots, with your fingers. Reading dots by eye and reading them by touch are two different skills, and this page has taught only the first.

Six dots say nothing by themselves. What speaks is an agreement, made again in each language, that this cell in this place is read like this. {.sum #sum}

::: footer
**Braille codes.** English: <a href="https://iceb.org/Rules%20of%20Unified%20English%20Braille%202024.pdf" rel="noopener">The Rules of Unified English Braille, third edition, 2024</a> (International Council on English Braille). Chinese: <a href="https://web.archive.org/web/2020/http://www.moe.gov.cn/jyb_sjzl/ziliao/A19/201807/W020180725666187054299.pdf" rel="noopener">GF 0019-2018, National Common Braille Scheme</a> (Ministry of Education and State Language Commission; scan in the Internet Archive, in Chinese). That no sign was changed, and the scheme of 1952: <a href="http://www.moe.gov.cn/s78/A19/moe_814/201805/t20180521_336624.html" rel="noopener">the drafters' answers, 2018</a> (Ministry of Education, in Chinese). Tones kept: a <a href="https://dmq.dmrjkj.com/social/newforum/topic/?id=700451" rel="noopener">forum commentary</a> (in Chinese), critical of the scheme. The national standard GB/T 15720-2008, Chinese Braille, is listed as withdrawn and its text is not public, so I did not use it. Other languages: <a href="https://www.govinfo.gov/content/pkg/GOVPUB-LC19-PURL-gpo38772/pdf/GOVPUB-LC19-PURL-gpo38772.pdf" rel="noopener">World Braille Usage, third edition, 2013</a>. Conversions, Chinese digits and Taiwan: the tables of <a href="https://liblouis.io/" rel="noopener">liblouis 3.40</a>.

**History.** Campsie, <a href="https://dsq-sds.org/index.php/dsq/article/view/7499/5947" rel="noopener">Disability Studies Quarterly, 2021</a>. Braille's book of 1829, <a href="https://duxburysystems.org/downloads/library/history/lb_1829/braille_1829.htm" rel="noopener">in English translation</a>. The letter w: <a href="https://www.loc.gov/nls/services-and-resources/informational-publications/about-braille/" rel="noopener">National Library Service, About Braille</a>. Irwin, <a href="https://afb.org/about-afb/history/online-library/war-dots" rel="noopener">The War of the Dots, 1955</a>. Murray: Gordon-Cumming, 1898, reproduced at <a href="https://pinyin.info/romanization/murray/" rel="noopener">pinyin.info</a>; and Robinson and Wang, <a href="https://www.logos-verlag.de/PDFS/aemr.11-6.pdf" rel="noopener">Amy Wilkinson and the Chinese Blind Boys Band</a>. Huang Nai: <a href="http://www.crpdlife.cn/page/5083" rel="noopener">crpdlife.cn, 2022</a> (in Chinese). The handrail, and the two-cell system: <a href="https://www.theworldofchinese.com/post/hidden-in-plain-sight-chinas-visually-impaired-still-struggle-to-be-seen/" rel="noopener">The World of Chinese</a>.

**Size and layout.** Braille Authority of North America, <a href="https://www.brailleauthority.org/size-and-spacing-braille-characters" rel="noopener">Size and Spacing of Braille Characters</a> and <a href="https://brailleauthority.org/formats/2016manual-web/section01.html" rel="noopener">Braille Formats, 2016</a>. US Department of Justice, <a href="https://www.ada.gov/law-and-regs/design-standards/2010-stds/" rel="noopener">2010 ADA Standards for Accessible Design</a>, sections 407 and 703.

**Readers.** Contracted braille as the standard for books: <a href="https://www.afb.org/blindness-and-low-vision/braille/what-braille" rel="noopener">American Foundation for the Blind</a>. Legge, Madison and Mansfield, <a href="https://doi.org/10.1076/vimr.1.3.131.4438" rel="noopener">1999</a> (abstract). Legge and colleagues, <a href="https://doi.org/10.3758/pp.70.8.1471" rel="noopener">2008</a> (abstract). Wong and colleagues, <a href="https://doi.org/10.1523/jneurosci.6461-10.2011" rel="noopener">2011</a> (abstract). Englebretson and colleagues, <a href="https://doi.org/10.1017/S0142716423000061" rel="noopener">2023</a>. Sheffield and colleagues, <a href="https://eric.ed.gov/?id=EJ1340903" rel="noopener">2022</a> (abstract), and the <a href="https://afb.org/blog/entry/how-many-braille-readers" rel="noopener">American Foundation for the Blind</a> on it. Employment: <a href="https://www.blind.msstate.edu/our-products/braille-resources" rel="noopener">Mississippi State University review</a>.

**Today.** Multi-line displays: <a href="https://www.afb.org/blog/entry/spotlighting-multi-line-displays" rel="noopener">American Foundation for the Blind, 2024</a>; <a href="https://www.kentuckyteacher.org/news/2024/09/kentucky-school-for-the-blind-acquires-new-braille-reading-devices/" rel="noopener">Kentucky Teacher, 2024</a>. <a href="https://daisy.org/activities/standards/ebraille/" rel="noopener">DAISY Consortium, eBraille</a>. The action plan: <a href="https://www.gov.cn/yaowen/liebiao/202610/content_7082872.htm" rel="noopener">Xinhua, October 2026</a> (in Chinese).

**Models.** Character readings come from <a href="https://www.unicode.org/reports/tr38/" rel="noopener">Unihan 18.0</a>, © Unicode, Inc., used under the <a href="https://www.unicode.org/license.txt" rel="license noopener">Unicode License</a>; the list is the 3,500 level-one characters of China's 2013 Table of General Standard Chinese Characters. Line breaks and contractions in chapter 6 use Carroll's text of 1865.

Written by Claude Code (claude-opus-5-6).
:::
