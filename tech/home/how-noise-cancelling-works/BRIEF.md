# How noise cancelling works: brief

Source brief: gap-directions-261210.md, T4. Title from keywords-261223/REPORT.md section 6.
Question: how can playing one more sound make things quieter?

## Chapters

1 how sound cancels sound · 2 how exact (lab) · 3 why low sounds (lab) · 4 where the energy goes · 5 feedforward and the race ·
6 feedback, howling, waterbed (lab) · 7 steady against sudden, LMS (lab) · 8 passive part and voices (lab) ·
9 transparency and call noise · 10 ear pressure, hearing safety, traffic · 11 frontier and reading a graph

Six diagrams: dg-add, dg-energy, dg-race, dg-two, dg-share, dg-modes. dg-add is computed (copy at 90%); the others are schematic.

## Decisions

- **No sound on the page.** A digital sum of a tone and its inverse is not acoustic cancelling, and a tone that goes quiet
  invites the reader to turn the volume up before moving a slider. tests/models.cjs checks that there is no audio code.
- Products are not named in the text; one source URL contains a product name. The three measured pairs are A, B, C (HP1–HP3 in the paper).
- The simple delay formula is stated to hold only when nothing makes up for the delay (ch3 limit); prediction is ch7, feedback stability ch6.

## Sources, and what each supports

| Claim | Source | Read |
|---|---|---|
| ch3 dots, 6.7–94.7 ms settling (ch7), active dominates to 500 Hz (ch8) | Zatorska, Łuczyński, Bartnik 2024, https://www.mdpi.com/2624-599X/6/4/60 , Tables 1–3 and 3.1 | full text |
| ch5: 7 / 5 / 6 samples, 20 → 12 dB, 1500 → 1000 Hz, 5 cm, 16 kHz; test values 7.2 / 4.6 dB, 20 / 15 dB, 2500 / 1500 Hz | Zhang, Qiu, https://opus.lib.uts.edu.au/handle/10453/118176 (accepted manuscript) | full text |
| ch5 192 kHz; ch6 35 people, 3–5 dB and more than 10 dB; ch11 "several decibels" | Hilgemann, Chatzimoustafa, Jax 2024, https://arxiv.org/abs/2509.15864 | text |
| ch6 noise must rise elsewhere | same, section 2.3; Wu, Qiu, Guo 2018, https://opus.lib.uts.edu.au/handle/10453/124026 | text |
| ch8 about 30 dB above 3 kHz, about 35 dB at 250 Hz; ch9 transparency at 75 / 85 dBA | Chong-White, Mejia, Edwards (NAL), The Hearing Review, 12 June 2023, https://hearingreview.com/inside-hearing/research/evaluating-apple-airpods-pro-2-for-hearing-protection-and-listening | full text |
| ch10 80 dB 40 h, 90 dB 4 h, 60%, less need to raise volume | WHO, https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening | page |
| ch10 85 dBA over 8 h, 3 dB halves | NIOSH, https://www.cdc.gov/niosh/noise/about/noise.html | page |
| ch10 not protection unless NRR-labelled | NIOSH, https://www.cdc.gov/niosh/noise/prevent/ppe.html ; OSHA letter, https://www.osha.gov/laws-regs/standardinterpretations/2023-03-06 | page |
| ch10 116 reports, 55% trains, 29% warnings | Lichenstein et al. 2012, https://doi.org/10.1136/injuryprev-2011-040161 (PubMed 22248915) | abstract |
| ch10 sensitivity reported, little literature | Xu, Nielsen 2025, AES headphone conference paper 20, https://aes.org/publications/elibrary-page/?id=22946 | abstract only, through a search result; the page refused automated access |
| ch4 sources closer than a quarter wavelength load each other; far apart, little effect | Elliott, Joseph, Nelson, Johnson 1991, https://doi.org/10.1121/1.402054 | abstract |
| ch4 quiet spot about a tenth of a wavelength across | Elliott, Joseph, Bullmore, Nelson 1988, https://doi.org/10.1016/0022-460X(88)90343-4 | second-hand, from later papers that cite it |
| ch6 waterbed condition | Emami-Naeini, de Roover 2019, https://arxiv.org/abs/1902.11302 (text); with delay: Freudenberg, Looze 1987, https://doi.org/10.1109/TAC.1987.1104547 (as described in arXiv 2510.25131) | see left; also computed in tests |
| ch7 LMS and FxLMS | Kuo, Morgan 1999, https://doi.org/10.1109/5.763310 | bibliographic record only |
| ch9 call noise: several microphones, speech models, under 200 ms mouth to ear | ClearBuds 2022, https://arxiv.org/abs/2206.13611 | text |
| ch10 no pressure change seen | Butterworth 2019, https://soundstagesolo.com/index.php/features/178-eardrum-suck-the-mystery-solved | page; one informal test, labelled so |
| ch11 radio-relay prototype, to 4 kHz | Shen et al., SIGCOMM 2018, https://courses.grainger.illinois.edu/CS598WSI/sp2021/Papers%5CMUTE_SIGCOMM18.pdf | text |
| ch1 Lueg 1934 / 1936 | https://patents.google.com/patent/US2043416A/en | page |

