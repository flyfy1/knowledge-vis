# BRIEF · philosophy/ethics/is-pascals-wager-a-good-bet

帕斯卡的赌注：赌上帝存在，划算吗？ / Pascal’s Wager Explained: Is It a Good Bet? Brief 1 in round-5/BRIEFS-01-12.md;
rules in kg-1222/WRITER.md. Written by Claude Code (claude-opus-5-6), 2026-12-24.

Question: if a bet costs little and could win everything, must a sensible person take it? Answer: with a finite prize it depends on the chance. With an infinite prize the usual sum ranks a coin toss
as high as betting, so it cannot deliver "must"; repaired versions each add a premise that can be disputed. The page takes no side on whether God exists, and says so under the opening.

Chapters: 1 the note and its four arguments in order; 2 the table and dominance; 3 expected value; 4 the infinite prize, chance 0 and infinitesimal; 5 the coin toss and the repairs; 6 many gods, and what
traditions say; 7 can one choose to believe; 8 Pascal's mugging; 9 real decisions of the same shape; 10 the frontier in December 2026; 11 six questions to take away.

## For the registrar

- Subtopic `philosophy/ethics` 伦理 / Ethics, opened by `what-is-the-trolley-problem`. If the lead files that page elsewhere, this one moves with it. Stage `senior`. `page.json` has no status; `tests/models.cjs` asserts that ("no registrar field"), so flip that check at registration.
- `what-is-the-trolley-problem` and `are-we-living-in-a-simulation` were not in reg-repo when this was written, so they are not linked. Once live: ch2 or ch9 could link to the trolley page, ch8 to the simulation page.
- Six concepts: `pascals-wager` (ch2), `infinite-expected-value` (ch5), `many-gods-objection` (ch6), `belief-at-will` (ch7), `pascals-mugging` (ch8), `wager-frontier` (ch10). Ids were free and no Pascal alias existed in reg-repo on 2026-12-24.
- The plain names 帕斯卡的赌注 / Pascal's Wager belong to the page (title and tags), so they are not concept aliases.
- `figures/dg-*.html` come from `tools/diagrams.cjs` (declared in page.json).

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| expected-value > pascals-wager | foundation | ch3 |
| expected-value > infinite-expected-value | foundation | ch4, ch5 |
| pascals-wager > infinite-expected-value | foundation | ch4 |
| infinite-expected-value > many-gods-objection | foundation | ch6 |
| pascals-wager > belief-at-will | foundation | ch7 |
| infinite-expected-value > pascals-mugging | connection | ch8: the same trouble with finite numbers |
| bayes > pascals-mugging | connection | ch8: how far a claim should move you |
| climate-tail-risk-pricing > pascals-mugging | connection | ch9: a long tail and where it is cut |
| habit-formation-time > belief-at-will | connection | ch7 |
| motivated-reasoning > belief-at-will | connection | ch7 |
| diagonal-argument > infinite-expected-value | connection | ch4 |
| valid-vs-sound-argument > pascals-wager | connection | ch11: objections to steps and to premises |
| pascals-mugging > wager-frontier | foundation | ch10 |

### Pages that should link back here

- expected-value step 5 (St Petersburg) → #ch5
- how-religions-spread → #ch6
- how-arguments-work ch2 → #ch11
- what-carbon-should-cost ch5 → #ch9
- why-we-believe-wrong-things ch3 → #ch7
- what-computers-cannot-compute ch5 → #ch5

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check |
|---|---|---|---|
| 3 | 1 Where is the break-even point? | expected value of a table with four finite boxes; crossing = loss / (gain + loss + miss) | 400,000 simulated rounds for four settings; crossing by bisection over the grid |
| 4 | 2 From very large to infinite | stake 1, prize 10^k or ∞, chance 10^-j or 0 | all 240 finite settings in exact whole numbers; the ∞ column and the 0 row one by one |
| 5 | 3 Rank five plans | stake 2; prize 1,000,000, ordinary ∞, or ω; chance a half, 1/1000, 1/ω, 0 | a separate arithmetic of polynomials in ω; ordinary ∞ by its conventions |
| 6 | 4 Three teachings, three infinities | reader's weights, four rules, infinite prizes and losses | rules typed out again as "who receives whom", 256 settings |
| 8 | 5 The promise grows | trust 1/1000 divided by 10^α per tenfold promise; optional ceiling 30,000 days | plain multiplication at 1,302 settings; peaks by a finer search; crossings from both sides |

