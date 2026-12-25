---
lang: en
title: The Evolution of Cooperation: Tit for Tat and Why Strangers Cooperate
desc: Why do strangers cooperate when cheating pays? Tit for tat, reputation, public goods games, punishment and the tragedy of the commons, with six models to try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
na: —
never: out of reach
:::

# Why Strangers Cooperate {#hero}

::: strings
kicker: Society · Cooperation · A hands-on essay
:::

Taking advantage often pays better.<br>So why do most people, most of the time, not do it? {.sub}

Look at a single encounter and cheating often pays. What makes cooperation worthwhile lies outside that encounter. **First, we may meet again**: cheat you today and tomorrow there is one person fewer who will help me. **Second, word gets around**: people who have never met me may have heard of me. **Third, there are rules people accept**: who may use a thing, how much, who keeps an eye on it, and what happens to someone who oversteps. On top of that, many people are willing to give first as long as others do the same, and what others do can raise that willingness or wear it down. All of these have conditions, and when the conditions go, cooperation collapses. This essay is about those conditions. {.lead}

An AI wrote this essay. The models are small and their numbers are computed by code on the page. Wherever I picked a setting myself to make something easier to see, the page says so on the spot. A laboratory game shows how people act under its rules. It is not proof about a whole society. You need no game theory; every term is explained from the beginning. {.note}

## Why do people cooperate when cheating pays better? {#ch1}

::: strings
toc: The one-off dilemma
:::

If you will meet only once, cheating earns a little more whatever the other person does. When both reason that way, both end up worse off than if both had been honest. {.law}

You and a stranger agree to swap second-hand things by post. You both send your parcels at the same time, and you will never be in touch again. You can send what you promised, or an empty box. So can they.

Give the four outcomes points, where more is better. If both send the real thing, each gets 3. If both send empty boxes, each gets 1 for a wasted trip. If you send an empty box and they send the real thing, you get something for nothing, 5 points, and they get 0.

::: diagram dg-pay keys=dg.pay
cap: Figure 1. Points for one swap. The gold number on the left is yours, the blue one on the right is theirs. Researchers use 5, 3, 1 and 0 most often; what matters is their order.
aria: A two-by-two table of points: both real, 3 each; both empty, 1 each; one empty and one real, 5 for the sender of the empty box and 0 for the other.
you: They send
me: You send
good: the item
bad: empty box
cc: both pleased
cd: you are cheated
dc: you cheat
dd: a wasted trip
:::

Now work it out for yourself. Suppose they send the real thing: sending yours gets you 3, an empty box gets you 5. The empty box wins. Suppose they send an empty box: sending yours gets you 0, an empty box gets you 1. The empty box wins again. You need not guess what they are thinking, because the empty box always earns a bit more. They work it out the same way, so two empty boxes pass each other in the post and each of you gets 1, when you could both have had 3.

This situation is the **prisoner's dilemma**. Merrill Flood and Melvin Dresher devised such a game at the RAND Corporation in 1950, and the mathematician Albert Tucker later gave it the story of two prisoners questioned in separate rooms. In that story, to “cooperate” means to keep faith with your partner and to “defect” means to betray them. The two words have those meanings throughout this essay. For a slower walk through other examples, see [[prisoners-dilemma#step0|the first step of The Prisoner's Dilemma]] and [[game-theory|the introduction to game theory]].

The reasoning says everyone will defect. Real people don't. In one experiment, strangers played exactly once and never met again. Defecting on a cooperator paid 7, being defected on paid 1, and mutual defection paid 2 each. When mutual cooperation paid 3 each, 23% of people cooperated. When it paid 4, 5 and 6, the share rose to 34%, 51% and 60%. Defecting earned more in every version, and still this many people passed it up. The more there was to gain from cooperating, the more people did it.

