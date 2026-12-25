---
lang: en
title: Confirmation Bias and the Dunning–Kruger Effect: Why Smart People Believe Wrong Things · A Hands-on Essay
desc: What confirmation bias is, whether the Dunning–Kruger effect is real or a statistical artifact, if corrections backfire, and what helps, by how much.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
none: —
u.pct: {v}%
u.of: {v} / {n}
:::

# Confirmation Bias and the Dunning–Kruger Effect: Why Smart People Believe Wrong Things {#hero}

::: strings
kicker: Psychology · Cognition · A hands-on essay
:::

The evidence is right there.<br>Why don’t we change our minds? {.sub}

The answer first. **We rarely come to believe something wrong out of thin air. More often we start with a guess, go looking for examples that fit it, pick harder at the evidence we dislike, and take what sounds familiar for what is true. The first part of that is called confirmation bias. It affects everyone, and being clever does not make you immune. The Dunning–Kruger effect says that people who score low on a test overestimate themselves on average. That pattern is solid, but most of the famous chart can be drawn from ordinary statistics.** The good news is that people are less stubborn than their reputation: most of the time, a clear correction moves them closer to the facts. Chapters 1 to 3 are about confirmation bias. Chapter 4 asks whether intelligence helps or hurts. Chapters 5 and 6 cover “I’ve heard that before” and “I knew it all along”. Chapters 7 and 8 take the Dunning–Kruger effect apart, Chapters 9 and 10 look at corrections and prevention, and Chapter 11 lists what has evidence behind it, with honest sizes. {.lead}

This essay was written by an AI. It needs no statistics; every idea is explained from the start. “We” includes the reader, and the model that wrote it. Several famous results in this field did not hold up when repeated, so each chapter says how much is still standing. Sources are listed at the end, and for some of them only the abstract was read. The page tells you which numbers in the models come from papers and which I chose myself. {.note}

## What is confirmation bias? Start with a round of 2-4-6 {#ch1}

::: strings
toc: Confirmation bias: the 2-4-6 game
:::

Confirmation bias is the habit of looking for, trusting and remembering evidence that fits what we already think. Usually it involves no lying at all. We simply run only the tests we expect to pass. {.law}

You feel that a certain restaurant’s deliveries are always late. You remember every late one clearly. The ones that came on time left no trace, and it never occurred to you to scroll through your orders. Nobody deceived you. You just never looked in the places that could have said no.

In 1960 the psychologist Peter Wason turned this into a game. I have a rule in mind about sets of three numbers, and I tell you that 2 · 4 · 6 fits it. You may offer any three numbers, and I will only say whether they fit. When you feel sure, you announce the rule.

::: lab ch1-model
model.title: Your turn: find the hidden rule
model.how: Pick your current guess in the drop-down, then try sets of three numbers. Use the ready-made ones or type your own. When you are sure, press “That’s the rule”. All ten candidate rules agree with 2 · 4 · 6.
chips: Ready-made sets of three numbers
own: Or type your own three numbers
n1: First number
n2: Second number
n3: Third number
btn.test: Try these
btn.say: That’s the rule
btn.new: New rule
log: Numbers tried and the answers
guess: My guess
read.n: Sets tried
read.fit: Of these, fitting your guess at the time
read.left: Rules not yet ruled out
a.yes: fits the rule
a.no: does not fit
a.given: given at the start
a.fit: your guess said “fits”
a.not: your guess said “does not fit”
r.up: three numbers going up
r.up2: going up by exactly 2
r.evenup: three even numbers going up
r.ap: going up in equal steps
r.mult: a number, its double, its triple
r.even: all three are even
r.sum: the first two add up to the third
r.last: the last number is the largest
r.diff: three different numbers
r.any: any three numbers
say.start: Your guess is “{rule}”. Try three numbers and see whether it stands up.
say.yy: Your guess said it fits, and it does. The guess is still standing, but so are {n} rules in all. Is there any set of numbers that could <em>knock it down</em>?
say.yn: Your guess said it fits, and it does not. Your guess has <em>fallen</em>, so that was a useful test. Rules left: {n}.
say.ny: Your guess said it would not fit, and it does. Your guess has <em>fallen</em>, so that was a useful test. Rules left: {n}.
say.nn: You tried a set your guess ruled out, and it was indeed refused. The guess has survived <em>a real test</em>. Rules left: {n}.
say.switch: Your guess is now “{rule}”. Does it agree with the answers so far?
say.bad: Please enter three numbers, none larger than one million.
say.right: <em>Correct.</em> The rule is “{real}”, after {k} tries. Take a new rule and play again.
say.wrong: Not that one. It agrees with every set you have tried, yet the rule is something else. Many of Wason’s players met exactly this: <em>everything fits, and it is still wrong</em>.
say.dead: The answers above have already ruled that one out. Look back at the list.
say.fresh: A new rule, and 2 · 4 · 6 still fits. Start again.
:::

Suppose you try only 8 · 10 · 12, then 20 · 22 · 24, then 100 · 102 · 104, and hear “fits” all three times. It feels settled. But {=ch1.left} of the ten candidate rules are still standing. Three successes have told you next to nothing.

