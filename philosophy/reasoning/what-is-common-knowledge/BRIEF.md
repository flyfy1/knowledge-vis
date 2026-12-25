# BRIEF · philosophy/reasoning/what-is-common-knowledge

公共知识是什么？从蓝眼睛谜题说起 / What Is Common Knowledge? The Blue Eyes Puzzle Explained. Brief: number 1 in kg-1222/round-6/BRIEFS-01-10.md.
Written by Claude Code (claude-opus-5-6), 2026-12-25.

Question: If everybody already knows a thing, what changes when somebody says it aloud? Answer: everyone knowing is not everyone knowing that
everyone knows, and so on without end. A public statement supplies all the layers at once, and people act on that. The everyday meaning of
"common knowledge" (what most people know) is set apart in the first note.

Chapters: 1 the blue eyes puzzle · 2 one, two, three blue-eyed people · 3 what the statement added · 4 common and mutual knowledge ·
5 confirmations that can get lost · 6 public and private · 7 agreeing to disagree · 8 how deep people think · 9 the emperor, meetings ·
10 open questions, December 2026 · 11 when to say it in public.

Changed from the brief: islands have 3 to 8 people, not 6 to 12 (every world is drawn, 2^8 = 256 dots). Lab 2 has four ways of telling, one of them
"aloud, but A may be dozing", to show what a single doubt costs. Chapter 4 follows the brief's question but is titled with the searched phrase.

## Logic, stated exactly (Chapter 3 is the one to review first)

- A world says who has blue eyes. Person i can't tell a world from the same world with i's own eyes changed. m = "someone has blue eyes".
- With k blue-eyed people, before the statement E^(k−1) m holds and E^k m fails. (E = everyone knows.) Afterwards m is common knowledge.
- With the statement they leave on night k. Without it no world is ever removed and nobody leaves.
- "At least j" said in public: they leave on night k − j + 1 (100 people and "at least 99": night 2).
- The brown-eyed learn only "not blue". They leave on night k + 1 only if it is known that there are two colours.
- The page doesn't say that k layers are always necessary for leaving. In the "dozing" setting the depth stays k − 1 and all still leave, one night later.

## For the registrar

- Category `philosophy` and subtopic `reasoning` exist. Stage `senior`. `page.json` has no status. Built in a clone of reg-repo main at dc8f78b8c.
- `figures/dg-*.html` come from `tools/diagrams.cjs`, `figures/ch*-model.html` from `tools/labs.cjs`.
- No concept id below was taken in that clone. No link to any of the six held pages.

### Proposed edges (from > to : type)

