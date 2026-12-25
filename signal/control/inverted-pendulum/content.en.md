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

**Where τ = √(L/g) comes from.** The more the rod leans, the harder gravity pulls it outwards: the “acceleration” of the tilt (how fast its rate of change is itself changing) equals (g/L)·θ, very nearly so while the angle is small. θ is in radians; half a turn, 180°, is 3.14 radians, so 3° is 0.052. So we need a kind of change whose acceleration is always g/L times itself. e<sup>t/τ</sup> is one (e is a fixed number, about 2.718): take its rate of change once and you get itself times 1/τ; take it twice and you get itself times 1/τ². Hence 1/τ² = g/L and τ = √(L/g), which is where the root comes from. For this page's robot, 0.5/9.8 = 0.0510 (in seconds squared), and its root is 0.226 s. L is on top, so a longer rod falls more slowly; g is below, so stronger gravity makes it fall faster. {#s1tw .explain .work}

**The two doubling times.** e<sup>t/τ</sup> doubles when t/τ = ln 2. ln 2 ≈ 0.693 asks “e to which power is 2?”, and 0.693 × 0.226 = 0.16 s. The first doubling is slower because the rod has no speed when you let go: its tilt is then half of a growing e<sup>t/τ</sup> plus half of a shrinking e<sup>−t/τ</sup>, a combination called cosh. arccosh 2 ≈ 1.317 asks at what t/τ that reaches 2. Check: e<sup>1.317</sup> = 3.73 and e<sup>−1.317</sup> = 0.27, and half their sum is 2. 1.317 × 0.226 = 0.30 s. {#s1tx .explain .work}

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
s2w: "**Read the formula once.** u is the output the controller asks for, the acceleration of the wheels in m/s²; e here is the error and has nothing to do with the 2.718 of step 1. Kp says how much acceleration to ask for per radian of lean. With the slider at 26 and a lean of 5° (0.087 radians) it asks for 26 × 0.087 = 2.3 m/s²; at 10° it asks for twice that, which is what “in proportion” means. The three letters together are called **PID** control: P for proportional, how far off you are now; I for integral, the errors of the past added up; D for derivative, how fast the error is changing."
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

**In words first, then the formula.** As soon as the rod leans, two effects fight over it. Gravity pushes it outwards, harder the more it leans, with strength g·θ. The wheels chase the lean, which amounts to pulling the rod back, with strength Kp·θ. The rod obeys the larger one. Their difference divided by the rod length L says how quickly its turning speeds up or slows down, written θ″. About the marks: θ′ is how fast the tilt changes, the angular velocity; θ″ is how fast θ′ changes, the angular acceleration. {#s3why .explain}

::: html step3-2
pdT: "Two leaning rods: with Kp = 8 the outward effect is larger, with Kp = 20 the pull back is larger"
pdA: "Outward wins: falls"
pdB: "Pull back wins: sways"
pdC: "Arrow lengths are to scale: orange is gravity outwards, 9.8; blue is the pull back by the wheels, Kp; both are strengths per radian of tilt, in m/s². The lean is exaggerated."
:::

The line between “too soft” and “it stands” is exactly g. At small angles θ″ = ((g − Kp)/L)·θ (Kp is in m/s² per radian): below 9.8 the rod still falls faster and faster, only less quickly; above 9.8 it is pulled back and swings at angular frequency √((Kp − g)/L), faster for a larger Kp. This page’s model has no friction, so a pure-P sway is genuinely constant-amplitude — it is not drawn wrong. On a real robot, a whisper of friction would let it die out eventually, at a pace left to luck. {#s3note .hint i18n=text}

**Put in numbers and watch the sign.** Kp = 8: (9.8 − 8)/0.5 = +3.6 (in 1/s²), so θ″ = +3.6·θ. Plus means that the rod speeds up in whichever direction it leans, so it falls. Kp = 20: (9.8 − 20)/0.5 = −20.4. Minus means that the acceleration always points back to upright, as with a spring, so the rod sways. How fast? Take the rate of change of a sine twice and you get the sine times “minus the angular frequency squared”. So the angular frequency squared is 20.4, the angular frequency is √20.4 = 4.52 radians per second, and one swing there and back takes 2π/4.52 = 1.39 s. At Kp = 70 it is √120.4 = 10.97 radians per second, and one swing takes only 0.57 s. {#s3w .explain .work}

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

Write the small-angle closed loop as an equation: L·θ″ + Kd·θ′ + (Kp − g)·θ = 0. {#s4pe .explain}

This is the formula of step 3 with a braking term added, Kd·θ′: θ′ is the angular velocity, and this term always works against the current turning, harder the faster it turns. Everything has been moved to one side; that the three add up to 0 means that the angular acceleration θ″ is settled by the other two. How do you find a θ that fits? Try θ = e<sup>st</sup>, with s a number still to be found. Its rate of change is itself times s; take the rate of change again and it is itself times s². Put that in and all three terms carry the same e<sup>st</sup>. It is never 0, so it cancels, and only a quadratic equation is left. {#s4pa .explain}

Its solutions are built from e^(st), where s must satisfy L·s² + Kd·s + (Kp − g) = 0; the two roots are the system's **poles**. The real part is how fast the motion decays (further left, faster), the imaginary part is how fast it swings. The undamped frequency is ωn = √((Kp − g)/L), and the **damping ratio is ζ = Kd / (2L·ωn)**. With Kd = 0 both poles sit exactly on the imaginary axis — that is step 3's swing that never dies. Raise Kd and they slide left along a circle of radius ωn, meet on the real axis at ζ = 1, and then split: one runs further left while the other crawls back towards the origin, which is why heavy damping settles *slowly*. The table uses this step's default Kp = 25 (ωn = 5.51 rad/s, undamped period 1.14 s): {#s4pe2 .explain}

::: html step4-2
pbZeta: Damping ratio ζ
pbPoles: The two poles (1/s)
pbSettle: Measured settling (±2%)
pbNever: not within 8 s
:::

**Work out the row Kd = 2.** The formula for the roots of a quadratic gives s = (−Kd ± √(Kd² − 4L(Kp − g)))/(2L). With L = 0.5 and Kp = 25, 4L(Kp − g) = 4 × 0.5 × 15.2 = 30.4 and 2L = 1. Under the root is 2² − 30.4 = −26.4. The root of a negative number is written as √26.4 = 5.14 times the imaginary unit i (i² = −1; some pages write j). So s = −2 ± 5.14i (in 1/s). A sum in the exponent splits into a product: e<sup>(−2 + 5.14i)t</sup> = e<sup>−2t</sup>·e<sup>5.14i·t</sup>, and the second factor is a point at distance 1 from the origin that turns 5.14 radians per second; seen from the side it swings to and fro. The real part, −2, sets the size: the swing shrinks like e<sup>−2t</sup>, to 14% after 1 s, and to 2% after roughly ln 50/2 = 3.91/2 = 1.96 s; the measured time is 1.89 s. The imaginary part, 5.14, sets the swing: 5.14 radians per second, so 2π/5.14 = 1.22 s there and back. {#s4pw .explain .work}

**Why Kd = 7 is slower again.** Under the root is 49 − 30.4 = 18.6, a positive number, so there is no imaginary part and no swinging. The roots are −7 ± 4.31, that is −11.31 and −2.69. Both parts shrink, but the slow one, −2.69, lingers to the end. **ζ** (zeta) is “the brake you have ÷ the brake that just stops the swinging”. It just stops when the number under the root is 0, at Kd = √30.4 = 5.51; for Kd = 2, ζ = 2/5.51 = 0.36. **Why the poles follow a circle:** for a pair with an imaginary part, the squared distance from the origin is real part² + imaginary part²; 2² + 5.14² = 30.4, and for any other Kd whatever Kd² adds to real part² it takes away from imaginary part², so the sum is still (Kp − g)/L = 30.4, which is ωn². {#s4px .explain .work}

::: html step4-3
plTitle: The two poles at Kp = 25, as Kd rises from 0 to 13
plUnstable: unstable half plane
plReal: real part (1/s)
plImag: imaginary part
plCircle: circle of radius ωn
plCap: The locus of the two poles at Kp = 25. With Kd = 0 the pair sits on the imaginary axis (the rod swings for ever). Rising Kd walks them left along a circle of radius ωn = 5.51 until, at Kd = 5.51 (ζ = 1), they meet on the real axis; after that one pole runs out to the left and the other creeps back towards the origin — which is why a very large Kd settles slowly again.
:::

The fastest settling is not the largest Kd but **ζ between about 0.6 and 1**: in the table ζ = 0.63 takes 1.03 s and ζ = 0.91 takes 0.93 s, while ζ = 2.18 needs 3.00 s. Under-damped swings for too long, over-damped returns too slowly — tuning a controller is moving these two points around the plane. The settling times come from this page's own simulator, with everything it carries: tilt enters ±2 % of its starting value and stays there, Kp = 25, a 5° start, level ground, no noise or delay (the lab readout above uses another yardstick — after a kick, tilt back within 1° and held there for 1.5 s — so the same Kd = 5 shows about 0.75 s), but the same 12 ms low-pass on the derivative (it smooths the measured rate over about 12 ms, to keep spikes out) and the same 25 m/s² force limit as the labs above. The poles are the ideal linear ones, without either. The same plane seen from another angle: [[step-response#step4|Step Response, step 4]]. Why D can brake early: [[pid-control#step3|Feedback Control, step 3]]. {#s4pn .hint}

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

**How far it leans can be calculated.** On a 3° slope gravity pushes as if the rod leaned 3° more. With the rod standing still the D term is 0, and only two sides are left to balance: g·(θ + 3°) outwards = Kp·θ back. For Kp = 30, θ = 9.8 × 3°/(30 − 9.8) = 1.46°. A larger Kp leans less, but never 0: at θ = 0, P would push with nothing and could not hold off those 3°. I can fill the gap because its ledger holds the past: when the error is back at 0, the ledger is still there. {#s5w .explain .work}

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
s5fw: "Term by term: **∫e dt** is error times time, added up from the start; an error that stays at 2° for 0.5 s puts 1 degree-second in the ledger. **de/dt** is how much the error changes per second. Kp, Ki and Kd are the weights of the three terms, and angles are in radians. Once through with the Balanced preset, Kp = 30, Ki = 6, Kd = 6: the error is 2° (0.0349 radians), has lasted 0.5 s and is growing by 10° (0.1745 radians) per second. P: 30 × 0.0349 = 1.05 m/s². I: 6 × 0.0349 × 0.5 = 0.10 m/s². D: 6 × 0.1745 = 1.05 m/s². Together 2.20 m/s². P looks at the present, I at the past, D at the trend. The anti-windup clamp is an upper limit on I’s ledger."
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

**What the four terms do.** θ is the tilt, ω the angular velocity (θ′ in the earlier steps), x how many metres the cart is from home, v its speed. Each K says how much acceleration to ask for per unit of its own quantity, so Kx is in 1/s² (m/s² per metre), Kv in 1/s, Kp in m/s² per radian and Kd in m/s² per radian per second. The Kd = 3.1 above comes from the damping ratio of step 4: Kd = ζ·2L·√((Kp − g)/L) = 0.7 × 2 × 0.5 × √(9.8/0.5) = 0.7 × 4.43 = 3.1. {#s7u .explain}

How do you pick four gains? Put **all four** closed-loop poles of the linearised system at −p (a larger p returns faster and costs more effort) — that is **pole placement**: Kx = p⁴L/g, Kv = 4p³L/g, Kp = 6p²L + g + L·Kx, Kd = 4pL + L·Kv. {#s7f .explain}

**Where the four formulas come from.** Linearised means: for small angles, use θ in place of sin θ. The rod then obeys L·θ″ = g·θ − u and the cart x″ = u. As in step 4, let every quantity change like e<sup>st</sup>, so that one mark means “times s” and two marks “times s²”: u = s²·x, and the rod’s equation becomes (L·s² − g)·θ = −s²·x, so θ = −s²·x/(L·s² − g). {#s7d .explain .work}

Put these into u = Kp·θ + Kd·ω + Kx·x + Kv·v (with ω = s·θ and v = s·x), cancel x and multiply both sides by (L·s² − g): s²·(L·s² − g) = −s²·(Kp + Kd·s) + (Kx + Kv·s)·(L·s² − g). Multiply out, move everything to the left, collect equal powers of s and divide by L: s⁴ + ((Kd − L·Kv)/L)·s³ + ((Kp − g − L·Kx)/L)·s² + (g·Kv/L)·s + g·Kx/L = 0. {#s7d2 .explain .work}

What we want is four roots at −p, that is (s + p)⁴ = 0. Square once: (s + p)² = s² + 2p·s + p². Square again: s⁴ + 4p·s³ + 6p²·s² + 4p³·s + p⁴. The 1, 4, 6, 4, 1 count how often each product turns up. For the two equations to be the same, the coefficients in the same place must match: g·Kx/L = p⁴, g·Kv/L = 4p³, (Kp − g − L·Kx)/L = 6p², (Kd − L·Kv)/L = 4p. Solve each one and you have the four formulas above. **Put in p = 3** (in 1/s): Kx = 81 × 0.5/9.8 = 4.1; Kv = 4 × 27 × 0.5/9.8 = 5.5; Kp = 6 × 9 × 0.5 + 9.8 + 0.5 × 4.13 = 38.9; Kd = 4 × 3 × 0.5 + 0.5 × 5.51 = 8.8, the second row of the table below. The fourth power of p also shows why speed is costly: double p from 3 to 6 and Kx becomes 16 times as large. {#s7g .explain .work}

The table is for the case "parked 0.5 m from home, called back": {#s7f2 .explain}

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

The numbers and the figure in this section come from a second model of the same bot: the same equations (point mass on a light rod, the motor delivering an acceleration directly), but tracking the cart's position and velocity as well, and with no force limit: p = 6 starts by asking for 33 m/s² (Kx·x = 66.1 × 0.5), more than the 25 m/s² the motor has in the labs above. The simulator behind the interactive labs above treats the cart's left-right motion as an illustration of the force and does not feed it back into the dynamics, which is exactly the blind spot this step is about. {#s7src .hint i18n=text}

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

Late signals mean the controller keeps correcting a posture that has already changed: kick it, and from about 90 ms the swinging no longer dies away but keeps itself going; at about 125 ms the robot falls. The milliseconds here are honest: delay steps × the simulation step of 1/480 s. In engineering: predict with a model, keep phase margin in reserve (some room left in the tuning, so that a little more delay does not tip it over), or lower the gains — recovery is slower, but the loop tolerates a longer delay. {#s6delayNote .hint}

A gritty angle reading hits D first — D watches change, and noise is nothing but fake change: the motor output grows fur and the body shivers at high frequency. In engineering: filter, or let D watch a model-estimated rate instead of the raw sensor. {#s6noiseNote .hint}

Drag the force limit down near 4 and kick it: the controller knows exactly what to do — the motor simply cannot do it. No algorithm can conjure force. In engineering: keep headroom, and freeze the integral near saturation (anti-windup). {#s6satNote .hint}

The motor limit draws a hard line across disturbances: ω₀ < a_max/(g·τ) {#s6bt .sub-h tag=h3 i18n=text}

The formula answers: how hard a shove is too hard to recover from? ω₀ is the angular velocity right after the shove; a_max is the largest acceleration the motor can give, slider ③ above; g is gravity, 9.8 m/s², and τ is the time constant of step 1, 0.226 s. {#s6bs .explain}

That line can be calculated. At small angles the part of the motion that actually falls over is **z = θ + τ·ω** (τ = √(L/g), the time constant from step 1): on its own it grows as z′ = z/τ, and the cart's acceleration can pull it back by at most a_max/g. So there is a way back only while |z| < a_max/g, and for an upright robot given a sideways shove (θ = 0, angular speed ω₀) that is exactly **ω₀ < a_max/(g·τ)**. This is not one controller's weakness: within this small-angle linear model, **no** controller passes that line, however it is tuned. To raise the line, fit a stronger motor. What about a longer rod? Its ceiling on ω₀ is lower, but that does not make it easier to knock over: a shove that gives the top of the rod the same speed v gives a longer rod a smaller angular speed, ω₀ = v/L. Written in terms of v the line is v < a_max·τ, so a longer rod can catch a harder shove. {#s6be .explain}

**Why θ + τ·ω.** Left alone, the tilt is always a growing part plus a shrinking part: θ = A·e<sup>t/τ</sup> + B·e<sup>−t/τ</sup>, with A and B set by the starting posture. Its rate of change times τ is τ·ω = A·e<sup>t/τ</sup> − B·e<sup>−t/τ</sup>. Add the two and the shrinking part cancels; only the part that falls is left, 2A·e<sup>t/τ</sup>, and that is z. z′ is how much z changes per second: it grows by z/τ on its own; the motor can change ω by at most a_max/L per second (the rod’s equation in step 6), so it changes z by at most τ·a_max/L, and since τ² = L/g that is a_max/(g·τ). If it grows faster than that, it can no longer be caught; multiply both sides by τ and you get |z| < a_max/g. **The first row of the table**: for a_max = 4, 4/(9.8 × 0.226) = 1.81 radians per second; one radian is 57.3°, so that is 104 °/s. As a speed of the top of the rod, v = ω₀·L, and since L/g = τ², the limit is a_max·τ = 4 × 0.226 = 0.90 m/s. {#s6bw .explain .work}

::: html step6-4
sbA: Force limit a_max
sbLin: Linear bound ω₀
sbMeas: Measured, this controller
sbShare: Measured ÷ bound
:::

When the motor is weak the measured boundary hugs the line (97 % of it at 4 m/s²); when it is strong only about seven tenths of it is used (71 % at 25 m/s²) — by then the rescue happens at large angles where only the cos θ share of the push still helps to right the rod, so the small-angle formula is too optimistic. The PID is not slacking: without the small-angle approximation, pushing at full force throughout can save at most ω₀ = √(2(√(g² + a_max²) − g)/L), which is 102, 193, 326 and 473 °/s for the four rows, and this PID reaches 97–99 % of that. The measurements use this page's "balanced" preset {30, 6, 6} on level ground, without noise or delay, halving the range again and again to find the largest ω₀ it can still catch. {#s6bn .hint i18n=text}

**The formula with the roots** comes from energy. Seen from the accelerating cart, gravity g and the cart’s acceleration a_max combine into one slanted “gravity”; they are at right angles, so its size is √(g² + a_max²). To fall, the rod has to get over the “hilltop” of this slanted gravity. Measured from the wheel axle, each kilogram has the energy L·√(g² + a_max²) at the hilltop and L·g when upright, so the climb takes L·(√(g² + a_max²) − g). The shove supplies ½(L·ω₀)² per kilogram; if that is not enough to pass the hilltop, the rod can be saved. Set the two equal, solve for ω₀, and you have the formula above. For a_max = 4: √(9.8² + 4²) = 10.585; minus 9.8 is 0.785; times 2 and divided by 0.5 is 3.14; the root is 1.77 radians per second, or 102 °/s. {#s6bv .explain .work}

::: html step6-2
s6demo: One-click demo: survive 30 s of random shoves
:::

The demo first switches all three traps off, then lets the Balanced preset take randomly aimed shoves. {#s6demoNote .hint i18n=text}

::: html step6-3
s6fin: To close: **the same loop is spinning elsewhere** — your body temperature (hypothalamus as sensor, sweat glands and blood vessels as actuators), air conditioning, a hovering drone, cruise control, a landing rocket — all share this page’s skeleton: measure, compute, push. The three letters you tuned by hand, P, I and D, are their common language.
s6lkLap: Tuning moves poles: pole locations are the system’s character →
s6lkKal: Estimate first, then act: LQG (linear–quadratic–Gaussian control), where Kalman meets control →
s6lkLti: The two axioms this machine obeys: linearity and time-invariance →
s6assumpT: This page’s simplified model (stated honestly)
s6assump: The body is a point mass on a rod of length L = 0.5 m; no friction, no wheel slip; the base acceleration is supplied directly by the motor (motor and wheel dynamics ignored); a slope is modelled as gravity tilting inside the robot’s frame; controller and simulation both run at 480 Hz, the derivative passes a 12 ms low-pass filter and the integral has an anti-windup clamp; the simulation uses a fixed 1/480 s step with semi-implicit Euler (a common way to calculate forward in small steps), independent of your screen’s refresh rate. The base sliding left and right on screen only visualises the output — it does not feed back into the tilt dynamics.
:::

::: strings
s6demoRun: Demo running… {t} s / 30 s
s6demoDone: Demo complete: 30 seconds, never fell.
:::
