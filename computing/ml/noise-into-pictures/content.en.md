---
lang: en
title: How a Machine Turns Noise into a Picture · a long read you can play with
desc: From "generating is sampling" to diffusion and flow models: noising, the score, denoising, DDPM and DDIM, the probability-flow ODE, flow matching and reflow, classifier-free guidance, latent space, and the frontier as of November 2026. Every model really runs in the page.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
common.replay: Restart
common.computing: Computing…
:::

# How a Machine Turns Noise into a Picture {#hero}

::: strings
kicker: Computer science · Machine learning · A long read you can play with
:::

Today's image, video and sound generators<br>all start from a handful of random numbers and carve out a picture step by step {.sub}

Give it one sentence and a few seconds later a photo appears that never existed. The machine behind this does not start with a brush; it starts with a cloud of pure random noise. This essay asks only one question: **how can a machine turn noise into a decent picture?** We start from what "generating" really means and go all the way to the video models of 2026. At every step there is a model that really runs in your browser: the same equations and the same algorithms, only with the data shrunk from millions of pixels to two numbers on a plane. {.lead}

An AI wrote this page. The models use the original equations and algorithms from the papers, scaled down to points in two dimensions. The networks are trained by the page itself, or trained in advance by the training script <code>train.cjs</code> in the same folder and attached. Chapter 9 only explains and does arithmetic; it runs no models. The frontier facts in Chapter 10 are dated and sourced, and fall into three kinds: <span class="tag e">Established</span> proven mathematically or standard textbook material; <span class="tag d">Demonstrated</span> built and publicly reported by someone; <span class="tag c">Claimed</span> only the parties' own statements, not yet independently replicated. Reading this needs high-school algebra; it helps to have seen derivatives and the normal distribution, but if not, you can start with the pictures. {.note}

## Generating is sampling {#ch1}

::: strings
toc: Generating is sampling
:::

A dataset is a set of samples drawn from some probability distribution; "generating" a new picture means drawing one more from that same distribution. The hard part: we cannot write this distribution down. {.law}

