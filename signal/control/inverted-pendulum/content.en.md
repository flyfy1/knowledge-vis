---
lang: en
---

::: strings
docTitle: "PID Control Explained: How a Self-Balancing Robot Uses Feedback"
back: ← Knowledge Index
pageTitle: Feedback & Control
tagline: A two-wheeled robot is born unable to stand. What keeps it up is not a bigger motor but a loop spinning hundreds of times a second: measure, compute, push. This page takes that loop apart, layer by layer — and first, it lets you be the controller.
foot: knowledge.integ.life · Feedback & Control — one interaction at a time
rTheta: Tilt θ
rOmega: Angular velocity
rMotor: Motor output
rState: State
stStanding: Standing
stWobbling: Standing (swaying)
stFallen: Fallen
stOsc: Oscillating
stJitter: High-frequency jitter
stConverged: Settled
stOffset: Settled with offset
stRunning: Running
:::

## Push it — it won’t fall {#step0 h2=s0t}

::: strings
nav0: 0 Hook
:::

Step 0 · The trick first {#s0k .step-kicker i18n=text}

This two-wheeled robot has no stand and no hidden gimmick under the floor. It just stands there — **give it a push** and it wobbles twice and rights itself. Now switch “Control” off and push again: same robot, down instantly. The whole difference lives inside one invisible loop: a sensor measures the tilt hundreds of times a second, a controller computes how hard to push back, and the motor obeys at once. This page takes that loop apart. One bit of bookkeeping for the readouts below: the “motor output” percentage is the current push as a share of the motor’s **maximum push (its thrust limit)** — 100% means it is already pushing as hard as it can. {#s0e .explain}

::: html step0-1
btnPush: Give it a push
btnStand: Stand it up
s0ctrl: Control
s0on: On
s0off: Off
:::

You can also grab the body, drag it sideways and let go to watch it rescue itself — with control on, it will even wrestle your hand. {#s0hint .hint i18n=text}

::: html step0-2
start: Start exploring ↓
:::

::: strings
btnReset: Reset
cFallen: Down it goes!
cDrag: Drag the body sideways, let go, watch it recover
:::

## Let it fall first — then save it yourself {#step1 h2=s1t}

::: strings
nav1: 1 No feedback
:::

Step 1 · A world without feedback {#s1k .step-kicker i18n=text}

On the left, the robot with control off. Set a starting angle and let go — it does not topple “slowly”: it falls **faster and faster**, the tilt growing exponentially like a snowball, while the timer tells you how long it lived. On the right, a swing (a hanging pendulum): the same pendulum equation, except one balance point sits on a hilltop and the other in a valley. Poke the valley one and it merely sways; the hilltop one treats a breath as a disturbance. For why a leaning ship comes back upright by herself, see [[why-ships-float#ch3|Why Do Ships Float?, chapter 3]]. For when a leaning tower, which has no motor, comes to a stop, see [[why-the-tower-of-pisa-leans#ch6|Why Does the Leaning Tower of Pisa Lean?, chapter 6]]. {#s1e .explain}

::: html step1-1
s1ang: Starting angle
s1inv: Inverted pendulum (control off)
s1hang: Hanging pendulum (swing)
s1hangNote: The swing keeps a constant amplitude — no growth, no decay (the model has no friction).
s1release: Let go!
:::

How fast does it fall? τ = √(L/g) {#s1tt .sub-h tag=h3 i18n=text}

The starting angle says where the fall begins; one number sets the pace at which it grows: the **time constant τ = √(L/g)**, where L is the rod's length and g = 9.8 m/s². At small angles the tilt grows as e^(t/τ) — a factor of e ≈ 2.7 every τ seconds. Released from rest, the first doubling takes τ·arccosh 2 ≈ 1.32 τ; after that the doubling time quickly shrinks to τ·ln 2 ≈ 0.69 τ. This page's robot has L = 0.5 m, so τ = 0.23 s: 3° to 6° takes 0.30 s, then 6°→12° takes 0.17 s and 12°→24° takes 0.16 s. {#s1te .explain}

::: html step1-3
tbL: Rod length L
tbTau: τ = √(L/g)
tbDbl1: First doubling from rest
tbDbl: Each doubling after
tbFall: 3° to 60°
tbThis: " (this page)"
:::

So **a longer rod is easier to balance**: make L four times longer and every one of these times doubles (√4 = 2), which is why 0.84 s at 0.5 m becomes exactly 1.68 s at 2 m in the table. Balancing a broom on your fingertip is easier than balancing a pencil, not because the broom is lighter but because it gives you more time. Keep the 0.16 s in mind: the next lab asks you to beat it by hand. {#s1tn .hint}

Your turn to be the controller {#s1mt .sub-h tag=h3 i18n=text}

Now you close the loop: use the **◀ ▶** arrow keys (or hold the buttons) to speed up and slow down the wheels, pushing the body back to vertical before it falls. Goal: **survive 10 seconds**. Fair warning — you probably won’t last a few: not because your hands are slow, but because a human feedback loop runs at only about 5–10 Hz (seeing, deciding and pressing takes a hundred milliseconds or two), while this rod’s tilt **doubles roughly every 0.16 s**. The machine’s loop runs 480 times a second. That, more than anything, is why it can stand. {#s1me .explain}

::: html step1-2
s1start: Start the challenge
:::

Arrow keys ◀ ▶, or hold the buttons — the longer you hold, the harder it pushes. {#s1keys .hint i18n=text}

::: strings
s1invIdle: Set an angle, then press “Let go!”
s1alive: Survived
s1aliveBest: Best this round
s1again: Try again
s1score: You survived
s1best: Best
s1idle: Press “Start the challenge” — you begin from a gentle 3° lean.
:::

## How do robots use feedback? Sensor → controller → motor → back to sensor {#step2 h2=s2t}

::: strings
nav2: 2 Closing the loop
:::

Step 2 · Closing the loop {#s2k .step-kicker i18n=text}

Watch the loop diagram above: the signal runs around the ring — the sensor measures the tilt, the controller computes how much force is needed, the motor drives the wheels, the tilt changes, and the sensor measures again… forever. The robot below runs exactly this loop, with the simplest rule a controller can have: **lean one way, drive that way; the harder the lean, the harder the drive.** Drag the gain and get it standing first (swaying is expected). <a class="fourier-link" href="../../systems/lti-systems/#step2">Every box in the loop has its own h: start with the answer to one impulse →</a> People ride bicycles this way too, steering a little towards the side they are falling to; see [[why-bicycles-stay-upright#ch6|How Do Bicycles Stay Upright?, chapter 6]]. {#s2e .explain}

::: html step2-1
s2gain: Rule gain K
s2reveal: Time to name it: a rule that pushes in proportion to the error is called **proportional control — P**. Written out: u = Kp·e, where e = target angle − current angle (the target is upright, 0°). Lean right and e goes negative, u goes negative, and the wheels accelerate rightwards, chasing the fall — the sign of the error steers automatically; the Kp you just dragged decides how hard it chases. Over the next three steps we bolt on D, then I.
:::

::: strings
cSensor: Angle sensor
cError: Error e
cCtrl: Controller
cMotor: Motor
cPlant: Body · tilt θ
:::

## P: too soft it falls, too hard it shakes {#step3 h2=s3t}

::: strings
nav3: 3 P only
:::

Step 3 · P only {#s3k .step-kicker i18n=text}

Now P is all you get. Sweep Kp from small to large: **too small** — the motor can’t outrun gravity and the robot sinks in slow motion; **about right** — it stands, but sways back and forth forever (watch the θ(t) strip below: a constant-amplitude wave that never dies); **too large** — corrections come so violently fast that it buzzes at high frequency. P’s flaw in one line: it only asks “how far off am I now?”, never “which way am I falling, and how fast?” — so it overshoots, forever, in both directions. {#s3e .explain}

::: html step3-1
s3kp: Kp
s3mSoft: Too soft Kp=8
s3mMid: About right Kp=20
s3mHard: Too hard Kp=70
:::

The line between “too soft” and “it stands” is exactly g. At small angles θ″ = ((g − Kp)/L)·θ (Kp is in m/s² per radian): below 9.8 the rod still falls faster and faster, only less quickly; above 9.8 it is pulled back and swings at angular frequency √((Kp − g)/L), faster for a larger Kp. This page’s model has no friction, so a pure-P sway is genuinely constant-amplitude — it is not drawn wrong. On a real robot, a whisper of friction would let it die out eventually, at a pace left to luck. {#s3note .hint i18n=text}

::: strings
s3peak: Peak tilt (last 3 s)
:::

## D: braking before you arrive {#step4 h2=s4t}

::: strings
nav4: 4 Adding D
:::

Step 4 · Adding D {#s4k .step-kicker i18n=text}

Give the controller a second eye, one that watches the trend: **the D term is proportional to the rate of change of the tilt** — the faster it is falling, the harder it brakes. In the strip below, the grey dashed curve is P alone; the cyan curve is the same robot, same Kp, with Kd added. Press “Disturb” to kick both robots at once, then drag Kd and watch the cyan curve lie flat within seconds. {#s4e .explain}

::: html step4-1
s4kp: Kp (shared by both)
s4kd: Kd
s4disturb: Disturb (kick both robots)
:::

Kd is not “the bigger the better” either: it is hypersensitive to change, and the tiniest sensor noise gets amplified into twitching — step 7 will cash that cheque. For now, slam Kd to the top here: the body turns nervously rigid, slamming the brakes at every breeze. {#s4note .hint i18n=text}

What Kd really changes: two poles moving across the complex plane {#s4pt .sub-h tag=h3 i18n=text}

Write the small-angle closed loop as an equation: L·θ″ + Kd·θ′ + (Kp − g)·θ = 0. Its solutions are built from e^(st), where s must satisfy L·s² + Kd·s + (Kp − g) = 0; the two roots are the system's **poles**. The real part is how fast the motion decays (further left, faster), the imaginary part is how fast it swings. The undamped frequency is ωn = √((Kp − g)/L), and the **damping ratio is ζ = Kd / (2L·ωn)**. With Kd = 0 both poles sit exactly on the imaginary axis — that is step 3's swing that never dies. Raise Kd and they slide left along a circle of radius ωn, meet on the real axis at ζ = 1, and then split: one runs further left while the other crawls back towards the origin, which is why heavy damping settles *slowly*. The table uses this step's default Kp = 25 (ωn = 5.51 rad/s, undamped period 1.14 s): {#s4pe .explain}

::: html step4-2
pbZeta: Damping ratio ζ
pbPoles: The two poles (1/s)
pbSettle: Measured settling (±2%)
pbNever: not within 8 s
:::

::: html step4-3
plTitle: The two poles at Kp = 25, as Kd rises from 0 to 13
plUnstable: unstable half plane
plReal: real part (1/s)
plImag: imaginary part
plCircle: circle of radius ωn
plCap: The locus of the two poles at Kp = 25. With Kd = 0 the pair sits on the imaginary axis (the rod swings for ever). Rising Kd walks them left along a circle of radius ωn = 5.51 until, at Kd = 5.51 (ζ = 1), they meet on the real axis; after that one pole runs out to the left and the other creeps back towards the origin — which is why a very large Kd settles slowly again.
:::

The fastest settling is not the largest Kd but **ζ between about 0.6 and 1**: in the table ζ = 0.63 takes 1.03 s and ζ = 0.91 takes 0.93 s, while ζ = 2.18 needs 3.00 s. Under-damped swings for too long, over-damped returns too slowly — tuning a controller is moving these two points around the plane. The settling times come from this page's own simulator, with everything it carries: tilt enters ±2 % of its starting value and stays there, Kp = 25, a 5° start, level ground, no noise or delay (the lab readout above uses another yardstick — after a kick, tilt back within 1° and held there for 1.5 s — so the same Kd = 5 shows about 0.75 s), but the same 12 ms low-pass on the derivative and the same 25 m/s² force limit as the labs above. The poles are the ideal linear ones, without either. The same plane seen from another angle: [[step-response#step4|Step Response, step 4]]. Why D can brake early: [[pid-control#step3|Feedback Control, step 3]]. {#s4pn .hint}

::: strings
s4settlePD: PD settling time
s4settleP: P settling time
s4notYet: not settled yet
cPonly: P only
cPD: P + D
:::

## Standing is not enough — it must stand straight {#step5 h2=s5t}

::: strings
nav5: 5 I & disturbances
:::

Step 5 · Adding I, and a disturbance {#s5k .step-kicker i18n=text}

Drive the robot onto a slope: PD keeps it up, but forever **leaning at one fixed angle** — steady-state error. P only pushes as hard as the leftover error demands, the way a spring only pushes while it stays compressed. Now switch on **Ki**: it keeps a running ledger of the error, and once the ledger grows, it pushes that extra bit until the error is eaten and the robot stands truly vertical. But crank Ki too far (try past 250) and it over-corrects: the ledger overflows, and the body sinks into a slow, wide, endless sway. Some maglev trains also float only because the current is adjusted every instant; see [[how-trains-stay-on-track#ch9|How Do Trains Stay on the Track?, chapter 9]]. {#s5e .explain}

::: html step5-1
s5slope: Slope
s5kp: Kp
s5ki: Ki
s5kd: Kd
:::

Measured presets (figures from a 3° slope + kick test run) {#s5presetT .stage-title i18n=text}

::: html step5-2
pSteady: Gentle
pSteadyM: Peak 3.7° · settles ≈4.6 s · error 0.0°
pBalanced: Balanced
pBalancedM: Peak 5.2° · settles ≈2.6 s · error −0.1°
pSport: Sport
pSportM: Peak 5.9° · settles ≈0.7 s · error −0.3°
btnKick: Kick it
:::

These presets were not guessed: each was run in the exact simulation this page uses, and the measured figures are printed right under the buttons. Touch any parameter afterwards and the guarantee is void — that is everyday tuning life. {#s5note .hint i18n=text}

::: html step5-3
s5formulaNote: The full law: u = Kp·e + Ki·∫e dt + Kd·de/dt, with e = target angle − current angle. The integral carries an anti-windup clamp: once the motor is at its limit, the integral stops piling up.
:::

::: strings
s5ss: Steady-state error (mean tilt, last 2.5 s)
:::

## The rod is upright — and the cart drives away {#step7 h2=s7t}

::: strings
nav7: 6 Bring the cart home
:::

Step 6 · Putting the position in the loop too {#s7k .step-kicker i18n=text}

The controller so far knows two things: the tilt θ and how fast it is changing. But at the moment the rod comes upright the cart is usually still moving — so it **rolls away at a steady speed**, rod perfectly vertical, controller perfectly satisfied. With a rod-only PD (Kp = 19.6 = 2g and Kd = 3.1, the value that makes ζ = 0.7) a 5° rescue has the rod upright in 1.35 s, and by 8 s the cart is **2.18 m** from where it started, still travelling at 0.27 m/s. To bring the cart home as well, the cart's position x and velocity v have to enter the feedback: u = Kp·θ + Kd·ω + Kx·x + Kv·v (here u is the cart’s acceleration itself, positive to the right; step 2 wrote u = Kp·e with e = −θ, hence the opposite sign). {#s7e .explain}

How do you pick four gains? Put **all four** closed-loop poles of the linearised system at −p (a larger p returns faster and costs more effort) — that is **pole placement**: Kx = p⁴L/g, Kv = 4p³L/g, Kp = 6p²L + g + L·Kx, Kd = 4pL + L·Kv. The table is for the case "parked 0.5 m from home, called back": {#s7f .explain}

::: html step7-1
xbP: Pole position p
xbWrong: First goes the wrong way
xbTilt: Largest tilt
:::

::: html step7-2
xpTitle: The cart's distance from home over time, for four pole positions
xpTime: time
xpX: cart position x
xpWrong: first goes the wrong way
xpCap: Called back from 0.5 m to zero. Every curve first rises — the cart drives away from home to tip the rod the right way — and the faster return (larger p) buys that speed with a bigger step backwards: 10.4 cm at p = 6, after 0.18 s. At p = 2 the cart is still 1.9 cm out after 4 seconds; from p = 3 up it is home.
:::

The most counter-intuitive line of the lesson is in that table: **to come home, the cart must first drive away.** To return to the left, the rod has to lean left first, and the only way to make it lean left is to **drive right** — otherwise the moment the cart moves left, the rod tips right and the rescue makes things worse. The larger p is, the more obvious that first step backwards: 0.7 cm at p = 2, but 10.4 cm and a 13.7° lean at p = 6. Control theory calls a system that must move the wrong way first **non-minimum phase**; for an inverted pendulum with a position loop it is a trait, not a tuning mistake. {#s7n .hint}

::: html step7-3
xlAria: Position-loop lab: tilt and cart position against time
xlLoopOff: Position loop: off
xlLoopOn: Position loop: on
xlKick: Scene: kick the rod 5°
xlMove: Scene: move the cart 0.5 m
xlP: How fast it comes back, p (1/s)
xlTheta: Tilt θ (degrees)
xlX: Cart position x (m)
xlTime: Time (seconds)
xlOffKick: The position loop is off: only PD holds the rod (Kp = 19.6, Kd = 3.10). The rod is upright after {ts} s, but the cart has run out to {x} m and is still rolling at {v} m/s after 8 s.
xlOffMove: The position loop is off: only PD holds the rod. Nothing tells the cart to come home, so it stays where it was moved to.
xlOnKick: The position loop is on, p = {p}: Kp = {kp}, Kd = {kd}, Kx = {kx}, Kv = {kv}. After the kick the cart runs out to {xm} m and is back at {x} m after 8 s.
xlOnMove: The position loop is on, p = {p}: Kp = {kp}, Kd = {kd}, Kx = {kx}, Kv = {kv}. The cart first goes {dx} cm the wrong way (the rod tilts to {th}°) and then returns to {x} m.
:::

Try the switch above: with the loop off the rod stands perfectly while the cart drives away; with it on the cart is called home, and the larger p is, the faster it returns — and **the bigger its first step in the wrong direction**. {#s7lab .hint}

The numbers and the figure in this section come from a second model of the same bot: the same equations (point mass on a light rod, the motor delivering an acceleration directly), but tracking the cart's position and velocity as well, and with no force limit: p = 6 starts by asking for 33 m/s², more than the 25 m/s² the motor has in the labs above. The simulator behind the interactive labs above treats the cart's left-right motion as an illustration of the force and does not feed it back into the dynamics, which is exactly the blind spot this step is about. {#s7src .hint i18n=text}

## The real world, picking on your tuned parameters {#step6 h2=s6t}

::: strings
nav6: 7 The real world
:::

Step 7 · Finale {#s6k .step-kicker i18n=text}

The parameters from step 5 are nicely tuned now. Time to open the three traps of the real world, one at a time — each of them specialises in humiliating “lab-tuned” parameters. A rocket that lands upright has to be kept steady by control too; see [[how-rockets-reach-orbit#ch9|How Do Rockets Work in Space?, chapter 9]]. {#s6e .explain}

Parameters in use: the Balanced preset {30, 6, 6}, on flat ground {#s6base .readout i18n=text}

::: html step6-1
s6delay: ① Sensor delay
s6noise: ② Measurement noise
s6sat: ③ Motor force limit
:::

Late signals mean the controller keeps correcting a posture that has already changed: kick it, and from about 90 ms the swinging no longer dies away but keeps itself going; at about 125 ms the robot falls. The milliseconds here are honest: delay steps × the simulation step of 1/480 s. In engineering: predict with a model, keep phase margin in reserve, or lower the gains — recovery is slower, but the loop tolerates a longer delay. {#s6delayNote .hint}

A gritty angle reading hits D first — D watches change, and noise is nothing but fake change: the motor output grows fur and the body shivers at high frequency. In engineering: filter, or let D watch a model-estimated rate instead of the raw sensor. {#s6noiseNote .hint}

Drag the force limit down near 4 and kick it: the controller knows exactly what to do — the motor simply cannot do it. No algorithm can conjure force. In engineering: keep headroom, and freeze the integral near saturation (anti-windup). {#s6satNote .hint}

The motor limit draws a hard line across disturbances: ω₀ < a_max/(g·τ) {#s6bt .sub-h tag=h3 i18n=text}

That line can be calculated. At small angles the part of the motion that actually falls over is **z = θ + τ·ω** (τ = √(L/g), the time constant from step 1): on its own it grows as z′ = z/τ, and the cart's acceleration can pull it back by at most a_max/g. So there is a way back only while |z| < a_max/g, and for an upright robot given a sideways shove (θ = 0, angular speed ω₀) that is exactly **ω₀ < a_max/(g·τ)**. This is not one controller's weakness: within this small-angle linear model, **no** controller passes that line, however it is tuned. To raise the line, fit a stronger motor. What about a longer rod? Its ceiling on ω₀ is lower, but that does not make it easier to knock over: a shove that gives the top of the rod the same speed v gives a longer rod a smaller angular speed, ω₀ = v/L. Written in terms of v the line is v < a_max·τ, so a longer rod can catch a harder shove. {#s6be .explain}

::: html step6-4
sbA: Force limit a_max
sbLin: Linear bound ω₀
sbMeas: Measured, this controller
sbShare: Measured ÷ bound
:::

When the motor is weak the measured boundary hugs the line (97 % of it at 4 m/s²); when it is strong only about seven tenths of it is used (71 % at 25 m/s²) — by then the rescue happens at large angles where only the cos θ share of the push still helps to right the rod, so the small-angle formula is too optimistic. The PID is not slacking: without the small-angle approximation, pushing at full force throughout can save at most ω₀ = √(2(√(g² + a_max²) − g)/L), which is 102, 193, 326 and 473 °/s for the four rows, and this PID reaches 97–99 % of that. The measurements use this page's "balanced" preset {30, 6, 6} on level ground, without noise or delay, bisecting for the largest ω₀ it can still catch. {#s6bn .hint i18n=text}

::: html step6-2
s6demo: One-click demo: survive 30 s of random shoves
:::

The demo first switches all three traps off, then lets the Balanced preset take randomly aimed shoves. {#s6demoNote .hint i18n=text}

::: html step6-3
s6fin: To close: **the same loop is spinning elsewhere** — your body temperature (hypothalamus as sensor, sweat glands and blood vessels as actuators), air conditioning, a hovering drone, cruise control, a landing rocket — all share this page’s skeleton: measure, compute, push. The three letters you tuned by hand, P, I and D, are their common language.
s6lkLap: Tuning moves poles: pole locations are the system’s character →
s6lkKal: Estimate first, then act: LQG, where Kalman meets control →
s6lkLti: The two axioms this machine obeys: linearity and time-invariance →
s6assumpT: This page’s simplified model (stated honestly)
s6assump: The body is a point mass on a rod of length L = 0.5 m; no friction, no wheel slip; the base acceleration is supplied directly by the motor (motor and wheel dynamics ignored); a slope is modelled as gravity tilting inside the robot’s frame; controller and simulation both run at 480 Hz, the derivative passes a 12 ms low-pass filter and the integral has an anti-windup clamp; the simulation uses a fixed 1/480 s step with semi-implicit Euler, independent of your screen’s refresh rate. The base sliding left and right on screen only visualises the output — it does not feed back into the tilt dynamics.
:::

::: strings
s6demoRun: Demo running… {t} s / 30 s
s6demoDone: Demo complete: 30 seconds, never fell.
:::
