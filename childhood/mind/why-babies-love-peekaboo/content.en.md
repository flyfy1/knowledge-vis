---
lang: en
title: Why Do Babies Like Peekaboo? Object Permanence Explained · a hands-on essay
desc: Why do babies like peekaboo so much? They seem to expect you back. What object permanence means, how it is tested, and why researchers still disagree.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
g.est: Established
g.demo: Demonstrated
:::

# Why Do Babies Like Peekaboo? Object Permanence Explained {#hero}

::: strings
kicker: Raising children · The child's mind · A hands-on essay
:::

You cover your face with your hands.<br>Does the baby think you have gone? {.sub}

Probably not, or at least not for long. **In several experiments, babies between four and eight months old already had expectations about this game. They smiled more when it was played in its proper order, and less when a different face came back. Part of the fun of peekaboo seems to be “I know you're coming back”, and then you do. How early babies understand that a thing they can't see is still there, which is called object permanence, has been argued over for decades. Judged by their eyes, some researchers say babies know at three or four months, and others say the eyes don't show it; judged by their hands, not until several months later.** Chapter 1 is about the game. Chapters 2 and 3 are about the answer hands give. Chapters 4 to 6 are about the answer eyes give, and why it is disputed. Chapter 7 puts hands and eyes side by side. Chapter 8 is about surprise and learning, and chapter 9 looks at how people play elsewhere. Chapter 10 lists what nobody knows yet, and chapter 11 brings you back to the baby in front of you. {.lead}

This is popular science written by an AI. No doctor has checked it, and it is not medical advice. Ages here only say how old the babies in a particular study were. **They are not a standard for what a baby should do by when**, and nothing here is a test to try on a baby. Every model is a scaled-down toy that computes numbers and has measured no baby; beside each one I say which numbers come from papers and which I made up. Evidence is graded in two steps: <span class="g g1">Established</span> means many studies agree, <span class="g g2">Demonstrated</span> means one or a few studies have seen it. For some papers I read only the abstract, and I say so in the text or at the end. {.note}

## Why is peekaboo so funny? {#ch1}

::: strings
toc: Why is peekaboo so funny?
:::

Babies don't wait for your face to come back before they enjoy it. They may be smiling as the face is being covered, perhaps because they recognise the game and guess what comes next. {.law}

A round of peekaboo lasts a few seconds: cover, wait, uncover, then a smile and “there you are!”. In Warsaw, researchers filmed 19 mothers and babies playing it, once when the babies were about four months old and again at about six. That gave 925 rounds, and they went through them phase by phase, noting when the baby smiled.

::: diagram dg-game keys=dg.game
cap: Figure 1. The four steps of a round, and how often the baby smiled in each. Bars are to scale. The drawing shows an adult's hands; in the recordings a cloth was used too, and sometimes it was the baby who was covered. Teasing before a round and changes of topic are not drawn. Data: Nomikou et al., 2017, 19 mothers and babies.
aria: Four faces in order: covered by hands, still covered, hands opening, smiling. Below, the share of each step with a smile: at four months 37, 15, 5 and 48; at six months 46, 23, 9 and 55
a: cover
b: wait
c: uncover
d: greet
f4: ■ about 4 months
f6: ■ about 6 months
u: steps with a smile (%)
:::

Of these four steps, they smiled most often at the reunion. In second place came the moment **the face was being covered** (breaks to change the topic drew about as many smiles). The authors suggest that this second smile may be recognition of what is coming. During the wait, babies also tried to uncover the face: in about three waits in ten at four months, and four in ten at six. <span class="g g2">Demonstrated</span>

What are they expecting? Two small experiments spoiled the game on purpose (I read only the abstracts). Philippe Rochat and colleagues had a woman the babies didn't know play with 36 of them, either in the proper order or with the steps jumbled. Two-month-olds reacted much the same to both. Four- and six-month-olds smiled more at the orderly version. In 1989 W. Gerrod Parrott and Henry Gleitman tried something neater. Now and then **a different face** came back, or the same face popped up in **a different place**.

::: diagram dg-trick keys=dg.trick
cap: Figure 2. The switch experiments of 1989. The switch of person was tried with 29 babies of six to eight months, the switch of place with only 10, aged seven months. The drawing shows the direction of the result, not its size.
aria: Three rows. First: a covered face, and the same face returns, more smiles. Second: a different face returns, fewer smiles. Third: the same face returns in another place, fewer smiles
a: Same face, same place
a2: more smiles
b: A different face
b2: fewer smiles, raised brows
c: A different place
c2: fewer smiles
:::

If surprise alone were funny, the switch should have been funnier. It was the other way round. The authors' reading is that babies this age already expect a particular person in a particular place, and that **having the expectation met** is part of the pleasure. Enjoying the switch may come later. Others point out that a new face is more than a wrong guess: a mother playing peekaboo never comes back as somebody else, so fewer smiles may be no surprise (Fernald and O'Neill, 1993). <span class="g g2">Demonstrated</span>

Do babies not find odd things funny, then? They do. In 2018 Gina Mireault and colleagues showed adults doing absurd things to two sets of babies, 60 and 53 of them. Four-month-olds did not smile more, but their hearts slowed, as if they were paying attention; five-month-olds laughed even when their parents kept a straight face (abstract). In London, Caspar Addyman spent years asking parents in many countries to report online what made their babies laugh. According to an interview, peekaboo was the most popular of the games he asked about, and he puts the weight on babies' love of being with people. These are parents' memories, from parents who chose to answer, so take them as a clue.

The model below can't laugh. It can only count. After each round it updates its guess about which beat the face will return on, and reports how surprised it was.