Settings of this page, labelled there: every score in Lab 1, stakes, 1/1000, 30,000 days, "none of the three" = 10. Overlap: `expected-value` has the St Petersburg lab and the fair-price calculator; both are linked, neither is repeated.

Seven diagrams, all schematic except the two finite bars of Fig. 4, which are to scale. Fig. 6 gives the page's own judgement and says so.

**For the reviewer, exact points on infinity.**

- ∞ × 0 = 0 is the convention the Stanford entry states; the page calls it a convention.
- ∞ × infinitesimal: "no answer in ordinary arithmetic; it depends on the number system". Lab 3 uses 1/ω × ω = 1 and says that another infinitesimal may differ.
- ω stands for any number system in which half of an infinite number is smaller (hyperreal or surreal). The price stated is Pascal's own "unity joined to infinity adds nothing to it".
- Dominance here is the strict form (worst of one no worse than best of the other), which the Stanford entry calls superdominance.

**Text and order.** English quotations are Trotter's (Brunschvicg numbering, no. 233). Chinese is the page's own translation from the French. Editors differ: the transcription at penseesdepascal.fr places the ending of the note in another order. The page says whose order it follows.
The sentence in which a forced player must "renounce reason" is not quoted: it says that a forced player who refused to stake would be giving up reason, and is easily misread as an admission.

## Sources (claim → where read). "Abstract" and "second-hand" mean the full text was not read

| Claim | URL |
|---|---|
| Pascal in English, nos. 233, 245, 248, 252, 277, 279 | Trotter, https://www.gutenberg.org/ebooks/18269 |
| Pascal in French | Brunschvicg edition, fr.wikisource.org, "Pensées (Pascal, éd. Brunschvicg)", section III; other order: http://www.penseesdepascal.fr/II/II1-moderne.php |
| Life, 1654 letters and night experience, faith as gift, whom the note is for | https://plato.stanford.edu/entries/pascal/ |
| Two sheets, table, conventions, mixed strategies (Duff 1986, Hájek 2003, Monton 2011), chance 0, infinitesimals, many gods, repairs, precursors, Hacking's phrase, Stich 1978, Jackson and Rogers' "structural" (second-hand for all these papers; the author of the entry is a party) | https://plato.stanford.edu/entries/pascal-wager/ and its notes |
| Belief by steps, critics | https://iep.utm.edu/pasc-wag/ |
| Belief at will, Clifford and James in context | https://plato.stanford.edu/entries/ethics-belief/ |
| St Petersburg, bounded value, the assumption about small chances | https://plato.stanford.edu/entries/paradox-stpetersburg/ ; https://plato.stanford.edu/entries/infinity/ |
| Voltaire, remark V (1734) | https://fr.wikisource.org/wiki/Remarques_sur_les_Pens%C3%A9es_de_Pascal/%C3%89dition_Garnier |
| Diderot's imam: no. LIX of the *Addition*, printed in part in 1770, whole in 1798. Not in the 1746 book, though the Stanford entry and the brief give 1746. Naigeon printed the full text from the manuscript in *Philosophie ancienne et moderne* before his 1798 edition (Assézat's note; fr.wikipedia gives 1792, and 1762 for the writing). The page says "the 1790s" | Assézat edition, vol. 1, https://fr.wikisource.org/wiki/Pens%C3%A9es_philosophiques/Addition_aux_Pens%C3%A9es_philosophiques (scan page 237) |
| Clifford 1877 | https://en.wikisource.org/wiki/The_Ethics_of_Belief |
| James 1896 | https://www.gutenberg.org/ebooks/26659 |
| Al-Ghazali, both quotations | tr. C. Field 1910, https://en.wikisource.org/wiki/The_Alchemy_of_Happiness_(Field)/Chapter_IV ; year of death: https://plato.stanford.edu/entries/al-ghazali/ |
| Apannaka Sutta (in copyright, paraphrased) | https://www.accesstoinsight.org/tipitaka/mn/mn.060.than.html |
| Lumen Gentium 16 | https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19641121_lumen-gentium_en.html |
| Early rabbis on the righteous among the nations (second-hand; cites Tosefta, Sanhedrin 13) | https://www.jewishencyclopedia.com/articles/6585-gentile |
| Bhagavad Gita 9.23-25 (paraphrased) | tr. A. Besant, https://en.wikisource.org/wiki/Bhagavad-Gita_(Besant_4th)/Discourse_9 |
| Arnobius, book 2, ch. 4 | https://www.newadvent.org/fathers/06312.htm |
| *Abêtir* perhaps from Montaigne | Brunschvicg's note to no. 233, French Wikisource, section III |
| Trotter's translation in print by 1910 | Open Library (P. F. Collier, 1910) |
| Views within Christianity and Islam | https://plato.stanford.edu/entries/religious-pluralism/ |
| Pascal's mugging (full text): one in ten quadrillion, a thousand quadrillion days, "strictly finite", the name | Bostrom 2009, https://nickbostrom.com/papers/pascal.pdf |
| Essays against one's own view, 39 laboratories, 4,898 people (abstract) | https://doi.org/10.1177/25152459231213375 |
| Surreal numbers (abstract) | Chen and Rubio, https://doi.org/10.1111/phpr.12510 |
| Two objections only formal (abstract; also the Stanford entry) | Jackson and Rogers 2019, https://doi.org/10.5840/pc201921110 |
| Creed, finite but higher good (abstract) | Golding 2026, https://doi.org/10.5406/21521123.63.1.10 |
| Reckless, timid, non-transitive (abstract) | Beckstead and Thomas, https://doi.org/10.1111/nous.12462 |
| Defence of the first horn (abstract) | Wilkinson 2022, https://doi.org/10.1086/716869 |
| Knowledge-first theory against it (abstract) | Hong 2025, "Fanaticism and knowledge", Synthese 206, https://doi.org/10.1007/s11229-025-05114-3 |
| Intermediate view (abstract) | Tarsney 2026, https://doi.org/10.1017/9781009333047 |
| Kant, many gods, Clifford (abstract) | Pasternack, "Moralizing the Wager", in *A Companion to Pascal* (Wiley, 2025), https://doi.org/10.1002/9781394160631.ch23 |
| Freezing a body: returns not necessarily positive (abstract) | Shao 2024, https://doi.org/10.1080/09672559.2024.2444969 |

