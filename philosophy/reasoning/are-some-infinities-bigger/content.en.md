---
lang: en
title: Are Some Infinities Bigger Than Others? Hilbert’s Hotel Explained · A Hands-On Essay
desc: Are some infinities bigger than others? Yes. Run Hilbert’s hotel, number every fraction, and see why no list can hold every decimal, even if you add what’s missing.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
:::

# Are Some Infinities Bigger Than Others? Hilbert’s Hotel Explained {#hero}

::: strings
kicker: Philosophy & Reasoning · Arguments · A hands-on essay
:::

Neither pile ever runs out.<br>Can one still hold more? {.sub}

**Yes. Some infinities really are bigger than others.** The trick is not to count but to pair. If two collections can be matched one to one with nobody left over, they have the same size. By that test there are as many even numbers as whole numbers, and as many fractions too, although it doesn’t look that way. But however you try to match the whole numbers with the points on a line, some points are always left out, so there are more points. Hilbert’s hotel is the story of the first half: a full hotel that can still take more guests. The second half needs a short proof. Is there a size in between the two? Mathematicians have proved that today’s standard rules, as long as they contain no contradiction, can’t answer that. {.lead}

An AI wrote this page, and you can read it if you know what a fraction is. The history was checked against texts and scholarly sources I could open, and the page says when a quotation is second-hand. All five experiments compute their numbers as you play. Nobody can draw infinitely many things, so each one says how far it checked. {.note}

## How can you compare two piles that never end? {#ch1}

::: strings
toc: Comparing endless piles
:::

To know whether two piles are equally big, you don’t need to know how big either is. Pair things off and see whether anything is left over. {.law}

When you lay a table, you don’t count the cups and then count the saucers. You put a cup on each saucer. No bare saucers and no spare cups means there are as many of one as of the other. You may never find out whether that was seven or seventy.

::: diagram dg-pair keys=dg.pair
cap: Figure 1. You can see whether there are as many without counting. Sketch.
aria: The upper row has seven saucers, each joined by a line to a cup above it. The lower row has seven saucers but only five cups, and the two bare saucers are marked in red.
a: A cup for every saucer: as many
b: Two bare saucers: more saucers
:::

Counting is itself a kind of pairing. You hand out “one, two, three…” to the things in front of you, and the last number you use is the answer. So pairing is the more basic of the two. If the things never end, there is no last number and counting breaks down. Pairing still works.

A matching in which everybody has a partner, and only one, is called a **one-to-one correspondence** (or a bijection). From here on, “as many” means exactly this: **there is a one-to-one matching between them.**

Notice the words “there is”. With finite piles it makes no difference how you match. Seven cups and seven saucers come out even whatever order you take them in. With endless piles that stops being true. The same two piles can leave someone over with one matching and come out perfectly even with another. In chapter 3 you’ll do it yourself.

“As many means they can be paired” is a choice, not something that fell from the sky. For finite piles it agrees with common sense completely. For infinite ones it costs you another piece of common sense. Chapter 3 says which. {.take}

## Hilbert’s hotel explained: how can a full hotel take more guests? {#ch2}

::: strings
toc: Hilbert’s hotel
:::

A hotel with endlessly many rooms, all of them taken, can fit in one more guest if everybody moves. It can even fit in endlessly many coaches, each with endlessly many people on board. {.law}

When an ordinary hotel is full, it’s full. Somebody is in every room, and all the front desk can do is apologise.

Now imagine a hotel with rooms 1, 2, 3, 4 and so on. There is no last room, and each has a guest in it. A new guest arrives. The manager makes an announcement: “Would everyone please move to the room one number higher.” Room 1 goes to room 2, room 2 goes to room 3, and so on. Everyone has somewhere to go, because every number has a next number. Room 1 is now free.

::: diagram dg-move keys=dg.move
cap: Figure 2. Everyone moves along by one, and room 1 is free. Only the first five rooms are drawn.
aria: An upper row of five boxes numbered one to five, then dots. An arrow runs from each box to the box one place to the right in the lower row. The first box of the lower row says new, and the others hold guests one to four.
a: Before (the number is the guest)
new: new
b: After (room numbers are below the boxes)
:::

This story is often called **Hilbert’s hotel paradox**. The mathematician David Hilbert used it in lectures in the winter of 1924–25 to show how the infinite differs from the finite, and he didn’t publish it. According to the historian of science Helge Kragh, it became famous through a popular book of 1947 by the physicist George Gamow.

One guest is easy. What about a coach with endlessly many seats? What about endlessly many of those coaches? You’re the manager now.

