---
lang: en
title: Why Do Some Things Go Viral? Reproduction Numbers, Luck and Big Accounts · An Interactive Essay
desc: Why do some things go viral and others don't? What studies of a billion posts show about sharing, luck, emotion, big accounts and algorithms, with six models.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.posts: {v}
u.of100: {v}
u.people: {v} people
u.steps: {v} steps
u.items: {v}
:::

# Why Do Some Things Go Viral? Reproduction Numbers, Luck and Big Accounts {#hero}

::: strings
kicker: Society · Networks · An Interactive Essay
:::

What do the things that take off have in common?<br>And could anyone have seen it coming? {.sub}

Most things are never shared at all. The few that take off have usually been pushed to a crowd in one go by a very large account or a platform, had something people liked, and were very lucky. Things that really pass from person to person through a dozen hands do exist, but they are rare. **Looking back, every hit has its reasons. Looking forward, the best models explain less than half of the differences.** This essay first measures what "viral" looks like, then works out why something that fizzles on average can still explode now and then, and ends with how much belongs to the content, the platform and chance. {.lead}

This essay was written by AI. It does not teach you how to go viral: research has found no dependable recipe, and a later chapter shows why so many recipes are a trick of the eye. Numbers in the models are mine, chosen to make the reasoning clear, unless a source is given. Platforms change their rules often, so everything about them carries a date. {.note}

## How many posts ever get shared? {#ch1}

::: strings
toc: How many posts ever get shared
:::

The great majority stop with the first person. Reaching a hundred people happens to about one in several thousand. {.law}

You post a photo, wait all evening, and nobody shares it. Nothing went wrong. That is the normal result.

In 2012 three researchers compared seven things that spread online, among them news and videos on Twitter, a plug-in for watching videos together and a small game. They joined up who got it from whom into a tree, called a **cascade**. In the seven, trees with one person and nobody after made up 73% to 96%. Of everyone who took part, 94% to 99% either started a tree or got it straight from someone who did. <span class="ev c">data analysis</span>

::: diagram dg-seven keys=dg.seven
cap: Figure 1. Share of starts that nobody followed, drawn to scale. Figures from table I of Goel, Watts and Goldstein (2012). Gold marks the two on Twitter.
aria: Seven horizontal bars between 73% and 96%; Twitter videos are highest and the plug-in for watching videos together is lowest
kind: Good-deeds site
zync: Watch-together tool
game: Web game
news: News on Twitter
video: Videos on Twitter
sense: Facebook app
voice: Internet phone
:::

In 2016 researchers looked at about a billion posts on Twitter, from July 2011 to June 2012, linking to news, videos, pictures and petitions. One post led on average to 1.3 people posting it, so every ten posts brought three more in total. Only 0.025% reached a hundred people or more: one in four thousand. <span class="ev c">data analysis</span>

::: diagram dg-grid keys=dg.grid
cap: Figure 2. Four thousand small squares, one for each post. The gold one reached a hundred people or more (Twitter, 2011 to 2012).
aria: A rectangle of four thousand small grey squares, of which exactly one is gold
:::

