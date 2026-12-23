# BRIEF · philosophy/mind/what-consciousness-is

意识是什么：几种理论，以及人工智能会不会有意识 / What Is Consciousness? The Hard Problem, the Main Theories, and AI. Brief: G12 in
gap-directions-261223.md; title and search phrases from keywords-261223/REPORT.md; rules in kg-1222/WRITER.md. Written by Claude Code (claude-opus-5-6), 2026-12-23.

Question: 大脑处理信息，为什么还会有感觉？ Answer: nobody has an agreed one, and the page says so in its first sentence. It separates three senses of the word (ch1),
states the hard problem and the doubts about it (ch2), shows what experiments find and where interpretation starts (ch3 to ch5), gives each view its best case and
hardest objection (ch6, ch7, ch9), reports the test between rivals (ch8), then patients, animals and machines (ch10, ch11), and ends with five questions (ch12).

## For the registrar

- New subtopic `philosophy/mind` (approved). Stage `senior`. `page.json` has no status; `tests/models.cjs` asserts that ("no registrar field"), so flip that check at registration.
- Raw links to pages that are live but missing from this clone's registry. Same target in both languages; turn them into `[[...]]`:

| Place | Raw link | Suggested |
|---|---|---|
| ch1 | ../../../health/body/what-sleep-does/#ch3 | `[[what-sleep-does#ch3]]` |
| ch2 | ../../reasoning/how-arguments-work/#ch2 | `[[how-arguments-work#ch2]]` |
| ch4 | ../../../psychology/cognition/how-the-brain-divides-its-work/#ch7 | `[[how-the-brain-divides-its-work#ch7]]` |
| ch7, ch8 | ../../reasoning/how-science-decides/#ch7, #ch6 | `[[how-science-decides#ch7]]`, `[[how-science-decides#ch6]]` |

- `relatedPages` in REGISTRY.json names how-arguments-work and how-science-decides, which exist only once those are registered here.
- `figures/dg-*.html` come from `tools/diagrams.cjs` (declared in page.json). `tests/phi-ref.json` holds the PyPhi output.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| signal-detection-theory > neural-correlates-of-consciousness | foundation | ch4: d′ and c separate seeing from saying so |
| hard-problem-of-consciousness > mind-body-positions | foundation | ch2, ch9 |
| neural-correlates-of-consciousness > global-workspace-ignition | foundation | ch3, ch6 |
| threshold-cascade > global-workspace-ignition | connection | ch6: units that set each other off past a threshold |
| global-workspace-ignition > consciousness-frontier | foundation | ch8 |
| integrated-information > consciousness-frontier | foundation | ch8 |
| demarcation-problem > integrated-information | connection | ch7: the "pseudoscience" letter |
| paradigm-shift > consciousness-frontier | connection | ch8: repairing a theory |
| valid-vs-sound-argument > hard-problem-of-consciousness | connection | ch2: the zombie argument's premise |
| rem-vs-deep-sleep > hard-problem-of-consciousness | connection | ch1: asleep, yet experiencing |
| global-workspace-ignition > machine-consciousness-question | foundation | ch11 |
| integrated-information > machine-consciousness-question | foundation | ch11 |
| using-chatbots-wisely > machine-consciousness-question | connection | ch11: what a chatbot says about itself |

### Pages that should link back here

- how-the-brain-divides-its-work ch7 → #ch4 (split brains, blindsight)
- what-sleep-does ch3 → #ch1 (dreaming)
- signal-detection step 2 → #ch4 (masking test)
- how-science-decides ch7 → #ch7, or ch6 → #ch8
- how-a-chatbot-writes ch9 → #ch11
- how-arguments-work ch2 → #ch2

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check |
|---|---|---|---|
| 3 | Rivalry | two populations, mutual inhibition, adaptation, noise | Heun's method at half the step with separate noise |
| 4 | Masking test on the reader | real timing on screen; d′ and c with log-linear correction | inverse normal by bisection; scores by hand; flash count, area and luminance for 200 trial lists at the fastest possible pace |
| 5 | Slope before a decision | leaky accumulator with a steady push; equation of Schurger and others 2012, settings close to theirs | exact mean first-passage integral (within 13%; discrete steps run a little long); push alone stops two thirds of the way |
| 6 | Ignition | self-exciting pool, 400 trials | equation of the resting points; 4,000 trials with another generator and half the step |
| 7 | φs of three units | IIT 4.0 system integrated information, 2023 and 2026 rules | 448 values from PyPhi 2.0.0rc4 (largest difference under 2e-6); the three values printed in the 2023 paper |

