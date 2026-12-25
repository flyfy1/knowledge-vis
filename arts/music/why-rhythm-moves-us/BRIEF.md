# Why rhythm moves us: brief

Source brief: gap-directions-261210.md, L3. Titles from keywords-261223/REPORT.md. Subtopic `arts/music` already exists, so none is added.
Question: a string of taps in time; why does one make you nod and another not? (The sibling `why-notes-sound-good-together` is about pitch; this is about time.)

## Chapters

1 rhythm and beat · 2 tempo · 3 metre, splitting, time signatures (lab 1) · 4 syncopation (lab 2) · 5 polyrhythm (lab 3) ·
6 swing and small timing (lab 4) · 7 tapping in time (labs 5 and 6) · 8 the urge to move (lab 7) ·
9 together, babies, animals · 10 how traditions count (lab 8) · 11 open questions, counting a song

Ten diagrams: dg-pulse, dg-tempo, dg-six, dg-weight, dg-three2, dg-predict, dg-ucurve, dg-help, dg-luogu, dg-count. dg-weight and dg-three2 are computed
from models.js; dg-ucurve and dg-predict are sketches and their captions say so.

## Decisions

- **Eight labs** where the guide suggests four to six: this subject is learnt by ear and by hand. They share one player and one sound row, and lab 6 is silent.
- **Sound**: own patterns only, synthesised taps. No AudioContext before the first press; one player at a time; it stops when its lab leaves
  the screen or the tab is hidden. Hits are placed on the audio clock 120 ms ahead by a 25 ms timer. Muted from the start, the same schedule runs on performance.now().
- **No invented groove rating.** The sequencer shows a syncopation index. The reader rates five patterns blind (lab 7) and then sees their index.
- **The index is not the one in Witek et al.**: theirs adds instrument weights. Chapter 4 says the numbers cannot be compared. Each note is paired with the heaviest silent step before the next note, as in the 1984 rule; the sum and the wrap round the bar are later additions, and chapter 4 says so.
- **Tapping lab**: calibration aligns sound with picture only. The text says touch delay stays in the mean, reports the spread too, and gives no grade. Taps are held in one array.
- Reduced motion: the hands on the circles jump from hit to hit and do not sweep.
- Named son and rumba claves appear only in the tests (the rhythms are well known; their index values there are worked by hand, not published figures), not on the page.

## Sources, and what each supports

