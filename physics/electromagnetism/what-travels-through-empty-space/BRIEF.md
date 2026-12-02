# BRIEF — what-travels-through-empty-space

Author: Claude Code (claude-fable-5-2), 2026-11-18. Chinese only; `content.en.md` is a structural stub written by
`tools/en-stub.cjs` (page.json `"languages": {"en": "stub"}`). Status: unregistered draft (no `"status"` in page.json),
not translated, not independently reviewed. Queue entry: `specs/essay-briefs/QUEUE-DEEP2.md` §3.

Title: 信号穿过真空的时候，到底是什么在传 / What Is Actually Travelling When a Signal Crosses Empty Space.

## What the page is

13 chapters, 14 models (labs), 12 static diagrams (each a wide and a narrow inline SVG), 2 formula blocks.

1. Fields as real things; ε₀ and μ₀ as bench-top constants. No model. Links electric-fields, magnets, magnetic-force,
   electromagnetic-induction.
2. Maxwell's four laws in words; the displacement current. Fig 1 (four laws), Fig 2 (one loop, two surfaces).
   Lab: a charging capacitor — wire current, ε₀ dΦ/dt by finite difference, B on a loop in the gap and round the wire,
   with Maxwell's term switched off.
3. The wave equation from the two curl laws; c = 1/√(μ₀ε₀). Fig 3 (E, B, direction), Fig 4 (Yee grid).
   Lab: 1-D FDTD between metal walls; Courant number slider; measured speed, energy, blow-up above S = 1.
4. In a material v = c/n; Fresnel at normal incidence. Fig 5. Lab: the same grid with an index step.
5. Radiation from accelerating charges: the kink, Larmor, sin²θ, why atoms should collapse classically; dipoles.
   Fig 6. Lab: centre-fed dipole of any length (pattern, directivity, radiation resistance, beamwidth, lobes).
6. Poynting flux, inverse square, radiation pressure; polarisation and Malus. Fig 7.
   Labs: sunlight against distance from the Sun; polarisers inserted between a crossed pair.
7. One spectrum: λ, f, hf against kT; ionisation; the 2.45 GHz myth; infrared and greenhouse; phone exposure as the
   agencies state it. Fig 8. Labs: the whole spectrum; Debye water.
8. The atmosphere. Fig 9. Lab: ITU-R P.676-13 line-by-line absorption, 1–1000 GHz, at the ground or to zenith.
9. Carrying information: AM, FM, QAM, bandwidth; Friis. Fig 10.
   Labs: modulate a carrier and see the DFT spectrum; four link budgets (Wi-Fi, phone to tower, GPS, Voyager 1).
10. Fibre: total internal reflection, loss against wavelength, why 1550 nm. Fig 11. Lab: loss curve and span.
11. Diffraction limit and phased arrays. Fig 12. Labs: two Airy patterns; N-element array factor with steering.
12. Frontier as of November 2026, split into established / demonstrated / claimed-or-planned.
13. Four questions to ask of any link; reading list; sources.

Limits stated on the page: the FDTD is one-dimensional, lossless and non-dispersive; the dipole assumes a sinusoidal
current on a thin wire (real half-wave antennas are cut to about 0.47–0.48 λ); water is a single-relaxation Debye model
at 25 °C; the atmosphere is the mean reference atmosphere with gases only (no rain, cloud or ionosphere); link budgets
are free-space; fibre loss is Rayleigh + infrared edge only (no OH peak, no bending); the array is isotropic elements.

## Sources (opened 2026-11-18 unless noted)

Constants and textbook results
- CODATA 2022 (μ₀, ε₀, h, e, k, mₑ, a₀); SI 2019 exact values. From memory, cross-checked by c = 1/√(μ₀ε₀) to 1e-9.
- IAU 2015 Resolution B3: nominal solar luminosity 3.828e26 W, irradiance 1361 W/m². From memory.
- K. S. Yee, IEEE Trans. Antennas Propag. 14(3), 1966 (the grid). Not opened; the scheme is the textbook one.
- Balanis, Antenna Theory (dipole D, Rr, HPBW; uniform array HPBW); Griffiths, Electrodynamics (Larmor, classical atom
  lifetime); Born & Wolf (73.5% Rayleigh dip). Values typed into tests/models.cjs from memory of these books.