::: lab ch1-model
model.title: When will the face come back?
model.how: Each round has eight beats, and the face returns on one of them. Start with the default, “mostly beat 3”, then try “always beat 3” and “any beat”. Press “Different face” and see how far the surprise jumps. The beats, the odds and the way it learns are my own settings. What it measures is a counter's surprise, not a baby's feelings.
ctl.g: The game
opt.fixed: Always beat 3
opt.mostly: Mostly beat 3
opt.any: Any beat
btn.one: Play one
btn.ten: Play ten
btn.face: Different face
btn.zero: Start over
cv.aria: Above, eight bars show how strongly the learner expects each beat, with the beat of the last round in gold. Below, the surprise of each of the last forty rounds, with changed faces in red
cv.top: Which beat it expects
cv.bot: Surprise in each round (bits)
read.n: Rounds played
read.b: Its surest beat gets
read.s: Surprise, last round
u.bits: {v} bits
say.start: No rounds yet, so all eight beats are equally likely.
say.same: The face came back on beat {k}, to which the learner had given a {p}% chance. Counting beat and face together, its surprise was <em>{s} bits</em>.
say.other: A different face came back. The learner had given that only a {p}% chance, and its surprise was <em>{s} bits</em>. The counter was startled; in the 1989 experiment, babies smiled less after a switch, not more.
:::