| Claim | Source | Read |
|---|---|---|
| ch8 66 people, 50 patterns, 120 bpm, inverted U, dancers; English survey | Witek et al. 2014, https://doi.org/10.1371/journal.pone.0094446 | full text (not Text S2) |
| ch4 the ladder of weights and the rule (heaviest rest in the span) | Longuet-Higgins, Lee 1984, https://doi.org/10.2307/40285271 ; Smith, Honing 2006, https://www.mcg.uva.nl/mcg-2023/papers/smith-honing-2006.pdf ; Honing's code, https://www.mcg.uva.nl/mcg-2023/code/model-of-syncopation(2010).txt | abstract; restatement and code read |
| ch4 the other way of counting (every heavier rest), summing, wrapping | Fitch, Rosenfeld 2007, https://doi.org/10.1525/mp.2007.25.1.43 | full text |
| ch8 movement: medium = low syncopation, less when high | Witek et al. 2017, https://doi.org/10.1007/s00221-016-4855-6 | abstract |
| ch4 test: order of three published rhythms | Gómez, Melvin, Rappaport, Toussaint 2005, fig. 8, https://archive.bridgesmathart.org/2005/bridges2005-73.pdf | text |
| ch8 201 people, 96 bpm, inverted U | Matthews et al. 2019, https://doi.org/10.1371/journal.pone.0204539 | full text |
| ch8 melodies, 2 taps a second whatever the syncopation | Zalta et al. 2024, https://doi.org/10.1126/sciadv.adi2525 | full text |
| ch8 248 patterns, 665 people, R² 0.010 and 0.123 | Senn et al. 2018, https://doi.org/10.1371/journal.pone.0199604 | abstract |
| ch8 bass at a concert | Cameron et al. 2022, https://doi.org/10.1016/j.cub.2022.09.035 | abstract |
| ch8 movement areas while listening | Chen et al. 2008, https://doi.org/10.1093/cercor/bhn042 ; Grahn, Brett 2007, https://doi.org/10.1162/jocn.2007.19.5.893 | abstracts |
| ch8 ASAP hypothesis | Patel, Iversen 2014, https://doi.org/10.3389/fnsys.2014.00057 | abstract |
| ch8 learnable error as pleasure | Matthews, Stupacher, Vuust 2023, https://doi.org/10.5334/joc.320 | abstract |
| ch1 pulse with no energy at its frequency | Large et al. 2015, https://doi.org/10.3389/fnsys.2015.00159 | abstract |
| ch1 tick-tock | Brochard et al. 2003, https://doi.org/10.1111/1467-9280.24441 | abstract |
| ch3 imagined march and waltz | Nozaradan et al. 2011, https://doi.org/10.1523/jneurosci.0411-11.2011 | abstract |
| ch3 time signatures, simple and compound | Open Music Theory, https://viva.pressbooks.pub/openmusictheory/chapter/simple-meter-and-time-signatures/ and .../compound-meters-and-time-signatures/ | page |
| ch2 400–700 ms, about 550, 1,800 ms; ch7 −48.8 ms finger, +7.9 ms stepping | Rose et al. 2021, https://doi.org/10.1038/s41598-021-82283-4 | full text; the ranges are its summary of earlier work |
| ch2 near 120 bpm | McKinney, Moelants 2004, https://archives.ismir.net/ismir2004/paper/000197.pdf | text; its summary of earlier work |
| ch2 limits just over 100 ms (sound), 400 ms (flash) | Repp 2003, https://doi.org/10.1080/00222890309603156 | abstract |
| ch2 walking at 2 Hz, 20 people, 10 h | MacDougall, Moore 2005, https://doi.org/10.1152/japplphysiol.00138.2005 | abstract |
| ch6 3.5:1 to 1:1, about 100 ms | Friberg, Sundström, https://acoustics.org/pressroom/httpdocs/137th/friberg.html ; 2002, https://doi.org/10.1525/mp.2002.19.3.333 | lay paper; abstract |
| ch6 no support for the floor, three drummers | Honing, de Haas 2008, https://mcg.uva.nl/mcg-2023/papers/honing-haas-2008.pdf | text |
| ch6 456 solos, 30 ms, 9% | Nelias et al. 2022, https://doi.org/10.1038/s42005-022-00995-z | full text |
| ch6 aligned rated as high; experts at 40% | Senn et al. 2016, https://doi.org/10.3389/fpsyg.2016.01487 ; Kilchenmann, Senn 2015, https://doi.org/10.3389/fpsyg.2015.01232 | abstracts |
| ch7 correction model, 0.2–0.8 | van der Steen, Keller 2013, https://doi.org/10.3389/fnhum.2013.00253 , eqs 1 and 2, fig. 2 | text |
| ch7 fireflies 560 ms, 20 ms | Buck, Buck 1968, https://doi.org/10.1126/science.159.3821.1319 | abstract |
| ch7 Bluetooth 244–484 ms on four phones | https://www.soundguys.com/android-bluetooth-latency-22732/ | page |
| ch7 REPP, 2 ms | Anglada-Tort et al. 2022, https://doi.org/10.3758/s13428-021-01722-2 | abstract |
| ch9 babies who help; silent disco | Cirelli et al. 2014, https://doi.org/10.1111/desc.12193 ; Tarr et al. 2016, https://doi.org/10.1016/j.evolhumbehav.2016.02.004 | abstracts |
| ch9 g = 0.48; blinded 0.31 (attitudes), 0.07 (behaviour, k = 9) | Rennung, Göritz 2016, https://doi.org/10.1027/2151-2604/a000252 | full text; numbers from the moderator table |
| ch9 newborns; the doubt and the new design | Winkler et al. 2009, https://doi.org/10.1073/pnas.0809035106 ; Háden et al. 2024, https://doi.org/10.1016/j.cognition.2023.105670 | full text |
| ch9 babies' movement not coordinated with music, 79 infants | Nguyen et al. 2026, https://doi.org/10.7554/eLife.107088 | abstract |
| ch9 expectancy, failed repeats; the reply | Atwood et al. 2022, https://doi.org/10.1162/opmi_a_00067 ; Tunçgenç et al. 2023, https://doi.org/10.1162/opmi_a_00103 | abstracts |
| ch9 5–24 months; bouncing | Zentner, Eerola 2010, https://doi.org/10.1073/pnas.1000121107 ; Phillips-Silver, Trainor 2005, https://doi.org/10.1126/science.1110922 | abstracts |
| ch9 Snowball 11 tempos, 38 trials, 22 with bouts, none at the two slowest, 25% of bobs, no training | Patel et al. 2009, https://doi.org/10.1016/j.cub.2009.03.038 | full text (authors' copy) |
| ch9 Snowball 14 moves | Harvard Gazette 2019, https://news.harvard.edu/gazette/story/2019/07/study-of-snowball-the-cockatoo-suggests-humans-arent-the-only-ones-who-can-dance/ | see left |
| ch9 Ronan | Cook et al. 2025, https://doi.org/10.1038/s41598-025-95279-1 (full text); 2013, https://doi.org/10.1037/a0032345 (abstract) | see left |
| ch9 macaques; chimpanzees; Mathieu | https://doi.org/10.1126/science.adp5220 ; https://doi.org/10.1016/j.cub.2025.04.019 ; https://doi.org/10.1016/j.neuropsychologia.2011.02.002 | abstracts |
| ch10 ban and yan, 4/4, 2/4, 1/4, free | Caro Repetto 2018, doctoral thesis, ch. 4, https://doi.org/10.5281/zenodo.2030600 | text. The names 头眼, 中眼, 末眼 only: https://www.sohu.com/a/320879700_687846 (general article) |
| ch10 luogu jing, syllables, shanchui, no stable pulse | Srinivasamurthy et al. 2014, https://archives.ismir.net/ismir2014/paper/000134.pdf | full text |
| ch10 teentāl and rūpak: grouping, claps, waves, ṭhekā | Srinivasamurthy et al. 2017, https://doi.org/10.3389/fdigh.2017.00020 (tables 1 and 2); Clayton 2020, https://doi.org/10.30535/mto.26.1.2 | text |
| ch10 measured Balkan beat lengths vary | Goldberg 2016, https://doi.org/10.18061/emr.v10i4.4884 | abstract |
| ch10 Bulgarian metres, "elongated" beat, 400–432 a minute | Hristov 1913, trans. Goldberg 2024, https://mtosmt.org/issues/mto.24.30.4/mto.24.30.4.goldberg.php | text |
| ch10 2+2+3, 2+3, 2+2+3+2+2 | University of Arizona folk dance textbook, ch. 28, https://opentextbooks.library.arizona.edu/folkdance/chapter/chapter-28 (the name kopanitsa and its grouping are the textbook's, not Hristov's) | page |
| ch10 Ewe bell as time line, 2212221, four equal beats | Agawu 2006, https://doi.org/10.1525/jams.2006.59.1.1 (abstract); Anku 2000, https://mtosmt.org/issues/mto.00.6.1/mto.00.6.1.anku.php (text); Leake, https://web.uvic.ca/~aschloss/course_mat/MU320/Global%20Rhtyhm%20and%20Human%20Consciousness/ARTICLES%20AND%20REFS%20FOR%20320/perspectives_standard_african_bell.pdf; spacing also in Toussaint, http://cgm.cs.mcgill.ca/~godfried/publications/banff.pdf | text |
| ch10 27:33:40, about 2%; 43,000 strokes | Polak 2010, https://mtosmt.org/issues/mto.10.16.4/mto.10.16.4.polak.html ; Polak, London, Jacoby 2016, https://doi.org/10.3389/fnins.2016.00285 | text |
| ch10 enculturation at 6 and 12 months | Hannon, Trehub 2005, https://doi.org/10.1111/j.0956-7976.2005.00779.x ; https://doi.org/10.1073/pnas.0504254102 | abstracts |
| ch10 39 groups, 15 countries | Jacoby et al. 2024, https://doi.org/10.1038/s41562-023-01800-9 | abstract and parts |
| ch11 606,825 people, 69 loci, 13–16% | Niarchou et al. 2022, https://doi.org/10.1038/s41562-022-01359-x | abstract and parts |
| ch11 Parkinson's gait, 15 people | Thaut et al. 1996, https://doi.org/10.1002/mds.870110213 | abstract |

