---
lang: en
title: What Makes a Story Suspenseful, and Do Spoilers Ruin It? · a hands-on essay
desc: What makes a story suspenseful? Not ignorance, but a belief about to move. Try five models, and see what experiments found when readers were given spoilers.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pt: {v} points
u.up: +{v} points
u.dn: −{v} points
g.est: Established
g.demo: Demonstrated
:::

# What Makes a Story Suspenseful, and Do Spoilers Ruin It? {#hero}

::: strings
kicker: Arts · Story · A hands-on essay
:::

The story stops here: her hand is already on the lid.<br>Why do you want to read on? {.sub}

Because what you believe is about to move, and it could go either way. **Suspense isn't the same as not knowing. One way to measure it asks how far the next scene could swing your belief. Surprise is how far the last one just did. A spoiler uses up a good part of that swing, but whether people like a story depends on more than swing, and the experiments disagree. In 2011 one team found that readers liked spoiled stories more; most studies by other teams since have found no difference, or slightly less enjoyment.** Chapters 1 and 2 separate suspense from surprise and turn both into numbers. Chapter 3 asks why people who know the ending still tense up. Chapters 4 and 5 are about even odds and plot twists, and chapter 6 is about spoilers. Chapter 7 looks at the bomb under the table, chapter 8 at the cliffhanger as Chinese storytellers practised it, and chapter 9 at sport. Chapter 10 lists what nobody knows yet, and chapter 11 has some questions for people who write. {.lead}

This essay was written by an AI. The small stories in it are my own; no novel or film is retold. Each model works out one thing only, how the beliefs of an ideal reader change. **It has measured nobody's feelings and can't promise a good story.** Beside each model I say which numbers come from papers and which I chose. Evidence is graded in two steps: <span class="g g1">Established</span> means many studies agree, <span class="g g2">Demonstrated</span> means one or two studies have seen it. For some papers I read only the abstract, or somebody else's account, and I say so in the text or at the end. {.note}

## What is the difference between suspense and surprise? {#ch1}

::: strings
toc: Suspense or surprise?
:::

The same events feel different depending on which part you are told first. Show the danger and hold back the result, and you have suspense. Hide the danger and then uncover it, and you have surprise. {.law}

It is Grandpa's birthday. There are three ways to tell what happened.

