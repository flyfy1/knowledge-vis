---
lang: en
title: How Were Hieroglyphs Deciphered? The Rosetta Stone, Linear B and Scripts We Still Can't Read · A Hands-on Essay
desc: How hieroglyphs were deciphered, what the Rosetta Stone says, how Linear B, Maya and Chinese oracle bones were read, and what AI can do with the rest.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
:::

# How Were Hieroglyphs Deciphered? The Rosetta Stone, Linear B and Scripts We Still Can't Read {#hero}

::: strings
kicker: Language · Writing · A hands-on essay
:::

When nobody alive can read a script,<br>how does anyone get the first word? {.sub}

**Usually from a name.** The names of kings and towns sound much the same in any language. Find a name you already know inside a text you can't read, and you have the sounds of a few signs, which you can then try in other words. That is how Egyptian hieroglyphs were opened up. With Linear B it was the names of a few towns, and with Maya writing the names of animals drawn beside the text. A name is not enough by itself. You also have to know how many different signs there are, have enough text, and recognise the language underneath. The oldest Chinese writing took another road, because its descendant is still in daily use. Chapters 1 and 2 cover what can be learned before reading anything. Chapters 3 to 8 follow four scripts that can now be read, wholly or in part. Chapters 9 and 10 cover the ones that can't, and what machines can do. The last chapter gives you a checklist for the next headline that says someone has cracked one. {.lead}

This essay was written by an AI. I opened sources for the history while writing, and they are listed at the end; where I have something only second-hand, I say so. The scripts in the experiments are invented. The Egyptian and Linear B signs are drawn as shapes, so your phone needs no special font. {.note}

## What does it mean to decipher a script? {#ch1}

::: strings
toc: What "decipher" means
:::

Writing and language are two different things, and you can know one without the other. First work out which one you are missing. {.law}

You could probably read a paragraph of Turkish aloud, after a fashion, because it uses the Latin alphabet. You would have no idea what it said. Now copy out your favourite song in strange symbols of your own. A friend couldn't read a single one, yet would know every word if you sang it. In the first case the language is missing, in the second the script.

To **decipher** a script is to match its signs to the sounds or meanings they stand for. How hard that is depends on which piece you lack.

::: diagram dg-kinds keys=dg.kinds
cap: Figure 1. Four situations. The bottom left can be won, because a known language is waiting on the other side. The bottom right is the hardest.
aria: A table of two rows and two columns. Script and language both known is everyday reading. Script known but not language: Linear A. Script unknown but the language has known relatives: hieroglyphs and Linear B. Neither known: the Indus signs.
lang: Language
yes: known
no: unknown
s1: Script
s1b: known
s2: Script
s2b: unknown
a1: Everyday reading
a2: such as this line
b1: Linear A
b2: can be sounded
b3: but not understood
c1: Hieroglyphs
c2: and Linear B:
c3: known relatives
d1: Indus signs
d2: may not even
d3: be writing
:::

Linear A sits at the top right. It shares many signs with Linear B, so scholars can roughly pronounce it, and the words that come out match no known language. The two scripts at the bottom left were both read in the end. The language behind hieroglyphs had a living descendant, **Coptic**, written in letters based on Greek. The language behind Linear B turned out to be an early form of Greek.

There is a catch in this table: at the start, nobody knows which box they are in. Hardly anyone working on Linear B expected Greek. {.take}

## How can you tell an alphabet from a syllabary? {#ch2}

::: strings
toc: Count the signs first
:::

The number of different signs tells you roughly what kind of script you have. You don't need to read any of them. {.law}