- ITU-R P.676-13 (08/2022), Annex 1 line-by-line. Line tables taken from the ITU-Rpy GitHub mirror, not from the ITU
  PDF; the implementation reproduces ITU's own validation rows (ITURP676-13_gamma.csv, 350 rows) to 1e-14. Ten of those
  rows are typed into the test. P.835 reference atmosphere constants are from memory.

Agencies and standards
- ICNIRP, https://www.icnirp.org/en/frequencies/radiofrequency/index.html — heating is the only substantiated effect.
  Limits 0.08 W/kg whole body, 2 W/kg head and torso over 10 g (ICNIRP 2020, Health Physics 118(5)): via secondary
  sources, the guideline PDF was not opened.
- FCC 1.6 W/kg over 1 g (47 CFR 1.1310): via search results; fcc.gov returned 403.
- WHO radiofrequency fact page — the Environmental Health Criteria monograph is still not published.
- IARC Monographs vol. 102 (2013; evaluation 2011): group 2B. From memory.
- Karipidis et al., Environment International 191, 108983 (2024). Abstract via search; criticism noted on the page.

Frontier (all in models.js `FRONTIER`)
- Voyager 1 one light-day on 2026-11-18, 173.14 au: https://earthsky.org/space/voyager-1-1-light-day-from-earth-november-17-18-2026/
  (dated 2026-11-17, attributing NASA). Transmitter 22–23 W (22.4 used), 3.7 m dish, 8.4 GHz, 160 bit/s: NASA Voyager
  pages via search.
- NICT 1.02 Pb/s, 1,808 km, 19 cores, 0.125 mm cladding: https://www.nict.go.jp/en/press/2025/05/29-1.html (2025-05-29).
- NICT/UCL 450 Tb/s, 39 km of installed fibre in London: https://www.eurekalert.org/news-releases/1130094 (2026-06-01;
  OFC 2026 postdeadline, 2026-03-19). The release says the signal "occupied 42.4 THz" and gives 1,264.0–1,617.8 nm,
  which is 51.9 THz edge to edge; the page states both and says the release does not explain the difference.
- Hollow-core fibre 0.091 dB/km at 1550 nm, < 0.2 dB/km over 66 THz: Petrovich et al., Nature Photonics 19, 1203–1208
  (2025), doi 10.1038/s41566-025-01747-5. Search summary only; the paper was not opened.
- 3GPP 6G timeline: https://www.ericsson.com/en/blog/2026/6/6g-standardization-key-milestones-and-ran-decisions
  (2026-06-12) — a vendor's account, not a 3GPP document.
- WRC-27 agenda item 1.7 bands (WRC-23 Resolution 256): via a CEPT brief in search results.
- IEEE 802.11be published 2025-07-22: IEEE SA record via search. 320 MHz and 4096-QAM: from memory.
- IEEE 802.11bn draft, approval forecast 2028: trade press.
- DOCOMO/NTT/NEC/Fujitsu 100 Gb/s at 100 and 300 GHz over 100 m (2024-04-11): reprints of the release.
- NASA DSOC: https://www.nasa.gov/missions/psyche-mission/nasas-deep-space-communications-demo-exceeds-project-expectations/
  (2025-09-18).
- Starlink direct-to-cell satellite count (> 650, October 2026): aggregator sites only.
- ASML EXE:5200B product page (NA 0.55, 8 nm). Deliveries, Intel acceptance (December 2025) and volume production
  2027–2028: trade press.
- LCLS-II first light September 2023; LCLS-II-HE 8 GeV, first light planned October 2027: SLAC material via search.

## Not verified from a primary source

- Debye parameters for water at 25 °C (ε_s 78.36, ε_∞ 5.2, τ 8.27 ps; Kaatze 1989). Search confirmed about 78.4 and
  8.2–8.3 ps only.
