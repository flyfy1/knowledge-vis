# Why concert halls sound good: brief

Source brief: round-6/BRIEFS-11-20.md, brief 20. New subtopic `arts/architecture` (建筑 / Architecture), shared with `how-brunelleschis-dome-was-built`.
Question: the same orchestra sounds alive in one hall and dead in another; what does the room do?

## Chapters

1 direct sound, early reflections, reverberation (lab 1) · 2 echo and reverberation · 3 reverberation time, Sabine, where it fails (lab 2) ·
4 how long is right (lab 3), Epidaurus · 5 shoebox, Philharmonic Hall, vineyard, Shenzhen · 6 sound from the side, two ears (lab 4), louder and brighter ·
7 how preference is tested · 8 audience and seats (lab 5) · 9 adjustable and electronic reverberation · 10 frontier, December 2026 · 11 where to sit

Twelve diagrams, all written by tools/diagrams.cjs. In dg-three the first arrivals are those of lab 1's opening setting.

## Decisions

- **No named hall in any lab, and none is graded.** Lab 1 is an empty box; mid-hall it gives gaps of 20 to 30 ms, longer than Beranek's 15 ms for Boston. The text says that balcony fronts shorten the gap.
- **Not rebuilt from live pages**: a playable echo (`convolution#step5`), reverberation from an impulse response (`lti-systems#step6`), distance from an echo (`sound-waves#step4`). They are linked.
- **0.161 and 0.164**: the first follows from 24 ln 10 / c at 343 m/s; the second is the mean Sabine measured. Both are given.
- **Boston, 2.31 s forecast and 1.9 s in Beranek**: printed side by side; the page does not claim to explain the whole difference.
- **Rays, not only two formulas**: lab 2 counts 1,500 seeded rays (12,000 when the floor alone absorbs more than 0.8 of what hits it; with 1,500 the few survivors made T up to 80% too long), slope read from −5 to −25 dB, so the reader sees which formula is right. With all the absorption on the floor and smooth walls the decay is not straight, and the lab gives no T60.
- **Audience by area** (Beranek), with counting heads as the foil. Seats at 0.75 per m² are my setting; Shenzhen's published pair (2.2 s and 2.0 s) implies 0.12 m² per added person, which agrees with it at 0.55 m² per seat.
- **The whisper at Epidaurus**: the page gives a sum (76 dB needed at 1 m to match 40 dB(A) at 60 m), then the Eindhoven measurements of 2017 (264 places; abstract, and the university's news page for the front row and the projected voice).
- **Taste is called taste**: chapter 7 separates blind comparison from rankings by conductors and critics.
- **Sound**: no AudioContext before a press; one sound at a time; Stop on the same button; stops when the lab leaves the screen or the tab is hidden. Every sound has a ceiling of 0.3. The slider starts at 40% (peak at most 0.12) and at full reaches 0.75 at most. The level picture of lab 3 and the waves of lab 4 are drawn from the array that is played.
- **Own settings, labelled on the page**: 42 m and nine tenths per bounce (lab 1), rays and starting point (lab 2), tone, delay and strength of the tail (lab 3), 18 cm, 500–2,000 Hz, 20 ms (lab 4), soft seats (lab 5).

## Sources, and what each supports

| Claim | Source | Read |
|---|---|---|
| occupied times, 1.7–2.0 s, 15 and 35 ms, Boston story, 22.9 m, absorption by area, 1 − IACC, chamber halls, small room | Beranek, Heyser lecture, AES, 2007, https://www.aes.org/wp-content/uploads/2023/08/AES123heyser-Beranek.pdf | text |
| Fogg room 5.61 to 0.75 s, 0.164, 0.96 per m², 0.44 per person, half the audience sent out in 1899, Boston 18,300 m³ and 2.31 s | Sabine, Collected Papers, 1922, https://archive.org/details/collectedpaperso00sabi | machine-read text; the table recomputed |
| Eyring's formula | Eyring 1930, https://doi.org/10.1121/1.1915175 ; https://en.wikipedia.org/wiki/Reverberation | title; page |
| precedence effect | Litovsky et al. 1999, https://doi.org/10.1121/1.427914 | abstract |
| control rooms 0.2–0.4 s | EBU Tech 3276, https://tech.ebu.ch/docs/tech/tech3276.pdf | text |
| Notre-Dame, about 6 s | Katz, Weber 2020, https://doi.org/10.3390/acoustics2040044 | text |
| piano and violin | Hidaka, Nishihara 2022, https://doi.org/10.1121/10.0009931 | abstract |
| Epidaurus, measured 28 April 2004 | Vassilantonopoulos et al. 2011, http://www.ancientacoustics2011.upatras.gr/Files/Vassilantonopoulos%20et%20al._Epidauros%20Measurements.pdf | text |
| Epidaurus, coins, matches, whispers | Hak et al. 2017, https://doi.org/10.1121/1.4988616 ; https://cursor.tue.nl/en/news/2017/oktober/superb-acoustics-greek-theaters-proven-mythical | abstract; news page |
| Epidaurus, explanations | Declercq, Dekeyser 2007, https://doi.org/10.1121/1.2709842 ; Kaleris et al. 2023, https://doi.org/10.1051/aacus/2023059 | abstracts |
| Philharmonic Hall, measurements | Schroeder et al. 1966, https://doi.org/10.1121/1.1910092 | abstract; occupancy not stated |
| Philharmonic Hall, history; sixty halls in twenty countries | https://www.akutek.info/articles_files/philharmonic_hall.htm ; 2022: Scarbrough 2023, https://doi.org/10.1121/at.2023.19.4.41 | page; text, by one of the hall's acousticians |
| Berlin Philharmonie, year and layout | the orchestra's own account, https://artsandculture.google.com/story/TQUBm7rKhmhCJg | page |
| side reflections, 1967 to 1981 | Marshall 1967, Barron 1971, Barron and Marshall 1981: titles only; credited in Lokki, Pätynen 2019 | titles; text |
| criticism of vineyard halls | Lokki, Pätynen 2019, https://doi.org/10.3390/acoustics1020025 | text; an opinion paper |
| Shenzhen; Shanghai | Nagata Acoustics, https://www.nagata.co.jp/wp-nagata-corp/wp-content/uploads/2024/07/shenzhenconcerthall.pdf ; https://www.nagata.co.jp/projects/3557/ | the designers' own figures |
| louder and brighter | Pätynen et al. 2014, https://doi.org/10.1073/pnas.1319976111 ; 2016, https://doi.org/10.1121/1.4967157 ; Lokki, Pätynen 2011, https://doi.org/10.1121/1.3647866 | abstracts |
| preference tests | Schroeder et al. 1974, https://doi.org/10.1121/1.1903408 ; Lokki et al. 2012, https://doi.org/10.1121/1.4756826 ; 2016, https://doi.org/10.1121/1.4958686 ; Kuusinen, Lokki 2020, https://doi.org/10.1121/10.0001915 | abstracts |
| assisted resonance | Parkin, Morgan 1970, https://doi.org/10.1121/1.1912240 ; later retired (no year on the page): https://en.wikipedia.org/wiki/Royal_Festival_Hall | abstract; second-hand |
| frontier | Haapaniemi, Lokki 2015, https://doi.org/10.1037/pmu0000070 ; Llorca-Bofí et al. 2026, https://doi.org/10.1121/10.0046099 | abstracts |

Not opened: Beranek's book, ISO 3382. The seat list in chapter 11 is derived from the page, not tested.

## How the models are checked against something outside them

- Lab 1: path lengths against a search over points of the wall; the width rule at all 12,673 centre-line settings.
- Lab 2: mean free path against 4V/S; both formulas against the count at 5%; the count lies between them from 10% to 95%.
- Lab 3: the finished sound against direct sums of notes and tail; its decay measured again; C80 of the tail against the closed form.
- Lab 4: likeness against the correlation of the finished noise. Lab 5: Sabine's own table.

## Graph (for the registrar)

Seven concepts (six plus the frontier) and 8 edges in REGISTRY.json. Chapters that justify them: sound-waves > early-reflections (ch1); early-reflections > reverberation-time (ch1, ch3);
reverberation-time > sabine-eyring-limits (ch3, second half); early-reflections > lateral-reflection-spaciousness (ch6); lateral-reflection-spaciousness > hall-preference-tests (ch6, ch7);
reverberation-time > audience-absorption (ch8); audience-absorption > passive-isolation-voices (ch8, absorbing is not blocking); hall-preference-tests > hall-acoustics-frontier (ch10). No link to `decibel` (planned) or to the dome essay (not live).
Pages that could link here: `sound-waves`, `standing-wave`, `lti-systems`, `convolution`, `how-noise-cancelling-works`, `how-instruments-make-sound`.

Status 2026-12-25 (writer): essay, models, labs, diagrams and tests written in both languages; not registered, no git.

- `OK arts/architecture/why-concert-halls-sound-good: outputs match the sources`
- (writer's run) `297/297 model checks passed`, `597/597 browser checks passed`, canvas sweep and canvas growth pass

Labs and diagrams were looked at in screenshots at 320 px in both languages. Not tested: how the sounds are to the ear, real phones.

Status 2026-12-25 (reviewer): READY for registration. Read cold in both languages, numbers recomputed with separate code, sources reopened.
Corrected: the ray count with an absorbing floor, now also explained in chapter 3; the whisper (now measured, not only summed); 76 dB is a loud voice, not a raised one; Declercq's noise is not called low; the two reverberation times of 1966 belong to two parts of the decay; Berlin and New York 2022 no longer rest on Wikipedia; the year 1998 is gone; the older work on side reflections is named; Shenzhen's rounding is stated.
Level of the sound, rendered offline at 48 kHz: at the opening setting (40%) peak −20.5 dBFS or lower, mean −33 to −39 dBFS; at full, peak −4.5 dBFS or lower, mean −17.5 dBFS or lower.
Checks: 322/322 model checks, 605/605 browser checks, canvas sweep (971 states) and canvas growth pass.
Open: nobody has listened to the sounds; real phones not tried; the abstracts of Marshall and Barron could not be read.

Verified-By: independent reviewer agent (claude-opus-5-6), 2026-12-25: own code for the models, sources, browser at 1280, 390 and 320 px
