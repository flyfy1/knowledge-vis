---
lang: en
---

::: strings
docTitle: Attention · Every Word Decides Where to Look
back: ← Knowledge Graph
pageTitle: Attention · Every Word Decides Where to Look
tagline: "What does “it” point to in a sentence? Chatbots deal with such questions through a calculation called attention. Here you follow it with pencil and paper: the numbers are small, and every new word is explained where it first comes up."
navLabel: Step navigation
languageLabel: Language
category: Computing & AI
stage: University
foot: First written with Claude Sonnet; rewritten in December 2026 with Claude Opus 5.6 · not checked by a human expert · the numbers of the example are invented
tok0: cat
tok1: chased
tok2: ball
tok3: it
tok4: tired
f0: alive
f1: named thing
f2: event
f3: stand-in
f4: rolls
g0: living creature
g1: rolling thing
hWord: Word
hSum: Sum
hScore: Score
hShare: Share
hTotal: Total
:::

## How does a word decide whom to look at? {#step0 h2=s0t}

::: strings
nav0: 0 Query, key, score
:::

Step 0 · Query, key and score {#s0k .step-kicker i18n=text}

Read this sentence: “The cat chased the ball until it got tired.” What does “it” point to? You looked back, weighed the cat against the ball, and chose the cat. {#s0a .explain}

A computer has a problem here. For a computer, every word is a list of numbers, and the list for “it” says nothing about a cat. The word stays empty until something from the rest of the sentence is added to it. **Attention** is the calculation that fetches this something, with plain arithmetic. “It” gives every word read so far a score, turns the scores into shares that add up to 100%, and takes in that much of each word’s content. {#s0a2 .explain}

This page works all of that out for this one sentence, with numbers small enough to check on paper. The steps of the calculation are the ones real models use. **The numbers are invented**: every list and table of the example was set by hand so that it stays readable. In a real model, training finds them. {#s0b .explain}

To keep the sums short we follow only five words: cat, chased, ball, it, tired. A chatbot reads from left to right. By the time the word “it” comes up, only “cat”, “chased”, “ball” and “it” have been read. “Tired”, the word that settled the matter for you, is still to come. So the model has to bet: on which earlier word? (Real models cut text into **tokens**, which are whole words or pieces of words. Here one token is one word.) {#s0c .explain}

One word, three jobs {#s0h0 .sub tag=h3 i18n=text}

Every word in the sentence has three jobs, and each job has a name. A word asks: “it” is looking for whatever it stands for. What a word is looking for is its **query**. A word can be found: “cat” shows a label, “I am alive, and I am a named thing”. This label is its **key**. And a word gives: when “it” looks at “cat”, it takes away what the cat has to say. This content is its **value**. {#s0r .explain}

Think of a library. The query is what you ask for, the key is what is printed on the spine of a book, and the value is what is inside. Every word does all three jobs, so “cat” also asks and “it” also has a label. Papers shorten the names to Q, K and V. This step is about queries and keys; values follow in step 2. {#s0r2 .explain}

A word becomes a list of numbers {#s0h1 .sub tag=h3 i18n=text}

Arithmetic needs numbers, so every word is given a list of them. A list of numbers in a fixed order is called a **vector**. Each place in the list always stands for the same thing. Ours has five places, and each answers a yes-or-no question: 1 for yes, 0 for no. Real lists have hundreds or thousands of places, and most of them have no meaning that anyone can name. [[embeddings#step0|Word Embeddings]] shows where such lists come from. {#s0d .explain}

::: html step0-1
s0factCap: The five facts about each word (invented)
:::

Look at the row of “it”. All it says is “I stand in for another word”. Attention will fill in the rest. {#s0d2 .explain}

The key: what a word shows to others {#s0h2 .sub tag=h3 i18n=text}

Each word holds up a small label by which the other words can judge it. This label is its **key**, written k. In our example the key simply repeats the first four facts. The cat’s key is (1, 1, 0, 0): alive, a named thing, not an event, not a stand-in. The fifth fact, “rolls”, is not on the label. It returns in step 2, as part of what the ball hands over. {#s0e .explain}

The query: what a word is looking for {#s0h3 .sub tag=h3 i18n=text}

The word that is asking has a wish list with the same four places. This is its **query**, written q. A plus means “welcome”, a minus means “unwelcome”, and a larger number means a stronger wish. For “it” we chose (2, 2, −2, 0). Something alive would be welcome (2), so would a named thing (2), an event is unwelcome (−2), and whether the other word is itself a stand-in does not matter (0). {#s0f .explain}

::: html step0-2
s0kqCap: Four keys, and the query of “it” (invented)
s0key0: key of cat
s0key1: key of chased
s0key2: key of ball
s0key3: key of it
s0qry: query of it
:::

The score: how well does the label fit the wish? {#s0h4 .sub tag=h3 i18n=text}

Go through the four places one by one. In each place, multiply the wish by what the label says. Then add the four results. Multiplying does exactly what we want: a wish earns points only where the label has a 1, a 0 on either side adds nothing, and an unwelcome feature costs points. This “multiply place by place, then add” is called the **dot product**, and it is written with a dot. {#s0g .explain}

::: html step0-3
s0sq: the query, the wish list of the word that is asking
s0sk: the key, the label of the word being looked at
s0s1: the first place of the query (“alive”). A small number names the place, and two letters side by side are multiplied. The same goes for places 2, 3 and 4.
s0sr: the score, a plain number without a unit. The larger it is, the better the label fits the wish.
:::

Where this comes from: the dot product is a definition, the name mathematics gives to this recipe. Using it as the score was a choice of the people who built the model. We follow the 2017 paper on the Transformer, listed under Sources in step 7. {#s0src .explain}

::: html step0-4
s0workCap: “It” scores the four words it has read; its query is (2, 2, −2, 0)
:::

The cat fits best with 4 points, because it meets both wishes. The ball is a named thing but not alive, so it gets 2. “Chased” is an event and falls below zero. If every wish were twice as strong, every score would double. {#s0i .explain}

::: html step0-5
s0labT: "Try it: change what “it” is looking for"
s0labH: "Press − or + to change the four wishes. The table multiplies them by each word’s key. Two things to try: set “alive” to 0, and see who draws level with the cat; then set “stand-in” to 2."
s0reset: Back to (2, 2, −2, 0)
:::

::: strings
s0wishA: "{f}: wish {v}"
s0less: "less {f}"
s0more: "more {f}"
s0tabC: Wish × label in each place, then the sum
s0ro1: "With the query ({q}), the highest score is <b>{s}</b>, for “<b>{w}</b>”."
s0roN: "With the query ({q}), these words share the highest score of <b>{s}</b>: <b>{w}</b>."
listSep: ", "
:::

The same score, drawn as arrows {#s0h5 .sub tag=h3 i18n=text}

This part shows the same score from another side. You can skip it: no later step needs the angle. A list of two numbers can be drawn as an arrow: the first number says how far to go right, the second how far to go up. The keys of the cat and the ball have 0 in the last two places, so for these two words the first two places are all that counts. The query of “it” becomes the arrow (2, 2), the cat’s key (1, 1) and the ball’s key (0, 1). In the picture, the dot product answers the question: how long are the two arrows, and how much do they point the same way? {#s0j .explain}

::: html step0-6
s0gq: "the length of the query’s arrow, by Pythagoras: √(2² + 2²) = √8 ≈ 2.83"
s0gk: "the length of the key’s arrow: √(1² + 1²) = √2 ≈ 1.41 for the cat, and 1 for the ball"
s0gt: "theta, the angle between the two arrows: 0° for the cat, 45° for the ball"
s0gc: "the cosine, a number that depends only on the angle: 1 when the arrows point the same way, 0.71 at 45°, 0 at a right angle, −1 when they point in opposite directions"
:::

Where this comes from: it can be worked out here. Put the two arrows head to tail; the arrow from start to end is q + k. Pythagoras gives the square of its length, and multiplying out place by place turns that into |q|² + |k|² + 2 × (q · k). Now turn the whole picture. No length changes, so q · k cannot change either. Turn it until the key lies flat, pointing right: the key is then (|k|, 0), and the query is (|q| × cos θ, |q| × sin θ), because the cosine is defined as the part of an arrow of length 1 that points right, and the sine as the part that points up. Multiply place by place and add: |q| × cos θ × |k| + 0. {#s0src2 .explain}

For the cat this gives 2.83 × 1.41 × 1 ≈ 4, and for the ball 2.83 × 1 × 0.71 ≈ 2: the same scores as before. Longer arrows raise a score and a wider angle lowers it. To compare words by their angle alone, see [[embeddings#step1|Word Embeddings, step 1]]. {#s0l .explain}

::: html step0-7
s0arrT: "Try it: turn the query"
s0arrH: "Turn the query arrow and watch the two scores. At 90° the cat and the ball draw level. At 135° the query is at a right angle to the cat’s key, and the cat’s score is 0."
cv0: The query of it as an arrow, with the keys of cat and ball, and bars for their two scores
s0rotL: "Direction of the query:"
s0mulL: "Length of the query:"
s0areset: Back to 45°
:::

::: strings
s0Q: query of “it”
s0Bars: Score = query · key
s0aro: "Cat: {lq} × 1.41 × {cc} = <b>{sc}</b>. Ball: {lq} × 1 × {cb} = <b>{sb}</b>. (Length of query × length of key × cosine. The factors are shown rounded.)"
:::

## How do scores become shares of attention? {#step1 h2=s1t}

::: strings
nav1: 1 Scores to shares
:::

Step 1 · From scores to shares {#s1k .step-kicker i18n=text}

“It” now has four scores: cat 4, chased −2, ball 2, it 0. How much of its attention should each word get? We want shares: none below zero, all together exactly 1 (that is, 100%), and a higher score must mean a larger share. It takes three moves. {#s1a .explain}

First move: divide every score by 2 {#s1h1 .sub tag=h3 i18n=text}

The more places the lists have, the further apart the scores drift. Dividing by the square root of the number of places cancels that. Our queries and keys have 4 places, and √4 = 2, so 4, −2, 2, 0 become 2, −1, 1, 0. Why it has to be the square root is the subject of [[#step4|step 4]]. {#s1b .explain}

Second move: make every number positive {#s1h2 .sub tag=h3 i18n=text}

Nobody can be given a share of −1. So we use each score as a power of the number **e**, a fixed number of about 2.718. Then e² is e × e, that is 2.718 × 2.718 ≈ 7.39, and e¹ is e itself. Each step down divides by e once more, so e⁰ is 1, and below zero it goes on in the same way: e⁻¹ = 1 / 2.718 ≈ 0.37. {#s1c .explain}

::: html step1-1
s1eCap: Every power of e is positive
s1eH: x
s1eR: e to the power of x
:::

Why powers? The result is always above zero. And each extra point multiplies it by the same 2.72, wherever you start. So only the lead over the other words counts, not how high the scores are as a whole. {#s1d .explain}

Third move: divide by the total {#s1h3 .sub tag=h3 i18n=text}

Add the four results: 7.39 + 0.37 + 2.72 + 1 = 11.48. Each word’s share is its own number divided by this total. {#s1f .explain}

::: html step1-3
s1workCap: The shares of “it”, from score to percentage
:::

The same three moves in one line, for any word and any number of words: {#s1f2 .explain}

::: html step1-2
s1sj: "the number of the word being looked at: here 1 is cat, 2 is chased, 3 is ball and 4 is it"
s1ss: the score of word j from step 0
s1sd: "how many places a query or a key has. Here d = 4, so √d = 2."
s1se: the fixed number 2.718…
s1sn: "how many words “it” may look at: here 4. The dots mean “and so on up to the last word”."
s1sw: "the share of word j, a number between 0 and 1. The top of the fraction is this word’s own number; the bottom is the total over all words."
:::

Where this comes from: it is a definition, put together from the three moves above. Other recipes would also give shares that add up to 100%; this one, with the division by √d, is taken from the 2017 Transformer paper. The number e is a convention too. Any number above 1 would work, but with e the rule for small pushes in step 4 has no extra factor. {#s1src .explain}

“It” gives the cat 64.4% of its attention and the ball 23.7%. These shares are usually called **attention weights**, and the three moves without the division by √d are called **softmax**: a soft version of “the maximum takes all”. When one score rises, its share grows and all the others shrink, because the total stays at 100%. The last layer of many neural networks uses the same recipe to turn scores into probabilities; see [[what-a-neural-network-is#ch5|What Is a Neural Network?, chapter 5]]. {#s1g .explain}

Why not simply take the winner? {#s1h4 .sub tag=h3 i18n=text}

First, because this is a bet. The sentence could still go on “… until it rolled under the sofa”. Second, because of training. A model learns by changing its numbers a little and following whatever makes the result better ([[gradient-descent#step0|Gradient Descent]]). If the winner took everything, a small change would do nothing at all, until the ball suddenly overtook the cat and everything flipped. With shares, every small change shows up as a small change in the result. {#s1i .explain}

::: html step1-4
s1labT: "Try it: sharpen the shares, or shift all scores"
s1labH: "Two controls that the formula above does not have. The <b>sharpness</b> multiplies the four halved scores before they become powers of e; 1 is the normal setting. The <b>shift</b> then adds the same number to all four."
s1bL: "Sharpness:"
s1cL: "Shift:"
s1reset: Back to normal
:::

::: strings
s1hz: x
s1tabC: "x = halved score × sharpness + shift"
s1ro: "Sharpness {b}, shift {c}: the total is {tot}, and the cat’s share is <b>{cat}</b>. {note}"
s1n0: At sharpness 0 every word gets the same share, whatever its score.
s1n1: This is the normal setting.
s1n2: Sharpness 2 undoes the division by 2.
s1nc: The shift changes the powers of e and the total by the same factor, so no share moves.
s1nlo: Below 1, the shares move closer together.
s1nhi: Above 1, the leader takes more.
:::

A chatbot’s “temperature” setting works in the same way when it picks its next word: temperature is 1 divided by the sharpness. See [[llm-sampling#step1|How an LLM Writes Word by Word, step 1]]. {#s1l .explain}

## How do shares become the word’s new content? {#step2 h2=s2t}

::: strings
nav2: 2 Value and blend
:::

Step 2 · The value and the weighted sum {#s2k .step-kicker i18n=text}

“It” knows how much to look at each word. What does it take away with it? Not the key: that is only the label, the print on the book’s spine. Every word also has a third list, its **value**, written v: the content that the word hands over, the inside of the book. This is what “it” takes. {#s2a .explain}

In our example a value has two places: how much the word speaks of a living creature, and how much of something that rolls. “Chased” hints at a bit of both. “It” has nothing to give. A value may have a different length from a key, because the two are never multiplied with each other. {#s2b .explain}

::: html step2-1
s2valCap: The values (invented)
s2val0: value of cat
s2val1: value of chased
s2val2: value of ball
s2val3: value of it
:::

Take from each according to its share {#s2h1 .sub tag=h3 i18n=text}

The question now is: if “it” takes 64.4% of the cat’s content, 3.2% of the content of “chased” and so on, what does it end up with? Multiply each value by its share, then add everything up, place by place. This is a **weighted sum**. {#s2c .explain}

::: html step2-3
s2workCap: The output of “it”, place by place
s2place: Place
s2out: Output
:::

The same in one line, for any number of words: {#s2c2 .explain}

::: html step2-2
s2sw: "the share of word j from step 1, for example 0.644 for the cat"
s2sv: "the value of word j, for example (4, 0) for the cat. A share times a list multiplies every place of the list."
s2ss: "the capital Greek letter sigma, short for “add this up for every word j”"
s2so: "the output: the new content for the word that asked, a list as long as a value"
:::

Where this comes from: it is the definition of a weighted sum. That a word’s new content should be this sum is again the design of the 2017 paper. {#s2src .explain}

The output for “it” is (2.61, 0.98). A word that said nothing about itself now says: probably a living creature, possibly something that rolls. That is this calculation’s answer to the opening question. “It” does not get the word “cat” as an answer. It gets a mixture in which the cat dominates. If the cat’s share grew, the mixture would move closer to the cat’s own value (4, 0). It can never go beyond the values themselves: shares are never negative and add up to 1, so each place of the output lies between the smallest and the largest value, here between 0 and 4. {#s2d .explain}

::: html step2-4
s2labT: One word, from its question to its answer
s2labH: "Press “Next” and follow the calculation one move at a time. It starts with “it”; you can then let another word ask. Each word sees only itself and the words before it."
s2pickL: The word that is asking
s2back: Back
s2next: Next
s2end: To the end
s2reset: Start again
cv2: The values as arrows from the origin, and the shares of them laid head to tail up to the output
s2cvCap: Thin arrows are the values. Thick arrows are the shares taken from them, laid head to tail; the white dot is the output. Going right means “living creature”, going up means “rolling thing”.
:::

::: strings
s2lq: query
s2lk: key
s2lp: product
s2colS: Score
s2colH: ÷ 2
s2colE: eˣ
s2colW: Share
s2b0: "The query of “{w}”: what it is looking for. It will compare it with the keys of {list}."
s2b0one: "The query of “{w}”. It is the first word, so the only key it can compare it with is its own."
s2b1: "“{a}” looks at “{b}”: multiply place by place and add. <b>{sum} = {s}</b>."
s2b2: "Divide every score by √4 = 2."
s2b3: "Raise e to each of these numbers. Together they make <b>{tot}</b>."
s2b4: "Divide each by the total {tot}. The largest share goes to “<b>{b}</b>”: <b>{p}</b>. (Shares are rounded, so they can miss 100% by 0.1.)"
s2b5: "Take from each value its share: {list}."
s2b6: "Add these up, place by place. The output of “{w}” is <b>({ox}, {oy})</b>."
s2prog: "Move {i} of {n}"
s2cvOut: output
s2cvV: value
:::

Where do the three lists come from? {#s2h2 .sub tag=h3 i18n=text}

Nobody writes a query, a key and a value for every word. The model has one table for each of the three kinds of list, and every word’s own list x goes through all three tables. {#s2e .explain}

::: html step2-5
s2tx: "the word’s own list, here the five facts from step 0"
s2tq: "the query table: one row for each fact, saying what a word with this fact looks for. W stands for “weights”, the numbers that training sets."
s2tk: "the key table: what a word with this fact shows"
s2tv: "the value table: what a word with this fact hands over"
s2tm: "multiply each row of the table by the matching number in x, then add up the rows. With 1s and 0s that means: take the rows of the facts the word has, and add them."
:::

Where this comes from: x · W is a definition, the usual way to multiply a list by a table. Making q, k and v with three separate tables is the design of the 2017 paper. The numbers in our tables are our own. {#s2src2 .explain}

::: html step2-6
s2tabCap: The three tables of the example (invented). The columns are the places of each list, in the same order as before. The marked row is the one “it” uses.
s2fact: Fact
s2colQ: query
s2colK: key
s2colV: value
:::

“It” has a single fact, “stand-in”, so its query is that row: (2, 2, −2, 0). The cat has two, “alive” and “named thing”, so its query is (0, 0, 0, 2) + (0, 0, 2, 0) = (0, 0, 2, 2), and its value is (4, 0) + (0, 0) = (4, 0). Tables of numbers like these are called **matrices**, and [[linear-transform#step0|Linear Map]] shows what multiplying by one does to an arrow. {#s2f .explain}

The tables stay the same for every word and every sentence. The shares do not: they are worked out afresh each time. That is the point of attention. How strongly two words are connected depends on what stands in the sentence. {#s2g .explain}

## What happens when every word asks at once? {#step3 h2=s3t}

::: strings
nav3: 3 Whole sentence, mask
:::

Step 3 · The whole sentence and the mask {#s3k .step-kicker i18n=text}

So far only “it” has asked. In a model every word asks, each with its own query. Write the shares into a grid with one row for each word that asks and one column for each word it looks at. This grid is called the **attention matrix**. Every row adds up to 100%. {#s3a .explain}

Why must a word not look ahead? {#s3h1 .sub tag=h3 i18n=text}

A chatbot is trained by guessing the next word. If “ball” could look at the words after it, the answer would be lying on the table. So each word may look only at itself and at the words before it. This rule is the **causal mask**. {#s3b .explain}

It is applied before the softmax. The score of every later word is replaced by −∞, “minus infinity”, which is lower than any number. The further down a score goes, the closer its power of e comes to 0, and for −∞ it counts as exactly 0. So a later word gets a share of 0, and the remaining shares still add up to 100%. The first word can see only itself and gives itself 100%. {#s3c .explain}

Not every model needs the mask. BERT (Bidirectional Encoder Representations from Transformers, 2018; step 5 says what a Transformer is), for example, does not write from left to right, and its words may look in both directions. {#s3c2 .explain}

::: html step3-1
s3labT: The attention matrix, row by row
s3labH: "Each row is a word that asks. Tap a cell to see how its number comes about. “Clear” and then “Next word” fill the grid in the order in which a chatbot reads. Then switch the mask off, and every word also sees the later ones."
s3clear: Clear
s3next: Next word
:::

::: strings
s3tabC: Rows ask, columns are looked at. Shares in %.
s3MaskOn: "Mask: on"
s3MaskOff: "Mask: off"
s3cell: "“{a}” looks at “{b}”: score {s}, halved {h}, e to that power {e}. Divided by the row’s total of {tot}: <b>{p}</b>."
s3cellM: "“{a}” may not look at “{b}”, which comes later. Its score becomes −∞, its power of e becomes 0, and so does its share."
s3cellA: "{a} looks at {b}: {p}"
s3empty: "The grid is empty. Press “Next word”: “{w}” will be read first."
s3ro: "{n} of 5 rows filled. “{w}” spreads its 100% over {k} words and looks most at “<b>{top}</b>”, with <b>{p}</b>."
s3ro1: "{n} of 5 rows filled. “{w}” sees only itself, so it gets its own 100%."
s3roT: "{n} of 5 rows filled. “{w}” spreads its 100% over {k} words. Its largest share is <b>{p}</b>, and these words each get it: <b>{top}</b>."
:::

Switch the mask off and “it” also sees “tired”, which is alive but also an event: 2 − 2 = 0 points. That adds e⁰ = 1 to the total, and the cat’s share falls to 7.39 / 12.48 = 59%. In the other direction, the cat’s query (0, 0, 2, 2) gives 2 points each to “chased”, “it” and “tired”, and none to “cat” and “ball”. Halved, that is 1 and 0, and the powers of e are 2.72 and 1. So “it” gets 2.72 / (3 × 2.72 + 2 × 1) = 27% from the cat. Attention is not mutual, because a word’s query and its key come from different tables. {#s3d .explain}

The formula that everyone quotes {#s3h2 .sub tag=h3 i18n=text}

In papers, all of this fits on one line. It asks: what is the output of every word in the sentence at once? Nothing in it is new. The capital letters are the lists of all words, stacked into tables. {#s3e .explain}

::: html step3-2
s3sq: "all queries, one row for each word: here 5 rows of 4 numbers"
s3sk: "all keys, stacked in the same way: 5 rows of 4 numbers"
s3sv: "all values: 5 rows of 2 numbers"
s3st: "every query times every key, which gives 5 × 5 = 25 scores in one table. The small T means “transposed”: K is turned on its side, so that its keys stand upright and each row of Q can be multiplied by them."
s3sd: "the square root of the number of places in a key. d<sub>k</sub> is our d with a reminder that it belongs to the key: √4 = 2."
s3ss: "raise e to each number, then divide by the total of the row. With a mask, the −∞ are put in just before this."
s3so: "multiply the shares by the values and add up: the weighted sum. The result has 5 rows of 2 numbers, one output for each word."
:::

Where this comes from: it is equation 1 of the 2017 paper, a definition the authors chose. You have already worked through each part of it: the scores in step 0, the shares in step 1 and the sum in step 2. {#s3src .explain}

Row 4 of this calculation is the one you have followed by hand: scores 4, −2, 2 and 0 for the words it may see, −∞ for “tired”, shares of 64.4%, 3.2%, 23.7%, 8.7% and 0%, and the output (2.61, 0.98). Because queries, keys and values all come from the same sentence, this is called **self-attention**. In translation, the queries of one sentence can also look at another; see [[how-machine-translation-works#ch5|How Does Google Translate Work?, chapter 5]]. {#s3f .explain}

The grid also shows the price. Five words need 25 scores, and 1,000 words need 1,000 × 1,000 = 1,000,000. Ten times the text means a hundred times the scores. While writing, a chatbot also keeps the keys and values of all earlier words, so that it need not work them out again. This store is called the KV cache, for “key” and “value”, and [[how-hybrid-attention-remembers|How Hybrid Attention Models Remember]] is about ways to keep it small. {#s3g .explain}

## Why divide by the square root of d? {#step4 h2=s4t}

::: strings
nav4: 4 Why divide by √d
:::

Step 4 · Why divide by √d {#s4k .step-kicker i18n=text}

In step 1 we divided every score by 2, the square root of the 4 places in a key. Two questions were left open. Why divide at all? And why by the root, and not by 4? {#s4a .explain}

Without the division, the winner takes nearly everything {#s4h1 .sub tag=h3 i18n=text}

Use the scores 4, −2, 2 and 0 as they are. For the power of 4, multiply e² by itself: 7.39 × 7.39 ≈ 54.6. For −2, divide 1 by e²: 1 / 7.39 ≈ 0.14. With e² = 7.39 and e⁰ = 1, the total is 63.13. {#s4b .explain}

::: html step4-1
s4rawCap: The shares of “it” without and with the division by 2
s4noDiv: Without
s4withDiv: With ÷ 2
:::

With 4 places that would still be tolerable. With longer lists it gets worse, because the scores drift further apart. How far? {#s4c .explain}

Why the root? Toss a coin for every place {#s4h2 .sub tag=h3 i18n=text}

Suppose the lists are still pure chance, as they are before training. Say that in each place, wish times label comes out as +1 or −1, like the toss of a coin. The score is the sum of these tosses. With 4 places there are 2 × 2 × 2 × 2 = 16 equally likely results: {#s4d .explain}

::: html step4-2
s4coinCap: All 16 results of four tosses
s4score: Score
s4ways: How many of the 16
s4sq: Score squared
:::

Only one of the 16 results gives 4: plus, four times in a row. A score of 2 needs exactly one minus, and that minus can fall on any of the 4 places, so there are 4 ways. {#s4d2 .explain}

How far from 0 is a score, typically? A plain average would be 0, because plus and minus cancel. So square the scores first, which removes the minus signs. Then take the average and undo the squaring with a root: {#s4e .explain}

::: html step4-3
:::

The answer is 2, which is √4. This typical distance is called the **standard deviation**. {#s4f .explain}

What does a fifth toss change? Take a score of 2: it becomes 3 or 1. The squares are 9 and 1, and their average is 5, exactly 1 more than 2² = 4. The same happens at every score s, because (s + 1)² and (s − 1)² average to s² + 1. So each toss adds 1 to the average square. After d tosses the average square is d, and undoing the square gives a typical distance of √d. That is the whole derivation for coin tosses. The 2017 paper states the same result, d, for any independent random numbers with average 0 and average square 1. {#s4f2 .explain}

In numbers: 4 places give 2, 16 give 4, 64 give 8 and 256 give 16. Four times as many places only double the typical score, because most plus and minus steps cancel out. {#s4f3 .explain}

So dividing by √d brings the typical score back to 1 at every length. Dividing by d itself would go too far: with 256 places a typical score would shrink from 16 to 16 / 256 = 0.06, and all words would get almost the same share. {#s4g .explain}

Why is a runaway winner bad for training? {#s4h3 .sub tag=h3 i18n=text}

Training pushes scores a little and watches what changes. Try it on the table of step 1: raise the cat’s halved score from 2 to 2.1. Its power of e grows from 7.39 to 8.17 (a calculator gives e to the power of 2.1), the total from 11.48 to 12.26, and its share from 64.4% to 8.17 / 12.26 = 66.6%. The push was felt. {#s4h0 .explain}

There is a shortcut for this. A share w moves by about the push times w × (1 − w). The w is the word’s share now, and 1 − w is what the other words still hold: it can grow only by taking from them. For the cat this is 0.644 × 0.356 = 0.23, so a push of 0.1 moves the share by about 0.023, or 2.3 points, close to what we just found. {#s4hs .explain}

Where this comes from: it can be worked out from the fraction in step 1. Call the cat’s own number A and the total T, so w = A / T. A small push p multiplies A by about 1 + p (for 0.1 the exact factor is 1.105). So A and T both grow by p × A. Of this extra amount, the cat would already have received the share w if nothing had changed in the split. What is new for the cat is the rest, p × A × (1 − w). Divide by the total T: p × w × (1 − w). (The total has grown a little as well, which is why it is “about”.) {#s4hd .explain}

If a word already holds a share of 0.999, w × (1 − w) is only 0.999 × 0.001 ≈ 0.001, and the same push moves it by only 0.0001. Training then has almost nothing to follow. [[backpropagation#step4|Backpropagation, step 4]] shows the same fading in networks with many layers. {#s4h .explain}

::: html step4-4
s4labT: "Try it: longer and longer lists"
s4labH: "A query meets 8 keys. Every place of every list is +1 or −1 by the toss of a coin. Each line adds up one key’s products from the first place to the last, and where it ends is that key’s score. Make the lists longer, and draw again a few times."
cv4: Running scores of eight keys, place by place, between dashed curves for plus and minus the square root, and the shares of the eight keys with and without the division
s4eL: "Places in each list:"
s4again: Draw again
s4reset: Back to 4 places
:::

::: strings
s4cvA: "Running score of 8 keys; dashed: ±√places"
s4cvB: Shares without the division
s4cvC: Shares after ÷ √d
s4cvX: places added up
s4roT: "With {d} places, √d = {r}. Over 400 draws the typical score was <b>{sp}</b>. The largest of the 8 shares was <b>{raw}</b> on average without the division and <b>{sc}</b> with it. Its reaction to a small push, w × (1 − w), was {gr} without and {gs} with it."
s4roT1: "With 1 place, √1 = 1, so the division changes nothing: the largest of the 8 shares was <b>{raw}</b> on average over 400 draws."
:::

In the 400 draws of the lab with 256 places, the largest share averages 94% without the division and 37% with it. This is a model of the start, before training: a trained model’s lists are no longer coin tosses. The authors who introduced the division in 2017 argued in just this way, and wrote that they *suspect* this to be the reason why unscaled scores did worse with long lists. {#s4i .explain}

## Why use several heads? {#step5 h2=s5t}

::: strings
nav5: 5 Several heads
:::

Step 5 · Several heads {#s5k .step-kicker i18n=text}

“It” may need to know more than one thing: whom it stands for, and also what is going on. But there is only one 100% to give away, and any attention the cat gets is lost to “chased”. So a model runs the whole calculation several times side by side, each time with different tables. Each of these runs is called a **head**. {#s5a .explain}

Everything up to here was head 1. We now give the example a second head. Its query table says something else: a stand-in looks for an event, with the query (0, 0, 4, 0). (To keep it short, both heads use the same keys and values. In a real model each head has its own three tables.) {#s5b .explain}

::: html step5-1
s5workCap: Head 2, the shares of “it” (invented query; rounded, so they add up to 99.9)
:::

Head 2 looks mostly at “chased”. Its output is worked out as in step 2: the first place is 0.096 × 4 + 0.711 × 1 = 1.10, and the second is 0.711 × 1 + 0.096 × 4 = 1.10. In words: something alive and something rolling are both involved. {#s5c .explain}

How do two answers become one? Put them end to end, then send them through one more table: {#s5d .explain}

::: html step5-2
s5sh: "the number of heads: 2 in our example"
s5s1: "the output of the first head, here (2.61, 0.98); for the second it is (1.10, 1.10)"
s5sc: "short for “concatenate”: write the outputs one after another. Here that gives (2.61, 0.98, 1.10, 1.10)."
s5so: "the output table, also set by training. It works like the tables in step 2, mixes the answers of the heads and brings the result back to the length of the word’s own list. We leave its numbers out."
:::

Where this comes from: this too is a definition from the 2017 paper, the authors’ design for joining the heads. {#s5src .explain}

Why back to that length? Because the result is then added to the word’s own list. The word stays what it was and gains what it has found out. The Transformer, the design of 2017 on which today’s chatbots build, used lists of 512 places and 8 heads with keys of 64 places: 8 × 64 = 512. So there each score was divided by √64 = 8. {#s5e .explain}

::: html step5-3
s5labT: Two heads side by side
s5labH: "Choose a word that asks. Both heads look at the same words, each with its own query."
:::

::: strings
s5h: "Head {i} · query ({q})"
s5ro: "“{w}”: head 1 gives ({a}), head 2 gives ({b}). Put end to end: <b>({a}, {b})</b>."
s5one: "“{w}” is the first word and sees only itself, so both heads give the same: end to end that is <b>({a}, {b})</b>."
:::

Do real heads have such clear jobs? Some do. In 2019 Kevin Clark and colleagues examined BERT, a trained language model. One of its heads, when it came to a pronoun, looked at the right earlier mention in 64% of cases; always choosing the nearest mention was right in 29%. They also found that heads in the same layer often do much the same thing. {#s5f .explain}

## Does attention notice the order of the words? {#step6 h2=s6t}

::: strings
nav6: 6 Word order
:::

Step 6 · Word order {#s6k .step-kicker i18n=text}

Turn the sentence around: “The ball chased the cat until it got tired.” The scores of “it” depend only on its query and on the keys, and none of them says where a word stands. So the cat still gets 4 and the ball still gets 2. The sum has the same terms in a different order, and the output is again (2.61, 0.98). On its own, the calculation of steps 0 to 2 cannot tell the two sentences apart. (The mask brings in a little order, because it decides which words are visible. It does not order the visible ones.) {#s6a .explain}

The remedy is to bring each word’s position into the calculation. One simple way is a penalty for distance: every word of distance costs a few points. {#s6b .explain}

::: html step6-1
s6ss: "the halved score of word j, as before: 2 for the cat"
s6sa: "how many words back it stands. In our sentence of five words, the cat is 3 back from “it”."
s6sm: "the points taken off for each word of distance. We take 0.5."
s6sz: "the number that goes into the softmax in place of the halved score"
:::

Where this comes from: it is a design taken from the ALiBi paper of 2021 (named at the end of this step), which also subtracts a fixed amount for each word of distance. The 0.5 is our own choice. {#s6src .explain}

::: html step6-2
s6workCap: The query of “it” with 0.5 points off per word of distance
s6colA: cat chased ball it
s6colB: ball chased cat it
:::

The shares come from the powers of e, as in step 1. For these numbers a calculator gives 1.65 for 0.5, 4.48 for 1.5, 0.61 for −0.5 and 0.14 for −2. In the first sentence the total is 1.65 + 0.14 + 1.65 + 1 = 4.44, and the cat gets 1.65 / 4.44 = 37%. {#s6c0 .explain}

Now the order matters. With “cat chased ball” the cat is far away and draws level with the ball at 37% each. With “ball chased cat” it stands right next to “it” and gets 72%. The minus sign makes near words count for more. The larger m is, the more nearness counts and the less the fit does. {#s6c .explain}

::: html step6-3
s6labT: "Try it: two sentences, the same words"
s6labH: "Raise the penalty from 0. As long as it is 0, both sentences give exactly the same output."
s6mL: "Points off per word of distance:"
:::

::: strings
s6ro0: "Without a penalty both outputs are <b>({a})</b>. The order makes no difference."
s6ro: "The outputs are now <b>({a})</b> for “cat chased ball it” and <b>({b})</b> for “ball chased cat it”."
s6o: "output ({o})"
:::

Real models use several methods. The 2017 Transformer adds a pattern to each word’s list that depends on its position. RoPE (rotary position embedding, 2021) turns the query and the key by an angle that depends on the position. ALiBi (attention with linear biases, 2021) is the distance penalty shown here, with a different, fixed m for each head. How a penalty can also cut the link between a pronoun and its noun is shown in [[how-a-chatbot-writes#ch5|How a Chatbot Writes a Sentence, chapter 5]]. {#s6d .explain}

## Attention in short, and what this page leaves out {#step7 h2=s7t}

::: strings
nav7: 7 Summary
:::

Step 7 · Summary {#s7k .step-kicker i18n=text}

This is the whole path for the word “it”: {#s7a .explain}

::: html step7-1
r1: "<b>Three lists.</b> Every word gets a query (what it looks for), a key (what it shows) and a value (what it hands over). <a href=\"#step0\">Step 0</a>, <a href=\"#step2\">step 2</a>"
r2: "<b>Score.</b> Multiply query and key place by place and add: 4, −2, 2, 0. <a href=\"#step0\">Step 0</a>"
r3: "<b>Divide.</b> Divide by the square root of the number of places, here 2: 2, −1, 1, 0. <a href=\"#step4\">Step 4</a>"
r4: "<b>Shares.</b> Raise e to each number and divide by the total: 64.4%, 3.2%, 23.7%, 8.7%. <a href=\"#step1\">Step 1</a>"
r5: "<b>Blend.</b> Multiply the values by the shares and add: (2.61, 0.98). <a href=\"#step2\">Step 2</a>"
r6: "<b>Mask.</b> When a model writes from left to right, later words get a share of 0. <a href=\"#step3\">Step 3</a>"
r7: "<b>Heads and positions.</b> Several such runs side by side, and a way to tell the model where each word stands. <a href=\"#step5\">Step 5</a>, <a href=\"#step6\">step 6</a>"
:::

One round is not the end. A model stacks many layers, and the next one starts from the lists that the last one has changed. By then “it” already carries some of the cat. When “tired” looks back in the next layer, it can find a living creature in two places: at “cat” and at “it”. {#s7b .explain}

Do the shares explain what a model was thinking? {#s7h1 .sub tag=h3 i18n=text}

Not by themselves. They say how one head mixed its information, and there are many heads and layers. Sarthak Jain and Byron Wallace found in 2019 that quite different shares could lead to the same prediction, and titled their paper “Attention is not Explanation”. Sarah Wiegreffe and Yuval Pinter replied in the same year with “Attention is not not Explanation”: it depends on what you call an explanation and on how you test it. {#s7c .explain}

::: html step7-2
modelT: What is invented here and what is left out
modelB: "Invented: the five facts, the three tables, the query of the second head and the penalty of 0.5. They were chosen so that “it” finds the cat, and are no proof that a trained model would find it in this way. The random numbers in step 4 come from a computer with a fixed starting point. Left out: how training sets the tables (<a href=\"../backpropagation/#step0\">Backpropagation</a>), the step that keeps the numbers of each layer in a steady range (normalisation), and the other half of each layer, a small network that then works on every word separately (<a href=\"../what-a-frontier-model-takes/#ch1\">What It Takes to Build and Run a Frontier Large Language Model, chapter 1</a>)."
:::

Read on {#linksT tag=h3 i18n=text}

::: html step7-3
link1: "Entropy: one number for how evenly a set of shares is spread"
link2: "Linear map: what multiplying by a table of numbers does to an arrow"
link3: "Gradient descent: how training finds the numbers in the tables"
:::

Sources {#s7h2 .sub tag=h3 i18n=text}

Attention was introduced for machine translation in 2014 by Dzmitry Bahdanau, Kyunghyun Cho and Yoshua Bengio. In 2017 eight authors, most of them at Google, built a whole model on it, the Transformer. The formula in step 3, the mask, the division by √d and the numbers 512, 8 and 64 come from their paper. For this page, the paper by Bahdanau and colleagues was read only in the abstract, and those by Jain, Wiegreffe and Su and their colleagues only in the abstract and the passages used here. {#s7d .explain}

::: html step7-4
s7b1: "Bahdanau, Cho and Bengio (2014), Neural Machine Translation by Jointly Learning to Align and Translate."
s7b2: "Vaswani et al. (2017), Attention Is All You Need."
s7b3: "Clark, Khandelwal, Levy and Manning (2019), What Does BERT Look At? Table 2: head 5-4, pronouns."
s7b4: "Jain and Wallace (2019), Attention is not Explanation."
s7b5: "Wiegreffe and Pinter (2019), Attention is not not Explanation."
s7b6: "Su et al. (2021), RoFormer: Enhanced Transformer with Rotary Position Embedding (RoPE)."
s7b7: "Press, Smith and Lewis (2021), Train Short, Test Long (ALiBi)."
:::