The page's own settings: the labs of ch3 and ch6 (labelled). Lab 4 flash safety: at most 2 flashes start in any second (limit 3); changing square 132 × 132 = 17,424 px² (limit
21,824); mid-grey on dark; off until the box is ticked, Stop button, stops when the tab is hidden. It stays off for everyone by default, so reduced motion needs no other rule.
Lab 7: in the paper's example unit C alone has 0.212, more than {A, B} (0.172), so the page shows two separate wholes, C and {A, B}. PyPhi gives the same values.

Ten diagrams: Fig. 5's time axis and Fig. 9 are to scale; the others are schematic.

## Sources (claim → where read). "Abstract", "extract" and "second-hand" mean the full text was not read

| Claim | URL |
|---|---|
| Senses of the word; none standard; no agreed theory | https://plato.stanford.edu/entries/consciousness/ |
| Easy and hard problems; naturalistic dualism | https://consc.net/papers/facing.html |
| Nagel's phrase (as quoted); illusionism does not deny consciousness | Frankish 2024, https://eprints.whiterose.ac.uk/212812/1/s12152-024-09562-5.pdf |
| Access and phenomenal consciousness (abstract) | Block 1995, Behavioral and Brain Sciences |
| Workspace, recurrent, higher-order: claims and objections; bilateral-damage patient in the corridor; Owen's critics and the 30-second reply | https://plato.stanford.edu/entries/consciousness-neuroscience/ |
| Higher-order theories: mistaken awareness, infants and animals | https://plato.stanford.edu/entries/consciousness-higher/ |
| Rivalry in monkeys, about 90% against about 18 to 25% | https://pmc.ncbi.nlm.nih.gov/articles/PMC20383 |
| Rivalry alternates every few seconds; the stronger eye's turns change most (extracts) | Tong, Meng and Blake 2006; https://pmc.ncbi.nlm.nih.gov/articles/PMC2565840 ; Brascamp, Klink and Levelt 2015 |
| P3b gone without report (abstract) | https://pmc.ncbi.nlm.nih.gov/articles/PMC7326348 |
| Masked words: 29 ms, 90.2%, 0.7% | https://unicog.org/publications/Dehaene_MaskedWords_NatureNeuroscience2001.pdf |
| D.B. (second-hand) | https://www.bps.org.uk/psychologist/looking-back-blindsight-hindsight |
| Sensitivity in blindsight, 1997; static against moving targets, 1998 (abstracts) | Azzopardi and Cowey, https://doi.org/10.1073/pnas.94.25.14190 ; https://pubmed.ncbi.nlm.nih.gov/9787046/ |
| Four-step scale, 2008 (full text) | https://pmc.ncbi.nlm.nih.gov/articles/PMC2507770 |
| Phillips 2021; Michel and Lau 2021, doi 10.1037/rev0000266 (abstracts) | https://perception.jhu.edu/files/PDFs/Misc/Phillips_Blindsight_PsychRev.pdf ; https://philarchive.org/archive/MICIBP |
| Split brains: 2017, 2020 review | as on how-the-brain-divides-its-work ch7 |
| Libet 1983: 350 and 150 ms (abstract); five people (extract) | https://academic.oup.com/brain/article-abstract/106/3/623/271932 |
| Accumulator 2012 (abstract) | https://digitalcommons.chapman.edu/psychology_articles/175 |
| 200 ms; open question; early part but not the peak | Schurger and others 2021, https://pmc.ncbi.nlm.nih.gov/articles/PMC8192467 |
| Steady push outweighs the noise; a model without noise fits too; threshold 0.298 of 2012 (full text) | Bogler, Grujičić and Haynes 2023, https://pmc.ncbi.nlm.nih.gov/articles/PMC10602783 |
| Donations of $1,000 (full text) | https://pmc.ncbi.nlm.nih.gov/articles/PMC6809608 |
| Divergence at 200 to 300 ms | Mashour and others 2020, https://pmc.ncbi.nlm.nih.gov/articles/PMC8770991 |
| All or none, and graded findings (abstracts) | Sergent and Dehaene 2004; https://pmc.ncbi.nlm.nih.gov/articles/PMC3037489 |
| Equal performance, different awareness, 2006, and later criticism (abstracts) | https://repository.hku.hk/handle/10722/242586 ; https://philarchive.org/archive/JANRBA |
| Predictive processing "not itself a theory of consciousness" (abstract) | Hohwy and Seth 2020 |
| IIT 4.0; 0.17, 0.04, 0.13 | https://doi.org/10.1371/journal.pcbi.1011465 |
| 1.875, 1.5, 0; limit of 10 to 12 units | https://pyphi.readthedocs.io/en/latest/howto/earlier-versions.html and the same documentation |
| 2026 condition | https://doi.org/10.3390/e28040410 |
| Grid of gates; Tononi accepts (extract) | https://scottaaronson.blog/?p=1799 ; https://scottaaronson.blog/?p=1823 |
| Loops can be replaced (abstract); not with fast plasticity (abstract) | https://pubmed.ncbi.nlm.nih.gov/31078047/ ; O'Reilly-Shah, Selvitella and Schurger 2026, https://doi.org/10.1093/nc/niag027 |
| Cerebellum; computers "experience next to nothing"; test first on ourselves, then extend (full text searched) | Tononi and Koch 2015, https://pmc.ncbi.nlm.nih.gov/articles/PMC4387509 |
| The 2023 letter and Chalmers's objection (as reported by Daily Nous); 2025 comment (read in full) and reply (title and record only; no abstract exists) | https://dailynous.com/2023/09/22/the-study-of-consciousness-accusations-of-pseudoscience-and-bad-publicity/ ; https://doi.org/10.1038/s41593-025-01881-x ; https://doi.org/10.1038/s41593-025-01880-y |
| Adversarial collaboration, all figures; both sides' replies in sections 12 and 13 of the supplement | https://pmc.ncbi.nlm.nih.gov/articles/PMC12137136 |
| INTREPID: design; no results found | https://arxiv.org/abs/2509.00555 |
| Dualism; the deaf scientist; causal closure | https://plato.stanford.edu/entries/dualism/ |
| Panpsychism; combination problem | https://plato.stanford.edu/entries/panpsychism/ |
| Strawson | https://www.nybooks.com/online/2018/03/13/the-consciousness-deniers/ |
| 2020 survey (second-hand; the survey site refused the request) | https://selfawarepatterns.com/2021/11/07/what-philosophers-believe-2020-edition/ (all the figures); Daily Nous (who answered) |
| Owen 2006 (second-hand) | SEP as above |
| 54 patients, 5, 5 of 6 questions | Monti and others 2010, NEJM (PDF read) |
| 241, 60, 25%, 112, 38%; healthy volunteers (abstract and news release) | Bodien and others 2024, NEJM 391:598; University of Cambridge news page |
| 12 of 260, none recalled (abstract) | https://pubmed.ncbi.nlm.nih.gov/27984262/ |
| Propofol, xenon, ketamine, 18 volunteers (abstract) | https://air.unimi.it/handle/2434/354848 |
| Eight criteria; seven of eight for octopuses | Birch and others 2021, LSE (PDF read) |
| New York Declaration | https://sites.google.com/nyu.edu/nydeclaration/declaration |
| Lau's doubts (second-hand) | Quanta, April 2024 |
| Indicators, 2023 (abstract) | https://arxiv.org/abs/2308.08708 |
| Seth 2025; reply by Richards and Agüera y Arcas 2026 (abstracts) | Behavioral and Brain Sciences, doi 10.1017/S0140525X25000032 and 10.1017/S0140525X25103646 |
| Mimicry; systems conscious on some theories only | https://faculty.ucr.edu/~eschwitz/SchwitzPapers/AIConsciousness-260330.htm |
| Flash limits | https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html |

