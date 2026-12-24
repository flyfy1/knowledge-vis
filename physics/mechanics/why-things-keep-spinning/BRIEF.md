# BRIEF · physics/mechanics/why-things-keep-spinning

转动惯量、力矩和角动量：转起来的东西为什么停不下来 / Torque, Moment of Inertia and Angular Momentum Explained.
Entry: R16 in kg-1222/round-3/BRIEFS-13-24.md; rules in round-3/WRITER-TASK.md and kg-1222/WRITER.md. Outline and essay by Claude Code (claude-opus-5-6), 2026-12-24.

**Q.** 转起来的东西，为什么没人推也停不下来？陀螺为什么不会倒？
**Answer.** A turning body carries angular momentum, and only a twist from outside changes it. A top's weight does twist it, but each bit of the rim
answers a quarter of a turn late, so the axle goes sideways and not down.

**Differs.** `lever-pulley` owns static torque and its aliases; `kepler-orbits` owns equal areas; `how-the-solar-system-formed` owns the disc;
`how-an-engine-moves-a-car` owns gears; `why-bridges-stand` owns the second moment of area; `what-causes-tides` ch9 owns the Moon's retreat;
`how-calendars-keep-time` ch10 owns the leap-second decision; `how-stars-live-and-die` ch8 owns pulsars as remnants; `how-electricity-reaches-you`
owns grid inertia. This page gives one sentence and a link to each.

**Changed from the entry's outline.** Angular momentum comes before torque, as the task asked. Flywheel storage and the rattleback are left out; the
frontier is pulsar glitches, for which there is a public table. The bicycle, the falling cat and the Earth's day are chapters of their own.

## Outline

| Ch | Question | Law in one line | Lab / diagram |
|---|---|---|---|
| 1 | Why does a spinning thing keep spinning? | starting and stopping need a cause, going on does not | Fig. 1 two eggs |
| 2 | What is moment of inertia? | twice as far from the axis counts four times | Fig. 2 five bodies |
| 3 | Why does a skater speed up? | angular momentum stays, energy grows, the arms pay | Fig. 3 circle and spiral; **Lab 1** pull in or let go |
| 4 | What is torque? | force × distance; the rate at which angular momentum is handed over | Fig. 4 door; **Lab 2** beads and a hanging weight |
| 5 | Ring or disc: which wins? | the ring spends half its energy on turning; mass and size cancel | Fig. 5 split; **Lab 3** race |
| 6 | Why does a top not fall? | the tilt comes out a quarter of a turn later | Fig. 6 rim; **Lab 4** top, full equations |
| 7 | Which way does it circle, how fast? | a twist adds a sideways arrow | Fig. 7 arrows; Fig. 8 top and Earth |
| 8 | How does a falling cat turn? | change shape between twist and untwist | Fig. 9 cycle; **Lab 5** two halves |
| 9 | Do wheels keep a bicycle up? | mostly it steers into the fall | Fig. 10 |
| 10 | Is the Earth slowing down? | yes over centuries; year by year other things win | Fig. 11 day length 1962–2026 |
| 11 | Why do dead stars jump? | a hidden part lags, then lets go | **Lab 6** 26 real glitches |
| 12 | Three questions | what twists it, where is the mass, who pays | list |

**Links (all live).** kepler-orbits#step1, how-the-solar-system-formed#ch2, why-bridges-stand#ch2, how-electricity-reaches-you#ch1, lever-pulley#step0,
newton-laws#step2, momentum-collision#step1, how-an-engine-moves-a-car#ch4, mechanical-energy#step1, how-calendars-keep-time#ch8, #ch10,
how-we-see-inside-the-body#ch5, how-rockets-reach-orbit#ch1, inverted-pendulum, what-causes-tides#ch9, how-stars-live-and-die#ch8.
**New.** `+moment-of-inertia`, `+angular-momentum-conservation`, `+torque-angular-acceleration`, `+rolling-without-slipping`, `+gyroscope-precession`, `+turning-without-torque`, `+rotation-frontier`.
**Search.** The eight phrases of the entry; no volumes looked up.

