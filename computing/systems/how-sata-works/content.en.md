---
lang: en
title: Why SATA Has Lasted Over Twenty Years · a long essay you can play with
desc: Why is a seven-pin data cable, with a host interface fixed in 2004, still what the largest hard drives plug into in 2026? Seven models you can drag: the timing budget of a parallel bus, an 8b/10b encoder, the frames of one read command, NCQ on a spinning platter, link power states, a port multiplier, and how far a hard disk is from 6 Gb/s.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.ns: {v} ns
u.us: {v} µs
u.ms: {v} ms
u.s: {v} s
u.MBps: {v} MB/s
u.mW: {v} mW
:::

# Why SATA Has Lasted Over Twenty Years {#hero}

::: strings
kicker: Computing · Systems · a long essay you can play with
:::

A seven-pin data cable and a set of rules fixed in 2004,<br>why are they still what the largest hard drives plug into in 2026? {.sub}

The second question follows from the first. When a computer says “read sector 123456”, what does that sentence turn into, how does it travel down the wire, and how does the data come back? We start with a parallel ribbon cable and take it apart layer by layer: why the bus became serial, why the 0s and 1s on the wire are re-encoded, how one read command is cut into frames, why the drive queues commands itself, how it saves power when idle, and why it stopped at 6 Gb/s. **Each model is either a real rule from the specification or a published result**, scaled down so it runs in a web page. {.lead}

An AI wrote this page. The numbers in the specification (frame formats, the encoding table, the time limits) are taken directly from the text of SATA 3.5a and ATA/ATAPI-7. **Where a value is marked as a “tuned parameter”, it was chosen so the model can be computed, not measured.** The text says how far the conclusion moves when that value doubles. This page covers mechanisms and specifications only, and **does not rate any drive as a purchase**. Why NVMe is faster is covered in <a href='../why-nvme-is-fast/'>“Why NVMe Is So Fast”</a>, and this page points back to it where needed. {.note}

## Where SATA sits on the map {#ch1}

::: strings
toc: Where SATA sits on the map
:::

The name “SATA drive” stacks three things together: the wire and electrical signals (SATA), the language spoken (ATA commands), and the host-side driver (AHCI). Three different groups define the three, and each can be replaced on its own. {.law}

When people building a PC say “this is a SATA drive”, they usually mean the flat red cable and the L-shaped socket. But the cable only carries bits. The sentences sent down it are **ATA commands**, such as “read this many sectors starting at this sector number”. That command set is defined by the T13 committee (under INCITS), which predates SATA by more than a decade; back then it ran over a 40-pin parallel ribbon cable. The chip on the motherboard that drives that cable is described by a third document: **AHCI** (Advanced Host Controller Interface), which Intel released as version 1.0 on 13 April 2004. The SATA specification itself covers only the three middle layers: physical, link and transport.

Keeping these layers apart gives each later chapter a place. The sister essay <a href='../what-a-drive-is-made-of/'>“What a Drive Is Made Of”</a> draws the whole storage map in its <a href='../what-a-drive-is-made-of/#ch7'>Chapter 7</a> (SATA, SAS, PCIe/NVMe and USB together). This page enlarges only the SATA column:

::: html ch1-html
th.layer: Layer
th.what: What it covers
th.who: Who defines it
th.ch: This essay
r.cmd: Command layer (ATA/ACS)
r.cmd.what: What is said: read, write, IDENTIFY, TRIM; NCQ’s <code>READ FPDMA QUEUED</code> (opcode 60h) lives here too
r.cmd.who: T13 / INCITS (NCQ commands added by SATA-IO)
r.cmd.ch: Chapters 4 and 5
r.hci: Host controller interface (AHCI)
r.hci.what: How the operating system hands commands to the SATA controller on the motherboard: one table of up to 32 entries per port, 1 to 32 ports
r.hci.who: Intel (AHCI 1.0, 2004; 1.3.1)
r.hci.ch: Chapter 4; for why multicore code stalls here, see <a href='../why-nvme-is-fast/#ch3'>Chapter 3 of the NVMe essay</a>
r.tr: Transport layer
r.tr.what: Packs commands, status and data into FISes (frame information structures)
r.sata.who: SATA-IO (SATA 3.5a, 2021)
r.tr.ch: Chapter 4
r.link: Link layer
r.link.what: Primitive handshakes, frame start and end, CRC check, scrambling
r.link.ch: Chapters 3 and 4
r.phy: Physical layer
r.phy.what: Two differential pairs, 8b/10b encoding, 1.5 / 3 / 6 Gb/s, out-of-band signals, power states
r.phy.ch: Chapters 2, 3 and 6
r.ff: Connectors and form factors
r.ff.what: 7-pin data connector + 15-pin power connector, eSATA, mSATA, the B and M keys of M.2
r.ff.who: SATA-IO; the M.2 form factor has its own specification from PCI-SIG
r.ff.ch: Chapter 7
:::

The most common confusion sits right here. “M.2 drive” names a form factor, and an M.2 slot can carry SATA or PCIe (Chapter 7). The “AHCI mode” setting in the BIOS names the host interface and has nothing to do with the cable. A SATA SSD and a SATA hard disk use the same commands, the same frames and the same cable, yet what is inside them is completely different (sister essay, <a href='../what-a-drive-is-made-of/#ch2'>Chapters 2</a> and <a href='../what-a-drive-is-made-of/#ch4'>4</a>). One reason SATA has lasted so long is in this table: the two upper layers stayed fixed while the bottom layer changed speed three times, and the operating system hardly had to change.

::: diagram dg-stack keys=dg.stack
cap: Figure 1 · The layers at the two ends of one SATA link (schematic). Each layer speaks to its twin at the other end, but only the physical layer is actually wired. AHCI exists only on the host side: it is the agreement between the operating system and the controller on the motherboard. The three layers in the gold dashed frame are defined by the SATA specification.
aria: Layer diagram (schematic): the host on the left, the drive on the right, each with a command layer, transport layer, link layer and physical layer, matching layer for layer. The host has one more layer, AHCI, which the drive lacks. The transport, link and physical layers are defined by the SATA specification, and only the bottom layer is actually wired, by one pair that sends and one that receives.
host: Host (computer)
dev: Drive
cmd: Command layer: ATA commands (T13)
hci: AHCI: how the OS hands commands to the controller (Intel)
nohci: No such layer on the drive
tr: Transport layer: commands and data packed into FISes
link: Link layer: primitives, frames, CRC, scrambling
phy: Physical layer: differential pairs, speeds, out-of-band signals
peer: Dashed: each layer talks to its twin
nbars: Cyan bar on the left: the host has this layer; violet bar on the right: so does the drive. AHCI is on the host side only.
wire: The real wires: one pair out, one pair in
band: The three layers the SATA spec covers
:::

This table is simplified. The SATA specification also contains an application-layer state machine, port selectors, and a way of carrying SATA commands over a SAS link. These are left out here; the last is covered in <a href='../how-sas-works/#ch7'>chapter 7 of “Why Server Drives Use SAS”</a>. {.take}

## From parallel to serial: 16 wires lose to one pair {#ch2}

::: strings
toc: From parallel to serial
:::

A parallel bus sends 16 bits at once, but 16 wires can never all be equally fast. The faster the clock, the less time is left in each beat for “how far apart the wires are”. Hide the clock inside the data and use a single pair, and that entire term disappears. {.law}

