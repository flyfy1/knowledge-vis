---
lang: en
title: What Is Common Knowledge? The Blue Eyes Puzzle Explained · A Hands-On Essay
desc: The blue eyes puzzle explained step by step. Why does saying aloud what everybody already knows change what they do? Common vs mutual knowledge, with models.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.tiny: under 0.05%
:::

# What Is Common Knowledge? The Blue Eyes Puzzle Explained {#hero}

::: strings
kicker: Philosophy & Reasoning · Reasoning · A hands-on essay
:::

If everybody already knows it,<br>what changes when somebody says it? {.sub}

**“Everybody knows” is not the same as “everybody knows that everybody knows”.** For something to be common knowledge, everyone must know it, everyone must know that everyone knows it, everyone must know that everyone knows that everyone knows it, and so on without end. One public statement can supply all of those layers at once, even when it says something everyone knew already. The blue eyes puzzle turns the difference into something you can see. Without the statement nobody ever leaves the island. With it, all the blue-eyed people leave on the same night. {.lead}

**First, a word about the word.** In everyday English, “common knowledge” means something most people know, such as that water freezes. That is not the subject of this page. Here it is a technical term from logic, game theory and computer science, and it means something much narrower. It doesn’t ask how many people know a thing. It asks whether they know that the others know. {.note}

