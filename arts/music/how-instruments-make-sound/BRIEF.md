# How instruments make sound: brief

Source brief: round-4/PLAN.md, R4-6. Subtopic `arts/music` already exists, so none is added.
Question: a string, a tube, a skin; how do they become a guitar, a flute and a drum? (`why-notes-sound-good-together` owns harmonics and timbre; this page asks where the strengths of the partials come from.)

## Chapters

1 why instruments sound different · 2 strings, bodies, the guitar (lab 1) · 3 where you pluck, and a string made of numbers (lab 2) · 4 the piano ·
5 the flute and the dizi · 6 open and closed pipes (lab 3) · 7 trumpet and voice · 8 drums (lab 4) · 9 the start of a sound (lab 5) ·
10 frontier, December 2026 · 11 telling instruments apart

Eleven diagrams: dg-chain, dg-bridge, dg-pluck, dg-hammer, dg-jet, dg-cone, dg-lips, dg-modes, dg-order, dg-routes, dg-listen, all written by tools/diagrams.cjs.
dg-pluck and dg-modes are computed from models.js; dg-order shows a ranking only, and says so.

## Decisions

- **The Karplus–Strong lab sits in chapter 3**, not in the frontier chapter: a list going round is the travelling wave of that chapter, and the search phrase lands on the lab.
- **Not repeated from live pages**: the harmonic stack and the plucking-point slider (`why-notes-sound-good-together#ch1`), the static pipe table (`standing-wave#step3`). A search of reg-repo found no Karplus–Strong, no drum modes, no body resonance on a string and no attack swap.
- **Sound**: no AudioContext before a press; one sound at a time; Stop on the same button; stops when the lab leaves the screen or the tab is hidden. Every sound is levelled to the same loudness with a hard ceiling of 0.3; the volume slider starts at half (peak under 0.19) and reaches 0.75 at most.
- **Own settings, labelled on the page**: width and floor of the body peak, decay times, the three voices of lab 5, the pipe's tone, 1 cm radius. The dead centre of the timpani plays silence and the sentence says why.
- **Lab 4**: the ladder slider stops at half the plain skin's lowest tone, because a fine enough ladder fits anything. A fit is an average miss under 25 cents (my threshold), and partials under 5% of the strongest are ignored; both are stated in the lab. Mode shapes for timpani and tabla are those of a plain skin, and the lab says so.
- **N + ½** in the Karplus–Strong pitch is derived here (delay of a two-point average) and measured on the finished sound; the text says so.

## Sources, and what each supports

