---
lang: en
title: Newcomb’s Paradox Explained: One Box or Two? · A Hands-On Long Read
desc: Newcomb’s paradox in plain words: why one box makes sense, why two boxes make sense, how accurate the predictor must be, and why philosophers still disagree.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.usd: ${v}
:::

# Newcomb’s Paradox Explained: One Box or Two? {#hero}

::: strings
kicker: Philosophy & Reasoning · Reasoning · A hands-on long read
:::

Somebody has already guessed what you will do.<br>Can your choice now be a reason for something that is already settled? {.sub}

**Newcomb’s paradox goes like this.** One box holds $1,000, and you can see it. A second, closed box holds either a million dollars or nothing. You may take only the closed box, or both. A very good predictor filled the closed box earlier: with the million if it expected you to take just that box, with nothing if it expected you to take both. **What should you do?** Two sensible rules that almost always agree come apart here. “Choose what goes together with good results” says take one box, as long as the predictor is good enough. “Choose what brings about good results” says take both, however good the predictor is. Philosophers have argued since 1969 and are still divided. {.lead}

This page **does not say which side is right**. It gives each side its strongest case and works out the sums. The dollars are part of an old story, and nothing here is advice about money or betting. There are five small labs. The first one guesses your choices, and says how. {.note}

## What is Newcomb’s paradox? {#ch1}

::: strings
toc: What is Newcomb’s paradox?
:::

The guess comes first, then the box is filled, then you choose. All the trouble comes from that order. {.law}

A friend who knows you well orders your usual before you arrive. Nothing strange in that. Now suppose that what is waiting on the table depends on what the friend expected you to ask for.

::: diagram dg-time keys=dg.time
cap: Fig. 1. The order of events. By the time you choose, the closed box has been full or empty for a while.
aria: Five steps from top to bottom. The predictor studies you. It guesses what you will do. It fills the closed box or leaves it empty. A dashed line marks that nothing in the box changes from here on. You choose one box or both. The box is opened.
a: It studies you
b: It guesses: one box, or both?
c: It fills the closed box, or doesn’t
wall: from here on, the box stays as it is
d: You choose: one box, or both
e: The closed box is opened
:::

The puzzle was thought up by William Newcomb, a physicist at the Livermore laboratory in California. The philosopher Robert Nozick heard it in 1963 from Martin Kruskal, a friend of Newcomb’s, and published it in 1969. He wrote that he had tried it on many friends and students. To almost everyone the answer was “perfectly clear and obvious”. The difficulty was that they “divide almost evenly”, and that many thought the other half were just being silly.

Four details matter. The predictor is known to be very good. It has no way to change the box after you choose. You know all of this. And you would like as much of the money as possible.

You can try a small version. The predictor below is a program of a few lines. It looks for earlier moments when your last two choices were the same as now, and guesses what you did next more often. If it has too few of those, it uses your last choice only, and then your choices as a whole. With nothing to go on it guesses “one box”. The guess is made before you press, and it is shown afterwards.

::: lab ch1-model
model.title: Lab 1. Play against a counter
model.how: Press “One box” or “Both” a dozen times. The closed box holds 1,000 points or nothing, the open box always 1 point. Watch how often the guess is right, and what the other choice would have paid each time.
keep: How it works: it counts your earlier choices in this lab and nothing else. They stay in this page’s working memory, are not saved or sent by the lab, and are gone when you press “Start again” or close the page. A percentage appears only from round 20 on.
btn.one: One box
btn.both: Both boxes
btn.again: Start again
auto.label: Or let 50 rounds run by themselves
auto.coin: a coin decides
auto.one: always one box
auto.both: always both
cv.guess: its guess
cv.you: your choice
cv.none: The box for round 1 is already filled.
cv.aria: One column per round, newest on the right. The upper square shows the guess, the lower square the choice, gold for one box and blue for both. A line joins them when the guess was right.
read.hit: Guesses right
read.avg1: Average, one box
read.avg2: Average, both boxes
read.left: Points passed up in open boxes
hit: {h} of {n} ({p}%)
few: {h} of {n}
none: none yet
name.one: one box
name.both: both boxes
why.k2: after the same last two choices, that is what followed {m} times out of {o}
why.k1: after the same last choice, that is what followed {m} times out of {o}
why.k0: of all choices so far, {m} out of {o} were that
why.no: it had nothing to go on, or a tie
say.zero: Round 1. The closed box <em>has already been filled</em>, or left empty. Choose.
say.full: Round {n}. It had guessed <em>{g}</em> ({w}), so the closed box was full. You took {c} and got {p}. With the box as it already was, the other choice would have given {q}.
say.empty: Round {n}. It had guessed <em>{g}</em> ({w}), so the closed box was empty. You took {c} and got {p}. With the box as it already was, the other choice would have given {q}.
:::

Look at the readouts together. If the counter reads you well, the rounds in which you took one box have by far the higher average. That is one side’s argument. And in every single round, with the box as it already stood, taking both would have paid exactly 1 point more. That is the other side’s argument. Both are true of the same rounds.

Don’t read too much into a high hit rate. If you toss a coin for every choice, no guesser can do better than half in the long run, yet in 12 rounds it will be right 8 times or more about one time in five. And if you nearly always press the same button, being right about you takes no insight.

