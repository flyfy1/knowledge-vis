# BRIEF · psychology/cognition/how-the-brain-divides-its-work

大脑是怎么分工的 / Parts of the Brain and What They Do. Brief: G17 in gap-directions-261223.md, with WRITER.md taking precedence.
Writer: Claude Code (Claude Opus 5.6).

Question: 大脑真的一块管一件事吗？ Answer: there is a division of labour, but one area takes part in many tasks and one task uses many areas; injury, stimulation and scanning each show a different part of this.

## Scope

- `neuroscience-basics` and `action-potential` own the nerve cell; `memory-attention` owns the span of short-term memory; `how-habits-form` owns the striatum; `how-we-see-inside-the-body` owns how MRI makes an image. This page names each once and links.
- The 10% claim gets one paragraph (ch1). Consciousness is left open (ch7).
- Stroke (ch2): signs in official wording, source named in the text. zh uses 中风120 from the National Health Commission's 2025 World Stroke Day notice; en quotes the US CDC. Both say one sudden sign is enough and to call at once. No treatment advice and no prognosis.

## Models (models.js, checked by tests/models.cjs)

| Ch | Model | Parameters | Independent check |
|---|---|---|---|
| 3 | Two tasks, two parts, sharing s: score = logistic((h − d)/0.07) | all chosen (d 0.72 and 0.45) | tanh form; sharing threshold by algebra; random search |
| 5 | 1-D self-organising map, 60 cells × 40 inputs, five fingers, winner-take-all colouring | all chosen, seed fixed; page says so | labels and strengths recomputed from the weights; claims tested on 30 seeds |
| 7 | Information reaches a hemisphere with probability r; four choices: r + (1 − r)/4 | "other routes" hypothetical, page says so | Monte Carlo |
| 8 | Double-gamma blood response (6, 16, 1/6), linear sum | common software default; bursts chosen | chain of 16 leaky integrators |
| 8n | 96 × 84 independent normal voxels, one-sided threshold | the voxel count is the salmon scan's; signal strength 4 SD chosen | Simpson's rule for the tail; averages over 120 and 400 scans |
| 11 | Bayes' rule | counts from Poldrack 2006, table 1 | raw counts; simulation |

## Sources by fact

**Opened (full text or the relevant passages)**

- 86 billion neurons; cortex 82% of mass, 16 billion; cerebellum 154 g, 69 billion: https://doi.org/10.3389/neuro.09.031.2009
- 2% of weight, 20% of energy, local changes often 5% or less: https://doi.org/10.1073/pnas.172399499
- 10% claim: https://www.scientificamerican.com/article/do-people-only-use-10-percent-of-their-brains/
- Lobes and deep structures; Gage exaggerated: https://openstax.org/books/psychology-2e/pages/3-4-the-brain-and-spinal-cord
- Leborgne (51, 21 years, "tan"): the article on brainfacts.org
- H.M. (1953, aged 27, span 6 to 7, died 2008): https://doi.org/10.1016/j.neuron.2008.12.023
- K.F. (span one reliably, 10 words in 7 trials against 9, 7 after two months): Warrington and Shallice 1969, https://psychologyrocks.org/wp-content/uploads/2019/07/warrington1969.pdf
- Penfield and Boldrey 1937, 126 patients, overlap: https://doi.org/10.1093/brain/awx270
- Movement strip revised: https://doi.org/10.1038/s41586-023-05964-2
- Against "reorganisation": https://doi.org/10.7554/eLife.84716 ; three amputations followed up to five years: https://doi.org/10.1038/s41593-025-02037-7
- Creativity uses both sides: https://doi.org/10.1371/journal.pbio.1001767
- Split brain, the interpreter: https://doi.org/10.1073/pnas.1417892111 ; chicken and snow, 200 million fibres: https://thebrain.lecerveau.ca/flash/capsules/experience_bleu06.html ; one centimetre left at the back, and the operation "largely discontinued around the turn of the 21st century": https://doi.org/10.1073/pnas.2520190122
- Neglect, half the food on a plate: https://eyewiki.aao.org/Visual_Neglect
- Two-point distances (2 to 3 mm, 35 to 40 mm): https://faculty.washington.edu/chudler/twopt.html
- 3 mm voxel: https://doi.org/10.3389/fncom.2016.00066 . Neurons per voxel is my own arithmetic (16e9 / 1233 g × 0.027 g); the 1233 g includes white matter, so it is an underestimate for pure grey matter.
- Blood response, peak about 5 s: https://www.fil.ion.ucl.ac.uk/spm/docs/wikibooks/Haemodynamic_Response_Function/ (the 6, 16, 1/6 defaults only from a search summary)
- Salmon, 16 of 8,064, none after correction, three-voxel extent: http://prefrontal.org/files/posters/Bennett-Salmon-2009.pdf
- Up to 70% false positives for cluster inference, voxelwise valid but conservative: https://doi.org/10.1073/pnas.1602413113
- Broca's area counts 166/869 and 199/2,353, 749 papers: https://doi.org/10.1016/j.tics.2005.12.004 (PDF at brainmapping.org)
- Stroke signs: https://www.cdc.gov/stroke/signs-symptoms/index.html  (wording checked in the archived 2026 copy); 中风120: https://www.nhc.gov.cn/ylyjs/gzdt/202510/90fb4a06216a47af91bf1e30963c1edd.shtml (国卫办医急函〔2025〕406号; the site refused automated reading, wording checked in the full reprint at https://view.inews.qq.com/a/20251024A02HDS00)
- Company implants: ClinicalTrials.gov NCT06429735, NCT07990801, NCT07357428 (API, read 2026-12-23)
- Added by the reviewer: Volz 2018 https://doi.org/10.1093/brain/awx359 ; de Haan 2020 https://doi.org/10.1007/s11065-020-09439-3 ; Card 2026 https://doi.org/10.1038/s41591-026-04414-6 ; Deo 2026 https://doi.org/10.1038/s41586-026-10653-x ; Flor 1995 (abstract) https://doi.org/10.1038/375482a0
- Moved from abstract to full text or relevant passages by the reviewer: Pinto 2017, Nielsen 2013, Botvinik-Nezer 2020, Dorkenwald 2024, Bates 2026, MICrONS 2025, Willett 2023, Card 2024, Kunz 2025, Marek 2022