| Claim | Source | Read |
|---|---|---|
| ch1 four classes, 1914, electrophones 1940, likeness to the Nāṭyaśāstra | ISKO Encyclopedia, Hornbostel–Sachs classification, https://www.isko.org/cyclo/hornbostel | page |
| ch1 eight sounds | 周礼·春官宗伯, https://zh.wikisource.org/wiki/周禮/春官宗伯 | text; the example for each material is the usual reading, not in the quoted line |
| ch2 string alone, bridge, 2.5 mm top, back, air resonance F♯2–A2, no amplification | UNSW, https://newt.phys.unsw.edu.au/music/guitar/guitarintro.html | page |
| ch2 pipa 700, yueqin 500, guitar 100 Hz | Waltham et al. 2013, https://doi.org/10.1121/1.4801410 | abstract |
| ch2 erhu membrane–cavity pairs like formants | Waltham 2018, https://doi.org/10.1121/2.0000947 | abstract |
| ch2 back and side woods, 52 and 31 guitarists | Carcagno et al. 2018, https://doi.org/10.1121/1.5084735 | abstract |
| ch2 new and old violins | Fritz et al. 2014, https://doi.org/10.1073/pnas.1323367111 ; 2017, https://doi.org/10.1073/pnas.1619443114 | abstracts |
| ch2 flute wall material | Coltman 1971, https://doi.org/10.1121/1.1912381 | abstract |
| ch3 plucked strings lose high partials, the bow feeds them; ch11 vibrato moves partials over body peaks | UNSW violin page, https://newt.phys.unsw.edu.au/jw/violintro.html | page |
| ch3 the loop | Karplus, Strong 1983, https://doi.org/10.2307/3680062 (abstract); CCRMA, https://ccrma.stanford.edu/realsimple/faust_strings/Karplus_Strong_Digitar_Algorithm.html | page |
| ch4 hammer, felt, soundboard, needle and fan, multiple strings, 1 : 2.001 : 3.005 : 4.012 | KTH, Five Lectures on the Acoustics of the Piano, 1990, https://www.speech.kth.se/music/5_lectures/ | pages |
| ch4 touch heard through finger noise | Goebl, Bresin, Fujinaga 2014, https://doi.org/10.1121/1.4896461 | abstract |
| ch5 jet, 20–60 m/s, holes, xiao, shakuhachi, xun | UNSW flute page, https://newt.phys.unsw.edu.au/jw/fluteacoustics.html | page |
| ch5 dizi membrane, 4–7 kHz, only dizi and taegum | Tsai 2012, https://doi.org/10.1121/1.4708325 ; 2004, https://doi.org/10.1121/1.4785447 | abstracts |
| ch5 sheng: free reed with a pipe, same principle as the khaen | Cottingham 2002, https://doi.org/10.1121/1.4779585 ; 2015, https://doi.org/10.1121/1.4920856 | abstracts |
| ch5 khaen reed and pipe | Fetzer, Cottingham 1997, https://doi.org/10.1121/1.419324 | abstract |
| ch6 0.6 m example, laps, end correction 0.6 a, registers, cone | UNSW, https://newt.phys.unsw.edu.au/jw/flutes.v.clarinets.html and https://newt.phys.unsw.edu.au/jw/pipes.html | pages |
| ch7 lips, bell, voice, trombone | UNSW, https://newt.phys.unsw.edu.au/jw/brassacoustics.html and https://newt.phys.unsw.edu.au/jw/voice.html | pages |
| ch7 didgeridoo | Tarnopolsky et al. and Fletcher et al., both 2006, https://doi.org/10.1121/1.2146089 , https://doi.org/10.1121/1.2146090 | abstracts |
| ch8 ratios | Penn State, https://www.acs.psu.edu/drussell/Demos/MembraneCircle/Circle.html ; https://dlmf.nist.gov/10.21 | page |
| ch8 timpani 2:3:4:5 | Christian et al. 1984, https://doi.org/10.1121/1.391449 (abstract); where to strike: http://hyperphysics.phy-astr.gsu.edu/hbase/Music/timpani.html | see left |
| ch8 tabla, nine modes in five groups; measured ratios | Raman 1935, https://ed.iitm.ac.in/~raman/1935PIAS.pdf ; Sathej, Adhikari 2008, table I, https://arxiv.org/abs/0809.1320 | text |
| ch8 bianzhong: pointed oval, paired motions, 65 bells, about 433 BC, 210 to 490 cents | Rossing 1999, https://acoustics.org/pressroom/httpdocs/138th/rossing1.htm (page); Rossing et al. 1988, https://doi.org/10.1121/1.396250 (abstract) | see left |
| ch8 xiaoluo glides up | Jossic et al. 2018, https://doi.org/10.1121/1.5038114 | abstract |
| ch9 | Berger 1964, https://doi.org/10.1121/1.1919287 ; Saldanha, Corso 1964, https://doi.org/10.1121/1.1919317 , and 1962, https://doi.org/10.1121/1.1937169 ; Siedenburg 2019, https://doi.org/10.1121/1.5091778 ; Suied et al. 2014, https://doi.org/10.1121/1.4863659 ; Risset 1965, https://doi.org/10.1121/1.1939648 ; Strong, Clark 1967, https://doi.org/10.1121/1.1910337 ; Grey 1977, https://doi.org/10.1121/1.381428 ; Iverson, Krumhansl 1993, https://doi.org/10.1121/1.407371 ; Caclin et al. 2005, https://doi.org/10.1121/1.1929229 | abstracts |
| ch10 guzheng; erhu | https://arxiv.org/abs/1910.05447 ; Samejima 2023, https://doi.org/10.1250/ast.44.281 | abstracts |
| ch10 computational violin | npj Acoustics, 29 April 2026, https://doi.org/10.1038/s44384-026-00049-6 (part); MIT News, 29 April 2026, "MIT engineers' virtual violin produces realistic sounds" | see left |
| ch10 DDSP; VIOLET | https://arxiv.org/abs/2001.04643 ; https://arxiv.org/abs/2608.07944 | abstracts |

Left out for want of a source I could open: suona, Fletcher and Rossing's book, the drum version of Karplus–Strong.
The hands-on suggestions (rubber band, slapped pipe, straws) and the list in chapter 11 are my own.

## How the models are checked against something outside them