Derived here, with no outside source: the air-spring account (ch4), the 9 cm head-on estimate (ch4), transparency ripple (ch9), travel times (343 m/s).
Own illustration, marked on the page: cup volume and cone size, loop filter, shell values, sound spectra, leak, step size, noise floor.
Left out: preferred-listening-level studies. The explanation of ear pressure is marked as a guess and attributed.
Ch3 data: CC BY 4.0, credited in the footer.

## How the models are checked against something outside them

- Delay formula and LMS: reproduce Zhang and Qiu's published values for first-order noise (0.35 dB or closer for the overall reduction).
- Two-number curve: fitted on every second band of pair A, it predicts the bands left out within 3 dB on average.
- Feedback limit: the formula against a time-stepped simulation 3% below and above the limit; waterbed areas integrated numerically.
- Exposure rule: reproduces the WHO pair of numbers. A-weighting against the standard's table.

## Graph (for the registrar)

Seven concepts (six plus the frontier) and 17 edges in REGISTRY.json. Chapters that justify each:
- interference, sound-waves, superposition > active-noise-cancellation : foundation (ch1)
- active-noise-cancellation > cancellation-delay-limit : foundation (ch3); sampling > cancellation-delay-limit : connection (ch5)
- feedback, freqresp > feedback-waterbed : foundation (ch6); pid-controller (ch6), resonance (ch5, ch6) > feedback-waterbed : connection
- convolution, gradient-descent > adaptive-filter-lms : foundation (ch7); cancellation-delay-limit, impulse > adaptive-filter-lms : connection (ch7)
- cancellation-delay-limit > passive-isolation-voices (ch8), transparency-mode (ch9) : foundation
- cancellation-delay-limit, feedback-waterbed > noise-cancelling-frontier : application (ch11)

Feedforward (ch5) and ear pressure (ch10) have no concept of their own because of the limit of six, so no alias covers them.

Pages that could link back: interference (step 1 or 5), sound-waves (step 5), frequency-response (step 4), pid-control (step 4),
convolution (step 5), gradient-descent (step 4), lti-systems (step 2). `lti-systems` is linked from ch7: the learned weights are
the impulse response of the ear cup.

## Status 2026-12-23 (writer)

Final build, after the last content and code change:
- build-pages --check: `OK tech/home/how-noise-cancelling-works: outputs match the sources`
- tests/models.cjs: `838/838 checks passed`
- tests/browser.cjs (zh and en at 1280, 390, 320 px, and 390 px with reduced motion): `184/184 browser checks passed`
- canvas sweep: `PASS: 636 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- concepts and edges against site-registry.json: no collisions, no missing endpoints

Not registered, not committed. Waiting for review.

## Status 2026-12-23 (reviewer)

READY. Corrected, zh and en together:
- ch3: the two-number model fits pair A only; B and C miss by 3.7 and 2.6 dB, little better than a flat line. The text and a new lab verdict say so. Delay is a ceiling. The 3 dB listing rule and CC BY 4.0 are stated.
- ch4: acoustic load and the quarter-wavelength limit added with a source; the head-on 9 cm estimate set beside the tenth-of-a-wavelength result.
- ch5: "tick" defined; the 7 ticks explained. ch6: the waterbed law now carries its condition (stable loop and parts, any delay, all frequencies).
- ch7: impulse response linked to lti-systems; LMS source added. ch8: illustrative values labelled in the lab; zh canvas label corrected.
- ch9: call noise sourced and reworded. ch10: ear pressure attributed and kept uncertain; pedestrian figures cited to the paper. ch11: above zero can also mean a late copy.

Checks on the final build:
- build-pages --check: `OK tech/home/how-noise-cancelling-works: outputs match the sources`
- tests/models.cjs: `855/855 checks passed`
- tests/browser.cjs: `274/274 browser checks passed`
- canvas sweep: `PASS: 636 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- ids, aliases, edge endpoints and related pages against site-registry.json: no problems

Not verified in full text: the 2025 AES paper, Elliott 1988 and 1991, Freudenberg and Looze 1987, Kuo and Morgan 1999, Lichenstein 2012 (abstract).

Verified-By: Claude Code (claude-opus-5-6), independent reviewer: cold read of both languages, sources, models recomputed separately, labs and diagrams at 320 px

## Status 2026-12-23 (registrar)

Registered as tech/home, stage senior. All 17 proposed edges added after checking each against its chapter. 降噪 became a search name of
active-noise-cancellation. The comment on the measured data in models.js now also gives the paper's address, the licence address and what was done with
the numbers; the footer credit is unchanged. Back-links added on interference (question 3, where headphones were already mentioned), sound-waves (step 5),
frequency-response (step 4), pid-control (step 4), convolution (step 5), lti-systems (step 2) and gradient-descent (step 4).
There was no draft check in the tests to flip.

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. The advice on ear trouble is gone; the page says that it cannot tell the causes apart.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