## For the registrar

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| newton-laws > torque-angular-acceleration | foundation | ch4 |
| lever-pulley > torque-angular-acceleration | foundation | ch4 |
| moment-of-inertia > torque-angular-acceleration | foundation | ch4 |
| moment-of-inertia > angular-momentum-conservation | foundation | ch2, ch3 |
| moment-of-inertia > rolling-without-slipping | foundation | ch5 |
| mechanical-energy > rolling-without-slipping | foundation | ch5 |
| angular-momentum-conservation > gyroscope-precession | foundation | ch6, ch7 |
| angular-momentum-conservation > turning-without-torque | foundation | ch8 |
| angular-momentum-conservation > kepler-orbits | application | ch1 |
| angular-momentum-conservation > nebular-hypothesis-disc | application | ch1 |
| moment-of-inertia > grid-inertia-swing-equation | application | ch2 |
| angular-momentum-conservation > rotation-frontier | application | ch11 |

**Aliases.** 转动惯量 belongs to `grid-inertia-swing-equation`, which uses the quantity but does not teach it: suggest moving it to `moment-of-inertia`.
力矩 (`lever-pulley`), 闰秒 (`calendar-frontier`) and 脉冲星 (`core-collapse-supernova`) stay where they are and are not claimed here.
The bicycle (ch9, `#ch9`) has no concept because of the limit of six plus the frontier; `bicycle-self-stability` would be the next one to add.

**Pages that should link back:** kepler-orbits step 1 (the general rule: ch1), lever-pulley step 0 (torque that does turn something: ch4), how-the-solar-system-formed ch2
(why shrinking speeds up the spin: ch3), why-bridges-stand ch2 (the other "moment of inertia": ch2), how-we-see-inside-the-body ch5 (precession: ch7), what-causes-tides ch9 (the day: ch10).

## Sources (opened 2026-12-24)

| Source | Read | Used in |
|---|---|---|
| OpenStax, University Physics 1, 10.4, 11.1, 11.3, 11.4 (openstax.org/books/university-physics-volume-1) | text | ch2–7; example 11.10 is the top |
| Physics Van, University of Illinois, "Eggs: Hard-Boiled or Raw?", 2007 (van.physics.illinois.edu/ask/listing/609) | text | ch1; the finger test itself is common kitchen knowledge, explained by the same reasoning |
| Knoll & Seidel 2015 (ojs.ub.uni-konstanz.de/cpa/article/view/6583) | full, table 1 read from the page image | ch3, means are mine |
| Knoll & Hildebrand 1998 (ojs.ub.uni-konstanz.de/cpa/article/view/978) | full | ch3, about 1,800° a second |
| Essén & Nordmark 2018, Eur. J. Phys. 39 035004, doi 10.1088/1361-6404/aaac06 | full | ch8, two schools |
| Kane & Scher 1969, doi 10.1016/0020-7683(69)90086-9 | record only, **second-hand** through Essén & Nordmark | ch8 |
| NASA SVS 14525, "Moving Roman: Reaction Wheels" (svs.gsfc.nasa.gov/14525) | captions | ch8 |
| Kooijman and others 2011, Science 332:339, doi 10.1126/science.1201959 | full text and supplement | ch9 |
| IERS EOP 20 C04 (hpiers.obspm.fr/iers/eop/eopc04/eopc04.1962-now), to 23 November 2026; checked against finals.all.iau2000 | data | ch10, yearly means are mine |
| IERS Bulletin C 72 (6 July 2026); leap-seconds.list (IANA) | text, data | ch10: 27 leap seconds, none in December 2026 |
| CGPM 2026, Resolution 5, doi 10.59161/CGPM2026RES5E | text | ch10: 20 May 2027, up to one hour |
| Stephenson, Morrison, Hohenkerk 2016, doi 10.1098/rspa.2016.0404 | **abstract** | ch10: 1.8 against 2.3 ms a century |
| Agnew 2024, doi 10.1038/s41586-024-07170-0 | **abstract** | ch10: core slowing since 1972 |
| Kiani Shahvandi and others 2024, doi 10.1073/pnas.2406930121 | **abstract** | ch10: 1.33 ms a century since 2000 |
| NASA, Milankovitch cycles page (science.nasa.gov) | text | ch7: 25,771.5 years, given as 25,800 |
| Jodrell Bank glitch table (jb.man.ac.uk/pulsar/glitches/gTable.html) | data | ch11: 737 glitches, 226 pulsars, 26 of Vela |
| Basu and others 2022, MNRAS 510:4049, arXiv 2111.06835 (the table asks for this paper and the page address as credit; no licence is stated) | text | ch11: trigger not understood |
| Zubieta and others 2025, arXiv 2502.06704 | text | ch11: spin, slowing, April 2024 glitch |
| Link, Epstein, Lattimer 1999, arXiv astro-ph/9909146; Andersson and others 2012, arXiv 1207.0633 | text (reviewer) | ch11: at least 1.4% from 13 glitches; 1.6% for Vela in table I |
| Palfreyman and others 2018, doi 10.1038/s41586-018-0001-x | **abstract** | ch11 |
| Kirillov 2018, Entropy 20:502, doi 10.3390/e20070502 | page, through a summarising reader (reviewer) | ch9: exact conditions for the two-mass-skate model only |