The lab differs from the story in one important way. Here you play again and again, so a choice now really does change later guesses. Taking one box can then be plain good sense on anybody’s rule: it builds a record. Newcomb’s puzzle is about a single choice, with nothing afterwards. {.take}

## Why take only one box? {#ch2}

::: strings
toc: Why take only one box?
:::

Look at the people who have already been through it. Those who took one box mostly left with a million. Those who took both mostly left with a thousand. Which group do you want to be in? {.law}

You are choosing between two restaurants. In front of one there is always a long queue of happy regulars. You don’t know why it is better, but the queue is a good reason to go in. We follow evidence like that all day. Both sides of this debate would join that queue. One-boxers say that the habit holds for the boxes too.

::: diagram dg-table keys=dg.table
cap: Fig. 2. The four possible results, sorted by what is in the closed box. This page uses gold for one box and blue for both.
aria: A table with two rows and two columns. One box pays 1,000,000 if the closed box is full and 0 if it is empty. Both boxes pay 1,001,000 if it is full and 1,000 if it is empty.
col1: box is full
col2: box is empty
row1: One box
row2: Both boxes
:::

If the predictor is right 99 times in 100, then of 100 people who take one box about 99 find the million. Of 100 who take both, about 1 does. The averages are ${=ch4.one99} for one box and ${=ch4.both99} for both.

The case looks clearest when the predictor is never wrong. Then only two things ever happen: somebody takes one box and leaves with a million, or takes both and leaves with a thousand. What is left to weigh up?

Nozick made this side as strong as he could. Imagine, he wrote, that you have chosen and the result is delayed. A bystander who has seen many earlier rounds would happily bet, at long odds, that a person who took both will find only the thousand. So would you, about your own box. Why do what you would yourself expect to end badly?

Those who take one box often add a question that has become famous: if you two-boxers are so clever, why aren’t you rich? A rule for choosing is supposed to help you get what you want. Here one rule fills its followers’ pockets and the other doesn’t. The philosopher Arif Ahmed, who defends this side, told *Guardian* readers in 2016 that if it is a choice between being rational and being rich, he would take the money.

One misunderstanding should go at once. Hardly any one-boxer thinks that choosing now reaches back and puts the money in the box. Their claim is that a good choice is one you would be glad to learn you had made. If you learned that you were about to take one box, that would be excellent news. {.take}

## Why take both boxes? {#ch3}

::: strings
toc: Why take both boxes?
:::

The closed box is full or it is empty, and nothing you do now changes that. In either case, both boxes hold $1,000 more than one. {.law}

You have handed in an exam paper. It has been marked, and the envelope is on the table. Does it matter to the mark whether you open it wearing your lucky socks? However strongly socks and good marks have gone together in the past, the mark is already written. One-boxers wouldn’t bother about the socks either. Two-boxers say that the boxes are the same kind of case.

