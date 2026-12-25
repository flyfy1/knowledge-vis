---
lang: en
title: Zeno’s Paradox, the Ship of Theseus and the Heap: Famous Paradoxes Explained · A hands-on Essay
desc: Zeno’s paradox explained, with the Ship of Theseus, the sorites paradox and the liar: choose which claim to give up, and see what each solution costs.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.of: {v} / {n}
u.m: {v} m
u.s: {v} s
u.ms: {v} m/s
u.gr: {v} grains
u.first: choose first
:::

# Zeno’s Paradox, the Ship of Theseus and the Heap: Famous Paradoxes Explained {#hero}

::: strings
kicker: Philosophy & Reasoning · Reasoning · A hands-on essay
:::

If every step is right,<br>how can the conclusion be absurd? {.sub}

Because **at least one step only looks right.** Each time Achilles reaches the place where the tortoise was, it has crawled a little further, and there are infinitely many such catch-ups. The mistake is in what comes next: “so he never gets there.” The catch-ups take less and less time, infinitely many of those times can have a finite sum, and he draws level at a moment you can calculate. On that question the mathematics is clear. Other paradoxes are less obliging. Which grain turns a heap into something that is not a heap? Is a ship with every plank replaced still the same ship? Is “this sentence is false” true or false? There are several answers to each, and every one asks you to give up something you believed. This essay takes five paradoxes apart. You choose which claim to drop, and then see what follows. {.lead}

This essay was written by an AI, and you need no philosophy or calculus to read it. Zeno’s own book is lost, so we have his arguments from other people, and the text says from whom. Foreign texts are quoted only from translations out of copyright, or in my own translation. Each chapter keeps apart what is agreed and what is not. The numbers in the models are chosen to make a point; they are not measurements. {.note}

## What is a paradox? {#ch1}

::: strings
toc: What is a paradox?
:::

A paradox is an argument whose premises look true and whose steps look right, but whose conclusion cannot be accepted. There are three ways out, and each means giving something up. {.law}

A friend says, “One minute late isn’t late.” You agree. “Then two minutes isn’t either, since it hardly differs from one.” You think about it and agree again. Carry on like this and three hours late isn’t late. You know that is wrong, yet you nodded at every sentence.

That is what a paradox looks like. It has **premises**, the things you agreed to at the start; **reasoning**, the step from one sentence to the next; and a **conclusion**. If the three together cause trouble, at least one of them has to change.

::: diagram dg-exits keys=dg.exits
cap: Figure 1. Three ways out of a paradox. Whichever you take, say what you are giving up. Sketch.
aria: Three boxes from top to bottom: give up a premise, give up a step, accept the conclusion. Each has a question to answer below it.
a: Give up a premise
a2: Which one? Why did it look true?
b: Give up a step of reasoning
b2: Which one? May we still use it elsewhere?
c: Accept the conclusion
c2: Then where does experience go wrong?
:::

