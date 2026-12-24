---
lang: en
---

::: strings
doc.title: Agreeing on a Secret in Plain Sight · From Number Theory to Post-Quantum Cryptography
doc.desc: How can two strangers agree on a secret over a line that everyone can listen to? One-way functions, Diffie–Hellman, RSA, elliptic curves, certificate chains, the quantum threat and lattice cryptography: each step runs real arithmetic on this page.
nav.back: ← Knowledge Index
nav.lang: Language
:::

::: prose hero
Computing & AI · Systems & Security · A long essay from first principles to the frontier {#hero.kicker .kicker tag=div i18n=text}
:::

# Agreeing on a Secret in Plain Sight {#hero.title}

::: prose hero-2
From clock arithmetic to post-quantum cryptography:<br>one-way functions, signatures, certificates, quantum computers, and lattices {#hero.sub .sub}

When you open an https page, your browser and a server it has never met agree, over a line anyone can listen to, on a number only the two of them know, and then use it to encrypt everything that follows. This essay asks just one question: **how can two strangers agree on a secret while everyone is listening?** The answer is a ladder that climbs from number theory to post-quantum cryptography. Each rung has a model you can work with: one-way functions, Diffie–Hellman, RSA, elliptic curves, signatures and certificates, bits of security, the quantum threat, and lattices with learning with errors. Chapter 10 covers where the field stands in November 2026. {#hero.lead .lead}

This page was written by an AI (Claude). Each chapter really does the arithmetic in your browser (with JavaScript big integers), but the numbers are small. Each chapter ends by saying how much larger the real parameters are. The frontier facts in chapter 10 are dated and sourced, and they will go out of date. {#hero.note .note}

**Safety notice:** The cryptographic operations on this page are really computed, but the parameters are so small that they can be broken in seconds. There is no padding, the random numbers are predictable, and there is no protection against timing attacks. It is for understanding the principles only and must never be used to protect anything. {#hero.warn .note .warn}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: The key cannot be sent safely
ch2.title: A one-way door: easy forward, hard backward
ch3.title: Diffie–Hellman: agreeing on keys over a public line
ch4.title: RSA: a public lock
ch5.title: Elliptic curves: shorter keys, the same difficulty
ch6.title: Signatures and certificates: who are you really talking to?
ch7.title: How secure is “secure”, really?
ch8.title: What a quantum computer would change
ch9.title: Lattices: hiding a secret in noise
ch10.title: Where the frontier is (as of November 2026)
ch11.title: Four questions to ask when reading crypto news
:::

::: prose ch1
The mathematics of encryption has been around for a long time. The hard part is that the two people must first share the same key, and the key cannot travel over the line that is being listened to. {#ch1.law .law}

You want to send a locked box to a friend. The lock is strong, but how do you give him the key? If the key goes by courier too, anyone who can look into the box can also look at the key. From the substitution ciphers of antiquity to AES today, most ciphers are “symmetric”: the same key encrypts and decrypts. Symmetric ciphers like AES are very strong today. The problem is not with them. {#ch1.p1}

The problem is distributing the key. The old way was to meet in advance, or to send a courier with a codebook. With many people, this gets out of control: every pair of people needs a key that belongs only to them. {#ch1.p2}
:::

::: strings
dg.channel.cap: The position of symmetric ciphers: ciphertext can travel the public line, but the key cannot. What public-key cryptography must solve is the segment shown by the gold dashed line. Schematic.
:::

::: prose ch1-2
### One key for every two people {#ch1.model.title}

Drag the number of people to see how many lines must be drawn between pairs (each line is a key that has to be sent securely in advance). Then switch to “Public keys” to see the other arrangement. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: As the number of people grows, the lines of keys needed between each pair
ch1.leg.pair: a shared key that must be sent in advance
ch1.leg.person: a person
ch1.ctl.n: People
ch1.ctl.mode: How the keys are arranged
ch1.mode.sym: A shared key for each pair
ch1.mode.pub: Public keys
ch1.read.pairs: Keys needed for pairwise sharing
ch1.read.pub: Key pairs needed for the public-key arrangement
ch1.read.join: New shared keys to send when one more person joins
ch1.read.big: Keys needed for pairwise sharing among 100,000 people
:::

::: prose ch1-3
This is an exact count: n people pairing off with each other gives the binomial coefficient n(n−1)/2. A city of 100,000 people needs 4,999,950,000 keys. In 1976, Whitfield Diffie and Martin Hellman published <cite>New Directions in Cryptography</cite>, which asked a question that sounded impossible at the time: can two people work out a shared key together over a completely public line? The rest of this essay covers how that idea was made to work, what holds it up, and what can break it. {#ch1.p3}

First, the goal: every bit on the line can be seen by others, and we are also not sure whether the other side is an impostor (chapter 3 explains why this matters). We want to produce a number that only two people know, and use it as the key for a symmetric cipher. Public-key cryptography only handles “setting up keys” and “signing”; the bulk of the data is still encrypted by much faster symmetric ciphers. {#ch1.p4}

The model only counts keys. It ignores the trouble of storing, replacing and revoking them. In real life those are just as hard, and the certificates in chapter 6 are there to handle them. {#ch1.limit .take}
:::

::: strings
ch1.unit.people: {v} people
ch1.say.sym: {n} people talking pairwise need <em>{pairs}</em> different keys sent in advance; each new person adds {join} more. Each one has to be sent by a route that cannot be listened to.
ch1.say.pub: Switch to public keys: each person generates one key pair and posts the half that can be public on a bulletin board. {n} people have {n} pairs in total, and a newcomer only has to post their own half. The remaining question is: using only public things, how do you make a secret that only two people know? That is what the next chapters are about.
:::

::: prose ch2
Everything public-key cryptography has to work with is one kind of operation: very fast to do forward, extremely slow to undo. {#ch2.law .law}

Mixing two paints is easy; recovering the original two from the mixed colour is nearly impossible. The most common door of this kind in mathematics is called “modular exponentiation”: take a prime p and a number g, and compute the remainder when g raised to the power x is divided by p. {#ch2.p1}

y = g<sup>x</sup> mod p {#ch2.eq1 .eq}

mod p is clock arithmetic: only the remainder after dividing by p is kept. Every later chapter uses this arithmetic, so this section covers it in full. Readers who already know modular arithmetic can skip straight to “Forward: why exponentiation is fast” below. {#ch2.p2}
:::

### Start with clock arithmetic: modular arithmetic and finite fields {#ch2.mod.title}

::: prose ch2-2
On a clock face, 5 hours after 9 o'clock is 2 o'clock, not 14: past 12 it wraps around. Replace 12 with any positive integer n and you have **arithmetic modulo n**: after each step, only the remainder on division by n is kept, written mod n. Two numbers with the same remainder on division by n are said to be “congruent modulo n”, written a ≡ b (mod n). For example, 9 + 5 = 14 ≡ 2 (mod 12). {#ch2.mod.p1}

In addition, subtraction and multiplication you can take the remainder at every step, and the result is the same as taking it once at the end, so no matter how many times you multiply, the numbers never exceed n. That is why exponentiating numbers hundreds of digits long is feasible. Division is the hard part, since there are no fractions in the world of remainders. The workaround is to replace “dividing by a” with “multiplying by the **inverse** of a”: if there is a number a<sup>−1</sup> such that a × a<sup>−1</sup> ≡ 1 (mod n), multiplying by it is the same as dividing by a. The catch is that such a number does not always exist. {#ch2.mod.p2}
:::

::: strings
dg.clock.cap: A mod-7 clock face: only the numbers 0 to 6, and past 6 it wraps back around. The gold arrows trace the second row of the model below with n = 7 and a = 3.
:::

::: prose ch2-3
### Multiplication mod n: which numbers have inverses, and whose powers cover everything {#ch2.mod.model.title}

Drag n and a. The first row is a times 0, 1, 2, … reduced mod n: a gold cell equals 1, and the multiplier written above it is a's inverse; a red cell is 0, meaning a times a nonzero number gave 0. The second row is the powers of a. Start with n = 7, then drag n to a composite number such as 12. {#ch2.mod.model.how .how}
:::

::: strings
ch2.mod.ctl.n: Modulus n
ch2.mod.ctl.a: Multiplier a
:::

::: prose ch2-4
a times each number, reduced mod n: {#ch2.mod.row.mul .mlab i18n=text}
:::

::: prose ch2-5
The powers of a, reduced mod n: {#ch2.mod.row.pow .mlab i18n=text}
:::

::: strings
ch2.mod.read.gcd: Greatest common divisor of a and n
ch2.mod.read.inv: Inverse of a
ch2.mod.read.ord: Number of multiplications for the powers of a to return to 1 (the order)
ch2.mod.read.phi: φ(n): how many numbers from 1 to n−1 have inverses
:::

::: prose ch2-6
The patterns in the readings are standard results of number theory. **a has an inverse mod n if and only if the greatest common divisor of a and n is 1**; inverses are found quickly with the extended Euclidean algorithm. So when the modulus is a prime p, every number from 1 to p−1 has an inverse, and addition, subtraction, multiplication and division all work. Such a system is called a **finite field**, written F<sub>p</sub> (or GF(p)). It has only p elements, yet it can solve equations just as the rationals or the reals can. Chapter 5 moves elliptic curves onto F<sub>p</sub>, and chapter 9 solves linear systems of equations modulo q, both relying on this. When the modulus is composite (such as n = p·q in the RSA of chapter 4), only the φ(n) numbers coprime to n have inverses. Finite fields whose size is a power of a prime also exist (AES uses the one with 2<sup>8</sup> elements internally), but they are built differently and this page does not need them. {#ch2.mod.p3}

The second pattern concerns powers. **Fermat's little theorem**: if p is prime and a is not a multiple of p, then a<sup>p−1</sup> ≡ 1 (mod p). **Euler's theorem** generalises this to any modulus: if a and n are coprime, a<sup>φ(n)</sup> ≡ 1 (mod n). So the powers of a eventually return to 1 and then repeat exactly. The number of steps for the first return to 1 is called the **order** of a, and it always divides p−1 (or φ(n) for a composite modulus). Hence exponents can be reduced mod the order: a<sup>x</sup> depends only on the remainder of x divided by the order. An a whose order is exactly p−1 is called a generator, and every prime has at least one. {#ch2.mod.p4}

Each later chapter uses these facts. Diffie–Hellman does exponentiation on the cycle of numbers formed by the powers of some g (chapter 3); RSA can decrypt because of Euler's theorem (chapter 4); the “period” that Shor's algorithm looks for is the order here (chapter 8). In the prime p = 2039 used on this page, the order of g = 4 is 1019, which is itself prime. {#ch2.mod.p5}

The n in the model goes up to 17 so that the whole table fits on one screen. Real systems use p with hundreds to thousands of digits, where a table cannot be listed, but none of these rules changes. The “clock arithmetic” step in the site's <a href="../rsa-encryption/">“RSA Public-Key Encryption · Easy to Multiply, Hard to Split”</a> uses another set of examples to explain taking remainders. {#ch2.mod.limit .take}
:::

### Forward: why exponentiation is fast {#ch2.fwd.title}

::: prose ch2-7
Back to y = g<sup>x</sup> mod p. Forward direction: given g, x and p, find y. Reverse direction: given g, y and p, find x; this is called the **discrete logarithm**. First, why is the forward direction fast? {#ch2.p2b}
:::

::: prose ch2-8
### Square-and-multiply: computing 4ˣ mod 2039 {#ch2.modelA.title}

Drag the exponent x. Write x in binary and read from the highest bit down: each bit squares the value once, and each 1 bit also multiplies it by 4 once. Gold cells are the multiplications. {#ch2.modelA.how .how}
:::

::: strings
ch2.ctl.x: Exponent x
ch2.read.sq: Number of squarings
ch2.read.mul: Number of multiplications by 4
ch2.read.val: Result 4ˣ mod 2039
ch2.read.naive: Multiplications needed one step at a time
:::

::: prose ch2-9
This is square-and-multiply. The number of multiplications depends only on the **number of bits** in x: if x has k bits, there are at most 2(k−1) multiplications. A 2048-bit exponent needs at most 4,094 multiplications, which a computer today does in an instant. {#ch2.p3}

And the reverse direction? Given y = 4<sup>x</sup> mod p, find x. The most direct way is to try them one by one: 4, 4², 4³, … until you hit y. A cleverer way is called **baby-step giant-step** (Shanks 1971): first record the first m powers of 4 (the baby steps), then jump back in strides of m (the giant steps). With m close to √q, the two sides meet within at most 2√q steps. Here q is the number of distinct remainders that the powers of 4 can reach. The primes p on this page all satisfy p = 2q + 1 with q also prime (called “safe primes”), which blocks one class of shortcuts that exploit small factors of q (Pohlig–Hellman). Below, three algorithms race each other on the same problem. {#ch2.p4}
:::

::: prose ch2-10
### Race: forward, and two ways of working backward {#ch2.modelB.title}

Drag the bit length of the prime. Each time you change it, the page builds a safe prime and a secret x on the spot and really computes. The cyan line is the number of multiplications for the forward computation, the gold line is the upper bound for baby-step giant-step, and the red line is the average number of steps for trying one by one. The vertical axis is log₂ of the step count, so every 10 units up is roughly a thousandfold increase. White dots are measured values, and the red bar shows how far “trying one by one” has got at this moment. {#ch2.modelB.how .how}
:::

::: strings
ch2.modelB.aria: Step counts of the three algorithms against the bit length of the prime, on a logarithmic vertical axis
ch2.leg.fwd: Forward (square-and-multiply)
ch2.leg.bsgs: Baby-step giant-step (upper bound 2√q)
ch2.leg.brute: Trying one by one (average q/2)
ch2.leg.measured: Measured
ch2.ctl.bits: Bit length of the prime
ch2.btn.new: Pick a new secret x
ch2.read.fwd: Forward: multiplications
ch2.read.bsgs: Baby-step giant-step: steps
ch2.read.brute: Trying one by one: steps
ch2.read.eta: Trying one by one: at the current speed, at most another
:::

::: prose ch2-11
Each extra bit doubles the average number of steps for trying one by one, multiplies baby-step giant-step by √2, and adds only one or two multiplications to forward computation. The gap keeps widening. At 2048 bits, which is common today, trying one by one needs on average 2<sup>2046</sup> steps, baby-step giant-step needs at most about 2<sup>1024.5</sup> steps, and forward computation takes no more than 4,094 multiplications. {#ch2.p5}

But that is not the whole story. For discrete logarithms modulo p there are methods far faster than baby-step giant-step: the **number field sieve**, which exploits the fact that integers factor into small primes. Chapter 7 gives its cost. It is the reason finite-field cryptography needs p of 2048 bits or more, rather than a few hundred bits. It must also be said that nobody has proved discrete logarithms are “definitely” hard. We only know that the best algorithms people have found over the decades are still this slow. {#ch2.p6}

The primes here go up to 40 bits. Real finite-field Diffie–Hellman groups start at 2048 bits (the standard groups used by TLS are in RFC 7919). “Trying one by one” only runs while this section is on screen, and its speed depends on your device. {#ch2.limit .take}
:::

::: strings
ch2.mod.unit.none: none
ch2.mod.say.gen: n = {n} is prime. The {n} remainders in the first row are all different, so {a} has the inverse <em>{inv}</em> ({a} × {inv} = {prod} ≡ 1). The powers of {a} return to 1 only at step {ord}, having visited every number from 1 to {top}: such an a is called a <strong>generator</strong> (also a primitive root).
ch2.mod.say.prime: n = {n} is prime, and {a} has the inverse <em>{inv}</em> ({a} × {inv} = {prod} ≡ 1). The powers of {a} return to 1 at step {ord}, having visited only {ord} numbers. {ord} divides {top}, so {a}<sup>{top}</sup> is also 1: this is Fermat's little theorem.
ch2.mod.say.unit: n = {n} is not prime, but {a} shares no common factor with it, so it still has the inverse <em>{inv}</em> ({a} × {inv} = {prod} ≡ 1). The powers of {a} return to 1 at step {ord}; {ord} divides φ({n}) = {phi}: this is Euler's theorem.
ch2.mod.say.zero: {a} and {n} share the common factor {g}: no 1 appears in the first row, so {a} <em>has no inverse</em>, and you cannot “divide by {a}”. Conversely, {a} × {z} = {zprod} ≡ 0: two numbers that are not 0 multiply to give 0. The powers of {a} never return to 1 either. When the modulus is composite such numbers always exist; when the modulus is prime, none do.
ch2.mod.say.oneprime: a = 1: multiplying by 1 changes nothing, so its inverse is itself. n = {n} is prime; try other values of a, and every number from 1 to {top} has an inverse.
ch2.mod.say.onecomp: a = 1: multiplying by 1 changes nothing, so its inverse is itself. n = {n} is not prime; try other values of a. Those that share a common factor with {n} have no inverse, and only {phi} of the numbers from 1 to {top} have inverses.
ch2.bits: x = {x} = binary <b>{b}</b>
ch2.op.start: Start: 4
ch2.op.sq: Reading {bit}: square
ch2.op.mul: Reading 1: multiply by 4
ch2.say.one: When x = 1 there is nothing to compute; the result is just 4.
ch2.say.trace: The binary form of {x} has {L} bits, so you need {sq} squarings and {mul} multiplications, <em>{tot} multiplications in total</em>, to get {v}. Multiplying 4 by itself one step at a time, for x = {x}, would take {naive} multiplications. Each step reduces mod {p} first, so the numbers never grow.
ch2.cv.x: Bit length of the prime →
ch2.cv.y: Steps (log₂)
ch2.unit.bits: {v} bits
ch2.unit.sofar: {v} tried…
ch2.unit.found: x found
ch2.unit.sec: about {v} seconds
ch2.unit.min: about {v} minutes
ch2.unit.hr: about {v} hours
ch2.unit.day: about {v} days
ch2.say.running: A {bits}-bit prime p = {p}. Forward computation used only <em>{fwd} multiplications</em>; baby-step giant-step used {bsgs} steps ({ms} ms), {ratioB} times the forward count; trying one by one is still running, {brute} tried so far (about {rate} million per second).
ch2.say.done: {bits} bits: forward computation <em>{fwd} multiplications</em>; baby-step giant-step {bsgs} steps; trying one by one needed {brute} steps to hit x, {ratio} times the forward count. Each extra 4 bits makes trying one by one take about 16 times as many steps on average, baby-step giant-step 4 times as many, and forward computation barely changes.
ch2.say.reduce: {bits} bits: forward computation {fwd} multiplications; baby-step giant-step {bsgs} steps. Trying one by one first runs a short stretch (with reduced motion, there is no animation): {brute} tried so far, about {rate} million per second, next to the most time it would still need at this speed.
:::

::: prose ch3
Each person keeps one number hidden and only exchanges the result of a forward computation, and both end up with the same secret. An eavesdropper who wants it has to work backward. {#ch3.law .law}

Back to paints. The two first agree in public on a base colour. Each adds one private colour to the base and sends the mixed pot openly to the other. Each then adds their own private colour to the pot they received. In the end both hold the same colour (the base plus both private colours). Anyone along the way has seen only the base and two pots, each with one colour added, and would have to unmix them to get the secret. In numbers: {#ch3.p1}

Alice: A = g<sup>a</sup> mod p&emsp;&emsp;Bob: B = g<sup>b</sup> mod p<br>Alice computes B<sup>a</sup> mod p, Bob computes A<sup>b</sup> mod p; both get g<sup>ab</sup> mod p {#ch3.eq1 .eq}

Why are they equal? Because (g<sup>b</sup>)<sup>a</sup> = g<sup>ab</sup> = (g<sup>a</sup>)<sup>b</sup>, and reducing mod p does not affect this equation. Eve, the eavesdropper, sees p, g, A and B, but not a or b. To get g<sup>ab</sup>, the best known method is to work backward from A to a, which is the hard problem from chapter 2. {#ch3.p2}
:::

::: strings
dg.dh.cap: One Diffie–Hellman exchange; the numbers are the defaults of the model below. Numbers on the arrows can be seen by everyone; the gold ones stay with each party.
:::

::: prose ch3-2
### Making a key on p = 2039 {#ch3.model.title}

Drag the secret numbers of Alice and Bob. The middle column shows what everyone can see. Click “Let Eve work backward” to see how many steps her baby-step giant-step takes; then tick “Mallory in the middle” to see how a different attack plays out. {#ch3.model.how .how}
:::

::: strings
ch3.ctl.a: Alice's secret a
ch3.ctl.b: Bob's secret b
ch3.ctl.mal: Mallory in the middle
ch3.btn.eve: Let Eve work backward
ch3.read.ka: Alice's key
ch3.read.kb: Bob's key
ch3.read.eve: Key computed by Eve
ch3.read.evesteps: Steps Eve used
:::

::: prose ch3-3
What you see with “Mallory in the middle” ticked is a **man-in-the-middle attack**. It needs no hard problem to be solved, only a position in the middle. Diffie–Hellman solves “agreeing on keys over a public line”; it does not solve “who am I agreeing with?” So real protocols always add one more step, **authentication**: Bob must be able to prove that the B he sent really came from him. The tool for proof is the digital signature. The RSA of the next chapter and the elliptic curves of chapter 5 can both make one, and chapter 6 then connects signatures and certificates. {#ch3.p3}
:::

::: strings
dg.mitm.cap: Man-in-the-middle attack: Mallory intercepts A and B and replaces them with her own M₁ and M₂. The numbers are the values shown in the model above with “Mallory in the middle” ticked.
:::

::: prose ch3-4
Each time you open an https page, the browser and the server do this step, using the elliptic-curve version (ECDHE, chapter 5) with much larger numbers. Most browsers today also do a post-quantum key exchange at the same time (chapters 9 and 10). Another essay on this site, “How a Web Page Reaches Your Phone”, looks at where this step sits in the whole loading process, from the network's point of view. {#ch3.p4}

The p = 2039 on this page has only 11 bits. Real finite-field Diffie–Hellman uses p of 2048 bits or more: Eve's baby-step giant-step would need about 2<sup>1024</sup> steps, and the faster number field sieve about 2<sup>117</sup> operations (chapter 7). {#ch3.p5}

In the model, Mallory's two secret numbers are fixed. In a real attack she must also be able to intercept and rewrite data on the line. On an untrusted public network, or through a router she controls, that is possible, so authentication is not optional. {#ch3.limit .take}
:::

::: strings
ch3.who.alice: Alice
ch3.who.wire: Public line (anyone can see)
ch3.who.bob: Bob
ch3.who.mal: Mallory (man in the middle)
ch3.row.secret: Private number
ch3.row.sends: Sends
ch3.row.gets: Receives
ch3.row.key: Key computed
ch3.row.fromA: Sent by Alice
ch3.row.fromB: Sent by Bob
ch3.row.malsecrets: Her own two secrets
ch3.row.malA: Her key with Alice
ch3.row.malB: Her key with Bob
ch3.say.ok: Alice sends {A}, Bob sends {B}, and each computes <em>{s}</em>. The value {s} never appears on the line, and neither do a and b.
ch3.say.eve: Eve spent {steps} steps of baby-step giant-step working backward from A = {A} to a = {ea}, and so computed the same key <em>{s}</em>. Here q is only {q}, so a few dozen steps are enough; the race in chapter 2 shows how much harder it gets as the number of bits grows.
ch3.say.mal: Mallory intercepts A and B and sends her own numbers instead. Alice's key comes out as <em>{ka}</em> and Bob's as <em>{kb}</em>: they differ, but Mallory has both. She decrypts Alice's message, reads it, then encrypts it with the other key and forwards it to Bob. Neither of them can see anything wrong, because every number looks like an ordinary number between 1 and 2038.
ch3.say.maleve: With Mallory in the middle, Eve can still work backward from A and B to get {s}, but that key is no longer used by anyone: Alice uses {ka}, Bob uses {kb}, and both are in Mallory's hands.
:::

::: prose ch4
Multiplying two large primes is easy, while splitting the product back apart is hard. RSA uses this asymmetry to build a lock that anyone can close and only one person can open. {#ch4.law .law}

DH lets two people work out a key on the spot. RSA (proposed by Rivest, Shamir and Adleman in 1977 and published in 1978) takes another route: Bob publishes a “lock” (n, e) that anyone can use to lock up a number, and only Bob, who holds the private key d, can open it. It relies on Euler's theorem: if m and n are coprime, m<sup>φ(n)</sup> ≡ 1 (mod n). The site's <a href="../rsa-encryption/">“RSA Public-Key Encryption · Easy to Multiply, Hard to Split”</a> walks step by step through Euler's theorem and how keys are made. Here we give only the formulas, then three things that page does not cover: signatures, what splitting n means, and why “textbook RSA” cannot be used as it is. {#ch4.p1}

n = p·q, φ(n) = (p−1)(q−1), choose e coprime to φ(n), d = e<sup>−1</sup> mod φ(n)<br>Encrypt c = m<sup>e</sup> mod n&emsp;&emsp;Decrypt m = c<sup>d</sup> mod n<br>Sign s = m<sup>d</sup> mod n&emsp;&emsp;Check whether s<sup>e</sup> mod n equals m {#ch4.eq1 .eq}

A signature is encryption run in reverse: only Bob can compute s with d, but anyone can check it with the public e. This is the step missing in chapter 3. Bob signs B with his private key, so Mallory cannot quietly swap B for her own. {#ch4.p2}
:::

::: strings
dg.rsa.cap: The two halves of an RSA key and their two uses; the numbers are the default key of the model below. Knowing p and q gives d, so p and q must also be kept hidden.
:::

::: prose ch4-2
### A small RSA lock {#ch4.modelA.title}

Choose two primes p and q (they must differ), then choose a message m to send. The readout shows the public key, private key, ciphertext, decryption result and signature. Then press “Tamper with the ciphertext” to see what Eve can do without decrypting, or “Eve factors n” to see what splitting n means. {#ch4.modelA.how .how}
:::

::: strings
ch4.ctl.p: Prime p
ch4.ctl.q: Prime q
ch4.ctl.m: Message m
ch4.btn.tamper: Tamper with the ciphertext (multiply by 2ᵉ)
ch4.btn.factor: Eve factors n
ch4.read.pub: Public key (n, e)
ch4.read.priv: Private key
ch4.read.c: Ciphertext on the line
ch4.read.dec: Bob decrypts to
ch4.read.sig: Bob's signature on m
ch4.read.atk: Eve splits n
:::

::: prose ch4-3
Why does tampering work? Because (2m)<sup>e</sup> = 2<sup>e</sup>·m<sup>e</sup>: textbook RSA is multiplicatively homomorphic, so multiplying the ciphertext by a number also multiplies the plaintext. There is another flaw: the same m always encrypts to the same c, so Eve can encrypt each of the few values of m she guesses and compare them with the c on the line. {#ch4.p3}

So real RSA never encrypts m directly. It first “pads” m with random bytes in a fixed format (OAEP, see RFC 8017), and signatures are hashed and then padded too (PSS). The example below is more direct: when e is small and the message is short, no factoring is needed at all. {#ch4.p4}
:::

::: prose ch4-4
### With e = 3, taking a cube root is enough {#ch4.modelB.title}

The n here has 512 bits and is generated on the page. Choose a short message and see whether its cube exceeds n; then tick “Add random padding”. {#ch4.modelB.how .how}
:::

::: strings
ch4.ctl.msg: Message
ch4.ctl.pad: Add random padding
ch4.read.n: Modulus n
ch4.read.m: Integer being encrypted
ch4.read.cc: Ciphertext c = m³ mod n
ch4.read.out: Eve's cube root reads
:::

::: prose ch4-5
All of these point to the same lesson: **the hard problem is only the foundation**. How it is used (padding, randomisation, the format of signatures) decides whether it can be used safely. Real RSA uses n of 2048 bits or more, which has 617 decimal digits; the default n on this page has only 5 digits. {#ch4.p5}

The RSA on this page has no padding at all, and the primes are small enough that trial division splits them at once; it is there only to make the formulas visible. Real systems must also guard against timing and other side-channel attacks, which is a separate field. {#ch4.limit .take}
:::

::: strings
ch4.unit.pub: n = {n}, e = {e}
ch4.unit.sigok: s = {s}, check passes
ch4.unit.sigbad: s = {s}, check fails
ch4.unit.factored: {p} × {q} (after {tries} trial divisions)
ch4.say.same: p and q must not be the same, so the page swapped in a neighbouring prime for you.
ch4.say.ok: n = {p} × {q} = {n}, φ(n) = {phi}, e = {e}, d = {d}. m = {m} encrypts to {c}, and Bob decrypts it with d back to <em>{dec}</em>.
ch4.say.tamper: Eve cannot read {c}, but she multiplies it by 2<sup>e</sup> and reduces mod n, and what she sends is {ct}. Bob decrypts as usual and gets <em>{dec}</em>, exactly twice the original. If m were a transfer amount, Eve has decrypted nothing and still doubled it.
ch4.say.tamperwrap: Eve sends the ciphertext multiplied by 2<sup>e</sup>; Bob decrypts it to <em>{dec}</em>, which is 2 × {m} minus n. The change is still chosen by Eve, but because it went past n, it wrapped around.
ch4.say.factor: Eve trial-divides n = {n} starting from 3, and splits it on try {tries}. Knowing p and q, she can compute φ(n) and d = {d} just as Bob does, so the private key is fully exposed. This n has only {digits} decimal digits.
ch4.say.both: Eve has already split n (after {tries} trial divisions) and has d = {d}, so tampering with the ciphertext is no longer necessary: she can read m = {m} directly, and can also sign as Bob.
ch4.unit.noroot: Not an exact integer cube; the attack fails
ch4.say.cube: “{msg}” as an integer has only {mbits} bits, and its cube only {cubebits} bits, far fewer than the {bits} bits of n. So the “mod n” does nothing: the ciphertext is m³ itself, and Eve reads <em>“{msg}”</em> by taking an integer cube root.
ch4.say.pad: With padding, the integer being encrypted has {pbits} bits, and its cube far exceeds n, so reducing mod n scrambles it. Eve's cube root is not an integer and the attack fails; Bob decrypts with d and removes the padding, and still reads “{msg}”.
:::

::: prose ch5
“Point addition” on an elliptic curve is likewise easy forward and hard backward, and no shortcut like the number field sieve is known for it, so the same security needs much shorter keys. {#ch5.law .law}

The hard problems of the first four chapters all live in “multiplication mod p”. Around 1985, Neal Koblitz and Victor Miller each independently proposed moving to a different place: points on an elliptic curve. The curve's equation is {#ch5.p1}

y² = x³ + a·x + b {#ch5.eq1 .eq}
:::

::: prose ch5-2
### Point addition over the reals: y² = x³ − 2x + 2 {#ch5.modelA.title}

Drag the x-coordinates of P and Q. The line through P and Q always meets the curve again at a third point (grey); reflecting it in the x-axis gives P + Q (gold). Make the two x-coordinates equal to see the tangent; then tick “Q on the lower branch” to see the line become vertical. {#ch5.modelA.how .how}
:::

::: strings
ch5.modelA.aria: An elliptic curve over the reals, the line through P and Q, and P + Q
ch5.leg.third: Third intersection of the line with the curve
ch5.ctl.xp: x-coordinate of P
ch5.ctl.xq: x-coordinate of Q
ch5.ctl.qneg: Q on the lower branch
ch5.read.slope: Slope of the line
:::

::: prose ch5-3
This rule forms a **group**: addition is associative, there is a zero (O), and every point has an opposite (its mirror image). So one can repeat additions the way one repeats multiplications: kP = P + P + … + P. Forward computation uses “double, then add”, the same algorithm as the “square-and-multiply” of chapter 2, with point addition in place of multiplication. {#ch5.p2}

There are infinitely many points over the reals, and rounding errors, so they cannot be used for encryption. Moving the same formulas onto remainders mod p (division replaced by multiplication by a modular inverse) turns the curve into a scatter of points. {#ch5.p3}
:::

::: strings
dg.ladder.cap: The full run of double-and-add to compute 23G (p = 97, the same as the defaults in the model below). Read from the lowest bit of k: in the middle column each row doubles the one before; on a 1, that row is added to the running sum in the last column.
:::

::: prose ch5-4
### A curve mod p: y² = x³ + 2x + 3 {#ch5.modelB.title}

Drag the prime p to see how many points the curve has. Drag k to see how repeatedly adding G to itself makes the landing points jump around the grid. Gold dots are kG. {#ch5.modelB.how .how}
:::

::: strings
ch5.modelB.aria: Points of an elliptic curve mod p, and the jump path of G, 2G, 3G, …
ch5.leg.pt: Points on the curve
ch5.leg.jump: Jumps of G, 2G, 3G, …
ch5.ctl.p: Prime p
ch5.ctl.k: k (in kG)
ch5.read.n: Number of points on the curve (including O)
ch5.read.hasse: Range allowed by Hasse's theorem
ch5.read.kg: kG
ch5.read.ops: Double-and-add / one-by-one addition
:::

::: prose ch5-5
Finding k from G and kG is called the **elliptic-curve discrete logarithm**. For well-chosen curves, the best general algorithm known is Pollard's rho method: like the baby-step giant-step of chapter 2, it needs about √n steps (n being the order of G), but it uses almost no memory. The key point: for multiplication mod p there are sub-exponential shortcuts such as the number field sieve, while on curves none is known so far. So a curve needs only about twice the bit length of the security level you want, whereas RSA needs far more. The NIST comparison table: {#ch5.p4}
:::

::: prose ch5-6
Source: NIST SP 800-57 Part 1 Rev. 5 (2020), Table 2. “Security strength” is the power of 2 for the number of operations needed to break it. Chapter 7 recomputes this table with formulas. {#ch5.tcap .tcap}

So a 256-bit curve (such as P-256 or Curve25519) and 3072-bit RSA sit in the same 128-bit security class. The keys are short, fast to compute and cheap to send. TLS 1.3 usually uses the elliptic-curve version of Diffie–Hellman (ECDHE) for key exchange, and the most common curve is X25519. {#ch5.p5}

The p on this page is at most 251, so the points can be counted at a glance. Real curves have p of around 256 bits (Curve25519 uses 2<sup>255</sup> − 19), with about 2<sup>255</sup> points. Curves must also be chosen with care: some special curves have shortcuts (for example, the kind that can be “paired” back into a finite field), and the standard curves avoid them. {#ch5.limit .take}
:::

::: strings
ch5.unit.inf: point at infinity O
ch5.say.add: The line through P and Q has slope {s}; flipping its third intersection with the curve gives P + Q = <em>{R}</em>.
ch5.say.double: When P and Q coincide, the tangent replaces the secant: the tangent slope is {s}, giving 2P = <em>{R}</em>. This is called “doubling a point”.
ch5.say.inf: P and Q are mirror images across the horizontal axis, so the line through them is vertical and never meets the curve again. Say it meets at the “point at infinity O”, so P + Q = O: O is the zero of this addition.
ch5.say.off: (This point is outside the range of the figure.)
ch5.unit.ops: {a} / {b} operations
ch5.say.cyclic: When p = {p}, the curve has {N} points (including O), and G = ({Gx}, {Gy}) visits all {ord} of them. k = {k}: double-and-add reaches kG = <em>({x}, {y})</em> in only {ops} point additions; Eve sees only G and kG, and adding from G one at a time would take {naive} additions to hit it.
ch5.say.sub: When p = {p}, the curve has {N} points (including O), within the range {lo}–{hi} given by Hasse's theorem; G = ({Gx}, {Gy}) reaches only {ord} of them (this is the order of G). k = {k}: double-and-add reaches kG = <em>({x}, {y})</em> in only {ops} point additions; Eve, adding from G one at a time, would need {naive} steps.
ch5.say.k1: When p = {p}, the curve has {N} points (including O), and G = ({Gx}, {Gy}). k = 1: 1G is G itself, so nothing needs computing. Drag k larger to see how the landing points jump.
ch5.say.ord: k = {k} is exactly the order of G: kG returns to the point at infinity O, and adding further wraps around again from G.
ch5.th.s: Security strength (bits)
ch5.th.rsa: RSA / finite-field DH (bits)
ch5.th.ecc: Elliptic curve (bits)
:::

::: prose ch6
A signature answers “did this person say this?”; a certificate hands the question “whose public key is this?” to someone you already trust to vouch for it. {#ch6.law .law}

The question left from chapter 3: is the B that Bob sends really Bob's? The answer is to have Bob sign B, together with the whole handshake, with his private key. A signature must cover data of any length, while RSA can only sign numbers smaller than n. So first a **hash function** compresses the data into a fixed-length “fingerprint”, and then the fingerprint is signed. (The site's <a href="../../algorithms/hashing/">“Hashing · Squeezing Any Input Into a Fixed Fingerprint”</a> covers fingerprints and collisions.) {#ch6.p1}

Sign s = H(m)<sup>d</sup> mod n&emsp;&emsp;Check: is s<sup>e</sup> mod n equal to H(m)? {#ch6.eq1 .eq}

A new question comes up straight away: how do you know this public key belongs to Bob, and not to Mallory pretending to be him? The answer is a **certificate**: a piece of text saying “the name is shop.example, the public key is …”, signed by an authority you already trust. That authority's public key is in turn signed by a higher one, and so on up to a “root certificate”, which is preinstalled in your operating system or browser. The padlock in the address bar means this chain has been checked from start to finish and passes. {#ch6.p2}
:::

::: strings
dg.chain.cap: How a certificate chain passes trust from the built-in list down to the site, one level at a time. Each certificate is “name, public key, plus a signature from the level above”. Schematic; the names are the ones used in the model below.
:::

::: prose ch6-2
### A three-level certificate chain {#ch6.model.title}

The page generates several 512-bit RSA keys on the spot and uses SHA-256 signatures to build a chain. Choose a kind of tampering and see which link fails the check. {#ch6.model.how .how}
:::

::: strings
ch6.ctl.tamper: Kind of tampering
ch6.t.none: As issued
ch6.t.name: Change the site name
ch6.t.key: Replace the public key with Mallory's
ch6.t.resign: Mallory replaces the key and signs it herself
ch6.t.selfroot: Mallory makes her own root certificate
:::

::: prose ch6-3
TLS 1.3 (the protocol used for https, RFC 8446) brings the previous chapters together in roughly four steps: {#ch6.p3}

{.plain}
1. The browser sends a public value on an elliptic curve (ECDHE, chapter 5). Most browsers today also attach a post-quantum public key (chapter 9). {#ch6.tls1}
2. The server replies with its own public value, and both sides compute the same shared secret (chapter 3). From here on, everything is encrypted with symmetric keys derived from it. {#ch6.tls2}
3. The server sends its certificate chain, and signs the **entire handshake transcript so far** with the private key matching its certificate (CertificateVerify). The browser checks the certificate chain (the model above) and this signature. This step ties the agreed key to the site's name, and blocks the man in the middle. {#ch6.tls3}
4. Both sides exchange a check value computed with the new keys (Finished) to confirm that the handshake was not tampered with, and then start sending the page. {#ch6.tls4}
:::

::: strings
dg.tls.cap: TLS 1.3 handshake (RFC 8446), drawn with the four steps of the text, with many details omitted. The ML-KEM part is the post-quantum key exchange that most browsers now attach (chapters 9 and 10). Schematic.
:::

::: prose ch6-4
Note the division of labour. The keys for the exchange are generated temporarily and thrown away after use, so even if the server's long-term private key leaks later, traffic recorded earlier cannot be decrypted. This is called forward secrecy. The long-term private key in the certificate is used only for signing. Chapter 8 explains why this division matters in the face of the quantum threat. {#ch6.p4}

The keys in the model are only 512 bits (RSA of that length was publicly factored back in 1999), the signatures have no padding, and the certificates lack the validity periods, revocation and certificate transparency logs that real certificates must have. {#ch6.limit .take}
:::

::: strings
ch6.c.root: Root certificate
ch6.c.inter: Intermediate certificate
ch6.c.site: Site certificate
ch6.c.subject: Name:
ch6.c.issuer: Issuer:
ch6.c.key: Start of public key:
ch6.c.hash: Start of SHA-256 fingerprint:
ch6.c.sigok: ✓ Signature checked with the public key of “{by}”: passes
ch6.c.sigbad: ✗ Signature checked with the public key of “{by}”: does not match
ch6.c.trusted: ✓ In the browser's built-in trust list
ch6.c.untrusted: ✗ Public key does not match the built-in list
ch6.verdict.ok: The whole chain checks out: the browser shows the padlock.
ch6.verdict.bad: The chain is broken: the browser refuses the connection and shows a warning.
ch6.say.none: Each certificate's signature checks out against the public key one level up, and the root's public key matches the one built into the browser.
ch6.say.name: Change the name from shop.example to bank.example: the content changes, so the SHA-256 fingerprint is completely different, and the intermediate certificate's signature no longer matches. Changing one letter or a whole paragraph gives the same result.
ch6.say.key: Replace the site's public key with Mallory's: the certificate content changes, and the old signature no longer matches. This substitution is exactly what Mallory wants (the man in the middle of chapter 3), and the certificate is the barrier that stops it.
ch6.say.resign: Mallory swaps in her own public key and signs again with her own private key. The signature itself is computed correctly, but the check uses the key in the intermediate certificate, not hers, so it still fails. She cannot get the intermediate authority's private key, so she cannot sign a certificate that passes.
ch6.say.selfroot: Mallory simply makes her own “root certificate” and uses it to sign everything below: every signature in the chain matches, but her root's public key does not match the one built into the browser, so the first link is rejected. The trust in the whole system ultimately rests on that preinstalled list.
:::

::: prose ch7
“Security” is a number: the number of operations needed to break it with the best known attack, taken as a base-2 logarithm, is called the “bits of security”. {#ch7.law .law}

AES-128 has 2<sup>128</sup> possible keys, and no known method is clearly better than trying them one by one, so it is called 128-bit secure. The key length of a public-key algorithm and its bits of security are not the same thing; it depends on the best known attack. For RSA and discrete logarithms in finite fields, the best is the **general number field sieve**, whose operation count is roughly {#ch7.p1}

L(n) = exp( (64/9)<sup>1/3</sup> · (ln n)<sup>1/3</sup> · (ln ln n)<sup>2/3</sup> ) {#ch7.eq1 .eq}

The exponent involves the 1/3 power of ln n, which grows much more slowly than the exponent of “trying one by one” (this is called sub-exponential). So RSA keys need to be about an order of magnitude longer than their security level. On elliptic curves only Pollard's ρ applies, at a cost of about √(πn/4), so the curve length is roughly twice the security level. {#ch7.p2}
:::

::: prose ch7-2
### Key length against the number of operations an attack needs {#ch7.model.title}

The horizontal axis is the key length (log scale), the vertical axis is log₂ of the operations an attack needs, and the dashed horizontal line is 128 bits. Drag the key length and read the values of the three curves. White dots are NIST's comparison table, and red dots are public factoring and discrete-log records. Tick “Quantum computer” to preview chapter 8. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Attack cost against key length for symmetric ciphers, elliptic curves and RSA
ch7.leg.sym: Symmetric cipher (trying each key)
ch7.leg.ecc: Elliptic curve (Pollard ρ)
ch7.leg.rsa: RSA, finite-field DH (number field sieve formula)
ch7.leg.nist: NIST SP 800-57 table
ch7.leg.rec: Public records
ch7.leg.q: Quantum attack (shape of growth only)
ch7.ctl.bits: Key length
ch7.ctl.q: Quantum computer
ch7.read.sym: Symmetric cipher: trying each key
ch7.read.ecc: Elliptic curve: ρ method
ch7.read.rsa: RSA: number field sieve formula
ch7.read.years: Breaking this RSA at 10¹⁸ operations per second
:::

::: prose ch7-3
Put the formulas next to the real records. The formula drops an “o(1)” correction term, so it gives only an order of magnitude: at the five points of NIST's table it is 5 to 13 bits higher than the table's figures. The public records are below; all were made with the number field sieve, except the last row, for which I found no statement of the method: {#ch7.p3}
:::

::: prose ch7-4
Listed by bit length. The sources for the records are in chapter 10 and at the foot of the page. The last column is the order of magnitude given by this page's formula, not the number of operations those computations actually used. {#ch7.tcap .tcap}

Two conclusions. First, the records are still far from the 2048 bits in common use: the formula gives about 2<sup>117</sup> operations for 2048 bits, about 2<sup>35</sup> times the roughly 2<sup>82</sup> for 896 bits. Second, the records are moving. They stood still for more than six years from February 2020, and then in September to November 2026 three factorizations came one after another. By their authors' own accounts, the first two relied on GPUs and new implementations and still used the number field sieve (the author of RSA-896 writes in his post that the work did not meaningfully improve the sieve's running time and does not affect deployed 2048-bit RSA); I found no statement of the method for the third. In the same post he also writes that it shows 1024-bit RSA keys are vulnerable to many actors with data-centre-scale fleets of GPUs. That is his judgement; nobody has publicly demonstrated the factoring of a 1024-bit number (for this page's interest in that post, see chapter 10). This page's formula gives about 2<sup>87</sup> for 1024 bits, NIST's table gives 80 bits, and NIST already disallows 1024-bit RSA for generating new signatures. {#ch7.p4}

The formulas give only orders of magnitude: constants, memory and parallelism are not counted, and real records are measured in core-years and GPU-years, not in the operation counts used here. “10<sup>18</sup> operations per second” is a rounded assumption and does not represent any real machine. {#ch7.limit .take}
:::

::: strings
ch7.cv.x: Key length (bits, log scale) →
ch7.cv.y: Attack cost (log₂ operations)
ch7.unit.years: about {v} years
ch7.say.sym: A {k}-bit symmetric key: trying each key takes 2<sup>{sym}</sup> tries. This length is too short to mean anything for elliptic curves or RSA.
ch7.say.symecc: {k} bits: a symmetric cipher takes 2<sup>{sym}</sup> tries by brute force; an elliptic curve of the same length takes about 2<sup>{ecc}</sup> with the ρ method, only half the bits. So a 256-bit curve corresponds to 128-bit security.
ch7.say.ecc: {k}-bit elliptic curve: about 2<sup>{ecc}</sup> operations with the ρ method.
ch7.say.both: {k} bits: as an elliptic curve, about 2<sup>{ecc}</sup> operations; as RSA, the number field sieve formula gives only about 2<sup>{rsa}</sup> operations, which has long been too little.
ch7.say.rsa: {k}-bit RSA: the number field sieve formula gives about 2<sup>{rsa}</sup> operations.
ch7.say.qpk: <em>Quantum computer:</em> Shor's algorithm reduces the cost of RSA and elliptic curves to polynomial. The dashed line shows only the shape of n³ growth (here about 2<sup>{shor}</sup>, constants not computed); lengthening the key by a few times cannot make up for it.
ch7.say.qsym: <em>Quantum computer:</em> Grover's algorithm takes the square root of the number of keys to try, about 2<sup>{gro}</sup> iterations, and these iterations can only be done one after another. A longer symmetric key makes up for it.
ch7.th.what: Record
ch7.th.bits: Bits
ch7.th.year: Year
ch7.th.formula: Cost estimated by this page's formula
ch7.rec.rsa768: RSA-768 factored (Kleinjung et al., Dec 2009)
ch7.rec.dlp795: 795-bit prime-field discrete logarithm (Boudot et al., Dec 2019)
ch7.rec.rsa250: RSA-250 factored (Boudot et al., Feb 2020)
ch7.rec.rsa260: RSA-260 factored (Eric Lu; number field sieve on GPUs, 3 Sep 2026)
ch7.rec.rsa896: RSA-896 factored (Stephen A. Weis; CADO-NFS ported to GPUs, 19 Sep 2026; the largest RSA challenge number publicly factored so far)
ch7.rec.rsa270: RSA-270 factored (Eric Lu, 12 Nov 2026, per Wikipedia; 1 bit shorter than RSA-896, not a new record)
:::

::: prose ch8
A quantum computer will not break all cryptography. It turns factoring and discrete logarithms from hard into easy, and for symmetric ciphers it only trims their strength. {#ch8.law .law}

In 1994, Peter Shor showed that a large enough quantum computer could factor integers and compute discrete logarithms in polynomial time. RSA, Diffie–Hellman and elliptic curves all rest on exactly these two problems. The quantum computer does only one step of the job: finding a **period**. The site's other long essay, <a href="../../quantum/what-quantum-computers-do/#ch7">“What Quantum Computers Can Actually Do”</a>, explains how it uses interference to find periods. Here we look only at the classical number theory around that step, to see how it turns “finding a period” into “factoring N”: {#ch8.p1}

Pick any a, and find the smallest r such that a<sup>r</sup> ≡ 1 (mod N). If r is even, and y = a<sup>r/2</sup> mod N is not N − 1, then gcd(y − 1, N) and gcd(y + 1, N) are two factors of N. {#ch8.eq1 .eq}
:::

::: strings
dg.shor.cap: The flow of Shor's algorithm. The purple box is the quantum computer's job, and is also the step replaced by brute force in the model below. Schematic.
:::

::: prose ch8-2
### The classical part around Shor's algorithm: factoring N from a period {#ch8.modelA.title}

Choose an N and an a. The plot shows a<sup>x</sup> mod N (x = 0, 1, 2, …), which repeats every r steps; gold dots mark the start of each cycle. The page finds r by the crudest method, trying one x after another. This is exactly the step a quantum computer would replace. {#ch8.modelA.how .how}
:::

::: strings
ch8.modelA.aria: a to the power x mod N as x grows, repeating periodically
ch8.ctl.n: N
ch8.ctl.a: a
ch8.read.r: Period r
ch8.read.y: y = a^(r/2) mod N
ch8.read.f: Factors found
ch8.read.share: For this N, the share of a values that succeed on the first try
:::

::: prose ch8-3
For the product of two distinct odd primes, a random a coprime to N has at least a one-in-two chance of succeeding (a standard result; see Nielsen and Chuang, <cite>Quantum Computation and Quantum Information</cite>, chapter 5), so a few tries are enough. The classical computer gets stuck at finding r: r can be about as large as N, and finding it one value at a time is the “trying one by one” of chapter 2. A quantum computer uses the quantum Fourier transform to read off r in polynomially many steps. The same idea also solves discrete logarithms, including those on elliptic curves. {#ch8.p2}

Symmetric ciphers face only Grover's algorithm: it takes the square root of the number of keys to try, turning 2<sup>128</sup> into about 2<sup>64</sup> iterations. That sounds alarming, but these iterations must be done one after another, and cannot be spread over a million machines working in parallel as classical search can. NIST's estimate, in assessing post-quantum algorithms, is that breaking AES-128 needs about 2<sup>170</sup>/MAXDEPTH quantum gates (MAXDEPTH being the permitted circuit depth limit). So the usual conclusion is that it is enough to keep symmetric ciphers and hashes at 256 bits, or lengthen them to that, and the part that really has to be replaced is the public-key part. Turn on “Quantum computer” in the chapter 7 figure to see the difference. {#ch8.p3}

When does the danger arrive? Three things need to be kept apart here. <span class="tag h">Established mathematics</span> Shor's algorithm is correct on an ideal quantum computer; that is a theorem. <span class="tag c">Demonstrated</span> As of November 2026, the public quantum factoring demonstrations have factored only small numbers that can be factored by hand (chapter 10). <span class="tag m">Estimates and predictions</span> How large a machine is needed, and in what year it arrives, are estimates; chapter 10 lists several and says who made each. But one thing does not have to wait: encrypted traffic recorded today can be stored and decrypted later, once a large enough machine exists. This is called “**harvest now, decrypt later**”. {#ch8.p4}
:::

::: prose ch8-4
### Mosca's inequality: whether to start switching now {#ch8.modelB.title}

x: how many years the data must stay secret; y: how many years it takes to move the system to post-quantum cryptography; z: the number of years until a quantum computer able to break it appears, as you assume (the red line). As long as x + y > z, some data will be decrypted while it still needs to be secret. {#ch8.modelB.how .how}
:::

::: strings
ch8.ctl.x: Secrecy period x
ch8.ctl.y: Migration time y
ch8.ctl.z: Your assumed z
ch8.read.exp: Exposed years x + y − z
ch8.read.start: Room to migrate
:::

::: prose ch8-5
The default value of z is not my prediction; it is there for demonstration, and you can drag it anywhere. The point of Mosca's inequality is this: even if you think a quantum computer is many years away, as long as the data must stay secret for a long time and migration is slow, you should start now. Most of the national migration deadlines in chapter 10 fall between 2030 and 2035. {#ch8.p5}

Mosca's inequality is only a comparison, and all three numbers are estimates you must supply. Signatures are different: forging a signature is possible only after a quantum computer exists, so they are not exposed to “harvest now, decrypt later”. The order that US Executive Order 14412 sets for the high value assets and high impact systems of federal civilian agencies matches this: key establishment first (by the end of 2030), then signatures (by the end of 2031); see chapter 10. {#ch8.limit .take}
:::

::: strings
ch8.cv.x: x →
ch8.cv.y: aˣ mod N
ch8.say.ok: The period of a = {a} is r = {r}, which is even; y = {a}<sup>{h}</sup> mod {n} = {y}. gcd({y} − 1, {n}) = {f1}, and gcd({y} + 1, {n}) = {f2}, so <em>{n} = {f1} × {f2}</em>.
ch8.say.odd: The period of a = {a} is r = {r}, an odd number, which cannot be halved. Try another a: for {n}, {ok} of the {tot} values of a coprime to it ({share}%) succeed on the first try.
ch8.say.minus1: The period of a = {a} is r = {r}, but a<sup>r/2</sup> mod {n} = {y}, exactly N − 1, so the two gcds give only 1 and N. Try another a.
ch8.say.lucky: a = {a} already shares a common factor with {n}, so the gcd gives {f1} × {f2} directly, with no need to find a period. For large N, such luck almost never happens.
ch8.unit.yr: {v} years
ch8.bar.mig: Migration
ch8.bar.data: Secrecy period of the data
ch8.bar.q: Quantum computer
ch8.unit.slack: {v} years to spare
ch8.unit.late: already {v} years late
ch8.say.safe: x + y = {x} + {y}, which is {sl} years short of z = {z}: under this set of assumptions, data encrypted before migration finishes passes its secrecy period before a quantum computer appears.
ch8.say.edge: x + y is exactly equal to z: there is no room, and if any estimate is a little off, the data is exposed.
ch8.say.exposed: x + y = {x} + {y}, which exceeds z = {z}: some of the data encrypted before migration finishes must stay secret for {ex} years after a quantum computer appears. Recorded today, it can be decrypted by then.
:::

::: prose ch9
The main post-quantum schemes hide the secret in a “lattice”: a good basis makes the problem easy, a bad basis makes it hard, and adding a little noise makes even solving equations useless. {#ch9.law .law}

Quantum computers are good at finding periods, so we need a different kind of hard problem with no period to find. ML-KEM, the key-exchange standard, and ML-DSA, the signature standard, both published by NIST in 2024, are built on **lattices**. A lattice is an infinitely extending, regular array of points: take two vectors b₁ and b₂; the points formed by all their integer combinations k₁b₁ + k₂b₂ make up the lattice. The same array of points can be generated by many different bases. {#ch9.p1}
:::

::: prose ch9-2
### The same lattice: a good basis and a bad basis {#ch9.modelA.title}

Grey dots are lattice points. The green arrows are a “good basis” of nearly perpendicular vectors; the red arrows are a “bad basis” for the same lattice. Drag the tilt to make the bad basis more slanted. The purple dot is the target, and the white ring is the lattice point actually closest to it. The green and red dots are the answers found by “rounding” with each basis, and the pale parallelogram is the cell used in each rounding. {#ch9.modelA.how .how}
:::

::: strings
ch9.modelA.aria: Two-dimensional lattice points, a good basis and a bad basis, and the nearest lattice points found with each
ch9.leg.t: Target point
ch9.leg.good: Answer from rounding with the good basis
ch9.leg.bad: Answer from rounding with the bad basis
ch9.leg.gb: Good basis
ch9.leg.bb: Bad basis
ch9.ctl.k: Tilt of the bad basis
ch9.btn.new: New target
ch9.read.good: Distance from the good-basis answer to the target
ch9.read.bad: Distance from the bad-basis answer to the target
ch9.read.had: Hadamard ratio of the bad basis (1 = perpendicular)
ch9.read.rate: Share of 2000 random targets answered correctly by the bad basis
:::

::: prose ch9-3
This is called the **closest vector problem** (CVP). “Rounding” is Babai's method of 1986: write the target as a combination of the basis vectors and round the coefficients. The more perpendicular the basis, the smaller the rounding error. In two dimensions, anyone can turn a bad basis into a good one (this is lattice basis reduction, for example with the LLL algorithm), so two dimensions are not hard at all. The difficulty is hundreds of dimensions: there the best known reduction algorithms cannot recover a good enough basis, the time they need grows exponentially with the dimension, and no quantum algorithm is known that does much better. Taking the good basis as the private key and the bad basis as the public key is the idea behind one family of lattice cryptosystems. ML-KEM actually uses another problem, also built on lattices: **learning with errors** (LWE, Regev 2005). Regev showed that anyone who can solve randomly generated LWE instances (the average case) can, using a quantum algorithm, solve approximate shortest-vector problems on every lattice (the worst case). In that sense LWE is no easier than those lattice problems. Two caveats: the reduction goes one way only and does not say the two are equivalent; and it holds only for large enough noise, so the security of practical parameters such as ML-KEM's is estimated from the best known attacks, not guaranteed by this theorem. {#ch9.p2}

Given a random matrix A and b = A·s + e (mod q), where e is small random noise, find s {#ch9.eq1 .eq}

Without e, this is the school exercise of solving a system of linear equations; add a little noise and it becomes a hard problem on lattices. Below is Regev's original encryption scheme, running in full in your browser. Bob's public key is (A, b). To encrypt one bit, Alice picks a random set of rows and adds them up, hiding the bit in an offset of size q/2. Bob uses s to cancel the part coming from A, and what is left is only the sum of the noise plus that offset. {#ch9.p3}
:::

::: strings
dg.lwe.cap: Shape of an LWE public key: b = A·s + e. Schematic, not drawn to scale; in the model below the number of equations m is four times the number of unknowns n.
:::

::: prose ch9-4
### A working LWE encryption (Regev's scheme) {#ch9.modelB.title}

The page generates a secret s and a public key (A, b), then encrypts and decrypts 2000 random bits. What remains after decryption is the sum of the noise, and decryption is correct only while it stays within the two red dashed lines (±q/4). Drag the dimension and the noise size, and change the modulus q. Press “Let Eve solve the equations”, and tick “Remove the noise” to compare. {#ch9.modelB.how .how}
:::

::: strings
ch9.modelB.aria: Distribution of accumulated noise over 2000 decryptions, and the range within which decryption is correct
ch9.leg.hist: Noise accumulated over 2000 decryptions
ch9.leg.thr: ±q/4: beyond this, decryption is wrong
ch9.ctl.n: Dimension n
ch9.ctl.eta: Noise size η
ch9.ctl.q: Modulus q
ch9.btn.eve: Let Eve solve the equations
ch9.ctl.zero: Remove the noise
ch9.read.fail: Wrong decryptions out of 2000
ch9.read.pred: Predicted error rate for this key's noise
ch9.read.brute: Number of values Eve must try when trying s one by one
ch9.read.lin: s solved by Gaussian elimination
:::

::: prose ch9-5
This model lays bare the central tension of lattice cryptography: the more noise, the harder it is for Eve, but also the greater the chance that Bob decrypts wrongly. The higher the dimension, the harder it is for Eve, but the more noise adds up (in the page the number of samples is m = 4n). There is one more detail: for a fixed key, the centre of the noise sum in Regev's scheme is not at 0 but at half the key's own noise sum, so the error rate differs between keys even with the same parameters. ML-KEM lets the random values used in encryption take both positive and negative small values, which avoids this offset. The cost of trying values one by one is also visible: for n = 8, q = 97 it is about 10<sup>16</sup> values. But real attacks do not try one by one; they do lattice basis reduction, which is the step in the previous model where a good basis is recovered from a bad one. {#ch9.p4}

ML-KEM (FIPS 203) turns this idea into something usable. The elements of s, e and A are replaced by polynomials (computed in Z<sub>q</sub>[X]/(X<sup>256</sup>+1), with q = 3329), and the matrix has only k×k blocks. This is called **module-LWE**, and it saves a great deal of space and time. The noise is taken from a centred binomial distribution (the η above); the ciphertext is compressed; and finally the Fujisaki–Okamoto transform wraps “encrypting a random value” into a key encapsulation mechanism (KEM) that resists active attacks. Three parameter sets: {#ch9.p5}
:::

::: prose ch9-6
The byte counts come from FIPS 203's formulas (public key 384k + 32, ciphertext 32(k·d<sub>u</sub> + d<sub>v</sub>)), and match the constants in the Go standard library's implementation. Security levels 1, 3 and 5 mean at least as hard as breaking AES-128, AES-192 and AES-256 respectively. All three produce a 32-byte shared key in the end. {#ch9.tcap .tcap}

Compared with elliptic curves, the cost is size: an X25519 public key is only 32 bytes, while ML-KEM-768 needs 1,184 bytes for its public key and 1,088 bytes for its ciphertext. This is what the “figures of merit” in the next chapter look at. Another route uses physics, not a hard problem, to share keys; see [[what-entanglement-is#ch10|Quantum Entanglement Explained, chapter 10]]. {#ch9.p6}

The dimensions on this page go up to 32, while ML-KEM-768 is 768-dimensional. The page's noise, modulus and sample counts were chosen to make decryption errors visible, and are not any standard parameters. The “predicted error rate” in the readout is a normal approximation, good only to an order of magnitude when the probability is very small. Regev's original scheme encrypts only 1 bit at a time and has no FO transform, so it does not resist active attacks. {#ch9.limit .take}
:::

::: strings
ch9.say.split: The distance to the nearest lattice point is {d}. Rounding with the good basis finds it; the point the bad basis finds is {db} away, {x} times farther. Both bases generate the same lattice (same determinant); the only difference is how usable they are.
ch9.say.both: This time both bases found the nearest point (distance {d}). Try a few more targets: over 2000 random targets, the good basis answers correctly {rg}% of the time, while this bad basis manages only {rb}%.
ch9.say.neither: This target is awkward: the good-basis answer is {dg} away, the bad-basis one {db}, and the true nearest is {d}. The good basis is not perfectly perpendicular either (Hadamard ratio {hg}), so it too can miss; but over 2000 random targets the good basis answers {rg}% correctly and the bad basis only {rb}%.
ch9.say.badonly: This time the bad basis happened to answer correctly while the good basis did not (distance {db} against {dg}). Such cases are rare: over 2000 random targets, the good basis answers {rg}% correctly and the bad basis only {rb}%.
ch9.unit.nm: n = {n}, samples m = {m}
ch9.unit.tiny: below 0.01%
ch9.unit.linok: All correct: private key exposed
ch9.unit.linbad: {w} of the {n} components are wrong
ch9.cv.x: Accumulated noise (mod q, centred) →
ch9.cv.y: Count
ch9.say.zero: With the noise removed, b = A·s is an ordinary set of linear equations. Decryption is always correct, but Eve only needs to pick n equations and do Gaussian elimination to solve for s.
ch9.say.clean: The accumulated noise has a spread of about {sd} (centred at {mu}), still far from ±{q4}, and <em>not one</em> of the {tr} decryptions goes wrong. With q = {q} and n = {n}, Eve would need to try 10<sup>{brute}</sup> values of s one by one.
ch9.say.some: <em>{fail} of the {tr} decryptions went wrong</em> ({pct}%); the noise of this key predicts about {pred}%. The noise has a spread of about {sd}, centred at {mu}, and occasionally crosses ±{q4}. Real schemes push this probability down to a negligible level (ML-KEM-768 about 2<sup>−164</sup>).
ch9.say.many: <em>{fail} of the {tr} decryptions went wrong</em> ({pct}%): the noise has a spread of about {sd}, centred at {mu}, and a large part of it crosses ±{q4}. The noise is too large, and even Bob cannot decrypt. Make η smaller, or use a larger q.
ch9.say.eveok: The s that Eve solves for by Gaussian elimination is completely correct.
ch9.say.evebad: Eve still does Gaussian elimination, but each equation carries a little noise, and elimination amplifies the error: {w} components of the solved s are wrong, so it is almost useless.
ch9.th.name: Name
ch9.th.dim: Dimension (k × 256)
ch9.th.ek: Public key (bytes)
ch9.th.ct: Ciphertext (bytes)
ch9.th.cat: NIST security level
:::

::: prose ch10
The standards are set and large-scale deployment has begun. What is not settled is when quantum computers arrive, and whether a new algorithm will suddenly fall, as SIKE did. {#ch10.law .law}

Every item in this chapter has a date and a source (the full links are in the sources listed at the foot of the page and in this page's BRIEF). I sort them into four groups: standards, deployment, attacks and records, and **estimates and predictions**. The last group is “someone says so”, not fact, and I say who said it. {#ch10.p1}
:::

::: prose ch10-2
### Standards: published and in progress {#ch10.g.std}
:::

::: prose ch10-3
### Deployment: already in use {#ch10.g.deploy}
:::

::: prose ch10-4
### Attacks and records: already happened {#ch10.g.attack}
:::

::: prose ch10-5
### Estimates and predictions: someone's claim {#ch10.g.claim}
:::

::: prose ch10-6
### Figures of merit: key size, ciphertext size, speed {#ch10.merit.title .sec}

Public-key cryptography has three numbers to compare: bits of security (chapter 7), how many bytes must be sent, and how long the computation takes. Post-quantum algorithms are generally larger. ML-KEM, on the other hand, computes faster than X25519. SLH-DSA's signatures are big and slow, but its security rests only on hash functions, which makes it the most conservative choice. The figure below draws, to scale, how many bytes hybrid key exchange adds to one handshake; the table below it lists the numbers for each algorithm. {#ch10.merit.p}
:::

::: strings
dg.hybrid.cap: How many extra bytes hybrid key exchange adds to a TLS handshake, drawn to scale (numbers from FIPS 203's formulas and RFC 10024). The small cyan block is the elliptic-curve public value that was already there.
dg.channel.aria: Alice and Bob have only a public line between them; Eve listens in on it, and the key has no safe route
dg.channel.key: Key must travel: which path is safe?
dg.channel.alice: Alice
dg.channel.bob: Bob
dg.channel.wire: Public line
dg.channel.eve: Eve listening
dg.channel.enc: encrypt with key
dg.channel.dec: decrypt with same key
dg.clock.aria: A mod-7 clock face: the numbers 0 to 6 in a ring, with arrows linking 1, 3, 2, 6, 4, 5 in turn by the powers of 3, then back to 1
dg.clock.add: Add: {a} + {b} = {s}, wraps past {n} to {v}
dg.clock.mul: Multiply: {a} × {b} = {s}, mod {n} = {v}
dg.clock.pow: Gold arrows: from 1, multiply by {a} each step
dg.clock.note: Back to 1 at step {ord}, covering 1 to {top}; 0 is off the path
dg.dh.aria: Timing of a Diffie–Hellman exchange: Alice sends A, Bob sends B, each computes the same key, and Eve sees only the public numbers
dg.dh.pub: Public: p = {p}, g = {g}
dg.dh.a: a = {a}
dg.dh.b: b = {b}
dg.dh.keep: kept private, never sent
dg.dh.sendA: A = gᵃ mod p = {A}
dg.dh.sendB: B = gᵇ mod p = {B}
dg.dh.keyA: Bᵃ mod p
dg.dh.keyB: Aᵇ mod p
dg.dh.eve: Eve sees p, g, A, B; not a, b or {s}
dg.mitm.aria: Timing of a man-in-the-middle attack: Mallory intercepts A and B, sends her own numbers to Bob and Alice in their place, and so holds a key with each side
dg.mitm.mal: Mallory
dg.mitm.ka: Key Alice computes: {ka}
dg.mitm.kb: Key Bob computes: {kb}
dg.mitm.both: Mallory can compute both keys; Alice and Bob each have one
dg.rsa.aria: The two halves of an RSA key: Bob keeps p, q and d private and publishes n and e; encryption runs from the public side to Bob, and signing from Bob to the public side
dg.rsa.priv: Only Bob knows
dg.rsa.pub: Public: everyone can see
dg.rsa.enc: Encrypt: anyone can lock with e; only d opens
dg.rsa.sign: Sign: only d can sign; anyone can check with e
dg.ladder.aria: Steps of double-and-add: each bit of k corresponds to one doubling; on a 1 bit, the current doubled point is added to the running sum
dg.ladder.hbit: bit of k
dg.ladder.hdbl: Doublings
dg.ladder.hsum: Add when bit is 1
dg.ladder.skip: is 0, skip
dg.ladder.sum: {d} doublings and {a} additions, {ops} point additions in total; adding one at a time would take {naive}
dg.chain.aria: Certificate chain: the browser's built-in trust list, root certificate, intermediate certificate and site certificate, each level checking the one below it
dg.chain.store: Built-in trust list
dg.chain.storesub: holds the root certificate's public key
dg.chain.step0: The root's public key must match the one stored in the list exactly
dg.chain.step1: Use the root's public key to check the signature on the intermediate certificate
dg.chain.step2: Use the intermediate's public key to check the signature on the site certificate
dg.chain.use: The site certificate's public key checks the signature in the handshake
dg.tls.aria: Timing of a TLS 1.3 handshake: browser and server first exchange public values and compute a shared secret; then the server sends its certificate chain and signature; both exchange Finished, and the page starts to flow
dg.tls.client: Browser
dg.tls.server: Server
dg.tls.m1: ClientHello: curve public value + ML-KEM public key
dg.tls.m2: ServerHello: curve public value + ML-KEM ciphertext
dg.tls.secret: Both sides compute the same secret; everything below is encrypted
dg.tls.m3: Certificate chain + signature over the whole handshake + Finished
dg.tls.m4: Finished
dg.tls.m5: Page data
dg.shor.aria: Flow of Shor's algorithm: pick an a, find the period r, check r, then get the factors from greatest common divisors; if the conditions fail, pick another a and start again
dg.shor.pick: Pick any number a
dg.shor.period: Find the period r: aʳ ≡ 1 (mod N)
dg.shor.check: Check: r is even; a^(r/2) is not N − 1
dg.shor.gcd: Two greatest common divisors give the factors of N
dg.shor.q: Only this step needs a quantum computer
dg.shor.cl: The other steps run on an ordinary computer
dg.shor.retry: Not met: try another a
dg.lwe.aria: Shape of an LWE public key: the vector b equals matrix A times secret vector s plus noise vector e; A and b are public, s and e are secret
dg.lwe.dims: m equations, n unknowns
dg.lwe.pub: A and b: public key, visible to all
dg.lwe.sec: s: private key, known only to Bob
dg.lwe.err: e: a little noise added to each equation, thrown away after use
dg.lwe.none: Without e, it is a school system of equations; elimination solves for s
dg.hybrid.aria: Extra bytes from hybrid key exchange: the browser sends 1216 bytes, of which 1184 are an ML-KEM-768 public key and 32 an X25519 public value; the server replies with 1120 bytes
dg.hybrid.old: Before: only an X25519 public value, {x} bytes
dg.hybrid.client: Now (X25519MLKEM768), the browser sends {tot} bytes
dg.hybrid.server: The server replies with {tot} bytes
dg.hybrid.ek: ML-KEM-768 public key, {n} bytes
dg.hybrid.ct: ML-KEM-768 ciphertext, {n} bytes
dg.hybrid.x: followed by X25519, {x} bytes
:::

::: prose ch10-7
Byte counts: ML-KEM figures are computed from FIPS 203's formulas; the others were checked against the liboqs parameter tables. Speeds have a single source: the tables in Cloudflare's <cite>The state of the post-quantum Internet</cite> (5 Mar 2024), which calls these figures “a rough indication only” that varies by platform and implementation; it also flags the FN-DSA signing time as measured with floating-point arithmetic, which is fast but risky. The key-exchange column is client operations per second; the signature column gives the time to sign and to verify, as a multiple of Ed25519's. {#ch10.merit.cap .tcap}

### Open questions {#ch10.open.title .sec}

- **How hard are lattice problems, really?** Security estimates depend on how lattice basis reduction algorithms actually perform in hundreds of dimensions, and whether the margin left in the parameters is enough has been under study all along. Chen's 2024 paper, though it contained an error, also shows that this line can be tested at any time. {#ch10.open1}
- **Signatures are too big.** ML-DSA signatures are at least 2,420 bytes, a TLS handshake contains several signatures, and certificate chains swell considerably. The additional-signature call and new designs such as “Merkle tree certificates” are looking for smaller options. Chrome lists post-quantum signatures as “planned” (Cloudflare developer docs). {#ch10.open2}
- **Hybrid, or purely post-quantum?** The positions of national agencies differ, and each is on the record. The joint statement of 18 EU member-state agencies (Nov 2024) “strongly recommends” hybrid schemes for most use cases, because post-quantum algorithms are still new and experience in implementing and analysing them is still building up (SIKE is the lesson). The NSA's FAQ (Oct 2026) says it has confidence in the CNSA 2.0 algorithms, does not require national security systems to use hybrid schemes for security, and notes that hybrids add complexity and interoperability problems and would mean one more migration later. NIST IR 8547 sits in the middle: a hybrid can hedge against one algorithm failing, but it adds complexity and cost, and is usually only a transition. The IETF has already standardised hybrid methods (RFC 10024), and browser deployments in practice are all hybrid. {#ch10.open3}
- **When will quantum computers arrive?** Nobody knows. Resource estimates have dropped by more than an order of magnitude within a few years (from 20 million to under 1 million qubits), while publicly demonstrated quantum factoring is still at the scale of numbers that can be factored by hand. This page makes no prediction. {#ch10.open4}
:::

::: prose ch10-8
**Two directions this page does not model, but the field is moving toward.** **Zero-knowledge proofs** let you prove that “I know a secret” or “this computation was done correctly” without revealing the secret itself; the Google paper above uses them to prove that “such a quantum circuit exists” without publishing the circuit. **Fully homomorphic encryption** lets a server compute directly on ciphertexts without decrypting them, and the decrypted result is the same as computing on the plaintext. Its security is mostly also built on lattice problems such as LWE, and at present it is much slower than direct computation. Both go beyond the scope of this page; there is no model here, only a pointer to the direction. {#ch10.beyond}
:::

::: prose ch11
Every news story that says “a cipher has been broken” or “a quantum breakthrough” can be taken apart with four questions. {#ch11.law .law}

By now you have the tools you need. The next time you read related news, a paper abstract or a company announcement, try asking: {#ch11.p1}

{.plain .qs}
1. **Which hard problem does it rely on?** Factoring, discrete logarithms (mod p or on elliptic curves), LWE on lattices, hashes, error-correcting codes… A news story only affects algorithms built on the same problem. {#ch11.q1}
2. **How many bits of security were lost?** “1,000 times faster” is only about 10 bits: dropping from 128 bits to 118 bits is still secure. Dropping from exponential to polynomial is a qualitative change (chapters 7 and 8). {#ch11.q2}
3. **Did the mathematics break, or did an implementation go wrong?** SIKE was the mathematics itself failing. Many incidents are just a program leaking timing information, using a random number wrongly, or skipping padding (chapter 4). For those, fixing the implementation is enough; there is no need to change the algorithm. {#ch11.q3}
4. **Is it a demonstration, an estimate, or a prediction?** “Factored” depends on how large a number was factored; “how many qubits are needed” is an estimate; “which year” is a prediction. So check who said it and what stake they have in it (chapter 10). {#ch11.q4}

Two strangers can agree on a secret in front of everyone by using a door that is *easy forward and hard backward*. They can confirm who they are talking to with *signatures and a preinstalled trust list*. How strong that door is gets measured by *how many bits the best known attack needs*. A quantum computer could take down two of these doors, while lattices and hashes build new ones. By 2026 the new doors were already installed in mainstream browsers; the old ones are to be phased out between 2030 and 2035, according to national timetables. {#ch11.sum .sum tag=div}

Related pages: <a href="../rsa-encryption/">“RSA Public-Key Encryption · Easy to Multiply, Hard to Split”</a> · <a href="../../algorithms/hashing/">“Hashing · Squeezing Any Input Into a Fixed Fingerprint”</a> · <a href="../../../math/arithmetic/number-combinatorics/">“Number Theory & Counting · Compute the Structure”</a> · <a href="../../../physics/modern/quantum-basics/">“Quantum Basics · Possibility Before Outcome”</a> · <a href="../../quantum/what-quantum-computers-do/">“What Quantum Computers Can Actually Do”</a> · “How a Web Page Reaches Your Phone” {#ch11.links style="margin-top:2em"}

One last time: the code on this page exists only to make the principles visible. It uses predictable random numbers, tiny parameters, no padding, and no protection against timing attacks, so do not use it to protect anything. When you really need encryption, use an audited library (such as your language's standard library, OpenSSL or libsodium) and keep its default settings. {#ch11.warn .note .warn}
:::

::: prose footer
Agreeing on a Secret in Plain Sight · <a href="../../../">knowledge.integ.life</a><br>Models on this page: multiplication mod n, inverses and orders (Fermat's little theorem, Euler's theorem); square-and-multiply (Knuth, <cite>The Art of Computer Programming</cite>, vol. 2, §4.6.3); baby-step giant-step (Shanks 1971; <cite>Handbook of Applied Cryptography</cite>, Algorithm 3.56); Diffie–Hellman (1976); RSA (1978) and the cube-root attack when e = 3; the elliptic-curve group law and the Hasse bound (Silverman, <cite>The Arithmetic of Elliptic Curves</cite>, chapters III and V); SHA-256 (FIPS 180-4) and hash-then-sign; the heuristic cost L<sub>n</sub>[1/3, (64/9)<sup>1/3</sup>] of the general number field sieve (with o(1) dropped) and Pollard ρ; the classical reduction of Shor's algorithm (Nielsen and Chuang, chapter 5); Mosca's inequality; Babai rounding (1986); Regev's LWE encryption (2005). All are small-parameter teaching versions.<br>Sources for the facts: NIST SP 800-57 Part 1 Rev. 5; FIPS 203/204/205; NIST IR 8547 (2026); NIST IR 8610; the NIST press release on HQC (2025); IETF RFC 10024, RFC 8446, RFC 8017, RFC 7919, draft-cfrg-schwabe-kyber-04; Cloudflare blog (March 2024, September 2026) and developer docs; Google Security Blog; Signal and Apple security blogs; OpenSSH 10.0 release notes; Microsoft security blog; UK NCSC; the EU NIS Cooperation Group post-quantum workstream's coordinated roadmap (2025); the joint statement of 18 EU member-state agencies including BSI and ANSSI (2024); the NSA CNSA 2.0 FAQ v2.2 (Oct 2026); IACR ePrint 2020/697, 2022/214, 2022/975, 2024/555, 2025/1237; arXiv 2505.15917 and 2603.28846; the Cognition blog and saweis.net (Sep 2026); US Executive Order 14412 (<cite>Federal Register</cite>, Jun 2026); the Wikipedia “RSA numbers” entry (Nov 2026, a secondary source); Global Risk Institute (2026); liboqs parameter tables. Full links and access dates are in this page's BRIEF.md. {#footer .wrap tag=div}
:::

::: strings
u.long: {head}… ({n} digits in decimal)
u.ym: {mon} {y}
u.asof: {d}
fx.fips: NIST published three post-quantum standards: FIPS 203 (ML-KEM, key encapsulation on lattices, from Kyber), FIPS 204 (ML-DSA, signatures on lattices, from Dilithium), and FIPS 205 (SLH-DSA, signatures that rely only on hashes, from SPHINCS+). (NIST press release, 13 Aug 2024)
fx.hqc: NIST selected HQC (based on error-correcting codes) as a backup for ML-KEM, because its mathematical basis is different. NIST says plainly that it does not replace ML-KEM. The October 2026 NIST IR 8547 says the FIPS specifying HQC “is under development”. (NIST press release, 11 Mar 2025; NIST IR 8547)
fx.fndsa: FN-DSA (from Falcon, with shorter signatures) has the standard number FIPS 206, which NIST presented at its sixth post-quantum standardization conference in September 2025. As of 18 Nov 2026, no public draft can be found on NIST's website, and the NSA's October 2026 FAQ also says FN-DSA is “not available yet”. (NIST presentation, 25 Sep 2025; NSA CNSA 2.0 FAQ, v2.2)
fx.sigs: To avoid putting all signatures on lattices, NIST opened a further call for “additional signatures”, and on 14 May 2026 announced that nine schemes would advance to round three: FAEST, HAWK, MAYO, MQOM, QR-UOV, SDitH, SNOVA, SQIsign and UOV. Among them, HAWK was later withdrawn by its submitting team (NIST round-three page, updated 13 Oct 2026). (NIST announcement and NIST IR 8610)
fx.ir8547: NIST IR 8547 (final): public-key algorithms that a quantum computer could break (RSA, elliptic curves, finite-field DH and so on) are “deprecated” after 2030 and disallowed under NIST standards after 2035; ML-KEM-768 is the default recommendation. For the high value assets and high impact systems of US federal civilian agencies (national security systems excluded), Executive Order 14412 (published in the <cite>Federal Register</cite> on 25 Jun 2026; I read the text) requires post-quantum key establishment by the end of 2030 and post-quantum signatures by the end of 2031. NIST IR 8547 says OMB memorandum M-26-15 directs this together with the order; I did not open the memorandum itself. (NIST, 27 Oct 2026; <cite>Federal Register</cite> document 2026-12909)
fx.rfc: The IETF published RFC 10024 (standards track), which writes hybrid “classical + post-quantum” key exchange, such as X25519MLKEM768, into TLS 1.3. (IETF, Aug 2026)
fx.tls: Cloudflare reports that about 70% of the browser traffic reaching its network uses hybrid ML-KEM key exchange, but only about 15% of its connections to origin servers do. (Cloudflare blog, 29 Sep 2026)
fx.browsers: Browsers that enable hybrid ML-KEM key exchange by default: Chrome and Edge from version 131, Firefox desktop from version 132, Safari from version 26. Apple's iOS 26 and macOS Tahoe 26 enable it by default at the system level. Post-quantum <strong>signatures</strong> are not yet on by default in mainstream browsers. (Cloudflare developer docs, updated Jun 2026; Google Security Blog, Sep 2024; Apple support documentation)
fx.msg: Messaging: Signal added the post-quantum PQXDH in September 2023, and in October 2025 added SPQR, which keeps updating keys (together with the existing double ratchet, called the “triple ratchet”). Apple's PQ3 protocol for iMessage was announced in February 2024. (Signal blog; Apple security blog)
fx.os: Systems and tools: OpenSSH 10.0 (9 Apr 2025) uses the hybrid mlkem768x25519 for key exchange by default. OpenSSL has supported hybrid ML-KEM by default since version 3.5 and supports post-quantum signatures. On 18 Nov 2025 Microsoft announced that Windows 11, Windows Server 2025 and .NET 10 offer ML-KEM and ML-DSA as generally available. (OpenSSH release notes; Cloudflare developer docs; Microsoft security blog)
fx.gov: The deadlines set by each body are close to one another. The US National Security Agency's requirements for national security systems (CNSA 2.0, using ML-KEM-1024 and ML-DSA-87): equipment newly acquired from 1 Jan 2027 must support them, equipment that does not is phased out by the end of 2030, and use is mandatory from the end of 2031 (FAQ v2.2, Oct 2026). For other US federal systems, see the NIST IR 8547 item above. UK National Cyber Security Centre (20 Mar 2025): inventory and planning by 2028, the highest-priority migrations by 2031, and everything complete by 2035. EU coordinated roadmap (v1.1, Jun 2025): by the end of 2026 each member state should have a national roadmap and start pilots; high-risk use cases by the end of 2030; medium-risk use cases by the end of 2035, and low-risk ones as far as possible. Before that, a joint statement by 18 EU member-state agencies, including Germany's BSI and France's ANSSI (27 Nov 2024), recommends that the most sensitive use cases be protected against “harvest now, decrypt later” by the end of 2030 at the latest. (NSA; NIST; NCSC; EU NIS Cooperation Group post-quantum workstream; BSI et al. joint statement)
fx.sike: SIKE (based on supersingular isogenies, and in NIST's fourth round) was broken by Castryck and Decru using purely classical mathematics: on one core of an ordinary computer, it took about ten minutes to recover the private key at the lowest security level. The lesson is that a mathematical problem that looks very new can fall to a single paper. This is one of the reasons hybrid schemes that combine “classical + post-quantum” are common today. (IACR ePrint 2022/975, 30 Jul 2022)
fx.rainbow: Rainbow (a multivariate signature scheme, a finalist in NIST's third round) was broken by Beullens: an ordinary laptop recovered the private key at the lowest security level in about 53 hours on average, one weekend. (IACR ePrint 2022/214, Feb 2022)
fx.chen: In April 2024, Yilei Chen published a polynomial-time quantum algorithm for solving LWE. On 18 April, the author noted in the paper that step 9 contained an error he did not know how to fix. The lattice foundations survived this test, which also shows that “no known quantum attack exists” is a claim that keeps being tested. (IACR ePrint 2024/555)
fx.records: The public classical factoring record stood still for more than six years after RSA-250 (829 bits) in February 2020. In autumn 2026 three factorizations followed; each is described here at the same level of detail: who, when, and what was used according to whom. RSA-260 (862 bits): 3 Sep 2026, Eric Lu. According to his article on Cognition's blog, it used a new implementation of the number field sieve for GPUs (Wikipedia describes it as a heavily modified CADO-NFS), prepared and run with the company's AI coding tool Devin, and took about 4,900 GPU-days. RSA-896 (896 bits): 19 Sep 2026, Stephen A. Weis. According to his own post, Claude was used to port CADO-NFS to GPUs and to orchestrate the run; the computation ran at Anthropic on up to 2,048 GPUs over 10 days, about 30 GPU-years. It is the largest RSA challenge number publicly factored so far (the post itself does not use the word “record”). RSA-270 (895 bits): 12 Nov 2026, Eric Lu. This item rests on a secondary source only: Wikipedia cites his post on mersenneforum, which I tried twice and could not open, and I found no statement of the method or the compute. It is 1 bit shorter than RSA-896, so not a new record. The compute figures are the authors' own, and I found no third-party recomputation. The factors need no trust: I checked that all three published pairs are primes whose product is the corresponding RSA challenge number. Disclosure of interest: this page was written by Claude, which is made by Anthropic; according to the author's post, the RSA-896 computation used Claude and ran at Anthropic. The newest public record I could find for discrete logarithms in a prime field is still the 795-bit one from December 2019. (Cognition blog; saweis.net; Wikipedia “RSA numbers”; IACR ePrint 2020/697)
fx.qdemo: Public quantum factoring demonstrations have so far factored only small numbers that can be factored by hand. In a half-joking paper, Gutmann and Neuhaus “reproduced” these records using a 1981 VIC-20 computer, an abacus and a dog, to make the point. (IACR ePrint 2025/1237, Jul 2025)
fx.qrsa: Craig Gidney (Google Quantum AI) estimates that, under assumptions such as a 0.1% gate error rate and a 1-microsecond surface-code cycle, a machine with fewer than 1 million noisy qubits could factor 2048-bit RSA in under a week. His 2019 estimate with Ekerå was 20 million qubits and 8 hours. This is a resource estimate, not a demonstration. (arXiv:2505.15917, 21 May 2025)
fx.qecc: Babbush, Gidney, Boneh and others (Google Quantum AI and collaborators) estimate that solving the discrete logarithm on a 256-bit elliptic curve could use fewer than 1,200 logical qubits and fewer than 90 million Toffoli gates. On a superconducting architecture with a 0.1% physical error rate, it could be done within minutes with fewer than 500,000 physical qubits. They did not publish the circuit, and used only zero-knowledge proofs to show that such a circuit exists. (arXiv:2603.28846, 30 Mar 2026)
fx.survey: The Global Risk Institute commissioned Mosca and Piani to survey 26 experts. The aggregate of their answers gives a probability of a “cryptographically relevant quantum computer” within 10 years of 28%–49%, and within 15 years of 51%–70%. This is an aggregate of subjective judgments; both authors come from the quantum-security company evolutionQ. (GRI, 9 Mar 2026)
merit.th.alg: Algorithm
merit.th.pk: Public key (bytes)
merit.th.out: Ciphertext or signature (bytes)
merit.th.speed: Speed
merit.x25519: X25519 (elliptic-curve key exchange)
merit.mlkem512: ML-KEM-512
merit.mlkem768: ML-KEM-768
merit.mlkem1024: ML-KEM-1024
merit.ed25519: Ed25519 (elliptic-curve signature)
merit.rsa2048: RSA-2048 signature
merit.mldsa44: ML-DSA-44
merit.fndsa512: FN-DSA-512 (Falcon)
merit.slhdsa128s: SLH-DSA-128s
merit.slhdsa128f: SLH-DSA-128f
merit.ops: {v} per second
merit.rel: sign {s}×, verify {v}×
:::