Before SATA, the hard drive was attached by a 40-pin flat ribbon cable (parallel ATA, also called IDE). Sixteen of its wires carried data, and the sender had a separate strobe wire (STROBE). At every strobe edge, the receiver read the levels on all 16 data wires at that instant. To read correctly, the 16 data bits had to be stable before the strobe edge (setup time) and stay stable for a while after it (hold time). The problem is that the 16 data wires and the strobe wire do not travel exactly the same path: the copper, the connector, the circuit-board traces and the chip input capacitance all differ slightly, so some signals arrive early and others late. This difference in arrival time is called **skew**.

The last version of the parallel ATA standard (ATA/ATAPI-7) sets out the arithmetic clearly. Ultra DMA mode 6 sends two 16-bit words every 30 ns ({u6} MB/s), with cables up to 18 inches long, and at least 13.0 ns between strobe edges. Annex E lists the worst-case skew for the whole system. The numbers for each mode are laid out below.

::: diagram dg-wires keys=dg.wires
cap: Figure 2 · Sixteen wires against one pair (schematic, not to scale). A parallel ATA receiver must latch all 16 lines at the instant the strobe changes, and the lines change at slightly different times (red band); that skew comes out of every clock period. SATA has one pair per direction and no separate clock line. The receiver recovers the timing from the data's own transitions, so there is no skew between wires.
aria: Comparison (schematic): on the left, parallel ATA, with 16 data lines and a strobe line between sender and receiver; the transitions on the lines arrive at slightly different times, a difference called skew. On the right, SATA: only two differential pairs between host and drive, one to send and one to receive; the 7-pin data connector reads ground, A+, A−, ground, B−, B+, ground.
pata: Parallel ATA: {n} data lines + strobe
sata: SATA: one pair out, one pair in
snd: Sender
rcv: Receiver
skew: Skew
strobe: STROBE
host: Host
dev: Drive
pairA: Pair A: host sends
pairB: Pair B: host receives
pins: {n}-pin data connector, {g} of them ground
cdr: No clock line: the receiver recovers timing from the data's transitions (CDR)
:::

::: lab ch2-model
model.title: The timing budget of one Ultra DMA beat (ATA/ATAPI-7 Volume 2, Table 51 and Annex E)
model.how: Each row is one Ultra DMA mode, and the full length of the bar is the duration of one beat in that mode. The <span class='cyan'>cyan</span> segment is the setup plus hold time the receiver needs, red is the worst-case skew, purple is the crosstalk ringing that a 40-conductor cable must wait out additionally, and green is the margin left over. Pick a mode, change the cable, then drag the “skew multiplier”: if the wiring is a little worse or a little better, which modes still close?
model.aria: Timing budget bars for seven Ultra DMA modes: setup plus hold, skew and margin as a share of one beat
leg.su: Setup + hold
leg.skew: Worst-case skew
leg.settle: Crosstalk wait on a 40-conductor cable
leg.margin: Margin
ctl.mode: Ultra DMA mode
ctl.cable: Cable
cable.80: 80-conductor
cable.40: 40-conductor
ctl.k: Skew multiplier
read.cyc: One beat (the shortest interval between two strobe edges)
read.used: Setup + hold + skew
read.margin: Margin left
read.rate: Rate of this mode
unit.k: ×{v}
cv.row: Mode {m} · {r} MB/s
cv.forbid: Not allowed on a 40-conductor cable
cv.x: Share of one beat
say.forbid: A 40-conductor cable is limited to mode 2; mode {mode} requires an 80-conductor cable (the extra 40 wires are all grounds, placed between the signal wires to block crosstalk).
say.ok: Mode {mode}: one beat is {cyc} ns, and setup, hold and skew together use {used} ns ({pct}), leaving {margin} ns. At this skew, the fastest mode that closes is mode {fastest}.
say.tight: Mode {mode}: one beat is {cyc} ns, and {used} ns of it is already used ({pct}), leaving only *{margin} ns*. A little more skew and this mode no longer holds; the fastest mode that closes now is mode {fastest}.
say.fail: Mode {mode} does not close: setup, hold and skew need {used} ns, but one beat is only {cyc} ns, over by *{margin} ns*. At this skew the fastest mode that can run is mode {fastest}.
:::

The default mode 6 is the end of the road for parallel ATA. Within a 13.0 ns beat, the sum comes to {u6used} ns, leaving {u6mar} ns; mode 5 leaves {u5mar} ns. Drag the skew multiplier above ×{k6} and mode 6 no longer closes; above ×{k4} the fastest mode left is mode 3. Now the 40-conductor cable: in a 54 ns beat, mode 2 must also wait 22 ns for crosstalk ringing, and the total comes to {u2used40} ns. The extra 40 wires on an 80-conductor cable are all grounds, sitting between every pair of signal wires; that term falls to zero, which is what makes modes above 2 possible. Going any faster means pushing skew lower: shorter cables, more consistent chips, and each step costs more.

SATA took a different approach. It uses one pair to send and one pair to receive (the other three of the seven pins are ground). The sender no longer sends a separate clock. Instead it makes sure the data itself changes often enough, and the receiver’s **clock and data recovery** circuit (CDR) follows those changes and lines up its sampling instant in the middle of each bit. With no second wire there is no skew between wires, so the red segment disappears entirely; with only setup plus hold left, mode 6 could shrink from 13.0 ns to {nosk} ns per beat. The practical numbers are more direct: mode 6 runs each data wire at only {wire} Mb/s, and 16 wires together carry {lines} Mb/s. The first generation of SATA ran one pair at 1500 Mb/s, which after the encoding in the next section works out to exactly {g1} MB/s, faster than the {u6} MB/s of parallel mode 6, and the cable can run to 1 metre and bend easily.

This budget is a rough sum I made by adding several terms from the standard directly. The standard’s own derivation computes setup and hold margins separately at the sender and receiver plugs, so the details differ. The point I want to make is only that “skew eats more than half of the beat”. A serial link has its own budget (jitter, loss, eye opening), but it does not grow with the number of wires, and that budget is not drawn here. The parallel bus on the motherboard (PCI) had another enemy: every added device loads the line and adds reflections; see <a href='../how-a-computer-is-wired/#ch2'>“How the Parts of a Computer Are Wired Together”, Chapter 2</a>. {.take}

## Bits on the wire: why 8 bits become 10 {#ch3}

::: strings
toc: Bits on the wire
:::

A serial pair carries no clock, so the receiver can find its timing only from the 0-to-1 and 1-to-0 transitions. The wire therefore cannot carry too long a run of 0s or 1s, and the count of 1s and 0s must not drift far apart over time. The 8b/10b code uses the 2 extra bits to guarantee both. {.law}

The previous chapter said the CDR lines up its sampling point by following transitions. If the sector being sent is all zeros, the wire carries thousands of bits at a steady low level, the CDR has nothing to follow, and after a while it loses its timing. The second problem comes from the line itself: a capacitor sits between sender and receiver (AC coupling), so if 1s outnumber 0s for a period, the average level of the signal slowly drifts, and the receiver’s threshold for telling 0 from 1 goes wrong with it. The electrical signal is differential: the two wires carry opposite polarities, the swing is 400–600 mV in the first generation (nominal 500 mV), and the receiver looks only at the difference between the two wires, so interference that lands on both wires cancels out.

The 8b/10b code that IBM’s Widmer and Franaszek published in 1983 solves both problems at once. Each byte is split into its low 5 bits and high 3 bits, and each part is looked up in a table and turned into 6 bits and 4 bits. Each code word either has as many 1s as 0s, or has two more of one than the other. Those unbalanced code words each come in a positive and a negative version. The encoder remembers whether 1s or 0s have been ahead so far (this is the **running disparity**, written RD+ or RD−), and the next time it picks the version that pulls the count back. The encoder below uses the two sub-tables in tables 85 and 86 of the SATA specification, and the tests check it one by one: for all 256 bytes, in both RD states, its output matches table 88 of the specification exactly.

