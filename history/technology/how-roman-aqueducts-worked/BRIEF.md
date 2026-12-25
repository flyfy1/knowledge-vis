# how-roman-aqueducts-worked: brief

**`history/technology/how-roman-aqueducts-worked/` · 古罗马水渠是怎么把水引进城的？ / How Did Roman Aqueducts Work?**
Q: How does water travel fifty kilometres with no pump?
Answer the page gives: the spring lies higher than the city, and a covered channel falls a tiny, steady amount all the way. Most of it runs underground. Arches are for the few valleys; the hard part is a slope too small to see.
Differs: `where-wastewater-goes#ch2` owns the sewer that cleans itself (linked, its lab not repeated); `how-tap-water-reaches-you` owns pumps, towers and "how does water get to my house"; `why-bridges-stand#ch4` owns the arch; `how-the-pyramids-were-built#ch8` owns random error in levelling (the lab here is about an error that always leans the same way).
Ch: 1 downhill all the way · 2 a budget of fall (lab) · 3 levelling (lab), Saldae, who dug · 4 underground, shares from Frontinus, qanats, karez, puquios, Dujiangyan · 5 when arches (lab), Pont du Gard · 6 inverted siphons (lab) · 7 how much water, the quinaria, litres per head · 8 crust (lab), upkeep, slave gangs · 9 lead pipes · 10 open questions, December 2026 · 11 what still runs, what to look at
Labs: five. Diagrams: all drawn by `tools/diagrams.cjs`; no image was copied.
New (REGISTRY.json): `hydraulic-gradient` ch2, `ancient-levelling` ch3, `inverted-siphon` ch6, `open-channel-flow` ch7, `aqueduct-carbonate` ch8, frontier `aqueduct-frontier` ch10.
Search: the page owns *how did roman aqueducts work*, *roman aqueducts*, 古罗马水渠是怎么引水的; ch6: did roman aqueducts move water uphill; ch9: did lead pipes poison the romans. The tap-water page keeps "how does water get to my house".

## Worked out here, not taken from a source

- Shares underground: from Frontinus's paces (Bennett). Seven aqueducts with both figures plus Alsietina and Julia, where the part above ground is given and the rest is taken as underground. Claudia's two parts add up to 200 paces less than its total in this text. Kilometres use 1.48 m to the pace.
- Lab 2 (ch2): invented stretches of 15, 10, 15 and 10 km, a valley 60 m below the spring; capacity by Manning, 1.2 m wide, 1 m deep, n 0.013.
- Lab 3: a 6 m table moved end to end; the lean is the reader's.
- Lab 5 (ch5): invented hill and valley; costs are the reader's.
- Lab 6: still water, p = density × g × depth, 0.18 m bore. 122 m gives about 12 bar.
- Lab 8: Manning; 2 mm of crust a year is the page's setting (three places at Nîmes grew 1.58 to 1.78 mm per yearly pair of layers).
- Litres per head: 14,018 quinariae × 32.8, 40 and 41.5 m³ a day, divided by one million or 600,000 people.
- Checks of the flow model that don't use it: Darcy–Weisbach with the Swamee–Jain friction factor (1 mm roughness) in tests/models.cjs; Keenan-Jones 2022 found ripple speeds within 12–16% of Manning's equation in the Anio Novus. Agreement for one stretch, not a test: 7 cm/km gives 402 l/s and the site sheet says around 400; 3 cm/km gives 263 l/s.
- Average slope 58,000 to 76,000 m³ a day; the two flat stretches 35,000 (7 cm/km) and 23,000 (3 cm/km), against 20,000 to 40,000 reported. Ortloff has the flattest stretch last, near Nîmes; the site sheet has it just after the bridge. Printed in ch7.
- Concept aliases: 曼宁公式 / Manning equation belong to `sewer-trap-gravity-flow`, so `open-channel-flow` doesn't claim them. No other clash in the registry.

## Sources (opened by the writer unless marked)

