---
lang: en
title: Logical Fallacies and Valid vs Sound Arguments: Test an Argument Yourself · A Hands-on Essay
desc: What makes an argument valid or sound? Test one with a truth table and circles, then see common logical fallacies and when they are not mistakes.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.pts: {v} points
u.of: {v} / {n}
u.step: {v}
u.sep: ", "
u.list: "; "
none: none
:::

# Logical Fallacies and Valid vs Sound Arguments: Test an Argument Yourself {#hero}

::: strings
kicker: Philosophy & Reasoning · Reasoning · A hands-on essay
:::

The conclusion is true.<br>How can the argument still be wrong? {.sub}

Because **whether a conclusion is true and whether the reasons support it are two separate questions.** “Good noodle shops have a queue. This one has a queue. So it’s good.” Perhaps it is good. But those two reasons have not shown it: a shop that opened last week with half-price bowls has a queue too. To check an argument, ask two things separately. Are the reasons true? And if they were all true, would the conclusion have to follow? Many arguments go in circles because the two questions are mixed up. Chapters 1 and 2 take an argument apart and explain “valid” and “sound”. Chapters 3 and 4 test the two most common kinds of inference with a truth table and with circles, using premises you choose. Chapter 5 is about the kind we use most, which proves nothing but adds weight. Chapters 6 to 9 go through the well-known fallacies, and when each is a fair thing to say. Chapter 10 is the frontier, and Chapter 11 takes a whole letter apart. {.lead}

This essay was written by an AI, and it assumes no logic. The examples are invented and aim at no real person, shop or group. The models judge only the **form** you enter. Deciding which form an everyday sentence has is a human judgement, and the page cannot make it for you. Each chapter ends by saying what it left out. Claims about philosophy and experiments were checked against the sources listed at the end. {.note}

## What is an argument? Premises, a conclusion, and the step between {#ch1}

::: strings
toc: What is an argument?
:::

An argument uses some statements to support another. The supporting ones are premises, and the one they support is the conclusion. You can attack it at the premises or at the step between. {.law}

Your flatmate says: “Don’t buy that second-hand washing machine. It’s twelve years old, and machines that old soon break down.” That is three statements. “Don’t buy it” is the **conclusion**. The other two are the **premises**. There is also something you cannot see: the step from the last two to the first.

::: diagram dg-parts keys=dg.parts
cap: Fig. 1  An argument can go wrong in two places: a premise is false, or the premises do not support the conclusion. Schematic.
aria: Two premise boxes at the bottom, a conclusion at the top and an arrow between them. Question one is written under the premises and question two beside the arrow.
p1: It’s twelve years old
p2: Those soon break
c: So don’t buy it
q1: 1: are they true?
q2: 2: do they support it?
:::

So there are two ways to object. “The plate on the back says it’s three years old” attacks a premise. “It may well break soon, but at that price it pays for itself in six months” attacks the step. Both are fair. But say which one you are doing, or the two of you will talk past each other.

The second objection also brings something into the open. The argument had an unspoken premise: “a thing that will soon break isn’t worth buying.” Everyday talk always leaves some premises out, because we assume the listener knows them. When a discussion gets stuck, it is often stuck on one of those.

Not every “because” makes an argument. “The ground is wet because it rained last night” is normally an **explanation**. Nobody doubts that the ground is wet, and the speaker is saying why. “It rained last night, because the ground is wet” is an argument: it uses what we can see to support what we did not see. The same word points in opposite directions. To tell them apart, ask which statement is still in dispute.

Taking an argument apart needs understanding, and there is no mechanical recipe. Two careful people may find different premises in the same paragraph. When you have finished, read your version back and ask: is this what you meant? {.take}

## Valid vs sound: what is the difference? {#ch2}

::: strings
toc: Valid vs sound
:::

“True” describes one statement. “Valid” describes how premises and conclusion are connected. An argument is valid if its premises cannot all be true while its conclusion is false. It is sound if it is valid and its premises are all true. {.law}

Start with a strange argument:

All fish can climb trees. Goldfish are fish. So goldfish can climb trees. {#eg1 .eg}

The first sentence is nonsense and the conclusion is false. But nothing is wrong with the step. **If** all fish really could climb trees, and goldfish really were fish, then goldfish could not fail to climb trees. Logicians call that connection **valid**. Validity does not vouch for the premises. It rules out just one thing: true premises with a false conclusion.

Here is the opposite case:

All sharks live in water. Whales live in water. So whales are not sharks. {#eg2 .eg}

All three sentences are true, and the argument is **invalid**. Put “great whites” in place of “whales”. The first two sentences are still true, and now the conclusion is false. Those reasons never supported the conclusion. They just happened to be standing next to a true sentence.

::: diagram dg-grid keys=dg.grid
cap: Fig. 2  “Valid” rules out one box only: true premises with a false conclusion. Knowing just that an argument is invalid rules out none of the four.
aria: Two two-by-two tables. In the upper one, for valid arguments, the box for true premises and a false conclusion is crossed out and says impossible, and the box for true premises and a true conclusion says sound. In the lower one, for invalid arguments, all four boxes say possible.
v: Valid argument
i: Invalid argument
ct: conclusion true
cf: conclusion false
pt: premises true
pf: a false premise
sound: sound
no: impossible
may: possible
:::

The crossed-out box is the useful one, and it works in both directions:

- If you accept the premises and agree that the argument is valid, you must accept the conclusion. The only way out is to go back and give up a premise. {#u1}
- If you are sure that the conclusion is false and the argument is valid, then **at least one premise is false**, even if you cannot yet say which. {#u2}

A valid argument whose premises are all true is **sound**, and a sound argument always has a true conclusion. So “that’s valid, but I disagree” makes sense. It means: your reasoning is fine, and I think a premise is wrong.

In ordinary speech “a valid point” means something much looser, roughly “a fair point”. Logic can check only the step. To find out whether goldfish climb trees, you have to look at goldfish. For an argument whose form is fine and whose premise is the whole dispute, see [[what-consciousness-is#ch2|What Is Consciousness?, chapter 2]]. “At least one of three statements is true” is another example; see [[are-we-living-in-a-simulation#ch1|Are We Living in a Simulation?, chapter 1]]. For an argument disputed both in its steps and in its premises, see [[is-pascals-wager-a-good-bet#ch2|Pascal’s Wager Explained, chapter 2]]. If the premise is false, the step is sound and the conclusion happens to be true, do you know it? See [[when-is-a-true-belief-knowledge#ch3|When Is a True Belief Knowledge?, chapter 3]]. {.take}

## Which “if … then” arguments are valid? {#ch3}

::: strings
toc: Four uses of “if … then”
:::

Start from “if P, then Q”. From P you may conclude Q, and from no Q you may conclude no P. But Q does not give you P, and no P does not give you no Q. {.law}

Back to the noodle shop. Suppose this is true: **if the noodles are good, then there is a queue**. Add one more thing that you know, and there are four cases.

::: diagram dg-four keys=dg.four
cap: Fig. 3  One “if”, four uses. The top two forms are valid. The bottom two are invalid, and the note says what they overlook.
aria: Four rows. Good, so queue: valid. No queue, so not good: valid. Queue, so good: invalid, because there may be a half-price offer. Not good, so no queue: invalid, because there may be a half-price offer.
rule: If good, then a queue
mp: good → queue
mt: no queue → not good
ac: queue → good
da: not good → no queue
ok: valid
bad: invalid
n1: modus ponens
n2: modus tollens
n3: affirming the consequent
n4: denying the antecedent
why: or half-price day
:::

The bottom two fail for the same reason. The “if” says that good shops have queues. It does not say that **only** good shops do. A bad shop with a half-price offer has a queue as well. That shop does not break the “if”, yet it defeats both inferences. It is a **counterexample**: a case where the premises are all true and the conclusion is false.

You do not need inspiration to find one. Each statement can be true or false, so two statements give four combinations and three give eight. List them all and go through them row by row. Is there a row where every premise is true and the conclusion is false? If so, the form is invalid. If not, it is valid. The list is called a **truth table**. [[switches-that-compute#ch1|Circuits made of switches]] use the same table, with 1 and 0 for on and off, and another essay shows how to [[from-truth-tables-to-an-alu|turn any truth table into a circuit]].

::: lab ch3-model
model.title: Truth-table checker: find the counterexample
model.how: Pick a ready-made argument and look for a red row. Then change the premises and the conclusion yourself. Gold rows are the cases where every premise is true, and only those matter. Try to make an invalid one valid with a single change.
pre.label: Ready-made arguments
pre.ac: queue, so good
pre.mp: good, so queue
pre.mt: no queue, so not good
pre.da: not good, so no queue
pre.chain: two ifs in a chain
pre.or: either–or, one ruled out
pre.circle: proves itself
pre.clash: premises that clash
row.p1: Premise 1
row.p2: Premise 2
row.c: Conclusion
sel.a: first part
sel.op: connective
sel.b: second part
op.none: (alone)
op.and: and
op.or: or
op.if: implies
op.iff: if and only if
op.off: not used
l.nP: not P
s.P: the noodles are good
s.nP: the noodles are not good
s.Q: there is a queue
s.nQ: there is no queue
s.R: you have to wait
s.nR: you don’t have to wait
t.one: "{x}"
t.and: "{x}, and {y}"
t.or: "{x}, or {y} (or both)"
t.if: "if {x}, then {y}"
t.iff: "{x} if and only if {y}"
t.off: (no such premise)
tab.cap: Each row is one possible case
tab.T: T
tab.F: F
read.verdict: This form is
read.live: Rows with all premises true
read.count: Counterexamples among them
v.yes: valid
v.no: invalid
say.valid: There are {n} cases. In {k} of them every premise is true, and the conclusion is true each time. <em>The form is valid</em>: accept the premises and you must accept the conclusion. Whether the premises are true, the table cannot say.
say.bad: Every red row is a counterexample, for example: <em>{case}</em>. The premises are all true there and the conclusion is false, so the form is invalid. The conclusion may still be true. These premises just do not prove it.
say.circle: <em>The form is valid</em>, and useless: the conclusion is one of the premises. Anyone who doubts the conclusion will doubt that premise too. More in Chapter 9.
say.clash: No row makes every premise true, so there is no counterexample. By definition that counts as <em>valid</em>, and it would for any conclusion at all. It only shows that the premises clash: this argument can never be sound.
:::

The red row is the half-price shop. The two valid patterns have old Latin names, **modus ponens** and **modus tollens**. The two invalid ones are called **affirming the consequent** (from Q to P) and **denying the antecedent** (from no P to no Q).

How do people actually reason here? A 2019 meta-analysis covered 39 experiments with 2,378 participants. Most sentences were abstract ones with “if”, but other wordings were mixed in, including an explicit “if and only if”. It counted those who made the first inference. Of these, 18.3% accepted just the two valid patterns. The most common response, at 42.3%, was to accept all four. That does not mean that four in ten went wrong. Some sentences really meant that, and if you hear a plain “if” as “if and only if”, all four are correct. In daily life we often do mean it. When a parent says “you can play if you finish your homework”, every child knows what happens otherwise.

So before you argue, ask: do you mean “if”, or “only if”, or both? Textbooks call something a sufficient condition when it is enough, and a necessary condition when you cannot do without it. “If and only if” says that it is both. Change “implies” to “if and only if” in the checker, and the two invalid forms become valid.

A truth table treats “if P then Q” as saying only that you will not find P without Q. The everyday “if” also carries causes, rules and expectations, and philosophers still do not agree on what it means. The table is good for checking the skeleton. It cannot tell you whether good noodles cause queues. For that, see [[how-we-know-what-causes-what#ch1|how we know what causes what]]. Put such a rule on four cards and most people miss one they should turn over; see [[why-we-believe-wrong-things#ch2|Confirmation Bias and the Dunning–Kruger Effect, chapter 2]]. “If P then Q” says the same as “no Q, no P”, and that has led to a famous puzzle; see [[what-is-the-raven-paradox#ch1|What Is the Raven Paradox?, chapter 1]]. {.take}

## All, some, none: how do you test a syllogism with a Venn diagram? {#ch4}

::: strings
toc: All, some, none
:::

Draw each group as a circle. Shade the parts that a premise says are empty, and mark the parts that it says are occupied. If the conclusion can still fail once the premises are drawn, the argument is invalid. {.law}

At the checkout you overhear: “Members get the discount. Everyone on our team got the discount. So everyone on our team is a member.” It sounds smooth. But a student card gets the discount too. Teammates and members both sit inside the big “discount” circle, and the two small circles need not overlap.

The last chapter’s truth table cannot test this, because the word that matters, “everyone”, is inside the sentences. So use another method. Draw three overlapping circles. They make seven areas, and each area either has somebody in it or has nobody. One convention first. This page follows modern logic: “all A are B” says only that nobody in A is outside B. It does not promise that there are any A. “Some” is what says there is at least one.

::: diagram dg-regions keys=dg.regions
cap: Fig. 4  The four kinds of sentence, drawn on two circles. Shading means nobody is there. A dot means at least one person is there. Where there is no mark, the sentence says nothing.
aria: Four pairs of overlapping circles. All A are B: the part of A outside B is shaded. No A are B: the overlap is shaded. Some A are B: a dot in the overlap. Some A are not B: a dot in the part of A outside B.
a: All A are B
e: No A are B
i: Some A are B
o: Some A are not B
x: A
y: B
:::

::: lab ch4-model
model.title: Three circles: all, none, some
model.how: Choose two premises and a conclusion. Dark areas are where the premises say nobody is. If there is a counterexample, dots show a crowd that makes the premises true and the conclusion false. Then tick the box at the bottom and see which verdicts change.
pre.label: Ready-made arguments
pre.middle: all got it, so members
pre.barbara: all, all, so all
pre.no: all, none, so none
pre.some: some, some, so some
pre.import: all, all, so some
row.p1: Premise 1
row.p2: Premise 2
row.c: Conclusion
sel.q: how many
sel.x: who
sel.y: what
q.A: All
q.E: No
q.I: Some
q.O: Some not
n.S: teammates
n.M: members
n.P: discounted
w.S: teammates
w.M: members
w.P: people with the discount
t.A: All {x} are {y}
t.E: No {x} are {y}
t.I: At least one of the {x} is among the {y}
t.O: At least one of the {x} is not among the {y}
ctl.some: Assume that every group has at least one person
svg.aria: Three overlapping circles for teammates, members and people with the discount. Dark areas are empty, and dots mark the occupied areas of the counterexample
read.verdict: This form is
read.total: Crowds that fit the premises
read.against: With a false conclusion
say.valid: Of all the ways to fill or empty the seven areas, {n} fit the premises, and the conclusion is true in every one. <em>The form is valid.</em>
say.bad: The dots are a counterexample: every premise holds and the conclusion does not. So <em>the form is invalid</em>.
say.void: The counterexample is <em>nobody at all</em> in the three circles. With nobody there, nothing can contradict an “all” or a “no”, but “some” is false. Tick the box below and see whether the verdict changes.
say.clash: With the current settings no crowd makes both premises true: they contradict each other. By definition that counts as <em>valid</em>, but the argument can never be sound.
:::

The checkout argument has a fault called the **undistributed middle**. “People with the discount” is the middle term that should link the two groups. But neither premise says anything about all of those people, so the two groups may be in different parts of the circle.

The earliest systematic study of such arguments that we have is Aristotle’s, and they are called **syllogisms**. There are two premises and a conclusion, each with one of the four quantities, and the middle term can sit in different places. That makes 256 standard forms. This page checks them all. With no extra assumption, {=ch4.strict} are valid and the other {=ch4.bad} each have a counterexample. If you assume that every group has at least one member, {=ch4.gap} more become valid, {=ch4.loose} in total.

Why does that assumption matter? “All latecomers will be fined” holds perfectly well on a day when nobody is late. “Some latecomers were fined” does not. In modern logic an “all” still holds when there is nobody to talk about, while Aristotle’s syllogisms in effect suppose that every group has members. That assumption is called **existential import**. Either is reasonable. Just say which one you are using.

Circles handle three groups and one quantity per sentence. “Everybody has a favourite dish” does not give you “there is a dish that is everybody’s favourite”. Sentences that nest “every” and “some” like this need first-order logic. And “most” and “usually” are not among the four kinds of sentence. They belong to the next chapter. {.take}

## Deductive vs inductive: what if an argument only makes things likely? {#ch5}

::: strings
toc: Deductive vs inductive
:::

A valid argument is a lock: once closed, it stays closed. A strong inductive argument is a balance: every reason adds some weight, and new information can tip it back. {.law}

Nobody could live on valid arguments alone. A doctor reads symptoms, a mechanic listens to an engine, and you sniff the milk. Each goes from what is seen to what is not. Arguments like these never guarantee the conclusion, but some are stronger than others. One common way to put it is this: a **deductive** argument is meant to make its conclusion certain, and an **inductive** one is meant to make it likely. Scholars do not agree on exactly where the line runs. A more useful habit is to ask two questions of any argument. Is it valid? If not, how strong is it?

::: diagram dg-add keys=dg.add
cap: Fig. 5  Adding a premise. A valid argument stays valid whatever you add. An inductive one may get stronger or collapse. The bars use the noodle-shop numbers in the text.
aria: At the top a lock that stays closed whatever is added. Below, three bars for confidence, which rises on seeing a queue and falls again on hearing of a half-price offer.
d: Valid argument
i: Inductive argument
d1: conclusion locked
d2: add anything: still locked
i0: at first
i1: see a queue
i2: half price
y: confidence
:::

Now we can be fair to the noodle shop. As a proof, “there’s a queue, so it’s good” is invalid. As **evidence** it is not bad, as long as good shops have queues more often than poor ones. Say that three of the ten shops nearby are good, that good shops have a queue 70% of the time and poor shops 20%. Seeing a queue lifts your confidence from 30% to {=ch5.queue}%. Then you hear that bowls are half price today. On such days even poor shops have a queue 65% of the time. Suppose that good shops stay at 70%, and that both kinds hold offers equally often. Your confidence is now only {=ch5.promo}%, almost back where it started.

The calculation is called Bayesian updating, and [[bayes-updating#step1|the lesson on Bayes]] goes through it step by step. Here we need one result: **the weight of a piece of evidence is how many times more often you would see it if the conclusion were true than if it were false.** If you would see it equally often either way, it weighs nothing, however loudly it is stated.

This is also why “everybody says so” needs care. Ten good reviews may be ten people who ate there, or one who ate there and nine who passed it on.

::: lab ch5-model
model.title: What is a pile of good reviews worth?
model.how: The horizontal axis is the number of good reviews and the vertical axis is your confidence that the shop is good. On the dashed line everybody ate there first. On the solid line some of the later reviewers just copy the first review. Drag the copying slider first, then the number of reviews.
ctl.prior: Confidence before
ctl.n: Good reviews
ctl.b: Praise even if it’s bad
ctl.copy: Share who copy
cv.aria: Line chart. Confidence rises with the number of good reviews, fast on the dashed line for independent reviewers and soon levelling off on the solid line with copying
cv.x: good reviews
cv.y: confidence
cv.ind: all ate there
cv.copy: some copied
read.post: Confidence now
read.ind: If all had eaten there
read.worth: Worth how many independent reviews
say.none: Bad shops get praised just as often, so praise <em>carries no information</em>, however much there is.
say.zero: No reviews yet, so your confidence is still <em>{prior}</em>.
say.copy: For {n} good reviews you get the weight of <em>{worth}</em> independent ones. Your confidence is {post}. If everybody had tasted the food, it would be {ind}.
say.free: Nobody copied, so {n} reviews count as {n}, and your confidence is <em>{post}</em>.
:::

At the default settings, people who really ate there praise a good shop 80% of the time and a poor one 40%. There are six good reviews, and each later reviewer has a 70% chance of copying the first. Your confidence is {=ch5.copied}%, and the six are worth {=ch5.worth} independent ones. Had everybody tasted the food, it would be {=ch5.indep}%. So “everybody says so” is not empty, and it is not proof. The question is whether they each found out for themselves or heard it from one another.

The opposite mistake is to look at the evidence and forget the starting point. If good shops are rare, one good review does not show much: see [[numbers-lie#c6|base-rate neglect]]. And “every founder I know says you can make it” leaves out those who did not: see [[numbers-lie#c3|survivorship bias]].

I picked all these percentages. In real life you can usually only guess roughly. The model also makes assumptions. Given how good the shop is, people who ate there judge independently of one another. Copiers repeat the first review whether it is good or bad. And all the reviews you see happen to be good. If people share the same tastes or went on the same day, their reviews are worth less still. The numbers will not give you an exact answer, but they tell you what to ask next. {.take}

## What are the most common logical fallacies, and when are they not mistakes? {#ch6}

::: strings
toc: A list of common fallacies
:::

A fallacy is a common kind of bad argument that easily passes for a good one. A formal fallacy is broken in its skeleton, so the form alone gives it away. An informal fallacy goes wrong in its content or setting, and the same words may be reasonable elsewhere. {.law}

Your child has a fever, and you follow the paediatrician’s advice without reading the papers yourself. That is an “appeal to authority”. Is it a mistake? No. The doctor knows the field, has examined the child and can explain the advice. It becomes a problem when the advice comes from a famous singer in an advert.

So the name of a fallacy only reminds you **to go and check something specific**. It does not replace the check. Affirming the consequent, denying the antecedent and the undistributed middle, from Chapters 3 and 4, are **formal fallacies**. As proofs they fail, and the form alone shows it. As evidence they may still carry some weight, like the queue in Chapter 5. Those below are **informal fallacies**. Each comes with the case where it is fair.

{.fal}
- **Appeal to authority**“An expert says so, so it’s true.” *Fair when:* the expert works in that field, others in it broadly agree, there is evidence, and there is no obvious interest at stake. {#f1}
- **Appeal to popularity**“Everyone buys it, so it must be good.” *Fair when:* they each tried it and judged for themselves (Chapter 5). {#f2}
- **Ad hominem (attacking the person)**“You didn’t even go to university. What do you know about education?” *Fair when:* the question is whether this person can be believed, such as whether a witness has lied before. {#f3}
- **You too (tu quoque)**“You smoke yourself, so don’t tell me to quit.” *Fair when:* the topic is the speaker’s sincerity. Whether smoking is harmful does not depend on who says so. {#f4}
- **Appeal to ignorance**“Nobody has shown it’s harmful, so it’s safe.” *Fair when:* people have looked hard, and would probably have found harm if there were any. {#f5}
- **False dilemma**“Either we buy a house now or we rent for life.” *Fair when:* there really are just two possibilities, such as a whole number being odd or even. {#f6}
- **Hasty generalisation**“Two drivers there were rude to me. They’re all rude.” *Fair when:* the sample is large enough and was not hand-picked. {#f7}
- **Post hoc (after, so because of)**“I drank ginger tea and was better the next day, so it cures colds.” *Fair when:* people who did not drink it were compared, and the difference is still there. {#f8}
- **Straw man** Changing what someone said into something easier to attack. *Fair when:* never, though an accurate summary is not a straw man (Chapter 7). {#f9}
- **Slippery slope**“Give way today and tomorrow everything is lost.” *Fair when:* each step is likely and nobody can stop halfway (Chapter 8). {#f10}
- **Equivocation** One word, two meanings, switched on the way. *Fair when:* never, though having two meanings is no fault in a word (Chapter 9). {#f11}
- **Begging the question (circular reasoning)** Using the conclusion as a reason. *Fair when:* never for persuading someone who doubts the conclusion, though it can help to check that a set of beliefs fits together (Chapter 9). {#f12}

An appeal to authority breaks down into questions, and you can look up the answer to each:

::: diagram dg-expert keys=dg.expert
cap: Fig. 6  Four things to ask before relying on an expert. Each question left unanswered makes the expert’s word weigh less. It does not make the claim false.
aria: Four questions in a column: is it their field, what is it based on, do others agree, do they have a stake. Beside each is what to do if there is no good answer.
q1: Is it their field?
q2: What is it based on?
q3: Do others agree?
q4: Do they have a stake?
a1: find someone in it
a2: look at the evidence
a3: see where they differ
a4: ask someone without
:::

Once you know the list, there is one more mistake to avoid, the **fallacy fallacy**: “that’s an appeal to authority, so you’re wrong.” A fault in the argument shows only that **this** reason did not support the conclusion. The conclusion may still be true. The whales in Chapter 2 are an example: the argument is invalid, and whales really are not sharks. If someone gives a bad reason for taking a daily walk and you refute it, walking is as good for you as it was before.

Textbook lists of fallacies have their critics too. In his book *Fallacies* (1970), the philosopher C. L. Hamblin complained that textbooks of the time mostly passed on the same standard account. Many researchers since then prefer to treat these labels as **types of argument**, each with its own set of questions, good or bad depending on the answers. The psychologists Ulrike Hahn and Mike Oaksford (2007) used the kind of calculation in Chapter 5 to show that appeals to ignorance and slippery slopes come in stronger and weaker versions, depending on their content.

Scholars do not agree on which items belong on the list or how to define each one. Another book may have more, or fewer, or other names. Knowing the names is not worth much. Asking the question that goes with each one is. {.take}

## What is a straw man argument, and what is steelmanning? {#ch7}

::: strings
toc: Straw man and steelman
:::

A straw man swaps what someone said for a version that is easier to beat. The opposite is to state the strongest version of their view first, and then answer that. Until you have beaten that one, you have not beaten them. {.law}

Lin suggests: “Let’s have no meetings on Wednesday afternoons, so that we get half a day to write.” A colleague replies: “If nobody talks to anybody, how will the project get done?” Lin never said that nobody should talk. Lin said one afternoon a week. The colleague has refuted something that no one claimed.

::: diagram dg-straw keys=dg.straw
cap: Fig. 7  Three versions of one suggestion. Swapping it for the one above makes a straw man, and filling it in below makes it stronger. Only the lower two are worth answering.
aria: In the middle the original, no meetings on Wednesday afternoon. Above it the straw man, nobody should talk. Below it the strongest version, no meetings on Wednesday afternoon, phone if urgent, try it for a month.
o: Original
o1: No meetings
o2: Wed. afternoon
s: Straw man
s1: Nobody
s2: should talk
st: Strongest version
t1: No meetings Wed. p.m.
t2: Phone if it’s urgent
t3: Try it for a month
l: swap
r: fill in
:::

A straw man is not always deliberate. There are three common ways to build one: hearing “always” when someone said “sometimes”, hearing “none” when they said “less”, and picking the worst speaker on the other side to stand for everyone there. If you catch yourself thinking “how could anyone believe that?”, you may have misheard.

The opposite habit is called the **principle of charity**: when a passage can be read in several ways, take the one that makes most sense. Go a step further, adding good reasons that the other person missed, and you are **steelmanning**. The philosopher Daniel Dennett, building on the game theorist Anatol Rapoport, set out an order for criticism. In my words:

- Restate the other view so clearly and fairly that its holder thinks you put it better than they did. {#r1}
- List what you agree on. {#r2}
- Say what you learned from them. {#r3}
- Only after those three, begin to criticise. {#r4}

This is more than politeness. If you beat only the weak version, the strong one is still standing, and you will not even know it. Try making the colleague’s point stronger: “Clients often call on Wednesday afternoons. If we can’t get together to decide something for half a day, we’ll hold things up.” That is the question Lin should answer. And there is an answer: phone if it’s urgent.

Charity has limits. If you add reasons, say which ones are yours, and do not treat them as things the other person said. If they tell you that is not what they meant, their word settles it. And if someone is lying, or does not want a discussion at all, you have no duty to keep finding reasons for them. {.take}

## Slippery slope fallacy: when does the slope really slip? {#ch8}

::: strings
toc: When does a slope slip?
:::

A slippery slope argument is a chain. Every link has to happen before you reach the end, so the more links there are, the less likely the end is. But if each step makes the next one easier, the slope is real. {.law}

“Let him stay up half an hour tonight and tomorrow it’ll be an hour. Then he’ll stop doing homework, his marks will collapse and he’ll never find a job.” It is frightening because no single step sounds absurd. But the steps multiply. Suppose there are 5 more steps, and that once one has happened, the next has an 80% chance of following. The chance of going all the way is {=ch8.p5}%. At 90% a step it is {=ch8.p9}%, and at 95% it is {=ch8.p95}%. If all the steps are equally likely, a chain of five is more likely than not only when each has over {=ch8.half}%.

::: diagram dg-slope keys=dg.slope
cap: Fig. 8  People on the slope. All 100 take the first step, and at each step 80% go on. After five more steps 33 are left. Bars are to scale.
aria: Six horizontal bars, shorter from top to bottom: 100, 80, 64, 51, 41 and 33.
s0: first step
s1: one more step
end: reach the end
:::

Yet a slippery slope is not always a fallacy. In a long article in 2003, the legal scholar Eugene Volokh described ways in which a first step **really can** make later ones easier. It may lower the cost of what comes next. It may change what people regard as normal. Or each step may be too small for anyone to bother opposing. Security cameras are like this: once they are up, adding face recognition costs far less than starting from nothing.

There is one more question to ask. Would the end not come anyway? If there was already a 60% chance of getting there, only a small part can be blamed on the first step.

::: lab ch8-model
model.title: How slippery is this slope?
model.how: The solid line is the share still sliding after the first step. Drag the chance of each step, then “each step eases the next”, and see where the curve levels off. The dashed line is the chance of reaching the end without the first step.
ctl.n: Steps still to go
ctl.p: Chance of each step
ctl.ease: Each step eases the next
ctl.base: Would happen anyway
cv.aria: Line chart. The share still sliding falls with each step, and a dashed line shows the chance of reaching the end without the first step
cv.x: steps
cv.y: still sliding
cv.left: down the slope
cv.base: would happen anyway
read.reach: Reach the end by this slope
read.with: In total, with the first step
read.extra: Added by the first step
read.stop: More than half stop by
stop.at: step {v}
stop.never: they don’t
say.weak: Only <em>{reach}</em> slide all the way. Each step sounds likely, but taken together most people stop on the way.
say.real: <em>{reach}</em> slide all the way, more than half. This slope <em>deserves to be taken seriously</em>. The thing to discuss is where to put a railing.
say.moot: The end had a {base} chance of coming anyway. The first step adds just <em>{extra}</em>, so most of the case against it does not rest on this slope.
:::

Push “each step eases the next” up, and the curve stops falling and levels off: those who are left are less and less likely to stop. When you see that shape, the argument has turned from a scare into a warning. The questions to ask are what exactly makes the next step easier, and whether a railing could go in somewhere.

Another kind of slope relies on a blurry line. Losing one hair does not make you bald, nor does losing one more, so you can never go bald. No single step makes a visible difference, but together they do. Having no sharp boundary is not the same as having no difference.

You supply the number of steps and the chances. Each chance is for the next step **once all the earlier ones have happened**, which is why they can simply be multiplied. If you enter the chance of each step taken by itself, you are also assuming that the steps are independent. For the total, the model assumes that “would happen anyway” is independent of this slope. Real people notice where things are heading and change their minds, and the two roads often affect each other. And a small chance is not always one you can ignore: if the end is terrible, even 10% may be worth guarding against. That is a question of trade-offs, for [[ethics-decisions#step0|the lesson on ethical decisions]]. For cases where the word itself is vague, not whether each step happens, see [[why-achilles-catches-the-tortoise#ch6|Zeno’s Paradox and Other Famous Paradoxes, chapter 6]]. For “allow it once and you will never stop” applied to moral rules, see [[what-is-the-trolley-problem#ch2|The Trolley Problem Explained, chapter 2]]. {.take}

## What is equivocation, and what is wrong with circular reasoning? {#ch9}

::: strings
toc: Equivocation and circularity
:::

Equivocation makes an argument look valid while one word carries two meanings. An argument with its conclusion among the premises really is valid, and proves nothing. So checking validity is not enough. {.law}

“Good advice is priceless. What is priceless has no price. What has no price should cost nothing. So good advice should cost nothing.” It looks like the valid “all, all, so all” pattern from Chapter 4. The fault is in “priceless”. In the first sentence it means “too precious to put a price on”. In the second it means “without a price tag”. Those are really two words, and the chain is broken in the middle.

::: diagram dg-word keys=dg.word
cap: Fig. 9  Top: “priceless” changes its meaning and the chain breaks. Bottom: two statements give each other as reasons. They go round and round, and neither rests on anything else.
aria: Top half, two boxes, good advice is priceless and priceless things cost nothing, with a gap between them, labelled precious and no price tag. Bottom half, two boxes, this place is the most authentic and people who know come here, joined in a circle by two arrows.
t1: Equivocation
a: Advice is priceless
b: Priceless is free
m1: 1: precious
m2: 2: no price tag
t2: Circular reasoning
c: Most authentic place
d: Experts come here
w: Who says they’re experts?
:::

To catch an equivocation, **replace the word with its meaning and read it again**: “Good advice is too precious to put a price on. Things without a price tag cost nothing.” The two halves no longer join.

Circular reasoning fails in another way. “This is the most authentic place in town. People who know come here.” “How do you know that they know?” “Well, they come here.” Click “proves itself” in the Chapter 3 checker and it will say: valid. The conclusion is already among the premises, so if they are true, of course it is true. But why would somebody who doubts the conclusion accept that premise? The job of an argument is to go from what both sides accept to what is still in dispute. A circular one has not moved at all.

Thinkers in ancient China noticed early on that sentences can look alike without reasoning alike. The *Mozi*, a collection from the Mohist school, has a pair of examples. A white horse is a horse, so riding a white horse is riding a horse. Now keep the pattern and change the words. A cart is wood, but riding a cart is not “riding wood”. The same chapter gives a general warning: running sentences side by side is right only up to a point. That agrees with this chapter: the shape of the words is not enough, and you also have to look at what they mean in that sentence.

More famous still is the claim, in the *Gongsun Longzi*, that “a white horse is not a horse”. On one reading it trades on two meanings of “is not”. White horses and horses are **not exactly the same things**, since some horses are not white. That is reasonable. That a white horse does **not belong among** horses is not reasonable. But this is only one reading. Others take the text to be about parts and wholes, or about how much a name covers, and some think it was a showpiece of clever debate. The question is not settled. Nor do scholars agree on whether this early Chinese study of names and disputation counts as logic. Sun Zhongyuan calls the existence of ancient Chinese logic an undeniable fact. Cheng Zhongtang holds that ancient China had logical thought but no science of logic. Part of the disagreement is over how to use the word “logic”.

Words grow wider and narrower all the time. That is normal in a language, and usually nobody is playing tricks. Circles come in sizes too: the words in a dictionary all end up explaining one another, and the dictionary is still useful. The fault described here is only a fault when you use the circle to persuade somebody who disagrees. For a long dispute kept alive by one term with two meanings, see [[which-came-first-chicken-or-egg#ch3|Which Came First, the Chicken or the Egg?, chapter 3]]. {.take}

## Can AI check an argument? The frontier in 2026 {#ch10}

::: strings
toc: Frontier: can AI check arguments?
:::

Once an argument is in a formal language, machines check it very reliably. The hard part comes before: putting ordinary words into that language correctly. And being persuasive is a different skill from being right. {.law}

This chapter describes what could be found in December 2026. It is changing fast.

::: diagram dg-lean keys=dg.lean
cap: Fig. 10  From an ordinary sentence to a checked proof. A machine can go through the second step line by line. The first step still needs somebody to ask: is that what I meant?
aria: Three boxes from top to bottom: ordinary words, formal language, checked proof. The first arrow is labelled translate, with the note that the meaning may shift. The second is labelled check, with the note that a machine does it line by line.
a: Ordinary words
b: Formal language
c: Checked proof
t: translate
t2: the meaning may shift
k: check
k2: by machine, line by line
:::

### Fairly well established {#h.sure .sub3}

- **Machines can check a mathematical proof step by step.** Proof assistants such as Lean break a proof into very small steps and check each one. In 2024 Google DeepMind’s AlphaProof and AlphaGeometry 2 together solved four of the six problems at that year’s International Mathematical Olympiad, the level of a silver medal, with days of computing for some problems. AlphaProof’s proofs were written and checked in Lean. People had first translated the problems into the formal language by hand. {#s1}
- **Language models are swayed by content, as people are.** In a study published in 2024, people and several language models of the time judged whether syllogisms were valid. Both were more likely to call an argument valid when its conclusion was believable. Psychologists had already measured this bias in people in 1983. Those models are old now, and how biased newer ones are has to be measured afresh. {#s2}

### Still open {#h.open .sub3}

- **How do you check the translation?** A proof assistant can tell whether a statement is well formed. It cannot tell whether it says what you meant. Having a machine do this translation is called autoformalization. A 2026 paper tested eight systems that write mathematical statements in Lean. The share that compiled was 1.3 to 29.5 percentage points higher than the share that was also judged to have the right meaning. Most of that judging was done by two other language models, which make mistakes as well. For the system with the widest gap, people checked the rejections, and 23.8 of the 29.5 points were real mistranslations. But for two newer models, a second review of the 54 rejected statements, by still newer AI models, counted only 4 as mistranslated. {#o1}
- **Will a model see fallacies everywhere?** A test released in 2025 and later published at AAAI 2026 found that the “reasoning” models of the time tended to overthink, and marked harmless sentences as fallacies. That is the problem from Chapter 6: hunting for faults with a list in hand. {#o2}
- **Persuasive does not mean accurate.** In a study published in *Science* in 2025, 77,000 adults in the UK discussed political issues with 19 language models. The methods that made the models more persuasive also made what they said less accurate. {#o3}

So when you ask a chatbot to check an argument, give it three jobs: list the premises, point out the unspoken one, and state the other side’s strongest reason. Treat its verdict as a lead, not a ruling. There is more in [[how-a-chatbot-writes#ch9|how to use chatbots well]]. An AI wrote this essay as well, so the same goes for it.

For these studies I read abstracts, parts of the papers or the institutions’ own accounts, and did not repeat any experiment. Models change quickly, and the exact numbers may already be out of date. Three distinctions should last longer: checking is not translating, form is not content, and persuading is not being right. For whether a proof checked by machine but not yet understood counts as knowing, see [[is-math-invented-or-discovered#ch11|Is Math Invented or Discovered?, chapter 11]]. {.take}

## How do you analyse an argument in a text? Take a letter apart {#ch11}

::: strings
toc: Take a letter apart
:::

Find the conclusion first, then the reasons. Ask which reasons work only together and which stand alone. Last, look for the reason that was never stated. That is often the weakest point. {.law}

Somebody posts this in the residents’ group (I made it up):

“The parking spaces by the east gate should become a play area. Children here have nowhere to play, and if we build one they will use it. Those spaces are more than half empty most of the time, and the few cars left can move to the south gate. The estate next door did this last year and residents are happy with it, and they are much like us.” {#op .eg}

That is one conclusion and six reasons. But the reasons are not a flat list. “Children have nowhere to play” and “they will use it” show a benefit only **together**. Take one away and the other no longer does the job. These are called **linked** premises. The example of the estate next door goes **its own way**, and gives some support without the others. Reasons like that are called **convergent**.

::: lab ch11-model
model.title: Take one away: what falls?
model.how: Untick a premise to say that you do not accept it. A box stands only if everything in it is there. The conclusion keeps some support as long as one of the two routes stands. Try the premises one at a time. Which one, taken away by itself, leaves the conclusion without support?
c: The east gate spaces should become a play area
l.v: Unspoken: what this change brings matters more than keeping these spaces
l.a: Children here have nowhere to play
l.b: If we build it, they will use it
l.c: The spaces are more than half empty most of the time
l.d: The remaining cars can go elsewhere
l.e: The estate next door did it and residents are happy
l.f: They are much like us
g.both: Needed by both routes
g.one: Route 1: large benefit, small cost
g.two: Route 2: it worked elsewhere
g.gain: There is a benefit
g.cheap: The cost is small
g.tried: It would work here
st.up: stands
st.down: unsupported
read.count: Routes still standing
read.single: Would topple it alone
read.few: Fewest that topple it
btn.all: Put them all back
say.up: The conclusion still has support. Premises that would topple it if taken away alone: <em>{list}</em>.
say.down: The conclusion is <em>unsupported</em>. That does not make it false. It means that this letter has given no reason for it.
:::

Take away any one of the six stated reasons and the conclusion survives, because there is another route. Take away the one that was not stated and both routes fall together. The six reasons say how things **are**. The conclusion says what **should** be done. To get from these facts to this “should”, you also need a judgement about what matters more. The writer left it out, probably thinking that everyone agrees. Neighbours with cars may not, and this is the point that really needs discussing.

Next time a piece of writing tries to persuade you, ask in this order:

{.qs}
- **What exactly does it want me to believe?** Write the conclusion in one sentence. If you cannot, do not agree or disagree yet. {#q1}
- **What are the reasons?** Sort out which work only together and which stand alone. {#q2}
- **Which reason is unspoken?** Look hardest at the jump from “this is so” to “this should be so”. {#q3}
- **If the reasons were all true, would the conclusion have to be?** Try to invent a counterexample. If you can, it is not a proof, so ask how strong it is. {#q4}
- **Where do the reasons come from?** For numbers, use the [[numbers-lie#c10|six questions]]. For causes, ask whether anything was compared. {#q5}
- **What is the strongest thing the other side could say?** If you do not know, you have not understood the question yet. {#q6}
- **If this argument is wrong, could the conclusion still be right?** Usually, yes. Refuting an argument closes one road. {#q7}

An argument does something quite modest. It takes you from what you already believe to somewhere new, and shows you the road. If the road is broken, the place may still be there. If the road is good, check that you set out from solid ground. {#p.sum .sum}

On this map, “stands” means only that the reasons are all in place. It does not score them, and it shows no reasons against. To decide for real you would also need to ask who loses out, whether there is a third option, and who owns those parking spaces. {.take}

::: footer
**Sources.** Valid and sound, deductive and inductive, fallacies: Internet Encyclopedia of Philosophy (IEP), “Validity and Soundness”, “Deductive and Inductive Arguments” and “Fallacies”; Stanford Encyclopedia of Philosophy (SEP), “Fallacies”, “Informal Logic”, “Indicative Conditionals”, “The Traditional Square of Opposition”, “Aristotle’s Logic”, “Diagrams” and “Sorites Paradox”; C. L. Hamblin, *Fallacies* (1970), as reported in the SEP. List of valid syllogisms: Wikipedia, “Syllogism”, recomputed independently by the code on this page. Swapping “every” and “some”: Wikipedia, “Quantifier shift”. Conditional reasoning: M. Ragni, H. Dames and P. N. Johnson-Laird (2019). Strength of arguments: U. Hahn and M. Oaksford, *Psychological Review* 114 (2007), abstract only. Slippery slopes: E. Volokh, *Harvard Law Review* 116 (2003), read in the author’s public draft. Order of criticism: D. Dennett, *Intuition Pumps* (2013), as reported in Wikipedia. Mohists and Gongsun Long: *Mozi*, “Xiao Qu” (Wikisource, in Chinese); SEP, “Mohist Canons” and “School of Names”; Sun Zhongyuan (2000); Cheng Zhongtang (2008). Machines and arguments: Google DeepMind (2024) and T. Hubert and others, *Nature* 651 (2026, online November 2025), abstract only; A. Lampinen, I. Dasgupta and others, *PNAS Nexus* (2024); J. Evans, J. Barston and P. Pollard (1983), as reported in the previous paper; K. Zhang and others, arXiv 2606.31002 (2026, version 5), abstract only; SmartyPat, arXiv 2504.12312 (AAAI 2026); K. Hackenburg and others, *Science* 390 (2025), abstract and preprint. The list with links is in BRIEF.md in the page’s source folder.

**Models.** Chapter 3: every combination of true and false. Chapter 4: all 128 ways for seven areas to be empty or occupied. Chapter 5: Bayes’ rule, where copiers repeat the first review. Chapter 8: step-by-step multiplication. Chapter 11: linked premises are all required, and one route is enough. The tests recompute every kind of verdict with a different algorithm.

Written by Claude Code (claude-opus-5-6) and checked against the sources above while writing. Reviewed and corrected on 2026-12-23 by a separate Claude Code (claude-opus-5-6) session. No human expert has reviewed it.
:::
