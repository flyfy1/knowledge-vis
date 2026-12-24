---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Kalman filter steps"
pageTitle: "Kalman Filter: One Better Estimate from Two Uncertain Ones"
tagline: "A small robot moves along a straight corridor, and nobody can see exactly where it is. You have two reports, both somewhat wrong: a prediction from how it moves, and a laser reading. How do you blend them every second into one better estimate, and know how far off it may be?"
foot: "Kalman Filter · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Kalman Filter Explained: Predict, Update and an Example"
category: "Signals & Control"
stage: "University"
langLabel: "Language"
c0a: "Where the robot could be (x-axis: position, m)"
c0b: "Error σ of the blend as the weight w changes (x-axis: w)"
c1a: "Estimate after k readings (y-axis: position, m)"
c1b: "Weight K given to each reading (y-axis: K)"
c2a: "Sawtooth of the error σ = √P (y: m; x: second k)"
c2b: "Gain K each second (y-axis: K)"
verdictOver: "too low: the filter is overconfident"
verdictUnder: "too high: the filter is overcautious"
verdictOk: "within 20% of the measured value"
c4a: "Position (y-axis: m)"
c4b: "Velocity (y-axis: m/s)"
c5a: "Estimate error: estimate − true position (y-axis: m)"
c5b: "Position error σ (y-axis: m)"
:::

## What is a Kalman filter? How to blend two uncertain numbers {#step0 h2=h0t pre=1}

::: strings
nav0: "Blend"
:::

::: html step0-1
kick0: "Blend"
:::

