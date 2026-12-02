---
lang: en
title: How a Network Card Moves Packets · a long essay you can play with
desc: A 400G network card receives more than thirty million packets a second, about thirty nanoseconds each, less than one memory access. How does it move them from the fibre into the memory of the right program with the CPU hardly involved? Ten hands-on models: one Ethernet frame and its check sequence, the time per packet at line rate, why descriptors are fetched ahead, whether PCIe can carry 400G, the Toeplitz hash behind RSS, how a few big flows skew the queues, how much CPU segmentation and receive offloads save, why DDIO leaks, how many bytes belong in the transmit ring, how many cores the kernel stack, XDP and DPDK need, and ECMP versus packet spraying in a training cluster.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.ns: {v} ns
u.us: {v} µs
u.ms: {v} ms
u.cyc: {v} cycles
u.pct: {v}%
u.mpps: {v} Mpkt/s
u.gbps: {v} Gb/s
u.gbpsSpeed: {v}G
u.bytes: {v} bytes
u.kb: {v} KB
u.mib: {v} MiB
u.mb: {v} MB
u.cores: {v} cores
u.x: {v}×
u.cpb: {v} cycles/byte
u.slots: {v} slots
u.none: —
:::

# How a Network Card Moves Packets {#hero}

::: strings
kicker: Computing · Systems · a long essay you can play with
:::

A 400G network card receives more than thirty million packets a second, about thirty nanoseconds each, less than one memory access.<br>How does it move them from the fibre into the memory of the right program, with the CPU hardly involved? {.sub}

We follow one packet from start to finish. First the parts inside the card, what an Ethernet frame looks like, and how much time each packet gets at line rate. Then the receive path: the card gets the addresses of empty buffers in advance, writes the packet into memory by DMA itself, and then tells the driver. How many extra bytes PCIe must pay for each packet. How dozens of queues use a hash to hand packets to dozens of cores. Which jobs the card can take over (checksums, segmentation, merging). Whether a packet is written into the cache or into memory. Why the transmit ring must never be filled to the brim. And three bolder routes: XDP, which handles packets in the driver; DPDK, which bypasses the kernel altogether; and RDMA, which writes straight into another machine's memory. Last come the cards in AI training clusters, and the frontier as of November 2026. **Every model is a scaled-down version of something real**: Ethernet frame checks computed to IEEE 802.3, Toeplitz hashes checked against Microsoft's published test vectors, PCIe bytes counted from the formulas in the papers, a cache simulation with LRU replacement, and a transmit queue advanced step by step in time. {.lead}

