---
lang: en
title: What Is the Raven Paradox? Meaning, Example and Solutions · A Hands-On Long Read
desc: The raven paradox in plain words: why a green apple seems to support “all ravens are black”, what Hempel, Good and Quine answered, and what is still disputed.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
kind.black: black raven
kind.white: white raven
kind.apple: green apple
kind.cat: black cat
u.x: ×{v}
u.pct: {v}%
u.mil: 1 million
u.bil: 1 billion
:::

# What Is the Raven Paradox? Meaning, Example and Solutions {#hero}

::: strings
kicker: Philosophy & Reasoning · Reasoning · A hands-on long read
:::

Can you study the colour of ravens<br>by sitting in the kitchen and counting apples? {.sub}

**The raven paradox goes like this.** “All ravens are black” says the same thing as “everything that isn’t black isn’t a raven”. Seeing a black raven seems to support the first sentence. In the same way, seeing a green apple, which is not black and not a raven, supports the second. So it supports the first as well. **Can a green apple really be evidence about ravens?** Nobody disputes that the two sentences forbid the same one thing: a raven that isn’t black. What is disputed is whether the apple counts. Carl Hempel, who posed the puzzle, said it does, and that the oddness is an illusion. Many who work with probabilities say it does, but only by a sliver. W. V. Quine said it doesn’t. I. J. Good said that even a black raven need not count. How much a find is worth depends on **how it was found**, and that part you can work out below for yourself. {.lead}

This page **does not declare a winner**, because philosophers haven’t agreed on one. It puts each answer the way its holders would, and works out the sums. You need no logic: every step is drawn with things you can see. There are five small labs. The numbers in them are made up for this page and are not counts of real ravens. {.note}

## What is the raven paradox? {#ch1}

::: strings
toc: What is the raven paradox?
:::

“All ravens are black” forbids just one kind of thing: a raven that isn’t black. “Everything that isn’t black isn’t a raven” forbids exactly the same thing, no more and no less. {.law}

Sort everything in the world into four rooms. First ask: is it a raven? Then ask: is it black? Black ravens go in one room, white ravens in another, black cats in the third and green apples in the fourth. Everything there is fits in one of the rooms, and only in one.

::: diagram dg-rooms keys=dg.rooms
cap: Fig. 1. The four rooms. “All ravens are black” means that the room at the top right must be empty. It says nothing about the other three.
aria: Four rooms in two rows and two columns. The upper row is for ravens, the lower row for everything else. The left column is for black things, the right column for things that are not black. Top left, a black raven. Top right, a white raven with a red cross. Bottom left, a black cat. Bottom right, a green apple.
c1: black
c2: not black
r1: ravens
r2: others
no: must be empty
:::

Now the second sentence: “Everything that isn’t black isn’t a raven.” To check it, go to the right-hand column, where all the things that aren’t black are, and look at them one by one. Is this a raven? If it turns out to be an apple, fine. If it turns out to be a raven, the sentence is wrong. The room that would make it wrong is the same one as before: top right, the raven that isn’t black.

::: diagram dg-two keys=dg.two
cap: Fig. 2. Two ways to check. You can fetch all the ravens and look at their colour, or fetch everything that isn’t black and see whether it is a raven. The routes differ. The culprit they can catch is the same.
aria: Two small copies of the four rooms. In the left one the upper row is ringed, with the words: fetch the ravens, look at the colour. In the right one the right-hand column is ringed, with the words: fetch what isn’t black, look for a raven. Both rings include the crossed room at the top right.
a1: Fetch the ravens:
a2: are they black?
b1: Fetch what isn’t black:
b2: is it a raven?
:::

You can also walk through it. Suppose that all ravens are black, and pick up anything that isn’t black. Could it be a raven? No, because then it would be black. So everything that isn’t black isn’t a raven. Now the other way round. Suppose that everything that isn’t black isn’t a raven, and pick up any raven. Could it be white? No, because then something that isn’t black would be a raven. So all ravens are black. Fill the other three rooms however you like, and neither sentence minds. Put a single thing in the top right room, and both are false at once.