**Abstract only**

- Dronkers 2007 (Leborgne rescanned): https://doi.org/10.1093/brain/awm042
- Mohr 1978 (Broca’s area cases): https://doi.org/10.1212/wnl.28.4.311
- Plaut 1995: https://doi.org/10.1080/01688639508405124
- Merzenich 1984: https://doi.org/10.1002/cne.902240408
- Cohen 1997 (Braille): https://doi.org/10.1038/38278
- Knecht 2000 (4, 15, 27%; 326 people): https://doi.org/10.1093/brain/123.12.2512
- Nielsen 2013 (1,011 people): https://doi.org/10.1371/journal.pone.0071275
- Esposito 2021 (41 papers, 6,324 patients, 38 and 18%): https://doi.org/10.1016/j.rehab.2020.10.010
- Pinto 2017: https://doi.org/10.1093/brain/aww358
- Botvinik-Nezer 2020: https://doi.org/10.1038/s41586-020-2314-9
- Goodale 1991: https://doi.org/10.1038/349154a0
- Felleman and Van Essen 1991: https://doi.org/10.1093/cercor/1.1.1-a
- Levy 2004: https://doi.org/10.1016/j.cub.2004.05.045
- Raichle 2001: https://doi.org/10.1073/pnas.98.2.676
- Glasser 2016: https://doi.org/10.1038/nature18933
- Dorkenwald 2024: https://doi.org/10.1038/s41586-024-07558-y
- Bates 2026: https://doi.org/10.1038/s41586-026-10735-w
- MICrONS 2025: https://doi.org/10.1038/s41586-025-08790-w
- Shapson-Coe 2024: https://doi.org/10.1126/science.adk4858
- Willett 2023: https://doi.org/10.1038/s41586-023-06377-x
- Card 2024: https://doi.org/10.1056/nejmoa2314132
- Kunz 2025 (partly full text): https://doi.org/10.1016/j.cell.2025.06.015
- Marek 2022: https://doi.org/10.1038/s41586-022-04492-9
- Boynton 1996: https://doi.org/10.1523/jneurosci.16-13-04207.1996
- Aguirre 1998: https://doi.org/10.1006/nimg.1998.0369

**Not opened**