An AI wrote this page. The rules come from primary sources (public summaries of the IEEE 802.3 frame format, Microsoft's RSS documentation and test vectors, the Linux kernel documentation on scaling, segmentation offloads, XDP and AF_XDP, and the NVIDIA NIC manuals). The measurements come from several papers (Neugebauer et al., SIGCOMM 2018; Høiland-Jørgensen et al., CoNEXT 2018; Farshin et al., USENIX ATC 2020; Cai et al., SIGCOMM 2021), with the source and date given for each. **Measurements from different years and different machines can only be compared by order of magnitude**. Values marked “tuned parameter” were chosen so the models could compute; the text says how far the conclusion moves when each one doubles. {.note}

## What is inside a network card {#ch1}

::: strings
toc: What is inside a network card
:::

A network card is not a cable plugged into the motherboard. It is a small machine of its own: at one end it turns light or electricity back into bits; in the middle it recognizes frames and decides which queue each one belongs to; at the other end it acts as the master, writing data into host memory over PCIe by itself. The CPU sees it only at the very end. {.law}

A building's mailroom gets a van full of mail and does not phone each resident down for every letter. The sorters tip the bags out, read the addresses, throw away misdelivered items, sort the rest into floor cubbies, and send each cubby up on schedule. A network card does the same thing, only tens of millions of times a second. <a href='../how-the-os-talks-to-hardware/'>“How the OS Talks to Hardware”</a> covered, from the kernel's side, how devices call the CPU and how data gets into memory without passing through the CPU; this essay takes the card's side.

From the wire inward, the first stop is the **physical layer (PHY)**. Behind the optical module or copper port is a set of SerDes (serializer / deserializer) blocks, which turn tens of billions of symbols a second back into bits. Each lane of 400G Ethernet uses four-level PAM4 modulation (for why four levels can double the rate, see <a href='../how-pcie-works/#ch9'>chapter 9 of “Why PCIe Keeps Doubling”</a>). Errors on the line are frequent enough that forward error correction (FEC) is required, and the physical coding sublayer (PCS) then stitches the data from several lanes back into one bit stream. The second stop is the **MAC**: it finds where each frame starts and ends, checks the frame check sequence at the tail, and throws the frame away if it is bad. The third stop is **parsing and filtering**: it reads the addresses, the VLAN, the IP and TCP headers, and decides whether the frame is wanted and which queue it goes to. Modern cards also have a programmable flow table here. Last come the **queues and the DMA engine**, plus a **PCIe endpoint**: the card can start reads and writes over PCIe on its own, writing packets straight into host memory.

::: diagram dg-nic keys=dg.nic
cap: The stations a packet passes from the wire to the host. Green is parts inside the card, purple is the two kinds of connection (the wire and PCIe), and cyan is the host. Schematic, not to scale.
aria: Diagram of the parts of a network card, from fibre to PCIe: physical layer, MAC, parsing and filtering, queues and DMA engine, PCIe endpoint, host memory
wire: Fibre or copper
phy: PHY: SerDes, PCS, FEC
mac: MAC: find frame edges, check FCS
parse: Parsing and filtering: addresses, VLAN, flow table, RSS
queues: Receive and transmit queues
dma: DMA engine: descriptors, read and write host memory
pcie: PCIe endpoint
host: Host: memory, CPU, driver
line: Wire side
hostside: Host side
:::

The whole problem of this essay sits in the rightmost step of the figure. On the wire, a packet arrives every thirty nanoseconds, while a PCIe read of host memory takes more than half a microsecond, and the CPU needs hundreds of nanoseconds to a few microseconds per packet. The card keeps up for three reasons: **it prepares early** (the buffer addresses are already in hand), **it pipelines and runs in parallel** (hundreds of packets are in flight at once, and dozens of queues each run their own course), and **it avoids calling the CPU** (whatever the card can finish itself is never handed up). The following chapters take them one at a time.

This chapter has no model. The division in the figure is logical: real chips put the MAC, parsing and queues on the same piece of silicon, some with a set of Arm cores as well (the DPU in chapter 11); optical modules may also be packaged together with the switch chip (chapter 13). {.take}

## One Ethernet frame, and the time per packet {#ch2}

::: strings
toc: One Ethernet frame, and the time per packet
:::

An Ethernet packet is called a frame. The shortest is 64 bytes and the longest 1518 bytes (not counting tags); on the wire each frame also takes 20 extra bytes of preamble and gap. The faster the link and the shorter the frame, the less time each packet gets: at 400G running flat out with the shortest frames, a packet arrives every {ns64} ns. {.law}

The throughput of a highway toll booth depends not on how wide the road is but on how long each car stops. The smaller and more numerous the cars, the less time the toll collector has for each one. A network card is the same: at the same 400 Gb/s, full of large frames it handles {ppsTop} million packets a second, and full of small frames {pps64} million.

The frame format has not changed in decades (IEEE 802.3). It starts with a {ePre}-byte preamble and a {eSfd}-byte start-of-frame delimiter, which let the receiver lock onto the clock. Then come {eMac} bytes of destination address and {eMac} bytes of source address; an optional {eVlan}-byte 802.1Q tag (VLAN); a {eType}-byte type field (0x0800 is IPv4, 0x86DD is IPv6); {eMin} to {eMax} bytes of data, padded up to {eMin} bytes if shorter; and finally a {eFcs}-byte frame check sequence (FCS), a 32-bit CRC. Frames are separated by at least {eIfg} bytes of idle time. So from the destination address to the FCS a frame is at least {eMinF} bytes, and on the wire it takes {wire64} bytes.

::: diagram dg-frame keys=dg.frame
cap: The fields of one Ethernet frame. The MAC's frame length runs from the destination address to the FCS ({eMinF} to 1518 bytes); the preamble, start delimiter and gap take another 20 bytes on the wire. Widths are schematic, and the data field is drawn short.
aria: Diagram of the fields of an Ethernet frame and their byte counts
pre: Preamble
sfd: SFD
dst: Destination address
src: Source address
type: Type
tag: VLAN tag
data: Data
fcs: FCS
ifg: Gap
b.pre: {ePre}
b.sfd: {eSfd}
b.mac: {eMac}
b.type: {eType}
b.data: {eMin}–{eMax}
b.fcs: {eFcs}
b.ifg: {eIfg}
bytes: bytes
span: Frame: {eMinF}–1518 bytes (+{eVlan} with a VLAN tag)
crc: The FCS covers this span
:::

This is how the FCS is made. Treat everything from the destination address to the last data byte as one very long binary number, divide it by a fixed 33-bit polynomial (0x04C11DB7), invert the remainder, and append it to the frame. The receiver does the same arithmetic, and if the result does not match, a bit flipped somewhere along the way, so the whole frame is discarded. In the model below there is a real frame; set it to the shortest, 64 bytes with no tag, and its FCS is {fcs64}.

::: lab ch2-model
model.title: The bytes of one frame, and the time per packet at line rate
model.how: The top half shows the bytes of a real frame: tick “flip one bit on the way” and watch the check value the receiver computes change completely. The bottom half chooses the link speed and frame size, and shows how many packets arrive each second, how many nanoseconds each one gets, and how many cycles a 3 GHz core can spend on it.
hex.aria: The hexadecimal bytes of one Ethernet frame, coloured by field
ctl.vlan: With VLAN tag
ctl.flip: Flip one bit on the way
read.fcs: FCS computed by the sender
read.rx: Computed by the receiver
ctl.speed: Link speed
ctl.size: Frame length (address to FCS)
read.pps: Packets per second
read.ns: Time per packet
read.cyc: Cycles per packet on a 3 GHz core
read.eff: Share of the wire used for data
hex.more: …{n} more bytes…
res.ok: Match, accept
res.bad: Mismatch, drop
say.fcsOk: The check value the receiver computes matches the one at the tail, so the frame is accepted.
say.fcsBad: Flip a single bit and the CRC the receiver computes is entirely different from the one at the tail. The MAC drops the frame at once and logs one CRC error in its statistics. The CPU never learns the packet came.
say.tiny: {speed} at line rate with {size}-byte frames: a packet every {ns}, and a 3 GHz core gets only {cyc}, not even enough for one L3 cache access (a few dozen cycles). Packet rates like this can only be handled by spreading the work over pipelines in the card and dozens of cores.
say.short: A packet every {ns}, shorter than one memory access (from {dram} ns). One core handling them one after another cannot keep up.
say.mid: A packet every {ns}, and a core has {cyc}. A fast protocol stack can just about keep up, with no margin.
say.long: A packet every {ns}, and a core has {cyc}: one core is enough.
:::

At the default 400 Gb/s with 1518-byte frames: {ppsTop} million packets a second, one every {nsTop} ns, and a 3 GHz core gets only {cycTop} cycles. A DRAM access on today's processors takes {dramLo} to {dramHi} ns (see <a href='../how-cpu-caches-work/#ch1'>chapter 1 of “How a CPU's Three Levels of Cache Work”</a>), so the time per packet is shorter than one memory access. With 64-byte frames it is {pps64} million packets a second, each {ns64} ns and {cyc64} cycles, and {perDram64} packets arrive in the time of one DRAM access. On the wire only {eff64} is used for data. A 1518-byte frame takes {wire15} bytes on the wire, of which {eff15} is data. With 9018-byte jumbo frames the rate falls to {pps9k} million packets a second, {ns9k} ns each. At 800G with small frames at line rate it is {pps800} million a second, {ns800} ns each. For comparison, 10G at line rate with small frames is {pps10} million a second, a figure that networking people often cite as the benchmark for “line rate.”

The model charges a fixed 20 bytes per frame for the preamble and gap, which is the usual line-rate arithmetic. High-speed Ethernet PHYs have further overhead in the coding layer (such as 64b/66b-style coding and FEC), but it sits outside the quoted rate and does not use up the 400 Gb/s. Real traffic is rarely all one frame size. {.take}

## The road a received packet takes {#ch3}

::: strings
toc: The road a received packet takes
:::

The packet has not arrived yet, but the card must already know where it will be written. The driver writes a batch of free buffer addresses into descriptors in a ring in memory ahead of time, and the card fetches them early. Each fetch waits one PCIe round trip, so hundreds of descriptors must be fetched while traffic is in flight. That is Little's law at work. {.law}

The plates in a restaurant kitchen must be set out before the dish leaves the pass; by the time it is ready, it is too late to fetch plates from the washing room. The card's receive ring is that stack of plates. The driver allocates buffers, writes their addresses into a circle of descriptors, and then writes a card register to say “refilled up to this slot.” (For where the ring and the doorbell come from, see <a href='../how-the-os-talks-to-hardware/#ch7'>chapter 7 of “How the OS Talks to Hardware”</a>.)

What happens after a packet comes in, in order: the MAC receives a frame and checks its FCS. The filter looks up addresses and the flow table, computes the RSS hash and picks a queue (chapter 5). The card takes the next buffer address from the descriptors it has already fetched for that queue. The DMA engine writes the packet there, a string of PCIe writes with no reply to wait for. The descriptor is then written back, marked with the length, the hash, the checksum result and “used.” Finally an MSI-X interrupt is sent according to the interrupt coalescing rules, or the driver finds the packet itself when it polls. (For interrupts and NAPI, see <a href='../how-the-os-talks-to-hardware/#ch6'>chapter 6 of “How the OS Talks to Hardware”</a>.)

::: diagram dg-rx keys=dg.rx
cap: The seven steps for receiving one packet. The descriptor in step 3 was fetched in advance in a batch (chapter 3), and steps 4 and 5 are PCIe writes that need no reply. Schematic.
aria: Diagram of the order for receiving one packet, from the wire through the MAC, filtering, descriptor fetch, DMA write of the data, descriptor write-back, and then interrupt or polling
l.nic: Card
l.mem: Host memory
l.cpu: Driver / CPU
s1: Frame enters MAC, FCS checked
s2: Filter, compute RSS hash, pick queue
s3: Take the next descriptor already fetched
s4: DMA the packet data into the buffer
s5: Write back descriptor: length, hash, check, used
s6: MSI-X interrupt, or wait for polling
s7: Hand to the stack, refill buffer, write tail pointer
:::

The trouble is at step three. The descriptor lives in host memory, so the card must issue a PCIe read and wait for the data to come back. In 2018 Neugebauer et al. measured 64-byte DMA reads on a Xeon E5: fastest {rdMin} ns, median {rdMed} ns, slowest {rdMax} ns. In that time, several hundred packets have already arrived on a 400G wire. Little's law says: the number in flight equals the arrival rate times the time each one must wait.

::: lab ch3-model
model.title: How many descriptors to fetch ahead
model.how: Choose the link speed and frame size, then how many descriptors each PCIe read brings back, the most reads the card can have outstanding at once, and how long a read takes. Look at how many descriptors must be in flight, and whether the limit on outstanding reads is high enough.
ctl.batch: Descriptors per read
ctl.out: Most reads outstanding at once
ctl.lat: One PCIe read round trip
lat.min: fastest {v} ns
lat.med: median {v} ns
lat.max: slowest {v} ns
read.need: Descriptors that must be in flight
read.reads: Reads that must be outstanding at once
read.max: Packet rate the read limit can sustain
read.frac: Share of line rate reached
say.easy: It needs {need} descriptors in flight, with {reads} reads outstanding at once. A limit of {out} reads can sustain {max}, well above the {pps} on the wire.
say.ok: It needs {need} descriptors in flight, with {reads} reads outstanding at once. A limit of {out} reads is just enough (it can sustain {max}).
say.short: It needs {reads} reads outstanding at once, but the limit is only {out}: descriptors are fetched fast enough for only {frac} of the wire rate. Once the buffers run out, later packets can only be dropped. The fixes are to fetch more descriptors per read, or to allow more reads outstanding at once.
:::

The default is 400G at line rate with 64-byte frames, 8 descriptors per read, and a round trip at the median of {rdMed} ns. Then {pfNeed} descriptors must be in flight, which means {pfReads} reads outstanding at once. With the limit set to {pfOut} reads, the most it sustains is {pfMax} million packets a second, only {pfFrac} of line rate. Fetching one descriptor at a time, the same limit covers only {pf1Frac} of line rate. At 1518-byte frames, only {pfNeed15} descriptors need to be in flight. Each PCIe read request carries a tag, which is how the returning data is matched up, and the number of tags is the hard limit on how many reads can be outstanding (for tags, see <a href='../how-pcie-works/#ch3'>chapter 3 of “Why PCIe Keeps Doubling”</a>). So cards fetch descriptors in batches, well ahead of time, and write them back in batches too.

The model covers only the descriptor fetch. The packet data is a PCIe write: it is sent without waiting for a reply, so it takes no read slot, but it does take bandwidth, which the next chapter works out. The round-trip time comes from a measurement on a 2018 server, taken with a programmable card (NFP-6000); other cards and processors will differ. With the IOMMU enabled, or with the descriptors in memory on another socket, it is longer still (the same paper measured about {remote} ns more for remote memory). {.take}

## Does PCIe have room {#ch4}

::: strings
toc: Does PCIe have room
:::

Each packet costs more on PCIe than its own bytes. The data is split into TLPs, each TLP adds twenty-odd bytes of header, and fetching and writing back descriptors each take TLPs of their own. The smaller the packet, the larger the share of overhead. At 400G running flat out with small frames, a PCIe 5.0 ×16 link cannot carry the traffic. {.law}

When you ship parcels, a postcard costs about as much as a book, because most of the money goes on the label, the sorting and the loading. PCIe works the same way. Neugebauer et al. gave a model that counts bytes from the specification: a write (MWr) adds {mwrH} bytes beyond its data (2 bytes of framing, 6 bytes of data link layer header, 4 bytes of common header and 12 bytes of write request header, with 64-bit addresses); a read request (MRd) is also {mwrH} bytes; a completion carrying data (CplD) adds {cplH} bytes; and data larger than the maximum payload size (MPS) must be split across several TLPs. For the TLP format, see <a href='../how-pcie-works/#ch3'>chapter 3 of “Why PCIe Keeps Doubling”</a>.

They also listed what a simple card does to receive one packet: the driver writes the tail pointer (a 4-byte write), the card reads the descriptor (a 16-byte read), the card writes the packet data, writes the descriptor back (a 16-byte write), raises an interrupt (a 4-byte write), and the driver reads the head pointer (a 4-byte read). Real cards work in batches: Intel's Niantic fetches up to {nFetch} transmit descriptors at a time and writes back up to {nWb}. With a polling driver, even the interrupt and the head-pointer read are saved. (The paper gives these two figures for transmit descriptors; the model below assumes a conservative batch of 8 for receive descriptors.)

::: lab ch4-model
model.title: PCIe bytes one received packet takes
model.how: Choose the PCIe generation and width, the frame size, the MPS, and whether the card is “simple” or “batched.” The readout shows how many bytes each packet takes in the card-to-host direction, how many Gb/s the chosen Ethernet rate needs at full speed, and how much PCIe can provide in one direction.
ctl.gen: PCIe
ctl.lanes: Width
ctl.speed: Ethernet rate
ctl.size: Frame size
ctl.mps: MPS
ctl.design: Card
d.simple: Simple: fetch, write back and interrupt for every packet
d.batch: Batched: 8 at a time, polling
ctl.dll: Data link layer overhead
dll.n: The paper's {v}
dll.b: PCIe essay, ch. 10: {v}
tbl.aria: PCIe bytes for each item of one packet, in both directions
th.item: Per packet
th.up: Card → host
th.down: Host → card
read.need: PCIe bandwidth needed at full speed
read.avail: PCIe provides in one direction
read.frac: Share of line rate reachable
read.oh: PCIe bytes exceed the packet by
it.data: Packet data (write)
it.wb: Descriptor write-back
it.fetch: Descriptor fetch (read request / completion)
it.irq: Interrupt (write)
it.head: Head pointer read (completion / read request)
it.tail: Tail pointer write (doorbell)
it.sum: Total
say.ok: Full speed needs {need} and PCIe provides {avail}: it fits, with room to spare.
say.tight: Full speed needs {need} and PCIe provides {avail}: it fits, but with little room. Once the other transactions of a real card are added, it is very tight.
say.up: The card-to-host direction needs {need} and PCIe provides only {avail}: at most {frac} of line rate. Of each packet's {up} bytes, the overhead is a large share.
:::

The default is PCIe 5.0 ×16, 64-byte frames and a batching card. Each packet takes {p64up} bytes from card to host, an extra {p64oh} over the packet itself. Full speed at 400G needs {p64need} Gb/s, while this link provides {g5avail} Gb/s in one direction, so it reaches only {p64frac} of line rate. A simple card needs {p64sUp} bytes per packet and reaches only {p64sFrac}. With 1518-byte frames each packet takes {p15up} bytes, the overhead is only {p15oh} more, and full speed needs {p15need} Gb/s, which fits.

How much PCIe provides depends on how you estimate the data link layer's own overhead (the DLLPs that carry acknowledgements and flow-control credits). The {mwrH} bytes of overhead per TLP are counted the same way in both essays; they differ only in the DLLP share. The paper uses the specification's recommended values and deducts {dllN}, leaving Gen5 ×16 with {g5avail} Gb/s, and notes that the share depends on the transaction rate and the implementation. When <a href='../how-pcie-works/#ch10'>chapter 10 of “Why PCIe Keeps Doubling”</a> compares Gen5 with FLIT bandwidth, it deducts only {dllB}, following Das Sharma (its chapter 3 efficiency model leaves DLLPs out altogether). That leaves {g5availB} Gb/s, and 64-byte packets still reach only {p64bfrac}. Both estimates give the same answer: small frames do not fit, large frames do. So some 400G cards use links wider than ×16. NVIDIA's ConnectX-7, on some models, splits 32 lanes into two ×16 links to two CPUs. A PCIe 6.0 ×16 link gives about {g6avail} Gb/s in one direction in FLIT mode; with this essay's approximate method, 800G with small frames can reach {g6frac8}.

The model covers only the receive direction. It does not cover the reads of the transmit side (when the card reads packet data to send, read requests and completions take bandwidth in both directions), nor the extra completions caused by unaligned reads. The header size in the Gen6 column is approximate. Real cards also compress descriptors and combine the write-backs of several packets; the methods differ by vendor. {.take}

## Many queues and RSS {#ch5}

::: strings
toc: Many queues and RSS
:::

One core cannot handle 400G, so the card opens dozens of receive queues, each handed to one core. Which packet goes into which queue is decided by hashing the addresses and ports: all packets of one connection always land in the same queue, and different connections spread out roughly evenly. When there are only a few big flows, “roughly evenly” stops working. {.law}

A supermarket has twenty checkouts, and customers do not queue at random. If lanes are assigned by the last digit of the membership card number, the same person always goes to the same lane, and across the lanes the counts average out. But if four big customers, each pushing two full carts, arrive today, and two of them happen to share a last digit, that one lane gets a very long line.

This is receive side scaling (RSS). The card joins the source address, destination address, source port and destination port in the order they appear in the packet (12 bytes for IPv4 with TCP), and computes a 32-bit Toeplitz hash with a 40-byte key: for every bit that is 1 in the input, the 32 bits of the key starting at that position are XORed into the result. The low few bits of the hash then index an indirection table, and each entry names a queue. Microsoft's documentation says the table is usually {tblLo} to {tblHi} times the number of processors, and Linux's documentation recommends that cards provide a table at least {tblX} times the number of queues. This table layer lets the kernel change only the table, not the hash, to move load from one core to another.

::: diagram dg-rss keys=dg.rss
cap: The three steps of RSS: hash, look up, enter a queue. The table is filled round-robin with 0, 1, 2, 3; the kernel can move load by changing the table, without changing the hash. Schematic, with the table drawn at 16 entries.
aria: Diagram of RSS: the 5-tuple goes through the Toeplitz hash to a 32-bit value; the low bits index the indirection table, and the queue number in the table decides which queue, and so which core, handles the packet
tuple: Source address, destination address, source port, destination port
hash: Toeplitz hash (40-byte key)
h32: 32-bit hash
low: Low bits
table: Indirection table
q: Queue {n}
core: Core {n}
:::

::: lab ch5-model
model.title: The Toeplitz hash, bit by bit
model.how: Change the addresses and ports, or load one of Microsoft's published test vectors. Look at the 32-bit hash, which of the 128 table entries its low 7 bits point to, which queue that is, and where the reverse direction of the same connection lands.
ctl.src: Source address
ctl.sport: Source port
ctl.dst: Destination address
ctl.dport: Destination port
ctl.ports: Include ports (TCP)
ctl.nq: Queues
ctl.vec: Microsoft test vector
read.hash: Hash
read.idx: Table entry (low 7 bits)
read.q: Queue
read.rq: Reverse direction lands on queue
read.ms: Value in Microsoft's documentation
:::

The hash in the model matches all five IPv4 and three IPv6 test vectors in Microsoft's documentation, checked one by one (this directory's tests check all 16 values). The default set: source 66.9.149.187:2794, destination 161.142.100.80:1766. With ports the hash is {v4h}, and with addresses only it is {v4hip}. The low 7 bits are {rssIdx}, which in a table filled round-robin with 0, 1, 2… points to queue {rssQ}; the reverse direction lands on queue {rssRq}. Linux's default key is generated randomly at boot, so the numbers on your machine will differ.

