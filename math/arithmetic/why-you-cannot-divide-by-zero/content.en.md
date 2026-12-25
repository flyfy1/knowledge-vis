---
lang: en
title: Why Can’t You Divide by Zero, and Does 0.999… Equal 1? · A Hands-on Essay
desc: Why can’t you divide by zero? 6 ÷ 0 has no answer and 0 ÷ 0 has every answer. Try infinity, see what computers do, and find out why 0.999… equals 1.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
:::

# Why Can’t You Divide by Zero, and Does 0.999… Equal 1? {#hero}

::: strings
kicker: Mathematics · Arithmetic · A hands-on essay
:::

Is it a teacher’s rule,<br>or can it really not be done? {.sub}

It really can’t be done, and it goes wrong in two different ways. **6 ÷ 0 asks “which number times 0 makes 6?”, and there is no such number. 0 ÷ 0 asks “which number times 0 makes 0?”, and every number does.** Division is supposed to give one definite answer. The first question has none and the second has too many. Couldn’t we just decide on an answer? Couldn’t it be infinity? We can. Mathematicians have done it, and so have the people who build computers, and each time they had to trade away a rule we are used to. This essay lets you make the trade yourself and see which rule goes. The last three chapters use the same method to settle whether 0.999… equals 1 and why a negative times a negative is positive, and then ask you to find the bad line in a proof that 1 = 2. {.lead}

This essay was written by an AI. If you can multiply and divide, you can read it. The old books are quoted from English translations out of copyright, with the translator named. The computer results come from programs I ran on one machine, with versions listed. The story of the warship follows the press reports of the time, including the points on which they disagree. {.note}

## Why can’t you divide by zero? {#ch1}

::: strings
toc: Why can’t you divide by zero?
:::

Division is multiplication run backwards. Multiplying by 0 turns every number into 0, so when you try to go back there is no path to follow. {.law}

What is 6 ÷ 2? You probably thought “two threes are six”. That is exactly what division asks: **which number times 2 makes 6?** The answer is 3, and nothing else will do.

Now ask 6 ÷ 0 in the same way: **which number times 0 makes 6?** 1 times 0 is 0. 100 times 0 is 0. A hundred million times 0 is still 0. No number gets you to 6. It isn’t that nobody has found it yet. There can’t be one, because anything times 0 is 0.

::: diagram dg-back keys=dg.back
cap: Figure 1. Left, times 2: each result comes from one number, so you can walk back. Right, times 0: everything lands on 0, and no arrow reaches 6. Sketch.
aria: On the left three arrows carry 1, 2 and 3 to 2, 4 and 6. On the right three arrows carry 1, 2 and 3 all to 0, and a 6 in a dashed ring has no arrow pointing to it
a: × 2
b: × 0
a2: you can go back
b2: no way back
:::

Sharing tells the same story. Share 6 biscuits among 2 children and each gets 3. Share them among 0 children: how many does each one get? There is no “each one”. The question has nobody to be about.