Left out: al-Juwayni (no source opened); Orthodox, Protestant, Sikh, Jain, Daoist and folk traditions (named on the page as missing); the Port-Royal Logic; Bottomley and Williamson; Oppy 2024; any survey of what people believe.

The writer asks the reviewer to look first at: ch5 (repairs) and Lab 3; ch6, the four paragraphs on traditions; ch7 on *vous abêtira*; the Diderot dating.

## Checks

- `build-pages.cjs --check`: `OK philosophy/ethics/is-pascals-wager-a-good-bet: outputs match the sources` (one warning: draft not registered)
- `tests/models.cjs`: `202/202 model checks passed`
- `tests/browser.cjs` (zh and en at 1280, 390, 320; reduced motion at 390): `732/732 browser checks passed`
- Canvas sweep: `PASS: 803 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- Canvas growth: `PASS: canvas growth (1 pages, 4 canvases, 0 bad)`
- Ids, titles and aliases: `56 names against 29985: 0 collisions` (graph in reg-repo main)
- English quotations of four words or more compared by script with the source texts; the two from al-Ghazali compared by eye with the fetched chapter.
- Addresses above tried on 2026-12-24: seven doi.org links answered 403 to a script (the publishers refuse it); their abstracts were read through OpenAlex or Crossref.
- Every diagram and lab opened at 320 px in both languages, with eleven switched states.

Built and tested in a shallow copy of reg-repo main (releases 16 to 24, with 25 under way).

Status 2026-12-24 (writer): written, built and checked; not reviewed, not registered, not committed.

Status 2026-12-24 (reviewer): READY. Corrected in zh and en: Diderot's printing history; the closing paragraph (the prayer ends the note only in Brunschvicg's order); James's "living option" (he used it against Pascal); "moved by grace" in Lumen Gentium 16; break-even wording in ch. 11; the disputed meaning of *vous abêtira*; edition numbers and Trotter's date; the "full method" link (now expected-value step 0). Added: Jewish and Hindu sources, Arnobius, the traditions that are missing, what Labs 2 to 5 cannot show. Lab 3 now writes ω/1,000 instead of 1/1,000 ω.
Built and tested in a shallow copy of reg-repo main at 3067323c (release 25). Collisions rechecked there and against the trolley essay: 56 names, 0 collisions; the seven existing edge endpoints exist.

Verified-By: Claude Code (claude-opus-5-6), independent AI reviewer, not the writer: text in both languages, sources opened, lab numbers re-derived, model and browser tests, canvas sweep, screenshots at 320 px. No human expert review.