::: lab ch5-lab
model2.title: How flows land on queues
model2.how: Choose the number of queues, the number of mice flows and the number of elephant flows, and reroll with “new batch of ports.” Each flow lands on a queue through the Toeplitz hash above; an elephant's traffic counts as {rssW} mice. The readout shows how much busier the busiest queue is than the average.
cv.aria: Traffic on each receive queue, with elephant flows marked separately
cv.mice: Mice
cv.eleph: Elephants
cv.mean: Average
ctl.q: Queues
ctl.mice: Mice
ctl.eleph: Elephants
ctl.reroll: New batch of ports
read.ratio: Busiest ÷ average
read.share: Busiest queue's share of total traffic
read.empty: Empty queues
read.pno: Chance no two elephants collide
tuned: Tuned parameter: one elephant's traffic = {rssW} mice. Double it and a collision on one queue sticks out more; halve it and the evenness of the mice dilutes the unevenness of the elephants somewhat.
ms.na: Not a test vector
bad: Bad address: IPv4 is written as four groups of digits, IPv6 uses colons, and both ends must be the same kind.
say.same: Packets of both directions of this connection happen to land on the same queue. With this key, swapping source and destination usually lands them on a different queue. When both directions must be handled on one core (for example, a firewall tracking connection state), use a symmetric key.
say.diff: Swapping source and destination gives a completely different hash, so packets in the reverse direction go to another queue. On an ordinary server this does not matter: the two directions are handled by two machines anyway. When both directions must be on one core (for example, a firewall tracking connection state), use a symmetric key.
say.none: No traffic: every queue is empty.
say.even: {n} mice spread over {q} queues, and the busiest is only {over} above average. With this many flows, the hash spreads the load evenly.
say.uneven: Too few flows for the hash to spread the load evenly: the busiest queue is {ratio} the average.
say.collide: Two or more elephants landed in the same queue: that queue is {ratio} the average, its core is saturated while others sit idle. Try a new batch of ports. Collision is pure luck, and the chance of no collision is only {pno}.
say.lucky: This time each elephant has its own queue, and the busiest is {ratio} the average. But that is luck: the chance of no collision is {pno}, so reroll “new batch of ports” a few times and you will hit one.
:::