- Fibre infrared-absorption constants 7.81e11 · exp(−48.48/λ) dB/km (Keiser's textbook form), from memory.
- FR1/FR2 ranges (3GPP TS 38.104), GPS −158.5 dBW (IS-GPS-200) and the 25 W / 13.5 dBi GPS budget.
- ICNIRP and FCC limit values, the hollow-core paper, the Starlink count, the Wi-Fi 8 date, the high-NA schedule, the
  LCLS-II-HE date, the DOCOMO original release (see above).
- Solid-silica loss floor "0.14–0.2 dB/km" in ch12 (record pure-silica-core fibres are about 0.14 dB/km): from memory.
- The rain sentence in ch8 and "0.47–0.48 λ" in ch5 are textbook generalities, not checked against a source.

## Tuned, not sourced

- Fibre: Rayleigh coefficient 0.9 dB/km·µm⁴, core index 1.468, index step 0.36% (chosen so 1310/1550 nm land in the
  usual 0.32–0.35 / 0.18–0.20 dB/km bands).
- Link presets: Wi-Fi 0.1 W, 2 dBi, 10 m, 20 MHz, 6 dB noise figure; phone 0.2 W to a 17 dBi tower at 2 km, 10 MHz;
  GPS receiver 2 dB noise figure; Voyager antenna efficiencies 0.6 and 0.65, system temperature 20 K.
- Eye pupil 3 mm; ionisation threshold "about 10 eV" (a convention); band edges of the spectrum (conventions);
  water-vapour scale height 2 km; capacitor (9 V, 1 kΩ, 5 cm plates, 1 mm gap) and grid sizes (600 cells, 1 mm).

## Decisions

- The FDTD lab shows E and c·B on separate tracks so the reader sees that they move together and that only E flips at a
  metal wall. The update contains only μ₀, ε₀, dx and dt; c is measured from the pulse, not written in.
- "Blown up" means the field passed 1000 times the launch amplitude; the grid stops on that step.
- Fresnel validity is limited to n in [1, 3] in the lab: beyond that the pulse is too few cells wide in the dense side.
- Phone exposure: only what ICNIRP, WHO and IARC state, with the limits and the open WHO assessment; no verdict added.
- Essays named by title only (unregistered drafts): 《一根线到底能传多少信息》, 《芯片为什么越来越难做》.
- Bindings are language-neutral, so dates are written out in the prose and checked against `FRONTIER` in the test.

## Checked / not checked

Checked (2026-11-18): build of this directory; `tests/models.cjs`; `tests/browser.cjs` in Chinese at 1280/390/320
(overflow, clipping, 48 px targets, every live-sentence branch, keyboard, reduced motion, console errors);
`tests/canvas-text-overlap.cjs --sweep`; screenshots of all 12 diagrams and 14 labs at the three widths.

Not checked: English (stub); independent review; registration, atlas import, provenance label; real devices; screen
readers beyond aria-labels; items listed under "Not verified from a primary source".

## Facts that will go stale

Everything in ch12 and the Voyager distance (173.14 au on 2026-11-18, growing about 3.6 au a year), each with its URL
and date above. Most likely to change first: Starlink satellite count; 3GPP Release 20/21 dates and the WRC-27 outcome
(late 2027); IEEE 802.11bn approval; fibre capacity and hollow-core loss records; high-NA EUV production dates;
LCLS-II-HE first light; publication of the WHO radiofrequency monograph; any revision of ICNIRP or FCC limits;
ITU-R P.676 revisions (‑13 used).

## Site gaps noticed

No page on: decibels; complex permittivity / dielectrics; antennas; Shannon capacity (the information essay is an
unregistered draft); Bessel functions; the ionosphere.

## Round 3 finish (2026-12-02)

Finisher: Claude Code (claude-opus-5-5), per `.agent/graph-r3/FINISHER.md` and TASK-graph-r3.md §3.B1. The header
above is stale on one point: `content.en.md` is a full Haiku translation (2026-11-18), not a stub. Both languages were
edited in step. page.json version is now 20261202a, and provenanceNote now says "English is an AI translation, review
pending". `status` is still absent.

### Translator doubts (essays-status-20261119), resolved
1. **Fig. 2 caption (zh and en).** It now says that the current through the flat surface is I and through the bulging
   one is 0, so the same loop gets two different B values.
2. **Section-link text.** `inside-a-phone#radio` is headed 距离、噪声与香农 / "Distance, noise and Shannon"; the link
   text now quotes that heading, not the concept title.
3. **High-NA date attribution.** It was the CEO: Christophe Fouquet (傅恪礼) told Bloomberg in December 2025 that broad
   HVM is 2027–2028, as relayed by TrendForce on 2025-12-16. The Bloomberg original was not read. ch12 #c4 now names
   him, the outlet and the date. It also adds the CTO's February 2026 Reuters remark (two to three more years of
   integration; search summary only).