For the reviewer: C alone counting as a whole in Lab 7 follows the paper's procedure (take the largest, remove its units, repeat) and PyPhi's values. The paper's Fig. 1
names aB as the complex, which agrees, but was read in an extract that does not mention C alone. The woman in Owen 2006 is described so in
https://www.scientificamerican.com/article/is-anybody-in-there/ (search extract). There is no separate frontier chapter: ch8 and ch11 carry the dated state of the field.

Left out: how accurately Soon and others (2008) predicted choices (not verified); cut-off values of the perturbational complexity index; any prognosis for patients; change
blindness as a lab (masking covers the same point); a real rivalry demonstration (an ordinary screen cannot give each eye its own picture).

## Checks (final build, 2026-12-23)

- `build-pages.cjs --check`: `OK philosophy/mind/what-consciousness-is: outputs match the sources` (warnings: draft not registered; the five raw links above)
- `tests/models.cjs`: `76/76 model checks passed`
- `tests/browser.cjs` (zh and en at 1280, 390, 320; reduced motion at 390): `432/432 browser checks passed`
- Canvas sweep: `PASS: 739 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- Ids and aliases: 58 aliases compared with 1,780 concepts, no collision.

Status 2026-12-23 (writer): written, built and checked; not reviewed, not registered, not committed.

Status 2026-12-24 (reviewer): READY. Not registered, not committed.

- Lab 7 computes φs (IIT 4.0, 2023; option for the 2026 requirement), not Φ. PyPhi 2.0.0rc4 has the paper's Fig. 1A network built in (`iit4_2023_fig1a_substrate`), and its values equal the page's,
  C = 0.212 included; six random networks (84 more values) differ from `phi-ref.json` by less than 1e-6. The paper names only aB; C follows from its recursive search (Eqs. 24 to 26). The text now says so.
- Corrected: the 1998 source for moving targets; the steady push in the ch5 model (the page had said "only random drift and a line") and Bogler and others 2023; Libet's own view of the veto;
  what the 2023 letter says and Chalmers's objection; both sides' replies in ch8; the weak trace in magnetic recordings; bedside signs in 3 of the 5 patients of 2010; the screen's timing limits in ch4;
  the reply to Seth; the 2026 answer to the unfolding argument; "eight views" in the English description.
- Lab 4 now returns the keyboard focus to the answer buttons after each trial. Real-speed runs by keyboard (en) and touch (zh): arrow 17 ms, gaps 33, 67 and 133 ms, tangle 133 ms, at most 2 onsets in any second, scores equal to a hand count.
- The ch5 settings: threshold 0.298 of the 2012 paper is sourced (Bogler and others); the paper itself could not be opened, so "close to the published ones" rests on that, and on 52.5% of runs crossing within 5 s
  with drift 0.11, leak 0.5, noise 0.1, against the 52.7% they report for the published settings.
- Still second-hand: the 2020 survey figures; Tononi and others 2025 (title and record only; PubMed holds no abstract); the 2023 letter and Chalmers's remark (Daily Nous); D.B. in 1974; Owen 2006.
- Checks on the final build: `78/78 model checks passed`; `432/432 browser checks passed`; canvas sweep `PASS: 739 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`; 65 ids and aliases against the registry and the other drafts, no collision.

Verified-By: Claude Code (claude-opus-5-6, thinking unavailable), independent review: claims against sources, φs values, labs, both languages, browser checks