The default is 8 queues, 1000 mice and 4 elephants. With only ten thousand mice, the busiest queue averages just {rssMice} times the mean. Add 4 elephants, and over 200 random trials the busiest queue averages {rssE} times the mean, and in {rssEc} of trials at least two elephants collide. This is the birthday problem: the chance that 4 flows each land on one of 8 queues with none colliding is 7/8 × 6/8 × 5/8 = {rssNo}. Raise the queues to 16 and the chance of no collision is {rssNo16}, while the collision rate in the simulation is {rssE16c}. The hash guarantees the average, not this particular case.

In the model, each flow carries a fixed amount of traffic, and all flows arrive at port 443 of one server, with random addresses and ports. Real traffic varies in length and rises and falls. There is also a worse case: when all packets come from one tunnel (the same pair of addresses and ports), the hash can only put them all in one queue. {.take}

## Getting the packet to the right core {#ch6}

::: strings
toc: Getting the packet to the right core
:::

Ideally, the core that handles a packet is the same core as the program that reads it. Otherwise the data must be moved between cores through the cache, and across sockets it must also cross a slower link. RSS only balances; it does not know what is “right.” Getting it right takes flow steering tables and interrupt affinity. {.law}

A courier who drops parcels in a locker at the building gate saves a trip to your door, but then you have to go down and collect them yourself. RSS is that locker: it spreads packets evenly over several cores, but it does not know which core the program reading the connection runs on. The card's interrupt is handled on core 3 through the protocol stack, but the data is copied out by a program on core 17, so a string of cache lines moves between the two cores. If the two cores sit on different CPUs, the data must also cross the link between sockets (for near and far memory on a two-socket server, see <a href='../how-a-computer-is-wired/#ch4'>chapter 4 of “How the Parts of a Computer Are Wired Together”</a>). Neugebauer et al. measured that a card reading memory on the other CPU costs about {remote} ns more each time.

Linux's documentation lists several remedies. RPS is the software version of RSS: when the card does not support multiple queues, the kernel computes the hash itself and hands packets to other cores. RFS goes further: the kernel records which core last read each connection and sends that connection's packets there. The documentation says that on a server of moderate load, setting rps_sock_flow_entries to {rfs} is enough. aRFS (accelerated RFS) is the hardware version of RFS: the driver writes a rule for the connection into the card's flow table, so the card puts it directly on that core's queue. The documentation puts the relationship this way: aRFS is to RFS what RSS is to RPS. The transmit side has a counterpart, XPS, which lets each core use its own transmit queue.

Two jobs remain, both done by hand. One is interrupt affinity: which core handles each queue's MSI-X interrupt can be set in /proc/irq (the irqbalance daemon changes it by its own rules). For low latency the documentation recommends one queue per CPU, and since hyperthreads showed no benefit in its tests, no more queues than physical cores. The other is NUMA: put the core that handles the card, and its receive buffers, on the same CPU that the card's PCIe slot belongs to. In their 2021 measurements, to get stable results, Cai et al. placed the interrupt on another NUMA node when aRFS was off, as the worst case. With aRFS on, the interrupt, the protocol stack and the program all sit on one core, and the data can be copied straight out of the L3 cache (see chapter 8 below).

The point of this chapter is the same as chapter 5. Hashing is an allocation that ignores content: cheap, fast and roughly even. The moment you need “right,” you have to keep state: a flow table in the kernel and a flow table in the card. The card's flow table has a limited number of entries, so aRFS is kept for active connections only, and old rules must be cleared out over time.

This chapter has no model. The cost of crossing cores and sockets varies widely between processor models, so here is only the order of magnitude from one paper on one machine. {.take}

## Handing work to the card: checksums, segmentation, merging {#ch7}

::: strings
toc: Handing work to the card: checksums, segmentation, merging
:::

Protocol stack overhead comes in two kinds: per byte (copying) and per packet (going through TCP/IP once, allocating an skb). The card can shrink the second kind. On transmit it cuts one large block into many frames (TSO); on receive it merges many frames of one flow into one block (GRO, LRO). With fewer packets, the per-packet share shrinks, and what remains is mostly copying. {.law}

When moving house, carrying one box up the stairs takes about as long as carrying one book: open the door, sign in, take the lift. Moving a thousand books one by one, or packed into twenty boxes, differs by the more than nine hundred extra trips up and down. The TCP stack is the same: handling one 64 KB skb and one 1.5 KB skb run through nearly the same amount of code.

Three kinds of offload each handle one piece. **Checksum offload**: the card fills in the IP, TCP and UDP checksums when sending and verifies them when receiving, with the result written in the descriptor. **TSO (TCP segmentation offload)**: the kernel hands the card one skb of up to 64 KB along with a single header. The card cuts it by the MSS into many frames, copying the header into each, advancing the sequence number, changing the lengths and recomputing the checksums. Only the last frame carries PSH and FIN. If the card does not support TSO, the kernel cuts the skb itself as the last step before handing it to the driver (GSO); what it saves is the number of trips through the protocol stack. **GRO and LRO** are the receive-side merges: frames of one flow with consecutive sequence numbers are merged into one large skb before going to TCP. GRO runs in the kernel and LRO in the card. LRO can drop some header information, so it is often turned off on machines that forward traffic.

::: diagram dg-tso keys=dg.tso
cap: The kernel hands the card one header and 64 KB of data; the card cuts it by MSS 1448 into {tsoN} segments, each with a {tsoH}-byte header (sequence number, length and checksum each rewritten). Schematic, with only a few segments drawn.
aria: Diagram of TSO: one 64 KB send with a single header goes to the card, which cuts it into many segments, copying the header into each and changing the sequence numbers
skb: One skb: one header + 64 KB of data
nic: Card: cut by MSS, copy header, rewrite sequence numbers and checksums
seg: Header + 1448
last: Last segment carries PSH
dots: …
count: {tsoN} segments in all
:::

