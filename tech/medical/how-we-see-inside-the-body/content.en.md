---
lang: en
title: How X-rays, CT, Ultrasound and MRI See Inside the Body · A Hands-on Essay
desc: Without cutting the body open, what does each of these machines rely on to get a picture of the inside? Starting from a single X-ray: why bone shows up white, how CT works a cross-section back out of hundreds of shadows, how ultrasound measures depth by the timing of echoes and sees blood flow by the change in pitch, how MRI sets the body's hydrogen nuclei spinning together and listens to them, and why it takes a Fourier transform to make the picture, how PET makes a lesion light itself up, and how the radiation doses of these scans compare with natural background and with flying; six hands-on models, ending at the frontier of photon-counting CT, total-body PET and portable MRI, and a few words for reading a scan request.
---

::: strings
nav.back: ← Knowledge Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.kev: {v} keV
u.cm: {v} cm
u.mm: {v} mm
u.pct: {v}%
u.x: {v}×
u.us: {v} µs
u.db: {v} dB
u.mhz: {v} MHz
u.ms: {v} ms
u.ppm: {v} extra per million
u.msv: {v} mSv
u.msvy: {v} mSv/yr
u.h: {v} h
u.hy: {v} h/yr
u.d: {v} days
u.y: {v} yr
u.n: {v}
u.k: {v} angles
u.lines: {v} lines
u.ps: {v}/s
u.dash: —
ui.tis.fat: Fat
ui.tis.liver: Liver
ui.tis.muscle: Muscle
ui.tis.blood: Blood
ui.tis.cyst: Cyst (fluid)
ui.tis.bone: Bone
ui.tis.air: Air
ui.rx.wm: White matter
ui.rx.gm: Grey matter
ui.rx.csf: CSF
ui.rx.fat: Fat
ui.ex.dental: Dental X-ray
ui.ex.limb: Limb X-ray
ui.ex.chest: Chest X-ray
ui.ex.mammo: Mammogram
ui.ex.headCT: Head CT
ui.ex.lowCT: Low-dose lung CT
ui.ex.chestCT: Chest CT
ui.ex.abdCT: Abdomen/pelvis CT
ui.ex.pet: FDG PET
ui.ex.us: Ultrasound
ui.ex.mri: MRI
:::

# How X-rays, CT, Ultrasound and MRI See Inside the Body {#hero}

::: strings
kicker: Technology · Medical Imaging · A Hands-on Essay
:::

