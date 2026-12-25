---
lang: en
title: How Everything Becomes Zeros and Ones · a hands-on essay
desc: A photo, a hello, a song and the number 42 are all strings of zeros and ones inside a machine. Starting from a single yes-or-no, this essay covers how many things a handful of bits can name, binary and hexadecimal, negative numbers and fractions, ASCII, GBK and garbled text, Unicode and UTF-8, pixels and bit depth, sampling and quantisation, and file headers: the same bits read in different ways. Six hands-on models; every byte is computed by the page.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.bits: {v} bits
u.bytes: {v} bytes
u.db: {v} dB
u.hz: {v} Hz
u.bps: {v} bit/s
u.n: {v}
u.q: {v} questions
na: —
yes: yes
no: no
g.est: Established
g.dep: Deployed
g.claim: Claimed
:::

# How Everything Becomes Zeros and Ones {#hero}

::: strings
kicker: Computing & AI · First Principles · Rung 1 of 8
:::

A photo, a hello, a song and the number 42 are all strings of zeros and ones inside a machine.<br>How can one kind of thing hold such different content, and how does the machine know which string is which? {.sub}

A photo on your phone is a few megabytes; a two-word greeting in a chat app crosses half the planet; the song in your earbuds feeds them close to a hundred thousand numbers a second. These things have nothing in common to look at, yet inside memory chips and network cables each of them is only a long run of on and off, high and low, something and nothing. **This essay asks one question: how does a string of zeros and ones hold numbers, text, pictures and sound, and how does whoever reads it know how to read it?** Chapter 1 says what a bit actually is. Chapters 2 and 3 are about numbers: binary, hexadecimal, negatives and fractions. Chapters 4 and 5 are about text: from ASCII to every country inventing its own code, where garbled text comes from, and then Unicode and UTF-8. Chapter 6 is about pictures and chapter 7 about sound. Chapter 8 turns everything over: the same bits, read another way, are something else. Chapter 9 says what real machines do that these models leave out, chapter 10 is the frontier, and chapter 11 gives two things you can use straight away: reading garbled text, and estimating how big a file should be. {.lead}

This is the first of eight essays in the series "Computing from First Principles", and the bottom rung: it does not say how circuits are built (that is the next essay, *How a Transistor Becomes a Logic Gate*), only how things are written as bits at all. You need no computing background, just multiplication and powers. A few topics are covered in more depth elsewhere on the site, so here they get two or three sentences and a link: how many bits a message is really worth is in [[entropy]]; binary counting and two's complement are in [[switches-that-compute]]; how the bits of a floating-point number are laid out is in [[how-a-cpu-does-math]]; why sampling can see the wrong thing is in [[sampling]]; compression and error correction are in [[how-much-a-wire-can-carry]]. This essay was written by an AI. Each model is a scaled-down version of the real thing, but what it does is exact: every byte is computed by code on the page, and the text encodings use the tables built into your browser. The last paragraph of each chapter says what the model leaves out. {.note}

## A bit is one yes-or-no {#ch1}

::: strings
toc: A bit is one yes-or-no
:::

A bit is one yes or one no. One bit tells two cases apart, and each extra bit doubles the count: n bits tell 2ⁿ cases apart. To pick out one of k things you need at least the smallest n for which 2ⁿ is no less than k. {.law}

You probably played this as a child: one person thinks of a number from 1 to 100, and the other may only ask yes-or-no questions. The clumsy way is to guess one at a time, "Is it 1? Is it 2?", which on a bad day takes a hundred questions. The clever way is to ask "Is it bigger than 50?" and cut the remaining possibilities in half each time. A hundred possibilities are down to one after seven cuts, because 2⁷ = 128 is already more than 100.

That is all a bit means. One answer, yes or no, is one bit (short for binary digit; the word is usually credited to the statistician John Tukey, and Claude Shannon used it, with that credit, in the 1948 paper that founded information theory). It does not care what the answer is written in: a switch that is on or off, a wire at a high or low voltage, a patch of disk magnetised one way or the other, a spot on a CD with a pit or without. We write the two states as 1 and 0 only for convenience.

::: diagram dg-tree keys=dg.tree
cap: Figure 1. Three yes-or-no questions tell 8 cases apart. Each level down doubles the number of paths, and the string of answers along a path is that leaf's number.
aria: Diagram: a three-level binary tree; each level splits into a yes branch and a no branch, ending in 8 leaves numbered 000 to 111
q1: Question 1
q2: Question 2
q3: Question 3
y: yes = 1
n: no = 0
leaf: 8 leaves, each with a 3-bit number
:::

Why doubling? The first bit splits things into two piles; the second splits each pile again, making four; the third splits those four, making eight. So n bits tell 2ⁿ things apart, and the other way round, telling k things apart takes n bits, where n is the smallest whole number with 2ⁿ ≥ k, written ⌈log₂ k⌉. Some ready examples: the 26 letters of the English alphabet need {=ch1.b26} bits; a deck of 52 cards needs {=ch1.b52}; the 6,763 common Chinese characters in the GB2312 standard need {=ch1.b6763}; Unicode, the numbering space for every writing system in the world, has {=ch1.uni} positions and needs {=ch1.bUni}. The number of things grew more than forty thousand times and the number of bits went only from 5 to 21. Bits grow with the logarithm, and that is the first reason everything can be written in bits: it is cheap.

::: lab ch1-model
model.title: Guess the number: n questions, n bits
model.how: Pick how many bits there are (the possible numbers run from 0 to 2ⁿ − 1), then drag "your number". The list shows each question the computer asks and your answer. Write yes as 1 and no as 0, read them top to bottom, and compare with the binary on the right. The row of buttons below switches to other things to see how many bits they need.
ctl.n: Bits n
ctl.s: Your number
ctl.k: Things to tell apart
k.coin: A coin
k.die: A die
k.letters: 26 letters
k.cards: A deck of cards
k.ascii: ASCII characters
k.common: 3,500 common Chinese characters
k.gb2312: GB2312 characters
k.unicode: All of Unicode
q: Is it ≥ {m}?
read.q: Questions asked
read.found: Number found
read.bin: Its binary
read.need: Bits needed
read.cap: That many bits can name
say: {all} possibilities, found <em>{x}</em> in {q} questions. The answers strung together are {bits}, which is exactly {x} in binary.
sayk: {k} things need <em>{n} bits</em>: {n} bits can name {cap} things, and one bit fewer names only {half}, not enough.
:::

A few drags show it: with {=ch1.secret} as the number, the ten answers written as ones and zeros are {=ch1.bits}, and {=ch1.secret} in binary is exactly {=ch1.bits}. That is no coincidence. The first question, "is it at least 512?", asks whether the top bit is 1; once half is gone, the second question asks about the next bit down; and so on, one bit per answer. A binary number is simply the record of a game of halving.

One more thing deserves a pause. "⌈log₂ k⌉ bits" assumes the k things are equally likely. If some are common and some rare, you can give the common ones short codes and the rare ones long codes, and on average use fewer than ⌈log₂ k⌉ bits: in English e is far more common than z, so Morse code gives e a single dot and z four symbols. The fewest bits a message needs on average is its **entropy**, the subject of [[concept:information-entropy]]; for now just remember that "bits needed" in this essay means bits without compression, and what a message is really worth can be less. Chapter 9 comes back to it.

A last convention. Eight bits are a **byte**, today the smallest unit almost every computer stores and fetches: memory is addressed in bytes and file sizes are counted in bytes. Eight bits name 2⁸ = 256 things, enough for one English letter or a number from 0 to 255. Why 8 and not 6 or 9? Early machines had all sorts of sizes, 6, 7 and 9 bits among them; in 1964 IBM's System/360 family settled on the 8-bit byte, and with its success 8 bits became the de facto standard. {#p-byte}