### Corrections and additions (all mirrored in en)
- **ch2 law.** "在 1830 年代以前" was wrong because Faraday's law dates from 1831. It now reads "到 1830 年代（法拉第定律是 1831 年）".
- **ch7.** Added: an IARC advisory group (2024) put RF among its 2025–2029 re-evaluation priorities, and I found no
  result as of 2026-11. WHO's EHC is still "to be published" on its RF page, so the existing sentence stands.
- **ch10 limits.** The 1550 nm band is now 0.18–0.22 dB/km, per Corning SMF-28e+ LL and Prysmian datasheets.
- **ch12 #e3.** "0.14–0.2, barely fallen in four decades" is replaced with: ordinary SMF 0.18–0.22; NTT 0.20 in 1979
  (Miya et al., Electron. Lett. 15(4)); record 0.1397 dB/km (Sumitomo, OFC 2024; 0.1419 in 2017).
- **#d1.** The 39 km is a loop. 450 Tb/s is an estimate assuming ideal error correction (GMI); the paper's abstract gives
  about 418 Tb/s decoded (UCL Discovery, via the fact-checker, not opened by me). UCL is now named as a partner.
- **#d3.** "微软和南安普顿大学" is now "微软在英国南安普顿的团队". The paper's caveat about measurement methods is
  confirmed (cutback, insertion and OTDR disagree; they ask for longer fibres).
- **#d5.** DSOC: "ended September 2025" is now "NASA announced completion in September 2025". The en number phrasing
  "3,100 ten thousand kilometres" was a translation bug; it is now "× 10⁴ km (about 31 million)", and likewise × 10⁸ km
  for the 4.94 figure.