Or take biscuits away, again and again. Start with 6, take 2 at a time, and after 3 goes they are gone, so 6 ÷ 2 = 3. [[division-remainder#step1|Division with a remainder]] works like this too. Now take 0 at a time. How many goes until they are gone? After a million goes there are still 6. So some people say the answer is “infinitely many”. But infinitely many goes would not finish the biscuits either, so that isn’t the answer.

The other way round, 0 ÷ 6 is no trouble at all. Which number times 6 makes 0? It is 0. Share no biscuits among 6 children and each gets none.

Maths books say 6 ÷ 0 is **undefined**. That doesn’t mean “forbidden”, and it doesn’t mean “infinite”. It means that the expression doesn’t point to any number, just as “the present King of France” doesn’t point to any person. {.take}

## What is 0 divided by 0? {#ch2}

::: strings
toc: What is 0 divided by 0?
:::

6 ÷ 0 has no answer. For 0 ÷ 0, every number is an answer. Too few and too many are two different faults. {.law}

Some people say 0 ÷ 0 should be 1, because any number divided by itself is 1. Others say it is 0, because 0 divided by anything is 0. Both sound reasonable, and that is just what is wrong.

Check with the same question: **which number times 0 makes 0?** 1 works. 0 works. So does 7, and so does −3.5. Every number passes.

::: diagram dg-meet keys=dg.meet
cap: Figure 2. The gold line shows “some number times the divisor”, with the number growing to the right. Dividing means finding where the gold line meets the height you want. Sketch.
aria: Three small pictures. In the first a slanting line crosses a dashed line once. In the second the gold line lies flat on 0 and never meets the dashed line above. In the third the height wanted is 0 itself, and the whole gold line lies on it
one: 6 ÷ 2
one2: meets once: one answer
none: 6 ÷ 0
none2: never meets: none
all: 0 ÷ 0
all2: meets all along: too many
:::

If they all pass, why not pick one? Try picking 1, so that 0 ÷ 0 = 1. But 0 is the same as 0 + 0, so (0 + 0) ÷ 0 should also be 1. Divide the two parts separately and add, and you get 1 + 1 = 2. The same expression is 1 at one moment and 2 at the next.

The root of it is multiplying by 0. That step wipes out the number you started with: tell me that something times 0 is 0, and I have no way of knowing what it was. It is also why you may multiply both sides of an equation by the same number as long as it isn’t 0, but [[equation-scale#step2|multiplying both sides by 0 tells you nothing]].

As pieces of arithmetic, 6 ÷ 0 and 0 ÷ 0 are both undefined. In lessons about limits, 0 ÷ 0 has another name as well, an **indeterminate form**: two zeros alone don’t settle it, and you have to look at how they came to be 0. That is the next chapter. {.take}

## Is 1 divided by 0 infinity? {#ch3}

::: strings
toc: Is 1 ÷ 0 infinity?
:::

As the divisor comes down to 0 from the right, the answer shoots up. As it comes up to 0 from the left, the answer shoots down. The two sides never meet, so they cannot tell you what belongs at 0. {.law}

Pour a litre of juice into glasses of 0.1 litres and you fill 10. With glasses of 0.01 litres you fill 100. The smaller the glass, the more glasses, as many as you like. So people say: when the glass shrinks to 0, the number of glasses is infinity.

There is a jump hidden in that. Everything we did was with a divisor **close to** 0, and the question was about a divisor **equal to** 0. There is also another side: 1 ÷ (−0.1) = −10, and 1 ÷ (−0.01) = −100. Coming from the negative side, the answer plunges. So which infinity should we write at 0, the one at the top or the one at the bottom?

Mathematicians have a word for “closer and closer”. If the answers crowd in on one number as x approaches some place, as near to it as you like, that number is called the **limit**. A limit describes the neighbourhood, not the place itself.

In the model below, the top number can go to 0 as well as the bottom one.

::: lab ch3-model
model.title: Top and bottom go to 0 together
model.how: Leave “Top: times” at 1 for now, drag the last slider and see where the two dots go. Then set it to x, x² or x³, and the top will shrink to 0 too.
ctl.c: "Top: a number"
ctl.p: "Top: times"
ctl.q: Bottom
ctl.k: x is this far from 0
cv.aria: Graph of the quotient against x. Cyan is the side where x is negative and gold the side where x is positive. Two dots move towards x equals 0, and a triangle marks a dot that has left the picture
cv.y: Quotient
read.left: Left (x negative)
read.right: Right (x positive)
read.form: What is being divided
say.one: Only the bottom goes to 0. This is what “a number ÷ 0” looks like.
say.both: Top and bottom both go to 0. This is what “0 ÷ 0” looks like.
say.split: One side climbs and the other falls, further and further apart. <em>There is no limit</em>.
say.up: Both sides climb past every number. People write that this “tends to infinity”, but it <em>never settles on a number</em>.
say.meet: Both sides settle on <em>{c}</em>. Change the number on top and they settle somewhere else.
say.zero: The top shrinks faster, and both sides settle on <em>0</em>.
:::

Start with 1 ÷ x. After x has been halved ten times, the right side stands at {=ch3.k10} and the left at {=ch3.k10l}. Drawn out, it is [[inverse-proportion#step2|a curve in two separate branches]] with a gap in the middle. In stricter language, [[limits-epsilon#step3|it has no limit at 0]].

Put an x on top and things change. Next to 0, 3x ÷ x is always 3 and 2x ÷ x is always 2, while x² ÷ x goes to 0 and x ÷ x² runs away. At x = 0 all of them read 0 ÷ 0, and each goes its own way. **So the symbols 0 ÷ 0 alone cannot tell you the answer. You have to know where they came from.**

This is useful. A car’s speed at one instant is distance divided by time when both are shrinking to 0. A [[derivative#step1|derivative]] finds where that quotient settles, and at no point does it divide 0 by 0. The model draws only a few simple expressions and stops about a millionth away from 0. It shows you the trend; it is not a proof. {.take}

## Why can’t we just invent an answer for 1 ÷ 0? {#ch4}

::: strings
toc: Why not invent an answer?
:::

We can. But whatever value we choose, at least one familiar rule stops working. All you can choose is which one. {.law}

People invented negative numbers, and fractions too. 2 − 5 once had no answer; then someone made −3, and it had. Why not make something for 1 ÷ 0?

Suppose 1 ÷ 0 equals some number v. Trouble arrives at once: what is v × 0? Division undoes multiplication, so it should be 1. Anything times 0 is 0, so it should be 0. You can keep only one of the two. Pick one and see.

::: lab ch4-model
model.title: Give 1 ÷ 0 a value
model.how: Drag v, then say which rule v × 0 should obey. The table works out both sides of six rules that normally hold. Look for the choice that breaks the fewest.
ctl.v: Let 1 ÷ 0 =
prod.label: v × 0 is
prod.zero: 0, as usual
prod.one: 1, so division can be undone
tab.cap: If the two sides are equal, the rule survives
tab.rule: Rule
tab.l: Left
tab.r: Right
tab.ok: OK?
law.undo: (1 ÷ 0) × 0 = 1
law.zero: v × 0 = 0
law.split: v × (0 + 0) = v × 0 + v × 0
law.twice: 1 ÷ (1 ÷ 0) = 0
law.share: 1 ÷ (0 × 2) = (1 ÷ 0) × (1 ÷ 2)
law.sign: 1 ÷ (−0) = −(1 ÷ 0)
ok: "yes"
no: "no"
read.broken: Rules broken
say.usual: With {v} you break <em>{n}</em> rules. The first goes because {v} × 0 doesn’t get back to 1. The last three go because only one number can satisfy them.
say.nought: With 0 you break only <em>1</em> rule: multiplying back no longer returns what you had. No other number does better. But that rule is what division meant in the first place.
say.one: Division can now be undone, and the price is <em>{n}</em> broken rules. Even “multiply the parts, then add” has gone: 0 + 0 is just 0, yet the two sides are 1 and 2.
say.onezero: Now you have to say 0 × 0 = 1. That breaks <em>{n}</em> rules, and one of them is “multiply the parts, then add”. Follow it through and you reach 1 = 2.
:::

Of the six rules in the table, at least {=ch4.best} always breaks. Here is what three choices give up:

{.bi}
- **Give up “multiplying back returns what you had”.** Lean does this. It is a proof assistant, a program that checks mathematicians’ proofs line by line. In Lean 1 ÷ 0 = 0, so every expression has a value and nothing has to stop. No contradiction follows, because the theorem “a ÷ b × b = a” comes with the condition “b is not 0”. The trouble hasn’t vanished. It has moved to the moment you use the theorem and have to check. {#r1}
- **Give up “anything times 0 is 0”.** Then 0 × v = 1, but 0 = 0 + 0, and multiplying the parts and adding gives 1 = 1 + 1. If you go this way you have to change “multiply the parts, then add” as well. The “wheels” of chapter 6 change both, and even there 0 × (1 ÷ 0) does not come to 1. {#r2}
- **Give up “0 and 1 are different numbers”.** There is a world in which no rule breaks: a clock with a single hour. There 0 o’clock is 1 o’clock, and 1 ÷ 0 = 0 is perfectly fine. But that world has only the one number in it. {#r3}

An ordinary clock has 12 hours and wraps round at the end. In [[a-secret-in-public#mod|arithmetic that goes round like this]], some divisions work where you might not expect it. For instance 1 ÷ 5 = 5, because 5 × 5 = 25, which is twice round and 1 over. Dividing by 0 still fails. I tried clocks of 1 to 12 hours, and only the one-hour clock is an exception.

So mathematicians settled on this rule: in a system with the usual adding, subtracting, multiplying and dividing, every number except 0 must have a reciprocal. Zero was not forgotten. Let it in, and something else cannot be kept.

The model tests only six rules, and there are many more. It shows that every choice has a price. It cannot say which price is least worth paying. {.take}

## What did Brahmagupta, Mahavira and Bhaskara say about dividing by zero? {#ch5}

::: strings
toc: Three Indian mathematicians
:::

Three books give clear rules, and the rules disagree. Their authors met the problem because they were already treating 0 as a number to calculate with. {.law}

If this question has ever stumped you at school, you are in good company.

::: diagram dg-said keys=dg.said
cap: Figure 3. When the three books were written, and what they say. The axis is to scale; Mahavira’s date is approximate.
aria: A timeline from 600 to 1200. Brahmagupta in 628 writes a fraction with 0 below. Mahavira around 850 says the number is unchanged. Bhaskara in 1150 calls it an infinite quantity
b: Brahmagupta, 628
b2: leave 0 below
m: Mahavira, about 850
m2: number unchanged
k: Bhaskara, 1150
k2: infinite quantity
:::

**Brahmagupta**, in a book written in 628, gave rules for calculating with positive numbers, negative numbers and zero. In H. T. Colebrooke’s translation of 1817, where “cipher” means zero, they read:

“Cipher, divided by cipher, is nought. … Positive, or negative, divided by cipher, is a fraction with that for denominator.” {#eg1 .eg}

The second part amounts to: write it down and leave it there. The first part gives 0 ÷ 0 a value, which we no longer do. Another rule in the same passage is exactly right: the product “of two negative, is positive”. Chapter 10 comes back to it.

**Mahavira** wrote his *Ganita-sara-sangraha* around 850. In M. Rangacarya’s translation of 1912, a number multiplied by zero is zero, and that number

“remains unchanged when it is divided by, combined with (or) diminished by zero.” {#eg2 .eg}

In a footnote the translator says that this is not so, and offers a reason: Mahavira “obviously thinks that a division by zero is no division at all”. That is the translator’s reading, not something the book says.

**Bhaskara**, in 1150, had the most to say. His *Lilavati* says that a quantity divided by zero has zero for its denominator. The Sanskrit word, given in the translator’s notes, is *khahara*, “a fraction with cipher for its denominator”. His book on algebra goes on:

“This fraction, of which the denominator is cipher, is termed an infinite quantity.” {#eg3 .eg}

He then offers a comparison. Whatever is put into this quantity or taken out of it, it does not change, just as the infinite and immutable God does not change when worlds are destroyed or created. A later commentator called Krishna gave a reason closer to today’s textbooks: “As much as the divisor is diminished, so much is the quotient raised.” Take the divisor down to nothing and any number you can name is too small.

The *Lilavati* also sets a puzzle. A number is multiplied by 0, half the result is added, the total is multiplied by 3 and divided by 0, and the answer is 63. What was the number? The book says 14. Bhaskara’s rule is that if more steps are coming, “times 0” should not be turned into 0 yet. You just note it, and when “divided by 0” comes along, the two cancel. So 14 and its half make 21, and three times 21 is 63. By today’s rules this step is not allowed, because multiplying by 0 has already wiped out the 14. One scholar has argued that he had something like infinitely small quantities in mind. Others think that reads later ideas into him.

I read these books in English translation, not in Sanskrit, and a translator’s choice of words matters. Colebrooke wrote “infinite”; the translation alone cannot tell us just what a reader of the time understood by it. {.take}

## Is there any maths where you can divide by zero? {#ch6}

::: strings
toc: Maths where you can
:::

Yes. Add one “point at infinity” and 1 ÷ 0 has somewhere to go. But 0 ÷ 0 still has nowhere, unless you add yet another number and give up more rules. {.law}

The trouble in chapter 3 was having two ends: one side went up and the other went down. What if the two ends of the number line were joined?

::: diagram dg-ring keys=dg.ring
cap: Figure 4. Rolling the number line into a circle. From the top of the circle, draw a straight line to each number; where it crosses the circle is that number’s new place. The bigger the number, the nearer to the top, whichever way you go. The top point belongs to no number. Call it ∞. Drawn to scale.
aria: A circle standing on a horizontal number line, its highest point marked infinity. Dashed lines run from the highest point to −2, −1, 0, 1 and 2, and the points where they cross the circle are the places of those numbers on the circle
n: far enough either way, you near the top point
:::

This circle is called the **projective line**. It has a single ∞ with no plus or minus, so 1 ÷ 0 = ∞ no longer has to choose between two ends. Nor is it a trick. Line up all the straight lines through one point by their steepness: level is 0, then steeper and steeper, and the vertical one has no slope you can write down ([[trigonometry#step4|trigonometry calls it undefined too]]). On the circle its slope is ∞, and if you tilt a little further the negative slopes follow on.

The same can be done with [[complex-numbers#step1|complex numbers, which fill a plane]]. Wrap up the whole plane, add one point at the top, and you have a ball called the **Riemann sphere**. There too you can write 1 ÷ 0 = ∞.

And the price? ∞ − ∞, 0 × ∞, ∞ ÷ ∞ and 0 ÷ 0 still have no value. You can’t ask whether ∞ is bigger or smaller than 5 either, because you can get there from 5 by going right or by going left.

Some people wanted 0 ÷ 0 as well. They let it in and call it ⊥. Such a system is called a **wheel**, after its shape: a circle with one extra point, ⊙. A paper by Jesper Carlström in 2001 sets out its rules. In a wheel you can always add, subtract, multiply and divide. What goes is “0 times anything is 0”, “a number minus itself is 0” and “a number divided by itself is 1”. These now hold only for some of the numbers.

You can also leave the line straight and add a point at each end, −∞ and +∞. These are the **extended real numbers**. They keep their order, and ∞ + ∞ = ∞ makes sense. ∞ − ∞ and 0 × ∞ still have no value, though, and 1 ÷ 0 loses its value again, because nothing says which end to choose. The decimals inside a computer take this road, and they choose an end by giving 0 a plus or minus sign too. They are the fourth system in the model, and the next chapter has more about them.

::: lab ch6-model
model.title: One question, four number systems
model.how: Choose two numbers and an operation, and see how each system answers. The three rows below check old rules on the first number: minus itself is 0, divided by itself is 1, times 0 is 0. Green means the rule holds.
calc.label: Choose a question
calc.a: First number
calc.op: Operation
calc.b: Second number
v.n0: "0"
v.n1: "1"
v.n2: "2"
v.m1: −1
v.inf: ∞
v.add: +
v.sub: −
v.mul: ×
v.div: ÷
tab.cap: Your question is the first row; the other three are the old rules
tab.q: Task
tab.real: Ordinary
tab.circle: Circle
tab.ieee: Computer
tab.wheel: Wheel
none: none
absent: no ∞ here
say.plain: {e} is an ordinary question, and all four systems agree. The newcomers don’t disturb it.
say.circle: {e} has no answer among ordinary numbers, and <em>the circle gives it somewhere to go</em>.
say.signed: {e} has no answer on the circle. Computer decimals <em>tell plus infinity from minus infinity</em>, so they can still name one.
say.bot: {e} has no answer even on the circle. A computer writes NaN and a wheel writes ⊥. Both are names for <em>“can’t be settled”</em>.
say.finite: For the first number, all three old rules still hold.
say.zero: 0 divided by itself is not 1 in any of them.
say.inf: For ∞, <em>not one</em> of the three old rules holds.
:::

The model compares only five numbers and three rules, but a pattern already shows: the more questions a system answers, the fewer rules it keeps. None of them is wrong. They have different uses. The circle is handy for drawing and for slopes. Most of the maths you will meet stays with ordinary numbers, because solving equations depends on the old rules.

Books don’t all agree either. On a circle with one ∞, ∞ + ∞ and ∞ − ∞ ought to be the same question, so here both have no answer. One textbook on complex numbers that I looked at sets ∞ + ∞ = ∞ and leaves ∞ − ∞ blank. Check what a book has decided before you use it. This ∞ does not say how many of something there are; for the difference, see [[are-some-infinities-bigger#ch7|Are Some Infinities Bigger Than Others?, chapter 7]]. {.take}

## What happens when a computer divides by zero? {#ch7}

::: strings
toc: When a computer does it
:::

Dividing a decimal by 0, a computer usually answers “infinity” and carries on. Dividing a whole number by 0, it often stops on the spot. These are engineering decisions, not discoveries. {.law}

Press 1 ÷ 0 on a calculator and it will usually say “Error”. Type 1/0 into a web browser’s console and it says Infinity. Both can do arithmetic. Why don’t they agree?

Computers keep two kinds of number. **Floating-point numbers** hold decimals, and nearly every machine follows the same standard for them, IEEE 754. The standard says that a number other than 0 divided by 0 gives infinity, with a plus or minus sign (0 itself comes as +0 and −0, and 1 ÷ (−0) is −∞), and that 0 ÷ 0, ∞ − ∞ and 0 × ∞ give **NaN**, “not a number”. William Kahan, one of the standard’s chief designers, explained why in lecture notes from 1997: an infinity that turns up halfway can often turn quietly back into a correct result, as in 3 ÷ ∞ = 0. How these values are stored in bits is in [[how-a-cpu-does-math#ch4|the chapter on how a processor handles decimals]].

**Whole numbers** have no such room. In the usual format every pattern of 0s and 1s already stands for a number, and none is left over for “infinity”. So chip designers each found their own way out.

::: diagram dg-chip keys=dg.chip
cap: Figure 5. A whole number divided by 0 on three chip designs. All three rows follow the instruction descriptions. On the Arm computer I used, I also saw 0.
aria: Three boxes. x86 stops and reports a divide error. 64-bit Arm gives 0 and reports nothing. RISC-V gives a number whose bits are all 1 and reports nothing
x86: x86 (most desktop PCs)
x862: stops: “divide error”
arm: 64-bit Arm (phones, some computers)
arm2: gives 0 and says nothing
rv: RISC-V
rv2: gives all 1s and doesn’t stop
:::

The designers of RISC-V wrote down their reasons. They didn’t want a special way of stopping just for this, since a program that cares can add one check of its own. All 1s is simply what a plain dividing circuit produces. Not every Arm chip behaves alike either: some models for small devices can be set to report a fault instead.

Programming languages then add rules on top of the chip. These are results from one computer.

::: html langs
h1: Language and version
h2: Whole 1 ÷ 0
h3: Decimal 1.0 ÷ 0.0
py1: stops: ZeroDivision<wbr>Error
py2: stops too
js1: ordinary 1/0 gives Infinity; big integer 1n/0n stops
js2: Infinity
go1: stops with an error
go2: +Inf
rb1: stops: ZeroDivision<wbr>Error
rb2: Infinity
sq1: NULL, an empty value
sq2: NULL, an empty value
c1: 0 this time; the C standard promises nothing
c2: inf
java: Java 21 (from its manual, not run)
ja1: stops: Arithmetic<wbr>Exception
ja2: Infinity
:::

The row for C needs the most care. The draft of the standard says that when the divisor is 0 the behaviour is **undefined**, which means that no result counts as wrong. On the same computer I let the compiler optimise and tried 7 ÷ 0 again. It printed 83575168, a number with no meaning at all. So “in C, 7 ÷ 0 is 0” is simply false.

NaN has an odd habit: it is not equal to itself. In JavaScript, 0/0 === 0/0 is false. Two things that “can’t be settled” can’t be counted as the same answer, which fits chapter 2 rather well.

The versions in the table were on that computer in December 2026, and the row for C was run with optimisation switched off. With other versions, try it yourself. {.take}

## Did dividing by zero stop a warship? {#ch8}

::: strings
toc: The ship that stopped
:::

In September 1997 the American cruiser USS Yorktown lost its propulsion, and the Navy’s account includes a division by zero. The deeper fault was that one wrong 0 could travel all the way to the engines. {.law}

Put a wrong entry in one cell of a spreadsheet and that cell can’t be worked out. If the whole sheet stopped, and then every computer in the office, you would no longer be asking who typed the 0.

On 21 September 1997 the Yorktown was on manoeuvres off Cape Charles, Virginia. It was testing a system that ran the ship from ordinary computers, so that fewer sailors would be needed. The Navy later said that someone had entered a 0 in a database field, a program had tried to divide by it, the computers on the network had crashed, and the ship had lost control of its propulsion.

::: diagram dg-ship keys=dg.ship
cap: Figure 6. The order of events in the reports of the time. They do not explain how the second step led to the third, and I found no public copy of the program.
aria: Four boxes from top to bottom joined by arrows: a 0 is entered in a field, a program divides by it, the computers on the network crash, control of the propulsion is lost
a: A 0 is typed into a field
b: A program divides by it
c: The network’s computers crash
d: Propulsion control is lost
:::

That is about as far as the accounts agree. They differ on these points:

{.bi}
- **How long it lasted.** Fleet officials told *Government Computer News* about two hours and 45 minutes. Another Navy spokesman said about two and a half hours. The same paper later wrote “nearly three hours”. The ship’s captain, interviewed in November 1998, said the network was back in about two. A civilian Navy engineer wrote in an article that putting it right took two days of work at the pier. {#d1}
- **Whether it was towed home.** In July 1998 the paper reported that same engineer as saying it had been towed. Fleet officials denied it. The engineer then wrote to the paper that he had said no such thing, and the editor added that the paper stood by its story. His own article, in June, had said that the ship had to be towed after similar failures in the past, and another Navy official told the paper in July that it had been towed in several times. In August a former captain denied that it had ever been towed, and said that this time it came back on emergency power. The captain interviewed in November also said that it was not towed this time. {#d2}
- **Whether Windows NT was to blame.** The ship’s computers ran it, and critics blamed it. One Navy official said that it had caused shutdowns on board. Microsoft, the maker of the control software and the former captain all said the fault lay in the application. In August the office of the Navy’s chief information officer said it looked like a basic programming problem, but its inquiry was not finished. {#d3}
- **Why anyone entered a 0.** A report in November said that a fuel valve was closed but the system didn’t show it as closed. A petty officer went to calibrate it and entered a zero. {#d4}

I did not find a final report from that inquiry, so I don’t know what it concluded.

Two remarks are worth keeping. A petty officer said that they now knew how to recover quickly: “All we have to do is change the zero to any number, and everything comes right back up.” And the former captain said that the data checks a finished product would have had were left out of this trial ship on purpose.

So “a zero defeated a warship” is only half the story. People will always type wrong things. Better questions are why no check caught it in that one field, and why one failing program could take the network and the engines with it.

This chapter rests on news reports from 1998, not on official Navy documents. Some of them speak of a database “overflow” and others of a buffer “overflow”, and I couldn’t check whether they mean the same thing. {.take}

## Does 0.999… equal 1? {#ch9}

::: strings
toc: Does 0.999… equal 1?
:::

Yes. “0.999…” stands for the number those 9s are heading for, and that number is 1. One number can be written in two ways, like 1/2 and 0.5. {.law}

What has this to do with dividing by 0? In chapter 3 the answer grew as the divisor shrank. 0.9 is 0.1 short of 1, and 1 ÷ 0.1 is 10. 0.99 is 0.01 short, which gives 100, and 0.999 gives 1,000. If 0.999… really fell a tiny bit short of 1, what would 1 divided by that tiny bit be? It would have to be bigger than 10, 100, 1,000 and all the rest, and no ordinary number is. So believing in “a tiny bit less than 1” is much like believing that 1 ÷ 0 is infinity. Let’s look for that tiny bit.

Many people feel that 0.999… is a tiny bit less than 1, never quite there. In 1978 two mathematicians in England reported asking students who had just started a mathematics degree, and most of them said it was less than 1. The feeling has a reason behind it: 0.9 is less than 1, 0.99 is less than 1, and however many 9s you write down, you are still below 1.

It all hangs on the three dots. Stop at 0.999 and you have a number, and it is less than 1. Write “…” and the meaning changes: there is **no last 9**. It isn’t something still being written. It is a number, the one that 0.9, 0.99, 0.999 and so on are heading for. Earlier we called that a limit.

::: diagram dg-zoom keys=dg.zoom
cap: Figure 7. Each new 9 fills nine tenths of the gap that was left. Every row is enlarged ten times, and the picture looks exactly the same. Drawn to scale.
aria: Three bars, each nine tenths gold, with 1 at the right end. The second enlarges the last tenth of the first, and the third enlarges the last tenth of the second
:::

If it isn’t equal to 1, there must be a gap between them. How big is it? Name any positive number you like.

::: lab ch9-model
model.title: Say how big the gap is
model.how: Use the two sliders to say how big you think the gap is, and see how many digits it takes to get closer than that. Then try writing in another base.
ctl.d: This many
ctl.e: Times
base.label: Write it in
base.b10: base 10
base.b2: base 2
base.b3: base 3
base.b16: base 16
cv.aria: Distance to 1, closer towards the right. Gold dots mark the distance left after each digit, a red dashed line marks the gap you claimed, and the green dot is the first to pass it
cv.x: Distance to 1, a tenth each step
cv.g: your gap
cv.d: After writing one, two, three … {x}s
read.claim: The gap you claim
read.n: Digits needed to beat it
read.left: What is then left
say.ten: You say the gap is {g}. By digit number <em>{n}</em> what is left is already smaller, and there are endless 9s still to come. So <em>that is not the gap</em>.
say.other: In base {b} the largest digit is {x}, and {num} behaves the same way: by digit number <em>{n}</em> it is closer than {g}. This is no quirk of base 10. There {num} <em>equals 1 too</em>.
:::

Say one millionth, and {=ch9.ten} nines beat you. In base 2, {=ch9.two} ones do it. Naming something smaller won’t help: whatever positive number you choose, one of 0.1, 0.01, 0.001 … is smaller still. (That is reasoning. The model can only try gaps one at a time.) No positive number can be the gap, so only 0 is left. And two numbers with a gap of 0 between them are the same number. Divide 1 by the gap now and you have 1 ÷ 0, back in chapter 1: not infinity, but no answer.

You may have met a shorter argument: 1 ÷ 3 = 0.333…, and multiplying both sides by 3 gives 1 = 0.999…. It’s a good hint, but it falls short of a proof. Someone who doubts 0.999… has just as much reason to doubt that 0.333… is exactly a third.

Two spellings are not special to 1: 0.5 is also 0.4999…. Apart from 0, every decimal that comes to an end has two like this. [[real-number-line#step2|Other numbers]], such as 1/3 and √2, have only one. The sum here, 0.9 + 0.09 + 0.009 + …, is the kind by which [[why-achilles-catches-the-tortoise#ch2|Achilles catches the tortoise]]: [[sequences-series#step3|each term is a tenth of the one before]].

All this is about the real numbers of school maths, which contain no number that is infinitely small yet not 0. Mathematicians have built systems that do contain such numbers. There, if you give the three dots a different meaning, you can write something a tiny bit less than 1. That changes the rules; it doesn’t make the textbook wrong. Even there, 1 divided by an infinitely small number is an infinitely large one, and 1 ÷ 0 still has no answer. {.take}

## Why is a negative times a negative a positive, and what is 0 to the power of 0? {#ch10}

::: strings
toc: Minus times minus, and 0⁰
:::

With 1 ÷ 0, every choice breaks a rule. With a negative times a negative it is the other way round: exactly one choice breaks nothing. {.law}

“The enemy of my enemy is my friend” is how many teachers put it. It’s easy to remember, but it explains nothing. The enemy of your enemy may just be another enemy.

Use the method of chapter 4. Don’t ask what it is. Ask what the old rules allow it to be.

(−1) × 0 = 0. And 0 = 1 + (−1). Multiply the parts and add: (−1) × 1 + (−1) × (−1) must also be 0. The first part is −1, so the second can only be **+1**.

::: lab ch10-model
model.title: Make your own rule for minus times minus
model.how: Choose a rule, and the 25 squares at the bottom left of the times table change with it. The last count tries every whole number from −5 to 5 and says how often “multiply the parts, then add” fails.
rule.label: Negative × negative
rule.none: always 0
rule.minus: is negative
rule.plus: is positive
cv.aria: Times table from −5 to 5. The 25 squares at the bottom left are negative times negative, and their colour changes with the rule
read.l: (−1) × (1 + (−1))
read.r: (−1) × 1 + (−1) × (−1)
read.bad: Failures out of all tries
say.none: The left side is 0 and the right side is −1. They don’t match. This rule breaks the old one <em>{n}</em> times.
say.minus: The left side is 0 and the right side is −2, further off still. This rule breaks the old one <em>{n}</em> times.
say.plus: Both sides are 0. Over all the tries there is <em>not one failure</em>, and every row and column of the table changes in even steps.
:::

That is {=ch10.tried} combinations. “Is negative” fails {=ch10.minus} times, “always 0” also fails {=ch10.none} times, and “is positive” never fails. So nobody simply decreed it. If you want to keep the old rules, it is the only choice there is. Brahmagupta had already written it down in 628. Adding and subtracting negatives is in [[negative-numbers#step3|the lesson on negative numbers]].

**0 to the power of 0** sits in between, and it runs straight into dividing by 0. 2³ ÷ 2³ = 1, and subtracting the powers leaves 0, so 2⁰ = 1. Try the same with 0⁰ and you get 0³ ÷ 0³, which is 0 ÷ 0. That road is closed. Take another: 2³ is three 2s multiplied together, and 2⁰ multiplies none of them and gives 1. In that sense 0⁰ also multiplies nothing and gives 1. As long as the powers are 0, 1, 2 and so on, this choice breaks none of the rules for powers. Many formulas only come out tidy with it, and the computer scientist Donald Knuth has argued hard for it. The power functions I tried in Python, JavaScript and C all give 1 as well.

As a limit, though, it isn’t settled, just like 0 ÷ 0. 0.01 to the power 0.01 is {=ch10.xx}, and smaller numbers bring it towards 1. But let the base shrink much faster, say 10⁻¹⁰⁰ with the power still 0.01, and the result is {=ch10.e}. Keep shrinking both in that pattern and it stays {=ch10.e}. Knuth’s view is that both sides were right. As a number, 0⁰ should be 1. As the shape of a limit, it depends on where it came from.

The model tries only whole numbers from −5 to 5, but the one-line argument works for any numbers. It shows what the rules force on us; it is not a story about debts. {.take}

## Where is the mistake in the proof that 1 = 2? {#ch11}

::: strings
toc: Find the fault in 1 = 2
:::

When every step looks right and the conclusion is absurd, put a real number in and work it out line by line. The first line whose two sides differ is where it happened. {.law}

There are many “proofs” that 1 = 2 about. Here are three. Before you read any explanation, press the line you suspect.

::: lab ch11-model
model.title: Find the first false line
model.how: Under each line it says how it came from the one before. Press the line you think goes wrong first, and the values of both sides appear. Drag x to try another number.
pf.label: Choose a proof
pf.classic: Let a = b
pf.solve: Solving an equation
pf.root: Square roots
ctl.x: The number put in
pick: Which line is the first to go wrong?
again: Cover up and start again
classic.0: a = b
classic.w0: Let a and b be the same number x
classic.1: a² = ab
classic.w1: Multiply both sides by a
classic.2: a² − b² = ab − b²
classic.w2: Take b² from both sides
classic.3: (a + b)(a − b) = b(a − b)
classic.w3: Write each side as a product
classic.4: a + b = b
classic.w4: Remove the same (a − b) from both sides
classic.5: 2b = b
classic.w5: a is the same as b
classic.6: 2 = 1
classic.w6: Remove b from both sides
solve.0: x − 3 = 2x − 6
solve.w0: The equation to solve
solve.1: 1(x − 3) = 2(x − 3)
solve.w1: Take out a 2 on the right
solve.2: 1 = 2
solve.w2: Remove the same (x − 3) from both sides
root.0: 1 − 3 = 4 − 6
root.w0: Both are −2
root.1: 1 − 3 + 9/4 = 4 − 6 + 9/4
root.w1: Add 9/4 to both sides
root.2: (1 − 3/2)² = (2 − 3/2)²
root.w2: Write each side as a square
root.3: 1 − 3/2 = 2 − 3/2
root.w3: Take the square root of both sides
root.4: 1 = 2
root.w4: Add 3/2 to both sides
say.wait: Press a line to see whether you are right.
say.hit: You found it: line {i}.
say.miss: You pressed line {k}. The first false line is line {i}.
say.classic: “Remove (a − b)” means dividing both sides by a − b. Since a and b are equal, that is <em>dividing by 0</em>. The line above really says 0 = 0, and nothing follows from that.
say.classic0: When x is 0, the first six lines all say 0 = 0, and it is the last step that gives the game away: “remove b” is <em>dividing by 0</em> too.
say.solve: This equation has one solution, x = 3. Then x − 3 is 0, so “remove (x − 3)” is <em>dividing by 0</em>, and it throws away the only solution.
say.solveoff: x = {x} does not solve the equation, so the very first line is false: {l} on the left, {r} on the right. Drag x to 3 to see the real fault.
say.root: This time nobody divided by 0. −1/2 and 1/2 are different, but their squares are the same. <em>Taking the root lost the minus sign</em>. Like multiplying by 0, squaring is a step you can’t simply undo.
:::

All three have the same kind of fault. Squaring and multiplying by 0 both turn different numbers into the same number, and before you go back you have to ask which one you started from. When you divide by a letter, ask above all: **could it be 0?**

The habit is useful outside maths lessons too:

{.qs}
- **Working out an average.** You divide the total by the number of people. With nobody there, that is 0 ÷ 0. The average isn’t 0. There is no average. {#q1}
- **Saying “up by so many per cent”.** From 0 to 5, the divisor is 0 and no percentage makes sense. Just say “from 0 to 5”. {#q2}
- **Cancelling something in an equation.** First look separately at the case where it equals 0. Then cancel. {#q3}
- **Dividing in a program.** Check the divisor first. If it is 0, decide what to return and whom to tell, and don’t let it slip through as a silent 0. {#q4}
- **Hearing “just define it”.** Ask which rule has to go. [[why-achilles-catches-the-tortoise#ch9|Every solution has a price]], and you have an answer once you can name it. {#q5}

So is it a teacher’s rule? No. Nobody put up a sign. Behind the door marked 6 ÷ 0 there is nothing, and behind the one marked 0 ÷ 0 there is everything. If you like, you can build a room there yourself, as long as you say which wall you took down. {#p.sum .sum}

Putting numbers in can find a fault, but it can’t prove there is none. Coming out right for one number is not the same as being right for all of them. {.take}

::: footer
**Division, limits and number systems.** “Undefined” as in OpenStax, *Elementary Algebra 2e*, <a href="https://openstax.org/books/elementary-algebra-2e/pages/1-9-properties-of-real-numbers" rel="noopener">section 1.9</a>. Reciprocals for all but 0: Encyclopedia of Mathematics, <a href="https://encyclopediaofmath.org/wiki/Field" rel="noopener">Field</a>; the sphere: <a href="https://encyclopediaofmath.org/wiki/Riemann_sphere" rel="noopener">Riemann sphere</a>. MathWorld: <a href="https://mathworld.wolfram.com/ProjectivelyExtendedRealNumbers.html" rel="noopener">projective line</a> and <a href="https://mathworld.wolfram.com/AffinelyExtendedRealNumbers.html" rel="noopener">extended reals</a>. The textbook that sets ∞ + ∞ = ∞ is J. C. Ponce Campuzano’s on complex analysis (<a href="https://math.libretexts.org/Bookshelves/Analysis/Complex_Analysis_-_A_Visual_and_Interactive_Introduction_(Ponce_Campuzano)/02%3A_Chapter_2/2.02%3A_Riemann_Sphere" rel="noopener">LibreTexts</a>). Wheels: J. Carlström, <a href="https://www2.math.su.se/reports/2001/11/2001-11.pdf" rel="noopener">Wheels: On Division by Zero</a>, research report, Stockholm University, 2001; I did not read the journal version of 2004. 1 ÷ 0 = 0 in Lean: Xena Project blog, <a href="https://xenaproject.wordpress.com/2020/07/05/division-by-zero-in-type-theory-a-faq/" rel="noopener">July 2020</a>.

**Old books.** Brahmagupta (chapter XVIII, nos. 34 to 36 of the translation), Bhaskara’s *Lilavati* (nos. 44 to 46) and *Vija-ganita* (nos. 14 to 16, with the commentator Krishna in the footnotes): H. T. Colebrooke, <a href="https://archive.org/details/algebrawitharith00brahuoft" rel="noopener">*Algebra, with Arithmetic and Mensuration, from the Sanscrit*</a>, London, 1817. Mahavira (chapter I, no. 49): M. Rangacarya, <a href="https://archive.org/details/RangacaryaTheGanitaSaraSangrahaOfMahavira1912" rel="noopener">*The Ganita-Sara-Sangraha*</a>, Madras, 1912. Dates, and the two views of Bhaskara: <a href="https://mathshistory.st-andrews.ac.uk/Biographies/Bhaskara_II/" rel="noopener">MacTutor</a>, University of St Andrews; I did not read the papers it cites.

**Computers.** W. Kahan, <a href="https://people.eecs.berkeley.edu/~wkahan/ieee754status/IEEE754.PDF" rel="noopener">Lecture Notes on the Status of IEEE Standard 754</a>, 1997; I did not read the standard itself. C: <a href="https://www.open-std.org/jtc1/sc22/wg14/www/docs/n3220.pdf" rel="noopener">draft N3220</a>, section 6.5.6; its Annex F separately covers decimal division done by IEEE 754. Java: <a href="https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html" rel="noopener">language specification, 15.17.2</a>. x86: <a href="https://www.felixcloutier.com/x86/div" rel="noopener">web extract of Intel’s manual</a>. RISC-V: <a href="https://github.com/riscv/riscv-isa-manual/blob/main/src/unpriv/m-st-ext.adoc" rel="noopener">M extension</a>. Arm: a <a href="https://www.scs.stanford.edu/~zyedidia/arm64/sdiv.html" rel="noopener">web copy</a> of the 64-bit instruction description for SDIV, an <a href="https://web.archive.org/web/20211026122957/https://community.arm.com/arm-community-blogs/b/architectures-and-processors-blog/posts/divide-and-conquer" rel="noopener">archived post</a> on Arm’s blog about older models, some of which can be set to report a fault, and my own test.

**USS Yorktown.** *Government Computer News* (GCN), 1998: <a href="https://www.route-fifty.com/digital-government/1998/07/software-glitches-leave-navy-smart-ship-dead-in-the-water/290995/" rel="noopener">13 July</a>, <a href="https://www.route-fifty.com/digital-government/1998/08/letters-to-the-editor/291510/" rel="noopener">letters, 3 August</a>, <a href="https://www.route-fifty.com/digital-government/1998/08/smart-ship-inquiry-a-go/291581/" rel="noopener">31 August</a>, <a href="https://www.route-fifty.com/digital-government/1998/11/navy-calibration-flaw-crashed-yorktown-lan/291783/" rel="noopener">November</a> and <a href="https://www.route-fifty.com/digital-government/1998/12/control-system-designers-say-newer-version-could-have-prevented-lan-crash/290569/" rel="noopener">December</a>; <a href="https://www.wired.com/1998/07/sunk-by-windows-nt/" rel="noopener">Wired, 24 July 1998</a>. A. DiGiorgio, <a href="https://web.archive.org/web/19990428151230/http://www.usni.org/Proceedings/digiorgio.htm" rel="noopener">The Smart Ship Is Not the Answer</a>, *Proceedings*, June 1998, archived copy. The Navy’s memo is known to me only through these reports.

**0.999… and 0⁰.** D. Tall and R. Schwarzenberger, <a href="https://web.archive.org/web/2020/http://homepages.warwick.ac.uk/staff/David.Tall/pdfs/dot1978c-with-rolph.pdf" rel="noopener">Conflicts in the Learning of Real Numbers and Limits</a>, 1978. K. Katz and M. Katz, <a href="https://arxiv.org/abs/1007.3018" rel="noopener">When is .999… less than 1?</a>, 2010, abstract only. D. Knuth, <a href="https://arxiv.org/abs/math/9205211" rel="noopener">Two Notes on Notation</a>, 1992.

**Models.** Chapter 3: exact values of c·xᵖ ÷ x^q. Chapter 4: both sides of six rules worked out directly. Chapter 6: four sets of arithmetic; the wheel uses pairs of numbers and is checked against the rules printed in the paper. Chapter 9: exact, with big integers. Chapter 10: all 1,331 combinations. Chapter 11: substitution. The tests recompute each kind of result in a different way. The full source list is in BRIEF.md in the page’s source directory.

Written by Claude Code (claude-opus-5-6), checked against the sources above while writing. No human expert has reviewed it.
:::