If the face always returns on beat 3, the surprise is down to {=ch1.reg} bits after ten rounds. If any beat will do, it averages about {=ch1.any} bits in the long run, with single rounds above and below. (For how bits come out of probabilities, see [[entropy#step1|step 1 of the essay on entropy]]; for changing a guess as evidence comes in, [[bayes-updating#step1|Bayesian updating]].) Some people suspect that the best fun lies in between: you can nearly guess, but not quite. Patricia Greenfield, who in 1972 studied just one baby, her own, also speculated that once even the rhythm is fully expected the game loses its appeal. There is a similar idea about music ([[why-rhythm-moves-us#ch8|chapter 8 of the essay on rhythm]]).

For peekaboo the evidence does not all point one way. In 1966 W. R. Charlesworth had 80 babies of five to nineteen months watch a cloth face pop out from behind a screen. When it always came out on the same side, they stopped playing sooner. When there was no telling which side, they kept going longest. Yet how long they kept going had nothing to do with how pleased they looked (abstract, with details from Fernald and O'Neill). This experiment measured **how long babies will play**, the 1989 one **how much they smile**, and the two need not agree. So “the best fun lies in between” is still a **hypothesis**. In one of these experiments babies played longer the harder it was to guess; in the other they smiled more when nothing had changed. Neither found a peak in the middle.

Surprise is not laughter. The model can compute the first and not the second. A baby's smile also depends on who is there, how lively the game is and how sleepy the baby is, and the model has none of that. For how seeing what you expected differs from being in suspense, see [[what-makes-a-story-suspenseful#ch3|What Makes a Story Suspenseful?, chapter 3]]. {.take}

## Does hidden mean gone? {#ch2}

::: strings
toc: Does hidden mean gone?
:::

Things you can't see are still there: that is object permanence. Piaget saw that young babies don't lift the cloth that covers a toy, and concluded that they do not have this idea yet. {.law}

When you put your keys in a drawer, you don't feel that they have ceased to exist. **Object permanence** is just that: a thing goes on existing, somewhere, when it is out of sight. Adults rely on it so easily that it is hard to imagine it might have to develop.

The Swiss psychologist Jean Piaget put the question to babies in a simple way. While the baby watched, he covered a toy the baby wanted with a cloth.

::: diagram dg-cloth keys=dg.cloth
cap: Figure 3. Piaget's cloth. The same toy: in view, the baby reaches for it; covered, the baby does not search. A sketch.
aria: Left: a toy on a table with a hand reaching for it. Right: the toy is under a cloth and the hand has stopped
a: In view
a2: reaches for it
b: Under a cloth
b2: the hand stops
:::

Younger babies don't lift the cloth, although they can do each part, lifting a cloth and grasping a toy, on its own. As Baillargeon later reported it, Piaget saw them begin to search at around nine months. From this he concluded that for a young baby a thing stops existing when it goes out of sight, and starts again when it reappears. I am relying here on later papers that describe his work; I was not able to read his own book, *The Construction of Reality in the Child* (English translation 1954).

The **observation** is solid and has been repeated by many people. <span class="g g1">Established</span> The argument is about the **explanation**. There are at least three possible reasons for not lifting the cloth. The baby thinks the toy is gone. Or the baby knows it is there but can't yet string two actions together, first the cloth and then the toy. Or the baby remembers, but not strongly enough to set a hand moving.

Peekaboo is different again, because a person is not a toy. Someone with their hands over their face still has a voice, a body and hands, none of them hidden. So a baby's delight in the game **does not prove** that they understand that things in general go on existing, and a baby staring blankly at a cloth does not show that they think you have vanished.

“Does not search” can be seen. “Thinks it is gone” is inferred. This chapter supports only the first. Ages vary a good deal too: different studies with different toys give different numbers. {.take}

## Why do babies look in the old place? {#ch3}

::: strings
toc: Why look in the old place?
:::

Once babies do search, they make an odd mistake: they watch the toy go to a new place, and reach for the old one. “They don't understand” can't by itself explain why the result changes with how long they wait and how easy the hiding is to notice. {.law}

There are two places on the table, A and B. A researcher hides a toy at A and the baby finds it. This is repeated several times, and the baby mostly gets it right. Then, in plain view, the toy is hidden at B. The baby watches, and reaches to A. This is the **A-not-B error**. Most experiments on it have been done with babies of seven to twelve months. Adults have a much milder version: the mugs have moved to another cupboard, and your hand still goes to the old door.

::: diagram dg-anotb keys=dg.anotb
cap: Figure 4. The three steps of the A-not-B error. A sketch.
aria: Three rows, each with boxes A and B. In the first the toy is at A; in the second it is at B; in the third an arrow points to A while the toy is at B
a: Hidden at A, found at A
a2: repeated a few times
b: Now hidden at B, in view
b2: a wait of a few seconds
c: The hand goes to A
c2: but the toy is at B
:::

Why? Several explanations have experiments behind them:

- **They don't quite understand yet.** Piaget thought that a baby's grasp of where things are is still limited at this stage, and tied to what they have just done. {#e1}
- **They can't hold on, and can't hold back.** The baby has to remember the new place and also suppress a movement that has just worked. The longer the wait, the more errors (Adele Diamond's work, as described in later papers). {#e2}
- **Looking, planning, reaching and remembering pull against each other.** Esther Thelen and colleagues argued in 2001 that no “object concept” is needed. Each reach leaves a trace, the new cue slowly fades, and the stronger one wins (abstract). {#e3}
- **They misread the adult.** In 2008 József Topál and colleagues tested ten-month-olds. When the adult looked at them and talked to them as usual, 81% made the error. When the adult sat sideways and neither looked nor spoke, 48% did; when the toy was moved through a curtain, with no adult in sight, 41%. They suggest that babies take the first few rounds as a lesson (abstract; the 48% is as reported by Dunn and Bremner). {#e4}

The last explanation is the most disputed. In 2009 John Spencer and colleagues got the same results out of a model of the third kind: an adult's gaze and talk may simply leave the place less firmly remembered, with no lesson needed. Topál's group replied that this model is no real alternative to theirs (I read only the abstracts of both letters). In 2020 Dunn and Bremner tested 48 nine-month-olds and found that errors fell if the adult looked towards B, though the first try was still about as good as guessing. They also point out that 41% and 48% are not far from guessing, so they may not mean that the babies got it right. Has anyone repeated the 2008 experiment exactly? One search turned up no report of it.

The model below draws only the skeleton of the third explanation: a fading memory against a growing habit.

::: lab ch3-model
model.title: The new place or the old one?
model.how: The blue line is the memory of “just hidden at B”, which fades as time passes. The red line is the habit of “found at A”, which rises with each find. First drag the wait to 0, then make the new cue more eye-catching. This is a very reduced form of the published “dynamic field” model. I picked the constants so that the default lands near the 80% or so that the paper reports. It stands for no particular age and can't be used to test a baby.
ctl.t: Wait after hiding
ctl.n: Earlier finds at A
ctl.s: How eye-catching the cue is
cv.aria: Seconds of waiting along the bottom. A falling blue line is the memory of the new place and a level red line is the habit of the old one; a dashed vertical line marks the wait chosen
cv.x: Wait (seconds)
cv.y: Strength
cv.m: memory (new)
cv.h: habit (old)
read.p: Chance of reaching to the old place
read.x: Habit overtakes after
u.s: {v} s
u.n: {v}
x.never: never
x.now: ahead from the start
say.old: Habit outweighs memory: this model has a <em>{p}%</em> chance of reaching to the old place, though it “saw” the toy go to the new one.
say.fresh: Memory still outweighs habit: the chance of reaching to the old place is <em>{p}%</em>.
say.none: With no finds at A there is no habit pulling it back. The chance of reaching to A is <em>{p}%</em>; after a long wait the memory fades, but that only brings it close to guessing.
:::

By default, with a wait of 3 seconds, the chance of an error is {=ch3.def}%. With no wait it is only {=ch3.zero}%. With the same 3 seconds but a cue twice as eye-catching, it is {=ch3.bright}%. In 2009 Melissa Clearfield and colleagues tested this kind of idea with 108 nine-month-olds. When the cue was weak, they made errors even without a wait; when it was very striking, they made few even after 3 seconds. So the error is not a threshold to be crossed. It **changes with the conditions**. <span class="g g2">Demonstrated</span>

That a model can be made to give 80% doesn't mean it has found the cause; other explanations, with other constants, might do so too. And there is one thing every explanation has to face: the error is reported to happen sometimes even when the object is in plain view, not hidden at all (second-hand). {.take}

## What does a longer look mean? {#ch4}

::: strings
toc: What does a longer look mean?
:::

Young babies can't yet do much with their hands, so researchers watch their eyes. On average babies look a little longer at events that don't make sense. But a longer look is only a number of seconds, and it does not say why. {.law}

If you saw a cup hanging in mid-air in the street, you would stop and stare. Psychologists borrow this, and call it the **violation-of-expectation method**. The baby first gets used to a scene, then sees two endings, one that makes sense and one that doesn't, while someone times how long they look at each. (An older method asks only which way a baby looks; see [[what-newborns-can-see#ch1|chapter 1 of the essay on what newborns can see]].) If they look longer at the one that makes no sense, perhaps they had expected the other.

No hands and no words are needed, so babies of a few months can take part. Many of the claims made in the last forty years about what babies “know” come from these few seconds.

That is also the weakness. A baby may look longer because of **surprise**, or because something is **new**, or because they **haven't finished looking** yet. If the two endings look different in any way, all three can get mixed up. The same longer look can even be read the other way round: one memory experiment counted a longer look at an old photograph as remembering it ([[why-we-cannot-remember-being-babies#ch2|chapter 2 of the essay on baby memories]]).

In 2024 Linette Kunin and colleagues pooled 76 studies with 1,899 babies of three to twelve months, and separated surprise from mere novelty.

::: diagram dg-meta keys=dg.meta
cap: Figure 5. Seventy-six studies pooled. Dots are the average effects and bars their 95% intervals, drawn to scale. The unit is the standard deviation, and 0 means no difference. Data: Kunin et al., 2024.
aria: Two horizontal bars. The effect of an event that makes no sense is 0.29, with an interval of 0.21 to 0.37; the effect of a new look is 0.24, from 0.11 to 0.37. Both lie to the right of zero
odd: The event makes no sense
fresh: It only looks new
x: extra looking (standard deviations)
:::

Both are real, about equal in size, and independent of each other. An event that made no sense got about 2.1 seconds more on average, and one that merely looked new about 1.7. <span class="g g1">Established</span> On these figures, “babies are only looking at what's new” can't explain everything, and neither can “a longer look means they understand”. The authors also asked whether studies that found nothing had gone unpublished. The evidence was mixed; after correcting for it, the surprise effect was smaller but still there. Most of the babies were from North America and Western Europe.

An average describes a body of studies. It can't vouch for the interpretation of any one of them, still less tell you from a few seconds of looking what one baby understands. Whether babies know that other people can be wrong is argued over in the same few seconds; see [[how-children-read-minds#ch4|Theory of Mind, chapter 4]]. {.take}

## Do babies know at three or four months? {#ch5}

::: strings
toc: Do they know at three months?
:::

In Baillargeon's experiments, babies from about three and a half to five and a half months looked longer when something seemed to pass through a hidden object. Her reading is that they know the object is still there. {.law}

From 1985 on, Renée Baillargeon and her colleagues used a “drawbridge”. A screen lies flat, swings up and over to the far side, and swings back, like a flap hinged on a table top. Once the babies were used to it, a box was placed behind it. As the screen came up, it hid the box.

::: diagram dg-bridge keys=dg.bridge
cap: Figure 6. The drawbridge experiment from the side. The blue line is the moving screen, the gold shape the box. On the right, the box was secretly taken away as the screen went over. A sketch.
aria: Left: the screen turns until it meets the box and stops, which makes sense. Right: the screen turns all the way over as if the box were not there, which does not
a: Stops at the box
a2: makes sense
b: Turns all the way
b2: makes no sense
:::

In the 1987 paper, 12 babies of four to five months looked at the full turn for 29.2 seconds on average and at the one that stopped for only 17.7. Was the full turn simply nicer to watch? She showed another 12 babies the same movements **without the box**: 15.1 seconds against 16.2, no difference. This is the crucial step. Take away the box and the difference goes too. So, she argues, the babies looked longer because they knew something was behind the screen.

And younger babies? She tested 40 between three and a half and four months, half with the box and half without, and found no difference overall. But of the 20 who had the box, the 9 who had quickly got used to the scene looked longer at the full turn, and the 11 slower ones did not. That split was suggested by the data themselves, so she tested another 24 babies with the same criterion, and the 12 quick ones showed the same result again. <span class="g g2">Demonstrated</span>

Another experiment used carrots.

::: diagram dg-carrot keys=dg.carrot
cap: Figure 7. The carrots and the window. The tall one should show in the window as it goes past, and doesn't. A sketch.
aria: Left: a short carrot passes behind a screen with a window and is not seen in it, which makes sense. Right: a tall carrot passes and is not seen in the window either, which does not make sense
a: Short carrot
a2: can't be seen
b: Tall carrot
b2: should show, doesn't
:::

Babies of three and a half months looked longer when the tall carrot failed to appear (Baillargeon and DeVos, 1991, abstract). On this reading they know not only that the carrot is still there but also how tall it is. And with no swinging screen, the doubt that a full turn is simply nicer to watch does not arise. Doubts about what is familiar and what is new are for the next chapter.

Those who favour this reading add: don't pick at a single experiment. Across many scenes, with objects hidden, colliding or supported, babies keep looking longer at the one that makes no sense. Inventing a separate “it was only new” story for each is, taken together, the more strained account (Aimee Stahl and Melissa Kibbe, 2022).

This chapter gives one reading and its strongest reasons. Each group here had between a dozen and a few dozen babies, and “three and a half months” is the age of the babies invited, not a dividing line. The next chapter gives the other reading the same room. {.take}

## Or were they not done looking? {#ch6}

::: strings
toc: Or were they not done looking?
:::

Other researchers repeated the drawbridge. On their reading, familiarity alone, with no “knowing the box is there”, could give the same result. {.law}

Think of a new song. For the first few plays you want to hear it again; after many, you want something else. Babies often look in the same way: **until they have had enough they prefer the familiar, and after that they prefer the new**.

The drawbridge runs straight into this. What babies are first shown is the full turn. In the test, the event that makes no sense is also a full turn. If they haven't had enough yet, they will look longer at the familiar one, and the result looks exactly like being surprised.

In 2000 Richard Bogartz and colleagues wrote both explanations as sums. They tested 36 babies of about five and a half months with every combination, box or no box, full turn or short, and found that whether the event made sense added nothing. A second experiment had 52 babies in four groups, who first saw either the full turn or the short one, 3 times or 7. After 3 viewings they preferred the turn they knew; after 7 they preferred the new one on the whole. But the 14 who had seen the full turn 7 times looked only slightly longer at the new one, too little to tell from no difference.

In the same issue of the journal, Schilling spread the viewings further apart. Four-month-olds who first saw the full turn 7 times went on to look longer at the familiar one; after 12 times, at the new one. Six-month-olds who saw it 7 times looked about equally at both (abstract). So there is no fixed number of viewings that counts as “enough”.

::: lab ch6-model
model.title: Two explanations, each with a guess
model.how: The upper pair assumes the baby knows the box is there and looks longer only at what makes no sense. The lower pair assumes the baby ignores the box and cares only whether the movement is familiar. At the default the two agree. Now take the box away, or add viewings. The two ends of “familiar” (3 and 7 viewings) come from the 2000 paper, and the end at 7 can't be told from no difference. The straight line between them, the base of 15 seconds and the size of the “knows” effect are mine. It has measured no baby.
ctl.b: Behind the screen
opt.box: Box
opt.none: No box
ctl.v: Full turn seen first
cv.aria: Two pairs of bars, each giving seconds of looking at the full turn and at the turn that stops. The upper pair assumes the baby knows about the box, the lower that only familiarity counts
cv.k: If the baby knows the box is there
cv.f: If only familiarity counts
cv.full: full turn
cv.short: stops
cv.end: 7 times: gap not told from zero
cv.mid: 4 to 6 times: my line, no data
read.k: “Knows”: the full turn gets
read.f: “Familiar”: the full turn gets
u.v: {v} times
zero: the same
more: {v} s more
less: {v} s less
unsure: {v} s less, not told from zero
say.same: Both explanations predict <em>the same result</em>. This experiment alone can't tell which is right.
say.part: Here the explanations <em>part ways</em>, by {d} seconds. A setting like this can tell them apart; the default can't.
say.small: The explanations differ by only {d} seconds, which is <em>too little</em>. Working back from the numbers in the paper, a group of a dozen or so babies can't show a difference under about {q} seconds.
say.end: The explanations differ by {d} seconds, nearly all of it the {k} extra seconds under “knows”. The {f} seconds under “familiar” <em>can't be told from zero</em>: the extra looking has gone, but nothing shows that it has reversed.
:::

With 3 viewings and a box, both explanations say the full turn gets {=ch6.b} seconds more. Take the box away and “knows” says no difference, while “familiar” says the same extra seconds as before. With 7 viewings the sums for “familiar” give the full turn {=ch6.f7} seconds less, but in the paper so small a difference can't be told from zero, so it **doesn't count as a reversal**. What matters is that the extra seconds have gone.

So what did real babies do without the box? **There are data on both sides.** In the 1987 paper there was no difference, which favours “knows”. In 1999 Susan Rivera and colleagues found that babies looked longer at the full turn even with nothing in the way, which favours “they like more movement” (abstract). In 2000 Cashon and Cohen showed an animated version to 48 eight-month-olds, and concluded that novelty mattered and making sense did not (abstract). Marshall Haith's criticism of 1998 was broader: seconds of looking are not a reliable sign of what a baby expects (as reported by Dunn and Bremner). On the other side, Baillargeon published a point-by-point reply in 1999 to criticisms of this kind, that biases in looking explain it all (abstract). Her supporters add that with animations and altered steps it may no longer be the same experiment. <span class="g g2">Demonstrated</span> (on both sides)

Science often gets stuck like this, with one result and two causes that would each explain it ([[how-science-decides#ch3|chapter 3 of the essay on how science decides]]). The way out is not to ask which story sounds better but to find a place where they predict different things, and measure there.

Sums that fit the drawbridge don't automatically fit the carrots or the rest. But in 1997 Bogartz and colleagues had a reading for experiments with a window too. The first of them used rabbits. Babies might watch only the strip that the rabbit's face moves along; the tall rabbit's strip crosses the window, so it looks new. In 2024 Baillargeon and colleagues answered that this would mean babies never noticed so large a window in the screen, which is hard to believe. “Familiar” has to explain them one by one; “knows” has to explain why some people couldn't repeat the result. Neither has settled its account. {.take}

## Do hands lag behind eyes? {#ch7}

::: strings
toc: Do hands lag behind eyes?
:::

If the eyes say “knows” and the hands say “doesn't”, neither has to be lying. A shaky memory may be enough for a longer look and not enough for a search. {.law}

You may know the feeling: a street name is on the tip of your tongue and won't come, but when somebody says it, you recognise it at once. It is one memory, and recognising asks less of it than recalling.

Researchers looked for ways to ask less of the hands. One is to **turn off the light**. The toy can't be seen, but there is no cloth to lift.

::: diagram dg-dark keys=dg.dark
cap: Figure 8. Under a cloth, or in the dark. Each compares how often babies reached with a toy there and with none. A sketch. Data: Shinskey and Munakata, 2003, two experiments, 48 babies of six and a half months in all.
aria: Above: a toy under a cloth; babies did not search more when there was a toy. Below: a toy in the dark; babies reached more when there was a toy
a: Under a cloth
a2: no extra search for a toy
b: In the dark
b2: more reaching for a toy
:::

At six and a half months, babies in the dark reached more often to a place where there was a toy. With a cloth over it, they did not; in the first experiment they went for the cloth rather more when there was no toy, though the difference was too small to rely on. An earlier study also saw five-month-olds reach in the dark to where an object had just been (Hood and Willatts, 1986, abstract). <span class="g g2">Demonstrated</span> So not lifting the cloth is not simply “thinks it's gone”.

This can be told in two ways. One says that babies understood all along and the cloth was just too difficult. The other says that understanding isn't all or nothing. Memories can be stronger or weaker, and a cloth in plain view competes with “there's a toy under it”, so it takes a stronger memory to search. The second story can be drawn.

::: lab ch7-model
model.title: One memory, two answers
model.how: The dashed line is how strong the memory is. The blue curve is the chance of a longer look, the gold one the chance of reaching; reaching has an extra hurdle. Start with the default, then drag the hurdle to 0. There are no ages on the axis, every number here is mine, and no baby was measured.
ctl.m: Strength of the memory
ctl.d: Extra hurdle for reaching
cv.aria: Memory strength along the bottom, chance up the side. Two rising curves, blue for looking and gold for reaching, with gold further right; a dashed line marks the strength chosen
cv.x: Strength of the memory
cv.y: Chance
cv.e: longer look
cv.h: reaching
read.e: Eyes say “knows”
read.h: Hands say “knows”
say.gap: There is one memory, and two measures give different answers: looking, <em>{e}%</em>; reaching, <em>{h}%</em>.
say.near: At this strength the two measures are not far apart: looking <em>{e}%</em>, reaching <em>{h}%</em>.
say.same: With no extra hurdle the two curves coincide: <em>{e}%</em> for both.
:::

By default the eyes have a {=ch7.e}% chance of saying “knows”, and the hands only {=ch7.h}%. In this model, “but does the baby really know?” has no single answer.

One study used both measures on the same babies. Cuevas and Bell saw 20 babies every month from five to ten months, and gave them the A-not-B task once with eyes and once with hands. From five to eight months the eyes did better on average; at nine and ten they were about equal. Individual babies didn't all follow this: two did better with their hands at five months. In an earlier study there was already no difference at eight months.

Hands and eyes can disagree in drawing too: a child's odd-looking picture doesn't have to mean they see badly ([[why-children-draw-that-way#ch5|chapter 5 of the essay on children's drawings]]). Older children have something further to learn, that one thing can be itself and also stand for something else ([[concept:dual-representation-symbols|dual representation]]).

The model assumes that looking and reaching draw on the same memory, which is itself disputed; they may use two different systems. The model shows that it could be so. It does not show that it is. When babies change posture, they have to learn to judge slopes again; see [[how-babies-learn-to-walk#ch4|How Do Babies Learn to Walk?, chapter 4]]. {.take}

## Why does surprise make babies want to learn? {#ch8}

::: strings
toc: Surprise and learning
:::

In one experiment, eleven-month-olds who had just seen something “impossible” were keener to explore the object that broke the rules. Surprise works like a marker: here is something you don't know yet. {.law}

If your doorbell rings and there is no one there, you give the bell a second look. In 2015 Aimee Stahl and Lisa Feigenson wondered whether babies do the same.

::: diagram dg-wall keys=dg.wall
cap: Figure 9. Two toys that broke the rules, and what babies then tended to do. A sketch. Data: Stahl and Feigenson, 2015, experiment 4, 40 eleven-month-olds.
aria: Above: a ball rolls down a ramp and seems to pass through a wall; babies tended to bang it. Below: a toy leaves a ledge without falling; babies tended to drop it
a: Seemed to pass a wall
a2: banged it more
b: Hung in mid-air
b2: dropped it more
:::

There were four experiments and 110 babies. After seeing a toy break the rules, babies learned that it made a sound; if the toy had behaved normally, there was no sign that they did. Nor did the benefit carry over to a different new toy. Given a minute to play, those who had seen the rule broken preferred that toy, and what they did with it fitted: they banged the one that went through a wall and dropped the one that floated. <span class="g g2">Demonstrated</span> (one laboratory; I found no report of a full repeat by another)

This agrees with theories of learning in adults: where a guess is wrong, there is something to learn ([[how-habits-form#ch2|chapter 2 of the essay on habits]] covers the signal for a wrong guess). But don't jump from a group of babies to one. The model below works backwards from numbers printed in the paper to show how big that jump is.

::: lab ch8-model
model.title: Could you tell from one baby a side?
model.how: Each dot is a made-up baby; the further right, the more they prefer the toy they just saw. Grey dots saw an ordinary event, gold dots a rule broken; the short upright lines are averages. Press “Again” a few times to see how single babies jump about, then drag the number up to 20. The gap between the groups is worked back from the paper's t values. The bell curves, equally wide in both groups, are my assumption.
ctl.k: Babies on each side
ctl.f: True gap, against the paper's
btn.again: Again
cv.aria: Two rows of dots, above babies who saw an ordinary event and below babies who saw a rule broken. A short upright line marks each average and a dashed line marks no preference
cv.a: saw an ordinary event
cv.b: saw a rule broken
cv.l: the new toy
cv.r: the toy they saw
read.p: Chance the averages come out in order
read.a: This time: ordinary group
read.o: This time: rule-broken group
u.k: {v}
say.with: This time the side that saw a rule broken <em>preferred that toy more</em>, as in the paper. In a hundred repeats, about {x} would come out the other way round.
say.against: This time it came out <em>the wrong way round</em>, though the true gap is unchanged. In a hundred repeats, about {x} would do this.
:::

With one baby a side, the averages come out in the right order only {=ch8.k1}% of the time, not much better than a coin. With 5 it is {=ch8.k5}%, and with the paper's 20, {=ch8.k20}%. So the result can say something about **a group** of babies and nothing about **the one in your home**. Small studies also tend to overstate a gap; drag the second slider left to see what happens if the true one is smaller ([[how-we-know-what-causes-what#ch6|how big a study must be]]).

Nor does it mean “show babies strange things and they'll grow up clever”. The experiment measured a few minutes' interest in a toy. Nobody measured what came later. For whether older children work out by themselves a toy they don’t yet understand, see [[why-play-is-learning#ch2|Is Play Really Learning?, chapter 2]]. {.take}

## Does the whole world play peekaboo? {#ch9}

::: strings
toc: Is peekaboo universal?
:::

It has been recorded in many places, but nobody has shown that the whole world plays it. How people play with babies, who does it and how much differ widely. {.law}

You often hear that peekaboo is found all over the world. Two well-known researchers, Bruner and Sherwood, said so in 1976. In 2007 the anthropologist David Lancy, after going through a great many ethnographies, disagreed: no such universality, he wrote, is **apparent in the ethnographic record**.

He didn't mean that only Westerners play it. Games of peekaboo are also recorded in some of the peoples he groups as foragers, such as the Eipo of western New Guinea and the Himba of southwest Africa. His point is that adults sitting down to play with a baby don't appear often in the record, and that holding a baby face to face and chatting is common in Westernised societies and much rarer elsewhere.

Not playing this way doesn't mean not caring. In research Lancy cites, Gusii mothers seldom looked at their babies or talked to them, but responded very quickly when a baby was distressed. The essay on attachment says more about what responding means ([[how-attachment-works#ch5|chapter 5]]).

The same skeleton can wear different words. In 1993 Anne Fernald and Daniela O'Neill compared peekaboo in seventeen cultures. Japanese mothers say “inai inai ba”, where “inai” means “not here”. German mothers call “ku kuck” and finish on “da”, “there”. A Xhosa-speaking mother in South Africa asks “Uphi? Uphi?” (“Where? Where?”) and then draws out her “Here!”. The words differ, but the moment the face returns is always marked, by a voice that jumps up or a sound that is stretched. The mothers in Warsaw said “A-ku-ku!”.

Their evidence is uneven. For German, French, Italian, Japanese and English they recorded mothers playing at home, five in each group, and the Xhosa game was recorded on the spot. Most of the rest came from foreign visitors to the United States, who showed how it is played at home. Knowing the game isn't the same as playing it often: in one comparison they cite, Dutch mothers were less likely to play it than British ones. So the authors themselves write that the data don't allow them to call it universal.

In Chinese the name is shared with another game. Dictionaries give *duo maomao*, and northern forms such as Beijing's *cang maomao*, as names for hide-and-seek; covering your face to amuse a baby goes by the same name. I have read no study of how Chinese families play it with babies, so I can give the names but not say how common it is.

Babies in laboratories are a narrow sample too. Most of those in the 76 studies of chapter 4 were from North America and Western Europe, and the abstracts of the two experiments in chapter 1 don't describe the families. So instead of “babies love peekaboo”, it would be more accurate to say “many of the babies who have been studied do”.

Not recorded is not the same as not there; an ethnographer may never have noted how people amuse babies. So this chapter can't say “the whole world plays it”, nor “they don't play it there”. {.take}

## What is still disputed in December 2026? {#ch10}

::: strings
toc: What is still disputed
:::

The results are mostly clear. What they mean is not. The biggest question is how to read those few extra seconds of looking. {.law}

::: diagram dg-ledger keys=dg.ledger
cap: Figure 10. This essay's ledger, as of December 2026.
aria: Three boxes. Fairly clear: young babies often don't lift the cloth, they make the A-not-B error, and on average they look longer at events that make no sense. Disputed: whether a long look is knowing or familiarity, and whether eyes or hands count. Unknown: why the game is funny and whether it has lasting effects
a: Fairly clear
a2: No search under a cloth; the old-place
a3: error; longer looks at odd events
b: Disputed
b2: Is a long look knowing, or only
b3: familiar or new? Eyes or hands?
c: Unknown
c2: Why the game is funny at all; whether
c3: playing it a lot changes anything
:::

**Can looking time still be used?** In 2022 Paulus argued for giving up the violation-of-expectation method. Stahl and Kibbe replied the same year that decades of results hang together and shouldn't be thrown out. In 2024 Baillargeon and colleagues published a long overview of its strengths and limits, with replies to the criticisms one by one (I read only the abstract of Paulus, and the relevant parts of the overview).

**Would more babies settle it?** Laboratories around the world are repeating classic experiments with one shared procedure, in a project called ManyBabies. A study it published in 2026 tested 839 babies, and used the data of 650, on whether they can pick up a rule from syllables, and a famous earlier result did not appear (abstract). That has nothing to do with peekaboo, but it is a reminder that infant experiments with small samples need repeating. Another ManyBabies project looks at when babies change from preferring the familiar to preferring the new, the very point on which chapter 6 turns.

**Numbers don't replace thinking.** In 2026 McMillan and colleagues wrote that even with five thousand babies, the question of what a look means won't go away by itself, and that a task good for comparing groups may say little about any one baby.

**Some things you will often hear that don't stand up:**

- **“At eight months a switch flips.”** Whether babies find a thing varies with the wait, the hiding, and whether hands or eyes are asked. There is no sign of a switch. {#m1}
- **“Peekaboo teaches object permanence.”** None of the studies I read tested this. Playing the game and understanding may simply grow up together. {#m2}
- **“Scientists have proved that babies are born knowing.”** Or the reverse, that they have proved they don't. Both go too far. {#m3}

This chapter is a list with an expiry date. I read mostly papers in English, and only part of the past year's work. {.take}

## What can you notice while you play? {#ch11}

::: strings
toc: What to notice as you play
:::

Peekaboo is neither a lesson nor an exam. Knowing this research may let you see more of what is interesting in it. It can't show you how a baby is “coming along”. {.law}

Next time you play, if you feel like it, you could notice:

{.qs}
- **When the smile comes.** Is it when your face appears, or while it is being covered? The second was common in the Warsaw recordings. {#q1}
- **Who is leading.** Some babies pull at your hands or cover themselves with the cloth. Not doing so is quite ordinary. {#q2}
- **What you are doing yourself.** You probably pause for a beat and stretch your voice without thinking about it. Nobody taught most of us how to keep someone waiting just long enough. {#q3}
- **When they have had enough.** Turning away or losing interest may just mean time for a rest. That is common sense, not a research finding. {#q4}

If a baby doesn't laugh today, it says nothing much. They may be tired, hungry, somewhere new, or not fond of this game. The studies here are mostly about averages over groups, and single babies often don't follow the average. This essay can't tell you whether a particular baby is developing quickly or slowly, and nor can peekaboo.

For news stories that say “babies already understand…”, three questions are useful:

- **What was measured?** Eyes, hands, or parents' memories? {#n1}
- **Was there a control?** With the crucial thing taken away, was the difference still there? {#n2}
- **How many babies, and has anyone else repeated it?** {#n3}

Last, back to laughter. In 2018 Goldsmiths, University of London, where Addyman worked, put out a news release. Together with a television company, he had asked 390 parents to try five ways of getting a laugh. About seven babies in ten laughed out loud at peekaboo, and parents rated it the funniest. This is a news release and not a paper, and parents who volunteer probably like making babies laugh anyway. But there is something easy to miss in a laboratory: what makes a baby laugh may be not only that the face came back but **whose** it was. Babies are unsettled when an adult's face stays blank ([[why-children-melt-down#ch4|chapter 4 of the essay on meltdowns]]). Seen from the other side, peekaboo turns going away and coming back into a small joke. That last thought is mine, not a finding. {#laugh}

In a sentence: when you cover your face, the baby is most likely waiting for you to come back. Just how they know you're still there is something researchers are still arguing about, and you needn't wait for them to finish before you come back. {#sum .sum}

::: footer
**Sources.** “Abstract” means I read only the abstract; the rest I read in full or in the relevant parts.

Peekaboo and laughter: I. Nomikou et al., Front Psychol 8, 2017; P. Greenfield, J Psychol 82, 1972; W. G. Parrott, H. Gleitman, Cogn Emot 3, 1989 (abstract); W. R. Charlesworth, Child Dev 37, 1966 (abstract); P. Rochat et al., Dev Psychol 35, 1999 (abstract); G. Mireault et al., Br J Dev Psychol 36, 2018 (abstract); C. Addyman, I. Addyman, Comedy Stud 4, 2013 (abstract), and an interview with Addyman at ideas.ted.com; Goldsmiths, University of London, news release, 3 December 2018.

Looking: R. Baillargeon, Dev Psychol 23, 1987; R. Baillargeon, J. DeVos, Child Dev 62, 1991 (abstract); R. Baillargeon, Dev Sci 2, 1999 (abstract); R. Bogartz et al., Infancy 1, 2000, and Dev Psychol 33, 1997 (abstract; the rabbits as told by Margoni et al.); T. Schilling, Infancy 1, 2000 (abstract); M. Haith, Infant Behav Dev 21, 1998 (as reported by Dunn and Bremner); C. Cashon, L. Cohen, Infancy 1, 2000 (abstract); S. Rivera et al., Dev Psychol 35, 1999 (abstract); L. Kunin et al., Nat Hum Behav 8, 2024 (parts); A. Stahl, M. Kibbe, Infant Child Dev 31, 2022 (parts); M. Paulus, Infant Child Dev 31, 2022 (abstract); F. Margoni et al., Psychol Rev 131, 2024 (parts).

Reaching: M. Clearfield et al., Dev Sci 12, 2009 (parts); K. Dunn, J. G. Bremner, Dev Sci 23, 2020; E. Thelen et al., Behav Brain Sci 24, 2001 (abstract); J. Topál et al., Science 321, 2008 (abstract); comment by J. Spencer et al. and reply by J. Topál et al., Science 325, 2009 (abstracts); K. Cuevas, M. A. Bell, Dev Psychol 46, 2010 (parts); J. Shinskey, Y. Munakata, Dev Sci 6, 2003 (parts); B. Hood, P. Willatts, Br J Dev Psychol 4, 1986 (abstract). Piaget's views and Diamond's work are taken second-hand from these papers.

Surprise and learning: A. Stahl, L. Feigenson, Science 348, 2015. Culture: A. Fernald, D. O'Neill, in K. MacDonald (ed.), Parent–Child Play, 1993; the Chinese names from Taiwan's Revised Mandarin Chinese Dictionary (through moedict.tw) and the dialect table in Wiktionary; D. Lancy, Am Anthropol 109, 2007 (parts), which is also the source for what Bruner and Sherwood claimed in 1976. Frontier: ManyBabies 3, Dev Sci 29, 2026 (abstract); B. McMillan et al., Commun Psychol 4, 2026.

**Models.** Chapter 1: eight beats; the learner starts with an even guess that counts as one round and then adds up what it sees; it starts 90% sure that the same face returns, again worth one round; “mostly beat 3” is 70%, with 15% each for beats 2 and 4; surprise is −log₂ of the probability, added over beat and face; random numbers are fixed. Chapter 3: memory = how eye-catching × e^(−wait/3 s), habit = 0.65 × (1 − 0.65^finds); their difference divided by 0.25 is turned into a chance with a normal curve. Chapter 6: looking = 15 seconds, plus or minus “is the movement new?”, plus or minus “does it make sense?”. The first is −3.44 s after 3 viewings and +0.61 s after 7 (the paper's F(1, 48) = 0.22, not told from zero), with a straight line between; the same F, worked back, says that 14 babies can't show a difference under about {=ch6.q} s; the second is set to 3.44 s so that both explanations agree exactly at the default. The novelty of the box itself is the same in both events and is left out. Chapter 7: looking needs a strength of 0.3, reaching that plus the slider's value, with a spread of 0.15 and a normal curve. Chapter 8: the mean divided by the standard deviation equals t divided by the square root of the number of babies, giving {=ch8.a} and {=ch8.b}. This essay was written by Claude (Anthropic's AI) and has not yet been reviewed by a person.
:::