The table counts only points. Some people care how the other person fares, and some would rather not feel like a cheat, and neither is in the table. So what the experiment refutes is the idea that people look only at their own score, not the arithmetic above. The next chapters begin with score alone, to see how far calculation can go, and add the rest afterwards. Some rules leave nobody anything to gain by cheating, such as which side of the road to keep to; see [[why-some-countries-drive-on-the-left#ch5|Why Do Some Countries Drive on the Left?, chapter 5]]. {.take}

## What changes if you will meet again? {#ch2}

::: strings
toc: Meeting again changes things
:::

If the chance of meeting again is large enough, what you gain by cheating today is less than the cooperation you lose afterwards. {.law}

Which is more likely to serve you a bad meal, the restaurant at the gate of a tourist sight or the breakfast place downstairs from your flat? Most people would say the first. Tourists eat and leave. The neighbours will be back tomorrow.

Let's turn that hunch into a sum. After every encounter there is some chance that you and the other person will meet again. They have a simple temperament: as long as you are honest, so are they; cheat them once and they will never cooperate with you again.

Stay honest and you get 3 every time. Cheat the first time and you get 5, then only 1 each time after that. If you can expect to meet a few more times, honesty soon catches up.

::: diagram dg-meet keys=dg.meet
cap: Figure 2. Running totals, drawn to scale. Cheating first leads by 2 points after one meeting and is level after two. From the third meeting on, the honest player is ahead, and the gap keeps growing.
aria: Two lines of running totals over eight meetings: always honest adds 3 each time; cheating first adds 5, then 1 each time, is level at the second meeting and is overtaken after it.
stay: always honest
cheat: cheat the first time
x: meeting number
y: total points
:::

The catch is that nobody knows how many meetings there will be. If there is an 80% chance of another meeting each time, you can expect five in all. Staying honest then earns {=ch2.stay} points on average, and cheating first earns {=ch2.cheat}. If the chance is only 20%, honesty earns {=ch2.lowS} and cheating {=ch2.lowC}, so cheating pays. With these points the dividing line is exactly 50%, where both earn {=ch2.half}.

So the prospect of meeting again carries weight. Researchers call it the shadow of the future. When the shadow is long enough, honesty is the profitable choice.

There is a hole in this. If both people know for certain which meeting is the last, that meeting has no future behind it, and a calculating person will defect in it. If the last one is certain to go bad, there is nothing left to protect in the one before, and so on, all the way back. That is why “we don't know when this ends” keeps cooperation going better than “ten times and we're done”.

::: diagram dg-tft keys=dg.tft
cap: Figure 3. How tit for tat plays. It cooperates first, then copies the partner's previous move. The partner defects on moves 3 and 4, so tit for tat hits back on moves 4 and 5. When the partner changes, so does it.
aria: Seven moves of two players: the partner defects on moves three and four, tit for tat defects on moves four and five, all other moves are cooperation, with arrows from each partner move to the next tit for tat move.
them: Partner
me: TFT
key: ✓ cooperate   ✗ defect
:::

Repeated games in the laboratory broadly go this way. A 2018 survey pulled together many such experiments. People did cooperate more when the future was long enough to support it, but being able to support it did not guarantee it, and many pairs never got there. Two honest players are stable, and so are two dishonest ones. Where you start matters a great deal.

The partner in this sum never forgives, which is as harsh as a rule can be. Elinor Ostrom, who studied a great many places where people share water or grazing, reported that she had not found a single one that worked that way. What people really use is much milder, as chapter 8 shows. {.take}

## What is the tit for tat strategy, and why did it win? {#ch3}

::: strings
toc: A tournament of programs
:::

Tit for tat never beat any single opponent. It did well by getting on with many of them. Change the opponents and the champion may change too. {.law}

**Tit for tat** has only two rules. Cooperate on the first move. After that, do whatever the other player did on the previous move. Figure 3 shows it at work.

The political scientist Robert Axelrod held a tournament: the invitations went out in 1979 and the results appeared in 1980. He asked people to send in computer programs to play the game in Figure 1, with 200 moves for every pair. He received 14 entries and added one that tossed a coin. The highest average belonged to tit for tat, submitted by Anatol Rapoport: {=ch3.tft} points (usually printed as 504). Two players who cooperate from start to finish get 600 each.

Look at how it won. It never defects first, so with good-natured programs both sides end up near 600. It hits back at once, so programs that exploit others gain little from it. Having hit back, it lets the matter drop, and when the other player changes, it changes. One fact is often left out: within a single match its score **cannot** be higher than its opponent's, because it only ever returns defections it has already suffered. It outscored none of the 15 programs, and it still had the best total.

The second tournament drew 62 programs, 63 with the coin-tosser, and many entrants knew how the first had gone. Tit for tat won again. It became the standard proof that nice guys finish first.

All of that is true, but it is half the story. Here are the original scores from the first tournament.

::: lab ch3-model
model.title: The 1980 tournament, ranked again with some programs removed
model.how: Nothing is simulated here. Every score is copied from the published results. A program's score is its average against every program on the field, including a copy of itself. Untick a program to send it off and the ranking is worked out again. Try the buttons first, then make your own changes and see when tit for tat (◀) loses first place.
btn.all: All 15
btn.gra: Without Graaskamp
btn.dow: Without Downing
btn.both: Without both
n.TFT: Tit for tat
n.ANON: Name withheld
n.RAND: Coin toss
say.one: With {n} programs on the field, <em>tit for tat</em> is first, averaging {p} points.
say.other: With {n} programs on the field, first place goes to <em>{w}</em>, averaging {p} points. Tit for tat ranks {k} with {q}.
say.none: Nobody is left on the field. Tick a few programs.
:::

Take Graaskamp away and the champion is a program with {=ch3.gra} points, against {=ch3.graT} for tit for tat. Take Downing away instead and another program wins, with {=ch3.dow}. Those two finished only ninth and tenth, yet they decided who came first: they got on well with tit for tat and badly with most of the others. Axelrod noticed this himself and called them “kingmakers”; three researchers who worked through the table again in 2015 made the point once more. I counted every possible selection of these 15 programs that includes tit for tat. It comes first, alone or in a rare tie, in 57.6% of them.

Tit for tat won in 1980; that is a fact. Whether it would win again is another question. The code of the first tournament is lost, so today the programs can only be rewritten from written descriptions. I took a public library's rewrites of the 15 and replayed the original format 100 times (200 moves, five games per pair, copies included). Tit for tat never came first; most of the time it was third or fourth. Its own score was close to the one in 1980; it was others whose scores had gone up. The usual winner was the program by Stein and Rapoport (Amnon Rapoport, not the Anatol who sent in tit for tat). Nearly all of its lead over tit for tat came from its games with the rewritten Graaskamp and Downing, those two kingmakers again. The gaps in a written description are enough to change the champion. So the rewrites do not overturn the 1980 result. They show how fragile it was.

The programs entered in the second tournament have survived. A 2025 preprint ran them again 25,000 times, and tit for tat came first in about 63% of the runs; as long as the old programs made up most of the field, it was hard to dislodge. The authors then put them into a field of 272 strategies, where the best of the original entrants, which was not tit for tat, finished 16th. Their conclusion was that the original tournament especially favoured tit for tat.

A fairer summary: cooperate first, hit back, let it go. That is an adaptable temperament, but no strategy is best in every company. {.take}

## What happens to tit for tat when someone makes a mistake? {#ch4}

::: strings
toc: Mistakes call for some forgiveness
:::

Real life has slips and misunderstandings. Copying the other side's last move turns one slip into endless retaliation. Letting it go now and then leaves both sides better off. {.law}

A friend doesn't answer your message. You take it as a snub, so you don't answer their next one. They have no idea that their reply never went through. All they see is that you are ignoring them, so they ignore you. Nobody meant any harm, and the friendship cools.

That is what one slip does to two tit for tat players.

::: diagram dg-echo keys=dg.echo
cap: Figure 4. The same slip with two endings. A defects by accident on move 3. In the upper pair both play tit for tat, and the retaliation bounces back and forth without end. In the lower pair both sometimes forgive; B lets it pass on move 4 and peace returns at once. I chose move 4 for the forgiveness to make the point.
aria: Two pairs of rows of coloured squares. In the upper pair, after a defection on move three, the players take turns defecting up to move ten. In the lower pair there is only the one defection on move three.
t1: Two tit for tats: it never stops
t2: Two forgivers: over in one move
a: A
b: B
x: move number (green: cooperate, red: defect)
:::

How much does this cost? Suppose each move has a 1% chance of coming out wrong. Over 200 moves, two tit for tat players average only {=ch4.self} points a move, against 3 without mistakes. If they played on for ever the average would sink to {=ch4.long}, no better than two people tossing coins.

**Generous tit for tat** changes one thing: after a defection, one time in three it acts as if nothing had happened. With the same 1% of slips, two generous players average {=ch4.gself} points a move. Why one in three? More generosity than that, and stingier players could live off you. With the points in Figure 1 the upper limit works out at one third. [[prisoners-dilemma#step5|The prisoner's dilemma lesson]] lets you drag the error rate and watch the two lines part.

Another repair is called **win-stay, lose-shift**. If your last move brought 5 or 3 points, do the same again; if it brought 1 or 0, switch. This also climbs out of a mistake by itself, and it takes advantage of anyone who cooperates no matter what. In 1993 Martin Nowak and Karl Sigmund let strategies compete over generations, with high scorers leaving more copies, and over the long run this one outperformed tit for tat. Their work the year before described tit for tat as a pioneer: it gains the first foothold among defectors, then gives way to something more generous. The arithmetic of high scorers multiplying is the same as in [[how-evolution-works|how evolution works]].

Now hold a tournament of your own.

::: lab ch4-model
model.title: Your own tournament: who plays, how many slips, and whom you send in
model.how: Every two strategies play 200 moves, and each also plays a copy of itself. The score is the average per move, computed exactly, so there is no random wobble. The strategies follow published descriptions. Which 13 take part, one of each, and the error rate are my choices, and this is not the historical tournament. First set the error rate to 1%. Then press the other two buttons for a different set of opponents. Last, write a strategy of your own.
ctl.e: Chance that a move comes out wrong
ctl.field: Choose who plays
ctl.mine: Write your own strategy
ctl.on: Send in my strategy
ctl.q0: First move
ctl.q1: After we both cooperated
ctl.q2: After I cooperated and they defected
ctl.q3: After I defected and they cooperated
ctl.q4: After we both defected
opt.c: cooperate
opt.s: 1 time in 3
opt.d: defect
btn.all: All 13
btn.hard: Three tough ones
btn.soft: Three that never react
n.tft: Tit for tat
d.tft: cooperates first, then copies the last move
n.tf2t: Tit for two tats
d.tf2t: hits back only after two defections in a row
n.gtft: Generous tit for tat
d.gtft: forgives a defection one time in three
n.wsls: Win-stay, lose-shift
d.wsls: repeats a move that brought 5 or 3, changes one that brought 1 or 0
n.grim: Grudger
d.grim: defects for ever after one defection
n.davis: Grudger after ten
d.davis: cooperates ten times, then acts as a grudger (Davis, 1980)
n.zdg: Generous leveller
d.zdg: a fixed chance of cooperating after each outcome; accepts the smaller share
n.allc: Always cooperate
d.allc: whatever happens
n.joss: Sneak
d.joss: tit for tat, but defects one time in ten when it should cooperate (Joss, 1980)
n.feld: Growing greed
d.feld: tit for tat, but its cooperation slides from 100% to 50% (Feld, 1980)
n.extort: Extortioner
d.extort: takes twice as much above 1 point as its opponent
n.rand: Coin toss
d.rand: cooperates half the time
n.alld: Always defect
d.alld: never cooperates
n.you: Your strategy
say.one: {n} strategies, error rate {e}: first place goes to <em>{w}</em>, with {s} points a move.
say.tie: {n} strategies, error rate {e}: <em>{w}</em> share first place, with {s} points a move.
say.none: Nobody is on the field. Tick a few strategies.
say.you: Your strategy ranks {k} of {n}.
:::

With all 13 and no mistakes, generous tit for tat wins and tit for tat ranks number {=ch4.r0}. With 1% mistakes, first place goes to tit for two tats, by a hair over generous tit for tat, and tit for tat ranks number {=ch4.r1}. With only the three tough ones and 1% mistakes, tit for tat wins. With only the three that never react, always defect wins. **Which one is best depends on the company it keeps.** The menus can spell out 243 strategies. Without mistakes, only one of them takes first place against the 13. Can you guess which? The answer is at the end of chapter 11.

In 2012 came a surprise. William Press and Freeman Dyson proved that there are **extortion strategies**: however the opponent plays, in the long run the extortioner's gain above 1 point is a fixed multiple of the opponent's, say twice as large. Against someone who always cooperates, the extortioner averages {=ch4.exA} points a move and the other {=ch4.exB}. That sounds like total control, but when it meets a copy of itself both get just {=ch4.exS}. In the tournament above it comes last. Later work found that extortion does not hold its ground in large populations, while members of the same family that accept a slightly smaller share do. Extortion can last only in very small groups.

Recent large comparisons have not crowned an overall champion either. A 2024 study put 195 strategies through thousands of tournaments under different conditions, and none was good everywhere. Forgiveness has a condition too: the other side must really have slipped. With someone who means to take advantage, forgiving just lets them do it more often. {.take}

## Why would someone who has never met me help me? {#ch5}

::: strings
toc: Reputation
:::

People who have helped others are more likely to be helped by a third person. But for reputation to work, word must travel far enough, and it must say why someone refused. {.law}

You are buying something second-hand online. You have never met the seller and probably never will. The first thing you look at is how many good reviews they have.

So far we have looked at **direct reciprocity**: you help me, I help you. Here there is one more step. A helps B, C sees it, and later C helps A. This is **indirect reciprocity**, and it runs on reputation.

::: diagram dg-indirect keys=dg.indirect
cap: Figure 5. Two ways of being repaid. Above, two people help each other. Below, A helped B, and the return comes from C, who saw it. Schematic.
aria: In the upper half A and B help each other; in the lower half A helps B, C sees it, and later C helps A.
dir: Direct reciprocity
ind: Indirect reciprocity
h1: A helps B
h2: B helps A
h3: C helps A
see: C sees it
:::

The value of a good name has been measured in real trade. Researchers worked with an established eBay seller and sold matched lots of old postcards, some from the established account and some from new ones. Buyers paid about 8.1% more to the established account. Laboratories see it too: people who had given money to others received more later.

When is reputation strong enough to hold cooperation up? In 1998 Nowak and Sigmund gave a very short condition: **the chance of knowing someone's past must be greater than the cost of helping divided by the benefit of being helped**. If helping costs 1 and is worth 4 to the receiver, you need at least a one-in-four chance of knowing whom you are dealing with.

There is another difficulty. If you refuse to help a cheat, bystanders see only that you didn't help, and your own name suffers. So there are two ways to keep the record. One looks only at the act: not helping is bad. The other looks at the reason: refusing someone with a bad name is not bad.

::: lab ch5-model
model.title: Can reputation hold cooperation up?
model.how: Three kinds of people start with a third each: those who look at reputation and refuse people with a bad name, those who help everyone, and those who help nobody. Each generation has 30 rounds. In each round everyone helps once and is helped once, if the other is willing, and helping costs 1. High scorers are more numerous in the next generation. Look at the default first, then switch the record to “look at the reason” and change nothing else. Two in a hundred attempts to help fail. The starting shares, the number of rounds, the failure rate and the speed of change are my settings.
ctl.q: Chance of knowing someone's past
ctl.b: Benefit of being helped (cost 1)
ctl.rule: How the record is kept
rule.score: not helping is bad
rule.why: look at the reason
cv.aria: Three lines showing the shares of the three kinds of people over the generations
cv.x: generation
cv.d: look at reputation
cv.c: help everyone
cv.n: help nobody
read.need: Chance the simple condition asks for
read.help: At the end, requests that get help
read.disc: At the end, people who look at reputation
say.cant: The chance of knowing is {q}, not above {need}. Helping never earns back its cost, and <em>those who help nobody take over</em>.
say.down: The chance of knowing, {q}, is above {need}, <em>and cooperation still collapses</em>. The condition is a minimum, not a guarantee: here there are also mistakes, people who help everyone, and refusals that get blamed.
say.mid: Where the chart stops, about {h} of requests get help, and <em>the outcome is still open</em>. This is close to the dividing line: many generations later cooperation may hold or collapse.
say.up: Cooperation <em>holds</em>: at the end about {h} of requests get help.
:::

At the default setting the two ways of keeping the record differ by one clause and end in opposite places. If only the act counts, everyone who looks at reputation becomes a bad person each time they refuse one, and in the end nobody is willing to do the job.

Looking only at the act is not hopeless, but it asks for much more. With the benefit still at 4, looking at the reason needs a 55% chance of knowing someone's past. Looking only at the act needs about 80%, and right at 80% it takes many generations to settle. The start matters too. When I let people who look at reputation begin with only a fifth of the population, neither record held at the default chance of knowing.

This was pointed out by calculation in 2001. In 2004 Hisashi Ohtsuki and Yoh Iwasa compared thousands of possible ways to keep the record and found eight that hold cooperation up. They share some features: helping a good person is good, and refusing a bad one is not bad.

What remains unsolved is that people disagree. In the model above everyone holds the same view of a person. Real news gets distorted, and the same person is well thought of by some and badly by others. Calculations in 2018 found that once people hold private opinions, with errors in them, most of the eight become unstable. In experiments, too, gossip sways people even when they can see the other person's record for themselves. For trade in which one side knows more than the other, see [[when-buyers-cant-see-quality#ch6|When Buyers Can't See Quality]]. {.take}

## Why does giving fade in public goods games? {#ch6}

::: strings
toc: Contributions slip away
:::

Many people are not selfish. They give if others give, just a little less than the others. When everyone gives a little less, the total falls round after round. {.law}

Coffee money at the office, cleaning in a shared kitchen, the corridor of an apartment block: they all have the same weakness. Everybody uses them, and nobody notices if my share is missing. Economists call such things public goods, and [[scarcity-moves#c6|chapter 6 of Scarcity Moves]] explains why markets look after them badly.

Researchers turned this into a game. Four people each get 20 tokens. You can keep them or put them in a common pot. For every token in the pot, each of the four receives 0.4. One token therefore yields 1.6 for the group, so it is best if everyone puts everything in. But when I put in a token I get only 0.4 back myself, so I do better to keep it.

::: diagram dg-pot keys=dg.pot
cap: Figure 6. What happens to one token, and what you earn in four cases (bars to scale).
aria: One token goes into the pot and each of four people gets 0.4. Below are four bars: all give, 32; nobody gives, 20; everyone but you gives, 44; only you give, 8.
one: 1 token
pot: the common pot
pot2: 1 becomes 1.6
me: you
oth: the other three
all: all four give 20
none: nobody gives
ride: everyone but you gives
alone: only you give
:::

If all give everything, each ends up with {=ch6.all}. If nobody gives, {=ch6.none}. If the others give and you don't, you get {=ch6.ride}. If only you give, you are left with {=ch6.alone}. It is the prisoner's dilemma spread over four people.

The results are very regular. People begin by giving 40 to 60% on average, then give less each round. In a set of earlier studies with more than a thousand participants in all, 73% gave nothing at all in the final round.

Why does it fall? Saying that people learn to be selfish is not enough. From 2001, researchers asked each person first: if the others give this much on average, how much will you give? About half answered that they would give more when others gave more. These are **conditional cooperators**. Among one group of participants reported in 2010 they made up 55%, while 23% never gave anything. The key point is that conditional cooperators tend to fall short: if the others average 10 tokens, say, they give only 8.

::: lab ch6-model
model.title: Everyone falls a little short. Where does it end?
model.how: Some people never give. The rest give a fraction of what they expect others to give. After each round they shift their expectation towards what actually happened; the weight of that shift, 0.415, comes from an experiment. Set “people who never give” to 0 and see whether giving still falls. Then set “how closely the rest match” to 100%. The 80% and the opening expectation of 14 tokens are my choices.
ctl.free: People who never give
ctl.match: How closely the rest match
ctl.start: Tokens expected at the start
cv.aria: Line of average giving over ten rounds and line of expected giving, both going down
cv.x: round
cv.give: what is given
cv.exp: what people expect
read.first: Average gift, round 1
read.last: Average gift, round 10
read.earn: Earnings over ten rounds / if all gave everything
say.down: The average gift falls from {a} to {b} tokens. <em>Nobody became more selfish</em>: each person followed the same rule from beginning to end.
say.free: The rest match in full, but some people never give, and that is enough to drag the average down, from {a} to {b} tokens.
say.hold: Nobody free-rides and nobody falls short, so giving <em>does not fall</em> and stays at {b} tokens. If expectations start low, they stay low.
:::

At the default setting the average gift falls from {=ch6.a} tokens to {=ch6.b}. Even with nobody riding free, giving falls as long as people match only 80%.

Not everyone accepts this explanation. Its critics let people play with computers, where giving benefits nobody, and still about half of them looked like “conditional cooperators”. They argue that many participants simply had not understood the rules, and that the decline looks more like slowly learning how to earn more. Both sides have data. It is likely that willingness and confusion each play a part, and how much of each is still disputed. For why people so often misjudge what others think, see [[why-we-go-along#ch6|Why We Go Along]]. {.take}

## Does punishment keep cooperation going? {#ch7}

::: strings
toc: When punishment is allowed
:::

If fines are heavy enough and enough people are willing to impose them, giving goes up. But punishing costs money too, and once that is counted people are not always better off. {.law}

Someone is playing videos out loud in the quiet carriage. One passenger stands up and asks them to stop. The one who stood up takes on the unpleasantness, and the whole carriage gets the quiet. Why does anyone do it?

Ernst Fehr and Simon Gächter added this step to the token game. After each round people saw what everyone had given and could spend their own money to take money away from others. The results, published in 2000, were striking. When groups were reshuffled every round, average giving in the final round was only 1.3 to 2.3 tokens without punishment, and 9.8 to 14.3 with it. When the same people stayed together, 82.5% of them gave everything in the final round.

A 2002 experiment went further. No two people ever met twice, so punishing could bring the punisher no future benefit. Of 240 students, 84.3% punished someone at least once, and mostly it was high contributors punishing low ones.

::: lab ch7-model
model.title: How heavy must fines be, and how many people must impose them?
model.how: Groups of four. At the start half the people give all 20 tokens and half give nothing, and each round more people move to whichever earns more. Those willing to punish spend 3 each time, and the target loses 3 times the multiplier. Lower “willing to fine non-givers” from 80% and find the point where giving turns from rising to falling. Then change the length to 50 rounds and look at total earnings. Finally add some people who fine the givers. The speed of change and the even start are my settings, and willingness to punish stays fixed here.
ctl.pun: Willing to fine non-givers
ctl.hit: Loss caused by each 1 spent
ctl.anti: Fine the givers instead
ctl.T: Length of the game
len.10: 10 rounds
len.50: 50 rounds
cv.aria: Average giving with and without punishment
cv.aria2: Running total of earnings per person with and without punishment
cv.x: round
cv.y: total earned per person
cv.with: with fines
cv.without: without fines
read.tip: Share of finers needed
read.give: Average gift, final round
read.sum: Earnings: with fines / without
say.none: Nobody fines. <em>Non-givers always earn 12 more</em>, and giving keeps falling.
say.low: The fines are too weak, and <em>not giving still pays better</em>. Giving falls and the money spent on fines is wasted.
say.anti: Fines on givers cancel fines on non-givers, and <em>giving turns downwards</em>. After {T} rounds each person has {a}, against {b} without fines.
say.tipno: Giving goes up, but <em>people are not richer</em>: after {T} rounds each has {a}, against {b} without fines. Punishing and being punished both burn money.
say.tippay: Giving goes up and <em>people are richer too</em>: after {T} rounds each has {a}, against {b} without fines. In the later rounds hardly any fines are used.
say.tippaya: Giving goes up and <em>people are richer too</em>: after {T} rounds each has {a}, against {b} without fines. But those who give are still being fined every round, and that money keeps burning.
:::

You can find the dividing line by hand. Someone who gives nothing earns 12 more than someone who gives (they keep 20 and get 8 less back). Each of the other three who is willing to fine takes 9 from them. To cancel 12, you need on average 12 ÷ 9 ≈ 1.33 of the three to be willing, or {=ch7.tip}%. The pattern of nothing happening just below a line and everything changing just above it is the same as the thresholds in [[how-small-choices-become-big-patterns#ch2|How Small Choices Become Big Patterns]].

At the default setting, after 10 rounds each person has {=ch7.w10} with punishment and {=ch7.n10} without, so fining loses money. After 50 rounds it is {=ch7.w50} against {=ch7.n50}, and fining has paid off. The round in which it breaks even depends on the speed of change I chose: round {=ch7.back} by default, round {=ch7.backF} if people move twice as fast, round {=ch7.backS} if half as fast. The order, loss first and gain later, stays the same. Experiments with real people show a similar contrast. A 2008 study that ran for 50 rounds found the gains from punishment clearly larger than its costs. Another study that year found that the people who ended with the most money were the ones who seldom punished.

One result surprised the researchers. In 2008 the same experiment was run with 16 groups of participants around the world, and in some of them quite a few people punished those who had given **more**. In some groups this cancelled the benefit of punishment. There was only one small group of people in each place, so this cannot be used to rank places. It shows only that whether punishment works depends on the setting. A 2025 preprint compared 360 versions of the rules. Punishment always raised giving, but earnings ranged from 43% higher to 44% lower. The best predictor of how well punishment worked was whether people were allowed to talk.

What happens outside the laboratory is still disputed. A 2012 review argued that in real small communities people rarely pay out of their own pocket to punish others. Gossip, avoidance, and someone acting on behalf of the group are more usual. Two years later a field study did see strangers stepping in against rule-breakers in public places, though mostly by indirect means. {.take}

## What is the tragedy of the commons, and is it inevitable? {#ch8}

::: strings
toc: Commons need not end in tragedy
:::

A resource open to all and looked after by nobody is easily ruined. Commons with boundaries, rules and someone keeping watch have in some cases lasted for centuries. {.law}

The **tragedy of the commons** means this: when everyone can use something, the gain from using more is yours alone while the harm is shared by all, so everyone uses a little more, until it is ruined.

The phrase was made famous by an article Garrett Hardin wrote in 1968. He asked readers to picture a pasture open to all. A herder who adds one more animal gets all the money from selling it, while the loss of grass is shared by every herder. For that herder, one more always pays. Every herder does the same sum, and the grass disappears. The sum itself is sound. [[externalities#step4|The lesson on externalities]] lets you drag the number of herders and watch the herd grow past the best size.

The trouble is the word “commons”. What Hardin described was a pasture with no owner and no rules, open to anyone. Many historical commons were nothing like that. Who could graze, how many animals, and when they went up the mountain were all laid down. In 1998 Hardin himself wrote that the weightiest mistake in his article was leaving out the adjective “unmanaged”.

The Swiss village of Törbel is a favourite example. According to the anthropologist Robert Netting, whom I read only as others quote him, it has documents about its shared grazing from the late 1400s, and a rule of 1517 said that nobody could send more cows up the mountain than they could feed through the winter. Winter feed was hay from a family's own land, so each family's limit was not worth arguing over and was easy to check.

::: diagram dg-commons keys=dg.commons
cap: Figure 7. Two different things called a commons. Hardin wrote about the upper one. Ostrom mostly studied the lower one.
aria: Two cards. A resource open to anyone has no boundary and no rules and is easily ruined; a commons held by a group has members, limits and someone watching, and can last.
open: Open to anyone
open1: no boundary: anyone may come
open2: no rules on use, nobody watching
open3: → if I don't take it, others will
club: Held by a group
club1: it is clear who belongs
club2: there are limits, and people check
club3: → if I keep the rule, most others will
:::

Elinor Ostrom spent decades collecting such places: irrigation channels, fisheries, forests, pastures. She shared the Nobel prize in economics in 2009 for that work. Some of the places had succeeded and some had failed. She listed what the lasting ones had in common. The boundaries are clear. The rules suit local conditions. The people who use the resource can help change the rules. Someone checks, and answers to the users. Penalties start small and grow. There is a cheap, quick way to settle disputes. Outside authorities accept the group's right to run its own affairs. Larger systems are built in layers.

::: diagram dg-steps keys=dg.steps
cap: Figure 8. Penalties that start small. The first time is usually a reminder, and only repeated offences are punished heavily. Schematic; practice varies from place to place.
aria: Four rising steps: reminder, small fine, big fine, barred from use.
s1: Reminder
s2: Small fine
s3: Big fine
s4: Barred
x: repeated offences →
:::

Why not start with a heavy penalty? Because people make mistakes, misunderstand each other and run into hard times. The lesson of chapter 4 returns: starting small answers the offence without turning a single slip into a feud.

::: lab ch8-model
model.title: A shared fishery, with and without someone watching
model.how: The water holds at most 100 fish, and stocks grow fastest at 50. People who keep the rule catch each season only what will grow back; those who break it catch three times as much. If breaking the rule pays better, more people break it next season. See what happens with no checks, then raise the chance of being caught bit by bit. When you find a level that works, halve the fine and see how much more checking it takes. The threefold catch, the start with 50 fish and one rule-breaker in ten, the speed at which people change, and the small cost of checking are my settings.
ctl.p: Chance of being caught
ctl.F: Fine when caught
ctl.r: How fast the fish grow
cv.aria: Lines for the number of fish and the share of rule-breakers over sixty seasons, with a dashed line at 50, where stocks grow fastest
cv.x: season
cv.stock: number of fish
cv.take: rule-breakers (%)
read.stock: Average fish, last twenty seasons
read.take: Rule-breakers
read.net: Net catch per season / best possible
read.need: Chance of being caught that is needed
say.open: Nobody checks, breaking the rule always pays, and <em>the fish are soon gone</em>.
say.low: The chance of being caught is {p}, which is too low. The fish are first caught down to very few, and even if some come back later, <em>they cannot hold</em>: {s} on average over the last twenty seasons.
say.mid: The chance of being caught is {p}. The stock is <em>partly saved</em>: {s} fish on average, short of the 50 at which they grow fastest.
say.ok: The chance of being caught is {p}. <em>The fish are safe</em>: {s} on average, and few people break the rule.
:::

At the default fine, the chance of being caught has to reach about {=ch8.need}% before the rule fully holds. That number belongs to my settings: it is higher if rule-breakers take more or the fish grow faster. What stays the same is the direction. The lighter the fine, the more checking it takes. For why a shrinking stock grows back more slowly, see [[logistic-growth#step2|population growth]]; for sharing out quotas, see the lake in [[scarcity-moves#c6|Scarcity Moves]].

Others have since tested Ostrom's principles. A 2010 review of 91 studies concluded that they were well supported on the whole, though the evidence was not overwhelming. They also have limits. When change is fast, the scale is large or many outsiders arrive, local rules often give way, and no village can manage the world's atmosphere or the high seas. Hardin's article was mainly about population, and the conclusions he drew from pastures to childbearing are heavily disputed; this essay does not adopt them. For how outside institutions help or get in the way, see [[scarcity-moves#c10|chapter 10 of Scarcity Moves]]. Nor does one well-run pasture prove how a country should be run. {.take}

## Which cooperation experiments held up? {#ch9}

::: strings
toc: What held up
:::

Most of the big conclusions about cooperation hold up. Some small, clever effects vanished when other people repeated the work. {.law}

In 2016 and 2018 two teams repeated a number of well-known experiments. Of 18 in economics, 11 came out again. Of 21 social science experiments published in two leading journals, 13 did. So when you meet one beautiful study on its own, wait a little. [[how-to-read-a-medical-study|How to Read a Medical Study]] has more on judging a single study.

### Fairly solid {#h.ok .sub3}

- **Giving falls over time in the token game, and is higher with punishment.** Both have been seen in many laboratories. In 2023 seven laboratories together repeated a study in which people chose between a group with punishment and one without. About a thousand people took part, and the standard set in advance was met in five of the seven. {#a1}
- **People do not look only at their own share.** In 2001 anthropologists and economists took a sharing game to 15 small-scale societies. One person proposes a split, and the other can refuse, in which case neither gets anything. Nowhere did people act purely on their own gain. Average offers ranged from 26% to 58%, a very wide spread. For why people would rather get nothing than accept, see [[how-negotiation-works#ch4|How Negotiation Works, chapter 4]]. {#a2}
- **Talking helps.** When people may discuss what to do, cooperation usually rises, even if nothing they say is binding. {#a3}

### Not repeated {#h.no .sub3}

- **“People who act on instinct are more generous.”** A 2012 study said that people hurried into a decision gave more. When 21 laboratories repeated it together, the difference was minus 0.37 percentage points, in effect nothing. The original figure was 8.6. {#b1}
- **“A picture of eyes on the wall keeps people honest.”** In 2006 a tea room put a picture of eyes by its honesty box and people paid nearly three times as much as when it showed an ordinary picture. Two later analyses that pooled many studies found no visible effect on generosity. {#b2}

### It depends on what you measure {#h.how .sub3}

- **Lost wallets.** In 2019 researchers handed in more than 17,000 “found” wallets in 355 cities in 40 countries and waited to see whether anyone would email the owner. For wallets with no money, 40% of owners heard back. With money, 51% did. Experts had predicted the opposite, and the result was much loved. {#c1}
- **Measured another way.** In 2023 another team ran a similar test in one of those countries. Besides counting emails, they checked whether the wallet had been kept safe and could be collected. Only 27.4% sent an email, but 77.8% of the wallets could be recovered. Putting money in brought more emails and made no difference to recovery. Counting emails alone would treat someone who kept a wallet safe for its owner as dishonest. {#c2}

People in laboratories are mostly students, the sums are small, and they know they are being watched. These experiments tell us which conditions can move cooperation. They cannot tell us how good the people of a given society are. Whether religion makes people cooperate more is still debated too; see [[how-religions-spread#ch11|Major World Religions, chapter 11]]. {.take}

## What are researchers still arguing about? {#ch10}

::: strings
toc: The frontier
:::

Most of the mechanisms are understood. The argument is over which of them matters most in real people, and whether they still work at a large scale or between machines. {.law}

### Settled {#h.set .sub3}

- **Repetition, reputation and rules with boundaries can each make cooperation pay for the individual.** Each has clear conditions, and without them it fails. {#s1}
- **No strategy is champion for ever.** Results depend on who the opponents are, how many mistakes there are and how long the game lasts. {#s2}

### Still argued {#h.arg .sub3}

- **Why people cooperate even when they meet only once.** One view is that they really care about others, or would feel guilty; a 2025 study in 20 countries supports a large role for guilt. Another is that people bring everyday habits into the laboratory, or have not fully understood the rules. {#o1}
- **How much it matters that individuals pay to punish.** It is common in the laboratory and much rarer outside, and it can hurt people who did nothing wrong. {#o2}
- **Whether people are becoming less cooperative.** An analysis of 511 studies in the United States from 1956 to 2017, with about 63,000 participants, found a slight rise in cooperation. Many people feel the opposite. It measures strangers in experiments, not everyday life. {#o3}

### Not yet known {#h.unk .sub3}

- **How machines will cooperate.** In a 2025 study large language models played repeated games with one another. They scored well in games where each looks after itself and badly in games that need give and take. Another study had them share a fishery. Most models soon fished it out, and even the best lasted to the end in fewer than 54% of runs. When they could talk, they overfished less. Models change quickly, and these figures will date quickly too. {#k1}
- **How to scale up what works in a village.** Neighbours can see one another. Countries find that much harder. There is no agreed answer. {#k2}
- **How a reputation system can cope with disagreement and false reports.** Models suggest some ways. They have not been thoroughly tested on real platforms. {#k3}

This chapter will date fastest. Results marked as preprints have not been peer reviewed. {.take}

## How do you design rules people want to follow? {#ch11}

::: strings
toc: Designing a rule
:::

Don't count on everyone being noble, and don't assume everyone is selfish. Let willing people see one another, and make sure that taking advantage doesn't pay for long. {.law}

The shared kitchen is always dirty. Somebody in the group project never does any work. The residents' chat argues about parking every day. Before writing a rule, go through these questions. {#ex0}

{.ex}
- **Will you meet again?** Avoid a fixed final day. Split a big job into several small ones and hand over a part at a time, which is safer than staking everything at once. (Chapter 2) {#x1}
- **Who is included?** Settle the boundary first: who uses it, and who contributes. (Chapter 8) {#x2}
- **Can people see?** Showing what each person has done works better than slogans. Many are ready to follow, but first they must see others doing it. (Chapters 5 and 6) {#x3}
- **Was it a mistake or on purpose?** Ask before deciding to punish, and go easy the first time. (Chapters 4 and 8) {#x4}
- **Who does the punishing, and who bears the cost?** Don't leave one public-spirited person to annoy everybody. Decide together, take turns, and make sure the rule can't be used against those who do their share. (Chapter 7) {#x5}
- **Can those who live under the rule change it?** They know best whether it suits local conditions. (Chapter 8) {#x6}
- **Can you sit down and talk?** In experiments, letting people talk usually raises cooperation, and it costs little. (Chapters 7 and 9) {#x7}

Try it on the kitchen. Four names go on the fridge (a boundary, and visible). The turn changes every week (you will meet again). Forget once and you get a reminder; forget twice and you buy everyone a drink (small, then larger). After a month you revise it together (your own rule). Change a rule and people do their sums differently. [[mechanism-design|Mechanism Design]] works this out for two kinds of auction, in one of which an honest bid is your best bid.

This list comes from experiments and cases. It is not a theorem. Following it makes cooperation more likely, not certain. Where power is very unequal, or someone has no real way to leave, “let's talk it over” may only mean that the stronger side decides. Then what is needed is protection from outside.

The answer to chapter 4: cooperate first; after you both cooperated, cooperate; after being defected on, cooperate one time in three; after defecting on a cooperator, cooperate; after you both defected, cooperate one time in three. That is generous tit for tat itself, sharing first place with the one already on the field. {.take}

In one sentence: cheating once often pays, but life is seldom just once; when people meet again, when names travel, and when the rules are ones people accept, those who hold out a hand first need not keep losing by it. {#sum .sum}

::: footer
**Sources.** Chapter 1: Charness, Rigotti and Rustichini 2016 (one-shot prisoner's dilemma); Stanford Encyclopedia of Philosophy, “Prisoner's Dilemma”. Chapter 2: Dal Bó and Fréchette 2018 (JEL 56); Ostrom 2010 (AER, Nobel lecture). Chapter 3: scores copied from Rapoport, Seale and Colman 2015 (PLoS ONE 10:e0134128, Table 2, CC BY); the second tournament rerun is Knight et al. 2025 (arXiv 2510.15438, preprint); the 15 rewritten programs come from the Axelrod library 4.14.0. Chapter 4: Nowak and Sigmund 1992 (Nature 355) and 1993 (Nature 364); the limit on generosity is from Molander 1985, by way of the Stanford Encyclopedia; Press and Dyson 2012 (PNAS); Stewart and Plotkin 2012 and 2013 (PNAS); Hilbe, Nowak and Sigmund 2013 (PNAS); Glynatsi, Knight and Harper 2024 (PLoS Comput. Biol.). Chapter 5: Resnick et al. 2006 (Exp. Econ. 9); Wedekind and Milinski 2000 (Science); Nowak and Sigmund 1998 (Nature 393); Leimar and Hammerstein 2001 (Proc. R. Soc. B); Ohtsuki and Iwasa 2004 and 2006 (J. Theor. Biol.); Hilbe et al. 2018 (PNAS); Sommerfeld et al. 2007 (PNAS). Chapter 6: Fischbacher, Gächter and Fehr 2001; Fischbacher and Gächter 2010 (AER); Burton-Chellew et al. 2016. Chapter 7: Fehr and Gächter 2000 (AER) and 2002 (Nature 415); Gächter, Renner and Sefton 2008 (Science); Dreber et al. 2008 (Nature); Herrmann, Thöni and Gächter 2008 (Science); Alsobay et al. 2025 (arXiv 2508.17151, preprint); Guala 2012 (Behav. Brain Sci.); Balafoutas et al. 2014 (PNAS). Chapter 8: Hardin 1968 and 1998 (Science); Törbel as quoted from Netting 1981; Ostrom 2010; Cox, Arnold and Villamayor-Tomás 2010 (Ecology and Society 15:38); Dietz, Ostrom and Stern 2003 (Science). Chapter 9: Camerer et al. 2016 and 2018; Lo Iacono et al. 2023 (PNAS Nexus); Henrich et al. 2001 (AER); Bouwmeester et al. 2017; Bateson et al. 2006; Northover et al. 2017; Cohn et al. 2019 (Science); Yang et al. 2023 (PNAS). Chapter 10: Molho et al. 2025 and Akata et al. 2025 (Nature Human Behaviour); Yuan et al. 2022 (Psychological Bulletin); Piatti et al. 2024 (NeurIPS; arXiv 2404.16698). BRIEF.md in the source directory records which were read in full and which only in abstract.

**Models.** Chapter 3 only averages the published table again. Chapter 4 writes each strategy as a small state machine and follows the probability of every situation through 200 moves; the results were compared pair by pair with the independent Axelrod library (4.14.0). Chapter 5: three kinds of people grow or shrink with their average score, reputations are updated each round by one of two rules, and one in a thousand of each kind is mixed in every generation. Chapter 6: expectations move towards what happened with a weight of 0.415. Chapter 7: shares move towards whichever choice earns more, with willingness to punish held fixed. Chapter 8: fish grow by r S (1 − S/100), and the share of rule-breakers follows gain and loss. Every setting of my own is named beside the model.

Written with Claude Code (claude-opus-5-6); the same model wrote the Chinese and English editions.
:::