Other places look alike. By guessing video addresses at random, one team collected more than ten thousand YouTube videos and reported in 2023 that the middle one had 39 views; roughly 4% had ten thousand or more. <span class="ev c">data analysis</span> An average is little use here, because a tiny number of giants pull it up: see [[numbers-lie#c8|the section on long tails in "Every Number Was True, and the Conclusion Was Still Wrong"]].

"Viral" mixes three things: how many people saw it, how many passed it on, and how many hands it went through. The figures above are about the last two. A video can have ten million views and hardly any shares. Whenever you read that something "spread", ask which of the three is meant.

A few tags in the text say what a claim rests on: {#tagp}

{.tags}
- <span class="ev d">experiment</span> People or posts were assigned at random and the results compared. {#t1}
- <span class="ev c">data analysis</span> Real records. They show what goes together, not always what causes what. {#t2}
- <span class="ev l">platform's account</span> What a company says about itself, which outsiders mostly cannot check. {#t3}
- <span class="ev t">calculated</span> Follows from a model, and holds only where its assumptions do. {#t4}

The first two studies mostly describe services on Twitter and Yahoo more than ten years ago, before today's recommendation pages. The percentages may have changed since. That most things go nowhere has turned up again and again in later data. {.take}

## How many new shares does one share bring? {#ch2}

::: strings
toc: How many shares one share brings
:::

Call the average number of new people each person brings R. When R is below 1, every generation is smaller than the last and the chain always ends. {.law}

A hundred people each post something, and each post brings half a new sharer on average. The first generation is a hundred, the second fifty, the third twenty-five, and a few steps later nobody is left. With 0.8 it takes longer, but it still runs down to nothing.

::: diagram dg-gens keys=dg.gens
cap: Figure 3. Starting from a hundred people, the average number left in each generation. Drawn to scale.
aria: Two rows of shrinking bars; the top row halves each time from 100 to 2, the bottom row is multiplied by 0.8 from 100 to 26
a: Each person brings 0.5
b: Each person brings 0.8
x: generation (far left: the people who started)
:::

Add up the generations and you have everyone reached. When R is below 1 the sum is neat: the average total is 1 ÷ (1 − R). With R at 0.8 that is {=ch2.m8} people; at 0.9 it is {=ch2.m9}; at 0.95 it is {=ch2.m95}.

It works backwards too. If one post on Twitter led to 1.3 people on average, R was about {=ch2.back}. Another study found an average of 1.14, which makes R only {=ch2.back2}. <span class="ev t">calculated</span> The conversion is mine and squeezes very different posts into one average, but the message is plain: **for ordinary content, an R well below 1 is normal.**

The study of epidemics uses the same number, as [[public-health#step0|the public health lesson]] explains, and so do nuclear reactors, where it is called k: see [[how-a-reactor-stays-critical#ch2|chapter 2 of "How a Reactor Stays Critical"]]. The arithmetic is shared; the meaning is not. A virus does not need your consent, and a share does. People get bored, feel late, or hold back because everyone has already posted it. You can also meet the same thing from many people at once. So I borrow the sums here and leave the conclusions behind.

::: lab ch2-model
model.title: Release a hundred posts and see how far each goes
model.how: Each circle is one post, and its area is the number of people it ends up with. First press "Release another hundred" a few times and see how much results differ at the same R. Then drag R slowly past 1.
ctl.r: New sharers per person (R)
btn.new: Release another hundred
fixed: My settings: the number each person brings is random and follows a Poisson distribution; nobody meets the same post twice; counting stops at 2,000 people.
cv.aria: A hundred circles of different sizes, most tiny and a few large
leg.one: nobody followed
leg.some: somebody followed
leg.top: largest in this batch
read.theory: Average in theory
read.batch: Average in this batch
read.none: Nobody followed, out of 100
read.top: Largest in this batch
inf: no limit
more: over {n}
say.sub: {n} of the hundred posts got nobody, while the largest reached {t}. They are all equally good. The whole difference is luck.
say.run: {n} of them kept growing and did not stop. The other {d} stopped anyway: an R above 1 does not promise that each post will spread.
say.luck: R has reached 1 or more, yet none in this batch broke through. The largest got to {t}. Try another batch.
:::

Notice the most important thing about this model: all hundred posts are equally attractive. If the largest one were real, someone would be writing an article tomorrow about what it did right.

A study from 2020 put the reproduction number of COVID-19 talk above 1 on five platforms. There is no conflict. It counted new people drawn to a **topic**, which the news feeds every day; this chapter counts what happens to **one post**. {.take}

## Why does something explode if it fizzles on average? {#ch3}

::: strings
toc: Why something that fizzles can explode
:::

R below 1 only says that chains end on average. If most people bring nobody and a rare few bring hundreds, the average is unchanged and the chance of an explosion is far higher. {.law}

In two small towns each person passes news to 0.23 others on average. In the first, everyone is much the same. In the second, nearly everyone tells nobody, and now and then one of them works at the radio station. The average is equal. In which town will some piece of news reach everyone?

A process where each generation produces the next at random is called a **branching process**. It can be solved exactly: you can work out the chance that the total is one, two, three, and so on up to a thousand. The picture below is calculated in that way, with no random trials.

::: lab ch3-model
model.title: How rare is it to reach this many people?
model.how: Across is the total number of people, up is the chance of reaching it, and each step on either axis is ten times the last. The two green dots are real figures from Twitter: a hundred people, one in four thousand; a thousand people, one in a hundred thousand. See how far "All much alike" is from them, then switch to "Very uneven": it meets the left dot and misses the right one.
ctl.r: New sharers per person (R)
k.lbl: How many each person brings
k.a: All much alike
k.b: Uneven
k.c: Very uneven
fixed: My settings: "All much alike" is a Poisson distribution; the other two are negative binomial with dispersion 0.1 and 0.01, where a smaller number means that fewer people bring nearly everyone. I picked 0.01 to match the left green dot. It was not measured. The right dot played no part and serves as a test.
cv.aria: Three falling curves on logarithmic axes; the very uneven one is highest on the right and passes close to the left green dot, while the right green dot lies far above every curve
cv.x: people in total
cv.y: chance of getting there
cv.all: all
cv.in: 1/{n}
leg.sel: selected
leg.oth: the other two
leg.pub: Twitter, 2011 to 2012
read.mean: Average total
read.none: Nobody follows
read.ten: Reach ten
read.hun: Reach a hundred
read.dies: Ends sooner or later
onein: 1 in {n}
never: almost never
say.a: When all are much alike, the chance of reaching a hundred people is: {x}.
say.b: The average has not moved, but the chance of reaching a hundred has gone from "{a}" to "{x}".
say.c: The average has not moved, but the chance of reaching a hundred has gone from "{a}" to "{x}". The price is that more posts get nobody at all.
say.super: R is above 1 and {d} of posts still end. The more uneven people are, the more of them stop.
:::

With R at 0.23 and everyone much alike, you would practically never see a hundred people. Make it very uneven and about one post in {=ch3.c23} gets there, close to Twitter's one in four thousand. That is no evidence, because 0.01 was picked to match this very point. <span class="ev t">calculated</span>

The same paper gives two rates for reaching a hundred people. Its results section says 0.025%, or one in four thousand; its introduction and modelling section say "roughly one in one thousand". Both refer to the same data and the same "at least 100", and the paper does not explain the difference. I use one in four thousand because it comes with an exact count (219,855 out of about a billion) and agrees with the paper's figure 2. Take one in a thousand instead, with R still at 0.23, and no setting of this model gets there. The nearest is about one in {=ch3.alt}, at a dispersion of about 0.0016. A thousand people would then be reached by about one post in {=ch3.altk}, which is close to Twitter's figure, but {=ch3.altnone}% of posts would get nobody, which is too many.

Back to 0.01. A test needs numbers that played no part in the choice, and the result is poor. For posts that nobody follows, the model says {=ch3.none}%. That is not far from the 95% and 96% for Twitter in the earlier study, but this paper's figure 2 reads about 91%. For reaching a thousand people, Twitter had about one post in a hundred thousand, and the model says about one in a trillion. And on Twitter about 99% of everyone involved either started a tree or got it straight from someone who did, against {=ch3.one}% in the model. **Real chains mostly stop sooner, and a very few grow far larger.** Trying other degrees of unevenness does not help: none of them meets both one in four thousand and one in a hundred thousand.

So **an explosion does not prove that R was above 1.** The authors of the Twitter study reached the same view with another model: how often cascades grew large, and how large the largest were, could be roughly reproduced with low infectiousness on a network where a few people have enormous followings. The variety of shapes could not. Their figure of 0.5 is worked out from the average number of followers. It is a different number from the R used here, and the two should not be compared.

Nor is an R above 1 a guarantee. With everyone much alike, {=ch3.d11}% of things with an R of 1.1 still die out by themselves, because the first few steps involve so few people that one unlucky round ends it.

Why a few people have so many more connections, and how the shape of a network moves the threshold, is the subject of [[how-small-choices-become-big-patterns#ch4|chapter 4]] and [[how-small-choices-become-big-patterns#ch6|chapter 6 of "How Small Choices Become Big Patterns"]]. Very long tails have another awkward property: the largest one so far says little about how large the next might be. See [[random-walks#ch5|the chapter on fat tails in "Random Walks and Brownian Motion"]].

The model is too simple: every post in it is equally good and every sharer has the same odds. Real content differs, and that stretches the tail. So do not use it to estimate how common a hit of a given size is. The picture shows only that a low average and a rare explosion can live together without strain. Surnames die out in the same way, generation by generation; see [[why-so-many-people-share-a-surname#ch3|Why Do So Many People Share a Surname?, chapter 3]]. {.take}

## Do things go viral person to person, or through big accounts? {#ch4}

::: strings
toc: Person to person, or big accounts
:::

Many people can get the same thing because one person told them all or because each told the next. The total cannot tell you which, and when it is measured, most of the big ones look closer to the first. {.law}

A hundred pupils know that a new shop has opened by the school gate. Perhaps the head teacher said so over the loudspeaker. Perhaps it went from desk to desk. The total is the same and the shape is entirely different.

One number separates them. Pick any two people and walk along the lines of who told whom: how many steps apart are they on average? In a broadcast, any two listeners are joined through the announcer, so about 2. The more winding the path, the more steps. Researchers call this **structural virality**.

::: diagram dg-shapes keys=dg.shapes
cap: Figure 4. The same thirteen people. On the left one person tells the other twelve; on the right each tells three. Below is the average number of steps between any two.
aria: On the left a star with twelve points around a centre, 1.8 steps on average; on the right a tree of three levels, 2.8 steps on average
a: One broadcast
b: Handed down
av: Avg. steps
bv: Avg. steps
:::

The Twitter study measured nearly 220,000 trees of at least a hundred people and found three things. <span class="ev c">data analysis</span>

- **Every shape occurs.** There were pure broadcasts, trees branching level by level, and every mixture in between. {#r1}
- **Bigger does not mean more hand to hand.** For pictures and videos, the total had almost no relation to the number of steps. For news there was a little, a correlation of 0.2. {#r2}
- **The very largest are close to broadcasts.** For pictures and videos with ten thousand reposts or more, the median was under 3 steps. Petitions were higher, between 7 and 8, about what you get from three or four levels. The authors guess that petitions lack big accounts willing to post them. {#r3}

::: lab ch4-model
model.title: Same number of people, different shapes
model.how: Drag "Brought in by one big account" and watch the average steps. Then set "Each of the rest tells" to 1 for one long chain. Last, tick "The big account joins at the end": the depth changes and the average steps do not.
ctl.b: Brought in by one big account
ctl.n: People in total
c.lbl: Each of the rest tells
c.1: 1 person
c.2: 2 people
c.3: 3 people
ctl.last: The big account joins at the end
fixed: My settings: there is one big account, and the others pass it on in perfect order. Real trees are far messier. The steps are worked out exactly from the number of people on each branch.
cv.aria: A tree opening from left to right, level by level; the large gold dot is the big account, with its audience packed into one level
cv.start: start
cv.end: level {n}
read.v: Average steps between two people
read.deep: Deepest
read.top: Largest broadcast, share of all
say.star: {v} steps on average, close to 2, the least a broadcast can have. Going by the total of {n} alone, you would say it "spread like wildfire".
say.mix: {v} steps on average: part broadcast, part hand to hand. Popular petitions on Twitter came to about 7 or 8.
say.long: {v} steps on average, nearly one long chain. Real data rarely look like this.
:::

In the default hundred, eight in ten come through the big account and the average is just {=ch4.v80} steps. Take the big account away, have everyone tell two people, and it is still only {=ch4.v0}. Really large values need each person to tell exactly one other, over and over, without a break.

**So is finding a big account enough?** A Twitter study from 2009 followed 74 million events among 1.6 million users. People with many followers, whose earlier posts had travelled far, did set off larger cascades on average. For any one person the forecast was poor: the averages could be predicted almost perfectly, but only about a third of the differences between individuals. The authors also ran the sums with assumed prices, and in many cases people of ordinary influence were better value. They added that this was worked out from observation and should not be read as cause and effect. <span class="ev c">data analysis</span>

Facebook showed a division of labour. Among public photos from June 2013 that had been shared at least five times, 11% of those from pages reached a hundred shares, against 2% of those from individuals. The ones from individuals looked more like relays. <span class="ev c">data analysis</span>

These trees are inferred. Platforms often credit every share to the original author, so who got it from whom has to be guessed. A paper revised in 2026 took more than 40,000 cascades from the false-news study in chapter 7 and redrew them by different methods. From about a hundred people up, two drawings shared under a fifth of their links on average, and depth and steps changed too. Read this chapter as roughly right. {.take}

## Would the same song be a hit in another world? {#ch5}

::: strings
toc: Would it be a hit in another world
:::

People look at what others chose. Small early accidents then grow: the better thing is more likely to win, and it is not certain to. {.law}

A bakery sells two loaves that taste about equally good. On the first day it happens to sell three more of loaf A. On the second day A's shelf looks emptier, so more people pick A. A year on, everyone says that A "just suits people better". What if you could start again?

An experiment published in 2006 did start the world again, eight times over. A website offered 48 unknown songs to 14,341 people, mostly recruited from a site for teenagers, who could listen and download. Some of them could not see what others chose, and their downloads measured how much a song was liked for itself. The rest were assigned at random to eight worlds sealed off from each other, and saw only the download counts of their own. It was run twice; the second time songs were listed by downloads, which made the influence stronger. Each world had about 700 people per run. <span class="ev d">experiment</span>

::: diagram dg-worlds keys=dg.worlds
cap: Figure 5. How the music experiment was split (schematic). The eight worlds had the same songs, the same start and the same kind of people.
aria: Diagram: everyone is divided at random into two parts; one cannot see downloads, the other is divided again into eight worlds
all: Split at random
ind: Cannot see
ind2: decide alone
soc: Can see downloads
soc2: split into eight worlds
same: each starts from zero
:::

Where downloads were visible, hits were bigger, flops were flatter, and it was harder to say which song would be the hit. Stronger influence did more of both. The best songs rarely came last and the worst rarely came first. In between, almost anything could happen.

A version with all forty-eight songs is in [[how-small-choices-become-big-patterns#ch7|chapter 7 of "How Small Choices Become Big Patterns"]], ready to play with. Here I keep the same rule, cut it down to two songs, and ask something else: **how likely is the worse song to win?** With only two, the answer can be worked out exactly.

::: lab ch5-model
model.title: Two songs, eight worlds
model.how: Song A is a little better than song B. Each line is one world, and above the middle A is ahead; violet marks where eight worlds in ten will fall. Drag "Following others" to 0, then to 100%. Finally change how many people come and see whether early accidents get corrected.
ctl.q: A against B, ignoring others
ctl.s: Following others
ctl.n: People who come
btn.new: Eight new worlds
q.v: {a} to {b}
band.v: {a} to {b}
fixed: My settings: each person downloads one song. The chance of A depends partly on how good it is and partly on its share of "downloads plus one". I do not know how strong the real influence is, so please drag it about.
cv.aria: Eight lines showing song A's share in each world as people arrive; they swing widely at first and settle later
cv.x: person number
cv.y: song A's share
leg.a: A ends ahead
leg.b: B ends ahead
leg.band: eight worlds in ten
read.win: Chance A ends ahead
read.lose: Chance B ends ahead
read.band: A's share, eight worlds in ten
say.eight: A won in {n} of these eight worlds.
say.alone: When nobody looks at anybody, the better song nearly always wins and all worlds look alike.
say.pure: When people only follow others, quality does nothing. Each song wins half the time, by any margin at all.
say.luck: B is not as good as A and still has a {p} chance of ending ahead.
say.sure: The influence is weak enough, or the crowd large enough, for A to win almost every time.
say.same: The two are equally good, yet they hardly ever end level.
:::

With the default settings and a thousand people, the better song has only a {=ch5.win}% chance of being ahead. If nobody looked at anybody, it would be almost certain. A few accidents plus a habit of looking around are enough.

In 2008 two of the researchers published another round, with 12,207 people in all. They let the songs find their own ranking, and then in two worlds showed it upside down. Songs that had been moved up gained downloads faster, and songs moved down gained them more slowly. The ranking had not settled when the experiment ended. Projected forward, the original number one would return to the top and number two would not. Everybody paid for it: with the better songs pushed down the list, people in those two worlds listened to fewer songs and downloaded about a quarter less than in the world left alone. <span class="ev d">experiment</span> In 2019 another researcher went through studies of this kind again, ran a longer one, and concluded that the better option usually ends up in front if you wait, unless following is strong enough to override quality. The model agrees. Unless "Following others" is at 100%, A's share returns in the end to where it belongs; the stronger the influence, the longer it takes. A real song seldom gets that long.

Other people's numbers slip into judgement easily. On a news site in 2013, comments were given one random up-vote. The next reader was 32% more likely to vote up as well, and final scores were 25% higher on average. A random down-vote was corrected by others. <span class="ev d">experiment</span> So a high count tells you that many people chose something, and not quite that it is good. Why people go along is the subject of [[why-we-go-along|"Why We Go Along with Others"]]. The extreme case, where later people drop their own judgement and look only at those before them, is called an information cascade: see [[why-markets-go-mad#ch5|chapter 5 of "How Long Can a Price Stay Wrong?"]]. It shares only a name with the cascades in this essay.

The songs were free, the visitors were mostly young, each came once, and they could not recommend songs to each other. The authors expect influence to be stronger in real life. The experiment proves that luck **can** be this large. It does not measure how large it is in a real market. {.take}

## What kind of content gets shared more? {#ch6}

::: strings
toc: What kind of content gets shared
:::

Emotional content is shared somewhat more on average, and there is a fair amount of evidence for that. Claims that one particular emotion always works often fail somewhere else. {.law}

You read a report that makes you angry and send it to a friend. You read one that makes you sad and perhaps just close it. That hunch comes from a famous study.

Berger and Milkman collected the 6,956 articles that appeared on the home page of The New York Times over three months in autumn 2008 and looked at which made the "most e-mailed" list. One in five did. Articles that inspired awe, anger or anxiety made it more often, and sad ones less. One standard deviation more anger went with odds 34% higher. This is a pattern on one newspaper's list. <span class="ev c">data analysis</span> The 34% sounds like a lot. Converted, an article with a 20% chance goes to {=ch6.p}%. <span class="ev t">calculated</span>

Their explanation was that emotions which stir up the body make people want to share. Later tests have been mixed:

::: diagram dg-emo keys=dg.emo
cap: Figure 6. One idea, tried in other places. Each box is a study, with the result on its second line. Green supports it, red did not find it again, gold matched only in part.
aria: Five boxes of text. The New York Times study supports the idea; two repeats of the exercise experiment found nothing; the summary on moral-emotional words supports it, with dispute; the German repeat matched in part; in headline tests sad words raised clicks, fearful ones lowered them and angry ones were unclear
a1: New York Times, 2008, 6,956 articles
a2: Awe, anger, anxiety up; sadness down
b1: Bodily arousal, two repeats, 271 people
b2: Worked with 40 people, not in the repeats
c1: Moral-emotional words, 4.8 million posts
c2: About 13% more shares per word; disputed
d1: German news magazine, 2016
d2: Broadly similar, not every result
e1: 12,448 headline tests, counting clicks
e2: Sad words up, fear down, anger unclear
:::

Some detail on these.

**A stirred-up body.** The original experiment, in 2011, had 40 students: those whose bodies had been aroused first were readier to pass on an article. In 2024 others ran it twice more, with 111 and 160 people, asking about sharing on social media instead of by e-mail, and saw no difference either time. <span class="ev d">experiment</span> That counts against the claim that arousal by itself makes people share. It does not undo the pattern on the newspaper's list.

**Moral and emotional words.** A 2017 study of 560,000 tweets on three political issues found about 20% more retweets for each such word. In 2021 another group reported that the same method gave a similar "effect" for meaningless letters. In 2025 a team that included original authors, having registered its plan in advance, repeated the study and pooled 27 studies. Its estimate was 13%, and it reported that this time the idea clearly beat the meaningless comparison. <span class="ev c">data analysis</span> Even if you accept the figure, it is an average for political posts, multiplied by a very small starting number.

**A click is not a share.** The American site Upworthy used to show different headlines for the same story at random. Researchers obtained 22,743 of these tests and analysed 12,448 after filtering. In a headline of about fifteen words, each extra negative word raised the click rate by 2.3% in relative terms. Sad words raised clicks, fearful ones lowered them, and the result for anger was unclear. <span class="ev d">experiment</span> Clicking is for yourself and sharing is in front of others, so the motives differ. Another study, of 19,386 articles from 27 publishers, found that articles with clickbait headlines were shared **less** on average, and its experiment suggested that some readers sense an attempt to manipulate them.

What can be said is that emotion, surprise and usefulness each lift R a little on average. A little is worth having. It is not a switch. In the model of chapter 3, posts of the same appeal still mostly get nobody.

Most of these studies used English text and counted emotion with word lists, and they measured different things: making a list, willingness to share, number of shares, clicks. Where they disagree, the theory may be wrong, or they may simply not be measuring the same thing. {.take}

## Does false news really spread faster than the truth? {#ch7}

::: strings
toc: Does false news spread faster
:::

Among claims that were fact-checked, the false ones grew larger on average. The first half of that sentence matters as much as the second. {.law}

"A lie can travel halfway around the world while the truth is putting on its shoes." In 2018 the old saying seemed to have been proved.

Vosoughi and colleagues gathered about 126,000 cascades on Twitter from 2006 to 2017, involving some 3 million people, all of claims that six fact-checking organisations had judged. False ones went farther, faster, deeper and more broadly, above all in politics; the truth took about six times as long to reach 1,500 people. Removing bots changed nothing. After allowing for the followers and activity of whoever posted first, false claims were still 70% more likely to be retweeted. <span class="ev c">data analysis</span>

Two questions have been argued over since.

**First, were the shapes really different?** In 2021 Juul and Ugander pointed out that a large tree is naturally deeper and wider. They compared trees of equal size from the two groups, and nearly all of the difference in shape was gone. True and false claims seem to travel in much the same way. What differs is mainly how many people each step brings, which is this essay's R.

::: diagram dg-match keys=dg.match
cap: Figure 7. Why compare trees of equal size (schematic). The false group has more large trees, so its average is deeper and wider. Take only trees of the same size and the shapes are much alike.
aria: Diagram: above, a row of false claims with two large and two small trees, and a row of true claims with one large and three small; below, one large tree from each side, with the same shape
h1: Everything compared together
f: False
t: True
h2: Only trees of equal size
same: similar shape; size is what differs
:::

**Second, what was in the sample?** Fact-checkers look into claims that are disputed and already noticed. Nobody fact-checks an ordinary football score. The authors had thought of this. They took another 13,240 cascades that no organisation had checked, asked three students to judge them, and got nearly the same results, though these too were "rumours" picked out by a program. In 2023 three researchers argued that the study compares contested news and leaves out the mass of uncontested true stories that also take off, so it cannot show that falsehood outruns truth in general. They did not reject the original result; they said it holds for news that was fact-checked. Other samples have come out differently. The 2020 study of COVID-19 talk on five platforms, for one, found no difference in how information from reliable and unreliable sources spread.

Experts have not settled it either. In three yearly surveys from 2023 to 2025, about 60% of them agreed that falsehoods spread faster than the truth.

My own reading, which follows the 2023 paper and is an interpretation, not a settled result: among **claims disputed enough to be checked**, there is decent evidence that false ones grew larger on average. The evidence does not stretch to all news. Whether people believed what they saw is a different question again. For repetition and belief see [[why-we-believe-wrong-things#ch5|chapter 5 of "Confirmation Bias and the Dunning–Kruger Effect"]], and for correction [[why-we-believe-wrong-things#ch9|chapter 9]].

Since 2018 Twitter has changed its owner and its recommendations. On 2 February 2023 it announced the end of free access to its data interface, which much research had relied on. I found no public study of the same scale for today. {.take}

## Why is seeing it once sometimes not enough? {#ch8}

::: strings
toc: Why once is sometimes not enough
:::

For a joke, once will do. Before changing a profile picture for a cause, switching apps or joining an action, people often need to see several people they know go first. {.law}

A friend sends a joke, you laugh, you pass it on. A friend changes their picture to support a cause, and you probably wait to see who else does. Sociologists call the first **simple contagion** and the second **complex contagion**, where each further acquaintance gives you another push.

::: diagram dg-expose keys=dg.expose
cap: Figure 8. Which sighting is most likely to win someone over (schematic, not data). For jokes the first does most; for taking a stand it takes a second or third acquaintance.
aria: Diagram: five pairs of bars; the blue ones fall from the first onwards, the gold ones start very low and are highest at the third and fourth
x: acquaintance number doing it
a: Jokes, catchphrases
b: Taking a stand
:::

Real data support the distinction. A Twitter study from 2011 found that for catchphrase hashtags, further sightings soon stop helping, while for disputed political ones they go on having an effect. <span class="ev c">data analysis</span> In March 2013 about 3 million Facebook users changed their picture to an equals sign to support same-sex marriage. Most did so after seeing several friends change theirs. Personal background mattered too, and so did how often someone changes their picture anyway. <span class="ev c">data analysis</span>

It also matters who they are. In 2012 researchers looked at who joined Facebook after being invited. What helped was having the inviters come from several **circles that did not know each other**; their number alone did not. <span class="ev c">data analysis</span>

What does this mean for going viral? One large broadcast lets everyone see something once. For a joke that is plenty. For things that take courage or effort, many may see and few may act. How the shape of a network changes the result when clusters of friends are needed is in [[how-small-choices-become-big-patterns#ch6|chapter 6 of "How Small Choices Become Big Patterns"]], which has a ring you can rewire. How many people must move first to start an avalanche is in [[how-small-choices-become-big-patterns#ch2|chapter 2 of the same essay]].

Whether distant ties are useless here is still disputed. A theoretical paper from 2024 proves that if people occasionally join before their number is reached, long-distance links speed things up again.

People who saw something many times may differ from those who saw it once: more friends, more hours online, similar tastes. Without random assignment, "repetition works" and "they were likely to join anyway" are hard to pull apart. {.take}

## Can you predict what will go viral? {#ch9}

::: strings
toc: Can you predict what will go viral
:::

Knowing who posted it lets you guess part of the result. Knowing what it is adds almost nothing. Watching the first reactions helps more. {.law}

If there were a recipe, a computer with enough data ought to learn it. People have tried.

A study published in 2016 used 852 million tweets with links from February 2015, by 51 million users, and what were then strong machine-learning methods. It scored how much of the variation could be explained: 0 is pure guesswork, 1 is getting everything right.

::: diagram dg-r2 keys=dg.r2
cap: Figure 9. How much of the variation in spread could be explained before posting. Drawn to scale; a full grey bar is 1. Figures from Martin and others (2016); 0.2 is an approximate figure in the paper.
aria: Four horizontal bars: content alone under 0.05, basic facts about the account about 0.2, with the account's past results 0.42, and the part of the data with the fullest information 0.48
content: Only the content and its topic
basic: Only basic facts about the account
past: Plus the account's past results
best: Same method, where data are fullest
note: a perfect score is 1
:::

Content alone scored under 0.05. Adding how the account had done before took it to 0.42, and the best result was 0.48. Putting in more about the content after that hardly helped. <span class="ev c">data analysis</span>

Is the missing half something we don't know yet, or something never fixed in advance? The authors answered with a simulation. Even with full knowledge of how appealing each item was and who posted it first, the explained share never reached 1. It was about 0.93 when all items were alike, and a modest difference between items brought it down to 0.60. Here is a smaller model in which that line can be worked out exactly.

::: lab ch9-model
model.title: You know everything. How much can you still not predict?
model.how: Each dot is one post. Across is the best forecast given its account and its appeal, up is what really happened, and a dot on the gold line is a perfect hit. Read the four numbers first. Then shrink the differences between accounts, and tick "Some sharers are big accounts too".
ctl.s: Differences between accounts
ctl.d: Differences between posts
ctl.r: Average R
ctl.k: Some sharers are big accounts too
btn.new: Another three hundred
s.none: none
s.v: {n} times
d.none: none
d.v: R from {a} to {b}
fixed: My settings: an account brings 2 direct shares on average, spread out log-normally; "times" compares an account at the edge of the top tenth with one at the edge of the bottom tenth; the content only affects R at each later step; when the box is ticked, sharers bring very uneven numbers. The four figures come from formulas and do not depend on these three hundred dots.
cv.aria: Scatter plot of forecast against result; dots scatter on both sides of the diagonal, and many lie at zero
cv.x: best forecast (shares)
cv.y: what happened
read.content: Explained by content alone
read.account: Explained by account alone
read.both: Explained by both
read.luck: Left to luck
say.high: Knowing both perfectly explains {b}. Nobody could have called the other {l}.
say.half: Even with everything known, {l} is luck. No forecaster, however clever, gets past this line.
say.low: When accounts are much alike, almost nothing can be foreseen: only {b} is explained.
:::

With the default settings the account alone explains {=ch9.acc}%, the content alone {=ch9.con}%, and perfect knowledge of both only {=ch9.both}%. Tick the box and that becomes {=ch9.bothk}%. These come from my settings and should not be matched one by one with the Twitter figures. What counts is the direction. Accounts differ enormously, so they are informative; differences in content drown in accidents along the way; and nobody can foresee a big account turning up halfway.

**After posting it is another matter.** A 2014 study took 150,000 Facebook photos that had been shared at least five times, looked only at those first five shares, and asked whether the number would double. A blind guess is right half the time; the model was right about 80% of the time, and the best clue was speed. The more shares it saw, the better it did. <span class="ev c">data analysis</span> But that is tracking, not prophecy, and photos that never got to five are not included.

So "will it take off?" and "it has taken off; will it keep going?" differ greatly in difficulty. If someone claims to know the answer to the first, ask them to write it down beforehand and wait.

How much is explained and how useful a forecast is are separate matters. To a platform handling billions of posts, a small edge is worth money. To someone posting once, it is no help. {.take}

## Who decides what you see now? {#ch10}

::: strings
toc: The frontier: who decides what you see
:::

Sharing used to need people. Recommendation systems can now deliver a post straight to those who don't follow you. Companies have published some of how this works, and outsiders can check very little of it. {.law}

What you saw used to depend on what the people you followed had passed on. Open many apps now and the first screen comes from strangers. Spreading has gained one extremely large "sharer": the platform itself. Here is what has been made public, by date. {#frp}

- **TikTok, June 2020.** The company said recommendations depend mainly on how users interact, on information about the video and on device settings. Accounts with many followers may get more views because their base is larger, but neither follower count nor past success is a direct factor. <span class="ev l">platform's account</span> {#f1}
- **TikTok, January 2023.** Forbes reported internal documents saying that staff could "heat" videos by hand, and that these made up around 1% to 2% of all daily video views. A company spokesperson acknowledged that it promotes some videos, and said that in the United States a few people approve them and they make up about 0.002% of videos in the recommendation feed. One figure counts views and the other counts videos, so they cannot be compared directly. <span class="ev l">press report and reply</span> {#f2}
- **Twitter, March 2023.** The company published part of its code and said that on average half of the recommended page came from accounts a user follows and half from others. In January 2026, now called X, it released code for a new system in which a model predicts whether you will like, reply or linger, and also whether you will block or report. The code has been updated since; the latest change I read was from October 2026. <span class="ev l">platform's account</span> {#f3}
- **Instagram, February 2025.** The company said a short video is first shown to a small group of non-followers it thinks will enjoy it, and then to more people if it does well, so follower count is not the only thing that matters. <span class="ev l">platform's account</span> {#f4}
- **Facebook, first quarter of 2026, United States.** 39.0% of views in the feed came from sources people were not connected to, through recommendations. <span class="ev l">platform's account</span> {#f5}

::: diagram dg-feed keys=dg.feed
cap: Figure 10. Where views in the Facebook feed came from, United States, January to March 2026. Drawn to scale, from figures published by Meta.
aria: One bar in five parts: friends 19.2%, groups joined 14.3%, pages followed 14.7%, sources not followed 39.0%, other 12.8%
friends: Friends
groups: Groups joined
pages: Pages followed
rec: Not followed, recommended
other: Other
:::

There have been measurements as well.

- **Ranking changes who gets seen.** Twitter kept nearly 2 million accounts on a feed sorted by time alone as a long-running experiment. Results published in 2021 showed the algorithm amplifying the mainstream political right more than the left in six of seven countries. It found no sign that the extremes were amplified more than moderates. <span class="ev d">experiment</span> {#g1}
- **More reactions do not mean that people want it.** In February 2023 researchers had 806 Twitter users compare the algorithm's choice with posts sorted by time. The algorithm boosted emotional posts hostile to the other political side, and users did not prefer the political posts it picked. <span class="ev d">experiment</span> {#g2}
- **Can a tree still be drawn?** The 2026 paper mentioned in chapter 4 warns that records hide who passed something to whom. <span class="ev c">data analysis</span> My own inference is that this gets harder still when much of what people see does not come from anyone they follow. {#g3}

What does this do to the earlier chapters? A recommendation system resembles a big account that could turn up at any moment: it looks at early reactions and decides whether to push. **Does that make early accidents matter more, or does it help good things to be found?** Both arguments make sense. I found no study that answers it in public for today's platforms.

Search is another route. Those readers already know what they want, and a page can gather them slowly for years. [[how-search-engines-rank-pages#ch1|"How Search Engines Rank Pages"]] follows that one.

All of this is as read on 23 and 24 December 2026. Companies' accounts may be incomplete or already out of date. When someone tells you what "the algorithm likes now", ask for the date and the source. {.take}

## What can you learn from viral hits? {#ch11}

::: strings
toc: What you can learn from viral hits
:::

Look only at hits and you will always find something they share. To know whether it did anything, look at those that had it too and went nowhere. {.law}

Someone studies five hits and finds that each asks a question in the first three seconds, has captions, and was posted in the evening. The article is called "Three Secrets of Viral Videos". Should you believe it?

First ask how many of the flops also began with a question. If half of all videos do, it is no great surprise that five hits happened to. And the more features you list, the more will match by accident.

::: lab ch11-model
model.title: Finding the secret where there is none
model.how: Each row is a feature and each column a post; a lit cell means the post has it. Hits are on the left, flops on the right. None of the features does anything. Gold rows are "what all hits have in common". Press "New hits" a few times.
ctl.h: Hits studied
ctl.m: Features compared
ctl.b: How common each feature is
btn.new: New hits
fixed: My settings: every feature is as common among hits as among flops, and features are unrelated. Real ones often come together, which would make coincidences arrive in bunches.
cv.aria: Two blocks of cells, hits on the left and flops on the right, equally lit; rows fully lit on the left are gold
cv.hit: hits
cv.flop: flops
leg.yes: has the feature
leg.full: every hit has it
leg.no: does not
read.found: False "secrets" this time
read.expect: Found on average
read.any: Chance of at least one
read.flop: Shared by all the flops too
say.found: Found {n} thing(s) that all {h} hits have in common, without exception. Every one is a coincidence.
say.none: No feature is shared by all of them this time. Try new hits, or compare more features.
:::

With the default settings, five hits and twenty features, there is a {=ch11.any}% chance of finding at least one "secret". With only three hits you find {=ch11.three} on average. Nothing does anything, and the article still writes itself.

This is **survivorship bias**: see [[numbers-lie#c3|the section on survivors in "Every Number Was True, and the Conclusion Was Still Wrong"]]. To find out whether a feature works, the best way is to add it or leave it out at random, as in [[how-we-know-what-causes-what#ch2|chapter 2 of "How Do We Know What Causes What?"]].

And after a hit? A 2025 study followed more than a thousand European news outlets on Facebook and YouTube from 2018 to 2023. Most viral events did not noticeably raise later engagement, and they seldom led to lasting growth. <span class="ev c">data analysis</span> Part of the reason is ordinary. After something exceptionally good, the next is likely to be less so, which is [[numbers-lie#c1|regression to the mean]].

So how might you read the numbers of one post? {#useP}

{.qs}
- **Ask what is being counted.** Views, likes, shares and depth are four different things (chapters 1 and 4). {#q1}
- **Look for the largest single broadcast.** A sudden jump usually has a big account, a news outlet or a recommendation behind it. How much is left without it (chapter 4)? {#q2}
- **Don't judge by one result.** Of things that are equally good, most get nobody and an occasional one gets huge. The median of many posts tells you more than the best one (chapters 2 and 3). {#q3}
- **When you meet a recipe, ask three questions.** How many flops did the same? Was it said before or after? Has it been tried again somewhere else (chapters 6 and 11)? {#q4}
- **Don't take a high count as proof of quality.** Counts also grow on their own (chapter 5). {#q5}
- **Stop for a moment before you share.** Many people passing on one source is not a lot of evidence (chapter 7). {#q6}

In a sentence: going viral usually takes some appeal, one large broadcast and a great deal of luck. The first can be improved with patience; the other two are mostly out of the poster's hands. If something did not take off, that does not show it was no good. {#sum .sum}

If your real question is whether anyone needs the thing, its reach cannot answer it; that takes another kind of evidence. Nor does any of this say that effort is wasted. Better content does raise R. You just cannot see it in a single result. For what that evidence looks like, see [[will-anyone-want-it#ch4|Minimum Viable Products and A/B Tests, chapter 4]]. {.take}

::: footer
**Sources.** Size and shape of cascades: Goel, Watts and Goldstein (EC 2012); Goel, Anderson, Hofman and Watts (Management Science 2016); DeVerna and others (arXiv 2410.21554, revised 2026). Random sample of YouTube: McGrady and others (2023), figures from Zuckerman's account. Influence of accounts: Bakshy and others (WSDM 2011); Cheng and others (WWW 2014). Reproduction number of a topic: Cinelli and others (Scientific Reports 2020). Music experiments: Salganik, Dodds and Watts (Science 2006); Salganik and Watts (2008); van de Rijt (AJS 2019); Muchnik and others (Science 2013). Emotion: Berger and Milkman (JMR 2012); Berger (2011); Prowten and others (2024); Heimbach and Hinz (2016); Brady and others (PNAS 2017); Burton and others (2021); Brady and others (PNAS Nexus 2025); Robertson and others (2023); Mukherjee and others (2022). False news: Vosoughi, Roy and Aral (Science 2018); Juul and Ugander (PNAS 2021); Altay and others (2023, 2026). Repeated exposure: Romero and others (WWW 2011); State and Adamic (CSCW 2015); Ugander and others (PNAS 2012); Eckles and others (2024). Prediction: Martin and others (WWW 2016). Recommendation: statements by TikTok (2020), Twitter (2023), X (2026), Instagram (2025) and Meta (first quarter of 2026); Forbes (20 January 2023, read as republished by Forbes Australia); end of free access to Twitter data: Tech Policy Press (6 February 2023); Huszár and others (PNAS 2021); Milli and others (PNAS Nexus 2025). After a hit: Sangiorgio and others (Scientific Reports 2025). For some papers only the abstract was read, among them Juul and Ugander, van de Rijt, and Brady and others; BRIEF.md lists each one with its address.

**Models.** Chapters 2 and 3: a branching process, with the distribution of totals worked out exactly by the Otter-Dwass formula. Chapter 4: average steps between any two people, from the number on each branch. Chapter 5: the same choice rule as chapter 7 of "How Small Choices Become Big Patterns", for two songs, followed exactly person by person. Chapter 9: the variation in shares split by formula into account, content and luck. Chapter 11: chances of independent events. All settings are mine. Written with Claude Code (claude-opus-5-6); no human expert has reviewed it.
:::
