---
lang: en
title: What Is a Neural Network? · An Interactive Essay
desc: A neural network is a formula with many adjustable numbers, tuned from examples. See how neurons, hidden layers and training work, with live models to try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
na: —
:::

# What Is a Neural Network? {#hero}

::: strings
kicker: Computing · Machine Learning · An Interactive Essay
:::

How does a pile of multiplications and additions<br>recognise a cat, or understand a sentence? {.sub}

A neural network is a formula with a large number of adjustable numbers in it, known as its **parameters**. It multiplies its inputs by some of those numbers, adds the results, passes the sum through a simple “gate”, hands the outcome to the next layer to do the same again, and finally gives an answer. **Nobody writes those numbers down. They are adjusted, a little at a time, using a great many examples, and that adjusting is what people call training.** Face recognition in a photo album, speech turned into text and AI chatbots all run on this one kind of thing; they differ mostly in size, in wiring and in the examples they were fed. This essay starts with a single neuron that has three adjustable numbers, builds up to a small network that really does read digits on this page, and ends with models that have hundreds of billions. {.lead}

This page was written by an AI, and that AI is itself a neural network. The models here are small but real. The networks in Chapters 3 and 4 train in your browser while you watch. The digit reader in Chapter 7 was trained beforehand by `train.cjs`, in the same folder, on “handwritten” digits that a program drew; they are not real people's handwriting. School algebra is all you need. If it has gone rusty, start with [[linear-functions#step2|the slope of a line]], [[coordinate-plane#step2|the coordinate plane]] and [[probability-frequency#step0|what a probability is]]. {.note}

## What Is Machine Learning? {#ch1}

::: strings
toc: What is machine learning?
:::

In ordinary programming, a person writes the rules for the machine. In machine learning, a person supplies examples with answers, and the machine tunes a rule of its own. Whether it has learned anything is judged on questions it has never seen. {.law}

Try writing a rule that tells a computer how to spot a handwritten 7. “A bar across the top, then a stroke slanting down from the right.” What if the bar is crooked? What about people who add a little dash through the middle, or who skip the bar and draw a hook? Every rule you add turns up three exceptions. You read a 7 without effort, yet you can't say how you do it. A great many skills are like this: we can do them, but we can't write them down.

Machine learning skips the writing down. Collect a lot of pictures, each labelled with the right answer. Take a formula with adjustable numbers in it. Then, over and over, compare the formula's output with the label and nudge the numbers in whatever direction makes the error smaller. The numbers you end up with are the machine's own “rule”. The labelled examples are called **training data**, and learning from labelled examples is called **supervised learning**, the most familiar kind of machine learning.

::: diagram dg-rules keys=dg.rules
cap: Figure 1: Two ways to make a program. Top: a person writes the rules and the machine follows them. Bottom: a person supplies examples with answers, the machine works out a rule, and the rule is then used on new pictures.
aria: Two flow diagrams. Top: rules and pictures go into a program, which gives answers. Bottom: pictures and answers go into training, which gives rules.
at: Ordinary programming
a1: Human rules
a2: Pictures
am: Program
ao: Answers
bt: Machine learning
b1: Pictures
b2: Answers
bm: Training
bo: Rules
:::

How many examples does it take? The small digit reader from Chapter 7 can tell us. Give it only 10 examples, one of each digit, and it memorises all ten: its score on them is {=d.tr10}%. On {=d.test} pictures it has never seen, it gets just {=d.n10}% right. With 100 examples it gets {=d.n100}%; with 1,000, {=d.n1000}%; with {=d.train}, {=d.acc}%.