Lots of bytes need bigger units, and here is a small trap that confuses many people. In the international system kilo is 1,000, mega a million and giga a billion, and that is how disk makers count: a "1 TB" drive holds 10¹² bytes. But much inside a computer comes naturally in powers of two, and 2¹⁰ = 1,024 is close to 1,000, so early software also called 1,024 bytes "1 K" and 1,024 × 1,024 "1 M". The two ways differ by only 2.4% at the small end, but by almost 10% at tera: plug the same drive into Windows and it shows {=ch1.tb} GB, because Windows divides by powers of 1,024. The drive has not shrunk; the two sides just use different-sized "G"s. Standards bodies later coined KiB, MiB and GiB for the powers of 1,024, but in everyday use both meanings are still mixed. {#p-units}

This model does one thing: it asks halving questions, so each answer is exactly one bit. It does not handle cases that are not equally likely, where the average can be less, nor answers that can be wrong, where extra bits are spent on correcting errors (chapter 9). Braille rests on the same arithmetic: six positions, each raised or flat; see [[how-braille-works#ch2|How Does Braille Work?, chapter 2]]. {.take}

## Numbers: one number, several spellings {#ch2}

::: strings
toc: Numbers: one number, several spellings
:::

Binary, decimal and hexadecimal are different ways of writing the same number; the number does not change. One hexadecimal digit stands for exactly four bits, so a byte is two hex digits, which is why programmers write 0xFF everywhere. {.law}

When we write 42 we mean four tens and two ones. The 4 sits in the second place, so it is worth 4 × 10. This is **positional notation**: each place is worth a power of the base, and the base of decimal is 10. With base 2 each place holds only 0 or 1, and from the right the places are worth 1, 2, 4, 8, 16, 32 and so on. 42 = 32 + 8 + 2, so in binary it is {=ch2.b42}. Binary counting is told with a row of lamps in [[switches-that-compute#ch3|chapter 3 of "How a Pile of Switches Learned to Do Arithmetic"]]: a switch has only two states, so a machine naturally uses base 2.

Binary suits the machine and suits people badly. A 32-bit number written out is 32 ones and zeros, and the eye easily slips a place. Decimal is short, but it has no tidy correspondence with binary: which bits decide the last decimal digit? You cannot say without doing a division. **Hexadecimal** sits neatly in between: its base, 16, is 2⁴, so four bits make exactly one hex digit, with A to F standing for 10 to 15 after 0 to 9. Translating is a matter of looking up four bits at a time, with no arithmetic at all.

::: diagram dg-hex keys=dg.hex
cap: Figure 2. One byte, three spellings. The eight bits fall into two groups of four and each group becomes one hex digit; read as decimal, the same byte is {=ch2.e9dec}. The gold used on this page is the web colour #E9B949, and its first byte is this E9.
aria: Diagram: binary 1110 1001 split into two groups that become the hex digits E and 9, together 0xE9, which is 233 in decimal
bin: Binary
hex: Hex
dec: Decimal
w1: 8 + 4 + 2 + 0
w2: 8 + 0 + 0 + 1
sum: 14 × 16 + 9
:::

Going from decimal to binary is not hard either: divide by 2 again and again, note each remainder, and read them backwards. 100 divided by 2 leaves 0, 50 leaves 0, 25 leaves 1, 12 leaves 0, 6 leaves 0, 3 leaves 1, 1 leaves 1, and backwards that is {=ch2.b100}. Each division by 2 shifts the number one place to the right and the remainder is the bit that falls off; it is the halving game of chapter 1 run in the other direction.

Before hexadecimal, **octal** was popular: base 8 = 2³, three bits to a digit. Today it lives mainly in Unix file permissions: in chmod 755 the 7, 5 and 5 are three bits each, standing for read, write and execute, so 755 is {=ch2.o755}, meaning the owner may read, write and run the file and everyone else may only read and run it. Some early machines had 12-bit or 36-bit words, which divide evenly by 3, so octal was handy; once the 8-bit byte took over, hexadecimal with its groups of four replaced it.

So 0xFF is 1111 1111, a byte with every bit set, 255 in decimal; 0x2A is 0010 1010, which is 42. The "0x" in front is only a marker that tells the reader (and the compiler) "hexadecimal follows", so that 10 is not taken for ten. You have seen hexadecimal in many places without noticing: the web colour #E9B949 is three bytes, red {=ch2.r}, green {=ch2.g} and blue {=ch2.b}; a network card's MAC address is six bytes written as six pairs like a4:83:e7:…; and so is the memory address a crashing program reports, 0x7ffee4b2… and so on.

::: lab ch2-model
model.title: The number encoder
model.how: Type a number in the box, in decimal (42, −5), hexadecimal (0x2A) or binary (0b101010). Choose how many bits it gets and see which bits it is stored as. Press any bit to flip it; use +1 and −1 to see what happens when the count runs out.
ctl.in: Number
ctl.w: Bits
inc: +1
dec: −1
bits.aria: The bits of this number; press one to flip it
bit.aria: Bit {i} (worth 2 to the power {i}), currently {v}
read.hex: Hexadecimal
read.u: Read as unsigned
read.s: Read as signed (two's complement)
read.range: {w} bits hold
read.rangev: 0 … {u}, or {s0} … {s1}
say.ok: {x} in {w} bits is <em>{hex}</em>. Each group of four bits is one hex digit.
say.neg: {x} is negative and is stored in two's complement as <em>{hex}</em>. Read the same bits as unsigned and you get {u} (chapter 3).
say.wrap: {x} does not fit in {w} bits, so only the lowest {w} bits are kept: <em>{hex}</em>, which reads as {u}. The high bits that did not fit are gone; this is overflow.
say.flip: These bits are <em>{hex}</em>: {u} read as unsigned, {s} read as signed.
say.bad: Please type a whole number, such as 42, −5, 0x2A or 0b101010.
:::

Type 255 and press +1 once. 256 does not fit in 8 bits; the top bit has nowhere to go and the 8 bits left are all zero: {=ch2.ovf}. This is **overflow**. A car's odometer does the same: a five-digit counter at 99999 that goes one more kilometre shows 00000. Limited width underlies every machine number, so before storing a number you must decide how many bits to give it: 8 bits go up to 255, 16 bits to {=ch2.u16}, 32 bits to {=ch2.u32}, about 4.3 billion. The old IPv4 internet addresses are exactly 32 bits, which is why there are only about 4.3 billion of them, long since too few.

Once hexadecimal is familiar, one thing suddenly gets easy: reading bytes. The chapters ahead look at bytes constantly, the three bytes E4 BD A0 of a Chinese character, the 89 50 4E 47 at the start of an image file, all written in hex. A byte is exactly two digits, lined up neatly, with the high four bits and the low four bits visible at a glance. That is the only reason hexadecimal survives in programmers' hands, and reason enough.

The encoder handles only whole numbers and only shows which bits are stored. It does not show how an adding circuit makes carries, which is in [[switches-that-compute#ch4|chapter 4 of "How a Pile of Switches Learned to Do Arithmetic"]], nor in what order the bytes of a number sit in memory, which is chapter 8's "byte order". {.take}

## Negatives and fractions: same bits, new reading {#ch3}

::: strings
toc: Negatives and fractions: same bits, new reading
:::

A machine has no minus sign and no decimal point. Negative numbers and fractions are other agreements about the same bits: two's complement treats the top bit as a negative weight, fixed point agrees where the point sits, and floating point writes "where the point sits" into the bits as well. {.law}

Negatives first. The obvious idea is to set aside one bit as the sign, 0 for plus and 1 for minus. Machines like that existed, but the scheme has two flaws: there are two zeros, "+0" and "−0", and the adder has to look at the signs before deciding whether to add or subtract. Almost every machine today uses **two's complement**: in an 8-bit number the top bit is worth not +128 but −128, and the other bits are unchanged. So 1111 1111 = −128 + 127 = −1, 1000 0000 = −128 and 0111 1111 = 127. The benefit is that the adder need not care about signs at all: −1 + 1 is 1111 1111 + 0000 0001, the carry runs off the top, and 0000 0000 is left, which is exactly 0. The details of two's complement and the rules of overflow have a hands-on model in [[switches-that-compute#ch5|chapter 5 of "How a Pile of Switches Learned to Do Arithmetic"]].

::: diagram dg-twos keys=dg.twos
cap: Figure 3. The same 8 bits read two ways. In the top half both readings agree; in the half whose top bit is 1, unsigned gives 128 to 255 and two's complement gives −128 to −1, exactly 256 less.
aria: Diagram: a table of six bit patterns, 0000 0000, 0000 0001, 0111 1111, 1000 0000, 1000 0001 and 1111 1111, with their values as unsigned numbers and in two's complement
h1: Bits
h2: Unsigned
h3: Signed
:::

The key point: **the bits have not changed**. 1111 1111 read as unsigned is 255 and read as two's complement is −1; it is the same byte in memory. Go back to the encoder in chapter 2 and type −1: it is stored as {=ch3.m1}, and the "read as unsigned" tile shows 255 at the same time. Now type 127 and press +1: the bits become 1000 0000, and the signed reading is {=ch3.wrap}. A counter that adds one to the largest positive number and gets the most negative one is behind many software faults; many systems keep time as a signed 32-bit count of the seconds since 1 January 1970, and that count reaches {=ch3.s32} on 19 January 2038, and one second later it turns negative. This is the "year 2038 problem".

Now fractions. The simplest way is **fixed point**: agree where the point sits, and store what is really a whole number. Shop tills often keep accounts in cents, so 19.99 is stored as the integer 1999 and a point is put in two places from the end when it is shown. There is no rounding error at all, as long as every amount is a whole number of cents. Binary fixed point works the same way: agree that the lowest 8 bits are the fraction, which means multiplying by 256, rounding and storing. 0.1 times 256 is 25.6, stored as the integer {=ch3.q}, which reads back as {=ch3.qback}, slightly off. Why? Decimal 0.1 is a repeating fraction in binary, 0.000110011…, and a finite number of bits cannot hold it, so the nearest value is taken.

The trouble with fixed point is range: with the point fixed, you cannot have very large and very small numbers at once. **Floating point** is scientific notation in binary: "how far to move the point" is written as a field of bits too, so the same 32 bits can hold 10³⁸ and 10⁻³⁸. It splits 32 bits into sign, exponent and significand; 0.1 is still not exact, but the error becomes relative. All of that has a bit-by-bit model in [[how-a-cpu-does-math#ch1|chapter 1 of "How a CPU Does Math: Real Numbers, and Many at Once"]], so it is not repeated here; [[switches-that-compute#ch10|chapter 10 of "How a Pile of Switches Learned to Do Arithmetic"]] explains why 0.1 + 0.2 is not 0.3.

The first big lesson has now appeared, and every chapter ahead meets it again: **bits mean nothing by themselves; meaning comes from an agreement**. The same byte is 255 by the unsigned agreement and −1 by two's complement, and by the Latin-1 character table of the next chapter it is the letter "ÿ". A machine never "knows" what it is holding. The person who wrote the program does.

This chapter has no new model; two's complement reuses the encoder of chapter 2. Fixed and floating point are only examples here: rounding rules, the exponent bias, infinity and NaN are on the linked pages. {.take}

## Text: from ASCII to every country's own code {#ch4}

::: strings
toc: Text: from ASCII to every country's own code
:::

A character encoding is a table everyone agrees on: each character maps to a number, and the number is written as bytes. As long as writer and reader use the same table the text gets through unchanged; with different tables the same bytes read as garbage. {.law}

Computers were first built to calculate, and text came later. The simplest scheme is to number every character and store the number. The question was who numbers them and how: early on each manufacturer had its own scheme, and IBM's machines and teleprinters did not share a table. In 1963 the American Standards Association published **ASCII**, the American Standard Code for Information Interchange, revised into today's form in 1967. It uses 7 bits, 128 positions: 33 control characters (line feed, carriage return, bell…), the space, digits, punctuation, and upper- and lower-case English letters.

The ASCII table is laid out with care. The digits 0 to 9 are 0x30 to 0x39, so the low four bits are the digit itself; capital A is 0x41 and small a is 0x61, just one bit apart (the bit worth 32), so "make upper case" only has to clear that bit. Designs like these saved the hardware of the day a lot of work.

::: diagram dg-ascii keys=dg.ascii
cap: Figure 4. Three ASCII characters. Upper and lower case differ in a single bit (gold); the low four bits of a digit character are the digit itself (cyan).
aria: Diagram: the hexadecimal codes and eight bits of the characters A, a and 0; A and a differ in one bit
ch: Char
code: Code
bits: Eight bits
note1: differ only in the bit worth 32
note2: low four bits = 0
:::

128 positions were enough for English and not for other languages. A byte has 8 bits and ASCII used only half; the other half, 128 to 255, each country filled its own way: Western Europe with accented letters (ISO 8859-1, also called Latin-1, and Microsoft's Windows-1252), Russia with Cyrillic, Greece with Greek. The same byte 0xE9 is é in the Western European table and й in the Russian Windows-1251.

Chinese needed far more. Common characters run to thousands and a byte names at most 256 things, so each character has to take two bytes. Mainland China published **GB2312** in 1980, with 6,763 characters and 682 other symbols, each written as two bytes, both above 0xA0 so they can never be mistaken for ASCII letters. When it ran short (many characters used in personal and place names were missing), **GBK** followed in 1995 with 21,886 characters, traditional forms included. Taiwan defined **Big5** in 1984 with some thirteen thousand traditional characters; Japan had Shift_JIS and Korea EUC-KR. Each was largely compatible with ASCII, and none with the others.

And so garbled text was born; Japanese gave it the name now used in English, *mojibake*. Mojibake is not damaged data: **not one byte is wrong; the table used to read them is**. Take the Chinese for "hello", &#x4F60;&#x597D;: written in GBK it is {=ch4.gbk}; written in UTF-8 (next chapter) it is {=ch4.u8}. Give those six UTF-8 bytes to a program that thinks they are GBK, and it looks them up two at a time in the GBK table and reads &#x6D63;&#x72B2;&#x30BD;. Give them to a program that thinks they are Latin-1, and it looks them up one at a time and reads "ä½ å¥½"; the thing in the middle that looks like a space is really byte A0, a "no-break space" in Latin-1. Both kinds turn up often in Chinese web pages and e-mail, and seeing them you can work out which two tables were confused (chapter 11 has a list).

The mojibake Chinese programmers know best is &#x951F;&#x65A4;&#x62F7; (pronounced *kun jin kao*). Its origin takes three steps. First, text written in GBK is read as UTF-8. Most GBK bytes break UTF-8's rules, and wherever the reading program cannot make sense of them it puts in the "replacement character" U+FFFD, shown on screen as a diamond with a question mark, �. Second, the already broken text is saved, as UTF-8, so each � becomes the three bytes EF BF BD. Third, someone opens it as GBK: two �s are six bytes, looked up in pairs in the GBK table, and EF BF is &#x951F;, BD EF is &#x65A4;, BF BD is &#x62F7;.

::: diagram dg-kjk keys=dg.kjk
cap: Figure 5. Where the classic garble comes from. The two-character Chinese word for "garbled text" is four bytes in GBK; read as UTF-8 none of them is valid, giving {=ch4.nrep} replacement characters; saved as UTF-8 that is {=ch4.nsaved} bytes; read once more as GBK it becomes the bottom line. These bytes can never be turned back: the original characters were lost at the second step.
aria: Diagram: four rows showing the GBK bytes of a Chinese word, the replacement characters it becomes when read as UTF-8, the UTF-8 bytes it is saved as, and the garbled Chinese characters those bytes become when read as GBK
s1: ① Written in GBK
s2: ② Read as UTF-8
s3: ③ Saved as UTF-8
s4: ④ Read as GBK
b1: {=ch4.kgbk}
b3: {=ch4.ksaved}
:::

It has two relatives. When you debug a program built with Microsoft's C/C++ compiler, uninitialised stack memory is filled with 0xCC and heap memory with 0xCD; print such memory as a GBK string and 0xCC 0xCC is &#x70EB; ("scalding") and 0xCD 0xCD is &#x5C6F;, so the screen fills with them. What they really say is: you have read memory nothing was ever written to.

There are coincidences the other way too: a wrong reading with no error at all. The GBK bytes of &#x8C22;&#x8C22; ("thank you") are {=ch4.xx}, and those four bytes happen also to be valid UTF-8; read as UTF-8 they are two Cyrillic letters, "{=ch4.xxu}". The program has no reason to be suspicious, and a Chinese word quietly turns into two Russian letters. So "it reads without errors" does not prove the reading is right: bytes in one encoding are often valid bytes in another. When browsers and editors "detect the encoding", they are really using statistics, guessing whichever reading looks most like a real language. The shorter the text, the more often they guess wrong.

The control characters hide another piece of history: the **newline**. Starting a new line on a typewriter took two actions, pushing the carriage back to the left (carriage return, CR, 0x0D) and rolling the paper up one line (line feed, LF, 0x0A). Teleprinters copied both, and so Windows still marks a new line with the two bytes CR LF, while Unix, Linux and today's macOS use LF alone, and the early Mac used CR alone. A script written on Windows and run on Linux has an invisible 0x0D at the end of every line, often the reason for an error in two files that "look identical". It is not mojibake, but it is the same illness: the two sides have different agreements about the same bytes.

Mojibake shows something bigger than characters: **bytes carry no instructions**. Nothing in a text file says "I am GBK"; a program can only guess, or rely on an agreement from outside (the charset in a web page's header, the operating system's default). With every country running its own code, the world's scripts could not appear in one document together: in an e-mail with both Chinese and French, one of them would always come out garbled. Fixing that needed one table for the whole world, which is the next chapter.

Every garble in this chapter is computed live by the bit inspector in chapter 5, using your browser's own encoding tables, and you can replay them there with any text. Real mojibake can be messier still: some programs do not insert � for bytes they cannot read but drop them, or swallow the following byte too, so the same bytes garble differently in different software. {.take}

## Unicode and UTF-8: code points are not bytes {#ch5}

::: strings
toc: Unicode and UTF-8: code points are not bytes
:::

Unicode gives every character in the world a number, its code point; UTF-8 writes the code point as one to four bytes. English letters stay one byte and common Chinese characters take three, and the leading bits of every byte say which byte of a character it is, so a reader can find character boundaries from anywhere in the text. {.law}

In the late 1980s a few engineers at Xerox and Apple set out to do something that sounds simple: one table holding every character in the world. **Unicode** 1.0 came out in 1991. The original idea was two bytes per character, on the theory that 65,536 positions would be enough; it soon turned out not to be (Chinese characters alone run to tens of thousands, and there are historic scripts and all kinds of symbols), and version 2.0 in 1996 widened the numbering space to {=ch1.uni} positions, from U+0000 to U+10FFFF. The number is called a **code point**, written U+ followed by hexadecimal: A is U+0041, é is U+00E9, the Chinese &#x4F60; ("you") is U+4F60, and 👍 is U+1F44D.

One distinction matters: **a code point is only a number, not yet bytes**. There are several ways to write the number as bytes, called encoding forms. The most direct is UTF-32, a fixed four bytes per code point: simple but wasteful, since English text becomes four times larger. UTF-16 uses two bytes per code point, and those that do not fit (above U+FFFF, most emoji among them) are made of two 16-bit units, a "surrogate pair". Windows, Java and JavaScript use UTF-16 inside, which is why one 👍 has length 2 in JavaScript.

The encoding used most on the web today is **UTF-8**, designed in 1992 by Ken Thompson and Rob Pike. Its rules fit in one table:

::: diagram dg-utf8 keys=dg.utf8
cap: Figure 6. The four shapes of UTF-8. Gold marks the marker bits: the number of 1s at the start of the first byte is the number of bytes in the character, and every following byte starts with 10. The x's are the bits of the code point itself.
aria: Diagram: four rows for code points from U+0000 to U+10FFFF, encoded as 1, 2, 3 and 4 bytes, with the marker bits at the start of each byte in gold
r1: U+0000–007F
r2: U+0080–07FF
r3: U+0800–FFFF
r4: U+10000–10FFFF
n1: 1 byte: ASCII as is
n2: 2 bytes: é, ü, щ
n3: 3 bytes: most CJK
n4: 4 bytes: emoji etc.
:::

The table is clever in several ways. First, a code point below 128 is one byte, identical to ASCII, so every old English file is automatically valid UTF-8. Second, every byte of a multi-byte character is above 127, so it can never be mistaken for an English letter or a slash, and old programs that handle file names and paths do not cut it apart. Third, **every byte announces what it is**: starting with 0, it is a one-byte character; starting with 11, it is the first byte of a character (as many bytes as there are leading 1s); starting with 10, it is a continuation. Even reading from the middle of a byte stream, stepping back at most three bytes finds the start of a character. GBK cannot do this: its second byte can fall in 0x40 to 0x7E, the same range as English letters, so reading from the middle can get out of step.

Try it with &#x4F60;: U+4F60 in binary is 0100 1111 0110 0000, 16 bits, which falls in the third row and needs three bytes. Split the 16 bits into 4, 6 and 6 and drop them into 1110xxxx, 10xxxxxx, 10xxxxxx, giving {=ch5.ni}. The bit inspector below paints each byte's marker bits gold, and you can type any text to see its code points and bytes.

::: lab ch5-model
model.title: The bit inspector
model.how: Type any text in the box, or press a preset. The cards show one character each: its code point and its UTF-8 bytes, with the marker bits in gold. Below, choose "write as" and "read as" to see what the same bytes turn into when misread; "Replay the garble" runs the three steps of chapter 4 one by one.
ctl.in: Text
ctl.w: Write as
ctl.r: Read as
p.label: Presets
kjk: Replay the garble
read.g: Characters you see
read.cp: Code points
read.u8: UTF-8 bytes
read.u16: UTF-16 units (JavaScript length)
read.gbk: GBK bytes
read.mis: Read back as
read.hex: Bytes written
gbk.lost: {n} ({k} characters not in GBK)
chain1: ① GBK bytes: {b}
chain2: ② Read as UTF-8: {t} ({n} replacement characters)
chain3: ③ Saved as UTF-8: {b}
chain4: ④ Read as GBK: {t}
say.same: Written as {w} and read as {r}, the text comes back unchanged.
say.diff: Written as {w} and read as {r}: the same {n} bytes read as different characters. The bytes are fine; the table is wrong.
say.lost: {k} characters do not exist in {w}, so they became "?" on the way out, and no reading can bring them back.
:::

Type the "family" emoji 👨‍👩‍👧 and the readouts are startling: on screen it is one picture, but it is {=ch5.famCp} code points (man, zero-width joiner, woman, zero-width joiner, girl), {=ch5.famU8} bytes of UTF-8, and length {=ch5.famU16} in JavaScript. Skin tones, flags and family groups are all made this way, by gluing several code points into one picture. Likewise "é" can be the single code point U+00E9, or the letter e followed by a "combining acute accent", U+0301; the two look the same, but one is one code point and the other two. The unit that "looks like one character" on screen is what Unicode calls a **grapheme cluster**.

So "how long is this text?" has at least four answers: how many characters you see (grapheme clusters), how many code points, how many UTF-16 units, how many UTF-8 bytes. Database column limits, text messages charged per character, and passwords "up to 20 characters" often trip here: the user sees 19 characters and the program counts 25. Nobody has miscounted; the two sides count in different units.

Chinese readers meet the gap between code points and bytes somewhere else too: **rare characters**. The twenty-odd thousand most common Chinese characters in Unicode sit in the "CJK Unified Ideographs" block starting at U+4E00, three bytes in UTF-8. Rare characters added later are spread over several "extension" blocks, and the biggest of them, tens of thousands of characters, sit above U+20000: {=ch5.rare} bytes in UTF-8, a surrogate pair ({=ch5.rareU16} units) in UTF-16, and absent from GBK altogether. An old system that leaves only two or three bytes per character, or understands only GBK, cannot enter the name of someone whose name contains such a character. That is one reason later versions of GB 18030 take in the characters of these extension blocks too (chapter 10). In passing: Unicode merges Chinese, Japanese and Korean characters that are written alike into one code point, "Han unification"; the same code point may be drawn slightly differently by a Chinese font and a Japanese one, but that is a matter for fonts, not for the encoding.

Now choose "write as UTF-8, read as GBK" and type &#x4F60;&#x597D;: that is the &#x6D63;&#x72B2;&#x30BD; of chapter 4. Switch to "read as Latin-1 (Windows-1252)" for "ä½ å¥½". Press "Replay the garble" and the four steps appear line by line. None of these are strings typed into the page; your browser's encoding tables compute them live.

UTF-8 has one small nuisance, the **BOM** (byte order mark): some editors put the three bytes EF BB BF at the start of a UTF-8 file to "declare" that it is UTF-8. A BOM is useful for UTF-16 (it marks the byte order), unnecessary for UTF-8, and some programs choke on it, for instance a script whose first line now begins with three invisible bytes. The file inspector in chapter 8 includes a text file with a BOM.

The inspector decodes GBK, Latin-1 and UTF-16 with the browser's TextDecoder, and writes GBK by looking the decoding table up in reverse; its UTF-8 encoder is written by hand from the rules of RFC 3629 and is checked in the tests against the browser's own encoder, code point by code point. It does not do Unicode "normalisation" (turning the two spellings of é into one), nor bidirectional text (Arabic and Hebrew run right to left). {.take}

## Pictures: a grid of numbers {#ch6}

::: strings
toc: Pictures: a grid of numbers
:::

A picture is cut into a grid of pixels, and each pixel records three numbers: how bright its red, green and blue are. The bits per number are the bit depth, 8 bits giving 256 levels; width × height × 3 × bit depth is the picture's size without compression. {.law}

Look closely at an old television, or at a phone screen through a magnifier, and you see a grid of tiny dots, each made of three still smaller lights, red, green and blue. The cone cells that sense colour in the human eye come, broadly, in three kinds, so three lights mixed in different proportions can make a person see most of the colours of everyday life; why that works is explained in [[concept:metamerism-rgb-subpixels]]. For a machine it means a pixel needs only three numbers.

::: diagram dg-pixel keys=dg.pixel
cap: Figure 7. A bitmap is a table of numbers. The enlarged square is this page's gold, stored as three bytes: red 233, green 185, blue 73. The whole picture is groups of three bytes like this, one row after another.
aria: Diagram: an enlarged grid of pixels on the left, one square taken out, and its red, green and blue bytes on the right
r: Red
g: Green
b: Blue
px: One pixel
row: Row after row
:::

The bits per number are the **bit depth**. The most common is 8 bits per channel, 256 levels from 0 to 255; three channels make 24 bits, enough for 2²⁴ = {=ch6.c24} colours, often called "true colour". Why 256 levels? Roughly because at ordinary brightness two neighbouring levels are already close to the smallest difference the eye can see; with fewer, a smooth sky breaks into visible rings of colour.

::: lab ch6-model
model.title: A grid of pixels
model.how: In the middle is a small picture, 16 × 16 pixels. Drag the bit depth from 8 bits per channel down to 1 and watch the gradient of the sky turn into bands; switch between colour and greyscale. Under the picture are the bits actually stored for the two pixels in the gold frame; below that, choose another size to see how many bytes the same depth takes for a real photo.
ctl.b: Bits per channel
ctl.c: Colour
c.rgb: Colour (3 channels)
c.grey: Greyscale (1 channel)
ctl.z: At this size
z.tiny: 16 × 16
z.hd: 1920 × 1080
z.uhd: 3840 × 2160
z.photo: 4000 × 3000
cv.aria: A 16 × 16 pixel picture of a sky gradient, a sun and a hill, requantised to the chosen bit depth
read.bpp: Per pixel
read.cols: Colours possible
read.used: Colours this picture uses
read.size: Uncompressed size
row.label: The bits actually stored for the two pixels in the gold frame ({b} bits per channel):
say: {b} bits per channel, {bpp} bits per pixel, {cols} possible colours; this small picture uses <em>{used}</em>. A {w} × {h} picture takes {size} uncompressed.
:::

At 4 bits the sky's smooth gradient turns into a few clear bands; at 1 bit each channel is only fully on or fully off, and the whole picture has just {=ch6.used1} colours. At 8 bits the 16 × 16 picture uses {=ch6.used8} colours, at 4 bits {=ch6.used4}. The banding is called "posterisation", and you can see it in heavily compressed images online or in dark scenes of a video.

Now some arithmetic. A 12-megapixel photo from a phone is roughly 4000 × 3000 pixels at 3 bytes each, {=ch6.photo} bytes uncompressed, about 36 MB. A 4K screen (3840 × 2160) needs {=ch6.uhd} bytes for one frame, and at 60 frames a second that is {=ch6.uhd60} bytes a second, almost 1.5 GB. Yet the photos in your gallery are usually a few megabytes and a video a few megabits a second. The missing factor, about ten for the photo and in the thousands for the video, is compression, which is chapter 9. How a screen's bytes travel row by row to the panel is told in [[how-pixels-reach-a-screen]].

Sometimes a pixel has more than three channels. Semi-transparent icons, or one picture laid over another, need a fourth, **alpha**, where 0 is fully transparent and 255 fully opaque: four bytes, 32 bits, per pixel. The other way round, a black-and-white photo needs one channel, one byte per pixel, a third of the colour size; switch the model above to greyscale to see it.

Besides bitmaps there is another way to store a picture: **vector graphics**. Instead of the colour of every square, it records "draw a line from here to there and fill it with this colour". Fonts and icons are mostly stored this way, and they never turn jagged however far you zoom in. The diagrams in this essay are vector graphics (SVG), which are really text: a list of drawing instructions.

This model only quantises: it redistributes the values 0 to 255 over 2ⁿ levels. It leaves out two things real images do: an 8-bit value is not proportional to brightness, because a "gamma" curve gives more of the limited levels to the dark tones the eye is sensitive to; and each square of a camera sensor actually senses only one colour, with the other two guessed from its neighbours. A picture woven into cloth is stored square by square too; see [[how-knitting-and-weaving-work#ch9|Knitting vs Weaving, chapter 9]]. {.take}

## Sound: forty-four thousand numbers a second {#ch7}

::: strings
toc: Sound: forty-four thousand numbers a second
:::

Sound is air pressure changing over time. Turning it into numbers takes two cuts: measure at regular moments (the sample rate), and record each measurement as one of a limited number of steps (the bit depth). A CD measures 44,100 times a second, 16 bits each time, on two channels. {.law}

A microphone turns changes in air pressure into a voltage that rises and falls on a wire, and that curve is continuous: between any two moments there are infinitely many more, between any two voltages infinitely many more. A machine can store only a finite number of numbers, so it makes two cuts. The first cuts time: measure the voltage at fixed intervals, and the number of measurements a second is the **sample rate**. The second cuts size: each measurement is recorded as the nearest of 2ⁿ steps, n is the **bit depth**, and the step is called **quantisation**.

How fine must the first cut be? The sampling theorem says that if the sample rate is more than twice the highest frequency in the signal, the original curve can be rebuilt exactly; below that, high sounds masquerade as low ones, which is called aliasing. Human ears hear roughly 20 Hz to 20,000 Hz, so the rate must exceed 40,000 a second. Why CDs chose the odd number 44,100 is usually traced to the video recorders that early digital audio was stored on; that story is not told here. Why sampling can "see wrong" has a hands-on model in [[concept:sampling]], so this chapter does not repeat it and looks only at the second cut.

::: lab ch7-model
model.title: Sampling and quantising a sound
model.how: The grey line is the original sound (a 440 Hz tone plus its third harmonic), the gold dots are the samples, and the cyan steps are the quantised values that are stored. Drag the sample rate and the bit depth: below 4 bits the steps are plain to see; watch how the signal-to-noise ratio and the size of one minute change on the right.
ctl.r: Sample rate
ctl.b: Bit depth
cv.aria: A 4-millisecond stretch of a sound wave with its sample points and quantised steps
cv.x: time (ms) →
cv.y: voltage
read.lv: Quantisation steps
read.snr: Signal-to-noise (measured)
read.br: Bits per second (stereo)
read.min: One minute (stereo)
say: {r} times a second, {b} bits each: {lv} steps, and the quantisation error sits like a layer of hiss <em>{snr}</em> below the signal. One minute of stereo takes {min} uncompressed.
:::

The gap between the steps and the original curve sounds like a faint hiss, **quantisation noise**. Each extra bit doubles the number of steps and halves the error, lowering the noise by about 6 decibels. For a sine wave that fills the whole range the signal-to-noise ratio is about 6.02n + 1.76 dB: 8 bits give {=ch7.snr8t} dB, and the model measures {=ch7.snr8} dB; 16 bits give {=ch7.snr16t} dB, and it measures {=ch7.snr16} dB. 16 bits make {=ch7.lv16} steps and span almost a hundred decibels from softest to loudest, roughly from a sound you can only just hear to a drill beside your ear.

::: diagram dg-cd keys=dg.cd
cap: Figure 8. The arithmetic of CD audio. Multiply three numbers for the bits per second; a minute without compression is just over ten megabytes.
aria: Diagram: 44,100 samples a second times 16 bits times 2 channels equals 1,411,200 bits a second, about 10.6 megabytes a minute
rate: samples/s
bits: bits each
ch: channels
eq: Per second
min: Per minute
v1: 44,100
v2: 16
v3: 2
v4: {=ch7.cdbr} bits
v5: {=ch7.cdmin} bytes
:::

So a CD stores {=ch7.cdbr} bits a second and {=ch7.cdmin} bytes a minute, about 10 MB, and an album runs to hundreds of megabytes. The telephone asks far less: the digital trunk lines of fixed telephony sample 8,000 times a second at 8 bits (with a companding curve that gives quiet sounds more of the steps), {=ch7.tel} bits a second, which is why voices on the phone sound muffled, with the highs gone. The music apps of today mostly play lossy compressed audio at one or two hundred kilobits a second, nearly ten times smaller than a CD; that again is chapter 9.

Put this chapter beside the last and they turn out to be one thing: **a picture is sampled in space and quantised in brightness; a sound is sampled in time and quantised in pressure.** Width × height corresponds to sample rate × duration, bits per channel to bits per sample, colour channels to audio channels. That is why this essay treats them as one idea used twice.

Video stacks the two: dozens of pictures a second, plus a soundtrack. Run chapter 6's arithmetic: 1920 × 1080 at 30 frames a second and 24 bits a pixel takes {=ch7.vid} bits a second uncompressed, almost 1.5 Gbit/s, more than most home connections can carry. Yet an HD film streams at a few megabits a second. The missing factor of hundreds comes partly from "neighbouring frames are almost the same" and partly from "details the eye cannot see can be thrown away", which is chapter 9.

The model quantises uniformly, without dither (adding a little noise before quantising so the hiss sounds more natural) and without companding. The measured signal-to-noise ratio is computed for a full-range sine wave over two hundred thousand samples; at very few bits the formula 6.02n + 1.76 stops being accurate, and you can see measurement and formula part ways at 1 and 2 bits. For how digital sound compares with a vinyl record, see [[how-vinyl-records-work#ch9|How Do Vinyl Records Work?, chapter 9]]. {.take}

## The same bits, read different ways {#ch8}

::: strings
toc: The same bits, read different ways
:::

Bits do not say what they are. The same four bytes can be four letters, an integer, a fraction, or a pixel with transparency. What tells a program how to read them is a variable's type, a file format's specification and the magic number at the start of a file; the file extension is only a hint. {.law}

Every chapter so far has said one thing: first the agreement, then the meaning. This chapter puts it on the table. Take the four bytes 42 49 54 53; the figure below reads them five times:

::: diagram dg-same keys=dg.same
cap: Figure 9. Five readings of the same four bytes. None of them is "the right one"; only the reading the writer used gives the intended meaning.
aria: Diagram: the four bytes 42 49 54 53 read as the text BITS, as a big-endian integer, as a little-endian integer, as a 32-bit float and as one pixel with transparency
bytes: Four bytes
t: As text (ASCII)
be: As an integer (big-endian)
le: As an integer (little-endian)
f: As a 32-bit float (big-endian)
px: As a pixel (RGB + alpha)
vt: BITS
vbe: {=ch8.be}
vle: {=ch8.le}
vf: {=ch8.f}
:::

Read as text, it is the ASCII "BITS". To read it as a 32-bit integer you first have to answer a question: which of the four bytes is the "high" end? Take the first byte as the most significant and you have **big-endian**, giving {=ch8.be}; take the first byte as the least significant and you have **little-endian**, giving {=ch8.le}. Both orders are in use: most of today's computer and phone chips are little-endian, while network protocols traditionally send numbers big-endian, so programs convert when they send and receive. This is called **byte order**, or endianness. Read as a float, split into the three fields mentioned in chapter 3, it is {=ch8.f}. Read as a pixel, it is a semi-transparent slate blue.

A "type" in a program is the everyday form of the same thing. Writing int x or float y tells the compiler "read these bytes this way". Get the type wrong, say by reading a float's bytes as an integer, and the program raises no error; it just gets a baffling large number.

Files are the same. A file is a string of bytes and nothing else. So when you double-click one, how does the computer know whether to open an image viewer or a music player? There are two clues. One is the **extension**, .png, .mp3, .docx: an agreement written in the file name, which you can change at will without altering one byte of the content. The other is inside the file: most formats require the first few bytes to be a fixed value, the **magic number**, or file signature. A PNG image always starts with the eight bytes 89 50 4E 47 0D 0A 1A 0A, bytes 2 to 4 being ASCII "PNG"; JPEG starts FF D8 FF; PDF starts "%PDF"; a ZIP archive starts "PK", the initials of its author Phil Katz, and Word's .docx and Android's .apk are ZIP archives underneath, so they start with PK too.

The PNG signature is thoughtfully designed: the top bit of the first byte, 0x89, is 1, so a transfer channel that strips the top bit (some carried only 7 bits) is caught at once; the 0D 0A after "PNG" is a Windows newline and the final byte, 0A, a Unix newline, so a program that "helpfully" converts line endings in transit breaks the signature; and the 1A between them meant "end of file" on old DOS systems, so typing the file at the prompt stopped there instead of spraying binary across the screen.

::: lab ch8-model
model.title: The file inspector
model.how: The top row holds five tiny files, each generated byte by byte by the page's code from its format's specification. Pick a file, then a way to read it: hexadecimal, as text, each byte as a grey square, or by its format's rules. The last one, "photo.txt", is the PNG with its extension changed.
ctl.f: File
ctl.v: Read as
v.hex: Hex
v.text: Text
v.grey: Byte = grey square
v.fmt: By its format
read.name: File name
read.size: Size
read.type: Magic number says
read.head: First bytes
t.png: PNG image
t.bmp: BMP image
t.wav: WAV sound
t.bom: UTF-8 text with BOM
t.unknown: Not recognised
fmt.img: Read by the format: {w} × {h} pixels:
fmt.wav: Read by the format: {n} 16-bit samples at {r} Hz:
fmt.txt: BOM removed, read as UTF-8:
say.match: Extension and magic number agree: this is a <em>{t}</em>, {n} bytes.
say.renamed: The extension says text; the magic number says <em>{t}</em>. Renaming changed not a single byte, and an image viewer will still open it.
:::

Compare tiny.png and tiny.bmp in the inspector. They hold the same 3 × 2 picture (top row red, green, blue; bottom row black, grey, white), one in {=ch8.png} bytes and the other in {=ch8.bmp}. The pixels themselves are only 3 × 2 × 3 = 18 bytes; the rest is the "manual": how wide and tall the picture is, how many bits a pixel has, what order the colours are in, at which byte the data starts. The BMP manual reveals some history too: its rows are stored bottom to top, colours in blue-green-red order, each row padded to a multiple of 4 bytes, and every integer is little-endian. PNG's integers are big-endian, and every chunk of data is followed by a checksum (a CRC), so damage to the file can be detected. The two formats write the same picture entirely differently, and that is what a "file format" means: a detailed agreement about how to read these bytes.

Programs themselves are such a string of bytes. A runnable program file holds the processor's instructions, and each instruction is also a few bytes written to an agreement: the first bits say "what to do", the rest "to what". On Linux such a file starts with 7F 45 4C 46 (7F followed by "ELF"), on Windows with "MZ". Instructions and data sit in the same memory and are both just bits read differently: that is the idea of the "stored program", whose origin is told in [[switches-that-compute#ch9|chapter 9 of "How a Pile of Switches Learned to Do Arithmetic"]], and later rungs of this series build such a machine from scratch.

Now pick photo.txt. Its extension says text, but its magic number plainly says PNG. Read as text, the screen fills with ‰PNG and a heap of strange symbols, which is what you see when you open a picture in a text editor: the bytes are fine, the reading is wrong.

The five files in the inspector are tiny and use only the simplest corner of each format: the PNG data is not compressed ("stored" mode) and the WAV has one channel. A real PNG uses DEFLATE compression and may carry a dozen more kinds of chunk for colour space, transparency and metadata. {.take}

## What real machines add: compression and error correction {#ch9}

::: strings
toc: What real machines add: compression and error correction
:::

Every size computed so far is "uncompressed", and almost nothing in the real world is stored that way. Before storing, data is compressed, removing what can be predicted; before sending, error-correcting codes are added, spending some extra bits so mistakes can be put right. {.law}

Chapter 6 found that a 12-megapixel photo is 36 MB uncompressed, while the photos on a phone are often a tenth of that or less. Where did all those bits go? The answer is in a sentence planted in chapter 1: telling k things apart takes ⌈log₂ k⌉ bits **provided every thing is equally likely**. Real photos are not random pixels: a pixel of sky is almost the same as its neighbour, the next sample of a piece of music is close to the last, and in Chinese text the particle &#x7684; appears vastly more often than &#x9F98;. What can be guessed need not be written in full.

Compression comes in two kinds. **Lossless compression** (ZIP, the DEFLATE inside PNG, FLAC audio) guarantees every bit comes back; it works by finding repeats and giving common things short codes, and how far it can go is bounded by the data's entropy. [[how-much-a-wire-can-carry#ch2|Chapter 2 of "How Much a Wire Can Carry"]] shows how Huffman and arithmetic coding approach that bound, and [[how-much-a-wire-can-carry#ch3|chapter 3 there]] explains why "compression is prediction". **Lossy compression** (JPEG, MP3, AAC, video codecs) goes further, throwing away detail that eyes and ears barely notice, such as fine high-frequency texture in an image or a soft sound masked by a loud one. JPEG and MP3 both cut sizes to a fraction, from a few times to dozens of times smaller, on condition that the result looks or sounds about the same.

::: diagram dg-stack keys=dg.stack
cap: Figure 10. The layers of coding data passes through from content to wire (schematic). This essay covers the top layer; compression and error correction are on the linked pages.
aria: Diagram: four layers from top to bottom: content written as bits, compression removing what can be predicted, error correction adding check bits, and finally the signal on a wire or disc
l1: Content → bits (this essay)
l2: Compression: remove what can be guessed
l3: Error correction: add check bits
l4: Signal on wire, disc or flash
s1: bit depth, sampling, text encoding
s2: smaller
s3: a little bigger
s4: makes mistakes
:::

The other direction is **error correction**. Wires pick up interference, flash cells leak, discs get scratched, and now and then a cosmic ray flips a bit in memory. So before data is stored or sent, extra bits are added by rule. The simplest is a "parity bit" after every 7 bits, making the count of 1s always even, so a single wrong bit is noticed; a Hamming code adds a few more bits and can say which bit is wrong and flip it back, with a hands-on model in [[concept:hamming-code]]; the [[how-much-a-wire-can-carry#ch8|Reed–Solomon codes]] in CDs and QR codes repair a whole run of damage, which is why a scratched CD still plays. Compression removes redundancy and error correction deliberately adds it; they pull in opposite directions, so real systems always compress first and add error correction after.

Then one last layer: bits finally have to become a physical signal. A network cable does not simply carry "high voltage for 1, low for 0"; it uses several voltage levels with clocking and coding rules to send several bits at a time, and one cell of flash memory may hold 3 or 4 bits as different amounts of charge. All of that belongs to the next rung, starting from [[how-much-a-wire-can-carry]] and the next essay in this series, on transistors.

This chapter has no model; it only puts the uncompressed sizes back into the real world. Compression ratios vary widely with content, and "about a tenth" is only the rough order for phone photos, not a fixed ratio. For how a QR code finds its own mistakes, see [[how-qr-codes-work#ch5|How Do QR Codes Work?, chapter 5]]. For how a phone photo gets that small, see [[how-jpeg-shrinks-a-photo#ch4|How Does JPEG Compression Work?, chapter 4]]. {.take}

## The frontier: encoding is still changing (December 2026) {#ch10}

::: strings
toc: The frontier: encoding is still changing
:::

The basic ways of writing things as bits have not changed in decades. What changes is what is in the tables and what people choose: Unicode adds characters every year, Chinese encoding has a new mandatory standard, UTF-8 has all but unified the web, and the bit depth of pictures and sound is creeping up. {.law}

Each item below carries a date and a grade: <span class="gr gr1">Established</span> means a formally published standard, <span class="gr gr2">Deployed</span> means something already in wide use, and <span class="gr gr3">Claimed</span> means a statement by an organisation, company or statistics site that this essay has not independently verified. The chapter was written in December 2026 from what the author knows; the author's knowledge has a cut-off, and the newer an item, the more likely it has moved on.

### Text {#h.text .sub3}

- <span class="gr gr1">Established</span> Unicode publishes a new version roughly every September, each adding a few hundred to a few thousand characters, mostly historic scripts, minority scripts, new emoji and extensions of the CJK ideographs. Version 17.0, of September 2025, holds close to 160,000 characters in all. Whether a 2026 version has appeared, and how many characters it holds, this essay has not checked. {#f1}
- <span class="gr gr1">Established</span> The Chinese national standard GB 18030-2022, *Information technology — Chinese coded character set*, took effect on 1 August 2023 as a mandatory standard. GB 18030 maps one-to-one onto Unicode: common characters keep their two-byte GBK codes and the rest use four bytes, so it stays compatible with GBK and can still write every Unicode character. {#f2}
- <span class="gr gr3">Claimed</span> According to the statistics site W3Techs, more than 98% of websites used UTF-8 around 2025. This counts sites in its sample, not traffic. {#f3}
- <span class="gr gr3">Claimed</span> Python's PEP 686 plans to make UTF-8 the default for reading and writing text files from version 3.15, no longer following the operating system's locale; 3.15 was scheduled for October 2026, and this essay has not checked whether it shipped on time. {#f4}

### Pictures and sound {#h.media .sub3}

- <span class="gr gr2">Deployed</span> HDR video and screens use 10 bits per channel (the HDR10 standard) or 12, together with a new brightness curve (SMPTE ST 2084, usually called PQ), so the same bits cover a range from very dark to very bright; this is where chapter 6's "gamma" curve gets replaced. {#f5}
- <span class="gr gr2">Deployed</span> The image format AVIF (based on the AV1 video codec, published 2019) is supported in all the major browsers; at equal quality it is usually a good deal smaller than JPEG, though how much smaller varies widely from picture to picture. {#f6}
- <span class="gr gr3">Claimed</span> JPEG XL (ISO/IEC 18181, 2022) can losslessly repack an old JPEG into a smaller file. Apple's Safari has supported part of it since 2023. Google's Chrome removed its experimental support in 2023 and brought it back, with a newly written decoder, in version 155 of 6 October 2026. Firefox has supported it since version 158 of 13 October 2026. In December 2026 the site caniuse still listed Edge as not supporting it, and this essay has not checked how many websites use it. {#f7}
- <span class="gr gr3">Claimed</span> Lossless and high-resolution audio have reached mainstream streaming: Apple Music has offered lossless audio up to 24 bits and 192 kHz since 2021, and Spotify, by its own announcement, began offering lossless in 2025 (up to 24 bits and 44.1 kHz). Whether the extra dynamic range of 24 bits over 16 is audible in ordinary surroundings is disputed. {#f8}

The frontier list is facts, not a model. How text is *displayed* (emoji, normalisation, bidirectional text, font rendering) is far more complicated than how it is *stored*, and none of it is covered here. {.take}

## Use it: read mojibake, estimate sizes {#ch11}

::: strings
toc: Use it: read mojibake, estimate sizes
:::

Two things you can use straight away: when you see mojibake, work back from its look to the two tables that were confused; when you see a file, estimate its uncompressed size from "width × height × channels × depth" or "rate × depth × channels × duration". {.law}

**Reading mojibake.** Garbled text comes in a few common looks, each pointing to one kind of mix-up. Every one of them can be replayed in the bit inspector of chapter 5.

- A screen of rare-looking Chinese characters, like &#x6D63;&#x72B2;&#x30BD; or &#x9428;&#x52EC;&#x6783;&#x6D60;: Chinese written in UTF-8 was read as GBK. Reopen it as UTF-8 and all is well; the original is intact. {#m1}
- Accented Latin letters like "ä½ å¥½" or "Ã©": UTF-8 was read as Latin-1 or Windows-1252, common in old English-language software and e-mail. Again, reopen it as UTF-8. {#m2}
- A row of � or of &#x951F;&#x65A4;&#x62F7;: at some step unreadable bytes were replaced with the replacement character and saved back. The original characters are gone; only an earlier copy can help. {#m3}
- Rows of &#x70EB; or &#x5C6F;: the program read uninitialised memory. That is not an encoding problem but a bug. {#m4}
- A row of question marks ???: the writer's encoding did not have these characters (storing emoji in GBK, say, or Chinese in Latin-1), and they were lost the moment they were written. {#m5}

A useful habit: wherever the choice is yours, use UTF-8 without a BOM; with a file someone else gave you, do not rush to "save as" before you know its encoding, because opening it wrongly can be undone and saving it wrongly often cannot.

**Estimating sizes.** Every size in this essay is a few numbers multiplied together. A photo: pixels × 3 bytes. A screen frame: width × height × 3. CD music: 44,100 × 2 bytes × 2 channels, about 176 kilobytes a second. A page of plain Chinese text, say a thousand characters, is about three thousand bytes in UTF-8 and about two thousand in GBK. A complete example: a 3-minute song at CD quality is {=ch11.song} bytes uncompressed, about 32 MB; the common 128 kbit/s lossy version in a music app is {=ch11.mp3} bytes, under 3 MB, about an eleventh. If your estimate differs from the real file by a factor of a few to dozens, it was compressed; if they are about equal, it was not; and if the real file is even bigger, the format carries something else as well (thumbnails, metadata, several resolutions). The habit helps you judge whether a file should be that big, why a web page is slow, why a transfer took so long.

That is the first rung: anything at all can be written as a string of bits, as long as we agree how to cut it, how to number it and how to read it. The next rung asks what these zeros and ones are physically, and how a great many switches process them, from transistors to logic gates: the next essay in this series, *How a Transistor Becomes a Logic Gate*. {#p-next}

::: footer
**Sources.** C. E. Shannon, A Mathematical Theory of Communication, Bell System Technical Journal 27, 1948. ASA X3.4-1963 and USAS X3.4-1967 (ASCII). GB 2312-1980, Code of Chinese graphic character set for information interchange, primary set; Chinese Internal Code Specification (GBK) 1.0, 1995; GB 18030-2022, Information technology — Chinese coded character set. The Unicode Standard (Unicode Consortium, version notes). F. Yergeau, UTF-8, a transformation format of ISO 10646, RFC 3629, 2003. IEEE 754-2019, Standard for Floating-Point Arithmetic. WHATWG Encoding Standard (the GBK, Windows-1252 and UTF-16 tables browsers use). W3C/IETF, PNG (Portable Network Graphics) Specification (RFC 2083, 1997). Microsoft, BMP file format documentation (BITMAPINFOHEADER). Microsoft/IBM, the RIFF WAVE format. IEC 60908 (CD digital audio, the "Red Book"). ITU-T G.711 (64 kbit/s pulse-code modulation for telephony). W3Techs, Usage statistics of character encodings for websites. Python PEP 686. The source list and how each fact was checked are in BRIEF.md in this page's folder.

**Models.** Chapter 1: halving search, asking "is it ≥ the midpoint?" at each step. Chapter 2: any integer stored in W bits modulo 2ᵂ, then read back as unsigned and as two's complement. Chapter 5: UTF-8 written by hand from RFC 3629; GBK, Windows-1252 and UTF-16 via the browser's TextDecoder, with GBK and Windows-1252 writing obtained by inverting the decoding tables. Chapter 6: values 0–255 requantised to 2ⁿ levels. Chapter 7: a mid-rise uniform quantiser, the signal-to-noise ratio measured on 200,000 samples of a full-range sine wave. Chapter 8: five files generated byte by byte from the PNG, BMP and WAV specifications, with the PNG's CRC and Adler-32 checksums computed by the page. This essay was written by Claude (Anthropic's AI) and has not yet had a human review.
:::