::: lab ch7-model
model.title: How many CPU cycles it takes to receive one byte
model.how: Choose the MTU, the receive merging mode, and how many flows interleave on one queue. The readout shows how many cycles each byte takes, how many Gb/s one 3.4 GHz core can receive, and how many cores it takes to run 400G at full speed. The table below shows the segments that one TSO send is cut into at the chosen MTU.
cv.aria: Cycles per byte, split into per-byte, per-frame and per-skb parts
cv.byte: Per byte (copying etc.)
cv.frame: Per frame (driver, GRO)
cv.skb: Per skb (TCP/IP)
ctl.mtu: MTU
ctl.agg: Receive merging
a.none: None
a.gro: GRO (in the kernel)
a.lro: LRO (in the card)
ctl.flows: Flows interleaved on one queue
read.cpb: Cycles per byte
read.gbps: One core can receive
read.cores: Cores needed for 400G
read.s: Average skb handed to TCP
read.copy: Share that is copying
ctl.send: One send (TSO)
tso.aria: Segments that one TSO send is cut into by the card: sequence number, length, IP ID, flags
tso.th.i: Segment
tso.th.seq: TCP seq
tso.th.len: Data length
tso.th.id: IPv4 ID
tso.th.flag: Flags
tuned: Tuned parameters: the three constants are fitted to three numbers from Cai et al. With every optimization on (GRO, a 9000-byte MTU, aRFS), a 3.4 GHz core receives {caiG} Gb/s; with GRO and jumbo frames copying takes {caiCopy} of the cycles (in the paper this is the share measured before aRFS is turned on, borrowed here); with LRO a core receives {caiL} Gb/s. The fit gives {cB} cycles per byte, {cF} per frame and {cS} per skb. They are not measured per-item costs. Double the per-frame cost: with no merging at 1500 bytes the rate falls to {oF2n} of the original (there the per-skb cost is the bulk), and with GRO and jumbo frames it falls to {oF2j}. The direction of the conclusion does not change: the more merging, the closer you get to copying alone.
tso.more: …{n} segments in between…
tso.sum: {len} bytes cut into {n} segments; the card wrote {hdr} bytes of headers in place of the kernel.
say.none: With no merging, every {mss}-byte frame goes through TCP/IP. The per-frame and per-skb costs add up to several times the copying, and one core can receive only {gbps}.
say.fewmerge: {flows} flows interleave on one queue, so in one poll each flow has only a few frames to merge, and the average skb is only {s}. Most of the benefit of merging is gone.
say.gro: GRO merges one flow's frames within a poll into {s} skbs, so the per-skb cost almost disappears. What remains is the per-frame driver cost and the copying, and one core receives {gbps}.
say.lro: LRO has already merged in the card, so the driver and TCP see only {s} skbs. Copying becomes the largest part, and one core receives {gbps}.
:::

The default is a 1500-byte MTU, GRO and one flow: one core receives {oG} Gb/s. With no merging it is only {o0} Gb/s, and full 400G takes {o0cores} cores. With 9000-byte jumbo frames and GRO it is {oJ} Gb/s (the number the fit uses), and 400G takes {oJcores} cores; LRO gives {oL} Gb/s. But with 16 flows interleaved on one queue, GRO with jumbo frames falls to {o16} Gb/s, and with 64 flows to {o64} Gb/s. Cai et al. saw this too: the more flows, the fewer chances to merge.

The table below shows what TSO does. One 64 KB send with an MSS of 1448 bytes is cut into {tsoN} segments, each with a {tsoH}-byte header (14 for Ethernet, 20 for IPv4, 32 for TCP with the timestamp option), and the card wrote {tsoHdr} bytes of headers in total in place of the kernel. Taking all the offloads together, Cai et al. conclude that the bottleneck has moved from protocol processing to copying: one core handles about {caiG} Gb/s, so one 100G flow cannot be received by a single core.

The model covers only the receive direction; transmit is not modelled (on transmit, TSO hands the per-frame cost entirely to the card). The per-byte cost is treated as fixed, but in reality it depends on whether the data is in the cache (next chapter). Cai et al.'s machine was a {caiGhz} GHz Xeon Gold 6128 with a ConnectX-5 running Linux 5.4; other machines will give different numbers. {.take}

## Writing into the cache: DDIO and its leak {#ch8}

::: strings
toc: Writing into the cache: DDIO and its leak
:::

Intel's server CPUs let the card's DMA write straight into the L3 cache instead of memory, which saves the CPU one memory access when it reads the packet. But the card may use only a small part of the L3 (by default 2 of its 11 ways). When the buffers in flight are larger than that space, newly written packets push out packets that have not been processed yet, or packets already processed. The data went through the cache for nothing. {.law}