::: diagram dg-examples keys=dg.examples
cap: Figure 2: The same network, trained for the same number of steps, with only the number of examples changed (drawn from this page's own measurements; each gridmark is ten times the last). The dashed line is its score on the training examples, almost always perfect. The gold line is its score on new pictures, which climbs as examples are added.
aria: Line chart. The horizontal axis is the number of training examples, from 10 to 30,000. The training score stays near one hundred percent while the score on new pictures rises from about thirty to about ninety-eight percent.
x: Number of training examples
train: On its examples
test: On new pictures
:::

The gap between the dashed line and the gold one is the gap between memorising the answers and learning the subject. The more adjustable numbers a formula has, the more easily it can store the examples without finding the pattern behind them, which is called [[overfitting#step1|overfitting]]. So whenever someone claims “99% accuracy”, first ask: on questions it had seen, or on new ones?

Examples can only teach what is in them. If no training picture shows glare on the paper, the machine has no reason to cope with glare. And if the examples are biased, it will learn the bias along with everything else. {.take}

## What Does a Single Artificial Neuron Do? {#ch2}

::: strings
toc: What does one artificial neuron do?
:::

An artificial neuron does three things: it multiplies each input by a number, adds everything up, and passes the sum through a gate. All it can do with that is cut the plane in two along a straight line. {.law}

Someone who knows watermelons will thump one and then look at its underside. The deeper the thump, the more likely it is ripe; the yellower the patch where it lay on the ground, the more likely it is ripe. Suppose you score both from 0 to 10 and need to turn the two scores into one decision. The natural thing is to multiply the thump score by how much you trust it, multiply the colour score by how much you trust that, add them, and buy if the total clears some line.

That is an artificial neuron. How much you trust an input is its **weight**, written w. Where the line sits is set by the **bias**, written b. The final “buy if it clears the line” is the **activation function**, which I will call the gate. As a formula: work out z = w₁x₁ + w₂x₂ + b, where x₁ and x₂ are the thump and colour scores, then check whether z is greater than 0. In 1958 the psychologist Frank Rosenblatt published a machine of this kind that adjusted its own weights. He called it the **perceptron**.

::: diagram dg-neuron keys=dg.neuron
cap: Figure 3: One artificial neuron. Each of the two inputs is multiplied by a weight, the bias is added, and the sum goes through a gate. There are only three adjustable numbers: w₁, w₂ and b.
aria: Diagram: two input circles feed a plus sign through weighted arrows, a bias joins from below, and the sum passes through a step-shaped gate to the output.
x1: thump
x2: spot
w1: × w₁
w2: × w₂
b: + b (bias)
gate: gate
out: ripe?
foot: multiply → add → gate
:::

The points where z = 0 form a straight line. On one side the neuron says “ripe”, on the other “unripe”. The weights set the direction of the line and the bias sets its position. Remove the gate and output z itself, and you have [[regression-correlation#step1|regression]]: the same weighted sum, but it reports a quantity where the neuron makes a decision.

How do you find good weights? Rosenblatt's method is startlingly plain. Go through the examples one at a time. If the answer is right, do nothing. If it said “unripe” to a ripe melon, add a fraction of that melon's scores to the weights; if it made the opposite mistake, subtract them. I made up the 20 melons below. The starting weights listen only to the thump and ignore the colour, and they get {=ch2.start} of the 20 right.

::: lab ch2-model
model.title: One neuron: drag the weights, or let it correct itself
model.how: Gold dots are ripe melons, blue dots are unripe ones, and a red ring marks a mistake. Drag the three sliders to see how the line turns and shifts. Then press “Fix one mistake” and watch it find its own way. When you are done, switch to “Four corners”.
set.aria: Choose a data set
set.melon: Watermelons
set.xor: Four corners
ctl.w1: Weight w₁
ctl.w2: Weight w₂
ctl.b: Bias b
btn.step: Fix one mistake
btn.run: Fix until none are left
btn.reset: Reset
cv.aria: Points on a plane with a straight dividing line; the two sides are tinted differently to show the two decisions
cv.x: How deep the thump sounds
cv.y: Spot colour
cv.x1: Input 1
cv.y1: Input 2
cv.raw: unripe
cv.ripe: ripe
cv.neg: answer no
cv.pos: answer yes
read.right: Correct
read.n: Mistakes it has fixed
say.done: <em>All correct</em>, after fixing {n} mistakes. It could do this because a straight line can separate these two groups.
say.err: Still <em>{k}</em> wrong. Each fix moves the line towards the point it got wrong, and sometimes that upsets another point for a while.
say.xor: Still <em>{k}</em> wrong. Drag it however you like, or let it fix mistakes all day: it never gets more than three of the four.
:::

Starting from thump alone, it fixes {=ch2.n} mistakes and then has all 20 melons right. The rule it arrives at is {=ch2.w1} × thump + {=ch2.w2} × spot > {=ch2.b}. Try a melon with a thump of {=ch2.x1} and a spot of {=ch2.x2}: the total clears the line by {=ch2.sum}, so it is judged ripe. Nobody told the neuron that the two clues matter about equally. It got there from its mistakes.

Mathematicians later proved that if a straight line can separate the two groups at all, this method always stops after a finite number of corrections. More inputs change nothing essential. With three, the line becomes a flat plane; with a thousand, it is a flat sheet in a space of a thousand dimensions.

That is also its limit. If a straight line can't separate two groups, a single neuron will never learn to. The “four corners” are exactly such a case, and the next chapter is about them. {.take}

## Why Do Neural Networks Need Hidden Layers? {#ch3}

::: strings
toc: Why hidden layers?
:::

A straight line cannot solve “exactly one of the two”. Put a layer of neurons between input and output, keep the gates, and the network can first move the points somewhere easier and then draw its line. {.law}

Two switches on a staircase control the same lamp. When the switches are in different positions the lamp is on; when they match, it is off. Write the switches as 0 and 1, and “output 1 when exactly one of them is 1” is called **exclusive or**, or XOR. On a plane, the two “on” points lie on one diagonal and the two “off” points on the other. No straight line puts one diagonal on each side, which is why the neuron in the last chapter never got past three out of four.

In 1969 Marvin Minsky and Seymour Papert proved limits of this kind for single-layer perceptrons in their book *Perceptrons*. People already knew that stacking neurons would get round the problem. What they lacked was a good way to train the stack. Circuit designers face the same task: in [[switches-that-compute#ch1|Switches Make Logic Gates]], XOR has to be put together from several gates, and [[switches-that-compute#ch2|NAND gates alone are enough]]. The difference is that a person designs the circuit, while the network has to find its own.

::: diagram dg-xor keys=dg.xor
cap: Figure 4: A two-layer network with hand-picked weights that computes XOR exactly. The gate on each hidden unit turns negative numbers into 0 and leaves positive ones alone. You can check every row of the table yourself.
aria: Network diagram: two inputs connect to two hidden units, which connect to one output. The table below lists the hidden values and output for the four possible inputs.
x1: x₁
x2: x₂
y: output
b1: bias 0
b2: bias −1
in: inputs
:::

The middle layer is neither input nor output and can't be seen from outside, so it is called a **hidden layer**. In Figure 4 both hidden units count how many inputs are 1, but the second one stays silent until the count reaches two, and the output uses it to cancel the first. After the hidden layer the four points have moved: (0,1) and (1,0) now sit in the same place, and one straight line is enough. **A hidden layer gives the data new coordinates in which it is easier to separate.**

Why can't we drop the gate? Because without it, extra layers add nothing. Suppose the first layer computes 3x + 1 and the second doubles that and adds 5. You get 2(3x + 1) + 5 = 6x + 7, which is one straight-line formula again, exactly what a single layer could have done. The gate lets the line bend, and that bend makes all the difference. Three gates are common.

::: diagram dg-gates keys=dg.gates
cap: Figure 5: Three activation functions (the third is drawn at a quarter of its height). The step came first, but it is flat almost everywhere, so it gives no hint about which way to adjust. The sigmoid has some slope everywhere. ReLU is the cheapest and is now very widely used.
aria: Three small plots: a step function, an S-shaped sigmoid, and a ReLU that is zero for negative inputs and a sloping line for positive ones.
step: step
sig: sigmoid
relu: ReLU
:::

The network below has just 9 adjustable numbers. Like the one in Figure 4, it has two inputs, two hidden units and one output, but its weights start out random and nobody sets them. Its hidden gate is tanh, another S-shaped curve, which runs from −1 to 1.

::: lab ch3-model
model.title: Let a network learn XOR for itself
model.how: The left plot is the input plane. The right plot shows where the same four points land after the hidden layer. Press “Replay the training” and watch the points on the right get moved apart. Then switch the gate off, or try a few other random starts.
gate.aria: Keep the activation function or not
gate.on: With gate
gate.off: No gate
ctl.step: Training step
ctl.seed: Random start no.
btn.play: Replay the training
cv.left: Input plane: what the network says
cv.right: Hidden layer: where the points went
cv.ariaL: Four points on the input plane; the tint shows the network's answer at every position
cv.ariaR: The same four points plotted by the outputs of the two hidden units, with the straight boundary of the output layer
read.right: Correct
read.loss: Loss (how wrong it is)
read.same: Inputs match (want 0)
read.diff: Inputs differ (want 1)
say.solved: <em>It learned XOR.</em> On the left the boundary has bent or become a band. On the right, one straight line now separates the same four points.
say.stuck: <em>Stuck.</em> After {s} steps the loss is sitting near {l}, and some of the four points still can't be told apart. Try another random start.
say.nogate: <em>No gate.</em> The right-hand plot is still a stretched parallelogram of the same points, so no straight line works. Train as long as you like: the loss gets no lower than about {l}.
say.early: Only step {s}, loss {l}, and the points aren't separated yet. Keep dragging.
:::

With the gate off, the loss stops at {=ch3.ln2}, which amounts to answering “fifty-fifty” every time. With the gate on, success still isn't guaranteed. I tried 200 random starts and trained each for 4,000 steps; only {=ch3.rate} learned XOR, and the others got stuck on the way. A solution certainly exists, since Figure 4 shows one. From some starting points, training just never reaches it.

This network gets stuck so easily because it has nothing to spare. Real networks have far more hidden units, and when a few of them reach a dead end, others can take over. That is one intuitive reason why bigger networks are often easier to train, though a full explanation is still being worked out. {.take}

## Can a Neural Network Learn Anything? {#ch4}

::: strings
toc: Can it learn anything?
:::

With enough hidden units, a single hidden layer can follow any continuous curve as closely as you ask. This says that suitable weights exist. It doesn't say training will find them, or that the network will be right beyond its examples. {.law}

Try drawing a circle with a ruler. Four sides look crude, eight look better, and by sixty it passes for a circle from across the room. Neural networks follow curves in the same way. One ReLU unit contributes a line with a single fold in it: flat up to some point, sloping after it. Add several of these together and the sum folds in several places.

::: diagram dg-folds keys=dg.folds
cap: Figure 6: Three ReLU units add up to a small tent. The first starts climbing at 0, the second starts pulling down twice as hard at 1, and the third levels things off at 2.
aria: The upper half shows three lines, each with one fold. The lower half shows their sum, a triangular tent.
a: unit 1
b: unit 2 (×−2)
c: unit 3
sum: the sum of all three
x: input x
:::

Tents are all you need. Put one of the right height over each small interval, add them up, and you can follow any continuous curve. The sums are easier with stairs. If a curve never gets steeper than 2, then 100 steps across an interval of length 1 will miss it by at most {=ch4.stair}, and doubling the steps halves the miss. George Cybenko in 1989 and Kurt Hornik in 1991, among others, proved this for S-shaped gates and their relatives, and in 1993 Moshe Leshno and colleagues extended it to almost any gate, ReLU included. The result is called the **universal approximation theorem**.

::: lab ch4-model
model.title: Draw a curve and let a network follow it
model.how: Draw a line across the plot with your finger or mouse (only the middle region counts; on a phone, swiping up or down scrolls the page). When you let go, a network starts training on it from random weights. The white dots are its folds. Change the number of hidden units and see where the fit gives way first. Then look at the red regions at the sides, where it has no examples.
ctl.n: Hidden units
btn.wave: Wave
btn.step: Steps
btn.bump: One bump
btn.seed: New random start
cv.aria: The thick blue line is the target curve and the thin gold line is the network's output; the red-tinted regions at both sides have no training data. The buttons above offer ready-made curves
cv.target: Target
cv.net: Network
read.err: Typical error
read.folds: Folds in view
read.params: Adjustable numbers
read.step: Training steps
say.run: Training… error {e}.
say.few: {n} unit(s) can fold at most {n} time(s), and the error stalls at <em>{e}</em>. Where it runs out of folds, it has to compromise.
say.rough: Error <em>{e}</em>. That doesn't prove {n} units are too few; this start may just have gone badly. Try another and compare.
say.good: A close fit, error <em>{e}</em>. Now look at the red regions. Where it has no examples, it simply runs its last straight piece onwards.
:::

On the default wave, 2 units leave an error of {=ch4.e2}, 4 leave {=ch4.e4}, 8 leave {=ch4.e8} and 32 leave {=ch4.e32}. The first few extra units buy a lot, and later ones buy almost nothing, because what error remains comes from the training and not from the width. That is the first thing the theorem never promised.

The second matters more. The theorem covers only the stretch of curve where there are examples. Outside it the network still produces a number, just as confidently, with nothing to back it up. Many of the times an AI suddenly says something foolish, it has been asked a question from the red region.

Neural networks aren't the only things with this power, either. Polynomials and [[decision-trees#step1|decision trees]] can also get as close as you like to a continuous function, so being “universal” is nothing rare. The strengths of neural networks lie elsewhere: they can still learn from a manageable number of examples when the input has many thousands of numbers, and stacking layers often takes fewer units than widening one. Why they work as well as they do on real data has no complete theory yet. {.take}

## How Does a Neural Network Turn Scores into Probabilities? {#ch5}

::: strings
toc: How does it get to “90% cat”?
:::

The last layer gives every option a score. Softmax turns the scores into probabilities that add up to 1, and the probability that went to the right answer gives a single number for how wrong the network was. {.law}

Show the network a photo and ask it to choose between cat, dog, rabbit and truck. Its last layer has four units, and each outputs a score: say 3, 1.5, 0.5 and −1. Scores can be negative, and their total means nothing. What we want is shares. That takes two steps. First raise e (a fixed number, about 2.718) to the power of each score, which makes everything positive and stretches the gaps. Then divide each result by the total. Out come {=ch5.p0}%, {=ch5.p1}%, {=ch5.p2}% and {=ch5.p3}%. This is called **softmax**.

Only the differences between scores matter: add 10 to all of them and nothing changes. The cat's score is 1.5 above the dog's, so the cat's probability is e^1.5 ≈ {=ch5.r} times the dog's, whatever the other options are doing.

Once you have probabilities, you can measure the mistake. Take the probability p given to the right answer and compute −ln p. This is the **cross-entropy loss**. The ln is a logarithm, which asks a question backwards: e to what power gives p? When p is below 1 the answer is negative, so the minus sign makes it positive. If logarithms are new to you, all you need is that the smaller p is, the bigger this number gets. If the right answer got 100%, the loss is 0; at 50% it is {=ch5.half}; at 1% it is {=ch5.one}. The more confidently wrong the network is, the heavier the penalty. For where this formula comes from and why it uses a logarithm, see [[entropy#step5|the section on cross-entropy in Entropy]].

::: lab ch5-model
model.title: From scores to probabilities to loss
model.how: Drag the four scores and watch the probabilities trade places. The gold bar is the right answer. The arrow under each bar shows which way training would push that score, and how hard. Press “One training push”, or first change the right answer to “truck” and then push.
name.0: cat
name.1: dog
name.2: rabbit
name.3: truck
ctl.t: Temperature T
ctl.truth: Right answer
btn.step: One training push
btn.reset: Reset
cv.aria: Bar chart of the probabilities of four options, with the direction and size of the training push marked under each bar
read.p: Probability of the right answer
read.loss: Loss
read.n: Pushes so far
say.right: It picks “{a}” ({p}%), which is right, with a loss of <em>{l}</em>. A right answer still has some loss: the further it is from 100%, the harder the push.
say.wrong: It picks “{a}” ({p}%), but the right answer is “{k}”, so the loss is <em>{l}</em>. Look at the arrows: the hardest pushes go to the worst wrong guess and to the right answer it neglected.
:::

By default the right answer is the cat, and the loss is {=ch5.l0}. If the photo had really shown a truck, the same scores would cost {=ch5.l3}. The arrows follow a simple rule too: at temperature 1, each push is exactly the probability given minus the probability it should have been.

Temperature means dividing every score by T before turning them into probabilities. At T = 0.5 the cat's share goes from {=ch5.p0}% to {=ch5.cold}%; at T = 3 it falls to {=ch5.hot}%. The ranking stays the same, and only the decisiveness changes. A chatbot does this for every word it writes: it scores every entry in its vocabulary, applies softmax, and [[llm-sampling#step1|draws one according to the probabilities]]. Its [[how-a-chatbot-writes#ch6|“temperature” setting]] is this same T.

Softmax outputs always add up to 100%, even when the photo shows a teacup. They say how to split the bet among the options offered, not how sure the network really is. Chapter 7 lets you see this for yourself. {.take}

## How Is a Neural Network Trained? {#ch6}

::: strings
toc: How is it trained?
:::

Training is walking downhill. Work out how wrong the network is now, work out which way each weight should move to make it a little less wrong, move them all by a small step, and repeat, thousands or millions of times. {.law}

Imagine coming down a mountain in thick fog. You can't see the valley, so you feel with your foot for the direction that slopes down, take a small step that way, and feel again. The height of the mountain is the loss, and your position is the current value of every weight. The small network in Chapter 7 has {=d.params} weights, so instead of just forwards, back, left and right it has {=d.params} directions to move in; mathematicians call that {=d.params} dimensions. The method is the same.

::: diagram dg-loop keys=dg.loop
cap: Figure 7: The training loop. The first three steps find out how wrong the network is, the fourth shares out the blame among the weights, and the fifth moves each one slightly. Then it starts again with new examples.
aria: Flow diagram of a loop: take a batch of examples, compute the answers, compute the loss, trace the blame back to every weight, move the weights a little, and return to the start.
a: Take a batch
b: Run forward
c: Get the loss
d: Trace blame
e: Small step
foot: This page's digit reader: 32 pictures, {=d.steps} times
:::

This chapter is only a map. Each stop has a page of its own:

- **Which way to go, and how far**: [[gradient-descent#step0|gradient descent]]. If the steps are too small you get nowhere; if they are too large you bounce around or fly off the mountain. Using just a small batch of examples per step makes the path wobble but saves a great deal of time. {#m1}
- **How much blame each weight deserves**: [[backpropagation#step2|backpropagation]]. Starting from the loss, it passes the blame back layer by layer and covers every weight in one sweep. Without it, {=d.params} weights would need {=d.params} separate trials. The method became widely known through a 1986 paper by Rumelhart, Hinton and Williams, and it supplied the piece that was missing in Chapter 3. {#m2}
- **When to stop, and how to prevent memorising**: [[overfitting#step1|overfitting]]. Keep some examples out of the training and use them only as an exam. {#m3}
- **The same thing for language**: [[how-a-chatbot-writes#ch7|gradient descent on cross-entropy]]. The question becomes “guess the next word”, and the loop is identical. {#m4}

::: diagram dg-curve keys=dg.curve
cap: Figure 8: The actual training record of this page's digit reader (steps go up tenfold per gridmark; the loss is on a ratio scale too, so that the late gap shows). It starts out guessing, improves fastest in the first few hundred steps, and later the loss on training examples (dashed) keeps falling while the loss on new pictures (gold) levels off.
aria: Line chart with training steps across and loss upwards. Both lines fall quickly from about 2.3, and the training loss ends slightly below the loss on new pictures.
x: Training steps
test: Loss on new pictures
train: Loss on examples
:::

Before training, the weights are random, and the network gets {=d.start}% of new pictures right, about as good as guessing blind. After {=d.steps} steps the loss is down to {=d.lossTrain} on the training examples and {=d.lossEnd} on new pictures. At no step did it suddenly “get it”. Several thousand numbers each moved a little, again and again.

Walking downhill is a good picture that misleads in one respect: nothing guarantees that you reach the lowest point, and about half the starts in Chapter 3 didn't. In practice the lowest point isn't needed. Somewhere low enough that also works on new examples will do. {.take}

## What Do the Hidden Layers of a Neural Network Learn? {#ch7}

::: strings
toc: What do hidden layers learn?
:::

Nobody tells the hidden layer what to look for. In order to make fewer mistakes, it grows units that respond to certain strokes in certain places. These intermediate results are called features, or representations. {.law}

In the early days, before a machine could recognise pictures, experts had to decide what it should measure: how many loops, whether there is a horizontal bar, where the ink is centred. Those measurements are called **features**, and thinking them up was the most laborious part of the job. Neural networks hand that part over to training as well. This is the most down-to-earth meaning of **deep learning**: with many layers, the early ones learn the features and the later ones use them to decide.

Below is a network that has really been trained. Its input is 14 × 14 = 196 pixels, its hidden layer has 24 ReLU units, and it outputs a probability for each of the ten digits. That makes {=d.first} + {=d.second} = {=d.params} adjustable numbers. It studied {=d.train} digits drawn and randomly distorted by a program. On another {=d.test} it had never seen, it got {=d.acc}% right and {=d.wrong} wrong.

::: lab ch7-model
model.title: Write a digit and see how the network reads it
model.how: Write a digit from 0 to 9 on the pad. (On a phone, tap the pad once before writing, and tap elsewhere when you are done so that swipes scroll again.) Next to it are the 14 × 14 pixels the network actually sees and the probability it gives each digit. If writing is awkward, press “Have the program write one”. Before you leave, do try “Draw something else”.
btn.next: Have the program write one
btn.clear: Clear
btn.odd: Draw something else
cv.pad: Writing pad
cv.tap: Tap once, then write
cv.bars: The pixels it sees, and its probabilities
cv.tiles: What each of the 24 hidden units looks for. Ink on gold raises its score, ink on blue lowers it. The green bar underneath shows how strongly it is responding right now.
cv.ariaP: A pad for writing a digit with a mouse or finger; the buttons above can write one for you
cv.ariaB: The shrunken pixel image on the left, and probability bars for the digits 0 to 9 on the right
cv.ariaT: 24 small pictures, each showing one hidden unit's weights on the 196 pixels, with its current output underneath
read.top: It reads this as
read.p: Probability
read.second: Second choice
read.on: Hidden units responding
say.sure: It reads a <em>{d}</em>, with {p}% probability. Look at the green bars: no single unit “recognises” the answer. A group of them each contribute a small vote.
say.unsure: It leans towards <em>{d}</em>, but only at {p}%, with {e} as its second choice. The further your writing is from its training examples, the more the vote splits.
say.empty: Write a digit, or have the program write one.
say.odd: For a crossed box, it answers <em>{d}</em>, with {p}% probability. “That isn't a digit” is not among its options, so it has to choose one of ten.
:::

Start with the 24 small pictures. In a few of them you can make out a gold stroke with a blue one alongside. Such a unit gets excited when there is ink here and none next to it, so it is looking for an edge at a certain place and angle. Most of the others don't look like anything in particular. That is normal. The network only has to be wrong less often overall, and no unit is obliged to make sense to us.

How much do learned features help? I ran two comparisons. In the first I took the hidden layer out and wired the pixels straight to the output. That version got {=d.linear}% of new pictures right, an error rate of {=d.linErr}%, against {=d.err}% with the hidden layer. These digits are fairly tidy, so a single layer already does well, and the hidden layer removes more than half of the mistakes that are left. In the second I kept the hidden layer at its random starting weights and trained only the final layer. It got just {=d.frozen}% right. The structure and the number of units were the same; the difference is whether the features had been learned.

Other networks learn more interesting ones. In networks that look at photographs, the early layers grow detectors for [[cnn-feature-maps#step4|edges and corners]], and later ones respond to textures and parts of objects. Networks that handle language learn a list of numbers for each word, with similar lists for words of similar meaning; these are [[embeddings#step1|word embeddings]]. Such intermediate numbers can often be reused for other tasks, which is why it now makes sense to train one large network first and adapt it to many uses.

Finally, “Draw something else”. Given a box with a cross in it, the network says {=ch7.oddd}, with {=ch7.odd}% probability. As Chapter 5 said, softmax always has to hand out the full 100%. Bear in mind, too, that it has only ever studied digits drawn by a program, and your handwriting may be stranger. If it misreads you, blame the training data. {.take}

## Is a Neural Network Like a Brain? {#ch8}

::: strings
toc: Is it like a brain?
:::

The name comes from the brain, and so does the inspiration: many simple units, stronger and weaker connections, and experience that changes their strength. Look closer, and the parts, the signals and the way of learning are all different. {.law}

The word “neuron” makes it easy to imagine a small piece of brain living inside the computer. In fact, a neuron in the networks on this page is one line of arithmetic: multiply, add, pass the gate, and out comes a number such as 0.73. It has no sense of time and no chemistry, and when the sum is done, that is the end of it.

A real neuron is a living cell. At rest it spends energy keeping up a voltage across its membrane, called the [[neuroscience-basics#step0|resting potential]]. When its inputs add up to a threshold, it fires an [[action-potential#step1|action potential]], and it does so completely or not at all. It expresses strength mainly by how often and when it fires, not by a value with decimals.

::: diagram dg-brain keys=dg.brain
cap: Figure 9: A real neuron and an artificial one (schematic, not to scale). Top: the cell gathers inputs and sends a train of nearly identical pulses along its axon. Bottom: a few numbers are multiplied and added, and one number comes out.
aria: The upper half shows a biological neuron with dendrites, a cell body, an axon and a train of equal pulses. The lower half shows an artificial neuron with three inputs feeding a plus sign, which outputs the number 0.73.
at: A real neuron: a living cell
soma: cell body
axon: axon
spike: pulses of nearly equal height
bt: An artificial one: a line of arithmetic
foot: In common: weigh the inputs, add, pass a gate
:::

Learning differs even more. Backpropagation sends the error precisely back along the way it came, to every single connection. Nobody has found a mechanism in the brain that does the same; approximate versions have been proposed and are still debated. A child can recognise giraffes after seeing a few, while the little network on this page needed {=d.train} pictures to get good at ten digits. A brain runs on about 20 watts, while training a large model takes thousands of chips.

Some of the likenesses are real. The edge detectors that grow in the early layers of picture networks closely resemble cells found long ago in the visual cortex of animals. The likely reason is that both face the same kind of images and both have to be economical with their units. It suggests that good solutions turn up more than once. It doesn't show that the network “sees the way we do”.

So “is it like a brain?” is usually not the most useful question. Aeroplanes fly without flapping. To judge whether a network can be relied on, look at how it does on new examples, not at how brain-like it is. Whether it understands or feels anything can't be settled by the arithmetic in this essay, and I, a neural network myself, can't settle it for you either. {.take}

## Why Do Neural Networks Need GPUs, and What Types Are There? {#ch9}

::: strings
toc: Why GPUs, and what types are there?
:::

One layer of neurons is one matrix multiplication, and its rows can all be worked out separately, which suits a GPU perfectly. Types of network differ mainly in what connects to what and in which weights are shared. {.law}

Write each neuron's weights as a row. Twenty-four neurons make 24 rows, stacked into a table, and the input is a column of 196 numbers. Computing the layer means multiplying the table by the column and passing each result through a gate. The table is called a **matrix** and the input a [[vectors#step0|vector]]. In geometric terms, [[linear-transform#step0|multiplying by a matrix rotates, stretches or flattens the whole space]], and the gate then folds it. A network of many layers keeps stretching and folding until the things that should be apart are apart.

::: diagram dg-matrix keys=dg.matrix
cap: Figure 10: One layer is one matrix multiplication (schematic, with only 7 rows and 12 columns drawn). The bright row is one neuron: its weights times the input column give the bright number on the right. No row waits for another.
aria: Diagram: a table of weights multiplied by a column of inputs gives a column of hidden values, which then pass a gate. One row and its result are highlighted.
w: weights: a row per neuron
x: input
h: result
gate: gate
foot: every row can be computed at once
:::

The small network on this page does {=d.mults} multiplications to read one picture. No row has to wait for another row, and no picture in a batch has to wait for another picture, so the work can be cut into many small pieces and done side by side. GPUs are built for exactly this. They [[how-a-gpu-computes#ch7|cut big matrices into tiles and keep them close to the arithmetic units]], then work through them in bulk with [[how-a-gpu-computes#ch8|special multiply-and-add instructions and shorter number formats]]. A neural network tolerates small errors in individual numbers, so 16-bit or even 8-bit numbers are often good enough.

In this page's network every unit is connected to every input, which makes it a **fully connected network**. Wire things differently and you get the other types:

- **[[cnn-feature-maps#step0|Convolutional networks]]**: a small window slides over the picture and uses the same weights everywhere. A cat is a cat in the top left or the bottom right, so there is no need to learn it twice. A 3 × 3 window has only 9 weights, while the first layer here has {=d.first} adjustable numbers. {#k1}
- **[[attention-mechanism#step2|Attention]]**: each word decides for itself which other words to look at, so the strength of a connection is worked out afresh for every input. Stack it with fully connected layers built from the neurons in Figure 3 and you have [[what-a-frontier-model-takes#ch1|one layer of a Transformer]], on which nearly all of today's large language models are built. {#k2}
- **Not a neural network at all**: a [[decision-trees#step1|decision tree]] decides by asking a string of yes-or-no questions. On data that comes in neat rows and columns, many trees combined often do as well as a neural network or better, train faster, and are easier to understand. {#k3}

The wiring is an assumption that people build in. Convolution assumes that position doesn't matter; attention assumes that where to look depends on the content. A fitting assumption can save a great many examples, and a wrong one is hard to make up for with more layers. That is why no single type is best at everything. {.take}

## From the Perceptron to Large Models: Where Is the Frontier in 2026? {#ch10}

::: strings
toc: Where is the frontier? (2026)
:::

Multiply, add, gate: that hasn't changed in decades. What changed is the scale, the data and the wiring. The progress that comes with scale can be measured. Why it happens and how far it goes are still open questions. {.law}

::: diagram dg-scale keys=dg.scale
cap: Figure 11: How many adjustable numbers (logarithmic axis: each gridline is a thousand times the last; approximate counts as given in the papers). LeNet-5 (1998) had about 60 thousand, AlexNet (2012) about 60 million, GPT-2 (2019) about 1.5 billion and GPT-3 (2020) 175 billion.
aria: Horizontal bar chart on a logarithmic scale: this page's network has about five thousand, LeNet-5 about sixty thousand, AlexNet about sixty million, GPT-2 about one and a half billion and GPT-3 one hundred and seventy-five billion.
own: This page's
lenet: LeNet-5
alexnet: AlexNet
gpt2: GPT-2
gpt3: GPT-3
x: Adjustable numbers
:::

GPT-3 has about {=ch10.times} times as many adjustable numbers (parameters) as the network on this page, and it is made of the same parts. Since then, many of the leading models have been released without their size being published. For how parameters and computation are counted, see [[what-a-frontier-model-takes#ch3|What It Takes to Build a Frontier Model]].

### Established {#h.est .sub3}

- **Scale follows rules.** Over a very wide range, if you increase the model, the data and the computation together in the right proportions, the loss falls along a smooth curve that can be estimated in advance. These are the [[what-a-frontier-model-takes#ch5|scaling laws]]. They predict the loss, not the date on which a model will be able to do some particular thing. {#e1}
- **Very large networks don't necessarily overfit more.** When a network has more adjustable numbers than examples, its test score sometimes starts improving again, which is called “double descent”. It has been seen in many experiments, and for simple models there is a mathematical explanation. {#e2}
- **They can be fooled on purpose.** Changes to a picture that a person can hardly see can make a network misread it. These are called adversarial examples. They were noticed around 2013, and there is still no complete defence. {#e3}

### Demonstrated {#h.demo .sub3}

- **Reading some of the features inside.** Chapter 7 said that many units make no sense to us. One reason is that networks squeeze many features into the same set of units. Researchers have used a second network to pull them apart, and in large language models they have found many features that match recognisable concepts; turn one up or down and the output changes accordingly. So far this covers only part of what goes on inside. {#d1}
- **Use in science.** AlphaFold 2 won the 2020 protein structure prediction contest by a wide margin, with many structures close to experimental accuracy. It got there by building knowledge of geometry and evolution into the wiring, not through size alone. {#d2}

### Still disputed {#h.claim .sub3}

- **How far scale alone will go.** Some expect larger models and longer reasoning to keep bringing gains. Others think key parts are missing, such as learning continuously or having a reliable model of the world. Both sides have evidence, and the question is open. {#c1}
- **Whether abilities appear “suddenly”.** Some studies report abilities that show up only past a certain size. Others point out that with a finer way of scoring, the jump turns into a smooth curve. {#c2}
- **Why networks work on examples they haven't seen.** This is the question left over from Chapter 4. There are many partial theories, but none can yet say in advance how often a real network will be wrong on new data. {#c3}

This chapter describes the state of things in December 2026. It was drafted from memory, and the independent review checked only the abstracts of a few of the papers (listed at the end of the page). It is also the part of the essay that will date fastest. If one of these points matters to you, please go to the original paper. {.take}

## Four Questions to Ask When “AI Has Learned to…” {#ch11}

::: strings
toc: Four questions to ask
:::

There is no magic in a neural network, and no guarantee either. Once you know what it is made of, you know what to ask. {.law}

The next time you read a story about AI, or someone tries to sell you a “smart” product, the earlier chapters give you four questions:

{.qs}
- **What examples did it learn from?** It has no reason to know what wasn't in them, and it will have picked up whatever bias was (Chapter 1). If nobody can tell you where the data came from, that tells you something. {#q1}
- **Was it scored on new examples?** Training scores can be perfect: {=d.tr10}% and {=d.n10}% can belong to the same network (Chapter 1). Ask as well whether the new examples resemble your own situation. {#q2}
- **Is my question within the range it has seen?** Outside that range it will still answer, and sound just as confident (the red regions in Chapter 4, the crossed box in Chapter 7). {#q3}
- **What does its “90%” mean?** It is a share among the options on offer, and it needn't mean right nine times out of ten (Chapter 5). To find out how reliable it is, you have to check it against real cases. {#q4}

If you want to go on, this order works well. [[gradient-descent|Gradient descent]] and [[backpropagation|backpropagation]] fill in Chapter 6. [[attention-mechanism|The attention mechanism]] explains the central part of large models. [[how-a-chatbot-writes|How a Chatbot Writes a Sentence]] and [[how-pretraining-works|What Pretraining Teaches a Language Model]] put them together into something you may use every day. {#p.next}

In one sentence: a neural network is a formula built up from multiplications, additions and gates, and the numbers in it were not written by anyone but adjusted, bit by bit, from its mistakes on examples. It can recognise a cat because it has seen many cats, and changed a little each time it got one wrong. {#sum .sum}

::: footer
**Sources.** F. Rosenblatt's 1958 paper on the perceptron (Psychological Review); Minsky and Papert, *Perceptrons* (1969); Rumelhart, Hinton and Williams on backpropagation, 1986 (Nature); Cybenko 1989, Hornik 1991 and Leshno et al. 1993 on universal approximation; LeCun et al. 1998 (LeNet-5); Krizhevsky, Sutskever and Hinton 2012 (AlexNet); Radford et al. 2019 (GPT-2); Brown et al. 2020 (GPT-3); Szegedy et al. 2013 on adversarial examples; Jumper et al. 2021 (AlphaFold 2, Nature); Belkin et al. 2019 on double descent (PNAS); Hoffmann et al. 2022 on scaling laws; Wei et al. 2022 and Schaeffer et al. 2023 on whether abilities emerge suddenly; Templeton et al. 2024, *Scaling Monosemanticity*, on taking internal features apart. Further reading: Michael Nielsen, *Neural Networks and Deep Learning* (free online); Goodfellow, Bengio and Courville, *Deep Learning*, chapter 6, which is where the XOR solution in Figure 4 comes from. Listed from memory; the review opened the abstract pages of AlexNet, Szegedy, Belkin, Hoffmann, Wei and Schaeffer, and the rest were not reopened.

**Models.** Chapter 2: 20 invented melons and the perceptron rule with a step of 0.1. Chapter 3: a 2-2-1 network with a tanh hidden layer and a sigmoid output, cross-entropy, gradient descent on all four examples at once, step 0.5, 4,000 steps. Chapter 4: one ReLU layer, 81 points, the Adam optimiser, 6,000 steps, root-mean-square error. Chapter 5: the exact formulas for softmax and cross-entropy. Chapter 7: a 196-24-10 fully connected network, Adam, batches of 32, 16,000 steps. Its digits are drawn by a program in several styles, then randomly bent, slanted, stretched, rotated and given noise; they are not MNIST, and no real handwriting was used. The script `train.cjs` uses fixed random seeds, so running it again gives the same weights. Written by Claude Code (Claude Opus 5.6) on 2026-12-22; independently reviewed the same day by a separate Claude Opus 5.6 session.
:::