Own judgement or illustration, marked on the page: why a machine sounds stiff (ch6), default cycle speeds, own patterns, dg-ucurve.
Left out because no source could be opened: Hove and Risen 2009, Kirschner and Tomasello 2010, RTINGS delay tables.

## How the models are checked against something outside them

- Index: weights rebuilt by halving the bar; a second algorithm agrees on 9,363 patterns; hand-worked rhythms; Fitch and Rosenfeld's figure 1 (5) and appendix example (3 by their count, 2 by ours); same order as Gómez et al.'s different measure for three rhythms.
- Polyrhythm: 81 pairs recounted with exact fractions. Swing: Friberg and Sundström's two ends (3.5:1, 1:1) and the 100 ms note.
- Follower: the paper's equations worked tap by tap, a closed form for the lag, and the losing point from "steady lag = half a beat".
- Tapping statistics recover a known mean and spread; in the browser, taps sent 40 ms late are read back on both clocks.

## Graph (for the registrar)

Seven concepts (six plus the frontier) and 12 edges in REGISTRY.json. Chapters that justify them: euclidean-algorithm > polyrhythm-lcm and
simple-ratios-shared-harmonics > polyrhythm-lcm (ch5); resonance > sensorimotor-synchronisation (ch7); sensorimotor-synchronisation > syncopation-groove (ch8);
consonance-culture > metre-across-cultures (ch10); the rest inside the essay.