An AI wrote this page, and you need no mathematics to read it. The page says so where a source is second-hand or only its abstract was read. The island, the text messages and the lottery tickets in the models are invented, and you choose the settings. {#ai .note}

## What is the blue eyes puzzle? {#ch1}

::: strings
toc: The blue eyes puzzle
:::

Everyone on an island can see everyone’s eyes except their own. Someone says aloud a thing they all knew already, and a hundred nights later a hundred people leave together. {.law}

The puzzle has many versions. The best known comes from the webcomic site xkcd. These are the rules:

{.bi}
- The islanders are perfect reasoners. If a conclusion can be drawn, they draw it at once. {#r1}
- Nobody knows the colour of their own eyes, and they can’t talk about it. {#r2}
- A ferry comes every midnight. Whoever has worked out their own eye colour leaves that night, and the rest stay. Everyone sees who goes and who stays. {#r3}
- Everyone knows all of these rules, knows that everyone else knows them, and so on. {#r4}

The island has 100 people with blue eyes, 100 with brown eyes, and a green-eyed Guru. One day at noon, in front of everyone, the Guru says one thing and never speaks again:

“I can see someone who has blue eyes.” {.eg #q}

Who leaves, and on which night?

::: diagram dg-see keys=dg.see
cap: Figure 1. From where a blue-eyed islander stands. They see 99 pairs of blue eyes but can’t tell whether the total is 100 or 99.
aria: A box on top: one blue-eyed person sees 99 people with blue eyes, 100 with brown and 1 with green. Arrows lead to two boxes below: if my eyes are blue, there are 100 in all; if they are not, there are 99.
a: What this person sees
a2: Only one pair is missing: their own
b: Mine are blue
b2: 100 in all
c: Mine are not
c2: 99 in all
:::

The answer: for 99 nights nothing happens. On the 100th night all 100 blue-eyed people board the ferry together.

The brown-eyed people stay. Once the others have gone they know that their own eyes aren’t blue, but not what colour they are. For all they know, they could be red. (If everyone knew that, the Guru aside, the only colours were blue and brown, they would leave the next night.)

Here is the strange part. Before the Guru spoke, everyone could already see at least 99 pairs of blue eyes. Who didn’t know what she said? Yet if she had kept quiet, they would all have stayed for ever.

The same puzzle appears in other clothes: children with mud on their foreheads, diners with sauce on their faces. The mathematician J. E. Littlewood printed a version in 1953 and noted that it was already well known (according to the Stanford Encyclopedia of Philosophy).

This is a puzzle about ideal reasoners and not a forecast about people. Real people come on stage in Chapter 8. In another puzzle, somebody has already predicted what you will choose; see [[what-is-newcombs-paradox#ch1|Newcomb’s Paradox Explained, chapter 1]]. {.take}

## What happens with one, two or three blue-eyed people? {#ch2}

::: strings
toc: Start with one person
:::

With k blue-eyed people, they leave on night k. Each quiet night is a message: one more possible number has been ruled out. {.law}

A hundred people are too many to think about, so start small.

{.bi}
- **One blue-eyed person** looks around and sees no blue eyes at all. The Guru says there are some, so they must be their own. That person leaves on the first night. {#k1}
- **Two.** Each sees one pair and thinks: “If mine aren’t blue, that one is alone and will leave tonight.” The night passes and nobody has left. So mine are blue too. On the second night both go. {#k2}
- **Three.** Each sees two pairs and thinks: “If mine aren’t blue, those two will leave on the second night.” They don’t. On the third night all three go. {#k3}

Each extra person adds one night. An argument like this, where every case knocks over the next, is called **induction**.

Induction gives you the answer but doesn’t show what goes on during the quiet nights. Another view makes it clearer. List every way the island could be. Each is called a **possible world**. Then watch which ones get crossed out.

::: lab ch2-model
model.title: Cross out the impossible worlds
model.how: Each dot is one way the island could be, sorted into columns by the number of blue-eyed people. Gold is the real one. Cyan is the world that a certain blue-eyed person can’t tell from it, in which their own eyes aren’t blue. Let the visitor speak, step through the nights and watch the columns go (✕ means that a whole column is out). Then choose “says nothing” and do it again.
said.label: The visitor:
said.yes: says “someone has blue eyes”
said.no: says nothing
ctl.k: Blue-eyed people
ctl.n: People on the island
btn.next: One night later
btn.again: Start again
cv.aria: A row of eyes at the top, and below it the possible worlds in columns by number of blue-eyed people. Hollow dots have been ruled out, the gold dot is the real world, and the cyan dot is the world one blue-eyed person can’t tell from it
cv.x: number of blue-eyed people
read.night: Nights passed
read.worlds: Worlds still possible
read.low: Fewest blue-eyed possible
read.left: People who have left
nobody: nobody
say.start: The visitor has just spoken, and the column for “none at all” is gone. A blue-eyed person sees {s} other blue-eyed and can’t yet tell gold from cyan.
say.quiet: Nights passed: {d}. Nobody has left. Had there been exactly {d} with blue eyes, they would be gone by now, so there are <em>at least {l}</em>.
say.know: Nights passed: {d}. Nobody has left, and the cyan dot is crossed out as well. Every blue-eyed person sees {s}, yet there are at least {k}. <em>The missing one must be me.</em> They leave tonight.
say.only: The only blue-eyed person sees no blue eyes at all. The visitor says that there are some, so <em>they must be their own</em>. That person leaves tonight.
say.one: Gone on the first night. For this one person the statement was real news.
say.left: On night {k}, <em>all {k} leave together</em>. Those who remain know that their own eyes aren’t blue but not what colour they are, so they stay.
say.hush: Nobody has said anything, and none of the {w} worlds has been crossed out. Let a few nights pass.
say.dull: Nights passed: {d}. Nobody has left, and not one world has been crossed out. Nobody would leave in any of these worlds, so <em>the quiet tells them nothing</em>.
:::

An island of six can be in {=ch2.all} states. When the visitor speaks, only one is crossed out: the one where nobody has blue eyes. Everyone on the island already knew that this one was false. Yet without that first cut, none of the later cuts can happen. Only because “none” is impossible would a single blue-eyed person leave on the first night, and only because nobody leaves can “just one” be crossed out.

So the quiet nights aren’t idle. After the statement, “nobody left” is evidence. Without the statement, nobody would leave whatever the truth, so it proves nothing.

The model assumes that everyone reasons without mistakes, and that this and the rules are themselves common knowledge, in the sense of Chapter 4. Take any of it away and quiet nights become harder to read. {.take}

## What did the Guru tell them that they didn’t know? {#ch3}

::: strings
toc: What the Guru added
:::

That someone has blue eyes was news to nobody. The news is that now everyone knows it, that everyone knows that everyone knows it, and so on all the way up. {.law}

The usual objection goes: “Each of them can see 99 pairs of blue eyes. Why start from ‘suppose there is just one’? They all know that’s impossible.”

Knowing that it is impossible is one thing. Knowing what the others know is another. Take an island with just three blue-eyed people, A, B and C, and stand in A’s shoes. A sees two pairs of blue eyes and doesn’t need a Guru to say that there are some. A’s question is: “Are mine blue too?” The only clue will be what B and C do at night, so A has to imagine what they are thinking.

::: diagram dg-nest keys=dg.nest
cap: Figure 2. Suppositions inside suppositions. A can’t rule out the second row. The B of the second row can’t rule out the third. The C of the third row can’t rule out the last.
aria: Four nested boxes. The real case: A, B and C all have blue eyes. A supposes: perhaps mine aren’t, and only B’s and C’s are. Inside that, B would suppose: perhaps mine aren’t either, only C’s. Inside that, C would suppose: perhaps nobody’s are.
t0: The real case
n0: three
t1: A: perhaps mine aren’t
n1: two
t2: Then B: perhaps not mine
n2: one
t3: Then C: perhaps nobody’s
n3: none
:::

Read the figure from the top. Every row after the first is imagined by somebody in the row above.

{.bi}
- **Row 1 is the truth.** All three have blue eyes. A sees B’s and C’s. {#s1}
- **Row 2 is what A can’t rule out:** “Perhaps mine aren’t blue.” On that island B would see only one blue pair, C’s. {#s2}
- **Row 3 is what B would then be unable to rule out:** “Perhaps mine aren’t either.” On that island C would see no blue eyes at all. {#s3}
- **Row 4 is what C would then be unable to rule out:** “Perhaps there are none.” {#s4}

Nobody believes in row 4. A can see that it is false. But to predict B, A has to work out what B would expect of C, and there row 4 matters.

**If the Guru says nothing,** the C of row 3 sees no blue eyes, has no reason to think that there are any, and stays. So when C stays, the B of row 2 learns nothing from it, and stays too. And when B stays, A learns nothing either. The nights go by and all three wait for ever.

**If the Guru speaks,** row 4 is gone. The C of row 3 would now think “then it must be me” and leave on the first night. Nobody leaves, so row 3 is gone. The B and C of row 2 would see that and leave on the second night. Nobody leaves, so row 2 is gone. Only row 1 is left. A knows, and leaves on the third night. B and C have been reasoning in just the same way, so all three go together.

Now we can say exactly what was missing. A knew that there were at least two. A also knew that B knew that there was at least one. But A **couldn’t** be sure that B knew that C knew that there was at least one. The Guru supplies that layer.

With three blue-eyed people the third layer is missing. With a hundred it is the hundredth. The first 99 were there all along, which is why her remark sounds so empty.

What if the news reaches them some other way? The island below has five people, and every one of them really does hear the same sentence.

::: lab ch3-model
model.title: One sentence, told in different ways
model.how: Choose how it is told, then change the number of blue-eyed people. A line running down means still on the island, and a circle marks the night of leaving. In “A may be dozing” it is said aloud and A does hear it, but the other four aren’t sure of that.
mode.label: How it is told:
mode.silent: not at all
mode.private: to each in private
mode.doubt: aloud, but A may be dozing
mode.aloud: aloud
ctl.k: Blue-eyed people
cv.aria: Five people, each with a line running down through the nights. A circle marks the night a person leaves, and a dashed line means that they never do
night: Night {v}
never: never
endless: no limit
read.first: First to leave
read.last: Last to leave
read.depth: Layers of “everyone knows”
say.silent: Nobody says anything. The number of layers is {d}, exactly one short, so <em>nobody ever leaves</em>.
say.silent1: Nobody says anything. The one blue-eyed person sees no blue eyes and doesn’t know that there are any, so <em>nobody ever leaves</em>.
say.private: All five have heard it, but none knows whether the others have. The number of layers is still {d}, as if nothing had been said, and <em>nobody ever leaves</em>.
say.private1: With only one blue-eyed person, private telling is enough. For that person it is news, and they leave on the first night.
say.doubt: A goes first, because A knows that the others heard. The other blue-eyed people can’t be sure about A, who might have stayed only for not having heard. They <em>wait one night longer</em>, until A’s leaving settles it.
say.doubt1: The only blue-eyed person is A, who did hear it and leaves on the first night. The others’ doubts don’t matter.
say.aloud: Everyone heard it and saw everyone else hear it, so there is no limit to the layers. On night {k} <em>the blue-eyed people leave together</em>.
say.aloud1: With only one blue-eyed person, aloud and in private come to the same: they leave on the first night.
:::

Tell each person in private and not a word is lost, yet the result is the same as saying nothing. The computer scientists Joseph Halpern and Yoram Moses made the point in 1990 with the muddy children. If the father had taken each child aside and told them privately, without the other children noticing, “this information would have been of no help at all”.

And a more specific statement shortens the wait a great deal. Suppose the Guru had told the island “at least 99 of you have blue eyes”. That too is something everyone already knew, and they would have left on night {=ch3.short}.

So it is wrong to say that she told them nothing new. What is new isn’t about eyes. It is about who knows that who knows.

The lab counts the layers at the moment when the news is told. With two or more blue-eyed people, “A may be dozing” has no more of them than silence does. Yet all the blue-eyed people leave, because the others learn the rest by watching A. So the count alone doesn’t decide who leaves. That setting also assumes that the other four’s doubt is itself out in the open, and that A is aware of it. A different kind of doubt gives a different result. {.take}

## What is the difference between common and mutual knowledge? {#ch4}

::: strings
toc: Common vs mutual knowledge
:::

Mutual knowledge needs only that everyone knows. Common knowledge needs every layer of “everyone knows that everyone knows…”, with none missing. {.law}

Every student arrives knowing that the teacher will be late today, and each thinks they are the only one who knows. That is **mutual knowledge**. Then somebody says out loud: “Late again!” The fact hasn’t changed, but now it is **common knowledge**. (The example is from the Stanford Encyclopedia of Philosophy.)

::: diagram dg-ladder keys=dg.ladder
cap: Figure 3. The ladder of knowing. Each rung asks for more than the one below. Common knowledge isn’t the top rung, because there is no top rung. It means that every rung is there.
aria: A ladder pointing up with five steps. From the bottom: someone knows; everyone knows, called mutual knowledge; everyone knows that everyone knows; one layer more; and in a dashed box at the top, every layer holds, which is common knowledge.
a: Someone knows
a2: At least one person
b: Everyone knows
b2: This is mutual knowledge
c: Everyone knows that everyone knows
c2: The second layer
d: Everyone knows that, too
d2: The third, and there are more above
e: Every layer holds, without end
e2: Only this is common knowledge
:::

Back on the island, we can count how far the ladder reached before the Guru spoke.

::: diagram dg-deep keys=dg.deep
cap: Figure 4. How many layers of “everyone knows” can be put on “someone has blue eyes”, before and after it is said. With k blue-eyed people there are k − 1 beforehand. The first three rows were counted world by world, and the row for 100 uses the same rule.
aria: A table. For 1, 2, 3 and 100 blue-eyed people the layers before the statement are 0, 1, 2 and 99. Afterwards they are infinite in every row.
x1: Blue-eyed
x2: Before
x3: After
:::

Why exactly k − 1? Draw every world as a dot, and join two dots if there is somebody who can’t tell them apart. The real world has k pairs of blue eyes. One step along a line changes at most one pair, so it takes k steps to reach the world with none. The number of steps that still fall short is the number of layers you can stack. A public statement removes that far-off world altogether. However many steps you take you never reach it, so every layer holds.

The picture also gives a definition that doesn’t need counting to infinity. **Start from the real world and follow anybody’s “can’t tell apart” lines as far as you like. If the fact is true everywhere you can get to, it is common knowledge.** Robert Aumann’s paper of 1976 used a definition of this kind and showed that it is equivalent to the endless stack.

The idea has more than one source. David Lewis gave the first full philosophical analysis in *Convention* (1969). He used it to explain how conventions such as which side to drive on, or what words mean, hold themselves up: I do my part because I expect you to do yours, and you expect me to expect it. Morris Friedell’s mathematical treatment came earlier, in a report of 1967 published in 1969. Lewis later called the term “unfortunate”, because nothing guarantees that it is knowledge, or even true. (This paragraph follows the Stanford Encyclopedia. I haven’t read *Convention* itself.)

How can a finite head hold endless layers? Lewis gave a brisk answer in a paper of 1975. The knowledge “may be merely potential: knowledge that would be available if one bothered to think hard enough”. You don’t have to think your way to layer seventeen. It is enough that no layer would turn out to be false if you did. {.take}

## Is a confirmation email enough? {#ch5}

::: strings
toc: Is a confirmation enough?
:::

As long as messages can get lost, no number of confirmations produces common knowledge. Each delivery adds at most one layer, and endlessly many are missing. {.law}

Ann and Bo have a plan. If the mountain path is open, they’ll both walk up to the hut. If not, they’ll stay at home. Ann can see the gate from her window and Bo can’t. When it opens, Ann texts Bo. Their phones confirm every message automatically, and confirm the confirmations, until one gets lost.

::: diagram dg-mail keys=dg.mail
cap: Figure 5. Each message that arrives makes the chain of knowing one link longer. Whoever sent the last one never learns whether it arrived.
aria: Ann on the left, Bo on the right. The first message goes from Ann to Bo: Bo knows that the path is open. The second goes back: Ann knows that Bo knows. The third goes to Bo: Bo knows that Ann knows that he knows. The fourth is lost on the way.
a: Ann
b: Bo
m1: It’s open
m2: Got it
m3: Got your “got it”
k1: Bo knows
k2: Ann knows that Bo knows
k3: Bo knows Ann knows he knows
q: Did this one arrive?
:::

::: lab ch5-model
model.title: Confirm, confirm, until one gets lost
model.how: Each press of “Send again” runs a new exchange until a message is lost (red). See how many layers you can get. Then lower the cost of going alone (going together is worth 1, and the path is open on half of all days) and find out when two careful reasoners will set off at all.
ctl.p: Chance of losing each one
ctl.c: Cost of going alone
btn.send: Send again
cv.aria: Text messages passing between Ann and Bo, numbered from one. Gold arrows arrive, and the dashed red one is lost
cv.a: Ann
cv.b: Bo
read.now: Arrived this time
read.levels: Layers of “everyone knows”
read.mean: Arrive on average
read.ten: Chance that ten arrive
say.zero: The very first one was lost. Bo knows nothing, and Ann doesn’t know that.
say.onea: One arrived. Both know that the path is open, but Ann doesn’t know that Bo knows.
say.a: Arrived: {n}. Bo got the last one and his confirmation was lost, so <em>Ann doesn’t know whether number {n} arrived</em>.
say.b: Arrived: {n}. Ann got the last one and her confirmation was lost, so <em>Bo doesn’t know whether number {n} arrived</em>.
say.stay: With this loss and this cost, careful reckoning says that <em>both stay at home, however many messages arrive</em>.
say.tie: This is exactly the edge: for Ann, once she has written, going and staying come to the same. If the cost were any higher, nobody would set off.
say.go: With this loss and this cost, going makes sense: Ann sets off once she has written, Bo once he has heard. There is still a {v} chance that Ann walks up alone.
:::

If each message has a 10% chance of being lost, {=ch5.mean} arrive on average, and ten in a row arrive {=ch5.ten}% of the time. The stack can get high, but it is always finite.

Now the odd part. Suppose that the path is open on half of all days, and that going alone costs 1.5 times what a day together is worth. Then two perfectly rational people will never set off, however many confirmations they receive. It works like dominoes:

{.bi}
- Bo has received nothing. The path is probably closed, so he stays. {#d1}
- Ann has sent one message and heard nothing back. Either her message was lost or Bo’s confirmation was, and the first is slightly more likely ({=ch5.lost}%). In that case Bo is staying, so she doesn’t dare to go. {#d2}
- Bo has received one and nothing after it. By the same sum Ann is probably in the row above, so he stays too. {#d3}
- And so on. Seventeen messages make no difference. {#d4}

This is Ariel Rubinstein’s “electronic mail game” of 1989, rebuilt here from the account in the Stanford Encyclopedia with numbers of my own. If the cost is below {=ch5.edge} times the gain, the dominoes don’t fall. Nor need they fall if the path is open nearly every day, because then Bo might set off without hearing a thing. And the argument needs both of them to calculate perfectly, and to count on it that the other does too.

Computers have the same trouble, where it is called the [[how-machines-agree#ch1|Two Generals problem]]. Another essay shows why the last message can always be left out. Halpern and Moses joined the two ideas. To guarantee that both sides act at the same moment you need common knowledge, and sending messages that may get lost can’t create it.

Yet you and a friend can arrange to meet with two texts. Isn’t that a contradiction? Real people don’t reckon seventeen layers deep and don’t expect each other to. And what can’t be *guaranteed* can still be *very likely*. Real systems settle for that as well: they resend when no answer comes, or agree that no news means go ahead as planned.

Both people in this model take each other to be perfect calculators. Chapter 8 looks at what happens when they aren’t. {.take}

## Why does saying it in public work differently? {#ch6}

::: strings
toc: Public and private
:::

When what you do depends on what others do, having the message isn’t enough. You also need to know that they have it. Saying it once in public does both. {.law}

You and a colleague ride the same bus home. It’s packed, with you by the front door and your colleague by the back. Somebody you both know shouts from the pavement: “Hey, you two! Come for a drink!” You’d like to, but only if your colleague gets off too. You saw them look up, but you aren’t sure they saw that you heard it as well. The doors are about to close. Do you get off?

If your eyes had met, there would be no problem. You see them seeing you seeing them. One glance is worth an endless string of texts. The example comes from the economist Michael Chwe, in a paper of 1998 called “Culture, Circles, and Commercials”. Situations like it are **coordination problems**: each person is willing as long as the others are. ([[game-theory|The lesson on game theory]] shows how to write one as a table. [[why-strangers-cooperate#ch1|Why strangers cooperate]] deals with a harder kind, in which you’d gain by cheating when the others cooperate.)

The psychologist Kyle Thomas and his colleagues tested this in experiments published in 2014. People online played a butcher and a baker. Working alone paid a safe amount. Selling hot dogs together paid a little more, but if the other person didn’t join in you got nothing. They were all told the same price. Only the way they learned it was different.

::: diagram dg-horn keys=dg.horn
cap: Figure 6. Share of people who chose to work together, with bars to scale. The figures 15, 50 and 85 are round numbers that Thomas, the first author, gave to the *Harvard Gazette*, so read “about” before each.
aria: Three bars. People who knew only that they themselves knew: about 15 percent. People who also knew that the other knew, up to some layer: about 50 percent. People who heard it over a loudspeaker: about 85 percent.
a: I know, but does the other person?
b: I know that they know, to a layer or two
c: It came over the loudspeaker
:::

Going from one such layer to two hardly changed anything. Switching to the loudspeaker changed a great deal. People don’t seem to count layers. They seem to treat “in public” as a different kind of thing.

It may also be why seating matters. Chwe suggests, as a speculation, that this is one reason why people sit in a circle facing inwards.

::: diagram dg-seat keys=dg.seat
cap: Figure 7. The same twelve people hear the same words. The small dark dot shows which way each is facing (a sketch).
aria: On the left twelve people sit in three rows facing forward and see only the front. On the right twelve people sit in a circle facing inwards, where everyone can see everyone.
a: In rows
a2: You see the front
a3: but not the faces
b: In a circle
b2: You see everyone
b3: and they see you
:::

In rows, everyone can hear. In a circle, everyone can also see that the others have heard.

Advertising is another. In January 1984 Apple showed its commercial for the new Macintosh during the Super Bowl, the most popular regular broadcast of the American year. The Macintosh didn’t work with other computers, so it was worth more the more people bought it, and anyone tempted had to wonder whether others would buy it too. As Chwe puts it, Apple “did not simply inform each viewer about the Macintosh; Apple told each viewer that many other viewers also know about the Macintosh”.

He looked at American television advertising for 119 brands in 1988 and 1989. Goods that are better when others use them too, such as computers or beer for guests, were advertised to audiences 28% larger on average, and at nearly twice the price per thousand households. He also says plainly that the brands were neither a random nor a representative sample, and that the analysis is only meant to be suggestive.

Public isn’t always better than private. Chapter 11 looks at when to lower your voice. {.take}

## Can two rational people agree to disagree? {#ch7}

::: strings
toc: Agreeing to disagree
:::

If they started from the same place, trust each other’s reasoning, and their opinions are common knowledge, then the opinions must be equal. Saying what you think is already a way of sharing evidence. {.law}

Two people differ about whether it will rain tomorrow. One says 30%, the other 50%. They nod: “Let’s agree to disagree.” In 1976 Aumann proved that, under certain conditions, this can’t happen.

There are three conditions. First, they have the **same starting point**: before either received any information, they gave every possibility the same chances. Second, both update by [[bayes-updating|Bayes’ rule]]. Third, their conclusions are common knowledge and not just known to each other. Then the two numbers must be equal, even if they rest on entirely different information.

Aumann’s paper is four pages long. He called the result “mathematically trivial” once you have the right framework, though intuitively “not quite obvious”.

The theorem describes the end point. What happens on the way? Here are twelve lottery tickets, one of which has been drawn. Ann is told only its row, and Bo only its column. They take turns to say how likely they think it is that the ticket wins, and say nothing else.

::: lab ch7-model
model.title: Say the number, not the reason
model.how: ★ marks a winning ticket. The white one was drawn, which neither Ann nor Bo knows. The cyan frame is the row Ann was told, the gold frame is Bo’s column. Press “Next to speak” and see which tickets are publicly ruled out. Start with the first board, where the numbers stay the same while the tickets disappear.
board.label: Tickets:
board.slow: slow to agree
board.cross: stuck at a half
board.made: made up at random
ctl.ticket: Ticket drawn
btn.next: Next to speak
btn.again: Start again
btn.invent: Another board
cv.aria: Lottery tickets in rows and columns. Stars mark winning tickets, a cyan frame marks the row Ann knows and a gold frame the column Bo knows. Struck-out tickets have been publicly ruled out
cv.a: Ann: this row
cv.b: Bo: this column
read.a: Ann now thinks
read.b: Bo now thinks
read.open: Tickets still open to all
read.pool: If they showed their cards
say.start: Nobody has spoken yet. Privately Ann thinks {a} and Bo thinks {b}.
say.ann: Ann says “{p}”.
say.bo: Bo says “{p}”.
say.cut: That number doesn’t fit some tickets, and everyone can cross them out. Ruled out: {n}. Left: {w}.
say.none: The speaker would have said the same with any of the open tickets, so nothing is ruled out.
say.end: From here on neither will change their mind. <em>The two numbers are equal: {p}</em>.
say.same: Telling each other the row and the column would have given the same answer.
say.miss: Yet if they had told each other the row and the column, the answer would have been <em>{q}</em>. They agree, and still haven’t used all that they know.
:::

The first board is a curious one. Ann says 1/3, Bo says 1/4, Ann says 1/3 again and Bo says 1/4 again. To a bystander they sound like two stubborn people repeating themselves. In fact, from Bo’s first answer on, every reply crosses out tickets. The third time Ann speaks, she suddenly says 0.

John Geanakoplos and Heracles Polemarchakis proved the general case in 1982. As long as the possibilities are finite, this back and forth always ends in agreement after a finite number of steps. They also showed that one can build examples in which both repeat the same numbers for as many steps as you like and change only at the very end. (I read the abstract, and the authors’ own look back in 2023.)

Now try “stuck at a half”. Both say 1/2, agree at once, and have no reason ever to change. But if they simply named the row and the column, they would know that the answer is either 0 or 100%. **Agreeing isn’t the same as having found the truth.**

Both boards are built for the purpose, with chances that balance exactly. Geanakoplos and Polemarchakis also showed that such cases are rare. If the chances are uneven in some arbitrary way, then almost always one exchange is enough, and the answer is the one they would have reached by showing their cards.

So why do real people go on disagreeing? The theorem doesn’t say that disagreement is shameful. It hands you a checklist. Perhaps we started from different places. Perhaps I don’t trust your sums. Perhaps we have never really laid our opinions open.

The strongest assumption is the shared starting point. Aumann wrote in the same paper that people who respect each other do in fact disagree heartily, and that this might count as evidence against the assumption, though not conclusive evidence. {.take}

## How many layers can real people think through? {#ch8}

::: strings
toc: How deep people think
:::

The first step comes easily, and the second already loses many of us. But show us something out in the open and we jump straight to “everyone knows that everyone knows”. {.law}

“I know that you know that I know that you were late.” You probably read that twice. So what happens on an island where some people can only reason m steps deep?

::: lab ch8-model
model.title: An island where some stop early
model.how: Twelve people. Those with a violet ring reason without limit, and the rest only the number of steps you set. The ringed ones assume that everyone is like them. First set the steps higher than the number of blue-eyed people and check that Chapter 2 comes back. Then lower them, try several islands and look for red labels.
ctl.k: Blue-eyed people
ctl.m: Steps the rest can manage
ctl.d: People with no limit
btn.draw: Another island
cv.aria: Twelve pairs of eyes. A violet ring marks a person who reasons without limit. Under each is the night that person leaves, or the word stays. Red marks a brown-eyed person who leaves by mistake
cv.night: night {v}
cv.stay: stays
cv.full: reasons without limit
read.right: Blue-eyed who left on time
read.wrong: Left by mistake
read.all: Chance that all blue-eyed go
read.err: Chance of a mistake
say.all: <em>All the blue-eyed people leave on night {k}</em>, as on an island of perfect reasoners.
say.part: Only {r} left on night {k}. Among perfect reasoners that can’t happen, so those who remain have to stop drawing conclusions.
say.wrong: Nobody left on night {k}. The brown-eyed people with rings had seen {k} pairs of blue eyes and concluded: “Then mine are blue too.” On night {m} some leave, <em>and all of them are wrong</em> (number: {w}). Their logic is sound. Their mistake is to think that the others could follow it.
say.none: Nobody leaves on night {k} or later. <em>Not one of them reasons far enough.</em>
say.enough: The rest can manage {k} steps as well, so it makes no difference to the blue-eyed people who wears a ring.
:::

At the default setting there is only a {=ch8.all}% chance that all three blue-eyed people leave. And there is a {=ch8.wrong}% chance that brown-eyed people walk off, quite sure of themselves and wrong. The danger isn’t the weak reasoners. It is the strong reasoner who assumes that everyone else is strong too. (The half-and-half mix and the rule for when to stop are my inventions. The model shows how such a mistake can arise. It can’t show how often real people make it.)

This game has been played in laboratories as the “dirty faces game”. Only the others can see whether your face carries a “dirty” mark. Saying “mine is dirty” pays if you are right and costs four times as much if you are wrong. Ralph Bayer and Mickey Chan reported these results in 2007, from students at the University of Adelaide playing in threes:

::: diagram dg-dirt keys=dg.dirt
cap: Figure 8. How often did players do what a perfect reasoner would, when somebody’s face was dirty? Bars to scale, from 48, 280 and 320 cases. If another player’s mistake ended a game early, the authors counted those who had been right so far as right.
aria: Three bars. Seeing no dirty face, one step of reasoning: 92 percent. Seeing one, two steps: 52 percent. Seeing two, three steps: 55 percent.
a: I see no dirty face (one step)
b: I see one (two steps)
c: I see two (three steps)
:::

The fall comes at the second step. Between the second and the third the authors found no further drop. It seemed to them that people either stop after one step or can go all the way. (The last bar is generous. A later paper by Po-Hsuan Lin counts only what players did in the third round itself, and there the share is clearly lower.)

Nor is it only a matter of logic. With two steps to take, 62% got it right in pairs and only 52% in threes. The reasoning was no longer, but there was one more person to rely on. The authors see this as a sign that some players were thinking: “I can’t count on the others seeing it.”

Then how do people manage to coordinate so well? In August 2026 De Freitas, Huang and Pinker reported two studies in *PNAS*. People were told short stories. Two neighbours are watering the garden together when a car crashes in front of them, or one of them sees it and the other hears of it later. Then they were asked how sure they were of statements such as “he knows that she knows that he knows…”.

The result had two sides. The deeper the layers, the less sure people were, and even when the news was private some wrongly accepted deep layers. But when two people had seen something together, out in the open, participants accepted statements with six layers with a good deal of confidence. The researchers also had a “commentator” claim eighteen layers. In the first study 63.3% agreed when the event had been public, and 23.3% when one of the two had only heard of it in private. In the second it was 89.5%, against 17.5% when each had seen it alone.

The authors think that we have two abilities. One climbs the layers step by step and soon gets tired. The other simply recognises that a thing is “out there” in front of everyone. Daily life runs on the second. In a footnote they confess that, while designing the study, two of them had themselves counted a layer too many, and that the other one caught it.

These studies used invented stories and people recruited online, and the first kept only 60 of them. They show how people judge such cases. They don’t show that anyone holds six layers in their head. For how children reach the first layer, that others may think something they themselves know to be wrong, see [[how-children-read-minds#ch1|Theory of Mind, chapter 1]]. {.take}

## The emperor’s new clothes, and your next meeting {#ch9}

::: strings
toc: The emperor and the meeting
:::

Some situations last, not because nobody knows, but because nobody knows that the others know. One public sentence can then dissolve them. {.law}

Andersen’s emperor walks down the street with nothing on. Everyone sees it and nobody says so, because the swindlers have let it be known that anyone who can’t see the clothes is either stupid or unfit for their job.

::: diagram dg-emp keys=dg.emp
cap: Figure 9. Before and after the child speaks. What people see is the same. What they know about each other has changed.
aria: Upper box, before: everyone sees that the emperor has nothing on, but each thinks they are the only one. An arrow: someone says it aloud. Lower box, after: everyone sees the same as before, but now everyone knows that everyone sees it.
a: Before
a2: Everyone sees that he’s naked
a3: Each thinks: only I can see it
m: someone says it aloud
b: After
b2: Everyone sees the same as before
b3: Everyone knows that everyone sees it
:::

One detail near the end is often forgotten. When the child says “But the Emperor has nothing at all on!”, the crowd doesn’t join in at once. First the words are “whispered from one to another”. Only then do all the people cry out together. The whispers carry the news to every ear. The shout makes it common knowledge.

There is something else in the story, though. People don’t merely fail to know what the others know. They guess **wrong**, and believe that the others really see clothes. Social psychologists call this pluralistic ignorance. [[why-we-go-along#ch6|Chapter 6 of Why We Go Along]] has the experiments, and a model that can suddenly flip. Lacking common knowledge and misreading the others are two different things that often come together.

History has the same shape in it. Before 1789 many people in France were unhappy without knowing how many others felt the same. [[what-caused-the-french-revolution#ch8|Another essay]] uses towns of twelve people to show why even those who take part can’t foresee when such a situation will turn. Petitions and gatherings in the open let people see each other. That isn’t the whole cause of what followed, but it helps to explain why it came so suddenly.

Smaller cases turn up every day:

{.bi}
- **Meetings.** Ten people each think that the plan can’t be finished in time, and say so in twos and threes afterwards. The trouble isn’t that nobody knows. It is that nobody has said it in front of everyone. {#m1}
- **Saying the unsaid.** Two friends each understand how the other feels, and both pretend not to. Once it is said there is no way back, because “I thought you hadn’t noticed” no longer works. {#m2}
- **Shaking hands, signing, raising a glass.** The terms were often settled long before. The ceremony adds nothing to them. It lets each side see that the other side counts it as settled. Halpern and Moses use the handshake as an example in their paper. {#m3}

Common knowledge is a handy explanation and easy to overuse. People may also be silent because they are afraid, or because they really have no opinion. Saying something in public changes what people know. It doesn’t change what speaking costs them. {.take}

## What is still unclear, as of December 2026? {#ch10}

::: strings
toc: What is still unclear
:::

The definition and the theorems are settled. The argument is about whether creatures like us ever have common knowledge, and how we manage if we don’t. {.law}

### Settled {#h.est .sub3}

- **The answer to the puzzle, and what the statement does.** This is mathematics, and every step can be checked. The code behind this page lists every possible world of the small islands. {#e1}
- **If messages can be lost, confirmations don’t give common knowledge.** Halpern and Moses proved it. {#e2}
- **People respond strongly to “in public”.** Several sets of experiments point the same way, though most come from one circle of researchers and used participants found online. {#e3}

### Still argued {#h.arg .sub3}

- **Can real people have common knowledge at all?** Harvey Lederman argued in 2018 that they can’t. We both look at a mast three metres high. It looks like three metres to me, but for all I know it looks a centimetre less to you. And then, for all you know, it looks another centimetre less to me… The small errors add up layer by layer, until not even “it’s taller than one metre” can be stacked without end. Immerman, Greco and others have replied. In 2026 Fiat pointed out that the errors may shrink from layer to layer, so that their sum stays finite. {#a1}
- **Do we need it in order to coordinate?** Lederman thinks that a few messages are enough, as long as we don’t assume that it is common knowledge that everyone is perfectly rational. On that view common knowledge is a convenience of the models and not a necessity of life. Others think that giving it up would throw away useful explanations. {#a2}
- **Is “nearly common” knowledge good enough?** One version replaces “know” with “be at least 90% sure”. Another relaxes “at the same moment”. Which comes closest to real people isn’t settled. {#a3}

(These points follow the Stanford Encyclopedia’s account. I haven’t read the original papers.)

### Only just begun {#h.new .sub3}

- **Can language models tell the difference?** Two teams have tested the models of their day. Agashe and colleagues (first posted in 2023, published in 2025) found that models coordinated well when it was mostly a matter of reading the surroundings, and less well when they had to consider what a partner believed. Rocca and colleagues (a preprint of July 2026) asked pairs of models to arrive at the same answer independently, with different amounts of shared information. Only the most advanced managed it throughout, and the failures came mainly from losing track of who knew what, such as taking private knowledge for shared. These are results about particular models at a particular time. (I read the abstracts only. This page was itself written by a language model, so please take that into account.) {#w1}
- **“In public” on a screen.** A post has a million views, and each viewer was alone with it. The view count gives back some of “the others saw it too”. How much, I found no reliable answer to. {#w2}

The news in this list will go out of date. The argument about the mast may not. It asks what we really mean when we say “we all saw it”. {.take}

## When should you say it in public, and when not? {#ch11}

::: strings
toc: When to say it in public
:::

Ask first whether people need to act on what the others know. If so, say it in public and let everyone see that the others heard. If not, a private word is often better. {.law}

::: diagram dg-pick keys=dg.pick
cap: Figure 10. A rough guide. It helps you think and doesn’t decide for you.
aria: A decision chart from top to bottom. Do people need to act together? If no, tell those who need it. If yes, ask whether saying it aloud would hurt someone. If yes, talk in private first. If no, say it to everyone.
q: Must people act together?
yes: yes
no: no
a: Tell those who need it
a2: No meeting required
r: Would saying it
r2: aloud hurt someone?
b: In private first
b2: Leave a way back
c: To everyone
c2: Check they heard
:::

{.qs}
- **Do people have to move together?** For a new meeting place, a change of traffic direction or a new rule, they do. Ten separate emails then do less than saying it once where everyone can see everyone. {#q1}
- **Can each person see that the others heard?** The Cc line, a show of hands, repeating it back and sitting in a circle all serve this. It is exactly the difference between Cc and Bcc: the person in Bcc knows, but the others don’t know that they do. {#q2}
- **Can messages get lost?** Then don’t chase confirmations of confirmations. Agree on a default: “If you hear nothing by eight, we go ahead as planned.” {#q3}
- **Is there a way back once it’s said?** Public words can’t be withdrawn. If you’ve found someone’s mistake or guessed their secret, tell them privately first, and they still have room to move. {#q4}
- **Am I assuming that everyone can work it out?** In Chapter 8 those who walked off by mistake had all overrated the others. When it matters, state the conclusion and not only the clues. {#q5}

The next time someone in a meeting says “But don’t we all know that?”, you can answer: “We did. Now we all know that we all know it.”

Think back to the Guru. She didn’t reveal a single new fact about anyone’s eyes, and every pair looked the same after she spoke as before. What she changed lies between people: who knows that who knows. Many deadlocks aren’t short of information. They are short of one person willing to say it in front of everybody. {#p.sum .sum}

Speaking in public has consequences, and sometimes they fall on the speaker. This page explains why it has power. It doesn’t say that it is always worth it. {.take}

::: footer
**Original papers.** R. J. Aumann, <a href="https://people.hec.edu/lovo/wp-content/uploads/sites/28/2019/03/Agreing-to-disagree.pdf" rel="noopener">“Agreeing to Disagree”</a>, *Annals of Statistics*, 1976. J. Y. Halpern and Y. Moses, <a href="https://arxiv.org/abs/cs/0006009" rel="noopener">“Knowledge and Common Knowledge in a Distributed Environment”</a>, *Journal of the ACM*, 1990. M. S.-Y. Chwe, <a href="https://chwe.net/michael/c.pdf" rel="noopener">“Culture, Circles, and Commercials”</a>, *Rationality and Society*, 1998. D. Lewis, <a href="https://andrewmbailey.com/dkl/Languages_Language.pdf" rel="noopener">“Languages and Language”</a>, 1975. J. Geanakoplos and H. Polemarchakis, <a href="https://ideas.repec.org/p/cwl/cwldpp/639.html" rel="noopener">“We Can’t Disagree Forever”</a>, 1982 (abstract only); the same authors, <a href="https://campuspress.yale.edu/johngeanakoplos/files/2023/12/Rational-Dialogues_RECO_744_0559.pdf" rel="noopener">“Rational Dialogues”</a>, 2023.

**Survey.** Stanford Encyclopedia of Philosophy, <a href="https://plato.stanford.edu/entries/common-knowledge/" rel="noopener">“Common Knowledge”</a>. Littlewood 1953, Friedell 1967 and 1969, Lewis’s *Convention* 1969, Rubinstein 1989, Lederman 2018, Immerman, Greco and Fiat 2026 are cited through it.

**The puzzle.** R. Munroe, <a href="https://xkcd.com/blue_eyes.html" rel="noopener">“Blue Eyes”</a> and its <a href="https://xkcd.com/solution.html" rel="noopener">solution</a>, xkcd. Andersen’s “The Emperor’s New Clothes” is quoted from the <a href="https://www.gutenberg.org/ebooks/1597" rel="noopener">Project Gutenberg edition</a>.

**Experiments.** J. De Freitas, Y. Huang and S. Pinker, <a href="https://doi.org/10.1073/pnas.2536294123" rel="noopener">“Recursive mentalizing and public salience in the perception of common knowledge”</a>, *PNAS*, 2026. K. A. Thomas, P. DeScioli, O. S. Haque and S. Pinker, <a href="https://dash.harvard.edu/handle/1/14330738" rel="noopener">“The Psychology of Coordination and Common Knowledge”</a>, 2014; the round figures are in the <a href="https://news.harvard.edu/gazette/story/2015/03/understanding-common-knowledge/" rel="noopener">*Harvard Gazette*</a>, 2015. R.-C. Bayer and M. Chan, <a href="https://media.adelaide.edu.au/economics/papers/doc/wp2007-01.pdf" rel="noopener">“The Dirty Faces Game Revisited”</a>, University of Adelaide, 2007; counted again by round in P.-H. Lin, <a href="https://arxiv.org/abs/2208.11190" rel="noopener">“Cognitive Hierarchies in Multi-Stage Games of Incomplete Information”</a>, Appendix D.

**Language models** (abstracts only). S. Agashe and others, <a href="https://arxiv.org/abs/2310.03903" rel="noopener">“LLM-Coordination”</a>, 2023, published 2025. R. Rocca and others, <a href="https://arxiv.org/abs/2607.11363" rel="noopener">“Beyond Sally-Anne”</a>, preprint, 2026.

**Models.** Chapters 2 and 3: every possible world is listed, and crossed out night by night. Chapter 5: moves that lose on average are removed again and again until nothing changes. Chapter 7: after each statement, tickets that don’t fit are removed. Chapter 8: fixed random seeds. Tests recompute the results with separate code. The full list is in BRIEF.md in the page’s source folder.

Written by Claude Code (claude-opus-5-6), checked against the sources above while writing. No human expert has reviewed it.
:::