::: lab ch2-model
model.title: You run the hotel
model.how: Choose who arrives, then choose an announcement. The one it starts with frees only one room, so find another that houses the whole coach. Then let endlessly many coaches come at once.
arrive.label: Arriving:
arrive.one: One guest
arrive.coach: One coach
arrive.many: Endless coaches
rule.label: Announcement:
rule.up: Up one room
rule.dbl: Double your number
rule.pow: Powers of primes
ctl.n: Follow the guest from room
ctl.c: Follow coach
ctl.s: Follow seat
cv.aria: The first rooms of the hotel. Each cell shows the room number at the top and who is in it now. Gold is an old guest, cyan a newcomer, and a dashed outline an empty room.
cv.old: Old guest
cv.new: Newcomer
cv.free: Empty
cv.seat: s{s}
read.old: This old guest goes to
read.new: This newcomer goes to
read.double: Shared rooms in the first 200
read.empty: Empty rooms in the first 200
room: room {v}
none: no room
say.up.one: Everyone moves up one and the newcomer gets room 1. <em>Exactly full, with no room empty</em>.
say.up.coach: Only room 1 is free. Seat 1 gets in, and <em>everyone behind has no room</em>. Moving everybody up by 100 would house only 100 people. Try another announcement.
say.up.many: One free room, and endlessly many coaches outside. <em>Only one person gets in</em>.
say.dbl.one: It works, but the old guests now have the even rooms and there is only one newcomer, so every odd room from 3 up is empty: {e} of the first 200. <em>A full hotel now has empty rooms</em>, and nobody has left.
say.dbl.coach: Old guests take the even rooms, and seat s takes the s-th odd room. <em>No room empty, nobody left out</em>.
say.dbl.many: Old guests take the even rooms. The newcomers form one queue (chapter 4’s slanted lines show how) and fill the odd rooms in order. <em>No room empty, nobody left out</em>.
say.pow.one: Old guest n goes to room 2ⁿ and the newcomer to room 3. It works, but the waste is startling: {e} of the first 200 rooms are empty.
say.pow.coach: Old guest n goes to room 2ⁿ and seat s to room 3ˢ. Nobody has to share, because a power of 2 is never a power of 3. {e} of the first 200 rooms are empty, and <em>yet nobody is without a room</em>.
say.pow.many: Old guests take the powers of 2, the first coach the powers of 3, the second the powers of 5, and so on, one prime for each coach. There are endlessly many primes, so they don’t run out. {e} of the first 200 rooms are empty, and <em>yet everyone in the world is housed</em>.
:::