**An AI wrote this page, and no doctor has reviewed it.** Get medical help for symptoms, and do not change your medicines because of this page. {#nodoc .note}

Why is bone white on an X-ray? Why do they put cold gel on your skin for an ultrasound?<br>And why is an MRI so loud and so slow? {.sub}

If a doctor wanted to know what was inside a body a little over a century ago, there was only one way: cut it open. Today, the same person can have a chest X-ray, a CT scan, an ultrasound and an MRI in a single morning—four completely different pictures, without a single incision. **Without cutting the body open, what does each of these machines rely on to get a picture of the inside?** They use completely different physics: X-rays measure how much of a beam is blocked, ultrasound listens to echoes of sound, MRI listens to radio waves from hydrogen nuclei spinning in a magnetic field, and PET counts photons flying out when a radioactive tracer decays. Chapter 1 explains why an X-ray is simply a shadow. Chapter 2 shows how CT reconstructs a slice from hundreds of shadows. Chapter 3 explains how ultrasound measures depth by the timing of echoes, and Chapter 4 how Doppler hears the speed of blood flow. Chapter 5 shows how MRI sets hydrogen nuclei spinning together and listens to them, Chapter 6 why it takes a Fourier transform to form an image, and Chapter 7 why it separates grey matter from white matter—and why it is both loud and slow. Chapter 8 explains how PET makes a lesion light itself up. Chapter 9 compares the radiation doses of these scans with natural background and with flying. Chapter 10 looks at the frontier, and Chapter 11 gives a guide to reading a scan report. {.lead}

This essay was written by AI under an "output-first" workflow: facts and physical constants are drawn from the model's own knowledge without line-by-line web verification, and the footer and BRIEF.md list which figures are typical textbook values from memory. The radiation doses in Chapters 8 and 9 are the exception: they were checked against official and professional sources on 24 December 2026. Every model is a scaled-down toy: the body is a stack of uniform slabs, the CT scanner sees a 96×96 phantom head, and the MRI relaxation times are typical literature values that can vary by 30% across sources. Before reading, it helps to know what exponential decay and "frequency" mean; the electromagnetic spectrum, Fourier transforms, the Doppler effect, resonance and radioactive decay each have their own dedicated pages, which are briefly recalled and linked here. **This essay is only about the physics of imaging, not medical advice: whether to have a scan, and which one, is a decision to make with your doctor.** {.note}

## X-rays: A Shadow {#ch1}

::: strings
toc: X-rays: A Shadow
:::

As X-rays pass through the body, each centimetre removes a fixed fraction of what remains, so the beam falls off exponentially; how much is blocked depends on the material along the path and the energy of the photons. Calcium in bone blocks far more than soft tissue, so fewer photons reach the detector behind bone, leaving a white shadow on the image. {.law}

In November 1895, the physicist Wilhelm Röntgen, working in a darkened room in Würzburg, Germany, noticed that a cardboard screen coated with fluorescent material glowed near a cathode-ray tube even when the tube was wrapped in black paper. He called these invisible rays that could pass through paper and wood X-rays. Within weeks he took a picture of his wife's hand: the flesh was a faint mist, while the bones and her wedding ring stood out sharply. Within months the image had travelled around the world, and hospitals were using X-rays to look for broken bones and swallowed coins.

X-rays are electromagnetic waves, the same stuff as visible light, except each photon carries tens of thousands of times more energy (for photon energy and frequency, see [[what-travels-through-empty-space#ch7|What Is Actually Travelling When a Signal Crosses Empty Space, Chapter 7]]). Photons used for medical radiography mostly lie between 20 and 150 kiloelectronvolts (keV). When such a photon hits an atom, two main things can happen: it can be swallowed whole by an inner-shell electron, knocking the electron free—the **photoelectric effect** (see [[photoelectric-effect#step0|The Photoelectric Effect]])—or it can bounce off at an angle, losing some energy and carrying on, which is **Compton scattering**. The probability of photoelectric absorption scales roughly with the cube of atomic number and inversely with the cube of photon energy; calcium has atomic number 20, whereas soft tissue is mostly hydrogen, carbon and oxygen with an effective atomic number around 7, so bone blocks far more at low energies.

::: diagram dg-shadow keys=dg.shadow
cap: Figure 1 · An X-ray is a shadow. Rays leave the tube and pass through the arm; soft tissue blocks some, bone blocks much more. Where more photons hit the detector it turns darker, and where bone blocks them it stays white. Schematic, not to scale.
aria: Schematic diagram: an X-ray tube at the top sends a fan of rays down through an oval arm containing a bone; on the detector below, the edges are black, behind soft tissue is grey, and behind bone is white
tube: X-ray tube
soft: Soft tissue
bone: Bone
det: Detector (film)
dark: Dark: many photons arrived
white: White: blocked by bone
:::

Writing "each centimetre removes a fixed fraction" as an equation gives I = I₀ e^(−μx), where I₀ is the incoming intensity, x is the thickness traversed, and μ is the **linear attenuation coefficient** in cm⁻¹. Elsewhere this is the Beer–Lambert law—the same equation that explains why sunsets turn red (see [[why-the-sky-is-blue#ch5|Why Is the Sky Blue?, Chapter 5]]). Through several layers, you multiply μ by thickness for each layer, add them up, and put the sum in the exponent. The thickness that cuts the beam in half is the **half-value layer**, equal to ln 2 / μ.

::: lab ch1-model
model.title: An X-ray beam through the body: soft tissue, bone and lung
model.how: Drag photon energy, body thickness and bone thickness. The three curves show the remaining intensity of three side-by-side beams through the body (log scale on the vertical axis): white passes only through soft tissue, gold has a slab of bone in the middle, and cyan has 10 cm of lung in the middle. The three squares on the right show the detector shade behind each path.
ctl.e: Photon energy
ctl.d: Body thickness
ctl.b: Bone thickness
cv.aria: Three curves of intensity falling with depth on a logarithmic vertical axis; three squares on the right show the detector brightness behind soft tissue, bone and lung
cv.x: Depth (cm)
cv.y: Fraction left
cv.soft: Soft tissue
cv.bone: With bone
cv.lung: With lung
cv.film: Detector
read.soft: Through soft tissue
read.bone: Through the bone path
read.con: Bone–soft contrast
read.lung: Lung path brighter than soft tissue
read.hvl: Half-value layer in soft tissue
say.low: {e}: bone–soft contrast reaches {c}, yet only {s} of photons make it through the body. To expose a film, the patient would take a much larger dose. This energy suits only thin parts, such as a compressed breast.
say.mid: {e}: {s} gets through the body, and the bone path transmits {c} less than soft tissue. This is the working range for chest and limb X-rays: penetrating enough, yet clear.
say.high: {e}: more gets through ({s}), but bone–soft contrast drops to {c}. The photons are too "hard"; photoelectric absorption fades out, leaving Compton scattering, which treats bone and tissue much more alike.
:::

The default is 60 keV, a 20 cm body and 1 cm of bone in the middle. Through soft tissue alone, {=ch1.soft}% survives—barely more than one photon in a hundred reaches the detector; the half-value layer in soft tissue is {=ch1.hvl} cm. The path through bone transmits {=ch1.con}% less, so the region behind bone stands out white. Pull the energy down to 30 keV and contrast climbs to {=ch1.con30}%, but 20 cm of body lets only {=ch1.soft30}% of photons through; push it up to 100 keV and more gets through, yet contrast falls to {=ch1.con100}%. Choosing an X-ray energy is a trade-off between these two ends: higher tube voltage makes "harder" photons.

The lung path is {=ch1.lung} times brighter than soft tissue: air-filled lung has only about a quarter the density of water, so it blocks little and looks dark on a film, which is why lung fields are black while the heart and ribs are white. A solid nodule in the lung shows up as a white shadow on a dark background.

Fat and muscle have far less contrast. With the model's numbers, at 60 keV one centimetre of fat blocks only {=ch1.fat60}% less than soft tissue, rising to {=ch1.fat20}% at 20 keV. The breast is mostly fat and glandular tissue; to tell them apart, mammography uses soft X-rays around 20 keV and compresses the breast to a few centimetres: 5 cm of soft tissue still transmits {=ch1.mammo}% at 20 keV. To see blood vessels or the gut, you fill them with a high-atomic-number contrast agent: barium or iodine. Iodine has atomic number 53 and a sharp jump in absorption near 33 keV; injected into a vessel, it makes the vessel show up white like bone.

Most hospitals no longer use film. The detector is a flat panel: X-rays either hit a scintillator crystal to become visible light that a grid of photodiodes reads digitally, or a semiconductor turns X-rays directly into charge. Digital images let you adjust the window: from the same exposure, brighten the display to inspect lung markings or darken it to inspect bone. To match a century of reading habits, screens still show "more photons = darker". Taking many frames per second turns an X-ray into fluoroscopy, letting doctors watch a catheter thread through a vessel or barium flow down the oesophagus—at the cost of dose accumulating over time.

This model uses monoenergetic photons; a real X-ray tube emits a continuous spectrum, and low-energy photons are stripped out in the shallow layers so the average energy rises deeper in the body ("beam hardening"). The attenuation coefficients are typical NIST-style values recalled from memory and may differ by around 10%; lung is modelled as soft tissue at a quarter the density of water. Scattered photons also reach the detector and fog the image; real machines block them with an anti-scatter grid, omitted here. {.take}

## CT: Rebuilding a Slice from Shadows {#ch2}

::: strings
toc: CT: Rebuilding a Slice
:::

A single X-ray collapses everything along a ray into one number, losing depth. Taking shots from many angles gives a set of "projections" from which the attenuation at every point of a cross-section can be solved back; smearing the projections straight back leaves a blur, whereas passing each projection through a "ramp filter" first yields a sharp slice. {.law}

On a chest X-ray, the heart, spine and front and back ribs all overlap. In the early 1960s, the physicist Allan Cormack at Tufts University asked: if you measure how much is blocked from many directions, can you work out how much each small piece inside blocked? He published the maths in 1963 and 1964 to little notice. A few years later, Godfrey Hounsfield, an engineer at EMI in Britain, solved the same problem independently and built a machine. In October 1971, a London hospital scanned a patient suspected of having a brain tumour, and the tumour showed up clearly on the slice. Each slice took minutes to scan and even longer to compute. In 1979 the two shared the Nobel Prize in Physiology or Medicine. Only later did they learn that the Austrian mathematician Johann Radon had already proved in 1917 that a two-dimensional function is uniquely determined by its integrals along all straight lines.

::: diagram dg-radon keys=dg.radon
cap: Figure 2 · One CT measurement: a parallel fan of rays crosses the slice, and each point on the detector records the sum of attenuation along its line, forming a "projection" curve. The machine rotates around the body and records one curve at each small angle step. Stacking all angles together makes a sinogram. Schematic.
aria: Schematic diagram: on the left, horizontal rays pass through a circular slice containing two bright blobs; on the right, a vertical detector plots a bumpy projection curve; a curved arrow below indicates rotation
src: Parallel rays
obj: Slice
det: Detector
p: Profile
rot: Rotate by θ, measure again
:::

A ray leaving the body has intensity I = I₀ e^(−∫μ dl); taking the logarithm gives −ln(I/I₀), the line integral of μ along that ray. Each CT measurement is thus the integral of the slice μ(x, y) along a line, and varying offset s and angle θ fills a two-dimensional table p(s, θ). Going from μ to p is the **Radon transform**; CT has to invert it.

The simplest guess is **back-projection**: since this much was blocked along the line, smear that number evenly back onto every pixel along the line, and add up all angles. Bright spots are crossed by many bright lines, so they do come out bright. The trouble is that every line smears brightness all the way across the slice, turning a point into a star-shaped halo whose brightness falls off as 1/r with distance from the centre, veiling the whole image in haze.

**Filtered back-projection** fixes this by convolving each projection with a special kernel before smearing it back (for convolution, see [[convolution#step2|Convolution, Step 2]]). In frequency space, this kernel multiplies by |frequency|, shaped like a V-shaped ramp—hence the **ramp filter**—which suppresses low frequencies and boosts high ones to cancel the 1/r halo exactly. After filtering, each peak in a projection acquires a pair of small negative dips on either side; when smeared back, those negative dips cancel the haze.

::: lab ch2-model
model.title: Rebuilding a head from projections: back-projection and filtered back-projection
model.how: Drag the number of angles from 1 to 180 (spaced evenly over a half-turn), and switch between plain back-projection and filtered back-projection. Left is the phantom head (Shepp–Logan model), middle is its sinogram (offset s horizontally, angle vertically), and right is the image rebuilt from your chosen projections.
ctl.k: Angles
ctl.f: Reconstruction
ui.bp: Plain back-projection
ui.fbp: Filtered back-projection
cv.ph: Phantom head: bright skull ring, two dark ventricles and small bright spots inside
cv.sg: Sinogram: each row is one angle's projection
cv.im: Reconstructed image
cap.ph: True slice
cap.sg: Sinogram
cap.im: Reconstruction
read.k: Projections used
read.err: Error of this image
read.other: Other method's error
say.few: Only {k}: filtered back-projection has error {e}, worse than plain back-projection ({o}). With too few angles, the filtered projections smear back into streaks because the negative dips lack enough neighbours to cancel.
say.bp: Plain back-projection, {k}: error {e}. Adding more angles barely helps, because the blur is built into the method: every line smears its value across the whole slice.
say.fbp: Filtered back-projection, {k}: error drops to {e} (plain back-projection is {o}). The skull edge, ventricles and small bright spots are all resolved.
:::

Error is measured as root-mean-square with the skull's brightness set to 1. Plain back-projection stalls around {=ch2.bp}: {=ch2.bp8} at 8 angles and still {=ch2.bp} at 180 angles—it saturates in blur, so more data cannot rescue it. Filtered back-projection does the opposite: with 1 angle its error is {=ch2.fbp1}, and with 4 angles {=ch2.fbp4}, worse than plain back-projection and covered in streaks; from {=ch2.cross} angles onward it beats plain back-projection, falling to {=ch2.fbp32} at 32 angles and {=ch2.fbp180} at 180 angles, where what remains is mostly the coarse {=ch2.n}×{=ch2.n} grid missing the sharp skull rim. Tested on a uniform disc, 180-angle filtered back-projection recovers {=ch2.disc} at the centre, matching the true value.

CT can also "see colour". Scanning the same region at two tube voltages—or using a detector that sorts photons by energy—gives attenuation at two energies. By Chapter 1's model, bone and soft tissue change differently with energy, and iodine jumps near 33 keV, so comparing the two datasets separates iodine, calcium and soft tissue, producing an iodine-only map or subtracting contrast to mimic an unenhanced scan. That is dual-energy CT.

This also explains why a CT scanner spins a full turn and takes hundreds or thousands of angles: those streaks are **undersampling artefacts**, the same family as missing lines in MRI (Chapter 6). Modern scanners complete a turn in a fraction of a second with dozens to hundreds of detector rows covering a wide slab at once; sliding the patient table while the gantry spins gives helical (spiral) CT.

Each reconstructed pixel is an attenuation coefficient converted to a **CT number** in Hounsfield units (HU): water is 0, air is −1000, fat is around −100, and bone runs from a few hundred to over a thousand. In Chapter 1's model, cortical bone at 60 keV is about {=ch2.hu} HU. When a report says "hyperdense" or "hypodense", it simply means a higher or lower CT number than its surroundings.

The model uses parallel rays and ideal detectors; real CT uses fan or cone beams with different geometry, plus noise, beam hardening and metal artefacts. Modern scanners mostly use iterative or deep-learning reconstruction to get usable images at lower dose and higher noise, though filtered back-projection remains their starting point. {.take}

## Ultrasound: Timing the Echoes {#ch3}

::: strings
toc: Ultrasound: Timing the Echoes
:::

A probe sends a brief pulse of ultrasound into the body, and a small fraction reflects at each boundary between tissues; because sound travels at nearly the same speed throughout soft tissue, the round-trip time of an echo tells you directly how deep the boundary lies. How much reflects depends on the mismatch in acoustic impedance across the boundary. {.law}

Bats hunt insects in the dark by listening to echoes of their own calls. During the First World War, the French physicist Paul Langevin used piezoelectric crystals underwater to send sound and listen for submarine echoes—sonar. A piezoelectric crystal deforms when a voltage is applied and generates a voltage when squeezed, so the same crystal acts as both loudspeaker and microphone. In the 1950s, Ian Donald, an obstetrician in Glasgow, borrowed an industrial ultrasonic flaw detector meant for finding cracks in metal, tried it on excised tumours and steaks, then on patients, and published ultrasound images of abdominal masses in *The Lancet* in 1958. Soon ultrasound became the standard way to look at a fetus.

Sound is a wave of compression and rarefaction in a medium (see [[sound-waves#step1|Sound Waves]]). Human hearing tops out around 20,000 Hz; medical ultrasound uses 2 to 15 MHz, hundreds of times higher, hence "ultra". In soft tissue, the speed of sound is about 1540 m/s, varying by only a few per cent between liver, kidney and muscle, so the machine converts time to depth using 1540 m/s: **depth = speed × time ÷ 2**, dividing by 2 for the round trip.

::: diagram dg-echo keys=dg.echo
cap: Figure 3 · One ultrasound scan line: the probe emits a pulse (gold), which partly reflects at the fat–liver and liver–bone boundaries (cyan). On the right is the signal returning over time: later echoes come from deeper boundaries. Placing a hundred or more such lines side by side builds a B-mode ultrasound image. Schematic, not to scale.
aria: Schematic diagram: on the left, three layers from top to bottom—fat, liver and bone—with a downward pulse arrow and two upward echo arrows; on the right, a downward time axis marking two echoes
probe: Probe
fat: Fat
liver: Liver
bone: Bone
e1: Echo 1
e2: Echo 2
t: Time
t1: t₁
t2: t₂
rule: Depth = 1540 m/s × time ÷ 2
:::

How much reflects at an interface depends on **acoustic impedance**, density times speed of sound: Z = ρc. Passing from Z₁ to Z₂, the fraction of intensity reflected is ((Z₂ − Z₁)/(Z₂ + Z₁))². Similar tissues reflect little, letting most of the sound pass through to illuminate deeper structures; mismatched tissues reflect strongly.

::: lab ch3-model
model.title: One ultrasound scan line: fat, organ and what lies behind
model.how: Drag the fat and organ thicknesses and the probe frequency; choose the organ (liver or muscle) and what lies behind it (bone, a fluid-filled cyst, or air). The top strip shows the true tissue layers, and the bottom plot shows the returning echoes versus time, with a second axis showing the depth the machine infers at 1540 m/s.
ctl.fat: Fat layer
ctl.d: Organ thickness
ctl.f: Frequency
ctl.organ: Organ
ctl.back: Behind organ
cv.aria: Top strip shows tissue layers to scale; bottom curve shows echo strength over time, shifting and changing height with the controls
cv.x: Time (µs)
cv.depth: Machine depth (cm)
cv.y: Echo (dB)
read.t1: First echo
read.t2: Second echo
read.dz: Second boundary: shown − true depth
read.lv: Second echo level
read.pr: Max pulses per second
say.ok: Second boundary is {d} deep; the echo returns in {t} at {l}. Some sound passes beyond the organ, so deeper structures remain visible.
say.air: Air behind the organ: almost all ({r}) reflects back, hiding everything behind it under a train of bouncing reverberations. That is why gel is needed between probe and skin, and why ultrasound cannot see through lungs or gas-filled bowel.
say.deep: Frequency {f}, depth {d}: round-trip attenuation reaches {a}, leaving the echo faint. Higher frequency gives sharper detail, but cannot reach as deep.
:::

By default there is 2 cm of fat, 6 cm of liver, bone behind, and a 3.5 MHz probe. The first echo returns in {=ch3.t1} µs and the second in {=ch3.t2} µs. The fat–liver boundary reflects only {=ch3.rFat}%, giving {=ch3.lv1} dB; the liver–bone boundary reflects {=ch3.rBone}%, yet after an 8 cm round trip of tissue absorption the returning echo is {=ch3.lv2} dB, weaker than the first. Machines use "time-gain compensation" to boost late echoes so deep parts do not fade to black.

Put air behind the liver and reflection jumps to {=ch3.rAir}%: air's acoustic impedance is a few thousand times smaller than soft tissue, so almost everything bounces back. Even a thin film of air between probe and skin blocks the sound, which is why coupling gel is spread on the skin. A fluid-filled cyst in the liver reflects only {=ch3.rCyst}% at its wall and has almost nothing inside to scatter sound, appearing as a sharply outlined black circle—"anechoic" on a report.

Because sound travels slower in fat (around 1450 m/s) than 1540 m/s, the machine places boundaries slightly too deep: at default settings the first boundary is drawn {=ch3.err1} mm too deep and the second {=ch3.err} mm too deep. The error is small, yet when measuring a fetal head circumference or a millimetre-sized nodule it is one source of inaccuracy.

Frequency sets the trade-off between detail and depth. Wavelength is speed divided by frequency: {=ch3.lam} mm at 3.5 MHz versus {=ch3.lam10} mm at 10 MHz; shorter wavelengths resolve finer detail. But soft tissue absorbs roughly 0.5 dB per centimetre per megahertz: looking 10 cm deep, the round trip loses {=ch3.att3} dB at 3 MHz and {=ch3.att5} dB at 5 MHz. That is why liver and fetal scans use 2–5 MHz convex probes, whereas thyroid, breast and tendon scans use 7–15 MHz linear probes.

Building the probe out of dozens to hundreds of tiny crystals lets the machine steer and focus the beam electronically: firing the outer crystals slightly later than the middle ones makes the waves arrive together at a chosen depth, focusing the beam; firing one side progressively later steers it at an angle. On receive, the signals from each crystal are delayed and summed the same way. This electronic focusing and beamforming is what makes angled Doppler (Chapter 4) and 3D ultrasound possible.

Echo timing also limits real-time frame rate. An echo from 10 cm deep takes {=ch3.t10} µs to return, and the next pulse must wait for it; at 15 cm depth the scanner can send at most {=ch3.lines} pulses per second, which with 128 scan lines gives {=ch3.fps} frames per second—fast enough to watch heart valves open and close.

This model assumes flat interfaces perpendicular to the beam; real tissue boundaries are tilted, sending echoes elsewhere, or rough, scattering in all directions. The fine grain on an ultrasound image—speckle—comes from interference among countless tiny scatterers (see [[interference#step0|Interference, Step 0]]), not real tissue structure. Densities, speeds and attenuation values here are typical textbook figures recalled from memory. Radar uses the same method with radio waves in place of sound; see [[how-radar-works#ch1|How Does Radar Work?, chapter 1]]. {.take}

## Doppler: Hearing the Pitch of Blood Flow {#ch4}

::: strings
toc: Doppler: Pitch of Blood Flow
:::

Sound bouncing off moving blood cells shifts in frequency: higher when flowing toward the probe, lower when flowing away, in proportion to the speed. The ultrasound machine measures this frequency shift to read how fast blood is moving and in which direction. {.law}

An ambulance siren sounds higher as it approaches and lower as it passes—the Doppler effect, described by the Austrian physicist Christian Doppler in 1842 (see [[doppler-effect#step2|The Doppler Effect]]). In ultrasound it happens twice: a blood cell first acts as a moving receiver hearing the probe's pulse, and then as a moving source reflecting it back, doubling the shift:

Δf = 2 f₀ v cosθ / c {#eq .eq}

Here f₀ is the probe frequency, v is blood speed, θ is the angle between the beam and the flow, and c is 1540 m/s. In the 1950s, Shigeo Satomura and colleagues in Osaka, Japan first used ultrasonic Doppler to detect heart motion; in the 1980s, colour Doppler painted flow direction and speed in red and blue onto the greyscale image.

::: diagram dg-doppler keys=dg.doppler
cap: Figure 4 · Doppler flow measurement: the beam hits the vessel at angle θ. Cells moving toward the probe raise the echo frequency; cells moving away lower it. As θ nears 90°, the measured shift shrinks to zero. Schematic, not to scale.
aria: Schematic diagram: a probe at the top sends a dashed beam diagonally down into a horizontal vessel where red blood cells flow right, with angle θ marked between beam and vessel
probe: Probe
vessel: Vessel
v: Blood speed v
th: θ
f0: Send f₀, receive f₀ + Δf
eq: Δf = 2 f₀ v cosθ / c
:::

Plug in numbers: a 5 MHz probe, blood at 0.5 m/s, angle 60° gives a shift of {=ch4.fd} Hz. That falls squarely inside human hearing, so the machine can play it through a speaker—the "whoosh-whoosh" heard during a scan is literally the Doppler shift of blood. At 90° the shift is {=ch4.fd90}: looking perpendicular to a vessel measures nothing, so the sonographer tilts the beam and marks the angle on screen for correction; misjudging the angle by a few degrees skews the speed.

Pulsed Doppler inherits Chapter 3's echo-timing limit. Each pulse samples the flow only once at the moment the echo returns from the target depth, so the sampling rate—the pulse repetition frequency—cannot exceed what the round-trip time allows. At 8 cm depth that ceiling is {=ch4.prf} pulses per second. By the sampling theorem, any shift above half the sampling rate wraps around ("aliases"), like a wagon wheel spinning backwards in a film (see [[sampling#step3|Sampling and Aliasing]]). With a 5 MHz probe at 60° and 8 cm depth, the highest speed readable without aliasing is {=ch4.vny} m/s.

Behind a narrowed heart valve, blood can jet at 4 or 5 m/s. Aim a 2 MHz probe straight along the jet (0°) and the true shift is {=ch4.fd4} Hz, above the sampling ceiling; the machine reads an aliased {=ch4.alias} Hz, getting the speed completely wrong—at 2 MHz and 8 cm depth, the unaliased ceiling is only {=ch4.vny2} m/s. The workaround is continuous-wave Doppler: one crystal transmits nonstop while another listens nonstop, sacrificing depth selection to lift the sampling ceiling.

The same formula powers three display modes. **Spectral Doppler** plots the shifts inside a small sample gate over time—time across, speed up and down—with each heartbeat rising to a peak whose height and shape reveal whether a vessel is narrowed. **Colour Doppler** estimates an average shift at hundreds of pixels, colouring flow toward the probe red and away blue, brighter for faster flow; because each pixel needs several pulses, a larger colour box lowers the frame rate. **Power Doppler** ignores direction and speed and simply asks whether blood is moving at all, making it more sensitive to slow, tiny vessels inside a nodule.

The formula here assumes a narrow beam and a single flow speed; in real vessels blood moves faster in the centre than near the wall, so the spectrum is a spread-out brush rather than a thin line. The speeds, depths and frequencies above are illustrative examples. {.take}

## MRI: Setting Hydrogen Spinning, Then Listening {#ch5}

::: strings
toc: MRI: Spinning Hydrogen
:::

Each hydrogen nucleus is a tiny magnet that precesses around a strong magnetic field at a rate fixed solely by the field strength: 42.58 million turns per second per tesla. A radio pulse at that exact frequency tips the magnets sideways to spin together, inducing a signal in a receiver coil; afterwards they drift out of step and gradually realign at two tissue-specific rates, T2 and T1, which create MRI's soft-tissue contrast. {.law}

More than 60% of the human body is water, with two hydrogen atoms per molecule, each hydrogen nucleus a single proton. Protons carry charge and spin, acting like tiny bar magnets. Normally they point every which way and cancel out. Inside an MRI scanner's 1.5 or 3 tesla field—tens of thousands of times Earth's magnetic field—they split into two populations roughly aligned with or against the field, with a slight majority along it: at 1.5 T and body temperature, only {=ch5.x15} extra protons per million point with the field, and {=ch5.x3} per million at 3 T. That sounds vanishingly small, yet one millilitre of water holds {=ch5.pm}×10^{=ch5.pe} hydrogen nuclei, leaving {=ch5.xm}×10^{=ch5.xe} net aligned nuclei—enough to produce a measurable magnetisation.

Instead of snapping straight into line, each spinning proton wobbles around the field like a tilted top—**precession**. Its rate is the **Larmor frequency**: 42.58 MHz per tesla for hydrogen, giving {=ch5.f15} MHz at 1.5 T and {=ch5.f3} MHz at 3 T, right near the FM radio band. That is why an MRI room is lined with copper mesh to shut out outside broadcasts. For why a top circles like this, see [[why-things-keep-spinning#ch7|Torque, Moment of Inertia and Angular Momentum, chapter 7]].

::: diagram dg-spin keys=dg.spin
cap: Figure 5 · Where the MRI signal comes from. Left: in the main field B₀, proton magnetic moments precess around the field at the Larmor frequency. Middle: a radio-frequency pulse at that exact frequency tips the net magnetisation 90° into the transverse plane. Right: the tipped magnetisation spins in the plane, inducing an oscillating, decaying voltage in a receiver coil—the MRI signal. Schematic.
aria: Schematic diagram: left shows a vertical B₀ arrow with a golden magnetic moment precessing around it; middle shows an RF pulse arrow; right shows the moment tipped into the horizontal plane next to a coil and a decaying sine wave
b0: Main field B₀
prec: Precession
f: 42.58 MHz × B₀
rf: RF pulse
flip: Tipped 90°, in step
coil: Receiver coil
sig: Induced voltage in coil
decay: De-phasing, signal decays (T2)
:::

How do you make them "speak"? Push from the side with a radio-frequency pulse tuned to the Larmor frequency. When the frequency matches, each small push lands in step and tips the magnetisation over—resonance (see [[resonance#step1|Resonance]])—whereas an off-tune pulse does almost nothing. Tipped 90° into the transverse plane, all the protons spin in lockstep, sweeping past a receiver coil and inducing a voltage (changing magnetic flux creates voltage; see [[electromagnetic-induction#step1|Electromagnetic Induction]]). This is nuclear magnetic resonance, discovered independently by Felix Bloch and Edward Purcell in 1946 and long used by chemists to analyse molecules.

Two things happen after the tip. First, the protons lose step: tiny local field differences from neighbouring molecules make some spin slightly faster and some slower, so they fan out and the transverse signal decays with time constant **T2**. Second, the magnetisation slowly climbs back upright along the main field with time constant **T1**, which is always longer than T2. In 1971, the American physician Raymond Damadian reported in *Science* that rat tumours had different relaxation times from normal tissue. Because different tissues have different T1 and T2, MRI can tell soft tissues apart.

::: lab ch5-model
model.title: Tip, recover, decay: T1 and T2 in four tissues
model.how: Drag repetition time TR (how long between tips) and echo time TE (how long after tipping you listen), and choose the main field strength. Left shows longitudinal magnetisation recovering after a tip (T1) until the next tip at TR; right shows the signal decaying (T2) until readout at TE. Four colours mark white matter, grey matter, CSF and fat; the four readouts show their brightness on the image.
ctl.tr: Repetition time TR
ctl.te: Echo time TE
ctl.b: Main field
cv.aria: Left shows four T1 recovery curves with a vertical TR line; right shows four T2 decay curves with a vertical TE line for white matter, grey matter, CSF and fat
cv.t1: Recovery (T1)
cv.t2: Decay (T2)
cv.tr: TR
cv.te: TE
cv.ms: ms
read.f: Larmor frequency
read.x: Excess aligned protons
say.t1: TR {tr}, TE {te}: this is <em>T1-weighted</em>. Short-T1 tissues recover fast: {b} is brightest and {d} is darkest. CSF is black and white matter is brighter than grey matter, ideal for anatomy.
say.t2: TR {tr}, TE {te}: this is <em>T2-weighted</em>. Everyone has mostly recovered, so decay decides: long-T2 {b} is brightest and {d} is darkest. Oedema, inflammation and many lesions hold extra water and shine bright here.
say.pd: TR {tr}, TE {te}: waiting long and listening early suppresses both T1 and T2 differences, leaving brightness set mainly by proton count—<em>proton-density weighted</em>. {b} is brightest and {d} is darkest.
say.mix: TR {tr}, TE {te}: T1 and T2 effects mix together; {b} is brightest and {d} is darkest.
:::

The defaults—TR 500 ms and TE 15 ms—are classic T1-weighted settings. Fat gives {=ch5.t1fat}, white matter {=ch5.t1wm}, grey matter {=ch5.t1gm}, and CSF only {=ch5.t1csf}: CSF has such a long T1 that in 500 ms it barely recovers, leaving almost nothing to tip next time, so it looks black. Stretch TR to 4000 ms and TE to 100 ms for T2-weighting: every tissue has largely recovered, and after waiting 100 ms to listen, short-T2 tissues have faded, leaving CSF brightest at {=ch5.t2csf}, then grey matter at {=ch5.t2gm}, and white matter at {=ch5.t2wm}.

Signal strength scales roughly with the excess aligned protons times the precession frequency (induced voltage scales with how fast magnetic flux changes), so higher field gives stronger signal—allowing finer pixels or faster scans, which is why hospitals pay for 3 T scanners. Keeping such a strong, uniform field requires superconducting coils bathed in liquid helium at −269 °C: once current is flowing, it circulates without power, so an MRI magnet stays on day and night.

Changing the field strength changes the Larmor frequency and the thermal excess: a 0.064 T portable scanner runs at only {=ch5.f064} MHz with far fewer excess protons, needing longer averaging to tame noise. The T1 and T2 values in the model are typical 1.5 T figures recalled from memory; published measurements vary by around 30%, and T1 lengthens at higher fields, which the model holds fixed when switching field strength. For how the same machine shows which parts of the brain are busy, see [[how-the-brain-divides-its-work#ch8|Parts of the Brain and What They Do, chapter 8]]. {.take}

## Encoding Position with Gradients: The Image Is a Fourier Transform {#ch6}

::: strings
toc: Gradients & k-space
:::

If every proton in the body spun at the same frequency, the coil would hear only one undifferentiated hum. Adding a small magnetic field that varies linearly with position (a gradient) makes protons spin faster on one side and slower on the other, turning frequency into a label for position; a Fourier transform splits the coil's combined signal back into how much hydrogen sits at each place. The raw data form k-space, whose centre sets contrast and whose edges set fine detail. {.law}

In 1973, the American chemist Paul Lauterbur published a short paper in *Nature* showing that applying a gradient field from several directions could reconstruct an image of two tubes of water—his first submission had been rejected. Almost at the same time, the physicist Peter Mansfield in Nottingham was working along similar lines, developing slice selection and ultrafast echo-planar imaging. In 2003, the two shared the Nobel Prize in Physiology or Medicine.

::: diagram dg-gradient keys=dg.gradient
cap: Figure 6 · How a gradient encodes position. Gradient coils make the field rise linearly from left to right (gold line), so protons on the left precess slower and those on the right faster. The coil hears all frequencies mixed together; a Fourier transform splits them apart, and the strength at each frequency gives the hydrogen density at that position. Schematic, not to scale.
aria: Schematic diagram: a straight gold line rising left to right represents field strength versus position; below, inside an oval body slice, the wave is slow on the left, medium in the middle and fastest on the right
b: Field strength
x: Position x
lo: Low freq
hi: High freq
rule: Position → frequency: f = 42.58 MHz/T × (B₀ + G·x)
ft: Fourier transform: frequency → position
:::

Even a gentle gradient has a clear effect. A 10 mT/m gradient separates two points 1 mm apart by {=ch6.df} Hz, and across a 24 cm field of view the frequency spans {=ch6.bw} kHz. The coil listens to this entire choir at once; splitting a signal into its component frequencies and their strengths is exactly what the Fourier transform does (see [[fourier#step5|The Fourier Transform, Step 5]]).

Looked at another way, leaving a gradient on twists the spins' phases into a spatial ripple across the body whose density grows with time. At each instant, the coil sums the body's hydrogen weighted by that ripple—directly measuring one spatial-frequency component of the image. Over time, the scanner steps through different spatial frequencies, filling a grid called **k-space**, where k stands for spatial frequency. Around 1983, researchers unified MRI sequences as "walking a path through k-space", and designing a scan has meant designing that path ever since. In 2D imaging, one axis is read out via frequency while the other is stepped line by line using a brief phase-encoding gradient after each tip, collecting one row of k-space per TR.

::: lab ch6-model
model.title: 1D k-space: which lines you keep sets what you see
model.how: The object is one row across Chapter 2's phantom head (grey line). Top shows its k-space (each vertical bar is a spatial-frequency component on a log scale, zero frequency in the middle), with kept lines in gold. Drag how many lines to keep and switch among three sampling patterns: centre only, drop the centre, or every other line. Bottom gold curve is the image rebuilt from the kept lines alone.
ctl.k: Lines kept
ctl.m: Which lines
ui.centre: Centre only
ui.edges: Drop centre
ui.skip: Every other line
cv.aria: Top shows k-space component magnitudes with zero frequency at centre and kept lines in gold; bottom shows the true 1D object in grey and reconstruction in gold
cv.k: k-space (spatial frequency)
cv.img: Image (position)
read.kept: Lines collected
read.px: Pixel size
read.tm: Scan time (share of full)
read.err: Error
say.centre: Centre {k} only: pixel {p}. Bulk brightness and contrast are right, edges soften, and faint rings ripple beside the skull. More lines sharpen the picture and lengthen the scan.
say.edges: Dropped the centre {k}: only edges and fine detail remain, while all broad brightness is gone—just an outline. The centre of k-space carries contrast; the edges carry detail.
say.skip: Every other line: scan time is halved, but the field of view halves too, so anything outside wraps back on top of the image—wrap-around aliasing.
:::

The object has 128 points across 24 cm. Keeping only the central 32 lines gives a {=ch6.px32} mm pixel and error {=ch6.err32}; 64 lines cut the error to {=ch6.err64}; all 128 lines give {=ch6.px128} mm pixels and an exact copy, because the Fourier transform is invertible. Keeping only the centre creates ripples beside sharp jumps like the skull—the **Gibbs phenomenon**: on an ideal step, the model's overshoot is {=ch6.gibbs}% of the step height regardless of how many lines are kept, though the rings narrow.

"Drop centre" shows how k-space splits the workload: removing just the middle 16 lines pushes error to {=ch6.edge}, leaving only outlines with all broad shading erased. "Every other line" halves scan time yet leaves error {=ch6.skip}: doubling the spacing between k-space lines halves the field of view, folding the outside back in. That is the spatial twin of Chapter 4's Doppler aliasing—and the same family as Chapter 2's CT streak artefacts.

2D and 3D MRI work the same way, simply using 2D or 3D k-space and Fourier transforms. This model is noiseless 1D; in a real scanner every line carries noise, and more phase-encoding lines mean a longer scan. {.take}

## Contrast, Noise and Time: Why MRI Is Slow and Loud {#ch7}

::: strings
toc: Why MRI Is Slow and Loud
:::

MRI is slow because k-space must be filled line by line, waiting a TR between lines for magnetisation to recover; it is loud because currents in the gradient coils switch thousands of times a second inside a strong magnet, making the coils vibrate like a loudspeaker. T1 and T2 differences come from the molecular surroundings of water—which is why MRI sees soft tissue far better than CT. {.law}

Why do tissues differ in T1 and T2? A proton feels not only the scanner's magnet, but tiny fluctuating fields from neighbouring protons as molecules tumble. Free water tumbles so fast that fluctuations average out, giving long T2—as in CSF, cyst fluid and oedema; water bound to proteins or cell membranes tumbles slowly, letting de-phasing build up, giving short T2. T1 recovery needs fluctuations right near the Larmor frequency; fat molecules tumble at just the right pace, giving a very short T1 and a bright T1-weighted signal. Many diseases make tissue wetter and more fluid, lighting up on T2-weighted scans—the basic trick behind MRI lesion detection.

::: diagram dg-tumble keys=dg.tumble
cap: Figure 7 · Same hydrogen nuclei, different surroundings, different relaxation. Free water tumbles fast, averaging out local fields so T1 and T2 stay long; bound water tumbles slowly against macromolecules, giving short T2; fat molecules move at just the right pace near the Larmor frequency, giving very short T1. Schematic; the categories grade into one another.
aria: Schematic diagram in three rows: free tumbling water molecules at top, water bound to a macromolecule in the middle, and long-chain fat molecules at bottom, each labelled with its T1 and T2 traits
free: Free water (CSF, cysts, oedema)
free1: Tumbles fast; local fields average out
free2: Long T1, long T2 → bright on T2w
bound: Bound water (brain, muscle)
bound1: Near proteins & membranes, slow
bound2: Short T2 → signal fades fast
fat: Fat
fat1: Long chains near Larmor pace
fat2: Very short T1 → bright on T1w
note: Schematic, not to scale
:::

Gadolinium contrast agents exploit the same physics. A gadolinium ion has seven unpaired electrons, making it a strong tiny magnet that sharply shortens the T1 of nearby water. Injected into a vein, it pools where blood flow is rich or the blood–brain barrier is breached, lighting those spots up on T1-weighted scans.

Contrast is not limited to T1 and T2. Adding a pair of opposing strong gradients cancels the phase twist for stationary water while leaving moving water imperfectly cancelled and dimmer: the more freely water diffuses, the darker it looks. This is **diffusion-weighted imaging**. Within tens of minutes of an acute ischaemic stroke, energy-starved cells swell and trap water in tight spaces, so the stroke lights up brightly long before CT shows a change—making MRI vital in acute stroke. Another trick is **functional MRI**: active brain regions draw more oxygenated blood than they consume; deoxyhaemoglobin is paramagnetic and speeds local signal decay while oxyhaemoglobin does not, so active regions brighten slightly by a few per cent. Around 1990, Seiji Ogawa and colleagues reported this blood-oxygen-level-dependent (BOLD) signal, letting researchers map which parts of the brain light up during thought.

Plug numbers into Chapter 5's model. A 2D T1-weighted spin-echo scan with TR 500 ms and 256 phase-encode lines, one line per TR, takes {=ch7.t1} minutes. A T2-weighted scan at TR 4000 ms takes {=ch7.t2} minutes—a whole class period for one sequence. Clinically, "fast spin echo" collects a train of echoes with different phase encodings after each tip; with an echo-train length of 16, that T2 scan shrinks to {=ch7.tse} seconds. Still, a full exam runs several sequences (T1, T2, fat-suppressed, diffusion, pre- and post-contrast), taking twenty to thirty minutes. If the patient moves, early and late k-space lines misalign and ghosting smears across the image—hence the need to lie still.

To go faster still, collect fewer lines. Chapter 6 showed that regular skipping causes wrap-around, but if images are structured (mostly smooth), random undersampling can be reconstructed by **compressed sensing**, or multiple receiver coils with distinct spatial sensitivities can fill in skipped lines via **parallel imaging**. Deep learning now tackles the same job.

The racket comes from the gradients. Currents of hundreds of amps switch on and off in fractions of a millisecond, thousands of times a second, inside a 1.5 or 3 T field. Current-carrying wires in a magnetic field feel a sideways push (the Lorentz force; see [[magnetic-force#step1|Magnetic Force on a Moving Charge]]), making the coils vibrate like speaker cones. Different sequences produce clicks, hums and jackhammer screeches over 100 decibels, which is why earplugs or earmuffs are mandatory.

Strong fields bring strict rules. The superconducting magnet sits in liquid helium and is always on, yanking ferromagnetic objects toward the bore. Certain metal implants and older pacemakers cannot enter, though many newer ones are "MR conditional" under specific rules. Radio pulses also warm tissue slightly, so scanners cap power by body weight.

Scan times here use the ideal formula TR × lines ÷ echo-train length, omitting setup, multi-slice interleaving and averaging. The T1/T2 picture is intuitive; the rigorous treatment is Bloembergen–Purcell–Pound (BPP) theory using molecular motion spectra. {.take}

## PET: Making a Lesion Light Itself Up {#ch8}

::: strings
toc: PET: Lighting Up Metabolism
:::

PET injects a radioactive "tracer" that follows body metabolism and gathers in specific tissues. Its radioactive atoms emit positrons, which immediately annihilate with electrons into two 511 keV photons flying in opposite directions; a ring of detectors catches both photons at once, pinning the annihilation to the line between them. Where many lines cross is where the tracer gathered. {.law}

X-rays, CT, ultrasound and MRI all show **structure**: where bone sits, where fluid pools, how organs are shaped. PET shows **function**: where glucose is burning fast, or where a particular receptor abounds. The workhorse tracer is FDG, a glucose molecule with one hydroxyl group replaced by radioactive fluorine-18. Cells take it up like glucose, phosphorylate it once, and then get stuck—it can neither leave nor be burned, so it accumulates inside. Many cancers consume glucose avidly (a phenomenon described by Otto Warburg in the 1920s) and glow brightly on PET. FDG was synthesised in the 1970s and first used in humans in 1976.

::: diagram dg-pet keys=dg.pet
cap: Figure 8 · A PET "coincidence" event: a positron annihilates inside the body, sending two 511 keV photons in opposite directions; two detectors on the ring catch them within nanoseconds, drawing a line of response between them. Millions of lines are reconstructed much like CT in Chapter 2 to map the tracer. Schematic, not to scale.
aria: Schematic diagram: a ring of detectors around a body slice; an annihilation point emits two opposite gold photon arrows hitting two cyan detectors joined by a dashed line
ring: Detector ring
ann: Annihilation
ph: Two 511 keV photons, back-to-back
lor: Caught together → line of response
tof: Time-of-flight difference → rough position on line
:::

511 keV is not arbitrary: it is the rest-mass energy mc² of one electron—{=ch8.kev} keV from electron mass and the speed of light. A positron is an electron's antimatter twin; when they meet, their mass converts into two photons flying back-to-back to conserve momentum.

Fluorine-18 has a half-life of 109.8 minutes (for half-life and exponential decay, see [[how-a-reactor-stays-critical#ch1|How a Reactor Stays Critical, Chapter 1]]). After injection, the patient rests quietly for about an hour while FDG distributes and enters cells, by which time {=ch8.r60}% of the radioactivity remains; after two hours {=ch8.r120}% remains; after a day only {=ch8.day} in 10,000 is left. A short half-life clears radioactivity quickly from the patient, yet means FDG cannot sit on a shelf—it must be made fresh in a nearby cyclotron and rushed to the clinic. Shorter-lived tracers such as carbon-11 (20-minute half-life) require a cyclotron on site.

How simultaneous is "at once"? Both photons travel at the speed of light, so if the annihilation sits off-centre, the nearer detector triggers slightly earlier. Modern scanners measure arrival differences down to a few hundred picoseconds—**time-of-flight** PET. A 500 ps difference pins the position along the line to {=ch8.tof500} cm, and 200 ps to {=ch8.tof200} cm, narrowing each line to a short segment and cutting reconstruction noise.

PET resolution is only a few millimetres, far coarser than CT: a positron wanders slightly before annihilating, the two photons are not strictly 180° apart, and detector crystals have finite size. Virtually all PET scanners today are combined **PET-CT** units: one bed slides through CT first, then PET, overlaying metabolic hotspots onto sharp anatomy while using CT to correct for photon absorption in the body. The first PET-CT prototype appeared around 1998 and entered hospitals a few years later.

For an adult injected with 370 MBq of FDG at an effective dose coefficient of 0.019 mSv/MBq (ICRP Publication 128; a 2023 recalculation with newer methods gives about 0.017), the PET portion delivers about {=ch8.dose} mSv; PET-CT adds the CT dose on top, depending on whether a low-dose or diagnostic CT is run. What a millisievert means and how these scans compare is the subject of the next chapter.

FDG is just one tracer. Attach a radioactive atom to any molecule the body recognises and you can watch where it goes: bind it to a prostate-cancer surface protein to hunt metastases, or to brain amyloid plaques to image Alzheimer's pathology. Isotopes such as gallium-68 can be milked from a benchtop generator without a cyclotron. PET is thus a platform: the ring stays the same, and swapping the molecule asks a new question.

FDG does not light up only cancer: the brain and heart burn glucose heavily, kidneys excrete the tracer so the bladder glows, and infection or inflammation draws hungry white blood cells. Every hotspot must be read alongside other findings. The injected activity here is a typical adult figure from memory; clinics adjust it by weight and scanner. {.take}

## Comparing Radiation Doses {#ch9}

::: strings
toc: Comparing Radiation Doses
:::

X-rays, CT and PET use ionising radiation, energetic enough to knock electrons off molecules and potentially damage DNA; ultrasound and MRI use none. Different scans expose different organs at different energies, so radiation protection converts them to a single comparable scale—**effective dose** in millisieverts (mSv)—best understood alongside the natural background dose we all receive every year. {.law}

The basic physical quantity is **absorbed dose**: joules of energy deposited per kilogram of tissue, measured in grays (Gy). Different radiations cause different biological harm (X-rays and gamma rays carry a weight of 1), and organs differ in sensitivity (bone marrow, lung, breast and gut are more sensitive than skin or bone surface). Weighting each organ's dose by its sensitivity and summing gives **effective dose** in sieverts (Sv), usually quoted in millisieverts (mSv). Effective dose is a management yardstick for radiation protection, not a precise prediction for one individual.

We live in radiation every day: uranium and thorium in rock and soil (and the radon gas they decay into), cosmic rays from space, and potassium-40 in food. In its 2008 report the UN radiation committee, UNSCEAR, put the global average natural background at roughly 2.4 mSv per year, about half from inhaled radon, though local levels vary several-fold. You can drag it in the model below. Flying higher leaves less atmosphere overhead to block cosmic rays: at cruising altitude, the dose rate is roughly 0.005 mSv per hour, depending on latitude, altitude and route (the US CDC gives 0.035 mSv for one coast-to-coast flight, the UK Health Security Agency 0.08 mSv for one transatlantic flight). A 13-hour Beijing–New York flight adds about {=ch9.nyc} mSv, equal to {=ch9.nycDays} extra days on the ground.

::: lab ch9-model
model.title: Your year: background, flying and scans
model.how: Drag your local natural background and annual flight hours, then click buttons to add scans to your year (clicks stack). The horizontal axis is dose on a logarithmic scale: reference bars sit above, and the gold bar at the bottom shows your annual total with medical scans in red.
ctl.g: Natural background
ctl.h: Flying per year
ctl.add: Add a scan
ui.clear: Clear
cv.aria: Logarithmic dose ladder comparing dental X-ray, chest X-ray, long-haul flight, annual background, chest CT, PET and occupational limit against a bottom bar for your year
cv.x: Effective dose (mSv, log scale)
cv.dental: Dental X-ray
cv.chest: Chest X-ray
cv.flight: Beijing–NY one-way
cv.bg: Annual background (world avg)
cv.ct: Chest CT
cv.pet: FDG PET
cv.worker: Radiation worker annual limit
cv.you: Your year
read.tot: Annual total dose
read.med: From scans
read.days: Scans equal background of
read.fh: Scans equal flying
say.low: Total {t} this year; scans add {m}, equal to {d} of natural background.
say.mid: Total {t} this year, including {m} from scans—equal to {d} of natural background, on the same scale as a year on Earth.
say.high: Total {t} this year; scans contribute {m}, equal to {d} of natural background—several times the yearly background. Whether it is worthwhile depends on the clinical question to discuss with your doctor.
:::

Put typical adult numbers side by side (real doses often vary by a factor of two across machines and body sizes): a dental X-ray is about 0.005 mSv, equal to {=ch9.dentalH} hour of flying; a chest X-ray is about 0.02 mSv, or {=ch9.chestDays} days of background. CT jumps two orders of magnitude: head CT is about 2 mSv ({=ch9.headMonths} months of background); chest CT is about 7 mSv, equal to {=ch9.ctChest} chest X-rays, {=ch9.ctYears} years of background, or {=ch9.ctFlight} hours of flying; abdomen/pelvis CT is about 10 mSv ({=ch9.abdYears} years of background). Chapter 8's FDG PET is about {=ch8.dose} mSv ({=ch9.petYears} years of background). CT delivers more because it takes hundreds of projections (Chapter 2), and each needs enough photons to keep pixel noise down.

These figures were checked against two tables on 24 December 2026. The UK Health Security Agency (updated September 2026) gives 0.02 mSv for a chest X-ray, 2 for head CT, 8 for chest CT and 10 for abdomen/pelvis CT. RadiologyInfo, from the North American and American radiology societies (April 2025), gives 0.1, 1.6, 6.1 and 7.7 mSv, and about 22.7 mSv for a whole-body PET-CT including its CT. For the same scan, the two can differ by tens of per cent, or several-fold. {#p.src}

What is the risk? High doses cause clear, dose-dependent injury: the UK Health Security Agency lists visible changes in blood cells from 100 mSv, and nausea and a falling white blood cell count at 1,000 mSv. A single diagnostic scan sits far below that. Below a few tens of millisieverts, epidemiology struggles to separate radiation-induced cancers from cancers that occur anyway. To stay cautious, radiation protection assumes risk rises linearly from zero with no threshold (the linear no-threshold model), using a nominal coefficient of roughly 5% extra lifetime cancer risk per sievert—so 10 mSv corresponds to about {=ch9.risk10} in 10,000. This is a conservative population rule for protection policy, not an individual forecast. The UK Health Security Agency lists a risk of fatal cancer of about 1 in 2,000 for a 10 mSv abdomen/pelvis CT, which is the same size, and about twice that for children. Children are more radiosensitive, so paediatric CT protocols dial doses down. **Do not skip a scan your doctor thinks you need because of this number: if you are worried, ask first.**

CT dose is not fixed. Scanners modulate tube current to body shape—using fewer photons along thinner directions and more through shoulders or pelvis—and scale protocols down by weight for children. Iterative and deep-learning reconstruction extract acceptable images from fewer photons, steadily lowering typical doses. Scan reports often list CTDI and DLP, which measure scanner output rather than effective dose; multiplying DLP by a body-region factor gives an approximate effective dose.

Radiation protection rests on two principles: **justification** (the benefit must outweigh the risk) and **optimisation** (use as low a dose as reasonably achievable to answer the question). That is why doctors prefer ultrasound or MRI first when suitable, why pregnancy must be flagged, and why low-dose lung CT (~1.5 mSv) is used to screen high-risk groups. These are clinical judgements for doctor and patient; this chapter simply supplies a ruler.

Exam doses are typical figures of the kind given in the two tables above, rounded; background and flight rates vary widely by location, and the nominal risk factor applies to population averages, not individuals. {.take}

## Where the Frontier Stands (December 2026) {#ch10}

::: strings
toc: Where the Frontier Stands
:::

Each item below notes its date and source and falls into one of three tiers: established clinical facts, built or demonstrated systems, and claims or plans. As throughout, dates and figures come from the model's own knowledge and should be checked against primary announcements.

### Established {#h.est .sub3}

- **Photon-counting CT enters the clinic.** Conventional CT detectors convert X-rays to visible light first and sum total energy; photon-counting detectors count individual photons and sort them into energy bins. In September 2021, the US FDA cleared the first photon-counting CT scanner (Siemens Healthineers NAEOTOM Alpha). Energy binning captures multi-energy attenuation in one scan, separating iodine, calcium and soft tissue cleanly. {#e1}
- **Total-body PET.** A standard PET ring spans only 20–30 cm axially, scanning the body in bed steps. Developed by UC Davis and United Imaging, uEXPLORER stretches nearly two metres long to cover the whole body at once; it produced its first human images in 2018 and received FDA clearance in 2019. {#e2}
- **Gadolinium retention.** From 2014 onward, studies in Japan and elsewhere reported persistent T1 brightening in parts of the brain after repeated gadolinium contrast scans, pointing to trace retention; in 2017 the FDA required class warnings on labels. No clinical harm has been established, though linear gadolinium agents have largely given way to macrocyclic ones. {#e3}
- **7 tesla MRI in the clinic.** In 2017, the FDA cleared the first 7 T whole-body MRI system for clinical use (Siemens MAGNETOM Terra), mainly for brain and joint imaging. {#e4}

### Built or Demonstrated {#h.demo .sub3}

- **Portable low-field MRI.** Hyperfine's Swoop operates at just 0.064 T, rolls to the bedside and plugs into a standard wall outlet; cleared by the FDA in 2020, it has been studied for bedside brain scans in intensive care. By Chapter 5's model its Larmor frequency is only {=ch5.f064} MHz, yielding a far weaker signal and coarser images that rely on longer averaging and reconstruction algorithms. {#d1}
- **11.7 tesla whole-body MRI.** The CEA NeuroSpin centre's Iseult scanner in France released its first human brain images in 2024, then the highest-field whole-body human MRI system. {#d2}
- **Deep-learning reconstruction.** In 2018, NYU and Facebook AI Research released the fastMRI dataset to train neural networks to reconstruct images from undersampled k-space; multiple vendors now hold clearances for deep-learning reconstruction in CT and MRI, aiming for lower doses or shorter scans. {#d3}

### Claims and Plans {#h.claim .sub3}

- **AI reading tools.** Roughly three-quarters of the FDA's public list of AI/ML-enabled medical devices (around 2024) sit in radiology. Vendors claim faster detection of lung nodules, brain bleeds and fractures; most are cleared as decision aids, and independent studies report mixed real-world gains in accuracy. {#c1}
- **Dose cuts from photon-counting CT.** Vendors report large dose reductions and sharper resolution in selected exams; how much dose drops in routine practice depends on body part, benchmark and clinical question, and independent evidence is still accumulating. {#c2}
- **Low-dose total-body PET.** Developers report sensitivity tens of times higher than conventional PET, potentially cutting injected activity to a fraction or scanning in under a minute; actual reductions depend on tracer and clinical task. {#c3}

## Wrapping Up: Which Scan, and Words on a Report {#ch11}

::: strings
toc: Wrapping Up
:::

Each machine sees some things clearly and misses others. Putting them side by side explains why a doctor orders one scan before another; this chapter does not make medical decisions, but simply turns the physics above into a comparison table.

::: html cmp
t.h0: Modality
t.h1: What it measures
t.h2: Detail & speed
t.h3: Ionising radiation
t.h4: Blind spots
t.xr: X-ray
t.xr1: Total X-ray blocked along the path (Ch. 1)
t.xr2: Sharp; under a second
t.xr3: Yes, very low (chest ~0.02 mSv)
t.xr4: Front-to-back overlap; poor soft-tissue contrast
t.ct: CT
t.ct1: X-ray attenuation in every voxel (Ch. 2)
t.ct2: Sub-millimetre; a few seconds per region
t.ct3: Yes, a few to ~10+ mSv
t.ct4: Subtler soft-tissue contrast than MRI
t.us: Ultrasound
t.us1: Echoes from impedance steps; blood Doppler shift (Ch. 3–4)
t.us2: Fine shallow, coarser deep; real-time
t.us3: None
t.us4: Behind bone or gas; operator-dependent
t.mr: MRI
t.mr1: Hydrogen density, T1 and T2 (Ch. 5–7)
t.mr2: Millimetre; 20–30 minutes per exam
t.mr3: None
t.mr4: Cortical bone and lung; motion; certain implants
t.pet: PET
t.pet1: Where a radioactive tracer gathers (Ch. 8)
t.pet2: A few millimetres; 20–30 min plus wait
t.pet3: Yes, several mSv plus CT part
t.pet4: Anatomic detail; paired with CT or MRI
:::

Common phrases on an imaging report are just the physics above in clinical shorthand:

{.qs}
- **CT "hyperdense" / "hypodense"** means a higher or lower CT number than surrounding tissue (Chapter 2): blood and calcium are hyperdense, fat and fluid hypodense. "With contrast" means rescanned after iodine injection, brightening well-perfused tissue. {#q1}
- **Ultrasound "hyperechoic" / "hypoechoic" / "anechoic"** describes how strongly a region reflects sound (Chapter 3): stones and calcifications are hyperechoic and often cast an "acoustic shadow" behind them; simple fluid is anechoic, making cysts sharp black holes. {#q2}
- **MRI "T1 hyperintense" / "T2 hyperintense"** tells which weighting makes the spot bright (Chapters 5 and 7): T2 brightness usually means extra water, whereas T1 brightness often points to fat, certain stages of bleeding or gadolinium uptake. {#q3}
- **PET "SUV"** (standardised uptake value) divides local tracer concentration by the average concentration if the dose were spread evenly by body weight: 1 is body average, and higher means heavier FDG uptake (Chapter 8). It varies with blood sugar, wait time and scanner, so numbers cannot be compared directly across hospitals. {#q4}

In one sentence: X-rays and CT measure how much radiation is blocked, ultrasound listens to the timing and pitch of echoes, MRI listens to radio waves from spinning hydrogen, and PET counts pairs of annihilation photons—each is a physics problem whose answer helps a doctor answer yours. Which test to order belongs to your doctor, not this essay. {#sum .sum}

::: footer
**Sources (listed from memory under an output-first workflow, not re-verified line by line).** J. T. Bushberg, J. A. Seibert, E. M. Leidholdt, J. M. Boone, *The Essential Physics of Medical Imaging* (3rd ed., 2012): overview of X-ray attenuation, CT, ultrasound, MRI, PET and dose. A. C. Kak, M. Slaney, *Principles of Computerized Tomographic Imaging* (IEEE Press, 1988): Radon transform, filtered back-projection and the Ram–Lak kernel. L. A. Shepp, B. F. Logan, "The Fourier reconstruction of a head section" (*IEEE Trans. Nucl. Sci.*, 1974): phantom head. NIST X-Ray Mass Attenuation Coefficients (J. H. Hubbell, S. M. Seltzer). R. W. Brown et al., *Magnetic Resonance Imaging: Physical Principles and Sequence Design* (2nd ed., 2014): Larmor frequency, relaxation and k-space. ICRP Publication 103 (2007): effective dose and nominal risk coefficient; ICRP Publication 128: radiopharmaceutical dose coefficients. UNSCEAR 2008 Report: natural background. **Sources for the doses (opened and checked on 24 December 2026)**: UK Health Security Agency, "Patient dose information" and "Ionising radiation: dose comparisons" (gov.uk, both updated 28 September 2026); RadiologyInfo, radiation dose tables (15 April 2025); US CDC on air travel (15 July 2026); Canadian Nuclear Safety Commission, "Natural background radiation" (2020, citing UNSCEAR 2008); EJNMMI Physics 2023 on the FDG dose coefficient (PMC9908780). The original text for the 5% per sievert coefficient was not opened. History: Röntgen (1895), Radon (1917), Cormack (1963–64), Hounsfield (1971–73), Donald et al. (*The Lancet*, 1958), Bloch & Purcell (1946), Damadian (*Science*, 1971), Lauterbur (*Nature*, 1973). Frontier items reflect FDA clearances and institutional press releases. Itemised notes and uncertainties are recorded in BRIEF.md in this directory.

**Models.** Ch. 1: monoenergetic X-rays through uniform slabs, I = I₀e^(−Σμd), log–log interpolation across eight NIST-style points (20–150 keV), densities 1.05 (soft), 1.92 (bone), 0.26 g/cm³ (lung). Ch. 2: modified Shepp–Logan phantom, exact ellipse line integrals, parallel rays, 96×96 grid, spatial-domain Ram–Lak convolution, linear-interpolation back-projection; plain back-projection error scaled by least squares before RMS. Ch. 3: flat perpendicular interfaces, reflectance ((Z₂−Z₁)/(Z₂+Z₁))², linear attenuation in dB/(cm·MHz), 1540 m/s depth mapping. Ch. 4: Δf = 2f₀v cosθ/c, PRF limited by deepest echo. Ch. 5: spin-echo signal PD(1−e^(−TR/T1))e^(−TE/T2) with typical 1.5 T T1/T2 values. Ch. 6: 128-point 1D object, DFT and inverse DFT. Ch. 7: scan time = TR × lines ÷ echo-train length. Ch. 8: exponential decay with F-18 half-life 109.8 min, time-of-flight Δx = cΔt/2. Ch. 9: additive doses, background and flying by rate × time. All parameters are typical illustrative values. Written by Claude (Anthropic).
:::