| Claim | Source | How read |
|---|---|---|
| Gradient ¼ inch per 100 ft, shafts, reservoirs, chorobates, siphon "venter", clay better than lead | Vitruvius 8.5–8.6, Morgan 1914, gutenberg.org/ebooks/20239 | text |
| Gradient half a foot per 100 | Vitruvius 8.6, Gwilt 1826, penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/8*.html | text |
| Lengths, arches, quinariae, theft, gangs of 240 and 460, crust, repairs, clear strip, fine | Frontinus, Bennett 1925 (Loeb), penelope.uchicago.edu/Thayer/E/Roman/Texts/Frontinus/De_Aquis/Bennett/1*.html and 2*.html | text |
| Nîmes: 50 km, 17 m, 0.67 / 0.07 / 0.17 / 0.03 m/km, 7 mm per 100 m, 6 m lower bridge, 20,000–40,000 m³/day, 28–32 h | Ortloff 2020, doi 10.3390/w13010054 | text; rounded slopes in its figure 7 add up to 13.6 m, not 17 |
| Nîmes: 71.25 to 58.947 m, 12.27 m, 24.8 cm/km, 50.01 km, 90% underground, bridge tiers and tonnes, about 400 l/s, up to 50 cm crust, 25,000 people, water overflowed at first filling | Teachers' booklet, pontdugard.fr/sites/default/files/2023-05/parcoursbd.pdf | text, French; its altitudes subtract to 12.30 m; its "laminar flow" is wrong and not used |
| Channel walls raised by 60 cm: at the first filling (booklet) or after 11 years (Mainz release) | the two sources above and below | printed as a disagreement in ch10 |
| 49 m, about 1,000 men, 5 years, quarry | pontdugard.fr/en/discover/monument | page |
| 7 cm/km for 10 km below the bridge | Hodge 1992, quoted by Kessener 2024 | second-hand |
| Lyon, Gier aqueduct: four siphons; crossing the Yzeron valley 2,660 m, 122 m deep, 313.7 to 305.75 m, 11 pipes, bridge 270 × 18 m; valley 140 m; 10,000 t of lead; tunnels 3.4 km, 90% trench; detour 11 km | Kessener 2024, doi 10.3390/w16152117 | text; much of it reports Burdy |
| Pressure was not the obstacle; siphon or bridge by cost and upkeep | Hodge 1983, "Siphons in Roman Aqueducts", Papers of the British School at Rome | abstract and notes only |
| Typical 1–3 m/km; often built by the army; spring at Uzès 29,600 m³/day (10,800–143,400) in 1967–78 | Chanson, staff.civil.uq.edu.au/h.chanson/rom_aq.html, quoting Fabre and others 1991 | page |
| Saldae: strayed tunnel, robbers, over ten years | JSTOR Daily, "Fixing the aqueduct from hell", on Cuomo, Journal of Roman Studies 2011 | magazine piece; of the paper only abstract and notes |
| Crust 1.75, 1.78, 1.58 mm a year | Benjelloun and others 2019, doi 10.1038/s41598-019-41620-4 | text |
| 0.46 m of crust in about 200 years; channel 0.5–1 m below ground; Marcia 0.9 × 2.4 m; qanats; ×40 | Deming 2020, doi 10.1111/gwat.12958 | text |
| Second spring after 11 years, half the water diverted about 150, supply ends about 270, plague suggested | Mainz release, eurekalert.org/news-releases/1144265, 16 Sep 2026; paper doi 10.1002/gea.70076 | release only |
| Divona (Cahors): 88 years; no cleaning for 23 years, then every 1–5 years, at the end 9.5 and 12.5; under a month; never in summer | Sürmelihindi and others 2023, doi 10.1038/s41598-023-38655-z | text (reviewer); "28 cleanings" was not found in it and is not printed |
| Anio Novus 1.4 ± 0.4 m³/s; crust cut flow by about a quarter | Keenan-Jones and others 2015, doi 10.1016/j.jasrep.2015.05.006 | abstract and release (ScienceDaily) |
| Not above 2 m³/s; crust over 1 m thick in places; ripples agree with Manning | Keenan-Jones and others 2022, doi 10.1038/s41598-022-05158-2 | text |
| Quinaria 41.5, 38.0, 32.8 m³/day | penelope.uchicago.edu/~grout/encyclopaedia_romana/romanurbs/quinaria.html, quoting Di Fenizio, Taylor, Blackman | second-hand |
| Quinaria figures overestimate; 1,300 aqueducts, flow known for few; supply grows more slowly than population | Hanson and others 2026, Antiquity | text |
| Lead in harbour mud; pipes raised lead in water up to two orders of magnitude | Delile and others 2014, doi 10.1073/pnas.1400097111 | abstract; 40-, 14- and 105-fold from Simpson 2026 |
| Lead in teeth, 0.03–187 µg/g, median 2.69; effects "often overstated" | Simpson, Garvie-Lok 2026, doi 10.1017/S1047759426100646 | text |
| Air lead, 2.4 µg/dl, 2.5–3 points, modelled | McConnell and others 2025, doi 10.1073/pnas.2419630121 | text |
| Karez in Turpan drying up, history open | Barbaix and others 2020, doi 10.1007/s12685-020-00259-z | text |
| Three hypotheses on where karez came from | Qi and others 2026, doi 10.21203/rs.3.rs-11469328/v1 | abstract of a preprint |
| Dujiangyan | China Daily 21 Dec 2026; Sixth Tone 27 Jul 2021 | news |
| Nasca puquios, 36 working; age disputed | Redalyc 360543277002 (2015) | text |
| Acqua Vergine still runs | turismoroma.it/en/places/aqua-virgo-park; Deming 2020 | page |