Imagine you have ten thousand photos of handwritten digits. Each is 28×28 pixels, with one grey value per pixel, so each photo is 784 numbers: a point in a 784-dimensional space. Ten thousand photos are ten thousand points. They do not spread evenly over the whole space: fill 784 random grey values and you get snow, which almost never looks like a digit. Real photos cluster in a very small corner of the space. The thing that describes where the space is crowded and where it is empty is called a <strong>probability distribution</strong>, written <span class="m">p</span>(<span class="m">x</span>) (for an intuitive picture of distributions, see [[probability-distribution#step0|Probability Distributions · Randomness Has a Shape]]).

So "generate a new digit photo" translates into maths as: <strong>draw one more sample from <span class="m">p</span>(<span class="m">x</span>)</strong>. It must look real, and it must not be a copy of one of the training images. We only have the ten thousand samples; we have no formula for <span class="m">p</span>. Below, first an experiment in two dimensions: the data is a spiral of 24 small blobs of points. To make the experiment possible, we pretend to know its density and draw samples in the most honest way, to see how expensive that is.

::: lab ch1-model
model.title: Rejection sampling: scatter points in a box, keep each with a probability set by the density
model.how: The page scatters points uniformly over a square; each point is kept (cyan) with probability "density at that point ÷ maximum density" and otherwise dropped (grey). Look at the fraction kept. Then drag "dimension" to see what happens when the same method is moved to high dimensions.
model.aria: Rejection sampling: proposed points in a square, the kept points lie along a spiral
leg.kept: Kept points
leg.lost: Rejected points
ctl.dim: Dimension
btn.again: Scatter again
read.meas: Spiral (2-D), measured fraction kept
read.exact: Spiral (2-D), theoretical fraction kept
read.high: Fraction kept for a blob in this dimension
read.tries: Average number of tries per sample
unit.dim: {d}-D
unit.approx: about {p}
say.low: Already tried {tried} points, kept {kept}, measured {meas}, theory {ex}. Even with only two numbers, over ninety percent of the effort is wasted, because the spiral fills only a small part of the box.
say.mid: In {d} dimensions, even for the easiest shape (a blob), it takes on average {tries} tries to keep one. Each extra dimension multiplies this number once more.
say.high: In {d} dimensions, on average about {tries} tries to keep one. This is not "slow"; it is simply impossible. And real data does not even come with a density formula.
:::

On the two-number spiral, rejection sampling keeps only about **3.4%** of the points. Swap in a blob (standard deviation 0.25, in a box of side 2): in two dimensions it keeps **9.8%**, but each added dimension multiplies the kept fraction by about 0.31 again. At 784 dimensions (a 28×28 grey image) the fraction is about **10⁻³⁹⁵**. A 512×512 colour image has 786,432 numbers, and the fraction is about **10⁻³⁹⁶³⁶²**. This is the "curse of dimensionality".

And this experiment cheats: it uses the value of <span class="m">p</span>(<span class="m">x</span>). In the real world we only have samples. So the real question is: <strong>can we build a "sampling machine" from samples alone</strong>, one that takes in the easiest thing to draw (a set of independent normal random numbers) and outputs samples that look like the data? The rest of this page answers that. The first step of the answer is surprising: first destroy the data. (For the idea of estimating areas with random points, see [[monte-carlo#step3|Monte Carlo · Counting π with Scattered Beans]].)

The fraction for a blob is the exact formula (√(2π)·0.25/2)<sup>d</sup>, valid only for this shape; real data, which is narrower and more curved, would do worse. Other routes to generative models (GANs, autoregressive models, variational autoencoders) are not covered here. {.take}

## Destroying data is easy {#ch2}

::: strings
toc: Destroying data is easy
:::

Add Gaussian noise to data bit by bit: after enough steps, any data becomes the same blob of standard normal. The process has an exact formula, and you can jump to any time in one step. {.law}

Old photographs fade and get spots, until nothing can be made out. We do the same thing on purpose, but very regularly: each step shrinks the points a little towards the origin and adds a little normal noise. Let the noise size at step <span class="m">t</span> be <span class="m">β<sub>t</sub></span>,

<span class="m">x<sub>t</sub></span> = √(1 − <span class="m">β<sub>t</sub></span>) · <span class="m">x</span><sub><span class="m">t</span>−1</sub> + √<span class="m">β<sub>t</sub></span> · <span class="m">ε</span>,  <span class="m">ε</span> ~ <span class="m">N</span>(0, <span class="m">I</span>)<span class="w">First shrink: multiply by a number a little below 1. Then add noise: a standard normal random number times √β. The shrink and the noise are balanced, so the total variance stays near 1 and does not keep growing.</span> {#eq1 .eq tag=div}

Here we use the setting of Ho et al.'s 2020 DDPM paper: <span class="m">T</span> = 1000 steps, with <span class="m">β</span> rising linearly from 0.0001 to 0.02. Because each step adds independent normal noise, and normal plus normal is still normal, the 1000 steps can be merged into one:

<span class="m">x<sub>t</sub></span> = √<span class="m">ᾱ<sub>t</sub></span> · <span class="m">x</span><sub>0</sub> + √(1 − <span class="m">ᾱ<sub>t</sub></span>) · <span class="m">ε</span>,  <span class="m">ᾱ<sub>t</sub></span> = (1 − <span class="m">β</span><sub>1</sub>)(1 − <span class="m">β</span><sub>2</sub>)…(1 − <span class="m">β<sub>t</sub></span>)<span class="w">√ᾱ is how much of the original picture is left (the signal), and √(1 − ᾱ) is how big the noise is. The sum of their squares is always 1. This is equation (4) of the DDPM paper: q(x<sub>t</sub> | x<sub>0</sub>) = N(√ᾱ<sub>t</sub> x<sub>0</sub>, (1 − ᾱ<sub>t</sub>) I).</span> {#eq2 .eq tag=div}

::: diagram dg-chain keys=dg.chain
cap: Figure 1. Two chains running in opposite directions (schematic). The top one starts at data x₀ and adds a little noise each step, reaching pure noise after 1000 steps; it is a fixed formula with nothing to learn. The bottom one runs backwards, and each step must know which way to denoise; that step is guessed by a network, and it is the only part that is trained. Chapters 3–6 explain how to learn it and how to walk it.
aria: Schematic: five circles from left to right are x0, x1, an ellipsis, xt, x1000; an arrow above pointing right marks the fixed noising, and a gold arrow below pointing left marks the denoising that must be learned
fwd: Noising q: a fixed formula, no parameters
rev: Denoising pθ: learned, one step at a time
data: Data
noise: Pure noise
:::

::: lab ch2-model
model.title: Dissolving the spiral: forward noising
model.how: Drag <span class="m">t</span> to watch how the noise drowns the 1000 points on the spiral; the right panel shows the signal √ᾱ and the noise √(1 − ᾱ) as functions of <span class="m">t</span>. Press "Noise step by step" and the page really adds noise 1000 times from <span class="m">t</span> = 0, then compares the result with the one-step formula.
model.aria: Point cloud of the spiral after noising
model.aria2: Ratio of signal to noise against the number of steps
leg.signal: Signal √ᾱ
leg.noise: Noise √(1 − ᾱ)
ctl.t: Step t
btn.play: Noise step by step
read.signal: Signal remaining √ᾱ
read.noise: Noise size √(1 − ᾱ)
read.var: Variance per coordinate: measured / formula
read.dist: Distance from standard normal (pure-noise points themselves)
cv.x: Step t
cv.y: Ratio
unit.var: {m} / {f}
unit.dist: {d} ({f})
say.zero: *t = 0*: still the original spiral.
say.early: Step {t}: the original picture has {sig} left, and the noise is already {noise}. The spiral's skeleton is still there, only thicker and blurrier.
say.mid: Step {t}: ᾱ is only {pct}, signal {sig}, noise {noise}. The spiral can no longer be recognised, but this cloud is still some distance from the true standard normal ({d}; pure noise is {f}).
say.gauss: Step {t}: the distance of this cloud from the standard normal is {d}, and pure-noise points themselves are {f}, so they can no longer be told apart. Whether it was a spiral or something else leaves no trace visible from here.
say.seq: Noising step by step: step {t}, measured variance per coordinate {m}, formula gives {fm}.
say.seqdone: 1000 steps done one by one: measured variance per coordinate {m}, formula {fm}; the difference is within the sampling error of 1000 points. Adding step by step and jumping in one step give the same distribution.
:::

You should see: the first 100 steps barely move anything (<span class="m">ᾱ</span><sub>100</sub> ≈ 0.90); by step 250 the original has only √ᾱ ≈ 0.72 left, and by step 500 only 0.28; around step 660 the cloud is about as far from the standard normal as a pure-noise point is from it; at step 1000, <span class="m">ᾱ</span> is just 4.0×10⁻⁵. Whether it started as a spiral, a face or a cat, the endpoint is the same featureless normal noise. (For the normal distribution itself, see [[binomial-normal#step3|Binomial to Normal · The Bell Curve Growing on a Pegboard]]; for why it appears everywhere, see [[central-limit-theorem#step2|The Normal Distribution and the Central Limit Theorem]]; for "variance", see [[what-standard-deviation-means#ch4|Variance]].)

This forward process **needs no learning**; it has no parameters at all. Its value: if we can run it backwards, we have a sampling machine. Start from the easiest normal noise to sample, and end at the data. In 2015 Sohl-Dickstein et al. first wrote this idea down as a generative model (inspired by diffusion in non-equilibrium thermodynamics), so this class of models is called **diffusion models**. (Each step adds a little independent noise, which is a random walk, so the spread grows as √t; see [[random-walks#ch2|Random Walks and the √t Law]]. Ink spreading in water is the same thing; see [[random-walks#ch3|Brownian Motion and Diffusion]]. An introductory version of this same noising process is in [[random-walks#ch7|The Noising Process in AI Diffusion Models]].) Running backwards needs to know, at each step, which direction to denoise. That is the arrow of the next chapter.

The linear arrangement of β is DDPM's choice; later work proposed other schedules (for example cosine-shaped), and this page does not compare them. The data is scaled so that coordinates lie roughly between −1.6 and 1.6, the same idea as the paper scaling pixels to [−1, 1]. {.take}

## The arrow that points to the data {#ch3}

::: strings
toc: The arrow that points to the data
:::

The gradient of the log density is called the score. At every point it draws an arrow towards "where there is more data". Walking along the arrows with a little random jitter lets you draw samples from the distribution; but the arrows are reliable everywhere only on the noised version of the data. {.law}

Chapter 1's problem has two parts: the density <span class="m">p</span> itself cannot be computed (you must divide by a total that adds up all possibilities, the normalising constant <span class="m">Z</span>), and random scattering is useless in high dimensions. Changing to another quantity avoids both problems at once:

<span class="m">s</span>(<span class="m">x</span>) = ∇<sub><span class="m">x</span></sub> log <span class="m">p</span>(<span class="m">x</span>)<span class="w">∇ is the gradient: an arrow pointing in the direction in which a function rises fastest (for a single variable it is the derivative; see [[derivative#step2|The Derivative · Squeezing the Average into the Instant]]). log p = log p̃ − log Z, and log Z is a constant, which vanishes when you take the gradient. So the score needs only the "relative density", not the total Z.</span> {#eq1 .eq tag=div}

With arrows in hand, we no longer scatter at random: start anywhere, take a small step uphill towards where the data is dense, add a little normal noise, and repeat. This is called **Langevin dynamics**. It was originally a physics equation: a particle is pushed towards low energy while being randomly jostled by surrounding molecules; in molecular simulation it is often used as a "thermostat" (for molecular simulation itself, see [[why-atoms-stick-together#ch7|Lennard-Jones Potential and Molecular Dynamics]]). Here, "energy" is replaced by −log <span class="m">p</span>:

<span class="m">x</span> ← <span class="m">x</span> + (<span class="m">η</span>/2) · <span class="m">s</span>(<span class="m">x</span>) + √<span class="m">η</span> · <span class="m">z</span>,  <span class="m">z</span> ~ <span class="m">N</span>(0, <span class="m">I</span>)<span class="w">The first term is an uphill move with a step size (the same action as [[gradient-descent#step0|Gradient Descent · Feeling Your Way Downhill]], only with the direction reversed). The second is jitter, so that the points do not all pile up on the highest peak. With small enough steps and enough of them, the distribution of points tends towards p itself. This is a Markov chain (see [[markov-chains#step3|Markov Chains · The Next Step Depends Only on Now]]), and p is its stationary distribution.</span> {#eq2 .eq tag=div}

::: diagram dg-score keys=dg.score
cap: Figure 2. The two blobs of data used in the experiment below (bottom-left holds 20%, top-right holds 80%), and the score directions at two noise levels (computed from the formula; the arrows show direction only, not length). Left: with no noise, the arrows on each side point only to the blob nearer them, split by the dashed line; a point starting on one side stays on that side, and no arrow knows that the top-right blob is heavier. Right: at noise level σ = 20 (the first level of "step-by-step denoising" below), the two blobs blur into one big cloud, and all arrows point to the centre of mass, weighted by size.
aria: Schematic: two boxes, each with a small and a large blob of data and a field of gold arrows; in the left box a diagonal dashed line splits the arrows into two halves pointing to the two blobs; in the right box all arrows point to the same spot
a: Score of the data
b: Score with more noise
line: Dashed: boundary
one: All point to the centre
:::

::: lab ch3-model
model.title: Two blobs, one big and one small: follow the score
model.how: The data are two normal blobs: bottom-left holds 20%, top-right holds 80% (the same example used in Song and Ermon's 2019 paper). 600 points start uniformly over the whole box. Gold arrows are the score in use. First watch "plain Langevin", then "step-by-step denoising", and compare how many points end up in the bottom-left blob.
model.aria: Langevin sampling: arrow field and two clusters of particles
leg.p: Points being sampled
leg.arrow: Direction of the score
leg.modes: Positions of the two blobs
ctl.mode: Sampling method
mode.plain: Plain Langevin
mode.anneal: Step-by-step denoising
read.sigma: Current noise level σ
read.step: Steps taken
read.share: Share in the bottom-left blob
read.true: True share of the bottom-left blob
unit.none: None (σ = 0)
unit.step: {k} / {n}
say.running: Walking… current noise level {sig}, and the bottom-left blob now holds {share}.
say.plain: Finished: the bottom-left blob holds *{share}*, but it should hold 20%. Points mostly stay on the side they started from. Between the two blobs is an almost empty patch, where the arrows point each to its nearest blob, and nothing tells a point that the other side is the bulk.
say.anneal: Finished: the bottom-left blob holds *{share}*, close to the true 20%. At first the noise is large, the two blobs blur into one big cloud, every arrow points to the overall centre, and points separate according to the true weights; as the noise shrinks step by step, points settle into their own blobs.
say.annealoff: Finished: the bottom-left blob holds {share}. Try again with another set of random numbers, and see whether it fluctuates around 20%.
:::

You should see two results. Walking 1000 steps directly on the data's own score, the bottom-left blob ends with about **48%**: the share is set entirely by the starting position, not by the true 20%. Step-by-step denoising: the noise level σ goes from 20 down to 1 in ten levels, 100 steps per level, and the bottom-left blob takes about **23%**. This "blur first, then sharpen" method is called **annealed Langevin dynamics** (Song & Ermon 2019).

Why does adding noise help? Because the noised distribution has a little density even in the empty patch, so the arrows there no longer "point to the nearest blob at random", but according to the true weights of the two blobs. In real systems there is a second reason: the score must be **learned** from data with a neural network, and where there is no data the network learns nothing. With noise, the data spreads over a bigger region, and every place has training samples. So what we need is not one score but **a score at each noise level**, matching each step of the noising process in Chapter 2.

The score in this chapter is computed exactly (a mixture of two normals has a formula), so the problem "the network cannot learn accurately in empty space" (Song & Ermon 2019, section 3.2.1) does not appear here; it is only described in words. The noise levels, step sizes and step counts were chosen for this example; they are not numbers from the paper. {.take}

## Learning to remove a little noise {#ch4}

::: strings
toc: Learning to remove a little noise
:::

Train a network: give it a noisy picture and the noise level, and ask it to guess what noise was added. This simple regression problem has an optimum that is exactly the score, up to a scale factor. {.law}

How can the score be learned from data? The most direct way: take a clean sample <span class="m">x</span><sub>0</sub>, pick a random <span class="m">t</span>, add noise <span class="m">ε</span> as in Chapter 2 to get <span class="m">x<sub>t</sub></span>, then ask the network <span class="m">ε<sub>θ</sub></span> to guess <span class="m">ε</span> from <span class="m">x<sub>t</sub></span> and <span class="m">t</span>, penalising it by the squared size of its error:

<span class="m">L</span>(<span class="m">θ</span>) = average ‖ <span class="m">ε</span> − <span class="m">ε<sub>θ</sub></span>(√<span class="m">ᾱ<sub>t</sub></span> <span class="m">x</span><sub>0</sub> + √(1 − <span class="m">ᾱ<sub>t</sub></span>) <span class="m">ε</span>, <span class="m">t</span>) ‖²<span class="w">This is equation (14) of the DDPM paper, which the authors call L<sub>simple</sub>. "Average" is taken over the data, t and the noise together. Training uses [[backpropagation#step2|Backpropagation]] to compute gradients and gradient descent to lower L.</span> {#eq1 .eq tag=div}

Guessing the noise and guessing the original picture are the same task: <span class="m">x<sub>t</sub></span> is known, and knowing the noise gives you the original. Under squared error, the best guess is the **conditional mean**: the average of all the original pictures that could have produced this <span class="m">x<sub>t</sub></span>. This is a Bayesian problem: the prior is the data distribution, the evidence is the observed <span class="m">x<sub>t</sub></span>, and what we want is the average over the posterior (see [[bayes-updating#step1|Bayesian Updating]]). Statistics has a formula, published in 1956 and later named after Tweedie, that links this average to the score:

E[ <span class="m">x</span><sub>0</sub> | <span class="m">x<sub>t</sub></span> ] = ( <span class="m">x<sub>t</sub></span> + (1 − <span class="m">ᾱ<sub>t</sub></span>) ∇ log <span class="m">p<sub>t</sub></span>(<span class="m">x<sub>t</sub></span>) ) / √<span class="m">ᾱ<sub>t</sub></span>,  <span class="m">ε</span>\*(<span class="m">x<sub>t</sub></span>) = −√(1 − <span class="m">ᾱ<sub>t</sub></span>) · ∇ log <span class="m">p<sub>t</sub></span>(<span class="m">x<sub>t</sub></span>)<span class="w">p<sub>t</sub> is the distribution after noise is added at step t. The first formula is Tweedie's formula (discussed at length by Efron 2011); the second says the best "noise guess" is the score times −√(1 − ᾱ). So training a denoising network amounts to learning the score at every noise level.</span> {#eq2 .eq tag=div}

::: diagram dg-net keys=dg.net
cap: Figure 3. The denoising network used on this page (layer widths are the settings in models.js; box sizes are schematic). Input: the two coordinates of the point, plus 8 sine and cosine features of time t, 10 numbers in all; two hidden layers of 48 neurons each; output: 2 numbers, the guessed noise ε̂. Image models use a much larger network, but what goes in and out is the same: a noisy picture and t go in, and the guessed noise comes out.
aria: Schematic: two input boxes on the left (coordinates x and y, and 8 time features), two hidden layers of 48 neurons each in the middle, and 2 outputs on the right, the guessed noise
in: Input
t: t features
hid: Two hidden layers
silu: Activation: SiLU
out: Output
loss: Training: guess the noise
:::

::: lab ch4-model
model.title: The best guess is an average: posterior mean and Tweedie's formula
model.how: The red dot is a noisy point <span class="m">x<sub>t</sub></span> (you can move it by clicking or dragging the canvas; once the canvas has focus, the arrow keys also work). The gold circles show the posterior probability that the original came from each blob; the bigger the circle, the more likely. The gold dot is the posterior mean, the best denoising guess. The cyan arrow goes along the score, (1 − ᾱ)·s, and divided by √ᾱ it reaches the gold dot. Drag <span class="m">t</span> and watch how a larger noise pulls the guess towards one average.
model.aria: Posterior mean diagram: noisy point, posterior probability for each blob, the posterior mean and the score arrow
leg.x: Noisy point
leg.post: Probability the original came from this blob
leg.mean: Posterior mean (best guess)
leg.arrow: Direction of the score
ctl.t: Step t
btn.new: Pick a new point at this t at random
read.mean: Posterior mean: computed directly from the definition
read.tweedie: Posterior mean: computed from the score with Tweedie's formula
read.top: Posterior probability of the most likely blob
read.spread: Uncertainty of the original (posterior standard deviation)
:::

The key to the whole field is in this picture: **one denoising step can only give the average**. When noise is small, the average is almost the answer; when noise is large, the average falls in the middle of all possible answers and is a blurry "average face". So denoising cannot be done in one step: it must be split into many steps, from large noise to small noise, each taking only a little, so that the uncertainty shrinks bit by bit. Chapters 5 and 6 measure how many steps are enough.

Because the data is a mixture of 24 normal blobs, the posterior mean has an exact formula, and the page can compare it side by side with the result of Tweedie's formula: the two readings agree to many decimal places. This shows that what the network must learn is a clear, unique function. Next, we really train one.

::: lab ch4-lab
train.title: Train a denoising network in your browser
train.how: The network is small: the input is the two coordinates of the point plus 8 sine features of <span class="m">t</span>, two layers of 48 neurons each, and the output is the guessed noise. Press "Start training": at each step the page draws 128 random samples and optimises <span class="m">L</span> above with Adam, for 3000 steps in total. The left plot shows the loss, and the gold dashed line is the lowest loss any network can reach. Every 500 steps, the right plot generates 400 points with the current network (50 DDIM steps, see Chapter 5).
train.aria: Training loss falling with steps towards the lowest possible loss
train.aria2: Points generated by the current network
leg.loss: Training loss (moving average)
leg.floor: Lowest possible loss
btn.train: Start training
btn.reset: Start over
read.steps: Training steps done
read.loss: Current loss
read.floor: Lowest possible loss
read.dist: Distance of generated points from the spiral (average over real samples)
unit.t: {t} (noise {s})
say.sure: This point almost certainly came from one blob ({top}), so the best guess falls on that blob; the posterior standard deviation is only {sp}. The two methods give the same point (difference {diff}).
say.few: The original may have come from several blobs (equivalent to {eff} blobs sharing equally); the best guess falls between them, with posterior standard deviation {sp}. The two methods give the same point (difference {diff}).
say.blur: The noise is too large: the original may have come from many blobs (equivalent to {eff} blobs sharing equally), and the best guess is their average, falling on empty ground outside the spiral, with posterior standard deviation {sp}. A one-step denoiser gives exactly this kind of "average face".
btn.pause: Pause
btn.resume: Resume training
btn.done: Training complete
cv.x: Training steps
cv.y: Loss
cv.nosamples: Once training starts, points generated by the network will appear here
unit.steps: {k} / {n}
unit.dist: {d} ({f})
say.idle: Not started yet. A randomly initialised network knows nothing: the noise it guesses is unrelated to the real noise.
say.run: Step {k}: loss {loss}, still {gap} above the lowest possible loss {floor}.
say.paused: Paused at step {k}: loss {loss}, lowest possible {floor}.
say.done: 3000 steps of training done: loss {loss}, lowest possible {floor}. The distance of generated points from the spiral is {d}; the average over real samples themselves is {f}. The network has learnt the rough shape, but still falls well short.
:::

Two things are worth noting. First, the loss **cannot be brought down to zero**: given a noisy point, one cannot know the noise exactly, so the best one can do is guess the average. This floor can be computed exactly: about **0.371** (the sum of squared errors over the two coordinates). Training in the browser for 3000 steps, the loss stalls at about 0.43, and the generated spiral is still blurry. Second, the network used later on this page has the same structure and the same loss, trained with <code>train.cjs</code> for 60,000 steps (256 samples per step): loss **0.378**, only a little above the floor. Real image models use the same recipe, only with networks of billions of parameters (for what parameter counts mean in compute, see [[what-a-frontier-model-takes#ch3|Parameter Count and Compute per Token]]) and billions of images. Compared with training a chatbot, the only change is that "lower the cross-entropy of predicting the next word" becomes "lower the squared error of predicting the noise" (see [[how-a-chatbot-writes#ch7|Training: Lowering Cross-Entropy with Gradient Descent]]).

The network here is a small fully connected network. Image models use networks that exploit image structure (convolutional U-Nets; for how convolution extracts image features layer by layer, see [[cnn-feature-maps#step0|CNN Feature Maps]]; or the Transformers of Chapter 10), and their time features are handled more carefully. The loss floor is estimated from 20,000 fixed random samples, with an error of a few thousandths. {.take}

## Walking back {#ch5}

::: strings
toc: Walking back
:::

With a denoising network at every noise level, you can start from pure noise and walk back step by step. There are two ways to walk: add fresh noise at each step (DDPM), or add none (DDIM). When there are few steps, the walk without noise is more accurate. {.law}

At each backward step, the network first "guesses back" the original from the current point, <span class="m">x̂</span><sub>0</sub> = (<span class="m">x<sub>t</sub></span> − √(1 − <span class="m">ᾱ<sub>t</sub></span>) <span class="m">ε<sub>θ</sub></span>) / √<span class="m">ᾱ<sub>t</sub></span>, and then, by the forward formula, "adds noise" to it again, up to an earlier time <span class="m">s</span>:

<span class="m">x<sub>s</sub></span> = √<span class="m">ᾱ<sub>s</sub></span> · <span class="m">x̂</span><sub>0</sub> + √(1 − <span class="m">ᾱ<sub>s</sub></span> − <span class="m">σ</span>²) · <span class="m">ε<sub>θ</sub></span> + <span class="m">σ</span> · <span class="m">z</span><span class="w">This is equation (12) of the DDIM paper (Song, Meng & Ermon 2021). The middle term puts back the noise just estimated, scaled to the new time; the last term is fresh random noise, with size σ set by a dial η: σ = η·√((1 − ᾱ<sub>s</sub>)/(1 − ᾱ<sub>t</sub>))·√(1 − ᾱ<sub>t</sub>/ᾱ<sub>s</sub>).</span> {#eq1 .eq tag=div}

With η = 1 this is exactly DDPM's "ancestral sampling" (algorithm 2 of Ho et al. 2020): roll the dice again at each step. With η = 0 there is no fresh noise; starting from the same initial noise, you always arrive at the same endpoint. This is DDIM. Both use the **same trained network** and need no retraining. They differ only in how they walk, and in whether they can skip steps: the 1000-step schedule can use just <span class="m">S</span> of its times, each step crossing a large stretch.

Number of network calls (NFE) = number of steps <span class="m">S</span><span class="w">Each step calls the network once. For large models, most of the time and electricity needed to generate one picture is spent here, so "how many steps" is the main number measuring generation speed.</span> {#eq2 .eq tag=div}

::: diagram dg-steps keys=dg.steps
cap: Figure 4. The same walk using 10 steps (schematic). The cyan line is DDIM: each step goes back using the noise the network guesses, and the same starting point always reaches the same endpoint. The red line is DDPM-style ancestral sampling: after each step, a little fresh random noise is added (the small zigzags). With few steps, the fresh noise has no time to be corrected by later steps, so DDIM is more accurate; the experiment below measures exactly this difference.
aria: Schematic: a time axis from t equal to 1000 down to 0 with 11 ticks; below it, a smooth cyan arc for DDIM's 10 steps and a red arc with small zigzags for DDPM's 10 steps
skip: Only 10 of 1000 times kept
ddim: DDIM (η = 0): no fresh noise
ddpm: DDPM (η = 1): fresh noise at each step
same: Same network, different walk
:::

::: lab ch5-model
model.title: One network, two ways of walking, different numbers of steps
model.how: Start from 1000 random normal points and walk back. The left plot shows the generated points, with the real spiral faintly below. The right plot's horizontal axis is the number of steps (log scale), and the vertical axis is the distance from the generated points to the true distribution (sliced Wasserstein distance, see below, also on a log scale); the gold dashed line is the score that 1000 real samples get against each other. Drag the steps and switch the walk; you can also swap the network for the exact optimal denoiser, to see how much of the error comes from the network and how much from the number of steps.
model.aria: Point cloud generated by reverse sampling
model.aria2: Distance against number of steps: DDPM and DDIM
leg.ddpm: DDPM (fresh noise at each step)
leg.ddim: DDIM (no noise)
leg.floor: Score of real samples against each other
ctl.sampler: Walk
kind.ddpm: DDPM
kind.ddim: DDIM
ctl.model: Denoiser
model.net: Trained network
model.exact: Exact optimum
ctl.steps: Steps
read.nfe: Network calls
read.dist: Distance from the true distribution
read.floor: Score of real samples
read.other: Distance of the other walk
:::

How is the distance measured? Project both clouds onto the same direction, sort each, pair them up one by one, and compute the average difference; then average over 64 directions. This is the **sliced Wasserstein distance**. We generate 1000 points and compare them with 40,000 real samples. Even 1000 real samples do not score zero against each other: the average is **0.024**, which is the best achievable. This page treats "within 1.5 times that" as "indistinguishable". This threshold is set by this page.

With the trained network you should see: DDPM needs **100** steps to enter this range, DDIM only **50**. The gap is largest when steps are few: at 10 steps, DDIM's distance is 0.092, DDPM's is 0.137. With the exact optimum, DDIM is enough at 20 steps, whereas the network version of DDIM stays at about 0.027 even at 1000 steps: **more steps cannot make up for the model's own error**. With just 1 step, all points crowd into nearly the same place.

::: lab ch5-lab
pub.title: The same curve in the paper: FID on CIFAR-10
pub.how: These numbers are from Table 1 of the DDIM paper, not from this page's model. The vertical axis, FID, is the most common score for image generation; lower is better (Chapter 10 discusses its problems). The same trained model with η = 1 (DDPM-style) and η = 0 (DDIM) at different step counts.
pub.aria: DDIM paper Table 1: FID against the number of steps
pub.src: Data: Song, Meng & Ermon, "Denoising Diffusion Implicit Models", ICLR 2021, Table 1 (CIFAR-10, 32×32). 10 steps: DDIM 13.36, DDPM-style 41.07; 1000 steps: 4.04 and 4.73.
cv.x: Steps (network calls)
cv.y: Distance
say.wait: Computing…
say.one: Only 1 step: guess the original straight from pure noise, which gives the average of Chapter 4, with all points squeezed into one spot (distance {d}). With the trained network it is even worse: this step divides the network's error by √ᾱ<sub>1000</sub>, which magnifies it about 157 times.
say.good: {me}, {n} steps: distance {d}, already at the same level as the real samples' own average score {f}. Adding steps shows no further improvement, because the sampling error of 1000 points is this large.
say.goodnet: {me}, {n} steps: distance {d}, while the real samples' own average is {f}, within 1.5 times. Here the remaining error mainly comes from the network not having learnt perfectly; more steps cannot make it up.
say.better: At {n} steps, {me}'s distance is {d}, and {other} is {o}: the walk without fresh noise is more accurate.
say.worse: At {n} steps, {me}'s distance is {d}, and {other} is {o}: the walk that adds fresh noise at each step loses out when steps are few.
say.similar: At {n} steps, {me}'s distance is {d}, and {other} is {o}: little difference.
pub.x: Steps
pub.y: FID
:::

The two-dimensional toy and real images differ a lot: the spiral has only two numbers, so the network learns it very well, quickly, and a few dozen steps suffice here; the paper's images need dozens to thousands of steps. What they share is the shape of the curve: with few steps the walk without noise wins; with many steps the two converge, and both finally hit the model's own error. The DDPM paper itself, with 1000 steps and a different noise variance (last row of its table, σ̂), gets 3.17, better than the 4.73 at η = 1; this page implements only the η family. {.take}

## A continuous view: from diffusion to flow {#ch6}

::: strings
toc: A continuous view: from diffusion to flow
:::

Let the step size go to zero, and both noising and denoising become differential equations. Denoising can be written as a deterministic "flow": each point follows a velocity field to the data. The straighter the paths, the fewer steps are needed. {.law}

In 2021 Song et al. viewed the 1000 small steps of Chapter 2 as one continuous process and wrote it as a stochastic differential equation (SDE). Finance uses the same stochastic calculus to model stock prices; see [[a-fair-price-for-a-bet#ch5|Geometric Brownian Motion and Volatility]]. They pointed out that the backward process is also an SDE, and that all it needs to know at each moment is the score. More importantly, there exists an **ordinary differential equation without a random term** that produces, at every moment, exactly the same distribution as that SDE:

d<span class="m">x</span> = [ <span class="m">f</span>(<span class="m">x</span>, <span class="m">t</span>) − ½ <span class="m">g</span>(<span class="m">t</span>)² ∇ log <span class="m">p<sub>t</sub></span>(<span class="m">x</span>) ] d<span class="m">t</span><span class="w">f and g describe the forward noising (how much to shrink, how much noise to add). The backward SDE has g² instead of ½g² inside the bracket, plus a random noise term. This ODE is called the <strong>probability-flow ODE</strong>; DDIM is one discretisation of it, and DDPM corresponds to the SDE. For the picture of a differential equation as an arrow field, see [[ode-phase-portraits#step2|ODE Phase Portraits]].</span> {#eq1 .eq tag=div}

Since in the end we only want "a velocity field that carries noise into data", can we skip diffusion and learn this velocity field directly? **Flow matching** (Lipman et al. 2023) and **rectified flow** (Liu, Gong & Liu 2023) give the same simple answer: take a noise point <span class="m">z</span> and a data point <span class="m">x</span><sub>1</sub>, join them by a straight line, <span class="m">x<sub>t</sub></span> = (1 − <span class="m">t</span>) <span class="m">z</span> + <span class="m">t</span> <span class="m">x</span><sub>1</sub>. The velocity along this line is the constant <span class="m">x</span><sub>1</sub> − <span class="m">z</span>. Ask the network to guess it:

<span class="m">L</span>(<span class="m">θ</span>) = average ‖ (<span class="m">x</span><sub>1</sub> − <span class="m">z</span>) − <span class="m">v<sub>θ</sub></span>(<span class="m">x<sub>t</sub></span>, <span class="m">t</span>) ‖²,  optimum <span class="m">v</span>\*(<span class="m">x</span>, <span class="m">t</span>) = E[ <span class="m">x</span><sub>1</sub> − <span class="m">z</span> | <span class="m">x<sub>t</sub></span> = <span class="m">x</span> ]<span class="w">As in Chapter 4, the optimum is a conditional mean. To generate, start from noise at t = 0 and integrate dx/dt = v(x, t) up to t = 1. Using the simplest Euler method: at each step x ← x + h·v.</span> {#eq2 .eq tag=div}

::: diagram dg-paths keys=dg.paths
cap: Figure 5. Three kinds of paths from noise (purple) to data (cyan) (schematic). Left: the probability-flow ODE of diffusion; the paths are curved but never cross. Middle: flow matching pairs noise and data at random and joins them with straight lines; these lines cross each other, and at the crossings the network can only learn an average direction, so the path it actually traces is still curved. Right: reflow re-pairs using the flow already learnt; the new pairs no longer cross, the paths are nearly straight, and one step reaches the end.
aria: Schematic: three small panels side by side; left, four purple points reach cyan points along curved, non-crossing paths; middle, four crossing straight lines; right, four parallel straight lines
ode: Probability flow
fm: Flow matching
re: Reflow
noise: Noise
data: Data
note: The straighter the path, the more accurate one step
:::

::: lab ch6-model
model.title: Paths of four walks
model.how: 40 purple points are the same batch of starting noise; the cyan lines are each point's path to its endpoint over 100 steps; the gold dots are where a **single step** lands. The straighter the path, the closer the gold dot is to the cyan endpoint. The first two use the denoising network of Chapter 5; the last two use two velocity networks trained with the formula above. "Reflow" is the rectified-flow paper's idea: first use the flow to carry noise into data, obtaining one-to-one (noise, data) pairs, then retrain on these pairs once more.
model.aria: Generation paths: starting points, paths, and where one step lands
leg.start: Starting noise
leg.path: Path over 100 steps
leg.one: Where a single step lands
ctl.kind: Walk
kind.sde: Reverse SDE (DDPM)
kind.ode: Probability-flow ODE (DDIM)
kind.fm: Flow matching
kind.reflow: Reflow
read.one: Average distance of the one-step landing from the 100-step endpoint
read.onedist: One step: distance to the true distribution
read.ten: Ten steps: distance to the true distribution
:::

Why does flow matching fail in one step? At <span class="m">t</span> = 0 the network sees only pure noise, which says nothing about where this point should end; the best guess is E[<span class="m">x</span><sub>1</sub>] − <span class="m">z</span>: every point heads towards the centre of mass of the data. This is the same as the "average face" of Chapter 4. The exact optimal velocity field, taken in a single step, would send all 1000 points onto one point, the centre of mass. The bending of paths comes from pairing noise and data at random: many straight lines cross each other, and on average they curve.

Reflow fixes exactly this: first use the existing flow to carry each noise point to some data point. The resulting pairs do not cross each other; then train on these pairs, and the new flow is almost straight. The cost is one more training round, plus generating a large batch of pairs first (here, 20,000 pairs). Liu et al. prove that this does not increase any convex transport cost, and the paths become straighter and straighter.

::: lab ch6-lab
fom.title: The figure of merit in this field: quality against steps
fom.how: Four methods. The horizontal axis is network calls and the vertical axis is distance to the true distribution (both log scales). All are networks trained on this page, and all are computed live in the page (this takes a little while). The reading is the fewest steps needed to get within 1.5 times the real samples' average score.
fom.aria: Distance against steps: four methods
leg.ddpm: DDPM
leg.ddim: DDIM
leg.fm: Flow matching
leg.reflow: Reflow
read.ddpm: Steps DDPM needs
read.ddim: Steps DDIM needs
read.fm: Steps flow matching needs
read.reflow: Steps reflow needs
say.sde: Reverse SDE: fresh random noise at each step, so the path is jagged, and the same starting point ends in different places each time; there is no "one-step landing" to compare.
say.ode: Probability-flow ODE: smooth and deterministic paths, but strongly curved at first. With this network, a single step lands on average {g} away: that step magnifies the network's error at pure noise about 157 times.
say.fm: Flow matching: each (noise, data) pair is joined by a straight line, but the network learns the average of many lines, so the path first rushes to the centre of mass of the data and then bends apart. With one step, all points land near the centre of mass, on average {g} away.
say.reflow: Reflow: after retraining on the matched (noise, data) pairs, the paths are almost straight. With one step, the landing is on average only {g} from the 100-step endpoint, and its distance to the true distribution is {d1}.
unit.steps: {n} steps
unit.never: Not reached within {n} steps
say.wait: Computing results for each method and each step count…
say.done: To generate points indistinguishable from real samples, DDPM needs {ddpm} steps, DDIM {ddim}, flow matching {fm}, and reflow {reflow} steps. For the same problem, the walk and the shape of its path determine the amount of computation.
:::

On this two-dimensional problem the steps needed are: DDPM **100**, DDIM **50**, flow matching **20**, and reflow **1**. This is why most large models whose training methods have been published since 2024 (Chapter 10) use flow matching, and why "few-step", even "one-step", generation is one of the most active directions today. Besides reflow, there are various ways to distil multi-step models into few-step ones, such as consistency models (Song et al. 2023) and adversarial distillation (Sauer et al. 2023).

The "steps needed" depends on the 1.5× threshold set by this page and on the sampling error of 1000 points; with a different threshold the numbers change, but the ranking mostly does not. Flow matching's advantage is clearer in this two-dimensional problem than in high-dimensional images. In large models, which noise paths to use and at which times to train more are still being compared (for example, Esser et al. 2024 systematically compare many choices). {.take}

## Guidance: trading diversity for resemblance {#ch7}

::: strings
toc: Guidance: trading diversity for resemblance
:::

To generate conditionally ("draw a cat"), learn both conditional and unconditional denoising at the same time, and at generation time amplify the difference between the two. The more you amplify, the more the samples resemble the condition, and the more alike they become. {.law}

The most direct way to generate conditionally is to feed the condition <span class="m">c</span> (a class, a sentence) to the network too, learning <span class="m">ε<sub>θ</sub></span>(<span class="m">x<sub>t</sub></span>, <span class="m">t</span>, <span class="m">c</span>). In practice this often gives pictures that are "not typical enough". Ho and Salimans (2022) did something simple: during training, randomly drop the condition for part of the time (they tried 10%–50%), so the same network also learns unconditional denoising. At generation time, use

<span class="m">ε̃</span> = (1 + <span class="m">w</span>) · <span class="m">ε<sub>θ</sub></span>(<span class="m">x<sub>t</sub></span>, <span class="m">c</span>) − <span class="m">w</span> · <span class="m">ε<sub>θ</sub></span>(<span class="m">x<sub>t</sub></span>)<span class="w">w = 0 is plain conditional generation. With w &gt; 0, the part by which the conditional exceeds the unconditional is amplified. Using the relation from Chapter 4 to convert to scores, this is equivalent to walking along ∇log p(x|c) + w·∇log p(c|x), i.e. an extra push in the direction that a classifier judges to be more like c. This is called **classifier-free guidance**.</span> {#eq1 .eq tag=div}

Below, the two classes of data are two interlocking arcs ("two moons"), each made of 12 blobs with overlapping edges. We generate only the upper class. The conditional and unconditional denoisers both have exact formulas here, so there is no network error, and we see only what guidance itself does.

::: diagram dg-cfg keys=dg.cfg
cap: Figure 6. Classifier-free guidance is vector arithmetic (schematic; arrow lengths and directions are not to scale). From the same noisy point, the network gives two noise guesses: the unconditional (grey) and the conditional (cyan). Guidance amplifies their difference by w and adds it to the conditional guess (gold): w = 1 adds one extra times the difference, w = 3 adds three. The further one goes, the more the samples resemble the condition and each other.
aria: Schematic: four arrows from a purple point: grey for the unconditional guess, cyan for the conditional guess, and two gold arrows extrapolating along the difference between them, labelled w equal to 1 and w equal to 3
x: Noisy point
u: Unconditional
c: Conditional
dir: Extrapolate the difference
:::

::: lab ch7-model
model.title: Guidance strength w: more typical, but less varied
model.how: Drag <span class="m">w</span>. In the left plot, cyan is the generated "upper arc" samples (50 DDIM steps) and dark red is real samples of the other class, to show the boundary. In the right plot, the gold line is "typicality": computed from the true densities of the two classes, the average probability that a sample belongs to the upper arc. The purple line is "spread": the total variance of the samples divided by that of the real samples.
model.aria: Class-conditional samples
model.aria2: Typicality and spread against guidance strength
leg.a: Generated upper-arc samples
leg.b: Real samples of the lower arc (other class)
leg.fid: Typicality
leg.spread: Spread
ctl.w: Guidance strength w
read.fid: Typicality (average probability of belonging to the upper arc)
read.spread: Spread (variance relative to real samples)
read.dist: Distance from the true upper-arc distribution
read.true: Real samples' own typicality
:::

You should see: the real samples' own typicality is **88.6%**, because the two classes overlap at their edges; at <span class="m">w</span> = 1 it rises to about 98%, at <span class="m">w</span> = 3 about 99.6%, while spread falls from 0.95× to 0.53×. Guidance is not free: in this model, which has no network error at all, the distance from the true distribution is smallest at <span class="m">w</span> = 0 and grows with larger <span class="m">w</span>. So why do all text-to-image systems use guidance? Look at the numbers in the paper.

::: lab ch7-lab
pub.title: The trade-off in the paper: FID and IS on ImageNet 64×64
pub.how: Numbers from Table 1 of Ho & Salimans' paper (unconditional fraction 10%), not from this page's model. Lower FID is better; it reflects both "looks right" and "covers everything". Higher IS (Inception Score) is better, and mainly rewards each picture clearly looking like some class.
pub.aria: Classifier-free guidance paper Table 1: FID and IS against guidance strength
leg.pubfid: FID (left axis, lower is better)
leg.pubis: IS (right axis, higher is better)
pub.src: Data: Ho & Salimans, "Classifier-Free Diffusion Guidance", arXiv:2207.12598 (2022), Table 1. w = 0: FID 1.8, IS 53.71; w = 0.1: FID 1.55 (lowest); w = 4: FID 26.22, IS 260.2.
cv.x: Guidance strength w
unit.x: {v}×
say.zero: w = 0: no guidance, so the samples are just the upper arc. Typicality {fid}, consistent with the real samples' {tf}; spread {sp}×, distance from the true distribution {d}. Real samples are not 100% "typical" either, because the two classes already overlap at their edges.
say.low: w = {w}: typicality rises to {fid} (real samples have only {tf}), and spread falls to {sp}×. Samples in the overlap region are pushed away, and the ends of the arc begin to close in.
say.high: w = {w}: typicality {fid}, so almost every sample belongs to the upper arc without doubt; but spread is only {sp}×, and the distance from the true distribution rises to {d}. Samples are crowded at the few spots of the arc furthest from the other class: "very typical", but no longer the full picture of this class.
pub.x: Guidance strength w
pub.y: FID
pub.y2: IS
:::

Real models are not perfect, and a small amount of guidance "pulls" them back to the right class: FID is lowest at <span class="m">w</span> = 0.1 (1.55, versus 1.8 without guidance). Going further up, IS climbs steadily from 53.71 to 260.2, while FID rises from 1.55 to 26.22: each picture is more "typical", but overall the set is less varied. Actual products usually use quite large guidance (for example, the audio model Stable Audio Open mentioned in Chapter 10 uses strength 7), because users look at whether a single image matches the description, not at the diversity of ten thousand images. **Guidance strength chooses a point between "resemblance" and "coverage"**; no single point is best on both. In language models, lowering the sampling temperature is a similar trade-off: answers are steadier and closer to "the most likely sentence", but also more uniform (see [[how-a-chatbot-writes#ch6|Sampling Temperature, Top-k and Top-p]]).

The two classes on this page are exact mixture distributions, so w = 0 is already perfect; this exaggerates the view that guidance only has costs. "Typicality" here uses a Bayes classifier that knows the true densities; in real systems it can only be judged with a trained classifier or by people. {.take}

## A perfect denoiser only copies {#ch8}

::: strings
toc: A perfect denoiser only copies
:::

On a finite training set, the exact optimum of the denoising objective simply reproduces the training samples. A model can "create" only because it fails to learn that optimum. {.law}

Chapter 4 said the optimal denoiser is a conditional mean. But over what is the "mean" taken? In training we only have a finite set of <span class="m">N</span> images. If the network really drove the training loss to its minimum, what it learns is the score of the distribution made of these <span class="m">N</span> points: each training image is a spike, and nothing lies between the spikes. Walking backward along such a score, every path ends up on one of the training images.

This is not a guess: for <span class="m">N</span> points, the optimal formula is exactly the same as in Chapter 4, only with the 24 normal blobs replaced by <span class="m">N</span> points of zero width. Below, we generate using this exact optimum, and compare with a network trained only on these <span class="m">N</span> points.

::: diagram dg-memo keys=dg.memo
cap: Figure 7. Training images (cyan dots) and generated samples (gold), schematic. Left: the "perfect" denoiser that drives the training loss to its minimum learns a spike at each training point; the generated samples all fall back on training points, so it only copies, and adding more training points does not change this. Right: with enough training points (in the experiment below, from 128 up), a smooth network cannot learn these spikes; it learns a region covering the training points, and the generated samples fall between them, which is genuinely new. With very few training points (16), the network also circles around them.
aria: Schematic: in the left box, four cyan training points each with a gold ring, showing that generated samples land on the training points; in the right box, twelve cyan training points along a curved band, covered by a pale gold band, with gold generated points lying between the training points
a: Perfect denoiser
b: Network, more points
ka: On training points
kb: Between them
:::

::: lab ch8-model
model.title: Exact optimum versus network: who copies the training set
model.how: Gold circles are the training set (16, 128 or 1024 points drawn from the spiral); cyan is the 1000 generated points (250 DDIM steps). "Exact optimum" is the optimal denoiser for these <span class="m">N</span> points; "trained network" is the same small network as in Chapter 4, trained only on these <span class="m">N</span> points for 60,000 steps. Compare how close the points lie to training points, and how they differ from real samples.
model.aria: Training points and generated points
leg.train: Training set
leg.gen: Generated points
ctl.n: Size of the training set
ctl.model: Denoiser
model.exact: Exact optimum
model.net: Trained network
read.copy: Fraction of generated points within 0.01 of some training point
read.base: Same fraction for fresh real samples
read.med: Median distance to the nearest training point, generated / real
read.dist: Distance to the spiral (average over real samples)
unit.med: {g} / {b}
say.exact: Exact optimum, {n} training points: {copy} of the generated points lie within 0.01 of some training point (fresh real samples only {base}); the median distance to the nearest training point is {g}, against {b} for real samples. It is copying the training set.
say.netcopy: Network, {n} training points: the median distance from generated points to the nearest training point is {g}, {x} times closer than the {b} of real samples; it circles the training points, and its distance to the spiral is {d}, far worse than the {f} of real samples. With too little data, it has neither learnt the spiral nor fully memorised the training set.
say.netgen: Network, {n} training points: the median distance from generated points to the nearest training point is {g}, close to the {b} of real samples, so it is not copying; its distance to the spiral is {d} (real samples average {f}).
:::

You should see: at 16 points, the exact optimum has **95%** of its generated points within 0.01 of some training point, and the median distance to the nearest training point is almost 0 (real samples: 0.173); at 128 points the fraction is 66% (real samples 2.3%). At 1024 points the training points are already dense, and after 250 steps it still has not fully collapsed, but its generated points are still closer to training points than real samples are (median 0.010 vs 0.018). The network differs: at 128 points its median is 0.049, close to the real samples' 0.054, so it is not copying; at 1024 points its distance to the spiral is 0.035, almost as good as the network trained on unlimited data (0.028 at 50 steps). Only at 16 points does it clearly circle its training points.

This matters in two ways in real systems. One: Carlini et al. (2023) took the 350,000 most repeated captions in the Stable Diffusion training set, generated 500 images for each, and found 94 near-copies of training images (109 after manual review), some of which were recognisable personal photos. They concluded that repetition in the training set is the main cause of copying. The other: Kadkhodaie et al. (ICLR 2024) found that when the training set is large enough, two networks trained on two non-overlapping halves of the data learn almost the same score function and generate images different from the training set. Networks "generalise" because their architecture favours some smooth solutions, not because the loss requires generalisation (for overfitting in general, see [[overfitting#step1|Overfitting]]). This is directly relevant to the copyright disputes of Chapter 10.

"Within 0.01 of a training point" is a threshold set by this page; the spiral's blobs have width 0.07. The generalisation of a small two-dimensional network and that of large models need not work by the same mechanism; here we demonstrate only the mathematical fact that "the optimum copies", and the effect of data size on a small network. {.take}

## Compress into a latent space, steer with text {#ch9}

::: strings
toc: Compress into a latent space, steer with text
:::

Real systems do not denoise on pixels. They first use an autoencoder to compress the picture into a much smaller "latent representation", denoise there, and finally decode back to pixels; text enters every denoising step through cross-attention. {.law}

**This chapter only explains and does arithmetic; no latent-space model or text encoder runs on this page.** Every equation above carries over to images unchanged: <span class="m">x</span> goes from two numbers to hundreds of thousands of numbers, and the network goes from a small fully connected net to a convolutional network or Transformer with billions of parameters. The problem is cost: each step must process every pixel, and neighbouring pixels are largely redundant (a patch of sky has tens of thousands of nearly identical blues).

Rombach et al. (2022) introduced **latent diffusion models** (the basis of Stable Diffusion): first train an autoencoder separately. The encoder compresses an <span class="m">H</span>×<span class="m">W</span>×3 image into an (<span class="m">H</span>/<span class="m">f</span>)×(<span class="m">W</span>/<span class="m">f</span>)×<span class="m">c</span> latent representation, and the decoder restores it. Diffusion takes place only in latent space. The paper compares <span class="m">f</span> = 1 to 32 and finds 4 to 8 most suitable; Stable Diffusion v1 uses <span class="m">f</span> = 8 and <span class="m">c</span> = 4 (per the model card).

::: lab ch9-model
model.title: How many numbers one picture becomes in the pipeline
model.how: Above is a schematic of a latent diffusion pipeline with text conditioning. Choose the resolution, the compression factor <span class="m">f</span> and the Transformer patch side; the readouts are exact arithmetic: how many numbers the pixel image has, how many the latent has, how many "patch tokens" it is cut into, and how many pairs self-attention must compute. The number of latent channels is fixed at 4.
model.aria: Latent diffusion pipeline: text encoding, denoising in latent space, decoding
d.text: ① Text encoder
d.textd: Turns the prompt into a sequence of vectors (Stable Diffusion v1 uses the text part of CLIP ViT-L/14)
d.noise: ② Noise in latent space
d.noised: A block of normal random numbers with shape (H/f)×(W/f)×c
d.den: ③ Denoising network × steps
d.dend: The walks of Chapters 5 and 6; one network call per step; inside, it reads the text through cross-attention
d.dec: ④ Decoder
d.decd: Used only once at the end, to turn the latent back into pixels
d.arrow: ① → ③ ← ②, ③ repeated for several steps → ④
d.q: <b>Cross-attention:</b> each position of the image side proposes a "query" Q = W<sub>Q</sub>·φ(z<sub>t</sub>); each word on the text side gives a "key" K = W<sub>K</sub>·τ(y) and a "value" V = W<sub>V</sub>·τ(y).
d.kv: Output = softmax(QKᵀ/√d)·V: each image position takes a weighted average of all the words, according to their relevance. For an intuitive explanation of attention itself, see [[attention-mechanism#step2|Attention · Every Word Decides Where to Look]].
ctl.res: Resolution
ctl.f: Compression factor f
ctl.p: Patch side
read.pix: Numbers in the pixel image (H×W×3)
read.lat: Numbers in the latent
read.tok: Patch tokens
read.pairs: Pairs computed by self-attention
unit.m: {v} million
unit.lat: {v} ({s}×{s}×{c})
unit.sci: {m}×{e}
say.pixel: f = 1 means no compression: work directly on pixels. The {res}×{res} picture is cut into {tok} tokens, and self-attention computes {pairs} pairs per layer.
say.latent: A {res}×{res} picture compressed by {f} has {r} times fewer numbers; cut into {tok} tokens, self-attention computes {pairs} pairs per layer. Cutting pixels directly with the same patch side would give {ptok} tokens and {ppairs} pairs, which is {x} times the current count.
:::

With default settings (512×512, <span class="m">f</span> = 8, patch side 2): the pixel image has 786,432 numbers, the latent 64×64×4 has only 16,384, **48** times fewer; it is cut into **1,024** tokens. Transformer self-attention cost grows with the square of the token count, and the token count depends only on the spatial grid: cutting pixels with the same patch side would give 65,536 tokens, <span class="m">f</span>² = 64 times as many, so the number of pairs would be 64² = 4,096 times the current count. This is why almost all large-scale image and video models work in latent space, and why video additionally compresses in time (Chapter 10).

How does text "steer"? The text encoder first turns the prompt into a sequence of vectors (for how words become vectors, see [[embeddings#step1|Word Embeddings]]). Several layers of the denoising network include cross-attention: each image position "looks up" which words are relevant to itself and pulls in their information. The algorithm is the same as an attention head in a language model, except that the queries come from the image while the keys and values come from the text (for how one head is computed, see [[how-a-chatbot-writes#ch5|How One Attention Head Is Computed]]). The guidance of Chapter 7 applies here too: the unconditional case is an empty prompt. Later models (such as the MM-DiT of Chapter 10) no longer separate primary and secondary roles, but put text tokens and image tokens into one Transformer that attend to each other.

The latent space has a cost: the autoencoder loses detail (small text, fingers), and its quality sets the ceiling for the whole system. How to design this latent space is still an active research question (for example, the "representation autoencoders" of Chapter 10). The counting here covers only attention pairs, not the full computation. {.take}

## Where the frontier is (as of November 2026) {#ch10}

::: strings
toc: Where the frontier is (as of November 2026)
:::

The mathematical framework has settled: what is in Chapters 1–9 is textbook material. The competition now lies in three places: how networks and latent spaces are built, how to use fewer steps, and how to know whether generation is good. {.law}

Each item below is dated and sourced; the full links are in BRIEF.md in this page's folder. My training data has a cutoff date. This chapter was written from primary sources (papers, technical reports, court documents, official blogs) consulted on 11 November 2026, and reviewed again on 2 December 2026. It will go out of date.

Labels: <span class="tag e">Established</span> mathematics or conclusions already in textbooks; <span class="tag d">Demonstrated</span> built and publicly reported by someone; <span class="tag c">Claimed</span> the parties' own statements, or unreplicated preprints; <span class="tag x">Disputed</span> where positions differ. {#legend}

### The shape of today's systems {#h.arch .sec}

::: html ch10-html
:::

### A public scoreboard: ImageNet 256×256 {#h.recs .sec}

The most common public comparison generates 256×256 images across the 1000 ImageNet classes and reports FID (lower is better). The numbers below are as reported by the authors. The evaluation details of different papers (whether guidance is used, the number of samples, which feature network) are not identical, so the comparison is only rough. Where the "steps" column says "multi-step", the paper's abstract gives no specific number. {#recs.p}

::: html ch10-html-2
th.what: Method
th.nfe: Steps
th.fid: FID
th.when: Date and status
:::

### Open problems {#h.open .sec}

::: html ch10-html-3
:::

### What the next step needs {#h.next .sec}

From the facts above, the next step depends on at least three things, none of them settled: **whether one-step generation can keep multi-step quality for large text-to-image and video models** (on ImageNet, one-step results are already close to multi-step, but that is a class-conditional benchmark); **whether evaluation can keep up**, that is, whether there is a more reliable, widely accepted automatic metric than FID, without which "progress" itself is hard to measure; and **rules for training data**, that is, how courts and regulators in the UK, the US and elsewhere will finally answer whether "training on copyrighted works needs a licence". I make no prediction on these. {#next}

::: strings
tier.e: Established
tier.d: Demonstrated
tier.c: Claimed
tier.x: Disputed
arch.1.tier: e
arch.1.when: 2015 / 2020 / 2021
arch.1.text: The noising-denoising framework (Chapters 2–6). Sohl-Dickstein et al. proposed it in 2015; Ho et al. 2020 (DDPM) brought it to the best image quality of its time; Song et al. 2021 unified it into SDEs and the probability-flow ODE.
arch.1.who: arXiv:1503.03585; 2006.11239; 2011.13456 (ICLR 2021)
arch.2.tier: d
arch.2.when: 2022-12
arch.2.text: Diffusion Transformer (DiT): a Transformer processes the patches of the latent space, replacing the original convolutional U-Net. The larger the compute, the lower the FID, reaching 2.27 at ImageNet 256×256.
arch.2.who: Peebles & Xie, arXiv:2212.09748
arch.3.tier: d
arch.3.when: 2024-03
arch.3.text: Stable Diffusion 3 paper: trained with rectified flow (flow matching with straight paths); text and image tokens each have their own weights and attend to each other bidirectionally in one Transformer; reports that the loss falls predictably with scale.
arch.3.who: Esser et al., arXiv:2403.03206
arch.4.tier: d
arch.4.when: 2024-10
arch.4.text: Meta Movie Gen: a 30-billion-parameter Transformer trained with a flow-matching objective; video is first compressed 8× in each of time, height and width; up to 16 seconds (16 frames per second, 73,000 tokens), 1080p, with synchronised sound; 50 steps by default.
arch.4.who: Polyak et al., arXiv:2410.13720
arch.5.tier: d
arch.5.when: 2025-03
arch.5.text: Alibaba's open-source Wan (Wanxiang) video model: 1.3 and 14 billion parameters; diffusion Transformer + flow matching (rectified flow); video autoencoder compressing 4×8×8 (time×height×width); usually about 50 steps at inference; weights and code public.
arch.5.who: Team Wan, arXiv:2503.20314
arch.6.tier: d
arch.6.when: 2025-09
arch.6.text: ByteDance Seedream 4.0: diffusion Transformer + high-compression autoencoder; accelerated with adversarial distillation, distribution matching, [[what-a-frontier-model-takes#ch9|quantization]] and others; the report gives about 1.8 seconds for a 2K image (excluding prompt rewriting).
arch.6.who: Team Seedream, arXiv:2509.20427
arch.7.tier: d
arch.7.when: 2026-05
arch.7.text: Qwen-Image-2.0: multimodal diffusion Transformer that encodes conditions with the vision-language model Qwen3-VL, supporting instructions of up to about 1000 tokens (posters, slides and other multi-text content).
arch.7.who: Qwen team, arXiv:2605.10730
arch.8.tier: d
arch.8.when: 2024-07 / 2024-10
arch.8.text: Sound: Stable Audio Open is latent diffusion (a DiT of about 1.06 billion parameters), up to 47 seconds, 44.1 kHz stereo, using DPM-Solver++ with 100 steps and guidance strength 7, trained only on data under Creative Commons licences. F5-TTS uses flow matching + DiT for speech synthesis, reporting a real-time factor of 0.15.
arch.8.who: Evans et al., arXiv:2407.14358; Chen et al., arXiv:2410.06885
arch.9.tier: d
arch.9.when: 2023-03 → 2025-05
arch.9.text: Few-step generation: consistency models reach FID 3.55 in one step (CIFAR-10) and 6.20 (ImageNet 64); adversarial diffusion distillation in 1–4 steps, where the authors report that 4 steps reach SDXL's level; FLUX.1 [schnell] (12 billion parameters, Apache-2.0), whose model card states 1–4 steps; continuous-time consistency models reach FID 1.88 in 2 steps on ImageNet 512, within 10% of the best diffusion models; MeanFlow, trained from scratch, reaches FID 3.43 in one step (ImageNet 256).
arch.9.who: Song et al., ICML 2023; Sauer et al., arXiv:2311.17042; Black Forest Labs model card (consulted 2026-11-11); Lu & Song, ICLR 2025; Geng et al., arXiv:2505.13447
arch.10.tier: c
arch.10.when: 2024-02 → 2026-05
arch.10.text: Most closed systems do not disclose their architecture. OpenAI's February 2024 Sora report says it is a diffusion Transformer working on the "spacetime patches" of compressed video, but gives no model details. Google's Veo 3.1 (the April 2026 official blog introduced the cheaper Lite version) and Gemini Omni Flash, released on 19 May 2026, have published no architecture, parameters or step counts. This page cannot tell whether they are diffusion or flow models.
arch.10.who: OpenAI, "Video generation models as world simulators"; Google Cloud blog 2026-04-04; Business Today and The Next Web reports of 2026-05-19
open.1.tier: x
open.1.when: since 2023-11
open.1.text: <b>How to evaluate.</b> FID extracts features with the 2015 Inception network and assumes the features are normally distributed. Jayasumana et al. point out that it often disagrees with human judgement and can give different conclusions for different sample sizes, and argue for CMMD, which is based on CLIP features and MMD. Yet this table and almost all papers still use FID as the main comparison. Chapter 7 also showed that FID and IS move in opposite directions under guidance: a single score cannot represent both "resemblance" and "coverage".
open.1.who: Jayasumana et al., arXiv:2401.09603 (CVPR 2024)
open.2.tier: d
open.2.when: 2023 → 2026
open.2.text: <b>How to control.</b> Control beyond the prompt (composition, placing objects at specified locations, multi-turn editing, text rendering, character consistency) is the main selling point of recent technical reports. For example, Seedream 4.0 and Qwen-Image-2.0 both put editing and multi-image composition into a single model. These abilities are mostly reported through human evaluation; there is no unified public benchmark.
open.2.who: arXiv:2509.20427; 2605.10730
open.3.tier: x
open.3.when: 2023-01 / 2023-10
open.3.text: <b>Memorisation.</b> On one side, Carlini et al. extracted more than a thousand training-image copies from several image diffusion models (from Stable Diffusion, they found 94 in 175 million generations), concluding that diffusion models protect privacy worse than GANs, and that repeated training images are the easiest to copy. On the other side, Kadkhodaie et al. found that with enough data, two networks trained on non-overlapping data learn almost the same distribution and generate new images (Chapter 8 demonstrated these two sides at small scale). How much is copied depends on data duplication, model size and training length.
open.3.who: Carlini et al., arXiv:2301.13188; Kadkhodaie et al., ICLR 2024
open.4.tier: x
open.4.when: 2025-11 → 2026-11
open.4.text: <b>Copyright (UK).</b> Getty Images v Stability AI: on 4 November 2025 the High Court in London ruled that the model weights do not store or contain Getty's images, so they are not an infringing copy in the legal sense and the secondary infringement claim fails. However, some early versions generated images bearing Getty or iStock-style watermarks, which constitutes trade mark infringement (the court said the finding was "extremely limited" in scope). On 16 December the court granted Getty permission to appeal on the meaning of "infringing copy", calling it a legal question no court had yet considered. The Court of Appeal sat on 11–12 November 2026 and considers only this question. As of 2 December 2026 no judgment has been given, and law-firm commentary expects a ruling in spring or summer 2027.
open.4.who: [2025] EWHC 2863 (Ch); [2025] EWHC 3343 (Ch); hearing reports from IPKat 2026-11 and BCLP 2026-11-17
open.5.tier: x
open.5.when: 2025-05 → 2026
open.5.text: <b>Copyright (US).</b> Part 3 of the US Copyright Office's report of May 2025 (pre-publication version) holds that "fair use" is not a blanket exemption for training, and must be judged case by case by purpose and effect on the market. If a model is built to generate things very similar to the originals, a "transformative use" argument is hard to sustain. AI companies argue that training only extracts statistical patterns and the model stores no works, so it is transformative use. (The UK court in the Getty case also found that the weights contain no copies of images, but that was a different question under UK law.) The Andersen case, in which artists sue Stability AI, Midjourney and others, is still pending in the Northern District of California as of 2 December 2026, with no merits ruling; summary judgment and class certification hearings are listed for 17 February 2027 (dates may change). Part 3 of the Copyright Office report is still a pre-publication version.
open.5.who: US Copyright Office, "Copyright and Artificial Intelligence, Part 3" (pre-publication version); Andersen v. Stability AI (US District Court, Northern District of California)
rec.1.what: DiT-XL/2 (diffusion Transformer, with guidance)
rec.1.nfe: multi-step
rec.1.fid: 2.27
rec.1.when: 2022-12, preprint (author-reported)
rec.2.what: Representation autoencoder RAE + DiT variant (with / without guidance)
rec.2.nfe: multi-step
rec.2.fid: 1.13 / 1.51
rec.2.when: 2025-10, preprint (author-reported; a follow-up preprint of 2026-05 reports 1.06 with guidance)
rec.3.what: MeanFlow (trained from scratch)
rec.3.nfe: 1
rec.3.fid: 3.43
rec.3.when: 2025-05, preprint (author-reported)
rec.4.what: Priming Models (two-stage trained one-step generator)
rec.4.nfe: 1
rec.4.fid: 1.19
rec.4.when: 2026-10, preprint v2 2026-11-04 (author-reported, no independent replication seen)
rec.5.what: Continuous-time consistency model (ImageNet 512×512, different resolution)
rec.5.nfe: 2
rec.5.fid: 1.88
rec.5.when: 2024-10, ICLR 2025
:::

## Five questions to ask when you read news about a new generative model {#ch11}

::: strings
toc: Five questions to ask when you read news about a new generative model
:::

To understand a new model you do not need all its details. Ask how many steps it takes, in which space it works, how strong the guidance is, what it is scored with, and where its training data came from, and you will know what it really improves. {.law}

Each model in the first ten chapters corresponds to a question you can put to any new system:

{.plain .qs}
1. **How many steps does it take?** (Chapters 5 and 6) One, four or fifty steps differ by tens of times in compute. Is "faster" due to fewer steps (distillation, flow matching, reflow), or to faster hardware? How much quality does the few-step version lose against the multi-step one? {#q1}
2. **In which space does it work?** (Chapter 9) How many times has the latent space been compressed? Problems with small text and fingers often trace back to the autoencoder, not the denoising network. {#q2}
3. **How large is the guidance?** (Chapter 7) A striking example picture may have been made with large guidance, at the cost of diversity. Generate several more from the same prompt and see whether they all look alike. {#q3}
4. **What is it scored with?** (Chapter 10) FID or human preference evaluation? On which dataset, with how many samples, and with or without guidance? Two numbers obtained under different conditions cannot be compared directly. {#q4}
5. **What has it seen?** (Chapter 8) Where did the training data come from, was it de-duplicated, and was there a check for whether it copies training images? This is both a quality question and a legal one. {#q5}

All these systems do the same thing: *start from an easily sampled distribution (normal noise), follow a learnt direction field, and arrive at a distribution that cannot be sampled directly (real images)*. The direction field is learnt by the simple regression problem of guessing the noise. Its optimum is a conditional mean, so one step only reaches the average and many steps are needed. The straighter the paths, the fewer the steps. Amplifying the conditional direction trades diversity for resemblance. And if that optimum were truly learnt, it would only copy the training set. {#sum .sum tag=div}

Related pages: [[llm-sampling#step1|How an LLM Writes Word by Word]] (another way of generating: one word at a time, by sampling); [[gradient-descent#step0|Gradient Descent · Feeling Your Way Downhill]]; [[backpropagation#step2|Backpropagation · Error Flows Back Through the Network]]; [[attention-mechanism#step2|Attention · Every Word Decides Where to Look]]; [[markov-chains#step3|Markov Chains · The Next Step Depends Only on Now]]. {#links style="margin-top:2em"}

::: footer
**Models and sources.** Chapter 1: rejection sampling; the acceptance rate of a blob, (√(2π)σ/2)<sup>d</sup>, is an exact formula. Chapter 2: the forward process and the linear noise schedule (β from 10⁻⁴ to 0.02, T = 1000), Ho, Jain & Abbeel 2020, equation (4). Chapter 3: scores and (annealed) Langevin dynamics, Song & Ermon 2019 (NeurIPS). Chapter 4: the ε-prediction objective L<sub>simple</sub>, Ho et al. 2020, equation (14); Tweedie's formula, Efron 2011 (JASA 106:1602–1614). Chapter 5: DDPM ancestral sampling (Ho et al. 2020, algorithm 2) and DDIM (Song, Meng & Ermon 2021, equations 12 and 16). Chapter 6: reverse SDE and probability-flow ODE, Song et al. 2021 (ICLR); flow matching, Lipman et al. 2023 (ICLR); rectified flow and reflow, Liu, Gong & Liu 2023 (ICLR). Chapter 7: classifier-free guidance, Ho & Salimans 2022, equation (6). Chapter 8: the optimal denoiser for the empirical distribution; Carlini et al. 2023; Kadkhodaie et al. 2024. Chapter 9: latent diffusion and cross-attention, Rombach et al. 2022 (CVPR). Starting point of diffusion models: Sohl-Dickstein et al. 2015 (ICML).

**What this page chose itself.** The spiral (24 blobs, standard deviation 0.07 each), the two moons (12 blobs per class, standard deviation 0.25), Langevin's noise levels and step sizes, the network size (48×48), the training steps, the distance measure (sliced Wasserstein over 64 directions against 40,000 real samples), and the 1.5× threshold for "indistinguishable" were all chosen for this page, not taken from papers. All random numbers have fixed seeds, so the numbers you see each time you open the page are the same.

**About the author.** This page was written by Claude (Anthropic's AI). The model can be checked line by line in <code>models.js</code>; the training script is <code>train.cjs</code>, and the tests are <code>tests/models.cjs</code>. The facts in Chapter 10 are as of 11 November 2026, reviewed on 2 December 2026.
:::