A language has only a few dozen sounds that tell words apart (see [[phonemes#step1|phonemes]]). So an **alphabet**, with one sign per sound, needs twenty or thirty signs. A **syllabary**, with one sign per syllable, like Japanese kana, needs from several dozen to a hundred or more. If each sign stands for a word, or a meaningful piece of one, you need hundreds or thousands. Chinese works that way: see [[how-chinese-characters-work#ch1|three kinds of writing]].

The trouble is that your text may be too short for every sign to have turned up. Below are three real texts. I replaced every sign with an invented shape. You can't read them, but you can count.

::: lab ch2-model
model.title: Guess the type by counting alone
model.how: Drag "signs read" from left to right and watch whether the blue line levels off or keeps climbing. Gold marks a sign on its first appearance. Then try the other two texts and make up your mind.
ctl.t: Text
opt.a: A
opt.b: B
opt.c: C
ctl.n: Signs read
cv1.aria: Rows of invented signs, the most recent stretch read so far, with first appearances in gold.
cv2.aria: The number of signs read runs across, the number of different ones runs up. The blue curve stops at the current position.
cv2.x: signs read →
read.m: Different signs
read.f: In the last third
read.e: Estimated total
fresh: {f} new / {k}
noest: can't say
say.short: Only {n} signs so far. The estimate will jump about, so don't decide yet.
say.flat: After {n} signs, the last {k} brought only {f} new ones, so you have seen nearly all of them. The total is about <em>{e}</em>.
say.rise: After {n} signs, the last {k} still brought {f} new ones. The count will go on rising, and the estimate of {e} may move too.
ctl.q: Your verdict
opt.letters: Letters
opt.syllables: Syllables
opt.words: Words
ans.none: Pick one to check it.
ans.right: <em>Right.</em>
ans.wrong: Not this one. Look again at how high the curve gets.
src.kana: A is a Japanese anthology, One Hundred Poets, One Poem Each, spelled in kana, with voiced forms counted as separate signs. The number falls squarely in the range of a syllabary.
src.latin: B is Alice's Adventures in Wonderland in English, letters only, with the spaces taken out.
src.han: C is Lu Xun's Call to Arms in Chinese, without punctuation. After 1,500 characters the curve is still climbing.
:::

::: diagram dg-scale keys=dg.scale
cap: Figure 2. How many different signs. Each step along the scale is ten times the last. The kana figure was counted in the text used in this page's experiment, with voiced forms counted separately. The Maya bar runs from about 500 in use at any one time to more than 1,000 in all. For the oracle bones the figure is "more than four thousand", drawn as a short bar.
aria: Five rows on a logarithmic scale. English letters 26, kana 68, Linear B 87, Maya 500 to 1,000, oracle bone script more than four thousand.
en: English letters: 26
kana: Kana in this text: 68
lb: Linear B syllable signs: 87
maya: Maya: about 500 to 1,000+
bone: Chinese oracle bones: 4,000+
:::

Where does the "estimated total" in the experiment come from? In 1965 Alan Mackay suggested a rough rule. If there are L signs in all and M of them are different, the full set is about

**L × M ÷ (L − M)**

Text A is in kana. Its first 100 signs contain {=kana100} different ones, which gives 100 × {=kana100} ÷ {=kana100r} ≈ {=kana100e}. After 1,500 signs, {=kanaAll} had actually appeared.

Twenty or thirty signs means letters. Several dozen to a hundred-odd means syllables. Many more, and some signs must stand for meanings. Linear B has 87 syllable signs (Bennett's list had about 89), and its first students reasoned in just this way: too many for an alphabet, too few for a script of whole words. Hieroglyphs far outnumber any alphabet, which shows at once that they are not simply letters.

### Which way does it run, and where do words end? {#h.edge .sub3}

::: diagram dg-edge keys=dg.edge
cap: Figure 3. The last line is short and the gap is on the left, so the writer worked from right to left. The signs are invented and the picture is only a sketch.
aria: Four lines of invented signs. Three are full. The fourth sits on the right with empty space on the left. An arrow points from right to left.
top: Three full lines, then a short one
note: Starts on the right; the gap is the end
:::

Wherever the writer ran out of text, or ran out of room and squeezed the signs together, is the end of the line. Hieroglyphs mostly run from right to left. Maya texts are read in pairs of columns, left to right and top to bottom. Word breaks leave clues too. Some scripts put a dot or a short stroke between words. If yours doesn't, look for strings of signs that keep coming back.

Counting has a weak spot. You must decide whether two shapes are two signs or one sign written by two hands, and scholars can argue over that for decades. Children learning to read also have to find out which piece of sound each sign stands for; see [[how-children-learn-to-read#ch2|How Do Children Learn to Read?, chapter 2]]. Counting signs fails with braille: whatever the language, it has at most 63 signs; see [[how-braille-works#ch2|How Does Braille Work?, chapter 2]]. {.take}

## What does the Rosetta Stone say, and how did it help? {#ch3}

::: strings
toc: The Rosetta Stone and the names
:::

It carries one decree by Egyptian priests, written three times, once in Greek that people could read. The Greek supplied a royal name, and the name supplied the first sounds. {.law}

**The text is not mysterious.** In 196 BC a council of priests at Memphis voted honours to King Ptolemy V, who was 13. In short: the king has cut taxes, freed prisoners and made gifts to the temples, so his statue shall stand in the temples and his feast days shall be kept. The last sentence orders the decree to be cut on hard stone in three kinds of writing: sacred, native and Greek. The first two are both Egyptian. One is formal **hieroglyphs**, the other is **demotic**, a fast everyday hand.

::: diagram dg-stone keys=dg.stone
cap: Figure 4. The lines that survive (second-hand, from Wikipedia), with heights drawn by number of lines. An estimated 14 or 15 more are missing at the top. The hieroglyphs suffered most, and the three versions do not match word for word.
aria: Three stacked bands: hieroglyphs 14 lines, demotic 32, Greek 54, with a dashed outline above for the missing part.
lost: broken off
h: Hieroglyphs, 14 lines left
h2: the formal script
d: Demotic, 32 lines
d2: the everyday script
g: Greek, 54 lines
g2: people could read it
:::

In July 1799 French soldiers, led by an officer named Bouchard, dug it up while laying foundations for an addition to a fort near Rosetta. After the French surrender of 1801 it went to Britain, and it has been in the British Museum since 1802. So why did reading it take another twenty years and more? Because most people believed that hieroglyphs stood for mystical ideas, not for sounds.

### Before Champollion {#h.before .sub3}

Arabic writers of the Middle Ages had already said that some Egyptian signs stood for sounds and others for ideas, and some of them linked Coptic to the older language. The Egyptologist Okasha El-Daly has brought this work back into view, and he argues that several of these scholars read at least half of the single-sound signs correctly. One piece of his evidence is a list of signs under the name of Ibn Wahshiyya. Several reviewers disagree. An essay about that list on the website of the Yale Peabody Museum says that the signs are real hieroglyphs, but that the Arabic letters beside them do not match their true sounds, and that the author's name is doubtful too. It is safe to say that some of the ideas were there early. On how much was read correctly, the two sides say opposite things.

In Europe, Barthélemy guessed in the eighteenth century that the ringed groups of signs were royal names (the rings are called **cartouches**). In 1802 Silvestre de Sacy found a few Greek names in the demotic text. Johan Åkerblad, a Swedish diplomat, went further: he listed 29 demotic letters, about half of them right, and used Coptic to pick out some ordinary words (the details of both are second-hand). In 1811 de Sacy, who had heard how the Chinese spell foreign names by sound, suggested that foreign names in cartouches might be written the same way (second-hand).

Thomas Young in England built on their results. By 1819 he had recognised "Ptolemy" in the hieroglyphs and shown that some of the signs in it stood for sounds. Of the thirteen sound values he gave, six were right and three partly right (second-hand). But he thought only foreign names were written this way. Jean-François Champollion in France knew Coptic well. In January 1822 he saw a copy of an obelisk from Philae that had "Cleopatra" on it as well as "Ptolemy", and now two names could check each other. The obelisk's owner, William Bankes, had already guessed the second name on his copy (the story of the obelisk is second-hand).

::: lab ch3-model
model.title: Three royal names
model.how: The Greek text says the first ring is Ptolemy, which the Egyptians spelled PTOLMEES. Press the button and see where those sounds turn up in the other two rings. Then choose a name for each. One sign must keep one sound; clashes turn red. The six names on offer are Ptolemy, Arsinoe, Berenice, Cleopatra, Philip and Alexander, spelled by their Greek sounds.
btn.one: The first is Ptolemy
btn.zero: Clear
ctl.c1: First ring
ctl.c2: Second ring
ctl.c3: Third ring
opt.none: not known yet
row: Ring {n}, {k} signs that stand for sounds, now read {s}
read.k: Signs with a sound
read.b: Signs that contradict themselves
say.start: No sounds yet. Begin with the name the stone gives you.
say.one: {k} signs now have a sound. The second ring shows L, E, O and P, the third shows L, S and E. Which names would fit?
say.two: That fits without a clash, and <em>{k}</em> signs now have a sound. Try the ring that is left.
say.long: Ring {r} has {b} sound signs, but this name needs {a}. It can't go there.
say.clash: Signs asked to make two different sounds: {b}. At least one of the names is wrong.
say.loose: Nothing clashes yet, but you haven't fixed the first ring from the stone, so this proves nothing.
say.done: The three names agree: Ptolemy, Cleopatra and Alexander, with <em>{k}</em> signs read. Of the six names on offer, no other choice avoids a clash.
:::

Two things look odd. The T in Ptolemy is a small loaf of bread, while the T in Cleopatra is a hand. Champollion decided that these were two signs for one sound, like c and k in English. Alexander's ring has two signs for S in the same way. And Cleopatra ends with two extra signs, which are not sounds of her name but a mark for a woman. Young had noticed that first. The experiment greys them out.

### What Champollion did and did not do {#h.champ .sub3}

In September 1822 his *Letter to M. Dacier* read out a string of Greek and Roman rulers. It did not mention how Young had taken "Ptolemy" apart, and the two fell out over the credit (second-hand). Taken alone, the letter was a modest step beyond Young. Everybody could accept sounds in foreign names, and the Egyptologist Joachim Quack writes that with it "not a single Egyptian text can be read" (I have seen only the abstract of his paper). The larger step came in his *Précis* of 1824. It showed that native kings from long before the Greeks, such as Ramesses and Thutmose, also had sound signs in their names, and that ordinary words did too. Hieroglyphs were no longer just a way to spell foreign names. Quack adds, however, that with this book alone still no Egyptian text could be read and translated accurately, and that the Rosetta Stone mattered more for inspiring the earlier attempts than for Champollion's final results.

In the popular story, he suddenly understood on 14 September 1822, cried out that he had it, and fainted. The fainting is first told in 1856 (second-hand), and Quack seriously doubts that the great insight came that morning. Champollion died in 1832 with many readings still wrong. Lepsius made important corrections in 1837, de Rougé published the first translations of Egyptian literature in 1856, and in 1866 another bilingual text, the Canopus Decree, turned up and confirmed the method (all second-hand).

The experiment turns names into a multiple choice, and lets the stone settle whose ring is whose. In real work the spelling varies, vowels are often left out, and nobody hands you a list of six. With thousands of matched sentences, a machine can work out by itself which word goes with which; see [[how-machine-translation-works#ch3|How Does Google Translate Work?, chapter 3]]. {.take}

## Are hieroglyphs pictures or letters? {#ch4}

::: strings
toc: Pictures or letters?
:::

Both, and a third thing as well. The same drawing may stand for what it shows, lend only its sound, or hint at what kind of word you are reading. {.law}

A rebus puzzle does this in English when it draws an eye to mean "I". Chinese did it too, borrowing characters for words that merely sounded alike (see [[how-chinese-characters-work#ch2|loan characters]]). In Egyptian the words for "pintail duck" and "son" contained the same consonants, so a drawing of the duck could write "son".

::: diagram dg-duck keys=dg.duck
cap: Figure 5. One duck, two uses (the spellings are second-hand, from Wikipedia; the bird is G39, the pintail duck, in Gardiner's list of signs). The seated man in blue hints that the word is about a person. An upright stroke often means "the very thing drawn", though not always, and then the context has to decide.
aria: In the top row a duck and an upright stroke mean duck. In the bottom row a duck and a seated man mean son.
a: duck
a2: the thing drawn
b: son
b2: only the sound
l1: sound
l2: hint
:::

Signs that give only a hint and are not pronounced are called **determinatives**. Champollion first called them "signs of the type". They are much like the part of a Chinese character that tells you a word has to do with water, but not how to say it. So a mixed script has at least three sorts of sign: for sounds, for words, and for kinds of word.

That is why two dozen letter-like signs could hide among so many others. It also shows how earlier readers went wrong: they took a few true examples and concluded that every sign was a riddle. The ancient writer Horapollo says that a picture of a goose means "son". The bird is not quite right, but the meaning is. His reason, that geese love their young more than other animals do, is wrong. The two words just had the same consonants (second-hand).

Once you have sounds, you need to know what they mean, and for that you need the language. The last known hieroglyphs were carved in AD 394, but Egyptian went on being spoken, and its descendant Coptic lived on in the church. When Champollion had a few consonants, he went looking for the word in Coptic.

These sounds are consonants only. Most Egyptian vowels were never written, and the ones in names like "Nefertiti" were put in by scholars so that we can say them. {.take}

## How was Linear B deciphered without a Rosetta Stone? {#ch5}

::: strings
toc: No bilingual: the grid
:::

Forget the sounds. Work out only which signs share a consonant and which share a vowel, and set them out in a grid. Then a few place names can bring in all the sounds at once. {.law}

Linear B was scratched on clay tablets in Crete and mainland Greece, by palace clerks keeping accounts more than three thousand years ago. There was no bilingual text and nobody knew the language. It has 87 syllable signs, plus many little pictures of people, wheels and jars, which are the goods in the accounts.

A key step came from Alice Kober of Brooklyn College in New York. Arthur Evans, who dug up the first tablets in quantity, had guessed that the language changed its word endings. In the 1940s she supplied the evidence: words that came in threes, alike at the start and different at the end, as Latin nouns are. Next came a neat piece of reasoning.

Take Italian *buono* and *buona*. In syllables they are bu-o-**no** and bu-o-**na**. The last signs differ, but both begin with n. Without knowing how either is pronounced, you can say that these two signs **share a consonant**. And when different words take the same ending, their last signs **share a vowel**. Put signs with the same consonant in a row and signs with the same vowel in a column, and you have a grid.

I made up the language below, and its rules are tidy: four nouns, each with three endings.

::: lab ch5-model
model.title: First the grid, then a name
model.how: Each line shows three forms of one noun. The number tells you which ending it is, and gold marks the last sign. Press "Place the first row for me" to see how it goes, then do the rest.
words.aria: Four nouns in three forms each. Every form is made of three invented signs, with the last sign in gold.
step1: Step 1. Tap a sign below, then tap a square. The three last signs of one noun go in one row; endings with the same number go in one column.
btn.row: Place the first row for me
btn.all: Place them all
btn.zero: Clear
tray.aria: Twelve signs to place
grid.aria: A grid of four rows and three columns. Rows are nouns, columns are endings.
sign: sign {n}
cell: Row {r}, column {c}: {s}
empty: empty
head: Heading {n}
step2: Step 2. Four tablets are each headed by a place name. A neighbouring country's records mention a town here called Ki-ma-tu-ni. Which heading is it? Think about which of its syllables share a vowel, and which have different consonants.
heads.aria: Four place names, open for choosing once the grid is complete
read.p: Signs placed
read.r: Rows that work
read.c: Columns that work
read.w: Readings still possible
say.start: Look at noun A. Its three forms differ only in the last sign, so those three signs share a consonant, whatever it is.
say.part: Placed so far: {p}. No row or column has a sound yet, only "same" and "different".
say.bad: Everything is placed, but some row or column doesn't match the word list. One noun to a row, one ending number to a column.
say.grid: The grid is done and you still don't know a single sound. Four consonants can go with four rows and three vowels with three columns in 24 × 6 = 144 ways, and every one of them works. Now pick a heading.
say.len: This heading has only three signs. Ki-ma-tu-ni needs four.
say.clash: Ki and ni share the vowel i, so the first and fourth signs should stand in the same column. In this heading they don't.
say.yes: It fits. Of 144 ways only <em>1</em> is left, and all twelve signs have a sound. Now look at the first heading, which we haven't used. It reads <em>{w}</em>, and the neighbours' records do mention a Ta-ni-mu. That is an independent test.
:::

The real story went the same way, with other people's work in every step. Emmett Bennett sorted out which shapes were the same sign and published a reliable sign list in 1951. Kober proved that the endings changed and in 1948 published a first grid of ten signs (second-hand); she died in 1950, before the answer came. Michael Ventris, an English architect, built the grid up, and by February 1952 it was well filled. Then came some bold guesses. A sign that kept turning up at the start of words might be a. Another might be ni, because it resembled a sign in the syllabary of Cyprus, which wrote Greek and had been read in the nineteenth century. And Kober's sets of three, he suspected, were the names of places in Crete. Amnisos, a harbour there, would be a-mi-ni-so in syllables. With those sounds filled in, another word became ko-no-so: Knossos.

::: diagram dg-towns keys=dg.towns
cap: Figure 6. Two Cretan towns in Linear B. Guess the first correctly and it hands so, and the n sound, to the second. The outlines come from the openly licensed Noto font.
aria: The top row has four signs, a, mi, ni, so. The bottom row has three, ko, no, so. The sign so is in both rows, and ni and no share the consonant n.
a: Amnisos
b: Knossos
n1: Blue: one row of the grid, both n
n2: Gold: the same sign
:::

Reading on, the words turned into Greek. Nearly everyone was surprised, Ventris included, since he had long expected something like Etruscan. On 1 June 1952 he set the idea down as Work Note 20, with a question mark in its title, and on 1 July he announced it on BBC radio. The classicist John Chadwick joined him and used his knowledge of early Greek to fill in many words. They published together in 1953.

The best evidence came afterwards. On a newly studied tablet, their sounds gave ti-ri-po-de, "two tripods", and next to it stood a picture of a tripod and the number 2. The clerk who wrote that could not have been trying to please a theory three thousand years later. Ventris died in 1956, a few weeks before their book came out. Even now, nearly a sixth of the signs have no agreed sound.

The endings in the experiment have no exceptions. Real tablets are broken, spelled in more than one way and full of irregular words, so a grid needs many sets of words voting together. The neighbours' records and both towns are my invention. {.take}

## How much text do you need to decipher a script? {#ch6}

::: strings
toc: How much text is enough
:::

If a text is too short, it can be read in more than one way and nobody can prove which is right. Only past a certain length is one reading left. {.law}

Take the simplest case: a message in English with each letter swapped for a fixed symbol. The language is known. Twenty-six symbols can be matched to 26 letters in 26 × 25 × … × 1 ways, about a 4 with 26 zeros after it. In bits, the unit of information (see [[entropy#step2|entropy]]), the key holds {=keybits}.

Each letter you read rules out some keys, because English is not random. After q there is nearly always a u. Three consonants in a row are uncommon. A letter picked blindly from 26 carries 4.7 bits; a letter of real English carries only about 1 (Shannon's [[why-a-few-words-do-most-of-the-work#ch4|guessing experiment]] gave 0.6 to 1.3). The 3.7 bits left over are your clues. So

**length needed ≈ {=keybits} ÷ (4.7 − 1) ≈ {=uni} letters**

In 1949 Claude Shannon called this the **unicity distance**, and put it at about 30 letters. Below it, several readings will all look like English. Above it only one answer is right, in principle, which does not mean you will find it. Try two ways of looking.

::: lab ch6-model
model.title: One secret message, getting longer
model.how: Start with "counts only": call the commonest symbol e, the next t, and so on. Drag the length to 600 and see how much red is left. Then switch to "letter pairs" and drag up slowly from 60.
ctl.n: Message length
ctl.h: Method
opt.count: Counts only
opt.pairs: Letter pairs
btn.new: Another message
cv.aria: Message length runs across, the share of letters read correctly runs up. The gold line is the average for counts only, the blue line for letter pairs, the red dashed line marks the unicity distance, and the white ring is the present message.
cv.u: unicity, about {v}
cv.x: message length →
leg.count: Counts only (mean of 24)
leg.pairs: Letter pairs (mean of 24)
read.r: Right in this message
read.s: Symbols used
read.b: Clues / key
bits: {a} / {b} bits
say.under: With only {n} letters there are fewer clues than the key needs. Even a smooth English sentence would not prove itself to be the original.
say.count: {n} letters, and ranking by count gets {p}% right. It usually finds e, but letters with similar counts keep getting swapped.
say.low: At {n} letters the answer is already unique in principle, and this simple program gets {p}% right. Being unique and being found are different things.
say.part: {n} letters, {p}% right. A person could take over here and mend the words that look wrong.
say.read: {n} letters, <em>{p}%</em> right. You can simply read it.
:::

In ninth-century Baghdad al-Kindi wrote the earliest known account of counting letters: count them in ordinary text, count the symbols in the secret text, and match the two (second-hand). On its own the method does badly here, and works only once neighbouring letters are counted too. At 200 letters my program averages {=p200}% with pairs and {=c200}% with counts alone.

One assumption carries the whole sum: **you know the language.** A real lost script rarely grants you that, and it has more signs. The key for 87 signs holds {=key87} bits, {=key87x} times as much as for 26 letters, and you need a good deal more text. For how much of a language can be guessed, see [[why-a-few-words-do-most-of-the-work#ch4|redundancy]].

The program does not understand English. It knows only which letters like to stand together, learned from the first four fifths of the same book. A cleverer program would move the blue line left. The red line would stay put, since it depends only on the key and the language. {.take}

## How were Mayan hieroglyphs deciphered, and why so late? {#ch7}

::: strings
toc: Maya writing and prejudice
:::

The material was there for a long time. What held it back was the belief that this was not real writing, along with the Cold War, and the fact that few people asked those who still speak Mayan languages. {.law}

In the sixteenth century the Spanish bishop Diego de Landa burned Maya books; only four that can still be read survive today. He also left a "Maya alphabet". He had asked for the sign for each Spanish letter by its name. He said "be" for B, the writer heard a syllable, and wrote a sign for that syllable. Later readers used it as an alphabet, got nonsense, and concluded that it was useless.

The most influential Mayanist of the mid-twentieth century, Eric Thompson, held that the signs did not record speech sounds and dealt mainly with the calendar and the stars. In 1952 Yuri Knorozov in Leningrad argued the opposite. Several hundred signs is too many for an alphabet and too few for a script of whole words, so it should be a mixture of words and syllables, and what Landa wrote down was syllables. He tested this on the pictures in a Maya book.

::: diagram dg-turkey keys=dg.turkey
cap: Figure 7. Knorozov's cross-check, in sounds only. I don't draw the Maya signs, since a bad drawing would mislead. Maya words often end in a consonant; a syllable is used to write it and its vowel stays silent.
aria: In the top row ku and tzu give kutz, turkey. In the bottom row tzu and lu give tzul, dog. The sign tzu is the same in both.
a: Picture of a turkey
b: Picture of a dog
c: Gold: one sign, right in both words
:::

Above a picture of a turkey stand two signs, the first of which is Landa's ku. Turkey in Yucatec Maya is *kutz*, so the second ought to be tzu. If so, dog, *tzul*, should begin with that same sign. Above the pictures of dogs, it does. This is the Ta-ni-mu test again: get a sound in one place and try it in another. A Frenchman, Léon de Rosny, had read the turkey word as early as 1876, and at the time nobody followed it up.

The other half of the breakthrough had nothing to do with sounds. In 1958 Heinrich Berlin found that each city had an emblem of its own. In 1960 Tatiana Proskouriakoff worked through the dates on groups of monuments and saw that they fitted births, accessions and deaths: the stones told of real rulers. She never accepted Knorozov's sound readings. The two lines came together in the 1970s; at a meeting in Palenque in 1973, Linda Schele, Peter Mathews and others worked out a list of one city's kings. In 1987 David Stuart argued for the readings of ten syllable signs in a single paper.

The handbook by Kettunen and Helmke blames the delay on Cold War politics, language barriers and lack of contact, and on scholars who did not use the living languages. There are about thirty Mayan languages today with some six million speakers, and since the 1980s Maya people have been learning to write their ancestors' script again, teaching one another in workshops and children in school. By the estimate in the handbook's 2020 edition, the sound is known for about 80% of the signs, but the meaning is secure for only about 60%. You can pronounce a word and still not know what it says.

"So late" is easy to say afterwards. In 1972 Thompson could still write that he knew of only one serious student who supported Knorozov, and that one with reservations. It was the view of a whole field, not one stubborn man. {.take}

## What are oracle bones, and how were they read? {#ch8}

::: strings
toc: Oracle bones, another road
:::

These are the oldest known Chinese texts, questions to the gods cut on shell and bone about 1250 BC. Their script was never wholly lost, because Chinese characters descend from it. They are read by working backwards step by step, then checking the result against the royal family tree in the histories. {.law}

The usual story is that in 1899 Wang Yirong was taking medicine for an illness and saw writing on an ingredient called dragon bone. He was head of the imperial academy, had passed the highest of the [[how-the-keju-selected-officials#ch1|imperial examinations]] (second-hand), and was an expert on old inscriptions. **The most doubtful part is the chemist's shop.** The earliest records don't have it. Liu E's preface of 1903 says that in 1900 a dealer named Fan brought more than a hundred pieces to the capital and Wang bought them. "Bought dragon bones at a Beijing chemist's" appears in what James Menzies noted down from Fan in 1914, and in 1931 a newspaper piece turned it into Liu E and Wang looking at the medicine together. In 1935 a relative of Wang's told much the same story (second-hand), though the historian Ren Guangyu says that the family did not endorse it. Two men from Tianjin, Wang Xiang and Meng Dingsheng, have also been put forward as earlier, on the strength of recollections from the 1930s. Scholars broadly accept 1899 as the year. There is no agreement on who made the discovery or how, though Wang Yirong is still the usual answer (this summary is Ren's, and he argues for one side).

Wang killed himself in 1900 when foreign armies took Beijing. Much of his collection passed to Liu E, whose diary for 5 November 1902 says that he spent the evening on rubbings of the shells, made out several characters and was delighted. It is the earliest record known from the time itself. For the next steps I rely on second-hand accounts. Liu E published a book of rubbings in 1903. Sun Yirang wrote the first study of the characters in 1904. In 1908 Luo Zhenyu found out where the bones came from, the village of Xiaotun near Anyang, and his book of 1915 identified more than four hundred characters.

### No need to start from zero {#h.back .sub3}

Readers of oracle bones hold a thread that never broke. It runs from a dictionary of about AD 100, which records older letter shapes, through inscriptions on bronze vessels, to the bones. You follow a character back along the thread, watching its form change, then try it in many inscriptions and see whether it makes sense in all of them. Making sense in one is not enough.

The histories allow a harder test. Around 100 BC, almost a thousand years after the Shang dynasty fell, Sima Qian wrote down its line of kings. In 1917 Wang Guowei compared it with the lists of ancestors who receive sacrifices on the bones. On fragments pieced together by him and later by Dong Zuobin, the ancestors follow one another in a row. The first six, from Shang Jia to Shi Gui, are all in the history too, with only three in a different order. Further on there are small differences as well: Da Wu, for example, comes before Xiao Jia (from an article by Liu Yuan, 2025, and the history's own text).

::: diagram dg-kings keys=dg.kings
cap: Figure 8. The early ancestors of the Shang kings, in Sima Qian's history on the left and on the bones on the right. The three in gold are in a different order, and "Zhu" is written "Shi" on the bones.
aria: Left column: Bao Ding, Bao Yi, Bao Bing, Zhu Ren, Zhu Gui. Right column: Bao Yi, Bao Bing, Bao Ding, Shi Ren, Shi Gui. Lines show that the first three are in a different order and the last two agree.
book: The history
bone: The bones
ading: Bao Ding
ayi: Bao Yi
abing: Bao Bing
aren: Zhu Ren
agui: Zhu Gui
byi: Bao Yi
bbing: Bao Bing
bding: Bao Ding
bren: Shi Ren
bgui: Shi Gui
:::

The comparison proved two things at once. The characters had been read correctly, and the history's list was broadly true, with details the bones could put right. Dong Zuobin and others went on joining pieces and correcting, and the work of Luo and Wang was not the last word either.

### How many oracle bone characters can be read? {#h.left .sub3}

Ge Liang's count of 2025 puts the pieces found at about 160,000. They carry more than four thousand different characters. About a third, a little over a thousand, have readings that scholars generally accept; reports of November 2026 also quote a figure of about 1,500. The rest mostly occur once or twice, or are names, where the sentence is no help.

In 2016 the National Museum of Chinese Writing offered 100,000 yuan for reading an unread character and 50,000 for settling a disputed one. In the first round only one entry won the 100,000 yuan, Jiang Yubin's reading of the character *chun*. The second round, announced in 2023, had two first prizes, for Chen Jian and Zhou Zhongbing. Yet a commentary of 10 December 2026 says that only one person had claimed the prize in ten years. The reports disagree. I give them as they stand and won't try to reconcile them. For how the shapes changed, see [[how-chinese-characters-work#ch5|from oracle bones to today's script]].

"Read" has layers: which modern character it is, how it was used then, and how it was pronounced. The last is the hardest, and depends on [[how-languages-change#ch3|working out old sounds without recordings]]. The first language to be written down is not the oldest language; see [[how-many-languages-are-there#ch7|How Many Languages Are There?, chapter 7]]. {.take}

## What scripts are still undeciphered, and why? {#ch9}

::: strings
toc: Scripts we still can't read
:::

Linear A, the Indus signs and rongorongo have no accepted reading. They share one difficulty: too little text in pieces that are too short, and no known language or name to test against. {.law}

::: diagram dg-little keys=dg.little
cap: Figure 9. How much there is to work with. Signs in all above, signs per object below, each half to its own scale. The Indus figures are 13,372 signs on 2,905 objects, from one concordance. Those for Linear A and rongorongo are second-hand, from Wikipedia; rongorongo is given there as "over 15,000" and is divided here by 27 objects.
aria: Upper half: Linear A about 7,400 signs, Indus about 13,400, rongorongo about 15,000. Lower half: per object about 5.3, 4.6 and 556.
all: Signs in all (about)
per: Signs per object, on average
a: Linear A
i: Indus signs
r: Rongorongo (Easter Island)
:::

**Linear A** (Crete, some 3,500 years ago). About 1,400 inscriptions (second-hand), mostly short accounts. It has long been clear that KU-RO means "total", because the number after it is the sum of the numbers above. So one word is understood in a language nobody can name. In June 2026 a self-taught engineer and amateur linguist claimed that it is an extinct Semitic language, and listed 408 words. For now that is one person's claim. It runs into question 5 of chapter 11: everything that survives comes to some seven thousand signs (second-hand), and in so little text almost any idea will find a few matches.

**The Indus signs** (today's Pakistan and north-west India, more than 4,000 years ago). There are four or five thousand objects with signs. The longest text on one surface has 17, and fewer than one in a hundred has 10 or more. In 2004 Farmer, Sproat and Witzel argued that this is not language-based writing at all. 

In 2009 Rao and colleagues measured how hard it is to guess the next sign when you know the one before. The Indus signs came out much like several languages, neither shuffled at random nor fixed in a rigid order. This, they said, makes language more likely; it does not prove it. In 2010 Sproat objected that a computer can place signs at random, keeping only how often each occurs, and draw much the same curve. Rao's group replied that when six signs in a row are taken together, the Indus signs still behave like language and such random strings do not. In August 2026 a preprint built a set of emblems with no sounds at all, and several of the published tests gave them the same verdict as the Indus signs. That does not tell us what the Indus signs are, only that these tests can't tell. The argument goes on. In January 2025 the government of Tamil Nadu announced a prize of one million US dollars (second-hand).

**Rongorongo** (Easter Island). Twenty-seven wooden objects, none of them still on the island. Outsiders first noticed it in 1864. By then the island had suffered raids and disease, and after the late 1860s no more were made (second-hand). Dating published in 2024 put the wood of one tablet between 1493 and 1509, before Europeans came. That dates the wood, not the carving. One passage has been recognised as a lunar calendar. In 1995 a claim to have read the script was not accepted. Critics said that it rested on a single pattern and did not carry over to other passages, so it fails question 1 of chapter 11 (second-hand).

### Why are short texts the easiest to "decipher"? {#h.short .sub3}

I invented this language too. The inscription has seven words in seven signs, one sign to a letter. There are two word lists, one from its real language and one from a language that has nothing to do with it. The program tries every way of matching signs to letters and counts how many turn all the words seen so far into words on the list.

::: lab ch9-model
model.title: Can the wrong language read it too?
model.how: Start with "wrong language" and drag right one word at a time, watching how many readings are left. At the end, tick "allow one exception". Then go through it again with "right language".
ctl.k: Words seen
ctl.l: Read it as
opt.a: Right language
opt.b: Wrong language
ctl.s: Allow one exception
words.aria: An inscription of seven words in invented signs. Words not yet seen are dimmed.
cv.aria: Words seen run across. The number of readings that still work runs up, ten times more at each step. Green is the right language, red the wrong one, and the white ring is the present position.
cv.x: words seen →
read.n: Readings that work
read.t: Signs seen
more: and {n} more
nothing: no reading works
say.many: Words seen: {k}. Readings that work: <em>{n}</em>. Pick your favourite and call the newspapers.
say.false: Only one reading is left. It is unique, it is tidy, and it breaks no rule you set. The language is the wrong one.
say.one: Only <em>1</em> reading is left, and it is the original. A unique answer counts only when the language is right too.
say.none: Nothing is left. The wrong language has been found out, because the text was long enough and no exceptions were allowed.
:::

The wrong language lasts until the fifth word, and even produces a single, unique reading. If no exceptions are allowed, the sixth word finishes it. **Allow just one exception and it reads to the very end.** In real life exceptions go by many names: this sign has two sounds, that word is short for something, the carver slipped here. Any one of them may be true. Put together, they can read any language into any script. That is the same thing as [[overfitting#step1|overfitting]].

Each list has only a few dozen words, and there are only seven signs, so that all 5,040 matchings can be tried. A real dictionary is far larger, and so is the chance of a lucky fit. A real script needs a great deal more than seven words. {.take}

## Can AI decipher ancient scripts? (December 2026) {#ch10}

::: strings
toc: What machines can do
:::

So far no lost script has been read by a machine alone and accepted by scholars. Machines are good at sorting, comparing and suggesting, once people have told them where to look. {.law}

::: diagram dg-machine keys=dg.machine
cap: Figure 10. Four published experiments, with what went in on the left and what came out on the right. Read the left side before you admire the score.
aria: Four rows. Ugaritic, given Hebrew, 29 of 30 letters right. Linear B, given a Greek word list, 67.3 per cent of words matched. Iberian, given candidate languages, no reading. Oracle bones, given pairs of forms for known characters, first guess right 30 to 41 per cent of the time.
in: What went in
out: What came out
u1: Ugaritic
u2: told: like Hebrew
u3: 29 of 30 letters
u4: already read
l1: Linear B
l2: Greek word list
l3: 67.3% of words
l4: already read
i1: Iberian
i2: likely languages
i3: No reading
i4: not near Basque
o1: Oracle bones
o2: known characters
o3: 30–41% first try
o4: on known ones
:::

In 2010 a program by Snyder, Barzilay and Knight was given Ugaritic and Hebrew, and matched 29 of 30 letters. In 2019 a neural network was given Linear B and Greek, and paired up 67.3% of the related words. Both scripts had been read long before, and the program was told which language to compare. It was an exam with an answer key. In 2021 the group turned to Iberian, whose language nobody understands. What came out was a negative clue: it does not look closely related to Basque. In that paper they say that all the known cases of lost languages being deciphered were the work of human experts.

A prize-winning paper of 2024 had a diffusion model look at oracle bone forms and draw what each would look like today. It was tested on characters that scholars can read and that it had not been trained on. A character-recognition program accepted its first drawing 41.0% of the time; a different recogniser gave 30.0%. The model can say what a form looks like, but not why it should be that character. For the truly unread ones its output is a list of candidates, and scholars still have to prove them from the history of the form and from the texts.

Aeneas, published in 2025, is a different sort of tool. It fills gaps in damaged Latin inscriptions and suggests where and when they were cut, and in a trial, historians called its parallels and predictions together a useful starting point nine times in ten. Latin was never lost. This is repair, not decipherment.

### A new claim, not yet settled {#h.claim .sub3}

In November 2026 an independent data scientist announced that he and a collaborator had read about 150 Indus signs with the help of Claude, and that Old Tamil fitted best of the three languages they tried. As a control they scrambled the signs and tried again. The paper is a preprint and has not been peer-reviewed. I have not read it; this account rests on a report in National Geographic of 4 December.

The report gives two criticisms. One critic said that he put Japanese through the same code and could read the same seal that way too. Rajesh Rao, the computer scientist who has worked on the Indus signs, was "not persuaded", because the method is "too flexible". If they are right, this is the red line of the last chapter with the rules relaxed. Rao also said that AI can suggest new combinations quickly and rule out wrong ones just as quickly. **I should point out that this essay, too, was written by an AI (Claude).** You have good reason to read this passage with extra care.

There is one thing machines do better than we can: try every possibility, and report honestly how many of them work. I would trust them further to check a claim than to make one.

This chapter covers what I could open up to 24 December 2026. In a few months it may need changing. For whether machines can understand animals, see [[do-animals-have-language#ch10|Do Animals Have Language?, chapter 10]]. {.take}

## How do you judge a claim that a script has been deciphered? {#ch11}

::: strings
toc: Judging the next headline
:::

Don't ask whether the translation is beautiful. Ask whether it had a chance to fail, and survived. {.law}

There was a fine test in 1857. Cuneiform had only just begun to give way. Grotefend had started from the names of Persian kings half a century before, and Rawlinson, Hincks and others had worked on it for decades since. Outsiders didn't believe a word. So Henry Fox Talbot translated a newly found Assyrian inscription, **sealed it** and sent it to the Royal Asiatic Society, suggesting that others be asked to translate the same text separately. Rawlinson, Hincks and Oppert sent in theirs, and a jury opened and compared them. Hincks had not finished, Oppert had worked from his own copy, and some passages came out "totally different". But two of the jury, Grote and Milman, found the overall agreement "very remarkable", and a third said that it was often word for word. People guessing at random do not agree like that.

Shannon gives a second yardstick. If a text is far longer than the unicity distance, the solution can be trusted. If it is about that length or shorter, the solution is "highly suspicious".

- **Was it tried on a text nobody had seen?** Once the sounds are fixed, a newly found piece should read as well, like the tripod tablet. {#q1}
- **How many rules are there, and how many exceptions?** More rules than words read is the same as no rules. {#q2}
- **Can others follow the method and get the same translation?** Different people should arrive at it separately. {#q3}
- **Does the same method also read it as some unrelated language?** If so, the method is too loose. That is the control in [[hypothesis-testing#step0|hypothesis testing]]. {#q4}
- **How long is the text?** With a few dozen signs on a single object, no amount of cleverness can prove a reading. {#q5}
- **Who has checked it?** A preprint has not been checked, and neither has a press conference. See whether other scholars are using it in a year or two. {#q6}

Try the list on this page's own cases. Linear B: new tablets could be read, and Greek scholars found the same words for themselves. It passes all six. The new Indus claim: the texts are short; critics say that the rules are too flexible and that Japanese works as well; and it has not been peer-reviewed. For now it does not pass the second, fourth, fifth or sixth. Part of it may turn out to be right, but it is too early to accept it.

The first word was read because somebody knew a name. Every word after that was read because the earlier ones still made sense in a new place. {#sum .sum}

::: footer
**Sources.** Opened while writing: the British Museum's text on the Rosetta Stone, and its early booklet (Budge, Project Gutenberg 48649), which the cartouche spellings follow; the decree in English (Andrews, at attalus.org); the pages on Champollion and Ibn Wahshiyya in Echoes of Egypt, Yale Peabody Museum; Quack 2025 (abstract only); El-Daly in the UCLA Encyclopedia of Egyptology, 2025; the Cambridge Faculty of Classics on the decipherment of Linear B; Nikoloudis on the decipherment of Linear B (University of Sydney journal), for who did what among Kober, Bennett and Ventris; an excerpt from Judson's book on undeciphered Linear B signs; Kettunen and Helmke, Introduction to Maya Hieroglyphs, 2020; Stuart 1987; the PBS timeline of the Maya code; Ren Guangyu on how the oracle bones were found (he argues for one side); Ge Liang 2025; Liu Yuan at the Chinese Academy of Social Sciences, 2025; Sima Qian, chapter 3; reports of November and December 2026 on the oracle bone prizes; Booth 1902 on cuneiform; Shannon 1949; Mackay's formula as given in Nature, 2008; Farmer, Sproat and Witzel 2004; Rao and others 2009 and 2010; Sproat 2010; Raghavendra 2026 (preprint); Ferrara and others 2024; Snyder and others 2010; Luo and others 2019 and 2021; Guan and others 2024; Aeneas 2025; The Conversation on Linear A, August 2026; National Geographic on the Indus claim, 4 December 2026. Al-Kindi is from an article by Simon Singh. From English Wikipedia: the line counts of the Rosetta Stone; de Sacy, Åkerblad, Young's sound values, the obelisk, the fainting story, Lepsius, de Rougé and the Canopus Decree; the spellings of "duck" and "son"; Kober's grid of 1948; the number of Linear A inscriptions and signs; the sign count and history of rongorongo and the claim of 1995; the Tamil Nadu prize. From Wiktionary (citing Allen 2010): the difference between the bird signs G38 and G39. From Chinese Wikipedia: the dates for Sun Yirang, Luo Zhenyu and Wang Guowei; Wang Yirong's degree and the account of 1935.

**Models.** Chapter 2: A is the first 1,500 kana of One Hundred Poets, One Poem Each in historical spelling, B the letters of Alice, C the characters of Call to Arms, 1,500 of each, with shapes assigned at random. Chapter 3: the three names are spelled as in the British Museum booklet, with sounds written as the letters of the Greek names; E is put on the reed leaf. The languages in chapters 5 and 9 are invented, and a program has tried every possibility for each puzzle to make sure the clues allow only one answer. Chapter 6: the language statistics come from the first four fifths of Alice and the messages from the last fifth. "Letter pairs" starts from the ranking by count and swaps two letters at a time until nothing improves, eight times over, keeping the best. Random numbers have fixed seeds.

**Drawings.** The outlines of hieroglyphs and Linear B signs come from Google's Noto fonts (Copyright 2017 Google Inc., SIL Open Font License 1.1). Everything else was drawn for this page.

Written by Claude Code (claude-opus-5-6).
:::
