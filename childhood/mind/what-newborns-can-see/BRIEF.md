# what-newborns-can-see: brief and evidence log

Question: what can a newborn see, and how does a baby's vision develop? zh + en, childhood/mind, stage senior.

Care rules kept: popular science note under the lead; ages always belong to a study; no milestone table, no home test, no product advice, no signs of illness, no advice on eyes; the words "a filtered picture shows which information gets through, not what a baby experiences" stand near the top and in lab 2; all pictures are drawn by code, no real person.

## Chapters and labs

1 how we know (lab 1: invented babies, preferential looking) · 2 sharpness (lab 2: the filter) · 3 contrast (lab 3: size and contrast) · 4 colour (lab 4: purity) · 5 faces (lab 5: five experiments, five rules) · 6 imitation · 7 eye or brain · 8 black-and-white cards · 9 how long it takes (lab 6: published studies) · 10 open questions, December 2026 · 11 reading a "baby's view" picture. Diagrams: look, angle, size, colour, imit, path, cones, clocks (tools/figures.cjs).

## Unit conversions (check these first)

- One cycle = one dark + one light stripe. Stripe width = distance × (π/180) / (2 × cycles per degree). 1 cycle per degree at 30 cm = 2.62 mm a stripe; 0.783 → 3.3 mm; 1.204 → 2.2 mm.
- 20/x = 600 / cycles per degree (20/20 = 30). 0.783 → 20/766 (the paper prints this too); 1.204 → 20/498; 20/400 → 1.5.
- Picture frequency → cycles per degree uses a fixed scene width (face and blocks 30 cm, room 300 cm) and the slider distance, not the reader's own screen.

## The filter

Linear light. Newborn curve: parabola on log–log axes, peak 3.15 at 0.218 cycles per degree and 0.783 at contrast 0.86 (Brown 2018); 0.19 log floor on the coarse side. Check points not used for the fall: 0.458 measured / 0.49 curve at 0.083; 0.330 / 0.34 at 0.303. 1 and 3 months are put together by the page: peak 4 and 15 (Brown & Lindsey 2009), cut-off from the middle of Neijzen 2025. Blur: Gaussian, applied last, half the contrast left at the limit, a sixteenth at twice the limit (own choice; a steeper edge made ripples). Contrast: octave bands (idea: Peli 1990, not opened, method known second-hand), each dropped place by place where its peak within a quarter wavelength is below threshold, kept unchanged above; borders smoothed. Hue uses the same blur. Colour: newborn only, excitation purity above the 1998 limits; hue borders are an own choice; blue (purity above 0.2) is hatched as "no strength data" and left out of the percentage, because it was not in the 1998 study (weakest part); the 1998 study used purities of 32 to 83%, outside that the limit is extended. Tested on gratings: at 0.93 × threshold gone, at 1.07 × whole at band centres (contrast step alone); between them 0.75–1.37 × the curve (page says within about 40%).

## Sources and how each was read

Read in full (Europe PMC / NCBI text):
- Brown, Opoku & Stenger 2018, TVST 7(3):18, doi 10.1167/tvst.7.3.18, PMC6016435. Newborn acuity 1.204 and 0.783; contrast thresholds; band-pass fit.
- Brown & Lindsey 2009, Optom Vis Sci, doi 10.1097/OPX.0b013e3181a72980, PMC2765046. Peak sensitivity by age; mid-level limit.
- Neijzen et al. 2025, Acta Ophthalmol 103:479, doi 10.1111/aos.17447, PMC12069961. Table A1, 95% ranges, binocular.
- Dekker et al. 2020, J Vis 20(13):4, doi 10.1167/jov.20.13.4, PMC7718811. Ages 4–18.
- Anderson, Candy, Gold & Smith 2024, Sci Adv, doi 10.1126/sciadv.adj8571, PMC11086614. Head cameras; 27% against 15%; over 80% of the selected infant images show windows, doors, walls or lights.
- Skelton, Maule & Franklin 2022, Child Dev Perspect, doi 10.1111/cdep.12447, PMC9314692. Colour review.
- Meltzoff et al. 2018, Dev Sci e12609, PMC6710010. Reanalysis of Oostenbroek.

Through a page reader: Leat, Yadav & Irving 2009, J Optom, doi 10.3921/joptom.2009.19.

Abstract only: Fantz 1963 Science; Haynes, White & Held 1965 Science; Goren, Sarty & Wu 1975 Pediatrics; Meltzoff & Moore 1977, doi 10.1126/science.198.4312.75; Banks & Salapatek 1978 IOVS; Held, Birch & Gwiazda 1980 PNAS; Banks 1980 Child Dev 51:646; Gwiazda 1980; Norcia & Tyler 1985; Brown & Yamamoto 1986; Yuodelis & Hendrickson 1986; Kleiner & Banks 1987 (Kleiner 1987 on newborns is second-hand, from this abstract); Banks & Bennett 1988; Norcia, Tyler & Hamer 1990; Johnson et al. 1991, doi 10.1016/0010-0277(91)90045-6; Morton & Johnson 1991 Psychol Rev 98:164; Allen, Banks & Norcia 1993; Adams, Courage & Mercer 1994 Vision Res 34:1691; Birch & Petrig 1996; Adams & Courage 1998; Easterbrook et al. 1999; Turati et al. 2002; Macchi Cassia et al. 2004; Farroni et al. 2005, doi 10.1073/pnas.0502205102; Hendrickson et al. 2012; Leone et al. 2014; Johnson, Senju & Tomalski 2015; Oostenbroek et al. 2016, doi 10.1016/j.cub.2016.03.047; Reid et al. 2017; Keven & Akins 2017; Skelton et al. 2017, doi 10.1073/pnas.1612881114; Scheel et al. 2018; Vogelsang et al. 2018 PNAS; Buiatti et al. 2019, doi 10.1073/pnas.1812419116; Davis et al. 2021, doi 10.1177/1745691620959834; Xiang et al. 2021; Moran et al. 2024 (review of visual stimulation of preterm babies); Şimşir et al. 2026, doi 10.1002/dev.70159; Casey et al. 2026, doi 10.1111/infa.70070.