**One.** Nell carried the cake into the living room and somebody turned off the lights. She lifted the cover. Under it sat a cat, with cream all over its whiskers. {#va}

**Two.** The kitchen was empty. The cat nosed up the edge of the cake cover and slipped in underneath. Nell came back and picked up the tray. It felt a little heavier than before, but she thought no more about it. In the living room Grandpa had already put on his paper hat. Somebody turned off the lights. Nell's hand was on the cover. {#vb}

**Three.** When the lights came back on, Grandpa's paper hat was hanging from the lamp and there was cream on the end of every nose. A line of small white paw prints ran across the carpet and up to the windowsill. {#vc}

It is one set of events: the cat gets in, the tray goes out, the cover comes off. The first version makes you jump, the second makes you hold your breath, and the third makes you want to know what on earth went on.

::: diagram dg-order keys=dg.order
cap: Figure 1. One set of events, three ways of telling it. 1 is the cat getting in, 2 the tray going out, 3 the cover coming off. The question mark means that the teller lets you see a piece is missing. A sketch.
aria: Three rows of small pictures. The first, surprise, shows a covered plate, then a cat bursting out, and only then the cat getting in. The second, suspense, follows the order of events. The third, curiosity, starts with a question mark, then the cat bursting out, and at the end the cat getting in
a: One: surprise
b: Two: suspense
c: Three: curiosity
k: Arrows: order told. Numbers: order it happened
:::

In 1982 the psychologists William Brewer and Edward Lichtenstein put this very clearly. **The order in which things happen** is one thing, and **the order in which they are told** is another. Change the second and leave the first alone, and the same events can produce surprise, suspense or curiosity. For surprise, you leave out something crucial without letting on that anything is missing. For curiosity, you leave it out and let the reader notice the gap. For suspense, you put the cause on the table early and the result a good way further on.

They tested this by stopping readers at fixed points and asking for ratings. In stories told for suspense, the suspense ratings climbed and then dropped when the result came. Stories with such a rise and fall were liked better than flat ones, and stories that resolved it better than ones that didn't. <span class="g g2">Demonstrated</span> The authors add that content, characters and style matter to liking as well; the order of telling is only part of it.

None of the three is better than the others, and many stories use them all. I separate them because the models further on can compute the first two and not the third. {.take}

## Can “I don't know yet” be a number? {#ch2}

::: strings
toc: Turning “not yet” into a number
:::

Draw a line for how likely you think something is. Suspense is how far the line could swing at the next step, and surprise is how far it just moved. One looks ahead, the other looks back. {.law}

Fog is coming in, and the wick in the island lighthouse has just burned through. Tess wraps a new one in oilcloth, tucks it inside her coat and rows out alone.

Will the light be lit before dark? You probably have a rough idea, say fifty-fifty. In the next scene she may find the buoy, or lose an oar, and your estimate goes up or down with it. Changing an estimate when news arrives has its own arithmetic ([[bayes-updating#step1|Bayesian updating]]).

In 2015 three economists, Jeffrey Ely, Alexander Frankel and Emir Kamenica, gave exact definitions. **The greater the variance of the next moment's belief, the more suspense; the further the present belief is from the last one, the more surprise.** I follow the version they use most and take the square root of the variance, which is the [[what-standard-deviation-means#ch4|standard deviation]]. Beliefs are given in percent, so suspense and surprise are both in points.

“Surprise” has another measure too, based on how unlikely a thing was, using the logarithm of its probability ([[entropy#step1|step 1 of the essay on entropy]]). That isn't the one used here. Here it is only the distance the belief moved.

::: lab ch2-model
model.title: One scene, two ways it can go
model.how: The taller the blue band, the more suspense. Look at the default first. Then drag “Bad news would take off” to 0 and see where the suspense goes. “Play this scene” moves the story on one step, and the new estimate is where the next scene starts. All three sliders are yours to set, but you can't choose the chance of good news: it follows from the other three. Anything past 0% or 100% is cut off.
ctl.p: Will it be lit? You say
ctl.u: Good news would add
ctl.d: Bad news would take off
btn.go: Play this scene
btn.zero: Start again
cv.aria: On the left, a gold line shows the estimate so far. On the right, two dashed lines lead to the two ways the next scene can go, and a blue band between them shows the size of the suspense
cv.y: The light will be lit (%)
cv.g: {v} good
cv.b: {v} bad
cv.now: now
cv.next: next
read.s: Suspense
read.q: Chance of good news
read.j: Average surprise to come
say.open: Good news would move it {u} points and bad news {d}. The suspense is <em>{s} points</em>.
say.one: If one side can't move it, the other can't really happen either. The suspense is <em>0</em>: this scene has nothing to tell you.
say.end: The answer is in, and no further scene can move it. The suspense is <em>0</em>.
say.good: The news was good. The estimate went from {a}% to {b}%, a surprise of <em>{j} points</em>.
say.bad: The news was bad. The estimate went from {a}% to {b}%, a surprise of <em>{j} points</em>.
:::

Two things are worth noticing.

First, **the chance of good news isn't yours to pick**. If good news can only lift the estimate a little while bad news would drop it a long way, then good news must come more often. Today's estimate already takes into account everything you might hear tomorrow, so tomorrow's must average out to today's. If it didn't, you should have changed your mind already. Mathematicians call a sequence like this a **martingale**.

Second, when there are only two ways to go, the suspense in this model is the two distances multiplied together, then square-rooted. If good news moves it {=ch2.u} points and bad news {=ch2.d}, the suspense is {=ch2.s}. If either distance is zero, so is the suspense. That is why “the hero is bound to win” is as empty of suspense as “the hero is bound to lose”.

The ruler leaves out two things that matter. One is **caring**: put somebody you care nothing about in Tess's boat, and the odds stay the same, and so does the suspense it reports, but you would hardly hold your breath. The other is **time**: a scene may last three seconds or three minutes, and it still counts as one step. Nor do real readers keep percentages in their heads. It shows how a clear-headed person ought to change an estimate. It doesn't take anyone's pulse. {.take}

## Why does it still grip you when you know the ending? {#ch3}

::: strings
toc: Why it grips when you know the end
:::

By the arithmetic of the last chapter, somebody who knows the ending should feel no suspense about it. Yet many people tense up all over again. The contradiction has a name, and no agreed solution. {.law}

You are telling a child the story of Tess for the twentieth time. When the oar goes into the water, a hand still tightens on your sleeve. The child knows perfectly well that the light will be lit.

Philosophers call this **the paradox of suspense**. Each of the three sentences below sounds right on its own. Together they can't be.

::: diagram dg-three keys=dg.three
cap: Figure 2. The paradox of suspense. Any two of these can be true, but not all three. After the entry of that name in the Stanford Encyclopedia of Philosophy.
aria: Three boxes, reading: suspense needs uncertainty; if you know the ending you aren't uncertain; people who know the ending feel suspense. Underneath: at least one of them has to go
a: Suspense needs uncertainty
a2: If it's settled, what is there to fear?
b: Know the ending, and you aren't uncertain
b2: I've read it. The light gets lit.
c: People who know the ending feel suspense
c2: And yet I grabbed your sleeve
k: At least one of the three has to go
:::

Which one you give up decides which camp you belong to:

- **Give up the first.** Noël Carroll thinks you needn't be truly uncertain; it is enough to hold in mind that things might turn out otherwise. Aaron Smuts thinks the key is helplessness: you want to shout a warning, and she can't hear you. {#s1}
- **Give up the second.** Richard Gerrig thinks that when you are deep in a story, your knowledge of the ending is out of reach for the moment, and each moment feels like the first time. {#s2}
- **Give up the third.** Robert Yanal thinks that what people feel the second time is really anticipation, and that they mistake it for suspense. {#s3}

Each camp has been offered counterexamples. What about experiments? In 2018 Pablo Delatorre and colleagues in Spain had 68 students read versions of one short story, twice each, and rate the suspense passage by passage on a nine-point scale. On the first reading, those who had been told the ending gave lower ratings, 4.1 against 4.8 (that is all versions together; in the shorter one they were slightly higher). On the second reading, though, ratings were **higher** overall than on the first, 4.9 against 4.5. <span class="g g2">Demonstrated</span> That is one story and one group of students. It does show that knowing may take away some of the suspense without taking all of it.

There is a simpler possibility too, which fits with any of the camps: you have more than one question in mind. “Will the light be lit?” has its answer. “How did she do it?”, “Will she catch cold?” and “What will her father say?” don't. Chapter 6 puts a second question into the model. This is my addition, not a finding of those papers.

A child who begs for the twentieth telling may also be after something else: guessing what comes, and seeing it come. Part of the fun babies find in peekaboo seems to lie there too ([[why-babies-love-peekaboo#ch1|chapter 1 of the essay on peekaboo]]). That is the pleasure of being proved right, which isn't suspense.

Here the model of chapter 2 plainly fails. It gives zero to a person who knows the ending, and people report something other than zero. What it is missing is exactly what this chapter is about. {.take}

## Is there most suspense when the odds are even? {#ch4}

::: strings
toc: Are even odds the most gripping?
:::

Even odds leave the most room to swing. Room isn't suspense, though: if the next scene reveals nothing, fifty-fifty is as dull as anything else. {.law}

Two games of tug-of-war. In one, the red ribbon hangs dead centre and nobody has gained an inch for ten minutes. In the other, one team is a hand's breadth from losing and the coach is drawing breath for the last “heave!”. During which one would you rather not blink?

Take the room first. If the very next scene gives the answer, the suspense depends only on your estimate now:

::: diagram dg-half keys=dg.half
cap: Figure 3. The most suspense one scene can hold, when that scene settles the matter. Drawn to scale as √(p(1−p)). The gold points are an even chance and a one-in-ten chance.
aria: An arch, highest in the middle, where at 50 it reaches 50. At 10 it reaches 30, and at both ends it falls to 0
x: Chance of a good ending, before you know (%)
y: Suspense (points)
:::

At even odds the suspense is {=ch4.half} points. With only a one-in-ten hope it is still {=ch4.ten}, six tenths as much. A slim hope is a long way from no story.

Now the next scene. In the deadlocked game, the next minute will probably be deadlocked too, so the estimate hardly moves and the suspense is close to zero. In the other, the next heave decides it. You can go back to the model in chapter 2 and try both: set the estimate to 50 with 2 points either way, then to 10 with 90 up and 10 down.

The 2015 paper also finds that, on its definition, starting from even odds gives the most room overall. So the old advice to match the hero against an equal makes sense, as long as you remember that it is about **room**, and doesn't say **when to use it**.

There are other views. One line of research finds that the likelier a bad end for the side you care about, the tenser people get (I know this from a later paper's account). If so, the tensest odds aren't even; they are long. In the card experiment of chapter 9 there are people of both kinds. {.take}

## Where should a plot twist go? {#ch5}

::: strings
toc: Where should a plot twist go?
:::

One question comes with a fixed budget of swing. Telling the answer early, late or bit by bit changes how the budget is spent, not how large it is. {.law}

Tess's story has seven scenes. You could say in the first that the light gets lit and spend the rest on rowing. You could keep it back until the seventh. Or you could let out a little in each.

How big is the budget? Square the suspense of every scene, add the squares up, and average over all the ways the telling might go. The result is **always the same**: the opening estimate times one minus itself, which at even odds is 0.25. The reason is the one behind [[random-walks#ch2|adding variances in a random walk]]. You can't tell in advance which way your estimate will step, and the variances of steps like that simply add. The only condition is that the answer comes out in the end.

The budget is fixed, but there is an art to spending it. Suspense goes by the square root, so spending it all at once is a poor bargain and spreading it out is a good one.

::: lab ch5-model
model.title: One budget, five ways to spend it
model.how: Try the five ways of telling in turn. Watch the two averages change and the third number stay put. “Tell it again” takes another path; the dashed grey lines are where a scene might have gone instead. In “a clue in every scene” a clue is right seven times in ten, which is my setting. “Most suspense” and “most surprise” are worked out by the paper's method. Most means most on this ruler, not best written.
ctl.k: How it is told
opt.first: Tell at once
opt.last: Hold to the end
opt.clues: A clue in every scene
opt.even: Most suspense
opt.jolts: Most surprise
ctl.t: Scenes
ctl.p: Opening estimate
btn.again: Tell it again
cv.aria: Above, a gold line shows the estimate after each scene and dashed grey lines the way not taken. Below are two rows of bars, blue for the suspense of each scene and red for its surprise
cv.y: The light will be lit (%)
cv.s: Suspense
cv.j: Surprise
read.s: Total suspense, average
read.j: Total surprise, average
read.b: Budget spent
u.t: {v}
say.first: The first scene spends the lot, and nothing after it can move. This time: suspense <em>{s} points</em>, surprise <em>{j} points</em>.
say.last: Nothing gets out until the last scene spends the lot. This time: suspense <em>{s} points</em>, surprise <em>{j} points</em>. On average it comes to the same as telling at once.
say.clues: Any clue may be wrong, so the estimate wanders. This time: suspense <em>{s} points</em>, surprise <em>{j} points</em>.
say.even: Every scene holds the same suspense. This time the total is <em>{s} points</em>, and it will be the same however often you retell it. The surprise, <em>{j} points</em>, changes.
say.jolts: Some paths jolt you again and again, and some are over early. This time: suspense <em>{s} points</em>, surprise <em>{j} points</em>.
:::

Take the default, seven scenes from even odds. Telling all at once, at the beginning or at the end, gives {=ch5.one} points of suspense in total, the least there can be from even odds. A clue in every scene averages {=ch5.clues}. The plan with the most suspense gives {=ch5.even}.

What does that plan look like? The estimate leans further and further to one side, and in every scene there is some chance of a twist.

::: diagram dg-twist keys=dg.twist
cap: Figure 4. The plan with the most suspense, over seven scenes, drawn to scale from the formula. The estimate is always on the upper line or the lower one. Red arrows are twists: later ones reach further, and are drawn thinner because they are rarer.
aria: From the middle, gold lines run up towards 100 and down towards 0. Three red arrows cross from the upper line to the lower, each longer and thinner than the one before
x: after scene number
k: twists
:::

Twists get **rarer as they get bigger**. In scene two there is a {=ch5.t2}% chance of one, and it crosses {=ch5.j2} points. In scene six the chance is only {=ch5.t6}%, and it crosses {=ch5.j6}. That is the shape of a good many detective stories, and here it falls out of a definition. Nobody told the model what a detective story is.

The plan with the most surprise is different. It takes risks: some of its stories are finished halfway through, and that is the price of others that turn over and over. There is a catch in this. If an author published only the wildest ones, readers would soon learn that early clues can't be trusted, because it all flips at the end. Then the clues stop working, and the twist no longer startles anyone. **For a twist to shock, some stories have to go without one.**

“Most” here holds only for this ruler. It doesn't know that scene three is beautifully written or that scene five drags. The authors themselves point out that by this measure more scenes always means a bigger total, whereas a real story can be too long. {.take}

## Do spoilers ruin a story? {#ch6}

::: strings
toc: Do spoilers ruin a story?
:::

A spoiler does use up suspense. Whether a story with its suspense used up is less enjoyable is another matter: experiments disagree, and the differences are mostly small. {.law}

A friend taps you on the shoulder. “She gets it lit in the end.” You reach for your ears, too late. How much have you lost?

Start with the accounts. A spoiler is a piece of news as well, and what it uses up is the budget of chapter 5. If your friend is completely reliable, the budget for “will it be lit?” goes in one stroke. If your friend has only seen the trailer and is mostly guessing, some is left.

::: lab ch6-model
model.title: How much did the spoiler use up?
model.how: The default is a friend who is right nine times in ten and gives away only the ending. Drag that to 100%, then switch to “the ending and how”. Each bar is the budget of one question: violet went the moment you heard the spoiler, blue is left for the story. “How is it done?” is a second question that I added. It is counted separately and also starts at even odds. The rest of the story is assumed to have eight scenes, told for the most suspense.
ctl.w: They gave away
opt.end: Only the ending
opt.both: The ending and how
ctl.r: They are right this often
ctl.p: You thought before
cv.aria: Two bars, the upper for whether the light is lit and the lower for how it is done. The violet part of each was used up by the spoiler, the blue part is left for the story
cv.end: Will it be lit?
cv.how: How is it done?
cv.spent: spoiler used it
cv.left: still left
read.y: They say “lit”: you go from
read.a: Suspense left, “will it?”
read.h: Suspense left, “how?”
u.to: {a}% to {b}%
say.noise: Being right half the time is tossing a coin. You have learned nothing, and nothing is used up.
say.end: The budget for “will it?” is down to {l}%, but the suspense it can still make is <em>{k}%</em> of what it was. “How?” is untouched.
say.sure: “Will it?” has no suspense left. What the story still has is <em>“how?”</em>
say.both: Both questions have leaked. Each can still make <em>{k}%</em> of the suspense it could before.
say.all: Both questions are answered, and in this model <em>nothing is left</em>. Real readers often don't feel that way.
:::

One number here surprised me. A friend who is right nine times in ten uses up nearly two thirds of the budget, yet leaves {=ch6.k90}% of the suspense. One who is right seven times in ten leaves {=ch6.k70}%. And neither figure depends on what you thought beforehand. The square root is behind this too. Only a completely reliable spoiler brings one question down to zero.

The three economists are blunt: “spoilers are bad”. On their definition, a story that starts from even odds has the least suspense and the least surprise when everything is told at once. But what they measure is swing, not liking. For liking you have to ask readers.

In 2011 Jonathan Leavitt and Nicholas Christenfeld, of the University of California, San Diego, gave short stories to 819 students. Some first read a paragraph that gave the game away, and some went straight in.

::: diagram dg-lc keys=dg.lc
cap: Figure 5. The 2011 experiment: how much readers liked three kinds of short story, out of 10, drawn to scale. In all three, those who read a spoiler first liked it a little more. Data: Leavitt and Christenfeld, 2011.
aria: Three pairs of bars. Stories with a twist, 6.20 against 5.79; mysteries, 7.29 against 6.60; literary stories, 5.50 against 5.03. The spoiled version is higher each time
twist: Stories with an ironic twist
mystery: Mysteries
literary: Literary stories
s: ■ spoiler first
u: ■ no spoiler
:::

The spoiler helped. The authors suggest that knowing where a story is going makes it easier to put the pieces together. In 2013 they found the effect again themselves (second-hand). The 2011 result was widely reported, often as “science proves that spoilers are good for you”. The paper is more careful. The differences are small, with effect sizes of 0.18 to 0.34. The same paragraph worked into the story as its opening made **no** difference. And the readers were all students at one university, reading stories of about 1,400 to 4,200 words, not a series they had followed for three years.

Later studies didn't go the same way:

::: diagram dg-later keys=dg.later
cap: Figure 6. What several experiments concluded about liking. For the later ones I follow the review in the 2025 paper; for 2015 I also read the abstract. Only the direction is shown, and the list isn't complete.
aria: Three boxes. Liked more: 2011, 819 people; 2013, the same team. No clear difference: 2025, 326 people; 2019, for short stories; one study of 2016. Liked less: 2015, 412 people; another study of 2016
up: Liked more when spoiled
up1: 2011 (819 people)
up2: 2013 (the same team)
flat: No clear difference
flat1: 2025 (326 people)
flat2: 2019 (for its short stories)
flat3: 2016 (Rosenbaum and Johnson)
down: Liked less when spoiled
down1: 2015 (412 people)
down2: 2016 (Levine and colleagues)
:::

The 2015 study had 412 participants, who found the unspoiled stories more fun, more suspenseful and more moving (abstract). In 2025 William Levine and Savannah Raines had 326 students read three stories each. Spoilers had no visible effect on liking, on suspense or on how moving the stories were. Having gone through the earlier work, they write that the 2011 result **has not been independently replicated** and looks like an outlier. <span class="g g2">Demonstrated</span> (on every side)

Perhaps the results differ because “a spoiler” isn't one thing. Some give only the theme, some the ending, some the whole route. In one study, which used a short film, giving away the ending alone did no clear harm, while giving away how it came about did (second-hand). Yet the spoilers that lowered enjoyment in 2015 and 2016 gave away endings too. There is no rule to be had here so far.

So a spoiler probably won't ruin a story, and on average it changes little; that it does you good has not been shown either. An average doesn't bind you. If you hate spoilers, no experiment says you are wrong, and other people should still ask before they speak. {.take}

## The bomb under the table: tell the audience, or keep it secret? {#ch7}

::: strings
toc: The bomb under the table
:::

Keep it secret and you get one jump. Tell the audience but not the characters, and you get a long stretch of held breath. The difference is that audience and characters have two different lines in their heads. {.law}

The director Alfred Hitchcock had a famous example, which he gave François Truffaut in their book of interviews. Some people are chatting round a table, and there is a bomb underneath. If the audience doesn't know, it goes off, and they get, in his words, “fifteen seconds of surprise”. If they have seen the bomb, and can see the clock on the wall, the same small talk becomes gripping, because they are longing to shout a warning, and they get “fifteen minutes of suspense”. He concludes that you should tell the audience whenever you can, unless the twist at the end is itself the high point. (The quotation is on page 52 of the 1967 edition; I read it as quoted by the film scholar David Bordwell.)

The idea wasn't his alone, and Bordwell has traced where it came from. In 1767 the German critic Gotthold Lessing was already scoffing at “the paltry pleasure of a surprise”. He also quotes the Frenchman Denis Diderot: by keeping his secret the poet gains one short surprise, when he could have kept us uneasy for a long time by not making a secret of it.

::: diagram dg-table keys=dg.table
cap: Figure 7. The reader can see through the cover. The guests can't. A sketch.
aria: A table with three guests, one in a paper hat. The cake cover on it is drawn with a dashed line and has a cat inside; an arrow runs from the words “you can see it” to the cat
r: You can see it
g: The guests see a cake
g2: One table, two estimates
:::

I have swapped the bomb for the cat of chapter 1. There are fifteen minutes to go before the cake is cut. In any of them a guest may notice the cover moving and show the cat out. If nobody does, the time comes, the cover is lifted, and out it leaps.

::: lab ch7-model
model.title: There is a cat under the cover
model.how: Drag “when the reader is told” from the start later and later, all the way to “never”, and compare the suspense with the jump at the end. Then drag the chance of being noticed to 0. What is drawn is the path on which nobody ever notices. The fifteen minutes, the reader's first suspicion of 2% and guests who suspect nothing are my settings.
ctl.t: When the reader is told
ctl.n: Chance a minute it's noticed
cv.aria: A gold line shows how likely the reader thinks it is that the cat will leap out. A dashed green line shows the guests' estimate, flat along the bottom until it jumps at the end. Blue bars below give the suspense of each minute
cv.r: Reader: it will leap out (%)
cv.g: Guests' estimate
cv.s: Suspense, minute by minute
cv.x: Minutes
read.s: Suspense over 15 minutes
read.j: The last minute moved it
read.g: Reader ahead of guests, average
u.min: minute {v}
u.never: never
say.never: The reader is as much in the dark as the guests. All is calm, and then the last moment moves it <em>{j} points</em>.
say.start: Told at the very start, the reader begins at {b}% and climbs as long as nobody notices. The suspense over fifteen minutes adds up to <em>{s} points</em>, and the final jump is {j}.
say.mid: Told with {m} minutes to go, the reader is at {b}% straight away. From there the suspense adds up to <em>{s} points</em>, and the final jump is {j}.
say.doom: Nobody can possibly notice, so once told, the reader knows how it ends. This ruler puts the suspense at <em>0</em>.
:::

Told at the start, and as long as nobody notices, the reader gets {=ch7.told} points of suspense in all, and the last minute moves the estimate only {=ch7.toldj}. Never told, the reader gets {=ch7.un} points of suspense, and a last jump of {=ch7.unj}. That is the direction Hitchcock described. (The points come from my settings. They don't convert into his fifteen minutes and fifteen seconds.)

Now the other slider. If the chance of being noticed is 0, the suspense is 0 too: the cat is certain to leap out, and there is nothing to wonder about. If the chance is too large it doesn't work either, because the reader thinks it will probably be all right. With my settings, along the path where nobody notices, the total is greatest at about {=ch7.best}% a minute. **There has to be a way out that could really work, or the reader won't bother hoping for it.**

Films can also change how long the fifteen minutes feel. Cutting back and forth between the clock, the cover and Grandpa's face stretches the time, and shots that get shorter and shorter wind people up (see [[how-film-editing-works#ch8|chapter 8 of the essay on film editing]], on montage, and [[how-film-editing-works#ch9|chapter 9]], on shot length).

Some stories with a fixed end leave people breathless all the same. Tragedies often tell you the ending at the start. What you feel then is closer to dread, or pity, and this model has nothing to say about it. {.take}

## Why does every episode stop at the worst moment? {#ch8}

::: strings
toc: Why episodes end on a cliffhanger
:::

A storyteller who wants you back tomorrow stops where your estimate is about to move. The cliffhanger is an old craft, and Chinese storytellers had a set phrase for it. {.law}

Tess has lost an oar. Somewhere in the fog, a voice is calling her name. And that's all for tonight. Go to sleep.

Naturally the child won't hear of it. If you had stopped just after Tess finished her sandwich, those eyes would be closed by now.

Old Chinese novels end chapter after chapter with the same words: “If you don't know what happened next, listen to the explanation in the next session.” Listen, not read. In his lectures on the history of Chinese fiction, the writer Lu Xun guessed that the phrase began with the professional storytellers of the Song dynasty, about a thousand years ago. They needed people to come back, he said, and so had to hold on to them with something hair-raising and unfinished. Printed novels that went on copying it were keeping a relic, as useless as the appendix in our bellies. He marks the first part as his own guess, and it should stay one.

Some of the storytellers' tales survive, breaks and all. “The Jade Guanyin” is generally thought to go back to the Song dynasty, though we read it in a collection printed under the Ming. A man comes striding along behind the hero, Cui Ning, who hasn't seen his face. There the teller stops: who can this fellow be? Listen to the next session. What comes next isn't the answer, as the scholar Ye Chuyan points out, but a poem and a story about somebody else. His explanation is that when the next session began, the crowd had to be settled all over again.

Readers of printed books felt it too. In chapter 21 of a sequel to the outlaw novel *Water Margin*, the whole city is being searched for a man in hiding when a voice in the lane says the attackers have withdrawn. The chapter ends right there, with the set phrase. A comment printed after it says that by this point the reader has no room left to turn round.

::: lab ch8-model
model.title: After which scene would you stop?
model.how: A story of twenty-four scenes has to be told in several sittings. Dotted grey lines divide it evenly. Dashed violet lines are where the swing is largest, once each cut may move a few scenes. Set “each cut may move” to 0 first, then raise it one step at a time, and press “Another story” to see more. How reliable the news in each scene is, I chose myself; stories that are all but settled early are skipped.
ctl.k: Sittings
ctl.w: Each cut may move
btn.again: Another story
cv.aria: Above, a gold line shows the estimate over twenty-four scenes. Below, bars show the swing waiting for the reader after each scene. Dotted grey lines mark even cuts and dashed violet lines the moved ones
cv.p: Estimate (%)
cv.m: cut
cv.s: Stop here: swing of the next scene
cv.x: Scenes told
read.e: Suspense at even cuts
read.m: At the moved cuts
read.a: Average over all scenes
u.k: {v}
u.w: {v} scenes
sep: , 
say.even: With no moving allowed you stop after scenes {c}, and the suspense there averages <em>{a} points</em>. It is a matter of luck.
say.same: You stop after scenes {c}. The even cuts were already the largest nearby, at <em>{b} points</em>.
say.moved: You stop after scenes {c}, and the suspense at the cuts goes from {a} points to <em>{b}</em>. Not one word of the story has changed.
:::

In the default story, cut evenly into four, the suspense at the cuts is {=ch8.a} points. Let each cut move by two scenes and it is {=ch8.b}, while the average over the whole story is {=ch8.all}. **Not one word has changed, only where you close the book.** A series that ends an episode as the door handle turns, and an advertisement placed just before the winner is announced, use the same trick.

The trick has costs that the model leaves out. If every sitting ends on a cliff edge, people get tired, and suspicious. It leaves out habit as well, and what it is like to wait a week. {.take}

## Why is sport exciting to watch? {#ch9}

::: strings
toc: Why sport is exciting
:::

A match has no scriptwriter, but its rules arrange the suspense. They decide when news arrives, and how much of it at a time. {.law}

Break-time football. The bell is about to go and the score is eight–two. Somebody shouts “Next goal wins!”, and the whole playground wakes up. Nobody has got better or worse at football. What has changed is how much the next goal can move.

The 2015 paper treats football and basketball as two extremes. In football (soccer, not the American game) almost nothing happens most of the time. The estimate drifts, but at any moment a goal may change everything, and so there is a lot of suspense. In basketball somebody scores every minute and each basket moves things slightly, back and forth, and so there is a lot of surprise.

::: diagram dg-sport keys=dg.sport
cap: Figure 8. The estimate that the home side will win, in two kinds of game. Drawn by hand as an illustration, not from real matches.
aria: Above, a blue line that is flat for long stretches and now and then takes a big jump. Below, a red line that keeps moving up and down in small steps
a: Like football: flat, then a leap
b: Like basketball: small steps all the time
x: from start to finish
:::

The authors even sketch the ball game with the most suspense: **whoever scores last wins, and the goal keeps shrinking**. Lead changes then become ever harder and ever more important, just as in the figure of chapter 5. “Next goal wins!” is a close relative.

That is theory. Do people really feel it? In 2019 Zhi-Wei Li, Neil Bramley and Todd Gureckis ran a neat experiment. They had 263 people play a card-drawing game and say how much suspense they felt before each draw. Two groups saw **exactly the same cards under different rules**: in one, going over the limit at any point lost the game, and in the other only the final total counted. The same draw could be fatal for one group and harmless for the other. The difference in reported suspense between the groups followed the difference that the formula predicts, with a correlation of 0.80. <span class="g g2">Demonstrated</span>

Same cards, different feelings: what matters isn't only what is in front of you but what you expect to come next. Person by person it is less tidy. About a fifth of them were better described as “the less certain, the tenser”, and another 15% as “the closer to losing, the tenser”.

Researchers like card games because the odds can be worked out exactly. They are a long way from a good novel. And this chapter is about watching games, not about betting on them. {.take}

## What is still unknown in December 2026? {#ch10}

::: strings
toc: What is still unknown
:::

There is a ruler now, but it isn't clear that it measures what people mean by “suspense”. Least settled of all is the tension that remains once you know the ending. {.law}

::: diagram dg-ledger keys=dg.ledger
cap: Figure 9. This essay's ledger, as of December 2026.
aria: Three boxes. Fairly clear: changing the order of telling changes the feeling, and in the model the budget of swing is fixed. Disputed: how much spoilers matter, and whether suspense needs uncertainty. Unknown: how to measure suspense in long books and series, and whether machines can follow its rise and fall
a: Fairly clear
a2: The order of telling changes the feeling
a3: In the model, the swing is a fixed sum
b: Disputed
b2: How much spoilers matter, and which kind
b3: Does suspense need uncertainty at all?
c: Unknown
c2: How to measure it in long books and series
c3: Can machines follow its rise and fall?
:::

**Is it the right ruler?** In the card experiment of 2019, the average size of the coming move fitted people's ratings better than the variance did. But every draw in that game had just two outcomes, equally likely, and by the paper's formulas the average move is then exactly the standard deviation, the ruler used on this page. Which of the two people follow when the outcomes aren't equally likely, the experiment can't say.

**Does suspense need uncertainty?** None of the camps in chapter 3 has won over the others. The authors of the 2018 study go so far as to say that uncertainty and suspense are two separate things and should be computed separately. That rests on one story and 68 people, and deserves repeating with more stories.

**Can machines follow suspense?** In 2020 David Wilmot and Frank Keller had a language model read short stories. How much uncertainty the next step should remove predicted people's suspense ratings better than how unexpected the last one was, and came close to human accuracy, as the abstract puts it. In 2025 another group repeated four classic suspense experiments with newer models in place of people, and the result was sobering. The models could tell whether a passage was meant to be suspenseful, but not where it tightens and where it lets go (abstract).

**Some things you will often hear that don't stand up:**

- **“Science has shown that spoilers make stories better.”** One team found that, and no independent team has repeated the result. {#m1}
- **“Suspense means not telling the reader.”** A reader who is told nothing doesn't know what to worry about. Of the three birthday stories, the second gives away the most, and it is the one with the suspense. {#m2}
- **“A good story ends with a twist.”** Chapter 5 showed what happens if they all do: twists stop being worth anything. {#m3}

Most of what I read was in English, most of the people tested were students, and most of the stories were short. For other languages, other ages and very long novels there is almost nothing. {.take}

## How do you check a scene of your own for suspense? {#ch11}

::: strings
toc: Checking a scene of your own
:::

No formula guarantees a good story. But if a passage lies flat, a few questions can show you where nothing moves. {.law}

Here is a flat one:

Tess reached the island and changed the wick, and the light came on. {#w0}

There is nothing wrong with it, except that the reader is relieved before there was time to worry. Another try:

Forty steps to go. Tess felt inside her coat for the packet, and the oilcloth was wet. She crouched, put her sleeve between it and the wind, and began to unroll the wick. The outer turns were dripping. She hadn't yet dared to look at the inner ones. Out at sea a ship sounded its horn, and then again, closer. {#w1}

Hardly anything has been added, except a question: is the inside dry or wet? Either is possible, and in a moment you will know. You can put the same questions to a scene of your own:

{.qs}
- **What is the reader worried about right now?** If you can't say, let them see first what could go wrong. {#q1}
- **Could it really go either way?** If anyone can tell that it is bound to be fine, or bound to fail, the swing has gone. {#q2}
- **Will the next paragraph move their estimate?** If three in a row don't, perhaps they could be one. Or perhaps they are doing some other good, in which case leave them alone. {#q3}
- **Who knows, and who doesn't?** Try letting the reader know a minute before the character does. Then try it the other way round. {#q4}
- **Do the clues count?** Stand by what you told the reader earlier. Trick them once and they won't believe you the next time. {#q5}

These questions can find out whether anything moves. They can't find out whether it is any good. Plenty of fine stories have next to no suspense, and live on a person, a voice, or one sentence that gets something exactly right. Poems are like this too: they let you hear the beat, and then break it where it counts ([[how-poems-keep-time#ch7|chapter 7 of the essay on metre]]).

If somebody tells you that “studies show stories with … are the best”, there are three things to ask. Did they measure suspense, or liking? Which stories, and which readers? Has anyone repeated it? (On why small studies tend to talk big, see [[how-we-know-what-causes-what#ch6|chapter 6 of the essay on cause and effect]].)

By the way, the inner turns were dry. The light came on just before dark. There, I have told you the ending. If you would still like to know which ship was sounding its horn, then the story had more than one question in it. {#last}

In a sentence: suspense isn't hiding the answer. It is letting people see two roads, and then making them wait a little. {#sum .sum}

::: footer
**Sources.** “Abstract” means I read only the abstract, and “second-hand” that I know the work from another paper. The rest I read in full or in the relevant parts.

Definitions and the budget: J. Ely, A. Frankel, E. Kamenica, Suspense and Surprise, J Polit Econ 123(1), 215–260, 2015, doi 10.1086/677350 (the published version, from an author's page). The card experiment: Z.-W. Li, N. Bramley, T. Gureckis, Proc Cogn Sci Soc 41, 2019. The likelier a bad end, the tenser: P. Comisky, J. Bryant, 1982 (second-hand, from the paper just named).

Order of telling: W. Brewer, E. Lichtenstein, Stories Are to Entertain, 1982 (I read Technical Report 265 of the Center for the Study of Reading, University of Illinois, October 1982; the paper of that title is in J Pragmatics 6, 473–486). The paradox: The Paradox of Suspense, Stanford Encyclopedia of Philosophy, which is also my source for the views of Carroll, Smuts, Gerrig and Yanal. Reading with the ending known: P. Delatorre et al., Front Psychol 9:1392, 2018.

Spoilers: J. Leavitt, N. Christenfeld, Psychol Sci 22, 1152–1154, 2011; B. Johnson, J. Rosenbaum, Commun Res 42, 1068–1088, 2015 (abstract); W. Levine, S. Raines, Sci Study Lit 14(1), 27–44, 2025. Second-hand from the last of these: W. Levine et al., 2016; J. Rosenbaum, B. Johnson, 2016; D. Yan, A. Tsang, 2016 (the ending alone against how it came about); T. Daniel, J. Katz, 2019 (no effect for short stories, a loss for whole television episodes). The repeat of 2013 (J. Leavitt, N. Christenfeld, Sci Study Lit 3(1)) is second-hand from there too. The 2025 paper says that the spoilers of 2011 helped only when worked into the story. The 2011 paper itself says that they helped only when placed separately before it, and I follow the original.

The bomb: F. Truffaut, Hitchcock, 1967 edition, p. 52, as quoted in D. Bordwell, Hitchcock, Lessing, and the bomb under the table, 2013; G. E. Lessing, Hamburgische Dramaturgie, no. 48, 13 October 1767 (the German text at Project Gutenberg; the English is mine).

Chinese storytelling: Lu Xun's lectures on the historical changes in Chinese fiction (Zhongguo xiaoshuo de lishi de bianqian), reprinted by China Writer; Ye Chuyan, on the linked structure of Song and Yuan storytellers' tales, Wenyi yanjiu 2016, no. 4, reprinted by Aisixiang; Shuihu houzhuan, chapter 21, with its closing comment, at Chinese Wikisource. The English of all of these is mine.

Machines and suspense: D. Wilmot, F. Keller, ACL 2020 (abstract); arXiv 2508.15794, 2025 (abstract).

**Models.** Each asks one yes-or-no question, and an estimate is a number from 0 to 100%. Suspense is the standard deviation of the next estimate, surprise the distance it moved. The paper adds the squares for “yes” and for “no”, which makes its values √2 times larger; I count one side, as the paper does in its section on surprise. Chapter 5: “most suspense” uses the paper's formula and “most surprise” its recursion, with estimates in steps of half a point. The paper says that telling at once gives the “absolute minimum” of both; for surprise it always does, while for suspense, by our calculation, a very lopsided opening can be an exception: from 5%, going first to 0 or 50% and then to the answer averages 20 points, against 22 for telling at once. Clues are right 70% of the time. Chapter 6: a spoiler is a piece of news that is right with chance r, and the suspense it leaves is 2√(r(1−r)) of what there was. Chapter 7: as long as nobody has noticed and m minutes are left, the reader's estimate is one minus the chance of being noticed, to the power m. The total follows the one path on which nobody notices; averaged over the paths where somebody does, the default is 127 points and the best chance about 3% a minute. Chapter 8: the news in twenty-three scenes is between 53% and 80% reliable, reshuffled for every story, and the last scene settles it; the cut goes to the largest swing within the range allowed. Random numbers are fixed. Written by Claude Code (claude-opus-5-6), then independently reviewed and revised by another Claude Code session that took no part in the writing. No psychologist or literary scholar has read it yet.
:::