A **Kalman filter** estimates something as the readings come in. Each step does two things: **predict** the next state with a model of the motion, then **update** it with the new measurement. How much each counts depends on how uncertain it is, and that share is the **Kalman gain K**. {#x0p1 .explain}

**Worked example:** the model predicts 10.0 m and is typically off by 1.0 m. The laser reads 11.2 m and is typically off by 0.6 m. Square both errors: 1.00 and 0.36. The laser’s share is K = 1.00 ÷ (1.00 + 0.36) ≈ **0.735**, so the estimate is 10.0 + 0.735 × (11.2 − 10.0) ≈ **10.88 m**. Its typical error is √(0.265 × 1.00) ≈ **0.51 m**, smaller than either report’s. {#x0p2 .explain}

Why K is the best weight {#x0h3 .sub tag=h3 i18n=text}

Two independent position reports, each with its own error. In what proportion should you mix them so that the blend is as accurate as possible? Describe the typical size of an error by its **standard deviation σ** (in metres): σₚ for the prediction, σᵣ for the measurement. Their squares are **variances**: P = σₚ² for the prediction, R = σᵣ² for the measurement. The blend is estimate = (1 − w)·prediction + w·measurement, where w is the weight on the measurement. With independent errors, the blend has variance **(1 − w)²P + w²R**. That is smallest at **w = K = P / (P + R)**, and this K is the **Kalman gain**: whichever report has the smaller variance gets the bigger say. For what happens in a tunnel, with no satellites in reach, see [[how-gps-finds-you#ch8|How Does GPS Work, chapter 8]]. {#s0e .explain}

::: html step0-2
s0t: "Can you find a weight that beats K?"
s0lgP: "Prediction 10.0 m ± σₚ"
s0lgZ: "Measurement 11.2 m ± σᵣ"
s0lgB: "Blend at your w"
s0lgK: "Best point w = K"
sp0: "Prediction error σₚ (m)"
sr0: "Measurement error σᵣ (m)"
w0: "Weight on the measurement w"
snapK: "Set w to the best K"
:::

What to try: keep both σ values fixed and drag only w. The white dot slides along the lower curve and bottoms out at the orange line (K). Then raise the measurement error and watch the orange line move left: the less trustworthy the laser, the less weight it gets. The bell curves on top show where each report places the robot; narrower means surer. {#s0hint .hint i18n=text}

::: strings
exTiny: "less than 0.1"
s0readout: "Your w = {w}: estimate {x} m, error σ = {sd} m, {ex}% worse than the best. Best K = P/(P+R) = {K}: estimate {bx} m, σ = {bsd} m. That beats both the prediction ({sp} m) and the measurement ({sr} m)."
:::

## Measure the same spot 30 times: is averaging enough? {#step1 h2=h1t pre=1}

::: strings
nav1: "Repeat"
:::

::: html step1-1
kick1: "Repeat"
:::

The robot is parked, and the laser keeps measuring its position (σᵣ = 0.5 m each time, independent errors). Each new reading is blended in with the rule <a href="#step0">above</a>. What happens to the weight K? The result of one blend is the “prediction” for the next, and its variance P shrinks with every blend: new P = (1 − K)·P. So K = P/(P + R) keeps falling. The more evidence you already have, the less any one new reading can move you. It all starts from a **prior** guess of 3.0 m, with an error σ₀ that you choose. (The true position is 5.00 m; the page knows this, the filter does not.) With a huge σ₀ the gains run 1, 1/2, 1/3, …, the estimate is exactly the **running average** of the readings, and its error shrinks like σᵣ/√k ([[central-limit-theorem#step3|Central limit theorem: why an average’s error goes as σ/√n]]). With a tiny σ₀ the filter trusts the wrong 3.0 m far too much ([[bayes-updating#step5|Bayesian updating: how much data it takes to wash out a prior]]). {#s1e .explain}

::: html step1-2
s1t: "Measure the same spot 30 times. How much weight should reading k still get?"
s1lgZ: "Readings"
s1lgX: "Kalman estimate ±2σ"
s1lgM: "Running average"
s1lgT: "True position 5.00 m"
s1lgR: "1/k (reference)"
s01: "Error σ₀ of the 3.0 m prior (m)"
next1: "One more reading"
play1: "Run to 30 readings"
reset1: "Start over"
reroll1: "New measurement noise"
:::

What to try: set σ₀ to 10 m and run to 30. The bars on the lower plot hug the grey 1/k curve, and the cyan line almost coincides with the dashed white average. Then set σ₀ to 0.1 m and start over: the bars are short from the start, and the cyan line takes ages to climb towards 5 m. The shaded blue band is the filter’s own ±2σ claim; with σ₀ too small the truth sits outside it. The filter is too sure of itself. {#s1hint .hint i18n=text}

::: strings
s1none: "No readings yet (k = 0/30): the estimate is the 3.0 m prior with σ = {s0} m. Press “One more reading” to begin."
s1readout: "{k}/30 readings. This one got K = {K}. Estimate {x} m (truth 5.00 m, off by {err} m); the filter rates its own error at σ = {sd} m. The plain average of the same {k} readings is {mean} m."
:::

## Predict and update: how does the Kalman filter loop work? {#step2 h2=h2t pre=1}

::: strings
nav2: "Predict, update"
:::

::: html step2-1
kick2: "Predict, update"
:::

Four steps by hand. The robot gets a random push of about 0.3 m each second (Q = 0.3² = 0.09) and the laser error is 1 m (R = 1). Start from the estimate x = 10.0 with variance P = 1. In each row, first P⁻ = P + Q, then K = P⁻ ÷ (P⁻ + R), then correct x and P. {#x2p1 .explain}

::: html step2-2
x2t2r0a: "Second"
x2t2r0b: "Reading z (m)"
x2t2r0c: "Predicted variance P⁻"
x2t2r0d: "Gain K"
x2t2r0e: "New estimate x (m)"
x2t2r0f: "New variance P"
:::

K falls from 0.52 towards about 0.26 but never to 0, because every prediction adds some uncertainty back. With R = 1, P happens to equal K in this table. P is computed from the model. It says how far off the estimate should typically be, not how far off it is right now. {#x2p3 .explain}

How the error rises and falls {#x2h4 .sub tag=h3 i18n=text}

Every second, unseen bumps shove the robot by a small random amount. How does the estimate’s error evolve? Each second has two halves. **Predict**: push the estimate forward one second using the motion model. The robot may have been bumped by an unknown amount, so the variance grows by the **process noise** Q = σ_q² (σ_q is the typical random shift per second): P⁻ = P + Q. **Update**: blend in a reading of variance R = σᵣ² with K = P⁻/(P⁻ + R), giving P = (1 − K)·P⁻, a smaller error. Between the rise and the fall, P settles at a **steady state** where each rise exactly cancels each fall. There one more round changes nothing: P = (P + Q)·R ÷ (P + Q + R). This is the **Riccati equation** for this example. Notice that the readings themselves never appear in this recursion: how the error evolves can be worked out before a single reading arrives. {#s2e .explain}

::: html step2-3
s2t: "Once the robot moves, why does the error stop shrinking?"
s2lgUp: "Predict: error rises"
s2lgDown: "Update: error falls"
s2lgSS: "Steady-state values"
sq2: "Process noise σ_q (m per second)"
sr2: "Measurement error σᵣ (m)"
play2: "Play 25 seconds, half-step by half-step"
all2: "Show all"
:::

What to try: press play and watch each second draw one stroke up (predict) and one stroke down (update). The top and bottom edges of the sawtooth each close in on an orange dashed line. Then drag only the process noise: the whole sawtooth lifts and K∞ grows. The more the robot wanders, the less an old estimate is worth, and the more the filter listens to the laser. The starting error is fixed at 2 m. {#s2hint .hint i18n=text}

::: strings
s2progress: "{c}/25 seconds played. "
s2readout: "{prog}Steady state: σ⁻ = {pm} m after predicting, σ = {pp} m after updating, K∞ = {K} (K is within 1% of K∞ from second {n} on). σ_q/σᵣ = {ratio}."
:::

## Kalman filter vs moving average and exponential smoothing {#step4 h2=h4t pre=1}

::: strings
nav4: "vs averaging"
:::

::: html step4-1
kick4: "vs averaging"
:::

A moving average gives the last few readings equal weight. A longer window is smoother but lags more: after a sudden change, the old readings must all leave the window first. A Kalman filter needs no window. It works out the weight from the errors, can look ahead with a model, and reports its own uncertainty. {#x4p1 .explain}

In the simplest case they nearly meet. If you track one randomly drifting number with fixed Q and R, K settles, and every step becomes x ← x + K(z − x). That is **exponential smoothing** with smoothing factor α = K (<a class="xlink" href="https://faculty.nps.edu/awashburn/Files/Notes/KalmanIntro.pdf" rel="noopener">Washburn’s notes</a>). The settled K depends only on the ratio of σ_q to σᵣ: {#x4p2 .explain}

::: html step4-2
x4t3r0b: "Settled K"
x4t3r0c: "Estimate error ÷ σᵣ"
x4t3r0d: "Like averaging the last"
x4t3r1d: "40 readings"
x4t3r2d: "20 readings"
x4t3r3d: "6.7 readings"
x4t3r4d: "2.2 readings"
x4t3r5d: "1.2 readings"
:::

The last column is the window that would suppress measurement noise equally well, 2 ÷ K − 1. A sudden change in the real motion does not raise K by itself; to keep up you must raise Q or change the model. {#x4p4 .explain}

Try it: a sudden change {#x4h5 .sub tag=h3 i18n=text}

Both filters get the same 100 readings, each with an error of about 1 m. At reading 50 something changes without warning. Either the object jumps 4 m, or a cart that has driven at a steady 1 m/s turns round. For the cart the Kalman filter assumes a steady speed and tracks position and speed together, as <a href="#step5">further down</a>. Here Q describes how much change the filter expects from one reading to the next. {#x4p6 .explain}

::: html step4-3
c6a: "Position (m) over 100 readings"
c6b: "Estimate minus truth (m)"
v6L: "What changes"
v6a: "A sudden 4 m jump"
v6b: "A cart turns round"
w6L: "Moving average window (readings)"
q6L: "Change the Kalman filter expects per reading"
l6t: "truth"
l6z: "readings"
l6m: "moving average"
l6k: "Kalman"
:::

What to try: with the jump, widen the window. The average gets calmer before reading 50 and slower after it. Then do the same with the Kalman filter by lowering the expected change. With the cart, the moving average trails behind even before the turn, because it averages old positions. The Kalman filter does not, since it knows about speed. But set the expected change very low, and the filter believes so firmly in its steady speed that it drives straight on after the turn. {#x4hint .hint i18n=text}

::: strings
r6: "Typical error over the 25 readings before the change: moving average {mb} m, Kalman {kb} m, raw readings {rb} m. Over the 20 readings after it: moving average {ma} m, Kalman {ka} m, raw readings {ra} m. {x}"
r6x: "To cover 90% of the jump, leaving noise aside, the average needs {cm} and Kalman {ck}."
r6n1: "1 reading"
r6n: "{n} readings"
r6never: "more than the 50 readings left"
:::

## How to tune Q and R: what if the process noise is wrong? {#step3 h2=h3t pre=1}

::: strings
nav3: "Tune Q and R"
:::

::: html step3-1
kick3: "Tune Q and R"
:::

R can be measured: keep the object still, read the sensor many times and take the variance. Q covers whatever the model leaves out. It is harder to measure and is usually tuned on recorded data. A larger Q trusts the readings more, so the estimate reacts fast but jitters; a smaller Q trusts the model more, so it is smooth but late. {#x3p1 .explain}

The filter has to be told how big the process noise σ_q is. When that assumption is off, how does the estimate suffer? This is a **simulation**: the robot random-walks for 120 seconds with a true σ_q of 0.3 m per second, and readings have σᵣ = 1.0 m (the filter knows σᵣ). The slider changes only the filter’s **assumed** σ_q, never the data. The yardstick is the **root-mean-square error (RMSE)**: over seconds 20–119, square each “estimate − true position”, average, take the square root. It is in metres, and smaller is better. The filter also reports its own error (its steady-state σ). With σ_q assumed too small, it understates its error several times over; with σ_q near the truth, it lands within 20% of the measured RMSE (the measured value itself wobbles with the particular run). {#s3e .explain}

::: html step3-2
c3a: "The 120-second run (y-axis: position, m)"
c3b: "Error vs assumed σ_q (log x-axis)"
s3lgT: "True position"
s3lgZ: "Readings"
s3lgX: "Estimate"
s3lgR: "Measured RMSE"
s3lgC: "Filter’s own σ"
s3lgM: "RMSE of raw readings"
s3lgQ: "True σ_q = 0.3"
q3: "Filter’s assumed σ_q (m per second, log scale)"
reroll3: "New simulated run"
:::

What to try: drag the assumed σ_q all the way left (0.01). In “The 120-second run” the cyan line is sluggish and always takes corners late; in “Error vs assumed σ_q” the cyan dot (measured RMSE) is high while the orange dot (its own σ) is low: it thinks it is doing well. Drag it all the way right (3): the cyan line jitters along with every reading. Then come back to the vertical line. Use “New simulated run” to see whether the minimum stays near the truth. In this page’s 5 runs it always lands on the grid point 0.28 or 0.35. {#s3hint .hint i18n=text}

::: strings
s3readout: "Assumed σ_q = {q} m/s (true 0.3): measured RMSE = {rmse} m, filter’s own σ = {cl} m, {verdict}. Using the raw readings gives RMSE = {mr} m. In this run the lowest RMSE comes at an assumed σ_q of {bq} (RMSE {br} m)."
:::

## 2-D Kalman filter: how can it find velocity from position alone? {#step5 h2=h5t pre=1}

::: strings
nav5: "Velocity"
:::

::: html step5-1
kick5: "Velocity"
:::

The robot drives at about 1.2 m/s (its speed drifts by about 0.02 m/s each second), and the laser measures position only (σᵣ = 1.5 m). Can the filter recover the velocity too? Write the **state** as two numbers: position p and velocity v. Predict: p ← p + v·(1 s); v stays put. The key is the **covariance matrix P**. Its diagonal holds the variances of p and v; its off-diagonal says how their errors move together, summed up by the **correlation ρ** (from −1 to 1). After one prediction, a velocity that is too high also leaves the position too high, so ρ turns positive. When a reading then says “further along than predicted”, the two parts of the gain, K_p and K_v, push position and velocity up together. The “2σ error ellipse” plot shows exactly that **2σ ellipse**: the true (p, v) lies inside it about 86% of the time, and a tilted ellipse means ρ ≠ 0 ([[eigenvectors#step5|Eigenvectors: the ellipse’s axes are the covariance’s eigenvectors]]). {#s4e .explain}

::: html step5-2
s4t: "You only measure position. How can you possibly estimate velocity?"
c4c: "2σ error ellipse (x: position m, y: velocity m/s)"
s4lgT: "Truth"
s4lgZ: "Readings (position only)"
s4lgX: "Estimate ±2σ"
s4lgE: "Current ellipse"
s4lgH: "Ellipses of earlier seconds"
k4: "Time k (s)"
play4: "Play from 0 to 40 s"
reroll4: "New noise"
zoom4: "Zoom ellipse ×5 (display only)"
:::

What to try: press play and watch the “Velocity” plot first. The velocity estimate starts at 0 and climbs to about 1.2 within a few seconds while the shaded blue band narrows, even though velocity is never measured. Meanwhile, in the “2σ error ellipse” plot, the ellipse tilts sharply in seconds 1–2 (ρ turns positive) and then shrinks. It gets small later on; switch on “Zoom ×5” to see that the tilt is still there. {#s4hint .hint i18n=text}

::: strings
zoomOn: " (ellipse zoomed ×5)"
s4readout: "Second {k}/40: velocity estimate {v} ± {sv} m/s (2σ; truth {vt}), position error σ = {sp} m, ρ = {rho}, gains K_p = {kp}, K_v = {kv}. Seconds so far with the true velocity inside the ±2σ band: {cov}/{k}."
s4start: "Second 0: no readings yet. Prior p = 0 with σ = {sp0} m, v = 0 with σ = {sv0} m/s, ρ = 0 (the ellipse is upright)."
:::

## What happens when the sensor drops out for a few seconds? {#step7 h2=h7t pre=1}

::: strings
nav7: "Dropout"
:::

::: html step7-1
kick7: "Dropout"
:::

The robot passes a stretch the laser cannot see (grey shading), so there are no readings for several seconds. How fast does the error grow, and how long does it take to recover once readings return? With no reading, only the **predict** half-step runs: the estimate coasts forward at its current velocity, and the variance only rises. The position error keeps climbing, and the larger the velocity uncertainty (σ_v), the faster it climbs: a slightly wrong velocity adds fresh position error every second, so after t seconds that term alone contributes σ_v·t. The top plot shows **estimate − true position** (in m) with the filter’s own ±2σ band; the bottom plot is the sawtooth of the position error σ. The model is the one from the <a href="#step5">previous section</a>, with one fixed set of noise. {#s5e .explain}

::: html step7-2
s5t: "The laser is blocked for a few seconds. What happens to the estimate?"
s5lgE: "Estimate − truth"
s5lgB: "Own ±2σ band"
s5lgG: "Seconds without readings"
g5a: "Dropout starts at second"
g5b: "Dropout length (s)"
:::

What to try: leave the start alone and step the length from 0 up to 15. Inside the shading the bottom curve climbs without a single tooth (no reading pulls it down), and the shaded blue band on top opens up with it. Then look just right of the shading: a few readings pull the error back down. Finally move the start all the way left (second 5). The velocity is not pinned down yet (σ_v in the readout is several times larger), so a dropout of the same length lets the error grow much faster. {#s5hint .hint i18n=text}

::: strings
s5readout: "Just before the dropout: position error σ = {before} m, velocity error σ_v = {sv} m/s. In the dropout’s last second the position error is {peak} m, {ratio}× the value before. {rec}The largest “estimate − truth” during the dropout is {maxerr} m."
s5rec: "After readings return, reading number {n} brings the position error back within 1.1× its pre-dropout value. "
s5norec: "By second 50, the position error has not yet come back within 1.1× its pre-dropout value. "
s5none: "No dropout (length 0 s): the position error holds at about {ss} m. Drag the dropout length to the right."
:::

## Common questions about the Kalman filter {#step8 h2=h8t pre=1}

::: strings
nav8: "Q&A"
:::

::: html step8-1
kick8: "Questions"
:::

What is a Kalman filter used for? {#x8h1 .sub tag=h3 i18n=text}

Navigation of aircraft, spacecraft and ships, robot motion planning, sensor fusion, target tracking, and also signal processing and econometrics. It was built into the Apollo navigation computer (<a class="xlink" href="https://en.wikipedia.org/wiki/Kalman_filter" rel="noopener">Wikipedia</a>). See [[inside-a-phone|inside a phone]] for one in your pocket, and [[how-weather-is-forecast#ch4|weather forecasting]] for how observations and forecasts are combined. {#x8p2 .explain}

How is it related to Bayesian updating? {#x8h3 .sub tag=h3 i18n=text}

The update is Bayesian updating: the prediction is the prior, the measurement says how probable each position makes that reading (the likelihood), and the blend is the posterior. With normally distributed errors the posterior is normal too, so a mean and a variance are all you need to store. See [[bayes-updating|Bayesian updating]]. {#x8p4 .explain}

What if the motion is not linear? {#x8h5 .sub tag=h3 i18n=text}

A common choice is the extended Kalman filter (EKF), which replaces the model with a straight-line approximation around the current estimate and then uses the same equations. The unscented version (UKF) sends a few sample points through the real model instead. A **particle filter** follows many candidate states at once and gives more weight to those that fit the readings. All three are approximations, so none is guaranteed to be optimal. {#x8p6 .explain}

What happens after the estimate? {#x8h7 .sub tag=h3 i18n=text}

Often it goes to a controller: estimate position and velocity first, then decide how hard to push, as in the [[inverted-pendulum|inverted pendulum]] and [[pid-control|PID control]]. {#x8p8 .explain}

## Summary: the five Kalman filter equations {#step6 h2=h6t pre=1}

::: strings
nav6: "Equations"
:::

::: html step6-1
kick6: "Equations"
:::

::: html step6-2
s6fin: "Every second runs the same two halves. <strong>Predict</strong> pushes the estimate forward with the model and adds Q to the variance. <strong>Update</strong> blends in the reading with K = P⁻/(P⁻ + R) and multiplies the variance by (1 − K). K is not a knob tuned by feel. It is the solution to “make the blend’s variance as small as possible” (<a href=\"#step0\">blend</a>). It falls as evidence piles up (<a href=\"#step1\">repeated measurement</a>), and in a moving problem it settles where the predict rise balances the update fall (<a href=\"#step2\">predict and update</a>). With several state components, the covariance ties them together, so measuring one corrects another (<a href=\"#step5\">velocity</a>). With no readings, the error grows as the model dictates (<a href=\"#step7\">dropout</a>)."
formula: "Predict: x⁻ = F·x,  P⁻ = F·P·Fᵀ + Q\nUpdate: K = P⁻Hᵀ(H·P⁻Hᵀ + R)⁻¹,  x = x⁻ + K(z − H·x⁻),  P = (I − K·H)·P⁻"
boundary: "Here F is the motion model (for velocity, p ← p + v·1 s), H picks out the measured part (there, position only), and z is the reading. When this holds: the model is linear (F and H are matrices), the noise is zero-mean, independent and normally distributed (Gaussian), and Q and R are known. Then the Kalman filter has the lowest mean-square error of any estimator; with other noise it is still the best linear one. If Q or R is wrong, its self-reported error cannot be trusted (see “Tune Q and R”). For nonlinear models you need variants such as the extended Kalman filter (EKF, which linearises locally) or the unscented Kalman filter (UKF, which pushes a few sample points through the model). Every data set on this page is simulated, not measured."
linksTitle: "Where to go next"
lk1: "→ Bayesian updating: posterior = prior × likelihood ratio; the Kalman update is its Gaussian version"
lk2: "→ PID control: once the state is estimated, how a controller uses the error to push it"
lk3: "→ Eigenvectors: the principal directions of a covariance ellipse"
lk4: "→ Central limit theorem: σ/√n is an iron law"
:::