- **#d6.** Starlink D2C "650 多颗" was wrong as an in-orbit count. It is now about 640 in orbit and 674 launched as of
  mid-October 2026 (Jonathan McDowell's tally via secondary sites; still not primary). T-Mobile went commercial on
  2025-07-23, texts first, with app data planned from 2025-10. FRONTIER.d2c is now {starlinkSats: 640, launched: 674}.
- **#d8.** Rewritten:
  - Intel acceptance of the EXE:5200B in December 2025 (trade press).
  - Samsung and SK hynix installs are labelled "reported".
  - New fact: ASML's release of 2026-07-15 says specific Intel 18A layers are qualified on High-NA and some Panther Lake
    processors made with it ship in volume, which Intel calls an industry first (company claim). Read via the Finviz
    reprint; asml.com returned 403.
  - Links to `why-chips-are-hard#ch11`, whose 2026-09 Semicon Taiwan figures agree.
- **#c2.** WRC-27 AI 1.7 bands are regional: 4.4–4.8 GHz in Regions 1 and 3; 7.125–8.4 GHz in Regions 2 and 3, part of
  it in Region 1; 14.8–15.35 GHz global (CEPT draft brief). The text now says so.
- **#c3.** The Wi-Fi 8 date source is now the IEEE TGbn timeline (RevCom approval May 2028), not trade press.
- **#c5.** LCLS-II-HE has no firm date. The text now says: SLAC 2024 "as early as 2027"; an internal 2025 schedule
  around Oct 2027; completion around 2030.
- **Footer.** Sources were updated, with a recheck date of 2026-12-02.

Confirmed unchanged:
- Voyager 1 one light-day on 2026-11-18, 05:16 EST (NASA, science.nasa.gov/mission/voyager/voyager-1/voyager-1-what-is-a-light-day/). 173.14 au is c·86 400 s / au, computed, not quoted.
- DOCOMO 2024-04-11.
- NICT 1.02 Pb/s (OFC, 3 April 2025).
- Petrovich 0.091 dB/km and 66 THz (Nat. Photon., published 2025-09-01).
- DSOC 267 Mb/s, 494 Mkm, 65 passes, 13.6 Tb.
- 802.11be published 2025-07-22 (search summary).
- Ericsson 6G timeline.
- Kao 1966 (< 20 dB/km) and Corning 1970 (~17 dB/km).
- Rain at 30 GHz "several dB/km" (P.838-3: about 4–5 dB/km at 25 mm/h).
- P.835 7.5 g/m³ with a 2 km scale height.
- Half-wave dipole about 0.47–0.48 λ.
- ICNIRP 0.08 and 2 W/kg (secondary).
- IARC 2B in May 2011.
- Karipidis 2024 conclusion; the criticism (Frank et al.) and the authors' reply (Env. Int. 195, 109201) exist.

**Still unverified from a primary source:**
- Kaatze 1989 Debye values 78.36 / 5.2 / 8.27 ps (paper exists, table not seen).
- Keiser's IR constants 7.81e11 and 48.48 (course slides match; the book was not seen).
- FCC 1.6 W/kg over 1 g.
- IS-GPS-200 −158.5 dBW. The FCC filing does support 25 W, 13.5 dBi and an EIRP of about 26.5 dBW.
- TS 38.104 FR1/FR2 (secondary excerpts agree).
- WRC-23 Resolution 256 text.
- Voyager transmitter 22.4 W (sources say 22–23 W).
- The Starlink count.
- Bloomberg's original CEO quote.
- Maxwell's 1862 quotation, verbatim.

### Links (must-links from §3.B1)
- **Added (zh and en):**
  - `power-converters#step2` / `#step1` (capacitor, inductor; ch1)
  - `why-the-sky-is-blue#ch7` (Mie and white clouds; ch5)
  - `why-the-planet-warms#ch3` (emission height; ch7)
  - `modulation`, `fourier#step5` (spectrum) and `sampling` (ch9 and the ch13 list)
  - `reflection-refraction` at the critical angle (ch10, as the Snell link)
  - `how-pcie-works#ch8` (loss per frequency on a wire; ch10)
  - `why-chips-are-hard#ch5` / `#ch6` (ch11)
  - `why-chips-are-hard#ch11` (ch12 #d8)
  - `why-chips-are-hard` (ch13 list)
- **Already present:** electric-fields, magnets, magnetic-force, electromagnetic-induction, interference, double-slit,
  standing-wave, photoelectric-effect, blackbody-radiation, why-the-sky-is-blue#ch2, why-the-planet-warms#ch2,
  inside-a-phone#gps / #radio, relativity.
- **Plain-text draft mention to convert at registration:** 《一根线到底能传多少信息》 / "How Much Information Can One Wire
  Really Carry" (`tech/networks/how-much-a-wire-can-carry`), in ch9 ¶ on QAM and in ch13 #links. That sentence says
  "登记后这里会加上链接"; rewrite it when linking.

### REGISTRY.json: 21 concepts cut to 12 (one per chapter 1–12)
`em-field-as-real-thing` #ch1, `maxwell-equations-integral` #ch2, `em-wave-equation` #ch3, `refractive-index-fresnel` #ch4,
`radiation-accelerating-charge` #ch5, `poynting-inverse-square-pressure` #ch6, `em-spectrum-photon-energy` #ch7,
`atmospheric-windows` #ch8, `friis-link-budget` #ch9, `optical-fibre-loss-1550` #ch10, `diffraction-limit-rayleigh` #ch11,
`em-frontier-2026` #ch12.

- **Merged in as aliases:**
  - displacement current → maxwell
  - FDTD and Courant condition → wave equation
  - half-wave dipole, antenna and dBi → radiation
  - polarisation and Malus → poynting
  - microwave oven, phone radiation and SAR → spectrum
  - phased array, beamforming and grating lobes → diffraction
- **Dropped:** `modulation-am-fm-qam` (link `modulation`) and `four-questions-for-a-link` (rule 1).
- **Aliases removed per ruling:** 边带 / sidebands, 太阳常数 / solar constant, 偶极辐射 / dipole radiation, 液晶屏原理 / how
  LCD works, high-NA EUV, 光纤传输纪录 / fibre capacity record (§3.B4), 光刻分辨率 / lithography resolution (the title
  of `optical-lithography-resolution`). I also left out "Massive MIMO", so it doesn't pre-empt B4's `+mimo-capacity`.
- **Collision scan** against site-registry concepts (aliases and titles) and atlas/graph/aliases.json: only the ruled
  moves collide. 瑞利判据 / Rayleigh criterion and 数值孔径 / numerical aperture move from
  `optical-lithography-resolution` to `diffraction-limit-rayleigh`; the registrar must remove them from the live holder.
  高斯定律 / Gauss's law, 安培定律 / Ampere's law and 全反射 / total internal reflection have no live holder and stay here.
  Note that 全反射 is in the *title* of `snell` ("Snell关系与全反射"), so the registrar may prefer to leave the bare term
  with `snell`.

### Edges for the registrar (as ruled in §3.B1)
`electric-fields>+em-field-as-real-thing:foundation`, `electromagnetic-induction>+maxwell-equations-integral:foundation`,
`capacitor>+maxwell-equations-integral:connection`, `+maxwell-equations-integral>+em-wave-equation:foundation`,
`+em-wave-equation>+refractive-index-fresnel:foundation`, `snell>+refractive-index-fresnel:foundation`,
`+em-wave-equation>+radiation-accelerating-charge:foundation`,
`+radiation-accelerating-charge>rayleigh-inverse-fourth-power:connection`,
`+radiation-accelerating-charge>+poynting-inverse-square-pressure:foundation`,
`+em-wave-equation>+em-spectrum-photon-energy:foundation`, `photoelectric-effect>+em-spectrum-photon-energy:connection`,
`+em-spectrum-photon-energy>+atmospheric-windows:foundation`, `+atmospheric-windows>greenhouse-one-layer:connection`,
`+poynting-inverse-square-pressure>+friis-link-budget:foundation`, `path-loss-shannon-capacity>+friis-link-budget:foundation`,
`modulation>+friis-link-budget:connection`, `+refractive-index-fresnel>+optical-fibre-loss-1550:foundation`,
`interference>+diffraction-limit-rayleigh:foundation`, `+diffraction-limit-rayleigh>optical-lithography-resolution:foundation`,
`+friis-link-budget>+em-frontier-2026:application`.

### Models and tests
- **Spot re-derivation (independent, by hand or Python):** all match the bindings.
  - ch2: C = 69.5 pF, τ = 69.5 ns, B = 36 nT.
  - ch6: 716 V/m, 3.38 µT, 4.54 µPa, 9.08 N, Mars 586 W/m², Voyager 0.045 W/m².
  - Polarisers: 26.5% and 39.0%.
  - ch7: Debye peak 19.2 GHz; ε″ 9.17 at 2.45 GHz; power penetration depth 1.9 cm.
  - ch9: free-space loss 60.2, 182.5 and 319.2 dB; Voyager gains 48.0 and 73.9 dBi; Pr 4.3e-19 W.
  - ch10: critical angle 85.1°, acceptance 7.1°, minimum at 1549 nm, 0.176 dB/km.
  - ch11: eye 46″, Hubble 0.058″, EHT 26 µas, array HPBW 6.35° and 7.33°.
- **Narration:** read every branch condition in app.js against the zh/en templates; no mismatches. One nuance, left as
  is: the ch5 dipole at L = 1.05–1.15 λ says the pattern splits into 3 lobes, which is true, but the side lobes are
  under 2% of the main lobe.
- **tests/models.cjs:**
  - The script-version check now reads page.json.
  - The concept check now requires exactly #ch1–#ch12.
  - New prose checks: 418, 674, 0.1397/1979, the High-NA date and attribution.
  - d2c expectation is now 640.
  - Result: **572/572 checks passed** (fewer than 595 because there are fewer concepts).
- **Builds and other checks:**
  - `node scripts/build-pages.cjs <dir>` rebuilt; `--check` says OK (outputs match sources).
  - `tests/google-analytics.cjs` passes.
- **Smoke:** `.agent/graph-r3/b1-finisher/smoke.cjs` (Playwright, own server) loaded zh (zh-CN locale) and en. 14 live
  sentences filled, no console errors.
- **Not run:** `tests/browser.cjs`. It still has a block asserting that "the English stub keeps Chinese"; that block is
  stale now that English exists and needs updating before anyone runs it.

### Ready for
Independent review, then registration. The English was edited alongside the Chinese, so no separate translation pass
is needed unless the reviewer wants one.

## Status 2026-12-02 (reviewer)

Verified-By: Claude Code (claude-opus-5-5), independent reviewer per `.agent/econ-graph-r2/REVIEWER.md`.

**Scope:**
- every bound number except ch3 FDTD and ch8 P.676;
- frontier sources, as listed below;
- en against zh: a mechanical paragraph-by-paragraph diff of bindings and digits, plus a read of ch7 health and ch12;
- every `[[...]]` target, checked for the content the sentence claims.

Scripts are in `.agent/graph-r3/b1-review/`.

### Models
Independently re-derived in `rederive.py` and `ch5_and_diff.py`. All of these match:
- ch2: 69.5 pF, 69.5 ns, 36 nT.
- ch4: 4%, 2.0%, 17%.
- ch5:
  - classical atom a0³/(4re²c) = 1.56e-11 s;
  - half-wave dipole by numerical integration: D 1.641, 2.15 dBi, 73.1 Ω.
- ch6: 716 V/m, 3.38 µT, 4.54 and 9.08 µPa, 586, 50.3 and 0.045 W/m². Polariser stacks 26.5% and 39.0%.
- ch7:
  - ionisation 124 nm; oven photon 1.0e-5 eV; ratio 9.9e5; Wien 9.3 µm;
  - Debye peak 19.2 GHz; ε″ 9.17 and 36.6; depths 1.87 cm and 0.47 mm.
- ch9: FSPL 60.2, 182.5 and 319.2 dB; 48.1 and 73.9 dBi; Pr 4.25e-19 W.
- ch10: 85.1°, 7.15°, 4.90 µs/km; 1.72, 0.306 and 0.176 dB/km; minimum at 1549 nm; 14.1 dB, 3.9%, 17 km.
- ch11: 46″, 0.058″, 25.7 µas, 15 nm, k1 0.33, 6.35° and 7.33°.
- Light-day: 173.14 au.

ch3 and ch8 were not re-derived; tests/models.cjs covers them.

### Fixed (zh and en)
- **#d3.** The hollow-core paper's affiliations are Microsoft Azure Fiber and the University of Southampton ORC (search
  summary of the paper's author list; Physics World, opened). "微软在英国南安普顿的团队" dropped the university, so the
  text now names both.
- **#d6 Starlink D2C.** McDowell's own stats page (planet4589.org/space/con/star/stats.html, opened, updated 2026-12-01)
  gives DTC shells 1 and 2 as 337 + 337 = 674 launched and 309 + 327 = 636 in orbit.
  - FRONTIER.d2c is now {636, 674, asOf 2026-12-01}.
  - The prose is dated 2026-12-01, and the attribution now names his site.
  - The test is updated to pin 636 and the new date.
- **ch5 link.** `[[quantum-basics]]` (a qubit page) did not support "quantum mechanics explains why atoms don't collapse".
  It now links `why-atoms-stick-together#ch1`, which says so.
- **Stale notes.** The provenanceNote no longer says the review is pending. `tests/browser.cjs` no longer asserts that
  English is a stub; it asserts html lang en and the English title.

### Sources

**Opened:**
- NICT 2026 release: 450 Tb/s GMI, 39 km looped, 42.4 THz, 1264–1617.8 nm, OFC 2026-03-19.
- NICT 2025-05-29: 1.02 Pb/s, 1,808 km, 19 cores, 0.125 mm.
- Sumitomo 2024-03-26: 0.1397 dB/km at 1566 nm; 0.1419 in 2017.
- JPL 2025-09-18: 267 Mb/s, 307 Mmi, 65 passes, 13.6 Tb.
- Intel 2026-09-07.
- Motley Fool Q2 transcript of 2026-07-15: the CEO refers to "a press release earlier today" on Intel 18A High-NA, so the
  page's 2026-07-15 date stands.
- McDowell stats page.
- Physics World.

**Search summary only:**
- Petrovich 0.091 dB/km and 66 THz, with the method spread.
- ASML's 2026-07-15 release title, "first high-volume Logic product".
- Kaatze: 8.27 ps and 78.36 appear in secondary sources (LSBU, arXiv 1806.00735). ε∞ 5.2 has no corroboration, and the
  table is unseen.
- Keiser's IR constants 7.81e11 and 48.48: nothing found; unverified.

### Checks
- `build-pages --check`: OK.
- tests/models.cjs: 572/572.
- tests/browser.cjs via `run-browser.cjs`, own server, rerun after all edits: 228/228, including the en sweep.
- google-analytics: pass.
- page.json: valid, no status.

### Process note
`rederive.py`, `run-browser.cjs` and the first version of this section were written with shell heredocs, not
Edit/Write.