| Edge | Type | Chapter |
|---|---|---|
| blue-eyes-induction > public-announcement | foundation | ch2, ch3 |
| public-announcement > common-vs-mutual-knowledge | foundation | ch3, ch4 |
| two-generals-flp > common-vs-mutual-knowledge | connection | ch5: lost messages never give common knowledge (registered at #ch2; our text links to #ch1, where the Two Generals section is) |
| common-vs-mutual-knowledge > agreement-theorem | foundation | ch4, ch7 |
| bayes > agreement-theorem | foundation | ch7 |
| pluralistic-ignorance > common-vs-mutual-knowledge | connection | ch9 |
| common-vs-mutual-knowledge > revolution-threshold-surprise | connection | ch9 |
| blue-eyes-induction > limited-depth-reasoning | foundation | ch8 |
| limited-depth-reasoning > common-knowledge-frontier | connection | ch8, ch10 |

### Pages that should link back here

- how-machines-agree #ch1 (two generals) → #ch5
- why-we-go-along #ch6 (everyone thinks everyone else agrees) → #ch9
- what-caused-the-french-revolution #ch8 (who goes first) → #ch9
- game-theory #step2 → #ch6
- bayes-updating → #ch7
- why-strangers-cooperate #ch1 (the harder kind, where the others' cooperation tempts you) → #ch6
- how-children-read-minds: already links to #ch8 with a plain address; make it `[[what-is-common-knowledge#ch8]]` once both pages are registered, and add a sentence with a link back in our ch8, after "You probably read that twice."
- what-is-newcombs-paradox: not registered yet; link both ways at registration (our ch5 or ch7, on perfect reasoners who foresee each other)

## Labs (models.js) and their independent checks (tests/models.cjs)

| Ch | Lab | Method on the page | Check |
|---|---|---|---|
| 2 | Cross out the impossible worlds | worlds as bit masks, removed night by night | a general possible-worlds checker (views as strings, facts as sets), all islands of 3 to 7; common knowledge as a greatest fixed point |
| 3 | One sentence, told in different ways | worlds with who heard | the same checker, states rebuilt with names, islands of 3 to 5 |
| 5 | Confirm until one gets lost | repeated removal of losing moves | layers counted over message worlds; consistent plans searched by brute force; 40,000 exchanges |
| 7 | Say the number, not the reason | exact fractions | second conversation with sets, 92 boards, every ticket; Aumann's own four-state example |
| 8 | Some stop early | formulas and fixed seeds | every mixture of 6 and 8 people listed; 200 drawn islands |

Limits stand beside each lab. Invented: the hut story and its costs, the ticket boards, the mixture in ch8. Lab 5 at cost = 1 − loss is an exact tie and says so.

## Sources (claim → where read; all opened in 2026-12)

SEP = Stanford Encyclopedia of Philosophy, "Common Knowledge", https://plato.stanford.edu/entries/common-knowledge/

| Claim | Source |
|---|---|
| Puzzle, answer, 100/100/Guru | https://xkcd.com/blue_eyes.html, https://xkcd.com/solution.html |
| Littlewood 1953; late teacher; Friedell 1967/1969; Lewis 1969 first full analysis; "unfortunate" (Lewis 1978); e-mail game (Rubinstein 1989) | SEP (second-hand) |
| Lederman 2018, Immerman, Greco, Fiat 2026 | SEP (second-hand) |
| Tests of language models | Agashe et al., https://arxiv.org/abs/2310.03903 (posted 2023, published 2025); Rocca et al., https://arxiv.org/abs/2607.11363 (preprint, July 2026); abstracts |
| Muddy children told privately: "no help at all"; common knowledge unattainable if messages can be lost; handshake | Halpern & Moses 1990, https://arxiv.org/pdf/cs/0006009 |
| Agreement theorem, equivalence of definitions, "mathematically trivial", "not quite obvious", people who disagree heartily | Aumann 1976, https://people.hec.edu/lovo/wp-content/uploads/sites/28/2019/03/Agreing-to-disagree.pdf |
| "may be merely potential" | Lewis 1975, https://andrewmbailey.com/dkl/Languages_Language.pdf |
| Bus, circles, Macintosh, 119 brands, 28%, almost twice, "not random or representative" | Chwe 1998, https://chwe.net/michael/c.pdf |
| Agreement in finitely many steps, repeated numbers | Geanakoplos & Polemarchakis 1982, abstract, https://ideas.repec.org/p/cwl/cwldpp/639.html; their 2023 paper, https://campuspress.yale.edu/johngeanakoplos/files/2023/12/Rational-Dialogues_RECO_744_0559.pdf |
| Butcher and baker | Thomas, DeScioli, Haque & Pinker 2014, manuscript, https://dash.harvard.edu/handle/1/14330738 (reviewer: read through the Web Archive; second and third layer gave the same rates except at one payoff) |
| About 15, 50, 85% | https://news.harvard.edu/gazette/story/2015/03/understanding-common-knowledge/ |
| 60 people after 9 exclusions; six layers; 89.5% and 17.5% at eighteen; the authors' own slip | De Freitas, Huang & Pinker, PNAS 2026, 10.1073/pnas.2536294123, full text at https://stevenpinker.com/files/pinker/files/documents/de-freitas-huang-pinker-recursive-mentalizing-and-public-salience-in-the-perception-of-common-knowledge-pnas.pdf |
| 92, 52, 55% (three players: 44/48, 145/280, 176/320); 62% in pairs (244/391); the fall is at step two, no further fall at step three; doubt about the others | Bayer & Chan 2007, tables 3 to 5 and section 5, https://media.adelaide.edu.au/economics/papers/doc/wp2007-01.pdf |
| Third round counted alone: clearly lower (table 36%, text 30%, so no number on the page) | Lin, https://arxiv.org/abs/2208.11190, Appendix D |
| Emperor's new clothes | https://www.gutenberg.org/ebooks/1597 |

Not opened: Lewis's *Convention*, Littlewood 1953, Friedell 1967/1969, Rubinstein 1989, Lederman 2018, Chwe's book *Rational Ritual*; Geanakoplos & Polemarchakis 1982 and the two language model papers by abstract only.
Left out: Chwe's political examples, Schiffer, common p-belief by name, Aaronson 2004, the version of the puzzle that ends in deaths.

## Checks (reviewer, on reg-repo main 0d556e2a6)

- `built philosophy/reasoning/what-is-common-knowledge: 368 keys/lang, 11 chapters, 6 refs, 0 backlinking pages, 5 related, 8 bound numbers`
- `OK philosophy/reasoning/what-is-common-knowledge: outputs match the sources`
- `6103/6103 model checks passed` (tests/models.cjs)
- `1428/1428 browser checks passed` (tests/browser.cjs)
- `PASS: 720 canvas states across 1 pages × 1280/390/320 × zh/en (with slider/button sweep) have no colliding or clipped text`
- `PASS: canvas growth (1 pages, 5 canvases, 0 bad)`
- All 10 diagrams and 5 labs looked at by writer and reviewer at 320 px, zh and en, in the switched states of the browser test, and the labs at 1280 px.

Status 2026-12-25 (writer): complete in both languages; not registered, not reviewed.

## Status 2026-12-25 (reviewer): READY

Corrected: figure 8 and its reading (from Bayer and Chan's own paper); ch3 rebuilt with three islanders, night by night, with and without the statement;
the rules of the island are themselves common knowledge; the e-mail game states its assumptions (path open on half of the days, perfect calculators);
"messages that may get lost can't create" common knowledge instead of "can't be reached"; boards like ch7's are rare (Geanakoplos and Polemarchakis);
language model tests rewritten from the two abstracts and dated; the mast example in SEP's own steps; both studies of De Freitas and others at eighteen layers; Chwe's circle marked as his speculation.

Checked with a separate program (Python, exact fractions; no shared code): nights and layers for every island up to 7; 100 people by tracking the possible numbers (night 100, night 2 for "at least 99");
the three-islander chain; private and "dozing"; the mail game for several chances of an open path; 1,500 conversations with arbitrary partitions.

Verified-By: Claude Code (claude-opus-5-6), a separate session from the writer: claims, sources, models, both languages, graph names, browser tests and screenshots; no human expert