- Body: a flat body returns the string; peaks at the published frequencies; proportions measured again in the finished sound.
- String: bridge force compared with a numerical Fourier series of the bent shape. Loop: pitch measured on the sound for nine N, and tuned for seven, within 1.5 cents.
- Pipes: the 0.5 m example of `standing-wave` (343 and 172 Hz) and UNSW's 0.6 m example; cycle length found by search in the row of signs.
- Skin: nine Bessel zeros and Penn State's ratios; size factors by direct integration.
- Attack swap: level match, step size at the join, and after the join the second sound alone, for 120 combinations.

## Graph (for the registrar)

Seven concepts (six plus the frontier) and 15 edges in REGISTRY.json. Chapters that justify them: resonance, sound-vibration > instrument-body-radiation and
instrument-body-radiation > harmonics-and-timbre (ch2, ch1); standing-wave, superposition, equal-temperament > plucked-string-model (ch3); instrument-body-radiation > piano-hammer-action (ch4); standing-wave > open-closed-pipe (ch6);
open-closed-pipe > vowel-formants (ch7); standing-wave, harmonics-and-timbre > drum-membrane-modes (ch8); spectrum, harmonics-and-timbre > attack-transient-recognition (ch9); the two into instrument-frontier (ch10).
The reviewer added `piano-hammer-action` at #ch4 (钢琴发声原理, "how does a piano work"), which fills the limit of six plus the frontier.
Proposed for #ch5, one over the limit, so the registrar decides: `flute-air-jet`, title "笛子的发声原理" / "How a flute makes sound", aliases 笛子的发声原理, 笛子发声原理, 笛膜, 长笛怎么发声 / how does a flute make sound, dizi membrane, air jet; edge flute-air-jet > open-closed-pipe : foundation. If the limit holds, 笛子的发声原理 stays reachable only through the contents list.
Pages that could link back: why-notes-sound-good-together (ch1, ch5), standing-wave (step 3), sound-waves (step 3), sound-vibration (step 2), vowel-space (step 1), why-rhythm-moves-us (ch10).

Build this essay in a clone of reg-repo. tests/browser.cjs with SWEEP=1 also runs the canvas sweep and the canvas-growth check.

## Status 2026-12-24 (writer)

Final build, all in this directory:

- `OK arts/music/how-instruments-make-sound: outputs match the sources`
- `585/585 checks passed` (tests/models.cjs)
- `672/672 browser checks passed` (tests/browser.cjs; 1280, 390, 320 px, zh and en, reduced motion, sound engine)
- `PASS: 1054 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- `PASS: canvas growth (1 pages, 5 canvases, 0 bad)`

Labs and diagrams were looked at in screenshots at 320 px. Not tested: how the sounds are to the ear (headless browser and numbers only), real phones.
Not registered, not committed. Waiting for review.

## Status 2026-12-24 (reviewer)

READY. Built and tested in a clone of reg-repo main (5e8a4b158, contains rel20), then copied back. Changed, zh and en together:

- ch2: 31 players judged "by sound or feel" (was: a listening test most failed); the 2014 violins named (six new, six old Italian, five by Stradivari); Coltman's three flutes added. Broken UNSW guitar link (404) replaced.
- ch3: says why its bars differ from the harmony essay's (push on the bridge, 1/n, against movement of the string, 1/n²).
- ch4: the lectures were given at KTH in 1988 and published by the Royal Swedish Academy of Music in 1990 (the page named KTH as publisher). Lab 4: Raman's ratios were measured on the mridangam.
- ch6: why a flute's blown end counts as open. ch7: the mouthpiece lowers the highest resonances, not the bell alone.
- ch8: both limits of lab 4 and the missing whole-skin motion are labelled; timpani are tuned by rung 2; bianzhong passage added.
- ch9: Berger's filter left little but the first partial; Strong and Clark, Iverson and Krumhansl, Grey, Caclin added; says why the studies disagree.
- ch10: in the lowest octave the computed violin sounds mostly through its f-holes (the page had only the higher range).
- Lab 1's plucking point labelled; the page says that no person has listened to the sounds.

Physics recomputed with separate code: drum ratios, best ladder 51.08 cents, pipes with and without end correction, loop pitch within 0.1 cent and decay within 0.1%.
Audio: 138 rendered sounds, peak 0.300 at most, pitch within 1 cent in labs 1 to 3; at the page's output, peak 0.173 at the start setting and silence after Stop, scrolling away and hiding the tab, for all five labs. No human has heard it. Not tried on a real phone.

Verified-By: Claude Code (claude-opus-5-6), independent review 2026-12-24: text in both languages, sources, physics, rendered audio, browser and canvas checks; not listened to by a person