UNESCO pages refused the reader, so nothing rests on them.

| Jerwan, 703–690 BC; Segovia, dates, dry granite, water until 1973 | Wikipedia, "Jerwan", "Aqueduct of Segovia" | second-hand; UNESCO and Britannica refused the reader |

## Proposed edges

- how-tap-water-reaches-you > how-roman-aqueducts-worked : related (ch1, ch6)
- where-wastewater-goes > how-roman-aqueducts-worked : related (ch7)
- sewer-trap-gravity-flow > open-channel-flow : related (ch7)
- pressure > inverted-siphon : prerequisite (ch6)
- water-tower-pressure-head > hydraulic-gradient : related (ch2)
- arch-cable-form > how-roman-aqueducts-worked : prerequisite (ch5)
- dissolution-saturation > aqueduct-carbonate : prerequisite (ch8)
- reynolds-number > open-channel-flow : related (ch7)
- pyramid-alignment-levelling > ancient-levelling : related (ch3)
- why-concrete-hardens > how-roman-aqueducts-worked : related (ch4)
- how-brunelleschis-dome-was-built > how-roman-aqueducts-worked : related (linked in ch5, to its ch2)
- how-canal-locks-work > how-roman-aqueducts-worked : related (linked in ch6, to its ch1)

Pages that should link back: how-tap-water-reaches-you (ch6), where-wastewater-goes (ch2), why-bridges-stand (ch4), how-the-pyramids-were-built (ch8), why-concrete-hardens (ch9), pressure (step 0).

## Traps

Two translations of Vitruvius give slopes 24 times apart: neither is "the Roman rule". "Lead pipes caused the fall of Rome." Water never runs uphill in an open channel. Fall at Nîmes: 17 m in older accounts, about 12 m on the site's own sheet. The deep siphon (Beaunant) belongs to the Gier aqueduct and crosses the Yzeron valley; the "Yzeron aqueduct" is another one. Litres per head are water supplied, not drunk.

## Status 2026-12-25 (writer)

Built and tested in a scratch clone of reg-repo main at b64d7b9ac; not registered. Reviewer first: lab 8 with chapter 7 (average slope against the two flat stretches), then chapter 6, then the wording of chapter 9. The dome essay is named only as a proposed edge.

## Status 2026-12-25 (reviewer): READY

Corrected: ch7 (one flow through every stretch, depth 0.4 m on 67 cm/km and 1.0 m on 7 cm/km; rough and smooth results for the flat stretches; the 1 m depth named as an assumption); Cahors cleanings; the leaning table (marks, not a short leg); random against one-sided error; bends and pipe width in ch6; the claim about lead and Rome's fall given to the 2026 review; Figure 9's untraced "high figure" replaced by 38 m³ (10 cm head); the diagram of the crusted channel repeated lab 8 and gave way to one of the same flow on a steep and a flat stretch (Figure 9). Added: Jerwan, Segovia, dioptra, river arch 24.5 m, contractors and wages.

Publishing order: how-brunelleschis-dome-was-built (release 30), how-canal-locks-work, then this page. In a clone without those two the build stops with "unknown page".

Not opened by the reviewer (the site refused, or not tried): Deming 2020 (46 cm of crust, date of the qanats, 40 m³ a quinaria, Virgo in the seventh century), the Mainz release of 2026, Keenan-Jones 2015 beyond its news release, Barbaix 2020, the Qi preprint, the full text of Delile 2014, and the inscription of Nonius Datus itself, which may name soldiers among the diggers. Hodge 1983: notes only.

Verified-By: Claude Code (claude-opus-5-6), separate session from the writer: zh and en text, cited sources except those named above, models re-derived with own Manning and Colebrook code, figures and labs at 320, browser at 1280, 390 and 320, canvas sweep
