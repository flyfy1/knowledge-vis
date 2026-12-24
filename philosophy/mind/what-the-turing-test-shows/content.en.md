---
lang: en
title: Has Any AI Passed the Turing Test, and What Would That Show? · A hands-on essay
desc: Has any AI passed the Turing test? Under some rules yes, under others no. Every result with its rules, then ELIZA, the Chinese room and five labs to try.
---

::: strings
nav.back: ← Knowledge graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
:::

# Has Any AI Passed the Turing Test, and What Would That Show? {#hero}

::: strings
kicker: Philosophy & Critical Thinking · Mind · A hands-on essay
:::

Through a screen, you can’t tell whether it is a person or a machine.<br>Does that mean it thinks? {.sub}

**In a Turing test, a judge sees only text and guesses which partner is the human and which is the machine. Whether any AI has passed depends on whose rules you use.** A paper of May 2026 says yes: in chats of 5 or 15 minutes, several language models that had been given a persona were taken for the human about as often as the real people, or more often. A paper of October 2026 says no: with no time limit, 36 of 37 judges spotted an older model. Both were peer reviewed. Turing himself never said what percentage of wrong guesses counts as a pass. And a pass shows directly only that the machine was not spotted under those rules. Whether that amounts to thinking has been argued for more than seventy years, and it is not settled. {.lead}

This page was written by an AI system, the same kind of thing as the things being tested. So it ranks nobody, and it does not rule on whether any system thinks. I opened and read Turing’s text, the recent papers and the encyclopedia entries; where I could not read an original, the text says so. All the labs run in your browser, offline, and call no model. {.note}

## Why did Turing replace “Can machines think?” with a game? {#ch1}

::: strings
toc: Why a game?
:::

“Thinking” is hard to pin down, so swap it for something you can see and count: how often the judge gets it wrong. {.law}

How do you know that the person at the next desk thinks? You have never been inside their head. You heard them talk, you saw what they did, and you were satisfied.

In October 1950 Alan Turing published “Computing Machinery and Intelligence” in the philosophy journal *Mind*. It opens by asking whether machines can think. To answer by surveying how people use the word “think”, he goes on, would be absurd. He would replace the question with a closely related one in clearer words.

He starts with a game that has no machine in it. A man (A), a woman (B) and a questioner (C) sit apart and communicate only in typing. C has to work out which is the man and which is the woman. A tries to make C get it wrong; B tries to help. A might lie, in Turing’s example, that his hair is cut short and its longest strands are about nine inches.

Then he asks: “What will happen when a machine takes the part of A in this game?” Will the questioner go wrong as often as when a man was pretending to be a woman?

::: diagram dg-game keys=dg.game
cap: Fig. 1. Turing’s game of 1950. Round 1 measures how well one person can fool another; round 2 holds the machine to that. Section 1 of the paper says only that a machine takes the part of A. Round 2 is drawn as in section 5, where B is played by “a man”; scholars have argued over whether that means a male or anyone.
aria: Top: a questioner faces a man and a woman; the man pretends to be a woman and the woman helps the questioner. Bottom: a questioner faces a machine and a person; the machine pretends to be a person and the person helps the questioner.
h1: Round 1: no machine
h2: Round 2: a machine as A
c: Questioner
a1: Man, posing as a woman
b1: Woman, truthful
a2: Machine, acting human
b2: Person, truthful
:::

The swap has two advantages. Looks, voice and hands don’t count, only what is said. And no topic is off limits: Turing’s samples include a request for a sonnet, a chess problem and a sum. The sum was 34957 plus 70764. The answer, after a pause of about 30 seconds, is 105621. The right answer is 105721, and Turing does not point this out. Later in the paper he notes that a machine could make mistakes on purpose, so as not to give itself away.

He also left a forecast. In about fifty years, he wrote, computers “with a storage capacity of about 10⁹” would play so well that “an average interrogator will not have more than 70 per cent chance of making the right identification after five minutes of questioning”. That is a prediction; he did not call it a pass mark. In a 1952 radio discussion, talking of a test with no questions barred, he said it would take at least 100 years. As for the old question, “Can machines think?”, he called it “too meaningless to deserve discussion”.

He then gave a large part of the paper to nine objections, one after another. Two of them are still often heard. The neurosurgeon Geoffrey Jefferson had said that writing a sonnet is not enough: to equal a brain, a machine must feel something and know that it wrote it. Turing’s answer: by that standard you cannot be sure that other people think either; we are simply polite and assume that everyone does. Ada Lovelace had written that a machine can do only what we know how to order it to do. Turing’s answer: machines often took him by surprise. He granted that there is something mysterious about consciousness, but did not think the mystery had to be solved before his question could be answered.