The essay on arguments has a rule for this: if the reasoning is valid and the conclusion is false, then [[how-arguments-work#ch2|at least one premise is false]], **even if you cannot say which**. A paradox leaves you stuck at exactly that point. Scientists know the feeling. When a prediction fails, it is not obvious [[how-science-decides#ch3|whether to blame the theory or something else]].

So it is not enough to say “that’s obviously wrong”. There is an old story that Diogenes the Cynic, on hearing an argument against motion, said nothing, got up and walked. He showed that the conclusion was false. He did not show where the argument failed.

People also use “paradox” for things that are surprising but perfectly consistent. In the [[relativity#step6|twin “paradox”]] the traveller comes home younger, which is odd, but the sums agree. This essay is about the other kind: claims you do not want to give up that cannot all be true together. {.take}

## Zeno’s paradox explained: why does Achilles catch the tortoise? {#ch2}

::: strings
toc: Achilles and the tortoise
:::

There are infinitely many catch-ups, but each is shorter than the last. Infinitely many times can add up to a finite time, so “infinitely many steps” does not give you “never”. {.law}

You overtake slower people on the pavement every day and never think it difficult. Zeno had an argument that it cannot be done.

First, what we actually know. Zeno was born around 490 BC and was a friend of Parmenides. He wrote a book of paradoxes, now lost. The earliest record of his arguments about motion is in Book VI of Aristotle’s *Physics*, where Aristotle sets them down in order to refute them. This is his report of the “Achilles”, in Hardie and Gaye’s translation of 1930:

“…in a race the quickest runner can never overtake the slowest, since the pursuer must first reach the point whence the pursued started, so that the slower must always hold a lead.” {#eg1 .eg}

There is no tortoise here. The tortoise turns up in a commentary by Simplicius, about a thousand years after Zeno. Simplicius seems to have had at least part of Zeno’s book in front of him.

::: diagram dg-time keys=dg.time
cap: Figure 2. How Zeno’s arguments reached us. The axis is to scale; the dates of the people are approximate.
aria: A timeline from 500 BC to AD 600. Zeno is at the far left, Aristotle more than a century later, and Simplicius at the far right in the sixth century AD.
z: Zeno: book lost
a: Aristotle
a2: reports it to refute it; no tortoise
s: Simplicius
s2: has the tortoise
ad: AD 1
:::

What was Zeno trying to show? In Plato’s account he was defending his teacher. Parmenides held that reality is one and unchanging, and Zeno replied to the critics: you believe in motion, so let me draw absurd conclusions from your beliefs too. Exactly whom he was arguing against is still debated.

Split the argument into three claims. One: after each catch-up there is still a gap. Two: there are infinitely many catch-ups. Three: infinitely many catch-ups need an infinite time. Accept all three and Achilles never arrives. Which would you give up?

::: lab ch2-model
model.title: The race: which claim goes?
model.how: Choose a claim to give up and see whether that works on the graph. Then drag the speeds and the head start. Try making the tortoise as fast as Achilles. Each violet stair is one catch-up.
q.label: I would give up:
q.gap: After each catch-up there is still a gap
q.many: There are infinitely many catch-ups
q.ever: Infinitely many need an infinite time
ctl.a: Achilles’ speed
ctl.b: Tortoise’s speed
ctl.lead: Head start
ctl.n: Catch-ups drawn
cv.aria: Graph of position against time. The gold line is Achilles, the cyan line the tortoise, and violet stairs between them shrink towards the point where they cross
cv.x: Time (s)
cv.y: Position (m)
cv.a: Achilles
cv.b: Tortoise
cv.st: Each catch-up
read.gap: Gap left after these
read.used: Time for these
read.all: Time for all of them
read.alg: Solving the equation
never: no limit
nosol: no solution
say.wait: Choose a claim above. With {n} catch-ups drawn, the gap left is <em>{gap}</em>.
say.gap: You want to drop the first claim, but here it is true. After {n} catch-ups the gap is <em>{gap}</em>. More of them make it smaller, but never exactly zero. The way out has to be another claim.
say.many: You want to drop the second claim. Then there must be a last catch-up, but on this graph each one has another after it. To hold your ground you must assume <em>a smallest length that cannot be divided</em>. That is a claim about space itself, and arithmetic cannot settle it (see chapter 10).
say.ever: You want to drop the third claim. All the catch-ups together take exactly <em>{T}</em>, and he draws level {X} from his start. After the {n} drawn, only {left} remains. The price is accepting that <em>infinitely many positive numbers can have a finite sum</em>.
say.still: The tortoise is not moving, so one run is enough: <em>{T}</em>. Every later “catch-up” has length zero.
say.zero: With no head start they begin level, and there is nothing to catch up.
say.same: They are equally fast, so every catch-up is the same length and the gap stays at <em>{gap}</em>. Now Zeno’s conclusion is right: <em>he never gets there</em>. What matters is how fast the steps shrink, not that there are infinitely many.
say.slower: The tortoise is faster, and the gap has grown to <em>{gap}</em>. This time he really <em>never catches it</em>.
:::

In the opening settings Achilles runs 5 metres a second, the tortoise crawls half a metre a second, and it starts 9 metres ahead. The first catch-up takes {=ch2.d1} seconds, the second {=ch2.d2}, the third {=ch2.d3}. That makes {=ch2.used} seconds, with {=ch2.gap} millimetres to go. Keep adding and the total gets as close as you like to {=ch2.T} seconds without passing it. Ordinary algebra gives the same answer: he draws level at {=ch2.T} seconds, {=ch2.X} metres from his start.

When each number is the same fraction of the one before, and that fraction is below 1, the whole endless list has a finite limit. This is a geometric series, and [[sequences-series#step3|the lesson on sequences]] lets you drag one. What “limit” means exactly is that [[limits-epsilon#step4|you name an error, and I can name a point after which the total stays within it]].

So Zeno’s third claim is not true in general. It is not always false either: make the tortoise as fast as Achilles, so that the steps stop shrinking, and he never arrives.

Aristotle had an answer of his own. Time divides just as distance does, so every small stretch of road has its own small stretch of time. He saw that this was not enough, and added that a continuous path *can* be divided without end but is not *actually* divided into infinitely many parts. Textbooks today mostly skip that and sum the series. The runners in this model keep a steady speed, have no size and never tire, and the model answers only one question: when. {.take}

## Halve a stick every day: why does it never run out? {#ch3}

::: strings
toc: A stick halved each day
:::

Take half of what is left of a stick each day and you never finish. Walk half of a road, then half of what is left, and so on, and you do finish. The halving is the same. The clock is different: each cut of the stick takes a whole day. {.law}

What mattered in the last chapter was that each step is shorter than the one before. Here is a case with just as many steps, in which every step takes equally long.

Suppose you have a cake and eat half of what is left each day. There is some on the tenth day and some on the twentieth, though you could no longer see it. The last chapter of the *Zhuangzi*, a Chinese classic, records the same thought. In my translation:

A stick one foot long: take away half of it every day, and in ten thousand generations it will not run out. {#eg1 .eg}

This line is often credited to the philosopher Hui Shi. The text itself says something else: “the disputers” used puzzles like this one in answering Hui Shi, and it names Huan Tuan and Gongsun Long among them. The chapter was probably written in the first decades of the Han dynasty, according to the sinologist Chris Fraser, long after Hui Shi had died.

Zeno has an argument about halves too, known as the **Dichotomy**. In Aristotle’s report, “that which is in locomotion must arrive at the half-way stage before it arrives at the goal”. Once it is half way, what remains has a half-way point as well, and so on without end, so it never arrives. (Some read it the other way round: before half way it must reach a quarter, and so it can never even set out.)

First the stick. Suppose it is one metre long. After ten days about {=ch3.d10} millimetres are left, and after twenty about {=ch3.d20} micrometres. It keeps getting shorter, and on no day is it zero.

::: diagram dg-clock keys=dg.clock
cap: Figure 3. The same halving twice. Top: each half also takes half the time, so everything fits into a finite stretch (lengths to scale). Bottom: each half takes a day, and the days never end (heights to scale).
aria: Above, a bar divided into a half, a quarter, an eighth and so on, narrower and narrower, ending at a red line. Below, six columns, one a day, each half as tall as the last, followed by an ellipsis.
a: Running: the time halves too
b: Cutting: a day for every cut
end: all of it is done by here
day: day number
:::

Side by side, the two cases show what Zeno left out. The stick never runs out, and there is nothing strange in that, because every step takes just as long. For a runner, half the distance takes half the time. **Whether there is an end depends on how long each step takes, and not on how many steps there are.**

Early readers already disagreed about what the line means:

{.bi}
- **A dilemma.** Sima Biao, in the Jin dynasty, wrote that if the stick can be divided there are always two halves, and if it cannot, the one piece remains. Either way it does not run out, whether or not matter can be divided for ever. {#r1}
- **A point about names.** Cheng Xuanying’s commentary, from the Tang dynasty, says that since it is *called* a one-foot stick, you take from “the foot” each time. Once five inches are gone, what is left is called half a foot, and is no longer “one foot”. This is about how names fit things, not about division. {#r2}
- **A sound principle.** Hong Mai, in the Song dynasty, called it a fable but thought the principle held: the half you remove may be crushed to dust, but the other half is always there, and so on without end. {#r3}

The *Mozi* has a line that seems to be on the same subject. Roughly: if there is no half you cannot cut, and so it does not move; the explanation lies in the *duan*, a word for a tip or starting point. Fraser takes the Mohists to be saying that you do not have to cover half and then half again, because you can cover the whole length in one go, and he notes that such readings are tentative. The historian of mathematics Kong Guoping reads it differently: the Mohists thought that repeated division would arrive at a *duan* that cannot be divided. The two also disagree about who was answering whom. For Fraser the Mohists seem to be replying to the disputers; for Kong the disputers were criticising the Mohists.

You could not cut a real stick more than a few dozen times, because wood is made of molecules. The puzzle is about a length that can always be halved. Putting it beside Zeno is something later readers have done; there is no evidence that either side knew of the other. {.take}

## Does an infinite series solve Zeno’s paradox? {#ch4}

::: strings
toc: Does the sum solve it?
:::

The sum tells you *when* Achilles draws level. Some philosophers ask a further question: how can infinitely many things be finished at all? The answer depends on what “finished” means. {.law}

So we have the moment. Some people are still not satisfied, and this chapter looks at what they are asking.

You ask a colleague whether the report is done. “I’ve written every page,” they say. You ask what is on the last page. “There isn’t a last page.” Is the report done?

Ordinary jobs never raise this. When there are finitely many steps, “every step has been done” and “the last step has been done” come to the same thing. When there are infinitely many, they come apart.

::: diagram dg-done keys=dg.done
cap: Figure 4. Two meanings of “finished”. Achilles meets the first and not the second. The gold dots go on crowding together; infinitely many are left out.
aria: Two identical lines with gold dots crowding towards the right. The end of the upper line is a solid green dot. The end of the lower one is a dashed red circle.
a: Sense 1: every step has been done
a1: none is left out, and he is at the end
b: Sense 2: the last step has been done
b1: there is no last step to do
:::

**The mainstream view** was developed by Russell, Grünbaum and others. The Stanford Encyclopedia of Philosophy calls it the received view, and the Internet Encyclopedia of Philosophy reports wide agreement on it. Motion is described with real numbers and limits. Every catch-up is done, the meeting point is the limit of them all, and no last one is needed.

**Those who are not satisfied** are asking something else. In the early 1950s Max Black argued that with no last step, the job could not be finished. In 1954 James Thomson named such jobs **super-tasks**: infinitely many things done in a finite time. He imagined a lamp that is on for a minute, off for half a minute, on for a quarter, and so on. When two minutes are up, is it on or off? Every “on” was followed by an “off”, and every “off” by an “on”. He concluded that a task like this cannot be completed.

In 1962 Paul Benacerraf pointed out that the story fixes the lamp at every moment *before* two minutes, and says nothing about two minutes itself. John Earman and John Norton later finished the story with a bouncing ball, which is what you have below. Each bounce is a fixed fraction of the last, so the ball hits the plate infinitely often in a finite time.

::: lab ch4-model
model.title: After infinitely many hits, is the lamp on or off?
model.how: Choose your answer, then change the wiring to see when it holds. Drag the time to the end to see the ball at rest. The strip under the graph is the lamp’s history, gold for on.
q.label: Once the ball is at rest, the lamp:
q.on: is on
q.off: is off
q.open: isn’t settled by the story
q.no: can’t exist: this is impossible
wire.label: Wiring
wire.flip: Each hit flips the switch
wire.make: On while touching
wire.break: Off while touching
ctl.p: Time
ctl.e: Speed kept per bounce
cv.aria: Height of the ball against time. The arches get smaller and crowd towards a red vertical line. A strip below shows when the lamp is on
cv.x: Time
cv.y: Height (m)
cv.end: at rest
cv.lamp: Lamp
st.on: on
st.off: off
st.open: not specified
many: infinitely many
read.hits: Hits so far
read.now: Lamp now
read.total: Time for all the hits
read.end: Lamp once at rest
say.wait: Choose an answer above. Hits so far: <em>{h}</em>.
say.flip.on: For the lamp to be <em>on</em>, you need a rule the story does not contain. Flipping the switch at each hit settles only the moments before the ball comes to rest. With “on while touching” your answer holds.
say.flip.off: For the lamp to be <em>off</em>, you need a rule the story does not contain. Flipping the switch at each hit settles only the moments before the ball comes to rest. With “off while touching” your answer holds.
say.flip.open: This is Benacerraf’s view. Nothing is wrong with the lamp; <em>the description is unfinished</em>. The price is admitting that knowing every earlier moment may not tell you the next.
say.flip.no: This is Thomson’s view. Yet the ball does make infinitely many hits within <em>{T}</em>, and there is no contradiction in that. To hold on to “impossible”, say what is impossible: the mathematics, the physics, or our use of the word “finished”.
say.fit: With this wiring the ball ends up resting on the plate and the lamp is <em>{z}</em>, as you said. Once the rule is complete there is only one outcome.
say.unfit: With this wiring the ball ends up resting on the plate and the lamp is <em>{z}</em>, which is not what you chose. The hits are just as many; only the wiring changed. So what settles the ending is <em>not the infinity of hits</em>.
say.told: You said the story does not settle it. That is right for the flipping switch, but this wiring <em>does settle it</em>: the ball rests on the plate and the lamp is <em>{z}</em>.
say.can: You said it is impossible. In this model, though, the ball makes infinitely many hits within <em>{T}</em>, the lamp is {z}, and nothing contradicts anything. A real ball could not do it, but that is <em>a limit set by physics</em>.
:::

In the opening settings the ball falls from 1 metre and keeps 80% of its speed at each hit. It first lands after {=ch4.t1} seconds, and all the infinitely many hits are over by {=ch4.end} seconds. That is another geometric series.

The example shows two things. First, infinitely many events in a finite time involve no contradiction, at least in a mathematical description. Second, knowing every one of the steps is not the same as knowing what comes after them; that needs a further rule. Achilles has no such trouble. His position is continuous, so the point he gets closer and closer to is the point he reaches. The lamp gets no closer to on or to off.

The model is idealised. A real ball stops after some dozens of bounces, each contact takes a moment, and circuits take time to respond. Philosophers do not agree on whether a super-task could happen in the real world, or whether anything we would call a task must take some minimum time. Some also deny that running involves infinitely many acts: the runner makes one run, and it is we who divide it. For a full hotel that asks endlessly many guests to change rooms at once, see [[are-some-infinities-bigger#ch2|Are Some Infinities Bigger Than Others?, chapter 2]]. {.take}

## Zeno’s arrow: is there speed at an instant? {#ch5}

::: strings
toc: The arrow
:::

In an instant of zero length the arrow covers no distance. But “covers no distance in this instant” is not the same as “at rest”. Speed depends on where it is just before and just after. {.law}

The arguments so far divided the distance. Zeno has another that divides time, all the way down to a single instant.

You photograph a passing car, and the picture is sharp. From that picture alone, can you tell whether the car was parked or moving?

Zeno’s third argument is very short in Aristotle’s report. Anything that occupies a space equal to itself is at rest. A flying arrow, at every “now”, occupies a space equal to itself. So the flying arrow does not move.

::: diagram dg-shot keys=dg.shot
cap: Figure 5. In one instant a flying arrow and a resting one look the same. It takes several instants to tell them apart. Sketch.
aria: In the top half two arrows, one flying and one at rest, are in the same place and look alike. In the bottom half the flying arrow has three positions and the resting one has a single position.
one: One instant
three: Three instants
fly: flying arrow
rest: arrow at rest
:::

The usual approach today is to take a short time around the instant, divide the distance by the time, and then shorten the time again and again. If the results close in on a single value, that value is called the speed at the instant. In mathematics it is the [[derivative#step0|derivative]].

::: lab ch5-model
model.title: Shrink the time towards an instant
model.how: Say what you think first. Then drag right, halving the time at each notch, and see where the distance goes and where the average speed goes. Try all four motions; the last one is special.
q.label: In an instant of zero length, a flying arrow is:
q.rest: at rest
q.move: moving
q.nei: neither
kind.label: Motion
kind.steady: Steady
kind.slow: Slowing down
kind.top: Thrown up, at the top
kind.wall: Bouncing off a wall
ctl.dt: Time on each side
cv.aria: Curve of position against time. The green dot is the instant in question, and two dashed lines show the average speeds before and after it
cv.x: Time (s)
cv.y: Position (m)
cv.path: Actual motion
cv.before: Average before
cv.after: Average after
read.dist: Distance just after
read.before: Average speed before
read.after: Average speed after
read.v: Speed at the instant
nov: no single value
pick.rest: You said at rest. Then nothing in this instant separates a flying arrow from a resting one, and the difference has to lie <em>in the moments around it</em>.
pick.move: You said moving. But it covers zero distance in the instant, so “moving” cannot describe <em>something that happens within it</em>. Either it is about the moments around it, or the arrow has some further property.
pick.nei: You are with Aristotle: motion and rest both need a stretch of time. The price is that you <em>can no longer speak</em> of “the speed at this instant”.
say.wait: Choose an answer above. Each side now covers {dt}. Shorten it and see whether the two averages meet.
say.steady: In steady motion the average is {v} however short the time. The distance goes to zero, and the speed does not.
say.slow: The two averages close in on {v} from either side. The distance goes to zero, and the speed does not.
say.top: The speed at the top is {v}, yet the thing is moving during any short time before or after. So “zero speed at an instant” is not the same as “staying there” either.
say.wall: This time the two sides never meet: 60 before, −15 after. At the moment of the bounce <em>there is no speed</em>, because the model makes it turn all at once.
:::

Take the arrow that is slowing down. With one second on each side, the average is {=ch5.b0} metres a second before and {=ch5.a0} after. Halve the time ten times and the two become {=ch5.b10} and {=ch5.a10}, both closing in on {=ch5.v}. The distance goes to zero, but distance divided by time does not. That is what Zeno’s argument leaves out.

Nobody disputes the calculation. What it shows is another matter, and there are at least three answers:

{.bi}
- **Time is not made of instants.** This is Aristotle’s answer: at an instant there is neither motion nor rest. *Cost:* physics uses “the speed at this moment” every day, and would need another way to put it. {#r1}
- **To move is to be in different places at different times.** Russell’s answer, and today’s mainstream. At each instant the arrow is simply where it is, and nothing more is needed. *Cost:* there is no motion within an instant. Bergson found that absurd, an attempt to build movement out of stillness. {#r2}
- **Motion is something the arrow has at the instant.** Some want the arrow to have its motion at every moment. The philosopher Graham Priest even holds that a moving thing is, at an instant, both here and not here. *Cost:* either an extra property nobody can see, or a true contradiction. {#r3}

The *Zhuangzi* chapter has two lines about motion as well: “The shadow of a flying bird has never moved,” and “However fast the arrowhead, there is a time when it neither goes nor stops.”

The first has a key. The *Mozi* says that a shadow does not shift, and the reason is that it is made anew; the explanation adds that when light arrives, the shadow is gone. As the bird flies on, the old shadow disappears and a new one appears, and no shadow ever travels from here to there. Sima Biao quotes this very line of the *Mozi* in his notes on the *Zhuangzi*. Films move in the same way, as [[how-film-editing-works#ch1|a run of still pictures]].

::: diagram dg-bird keys=dg.bird
cap: Figure 6. The shadow does not walk across the ground. It appears afresh in each new place. Sketch.
aria: One bird in three positions, one after another, each with a shadow on the ground below. The first two shadows are dashed outlines and the third is solid.
a: old shadows: gone when light arrives
b: new shadow: made here
:::

The second is harder. Sima Biao explains that in its form the arrow stops, and in its momentum it goes. Fraser points out that this is not Zeno’s arrow: Zeno says the arrow is at rest, and this line says it neither moves nor rests. The Internet Encyclopedia of Philosophy, on the other hand, says that Gongsun Long discovered the arrow paradox independently. The text gives only the one sentence. It does not say whose it is, and no argument has come down with it.

The motions in the model are four formulas with speeds I chose. The one thrown upward uses a gravity of 10 metres per second squared and ignores the air. The last could not happen in the real world: an arrow takes a moment to hit a wall, so its speed changes very fast but does not jump. {.take}

## The sorites paradox: which grain ends the heap? {#ch6}

::: strings
toc: The sorites paradox
:::

Taking away one grain does not stop a heap from being a heap. Say it once and there is no problem; say it a hundred times and there is. Each main solution protects one thing and pays for it with another. {.law}

Zeno’s trouble came from infinity and instants. In the next three chapters it comes from three ordinary words: “heap”, “the same” and “true”.

Spend one dollar out of savings of a hundred thousand and you still have savings. Spend another, and you still do. What if you go on until nothing is left?

The puzzle is called the sorites, from the Greek for “heap”. The ancient biographer Diogenes Laertius lists it under Eubulides of Miletus, a man of the fourth century BC who quarrelled with Aristotle. “The Bald one” is on the same list, and so is “the Lying one”, which we meet in chapter 8. The [[how-arguments-work#ch8|chapter on slippery slopes]] mentions the bald man too. There the question was how likely each step is. Here every step has certainly happened, and what is uncertain is where the **word** stops applying.

::: diagram dg-steps keys=dg.steps
cap: Figure 7. From 100 grains to 1, two grains fewer at each column, heights to scale. Both ends are clear and nothing in between looks like a break. The three colours are only illustrative.
aria: A row of columns falling from tall to short. The left end, in gold, is labelled a heap; the right end, in cyan, not a heap; the grey middle asks where it stops being one.
h: a heap
n: not a heap
q: where does it stop?
x: grains left
:::

Set your own line first. How few grains would there have to be before you stopped calling it a heap? Then look at the same sand through three theories.

::: lab ch6-model
model.title: One heap, three theories
model.how: Set your line with the first slider. Then switch theories and see where “one grain makes no difference” goes wrong. Finally drag the spread of acceptable lines to 0 and watch the three theories become one.
ctl.m: My line: at least
ctl.n: Grains left now
ctl.w: Spread of acceptable lines
th.label: Theory
th.line: One hidden line
th.many: Many acceptable lines
th.deg: “Heap” comes in degrees
cv.aria: Grains left on the horizontal axis, false to true on the vertical axis. The theories appear as a single drop, a shaded region and a slope. The red line is the present number of grains
cv.x: Grains left
cv.y: “This is a heap”
cv.t: true
cv.f: false
cv.now: Now
read.is: Is it a heap now?
read.step: Where “one grain makes no difference” fails
read.cost: The price
v.yes: yes
v.no: no
v.gap: neither yes nor no
v.deg: to degree {d}
st.line: at exactly one step: {m} to {m1}
st.many: at some step, but at no step in particular
st.deg: at none completely; the worst is {s} true
c.line: nobody can know where the line is
c.many: “there is a line” is true, yet no line is it
c.deg: where do the numbers come from?
say.line: You put the line at {m} grains. On this theory one grain really is decisive, but nobody knows which, so your line is <em>a guess</em>. Can you say why it should not be {m1}?
say.many: From {lo} to {hi}, all {N} ways of drawing the line are acceptable. At {hi} grains or more it is a heap on every one of them; below {lo}, on none. In between <em>neither answer is simply true</em>.
say.deg: Of the {N} acceptable lines, {k} would call {n} grains a heap, and this page takes that as degree <em>{d}</em>. Each step loses very little, but {N} such losses lead from 1 to 0.
say.thin: Only one acceptable line is left. The three theories then draw the same picture: <em>one line, and one false step</em>. They differ only where there is more than one acceptable line.
:::

None of the three accepts that a single grain is a heap, and all say that “one grain makes no difference” is not wholly true. (The first two have no quarrel with the form of the argument. Some supporters of the third do, depending on how they define “valid”.) They disagree about how the claim fails:

{.bi}
- **A hidden boundary** (epistemicism). Williamson and Sorensen hold that “heap” has an exact boundary which we cannot know. Williamson says that the way we all use the word fixes the line, but nobody could ever work out where. *Keeps:* every statement is true or false, and logic stays as it was. *Cost:* you must believe that some one grain is decisive though nobody could find out which, and it is hard to see how our loose usage could fix so exact a line. {#r1}
- **Many acceptable lines** (supervaluation). Kit Fine’s paper of 1975 is the classic version. A claim is true if it holds wherever the line is acceptably drawn, false if it fails everywhere, and otherwise left open. *Keeps:* “it is a heap or it is not” is still true. *Cost:* “there is a dividing line” is true, but of no line is it true that it is the one. {#r2}
- **Truth in degrees** (many-valued or fuzzy logic). For 40 grains, “heap” might be {=ch6.deg} true. *Keeps:* the sense that the change is gradual. *Cost:* you must say what a degree of truth is and where the numbers come from, and the step from “wholly true” to “almost wholly true” looks like a new sharp line. {#r3}

The last two theories share a further problem. In the lab’s opening settings the acceptable lines run from {=ch6.lo} grains to {=ch6.hi}. Why is {=ch6.lo} acceptable and {=ch6.lo1} not? “Acceptable” has no clear boundary either, and the heap is back. This is called **higher-order vagueness**. Those who believe in a hidden line say it shows that adding more grades does not help. They have a question of their own, though: at which grain do we stop *knowing* that it is a heap?

There are other routes. Contextualists say the standard for the word shifts while you are counting. A few philosophers accept the conclusion: strictly speaking, there are no heaps.

The degree theory hides a further choice. How do you join many claims that are each almost true? Take 100 steps, each 0.99 true. Under Łukasiewicz’s rule every step costs 0.01, and after all of them {=ch6.luk} is left. If you multiply instead, {=ch6.prod} is left. Both rules are studied, and picking one is part of the theory. Nor is 0.99 a probability here: the sand is in front of you, and there is nothing to guess.

A blurred boundary does not mean there is no difference, or that drawing a line is pointless. A doctor deciding on treatment needs a number, so one is set, and may be revised later; the blood pressure thresholds came about that way. A line drawn to get something done is different from a line that was there to be found. Between wild birds and chickens there is no such line either; see [[which-came-first-chicken-or-egg#ch5|Which Came First, the Chicken or the Egg?, chapter 5]]. {.take}

## The Ship of Theseus: is it still the same ship? {#ch7}

::: strings
toc: The Ship of Theseus
:::

“The same ship” can mean the same timber, or one unbroken history. The two usually go together, so we never notice. This story pulls them apart. {.law}

With the heap, the question was where a word stops applying. The ship is different: one phrase may have two meanings, which we seldom notice.

You have had a broom for years. It has had three new heads and two new handles. Is it the same broom?

Plutarch tells the story of a ship of thirty oars in which Theseus came home to Athens, and which the Athenians kept for a very long time. As the old planks decayed they took them away, putting in new and stronger timber. The ship, in the Dryden–Clough translation, became “a standing example among the philosophers, for the logical question of things that grow; one side holding that the ship remained the same, and the other contending that it was not the same”.

In 1655 Thomas Hobbes added a twist that makes the puzzle much harder. Suppose someone had kept the old planks as they came out, and later put them together again in the same order. That, he wrote, would surely also be the ship we began with, “and so there would have been two ships numerically the same, which is absurd”.

::: diagram dg-fork keys=dg.fork
cap: Figure 8. One ship becomes two. The upper has the unbroken history, the lower has all the old planks. Sketch.
aria: On the left, the original ship, all gold planks. Two arrows lead from it, one up to a ship with all cyan planks and one down to a ship with all gold planks.
o: original ship
a: the repaired ship
a2: new timber, unbroken history
b: the rebuilt ship
b2: old timber, broken history
p: planks replaced
q: old planks kept
:::

::: lab ch7-model
model.title: Which one is the Ship of Theseus?
model.how: Choose your answer, then drag the number of planks replaced and see which ship each criterion favours. This ship has 20 planks, a number I chose. Set “most planks changed at once” to 20 and see whether your answer survives.
q.label: Which is the original ship?
q.a: The one that was repaired
q.b: The one rebuilt from old planks
q.both: Both
q.none: Neither
ctl.r: Planks replaced
ctl.g: Most changed at once
ship.a: Repaired ship
ship.b: Rebuilt from old planks
tab.cap: Five criteria listed by this page. “Met” means only that this one holds. Don’t count them up.
tab.k: Criterion
tab.a: Repaired
tab.b: Rebuilt
tab.matter: Matter: over half the original planks
tab.relic: Relic: has planks Theseus used
tab.path: History: unbroken, under half changed at once
tab.form: Form: a complete ship to the same design
tab.role: Role: always had the name and the use
yes: met
no: not met
read.a: Old planks, repaired ship
read.b: Old planks, rebuilt ship
say.wait: Choose an answer above and see what it commits you to.
say.start: No plank has been replaced, so there is only one ship and no question yet.
say.part: The old planks set aside come to {r}, not enough for a whole ship, so for now <em>there is no second ship</em> to compete. Replace them all and look again.
say.a: You chose the repaired ship. Then <em>the timber does not matter</em>. Its old planks now number {k}, and with none at all it would still be the original. The ship made of the old planks, genuine as every plank is, is only a replica.
say.ajump: You chose the repaired ship. But as many as {g} planks now change at once. Is that still repair? If changing all of them at once counts, how does it differ from <em>building a new ship and giving it the old name</em>? If it does not count, how many are too many? That is the heap from chapter 6 again.
say.b: You chose the ship rebuilt from old planks. Then the one that was sailing all along stopped being the original <em>at some plank nobody can point to</em>, though no one on board noticed. And where was the original while it was a pile of timber?
say.both: You said both. If the repaired ship is the original, and the rebuilt ship is the original, then <em>they must be one and the same ship</em>. Yet one can be at sea while the other is ashore.
say.none: You said neither. Then the original ship <em>ceased to exist at some moment</em>. At the first plank, or the eleventh? If at the first, your bicycle stopped being your bicycle when you changed a tyre.
:::

Counting the criteria that are met cannot decide this for you. Once every plank has been replaced, the two about timber go to the rebuilt ship, the two about history go to the repaired one, and both ships have the right form. The list is mine, and a different list would give a different count. Which criteria matter, and how much, is exactly what people disagree about. These are the main answers philosophers give:

{.bi}
- **The thing is not its material.** The ship is *made of* the planks but is not the same thing as the planks, so planks can be swapped. *Cost:* the ship and the timber are two things in one place. If it breaks a window, which of them broke it? {#r1}
- **Say “the same what”.** The repaired one is the same **ship**, and the rebuilt one is the same **timber**. Peter Geach and others hold that there is no plain “same”. *Cost:* you must change a very basic rule, that if two things are the same, whatever is true of one is true of the other. {#r2}
- **Strictly, one new plank is enough to end it.** Roderick Chisholm separates a strict “same” from a loose one, and in daily life we use the loose one. *Cost:* strictly speaking, almost nothing lasts. {#r3}
- **Things have parts in time as well.** A ship is like a long river, and today’s ship is one stretch of it. The two ships share their early stretch. *Cost:* you have never seen a whole ship, only a short part of one. {#r4}

Hobbes himself came close to the second: it depends on the name you are using when you ask. Whether Socrates is the same **man** and whether he is the same **body** are two questions.

The body is a favourite example, and here we can be more definite. An estimate from 2021 puts the turnover at about 330 billion cells a day, some 80 grams in all. Counted by number, nearly 90% of them are blood cells. But the turnover is very uneven. A 2005 study dated cells by the carbon-14 that nuclear tests left in the air, and found that neurons in the occipital cortex are as old as the person. In 2009 the same method showed that fewer than half of the heart’s muscle cells are replaced in a lifetime. So the saying that your whole body is new every few years has no support here. (I read only the abstracts of these three papers.) The body is a more awkward case than the ship: some planks change every day, and some never do.

This chapter is about things, not about what makes you still you. That question also involves memory and consciousness, and [[what-consciousness-is#ch9|chapter 9 of the consciousness essay]] is a place to begin. The “half” in the model is my choice; make it a third and the table changes. What happens when a thing runs into its earlier self? See [[is-time-travel-possible#ch7|Is Time Travel Possible?, chapter 7]]. {.take}

## “This sentence is false”: can the liar paradox be solved? {#ch8}

::: strings
toc: “This sentence is false”
:::

If it is true, it is false, and if it is false, it is true. A sentence talking about itself is only part of the trouble: several sentences pointing at each other can go round in the same circle. {.law}

“Heap” and “the same ship” are about things in the world. The word in this chapter, “true”, is about what we say.

Someone in the group chat writes, “Don’t believe a word I say.” Should you believe that?

The shortest version is this: **this sentence is false.** Suppose it is true. Then things are as it says, so it is false. Suppose it is false. Then what it says about itself is right, so it is true. The ancient list credits the liar to Eubulides as well, and medieval logicians had a name for sentences like this: insolubles.

::: diagram dg-loop keys=dg.loop
cap: Figure 9. Start on either side and you are sent to the other. Sketch.
aria: A box at the top says this sentence is false. Arrows lead to two boxes, true and false, and two more arrows join those boxes to each other.
s: This sentence is false
t: Suppose it is true
f: Suppose it is false
r: each side leads to the other
:::

Would it help to forbid sentences from talking about themselves? Let a few people comment on one another and see. Each says one thing: that some statement is true, or that it is false. Try every combination of true and false, and count those in which everything fits.

::: lab ch8-model
model.title: People calling each other true or false
model.how: Pick a ready-made set or change it. Guess how many arrangements fit before you look. Then try to build a set in which nobody mentions themselves and still nothing fits.
pre.label: Ready-made sets
pre.liar: What I say is false
pre.self: What I say is true
pre.pair: B is right / A is wrong
pre.duel: Each calls the other false
pre.ring: Ring of three
pre.fact: One states a fact
sel.to: Whose statement it is about
sel.says: Says it is true or false
op.off: silent
op.true: is true
op.false: is false
t.selfT: “What I am saying is true.”
t.selfF: “What I am saying is false.”
t.otherT: “What {x} says is true.”
t.otherF: “What {x} says is false.”
t.factT: “1 + 1 = 2 is true.”
t.factF: “1 + 1 = 2 is false.”
t.off: (says nothing)
q.label: I guess the number that fit is:
q.zero: none
q.one: exactly one
q.more: more than one
tab.cap: Each row is one way to assign true and false
tab.fit: Does it fit?
T: T
F: F
fit: yes
unfit: no
read.count: Arrangements that fit
read.tried: Arrangements tried
say.wait: Make a guess, then look at the last column of the table.
say.zero: <em>Nothing fits.</em> However you assign true and false, someone’s statement disagrees with its own label. To get out you must change the rules: allow neither true nor false, allow both, or forbid this kind of talk.
say.one: <em>Exactly one fits.</em> The statements lead in the end to a plain fact that has nothing to do with who said what, and that settles the rest.
say.more: <em>Several fit: {n} in all.</em> There is no contradiction, but nothing can tell you which is right either. At least some of the statements only hold each other up, and never touch the ground.
:::

In the set where A says B is right and B says A is wrong, nobody mentions themselves, and still nothing fits. After a few tries a pattern shows. Follow who is talking about whom. If you go round in a circle, count how many times “false” is said on it. An odd number, and nothing fits. An even number, and there are two ways to fit, with nothing to choose between them. If the trail ends at a plain fact, there is no trouble.

The main solutions, and what they cost:

{.bi}
- **Forbid it.** Tarski proved that a formal language which keeps to ordinary logic, and is rich enough, cannot define its own “true”. To talk about its truth you need a language one level up. *Cost:* everyday English has only one level, and we use it all the time to talk about what is said in it. {#r1}
- **Neither true nor false.** Let such sentences have no value. Kripke worked out a way to do it in 1975: the language can talk about its own truth, but some of its sentences never become true or false. The rule that every sentence is one or the other has to go. *Cost:* rephrase it as “this sentence is **not true**” and the paradox is back. This is known as revenge. {#r2}
- **Both true and false.** Priest holds that some contradictions are simply true. *Cost:* in ordinary logic anything follows from a contradiction, so that rule has to go, and you must explain what “just true” means. {#r3}

None of these is generally accepted as the answer.

Talking about yourself is not always harmful. “This sentence has five words” is fine: count them, and it is true. The same circular trick can even prove important things. Turing had an imaginary program read its own code and do the opposite of what was predicted for it, and so proved that [[what-computers-cannot-compute#ch6|no program can tell, for every program, whether it will stop]]. There is no paradox there, because there is something to give up: the imagined predictor does not exist.

The model has only two values, and each person says one thing about one statement. More elaborate cases cause trouble too. Imagine an endless list of sentences, each saying that none of the later ones is true. There seems to be no circle, yet it leads to a contradiction. Whether a circle is hidden in it is still argued over. The grandfather paradox is a contradiction that runs in a circle too; see [[is-time-travel-possible#ch6|Is Time Travel Possible?, chapter 6]]. {.take}

## What does it cost to solve a paradox? {#ch9}

::: strings
toc: What a solution costs
:::

No solution is free. Each asks you to give up something that seemed right. A good one says what is being given up, why it seemed right, and whether anything else falls down without it. {.law}

All five paradoxes are now in pieces. Side by side, it is easier to see what each solution costs.

You are moving house and the sofa will not go through the door. You can take off the door, saw up the sofa, or do without a sofa. Any of these will work. What you cannot say is that nothing has to change.

::: diagram dg-price keys=dg.price
cap: Figure 10. Five paradoxes and a claim often given up for each. There is wide agreement about the first and none about the last three.
aria: Five boxes from top to bottom: the race, the arrow, the heap, the ship and the liar. Under each is a claim that is often given up.
z: The race
z2: “infinitely many steps take for ever”
a: The arrow
a2: “no distance now means at rest now”
h: The heap
h2: “one grain never makes a difference”
s: The ship
s2: “the same” has only one meaning
l: The liar
l2: “every sentence is true or false”, or more
:::

How do you compare two solutions? Not by which sounds nicer. Four questions help:

- **Is the claim it drops needed elsewhere?** Losing “infinitely many steps take for ever” costs almost nothing, since we never had a reason to believe it. Losing “every sentence is true or false” means going back over a great deal of ordinary reasoning. {#c1}
- **Does it explain why we were taken in?** “One grain makes no difference” is almost always right, so we never think to doubt it. {#c2}
- **Does the paradox come back when reworded?** That is the liar’s revenge. {#c3}
- **Is it useful for anything else?** Limits were not invented for Zeno. They hold up the whole of calculus, which is a good reason to trust that solution. {#c4}

Seen this way, the five are in very different states. For Achilles, *when* has an agreed answer, and what remains is how to understand “finished” and “instant”. For the heap, the ship and the liar there is no agreement even on which claim to drop. [[what-consciousness-is#ch9|The positions on consciousness]] are in the same situation: every one has its price.

No agreement does not mean anything goes. Some answers have been ruled out. “Achilles never really catches it” will not do. Nor will “just ban sentences about themselves”, since the two speakers in chapter 8 were not talking about themselves.

Talking about prices is itself a point of view. Some philosophers think a good solution should make the paradox vanish, by showing that the troublesome sentence never meant anything, and then there would be no price to pay. {.take}

## What is still unsolved? (December 2026) {#ch10}

::: strings
toc: What is still open
:::

The calculation Zeno’s race needs is done. Whether real space and time can be divided without end has no answer from experiment. On the other three paradoxes, even the experts are divided. {.law}

This chapter describes what could be found in December 2026.

### Fairly well established {#h.sure .sub3}

- **Describing motion with real numbers is accurate and consistent.** That does not prove that space itself is continuous. A model working well is one thing, and the world being exactly like it is another. {#s1}
- **The ship really does divide ordinary people.** An international team put a story about a rowing boat to 2,722 people, in 25 samples from 22 places around the world. All its planks are replaced, and the old ones are made into another boat. Of the 2,426 who passed the comprehension check, 64% chose the repaired boat. Places differed a lot. In the Italian sample it was 82%. In an Indigenous sample from Colombia it went the other way, with 71% choosing the old planks. In five samples the result could not be told apart from a coin toss. People on both sides were very sure. (I read a preprint of the 2020 chapter.) This shows how people think, not which answer is right. {#s2}

### Still open {#h.open .sub3}

- **Is there a smallest length or time?** Some ideas about quantum gravity say there is. If space really is made of pieces that cannot be divided, Zeno’s second claim, that there are infinitely many catch-ups, would be wrong. One family of ideas predicts that light of different energies travels at very slightly different speeds in empty space. In 2024 the LHAASO observatory in China tested this on an extremely bright gamma-ray burst and saw no difference. If the difference grows in proportion to the energy, the scale at which it sets in must be at least ten times the Planck energy. If it grows with the square of the energy the limit is far weaker, about six hundred-millionths of the Planck energy. This rules out some proposals. It does not prove that space is continuous, because other proposals predict no such difference. (I read the abstract.) {#o1}
- **What is vagueness?** The 2020 survey of philosophers invited 7,685 people, and 1,785 replied, each answering only some of the questions. On vagueness (1,431 usable answers), 52% leaned towards its being a matter of what words mean, 24% towards our not knowing where the lines are, and 21% towards the world itself being vague. More than one answer was allowed, so these need not add up to 100%. The first group includes both the “many lines” and the “degrees” of chapter 6, so the figure is not a vote for either. {#o2}
- **Are there true contradictions?** In the same survey, this question had 925 usable answers: 71% leaned towards saying they are impossible, and 12% towards saying some are actual. {#o3}

Votes are not evidence, and a majority can be wrong. The figures are useful for something else. If someone says a paradox “was solved long ago”, or that “nobody knows anything about it”, you can ask which question they mean.

I read most of these studies only as abstracts or preprints, as noted above. The philosophers surveyed mostly work where people publish in English, and do not speak for the whole world. The physics moves fastest, and there may be tighter limits in a few years. {.take}

## How do you find the flaw in a paradox? {#ch11}

::: strings
toc: Four things to check
:::

Do not pick a side yet. Write the argument out sentence by sentence and check four things: infinity, a boundary, “the same”, and a circle. {.law}

The next time someone says “you agreed to every step, so you must accept the conclusion”, try this:

{.qs}
- **Write down each step.** Was one of them never said aloud? Zeno did not say “infinitely many need an infinite time”. You see it only when you write it out. {#q1}
- **Does something “go on like this”?** Check whether each step is the same size. Steps that shrink may come to an end; steps of equal size do not. {#q2}
- **Is there a word with a blurred boundary?** Heap, late, old, safe. If one step makes no difference, a hundred still might. {#q3}
- **Does it say “the same”?** Ask: the same what? The same material, the same form, or one history? {#q4}
- **Does something talk about itself, or go round in a circle?** Follow who is talking about whom, and see whether you end at a fact. {#q5}
- **Which claim will you drop?** Say it, and explain why it usually looks right. {#q6}
- **What else must change if it goes?** That is the price. You have an answer once you are willing to pay it. {#q7}

Back to the friend from the beginning: “One minute late isn’t late, so three hours isn’t either.” The trouble is a word with a blurred boundary. You do not have to find the exact second at which lateness begins. You can say: an appointment needs a line, so let’s make it ten minutes. {#p.ex}

Paradoxes are more than tricks for catching people out. They tell you that some things you have always believed cannot all be true. Zeno’s claims made people work hard to find out what infinity is and what speed is. The claims behind the heap and the ship are still waiting. {#p.sum .sum}

I drew these four checks from the five paradoxes here, and they do not cover every paradox. Some turn on probability and some on sets, and they need other tools. {.take}

::: footer
**Sources.** Zeno: Aristotle, *Physics* VI.9, translated by R. P. Hardie and R. K. Gaye (1930; <a href="http://classics.mit.edu/Aristotle/physics.6.vi.html" rel="noopener">MIT Classics</a>). For Simplicius, the Diogenes story and the assessment of the solutions: Stanford Encyclopedia of Philosophy (SEP), “<a href="https://plato.stanford.edu/entries/paradox-zeno/" rel="noopener">Zeno’s Paradoxes</a>” (N. Huggett, revised 2024), and the <a href="https://iep.utm.edu/zenos-paradoxes/" rel="noopener">Internet Encyclopedia of Philosophy</a>. Super-tasks: SEP, “<a href="https://plato.stanford.edu/entries/spacetime-supertasks/" rel="noopener">Supertasks</a>” (J. Manchak and B. Roberts, 2022). I did not read the papers by Black, Thomson, Benacerraf, or Earman and Norton directly; they are reported from these two encyclopedias. Motion at an instant, and Priest: SEP, “<a href="https://plato.stanford.edu/entries/change/" rel="noopener">Change and Inconsistency</a>” (C. Mortensen, 2020).

**Chinese texts.** *Zhuangzi*, “Tianxia”, and *Mozi*, Canons and Explanations, from <a href="https://zh.wikisource.org/" rel="noopener">Chinese Wikisource</a>; Sima Biao’s notes from Lu Deming’s *Jingdian Shiwen*, juan 28; Cheng Xuanying from the <a href="https://zh.wikisource.org/wiki/%E5%8D%97%E8%8F%AF%E7%9C%9F%E7%B6%93%E8%A8%BB%E7%96%8F/%E5%8D%B7%E4%B8%89%E5%8D%81%E4%BA%94" rel="noopener">*Nanhua zhenjing zhushu*</a>, juan 35; Hong Mai as quoted in the *Yongle Dadian*, juan 11076. The translations are mine. Chris Fraser’s readings: SEP, “<a href="https://plato.stanford.edu/entries/school-names/paradoxes.html" rel="noopener">School of Names: Miscellaneous Paradoxes</a>” (2024). Kong Guoping’s history of Chinese mathematical thought (2015) was read only in the excerpt on Nanjing University’s website.

**Heap, ship, liar.** Diogenes Laertius, Book II, translated by C. D. Yonge; SEP, “<a href="https://plato.stanford.edu/entries/sorites-paradox/" rel="noopener">Sorites Paradox</a>” (D. Raffman and D. Hyde, 2025), “Fuzzy Logic”, “<a href="https://plato.stanford.edu/entries/identity-time/" rel="noopener">Identity Over Time</a>” (2026), “Material Constitution” and “<a href="https://plato.stanford.edu/entries/liar-paradox/" rel="noopener">Liar Paradox</a>” (2026); Plutarch, *Life of Theseus* 23, Dryden–Clough translation; Hobbes, *De Corpore* II.11.7, in Molesworth’s *English Works*, vol. 1. The philosophers’ own papers were not read directly and are reported from these entries.

**Figures.** R. Sender and R. Milo (*Nature Medicine*, 2021), K. Spalding et al. (*Cell*, 2005) and O. Bergmann et al. (*Science*, 2009), abstracts only; D. Rose et al., “The Ship of Theseus Puzzle” (2020), preprint; D. Bourget and D. Chalmers on the 2020 PhilPapers survey (2023); LHAASO Collaboration, arXiv 2402.06009 (2024), abstract only. The full list with links is in BRIEF.md in the page’s source directory.

**Models.** Chapter 2: the geometric series in closed form, with its remainder. Chapter 4: free fall with a fixed coefficient of restitution. Chapter 5: four formulas and one-sided average speeds. Chapter 6: a set of acceptable lines, and Łukasiewicz’s conditional. Chapter 7: counting planks. Chapter 8: every assignment of true and false, tried in turn. The tests recompute each kind of result by a different method.

Written by Claude Code (claude-opus-5-6), checked against the sources above while writing. No human expert has reviewed it.
:::