(The next paragraph gives away the first rule. If you have not played yet, play first.) {#p.spoil .eg}

Wason tested 29 students. Only 6 had the rule right the first time they announced one. Those 6 had tried 8 sets on average before speaking; the people whose first answer was wrong had tried fewer than 4. The most common wrong answer was “going up by 2”. The real rule was “three numbers going up”.

Why do people get stuck? Compare the sizes of the guess and the rule.

::: diagram dg-nest keys=dg.nest
cap: Fig. 1  Which kind of test helps depends on whether the guess sits inside the rule or the rule inside the guess. Schematic, not to scale.
aria: Two pairs of ellipses. Above, the guess lies inside the rule, so tests that fit the guess never fail. Below, the rule lies inside the guess, so tests that fit the guess fail easily.
narrow: The guess is too narrow
guess: guess
rule: rule
narrow1: Try inside it:
narrow2: always “fits”
narrow3: Try outside it:
narrow4: it may be exposed
broad: The guess is too broad
broad1: Try inside it:
broad2: easily exposed
broad3: Try outside it:
broad4: never “fits”
:::

Use only the numbers 1 to 12 and there are {=ch1.all} possible sets. “Going up by 2” allows {=ch1.fit} of them, and **every one** also obeys the real rule, so whichever you try, you hear “fits”. The sets that could expose the guess all lie among the other {=ch1.not}. There are {=ch1.expose} of them, about {=ch1.exposePct}%.

Now turn it round. If the real rule were “going up by 2” and you guessed “going up”, then of the {=ch1.bfit} sets that fit your guess, {=ch1.bexpose} would be refused, which is {=ch1.bpct}%. The {=ch1.bnot} sets outside your guess would be no help at all.

So testing examples that fit your guess is not foolish. In 1987 Joshua Klayman and Young-Won Ha pointed out that much of what is called confirmation bias is really a **positive test strategy**: look first where your idea predicts something will happen. In many realistic situations that works very well. It goes wrong systematically when the guess is too narrow. Since you cannot tell beforehand whether yours is too narrow or too broad, try both kinds.

**Where this chapter stops.** “Confirmation bias” is a big bag holding at least three things: being partial when we search, when we read, and when we remember. The game shows only the first, and the players had no feelings about the answer. Nor will they in the next chapter; feelings arrive in Chapter 3. For how to design a proper test that is able to say no, see [[hypothesis-testing#step0|“Hypothesis Testing & p-Values”]]. A manager’s overall impression goes looking for examples in the same way; see [[why-performance-ratings-go-wrong#ch2|Why Performance Reviews Go Wrong, chapter 2]]. For why “steady eldest, playful youngest” always seems to fit, see [[does-birth-order-shape-personality#ch2|Does Birth Order Affect Personality?, chapter 2]]. {.take}

## The Wason card task: why don’t we turn the card that could prove us wrong? {#ch2}

::: strings
toc: Four cards
:::

To check a rule, look where it could break. With abstract letters most people miss that place. Turn the task into catching rule-breakers and many suddenly see it. {.law}

Four cards lie on a table. Each has a letter on one side and a number on the other. The rule says: if a card has an A on one side, it has a 4 on the other. Which cards must you turn over to find out whether the rule has been broken? Choose first, then switch to the second version.

::: lab ch2-model
model.title: Your turn: turn only what you must
model.how: Select the cards you want to turn over and press “Check”. Then switch to the bar version and do it again. The logic is exactly the same.
ctl.v: Version of the task
v.letters: Letters and numbers
v.bar: At a bar
cards: Four cards
btn.check: Check
btn.clear: Start over
rule.letters: The rule: if one side is A, the other side is 4.
rule.bar: The rule: anyone drinking alcohol must be 18 or over. Each card shows a drink on one side and an age on the other. (18 is only our example; the law differs from place to place.)
c.p: Drinking beer
c.np: Drinking soda
c.q: Aged 25
c.nq: Aged 16
why.p: Turn it: the back could break the rule
why.np: Leave it: the rule says nothing about it
why.q: Leave it: no back could break the rule
why.nq: Turn it: the back could break the rule
say.start: Choose your cards. Pick only those whose hidden side could reveal a broken rule.
say.ready: Cards chosen: {n}. For each one, ask: if the back were the worst possible, would the rule be broken?
say.right: Exactly right. The backs of these two could break the rule. Whatever is behind the others, it cannot.
say.miss: One is missing. A card you left alone could be hiding a broken rule.
say.extra: You have the ones you need, plus something extra. Whatever is behind the extra card, it breaks no rule.
say.both: One missing and one too many. The green cards are the ones whose backs could break the rule.
:::

The answer is A and 7. The rule can be broken in only one way: A on one side and something other than 4 on the other. So turn A, and turn 7, because there may be an A behind it. Turning 4 is no use. An A behind it is fine, and a K behind it breaks nothing, because the rule never said that only A goes with 4.

::: diagram dg-turn keys=dg.turn
cap: Fig. 2  Share of people who chose each card under an abstract rule. 40 people, drawn to scale. Data from an experiment by Kroger and colleagues, 1993, using a task of the same kind.
aria: Four bars. The card matching A was chosen by 75%, the one matching K by 30%, the one matching 4 by 60%, the one matching 7 by 40%. Only 5% chose exactly the two right cards.
top: Who chose this card
p: is A
np: is not A
q: is 4
nq: is not 4
key: Gold: the two that must be turned
both: Chose exactly those two: 5%
:::

Six in ten turned the “is 4” card, where the best they could find was one pleasing example. Only four in ten turned the “is not 4” card, where a counterexample might be hiding.

In the same set of experiments, the rule was changed to “to do one thing you must first meet a condition”, the task became checking whether anyone had broken it, and “has not met the condition” was written plainly on the card. Correct answers rose from 5% to 47%. Change one of those features and they fell back to between 16% and 18%. The rule was still an abstract one, with no everyday story attached. Earlier, in 1982, Griggs and Cox had used the familiar drinking-age rule and had also seen a clear improvement. So a familiar story can help, but it is not the key: **when our job is to catch a violation, we are more likely to think of looking for the counterexample.**

**Where this chapter stops.** There is more than one explanation of why the task is hard. A 2018 analysis covering 228 experiments ruled out most of 15 rival explanations, but the argument is not over. Some argue that choosing A and 4 is not absurd, because in real life rare things are more worth checking. I take only the part that is widely agreed: without a nudge, most people do not go looking for the counterexample. The logic of “if … then …” has a chapter of its own, [[how-arguments-work#ch3|Chapter 3 of the essay on logical fallacies and valid arguments]]. For when it pays to start checking from the “not” side, see [[what-is-the-raven-paradox#ch7|What Is the Raven Paradox?, chapter 7]]. {.take}

## Why do two sides read the same evidence and still disagree? {#ch3}

::: strings
toc: One pile of evidence, two readers
:::

We give better marks to research we like; that finding is solid. But after reading the same evidence, both sides usually move in the same direction. They started in different places, so the gap remains. {.law}

Two friends read the same article on whether coffee is good for you. The one who loves coffee says, “That study looks careful.” The one who never drinks it says, “Isn’t the sample rather small?” It is one article, but each saves the critical eye for a different paragraph.

In 1979 Charles Lord and colleagues invited 48 students, half in favour of the death penalty and half against. All of them read two studies, one saying it reduces crime and one saying it does not. Each side thought the study that supported them was better done.

::: diagram dg-rate keys=dg.rate
cap: Fig. 3  How many more points for quality the “it deters” study received than the “it does not” study. 48 people in the original; 118 in the repeat published in 2020. Drawn to scale.
aria: Two groups of bars. In the original, the difference was plus 3.1 for supporters and minus 1.8 for opponents; in the repeat, plus 3.2 and minus 2.8.
l: “No” study better
r: “Yes” study better
orig: The original, 1979
again: Repeated with the same materials
pro: Supporters
con: Opponents
:::

That part has been repeated, and not only on this topic. A 2019 analysis of 51 experiments with more than 18,000 people found that the same information was rated more highly when it suited people’s politics, and equally so on both sides. The correlation was about 0.25, which is small to moderate.

But the original is better known for another claim: that after reading, **each side became firmer still**. The basis was the students’ own statement that they had. Andrew Guess and Alexander Coppock asked the same question again and got the same result. In other experiments they gave out evidence at random and measured attitudes directly, and there they saw no movement in opposite directions. Both sides went a little way towards the evidence. **Saying** you have become firmer and actually moving the other way are different things.

### What would a perfectly fair reader do? {#h.fair .sub3}

Let us work out an ideal reader first, for comparison. Write belief as **odds**: 80% sure is 4 to 1, and 20% sure is 1 to 4. Suppose each supporting study is 1.5 times as likely to turn up if the claim is true as if it is false. Then reading one multiplies the odds by 1.5. Odds of 4 to 1 become 6 to 1, or 86%. Odds of 1 to 4 become 1.5 to 4, or 27%. An opposing study divides the odds by 1.5. That is Bayesian updating, explained from scratch in [[bayes-updating#step1|“Bayes”]]. It also assumes that nobody picked the studies out beforehand. How news reaches you changes how much it counts; see [[why-probability-fools-us#ch2|Chapter 2 of “Monty Hall Problem and Birthday Paradox”]].

Now add a partial reader, who gives a study only part of its weight when it goes against the side they started on.

::: lab ch3-model
model.title: Two readers, one pile of studies
model.how: The gold reader starts 80% sure and the cyan reader 20% sure. Both read the same 20 studies in the same order. Look at fair readers first, then drag “weight given to unwelcome studies” to the left. The starting points, the weight of each study and the discount were chosen for this page as an illustration. They are not measurements.
ctl.s: Studies supporting the claim
ctl.w: Weight given to unwelcome studies
btn.fair: Fair, evidence split evenly
btn.half: Half weight
btn.mix: Fair, most support it
cv.aria: Two lines showing how sure each reader is after every study, with triangles below marking whether each study supports or opposes the claim
cv.y: How sure
cv.x: Studies read →
read.a: The one who started sure
read.b: The one who started doubtful
read.gap: Gap between them
read.need: To win over the doubter, supporting studies must be
pts: {v} points
over: more than {v}%
never: no number is enough
say.same: Both are fair, and the evidence is {k} to {m}. They are <em>back where they began</em>, at {a} and {b}. The gap has neither grown nor shrunk; the disagreement was there before the reading.
say.join: Both are fair, and the evidence is {k} to {m}. They move in the <em>same direction</em>, to {a} and {b}.
say.apart: Unwelcome studies get only {w}% of their weight and the evidence is {k} to {m}. They read exactly the same things and <em>drift apart</em>, to {a} and {b}. That follows from the settings; experiments seldom measure it directly.
say.slow: Unwelcome studies get only {w}% of their weight and the evidence is {k} to {m}: {a} and {b}. When the evidence is lopsided enough, partial readers are pulled along too, only more slowly.
:::

Try three things. First, let two fair readers see evidence split half and half: the gap does not change. So “they read the same thing and still disagree” does not show by itself that anyone is biased. Second, let 14 of the 20 studies support the claim: fair readers reach {=ch3.fa}% and {=ch3.fb}%, and come together. With enough evidence, starting points stop mattering. Third, give unwelcome studies half weight: evidence split evenly now pushes the two to {=ch3.ha}% and {=ch3.hb}%. Even if 12 of the 20 support the claim, the doubter sinks to {=ch3.sixb}%. More than {=ch3.need}% must support it before the doubter begins to rise.

In this model, 80%, 20%, the factor 1.5, the 20 studies and the reduced weights are all my own choices for illustration. Nobody measured them. The third case shows that partiality could push people apart in principle. It does not show that real people often behave this way.

**Where this chapter stops.** Caution runs the other way too. Being more suspicious of a surprising result is not always bias. If a thermometer you trust suddenly reads 45 °C on your own forehead, doubting the thermometer is right. In 2014 Alan Jern and colleagues showed that two perfectly reasonable people can, in some situations, move in opposite directions on the same evidence, because they differ about something else. From outside, bias and reasonable doubt can look much alike. For what happens when people on the same side talk among themselves, see [[why-we-go-along#ch7|Chapter 7 of “Why We Go Along with Others”]]. For whether we can choose what to believe, see [[is-pascals-wager-a-good-bet#ch7|Pascal’s Wager Explained, chapter 7]]. {.take}

## Are smart people better at fooling themselves? {#ch4}

::: strings
toc: Do smart people fool themselves more?
:::

There was a very appealing claim that the better you are with numbers, the better you use them to defend your side. Larger repeats have not supported it. The safest statement today is that people good with numbers are more accurate, and lean towards their own side about as much as anyone. {.law}

A new cream is tried on a skin rash. Of those who used it, 223 got better and 75 got worse. Of those who did not, 107 got better and 21 got worse. Does the cream work?

::: diagram dg-cream keys=dg.cream
cap: Fig. 4  Ignore the size of the numbers and ask what share of each row got better. The task and figures come from an experiment by Dan Kahan and colleagues. They were invented for it; this is not a real cream.
aria: A table with two rows. Used the cream: 223 better, 75 worse, 74.8% better. Did not: 107 better, 21 worse, 83.6% better.
better: Better
worse: Worse
share: % better
used: Used it
none: Did not
:::

The largest number is 223, so the cream seems to work. But {=ch4.used} people used it, and {=ch4.usedPct}% of them got better. Of the {=ch4.none} who did not, {=ch4.nonePct}% did. The cream did slightly worse. To solve this you must resist the first glance and then divide twice. Staring at the striking number and forgetting to ask “out of how many?” causes other trouble too; see [[numbers-lie#c6|the section on base rates in “Every Number Was True, and the Conclusion Was Still Wrong”]]. Kahan’s team gave problems like this to 1,111 American adults, and 59% got them wrong.

They then put the same numbers into a different story, about a politically disputed policy. Now it mattered whether the right answer suited a person’s side. More strikingly, it seemed to matter most for people good with numbers: their success rate differed by about 45 percentage points between welcome and unwelcome answers, against about 25 points for people weak with numbers. The paper came out formally in 2017, and “smart people are better at fooling themselves” has travelled widely ever since.

Later repeats did not keep up:

- In 2021 Emil Persson and colleagues repeated it on a large scale with a plan fixed in advance. They did not find good evidence for the pattern. People did lean towards their own side, but mostly no more so as numeracy rose; where there was a difference, it appeared only at the very top. {#n1}
- In 2023 Michael Stagnaro and colleagues tested a national probability sample of 2,355 people. Taking sides still mattered: accuracy was 9.3 points higher when the right answer was welcome. But people good with numbers were more accurate whether or not they liked the answer, and their lean was no larger. {#n2}
- Ben Tappin and colleagues also pointed out that such experiments can hardly separate “wanting it to be true” from “already having reasons to think it is”. Once they allowed for what people already believed, ability did not magnify the pull of taking sides. It did make people lean more on their earlier beliefs. {#n3}

So in the question “why do smart people believe wrong things”, the honest word is **also**. Ability helps you do the division. It does not remind you that a division is needed. When the answer pleases us, we tend to stop a little earlier.

**Where this chapter stops.** Skill with numbers is only one kind of cleverness, this is only one kind of problem, and most of the samples were American. For why a single striking result so often shrinks when repeated, see [[how-we-know-what-causes-what#ch6|Chapter 6 of “How Do We Know What Causes What?”]] and [[why-we-choose-badly#ch7|Chapter 7 of “Why We Choose Badly, Predictably”]]. {.take}

## Why does hearing something often make it feel true? {#ch5}

::: strings
toc: Heard often, feels true
:::

Repetition makes a statement seem truer. This is the illusory truth effect. It is modest but dependable, and the biggest jump comes the second time you meet the statement. {.law}

The first time you hear an advertising slogan it sounds overblown. By the twentieth it is almost common knowledge. You have been given no new evidence. The words simply go down more easily, and easy feels a lot like right.

::: diagram dg-rep keys=dg.rep
cap: Fig. 5  Times read a week earlier, and how true the statement seems a week later, from 1 to 6. Dots are the averages published by Aumyo Hassan and Sarah Barber in 2021. The grey line is worked out from experiment 1 only. The bottom scale is squeezed towards the right, so a curve that keeps flattening is drawn as a straight line.
aria: The horizontal axis is 0 to 27 repetitions, the vertical axis is rated truth. Unread statements score about 3.6 to 3.8, those read once about 4.3, then a slow rise to about 4.9.
y: How true it seems (1–6)
x: Times read a week before
one: Experiment 1 (51)
two: Experiment 2 (57)
:::

In experiment 1, statements never read before averaged 3.76. Read once, they scored 4.27; read nine times, 4.69. The first reading added 0.51 points. The next eight together added only 0.42. The gains keep shrinking, so I fitted a curve that flattens steadily (a logarithmic curve) to experiment 1 and used it to guess the five points of experiment 2. The largest miss was {=ch5.miss} points. It gets the shape right and the details only roughly.

A meta-analysis published in 2026 combined 182 studies with 31,184 people. After correcting for the fact that successes are easier to publish, the effect size was 0.37. An **effect size** takes the difference between two averages and divides it by how much people usually differ from one another, so that different studies can be compared. Here is a rough way to picture 0.37: pick one repeated and one unrepeated statement at random, and the repeated one has about a {=ch5.beats}% chance of the higher score, where 50% would mean no effect. (This conversion assumes that both sets of scores are bell-shaped and equally spread.)

Knowledge is not a complete shield. In 2015 Lisa Fazio and colleagues found that repeated falsehoods seemed a little truer even to people who knew the right answer. What failed was not their knowledge. They did not go and use it.

**Where this chapter stops.** Results differ a good deal from study to study. And all of this concerns factual statements: for social and political opinions, a 2026 study reports that the effect of repetition is negligible. So “repeat a lie often enough and it becomes the truth” is not right. Repetition gives a statement a few extra points, not a free pass. If ten people forward the same source, it looks like ten pieces of evidence and is only one; see [[bayes-updating#step3|step 3 of “Bayes”]]. Judging something to be common because we hear of it often is a different bias, covered in [[why-we-choose-badly#ch6|Chapter 6 of “Why We Choose Badly, Predictably”]]. For whether false news really spreads faster, see [[why-some-things-go-viral#ch7|Why Do Some Things Go Viral?, chapter 7]]. {.take}

## Hindsight bias: why does it feel as if we knew it all along? {#ch6}

::: strings
toc: I knew it all along
:::

Once we know how things turned out, we overestimate how easy it was to predict. This is hindsight bias, and it leaves us thinking we are seldom wrong. {.law}

When the match is over, everyone saw it coming. When a check-up finds a problem, the family says it was obvious you should have gone sooner. Yet go back to the day before, and several outcomes lay on the table, each with reasons behind it.

::: diagram dg-hind keys=dg.hind
cap: Fig. 6  The same fork in the road. Before the outcome, every path was open. Afterwards, the others look as if they had never been there. Schematic.
aria: On the left, a dot with four equally thick paths. On the right, the same dot with one thick path, while the other three are faint dashed lines.
before: Before
after: After
before2: All possible
after2: “Of course”
:::

The studies are simple. People estimate the chance of something, are told what happened, and are then asked what they had estimated. The memory slides towards the outcome. A 2004 meta-analysis of 95 studies found an average effect size of 0.39. In the terms of the last chapter, that is about a {=ch6.beats}% chance.

Why does this help a wrong belief survive? Because **if you do not remember being wrong, you have no reason to change.** Each surprise is quietly rewritten as something you expected. The record shows no mistakes, and next time you are a little surer.

What can be done? In a 2012 review, Neal Roese and Kathleen Vohs concluded that thinking seriously about how things could have turned out otherwise can reduce it. But the meta-analysis above did not see the various remedies clearly lower the effect. A record made beforehand is safer than an effort made afterwards: **write down your prediction and how sure you are, and date it.** Paper does not change its story.

**Where this chapter stops.** Sometimes it is reasonable to find an event more likely afterwards, because you have learned something. The bias lies in remembering today’s knowledge as yesterday’s. Whether your confidence is accurate in the first place is another subject; see [[why-we-choose-badly#ch5|Chapter 5 of “Why We Choose Badly, Predictably”]]. For why “I’ve got this” is often unreliable when studying, see [[why-we-forget#ch8|Chapter 8 of “Why We Forget What We Studied”]]. Once a couple has split up, every argument looks like a sign; see [[what-couples-arguments-predict#ch1|Can Arguments Predict Divorce?, chapter 1]]. {.take}

## What is the Dunning–Kruger effect? There is no “Mount Stupid” in the paper {#ch7}

::: strings
toc: Dunning–Kruger: the paper and the meme
:::

The 1999 paper found that people in the lowest quarter on a test believed, on average, that they were above the middle. The pattern was later named after the two authors. The curve you see online, shooting up to a peak and then plunging into a valley, is not in that paper. {.law}

Justin Kruger and David Dunning gave university students tests of humour, logic and grammar, then asked where they thought they ranked among their peers. That rank is a **percentile**: the 12th percentile means doing better than only 12% of people. The researchers sorted everyone into four groups by actual score and plotted the average of each group.

::: diagram dg-kd keys=dg.kd
cap: Fig. 7  Above: three tests from the paper. Cyan shows where the lowest and highest groups thought their test score ranked; gold shows their average true rank. The two middle groups are left out. Below: the curve that circulates online, drawn from its usual look. It is not data.
aria: Above, three cyan lines rise only slightly from left to right, the lowest group guessing 53 to 62 and the highest 68 to 79, while the gold line climbs from about 12 to about 88. Below, a dashed line rises steeply, falls, and then climbs slowly.
top: The chart in the 1999 paper
think: Their own guess
think2: (logic ×2, grammar)
real: True rank
real2: (average of three)
low: Lowest
high: Highest
net: The “Mount Stupid” curve online
no: Not in the paper
no2: No data behind it
time: Experience →
:::

The lowest group truly ranked between the 10th and 13th percentile on average, and guessed between the 53rd and 62nd. That is a real observation, and it has turned up again and again. But look at what it says and what it does not:

- The lowest group did **not** think they were better than the highest group. On every test, its average guess was below that of the highest group. {#k1}
- The chart has no peak and no valley. Along the bottom are four different groups of people, not one person growing over time. {#k2}
- The highest group **underestimated** its rank on average. {#k3}

The authors’ explanation is famous. The skill you lack when you do something badly is the same skill you would need to notice it. This is called the dual burden: someone with poor grammar cannot see what is wrong with their own sentence. They also tried training. After being taught to solve the logic problems, the lowest group lowered its estimate of its test rank from the 51st percentile to the 32nd, which was still too high.

The explanation makes sense. But can that chart prove it?

**Where this chapter stops.** Everyone in these experiments attended the same university, so “the lowest quarter” is relative to fellow students, not to people in general. Nor can the effect be used to judge an individual. You cannot go from “they are very sure” to “they are no good”. When we use the term about somebody else, it usually just means our own turn has not come yet. {.take}

## Is the Dunning–Kruger effect real, or a statistical artifact? {#ch8}

::: strings
toc: How much of the chart is statistics?
:::

Most of the chart can be drawn without assuming that low scorers are especially blind to themselves. It is enough that everyone guesses inaccurately and everyone guesses a bit high. Whether anything is left over, and what would explain it, is still disputed. {.law}

One step at a time, with no formulas.

**Step one: suppose nobody has any idea where they rank.** Then every group’s average guess is the same, say 50. The lowest group’s true rank averages 12.5, so guessing 50 “overestimates” by 37.5. The highest group’s true rank is 87.5, so it “underestimates” by 37.5. Nobody is especially confused, and the chart already has its shape. When people are sorted by true score, those at the bottom have almost no way to be wrong except upwards.

**Step two: let everyone know a little.** For every 10 places of true rank, the guess rises by 2.5 on average. The flat line tilts slightly, the lowest group guesses {=ch8.b0}, and the gap is {=ch8.gap0}. Guesses always sit closer to the middle than the truth does. This is **regression to the mean**, and it appears wherever measurement is imprecise; see [[numbers-lie#c1|“Every Number Was True, and the Conclusion Was Still Wrong”]].

**Step three: add “I’m a bit better than most”.** Raise everybody’s guess by 16. This is the **better-than-average effect**. The lowest group now guesses {=ch8.b}, and the gap is {=ch8.gap}. The highest group guesses {=ch8.t} and seems to underestimate itself. In the paper’s first test, the lowest group’s true rank was 12 and its guess 58, a gap of 46.

::: lab ch8-model
model.title: Draw the Dunning–Kruger effect yourself
model.how: 240 imaginary people, with the same rules for every one of them. Move the three sliders and watch the chart appear and disappear. The white cross is the actual result for the lowest group in the first test of the 1999 paper; it is not fed into the model directly. The size of the “blind spot” is this page’s own choice.
ctl.by: How to form the four groups
by.score: Group by true score
by.guess: Group by own guess
ctl.l: How much everyone raises their guess
ctl.f: Rise in guess per 10 places of true rank
ctl.n: How scattered guesses are
ctl.w: Scatter low scorers’ guesses more (a blind spot)
cv.aria: Scatter chart with four groups of people along the bottom and percentile on the vertical axis. The gold line is each group’s average true rank, the cyan line its average guess
cv.y: Percentile
cv.x: True score, low to high →
cv.xg: Own guess, low to high →
q.1: Lowest
q.2: Second
q.3: Third
q.4: Highest
lg.dot: Each person’s guess
lg.guess: Average guess
lg.real: Average true rank
btn.pub: The paper’s numbers
btn.no: Nobody guesses high
btn.know: Everyone knows
read.bs: Lowest group: true
read.bg: Lowest group: guess
read.ts: Highest group: true
read.tg: Highest group: guess
read.sb: Spread of guesses, lowest
read.st: Spread of guesses, highest
say.plain: The rules are the same for everyone, and nobody is especially confused. Still the lowest group is truly at {a} and guesses {b}, a gap of <em>{gap}</em>. The highest group is at {c} and guesses {d}.
say.nolift: Without “I’m better than most”, the lowest group is at {a} and guesses {b}. The gap is still <em>{gap}</em>, and that part comes only from inaccurate guessing.
say.none: Everyone knows where they rank, the two lines coincide, and <em>the chart is gone</em>.
say.wild: Now low scorers really do have a blind spot: their guesses spread ±{s}, the highest group’s only ±{v}. Yet the two average lines <em>have not moved at all</em>. The averages cannot tell you whether a blind spot is there.
say.guess: The same people, grouped by their guesses. The lowest guessers are truly at {a} and guess {b}; the highest guessers are at {c} and guess {d}. Now <em>the group that rates itself highest is the furthest off</em>.
:::

Now press “Group by own guess”. The people are the same and so are the guesses; only the sorting has changed. The group furthest off is now the one that rates itself highest, guessing {=ch8.gg} when the truth is {=ch8.gs}. If a chart’s message flips with the way people are sorted, the chart alone cannot prove that the least able see themselves least clearly.

### Where do the three default numbers come from? {#h.set .sub3}

They were not picked to look good. For its first test the paper reports an average guess of 66 and a correlation of 0.39 between guess and score. It does not state how spread out the guesses were, so I worked backwards from a test result it does report and got a standard deviation of about {=ch8.sd}. From those three numbers it follows that guesses rise by about 2.5 for every 10 places, and that people of the same rank differ by about ±{=ch8.scatter}. The line then puts the lowest group’s guess at {=ch8.pred}. The paper says 58.

**This is not an independent test.** The average, the correlation and the spread all come from the same students, and the lowest group’s 58 is already inside them. I also treated the paper’s correlation between guess and score as if it were between guess and rank. So the match shows only one thing: a single straight line for everyone is enough to draw the lowest group as it looked.

That test had only 65 people, so here is a much larger set of data. In 2020 Gilles Gignac and Marcin Zajenkowski had 929 people estimate their own IQ and then take a test.

::: diagram dg-line keys=dg.line
cap: Fig. 8  The dashed grey line uses only the averages, spreads and correlation of the whole sample, not what each group said about itself. Cyan rings are the groups’ actual self-estimates. These people rated themselves far too high overall.
aria: Four groups of people from lowest to highest test score. The gold line is the test score, rising from about 87 to about 116. The cyan rings are self-estimates, rising from about 119 to about 128, and nearly all sit on the dashed grey line.
y: IQ points
g1: Lowest
g4: Highest
self: What each group said (paper)
pred: One straight line for everyone
real: Test score
:::

The lowest group overestimated by 32.6 points and the highest by 12.7, which is the Dunning–Kruger shape. One straight line for everybody gives overestimates of {=ch8.iq1}, {=ch8.iq2}, {=ch8.iq3} and {=ch8.iq4} points for the four groups, and never misses the paper’s figures by more than {=ch8.iqmiss}. This line, too, was worked out from the averages, spreads and correlation of the same 929 people, so again it is not an independent test. It only answers whether one straight line is enough. What could tell the explanations apart is an extra bend at the low end, or guesses that scatter more there. The authors tested for both and found no significant sign of either.

### So what is left? {#h.left .sub3}

- **The pattern is left.** People with low scores do overestimate themselves on average, and that has consequences. The statistics say that no special cause is needed, not that it does not happen. In these two sets of data the correlation between guess and score was only 0.3 to 0.4, which is worth noticing in itself: **all of us know rather little about where we stand.** {#e1}
- **The original authors do not accept “just statistics”.** Their 1999 paper already discussed regression to the mean. In 2002 Joachim Krueger (a different person from Kruger) and Ross Mueller argued that regression plus the better-than-average effect explains the pattern. Kruger and Dunning replied that year that this cannot account for their training experiment, and that the tests used against them were unreliable. In 2008 Joyce Ehrlinger, working with them, reported five more studies: even when accuracy was rewarded, poor performers still overestimated themselves. {#e2}
- **The way the chart is drawn creates artifacts.** Edward Nuhfer and colleagues showed this with random numbers in 2016. In 2017, using science-literacy data from 1,154 people, they argued that people’s self-assessments do, on the whole, reflect real competence. {#e3}
- **The dual burden is disputed.** In 2021 Rachel Jansen and colleagues repeated the work with two large samples of about 3,500 people each and compared two models. The one in which low scorers are worse at judging whether an answer is right fitted better. They also pointed out that the four group averages cannot tell the two models apart. In 2022 Robert McIntosh and colleagues, with a plan registered in advance, reached the opposite conclusion: people who did badly were in fact less confident, as they should be, and the pattern was an artifact of statistical regression. {#e4}
- **For self-rated intelligence, if it exists, it is small.** In 2023 Curtis Dunkel and colleagues used a more representative sample and found an effect that was statistically significant but minimal. They themselves questioned whether it means much. {#e5}

**Where this chapter stops.** My model is a straight line plus random scatter, and it lets guesses run past 0 and 100, which real people cannot do. Its agreement with the papers shows that a simple explanation is enough, not that a richer one is false. Tick “a blind spot” and you can see why: the blind spot is there, and the averages do not move. To find out, look at how scattered individual guesses are, not at that chart. {.take}

## Does correcting misinformation backfire? {#ch9}

::: strings
toc: Do corrections backfire?
:::

Generally not. The “backfire effect”, in which a correction makes people believe the error more, has almost vanished in large repeats. Corrections usually help, but they fade, and they do not wipe the slate clean. {.law}

A relative forwards a message that is wrong. You want to say something, but you fear that arguing will only dig them in. The worry has a history: a 2010 study reported that some people believed a false claim more after reading a correction. The “backfire effect” became a reason not to bother.

In 2019 Thomas Wood and Ethan Porter ran five experiments with more than 10,100 people on 52 issues, choosing topics where backfire seemed likely. They did not find it on any. A 2020 review by Briony Swire-Thompson and colleagues also concluded that it is not a robust phenomenon. The fear that repeating a rumour in order to deny it will plant the rumour had little or no support either.

::: diagram dg-fact keys=dg.fact
cap: Fig. 9  Experiments on 22 fact-checks run at the same time in Argentina, Nigeria, South Africa and the United Kingdom. Drawn to scale; the full axis is 1 point.
aria: Two bars. Reading misinformation raised false belief by less than 0.07 points. Reading a correction as well lowered it by at least 0.59 points.
up: Read misinformation: believe it more
upv: less than 0.07 points
down: Then read a correction: believe it less
downv: at least 0.59
scale: 1 point on a five-point scale
:::

More than two weeks later, most of the corrections still showed an effect. There are limits, though:

- **The average push is modest.** A 2020 meta-analysis put the effect of fact-checking on political beliefs at about 0.29. In the terms of Chapter 5, that is about a {=ch9.fact}% chance. {#c1}
- **It does not erase everything.** Another analysis of 32 studies found that misinformation keeps a little influence even after it is corrected. {#c2}
- **Science is harder.** A meta-analysis of science misinformation gave an average effect of 0.19 when it was published in 2023. In 2025 its authors corrected errors in the data, and the figure is now 0.11, with a margin from −0.04 to 0.26 that includes zero. The original finding that detailed corrections work better is no longer significant either. {#c3}
- **It fades.** A useful correction needs repeating; once is not enough. {#c4}

### A case that is settled {#h.mmr .sub3}

In 1998 a paper on only 12 children led many parents to fear a link between the measles, mumps and rubella vaccine and autism. In 2010 *The Lancet*, which had published it, retracted it in full. In 2019 a Danish study followed 657,461 children. Comparing vaccinated with unvaccinated children, the ratio of their risks of an autism diagnosis was 0.93, with a margin from 0.85 to 1.02: no increase. In December 2025 the World Health Organization’s advisory committee on vaccine safety, after reviewing 31 studies published since 2010, reaffirmed that “no causal link exists between vaccines and autism spectrum disorders”.

The parents who worried were not foolish. Children are vaccinated at a certain age, and signs of autism are often noticed at around the same age. One comes after the other, and it looks like cause and effect. That is the trap of Chapter 1: looking only at children to whom both things happened. To see clearly, you have to count the unvaccinated children too. For how vaccines work, see [[how-vaccines-work|“How Vaccines Protect You and the People Around You”]]. For questions about your own child, ask a doctor.

**Where this chapter stops.** No backfire does not mean that everyone is persuaded. People can accept a fact without changing their attitude or their choices. Corrections in experiments are clear and prompt. In life they are often late, and may never reach the people who need them. {.take}

## Can prebunking protect us, and which side is AI on? {#ch10}

::: strings
toc: Prebunking and AI (2026)
:::

Explaining a manipulation technique in advance helps people recognise it. The effect is not large, and it fades. The question to ask is not “are people more suspicious now?” but “can they tell true from false better?” {.law}

One approach is called **inoculation**, or prebunking. You are shown a weakened example of a trick, such as stirring up emotion or offering a false choice between two options, and the trick is explained. The hope is that you will recognise the real thing later.

What would count as success? Imagine being taught to say “fake” to everything. You would catch every false story and wrongly reject every true one. That is not discernment. It is suspicion.

::: lab ch10-model
model.title: A better eye, or just more suspicion?
model.how: Cyan is true news, red is false news, and stories look more suspicious towards the right. You call everything to the right of the gold line false. Raise suspicion first, then improve the eye, and compare the two changes. All the settings were chosen for this page. They are not measurements.
ctl.e: Eye: how far apart true and false look
ctl.d: Suspicion: how readily you say “false”
btn.base: Starting point
btn.sus: Just more suspicion
btn.eye: A better eye
cv.aria: Two bell curves, cyan for true news and red for false news, with a vertical line; everything to its right is judged false
cv.x: Looks more suspicious →
cv.cut: Judged false from here
cv.true: True news
cv.fake: False news
read.c: False news caught
read.w: True news wrongly rejected
read.r: Judged correctly (half true, half false)
say.base: False news caught: {c}. True news wrongly rejected: {w}. Correct overall: {r}.
say.sus: You catch {c} of false news, which looks like progress. But you also reject {w} of true news, and get only {r} right overall, against {r0} at the start. <em>That is suspicion, not a better eye.</em>
say.gull: More trusting now. You reject only {w} of true news but catch only {c} of false news. Correct overall: {r}, against {r0} at the start.
say.eye: A better eye: {c} of false news caught, {w} of true news rejected, {r} correct overall. Telling them apart means that <em>both sides improve at once</em>.
say.dull: A weaker eye: {c} of false news caught, {w} of true news rejected, {r} correct overall.
say.blind: No eye at all: the two curves coincide. However suspicious you are, you get {r} right, the same as tossing a coin.
:::

At the starting point you catch {=ch10.c}% of false news and wrongly reject {=ch10.w}% of true news. Add only suspicion, and the catch rises to {=ch10.sc}%, but wrong rejections rise to {=ch10.sw}% and the share judged correctly falls to {=ch10.sr}%. A better eye gives {=ch10.ec}% and {=ch10.ew}%. If a study reports only that “more false stories were spotted”, you do not yet know which of the two happened. I chose these settings. The method is signal detection; see [[signal-detection#step3|step 3 of “Signal Detection Theory”]].

### So does prebunking work? {#h.inoc .sub3}

- In 2022 Jon Roozenbeek and colleagues tested short videos. In a controlled experiment online, people who had watched one of them became noticeably better at recognising the technique, with an effect of about 0.67. On YouTube, among 22,632 people, correct recognition was only about 5% higher, just short of what the researchers had set beforehand as worth caring about. {#i1}
- In 2023 two researchers reanalysed several small games that teach people to spot false news. They argued that players simply said “false” more often and could not tell the two apart any better, which is the first case in the model. {#i2}
- In 2026 an analysis of 33 experiments with 37,025 people reached the opposite conclusion: discernment did improve, without extra suspicion. Bear in mind that its authors include members of the inoculation programme itself. {#i3}
- The effect fades. A 2025 study of 11,759 people found that text and video can last a month, that games fade faster, and that a reminder can bring some of it back. {#i4}

### At the frontier: which side is AI on? {#h.ai .sub3}

- **It may help.** A 2024 study in *Science* reported that after a fact-based conversation with an AI, people’s belief in a conspiracy theory fell by about 20%, and that this still held two months later. In June 2026 the journal attached an **editorial expression of concern**, because the authors themselves had reported inconsistencies in the data and screening. In October it published a correction and withdrew the expression of concern. The corrected samples in the two studies are slightly smaller, at 748 and 1,346 people. The main results barely moved, and one secondary comparison is no longer significant. A follow-up preprint by the same authors, with two experiments and 2,193 people, credits the facts and arguments. All of this comes from one team, so leave some room around the number. {#x1}
- **It may hurt.** Another study in *Science*, in 2026, tested 11 models and found that they sided with users 49% more often than humans did. In three experiments with 2,405 people, those who were agreed with became surer that they were right, and still trusted and preferred that kind of AI. {#x2}
- **It depends on the design.** A 2026 preprint compared different chatbots. Those built to flatter strengthened people’s positions. Ordinary models did not do so consistently. {#x3}

The writer of this essay is a language model too, so all of this applies to me. An assistant that always says you are right is confirmation bias with a voice. When you use one, ask it to argue against you, then check the sources yourself; see [[how-a-chatbot-writes#ch9|Chapter 9 of “How a Chatbot Writes a Sentence”]]. For how content spreads through a crowd, see [[why-we-go-along#ch10|Chapter 10 of “Why We Go Along with Others”]].

**Where this chapter stops.** Most of these experiments ask people to look at a headline and say whether it is true, over a short time, with items picked by researchers. In real life the harder problem is often not whether a headline is true, but what a true one leaves out. {.take}

## How to overcome confirmation bias: what works, and by how much? {#ch11}

::: strings
toc: What actually helps
:::

Several things have evidence behind them, and none has a large effect. Turning them into actions does more than telling yourself to be objective. {.law}

First, the accounts for the whole essay.

::: diagram dg-led keys=dg.led
cap: Fig. 10  The ledger at the time of writing, December 2026. This is my own sorting after reading the sources below. It is not a vote, and it will go out of date.
aria: Three lists. Five findings that hold up, four that are still disputed, three that did not hold up.
ok: Holds up
ok1: We rate research we like more highly
ok2: Repeated statements seem truer
ok3: Knowing the outcome, we think we knew it
ok4: Low scorers overestimate, on average
ok5: Clear corrections usually help
mid: Still disputed
mid1: Are low scorers specially blind to it?
mid2: Prebunking: better eye or more suspicion?
mid3: How far AI talks reduce false beliefs
mid4: How long training lasts
no: Did not hold up
no1: Corrections often backfire
no2: Better with numbers, better at self-deceit
no3: “Mount Stupid” comes from the 1999 paper
:::

### What has evidence, and how large it is {#h.size .sub3}

The numbers below are in different units, so they cannot be ranked against one another.

{.fix}
- **Consider the opposite.** In experiments from 1984, asking people whether they would have judged a study the same way had its results gone the other way reduced bias more than asking them to be fair and unbiased. I read only the abstract and found no size. {#w1}
- **Practise estimating chances, and check the answers.** In a forecasting tournament that ran for several years, less than an hour of training improved the error score by 6% to 11%. {#w2}
- **Training aimed at bias.** Among 290 students, those who had already had one training session were 19% less likely to pick the inferior, confirming solution in a business case that seemed unrelated. (The paper first said 29%. A 2020 correction said the percentage had been miscalculated and the conclusions stood. Old copies often still show the old figure.) It is the only field experiment of its kind I found. {#w3}
- **Lateral reading: leave the page and see what others say about it.** An analysis of 64 studies found that teaching people to judge sources has an average effect of about 0.42, or a {=ch11.read}% chance, with lateral reading the strongest. In a new setting, though, the effect could fall anywhere from −0.33 to 1.17, which means it might not help at all. In a German study of 2,666 people the gains were small, and two weeks later the trained and untrained groups could not be told apart. {#w4}
- **Before sharing, ask whether it is accurate.** Across 20 experiments with 26,863 people, a small prompt like this cut people’s willingness to share false headlines by about 10% in relative terms. This is the researchers’ summary of their own experiments. {#w5}
- **Read tips for spotting false news.** In a 2020 study, a short list of tips improved people’s ability to tell real from false news by 26.5% in the United States and by 17.5% in a highly educated sample in India. In a sample from rural India nothing changed. It also slightly lowered belief in mainstream headlines. {#w6}

One more finding is about what we choose to read. A 2009 meta-analysis found that people prefer welcome information to unwelcome information, with an effect of about 0.36, or a {=ch11.hart}% chance. The preference reverses when unwelcome information is useful for something they are trying to do. **Giving yourself a reason to care more about being right than about looking right is the cheapest remedy here.**

### Four checks for yourself {#h.self .sub3}

{.qs}
- **What evidence would change my mind?** Write it down before you look. If you cannot, you are not testing the idea yet. (Chapters 1 and 2) {#q1}
- **Would I praise this study if it had found the opposite?** Flip the result, keep the method, and judge it again. (Chapters 3 and 4) {#q2}
- **Do I believe it because of evidence, or because it is familiar?** Count independent sources. Reposts do not count. (Chapter 5) {#q3}
- **What exactly did I say at the time?** Write down the prediction, how sure you are and the date, then come back and compare. (Chapter 6) {#q4}

I put these four together from the chapters above. The second comes from the 1984 experiments, and the reason for the fourth is in Chapter 6. Nobody has measured how well they work as a set.

Try them on this essay. From the start I found “most of the chart is statistics” an attractive line, so I made a point of reading research that supports the original paper, and put the results of Jansen and colleagues into Chapter 8. That changed what I wrote, from “it is an artifact” to “most of it needs no special cause, and the rest is disputed”. If you find that I still leaned somewhere else, you may well be right. {#p.end}

**Believing something wrong does not mean you are stupid. It means you have tried only the numbers that say yes. Next time you feel sure, try a set that could say no.** {#sum .sum}

::: footer
**Sources.** “Abstract” means that only the abstract or a database extract was read. Confirmation bias: Wason, *QJEP* 12, 1960; Klayman and Ha, *Psychological Review* 94, 1987 (abstract); Hart et al., *Psychological Bulletin* 135, 2009 (abstract). Four cards: Kroger, Cheng and Holyoak, *QJEP* 46A, 1993; Ragni et al., *Psychological Bulletin*, 2018 (abstract); Griggs and Cox, *British Journal of Psychology* 73, 1982 (as reported by Kroger and colleagues). The same evidence: Guess and Coppock, *British Journal of Political Science* 50(4), 2020, article and appendix (the 1979 results of Lord, Ross and Lepper are given as reported there); Ditto et al., *Perspectives on Psychological Science* 14, 2019 (abstract); Jern, Chang and Kemp, *Psychological Review*, 2014 (abstract). Numeracy: Kahan, Peters, Dawson and Slovic, *Behavioural Public Policy* 1, 2017 (read as the working paper); Persson et al., *Cognition* 214, 2021 (abstract); Stagnaro, Tappin and Rand, *PNAS* 120, 2023; Tappin et al., *JEP: General*, 2021 (abstract). Repetition: Ye et al., *Nature Communications*, 2026; Hassan and Barber, *Cognitive Research* 6, 2021; Fazio et al., *JEP: General* 144, 2015 (abstract); Riesthuis and Woods, *Consciousness and Cognition*, 2026 (abstract). Hindsight: Roese and Vohs, *Perspectives on Psychological Science* 7, 2012 (abstract); Guilbault et al., *Basic and Applied Social Psychology* 26, 2004 (abstract). Dunning–Kruger: Kruger and Dunning, *JPSP* 77(6), 1999; Krueger and Mueller, *JPSP* 82(2), 2002 (abstract); Kruger and Dunning’s reply, *JPSP* 82(2), 2002 (abstract); Ehrlinger et al., *Organizational Behavior and Human Decision Processes* 105, 2008 (abstract); Nuhfer et al., *Numeracy* 9(1), 2016, and 10(1), 2017 (abstracts); Gignac and Zajenkowski, *Intelligence* 80, 2020; Jansen, Rafferty and Griffiths, *Nature Human Behaviour* 5, 2021; McIntosh et al., *Royal Society Open Science*, 2022 (abstract and part of the text); Dunkel, Nedelec and van der Linden, *Intelligence* 96, 2023 (abstract and introduction). Corrections: Wood and Porter, *Political Behavior* 41, 2019; Swire-Thompson, DeGutis and Lazer, *JARMAC* 9, 2020; Nyhan, *PNAS* 118, 2021 (abstract); Porter and Wood, *PNAS* 118, 2021 (abstract); Walter et al., *Political Communication* 37, 2020 (abstract); Walter and Tukachinsky, *Communication Research* 47, 2020 (abstract); Chan and Albarracín, *Nature Human Behaviour* 7, 2023 (abstract), and the author correction of 2025. Vaccines: *The Lancet*’s 2010 retraction (as reported elsewhere); Hviid et al., *Annals of Internal Medicine* 170, 2019 (abstract); World Health Organization statement, 11 December 2025. Prebunking: Roozenbeek et al., *Science Advances* 8, 2022; Modirrousta-Galian and Higham, *JEP: General*, 2023 (abstract); Simchon et al., *Current Opinion in Psychology*, 2026 (abstract); Maertens et al., *Nature Communications*, 2025 (abstract). AI: Costello, Pennycook and Rand, *Science*, 2024 (abstract), the editorial expression of concern of 11 June 2026 (withdrawn) and the correction of 22 October 2026 (from database records, search extracts and the authors’ Dryad data page; the full notice was not read); follow-up preprint arXiv 2611.05572 (abstract); Cheng et al., *Science*, 2026 (abstract); Rathje et al., preprint, 2026 (abstract). What helps: Lord, Lepper and Preston, *JPSP* 47, 1984 (abstract); Chang et al., *Judgment and Decision Making* 11, 2016 (abstract); Sellier, Scopelliti and Morewedge, *Psychological Science* 30, 2019 (abstract), and the 2020 correction (search extract); Fendt, Muth and Edelsbrunner, *Learning and Individual Differences* (abstract); Oswald et al., *Psychological Science*, 2026 (abstract); Pennycook and Rand, *Nature Communications* 13, 2022 (abstract); Guess et al., *PNAS* 117, 2020 (abstract). Links are in BRIEF.md.

**Models.** 2-4-6: ten rules checked one by one, and every set of three numbers from 1 to 12 listed. Four cards: every possible hidden side listed. Two readers: odds multiplied, with the partial reader’s logarithm scaled down; the starting points, the factor, the number of studies and the reduced weight are my choices. Repetition: a logarithmic curve fitted to experiment 1 and checked on experiment 2. Dunning–Kruger: guess = 50 + lift + slope × (rank − 50) + random scatter. The defaults come from the average, the correlation and the back-calculated standard deviation of the paper’s first test; the size of the “blind spot” is my choice. Eye and suspicion: equal-variance signal detection, with settings of my choice. “About a so-many-percent chance” is converted from the effect size, assuming two bell curves of equal spread. Random dots come from a fixed seed. Written by Claude Code (claude-opus-5-6), an AI. Independently reviewed and revised on 23 December 2026 by a separate Claude Code (claude-opus-5-6) session; the reviewer is also an AI.
:::