If that feels slippery, try another pair. “Everyone on the bus has a ticket.” “Anyone without a ticket is not on the bus.” Who would make the first one false? A person on the bus without a ticket. And the second? The same person. The two sentences are true in the same situations and false in the same situations. That is what **equivalent** means. Turning “if A, then B” into “if not B, then not A” always gives an equivalent sentence. (Be careful, though. “All black things are ravens” is not equivalent. The black cat would object. For which swaps work and which don’t, see [[how-arguments-work#ch3]].)

So far, nothing strange. The strangeness comes with the next step. We usually feel that a black raven gives “all ravens are black” a little more support. It is an **instance** of the rule. But then a green apple is an instance of “everything that isn’t black isn’t a raven”, and should give **that** sentence a little more support. And that sentence says the same thing as “all ravens are black”.

So a green apple gives “all ravens are black” a little more support. In that case you could study birds by looking at your furniture, without ever getting wet. Nelson Goodman made that joke in 1955. The prospect was so attractive, he said, that there had to be a catch. {.take}

## Which step is wrong? {#ch2}

::: strings
toc: Which step is wrong?
:::

It takes only three steps to reach the green apple, and each looks reasonable by itself. Anyone who rejects the conclusion has to say which step they give up. {.law}

When a bill comes to the wrong total, we don’t just say “that can’t be right”. We go through it line by line. A paradox deserves the same.

::: diagram dg-steps keys=dg.steps
cap: Fig. 3. From three premises to the conclusion. If the conclusion is wrong, the fault lies in one of the three boxes. Otherwise it lies in our feeling.
aria: Three boxes lead to a fourth. One, instances support. Two, equivalent sentences share their evidence. Three, the two sentences are equivalent. Conclusion: a green apple supports “all ravens are black”.
a: 1. Instances support
a2: an A that is B supports “all A are B”
b: 2. Rewording changes nothing
b2: support one, and you support its twin
c: 3. The two sentences are twins
c2: both forbid just a non-black raven
d: A green apple supports the rule
:::

{.pc}
- **Step 1: instances support.** This is often called **Nicod’s condition**, after the French philosopher Jean Nicod. In a book of 1924 (some lists say 1923) he wrote that a fact is favourable to the law “A entails B” if it consists of the presence of B in a case of A, and unfavourable if it consists of the absence of B in a case of A. {#s1}
- **Step 2: rewording changes nothing.** Hempel called this the **equivalence condition**. Whatever supports a sentence also supports any sentence equivalent to it. Otherwise the answer to “is there enough evidence?” would depend on which wording you happened to use, which seems absurd. {#s2}
- **Step 3: the two sentences are equivalent.** That is what the last chapter drew. {#s3}

One detail is often skipped. Nicod went on to suggest, as a hypothesis, that no other kind of fact can act **directly** on the law. On that view, a green apple has no direct bearing on “all ravens are black”, yet it is favourable to “everything that isn’t black isn’t a raven”. This is what Hempel seized on in 1945, having pointed to it in an article of 1937. If the evidence changes when the same thought is put in other words, there must be something wrong with the test. He kept “instances support”, dropped “nothing else counts”, and added step 2. That let the green apple in.

The paradox usually carries Hempel’s name, but he did not work alone. According to the philosopher Peter Vranas, the first to set it out clearly in print was the Polish logician Janina Hosiasson-Lindenbaum, in 1940. She said that she had the puzzle from Hempel. Her example had no ravens in it: it was “every man is mortal”, and a chair that is neither mortal nor a man. Hempel used ravens in his long article in *Mind* in 1945, along with a red pencil and a green leaf. The green apple and the white shoe came in later.

::: diagram dg-who keys=dg.who
cap: Fig. 4. How some well-known answers treat the three steps. Each line is a very short summary. The details are in the chapters that follow.
aria: A table with five rows. Hempel, 1945: keep all three steps, and the conclusion. Hosiasson-Lindenbaum, 1940: the apple may count, but far less. Good, 1967: step 1 does not always hold. Quine, 1970: step 1 holds only for proper kinds. Karmon, 2026: “only a little” does not save the conclusion.
a: Hempel, 1945
a2: keep all steps, and the conclusion
b: Hosiasson-Lindenbaum, 1940
b2: the apple may count, but far less
c: Good, 1967
c2: step 1 does not always hold
d: Quine, 1970
d2: step 1 holds only for proper kinds
e: Karmon, 2026
e2: “only a little” does not save it
:::

Hardly anybody touches step 3, though it has been questioned. If the sentence is meant as a law of nature, and not merely as “it so happens that they all are”, is the reworded sentence still quite the same? This page only mentions that route. {.take}

## Why did Hempel say it isn’t a paradox at all? {#ch3}

::: strings
toc: Hempel’s own answer
:::

He said that the apple seems not to count mainly because we already know that it’s an apple. Take that knowledge away, and it counts. {.law}

Hempel named two sources of the odd feeling. The first is that we take the sentence to be about ravens only. In fact it says something about every single thing there is: either it isn’t a raven, or it is black. The second is what we know beforehand, and it deserves a closer look.

Somebody feels a coin in their pocket and says: “I predict that it is round.” Out it comes, and it is round. You aren’t impressed. Coins are round, so this “test” could never have failed.

Hempel’s own example comes from chemistry: “All sodium salts burn yellow.” Somebody holds a piece of **ice** in a colourless flame. The flame doesn’t turn yellow, and they announce more support for the rule. That sounds silly. We knew beforehand that ice contains no sodium salt, so whatever colour the flame had turned, the rule was safe.

Now take the facts in another order. On the table is a piece of **something**. You hold it in the flame, and the flame doesn’t turn yellow. The rule now says: then it contains no sodium salt. You have it analysed, and it doesn’t. This time the rule took a risk and came through. Anybody would call that support.

::: diagram dg-ice keys=dg.ice
cap: Fig. 5. The same piece of stuff and the same two facts, learned in a different order. The test on the left could not have failed. The one on the right could.
aria: Two columns of three boxes. Left: this is ice; the flame isn’t yellow; the rule can’t fail. Right: what is this; the flame isn’t yellow; the analysis finds no sodium salt, though the rule could have failed.
h1: Known before
h2: Learned after
a1: This is ice
a2: flame: not yellow
a3: it can’t fail
b1: What is this?
b2: flame: not yellow
b3: lab: no sodium salt
b4: it could have failed
:::

The facts at the end are the same in both cases: not yellow, and not a sodium salt. The difference lies only in **what was known before**. It is the same with the green apple, says Hempel. You see at once that it’s an apple, so looking at its colour teaches you nothing. But suppose you are told only this: “there is a thing that isn’t black, and it isn’t a raven”, and nothing else at all. Then it does count. The impression of a paradox, in his words, “is a psychological illusion”. Goodman saw it in much the same way, and Hempel thanked him for the idea.

Goodman went one step further. If you really know nothing else, that thing supports “no ravens are black” equally well, and even “there are no ravens”. So much for studying birds indoors.

This answer later met a sharp criticism. In 2010 Branden Fitelson and James Hawthorne pointed out that, by the rules **Hempel himself wrote down**, whatever counts as support still counts after you add more knowledge. So “it doesn’t count if you know beforehand that it’s ice” is just what his rules cannot say. In their judgement, his intuition was sound, but his theory lacked the means to express it.

The intuition is that the same fact can weigh differently, depending on how you came to know it. To say that precisely, we need a way to weigh. {.take}

## How much is a black raven worth, and how much a green apple? {#ch4}

::: strings
toc: How much is one find worth?
:::

To see what a find is worth, ask how many times more likely it was if the rule is true than if the rule is false. If it was equally likely either way, it told you nothing. {.law}

The doorbell rings, and you guess that it’s the courier. If the courier always rings twice and other people hardly ever do, two rings tell you a lot. If everybody rings twice, they tell you nothing.

In numbers, this is a single factor: the chance of seeing the thing if the rule is true, divided by the chance if the rule is false. Above 1 it supports the rule. Below 1 it counts against it. Exactly 1 means no news. It is called the **likelihood ratio**, and [[bayes-updating#step2]] shows how to use it. People who think about evidence in this way are called Bayesians.

To work it out, we must say what the world is like if the rule is false. This page uses a small world with 100 ravens and a million other things that aren’t black. If the rule is false, let us say that 10 of the 100 ravens aren’t black.

::: diagram dg-sizes keys=dg.sizes
cap: Fig. 6. The numbers of this page, drawn with areas to scale. The large square is a million things that aren’t black. The small gold dot in the corner is the 100 ravens. In the real world the difference is far greater.
aria: A large square. In its corner is a tiny gold square whose side is one hundredth of the large one, pointed out by a line.
a: 100 ravens
b: 1,000,000 things that aren’t black
:::

{.pc}
- **You go looking for a raven, find one, and it is black.** If the rule is true, it was bound to be black: 100%. If it is false, 90%. The factor is 100 ÷ 90 ≈ **{=ch4.raven}**. {#a1}
- **You go looking for something that isn’t black, find it, and it is no raven.** If the rule is true, that was bound to happen: 100%. If it is false, 10 ravens are hidden in the pile, and the chance is 1,000,000 ÷ 1,000,010. The factor is about **{=ch4.apple}**. {#a2}

The second number is above 1. So if you search in this way, a green apple does count. But it takes about **{=ch4.per}** of them to match one black raven. Why so many? Because there are so many things that aren’t black. Pick one, and it will almost surely be no raven, whether the rule is true or not. What you expected anyway can’t tell you much.

This is the answer of many Bayesians, and an early version is already in Hosiasson-Lindenbaum’s article: **the apple counts, but so little that we mistake it for nothing.**

::: lab ch4-model
model.title: Lab 1. How many must you check?
model.how: You start at fifty-fifty. The bottom axis is the number of things checked, ten times more at each mark. The gold line is for checking ravens one by one, the green line for checking things that aren’t black. Every check agrees with the rule. First raise the number of ravens, then lower the number of other things, and see the two lines change places.
ctl.r: Ravens in all
ctl.n: Other things that aren’t black
ctl.f: Non-black ravens, if the rule is false
ctl.s: How sure you want to be
cv.x: number checked
cv.y: confidence in the rule
cv.raven: checking ravens
cv.apple: checking things that aren’t black
cv.aria: A line chart. The number checked runs along the bottom, ten times more at each mark. Confidence in the rule runs up the side, from 50 to 100 per cent. The gold line is for ravens, the green line for things that are not black, and a dashed line marks the target.
read.raven: One black raven
read.apple: One non-black non-raven
read.nr: Ravens to check
read.na: Non-black things to check
say.raven: In this world, one black raven is worth <em>{x}</em> things that are neither black nor ravens.
say.apple: In this world, checking the things that aren’t black is <em>the quicker way</em>. One thing that is neither black nor a raven is worth {x} black ravens.
say.same: Here the two ways are <em>exactly equal</em>.
:::

With the starting numbers, {=ch4.nr} ravens are enough for 99% confidence. Of the things that aren’t black, you would need {=ch4.na}. But raise the ravens to 100,000 and lower the other things to 100, and it turns round. So logic does not make the apple weigh so little. Our world does, because it happens to have few ravens and a great many things that aren’t black.

One thing holds whatever numbers you choose. If you draw at random from the ravens, or from the things that aren’t black, a find that fits the rule can never count against it. If the rule is true, such a find was certain, and nothing is more likely than certain. How far above 1 the factor lies is what depends on the numbers.

In the lab, everything you check goes back before the next draw, so the number of ravens to check can be larger than the number there are. If you didn’t put them back, looking at all 100 ravens would settle the matter for good. The rule also has a single rival here (exactly so many aren’t black), and the fifty-fifty start is my choice. Change these and the numbers change. {.take}

## The same apple from somewhere else: does it still count? {#ch5}

::: strings
toc: Where did the apple come from?
:::

What a find can tell you depends on how you looked. If the search could never have turned up a counterexample, then not meeting one tells you nothing. {.law}

A friend shows you their phone: “Look how well-behaved the dogs on our street are.” Ten dogs, all calm. If your friend photographed every dog they met, that says something. If they picked out the calm ones first, it says nothing. The ten pictures are the same.

So it is with the green apple. In the last chapter it came **from the things that aren’t black**. A white raven might have been hiding in that pile, so not meeting one was news. If the apple comes from the fruit bowl, things are different. Whatever colour ravens are, there won’t be one in the bowl, and the fruit will be the same.

::: lab ch5-model
model.title: Lab 2. Where did it come from?
model.how: Each room shows the factor you get if the search turns up that kind of thing. Change the way of searching and keep an eye on the green apple. Then choose “Pick from everything” and try the switch below it.
how.label: How was it found?
how.ravens: Looked for ravens
how.nonblack: Looked for non-black things
how.nonravens: Took it from the fruit bowl
how.all: Pick from everything
keep.label: If the rule is false, then apart from the ravens’ colour
keep.paint: all else is the same
keep.total: as many non-black things
size.label: The world: ravens / other non-black things / other black things
size.big: 100 / 1,000,000 / 100,000
size.small: 10 / 40 / 20
ctl.f: Non-black ravens, if the rule is false
cv.for: supports
cv.none: no news
cv.against: counts against
cv.out: refutes
cv.aria: The four rooms. Each shows the factor for finding that kind of thing, and whether it supports the rule, counts against it, refutes it or is no news. Kinds that this search cannot find are marked: can’t turn up.
read.apple: Green apple
read.raven: Black raven
read.cat: Black cat
never: can’t turn up
say.ravens: You are looking for ravens, so an apple <em>can’t turn up</em>. Every black raven is a test that might have failed.
say.nonblack: A white raven could have been in that pile. You didn’t meet it, so the apple <em>supports the rule a little</em>.
say.nonravens: There are no ravens in a fruit bowl, so this search <em>could not have found a counterexample</em>. And the bowl holds the same fruit in both worlds, so the apple’s factor is exactly 1: no news.
say.paint: The two worlds differ only in the colour of the ravens. Picking an apple is equally likely in both, so its factor is <em>exactly 1</em>. The black raven still supports the rule.
say.total: The number of non-black things is the same in both worlds. So if the ravens are all black, a few other things must be non-black instead. The apple now <em>supports the rule a little</em>, and the black cat <em>counts a little against it</em>.
:::

The last way of searching is the most interesting. You pick one thing out of **everything there is**, and it’s a green apple. Does it count? That depends on how you picture the world in which the rule is false.

{.pc}
- **Only the ravens have a different colour, and all else is the same.** Then there are equally many green apples in both worlds, and the factor is exactly 1. The apple has said nothing. {#k1}
- **The number of things that aren’t black is the same.** Then in the world where every raven is black, something else must make up for the few that are missing. There are slightly more green apples, and the factor is slightly above 1. The price is that there are slightly fewer black cats. Seeing a black cat becomes evidence **against** all ravens being black. {#k2}

If you draw only from the ravens, or only from the things that aren’t black, you needn’t choose. Whatever colour everything else has, the point of the last chapter holds: a find that fits can’t count against the rule. It is when you draw from everything that your picture of the other world decides.

The usual Bayesian solution makes the second assumption. Peter Vranas pointed out in 2004 that hardly anyone had ever defended it, and that without something very like it, “the apple counts a tiny bit” does not follow. Nobody has made a mistake in the sums. These are two ways to picture the world, and looking at the apple won’t tell you which to use.

This isn’t the only place where the answer depends on how the news reached you. In the Monty Hall problem it matters whether the host knows where the car is: see [[why-probability-fools-us#ch2]]. The puzzle of the three boxes is a relative: see [[why-probability-fools-us#ch4|Bertrand’s box paradox]]. For how we are misled when we see only “the ones that came back”, see [[numbers-lie#c3|survivorship bias]].

The fruit bowl in the lab rests on a premise: what is in the bowl has nothing to do with the colour of ravens. That seems sensible to me, but it is an assumption, not a result. Nor is a search worthless just because it can’t meet a counterexample. Suppose you draw only from **black** things and get a raven. If all else is the same, there are more black ravens when the rule is true, so this find supports it, by about as much as in Lab 1. The question that always works is the one from chapter 4: how likely was this find in each world? For much the same question put to claims you hear every day, see [[when-is-a-true-belief-knowledge#ch11|When Is a True Belief Knowledge?, chapter 11]]. {.take}

## Can a black raven count against “all ravens are black”? {#ch6}

::: strings
toc: Can a black raven count against?
:::

Yes. If having many ravens goes together with having a white one among them, then meeting a black raven can make the rule less likely. {.law}

You want to know whether all the restaurants in a town are clean. You’ve heard that it is one of two places. Either it’s a tiny town with a handful of restaurants, all clean, or it’s a food capital with hundreds of them, one of which is dirty. You step off the train and at once come across a clean restaurant. It is an instance of “all of them are clean”. But bumping into a restaurant straight away suggests that you are in the food capital.

In 1967 the statistician I. J. Good turned this into an exact example, on a single page. He called it “The White Shoe is a Red Herring”. He wrote about crows. Later writers mostly tell it with ravens, and I will do the same.

::: diagram dg-good keys=dg.good
cap: Fig. 7. Good’s two worlds. The bars show the number of black ravens, to scale. Each world also has a million other birds, which are not drawn.
aria: World one has 100 black ravens and no others, shown as a short bar. World two has 1,000 black ravens and 1 white one, shown as a bar ten times as long.
a: World one: all ravens are black
a2: 100 black ravens, no white ones
b: World two: not all are black
b2: 1,000 black ravens, 1 white one
c: and 1,000,000 other birds in each
:::

Suppose you know that you’re in one of the two worlds. You catch one bird at random out of **all the birds**, and it’s a black raven. That is an instance of “all ravens are black”. But it was about {=ch6.ten} times as likely to happen in the second world as in the first. So it is strong evidence that you’re in the **second** world, where the rule is false.

::: lab ch6-model
model.title: Lab 3. Good’s two worlds
model.how: The bird you catch is always a black raven. Change the number of black ravens in the second world and see which way the bottom bar points. Then switch to “ravens only”. Can you still make it point left?
ctl.b: Black ravens in world two
ctl.w: White ravens in world two
how.label: Catch from
how.all: all the birds
how.crows: ravens only
cv.crow: the bird is a raven
cv.black: this raven is black
cv.sum: both together
cv.left: against the rule
cv.right: for the rule
cv.aria: Three bars start from a centre line. To the left means against the rule, to the right means for it, and each mark is a factor of ten. The first bar is for the news that the bird is a raven, the second for the news that this raven is black, the third for both together.
read.all: Factor for the rule
read.crow: From being a raven
read.black: From being black
read.inv: Seen from world two
say.against: This black raven <em>counts against</em> “all ravens are black”. Its colour is good news. But catching a raven at the first try suggests that there are many, and the world with many has white ones among them.
say.for: This black raven <em>supports</em> “all ravens are black”.
say.crows: When you catch only ravens, how many there are no longer shows. Only the colour is left, and black <em>always supports</em> the rule.
:::

Good split one black raven into two pieces of news: “it’s a raven” and “it’s black”. The second is always good for the rule. The first can be bad for it, and can be much the larger. So “instances support” is not a law you can always rely on.

Hempel replied in the same year that this was not what he had meant. Good had smuggled in a lot of prior knowledge, and Hempel’s question was about knowing nothing beforehand. A year later Good answered with an infinitely clever newborn baby that has never seen anything. Fitelson and Hawthorne, for two, were not convinced. (I have this exchange from their paper and did not read the originals.) In 2004 Patrick Maher gave a worked calculation in which an instance counts against a rule even with no background knowledge at all. The illustration is easy to remember. “All unicorns are white” is almost certainly true as things stand, because there are no unicorns. If you met a white unicorn one day, unicorns would exist, and might come in other colours too. The sentence would be less safe than before.

The lab compares just two worlds, written down in advance. That is what makes the sums exact. In real life, nobody hands you two such lists. {.take}

## When is it smarter to check the things that aren’t black? {#ch7}

::: strings
toc: When to check the other side
:::

Check whichever side is smaller and easier to check. Both can catch the same culprit. {.law}

A school takes 400 children on a trip. Everyone who goes must have handed in a form. To find out whether anybody slipped through, you could ask all 400 at the meeting point: “Where’s your form?” Or you could start from the other end. Only 19 names on the list have no form, so ring them up and ask: “Did you go?” Everybody would choose the second way. It is exactly “checking the things that aren’t black”, and there’s nothing odd about it.

Hosiasson-Lindenbaum saw this in 1940. She took another sentence: “No substance that won’t dissolve in water is table salt.” To support it, should you go through all the insoluble substances in the world? No, you take a few pinches of salt and see whether they dissolve. They do, and the sentence becomes more believable. Nobody finds that paradoxical. So what decides which kind of instance is more useful is not how the sentence is worded. It’s how many things there are on each side.

::: lab ch7-model
model.title: Lab 4. With this much to spend, which side do you check?
model.how: Suppose the rule really is false. Which kind of checking is more likely to catch a culprit? Start with the ravens and keep raising the cost of checking one. Then switch to the school trip.
case.label: What to check
case.ravens: All ravens are black
case.trip: Everyone who went handed in a form
ctl.c: Cost of one check on the side the rule names
ctl.b: You can spend
cv.x: spent (one check on the other side = 1)
cv.y: chance of catching a culprit
cv.ravens1: check ravens
cv.ravens2: check non-black things
cv.trip1: ask those who went
cv.trip2: ask those with no form
cv.aria: A line chart. Spending runs along the bottom, ten times more at each mark. The chance of catching at least one culprit runs up the side. The gold line is for the side the rule names, the green line for the other side, and a vertical line marks what you can spend.
read.first: The side the rule names
read.second: The other side
read.even: They break even if one check costs
n: {p} ({n} checks)
even: {v}× as much
under: less than 1× as much
say.first: For the same money, you are more likely to catch one on <em>the side the rule names</em>.
say.second: For the same money, you are more likely to catch one on <em>the other side</em>.
say.same: The two sides are <em>equal</em>.
:::

On the school trip the other side has only 19 people, and 4 of them broke the rule. Of the 400 who went, the culprits are the same 4. With the ravens, checking a raven would have to cost {=ch7.even} times as much as checking one other thing before the two broke even. That is the sum in this model. Does it mean that counting apples is a way to study ravens after all? In chapter 10 you’ll meet somebody who uses a closely related sum to argue that something is wrong with the Bayesian answer.

Do ordinary people have a feeling for this? In 2000 Craig McKenzie and Laurie Mikkelsen asked 282 students which of two observations supported a rule more. When the rule used letters, with no word on which case was rare, about three quarters explained their choice by saying that the case named in the rule was more relevant. With a real-life topic and a reminder of what was rare, more of them picked the rare case. They did so twice as often as the common one, even when the rule named the common one. The authors think that our usual liking for the named case may not be a fault. The rules we come up with in daily life are mostly about rare things, and ravens are a good example.

Another experiment that is often told alongside this one uses four cards. It asks which cards you must turn over to catch a broken rule: see [[why-we-believe-wrong-things#ch2]]. For the chance that a test notices when a claim really is false, see [[hypothesis-testing#step3]].

In the lab, both sides are sampled at random with everything put back, and the number of culprits is fixed. If you really rang 19 people, you wouldn’t ask the same one twice. {.take}

## Is one white raven enough? {#ch8}

::: strings
toc: Is one white raven enough?
:::

One genuine white raven refutes “all ravens are black”. One **report** of a white raven doesn’t. {.law}

Nicod put it well: a favourable case only makes a law more likely, but a contrary case is fatal. Supporting and refuting are not mirror images, and another page is about that: see [[how-science-decides#ch2]]. Here there is one question. How far can you trust the contrary case itself?

This isn’t make-believe. In October 2023 the *Anchorage Daily News* reported that a white raven had turned up in Anchorage, Alaska. Its eyes were blue. The report took that as a sign that it wasn’t an albino but **leucistic**, which means that some or all of its feathers lacked dark pigment. A biologist who used to work for the state there said that a white raven was rarer than a black swan. Taken literally, then, “all ravens are black” has been false all along. Philosophers know this, of course. Hempel himself remarked that a black crow may have an albino sister. The paradox was never about birds.

What people really believe is probably something looser: “**nearly** all ravens are black.” Let us set the two against each other. The strict claim says that every single one is black. The loose claim says that one in 1,000 is white.

::: lab ch8-model
model.title: Lab 5. Somebody says they saw a white raven
model.how: You start at fifty-fifty. With “never wrong” switched on, see what one report does. Then let people get the colour wrong now and then, and see how many reports it takes to move you.
ctl.n: Black ravens seen so far
ctl.q: The loose claim: white ravens are
ctl.e: People get the colour wrong
ctl.k: Reports of a white raven
one: 1 in {v}
err: 1 time in {v}
never: never
cv.x: number of reports of a white raven
cv.y: confidence that every raven is black
cv.aria: Six columns, for no report up to five reports of a white raven. Their height is the confidence in the strict claim. The chosen column is gold.
read.strict: Strict: every one is black
read.loose: Loose: nearly all are
read.white: Factor of each report
say.zero: No report of a white raven yet. Each black raven helps the strict claim, but <em>slowly</em>, because the loose claim also expected nearly all of them to be black.
say.out: If people are never wrong, one report is enough. The strict claim <em>drops to 0</em>, and the loose claim is unharmed.
say.strict: The strict claim is still <em>ahead</em>. The black ravens seen, together with the chance of a mistake, still outweigh such reports.
say.loose: The loose claim is <em>ahead</em>. That every report is a mistake is now harder to believe than that a few ravens are white.
say.even: The two claims are now <em>about level</em>.
:::

Suppose that people get the colour wrong once in 1,000 looks, and that one raven in 1,000 is white. Then a single report only cuts the odds on the strict claim to about half (a factor of about {=ch8.half}). Even if the loose claim is right, such a report is as likely to be a mistake as a real white raven. But if **different people** report **different birds**, each report halves the odds again. Five of them leave about one part in {=ch8.five}. So the first thing to do with a startling counterexample is to look again.

Real science, too, seldom drops a theory after one failure. Sometimes the instrument is at fault: see [[how-science-decides#ch3]]. The lab allows only one kind of mistake, equally likely in both directions, which is the simplest assumption. {.take}

## Why don’t we predict that emeralds will turn blue tomorrow? {#ch9}

::: strings
toc: The grue paradox
:::

Every emerald seen so far is green. Every one of them is also “grue”. The evidence is the same, but change one word and the prediction is the opposite. {.law}

You have a friend who has been on time for every meeting so far. You call them “punctual”. Somebody else says: no, they are “punctual until today and late from tomorrow on”. Every meeting so far fits both descriptions equally well. You don’t believe the second for a moment. But what is your reason?

In 1955 Goodman gave this problem a sharp point. He made up the word **grue**. A thing is grue if it was examined before a certain moment and is green, or if it was not examined before that moment and is blue.

::: diagram dg-grue keys=dg.grue
cap: Fig. 8. Up to today, both sentences have exactly the same instances. About the next emerald they disagree.
aria: Time runs from left to right, with a dashed line for today. The upper row stands for “all emeralds are green”, the lower for “all emeralds are grue”. Left of the line both rows show four green stones. Right of it the upper row shows a green stone, the lower row a blue one.
a: “All emeralds are green”
b: “All emeralds are grue”
now: today
c1: examined
c2: the next one
:::

Every emerald seen so far is green, and every one is grue. If instances support, they support both sentences equally. But the second predicts that emeralds first examined from tomorrow on will be blue. Nobody believes that. We know perfectly well which prediction has real support, said Goodman, but the rule cannot tell them apart.

The trouble isn’t that grue “mentions a time”. To somebody who had grown up with “grue” and its partner “bleen”, it would be “green” that needed a time to explain it. Goodman’s own way out was to look at which words have a record of use in past predictions.

In 1970 Quine tied the two puzzles together. For instances to count, he said, the words must pick out a **kind** of thing, whose members are like one another. “Green” does that and “grue” doesn’t. “Raven” does and “black” does, but “not black” doesn’t. A red pencil, a white cloud and a green apple have little in common except that they aren’t black. So a black raven supports “all ravens are black”. A green apple does not support “everything that isn’t black isn’t a raven”, and so it doesn’t support the sentence about ravens either. For Quine, the paradox stops at step 1.

Critics ask what counts as “alike”, and who decides. The *Stanford Encyclopedia of Philosophy* judges that this road is very hard to follow through, and has not borne much fruit, with a recent exception. Fitelson and Hawthorne, going by Maher’s calculations, say that instances can count against a rule even if you allow only words for natural kinds. A friend of Quine’s can answer that he at least explains why counting apples looks so silly. {.take}

## Has the raven paradox been solved? (December 2026) {#ch10}

::: strings
toc: Has it been solved?
:::

Not to everyone’s satisfaction. Many think that “the apple counts only a tiny bit” settled it. A paper from 2026 argues that the tiny bits add up. {.law}

A grain of sand is too light for the kitchen scales. A truckload can break an axle. When somebody says “never mind, it’s only a little each time”, the next question should be: how many times?

Amit Karmon asked just that in *Philosophy of Science* in 2026. A green apple is negligible beside a black raven, say the Bayesians, because so many things aren’t black. But for the same reason, you also **come across** far more things that aren’t black.

The world of this page is enough to work it out. If all ravens are black, there are 1,000,010 non-black things to 100 ravens. So for every raven you meet, you meet about 10,000 things that aren’t black. Each is worth about a ten-thousandth of a raven. What does that make in all?

::: diagram dg-pile keys=dg.pile
cap: Fig. 9. To scale, with the numbers of chapter 4 and the assumption from chapter 5 that both worlds have as many non-black things. For every black raven you meet, you meet about 10,000 things that aren’t black. Together they weigh almost as much as the raven. Black things that aren’t ravens are not counted here.
aria: Two bars. The upper one is one black raven, length 1. The lower one is the roughly 10,000 non-black things met in the same time, length 0.95.
a: 1 black raven
b: the 10,000 or so non-black things you met
v: {=ch10.met}
:::

About **{=ch10.met}** of a raven. Karmon imagines a grandmother who has never seen a raven, but in a long life has seen plenty of things that aren’t black. She would have as good a reason as you do to believe that ravens are black, or a better one. Karmon finds this as absurd as the original paradox. So “it’s only a little” hasn’t solved it. The paper concludes that the apple’s weight must be exactly zero, and that probability alone can’t explain why.

One thing is missing from Fig. 9. Under the same assumption, black things that aren’t ravens count a little **against** the rule, as you saw in Lab 2. Karmon mentions this in a footnote, and says that all of them together are not negligible either. Take the 100,000 black things of Lab 2. Those you come across for every raven weigh about {=ch10.cats} of a raven, in the opposite direction. So somebody who met everything except ravens, black things included, would end up very close to zero. That is this page’s own sum, not Karmon’s. The point about the things that aren’t black, taken by themselves, stands either way.

What can Bayesians answer? You have already met one possible reply, in Lab 2. If only the ravens have another colour in the world where the rule is false, then an apple picked at random weighs **exactly** zero. Karmon grants that this is possible, but sees no reason why we should have to picture things that way, let alone for every rule of this form.

### What is still in dispute {#h.f1 .sub3}

{.pc}
- **Can “a tiny bit of support” be relied on?** Vranas argued in 2004 that it needs an assumption which hardly anyone had defended: that learning merely that something isn’t black should leave your view of the rule unchanged. Vranas found it implausible, but thought that Bayesians can still explain **why** the conclusion looks odd. {#f1}
- **Is it enough to compare?** Fitelson and Hawthorne showed in 2010 that, under quite weak conditions, a black raven is better for the rule than a non-black non-raven. They need not claim that the second supports it at all. A comparison of single finds says nothing about the total, which is just what Karmon asks for. {#f2}
- **Can we do without the question of words?** Susanna Rinard’s solution of 2014 puts the difference between ravens and apples down to levels of kinds, which is somewhat in the spirit of Quine. (I could not read it. This rests on Karmon’s description and a mention in the *Stanford Encyclopedia*.) {#f3}
- **Should a learning machine trust instances?** Jan Leike and Marcus Hutter showed in 2015 that an idealised learning program, known as Solomonoff induction, sometimes becomes less confident in “all ravens are black” when it sees a black raven. They think that “instances support” should go, not the program. {#f4}

The reference works don’t speak with one voice either. The *Internet Encyclopedia of Philosophy* says that Bayesians vindicate Hempel’s intuitions to the extent that certain assumptions of independence are plausible. The entry “Confirmation” in the *Stanford Encyclopedia*, revised in August 2025, says that Bayesians can make a principled difference between the black raven and the green apple. The assumptions it uses are the “all else is the same” kind, and there the apple’s weight comes out as zero.

When you read that the raven paradox has been solved, ask three things. Where were the things drawn from? What does the world look like if the rule is false? And is this about one apple, or all of them? This chapter covers what I read. There may be papers from 2026 that I didn’t find. {.take}

## What should you ask when you hear “the evidence supports it”? {#ch11}

::: strings
toc: When you hear “the evidence supports it”
:::

Don’t ask only “does this fit the claim?” Ask also: “if the claim were wrong, would I have seen something else?” {.law}

{.qs}
- **Could it have failed?** You can search a fruit bowl all your life and never find a white raven. “No counterexample was ever found” means nothing if the search went that way. (Chapters 3 and 5) {#q1}
- **How was it found?** Met by chance, picked on purpose, or picked by somebody else before I saw it? (Chapter 5) {#q2}
- **If the claim were wrong, how likely was I to see this?** If about as likely, it says next to nothing, however well it fits. (Chapter 4) {#q3}
- **How many are there in all?** Many light pieces can add up. And many impressive ones may be a single story, copied. (Chapters 8 and 10) {#q4}
- **Would it be easier from the other end?** “Everyone who went handed in a form”: ask the few who didn’t. (Chapter 7) {#q5}
- **What else does this instance support?** A friend who has always been punctual also fits “late from tomorrow on”. (Chapter 9) {#q6}

Try it out. A shop says: “Customers who use our pillow sleep well. Here are a thousand good reviews.” Who picked the reviews? Would an unhappy customer appear on this page? And how many of the good sleepers would sleep well on any pillow? A rule, its instances and where they came from: it’s all there. None of it takes any knowledge of ravens.

Back to the kitchen. Can you study ravens by sitting there and counting apples? **Not with the apples in the fruit bowl**, as long as what lies in the bowl has nothing to do with ravens. On that point Hempel’s intuition and the sums of the Bayesians agree, and Quine would not object. **What if you searched in earnest among all the things that aren’t black, with a real chance of coming across a white raven?** Some say yes, only very slowly. Some say that the apples would still be worth nothing in themselves. And some say that we should think again about “instances support”. That is not settled. {#p.sum .sum}

If you take away one thing: evidence is not whatever fits. It is what might not have fitted, and did. That is a little too neat, and Good’s black raven is there to remind you to look at what the other world contains. {.take}

::: footer
**Read in the original, in full or in the parts used.** C. G. Hempel, “Studies in the Logic of Confirmation”, *Mind* 54 (1945), in two parts (pp. 1–26; of pp. 97–121 only the relevant passages). J. Hosiasson-Lindenbaum, “On Confirmation”, *Journal of Symbolic Logic* 5 (1940). J. Nicod, *The Logical Problem of Induction*, in English translation. I. J. Good, “The White Shoe is a Red Herring”, *British Journal for the Philosophy of Science* 17 (1967). N. Goodman, “The New Riddle of Induction”, in *Fact, Fiction, and Forecast* (1955). W. V. Quine, “Natural Kinds” (1970). P. Vranas, “Hempel’s Raven Paradox”, *British Journal for the Philosophy of Science* 55 (2004). P. Maher, “Probability Captures the Logic of Scientific Confirmation” (2004). B. Fitelson and J. Hawthorne, “How Bayesian Confirmation Theory Handles the Paradox of the Ravens” (2010). J. Earman, *Bayes or Bust?*, chapter 3. A. Karmon, “Have Bayesians Solved the Paradox of the Ravens?”, *Philosophy of Science* 93 (2026). C. McKenzie and L. Mikkelsen, *Psychonomic Bulletin & Review* 7 (2000). J. Leike and M. Hutter, arXiv 1507.04121 (2015; abstract and introduction). *Stanford Encyclopedia of Philosophy*: “Confirmation” (V. Crupi, revised 2025) and “Carl Hempel” (J. Fetzer, revised 2026). *Internet Encyclopedia of Philosophy*: “Confirmation and Induction” (F. Huber).

**Second-hand.** Hempel’s article of 1937, from his own note in 1945. Hempel’s reply of 1967 and Good’s sequel of 1968, from Fitelson and Hawthorne. Hempel’s remark about the albino sister, from Vranas. Rinard (2014), from Karmon. The white raven of Anchorage: *Anchorage Daily News*, 24 October 2023, a newspaper report, read in full. The list with links is in BRIEF.md in the page’s source folder.

**Models.** All factors are worked out exactly from whole numbers. Labs 1, 2 and 4: a world with fixed numbers, in which the rule has a single rival; draws are random, and everything is put back. Lab 3: the numbers of Good’s paper, two of which you can change. Lab 5: two rival claims, one chance of error, and reports that are independent of one another. Apart from Good’s, all the numbers are this page’s own.

Written by Claude Code (claude-opus-5-6) and checked against the sources above while writing. No human expert has reviewed it.
:::