::: diagram dg-enc keys=dg.enc
cap: Figure 3 · How one byte becomes 10 bits (the values come from the encoder in the model below, which matches the specification's tables). Some code words in the 5b/6b and 3b/4b tables have as many 1s as 0s, and some differ by two; those that differ come in a plus and a minus version, and the encoder picks one according to whether 1s or 0s are ahead so far (RD+ or RD−). Both versions of D0.0 have five 1s and five 0s, so all-zero data starting from RD− repeats the same pattern.
aria: Encoding diagram: the low 5 bits of the byte 00h pass through the 5b/6b table and become 6 bits; the high 3 bits pass through the 3b/4b table and become 4. Starting from RD− the result is 100111 0100; from RD+ it is 011000 1011. Below is the control character K28.5, whose first 7 bits, 0011111, are the comma pattern.
lo5: Low 5 bits EDCBA
hi3: High 3 bits HGF
t6: 5b/6b table
t4: 3b/4b table
rdm: From RD−
rdp: From RD+
pick: Both rows are the same byte, D0.0: the encoder picks a version by whether 1s or 0s are ahead
k: K28.5 (control character, RD−)
comma: The 7 violet bits are the comma: no data character contains it, so the receiver uses it to find character boundaries
order: Bit a goes on the wire first, j last
:::

::: lab ch3-model
model.title: A real 8b/10b encoder
model.how: Type a few characters into the box (up to 12 bytes), or choose a data pattern. The top shows the bytes sent unencoded, the middle shows them after encoding, and the bottom is the running count of 1s minus 0s (the flatter the better). Turn on “scramble first” to see the extra step SATA takes before sending; choose ALIGN to see the one primitive in the specification that carries a “comma”.
ctl.in: Text to send
ctl.preset: Data
preset.text: Text in the box
preset.zero: All 00
preset.ff: All FF
preset.align: ALIGN primitive ×2
ctl.scr: Scramble first
model.aria: Two waveforms: the raw bytes and the bits after 8b/10b encoding, with a curve of their running count of 1s minus 0s
leg.raw: Unencoded
leg.coded: After 8b/10b encoding
leg.rds: Running count of 1s minus 0s
leg.comma: Comma 0011111 / 1100000
read.rawRun: Longest run of equal bits, unencoded
read.run: Longest run of equal bits, encoded
read.swing: Swing range of the encoded running count
read.comma: Commas in the encoded output
cv.raw: Unencoded (low bit of each byte sent first)
cv.coded: Encoded (abcdei fghj, a sent first)
cv.rds: Running count of 1s minus 0s
unit.bits: {v} bits
say.long: Unencoded, the longest stretch with no transition is {rawRun} bits, and the running count of 1s minus 0s swings across {rawSwing}. Encoded, the longest is only *{run} bits*, and the count stays within a range of {swing}.
say.short: This data already changes often (unencoded, the longest stretch without a change is {rawRun} bits). Encoded, the longest is {run} bits, and the running count swings {swing}. The benefit of encoding only shows clearly with all 00 or all FF.
say.commaK: The comma appears only in K28.5; the receiver uses it to find where each 10-bit character begins.
say.commaNone: No data character contains a comma: 8b/10b is designed to guarantee that.
say.commaOdd: A comma appears here, but not in K28.5, which should never happen.
say.period: The encoded bits repeat every {p} bits. Repeating patterns pile up as spikes in the spectrum, which is exactly what scrambling is there to break up.
say.noPeriod: The encoded bits have no short repeating cycle.
:::

Choose “All 00”: unencoded, the 8 bytes are 64 bits that never change. Encoded, every byte becomes D0.0 (1001110100), with at most 3 bits without a transition, and the count stays in a very small range. This holds for any data: the tests tried every pair of the 256 byte values, and the longest run of equal bits after encoding is 5; for 20,000 random bytes, the running count swings by no more than 6. The price is that only 8 of every 10 bits are data. A 6 Gb/s link carries at most {r3} MB/s of data; 3 Gb/s carries {r2}, and 1.5 Gb/s carries {r1}. Subtracting frame headers, handshakes and alignment as well, <a href='../why-nvme-is-fast/#ch2'>Chapter 2 of the NVMe essay</a> takes the effective ceiling of SATA III as about 552 MB/s; the next chapter works out the wire arithmetic itself.

Two more things. First, with all 00 the encoded pattern repeats the same picture every 10 bits, and repeating patterns show up in the spectrum as sharp spikes that radiate out of the chassis. So before encoding, SATA XORs the data with pseudo-random numbers from a 16-bit linear feedback shift register (polynomial x¹⁶+x¹⁵+x¹³+x⁴+1, seed FFFFh). This is called **scrambling**; turn the switch on and you will see the all-00 pattern become a string of characters with no visible regularity. Second, the receiver does not know at the start where each 10-bit group begins. 8b/10b contains a special pattern, 0011111 (or its inverse 1100000), called the **comma**. It never appears inside any data character, nor at the join between any two data characters; it appears only in control characters such as K28.5. The SATA ALIGN primitive begins with K28.5, and the link inserts a pair of ALIGNs every 256 dwords; when the receiver sees a comma it knows where the character boundary is.

This encoder starts from RD− and draws only the first hundred or so bits. A real link also inserts ALIGNs at both ends and uses CONT primitives to remove repeated primitives. From PCIe 3.0 onward, the much lower-overhead 128b/130b code is used; it needs a stronger scrambler to guarantee transitions, and SATA never went that far. {.take}

## Five frames for one read command {#ch4}

::: strings
toc: Five frames for one read command
:::

A “read 4 KiB” becomes five frames on the wire: the host sends one frame, the drive replies with one frame, then sends three more once it has found the data. The handshakes, checks and alignment between frames add up to only a few microseconds at 6 Gb/s, which is more than a thousand times shorter than the time the drive takes to find the data. {.law}

What runs on the wire is measured in **dwords** (4 bytes, 40 bits after encoding). There are two kinds of dword. **Primitives** begin with K28.3 or K28.5 and are used to say hello, to stop, and to report whether something was received correctly: X_RDY (I have something to send), R_RDY (go ahead), SOF and EOF (start and end of frame), HOLD (wait), R_OK (received, check passed). The other kind is the data dword, which sits between SOF and EOF and forms a **frame**. The lowest byte of the frame’s first dword says which FIS (frame information structure) it is, and the last dword is the CRC-32 check value.

An NCQ read command (READ FPDMA QUEUED) runs roughly like this. The host sends a Register – Host to Device FIS (type 27h, 5 dwords), which carries the opcode 60h, the starting sector, the sector count, and a **tag** from 0 to 31. The drive quickly returns a Register – Device to Host FIS (34h), meaning “received, you may send other commands now”. Then the drive goes to find the data, and the wire is empty during this stretch. Once it has the data, the drive sends a DMA Setup FIS (41h) that tells the host which tag the data that follows belongs to, then the Data FIS (46h), each of up to 8192 bytes. Finally a Set Device Bits FIS (A1h) clears this tag’s bit in the 32-bit SActive register, marking the command complete.

::: diagram dg-fis keys=dg.fis
cap: Figure 4 · One frame on the wire (one cell per Dword, in proportion to Dwords). It starts with SOF and ends with EOF; between them is the FIS, and the last Dword is a CRC-32. The lowest byte of the first Dword says which kind of FIS this is. This one is an NCQ command reading 8 sectors (4 KiB); the byte values come from the frame-building code in the model below.
aria: Frame diagram: a frame is an SOF primitive, a Register Host-to-Device FIS of 5 Dwords, one Dword of CRC and an EOF primitive. The 4 bytes of the FIS's first Dword are the FIS type 27h, 80h (marking a command), the command 60h (READ FPDMA QUEUED) and the low 8 bits of the sector count.
frame: One frame = SOF + FIS ({n} Dwords) + CRC + EOF, 4 bytes per cell
fis: Register Host-to-Device FIS: {n} Dwords
dw0: The 4 bytes of the first Dword (byte 0 is sent first):
b0: FIS type: Register Host-to-Device
b1: Top bit C = 1: this is a command
b2: Command: READ FPDMA QUEUED
b3: Features field: low 8 bits of the sector count
note: The NCQ tag is not here: it sits in the count field of the fourth Dword (0–31)
:::

::: diagram dg-seq keys=dg.seq
cap: Figure 5 · The five frames of one NCQ “read 4 KiB” on the wire (schematic, time not to scale: the wait in the middle is usually far longer than all the frames together). Each frame's type and length in Dwords come from the model below; the handshake before and after each frame is not drawn.
aria: Sequence diagram (schematic, time not to scale): the host sends a Register Host-to-Device FIS (27h, 5 Dwords); the drive answers with a Register Device-to-Host FIS (34h, 5 Dwords); the drive looks for the data while the wire is idle; then it sends a DMA Setup FIS (41h, 7 Dwords), a Data FIS (46h, 1 + 1,024 Dwords) and a Set Device Bits FIS (A1h, 2 Dwords).
host: Host
dev: Drive
h2d: {t} Register FIS · {n} Dwords: READ FPDMA QUEUED, with a tag
d2h: {t} Register FIS · {n} Dwords: accepted, send the next command
wait: The drive looks for the data: the wire is idle
dmas: {t} DMA Setup · {n} Dwords: the data that follows is for this tag
data: {t} Data FIS · 1 + {d} Dwords: 4 KiB of data
sdb: {t} Set Device Bits · {n} Dwords: clear this tag's bit in SActive
:::

::: lab ch4-model
model.title: READ FPDMA QUEUED, step by step
model.how: Step through each frame with “next”, or choose “show all”. Drag the tag and the sector number: the hexadecimal below is the 27h FIS the host really sends, the CRC calculated as the specification describes, and what the wire carries after scrambling. Change the read size to see how the frame count and the share of data change.
model.aria: Sequence diagram: the frames of one NCQ read command between host and device
btn.prev: Previous
btn.next: Next
btn.all: Show all
ctl.tag: Tag (0–31)
ctl.lba: Starting sector number
ctl.size: Amount to read
size.1: 512 bytes
size.8: 4 KiB
size.64: 32 KiB
size.256: 128 KiB
hex.aria: The five dwords of the Register – Host to Device FIS, the CRC, and the values after scrambling
read.frames: Frames
read.dw: Dwords on the wire (including handshakes and ALIGN)
read.us: Time on the wire at 6 Gb/s
read.eff: Share that is data
hex.dw: Dword {i}
hex.f0: Type 27h · C bit · command 60h · low 8 bits of sector count
hex.f1: Sector number bits 0–23 · Device 40h
hex.f2: Sector number bits 24–47 · high 8 bits of sector count
hex.f3: COUNT: tag × 8
hex.f4: Auxiliary field (unused)
hex.scr: After scrambling
hex.sact: Bit cleared in SActive on completion
cv.host: Host
cv.dev: Drive
cv.seek: Drive finds the data
cv.h2d: 27h Register – Host to Device (command)
cv.d2h: 34h Register – Device to Host (received)
cv.dmas: 41h DMA Setup (tag)
cv.data: 46h Data
cv.dataN: 46h Data ×{n}
cv.sdb: A1h Set Device Bits (complete)
cv.dw: {n} dwords
cv.total: {n} dwords in all, with handshakes and ALIGN
step.h2d: *The host sends the command.* It sends X_RDY and waits for R_RDY; then SOF, the 27h FIS of 5 dwords, the CRC, EOF; then WTRM, and waits for R_OK. Tag {tag} is written in the top 5 bits of the COUNT field.
step.d2h: *The drive says “received”.* A 34h FIS with BSY cleared in its status: the host can send the next command straight away, without waiting for this read to finish. This is the start of queuing.
step.seek: *The drive looks for the data.* Only SYNC primitives circulate on the wire. For a hard disk, this stretch means waiting for the head to move over and the platter to turn under it. It is the longest part of the whole command (next chapter).
step.dmas: *The drive names the tag.* The second dword of the 41h DMA Setup FIS holds tag {tag}, and the host controller uses it to find the memory buffer prepared for this command.
step.data: *The data.* One 46h FIS carries up to 2048 dwords (8192 bytes); a larger read is split into several. A pair of ALIGNs is inserted every 256 dwords, and if the host cannot keep up it sends HOLD to make the drive pause.
step.sdb: *Complete.* In the second dword of the A1h Set Device Bits FIS, bit {tag} is 1 ({bit}); when the host sees this it clears the command from SActive. Several commands can be reported complete in the same FIS.
step.all: All five frame types together: one frame for the command, one for the reply, and three once the drive has found the data: naming the tag, sending the data, and reporting completion.
say.small: Reading {kb} KiB: the wire carries {dw} dwords in total, which takes {us} µs at 6 Gb/s, of which {eff} is data. The same drive takes an average of {ms} ms to find a random sector, about {ratio} times the time on the wire.
say.big: Reading {kb} KiB: the wire carries {dw} dwords, {us} µs in all, of which {eff} is data, roughly *{mbps} MB/s*. This is the best case on the wire; it ignores the time the host and the drive spend processing the command internally.
:::

Reading 4 KiB: 5 frames, and including handshakes and alignment {dw4} dwords in total; at 6 Gb/s that occupies the wire for {us4} µs, of which {eff4} is data. Reading 512 bytes, data makes up only {eff1}, and most of it is frame headers and handshakes. Reading 128 KiB, the data is split into 16 data frames, {fr256} frames in all, data makes up {eff256}, and the throughput is roughly {mb256} MB/s. This is the best case on the wire, calculated from the specification: each handshake is taken as a 20-dword round trip from the specification’s example, ALIGNs come as a pair every 256 dwords, and the time the host and drive spend processing the command internally is not counted. SATA SSDs are rated at up to 560 MB/s sequential read (Samsung 870 EVO data sheet), a little below this figure; the gap is the time not counted here. The roughly 552 MB/s used in the NVMe essay is of the same order.

What matters more is the ratio in the sentences above. For a hard disk, a few microseconds on the wire and the ten-odd milliseconds it takes to find the data differ by more than a thousandfold, so link overhead barely registers. For flash, finding the data takes only tens of microseconds, and those few microseconds, along with the overhead on the AHCI side, start to show; that is the story of <a href='../why-nvme-is-fast/#ch1'>Chapter 1 of the NVMe essay</a>. The CRC uses the same 32-bit polynomial as Ethernet with initial value 52325032h; the tests checked every intermediate value step by step against the worked example in Annex A.3 of the specification.

Only reads are drawn here. Writes add a change of direction (when the drive sends a DMA Setup it can set “auto-activate”, and the host starts sending data straight away). Error recovery, the PM Port field for port multipliers, and non-zero buffer offsets are not drawn. The 20-dword handshake is the upper bound for a “literal” implementation of the specification; real chips may be faster. {.take}

## The drive queues for itself: NCQ {#ch5}

::: strings
toc: The drive queues for itself: NCQ
:::

When a hard disk reads a random sector, most of the time goes on waiting: waiting for the head to move over, and for the platter to turn under it. If several commands are waiting at once, doing “the one that is nearest right now” first can double what the same drive delivers each second. {.law}

Picture a conveyor-belt sushi bar with three dishes you want in different places. If the waiter fetches them in the order you ordered, he goes round and round the belt; if he takes the nearest one first, one lap is enough. A hard disk works the same way. At 7200 rpm a turn takes {rev} ms, and on average you wait half a turn, {half} ms. The arm moving from one track to a random other track averages 8.5 ms according to the Barracuda 7200.12 manual, and 1.0 ms between adjacent tracks. How the platter turns and how the head seeks are covered in <a href='../what-a-drive-is-made-of/#ch2'>Chapter 2</a> of the sister essay <a href='../what-a-drive-is-made-of/'>“What a Drive Is Made Of”</a>; here a small model is built just for queuing.

In the parallel ATA era the host gave the drive only one command at a time, and the drive could only do them in order. The 34h “received” FIS from Chapter 4 changed this: once the drive accepts a command, it releases the bus straight away, so the host can keep sending. Up to 32 commands (tags 0–31) can wait inside the drive at once, and the drive decides which to do first and reports each one by its tag when done. This is called **Native Command Queuing** (NCQ). The rule can be simple (by track distance alone), or it can count rotation as well. Jacobson and Wilkes called the latter **shortest access time first** (SATF) in 1991.

::: diagram dg-ncq keys=dg.ncq
cap: Figure 6 · The same three commands done two ways (schematic: rotation only, no seeks; the model below counts both). In arrival order the head often just misses the next target and waits most of a turn; when the drive picks the nearest first, all three fit in one turn. Commands are told apart by tags 0–31, and each bit of SActive stands for one tag.
aria: Comparison (schematic, rotation only): two identical platters with the head at the top and three queued requests, A, B and C. On the left they are served in arrival order, A, B, C, and the platter turns about 1.1 times; on the right the drive first serves whichever reaches the head soonest, C, A, B, about 0.7 of a turn. Below is the 32-bit SActive register, one bit per tag, set for commands not yet finished.
fifo: Arrival order {o}: {d}°, about {r} turns
satf: Nearest first {o}: {d}°, about {r} turns
sact: SActive: {n} bits, one per tag
bit: Set = not finished yet
:::

::: lab ch5-model
model.title: A spinning platter and its queue
model.how: The picture above is slowed down 60 times: the cyan dots are requests waiting in the drive, turning with the platter; the gold square is the head. Choose the queuing rule and the queue depth, and watch how the head picks its next target. The chart below shows reads per second for the three rules at depths 1–32 (4 KiB random reads), and the dot marks the one you have selected now.
model.aria: Top view of a platter: waiting read requests are spread over the turning surface, and the head moves along the radius
ctl.pol: Queuing rule
pol.fifo: First come, first served
pol.sstf: Shortest seek first
pol.satf: Shortest access time first
ctl.q: Queue depth
btn.pause: Pause
model.aria2: Reads per second against queue depth: three curves for first-come-first-served, shortest seek first, and shortest access time first
read.iops: 4 KiB random reads per second
read.seek: Average seek per request
read.wait: Average wait for the platter to turn round
read.p95: Time within which 95% of requests complete
btn.play: Play
cv.done: {n} completed
cv.slow: Slowed 60 times
cv2.x: Queue depth
cv2.y: Reads per second
say.q1: At depth 1 there is no choice, and all three rules give {fifo} reads per second: every read seeks from scratch and then waits half a turn on average.
say.q: At depth {q}: first come, first served gives {fifo} reads per second; counting seek alone gives {sstf}; counting rotation as well gives *{satf}* ({gain} times). The cost is that some requests keep being put off: 95% of requests finish within {p95} ms, against {p95f} ms in order.
:::

In this model, at depth 1 the drive does {q1} reads per second; done in order, it stays at {q1} however deep the queue. With SATF, depth 8 gives {s8}, depth 16 gives {s16}, and depth 32 gives {s32}: more than double the same drive. Choosing by seek alone (SSTF) gives {t16} at depth 16, and the difference from SATF is rotation: the seek is saved, but the drive often just misses the target and waits another half turn or more. For comparison, the Seagate Exos 32 TB (a different drive, from its 2025 data sheet) rates 170 random 4 KiB reads at depth 16. The order of magnitude matches, but that does not test this model. The cost shows in the last reading: at depth 32, 95% of requests take up to {p32} ms to complete, far longer than the {p1} ms at depth 1; requests that keep being passed over wait longer and longer. Jacobson and Wilkes’s remedy is to give extra priority to requests that have waited a long time (they called it aged SATF), and real drive firmware has a similar safeguard.

Why 32? The tag is 5 bits and SActive, which reports completions, is 32 bits wide, so the format stops there; and a hard disk has only one actuator arm, for which 32 commands are plenty to choose from; beyond that the gain shrinks (look at the slope of the curve). NCQ solves the queuing for one arm, not for many CPU cores all stuffing commands in at once. That second problem only becomes serious on flash; see <a href='../why-nvme-is-fast/#ch3'>Chapter 3 of the NVMe essay</a>. Also, average response time equals queue depth divided by reads per second, which is Little’s law, covered in <a href='../why-nvme-is-fast/#ch2'>Chapter 2 of the NVMe essay</a>. The deeper the queue, the more gets done each second, and the longer each individual request waits.

Tuned parameters: the manual gives only adjacent-track and average seek times. The full-stroke seek (16 ms), the boundary between short and long seeks (30% of full stroke), and the inner-to-outer radius ratio (0.45) are my choices. Change the full-stroke seek to 12 or 20 ms, the boundary to 15% or 50%, or the radius ratio to 0.35 or 0.6, and at depth 16 SATF lands between {lo} and {hi} reads per second, and its multiple over first-come order lies between {glo} and {ghi}. The model has no on-drive cache, no read-ahead and no writes, and the time the drive spends processing commands internally is counted as zero. For how elevators decide whom to pick up first, see [[how-elevators-work#ch9|Can an Elevator Fall?, chapter 9]]. {.take}

## Hot plug and power saving: how deep to sleep, how long to wake {#ch6}

::: strings
toc: Hot plug and power saving
:::

A link wastes power even when idle: the transceivers at both ends must keep sending SYNC and stay phase-locked. The deeper the sleep, the more it saves and the slower it is to wake. Whether an idle gap is worth sleeping through depends on whether it is longer or shorter than the break-even time. {.law}

A SATA cable can be plugged in and removed while powered (backplanes are required to support this; the specification does not define hot plug for internal cables). Once connected, the two ends first confirm each other using **out-of-band signals**: bursts of ALIGN separated by silences of different lengths (nominally 106.7 ns or 320 ns), called COMRESET, COMINIT and COMWAKE, and then they negotiate the speed. Power saving also works at this layer. The specification defines three sleep states for the link. **Partial**: the transceivers stay powered, and waking takes no more than 10 µs. **Slumber**: saves more, and waking takes no more than 10 ms. **DevSleep** (added in version 3.2, 2013): the host drives the DEVSLP pin on the power connector high, and the drive can cut power to the entire physical layer; waking takes no more than 20 ms, and once DEVSLP is high it must stay high for at least 10 ms.

A solid-state drive in a laptop spends most of its time waiting: you type, you read a web page, and the drive is touched only every few seconds. The Samsung 870 EVO data sheet gives idle power of 30 mW with device-initiated link power management (DIPM) active, 2.5 mW in DevSleep (for the 250 GB and 500 GB models), and about 2 W while reading or writing. A more-than-tenfold difference in idle power means nothing to a 2 W drive, but on a laptop in standby it decides the battery life.

::: diagram dg-pwr keys=dg.pwr
cap: Figure 7 · The SATA link's three sleep states (exit times are the specification's maxima; the steps show only how deep each sleep is, and power is not to scale). Further right saves more power and wakes more slowly; whether a sleep pays off is the break-even time in the model below.
aria: Step diagram: the link's four states, deeper asleep from left to right: awake; Partial, waking within 10 µs; Slumber, waking within 10 ms; DevSleep, waking within 20 ms, with the host raising the DEVSLP pin and holding it for at least 10 ms.
on: Awake
partial: Partial
slumber: Slumber
devslp: DevSleep
awake: Transceivers keep sending and staying locked
exit: Wakes within {t}
pin: Host raises the DEVSLP pin for at least {t}
axis: Deeper sleep: less power, slower to wake
:::

::: lab ch6-model
model.title: How long an idle gap must be before sleeping pays
model.how: Idle gaps between accesses are drawn at random from an exponential distribution. Drag “average idle” to change its mean (the horizontal axis is logarithmic); choose a sleep state, then drag “wait before sleeping”. The curves show the average power of four approaches at the same access rate (energy spent per idle gap divided by the average gap length), and the dot marks your current choice. Where a curve rises above the “always awake” line, sleeping costs more power than staying awake (anything above 300 mW is clipped off). On waking, the model uses the longest time the specification allows, and counts that period at full power.
model.aria: Average power against average idle time: four curves for always awake, Partial, Slumber and DevSleep
st.on: Always awake
st.partial: Partial
st.slumber: Slumber
st.devslp: DevSleep
ctl.state: State entered when idle
ctl.gap: Average idle
ctl.tau: Wait before sleeping
read.w: Average power
read.save: Saving against always awake
read.lat: Extra average wait per access
read.best: Lowest-power choice at this idle time
unit.now: Immediately
cv.x: Average idle time
cv.y: Average power (mW)
say.on: Always awake: no wait on access, and idle power stays at {W} mW. At an average idle of {gap}, the lowest-power approach is to enter {best}.
say.best: Average idle {gap}: entering {st} averages {W} mW, saving {save} against always awake, the lowest-power option at this idle time; the cost is an extra average wait of {lat} per access.
say.other: Average idle {gap}: entering {st} averages {W} mW, saving {save} with an extra wait of {lat} per access; but at this idle time {best} uses less power.
say.loss: Average idle {gap}: entering {st} actually uses more power (averages {W} mW, {save} more), because the gaps are too short: each wake-up costs more energy than the sleep saves; the extra wait is {lat}.
:::

The break-even time has a simple formula. Waking costs “full power × wake time”, and each second asleep saves “full power − sleep power”; the idle gap at which the two are equal is the break-even point. With the power figures used here, Partial breaks even at {bePartial} µs, Slumber at {beSlumber} ms, and DevSleep at about {beDev} ms. So at an average idle of 1 ms, Partial is the lowest-power choice; past about {xDS} ms, DevSleep takes over, and at an average idle of 1 s it draws only {dev1} mW, saving {devSave1}, but each access waits about {devLat1} ms longer. This is the **break-even time** analysis used in power management. The operating system’s link power policy (ALPM on Linux, AHCI Link Power Management on Windows) chooses among these states, and “wait before sleeping” is its timeout setting.

For a hard disk, the numbers in this chapter barely matter. The Exos 32 TB draws 6.9 W when idle as a whole drive, mostly to keep the platters spinning, and the few tens of milliwatts the link saves are lost in that. Link power saving is designed for flash and laptops.

Tuned parameters: I could not find a data sheet for the idle power of an awake link (150 mW) or for Partial (60 mW), so I chose them. For Slumber I used the 870 EVO’s 30 mW figure for “idle with DIPM on” (the data sheet does not say whether the link was in Partial or Slumber at that point). Halving or doubling the awake power moves the Slumber break-even between {beSlo} and {beShi} ms; halving or doubling Partial’s power moves its break-even between {bePlo} and {bePhi} µs. The point where DevSleep overtakes Slumber ({xDS} ms of average idle here) is sensitive to the awake power too: halving or doubling it moves that point between {xDSlo} and {xDShi} ms, so where one state takes over from the other depends on this tuned value. Wake times are the specification’s upper limits; real drives are usually faster. The time and power of entering sleep itself are not counted. {.take}

## Port multipliers, eSATA, mSATA and M.2: what changed and what did not {#ch7}

::: strings
toc: Port multipliers, eSATA and M.2
:::

A single SATA cable can serve 15 drives, can run out of the chassis for 2 metres, or can become a small card that plugs into the motherboard. The commands, frames and encoding stay the same. What changes is the connector, the cable length, and how many drives can be talking at the same time. {.law}

A **port multiplier** is a chip with one side connected to a SATA port on the host and the other side connected to up to 15 drives. The host writes “to which drive” in the PM Port field of each FIS, and the multiplier passes it on accordingly. What matters is which switching method the host controller supports. **Command-based switching** (CBS): the host can have outstanding commands to only one drive at a time, and to move to the next drive it must wait until all commands to the current one are finished. **FIS-based switching** (FBS): the host can send commands to several drives at once, and whichever drive’s FIS arrives first is served first.

::: diagram dg-pm keys=dg.pm
cap: Figure 8 · A port multiplier (schematic, not to scale). Several drives share one cable to the host; the PM Port field in every FIS says which drive it belongs to. With command-based switching the cable serves one drive at a time; with FIS-based switching, whichever frame arrives first goes first.
aria: Topology (schematic): one SATA port on the host runs over one cable to a port multiplier, which connects several drives, up to 15. Two timelines below: with command-based switching, one drive's commands all finish before the next drive's turn; with FIS-based switching, frames from several drives take turns on the same cable.
host: One SATA port on the host
one: One cable
pm: Port multiplier
drive: Drive {k}
max: … up to {n} drives
field: Each FIS's PM Port field says which drive it is for
cbs: Command-based: one drive's commands all finish before the next drive
fbs: FIS-based: frames from several drives take turns on one cable
:::

::: lab ch7-model
model.title: One port, N drives
model.how: Drag the number of drives, and choose the switching method and the kind of reading. Random reads use the drive model from Chapter 5 (depth 8 per drive, shortest access time first); sequential reads take each drive at the 285 MB/s of the Exos 32 TB data sheet. The red dashed line is the ceiling of this link, taken from the 128 KiB read arithmetic in Chapter 4.
model.aria: Total throughput with one to fifteen drives behind a port multiplier: curves for FIS-based and command-based switching, and the link ceiling
mode.fbs: FIS-based switching
mode.cbs: Command-based switching
leg.cap: Link ceiling
ctl.n: Number of drives
ctl.mode: Switching method
ctl.work: Kind of reading
work.rand: 4 KiB random reads
work.seq: Sequential reads
ctl.link: Link
link.3: 6 Gb/s inside the chassis
link.2: eSATA 3 Gb/s
read.agg: Combined
read.one: One drive alone
read.cap: Link ceiling
unit.iops: {v} per second
cv.x: Number of drives
cv.yseq: MB/s
cv.yrand: Reads per second
say.seqCbs: Command-based switching: only one drive reads at a time, so with {n} drives attached the combined figure is still {mbps} MB/s.
say.seqFbs: FIS-based switching, {n} drives reading together: combined {mbps} MB/s, not yet at the {link} ceiling of {cap} MB/s.
say.seqCap: FIS-based switching, {n} drives together want {demand} MB/s, but the {link} offers only *{cap} MB/s*: the link is the bottleneck, and the extra drives simply queue.
say.randCbs: Command-based switching: the host must wait for all 8 commands to one drive to finish before moving to the next. The queue keeps running shallower, and the combined {iops} reads per second is less than the {one} that one drive achieves holding depth 8 throughout.
say.randFbs: FIS-based switching: {n} drives each queue on their own at the same time, and the combined total is *{iops} reads per second*, {one} per drive. For random reads the link is far from full, so the number of drives is the multiplier.
:::

For sequential reads the two switching methods differ most. With FIS-based switching, two Exos drives together reach {two} MB/s, and a third hits the wire ceiling of {cap3} MB/s; with command-based switching it is always the speed of one drive. For random reads the difference lies elsewhere: command-based switching does not merely mean only one drive works at a time. The host must also empty that drive’s queue before it can switch, and the Chapter 5 curve shows that a shallower queue is slower. So the combined total is {cbs} reads per second, less than the {one} from one drive with a full queue; with FIS-based switching, four drives give {fbs4}. A few other variants:

::: html ch7-html
th.name: Name
th.same: Same as SATA inside the chassis
th.diff: Different
r.esata: eSATA
r.esata.same: Commands, frames, encoding and AHCI are all the same
r.esata.diff: The external connector is sturdier and shielded, and the cable runs up to 2 m (1 m inside the chassis); the specification defines external electrical characteristics only up to 3 Gb/s (“Gen3i is not defined for eSATA”), and does not supply power
r.msata: mSATA
r.msata.same: One SATA link, with exactly the same protocol
r.msata.diff: A small card defined in version 3.1 (2011). It borrows the mini-PCIe form factor and slot, but the signals are SATA; plugging it into the wrong slot does not work
r.m2: M.2 (B key or M key)
r.m2.same: If it is a SATA card: one SATA link, the same protocol, the same speed ceiling
r.m2.diff: Added to the specification in version 3.2 (2013). The same M.2 slot can take SATA or PCIe (B key: 1 SATA link or 2 PCIe lanes; M key: 1 SATA link or 1, 2 or 4 PCIe lanes), and both the drive and the motherboard must support the same one
:::

So the answer to “are all M.2 drives NVMe?” is no. M.2 is a form factor and slot. An M.2 card that runs SATA is limited to 6 Gb/s, just like an ordinary 2.5-inch SATA drive; only cards running PCIe/NVMe escape that limit. Check whether the specification sheet says “SATA 6Gb/s” or “PCIe 4.0 ×4, NVMe”, not what the card looks like.

In the port multiplier model, the forwarding delay of the multiplier itself and the time the host controller takes to switch context are counted as zero; random reads treat each drive as an independent Chapter 5 model. A real command-based switching host may also stop refilling a drive’s queue before it is empty, and the exact behaviour is decided by the driver. {.take}

## Why it stopped at 6 Gb/s {#ch8}

::: strings
toc: Why it stopped at 6 Gb/s
:::

The speed at which a hard disk reads data off its platters is set by the rotation speed and by how many bits are packed into each turn. For twenty years it has never caught up with 6 Gb/s. What caught up was flash, and SATA-IO chose to let flash run over PCIe instead. {.law}

The 2003 SATA 1.0a specification says on its first page that it is meant to last “about 10 years”, and it expected the third generation (6 Gb/s) to arrive in mid-2007. In fact the 3.0 version came in June 2009. No fourth speed followed: the latest revision, 3.5a (2021), still defines only 1.5, 3.0 and 6.0 Gb/s. On 9 August 2011, SATA-IO announced the next step, **SATA Express**: it would keep SATA’s software but run physically over PCIe lanes, targeting 8 and 16 Gb/s. It entered version 3.2 (2013), was marked obsolete in version 3.4 (2018), and almost no products shipped. The reason hard disks did not hurry is below.

::: lab ch8-model
model.title: How far the outer edge of a hard disk’s read speed is from 6 Gb/s
model.how: Start from the Exos 32 TB (7200 rpm, 285 MB/s at the outer edge), then change the speed and the areal density multiple. The two vertical lines are the wire ceiling of a 3 Gb/s link like eSATA (the Chapter 4 arithmetic), and the 560 MB/s rated for a SATA SSD. The last switch is the multiple shown in Western Digital’s “high-bandwidth” technology demonstration.
model.aria: A horizontal bar: the sustained read speed at a hard disk’s outer edge, compared with the 3 Gb/s link ceiling and the 560 MB/s position
ctl.rpm: Rotation speed (rpm)
ctl.d: Areal density multiple
ctl.hbd: Parallel multi-head reading
hbd.1: None
hbd.2: ×2 (demonstrated)
read.od: Sustained read speed at the outer edge
read.share: As a share of 560 MB/s
read.need: Areal density multiple needed at this speed to reach 560 MB/s
unit.x: ×{v}
cv.gen2: 3 Gb/s link
cv.ssd: SATA SSD 560
cv.x: Sustained outer-edge read speed (MB/s)
say.under: At {rpm} rpm the outer edge gives {od} MB/s, which is {share} of 560 MB/s. To catch up, density alone would need to be {need} times today’s.
say.over: At {rpm} rpm the outer edge gives *{od} MB/s*, which exceeds the 560 MB/s that SATA SSDs already reach: at this point, 6 Gb/s really does constrain a hard disk.
:::

How fast a hard disk reads is simply how many bits per second pass under the head: rotation speed times the bits on one turn. Areal density is “how dense along a track” times “how dense from track to track”. If both grow together, the bits on one turn grow only with the square root of the areal density. So capacity has gone up by tens of times while speed has gone up only a few times. The 7200 rpm Exos 32 TB reads 285 MB/s at its outer edge, about half of 560 MB/s; catching up on density alone would need {need} times today’s. Seagate says its goal is to take each platter from 3–4 TB to 10 TB (a company claim), and by the square-root rule the outer edge would then reach only about {od10} MB/s, still short. Rotation speed does not help either: a 15,000 rpm drive at the same density would give {od15} MB/s, but such drives use smaller platters and are actually slower in practice, and they are now rare.

So 6 Gb/s has always been enough for hard disks, but around 2010 it became a limit for flash: the 560 MB/s rated for the 870 EVO already sits against the wire arithmetic. SATA-IO did not create a native 12 Gb/s SATA; it let flash run directly over PCIe. As for why 12 Gb/s was never done, I found only press-release phrases such as “cost-effective” and “able to reuse PCIe 3.0”, and no official explanation for dropping 12 Gb/s. Flash later moved to NVMe rather than SATA Express, and that is the story in <a href='../why-nvme-is-fast/#ch2'>Chapters 2 and 3 of the NVMe essay</a>. The only thing that could push a hard disk back up against 6 Gb/s is a drive reading with several head sets at once: turn on the last switch, and 2× parallelism takes the outer edge to {hbd2} MB/s, above 560.

The rule “read speed ∝ square root of areal density” assumes track density and linear density grow in the same proportion. In practice the two ratios keep changing (shingling and HAMR mainly raise track density). The inner-zone read speed is roughly half the outer zone’s; only the outer zone is considered here. {.take}

## Where things stand (as of November 2026) {#ch9}

::: strings
toc: Where things stand
:::

SATA’s specification has had no new version in five years, and no new speed. It is still alive because the largest hard disks in data centres still use it, and a hard disk’s read speed is still a factor of two below 6 Gb/s. {.law}

The facts below are dated, and their sources are listed in BRIEF.md. They fall into three groups: what is fixed in the specification; what has been built and shipped; and what companies have claimed but not yet delivered.

### Already in the specification {#h.est .sub3}

- The latest SATA specification is **3.5a**, approved on 2 March 2021. It changed only wording (replacing “master/slave” with other terms); its substance is the 3.5 version of 1 July 2020. As of November 2026, the latest version available from the SATA-IO website is still 3.5a. {#e1}
- It defines only the speeds 1.5, 3.0 and 6.0 Gb/s. SATA Express was marked obsolete in version 3.4 (2018). NCQ allows up to 32 tags and port multipliers up to 15 drives; neither has changed since the 2.5 version merged the specifications in 2005. {#e2}
- The Open Compute Project (OCP) has an NVMe hard-drive specification, revision 1.0b, dated 20 April 2023, under which hard disks can also speak NVMe directly. The specification exists; I have not verified how many products have shipped to it. {#e3}

### Already delivered {#h.demo .sub3}

- Seagate Exos 32 TB (data sheet DS2045.4, November 2025): **SATA 6Gb/s**, 7200 rpm, 285 MB/s at the outer edge, 170 reads per second for 4 KiB random reads at depth 16, 3 TB per platter. This is the largest hard disk whose interface I could confirm as SATA from its data sheet. {#d1}
- On 3 March 2026 Seagate announced that its highest-capacity drive, the 44 TB HAMR Mozaic 4+, had begun volume shipments to two hyperscale cloud providers. The press release does not state the interface. {#d2}
- Western Digital began shipping its largest 40 TB ePMR-plus-shingled (UltraSMR) hard drive in the quarter ending 3 July 2026 (according to StorageReview’s report of August 2026); the interface is likewise not stated. {#d3}

### Claimed by companies, not yet delivered {#h.claim .sub3}

- Western Digital: a 44 TB HAMR drive “on schedule for the first half of 2027”; on its roadmap, 60 TB in 2028 and 100 TB in 2029. {#c1}
- Western Digital’s “high-bandwidth hard drive” technology: a 2× throughput has been demonstrated, with a target of 8× by 2030; there is also a second independent actuator arm (Dual Pivot), targeted for 2028. If delivered, as Chapter 8 noted, 2× is already above the 560 MB/s that SATA SSDs reach. {#c2}
- Seagate: take each platter from 4 TB to 10 TB, and reach 100 TB per drive. {#c3}

For SATA to take its next step, one of the following has to come true: a hard disk’s throughput per drive doubles (multiple actuator arms or multi-head reading), and data centres are still willing to do that without switching to the SAS or NVMe interface. Conversely, if NVMe hard drives ship in volume, SATA’s last stronghold in the data centre will also loosen. I make no prediction on either.

The facts in this chapter will go out of date. Most news about hard disk shipments does not state the interface, and I found no verifiable statistic for “nearly all large hard disks are SATA”, so I have not written that claim. {.take}

## Three questions for a spec sheet {#ch10}

::: strings
toc: Three questions for a spec sheet
:::

When you see a drive’s specification, first separate which layer each figure belongs to, then ask whether the bottleneck is the medium or the wire, and finally check the queue depth at which that figure was measured. {.law}

{.plain .qs}
1. **Which layer does this word refer to?** “M.2” is a form factor, “SATA 6Gb/s” is the wire, “NVMe” is the command and host interface, and “AHCI” is the way the motherboard side is driven. An M.2 slot can carry SATA (Chapter 7); the AHCI setting in the BIOS has nothing to do with the wire (Chapter 1). {#q1}
2. **Is the bottleneck in the drive or on the wire?** For a hard disk’s random reads, finding the data takes over ten milliseconds, while the wire takes only microseconds (Chapter 4), so no change of interface would help. For a hard disk’s sequential reads, the outer edge gives only half of 6 Gb/s (Chapter 8). Only a SATA SSD’s sequential reads hit the ceiling of the wire. When a portable hard drive is slow, the cause is often one more layer down: the USB bridge in the middle (<a href='../how-usb-drives-talk/#ch6'>“Why a USB Drive Never Hits Its Label”, Chapter 6</a>). {#q2}
3. **At what queue depth was that per-second figure measured?** The same hard disk at depth 1 and at depth 32 differs by more than a factor of two in this model (Chapter 5). Random-read figures on a spec sheet are usually labelled “QD16” or “QD32”, and your own workload may not be that deep. {#q3}

Back to the opening question: SATA has lasted over twenty years because it separated the *wire* from the *language*. Parallel ribbon cables ran into skew; a serial pair hides the clock inside the data, and the same wire went from 1.5 Gb/s to 6 Gb/s; ATA commands and AHCI meant the operating system barely had to change; NCQ let one actuator arm see 32 commands at once; and the hard disk itself, rotation speed times density, has not caught up with 6 Gb/s in twenty years. It stopped not because the wire reached a physical limit, but because the fastest kind of drive (flash) took another route. {#sum .sum tag=div}

Read on: <a href='../why-nvme-is-fast/'>“Why NVMe Is So Fast”</a> explains why flash left SATA and AHCI behind. The sister essay <a href='../what-a-drive-is-made-of/'>“What a Drive Is Made Of”</a> covers platters, flash cells and the whole interface map; <a href='../how-sas-works/'>“Why Server Drives Use SAS”</a> covers why a SAS bay takes SATA drives, dual ports and end-to-end protection; <a href='../how-usb-drives-talk/'>“Why a USB Drive Never Hits Its Label”</a> covers USB portable drives and the bridge chip inside the enclosure; <a href='../storage-over-a-network/'>“Drives Across a Wire”</a> covers networked storage: NAS, iSCSI, Fibre Channel and NVMe-oF. {#links style="margin-top:2em"}

::: footer
**Sources.** Serial ATA Revision 3.5a Gold (SATA-IO, 2021-03-02): revision history, Table 1 (cable lengths), Table 5 (connector pins), Tables 52 and 54 (rates, swing), Table 76 (out-of-band signals), Tables 78 and 79 (power states and DevSleep limits), Tables 85, 86, 88 and 89 (8b/10b), Tables 92 and 93 (primitives), §9.6 and Annex A (CRC, scrambling and their examples), §10.5 (FIS formats), §13.6 (NCQ), §16.7 (port multiplier switching methods). Serial ATA 1.0a (2003-01-07). ATA/ATAPI-7 Volume 2 Revision 4b (T13/1532D, 2004): Table 51, Annex E. Intel’s AHCI 1.0 press release (2004-04-13) and the AHCI 1.3.1 page. A. X. Widmer and P. A. Franaszek, IBM J. Res. Dev. 27:440 (1983). D. M. Jacobson and J. Wilkes, HPL-CSP-91-7 (1991). L. Benini et al., IEEE TVLSI 8:299 (2000). Seagate Barracuda 7200.12 product manual revision H; Exos data sheet DS2045.4; Samsung 870 EVO data sheet 1.1. News sources for the frontier chapter are listed in BRIEF.md.

Written by an AI. The models are simplified, and the document marks which parameters were tuned. This is not a purchase recommendation.
:::