Read Fig. 2 down its columns. If the box is full, both boxes pay more. If it is empty, both boxes pay more. When one choice is better in every case, it is said to **dominate** the other. Usually you can then stop thinking about how likely the cases are. Pascal’s wager begins with an argument of this kind, in an even stricter form: see [[is-pascals-wager-a-good-bet#ch2]].

Nozick made this side just as strong. Imagine that the closed box is made of glass on the far side, and that a friend who wishes you well has been sitting there for a week, looking in. The friend cannot speak to you. But whatever the friend sees, you know what the friend is hoping: that you take both.

And “why aren’t you rich?” Allan Gibbard and William Harper answered this in a paper that circulated in 1976. If someone is very good at predicting, and richly rewards predicted foolishness, then foolishness will be richly rewarded. That says something about the reward, not about what is wise. David Lewis put it this way in 1981: two-boxers never had a million within reach to turn down, because by the time they chose there was none in the box.

They also hold to this when the predictor is never wrong. Suppose you know that you will take one box. Then you know that the million is there. So you also know that if you were to take both, you would have the million and the thousand. Many people find that this is exactly where the argument stops convincing them. Gibbard and Harper noticed that too, and discussed why.

::: diagram dg-two keys=dg.two
cap: Fig. 3. The same four results, sorted by whether the guess is right. Now neither row is better in every column. How you cut up the possibilities decides whether “better in every case” can be used at all.
aria: A table with two rows and two columns. One box pays 1,000,000 if the guess is right and 0 if it is wrong. Both boxes pay 1,000 if the guess is right and 1,001,000 if it is wrong.
col1: guess is right
col2: guess is wrong
row1: One box
row2: Both boxes
:::

Fig. 3 shows the same four results in a different order, and the dominance has gone. So which table is the right one? Two-boxers say Fig. 2, because full or empty is what your choice cannot affect. Whether the guess is **right** is partly up to you: you settle it by choosing. One-boxers reply that the choice still tells you which column of Fig. 2 you are probably in, and that a rule which ignores this throws away something you know. Nozick himself took both boxes, but was not satisfied with his own reasons. He hoped that somebody would solve it so that he could stop coming back to it. {.take}

## How accurate must the predictor be? {#ch4}

::: strings
toc: How accurate must it be?
:::

By the “goes together” sum, a guess that is right just over half the time is enough. By the “brings about” rule, no accuracy is enough. {.law}

A weather forecast that is right 6 times in 10 isn’t much use for planning a picnic. But if an umbrella costs almost nothing to carry and a soaking costs a great deal, even a poor forecast can settle the matter. The size of what is at stake decides how good a guess has to be.

Here is the sum, for a predictor that is right equally often about both kinds of people:

{.pc}
- **Right 50 times in 100, no better than a coin.** One box averages ${=ch4.one50}, both ${=ch4.both50}. The extra thousand decides it. {#a1}
- **Right 60 times in 100.** One box averages ${=ch4.one60}, both ${=ch4.both60}. {#a2}
- **Right 99 times in 100.** One box averages ${=ch4.one99}, both ${=ch4.both99}. {#a3}

The two are equal at {=ch4.even}%. That is because the thousand is so small beside the million. Make it larger, and the predictor has to be better.

::: lab ch4-model
model.title: Lab 2. Move the crossing point
model.how: Drag the accuracy from 50% to 100% and watch the two averages. Then make the sum in the open box larger and see where the crossing goes.
ctl.a: How often the predictor is right
ctl.t: In the open box
cv.x: how often the predictor is right
cv.y: average result
cv.one: one box
cv.both: both boxes
cv.aria: Accuracy from 50 to 100 per cent along the bottom, average result up the side. The line for one box rises, the line for both falls. They cross at the marked accuracy.
read.one: Average, one box
read.both: Average, both boxes
read.even: The two are equal at
say.one: Of 100 people who take one box, about {x} find the million. Of 100 who take both, about {y} do. <em>One box has the higher average.</em> The “brings about” rule still says both.
say.both: Of 100 people who take one box, about {x} find the million. Of 100 who take both, about {y} do. <em>Both boxes have the higher average</em>, so here the two rules agree.
say.tie: Exactly at the crossing. The two averages are <em>equal</em>.
:::

The crossing lies at half of (1 + open box ÷ closed box). Lewis gave the same figure in 1979: 0.5005. Being right “60 times in 100” says two things here: of those who take one box, 60 in 100 were expected to, and of those who take both, 60 in 100 as well. If the two figures differ, it is their average that has to pass the crossing. The lab also assumes that a million is worth exactly a thousand times a thousand to you. If each extra dollar meant less the more you had, the crossing would move. For how averages of this sort are worked out, see [[expected-value#step0|Expected Value, step 0]].

Do people feel it that way? Nozick supposed that at 60% each of us would take both boxes, even though the sum already favours one. For him the pull of the puzzle came from a predictor that is **almost certain** to be right. The statistician Radford Neal, in a preprint of 2026, thinks that Nozick was wrong about people here, and that many would take one box at 60%. Both are giving an opinion, not the result of a survey.

An average of this kind says how a group did. A two-boxer agrees with every number in the lab and still takes both. The disagreement is about whether the average among people who chose the same way is the right thing for **you** to look at. {.take}

## What is the difference between evidential and causal decision theory? {#ch5}

::: strings
toc: Evidential vs causal
:::

Is your choice a **sign** of what is in the box, or a **cause** of it? Both sides agree that it is a sign and not a cause. They disagree about which of the two should guide a choice. {.law}

When a barometer falls, a storm is likely. Nobody tries to stop the storm by pushing the needle up. The needle is a sign. But suppose the needle were your own decision, and you hadn’t made it yet.

::: diagram dg-arrows keys=dg.arrows
cap: Fig. 4. Who affects what. The way you were earlier shapes both the guess and your choice. No arrow runs from your choice to the box, yet the two go together.
aria: At the top, the way you were earlier. One arrow leads down on the left to the guess and on to the closed box. Another leads down on the right to your choice. A dashed line between the box and the choice is marked: they go together, but neither affects the other.
a: how you were earlier
b: its guess
c: the closed box
d: your choice
e: go together,
f: no arrow
:::

Decision theorists have names for the two rules.

{.pc}
- **Evidential decision theory** asks of each option: if I learned that I had chosen this, how good would I expect things to be? In the sum it uses the chance that the box is full **given** your choice. That is the “goes together” rule. {#e1}
- **Causal decision theory** asks: what would my choice bring about? It uses the chance that the box **would** be full if you took this option. Your choice can’t change what is in the box, so here that chance is **the same** for both options, whatever it is. That is the “brings about” rule. {#e2}

This is one standard form of each. Gibbard and Harper’s paper set the two sums side by side and argued for the second. The puzzle, they said, is less a fight between averages and dominance than between two kinds of average.

::: lab ch5-model
model.title: Lab 3. One table, two rules
model.how: Set how good the predictor is, and how likely you think it is that you will end up taking one box. Then compare the two pairs of bars.
ctl.a: How often the predictor is right
ctl.s: Your chance of taking one box, as you see it
cv.sign: What goes together (evidential)
cv.cause: What it brings about (causal)
cv.one: one box
cv.both: both boxes
cv.aria: Two pairs of bars. The upper pair is the average for one box and for both, given each choice. The lower pair uses the same chance of a full box for both choices, so the bar for both is always 1,000 longer.
read.q: Chance that the box is full, all told
read.sign: Evidential rule
read.cause: Causal rule
v.one: one box
v.both: both boxes
v.tie: equal
say.split: Given each choice, the box is full {x}% or {y}% of the time, and on that sum one box is ahead. With {q}% for both choices, taking both is ahead by <em>exactly $1,000</em>. The rules part.
say.same: Given each choice, the box is full {x}% or {y}% of the time. That gap is too small to make up for $1,000, so <em>both rules say both boxes</em>.
:::

However you set the second slider, the lower pair differs by exactly $1,000. That is dominance again, now as a sum. The upper pair does not depend on that slider at all. Neither rule makes an arithmetical mistake. They answer different questions. In ordinary life the questions have the same answer, because what goes with good results is usually what brings them about.

The best reply to the evidential side asks why anybody would act for the sake of a sign. The best reply to the causal side asks what use a rule is if its followers can see that they will do worse. {.take}

## Are there Newcomb problems in real life? {#ch6}

::: strings
toc: Newcomb problems in real life
:::

A hidden trait can make both a habit and a nuisance more likely. Then the habit is a bad sign, but giving it up helps nobody. {.law}

People who carry a lighter may cough more often. Leaving the lighter at home won’t cure a cough. (What does the harm is smoking.) That much is familiar: for how to tell a sign from a cause when you look at other people, see [[how-we-know-what-causes-what#ch1]] and its lab on [[how-we-know-what-causes-what#ch2|self-selection and coin tosses]]. The new question is what to do when the sign is **your own choice**.

Nozick used a story like this one. Imagine a made-up village where half the people have a harmless trait. It makes them like humming, and it also gives them hiccups. Humming does not cause hiccups. You enjoy humming, and you dislike hiccups a good deal more. Do you hum? Almost everyone says: of course, humming changes nothing. Causal decision theory agrees. But the “goes together” sum seems to say: don’t, because people who hum have more hiccups. That looks bad for the evidential side. Stories of this shape are called **medical Newcomb problems**. The best known is the “smoking lesion”, in which an imagined lesion makes people both smoke and fall ill. (In real life the smoking does the harm.)

The evidential side has a good answer. A trait that makes you want to hum would show itself: you would **notice** the wish. Once you have noticed it, you already know the bad news, and humming or not tells you nothing more. Philosophers call this the **tickle defence**, after the tickle that you feel before you act.

::: lab ch6-model
model.title: Lab 4. How much does your choice still tell you?
model.how: You feel some wish to hum. First set how reliably that wish shows the trait. At 50% it means nothing; at 100% it gives you away completely. Watch the gap between the two bars, and where the first rule changes its answer.
ctl.r: How reliably the wish shows the trait
ctl.k: How strongly the trait sways humming
cv.do: if you hum
cv.not: if you don’t
cv.top: Chance of hiccups, given the wish and …
cv.aria: Two bars. The chance of hiccups for somebody with the wish who hums, and for somebody with the wish who doesn’t. The gap shrinks to nothing when the wish shows the trait completely.
read.gap: What the choice adds
read.sign: Evidential rule
read.cause: Causal rule
gap: {v} percentage points
v.do: hum
v.not: don’t hum
v.tie: equal
say.not: Even after the wish, the choice still carries news. By the “goes together” sum, <em>not humming</em> comes out ahead, although humming causes no hiccups.
say.do: Once you know about the wish, the choice adds only {g} percentage points. That is too little to outweigh the pleasure, so <em>both rules say: hum</em>.
say.tie: Exactly at the edge: by the “goes together” sum the two are <em>equal</em>.
say.none: The choice adds <em>nothing</em>, so the two rules use the same chance and both say: hum.
:::

Leave the second slider at 90%. When the wish shows nothing (50%), hiccups are {=ch6.gap50} percentage points more common among those who hum than among those who don’t. When it shows everything (100%), the difference is {=ch6.gap100}. The numbers are invented. Humming is worth 2 points here and hiccups cost 10, with hiccups for 8 in 10 people who have the trait and 1 in 10 of the others.

Why does the gap not vanish at once? If the trait worked on you **only** through the wish you feel, it would: the defence would be complete at every setting of the first slider. The lab also lets the trait push you in a way that you don’t notice, which is what critics of the defence have in mind. The defence holds in full only where the wish shows everything, or where the second slider stands at 50% and there is no hidden push.

Does the same defence work for the two boxes? Some philosophers have argued so: know your own leanings well enough, and even the evidential rule says take both. Critics answer that a person may not know them that well, or that the predictor may know something about the person that the person doesn’t. Then the choice still carries news.

The other everyday candidate is older. Lewis argued in 1979 that the **prisoner’s dilemma** is Newcomb’s problem twice over, one for each prisoner. If the other player thinks very much as you do, your cooperating is a sign that they cooperate too, though not a cause. Do you then cooperate? One-boxers tend to say yes, two-boxers no. The philosopher José Bermúdez has disputed that the two problems are the same. For the dilemma itself, see [[prisoners-dilemma#step0]]; for what changes when people meet again, see [[why-strangers-cooperate#ch2]]. {.take}

## Could such a predictor exist? What about free will? {#ch7}

::: strings
toc: Could a predictor exist? Free will
:::

A predictor that does better than chance needs no magic. One that is never wrong is a different matter, and it changes the puzzle. {.law}

A shop that guesses what you will buy next is often right, and nobody thinks that you were forced. How far can this be taken?

::: diagram dg-ways keys=dg.ways
cap: Fig. 5. Four ways to predict a person, with what each one looks at and where it gives out. The order goes from ordinary to imaginary.
aria: Four rows. Your group: what people like you did; fails when you are unusual. Your record: what you did before; fails when you change. Your brain: activity just before; better than chance, not certain. A copy of you: runs the same thinking; does not exist for people.
a: Your group
a1: looks at what people like you did
a2: fails when you are not typical
b: Your record
b1: looks at what you did before
b2: fails when you change
c: Your brain
c1: looks at activity just beforehand
c2: better than chance, far from certain
d: A copy of you
d1: runs the same thinking first
d2: works for programs, not for people
:::

**Groups and records.** In an experiment published in 1992, the psychologists Eldar Shafir and Amos Tversky told 40 participants that a program had predicted their choice from their earlier answers. There was no such program. But looking back, the authors found that a simple rule based on those answers would have been right about 70% of the time, for those who took one box and for those who took both. (I know the study through Neal’s account. He adds that this is probably too rosy, because the rule was picked with the same answers.) That is already well above {=ch4.even}%.

**Brains.** In 2008 Chun Siong Soon and colleagues let people in a scanner press a left or a right button whenever they felt like it. From patterns of brain activity a program could tell which button it would be about 7 seconds before people said that they had decided. (The authors reckon with up to 10, because the scanner’s signal lags.) It was right up to about 60% of the time, where a coin is right 50% of the time.

That is above chance and far from certain, and it concerns a choice with nothing at stake. Some of it may not need a scanner either. When Martin Lages and a colleague repeated the button task without one, a program that knew only the previous presses was right about 64% of the time. Soon’s team reported that nothing carried over from one press to the next; Lages thinks that this has to be tested more strictly. For the older experiment by Libet, and for what such findings say about free will, see [[what-consciousness-is#ch5]].

What can’t a predictor be?

{.pc}
- **It can’t beat a fair coin that it can’t foresee.** If you let such a coin decide, the best any predictor can do is 50%. If a loaded coin says “one box” 80% of the time, the best is 80%. Nozick saw this and added a rule: anyone predicted to use a coin finds the box empty. {#w1}
- **It can’t tell you its guess and always be right.** Someone who has decided to do the opposite of whatever is announced can’t be correctly told. That is no limit on secret guesses, only on announced ones. For why saying a thing aloud changes what people do, see [[what-is-common-knowledge#ch6|What Is Common Knowledge?, chapter 6]]. {#w2}
- **It can’t simply look into the future, if this is to be the same puzzle.** If your choice reaches back to the guess, taking one box really does bring about the million. Nozick wrote that then there is no problem at all: you take one box. For loops of that kind, see [[is-time-travel-possible#ch7]]. {#w3}

::: diagram dg-loop keys=dg.loop
cap: Fig. 6. A guess told to somebody who always does the opposite. Neither announcement can come true.
aria: Two rows. Told that you will take one box, you take both, and the guess is wrong. Told that you will take both, you take one, and the guess is wrong.
a: told: “one box”
b: takes both
c: told: “both”
d: takes one box
x: wrong
:::

**Machines.** For a computer program, prediction can be easy: take a copy of its code, give it the same input, and see what it does. The copy will do the same, as long as nothing is left to chance. Even so, no single method can say in advance what **every** program will do. See [[what-computers-cannot-compute#ch6]]. Programs come up again in chapters 8 and 10.

**A copy of you.** In the same preprint Neal argues that a nearly perfect predictor would have to run your whole train of thought. But then something odd follows. If the copy thinks as you do, and is conscious as you are (Neal assumes that it would be), you can’t be sure that you are not the copy, whose choice **does** fill the box. In that case, he says, even causal decision theory recommends one box. A paper by Cooper, Oesterheld and Conitzer (2024, abstract only) explores the same idea in general. Few would claim that such copies of people can be made.

Does the puzzle show that there is no free will? Not by itself. In his 1974 article on readers’ letters, Nozick pointed out that being predictable is not the same as being determined in advance, and that something could be fixed by law and still be unpredictable. The puzzle needs only a predictor that is good at its job. Whether a predictable choice can be a free one is a real question, on which philosophers disagree, but it is a different one. {.take}

## What if you could decide in advance? {#ch8}

::: strings
toc: Deciding in advance
:::

Before the predictor looks at you, both rules agree: become a person who takes one box. The argument is about whether to go through with it later. {.law}

You promise a friend that you’ll help with a move next month, and the friend helps you today because of it. When the day comes, the help you received is already yours. Do you still turn up?

Suppose you hear about the boxes the day **before** you are studied. Now how you are does have an effect on the guess. So the causal rule, too, tells you to do whatever you can to be a one-boxer: practise it, promise it, tie your hands. The *Stanford Encyclopedia* gives this as one way to bring the two sides closer: it can be wise to make yourself into a person who takes one box, and still true that, standing there, both boxes hold more.

Two related stories sharpen the point.

::: diagram dg-early keys=dg.early
cap: Fig. 7. Three stories with the same shape. The reward depends on what you are expected to do later. The cost falls due when the reward can no longer be lost.
aria: Three rows, each with two boxes from left to right. Boxes: first the million is placed or not, then leave the 1,000 behind. Toxin: first a million at midnight for intending, then a day of illness from drinking. Desert: first the ride to the city, then pay 1,000 to the driver.
h1: first: the reward
h2: later: the cost
a: The two boxes
a1: closed box is filled
a2: pass up $1,000
b: The toxin
b1: paid for intending
b2: be ill for a day
c: The desert ride
c1: driven to safety
c2: pay $1,000
:::

**The toxin.** Gregory Kavka, 1983: somebody will pay you a million if at midnight you **intend** to drink, the next afternoon, a toxin that makes you ill for a day and does no lasting harm. You needn’t drink it. The money arrives in the morning, before the time for drinking. Can you honestly intend it, knowing that in the afternoon you will have no reason left?

**The desert.** You are dying in the desert, and a driver who reads faces very well will take you to the city if you will pay $1,000 there. Once you are in the city, why pay? If the driver can tell that you will think so, you are left behind. (The example goes back to Derek Parfit. I read it in the paper by Yudkowsky and Soares named below.)

Some philosophers, among them David Gauthier and Edward McClennen, hold that a rational person can adopt a plan and then follow it through, because having that ability pays. Others answer that wishing you had been bound is not the same as being bound.

A newer proposal goes further. **Functional decision theory**, set out by Eliezer Yudkowsky and Nate Soares in an arXiv paper of 2017, says: don’t ask what this one act brings about. Ask what the best answer would be for the way of deciding that you are running, wherever it runs, including inside the predictor. It takes one box, pays the driver, and hums. Its authors claim that it does better than both older rules. They also say that it still lacks a full account of a key step: what would follow if a given calculation had a different result. The theory was developed largely outside university philosophy, though a paper on it by Levinstein and Soares appeared in the *Journal of Philosophy* in 2020. {.take}

## What is Death in Damascus? {#ch9}

::: strings
toc: Death in Damascus
:::

Sometimes the choice you lean towards becomes the worse one because you lean towards it. Then the causal rule has trouble finding a place to stand. {.law}

You try to avoid somebody at a party. As soon as you make for the kitchen, it strikes you that the kitchen is just where they would expect you.

Gibbard and Harper took the story from literature. A man in Damascus learns that Death will come for him tomorrow. He could flee to Aleppo. But Death has already written down the place, and is very good at foreseeing where people will be. If the man leans towards staying, then Death is probably in Damascus, so he had better flee. As soon as he leans towards fleeing, Death is probably in Aleppo, so he had better stay.

::: diagram dg-cities keys=dg.cities
cap: Fig. 8. Leaning one way is itself a reason to go the other way. Schematic.
aria: Two cities side by side, Damascus and Aleppo. An arrow from Damascus to Aleppo says: I lean towards staying, so Death is probably here. An arrow back says: I lean towards fleeing, so Death is probably there.
a: Damascus
b: Aleppo
c: “I’ll stay” → Death is here → go!
d: “I’ll flee” → Death is there → stay!
:::

In Newcomb’s puzzle the causal rule gives the same answer whatever you expect of yourself. Here it does not. The evidential rule has no such trouble: either way you are equally likely to meet Death, so save yourself the journey. Critics of causal decision theory see this as a serious point against it. Its defenders have worked out several replies. One is that your deliberation should run until it comes to rest.

::: lab ch9-model
model.title: Lab 5. Think again
model.how: You start out 90% inclined to stay. Press “Think again” and watch the lean. Then switch to “jump to whatever looks better” and press again. Make Death a worse predictor, or the journey more costly, and see when the wavering stops.
ctl.a: How often Death guesses right
ctl.c: Cost of the journey (life = 100)
how.label: Each new thought
how.lean: shifts the lean a little
how.jump: jumps to whatever looks better
btn.once: Think again
btn.many: 20 more thoughts
btn.reset: Start over
cv.y: inclined to stay
cv.x: thoughts
cv.rest: balance
cv.aria: Number of thoughts along the bottom, inclination to stay up the side. A dashed line marks the balance point. With small shifts the curve closes in on it. With jumps it flips between 0 and 100 per cent.
read.p: Inclined to stay
read.here: Death is in Damascus
read.look: Looks better now (causal)
read.rest: Balance point
rest.any: everywhere
v.stay: stay
v.flee: flee
v.tie: equal
say.start: You lean towards staying, so Death is probably in Damascus: {h}%. Right now <em>{b}</em> looks better.
say.stable: The journey costs too much, or Death foresees too little. <em>Staying</em> looks better whatever you lean towards, so the wavering ends there.
say.rest: The lean has come to rest near {r}%. Both cities look <em>equally good</em>. That is a balance, but no reason to pick either one.
say.move: The lean is now {p}% towards staying, and Death is in Damascus with a chance of {h}%. Now <em>{b}</em> looks better.
say.flat: Death guesses no better than chance and the journey is free, so your lean tells you nothing and both look <em>equal</em>.
:::

With small shifts the lean settles at a balance point, half and half if the journey is free. With jumps it never settles when Death is a good predictor. But what does the balance mean? If you could toss a coin that Death can’t foresee, you would meet Death only half the time, however good Death otherwise is. The *Stanford Encyclopedia* describes that way out. Levinstein and Soares assume for the story itself that Death foresees even a coin that you toss in your head, and then you meet Death anyway. A coin that Death really can’t foresee is a separate case for them. The lab shows only how the lean moves. It does not say which of the two is fair to the story.

The mathematics is that of two people in a guessing game who are each trying to outwit the other. See the mixed equilibrium in [[game-theory#step2]]. {.take}

## Is there a correct answer? Who takes which, as of December 2026 {#ch10}

::: strings
toc: Is there a correct answer?
:::

No answer is agreed. In the counts below, newspaper readers lean slightly towards one box and academic philosophers slightly towards both. Counting heads doesn’t settle who is right. {.law}

::: diagram dg-polls keys=dg.polls
cap: Fig. 9. Who took which. Bars are to scale. The grey part is everything else: undecided, unclear, impossible, and so on (approximate in the last bar, where a few people gave two answers). The three groups were not chosen in the same way, so compare them with care.
aria: Three bars. Letters to Scientific American, 1974: 60 per cent one box, 25 per cent both, 15 per cent other. Guardian readers, 2016: 53.5 one box, 46.5 both. Philosophers, 2020: 31 one box, 39 both, 30 other.
a: Letters to a magazine, 1974 (148)
b: Guardian readers, 2016 (31,854)
c: Philosophers, 2020 (1,071)
k1: one box
k2: both
k3: other
:::

{.pc}
- **Scientific American, 1974.** Martin Gardner wrote about the puzzle in 1973, and Nozick went through the letters. Of the first 148 from readers who tried to solve it, 89 took one box and 37 both. Another 13 called the conditions impossible or inconsistent, 5 suggested cheating, and 4 said that such a predictor can’t exist. These are people who felt like writing in. {#s1}
- <strong>*The Guardian*, 2016.</strong> Of 31,854 votes, 53.5% were for one box and 46.5% for both. Anyone could vote, and a short argument for each side was printed above the vote. {#s2}
- **Philosophers, 2020.** The PhilPapers survey asked philosophers at departments that teach to degree level: the regular staff in six English-speaking countries, and elsewhere those who publish in English. The planning document for the survey words the question like this: “Newcomb’s problem: one box or two boxes?” Of 1,071 who answered, 31% accepted or leaned towards one box and 39% towards both; 22% were undecided. A few gave more than one answer. Another 714 skipped the question or didn’t know it well enough. Specialists in decision theory lean more strongly towards both, according to second-hand reports; their figures don’t agree, so none is given here. {#s3}
- **People who are not philosophers.** A study in *Synthese* in 2024 reports that ordinary people overwhelmingly don’t choose the way causal decision theory says (abstract only). {#s4}

In an experiment from 2026, Aoi Naito and Hirokazu Shirado paid real, small sums: $1 in the open box and $3 or nothing in the other. When people were told that an **AI** had predicted their choice, 41 of 100 took one box. When a spinning wheel had decided, it was 26 of 100. In fact the “AI” in that first study always predicted one box, so the closed box was always full, and everyone who took one box gave away a dollar. The authors’ point is that mere belief in a predictor changes how people reason. (A preprint, not yet reviewed as far as I could see.)

### What is still in dispute {#h.f1 .sub3}

{.pc}
- **Does a realistic version settle it?** Neal’s preprint of August 2026 describes a predictor that uses only ordinary statistics about groups of people, and argues that seen this concretely, taking both is plainly right. One-boxers can answer that a realistic predictor is still worth taking as a sign. {#f1}
- **Can the two rules be made to agree?** In 2023 Simon Huttegger developed the tickle idea for Newcomb’s puzzle: think it over for long enough, and the evidential rule ends up with both boxes too. He notes that this rests on assumptions which not every case meets. A paper by Saira Khan extends his method to Death in Damascus and finds that it gives no firm answer there, on a plausible reading of the tickle. {#f2}
- **Can the causal rule handle Damascus and still take both boxes?** Borchert and Spencer argued in 2024 that the usual repairs are hard to reconcile with two-boxing. Others are working on versions that do both. (From the *Stanford Encyclopedia*, revised in October 2024.) {#f3}
- **What does it mean for a rule to “do well”?** Is it how its followers fare, or what each act adds? A preprint by Arvid Sjölander of June 2026 tries to put this question into the language of causal models (abstract only). {#f4}
- **How do AI systems choose?** Two copies of one program that deal with each other are close to the two like-minded prisoners of chapter 6. In an arXiv paper of 2024, a team led by Caspar Oesterheld wrote 537 questions about such cases and tried them on dozens of language models. The more capable models tended to give more evidential answers. That says something about the models, not about who is right. (One of the authors works at Anthropic, the company that made the program writing this page.) {#f5}

The article in the *Stanford Encyclopedia* that this page leans on was written by Paul Weirich, who works on causal decision theory. Neal argues for two boxes, Ahmed for one, and Soares for his own theory. There is no neutral referee here, and that includes the encyclopedias. If a page tells you that the paradox has been solved, check which rule it assumed at the start. {.take}

## What is the puzzle good for? {#ch11}

::: strings
toc: What is it good for?
:::

It teaches you to stop at “people who do this do better” and ask: better because of it, or only together with it? {.law}

{.qs}
- **Sign or cause?** “People who do X have Y.” Would Y change if I started doing X only because I read this? (Chapters 5 and 6) {#q1}
- **What do I already know about myself?** A statistic about people like me tells me less, the more I know about my own case. (Chapter 6) {#q2}
- **Is it already settled?** If so, does my choice still affect something later: my record, my habits, what others expect? (Chapters 1 and 8) {#q3}
- **Am I choosing one act, or a rule for all such cases?** The best rule and the best single act can differ. Say which one you mean. (Chapter 8) {#q4}
- **How good is the predictor, and at what?** “Right 9 times in 10” may only mean that 9 in 10 people do the same thing. (Chapters 4 and 7) {#q5}
- **Did the guess change the thing it guessed?** If people act on a prediction, its success is no proof of insight. (Chapter 10) {#q6}

The fifth point is easy to check. If 90 of 100 people always take both boxes, a “predictor” that says “both” every time is right 90 times in 100, and knows nothing about anybody. Its closed box is always empty, so taking one box gets you nothing at all. Counted by kind, it is right about every two-boxer and about no one-boxer. For the puzzle to work, the predictor has to be right about **each kind** of person.

The puzzle also shows what thought experiments are for: they pull apart two things that daily life keeps together. For the case for and against that method, see [[what-is-the-trolley-problem#ch9]]. Another puzzle that splits careful people, about how to count chances, is [[are-we-living-in-a-simulation#ch4|Sleeping Beauty]].

Back to the question at the top. Can your choice now be a reason for something that is already settled? It can be a **sign** of it; about that there is no dispute. It is not a **cause** of it, unless the story is changed; almost everybody accepts that as well. What is open is whether a sign that you make yourself is something to choose by. **One side says: choose what you would be glad to learn that you had chosen. The other says: choose what makes things better than they would otherwise be.** On nearly every other day the two come to the same thing. {#p.sum .sum}

If you take away one thing: before you call the other half silly, try to say their argument so well that they would sign it. {.take}

::: footer
**Sources read in full or in the parts used.** R. Nozick, “Newcomb’s Problem and Two Principles of Choice”, in *Essays in Honor of Carl G. Hempel* (Reidel, 1969). R. Nozick in M. Gardner’s column “Mathematical Games”, *Scientific American*, March 1974. A. Gibbard and W. Harper, “Counterfactuals and Two Kinds of Expected Utility”, read in the Northwestern discussion paper no. 194 (printed in 1978); its section on Damascus through the *Stanford Encyclopedia*. D. Lewis, “Prisoners’ Dilemma Is a Newcomb Problem” (1979) and “Why Ain’cha Rich?” (1981). *Stanford Encyclopedia of Philosophy*: “Causal Decision Theory” (P. Weirich, revised 2024), “Dynamic Choice” (for Kavka, Gauthier and McClennen) and “Prisoner’s Dilemma”. E. Yudkowsky and N. Soares, “Functional Decision Theory” (arXiv 1710.05060). B. Levinstein and N. Soares, “Cheating Death in Damascus”, *Journal of Philosophy* 117 (2020). S. Khan, “Metatickles and Death in Damascus” (arXiv 2307.05065, 2023). C. S. Soon and others, “Unconscious determinants of free decisions in the human brain”, *Nature Neuroscience* 11 (2008), read in the authors’ manuscript; the figure of 60% as reported by PBS NOVA (2012). M. Lages and others, a commentary in *Frontiers in Psychology* (2013), also for the experiment of Lages and Jaworska (2012). R. Neal, “When to Take One Box, When to Take Two” (arXiv 2608.28825, preprint, August 2026); also for Shafir and Tversky (1992) and Bermúdez, which were not read. A. Naito and H. Shirado, “Faith in AI can narrow the futures individuals consider” (arXiv 2603.28944, preprint, 2026). C. Oesterheld and others, “A dataset of questions on decision-theoretic reasoning in Newcomb-like problems” (arXiv 2411.10588).

**Surveys.** PhilPapers Survey 2020, results page for Newcomb’s problem, in an archived copy; the wording of the question from the planning document at consc.net/ppsurvey.html. A. Bellos in *The Guardian*, 28 and 30 November 2016, in archived copies.

**Abstract only.** “The implicit decision theory of non-philosophers”, *Synthese* (2024); E. Cooper, C. Oesterheld and V. Conitzer (arXiv 2411.04462, 2024); A. Sjölander (arXiv 2606.29911, 2026). Huttegger (2023) and Borchert and Spencer (2024) are reported from Khan and from the *Stanford Encyclopedia*. The list with links is in BRIEF.md in the page’s source folder.

**Models.** Lab 1: a counter of at most two earlier choices; 1,000 and 1 points are settings of this page. Lab 2: averages with equal accuracy for both kinds of people and value in proportion to money. Lab 3: one standard form of each rule; when you are certain of your choice (0% or 100%), the evidential rule still uses the predictor’s accuracy for the option you won’t take. Lab 4: an invented village; half have the trait, the wish is equally telling in both directions, the trait sways humming beyond the wish as well, and all numbers are this page’s. Lab 5: a simple rule for how a lean shifts, chosen for this page; it is not a model of how people think.

Written by Claude Code (claude-opus-5-6) and checked against the sources above while writing. No human expert has reviewed it. The author is itself a program that can be copied and run again, so the parts on machines are not quite about somebody else.
:::