“Double your number” frees all the odd rooms, so a whole coach fits. Endlessly many coaches fit as well, in at least two ways. One is to put all the newcomers into a single queue first. The other uses primes: the person in seat 3 of coach 2 goes to room 5 × 5 × 5 = {=ch2.pow}. That works because [[number-combinatorics#step0|a number can be split into primes in only one way]], so no two people are ever given the same key.

People sometimes conclude that infinity plus one is bigger than infinity. The hotel shows the opposite. There is one guest more, the rooms are the same rooms, and they are just enough. **Infinity plus one is the same size as infinity**, and so is infinity plus infinity.

Others say that the hotel is so absurd that it proves there is nothing infinite in the real world. Philosophers have argued about this seriously. It needs an extra premise: that what sounds absurd can’t happen. The hotel contains no contradiction. It only clashes with habits we learned from finite hotels. Nor does it prove that anything real *is* infinite.

The story leaves something out. How long does it take for endlessly many people to move? If they had to go one after another, that would be a different question, [[why-achilles-catches-the-tortoise#ch4|whether infinitely many things can be finished]]. Here we need only the pairing: who goes where, stated once for everybody. The page looks at the first 200 rooms. That no two people ever meet, however far you go, follows from the rule and not from looking. {.take}

## Are there as many even numbers as whole numbers? {#ch3}

::: strings
toc: Evens and whole numbers
:::

“Fewer” can mean “only a part of the other” or “runs out when you pair them”. For finite piles the two always agree. For infinite ones they part ways. {.law}

Take 1, 2, 3, 4… and strike out every odd number. That leaves 2, 4, 6… You have thrown away every second number, so how can there be as many as before?

Pair 1 with 2, 2 with 4, 3 with 6, and each number with its double. Every whole number has a partner and so does every even number. It’s the “double your number” announcement from the last chapter.

Galileo wrote about the same puzzle in *Two New Sciences* in 1638, using the squares 1, 4, 9, 16… His character Salviati first says that there are of course more numbers than squares, since most numbers aren’t squares. Then he says that every square has its own root, and every number is the root of some square, so there are as many squares as numbers. Both sound right.

::: diagram dg-two keys=dg.two
cap: Figure 3. The same two piles, two ways to compare them, two answers.
aria: In the upper box the numbers one to ten stand in a row, with one, four and nine in gold. In the lower box each number from one to seven is joined by a line to its square: one, four, nine, sixteen, twenty-five, thirty-six, forty-nine, then dots.
a: Test 1: is one a part of the other?
a2: Squares thin out: fewer than all numbers
b: Test 2: can they be paired?
b2: Each number with its square: none left
:::

Now make the pairs yourself. Don’t go straight for the right rule. See on which side each wrong one fails.

::: lab ch3-model
model.title: Which rule pairs them exactly?
model.how: The top row is always 1, 2, 3… Choose what goes below, then a rule. Red dashed circles have no partner. With the even numbers, find a rule that leaves some over on top, one that leaves some over below, and one that fits.
target.label: Bottom row:
target.even: Even numbers
target.sq: Squares
target.int: All integers
rule.label: Pair each number with:
rule.self: Itself
rule.next: The next one there is
rule.dbl: Twice itself
rule.quad: Four times itself
rule.sq: Its square
rule.zig: Plus and minus in turn
cv.aria: Two rows of circles. The upper row holds one, two, three and so on, and the lower row holds the chosen collection in order. Grey lines join the pairs the rule makes. Red dashed circles have no partner.
cv.top: Whole numbers
cv.even: Even numbers
cv.sq: Squares
cv.int: All integers, in the order 0, 1, −1, 2, −2
read.lonely: Left over on top (first 1,000)
read.missed: Left over below (first 30)
read.doubled: Below, taken more than once
read.share: Their share of 1 to N
read.shareint: Whole numbers’ share of −N to N
ctl.n: Look only as far as N
say.perfect: <em>An exact match</em>, as far as the page looked. That it holds for ever you can see from the rule: it can be run backwards from any number below. One rule like this is enough to say “as many”, however many other rules fail.
say.lonely: Some are left over on top, so <em>the top row looks bigger</em>.
say.missed: Some are left over below, so <em>the bottom row looks bigger</em>.
say.doubled: Nobody is left over, but some numbers below are claimed more than once, so <em>this isn’t one to one</em>.
say.mixed: It goes wrong in more than one way, so <em>this rule tells you nothing</em>.
say.not: But one failed rule shows only that this rule is no good. It doesn’t show that no rule works.
:::

The even numbers make the point best. Pair each number with itself and half the top row is left over. Pair it with four times itself and half the bottom row is left over. Pair it with its double and it fits. All three rules match the same two collections. So with infinite collections, **leftovers don’t prove that one is bigger**. To show that two can’t be paired, you must show that *every* rule fails. That is what chapter 5 does.

Now move the slider to see the other sense of “fewer”. Up to 100, squares make up 10% of the numbers; up to 10,000, 1%; up to 1,000,000, only 0.1%. Galileo worked out the same shares. They say how *thinly spread* the squares are. That is true as well, and it’s a different question from whether they can be paired.

Galileo’s own conclusion was that “the attributes ‘equal,’ ‘greater,’ and ‘less,’ are not applicable to infinite, but only to finite, quantities.” (That is from Crew and de Salvio’s translation of 1914, pages 32 and 33.) Nicole Oresme and Albert of Saxony had discussed similar problems in the fourteenth century. After him the Prague mathematician Bernard Bolzano, in *Paradoxes of the Infinite*, published in 1851 after his death, accepted the pairing and warned readers not to take it for equal size. Georg Cantor went the other way and made pairing the definition of equal size.

It’s a trade. If you keep “what can be paired is equally many”, you must give up “the whole is always bigger than the part”. Most mathematics today follows Cantor. Chapter 10 mentions people who kept the other one. {.take}

## Are there more fractions than whole numbers? {#ch4}

::: strings
toc: Fractions and whole numbers
:::

Between any two fractions there is always another. Even so, all the fractions can stand in one queue, each with a number and none left out. {.law}

Whole numbers stand apart, with nothing between 1 and 2. Fractions are packed tight. Between 1/2 and 1/3 there is 2/5, between 1/2 and 2/5 there is 3/7, and you can always squeeze in one more. Surely there must be far more of them.

::: diagram dg-dense keys=dg.dense
cap: Figure 4. Fractions between 0 and 1, drawn to scale. The bigger the denominators you allow, the tighter they pack.
aria: Four horizontal lines from zero to one, with short gold marks for fractions. With denominators up to two there are three marks, up to five there are eleven, and up to twelve and thirty they crowd together.
a: denominators up to 2
b: denominators up to 5
c: denominators up to 12
d: denominators up to 30
:::

How tightly they are packed is one question. Whether you can number them is another. Set out the [[fractions#step1|fractions]] in a big table: denominator 1 in the first row, denominator 2 in the second, and so on, with the numerator telling you the column. Every positive fraction has a place.

Now walk through the whole table. Going row by row is a trap: the first row never ends, so you never get to the second. Go along the slanted lines instead, because each of those has only finitely many cells.

::: lab ch4-model
model.title: Walk through every fraction
model.how: Choose a fraction and see where it comes in the queue. Then switch to “row by row” and see what happens to 3/5.
path.label: Route:
path.diag: Slanted lines
path.row: Row by row
skip.label: Repeats, such as 2/4:
skip.yes: Skip
skip.no: Number them too
ctl.p: Numerator
ctl.q: Denominator
cv.aria: A table of fractions with numerators as columns and denominators as rows. Gold cells have been passed on the way to the target, a line shows the route, repeats are crossed out, and the target has a gold background.
cv.p: numerator 1, 2, 3… →
cv.q: denominator ↓
read.pos: Its place in the queue
read.cells: Cells walked
read.skipped: Repeats skipped
read.near: Before it, after it
no: no. {v}
never: never reached
say.low: {a} is the same as {b}, so look for the one in lowest terms.
say.diag: {x} is number <em>{n}</em>. Name any fraction you like. It lies on some slanted line with only finitely many cells before it, so <em>its turn always comes</em>.
say.all: With repeats numbered as well, {x} is number <em>{n}</em>. The same value now uses up many numbers, but no fraction is missed.
say.row: {x} is in the first row, so you do reach it, at number <em>{n}</em>. But the first row never ends, and the second waits for ever.
say.never: The first row has endlessly many cells, so <em>you never reach {x}</em>. That doesn’t mean fractions can’t be numbered, only that this route doesn’t do it.
:::

Along the slanted lines, 3/5 is cell {=ch4.cells}. With the earlier repeats skipped, it is number {=ch4.pos} in the queue. 20/19 has to wait until number {=ch4.far}, but its turn does come. Negative fractions are no trouble: after each positive one, number its negative, and put 0 at the very front.

A collection that can stand in a queue like this, with a number for each member, is called **countable**. That doesn’t mean you could finish counting it. It means that everyone’s turn comes. The even numbers, the squares, all the integers and all the fractions are countable, so by the pairing test they are equally many.

Only a corner of the table is drawn, and the sliders stop at 20. That every fraction gets its turn is a matter of reasoning: add its numerator and denominator and you know which slanted line it is on, and only finitely many lines come before. {.take}

## Why can’t the decimals be counted? {#ch5}

::: strings
toc: Why decimals can’t be counted
:::

Whatever list you give me, I can start from that list and find a decimal that isn’t on it. So no list is complete. {.law}

Fractions can queue up. Perhaps all the decimals can too, and nobody has found the clever way yet? Cantor proved that they can’t. That is a strong claim. It isn’t “every rule I tried failed” but “*every* rule fails”.

The best-known proof is his **diagonal argument** of 1891. In one sentence: give me a list and I’ll build a new number that differs from the first in its first digit, from the second in its second digit, and so on, so that it matches none of them. [[what-computers-cannot-compute#ch5|Chapter 5 of the essay on computing]] lets you flip the cells yourself, so I won’t repeat it here.

Here is another way, closer in spirit to the first proof he published, in 1874: close in on a number. Take the stretch from 0 to 1 and cut it into three equal parts, each with both its ends. The first number on the list can lie in at most two of them (when it sits right on a cut, it belongs to both neighbours), so there is always a part it doesn’t touch. Keep that part, cut it in three again, and dodge the second number. Each step dodges one. If the list repeats a number, that does no harm: it was left outside the first time.

::: lab ch5-model
model.title: Corner a number that isn’t on the list
model.how: Choose a list and drag the slider to dodge its numbers one by one. Gold is the third you keep. Then press “Add it to the list”, which puts the missing number at the top, and see whether the list is complete now.
list.label: List:
list.frac: All fractions
list.stop: All decimals that end
list.rand: Decimals I made up
ctl.n: Numbers dodged so far
cv.aria: Horizontal bars, each cut into three parts with the kept part in gold. If the number on the list falls within a bar, a vertical line marks it. Each bar is the gold part of the one above, enlarged.
cv.head: Numbers {a} to {b}
cv.rest: after {b}: proof only
cv.no: No. {n}: {x}
cv.left: ← already out
cv.right: already out →
btn.add: Add it to the list
btn.clear: Start again
read.met: Dodged so far
read.width: Width left
read.known: The missing number starts
read.added: Numbers added to the list
met: first {v}
yet: not known yet
say.first: None of the first {n} numbers on the list is in the part you kept. Go on for ever and it closes in on a single point, <em>{x}</em>, and since every number on the list gets dodged sooner or later, this one <em>isn’t on the list</em>.
say.again: You put {o} at the top and everything else moved down one, as in the hotel. Nobody was thrown out. But this is <em>a new list</em>, and the same method finds <em>{x}</em> missing as well. Added so far: {k}.
say.frac: This list holds every fraction between 0 and 1, so the missing number can’t be a fraction.
say.stop: This list holds every decimal between 0 and 1 that ends, so the missing number never ends.
say.rand: I made this list with a fixed random seed. Any other list would do as well.
say.hotel: The hotel can always take one more guest. The list can <em>never be completed</em>.
:::

Each step leaves a third of what was there, so after five numbers the width is 1/{=ch5.w}. Each kept part contains all the later ones, and they close in on a single point. A line has no gaps, so there really is a number there.

At this point people usually object. The objections are good ones:

{.bi}
- **“Just add the missing number to the list.”** Then you have a new list, and the new list misses another number. “Complete” means missing nothing. The proof doesn’t say that some number can never be listed. It says that no list has them all. {#o1}
- **“Then add all the missing ones, infinitely often.”** Add one each round, for ever, and the hotel has taught us that you can still arrange everything in one list. Since it’s a list, it misses one. If you tip in every missing number at once, then nothing is missing, but what you have is a heap and not a list. Nobody has given them all a number, and the proof says that nobody can. {#o2}
- **“0.999… and 1 are the same number. Couldn’t the new number be an old one spelled differently?”** Good question. [[why-you-cannot-divide-by-zero#ch9|0.999… does equal 1]], some numbers do have two spellings, and a careless proof goes wrong here. The experiment above doesn’t compare spellings. It compares positions: the part you keep doesn’t touch the number on the list at all. In the diagonal argument, it’s enough to build the new number from the digits 4 and 5 only, because the numbers with two spellings are the ones that end in 0s or 9s for ever. {#o3}
- **“Doesn’t the same method prove that fractions can’t be counted either?”** You can use it on them; that is the first list above. It does find a missing number. But every fraction between 0 and 1 is on that list, so what’s missing isn’t a fraction, and a list of all the fractions never promised to hold anything else. With the decimals it is different: what’s missing is itself a decimal, and it should have been there. {#o4}
- **“Whole numbers can go on for ever too, like …333. So aren’t they uncountable as well?”** A whole number can be very long, but it always has finitely many digits: start at 1 and add one at a time, and no step ever takes you to a number without end. An endless …333 isn’t a whole number. Digits may go on for ever after the decimal point, but not before it. {#o5}

::: diagram dg-miss keys=dg.miss
cap: Figure 5. Every list misses some number, but no number is missed by every list. Sketch.
aria: Three rows, each with a box for a list on the left and a gold dot for the number it misses on the right. An arrow leads from the first missing number to the second list, and from the second missing number to the third list.
a: List 1
b: List 1, with A added
c: With B added as well
x: misses A
y: misses B
z: misses C
end: there is no final, complete list
:::

So the decimals between 0 and 1 are **uncountable**. Every whole number can be given a decimal of its own, but some decimals are always left without a number. There are more decimals. The surplus comes from the [[real-number-line#step2|irrational numbers]], since the fractions can all queue up.

The page checks only the first 40 steps, the made-up decimals are stored to 40 digits, and the missing number is worked out to about 40. When more than one third is free, the page keeps one by a fixed throw of dice, and what it adds to the list is a stand-in cut off after those digits. What makes the result true for every list is the reasoning, “at each step some part doesn’t touch the number”, and not the experiment. {.take}

## Which collections can be counted, and which can’t? {#ch6}

::: strings
toc: What can be counted
:::

Join countable collections, pair them up, or string their members into finite sentences, and the result is still countable. To get beyond it, each single item must carry infinitely many choices. {.law}

Perhaps we can get past the whole numbers by building something big enough. Here are some ways to try.

::: lab ch6-model
model.title: What can you build that can’t be numbered?
model.how: Choose a way of building and drag the number to see what it stands for. In the first four you can go from number to thing and back again. In the last, try to give a number to a collection that never ends.
op.label: Built from whole numbers:
op.join: Two copies joined
op.pair: Pairs
op.text: Finite texts
op.few: Finite handfuls
op.all: Any collection
pat.label: Pick out:
pat.even: evens
pat.odd: odds
pat.three: multiples of 3
pat.sq: squares
ctl.n: Number
ctl.j: Take only the first
cv.aria: A table. On the left is a number, on the right the thing it stands for. With any collection chosen, the left shows how far you have taken members and the right the number so far.
read.item: Number {v} is
read.cut: Number when cut off at {v}
read.back: From the thing back to
read.final: Number for all of it
read.verdict: Can they be numbered?
r: red {v}
b: blue {v}
empty: empty
yes: yes, countable
no: no, uncountable
nofinal: never settles
say.join: Red ones get the odd numbers and blue ones the even. Two infinities joined together are <em>no bigger</em>.
say.pair: These are chapter 4’s slanted lines. Pair the pairs, and pair those again, as often as you like: <em>no bigger</em>.
say.text: Shorter texts come first, and texts of the same length go in alphabetical order. This alphabet has two letters, but ten thousand would do just as well. <em>Every text that can be finished has a number</em>.
say.few: Think of a switch for each whole number: 1 is worth 1, 2 is worth 2, 3 is worth 4, 4 is worth 8, doubling each time. Add up those that are on, plus 1. <em>Every finite handful has its own number</em>.
say.all: Keep the previous rule. The number grows with every member you take and <em>never settles</em>, and no whole number is infinitely large. This shows only that this rule fails. That every rule fails takes the diagonal argument.
:::

In the last chapter’s terms, picking out “any collection” means answering yes or no for every whole number, and such an answer is an endless row of 0s and 1s. [[what-computers-cannot-compute#ch5|Those rows can’t be put in a list]], whatever numbering you use. The experiment doesn’t repeat that step.

This has a direct consequence for computers. A program is a finite text, however long, so all programs can be numbered. The decimals can’t. Put the two together: **there are decimals that no program can ever print out digit by digit**, and that goes for the vast majority of them. The numbers you met at school, such as π and √2, belong to the small part that can be computed.

A numbering can be checked. For each of the first four, the page tests 2,000 numbers there and back again; beyond that, it’s the rule that guarantees it. The “no” for the fifth is a proof quoted from elsewhere, not something it has tested. {.take}

## What does “a bigger infinity” actually mean? {#ch7}

::: strings
toc: What “bigger” means
:::

B is bigger than A if A can be paired with a part of B but no pairing uses up all of both. Bigger in this sense goes on without end, but infinity plus one doesn’t count. {.law}

So far we have met only two sizes: what can be numbered, and the points on a line.

Is it easy to find something bigger? Cantor expected that a square must have more points than one of its sides. In 1877 he proved that it has just as many, and wrote to Richard Dedekind, “I see it, but I don’t believe it!” (as his St Andrews biography quotes him). The rough idea is that two decimals can be woven into one: 0.123… and 0.456… make 0.142536… (A strict proof must also look after numbers with two spellings.) A line, a square and the whole of space all have equally many points. So “bigger” doesn’t mean longer or wider.

The last chapter’s “any collection of whole numbers” has this size too. Such a collection is an endless row of 0s and 1s, and the row can be read as a number between 0 and 1 written in base two. (Here again a strict proof must look after two spellings.) Textbooks write ℵ₀, “aleph-null”, for the size of the whole numbers and 2 to the power ℵ₀ for the size of the line.

To get something really bigger, use “any collection” again. Take all the ways of picking out points from a line. By the diagonal argument, there are more of those than there are points. Cantor showed that in the same paper of 1891. Do it again and you get something bigger still. So there is no biggest infinity.

::: diagram dg-fam keys=dg.fam
cap: Figure 6. Everything in one box is equally many, and the next box up has more. The boxes go on without end. Whether there are others in between is the question of chapter 9.
aria: Three boxes from bottom to top, joined by arrows labelled more. At the bottom are things that can be numbered: whole numbers, even numbers, fractions, finite texts and programs. In the middle are the points of a line, a square and space, and any collection of whole numbers. At the top is any collection of points on a line.
a: Can be numbered
a1: whole numbers, evens, integers
a2: all fractions
a3: finite texts, all programs
b: As many as the points on a line
b1: points of a line, a square, space
b2: any collection of whole numbers
c: Even more
c1: any collection of points on a line
c2: and so on upwards, without end
up: more
:::

One more source of confusion: many other things are also called infinity, and they aren’t about how many.

::: diagram dg-four keys=dg.four
cap: Figure 7. Four things that are all called infinity. This page is about the first.
aria: Four boxes. The first shows a row of dots, the second a curve approaching a dashed line, the third several lines meeting in a point, and the fourth a clock face.
a: How many
a2: compared by pairing; has sizes
b: Where it’s heading
b2: the ∞ in limits: ever larger
c: A place
c2: point at infinity: parallels meet
d: A process without an end
d2: you can always do one more
:::

The ∞ in a [[limits-epsilon#step4|limit]] means “as large as you like” and isn’t a collection of anything. A [[why-you-cannot-divide-by-zero#ch6|point at infinity]] is a point added to a line and has nothing to do with how many. In [[is-pascals-wager-a-good-bet#ch4|Pascal’s wager]] infinity is the size of a prize. So before asking whether this ∞ is bigger than that one, ask which kind each of them is.

That any two sizes can always be compared sounds obvious. In fact it needs an axiom of its own, the axiom of choice. This page follows the usual rules and includes it. {.take}

## Did infinity drive Georg Cantor mad? {#ch8}

::: strings
toc: Did infinity drive Cantor mad?
:::

There is no good ground for saying so. He suffered from recurring depression, and his biographers think that the illness magnified his mathematical worries, not that the worries caused it. Nor was he the only one to think about the infinite. {.law}

The popular story is that a genius stared at infinity for too long, was persecuted by his colleagues, and lost his mind. The record isn’t so tidy.

Georg Cantor was born in 1845. His first recorded attack of depression came in May 1884. He recovered within weeks, but it returned again and again, and he spent time in sanatoria in later life. He died of a heart attack in 1918. The mathematical biographies at the University of St Andrews say that people once blamed his illness on mathematical worries and on his quarrel with Leopold Kronecker. The view they now give is that depression magnified those troubles and wasn’t caused by them. During those years he went on teaching and publishing, and he led the founding of the German Mathematical Society.

Kronecker certainly opposed him. In 1877 he tried to stop one of Cantor’s papers. The same biographies say this wasn’t personal: Kronecker accepted only mathematical objects that can be built in finitely many steps, and to him the paper was about things that didn’t exist. That is a serious position, and others took up similar ideas in the twentieth century. Not everyone judges him so mildly: *Quanta Magazine* writes that he worked to turn other mathematicians against Cantor. In 1891 Cantor still invited him to speak at the society’s first meeting.

::: diagram dg-time keys=dg.time
cap: Figure 8. Some events mentioned on this page, with the years to scale.
aria: A vertical line from 1600 to 2000. From top to bottom: 1638 Galileo’s squares, 1851 Bolzano’s book published, 1874 Cantor’s first proof, 1891 the diagonal argument, 1925 Hilbert’s hotel, 1938 Gödel, 1963 Cohen.
gal: Galileo: the puzzle of the squares
bol: Bolzano: Paradoxes of the Infinite
can: Cantor: decimals can’t be counted
dia: Cantor: the diagonal argument
hil: Hilbert: a hotel in a lecture
god: Gödel: it can’t be refuted
coh: Cohen: nor can it be proved
:::

He didn’t work it all out alone either. Late in 1873 Cantor and Dedekind were exchanging letters. Dedekind proved that a large family of numbers can be counted (the algebraic numbers, which solve equations with whole-number coefficients). Cantor proved that the decimals can’t. Dedekind sent back a simpler version of that proof, while Cantor was hitting on a similar idea himself. The paper of 1874 published both results and didn’t mention Dedekind’s share.

None of this was secret. Emmy Noether and Jean Cavaillès edited the surviving letters, a project Cavaillès finished in 1937, and with them a note of Dedekind’s saying that both proofs had been printed almost word for word as he had sent them. The historian José Ferreirós raised the matter in 1993. In March 2025 the missing letter, Dedekind’s of 30 November 1873, turned up in Halle. *Quanta Magazine*, whose report of February 2026 I follow for these details, calls it plagiarism. The *Stanford Encyclopedia of Philosophy* draws a line between the two results: the countable one was contributed by Dedekind, the uncountable one is “undoubtedly Cantor’s own”. It names scholars who condemn what Cantor did with his partner’s letters and one who speaks in his favour.

People had thought about the endless long before, and they were asking different questions:

{.bi}
- **Ancient Greece.** Zeno used [[why-achilles-catches-the-tortoise#ch2|a chase with endlessly many steps]] to cast doubt on motion. Aristotle accepted the infinite only as “you can always take one more”, never as something completed. {#h1}
- **The Mohists of ancient China.** Their canons, probably compiled between the late fourth and the mid third century BC, explain “limit” roughly like this: if somewhere there is no room for one more foot-length, there is a limit; if there is always room for another foot, there is none (*huò bù róng chǐ, yǒu qióng; mò bù róng chǐ, wú qióng yě*). Another canon says that the limitless is no obstacle to caring for everyone (*wú qióng bù hài jiān*). The next adds that you can know nobody has been left out without knowing how many there are. {#h2}
- **The Jains of India.** Their texts sort numbers into enumerable, unenumerable and infinite, and they name five kinds of infinity: in one direction, in two directions, in area, everywhere, and perpetual. The St Andrews account is clear that these weren’t given a rigorous mathematical definition. “Unenumerable” sounds like Cantor’s “uncountable”, but it isn’t the same idea. {#h3}

They were asking about motion, space, ethics and the cosmos. None of them was comparing sizes by pairing, and there is no need to claim that they “got there first”.

Nobody can diagnose a man who died more than a century ago from letters and records. I report only what his biographers say, and that a popular story lacks support. The Mohist lines are in my own translation, and scholars don’t agree on every detail. {.take}

## Has the continuum hypothesis been solved? {#ch9}

::: strings
toc: The continuum hypothesis
:::

Is there a size between the whole numbers and the points on a line? It has been proved that today’s standard axioms, if they contain no contradiction, can prove neither “no” nor “yes”. {.law}

One floor of a building is the whole numbers. The floor above is the points on a line. Is there a mezzanine? In other words, can you pick out a set of points on the line that is too big to be numbered and yet not as big as the whole line?

In 1878 Cantor guessed that there isn’t. That is the **continuum hypothesis** (“the continuum” is an old name for the whole line). He tried for years and couldn’t prove it. In 1900 Hilbert put it first on his famous list of problems.

What came out was not what anyone had asked for:

{.bi}
- **In 1938 Kurt Gödel** proved (the full proof followed in a book of 1940) that accepting the continuum hypothesis brings no new contradiction into the standard axioms. So they can’t refute it. {#r1}
- **In 1963 Paul Cohen** proved that accepting its opposite brings no new contradiction either. So they can’t prove it. {#r2}

Together this is called **independence**. ([[is-math-invented-or-discovered#ch5|Worlds of only a few points]] let you see for yourself how a statement can be independent of the rules.) It assumes that the axioms, known as ZFC, are themselves free of contradiction. If they weren’t, they could prove anything at all.

::: diagram dg-worlds keys=dg.worlds
cap: Figure 9. Both worlds obey all the axioms. One has no size in between and the other has one. So the axioms alone can’t say which we are in. Sketch.
aria: A box at the top says the standard axioms, with arrows to two boxes below. In the left world there is nothing between the points of a line and the whole numbers. In the right world there is an extra layer between them.
ax: The same axioms, ZFC
yes: It is true
yes2: no size between
no: It is false
no2: a size between
line: points on a line
gap: nothing else
mid: in between
nat: whole numbers
:::

That isn’t the same as “not solved yet”. Somebody might prove the [[what-computers-cannot-compute#ch10|Collatz conjecture]] tomorrow, using today’s rules. With the continuum hypothesis that won’t happen, because it has been proved that the answer isn’t in those rules. Nor is it because we aren’t clever enough. It’s more like asking the rules of chess for the name of the person playing White. The rules don’t say.

But the comparison goes only so far. With chess you may fill in any name you like. When the rules of set theory are silent, mathematicians disagree on whether to add something, and what. That is the next chapter.

Some sources still call the continuum hypothesis “open”. They mean the question whether new axioms should settle it. Within ZFC the matter is closed: it can’t be decided. That standard axioms always leave something undecided is [[what-computers-cannot-compute#ch9|Gödel’s theorem of 1931]]. The continuum hypothesis is an example that arose naturally, and it needed a different proof. {.take}

## What is still unsettled about infinity in December 2026? {#ch10}

::: strings
toc: Still unsettled
:::

Nobody working within the standard rules disputes that infinities come in different sizes. What is disputed is whether to add to the rules, whether “as many” must be defined by pairing, and whether anything in the real world is infinite. {.law}

### Should we add a new axiom? {#h.f1 .sub3}

One camp says independence is the final answer. The hypothesis holds in some worlds of sets and fails in others, and we can study both. In 2012 the mathematician Joel David Hamkins went further and argued that the solution people dream of, a new axiom that is widely accepted as true and also settles the question, can’t be had.

The other camp says that the present axioms are just incomplete. In 2021 David Asperó and Ralf Schindler proved, in the *Annals of Mathematics*, that one strong axiom implies another that had been proposed separately. Both say that there is *exactly one* size in between, and supporters take the agreement as a sign that they are on the right track. Hugh Woodin, who had proposed one of the two, once leaned the same way. According to *Quanta Magazine* in 2021 he has changed his mind and is looking for an axiom that would make the hypothesis true. A survey that Asperó and Schindler deposited in March 2026 says that the problem has recently seen a revival. No candidate is generally accepted.

### Must “as many” mean “can be paired”? {#h.f2 .sub3}

No. In the early 2000s Vieri Benci, Mauro Di Nasso and others developed a theory of **numerosities** that keeps “the whole is bigger than the part”. In it there are fewer squares than whole numbers. This doesn’t refute Cantor. Two collections with the same numerosity can always be paired, but two that can be paired may differ in numerosity, so it makes finer distinctions. The price lies in how it is built. It rests on an extra object, called an ultrafilter, that settles which sets of whole numbers count as “large”.

### Is anything in the world really infinite? {#h.f3 .sub3}

Mathematical infinity can’t answer that for physics. Whether space is finite or infinite depends on its curvature and on how it is connected as a whole. The part we can see is finite, and no measurement ever reads “infinite”. In a lecture in Münster in June 1925 Hilbert himself said that the infinite is nowhere to be found in reality and that the only role left for it is that of an idea (as quoted by Kragh).

This is how things stood at the time of writing. I read only the abstracts of the papers by Hamkins and by Asperó and Schindler. Woodin’s view comes from the report, not from a paper of his own. {.take}

## What should you ask when someone says “infinite”? {#ch11}

::: strings
toc: What to ask
:::

Ask which infinity is meant, then ask how things are being compared. Most arguments end there. {.law}

{.qs}
- **Is this about how many, about where something is heading, or about a process with no end?** Only the first can be bigger or smaller in the sense of this page. {#q1}
- **What is the pairing?** If they are equally many, show me the rule. One is enough. {#q2}
- **If they can’t be paired, is it this rule that fails, or every rule?** The first is worth little. The second needs a proof. {#q3}
- **Does “fewer” mean “a part of” or “runs out when paired”?** The even numbers are a part of the whole numbers and there are as many of them. Both are true. {#q4}
- **When someone says there is no answer, has it not been found, or has it been proved that the rules don’t contain one?** The continuum hypothesis is the second kind. {#q5}

To play with a child, compare cups and saucers without counting. Then play “who can say the bigger number”: whatever they say, add one. Once they see that nobody can win, they are ready for the hotel that is always full.

Whole numbers, even numbers and fractions look very different and are equally many. The points on a line look just as endless, and there are more of them. What separates them isn’t that one is “more infinite”. It is whether some list can call every one of them without missing any. {#p.sum .sum}

All of this stands on one common set of rules: an endless collection may be treated as a whole, and “as many” means “can be paired”. Some mathematicians reject one or the other, and they are serious about it. They don’t find a mistake in the proofs above. They disagree about where to start. {.take}

::: footer
**Texts.** G. Cantor, “Über eine elementare Frage der Mannigfaltigkeitslehre”, 1891, read in <a href="https://www.jamesrmeyer.com/infinite/cantors-original-1891-proof.html" rel="noopener">J. R. Meyer’s translation with the German text</a> (used for the text only; the site’s own criticism of Cantor’s proof is not sound); Galileo, *Two New Sciences*, 1638, tr. H. Crew and A. de Salvio, 1914, <a href="https://archive.org/details/dialoguesconcern00galiuoft" rel="noopener">pages 31 to 33</a>; the Mohist canons, <a href="https://zh.wikisource.org/wiki/%E5%A2%A8%E5%AD%90/%E7%B6%93%E8%AA%AA%E4%B8%8A" rel="noopener">explanations, part 1</a>, and <a href="https://zh.wikisource.org/wiki/%E5%A2%A8%E5%AD%90/%E7%B6%93%E4%B8%8B" rel="noopener">canons, part 2</a>, Wikisource (in Chinese).

**History.** H. Kragh, <a href="https://arxiv.org/abs/1403.0059" rel="noopener">on the story of Hilbert’s hotel</a>, 2014; *Stanford Encyclopedia of Philosophy*: <a href="https://plato.stanford.edu/entries/settheory-early/" rel="noopener">The Early Development of Set Theory</a>, <a href="https://plato.stanford.edu/entries/bolzano/" rel="noopener">Bolzano</a>, <a href="https://plato.stanford.edu/entries/mohist-canons/" rel="noopener">Mohist Canons</a>; MacTutor, University of St Andrews: <a href="https://mathshistory.st-andrews.ac.uk/Biographies/Cantor/" rel="noopener">Cantor</a>, <a href="https://mathshistory.st-andrews.ac.uk/Biographies/Kronecker/" rel="noopener">Kronecker</a>, <a href="https://mathshistory.st-andrews.ac.uk/HistTopics/Jaina_mathematics/" rel="noopener">Jaina mathematics</a>; J. Howlett, <a href="https://www.quantamagazine.org/the-man-who-stole-infinity-20260225/" rel="noopener">“The Man Who Stole Infinity”</a>, *Quanta Magazine*, 25 February 2026.

**Sizes and axioms.** *Stanford Encyclopedia of Philosophy*: <a href="https://plato.stanford.edu/entries/infinity/" rel="noopener">Infinity</a> and its supplement on <a href="https://plato.stanford.edu/entries/infinity/numerosities.html" rel="noopener">numerosities</a>, <a href="https://plato.stanford.edu/entries/continuum-hypothesis/" rel="noopener">The Continuum Hypothesis</a>, <a href="https://plato.stanford.edu/entries/set-theory/" rel="noopener">Set Theory</a>, <a href="https://plato.stanford.edu/entries/goedel/" rel="noopener">Kurt Gödel</a>; J. D. Hamkins, <a href="https://arxiv.org/abs/1203.4026" rel="noopener">2012</a> (abstract); D. Asperó and R. Schindler, <a href="https://arxiv.org/abs/1906.10213" rel="noopener">*Annals of Mathematics* 2021</a> (abstract), and their <a href="https://ueaeprints.uea.ac.uk/id/eprint/102315/" rel="noopener">survey, deposited in 2026</a> (abstract); N. Wolchover, <a href="https://www.quantamagazine.org/how-many-numbers-exist-infinity-proof-moves-math-closer-to-an-answer-20210715/" rel="noopener">*Quanta Magazine*</a>, 15 July 2021.

**Models.** Chapter 2 checks the first 200 rooms one by one. Chapter 3 checks the first 1,000 whole numbers. Chapter 4 really walks to the fraction. Chapter 5 computes exactly, in whole numbers, and checks at each step that the listed number is outside the part that is kept; cutting into thirds is a common textbook version, not Cantor’s own. Chapter 6 checks that numbers lead to things and back. The tests recompute all of this by other means. The full list of sources is in BRIEF.md in the page’s source folder.

Written by Claude Code (claude-opus-5-6) against the sources above. No human expert has reviewed it.
:::