When the locker is full, the courier takes the earliest parcels back to the depot, and you must wait for another trip next time. DDIO (Data Direct I/O, a form of direct cache access) is that locker. When the card writes a cache line that is already in the L3, it updates it in place. If the line is not there, it allocates a new line in the cache, but only in the designated ways (for ways, see <a href='../how-cpu-caches-work/#ch3'>chapter 3 of “How a CPU's Three Levels of Cache Work”</a>). In 2018 Neugebauer et al. found that once the window grew beyond the {nDdio}% of the cache reserved for DDIO, most writes had first to flush dirty lines back to memory, adding about {nFlush} ns each.

Farshin et al. looked at this more closely in 2020. Their Xeon Gold 6140 has a {llcMiB} MiB, {fWays}-way L3, and DDIO uses only {fDdio} of those ways by default, which is {ddioMiB} MiB. A register called IIO LLC WAYS can enlarge it. They calculated that 18 cores with 256 receive descriptors each need about {fFoot} MiB of buffers, which is {fPct}% of the L3 and larger than the two DDIO ways. Tootoonchian et al. called this effect leaky DMA: packets are pushed out of the cache before they are processed, so the CPU has to read them from memory. A processed buffer that is evicted is still dirty and must be written back to memory, and when the card uses it again it must be allocated again.

::: lab ch8-model
model.title: Do the DDIO ways hold the packets in flight
model.how: Eight queues share one 100G port, and each core stalls for a moment every 2 ms. Choose the receive ring size, how many DDIO ways to use, the packet size and how long each stall lasts. The simulation replaces buffers in the DDIO ways by LRU, and shows how many packets are still in the cache when the core reads them, how many bytes of memory traffic each packet adds, and how many packets are dropped.
cv.aria: Total bytes of buffers in flight against the bytes DDIO can hold, and the read hit rate
ctl.ring: Receive ring per queue
ctl.ways: DDIO ways (of 11)
ctl.size: Packet size
ctl.stall: Each core stalls for
read.rhit: Still in cache when read
read.whit: Updated in place when written
read.dram: Extra memory traffic per packet
read.drop: Packets dropped
read.foot: Buffers / DDIO
tuned: Tuned parameters: the core is busy {dRho} of the time on average, and stalls once every 2 ms (each core's moment is random). With the load raised to {dRho8}, under the default settings the share still cached when read falls from {d0r} to {dR8r}; with the stall cycle shrunk to 1 ms it falls to {dP1r}. The busier the core and the more often it stalls, the longer packets wait and the more they leak. With stalls of only 300 µs, even at load {dRho8} the read hit rate is still {dR8s}.
cv.foot: All receive-ring buffers
cv.cap: DDIO ways
say.fits: All the buffers add up to {foot}, which DDIO's {cap} can hold. Each buffer stays in the cache, the card writes it in place, the CPU's reads always hit, and memory is not touched. The cost is a small ring: when the core stalls, {drop} of packets are dropped.
say.leakWrite: The buffers total {foot} and DDIO has only {cap}. Each packet the card writes must first push out an earlier buffer (usually an already processed one) to memory as dirty data, adding {dram} of memory traffic per packet. The share still in the cache when read is {rhit}, because the core keeps up and packets wait only briefly.
say.leakRead: The buffers total {foot} and DDIO has only {cap}. When the core stalls, packets queue too long and are pushed out of the cache by later packets before they are read. Only {rhit} are still cached when read, and each packet adds {dram} of memory traffic. This is leaky DMA.
:::

The default is 1024 slots per queue, 2 DDIO ways, 1500-byte packets and stalls of 600 µs. All the buffers total {d0foot} MiB, while DDIO has only {ddioMiB} MiB. The share of card writes that update in place is {d0w}, and each time an old buffer is pushed out. Only {d0r} of packets are still in the cache when read. Each packet adds {d0dram} bytes of memory traffic, more than the packet itself. The ring is big enough that no packet is dropped ({d0drop}). When the core does not stall, every read hits ({d0sr}), but the write half of the leak remains: {d0sdram} bytes per packet, which is exactly the cache lines the packet occupies ({dPkt} bytes), each pushed back to memory dirty once.

Each of the three remedies has a cost. Shrink the ring to 256 slots: the buffers fit, the read hit rate is {d256r}, the in-place write rate is {d256w}, and memory traffic is zero. But when the core stalls the ring fills up, and {d256drop} of packets are dropped. Open all 11 DDIO ways: read hits reach {dWr} and memory traffic is {dWdram}, but the whole L3 is given to the card and other programs' data gets pushed out. Farshin et al. measured that when a cache-sensitive program competes with DDIO for the same ways, its cache misses rise sharply. A 512-slot ring with 4 ways makes the buffers just fit: memory traffic {d512dram}, drops {d512drop}. Their conclusion: with DDIO tuned, the latency of network functions at 100G falls by about {fGain}%. At 200G, DDIO actually raises tail latency by about {fTail}%, so one must choose selectively which data goes into the cache. Cai et al. also saw L3 miss rates as high as {caiMiss}% for a single 100G flow.

In the simulation, the core's reads do not change the LRU order, and lines that are read are not moved into the core's own ways. Intel does not publish the real replacement policy. AMD and Arm servers do things their own way (some write into L2, and some can be switched on per queue), which is not simulated here. {.take}

## The transmit path, and the queue you should not build {#ch9}

::: strings
toc: The transmit path, and the queue you should not build
:::

Transmit is receive run backwards. The driver writes descriptors into the transmit ring and rings the doorbell; the card reads the data from memory by itself, sends it, and reports completion. The danger is that the transmit ring works too well. Fill it, and the link never goes idle, but a small packet that arrives later must wait behind milliseconds of large data. BQL lets the ring hold only as many bytes as are just enough to keep the link from going idle. {.law}

The security checkpoint at an airport has two queues. The snaking queue in the hall can be rearranged at any time, so a traveller running for a flight can be moved to the front. Once you are on the belt before the scanner, you can only go in order. The kernel's queueing discipline (qdisc) is the hall part: it can order packets by priority and fairly by flow. The card's transmit ring is the belt part: first in, first out, and no one can cut in.

The order for sending one packet: the driver writes descriptors into the transmit ring. One packet can be assembled from several non-contiguous blocks of memory (scatter-gather): a header block, then data blocks. A 64 KB TSO packet often needs {descPer} descriptors. The driver writes the card's tail pointer register (the doorbell). The card reads the descriptors and then the data, two DMA reads each costing a round trip. It cuts the segments, computes the checksums and sends them onto the wire. Finally it writes back the completion status and raises an interrupt, and the driver frees the buffers. So from the doorbell to the packet on the wire takes several microseconds, and the driver must keep enough stock in the ring at all times for the link not to run dry.

::: diagram dg-tx keys=dg.tx
cap: The six steps for sending one packet. Steps 3 and 4 are PCIe reads started by the card, each costing one round trip. A packet can be assembled from several blocks of memory (scatter-gather). Schematic.
aria: Diagram of the order for sending one packet: the driver writes descriptors and rings the doorbell; the card reads the descriptor and data, sends the packet onto the wire, and reports completion
l.cpu: Driver / CPU
l.mem: Host memory
l.nic: Card
s1: Write descriptors: header block, then data blocks
s2: Write tail pointer (doorbell)
s3: Read descriptors
s4: Read packet data
s5: Cut segments, check, send onto the wire
s6: Write completion, interrupt; driver frees buffers
:::

::: lab ch9-model
model.title: How many bytes to queue in the transmit ring
model.how: A heavy-flow sender keeps pushing into the ring. Choose the link speed, the number of ring slots, the packet size, how often the card reports completion, and whether BQL is on. The curve shows how BQL's limit grows from one packet. The readout is how long a new small packet has to wait in the ring.
cv.aria: BQL's byte limit over time, and the bytes queued in the ring
cv.limit: BQL limit
cv.q: Queued in ring
ctl.speed: Link speed
ctl.ring: Transmit ring slots
ctl.pkt: Packet size
p.small: 1514 bytes
p.tso: 64 KB (TSO)
ctl.tc: Completion report interval
ctl.bql: BQL on
read.queued: Bytes queued in the ring
read.delay: A new small packet waits
read.ring: Bytes the ring can hold
read.idle: Share of time the link is idle
cv.x: Completions
cv.y: Bytes
say.off: With BQL off, the ring is filled: {queued}, and a new small packet waits {delay}. In that time the kernel's priority rules cannot help, because the packet has already entered the first-in, first-out ring.
say.offLong: With BQL off, the ring fills to {queued}, and a new small packet waits {delay}: enough to make a video call freeze. In that time the kernel's priority rules cannot help.
say.on: With BQL on, the limit starts at one packet and rises each time the ring runs empty while data is waiting, and falls when there is slack. It settles near {limit}, just enough to cover one completion report interval. A new small packet waits only {delay}, and the link is idle only {idle} of the time (almost all of it while the limit is still growing at the start).
:::

The default is 25G, 1024 slots, 64 KB TSO packets and a completion report every 50 µs. With BQL off, the ring can hold {q0MB} MB, and a new small packet waits {q0ms} ms; with all 1514-byte packets it still waits {q15ms} ms. With BQL on, it waits only {q1us} µs. This problem was worked out back in 2011 (an LWN article): on a 1 Gb/s link with a transmit ring of {lwnRing} slots and 1500-byte packets, filling the ring takes {lwnMs} ms. The numbers here are recomputed with the frames' true length on the wire. BQL moves the queue back into the qdisc, where rules such as fq and fq_codel can do their work. fq can also pace each connection's packets to its rate (pacing), so TCP stops sending them in one big burst. TCP's own congestion control is covered in <a href='../tcp-congestion/'>“Network Flow · A Message’s Journey”</a>.

The limit adjustment in the model follows the idea in Linux's dynamic_queue_limits.c, simplified: when bytes are short, it adds the shortfall; after 20 rounds in a row with slack, it subtracts the smallest slack. The real code also has time windows and upper and lower bounds. The completion report interval is fixed; in reality it varies with interrupt coalescing and NAPI. {.take}

## Handling packets in the driver: XDP and DPDK {#ch10}

::: strings
toc: Handling packets in the driver: XDP and DPDK
:::

An ordinary kernel stack spends hundreds of nanoseconds on a packet, because it allocates an skb for each packet and walks the full path. If a packet is destined to be dropped or forwarded, the cheapest moment to handle it is the earliest. XDP runs a small program as soon as the driver takes the packet from the ring, before any skb is allocated. DPDK hands the whole queue to a core running in user space. {.law}

A doorman who turns away a salesman saves much more effort than letting him into the office block, riding the lift to the 23rd floor, and having reception show him out. Under attack, a server receives tens of millions of packets a second that must be dropped. In load balancing, most packets only need their address rewritten before being sent on. None of these packets needs the protocol stack.

XDP (eXpress Data Path) is a hook Linux places in the driver. A piece of eBPF program, checked by the kernel's verifier, looks directly at the packet data in the receive ring and then returns a verdict: drop it (XDP_DROP), send it back out the same card (XDP_TX), redirect it to another card or another core (XDP_REDIRECT), or pass it on to the protocol stack as usual (XDP_PASS). REDIRECT can also send the packet into an AF_XDP socket. The user program and the kernel share a block of memory called UMEM and a few rings, so the packet reaches user space without passing through the stack and without a copy. DPDK goes further: the kernel does the setup once, and afterwards a polling-mode driver on a dedicated core watches the receive ring all the time, with no interrupts and no system calls (for where user-space drivers come from, see <a href='../how-the-os-talks-to-hardware/#ch12'>chapter 12 of “How the OS Talks to Hardware”</a>).

::: diagram dg-xdp keys=dg.xdp
cap: Left: the ordinary path, where every packet gets an skb and goes through the stack. Middle: XDP runs before the skb is allocated, and most packets have their result there. Right: DPDK, where the kernel only does setup and a user-space core polls all the time. Schematic.
aria: Diagram of three receive paths: the ordinary kernel stack; the XDP hook in the driver, which can drop, send back, redirect, or pass to an AF_XDP socket; and DPDK in user space
a: Kernel stack
b: XDP
c: DPDK
nic: Card and receive ring
drv: Driver
skb: Allocate skb
stack: IP / TCP stack
sock: Socket, copy
app: Application
prog: XDP program (eBPF)
acts: DROP · TX · REDIRECT · PASS
afxdp: AF_XDP socket (UMEM, zero-copy)
pmd: Application + polling-mode driver (dedicated core)
hook: The hook is here
:::

::: lab ch10-model
model.title: How many cores it takes to drop unwanted packets
model.how: Choose the link speed and frame size. The readout gives how many packets per second per core Høiland-Jørgensen et al. measured dropping on a 3.6 GHz Xeon, converted into nanoseconds and cycles per packet, and how many cores it takes to reach the chosen line rate.
cv.aria: Four approaches (kernel stack with connection tracking, drop in the raw table, XDP, DPDK) and the cores each needs at line rate
ctl.speed: Link speed
ctl.size: Frame size
tbl.aria: Per-core packet rate, nanoseconds and cycles per packet, and cores needed, for the four approaches
th.path: Approach
th.mpps: Mpkt/s per core
th.ns: Per packet
th.cores: Cores needed
read.pps: Packet rate to handle
read.xdp: XDP needs
read.dpdk: DPDK needs
p.ct: Kernel stack (with connection tracking)
p.raw: Kernel stack (drop in the iptables raw table)
p.xdp: XDP
p.dpdk: DPDK
cv.ct: Connection tracking
cv.raw: raw table
cv.xdp: XDP
cv.dpdk: DPDK
say.one: {pps}: a single XDP core is enough; the kernel stack needs {raw}.
say.many: {pps}: XDP needs {xdp}, DPDK needs {dpdk}, and the kernel stack needs {raw}.
say.pci: {pps}: by the per-core rates, XDP needs {xdp}, DPDK {dpdk} and the kernel stack {raw}. But this is already above the total PCIe limit of the paper's 2018 machine ({pci} million packets a second), so on that machine no number of cores would help. Whether a 400G card's own PCIe keeps up is covered in chapter 4.
:::

In the paper, the packets one core could drop each second: {xCt} million with the connection-tracking stack, {xRaw} million dropped in the raw table, {xXdp} million with XDP (about {xNsX} ns each), and {xDpdk} million with DPDK (about {xNsD} ns each). With more cores all of them scale linearly, until they hit the total PCIe limit of {xPci} million packets a second. An XDP program that does nothing but hand every packet back to the stack lowers the stack's rate only from {xRaw} to {xPass} million, so the hook itself costs little. At 400G with 64-byte frames at line rate, the stack needs {xcRaw} cores, XDP {xcXdp}, and DPDK {xcDpdk}. That is only arithmetic on the per-core rates: the PCIe of that machine topped out at {xPci} million packets a second, and whether a 400G card's own PCIe keeps up is chapter 4's question. At 1518 bytes, the stack needs {xc15Raw} cores and XDP {xc15Xdp} is enough.

XDP's strength is not peak speed but the fact that it is still part of the kernel. When it is not in use, the core can sleep, whereas DPDK keeps a core at 100% all the time. The kernel's routing table and firewall still work; when something goes wrong, the usual tools still apply. The cost is latency. In the same paper, with very few packets (100 a second), XDP forwarding has an average latency of {xLatX} µs, because each packet must wake the core from an interrupt. DPDK's is {xLatD} µs.

The numbers come from a 2018 machine, one card (ConnectX-5) and the simplest dropping program. A real program looks up tables and rewrites packets, and each packet costs tens to hundreds of nanoseconds more. The PCIe ceiling was measured on that machine with descriptor compression turned on. {.take}

## The card writes into someone else's memory: RDMA {#ch11}

::: strings
toc: The card writes into someone else's memory: RDMA
:::

RDMA moves part of the “operating system plus protocol stack” into the card. The program puts a request into a queue shared with the card, and the card moves the data itself from this machine's memory into another machine's memory, whose CPU does not even know it happened. So the card must handle address translation, permissions and reliable transport. It becomes a small computer in its own right. {.law}

Transfers between banks used to mean phoning the other bank to have a teller post the entry. Later, once an authorization code for the other account was on file, a teller could write an entry straight into that account's ledger. In RDMA, the program first registers a block of memory with the card, getting a key called an rkey, and gives the key and the address to the other side. After that, the other side's card can use the key to write straight into that memory. This is called a one-sided write. For why it exists and how storage networks use it, see <a href='../storage-over-a-network/#ch6'>chapter 6 of “Drives Across a Wire”</a>; here we look inside the card.

The interface between program and card is called verbs. Its core object is the **queue pair** (QP): one send queue, one receive queue, plus a completion queue (CQ). The program writes a work request (WQE) into the send queue (for an RDMA WRITE it holds the local address, the length, the remote address and the rkey) and then rings the doorbell. The initiating card reads the data by DMA and packs it into packets numbered by sequence (PSN). RoCE v2 wraps InfiniBand's transport header in UDP, with destination port {rocePort}. The receiving card checks the rkey and the address range, DMAs the data into memory, and sends back an acknowledgement. The initiating card receives it and writes a completion record into the completion queue. Throughout, neither side's CPU enters the kernel, and the receiving CPU does not even know it happened.

::: diagram dg-qp keys=dg.qp
cap: One RDMA one-sided write. B's CPU takes no part throughout; it only registered that block of memory earlier and gave A the key (rkey). Schematic.
aria: Diagram of an RDMA one-sided write: A's program posts a request to its send queue and rings the doorbell; A's card reads the data and sends it; B's card checks the rkey, writes into B's memory and returns an acknowledgement; A's card writes a completion record
a: Host A
b: Host B
appA: Program
sq: Send queue SQ / completion queue CQ
nicA: Card A
nicB: Card B
memB: Registered memory
cpuB: CPU (not involved)
s1: Post WQE; doorbell
s2: DMA read the data
s3: RoCE v2 packet: UDP {rocePort}, PSN
s4: Check rkey and range, DMA write
s5: Acknowledgement ACK
s6: Write completion record CQE
:::

This means the card has to remember a great deal of state: each QP's sequence numbers and retransmission window, and an address-translation table and keys for each registered block of memory. The NVIDIA ConnectX-7 manual gives an RDMA message rate of {cxLo} to {cxHi} million messages a second. When there are too many QPs, this state does not fit in the card's own cache and must be fetched from host memory over PCIe. That is a common performance cliff in large deployments, and the round trip from chapter 3 appears again here. RDMA hates packet loss: a common card that drops one packet must resend everything from that point on. So RoCE is often paired with PFC to make Ethernet lossless, and with ECN marking and congestion control such as DCQCN to slow the sender early. These are modelled in [[storage-over-a-network#ch6|chapter 6 of “Drives Across a Wire.”]]

One step further, put a set of general-purpose cores on the card and it becomes a SmartNIC or DPU: virtual switching, encryption, storage protocols and firewalls all run on the card, leaving the host's CPU for tenants. Cloud providers use it to move their own management software off the cores that customers pay for. In virtualization, the card can also split off many virtual functions through SR-IOV, each handed directly to one virtual machine (see <a href='../how-the-os-talks-to-hardware/#ch12'>chapter 12 of “How the OS Talks to Hardware”</a>).

This chapter has no model. RDMA also has two-sided SEND/RECV, RDMA READ, atomic operations and InfiniBand's own link layer. Only the most typical one-sided write is drawn here. {.take}

## Cards in a training cluster {#ch12}

::: strings
toc: Cards in a training cluster
:::

When training a large model, each GPU is paired with a 400G or 800G card, and thousands of cards send long flows outward at the same time. Switches choose a path for each flow by hashing, which is the same algorithm, with the same flaw, as the card choosing a queue for each packet in chapter 5: a few big flows land on the same path, and the whole job waits for the slowest one. The fix is to split by packet rather than by flow, and let the card put the out-of-order packets back in order. {.law}

At the morning rush, an interchange has eight ramps. A navigation app assigns each car one ramp, and once on it, no switching is allowed. If three big trucks happen to be assigned the same ramp, that ramp jams while the others sit empty. In a training cluster the “big trucks” are gradient synchronization: at every step, all GPUs run an all-reduce at the same time (for the algorithm, see <a href='../coherent-interconnects/#ch9'>chapter 9 of “How Chips Share Memory”</a>), and the traffic is huge and synchronized. Inside one rack, NVLink scales up; between racks, the cards scale out (the split between the two tiers is in <a href='../coherent-interconnects/#ch10'>chapter 10 of “How Chips Share Memory”</a>).

Data centre switches use ECMP (equal-cost multipath) to spread traffic over several equally long paths. They hash each packet's addresses and ports, so one flow always takes the same path and its packets stay in order. This is the RSS model from chapter 5, with “queue” replaced by “path.” RoCE v2 uses the UDP source port as the part that can be chosen freely, so the card can give different flows different source ports. It still cannot escape the fact that there are few flows, and each one is huge.

::: lab ch12-model
model.title: A few big flows, and a few paths
model.how: Choose the number of flows (one per GPU, all the same size), the number of paths, and whether to hash per flow (ECMP) or spray per packet. Reroll with “new batch of ports.” The job must wait for the busiest path to finish, and the readout shows the efficiency.
cv.aria: Traffic on each path, against the average
cv.mean: Average
ctl.flows: Flows (GPUs)
ctl.paths: Paths
ctl.mode: Path selection
m.ecmp: Hash per flow (ECMP)
m.spray: Spray per packet
ctl.reroll: New batch of ports
read.eff: Efficiency (average ÷ busiest)
read.slow: Job time ÷ ideal
read.idle: Empty paths
say.spray: Spraying per packet: each flow's packets take every path in turn, so the traffic on the paths differs by only a few packets, and efficiency is {eff}. The cost is that packets arrive out of order, and the receiving card must reorder them by sequence number, or the layer above must accept out-of-order delivery.
say.ok: {flows} flows are spread over {paths} paths, with several flows per path on average. The uneven hashing is smoothed out, and efficiency is {eff}.
say.idle: {flows} flows hash onto {paths} paths, and {idle} paths carry no packets at all. The busiest path is {slow} the average, so efficiency is only {eff}.
say.hot: No path is empty, but the busiest one is {slow} the average: efficiency {eff}. Every GPU is waiting for that path.
:::

The default is 64 flows over 64 paths, hashed per flow. Averaged over 200 random trials, efficiency is only {ai64}, the same as tossing 64 balls into 64 boxes at random, where the fullest box ends up with several balls. Spraying per packet gives {ai64s}. Put 128 flows on 16 paths, eight flows per path on average, and hashing still gives {ai128}. That is why the Ultra Ethernet Consortium (UEC) specification and several AI cards make “spray each packet, reorder in the card, and retransmit only the lost packet” a core feature. Broadcom's Thor Ultra card, announced in October 2025, lists per-packet multipathing, out-of-order delivery and selective retransmission in its press release.

There is one more small job the card does for the cluster: timestamping packets. PTP (IEEE 1588) lets the card record the exact moment a frame is sent or received, close to the MAC, and machines use this to align their clocks to within sub-microseconds. Finding “which hop is slow” and putting distributed transactions in order both depend on it (for clocks and order in multi-replica systems, see <a href='../distributed-systems/'>“Distributed Systems · How Replicas Behave Like One Value”</a>).

The model assumes every flow is the same size and they all start together, every path is equally fast, and the switch has only one layer. Real clusters have several switch tiers and dedicated “rail” topologies. Collective libraries choose source ports for flows, and switches can choose paths dynamically by load. Here the Toeplitz hash stands in for the switch's hash function, since each vendor's switch hash is not published. {.take}

## Where the frontier is (November 2026) {#ch13}

::: strings
toc: Where the frontier is (November 2026)
:::

Single-port 800G cards are on sale, and 1.6T has been announced. Ethernet transport designed for AI has a first and a second specification. Optical modules are starting to be packaged together with the switch chip. The fastest change is on the road between the card and the network, not on the PCIe link between the card and the host. {.law}

Each fact below is dated, and its source is listed in BRIEF.md in this directory. They fall into three groups: fixed by a standard or by physics; built and released; and claimed or planned by a company or organization and not yet delivered. I do not rank one vendor's products above another.

### Settled {#h.est .sub3}

- The format of an Ethernet frame, the {eMinF}-byte minimum and the {eIfg}-byte gap have not changed in decades (chapter 2). So “a few nanoseconds per packet” only gets shorter as links get faster: at 800G with small frames it is {pps800} million packets a second. {#e1}
- Ultra Ethernet Consortium specification 1.0 was released on June 11, 2025 (Linux Foundation press release). A Network World report says its transport supports per-packet multipathing and reordering in the card, and that its congestion control does not depend on a lossless network. The Linux Foundation press release itself does not give these details. {#e2}
- The 800G Ethernet standard, IEEE 802.3df, has been approved. The next step, 802.3dj (200 Gb/s to 1.6 Tb/s; 200 Gb/s per lane, according to the Ethernet Alliance), closed its first Standards Association ballot on March 26, 2026: of {djRet} ballots returned, {djYes} approved, {djNo} disapproved and {djAbs} abstained, an approval rate of {djPct} not counting abstentions (75% required), with {djCom} comments deferred to the May meeting. I have not found the date of its final approval. {#e3}

### Built and released {#h.demo .sub3}

- NVIDIA's product page gives the ConnectX-8 SuperNIC a total bandwidth of 800 Gb/s with PCIe 6.0. ConnectX-9 reaches 1.6 Tb/s per GPU, and its firmware release notes include a production release from February 2026. {#d1}
- On October 14, 2025, Broadcom announced Thor Ultra, which it calls the first 800G AI Ethernet card compliant with the UEC specification. Its host interface is PCIe 6.0 ×16, and it was being sampled to customers at the time. {#d2}
- According to a Network World report of October 14, 2026, UEC released specification 1.1 on October 12, adding a simplified transport for scale-up within a rack, collective operations in switches, and programmable congestion control. The consortium's website lists 1.1 as the current version but gives no date. {#d3}

### Claimed or planned {#h.claim .sub3}

- Co-packaged optics arrives in switches first. NVIDIA's technical blog of August 18, 2025 says Quantum-X Photonics (InfiniBand) is planned for early 2026 and Spectrum-X Photonics (Ethernet) for the second half of 2026, at 800 Gb/s per port, with 3.5 times the energy efficiency (the vendor's claim). On the card side, pluggable optical modules are still used. For what co-packaged optics means for compute, see <a href='../why-compute-waits-for-memory/#ch10'>chapter 10 of “Why Compute Waits for Memory”</a>. {#c1}
- Whether the one-card-per-GPU pattern will continue, and whether UEC or RoCE becomes the mainstream, are claims by vendors and analysts. I found no verifiable shipment data, so I do not state either. {#c2}

Back to the opening question. Suppose the time per packet drops below one nanosecond, while PCIe round trips, DRAM latency and CPU cycles barely get faster. Then the only options left are the ones from the earlier chapters: batching, many queues, keeping work in the card, and waking the CPU as rarely as possible, only done more of.

The facts in this chapter will go out of date. The rates on product pages and in press releases are the vendors' own figures. A figure of 1.6T refers to the total bandwidth of one GPU. The claim that a single port reaches 800G-class speeds I saw only in third-party material, so it is not in the text. {.take}

## Three questions to ask of a card {#ch14}

::: strings
toc: Three questions to ask of a card
:::

The biggest number on a spec sheet (how many G) says the least. The questions to ask are: how many packets a second at small sizes, whether PCIe and the cache have room, and what the CPU must do for each packet. {.law}

{.plain .qs}
1. **How many packets a second at small sizes?** Divide the line rate by the length of a frame on the wire (frame length plus 20 bytes) to get the nanoseconds per packet, and compare that with one core and one memory access (chapter 2). If your traffic is small packets, also check whether the card and driver can spread it over enough queues, and whether there are enough flows and whether they spread evenly (chapter 5). {#q1}
2. **Do PCIe and the cache have room?** Work out the PCIe load from the extra TLP headers and descriptor bytes per packet (chapter 4). Check how large the receive ring is and how many queues there are, and whether the buffers multiplied out fit in DDIO's ways (chapter 8). A bigger ring is not always better: the receive side leaks cache, and the transmit side lets small packets queue for a long time (chapter 9). {#q2}
3. **What must the CPU do for each packet?** Checksums, segmentation and merging can be handed to the card (chapter 7). Work that can be done earlier includes XDP (chapter 10). Work that can be bypassed entirely includes DPDK and RDMA (chapters 10 and 11). Each step further saves per-packet cost but gives up generality. The further you go, the less the operating system does for you. {#q3}

A card keeps up with line rate not because it is fast, but because it is *early* (buffer addresses are already in hand), *wide* (hundreds of packets are in flight at once, across dozens of queues that each run their own course), and *reluctant to call anyone* (whatever it can finish itself, it does not hand to the CPU). The next time you see “tens of millions of packets a second,” ask: how many of those packets did the CPU actually see? {#sum .sum tag=div}

Related essays: <a href='../how-the-os-talks-to-hardware/'>“How the OS Talks to Hardware”</a> (interrupts, NAPI, descriptor rings, bypassing the kernel), <a href='../how-pcie-works/'>“Why PCIe Keeps Doubling”</a> (TLPs, MSI, bandwidth), <a href='../storage-over-a-network/'>“Drives Across a Wire”</a> (RDMA, lossless Ethernet, NVMe-oF), <a href='../coherent-interconnects/'>“How Chips Share Memory”</a> (NVLink, all-reduce, scale-up and scale-out), <a href='../how-cpu-caches-work/'>“How a CPU's Three Levels of Cache Work”</a>, <a href='../how-a-gpu-computes/'>“How a GPU Computes”</a>, and <a href='../tcp-congestion/'>“Network Flow · A Message’s Journey”</a>. The physical layer of networking itself is covered in [[how-much-a-wire-can-carry|“How Much a Wire Can Carry”]]; the protocol stack is the subject of an essay still being written, “How a Web Page Reaches Your Phone.” {#links style="margin-top:2em"}

::: footer wrap=none
How a Network Card Moves Packets · a long essay you can play with. Rules: the IEEE 802.3 frame format (public summaries); Microsoft's “RSS Hashing Functions,” “Verifying the RSS Hash Calculation” and “RSS Configuration”; the Linux kernel documentation “Scaling in the Linux Networking Stack,” the segmentation offloads, XDP and AF_XDP; LWN, “Network transmit queue limits” (2011); the NVIDIA ConnectX-7 user manual. Measurements: Neugebauer et al., “Understanding PCIe performance for end host networking,” SIGCOMM 2018; Høiland-Jørgensen et al., “The eXpress Data Path,” CoNEXT 2018; Farshin et al., “Reexamining Direct Cache Access…,” USENIX ATC 2020; Cai et al., “Understanding Host Network Stack Overheads,” SIGCOMM 2021. Frontier: the Ultra Ethernet Consortium, the IEEE 802.3 working group, and public material and news reports from NVIDIA and Broadcom. Sources, dates and points not verified are in BRIEF.md in this directory.
:::
