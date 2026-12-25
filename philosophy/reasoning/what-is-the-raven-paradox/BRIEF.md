# BRIEF · philosophy/reasoning/what-is-the-raven-paradox

乌鸦悖论：看见一个绿苹果，能证明乌鸦是黑的吗？ / What Is the Raven Paradox? Meaning, Example and Solutions. Brief 18 in round-6/BRIEFS-11-20.md;
rules in kg-1222/WRITER.md and round-5/WRITER-COMMON.md. Written by Claude Code (claude-opus-5-6), 2026-12-25.

Question: "all ravens are black" and "whatever isn't black isn't a raven" say the same; does a green apple then support the first? The page gives no verdict and says so under the opening.
It states what nobody disputes (both sentences forbid the same one thing), gives each answer to its holder, and lets the reader work out that a find's worth depends on how it was found.

Chapters: 1 what it is, with four rooms; 2 the three steps and who drops which; 3 Hempel's own answer; 4 what one find is worth; 5 where the apple came from; 6 Good 1967;
7 when the other side is the better search; 8 one white raven, and reports of one; 9 grue and Quine's kinds; 10 frontier, December 2026; 11 six questions to take away.

## Search phrases (autocomplete, 25 December 2026, gl=us)

- "raven paradox explained" is not suggested. For it the list gives only "raven paradox meaning" and "what is the raven paradox".
- "raven paradox" gives meaning, example, solution, hempel, philosophy, sep, reddit. Hence the English title.
- 乌鸦悖论 gives only itself. The Chinese title therefore starts with it and goes on with the question.

## For the registrar