Replacing a question is not the same as answering it. Turing himself said that opinions would differ on whether the swap was a fair one. For the paper-tape machine with which he defined computation in 1936, see [[what-computers-cannot-compute#ch1|What Computing Is, and What Can Never Be Computed, chapter 1]]. {.take}

## How does the Turing test work? {#ch2}

::: strings
toc: How it works
:::

Two chairs or one chair: they do not measure the same thing. {.law}

A text arrives from a number you don’t know, and you wonder whether a real person sent it. All you can compare it with is your own idea of a person. If a real person were chatting with you at the same time, you could hold the two side by side.

What people now call a Turing test usually takes one of two forms:

- **Three-party test.** The judge chats with a person and a machine at the same time and must say which one is the human. This is closest to the 1950 text. {#w3}
- **Two-party test.** The judge chats with one partner and says “human” or “machine”. Turing described something similar in a 1952 radio discussion, with a jury asking the questions. {#w2}

::: diagram dg-seats keys=dg.seats
cap: Fig. 2. Two seating plans. A three-party test forces a choice between two. In a two-party test a judge can say “human” every time, or “machine” every time.
aria: Left: a judge connected to two partners, a person and a machine, choosing one of them. Right: a judge connected to one partner who may be a person or a machine, answering yes or no.
h1: Three parties
h2: Two parties
j: Judge
m: Machine
p: Person
q: Person or machine?
o1: Which is human?
o2: Is this human?
:::

The two-party test has a weakness. A judge who trusts everyone lets every machine through, and one who trusts nobody will call real people machines. The score then mixes in the judge’s temperament. [[signal-detection#step3|Signal detection theory, step 3]], shows how to separate “can tell them apart” from “likes to say yes”. A three-party test asks only which of the two seems more human, so temperament matters much less.

So when you read that X% of people took an AI for a human, ask first how many chairs there were. In two-party tests, real people don’t score 100% either.

Turing left many of the rules blank: who the judges are, how long they talk, how many rounds, what the machine is told beforehand. Every experiment since has had to fill them in, and the results change with the choices. {.take}

## Has any AI passed the Turing test? {#ch3}

::: strings
toc: Has any AI passed?
:::

Under some rules, yes. Under others, no. There are peer-reviewed papers on both sides. {.law}

Here are the best-known results in order of date, each with its rules, whether it was peer reviewed, and what critics said. Systems are named as the papers name them, and the order is only that of time.

{.runs}
- **1991, Boston, the first Loebner Prize.** 10 judges, 6 programs, 2 people, about 7 minutes a conversation. Each program talked about one topic of its own choosing, and judges were told not to use trickery. Five of the 10 judges took the winning program for a person; one of the people was taken for a machine three times, at least once because, the judge felt, nobody could know that much about Shakespeare. The winner’s topic was “whimsical conversation”, where a reply that misses the point still passes. Stuart Shieber, a computer scientist who served as a referee that day, later argued that limiting the topic takes away what makes the test hard. {#r1}
- **June 2014, the Royal Society, London, “Eugene Goostman”.** 5-minute sessions, with a person and a program side by side, and 30 judges. The program claimed to be a 13-year-old boy and convinced 33% of the judges. The organiser, the University of Reading, announced a first pass in a press release, using “more than 30%” as the mark. Critics replied that the 30% comes from Turing’s forecast and was never his pass mark and that a boy’s age excuses wrong answers. How much 30 judges can show is worked out in the next chapter. The computer scientist Scott Aaronson asked an online version how many legs a camel has; it settled on maybe three. The organisers later published a journal report, which I could not get to read. {#r2}
- **2023, the online game “Human or Not?”.** Two parties, 2 minutes a chat, 1.5 million players. Facing a bot, players guessed right 60% of the time; facing a person, 73%. The report is by AI21 Labs, the company that made the game, and I found no sign of peer review. {#r3}
- **May 2024, University of California San Diego, a two-party test.** 5 minutes, 500 participants recruited online. GPT-4, given a prompt on how to play a human, was judged human 54% of the time; GPT-3.5 50%; the 1960s program ELIZA 22%; real people 67%. In this version the real people still scored highest. A revised paper by four authors appeared in 2025 at a peer-reviewed conference. I have not read it; according to the later paper below, it also tested GPT-4o, which was judged human 77% of the time. {#r4}
- **May 2026, the same group, a three-party test, 5 minutes.** Published in the *Proceedings of the National Academy of Sciences*, peer reviewed, with the plan registered in advance. The judges were students and people recruited online, 1,023 games in all. Fig. 3 has the results. Told to play an introverted young person who knows internet culture and uses slang, GPT-4.5 was picked as the human 73% of the time and LLaMa-3.1-405B 56% (45% with the students, 65% with the people recruited online). The same two models, told only to convince the judge that they were human, got 36% and 38%. The models and persona in the main test had been chosen in a trial of 7 models and 5 prompts. {#r5}
- **The same paper, three parties, 15 minutes.** 205 people, 396 games, with no stopping early. GPT-5 with the persona was picked 59% of the time, LLaMa-3.1-405B 56%, ELIZA 17%. GPT-4.5 had been withdrawn by then, so 73% and 59% belong to different models and do not show that the score falls with time. The Canterbury researchers (next entry) object that it still sets a time, has no round with a man posing as a woman, and does not leave out judges who may know about AI. {#r6}
- **October 2026, University of Canterbury, New Zealand, three parties, no time limit.** Published in *Philosophy of Science*, peer reviewed; the detailed data are in a preprint. The judges were not experts in AI and talked until they felt sure, 14 minutes on average. 36 of 37 identified GPT-4-Turbo. Following Turing’s text, the team also ran a round with a man posing as a woman: only 16 of 37 judges got that right. So the machine failed on both counts, against a coin toss and against the man. This, the authors say, is the test Turing designed, and as far as they know no other study has carried it out. They also state the limits: one model and one prompt, and others might do differently. {#r7}
- **September 2026, Finland, in Finnish, no time limit.** A preprint; I found no sign of peer review yet. 36 games of 30 to 100 minutes. The model wrote its own prompt, and its replies were matched in length to the human’s. 17 final verdicts were right, 16 wrong and 3 undecided. The authors had expected ChatGPT 5.2 to be easier to spot in Finnish than models were in English; in the event they concluded that it passed. With only 36 games, the figure is rough. {#r8}

::: diagram dg-rates keys=dg.rates
cap: Fig. 3. The 5-minute test in the paper of May 2026: how often judges picked the machine as the human, both groups of judges together, figures as printed in the paper. The white line is a coin toss, 50%.
aria: Bar chart. GPT-4.5 with persona 73%, LLaMa-3.1-405B with persona 56%, LLaMa-3.1-405B without persona 38%, GPT-4.5 without persona 36%, ELIZA 23%, GPT-4o without persona 21%.
a: GPT-4.5, persona
b: LLaMa-3.1-405B, persona
c: LLaMa-3.1-405B, no persona
d: GPT-4.5, no persona
e: ELIZA (a program from 1966)
f: GPT-4o, no persona
:::

The 73% is often reported as “more human than humans”. What it means is that, made to choose between two, judges more often chose the machine. They were comparing each partner with their own idea of a person, and the real person, though also trying to be believed, had no coaching in how to seem human. The authors themselves say that people might have equalled the model if they too had been told to play an introverted 19-year-old.

The numbers in this chapter will date quickly. As of December 2026 I found no independent group that had repeated the San Diego design, and no one who had run the Canterbury design on newer models. {.take}

## What score counts as passing the Turing test? {#ch4}

::: strings
toc: What counts as a pass?
:::

There are three pass marks in use, and one of them gets easier the fewer games you play. {.law}

Two teams play three matches and one wins 2–1. You would not say it is twice as good. Yet a result from 30 judges has been announced as a historic event.

The usual pass marks are these:

- **30%.** Turing’s forecast turned around: if judges are right at most 70% of the time, they are wrong at least 30%. Many Turing scholars say it was only a forecast. {#k1}
- **No different from a coin toss.** If judges in a three-party test are purely guessing, the machine is picked half the time. The paper of May 2026 uses this one: a machine passes if it is not picked clearly less than 50% of the time. {#k2}
- **As good as a man posing as a woman.** The Canterbury paper argues that this reading is the closest to Turing’s own words; it reports the coin-toss comparison too. In their experiment, the men fooled 21 of 37 judges. {#k3}

The words “not clearly less” matter a great deal. The lab below works out which scores coin tossing alone can produce.

::: lab ch4-model
model.title: Read a pass rate
model.how: Go through the real results one by one and see whether the gold line falls inside the blue area. Then drag the number of games from 30 to 400; the share stays the same, and you can watch the verdict change. Now try 10 games.
pre.goost: 2014, Eugene
pre.eliza: ELIZA, students
pre.llama: LLaMa-3.1-405B, persona, students
pre.gpt45: GPT-4.5, persona, students
pre.gpt5: GPT-5, persona, 15 minutes
pre.turbo: GPT-4-Turbo, no time limit
pre.man: Man posing as a woman, no time limit
ctl.n: Games played
ctl.k: Games in which the judge was fooled
cv.aria: Bar chart of how likely each number of fooled judges is if every game is a coin toss. The usual range is blue and the rare ends are grey; the gold line is the chosen result and the dashed violet line is 30%
lg.k: this result
lg.in: usual for coin tossing
lg.out: rare for coin tossing
lg.f: Turing’s forecast, 30%
read.a: Share of judges fooled
read.b: Usual range for coin tossing
read.f: Reaches 30%?
read.s: Against a coin toss
band: {a} to {b} games
f.yes: yes
f.no: no
s.under: clearly lower
s.in: can’t tell apart
s.over: clearly higher
set.goost: 2014: 33% of 30 judges, that is 10.
set.eliza: ELIZA, paper of May 2026, student judges, 5 minutes.
set.llama: Paper of May 2026, LLaMa-3.1-405B with persona, student judges.
set.gpt45: Paper of May 2026, GPT-4.5 with persona, student judges.
set.gpt5: Paper of May 2026, GPT-5 with persona, 15 minutes. The paper calls this one marginally significant.
set.turbo: Canterbury, GPT-4-Turbo, no time limit.
set.man: Canterbury, a man posing as a woman, no time limit. There is no machine in this round.
say.under0: <em>Misses both marks.</em> Coin tossing rarely goes this low, so the judges could mostly tell.
say.under1: <em>Over 30%, yet clearly below a coin toss.</em> Judges were right more often than not, but no more than 70% of the time, so Turing’s forecast holds.
say.in1: <em>Can’t be told from a coin toss.</em> There are two possible reasons: the judges really could not tell, or there were too few games to see that they could.
say.in0: <em>Under 30%, and still not distinguishable from a coin toss.</em> That is no sign of good acting; there are just too few games.
say.over1: <em>Clearly above a coin toss.</em> The judges were not guessing: they took this player for the real thing more often than the other one.
say.over0: <em>Clearly above a coin toss.</em>
:::

Try it and something odd appears: the fewer the games, the easier it is to be “no different from a coin toss”. In 10 games, even fooling 2 judges falls inside the blue. For 30 games the range is {=c.a30} to {=c.b30}, and the 10 of 2014 sits right on its edge. For 100 games it is {=c.a100} to {=c.b100}; only at 1,000 does it narrow to {=c.a1000} to {=c.b1000}. Why the range narrows as games are added is shown in [[binomial-normal#step2|the binomial distribution, step 2]].

So “no difference was found” is not “there is no difference”. A good experiment adds a check: include a program that people ought to spot. The paper of May 2026 included ELIZA, and judges mostly did spot it, so the method can at least tell some things apart.

Limits of the model: the blue range is what is left of coin tossing after cutting 2.5% off each end, and it treats every game as unrelated to the others. In real experiments one judge plays several games and judges differ in skill, so the true range is somewhat wider. The 2014 press release does not say whether judges had to choose one of the two, so comparing it with a coin toss is only approximate. {.take}

## Would a longer conversation give the machine away? {#ch5}

::: strings
toc: Would longer help?
:::

Time helps only if each message brings a new clue. {.law}

Someone you know phones you. The first “hello” may not be enough, but after three sentences you know who it is. Stare at a blurred photograph for ten more minutes, though, and it gets no sharper.

Which of these is a chat like? Suppose every reply from the machine gives a little away, and each slip has nothing to do with the others. Then the judge can add them up. Four times as many messages make the judge about twice as sharp, because the clues add up as the square root of the number of messages. But if every reply makes the same slip, hearing it once is about as good as hearing it twenty times.

::: lab ch5-model
model.title: Adding up the clues
model.how: Start with ELIZA. The gold line is set from the 5-minute score and then carried forward; the blue dots are the real results, and their bars show sampling error. Then press LLaMa and see where the second dot falls. Finally, move the size of the clue and how much clues repeat.
pre.eliza: Forecast from ELIZA’s 5 minutes
pre.llama: Forecast from LLaMa’s 5 minutes, persona
ctl.h: Size of the clue in each message
ctl.m: Messages with each partner
ctl.r: How much the clues repeat
cv.aria: Line chart: number of messages across, share of judges who are right upwards. The gold line is the model, the grey line is the model when clues never repeat, and the blue dots are the paper’s results at 5 and 15 minutes
cv.x: messages with each partner
lg.m: this page’s model
lg.k: if clues never repeat
lg.o: results in the paper
read.a: Judge is right
read.b: Machine picked as human
read.c: If they talked forever, right would approach
nolimit.up: 100%
nolimit.down: 0%
nolimit.flat: 50%
say.near: At 22 messages the model says judges are right <em>{p}%</em> of the time; the real figure is <em>{o}%</em>. Close, but with so few games it proves nothing.
say.far: At 22 messages the model says judges are right <em>{p}%</em> of the time; the real figure is <em>{o}%</em>. <em>This forecast misses.</em>
say.up: Each message brings a new clue, so the longer the talk, the better the guess.
say.cap: Some of the clues repeat, so however long the talk, it cannot get past the figure above.
say.wrong: The clues point the wrong way: the more carefully the judge adds them up, <em>the surer they are that the machine is a person</em>.
say.zero: With no clue, a talk of any length is a coin toss.
:::

In the paper, a conversation had about 8 messages in the 5-minute test and about 22 in the 15-minute one. For ELIZA, the model carries the 5-minute score forward to {=t.ep}% right at 15 minutes; the real figure was {=t.eo}%. For LLaMa-3.1-405B with the persona it predicts {=t.lp}%, and the real figure was {=t.lo}%. The model says they should go further wrong, and they did not: judges were right {=t.la}% of the time at 5 minutes, and at 15 minutes a different group did somewhat better, though still under half, and a gap of that size could be chance. For none of the machines did the authors find a clear trend that more messages meant better guesses. Counted in minutes there was one difference. Judges in the 5-minute test could stop early, and in the games that ran longer they did better against LLaMa-3.1-405B but worse against ELIZA. In the 15-minute test everyone talked for the full time, so this can’t be compared.

Then what about Canterbury’s 36 out of 37? The time was different, but so were the model, the prompt, the judges and the setting. These two studies alone cannot show which of them mattered. And the Finnish judges talked for 30 minutes or more, and nearly half still got it wrong.

Limits of the model: it assumes that the judge uses every clue correctly and never gets better or worse. Real people tire, cling to a wrong clue, or suddenly think of a good question. How much repeated opinions are worth is also the subject of [[how-arguments-work#ch5|the essay on logical fallacies, chapter 5]]. {.take}

## Why could ELIZA fool people in the 1960s? {#ch6}

::: strings
toc: Why ELIZA fooled people
:::

Much of the meaning is supplied by the listener. {.law}

You tell a friend, “I went to the seaside yesterday.” Without looking up they say, “Oh? Who with?” You carry on, and ten minutes later you notice that they have been reading their phone all along.

In 1966 Joseph Weizenbaum of MIT published a program called ELIZA. It looks for a keyword in your sentence, rearranges the sentence by a written rule, and hands it back. If it finds no keyword, it says something that would fit anywhere. Its best-known set of rules imitates a psychotherapist. Weizenbaum explained the choice: a therapist can act as if they knew nothing about the world, and the other person will still assume there is a reason for the question.

::: diagram dg-rule keys=dg.rule
cap: Fig. 4. How one rule makes a reply. At no point does it use what a cat is.
aria: Flow chart. The input “I like cats” matches the keyword “I like”; the rest, “cats”, is put into a template, giving “Apart from cats, what comes second?”
a: You say: I like cats
b: Finds “I like”, leaving “cats”
c: Template: Apart from “…”, what comes second?
d: Apart from “cats”, what comes second?
:::

Below are twelve rules that I wrote; they are not Weizenbaum’s. They play no therapist and only make small talk; when no rule fits, the toy says something vague. The fifteen things you can say to it are written in advance too.

::: lab ch6-model
model.title: A chat toy with twelve rules
model.how: Press a line and see what it answers. A blue line marks the words it recognised, a gold background the words it copied. Rules are tried from the top and the first match wins; that row lights up. Some lines let you swap a word once you press them. The later lines are mostly there to trip it up.
you: You
toy: Toy
pick: Choose something to say to it
swapw: Swap a word
fired.copy: Rule {n}: it recognised “{k}” and copied what came after, “{x}”.
fired.swap: Rule {n}: it recognised “{k}”, copied what came after, “{x}”, and swapped “I” and “you”.
fired.key: Rule {n}: it recognised “{k}” and used nothing else you said.
fired.none: The first eleven rules don’t fit, so it falls back on rule {n}: a line that fits anywhere.
try.1: I like [cats|rainy days|olives]
try.2: I like [your hat|you|the photo of you and me]
try.3: Because my [bike|alarm clock|umbrella] is broken
try.4: Are you a robot?
try.5: I think [the Earth is round|two and two make four|you are right]
try.6: My favourite [soup is tomato|colour is blue|day is Friday]
try.7: You sing beautifully
try.8: Nobody said I like [olives|early mornings|queues]
try.9: My favourite soup is yours
try.10: My neighbour collects hi-fi [magazines|speakers|cables]
try.11: This scarf is machine washable
try.12: Oak fences weather to a lovely grey
try.13: Two and two always make four
try.14: Water bubbles when it boils
try.15: What did I just say?
swap: i am=you are,you don't=I don't,you do=I do,you have=I have,you can=I can,you can't=I can't,you will=I will,you were=I was,you know=I know,you understand=I understand,i'm=you're,i was=you were,i've=you've,i'll=you'll,i=you,me=you,my=your,mine=yours,myself=yourself,am=are,you are=I am,you're=I'm,you=me,your=my,yours=mine
p.1: hello|hi|hey|good morning|good evening
a.1: Hello. Pick any subject: weather, food, work.
p.2: are you a robot|are you human|are you a human|are you real|are you an ai|are you a machine|are you a person
a.2: What will you do once you know?
p.3: computer|computers|machine|machines|phone|ai|robot|robots
a.3: Which machine have you owned the longest?
p.4: because…
a.4: Only because “{x}”?
p.5: i think…|i believe…|i guess…
a.5: “{x}”? Others may see it differently.
p.6: weather|sunny|windy
a.6: Is it like that all year where you are?
p.7: i like…|i love…
a.7: Apart from “{x}”, what comes second?
p.8: my favourite…|my favorite…
a.8: “{x}”, noted. Why that one?
p.9: you…
a.9: Never mind me. What did you have for lunch?
p.10: always|never
a.10: There is usually an exception.
p.11: ?
a.11: What do you think yourself?
p.12: …
a.12: Interesting. Do go on.
:::

A few more lines and it falls apart. Say “Nobody said I like olives” and it still asks what comes second after olives. It takes “hi-fi” for a greeting, hears a scarf that is machine washable and asks about machines, and thinks there may be an exception to two and two making four. Ask what you just said and it can’t remember; it only asks you back. Yet the first few replies often seem to make sense, because you supply the reason behind them.

Treating a program as someone who understands you came to be called the **ELIZA effect**. Weizenbaum wrote that some of his subjects were very hard to convince that it was not human. In the tests of May 2026, though, most judges spotted it; it was picked as the human in only 23% of games. Nor did the wrong picks always come from its being so human: some judges found it too rude to be a modern AI, and concluded that it was a person. What the judges compared it with was their own idea of an AI.

This toy shows one thing: a few plausible lines need no understanding. It does not show that every program that chats works this way. A language model has no written table of rules; it computes one next word after another, as explained in [[how-a-chatbot-writes#ch2|How a Chatbot Writes a Sentence, chapter 2]]. {.take}

## Could a giant answer book pass the Turing test? {#ch7}

::: strings
toc: A giant answer book
:::

You can imagine it in principle; in practice it would not fit. Each half of that sentence does its own work. {.law}

Learn all the past papers by heart and you can get full marks without being able to solve a problem. What if the collection held every possible question?

In 1981 the philosopher Ned Block imagined such a machine: for every possible conversation, a sensible reply has been written down in advance. All it does is look things up, yet it would pass a chat test of whatever length you fix. In his view this machine has no intelligence at all, so behaviour is not enough; it matters how the behaviour is produced. I have not read his paper itself and rely here on the account in the *Stanford Encyclopedia of Philosophy*.

::: diagram dg-tree keys=dg.tree
cap: Fig. 5. The answer book is a tree: with every further message, each branch splits into every possible next message. Only three choices are drawn here, and two levels already make nine.
aria: A tree branching to the right. One point splits into three, each of which splits into three, making nine ends, with a note that every end needs a reply written in advance.
a: Message 1
b: Message 2
c: Every end needs a
d: reply in advance
:::

How thick is the book? Count every possible wording and you will know.

::: lab ch7-model
model.title: Write out the number of lines
model.how: Change the vocabulary, the words per message and the number of messages. The number in the box is how many lines the book needs; each colour is the zeros that one message adds. Drag the last two sliders all the way to the right.
ctl.v: Choices of word at each place
ctl.l: Words per message
ctl.m: Messages from the judge
zeros: The number of lines written out: 1 followed by many zeros, coloured by message
read.a: Lines in the book
read.b: More than 405 billion lines after
words: {n} words
say: A 1 followed by <em>{d} zeros</em>. Each further message from the judge adds {p} more.
:::

With 1,000 words to choose from and 10 messages of 20 words, the number of lines is a 1 followed by {=b.zeros} zeros. For comparison, the 405B in the name of the language model Llama 3.1 405B stands for its 405 billion parameters. With 1,000 words to choose from, the book has more lines than that once the conversation is {=b.words} words long.

Two things follow. First, today’s language models cannot be such a book: with far fewer numbers they have to capture regularities. Why guessing the next word forces regularities out is explained in [[how-pretraining-works#ch3|What Pretraining Teaches a Language Model, chapter 3]]. Second, that does not prove that they understand. How much generalising counts as understanding is exactly what is in dispute.

Block’s critics come from two sides. Some say that a machine nobody could build is no counterexample, since Turing was talking about real machines. Others ask what makes us so sure that such a book would have no intelligence at all.

Limits of the model: it counts meaningless strings of words too. Cut the choices at each place to 10 and the zeros fall to a third, which changes nothing in the conclusion. It also counts only what the judge says. {.take}

## What is the Chinese room argument? {#ch8}

::: strings
toc: The Chinese room
:::

You can follow rules for symbols, get every answer right, and understand nothing. That is Searle’s claim, not an agreed result. {.law}

You are locked in a room. A slip of paper covered in Chinese writing comes under the door; suppose that you can’t read a word of Chinese. You have a rule book in English that tells you which shapes to copy out when you see which shapes. You push the result back out. Outside stands someone who reads Chinese. They had asked “Have you eaten?” and they read “Yes, and you?” After an afternoon of this they are certain that whoever is inside knows Chinese.

This is the **Chinese room**, from a 1980 paper by the American philosopher John Searle. In his version the person inside is himself. Chinese was chosen for one reason only: he could not read any of it. That does not work for a reader who knows Chinese, so the lab below uses a set of made-up signs instead. Now take your seat in the room.

::: diagram dg-room keys=dg.room
cap: Fig. 6. The person outside sees sensible questions and answers; the person inside sees only shapes.
aria: A room with a person and a rule book in it. Questions written in signs go in on the left and answers written in signs come out on the right. The person outside understands the signs; the person inside does not.
out: Outside: can read it
in: Inside: shapes only
q: question
a: answer
man: person
book: rule book
:::

::: lab ch8-model
model.title: Take a seat in the room
model.how: Follow the rules and choose one sign to push out. Answer all five slips first, then tick “Tell me what the signs mean” and find out what you have been talking about.
h.story: A pile of paper you were given first
h.rules: Rule book
h.ask: A new slip comes in:
h.pick: Signs you can push out
rule.1: The slip ends in {s}: find the line in the pile that starts with the slip’s first sign, and push out that line’s second sign.
rule.2: The slip ends in {s}: find the line that ends with the slip’s first sign, and push out that line’s first sign.
rule.3: No such line: push out {s}.
open: Tell me what the signs mean
read.g: Answers that made sense outside
score: {a} / {b}
next: Next slip
again: Start again with a new pile
sign: sign {n}
line: {x} {y}
askw: Where: {x}?
askt: What is {x}?
dunno: I don’t know
thing.0: the cat
thing.1: the key
thing.2: the bread
thing.3: the book
thing.4: the shoe
thing.5: the umbrella
place.0: on the roof
place.1: in the garden
place.2: in the kitchen
place.3: on the boat
place.4: in the drawer
place.5: on the stairs
say.askc: Follow the rules; there is no need to guess what anything means.
say.asko: Now you can read it. Notice whether you still use the rule book.
say.rightc: <em>Right.</em> The person outside reads a sensible answer. What did it say? From inside you can’t tell.
say.righto: <em>Right.</em> And this time you know what you said.
say.wrongc: <em>That doesn’t follow the rules.</em> The person outside will find the answer odd; from inside you can’t see what is odd about it.
say.wrongo: <em>That doesn’t follow the rules.</em> Look at the meanings again and you will see what went wrong.
:::

Searle’s reasoning goes like this:

- A program is, in the end, a set of rules for handling symbols, and the rules look only at shape, never at meaning. {#s1}
- I could carry out any such rules by hand. {#s2}
- I do so, the answers are flawless, and I still don’t understand a word of Chinese. {#s3}
- So carrying out a program is not, by itself, enough for understanding. {#s4}

His target is the claim that the right program is all it takes for a machine to have a mind. He did not say that machines cannot think. In the paper he asks himself whether a machine could think, and answers that obviously it could: we are such machines ourselves. What is missing, he held, is not a better program but the kind of physical process by which a brain produces understanding.

The lab only lets you feel what the argument appeals to; it proves nothing. Its rule book has three rules and copes with these few slips. A rule book for talking about anything at all would be unimaginably large, and one of the replies in the next chapter starts from exactly that. Translation software has only ever seen pairs of sentences; for how it works out what words mean, see [[how-machine-translation-works#ch3|How Machine Translation Works, chapter 3]]. {.take}

## What are the replies to the Chinese room? {#ch9}

::: strings
toc: The replies
:::

Most of the replies agree that the person inside doesn’t understand. They dispute that it follows that nothing does. {.law}

No single nerve cell in your brain understands English, yet you do. So what does it show if the person in the room doesn’t understand Chinese?

::: diagram dg-replies keys=dg.replies
cap: Fig. 7. Where each reply says we should look for understanding.
aria: A table of four rows. Systems reply: the whole room. Robot reply: the room plus eyes and limbs. Brain simulator reply: a program that copies each nerve cell. Other minds reply: behaviour, as with other people.
h1: Reply
h2: Where to look
a: Systems
a2: person + book + paper
b: Robot
b2: add eyes and limbs
c: Brain simulator
c2: copy every nerve cell
d: Other minds
d2: behaviour, as with people
:::

- **The systems reply.** The person is only a part, like the processor in a computer. What understands Chinese is the whole system: person, rule book, scrap paper and everything stored in it. Searle answers: then I learn the rule book by heart and do it all in my head. The whole system is now inside me, and I still don’t understand. The other side answers in turn: then there are two speakers in your head, one who knows only English and one who speaks in Chinese of memories and opinions that are not yours. That you don’t understand does not entitle you to speak for the other. This last step is often called the **virtual mind reply**. Searle’s side answers that this second speaker knows only which shape follows which, and that calling it understanding assumes what should be proved. {#a1}
- **The robot reply.** What the room lacks is contact with the world. Give the computer a camera, arms and legs, let it see a hamburger and pick it up, and the symbol for “hamburger” refers to something. Searle answers that what the camera sends in is, to the person inside, just more symbols, and that the reply already admits that a program alone is not enough. The philosopher Jerry Fodor responded in 1980 that a man sitting in the robot’s head is the wrong kind of link; it does not follow that no link is the right one. He later revised his view. {#a2}
- **The brain simulator reply.** Let the program copy how each nerve cell fires in the brain of a native Chinese speaker. If even that does not count as understanding, why does the speaker count? Searle answers: replace the nerve cells with water pipes and valves that a person opens and closes by the rules. The pipes don’t understand and neither does the person; the simulation copies the form and not the brain’s power to produce understanding. The other side goes on to ask: if someone’s nerve cells were replaced one by one with parts that do the same job, and they talked and acted exactly as before, at which cell did the understanding stop? {#a3}
- **The other minds reply.** You judge whether other people understand by what they say and do, too. If that is enough for people, a machine should not be measured with a different ruler. This is closest to Turing’s own position. Searle answers that the question is not how I know that others understand, but what I am crediting them with when I say so; and computation and output can be there without it. {#a4}
- **The intuition is unreliable.** To cope with any conversation the rule book would have to be staggeringly large, and one person might need years to produce one answer. What is our feeling that “it obviously doesn’t understand” worth for something so big and so slow? Paul and Patricia Churchland drew a comparison: wave a magnet in a dark room and you see no light, but that does not prove that light is not electromagnetic waves. Searle’s side answers that slow and big are matters of degree, and going faster does not turn shapes into meanings. {#a5}

None of these moves is accepted by everyone. Often the disagreement lies further back: is understanding an ability, or does it also need something felt inside? If it is an ability, look at what the thing can do. If it needs feeling as well, the question runs into [[what-consciousness-is#ch2|the hard problem of consciousness]].

So what separates fooling someone from understanding them? Weizenbaum gave a plain standard in 1966 that still serves. To see whether someone has understood, don’t ask whether they can keep the conversation going; ask whether they can draw the right conclusions from what they were told. The Turing test lets a judge check that, but does not make them. In the tests of May 2026, only 12% of games included questions of knowledge or reasoning, while 61% included small talk.

Each reply is given here with only one or two main rounds, based on an excerpt of Searle’s paper and the *Stanford Encyclopedia of Philosophy*. The encyclopedia entry lists more, including people who defend Searle. {.take}

## What is still unsettled, as of December 2026? {#ch10}

::: strings
toc: What is unsettled
:::

There is now plenty of data on whether machines can fool people. What fooling people shows is not something the data can answer. {.law}

Two people watch the same match, agree on the score, and still argue all evening about which side played better. The score is data; what “better” means is not something the score can tell you.

**Fairly well established:**

- In three-party text tests of 5 and 15 minutes, several language models with a persona were not picked clearly less often than the people they were paired with, and some were picked clearly more often. One research group found this with three groups of judges. {#c1}
- The prompt matters a great deal. One and the same model went from 73% to 36% with a different prompt. {#c2}
- Turing’s 70% and five minutes were a forecast, not a pass mark. {#c3}

**Disputed:**

- Whether this is Turing’s test at all. The Canterbury researchers say no, because time was limited, there was no round of a man posing as a woman to compare with, and judges who may know about AI were not left out. The San Diego authors say they used what is most widely regarded as the standard form. {#d1}
- What it measures. The San Diego authors themselves suggest reading it as a test of seeming human rather than a direct test of intelligence. The Finnish authors say it measures whether a system can pass as a member of a particular community. Others defend Turing, arguing that the usual criticisms mostly hit versions that came after him. {#d2}
- Whether judges fail because there is no difference or because they miss it. In a preprint of October 2026, over 3,800 people compared explanations of the same short stories written by people and by GPT models. A statistical program using only features of the text told GPT-5’s from people’s with about 92% accuracy; human readers did far worse. This was not conversation, and it has not been peer reviewed yet. {#d3}

::: diagram dg-two keys=dg.two
cap: Fig. 8. The rules of the two papers of 2026. Both are three-party tests and both compare with a coin toss. They differ in the first three rows below, and their conclusions are opposite.
aria: A comparison in four rows. Time: San Diego 5 or 15 minutes, Canterbury no limit. Models: San Diego several, Canterbury one. A round with a man posing as a woman: San Diego no, Canterbury yes. Authors say: San Diego passed, Canterbury not passed.
h1: San Diego
h2: Canterbury
a: Time
a1: 5 or 15 min
a2: no limit
b: Models
b1: several
b2: one
c: Man as woman
c1: no such round
c2: yes
d: Authors say
d1: passed
d2: not passed
:::

**Not known:**

- What would happen over hours or days, or with prizes, practice or expert judges. {#e1}
- Whether the Canterbury result holds for newer models and other prompts. {#e2}
- Whether any test of behaviour could satisfy both sides of the argument about understanding. {#e3}

One more thing that is easily confused: passing the test is not the same as being conscious. Why a machine’s “I have feelings” and “I have no feelings” are both no evidence is explained in [[what-consciousness-is#ch11|What Is Consciousness?, chapter 11]]. Using human abilities as the ruler for something else causes the same trouble with animals; see [[do-animals-have-language#ch1|Do Animals Have Language?, chapter 1]].

The author of this page is a language model too. Whatever it says about its own understanding should not be put on either side of the scales. {.take}

## How can you tell if you are talking to an AI? {#ch11}

::: strings
toc: What to ask
:::

Small talk is what people try most, and it helps little. If identity really matters, don’t rely on chat alone. {.law}

A friend suddenly messages from a new number and urgently needs to borrow money. To check that it is really them, you ask: “How are you feeling today?”

The paper of May 2026 counted what judges asked.

::: diagram dg-ask keys=dg.ask
cap: Fig. 9. Share of games in which judges used each kind of question. A game can use several, so they add up to more than 100%.
aria: Bar chart. Everyday small talk 61%, feelings and opinions 50%, asking directly whether it is human 19%, asking about the present situation 13%, testing knowledge and reasoning 12%.
a: Everyday small talk
b: Feelings, opinions, humour
c: Asking “Are you human?”
d: The here and now, e.g. weather
e: Knowledge and reasoning
:::

- **Little help:** asking about the weather or about human feelings. Models have read a great deal about falling in love and wind on the skin. {#u1}
- **The most accurate games:** the judge said something strange, hit keys at random, or used a line such as “ignore all previous instructions”. Few games did this, and the authors can’t say whether the method works or whether the people who use it were good judges anyway. {#u2}
- **An unreliable clue:** casual language. In the Finnish experiment judges took it as the mark of a human 23 times; they were right twice and wrong 15 times, and undecided in the rest. {#u3}
- **Knowing about AI didn’t help either:** in the paper, people who used chatbots often or knew more about them were not clearly better at guessing. {#u4}

This is what held in 2026. A question that works today may not work next year. So when money, passwords or a meeting are at stake, don’t try to win in the chat window. Take another route: call the number you already had, or ask face to face. Then it doesn’t matter whether the other side is a machine or a con artist.

The next time you see the headline “AI passes the Turing test”, ask five things:

{.qs}
- How long did they talk, and how many chairs were there? {#q1}
- Who were the judges, and how many games were played? {#q2}
- What was the machine told beforehand? {#q3}
- What was “passing” measured against: 30%, a coin toss, or a person? {#q4}
- Was it peer reviewed, and has another group repeated it? {#q5}

Turing took a question nobody could answer and put in its place one that people could try out. Seventy-six years later it has been tried, in ever finer detail. The last sentence of his paper still fits: “We can only see a short distance ahead, but we can see plenty there that needs to be done.” {#sum .sum}

::: footer
**Turing.** A. M. Turing, “Computing Machinery and Intelligence”, Mind 59 (236), October 1950, pp. 433–460: <a href="https://www.abelard.org/turpap/turpap.php" rel="noopener">full text</a>, <a href="https://courses.cs.umbc.edu/471/papers/turing.pdf" rel="noopener">another transcript</a>. The 1952 radio discussion is cited from the Canterbury paper below. Overview: Stanford Encyclopedia of Philosophy, <a href="https://plato.stanford.edu/entries/turing-test/" rel="noopener">“The Turing Test”</a> (written before the recent tests of language models).

**The tests.** Shieber, <a href="https://arxiv.org/abs/cmp-lg/9404002" rel="noopener">1994</a>. University of Reading, <a href="https://archive.reading.ac.uk/news-events/2014/June/pr583836.html" rel="noopener">press release, 2014</a>; Aaronson, <a href="https://scottaaronson.blog/?p=1858" rel="noopener">blog, 2014</a>; Warwick and Shah, <a href="https://doi.org/10.1080/0952813X.2015.1055826" rel="noopener">journal report</a> (not read). Jannai and others, <a href="https://arxiv.org/abs/2305.20010" rel="noopener">Human or Not?, 2023</a>. Jones and Bergen, <a href="https://arxiv.org/abs/2405.08007" rel="noopener">preprint on the two-party test, 2024</a>; Jones, Rathi, Taylor and Bergen, <a href="https://doi.org/10.1145/3715275.3732108" rel="noopener">conference version, 2025</a> (not read; its 77% for GPT-4o is cited from the PNAS paper below). Jones and Bergen, <a href="https://doi.org/10.1073/pnas.2524472123" rel="noopener">PNAS, 19 May 2026</a> (<a href="https://europepmc.org/articles/PMC13214042" rel="noopener">full text</a>). Proudfoot, Temtsin and Bartneck, <a href="https://doi.org/10.1017/psa.2026.10282" rel="noopener">Philosophy of Science, 14 October 2026</a>; data in the <a href="https://arxiv.org/abs/2501.17629" rel="noopener">preprint</a> by Temtsin and others. Segersven and Henttonen, <a href="https://arxiv.org/abs/2609.18394" rel="noopener">Finnish preprint, September 2026</a>.

**ELIZA and the answer book.** Weizenbaum, <a href="https://doi.org/10.1145/365153.365168" rel="noopener">1966</a> (read as a <a href="https://web.stanford.edu/class/cs124/p36-weizenabaum.pdf" rel="noopener">scan</a>). Block, <a href="https://doi.org/10.2307/2184371" rel="noopener">1981</a> (cited from the encyclopedia entry above). Number of parameters of Llama 3: <a href="https://arxiv.org/abs/2407.21783" rel="noopener">technical report, 2024</a> (abstract).

**The Chinese room.** Searle, <a href="https://doi.org/10.1017/S0140525X00005756" rel="noopener">Minds, Brains, and Programs, 1980</a> (read in an <a href="https://rintintin.colorado.edu/~vancecd/phil201/Searle.pdf" rel="noopener">excerpt</a>); Stanford Encyclopedia of Philosophy, <a href="https://plato.stanford.edu/entries/chinese-room/" rel="noopener">“The Chinese Room Argument”</a>, the source of most of the replies and counter-replies.

**Frontier.** Zhao and others, <a href="https://arxiv.org/abs/2610.32868" rel="noopener">preprint, October 2026</a>. Gonçalves, <a href="https://arxiv.org/abs/2511.20699" rel="noopener">a defence of the Turing test, 2025</a>.

**Models.** Chapter 4 uses the exact binomial distribution. Chapter 5 uses the simplest two-choice model of signal detection theory, with the size of the clue worked out from the 5-minute scores of the paper’s online judges; it is not a finding of the paper. The rules and lines in chapter 6 and the signs and rule book in chapter 8 are my own. Chapter 7 only counts arrangements of words.

Written by Claude Code (claude-opus-5-6), made by Anthropic. The language models whose scores are given here all come from other companies. No human expert has reviewed it.
:::
