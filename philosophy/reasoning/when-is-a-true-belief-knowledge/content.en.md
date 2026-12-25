---
lang: en
title: When Is a True Belief Knowledge? The Gettier Problem Explained · A Hands-On Long Read
desc: The Gettier problem explained simply: a stopped clock, ten coins and fake barns, why each fix meets a new counterexample, and what people around the world say.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
:::

# When Is a True Belief Knowledge? The Gettier Problem Explained {#hero}

::: strings
kicker: Philosophy & Reasoning · Reasoning · A hands-on long read
:::

You believe it, you have good reason, and it is true.<br>Does that mean you know it? {.sub}

**Most philosophers answer: not yet.** The clock on the wall stopped yesterday at ten past three. You don’t know that. Today you glance up and believe that it is ten past three, and by chance it is. You believe it. You have a good reason, because the clock has always been right. And it is true. Yet it sounds wrong to say that you **know** the time: you just happened to hit it. In 1963 Edmund Gettier put this trouble on the table in a paper of three pages, and it has been called the **Gettier problem** ever since. For more than sixty years people have tried to add whatever is missing, and time after time a new counterexample has turned up. {.lead}

This page **does not say which repair is right**, because philosophers haven’t agreed on one. For each repair you get the case it handles best, and then the case that troubles it most. You need no philosophy, and every case can be acted out with a few friends. There are five small labs. Where a number in them was made up for this page, it says so. {.note}

## What three things does knowing seem to need? {#ch1}

::: strings
toc: The three conditions
:::

The textbook answer has three parts: it is true, you believe it, and you have a decent reason. Only with all three do you know. {.law}

“There is milk in the fridge.” Does Lin know that? First, is the milk there? If somebody finished it last night, then however sure Lin is, Lin only **thinks** so. Next, does Lin believe it? If the milk is there but Lin is convinced it isn’t, that isn’t knowing either. Finally, what is it based on? If Lin was only guessing, a lucky hit doesn’t count.

Put together, this is usually called “justified true belief”, or JTB for short. “Justified” has nothing to do with law courts here. It just means **having a decent reason**. The branch of philosophy that asks what knowing is goes by the name of epistemology, or the theory of knowledge.

::: lab ch1-model
model.title: Lab 1. Build a case of knowing
model.how: The thought is “there is milk in the fridge”. Flip the three switches any way you like. There are eight combinations, and everyday life has a name for each.
ctl.t: The milk really is there
ctl.b: Lin believes it is there
ctl.r: Lin has a decent reason
cv.true: true
cv.believed: believed
cv.reason: with a reason
cv.aria: A frame with three overlapping circles for true, believed, and with a reason. The patch for the present combination is filled in. When all three hold, the middle patch is gold.
read.name: You could call this
read.v: Knowing, on the textbook answer?
name.k111: all three in place
name.k110: a lucky guess
name.k101: a truth not taken in
name.k100: an unnoticed fact
name.k011: a reasonable mistake
name.k010: a baseless mistake
name.k001: not fooled
name.k000: nothing going on
v.yes: yes
v.no: no
say.k111: The milk is there, Lin believes it, and Lin saw the carton more than half full this morning. <em>The textbook answer says: that is knowing.</em> Chapter 2 makes trouble for it.
say.k110: The milk is there and Lin believes it, but on no basis at all. One lucky hit isn’t knowing.
say.k101: The milk is there and Lin even saw it this morning, yet won’t believe it. The fact is in plain view and hasn’t been taken in.
say.k100: The milk is there, but Lin has no reason to think so and doesn’t think so. Facts don’t need anybody to know them.
say.k011: There was plenty this morning, so Lin has a good reason, but somebody finished it at noon. <em>A good reason can still lead to a mistake.</em> That will matter a great deal.
say.k010: No milk, no reason, and Lin believes it anyway.
say.k001: All the signs said there was milk. Lin still didn’t believe it, and there is none.
say.k000: No milk, no signs of milk, and Lin has no such thought.
:::