Kohonen 1982 (https://doi.org/10.1007/BF00337288, citation only); Harvard Health and Kandel et al., both named in the brief and not used.

## Links used

`neuroscience-basics#step0`, `action-potential#step1`, `eye-vision#step2`, `how-habits-form#ch2`, `memory-attention#step0`, `how-we-know-what-causes-what#ch1`, `how-we-see-inside-the-body#ch5`, `convolution#step2`, `numbers-lie#c4`, `bayes-diagnostics#step3`. All must-links of the brief are covered.

## Proposed edges (from > to : type)

- `action-potential` > `fmri-bold-signal` : foundation (ch8, what the blood signal stands in for)
- `convolution` > `fmri-bold-signal` : application (ch8, responses add with delays)
- `mri-spin-k-space` > `fmri-bold-signal` : foundation (ch8)
- `multiple-comparisons` > `fmri-bold-signal` : application (ch8, the salmon and the noise lab)
- `positive-predictive-value` > `distributed-brain-networks` : application (ch11, reverse inference is the same sum)
- `working-memory-attention` > `lesion-double-dissociation` : connection (ch3, H.M. and K.F.)
- `randomised-controlled-trial` > `cortical-maps-plasticity` : connection (ch4, stimulation changes one thing and looks)
- `lesion-double-dissociation` > `distributed-brain-networks` : foundation (ch3, ch9)
- `brain-regions-overview` > `hemisphere-lateralisation` : foundation (ch1, ch6)
- `brain-regions-overview` > `striatum-dopamine-prediction-error` : connection (ch1)
- `cortical-maps-plasticity` > `brain-mapping-frontier` : foundation (ch4, ch10, where electrodes go)

## Pages that should link back here

- `neuroscience-basics` (from one cell to the whole brain > `#ch1`)
- `memory-attention` (evidence for two kinds of memory > `#ch3`)
- `how-habits-form`: ch2 (where the striatum sits > `#ch1`)
- `how-we-see-inside-the-body`: ch5 (functional MRI > `#ch8`)
- `numbers-lie`: c4 (the salmon scan > `#ch8`)
- `convolution` (blood response as an example > `#ch8`)

## At registration

- `page.json`: add category, subtopic, stage, path, tags and `status: live`; flip the "draft has no status" check in `tests/models.cjs`.
- The footer and `provenanceNote` already record the independent review.
- Aliases avoid `split brain` / `脑裂` (owned by the Paxos concept) and plain `MRI`. An exact-match check (ignoring case, spaces and hyphens) against the registry, `atlas/graph/aliases.json` and the drafts in this clone found no collision.

## Where a reviewer should look first

- ch5: the lab illustrates the classic monkey result. The text says that a winner-take-all map cannot separate unmasking from rewiring, and that the human question is disputed.
- ch7: Pinto 2017 rests on two patients and is disputed; "other routes" is hypothetical.
- ch10: facts as of December 2026, mostly from abstracts and one trade report.
- ch2: wording about patients, and the two stroke paragraphs, which differ by language on purpose.

## Status 2026-12-23 (writer)

Draft complete in both languages: 11 chapters, 6 labs, 9 static diagrams and one table. `build-pages --check` OK; `tests/models.cjs` 1596/1596; `tests/browser.cjs` 421/421 (zh and en at 1280, 390 and 320, plus en at 1280 with reduced motion); canvas sweep PASS, 930 states. Screenshots of every diagram and lab looked at on desktop and phone. Not done: independent review, registration, back links.

## Status 2026-12-23 (reviewer)

READY. Cold read in both languages, then sources and models. Main corrections: stroke paragraph (health authority sources; one sign is enough; call at once), ch5 human evidence given from both sides, ch7 rewritten with Pinto 2017's own figures and the published objections, ch10 implants from the trial registry instead of a trade report. Self-organising map, noise scan and blood response recomputed in a separate Python program: all bound numbers reproduced. Still abstract only: the papers listed as such in the footer. Eklund 2016 full text could not be reopened (403).

Verified-By: Claude Code (claude-opus-5-6), independent reviewer session, not the writer; scope: prose in both languages, sources, models, registry aliases, browser and canvas checks

## Status 2026-12-23 (registrar)

Registered as psychology/cognition, stage senior. The reviewer had not assessed the edges; the registrar read each one against its chapter and added 10
of 11. Left out: randomised-controlled-trial > cortical-maps-plasticity, because ch4 compares stimulation with observation and nothing there is
randomised (the text link to how-we-know-what-causes-what stays). Back-links added on neuroscience-basics (step 3), memory-attention (step 0),
how-habits-form (ch2), how-we-see-inside-the-body (ch5), numbers-lie (c4) and convolution (step 5).

## Status 2026-12-25 (popular science only)

Health and medicine on this site is explained and reported, never advised on. Earlier notes in this file that ask for advice, triage or a doctor's reading no longer apply. Ch2: the signs of stroke stay in official words, now linked in the text; our own instructions are gone.

Verified-By: Claude Code (claude-opus-5-6), the agent that made these changes; no doctor has checked the page.