Found by the reviewer, so that nothing on the page rests on news any more: O'Doherty et al. 2026, Nat Neurosci 29:693-702, doi 10.1038/s41593-025-02187-8, PMC12971487 (relevant parts read: 130 scanned and 101 usable at two months, 65 and 44 at nine, 17 adults; correlation with the adult pattern in ventral cortex 0.58, then 0.65); Yoo, Kieslinger & Skeide 2026, Sci Adv 12:eaee9300, PMC13626056 (relevant parts read: 109 + 96 fetal, 112 + 440 newborn, 60 adolescent, 54 adult = 871 different people; maps of V2 and V3 inferred from connectivity with V1); Vogelsang et al. 2025, Commun Biol 8:987, doi 10.1038/s42003-025-08382-4 (abstract).

Replies added in review: Reid et al. 2018, doi 10.1016/j.cub.2018.03.048 (abstract); Oostenbroek et al. 2019, Dev Sci 22:e12720, and Meltzoff et al. 2019, e12738 (PubMed record only: the page says no more than that both appeared).

Colour data: CIE 1931 observer from CVRL, ciexyz31.csv, as in what-colour-is.

PubMed ids of the abstracts: Fantz 1963 17788054; Haynes 1965 14263778; Goren 1975 1165958; Meltzoff & Moore 1977 17741897; Gwiazda 1980 7406011; Held 1980 6933571; Banks 1980 7418504; Norcia & Tyler 1985 4090273; Brown & Yamamoto 1986 3740187; Yuodelis & Hendrickson 1986 3750868; Kleiner & Banks 1987 2965751; Banks & Bennett 1988 3068345; Norcia 1990 2247957; Johnson 1991 1786670; Morton & Johnson 1991 2047512; Allen 1993 8249334; Adams 1994 7941376; Birch & Petrig 1996 8711910; Adams & Courage 1998 9473313; Easterbrook 1999 10504887; Turati 2002 12428700; Macchi Cassia 2004 15147490; Farroni 2005 16284255; Hendrickson 2012 22935600; Leone 2014 24606232; Johnson 2015 25454353; Reid 2017 28602654; Keven & Akins 2017 27412068; Scheel 2018 29787718; Vogelsang 2018 30322940; Buiatti 2019 30755519; Xiang 2021 33235349; Moran 2024 38213009; Şimşir 2026 42083142. Banks & Salapatek 1978, Skelton 2017, Oostenbroek 2016, Davis 2021 and Casey 2026: by journal, year and doi above.

## Settled, disputed, unknown

Settled: coarse vision at birth, fast growth, some colour. Disputed: why face-like patterns win, whether newborns imitate, how the loss is shared between eye and nerves. Unknown: experience; whether extra patterns help healthy term babies (no trial found, which is not proof of none).

## Own choices, labelled on the page

Lab 1 babies and slope; sizes in figure 3; patterns and the 5% rule in lab 5 (each pair has equal squares, so energy is nearly equal by design); the "both" rule was put together after seeing the results; dots in figure 5 are invented; ages of the study points are group middles.

## Proposed edges and links

Edges: eye-vision, what-colour-is, signal-detection, how-attachment-works, how-the-brain-divides-its-work, how-children-learn-to-talk, why-children-draw-that-way. Pages that should link back: eye-vision, what-colour-is, signal-detection, how-attachment-works, how-the-brain-divides-its-work, how-children-learn-to-talk. Added in review: chapter 11 links to why-we-cannot-remember-being-babies#ch1 (release 29) and chapter 3 to how-jpeg-shrinks-a-photo#ch4 (release 31), so **both must be live before this page**; why-babies-love-peekaboo links to #ch1 here and comes after it. Search phrases about black-and-white cards should open #ch8, which has no concept of its own.

Status 2026-12-25 (writer): built and tested; not registered.

Status 2026-12-25 (reviewer): READY, after why-we-cannot-remember-being-babies (release 29) and how-jpeg-shrinks-a-photo (release 31), before why-babies-love-peekaboo. Not opened by the reviewer: the text of Leat et al. 2009 (ages 5 to 7 and 7 to 19), and the text of the papers listed as abstract only. Built in a scratch copy of release 29 with the JPEG essay registered there only.

Verified-By: Claude Code (claude-opus-5-6), separate session from the writer: claims against papers or abstracts as listed, conversions, curve and filter recomputed with separate code, zh and en text, browser at 1280, 390 and 320, canvas sweep and growth, all labs and figures at 320 px in both languages