- Subtopic `philosophy/reasoning`, stage `senior`. `page.json` has no status; `tests/models.cjs` accepts none (draft) or `live`.
- Not linked because not registered when built: `what-is-newcombs-paradox` (same shelf; both split careful people) and `what-is-common-knowledge`.
- Seven concepts: `equivalence-of-statements` (ch1), `nicod-instance-confirmation` (ch2; it now carries the alias "equivalence condition", which is Hempel's step 2), `confirmation-strength` (ch4), `sampling-protocol-matters` (ch5), `falsifying-instance` (ch8), `new-riddle-of-induction` (ch9), `confirmation-frontier` (ch10). Ids, titles and aliases are compared with site-registry.json by the model test.
- The plain names 乌鸦悖论 / raven paradox belong to the page (title and tags), so they are not concept aliases.
- `figures/dg-*.html` come from `tools/diagrams.cjs` (declared in page.json).

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| conditional-reasoning-forms > equivalence-of-statements | foundation | ch1 |
| equivalence-of-statements > nicod-instance-confirmation | foundation | ch2 |
| bayes > confirmation-strength | foundation | ch4 |
| nicod-instance-confirmation > confirmation-strength | foundation | ch4 |
| confirmation-strength > sampling-protocol-matters | foundation | ch5 |
| information-protocol > sampling-protocol-matters | connection | ch5: how the news reached you |
| survivorship-bias > sampling-protocol-matters | connection | ch5 |
| falsifiability > falsifying-instance | foundation | ch8 |
| auxiliary-hypotheses-duhem > falsifying-instance | connection | ch8: the instrument may be wrong |
| problem-of-induction > new-riddle-of-induction | foundation | ch9 |
| nicod-instance-confirmation > new-riddle-of-induction | foundation | ch9 |
| confirmation-bias > nicod-instance-confirmation | connection | ch7 |
| hypothesis-testing > confirmation-strength | connection | ch7 |
| sampling-protocol-matters > confirmation-frontier | foundation | ch10 |

### When neighbours go live

- what-is-newcombs-paradox: could link ch11 here (same shelf); nothing in the two pages conflicts.
- when-is-a-true-belief-knowledge: could link from its Gettier chapters to #ch11 or #ch5; no conflict found in the draft of 25 December.
- bertrands-box-paradox is a concept of why-probability-fools-us (#ch4), already linked from ch5.

### Pages that should link back here

- how-science-decides ch2 → #ch1 (and #ch9 for grue)
- how-arguments-work ch3 → #ch1
- bayes-updating step 2 → #ch4
- why-probability-fools-us ch2 → #ch5
- why-we-believe-wrong-things ch2 → #ch7
- numbers-lie c3 → #ch5

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check |
|---|---|---|---|
| 4 | 1 How many must you check? | factor R/(R − w) for a raven, (N + w)/N for a non-black thing; even odds; draws with replacement | odds multiplied one check at a time; 400,000 draws for one setting |
| 5 | 2 Where did it come from? | factors in the four rooms for four ways of looking; two pictures of the world where the rule is false | small worlds built thing by thing and counted, every way of looking, both pictures, w = 1 to 9 |
| 6 | 3 Good's two worlds | raven part × colour part | BigInt, 32 pairs of worlds; Good's own numbers give 9.991 (he says "about 10") |
| 7 | 4 Which side do you check? | chance of catching at least one culprit for a budget | 60,000 random rounds at four settings |
| 8 | 5 Reports of a white raven | strict rule against "1 in Q is white", one chance of error | one factor at a time, 360 settings |

All settings are this page's own except Good's 100 / 1,000 / 1 / 1,000,000. Figs. 6, 7 and 9 are to scale, the others schematic.

**Exact points for a reviewer.**

- Fig. 9: 0.95 = (N + w)/R × ln((N + w)/N) / ln(R/(R − w)), weights in log-odds, both worlds with as many non-black things. It is Karmon's result with this page's numbers.
- Lab 2, fruit bowl: a pile known to hold no ravens, whose contents have nothing to do with the ravens' colours. That is an assumption, and the chapter says so. The factor is 1 because the bowl is the same in both worlds, not merely because no counterexample can turn up: a raven drawn from black things only has factor 1.111 with all else the same.
- Holds for every setting: drawn at random from the ravens, or from the non-black things, a find that fits never counts against the rule. Everything else in ch5 depends on the picture of the world where the rule is false.
- Ch10, black things that aren't ravens: (K − w)/R × ln(K/(K − w)) / ln(R/(R − w)) = 0.949 against the rule, beside 0.949 for the apples. The page's own sum; Karmon's footnote 24 says only that the total is not negligible.
- Lab 2, "as many non-black things" is the usual Bayesian assumption; "all else is the same" gives the apple exactly 1, as in the Stanford entry "Confirmation".
- Crow and raven: Good wrote "crows". The Chinese word covers both; the English page says that it changes the word.

## Sources (claim → where read)

| Claim | Address |
|---|---|
| Nicod's rule depends on wording; equivalence condition; red pencil, green leaf; ice; "a psychological illusion"; thanks to Goodman and Hosiasson-Lindenbaum | Hempel 1945, Mind 54(213), 1–26, https://doi.org/10.1093/mind/LIV.213.1, read at https://fitelson.org/confirmation/hempel_studies_1.pdf |
| Hempel's own satisfaction criterion | part II, Mind 54(214), 97–121, https://fitelson.org/confirmation/hempel_studies_2.pdf (relevant passages only) |
| Favourable and unfavourable cases; nothing else acts directly; support only makes probable, a contrary case is fatal | Nicod, English translation, pp. 219–220, https://fitelson.org/confirmation/nicod.pdf. Year: 1923 in Maher, 1924 in Vranas |
| Mortal men and a chair; far fewer; the salt example | Hosiasson-Lindenbaum 1940, J. Symbolic Logic 5(4), https://doi.org/10.2307/2268173 |
| A black crow that counts against | Good 1967, BJPS 17(4), 322, https://doi.org/10.1093/bjps/17.4.322 (whole note) |
| Indoor ornithology; the same evidence for "no ravens are black"; grue | Goodman, Fact, Fiction, and Forecast, ch. 3 (goodman_1955.pdf at fitelson.org) |
| Kinds; green leaf does not count | Quine, "Natural Kinds" (quine_nk.pdf at fitelson.org) |
| Independence assumption hardly ever defended; who printed the paradox first; black non-ravens count against | Vranas 2004, BJPS 55, 545–560, https://doi.org/10.1093/bjps/55.3.545 |
| An instance can lower a rule with no background knowledge; white unicorn | Maher 2004 (maher_pctl.pdf at fitelson.org) |
| Hempel's rules can't say "already known"; comparative claim under weak conditions; Hempel 1967 and Good 1968 (second-hand) | Fitelson and Hawthorne 2010, https://doi.org/10.1007/978-90-481-3615-5_11, https://fitelson.org/ravens.pdf |
| Sampling | Earman, Bayes or Bust?, ch. 3 |
| The tiny amounts add up; the grandmother; Rinard 2014 (second-hand) | Karmon 2026, Philosophy of Science 93(4), 852–872, https://doi.org/10.1017/psa.2026.10207 (open access) |
| 282 students; 77.8% and 74.3% gave "named in the rule" as the reason; twice as many chose the rare case | McKenzie and Mikkelsen 2000, Psychonomic Bulletin & Review 7(2), 360–366 |
| Solomonoff induction and Nicod's criterion | Leike and Hutter 2015, https://arxiv.org/abs/1507.04121 (abstract and introduction) |
| State of the question | https://plato.stanford.edu/entries/confirmation/ (V. Crupi, rev. 4 August 2025); https://plato.stanford.edu/entries/hempel/ (J. Fetzer, rev. 16 March 2026); https://iep.utm.edu/conf-ind/ (F. Huber) |
| White raven in Anchorage | https://adn.com/alaska-news/wildlife/2023/10/24/rare-white-raven-spotted-in-anchorage, 24 October 2023, read in full by the reviewer; paraphrased |

**Second-hand:** Hempel 1967, Good 1968, the albino sister (via Vranas), Rinard 2014 (via Karmon), Hempel 1937 (via his own note in 1945, p. 11).

**Left out:** relevance-logic and law-reading replies to step 3 (one sentence), Horwich's and Suppes's versions by name, Popper, Mackie, the full satisfaction criterion, Wason's card task (linked, owned by why-we-believe-wrong-things), swans and Hume (owned by how-science-decides), bleen beyond one mention.

The writer asks the reviewer to look first at: ch5 with Lab 2 (the two pictures of the world); the summary in ch11, that it gives no verdict; ch10, that Karmon and the Bayesians are both put fairly; ch3's sentence on what Hempel's rules can't say.

## Checks

- `build-pages.cjs --check`: `OK philosophy/reasoning/what-is-the-raven-paradox: outputs match the sources` (one warning: draft not registered)
- `tests/models.cjs`: `387/387 model checks passed`
- `tests/browser.cjs` (zh and en at 1280, 390, 320; reduced motion at 390): `948/948 browser checks passed`
- Canvas sweep: `PASS: 950 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- Canvas growth: `PASS: canvas growth (1 pages, 5 canvases, 0 bad)`
- Looked at: every diagram and lab at 320 px in both languages, five switched states in English, the labs at 1280 px in Chinese. After the legend fix only Labs 1 and 4 were looked at again (English, 320 px).
- The lines above are the reviewer's run on the final build of 2026-12-25; nothing in the page changed after the sweep. The reviewer looked at every diagram and lab at 320 px, zh and en, default and one switched state each.

Built and tested in a scratch copy, since deleted.

Status 2026-12-25 (writer): written, built and checked; not reviewed by anyone else, not registered, not committed.

Status 2026-12-25 (reviewer): READY. Corrected: ch5's law said that a search which can't meet a counterexample can find nothing that counts (false: a raven drawn from black things has factor 1.111); ch10 and Fig. 9 left out the black non-ravens, which on the same assumption nearly cancel the apples; ch3 gave one of Hempel's two reasons as the only one; Nicod's "nothing else acts directly" is a hypothesis; Hempel's 1937 note added; ch1 walks through the rewording in both directions; ch4 says what holds for every setting. Seven concepts kept, no two are the same.
Read by the reviewer in the original: Hempel 1945 I, Nicod pp. 219-220, Goodman ch. 3, Quine, Vranas, Maher, Fitelson and Hawthorne, Karmon, McKenzie and Mikkelsen, the SEP and IEP entries, the arXiv abstract, the Anchorage report. Not opened by the reviewer: Good 1967 (its numbers agree with Fitelson and Hawthorne's paraphrase), Hosiasson-Lindenbaum 1940, Earman.

Verified-By: Claude Code (claude-opus-5-6, thinking: on, effort unavailable), independent reviewer: sources above, own exact recomputation of all labs, build --check, model and browser tests, canvas sweep and growth, 320 px by eye. No human expert.