The text links to `how-the-brain-divides-its-work#ch11` (ch8) and `how-noise-cancelling-works#ch7` (ch7). Both are live in reg-repo but unknown to the old registry in `repo`, so build this essay in a clone of reg-repo.
`how-noise-cancelling-works` ch7 mentions clapping before you hear the drum; it could link here (ch7).
Pages that could link back: why-notes-sound-good-together (ch2, ch9), number-combinatorics (step 1), resonance (step 2), how-habits-form (ch2),
how-the-brain-divides-its-work, how-noise-cancelling-works (ch7).

## Status 2026-12-24 (writer)

Final build, all in this directory:

- `OK arts/music/why-rhythm-moves-us: outputs match the sources`
- `1375/1375 checks passed` (tests/models.cjs)
- `531/531 browser checks passed` (tests/browser.cjs; 1280, 390, 320 px, zh and en, reduced motion, sound engine)
- `PASS: 1757 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`

Every lab and diagram was looked at in screenshots at 320 px in both languages. Not tested: real phones, real Bluetooth delay, and how the sounds are to the ear (headless browser only).
Not registered, not committed. Waiting for review.

## Status 2026-12-24 (reviewer): READY

- Eight labs kept: each does a job no other lab does. The rating lab used three patterns the reader had already heard, with their index, in chapter 4; it now has its own five (index 0, 3, 5, 8, 12) and says that one listener is no evidence.
- Index: the page's rule is the 1984 one (heaviest rest only); the sum and the wrap are later. Labelled in chapter 4 with Fitch and Rosenfeld's way of counting, and tested on their two worked examples. No published values for the clave patterns under this measure were found; the clave values in the tests are worked by hand.
- Tapping lab: bounces dropped, one tap per click, no average when the taps do not follow the clicks, chart line hidden until eight taps count.
- Sound: recorded in headless Chromium; onsets 0 to 1.5 ms after the scheduled time (the attack), no clipping at full volume after the drum was turned down (peak 0.93).
- Replaced: the Snowball conference paper, Wikipedia and the general articles on ban and yan (one stays for the names of the three yan). Removed: ādi tāla.
- Added: doubts and later work on newborns, babies' movement, moving together, and rating against real movement.
- Build this essay in a clone of reg-repo: it links to two pages the old registry lacks.
- Not checked: how it sounds to a person, real phones, real Bluetooth delay.

Verified-By: Claude Code (claude-opus-5-6), separate session from the writer: sources, models, zh/en text, recorded sound, browser at 1280, 390 and 320, canvas sweep

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. One "ask a doctor" is gone.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