Only one of the eight passes. The one to remember is the reasonable mistake: **a good reason doesn’t guarantee the truth**. If only foolproof reasons counted, we would know next to nothing. That is a different problem, called scepticism: see [[are-we-living-in-a-simulation#ch7|Are We Living in a Simulation?, chapter 7]]. This page takes it for granted throughout that we know plenty of everyday things.

How old the “textbook answer” really is, is itself disputed. It is often traced back to Plato. His *Theaetetus* does say that a jury swayed by a clever lawyer may reach a correct opinion and still lack knowledge. The *Meno* asks why knowledge is worth more, when somebody who merely has the right idea of the road to Larisa leads you there just as well. But the *Stanford Encyclopedia of Philosophy* warns that it is a bit of a convenient fiction to treat the three conditions as the definition everybody always accepted. It was mainly spelled out in the twentieth century, by the people attacking it.

All this is about knowing **that something is true**. Knowing how to ride a bicycle and knowing a person are left aside here. {.take}

## If a stopped clock is right by luck, do you know the time? {#ch2}

::: strings
toc: The stopped clock
:::

A stopped clock is right twice a day. In the minute when it is right and in the minutes when it is wrong, the person looking does exactly the same thing. {.law}

The example is in Bertrand Russell’s *Human Knowledge*. You look at a clock that you believe is going but which has in fact stopped, and you happen to look at the very moment when it is right. You gain a true belief, he says, but you can’t be said to have knowledge. Russell used it to show that “true belief” alone is too little, and he didn’t stress that the person also has a good reason. Add that, and the clock makes trouble for the textbook answer: it has always kept good time, so why would you doubt it?

::: lab ch2-model
model.title: Lab 2. When does a glance happen to be right?
model.how: Set the minute at which the clock stopped, then the minute at which you look up. Press “hit it exactly” and watch true and false change places while <strong>your glance stays the same</strong>. Then let a hundred thousand people look at random times of day.
ctl.g: The clock
ctl.stopped: has stopped
ctl.going: is going
ctl.s: Stopped at
ctl.l: Real time
btn.hit: Hit it exactly
btn.run: 100,000 random glances
cv.face: the clock says
cv.real: in fact it is
cv.aria: On the left a clock with hands, and beside it the time on the clock and the real time. Below, a bar for the whole day. Gold lines mark the two minutes at which the stopped clock happens to be right, and a blue triangle marks now.
read.w: You believe it is
read.t: Real time
read.r: The belief is
read.p: Chance that a random glance is right
read.h: Right, out of 100,000
v.right: true
v.wrong: false
share.going: right every time
none: not tried yet
count: {n} people
say.lucky: The clock says {f}, and it is now exactly {n}. The belief is <em>true</em>, and the reason is as good as at any other time. But look up a minute later and you would believe {f} just the same.
say.wrong: The clock says {f} and it is {n}, which puts it {d} min out. You looked up in the same way and believed it in the same way. This time it was <em>wrong</em>.
say.going: The clock is going, so whenever you look, it has kept up with the time. It is {n} and the clock says {f}. <em>Something ties the belief to the fact.</em>
:::

A twelve-hour face has 720 minutes, so the chance that a random glance is right is exactly 1/720. Out of a hundred thousand people, about {=ch2.expect} will hit it on average. They were no more careful than the others and had no better reason. They were lucky. (The lab reads clocks to the whole minute.)

Stories like this are much older than 1963, and they were told in more than one place.

::: diagram dg-early keys=dg.early
cap: Fig. 1. Four stories from before 1963. On the left is what the person went by, on the right the fact that made them right. The dashed line says that the two have nothing to do with each other.
aria: Four rows, each with a red box on the left and a green box on the right, joined by a dashed line. Dharmottara: a mirage, and real water under a rock. Śrīharṣa: mist that looks like smoke, and a real fire on the hill. Peter of Mantua: Plato running, mistaken for Socrates, and Socrates really running in Rome. Russell: a stopped clock, and it is that very time.
h1: went by
h2: the fact
a: Dharmottara, about 770
a1: a mirage ahead
a2: water under a rock
b: Śrīharṣa, 12th century
b1: smoke? only mist
b2: a real fire
c: Peter of Mantua, 14th century
c1: took Plato for him
c2: he runs in Rome
d: Bertrand Russell, 20th century
d1: a stopped clock
d2: that very minute
:::

{.pc}
- **The mirage.** The Indian Buddhist philosopher Dharmottara describes somebody looking for water on a hot day, who sees water ahead and walks to it. It was a mirage, but at that very spot there is water under a rock. {#a1}
- **The mist.** The Indian philosopher Śrīharṣa describes somebody who sees what looks like smoke on a far-off hill and concludes that there is a fire. It isn’t smoke, it is mist, but there is a fire on the hill. He also tells of a gambler who has to say how many shells are in a closed fist, blurts out “five”, and is right. {#a2}
- **The runner.** Peter of Mantua, in Italy, has Plato running beside you. You take him for Socrates, so you believe that Socrates is running. And so he is, in Rome. {#a3}

The two Indian cases aren’t footnotes to a Western story. India had a long debate of its own about awareness that is true by accident. Śrīharṣa used such cases to show that other people’s definitions of knowledge didn’t hold up. Those definitions asked how a moment of awareness came about, which is not the same thing as the three conditions. (This page read these stories in the *Stanford Encyclopedia of Philosophy*, not in the original works.) {.take}

## What are Gettier’s two examples? {#ch3}

::: strings
toc: The two cases of 1963
:::

Start from a false belief that you have good reason to hold, reason carefully from it, and you can arrive at a conclusion that is true by luck. {.law}

Gettier’s paper has three pages and stands on two stepping stones. First, a belief can be well supported and still be false. Second, if you have good reason to believe one thing and correctly work out another from it, you have good reason to believe the other thing too. Both sound harmless. Together they cause the trouble.

### Case one: ten coins {#h.f1 .sub3}

Smith and Jones have applied for the same job. The president of the company has assured Smith that Jones will get it. And ten minutes ago Smith counted the coins in Jones’s pocket: ten. So Smith concludes: **the man who will get the job has ten coins in his pocket.**

As it turns out, Smith gets the job. And, unknown to Smith, there are ten coins in Smith’s own pocket too.

::: diagram dg-coins keys=dg.coins
cap: Fig. 2. One sentence, two people. Smith is thinking of Jones, but what makes the sentence true is Smith.
aria: The red box on the left holds what Smith thinks: Jones gets the job and Jones has ten coins. The green box on the right holds the facts: Smith gets the job and Smith has ten coins. The gold box below holds the sentence that both support: whoever gets the job has ten coins.
h1: what Smith thinks
h2: the facts
a: Jones gets the job
c: Jones: ten coins
b: Smith gets the job
d: Smith: ten coins
e: Whoever gets the job has ten coins
f: true, and Smith believes it
:::

The sentence is true, Smith believes it, and the reasons aren’t bad. But Smith doesn’t know that it is true. What makes it true is the coins in Smith’s own pocket, and Smith never counted those.

With two people and twenty coins you can act it out in a minute.

### Case two: Barcelona {#h.f2 .sub3}

Smith has strong evidence that Jones owns a Ford. For as long as Smith can remember Jones has had a car, always a Ford, and just now Jones offered Smith a lift while driving one. Smith also has a friend called Brown, and has no idea where Brown is.

Smith picks three place names at random and makes three sentences. One of them is: “**Either Jones owns a Ford, or Brown is in Barcelona.**” An “either … or …” sentence is true as long as one half is. Smith believes the first half, and so accepts all three.

In fact Jones doesn’t own a Ford at present. The car was rented. And Brown, by sheer coincidence, is in Barcelona.

::: diagram dg-or keys=dg.or
cap: Fig. 3. The right half makes the whole sentence true. Smith believes it entirely because of the left half.
aria: Red box on the left: Jones owns a Ford, strong evidence, false. Green box on the right: Brown is in Barcelona, picked at random, true. Arrows lead from both to a gold box below: the whole sentence is true.
or: or
a: Jones owns a Ford
a1: strong evidence
a2: false
b: Brown: Barcelona
b1: picked at random
b2: true
c: The whole sentence: true
:::

Both cases go wrong in the same way: **what makes you believe it** isn’t **what makes it true**. Gettier’s conclusion is modest. The three conditions together don’t guarantee that somebody knows. The paper doesn’t say how knowing should be defined.

For how a step of reasoning can be correct while its starting point is false, see [[how-arguments-work#ch2|How Arguments Work, chapter 2]]. {.take}

## Is it enough to ban false steps? {#ch4}

::: strings
toc: No false steps?
:::

The most natural repair is that the conclusion mustn’t come by way of a false step. That stops both of Gettier’s cases. It doesn’t stop a simple case of mistaken seeing. {.law}

Russell had written something like it by 1912: a true belief isn’t knowledge when it is deduced from a false one. In the example, somebody believes that the late Prime Minister’s name began with a B. That was right: it was Campbell-Bannerman, whose surname Russell counts as Bannerman. But the person was thinking of Balfour.

**What it does best.** Smith’s sentence about ten coins came by way of “Jones will get the job”, which is false. The one about Barcelona came by way of “Jones owns a Ford”, also false. Add “no false steps”, and both cases are out.

**What troubles it.** Some beliefs involve no reasoning at all. This story is from the *Stanford Encyclopedia of Philosophy*. James, sitting on a park bench, sees a dog in the field and believes that there is a dog in the field. What James sees is a robot dog, a perfect likeness, and James has never heard of such things. But a few feet away there is a real dog, hidden from view.

::: diagram dg-dog keys=dg.dog
cap: Fig. 4. What James sees isn’t a dog, and the dog can’t be seen. The sentence is true, and there is no step of reasoning to blame.
aria: On the left is James, with an arrow pointing to a robot dog in red. Farther right is a screen, and behind it a real dog drawn in dashed green. The gold box below says: there is a dog in the field, true.
a: James
b: robot dog
c: real dog
d: hidden
e: “There is a dog in the field”: true
:::

James didn’t first think “that thing is a real dog” and then work out that there is a dog in the field. James looked and believed. Defenders of the repair reply that there is an unspoken assumption, such as “what I’m seeing is a real dog”, and that the stopped clock hides one too: “this clock is going”. That does rescue some cases, at a price. We silently assume a great many things, and some of them are false without stopping us from knowing other things. So you have to say which assumptions count as steps.

Try it yourself. Ask a friend to put a convincing plastic apple on the table and hide a real one behind a bowl. You glance over and say “there’s an apple on the table”. Were you right? Did you know? {.take}

## What are fake barns, and why do they matter? {#ch5}

::: strings
toc: Fake barns
:::

Henry is looking at a real barn, sees it clearly, and does no reasoning. It’s just that everything around it is fake. Many philosophers say that Henry doesn’t know, but this case is heavily disputed. {.law}

Try another way. Forget about reasons and demand that **the fact itself caused the belief**. This is the causal theory, put forward by Alvin Goldman in 1967. It deals neatly with the stopped clock: its being ten past three did nothing to the hands. It deals with the ten coins too: the coins in Smith’s own pocket played no part in Smith’s thinking.

The case that troubles it also appeared in a paper by Goldman, in 1976. (The *Stanford Encyclopedia* credits the idea to Carl Ginet.) Henry is driving through the country. People there have put up many **fake barns**, which look like barns from the road but are only a front wall. Henry doesn’t know this, looks at one building and thinks “that’s a barn”. By luck it is the only real barn around.

Light from a real barn reached Henry’s eyes, and the belief followed. The causal chain is intact. But had Henry looked at any of the others, the thought would have been the same, and wrong.

::: lab ch5-model
model.title: Lab 3. With more fakes around, are the same eyes still reliable?
model.how: A field holds 20 buildings. The one in the gold ring is the one Henry is looking at, and it is always real. Change how many of the others are fake, and then change the area over which “reliable” is counted. The county has 400 buildings, and there are no fakes outside this field. These numbers were made up for this page.
ctl.f: Fake barns in the field
ctl.w: Count “reliable” over
ctl.one: this barn only
ctl.field: the field
ctl.county: the county
btn.mix: Move the fakes around
cv.this: gold ring: the one Henry sees
cv.aria: Two rows of ten small buildings. Solid green ones are real barns, dashed red outlines are fakes. The eighth in the first row has a gold ring: it is the one Henry is looking at, and it is always real.
leg.real: real barn
leg.fake: front wall only
of: {n} of 20
read.one: Henry, this time
read.r: Right within the field
read.c: Right across the county
read.h: Over the area you chose
v.true: true, and seen clearly
say.none: There are no fakes. Whichever way you count, it is 100%, and everybody says that Henry <em>knows</em>.
say.one: Counting only the barn in front of Henry, the record is 100%. But counted that way, every belief that happens to be true scores 100%, and <em>“reliable” says nothing</em>. Over the field it is {p}%, over the county {q}%.
say.field: Anyone who glances around this field and says “barn” is right about {r} of the 20 buildings, or <em>{p}%</em>. The one Henry sees is still real. Over the whole county it is {q}%.
say.county: Over the whole county the same eyes are right <em>{q}%</em> of the time. Over this field alone it is {p}% ({r} real, {f} fake). Henry hasn’t changed. What changed is <em>where you count</em>.
:::

As you drag the slider, nothing changes about the barn in front of Henry, Henry’s eyes, or Henry’s thought. Only the neighbours change. So some say that Henry knows, and that what stands round about is beside the point. Others say no, it was too close a thing. Ordinary people are divided too: chapter 8 has the numbers.

The lab shows a second trouble. One and the same glance counts as “looking in this field” and as “looking in this county”. Which of them is the method Henry used? The lab can work out both shares, but it can’t tell you which one counts. Chapter 7 comes back to that.

An everyday fake barn: a few perfect forgeries have got into a stack of genuine banknotes. The one you pull out happens to be genuine, and you say “this one’s real”. {.take}

## What are sensitivity and safety? {#ch6}

::: strings
toc: Sensitivity and safety
:::

Two repairs both ask what would happen if things were slightly different. One asks: if it weren’t true, would you still believe it? The other asks: in cases much like this one, would believing it lead you wrong? They sound like the same question, and they aren’t. {.law}

**Sensitivity** (Robert Nozick, 1981): if it weren’t true, you wouldn’t believe it. The stopped clock fails. If it weren’t ten past three, you would still believe that it was. The mirage fails too. With no water under the rock, the walker would have believed in it all the same.

**Safety** (Ernest Sosa, 1999): in all the situations not far from the actual one in which you believe it, it is true. In other words, you couldn’t easily have gone wrong.

**What safety does best** is just what sensitivity finds hardest: some possibilities are too remote to worry about. Philosophers like to imagine a demon that has robbed you of your hands and feeds you a false picture of everything, hands included. You believe that you aren’t its victim. If there are no such demons anywhere near the real state of things, believing it doesn’t lead you wrong in any situation close to yours, so the belief is safe. The stopped clock and the fake barns still come out unsafe.

Each way things might have been is called a **possible world**. It isn’t another planet, only “suppose it had gone like this”. Below, such worlds are drawn as rings of dots. The closer to the middle, the less they differ from what actually happened.

::: lab ch6-model
model.title: Lab 4. Nearby worlds
model.how: The middle is the actual world, and each dot is one way things might have been. Sensitivity looks at <strong>the nearest worlds where the claim is false</strong> (ringed in white): do you still believe it there? Safety looks at <strong>every world inside the gold area</strong>: do you believe it anywhere it is false? No rule says how big that area should be, so you choose. When you change it, only safety can change.
ctl.s: Story
story.cup: cup on the table
story.mirage: mirage
story.barn: fake barns
story.rock: no room for a fake
story.demon: not a demon’s victim
story.party: the party that moves
desc.cup: In good light you look at the cup on the table and believe that <strong>there is a cup on the table</strong>. Had somebody cleared it away, you would see a bare table. Only very far out is there a perfect hologram.
desc.mirage: You are looking at a mirage and believe that <strong>there is water there</strong>. Under a rock, there is. Without it you would have seen exactly the same.
desc.barn: Henry believes that <strong>there is a barn on that spot</strong>. A fake front could easily have stood there instead.
desc.rock: The same country full of fakes, but the ground under this real barn couldn’t hold a fake. Without the barn there would be nothing there. A little farther out, a fake could have been put up after all.
desc.demon: You believe that <strong>you aren’t a handless victim fooled by a demon</strong>. A world like that is extremely far away. But if you were in it, you would think the same.
desc.party: You believe that <strong>the party is in the house Judy pointed out</strong>. Judy is right. But the party moves if Michael shows up, and you very nearly came dressed as Michael.
ctl.r: How near is “nearby”?
ring: ring {n}
cv.near: gold: “nearby”, as you set it
cv.placed: dots: placed by this page
cv.aria: A dot in the middle stands for the actual world. Six rings of small dots around it stand for worlds that differ more and more. Solid green: believed and true. Solid red: believed but false. Hollow: not believed. The gold disc is the nearby area the reader has chosen. White rings mark the nearest worlds where the claim is false. A note at the bottom says that the reader sets how far “nearby” reaches and that this page placed the dots.
leg.tb: believed, true
leg.fb: believed, false
leg.fn: false, not believed
leg.tn: true, not believed
leg.near: nearest false worlds
read.a: Sensitive?
read.b: Safe?
read.u: Do philosophers usually call it knowing?
v.yes: passes
v.no: fails
u.yes: mostly yes
u.no: mostly no
say.a1: The nearest worlds where it is false are on ring {k}, and there you <em>wouldn’t</em> believe it.
say.a0: The nearest worlds where it is false are on ring {k}, and there you <em>would still</em> believe it.
say.b1: Out to ring {n}, you are never wrong in believing it.
say.b0: Out to ring {n}, worlds in which you believe it wrongly: {m}.
say.same: This time the two tests agree.
say.part: <em>Here the two tests part.</em>
:::

Which ring each dot sits on was decided for this page, to fit the stories. Nobody measured it. What the lab shows is how the two tests read the same picture.

**The hardest case for sensitivity** is the demon. You surely know that you have hands. But “I’m not a handless victim fooled by a demon” isn’t knowledge by this test, because if you were being fooled you would still think so. You end up saying: “George knows that he has hands, but he doesn’t know that he isn’t a handless victim of a demon.” Keith DeRose called sentences like that abominable conjunctions. (A conjunction is two claims joined into one, here with “but”.) Most philosophers have given up sensitivity for such reasons, though it still has defenders.

**The fake barns trouble it too.** Saul Kripke pointed out that if no fake could have stood on that particular spot, Henry’s belief becomes sensitive after all. And there is a neater twist. Suppose that all the fakes are green and all the real barns red, and Henry has no idea that the colour means anything.

::: diagram dg-red keys=dg.red
cap: Fig. 5. Kripke’s red barn. By the sensitivity test Henry knows “that’s a red barn” but doesn’t know “that’s a barn”.
aria: The key at the top: red means a real barn, green a fake front. First box, the belief that it is a barn: with a fake in its place Henry would still believe it, so it is not sensitive. Second box, the belief that it is a red barn: a fake would be green and Henry wouldn’t believe it, so it is sensitive.
h: How it is there (Henry has no idea)
a: every real barn is red
b: every fake front is green
c: “That’s a barn”
c1: If false: a green fake, still believed
c2: not sensitive
d: “That’s a red barn”
d1: If false: it’s green, so not believed
d2: sensitive
:::

**The hardest case for safety** is the party, from Juan Comesaña in 2005. A host asks Judy to give the guests directions, and the directions are correct. But the host doesn’t want Michael to find the party, so if Judy sees Michael, it will be moved. One guest very nearly came in a lifelike Michael costume. In the end the guest didn’t wear it, asked Judy the way, and got there. Comesaña says that this guest knew where the party was, and yet had come within a whisker of being wrong.

Defenders of safety can answer that the world with the costume isn’t “nearby”. And that brings us to the softest spot of all: **how near is “nearby”, and who decides?** That is the slider you have just been dragging. Timothy Williamson simply grants that sometimes we must first judge whether somebody knows before we can say whether a case is near enough. If so, safety can still help us see clearly, but it can’t serve as a definition of knowing. {.take}

## Is a reliable method enough, or real skill? {#ch7}

::: strings
toc: Reliability and skill
:::

Reliabilism asks whether the method usually gets things right. The skill view asks whether getting it right this time was your doing. Both have hold of something important, and each has a case it can’t shake off. {.law}

**Reliabilism**, as in Goldman’s paper of 1979. A thermometer can’t give reasons, but it is accurate. Small children and dogs can’t give reasons either, and we still say that they know where the bowl is. So what matters isn’t being able to give reasons. It is that the belief came from a **method that usually arrives at the truth**. Guessing isn’t reliable. Seeing, remembering and counting mostly are. This is what it does best: nobody has to be able to defend themselves in order to know.

What troubles it is **Norman**, from Laurence BonJour in 1980. Norman has a perfectly reliable power of clairvoyance, and no reason at all to think that there is such a thing. One day a thought pops up: the President is in New York. It is right. The method is reliable, but from where Norman stands, how does it differ from a thought out of nowhere? BonJour’s answer is that Norman isn’t justified in believing it. On the old three conditions, then, Norman doesn’t know.

You have met the second difficulty in Lab 3. The same glance is reliable as a case of “looking at things” and unreliable as a case of “looking at barns in a field of fakes”. Every act belongs to countless “methods”. Which one should count? This is called the **generality problem**.

**The skill view**, as in Sosa’s book of 2007. Sosa compares believing to archery. A shot can **hit**, it can be **skilful**, and it can **hit because it was skilful**. Only the third is like knowing.

::: diagram dg-archer keys=dg.archer
cap: Fig. 6. Two gusts of wind. The shot was good and it hit the target, but it hit thanks to the second gust. Schematic.
aria: An arrow flies from the left to a target on the right. The dashed line is the straight path it should have taken. The gold line is the actual path: one gust blows it off course and a second blows it back to the centre. Three lines of text below: it hit, the shot was skilful, but it didn’t hit because of the skill.
a: gust 1: off course
b: gust 2: back again
c: Did it hit? Yes.
d: Was it a skilful shot? Yes.
e: Did it hit because of the skill? No.
:::

Gettier’s cases are like that arrow: first a stroke of bad luck (what the president said was wrong), then a stroke of good luck (Smith had ten coins too). This is where the skill view is at its most elegant.

It has two difficulties. The first is the fake barns. Henry’s eyesight was fine and Henry got it right; no wind was blowing. Sosa accepts what follows, that at this level Henry **does** know, and lacks only something higher, a grasp of how reliable one is. To those who disagree, that amounts to admitting that the repair misses a case. The second is **asking the way**, from Jennifer Lackey in 2007. Morris has just arrived in Chicago and asks the first passer-by how to get to the Sears Tower. The directions are perfect, and of course Morris now knows the way. But most of the credit belongs to the passer-by. John Greco and others reply that two people can share the credit.

You can play the archer on a table. Flick a coin towards a circle while a friend blows it off course and then back. {.take}

## Do people everywhere see it the same way? {#ch8}

::: strings
toc: What people around the world say
:::

A small study in 2001 said that people in East and West judge differently. Much larger later studies didn’t bear that out. But how you ask matters a great deal. {.law}

This page keeps saying that something “sounds wrong”. Sounds wrong to **whom**? In 2001 Jonathan Weinberg, Shaun Nichols and Stephen Stich put a story to students at Rutgers University in the United States. Jill has driven a Buick for many years, so Bob thinks that Jill drives an American car. Bob doesn’t know that the Buick was stolen recently, and that Jill has replaced it with a Pontiac, which is also an American car. Does Bob **really know**, or **only believe**?

Of the 66 students of European descent, {=ch8.west}% chose “only believes”. Of the 23 of East Asian descent, {=ch8.east}% did, and of the 23 of South Asian descent, {=ch8.south}%. So the paper asked whether the “intuitions” of philosophers, their sense of what sounds right, might be just one group’s habit.

It was a good question, but groups of 23 are very small. The studies that followed got bigger and bigger.

::: diagram dg-sizes keys=dg.sizes
cap: Fig. 7. How many people’s answers were counted, drawn to scale. The top bar is each Asian group of 2001, so thin that you can hardly see it.
aria: Four bars, their length in proportion to the number of people. 2001, each Asian group, 23. 2015, four countries, 245. 2017, 23 countries, 2,230. 2024, 19 regions, 4,826.
a: 2001, each Asian group
b: 2015, four countries
c: 2017, 23 countries
d: 2024, 19 regions
:::

{.pc}
- **First, the same question again.** In 2015 Minsun Kim and Yuan Yuan reported that they had used the same story with a larger group of East Asians, and found no difference between East and West. Hamid Seyedsayamdost also reported no significant difference. This page read only the abstracts of these two papers. {#b1}
- **2015.** Edouard Machery and others asked 521 people in the United States, Brazil, India and Japan, and counted the answers of 245. They left out those who thought that the person in the story had no good reason in the first place. Offered the choice “she feels like she knows, but she doesn’t actually know”, most people picked it in every country, from about 65% to about 95%. {#b2}
- **2017.** Many of the same researchers widened this to 23 countries, 24 sites and 17 languages, with 2,230 people counted. With a similar choice of answers, most people at 23 of the 24 sites said that it wasn’t knowing. The one exception was a group of Bedouins in Israel. It had only 21 people, and the authors themselves ask readers to be cautious about it. Men and women gave the same kind of answers. {#b3}

But when the same people were asked **straight out** whether the person knows or doesn’t, the picture was far messier. “Doesn’t know” was clearly above half at only 8 sites, and clearly below half at 5. Same story, different question, and a majority can turn into a minority.

In 2024 Braeden Hall and others published a large repeat study, with its plan registered in advance: 19 regions and 4,826 people. Each read three stories. Most answered on a sliding scale between “believes” and “knows”, and the researchers then converted the marks into one or the other.

::: diagram dg-hall keys=dg.hall
cap: Fig. 8. The study of 2024: how many said that the person “knows”, drawn to scale. The dashed line is one half.
aria: Three groups of three bars. The squirrel story: plain case 71%, lucky case 60%, mistaken case 23%. The fake barn story: 63%, 50%, 20%. The diamond story: 35%, 18%, 10%. A dashed upright line marks 50%.
squirrel: spotting a squirrel
barn: a real house among fakes
diamond: spotting a diamond
k1: plain case: got it right
k2: lucky case: right, but fakes around
k3: got it wrong
:::

Taking the three stories together, {=ch8.all1}% said “knows” in the plain case, {=ch8.all2}% in the lucky case and {=ch8.all3}% in the mistaken case. So two things are true at once: **luck does make people less ready to say “knows”, but only somewhat, and nothing like as much as a real mistake does.** On the fake barn story {=ch8.barn}% said that the person knew, which is an even split.

Three cautions. Nearly half of those who took part were left out, mostly because they missed a question checking that they had followed the story. Those who remained were young, 25 on average, nearly half of them answered in the United States or Germany, and most of the 19 regions are in Europe. And with the diamond, only about a third said “knows” even in the plain case, which suggests that the story itself is hard to follow.

So “it sounds wrong” is neither one region’s quirk nor something on which everybody agrees. For the good and bad sides of testing definitions against cases, see [[what-is-the-trolley-problem#ch9]]. For how wording sways answers, see [[what-is-the-trolley-problem#ch7]]. {.take}

## Why does every fix seem to fail? {#ch9}

::: strings
toc: Why the fixes never end
:::

As long as there is a gap between “the conditions are met” and “it is true”, one fixed recipe will turn out a new counterexample. {.law}

The recipe was written down by Linda Zagzebski in 1994.

::: diagram dg-recipe keys=dg.recipe
cap: Fig. 9. A recipe for counterexamples: one stroke of bad luck, then one of good luck.
aria: Three boxes from top to bottom, joined by arrows. Step one, meet the conditions: believed, with a reason, plus anything else you like. Step two, bad luck: all conditions are met and the belief is still false. Step three, good luck: something unrelated makes it true after all.
a: 1. Meet the conditions
a1: belief, a reason, plus anything you like
b: 2. Add some bad luck
b1: all conditions met, and still it’s false
c: 3. Add some good luck
c1: something unrelated makes it true again
:::

Try it out. Mary comes into the house, sees her husband in a chair in the living room, and believes “my husband is in the living room”. It is in fact his brother, who looks just like him and who, as far as Mary knew, was far away (bad luck). But her husband is in the living room too, sitting where Mary can’t see him (good luck).

Whether step two can be done depends entirely on the gap. If the condition you add doesn’t guarantee that the belief is true, the gap is there and the recipe works. If it **does guarantee it**, the recipe fails, but trouble can still come from another side. “The fact itself caused the belief” is a condition of that kind, because something that isn’t so can’t cause anything. Its trouble is the fake barns. And if you accept only reasons that can never mislead, you ask so much that hardly any everyday belief would count as knowing.

::: lab ch9-model
model.title: Lab 5. Fixes and counterexamples
model.how: Pick a fix and see what it says about nine cases. The “textbook” verdict is the one usually given in philosophy books. As chapter 8 showed, not everybody shares it. Cells marked “worked out here” were derived for this page from the wording of the rule; the others follow a source.
ctl.p: Fix
patch.jtb: the old three
patch.lemma: no false steps
patch.cause: cause
patch.rely: reliability
patch.sens: sensitivity
patch.safe: safety
patch.skill: skill
rule.jtb: True, believed, and with a decent reason.
rule.lemma: The old three, plus: not worked out by way of anything false.
rule.cause: True, believed, and the belief was caused by the fact.
rule.rely: True, believed, and the belief came from a method that is usually reliable. Methods are taken broadly here, such as “seeing” or “reading clocks”. Take them more narrowly and several answers change: that is the generality problem of chapter 7.
rule.sens: True, believed, and if it weren’t true you wouldn’t believe it.
rule.safe: True, believed, and in nearby situations believing it wouldn’t lead you wrong.
rule.skill: True, believed, and right because of your skill.
read.a: Agree with the textbook
read.b: Clash
read.c: Disputed
say.clean: Of the nine cases, the number that clash is <em>{n}</em>.
say.mixed: Of the nine cases, the number that clash is <em>{n}</em>. The number that depend on how you read the rule is {m}.
case.sight: Seeing the cup on the table in good light
case.clock: The stopped clock that happens to be right
case.coins: The ten coins
case.dog: The robot dog and the hidden real one
case.barn: The only real barn
case.norman: Norman, clairvoyant without knowing it
case.demon: “I’m not a demon’s victim”
case.party: The party that moves
case.visitor: Morris asking a passer-by
mark.ok: agrees
mark.clash: clash
mark.open: disputed
mark.own: (worked out here)
line.yy: Textbook: knows. This rule: knows.
line.nn: Textbook: doesn’t know. This rule: doesn’t know.
line.yn: Textbook: knows. This rule: doesn’t know.
line.ny: Textbook: doesn’t know. This rule: knows.
line.yd: Textbook: knows. This rule: hard to say.
line.nd: Textbook: doesn’t know. This rule: hard to say.
why.jtb-clock: The clock has always kept time, so the reason is good.
why.jtb-coins: This is Gettier’s first case.
why.jtb-dog: Seen with one’s own eyes, so the reason is good.
why.jtb-barn: Seen clearly, so the reason is good.
why.lemma-clock: It depends whether “this clock is going” counts as a step.
why.lemma-dog: James looked and believed. There was no reasoning.
why.lemma-barn: No reasoning, and nothing false along the way.
why.cause-barn: A real barn did cause the belief.
why.cause-norman: The story doesn’t say how the power is linked to the President.
why.cause-demon: How does something that isn’t happening cause a belief?
why.rely-clock: Reading a clock usually gets the time right.
why.rely-coins: Trusting an assurance, counting coins and reasoning with care usually lead to the truth.
why.rely-dog: Eyes are usually reliable, even if this time they saw a machine.
why.rely-barn: Eyes are usually reliable. Counted over this field alone, they wouldn’t be.
why.rely-norman: The clairvoyance is perfectly reliable.
why.rely-demon: It depends which method you say the belief came from.
why.sens-barn: It depends whether a fake could have stood on that spot.
why.sens-norman: Were the President elsewhere, the thought wouldn’t have come.
why.sens-demon: If you were being fooled, you would still think so.
why.sens-party: Had the party moved, a guest dressed as Michael would still believe it.
why.safe-norman: The power never errs, so it doesn’t err nearby either.
why.safe-party: The guest nearly wore the costume. Is that world “nearby”? If so, not safe.
why.skill-barn: Sosa accepts this result: Henry knows.
why.skill-norman: Is a reliable power you know nothing about a skill?
why.skill-demon: What skill makes this belief right?
why.skill-party: The directions were Judy’s, so it is the same question as with Morris.
why.skill-visitor: Most of the credit is the passer-by’s, though some say it can be shared.
:::

There are seven rules, and not one agrees with all nine textbook verdicts. That doesn’t prove that there is no answer. You can change the rule. Or you can say that the textbook verdict is wrong, as Sosa does with the fake barns. The table shows only the simplest form of each rule, and all of them have since been refined. Of its 63 cells, {=ch9.sourced} follow a source this page read. The other {=ch9.own} were worked out here from the wording of the rule and are marked so. You may well read some of them differently.

**Then stop trying to define it?** That is the road taken in Williamson’s book of 2000, known as **knowledge first**. You can’t break “animal” down into more basic terms, so why should “knowing” break down? Take it as the starting point instead, and use it to explain other things. Your evidence, for example, is simply what you know. What it does best is explain such other things, and sixty years of failed repairs make the road look attractive. What troubles it is that there is no very straightforward argument for it: you have to judge it by how well it works. And if you ask why the stopped clock doesn’t count, it won’t hand you a ready-made test. It offers no definition, so it isn’t in the table. Williamson still holds that whatever is known must be true, and must be safe.

**Or ask a different question?** In 1990 Edward Craig asked what people need the word “know” for. His answer: to mark whose word can be relied on. Seen that way, some blur at the edges is no surprise.

Don’t draw too much from all this. **“Nobody has written a definition that everybody accepts” doesn’t mean “nobody knows anything”.** Nobody can say how many grains make a heap either (see [[why-achilles-catches-the-tortoise#ch6]]), and there are heaps all the same. {.take}

## What is still disputed, as of December 2026? {#ch10}

::: strings
toc: What is still disputed
:::

Everybody knows the cases by now. The disputes are about what they show, how many kinds of luck there are, and whether anything besides truth and evidence bears on knowing. {.law}

**Do the stakes affect whether you know?** In 2005 Jason Stanley told a pair of stories. On a Friday afternoon Hannah and her wife Sarah mean to pay in their cheques, but the queues at the bank are long. Two weeks ago Hannah was there on a Saturday and it was open. If nothing much depends on it, Hannah says “I know the bank will be open tomorrow”, and that sounds fine. If a big bill is due and the money has to be in by Saturday, and Sarah points out that banks change their hours, Hannah says “I don’t know that it will be open”. That sounds fine too. The evidence is the same. Only the stakes have changed.

{.pc}
- **Some say** that the stakes do affect knowing. The more it matters, the harder it is to know. {#c1}
- **Others say** that what changes is when it is proper to say “I know”, not the knowing itself. Otherwise we would have to accept oddities like “I knew it until it became important”. {#c2}
- **Others again say** that “know” works like “tall”: the standard shifts with the conversation. {#c3}

**Are there two kinds of luck?** Sometimes things go wrong along the way, as with the robot dog: what was seen has nothing to do with the fact. Sometimes the trouble is in the surroundings, as with the fake barns: what was seen was the fact, but the neighbours were treacherous. A paper by Zhang and Zhao, published in November 2026, argues that theories about nearby worlds do well with the second kind, that theories about what explains the belief do well with the first, and that the two should be combined. This page read only the abstract.

**Do children see it this way too?** A preprint made public in February 2026 (Amirhaftehran, Proft and Rakoczy) showed adults, and children aged 5 to 8, short films in which an object is moved and somebody turns out to be right about it by luck. According to the abstract, both adults and children sometimes said that this person “knows”, but far less often than when the person had seen everything. The authors take this to support the idea that “know” is more basic than “believe”. The preprint hasn’t been peer reviewed, and this page read only the abstract.

**Is the old answer really old?** Several scholars who study the history argue that knowledge was not, as the story goes, always defined as justified true belief. If they are right, what Gettier overturned was a rather young definition.

**What isn’t settled should be called unsettled**: how near “nearby” is, whether Henry knows, and whether knowing can be defined at all. {.take}

## How does this help when you hear a claim? {#ch11}

::: strings
toc: Using it on what you hear
:::

Besides “is it true?”, ask one more thing: “if it weren’t true, would I be hearing exactly the same?” {.law}

Stopped clocks are common in daily life. An account that says “the market will fall tomorrow” every day will be right one day. An old news story gets passed round again, and by chance something similar happened today. You believed it and you were right, and next time you will be no better off.

The Mohists of ancient China had a practical way of sorting this. Their Canons list three ways of coming to know: by hearing, by explanation, and in person. A comment in the same collection adds that hearing is having it passed on to you, and in person is having observed it yourself. For explanation it gives the example that squares don’t rotate. Chris Fraser, who studies the Mohists, sets this out in the *Stanford Encyclopedia of Philosophy*.

::: diagram dg-mo keys=dg.mo
cap: Fig. 10. The Mohists’ three ways of coming to know. The questions were added for this page and aren’t in the Mohist text.
aria: Three boxes. Hearing, somebody told you: would they say it anyway? Explanation, you worked it out: is any step false? In person, you saw it yourself: are there fake barns about?
a: Hearing: somebody told you
a1: Ask: would they say it anyway?
b: Explanation: you worked it out
b1: Ask: is any step along the way false?
c: In person: you saw it yourself
c1: Ask: are there “fake barns” about?
:::

This doesn’t mean that the Mohists had answered Gettier in advance. Fraser points out that their account of knowing doesn’t mention beliefs, propositions or truth. It is more about being able to recognise things and tell them apart, which is a different set of questions. What Confucius tells his student Zilu in the *Analects* isn’t a definition either. It is an attitude: to count what you know as known, and what you don’t know as not known, is to know. (The Chinese texts were read on Wikisource.)

When a claim reaches you, five questions to run through:

{.qs}
- **How did I come by this?** Heard it, worked it out, or saw it? Settle that first. {#q1}
- **If it weren’t true, would I be hearing the same thing?** If so, it is like the stopped clock. {#q2}
- **Is any step along the way false?** A correct conclusion doesn’t make the route correct. {#q3}
- **How many fakes are there round about?** The same eyes are reliable where most things are genuine, and unreliable where many aren’t. {#q4}
- **How good is this source as a rule?** Count its misses along with its hits, and don’t just remember the one time it was right. {#q5}

The second question is the same as asking whether a piece of evidence carries any weight. If you would see the same thing either way, seeing it tells you nothing. For the arithmetic, see [[bayes-updating#step2]]. For what to look at when an expert speaks, see [[how-arguments-work#ch6]]. For why a sentence heard often starts to feel true, see [[why-we-believe-wrong-things#ch5]]. The way a thing was found matters too: the same sight can count for something or for nothing, see [[what-is-the-raven-paradox#ch5]]. For how science makes lucky hits rarer by having many people check, see [[how-science-decides#ch8]].

Back to the clock. You believed it, you had a reason, and the time was right, but **nothing tied your belief to the fact**. What philosophers have argued about for more than sixty years is how to say exactly what that tie is. You can do the simple thing without waiting for them: **look at another clock.** {#p.sum .sum}

If you take away one thing: when a claim comes true, don’t count it as known just yet. See whether it would come true next time. {.take}

::: footer
**Read in full, or the parts used.** E. Gettier, “Is Justified True Belief Knowledge?”, *Analysis* 23 (1963), in full. B. Russell, *The Problems of Philosophy* (1912), chapter 13; *Human Knowledge: Its Scope and Limits* (1948), the clock at pp. 113 and 170, in the scanned text at archive.org. Plato, *Theaetetus* and *Meno*, in Jowett’s translation. *Stanford Encyclopedia of Philosophy*: “The Analysis of Knowledge” (revised January 2026), “Reliabilist Epistemology”, “Virtue Epistemology”, “Śrīharṣa”, “Mohist Canons”. J. Weinberg, S. Nichols and S. Stich, “Normativity and Epistemic Intuitions”, *Philosophical Topics* 29 (2001). E. Machery and others, “Gettier Across Cultures”, *Noûs* (online 2015); E. Machery and others, “The Gettier Intuition from South America to Asia”, *Journal of Indian Council of Philosophical Research* (2017). B. Hall and others, registered replication report, *Advances in Methods and Practices in Psychological Science* 7(4) (2024); the 4,826 people are those of its text and tables, while its abstract says 4,724 and gives no reason for the difference. The *Mozi* and the *Analects*, Chinese text on Wikisource.

**Second-hand.** The views of Goldman, Nozick, Sosa, DeRose, Kripke, Comesaña, Williamson, Zagzebski, Stanley, Craig, BonJour, Lackey and Greco, and the cases of Dharmottara, Śrīharṣa and Peter of Mantua, are given as the *Stanford Encyclopedia of Philosophy* reports them. The original works were not read.

**Abstract only.** M. Kim and Y. Yuan (*Episteme*, 2015); H. Seyedsayamdost (*Episteme*, 2015); Zhang and Zhao (*Episteme*, 2026); Amirhaftehran, Proft and Rakoczy (preprint, 2026). A list with links is in BRIEF.md in this page’s source folder.

**Models.** Labs 1 and 2 are exact. The hundred thousand glances are simulated with seeded random numbers. The 20 and 400 buildings of Lab 3 were made up for this page. The dots of Lab 4 were placed for this page to fit the stories, and the two tests are computed as the *Stanford Encyclopedia* words them. The table of Lab 5 was put together for this page.

Written by Claude Code (claude-opus-5-6) and checked against the sources above while writing. No human expert has reviewed it.
:::