**Settled / disputed / unknown.** Settled: conservation, rolling, precession, zero-momentum turning. Disputed: which movement real cats use; crust or core as
the glitch store. Unknown: what makes a bicycle steer itself in general, how people balance, what sets off a glitch, whether 2026 is a turn in the Earth's rate.

## My own settings

Lab 1: person 0.605 kg m², two weights of 3.43 kg, reach 36 to 12 cm, so that the two ends of the slider are the skaters' measured means, 1.49 and 0.70. Lab 2: 2 kg, 30 cm, 1 m drop.
Lab 3: 2 m slope, half speed. Lab 4: the textbook top; one eighth of real speed; run ends when the axle is level or after 6 s of motion. Lab 5: legs out ×2 to ×6 (default 3), waist ±90°.
Lab 6: one hidden part and one fixed limit; the first glitch is left out of the slope because it settles a debt from before the record. Door: 20 kg, 0.8 m, 20 N.

## Tests

- `tests/models.cjs`: drift of angular momentum and energy (skater, arm work integrated apart), of energy, vertical angular momentum and axis length (top, 42 starts of up to 20 s), of the cat's zero at every step;
  Ω × L = torque for either spin, above and below the support; the textbook's 3.12 rad/s; bead sums against closed forms; the Earth's precession and its backward sense from the Sun's and the Moon's pull; stability limit found by trying; day-length and glitch statistics.
- `tests/browser.cjs`: both languages at 1280, 390 and 320 px: nothing moves before a press, every lab driven through its results, a lab stops off screen and does not jump on return, reduced motion shows a still end state.
- `tests/canvas-text-overlap.cjs --sweep` on this page, both languages.

## Reviewer, please look at

1. Chapter 6, the four steps with Fig. 6: signs and wording, zh and en; then Fig. 8 (the Earth circles against its spin).
2. Chapter 9: fair to the 2011 paper? "Not necessary, not sufficient, but often important."
3. Chapter 10: three time scales kept apart, and the 2026 figure (to 23 November only).
4. Chapter 11: the 1.7% is my own fit to the Jodrell Bank table; the published lower bound is 1.4%.
5. Lab 1 after "Let go": the bars split person and weights, and the totals stay.

Status 2026-12-24 (writer): written; built and tested in a scratch clone of reg-repo at 2974a85f (218/218 model checks, 400/400 browser checks, canvas sweep of 1,512 states without a finding); not registered, no git writes.

## Status 2026-12-24 (reviewer)

READY. Reviewer: a separate Claude Code agent (claude-opus-5-6) that took no part in the writing.
Corrected, zh and en: the weight does no "work" in steady circling; "does tip" is now "tries to tip"; the cat's legs change a second time before it straightens (Fig. 9 and text);
Essén and Nordmark's own caveat added (one twist falls a little short of a half turn, real cats probably mix both ways) and the other school's model has no twist at all; an ordinary bicycle in the 2011
calculation does lose its self-stability without wheel spin or with the contact point ahead of the axis; Kirillov 2018 added; the 1.7% is marked as the page's own fit, with its spread, the published 1.4% and 1.6%, and the
assumption behind all three; day-length gap no longer put down to shape alone; precautions come first for the chair, with an adult for children, and for the wheel; Lab 3's description; credit for the glitch catalogue.
Directions of Figs 6 to 8 and Lab 4 derived again by hand and by separate code. Tests added: the top in Euler angles, the spread of the Vela fit.
Not opened: Kane and Scher 1969 (known through Essén and Nordmark). Abstract only: Stephenson 2016, Agnew 2024, Palfreyman 2018.
Phrases: this page owns moment of inertia, angular momentum, gyroscope and precession, falling cat, pulsar glitch. Left to others: 力矩 / "torque / moment" (lever-pulley), equal areas (kepler-orbits),
"is the Moon moving away" (what-causes-tides), leap second (how-calendars-keep-time), pulsar (how-stars-live-and-die), Earth's rotation as day and night (day-night-rotation).
Verified-By: Claude Code sub-agent (claude-opus-5-6), independent review of text in both languages, sources, models and browser checks
